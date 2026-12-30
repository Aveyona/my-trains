#!/usr/bin/env python3
"""Zlomy koľají na celej sieti: python3 -I tools/zlomy.py [assets/siet] [-n 20] [-j vystup.json]     (treba numpy, pár sekúnd)
          python3 -I tools/zlomy.py pred.json po.json         porovná dva výstupy (počty vedľa seba)

Prejde všetky hrany aj spoje a zmeria: smerový zlom (o koľko stupňov sa koľaj naraz zalomí v jednom bode) na trati, na spoji, na výhybke a na moste,
medzeru medzi koncami, výškový skok a zlom sklonu, priveľmi tesný oblúk. Vypíše počty a najhoršie miesta s najbližšou stanicou.
Hrot úvrate (dve koľaje, ktoré sa v mape stretnú proti sebe, vlak tam mení smer) sa počíta zvlášť, vyhladiť sa nedá."""
import sys, json, math
import numpy as np
A = sys.argv[1:]; MED = (1, 2, 3, 5, 10, 20)
if len(A) == 2 and all(a.endswith('.json') for a in A):
    a, b = (json.load(open(f))['pocty'] for f in A)
    for k in a: print(f'{k:42}{a[k]:>9}{b.get(k, 0):>9}')
    sys.exit()
opt = lambda k, d: A[A.index(k) + 1] if k in A else d
D = A[0] if A and not A[0].startswith('-') else 'assets/siet'; NAJ = int(opt('-n', 20)); J = opt('-j', '')
ix = json.load(open(D + '/index.json')); E = {}
ks = lambda la: (111412.88 * math.cos(math.radians(la)) - 93.5 * math.cos(3 * math.radians(la)), 111132.95 - 559.85 * math.cos(2 * math.radians(la)))
for nm, *_ in ix['c']:
    c = json.load(open(f'{D}/{nm}.json'))
    for q, e in enumerate(c['e']):
        p = np.cumsum(np.array(e['p'], float).reshape(-1, 2), 0) / 1e7; K = np.array(ks(p[0, 1])); P = (p - p[0]) * K; E[c['g'] + q] = (e, p, P, np.cumsum(e['h']) / 100, np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))])
ST = np.array([[s[1] / 1e7, s[2] / 1e7] for s in ix['st']])
def kde(p): d = np.hypot(*((ST - p) * ks(p[1])).T); k = int(d.argmin()); return f"{ix['st'][k][0]} ({d[k] / 1000:.1f} km)"
rozdiel = lambda a, b: np.abs((a - b + math.pi) % (2 * math.pi) - math.pi)
S, HR, TES, SKL = [], [], 0, []
for i, (e, p, P, h, s) in E.items():
    d = np.diff(P, axis=0); u = np.arctan2(d[:, 1], d[:, 0]); t = np.degrees(rozdiel(u[1:], u[:-1])); ss = s[1:-1]; mos = lambda x: any(a <= x / s[-1] * 1e5 <= b for a, b in e.get('br') or [])
    hrot = np.zeros(len(t), bool)
    for k in np.nonzero(t > 15)[0]:
        a, b = np.searchsorted(s, ss[k] - 6), np.searchsorted(s, ss[k] + 6)
        if np.degrees(rozdiel(u[max(0, a - 1)], u[min(len(u) - 1, b)])) > 100: hrot |= np.abs(ss - ss[k]) < 6; HR.append((i, k + 1))
    for k in np.nonzero((t > 1) & ~hrot)[0]: S.append((float(t[k]), 'most' if mos(ss[k]) else 'trať', i, 0, p[k + 1]))
    # polomer z otočenia v okne 12 m
    if s[-1] > 24:
        g = np.arange(6, s[-1] - 6, 6); uu = np.unwrap(u); f = lambda x: uu[np.clip(np.searchsorted(s, x, 'right') - 1, 0, len(uu) - 1)]; r = np.abs(f(g + 6) - f(g - 6)) / 12; TES += int(((r > 1 / 120) & (r < .2)).sum())
    n = len(h) - 1
    if n > 1: g = np.diff(h) / (s[-1] / n) * 1000; SKL += [(float(abs(x)), i, k + 1, n) for k, x in enumerate(np.diff(g)) if abs(x) > 2]
G = []; zn = set()
kon = lambda t: tuple(a[::-1] if t & 1 else a for a in E[t >> 1][1:4])
for i, (e, *_r) in E.items():
    for g in (0, 1):
        t = i * 2 + g; l = e.get('ab'[g]) or []
        for u in l:
            if u >> 1 not in E or (u, t) in zn: continue
            zn.add((t, u)); a, b = kon(t), kon(u); v, w = a[1][1] - a[1][0], b[1][0] - b[1][1]; x = math.degrees(rozdiel(math.atan2(v[1], v[0]), math.atan2(w[1], w[0]))); gap = math.hypot(*((a[0][0] - b[0][0]) * ks(a[0][0][1]))); G.append((gap, abs(a[2][0] - b[2][0])))
            vyh = len(l) > 1 or len(E[u >> 1][0].get('ab'[u & 1]) or []) > 1; me = lambda t: any((r[1] > 99990 if t & 1 else r[0] < 10) for r in E[t >> 1][0].get('br') or [])
            if x > 1: S.append((x, 'výhybka' if vyh else 'most' if me(t) or me(u) else 'spoj', i, u >> 1, a[0][0]))
S.sort(key=lambda q: -q[0]); V = np.array([q[0] for q in S]); dr = np.array([q[1] for q in S]); G = np.array(G); O = {}
O['hrán'] = len(E); O['spojov'] = len(G); O['bodov'] = sum(len(e[1]) for e in E.values())
for nazov, m in (('všetky', dr != ''), ('na trati', dr == 'trať'), ('na spoji', dr == 'spoj'), ('na výhybke', dr == 'výhybka'), ('na moste', dr == 'most')):
    for x in MED: O[f'smerový zlom {nazov} nad {x}°'] = int(((V > x) & m).sum())
O['oblúk tesnejší než 120 m (miest po 6 m)'] = TES; O['hroty úvratí'] = len({i for i, _ in HR})
O['medzera nad 2 cm'] = int((G[:, 0] > .02).sum())
for x in (1, 3, 10): O[f'výškový skok nad {x} cm'] = int((G[:, 1] * 100 > x + 1e-6).sum())
for x in (2, 5, 10): O[f'zlom sklonu nad {x} ‰'] = sum(q[0] > x for q in SKL)
for k, v in O.items(): print(f'{k:42}{v:>9}')
naj = [{'uhol': round(q[0], 1), 'druh': q[1], 'hrana': q[2], 'druhá': q[3], 'lat': round(float(q[4][1]), 6), 'lon': round(float(q[4][0]), 6), 'stanica': kde(q[4])} for q in S[:max(NAJ, 200)]]
print('\nnajhoršie:'); [print(f"{q['uhol']:6.1f}°  {q['druh']:8} {q['hrana']}{'-' + str(q['druhá']) if q['druhá'] else ''}  {q['lat']},{q['lon']}  {q['stanica']}") for q in naj[:NAJ]]
print('\nhroty úvratí:', ', '.join(f'{i} {kde(E[i][1][k])}' for i, k in dict(HR).items()))
if J: json.dump({'pocty': O, 'naj': naj, 'hroty': [{'hrana': i, 'lat': E[i][1][k][1], 'lon': E[i][1][k][0]} for i, k in dict(HR).items()]}, open(J, 'w'), ensure_ascii=False)
