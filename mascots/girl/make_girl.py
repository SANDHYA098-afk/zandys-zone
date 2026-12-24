"""Turns the main mascot drawings (Main_Mascot_pose1/2.png in the repo root) into
the layered pixel sprites the About page animates.

The source images are 1024x1024 pixel art on an opaque white background, with
one art pixel about 8.2 x 8.1 screen pixels. This script:
  1. samples each art pixel from the centre of its cell, giving a small, exact sprite
  2. removes the white background (flood fill from the edges, so the white collar stays)
  3. builds the frames:
       girl-idle.png        pose 1, arms down
       girl-wave-1..3.png   pose 1 with the right arm (her left) raised, three wave angles
       girl-walk-l/r.png    one foot lifted, for a two-frame walk (Work page road)
       girl-back-*.png      her back (drawn from pose 1's outline): idle, walk-l, walk-r
       girl-head.png        her head, 42 x 42 (the About icon in the side rail)
       girl-eyes.png        eye overlay sheet: 9 gaze directions + 1 blink, side by side
       girl-star.png        the sparkle star from pose 2
     All frames share one canvas, so they stack exactly.

Run:  python make_girl.py      (needs Pillow)
Writes to ./out and to ../../zandyszone/public/mascot/girl/
"""
import math
import os
import shutil
from collections import deque

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..', '..')
OUT = os.path.join(HERE, 'out')
SITE = os.path.join(ROOT, 'zandyszone', 'public', 'mascot', 'girl')

# Pixel grid of the source images (period and phase, measured from edge positions).
PX, PHX, PY, PHY = 8.2, 6.6, 8.1, 8.0
# Shared canvas, in grid cells: room for the raised hand and the star above the head.
CX0, CY0, CW, CH = 38, 22, 50, 82


