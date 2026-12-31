#!/usr/bin/env python3
"""Strojársky areál v Považskej Bystrici (bývalé Považské strojárne a tepláreň): haly ako kvádre so skutočnou výškou a farbou strechy, údaje pre src/modely/stavby/strojarne-areal.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR (© GKÚ Bratislava, NLC, CC BY 4.0). Obrysy domov a koľaje: © prispievatelia OpenStreetMap (ODbL).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py pstroj 49.1246 18.4215 900 900     výšky po 1 m do /tmp/kostoly/pstroj.npy
  3. python3 tools/strojarne-areal.py snimka                         letecká snímka do /tmp/kostoly/pstroj-celok.jpg (tri minúty)
  4. python3 tools/strojarne-areal.py [nahlad priečinok]             zapíše src/modely/stavby/udaje-strojarne-areal.js
Haly stoja v troch smeroch (UH), každá budova patrí k smeru svojho obrysu v mape. Osi: u, v = metre od 49.1246, 18.4215 po otočení. Skupina = haly v jednom štvorci 260 m."""
import gzip, importlib.util, json, math, os, sys, urllib.request
import numpy as np, cv2
from concurrent.futures import ProcessPoolExecutor
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU)
sp = importlib.util.spec_from_file_location('svit_areal', TU + '/svit-areal.py'); S = importlib.util.module_from_spec(sp); sp.loader.exec_module(S)
W, KX, KZ, LA0, LO0, R0 = S.W, S.KX, S.KZ, 49.1246, 18.4215, 900
S.LA0, S.LO0, S.RX, S.RY = LA0, LO0, R0, R0; S.CX, S.CY = map(int, S.T.transform(LO0, LA0))
MENO, SUBOR, NIC, OKOLIE = 'strojarne', 'pstroj', 281, (18.408, 18.435, 49.134, 49.115)  # ďalší areál (dynamitka-areal.py) tieto hodnoty prepíše
UH = [-23.9, 31.4, -40.5]; ROZ = [-880, 880, -880, 880]; KROK = 260
# hranica areálu v bodoch snímky 1800 x 1800 (roh je na severozápade)
HRANICA = [(330, 105), (610, 100), (672, 210), (690, 330), (760, 540), (850, 640), (930, 730), (1075, 860), (1330, 1035), (1290, 1140), (1175, 1130), (1140, 1225), (1180, 1340), (1100, 1420), (1010, 1500), (900, 1560), (800, 1560), (770, 1620), (700, 1790), (650, 1740), (560, 1665), (400, 1530), (320, 1400), (200, 1090), (160, 900), (155, 740), (190, 610), (280, 290)]
HRANICE = [HRANICA]
# okrúhle a oceľové stavby, ktoré nie sú haly: chladiaca veža (priemysel.json), komíny; x, z od stredu v bodoch snímky, polomer
KRUHY = [(675, 1554, 24), (590, 1660, 16), (637, 1677, 8), (637, 1629, 9), (618, 1604, 5), (501, 843, 5)]


def geo(px, py): return S.T.transform(S.CX - R0 + px, S.CY + R0 - py, direction='INVERSE')


def xz(lo, la): return (lo - LO0) * KX, (LA0 - la) * KZ


def otoc(o, x, z): u = math.radians(UH[o]); return x * math.cos(u) + z * math.sin(u), -x * math.sin(u) + z * math.cos(u)


def domy():
    import mapbox_vector_tile as mvt
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; O = []
    X = lambda lo: int((lo + 180) / 360 * N); Y = lambda la: int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N)
    for x in range(X(OKOLIE[0]), X(OKOLIE[1]) + 1):
        for y in range(Y(OKOLIE[2]), Y(OKOLIE[3]) + 1):
            d = g(U.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d).get('building')
            for f in d['features'] if d else []:
                Q = f['geometry']['coordinates']; Q = [Q] if f['geometry']['type'] == 'Polygon' else Q; e = d['extent']
                for P in Q: O.append([xz((x + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))) for p in P[0]])
    return O


def kolaje():
    import glob; O = []
    for F in glob.glob(TU + '/../assets/siet/*.json'):
        if 'index' in F: continue
        for e in json.load(open(F)).get('e', []):
            p = e['p']; x, y = p[0], p[1]
            if abs(x / 1e7 - LO0) > .03 or abs(y / 1e7 - LA0) > .02: continue
            P = [xz(x / 1e7, y / 1e7)]
            for i in range(2, len(p), 2): x += p[i]; y += p[i + 1]; P.append(xz(x / 1e7, y / 1e7))
            O.append(P)
    return O


