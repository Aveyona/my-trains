#!/usr/bin/env python3
"""Tri závody pri stanici Bratislava-Rača (bývalý mäsokombinát, terminál pohonných hmôt, veľkosklad železa) a sklady medzi nimi: haly ako kvádre so skutočnou výškou a farbou strechy, údaje pre src/modely/stavby/raca-areal.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR 2017 (© GKÚ Bratislava, NLC, CC BY 4.0). Obrysy domov a koľaje: © prispievatelia OpenStreetMap (ODbL, cez OpenFreeMap).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py raca 48.2155 17.1735 850 850      výšky po 1 m do /tmp/kostoly/raca.npy
  3. python3 tools/raca-areal.py snimka                              letecká snímka do /tmp/kostoly/raca-celok.jpg (asi minúta)
  4. python3 tools/raca-areal.py                                     zapíše src/modely/stavby/udaje-raca-areal.js
     python3 tools/raca-areal.py nahlad /tmp/obr                     obrázok každej časti: snímka, namerané výšky a kvádre pod sebou
Delenie hál na kvádre robí tools/hricov-areal.py, tu sú len miesta. Časť: stred, otočenie osi u v stupňoch, rozsah u a v, delenie po u, kraj = hranica časti v metroch na východ a na juh od 48.2155, 17.1735 (dom patrí do časti, v ktorej má stred)."""
import glob, importlib.util, json, math, os, sys
import cv2, numpy as np
TU = os.path.dirname(os.path.abspath(__file__)); q_ = importlib.util.spec_from_file_location('hricov', TU + '/hricov-areal.py'); H = importlib.util.module_from_spec(q_); q_.loader.exec_module(H)
LA0, LO0, R = 48.2155, 17.1735, 850; KZ = 111200.0; KX = 111361 * math.cos(math.radians(LA0)); W = H.W
H.LA0, H.LO0, H.RX, H.RY, H.KX, H.KZ = LA0, LO0, R, R, KX, KZ; H.CX, H.CY = map(int, H.T.transform(LO0, LA0))
CASTI = json.load(open(TU + '/raca-casti.json'))


def snimka():
    # tools/hricov-areal.py zapisuje pod vlastným menom, preto sa cudzia snímka na chvíľu odloží
    a, b = W + 'hricov-celok.jpg', W + 'raca-odlozena.jpg'
    if os.path.exists(a): os.rename(a, b)
    H.snimka(); os.rename(a, W + 'raca-celok.jpg')
    if os.path.exists(b): os.rename(b, a)


def domy():
    F = W + 'raca-domy.json'
    if not os.path.exists(F):
        import gzip, urllib.request, mapbox_vector_tile as mvt
        N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; o = []
        X = lambda lo: int((lo + 180) / 360 * N); Y = lambda la: int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N)
        for x in range(X(17.160), X(17.187) + 1):
            for y in range(Y(48.2245), Y(48.2070) + 1):
                d = g(U.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d).get('building')
                for f in d['features'] if d else []:
                    Q = f['geometry']['coordinates']; Q = [Q] if f['geometry']['type'] == 'Polygon' else Q; e = d['extent']
                    for P in Q: o.append([[(x + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))] for p in P[0]])
        json.dump(o, open(F, 'w'))
    return json.load(open(F))


def kolaje():
    o = []
    for F in glob.glob(TU + '/../assets/siet/-21_1[123].json'):
        for e in json.load(open(F)).get('e', []):
            p = e['p']; x, y = p[0], p[1]; P = [(x, y)]
            if abs(x / 1e7 - LO0) > .03 or abs(y / 1e7 - LA0) > .02: continue
            for i in range(2, len(p), 2): x += p[i]; y += p[i + 1]; P.append((x, y))
            o.append([H.Sv.uv(a / 1e7, b / 1e7) for a, b in P])
    return o


H.kolaje = kolaje


