"""Pomôcka na okolie letísk: body z náhľadu leteckej snímky (tools/kostoly/okno.py, náhľad zmenšený na šírku 1600 bodov) prepočíta na šírku a dĺžku,
rozsadí stromy do plôch a radov a vypíše obrysy parkovísk pre src/modely/stavby/letisko-okolia.js. Použitie je v tools/stromy-miesta/README.md a v zdroji.
from letisko_okolie_pomoc ... sa nedováža, súbor sa spúšťa cez exec: exec(open('tools/letisko-okolie-pomoc.py').read()); K = Okno(šírka, dĺžka, rx, ry)"""
import sys, json, random, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) if '__file__' in dir() else 'tools'); import letecke as Q
from pyproj import Transformer
class Okno:
    def __init__(s, la, lo, rx, ry, semeno=1):
        t = Q.tr(); s.inv = Transformer.from_crs(t.target_crs, t.source_crs, always_xy=True); s.X, s.Y = t.transform(lo, la); s.rx, s.ry, s.m = rx, ry, 2 * rx / 1600; s.S = []; s.R = random.Random(semeno)
    def g(s, px, py): lo, la = s.inv.transform(s.X - s.rx + px * s.m, s.Y + s.ry - py * s.m); return [round(la, 5), round(lo, 5)]
    def rad(s, a, b, n, druhy, h0, h1):
        for i in range(n): k = i / max(1, n - 1); s.S.append(s.g(a[0] + (b[0] - a[0]) * k + s.R.uniform(-2, 2), a[1] + (b[1] - a[1]) * k + s.R.uniform(-2, 2)) + [s.R.choice(druhy), round(s.R.uniform(h0, h1), 1)])
    def sad(s, P, n, druhy, h0, h1, od):
        def vn(p):
            x, y = p; c = False
            for i in range(len(P)):
                (a, b), (d, e) = P[i], P[i - 1]
                if (b > y) != (e > y) and x < (d - a) * (y - b) / (e - b) + a: c = not c
            return c
        xs = [q[0] for q in P]; ys = [q[1] for q in P]; B = []; k = 0
        while len(B) < n and k < 6000:
            k += 1; p = (s.R.uniform(min(xs), max(xs)), s.R.uniform(min(ys), max(ys)))
            if vn(p) and all((p[0] - b[0]) ** 2 + (p[1] - b[1]) ** 2 > (od / s.m) ** 2 for b in B): B.append(p)
        for p in B: s.S.append(s.g(*p) + [s.R.choice(druhy), round(s.R.uniform(h0, h1), 1)])
    def obrys(s, L): return [[round(b * 1e7), round(a * 1e7)] for a, b in (s.g(*q) for q in L + [L[0]])]
    def uloz(s, meno, miesto, zdroj, pasy=()):
        J = {'miesto': miesto, 'zdroj': zdroj, 'stromy': s.S}
        if pasy: J['pasy'] = [{'druh': d, 'sirka': w, 'body': [s.g(*q) for q in B]} for d, w, B in pasy]
        json.dump(J, open(os.path.join(os.path.dirname(os.path.abspath(Q.__file__)), 'stromy-miesta', meno + '.json'), 'w'), ensure_ascii=False, indent=1); print(meno, len(s.S), 'stromov')
