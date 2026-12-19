"""Offline regression checks. Uses disposable project files and no external services."""
from pathlib import Path
import tempfile,shutil,hashlib,json
import short,director
from edge_check import screen
import numpy as np
root=short.ROOT
def reject(fn):
    try:fn()
    except ValueError:return
    raise AssertionError('Expected hold')
def test_candidate():
    example=root/'projects/031-orange-balloon/v2'
    with tempfile.TemporaryDirectory() as tmp:
        dest=Path(tmp)
        (dest/'production').mkdir()
        (dest/'templates').mkdir()
        shutil.copytree(root/'templates/short-project-template',dest/'templates/short-project-template')
        short.write(dest/'production/production-queue.json',dict(nextProjectId=32,projects=[]))
        try:
            short.ROOT=dest
            short.init('A disposable intake','test-case')
        finally:short.ROOT=root
        p=dest/'projects/032-test-case'
        reject(lambda:director.gate(p))
        for f in ['director.json','script.txt','audio/aiden.json','audio/dry.wav']:
            shutil.copyfile(example/f,p/f)
        reject(lambda:director.gate(p,True))
        shutil.copyfile(example/'audio/native.wav',p/'audio/native.wav')
        d=short.read(p/'director.json')
        reject(lambda:director.gate(p))
        d['explanation'] = dict(cause='Fixture causal link', takeaway='Unrelated closing words')
        short.write(p/'director.json',d)
        reject(lambda:director.gate(p))
        d['explanation']['takeaway']=' '.join((p/'script.txt').read_text(encoding='utf-8-sig').split()[-8:])
        d['listening'].update(nativeSHA256=hashlib.sha256((p/'audio/native.wav').read_bytes()).hexdigest(),
            rawComparison='fixture only',opening='fixture only',explanation='fixture only',payoff='fixture only')
        short.write(p/'director.json',d)
        director.gate(p,True)
        data=short.read(p/'director.json')
        data['listening']['approved']=False
        short.write(p/'director.json',data)
        reject(lambda:director.gate(p,True))
        short.write(p/'director.json',d)
        (p/'audio/dry.wav').write_bytes(b'changed')
        reject(lambda:director.gate(p,True))
        data['hooks'][1]=data['hooks'][0]
        short.write(p/'director.json',data)
        reject(lambda:director.gate(p))
    sample=np.zeros((30,1080,3),dtype=np.uint8)
    sample[:8,:6,2]=190
    assert screen(sample,'blue',18,87,33)['review']
    assert screen(sample[:,::-1],'blue',18,87,33)['review']
    assert not screen(np.roll(sample,90,axis=1),'blue',18,87,33)['review']
    sources=root/'references/upstream'
    for name,info in short.read(sources/'SOURCES.json').items():
        for f,h in info['files'].items():
            assert hashlib.sha256((sources/name/f).read_bytes()).hexdigest()==h,f
    print('PASS intake, owner hold, audio drift, distinct hooks, both edges and upstream files')
if __name__=='__main__':test_candidate()
