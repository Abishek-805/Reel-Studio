"""Validate new productions, lock the voice and record resumable evidence."""
from pathlib import Path
import hashlib
import json
import sys
import subprocess
from short import ROOT, read, write, require, plan, board_check, tokens, profile_for


def digest(file):
    with file.open("rb") as stream:
        return hashlib.file_digest(stream,"sha256").hexdigest()


def key(profile,direction):
    if isinstance(profile,dict) and (profile.get("runtime_revision") or profile.get("speaker")=="aiden"):
        direction = dict(direction, cues=[{k:v for k,v in c.items() if k not in ("start_s","end_s")}
                                          for c in direction["cues"]])
    return hashlib.sha256(json.dumps([profile,direction],sort_keys=True).encode()).hexdigest()


def check_voice(profile, direction, root=ROOT):
    require(profile["status"] in ("approved","temporary"),"Unapproved profile")
    require(profile["id"]==direction["voice"],"Voice change requires approval")
    require(digest(root/profile["reference"])==profile["reference_sha256"],"Reference changed")
    require(not profile["cloud"],"Local only")
    if profile["id"] == "inclusionAI/Ming-3.0-tts-0.5B" or profile.get("runtime_revision"):
        lock = hashlib.sha256(json.dumps(profile,sort_keys=True).encode()).hexdigest()
        require(lock == "0d7517dc7e100d18a2bc09c95880a4cd15c9a7c8dcbd602879602235f4841aed",
                "Ming configuration changed. Restore approved profile.")
        require(set(direction)=={"voice","cues","instruction"} and direction["instruction"].strip()
                and "<" not in direction["instruction"],"Provide Ming direction without control overrides")
        for path, expected in profile["files"].items():
            require(digest(root/path)==expected,"Ming file changed: "+path)
    if profile.get("speaker") == "aiden" or profile["id"] == "Qwen3-TTS-1.7B-Aiden":
        require(hashlib.sha256(json.dumps(profile,sort_keys=True).encode()).hexdigest()=="f1fd5c857c5986f23621fbd510470f98601b8c432a1f7632de1678ffa2f947e8","Aiden profile changed")
        require(direction["instruction"].strip() and set(direction)=={"voice","instruction","cues"},"Check Aiden direction")
        for path, expected in profile["files"].items():
            require(digest(root/path)==expected,"Aiden runtime or weights changed")
    if profile.get("revision_method"):
        fingerprint=hashlib.sha256()
        for file in sorted((root/"assets/models/chatterbox-turbo-onnx/onnx").glob("*quantized.onnx*")):
            fingerprint.update(bytes.fromhex(digest(file)))
        require(fingerprint.hexdigest()==profile["revision"],"Model revision changed")


def validate_shot(s,assets,claims,sounds):
    l,t,r,b=s["caption_zone"]
    require(80<=l<r<=900 and 180<=t<b<=1500,"Caption overflow")
    for field in ("shot_size","camera","subject","action","transition"):
        require(s[field].strip(),f"Missing {field}")
    require(s["claim_ids"] and set(s["claim_ids"])<=claims,"Claim missing")
    require(s["asset_ids"] and set(s["asset_ids"])<=assets,"Asset missing")
    require(set(s["sfx_ids"])<=sounds,"Cue missing")
    require([round(s[k+"Sec"]*30) for k in ("start","end")]==[s["startFrame"],s["endFrame"]],"Cut mismatch")


def record(file,manifest):
    tmp=file.with_suffix(".tmp")
    write(tmp,manifest)
    tmp.replace(file)


def stage(path, name, action):
    data=read(path)
    try:
        output=action()
        require(output.is_file() and output.stat().st_size>0,"Missing artifact")
    except Exception as e:
        data["stage_status"][name]={"status":"fail","error":str(e)}
        record(path,data)
        raise
    data["stage_status"][name]={"status":"pass","path":output.as_posix(),"hash":digest(output)}
    record(path,data)


def current(state):
    file=Path(state.get("path",""))
    return state.get("status")=="pass" and file.is_file() and digest(file)==state["hash"]


def inputs(folder,m):
    assets=read(folder/"assets-manifest.json")
    files=[folder/name for name in ["script.txt","narration-direction.json","storyboard.json",
                                   "assets-manifest.json","sfx_cues.json","claim-verification.md"]]
    files.extend(ROOT/a["path"] for a in assets.values())
    files.extend(ROOT/m["artifact_paths"][name] for name in ("dry","mix","captions"))
    files.extend(sorted((ROOT/"video-engine/src/projects"/m.get("source_dir",folder.name)).glob("*.*")))
    return key([digest(f) for f in files],[m["composition_id"],m["duration_s"],m["fps"]])


