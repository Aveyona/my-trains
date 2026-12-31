#!/usr/bin/env python3
"""Zoznam skutočných dep na kúpu: assets/depa.json -> data/depa-predaj.json. Kupuje sa celé depo v stanici so všetkými halami.
Cena = 200 000 € + 30 000 € za koľaj v hale + 40 € za m², zaokrúhlená na 10 000 €. Kľúč depa sa po vydaní nesmie zmeniť, ukladá sa hráčom.
Použitie: python3 tools/depa-predaj.py"""
import json, math, os, re, unicodedata
KOR = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = {}
for d in json.load(open(KOR + '/assets/depa.json')):
    if 't' in d: continue
    lat = d['p'][1] / 1e7; kx = 111320 * math.cos(math.radians(lat)); o = [(x / 1e7 * kx, y / 1e7 * 110574) for x, y in d['o']]
    m2 = abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(o, o[1:] + o[:1]))) / 2
    q = D.setdefault(d.get('d', d['s']), {'st': d['s'], 'd': d.get('d'), 'lr': d.get('lr'), 'hal': 0, 'kol': 0, 'm2': 0, 'P': []}); q['hal'] += 1; q['kol'] += len(d['e']); q['m2'] += m2; q['P'].append((m2, d['p']))
RZ = {'Štrba OŽ': 1000, 'Poprad-Tatry TEŽ': 1000, 'Čierny Balog': 760}; V = {}
KLUC = {'Dolné depo pri Trenčíne': 'trencin-dolne', 'Lesné depo pri Trenčíne': 'trencin-lesne', 'Horné depo pri Trenčíne': 'trencin-horne'}  # depá s vlastným menom (tools/depa-trencin.py)
SCHVALENE = {'Bratislava-Rača': 1210000, 'Poprad-Tatry': 520000, 'Dolné depo pri Trenčíne': 330000, 'Lesné depo pri Trenčíne': 270000, 'Horné depo pri Trenčíne': 350000}  # ceny schválil majiteľ 31. 12. 2026, neskôr sa v halách našli ďalšie koľaje
for s in sorted(D):
    q = D[s]; k = KLUC.get(s) or re.sub('[^a-z]+', '-', unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode()).strip('-')[:20].strip('-'); p = max(q['P'])[1]
    assert k not in V, k
    V[k] = {'n': q['d'] or 'Depo ' + s, 'st': q['st'], **({'d': s, 'lr': 1} if q['lr'] else {}), 'lo': round(p[0] / 1e7, 5), 'la': round(p[1] / 1e7, 5), 'hal': q['hal'], 'kol': q['kol'], 'm2': round(q['m2'], -1).__int__(), 'rz': RZ.get(s, 1435), 'cena': SCHVALENE.get(s) or round((200000 + 30000 * q['kol'] + 40 * q['m2']) / 1e4) * 10000}
open(KOR + '/data/depa-predaj.json', 'w').write('{\n' + ',\n'.join(f'{json.dumps(k)}:{json.dumps(v, ensure_ascii=False, separators=(",", ":"))}' for k, v in V.items()) + '\n}\n')
for k, v in sorted(V.items(), key=lambda q: -q[1]['cena']): print(k, v['st'], v['hal'], v['kol'], v['m2'], v['cena'])
