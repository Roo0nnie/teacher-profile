import os
import sys

from PIL import Image, ImageDraw

if len(sys.argv) != 2:
	raise SystemExit("usage: python generate-aurevia-images.py <source-image>")

src = sys.argv[1]
out = os.path.normpath(os.path.join(os.path.dirname(__file__), "..", "public", "images"))
os.makedirs(out, exist_ok=True)

img = Image.open(src).convert("RGB")
w, h = img.size
print("source", w, h)

# Hero crop: building + flag (right), avoid header text overlay where possible
hero = img.crop((int(w * 0.38), int(h * 0.12), int(w * 0.98), int(h * 0.72)))
hero = hero.resize((1600, 1000), Image.Resampling.LANCZOS)
hero.save(os.path.join(out, "hero-building.jpg"), quality=90, optimize=True)
print("hero", hero.size)

# Logo from header crest
logo = img.crop((8, 8, 68, 68)).resize((256, 256), Image.Resampling.LANCZOS)
logo.save(os.path.join(out, "logo.png"))
logo.resize((32, 32), Image.Resampling.LANCZOS).save(os.path.join(out, "favicon-32.png"))
logo.resize((180, 180), Image.Resampling.LANCZOS).save(os.path.join(out, "apple-touch.png"))

base = hero.copy()


def tint(im, color, alpha=0.35):
	overlay = Image.new("RGB", im.size, color)
	return Image.blend(im, overlay, alpha)


def vignette_crop(im, box, size, color=None, alpha=0.25):
	c = im.crop(box).resize(size, Image.Resampling.LANCZOS)
	if color:
		c = tint(c, color, alpha)
	return c


slide2 = vignette_crop(base, (100, 50, 1400, 900), (1600, 1000), (8, 42, 111), 0.28)
slide2.save(os.path.join(out, "slide-2.jpg"), quality=88, optimize=True)
slide3 = vignette_crop(base, (200, 100, 1500, 950), (1600, 1000), (31, 79, 181), 0.3)
slide3.save(os.path.join(out, "slide-3.jpg"), quality=88, optimize=True)

boxes = [
	(0, 0, 800, 600),
	(400, 100, 1200, 700),
	(200, 200, 1000, 800),
	(600, 0, 1400, 600),
	(100, 300, 900, 900),
	(300, 50, 1100, 650),
	(50, 150, 850, 750),
	(500, 200, 1300, 850),
]
tints = [
	None,
	(11, 42, 111),
	(245, 183, 0),
	(142, 201, 242),
	(7, 27, 74),
	(31, 79, 181),
	None,
	(11, 42, 111),
]
alphas = [0, 0.22, 0.18, 0.25, 0.3, 0.22, 0, 0.2]
for i in range(8):
	g = vignette_crop(base, boxes[i], (900, 700), tints[i], alphas[i])
	g.save(os.path.join(out, f"gallery-{i + 1}.jpg"), quality=86, optimize=True)

for i in range(8):
	x = (i % 4) * 180
	y = (i // 4) * 220 + 80
	o = vignette_crop(
		base,
		(x, y, x + 500, y + 500),
		(600, 600),
		(11, 42, 111) if i % 2 == 0 else (7, 27, 74),
		0.35,
	)
	draw = ImageDraw.Draw(o)
	draw.ellipse([150, 120, 450, 420], fill=(220, 230, 245))
	o.save(os.path.join(out, f"official-{i + 1}.jpg"), quality=85, optimize=True)

for i in range(10):
	x = (i % 5) * 120
	y = (i % 3) * 100
	n = vignette_crop(
		base,
		(x, y, x + 700, y + 450),
		(800, 520),
		[(11, 42, 111), (31, 79, 181), (245, 183, 0), (142, 201, 242), (7, 27, 74)][i % 5],
		0.28,
	)
	n.save(os.path.join(out, f"news-{i + 1}.jpg"), quality=85, optimize=True)

print("done", sorted(os.listdir(out)))
