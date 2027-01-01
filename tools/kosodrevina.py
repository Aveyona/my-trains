#!/usr/bin/env python3
"""My Trains: kde na vysokých kopcoch rastie kosodrevina, kde les a kde je holo (assets/kosodrevina).

Spája tri zdroje: výšku porastu (High Resolution Canopy Height Maps v2, © Meta a World Resources Institute, CC BY 4.0), druh porastu
(ESA WorldCover 2021, CC BY 4.0) a výšku terénu (Mapterhorn). Porast, ktorý satelit vidí ako stromy alebo kríky, ale je nižší než 5 m, je nad hranicou lesa kosodrevina.
Výstup: PNG 1024 × 1024 v dlaždiciach 10 (bod asi 25 m), hodnota × 60: 0 = bez údaja (pod 1 250 m), 1 = kosodrevina, 2 = les, 3 = holo (tráva, skala), 4 = kosodrevina s riedkymi smrekmi.
Použitie: python3 tools/kosodrevina.py [x_y …]   (po zmene zvýšiť VER v src/kosodrevina.js). Treba numpy, opencv a rasterio; pamäť sťahovania /tmp/kosodrevina
"""
import io, math, os, sys, urllib.request
os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR', GDAL_HTTP_MERGE_CONSECUTIVE_RANGES='YES', GDAL_HTTP_MAX_RETRY='5', GDAL_HTTP_RETRY_DELAY='2')
import cv2, numpy as np, rasterio
from rasterio.enums import Resampling
from rasterio.transform import from_bounds
from rasterio.vrt import WarpedVRT
CIEL = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets', 'kosodrevina'); PAM = '/tmp/kosodrevina'; Z, N = 10, 1024; O = 20037508.342789244; T = 2 * O / 2 ** Z
CHM = '/vsicurl/https://dataforgood-fb-data.s3.amazonaws.com/forests/v2/global/dinov3_global_chm_v2_ml3/chm/%s.tif'; WC = '/vsicurl/https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/ESA_WorldCover_10m_2021_v200_N48E0%02d_Map.tif'
OD, KOSO, KOSO_TATRY = 1250, 1330, 1420  # m n. m.: odkiaľ mapa platí a odkiaľ je nízky porast kosodrevina; v Tatrách nižšie dorastá mladý les po víchrici
qk = lambda x, y, z=Z: ''.join(str(((x >> i) & 1) | (((y >> i) & 1) << 1)) for i in range(z - 1, -1, -1))
def teren(x, y):
    f = f'{PAM}/t{x}_{y}.npy'
    if os.path.exists(f): return np.load(f)
    o = np.zeros((1024, 1024), np.float32)
    for i in range(2):
        for j in range(2):
            q = urllib.request.Request(f'https://tiles.mapterhorn.com/{Z + 1}/{2 * x + i}/{2 * y + j}.webp', headers={'User-Agent': 'Mozilla/5.0'}); a = cv2.imdecode(np.frombuffer(urllib.request.urlopen(q, timeout=60).read(), np.uint8), cv2.IMREAD_COLOR).astype(np.float32)
            o[j * 512:j * 512 + 512, i * 512:i * 512 + 512] = a[..., 2] * 256 + a[..., 1] + a[..., 0] / 256 - 32768
    os.makedirs(PAM, exist_ok=True); np.save(f, o); return o
def dlazdica(x, y):
    h = teren(x, y)
    if (h > OD).sum() < 30: return None
    with rasterio.open(CHM % qk(x, y)) as m: a = m.read(1, out_shape=(8192, 8192), resampling=Resampling.nearest)
    bl = lambda b: b.reshape(N, 8, N, 8).mean((1, 3)); strom, nizko = bl((a >= 5) & (a < 60)), bl((a >= 1) & (a < 5))
    b = (x * T - O, O - (y + 1) * T, (x + 1) * T - O, O - y * T); w = np.zeros((2 * N, 2 * N), np.uint8)
    for lo in (15, 18, 21):
        lo0, lo1 = b[0] / O * 180, b[2] / O * 180
        if lo1 < lo or lo0 > lo + 3: continue
        with rasterio.open(WC % lo) as s, WarpedVRT(s, crs='EPSG:3857', transform=from_bounds(*b, 2 * N, 2 * N), width=2 * N, height=2 * N, resampling=Resampling.nearest) as v: q = v.read(1); w = np.where(q > 0, q, w)
    dr = ((w == 10) | (w == 20)).reshape(N, 2, N, 2).mean((1, 3)); g = lambda q: cv2.GaussianBlur(q.astype(np.float32), (0, 0), 0.8); strom, nizko, dr = g(strom), g(nizko), g(dr)
    lon = (np.arange(N) + .5) / N * 360 / 2 ** Z + x * 360 / 2 ** Z - 180; hr = np.where(lon > 19.55, KOSO_TATRY, KOSO)[None, :]
    nz = (dr >= .5) | (nizko >= .55); o = np.full((N, N), 3, np.uint8); o[nz & (strom < .12)] = 1; o[nz & (strom >= .12)] = 4; o[strom >= .4] = 2
    o[((o == 1) | (o == 4)) & (h < hr)] = 2; o[h < OD] = 0
    return o, h
if __name__ == '__main__':
    os.makedirs(CIEL, exist_ok=True); L = [tuple(map(int, s.split('_'))) for s in sys.argv[1:]] or [(x, y) for x in range(int((16.8 + 180) / 360 * 1024), int((22.6 + 180) / 360 * 1024) + 1) for y in range(348, 356)]
    for x, y in L:
        try: r = dlazdica(x, y)
        except Exception as e: print(x, y, 'CHYBA', str(e)[:160], flush=True); continue
        if r is None: continue
        o, h = r; cv2.imwrite(f'{CIEL}/{x}_{y}.png', o * 60, [cv2.IMWRITE_PNG_COMPRESSION, 9]); print(x, y, int(h.max()), 'm', {k: int((o == k).sum() * .0612 * 1) for k in range(1, 5)}, 'ha', os.path.getsize(f'{CIEL}/{x}_{y}.png') // 1024, 'kB', flush=True)
