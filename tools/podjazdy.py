#!/usr/bin/env python3
"""My Trains: podjazdy pod traťou, ktoré mapa vedie ako krátky tunel cesty. Trať nad nimi dostane most a cesta sa v hre otvorí.

Použitie: python3 -I tools/podjazdy.py stiahni <priečinok>              (mosty tratí a cesty pod nimi, tunely ciest pod traťou; OpenStreetMap, ODbL)
          python3 -I tools/podjazdy.py <priečinok> assets/siet          (doplní mosty hrán (br) a zapíše assets/podjazdy.json)
Púšťa sa po trat.py a krizenia.py. Opakované spustenie nič nepokazí. Dlhé tunely a podchody pre peších ostávajú tunelmi.
"""
import collections, glob, json, math, os, subprocess, sys
VYREZY = [(47.7, 16.8, 48.4, 17.3), (47.7, 17.3, 48.4, 18.6), (47.7, 18.6, 48.7, 20.4), (48.4, 16.8, 49.0, 18.6), (49.0, 17.2, 49.7, 18.95), (48.7, 18.6, 49.3, 19.9), (49.3, 18.95, 49.7, 20.6), (48.7, 19.9, 49.3, 21.0), (48.2, 20.4, 48.7, 22.6), (48.7, 21.0, 49.5, 22.6)]
if sys.argv[1] == 'stiahni':
    os.makedirs(sys.argv[2], exist_ok=True)
    for b in VYREZY:
        f = os.path.join(sys.argv[2], f'r{b[0]}_{b[1]}.json'); bb = ','.join(map(str, b))
        if os.path.exists(f) and os.path.getsize(f) > 3000: continue
        q = f'[out:json][timeout:60];(way[railway~"^(rail|narrow_gauge)$"][bridge][!abandoned]({bb});)->.r;way[highway](around.r:1)({bb})->.h;way[railway~"^(rail|narrow_gauge)$"]({bb})->.v;way[highway][tunnel](around.v:1)({bb})->.t;(.r;.h;.t;);out tags geom qt;'
        r = subprocess.run(['curl', '-s', '-m', '70', '-o', f, '-w', '%{http_code} %{size_download}', '--data-urlencode', 'data=' + q, 'https://overpass.freemap.sk/api/interpreter'], capture_output=True, text=True); print(b, r.stdout, flush=True)
    sys.exit()
SIRKA = dict(motorway=11, trunk=9, primary=8, secondary=7, tertiary=6.5, residential=5.4, unclassified=5.4, living_street=5.4, service=4, track=2.8); MAXD = 75
D, S = sys.argv[1], sys.argv[2]; LAT = 48.7; KY = 111132.95 - 559.85 * math.cos(2 * math.radians(LAT)); KX = 111412.88 * math.cos(math.radians(LAT))
C, H = {}, []; G = collections.defaultdict(set)
for f in sorted(glob.glob(os.path.join(S, '*_*.json'))):
    c = json.load(open(f)); C[f] = [c, 0]
    for e in c['e']:
        x = y = 0; P = []
        for k in range(0, len(e['p']), 2): x += e['p'][k]; y += e['p'][k + 1]; P.append((x / 1e7 * KX, y / 1e7 * KY))
        s = [0.0]
        for p, q in zip(P, P[1:]): s.append(s[-1] + math.dist(p, q))
        i = len(H); H.append((f, e, P, s))
        for k in range(1, len(P)):
            a, b = P[k - 1], P[k]; n = int(math.dist(a, b) / 40) + 1
            for t in range(n + 1): G[(int((a[0] + (b[0] - a[0]) * t / n) // 100), int((a[1] + (b[1] - a[1]) * t / n) // 100))].add((i, k))
W = {}
for f in glob.glob(os.path.join(D, 'r*_*.json')):
    for w in json.load(open(f))['elements']:
        t = w['tags']
        if t.get('tunnel') == 'yes' and t.get('highway') in SIRKA and 'geometry' in w: W[w['id']] = w
def dc(p, P):
    m = 1e9
    for a, b in zip(P, P[1:]):
        dx, dy = b[0] - a[0], b[1] - a[1]; k = max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy or 1e-9))); m = min(m, math.hypot(a[0] + dx * k - p[0], a[1] + dy * k - p[1]))
    return m
