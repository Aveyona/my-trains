#!/usr/bin/env python3
"""Vlaky s cestujúcimi na koľaj s nástupišťom: python3 -I tools/cesty-nastupista.py [--zapis]
Kde vlak z poriadku zastavuje na koľaji bez nástupišťa, nájde v tej istej stanici koľaj s nástupišťom, na ktorú sa dá prísť aj z nej odísť v smere jazdy
a v tom čase na nej nestojí iný vlak. Mení len pár kilometrov cesty okolo stanice. Nákladné a služobné vlaky (Pn, Sl) nechá tak.
Číta assets/siet, grafikon.json, trate.json a zastavenia.json (nástupištia). Do trate.json len pridáva: doterajšie sledy v u a r majú stále to isté číslo,
poradie vlakov a počet úsekov sa nemení. Po zápise spustiť node tools/zastavenia.mjs."""
import collections, glob, heapq, json, math, os, sys
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets'); J = lambda f: json.load(open(os.path.join(A, f)))
OKNO, NAVYSE = 3000, 1200
E, POS = {}, collections.defaultdict(list); KX, KY = 73200.0, 111200.0
for f in glob.glob(os.path.join(A, 'siet', '*_*.json')):
    d = json.load(open(f))
    for q, e in enumerate(d['e']):
        x = y = L = 0; B = []
        for k in range(0, len(e['p']), 2):
            x += e['p'][k]; y += e['p'][k + 1]; B.append((x / 1e7 * KX, y / 1e7 * KY))
        L = sum(math.dist(a, b) for a, b in zip(B, B[1:])); E[d['g'] + q] = (L, e, B)
        for st, a in e.get('st', []): POS[st].append((d['g'] + q, a / 1e5))
ST = J('siet/index.json')['st']; G, T, Z = J('grafikon.json'), J('trate.json'), J('zastavenia.json'); U, RR = T['u'], T['r']; U0 = len(U)
nast = lambda e, st: any(q[0] == st and q[2] for q in Z['k'].get(str(e), []))
dalej = lambda h: [(k ^ 0) for k in (E[h >> 1][1].get('a' if h & 1 else 'b') or []) if k >> 1 in E]  # h = hrana*2+opačne; koniec k: 0 = začiatok, teda jazda v smere hrany
# hrana v smere, ktorá má vpravo súbežnú hlavnú koľaj, je nesprávna; stačí odhad podľa toho, kadiaľ vlaky väčšinou jazdia
JAZDY = collections.Counter(h for R in T['t'] for j in R for h in U[j][2::2])
def vaha(h, moje): return E[h >> 1][0] * (1 if h in moje else 1.15 if JAZDY[h] else 2.5 if JAZDY[h ^ 1] else 1.6)
def hladaj(z, ciele, moje, lim):
    """najkratšia cesta od stavu z k jednému z cieľov: { cieľ: (cena, dĺžka, [stavy vrátane z a cieľa]) }"""
    pq, bolo, o = [(0.0, 0.0, z, None)], {}, {}
    while pq and len(o) < len(ciele):
        c, l, h, pr = heapq.heappop(pq)
        if h in bolo: continue
        bolo[h] = pr
        if h in ciele:
            P, k = [h], pr
            while k is not None: P.append(k); k = bolo[k]
            o[h] = (c, l, P[::-1])
        if l > lim: continue
        for k in dalej(h):
            if k not in bolo: heapq.heappush(pq, (c + vaha(k, moje), l + E[k >> 1][0], k, h))
    return o
cal = [int(''.join(format(int(c, 16), '04b')[::-1] for c in q), 2) for q in G['cal']]
OBS = collections.defaultdict(list)  # (stanica, hrana) -> [príchod, odchod, dni, vlak]
osobny = lambda t: t[0].split()[0] not in ('Pn', 'Sl')
kon = lambda u: (u[-2], u[1]); zac = lambda u: (u[2], u[0])
for i, (t, R) in enumerate(zip(G['tr'], T['t'])):
    for n in range(len(R) + 1):
        h = kon(U[R[n - 1]])[0] if n else zac(U[R[0]])[0]; OBS[t[5][3 * n], h >> 1].append((t[5][3 * n + 1], t[5][3 * n + 2], cal[t[2]], i))
