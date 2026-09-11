"""Composite the homepage hero backdrop from the BRRR catalogue covers.

A dark 'catalogue wall': the real game covers laid in an angled receding
grid, sunk far back behind a vignette and a lime bloom, so it reads as brand
texture rather than a collage. Output is 3840 wide so it never upscales.
"""
from PIL import Image, ImageDraw, ImageFilter, ImageChops
import numpy as np, math, os, random

W, H = 3840, 2160
INK = (11, 11, 15)
LIME = (215, 255, 62)
GAMES = "public/images/games"
COVERS = ["gummy-secrets", "chicken-road-2", "mines", "megablock", "crash",
          "roulette", "tower", "plinko-1000", "ballonix", "sweet-keno",
          "pengu-sport", "penalty-unlimited"]

random.seed(7)
base = Image.new("RGB", (W, H), INK)

# --- the wall -------------------------------------------------------------
wall = Image.new("RGB", (int(W * 1.6), int(H * 1.6)), INK)
tw, th = 430, 585          # cover cell
gap = 26
cols = wall.width // (tw + gap) + 2
rows = wall.height // (th + gap) + 2
for r in range(rows):
    # stagger every other row so the grid never reads as a hard lattice
    xoff = -(tw + gap) // 2 if r % 2 else 0
    order = COVERS[:]
    random.shuffle(order)
    for c in range(cols):
        src = os.path.join(GAMES, order[c % len(order)] + ".png")
        cov = Image.open(src).convert("RGB")
        # cover-crop to the cell aspect
        sr, tr = cov.width / cov.height, tw / th
        if sr > tr:
            nw = int(cov.height * tr)
            cov = cov.crop(((cov.width - nw) // 2, 0, (cov.width + nw) // 2, cov.height))
        else:
            nh = int(cov.width / tr)
            cov = cov.crop((0, (cov.height - nh) // 2, cov.width, (cov.height + nh) // 2))
        cov = cov.resize((tw, th), Image.LANCZOS)
        wall.paste(cov, (c * (tw + gap) + xoff, r * (th + gap)))

wall = wall.rotate(-9, resample=Image.BICUBIC, expand=False)
wall = wall.crop(((wall.width - W) // 2, (wall.height - H) // 2,
                  (wall.width + W) // 2, (wall.height + H) // 2))
wall = wall.filter(ImageFilter.GaussianBlur(6.0))

# sink it: desaturate hard, crush toward ink
a = np.asarray(wall).astype(np.float32)
grey = a @ np.array([0.299, 0.587, 0.114], dtype=np.float32)
a = a * 0.26 + grey[..., None] * 0.74          # 74% desaturated
a = np.asarray(INK, dtype=np.float32) + (a - np.asarray(INK, dtype=np.float32)) * 0.22
wall = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
base = wall

# --- vignette: darkest left, where the copy sits --------------------------
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
u, v = xx / W, yy / H
# one light source, upper right: the wall surfaces there and sinks elsewhere
rad = np.sqrt(((u - 0.88) / 0.62) ** 2 + ((v - 0.18) / 0.72) ** 2)
keep = np.clip(1.0 - rad, 0, 1) ** 1.25 * 0.70 + 0.02
# bottom fade so the band butts into the next section
keep *= np.clip(1.0 - (v - 0.80) / 0.20, 0, 1) ** 0.9
a = np.asarray(base).astype(np.float32)
a = np.asarray(INK, dtype=np.float32) + (a - np.asarray(INK, dtype=np.float32)) * keep[..., None]

# --- lime bloom, low and wide, behind the letterform ----------------------
bl = np.exp(-(((u - 0.86) / 0.17) ** 2 + ((v - 0.34) / 0.24) ** 2))
a += np.asarray(LIME, dtype=np.float32) * (bl * 0.038)[..., None]

out = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
out.save("public/images/hero-catalogue.jpg", quality=92, subsampling=0, optimize=True)
print("wrote", out.size, os.path.getsize("public/images/hero-catalogue.jpg") // 1024, "KB")
