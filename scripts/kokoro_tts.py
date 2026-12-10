"""Kokoro-82M (kokoro-onnx) CPU TTS runner for Viral Reel Studio.

Executed inside the isolated `.venv-kokoro` Python 3.12 environment so
it never conflicts with ComfyUI or the main Whisper/Edge venv.
"""

from __future__ import annotations

import argparse
import os
import sys
from pathlib import Path

# Force CPU inference by default so GPU VRAM stays free for ComfyUI/Remotion.
os.environ.setdefault("ONNX_PROVIDER", "CPUExecutionProvider")

import soundfile as sf
from kokoro_onnx import Kokoro

WORKSPACE_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_MODEL = WORKSPACE_ROOT / "assets" / "models" / "kokoro" / "kokoro-v1.0.onnx"
DEFAULT_VOICES = WORKSPACE_ROOT / "assets" / "models" / "kokoro" / "voices-v1.0.bin"


def synthesize_kokoro(
    text: str,
    voice: str,
    out_wav: Path,
    speed: float = 0.96,
    sentence_pause: float = 0.36,
    clause_pause: float = 0.14,
    lang: str = "en-us",
    model_path: Path = DEFAULT_MODEL,
    voices_path: Path = DEFAULT_VOICES,
) -> Path:
    """Synthesize speech using Kokoro-82M ONNX on CPU and write WAV."""
    if not model_path.exists():
        raise SystemExit(f"Kokoro model not found: {model_path}")
    if not voices_path.exists():
        raise SystemExit(f"Kokoro voices file not found: {voices_path}")

    kokoro = Kokoro(str(model_path), str(voices_path))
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


def main() -> int:
    parser = argparse.ArgumentParser(description="Synthesize English narration with Kokoro-82M ONNX")
    parser.add_argument("text", nargs="?", default="", help="Script text to synthesize")
    parser.add_argument("--file", help="Path to UTF-8 text file")
    parser.add_argument("--voice", default="am_michael", help="Kokoro voice (e.g. am_michael, bm_george)")
    parser.add_argument("--lang", default="en-us", help="Language code (en-us or en-gb)")
    parser.add_argument("--speed", type=float, default=0.96, help="Speech rate multiplier")
    parser.add_argument("--sentence-pause", type=float, default=0.36, help="Pause between sentences (s)")
    parser.add_argument("--clause-pause", type=float, default=0.14, help="Pause at clauses/commas (s)")
    parser.add_argument("--model", default=str(DEFAULT_MODEL))
    parser.add_argument("--voices", default=str(DEFAULT_VOICES))
    parser.add_argument("--out", required=True, help="Output WAV path")
    args = parser.parse_args()

    text = Path(args.file).read_text(encoding="utf-8") if args.file else args.text
    if not text or not text.strip():
        raise SystemExit("Error: provide non-empty text or --file.")

    # Auto-select en-gb for British Kokoro voices (bf_*, bm_*)
    lang = "en-gb" if args.voice.startswith(("bf_", "bm_")) and args.lang == "en-us" else args.lang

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