def kolizie(st, e, a, d, dni, i): return sum(1 for x, y, c, j in OBS[st, e] if j != i and c & dni and x < d + 3 and y > a - 3)
UI = {json.dumps(u): j for j, u in enumerate(U)}
def daj(P, a, b):
    u = [a, b]
    for h in P: u += [h, round(E[h >> 1][0])]
    k = json.dumps(u)
    if k not in UI: UI[k] = len(U); U.append(u)
    return UI[k]
S = collections.Counter(); ostalo = collections.Counter(); zmenene = collections.Counter(); MEM = {}
for i in sorted(range(len(G['tr'])), key=lambda i: G['tr'][i][5][1]):
    t, R = G['tr'][i], T['t'][i]
    if not osobny(t): continue
    N = len(R) + 1
    for n in range(N):
        st, a, d = t[5][3 * n:3 * n + 3]; pred = U[R[n - 1]] if n else None; po = U[R[n]] if n < N - 1 else None; S['zastavení'] += 1
        h, f = kon(pred) if pred else zac(po)
        if nast(h >> 1, st): S['pri nástupišti už predtým'] += 1; continue
        C = [(e, q) for e, q in POS[st] if nast(e, st)]
        if not C: S['stanica bez nástupišťa v mape'] += 1; continue
        if pred and po and zac(po)[0] >> 1 != h >> 1: S['skok'] += 1; continue
        otoc = bool(pred and po and zac(po)[0] != h); key = (R[n - 1] if n else -1, R[n] if po else -1, st)
        if key not in MEM:
            # kus cesty pred stanicou a za ňou, ktorý sa smie zmeniť
            H1 = pred[2::2] if pred else []; H2 = po[2::2] if po else []; k = len(H1) - 1; x = 0
            while k > 0 and x < OKNO: k -= 1; x += E[H1[k] >> 1][0]
            m = 0; y = 0
            while m < len(H2) - 1 and y < OKNO: m += 1; y += E[H2[m] >> 1][0]
            moje = set(H1) | set(H2); ciele = {e * 2 + s for e, _ in C for s in (0, 1)}; V = []
            D1 = hladaj(H1[k], ciele, moje, x + NAVYSE) if pred else {c: (0, 0, [c]) for c in ciele}
            for c, (c1, l1, P1) in D1.items():
                von = c ^ 1 if otoc else c
                if po:
                    r = hladaj(von, {H2[m]}, moje, y + NAVYSE).get(H2[m])
                    if not r: continue
                else: r = (0, 0, [von])
                q = [q for e, q in C if e == c >> 1][0]; fr = round(q * 1e4)
                if pred and l1 > x + NAVYSE or po and r[1] > y + NAVYSE: continue
                za = lambda p, r, hh: r >= p if not hh & 1 else r <= p  # poloha r je v smere jazdy za p
                if pred and len(P1) == 1 and k == 0 and not za(pred[0], fr, c): continue
                if po and len(r[2]) == 1 and m == len(H2) - 1 and not za(fr, po[1], von): continue
                n1 = H1[:k] + P1 if pred else None; n2 = r[2] + H2[m + 1:] if po else None
                if any(p and len(set(z >> 1 for z in p)) < len(p) for p in (n1, n2)): continue  # cez tú istú koľaj dvakrát
                V.append((c1 + r[0], c >> 1, fr, n1, n2))
            MEM[key] = sorted(V, key=lambda q: q[0])[:8]
        V = [(kolizie(st, q[1], a, d, cal[t[2]], i), q) for q in MEM[key]]; bolo = kolizie(st, h >> 1, a, d, cal[t[2]], i); V = [q for q in V if q[0] <= bolo]
        if not V: S['nenašla sa voľná koľaj' if MEM[key] else 'k nástupišťu nevedie koľaj v smere jazdy'] += 1; ostalo[ST[st][0]] += 1; continue
        _, (_, e, fr, n1, n2) = min(V, key=lambda q: (q[0], q[1][0])); S['opravené'] += 1; zmenene[ST[st][0]] += 1
        for L in [OBS[st, h >> 1]]: L[:] = [q for q in L if not (q[3] == i and q[0] == a)]
        OBS[st, e].append((a, d, cal[t[2]], i))
        if n1: R[n - 1] = daj(n1, pred[0], fr)
        if n2: R[n] = daj(n2, fr, po[1])
