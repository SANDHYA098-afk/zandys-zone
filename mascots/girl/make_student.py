"""The main mascot as a student, for the About page's Academics section.

Pose 1 (out/girl-idle.png, made by make_girl.py) plus:
  - a graduation cap with a gold tassel
  - an open book held at her waist, both hands on it (the hands stay where pose 1
    has them, in front of the book's sides)
  - round glasses, as their own layer so they sit on top of the moving eyes
    (girl-eyes.png fits this sprite unchanged: same head, same place)

Writes, to ./out and ../../zandyszone/public/mascot/girl/ (50 x 82 canvas):
  girl-student-read.png            reading
  girl-student-turn-1/2.png      a page lifting, then going over
  girl-student-glasses.png       the glasses layer

Run after make_girl.py:  python make_student.py      (needs Pillow)
"""
import os
import shutil

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'out')
SITE = os.path.join(HERE, '..', '..', 'zandyszone', 'public', 'mascot', 'girl')

base = Image.open(os.path.join(OUT, 'girl-idle.png')).convert('RGBA')
W, H = base.size
b = base.load()

INK = (18, 16, 24, 255)
CAP, CAP_HI, CAP_LO = (43, 39, 64, 255), (74, 68, 102, 255), (30, 27, 46, 255)
GOLD, GOLD_LO = (242, 201, 76, 255), (196, 150, 44, 255)
COVER, COVER_HI, COVER_LO = (106, 79, 216, 255), (143, 120, 238, 255), (74, 52, 168, 255)
PAGE, PAGE_LO = (251, 246, 230, 255), (226, 216, 190, 255)
LIME = (221, 240, 79, 255)
FRAME, GLINT = (42, 31, 74, 255), (255, 255, 255, 255)


def rows(spec):
    """{y: (x0, x1)} → set of (x, y)."""
    return {(x, y) for y, (x0, x1) in spec.items() for x in range(x0, x1 + 1)}


def paint(img, pts, inside, edge=INK):
    """Fill a shape with `inside(x, y)` and outline it in `edge`."""
    p = img.load()
    for x, y in pts:
        border = any((x + dx, y + dy) not in pts for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)))
        p[x, y] = edge if border else inside(x, y)


def body():
    im = base.copy()
    p = im.load()
    hands = {(x, y): b[x, y] for y in range(62, 69) for x in list(range(10, 16)) + list(range(33, 40))
             if b[x, y][3] and b[x, y][0] > 150 and b[x, y][0] > b[x, y][2] + 25}

    # ── cap: the band sits on her head, the board above it, tassel on the right ──
    band = rows({7: (15, 34), 8: (14, 35), 9: (14, 35), 10: (14, 35), 11: (15, 34)})
    paint(im, band, lambda x, y: CAP_LO if y >= 10 else CAP)
    board = rows({2: (18, 31), 3: (14, 35), 4: (10, 39), 5: (8, 41), 6: (11, 38), 7: (15, 34)})
    paint(im, board, lambda x, y: CAP_HI if y <= 3 else CAP)
    p[24, 4] = GOLD
    p[25, 4] = GOLD
    for x in range(26, 40):                    # cord across the board to the edge
        p[x, 5 if x < 33 else 6] = GOLD
    for y in range(7, 14):                     # hanging down past her hair
        p[40, y] = GOLD
        p[41, y] = GOLD_LO
    for y in range(13, 16):                    # the tassel's tuft
        for x in range(39, 43):
            p[x, y] = GOLD if x < 41 else GOLD_LO
    for x in range(39, 43):
        p[x, 16] = INK

    # ── book: covers in a shallow V, pages showing along the top ──
    top = lambda x: 55 + min(abs(x - 24.5), 10.5) * -0.2 + 2.1  # covers dip towards the spine
    pages = {(x, y) for x in range(14, 36) for y in range(int(top(x)) - 2, int(top(x)) + 1)}
    covers = {(x, y) for x in range(13, 37) for y in range(int(top(x)), 67)}
    paint(im, pages | covers, lambda x, y: PAGE if (x, y) in pages and (x, y) not in covers else COVER)
    for x in range(14, 36):                    # page edges: a line of shade under the top
        y = int(top(x)) - 1
        if p[x, y] == PAGE and x % 3 == 0:
            p[x, y] = PAGE_LO
    for y in range(int(top(24)) + 1, 66):      # spine
        p[24, y] = COVER_LO
        p[25, y] = COVER_LO
    for y in range(int(top(16)) + 2, 63):      # shine on the left cover
        p[16, y] = COVER_HI
    for j, line in enumerate(['.X.X.', 'XXXXX', '.XXX.', '..X..']):   # a small lime heart on the cover
        for i, ch in enumerate(line):
            if ch == 'X':
                p[28 + i, 59 + j] = LIME

    for (x, y), c in hands.items():            # hands in front, holding it
        p[x, y] = c
    return im


