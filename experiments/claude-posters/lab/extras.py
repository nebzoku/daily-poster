#!/usr/bin/env python3
"""Instagram extras for the day's picks: python3 extras.py <issue> <pick> [<pick> ...]   e.g. python3 extras.py 053 1C 2B 3A
Close-ups only unless --video (Ben, 1 Dec 2026: never make the making-of reel or the moving version until he has
confirmed the final pick in so many words). Picks as Ben gives them (concept number + colourway letter), his favourite first. Run after the picks are in the archive.
  - every pick: close-ups (site/media/ig/<poster>-zoom-2..5.jpg, the poster in quarters; the poster's own picture is
    frame 1), so it goes out as a five-frame carousel instead of a single picture
  - the first pick: the making-of reel (site/media/ig/<poster>-making-of.mp4), posted later that day as a Reel; on
    moving days it ends with the motion being made (timeline, keyframes, scrubbing) and the end card moving
  - on moving days (day 3 of the style rotation, STYLE.md Round 36), when concepts/<issue>-cN.motion.tpl.js exists for the favourite:
    the moving version, rendered frame by frame, saved as site/showcase/<issue>-<name>.mp4 and set as that poster's
    "video" in showcase.json with "postManually": true (Ben posts it by hand, with music); the 9:16 version for
    Instagram is left in deliver/motion/ to send him. The daily workflow makes the archive preview.
The poster's name comes from concepts/<issue>-names.json, matching site/showcase/<issue>-<name>.jpg.
"""
from mono import poster_js
import json, os, re, subprocess, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
args = sys.argv[1:]
VIDEO = '--video' in args   # Ben, 1 Dec: no reel or moving version until he has confirmed the final pick (close-ups only by default)
issue, picks = [a for a in args if a != '--video'][0], [a for a in args if a != '--video'][1:]
IG = '../../../site/media/ig'
names, ways = json.load(open(f'concepts/{issue}-names.json')), json.load(open(f'concepts/{issue}-colourways.json'))
# on moving days the favourite moves: render its frames first, so the making-of reel can end with the motion
m = re.fullmatch(r'(\d+)([A-Za-z])', picks[0].strip()); fc, fx = f'c{m[1]}', m[2].lower()
mtpl = f'concepts/{issue}-{fc}.motion.tpl.js'; moving = VIDEO and os.path.exists(mtpl)   # moving days (STYLE.md Round 36: day 3 of the rotation) have motion templates
if moving:
    mname = f'{issue}-{fc}-{fx}-motion'
    open(f'posters/{mname}.js', 'w').write(poster_js(open(mtpl).read(), ways[fc][fx]))
    subprocess.run(['node', 'render.mjs', f'posters/{mname}.js'], env={**os.environ, 'FRAMES': '48', 'K': '1'}, check=True)
for n, pk in enumerate(picks):
    m = re.fullmatch(r'(\d+)([A-Za-z])', pk.strip()); c, x = f'c{m[1]}', m[2].lower()
    stem = f'{IG}/{issue}-{names[c]}'
    poster = f'posters/{issue}-{c}-{x}.js'
    open(poster, 'w').write(poster_js(open(f'concepts/{issue}-{c}.tpl.js').read(), ways[c][x]))   # mono colourways (D) carry __MONO
    if n == 0 and VIDEO:   # the favourite: render with the build steps captured, then the reel
        subprocess.run(['node', 'render.mjs', poster], env={**os.environ, 'CAP': '1'}, check=True)
        # the two-week reel trial (Ben, 28 Nov 2026; instagram/reel-trial.json): some days open on the finished poster
        trial = json.load(open('../../../instagram/reel-trial.json')) if os.path.exists('../../../instagram/reel-trial.json') else {}
        # the opening trial (055-068) is over: artboard-first won (STYLE Round 80), so only the trial's own reels reveal
        first = trial.get('reels', {}).get(issue, {}).get('opening') == 'finished-first'
        # the node-graph A/B test (Ben, 13 Dec 2026; instagram/graph-trial.json): the next ten reels whose poster comes from
        # a scamp (a 'scamp' in its colourway and a place-illustration snap, so the graph could be shown) alternate with
        # and without the graph; a remade reel keeps its arm
        genv = {}
        gt_path = '../../../instagram/graph-trial.json'
        gt = json.load(open(gt_path)) if os.path.exists(gt_path) else None
        tpl_src = open(f'concepts/{issue}-{c}.tpl.js').read()
        eligible = bool(ways[c][x].get('scamp')) and 'place-illustration' in tpl_src
        if gt is not None and eligible:
            key = f'{issue}-{c}-{x}'
            arm = gt['reels'].get(key, {}).get('arm')
            if arm is None and len(gt['reels']) < gt['target']:
                arm = 'graph' if len(gt['reels']) % 2 == 0 else 'no-graph'
                gt['reels'][key] = {'issue': issue, 'arm': arm}
                json.dump(gt, open(gt_path, 'w'), indent=1); open(gt_path, 'a').write('\n')
            if arm == 'no-graph': genv['GRAPH'] = '0'
            print(f'graph trial: {key} {arm or "(trial full)"}')
        subprocess.run(['python3', 'reel.py', issue, c, x], check=True, env={**os.environ, **genv, **({'REVEAL': '1'} if first else {})})
        if first: os.replace(f'deliver/reel/{issue}-{c}-{x}-making-of-reveal.mp4', f'deliver/reel/{issue}-{c}-{x}-making-of.mp4')
        os.replace(f'deliver/reel/{issue}-{c}-{x}-making-of.mp4', f'{stem}-making-of.mp4')
    elif not os.path.exists(f'out/{issue}-{c}-{x}.png'): subprocess.run(['node', 'render.mjs', poster], check=True)
    subprocess.run(['python3', 'carousel.py', f'out/{issue}-{c}-{x}.png', stem], check=True)
    print(f'{pk}: {stem}-zoom-2..5.jpg' + (', making-of reel' if n == 0 and VIDEO else ''))

# moving days: the favourite moves
c, x = fc, fx
if moving:
    name = mname
    subprocess.run(['python3', 'motion.py', name], check=True)
    vid = f'showcase/{issue}-{names[c]}.mp4'
    os.replace(f'deliver/motion/{name}.mp4', f'../../../site/{vid}')
    sj = '../../../site/data/showcase.json'; show = json.load(open(sj))
    for e in show:
        if e['image'] == f'showcase/{issue}-{names[c]}.jpg': e['video'] = vid; e['postManually'] = True; e['loops'] = 3   # motion.py repeats the loop 3 times; the archive snippet is exactly one loop (scripts/previews.mjs)
    json.dump(show, open(sj, 'w'), indent=2, ensure_ascii=False); open(sj, 'a').write('\n')
    print(f'{picks[0]} moves: site/{vid}; Instagram version deliver/motion/{name}-reel.mp4')

