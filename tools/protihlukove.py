#!/usr/bin/env python3
"""Protihlukové steny pri trati: kde idú pozdĺž koľaje, ako ďaleko a či je koľaj na moste.

Použitie: python3 tools/protihlukove.py [výstup.json]
Steny sú v assets/okraj ako betónový plot (druh 3) s výškou inou než bežných 2,1 a 1,7 m. Vypíše súhrn a do JSON uloží miesta [šírka, dĺžka, odstup, na moste],
ktoré sa dajú pozrieť nástrojom tools/skusky/kamera-mapa.py. Polohu pri koľaji dopĺňa src/steny.js. Treba numpy a shapely."""
import glob, json, math, os, sys
import numpy as np
from shapely.geometry import LineString, Point
from shapely.strtree import STRtree
KOR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); KX, KY = 73200., 111200.; G, E = [], []
for f in glob.glob(KOR + '/assets/siet/*_*.json'):
    if os.path.basename(f).startswith('bana'): continue
    for e in json.load(open(f))['e']:
        g = LineString(np.array(e['p'], float).reshape(-1, 2).cumsum(0) / 1e7 * (KX, KY)); G.append(g); E.append(e)
T = STRtree(G); O = []; ns = 0; dl = 0
for f in sorted(glob.glob(KOR + '/assets/okraj/[0-9]*.json')):
    d = json.load(open(f))
    for t, h, *q in d['p']:
        if t != 3 or h in (21, 17, 10): continue
        P = (np.array(q, float).reshape(-1, 2).cumsum(0) + d['o']) / 1e6 * (KX, KY); L = LineString(P); ns += 1; dl += L.length
        for s in np.arange(2.5, max(L.length, 2.6), 5):
            p = L.interpolate(s); a, b = L.interpolate(max(0, s - 2)), L.interpolate(min(L.length, s + 2)); m = None
            for i in T.query(p.buffer(25)):
                g = G[i]; D = g.distance(p)
                if D > 25 or (m and D >= m[0]): continue
                u = g.project(p); c, e = g.interpolate(max(0, u - 3)), g.interpolate(min(g.length, u + 3)); m = (D, i, u, c, e)
            if not m: continue
            v = (b.x - a.x, b.y - a.y); w = (m[4].x - m[3].x, m[4].y - m[3].y); sin = abs(v[0] * w[1] - v[1] * w[0]) / (math.hypot(*v) * math.hypot(*w) or 1)
            r = E[m[1]]; most = any(x[0] / 1e5 * G[m[1]].length - 3 < m[2] < x[1] / 1e5 * G[m[1]].length + 3 for x in r.get('br', []))
            O.append([round(p.y / KY, 6), round(p.x / KX, 6), round(m[0], 1), int(most), round(math.degrees(math.asin(min(1, sin)))), ns])
print('stien', ns, 'dĺžka km', round(dl / 1000, 1), 'bodov po 5 m do 25 m od koľaje', len(O))
R = [o for o in O if o[4] < 20]; print('rovnobežne', len(R), 'z toho pri moste', sum(o[3] for o in R)); H = np.histogram([o[2] for o in R], [0, 1.2, 2.6, 3.5, 5, 7, 10, 14, 20, 25]); print('odstup', dict(zip(H[1][:-1].tolist(), H[0].tolist())))
if len(sys.argv) > 1: json.dump(O, open(sys.argv[1], 'w'))