def sample(n):
    im = Image.open(os.path.join(ROOT, f'Main_Mascot_pose{n}.png')).convert('RGB')
    p = im.load()
    sp = Image.new('RGBA', (CW, CH))
    s = sp.load()
    for j in range(CH):
        for i in range(CW):
            cx = int(PHX + PX * (CX0 + i + .5))
            cy = int(PHY + PY * (CY0 + j + .5))
            vals = sorted((p[min(1023, cx + dx), min(1023, cy + dy)] for dx in (-2, -1, 0, 1, 2) for dy in (-2, -1, 0, 1, 2)), key=sum)
            s[i, j] = vals[len(vals) // 2] + (255,)
    # background: near-white cells connected to the edge
    q = deque([(i, 0) for i in range(CW)] + [(i, CH - 1) for i in range(CW)] + [(0, j) for j in range(CH)] + [(CW - 1, j) for j in range(CH)])
    seen = set()
    while q:
        i, j = q.popleft()
        if (i, j) in seen or not (0 <= i < CW and 0 <= j < CH):
            continue
        seen.add((i, j))
        if min(s[i, j][:3]) < 236:
            continue
        s[i, j] = (0, 0, 0, 0)
        q.extend([(i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)])
    return sp


# Sprite coordinates below are relative to pose 1's own bounding box, then offset.
base = sample(1)
OX, OY = 40 - CX0, 31 - CY0          # where pose 1's bbox starts on the canvas
P = lambda x, y: (x + OX, y + OY)    # pose-1 coords -> canvas coords

b = base.load()
# white specks: background caught between the outer hair curls
for y in range(CH):
    for x in range(CW):
        c = b[x, y]
        if c[3] and min(c[:3]) > 220 and (x < P(8, 0)[0] or x > P(34, 0)[0]):
            b[x, y] = (0, 0, 0, 0)

lum = lambda c: sum(c[:3]) / 3

# ── arm-free body (for the wave frames) ───────────────────────────────────────
armless = base.copy()
a = armless.load()
for y in range(41, 58):
    for x in range(29, 34):
        cx, cy = P(x, y)
        c = b[cx, cy]
        if not c[3]:
            continue
        skin = c[0] > 120 and c[0] > c[2] + 20
        if lum(c) < 50 or skin:
            # hair hangs behind the arm: continue it from just outside the sleeve
            src = b[P(x + 5, y)]
            a[cx, cy] = src if (src[3] and lum(src) >= 30 and y < 51) else (0, 0, 0, 0)
# below the hair, the sleeve and hand just go (the body's edge is column 29)
for y in range(51, 58):
    for x in range(30, 34):
        a[P(x, y)] = (0, 0, 0, 0)

SWEATER, OUTLINE = b[P(20, 45)], (12, 12, 14, 255)
SKIN, SKIN_SHADE = b[P(31, 55)], b[P(30, 56)]


def wave_frame(angle):
    """Arm raised from the right shoulder, `angle` degrees above horizontal."""
    im = armless.copy()
    p = im.load()
    sx, sy = P(30, 43)                               # shoulder
    L = 11.5
    ex, ey = sx + L * math.cos(math.radians(angle)), sy - L * math.sin(math.radians(angle))
    hx, hy = sx + (L + 2) * math.cos(math.radians(angle)), sy - (L + 2) * math.sin(math.radians(angle))

    def seg_dist(x, y):
        vx, vy = ex - sx, ey - sy
        t = max(0, min(1, ((x - sx) * vx + (y - sy) * vy) / (vx * vx + vy * vy)))
        return math.hypot(x - sx - t * vx, y - sy - t * vy)

    # sleeve: outline ring, then fill
    for y in range(CH):
        for x in range(CW):
            d = seg_dist(x + .5, y + .5)
            if d <= 2.5:
                p[x, y] = OUTLINE
    for y in range(CH):
        for x in range(CW):
            if seg_dist(x + .5, y + .5) <= 1.5:
                p[x, y] = SWEATER
    # hand: round mitten with a dark rim so it reads against the hair
    for y in range(CH):
        for x in range(CW):
            d = math.hypot(x + .5 - hx, y + .5 - hy)
            if d <= 2.7:
                p[x, y] = OUTLINE
            if d <= 1.9:
                p[x, y] = SKIN if d <= 1.2 or (y + .5) < hy else SKIN_SHADE
    return im


def walk_frame(leg):
    """Pose 1 with one foot lifted a pixel: 'l' (viewer's left leg) or 'r'."""
    im = base.copy()
    p = im.load()
    x0, x1 = (13, 20) if leg == 'l' else (22, 29)
    for y in range(58, 72):
        for x in range(x0, x1 + 1):
            p[P(x, y)] = b[P(x, y + 1)] if y < 71 else (0, 0, 0, 0)
    return im


# ── eyes: gaze sheet ──────────────────────────────────────────────────────────
# Each eye's opening below the lash line (pose-1 coords, inclusive).
EYES = [(11, 16), (26, 32)]
TOP, BOT = 26, 29
SCLERA, LID = (246, 242, 246, 255), (6, 2, 4, 255)
FACE_SKIN = b[P(21, 27)]
LASH_ROWS = (24, 25)
EYE_BOX = (9, 23, 35, 31)   # crop (pose-1 coords) the overlay covers: both eyes


def eyes(dx, dy, blink=False):
    im = base.copy()
    p = im.load()
    for x0, x1 in EYES:
        if blink:
            # closed: plain skin with one curved lid line, flicked at the outer corner
            for y in range(LASH_ROWS[0], BOT + 1):
                for x in range(x0, x1 + 1):
                    p[P(x, y)] = FACE_SKIN
            for x in range(x0 + 1, x1):
                p[P(x, 28)] = LID
            p[P(x0, 27)] = LID
            p[P(x1, 27)] = LID
            outer = x0 - 1 if x0 < 20 else x1 + 1
            p[P(outer, 27)] = LID
            continue
        for y in range(TOP, BOT + 1):
            for x in range(x0, x1 + 1):
                sx, sy = x - dx, y - dy
                if x0 <= sx <= x1 and TOP <= sy <= BOT:
                    p[P(x, y)] = b[P(sx, sy)]
                else:
                    # looking down: the lid comes down a little; otherwise white shows
                    p[P(x, y)] = LID if (dy > 0 and sy < TOP) else SCLERA
    x0, y0 = P(EYE_BOX[0], EYE_BOX[1])
    x1, y1 = P(EYE_BOX[2], EYE_BOX[3])
    return im.crop((x0, y0, x1 + 1, y1 + 1))


cells = [eyes(dx, dy) for dy in (-1, 0, 1) for dx in (-1, 0, 1)] + [eyes(0, 0, blink=True)]
cw, ch = cells[0].size
sheet = Image.new('RGBA', (cw * len(cells), ch))
for i, c in enumerate(cells):
    sheet.paste(c, (i * cw, 0))

# ── star from pose 2 ──────────────────────────────────────────────────────────
p2 = sample(2)
star = Image.new('RGBA', (CW, CH))
s2, st = p2.load(), star.load()
for y in range(0, P(0, 4)[1]):            # everything above the top of the head
    for x in range(CW):
        c = s2[x, y]
        if c[3] and c[0] > 200 and c[2] < 200:   # yellow-ish
            st[x, y] = c

# ── back view (walking away, up the Work page's road) ──────────────────────────
# No source pose shows her back, so it is drawn from pose 1's silhouette: the
# head becomes the back of her hair, which also falls over her shoulders and back
# down to the ends of her side curls; below that, the sweater and legs as before.
def back_view():
    im = base.copy()
    p = im.load()
    # hair palette, darkest to lightest, from the hair above her face
    hair = sorted({b[x, y] for y in range(10, 22) for x in range(8, 40)
                   if b[x, y][3] and b[x, y][0] > b[x, y][2] and 25 < lum(b[x, y]) < 140}, key=lum)
    pick = lambda f: hair[int(f * (len(hair) - 1))]
    EDGE, DARK, MID, LIGHT = pick(0), pick(.3), pick(.55), pick(.88)
    solid = lambda x, y: 0 <= x < CW and 0 <= y < CH and b[x, y][3]
    mask = set()
    for y in range(CH):
        for x in range(CW):
            if not solid(x, y):
                # pin-holes between the curls (white specks cleared from pose 1)
                if not (y <= 59 and solid(x - 1, y) and any(solid(x + k, y) for k in (1, 2))):
                    continue
            if y <= 44:
                mask.add((x, y))                       # the whole head
            elif y <= 59:
                # hair over the back: between the outer curls, down to a wavy hem
                hem = 55 + (0, 1, 2, 1)[x % 4]
                inner = P(10, 0)[0] <= x <= P(34, 0)[0]
                if not inner or y <= hem:
                    mask.add((x, y))
    top = {x: min(y for (xx, y) in mask if xx == x) for x, _ in mask}
    for x, y in mask:
        edge = any((x + dx, y + dy) not in mask for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)))
        near = any((x + dx, y + dy) not in mask for dx, dy in ((2, 0), (-2, 0), (0, 2)))
        strand = y > top[x] + 9 and (x + round(1.5 * math.sin(y / 4))) % 6 == 0
        d = y - top[x]                                  # depth below the top of her head
        shine = 6 <= d <= 7 and 12 <= x <= 37
        p[x, y] = EDGE if edge else DARK if (near or strand) else LIGHT if shine else MID
    # her hands at her sides show from behind too; nothing else needs changing
    return im


