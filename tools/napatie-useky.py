#!/usr/bin/env python3
"""Medzistaničné úseky, na ktorých chýba trolej: python3 -I tools/napatie-useky.py [assets]

Kód v stanici (st) nepovie, či je trolej aj na ceste medzi stanicami. Napríklad obchádzka z Martina-Severu cez Martin späť vedie
po koľajach bez troleja, hoci obe stanice majú aj koľaje s trolejom.
Pre každé spojenie z mapa-sr.json (g: stanica * 2 + smer) sa po koľajach hľadá cesta s najkratším úsekom bez troleja. Keď je dlhší ako
200 m, spojenie [z * 2000 + do] sa zapíše do napatie.json ako u. Trolej ani napätie koľají sa nemení.
Spustiť po tools/napatie.py aj tools/mapa.py.
"""
import heapq, json, math, os, sys

A = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
NAJ, KX, KY = 200, 73200.0, 111200.0
D = json.load(open(os.path.join(A, 'napatie.json')))
G = json.load(open(os.path.join(A, 'mapa-sr.json')))['g']
IX = json.load(open(os.path.join(A, 'siet', 'index.json')))
KOD = [k for k, n in zip(D['h'][::2], D['h'][1::2]) for _ in range(n)]
LEN, LK, POS, ON = {}, {}, {}, {}
for nm, *_ in IX['c']:
    c = json.load(open(os.path.join(A, 'siet', nm + '.json')))
    for q, e in enumerate(c['e']):
        i = c['g'] + q
        s, U = [0.0], [(a / 1e7 * KX, b / 1e7 * KY) for a, b in zip(e['p'][::2], e['p'][1::2])]
        for u in U[1:]:
            s.append(s[-1] + math.hypot(*u))
        LEN[i] = s[-1]
        LK[i] = (e.get('a') or [], e.get('b') or [])
        for st, a in e.get('st', []):
            q2 = a / 1e5 * s[-1]
            k = 1
            while k < len(U) - 1 and s[k] < q2:
                k += 1
            POS.setdefault(st, []).append((i, q2, *U[k], e.get('m', 0)))
for st, L in POS.items():  # smery rovnako ako v tools/mapa.py
    t = max(L, key=lambda r: r[4])
    n = math.hypot(t[2], t[3]) or 1
    rx, ry = t[2] / n, t[3] / n
    sg = 1 if (rx if abs(rx) > 0.15 else ry) > 0 else -1
    for i, q, dx, dy, _ in L:
        ON.setdefault(i, []).append((q, st, 1 if (dx * rx + dy * ry) * sg > 0 else -1))


def bez_troleja(st, side, ciel, dl):
    """najmenej metrov bez troleja zo stanice st smerom side do uzla ciel; cesta smie byť najviac o 10 % a 300 m dlhšia ako najkratšia"""
    pq, hot, c = [], set(), 0
    for i, q, *_ in POS.get(st, []):
        d = next(o[2] for o in ON[i] if o[1] == st and o[0] == q)
        pq.append((0.0, 0.0, c, i, q, d if side else -d))
        c += 1
    heapq.heapify(pq)
    while pq:
        z, L, _, i, s, d = heapq.heappop(pq)
        if d == 0:
            return z
        if s in (0.0, LEN[i]):
            if (i, d) in hot:
                continue
            hot.add((i, d))
        v = 0 if KOD[i] else 1
        c += 1
        T = [abs(q - s) for q, st2, d2 in ON.get(i, []) if st2 == ciel >> 1 and (q - s) * d >= 0 and (d2 == d) == bool(ciel & 1)]
        if T:
            heapq.heappush(pq, (z + v * min(T), L + min(T), c, i, s, 0))
            continue
        r = LEN[i] - s if d > 0 else s
        if L + r > dl * 1.1 + 300:
            continue
        for k in LK[i][1 if d > 0 else 0]:
            if k >> 1 in LEN:
                c += 1
                heapq.heappush(pq, (z + v * r, L + r, c, k >> 1, LEN[k >> 1] if k & 1 else 0.0, -1 if k & 1 else 1))
    return None


N, U, n, nie = [s[0] for s in IX['st']], [], 0, []
for a, S in enumerate(G):
    for side in (0, 1):
        for k, dl in S[side]:
            n += 1
            z = bez_troleja(a, side, k, dl)
            if z is None:
                nie.append((N[a], N[k >> 1]))
            elif z > NAJ and D['st'][a] and D['st'][k >> 1]:  # stanicu bez troleja pozná hra už podľa st
                U.append((a * 2 + side) * 2000 + k)
                print(f'{N[a]} ({side}) - {N[k >> 1]} ({k & 1}): {z / 1000:.1f} z {dl / 1000:.1f} km bez troleja')
D['u'] = U
json.dump(D, open(os.path.join(A, 'napatie.json'), 'w'), separators=(',', ':'))
print('spojení', n, 'bez troleja', len(U), 'nenájdené', len(nie), nie[:8])
