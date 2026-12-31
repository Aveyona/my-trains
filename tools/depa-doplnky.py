#!/usr/bin/env python3
"""Doplní do assets/depa.json skutočné depá, ktoré tools/depa-vyber.py nenašiel: úzkorozchodné (Štrba OŽ, Poprad-Tatry TEŽ, Čierny Balog) a tri veľké haly (Vrútky, Fiľakovo, Haniska).
Overené na leteckých snímkach. Pridáva sa len na koniec, poradie doterajších hál sa nemení. Druhé spustenie nič nepridá.
Použitie: node tools/depa-hladaj.mjs <priečinok na dlaždice> haly.json; python3 tools/depa-doplnky.py haly.json"""
import json, os, sys
from shapely.geometry import Polygon
from shapely.ops import unary_union
KOR = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); F = KOR + '/assets/depa.json'
O = json.load(open(sys.argv[1])); D = json.load(open(F))
# stanica v hre: stred haly (šírka, dĺžka); budova rozdelená hranicou dlaždice má viac stredov
CO = [('Štrba OŽ', [(49.084643, 20.064495)]), ('Poprad-Tatry TEŽ', [(49.061851, 20.280676), (49.061828, 20.281008)]), ('Čierny Balog', [(48.746045, 19.657274)]), ('Čierny Balog', [(48.745394, 19.658771)]),
      ('Vrútky nákladná stanica', [(49.109135, 18.94831)]), ('Fiľakovo', [(48.267462, 19.832385)]), ('Haniska pri Košiciach', [(48.622541, 21.234386)])]
mam = {e for d in D for e in d['e'] if 't' not in d}
for s, L in CO:
    B = [min(O, key=lambda o: abs(o['c'][1] - la) + abs(o['c'][0] - lo)) for la, lo in L]
    e = sorted({k['e'] for b in B for k in b['k'] if k['b'] - k['a'] > 1})
    if set(e) & mam: continue
    G = unary_union([Polygon(b['R'][0]).buffer(1e-7) for b in B])
    assert G.geom_type == 'Polygon', s
    R = list(G.simplify(2e-6).exterior.coords)[:-1]; x0, y0, x1, y1 = G.bounds; p = [round((x0 + x1) * 5e6), round((y0 + y1) * 5e6)]
    D.append({'s': s, 'p': p, 'h': max(b['h'] or 5 for b in B), 'o': [[round(x * 1e7) - p[0], round(y * 1e7) - p[1]] for x, y in R], 'e': e}); print(s, len(R), 'rohov', e)
open(F, 'w').write('[' + ',\n'.join(json.dumps(d, ensure_ascii=False, separators=(',', ':')) for d in D) + ']\n')
