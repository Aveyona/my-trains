"""Tieňovaný reliéf Slovenska pre mapu hráčov (assets/relief.webp). Výšky: Mapterhorn.
Použitie: python3 tools/relief.py <priečinok na dlaždice> assets/relief.webp [šírka]
Výrez a pomer strán pozná aj src/mapa-hracov.js (REL), po zmene obrázka tam zvýš REL.v."""
import sys, os, math, json, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFilter
D, VON = sys.argv[1:3]; Z = 9; SIRKA = int(sys.argv[3]) if len(sys.argv) > 3 else 2600; os.makedirs(D, exist_ok=True)
L0, L1, B0, B1 = 16.2, 23.2, 47.4, 49.95
tx = lambda l: (l + 180) / 360 * 2**Z
ty = lambda b: (1 - math.asinh(math.tan(math.radians(b))) / math.pi) / 2 * 2**Z
X0, X1, Y0, Y1 = int(tx(L0)), int(tx(L1)), int(ty(B1)), int(ty(B0)); S = 512
H = np.zeros(((Y1 - Y0 + 1) * S, (X1 - X0 + 1) * S), np.float32)
for x in range(X0, X1 + 1):
    for y in range(Y0, Y1 + 1):
        f = f'{D}/{Z}-{x}-{y}.webp'
        if not os.path.exists(f): subprocess.run(['curl', '-sSf', '-o', f, f'https://tiles.mapterhorn.com/{Z}/{x}/{y}.webp'], check=True)
        a = np.asarray(Image.open(f).convert('RGB').resize((S, S)), np.float32)
        H[(y - Y0) * S:(y - Y0 + 1) * S, (x - X0) * S:(x - X0 + 1) * S] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
# prevzorkovanie do rovnakej projekcie, akú má mapa v hre (lon, lat * 1.515)
W = SIRKA; k = W / (L1 - L0); HH = int((B1 - B0) * 1.515 * k)
lon = L0 + np.arange(W) / k; lat = B1 - np.arange(HH) / k / 1.515
px = np.clip(((lon + 180) / 360 * 2**Z - X0) * S, 0, H.shape[1] - 1).astype(int)
py = np.clip(((1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * 2**Z - Y0) * S, 0, H.shape[0] - 1).astype(int)
E = H[py][:, px]; m = 111200 * (L1 - L0) * .66 / W
gy, gx = np.gradient(E, m); zv = 3.2
n = np.sqrt((gx * zv)**2 + (gy * zv)**2 + 1); sv = (gx * zv * .55 + gy * zv * .55 + .63) / n
st = np.array([90, 160, 300, 550, 900, 1400, 1900, 2500]); f = np.array([[196, 208, 160], [186, 202, 148], [160, 186, 126], [122, 160, 102], [96, 138, 88], [122, 142, 104], [170, 168, 150], [236, 236, 232]], float)
C = np.stack([np.interp(E, st, f[:, i]) for i in range(3)], -1) * np.clip(.42 + .92 * sv, .3, 1.25)[..., None]
Image.fromarray(np.clip(C, 0, 255).astype('uint8')).save(VON, quality=74, method=6)
print(W, HH, L0, B1, k)
