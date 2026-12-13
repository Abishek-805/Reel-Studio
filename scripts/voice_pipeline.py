"""Voiceover, transcription, caption reconciliation, and audio-prep pipeline.

Use aiden PROJECT for production. Legacy tools include Piper, Edge,
faster-whisper (word-level transcription), and FFmpeg (audio normalization &
decoding). Outputs Remotion `@remotion/captions` JSON, SRT, VTT, and standard
segment JSON for both Remotion and HyperFrames.
"""

from __future__ import annotations

import argparse
import asyncio
import difflib
import json
import os
import re
import subprocess
import sys
import wave
from pathlib import Path
from typing import Any

# Avoid hf-xet CAS failures, short read timeouts, and Windows symlink warnings.
os.environ.setdefault("HF_HUB_DISABLE_XET", "1")
os.environ.setdefault("HF_HUB_DISABLE_SYMLINKS_WARNING", "1")
os.environ.setdefault("HF_HUB_DOWNLOAD_TIMEOUT", "120")

import edge_tts
import numpy as np
from faster_whisper import WhisperModel
from piper_tts import PiperVoice, SynthesisConfig

DEFAULT_PIPER_MODEL = Path("assets/models/piper/en_US-libritts_r-medium.onnx")
KOKORO_PYTHON = Path(".venv-kokoro/Scripts/python.exe")
KOKORO_SCRIPT = Path("scripts/kokoro_tts.py")
CHATTERBOX_PYTHON = Path(".venv-chatterbox/Scripts/python.exe")
CHATTERBOX_SCRIPT = Path("scripts/chatterbox_tts.py")
CHATTERBOX_DEFAULT_REF = Path("assets/voice-samples/chatterbox_michael_ref.wav")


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


def normalize_token(word: str) -> str:
    """Normalize a token for fuzzy script-to-transcript alignment."""
    return re.sub(r"[^a-z0-9]", "", word.lower())


def reconcile_words_with_script(
    whisper_words: list[dict[str, Any]],
    script_text: str,
) -> list[dict[str, Any]]:
    """Align Whisper word timestamps back to exact script word spellings."""
    script_tokens = [tok for tok in script_text.strip().split() if tok]
    if not script_tokens or not whisper_words:
        return whisper_words

    w_norm = [normalize_token(w["word"]) for w in whisper_words]
    s_norm = [normalize_token(t) for t in script_tokens]

    matcher = difflib.SequenceMatcher(None, w_norm, s_norm, autojunk=False)
    reconciled: list[dict[str, Any]] = []

    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag == "equal":
            for wi, sj in zip(range(i1, i2), range(j1, j2)):
                entry = dict(whisper_words[wi])
                entry["word"] = script_tokens[sj]
                reconciled.append(entry)
        elif tag == "replace":
            span_start = float(whisper_words[i1]["start"])
            span_end = float(whisper_words[i2 - 1]["end"])
            count = max(1, j2 - j1)
            step = max(0.05, (span_end - span_start) / count)
            for idx, sj in enumerate(range(j1, j2)):
                t0 = round(span_start + idx * step, 3)
                t1 = round(min(span_end, span_start + (idx + 1) * step), 3)
                reconciled.append(
                    {
                        "word": script_tokens[sj],
                        "start": t0,
                        "end": max(t0 + 0.04, t1),
                        "probability": 1.0,
                        "reconciled": True,
                    }
                )
        elif tag == "insert":
            anchor = reconciled[-1]["end"] if reconciled else 0.0
            for idx, sj in enumerate(range(j1, j2)):
                t0 = round(anchor + idx * 0.12, 3)
                t1 = round(t0 + 0.12, 3)
                reconciled.append(
                    {
                        "word": script_tokens[sj],
                        "start": t0,
                        "end": t1,
                        "probability": 1.0,
                        "reconciled": True,
                    }
                )
        # tag == "delete": drop spurious hallucinated/duplicate Whisper tokens

    return reconciled


