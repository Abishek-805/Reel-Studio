"""Voiceover, transcription, and audio-prep pipeline for Viral Reel Studio.

Integrates Edge TTS, faster-whisper, and FFmpeg to generate voiceovers,
word-level timestamps (JSON/SRT/VTT), and loudness-normalized audio ready
for HyperFrames compositions.
"""

from __future__ import annotations

import argparse
import asyncio
import json
import os
import subprocess
import sys
from pathlib import Path
from typing import Any

# Avoid hf-xet CAS failures, short read timeouts, and Windows symlink warnings.
os.environ.setdefault("HF_HUB_DISABLE_XET", "1")
os.environ.setdefault("HF_HUB_DISABLE_SYMLINKS_WARNING", "1")
os.environ.setdefault("HF_HUB_DOWNLOAD_TIMEOUT", "120")

import edge_tts
import numpy as np
from faster_whisper import WhisperModel


def format_timestamp_srt(seconds: float) -> str:
    """Format seconds into SRT timestamp HH:MM:SS,mmm."""
    ms_total = max(0, int(round(seconds * 1000)))
    hours, rem = divmod(ms_total, 3_600_000)
    minutes, rem = divmod(rem, 60_000)
    secs, ms = divmod(rem, 1000)
    return f"{hours:02d}:{minutes:02d}:{secs:02d},{ms:03d}"


def format_timestamp_vtt(seconds: float) -> str:
    """Format seconds into WebVTT timestamp HH:MM:SS.mmm."""
    return format_timestamp_srt(seconds).replace(",", ".")


