"""Original procedural sound design & FFmpeg audio mixer for Viral Reel Studio.

Generates 100% original (royalty-free / channel-owned) ambient music pads,
swamp water ambience, and synchronized sound effects, then mixes them cleanly
below normalized narration using FFmpeg.
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
import wave
from pathlib import Path
from typing import Any

import numpy as np

SAMPLE_RATE = 48_000


def write_wav_mono(path: Path, samples: np.ndarray, sample_rate: int = SAMPLE_RATE) -> None:
    """Write float32 [-1, 1] mono array to 16-bit PCM WAV."""
    path.parent.mkdir(parents=True, exist_ok=True)
    clipped = np.clip(samples, -0.98, 0.98)
    pcm = (clipped * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        wf.writeframes(pcm.tobytes())


def lowpass_smooth(signal: np.ndarray, window: int) -> np.ndarray:
    """Simple zero-dependency moving-average lowpass filter."""
    if window <= 1:
        return signal
    kernel = np.ones(window, dtype=np.float32) / float(window)
    return np.convolve(signal, kernel, mode="same")


def synth_ambient_bed(duration_s: float, seed: int = 101) -> np.ndarray:
    """Synthesize a dark cinematic D-minor documentary pad."""
    n = int(duration_s * SAMPLE_RATE)
    t = np.linspace(0.0, duration_s, n, endpoint=False, dtype=np.float32)
    rng = np.random.default_rng(seed)

    # Warm sub-bass + D minor 9th harmonic shimmer
    lfo = 0.75 + 0.25 * np.sin(2.0 * np.pi * 0.22 * t)
    pulse = 0.88 + 0.12 * np.sin(2.0 * np.pi * 1.15 * t)
    pad = (
        0.42 * np.sin(2.0 * np.pi * 73.42 * t)
        + 0.24 * np.sin(2.0 * np.pi * 110.00 * t)
        + 0.16 * np.sin(2.0 * np.pi * 146.83 * t) * lfo
        + 0.10 * np.sin(2.0 * np.pi * 174.61 * t) * (1.0 - 0.3 * lfo)
        + 0.08 * np.sin(2.0 * np.pi * 220.00 * t) * pulse
        + 0.05 * np.sin(2.0 * np.pi * 329.63 * t) * lfo
    )

    # Subtle filtered air texture
    air = lowpass_smooth(rng.normal(0.0, 0.03, size=n).astype(np.float32), 65)
    bed = (pad * 0.32 + air) * pulse

    # Smooth fade-in and fade-out
    fade_in = min(n, int(0.8 * SAMPLE_RATE))
    fade_out = min(n, int(1.2 * SAMPLE_RATE))
    bed[:fade_in] *= np.linspace(0.0, 1.0, fade_in, dtype=np.float32)
    bed[-fade_out:] *= np.linspace(1.0, 0.0, fade_out, dtype=np.float32)
    return bed.astype(np.float32)


def synth_water_ambience(duration_s: float, seed: int = 202) -> np.ndarray:
    """Synthesize gentle swamp water lapping ambience."""
    n = int(duration_s * SAMPLE_RATE)
    t = np.linspace(0.0, duration_s, n, endpoint=False, dtype=np.float32)
    rng = np.random.default_rng(seed)
    white = rng.normal(0.0, 1.0, size=n).astype(np.float32)
    brown = np.cumsum(white)
    brown -= np.mean(brown)
    brown = lowpass_smooth(white, 90) * 0.65 + (brown / (np.max(np.abs(brown)) + 1e-6)) * 0.2
    lap = 0.55 + 0.45 * np.sin(2.0 * np.pi * 0.28 * t + 0.5 * np.sin(2.0 * np.pi * 0.09 * t))
    out = brown * lap * 0.18
    fade = min(n, int(0.5 * SAMPLE_RATE))
    out[:fade] *= np.linspace(0.0, 1.0, fade, dtype=np.float32)
    out[-fade:] *= np.linspace(1.0, 0.0, fade, dtype=np.float32)
    return out.astype(np.float32)


def synth_whoosh(duration_s: float = 0.55, seed: int = 303) -> np.ndarray:
    """Synthesize smooth air/water transition whoosh."""
    n = int(duration_s * SAMPLE_RATE)
    t = np.linspace(0.0, duration_s, n, endpoint=False, dtype=np.float32)
    rng = np.random.default_rng(seed)
    noise = lowpass_smooth(rng.normal(0.0, 1.0, size=n).astype(np.float32), 28)
    env = np.sin(np.pi * (t / duration_s)) ** 1.6
    sub = np.sin(2.0 * np.pi * np.linspace(130.0, 48.0, n) * t) * 0.35
    return ((noise * 0.5 + sub) * env * 0.65).astype(np.float32)


def synth_valve_pop(duration_s: float = 0.22) -> np.ndarray:
    """Synthesize subtle organic watertight valve pop."""
    n = int(duration_s * SAMPLE_RATE)
    t = np.linspace(0.0, duration_s, n, endpoint=False, dtype=np.float32)
    freq = np.linspace(380.0, 140.0, n)
    env = np.exp(-t * 22.0)
    return (np.sin(2.0 * np.pi * freq * t) * env * 0.55).astype(np.float32)


def synth_tooth_chime(duration_s: float = 0.42) -> np.ndarray:
    """Synthesize clean scientific discovery chime."""
    n = int(duration_s * SAMPLE_RATE)
    t = np.linspace(0.0, duration_s, n, endpoint=False, dtype=np.float32)
    env = np.exp(-t * 8.5) * np.minimum(1.0, t * 80.0)
    tone = (
        0.55 * np.sin(2.0 * np.pi * 587.33 * t)
        + 0.35 * np.sin(2.0 * np.pi * 880.00 * t)
        + 0.20 * np.sin(2.0 * np.pi * 1174.66 * t)
    )
    return (tone * env * 0.42).astype(np.float32)


def synth_ripple_ping(duration_s: float = 0.32) -> np.ndarray:
    """Synthesize delicate water-droplet sonar ping for sensory ripples."""
    n = int(duration_s * SAMPLE_RATE)
    t = np.linspace(0.0, duration_s, n, endpoint=False, dtype=np.float32)
    freq = np.linspace(720.0, 1080.0, n)
    env = np.exp(-t * 14.0) * np.minimum(1.0, t * 120.0)
    return (np.sin(2.0 * np.pi * freq * t) * env * 0.4).astype(np.float32)


def mix_master_audio(
    narration_wav: Path,
    out_wav: Path,
    total_duration_s: float,
    cues: list[dict[str, Any]],
) -> Path:
    """Generate stems and mix them cleanly below narration via FFmpeg."""
    stems_dir = out_wav.parent / "_stems"
    stems_dir.mkdir(parents=True, exist_ok=True)

    bgm_path = stems_dir / "bgm.wav"
    amb_path = stems_dir / "ambience.wav"
    write_wav_mono(bgm_path, synth_ambient_bed(total_duration_s))
    write_wav_mono(amb_path, synth_water_ambience(total_duration_s))

    sfx_generators = {
        "whoosh": synth_whoosh(),
        "valve_pop": synth_valve_pop(),
        "tooth_chime": synth_tooth_chime(),
        "ripple_ping": synth_ripple_ping(),
    }
    sfx_paths: dict[str, Path] = {}
    for name, arr in sfx_generators.items():
        p = stems_dir / f"sfx_{name}.wav"
        write_wav_mono(p, arr)
        sfx_paths[name] = p

    inputs: list[str] = [
        "-i",
        str(narration_wav),
        "-i",
        str(bgm_path),
        "-i",
        str(amb_path),
    ]
    filter_parts: list[str] = [
        f"[0:a]apad=whole_dur={total_duration_s:.3f},loudnorm=I=-16:TP=-1.5:LRA=11[vo]",
        "[1:a]volume=0.16[bg]",
        "[2:a]volume=0.12[amb]",
    ]
    mix_labels = ["[vo]", "[bg]", "[amb]"]

    for idx, cue in enumerate(cues):
        sfx_type = cue["type"]
        if sfx_type not in sfx_paths:
            continue
        in_idx = 3 + len(mix_labels) - 3
        delay_ms = max(0, int(round(float(cue["time_s"]) * 1000)))
        vol = float(cue.get("volume", 0.28))
        inputs.extend(["-i", str(sfx_paths[sfx_type])])
        lbl = f"[sfx{idx}]"
        filter_parts.append(f"[{in_idx}:a]adelay={delay_ms}|{delay_ms},volume={vol:.2f}{lbl}")
        mix_labels.append(lbl)

    mix_inputs = "".join(mix_labels)
    filter_parts.append(
        f"{mix_inputs}amix=inputs={len(mix_labels)}:duration=first:normalize=0,alimiter=limit=0.95[out]"
    )

    cmd = [
        "ffmpeg",
        "-y",
        *inputs,
        "-filter_complex",
        ";".join(filter_parts),
        "-map",
        "[out]",
        "-t",
        f"{total_duration_s:.3f}",
        "-ar",
        str(SAMPLE_RATE),
        "-ac",
        "2",
        "-c:a",
        "pcm_s16le",
        str(out_wav),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    return out_wav


def main() -> int:
    parser = argparse.ArgumentParser(description="Synthesize and mix audio stems with FFmpeg")
    parser.add_argument("--narration", required=True, help="Path to narration WAV")
    parser.add_argument("--cues", required=True, help="JSON file or inline JSON list of SFX cues")
    parser.add_argument("--duration", type=float, required=True, help="Total duration in seconds")
    parser.add_argument("--out", required=True, help="Output mixed WAV path")
    args = parser.parse_args()

    cues_raw = Path(args.cues).read_text(encoding="utf-8") if Path(args.cues).exists() else args.cues
    cues = json.loads(cues_raw)
    out = mix_master_audio(Path(args.narration), Path(args.out), args.duration, cues)
    print(f"Master audio: {out} ({args.duration:.3f}s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