print(dict(S)); print('najviac opravené', zmenene.most_common(12)); print('ostalo', ostalo.most_common(20))
# koľajové úseky pre nové sledy: čísla známych hrán podľa doterajších, nové súvislé kusy od 250 m dostanú nové číslo
usek = {}; HR = lambda u: list(zip(u[2::2], u[3::2]))
def rozsah(u):
    H = HR(u); a = (1 - u[0] / 1e4 if H[0][0] & 1 else u[0] / 1e4) * H[0][1]; b = sum(l for _, l in H) - (u[1] / 1e4 if H[-1][0] & 1 else 1 - u[1] / 1e4) * H[-1][1]; return H, a, max(b, a + 1)
for u, r in zip(U[:U0], RR):
    H, a, b = rozsah(u); x = 0
    for h, l in H:
        f = ((max(a, x) + min(b, x + l)) / 2 - a) / (b - a) * 1000; x += l
        if h >> 1 not in usek and 0 <= f <= 1000:
            for q in range(0, len(r), 3):
                if r[q + 1] - 1 <= f <= r[q + 2] + 1: usek[h >> 1] = (r[q] >> 1, (r[q] & 1) ^ (h & 1)); break
cis = max(c for c, _ in usek.values()) + 1; sus = collections.defaultdict(set)
for u in U:
    for x, y in zip(u[2::2], u[4::2]):
        if len(E[x >> 1][1].get('a' if x & 1 else 'b') or []) == 1 and len(E[y >> 1][1].get('b' if y & 1 else 'a') or []) == 1: sus[x >> 1].add((y >> 1, (x ^ y) & 1)); sus[y >> 1].add((x >> 1, (x ^ y) & 1))
znam = set(h >> 1 for u in U[:U0] for h in u[2::2]); nove = 0
for e in sorted({h >> 1 for u in U[U0:] for h in u[2::2]} - znam):
    if e in usek: continue
    K, Q = {e: 0}, [e]
    for x in Q:
        for y, o in sus[x]:
            if y not in K: K[y] = K[x] ^ o; Q.append(y)
    zn = next((x for x in Q if x in usek), None)
    if zn is None and sum(E[x][0] for x in Q) < 250: continue
    c, s0 = (usek[zn][0], usek[zn][1] ^ K[zn]) if zn is not None else (cis, 1)
    if zn is None: cis += 1; nove += 1
    for x in Q: usek.setdefault(x, (c, s0 ^ K[x]))
for u in U[U0:]:
    H, a, b = rozsah(u); x = 0; o = []
    for h, l in H:
        p, q = max(0, x - a), min(b, x + l) - a; x += l
        if h >> 1 not in usek or q <= p: continue
        c, s = usek[h >> 1]; k = c * 2 + (s ^ (h & 1))
        if o and o[-1][0] == k: o[-1][2] = q
        else: o.append([k, p, q])
    RR.append([v for k, p, q in o for v in (k, round(p / (b - a) * 1000), round(q / (b - a) * 1000))])
# kontrola: sledy sú súvislé, zastávky nadväzujú
zle = 0
for u in U[U0:]:
    for x, y in zip(u[2::2], u[4::2]): zle += y not in dalej(x)
nenad = sum(kon(U[x])[0] >> 1 != zac(U[y])[0] >> 1 or abs(kon(U[x])[1] - zac(U[y])[1]) > 1 for R in T['t'] for x, y in zip(R, R[1:]))
print('nových sledov', len(U) - U0, 'nových koľajových úsekov', nove, '| nesúvislé', zle, '| zastávky, kde cesta nenadväzuje', nenad)
if '--zapis' in sys.argv:
    with open(os.path.join(A, 'trate.json'), 'w') as f: json.dump(T, f, separators=(',', ':'))
    print('zapísané', os.path.getsize(os.path.join(A, 'trate.json')) // 1024, 'kB')
