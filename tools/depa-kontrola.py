#!/usr/bin/env python3
"""Porovná haly v assets/depa.json s dnešnou koľajovou sieťou a vypíše koľaje, ktoré idú cez stenu, no hala o nich nevie (v hre nemajú vráta), čísla hrán, ktoré do haly nevedú, a prechody cez stenu veľmi šikmo alebo pri rohu haly.

Použitie: python3 -I tools/depa-kontrola.py [časť názvu stanice] [zapis]
  zapis = opraví v assets/depa.json koľaje v hale (e) a koľaje tesne popri nej (v). Spustiť po každej zmene assets/siet. Kód 1 = našla sa chyba.
"""
import collections, glob, json, math, os, sys
KOR = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); A = [a for a in sys.argv[1:] if a != 'zapis']; KDE = A[0] if A else ''; ZAPIS = 'zapis' in sys.argv
D = json.load(open(KOR + '/assets/depa.json')); BUN = 40000  # približne 300 x 450 m
G = collections.defaultdict(set); H = {}
for f in glob.glob(KOR + '/assets/siet/*.json'):
    if f.endswith(('index.json', 'korytnicka.json')): continue
    d = json.load(open(f))
    for q, e in enumerate(d['e']):
        P = []; a = b = 0
        for i in range(0, len(e['p']), 2): a += e['p'][i]; b += e['p'][i + 1]; P.append((a, b))
        n = d['g'] + q; H[n] = (P, e)
        for (x0, y0), (x1, y1) in zip(P, P[1:]):
            for i in range(min(x0, x1) // BUN, max(x0, x1) // BUN + 1):
                for j in range(min(y0, y1) // BUN, max(y0, y1) // BUN + 1): G[i, j].add(n)


def vn(P, x, y):
    v = False; j = len(P) - 1
    for i in range(len(P)):
        if (P[i][1] > y) != (P[j][1] > y) and x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]: v = not v
        j = i
    return v


def skumaj(d):
    """[(hrana, metrov vnútri, [(stena, m od rohu, dĺžka steny, uhol)], koniec vnútri, druh hrany)] v metroch"""
    kx = 111320 * math.cos(math.radians(d['p'][1] / 1e7)) / 1e7; ky = 111200 / 1e7; O = [(a * kx, b * ky) for a, b in d['o']]; R = []
    X = [d['p'][0] + a for a, _ in d['o']]; Y = [d['p'][1] + b for _, b in d['o']]; E = set()
    for i in range(min(X) // BUN - 1, max(X) // BUN + 2):
        for j in range(min(Y) // BUN - 1, max(Y) // BUN + 2): E |= G[i, j]
    for n in sorted(E):
        P, e = H[n]; Q = [((x - d['p'][0]) * kx, (y - d['p'][1]) * ky) for x, y in P]
        if max(q[0] for q in Q) < min(o[0] for o in O) or min(q[0] for q in Q) > max(o[0] for o in O) or max(q[1] for q in Q) < min(o[1] for o in O) or min(q[1] for q in Q) > max(o[1] for o in O): continue
        dnu = 0; C = []
        for a, b in zip(Q, Q[1:]):
            L = math.dist(a, b); m = max(1, math.ceil(L / 0.5))
            dnu += sum(vn(O, a[0] + (b[0] - a[0]) * (k + .5) / m, a[1] + (b[1] - a[1]) * (k + .5) / m) for k in range(m)) * L / m
            for j in range(len(O)):
                c, g = O[j], O[(j + 1) % len(O)]; x, y = g[0] - c[0], g[1] - c[1]; w = (b[0] - a[0]) * y - (b[1] - a[1]) * x
                if abs(w) < 1e-9: continue
                t = ((c[0] - a[0]) * y - (c[1] - a[1]) * x) / w; s = ((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / w
                if 0 <= t <= 1 and 0 <= s <= 1: l = math.hypot(x, y); C.append((j, round(s * l, 1), round(l, 1), round(math.degrees(math.asin(min(1, abs(w) / L / l))))))
        if dnu > 0.3 or C: R.append((n, round(dnu, 1), C, [vn(O, *Q[0]), vn(O, *Q[-1])], e.get('m', 0)))
    return R


def vedla(d):
    """koľaje, ktoré do haly nevedú, ale idú najviac 5 m od jej steny"""
    kx = 111320 * math.cos(math.radians(d['p'][1] / 1e7)) / 1e7; ky = 111200 / 1e7; O = [(a * kx, b * ky) for a, b in d['o']]; X = [d['p'][0] + a for a, _ in d['o']]; Y = [d['p'][1] + b for _, b in d['o']]; o = []
    us = lambda p, a, b: (lambda t: math.hypot(a[0] + (b[0] - a[0]) * t - p[0], a[1] + (b[1] - a[1]) * t - p[1]))(max(0, min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (math.dist(a, b) ** 2 or 1e-9))))
    for n in sorted(set().union(*(G[i, j] for i in range(min(X) // BUN - 1, max(X) // BUN + 2) for j in range(min(Y) // BUN - 1, max(Y) // BUN + 2)))):
        if n in d['e']: continue
        Q = [((x - d['p'][0]) * kx, (y - d['p'][1]) * ky) for x, y in H[n][0]]
        if any(us(p, *s) < 5 for p in O for s in zip(Q, Q[1:])) or any(us(p, O[j - 1], O[j]) < 5 for p in Q for j in range(len(O))): o.append(n)
    return o


zle = 0
if __name__ == '__main__':
    for i, d in enumerate(D):
        if KDE not in d['s']: continue
        R = skumaj(d); V = {r[0] for r in R}; O = []
        for n, dnu, C, k, m in R:
            if n not in d['e'] and dnu > 0.3: O.append(f'  CHÝBA {n}: vnútri {dnu} m, steny {C}, konce vnútri {k}, druh {m}')
            for j, s, l, u in C:
                if u < 30 or s < 1.9 or s > l - 1.9: O.append(f'  ŠIKMO alebo ROH {n}: stena {j}, {s} z {l} m, uhol {u}°, vnútri {dnu} m{"" if n in d["e"] else ", nezapísaná"}')
        O += [f'  NEVEDIE dnu {e}' for e in d['e'] if e not in V]
        if O: zle += 1; print(i, d['s'], d.get('t', 'depo'), d['p'], 'hrany', d['e']); print('\n'.join(O))
        if ZAPIS: d['e'] = sorted(r[0] for r in R if r[1] > 0.3)
        W = vedla(d)
        if W != d.get('v', []): print(i, d['s'], 'koľaje popri hale (v):', d.get('v', []), '→', W); zle += not O
        if ZAPIS: d.pop('v', None); d.update({'v': W} if W else {})
    print('hál s nálezom', zle, 'z', len(D))
    if ZAPIS: open(KOR + '/assets/depa.json', 'w').write('[' + ',\n'.join(json.dumps(d, ensure_ascii=False, separators=(',', ':')) for d in D) + ']\n')
    sys.exit(1 if zle else 0)
