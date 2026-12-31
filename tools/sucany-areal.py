#!/usr/bin/env python3
"""Areál Prefa Sučany: haly, krytý sklad, žeriavové dráhy, štrkovňa a pásové dopravníky ponad trať, údaje pre src/modely/stavby/sucany-areal.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech a pôdorysy: Ortofotomozaika SR 2018 (© GKÚ Bratislava, NLC, CC BY 4.0).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py suc 49.0995 19.0035 900 650      výšky po 1 m do /tmp/kostoly/suc.npy
  3. python3 tools/sucany-areal.py snimka                           letecká snímka zo štyroch mapových listov do /tmp/kostoly/suc-celok.jpg (asi 3 minúty)
  4. python3 tools/sucany-areal.py nahlad /tmp/obr                  výšky a snímka v osiach areálu s mriežkou po 50 m
     python3 tools/sucany-areal.py                                  zapíše src/modely/stavby/udaje-sucany-areal.js
Osi areálu: u na východ pozdĺž hál, v na juh, stred a otočenie nižšie."""
import json, math, os, sys
import numpy as np, cv2
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU); import letecke
W = os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/'; RX, RY = 900, 650
LA0, LO0 = 49.1006, 19.0085; UH = 3.9; U0, U1, V0, V1 = -390, 330, -330, 180
KZ = 111200.0; KX = 111320 * math.cos(math.radians(LA0)); C, S = math.cos(math.radians(UH)), math.sin(math.radians(UH))
T = letecke.tr(); CX, CY = map(int, T.transform(19.0035, 49.0995))


def snimka():
    x, y = CX, CY; E = {(k, m): v for k, m, v in json.load(open(W + 'tfw.json'))}; Z = json.load(open(W + 'zip.json')); M = np.zeros((8 * RY, 8 * RX, 3), np.uint8)
    for k in Z:
        for l in Z[k]:
            v = E.get((k, l[0][:-4])) if l[0].endswith('.tif') else None
            if not v or v[4] > x + RX or v[4] + 2500 < x - RX or v[5] < y - RY or v[5] - 2000 > y + RY: continue
            im = cv2.imdecode(np.frombuffer(letecke.clen(k, l), np.uint8), 1); s = v[0]; ox = round((v[4] - s / 2 - (x - RX)) / s); oy = round(((y + RY) - (v[5] - v[3] / 2)) / s); h, w = im.shape[:2]
            a, b, c, d = max(0, ox), min(M.shape[1], ox + w), max(0, oy), min(M.shape[0], oy + h); P = im[c - oy:d - oy, a - ox:b - ox]; m = P.any(2); M[c:d, a:b][m] = P[m]
    cv2.imwrite(W + 'suc-celok.jpg', M, [1, 92]); print('snímka pokrýva', M.any(2).mean())


def rez(src, k):
    """výrez v osiach areálu, k bodov na meter"""
    u, v = np.meshgrid(np.arange(U0, U1, 1 / k) + .5 / k, np.arange(V0, V1, 1 / k) + .5 / k); x, z = u * C - v * S, u * S + v * C
    X, Y = T.transform((LO0 + x / KX).ravel(), (LA0 - z / KZ).ravel()); m = src.shape[1] / (2 * RX)
    return cv2.remap(src, ((np.array(X).reshape(u.shape) - CX + RX) * m - .5).astype(np.float32), ((CY + RY - np.array(Y).reshape(u.shape)) * m - .5).astype(np.float32), cv2.INTER_LINEAR if src.ndim == 3 else cv2.INTER_NEAREST)


def kolaje():
    o = []; q = json.load(open(TU + '/../assets/siet/-4_-1.json'))['e']
    for e in q:
        p = e['p']; x, y = p[0], p[1]; P = [(x, y)]
        for i in range(2, len(p), 2): x += p[i]; y += p[i + 1]; P.append((x, y))
        f = lambda lo, la: ((lo - LO0) * KX, (LA0 - la) * KZ)
        o.append([(a * C + b * S, -a * S + b * C) for a, b in (f(a / 1e7, b / 1e7) for a, b in P)])
    return o