def write_caption_files(
    segments: list[dict[str, Any]],
    stem_path: Path,
) -> dict[str, Path]:
    """Write .json, .srt, and .vtt caption files from normalized segment dicts."""
    json_path = stem_path.with_suffix(".json")
    srt_path = stem_path.with_suffix(".srt")
    vtt_path = stem_path.with_suffix(".vtt")

    json_path.write_text(
        json.dumps({"segments": segments}, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )

    srt_lines: list[str] = []
    vtt_lines: list[str] = ["WEBVTT", ""]
    for idx, seg in enumerate(segments, start=1):
        text = seg["text"].strip()
        if not text:
            continue
        start = float(seg["start"])
        end = float(seg["end"])
        srt_lines.extend(
            [
                str(idx),
                f"{format_timestamp_srt(start)} --> {format_timestamp_srt(end)}",
                text,
                "",
            ]
        )
        vtt_lines.extend(
            [
                f"{format_timestamp_vtt(start)} --> {format_timestamp_vtt(end)}",
                text,
                "",
            ]
        )

    srt_path.write_text("\n".join(srt_lines), encoding="utf-8")
    vtt_path.write_text("\n".join(vtt_lines), encoding="utf-8")
    return {"json": json_path, "srt": srt_path, "vtt": vtt_path}


def normalize_audio_ffmpeg(src: Path, dst: Path) -> None:
    """Normalize audio loudness to -16 LUFS using FFmpeg."""
    cmd = [
        "ffmpeg",
        "-y",
        "-i",
        str(src),
        "-af",
        "loudnorm=I=-16:TP=-1.5:LRA=11",
        "-ar",
        "48000",
        "-c:a",
        "libmp3lame",
        "-q:a",
        "2",
        str(dst),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)


async def generate_edge_tts(
    text: str,
    voice: str,
    rate: str,
    pitch: str,
    audio_path: Path,
) -> list[dict[str, Any]]:
    """Generate speech via Edge TTS and capture WordBoundary timings."""
    communicate = edge_tts.Communicate(
        text,
        voice,
        rate=rate,
        pitch=pitch,
        boundary="WordBoundary",
    )
    words: list[dict[str, Any]] = []
    audio_path.parent.mkdir(parents=True, exist_ok=True)
    with audio_path.open("wb") as audio_file:
        async for chunk in communicate.stream():
            chunk_type = chunk.get("type")
            if chunk_type == "audio":
                audio_file.write(chunk["data"])
            elif chunk_type == "WordBoundary":
                start_s = chunk["offset"] / 10_000_000.0
                dur_s = chunk["duration"] / 10_000_000.0
                words.append(
                    {
                        "word": chunk["text"],
                        "start": round(start_s, 3),
                        "end": round(start_s + dur_s, 3),
                    }
                )
    return words


def decode_audio_ffmpeg(media_path: Path, sample_rate: int = 16_000) -> np.ndarray:
    """Decode any audio/video file to 16 kHz mono float32 PCM via FFmpeg."""
    cmd = [
        "ffmpeg",
        "-nostdin",
        "-threads",
        "0",
        "-i",
        str(media_path),
        "-f",
        "s16le",
        "-ac",
        "1",
        "-acodec",
        "pcm_s16le",
        "-ar",
        str(sample_rate),
        "-",
    ]
    proc = subprocess.run(cmd, check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    return np.frombuffer(proc.stdout, np.int16).astype(np.float32) / 32768.0


def transcribe_with_whisper(
    media_path: Path,
    model_name: str = "small.en",
    language: str | None = "en",
    device: str = "auto",
    compute_type: str = "int8",
) -> dict[str, Any]:
    """Transcribe audio/video using faster-whisper with word-level timestamps."""
    resolved_device = "cpu" if device == "auto" else device
    audio = decode_audio_ffmpeg(media_path)
    model = WhisperModel(model_name, device=resolved_device, compute_type=compute_type)
    raw_segments, info = model.transcribe(
        audio,
        language=language,
        word_timestamps=True,
        vad_filter=True,
    )

    segments: list[dict[str, Any]] = []
    for seg in raw_segments:
        words = [
            {
                "word": w.word.strip(),
                "start": round(float(w.start), 3),
                "end": round(float(w.end), 3),
                "probability": round(float(w.probability), 4),
            }
            for w in (seg.words or [])
        ]
        segments.append(
            {
                "start": round(float(seg.start), 3),
                "end": round(float(seg.end), 3),
                "text": seg.text.strip(),
                "words": words,
            }
        )

    return {
        "language": info.language,
        "duration": round(float(info.duration), 3),
        "segments": segments,
    }


def cmd_tts(args: argparse.Namespace) -> None:
    """Handle the `tts` subcommand."""
    text = Path(args.file).read_text(encoding="utf-8") if args.file else args.text
    if not text or not text.strip():
        raise SystemExit("Error: provide non-empty text or --file.")

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    raw_audio = out_dir / f"{args.name}.raw.mp3" if args.normalize else out_dir / f"{args.name}.mp3"
    final_audio = out_dir / f"{args.name}.mp3"

    words = asyncio.run(
        generate_edge_tts(
            text=text.strip(),
            voice=args.voice,
            rate=args.rate,
            pitch=args.pitch,
            audio_path=raw_audio,
        )
    )

    if args.normalize:
        normalize_audio_ffmpeg(raw_audio, final_audio)
        raw_audio.unlink(missing_ok=True)

    timings_path = out_dir / f"{args.name}.edge_words.json"
    timings_path.write_text(
        json.dumps({"voice": args.voice, "words": words}, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )

    segments = [
        {"start": w["start"], "end": w["end"], "text": w["word"], "words": [w]}
        for w in words
    ]
    caption_paths = write_caption_files(segments, out_dir / args.name)

    if args.whisper:
        whisper_result = transcribe_with_whisper(
            final_audio,
            model_name=args.model,
            language=args.language,
        )
        whisper_json = out_dir / f"{args.name}.whisper.json"
        whisper_json.write_text(
            json.dumps(whisper_result, indent=2, ensure_ascii=False),
            encoding="utf-8",
        )
        print(f"Whisper JSON: {whisper_json}")

    print(f"Audio:        {final_audio}")
    print(f"Word timings: {timings_path}")
    print(f"Captions:     {caption_paths['srt']}, {caption_paths['vtt']}, {caption_paths['json']}")


def cmd_transcribe(args: argparse.Namespace) -> None:
    """Handle the `transcribe` subcommand."""
    media_path = Path(args.input)
    if not media_path.exists():
        raise SystemExit(f"Error: file not found: {media_path}")

    out_stem = Path(args.out_dir) / media_path.stem if args.out_dir else media_path.with_suffix("")
    out_stem.parent.mkdir(parents=True, exist_ok=True)

    result = transcribe_with_whisper(
        media_path,
        model_name=args.model,
        language=args.language,
        device=args.device,
        compute_type=args.compute_type,
    )
    paths = write_caption_files(result["segments"], out_stem)
    print(f"Language: {result['language']} ({result['duration']}s)")
    print(f"JSON:     {paths['json']}")
    print(f"SRT:      {paths['srt']}")
    print(f"VTT:      {paths['vtt']}")


def build_parser() -> argparse.ArgumentParser:
    """Build CLI argument parser."""
    parser = argparse.ArgumentParser(description="Viral Reel Studio voice & caption pipeline")
    sub = parser.add_subparsers(dest="command", required=True)

    tts = sub.add_parser("tts", help="Generate Edge TTS voiceover + word timings")
    tts.add_argument("text", nargs="?", default="", help="Script text to synthesize")
    tts.add_argument("--file", help="Path to UTF-8 text file instead of inline text")
    tts.add_argument("--voice", default="en-US-AndrewNeural", help="Edge TTS voice name")
    tts.add_argument("--rate", default="+0%", help="Speech rate adjustment (e.g. +10%%)")
    tts.add_argument("--pitch", default="+0Hz", help="Pitch adjustment (e.g. +0Hz)")
    tts.add_argument("--name", default="voiceover", help="Output filename stem")
    tts.add_argument("--out-dir", default="assets/audio", help="Output directory")
    tts.add_argument("--normalize", action="store_true", help="Normalize to -16 LUFS via FFmpeg")
    tts.add_argument("--whisper", action="store_true", help="Also run faster-whisper verification")
    tts.add_argument("--model", default="small.en", help="Whisper model when --whisper is set")
    tts.add_argument("--language", default="en", help="Language code for Whisper")
    tts.set_defaults(func=cmd_tts)

    tr = sub.add_parser("transcribe", help="Transcribe media with faster-whisper")
    tr.add_argument("input", help="Path to audio or video file")
    tr.add_argument("--model", default="small.en", help="faster-whisper model (tiny.en, base.en, small.en, medium.en, large-v3)")
    tr.add_argument("--language", default=None, help="Language code (auto-detect if omitted)")
    tr.add_argument("--device", default="auto", choices=["auto", "cpu", "cuda"], help="Inference device")
    tr.add_argument("--compute-type", default="int8", help="CTranslate2 compute type (int8, float16, float32)")
    tr.add_argument("--out-dir", default=None, help="Output directory (defaults next to input)")
    tr.set_defaults(func=cmd_transcribe)

    return parser


def main() -> int:
    args = build_parser().parse_args()
    args.func(args)
    return 0


if __name__ == "__main__":
    sys.exit(main())
