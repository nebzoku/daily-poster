#!/usr/bin/env python3
"""Make Ben's licensed font library usable in the lab, without ever putting it in this public repo.

    python3 private_fonts.py            # clone or update nebzoku/daily-poster-fonts into lab/fonts-private/
    python3 private_fonts.py --list     # print every family and its styles

lab/fonts-private/ is gitignored. It holds the WOFF2 files, fonts.css (loaded by index.html) and index.json.
Each file is one @font-face whose font-family is the file name without .woff2, exactly as the foundry ships it:

    ctx.font = '800 240px "PPNeueMontreal-Semibold"'      -> wrong (weight is baked into the face)
    ctx.font = '240px "PPNeueMontreal-Semibold"'          -> right
    await fonts(['240px "PPNeueMontreal-Semibold"'])

Never copy these files into site/, lab/concepts/ or anywhere else tracked by git, and never put them on the
public website (STYLE.md Round 87). Rendered posters, close-ups and reels are fine.
"""
import json, os, subprocess, sys

LAB = os.path.dirname(os.path.abspath(__file__))
DEST = os.path.join(LAB, 'fonts-private')
REPO = 'https://github.com/nebzoku/daily-poster-fonts'


def sync():
    if os.path.isdir(os.path.join(DEST, '.git')):
        subprocess.run(['git', '-C', DEST, 'pull', '-q', '--ff-only'], check=False)
    else:
        r = subprocess.run(['git', 'clone', '-q', '--depth', '1', REPO, DEST])
        if r.returncode != 0:
            sys.exit('Could not clone the private font library (nebzoku/daily-poster-fonts). '
                     'Use the brief pairing today and tell Ben the library was unreachable.')


def build():
    index, css = {}, []
    for folder in sorted(os.listdir(DEST)):
        d = os.path.join(DEST, folder)
        if folder.startswith('.') or not os.path.isdir(d):
            continue
        for f in sorted(os.listdir(d)):
            if not f.endswith('.woff2'):
                continue
            face = f[:-6]
            index.setdefault(folder, []).append(face)
            css.append(f'@font-face{{font-family:"{face}";src:url("{folder}/{f}") format("woff2");'
                       f'font-weight:1 1000;font-display:block}}')
    open(os.path.join(DEST, 'fonts.css'), 'w').write('\n'.join(css) + '\n')
    json.dump(index, open(os.path.join(DEST, 'index.json'), 'w'), indent=1)
    return index


if __name__ == '__main__':
    if '--list' not in sys.argv:
        sync()
    idx = build()
    if '--list' in sys.argv:
        for fam, faces in idx.items():
            print(f'{fam}: ' + ', '.join(x.split('-', 1)[-1] for x in faces))
    print(f'{sum(map(len, idx.values()))} faces in {len(idx)} families ready in lab/fonts-private/', file=sys.stderr)