back = back_view()


def back_walk(leg):
    im = back.copy()
    p, q = im.load(), back.load()
    x0, x1 = (13, 20) if leg == 'l' else (22, 29)
    for y in range(58, 72):
        for x in range(x0, x1 + 1):
            p[P(x, y)] = q[P(x, y + 1)] if y < 71 else (0, 0, 0, 0)
    return im


# ── write ─────────────────────────────────────────────────────────────────────
os.makedirs(OUT, exist_ok=True)
files = {
    'girl-idle.png': base,
    'girl-wave-1.png': wave_frame(54),
    'girl-wave-2.png': wave_frame(66),
    'girl-wave-3.png': wave_frame(40),
    'girl-walk-l.png': walk_frame('l'),
    'girl-walk-r.png': walk_frame('r'),
    'girl-back-idle.png': back,
    'girl-back-walk-l.png': back_walk('l'),
    'girl-back-walk-r.png': back_walk('r'),
    'girl-eyes.png': sheet,
    'girl-star.png': star,
    'girl-head.png': base.crop((4, 8, 46, 50)),   # head and collar, 42 x 42: the About icon in the side rail
}
for name, im in files.items():
    im.save(os.path.join(OUT, name))
os.makedirs(SITE, exist_ok=True)
for name in files:
    shutil.copy(os.path.join(OUT, name), os.path.join(SITE, name))

# preview: idle | waves | gaze cells, scaled 6x on the page's lavender
prev = Image.new('RGBA', (CW * 4 * 6, CH * 6), (221, 207, 250, 255))
for i, name in enumerate(['girl-idle.png', 'girl-wave-1.png', 'girl-wave-2.png', 'girl-wave-3.png']):
    fr = files[name].copy()
    fr.alpha_composite(star)
    prev.alpha_composite(fr.resize((CW * 6, CH * 6), Image.NEAREST), (i * CW * 6, 0))
prev.save(os.path.join(OUT, 'preview.png'))
gz = Image.new('RGBA', (cw * 10 * 8 + 90, ch * 8), (221, 207, 250, 255))
for i, c in enumerate(cells):
    gz.alpha_composite(c.resize((cw * 8, ch * 8), Image.NEAREST), (i * (cw * 8 + 10), 0))
gz.save(os.path.join(OUT, 'preview-eyes.png'))
print('canvas', CW, CH, 'eye cell', cw, ch, 'eye box at', P(EYE_BOX[0], EYE_BOX[1]))
