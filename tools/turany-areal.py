#!/usr/bin/env python3
"""Továrenský areál v Turanoch (bývalá Drevina a výroba betónových dielcov): haly so skutočnou výškou a farbou strechy pre src/modely/stavby/turany-areal.js.

Zdroje a výpočet ako tools/svit-areal.py (z neho sú prevzaté funkcie): laser DMP 1.0 (© ÚGKK SR, CC BY 4.0), Ortofotomozaika SR 2018 (© GKÚ Bratislava, NLC, CC BY 4.0), obrysy domov © prispievatelia OpenStreetMap (cez OpenFreeMap).
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py turany 49.1048 19.03 600 600
  3. python3 tools/turany-areal.py snimka      letecká snímka (asi minúta)
  4. python3 tools/turany-areal.py             zapíše udaje-turany-areal.js; s „nahlad priečinok“ len obrázok namerané a kvádre
Osi: u na východ, v na juh, stred 49.10498, 19.03343, otočenie -19,1°. Komíny (111 a 47 m) kreslí src/priemysel.js."""
import gzip, importlib.util, json, math, os, sys, urllib.request
import numpy as np, cv2
TU = os.path.dirname(os.path.abspath(__file__)); _s = importlib.util.spec_from_file_location('svit_areal', TU + '/svit-areal.py'); S = importlib.util.module_from_spec(_s); _s.loader.exec_module(S)
W = S.W; SLA, SLO, R = 49.1048, 19.03, 600
S.CX, S.CY = map(int, S.T.transform(SLO, SLA)); S.RX = S.RY = R; S.LO0, S.LA0 = 19.03343, 49.10498; S.KX = 72880.0; S.UH = math.radians(-19.1); S.C, S.S = math.cos(S.UH), math.sin(S.UH); S.U0, S.U1, S.V0, S.V1 = -280, 215, -272, 262
U0, U1, V0, V1 = S.U0, S.U1, S.V0, S.V1; OBLASTI = [-280, -158, -66, 75, 156, 215]
# sedlové strechy [u0, u1, v0, v1, os hrebeňa]
SEDLA = [[-206, -161, 15, 119, 'v'], [-36, -13, 60, 122, 'v'], [81, 129, -36, 27, 'v'], [82, 146, 75, 97, 'u'], [-8, 71, -36, 0, 'u'], [92, 146, 152, 176, 'u'], [16, 83, -260, -240, 'u']]
RUINA = [22, 60, 152, 200]; KOSTRA = [37, 61, 209, 256]          # kotolňa bez strechy a hala, z ktorej ostali nosníky
MIMO = [[104, 215, -272, -206], [157, 215, -206, -85], [150, 215, 95, 262]] # domy a stromy, ktoré necháva mapa
NAVYSE = [[34, 72, 1, 27]]                                                # hala, ktorá v mape chýba
DVORY = [[-280, -219, -178, -118], [-218, -190, -178, -55], [-200, -48, -46, 14], [-155, -48, 14, 120], [-242, -219, 30, 122]]  # sklad betónových dielcov


def snimka():
    x, y = S.CX, S.CY; E = {(k, m): v for k, m, v in json.load(open(W + 'tfw.json'))}; Z = json.load(open(W + 'zip.json')); M = np.zeros((8 * R, 8 * R, 3), np.uint8)
    for k in Z:
        for l in Z[k]:
            v = E.get((k, l[0][:-4])) if l[0].endswith('.tif') else None
            if not v or v[4] > x + R or v[4] + 2500 < x - R or v[5] < y - R or v[5] - 2000 > y + R: continue
            im = cv2.imdecode(np.frombuffer(S.letecke.clen(k, l), np.uint8), 1); s = v[0]; ox = round((v[4] - s / 2 - (x - R)) / s); oy = round(((y + R) - (v[5] - v[3] / 2)) / s); h, w = im.shape[:2]
            a, b, c, d = max(0, ox), min(M.shape[1], ox + w), max(0, oy), min(M.shape[0], oy + h); P = im[c - oy:d - oy, a - ox:b - ox]; m = P.any(2); M[c:d, a:b][m] = P[m]
    cv2.imwrite(W + 'turany-celok.jpg', M, [1, 92]); print('snímka pokrýva', M.any(2).mean())


