#!/usr/bin/env python3
"""Podzemné železnice zlatých baní (vymyslené trate, rozchod 600 mm): python3 -I tools/bana.py [zapis]

Každá trať vedie od bane k výťahu pri stanici: Kremnica popod mesto asi 2 km, Hodruša 1,4 km (naložené vozíky idú dolu kopcom) a Pezinok 1,1 km (do kopca).
Zapíše assets/siet/bana_*.json, index.json, napatie.json a mapa-sr.json. Dá sa spustiť opakovane, čísla hrán a staníc ostanú. Nová baňa patrí na koniec zoznamu BANE.
Hra načíta štvorce bana_* len pri jazde v podzemí (src/net.js), na povrchu ich nevidí. Všetky majú rovnakých desať hrán, číta ich src/bana-os.js.
Po zápise: node tools/zastavenia.mjs a zvýšiť VERZIA v src/zastavenie.js. Po uzkorozchodne.py skontrolovať, či bana_* v index.json ostali posledné.
"""
import json, math, os, sys
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets'); D = A + '/siet/'; RZ = 600; UPR = ' + bane 2'
# meno, ústie bane, výťah pri stanici, nadmorská výška pri bani, spád k výťahu v ‰ (None = rovnomerné klesanie o 3 m), vychýlenie oblúkov v m
BANE = [
    ('bana_0_0', 'Kremnica', (18.90828, 48.71206), (18.92352, 48.69795), 510, None, (34, 42)),
    ('bana_1_0', 'Hodruša', (18.73420, 48.46700), (18.72010, 48.47400), 214, -12, (46, 30)),
    ('bana_2_0', 'Pezinok', (17.25930, 48.28960), (17.26920, 48.28290), 118, 10, (-28, 36)),
]
ROZ = 1.9; PRE = 16  # osová vzdialenosť koľají vo výhybni a dĺžka výhybky
class Trat:
    """os tunela: rovná na koncoch a pri výhybni, medzi tým dva mierne oblúky (chodba išla za žilou)"""
    def __init__(t, nm, meno, bana, vytah, h0, spad, obl):
        t.nm, t.bana, t.h0, t.spad = nm, bana, h0, spad; t.st = [meno + ', baňa', meno + ', výťah']
        r = math.pi / 180; la = bana[1]; t.KX = 111412.88 * math.cos(la * r) - 93.5 * math.cos(3 * la * r); t.KY = 111132.95 - 559.85 * math.cos(2 * la * r)
        S = ((vytah[0] - bana[0]) * t.KX, (vytah[1] - bana[1]) * t.KY); C = math.hypot(*S); ux, uy = S[0] / C, S[1] / C
        def os_(q):
            f = lambda a, b: math.sin(math.pi * (q - a) / (b - a)) ** 2 if a < q < b else 0
            w = obl[0] * f(.12, .46) - obl[1] * f(.56, .88); return ux * q * C - uy * w, uy * q * C + ux * w
        t.P = [os_(i / 4000) for i in range(4001)]; t.Z = [0]
        for a, b in zip(t.P, t.P[1:]): t.Z.append(t.Z[-1] + math.dist(a, b))
        t.L = L = t.Z[-1]; m = L / 2; U = t.U = [0, 60, 190, m - 75, m + 75, L - 190, L - 60, L]
        # hrany: [od, do, odbočka, rýchlosť]
        t.H = [(U[0], U[1], 0, 5), (U[1], U[2], 0, 5), (U[1], U[2], 1, 5), (U[2], U[3], 0, 10), (U[3], U[4], 0, 10), (U[3], U[4], -1, 5), (U[4], U[5], 0, 10), (U[5], U[6], 0, 5), (U[5], U[6], 1, 5), (U[6], U[7], 0, 5)]
    def LL(t, x, y): return t.bana[0] + x / t.KX, t.bana[1] + y / t.KY
    def at(t, s, bok=0):
        s = max(0, min(t.L, s)); k = next(i for i in range(1, 4001) if t.Z[i] >= s - 1e-9)
        a, b = t.P[k - 1], t.P[k]; f = (s - t.Z[k - 1]) / (t.Z[k] - t.Z[k - 1]); l = math.dist(a, b); tx, ty = (b[0] - a[0]) / l, (b[1] - a[1]) / l
        return a[0] + (b[0] - a[0]) * f - ty * bok, a[1] + (b[1] - a[1]) * f + tx * bok
    def kus(t, a, b, odb=0):
        n = max(1, round((b - a) / 25)); zs = {a + (b - a) * i / n for i in range(n + 1)}
        if odb: zs |= {a + i for i in range(PRE + 1)} | {b - i for i in range(PRE + 1)}
        o = []
        for s in sorted(zs):
            x = min(s - a, b - s) / PRE; o.append(t.at(s, odb * ROZ * (0.5 - 0.5 * math.cos(math.pi * min(1, max(0, x))))))
        return o
    def vys(t, s):
        """výška: naložené vozíky idú v Kremnici aj Hodruši dolu; obe stanice a výhybňa sú v rovine, aby vozíky samy neušli"""
        if t.spad is None: return t.h0 - 3 * s / t.L
        U = t.U; return t.h0 + t.spad / 1000 * (max(0, min(s, U[3] - 20) - U[2] - 20) + max(0, min(s, U[5] - 20) - U[4] - 20))
