#!/usr/bin/env python3
"""My Trains: podrobné okolie jednej stanice z OpenStreetMap pre databázu (data/stanice/<stanica>.json).

Použitie:  python3 -I tools/stanica.py "Liptovská Teplá" 49.099743 19.4165905 data/stanice/liptovska-tepla.json [polomer m]
Súbor sa po aktualizácii doplnku načíta do tabuľky mytn_stanice; vo WordPresse sa dá ďalej upravovať (My Trains, Okolie staníc).
"""
import json, math, subprocess, sys
import xml.etree.ElementTree as ET
NM, LAT, LON, OUT = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
R = float(sys.argv[5]) if len(sys.argv) > 5 else 320
KY, KX = 111210.0, 111320.0 * math.cos(math.radians(LAT))
a, b = R * 1.1 / KX, R * 1.1 / KY
xml = subprocess.run(['curl', '-fsS', 'https://api.openstreetmap.org/api/0.6/map?bbox=%.6f,%.6f,%.6f,%.6f' % (LON - a, LAT - b, LON + a, LAT + b)], capture_output=True, check=True).stdout
N, W = {}, []
for e in ET.fromstring(xml):
    t = {x.get('k'): x.get('v') for x in e.findall('tag')}
    if e.tag == 'node':
        N[e.get('id')] = (float(e.get('lon')), float(e.get('lat')), t)
    elif e.tag == 'way':
        W.append(([x.get('ref') for x in e.findall('nd')], t))
g = lambda p: [round(p[0] * 1e7), round(p[1] * 1e7)]
m = lambda p: math.hypot((p[0] - LON) * KX, (p[1] - LAT) * KY)
o = dict(nazov=NM, zdroj='© prispievatelia OpenStreetMap (ODbL)', parkoviska=[], chodniky=[], prechody=[], zastavky=[], stlpy=[], vedenia=[], kontajnery=[], budovy=[], stromy=[])
for x, y, t in N.values():
    if m((x, y)) > R:
        continue
    if t.get('railway') == 'crossing':
        o['prechody'].append(g((x, y)))
    elif t.get('highway') == 'bus_stop':
        o['zastavky'].append(dict(p=g((x, y)), n=t.get('name', NM), pristresok=int(t.get('shelter') == 'yes')))
    elif t.get('power') == 'pole':
        o['stlpy'].append(dict(p=g((x, y)), trafo=int('transformer' in t)))
    elif t.get('amenity') == 'recycling':
        o['kontajnery'].append(g((x, y)))
    elif t.get('natural') == 'tree':
        o['stromy'].append(g((x, y)))
    if t.get('shop') and t.get('name'):
        o['budovy'].append(dict(p=g((x, y)), n=t['name']))
for nd, t in W:
    p = [N[n] for n in nd if n in N]
    if len(p) < 2 or min(m(q) for q in p) > R:
        continue
    pts = [g(q) for q in p]
    if t.get('amenity') == 'parking':
        o['parkoviska'].append(dict(p=pts, povrch='strk' if t.get('surface') in ('gravel', 'unpaved', 'ground') else 'asfalt'))
    elif t.get('highway') in ('footway', 'path', 'pedestrian', 'steps'):
        o['chodniky'].append(dict(p=pts, s=1.8))
    elif t.get('power') in ('line', 'minor_line'):
        o['vedenia'].append(pts)
    elif 'building' in t and (t.get('name') or t.get('building:colour') or t.get('building:levels')) and t.get('building') != 'train_station':
        c = [sum(q[0] for q in p[:-1]) / (len(p) - 1), sum(q[1] for q in p[:-1]) / (len(p) - 1)]
        q = dict(p=g(c))
        if t.get('name'):
            q['n'] = t['name']
        if t.get('building:colour'):
            q['farba'] = t['building:colour']
        if t.get('building:levels'):
            q['poschodia'] = float(t['building:levels'])
        o['budovy'].append(q)
json.dump(o, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print({k: len(v) for k, v in o.items() if isinstance(v, list)})
