#!/usr/bin/env python3
"""Závody pri Hornom Hričove (terminál pohonných hmôt, sklady, Prefa, čistiareň odpadových vôd, triedenie odpadu): haly ako kvádre so skutočnou výškou a farbou strechy, údaje pre src/modely/stavby/hricov-areal.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR 2018 (© GKÚ Bratislava, NLC, CC BY 4.0). Obrysy domov a koľaje: © prispievatelia OpenStreetMap (ODbL, cez OpenFreeMap).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py hricov 49.2475 18.6505 750 1000      výšky po 1 m do /tmp/kostoly/hricov.npy
  3. python3 tools/hricov-areal.py snimka                               letecká snímka zo štyroch mapových listov do /tmp/kostoly/hricov-celok.jpg (asi minúta a pol)
  4. python3 tools/hricov-areal.py                                      zapíše src/modely/stavby/udaje-hricov-areal.js
     python3 tools/hricov-areal.py nahlad /tmp/obr                      obrázok každej časti: namerané výšky a kvádre pod sebou
Každý závod má vlastné osi: u pozdĺž hál, v kolmo doprava, stred a otočenie sú v CASTI. Delenie striech na kvádre je z tools/svit-areal.py."""
import importlib.util, json, math, os, sys
import cv2, numpy as np
from concurrent.futures import ThreadPoolExecutor
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU); import letecke
q_ = importlib.util.spec_from_file_location('svit', TU + '/svit-areal.py'); Sv = importlib.util.module_from_spec(q_); q_.loader.exec_module(Sv)
W = Sv.W; LA0, LO0, RX, RY = 49.2475, 18.6505, 750, 1000; KZ = 111200.0; KX = 72693.0
T = letecke.tr(); CX, CY = map(int, T.transform(LO0, LA0))
# meno: [šírka, dĺžka stredu, otočenie osi u v stupňoch (na východ 0, doprava kladné), rozsah u, rozsah v, delenie na časti po u]
CASTI = json.load(open(TU + '/hricov-casti.json'))


def snimka():
    E = {(k, m): v for k, m, v in json.load(open(W + 'tfw.json'))}; Z = json.load(open(W + 'zip.json')); M = np.zeros((8 * RY, 8 * RX, 3), np.uint8); J = []
    for k in Z:
        for l in Z[k]:
            v = E.get((k, l[0][:-4])) if l[0].endswith('.tif') else None
            if v and not (v[4] > CX + RX or v[4] + 2500 < CX - RX or v[5] < CY - RY or v[5] - 2000 > CY + RY): J.append((k, l, v))
    with ThreadPoolExecutor(4) as p:
        for (k, l, v), d in zip(J, p.map(lambda j: letecke.clen(j[0], j[1]), J)):
            im = cv2.imdecode(np.frombuffer(d, np.uint8), 1); s = v[0]; ox = round((v[4] - s / 2 - (CX - RX)) / s); oy = round(((CY + RY) - (v[5] - v[3] / 2)) / s); h, w = im.shape[:2]
            a, b, c, e = max(0, ox), min(M.shape[1], ox + w), max(0, oy), min(M.shape[0], oy + h)
            if b <= a or e <= c: continue
            P = im[c - oy:e - oy, a - ox:b - ox]; m = P.any(2); M[c:e, a:b][m] = P[m]
    cv2.imwrite(W + 'hricov-celok.jpg', M, [1, 92]); print('snímka pokrýva', M.any(2).mean())


def nastav(c):
    Sv.CX, Sv.CY = CX, CY; Sv.LA0, Sv.LO0, Sv.RX, Sv.RY, Sv.KX, Sv.KZ = c['la'], c['lo'], RX, RY, KX, KZ; a = math.radians(c['uhol']); Sv.C, Sv.S = math.cos(a), math.sin(a); Sv.U0, Sv.U1 = c['u']; Sv.V0, Sv.V1 = c['v']


