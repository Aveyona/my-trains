#!/usr/bin/env python3
"""Drevársky závod v Pezinku (bývalý drevokombinát pri stanici): haly so skutočnou výškou a farbou strechy, svetlíky, stĺpy zbúranej haly, steny z kmeňov, halda triesok, sklad dreva a odstavné plochy áut. Údaje pre src/modely/stavby/pezinok-areal.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech a obsadenie plôch: Ortofotomozaika SR 2017 (© GKÚ Bratislava, NLC, CC BY 4.0). Obrysy domov na skrytie: © prispievatelia OpenStreetMap (ODbL).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py pk 48.2760 17.2650 650 650   výšky po 1 m do /tmp/kostoly/pk.npy
  3. python3 tools/pezinok-areal.py snimka                      letecká snímka do /tmp/kostoly/pk-celok.jpg
  4. python3 tools/pezinok-areal.py                             zapíše src/modely/stavby/udaje-pezinok-areal.js
Osi areálu: u na východ popri trati, v na juh, stred 48.2760, 17.2650, otočenie -27°. Pôdorysy a svetlíky sú odčítané ručne zo snímky a z merania, výšky, zem a farby počíta program."""
import importlib.util, json, math, os, sys
import numpy as np, cv2
TU = os.path.dirname(os.path.abspath(__file__)); s = importlib.util.spec_from_file_location('svit', TU + '/svit-areal.py'); S = importlib.util.module_from_spec(s); s.loader.exec_module(S)
S.LA0, S.LO0, S.RX, S.RY = 48.2760, 17.2650, 650, 650; S.CX, S.CY = map(int, S.T.transform(S.LO0, S.LA0)); S.KX = 111320 * math.cos(math.radians(S.LA0)); S.C, S.S = math.cos(math.radians(-27)), math.sin(math.radians(-27)); S.U0, S.U1, S.V0, S.V1 = -260, 620, -350, 330; W = S.W
# haly [u0, u1, v0, v1]; časť areálu: 0 južné haly, 1 východné haly, 2 kotolňa, 3 plochy so žeriavom a halou, 4 sklad dreva a stĺpy, 5 severný závod
HALY = [
    [[97, 360, 62, 127], [97, 134, 80, 118], [97, 134, 118, 127], [240, 255, 69, 127], [300, 315, 80, 118], [262, 295, 11, 49], [295, 360, 11, 49], [360, 398, 11, 130], [398, 416, 82, 104]],
    [[441, 480, -63, -19], [480, 600, -63, -25], [480, 600, -25, -17]],
    [[20, 57, 183, 198], [20, 64, 175, 183], [28, 57, 165, 175], [20, 70, 160, 205]],
    [[96, 164, -67, -30], [90, 164, -75, -67]],
    [[19, 49, -55, -37]],
    [[203, 254, -291, -246], [254, 389, -295, -244], [268, 327, -325, -295], [276, 398, -205, -167], [350, 378, -244, -205], [216, 255, -195, -175], [155, 169, -287, -247], [159, 170, -247, -190], [90, 142, -206, -185], [96, 111, -200, -173]],
]
OBLUK = [[429, 480, 11, 49], [-177, -142, 7.5, 25]]  # biela oblúková hala (hrebeň pozdĺž u) a sivá hala so sedlom
SVET = [[*(u - 2.3, u + 2.3), 65, 78.5] for u in np.arange(109.2, 236, 12.02)] + [[u - 2.3, u + 2.3, 80.5, 117.6] for u in np.arange(145.3, 236, 12.02)] + [[u - 2.3, u + 2.3, 65, 78.4] for u in np.arange(265, 352, 12.04)] + [[u - 2.3, u + 2.3, 80.6, 117.6] for u in (265, 277, 289.2, 325.2, 337.2, 349.2)] \
    + [[u - 2.4, u + 2.4, 12.6, 47.6] for u in (301.2, 313.2, 325.3, 337.3, 349.3)] + [[361.5, 397, v - 2.3, v + 2.3] for v in (24.6, 36, 48, 69, 81, 93.2, 105.3, 117.2)] + [[u, u + 12, v - 2.2, v + 2.2] for u in (99.2, 116.8) for v in (87.2, 99, 111.3)] \
    + [[u - 2.4, u + 2.4, -56.6, -31.8] for u in (451.9, 469.7)] + [[a, b, v - 1.9, v + 1.9] for v in (-56, -44.3, -32.4) for a, b in ((485.3, 533.6), (539.8, 594.5))] + [[u - 1.5, u + 1.5, -65.5, -31.5] for u in (110, 122, 134, 146, 158)]
