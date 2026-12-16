# v17: the KayKit forest texture is a 1024 px sheet whose only used part is the left 128 px
# column of gradient swatches (green leaves, orange-brown bark, grey rock). Crop it to a 4 x 256
# strip, a little less saturated and darker so the cartoon greens sit with Harbor Point's look.
# pack-kenney.mjs scales the models' u coordinates by 8 to match. Run from the repo root.
from PIL import Image, ImageEnhance
im = Image.open('assets/kaykit/src/forest_texture.png').convert('RGB').crop((0, 0, 128, 1024)).resize((4, 256), Image.BILINEAR)
im = ImageEnhance.Color(im).enhance(0.72)
im = ImageEnhance.Brightness(im).enhance(0.9)
im.save('assets/kaykit/forest.png')
