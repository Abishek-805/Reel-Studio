"""Local readiness verification. Does not create a project or grant approval."""
import hashlib,json,subprocess,tempfile
from pathlib import Path
from short import ROOT,read
from contract import digest
from test_candidate import test_candidate
from aiden import inspect_native,balance

def verify(p,h):
    if digest(p)!=h: raise ValueError(str(p))
def main():
    test_candidate()
    b=read(ROOT/'production/voice-benchmarks.json')
    verify(ROOT/'production/voice-profile.json',b['profile'])
    verify(ROOT/'projects/010-popcorn/qwen-audition/aiden.wav',b['popcorn'])
    for f,h in read(ROOT/'production/voice-profile.json')['files'].items():verify(ROOT/f,h)
    for t in b['takes'].values():
        for f,h in t['files'].items():verify(ROOT/t['path']/f,h)
    with tempfile.TemporaryDirectory() as tmp:
        root=Path(tmp)
        for key in ['bright','orange']:
            t=b['takes'][key]
            native=ROOT/t['path']/'audio/native.wav'
            print(key,inspect_native(native)[2])
        src=root/'native.wav'
        src.write_bytes((ROOT/b['takes']['bright']['path']/'audio/native.wav').read_bytes())
        balance(src,root/'dry.wav')
        verify(root/'dry.wav',b['takes']['bright']['files']['audio/dry.wav'])
        assert read(root/'native-review.json')['listening']=='pending'
    refs=ROOT/'references/upstream/spoken'
    count=0
    for repo,item in read(refs/'inventory.json').items():
        for f,h in item['hashes'].items():verify(refs/repo.split('/')[0]/f,h)
        count+=len(item['paths'])
    assert count==6
    private=ROOT/'references/external/master-animated-shorts'
    lines=(private/'verification/sha256.txt').read_text(encoding='utf-8-sig').splitlines()
    for line in lines:
        h,f=line.split('  ',1)
        verify(private/f,h)
    assert not subprocess.check_output(['git','ls-files','references/external','*external-vendor*'],cwd=ROOT)
    for skill in ['spoken-short','viral-hooks','master-animated-shorts-routing','unknownenergy-studio']:
        assert (ROOT/'.agents/skills'/skill/'SKILL.md').is_file()
    print('Verified',count,'spoken references,',len(lines),'private files and archived voice configuration. No creative approval.')
if __name__=='__main__':main()
