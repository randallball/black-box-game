"""Draw og.png, the link preview image (1200x630)."""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
W, H = 1200, 630
im = Image.new('RGB', (W, H), '#ffffff'); d = ImageDraw.Draw(im)
F = 'C:/Windows/Fonts/'
big = ImageFont.truetype(F + 'ARIALNB.TTF', 150); mid = ImageFont.truetype(F + 'segoeui.ttf', 40); sm = ImageFont.truetype(F + 'segoeui.ttf', 26)
ink = '#18191a'
d.rectangle([28, 28, W - 29, H - 29], outline=ink, width=5)
d.text((80, 70), 'Black Box', font=big, fill=ink)
d.text((84, 250), 'Name the machine from six clues.', font=mid, fill='#62676d')
d.line([80, 330, W - 80, 330], fill=ink, width=3)
# energy-flow motif: one input splitting into a useful and a wasted output
import math
def band(y0a, y0b, y1a, y1b, col):
    pts = []
    for t in [i / 40 for i in range(41)]:
        s = (1 - math.cos(math.pi * t)) / 2; x = 260 + t * 600
        pts.append((x, y0a + (y1a - y0a) * s))
    for t in [i / 40 for i in range(40, -1, -1)]:
        s = (1 - math.cos(math.pi * t)) / 2; x = 260 + t * 600
        pts.append((x, y0b + (y1b - y0b) * s))
    d.polygon(pts, fill=col)
band(380, 450, 370, 420, '#a8c9f2'); band(450, 560, 470, 580, '#f5b8a4')
d.rectangle([244, 380, 260, 560], fill='#257de0')
d.rectangle([860, 370, 876, 420], fill='#2b9a3e'); d.rectangle([860, 470, 876, 580], fill='#e4572e')
for y in range(470, 580, 9): d.line([860, y, 876, y + 9], fill='#ffffff', width=3)
d.text((205, 452), 'In', font=sm, fill=ink); d.text((900, 380), 'Useful', font=sm, fill=ink); d.text((900, 510), 'Wasted', font=sm, fill=ink)
im.save(Path(__file__).parent.parent / 'og.png', optimize=True)