def main():
    A = np.load(W + 'raca.npy').astype(np.float32); J = cv2.imread(W + 'raca-celok.jpg'); D = domy(); xz = lambda p: ((p[0] - LO0) * KX, (LA0 - p[1]) * KZ); V = {}
    for m, c in CASTI.items():
        K = np.array(c['kraj'], np.float32); moje = [P for P in D if cv2.pointPolygonTest(K, tuple(map(float, np.mean([xz(p) for p in P[:-1]], 0))), False) >= 0]
        c['la'], c['lo'] = round(LA0 - c['z'] / KZ, 6), round(LO0 + c['x'] / KX, 6)
        q = math.radians(c['uhol']); geo = lambda u, v: [c['lo'] + (u * math.cos(q) - v * math.sin(q)) / KX, c['la'] - (u * math.sin(q) + v * math.cos(q)) / KZ]
        moje += [[geo(*p) for p in ((a, e), (b, e), (b, f), (a, f), (a, e))] for a, b, e, f in c.get('pridaj', [])]  # hala zo snímky, ktorá v mape chýba
        V[m] = {**{k: c[k] for k in ('la', 'lo', 'uhol', 'v')}, 'd': H.cast(m, c, A, J, moje)}
    # letecká snímka je v areáli presvetlená a spoločný prepočet farieb by zo sivých striech spravil ružové
    bez = lambda f: '%02x%02x%02x' % tuple(round(int(f[i:i + 2], 16) / k * .84) for i, k in ((0, 1.15), (2, .97), (4, 1.06)))
    for c in V.values():
        for d in c['d']:
            for k in d['k']: k[6] = bez(k[6])
    if sys.argv[1:2] == ['nahlad']: return
    F = TU + '/../src/modely/stavby/udaje-raca-areal.js'; open(F, 'w').write('// Vytvára tools/raca-areal.py: závody pri stanici Bratislava-Rača, v každom časti: k = kvádre [u0, u1, v0, v1, strecha, zem (dm nad nm), farba strechy, 1 = pod strechou ide koľaj], n = nadstavby, o = okrúhle nádrže [u, v, polomer, okraj, hladina, farba], g = zem v rohoch, s = domy na skrytie. Laserové meranie (© ÚGKK SR, CC BY 4.0), letecká snímka (© GKÚ Bratislava, NLC, CC BY 4.0), obrysy © prispievatelia OpenStreetMap (ODbL). Neupravovať ručne.\nexport const R = ' + json.dumps(V, separators=(',', ':'), ensure_ascii=False) + ';\n'); print(os.path.getsize(F), 'B')


if __name__ == '__main__': snimka() if sys.argv[1:2] == ['snimka'] else main()
#!/usr/bin/env python3
"""Závod na transformátory pri Bratislave-Rači: haly ako kvádre so skutočnou výškou a farbou strechy, údaje pre src/modely/stavby/raca-areal.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR (© GKÚ Bratislava, NLC, CC BY 4.0). Obrysy domov a koľaje: © prispievatelia OpenStreetMap (ODbL, cez OpenFreeMap).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py raca 48.2222 17.1850 450 400     výšky po 1 m do /tmp/kostoly/raca.npy
  3. python3 tools/raca-areal.py snimka                             letecká snímka zo všetkých mapových listov
  4. python3 tools/raca-areal.py                                    zapíše src/modely/stavby/udaje-raca-areal.js
     python3 tools/raca-areal.py nahlad /tmp/obr                    snímka, namerané výšky a kvádre pod sebou
Výpočet je z tools/hricov-areal.py. Osi: u pozdĺž vlečky na severovýchod, v kolmo na juhovýchod."""
import gzip, importlib.util, json, math, os, sys, urllib.request
import cv2, numpy as np
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU)
q_ = importlib.util.spec_from_file_location('hricov', TU + '/hricov-areal.py'); R = importlib.util.module_from_spec(q_); q_.loader.exec_module(R)
W = R.W; R.LA0, R.LO0, R.RX, R.RY = LA0, LO0, RX, RY = 48.2222, 17.1850, 450, 400; R.KX = KX = 74194.0; R.CX, R.CY = map(int, R.T.transform(LO0, LA0))
CASTI = {'raca': {'la': LA0, 'lo': LO0, 'uhol': -32.04, 'u': [-330, 310], 'v': [-22, 232], 'del': [-330, -170, 40, 310], 'potrubie': [[[-137, 22], [-137, 43]], [[-22.5, 14], [-22.5, 43]], [[-22.5, 14], [56, 14]]]}}
# severná loď veľkej haly, cez ktorú prechádza vlečka: kvádre s koľajou sa tu rozdelia [v]
LOD = 54.5
# tu laser zmeral koruny stromov nad nízkou strechou alebo samé stromy: [u0, u1, v0, v1]; strechu skladu s oblúkom dopĺňa PRIDAJ
STROMY = [(-197, -157, 0, 36), (-216, -196, 19, 36), (85, 93, 108, 118), (95, 105, -22, -10)]
PRIDAJ = [[-189, -170, 6, 25, 137.0, 4.2], [-170, -159, 6, 25, 137.0, 4.2]]
# domy mimo závodu (záhradky, susedné firmy) ostávajú z mapy: [u0, u1, v0, v1] závodu
ZAVOD = [(-262, -150, 40, 232), (-215, -110, -22, 24), (-170, 300, -22, 214)]


