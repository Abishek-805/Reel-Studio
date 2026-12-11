"""Kokoro-82M (kokoro-onnx) CPU TTS runner for Viral Reel Studio.

Executed inside the isolated `.venv-kokoro` Python 3.12 environment so
it never conflicts with ComfyUI or the main Whisper/Edge venv.

Supports plain text / `--file` synthesis OR phrase/sentence-directed synthesis
via `--direction-json` (per-beat speed and post-phrase pause durations).
Kokoro exposes speed, punctuation cadence, and inter-phrase pauses rather
than neural emotion tags; natural emphasis comes from spoken-word phrasing.
"""

from __future__ import annotations

import argparse
import json
import os
import sys
from pathlib import Path
from typing import Any

# Force CPU inference by default so GPU VRAM stays free for ComfyUI/Remotion.
os.environ.setdefault("ONNX_PROVIDER", "CPUExecutionProvider")

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

WORKSPACE_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_MODEL = WORKSPACE_ROOT / "assets" / "models" / "kokoro" / "kokoro-v1.0.onnx"
DEFAULT_VOICES = WORKSPACE_ROOT / "assets" / "models" / "kokoro" / "voices-v1.0.bin"


def load_kokoro(model_path: Path = DEFAULT_MODEL, voices_path: Path = DEFAULT_VOICES) -> Kokoro:
    """Validate weights and load CPU Kokoro ONNX instance."""
    if not model_path.exists():
        raise SystemExit(f"Kokoro model not found: {model_path}")
    if not voices_path.exists():
        raise SystemExit(f"Kokoro voices file not found: {voices_path}")
    return Kokoro(str(model_path), str(voices_path))


def synthesize_kokoro(
    text: str,
    voice: str,
    out_wav: Path,
    speed: float = 1.0,
    sentence_pause: float = 0.28,
    clause_pause: float = 0.11,
    lang: str = "en-us",
    model_path: Path = DEFAULT_MODEL,
    voices_path: Path = DEFAULT_VOICES,
) -> Path:
    """Synthesize speech using Kokoro-82M ONNX on CPU and write WAV."""
    kokoro = load_kokoro(model_path, voices_path)
    samples, sample_rate = kokoro.create(
        text,
        voice=voice,
        speed=speed,
        lang=lang,
        sentence_pause=sentence_pause,
        clause_pause=clause_pause,
    )
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    sf.write(str(out_wav), samples, sample_rate, subtype="PCM_16")
    return out_wav


def synthesize_directed_kokoro(
    cues: list[dict[str, Any]],
    voice: str,
    out_wav: Path,
    default_speed: float = 1.0,
    sentence_pause: float = 0.24,
    clause_pause: float = 0.10,
    lang: str = "en-us",
    model_path: Path = DEFAULT_MODEL,
    voices_path: Path = DEFAULT_VOICES,
) -> Path:
    """Synthesize directed phrase/sentence cues sequentially and join with exact pauses.

    Each cue supports:
      - text (str): spoken line with natural punctuation
      - speed (float, optional): subtle pace multiplier (recommended 0.93..1.06)
      - pause_after (float, optional): explicit silence in seconds after phrase
    """
    kokoro = load_kokoro(model_path, voices_path)
    chunks: list[np.ndarray] = []
    sr_out: int | None = None

    for idx, cue in enumerate(cues):
        phrase = str(cue.get("text", "")).strip()
        if not phrase:
            continue
        cue_speed = float(cue.get("speed", default_speed))
        cue_lang = str(cue.get("lang", lang))
        cue_clause = float(cue.get("clause_pause", clause_pause))
        cue_sentence = float(cue.get("sentence_pause", sentence_pause))

        samples, sample_rate = kokoro.create(
            phrase,
            voice=voice,
            speed=cue_speed,
            lang=cue_lang,
            sentence_pause=cue_sentence,
            clause_pause=cue_clause,
        )
        sr_out = sample_rate
        arr = np.asarray(samples, dtype=np.float32)
        # Match per-cue RMS gently and fade 10ms edges so variable-pace beats join smoothly
        active = np.abs(arr) > 0.012
        rms = float(np.sqrt(np.mean(arr[active] ** 2))) if np.any(active) else float(np.sqrt(np.mean(arr ** 2)))
        if rms > 1e-4:
            arr = np.clip(arr * min(2.2, max(0.5, 0.11 / rms)), -0.96, 0.96)
        fade = min(len(arr) // 4, int(sample_rate * 0.010))
        if fade > 1:
            ramp = 0.5 * (1.0 - np.cos(np.pi * np.arange(fade, dtype=np.float32) / float(fade)))
            arr[:fade] *= ramp
            arr[-fade:] *= ramp[::-1]
        chunks.append(arr)

        pause_after = float(cue.get("pause_after", 0.22 if idx < len(cues) - 1 else 0.0))
        if pause_after > 0:
            chunks.append(np.zeros(int(round(pause_after * sample_rate)), dtype=np.float32))

    if not chunks or sr_out is None:
        raise SystemExit("Error: no spoken cues synthesized from --direction-json.")

    merged = np.concatenate(chunks)
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    sf.write(str(out_wav), merged, sr_out, subtype="PCM_16")
    return out_wav


def main() -> int:
    parser = argparse.ArgumentParser(description="Synthesize English narration with Kokoro-82M ONNX")
    parser.add_argument("text", nargs="?", default="", help="Script text to synthesize")
    parser.add_argument("--file", help="Path to UTF-8 text file")
    parser.add_argument("--direction-json", help="Path to JSON array of directed phrase cues")
    parser.add_argument("--voice", default="am_fenrir", help="Kokoro voice (default: am_fenrir)")
    parser.add_argument("--lang", default="en-us", help="Language code (en-us or en-gb)")
    parser.add_argument("--speed", type=float, default=1.0, help="Speech rate multiplier")
    parser.add_argument("--sentence-pause", type=float, default=0.28, help="Pause between sentences (s)")
    parser.add_argument("--clause-pause", type=float, default=0.11, help="Pause at clauses/commas (s)")
    parser.add_argument("--model", default=str(DEFAULT_MODEL))
    parser.add_argument("--voices", default=str(DEFAULT_VOICES))
    parser.add_argument("--out", required=True, help="Output WAV path")
    args = parser.parse_args()

    # Auto-select en-gb for British Kokoro voices (bf_*, bm_*)
    lang = "en-gb" if args.voice.startswith(("bf_", "bm_")) and args.lang == "en-us" else args.lang

    if args.direction_json:
        raw = json.loads(Path(args.direction_json).read_text(encoding="utf-8"))
        cues = raw.get("cues", raw) if isinstance(raw, dict) else raw
        out_path = synthesize_directed_kokoro(
            cues=cues,
            voice=args.voice,
            out_wav=Path(args.out),
            default_speed=args.speed,
            sentence_pause=args.sentence_pause,
            clause_pause=args.clause_pause,
            lang=lang,
            model_path=Path(args.model),
            voices_path=Path(args.voices),
        )
    else:
        text = Path(args.file).read_text(encoding="utf-8") if args.file else args.text
        if not text or not text.strip():
            raise SystemExit("Error: provide non-empty text, --file, or --direction-json.")
        out_path = synthesize_kokoro(
            text=text.strip(),
            voice=args.voice,
            out_wav=Path(args.out),
            speed=args.speed,
            sentence_pause=args.sentence_pause,
            clause_pause=args.clause_pause,
            lang=lang,
            model_path=Path(args.model),
            voices_path=Path(args.voices),
        )

    print(f"Kokoro WAV: {out_path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
