"""Standard (non-Turbo) Chatterbox trial with its documented expression controls."""
import argparse
import json
import os
from pathlib import Path
import time

ROOT=Path(__file__).resolve().parent.parent
os.environ['HF_HOME']=str(ROOT/'assets/models/experimental-hf')
os.environ['HF_HUB_DISABLE_XET']='1'
os.environ['HF_HUB_OFFLINE']='1'
os.environ['TRANSFORMERS_OFFLINE']='1'
import truststore
truststore.inject_into_ssl()
import torch
import soundfile as sf
from chatterbox.tts import ChatterboxTTS

parser=argparse.ArgumentParser()
parser.add_argument('--file',type=Path,required=True)
parser.add_argument('--out',type=Path,required=True)
parser.add_argument('--device',choices=['cpu','cuda'],default='cuda')
parser.add_argument('--exaggeration',type=float,default=.5)
parser.add_argument('--cfg-weight',type=float,default=.5)
parser.add_argument('--audition-variants',action='store_true')
args=parser.parse_args()
args.out.parent.mkdir(parents=True,exist_ok=True)
if args.out.exists(): raise RuntimeError('Output already exists; choose a new take filename to preserve previous auditions')
manifest=ROOT/'experiments/cinematic-v1/model-standard.json'
if not manifest.exists(): raise RuntimeError('Prepare weights with experimental_fetch.py standard before claiming the GPU')
provenance=json.loads(manifest.read_text())
start=time.perf_counter()
if args.device=='cuda': torch.cuda.reset_peak_memory_stats()
torch.manual_seed(60301)
model=ChatterboxTTS.from_local(Path(provenance['snapshot']),device=args.device)
loaded=time.perf_counter()
with torch.inference_mode():
    wav=model.generate(args.file.read_text(encoding='utf-8'),
        audio_prompt_path=str(ROOT/'assets/voice-samples/chatterbox_michael_ref.wav'),
        exaggeration=args.exaggeration,cfg_weight=args.cfg_weight)
sf.write(args.out,wav.squeeze().cpu().numpy(),model.sr)
result={'model':'ResembleAI/chatterbox','device':args.device,
    'revision':provenance['revision'],
    'exaggeration':args.exaggeration,'cfg_weight':args.cfg_weight,
    'load_seconds':loaded-start,'total_seconds':time.perf_counter()-start,
    'audio_seconds':wav.shape[-1]/model.sr,
    'peak_torch_allocated_mib':torch.cuda.max_memory_allocated()/1048576 if args.device=='cuda' else None,
    'model_license':'MIT','reference':'existing synthetic Michael (Kokoro Apache-2.0)',
    'watermark':'retain built-in Perth watermark; no removal'}
args.out.with_suffix('.json').write_text(json.dumps(result,indent=2))
print(json.dumps(result))
if args.audition_variants:
    for name,exaggeration,cfg_weight,seed in [('curious',.65,.4,60302),('grounded',.4,.6,60303)]:
        torch.manual_seed(seed)
        take_start=time.perf_counter()
        with torch.inference_mode():
            wav=model.generate(args.file.read_text(encoding='utf-8'),
                audio_prompt_path=str(ROOT/'assets/voice-samples/chatterbox_michael_ref.wav'),
                exaggeration=exaggeration,cfg_weight=cfg_weight)
        take_out=args.out.with_name(args.out.stem+'-'+name+'.wav')
        sf.write(take_out,wav.squeeze().cpu().numpy(),model.sr)
        take_result={**result,'exaggeration':exaggeration,'cfg_weight':cfg_weight,
            'warm_take_seconds':time.perf_counter()-take_start,'audio_seconds':wav.shape[-1]/model.sr,
            'peak_torch_allocated_mib':torch.cuda.max_memory_allocated()/1048576 if args.device=='cuda' else None}
        take_result.pop('total_seconds')
        take_result.pop('load_seconds')
        take_result['shared_model_load_seconds']=loaded-start
        take_result['peak_scope']='cumulative since initial batch load'
        take_out.with_suffix('.json').write_text(json.dumps(take_result,indent=2))
