"""Gumdrop, the lavender blob pet. Run: python make_gumdrop.py (needs Pillow)
Writes gumdrop-<tone>-<mood>.png and gumdrop-sheet.png."""
from PIL import Image, ImageDraw, ImageFont

both = lambda rows: [r + r[::-1] for r in rows]
# B body, L shine, M white muzzle/blaze, P pink, F foot shadow
SHAPE = both([
 '.....B.......',
 '....BBB......',
 '....BPBB.BBBB',
 '...BBPBBBBBBB',
 '...BLLBBBBBBM',
 '..BLLBBBBBBBM',
 '..BLBBBBBBBBM',
 '.BBBBBBBBBBBM',
 '.BBBBBBBBBBBM',
 '.BBBBBBBBBBBM',
 'BBBBBBBBBBBMM',
 'BBBBBBBBMMMMM',
 'BBBPPBMMMMMMM',
 'BBBBBMMMMMMMM',
 'BBBBBMMMMMMMM',
 'FFFFFFFFFFFFF'])
EYES = (6, 8), (19, 8)
MOODS = {
 'awake':  ([(x, y) for x in (0, 1) for y in (-1, 0, 1)], [(0, -1)], []),
 'blink':  ([(x, 0) for x in (-1, 0, 1, 2)], [], []),
 'happy':  ([(-1, 0), (0, -1), (1, -1), (2, 0)], [], ['HH.HH', 'HHHHH', '.HHH.', '..H..']),
 'sleepy': ([(x, 0) for x in (-1, 0, 1, 2)], [], ['ZZZZ', '..Z.', '.Z..', 'ZZZZ']),
}
TONES = {   # body, shine, outline, foot shadow
 'lilac':    ('#cdb9f6', '#e6dbfc', '#7b61c4', '#a98fe6'),
 'lavender': ('#bba2f0', '#dccdfa', '#6a4fbd', '#9a7de0'),
}
INK, WHITE, PINK, HEART, ZED = '#2b2540', '#fffdf8', '#f59db0', '#ff7d9c', '#7b61c4'
PAD = 6

def draw(tone, mood):
    body, shine, line, foot = TONES[tone]
    col = {'B': body, 'L': shine, 'M': WHITE, 'P': PINK, 'F': foot}
    w, h = len(SHAPE[0]), len(SHAPE)
    g = {(x, y): col[c] for y, r in enumerate(SHAPE) for x, c in enumerate(r) if c != '.'}
    for (x, y) in {(x+a, y+b) for x, y in g for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))} - set(g):
        g[(x, y)] = line                                         # soft outline
    eye, glint, extra = MOODS[mood]
    for n, (ex, ey) in enumerate(EYES):
        for dx, dy in eye: g[(ex + (dx if n == 0 else 1-dx), ey+dy)] = INK
        for dx, dy in glint: g[(ex + (dx if n == 0 else 1-dx), ey+dy)] = WHITE
    for y, r in enumerate(extra):
        for x, c in enumerate(r):
            if c != '.': g[(w+x-1, y-4)] = HEART if c == 'H' else ZED
    im = Image.new('RGBA', (w+PAD*2, h+PAD+2))
    for (x, y), c in g.items(): im.putpixel((x+PAD, y+PAD), tuple(int(c[i:i+2], 16) for i in (1, 3, 5))+(255,))
    return im

for t in TONES:
    for m in MOODS: (im := draw(t, m)).resize((im.width*24, im.height*24), 0).save(f'gumdrop-{t}-{m}.png')

# Reference sheet
sheet = Image.new('RGB', (1680, 1180), '#ffffff'); d = ImageDraw.Draw(sheet)
f1, f2 = ImageFont.load_default(34), ImageFont.load_default(24)
def put(im, s, x, base):
    big = im.resize((im.width*s, im.height*s), 0); sheet.paste(big, (x-big.width//2, base-big.height), big)
d.text((840, 46), 'Gumdrop  ·  lilac (main)', font=f1, fill=INK, anchor='mm')
put(draw('lilac', 'awake'), 16, 840, 520)
for k, m in enumerate(MOODS):
    x = 270 + k*380; put(draw('lilac', m), 6, x, 760); d.text((x, 790), m, font=f2, fill=INK, anchor='mm')
for k, (bg, label) in enumerate((('#ffffff', 'white'), ('#e3d6fb', 'your lavender'), ('#eef4b8', 'your lime'))):
    x0 = k*560; d.rectangle((x0, 840, x0+560, 1060), fill=bg)
    put(draw('lilac', 'awake'), 3, x0+170, 1010); put(draw('lilac', 'happy'), 3, x0+390, 1010)
    d.text((x0+280, 1035), f'small size on {label}', font=f2, fill=INK, anchor='mm')
for k, t in enumerate(TONES):
    x = 560 + k*560; put(draw(t, 'awake'), 3, x-60, 1160); d.text((x+60, 1135), t, font=f2, fill=INK, anchor='lm')
d.text((840, 1090), 'other lavender tones', font=f2, fill=INK, anchor='mm')
sheet.save('gumdrop-sheet.png')

# Final pick: lilac. Exact-size PNGs (1 px = 1 pixel), 24x PNGs and SVGs.
import os
os.makedirs('final', exist_ok=True)
for m in MOODS:
    im = draw('lilac', m)
    im.save(f'final/gumdrop-{m}.png')
    im.resize((im.width*24, im.height*24), 0).save(f'final/gumdrop-{m}@24x.png')
    rects = [f'<rect x="{x}" y="{y}" width="1" height="1" fill="#{r:02x}{g:02x}{b:02x}"/>'
             for y in range(im.height) for x in range(im.width) for r, g, b, a in [im.getpixel((x, y))] if a]
    open(f'final/gumdrop-{m}.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {im.width} {im.height}" shape-rendering="crispEdges">{"".join(rects)}</svg>')
