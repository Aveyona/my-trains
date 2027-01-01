#!/usr/bin/env python3
"""Nezrezala poistka vo vzdialenom teréne (land.js, farBuild) skutočný kopec? Nad celým Slovenskom zopakuje výber bodov vzdialenej krajiny z výšok Mapterhorn a spočíta body, ktoré by poistka zmenila. Má ich byť 0.
python3 -I tools/skusky/kopce-dialka.py [priečinok na dlaždice]   (numpy, Pillow, internet; asi minúta, rozostup stredov KROK=9000 m)"""
import io, math, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image
D = Path(sys.argv[1] if len(sys.argv) > 1 else '/tmp/kopce'); D.mkdir(parents=True, exist_ok=True); KROK = float(os.environ.get('KROK', 9000))
def tx(lon, z): return (lon + 180) / 360 * 2 ** z
def ty(lat, z): r = math.radians(lat); return (1 - math.asinh(math.tan(r)) / math.pi) / 2 * 2 ** z
def nacitaj(z, box):
    x0, x1, y0, y1 = int(tx(box[0], z)), int(tx(box[2], z)), int(ty(box[3], z)), int(ty(box[1], z)); M = np.full(((y1 - y0 + 1) * 512, (x1 - x0 + 1) * 512), np.nan, 'f4')
    def t(q):
        x, y = q; f = D / f'{z}_{x}_{y}.webp'
        if not f.exists() or not f.stat().st_size: subprocess.run(['curl', '-sfL', '-m', '40', '--retry', '2', '-o', str(f), f'https://tiles.mapterhorn.com/{z}/{x}/{y}.webp'])
        if not f.exists(): return 0
        p = np.asarray(Image.open(f).convert('RGB')).astype('f4'); M[(y - y0) * 512:(y - y0 + 1) * 512, (x - x0) * 512:(x - x0 + 1) * 512] = p[..., 0] * 256 + p[..., 1] + p[..., 2] / 256 - 32768; return 1
    with ThreadPoolExecutor(8) as E: n = sum(E.map(t, [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]))
    print(f'priblíženie {z}: dlaždíc {n} z {(x1 - x0 + 1) * (y1 - y0 + 1)}', flush=True); return M, x0, y0
def vzorka(Q, u, v):
    M, x0, y0 = Q; u, v = u - x0 * 512, v - y0 * 512; a, b = np.floor(u).astype(int), np.floor(v).astype(int); fa, fb = u - a, v - b; ok = (a >= 0) & (b >= 0) & (a < M.shape[1] - 1) & (b < M.shape[0] - 1); a, b = np.where(ok, a, 0), np.where(ok, b, 0)
    return np.where(ok, (M[b, a] * (1 - fa) + M[b, a + 1] * fa) * (1 - fb) + (M[b + 1, a] * (1 - fa) + M[b + 1, a + 1] * fa) * fb, np.nan)
t = np.linspace(-1, 1, 401); U = np.sign(t) * (7000 * abs(t) + 29000 * t * t); krok = np.diff(U)
ZN = []  # o koľko metrov by sa bod znížil, výška, miesto, vzdialenosť od hráča v km
def zmenene(lon, lat, Q10, Q12):
    mx = 40075016.7 * math.cos(math.radians(lat)); X, Y = np.meshgrid(U / mx, U / mx)
    f = lambda Q, z: vzorka(Q, (tx(lon, z) + X * 2 ** z) * 512 - .5, (ty(lat, z) + Y * 2 ** z) * 512 - .5); h = f(Q10, 10)
    if Q12 is not None: n = (abs(U)[None] < 8800) & (abs(U)[:, None] < 8800); q = f(Q12, 12); h = np.where(n & ~np.isnan(q), q, h)
    m = np.maximum.reduce([h[1:-1, :-2], h[1:-1, 2:], h[:-2, 1:-1], h[2:, 1:-1]]); c = np.minimum(krok[1:][None], krok[1:][:, None]); r = h[1:-1, 1:-1] - m; lim = np.maximum(120, c * 1.6)
    for j, i in np.argwhere(r > lim):
        s = (h[j + 1, i] + h[j + 1, i + 2] + h[j, i + 1] + h[j + 2, i + 1]) / 4; ZN.append((float(h[j + 1, i + 1] - s), float(h[j + 1, i + 1]), lat - (U[j + 1]) / 111320, lon + U[i + 1] / (111320 * math.cos(math.radians(lat))), math.hypot(U[i + 1], U[j + 1]) / 1000))
    return int((r > lim).sum()), float(np.nanmax(r / lim))
def prejdi(n, box, Q10, Q12):
    z = 0; naj = 0; k = 0; la = box[1]
    while la <= box[3]:
        lo = box[0]
        while lo <= box[2]: a, b = zmenene(lo, la, Q10, Q12); z += a; naj = max(naj, b); k += 1; lo += KROK / (111320 * math.cos(math.radians(la)))
        la += KROK / 111320
    print('ok   ' if not z else 'ZLE  ', n, f'miest {k}, zmenených bodov {z}, najviac {naj * 100:.0f} % hranice', flush=True); return z
Q = nacitaj(10, (16.8, 47.7, 22.6, 49.65)); zle = prejdi('celé Slovensko z diaľky', (17, 47.85, 22.4, 49.5), Q, None)
KROK = 1500; zle += prejdi('Vysoké Tatry a Roháče zblízka', (19.9, 49.14, 20.25, 49.22), Q, nacitaj(12, (19.75, 49.05, 20.4, 49.31))); zle += prejdi('Choč a Malá Fatra zblízka', (19.0, 49.12, 19.4, 49.2), Q, nacitaj(12, (18.85, 49.02, 19.55, 49.3)))
for m, v, a, o, d in sorted(ZN, reverse=True)[:15]: print(f'   zníži o {m:.0f} m: výška {v:.0f} m, {a:.4f},{o:.4f}, z diaľky {d:.1f} km')
print('Všetko sedí' if not zle else 'Nesedí'); sys.exit(1 if zle else 0)
