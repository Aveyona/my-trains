#!/usr/bin/env python3
"""Cukrovar v Trenčianskej Teplej: haly, cukorné silo, extrakčná veža, vápenná pec, nádrže, komín a krytá vykládka ako stavby so skutočnou výškou. Údaje pre src/modely/stavby/cukrovar.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR 2017 (© GKÚ Bratislava, NLC, CC BY 4.0). Domy a koľaje: © prispievatelia OpenStreetMap (ODbL).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py cukor 48.9410 18.1180 500 700    výšky po 1 m a snímka do /tmp/kostoly/cukor.npy a cukor.jpg
  3. python3 tools/cukrovar-areal.py                                zapíše src/modely/stavby/udaje-cukrovar.js (pár sekúnd)
     python3 tools/cukrovar-areal.py nahlad /tmp/obr.jpg            obrázok: snímka, namerané výšky a model
Osi: stred 48.9410, 18.1180, otočenie -54,75°; u pozdĺž výrobnej haly na severovýchod, v od stanice na juhovýchod. Pôdorysy sú odčítané z laseru ručne, výšky a farby doplní nástroj."""
import gzip, json, math, os, sys, urllib.request
import numpy as np, cv2
TU = os.path.dirname(os.path.abspath(__file__)); W = os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/'
LA0, LO0, KX, KZ = 48.9410, 18.1180, 73119.0, 111200.0; UH = math.radians(-54.75); C, S = math.cos(UH), math.sin(UH)
U0, U1, V0, V1 = -260, 310, -20, 262; ZEM = 223.7
# haly s plochou strechou [u0, u1, v0, v1]
HALY = [[-215, -181, 117.5, 128], [-181, -147, 112, 128], [-147, -129, 119, 128], [-137, -122, 104, 109.5], [-118, -104.5, 87.5, 95.5], [-102, -76.5, 87, 95.5], [-118, -106, 114.5, 128.5], [-106, -79, 119, 128.5], [-74, -61, 116.5, 129.5], [-61, -26, 117, 130], [-26, 16, 117, 128.4], [16, 21, 118, 128], [3, 12.5, 96, 117], [-25.5, -14.5, 107.5, 116.5],
        [-181, -131, 172, 183], [-215, -181, 172, 178.5], [-148, -137, 183, 187], [-126, -120, 159, 165], [-119.5, -110.6, 157.5, 169.5], [-125, -117.5, 169.5, 183], [-6, 32.5, 145, 192], [32.5, 46.5, 149, 188], [46.5, 56, 150, 158], [46.5, 56, 162, 172], [-72, -15, 151, 172], [-67, -50.5, 188.5, 238.5], [-29, -18, 188.5, 214], [-48, -22, 221, 238.5], [-22, -9, 221, 238.5],
        [4, 19.5, 207, 228], [4, 19.5, 228, 252], [98, 126, 150.5, 158], [30, 53, 97, 106], [30, 52, 106, 117], [-7, 18, 85, 92], [25.5, 44.5, 82.5, 90], [-185, -157, 25.5, 43.5], [-184.5, -161, 50.5, 66], [-29.5, -15.5, 8, 22]]
