#!/usr/bin/env python3
"""Kde Korytnička leží na dnešnej ceste alebo ju križuje pod malým uhlom (tam by na trati stáli autá).
python3 tools/korytnicka-cesty.py <priečinok s dlaždicami z.pbf z korytnicka.py>
"""
import sys, os, json, math
import mapbox_vector_tile as MVT
from shapely.geometry import LineString, Point
D = os.path.dirname(os.path.abspath(__file__)); T = sys.argv[1]
K = 111200 * math.cos(math.radians(48.98)); M = lambda lo, la: ((lo - 19.3) * K, (la - 48.98) * 111200)
OS = LineString([M(*p) for p in json.load(open(D + '/korytnicka.json'))['os']]); SIR = {'trunk': 5, 'primary': 5, 'secondary': 4, 'tertiary': 3.5, 'minor': 2.8, 'service': 2.2, 'track': 1.7, 'path': 1.2}
C = []
for f in os.listdir(T):
    if not f.endswith('.pbf'): continue
    x, y = map(int, f[:-4].split('_')[-2:]); n = 2 ** 14
    for q in MVT.decode(open(f'{T}/{f}', 'rb').read(), default_options={'y_coord_down': True}).get('transportation', {'features': []})['features']:
        c = q['properties'].get('class')
        if c not in SIR or q['properties'].get('brunnel') == 'tunnel': continue
        g = q['geometry']
        for l in ([g['coordinates']] if g['type'] == 'LineString' else g['coordinates'] if g['type'] == 'MultiLineString' else []):
            L = LineString([M((x + a / 4096) / n * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + b / 4096) / n))))) for a, b in l])
            if L.distance(OS) < 8: C.append((c, L))
V = {}
s = 0
while s < OS.length:
    p = OS.interpolate(s); a, b = OS.interpolate(max(0, s - 2)), OS.interpolate(min(OS.length, s + 2))
    for c, L in C:
        if L.distance(p) < SIR[c] + 1: V.setdefault(c, set()).add(round(s / 5))
    s += 5
for c, S in V.items():
    S = sorted(S); z = k = S[0]; O = []
    for q in S[1:] + [10 ** 9]:
        if q > k + 2: O.append((z * 5, k * 5)); z = q
        k = q
    print(c, ', '.join(f'{a}-{b}' for a, b in O if b - a >= 25))
