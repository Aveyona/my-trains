#!/usr/bin/env python3
"""Podzemná železnica zlatej bane v Kremnici (vymyslená trať, rozchod 600 mm): python3 -I tools/bana.py [zapis]

Trasa vedie od bane pod Šturcom (Banské múzeum) popod mesto k výťahu pri stanici Kremnica, asi 2 km.
Zapíše assets/siet/bana_0_0.json, index.json, napatie.json a mapa-sr.json. Dá sa spustiť opakovane, čísla hrán a staníc ostanú.
Hra načíta štvorce bana_* len pri jazde v podzemí (src/net.js), na povrchu ich nevidí.
Po zápise: node tools/zastavenia.mjs a zvýšiť VERZIA v src/zastavenie.js. Po uzkorozchodne.py skontrolovať, či bana_* v index.json ostali posledné.
"""
import json, math, os, sys
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets'); D = A + '/siet/'; RZ = 600; NM = 'bana_0_0'; UPR = ' + baňa Kremnica 1'
BANA, VYTAH = (18.90828, 48.71206), (18.92352, 48.69795)  # ústie bane a miesto pri stanici
STANICE = ['Kremnica, baňa', 'Kremnica, výťah']
la0 = BANA[1]; r = math.pi / 180; KX = 111412.88 * math.cos(la0 * r) - 93.5 * math.cos(3 * la0 * r); KY = 111132.95 - 559.85 * math.cos(2 * la0 * r)
XY = lambda p: ((p[0] - BANA[0]) * KX, (p[1] - BANA[1]) * KY); LL = lambda x, y: (BANA[0] + x / KX, BANA[1] + y / KY)
S = XY(VYTAH); C = math.hypot(*S); ux, uy = S[0] / C, S[1] / C
# os tunela: rovná na koncoch a pri výhybni, medzi tým dva mierne oblúky (chodba išla za žilou)
def os_(t):
    q = lambda a, b: math.sin(math.pi * (t - a) / (b - a)) ** 2 if a < t < b else 0
    w = 34 * q(.12, .46) - 42 * q(.56, .88); return ux * t * C - uy * w, uy * t * C + ux * w
P = [os_(i / 4000) for i in range(4001)]; Z = [0]
for a, b in zip(P, P[1:]): Z.append(Z[-1] + math.dist(a, b))
L = Z[-1]
def at(s, bok=0):
    s = max(0, min(L, s)); k = next(i for i in range(1, 4001) if Z[i] >= s - 1e-9)
    a, b = P[k - 1], P[k]; f = (s - Z[k - 1]) / (Z[k] - Z[k - 1]); l = math.dist(a, b); tx, ty = (b[0] - a[0]) / l, (b[1] - a[1]) / l
    return a[0] + (b[0] - a[0]) * f - ty * bok, a[1] + (b[1] - a[1]) * f + tx * bok
ROZ = 1.9; PRE = 16  # osová vzdialenosť koľají vo výhybni a dĺžka výhybky
def kus(a, b, odb=0):
    n = max(1, round((b - a) / 25)); zs = {a + (b - a) * i / n for i in range(n + 1)}
    if odb: zs |= {a + i for i in range(PRE + 1)} | {b - i for i in range(PRE + 1)}
    o = []
    for s in sorted(zs):
        x = min(s - a, b - s) / PRE; o.append(at(s, odb * ROZ * (0.5 - 0.5 * math.cos(math.pi * min(1, max(0, x))))))
    return o
m = L / 2; U = [0, 60, 190, m - 75, m + 75, L - 190, L - 60, L]
# hrany: [od, do, odbočka, začiatok (uzol), koniec (uzol), rýchlosť, stanica]
H = [(U[0], U[1], 0, 5), (U[1], U[2], 0, 5), (U[1], U[2], 1, 5), (U[2], U[3], 0, 10), (U[3], U[4], 0, 10), (U[3], U[4], -1, 5), (U[4], U[5], 0, 10), (U[5], U[6], 0, 5), (U[5], U[6], 1, 5), (U[6], U[7], 0, 5)]
vys = lambda s: 510 - 3 * s / L  # mierny spád k výťahu, naložené vozíky idú dolu a voda odteká
def main():
    ix = json.load(open(D + 'index.json')); ix['c'] = [c for c in ix['c'] if not c[0].startswith('bana_')]
    G = max((lambda d: d['g'] + len(d['e']))(json.load(open(D + c[0] + '.json'))) for c in ix['c']); idx = {}
    for n, s in zip(STANICE, (125, L - 125)):
        p = LL(*at(s)); q = [n, round(p[0] * 1e7), round(p[1] * 1e7), 0, RZ]; k = next((i for i, v in enumerate(ix['st']) if v[0] == n), len(ix['st'])); ix['st'][k:k + 1] = [q]; idx[n] = k
    E = []
    for a, b, o, v in H:
        pp, x, y = [], 0, 0
        for p in kus(a, b, o): u, w = LL(*p); u, w = round(u * 1e7), round(w * 1e7); pp += [u - x, w - y]; x, y = u, w
        n = max(1, round((b - a) / 50)); h = [round(vys(a + (b - a) * i / n) * 100) for i in range(n + 1)]
        e = dict(p=pp, h=[h[0]] + [q - w for w, q in zip(h, h[1:])], v=[[0, v]], rz=RZ, tu=[[0, 100000]])
        za = [i for i, q in enumerate(H) if q[0] == b]; pr = [i for i, q in enumerate(H) if q[1] == a]
        if pr: e['a'] = [(G + i) * 2 + 1 for i in pr]
        if za: e['b'] = [(G + i) * 2 for i in za]
        if o == 0: e['m'] = 1
        for n_, s in zip(STANICE, (125, L - 125)):
            if a < s < b: e['st'] = [[idx[n_], round((s - a) / (b - a) * 1e5)]]
        E.append(e)
    c = LL(*at(m)); ix['c'].append([NM, round(c[0] * 1e7), round(c[1] * 1e7)]); ix['uprava'] = ix['uprava'].split(' + baňa')[0] + UPR
    print(f'dĺžka {L:.0f} m, hrany {G} až {G + len(E) - 1}, stanice {idx}')
    if 'zapis' not in sys.argv: return
    W = lambda f, d: json.dump(d, open(f, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    W(D + NM + '.json', dict(e=E, pl=[], b=[], sg=[], x=[], g=G)); W(D + 'index.json', ix)
    N = json.load(open(A + '/napatie.json')); x = sum(N['h'][1::2])
    if x < G + len(E): N['h'] += [0, G + len(E) - x]
    N['st'] = (N['st'] + [0, 0])[:len(ix['st'])]; W(A + '/napatie.json', N)
    M = json.load(open(A + '/mapa-sr.json')); a, b = idx.values(); M['g'] = (M['g'] + [[], []])[:len(ix['st'])]
    # čiara v prehľadovej mape zámerne nie je: v podzemí by sa miešala s traťou na povrchu; smer 0 = západ/sever, 1 = východ/juh
    d = round(L - 250); M['g'][a] = [[], [[b * 2 + 1, d]]]; M['g'][b] = [[[a * 2, d]], []]; W(A + '/mapa-sr.json', M)
main()
