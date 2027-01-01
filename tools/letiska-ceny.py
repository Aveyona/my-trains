#!/usr/bin/env python3
"""data/letiska-planes.json: letiská na kúpu v My Planes okrem štyroch, ktoré majú cenu v includes/letiska.php. Spustiť po tools/letiska.py: python3 tools/letiska-ceny.py [vypis]
Ceny 60 000 až 1 000 000 € podľa veľkosti schválil majiteľ 1. 1. 2027. Veľkosť = dĺžka najdlhšej dráhy (45 %), spevnená dráha (25 %), zastavaná plocha budov (30 %).
Záznam: n názov, kod ICAO, typ, lo, la, cena €, dr dĺžka dráhy m, po povrch (0 asfalt, 1 betón, 2 tráva), bud počet budov, st najbližšia stanica. Zrušené letiská (zr) sa nepredávajú."""
import json, os, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); L = json.load(open(R + '/assets/letiska.json'))['L']; M = json.load(open(R + '/tools/letisko-areal-podorysy.json')); MA = {'bratislava', 'kosice', 'poprad', 'liskova'}; V = {}
DLZKA = {'lztr': 1200}  # Boleráz: mapa má dráhu 2 693 m, adresár letísk OurAirports 1 200 m
for l in L:
    if l['id'] in MA or l.get('zr'): continue
    B = [q for q in [*l['prvky'], *M.get(l['id'], [])] if q['q'] in (3, 4, 5)]; D = [q for q in l['prvky'] if q['q'] == 0]; d = max(D, key=lambda q: q['l'], default=None); m = DLZKA.get(l['id'], d['l'] / 10 if d else 0)
    x = min(1, max(0, (m - 200) / 2300)); pl = sum(abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(q['b'], q['b'][1:] + q['b'][:1]))) / 200 if q.get('b') else q['l'] * q['w'] / 100 for q in B)
    V[l['id']] = dict(n=l['n'], kod=l.get('icao', ''), typ=l['typ'], lo=round(l['p'][0] / 1e7, 5), la=round(l['p'][1] / 1e7, 5), v=.45 * x ** 1.2 + .25 * (x ** .7 if d and d['po'] < 2 else 0) + .3 * min(1, pl / 25000) ** .6, dr=round(m), po=d['po'] if d else 2, bud=len(B), st=l.get('st', ''))
a, b = min(q['v'] for q in V.values()), max(q['v'] for q in V.values())
for q in V.values(): c = 60000 + 940000 * (q.pop('v') - a) / (b - a); k = 5000 if c < 200000 else 10000; q['cena'] = int(round(c / k) * k)
V = dict(sorted(V.items(), key=lambda q: (-q[1]['cena'], q[1]['n']))); open(R + '/data/letiska-planes.json', 'w').write('{\n' + ',\n'.join(json.dumps(k) + ':' + json.dumps(q, ensure_ascii=False, separators=(',', ':')) for k, q in V.items()) + '\n}\n'); print(len(V), 'letísk')
if 'vypis' in sys.argv: [print(f"{q['cena']:>8} {q['n']} {q['typ']} {q['dr']} m {q['po']} budov {q['bud']}") for q in V.values()]
