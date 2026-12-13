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


def synth_ambient_bed(duration_s: float, seed: int = 101, mood: str = "curiosity") -> np.ndarray:
    """Synthesize a topic-matched harmonic bed (curiosity, playful, wonder, mystery, dramatic)."""
    n = int(duration_s * SAMPLE_RATE)
    t = np.linspace(0.0, duration_s, n, endpoint=False, dtype=np.float32)
    rng = np.random.default_rng(seed)
    mood_key = (mood or "curiosity").strip().lower()

    lfo = 0.78 + 0.22 * np.sin(2.0 * np.pi * 0.25 * t)
    if mood_key == "playful":
        step = (t * (112.0 / 60.0) * 2.0).astype(np.int64) % 8
        notes = np.array([174.61, 220.00, 261.63, 293.66, 349.23, 293.66, 261.63, 220.00], dtype=np.float32)
        freq = notes[step]
        phase = np.cumsum(2.0 * np.pi * freq / SAMPLE_RATE)
        beat_env = np.exp(-5.0 * ((t * (112.0 / 60.0) * 2.0) % 1.0))
        pad = (
            0.22 * np.sin(2.0 * np.pi * 87.31 * t)
            + 0.16 * np.sin(2.0 * np.pi * 130.81 * t)
            + 0.20 * np.sin(phase) * (0.28 + 0.72 * beat_env)
            + 0.08 * np.sin(2.0 * np.pi * 261.63 * t) * lfo
        )
    elif mood_key == "wonder":
        shimmer = 0.7 + 0.3 * np.sin(2.0 * np.pi * 0.42 * t)
        pad = (
            0.30 * np.sin(2.0 * np.pi * 98.00 * t)
            + 0.22 * np.sin(2.0 * np.pi * 146.83 * t)
            + 0.16 * np.sin(2.0 * np.pi * 196.00 * t) * lfo
            + 0.12 * np.sin(2.0 * np.pi * 246.94 * t) * shimmer
            + 0.08 * np.sin(2.0 * np.pi * 392.00 * t) * (1.0 - 0.35 * shimmer)
        )
    elif mood_key == "mystery":
        pulse = 0.85 + 0.15 * np.sin(2.0 * np.pi * 1.45 * t)
        pad = (
            0.34 * np.sin(2.0 * np.pi * 65.41 * t)
            + 0.22 * np.sin(2.0 * np.pi * 98.00 * t)
            + 0.15 * np.sin(2.0 * np.pi * 155.56 * t) * lfo
            + 0.11 * np.sin(2.0 * np.pi * 220.00 * t) * pulse
        )
    elif mood_key == "dramatic":
        pulse = 0.88 + 0.12 * np.sin(2.0 * np.pi * 1.15 * t)
        pad = (
            0.40 * np.sin(2.0 * np.pi * 73.42 * t)
            + 0.24 * np.sin(2.0 * np.pi * 110.00 * t)
            + 0.16 * np.sin(2.0 * np.pi * 146.83 * t) * lfo
            + 0.10 * np.sin(2.0 * np.pi * 174.61 * t) * (1.0 - 0.3 * lfo)
            + 0.08 * np.sin(2.0 * np.pi * 220.00 * t) * pulse
        )
    else:
        step = (t * (108.0 / 60.0) * 2.0).astype(np.int64) % 8
        notes = np.array([130.81, 164.81, 196.00, 246.94, 293.66, 246.94, 196.00, 164.81], dtype=np.float32)
        freq = notes[step]
        phase = np.cumsum(2.0 * np.pi * freq / SAMPLE_RATE)
        pluck = np.exp(-4.5 * ((t * (108.0 / 60.0) * 2.0) % 1.0))
        pad = (
            0.24 * np.sin(2.0 * np.pi * 65.41 * t)
            + 0.18 * np.sin(2.0 * np.pi * 130.81 * t)
            + 0.16 * np.sin(phase) * (0.25 + 0.75 * pluck)
            + 0.10 * np.sin(2.0 * np.pi * 196.00 * t) * lfo
            + 0.07 * np.sin(2.0 * np.pi * 293.66 * t) * (1.0 - 0.2 * lfo)
        )

    air = lowpass_smooth(rng.normal(0.0, 0.022, size=n).astype(np.float32), 70)
    bed = pad * 0.34 + air

    fade_in = min(n, int(0.6 * SAMPLE_RATE))
    fade_out = min(n, int(1.0 * SAMPLE_RATE))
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