STLPY = [[u, v] for u in (-64.5, -45, -25, -5, 15) for v in (-75, -54, -42, -30, -18, -6)] + [[u, v] for u in (-45, -25, -5, 15) for v in (18, 30, 42)] + [[-64.5, v] for v in (60.4, 84, 108, 120, 132)] + [[-44.5, v] for v in (84, 96, 120, 132)] + [[u, v] for u in (35, 55) for v in (60.4, 72.4, 84, 96.4, 108.4, 120.4, 132)]
# kopy a steny z kmeňov [u, v, dĺžka radu, dĺžka kmeňov, smer]
KOPY = [[-7, 7.7, 83, 4.4, 0], [37, 27.5, 43, 5, 90], [-66, 33, 28, 5, 90], [-43, 46.7, 42, 4.4, 0], [15, 46.7, 38, 4.4, 0], [-126.4, -42.8, 15.5, 5, 0], [-125, -35, 9, 5, 90], [-96.5, -26.8, 9, 4.6, 0], [-97.3, -21.4, 11, 4.6, 0], [-146, -12, 8.5, 5.5, 90], [-169, -9.4, 12, 4.6, 0], [-104, -9, 12, 5, 0], [-203, -8.8, 5, 4, 90], [-184, -8.3, 8, 4, 0], [-44, 64, 9, 8, 90]]
HALDA = [-60, 32, 12, 44, 4]  # triesky a zvyšky dreva medzi stenami z kmeňov
AUTA = [[172, 262, -128.6, -84.5], [262, 411, -128.6, -84.5], [192, 262, -71.6, -11], [262, 411, -56, -11]]


