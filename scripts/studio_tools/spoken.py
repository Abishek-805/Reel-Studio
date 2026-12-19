"""Private audition only. No production queue, video or approval writes."""
import argparse, os, re, sys, subprocess
from pathlib import Path
from short import ROOT, read, write, plan, tokens
from director import template, check_project, check, text
from contract import digest
import aiden
from ming import review

def skeleton():
    d=template()
    d.pop('listening')
    d.update(sources=[dict(url='',claim='')],alternate='',decision='',answers=dict.fromkeys('opening subject flow terms time continuity answer'.split(),''),instruction='',cues=[dict(beat='',emotion='',purpose='',rhythm='',visual_sync='',text='',pause_after=0.2,emphasize=[''])])
    return d

def brief_issues(b):
    issues=[]
    hooks=b.get('hooks',[])
    cues=b.get('cues',[])
    for i,h in enumerate(hooks,1):
        missing=[k for k in template()['hooks'][0] if not text(h.get(k))]
        if missing: issues.append(f'Hook {i} needs '+', '.join(missing))
    selected=b.get('selected')
    if type(selected) is int and 1<=selected<=len(hooks):
        line=tokens(hooks[selected-1].get('line',''))
        script=tokens(' '.join(c.get('text','') for c in cues))
        if not line or script[:len(line)]!=line:
            issues.append(f'Opening must match hook {selected} (numbered from 1).')
    else: issues.append('Select a hook by number from 1 to 3.')
    for i,c in enumerate(cues,1):
        words=tokens(c.get('text',''))
        if not 1<=len(words)<=22: issues.append(f'Cue {i} has {len(words)} words. Use 1–22 words per thought.')
        if any(not set(tokens(w))<=set(words) for w in c.get('emphasize',[])):
            issues.append(f'Cue {i} stresses a word absent from this line.')
    return issues

def prepare(folder):
    b=read(folder/'brief.json')
    issues=brief_issues(b)
    if issues: raise SystemExit('\n'.join(issues))
    check(b['sources'] and all(s['url'].startswith('https://') and text(s['claim']) for s in b['sources']),'Record evidence')
    check(len(b['cues'])>=3 and len(tokens(b['alternate']))>=35,'Supply a complete second draft and a developed read')
    check(text(b['instruction']),'Supply a natural acting direction')
    if len(b['instruction'])>450: print('Review long acting directions for competing cues before listening.')
    d=template()
    d.update({k:b[k] for k in d if k!='listening'})
    script=' '.join(c['text'].strip() for c in b['cues'])
    check(not re.search(r'https?://|[*<>{}\[\]]',script),'Keep notes out of spoken copy')
    check(not (folder/'audio').exists(),'Take already exists. Use a new audition folder.')
    for f in ['script.txt','director.json','first-watch.json','narration-direction.json']:
        check(not (folder/f).exists() or (folder/'.audition').exists(),'Use a fresh folder')
    (folder/'.audition').touch()
    (folder/'script.txt').write_text(script,encoding='utf8')
    write(folder/'director.json',d)
    write(folder/'first-watch.json',dict(script_hash=digest(folder/'script.txt'),**{k:b[k] for k in ['answers','alternate','decision']}))
    write(folder/'narration-direction.json',dict(voice=read(ROOT/'production/voice-profile.json')['id'],instruction=b['instruction'],cues=b['cues']))
    check_project(folder)
    review(folder)
    plan(folder)
    print('Listen for context-dependent readings:',re.findall(r'\b(?:tear|wind|lead|live|close|read|bow|minute|bass|wound|use|object|record|present|produce)\b',script,re.I))
    print('Script checks complete. Human listening still required.')

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('action',choices=('init','check','audition'))
    parser.add_argument('folder',type=Path)
    args=parser.parse_args()
    f=args.folder.resolve()
    check(f.is_relative_to((ROOT/'projects'/'voice-lab').resolve()) and f!=ROOT/'projects'/'voice-lab','Use projects/voice-lab/SLUG')
    if args.action=='init':
        f.mkdir(parents=True,exist_ok=False)
        write(f/'brief.json',skeleton())
    else:
        prepare(f)
        if args.action=='audition':
            aiden.produce(f)
            from listen import page
            page([f])
            os.environ['HF_HUB_OFFLINE']='1'
            subprocess.run([sys.executable,'-B',ROOT/'scripts/experimental_whisper.py','--device','cpu','--audio',f/'audio/dry.wav','--script',f/'script.txt','--out',f/'audio/raw.json'],check=True)
            subprocess.run([sys.executable,'-B',ROOT/'scripts/studio_tools/review_take.py',f],check=True)
            page([f])

