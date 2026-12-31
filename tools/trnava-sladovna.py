#!/usr/bin/env python3
"""Trnava: sladovňa pri východnom zhlaví stanice. Údaje pre src/modely/stavby/trnava-sladovna.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR (© GKÚ Bratislava, NLC, CC BY 4.0). Obrysy domov: © prispievatelia OpenStreetMap (ODbL).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py; python3 tools/kostoly/okno.py slad 48.3702 17.5950 330 260
  2. python3 tools/trnava-sladovna.py snimka             letecká snímka do /tmp/kostoly/slad-celok.jpg
  3. python3 tools/trnava-sladovna.py pohlad /tmp/x      otočené výšky a snímka každého bloku s mriežkou po 10 m
  4. python3 tools/trnava-sladovna.py                    zapíše src/modely/stavby/udaje-trnava-sladovna.js
Blok má vlastný stred a otočenie: u pozdĺž dlhšej strany, v kolmo doprava (na juh). Kváder: [u0, u1, v0, v1, strecha v dm nad zemou, farba]."""
import gzip, json, math, os, sys, urllib.request, glob
import numpy as np, cv2
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU); import letecke
W = os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/'; LA0, LO0, RX, RY = 48.3702, 17.5950, 330, 260
KX, KZ = 111320 * math.cos(math.radians(LA0)), 111200.0
T = letecke.tr(); CX, CY = map(int, T.transform(LO0, LA0))
# [meno, stred lon, lat, otočenie v stupňoch, rozsah u0, u1, v0, v1]
BLOKY = [['Sladovňa Trnava', 17.5950, 48.3702, -46, -75, 90, -75, 65], ['Sladovňa Trnava, obilné silo', 17.5958, 48.3697, -25, -60, 60, -45, 50]]


def snimka():
    x, y = CX, CY; E = {(k, m): v for k, m, v in json.load(open(W + 'tfw.json'))}; Z = json.load(open(W + 'zip.json')); M = np.zeros((8 * RY, 8 * RX, 3), np.uint8)
    for k in Z:
        for l in Z[k]:
            v = E.get((k, l[0][:-4])) if l[0].endswith('.tif') else None
            if not v or v[4] > x + RX or v[4] + 2500 < x - RX or v[5] < y - RY or v[5] - 2000 > y + RY: continue
            im = cv2.imdecode(np.frombuffer(letecke.clen(k, l), np.uint8), 1); s = v[0]; ox = round((v[4] - s / 2 - (x - RX)) / s); oy = round(((y + RY) - (v[5] - v[3] / 2)) / s); h, w = im.shape[:2]
            a, b, c, d = max(0, ox), min(M.shape[1], ox + w), max(0, oy), min(M.shape[0], oy + h); P = im[c - oy:d - oy, a - ox:b - ox]; m = P.any(2); M[c:d, a:b][m] = P[m]
    cv2.imwrite(W + 'slad-celok.jpg', M, [1, 92]); print('snímka pokrýva', M.any(2).mean(), M.shape)


def os_(B): a = math.radians(B[3]); return math.cos(a), math.sin(a)


def rez(s, B, k=1, i=1):
    """výrez rastra v osiach bloku, k bodov na meter"""
    C, S = os_(B); u, v = np.meshgrid(B[4] + (np.arange((B[5] - B[4]) * k) + .5) / k, B[6] + (np.arange((B[7] - B[6]) * k) + .5) / k); x, z = u * C - v * S, u * S + v * C
    X, Y = T.transform((B[1] + x / KX).ravel(), (B[2] - z / KZ).ravel()); m = s.shape[1] / (2 * RX)
    return cv2.remap(s, ((np.array(X).reshape(u.shape) - CX + RX) * m - .5).astype(np.float32), ((CY + RY - np.array(Y).reshape(u.shape)) * m - .5).astype(np.float32), i)


def uv(B, lo, la): C, S = os_(B); x, z = (lo - B[1]) * KX, (B[2] - la) * KZ; return x * C + z * S, -x * S + z * C


