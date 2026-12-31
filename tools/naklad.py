#!/usr/bin/env python3
"""Nákladné a servisné vlaky do grafikonu: python3 -I tools/naklad.py assets [počet]

Spustiť po tools/grafikon.py, po ňom mimoriadne.py a nakladne-prejazd.mjs (zruší zbytočné státie). Trasy sú vymyslené (náhodné, ale vždy rovnaké), koľaje skutočné. Každý vlak ide medzi stanicami s vedľajšou
koľajou a v nich čaká, kým je pred ním voľno: osobným vlakom z grafikonu sa vyhne. Pridá vlaky do grafikon.json (číslo Pn/Sl, názov = náklad)
a ich koľajové sledy do trate.json. Opakované spustenie najprv odstráni predošlé Pn a Sl.
"""
import bisect, collections, heapq, json, math, os, random, sys
A = sys.argv[1]
CHCEM = int(sys.argv[2]) if len(sys.argv) > 2 else 850
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'grafikon.py'), encoding='utf-8').read()
sys.argv = ['x', os.path.join(A, 'siet'), '', '', '']
exec(src[:src.index('# stanice grafikonu -> stanice hry')])
KUS = src[src.index('# koľajové úseky pre automatiku'):src.index("json.dump({'v': fi['feed_version'], 'u': U")]
GR = json.load(open(os.path.join(A, 'grafikon.json')))
TR = json.load(open(os.path.join(A, 'trate.json')))
MAPA = json.load(open(os.path.join(A, 'mapa-sr.json')))['g']
n0 = next((i for i, t in enumerate(GR['tr']) if t[0].split(' ')[0] in ('Pn', 'Sl')), len(GR['tr']))
GR['tr'], TR['t'] = GR['tr'][:n0], TR['t'][:n0]
nu = max(j for t in TR['t'] for j in t) + 1
U = TR['u'][:nu]
RND = random.Random(20261225)
HALT = [bool(s[3]) if len(s) > 3 and not isinstance(s[3], list) else False for s in ST]
MENO = {norm(s[0]): i for i, s in enumerate(ST)}
UZLY = {n: v for n, v in {'Bratislava východ': 9, 'Bratislava hlavná stanica': 3, 'Trnava': 5, 'Leopoldov': 5, 'Trenčín': 3, 'Púchov': 4, 'Žilina osobná stanica': 9, 'Čadca': 7, 'Vrútky': 6, 'Kraľovany': 2, 'Ružomberok': 6, 'Liptovský Mikuláš': 4, 'Poprad-Tatry': 5, 'Spišská Nová Ves': 5, 'Kysak': 4, 'Košice': 10, 'Prešov': 4, 'Banská Bystrica': 4, 'Zvolen osobná stanica': 7, 'Lučenec': 3, 'Fiľakovo': 3, 'Nitra': 3, 'Nové Zámky': 5, 'Štúrovo': 6, 'Prievidza': 4, 'Michalovce': 3, 'Humenné': 3, 'Trebišov': 3, 'Čierna nad Tisou': 8, 'Plešivec': 3, 'Levice': 3, 'Topoľčany': 3, 'Malacky': 2, 'Kúty': 7, 'Galanta': 4, 'Dunajská Streda': 2, 'Komárno': 4, 'Rožňava': 2, 'Brezno': 2, 'Bardejov': 1, 'Plaveč': 3, 'Medzilaborce mesto': 1, 'Senica': 1, 'Šaľa': 3}.items() if norm(n) in MENO}
HUB = {MENO[norm(n)]: v for n, v in UZLY.items()}
print('uzly', len(HUB))
VEDL = {s for s, L in POS.items() if any(not E[i][2].get('m', 0) for i, _ in L) and any(E[i][2].get('m', 0) for i, _ in L)}


def trasa(a, b):
    """stanice na ceste bez obrátenia: [(stanica, vzdialenosť)]"""
    best, pq = {}, [(0, a * 2, None), (0, a * 2 + 1, None)]
    while pq:
        d, k, p = heapq.heappop(pq)
        if k in best:
            continue
        best[k] = (d, p)
        if k >> 1 == b:
            o = []
            while k is not None:
                o.append((k >> 1, best[k][0]))
                k = best[k][1]
            return o[::-1]
        for n, l in MAPA[k >> 1][k & 1]:
            if n not in best:
                heapq.heappush(pq, (d + l, n, k))
    return None


UI, MEM, G = {json.dumps(u): i for i, u in enumerate(U)}, {}, GR['g']


VLAK = 285  # metre: najdlhší nákladný vlak s rušňom a rezervou
hlavna = lambda e: bool(E[e][2].get('m', 0))


