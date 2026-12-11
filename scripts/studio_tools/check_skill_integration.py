"""Offline discoverability, local link and reviewed revision checks. No installs."""
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[2]

def check():
    errors = []
    names = ['unknownenergy-studio', 'draw-better-svg', 'motion-design-craft',
             'scriptwriter', 'visual-director', 'voice-production', 'animation-2d']
    for name in names:
        path = ROOT / '.agents/skills' / name / 'SKILL.md'
        text = path.read_text(encoding='utf-8')
        if not re.search(rf'^name: {re.escape(name)}\s*$', text, re.M):
            errors.append(f'{name}: frontmatter name mismatch')
        if not re.search(r'^description: .+', text, re.M):
            errors.append(f'{name}: missing discovery description')
        for target in re.findall(r'\]\(([^)]+)\)', text):
            if '://' in target or target.startswith('#'): continue
            if not (path.parent / target.split('#')[0]).exists():
                errors.append(f'{name}: broken link {target}')
    pins = json.loads((ROOT/'references/upstream-pins.json').read_text())['modules']
    evidence = json.loads((ROOT/'references/upstream-review-evidence.json').read_text())['repositories']
    commits = {row['repo']: row.get('commit') for row in evidence}
    for pin in pins:
        if not re.fullmatch('[a-f0-9]{40}', pin['commit']) or commits.get(pin['repo']) != pin['commit']:
            errors.append(f"Unverified pin: {pin['repo']}")
        for target in pin['localPaths']:
            if not (ROOT/target).exists(): errors.append(f'Missing integrated module: {target}')
    return {'skills': names, 'pinsChecked': len(pins), 'errors': errors,
            'scope': 'Filesystem discovery layout and source evidence; live session catalog refreshes on a later turn'}

if __name__ == '__main__':
    report = check()
    print(json.dumps(report, indent=2))
    raise SystemExit(bool(report['errors']))
