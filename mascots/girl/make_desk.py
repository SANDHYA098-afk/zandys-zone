"""The desk mascot (Main_Mascot_pose3.png) for the Work page's opening scene.

Same method as make_girl.py: sample each art pixel on the source's 8.2 x 8.1
grid and cut out the white background. Then:
  - the star and sparkles above her head are removed (the scene doesn't use them)
  - the laptop lid becomes a dark, blank screen; the page draws the screen's
    contents on top, clipped to the lid's exact shape
  - or stays the lid's silver back, logo painted over, with a lilac heart
  - two typing frames: each hand lifted one pixel in turn

Writes, to ./out and ../../zandyszone/public/mascot/girl/:
  desk-idle.png, desk-type-l.png, desk-type-r.png              (screen side)
  desk-back-idle.png, desk-back-type-l.png, desk-back-type-r.png (lid's back)
  all on a 58 x 82 canvas
and ../../zandyszone/components/deskScreen.ts with the screen's shape and where
the eye overlay sits (the head is pose 1's, moved; girl-eyes.png fits as is).

Run:  python make_desk.py      (needs Pillow)
"""
import os
import shutil
from collections import deque

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..', '..')
OUT = os.path.join(HERE, 'out')
SITE = os.path.join(ROOT, 'zandyszone', 'public', 'mascot', 'girl')
TS = os.path.join(ROOT, 'zandyszone', 'components', 'deskScreen.ts')

PX, PHX, PY, PHY = 8.2, 6.6, 8.1, 8.0
X0, Y0, W, H = 34, 22, 58, 82          # canvas, in source grid cells
POSE1_OFFSET = (6, 9)                  # pose-1 coords + this = desk canvas coords
EYE_BOX_POSE1 = (9, 23, 35, 31)        # same box make_girl.py crops the eye sheet from

lum = lambda c: sum(c[:3]) / 3

src = Image.open(os.path.join(ROOT, 'Main_Mascot_pose3.png')).convert('RGB')
p = src.load()
img = Image.new('RGBA', (W, H))
s = img.load()
for j in range(H):
    for i in range(W):
        cx, cy = int(PHX + PX * (X0 + i + .5)), int(PHY + PY * (Y0 + j + .5))
        vals = sorted((p[min(1023, cx + dx), min(1023, cy + dy)] for dx in (-2, -1, 0, 1, 2) for dy in (-2, -1, 0, 1, 2)), key=sum)
        s[i, j] = vals[12] + (255,)

# background: near-white connected to the edge
q = deque([(i, 0) for i in range(W)] + [(i, H - 1) for i in range(W)] + [(0, j) for j in range(H)] + [(W - 1, j) for j in range(H)])
seen = set()
while q:
    i, j = q.popleft()
    if (i, j) in seen or not (0 <= i < W and 0 <= j < H):
        continue
    seen.add((i, j))
    if min(s[i, j][:3]) < 236:
        continue
    s[i, j] = (0, 0, 0, 0)
    q.extend([(i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)])

# star and sparkles (pale pixels above and right of the hair)
for y in range(0, 17):
    for x in range(35, W):
        if s[x, y][3] and lum(s[x, y]) >= 100:
            s[x, y] = (0, 0, 0, 0)
# white specks between the outer hair curls (as in pose 1)
for y in range(30, 60):
    for x in list(range(0, 10)) + list(range(46, 50)):
        c = s[x, y]
        if c[3] and min(c[:3]) > 220 and y < 47:
            s[x, y] = (0, 0, 0, 0)

