#!/usr/bin/env python3
"""Žilina: papiereň (bývalá Celulózka) a tepláreň pri trati. Stavby ako kvádre a mnohouholníky so skutočnou výškou a farbou strechy, hromady uhlia ako výšková mriežka. Údaje pre src/modely/stavby/zilina-areal.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR (© GKÚ Bratislava, NLC, CC BY 4.0). Obrysy domov a koľaje: © prispievatelia OpenStreetMap (ODbL).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py zilina 49.2195 18.7655 900 750   výšky po 1 m do /tmp/kostoly/zilina.npy
  3. python3 tools/zilina-areal.py snimka                          letecká snímka do /tmp/kostoly/zilina-celok.jpg (asi dve minúty)
  4. python3 tools/zilina-areal.py                                 zapíše src/modely/stavby/udaje-zilina-areal.js
     python3 tools/zilina-areal.py nahlad /tmp/obr.png             obrázok: namerané výšky a model pod sebou
     python3 tools/zilina-areal.py zmeraj                          miery stavieb, ktoré kreslí ručný model
Osi areálu: u na východ, v na juh pozdĺž kotolne, stred 49.2195, 18.7655, otočenie 21°. Kváder: [u0, u1, v0, v1, strecha, farba], výška v dm nad nm bloku."""
import gzip, json, math, os, sys, urllib.request, glob
import numpy as np, cv2
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU); import letecke
from oceliarne import kvadre
W = os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/'; LA0, LO0, RX, RY = 49.2195, 18.7655, 900, 750
KX, KZ = 72710.0, 111200.0; UH = math.radians(21); C, S = math.cos(UH), math.sin(UH); U0, U1, V0, V1 = -450, 370, -260, 230
T = letecke.tr(); CX, CY = map(int, T.transform(LO0, LA0))
# bloky [meno, u0, u1, v0, v1]: jeden model na blok, kváder patrí tam, kde má stred
BLOKY = [['Tepláreň Žilina', -392, -205, -62, 200], ['Tepláreň Žilina, uhlie', -205, -107, -62, 200], ['Papiereň Žilina, sklad', -178, 262, -250, -150], ['Papiereň Žilina, západ', -178, 33, -150, 155], ['Papiereň Žilina, východ', 33, 262, -150, 155], ['Papiereň Žilina, čistiareň', 262, 360, -62, 195]]
# mnohouholníkové haly, ktoré by kvádre rozsekali na schody
POLY = [[[-83, -215], [-50, -232], [33, -232], [35, -230], [98, -230], [116, -218], [155, -202], [155, -153], [57, -153], [57, -168], [-83, -168]], [[40, -138], [163, -138], [183, -106], [183, -70], [137, -70], [137, -76], [40, -76]], [[-133, -195], [-123, -188], [-147, -151], [-158, -159]]]
# kreslí ručný model alebo tu budova nie je (komíny, guľová nádrž, silá, pásové mosty, prístrešok pri uhlí, rozvodňa, balíky papiera, stromy)
VYREZY = [[-240, -221, -22, 2], [-250, -237, 48, 66], [-386, -350, -52, -23], [-205, -107, -62, 230], [-22, 10, 112, 134], [45, 56, -25, -12], [82, 95, 27, 42], [-286, -219, -150, -65], [125, 262, -30, 76], [-279, -205, 12, 22], [165, 230, -178, -120], [262, 300, -62, 10], [-392, -340, 155, 200], [-340, -205, 155, 230], [262, 285, 60, 200], [-392, -384, 0, 40], [-392, -382, 48, 135], [304, 316, -52, -34], [-200, -178, -150, -62], [45, 62, -172, -154]]
HALDA = [-190, -112, 14, 200, 6]
# potrubné mosty: lomená čiara [u, v]; výšku dá laser
RURY = [[[-265, -49], [-190, -48], [-168, -55], [-102, -54]], [[-83, -76], [-83, -60]], [[-102, -20], [-102, -60], [15, -60], [15, 44], [38, 44]], [[33, -140], [33, -45], [220, -45]], [[33, -49], [290, -50]], [[41, -45], [41, 74], [50, 82], [104, 82]], [[125, -45], [125, -20]], [[104, 75], [291, 74]], [[291, -50], [291, 130]], [[265, -50], [265, -196]], [[-425, 53], [-337, 53]], [[-337, 53], [-337, 110]], [[-337, 53], [-337, -5]], [[8, 76], [38, 76]], [[41, 53], [118, 53]], [[-50, 128], [-20, 133], [15, 133], [15, 78]]]