body, novych, dlhe = [], 0, 0
for w in W.values():
    P = [(g['lon'] * KX, g['lat'] * KY) for g in w['geometry']]; dl = sum(math.dist(a, b) for a, b in zip(P, P[1:])); X = []
    for a, b in zip(P, P[1:]):
        n = int(math.dist(a, b) / 40) + 1; K = {(int((a[0] + (b[0] - a[0]) * t / n) // 100) + u, int((a[1] + (b[1] - a[1]) * t / n) // 100) + v) for t in range(n + 1) for u in (-1, 0, 1) for v in (-1, 0, 1)}
        for i, k in {q for c in K for q in G.get(c, ())}:
            p, q = H[i][2][k - 1], H[i][2][k]; d = (b[0] - a[0]) * (q[1] - p[1]) - (b[1] - a[1]) * (q[0] - p[0])
            if abs(d) < 1e-9: continue
            t = ((p[0] - a[0]) * (q[1] - p[1]) - (p[1] - a[1]) * (q[0] - p[0])) / d; u = ((p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0])) / d
            if 0 <= t <= 1 and 0 <= u <= 1: X.append((a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t))
    if not X: continue
    if dl > MAXD: dlhe += 1; continue
    hw = SIRKA[w['tags']['highway']] / 2 + 2.6; ok = 0
    # os cesty predĺžená rovno, aby most siahal po celej šírke aj na kraji tunela
    e0 = [P[0][j] + (P[0][j] - P[1][j]) / (math.dist(P[0], P[1]) or 1) * 15 for j in (0, 1)]; e1 = [P[-1][j] + (P[-1][j] - P[-2][j]) / (math.dist(P[-1], P[-2]) or 1) * 15 for j in (0, 1)]; O = [e0, *P, e1]
    for x in X:
        for i in {q[0] for u in (-1, 0, 1) for v in (-1, 0, 1) for q in G.get((int(x[0] // 100) + u, int(x[1] // 100) + v), ())}:
            f, e, Q, s = H[i]; L = s[-1]
            if L <= 0: continue
            In = []
            for k in range(1, len(Q)):
                l = s[k] - s[k - 1]
                if min(math.dist(x, Q[k - 1]), math.dist(x, Q[k])) > 30 + l: continue
                n = max(1, int(l / 0.4))
                for j in range(n + 1):
                    p = (Q[k - 1][0] + (Q[k][0] - Q[k - 1][0]) * j / n, Q[k - 1][1] + (Q[k][1] - Q[k - 1][1]) * j / n)
                    if math.dist(p, x) < 25 and dc(p, O) < hw: In.append(s[k - 1] + l * j / n)
            if not In: continue
            a, b = min(In), max(In)
            if b - a > 45: continue
            if any(q0 <= a / L * 1e5 + 1 and q1 >= b / L * 1e5 - 1 for q0, q1 in e.get('tu', [])): continue
            ok = 1; B = [[round(a / L * 1e5), round(b / L * 1e5)]]; st = [list(q) for q in e.get('br', [])]; ns = []
            for q in sorted(st + B):
                if ns and q[0] <= ns[-1][1] + 4 / L * 1e5: ns[-1][1] = max(ns[-1][1], q[1])
                else: ns.append(list(q))
            if ns[0][1] > ns[0][0] and ns != st: e['br'] = ns; C[f][1] = 1; novych += 1
    if ok: body += [(round(x[0] / KX * 1e6), round(x[1] / KY * 1e6)) for x in X]
for f, (c, z) in C.items():
    if z: open(f, 'w').write(json.dumps(c, separators=(',', ':'), ensure_ascii=False))
o = []
for b in sorted(body):
    if not any(abs(b[0] - q[0]) < 150 and abs(b[1] - q[1]) < 100 for q in o): o.append(b)
json.dump({'src': '© prispievatelia OpenStreetMap (ODbL)', 'p': [v for q in o for v in q]}, open(os.path.join(os.path.dirname(S.rstrip('/')), 'podjazdy.json'), 'w'), separators=(',', ':'), ensure_ascii=False)
print('tunelov', len(W), 'miest', len(o), 'doplnených mostov', novych, 'dlhých vynechaných', dlhe, 'súborov', sum(z for _, z in C.values()))
