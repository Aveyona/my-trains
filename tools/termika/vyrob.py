"""Vlastnosti mapy pre počasie My Planes pre celé Slovensko (assets/termika/). Použitie: python3 tools/termika/vyrob.py [oblasť z,j,v,s] [priečinok na stiahnuté dlaždice]
Podklady: výšky tiles.mapterhorn.com (ako terén v hre), povrch z OpenStreetMap cez vektorové dlaždice tiles.openfreemap.org (tie isté číta hra). Treba numpy a Pillow.
Dlaždica x-y.bin (gzip): vrstvy za sebou, každá W × H bajtov, riadky od SEVERU na juh. Vrstvy a druhy povrchu sú v index.json a musia sedieť so src/planes/mapa-vlastnosti.js:
  povrch  číslo druhu                      ohrev  0–200, 100 = lúka (v % bežného prehriatia)
  spust   0–255, ako ochotne sa tu odtrhne stúpavý prúd (hrana lesa a poľa, hrebeň a kopček, skala, okraj mesta)
  dolina  0–255, hĺbka pod okolím do 2 km (255 = 400 m), kde sa drží studený vzduch a hmla
Ktorý svah práve hreje slnko, ráta hra sama z terénu. Hodnoty sú zaokrúhlené (ohrev na 5, spust a dolina na 8), aby sa dlaždice dobre zbalili."""
import gzip, json, math, os, subprocess, sys, concurrent.futures as cf
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/vietor')
import mvt, teren
KOREN = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); VON = KOREN + '/assets/termika'
OKNO, DL, BODOV = (16.5, 47.5, 23.0, 49.75), (.5, .25), (160, 120)  # okno a delenie ako assets/vietor, oblasť sr
POVRCHY = [('voda', 'Voda', 0), ('les', 'Les', 55), ('luka', 'Lúka a pasienok', 100), ('pole', 'Pole', 120), ('mesto', 'Zástavba', 140), ('skala', 'Skala a holina', 150), ('mokrad', 'Mokraď', 35), ('lad', 'Sneh a ľad', 10), ('krovie', 'Krovie a kosodrevina', 75)]
VRSTVY = ['povrch', 'ohrev', 'spust', 'dolina']; Z, PX = 11, 128
# poradie = prednosť, neskorší druh prekryje skorší
TRIEDA = {'landcover': {'farmland': 3, 'grass': 2, 'wood': 1, 'wetland': 6, 'rock': 5, 'sand': 5, 'ice': 7}, 'landuse': {k: 4 for k in ('residential', 'industrial', 'commercial', 'retail', 'railway', 'quarry')}, 'water': None}
PODTRIEDA = {'scrub': 8, 'heath': 8, 'bare_rock': 5, 'scree': 5, 'quarry': 5}; PREDNOST = [3, 2, 8, 1, 6, 5, 7, 4, 0]

