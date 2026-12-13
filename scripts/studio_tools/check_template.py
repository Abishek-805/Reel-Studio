"""Check the owner-review candidate without changing its approval state."""
import hashlib
import json
from pathlib import Path

root = Path(__file__).resolve().parents[2]
lock = json.loads((root/'production/template-v1.json').read_text())
changed = []
for name, digest in lock['files'].items():
    path = root / name
    if not path.is_file() or hashlib.sha256(path.read_bytes().replace(b'\r\n', b'\n')).hexdigest() != digest:
        changed.append(name)
if changed:
    raise SystemExit("Review changed template files before production: " + ", ".join(changed))
print("Shared template matches " + lock['version'])
voice = root/'assets/audio/studio/subscribe/audio'
receipt = json.loads((voice/'aiden.json').read_text())
if hashlib.sha256((voice/'dry.wav').read_bytes()).hexdigest() != receipt['voice_hash']:
    raise SystemExit('Closing voice differs from the review recording')
