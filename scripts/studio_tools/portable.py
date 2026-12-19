"""Additive storyboard checks and read-only handoff from studio root."""
from pathlib import Path
import json, re, hashlib
from short import read,require,ROOT,board_check

def validate(folder,board,frames,aligned=True):
    refs=read(ROOT/'production/portable/sources.json')
    board_check(board,frames)
    ids=set()
    claims=(folder/'claim-verification.md').read_text(encoding='utf8')
    for s in read(board)['scenes']:
        key=s['sceneId']
        require(key and key not in ids,'Duplicate or empty scene')
        ids.add(key)
        for field in 'narration focalSubject material environment lighting before after action animationType camera transition label sound safeRegion expected'.split():
            require(isinstance(s.get(field),str) and s[field].strip(),key+' missing '+field)
        require(s['benchmark'] in refs,key+' unknown benchmark')
        require(s['shot_size'] in ['wide','medium','close','macro','cutaway'],key+' framing')
        require(s['claim_ids'] and all(any(re.search(r'\b'+re.escape(c)+r'\b',line) and '| Verified |' in line and 'https://' in line for line in claims.splitlines()) for c in s['claim_ids']),key+' unverified claim')
        source,sep,name=s['component'].partition('#')
        path=(ROOT/'video-engine/src'/source).resolve()
        require(sep and name and path.is_relative_to(ROOT/'video-engine/src') and path.suffix=='.tsx' and path.is_file() and re.search(r'export (?:function|const) '+re.escape(name)+r'\b',path.read_text(encoding='utf8')),key+' unknown component')
        span=[round(s[k+'Sec']*30) for k in ('start','end')]
        require(span==[s['startFrame'],s['endFrame']] and 0<s['estimateSec']<=frames/30,key+' timing')
        if aligned:require(s['alignedFrames']==span,key+' align with final take')

def resume(folder):
    m=read(folder/'manifest.json')
    print('Queue',[(p['status'],p.get('approvalStatus')) for p in read(ROOT/'production/production-queue.json')['projects'] if p['projectId']==m['project_id']])
    print('Recorded stages',m.get('stage_status'))
    for name in ['research.md','claim-verification.md','hooks.md','script.txt','first-watch.json','narration-direction.json','samples','storyboard.json','proof','owner-review.json','audio/dry.wav','audio/raw.json','sfx_cues.json','thumbnail.json','publishing.md','quality-report.md']:
        p=folder/name
        print('present' if (p.is_file() and p.stat().st_size or p.is_dir() and any(p.iterdir())) else 'missing',name)
    print('Presence only. Review evidence before advancing. See START-HERE.md.')

def gate(folder):
    m=read(folder/'manifest.json')
    validate(folder,folder/'storyboard.json',round(m['duration_s']*30))
    review=read(folder/'owner-review.json')
    proof=(folder/review['proof']).resolve()
    require(proof.is_relative_to(folder.resolve()),'Proof must be project local')
    evidence=read(proof.parent/'frames/motion.json')
    plan=proof.parent/'storyboard.json'
    require(evidence['video']==hashlib.sha256(proof.read_bytes()).hexdigest() and
            evidence['board']==hashlib.sha256(plan.read_bytes()).hexdigest(),'Regenerate motion evidence')
    require(evidence['shots'] and all(len(s['frames'])>=3 and all(
        (proof.parent/'frames'/name).is_file() for name in s['frames']) for s in evidence['shots']),
        'Missing rendered evidence')
    require(review.get('motionFindings','').strip(),'Record actual frame review and resolve motion flags')
    for file in ['storyboard.json','script.txt','claim-verification.md','narration-direction.json',review['sample'],review['proof']]:
        p=(folder/file).resolve()
        require(p.is_relative_to(folder.resolve()) and p.is_file() and p.stat().st_size and hashlib.sha256(p.read_bytes()).hexdigest()==review['sha256'].get(file),'Missing or changed approval input '+file)
    require(review['ownerApproved'] is True and review['scienceReviewed'] is True and review['listened'] is True and review['decision'].strip(),'Owner review pending')
    for category in 'shape material lighting composition science character motion consistency'.split():
        require(review['comparison'][category].strip(),'Review '+category)

