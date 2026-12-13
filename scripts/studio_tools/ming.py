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
    require(profile["id"].startswith("inclusionAI/"),"Use the active Aiden command")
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
                env = dict(os.environ, HF_HUB_OFFLINE="1", TRANSFORMERS_OFFLINE="1", PYTHONUTF8="1")
                cues = direction["cues"]
                starts = [i for i,c in enumerate(cues) if "passage_instruction" in c]
                if not starts:
                    subprocess.run(args, cwd=ROOT, check=True, env=env)
                else:
                    require(starts[0] == 0 and len(starts) <= 4, "Direct up to four complete passages from cue zero")
                    parts = []
                    for a,b in zip(starts, starts[1:] + [len(cues)]):
                        note = cues[a]["passage_instruction"].strip()
                        words = " ".join(c["text"] for c in cues[a:b])
                        require(note and "<" not in note and len(tokens(words)) >= 10, "Use connected thoughts")
                        part = Path(temp) / f"part{a}.wav"
                        command = list(args)
                        command[command.index("--output")+1] = part
                        command[command.index("--text")+1] = words
                        command[command.index("--instruction")+1] = direction["instruction"] + " " + note
                        subprocess.run(command, cwd=ROOT, check=True, env=env)
                        parts.extend(["-i", str(part)])
                    subprocess.run(["ffmpeg", "-v", "error", *parts, "-filter_complex",
                                    f"concat=n={len(starts)}:v=0:a=1", str(take)], check=True)
                require(take.stat().st_size > 44, "Empty Ming output")
                shutil.move(take, output)
                record(receipt, dict(identity, voice_hash=digest(output)))
            finally:
                lock.close()
                (cache / "production.lock").unlink()
    print(output)
