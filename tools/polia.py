#!/usr/bin/env python3
"""Mapa skutočných polí a stromov pre celé Slovensko (assets/polia).

Mapa OpenStreetMap má miestami ako „ornú pôdu“ obkreslenú celú dolinu aj s lúkami a brehmi. Hra preto kreslí pole
len tam, kde ho potvrdzuje satelitná mapa porastu ESA WorldCover 2021 (10 m, CC BY 4.0).
Stromy z nej dopĺňajú remízky, brehové porasty a pásy pri trati, ktoré v mape OSM chýbajú.
Výstup: PNG 1024 × 1024 v mriežke webových dlaždíc, biela = pole, zelená = stromy.
  (po zmene zvýšiť VER v src/polia.js)
  assets/polia/11/x_y.png  okolie tratí (bod asi 12 m),  assets/polia/8/x_y.png  prehľad do diaľky (asi 100 m)

Použitie: python3 tools/polia.py <priečinok s ESA_WorldCover_10m_2021_v200_*_Map.tif>
Potrebuje: pip install rasterio opencv-python-headless numpy pillow
"""
import glob, json, math, os, shutil, sys
import cv2, numpy as np, rasterio
from PIL import Image
from rasterio.enums import Resampling
from rasterio.transform import Affine
from rasterio.vrt import WarpedVRT

KOREN = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CIEL = os.path.join(KOREN, 'assets', 'polia')
Z, N, R = 11, 1024, 20037508.342789244
NAJMENSIE, DIERA = 3.0, 0.6  # ha: menšie pole je omyl satelitu, menšia diera v poli tiež
# miesta overené podľa fotografií, kde pole nie je: [západ, juh, východ, sever]
TRAVA = [[19.4395, 49.0945, 19.4530, 49.1012]]  # Bešeňová: medzi kúpaliskom, elektrárňou a nádržou

tx = lambda lon, z=Z: (lon + 180) / 360 * 2 ** z
ty = lambda lat, z=Z: (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * 2 ** z


def max_druh(d, n):
    p, s = (cv2.resize((d == k).astype('uint8') * 255, (n, n), interpolation=cv2.INTER_AREA) for k in (1, 2))
    return np.where(s > 127, 2, np.where(p > 127, 1, 0)).astype('uint8')


def main(zdroj):
    if not glob.glob(os.path.join(zdroj, '*_Map.tif')):
        sys.exit('V priečinku nie sú súbory *_Map.tif')
    X0, X1, Y0, Y1 = int(tx(16.75)), int(tx(22.65)), int(ty(49.72)), int(ty(47.68))
    W, H, px = (X1 - X0 + 1) * N, (Y1 - Y0 + 1) * N, 2 * R / 2 ** Z / N
    pole = np.zeros((H, W), 'uint8'); strom = np.zeros((H, W), 'uint8')
    for f in sorted(glob.glob(os.path.join(zdroj, '*_Map.tif'))):
        with rasterio.open(f) as s:
            k = lambda v: [int(round(v[0])), int(round(v[1]))]
            b = s.bounds
            c = k([(tx(b.left) - X0) * N, (tx(b.right) - X0) * N]); r = k([(ty(b.top) - Y0) * N, (ty(b.bottom) - Y0) * N])
            c = [max(0, c[0]), min(W, c[1])]; r = [max(0, r[0]), min(H, r[1])]
            if c[0] >= c[1] or r[0] >= r[1]:
                continue
            with WarpedVRT(s, crs='EPSG:3857', resampling=Resampling.mode, width=W, height=H,
                           transform=Affine(px, 0, -R + X0 * N * px, 0, -px, R - Y0 * N * px)) as v:
                for a in range(r[0], r[1], 2048):
                    e = min(r[1], a + 2048)
                    d = v.read(1, window=((a, e), (c[0], c[1])))
                    pole[a:e, c[0]:c[1]][d == 40] = 255
                    strom[a:e, c[0]:c[1]][d == 10] = 255
        print(os.path.basename(f), flush=True)
    for w, s, e, n in TRAVA:
        pole[int((ty(n) - Y0) * N):int((ty(s) - Y0) * N), int((tx(w) - X0) * N):int((tx(e) - X0) * N)] = 0
    # úzke pásy a fliačiky preč, okraje uhladiť
    pole = cv2.morphologyEx(pole, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
    pole = cv2.medianBlur(pole, 5)
    ha = (px * math.cos(math.radians(48.7))) ** 2 / 10000
    for a in range(0, H, 4096):  # osamelé body stromov preč
        q = strom[a:a + 4096]; n, L, st, _ = cv2.connectedComponentsWithStats(q, connectivity=8); male = st[:, cv2.CC_STAT_AREA] < 4; male[0] = False; q[male[L]] = 0
    for ciel, hr in ((0, NAJMENSIE), (255, DIERA)):
        for a in range(0, H, 4096):  # po pásoch kvôli pamäti, s presahom
            p0, p1 = max(0, a - 256), min(H, a + 4096 + 256); q = pole[p0:p1]
            n, L, st, _ = cv2.connectedComponentsWithStats(q if ciel == 0 else 255 - q, connectivity=4)
            male = st[:, cv2.CC_STAT_AREA] < hr / ha
            male &= (st[:, cv2.CC_STAT_TOP] > 0) & (st[:, cv2.CC_STAT_TOP] + st[:, cv2.CC_STAT_HEIGHT] < p1 - p0); male[0] = False
            q[male[L]] = ciel
    pole[strom > 0] = 0
    druh = (pole > 0).astype('uint8') + (strom > 0).astype('uint8') * 2; del strom
    shutil.rmtree(CIEL, ignore_errors=True)
    for z in (Z, 8):
        os.makedirs(os.path.join(CIEL, str(z)))
    siet = json.load(open(os.path.join(KOREN, 'assets', 'siet', 'index.json')))
    bod = {(int(tx(c[1] / 1e7 + dx)), int(ty(c[2] / 1e7 + dy))) for c in siet['c'] for dx in (-.2, -.1, 0, .1, .2) for dy in (-.13, -.065, 0, .065, .13)}
    n = b = 0
    def uloz(z, x, y, d):
        nonlocal n, b
        f = os.path.join(CIEL, str(z), f'{x}_{y}.png'); im = Image.fromarray(d); im.putpalette([0, 0, 0, 255, 255, 255, 0, 255, 0, 0, 0, 0]); im.save(f, bits=2, compress_level=9); n += 1; b += os.path.getsize(f)
    for x, y in sorted(bod):
        if X0 <= x <= X1 and Y0 <= y <= Y1:
            uloz(Z, x, y, druh[(y - Y0) * N:(y - Y0 + 1) * N, (x - X0) * N:(x - X0 + 1) * N])
    for x in range(X0 >> 3, (X1 >> 3) + 1):
        for y in range(Y0 >> 3, (Y1 >> 3) + 1):
            o = np.zeros((N, N), 'uint8'); n8 = N >> 3
            for i in range(8):
                for j in range(8):
                    a, c = (x << 3) + i - X0, (y << 3) + j - Y0
                    if 0 <= a <= X1 - X0 and 0 <= c <= Y1 - Y0:
                        o[j * n8:(j + 1) * n8, i * n8:(i + 1) * n8] = max_druh(druh[c * N:(c + 1) * N, a * N:(a + 1) * N], n8)
            uloz(8, x, y, o)
    print(n, 'súborov', round(b / 1e6, 2), 'MB, polia', round((pole > 0).mean() * 100, 1), '%')


main(sys.argv[1])