def check_asset(item, root=ROOT):
    require(item["license"].strip() and (root/item["path"]).is_file(),"Missing asset or license")


def preflight(folder):
    file=folder/"manifest.json"
    m=read(file)
    from director import gate as director_gate
    director_gate(folder,full=True)
    if m.get("portable"):
        from portable import gate
        gate(folder)
    direction=read(folder/"narration-direction.json")
    profile=profile_for(folder)
    if profile.get("runtime_revision") or profile.get("speaker")=="aiden":
        from ming import review
        review(folder)
        receipt=read(folder/("audio/aiden.json" if profile.get("speaker")=="aiden" else "audio/ming.json"))
        require(all(m[field]==receipt[field] for field in ("cache_key","script_hash","voice_hash")),
                "Ming take receipt mismatch")
    check_voice(profile,direction)
    require(profile["id"]==m["voice_profile_id"],"Wrong voice")
    require(m["script_hash"]==digest(folder/"script.txt"),"Script changed")
    audio=ROOT/m["artifact_paths"]["dry"]
    require(m["voice_hash"]==digest(audio) and key(profile,direction)==m["cache_key"],"Recording or direction changed")
    plan(folder)
    scenes=read(folder/"storyboard.json")["scenes"]
    board_check(folder/"storyboard.json",round(m["duration_s"]*30))
    assets=read(folder/"assets-manifest.json")
    for item in assets.values():
        check_asset(item)
    claims=(folder/"claim-verification.md").read_text(encoding="utf8")
    ids=set(m["source_ids"])
    require(all(i in claims for i in ids),"Unknown claim")
    sounds={c["id"] for c in read(folder/"sfx_cues.json")}
    count=len(tokens((folder/"script.txt").read_text(encoding="utf8")))
    for s in scenes:
        validate_shot(s,set(assets),ids,sounds)
        a,b=s["narration_word_range"]
        require(0<=a<b<=count,"Invalid word range")
    for c in direction["cues"]:
        require(0<=c["start_s"]<c["end_s"]<=m["duration_s"],"Beat time")
    for name in ("mix","dry","captions","raw"):
        require((ROOT/m["artifact_paths"][name]).is_file(),"Missing "+name)
    return folder/"storyboard.json"


if __name__=="__main__":
    folder=Path(sys.argv[1])
    manifest=folder/"manifest.json"
    stage(manifest,"preflight",lambda:preflight(folder))
    if "--render" in sys.argv:
        data=read(manifest)
        video=ROOT/data["artifact_paths"]["video"]
        def render():
            require(not video.exists(),"Choose a fresh render version")
            subprocess.run(["node","node_modules/@remotion/cli/remotion-cli.js","render",
                            data["composition_id"],str(video),"--concurrency=2","--overwrite=false"],
                           cwd=ROOT/"video-engine",check=True)
            return video.relative_to(ROOT)
        fingerprint=inputs(folder,data)
        if data.get("render_inputs")!=fingerprint or not current(data["stage_status"].get("render",{})):
            stage(manifest,"render",render)
            updated=read(manifest)
            updated["render_inputs"]=fingerprint
            record(manifest,updated)
        # Stills are independent of the movie fingerprint. Rebuild them on cached renders too.
        from thumbnails import create
        data=read(manifest)
        paths=data["artifact_paths"]
        publishing=ROOT/paths["publishing"] if paths.get("publishing") else folder.resolve()/"publishing.md"
        def artwork():
            files=create(folder,video,publishing,video.parent)
            return files["thumbnail-youtube"]
        stage(manifest,"artwork",artwork)
        data=read(manifest)
        paths=data["artifact_paths"]
        paths["publishing"]=publishing.relative_to(ROOT).as_posix()
        config=read(folder/"thumbnail.json")
        for k,name,enabled in [
            ("thumbnail","thumbnail-youtube",True),("cover","cover-vertical",True),
            ("instagram_cover","cover-instagram-safe",config.get("instagram")),
            ("alternate_thumbnail","thumbnail-alt",config.get("alternate"))]:
            if enabled:
                paths[k]=(video.parent/(name+".png")).relative_to(ROOT).as_posix()
            else:
                paths.pop(k,None)
        record(manifest,data)
