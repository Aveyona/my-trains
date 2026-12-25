#!/usr/bin/env python3
"""Skutočný grafikon pre My Trains: python3 -I tools/grafikon.py assets/siet priecinok_gtfs assets/grafikon.json assets/trate.json

Zdroj: ŽSR, Grafikon vlakovej dopravy vo formáte GTFS, data.slovensko.sk, licencia CC BY.
Výstup: { v, od, dni, cal: [bity dní hex], g: {"a-b": prírastkové body trate 1e-4°}, tr: [[číslo, názov, kalendár, odkiaľ, kam, [stanica, príchod, odchod, …]]] }
Druhý súbor je pre vlaky v 3D: { u: [[začiatok, koniec (1e-4 dĺžky hrany), hrana*2+opačne, dĺžka m, …]], r: [[koľajový úsek*2+smer, od, do (tisíciny sledu), …]], t: [[sledy vlaku v poradí grafikonu]] }.
Časy sú v polminútach od polnoci (môžu presiahnuť 24 h), stanice sú poradia v assets/siet/index.json. Zahraničná časť trasy sa vynechá.
"""
import csv, datetime as D, glob, heapq, json, math, os, re, sys, unicodedata, collections

SIET, GT, OUT, OUT2 = sys.argv[1:5]
KX, KY = 73200.0, 111200.0
R = lambda f: list(csv.DictReader(open(os.path.join(GT, f), encoding='utf-8-sig')))
norm = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
ST = json.load(open(os.path.join(SIET, 'index.json')))['st']

# sieť
E, ON, POS = {}, collections.defaultdict(list), collections.defaultdict(list)
for f in glob.glob(os.path.join(SIET, '*.json')):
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
        s = [0.0]
        for k in range(1, len(P)):
            s.append(s[-1] + math.hypot((P[k][0] - P[k - 1][0]) * KX, (P[k][1] - P[k - 1][1]) * KY))
        E[d['g'] + q] = (P, s, e)
        for st, a in e.get('st', []):
            ON[d['g'] + q].append((a / 1e5 * s[-1], st))
            POS[st].append((d['g'] + q, a / 1e5 * s[-1]))


def usek(i, a, b):
    """body hrany i od a po b"""
    P, s, _ = E[i]
    at = lambda q: next(((P[k - 1][0] + (P[k][0] - P[k - 1][0]) * (q - s[k - 1]) / max(1e-9, s[k] - s[k - 1]), P[k - 1][1] + (P[k][1] - P[k - 1][1]) * (q - s[k - 1]) / max(1e-9, s[k] - s[k - 1])) for k in range(1, len(P)) if s[k] >= q), P[-1])
    lo, hi = min(a, b), max(a, b)
    o = [at(lo)] + [P[k] for k in range(len(P)) if lo < s[k] < hi] + [at(hi)]
    return o if a <= b else o[::-1]