def snimka():
    x, y = CX, CY; E = {(k, m): v for k, m, v in json.load(open(W + 'tfw.json'))}; Z = json.load(open(W + 'zip.json')); M = np.zeros((8 * RY // 2, 8 * RX // 2, 3), np.uint8); M = cv2.resize(M, (8 * RX, 8 * RY))
    for k in Z:
        for l in Z[k]:
            v = E.get((k, l[0][:-4])) if l[0].endswith('.tif') else None
            if not v or v[4] > x + RX or v[4] + 2500 < x - RX or v[5] < y - RY or v[5] - 2000 > y + RY: continue
            im = cv2.imdecode(np.frombuffer(letecke.clen(k, l), np.uint8), 1); s = v[0]; ox = round((v[4] - s / 2 - (x - RX)) / s); oy = round(((y + RY) - (v[5] - v[3] / 2)) / s); h, w = im.shape[:2]
            a, b, c, d = max(0, ox), min(M.shape[1], ox + w), max(0, oy), min(M.shape[0], oy + h); P = im[c - oy:d - oy, a - ox:b - ox]; m = P.any(2); M[c:d, a:b][m] = P[m]
    cv2.imwrite(W + 'zilina-celok.jpg', M, [1, 92]); print('snímka pokrýva', M.any(2).mean())


def rez(s, i):
    u, v = np.meshgrid(np.arange(U0, U1) + .5, np.arange(V0, V1) + .5); x, z = u * C - v * S, u * S + v * C; X, Y = T.transform((LO0 + x / KX).ravel(), (LA0 - z / KZ).ravel()); m = s.shape[1] / (2 * RX)
    return cv2.remap(s, ((np.array(X).reshape(u.shape) - CX + RX) * m - .5).astype(np.float32), ((CY + RY - np.array(Y).reshape(u.shape)) * m - .5).astype(np.float32), i)


def uv(lo, la): x, z = (lo - LO0) * KX, (LA0 - la) * KZ; return x * C + z * S, -x * S + z * C


def budovy():
    """obrysy domov z mapy (tiles.openfreemap.org, © prispievatelia OpenStreetMap)"""
    import mapbox_vector_tile as mvt
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; o = []; X = int((LO0 + 180) / 360 * N); Y = int((1 - math.asinh(math.tan(math.radians(LA0))) / math.pi) / 2 * N)
    for x in (X - 1, X, X + 1):
        for y in (Y - 1, Y, Y + 1):
            d = g(U.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d).get('building')
            for f in d['features'] if d else []:
                Q = f['geometry']['coordinates']; Q = [Q] if f['geometry']['type'] == 'Polygon' else Q; e = d['extent']
                for P in Q: o.append([uv((x + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))) for p in P[0]])
    return o


def kolaje():
    o = []
    for q in ('6_-2', '7_-2'):
        for F in glob.glob(TU + '/../assets/siet/*' + q + '.json'):
            for n, e in enumerate(json.load(open(F)).get('e', [])):
                p = e['p']; x, y = p[0], p[1]; P = [(x, y)]
                for i in range(2, len(p), 2): x += p[i]; y += p[i + 1]; P.append((x, y))
                if abs(P[0][0] / 1e7 - LO0) < .03 and abs(P[0][1] / 1e7 - LA0) < .02: o.append([os.path.basename(F) + ':' + str(n), [uv(a / 1e7, b / 1e7) for a, b in P]])
    return o


def main():
    Z = rez(np.nan_to_num(np.load(W + 'zilina.npy'), nan=336).astype(np.float32), 0); J = rez(cv2.GaussianBlur(cv2.imread(W + 'zilina-celok.jpg'), (5, 5), 0), 1)
    NM = [round(float(np.percentile(Z[c - V0:d - V0, a - U0:b - U0], 12)), 1) for _, a, b, c, d in BLOKY]; print('zem', NM); G0 = np.full(Z.shape, 336., np.float32)
    for (_, a, b, c, d), n in zip(BLOKY, NM): G0[c - V0:d - V0, a - U0:b - U0] = n
    H = Z - G0; blok = lambda x, y: next((i for i, (_, a, b, c, d) in enumerate(BLOKY) if a <= x < b and c <= y < d), None)
    if sys.argv[1:2] == ['zmeraj']:
        for n, q in {'komín 192': [-242, -221, -22, 2], 'komín malý': [-252, -237, 48, 66], 'guľová nádrž': [-386, -365, -52, -30], 'nádrž 1': [-374, -361, -38, -22], 'nádrž 2': [-364, -353, -38, -22], 'silo A': [-22, -9, 110, 123], 'silo B': [-21, -9, 122, 134], 'silo C': [-7, 8, 118, 134], 'silo V': [45, 56, -25, -12], 'silo VJ': [82, 95, 27, 42], 'nádrž sklad': [46, 60, -170, -156], 'prístrešok 1': [-202, -190, 26, 96], 'prístrešok 2': [-202, -190, 102, 196], 'veža S': [-128, -114, 10, 24], 'veža J': [-128, -114, 90, 114], 'domček': [-174, -156, 100, 114]}.items():
            h = H[q[2] - V0:q[3] - V0, q[0] - U0:q[1] - U0]; m = h > max(3, .5 * np.percentile(h, 95)); y, x = np.nonzero(m); print(n, 'výška p50/p95/max', *(round(float(np.percentile(h[m], p)), 1) for p in (50, 95, 100)), 'stred', round(x.mean() + q[0] + .5, 1), round(y.mean() + q[2] + .5, 1), 'rozsah', x.min() + q[0], x.max() + q[0] + 1, y.min() + q[2], y.max() + q[2] + 1, 'plocha', int(m.sum()))
        for n, P in {'most ku kotolni': [[-122, 17], [-290, 18]], 'most východ': [[-120, 25], [-120, 90]], 'most západ': [[-128, 28], [-128, 90]], 'most priečny S': [[-172, 97], [-130, 97]], 'most priečny J': [[-158, 106], [-128, 106]], 'most šikmý': [[-120, 114], [-141, 190]], 'biely most': [[-222, 97], [-300, 97]]}.items():
            (a, b), (c, d) = P; print(n, [round(float(H[int(b + (d - b) * t) - 2 - V0:int(b + (d - b) * t) + 3 - V0, int(a + (c - a) * t) - 2 - U0:int(a + (c - a) * t) + 3 - U0].max()), 1) for t in np.linspace(.03, .97, 9)])
        return
    zelen = (J[..., 1].astype(int) - J[..., 2] > 6) & (J[..., 1].astype(int) - J[..., 0] > 6); zelen = cv2.morphologyEx(zelen.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3))) > 0
    BU = budovy(); M = np.zeros(H.shape, np.uint8); ps = lambda P: (np.array(P) - (U0, V0)).round().astype(np.int32)
    for P in BU: cv2.fillPoly(M, [ps(P)], 1)
    G = np.where((cv2.dilate(M, np.ones((9, 9))) > 0) | (~zelen & (H > 4)), H, 0)
    for a, b, c, d in VYREZY: G[c - V0:d - V0, a - U0:b - U0] = 0
    mimo = np.ones(H.shape, bool)
    for _, a, b, c, d in BLOKY: mimo[c - V0:d - V0, a - U0:b - U0] = False
    G[mimo] = 0; farbam = lambda m: '%02x%02x%02x' % tuple(int(min(235, max(40, q * f))) for q, f in zip(np.median(J[m > 0].reshape(-1, 3), 0)[::-1], (1.17, 1.02, 1.05))); zakr = np.zeros(H.shape, np.uint8); m3 = np.zeros_like(H)
    von = [{'n': n, 'o': [a, b, c, d], 'nm': z, 'k': [], 'm': [], 'p': [], 's': []} for (n, a, b, c, d), z in zip(BLOKY, NM)]
    for P in POLY:
        m = np.zeros(H.shape, np.uint8); cv2.fillPoly(m, [ps(P)], 1); q = np.mean(P, 0); i = blok(*q); h = float(np.median(H[m > 0])); von[i]['m'].append([P, round(h * 10), farbam(m)]); G[cv2.dilate(m, np.ones((5, 5))) > 0] = 0; zakr |= m; m3[m > 0] = h
    K = []
    for k in kvadre(G.copy(), U0, V0, 40, 2, 1.4):
        a, b, c, d, h = map(int, k)
        if min(b - a, d - c) < 4: continue
        i = blok((a + b) / 2, (c + d) / 2); m = np.zeros(H.shape, np.uint8); m[c - V0:d - V0, a - U0:b - U0] = 1
        if (M[m > 0].mean() < .2 and (h > 60 or (b - a) * (d - c) < 90) and not (a > -285 and b < -205 and c > -10 and d < 95)) or (zelen[m > 0].mean() > .45 and M[m > 0].mean() < .5): continue
        K.append([a, b, c, d, h, farbam(m), i]); m3[m > 0] = h / 10
    for k in K:  # medzery po vyhladení: kváder rastie do voľného miesta rovnakej výšky
        for _ in range(4):
            for s, e in ((0, -1), (1, 1), (2, -1), (3, 1)):
                q = k[:4]; q[s] += e; r = [q[0], q[1], q[2], q[3]]; r[s ^ 1] = r[s] + (1 if e < 0 else -1); x0, x1, y0, y1 = r[0] - U0, r[1] - U0, r[2] - V0, r[3] - V0
                if x0 < 0 or y0 < 0 or x1 > H.shape[1] or y1 > H.shape[0]: continue
                if (m3[y0:y1, x0:x1] == 0).mean() > .9 and np.median(H[y0:y1, x0:x1]) > k[4] / 10 - 2.5: k[s] = q[s]; m3[y0:y1, x0:x1] = k[4] / 10
        a, b, c, d, h, f, i = k; von[i]['k'].append([a, b, c, d, h, f]); zakr[c - V0:d - V0, a - U0:b - U0] = 1
    for a, b, c, d in VYREZY[:3] + VYREZY[4:7]: zakr[c - V0:d - V0, a - U0:b - U0] = 1
    zakr[10 - V0:200 - V0, -202 - U0:-107 - U0] = 1
    for P in RURY:
        for p, q in zip(P, P[1:]):
            i = blok(max(-391, min(359, (p[0] + q[0]) / 2)), (p[1] + q[1]) / 2); i = 0 if i is None else i; n = max(3, int(math.dist(p, q) // 3)); h = [float(H[int(p[1] + (q[1] - p[1]) * t) - 2 - V0:int(p[1] + (q[1] - p[1]) * t) + 3 - V0, int(p[0] + (q[0] - p[0]) * t) - 2 - U0:int(p[0] + (q[0] - p[0]) * t) + 3 - U0].max()) for t in np.linspace(.05, .95, n)]; von[i]['p'].append([*p, *q, round(max(4.8, min(14, float(np.median(h)))) * 10)])
    ost = 0
    for P in BU:
        Q = ps(P)
        if Q[:, 0].max() < 0 or Q[:, 1].max() < 0 or Q[:, 0].min() > U1 - U0 or Q[:, 1].min() > V1 - V0: continue
        m = np.zeros(H.shape, np.uint8); cv2.fillPoly(m, [Q], 1); n = int(m.sum())
        if n < 5: continue
        x, y = map(float, np.mean(P, 0))
        if (m & zakr).sum() < .3 * n:
            ost += 1
            if blok(x, y) is not None: print('ostáva z mapy', round(x), round(y), n)
            continue
        y, x = np.unravel_index(cv2.distanceTransform(m, cv2.DIST_L2, 3).argmax(), m.shape); x, y = int(x + U0), int(y + V0); i = blok(x, y); von[i if i is not None else 0]['s'].append([x, y])
    for n, P in kolaje():
        L = 0
        for p, q in zip(P, P[1:]):
            for t in np.linspace(0, 1, 8):
                x, y = int(p[0] + (q[0] - p[0]) * t) - U0, int(p[1] + (q[1] - p[1]) * t) - V0
                if 2 < x < U1 - U0 - 3 and 2 < y < V1 - V0 - 3 and m3[y - 2:y + 3, x - 2:x + 3].any(): L += math.dist(p, q) / 8
        if L > 3: print('koľaj v stavbe', n, round(L), 'm', [round(v) for v in P[0] + P[-1]])
    a, b, c, d, k = HALDA; h = np.where(zelen, 0, H)[c - V0:d - V0, a - U0:b - U0].copy(); h[:, 58:][: 90] = np.minimum(h[:, 58:][: 90], 1.5); h[76:104] = np.minimum(h[76:104], 2); h[:16] = np.minimum(h[:16], 2);  # v 14 až 30 namerala lietadlom pásový most, nie uhlie
    h[100:, 40:] = np.minimum(h[100:, 40:], np.linspace(9, 1, h.shape[1] - 40)); h = cv2.GaussianBlur(np.clip(h, 0, 16), (15, 15), 0)
    g = [[round(max(0, float(h[min(j, h.shape[0] - 1), min(i, h.shape[1] - 1)])) * 10) for i in range(0, b - a + 1, k)] for j in range(0, d - c + 1, k)]
    print('kvádrov', [len(o['k']) for o in von], 'skrytých domov', [len(o['s']) for o in von], 'mimo', ost, 'halda najviac', max(map(max, g)) / 10)
    if sys.argv[1:2] == ['nahlad']:
        f = lambda X: cv2.applyColorMap((np.clip(X / 45, 0, 1) * 255).astype(np.uint8), cv2.COLORMAP_TURBO); I = [f(H), f(m3)]
        for o in von:
            for q in o['k']: cv2.rectangle(I[1], (q[0] - U0, q[2] - V0), (q[1] - U0, q[3] - V0), (255, 255, 255), 1)
        for n, P in kolaje(): cv2.polylines(I[1], [ps(P)], False, (0, 0, 255), 1)
        cv2.imwrite(sys.argv[2], cv2.resize(np.vstack(I), None, fx=2, fy=2, interpolation=0)); return
    F = TU + '/../src/modely/stavby/udaje-zilina-areal.js'; j = lambda x: json.dumps(x, separators=(',', ':'), ensure_ascii=False)
    open(F, 'w').write('// Vytvára tools/zilina-areal.py z laserového merania (© ÚGKK SR, CC BY 4.0) a leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0): k = kvádre [u0, u1, v0, v1, strecha v dm nad nm, farba], m = mnohouholníky, p = potrubné mosty, s = domy z mapy, ktoré model nahrádza (© prispievatelia OpenStreetMap, ODbL). HALDA = uhlie, výšky v dm po kroku k. Neupravovať ručne.\nexport const O = %s;\nexport const HALDA = %s;\n' % (j(von), j({'u': a, 'v': c, 'k': k, 'h': g}))); print(os.path.getsize(F), 'B')


if __name__ == '__main__': snimka() if sys.argv[1:2] == ['snimka'] else main()
