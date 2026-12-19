"""Local production assistant. Run from the studio root. Never uploads."""
import argparse
import difflib
import json
import math
from pathlib import Path
import re
import shutil
import subprocess
import sys
from datetime import date

ROOT = Path(__file__).resolve().parents[2]


def read(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def write(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def require(ok, message):
    if not ok:
        raise ValueError(message)


def init(topic, slug):
    require(topic.strip() and re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug), "Supply topic and kebab-case slug")
    queue = ROOT / "production/production-queue.json"
    data = read(queue)
    rows = data["projects"]
    matches = [p for p in rows if p["slug"] == slug]
    require(not matches or len(matches) == 1 and matches[0]["status"] == "Idea", "Existing production. Resume in its folder.")
    if matches:
        row = matches[0]
    else:
        number = max(data["nextProjectId"], max((int(p["projectId"]) for p in rows), default=0) + 1)
        row = dict(projectId=f"{number:03}", slug=slug, title=topic, status="Idea",
                   currentVersion=None, exportPath=None, publicationStatus="Unpublished")
        rows.append(row)
        data["nextProjectId"] = number + 1
    row["folder"] = f"projects/{row['projectId']}-{slug}"
    dest = ROOT / row["folder"]
    require(dest.resolve().parent == (ROOT / "projects").resolve() and not dest.exists(), "Unsafe or existing destination")
    shutil.copytree(ROOT / "templates/short-project-template", dest)
    for folder in ["renders", "audio", "captions", "illustrations"]:
        (dest / folder).mkdir(exist_ok=True)
    board = read(dest / "storyboard.json")
    board.update(project=dest.name, title=topic)
    write(dest / "storyboard.json", board)
    manifest=read(dest/"manifest.json")
    from director import template
    manifest.update(project_id=row["projectId"],topic=topic,portable=True,studioWorkflow="v2.0")
    write(dest/"director.json",dict(template(), explanation=dict(cause="", takeaway="")))
    write(dest/"manifest.json",manifest)
    data["updatedAt"] = date.today().isoformat()
    temp = queue.with_suffix(".tmp")
    write(temp, data)
    temp.replace(queue)
    print(dest)


def expand(match):
    n=int(match.group())
    units="zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
    if n<20:
        return units[n]
    return "zero ten twenty thirty forty fifty sixty seventy eighty ninety".split()[n//10]+(" "+units[n%10] if n%10 else "")


def tokens(s):
    s=re.sub(r"\b[0-9]{1,2}\b",expand,s.replace("%"," percent "))
    return re.findall(r"[a-z0-9]+(?:'[a-z0-9]+)*", s.lower().replace("’", "'"))


def profile_for(folder):
    manifest = folder / "manifest.json"
    if manifest.exists():
        m = read(manifest)
        if m.get("voice_profile_id") == "inclusionAI/Ming-3.0-tts-0.5B" and m.get("voice_hash"):
            return read(ROOT / "production/voice-ming-v3.json")
        if m.get("voice_profile_id") == "chatterbox_michael" and m.get("voice_hash"):
            return read(ROOT / "production/voice-michael-v1.json")
    return read(ROOT / "production/voice-profile.json")


def plan(folder, alignment=None):
    config = read(folder / "narration-direction.json")
    require(config["voice"] == profile_for(folder)["id"], "Check voice against the studio baseline")
    cues = config["cues"]
    script = (folder / "script.txt").read_text(encoding="utf-8-sig")
    require(cues and tokens(script) and tokens(script) == tokens(" ".join(c["text"] for c in cues)), "Script and cues disagree")
    for i, c in enumerate(cues):
        for key in ("beat", "emotion", "purpose", "rhythm", "visual_sync", "text"):
            require(c[key].strip() and "<" not in c[key], f"Cue {i}: fill {key}")
        require(0 <= c["pause_after"] <= 2 and not re.search(r"[\[\](){}]", c["text"]), f"Cue {i}: pause or stage direction")
        require(1 <= len(tokens(c["text"])) <= 22, f"Cue {i}: split at a thought boundary")
        require(c["emphasize"] and all(tokens(w) and set(tokens(w)) <= set(tokens(c["text"])) for w in c["emphasize"]), f"Cue {i}: stress words missing")
    if alignment is None:
        return {"words": len(tokens(script)), "phrases": len(cues)}
    raw = read(alignment)
    check = raw["completeness"]
    if "raw_words" in raw:
        require(not unresolved(raw, folder/"script.txt"),"Review raw Whisper discrepancies")
    else:
        require(check["coverage"] >= .9 and check["max_missing_run"] == 0 and not check["repeated_words"], "Review raw Whisper discrepancies")
    words = [(t, w) for w in raw.get("raw_words",raw["words"]) for t in tokens(w["word"])]
    if "raw_words" in raw:
        words = list(zip(tokens(script),[w for _,w in words],strict=True))
    require([t for t, _ in words] == tokens(script), "Alignment does not match script")
    require(all(0 <= w["start"] <= w["end"] <= raw["duration"] + .05 for _, w in words)
            and all(a["start"] <= b["start"] for (_, a), (_, b) in zip(words, words[1:])), "Check word times")
    beats = []
    offset = 0
    for c in cues:
        phrase = words[offset:offset+len(tokens(c["text"]))]
        offset += len(phrase)
        start, end = phrase[0][1]["start"], phrase[-1][1]["end"]
        require(end > start, "Zero-length phrase")
        beats.append(dict(beat=c["beat"], startFrame=round(start*30), endFrame=math.ceil(end*30),
                          accents=[dict(word=t, frame=round(w["start"]*30)) for t, w in phrase
                                   if t in tokens(" ".join(c["emphasize"]))],
                          measuredGap=round(words[offset][1]["start"]-end, 3) if offset < len(words) else None,
                          wpm=round(len(phrase)*60/(end-start)), action=c["visual_sync"]))
    return beats


def board_check(path, frames):
    scenes = read(path)["scenes"]
    cursor = 0
    for scene in scenes:
        start, end = round(scene["startSec"] * 30), round(scene["endSec"] * 30)
        require(start == cursor and end > start, f"Check cut at {cursor}")
        for field in ("focalSubject", "before", "after", "continuity", "accentWord"):
            require(scene[field].strip(), f"Missing {field} at {start}")
        keys = scene["keys"]
        times = [k["frame"] for k in keys]
        require(len(keys) >= 2 and all(type(f) is int and start <= f < end for f in times)
                and times == sorted(set(times)), f"Check pose timing at {start}")
        require(all(k["pose"].strip() for k in keys) and all(k["easeToNext"].strip() for k in keys[:-1]),
                f"Missing pose or spacing at {start}")
        require(start <= scene["accentFrame"] < end, f"Accent outside shot at {start}")
        cursor = end
    require(scenes and cursor == frames, "Storyboard does not cover the full film")
    return len(scenes)


def speech_changes(raw, script):
    heard = tokens(" ".join(w["word"] for w in raw["raw_words"]))
    expected = tokens(script)
    return [dict(expected=expected[i:j], heard=heard[k:l], wordIndex=i)
            for tag, i, j, k, l in difflib.SequenceMatcher(None, expected, heard, autojunk=False).get_opcodes()
            if tag != "equal"]


def unresolved(raw,script):
    # Only explicit, documented homophones. Retain raw measurements and every substitution.
    notes=script.with_suffix(".homophones.json")
    pairs=read(notes) if notes.exists() else []
    allowed={(p["expected"],p["heard"]) for p in pairs if p["reason"].strip()}
    return [d for d in speech_changes(raw,script.read_text(encoding="utf-8-sig"))
            if len(d["expected"])!=1 or len(d["heard"])!=1 or (d["expected"][0],d["heard"][0]) not in allowed]


def qc(video, script, out, device):
    import hashlib
    original_hash=hashlib.sha256(video.read_bytes()).hexdigest()
    out.mkdir(parents=True, exist_ok=False)
    meta = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-show_streams", "-of", "json", video]))
    v, a = [next(s for s in meta["streams"] if s["codec_type"] == kind) for kind in ("video", "audio")]
    require((v["width"], v["height"], v["codec_name"], v["avg_frame_rate"], v["pix_fmt"] in ("yuv420p", "yuvj420p")) ==
            (1080, 1920, "h264", "30/1", True), "Video format")
    require((a["codec_name"], a["sample_rate"], a["channels"]) == ("aac", "48000", 2), "Audio format")
    seconds = max(float(v["duration"]), float(a["duration"]))
    # Allow one frame for AAC padding at the upper boundary.
    if seconds < 26 or seconds > 30 + 1/30:
        print(f"Timing advisory: {seconds:.3f}s including ending. Prefer 26–30s. Check closure and document any exception.")
    require(abs(float(v["duration"])-float(a["duration"])) < .1, "A/V length mismatch")
    write(out / "streams.json", meta)
    log = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", video,
                          "-vf", "blackdetect=d=0.25,freezedetect=n=-60dB:d=2",
                          "-af", "silencedetect=n=-45dB:d=2,loudnorm=I=-16:TP=-1.5:print_format=json",
                          "-f", "null", "-"], capture_output=True, text=True, check=True).stderr
    (out / "analysis.log").write_text(log, encoding="utf-8")
    levels = json.JSONDecoder().raw_decode(log[log.rindex("{"):])[0]
    flags = [line for line in log.splitlines() if re.search("black_start|freeze_start|silence_start", line)]
    subprocess.run(["ffmpeg", "-v", "error", "-i", video, "-vf",
                    f"select='not(mod(n,30))+eq(n,{int(v['nb_frames'])-1})',scale=216:384,tile=5x4",
                    "-fps_mode", "vfr", str(out / "sheet-%02d.png")], check=True)
    speech = out / "speech.json"
    subprocess.run([sys.executable, ROOT / "scripts/experimental_whisper.py", "--device", device,
                    "--audio", video, "--script", script, "--out", speech], check=True)
    raw = read(speech)
    check = raw["completeness"]
    require(tokens(script.read_text(encoding="utf-8-sig")), "Empty script")
    changes = speech_changes(raw, script.read_text(encoding="utf-8-sig"))
    passed = (not unresolved(raw,script) and not flags and -17 <= float(levels["input_i"]) <= -14 and float(levels["input_tp"]) <= -1
              and not check["repeated_words"])
    result = dict(technicalPass=passed, rawDifferences=changes, flags=flags, loudness=levels["input_i"], peak=levels["input_tp"],
                  completeness=check, creativeReview="pending", listening="pending", rights="pending")
    require(original_hash==hashlib.sha256(video.read_bytes()).hexdigest(),"Video changed during review")
    result["video_sha256"]=original_hash
    write(out / "report.json", result)
    print(result)
    require(passed, "Review flags and fix or document intentional choices")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    new = commands.add_parser("init")
    new.add_argument("topic")
    new.add_argument("slug")
    check = commands.add_parser("plan")
    check.add_argument("folder", type=Path)
    check.add_argument("--alignment", type=Path)
    check.add_argument("--out", type=Path)
    board = commands.add_parser("board")
    board.add_argument("path", type=Path)
    board.add_argument("frames", type=int)
    final = commands.add_parser("qc")
    for key in ("video", "script", "out"):
        final.add_argument(key, type=Path)
    final.add_argument("--device", choices=["cpu", "cuda"], default="cpu")
    for name in ("resume","proof"):
        sub=commands.add_parser(name)
        sub.add_argument("folder",type=Path)
        if name=="proof":
            sub.add_argument("board",type=Path)
            sub.add_argument("frames",type=int)
    args = parser.parse_args()
    if args.command in ("resume","proof"):
        import portable
        if args.command=="resume": portable.resume(args.folder)
        else: portable.validate(args.folder,args.board,args.frames,False)
    elif args.command == "init":
        init(args.topic, args.slug)
    elif args.command == "board":
        print(board_check(args.path, args.frames), "shots checked")
    elif args.command == "plan":
        result = plan(args.folder, args.alignment)
        if args.out:
            require(not args.out.exists(), "Version the output")
            write(args.out, result)
        print(json.dumps(result, indent=2))
    else:
        qc(args.video, args.script, args.out, args.device)