# dvojkoľajka: hrana v smere, ktorá má vpravo súbežnú koľaj, je „nesprávna“ (jazdí sa vpravo)
VZ = collections.defaultdict(list)
for i, (P, S, e) in E.items():
    if not e.get('m', 0):
        continue
    q = 0.0
    k = 1
    while q <= S[-1]:
        while k < len(S) - 1 and S[k] < q:
            k += 1
        l = max(1e-9, S[k] - S[k - 1])
        f = (q - S[k - 1]) / l
        dx, dy = (P[k][0] - P[k - 1][0]) * KX / l, (P[k][1] - P[k - 1][1]) * KY / l
        x, y = (P[k - 1][0] + (P[k][0] - P[k - 1][0]) * f) * KX, (P[k - 1][1] + (P[k][1] - P[k - 1][1]) * f) * KY
        VZ[(int(x // 15), int(y // 15))].append((x, y, dx, dy, i, q))
        q += 12
VPR = collections.Counter()
POC = collections.Counter()
for (cx, cy), L in VZ.items():
    for x, y, dx, dy, i, q in L:
        POC[i] += 1
        m = set()
        for a in (-1, 0, 1):
            for b in (-1, 0, 1):
                for X, Y, ux, uy, j, _ in VZ.get((cx + a, cy + b), ()):
                    if j != i and abs(ux * dx + uy * dy) > 0.98:
                        rx, ry = X - x, Y - y
                        if abs(rx * dx + ry * dy) < 8:
                            o = rx * dy - ry * dx  # vpravo v smere hrany
                            if 2.5 < abs(o) < 7:
                                m.add(1 if o > 0 else -1)
        for d in m:
            VPR[(i, d)] += 1
zla = lambda i, d: VPR[(i, d)] > POC[i] * 0.5


def strana(i, s, d):
    """1 = na východ, rovnaké pravidlo ako v hre"""
    P, S, _ = E[i]
    k = 1
    while k < len(S) - 1 and S[k] < s:
        k += 1
    dx, dy = (P[k][0] - P[k - 1][0]) * KX * d, (P[k][1] - P[k - 1][1]) * KY * d
    n = math.hypot(dx, dy) or 1
    return 1 if (dx / n if abs(dx / n) > 0.15 else dy / n) > 0 else 0


def cesta(A, B, lim, z=None, dlho=False):
    """sled hrán [(hrana, od, po, smer)] zo stanice A (alebo z miesta z = hrana, poloha, smer) do B"""
    pq, best, c = [], {}, 0
    ciel = collections.defaultdict(list)
    for i, q in POS[B]:
        ciel[i].append(q)
    vedl = any(not E[i][2].get('m', 0) for i, _ in POS[B])
    slucka = vedl and sum(1 for i, _ in POS[B] if E[i][2].get('m', 0)) == 1
    for i, q in [z[:2]] if z else POS[A]:
        for d in (1, -1):
            c += 1
            heapq.heappush(pq, ((4000.0 if d != z[2] else 0.0) if z else 0.0 if E[i][2].get('m', 0) else 150.0, c, i, q, d, None, None))
    while pq:
        dd, _, i, s, d, pr, kon = heapq.heappop(pq)
        if dd > lim * 1.6 + 4500:
            return None
        if kon is not None:
            out, k = [(i, s, kon, d)], pr
            while k:
                out.append((k[0], k[2], E[k[0]][1][-1] if k[1] > 0 else 0.0, k[1]))
                k = best[k]
            return out[::-1]
        key = (i, d, s)
        if key in best:
            continue
        best[key] = pr
        P, S, e = E[i]
        w = (1 if e.get('m', 0) > 1 else 1.1 if e.get('m', 0) else 1.6) * (1.35 if zla(i, d) else 1)
        n = [q for q in ciel.get(i, []) if (q - s) * d >= 0]
        if n:
            q = min(n, key=lambda v: abs(v - s))
            c += 1  # na jednokoľajke zastavujú vlaky na západ na vedľajšej koľaji, aby sa dalo križovať
            heapq.heappush(pq, (dd + abs(q - s) * w + (700 if e.get('m', 0) and (vedl and dlho or slucka and not strana(i, q, d)) else 0), c, i, s, d, pr, q))
        for k in e.get('b' if d > 0 else 'a', []) or []:
            j = k >> 1
            if j in E:
                c += 1
                heapq.heappush(pq, (dd + (S[-1] - s if d > 0 else s) * w, c, j, E[j][1][-1] if k & 1 else 0.0, -1 if k & 1 else 1, key, None))
    return None


def dp(P, tol):
    keep, st = {0, len(P) - 1}, [(0, len(P) - 1)]
    while st:
        a, b = st.pop()
        ax, ay = P[a][0] * KX, P[a][1] * KY
        dx, dy = P[b][0] * KX - ax, P[b][1] * KY - ay
        L = math.hypot(dx, dy)
        m, mi = 0, 0
        for i in range(a + 1, b):
            px, py = P[i][0] * KX - ax, P[i][1] * KY - ay
            q = abs(px * dy - py * dx) / L if L > 1 else math.hypot(px, py)
            if q > m:
                m, mi = q, i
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


# stanice grafikonu -> stanice hry
M, stops = {}, {}
for s in R('stops.txt'):
    x, y = float(s['stop_lon']), float(s['stop_lat'])
    stops[s['stop_id']] = s['stop_name']
    b = sorted((math.hypot((x - q[1] / 1e7) * KX, (y - q[2] / 1e7) * KY), i) for i, q in enumerate(ST))[:4]
    n = norm(s['stop_name'])
    pod = [i for d, i in b if d < 3000 and norm(ST[i][0])[:6] == n[:6] and (d < 1000 or ('zast' in n) == ('zast' in norm(ST[i][0])))]
    if b[0][0] < 330:  # vedľa seba býva viac staníc (Štrba, Štrba OŽ): prednosť má rovnaký názov
        M[s['stop_id']] = min((q for q in b if q[0] < 500), key=lambda q: (norm(ST[q[1]][0]) != n, bool(re.search(r' (TEŽ|OŽ)$', ST[q[1]][0])), q[0]))[1]
    elif pod:
        M[s['stop_id']] = pod[0]

fi = R('feed_info.txt')[0]
den = lambda t: D.date(int(t[:4]), int(t[4:6]), int(t[6:]))
od, do = den(fi['feed_start_date']), den(fi['feed_end_date'])
dni = (do - od).days + 1
cal = {}
for c in R('calendar.txt'):
    a, b = den(c['start_date']), den(c['end_date'])
    w = [c[k] == '1' for k in ('monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday')]
    cal[c['service_id']] = [a <= od + D.timedelta(i) <= b and w[(od + D.timedelta(i)).weekday()] for i in range(dni)]
for c in R('calendar_dates.txt'):
    i = (den(c['date']) - od).days
    if 0 <= i < dni:
        cal.setdefault(c['service_id'], [False] * dni)[i] = c['exception_type'] == '1'
hx = lambda B: ''.join('%x' % sum(1 << k for k in range(4) if i + k < len(B) and B[i + k]) for i in range(0, len(B), 4))
CAL = {}

rt = {r['route_id']: r for r in R('routes.txt')}
TS = collections.defaultdict(list)
for r in R('stop_times.txt'):
    TS[r['trip_id']].append(r)
hm = lambda t: (lambda h: int(h[0]) * 120 + int(h[1]) * 2 + int(h[2]) // 30)(t.split(':'))
G, tr, zle = {}, [], collections.Counter()
dl = lambda a, b: math.hypot((ST[a][1] - ST[b][1]) / 1e7 * KX, (ST[a][2] - ST[b][2]) / 1e7 * KY)
for t in R('trips.txt'):
    r = rt[t['route_id']]
    L = sorted(TS[t['trip_id']], key=lambda q: int(q['stop_sequence']))
    if not any(cal[t['service_id']]):
        continue
    # najdlhšia súvislá slovenská časť, medzi stanicami musí viesť koľaj
    casti, cur = [], []
    for q in L:
        i = M.get(q['stop_id'])
        if i is None or i not in POS:
            if cur:
                casti.append(cur)
            cur = []
            continue
        if cur:
            a = cur[-1][0]
            if a == i:
                cur[-1][2] = hm(q['departure_time'])
                continue
            k = '%d-%d' % (a, i)
            if k not in G:
                p = cesta(a, i, max(3000, dl(a, i) * 1.8))
                G[k] = delta(dp([x for u in p for x in usek(*u[:3])], 60)) if p else None
            if not G[k]:
                zle[ST[a][0] + ' – ' + ST[i][0]] += 1
                casti.append(cur)
                cur = []
        cur.append([i, hm(q['arrival_time']), hm(q['departure_time'])])
    casti.append(cur)
    c = max(casti, key=len)
    if len(c) < 2:
        continue
    k = hx(cal[t['service_id']])
    tr.append([r['route_short_name'], r['route_long_name'], CAL.setdefault(k, len(CAL)), stops[L[0]['stop_id']], stops[L[-1]['stop_id']], [v for q in c for v in q]])
# presný sled koľají celej trasy: ďalší úsek nadväzuje tam, kde predošlý skončil
U, UI, MEM, TT, skok, uvrat = [], {}, {}, [], 0, 0
for T in tr:
    s = T[5][::3]
    z, o = None, []
    for n, (a, b) in enumerate(zip(s, s[1:])):
        dlho = T[5][3 * n + 5] - T[5][3 * n + 4] >= 8  # pobyt od 4 min: vedľajšia koľaj, nech ho iný vlak môže predbehnúť
        k = (a, b, z and (z[0], z[2]), dlho)
        if k not in MEM:
            p = cesta(a, b, max(3000, dl(a, b) * 1.8), z, dlho) or cesta(a, b, max(3000, dl(a, b) * 1.8), None, dlho)
            f = lambda i, q: round(q / max(1e-9, E[i][1][-1]) * 1e4)
            u = [f(p[0][0], p[0][1]), f(p[-1][0], p[-1][2])]
            for i, _, _, d in p:
                u += [i * 2 + (d < 0), round(E[i][1][-1])]
            t = json.dumps(u)
            if t not in UI:
                UI[t] = len(U)
                U.append(u)
            MEM[k] = (UI[t], (p[-1][0], p[-1][2], p[-1][3]), z and p[0][0] != z[0], z and p[0][0] == z[0] and p[0][3] != z[2])
        j, z, x, y = MEM[k]
        skok += bool(x)
        uvrat += bool(y)
        o.append(j)
    TT.append(o)
# koľajové úseky pre automatiku: súvislé hrany bez rozvetvenia; na jednokoľajke ich nesmú naraz použiť protiidúce vlaky
otec = {}


def koren(x):
    while otec.setdefault(x, x) != x:
        otec[x] = otec[otec[x]]
        x = otec[x]
    return x


for u in U:
    H = u[2::2]
    for x, y in zip(H, H[1:]):
        a, b = x >> 1, y >> 1
        von = E[a][2].get('a' if x & 1 else 'b') or []
        dnu = E[b][2].get('b' if y & 1 else 'a') or []
        if len(von) == 1 and len(dnu) == 1:
            otec[koren(a)] = koren(b)
DLK = collections.Counter()
for i in {h >> 1 for u in U for h in u[2::2]}:
    DLK[koren(i)] += E[i][1][-1]
CID, SMER, RR = {}, {}, []
for u in U:
    H, L = u[2::2], u[3::2]
    zac = (1 - u[0] / 1e4 if H[0] & 1 else u[0] / 1e4) * L[0]
    kon = sum(L) - (u[1] / 1e4 if H[-1] & 1 else 1 - u[1] / 1e4) * L[-1]
    o, x = [], 0
    for h, l in zip(H, L):
        a, b = max(0, x - zac), min(kon, x + l) - zac
        x += l
        k = koren(h >> 1)
        if DLK[k] < 250 or b <= a:
            continue
        c = CID.setdefault(k, len(CID))
        d = 0 if h & 1 else 1
        SMER.setdefault(h >> 1, None)
        if o and o[-1][0] == c:
            o[-1][2] = b
            SMER[h >> 1] = d if o[-1][3] else 1 - d
            continue
        if SMER[h >> 1] is None:
            SMER[h >> 1] = d
        o.append([c, a, b, 1 if SMER[h >> 1] == d else 0])
    dl0 = max(1, kon - zac)
    RR.append([v for q in o for v in (q[0] * 2 + q[3], round(q[1] / dl0 * 1000), round(q[2] / dl0 * 1000))])
json.dump({'v': fi['feed_version'], 'u': U, 'r': RR, 't': TT}, open(OUT2, 'w'), separators=(',', ':'))
print('úseky', len(CID), 'na sled', round(sum(len(r) for r in RR) / 3 / len(RR), 1))
print('sledy', len(U), 'hrán', sum(len(u) // 2 - 1 for u in U), 'skoky', skok, 'úvrate', uvrat, os.path.getsize(OUT2) // 1024, 'kB')
pouz = {'%d-%d' % (T[5][i], T[5][i + 3]) for T in tr for i in range(0, len(T[5]) - 3, 3)}
json.dump({'v': fi['feed_version'], 'od': str(od), 'dni': dni, 'cal': list(CAL), 'g': {k: v for k, v in G.items() if k in pouz}, 'tr': tr}, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(tr), 'vlakov', len(pouz), 'úsekov', os.path.getsize(OUT) // 1024, 'kB; bez koľaje', zle.most_common(25))
i = (D.date(2026, 12, 24) - od).days
print('dnes', sum(1 for T in tr if int(list(CAL)[T[2]][i // 4], 16) >> (i % 4) & 1))
