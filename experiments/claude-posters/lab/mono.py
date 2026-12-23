"""Black and white with a hint of colour (Ben, 13 Dec 2026, STYLE.md Round 83).

mono(cw): a colourway turned to greys on paper. Every palette colour becomes a neutral grey of the same lightness
(the lightest come out as off-white paper), the ground is set to the paper tone, and the day's highlight is kept as
the one hint of colour. A colourway on a dark ground is turned over first (its light inks become dark ink), so every
mono colourway sits on paper. Foils go to screen (a grey foil reads as silver, Round 12).

make.py adds it as colourway D to every concept that doesn't have its own (set "noD": true in colourway A to skip it),
(Greyscale January, which would have made every colourway mono, was cancelled on 23 Dec 2026: STYLE.md Round 108.)
"""
import re

PAPER = '#EEECE6'                                          # off-white
PAPERS = {'a': '#EEECE6', 'b': '#F7F6F2', 'c': '#DCDAD4', 'd': '#EEECE6'}   # off-white, white, pale grey paper
HINT_KEYS = {'hl', 'pop', 'highlight', 'hint', 'spot'}
GROUND_KEYS = ('paper', 'bg', 'ground', 'sheet')
HEX = re.compile(r'^#[0-9A-Fa-f]{6}$')


def lum(h):
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def grey(L):
    v = round(18 + L * (236 - 18))
    return '#%02X%02X%02X' % (v, v, max(0, v - 4))


def mono(cw, paper=PAPER, hint=True):
    gk = next((k for k in GROUND_KEYS if isinstance(cw.get(k), str) and HEX.match(cw[k])), None)
    dark = gk is not None and lum(cw[gk]) < 0.45

    def conv(key, x):
        if isinstance(x, str) and HEX.match(x):
            if hint and key in HINT_KEYS: return x
            L = lum(x)
            return grey(1 - L if dark else L)
        if isinstance(x, dict): return {k: conv(k, v) for k, v in x.items()}
        if isinstance(x, list): return [conv(key, v) for v in x]
        return x

    out = {k: conv(k, v) for k, v in cw.items()}
    if gk: out[gk] = paper
    # the headline and small type in strong ink: a type colour that came out a weak mid grey goes near-black
    for k in ('type', 'text') if gk else ():   # only on a paper ground (a photo poster keeps its pale type)
        if isinstance(out.get(k), str) and HEX.match(out[k]) and lum(paper) - lum(out[k]) < 0.55: out[k] = '#1C1C18'
    if str(out.get('finish', '')).startswith('foil'): out['finish'] = 'screen'
    if out.get('stock') == 'board' and not str(out.get('finish', '')).startswith(('foil', 'varnish-raised')): out['stock'] = 'uncoated'
    out['mono'] = True
    return out


def greyscale_january(date):
    # cancelled (Ben, 23 Dec 2026, STYLE.md Round 108: "feels off brand"); kept so make.py's call still works
    return False


def poster_js(tpl, cw):
    """A poster file from a template and a colourway; a mono colourway also turns any leftover colour grey (index.html)."""
    import json
    pre = ''
    if cw.get('mono'):
        pre = 'window.__MONO = ' + json.dumps({'hints': [x for k, x in cw.items() if k in HINT_KEYS and isinstance(x, str)]}) + ';\n'
    return pre + tpl.replace('__CW__', json.dumps(cw))


def card(d, colour):
    """Colourway E (Ben, 15 Dec 2026, STYLE.md Round 88): the mono colourway D printed in black ink on coloured card.
    D's ground becomes the card colour, its darkest inks (type, text, image ink) pure black, the other greys stay as
    they are, the highlight stays, and it prints on board. Not a mono colourway (index.html would grey the card)."""
    gk = next((k for k in GROUND_KEYS if isinstance(d.get(k), str) and HEX.match(d[k])), None)
    ground = d.get(gk) if gk else None
    darks = {v.upper() for k, v in d.items() if isinstance(v, str) and HEX.match(v) and k not in HINT_KEYS and k != gk and lum(v) < 0.35}

    def conv(key, x):
        if isinstance(x, str) and HEX.match(x):
            if key in HINT_KEYS: return x
            if ground and x.upper() == ground.upper(): return colour
            if x.upper() in darks: return '#000000'
            return x
        if isinstance(x, dict): return {k: conv(k, v) for k, v in x.items()}
        if isinstance(x, list): return [conv(key, v) for v in x]
        return x
    e = {k: conv(k, v) for k, v in d.items() if k not in ('mono', 'card')}
    e['stock'] = 'board'
    if isinstance(e.get('cols'), list): e['cols'] = list(dict.fromkeys([colour, '#000000'] + e['cols']))
    return e