def vedlajsie(e, d):
    """hrany vedľajších koľají, na ktoré sa dá pokračovať z hrany e v smere d: [(hrana, smer)]"""
    return [(k >> 1, -1 if k & 1 else 1) for k in E[e][2].get('b' if d > 0 else 'a', []) or [] if k >> 1 in E and not hlavna(k >> 1)]


def chvost(p):
    """koľko metrov od čela vlaku dozadu je súvisle na vedľajšej koľaji"""
    x = 0
    for e, a, b, _ in reversed(p):
        if hlavna(e):
            return x
        x += abs(b - a)
        if x > VLAK:
            break
    return x


def posun(p):
    """vlak zájde na vedľajšej koľaji tak ďaleko, aby aj posledný vozeň uvoľnil hlavnú koľaj; vráti (cesta, zmestí sa)"""
    if hlavna(p[-1][0]):
        return p, False
    chyba, vid = VLAK - chvost(p), {q[0] for q in p}
    while chyba > 0:
        e, a, b, d = p[-1]
        o = vedlajsie(e, d)
        rezerva = 12
        dalej = next(((j, m) for j, m in o if j not in vid and (E[j][1][-1] > 60 or vedlajsie(j, m))), None)
        volne = (E[e][1][-1] - b if d > 0 else b) - (0 if dalej else rezerva)
        x = max(0, min(chyba, volne))
        p = p[:-1] + [(e, a, b + d * x, d)]
        chyba -= x
        if chyba <= 0 or not dalej:
            break
        j, m = dalej
        vid.add(j)
        z0 = 0.0 if m > 0 else E[j][1][-1]
        p = p[:-1] + [(e, a, E[e][1][-1] if d > 0 else 0.0, d), (j, z0, z0, m)]
    if abs(p[-1][2] - p[-1][1]) < 1 and len(p) > 1:
        p = p[:-1]
        e, a, b, d = p[-1]
        p = p[:-1] + [(e, a, max(1.0, min(E[e][1][-1] - 1, b)), d)]
    return p, chyba <= 5


def najdi(a, b, lim, z):
    """cesta na takú vedľajšiu koľaj v b, na ktorú sa vlak zmestí celý; keď taká nie je, na najdlhšiu z nich"""
    vse, naj = POS[b], None
    try:
        for _ in range(5):
            p = cesta(a, b, lim, z, True)
            if not p or (z and (p[0][0] != z[0] or p[0][3] != z[2])):
                break
            kon = p[-1][0]
            q, ok = posun(p)
            if naj is None or ok or chvost(q) > chvost(naj[0]) and not hlavna(kon):
                naj = (q, ok)
            if ok or hlavna(kon):
                break
            POS[b] = [x for x in POS[b] if x[0] != kon]
            if not POS[b]:
                break
    finally:
        POS[b] = vse
    return naj or (None, False)


def starty(a):
    """miesta na vedľajších koľajach, z ktorých vlak vyrazí celý mimo hlavnej koľaje: [(hrana, poloha, smer)]"""
    if a not in STARTY:
        o = []
        for e, q in POS[a]:
            if hlavna(e):
                continue
            for d in (1, -1):
                r, j, m, vid = (q if d > 0 else E[e][1][-1] - q), e, d, {e}  # čo je za čelom vlaku
                while r < VLAK + 5:
                    n = next(((k, -g) for k, g in vedlajsie(j, -m) if k not in vid), None)
                    if not n:
                        break
                    j, m = n
                    vid.add(j)
                    r += E[j][1][-1]
                pred = E[e][1][-1] - q if d > 0 else q
                x = max(0, min(VLAK + 5 - r, pred - 12))
                if r + x >= VLAK - 5:
                    o.append((e, round(q + d * x, 1), d))
        STARTY[a] = o[:6]
    return STARTY[a]


STARTY = {}


def noha(a, b, z):
    """koľajový sled z a (z miesta z) na vedľajšiu koľaj v b: (poradie sledu, koniec, dĺžka, vedľajšia, zmestí sa) alebo None"""
    k = (a, b, z)
    if k not in MEM:
        dl = math.hypot((ST[a][1] - ST[b][1]) / 1e7 * KX, (ST[a][2] - ST[b][2]) / 1e7 * KY)
        lim, ok = max(4000, dl * 1.7), False
        if z:
            p, ok = najdi(a, b, lim, z)
        else:
            C = [q for q in (najdi(a, b, lim, y) for y in starty(a)) if q[0]]
            p, ok = min(C, key=lambda q: (not q[1], sum(abs(x[2] - x[1]) for x in q[0]))) if C else najdi(a, b, lim, None)
        if not p:
            MEM[k] = None
        else:
            f = lambda i, q: round(q / max(1e-9, E[i][1][-1]) * 1e4)
            u = [f(p[0][0], p[0][1]), f(p[-1][0], p[-1][2])]
            for i, _, _, d in p:
                u += [i * 2 + (d < 0), round(E[i][1][-1])]
            t = json.dumps(u)
            if t not in UI:
                UI[t] = len(U)
                U.append(u)
            g = '%d-%d' % (a, b)
            if g not in G:
                G[g] = delta(dp([x for q in p for x in usek(*q[:3])], 90))
            MEM[k] = (UI[t], (p[-1][0], p[-1][2], p[-1][3]), sum(abs(q[2] - q[1]) for q in p), not hlavna(p[-1][0]), ok)
    return MEM[k]


