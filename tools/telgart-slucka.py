#!/usr/bin/env python3
"""Telgárt penzión: python3 -I tools/telgart-slucka.py. Jednorazová oprava z 30. 12. 2026, druhé spustenie nič nezmení.

Telgártska slučka križuje samu seba a zastávka bola v sieti na oboch prechodoch. Skutočná je na dolnom (poriadok ŽSR 173: Telgárt km 6,
penzión km 8, Vernár km 15). Zruší ju na hornom prechode (hrana 16714) a opraví sledy vlakov, čiary grafikonu a graf staníc.
Pri novom grafikone (tools/grafikon.py) aj grafe (tools/mapa.py) to už vyjde správne zo siete. Potom spustiť node tools/zastavenia.mjs.
"""
import glob, json, os
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
Z, HORE, DOLE = 649, 16714, 16711
cit = lambda f: json.load(open(f, encoding='utf-8'))
pis = lambda f, d: open(f, 'w', encoding='utf-8').write(json.dumps(d, separators=(',', ':'), ensure_ascii=False))
hotovo = True
for f in glob.glob(os.path.join(A, 'siet', '*.json')):
    d = cit(f)
    if 'e' in d and d['g'] <= HORE < d['g'] + len(d['e']):
        e = d['e'][HORE - d['g']]
        if any(s[0] == Z for s in e.get('st', [])):
            hotovo = False
            e['st'] = [s for s in e['st'] if s[0] != Z]
            if not e['st']: del e['st']
            pis(f, d); print('sieť', os.path.basename(f))
if hotovo: raise SystemExit('už je opravené')

f = os.path.join(A, 'trate.json'); t = cit(f); g = cit(os.path.join(A, 'grafikon.json'))
hore, dole = HORE * 2 + 1, DOLE * 2 + 1  # smer od Dobšinskej Ľadovej Jaskyne k Telgártu
dol = 5108; dlzky = {}
def dlz(u):
    P = [u[i:i + 2] for i in range(2, len(u), 2)]; s = 0
    for n, (e, l) in enumerate(P):
        o = 1e4 if e & 1 else 0; k = 1e4 - o
        if n == 0: o = u[0]
        if n == len(P) - 1: k = u[1]
        s += abs(k - o) / 1e4 * l
    return s
for i, u in enumerate(t['u']):
    zac = u[2] == hore and u[0] == 4079; kon = u[-2] == hore and u[1] == 4079
    if not (zac or kon): continue
    L0 = dlz(u); l = next(q[k + 1] for q in t['u'] for k in range(2, len(q), 2) if q[k] == dole)
    n = [dol, u[1]] + u[4:] if zac else [u[0], dol] + u[2:] + [dole, l]
    L1 = dlz(n); R = t['r'][i]; o = []
    for k in range(0, len(R), 3):
        a, b = (max(0, (q / 1e3 * L0 - (L0 - L1 if zac else 0)) / L1 * 1e3) for q in R[k + 1:k + 3])
        o += [R[k], 0 if k == 0 else round(a), 1000 if R[k + 2] == 1000 else round(b)]
    t['u'][i], t['r'][i] = n, o; print('sled', i, round(L0), 'm ->', round(L1), 'm', R, '->', o)
pis(f, t)
for a in {int(q) for k in g['g'] for q in k.split('-') if str(Z) in k.split('-')} - {Z}:  # čiary opačným smerom sú už správne
    dobra, zla = ('%d-%d' % (Z, a), '%d-%d' % (a, Z)) if a == 183 else ('%d-%d' % (a, Z), '%d-%d' % (Z, a))
    x = y = 0; P = []
    for k in range(0, len(g['g'][dobra]), 2): x += g['g'][dobra][k]; y += g['g'][dobra][k + 1]; P.append((x, y))
    P.reverse(); g['g'][zla] = [v for n, p in enumerate(P) for v in (p if n == 0 else (p[0] - P[n - 1][0], p[1] - P[n - 1][1]))]; print('čiara', zla)
pis(os.path.join(A, 'grafikon.json'), g)
f = os.path.join(A, 'mapa-sr.json'); m = cit(f)
for a, q in enumerate(m['g']):
    for s in q:
        for h in s:
            if {a, h[0] >> 1} == {Z, 663} and h[1] < 5000: h[1] += 2348; print('graf', a, h)
pis(f, m)