def kolaje(B):
    o = []
    for F in glob.glob(TU + '/../assets/siet/*.json'):
        for n, e in enumerate(json.load(open(F)).get('e', [])):
            p = e['p']; x, y = p[0], p[1]
            if abs(x / 1e7 - LO0) > .03 or abs(y / 1e7 - LA0) > .02: continue
            P = [(x, y)]
            for i in range(2, len(p), 2): x += p[i]; y += p[i + 1]; P.append((x, y))
            o.append([os.path.basename(F) + ':' + str(n), [uv(B, a / 1e7, b / 1e7) for a, b in P]])
    return o


# kvádre stavieb [skratka, u0, u1, v0, v1]; výšku a farbu strechy doplní meranie. šieste číslo = výška strechy v m n. m. zadaná ručne, kde laser zachytil paru alebo susednú vežu
STAVBY = [
    [['sever', -25.3, 28.5, -67.5, -43.5], ['sever', 28.5, 39, -55.5, -46.5], ['rez', -39.3, -24.6, -69, -40.6], ['zapad', -39.8, -30.2, -38.3, 9.3], ['hala', -30.2, 36.5, -31, 13.5], ['vychod', 34.4, 42.3, -22, 13.3], ['nadst', 34.8, 40.6, -20, -14, 164.3], ['varna', 9.4, 41.5, 13.3, 28.5], ['varna', 25, 41, 28.5, 36.5, 166.2], ['schody', 29, 37.6, 28.5, 36.6], ['sladovna', -41.2, -4.2, 11.4, 28.3], ['veza', -4.2, 9.4, 7, 28.3],
     ['rad', 52.7, 67.5, -35, 44], ['rad', 49, 67, 44, 66], ['radz', 53.2, 58.2, -34, -21], ['radz', 53.2, 58.2, -14, 2.5], ['radz', 53.2, 58, 10.7, 27.8], ['radv', 65.5, 72, 7, 33.5], ['radS', 54.6, 68.4, -45.2, -34.7], ['radV', 68.4, 77.4, -45, -30], ['radJ', 54.8, 65.7, 44, 62.5]],
    [['prejazd', -20.6, -5.2, -27.2, -14], ['kridlo', -20.6, 0, -14, 2.6], ['nadst', -17.4, -0.4, -13, -2.6], ['hala', 0, 46, -15.2, 1.2], ['striedka', -29, -20.6, -26.5, 1.6], ['rampa', -23.5, -2, 2.6, 9.2]]]
NM = [146.6, 147.9]


def budovy():
    """obrysy domov z mapy (tiles.openfreemap.org)"""
    import mapbox_vector_tile as mvt
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; o = []; X = int((LO0 + 180) / 360 * N); Y = int((1 - math.asinh(math.tan(math.radians(LA0))) / math.pi) / 2 * N)
    for x in (X - 1, X, X + 1):
        for y in (Y - 1, Y, Y + 1):
            d = g(U.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d).get('building')
            for f in d['features'] if d else []:
                Q = f['geometry']['coordinates']; e = d['extent']
                for P in [Q] if f['geometry']['type'] == 'Polygon' else Q: o.append([((x + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))) for p in P[0]])
    return o


def skryte(B, Q, BU):
    """body v domoch z mapy, ktoré model nahrádza"""
    M = np.zeros((B[7] - B[6], B[5] - B[4]), np.uint8); o = []
    for q in Q: M[int(q[3] - B[6]):int(q[4] - B[6]), int(q[1] - B[4]):int(q[2] - B[4])] = 1
    for P in BU:
        R = (np.array([uv(B, *p) for p in P]) - (B[4], B[6])).round().astype(np.int32); m = np.zeros(M.shape, np.uint8); cv2.fillPoly(m, [R], 1); n = int(m.sum()); c = int((m & M).sum())
        if n > 5 and c > .2 * n: y, x = np.unravel_index(cv2.distanceTransform(m, cv2.DIST_L2, 3).argmax(), m.shape); o.append([int(x + B[4]), int(y + B[6])]); print('  skrytý dom', o[-1], n, round(c / n, 2))
        elif n > 5: print('  ostáva dom', *(R.mean(0) + (B[4], B[6])).round(), n)
    return o


