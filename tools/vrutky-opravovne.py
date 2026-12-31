#!/usr/bin/env python3
"""Železničné opravovne vo Vrútkach (dielne z roku 1874): haly, kotolňa a potrubné mosty so skutočnou výškou a farbou strechy. Údaje pre src/modely/stavby/vrutky-opravovne.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR 2018 (© GKÚ Bratislava, NLC, CC BY 4.0). Obrysy domov a koľaje: © prispievatelia OpenStreetMap (ODbL).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py zosv 49.1125 18.9375 700 600    výšky po 1 m do /tmp/kostoly/zosv.npy
  3. python3 tools/vrutky-opravovne.py snimka                      letecká snímka zo štyroch mapových listov do /tmp/kostoly/zosv-celok.jpg
  4. python3 tools/vrutky-opravovne.py                             zapíše src/modely/stavby/udaje-vrutky-opravovne.js
     python3 tools/vrutky-opravovne.py nahlad /tmp/obr.png         obrázok: namerané výšky a haly pod sebou
Osi areálu: u na juhovýchod popri trati, v na juhozápad k stanici, stred 49.1125, 18.9375, otočenie 31°. Kotolňa má vlastné osi (otočenie 2,4°).
Pôdorysy hál sú v tabuľke HALY ručne z toho istého merania, výšky, zem, farby, svetlíky a brány pri koľajach počíta program."""
import gzip, json, math, os, sys, urllib.request
import numpy as np, cv2
from concurrent.futures import ThreadPoolExecutor
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU); import letecke
W = os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/'; LA0, LO0, RX, RY = 49.1125, 18.9375, 700, 600
KZ = 111200.0; KX = 111320 * math.cos(math.radians(LA0)); T = letecke.tr(); CX, CY = map(int, T.transform(LO0, LA0)); UH = 31.0
# strecha: p = plochá, uN / vN = N sediel s hrebeňom pozdĺž u alebo v, z = pílová
HALY = [
    # najstaršia časť dielní na západe
    [-556, -463, -121, -109, 'p'], [-441, -399, -118, -100, 'p'], [-441, -399, -100, -94, 'p'], [-380, -355, -75, -61, 'p'], [-468, -416, -60, -47, 'u1'], [-407, -386, -47, -4, 'p'], [-356, -341, -44, -12, 'v1'], [-341, -322, -28, -12, 'u1'],
    [-478, -442, -17, 0, 'p'], [-486, -455, 0, 12, 'p'], [-501, -482, 22, 28, 'p'], [-501, -474, 28, 55, 'p'], [-501, -482, 55, 152, 'p'], [-379, -356, 3, 38, 'v1'], [-361, -343, 39, 78, 'u3'], [-404, -388, 15, 37, 'p'],
    [-334, -320, 21, 90, 'v1'], [-320, -278, 57, 90, 'u1'], [-277, -258, -2, 90, 'p'], [-273, -248, -30, -9, 'u1'], [-248, -215, -27, -9, 'u1'], [-252, -228, -4, 28, 'v1'], [-254, -215, 28, 52, 'u1'],
    [-466, -443, 136, 173, 'p'], [-342, -308, 136, 148, 'u1'], [-344, -335, 148, 178, 'v1'], [-276, -214, 107, 200, 'v6'], [-304, -276, 160, 183, 'p'], [-345, -276, 183, 200, 'u1'], [-428, -412, 145, 211, 'p'], [-412, -393, 133, 211, 'p'],
    [-393, -374, 144, 178, 'p'], [-393, -347, 178, 208, 'p'], [-499, -440, 191, 204, 'u1'], [-531, -497, 167, 182, 'u1'], [-213, -190, -57, -48, 'p'],
    # veľké haly na rušne a vozne
    [-185, -132, -32, 60, 'v3'], [-132, -103, -14, 60, 'v2'], [-185, -115, 60, 71, 'p'], [-185, -132, -40, -32, 'p'], [-102, -52, -19, 94, 'p'], [-102, -75, 94, 106, 'p'], [-75, -52, 94, 106, 'p'], [-52, 7, -17, 105, 'p'], [7, 57, -18, 105, 'z'],
    [57, 84, -17, 105, 'p'], [-55, 8, 105, 114, 'p'], [8, 52, 105, 115, 'p'], [52, 84, 105, 114, 'p'], [-184, -138, 80, 103, 'u1'], [-130, -117, 84, 103, 'v1'], [-184, -117, 113, 172, 'u4'],
    [-66, -52, 144, 176, 'p'], [-66, -52, 176, 199, 'p'], [-52, 106, 144, 199, 'p'], [115, 129, 143, 185, 'p'], [108, 145, 22, 55, 'p'], [108, 145, 55, 92, 'p'], [174, 200, 33, 48, 'p'], [174, 200, 21, 33, 'p'],
    [199, 256, 94, 112, 'p'], [256, 274, 94, 112, 'p'], [168, 212, 135, 150, 'p'], [168, 185, 150, 163, 'p'], [-180, -111, 193, 219, 'p'], [-111, -86, 195, 217, 'p'],
]
# kotolňa a skládka uhlia majú vlastné osi (stred K_LA, K_LO, otočenie 5,2°): [u0, u1, v0, v1]
K_LA, K_LO, K_UH = 49.1108414, 18.9427516, 5.2
KOTOL = [[-23, -15, -10, 26], [-23, -15, -24, -10], [-15, -6, -17, 26], [-6, 1, -24, 26], [1, 11, -24, 26], [-15, -6, -24, -17], [11, 22, -20, 25], [48, 58, -36, -20], [-102, -52, -101, -90], [-140, -132, -88, -62], [-9, 0, -60, -52], [-9, 0, -101, -93], [86, 100, -93, -61], [100, 116, -88, -61]]
PASY = [[-118, -54, -9, -56], [-4.5, -93, -4.5, -60], [-3.5, -52, -3, -24], [22, -27, 48, -27]]  # pásové mosty na uhlie a popol
VEZA = [-496, -481, 65, 98]  # výšková budova správy, stojí na nízkej podnoži
# potrubné mosty [u, v]; výšku dá laser
POTRUBIE = [[[-398, 7], [-300, 7], [-300, -9], [-273, -9]], [[-215, -10], [-185, -10]], [[84, 8], [101, 8], [101, 20]], [[-55, 115], [-55, 142], [150, 142], [150, 45]], [[28, 115], [28, 141]], [[150, 80], [217, 80], [238, 67], [373, 67], [461, 28], [497, -98]], [[448, 34], [435, -13]], [[150, 49], [174, 49]]]