def domy_lonlat():
    F = W + 'raca-domy.json'
    if os.path.exists(F): return json.load(open(F))
    import mapbox_vector_tile as mvt
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; o = []
    X = lambda lo: int((lo + 180) / 360 * N); Y = lambda la: int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N)
    for x in range(X(17.179), X(17.191) + 1):
        for y in range(Y(48.2258), Y(48.2186) + 1):
            d = g(U.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d).get('building')
            for f in d['features'] if d else []:
                Q = f['geometry']['coordinates']; Q = [Q] if f['geometry']['type'] == 'Polygon' else Q; e = d['extent']
                for P in Q: o.append([[(x + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))] for p in P[0]])
    json.dump(o, open(F, 'w')); return o


def kolaje():
    o = []
    for e in json.load(open(TU + '/../assets/siet/-21_12.json'))['e']:
        p = e['p']; x, y = p[0], p[1]; P = [(x, y)]
        for i in range(2, len(p), 2): x += p[i]; y += p[i + 1]; P.append((x, y))
        if any(abs(a / 1e7 - LO0) < .007 and abs(b / 1e7 - LA0) < .005 for a, b in P): o.append([R.Sv.uv(a / 1e7, b / 1e7) for a, b in P])
    return o


R.kolaje = kolaje


def rozdel(d):
    """hala, do ktorej vchádza koľaj, je len severná loď; zvyšok ostane plný"""
    je = lambda q: any(a <= (q[0] + q[1]) / 2 <= b and c <= (q[2] + q[3]) / 2 <= e for a, b, c, e in STROMY)
    for o in d:
        o['k'] = [q for q in o['k'] if not je(q)] + [[*p[:4], round((p[4] + p[5] - o['nm']) * 10), round((p[4] - o['nm']) * 10), '6d6552'] for p in PRIDAJ if o['u'][0] <= p[0] < o['u'][1]]; o['n'] = [q for q in o['n'] if not je(q)]
        for p in o.get('p', []): p[4] = 62  # vysoko nad vlečkou; laser miestami zmeral stromy nad potrubím
        k = []
        for q in o['k']:
            if len(q) > 7 and q[3] > LOD + 4: k += [[q[0], q[1], q[2], LOD, *q[4:]], [q[0], q[1], LOD, *q[3:7]]]
            else: k.append(q)
        o['k'] = k
    return d


def main():
    A = np.load(W + 'raca.npy').astype(np.float32); J = cv2.imread(W + 'raca-celok.jpg'); D = domy_lonlat(); V = {}
    for m, c in CASTI.items():
        R.nastav(c); S = []
        for P in D:
            u, v = np.mean([R.Sv.uv(*p) for p in P[:-1]], 0)
            if any(a < u < b and p < v < q for a, b, p, q in ZAVOD): S.append(P)
        V[m] = {**{k: c[k] for k in ('la', 'lo', 'uhol', 'v')}, 'd': rozdel(R.cast(m, c, A, J, S))}
    if sys.argv[1:2] == ['nahlad']: return
    F = TU + '/../src/modely/stavby/udaje-raca-areal.js'; open(F, 'w').write('// Vytvára tools/raca-areal.py: závod na transformátory pri Bratislave-Rači, v každej časti: k = kvádre [u0, u1, v0, v1, strecha, zem (dm nad nm), farba strechy, 1 = pod strechou ide koľaj], n = nadstavby, g = zem v rohoch, s = domy na skrytie. Laserové meranie (© ÚGKK SR, CC BY 4.0), letecká snímka (© GKÚ Bratislava, NLC, CC BY 4.0), obrysy © prispievatelia OpenStreetMap (ODbL). Neupravovať ručne.\nexport const R = ' + json.dumps(V, separators=(',', ':'), ensure_ascii=False) + ';\n'); print(os.path.getsize(F), 'B')


if __name__ == '__main__':
    if sys.argv[1:2] == ['snimka']: R.snimka(); os.replace(W + 'hricov-celok.jpg', W + 'raca-celok.jpg')
    else: main()