# sedlové strechy [u0, u1, v0, v1, os hrebeňa]
SEDLA = [[-215, -147, 95, 117.5, 'u'], [-147, -129, 95, 119, 'u'], [-122, -104, 99.5, 114.5, 'u'], [-104, -66, 95.5, 119, 'u'], [-66, 3, 95.5, 117.5, 'u'], [-215, -131, 152.4, 172, 'u'], [-48, -29, 187, 215, 'v'], [160, 230.5, 157, 173, 'u'], [206, 229.5, 142.5, 157, 'u'], [-100, -74, 3, 19, 'u'], [-7.5, 6, 7, 16, 'u']]
# strechy nad koľajou [u0, u1, v0, v1, os hrebeňa alebo '', steny: j južná]
KRYTE = [[78, 139, 128, 148.5, 'u', 'j'], [-215, -166, 137.5, 152.4, '', ''], [-166, -131, 128, 152.4, '', '']]
# valce [u, v, polomer, druh]: z nádrž s kupolou, n nerezová, o otvorená s vodou, h hnedá, s cukorné silo, e extrakčná veža, p vápenná pec, b veľký bazén pri zemi
VALCE = [[-97.5, 162, 13.2, 's'], [185.5, 204.5, 28.2, 'z'], [94.5, 173, 12.6, 'z'], [123.5, 173, 12.6, 'z'], [87, 200, 8.7, 'z'], [87.5, 231, 12.8, 'z'], [116, 204.5, 11.7, 'o'], [135, 228, 11.5, 'o'], [71, 208.5, 4.8, 'n'], [31, 231, 4.4, 'n'], [41.5, 231, 4.4, 'n'], [31, 241.5, 4.4, 'n'], [41.5, 241.5, 4.4, 'n'], [-13, 88.5, 4.1, 'e'], [55.5, 108.5, 5.1, 'p'], [-101, 232, 23.4, 'b'],
         [-64.5, 82.5, 3.2, 'n'], [-66, 92, 2.7, 'n'], [-60.3, 92, 2.7, 'n'], [-54.6, 92, 2.7, 'n'], [-48.7, 93, 1.9, 'n'], [-37, 82, 2.7, 'n'], [-37, 87.6, 2.7, 'n'], [-37, 93.2, 2.6, 'n'], [-29.5, 82, 3.9, 'n'], [-29.5, 90.4, 3.9, 'n']]
NADSTAVBY = [[8, 27, 156, 161.5], [8, 27, 168, 174], [-108, -89, 159.5, 165], [-60, -28, 101.5, 107], [-10, -2, 102, 107]]
VENT = [[22, 43.5, 208.5, 217.5, 3, 1], [24, 42, 219, 224, 4, 1]]
MOSTY = [[(23, 15), (23, 96)], [(-4.5, 131), (-4.5, 250)], [(-4.5, 203), (46, 203), (46, 212), (70, 212)], [(70, 213), (71, 246)], [(106, 158), (105, 196)], [(5, 253), (230, 237), (238, 152)], [(23, 94), (-6, 94)], [(300, 34), (217, 34), (207, 24), (187, 24)]]
# dopravníky [u, v, u, v, šírka, farba]
DOPRAV = [[136, 18.5, 85, 18.5, 3, '7f9489'], [85, 18.5, 23, 18.5, 6, '9aa6a0'], [23, 42.5, -22.5, 42.5, 3, '7f9489'], [-22.5, 42.5, -22.5, 109, 4, '7f9489'], [-117, 115, -113, 158, 3.2, 'dcdeda'], [98, 109, 74, 109, 2.4, '8d9694'], [72, 109, 60, 108.5, 5, '8d9694']]
KOPY = [[126, 186, 90, 126, 'v'], [72, 162, 46, 72, 'r'], [72, 156, 76, 88, 'r']]  # vápenec a repa


def rez(src, k, kr=1, inter=cv2.INTER_NEAREST):
    u, v = np.meshgrid(np.arange(U0, U1, 1 / kr) + .5 / kr, np.arange(V0, V1, 1 / kr) + .5 / kr); x, z = u * C - v * S, u * S + v * C
    return cv2.remap(src, ((x + 500) * k).astype(np.float32), ((z + 700) * k).astype(np.float32), inter)


def uv(lo, la): x, z = (lo - LO0) * KX, (LA0 - la) * KZ; return x * C + z * S, -x * S + z * C


