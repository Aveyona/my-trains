#!/usr/bin/env python3
"""Areál vápenky vo Varíne: pece, silá, haly a pásové mosty so skutočnou výškou, údaje pre src/modely/stavby/varin-areal.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR 2018 (© GKÚ Bratislava, NLC, CC BY 4.0). Koľaje: © prispievatelia OpenStreetMap (ODbL).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py varin 49.2008 18.8472 800 500      výšky po 1 m do /tmp/kostoly/varin.npy
  3. python3 tools/varin-areal.py snimka                            letecká snímka do /tmp/kostoly/varin-celok.jpg
  4. python3 tools/varin-areal.py                                   zapíše src/modely/stavby/udaje-varin-areal.js
     python3 tools/varin-areal.py nahlad /tmp/obr                   výšky a snímka so zakreslenými stavbami a koľajami
Osi areálu: u na východ pozdĺž koľají, v na juh, stred 49.2008, 18.8472, otočenie 20,8°. Polohy stavieb sú odčítané ručne z rezu výšok a snímky, výšky a farby sa merajú."""
import glob, json, math, os, sys
sys.dont_write_bytecode = True
import cv2, numpy as np
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU); import letecke
W = os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/'; LA0, LO0, RX, RY = 49.2008, 18.8472, 800, 500
KZ = 111200.0; KX = KZ * math.cos(math.radians(LA0)); UH = math.radians(20.8); C, S = math.cos(UH), math.sin(UH); U0, U1, V0, V1 = -330, 330, -130, 230
T = letecke.tr(); CX, CY = map(int, T.transform(LO0, LA0))
OBLASTI = [-260, -115, -45, 84, 240]
# [u0, u1, v0, v1, druh]: 0 hala, 1 na stĺpoch nad koľajou, 2 oceľová konštrukcia s filtrami, 3 vysoká technologická budova
BOXY = [
    [-250, -223, -10, 2, 0], [-211, -198, -9, 0, 0], [-194, -188, -10, 10, 0], [-188, -141, -11, 15, 0], [-169, -157, -41, -17, 0], [-157, -135, -30, -17, 0], [-145, -126, -42, -30, 3], [-126, -117, -44, -28, 2],
    [-139, -124, -10, 9, 2], [-132, -122, 10, 18, 2], [-113, -70, -29, -15, 3], [-70, -58, -28, -4, 1], [-108, -90, -10, 3, 3], [-116, -108, -5, 11, 0], [-90, -84, -5, 10, 0], [-85, -73, -58, -46, 1], [-62, -54, -36, -28, 0],
    [-89, -84, 23, 42, 0], [-84, -75, 23, 43, 3], [-76, -66, 13, 46, 3], [-66, -43, 33, 43, 0], [-43, -37, 27, 43, 3], [-37, -30, 20, 43, 3], [-30, -12, 20, 31, 3], [-30, -14, 31, 43, 3], [-33, -16, 43, 56, 1],
    [-40, -21, 67, 76, 3], [-9, 4, 66, 76, 0], [4, 17, 66, 76, 3], [5, 14, 76, 86, 0], [17, 60, 66, 74, 3], [24, 60, 74, 85, 3], [60, 80, 71, 86, 3], [60, 80, 66, 71, 3], [52, 60, 86, 92, 0], [87, 114, 75, 86, 0], [130, 148, 75, 85, 0],
    [-62, -49, 77, 98, 0], [-87, -76, 83, 98, 0], [-178, -114, 86, 112, 0], [-127, -115, 67, 86, 0], [-71, -62, 119, 133, 3], [-62, -46, 121, 132, 0], [-69, -58, 151, 182, 3], [-91, -79, 147, 161, 0], [-63, -54, 141, 150, 0], [-40, -31, 178, 186, 3],
    [90, 109, 119, 143, 3], [93, 106, 158, 173, 3]]
