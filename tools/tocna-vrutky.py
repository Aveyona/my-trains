#!/usr/bin/env python3
"""Vrútky: koľaje v OpenStreetMap idú rovno cez jamu točne. Tento nástroj ich ukončí pri jej okraji (assets/siet) a točňu zapíše na koniec assets/tocne.json.

Poloha a priemer: ortofotomozaika SR 2018 (GKÚ Bratislava, NLC) a výškový povrch DMP 1.0 (ÚGKK SR), obe CC BY 4.0. Jama: 49.1092998, 18.9468216, priemer 20,8 m.
Čísla ani počet hrán sa nemenia. Koľaj cez jamu si nechá jednu stranu, druhú stranu nahradí natiahnutá susedná koľaj, takže z oboch strán ostanú tie isté koľaje ako v mape.
Spustiť po novom vyrobení assets/siet (druhé spustenie nič nezmení): python3 tools/tocna-vrutky.py [--skus]
Potom: node tools/navestidla-odhad.mjs --zapis, node tools/zastavenia.mjs, node tools/posun-dvaja.mjs "Vrútky nákladná stanica"
"""
import json, math, os, sys
KOR = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SUB = KOR + '/assets/siet/-5_-1.json'; TOC = KOR + '/assets/tocne.json'
C, R = (18.9468216, 49.1092998), 10.4; KX, KY = 111412.88 * math.cos(math.radians(C[1])) - 93.5 * math.cos(3 * math.radians(C[1])), 111132.95 - 559.85 * math.cos(2 * math.radians(C[1]))
# hrana: [koniec, ktorý bude pri jame (0 začiatok, 1 koniec), uhol na okraji jamy v stupňoch (0 = východ, 90 = sever), od koľkých metrov od stredu sa koľaj ohýba k stredu]
PLAN = {12540: (0, 172, 85), 12445: (0, 162, 36), 12542: (0, 182, 36), 12539: (1, -13, 85), 12462: (1, -23, 85), 12444: (1, 7, 50), 12446: (0, -3, 85)}
D = json.load(open(SUB)); g = D['g']


def body(e):
    x = y = 0; P = []
    for k in range(0, len(e['p']), 2): x += e['p'][k]; y += e['p'][k + 1]; P.append(((x / 1e7 - C[0]) * KX, (y / 1e7 - C[1]) * KY))
    return P


def dlzky(P):
    s = [0]
    for a, b in zip(P, P[1:]): s.append(s[-1] + math.dist(a, b))
    return s


def na(P, S, s):
    for k in range(1, len(P)):
        if s <= S[k] or k == len(P) - 1: t = (s - S[k - 1]) / (S[k] - S[k - 1]); return tuple(P[k - 1][i] + (P[k][i] - P[k - 1][i]) * t for i in (0, 1))


def vyska(H, f): f = max(0, min(1, f)) * (len(H) - 1); i = min(len(H) - 2, int(f)); return H[i] + (H[i + 1] - H[i]) * (f - i)


if all(abs(math.hypot(*body(D['e'][i - g])[-1 if k else 0]) - R) < 0.05 for i, (k, _, _) in PLAN.items()): sys.exit('koľaje pri jame už končia, nič sa nemení')
for i, (kon, uhol, od) in PLAN.items():
    e = D['e'][i - g]; P = body(e); st0 = [(q, na(P, dlzky(P), q[1] / 1e5 * dlzky(P)[-1])) for q in e.get('st', [])]; H = [e['h'][0]]
    for v in e['h'][1:]: H.append(H[-1] + v)
    if not kon: P.reverse(); H.reverse()                    # odteraz ide koľaj zvonka k jame
    S = dlzky(P); s = 0
    while s < S[-1] and math.hypot(*na(P, S, s)) > od: s += 0.1
    s = min(s, S[-1] - 0.5) if s < S[-1] else S[-1]; A = na(P, S, s); B0 = na(P, S, min(S[-1], s + 1)) if s < S[-1] - 0.5 else None; Z = na(P, S, max(0, s - 1))
    t = (B0[0] - A[0], B0[1] - A[1]) if B0 and s < 0.5 else (A[0] - Z[0], A[1] - Z[1]); n = math.hypot(*t); t = (t[0] / n, t[1] / n)
    u = math.radians(uhol); Q = (R * math.cos(u), R * math.sin(u)); L = math.dist(A, Q); O = [p for p, q in zip(P, S) if q < s - 1] + [A]; m = max(4, round(L / 3)); T = []
    for k in range(1, m + 1):
        w = k / m; v = 1 - w; a, b, c, d = v * v * (1 + 2 * w), w * v * v * L, w * w * (3 - 2 * w), -w * w * v * L
        T.append((A[0] * a + t[0] * b + Q[0] * c - math.cos(u) * d, A[1] * a + t[1] * b + Q[1] * c - math.sin(u) * d))
    O += T; N = dlzky(O); r = 1e9
    for a, b, c in zip([O[-len(T) - 2] if len(O) > len(T) + 1 else A] + O[-len(T) - 1:], O[-len(T) - 1:], O[-len(T):]):
        if math.dist(a, b) < 0.01: continue
        z = math.atan2(c[1] - b[1], c[0] - b[0]) - math.atan2(b[1] - a[1], b[0] - a[0]); z = abs(math.atan2(math.sin(z), math.cos(z))); r = min(r, (math.dist(a, b) + math.dist(b, c)) / 2 / max(z, 1e-6))
    h = [vyska(H, N[-1] * k / max(2, round(N[-1] / 20)) / S[-1]) for k in range(max(2, round(N[-1] / 20)) + 1)]
    if not kon: O.reverse(); h.reverse()
    print(i, 'dĺžka %.0f m, bolo %.0f m, najmenší polomer %.0f m, výška pri jame %.2f m' % (N[-1], S[-1], r, h[-1 if kon else 0] / 100))
    X = [(round((C[0] + p[0] / KX) * 1e7), round((C[1] + p[1] / KY) * 1e7)) for p in O]; e['p'] = [*X[0]] + [w for a, b in zip(X, X[1:]) for w in (b[0] - a[0], b[1] - a[1])]
    h = [round(x) for x in h]; e['h'] = [h[0]] + [b - a for a, b in zip(h, h[1:])]; P = body(e); S = dlzky(P)
    for q, c in st0: q[1] = round(min(range(0, 1001), key=lambda k: math.dist(na(P, S, S[-1] * k / 1000), c)) * 100)
    key = i * 2 + kon                                       # koniec pri jame už nikam nevedie, susedia na neho zabudnú
    for o in D['e']:
        for w in 'ab':
            if key in o.get(w, []): o[w] = [k for k in o[w] if k != key]; o[w] or o.pop(w)
    e.pop('b' if kon else 'a', None)
if '--skus' in sys.argv: sys.exit()
json.dump(D, open(SUB, 'w'), ensure_ascii=False, separators=(',', ':'))
T = json.load(open(TOC)); T = [t for t in T if t['s'] != 'Vrútky nákladná stanica'] if any(t['s'] == 'Vrútky nákladná stanica' for t in T[-1:]) else T
T.append({'s': 'Vrútky nákladná stanica', 'p': [round(C[0] * 1e7), round(C[1] * 1e7)], 'r': R, 'k': sorted(i * 2 + k for i, (k, _, _) in PLAN.items())})
open(TOC, 'w').write('[' + ',\n'.join(json.dumps(t, ensure_ascii=False, separators=(',', ':')) for t in T) + ']\n')
