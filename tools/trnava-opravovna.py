#!/usr/bin/env python3
"""Opravovňa vozňov v Trnave (dielne z rokov 1922 až 1924, veľká hala po roku 1968): haly so skutočnou výškou a farbou strechy, žeriavová dráha a posuvne. Údaje pre src/modely/stavby/trnava-opravovna.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR 2017 (© GKÚ Bratislava, NLC, CC BY 4.0). Obrysy domov a koľaje: © prispievatelia OpenStreetMap (ODbL).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py zostt 48.3728 17.6065 700 600   výšky po 1 m do /tmp/kostoly/zostt.npy
  3. python3 tools/trnava-opravovna.py snimka                      letecká snímka do /tmp/kostoly/zostt-celok.jpg
  4. python3 tools/trnava-opravovna.py                             zapíše src/modely/stavby/udaje-trnava-opravovna.js
     python3 tools/trnava-opravovna.py nahlad /tmp/obr.png         obrázok: namerané výšky a haly pod sebou
Osi areálu: u na východ popri trati, v na juh, stred 48.3710, 17.6085, otočenie -18,5°.
Pôdorysy sú v tabuľke HALY ručne z toho istého merania, výšky, zem, farby a brány pri koľajach počíta program. Ostatné budovy areálu kreslí hra z mapy."""
import glob, gzip, json, math, os, sys, urllib.request
import numpy as np, cv2
from concurrent.futures import ThreadPoolExecutor
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU); import letecke
W = os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/'; LAS, LOS, RX, RY = 48.3728, 17.6065, 700, 600; LA0, LO0, UH = 48.3710, 17.6085, -18.5
KZ = 111200.0; KX = 111320 * math.cos(math.radians(LA0)); T = letecke.tr(); CX, CY = map(int, T.transform(LOS, LAS)); C, S = math.cos(math.radians(UH)), math.sin(math.radians(UH)); U0, U1, V0, V1 = -300, 260, -200, 340
# strecha: p = plochá, uN / vN = N sediel s hrebeňom pozdĺž u alebo v, o = oblúk pozdĺž v, r = plochá s radom N priečnych hrebeňových svetlíkov pozdĺž v
HALY = [
    # veľká hala s prístavbami
    [-62, 221, -138, -97, 'r24'], [-62, 221, -97, -55, 'r24'], [-62, 221, -55, -13, 'r24'], [-62, 221, -13, 27, 'r24'],
    [-84, -37, -169, -138, 'p'], [-37, -8, -169, -138, 'p'], [-8, 25, -169, -138, 'p'], [25, 32, -169, -138, 'p'], [89, 116, -147, -138, 'p'], [116, 162, -148, -138, 'p'],
    [-84, -62, -138, -60, 'p'], [-84, -62, -60, -42, 'p'], [-84, -62, -42, 38, 'p'], [-62, 88, 27, 39, 'p'], [88, 119, 27, 47, 'p'], [119, 183, 27, 39, 'p'], [183, 221, 27, 39, 'p'],
    # staré dielne pri trati: červené sedlové strechy, biela oblúková loď, plechové oblúky a vysoká loď so žeriavom
    [-77, -46, 180, 262, 'v2'], [-46, -31, 172, 271, 'v1'], [-31, 14, 178, 264, 'v3'], [14, 45, 156, 237, 'o'], [14, 45, 237, 264, 'v2'], [28, 45, 264, 280, 'v1'], [45, 73, 165, 280, 'v2'], [73, 93, 159, 285, 'o'], [93, 117, 165, 285, 's15'], [122, 142, 153, 300, 'v1'], [142, 153, 165, 238, 'p'], [145, 165, 250, 292, 'p'],
    # nová biela hala pri hlavnej trati
    [-89, 3, 293, 323, 'p'],
]
NADST = [-31, 14, 208, 224]  # strojovňa na streche starých dielní
DRAHA = [170, 196, 152, 300]  # žeriavová dráha: os stĺpov u, u a rozsah v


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
    cv2.imwrite(W + 'zostt-celok.jpg', M, [1, 92]); print('snímka pokrýva', M.any(2).mean())