# pásové mosty [u, v, u, v, šírka, druh, (výška začiatku a konca, keď meranie mýlia iné stavby)]: 0 krytý, 1 otvorený priehradový, 2 lávka pre peších cez stanicu
MOSTY = [[-208, -26, -169, -26, 3.4, 0], [-135, -26, -113, -26, 4, 0], [-80, -46, -79, -29, 4, 0, 363.6, 365], [-83, -15, -79, 23, 5, 0], [-77.5, 43, -69, 119, 5, 0], [-36, 76, -36, 178, 3.4, 1], [-12, 37.5, 13, 37.5, 3, 1], [13, 37.5, 92, 37.5, 4.5, 1],
         [-223, 186, -188, 181.5, 4, 1], [-188, 181.5, -69, 168, 4, 1, 363.4, 356.8], [-31, 182, 0, 182, 3, 1], [-54, 145, 90, 145, 2.6, 1, 357, 357.4], [-58, 165, 0, 165, 3, 0], [0, 165, 48, 165, 5, 0], [48, 165, 93, 165, 5.5, 0], [106, 165, 184, 165, 7, 0], [-32, 128, 90, 128, 8, 0], [109, 125.5, 200, 125.5, 8, 0], [200, 125.5, 231, 125.5, 6, 0], [100, 143, 100, 158, 7, 0], [45, 86, 45, 118, 3, 1], [145, -118, 145, -41, 3.6, 2]]
UZLY = [[0, 128, 1], [60, 128, 1], [138, 125.5, 1], [198, 125.5, 1], [19, 165, 0], [49, 165, -1], [121, 165, -1]]  # hlavy pohonov nad mostom; 1 = trojnohá podpera na sever, -1 na juh
HALDY = [[12, 28, 10, 15], [48, 30, 8, 9], [78, 30, 8, 12], [104, 24, 13, 15], [205, 28, 42, 14], [253, 78, 26, 9], [-212, 178, 13, 24], [10, 205, 34, 8], [-45, 193, 9, 13], [82, 185, 13, 20], [218, 145, 14, 24], [150, 148, 22, 12], [178, 170, 12, 12], [125, 112, 9, 8], [50, 108, 14, 9]]


def snimka():
    E = {(k, m): v for k, m, v in json.load(open(W + 'tfw.json'))}; Z = json.load(open(W + 'zip.json')); M = np.zeros((8 * RY, 8 * RX, 3), np.uint8)
    for k in Z:
        for l in Z[k]:
            v = E.get((k, l[0][:-4])) if l[0].endswith('.tif') else None
            if not v or v[4] > CX + RX or v[4] + 2500 < CX - RX or v[5] < CY - RY or v[5] - 2000 > CY + RY: continue
            im = cv2.imdecode(np.frombuffer(letecke.clen(k, l), np.uint8), 1); s = v[0]; ox = round((v[4] - s / 2 - (CX - RX)) / s); oy = round(((CY + RY) - (v[5] - v[3] / 2)) / s); h, w = im.shape[:2]
            a, b, c, d = max(0, ox), min(M.shape[1], ox + w), max(0, oy), min(M.shape[0], oy + h); P = im[c - oy:d - oy, a - ox:b - ox]; m = P.any(2); M[c:d, a:b][m] = P[m]
    cv2.imwrite(W + 'varin-celok.jpg', M, [1, 92]); print('snímka pokrýva', M.any(2).mean())


def rez(src, k):
    u, v = np.meshgrid(np.arange(U0, U1, 1 / k) + .5 / k, np.arange(V0, V1, 1 / k) + .5 / k); x, z = u * C - v * S, u * S + v * C
    X, Y = T.transform((LO0 + x / KX).ravel(), (LA0 - z / KZ).ravel()); m = src.shape[1] / (2 * RX)
    return cv2.remap(src, ((np.array(X).reshape(u.shape) - CX + RX) * m - .5).astype(np.float32), ((CY + RY - np.array(Y).reshape(u.shape)) * m - .5).astype(np.float32), cv2.INTER_LINEAR if src.ndim == 3 else cv2.INTER_NEAREST)


def uv(lo, la): x, z = (lo - LO0) * KX, (LA0 - la) * KZ; return x * C + z * S, -x * S + z * C


