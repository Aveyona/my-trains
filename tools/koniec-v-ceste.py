#!/usr/bin/env python3
"""Kusé koľaje, ktoré sa končia uprostred cesty: python3 tools/koniec-v-ceste.py <priečinok na dlaždice> [zapis]
Koniec koľaje sa porovná s cestami z tiles.openfreemap.org (tie isté kreslí hra; © prispievatelia OpenStreetMap, ODbL), so šírkami ciest ako v src/land.js.
Bez brány haly za cestou sa koľaj skráti 1,5 m pred okraj cesty a priecestie za novým koncom sa zruší. Keď je do 5 m za koncom dom, koľaj ostane (vedie do brány) a dostane kľúč kz = 1: v ceste sa nekreslí zarážadlo ani jeho terče.
Čísla hrán sa nemenia, polohy na skrátenej hrane (stotisíciny dĺžky) sa prepočítajú aj v assets/navestidla-odhad.json. Potom node tools/zastavenia.mjs a zvýšiť VERZIA. Druhé spustenie už nič nemení.
Treba: urllib3, mapbox-vector-tile, shapely, numpy."""
import collections, glob, gzip, json, math, os, sys
from concurrent.futures import ThreadPoolExecutor
import mapbox_vector_tile as MVT, numpy as np, urllib3
from shapely.geometry import LineString, Point, shape
from shapely.ops import unary_union, substring
KOR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); T = sys.argv[1]; ZAP = 'zapis' in sys.argv; os.makedirs(T, exist_ok=True); n = 2 ** 14; KX, KY = 73200., 111200.
W = {'motorway': 11, 'trunk': 9, 'primary': 8, 'secondary': 7, 'tertiary': 6.5, 'minor': 5.4, 'service': 4, 'track': 2.8}; NAJ = 45.
tx = lambda lo: (lo + 180) / 360 * n; ty = lambda la: (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * n
B, F, K = {}, {}, []
for f in sorted(glob.glob(KOR + '/assets/siet/*_*.json')):
    if os.path.basename(f).startswith('bana'): continue
    B[f] = d = json.load(open(f))
    for i, e in enumerate(d['e']):
        for k in 'ab':
            if e.get(k): continue
            p = np.array(e['p'], float).reshape(-1, 2).cumsum(0) / 1e7 * (KX, KY)
            if k == 'a': p = p[::-1]
            K.append((f, d['g'] + i, e, k, LineString(p[::-1])))  # čiara začína na konci koľaje
S = {(int(tx((x + a) / KX)), int(ty((y + b) / KY))) for *_, g in K for x, y in [g.coords[0]] for a in (-30, 30) for b in (-30, 30)}
ca = os.environ.get('SSL_CERT_FILE'); H = urllib3.ProxyManager(os.environ['HTTPS_PROXY'], maxsize=10, ca_certs=ca) if os.environ.get('HTTPS_PROXY') else urllib3.PoolManager(maxsize=10, ca_certs=ca)
U = json.loads(H.request('GET', 'https://tiles.openfreemap.org/planet').data)['tiles'][0]
def stiahni(q):
    c = f'{T}/{q[0]}_{q[1]}.pbf'
    if not os.path.exists(c):
        r = H.request('GET', U.replace('{z}', '14').replace('{x}', str(q[0])).replace('{y}', str(q[1])))
        if r.status == 200: open(c, 'wb').write(r.data)
with ThreadPoolExecutor(10) as P: list(P.map(stiahni, S))
M = {}
def mapa(a, b):
    if (a, b) in M: return M[a, b]
    C, D = [], []; f = f'{T}/{a}_{b}.pbf'
    if os.path.exists(f):
        r = open(f, 'rb').read(); r = gzip.decompress(r) if r[:2] == b'\x1f\x8b' else r; d = MVT.decode(r, default_options={'y_coord_down': True})
        m = lambda c: [(((a + x / 4096) / n * 360 - 180) * KX, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (b + y / 4096) / n)))) * KY) for x, y in c]
        for o in d.get('transportation', {'features': []})['features']:
            q = o['properties']; w = W.get(q.get('class')); G = o['geometry']
            if not w or q.get('brunnel') in ('bridge', 'tunnel') or 'LineString' not in G['type']: continue
            if q.get('oneway') and 5.4 <= w <= 8: w = w / 2 + 1.5
            C += [(LineString(m(c)).buffer(w / 2, cap_style=2), q['class']) for c in ([G['coordinates']] if G['type'] == 'LineString' else G['coordinates']) if len(c) > 1]
        for o in d.get('building', {'features': []})['features']:
            G = o['geometry']
            for c in [G['coordinates']] if G['type'] == 'Polygon' else G['coordinates'] if G['type'] == 'MultiPolygon' else []:
                g = shape({'type': 'Polygon', 'coordinates': [m(c[0])]}).buffer(0)
                if not g.is_empty: D.append(g)
    M[a, b] = C, D; return M[a, b]
