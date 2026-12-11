"""Measured alignment with raw completeness verification, before reconciliation."""
import argparse
import json
import os
from pathlib import Path
import sys
import time

ROOT=Path(__file__).resolve().parent.parent
parser=argparse.ArgumentParser()
parser.add_argument('--device',choices=['cpu','cuda'],required=True)
parser.add_argument('--audio',type=Path,required=True)
parser.add_argument('--script',type=Path,required=True)
parser.add_argument('--out',type=Path,required=True)
args=parser.parse_args()
handles=[]
if args.device=='cuda':
    # Read existing CUDA DLLs without changing the working environment.
    directory=ROOT/'tools/ComfyUI/.venv/Lib/site-packages/torch/lib'
    if directory.exists():
        handles.append(os.add_dll_directory(str(directory)))
        os.environ['PATH']=str(directory)+os.pathsep+os.environ['PATH']
sys.path.insert(0,str(ROOT/'scripts'))
from voice_pipeline import transcribe_with_whisper
start=time.perf_counter()
result=transcribe_with_whisper(args.audio,device=args.device,
    compute_type='int8_float16' if args.device=='cuda' else 'int8',
    script_text=args.script.read_text(encoding='utf-8'))
result['wall_seconds']=time.perf_counter()-start
result['device']=args.device
args.out.parent.mkdir(parents=True,exist_ok=True)
args.out.write_text(json.dumps(result,indent=2),encoding='utf-8')
print(json.dumps({k:result[k] for k in ['completeness','wall_seconds','device']}))