def domy():
    import mapbox_vector_tile as mvt
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); T = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; O = []
    X = lambda lo: int((lo + 180) / 360 * N); Y = lambda la: int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N)
    for x in range(X(18.112), X(18.125) + 1):
        for y in range(Y(48.945), Y(48.936) + 1):
            d = g(T.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d).get('building')
            for f in d['features'] if d else []:
                Q = f['geometry']['coordinates']; Q = [Q] if f['geometry']['type'] == 'Polygon' else Q; e = d['extent']
                for P in Q: O.append([uv((x + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))) for p in P[0]])
    return O


def kolaje():
    O = []
    for e in json.load(open(TU + '/../assets/siet/-12_2.json'))['e']:
        p = e['p']; x, y = p[0], p[1]; P = [uv(x / 1e7, y / 1e7)]
        for i in range(2, len(p), 2): x += p[i]; y += p[i + 1]; P.append(uv(x / 1e7, y / 1e7))
        if any(U0 < u < U1 and V0 < v < V1 for u, v in P): O.append(P)
    return O


def main():
    G = cv2.medianBlur(rez(np.nan_to_num(np.load(W + 'cukor.npy'), nan=ZEM).astype(np.float32), 1), 3); J = rez(cv2.imread(W + 'cukor.jpg'), 4); KO = kolaje(); dm = lambda h: round((float(h) - ZEM) * 10)
    us = [(p, q) for P in KO for p, q in zip(P, P[1:])]; KA = np.array([p for p, _ in us]); DK = np.array([q for _, q in us]) - KA; LK = np.maximum((DK ** 2).sum(1), 1e-9)
    def odk(u, v): p = np.array((u, v)); t = np.clip(((p - KA) * DK).sum(1) / LK, 0, 1); return float(np.hypot(*(KA + DK * t[:, None] - p).T).min())
    X = lambda a, b, c, d: (slice(int(c - V0 + .5), max(int(c - V0 + .5) + 1, int(d - V0 + .5))), slice(int(a - U0 + .5), max(int(a - U0 + .5) + 1, int(b - U0 + .5))))
    vys = lambda a, b, c, d, p=50: float(np.percentile(G[X(a, b, c, d)], p))
    def farba(a, b, c, d):
        q = np.median(J[X(a, b, c, d)].reshape(-1, 3), 0)[::-1] * (1.08, .97, 1.0); q = np.minimum(q, (214, 215, 210)); return '%02x%02x%02x' % tuple(int(x) for x in q)
    def blizko(m, a, b, c, d):
        n = min(odk(a + (b - a) * i / 24, v) for i in range(25) for v in (c, (c + d) / 2, d)); n = min(n, min(odk(u, c + (d - c) * i / 12) for i in range(13) for u in (a, b)))
        if n < 2.1: print('BLÍZKO KOĽAJE', m, a, b, c, d, round(n, 1))
    O = {'k': [], 'e': [], 'r': [], 'c': [], 'n': [], 'f': [], 'p': [], 'd': [], 'h': [], 's': []}
    for q in HALY: blizko('hala', *q); O['k'].append([*q, dm(vys(q[0] + 1, q[1] - 1, q[2] + 1, q[3] - 1)), 0, farba(q[0] + 1, q[1] - 1, q[2] + 1, q[3] - 1)])
    def sedlo(a, b, c, d, os_):
        if os_ == 'u': m = (c + d) / 2; return max(vys(a + 3, b - 3, x - 1, x + 1) for x in np.arange(m - 3, m + 3.1)), min(vys(a + 3, b - 3, c + 1, c + 2), vys(a + 3, b - 3, d - 2, d - 1))
        m = (a + b) / 2; return max(vys(x - 1, x + 1, c + 3, d - 3) for x in np.arange(m - 3, m + 3.1)), min(vys(a + 1, a + 2, c + 3, d - 3), vys(b - 2, b - 1, c + 3, d - 3))
    for *q, o in SEDLA: blizko('sedlo', *q); h, e = sedlo(*q, o); O['e'].append([*q, dm(e), dm(h), 1 if o == 'u' else 0, farba(q[0] + 2, q[1] - 2, q[2] + 1, q[3] - 1)])
    for *q, o, st in KRYTE:
        h, e = sedlo(*q, o) if o else (vys(q[0] + 1, q[1] - 1, q[2] + 1, q[3] - 4),) * 2; z = max(0, 5.2 - (e - ZEM)); stl = [[round(u, 1), v] for v in (q[2] + .4, q[3] - .4) for u in np.arange(q[0] + .5, q[1], 6) if odk(u, v) > 2.5 and not (v > q[3] - 1 and (st or q[3] == 152.4))]
        O['r'].append([*q, dm(e + z), dm(h + z), 1 if o else 0, st, farba(q[0] + 2, q[1] - 2, q[2] + 2, q[3] - 5), stl])
    yy, xx = np.mgrid[V0:V1, U0:U1] + .5
    for a, b, r, t in VALCE:
        D = np.hypot(xx - a, yy - b); h = np.percentile(G[(D > r - 2.2) & (D < r - .4)], 65 if t not in 'oh' else 80); v = np.median(G[D < min(r * .35, 4)]); v = max(v, h) if t != 'b' else h
        if t != 'b': n = min(odk(a + r * math.cos(i / 4), b + r * math.sin(i / 4)) for i in range(25)); n < 2 and print('BLÍZKO KOĽAJE valec', a, b, round(n, 1))
        O['c'].append([a, b, r, dm(h), dm(v), t])
    for q in NADSTAVBY: O['n'].append([*q, dm(vys(*q, 75)), dm(vys(*q, 75)) - (45 if q[0] < -80 else 17)])
    for *q, n, o in VENT: O['f'].append([*q, dm(vys(*q, 80)), 0, n, o])
    for P in MOSTY:
        for a, b in zip(P, P[1:]):
            l = math.dist(a, b); hh = [G[int(y - V0) - 2:int(y - V0) + 3, int(x - U0) - 2:int(x - U0) + 3].max() for x, y in [(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) for t in np.linspace(.03, .97, max(3, int(l / 2)))] if V0 + 3 < y < V1 - 3]
            h = min(max(float(np.median(hh)) - ZEM, 4.2), 11); kr = any(odk(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) < 1 for t in np.linspace(0, 1, 90)); h = max(h, 7.6) if kr else h; st = []; n = max(1, round(l / 11))
            for i in range(n + 1):
                for po in (0, 1.5, -1.5, 3, -3, 4.5, -4.5):
                    s = min(l - .4, max(.4, l * i / n + po)); x, y = a[0] + (b[0] - a[0]) * s / l, a[1] + (b[1] - a[1]) * s / l
                    if odk(x, y) > 4: st.append(round(s, 1)); break
            O['p'].append([*a, *b, round(h * 10), 0, sorted(set(st))])
    for a, b, c, d, w, f in DOPRAV:
        l = math.dist((a, b), (c, d)); ts = np.linspace(.08, .92, 13); hv = [vys(a + (c - a) * t - 2, a + (c - a) * t + 2, b + (d - b) * t - 2, b + (d - b) * t + 2, 80) for t in ts]; k, m = np.polyfit(ts, hv, 1); n = max(2, round(l / 14)); st = []
        for i in range(1, n):
            s = l * i / n; u, v = a + (c - a) * s / l, b + (d - b) * s / l
            if odk(u, v) > 3.6 and not any(q[0] < u < q[1] and q[2] < v < q[3] for q in HALY + SEDLA): st.append([round(s, 1), 0])
        O['d'].append([a, b, c, d, dm(max(m, ZEM + 2)), dm(max(m + k, ZEM + 2)), w, f, st])
    B = cv2.blur(G, (3, 3))
    for a, b, c, d, t in KOPY: n, m = (b - a) // 4, (d - c) // 4; O['h'].append([a, c, n, m, t, [0 if i in (0, n) or j in (0, m) or odk(a + 4 * i, c + 4 * j) < 5 else max(0, min(80, dm(B[c + 4 * j - V0, a + 4 * i - U0]))) for j in range(m + 1) for i in range(n + 1)]])
    M = np.zeros(G.shape, np.uint8)
    for q in HALY + [q[:4] for q in SEDLA + KRYTE]: M[X(*q)] = 1
    for a, b, r, _ in VALCE: cv2.circle(M, (int(a - U0), int(b - V0)), int(r), 1, -1)
    zos = 0
    for P in domy():
        m = np.zeros(G.shape, np.uint8); Q = (np.array(P) - (U0, V0)).round().astype(np.int32)
        if Q[:, 0].max() < 2 or Q[:, 1].max() < 2 or Q[:, 0].min() > M.shape[1] - 2 or Q[:, 1].min() > M.shape[0] - 2: continue
        cv2.fillPoly(m, [Q], 1); s = int(m.sum())
        if not s: continue
        if (m & M).sum() < .3 * s and not (-240 < P[0][0] < 200 and 70 < P[0][1] < 255) and not (20 < P[0][0] < 90 and 8 < P[0][1] < 48): zos += 1; continue
        D = cv2.distanceTransform(m, cv2.DIST_L2, 3); y, x = np.unravel_index(D.argmax(), D.shape); O['s'].append([int(x + U0), int(y + V0)])
    print({k: len(v) for k, v in O.items()}, 'domov ostáva z mapy', zos)
    for k in 'kerc': print(k, [(q[:4], [x / 10 for x in q[(3 if k == 'c' else 4):(5 if k == 'c' else 6)]]) for q in O[k]])
    if sys.argv[1:2] == ['nahlad']:
        f = lambda h: tuple(int(x) for x in cv2.applyColorMap(np.array([[min(255, max(0, h * 6))]], np.uint8), cv2.COLORMAP_TURBO)[0, 0]); I = np.zeros((*G.shape, 3), np.uint8)
        for q in O['k'] + O['e'] + O['r']: cv2.rectangle(I, (int(q[0] - U0), int(q[2] - V0)), (int(q[1] - U0) - 1, int(q[3] - V0) - 1), f((q[4] + (q[5] if q in O['e'] else q[4])) / 20), -1)
        for q in O['c']: cv2.circle(I, (int(q[0] - U0), int(q[1] - V0)), int(q[2]), f(q[3] / 10), -1)
        for q in O['p'] + O['d']: cv2.line(I, (int(q[0] - U0), int(q[1] - V0)), (int(q[2] - U0), int(q[3] - V0)), (255, 0, 255), 1)
        for P in KO: cv2.polylines(I, [(np.array(P) - (U0, V0)).round().astype(np.int32)], False, (255, 255, 255), 1)
        cv2.imwrite(sys.argv[2], cv2.resize(np.vstack([J, cv2.applyColorMap((np.clip((G - ZEM) / 42.5, 0, 1) * 255).astype(np.uint8), cv2.COLORMAP_TURBO), I]), None, fx=2.4, fy=2.4, interpolation=cv2.INTER_NEAREST)); return
    F = TU + '/../src/modely/stavby/udaje-cukrovar.js'
    open(F, 'w').write('// Vytvára tools/cukrovar-areal.py z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z © prispievatelia OpenStreetMap (ODbL). Neupravovať ručne. Výšky sú v dm nad zemou areálu.\n// k = haly s plochou strechou, e = sedlové strechy, r = strechy nad koľajou, c = valce, n = nadstavby, f = chladiace veže, p = potrubné mosty, d = dopravníky, h = kopy, s = domy z mapy na skrytie\nexport const NM = %s;\nexport const O = ' % ZEM + json.dumps(O, separators=(',', ':'), default=float) + ';\n'); print(os.path.getsize(F), 'B')


if __name__ == '__main__': main()
