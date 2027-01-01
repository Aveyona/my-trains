#!/usr/bin/env python3
"""Nástupište nesmie ležať v ceste: kde ním prechádza cesta z priecestia, skončí tesne pred ňou a za ňou pokračuje druhou časťou.
Použitie: python3 -I tools/nastupistia-cesta.py [zapis]
Úzke trate chz_ a kor_ rieši tools/priecestia-uzke.py. Prepisuje len kľúč pl v assets/siet (prvá časť ostáva na svojom mieste, druhá sa pridá na koniec). Kratší zvyšok než 15 m sa vynechá.
Potom zmeniť „uprava“ v index.json, spustiť tools/zastavenia.mjs a zvýšiť VERZIA v src/zastavenie.js. Opakované spustenie už nič nezmení."""
import glob, json, math, os, sys
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'siet'); ZAPIS = 'zapis' in sys.argv; MED, NAJ, KROK = 1.0, 15, 0.25
F = [f for f in sorted(glob.glob(D + '/*.json')) if os.path.basename(f) != 'index.json' and not os.path.basename(f).startswith(('chz_', 'kor_'))]; T = {f: json.load(open(f)) for f in F}; ST = json.load(open(D + '/index.json'))['st']
def body(v):
    a = b = 0; o = []
    for i in range(0, len(v), 2): a += v[i]; b += v[i + 1]; o.append((a, b))
    return o
KX = lambda la: 0.0111320 * math.cos(math.radians(la / 1e7)); KY = 0.0111195
E = {}
for d in T.values():
    for i, e in enumerate(d['e']): E[e.get('i', None) if isinstance(e.get('i'), int) else (d['g'] if isinstance(d.get('g'), int) else 0) + i] = body(e['p'])
def priecestie(x):
    """stred priecestia: poloha v stotisícinách dĺžky hrany, dĺžka v mierke tools/trat.py (šírka 49,1°)"""
    P = E[x[0]]; k = 0.0111320 * math.cos(math.radians(49.1)); S = [0]
    for p, q in zip(P, P[1:]): S.append(S[-1] + math.hypot((q[0] - p[0]) * k, (q[1] - p[1]) * KY))
    s = x[1] / 1e5 * S[-1]; i = 1
    while i < len(S) - 1 and S[i] < s: i += 1
    t = (s - S[i - 1]) / ((S[i] - S[i - 1]) or 1); return tuple(P[i - 1][j] + (P[i][j] - P[i - 1][j]) * t for j in (0, 1))
C = {}
for d in T.values():
    for x in d['x']:
        c = priecestie(x); C.setdefault((int(c[0] // 100000), int(c[1] // 100000)), []).append((c, x))
n = 0
for f in F:
    d = T[f]; nove = []; zm = 0; von = []
    for p in d['pl']:
        P = body(p['p']); R = [(P[i], P[i + 1]) for i in range(0, len(P) - 1, 2)]; kx = KX(P[0][1]); cx, cy = int(P[0][0] // 100000), int(P[0][1] // 100000)
        B = [q for i in range(-1, 2) for j in range(-1, 2) for q in C.get((cx + i, cy + j), []) if min(math.hypot((q[0][0] - (r[0][0] + r[1][0]) / 2) * kx, (q[0][1] - (r[0][1] + r[1][1]) / 2) * KY) for r in R) < 40]
        von.append(p)
        if not B or len(R) < 2: continue
        # po 25 cm: leží rad bodov naprieč nástupišťom v ceste?
        S = [0]
        for a, b in zip(R, R[1:]): S.append(S[-1] + math.hypot((sum(q[0] for q in b) - sum(q[0] for q in a)) / 2 * kx, (sum(q[1] for q in b) - sum(q[1] for q in a)) / 2 * KY))
        def rad(s):
            i = 1
            while i < len(S) - 1 and S[i] < s: i += 1
            t = (s - S[i - 1]) / ((S[i] - S[i - 1]) or 1); return tuple(tuple(R[i - 1][k][j] + (R[i][k][j] - R[i - 1][k][j]) * t for j in (0, 1)) for k in (0, 1))
        def v_ceste(s, m):
            r = rad(s)
            for w in (0, 0.5, 1):
                q = [r[0][j] + (r[1][j] - r[0][j]) * w for j in (0, 1)]
                for c, x in B:
                    u, v = (q[0] - c[0]) * kx, (c[1] - q[1]) * KY; l = math.hypot(x[2], x[3]) or 1
                    if abs(u * x[3] - v * x[2]) / l < x[4] / 2 + m and abs(u * x[2] + v * x[3]) / l < NAJ: return True
            return False
        N = int(S[-1] / KROK); V = [min(S[-1], i * KROK) for i in range(N + 1)] + [S[-1]]
        if not any(v_ceste(s, 0.2) for s in V): continue
        U = []; a = None
        for s in V + [None]:
            zle = s is None or v_ceste(s, MED)
            if not zle: a = (a[0], s) if a else (s, s)
            elif a: U.append(a); a = None
        U = [u for u in U if u[1] - u[0] >= 15] or sorted(U, key=lambda u: u[0] - u[1])[:1]
        if not U: print('  !! celé v ceste', ST[p['s']][0]); continue
        zm += 1; n += 1; g = lambda q: '%.5f,%.5f' % (q[1] / 1e7, q[0] / 1e7); print(os.path.basename(f), ST[p['s']][0], g(P[0]), 'dĺžka %.0f m, ostáva' % S[-1], ' + '.join('%.0f–%.0f' % u for u in U))
        for k, (a, b) in enumerate(U):
            Q = [rad(a)] + [R[i] for i in range(len(R)) if a + 0.5 < S[i] < b - 0.5] + [rad(b)]; o = []; y = (0, 0)
            for r in Q:
                for q in r: q = (round(q[0]), round(q[1])); o += [q[0] - y[0], q[1] - y[1]]; y = q
            if k == 0: von[-1] = {**p, 'p': o}
            else: nove.append({**p, 'p': o})
    if zm: d['pl'] = von + nove
    if zm and ZAPIS: open(f, 'w').write(json.dumps(d, separators=(',', ':'), ensure_ascii=False))
print('nástupíšť skrátených alebo rozdelených:', n, '(zapísané)' if ZAPIS else '(len výpis)')
