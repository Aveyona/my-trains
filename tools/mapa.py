#!/usr/bin/env python3
"""Prehľadová mapa SR pre My Trains: python3 -I tools/mapa.py assets/siet hranica.json assets/mapa-sr.json

Vstup: sieť z tools/trat.py a hranica SR z Overpassu (relation ISO3166-1=SK, out geom), alebo doterajšia mapa-sr.json, z ktorej sa hranica prevezme.
Výstup: { h: hranica, t: [[hlavná, body…]], g: graf } – body sú v tisícinách stupňa ×10 (1e-4), prírastkovo.
Graf: pre každú stanicu a smer (0 = západ/sever, 1 = východ/juh) najbližšie ďalšie stanice bez obrátenia vlaku: [stanica*2+smer, vzdialenosť v m].
"""
import glob, heapq, json, math, os, sys

SIET, HR, OUT = sys.argv[1:4]
idx = json.load(open(os.path.join(SIET, 'index.json')))
E = {}
for f in sorted(glob.glob(os.path.join(SIET, '*.json'))):
    if f.endswith('index.json'):
        continue
    d = json.load(open(f))
    for q, e in enumerate(d['e']):
        x = y = 0
        P = []
        for k in range(0, len(e['p']), 2):
            x += e['p'][k]
            y += e['p'][k + 1]
            P.append((x / 1e7, y / 1e7))
        E[d['g'] + q] = (P, e)

KX, KY = 73200.0, 111200.0  # metre na stupeň približne v strede SR


def dp(P, tol):
    if len(P) < 3:
        return P
    keep = {0, len(P) - 1}
    st = [(0, len(P) - 1)]
    while st:
        a, b = st.pop()
        ax, ay = P[a][0] * KX, P[a][1] * KY
        dx, dy = P[b][0] * KX - ax, P[b][1] * KY - ay
        L = math.hypot(dx, dy)
        m, mi = 0, 0
        for i in range(a + 1, b):
            px, py = P[i][0] * KX - ax, P[i][1] * KY - ay
            D = abs(px * dy - py * dx) / L if L > 1 else math.hypot(px, py)
            if D > m:
                m, mi = D, i
        if m > tol:
            keep.add(mi)
            st += [(a, mi), (mi, b)]
    return [P[i] for i in sorted(keep)]


def delta(P):
    o, a, b = [], 0, 0
    for x, y in P:
        u, v = round(x * 1e4), round(y * 1e4)
        o += [u - a, v - b]
        a, b = u, v
    return o


T = [[e.get('m', 0)] + delta(dp(P, 90)) for P, e in E.values() if e.get('m', 0)]

# hranica: pospájať úseky relácie
HRA = json.load(open(HR))
rel = HRA['elements'][0] if 'elements' in HRA else {'members': []}
W = [[(p['lon'], p['lat']) for p in m['geometry']] for m in rel['members'] if m['type'] == 'way' and m.get('role') in ('outer', '') and m.get('geometry')]
ring = W.pop(0) if W else []
while W:
    for i, w in enumerate(W):
        if w[0] == ring[-1]:
            ring += w[1:]
        elif w[-1] == ring[-1]:
            ring += w[::-1][1:]
        else:
            continue
        W.pop(i)
        break
    else:
        break

# graf staníc so smerom jazdy
LEN, POS = {}, {}
for i, (P, e) in E.items():
    s = [0.0]
    for k in range(1, len(P)):
        s.append(s[-1] + math.hypot((P[k][0] - P[k - 1][0]) * KX, (P[k][1] - P[k - 1][1]) * KY))
    LEN[i] = s[-1]
    for st, a in e.get('st', []):
        q = a / 1e5 * s[-1]
        k = 1
        while k < len(P) - 1 and s[k] < q:
            k += 1
        dx, dy = (P[k][0] - P[k - 1][0]) * KX, (P[k][1] - P[k - 1][1]) * KY
        POS.setdefault(st, []).append((i, q, dx, dy, e.get('m', 0)))
ON = {}
for st, L in POS.items():
    top = max(L, key=lambda r: r[4])
    n = math.hypot(top[2], top[3]) or 1
    rx, ry = top[2] / n, top[3] / n
    east = rx if abs(rx) > 0.15 else ry  # rovnaké pravidlo ako výber smeru v menu hry (tam z rastie na juh, preto -tz = ry)
    sg = 1 if east > 0 else -1
    for i, q, dx, dy, m in L:
        d = 1 if (dx * rx + dy * ry) * sg > 0 else -1  # smer hrany, ktorý vedie na „východ“
        ON.setdefault(i, []).append((q, st, d))


def dalej(st, side):
    pq, seen, out, c = [], set(), {}, 0
    for i, q, dx, dy, m in POS[st]:
        d = next(o[2] for o in ON[i] if o[1] == st and o[0] == q)
        pq.append((0.0, c, i, q, d if side else -d))
        c += 1
    heapq.heapify(pq)
    while pq:
        D, _, i, s, d = heapq.heappop(pq)
        if D > 60000 or len(out) >= 8:
            break
        fresh = s in (0.0, LEN[i])
        if fresh:
            if (i, d) in seen:
                continue
            seen.add((i, d))
        nxt = [(abs(q - s), q, st2, d2) for q, st2, d2 in ON.get(i, []) if (q - s) * d > 0.5 and st2 != st]
        if nxt:
            a, q, st2, d2 = min(nxt)
            k = st2 * 2 + (1 if d2 == d else 0)
            if k not in out or out[k] > D + a:
                out[k] = D + a
            continue
        rest = LEN[i] - s if d > 0 else s
        for k in E[i][1].get('b' if d > 0 else 'a', []) or []:
            j = k >> 1
            if j in E:
                c += 1
                heapq.heappush(pq, (D + rest, c, j, LEN[j] if k & 1 else 0.0, -1 if k & 1 else 1))
    return [[k, round(v)] for k, v in sorted(out.items(), key=lambda r: r[1])]


G = [[dalej(st, 0), dalej(st, 1)] if st in POS else [[], []] for st in range(len(idx['st']))]
json.dump({'h': HRA.get('h') or delta(dp(ring, 250)), 't': T, 'g': G}, open(OUT, 'w'), separators=(',', ':'))
N = [s[0] for s in idx['st']]
print(len(ring), len(T), os.path.getsize(OUT) // 1024, 'kB; bez spojenia', sum(1 for g in G if not g[0] and not g[1]))
i = N.index('Liptovská Teplá')
for s in (0, 1):
    print(s, [(N[k >> 1], k & 1, d) for k, d in G[i][s]])