O = collections.Counter(); Z = []
for f, i, e, k, g in K:
    z = Point(g.coords[0]); a0, b0 = tx(z.x / KX), ty(z.y / KY); C, D = [], []
    for a, b in {(int(tx((z.x + q) / KX)), int(ty((z.y + r) / KY))) for q in (-30, 30) for r in (-30, 30)}: c, d = mapa(a, b); C += c; D += d
    V = [(c, t) for c, t in C if c.distance(z) < 60]; t = [t for c, t in V if c.distance(z) < 0.5]
    if not t: continue
    O['v ceste'] += 1; U2 = unary_union([c for c, _ in V]).buffer(1.5); von = next((s for s in np.arange(0, min(NAJ, g.length), .5) if not U2.contains(g.interpolate(s)) and not U2.intersects(g.interpolate(s))), None)
    p, r = g.coords[0], g.interpolate(3); l = math.hypot(p[0] - r.x, p[1] - r.y) or 1; vpred = LineString([r, (p[0] + (p[0] - r.x) / l * 5, p[1] + (p[1] - r.y) / l * 5)]); dom = any(d.intersects(vpred) for d in D)
    L = g.length; stan = any((s if k == 'a' else 1e5 - s) / 1e5 * L < (von or 0) + 5 for _, s in e.get('st', []))
    druh = 'hala' if dom else 'celá v ceste' if von is None else 'krátka' if L - von < 25 else 'stanica' if stan else 'skrátiť'; O[druh] += 1; Z.append((f, i, e, k, g, von, druh)); print(druh, i, k, t[0], 'dĺžka', round(L), 'skrátiť o', von, f'{z.y / KY:.6f},{z.x / KX:.6f}', 'kz' if e.get('kz') else '')
print(len(K), 'koncov,', dict(O))
if not ZAP: sys.exit()
nav = json.load(open(KOR + '/assets/navestidla-odhad.json')); zm = collections.Counter()
for f, i, e, k, g, von, druh in Z:
    d = B[f]
    if druh != 'skrátiť':
        if not e.get('kz'): e['kz'] = 1; zm['bez zarážadla'] += 1
        continue
    L = g.length; q = substring(g, von, L); c = np.round(np.array(q.coords) / (KX, KY) * 1e7).astype(int); h = np.array(e['h'], float).cumsum()
    if k == 'b': c = c[::-1]
    od, do = (von, L) if k == 'a' else (0, L - von); N = lambda s: (s / 1e5 * L - od) / (do - od) * 1e5; R = lambda s: int(round(min(1e5, max(0, N(s)))))
    e['p'] = [int(v) for v in np.concatenate([c[:1], np.diff(c, axis=0)]).ravel()]; hn = np.round(np.interp(np.linspace(od, do, len(h)), np.linspace(0, L, len(h)), h)).astype(int); e['h'] = [int(hn[0])] + [int(v) for v in np.diff(hn)]
    for kl in ('br', 'tu', 'sp', 'oz'):
        if e.get(kl): e[kl] = [[R(a), R(b)] for a, b in e[kl] if N(b) > 0 and N(a) < 1e5]
    e['st'] = [[a, R(s)] for a, s in e['st']] if e.get('st') else e.get('st')
    if not e['st']: e.pop('st')
    v = []; [v.append([R(a), b]) if not v or R(a) > 0 else v.__setitem__(-1, [0, b]) for a, b in e['v'] if N(a) < 1e5]; v[0][0] = 0; e['v'] = v
    x = d['x']; d['x'] = [q for q in x if q[0] != i or 0 < N(q[1]) < 1e5]; zm['zrušené priecestia'] += len(x) - len(d['x'])
    for q in d['x'] + d.get('sg', []) + d.get('zn', []):
        if q[0] == i: q[1] = R(q[1])
    for kl in ('sg', 'zn'):
        for q in nav[kl].get(str(i), []): q[0] = R(q[0])
    if str(i) in nav['bez']: nav['bez'][str(i)] = [R(s) for s in nav['bez'][str(i)] if 0 < N(s) < 1e5]
    if any(q.startswith(f'{i},') for q in nav['pos']): print('POZOR: hrana', i, 'má v navestidla-odhad.json ručnú polohu (pos), treba ju opraviť')
    zm['skrátené'] += 1
for f, d in B.items(): json.dump(d, open(f, 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump(nav, open(KOR + '/assets/navestidla-odhad.json', 'w'), ensure_ascii=False, separators=(',', ':')); print(dict(zm))