# ── the lid, inside its bright left edge and dark right edge ──
# Two versions: the screen side (a dark, blank screen the page draws on) and the
# back panel (the source's silver lid, its logo painted over, a small lilac heart).
SCREEN = (34, 28, 58, 255)
back = img.copy()
bk = back.load()
rows = []
for y in range(49, 60):
    xs = [x for x in range(30, 56) if s[x, y][3]]
    # bright left edge: the whitest pixel near the lid's left side
    edge = max((x for x in xs if 33 <= x <= 40), key=lambda x: lum(s[x, y]))
    right = next(x for x in range(edge + 2, 56) if s[x, y][3] and lum(s[x, y]) < 110)
    x0, x1 = edge + 1, right - 1
    # the back panel's silver for this row: the commonest colour in the span
    span = [s[x, y] for x in range(x0, x1 + 1)]
    silver = max(set(span), key=lambda c: sum(1 for d in span if sum(abs(a - b) for a, b in zip(c, d)) < 24))
    for x in range(x0, x1 + 1):
        s[x, y] = SCREEN
        bk[x, y] = silver
    rows.append((y, x0, x1))

HEART = ['.X.X.', 'XXXXX', '.XXX.', '..X..']
hx = (min(r[1] for r in rows) + max(r[2] for r in rows)) // 2 - 1
hy = 52
for j, line in enumerate(HEART):
    for i, ch in enumerate(line):
        if ch == 'X':
            bk[hx + i, hy + j] = (183, 156, 240, 255)

idle = img.copy()


def typing(hand, base):
    """One hand lifted a pixel. Hands sit at rows 56–58: left x 25–28, right x 29–31."""
    im = base.copy()
    a, b = im.load(), base.load()
    xs = range(25, 29) if hand == 'l' else range(29, 32)
    for y in range(55, 59):
        for x in xs:
            a[x, y] = b[x, y + 1]
    return im


frames = {'desk-idle.png': idle, 'desk-type-l.png': typing('l', idle), 'desk-type-r.png': typing('r', idle),
          'desk-back-idle.png': back, 'desk-back-type-l.png': typing('l', back), 'desk-back-type-r.png': typing('r', back)}
os.makedirs(OUT, exist_ok=True)
os.makedirs(SITE, exist_ok=True)
for name, im in frames.items():
    im.save(os.path.join(OUT, name))
    shutil.copy(os.path.join(OUT, name), os.path.join(SITE, name))

# screen shape for the page: a stepped polygon around the row spans
sx0 = min(r[1] for r in rows)
sx1 = max(r[2] for r in rows) + 1
sy0, sy1 = rows[0][0], rows[-1][0] + 1
pts = []
for y, x0, _ in rows:
    pts += [(x0, y), (x0, y + 1)]
for y, _, x1 in reversed(rows):
    pts += [(x1 + 1, y + 1), (x1 + 1, y)]
pct = lambda v, lo, hi: round((v - lo) / (hi - lo) * 100, 3)
poly = ', '.join(f'{pct(x, sx0, sx1)}% {pct(y, sy0, sy1)}%' for x, y in pts)
ex, ey = EYE_BOX_POSE1[0] + POSE1_OFFSET[0], EYE_BOX_POSE1[1] + POSE1_OFFSET[1]
with open(TS, 'w', encoding='utf-8') as f:
    f.write(f"""// Generated by mascots/girl/make_desk.py: do not edit by hand.
// Geometry of the desk mascot sprite (desk-*.png), in art pixels.

export const DESK = {{ w: {W}, h: {H} }};

/** The laptop screen's bounding box, and its exact (slanted) shape as a CSS clip-path. */
export const SCREEN = {{
  x: {sx0},
  y: {sy0},
  w: {sx1 - sx0},
  h: {sy1 - sy0},
  clip: 'polygon({poly})',
}};

/** Where one cell of girl-eyes.png goes (27 × 9). */
export const EYES = {{ x: {ex}, y: {ey}, w: 27, h: 9 }};
""")

prev = Image.new('RGBA', (W * 6 * 6, H * 6), (221, 207, 250, 255))
for i, im in enumerate(frames.values()):
    prev.alpha_composite(im.resize((W * 6, H * 6), Image.NEAREST), (i * W * 6, 0))
prev.save(os.path.join(OUT, 'preview-desk.png'))
print('screen rows', rows)