def turn(side):
    """A page standing up from the spine, leaning left (1) then right (2)."""
    im = body()
    if side == 1:
        sheet = rows({47: (21, 23), 48: (20, 24), 49: (20, 24), 50: (20, 24), 51: (21, 24), 52: (21, 25), 53: (22, 25), 54: (22, 25), 55: (23, 25)})
    else:
        sheet = rows({47: (26, 28), 48: (25, 29), 49: (25, 29), 50: (25, 29), 51: (25, 28), 52: (24, 28), 53: (24, 27), 54: (24, 27), 55: (24, 26)})
    paint(im, sheet, lambda x, y: PAGE if y < 52 else PAGE_LO)
    return im


def glasses():
    im = Image.new('RGBA', (W, H))
    p = im.load()
    y0, y1 = 32, 41
    for x0, x1 in ((10, 20), (27, 37)):
        # round lenses: straight runs, with the corners stepped in a pixel
        for x in range(x0 + 2, x1 - 1):
            p[x, y0] = FRAME
            p[x, y1] = FRAME
        for y in range(y0 + 2, y1 - 1):
            p[x0, y] = FRAME
            p[x1, y] = FRAME
        for x, y in ((x0 + 1, y0 + 1), (x1 - 1, y0 + 1), (x0 + 1, y1 - 1), (x1 - 1, y1 - 1)):
            p[x, y] = FRAME
        p[x0 + 2, y0 + 2] = GLINT
        p[x0 + 3, y0 + 2] = GLINT
    for x in range(21, 27):                    # bridge
        p[x, 35] = FRAME
    return im


frames = {
    'girl-student-read.png': body(),
    'girl-student-turn-1.png': turn(1),
    'girl-student-turn-2.png': turn(2),
    'girl-student-glasses.png': glasses(),
}
os.makedirs(SITE, exist_ok=True)
for name, im in frames.items():
    im.save(os.path.join(OUT, name))
    shutil.copy(os.path.join(OUT, name), os.path.join(SITE, name))

# preview: the three frames with eyes (looking down) and glasses, 8x on lavender
eyes = Image.open(os.path.join(OUT, 'girl-eyes.png')).convert('RGBA')
cw = eyes.width // 10
down = eyes.crop((7 * cw, 0, 8 * cw, eyes.height))
prev = Image.new('RGBA', (W * 3 * 8, H * 8), (221, 207, 250, 255))
for i, name in enumerate(['girl-student-read.png', 'girl-student-turn-1.png', 'girl-student-turn-2.png']):
    fr = frames[name].copy()
    fr.alpha_composite(down, (11, 32))
    fr.alpha_composite(frames['girl-student-glasses.png'])
    prev.alpha_composite(fr.resize((W * 8, H * 8), Image.NEAREST), (i * W * 8, 0))
prev.save(os.path.join(OUT, 'preview-student.png'))
print('ok', W, H)
