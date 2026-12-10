"""Test ResembleAI/chatterbox-turbo-ONNX (MIT) on CPU inside isolated .venv-chatterbox."""

from __future__ import annotations

import json
import os
import time
from pathlib import Path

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

MODEL_ID = "ResembleAI/chatterbox-turbo-ONNX"
MODEL_DIR = Path("assets/models/chatterbox-turbo-onnx")
SAMPLE_RATE = 24000
START_SPEECH_TOKEN = 6561
STOP_SPEECH_TOKEN = 6562
SILENCE_TOKEN = 4299
NUM_KV_HEADS = 16
HEAD_DIM = 64


class RepetitionPenaltyLogitsProcessor:
    def __init__(self, penalty: float):
        self.penalty = penalty

    def __call__(self, input_ids: np.ndarray, scores: np.ndarray) -> np.ndarray:
        score = np.take_along_axis(scores, input_ids, axis=1)
        score = np.where(score < 0, score * self.penalty, score / self.penalty)
        out = scores.copy()
        np.put_along_axis(out, input_ids, score, axis=1)
        return out


def download_component(name: str, dtype: str = "q8") -> str:
    suffix = "" if dtype == "fp32" else "_quantized" if dtype == "q8" else f"_{dtype}"
    filename = f"{name}{suffix}.onnx"
    MODEL_DIR.mkdir(parents=True, exist_ok=True)
    graph = hf_hub_download(MODEL_ID, subfolder="onnx", filename=filename, local_dir=str(MODEL_DIR))
    hf_hub_download(MODEL_ID, subfolder="onnx", filename=f"{filename}_data", local_dir=str(MODEL_DIR))
    return graph


def load_sessions(dtype: str = "q8"):
    t0 = time.perf_counter()
    cond_dec = download_component("conditional_decoder", dtype)
    speech_enc = download_component("speech_encoder", dtype)
    embed_tok = download_component("embed_tokens", dtype)
    lang_mod = download_component("language_model", dtype)

    opts = ort.SessionOptions()
    opts.intra_op_num_threads = 8
    providers = ["CPUExecutionProvider"]

    sessions = {
        "speech_encoder": ort.InferenceSession(speech_enc, opts, providers=providers),
        "embed_tokens": ort.InferenceSession(embed_tok, opts, providers=providers),
        "language_model": ort.InferenceSession(lang_mod, opts, providers=providers),
        "conditional_decoder": ort.InferenceSession(cond_dec, opts, providers=providers),
    }
    tokenizer = AutoTokenizer.from_pretrained(MODEL_ID, cache_dir=str(MODEL_DIR / "tokenizer"))
    print(f"Loaded Chatterbox-Turbo-ONNX ({dtype}, CPU) in {time.perf_counter() - t0:.2f}s")
    return sessions, tokenizer


def synthesize(sessions, tokenizer, text: str, ref_wav: Path, out_wav: Path) -> tuple[float, float]:
    t0 = time.perf_counter()
    audio_values, _ = librosa.load(str(ref_wav), sr=SAMPLE_RATE)
    # Limit speaker prompt to first 8s cleanly to prevent excessive prompt length
    audio_values = audio_values[: SAMPLE_RATE * 8][np.newaxis, :].astype(np.float32)

    input_ids = tokenizer(text, return_tensors="np")["input_ids"].astype(np.int64)
    rep_proc = RepetitionPenaltyLogitsProcessor(penalty=1.2)
    generate_tokens = np.array([[START_SPEECH_TOKEN]], dtype=np.int64)

    cond_emb, prompt_token, speaker_embeddings, speaker_features = sessions["speech_encoder"].run(
        None, {"audio_values": audio_values}
    )

    past_key_values = None
    attention_mask = None
    position_ids = None
    batch_size = 1

    for i in range(900):
        inputs_embeds = sessions["embed_tokens"].run(None, {"input_ids": input_ids})[0]
        if i == 0:
            inputs_embeds = np.concatenate((cond_emb, inputs_embeds), axis=1)
            batch_size, seq_len, _ = inputs_embeds.shape
            past_key_values = {
                inp.name: np.zeros(
                    [batch_size, NUM_KV_HEADS, 0, HEAD_DIM],
                    dtype=np.float16 if inp.type == "tensor(float16)" else np.float32,
                )
                for inp in sessions["language_model"].get_inputs()
                if "past_key_values" in inp.name
            }
            attention_mask = np.ones((batch_size, seq_len), dtype=np.int64)
            position_ids = np.arange(seq_len, dtype=np.int64).reshape(1, -1).repeat(batch_size, axis=0)

        logits, *present_kv = sessions["language_model"].run(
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
            break

        attention_mask = np.concatenate([attention_mask, np.ones((batch_size, 1), dtype=np.int64)], axis=1)
        position_ids = position_ids[:, -1:] + 1
        for j, key in enumerate(past_key_values):
            past_key_values[key] = present_kv[j]

    speech_tokens = generate_tokens[:, 1:-1]
    silence_tokens = np.full((speech_tokens.shape[0], 3), SILENCE_TOKEN, dtype=np.int64)
    speech_tokens = np.concatenate([prompt_token, speech_tokens, silence_tokens], axis=1)

    wav = sessions["conditional_decoder"].run(
        None,
        dict(
            speech_tokens=speech_tokens,
            speaker_embeddings=speaker_embeddings,
            speaker_features=speaker_features,
        ),
    )[0].squeeze(axis=0)

    out_wav.parent.mkdir(parents=True, exist_ok=True)
    sf.write(str(out_wav), wav, SAMPLE_RATE, subtype="PCM_16")
    gen_s = time.perf_counter() - t0
    dur_s = len(wav) / SAMPLE_RATE
    return dur_s, gen_s


def main():
    out_dir = Path("assets/voice-samples/narrator-selection")
    text = (
        "See that tiny shrimp? It has a weapon you'd never expect. A bubble. "
        "When its claw snaps shut, it blasts a jet of water so fast that a bubble forms. "
        "But the bubble itself isn't the dangerous part. It's what happens when it collapses."
    )
    words = len(text.split())
    sessions, tokenizer = load_sessions(dtype="q8")

    # Use properly licensed Apache-2.0 speaker prompts already in workspace
    refs = [
        ("chatterbox_q8_michael_ref", out_dir / "kokoro_am_michael_conv.wav", "Kokoro am_michael (Apache-2.0)"),
        ("chatterbox_q8_onyx_ref", out_dir / "kokoro_am_onyx_measured.wav", "Kokoro am_onyx (Apache-2.0)"),
        ("chatterbox_q8_george_ref", out_dir / "kokoro_bm_george_conv.wav", "Kokoro bm_george (Apache-2.0)"),
    ]
    rows = []
    for name, ref_wav, ref_desc in refs:
        out_wav = out_dir / f"{name}.wav"
        dur_s, gen_s = synthesize(sessions, tokenizer, text, ref_wav, out_wav)
        wpm = (words / dur_s) * 60.0
        rows.append({
            "file": out_wav.name,
            "engine": "Chatterbox-Turbo-ONNX (q8, CPU)",
            "voice": f"Turbo zero-shot <- {ref_desc}",
            "duration_s": round(dur_s, 3),
            "measured_wpm": round(wpm, 1),
            "gen_time_s": round(gen_s, 3),
            "license": "MIT (ResembleAI/chatterbox-turbo-ONNX) + Apache-2.0 ref prompt",
        })
        print(f"{name:28s} | dur={dur_s:5.2f}s | WPM={wpm:5.1f} | gen={gen_s:5.2f}s")

    (out_dir / "chatterbox_results.json").write_text(json.dumps(rows, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