def nahlad(kam):
    A = np.nan_to_num(np.load(W + 'suc.npy'), nan=394).astype(np.float32); k = 2.7; H = rez(A, k) - 394; J = rez(cv2.imread(W + 'suc-celok.jpg'), k); I = cv2.applyColorMap((np.clip(H / 32, 0, 1) * 255).astype(np.uint8), cv2.COLORMAP_TURBO); os.makedirs(kam, exist_ok=True)
    for n, M in (('vysky', I), ('snimka', J)):
        for u in range(U0 // 50 * 50 + 50, U1, 50): x = int((u - U0) * k); cv2.line(M, (x, 0), (x, len(M)), (120, 120, 120), 1); cv2.putText(M, str(u), (x + 2, 10), 0, .38, (255, 255, 255), 1)
        for v in range(V0 // 50 * 50 + 50, V1, 50): y = int((v - V0) * k); cv2.line(M, (0, y), (M.shape[1], y), (120, 120, 120), 1); cv2.putText(M, str(v), (2, y + 12), 0, .38, (255, 255, 255), 1)
        for P in kolaje(): cv2.polylines(M, [np.array([((u - U0) * k, (v - V0) * k) for u, v in P]).round().astype(np.int32)], False, (0, 0, 255), 1)
        cv2.imwrite(kam + '/' + n + '.png', M)


# časti areálu [názov, u0, u1, v0, v1]; každá je samostatná stavba, aby sa ďaleké nekreslili
CASTI = [['štrkovňa', -345, -150, -330, -184], ['dlažba a rúry', -385, -150, -150, 40], ['sklad a žeriavy', -150, -2, -138, 58], ['výrobná hala', -2, 168, -150, 40], ['kotolňa a remíza', 168, 262, -150, 0], ['kancelárie', -300, -10, 58, 140]]
# haly [u0, u1, v0, v1, druh, otvory pre koľaj [v0, v1]…]; druh: 0 rovná strecha, 1 sedlo s hrebeňom pozdĺž v, 2 rady svetlíkov, 3 veža, 4 drobná stavba
HALY = [[-295, -257, -110, -86, 0], [-295, -276, -86, -80, 0], [-257, -226, -107, -88, 0], [-320, -295, -109, -99, 3], [-305, -295, -99, -95, 3], [-296, -254, -146, -131, 4], [-200, -194.5, -100, -89.5, 3],
        [-184.5, -162, -123, -36, 1], [-194.5, -184.5, -83, -36, 0], [-162, -151, -113, -36, 0], [-305, -244.5, -23, -10, 4], [-269, -255, -2, 11, 4], [-297, -277, 12, 26, 4], [-226, -201, -23, -11, 4], [-201, -181.5, -23, -11, 4], [-380, -366, -62, -37, 4],
        [-128, -66, 5, 43, 2], [11.5, 120, -109, -18, 2], [120, 136.5, -109, -90, 0], [107.5, 120, -75, -56, 3], [120, 157.5, -90, 18, 2], [136.5, 157, -127.3, -90, 0, [-122.6, -116.2]], [157, 166, -117, -97, 4], [18, 120, -18, -9, 4], [18, 25, -9, 2, 4], [54, 61, -9, 2, 4], [12, 68, 2, 16, 4],
        [171, 191, -81, -67, 0], [171, 186, -67, -16, 0], [186, 191.5, -65, -36, 4], [186, 214, -36, -20, 3], [236.4, 256.4, -135, -9, 0, [-131.8, -117.2]], [189, 209, -146.4, -135, 4, [-143.4, -137.2]],
        [-105, -86, 73, 103, 4], [-86, -66, 66, 87, 4], [-99, -84, 103, 116, 4], [-86, -40, 87, 100, 4], [-40, -17, 84, 103, 4], [-295, -222.5, 72, 84, 4], [-238, -194, 113, 135, 4], [-297, -281, -318, -300, 3], [-314, -305.5, -268, -258, 4]]
# kryté pásové dopravníky [u, v] po zlomoch; výšku dá laser
PASY = [[[-292, -300], [-292, -222]], [[-292, -219], [-189, -219]], [[-281, -312], [-226, -310]], [[-315, -256], [-313, -104]], [[-156, -219], [-155, -137]], [[-155, -136.5], [112, -139]], [[-155, -136.5], [-191.5, -135.5]], [[-191.5, -135.5], [-191, -98]], [[112, -139], [113, -72]]]
DRAHY = [-127, -97.5, -68, -38.5, -8]


def main():
    Z = rez(cv2.medianBlur(np.nan_to_num(np.load(W + 'suc.npy'), nan=394).astype(np.float32), 3), 1); J = rez(cv2.imread(W + 'suc-celok.jpg'), 1); i = lambda u: int(round(u - U0)); j = lambda v: int(round(v - V0)); von = []
    m = np.zeros(Z.shape, np.uint8)
    for q in HALY: m[j(q[2] - 4):j(q[3] + 4), i(q[0] - 4):i(q[1] + 4)] = 1
    e = cv2.erode(cv2.medianBlur(Z, 5), np.ones((21, 21))); m[(Z - e > 3) & (cv2.erode(Z, np.ones((61, 61))) + 5 < Z)] = 1; r = (m == 0).astype(np.float32); f = lambda X: cv2.GaussianBlur(X, (0, 0), 30); zem = f(e * r) / np.maximum(f(r), 1e-6); g = lambda u, v: float(zem[j(v), i(u)]); farba = lambda P: '%02x%02x%02x' % tuple(int(min(255, max(0, q))) for q in (np.median(P.reshape(-1, 3), 0)[::-1] * (1.13, .97, 1.02)))
    kde = lambda u, v: next((n for n, c in enumerate(CASTI) if c[1] <= u < c[2] and c[3] <= v < c[4]), None)
    for n, a, b, c, d in CASTI: von.append({'n': n, 'o': [a, b, c, d], 'nm': round(g((a + b) / 2, (c + d) / 2), 1), 'h': [], 'd': []})
    for q in HALY:
        a, b, c, d = q[:4]; P = Z[j(c) + 1:j(d) - 1, i(a) + 1:i(b) - 1]; o = von[kde((a + b) / 2, (c + d) / 2)]; z = g((a + b) / 2, (c + d) / 2); w = P.shape[1]
        h, r = (float(np.percentile(P[:, :3], 50)), float(np.median(P[:, w // 2 - 1:w // 2 + 2]))) if q[4] == 1 else (float(np.median(P)), 0.)
        o['h'].append([a, b, c, d, q[4], round(h - o['nm'], 1), round(z - o['nm'], 1), farba(J[j(c) + 2:j(d) - 2, i(a) + 2:i(b) - 2]), round(r - o['nm'], 1) if q[4] == 1 else 0, *q[5:]]); print(q[:5], 'výška', round(h - z, 1), 'hrebeň', round(r - z, 1) if r else '')
    # pás patrí časti, v ktorej sa začína; výšky po 12 m z najvyššieho miesta naprieč
    for P in PASY:
        (a, c), (b, d) = P; L = math.dist(*P); n = max(2, round(L / 12)); o = von[kde(a, c) if kde(a, c) is not None else 1]; H = []; t_ = np.linspace(0, 1, n + 1)
        for t in t_: u, v = a + (b - a) * min(.97, max(.03, t)), c + (d - c) * min(.97, max(.03, t)); H.append(float(np.median([Z[j(v + e) - 2:j(v + e) + 3, i(u + e) - 2:i(u + e) + 3].max() for e in (-1, 0, 1)])))
        if P[0][1] == -300: H[0] = min(H[0], H[1] - 3)
        A = np.polyfit(t_, H, 1); H = [float(np.polyval(A, t)) for t in t_] if np.abs(np.polyval(A, t_) - H).max() < 2.5 else H
        o['d'].append([[round(a + (b - a) * t, 1), round(c + (d - c) * t, 1), round(h - o['nm'], 1), round(g(a + (b - a) * t, c + (d - c) * t) - o['nm'], 1)] for t, h in zip(t_, H)]); print('pás', P, [round(h - g(a, c), 1) for h in H])
    # haldy štrku ako sieť po 5 m bez dopravníkov
    H = cv2.morphologyEx(Z, cv2.MORPH_OPEN, np.ones((9, 9))); S = 5; X = list(range(-325, -164, S)); Y = list(range(-292, -186, S)); o = von[0]; o['k'] = [X[0], Y[0], S, len(X), [max(0, round((float(H[j(v), i(u)]) - g(u, v)) * 10)) for v in Y for u in X]]; print('haldy do', max(o['k'][4]) / 10)
    K = [float(np.median([Z[j(v) - 1:j(v) + 2, i(u) - 2:i(u) + 3].max() for v in range(-105, -5, 4)])) for u in DRAHY]; von[2]['z'] = [DRAHY, [round(h - von[2]['nm'], 1) for h in K]]; print('dráhy', K, 'zem', [o['nm'] for o in von])
    F_ = TU + '/../src/modely/stavby/udaje-sucany-areal.js'; open(F_, 'w').write('// Vytvára tools/sucany-areal.py z laserového merania (© ÚGKK SR, CC BY 4.0) a leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0). Neupravovať ručne.\n// n = názov, o = rozsah, nm = zem v m n. m.; výšky sú v metroch nad nm. h = haly [u0, u1, v0, v1, druh, strecha, zem, farba strechy, hrebeň, otvor pre koľaj], d = pásové dopravníky [u, v, vrch, zem], k = haldy štrku (dm), z = žeriavové dráhy.\nexport const O = ' + json.dumps(von, separators=(',', ':')) + ';\n'); print(os.path.getsize(F_), 'B')


if __name__ == '__main__':
    r = sys.argv[1:2]
    snimka() if r == ['snimka'] else nahlad(sys.argv[2]) if r == ['nahlad'] else main()