# 1. trasy a ich možné úseky
NAKL = ['uhlie', 'štrk', 'kontajnery', 'palivo', 'drevo', 'nové autá', 'zmiešaný tovar']
kl, vh = list(HUB), list(HUB.values())
TRASY = []
pokus = 0
while len(TRASY) < CHCEM * 1.6 and pokus < CHCEM * 8:
    pokus += 1
    sl = len(TRASY) % 14 == 13
    a, b = RND.choices(kl, vh, k=2)
    if a == b:
        continue
    t = trasa(a, b)
    if not t or not (20e3 if sl else 45e3) <= t[-1][1] <= (75e3 if sl else 420e3):
        continue
    B, x = [t[0]], t[0][1]
    for s, d in t[1:-1]:
        if s in VEDL and d - x >= 7000 and t[-1][1] - d > 5000:
            B.append((s, d))
            x = d
    B.append(t[-1])
    TRASY.append(('Sl' if sl else 'Pn', [s for s, _ in B]))
for _, B in TRASY:
    Q, vid = [(0, None)], set()
    while Q:
        i, z = Q.pop()
        if (i, z) in vid:
            continue
        vid.add((i, z))
        for j in range(i + 1, min(len(B), i + 5)):
            m = noha(B[i], B[j], z)
            if m and (m[3] or j == len(B) - 1):
                Q.append((j, m[1]))
print('trasy', len(TRASY), 'pokusov', pokus, 'sledov', len(U), 'nových', len(U) - nu)
exec(KUS)
TR['r'] = RR

# 2. obsadenie koľají osobnými vlakmi (všetky kalendáre naraz, aj včerajšie a zajtrajšie)
RES, KOL = collections.defaultdict(list), collections.defaultdict(list)


def obsad(u, a, b):
    for q in range(0, len(RR[u]), 3):
        D = b - a
        for p in (-2880, 0, 2880):
            bisect.insort(RES[RR[u][q] >> 1], (a + D * RR[u][q + 1] / 1000 + p, a + D * RR[u][q + 2] / 1000 + p, RR[u][q] & 1))


POD = {}


def pod(u):
    """hrany pod stojacim vlakom na konci sledu"""
    if u not in POD:
        k = U[u]
        x, o = 0, []
        for q in range(len(k) - 2, 1, -2):
            e, d = k[q] >> 1, k[q] & 1
            f = k[1] / 1e4 * E[e][1][-1]
            o.append(e)
            x += (E[e][1][-1] - f if d else f) if q == len(k) - 2 else k[q + 1]
            if x > VLAK:
                break
        POD[u] = o
    return POD[u]


def stoj(u, a, b):
    for e in pod(u):
        for p in (-2880, 0, 2880):
            KOL[e].append((a + p, b + p))


for T, L in zip(GR['tr'], TR['t']):
    s = T[5]
    for i, u in enumerate(L):
        obsad(u, s[3 * i + 2], s[3 * i + 4])
        if 3 * i + 5 < len(s) and s[3 * i + 5] - s[3 * i + 4] >= 8:
            stoj(u, s[3 * i + 4], s[3 * i + 5])


def volno(u, t, D, max_):
    """najskorší odchod od t (polminúty), keď sú úseky voľné; None, keď do max_ nie je"""
    R, t0 = RR[u], t
    for _ in range(400):
        zm = False
        for q in range(0, len(R), 3):
            a, b, sm = t + D * R[q + 1] / 1000, t + D * R[q + 2] / 1000, R[q] & 1
            L = RES.get(R[q] >> 1)
            if not L:
                continue
            for k in range(bisect.bisect_left(L, (a - 130,)), len(L)):
                x, y, s = L[k]
                if x > b + 6:
                    break
                po = 0
                if s == sm:
                    if abs(a - x) < 5 or (a - x) * (b - y) < 0 or abs(b - y) < 5:
                        po = max(x + 5 - a, y + 5 - b)
                elif a < y + 3 and b > x - 3:
                    po = y + 3 - a
                if po > 0:
                    t += po
                    zm = True
                    break
            if zm:
                break
        if t - t0 > max_:
            return None
        if not zm:
            return math.ceil(t)
    return None