def povrch(okno, T):
    """druh povrchu v obraze Mercatora: (obraz, x0, y0) v bodoch, PX bodov na dlaždicu priblíženia Z"""
    N = 2 ** Z; tx = lambda lo: (lo + 180) / 360 * N; ty = lambda la: (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N
    x0, x1, y0, y1 = int(tx(okno[0])), int(tx(okno[2])), int(ty(okno[3])), int(ty(okno[1]))
    vzor = json.loads(subprocess.run(['curl', '-sSf', '-m', '40', 'https://tiles.openfreemap.org/planet'], check=True, capture_output=True).stdout)['tiles'][0]
    def daj(q):
        p = f'{T}/p{Z}_{q[0]}_{q[1]}.pbf'
        if not os.path.exists(p): subprocess.run(['curl', '-sSf', '--retry', '3', '-m', '60', '-o', p + '.cast', vzor.format(z=Z, x=q[0], y=q[1])], check=True); os.replace(p + '.cast', p)
        b = open(p, 'rb').read(); b = gzip.decompress(b) if b[:2] == b'\x1f\x8b' else b; M = {}
        for meno, rozsah, prvky in mvt.vrstvy(b):
            if meno not in TRIEDA: continue
            for druh, tagy, kruhy in prvky:
                c = 0 if meno == 'water' else PODTRIEDA.get(tagy.get('subclass'), TRIEDA[meno].get(tagy.get('class')))
                if druh != 3 or c is None or not kruhy: continue
                m = M.get(c) or M.setdefault(c, Image.new('L', (PX, PX), 0)); d = ImageDraw.Draw(m); k = PX / rozsah
                for r in kruhy:  # vonkajší obrys ide v smere hodín (kladná plocha), diera opačne
                    if len(r) < 3: continue
                    a = sum(r[i][0] * r[(i + 1) % len(r)][1] - r[(i + 1) % len(r)][0] * r[i][1] for i in range(len(r)))
                    d.polygon([(x * k, y * k) for x, y in r], fill=255 if a > 0 else 0)
        o = np.full((PX, PX), 2, np.uint8)
        for c in PREDNOST:
            if c in M: o[np.asarray(M[c]) > 127] = c
        return q, o
    L = [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]; O = np.zeros(((y1 - y0 + 1) * PX, (x1 - x0 + 1) * PX), np.uint8)
    with cf.ThreadPoolExecutor(8) as e:
        for (x, y), o in e.map(daj, L): O[(y - y0) * PX:][:PX, (x - x0) * PX:][:, :PX] = o
    return O, x0 * PX, y0 * PX, tx, ty

def okolie(a, n):
    """priemer v štvorci (2n+1)², okraje sa opakujú"""
    p = np.pad(a.astype(np.float64), n, mode='edge'); c = np.cumsum(np.cumsum(p, 0), 1); c = np.pad(c, ((1, 0), (1, 0))); k = 2 * n + 1
    return ((c[k:, k:] - c[:-k, k:] - c[k:, :-k] + c[:-k, :-k]) / (k * k)).astype(np.float32)

def main():
    okno = tuple(float(x) for x in sys.argv[1].split(',')) if len(sys.argv) > 1 and sys.argv[1] else OKNO; T = sys.argv[2] if len(sys.argv) > 2 else '/tmp/termika-dlazdice'; os.makedirs(T, exist_ok=True); os.makedirs(VON, exist_ok=True); teren.T = T
    kx, ky = BODOV[0] / DL[0], BODOV[1] / DL[1]; okr = .06; s = (okno[0] - okr, okno[1] - okr, okno[2] + okr, okno[3] + okr)
    h = teren.vysky(s, 10 if (okno[2] - okno[0]) < 2 else 9, kx, ky); H, W = h.shape; la0 = (s[1] + s[3]) / 2; dx = 111320 * math.cos(math.radians(la0)) / kx; dy = 111200 / ky
    O, X0, Y0, tx, ty = povrch(s, T); lo = s[0] + (np.arange(W) + .5) / kx; la = s[3] - (np.arange(H) + .5) / ky
    ix = np.clip((tx(lo) * PX - X0).astype(int), 0, O.shape[1] - 1); iy = np.clip((np.array([ty(q) for q in la]) * PX - Y0).astype(int), 0, O.shape[0] - 1); P = O[iy][:, ix]
    teplo = np.array([p[2] for p in POVRCHY], np.float32); ohrev = okolie(teplo[O], 1)[iy][:, ix]  # priemer 3 × 3 bodov povrchu, mriežka je redšia
    gx = np.gradient(h, dx, axis=1); gy = -np.gradient(h, dy, axis=0)  # riadky idú na juh
    kop = np.clip((h - okolie(h, 3)) / 60, 0, 1)  # kopček a hrebeň nad okolím do 700 m
    hrana = np.clip(np.hypot(np.gradient(ohrev, axis=1), np.gradient(ohrev, axis=0)) / 22, 0, 1)  # rozhranie teplého a chladného povrchu
    zlom = np.clip(np.hypot(gx, gy) / .35, 0, 1) * np.clip((h - okolie(h, 2)) / 25 + .3, 0, 1)  # horná hrana svahu
    spust = np.clip(.18 + .5 * kop + .42 * hrana + .3 * zlom + .25 * (P == 5), 0, 1) * (P != 0) * np.clip(ohrev / 60, 0, 1)
    dol = np.clip((okolie(h, 9) - h) / 400, 0, 1)
    vr = [P, np.rint(np.clip(ohrev, 0, 200) / 5) * 5, np.clip(np.rint(spust * 255 / 8) * 8, 0, 255), np.clip(np.rint(dol * 255 / 8) * 8, 0, 255)]; vr = [np.rint(v).astype(np.uint8) for v in vr]
    n = 0
    for j in range(round((OKNO[3] - OKNO[1]) / DL[1])):
        for i in range(round((OKNO[2] - OKNO[0]) / DL[0])):
            z, sv = OKNO[0] + i * DL[0], OKNO[3] - j * DL[1]
            if z < okno[0] - 1e-6 or z + DL[0] > okno[2] + 1e-6 or sv > okno[3] + 1e-6 or sv - DL[1] < okno[1] - 1e-6: continue
            a, b = round((z - s[0]) * kx), round((s[3] - sv) * ky); d = b''.join(v[b:b + BODOV[1], a:a + BODOV[0]].tobytes() for v in vr)
            with open(f'{VON}/{i}-{j}.bin', 'wb') as f: f.write(gzip.compress(d, 9, mtime=0))
            n += 1
    json.dump({'zdroj': 'Výšky: Mapterhorn, https://mapterhorn.com/attribution. Povrch: © prispievatelia OpenStreetMap, OpenMapTiles, OpenFreeMap', 'okno': OKNO, 'dlazdica': DL, 'bodov': BODOV, 'vrstvy': VRSTVY, 'povrchy': [{'id': a, 'n': b, 'ohrev': c} for a, b, c in POVRCHY]}, open(VON + '/index.json', 'w'), ensure_ascii=False)
    print('dlaždíc', n, 'veľkosť', sum(os.path.getsize(f'{VON}/{f}') for f in os.listdir(VON)) // 1024, 'kB', 'povrch %', {POVRCHY[c][0]: round(float((P == c).mean()) * 100, 1) for c in range(len(POVRCHY))})
if __name__ == '__main__': main()
