#!/usr/bin/env python3
"""Hlavné cesty na Mapu: assets/cesty-mapa.json z dlaždíc OpenFreeMap (OpenStreetMap, ODbL).

  python3 tools/cesty-mapa.py [priečinok na dlaždice]     (pip install mapbox_vector_tile shapely)

Súbor: {"v", "zdroj", "c": [[trieda, [x, y, dx, dy, …]]], "m": [[číslo cesty, x, y]]}, súradnice v 1/10000 stupňa.
Trieda: 0 diaľnica a rýchlostná cesta, 1 cesta I. triedy, 2 cesta II. triedy.
Je len na kreslenie: dva smery diaľnice sú jedna čiara, presnosť asi 100 m. Po zmene zvýšiť VERZIA v src/mapa-cesty.js.
"""
import collections, json, math, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import mapbox_vector_tile as MVT
from shapely.geometry import LineString, MultiLineString, Point, Polygon
from shapely.ops import linemerge, unary_union
from shapely.strtree import STRtree

T = sys.argv[1] if len(sys.argv) > 1 else '/tmp/ofm'; os.makedirs(T, exist_ok=True)
Z, KOR = 10, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); N = 2 ** Z; KX = 0.66  # stupeň dĺžky voči stupňu šírky
M = 1 / 111320  # meter v stupňoch šírky
ix = lambda lo: (lo + 180) / 360 * N
iy = lambda la: (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N
URL = json.loads(subprocess.check_output(['curl', '-fsS', 'https://tiles.openfreemap.org/planet']))['tiles'][0]
def daj(k):
    f = f'{T}/{Z}_{k[0]}_{k[1]}.pbf'
    if not os.path.exists(f): subprocess.run(['curl', '-fsS', '--compressed', '--retry', '3', '-o', f, URL.format(z=Z, x=k[0], y=k[1])], check=True)
    return k, MVT.decode(open(f, 'rb').read(), default_options={'y_coord_down': True})

h, x, y, B = json.load(open(KOR + '/assets/mapa-sr.json'))['h'], 0, 0, []  # hranica: rozdiely v 1/10000 stupňa
for i in range(0, len(h), 2): x += h[i]; y += h[i + 1]; B.append((x / 1e4 * KX, y / 1e4))
SR = Polygon(B).buffer(0)
K = [(x, y) for x in range(int(ix(16.83)), int(ix(22.57)) + 1) for y in range(int(iy(49.62)), int(iy(47.73)) + 1)]
def bod(k, x, y, E): X, Y = k[0] + x / E, k[1] + y / E; return ((X / N * 360 - 180) * KX, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * Y / N)))))
def ciary(g): return [g['coordinates']] if g['type'] == 'LineString' else g['coordinates'] if g['type'] == 'MultiLineString' else []

TR, ME = [[], [], []], []
with ThreadPoolExecutor(8) as P:
    for k, D in P.map(daj, K):
        for v, kam in (('transportation', 0), ('transportation_name', 1)):
            if v not in D: continue
            E = D[v]['extent']
            for f in D[v]['features']:
                q = f['properties']; c = q.get('class')
                if c not in ('motorway', 'trunk', 'primary', 'secondary') or (kam == 0 and q.get('ramp')): continue
                for L in ciary(f['geometry']):
                    if len(L) < 2: continue
                    # dlaždice sa na okrajoch prekrývajú, preto orez na vlastnú plochu
                    g = LineString(L).intersection(Polygon([(0, 0), (E, 0), (E, E), (0, E)]))
                    for h in getattr(g, 'geoms', [g]):
                        if h.geom_type != 'LineString' or h.length < 1: continue
                        l = LineString([bod(k, x, y, E) for x, y in h.coords])
                        if kam: ME.append((l, str(q.get('ref') or '')))
                        else: TR[{'motorway': 0, 'trunk': 1, 'primary': 1, 'secondary': 2}[c]].append(l)
print('dlaždice', len(K), 'úseky', [len(t) for t in TR], 'mená', len(ME))

def casti(g): return [q for q in getattr(g, 'geoms', [g]) if q.geom_type == 'LineString' and q.length > 0]
def spoj(L): U = unary_union(L); return casti(linemerge(U) if U.geom_type != 'LineString' else U)
def zrid(L, d, mini):
    """dva smery cesty zlúči do jednej čiary: ďalšia čiara ostane len tam, kde je od prijatých ďalej ako d metrov"""
    Q = []
    for l in sorted(L, key=lambda q: -q.length):
        bl = [Q[i] for i in STRtree(Q).query(l.buffer(d * M))] if Q else []
        if not bl: 
            if l.length > mini * M: Q.append(l)
            continue
        U = unary_union(bl)
        for c in casti(l.difference(U.buffer(d * M))):
            if c.length < mini * M: continue
            C = list(c.coords)
            for konc in (0, -1):  # konce vrátiť na cestu, od ktorej sa odpojili
                b = Point(C[konc]); q = U.interpolate(U.project(b)) if U.geom_type == 'LineString' else min((g.interpolate(g.project(b)) for g in U.geoms), key=b.distance)
                if q.distance(b) < d * 1.5 * M: C.insert(0, (q.x, q.y)) if konc == 0 else C.append((q.x, q.y))
            Q.append(LineString(C))
    return Q

ok = lambda r: re.fullmatch(r'[DR]\d+[a-z]?', r)
RY = [l for l, r in ME if any(ok(x) for x in r.split(';'))]; RB = unary_union(RY).buffer(60 * M)  # rýchlostná cesta býva v mape aj ako trunk
T1 = spoj(TR[1]); ryc, TR[1] = [], []
for l in T1:
    v = [q for q in casti(l.intersection(RB)) if q.length > 1500 * M]; ryc += v; TR[1] += casti(l.difference(unary_union([q.buffer(1e-7) for q in v]))) if v else [l]
TR[0] += ryc
V, km = [], []
for k, (d, mini, tol) in enumerate(((130, 900, 60), (60, 350, 60), (60, 350, 80))):
    L = [c for l in spoj(TR[k]) for c in casti(l.intersection(SR))]; Q = spoj(zrid(L, d, mini)); km.append(round(sum(q.length for q in Q) / M / 1000))
    for q in sorted(Q, key=lambda q: -q.length):
        P = [(round(x / KX * 1e4), round(y * 1e4)) for x, y in q.simplify(tol * M).coords]; o = [*P[0]]
        for a, b in zip(P, P[1:]): o += [b[0] - a[0], b[1] - a[1]]
        V.append([k, o])
# čísla diaľnic a rýchlostných ciest asi každých 22 km
S = collections.defaultdict(list)
for l, r in ME:
    for x in r.split(';'):
        if ok(x): S[x] += casti(l.intersection(SR))
Zn = []
for r, L in sorted(S.items()):
    B = []
    for l in sorted(spoj(L), key=lambda q: -q.length):
        n = max(1, round(l.length / M / 22000))
        for i in range(n):
            q = l.interpolate((i + 0.5) / n, normalized=True)
            if all(q.distance(b) > 14000 * M for b in B): B.append(q)
    Zn += [[r, round(q.x / KX * 1e4), round(q.y * 1e4)] for q in B]
F = KOR + '/assets/cesty-mapa.json'; json.dump({'v': 1, 'zdroj': '© OpenStreetMap, ODbL', 'c': V, 'm': Zn}, open(F, 'w'), separators=(',', ':'), ensure_ascii=False)
print('km podľa triedy', km, 'čiary', len(V), 'značky', len(Zn), sorted({z[0] for z in Zn}), os.path.getsize(F) // 1024, 'kB')