def budovy():
    import mapbox_vector_tile as mvt
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; o = []
    fx = lambda lo: int((lo + 180) / 360 * N); fy = lambda la: int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N)
    for x in range(fx(S.LO0 - .006), fx(S.LO0 + .006) + 1):
        for y in range(fy(S.LA0 + .004), fy(S.LA0 - .004) + 1):
            d = g(U.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d).get('building')
            for f in d['features'] if d else []:
                Q = f['geometry']['coordinates']; Q = [Q] if f['geometry']['type'] == 'Polygon' else Q; e = d['extent']
                for P in Q: o.append([S.uv((x + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))) for p in P[0]])
    return o


def main():
    Z = S.rez(cv2.medianBlur(np.nan_to_num(np.load(W + 'turany.npy').astype(np.float32), nan=400), 3), 1); J = S.rez(cv2.imread(W + 'turany-celok.jpg'), 1); BU = budovy(); N, M_ = Z.shape
    M = np.zeros(Z.shape, np.uint8); posun = lambda P: (np.array(P) - (U0, V0)).round().astype(np.int32); vyrez = lambda X, q: X[q[2] - V0:q[3] - V0, q[0] - U0:q[1] - U0]
    for P in BU: cv2.fillPoly(M, [posun(P)], 1)
    # zem: najnižšie miesta mimo domov, jám a Váhu preložené plochou
    e = cv2.erode(Z, np.ones((7, 7))); y, x = np.nonzero(cv2.dilate(M, np.ones((9, 9))) == 0); u, v = x + U0, y + V0; k = ((v < 125) | (u > 0) & (v < 200)) & (v > -225); u, v, z = u[k][::13] / 300, v[k][::13] / 300, e[y[k], x[k]][::13]; F = lambda u, v: np.stack([u * 0 + 1, u, v, u * u, u * v, v * v], -1); w = np.ones(len(z), bool)
    for _ in range(9): c, *_r = np.linalg.lstsq(F(u[w], v[w]), z[w], rcond=None); d = z - F(u, v) @ c; w = np.abs(d) < max(.6, 1.5 * np.std(d[w]))
    uu, vv = np.meshgrid(np.arange(U0, U1) + .5, np.arange(V0, V1) + .5); zem = (F(uu / 300, vv / 300) @ c).astype(np.float32); print('zem', [round(float(zem[a, b]), 1) for a in (40, 270, 480) for b in (40, 250, 450)], 'odchýlka', round(float(np.std(d[w])), 2))
    for q in NAVYSE: vyrez(M, q)[:] = 1
    vol = (cv2.dilate(M, np.ones((5, 5))) > 0) & (Z - zem > 2.6)
    for q in SEDLA + [RUINA, KOSTRA] + MIMO: vyrez(vol, q)[:] = False
    vol = cv2.morphologyEx(vol.astype(np.uint8), cv2.MORPH_OPEN, np.ones((4, 4))) > 0
    ZZ = np.where(vol, Z, zem); HL = cv2.morphologyEx(cv2.morphologyEx(ZZ, cv2.MORPH_CLOSE, np.ones((5, 5))), cv2.MORPH_OPEN, np.ones((11, 11))); HL = np.where(vol & (HL - zem > 2.4), HL, ZZ); NAD = vol & (ZZ - HL > .6)
    farba = lambda q: '%02x%02x%02x' % tuple(int(min(255, max(0, t))) for t in (np.median(vyrez(J, q).reshape(-1, 3), 0)[::-1] * (1.13, .97, 1.02)))
    # dielce na dvoroch: nízke hranoly
    sklad = np.zeros(Z.shape, bool)
    for q in DVORY: vyrez(sklad, q)[:] = True
    sklad &= (cv2.dilate(M, np.ones((5, 5))) == 0) & (Z - zem > .7) & (Z - zem < 3.5); von = []; m3 = np.zeros_like(Z); hot = np.zeros(Z.shape, np.uint8)
    for a, b in zip(OBLASTI, OBLASTI[1:]):
        s_ = slice(a - U0, b - U0); _, K = S.kvadre((0, HL[:, s_], vol[:, s_], a, 42, .9)); K = [q for q in K if min(q[1] - q[0], q[3] - q[2]) >= 5]; _, B = S.kvadre((0, Z[:, s_], sklad[:, s_], a, 14, .55)); nm = round(float(zem[:, s_].min()), 1); o = {'u': [a, b], 'nm': nm, 'k': [], 'e': [], 'n': [], 'b': [], 's': []}; von.append(o)
        g = lambda q: float(zem[min(N - 1, (q[2] + q[3]) // 2 - V0), (q[0] + q[1]) // 2 - U0]); dm = lambda h: round((h - nm) * 10)
        for q in K: q = [int(t) for t in q[:4]] + [q[4]]; o['k'].append([*q[:4], dm(q[4]), dm(g(q)), farba(q)]); vyrez(m3, q)[:] = q[4] - g(q); vyrez(hot, q)[:] = 1
        for q in B:
            q = [int(t) for t in q[:4]] + [q[4]]
            if min(q[1] - q[0], q[3] - q[2]) >= 2: o['b'].append([*q[:4], dm(q[4]), dm(g(q))]); vyrez(m3, q)[:] = q[4] - g(q)
        for q in SEDLA:
            if not a <= q[0] < b: continue
            P = vyrez(Z, q); P = P if q[4] == 'v' else P.T; w = P.shape[1]; o['e'].append([*q[:4], dm(float(np.median(P[4:-4, [2, w - 3]]))), dm(float(np.median(P[4:-4, w // 2 - 1:w // 2 + 1]))), dm(g(q)), farba(q), int(q[4] == 'u')]); vyrez(m3, q)[:] = float(np.median(P)) - g(q); vyrez(hot, q)[:] = 1
        o['n'] = [[*q[:4], dm(q[4]), dm(q[5])] for q in S.svetliky(NAD, ZZ, a, b)]
        for q in (RUINA, KOSTRA):
            if a <= q[0] < b: vyrez(hot, q)[:] = 1; print('ruina', q, 'zem', round(g(q), 1), 'výšky', np.percentile(vyrez(Z, q), (5, 25, 50, 75, 95)).round(1))
    zvysok = 0
    for P in BU:
        Q = posun(P); m = np.zeros(Z.shape, np.uint8)
        if Q[:, 0].max() < 0 or Q[:, 1].max() < 0 or Q[:, 0].min() > M_ or Q[:, 1].min() > N: continue
        cv2.fillPoly(m, [Q], 1); A_ = int(m.sum())
        if A_ < 6: continue
        if (m & hot).sum() < .35 * A_: zvysok += 1; continue
        y, x = np.unravel_index(cv2.distanceTransform(m, cv2.DIST_L2, 3).argmax(), m.shape); x, y = int(x + U0), int(y + V0); next(o for o in von if o['u'][0] <= x < o['u'][1])['s'].append([x, y])
    print('kvádrov', [len(o['k']) for o in von], 'dielcov', [len(o['b']) for o in von], 'nadstavieb', [len(o['n']) for o in von], 'domov skrytých', sum(len(o['s']) for o in von), 'ostáva z mapy', zvysok)
    if sys.argv[1:2] == ['nahlad']:
        f = lambda X: cv2.applyColorMap((np.clip(X / 26, 0, 1) * 255).astype(np.uint8), cv2.COLORMAP_TURBO); I = [f(Z - zem), f(m3)]; os.makedirs(sys.argv[2], exist_ok=True)
        for o in von:
            for q in o['n']: cv2.rectangle(I[1], (q[0] - U0, q[2] - V0), (q[1] - U0, q[3] - V0), (200, 0, 255), 1)
            for q in o['k']: cv2.rectangle(I[1], (q[0] - U0, q[2] - V0), (q[1] - U0, q[3] - V0), (255, 255, 255), 1)
        cv2.imwrite(sys.argv[2] + '/turany.png', cv2.resize(np.hstack(I), None, fx=1.6, fy=1.6))
    F_ = TU + '/../src/modely/stavby/udaje-turany-areal.js'; open(F_, 'w').write('// Vytvára tools/turany-areal.py z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a © prispievatelia OpenStreetMap (ODbL). Výšky v dm nad nm. k = haly, e = sedlové strechy, n = svetlíky, b = betónové dielce na dvore, s = domy na skrytie. Neupravovať ručne.\nexport const O = ' + json.dumps(von, separators=(',', ':')) + ';\n'); print(os.path.getsize(F_), 'B')


if __name__ == '__main__': snimka() if sys.argv[1:2] == ['snimka'] else main()
