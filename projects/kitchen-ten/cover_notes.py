from batch import *
for i,p in enumerate(ps):
 t=read(p/'thumbnail.json')
 t['reason']=['The cool glint on a warm countertop sets up the temperature puzzle.','The exposed pockets in the shard hint at the source of the sound.','The bubbles on the enlarged raisin show why it can rise.','One speckled shell links the sinking and floating shots.','The waterline shows how much ice sits under the surface.','Clear beads against red tea give the viewer a clue.','The blue stain marks how far water has travelled above the glass.','A fingertip opens a clear patch in the pepper.','A peak of mayonnaise holds its shape beneath the whisk.','The collapsed dessert beside a standing one makes the contrast immediate.'][i]
 t['frame']={1:229,2:307,3:766,7:22}.get(i,t['frame'])
 save(p/'thumbnail.json',t)