def to_remotion_captions(words: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Convert word timings to @remotion/captions Caption[] format."""
    captions: list[dict[str, Any]] = []
    for idx, w in enumerate(words):
        start_ms = int(round(float(w["start"]) * 1000))
        end_ms = int(round(float(w["end"]) * 1000))
        text = w["word"].strip()
        if not text:
            continue
        prefixed = text if idx == 0 else f" {text}"
        captions.append(
            {
                "text": prefixed,
                "startMs": start_ms,
                "endMs": max(start_ms + 40, end_ms),
                "timestampMs": int(round((start_ms + end_ms) / 2)),
                "confidence": w.get("probability"),
            }
        )
    return captions


def write_caption_files(
    segments: list[dict[str, Any]],
    words: list[dict[str, Any]],
    stem_path: Path,
) -> dict[str, Path]:
    """Write .json, .captions.json (Remotion), .srt, and .vtt files."""
    json_path = stem_path.with_suffix(".json")
    remotion_path = stem_path.with_name(f"{stem_path.name}.captions.json")
    srt_path = stem_path.with_suffix(".srt")
    vtt_path = stem_path.with_suffix(".vtt")

    json_path.write_text(
        json.dumps({"segments": segments, "words": words}, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )
    remotion_path.write_text(
        json.dumps(to_remotion_captions(words), indent=2, ensure_ascii=False),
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
    return {
        "json": json_path,
        "remotion": remotion_path,
        "srt": srt_path,
        "vtt": vtt_path,
    }


def normalize_audio_ffmpeg(src: Path, dst: Path) -> None:
    """Normalize audio loudness to -16 LUFS using FFmpeg."""
    suffix = dst.suffix.lower()
    codec_args = (
        ["-c:a", "pcm_s16le", "-ar", "48000"]
        if suffix == ".wav"
        else ["-c:a", "libmp3lame", "-q:a", "2", "-ar", "48000"]
    )
    cmd = [
        "ffmpeg",
        "-y",
        "-i",
        str(src),
        "-af",
        "loudnorm=I=-16:TP=-1.5:LRA=11",
        *codec_args,
        str(dst),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)


def probe_duration(media_path: Path) -> float:
    """Probe media duration in seconds using ffprobe."""
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        str(media_path),
    ]
    out = subprocess.check_output(cmd, text=True).strip()
    return round(float(out), 3)


def generate_piper_tts(
    text: str,
    model_path: Path,
    wav_path: Path,
    speed: float = 1.0,
    sentence_silence: float = 0.25,
    speaker_id: int | None = 0,
) -> Path:
    """Synthesize local offline WAV narration via OHF-Voice Piper."""
    if not model_path.exists():
        raise SystemExit(f"Error: Piper voice model not found: {model_path}")
    wav_path.parent.mkdir(parents=True, exist_ok=True)
    voice = PiperVoice.load(str(model_path))
    resolved_speaker = speaker_id if voice.config.num_speakers > 1 else None
    syn_config = SynthesisConfig(
        speaker_id=resolved_speaker,
        length_scale=round(1.0 / max(0.5, min(2.0, speed)), 3),
        sentence_silence=max(0.0, sentence_silence),
    )
    with wave.open(str(wav_path), "wb") as wav_file:
        voice.synthesize_wav(text, wav_file, syn_config=syn_config)
    return wav_path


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


def verify_spoken_completeness(
    raw_words: list[dict[str, Any]],
    script_text: str,
) -> dict[str, Any]:
    """Compare raw Whisper tokens against script text BEFORE reconciliation to catch drops/loops."""
    def norm(w: str) -> str:
        return re.sub(r"[^a-z0-9']+", "", w.lower())

    script_norm = [norm(w) for w in script_text.split() if norm(w)]
    spoken_norm = [norm(w["word"]) for w in raw_words if norm(w["word"])]
    if not script_norm:
        return {"coverage": 1.0, "missing_runs": [], "max_missing_run": 0, "repeated_words": []}

    matcher = difflib.SequenceMatcher(None, spoken_norm, script_norm, autojunk=False)
    matched = 0
    missing_runs: list[list[str]] = []
    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag == "equal":
            matched += j2 - j1
        elif tag == "replace":
            # Single-word homophones count toward length; larger shortfalls flag real drops
            common = min(i2 - i1, j2 - j1)
            matched += common
            if (j2 - j1) > common + 1:
                missing_runs.append(script_norm[j1 + common : j2])
        elif tag == "insert":
            missing_runs.append(script_norm[j1:j2])

    repeated: list[str] = []
    for idx in range(1, len(spoken_norm)):
        if spoken_norm[idx] == spoken_norm[idx - 1] and spoken_norm[idx] not in {"had", "that"}:
            repeated.append(spoken_norm[idx])

    max_run = max((len(r) for r in missing_runs), default=0)
    return {
        "coverage": round(matched / len(script_norm), 3),
        "missing_runs": [" ".join(r) for r in missing_runs],
        "max_missing_run": max_run,
        "repeated_words": repeated,
    }


def transcribe_with_whisper(
    media_path: Path,
    model_name: str = "small.en",
    language: str | None = "en",
    device: str = "auto",
    compute_type: str = "int8",
    script_text: str | None = None,
) -> dict[str, Any]:
    """Transcribe audio/video using faster-whisper with completeness verification."""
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
    raw_words: list[dict[str, Any]] = []
    for seg in raw_segments:
        words = [
            {
                "word": w.word.strip(),
                "start": round(float(w.start), 3),
                "end": round(float(w.end), 3),
                "probability": round(float(w.probability), 4),
            }
            for w in (seg.words or [])
            if w.word.strip()
        ]
        raw_words.extend(words)
        segments.append(
            {
                "start": round(float(seg.start), 3),
                "end": round(float(seg.end), 3),
                "text": seg.text.strip(),
                "words": words,
            }
        )

    completeness = (
        verify_spoken_completeness(raw_words, script_text)
        if script_text and script_text.strip()
        else {"coverage": 1.0, "missing_runs": [], "max_missing_run": 0, "repeated_words": []}
    )
    all_words = raw_words
    if script_text and script_text.strip():
        all_words = reconcile_words_with_script(raw_words, script_text)
        segments = group_words_into_segments(all_words, max_words=5)

    return {
        "language": info.language,
        "duration": round(float(info.duration), 3),
        "segments": segments,
        "words": all_words,
        "raw_words": raw_words,
        "completeness": completeness,
    }


def group_words_into_segments(
    words: list[dict[str, Any]],
    max_words: int = 5,
) -> list[dict[str, Any]]:
    """Group word timings into readable 3-5 word caption phrases."""
    segments: list[dict[str, Any]] = []
    for i in range(0, len(words), max_words):
        chunk = words[i : i + max_words]
        if not chunk:
            continue
        segments.append(
            {
                "start": chunk[0]["start"],
                "end": chunk[-1]["end"],
                "text": " ".join(w["word"] for w in chunk),
                "words": chunk,
            }
        )
    return segments


def read_text_arg(text: str, file_arg: str | None) -> str:
    """Resolve inline text or UTF-8 file text."""
    resolved = Path(file_arg).read_text(encoding="utf-8") if file_arg else text
    if not resolved or not resolved.strip():
        raise SystemExit("Error: provide non-empty text or --file.")
    return resolved.strip()


def cmd_chatterbox(args: argparse.Namespace) -> None:
    """Generate local Chatterbox-Turbo-ONNX CPU narration (Michael ref) with Kokoro fallback."""
    direction_json_path: Path | None = Path(args.direction_json) if args.direction_json else None
    if direction_json_path:
        raw = json.loads(direction_json_path.read_text(encoding="utf-8"))
        cues = raw.get("cues", raw) if isinstance(raw, dict) else raw
        text = " ".join(str(c.get("text", "")).strip() for c in cues if str(c.get("text", "")).strip())
    else:
        text = read_text_arg(args.text, args.file)

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    raw_wav = out_dir / f"{args.name}.raw.wav" if args.normalize else out_dir / f"{args.name}.wav"
    final_wav = out_dir / f"{args.name}.wav"

    used_fallback = False
    if not CHATTERBOX_PYTHON.exists() or not CHATTERBOX_SCRIPT.exists():
        if not args.fallback_kokoro:
            raise SystemExit("Error: .venv-chatterbox or scripts/chatterbox_tts.py not found.")
        print("[voice_pipeline] Chatterbox runtime missing; falling back to Kokoro am_michael.")
        used_fallback = True
    else:
        cmd = [
            str(CHATTERBOX_PYTHON),
            str(CHATTERBOX_SCRIPT),
            "--ref-wav",
            str(args.ref_wav),
            "--dtype",
            str(args.dtype),
            "--repetition-penalty",
            str(args.repetition_penalty),
            "--tempo",
            str(args.tempo),
            "--auto-wpm-min",
            str(args.auto_wpm_min),
            "--out",
            str(raw_wav),
        ]
        if args.no_trim:
            cmd.append("--no-trim")
        if direction_json_path:
            cmd.extend(["--direction-json", str(direction_json_path)])
        else:
            cmd.append(text)
        try:
            subprocess.run(cmd, check=True)
        except subprocess.CalledProcessError as exc:
            if not args.fallback_kokoro:
                raise SystemExit(f"Chatterbox synthesis failed (exit {exc.returncode}).") from exc
            print(f"[voice_pipeline] Chatterbox failed (exit {exc.returncode}); falling back to Kokoro am_michael.")
            used_fallback = True

    if used_fallback:
        fallback_args = argparse.Namespace(
            text=args.text,
            file=args.file,
            direction_json=args.direction_json,
            voice="am_michael",
            speed=1.02,
            sentence_pause=0.20,
            clause_pause=0.08,
            name=args.name,
            out_dir=args.out_dir,
            normalize=args.normalize,
            captions=args.captions,
            whisper_model=args.whisper_model,
            language=args.language,
        )
        cmd_kokoro(fallback_args)
        return

    if args.normalize:
        normalize_audio_ffmpeg(raw_wav, final_wav)
        raw_wav.unlink(missing_ok=True)

    duration = probe_duration(final_wav)
    words = len([w for w in text.split() if w not in ("—", "-")])
    wpm = round((words / max(0.1, duration)) * 60.0, 1)
    print(f"Chatterbox WAV: {final_wav} ({duration}s, {words} words, {wpm} WPM, ref={args.ref_wav})")

    if args.captions:
        result = transcribe_with_whisper(
            final_wav,
            model_name=args.whisper_model,
            language=args.language,
            script_text=text,
        )
        (out_dir / f"{args.name}.alignment.json").write_text(json.dumps(result, indent=2), encoding="utf-8")
        comp = result["completeness"]
        print(
            f"Completeness check: coverage={comp['coverage']:.1%}, "
            f"max_missing_run={comp['max_missing_run']}, "
            f"missing_runs={comp['missing_runs']}, "
            f"repeated={comp['repeated_words']}"
        )
        if comp["max_missing_run"] or comp["coverage"] < 0.90 or comp["repeated_words"]:
            msg = (
                f"[voice_pipeline] Incomplete narration detected "
                f"(coverage={comp['coverage']:.1%}, missing={comp['missing_runs']})."
            )
            if args.fallback_kokoro:
                print(f"{msg} Falling back to Kokoro am_michael.")
                fallback_args = argparse.Namespace(
                    text=args.text,
                    file=args.file,
                    direction_json=args.direction_json,
                    voice="am_michael",
                    speed=1.02,
                    sentence_pause=0.20,
                    clause_pause=0.08,
                    name=args.name,
                    out_dir=args.out_dir,
                    normalize=args.normalize,
                    captions=args.captions,
                    whisper_model=args.whisper_model,
                    language=args.language,
                )
                cmd_kokoro(fallback_args)
                return
            raise SystemExit(msg)

        paths = write_caption_files(result["segments"], result["words"], out_dir / args.name)
        reconciled_cnt = sum(1 for w in result["words"] if w.get("reconciled"))
        print(f"Captions:   {paths['remotion']}, {paths['srt']}, {paths['vtt']}")
        print(f"Pronunciation check: {len(result['words'])} words aligned ({reconciled_cnt} reconciled).")


def cmd_kokoro(args: argparse.Namespace) -> None:
    """Generate local Kokoro-82M CPU WAV narration (text or directed JSON) and optional captions."""
    if not KOKORO_PYTHON.exists():
        raise SystemExit(f"Error: Kokoro venv python not found: {KOKORO_PYTHON}")

    direction_json_path: Path | None = Path(args.direction_json) if args.direction_json else None
    if direction_json_path:
        raw = json.loads(direction_json_path.read_text(encoding="utf-8"))
        cues = raw.get("cues", raw) if isinstance(raw, dict) else raw
        text = " ".join(str(c.get("text", "")).strip() for c in cues if str(c.get("text", "")).strip())
    else:
        text = read_text_arg(args.text, args.file)

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    raw_wav = out_dir / f"{args.name}.raw.wav" if args.normalize else out_dir / f"{args.name}.wav"
    final_wav = out_dir / f"{args.name}.wav"

    cmd = [
        str(KOKORO_PYTHON),
        str(KOKORO_SCRIPT),
        "--voice",
        args.voice,
        "--speed",
        str(args.speed),
        "--sentence-pause",
        str(args.sentence_pause),
        "--clause-pause",
        str(args.clause_pause),
        "--out",
        str(raw_wav),
    ]
    if direction_json_path:
        cmd.extend(["--direction-json", str(direction_json_path)])
    else:
        cmd.append(text)
    subprocess.run(cmd, check=True)

    if args.normalize:
        normalize_audio_ffmpeg(raw_wav, final_wav)
        raw_wav.unlink(missing_ok=True)

    duration = probe_duration(final_wav)
    print(f"Kokoro WAV: {final_wav} ({duration}s, voice={args.voice})")

    if args.captions:
        result = transcribe_with_whisper(
            final_wav,
            model_name=args.whisper_model,
            language=args.language,
            script_text=text,
        )
        comp = result["completeness"]
        print(
            f"Completeness check: coverage={comp['coverage']:.1%}, "
            f"max_missing_run={comp['max_missing_run']}, "
            f"missing_runs={comp['missing_runs']}, "
            f"repeated={comp['repeated_words']}"
        )
        if comp["max_missing_run"] >= 3 or comp["coverage"] < 0.85:
            raise SystemExit(
                f"[voice_pipeline] Incomplete Kokoro narration detected "
                f"(coverage={comp['coverage']:.1%}, missing={comp['missing_runs']})."
            )
        paths = write_caption_files(result["segments"], result["words"], out_dir / args.name)
        reconciled_cnt = sum(1 for w in result["words"] if w.get("reconciled"))
        print(f"Captions:   {paths['remotion']}, {paths['srt']}, {paths['vtt']}")
        print(f"Pronunciation check: {len(result['words'])} words aligned ({reconciled_cnt} reconciled).")


def cmd_piper(args: argparse.Namespace) -> None:
    """Generate local Piper WAV narration and optional Whisper captions."""
    text = read_text_arg(args.text, args.file)
    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    raw_wav = out_dir / f"{args.name}.raw.wav" if args.normalize else out_dir / f"{args.name}.wav"
    final_wav = out_dir / f"{args.name}.wav"

    generate_piper_tts(
        text=text,
        model_path=Path(args.voice_model),
        wav_path=raw_wav,
        speed=args.speed,
        sentence_silence=args.sentence_silence,
        speaker_id=args.speaker_id,
    )

    if args.normalize:
        normalize_audio_ffmpeg(raw_wav, final_wav)
        raw_wav.unlink(missing_ok=True)

    duration = probe_duration(final_wav)
    print(f"Piper WAV: {final_wav} ({duration}s)")

    if args.captions:
        result = transcribe_with_whisper(
            final_wav,
            model_name=args.whisper_model,
            language=args.language,
            script_text=text,
        )
        paths = write_caption_files(result["segments"], result["words"], out_dir / args.name)
        print(f"Captions:  {paths['remotion']}, {paths['srt']}, {paths['vtt']}")


def cmd_tts(args: argparse.Namespace) -> None:
    """Generate Edge TTS fallback audio + word timings."""
    text = read_text_arg(args.text, args.file)
    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    raw_audio = out_dir / f"{args.name}.raw.mp3" if args.normalize else out_dir / f"{args.name}.mp3"
    final_audio = out_dir / f"{args.name}.mp3"

    words = asyncio.run(
        generate_edge_tts(
            text=text,
            voice=args.voice,
            rate=args.rate,
            pitch=args.pitch,
            audio_path=raw_audio,
        )
    )

    if args.normalize:
        normalize_audio_ffmpeg(raw_audio, final_audio)
        raw_audio.unlink(missing_ok=True)

    segments = group_words_into_segments(words, max_words=5)
    paths = write_caption_files(segments, words, out_dir / args.name)

    if args.whisper:
        whisper_result = transcribe_with_whisper(
            final_audio,
            model_name=args.model,
            language=args.language,
            script_text=text,
        )
        whisper_json = out_dir / f"{args.name}.whisper.json"
        whisper_json.write_text(
            json.dumps(whisper_result, indent=2, ensure_ascii=False),
            encoding="utf-8",
        )
        print(f"Whisper JSON: {whisper_json}")

    print(f"Audio:    {final_audio} ({probe_duration(final_audio)}s)")
    print(f"Captions: {paths['remotion']}, {paths['srt']}, {paths['vtt']}, {paths['json']}")


def cmd_transcribe(args: argparse.Namespace) -> None:
    """Transcribe media with faster-whisper and optional script reconciliation."""
    media_path = Path(args.input)
    if not media_path.exists():
        raise SystemExit(f"Error: file not found: {media_path}")

    out_stem = Path(args.out_dir) / media_path.stem if args.out_dir else media_path.with_suffix("")
    out_stem.parent.mkdir(parents=True, exist_ok=True)

    script_text = Path(args.script_file).read_text(encoding="utf-8") if args.script_file else args.script
    result = transcribe_with_whisper(
        media_path,
        model_name=args.model,
        language=args.language,
        device=args.device,
        compute_type=args.compute_type,
        script_text=script_text,
    )
    paths = write_caption_files(result["segments"], result["words"], out_stem)
    print(f"Language: {result['language']} ({result['duration']}s)")
    print(f"Remotion: {paths['remotion']}")
    print(f"JSON:     {paths['json']}")
    print(f"SRT:      {paths['srt']}")
    print(f"VTT:      {paths['vtt']}")


def build_parser() -> argparse.ArgumentParser:
    """Build CLI argument parser."""
    parser = argparse.ArgumentParser(description="Viral Reel Studio voice & caption pipeline")
    sub = parser.add_subparsers(dest="command", required=True)

    cb_cmd = sub.add_parser("chatterbox", help="Generate offline Chatterbox-Turbo-ONNX CPU WAV + captions")
    cb_cmd.add_argument("text", nargs="?", default="", help="Script text to synthesize")
    cb_cmd.add_argument("--file", help="Path to UTF-8 text file instead of inline text")
    cb_cmd.add_argument("--direction-json", help="Path to coherent cue blocks JSON")
    cb_cmd.add_argument("--ref-wav", default=str(CHATTERBOX_DEFAULT_REF), help="Speaker reference WAV")
    cb_cmd.add_argument("--dtype", default="q8", choices=["q8", "q4", "fp32"], help="Chatterbox ONNX precision")
    cb_cmd.add_argument("--repetition-penalty", type=float, default=1.2, help="Repetition penalty")
    cb_cmd.add_argument("--tempo", type=float, default=1.0, help="Subtle pitch-preserving atempo (1.00-1.07)")
    cb_cmd.add_argument("--auto-wpm-min", type=float, default=0.0, help="Gentle auto-tempo target min WPM (0 disables)")
    cb_cmd.add_argument("--no-trim", action="store_true", help="Disable edge silence trimming")
    cb_cmd.add_argument("--no-fallback", dest="fallback_kokoro", action="store_false", help="Disable Kokoro fallback")
    cb_cmd.add_argument("--fallback-kokoro", dest="fallback_kokoro", action="store_true", help="Explicitly allow a different voice")
    cb_cmd.set_defaults(fallback_kokoro=False)
    cb_cmd.add_argument("--name", default="narration", help="Output filename stem")
    cb_cmd.add_argument("--out-dir", default="assets/audio", help="Output directory")
    cb_cmd.add_argument("--normalize", action="store_true", help="Normalize to -16 LUFS via FFmpeg")
    cb_cmd.add_argument("--captions", action="store_true", help="Run Whisper + script alignment for captions")
    cb_cmd.add_argument("--whisper-model", default="small.en", help="Whisper model for --captions")
    cb_cmd.add_argument("--language", default="en", help="Language code for Whisper")
    cb_cmd.set_defaults(func=cmd_chatterbox)

    kokoro_cmd = sub.add_parser("kokoro", help="Generate offline Kokoro-82M CPU WAV + optional captions")
    kokoro_cmd.add_argument("text", nargs="?", default="", help="Script text to synthesize")
    kokoro_cmd.add_argument("--file", help="Path to UTF-8 text file")
    kokoro_cmd.add_argument("--direction-json", help="Path to directed phrase cues JSON")
    kokoro_cmd.add_argument("--voice", default="am_michael", help="Kokoro voice (default: am_michael)")
    kokoro_cmd.add_argument("--speed", type=float, default=1.0, help="Speech speed multiplier")
    kokoro_cmd.add_argument("--sentence-pause", type=float, default=0.28, help="Pause between sentences (s)")
    kokoro_cmd.add_argument("--clause-pause", type=float, default=0.11, help="Pause at clauses (s)")
    kokoro_cmd.add_argument("--name", default="narration", help="Output filename stem")
    kokoro_cmd.add_argument("--out-dir", default="assets/audio", help="Output directory")
    kokoro_cmd.add_argument("--normalize", action="store_true", help="Normalize to -16 LUFS via FFmpeg")
    kokoro_cmd.add_argument("--captions", action="store_true", help="Run Whisper + script alignment for captions")
    kokoro_cmd.add_argument("--whisper-model", default="small.en", help="Whisper model for --captions")
    kokoro_cmd.add_argument("--language", default="en", help="Language code for Whisper")
    kokoro_cmd.set_defaults(func=cmd_kokoro)

    piper_cmd = sub.add_parser("piper", help="Generate offline Piper TTS WAV + optional captions")
    piper_cmd.add_argument("text", nargs="?", default="", help="Script text to synthesize")
    piper_cmd.add_argument("--file", help="Path to UTF-8 text file instead of inline text")
    piper_cmd.add_argument("--voice-model", default=str(DEFAULT_PIPER_MODEL), help="Path to .onnx Piper model")
    piper_cmd.add_argument("--speaker-id", type=int, default=0, help="Speaker index for multi-speaker models")
    piper_cmd.add_argument("--speed", type=float, default=1.05, help="Speech speed multiplier (0.5 to 2.0)")
    piper_cmd.add_argument("--sentence-silence", type=float, default=0.22, help="Pause between sentences (s)")
    piper_cmd.add_argument("--name", default="narration", help="Output filename stem")
    piper_cmd.add_argument("--out-dir", default="assets/audio", help="Output directory")
    piper_cmd.add_argument("--normalize", action="store_true", help="Normalize to -16 LUFS via FFmpeg")
    piper_cmd.add_argument("--captions", action="store_true", help="Run Whisper + script alignment for captions")
    piper_cmd.add_argument("--whisper-model", default="tiny.en", help="Whisper model for --captions")
    piper_cmd.add_argument("--language", default="en", help="Language code for Whisper")
    piper_cmd.set_defaults(func=cmd_piper)

    tts = sub.add_parser("tts", help="Generate Edge TTS fallback voiceover + word timings")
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
    tr.add_argument("--script", default=None, help="Original script text for word reconciliation")
    tr.add_argument("--script-file", default=None, help="Path to UTF-8 script file for word reconciliation")
    tr.add_argument("--out-dir", default=None, help="Output directory (defaults next to input)")
    tr.set_defaults(func=cmd_transcribe)

    aiden = sub.add_parser("aiden",help="Render approved local Aiden narration")
    aiden.add_argument("project",type=Path)
    aiden.set_defaults(func=cmd_aiden)
    ming = sub.add_parser("ming", help="Render approved local Ming narration")
    ming.add_argument("project", type=Path)
    ming.set_defaults(func=cmd_ming)
    return parser


def cmd_aiden(args):
    sys.path.insert(0, str(Path(__file__).resolve().parent / "studio_tools"))
    from aiden import produce
    produce(args.project)

def cmd_ming(args):
    sys.path.insert(0, str(Path(__file__).resolve().parent / "studio_tools"))
    from ming import produce
    produce(args.project)


def main() -> int:
    args = build_parser().parse_args()
    args.func(args)
    return 0


if __name__ == "__main__":
    sys.exit(main())