def main():
    BU = budovy()
    V = np.nan_to_num(np.load(W + 'slad.npy'), nan=149).astype(np.float32); J = cv2.GaussianBlur(cv2.imread(W + 'slad-celok.jpg'), (5, 5), 0); O = []
    for B, Q, nm in zip(BLOKY, STAVBY, NM):
        H = rez(V, B); F = rez(J, B); o = []
        for n, a, b, c, d, *vy in Q:
            y = lambda t, k: slice(int(max(0, t[0] + k - B[6])), int(t[1] - k - B[6]) + 1); x = lambda t, k: slice(int(max(0, t[0] + k - B[4])), int(t[1] - k - B[4]) + 1)
            h = vy[0] if vy else float(np.median(H[y((c, d), 1.5), x((a, b), 1.5)])); q = np.median(F[y((c - 3, d - 3), 1.5), x((a - 3, b - 3), 1.5)].reshape(-1, 3), 0)[::-1]
            f = '%02x%02x%02x' % tuple(int(min(235, max(40, v * g))) for v, g in zip(q, (1.17, 1.02, 1.05))); o.append([n, a, b, c, d, round((h - nm) * 10), f]); print(n, round(h - nm, 1), f)
        O.append({'n': B[0], 'lo': B[1], 'la': B[2], 'st': B[3], 'nm': nm, 'k': o, 's': skryte(B, Q, BU)})
    F = TU + '/../src/modely/stavby/udaje-trnava-sladovna.js'; open(F, 'w').write('// Vytvára tools/trnava-sladovna.py z laserového merania (© ÚGKK SR, CC BY 4.0) a leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0): stred a otočenie bloku, nm = zem, k = kvádre [čo, u0, u1, v0, v1, strecha v dm nad nm, farba]. Neupravovať ručne.\nexport const O = %s;\n' % json.dumps(O, separators=(',', ':'), ensure_ascii=False)); print(os.path.getsize(F), 'B')


def pohlad(kam):
    V = np.nan_to_num(np.load(W + 'slad.npy'), nan=149).astype(np.float32); J = cv2.imread(W + 'slad-celok.jpg'); k = 9
    for n, B in enumerate(BLOKY):
        H = rez(V, B, k) - 149; I = [cv2.applyColorMap((np.clip(H / 38, 0, 1) * 255).astype(np.uint8), cv2.COLORMAP_TURBO), rez(J, B, k)]; K = kolaje(B)
        for j, v in enumerate(I):
            for g in range(math.ceil(B[4] / 10) * 10, B[5], 10): cv2.line(v, ((g - B[4]) * k, 0), ((g - B[4]) * k, v.shape[0]), (255, 255, 255) if g % 50 == 0 else (110, 110, 110), 2 if g == 0 else 1); cv2.putText(v, str(g), ((g - B[4]) * k + 2, 12), 0, .4, (255, 255, 255))
            for g in range(math.ceil(B[6] / 10) * 10, B[7], 10): cv2.line(v, (0, (g - B[6]) * k), (v.shape[1], (g - B[6]) * k), (255, 255, 255) if g % 50 == 0 else (110, 110, 110), 2 if g == 0 else 1); cv2.putText(v, str(g), (2, (g - B[6]) * k - 2), 0, .4, (255, 255, 255))
            for _, P in K: cv2.polylines(v, [((np.array(P) - (B[4], B[6])) * k).round().astype(np.int32)], False, (0, 0, 255), 2)
            for q in STAVBY[n]: cv2.rectangle(v, *[(int((q[i] - B[4]) * k), int((q[j] - B[6]) * k)) for i, j in ((1, 3), (2, 4))], (255, 0, 255), 2)
            cv2.imwrite(kam + str(n) + 'vs'[j] + '.png', v)


if __name__ == '__main__':
    if sys.argv[1:2] == ['snimka']: snimka()
    elif sys.argv[1:2] == ['pohlad']: pohlad(sys.argv[2])
    else: main()
