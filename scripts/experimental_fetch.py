"""Prepare pinned weights without allocating GPU resources. Reuse partial cache."""
import argparse
import json
import os
from pathlib import Path
import shutil
import time

ROOT=Path(__file__).resolve().parent.parent
os.environ['HF_HOME']=str(ROOT/'assets/models/experimental-hf')
os.environ['HF_HUB_DOWNLOAD_TIMEOUT']='60'
os.environ['HF_HUB_ETAG_TIMEOUT']='30'
# Try the installed official Xet transport, not a new model/dependency.
os.environ['HF_HUB_DISABLE_XET']='0'
import truststore
truststore.inject_into_ssl()
from huggingface_hub import HfApi, snapshot_download

parser=argparse.ArgumentParser()
parser.add_argument('engine',choices=['qwen','standard'])
args=parser.parse_args()
repo='Qwen/Qwen3-TTS-12Hz-0.6B-CustomVoice' if args.engine=='qwen' else 'ResembleAI/chatterbox'
patterns=['*.json','*.safetensors','*.txt','LICENSE*'] if args.engine=='qwen' else ['ve.safetensors','t3_cfg.safetensors','s3gen.safetensors','tokenizer.json','conds.pt','LICENSE*']
if shutil.disk_usage(ROOT).free<30*1073741824: raise RuntimeError('Disk reserve below 30 GiB')
api=HfApi()
info=api.model_info(repo,files_metadata=True)
import fnmatch
selected=[f for f in info.siblings if any(fnmatch.fnmatch(f.rfilename,p) for p in patterns)]
requested=sum(f.size or 0 for f in selected)
if requested>4*1073741824: raise RuntimeError('Individual model download exceeds 4 GiB limit')
started=time.perf_counter()
folder=snapshot_download(repo,revision=info.sha,allow_patterns=patterns,max_workers=2)
record={'repository':repo,'revision':info.sha,'selected_bytes':requested,
        'snapshot':folder,'download_seconds':time.perf_counter()-started,
        'license':'Apache-2.0' if args.engine=='qwen' else 'MIT'}
out=ROOT/f'experiments/cinematic-v1/model-{args.engine}.json'
out.write_text(json.dumps(record,indent=2),encoding='utf-8')
print(json.dumps(record))
