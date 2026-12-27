#!/usr/bin/env python3
"""Hranica krajiny z Geofabriku → rozšírené hranice pre výrez. Použitie: hranice.py <krajina.poly> <pás km> <blízko km> <priečinok>"""
import json, sys
from pyproj import Transformer
from shapely.geometry import Polygon, mapping
from shapely.ops import transform, unary_union
src, pas, bliz, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
rings, r = [], None
for l in open(src).read().split('\n')[1:]:
    q = l.split()
    if len(q) == 2: r.append((float(q[0]), float(q[1])))
    elif q and q[0] != 'END': r = []; rings.append((q[0], r))
P = unary_union([Polygon(p).buffer(0) for n, p in rings if not n.startswith('!')])
c = P.centroid; crs = f'+proj=aeqd +lat_0={c.y} +lon_0={c.x} +units=m'
A, B = Transformer.from_crs(4326, crs, always_xy=True).transform, Transformer.from_crs(crs, 4326, always_xy=True).transform
for meno, km in (('siroke', pas), ('blizke', bliz)):
    g = transform(B, transform(A, P).buffer(km * 1000).simplify(300))
    json.dump({'type': 'FeatureCollection', 'features': [{'type': 'Feature', 'properties': {}, 'geometry': mapping(g)}]}, open(f'{out}/{meno}.geojson', 'w'))
    polys = [g] if g.geom_type == 'Polygon' else list(g.geoms)
    with open(f'{out}/{meno}.poly', 'w') as f:
        f.write(meno + '\n')
        for i, p in enumerate(polys, 1): f.write(f'{i}\n' + ''.join(f'  {x:.6f} {y:.6f}\n' for x, y in p.exterior.coords) + 'END\n')
        f.write('END\n')
    print(meno, 'bbox', [round(v, 4) for v in g.bounds])
json.dump(mapping(P), open(f'{out}/krajina.geojson', 'w'))
