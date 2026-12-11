"""Production Chatterbox-Turbo-ONNX (MIT) CPU TTS runner for UnknownEnergy.

Executed inside the isolated `.venv-chatterbox` Python 3.12 environment so it
never conflicts with ComfyUI, Whisper, or Kokoro environments.

Features:
- Uses `ResembleAI/chatterbox-turbo-ONNX` quantized (`q8`) CPU graphs
- Fixed approved speaker prompt (`assets/voice-samples/chatterbox_michael_ref.wav`)
- Deterministic greedy ONNX decoding + SHA-256 per-block disk cache
- Supports inline text, `--file`, or coherent `--direction-json` blocks
- Gentle leading/trailing dead-air trimming + optional subtle pitch-preserving tempo
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
import time
from pathlib import Path
from typing import Any

os.environ.setdefault("HF_HUB_DISABLE_XET", "1")
os.environ.setdefault("HF_HUB_DISABLE_SYMLINKS_WARNING", "1")

try:
    import truststore
    truststore.inject_into_ssl()
except ImportError:
    pass

import librosa
import numpy as np
import onnxruntime as ort
import soundfile as sf
from huggingface_hub import hf_hub_download
from transformers import AutoTokenizer

WORKSPACE_ROOT = Path(__file__).resolve().parent.parent
MODEL_ID = "ResembleAI/chatterbox-turbo-ONNX"
MODEL_DIR = WORKSPACE_ROOT / "assets" / "models" / "chatterbox-turbo-onnx"
CACHE_DIR = WORKSPACE_ROOT / "assets" / "voice-samples" / ".chatterbox_cache"
DEFAULT_REF_WAV = WORKSPACE_ROOT / "assets" / "voice-samples" / "chatterbox_michael_ref.wav"
SAMPLE_RATE = 24000
START_SPEECH_TOKEN = 6561
STOP_SPEECH_TOKEN = 6562
SILENCE_TOKEN = 4299
NUM_KV_HEADS = 16
HEAD_DIM = 64


class RepetitionPenaltyLogitsProcessor:
    """Applies repetition penalty cleanly across autoregressive speech logits."""

    def __init__(self, penalty: float):
        self.penalty = penalty

    def __call__(self, input_ids: np.ndarray, scores: np.ndarray) -> np.ndarray:
        score = np.take_along_axis(scores, input_ids, axis=1)
        score = np.where(score < 0, score * self.penalty, score / self.penalty)
        out = scores.copy()
        np.put_along_axis(out, input_ids, score, axis=1)
        return out


def ensure_default_reference(ref_wav: Path) -> Path:
    """Verify speaker prompt WAV exists, bootstrapping from Kokoro am_michael if missing."""
    if ref_wav.exists():
        return ref_wav
    fallback_audition = (
        WORKSPACE_ROOT / "assets" / "voice-samples" / "narrator-selection" / "kokoro_am_michael_conv.wav"
    )
    if fallback_audition.exists():
        ref_wav.parent.mkdir(parents=True, exist_ok=True)
        audio, sr = sf.read(str(fallback_audition), dtype="float32")
        sf.write(str(ref_wav), audio[: sr * 8], sr, subtype="PCM_16")
        return ref_wav

    kokoro_py = WORKSPACE_ROOT / ".venv-kokoro" / "Scripts" / "python.exe"
    kokoro_script = WORKSPACE_ROOT / "scripts" / "kokoro_tts.py"
    if kokoro_py.exists() and kokoro_script.exists():
        sample_text = (
            "See that tiny shrimp? It has a weapon you'd never expect. "
            "When its claw snaps shut, it blasts a fast jet of water."
        )
        ref_wav.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(
            [str(kokoro_py), str(kokoro_script), "--voice", "am_michael", "--speed", "1.0",
             "--sentence-pause", "0.20", "--out", str(ref_wav), sample_text],
            check=True,
        )
        return ref_wav
    raise SystemExit(f"Speaker reference WAV not found and could not bootstrap: {ref_wav}")


def ensure_model_component(name: str, dtype: str = "q8") -> str:
    """Ensure local quantized Chatterbox ONNX graph + weight files are present."""
    suffix = "" if dtype == "fp32" else "_quantized" if dtype == "q8" else f"_{dtype}"
    filename = f"{name}{suffix}.onnx"
    local_graph = MODEL_DIR / "onnx" / filename
    local_data = MODEL_DIR / "onnx" / f"{filename}_data"
    if local_graph.exists() and local_data.exists():
        return str(local_graph)
    MODEL_DIR.mkdir(parents=True, exist_ok=True)
    graph = hf_hub_download(MODEL_ID, subfolder="onnx", filename=filename, local_dir=str(MODEL_DIR))
    hf_hub_download(MODEL_ID, subfolder="onnx", filename=f"{filename}_data", local_dir=str(MODEL_DIR))
    return graph


class ChatterboxEngine:
    """Lazy-loading singleton wrapper for Chatterbox-Turbo-ONNX CPU inference."""

    def __init__(self, dtype: str = "q8", threads: int = 8) -> None:
        self.dtype = dtype
        self.threads = threads
        self.sessions: dict[str, ort.InferenceSession] | None = None
        self.tokenizer: Any = None
        self._speaker_cache: dict[str, tuple[Any, Any, Any, Any]] = {}

    def _load(self) -> None:
        if self.sessions is not None:
            return
        t0 = time.perf_counter()
        cond_dec = ensure_model_component("conditional_decoder", self.dtype)
        speech_enc = ensure_model_component("speech_encoder", self.dtype)
        embed_tok = ensure_model_component("embed_tokens", self.dtype)
        lang_mod = ensure_model_component("language_model", self.dtype)

        opts = ort.SessionOptions()
        opts.intra_op_num_threads = self.threads
        providers = ["CPUExecutionProvider"]

        self.sessions = {
            "speech_encoder": ort.InferenceSession(speech_enc, opts, providers=providers),
            "embed_tokens": ort.InferenceSession(embed_tok, opts, providers=providers),
            "language_model": ort.InferenceSession(lang_mod, opts, providers=providers),
            "conditional_decoder": ort.InferenceSession(cond_dec, opts, providers=providers),
        }
        tok_cache = MODEL_DIR / "tokenizer"
        local_only = tok_cache.exists() and any(tok_cache.rglob("tokenizer.json"))
        self.tokenizer = AutoTokenizer.from_pretrained(
            MODEL_ID,
            cache_dir=str(tok_cache),
            local_files_only=local_only,
        )
        print(f"[chatterbox] Loaded {self.dtype} ONNX sessions in {time.perf_counter() - t0:.2f}s", flush=True)

    def _encode_speaker(self, ref_wav: Path) -> tuple[Any, Any, Any, Any]:
        key = str(ref_wav.resolve())
        if key not in self._speaker_cache:
            self._load()
            audio_values, _ = librosa.load(key, sr=SAMPLE_RATE)
            audio_values = audio_values[: SAMPLE_RATE * 8][np.newaxis, :].astype(np.float32)
            cond_emb, prompt_tok, spk_emb, spk_feat = self.sessions["speech_encoder"].run(
                None, {"audio_values": audio_values}
            )
            self._speaker_cache[key] = (cond_emb, prompt_tok, spk_emb, spk_feat)
        return self._speaker_cache[key]

    def synthesize_block(
        self,
        text: str,
        ref_wav: Path,
        repetition_penalty: float = 1.2,
        max_new_tokens: int = 900,
    ) -> np.ndarray:
        """Synthesize one coherent narrative block with deterministic SHA-256 disk caching."""
        clean_text = " ".join(text.strip().split())
        if not clean_text:
            return np.zeros(0, dtype=np.float32)

        ref_hash = hashlib.sha256(ref_wav.read_bytes()).hexdigest()[:16]
        payload = json.dumps(
            {
                "text": clean_text,
                "ref_hash": ref_hash,
                "dtype": self.dtype,
                "rep_penalty": repetition_penalty,
                "max_tokens": max_new_tokens,
            },
            sort_keys=True,
        )
        cache_key = hashlib.sha256(payload.encode("utf-8")).hexdigest()[:20]
        CACHE_DIR.mkdir(parents=True, exist_ok=True)
        cached_wav = CACHE_DIR / f"{cache_key}.wav"
        if cached_wav.exists():
            wav, sr = sf.read(str(cached_wav), dtype="float32")
            if sr == SAMPLE_RATE and len(wav) > 0:
                print(f"[chatterbox] Cache hit: {cached_wav.name} ({len(wav)/sr:.2f}s)", flush=True)
                return np.asarray(wav, dtype=np.float32)

        self._load()
        t0 = time.perf_counter()
        cond_emb, prompt_token, speaker_embeddings, speaker_features = self._encode_speaker(ref_wav)
        input_ids = self.tokenizer(clean_text, return_tensors="np")["input_ids"].astype(np.int64)
        rep_proc = RepetitionPenaltyLogitsProcessor(penalty=repetition_penalty)
        generate_tokens = np.array([[START_SPEECH_TOKEN]], dtype=np.int64)

        word_count = len([w for w in clean_text.split() if w not in ("—", "-")])
        # Cap runaway decoding safely (~150 ms per token => ~15 tokens/word covers even ~100 WPM).
        token_cap = min(max_new_tokens, max(120, word_count * 15 + 45))
        print(f"[chatterbox] Synthesizing {word_count}w block (cap={token_cap} tokens)...", flush=True)

        past_key_values: dict[str, Any] = {}
        attention_mask = None
        position_ids = None
        batch_size = 1

        stopped_early = False
        for i in range(token_cap):
            inputs_embeds = self.sessions["embed_tokens"].run(None, {"input_ids": input_ids})[0]
            if i == 0:
                inputs_embeds = np.concatenate((cond_emb, inputs_embeds), axis=1)
                batch_size, seq_len, _ = inputs_embeds.shape
                past_key_values = {
                    inp.name: np.zeros(
                        [batch_size, NUM_KV_HEADS, 0, HEAD_DIM],
                        dtype=np.float16 if inp.type == "tensor(float16)" else np.float32,
                    )
                    for inp in self.sessions["language_model"].get_inputs()
                    if "past_key_values" in inp.name
                }
                attention_mask = np.ones((batch_size, seq_len), dtype=np.int64)
                position_ids = np.arange(seq_len, dtype=np.int64).reshape(1, -1).repeat(batch_size, axis=0)

            logits, *present_kv = self.sessions["language_model"].run(
                None,
                dict(
                    inputs_embeds=inputs_embeds,
                    attention_mask=attention_mask,
                    position_ids=position_ids,
                    **past_key_values,
                ),
            )
            logits = logits[:, -1, :]
            next_logits = rep_proc(generate_tokens, logits)
            input_ids = np.argmax(next_logits, axis=-1, keepdims=True).astype(np.int64)
            generate_tokens = np.concatenate((generate_tokens, input_ids), axis=-1)
            if (input_ids.flatten() == STOP_SPEECH_TOKEN).all():
                stopped_early = True
                print(f"[chatterbox] STOP token at step {i + 1} ({time.perf_counter() - t0:.1f}s)", flush=True)
                break
            if (i + 1) % 50 == 0:
                print(f"[chatterbox]   step {i + 1}/{token_cap} ({time.perf_counter() - t0:.1f}s)", flush=True)

            attention_mask = np.concatenate([attention_mask, np.ones((batch_size, 1), dtype=np.int64)], axis=1)
            position_ids = position_ids[:, -1:] + 1
            for j, key in enumerate(past_key_values):
                past_key_values[key] = present_kv[j]

        if not stopped_early:
            print(f"[chatterbox] Token cap reached at {token_cap} ({time.perf_counter() - t0:.1f}s)", flush=True)
            raise RuntimeError(f"Chatterbox block hit token cap ({token_cap}) without STOP token: {clean_text[:60]}...")

        speech_tokens = generate_tokens[:, 1:-1]
        silence_tokens = np.full((speech_tokens.shape[0], 2), SILENCE_TOKEN, dtype=np.int64)
        speech_tokens = np.concatenate([prompt_token, speech_tokens, silence_tokens], axis=1)

        wav = self.sessions["conditional_decoder"].run(
            None,
            dict(
                speech_tokens=speech_tokens,
                speaker_embeddings=speaker_embeddings,
                speaker_features=speaker_features,
            ),
        )[0].squeeze(axis=0)
        wav = np.asarray(wav, dtype=np.float32)

        sf.write(str(cached_wav), wav, SAMPLE_RATE, subtype="PCM_16")
        print(
            f"[chatterbox] Synthesized {len(wav)/SAMPLE_RATE:.2f}s block in {time.perf_counter() - t0:.2f}s",
            flush=True,
        )
        return wav


def synthesize_with_split_retry(
    engine: ChatterboxEngine,
    text: str,
    ref_wav: Path,
    repetition_penalty: float = 1.2,
) -> list[np.ndarray]:
    """Synthesize a narrative block, splitting into single sentences if a multi-sentence block hits cap."""
    sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+", text.strip()) if s.strip()]
    words = len([w for w in text.split() if w not in ("—", "-")])
    # Keep blocks <= 32w (or retry split at sentences if token_cap is hit) for connected prosody without runaway hangs
    if words <= 32 or len(sentences) <= 1:
        try:
            return [engine.synthesize_block(text, ref_wav, repetition_penalty=repetition_penalty)]
        except RuntimeError:
            if len(sentences) <= 1:
                raise
    sub_wavs: list[np.ndarray] = []
    for sent in sentences:
        sub_wavs.append(engine.synthesize_block(sent, ref_wav, repetition_penalty=repetition_penalty))
    return sub_wavs


def compress_internal_silence(
    samples: np.ndarray,
    threshold: float = 0.01,
    max_gap_s: float = 0.50,
    keep_gap_s: float = 0.22,
) -> np.ndarray:
    """Shorten overly long silent gaps inside a block without cutting normal word breaths."""
    win = int(SAMPLE_RATE * 0.02)
    if len(samples) < win * 4:
        return samples
    max_keep = int(SAMPLE_RATE * max_gap_s)
    keep = int(SAMPLE_RATE * keep_gap_s)
    out: list[np.ndarray] = []
    silent_run = 0
    pos = 0
    while pos < len(samples):
        chunk = samples[pos : pos + win]
        if float(np.max(np.abs(chunk))) < threshold:
            silent_run += len(chunk)
            if silent_run <= keep:
                out.append(chunk)
        else:
            silent_run = 0
            out.append(chunk)
        pos += win
    return np.concatenate(out) if out else samples


def match_rms_and_fade(samples: np.ndarray, target_rms: float = 0.10, fade_ms: int = 12) -> np.ndarray:
    """Normalize per-block RMS for consistent voice volume and smooth edges to avoid join clicks."""
    if len(samples) == 0:
        return samples
    out = samples.astype(np.float32).copy()
    active = np.abs(out) > 0.012
    rms = float(np.sqrt(np.mean(out[active] ** 2))) if np.any(active) else float(np.sqrt(np.mean(out ** 2)))
    if rms > 1e-4:
        gain = min(2.5, max(0.4, target_rms / rms))
        out = np.clip(out * gain, -0.96, 0.96)
    fade = min(len(out) // 4, int(SAMPLE_RATE * (fade_ms / 1000.0)))
    if fade > 1:
        ramp = 0.5 * (1.0 - np.cos(np.pi * np.arange(fade, dtype=np.float32) / float(fade)))
        out[:fade] *= ramp
        out[-fade:] *= ramp[::-1]
    return out


def trim_dead_air(samples: np.ndarray, threshold: float = 0.008, pad_ms: int = 45) -> np.ndarray:
    """Trim leading/trailing near-silence gently while preserving natural word decay."""
    if len(samples) == 0:
        return samples
    above = np.where(np.abs(samples) > threshold)[0]
    if len(above) == 0:
        return samples
    pad = int(SAMPLE_RATE * (pad_ms / 1000.0))
    start = max(0, int(above[0]) - pad)
    end = min(len(samples), int(above[-1]) + pad)
    return samples[start:end]


def apply_pitch_preserving_tempo(wav_path: Path, tempo: float) -> None:
    """Apply gentle FFmpeg pitch-preserving tempo adjustment in-place when tempo != 1.0."""
    if abs(tempo - 1.0) < 0.005:
        return
    with tempfile.TemporaryDirectory() as td:
        tmp_out = Path(td) / "tempo.wav"
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-i",
                str(wav_path),
                "-af",
                f"atempo={tempo:.4f}",
                "-ar",
                str(SAMPLE_RATE),
                "-ac",
                "1",
                "-c:a",
                "pcm_s16le",
                str(tmp_out),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.PIPE,
        )
        wav_path.write_bytes(tmp_out.read_bytes())


def main() -> int:
    parser = argparse.ArgumentParser(description="Chatterbox-Turbo-ONNX CPU TTS for UnknownEnergy")
    parser.add_argument("text", nargs="?", default="", help="Inline script text")
    parser.add_argument("--file", help="Path to UTF-8 script text file")
    parser.add_argument("--direction-json", help="Path to coherent cue blocks JSON")
    parser.add_argument("--ref-wav", default=str(DEFAULT_REF_WAV), help="Speaker reference WAV")
    parser.add_argument("--dtype", default="q8", choices=["q8", "q4", "fp32"], help="ONNX precision")
    parser.add_argument("--repetition-penalty", type=float, default=1.2, help="Repetition penalty")
    parser.add_argument("--tempo", type=float, default=1.0, help="Gentle pitch-preserving atempo (e.g. 1.04)")
    parser.add_argument("--auto-wpm-min", type=float, default=0.0, help="Optional target minimum WPM (capped at 1.07x tempo)")
    parser.add_argument("--no-trim", action="store_true", help="Disable leading/trailing dead-air trimming")
    parser.add_argument("--out", required=True, help="Output WAV path")
    args = parser.parse_args()

    ref_wav = ensure_default_reference(Path(args.ref_wav))
    engine = ChatterboxEngine(dtype=args.dtype)

    if args.direction_json:
        raw = json.loads(Path(args.direction_json).read_text(encoding="utf-8"))
        cues = raw.get("cues", raw) if isinstance(raw, dict) else raw
    else:
        txt = Path(args.file).read_text(encoding="utf-8").strip() if args.file else args.text.strip()
        if not txt:
            raise SystemExit("Provide inline text, --file, or --direction-json.")
        # Split cleanly at paragraph breaks if multiple paragraphs provided
        paras = [p.strip() for p in txt.split("\n\n") if p.strip()]
        cues = [{"text": p, "pause_after": 0.14 if idx < len(paras) - 1 else 0.0} for idx, p in enumerate(paras)]

    chunks: list[np.ndarray] = []
    full_words = 0
    for idx, cue in enumerate(cues):
        phrase = str(cue.get("text", "")).strip()
        if not phrase:
            continue
        full_words += len([w for w in phrase.split() if w not in ("—", "-")])
        sub_wavs = synthesize_with_split_retry(engine, phrase, ref_wav, repetition_penalty=args.repetition_penalty)
        for s_idx, wav in enumerate(sub_wavs):
            if not args.no_trim:
                wav = trim_dead_air(wav)
                wav = compress_internal_silence(wav)
            wav = match_rms_and_fade(wav)
            chunks.append(wav)
            if s_idx < len(sub_wavs) - 1:
                chunks.append(np.zeros(int(round(0.08 * SAMPLE_RATE)), dtype=np.float32))
        pause_after = float(cue.get("pause_after", 0.14 if idx < len(cues) - 1 else 0.0))
        if pause_after > 0:
            chunks.append(np.zeros(int(round(pause_after * SAMPLE_RATE)), dtype=np.float32))

    if not chunks:
        raise SystemExit("Error: no audio blocks synthesized.")

    merged = np.concatenate(chunks)
    out_wav = Path(args.out)
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    sf.write(str(out_wav), merged, SAMPLE_RATE, subtype="PCM_16")

    tempo = float(args.tempo)
    dur_raw = len(merged) / SAMPLE_RATE
    wpm_raw = (full_words / max(0.1, dur_raw)) * 60.0
    if args.auto_wpm_min > 0 and wpm_raw < args.auto_wpm_min:
        needed = min(1.07, max(1.0, args.auto_wpm_min / max(1.0, wpm_raw)))
        if needed > tempo:
            tempo = needed

    apply_pitch_preserving_tempo(out_wav, tempo)
    final_data, final_sr = sf.read(str(out_wav), dtype="float32")
    final_dur = len(final_data) / final_sr
    final_wpm = (full_words / max(0.1, final_dur)) * 60.0
    print(f"Chatterbox WAV: {out_wav} ({final_dur:.3f}s, {full_words}w, {final_wpm:.1f} WPM, tempo={tempo:.3f})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