def domy_lonlat():
    """domy z OpenFreeMap ako [dĺžka, šírka]; uložia sa, aby sa nesťahovali znova"""
    F = W + 'hricov-domy.json'
    if os.path.exists(F): return json.load(open(F))
    import mapbox_vector_tile as mvt, gzip, urllib.request
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; o = []
    X = lambda lo: int((lo + 180) / 360 * N); Y = lambda la: int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N)
    for x in range(X(18.637), X(18.664) + 1):
        for y in range(Y(49.257), Y(49.237) + 1):
            d = g(U.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d).get('building')
            for f in d['features'] if d else []:
                Q = f['geometry']['coordinates']; Q = [Q] if f['geometry']['type'] == 'Polygon' else Q; e = d['extent']
                for P in Q: o.append([[(x + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))] for p in P[0]])
    json.dump(o, open(F, 'w')); return o


def kolaje():
    o = []
    for q in ('-7_-3', '-8_-3', '-8_-2'):
        for e in json.load(open(TU + '/../assets/siet/' + q + '.json')).get('e', []):
            p = e['p']; x, y = p[0], p[1]; P = [(x, y)]
            for i in range(2, len(p), 2): x += p[i]; y += p[i + 1]; P.append((x, y))
            o.append([Sv.uv(a / 1e7, b / 1e7) for a, b in P])
    return o