def kolaje():
    o = []
    for F in glob.glob(TU + '/../assets/siet/*6_-2.json'):
        for e in json.load(open(F)).get('e', []):
            p = e['p']; x, y = p[0], p[1]; P = [(x, y)]
            for i in range(2, len(p), 2): x += p[i]; y += p[i + 1]; P.append((x, y))
            Q = [uv(a / 1e7, b / 1e7) for a, b in P]
            if any(U0 < a < U1 and V0 < b < V1 for a, b in Q): o.append(Q)
    return o


def domy():
    import gzip, urllib.request, mapbox_vector_tile as mvt
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; o = []; X = int((LO0 + 180) / 360 * N); Y = int((1 - math.asinh(math.tan(math.radians(LA0))) / math.pi) / 2 * N)
    for x in range(X - 1, X + 2):
        for y in range(Y - 1, Y + 2):
            d = g(U.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d).get('building')
            for f in d['features'] if d else []:
                Q = f['geometry']['coordinates']; Q = [Q] if f['geometry']['type'] == 'Polygon' else Q; e = d['extent']
                for P in Q: o.append([uv((x + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))) for p in P[0]])
    return o


def main():
    H = np.nan_to_num(rez(np.load(W + 'varin.npy').astype(np.float32), 1), nan=352); J = rez(cv2.imread(W + 'varin-celok.jpg'), 1); KO = kolaje()
    vyr = lambda a, b, c, d: (slice(max(0, int(c - V0)), int(d - V0)), slice(max(0, int(a - U0)), int(b - U0)))
    zem = lambda u, v, r=14: round(min(352.7, float(np.percentile(H[vyr(u - r, u + r, v - r, v + r)], 6))), 1)
    farba = lambda q: '%02x%02x%02x' % tuple(int(min(238, max(0, x))) for x in np.median(J[q].reshape(-1, 3), 0)[::-1] * (1.08, .95, .97))
    K = []
    for a, b, c, d, t in BOXY:
        q = vyr(a + 1, b - 1, c + 1, d - 1); g = zem((a + b) / 2, (c + d) / 2, max(b - a, d - c) / 2 + 9); K.append([a, b, c, d, round(float(np.median(H[q])), 1), g, farba(q), t]); print('box', K[-1], 'výška', round(K[-1][4] - g, 1), 'max', round(float(H[q].max()) - g, 1))
    M = []
    for a, c, b, d, w, t, *rucne in MOSTY:
        L = math.hypot(b - a, d - c); h = []
        for s in np.linspace(.04, .96, max(4, int(L // 3))):
            u, v = a + (b - a) * s, c + (d - c) * s; h.append((s, float(np.median(np.sort(H[vyr(u - 1.6, u + 2.4, v - 1.6, v + 2.4)].ravel())[-5:]))))
        x, y = np.array(h).T; k = np.ones(len(x), bool)
        for _ in range(4): p = np.polyfit(x[k], y[k], 1); r = np.abs(np.polyval(p, x) - y); k = r <= max(.7, np.percentile(r, 70))
        M.append([a, c, b, d, w, *(rucne or [round(float(np.polyval(p, 0)), 1), round(float(np.polyval(p, 1)), 1)]), zem(a, c), zem(b, d), t]); print('most', M[-1], 'odchýlka', round(float(np.median(r)), 1), 'výška', round(M[-1][5] - M[-1][7], 1), round(M[-1][6] - M[-1][8], 1))
    U = [[u, v, round(float(np.median(H[vyr(u - 3, u + 3, v - 3, v + 3)])), 1), zem(u, v), s] for u, v, s in UZLY]; print('uzly', U)
    N = [[u, v, a, b, round(min(zem(u, v, 25) + 6.5, float(np.percentile(H[vyr(u - a, u + a, v - b, v + b)], 70))), 1), zem(u, v, 25)] for u, v, a, b in HALDY]; print('haldy', [round(q[4] - q[5], 1) for q in N])
    for n, r in (('pec', (-113, -82, -46, -30)), ('pec 2', (-108, -88, -14, 5)), ('silo', (-93, -82, -42, -30)), ('sklad', (-31, 30, 110, 140))): q = H[vyr(*r)]; print(n, 'max', q.max(), 'pozdĺž u', np.round(np.percentile(q, 80, axis=0)[::3], 1).tolist(), 'pozdĺž v', np.round(np.median(q, axis=1), 1).tolist())
    # domy z mapy, ktoré nahrádza model: ležia v budovách, pod mostmi alebo v strede areálu
    MA = np.zeros(H.shape, np.uint8); SK = []; ob = lambda P: np.array([[p[0] - U0, p[1] - V0] for p in P]).round().astype(np.int32)
    for q in K: MA[vyr(*q[:4])] = 1
    for q in M: cv2.line(MA, *(tuple(int(x) for x in r) for r in ob([q[:2], q[2:4]])), 1, 9)
    cv2.fillPoly(MA, [ob([(-116, -48), (-56, -48), (-56, 14), (-116, 14)]), ob([(-32, 110), (32, 110), (32, 142), (-32, 142)])], 1)
    for P in domy():
        q = ob(P); m = np.zeros(H.shape, np.uint8)
        if not (0 <= q[:, 0].min() and q[:, 0].max() < H.shape[1] and 0 <= q[:, 1].min() and q[:, 1].max() < H.shape[0]): continue
        cv2.fillPoly(m, [q], 1); n = int(m.sum()); d = cv2.distanceTransform(m, cv2.DIST_L2, 3); y, x = np.unravel_index(d.argmax(), d.shape); r = float((m & MA).sum()) / n
        if r > .25: SK.append([int(x + U0), int(y + V0)])
        elif x + U0 < 240 and y + V0 > -48: print('ostáva dom', int(x + U0), int(y + V0), 'plocha', n, 'krytie', round(r, 2), 'výška', round(float(np.median(H[m > 0])) - 352.3, 1))
    print('skrytých', len(SK))
    ST = [[round(a, 1) for p in P for a in p] for P in KO if any(-262 < a < 242 and -70 < b < 190 for a, b in P)]
    if sys.argv[1:2] == ['nahlad']:
        k = 3; os.makedirs(sys.argv[2], exist_ok=True); I = [rez(cv2.imread(W + 'varin-celok.jpg'), k), cv2.resize(cv2.applyColorMap(np.clip((H - 350) / 45 * 255, 0, 255).astype(np.uint8), cv2.COLORMAP_TURBO), None, fx=k, fy=k, interpolation=0)]; z = lambda u, v: (int((u - U0) * k), int((v - V0) * k))
        for m in I:
            for q in K: cv2.rectangle(m, z(q[0], q[2]), z(q[1], q[3]), (0, 0, 255), 1)
            for q in M: cv2.line(m, z(q[0], q[1]), z(q[2], q[3]), (255, 0, 0), 2)
            for P in KO: cv2.polylines(m, [np.array([z(*p) for p in P], np.int32)], False, (255, 0, 255), 1)
        cv2.imwrite(sys.argv[2] + '/varin.png', np.vstack(I)); return
    F_ = TU + '/../src/modely/stavby/udaje-varin-areal.js'; open(F_, 'w').write('// Vytvára tools/varin-areal.py z laserového merania (© ÚGKK SR, CC BY 4.0) a leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0), koľaje © prispievatelia OpenStreetMap (ODbL). Výšky v m n. m. k = budovy [u0, u1, v0, v1, strecha, zem, farba, druh], m = pásové mosty [u, v, u, v, šírka, výška, výška, zem, zem, druh], u = hlavy pohonov, h = haldy, t = koľaje, s = domy z mapy, ktoré model nahrádza. Neupravovať ručne.\nexport const O = ' + json.dumps({'d': OBLASTI, 'k': K, 'm': M, 'u': U, 'h': N, 't': ST, 's': SK}, separators=(',', ':')) + ';\n'); print(os.path.getsize(F_), 'B')


if __name__ == '__main__': snimka() if sys.argv[1:2] == ['snimka'] else main()
