#!/usr/bin/env python3
"""Z výsledkov tools/kontrola.py spraví zoznam pre administráciu (assets/kontrola.json). To isté miesto z okolia dvoch staníc je len raz.
Použitie: python3 tools/kontrola-vyber.py verzia datum vysledok.json [ďalší.json …]"""
import json, sys
V = {}
for f in sys.argv[3:]: V.update(json.load(open(f)))
MENA = {'stoziar': 'Stožiar', 'navestidlo': 'Návestidlo', 'zastavka': 'Zastávka', 'stlp': 'Stĺp', 'strom': 'Strom', 'lampa': 'Lampa', 'auto': 'Zaparkované auto', 'znacka': 'Značka', 'kontajner': 'Kontajner', 'dom': 'Dom', 'budovy': 'Budovy', 'tabula': 'Tabuľa', 'lavicka': 'Lavička'}
CESTY = {'service': 'obslužná cesta', 'minor': 'miestna cesta', 'tertiary': 'cesta III. triedy', 'secondary': 'cesta II. triedy', 'primary': 'cesta I. triedy', 'trunk': 'rýchlostná cesta', 'motorway': 'diaľnica'}
D, O, bolo = [], [], set()
for st, L in sorted(V.items()):
    for d, lo, la, t, v in L:
        k = (d, round(lo / 300), round(la / 200))
        if k in bolo: continue
        bolo.add(k); a, b = d.split(' ', 1); n = MENA.get(a, a) + ' ' + b
        if n not in D: D.append(n)
        t = CESTY.get(t, t); t += (', ' if t else '') + ('prekrytie %d %%' % v if a == 'budovy' else ('%.1f m' % v).replace('.', ',')); O.append([D.index(n), st, round(la / 1e7, 5), round(lo / 1e7, 5), t])
P = sorted(range(len(D)), key=lambda i: -sum(o[0] == i for o in O)); O = [[P.index(o[0]), *o[1:]] for o in O]
json.dump({'verzia': sys.argv[1], 'datum': sys.argv[2], 'stanic': len(V), 'druhy': [D[i] for i in P], 'miesta': sorted(O)}, open('assets/kontrola.json', 'w'), ensure_ascii=False, separators=(',', ':')); print(len(V), 'staníc', len(O), 'miest', {D[i]: sum(o[0] == j for o in O) for j, i in enumerate(P)})