def kolaj(u, a, b):
    return all(b + 6 < x or a - 6 > y for e in pod(u) for x, y in KOL.get(e, ()))


# 3. rozvrh
nove, TT, dlz, hot = [], [], collections.Counter(), set()
for kolo in range(14):
  for typ, B in TRASY:
    if len(nove) >= CHCEM:
        break
    if (typ, tuple(B)) in hot and kolo < 7:
        continue
    rych = (46 if typ == 'Sl' else RND.choice([56, 62, 68])) / 3.6 * 30  # metre za polminútu
    t = RND.randrange(900, 2050) if typ == 'Sl' else RND.randrange(0, 2880)
    s, L, i, z, ok, kr = [B[0], t, t], [], 0, None, True, []
    while i < len(B) - 1:
        t1 = s[-2] + (0 if i == 0 else 4)
        if i and RND.random() < (0.5 if typ == 'Sl' else 0.16):
            t1 += RND.randrange(20, 60)  # čakanie, posun, výmena rušňovodiča
        naj = None
        for j in range(i + 1, min(len(B), i + 5)):
            m = noha(B[i], B[j], z)
            if not m or not (m[3] or j == len(B) - 1):
                continue
            for f in (1, 0.85, 1.25):
                D = max(4, round(m[2] / rych * f) + 2)
                od = volno(m[0], t1, D, 260)
                if od is None or not kolaj(m[0], od + D, od + D + 10) or kr and not kolaj(kr[-1][0], kr[-1][2], od):
                    continue
                c = od + D + (len(B) - j) * 14 + (0 if m[4] else 260 if j < len(B) - 1 else 40)  # radšej stanica, kde sa vlak zmestí na odstavnú koľaj celý
                if naj is None or c < naj[0]:
                    naj = (c, j, m, od, D)
        if naj is None:
            ok = False
            break
        _, j, m, od, D = naj
        s[-1] = od
        s += [B[j], od + D, od + D]
        L.append(m[0])
        kr.append((m[0], od, od + D))
        i, z = j, m[1]
    if not ok and len(L) >= 3 and kolo > 3 and s[-2] - s[2] > 120:  # cesta ďalej nie je voľná: vlak končí skôr
        ok = True
    if not ok or s[1] > 2880 and s[2] > 2900 or s[-2] - s[2] > 2600:
        continue
    s[1] = s[2]
    if s[2] >= 2880:
        for q in range(1, len(s), 3):
            s[q] -= 2880
            s[q + 1] -= 2880
    for q, u in enumerate(L):
        obsad(u, s[3 * q + 2], s[3 * q + 4])
        stoj(u, s[3 * q + 4], s[3 * q + 5] if 3 * q + 5 < len(s) - 1 else s[3 * q + 4] + 6)
    hot.add((typ, tuple(B)))
    n = len(nove)
    nove.append(['%s %d' % (typ, (90000 if typ == 'Sl' else 41000 + (n * 37) % 9000) + n), 'údržba trate' if typ == 'Sl' else NAKL[RND.randrange(len(NAKL))], 0, ST[s[0]][0], ST[s[-3]][0], s])
    TT.append(L)
    dlz[len(L)] += 1
assert GR['cal'][0].strip('f') == ''
GR['tr'] += nove
TR['t'] += TT
# nepoužité nové sledy von
pou = sorted({u for t in TR['t'] for u in t})
mp = {u: i for i, u in enumerate(pou)}
TR['u'], TR['r'], TR['t'] = [U[u] for u in pou], [RR[u] for u in pou], [[mp[u] for u in t] for t in TR['t']]
pouz = {'%d-%d' % (T[5][i], T[5][i + 3]) for T in GR['tr'] for i in range(0, len(T[5]) - 3, 3)}
GR['g'] = {k: v for k, v in GR['g'].items() if k in pouz}
for f, d in (('grafikon.json', GR), ('trate.json', TR)):
    json.dump(d, open(os.path.join(A, f), 'w'), ensure_ascii=False, separators=(',', ':'))
    print(f, os.path.getsize(os.path.join(A, f)) // 1024, 'kB')
for h in (3, 9, 15, 21):
    x = h * 120
    print(h, 'h: nákladných a servisných', sum(any(T[5][2] - 8 <= x + p <= T[5][-2] for p in (0, 2880)) for T in nove), 'z toho stojí', sum(any(T[5][q + 1] <= x + p < T[5][q + 2] for p in (0, 2880) for q in range(3, len(T[5]) - 3, 3)) for T in nove), 'osobných (všetky kalendáre)', sum(any(T[5][2] <= x + p <= T[5][-2] for p in (0, 2880)) for T in GR['tr'][:n0]))
print('vlakov', len(nove), 'úsekov', sorted(dlz.items()))
