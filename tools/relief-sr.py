"""Reliéf Slovenska za súmraku pre mapu v Mojom biznise (assets/relief-sr.webp). Použitie: python3 tools/relief-sr.py [priečinok na dlaždice]
Výšky: tiles.mapterhorn.com (rovnaký zdroj ako terén v hre), hranica: assets/mapa-sr.json. Obrázok je v stupňoch (nie Mercator), výrez OKNO musí sedieť s RELIEF v src/biznis-mapa.js. Treba numpy a Pillow, trvá asi 15 s."""
import json, math, os, subprocess, sys, concurrent.futures as cf
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
KOREN = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); T = sys.argv[1] if len(sys.argv) > 1 else '/tmp/relief-sr'; os.makedirs(T, exist_ok=True)
OKNO = (16.3, 47.4, 23.1, 49.95); KX = .665; SIR = 3000; Z = 9; N = 512 * 2 ** Z
W, H = SIR, round(SIR * (OKNO[3] - OKNO[1]) / ((OKNO[2] - OKNO[0]) * KX))
px = lambda lo: (lo + 180) / 360 * N
py = lambda la: (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N
x0, x1, y0, y1 = int(px(OKNO[0])) // 512, int(px(OKNO[2])) // 512, int(py(OKNO[3])) // 512, int(py(OKNO[1])) // 512
def daj(q):
    p = f'{T}/{q[0]}_{q[1]}.webp'
    if not os.path.exists(p): subprocess.run(['curl', '-sf', '-m', '40', '-o', p, f'https://tiles.mapterhorn.com/{Z}/{q[0]}/{q[1]}.webp'], check=True)
L = [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]
with cf.ThreadPoolExecutor(8) as e: list(e.map(daj, L))
h = np.zeros(((y1 - y0 + 1) * 512, (x1 - x0 + 1) * 512), np.float32)
for x, y in L:
    a = np.asarray(Image.open(f'{T}/{x}_{y}.webp').convert('RGB')).astype(np.float32); h[(y - y0) * 512:][:512, (x - x0) * 512:][:, :512] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
# Mercator -> stupne: riadky podľa zemepisnej šírky, stĺpce rovnomerne
def vz(a, k, os_):
    i = np.clip(np.floor(k).astype(int), 0, a.shape[os_] - 2); f = (k - i).astype(np.float32).reshape((-1, 1) if os_ == 0 else (1, -1)); return np.take(a, i, os_) * (1 - f) + np.take(a, i + 1, os_) * f
la = OKNO[3] - (np.arange(H) + .5) / H * (OKNO[3] - OKNO[1]); lo = OKNO[0] + (np.arange(W) + .5) / W * (OKNO[2] - OKNO[0])
h = vz(vz(h, np.array([py(q) - y0 * 512 for q in la]), 0), px(lo) - x0 * 512, 1); m_bod = (OKNO[3] - OKNO[1]) / H * 111200
def hladko(a, r): return np.asarray(Image.fromarray(a).resize((W // r, H // r), Image.BOX).resize((W, H), Image.BICUBIC))
def tien(z, k):
    gy, gx = np.gradient(z * k); return (gx * .55 + gy * .62 + .56) / np.sqrt(gx * gx + gy * gy + 1)
s = np.clip((tien(h, 2.4 / m_bod) * .6 + tien(hladko(h, 6), 3.5 / m_bod) * .4) / .56, 0, 1.75)[..., None]
d = np.cumsum(np.array(json.load(open(KOREN + '/assets/mapa-sr.json'))['h']).reshape(-1, 2), axis=0) / 1e4
M = Image.new('L', (W * 2, H * 2)); ImageDraw.Draw(M).polygon([((a - OKNO[0]) / (OKNO[2] - OKNO[0]) * W * 2, (OKNO[3] - b) / (OKNO[3] - OKNO[1]) * H * 2) for a, b in d], fill=255); m = np.asarray(M.resize((W, H), Image.LANCZOS)).astype(np.float32)[..., None] / 255
F = [(90, (176, 203, 128)), (180, (158, 192, 112)), (350, (124, 168, 92)), (700, (82, 134, 74)), (1100, (66, 112, 70)), (1500, (122, 134, 96)), (1900, (178, 176, 164)), (2300, (240, 242, 242))]
zem = np.stack([np.interp(h, [f[0] for f in F], [f[1][c] for f in F]) for c in range(3)], -1)
sr = zem * np.array([.50, .60, .66]) * (.12 + .88 * s) ** 1.15 + np.clip(s - 1.02, 0, 1) * np.array([150, 92, 40]) # modrý tieň, teplé svetlo na svahoch
o = np.array([11, 17, 34]) * (.72 + .4 * s) * (1 - m) + sr * m
# okraje do farby pozadia, aby hranu obrázka nebolo vidno
r = np.minimum(np.minimum(np.arange(W), np.arange(W)[::-1])[None, :] / (W * .05), np.minimum(np.arange(H), np.arange(H)[::-1])[:, None] / (H * .06)).clip(0, 1)[..., None]; o = o * r + np.array([11, 17, 34]) * (1 - r)
Image.fromarray(o.clip(0, 255).astype(np.uint8)).save(KOREN + '/assets/relief-sr.webp', quality=78, method=6); print(W, H, os.path.getsize(KOREN + '/assets/relief-sr.webp') // 1024, 'kB')
