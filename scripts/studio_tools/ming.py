"""Offline Ming production. Run via voice_pipeline.py ming PROJECT."""
import os
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

from contract import check_voice, digest, key, record
from short import ROOT, plan, read, require, tokens


def review(folder):
    script = folder / "script.txt"
    notes = read(folder / "first-watch.json")
    require(notes["script_hash"] == digest(script), "Repeat first-watch review for this script")
    for field in "opening subject flow terms time continuity answer".split():
        answer = notes["answers"].get(field, "")
        require(len(answer.strip()) >= 10 and "<" not in answer, "Review " + field)
    text = script.read_text(encoding="utf-8-sig")
    words = tokens(text)
    require(words and len(tokens(notes.get("alternate", ""))) >= 10 and
            tokens(notes["alternate"]) != words and notes.get("decision", "").strip(),
            "Compare a distinct alternate draft and explain the choice")
    syllables = sum(max(1, len(re.findall("[aeiouy]+", w.rstrip("e")))) for w in words)
    sentences = max(1, len(re.findall(r"[.!?]+", text)))
    grade = .39 * len(words) / sentences + 11.8 * syllables / len(words) - 15.59
    print(f"Advisory only: {len(words)} words, approximate grade {grade:.1f}")


def produce(folder):
    folder = folder.resolve()
    profile = read(ROOT / "production/voice-profile.json")
    direction = read(folder / "narration-direction.json")
    review(folder)
    plan(folder)
    check_voice(profile, direction)
    cache = ROOT / ".cache/ming-local"
    runtime = cache / ("Ming-3.0-tts-" + profile["runtime_revision"])
    audio = folder / "audio"
    audio.mkdir(exist_ok=True)
    output = audio / "dry.wav"
    fingerprint = key(profile, direction)
    receipt = audio / "ming.json"
    script = folder / "script.txt"
    identity = dict(cache_key=fingerprint, script_hash=digest(script))
    if output.exists():
        require(receipt.exists() and read(receipt) == dict(identity, voice_hash=digest(output)),
                "Existing take differs. Use a fresh version folder.")
        print("Verified take", output)
        return
    with tempfile.TemporaryDirectory(dir=audio) as temp:
        take = Path(temp) / "dry.wav"
        args = [cache / "venv/Scripts/python.exe", runtime / "infer.py",
                "--model_path", cache / "weights", "--output", take,
                "--text", script.read_text(encoding="utf-8-sig").strip(),
                "--instruction", direction["instruction"], "--seed", str(profile["seed"]),
                "--prompt_wav_path", ROOT / profile["reference"], "--prompt_text", profile["reference_text"]]
        for name, value in profile["settings"].items():
            if value is not False:
                args.append("--" + name)
                if value is not True:
                    args.append(str(value))
        with (cache / "production.lock").open("x") as lock:
            try:
                subprocess.run(args, cwd=ROOT, check=True, env=dict(os.environ, HF_HUB_OFFLINE="1",
                               TRANSFORMERS_OFFLINE="1", PYTHONUTF8="1"))
                require(take.stat().st_size > 44, "Empty Ming output")
                shutil.move(take, output)
                record(receipt, dict(identity, voice_hash=digest(output)))
            finally:
                lock.close()
                (cache / "production.lock").unlink()
    print(output)
