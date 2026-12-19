from pathlib import Path
import json,hashlib,zipfile,subprocess,sys
root=Path(__file__).resolve().parent
raw="""mint|Why Does Mint Feel Cold?|MINT FEELS / COLD?|A torn mint leaf against a warm amber counter with a cool blue glint on its edge.|010 and 011|curiosity|Give the first question a puzzled lift. Slow slightly for menthol. Smile on the last word.|TRPM8 is the cool sensor. Use a different silhouette from the chilli channel. No frost forming on a tongue.|What does mint do to your nerves? Chewing a leaf releases menthol. It switches on sensors that also respond to cooling. Signals travel to your brain, and you feel a chill even when the leaf came from a warm kitchen.|Use the warm counter to make the temperature puzzle visible.|Next, why does this candy crackle?|The leaf folds into a green candy shard.
Why does this mint feel cold?|cold|Macro. A thumb bends a serrated leaf over a sunlit wood counter. A cool reflection runs up the veins.|leaf rustle
It's been sitting on the kitchen counter all morning.|counter|Pull out to the mint pot and its shadow. Tilt the sprig back into the light.|quiet room
Take a bite, and the leaves release a chemical called menthol.|menthol|Cut on the bite. A torn edge separates along a vein. Track one pale green marker into the mouth.|soft crunch
Now, some of the nerves in your mouth have tiny sensors that respond to cooling.|cooling|Dive through a lip cutaway. A cool wash reaches a forked nerve ending. Two blue lobes rotate apart.|airy sweep
Here's the trick. Menthol can switch those sensors on, too.|too|Reset to warm light. Repeat precisely the same opening motion when the marker arrives.|small click
They send a signal to your brain, and you feel a chill.|chill|Follow one pulse along the nerve to a profile. Let the eyes widen at arrival.|single ping
All that coolness, from a leaf at room temperature.|leaf|Match back to the first leaf in warm sunlight. Roll the stem between fingertips and settle.|rustle
#
candy|Why Does Popping Candy Crackle?|WHAT'S / POPPING?|One ruby sugar shard split over a deep violet backdrop with one escaping bubble.|012 and 015|playful|Open close and conspiratorial. Leave a pocket of air for the first pop. Land the final clause gently.|Gas pockets predate wetting. Dissolving sugar releases pressurized carbon dioxide. Show no chemical production of new gas.|Why does popping candy make noise? Each piece contains tiny pockets of carbon dioxide under pressure. Saliva dissolves sugar around them. When the walls get thin enough, gas breaks out. Different pockets open at different moments, making a crackle.|The no-chewing challenge gives the first pop a job.|Next, can bubbles lift a raisin?|A round escaping bubble passes a raisin inside a glass.
Listen. This candy can pop before you even chew.|pop|Macro on a glistening tongue. A red crystal jolts. Hold the jaw still and let a tiny chip rotate away.|one crisp pop just after Listen
Break a piece open, and you'd find tiny pockets of gas trapped inside.|pockets|Move into a faceted shard. Peel away the front facet as an illustrative cutaway to reveal three unequal pockets.|glass shimmer
That's carbon dioxide, squeezed in under pressure.|pressure|Close on the middle pocket. Show confined dots bouncing within its amber rim.|low pluck
As the candy sits on your tongue, your saliva dissolves the sugar around those pockets.|dissolves|A wet edge creeps inward. Shrink the sugar wall continuously and leave the pockets in place.|wet tick
When a wall gets thin enough, the gas bursts out.|bursts|Stretch the thinnest wall, split it and release particles through the opening. Kick the shard back.|dry snap
One pocket pops. Then another.|another|Widen. Rupture the remaining two pockets at separate times. Give the second a smaller recoil.|two staggered pops
That crackling sound is trapped gas making its escape.|escape|Return to the tongue. Let the last tiny shard rock to rest as the sound dies away.|short crackle
#
raisins|Why Do Raisins Dance in Soda?|DANCING / RAISINS?|One wrinkled raisin rising on a cluster of silver bubbles in a teal glass.|014 and 017|playful|Ask with amused disbelief. Follow the upward motion with a small pitch rise. Drop the voice on sinks.|The raisin and attached bubbles move as a system. Free bubbles alone do not tow it. Repetition depends on fizz.|Drop a raisin in soda. It sinks, gathers bubbles and rises. Near the surface the bubbles escape and the raisin falls. As long as enough bubbles keep attaching, this trip can happen over and over.|Open on the reversal so viewers have a reason to watch the slow replay.|Next, can an egg float without bubbles?|The descending raisin match cuts to a speckled egg.
This raisin just sank. So why is it coming back up?|up|Side view. Follow a dark raisin down past a lemon reflection. It rolls, gathers bubbles and lifts off.|plunk then rising pluck
Watch the wrinkles.|wrinkles|Match a bright crease to a magnified furrow. Keep a chipped ridge on the left as a landmark.|tiny tick
In fizzy water, little bubbles of carbon dioxide cling to the raisin.|cling|Grow transparent bubbles on ridges. Let unattached ones drift past independently.|soft fizz
Those bubbles add hardly any weight, but they help the raisin push aside more water.|water|Trace the combined silhouette in pale gold. Compare its outline to the raisin alone in the same position.|gentle swell
Soon there's enough upward push to lift the whole thing.|lift|Pull wide as the cluster tips and accelerates up. Keep the bubbles visibly attached.|rising pluck
At the surface, bubbles break away, and the raisin sinks again.|sinks|Distort the reflection on contact. Pop the top cluster, roll the raisin sideways and let it fall.|two soft pops
A fresh coat of bubbles can send it right back up.|back|Repeat the original lift with a new bubble pattern and the same chipped ridge.|return pluck
#
egg|How Can the Same Egg Sink and Float?|SAME / EGG?|A single speckled brown egg breaking the waterline in a clear tumbler beside salt crystals.|013 and 014|curiosity|Stress same and water. Give the two jars equal time. Let the final line sound like a discovery.|Use an egg that sinks in fresh water and a sufficiently dense salt solution. Keep egg mass and volume fixed. No freshness test.|Can you float an egg with salt? An egg sinks in plain water. Dissolving enough salt increases the density of the water. The submerged egg pushes aside heavier liquid, so the upward push grows. The egg rises until it floats.|The recurring speckle proves it is the same egg.|Next, why does ice float in plain water?|A square ice cube slides into the cleared glass.
This egg sinks here, but floats over here.|floats|Two quick matched shots. Release a freckled egg below the surface in identical glasses. First it sinks, then it rises.|paired water taps
Same egg. Same shell. What changed?|same|Track the same three freckles as a spoon transfers the egg. Hold just before the reveal.|spoon clink
The water. I dissolved salt in the second glass.|salt|Replay preparation with the egg absent. Salt crystals tumble in, swirl and disappear.|grain pour
Now a cup of that salty water weighs more than a cup of plain water.|more|Two identical cups at equal fill lines lower onto a balance. Tip toward the salty side.|wooden tick
When the egg goes under, it pushes water out of the way.|pushes|Match to the submerged egg. Tint the liquid volume displaced by the shell, then let it flow around.|water sweep
The more that water weighs, the stronger the upward push.|push|Match the submerged position in each glass. Extend one upward arrow in the salty glass. Keep the downward arrow unchanged.|soft lift
With enough salt, that push lifts the egg right to the surface.|surface|Release the egg. Shorten the up arrow as the shell emerges until the forces balance. Bob once and settle.|quiet ripple
#
ice|Why Does Ice Float in Water?|WHY ICE / FLOATS|A sapphire ice cube at the waterline with most of its body visible underwater.|011 and 013|curiosity|Start with a playful challenge. Give the comparison space. End in a relaxed, matter-of-fact tone.|Ordinary ice at everyday pressure has an open network. Keep the molecule count and size constant. No trapped air explanation.|Why does ice float? When water freezes, its molecules settle into an open pattern. The same amount of water now occupies more space. That makes ice less dense than liquid water, so it floats with a small part above the surface.|Pressing the cube down gives the ending a motion to repeat.||
Push an ice cube underwater. Let go.|go|A fingertip submerges a clear bevelled cube. Ripples climb the nail. Release into a quick upward bounce.|soft splash
Up it comes. But isn't ice just frozen water?|water|Hold the waterline across the cube. Move through one refracting corner into the liquid.|glassy tick
Look closer. In liquid water, tiny molecules move past each other.|move|Track one highlighted molecule in a crowded field. Its neighbours continually trade places.|soft shuffle
As the water freezes, those molecules settle into a pattern with more open space.|space|Advance a freezing front from left to right. The same molecules turn and settle around open rings.|three light clicks
The same number of molecules now takes up more room.|same|Isolate six markers before and after in a schematic. Keep each colour and size fixed. Expand the outline.|soft stretch
That makes ice less dense than the water around it.|less|Pull back from the open structure to the clear submerged cube. Show the water displaced by its full volume.|low swell
So when you let go, the cube rises until just the top sticks out.|top|Replay the release from below the surface. Let the cube bob once and float mostly submerged.|return splash"""
urls=["https://pubmed.ncbi.nlm.nih.gov/32728032/","https://www.acs.org/content/dam/acsorg/education/outreach/kidszone/change-is-loud.pdf#page=1","https://www.canr.msu.edu/uploads/resources/pdfs/4h1749s_heads_in_hearts_in_science_activities-aa.pdf#page=34","https://www.sciencebuddies.org/stem-activities/salty-science-floating-eggs-in-water","https://www.usgs.gov/water-science-school/science/water-density"]
intro=(root/'START.md').read_text(encoding='utf8')
book=[intro]
files=[root/'START.md']
for i,chunk in enumerate(raw.split('\n#\n')):
 h,*rows=chunk.splitlines()
 slug,title,hook,cover,refs,mood,direction,limit,alt,why,teaser,match=h.split('|')
 p=root/f'{i+1:02}-{slug}'
 p.mkdir(exist_ok=True)
 def save(n,data):
  f=p/n
  f.write_text(data if isinstance(data,str) else json.dumps(data,indent=2,ensure_ascii=False),encoding='utf8')
  files.append(f)
 cues=[]; shots=[];time=0
 for k,row in enumerate(rows):
  line,stress,action,sound=row.split('|')
  stress=next(w.strip('.,?!') for w in line.split() if w.strip('.,?!').lower()==stress)
  role=['curiosity','contrast','discovery','explanation','recognition','consequence','payoff'][k]
  end=round(time+len(line.split())/2.95+.24,1)
  shots.append(f'### {k+1} · {time:g}–{end:g}s · {role}\n\n> {line}\n\nEmphasize **{stress}**. {action} Sound cue — {sound}.')
  cues.append(dict(text=line,beat=role,intent=role,emotion=role,energy='bright' if k in [0,4] else 'warm',pace='natural',rhythm='connected',emphasize=[stress],purpose=action,visual_sync=action,connection='continue the previous thought' if k else 'cold open',pause_after=0,pause_note='natural breath'))
  time=end
 text=' '.join(c['text'] for c in cues)
 save('script.txt',text)
 save('narration-direction.json',dict(voice='Qwen3-TTS-1.7B-Aiden',instruction='Tell a curious friend a kitchen science story in a warm, mature, confident American voice. Use connected phrasing and natural pauses. '+direction,cues=cues))
 save('first-watch.json',dict(script_hash=hashlib.sha256((p/'script.txt').read_bytes()).hexdigest(),alternate=alt,decision=why,answers=dict(opening=cues[0]['text'],subject=title,flow=alt,terms=cues[3]['text']+' '+limit,time=f'Allow about {time} seconds before the card. Hold the mechanism through the next clause.',continuity=cues[-1]['visual_sync'],answer=cues[-1]['text'])))
 sources=[urls[i]]+(['https://pubmed.ncbi.nlm.nih.gov/11893340/'] if i==0 else ['https://dbauer.physics.ucla.edu/5b/10-buoyancy/'] if i>=2 else [])
 proof=limit+'\n\n'+'\n'.join('- '+s for s in sources)
 save('claim-verification.md','# Mechanism and visual limits\n\n'+proof)
 teaser_note=f'If the next episode is confirmed, use “{teaser}” {match} Rebuild timing and first-watch evidence if added.' if teaser else 'Go directly to the locked ending.'
 note=f"""# {i+1:02} · {title}

{len(text.split())} spoken words · roughly {time:g}s before the 2.6s closing card · references {refs}

## Aiden script

{text}

## Direction

{direction} Use the {mood} music bed. {why}

"""+'\n\n'.join(shots)+f"""

## Cover and ending

**{hook}** on two lines. {cover} Use the same artwork in both cover layouts.

{teaser_note}

## Science and visual limits

{proof}

## Publishing draft

{title} {cues[-1]['text']} #UnknownEnergy #FoodScience #Shorts

Pinned question — {["What other food feels cold at room temperature?","Which candy sound would you recognize with your eyes closed?","What would you predict in flat water?","Which glass would you have picked?","What fraction of the cube did you expect to see?"][i]}
"""
 save('DIRECTOR.md',note)
 book.append(note)
 subprocess.run([sys.executable,'scripts/studio_tools/short.py','plan',str(p)],check=True)
 sys.path.insert(0,'scripts/studio_tools')
 from ming import review
 review(p)
f=root/'FIVE-SCRIPTS.md';f.write_text('\n\n---\n\n'.join(book),encoding='utf8');files.append(f)
with zipfile.ZipFile(root/'Five-Shorts.zip','w',8) as z:
 for f in files:z.write(f,f.relative_to(root))
with zipfile.ZipFile(root/'Five-Shorts.zip') as z:assert z.testzip() is None;print(len(z.namelist()))