def vyrez(M, i):
    """výrez v osiach areálu, mriežka 1 m"""
    u, v = np.meshgrid(np.arange(U0, U1) + .5, np.arange(V0, V1) + .5); x, z = u * C - v * S, u * S + v * C; X, Y = T.transform((LO0 + x / KX).ravel(), (LA0 - z / KZ).ravel()); k = M.shape[1] / (2 * RX)
    return cv2.remap(M, ((np.array(X).reshape(u.shape) - CX + RX) * k - .5).astype(np.float32), ((CY + RY - np.array(Y).reshape(u.shape)) * k - .5).astype(np.float32), i)


def uv(lo, la): x, z = (lo - LO0) * KX, (LA0 - la) * KZ; return x * C + z * S, -x * S + z * C


def domy():
    import mapbox_vector_tile as mvt
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; o = []
    for y in (5669, 5670):
        d = g(U.replace('{z}', '14').replace('{x}', '8993').replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d)['building']; e = d['extent']
        for f in d['features']:
            q = f['geometry']['coordinates']
            for P in [q] if f['geometry']['type'] == 'Polygon' else q: o.append([uv((8993 + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))) for p in P[0]])
    return o


def kolaje():
    o = []
    for f in glob.glob(TU + '/../assets/siet/*_*.json'):
        for e in json.load(open(f)).get('e', []):
            p = e['p']; x, y = p[0], p[1]
            if abs(x / 1e7 - LO0) > .03 or abs(y / 1e7 - LA0) > .02: continue
            P = [uv(x / 1e7, y / 1e7)]
            for i in range(2, len(p), 2): x += p[i]; y += p[i + 1]; P.append(uv(x / 1e7, y / 1e7))
            o.append(P)
    return o


