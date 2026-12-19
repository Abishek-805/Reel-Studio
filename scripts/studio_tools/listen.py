"""Build a local-only, non-promoting comparison for one or more Aiden auditions."""
import html, os, sys
from pathlib import Path
from urllib.parse import quote
from short import ROOT, read
from contract import digest

def page(folders):
    base=folders[0]/'listening-review'
    base.mkdir(exist_ok=True)
    def player(p,label):
        src=quote(Path(os.path.relpath(p,base)).as_posix())
        return f'<section><b>{html.escape(label)}</b><audio controls preload="none" src="{src}"></audio></section>'
    pop=ROOT/'projects/010-popcorn/qwen-audition/aiden.wav'
    raisins=ROOT/'projects/023-raisins/v2/samples/take-a/audio/dry.wav'
    if digest(pop)!=read(ROOT/'production/voice-profile.json')['reference_sha256'] or digest(raisins)!='3ad914c8e1eb2b65d6743729cc9eb783bc550712b8ccbc298d68ff1c61055304':
        raise ValueError('Changed listening reference')
    body=['''<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>UnknownEnergy · Listening room</title>
    <style>body{margin:auto;padding:1rem;max-width:750px;background:#0b192c;color:#f5f4ef;font:17px/1.5 system-ui}section{padding:14px;margin:10px 0;background:#152d45;border-radius:14px}b,h2{color:#ffb52e}audio{width:100%;display:block;margin-top:9px}summary{cursor:pointer}small{overflow-wrap:anywhere;color:#b5d6db}</style>
    <h1>UnknownEnergy · Aiden</h1><p>Listen once without opening the transcript. Can you repeat the question and answer? Compare the middle and ending at a comfortable matched level. These controls never approve a take.</p>
    <script>document.addEventListener('play',e=>document.querySelectorAll('audio').forEach(p=>{if(p!==e.target)p.pause()}),true)</script>''',
    player(pop,'Reference · Popcorn'),player(raisins,'Reference · Raisins')]
    rejected=read(ROOT/'production/voice-benchmarks.json')['takes']['orange']
    rejected_file=ROOT/rejected['path']/'audio/native.wav'
    if digest(rejected_file)!=rejected['files']['audio/native.wav']:
        raise ValueError('Changed regression reference')
    body.append(player(rejected_file,'Rejected Orange · check for loss of projection'))
    for f in folders:
        p=f/'audio/dry.wav'
        sha=digest(p)
        receipt=read(f/'audio/aiden.json')
        if receipt['voice_hash']!=sha or digest(f/'script.txt')!=receipt['script_hash']:raise ValueError('Changed audio or text')
        body.append(player(p,'Audition · '+f.name))
        body.append('<details><summary>Read along and inspect delivery</summary>')
        timed=f/'listening-review/timed.json'
        if timed.exists():
            for c in read(timed)['cues']:
                body.append(f'<p><b>{c["start_s"]:.2f}s</b> {html.escape(c["text"])}<br><small>{html.escape(c["emotion"])} · {html.escape(c["rhythm"])}</small></p>')
        else: body.append(html.escape((f/'script.txt').read_text(encoding='utf-8-sig')))
        body.append(player(f/'audio/native.wav','Raw generation'))
        body.append(f'<small>Dry SHA-256 {sha}</small></details>')
    body.append('<p>Flag pronunciation, whispering, sudden character changes or a rushed ending. Reject all takes if needed. Record the owner’s choice separately.</p>')
    target=base/'Listen.html'
    target.write_text('\n'.join(body),encoding='utf8')
    print(target)
if __name__=='__main__':
    if not sys.argv[1:]: raise SystemExit('Supply one or more take folders')
    page([Path(a).resolve() for a in sys.argv[1:]])
