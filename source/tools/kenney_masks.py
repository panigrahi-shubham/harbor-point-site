# Makes assets/kenney/face-{m,f}.png from Kenney's skater skins (run: python3 -I tools/kenney_masks.py <Skins dir>).
# Head region of the 1024 atlas (x < 640, y < 490), at half size. R = hair (incl. brows),
# G = face feature coverage, B = feature brightness relative to the skin (128 = same).
import sys
from PIL import Image
src = sys.argv[1]
EYES = {'m': [(287, 222), (356, 222)], 'f': [(292, 225)]}
for tag, name in (('m', 'skater-masculine'), ('f', 'skater-feminine')):
    im = Image.open(f'{src}/{name}.png').convert('RGB')
    W, H = 640, 490
    px = im.load()
    skin = px[330, 420]
    hair = px[40, 40]
    out = Image.new('RGBA', (W, H))
    o = out.load()
    d = lambda a, b: sum(abs(a[i] - b[i]) for i in range(3))
    for y in range(H):
        for x in range(W):
            c = px[x, y]
            face = 220 <= x <= 430 and 150 <= y <= 340
            brow = 250 <= x <= 400 and 175 <= y <= 220
            r = g = 0
            b = 128
            eye = sum(c) < 200 and min((x - ex) ** 2 + (y - ey) ** 2 for ex, ey in EYES[tag]) < 15 ** 2
            if eye:
                g = 255
                b = 10
            elif (d(c, hair) < 60 and not (face and 255 < y < 320)) or (face and c[1] > c[0]):
                r = 255
            elif d(c, skin) > 30 and (face or 120 <= y <= 360):
                g = 255
                lum = sum(c) / max(1, sum(skin))
                b = max(0, min(255, int(lum * 128)))
            o[x, y] = (r, g, b, 255)
    out = out.resize((W // 2, H // 2), Image.LANCZOS)
    out.save(f'assets/kenney/face-{tag}.png')
    print(tag, skin, hair)
