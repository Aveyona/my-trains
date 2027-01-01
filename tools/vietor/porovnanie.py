"""Porovná vplyv terénu (teren.py) s veternou mapou Global Wind Atlas, z toho je doladená funkcia zmena() v src/vzduch.js. Použitie: python3 tools/vietor/porovnanie.py [pracovný priečinok]
Veterná mapa sa stiahne len na porovnanie a do hry ani do repozitára nejde. Treba numpy, Pillow a rasterio."""
import math, os, subprocess, sys
import numpy as np, rasterio
T = sys.argv[1] if len(sys.argv) > 1 else '/tmp/vietor-vysky'; sys.argv = [sys.argv[0], T]; import teren as t
z = lambda q: np.where(q > 0, .4 * np.tanh(q * 1.5 / .4), .35 * np.tanh(q * 2 / .35))  # rovnaké ako zmena() v src/vzduch.js
o, d, b, pr = t.OBL['sr']; kx, ky = b[0] / d[0], b[1] / d[1]; s = (o[0] - .5, o[1] - .5, o[2] + .5, o[3] + .5); h = t.vysky(s, pr, kx, ky); H, W = h.shape
P = list(t.polia(h, 111320 * math.cos(math.radians((o[1] + o[3]) / 2)) / kx, 111200 / ky)); la = s[3] - (np.arange(H) + .5) / ky; lo = s[0] + (np.arange(W) + .5) / kx
for n in (50, 100):
    f = f'{T}/gwa-{n}.tif'
    if not os.path.exists(f): subprocess.run(['curl', '-sSfL', '-m', '90', '-o', f, f'https://globalwindatlas.info/api/gis/country/SVK/wind-speed/{n}'], check=True)
    r = rasterio.open(f); a = r.read(1, masked=True).filled(np.nan).astype(float); B = r.bounds; X = ((lo - B.left) / r.res[0]).astype(int); Y = ((B.top - la) / r.res[1]).astype(int); y = (Y >= 0) & (Y < a.shape[0]); x = (X >= 0) & (X < a.shape[1]); G = np.full((H, W), np.nan); G[np.ix_(y, x)] = a[np.ix_(Y[y], X[x])]
    k = 1 if n == 50 else .5; q = sum((P[0][2][i] * k + P[1][2][i] * (1 - k)) / 2 for i in (2, 4)); m = np.isfinite(G); g, q, e = G[m], q[m], np.digitize(h[m], range(100, 2500, 100)); p = np.zeros_like(g)
    for i in np.unique(e): p[e == i] = g[e == i] / g[e == i].mean()  # pomer k priemeru miest v rovnakej nadmorskej výške
    print(f'{n} m nad zemou, priemerný vietor {g.mean():.1f} m/s, zhoda pomerov (korelácia) {np.corrcoef(z(q), p)[0, 1]:.2f}, stredná chyba pomeru {np.abs(1 + z(q) - p).mean():.2f}, bez terénu by bola {np.abs(1 - p).mean():.2f}')
    for u, v in ((-.3, -.15), (-.15, -.05), (-.05, .05), (.05, .15), (.15, .3), (.3, .5)): i = (q >= u) & (q < v); print(f'  terén {u:+.2f} až {v:+.2f}: mapa {p[i].mean():.2f}, výpočet {1 + z(q[i]).mean():.2f}, bodov {i.sum()}')
