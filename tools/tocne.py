#!/usr/bin/env python3
"""Nájde točne, ku ktorým v koľajovej sieti vedú koľaje, a zapíše assets/tocne.json.

Výstup: [{s: stanica, p: [lon*1e7, lat*1e7] stred, r: polomer v m, k: [konce koľají pri jame, číslo hrany*2 + (1 = koniec, 0 = začiatok)]}]
Stačí jedna koľaj, rušeň sa na takej točni obráti a vráti sa. Čísla hrán platia pre aktuálnu assets/siet: po jej novom vygenerovaní treba spustiť znova, a potom aj tools/depa-vyber.py.

Použitie: python3 tools/tocne.py znacky.json   (railway=turntable zo SR, out tags geom)
"""
import json, math, os, sys
KOR = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SIET = KOR + '/assets/siet/'
D = json.load(open(sys.argv[1]))['elements']; ST = json.load(open(SIET + 'index.json'))['st']


def mt(a, b): return math.hypot((a[0] - b[0]) * 111320 * math.cos(math.radians(a[1])), (a[1] - b[1]) * 111200)


E = {}
for f in os.listdir(SIET):
    if f == 'index.json': continue
    d = json.load(open(SIET + f))
    for q, e in enumerate(d['e']):
        x = y = 0; P = []
        for k in range(0, len(e['p']), 2): x += e['p'][k]; y += e['p'][k + 1]; P.append((x / 1e7, y / 1e7))
        E[d['g'] + q] = (P[0], P[-1], e.get('a') or [], e.get('b') or [], e.get('m'))
vid = {i for i, e in E.items() if e[4] == 2}; Q = list(vid)
while Q:
    e = E[Q.pop()]
    for y in e[2] + e[3]:
        if y >> 1 in E and y >> 1 not in vid: vid.add(y >> 1); Q.append(y >> 1)
von = []
for t in D:
    if t['tags'].get('railway') != 'turntable' or not t.get('geometry'): continue
    X = [g['lon'] for g in t['geometry']]; Y = [g['lat'] for g in t['geometry']]; c = ((min(X) + max(X)) / 2, (min(Y) + max(Y)) / 2); r = max(mt(c, p) for p in zip(X, Y))
    K = [(i * 2 + k, mt(c, e[k])) for i, e in E.items() for k in (0, 1) if not e[2 + k] and abs(mt(c, e[k]) - r) < 1.5]
    st = min(ST, key=lambda s: mt(c, (s[1] / 1e7, s[2] / 1e7)))[0]
    if not K or not any(k >> 1 in vid for k, _ in K): print('vynechaná:', st, len(K), 'koľají', c[::-1]); continue
    von.append({'s': st, 'p': [round(c[0] * 1e7), round(c[1] * 1e7)], 'r': round(sum(d for _, d in K) / len(K), 2), 'k': sorted(k for k, _ in K)})
# poradie je číslo hrany mosta v hre: doterajšie točne ostanú na svojom mieste, nové idú na koniec
try: STARE = json.load(open(KOR + '/assets/tocne.json'))
except FileNotFoundError: STARE = []
kde = lambda t: next((i for i, q in enumerate(STARE) if mt([x / 1e7 for x in t['p']], [x / 1e7 for x in q['p']]) < 15), len(STARE))
von += [q for i, q in enumerate(STARE) if q['s'] == 'Vrútky nákladná stanica' and i not in {kde(t) for t in von}]  # v OSM nie je, robí ju tools/tocna-vrutky.py
chyba = set(range(len(STARE))) - {kde(t) for t in von}
if chyba: sys.exit('v nových údajoch chýbajú doterajšie točne: ' + ', '.join(STARE[i]['s'] for i in chyba))
von.sort(key=lambda t: (kde(t), t['s']))
open(KOR + '/assets/tocne.json', 'w').write('[' + ',\n'.join(json.dumps(t, ensure_ascii=False, separators=(',', ':')) for t in von) + ']\n')
print(len(von), 'točien:', ', '.join(f"{t['s']} ({len(t['k'])}, {2 * t['r']:.0f} m)" for t in von))
