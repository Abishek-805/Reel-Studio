"""Opt-in Qwen 0.6B preset-speaker trial; no instruction-control claims or cloning."""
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
from qwen_tts import Qwen3TTSModel

parser=argparse.ArgumentParser()
parser.add_argument('--file',type=Path,required=True)
parser.add_argument('--out',type=Path,required=True)
parser.add_argument('--speaker',default='Ryan')
parser.add_argument('--device',choices=['cpu','cuda'],default='cuda')
args=parser.parse_args()
args.out.parent.mkdir(parents=True,exist_ok=True)
manifest=ROOT/'experiments/cinematic-v1/model-qwen.json'
if not manifest.exists(): raise RuntimeError('Prepare weights with experimental_fetch.py qwen before claiming the GPU')
provenance=json.loads(manifest.read_text())
start=time.perf_counter()
if args.device=='cuda': torch.cuda.reset_peak_memory_stats()
model=Qwen3TTSModel.from_pretrained(provenance['snapshot'],local_files_only=True,
    device_map='cuda:0' if args.device=='cuda' else 'cpu',
    dtype=torch.bfloat16 if args.device=='cuda' else torch.float32,
    attn_implementation='sdpa')
loaded=time.perf_counter()
torch.manual_seed(60301)
with torch.inference_mode():
    wavs,sr=model.generate_custom_voice(text=args.file.read_text(encoding='utf-8'),
        language='English',speaker=args.speaker,max_new_tokens=1800)
sf.write(args.out,wavs[0],sr)
result={'model':'Qwen/Qwen3-TTS-12Hz-0.6B-CustomVoice','speaker':args.speaker,
    'revision':provenance['revision'],
    'device':args.device,'load_seconds':loaded-start,'total_seconds':time.perf_counter()-start,
    'dtype':'bfloat16' if args.device=='cuda' else 'float32',
    'audio_seconds':len(wavs[0])/sr,'instruction_control':False,
    'peak_torch_allocated_mib':torch.cuda.max_memory_allocated()/1048576 if args.device=='cuda' else None,
    'model_license':'Apache-2.0','reference_recording':'none; built-in speaker'}
args.out.with_suffix('.json').write_text(json.dumps(result,indent=2))
print(json.dumps(result))
