"""One-off local acting comparison. Uses the isolated Ming interpreter after production exits."""
import json, hashlib, sys, time, subprocess, os, threading
from pathlib import Path
import psutil
import torch

os.environ["HF_HUB_OFFLINE"]="1"
cfg=json.loads(Path("production/voice-profile.json").read_text())
ref=Path(cfg["reference"]).resolve()
assert hashlib.sha256(ref.read_bytes()).hexdigest()==cfg["reference_sha256"]
sys.path.insert(0,str(Path(".cache/ming-local/Ming-3.0-tts-"+cfg["runtime_revision"]).resolve()))
from infer import MingTTS, seed_everything

out=Path(".cache/pop-trials")
out.mkdir(exist_ok=True)
lines=["Why does popcorn pop? There's water inside each kernel.","The shell splits open. The starch puffs up like foam."]
directions=["Ask with friendly curiosity, then share a quiet discovery.","Build surprise on splits, then smile gently through the explanation."]
tasks=[("A",[" ".join(lines)],[" ".join(directions)]),("B",lines,directions)]
process=psutil.Process()
samples=[]
def watch():
    while True:
        gpu=subprocess.check_output(["nvidia-smi","--query-gpu=memory.used","--format=csv,noheader,nounits"])
        samples.append((round(process.memory_info().rss/1048576),int(gpu.strip())))
        time.sleep(1)

if __name__=="__main__":
    threading.Thread(target=watch,daemon=True).start()
    seed_everything(cfg["seed"])
    start=time.perf_counter()
    model=MingTTS(str(Path(".cache/ming-local/weights").resolve()),device="cuda:0",text_normalization=False)
    info={"load_s":time.perf_counter()-start,"phrases":lines,"directions":directions,"runs":[]}
    for name,passages,notes in tasks:
        for temp in (0.,.4,.68):
            key=name+str(temp)
            start=time.perf_counter()
            index=len(samples)
            seconds=0
            for i,(words,note) in enumerate(zip(passages,notes)):
                seed_everything(cfg["seed"])
                wav=model.synthesize(task="FREEFORM",text=words,instruction="Mature adult male American science narrator. "+note,
                    instruction_schema="en",prompt_wav_path=str(ref),prompt_text=cfg["reference_text"],
                    use_spk_emb=True,cfg=2.,sigma=.25,temperature=temp,max_length=24,max_decode_steps=400,
                    output_path=str(out/f"{key}-{i}.wav"))
                seconds+=wav.shape[-1]/model.sample_rate
            info["runs"].append(dict(key=key,wall_s=round(time.perf_counter()-start,2),audio_s=seconds,
                rss_mib=max(x[0] for x in samples[index:]),gpu_mib=max(x[1] for x in samples[index:])))
            (out/"measured.json").write_text(json.dumps(info,indent=2))