def snimka():
    x, y = CX, CY; E = {(k, m): v for k, m, v in json.load(open(W + 'tfw.json'))}; Z = json.load(open(W + 'zip.json')); M = np.zeros((8 * RY, 8 * RX, 3), np.uint8); L = []
    for k in Z:
        for l in Z[k]:
            v = E.get((k, l[0][:-4])) if l[0].endswith('.tif') else None
            if v and v[4] <= x + RX and v[4] + 2500 >= x - RX and v[5] >= y - RY and v[5] - 2000 <= y + RY: L.append((k, l, v))
    with ThreadPoolExecutor(6) as p: D = list(p.map(lambda q: letecke.clen(q[0], q[1]), L))
    for d, (_, _, v) in zip(D, L):
        im = cv2.imdecode(np.frombuffer(d, np.uint8), 1); s = v[0]; ox = round((v[4] - s / 2 - (x - RX)) / s); oy = round(((y + RY) - (v[5] - v[3] / 2)) / s); h, w = im.shape[:2]; a, b, c, e = max(0, ox), min(M.shape[1], ox + w), max(0, oy), min(M.shape[0], oy + h)
        if b > a and e > c: P = im[c - oy:e - oy, a - ox:b - ox]; m = P.any(2); M[c:e, a:b][m] = P[m]
    cv2.imwrite(W + 'zosv-celok.jpg', M, [1, 92]); print('snímka pokrýva', M.any(2).mean())


