#!/usr/bin/env python3
"""Drevinové zloženie lesov pre celé Slovensko (assets/les).

Zdroj: Atlas krajiny SR, Slovenská agentúra životného prostredia, CC BY 4.0
  D05015_00 Drevinové zloženie lesov (93 m),  D05018_00 Lesné vegetačné stupne (186 m)
  https://geos.sazp.sk/geoserver/atlas_krajiny_sr/<vrstva>/wcs?service=WCS&version=2.0.1&request=GetCoverage&coverageId=atlas_krajiny_sr__<vrstva>&format=image/tiff
Služba nemá legendu. Význam farieb je určený podľa polohy, vegetačného stupňa a podielu drevín; menej istý je pri triedach 9, 12 a 14.
Výstup: PNG 1024 × 1024 v mriežke webových dlaždíc (priblíženie 8, bod asi 100 m), odtieň sivej = 4 × (trieda z src/les.js + 32, ak les v zdroji naozaj je).
Mimo lesa je trieda najbližšieho lesa do 2,5 km, lebo hranice lesov v OSM sú iné. Po zmene zvýšiť VER v src/les.js.

Použitie: python3 -I tools/les.py D05015_00.tif D05018_00.tif      Potrebuje: pip install rasterio opencv-python-headless numpy pillow
"""
import math, os, shutil, sys
import cv2, numpy as np, rasterio
from PIL import Image
from rasterio.enums import Resampling
from rasterio.transform import Affine
from rasterio.warp import reproject

CIEL = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets', 'les', '8')
Z, N, R, DOSAH = 8, 1024, 20037508.342789244, 2500
tx = lambda lon: (lon + 180) / 360 * 2 ** Z
ty = lambda lat: (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * 2 ** Z
X0, X1, Y0, Y1 = int(tx(16.75)), int(tx(22.65)), int(ty(49.72)), int(ty(47.68))
W, H, PX = (X1 - X0 + 1) * N, (Y1 - Y0 + 1) * N, 2 * R / 2 ** Z / N
# farba v zdroji -> trieda; 0 = rozhodne vegetačný stupeň
DREVINY = {17: 1, 14: 3, 16: 4, 15: 5, 21: 6, 22: 7, 8: 8, 10: 9, 13: 10, 11: 11, 12: 12, 9: 13}
STUPNE = {13: 0, 16: 0, 14: 0, 17: 1, 11: 1, 9: 2, 12: 2, 8: 2}  # teplý, stredný, horský


def nacitaj(f):
    with rasterio.open(f) as s:
        o = np.full((H, W), 255, 'uint8')
        reproject(s.read(1), o, src_transform=s.transform, src_crs='EPSG:5514', src_nodata=255, dst_transform=Affine(PX, 0, -R + X0 * N * PX, 0, -PX, R - Y0 * N * PX), dst_crs='EPSG:3857', dst_nodata=255, resampling=Resampling.nearest)
    return o


def najblizsie(a):
    """prázdne body (0) dostanú hodnotu najbližšieho vyplneného; vráti aj vzdialenosť v bodoch"""
    d, l = cv2.distanceTransformWithLabels((a == 0).astype('uint8'), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
    t = np.zeros(l.max() + 1, 'uint8'); m = a > 0; t[l[m]] = a[m]
    return t[l], d


def main(fd, fs):
    d, s = nacitaj(fd), nacitaj(fs)
    st = np.zeros_like(s)
    for k, v in STUPNE.items():
        st[s == k] = v + 1
    st = najblizsie(st)[0] - 1
    t = np.zeros_like(d)
    for k, v in DREVINY.items():
        t[d == k] = v
    t[(t == 1) & (s == 12)] = 2  # horská smrečina
    m = d == 19; t[m] = 14 + st[m]  # zmiešaný listnatý les
    m = d == 20; t[m] = 17 + st[m]  # zmiešaný les
    plny, vzd = najblizsie(t)
    o = np.where(t > 0, t + 32, np.where(vzd * PX * math.cos(math.radians(48.7)) < DOSAH, plny, 0)).astype('uint8')
    shutil.rmtree(os.path.dirname(CIEL), ignore_errors=True); os.makedirs(CIEL); b = 0
    for x in range(X0, X1 + 1):
        for y in range(Y0, Y1 + 1):
            q = o[(y - Y0) * N:(y - Y0 + 1) * N, (x - X0) * N:(x - X0 + 1) * N]
            if not q.any():
                continue
            im = Image.fromarray(q); im.putpalette([v for i in range(64) for v in (i * 4,) * 3]); f = os.path.join(CIEL, f'{x}_{y}.png'); im.save(f, optimize=False, compress_level=9, bits=8); b += os.path.getsize(f)
    print(round(b / 1e6, 2), 'MB;', {int(k): round(float((t == k).sum() / (t > 0).sum() * 100), 1) for k in range(1, 20)})


main(*sys.argv[1:3])