def synth_claw_snap(duration_s: float = 0.28, seed: int = 404) -> np.ndarray:
    """Synthesize crisp underwater snapping-claw + cavitation collapse transient."""
    n = int(duration_s * SAMPLE_RATE)
    t = np.linspace(0.0, duration_s, n, endpoint=False, dtype=np.float32)
    rng = np.random.default_rng(seed)
    click = np.sin(2.0 * np.pi * np.linspace(1450.0, 190.0, n) * t) * np.exp(-t * 48.0)
    thump = np.sin(2.0 * np.pi * np.linspace(140.0, 46.0, n) * t) * np.exp(-t * 16.0)
    burst = lowpass_smooth(rng.normal(0.0, 1.0, size=n).astype(np.float32), 18) * np.exp(-t * 32.0)
    return ((click * 0.55 + thump * 0.65 + burst * 0.35) * 0.80).astype(np.float32)


def synth_ice_crack(duration_s: float = 0.36, seed: int = 505) -> np.ndarray:
    """Synthesize subtle crystalline frost/ice settle texture."""
    n = int(duration_s * SAMPLE_RATE)
    t = np.linspace(0.0, duration_s, n, endpoint=False, dtype=np.float32)
    rng = np.random.default_rng(seed)
    sparkle = rng.normal(0.0, 1.0, size=n).astype(np.float32)
    high = sparkle - lowpass_smooth(sparkle, 22)
    pulses = (
        np.exp(-((t - 0.04) ** 2) / 0.00018)
        + 0.7 * np.exp(-((t - 0.14) ** 2) / 0.00022)
        + 0.45 * np.exp(-((t - 0.25) ** 2) / 0.0003)
    )
    return (high * pulses * 0.42).astype(np.float32)


def synth_heartbeat_pulse(duration_s: float = 0.42) -> np.ndarray:
    """Synthesize soft natural double lub-dub heartbeat thump."""
    n = int(duration_s * SAMPLE_RATE)
    t = np.linspace(0.0, duration_s, n, endpoint=False, dtype=np.float32)
    lub = np.sin(2.0 * np.pi * np.linspace(68.0, 42.0, n) * t) * np.exp(-((t - 0.055) ** 2) / 0.0007)
    dub = np.sin(2.0 * np.pi * np.linspace(60.0, 38.0, n) * t) * np.exp(-((t - 0.195) ** 2) / 0.0006)
    return ((lub + 0.72 * dub) * 0.70).astype(np.float32)


def synth_soft_tap() -> np.ndarray:
    """Crisp tactile contact tap for everyday object comparisons."""
    dur = 0.16
    n = int(dur * SAMPLE_RATE)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    env = np.exp(-36.0 * t)
    tone = 0.55 * np.sin(2.0 * np.pi * 520.0 * t) + 0.35 * np.sin(2.0 * np.pi * 1180.0 * t)
    return (tone * env * 0.55).astype(np.float32)


def synth_spark_pop() -> np.ndarray:
    """Warm cheerful upward discovery shimmer pop."""
    dur = 0.38
    n = int(dur * SAMPLE_RATE)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)
    env = np.exp(-11.0 * t)
    tone = 0.45 * np.sin(2.0 * np.pi * 659.25 * t) + 0.35 * np.sin(2.0 * np.pi * 987.77 * t)
    return (tone * env * 0.48).astype(np.float32)


