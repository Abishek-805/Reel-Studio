import json,pathlib,hashlib
p=pathlib.Path('projects/020-chilli-codex')
def save(n,o):(p/n).write_text(json.dumps(o,indent=2))
lines="""How can a spoonful of ice cream burn your tongue?
Just add a little chilli.
Even straight from the freezer, that first bite can sting.
Here's why.
Your mouth has tiny sensors that warn you when something's hot enough to hurt.
Chillies contain a chemical called capsaicin.
It can switch on those very same sensors.
So your nerves send a warning to your brain.
That's how one scoop can feel freezing cold and fiery hot at the same time.""".splitlines()
s=p/'script.txt';s.write_text(' '.join(lines))
save('first-watch.json',dict(script_hash=hashlib.sha256(s.read_bytes()).hexdigest(),alternate="Why does a cold chilli sting? Some nerve endings in your mouth respond to painful heat. A chemical in chillies called capsaicin can activate them too. They signal your brain. You can feel a burn even when the pepper is cold.",decision="The ice cream gives the cold a visible shape and an ending that returns to the opening bite.",answers=dict(opening=lines[0],subject="Chilli ice cream",terms="Capsaicin is named as the chemical in chillies",flow="Bite, heat sensor, chemical trigger, nerve message",time="Two beats demonstrate the same sensor",continuity="Follow one red fleck from the spoon",answer=lines[-1])))
d=json.load(open('projects/017-bread-rising/narration-direction.json'))
d['instruction']="Tell a curious friend a kitchen science story in a warm, mature, confident American voice. Sound fascinated and conversational. Lift the opening question, smile on chilli, explain the sensors clearly and land freezing cold and fiery hot with playful contrast. Use connected phrasing and short natural pauses."
c=d['cues'][0];d['cues']=[]
for l,e,b,v in zip(lines,'burn chilli sting why hot capsaicin same warning fiery'.split(),'curiosity surprise contrast invitation explanation discovery recognition urgency delight'.split(),['spoon','pepper','bite','zoom','heat opens pore','molecule','gate opens','signal','return to scoop']):
 x=dict(c,text=l,emphasize=[e],beat=b,intent=b,emotion=b,purpose=b,visual_sync=v)
 for k in ['start_s','end_s']:x.pop(k,None)
 d['cues'].append(x)
save('narration-direction.json',d)