def main():
    Z = S.rez(cv2.medianBlur(np.nan_to_num(np.load(W + 'pk.npy'), nan=145).astype(np.float32), 3), 1); J = S.rez(cv2.imread(W + 'pk-celok.jpg'), 1); R = lambda M, a, b, c, d: M[int(round(c - S.V0)):int(round(d - S.V0)), int(round(a - S.U0)):int(round(b - S.U0))]; NM = 145.4; dm = lambda h: round((float(h) - NM) * 10)
    far = lambda *q: '%02x%02x%02x' % tuple(int(min(255, k)) for k in np.median(R(J, *q).reshape(-1, 3), 0)[::-1]); zem = lambda a, b, c, d: float(np.percentile(R(Z, a - 7, b + 7, c - 7, d + 7), 3)); O = []; vs = [q for c in HALY for q in c]
    for c in HALY:
        o = []
        for k in c:
            m = R(Z, k[0] + 1, k[1] - 1, k[2] + 1, k[3] - 1).copy()
            for q in vs:  # vyššia nadstavba stojaca na hale sa do výšky haly neráta
                if q is not k and q[0] >= k[0] and q[1] <= k[1] and q[2] >= k[2] and q[3] <= k[3]: yy, xx = np.mgrid[0:m.shape[0], 0:m.shape[1]]; m[(xx + k[0] + 1 >= q[0]) & (xx + k[0] + 1 <= q[1]) & (yy + k[2] + 1 >= q[2]) & (yy + k[2] + 1 <= q[3])] = np.nan
            h = float(np.nanpercentile(m, 45)); g = max(zem(*k), 145.0); o.append([*k, dm(h), dm(g), far(k[0] + 1, k[1] - 1, k[2] + 1, k[3] - 1)]); print(o[-1][:4], 'výška', round(h - g, 1), o[-1][6])
        O.append(o)
    N = []
    for q in SVET:
        h = max((k for c in O for k in c if k[0] - 1 <= (q[0] + q[1]) / 2 <= k[1] + 1 and k[2] - 1 <= (q[2] + q[3]) / 2 <= k[3] + 1), key=lambda k: k[4]); N.append([*(round(float(t), 1) for t in q), max(h[4] + 9, min(h[4] + 32, dm(np.percentile(R(Z, *q), 92)))), h[4]])
    E = [[*k, dm(np.percentile(R(Z, k[0] + 2, k[1] - 2, k[2] + 1, k[2] + 3), 50)), dm(np.percentile(R(Z, k[0] + 3, k[1] - 3, (k[2] + k[3]) / 2 - 1, (k[2] + k[3]) / 2 + 2), 60)), dm(zem(*k)), far(k[0] + 2, k[1] - 2, k[2] + 2, k[3] - 2)] for k in OBLUK]; print('oblúk, sedlo', E)
    K = []
    for u, v, L, l, r in KOPY:
        a, b = ((l, L) if r else (L, l)); P = R(Z, u - a / 2, u + a / 2, v - b / 2, v + b / 2); g = float(np.percentile(R(Z, u - a / 2 - 4, u + a / 2 + 4, v - b / 2 - 4, v + b / 2 + 4), 5)); h = float(np.percentile(P, 75)) - g; K.append([u, v, L, l, 1.571 if r else 0, round(min(5, max(1.6, h)), 1), dm(g)])
    a, b, c, d, k = HALDA; HA = [[max(0, dm(np.median(R(Z, u - 1.5, u + 2.5, v - 1.5, v + 2.5)))) for u in range(a, b + 1, k)] for v in range(c, d + 1, k)]
    A = []; ZE = cv2.erode(Z, np.ones((15, 15)))
    for a, b, c, d in AUTA:
        for v in np.arange(c, d, 2.6):
            t = ''
            for u in np.arange(a, b - 4, 4.65): p, q = R(Z, u + 1, u + 4, v - .6, v + .9), R(ZE, u + 1, u + 4, v - .6, v + .9); w = float(np.median(p - q)); t += '1' if .9 < w < 2.6 else '0'
            A.append([a, round(float(v), 1), dm(np.median(q)), t])
    print('áut', sum(q[3].count('1') for q in A), 'svetlíkov', len(N), 'kôp', K)
    import inspect; src = inspect.getsource(S.budovy).replace('range(9109, 9111 + 1)', 'range(8976, 8979)').replace('range(5621, 5623 + 1)', 'range(5675, 5678)'); exec(src, S.__dict__); BU = S.budovy(); sk = []; M = np.zeros(Z.shape, np.uint8)
    for k in vs + OBLUK: R(M, *k)[:] = 1
    for P in BU:
        m = np.zeros(Z.shape, np.uint8); cv2.fillPoly(m, [(np.array(P) - (S.U0, S.V0)).round().astype(np.int32)], 1); n = int(m.sum())
        if n > 5 and (m & M).sum() > .3 * n: d = cv2.distanceTransform(cv2.copyMakeBorder(m, 1, 1, 1, 1, cv2.BORDER_CONSTANT), cv2.DIST_L2, 3); y, x = np.unravel_index(d.argmax(), d.shape); sk.append([int(x - 1 + S.U0), int(y - 1 + S.V0)])
        elif n > 5: q = np.mean(P, 0); print('ostáva z mapy', q.round(), n)
    print('skrytých domov', len(sk)); j = json.dumps; F = TU + '/../src/modely/stavby/udaje-pezinok-areal.js'
    open(F, 'w').write('// Vytvára tools/pezinok-areal.py z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a mapy (© prispievatelia OpenStreetMap, ODbL). Výšky v dm nad nm. o = časti areálu s halami [u0, u1, v0, v1, strecha, zem, farba], n = svetlíky [u0, u1, v0, v1, hrebeň, strecha], e = oblúková a sedlová hala [.., odkvap, hrebeň, zem, farba], k = kopy kmeňov [u, v, dĺžka radu, dĺžka kmeňov, smer, výška v m, zem], h = halda [u0, v0, krok, výšky], a = rady áut [u, v, zem, obsadenie], t = betónové stĺpy, s = domy z mapy na skrytie. Neupravovať ručne.\nexport const D = ' + j({'nm': NM, 'o': O, 'n': N, 'e': E, 'k': K, 'h': [HALDA[0], HALDA[2], HALDA[4], HA], 'a': A, 't': STLPY, 's': sk}, separators=(',', ':')) + ';\n'); print(os.path.getsize(F), 'B')


if __name__ == '__main__': (lambda: (S.snimka(), os.replace(W + 'svit-celok.jpg', W + 'pk-celok.jpg')))() if sys.argv[1:2] == ['snimka'] else main()