def cast(meno, c, A, J0, DOMY):
    nastav(c); U0, U1, V0, V1 = *c['u'], *c['v']
    y0 = float(np.nanmedian(A)); Z = Sv.rez(cv2.medianBlur(np.nan_to_num(A, nan=y0), 3), 1)
    # snímka je presne na tej istej mriežke, len jemnejšia
    J = Sv.rez(J0, 1); BU = [[Sv.uv(*p) for p in P] for P in DOMY]; KO = kolaje(); N, M_ = Z.shape
    posun = lambda P: (np.array(P) - (U0, V0)).round().astype(np.int32); M = np.zeros(Z.shape, np.uint8)
    for P in BU: cv2.fillPoly(M, [posun(P)], 1)
    # zem: rovina až plocha druhého stupňa cez najnižšie miesta mimo domov
    B = cv2.dilate(M, np.ones((9, 9))); e = cv2.erode(Z, np.ones((7, 7))); y, x = np.nonzero(B == 0); u, v, z = (x + U0)[::7] / 200, (y + V0)[::7] / 200, e[y, x][::7]; F = lambda u, v: np.stack([u * 0 + 1, u, v, u * u, u * v, v * v], -1); w = z < np.percentile(z, 90)
    for _ in range(10): k, *_r = np.linalg.lstsq(F(u[w], v[w]), z[w], rcond=None); d = z - F(u, v) @ k; w = np.abs(d) < max(.7, 1.3 * np.std(d[w]))
    uu, vv = np.meshgrid(np.arange(U0, U1) + .5, np.arange(V0, V1) + .5); zem = (F(uu / 200, vv / 200) @ k).astype(np.float32)
    # len haly: stromy zostanú mimo, lebo nie sú v obrysoch domov
    MM = np.zeros(Z.shape, np.uint8); vyrez = np.zeros(Z.shape, np.uint8)
    for a, b, p, q in c.get('vyrez', []): vyrez[p - V0:q - V0, a - U0:b - U0] = 1
    H = []
    for P in BU:
        Q = posun(P); m = np.zeros(Z.shape, np.uint8)
        if Q[:, 0].max() < 0 or Q[:, 1].max() < 0 or Q[:, 0].min() > M_ or Q[:, 1].min() > N: continue
        if (((Q < 0) | (Q > (M_, N))).any(1)).mean() > .3: continue
        cv2.fillPoly(m, [Q], 1)
        if m.sum() < 9: continue
        ob = 4 * math.pi * cv2.contourArea(np.array(P, np.float32)) / cv2.arcLength(np.array(P, np.float32), True) ** 2; r = 2 if ob > .92 and len(P) > 8 and m.sum() > 90 else 1 if (m & vyrez).sum() > .5 * m.sum() else 0; H.append((P, m, r))
        if not r: MM |= m
    vol = (cv2.dilate(MM, np.ones((5, 5))) > 0) & (Z - zem > 2.6) & (vyrez == 0); vol = cv2.morphologyEx(vol.astype(np.uint8), cv2.MORPH_OPEN, np.ones((4, 4))) > 0
    ZZ = Z.copy(); ZZ[~vol] = zem[~vol]; HL = cv2.morphologyEx(cv2.morphologyEx(ZZ, cv2.MORPH_CLOSE, np.ones((5, 5))), cv2.MORPH_OPEN, np.ones((9, 9))); HL = np.where(vol & (HL - zem > 2.4), HL, ZZ); NAD = vol & (ZZ - HL > .8)
    D = c['del']; von = []; prazdne = np.zeros(Z.shape, np.uint8); m3 = np.zeros_like(Z)
    farba = lambda a, b, p, q: '%02x%02x%02x' % tuple(int(min(255, max(0, t))) for t in (np.median(J[p - V0:q - V0, a - U0:b - U0].reshape(-1, 3), 0)[::-1] * (1.15, .97, 1.06)))
    for i, (a, b) in enumerate(zip(D, D[1:])):
        K = [q for q in Sv.kvadre((i, HL[:, a - U0:b - U0], vol[:, a - U0:b - U0], a, 18, .9))[1] if min(q[1] - q[0], q[3] - q[2]) >= 3]; nm = round(float(np.min(zem[:, a - U0:b - U0])), 1); k = []
        for q in K:
            g = float(zem[min(N - 1, (q[2] + q[3]) // 2 - V0), (q[0] + q[1]) // 2 - U0]); sl = (slice(q[2] - V0, q[3] - V0), slice(q[0] - U0, q[1] - U0)); prazdne[sl] = 1; m3[sl] = q[4] - g; pod = 0
            for P in KO:
                for p, r in zip(P, P[1:]):
                    for t in np.linspace(0, 1, 12):
                        x, y = p[0] + (r[0] - p[0]) * t, p[1] + (r[1] - p[1]) * t; pod |= q[0] + .5 < x < q[1] - .5 and q[2] + .5 < y < q[3] - .5
            if pod: print(meno, 'koľaj pod kvádrom', q, 'výška', round(q[4] - g, 1))
            k.append([*map(int, q[:4]), round((q[4] - nm) * 10), round((g - nm) * 10), farba(*q[:4])] + ([1] if pod else []))
        n = [[*q[:4], round((q[4] - nm) * 10), round((q[5] - nm) * 10)] for q in Sv.svetliky(NAD, ZZ, a, b) if min(q[1] - q[0], q[3] - q[2]) >= 3]
        von.append({'u': [a, b], 'nm': nm, 'g': [round(float(zem[np.clip(v - V0, 0, N - 1), np.clip(u - U0, 0, M_ - 1)]) - nm, 2) for u, v in ((a, V0), (b, V0), (b, V1), (a, V1))], 'k': k, 'n': n, 's': [], 'o': []})
    for P in c.get('potrubie', []):
        for p, r in zip(P, P[1:]):
            t_ = sorted([0.0, 1.0] + [(h - p[0]) / (r[0] - p[0]) for h in D if min(p[0], r[0]) < h < max(p[0], r[0])])
            for t0, t1 in zip(t_, t_[1:]):
                a, b = ([p[i] + (r[i] - p[i]) * t for i in (0, 1)] for t in (t0, t1)); o = next(o for o in von if o['u'][0] <= (a[0] + b[0]) / 2 < o['u'][1]); h = []; n = max(2, int(math.dist(a, b) // 2))
                for t in np.linspace(.05, .95, n): x, y = int(a[0] + (b[0] - a[0]) * t - U0), int(a[1] + (b[1] - a[1]) * t - V0); h.append(float(Z[y - 2:y + 3, x - 2:x + 3].max()) - float(zem[y, x]))
                g = [float(zem[int(q[1] - V0), min(M_ - 1, int(q[0] - U0))]) for q in (a, b)]; hm = float(np.clip(np.median(h), 4.5, 8)); o.setdefault('p', []).append([round(a[0], 1), round(a[1], 1), round(b[0], 1), round(b[1], 1), round(hm * 10), round((g[0] - o['nm']) * 10), round((g[1] - o['nm']) * 10)])
    zost = 0
    for P, m, r in H:
        x0, y0 = np.array(P)[:-1].mean(0); o = next((o for o in von if o['u'][0] <= x0 < o['u'][1]), None)
        if not o: continue
        if r == 2:  # okrúhla nádrž: [u, v, polomer, okraj, hladina alebo strecha] v dm nad nm
            R = math.sqrt(m.sum() / math.pi); yy, xx = np.ogrid[:N, :M_]; d = np.hypot(xx + .5 + U0 - x0, yy + .5 + V0 - y0); okraj = float(np.percentile(Z[(d > R - 1.6) & (d < R + .6)], 70)); vnutri = float(np.median(Z[d < R - 3])); o['o'].append([round(float(x0), 1), round(float(y0), 1), round(R, 1), round((okraj - o['nm']) * 10), round((vnutri - o['nm']) * 10), farba(int(x0 - R / 2), int(x0 + R / 2), int(y0 - R / 2), int(y0 + R / 2))])
        elif r == 0 and (m & prazdne).sum() < .35 * m.sum(): zost += 1; continue
        d = cv2.distanceTransform(m, cv2.DIST_L2, 3); y, x = np.unravel_index(d.argmax(), d.shape); o['s'].append([int(x + U0), int(y + V0)])
    print(meno, 'zem', zem[0, 0].round(1), zem[-1, -1].round(1), 'kvádrov', [len(o['k']) for o in von], 'nadstavieb', sum(len(o['n']) for o in von), 'okrúhlych', [q for o in von for q in o['o']], 'ostáva z mapy', zost)
    if sys.argv[1:2] == ['nahlad']:
        f = lambda X: cv2.applyColorMap((np.clip(X / 24, 0, 1) * 255).astype(np.uint8), cv2.COLORMAP_TURBO); I = [Sv.rez(J0, 2), cv2.resize(f(Z - zem), None, fx=2, fy=2, interpolation=0), cv2.resize(f(m3), None, fx=2, fy=2, interpolation=0)]; os.makedirs(sys.argv[2], exist_ok=True)
        for X in I:
            for P in KO: cv2.polylines(X, [((np.array(P) - (U0, V0)) * 2).round().astype(np.int32)], False, (255, 0, 255), 1)
            for u in range((U0 // 50 + 1) * 50, U1, 50): cv2.putText(X, str(u), ((u - U0) * 2, 10), 0, .4, (255, 255, 255), 1); cv2.line(X, ((u - U0) * 2, 12), ((u - U0) * 2, 18), (255, 255, 255), 1)
            for v in range((V0 // 50 + 1) * 50, V1, 50): cv2.putText(X, str(v), (0, (v - V0) * 2 + 4), 0, .4, (255, 255, 255), 1)
        for o in von:
            for q in o['k']: cv2.rectangle(I[2], ((q[0] - U0) * 2, (q[2] - V0) * 2), ((q[1] - U0) * 2, (q[3] - V0) * 2), (255, 255, 255), 1)
        cv2.imwrite(sys.argv[2] + f'/{meno}.jpg', np.vstack(I), [1, 85])
    return von


def main():
    A = np.load(W + 'hricov.npy').astype(np.float32); J = cv2.imread(W + 'hricov-celok.jpg'); D = domy_lonlat(); V = {m: {**{k: c[k] for k in ('la', 'lo', 'uhol', 'v')}, 'd': cast(m, c, A, J, D)} for m, c in CASTI.items()}
    if sys.argv[1:2] == ['nahlad']: return
    F = TU + '/../src/modely/stavby/udaje-hricov-areal.js'; open(F, 'w').write('// Vytvára tools/hricov-areal.py: závody pri Hornom Hričove, v každom časti: k = kvádre [u0, u1, v0, v1, strecha, zem (dm nad nm), farba strechy, 1 = pod strechou ide koľaj], n = nadstavby, o = okrúhle nádrže [u, v, polomer, okraj, hladina, farba], g = zem v rohoch, s = domy na skrytie. Laserové meranie (© ÚGKK SR, CC BY 4.0), letecká snímka (© GKÚ Bratislava, NLC, CC BY 4.0), obrysy © prispievatelia OpenStreetMap (ODbL). Neupravovať ručne.\nexport const H = ' + json.dumps(V, separators=(',', ':'), ensure_ascii=False) + ';\n'); print(os.path.getsize(F), 'B')


if __name__ == '__main__': snimka() if sys.argv[1:2] == ['snimka'] else main()
