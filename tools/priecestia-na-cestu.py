#!/usr/bin/env python3
"""Priecestia, ktoré v údajoch neležia presne na ceste alebo majú iný smer: python3 tools/priecestia-na-cestu.py <priečinok na dlaždice> [zapis]
Každé priecestie z assets/siet sa posunie po svojej koľaji (najviac 14 m) na miesto, kde ju cesta z mapy naozaj križuje, a smer cesty sa opraví, keď sa líši o viac než 20°. Bez križovania sa nemení nič.
Keď na tom istom mieste už priecestie je, zdvojené sa zruší. Posúva sa aj poloha v assets/navestidla-odhad.json (bez). Potom node tools/zastavenia.mjs a zvýšiť VERZIA v src/zastavenie.js aj src/navestidla-odhad.js.
Cesty: tiles.openfreemap.org (tie isté kreslí hra; © prispievatelia OpenStreetMap, ODbL). Treba: urllib3, mapbox-vector-tile, shapely, numpy."""
import collections, glob, gzip, json, math, os, sys
from concurrent.futures import ThreadPoolExecutor
import mapbox_vector_tile as MVT, numpy as np, urllib3
from shapely.geometry import LineString
from shapely.ops import substring
KOR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); T = sys.argv[1]; ZAP = 'zapis' in sys.argv; os.makedirs(T, exist_ok=True); n = 2 ** 14; KX, KY = 73200., 111200.
AUTA = {'motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'minor', 'service', 'track'}
tx = lambda lo: (lo + 180) / 360 * n; ty = lambda la: (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * n
B = {}; P = []
for f in sorted(glob.glob(KOR + '/assets/siet/*_*.json')):
    if os.path.basename(f).startswith('bana'): continue
    B[f] = d = json.load(open(f)); G = {}
    for x in d['x']:
        i = x[0] - d['g']
        if not 0 <= i < len(d['e']): continue
        g = G.get(i) or G.setdefault(i, LineString(np.array(d['e'][i]['p'], float).reshape(-1, 2).cumsum(0) / 1e7 * (KX, KY))); P.append((f, x, g, g.interpolate(x[1] / 1e5, normalized=True)))
S = {(int(tx((z.x + a) / KX)), int(ty((z.y + b) / KY))) for *_, z in P for a in (-25, 25) for b in (-25, 25)}
ca = os.environ.get('SSL_CERT_FILE'); H = urllib3.ProxyManager(os.environ['HTTPS_PROXY'], maxsize=10, ca_certs=ca) if os.environ.get('HTTPS_PROXY') else urllib3.PoolManager(maxsize=10, ca_certs=ca)
U = json.loads(H.request('GET', 'https://tiles.openfreemap.org/planet').data)['tiles'][0]
def stiahni(q):
    c = f'{T}/{q[0]}_{q[1]}.pbf'
    if not os.path.exists(c):
        r = H.request('GET', U.replace('{z}', '14').replace('{x}', str(q[0])).replace('{y}', str(q[1])))
        if r.status == 200: open(c, 'wb').write(r.data)
with ThreadPoolExecutor(10) as E: list(E.map(stiahni, S))
M = {}
def mapa(q):
    if q in M: return M[q]
    C = []; a, b = q; f = f'{T}/{a}_{b}.pbf'
    if os.path.exists(f):
        r = open(f, 'rb').read(); r = gzip.decompress(r) if r[:2] == b'\x1f\x8b' else r
        for o in MVT.decode(r, default_options={'y_coord_down': True}).get('transportation', {'features': []})['features']:
            q2 = o['properties']; G = o['geometry']
            if q2.get('class') not in AUTA or q2.get('brunnel') in ('bridge', 'tunnel') or 'LineString' not in G['type']: continue
            for c in [G['coordinates']] if G['type'] == 'LineString' else G['coordinates']:
                if len(c) > 1: C.append(LineString([(((a + x / 4096) / n * 360 - 180) * KX, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (b + y / 4096) / n)))) * KY) for x, y in c]))
    M[q] = C; return C
O = collections.Counter(); Z = []; hotove = collections.defaultdict(list)
for f, x, g, z in P:
    C = [c for q in {(int(tx((z.x + a) / KX)), int(ty((z.y + b) / KY))) for a in (-25, 25) for b in (-25, 25)} for c in mapa(q) if c.distance(z) < 16]
    s0 = x[1] / 1e5 * g.length; kus = substring(g, max(0, s0 - 14), min(g.length, s0 + 14)); naj = None; ux, uy = x[2], -x[3]
    for c in C:
        k = c.intersection(kus)
        for p in getattr(k, 'geoms', [k]):
            if p.is_empty or p.geom_type != 'Point': continue
            m = c.project(p); a, b = c.interpolate(max(0, m - 5)), c.interpolate(min(c.length, m + 5)); l = math.hypot(b.x - a.x, b.y - a.y) or 1; dx, dy = (b.x - a.x) / l, (b.y - a.y) / l; co = dx * ux + dy * uy
            if co < 0: dx, dy, co = -dx, -dy, -co
            s = g.project(p); t = [g.interpolate(max(0, s - 3)), g.interpolate(min(g.length, s + 3))]; lk = math.hypot(t[1].x - t[0].x, t[1].y - t[0].y) or 1; si = abs(dx * (t[1].y - t[0].y) - dy * (t[1].x - t[0].x)) / lk
            v = abs(s - s0) + (1 - co) * 12
            if si > .26 and co > .5 and (naj is None or v < naj[0]): naj = (v, s, dx, dy, co)
    if naj is None: print("nekrižuje", x, "najbližšia cesta", round(min([c.distance(z) for c in C], default=99), 1), f"{z.y / KY:.6f},{z.x / KX:.6f}", "úzka" if "chz" in f or "kor" in f else ""); O['cesta nekrižuje koľaj'] += 1; hotove[x[0]].append(s0); continue
    _, s, dx, dy, co = naj; pos = abs(s - s0) > 1.2; uhol = co < math.cos(math.radians(20))
    if not pos and not uhol: O['v poriadku'] += 1; hotove[x[0]].append(s0); continue
    dvoj = any(q is not x and q[0] == x[0] and abs(q[1] / 1e5 * g.length - s) < 6 for q in B[f]['x']) and pos
    O['zdvojené'if dvoj else 'posun' if pos else 'smer'] += 1; Z.append((f, x, s / g.length * 1e5, dx, -dy, dvoj)); print('zdvojené' if dvoj else 'posun' if pos else 'smer', x[:2], 'o', round(s - s0, 1), 'm, uhol', round(math.degrees(math.acos(min(1, co)))), f'{z.y / KY:.6f},{z.x / KX:.6f}')
print(len(P), 'priecestí', dict(O))
if not ZAP: sys.exit()
nav = json.load(open(KOR + '/assets/navestidla-odhad.json'))
for f, x, s, dx, dy, dvoj in Z:
    l = nav['bez'].get(str(x[0]), []); st = x[1]; s = min(99999, max(1, round(s)))
    if dvoj:
        B[f]['x'] = [q for q in B[f]['x'] if q is not x]
        if st in l: l.remove(st)
        continue
    if st in l: l[l.index(st)] = s
    x[1:4] = [s, round(dx, 3), round(dy, 3)]
nav['bez'] = {k: v for k, v in nav['bez'].items() if v}
for f in {z[0] for z in Z}: json.dump(B[f], open(f, 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump(nav, open(KOR + '/assets/navestidla-odhad.json', 'w'), ensure_ascii=False, separators=(',', ':'))