class Osi:
    """výrez výšok a snímky v osiach otočených o a stupňov, mriežka 1 m"""
    def __init__(s, A, J, a, u0, u1, v0, v1, la=LA0, lo=LO0):
        s.c, s.s, s.u0, s.v0, s.la, s.lo = math.cos(math.radians(a)), math.sin(math.radians(a)), u0, v0, la, lo; u, v = np.meshgrid(np.arange(u0, u1) + .5, np.arange(v0, v1) + .5); x, z = u * s.c - v * s.s, u * s.s + v * s.c
        X, Y = T.transform((lo + x / KX).ravel(), (la - z / KZ).ravel()); X, Y = np.array(X).reshape(u.shape) - CX + RX, CY + RY - np.array(Y).reshape(u.shape); f = lambda S, i: cv2.remap(S, (X * S.shape[1] / (2 * RX) - .5).astype(np.float32), (Y * S.shape[1] / (2 * RX) - .5).astype(np.float32), i)
        s.Z, s.J = f(A, cv2.INTER_NEAREST), f(J, cv2.INTER_LINEAR)
    def uv(s, lo, la): x, z = (lo - s.lo) * KX, (s.la - la) * KZ; return x * s.c + z * s.s, -x * s.s + z * s.c
    def __call__(s, M, a, b, c, d): return M[max(0, int(c - s.v0)):int(d - s.v0), max(0, int(a - s.u0)):int(b - s.u0)]
    def farba(s, a, b, c, d): return '%02x%02x%02x' % tuple(int(min(255, max(0, q))) for q in (np.median(s(s.J, a, b, c, d).reshape(-1, 3), 0)[::-1] * (1.13, .97, 1.02)))


def domy():
    import mapbox_vector_tile as mvt
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; o = []
    for x in (9053, 9054):
        for y in (5618, 5619):
            d = g(U.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d)['building']; e = d['extent']
            for f in d['features']:
                q = f['geometry']['coordinates']
                for P in [q] if f['geometry']['type'] == 'Polygon' else q: o.append([((x + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))) for p in P[0]])
    return o


def kolaje():
    o = []
    for e in json.load(open(TU + '/../assets/siet/-5_-1.json'))['e']:
        p = e['p']; x, y = p[0], p[1]; P = [(x / 1e7, y / 1e7)]
        for i in range(2, len(p), 2): x += p[i]; y += p[i + 1]; P.append((x / 1e7, y / 1e7))
        if abs(P[0][0] - LO0) < .03 and abs(P[0][1] - LA0) < .02: o.append(P)
    return o


def svetliky(S, q, h, tol=.8):
    """svetlíky a strojovne nad plochou strechou haly"""
    a, b, c, d = q[:4]; R = S(S.Z, a, b, c, d); n, L, s, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx((R > h + tol).astype(np.uint8), cv2.MORPH_OPEN, np.ones((2, 2))), connectivity=4); o = []
    for i in range(1, n):
        x, y, w, k, A = s[i]
        if A >= 14 and A > .55 * w * k and min(w, k) >= 2 and A < .7 * R.size: o.append([int(a + x), int(a + x + w), int(c + y), int(c + y + k), float(np.median(R[L == i])), h])
    return o


def usek(x, y, a, b, c, d): L = (c - a) ** 2 + (d - b) ** 2; t = max(0, min(1, ((x - a) * (c - a) + (y - b) * (d - b)) / (L or 1))); return math.hypot(a + (c - a) * t - x, b + (d - b) * t - y)