def main():
    ix = json.load(open(D + 'index.json'))
    if any(c[0].startswith('kor_') for c in ix['c']): raise SystemExit('Korytnička (kor_*) musí ostať posledná: jej štvorce najprv odobrať z index.json, po baniach ju vyrobiť znova (tools/uzkorozchodne.py --kor)')
    ix['c'] = [c for c in ix['c'] if not c[0].startswith('bana_')]
    G = max((lambda d: d['g'] + len(d['e']))(json.load(open(D + c[0] + '.json'))) for c in ix['c']); W = lambda f, d: json.dump(d, open(f, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); zap = 'zapis' in sys.argv
    M = json.load(open(A + '/mapa-sr.json'))
    for t in [Trat(*b) for b in BANE]:
        idx = {}; L = t.L; ZS = list(zip(t.st, (125, L - 125)))
        for n, s in ZS:
            p = t.LL(*t.at(s)); q = [n, round(p[0] * 1e7), round(p[1] * 1e7), 0, RZ]; k = next((i for i, v in enumerate(ix['st']) if v[0] == n), len(ix['st'])); ix['st'][k:k + 1] = [q]; idx[n] = k
        E = []
        for a, b, o, v in t.H:
            pp, x, y = [], 0, 0
            for p in t.kus(a, b, o): u, w = t.LL(*p); u, w = round(u * 1e7), round(w * 1e7); pp += [u - x, w - y]; x, y = u, w
            n = max(1, round((b - a) / (50 if t.spad is None else 10))); h = [round(t.vys(a + (b - a) * i / n) * 100) for i in range(n + 1)]
            e = dict(p=pp, h=[h[0]] + [q - w for w, q in zip(h, h[1:])], v=[[0, v]], rz=RZ, tu=[[0, 100000]])
            za = [i for i, q in enumerate(t.H) if q[0] == b]; pr = [i for i, q in enumerate(t.H) if q[1] == a]
            if pr: e['a'] = [(G + i) * 2 + 1 for i in pr]
            if za: e['b'] = [(G + i) * 2 for i in za]
            if o == 0: e['m'] = 1
            for n_, s in ZS:
                if a < s < b: e['st'] = [[idx[n_], round((s - a) / (b - a) * 1e5)]]
            E.append(e)
        c = t.LL(*t.at(L / 2)); ix['c'].append([t.nm, round(c[0] * 1e7), round(c[1] * 1e7)])
        print(f'{t.nm}: dĺžka {L:.0f} m, výška {t.vys(0):.1f} až {t.vys(L):.1f} m, hrany {G} až {G + len(E) - 1}, stanice {idx}')
        if zap: W(D + t.nm + '.json', dict(e=E, pl=[], b=[], sg=[], x=[], g=G))
        G += len(E); a, b = idx.values(); M['g'] = (M['g'] + [[]] * 9)[:len(ix['st'])]
        # čiara v prehľadovej mape zámerne nie je: v podzemí by sa miešala s traťou na povrchu; smer 0 = západ/sever, 1 = východ/juh
        d = round(L - 250); vyc = t.LL(*t.at(L))[0] > t.LL(*t.at(0))[0]  # výťah v Hodruši je na západ od bane
        M['g'][a], M['g'][b] = ([[], [[b * 2 + 1, d]]], [[[a * 2, d]], []]) if vyc else ([[[b * 2, d]], []], [[], [[a * 2 + 1, d]]])
    ix['uprava'] = ix['uprava'].split(' + baň')[0].split(' + bane')[0] + UPR
    if not zap: return
    W(D + 'index.json', ix); N = json.load(open(A + '/napatie.json')); x = sum(N['h'][1::2])
    if x < G: N['h'] += [0, G - x]
    N['st'] = (N['st'] + [0] * 9)[:len(ix['st'])]; W(A + '/napatie.json', N); W(A + '/mapa-sr.json', M)
main()
