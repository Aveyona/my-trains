#!/usr/bin/env python3
"""Bočné koľaje pre posunovača → assets/bocne.json. Spúšťa sa z koreňa repozitára: python3 tools/bocne.py (po tools/odstavene.py)

Výstup: { "trat": hrany s premávkou ako rozdiely zoradených čísel, "k": [[hrana, stanica, smer, dĺžka v m, šírka stredu, dĺžka stredu], …], "dl": dĺžky vozidiel }.
Premávka = hlavné koľaje a všetky koľaje, po ktorých ide vlak z grafikonu. Vozne, ktoré na nich ostanú stáť, odvezie posunovač na najbližšiu bočnú koľaj.
Po zmene koľajovej siete alebo grafikonu treba skript spustiť znova.
"""
import json
import odstavene as o

VLECKY = {15605, 15608, 15609}  # vlečka píly v Liptovskom Hrádku: nakladá sa a posúva na nej v misiách, cudzie vozne tam nesmú stáť


def main():
    S, E, X = o.nacitaj(); tr = json.load(open('assets/trate.json')); ide = {tr['u'][j][k] >> 1 for R in tr['t'] for j in R or [] if tr['u'][j] for k in range(2, len(tr['u'][j]), 2)}
    zab = {q[0] for q in json.load(open('assets/odstavene.json'))['s']}; T = sorted(ide | {i for i, e in E.items() if e['m']}); st = [(s[1] / 1e7, s[2] / 1e7) for s in S]; K = {}
    for i, e in E.items():
        if e['m'] or e['zle'] or e['L'] < 45 or i in zab or i in X or i in VLECKY: continue
        b = o.bod(e, .5); d, n = min((o.vzd(b, p), j) for j, p in enumerate(st) if abs(p[0] - b[0]) < .02 and abs(p[1] - b[1]) < .015) if any(abs(p[0] - b[0]) < .02 and abs(p[1] - b[1]) < .015 for p in st) else (1e9, 0)
        if d > 1200: continue
        sm = next((d for d in (1, -1) if o.von(E, i, 1 if d > 0 else 0, zab | {i})), 0)
        if sm: K.setdefault(n, []).append([i, n, sm, int(e['L']), round(b[0], 5), round(b[1], 5)])
    k = [q for n in sorted(K) for q in sorted(K[n], key=lambda q: -q[3])[:8]]; r = [T[0]] + [b - a for a, b in zip(T, T[1:])]
    json.dump({'v': 1, 'trat': r, 'k': k, 'dl': o.DL}, open('assets/bocne.json', 'w'), separators=(',', ':')); print('hrán s premávkou', len(T), 'bočných koľají', len(k), 'v staniciach', len(K), 'najdlhšia', max(q[3] for q in k))


if __name__ == '__main__':
    main()