def mix_master_audio(
    narration_wav: Path,
    out_wav: Path,
    total_duration_s: float,
    cues: list[dict[str, Any]],
    mood: str = "curiosity",
    ambience: str = "none",
) -> Path:
    """Generate stems and mix them cleanly below narration via FFmpeg."""
    stems_dir = out_wav.parent / "_stems"
    stems_dir.mkdir(parents=True, exist_ok=True)

    bgm_path = stems_dir / "bgm.wav"
    amb_path = stems_dir / "ambience.wav"
    write_wav_mono(bgm_path, synth_ambient_bed(total_duration_s, mood=mood))
    amb_scale = np.float32(0.22 if mood in ("curiosity", "playful", "wonder") else 0.90)
    bed = (synth_water_ambience(total_duration_s) * amb_scale if ambience == "water"
           else np.zeros(int(total_duration_s * SAMPLE_RATE), dtype=np.float32))
    write_wav_mono(amb_path, bed)

    sfx_generators = {
        "whoosh": synth_whoosh(),
        "valve_pop": synth_valve_pop(),
        "tooth_chime": synth_tooth_chime(),
        "ripple_ping": synth_ripple_ping(),
        "claw_snap": synth_claw_snap(),
        "ice_crack": synth_ice_crack(),
        "heartbeat": synth_heartbeat_pulse(),
        "soft_tap": synth_soft_tap(),
        "spark_pop": synth_spark_pop(),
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
        f"[0:a]apad=whole_dur={total_duration_s:.3f},loudnorm=I=-16:TP=-1.5:LRA=11,asplit=2[vo][vo_sc]",
        "[1:a]volume=0.14[bg_raw]",
        "[bg_raw][vo_sc]sidechaincompress=threshold=0.03:ratio=4:attack=25:release=250[bg]",
        "[2:a]volume=0.10[amb]",
    ]
    mix_labels = ["[vo]", "[bg]", "[amb]"]

    for idx, cue in enumerate(cues):
        sfx_type = cue["type"]
        if sfx_type.startswith("field."):
            import hashlib
            root = Path(__file__).resolve().parents[1] / "assets/sound-effects/field"
            name = sfx_type[6:]
            meta = json.loads((root / "index.json").read_text())[name]
            path = root / (name + ".mp3")
            if meta["license"] != "cc0" or hashlib.sha256(path.read_bytes()).hexdigest() != meta["sha256"]:
                raise ValueError("Unverified recording " + name)
            inputs.extend(["-ss", str(float(cue["offset"])), "-t", str(float(cue["length"]))])
            sfx_paths[sfx_type] = path
        if sfx_type not in sfx_paths:
            raise ValueError(f"Unknown effect {sfx_type}")
        in_idx = len(mix_labels)
        seconds = float(cue["frame"]) / 30 if "frame" in cue else float(cue["time_s"])
        if not 0 <= seconds < total_duration_s:
            raise ValueError(f"Effect {idx} outside the film")
        delay_ms = round(seconds * 1000)
        vol = float(cue.get("volume", 0.28))
        inputs.extend(["-i", str(sfx_paths[sfx_type])])
        lbl = f"[sfx{idx}]"
        filter_parts.append(f"[{in_idx}:a]asetpts=PTS-STARTPTS,adelay={delay_ms}|{delay_ms},volume={vol:.2f}{lbl}")
        mix_labels.append(lbl)

    mix_inputs = "".join(mix_labels)
    filter_parts.append(
        f"{mix_inputs}amix=inputs={len(mix_labels)}:duration=first:normalize=0,alimiter=limit=0.89[out]"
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
    parser.add_argument("--mood", default="curiosity", choices=["curiosity", "playful", "wonder", "mystery", "dramatic"], help="Background music mood preset")
    parser.add_argument("--ambience", choices=["none", "water"], default="none")
    parser.add_argument("--out", required=True, help="Output mixed WAV path")
    args = parser.parse_args()

    cues_raw = Path(args.cues).read_text(encoding="utf-8") if Path(args.cues).exists() else args.cues
    cues = json.loads(cues_raw)
    out = mix_master_audio(Path(args.narration), Path(args.out), args.duration, cues, mood=args.mood, ambience=args.ambience)
    print(f"Master audio: {out} ({args.duration:.3f}s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