def smer(P):
    """uhol budovy: smer hrán vážený dĺžkou, 0 až 90"""
    s = c = 0
    for a, b in zip(P, P[1:]): l = math.dist(a, b); t = 4 * math.atan2(b[1] - a[1], b[0] - a[0]); s += l * math.sin(t); c += l * math.cos(t)
    return math.degrees(math.atan2(s, c)) / 4


def rozklad(q):
    i, HL, vol, u, v = q; S.V0 = v; return i, S.kvadre((0, HL, vol, u, 40, .9))[1]


def main():
    BU, KO = domy(), kolaje(); A = np.load(W + SUBOR + '.npy').astype(np.float32); SN = cv2.imread(W + SUBOR + '-celok.jpg'); HR = [[xz(*geo(*p)) for p in H] for H in HRANICE]; KR = [(*xz(*geo(x, y)), r) for x, y, r in KRUHY]; von = []
    # mapa smerov: každému miestu patrí smer najbližšej väčšej budovy
    n = 2 * R0; zn = np.zeros((n, n), np.uint8)
    for P in BU:
        if abs(cv2.contourArea(np.array(P, np.float32))) < 120: continue
        a = smer(P); o = min(range(len(UH)), key=lambda i: abs((a - UH[i] + 45) % 90 - 45)); cv2.fillPoly(zn, [(np.array(P) + R0).round().astype(np.int32)], o + 1)
    _, L = cv2.distanceTransformWithLabels((zn == 0).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); y, x = np.nonzero(zn); lut = np.zeros(L.max() + 1, np.uint8); lut[L[y, x]] = zn[y, x]; zn = lut[L] - 1; obr = []
    for o in range(len(UH)):
        u_ = math.radians(UH[o]); S.C, S.S = math.cos(u_), math.sin(u_); S.U0, S.U1, S.V0, S.V1 = U0, U1, V0, V1 = ROZ; Z = S.rez(cv2.medianBlur(np.nan_to_num(A, nan=NIC), 3), 1); J = S.rez(SN, 1); uu, vv = np.meshgrid(np.arange(U0, U1) + .5, np.arange(V0, V1) + .5)
        posun = lambda P: (np.array(P) - (U0, V0)).round().astype(np.int32); xx, zz = uu * S.C - vv * S.S, uu * S.S + vv * S.C; moja = (np.where((abs(xx) < R0) & (abs(zz) < R0), zn[np.clip(zz + R0, 0, n - 1).astype(int), np.clip(xx + R0, 0, n - 1).astype(int)], 9) == o); hr = np.zeros(Z.shape, np.uint8); [cv2.fillPoly(hr, [posun([otoc(o, *p) for p in H])], 1) for H in HR]; moja &= hr > 0
        bu = [[otoc(o, *p) for p in P] for P in BU]; ko = [[otoc(o, *p) for p in P] for P in KO]; M = np.zeros(Z.shape, np.uint8)
        for P in bu: cv2.fillPoly(M, [posun(P)], 1)
        e = cv2.erode(Z, np.ones((7, 7))); hrube = cv2.morphologyEx(cv2.GaussianBlur(e, (0, 0), 2), cv2.MORPH_OPEN, np.ones((141, 141))); ok = ((e - hrube < 1.8) & (cv2.dilate(M, np.ones((9, 9))) == 0)).astype(np.float32); zem = None
        for s in (8, 20, 60): q = cv2.GaussianBlur(e * ok, (0, 0), s); w = cv2.GaussianBlur(ok, (0, 0), s); zem = np.where(w > .08, q / np.maximum(w, 1e-6), 0) if zem is None else np.where(zem == 0, np.where(w > .02, q / np.maximum(w, 1e-6), hrube if s == 60 else 0), zem)
        zem = cv2.GaussianBlur(zem.astype(np.float32), (0, 0), 6); H = Z - zem; ex = 2 * J[..., 1].astype(int) - J[..., 0] - J[..., 2]; zelen = cv2.blur((ex > 34).astype(np.float32), (5, 5)) > .6; hl = cv2.absdiff(Z, cv2.medianBlur(Z, 5)); plo = cv2.blur((hl < .35).astype(np.float32), (7, 7)) > .72
        vol = (H > 3.2) & moja & (H < 60) & ((cv2.dilate(M, np.ones((5, 5))) > 0) & (plo | ~zelen) | (plo & ~zelen & (H > 3.8)))
        for x, z, r in KR: a, b = otoc(o, x, z); vol &= np.hypot(uu - a, vv - b) > r
        for P in ko: m = np.zeros(Z.shape, np.uint8); cv2.polylines(m, [posun(P)], False, 1, 5); vol &= ~((m > 0) & (H < 5.5))
        vol = cv2.morphologyEx(vol.astype(np.uint8), cv2.MORPH_OPEN, np.ones((6, 6))) > 0; ZZ = Z.copy(); ZZ[~vol] = zem[~vol]; HL = cv2.morphologyEx(cv2.morphologyEx(ZZ, cv2.MORPH_CLOSE, np.ones((5, 5))), cv2.MORPH_OPEN, np.ones((9, 9))); HL = np.where(vol & (HL - zem > 3), HL, ZZ); NAD = vol & (ZZ - HL > .8)
        nk, LL, st, ce = cv2.connectedComponentsWithStats(vol.astype(np.uint8)); PR = []
        for i in range(1, nk):
            x, y, w, h, a = st[i]
            if a < 60: continue
            PR.append((i, HL[y:y + h, x:x + w], LL[y:y + h, x:x + w] == i, x + U0, y + V0))
        with ProcessPoolExecutor() as p: RR = list(p.map(rozklad, sorted(PR, key=lambda q: -q[2].size)))
        S.V0 = V0; usek = [(np.array(p), np.array(q)) for P in ko for p, q in zip(P, P[1:])]; BO = np.array([p + (q - p) * t for p, q in usek for t in np.linspace(0, 1, max(2, int(math.dist(p, q) / 2)))]); G = {}; gz = lambda u, v: float(zem[min(max(int(v - V0), 0), Z.shape[0] - 1), min(max(int(u - U0), 0), Z.shape[1] - 1)])
        def hexf(a, b, c, d):
            P = J[int(c - V0):int(d - V0), int(a - U0):int(b - U0)].reshape(-1, 3); r, g, b_ = np.median(P, 0)[::-1] * (1.13, .97, 1.02); return '8d918f' if g > r + 9 and g > b_ + 4 else '%02x%02x%02x' % tuple(int(min(255, max(0, q))) for q in (r, g, b_))
        def uprav(k, hl_=0):
            """koľaj nesmie ísť cez pevnú halu: kraj haly sa skráti, inak je z nej prejazd (2) alebo strecha na stĺpoch (1)"""
            a, b, c, d = k[:4]; z = BO[(BO[:, 0] > a - 1.8) & (BO[:, 0] < b + 1.8) & (BO[:, 1] > c - 1.8) & (BO[:, 1] < d + 1.8)]
            if not len(z): return [k + [0]]
            if hl_ > 3: return []
            (u0, v0), (u1, v1) = z.min(0), z.max(0); vys = k[4] - gz((a + b) / 2, (c + d) / 2); m = None
            if v1 < c + 9.5: m = [a, b, math.ceil(v1 + 2.3), d]
            elif v0 > d - 9.5: m = [a, b, c, math.floor(v0 - 2.3)]
            elif u1 < a + 9.5: m = [math.ceil(u1 + 2.3), b, c, d]
            elif u0 > b - 9.5: m = [a, math.floor(u0 - 2.3), c, d]
            if m: return uprav(m + k[4:], hl_ + 1) if min(m[1] - m[0], m[3] - m[2]) >= 4 else []
            print('KOĽAJ V HALE', o, [round(q) for q in k], 'výška', round(vys, 1), 'koľaj u', round(u0), round(u1), 'v', round(v0), round(v1)); return [k + [1]] if vys >= 5.6 else []
        for i, KK in RR:
            x, y = ce[i]; key = (math.floor((x + U0) / KROK), math.floor((y + V0) / KROK)); q = G.setdefault(key, {'k': [], 'n': [], 's': [], 'i': set()}); q['i'].add(i)
            for k in KK:
                if min(k[1] - k[0], k[3] - k[2]) < 4: continue
                for t in uprav(k): q['k'].append(t)
        dom = {i: k for k, q in G.items() for i in q['i']}
        for a, b, c, d, h, sp_ in S.svetliky(NAD, ZZ, U0, U1):
            i = LL[int((c + d) / 2 - V0), int((a + b) / 2 - U0)]
            if i in dom: G[dom[i]]['n'].append([a, b, c, d, h, sp_])
        for P in bu:
            Q = posun(P); m = np.zeros(Z.shape, np.uint8)
            if Q.min() < 0 or Q[:, 0].max() >= Z.shape[1] or Q[:, 1].max() >= Z.shape[0]: continue
            cv2.fillPoly(m, [Q], 1); a = m.sum()
            if a < 6 or (m & moja).sum() < .5 * a: continue
            D = cv2.distanceTransform(m, cv2.DIST_L2, 3); y, x = np.unravel_index(D.argmax(), D.shape); i = LL[(m > 0) & (LL > 0)]; i = int(np.bincount(i).argmax()) if len(i) else 0
            if (m & vol).sum() < .25 * a and H[m > 0].mean() > 2.5: continue  # nízky dom ostáva z mapy
            k = dom.get(i) or min(G, key=lambda t: math.hypot((t[0] + .5) * KROK - x - U0, (t[1] + .5) * KROK - y - V0)); G[k]['s'].append([int(x + U0), int(y + V0)])
        for key, q in sorted(G.items()):
            if not q['k']: continue
            nm = round(float(np.percentile([gz((k[0] + k[1]) / 2, (k[2] + k[3]) / 2) for k in q['k']], 10)), 1); dm = lambda h: round((h - nm) * 10); K = []
            for a, b, c, d, h, p in q['k']:
                r = [a, b, c, d, dm(h), dm(gz((a + b) / 2, (c + d) / 2)), hexf(a, b, c, d), p]
                if (b - a) * (d - c) > 2600 and min(b - a, d - c) > 30: nu, nv = max(1, round((b - a) / 26)), max(1, round((d - c) / 26)); r.append([nu, nv] + [hexf(a + (b - a) * x / nu, a + (b - a) * (x + 1) / nu, c + (d - c) * y / nv, c + (d - c) * (y + 1) / nv) for y in range(nv) for x in range(nu)])
                K.append(r)
            N = []
            for a, b, c, d, h, sp_ in q['n']:  # nadstavba stojí na streche haly pod ňou
                m = max((k[4] for k in K if k[7] != 1 and max(0, min(b, k[1]) - max(a, k[0])) * max(0, min(d, k[3]) - max(c, k[2])) > .6 * (b - a) * (d - c)), default=None)
                if m is not None and 5 < dm(h) - m < 90: N.append([a, b, c, d, dm(h), m])
            von.append({'o': o, 'nm': nm, 'r': [min(k[0] for k in K), max(k[1] for k in K), min(k[2] for k in K), max(k[3] for k in K)], 'k': K, 'n': N, 's': q['s']})
        if sys.argv[1:2] == ['nahlad']:
            f = lambda X: cv2.applyColorMap((np.clip(X / 32, 0, 1) * 255).astype(np.uint8), cv2.COLORMAP_TURBO); I, B = f(np.where(moja, H, 0)), J.copy()
            for q in von:
                if q['o'] != o: continue
                for k in q['k']: cv2.rectangle(B, (k[0] - U0, k[2] - V0), (k[1] - U0, k[3] - V0), (0, 0, 255) if k[7] else (0, 255, 255), 1)
                for k in q['n']: cv2.rectangle(B, (k[0] - U0, k[2] - V0), (k[1] - U0, k[3] - V0), (255, 0, 255), 1)
            for P in ko: cv2.polylines(B, [posun(P)], False, (0, 140, 255), 1)
            os.makedirs(sys.argv[2], exist_ok=True); cv2.imwrite(sys.argv[2] + '/' + MENO + '-%d.jpg' % o, B); cv2.imwrite(sys.argv[2] + '/' + MENO + '-h%d.jpg' % o, I)
    print('skupín', len(von), 'kvádrov', sum(len(q['k']) for q in von), 'nadstavieb', sum(len(q['n']) for q in von), 'domov skrytých', sum(len(q['s']) for q in von), 'nm', sorted(q['nm'] for q in von)); print('najvyššie', sorted(((k[4] - k[5]) / 10 for q in von for k in q['k']), reverse=True)[:12])
    F = TU + '/../src/modely/stavby/udaje-%s-areal.js' % MENO
    open(F, 'w').write('// Vytvára tools/' + MENO + '-areal.py z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z © prispievatelia OpenStreetMap (ODbL). Neupravovať ručne. Výšky sú v dm nad nm.\n// o = smer (UH v nástroji), r = rozsah [u0, u1, v0, v1], k = kvádre [u0, u1, v0, v1, strecha, zem, farba, 1 = strecha nad koľajou, [polia strechy]], n = nadstavby, s = domy na skrytie\nexport const UH = ' + json.dumps(UH) + ';\nexport const O = ' + json.dumps(von, separators=(',', ':'), default=float) + ';\n'); print(os.path.getsize(F), 'B')


def snimka(): S.snimka(); os.replace(W + 'svit-celok.jpg', W + SUBOR + '-celok.jpg')


if __name__ == '__main__': snimka() if sys.argv[1:2] == ['snimka'] else main()
