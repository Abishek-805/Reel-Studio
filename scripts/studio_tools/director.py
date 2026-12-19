"""V2 editorial and listening gates. No inferred owner approval."""
from pathlib import Path
import json, hashlib, sys, re

def load(p):
    return json.loads(p.read_text(encoding='utf-8-sig'))

def check(ok,msg):
    if not ok: raise ValueError(msg)

def text(x):
    return isinstance(x,str) and len(x.strip())>=3 and x.strip().lower() not in ('tbd','pending','todo','n/a','yes','pass','none','...')

def normalize(x):
    return re.findall(r"\w+",x.lower().replace('’',"'"))

def template():
    return dict(hooks=[dict.fromkeys(('line','technique','accuracy','firstThreeSeconds','curiosity','delivery','payoff'),'') for _ in range(3)],
                selected=0,reason='',secondaryBeat='',reveal='',listening=dict(identity='',writing='',delivery='',pronunciation='',ownerDecision='',approved=False,drySHA256='',
                nativeSHA256='',rawComparison='',opening='',explanation='',payoff=''))

def check_project(p,full=False):
    data=load(p/'director.json')
    hooks=data['hooks']
    check(len(hooks)==3,'Compare three openings')
    for h in hooks:
        check(all(text(h.get(k)) for k in template()['hooks'][0]),'Complete all hook observations')
    for k in ['line','technique','firstThreeSeconds']:
        check(len({tuple(normalize(h[k])) for h in hooks})==3,'Duplicate '+k)
    check(type(data['selected']) is int and 1<=data['selected']<=3,'Select 1, 2 or 3')
    line=normalize(hooks[data['selected']-1]['line'])
    check(line and normalize((p/'script.txt').read_text(encoding='utf-8-sig'))[:len(line)]==line,'Selected hook must open script')
    check(all(text(data.get(k)) for k in ['reason','secondaryBeat','reveal']),'Explain selection, second beat and reveal')
    if full:
        r=data['listening']
        sha=hashlib.sha256((p/'audio/dry.wav').read_bytes()).hexdigest()
        receipt=load(p/'audio/aiden.json')
        check(sha==receipt['voice_hash']==r['drySHA256'],'Recording changed or unselected')
        check(receipt['script_hash']==hashlib.sha256((p/'script.txt').read_bytes()).hexdigest(),'Script changed')
        check(r.get('approved') is True and all(text(r.get(k)) for k in ('identity','writing','delivery','pronunciation','ownerDecision')),'Listen and record explicit owner decision')
    return True

def gate(p,full=False):
    manifest=p/'manifest.json'
    if manifest.exists() and load(manifest).get('studioWorkflow') in ('v2-candidate', 'v2.0'):
        check_project(p,full)
        if load(manifest).get('studioWorkflow') == 'v2.0':
            explanation = load(p/'director.json').get('explanation') or {}
            check(text(explanation.get('cause')), 'Explain the causal link in explanation.cause')
            check(text(explanation.get('takeaway')), 'Quote the closing answer in explanation.takeaway')
            ending = normalize(explanation['takeaway'])
            script = normalize((p/'script.txt').read_text(encoding='utf-8-sig'))
            check(len(ending) >= 3 and script[-len(ending):] == ending,
                  'Takeaway must match the closing words of the narration')
        if full:
            r=load(p/'director.json')['listening']
            native=p/'audio/native.wav'
            check(native.exists() and hashlib.sha256(native.read_bytes()).hexdigest()==r.get('nativeSHA256'),'Listen to native.wav and verify its SHA-256')
            check(all(text(r.get(k)) for k in ('rawComparison','opening','explanation','payoff')),'Record the raw comparison and all three delivery observations')
            rejected=load(Path(__file__).resolve().parents[2]/'production/voice-benchmarks.json')['takes']['orange']['files']
            check(r['nativeSHA256']!=rejected['audio/native.wav'] and r['drySHA256']!=rejected['audio/dry.wav'],'Rejected Orange take')

if __name__=='__main__':
    folder=Path(sys.argv[1])
    if (folder/'manifest.json').exists() and load(folder/'manifest.json').get('studioWorkflow') in ('v2-candidate', 'v2.0'):
        gate(folder,'--full' in sys.argv)
    else:
        check_project(folder,'--full' in sys.argv)
    print('Editorial evidence present. Listening and approval cannot be inferred from measurements.')