def main():
    Z = vyrez(cv2.medianBlur(np.nan_to_num(np.load(W + 'zostt.npy'), nan=153).astype(np.float32), 3), 0); J = vyrez(cv2.imread(W + 'zostt-celok.jpg'), 1); KO = kolaje(); BU = domy(); R = lambda M, a, b, c, d: M[int(c - V0):int(d - V0), int(a - U0):int(b - U0)]
    NM = round(float(np.percentile(R(Z, -130, 200, -100, 300), 4)), 1); dm = lambda h: round((float(h) - NM) * 10); H = []
    far = lambda *q: '%02x%02x%02x' % tuple(int(min(255, k)) for k in np.median(R(J, *q).reshape(-1, 3), 0)[::-1])
    # zem = hladká rovina z najnižších bodov okolo hál
    e = cv2.erode(Z, np.ones((9, 9))); y, x = np.mgrid[0:Z.shape[0]:7, 0:Z.shape[1]:7]; z = e[y, x].ravel(); G = np.stack([x.ravel() * 0 + 1, x.ravel() / 300, y.ravel() / 300], -1); w = z < np.percentile(z, 60)
    for _ in range(8): c, *_r = np.linalg.lstsq(G[w], z[w], rcond=None); r = z - G @ c; w = np.abs(r) < max(.5, 1.5 * r[w].std())
    zem = lambda u, v: float(c @ (1, (u - U0) / 300, (v - V0) / 300)); print('nm', NM, 'zem', zem(0, 0), zem(-250, 200), zem(200, 200))
    for a, b, p, q, t in HALY:
        g = zem((a + b) / 2, (p + q) / 2); n = int(t[1:] or 1); A = R(Z, a + 1, b - 1, p + 1, q - 1); od = hr = float(np.median(A))
        if t[0] in 'vo':
            P = np.median(A, 0); K = len(P) / n; f = lambda s: float(np.median([P[min(len(P) - 1, max(0, int(K * (i + s))))] for i in range(n)])); od, hr = min(f(.06), f(.92)), max(f(.5), f(.42)); hr = max(hr, od + .8)
        elif t[0] == 's': od, hr = (float(np.percentile(A, k)) for k in (10, 92))
        elif t[0] == 'r': od, hr = float(np.percentile(A, 35)), float(np.percentile(A, 97))
        br = []; dnu = any(a + 4 < P[0] + (Q[0] - P[0]) * s < b - 4 and p + 1 < P[1] + (Q[1] - P[1]) * s < q - 1 for L in KO for P, Q in zip(L, L[1:]) for s in np.linspace(0, 1, 40))
        for L in KO:
            for P, Q in zip(L, L[1:]):
                for i, U in ((0, a), (1, b)):
                    if (P[0] - U) * (Q[0] - U) <= 0 and P[0] != Q[0]:
                        v = P[1] + (Q[1] - P[1]) * (U - P[0]) / (Q[0] - P[0])
                        if p + 1 < v < q - 1 and [i, round(v, 1)] not in br: br.append([i, round(v, 1)])
        H.append([a, b, p, q, t, dm(od), dm(hr), dm(g), far(a + 1, b - 1, p + 1, q - 1), sorted(br) if dnu else 0]); print(H[-1][:5], 'odkvap', round(od - g, 1), 'hrebeň', round(hr - g, 1), H[-1][8], 'brány', H[-1][9])
    a, b, p, q = NADST; N_ = [*NADST, dm(np.median(R(Z, a + 2, b - 2, p + 2, q - 2))), far(*NADST)]; a, b, p, q = DRAHA; D = [*DRAHA, dm(np.percentile(R(Z, a - 1, a + 2, p + 10, q - 10), 90)), dm(zem(a, 220))]; print('strojovňa', N_, 'dráha', D)
    M = np.zeros(Z.shape, np.uint8); sk = []; px = lambda P: (np.array(P) - (U0, V0)).round().astype(np.int32)
    for h in HALY: R(M, *h[:4])[:] = 1
    for P in BU:
        m = np.zeros(Z.shape, np.uint8); cv2.fillPoly(m, [px(P)], 1); n = int(m.sum())
        if n > 5 and (m & M).sum() > .4 * n:
            d = cv2.distanceTransform(cv2.copyMakeBorder(m, 1, 1, 1, 1, cv2.BORDER_CONSTANT), cv2.DIST_L2, 3); y, x = np.unravel_index(d.argmax(), d.shape); sk.append([int(x - 1 + U0), int(y - 1 + V0)])
    print('skryté domy z mapy', sk)
    if sys.argv[1:2] == ['nahlad']:
        N = np.zeros_like(Z)
        for h in H: R(N, *h[:4])[:] = (h[6] - h[7]) / 10
        f = lambda X: cv2.applyColorMap((np.clip(X / 22, 0, 1) * 255).astype(np.uint8), cv2.COLORMAP_TURBO); cv2.imwrite(sys.argv[2], np.hstack([f(Z - NM), f(N)])); return
    j = lambda q: json.dumps(q, separators=(',', ':')); F = TU + '/../src/modely/stavby/udaje-trnava-opravovna.js'
    open(F, 'w').write('// Vytvára tools/trnava-opravovna.py z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a mapy (© prispievatelia OpenStreetMap, ODbL). Výšky v dm nad NM. H = haly [u0, u1, v0, v1, strecha, odkvap, hrebeň, zem, farba, brány [strana 0 západ 1 východ, v] alebo 0], N = strojovňa na streche, D = žeriavová dráha [u, u, v0, v1, výška, zem], S = domy z mapy na skrytie. Neupravovať ručne.\nexport const NM = %s, H = %s,\n  N = %s, D = %s, S = %s;\n' % (NM, j(H), j(N_), j(D), j(sk))); print(os.path.getsize(F), 'B')


if __name__ == '__main__': snimka() if sys.argv[1:2] == ['snimka'] else main()
