"""Validate both final cuts against saved studio QC. Never publishes or grants approval."""
from pathlib import Path
import argparse,hashlib,struct
from director import check_project,check,load

def validate(project,yt,follow):
    check_project(project,True)
    package=project/'renders'
    evidence={}
    def asset(name):
        p=package/name
        check(p.is_file() and p.stat().st_size>0,'Missing '+name)
        evidence[name]=hashlib.sha256(p.read_bytes()).hexdigest()
        return p
    asset('publishing.md')
    for name,dimensions in [('thumbnail-youtube.png',(1280,720)),('cover-vertical.png',(1080,1920)),('cover-instagram-safe.png',(1080,1920)),('thumbnail-alt.png',(1280,720))]:
        if name in ('thumbnail-alt.png','cover-instagram-safe.png') and not (package/name).exists():continue
        header=asset(name).read_bytes()[:24]
        check(header[:8]==b'\x89PNG\r\n\x1a\n' and struct.unpack('>II',header[16:])==dimensions,name+' dimensions')
    for label,q in [('YouTube',yt),('Follow',follow)]:
        name=label+'.mp4'
        asset(name)
        check('-->' in asset(label+'.srt').read_text(encoding='utf-8-sig'),'Check SRT')
        report=load(q/'report.json')
        check(report.get('video_sha256')==evidence[name],'Re-run QC for '+name)
        check(report['technicalPass'] and -17<=float(report['loudness'])<=-15 and float(report['peak'])<=-1,'Review mix '+label)
    check(evidence['YouTube.mp4']!=evidence['Follow.mp4'],'Duplicate exports')
    return evidence

if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    for name in ['project','youtube_qc','follow_qc']:cli.add_argument(name,type=Path)
    args=cli.parse_args()
    print(validate(args.project,args.youtube_qc,args.follow_qc))
    print('Technical handoff only. Listen, inspect framing, check rights and hold for owner review.')