def main():
    A = cv2.medianBlur(np.nan_to_num(np.load(W + 'zosv.npy'), nan=380).astype(np.float32), 3); J = cv2.imread(W + 'zosv-celok.jpg'); S = Osi(A, J, UH, -580, 560, -190, 240); Z = S.Z; M = np.zeros(Z.shape, np.uint8); BG, KG = domy(), kolaje(); BU = [[S.uv(*p) for p in P] for P in BG]; KO = [[S.uv(*p) for p in P] for P in KG]
    px = lambda P: (np.array(P) - (S.u0, S.v0)).round().astype(np.int32)
    for P in BU: cv2.fillPoly(M, [px(P)], 1)
    e = cv2.erode(Z, np.ones((9, 9))); y, x = np.nonzero(cv2.dilate(M, np.ones((9, 9))) == 0); k = y + S.v0 > -60; y, x = y[k][::17], x[k][::17]; F = lambda u, v: np.stack([u * 0 + 1, u, v, u * u, u * v, v * v], -1); G = F(x / 500, y / 200); z = e[y, x]; w = np.ones(len(z), bool)
    for _ in range(8): c, *_r = np.linalg.lstsq(G[w], z[w], rcond=None); d = z - G @ c; w = np.abs(d) < max(.6, 1.5 * d[w].std())
    zem = lambda u, v: float(F(np.array((u - S.u0) / 500), np.array((v - S.v0) / 200)) @ c); NM = 382.5; dm = lambda h: round((h - NM) * 10); med = lambda *q: float(np.median(S(Z, *q))); H = []
    for a, b, c_, d, t in HALY:
        g = zem((a + b) / 2, (c_ + d) / 2); n = int(t[1:] or 1) if len(t) > 1 else 1; R = S(Z, a + 1, b - 1, c_ + 1, d - 1); sv = []
        if t[0] in 'uv':
            P = np.median(R, 1 if t[0] == 'u' else 0); m = len(P); K = m / n; f = lambda s: float(np.median([P[min(m - 1, max(0, int(K * (i + s))))] for i in range(n)])); ok = [min(f(.06), f(.92)), f(.5)]
            if ok[1] < ok[0] + .4: ok[1] = ok[0] + .8
        else: h = float(np.median(R)); ok = [h, h]; sv = svetliky(S, (a, b, c_, d), h) if t == 'p' else []
        br = []
        for P in KO:
            for p, q in zip(P, P[1:]):
                for i, U in ((0, a), (1, b)):
                    if (p[0] - U) * (q[0] - U) <= 0 and p[0] != q[0]:
                        v = p[1] + (q[1] - p[1]) * (U - p[0]) / (q[0] - p[0])
                        if c_ + 1.5 < v < d - 1.5 and [i, round(v, 1)] not in br: br.append([i, round(v, 1)])
        dnu = any(a + 4 < p[0] + (q[0] - p[0]) * t_ < b - 4 and c_ + 1 < p[1] + (q[1] - p[1]) * t_ < d - 1 for P in KO for p, q in zip(P, P[1:]) for t_ in np.linspace(0, 1, 30))
        H.append([a, b, c_, d, t, dm(ok[0]), dm(ok[1]), dm(g), S.farba(a + 1, b - 1, c_ + 1, d - 1), br if dnu else 0, [[*s[:4], dm(s[4]), dm(s[5])] for s in sv]]); print(H[-1][:4], t, 'výška', round(ok[0] - g, 1), round(ok[1] - g, 1), 'svetlíkov', len(sv), 'brány', H[-1][9])
    a, b, c_, d = VEZA; V = [*VEZA, dm(med(a + 2, b - 2, c_ + 2, d - 2)), dm(zem(a, c_)), S.farba(*VEZA)]; print('veža', V); PO = []
    for P in POTRUBIE:
        for p, q in zip(P, P[1:]):
            n = max(3, int(math.dist(p, q) // 2)); h = [float(S(Z, x - 2, x + 3, y - 2, y + 3).max()) for x, y in ((p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t) for t in np.linspace(.05, .95, n))]; g = zem((p[0] + q[0]) / 2, (p[1] + q[1]) / 2); m = float(np.median(h)); L = math.dist(p, q); k = max(1, round(L / 13)); st = []
            for i in range(k + 1):
                for o in (0, 2, -2, 4, -4):
                    t = min(1, max(0, (L * i / k + o) / L)); x, y = p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t
                    if min((usek(x, y, *a, *b) for P_ in KO for a, b in zip(P_, P_[1:])), default=99) > 4.2: st.append(round(L * t, 1)); break
            PO.append([*p, *q, dm(min(g + 12, max(g + 4.5, m))), dm(g), st])
    Q = Osi(A, J, K_UH, -150, 120, -135, 75, K_LA, K_LO); qm = lambda *q: float(np.median(Q(Q.Z, *q))); KN = round(float(np.percentile(Q(Q.Z, -70, 5, -20, 30), 10)), 1); KT = [[*q, round((qm(q[0] + 1, q[1] - 1, q[2] + 1, q[3] - 1) - KN) * 10), Q.farba(*q)] for q in KOTOL]; PS = []
    for a, b, c_, d in PASY: f = lambda t: float(Q(Q.Z, a + (c_ - a) * t - 1.5, a + (c_ - a) * t + 1.5, b + (d - b) * t - 1.5, b + (d - b) * t + 1.5).max()); PS.append([a, b, c_, d, round((f(.12) - KN) * 10), round((f(.88) - KN) * 10)])
    HL = [[max(0, round((float(np.percentile(Q(Q.Z, u - 3, u + 3, v - 3, v + 3), 40)) - KN) * 10)) for u in range(-48, -12, 6)] for v in range(-88, -58, 6)] + [[0] * 6]
    print('kotolňa zem', KN, KT, PS, HL, 'vodojem', round(float(Q(Q.Z, -81, -74, -6, 2).max()) - KN, 1), 'komín', round(float(Q(Q.Z, 27, 36, -5, 5).max()) - KN, 1)); KS = []
    print('potrubie', PO); K = [q[:4] for q in HALY]; sk = [[218, 35], [302, 56], [-258, -58], [-270, -58]]; ost = []  # tieto sú v mape domy, v skutočnosti dvor s autami, skládka a plocha pod žeriavom
    def bod(P):
        m = np.zeros(Z.shape, np.uint8); cv2.fillPoly(m, [px(P)], 1); d = cv2.distanceTransform(m, cv2.DIST_L2, 3); y, x = np.unravel_index(d.argmax(), d.shape); return int(m.sum()), [int(x + S.u0), int(y + S.v0)], m
    HM = np.zeros(Z.shape, np.uint8)
    for a, b, c_, d in K: S(HM, a, b, c_, d)[:] = 1
    for P in BU:
        if not any(-560 < u < 300 and -130 < v < 222 for u, v in P): continue
        n, p, m = bod(P)
        if n > 5 and (m & HM).sum() > .35 * n and p not in sk: sk.append(p)
        elif n > 5: ost.append(p)
    for P in BG:
        R = [Q.uv(*p) for p in P]; m = [sum(p[i] for p in R) / len(R) for i in (0, 1)]
        if any(a - 3 < m[0] < b + 3 and c_ - 3 < m[1] < d + 3 for a, b, c_, d in KOTOL) or -120 < m[0] < -15 and -105 < m[1] < -30:
            if [round(v) for v in m] not in KS: KS.append([round(v) for v in m])
    print('kotolňa skryť', KS, 'koľaje', [[tuple(round(v) for v in Q.uv(*p)) for p in P[::4]] for P in KG if any(-150 < Q.uv(*p)[0] < 60 and -125 < Q.uv(*p)[1] < 40 for p in P)])
    print('skryté domy', len(sk), 'ostáva z mapy', ost); json.dump({'c': list(map(float, c))}, open('/tmp/kostoly/zosv-zem.json', 'w'))
    if sys.argv[1:2] == ['nahlad']:
        N = np.zeros_like(Z)
        for h in H:
            S(N, *h[:4])[:] = (h[6] - h[7]) / 10
            for s in h[10]: S(N, *s[:4])[:] = (s[4] - h[7]) / 10
        f = lambda X: cv2.applyColorMap((np.clip(X / 22, 0, 1) * 255).astype(np.uint8), cv2.COLORMAP_TURBO); cv2.imwrite(sys.argv[2], np.vstack([f(Z - NM), f(N)])); return
    F_ = TU + '/../src/modely/stavby/udaje-vrutky-opravovne.js'
    open(F_, 'w').write('// Vytvára tools/vrutky-opravovne.py z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a mapy (© prispievatelia OpenStreetMap, ODbL). Výšky v dm nad NM. H = haly [u0, u1, v0, v1, strecha, odkvap, hrebeň, zem, farba, brány [strana 0 západ 1 východ, v] alebo 0, svetlíky], V = výšková budova, P = potrubné mosty, S = domy z mapy na skrytie, K = kotolňa vo vlastných osiach (KN = zem, KP = pásové mosty, KH = hromada uhlia po 6 m, KS = domy na skrytie). Neupravovať ručne.\nexport const NM = %s, H = %s,\n  V = %s, P = %s, S = %s,\n  KN = %s, K = %s, KP = %s, KH = %s, KS = %s;\n' % (NM, json.dumps(H, separators=(',', ':')), json.dumps(V), json.dumps(PO, separators=(',', ':')), json.dumps(sk, separators=(',', ':')), KN, *(json.dumps(q, separators=(',', ':')) for q in (KT, PS, HL, KS)))); print(os.path.getsize(F_), 'B')


if __name__ == '__main__': snimka() if sys.argv[1:2] == ['snimka'] else main()
