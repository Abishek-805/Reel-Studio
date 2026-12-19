from pathlib import Path
v=Path('video-engine/src/projects')
s=(v/'016-brain-freeze-v2/Film.tsx').read_text(encoding='utf8').split('const Ache=')[0]+ 'function Kid('+ (v/'016-brain-freeze-v2/Film.tsx').read_text().split('function Kid(')[1].split('function Palate')[0]
s=s.replace('<g transform={`translate(-147 -159) scale(${hurt})`}><Ache t={t}/></g>','<ellipse cy="162" rx="231" ry="119" opacity={hurt*.84} fill="url(#pain)"/><g transform={`translate(242 ${-30+hurt*136}) scale(${hurt})`}><path d="M0 -41 Q-52 26 0 27 Q46 20 0 -41" fill="#9df5ff" stroke="#fff" strokeWidth="4"/></g>').replace('#ffa4a5','#ffd484').replace('#dd4069','#d27440').replace("'#bf3054','#6c3038','#0c9788'","'#ce1622','#8d1720','#fc4821'").replace('m(0,28)','m(6,28)')
(v/'020-chilli-codex/Film.tsx').write_text(s)
