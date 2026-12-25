#!/usr/bin/env python3
"""My Trains: do hotovej siete assets/siet doplní nástupištia, ktoré sú v mape plochou, údaje o prístreškoch a číslach nástupíšť a značky pri trati.

Použitie:  python3 -I tools/perony.py <priečinok s pl.osm a sg.json> assets/siet assets/grafikon.json   (treba numpy; spúšťa sa po trat.py, dá sa aj opakovane)
pl.osm, sg.json = výstup Overpass vo formáte JSON: nástupištia (out tags geom) a railway=milestone (out).

Do štvorca pribudne:  pl[].z = 1 plocha z mapy, 2 doplnené pri zastávke bez nástupišťa v mape; pl[].n = číslo, pl[].k = 1 prístrešok, 2 strecha;
km = [hrana, metre na začiatku, smer ±1];  zn = [hrana, poloha 1e-5, smer, druh, hodnota]  (v rýchlostník, w predzvesť, k výstražný kolík, z blíži sa zastávka, s sklon v ‰)
Údaje © prispievatelia OpenStreetMap, licencia ODbL.
"""
import collections, glob, json, math, os, sys
SRC, NET, GVD = sys.argv[1:4]
LAT0, LON0 = 49.099743, 19.4165905
KY = 111132.95 - 559.85 * math.cos(2 * math.radians(LAT0)); KX = 111412.88 * math.cos(math.radians(LAT0)) - 93.5 * math.cos(3 * math.radians(LAT0))
X = lambda lon: (lon - LON0) * KX
Z = lambda lat: -(lat - LAT0) * KY
EDGE = 1.67
idx = json.load(open(os.path.join(NET, 'index.json'))); C = {}
for nm, *_ in idx['c']:
    c = C[nm] = json.load(open(os.path.join(NET, nm + '.json'))); c['pl'] = [p for p in c['pl'] if not p.get('z')]; c.pop('km', None); c.pop('zn', None)
def dec(f):
    o, a, b = [], 0, 0
    for k in range(0, len(f), 2):
        a += f[k]; b += f[k + 1]; o.append((X(a / 1e7), Z(b / 1e7)))
    return o
def enc(pts):
    o, a, b = [], 0, 0
    for x, z in pts:
        u, v = round((LON0 + x / KX) * 1e7), round((LAT0 - z / KY) * 1e7); o += [u - a, v - b]; a, b = u, v
    return o
G, S, L, V, H, MA, LK, CE = {}, {}, {}, {}, {}, {}, {}, {}
grid = collections.defaultdict(list); GC = 50
for nm, c in C.items():
    for q, e in enumerate(c['e']):
        i = c['g'] + q; p = dec(e['p']); s = [0]
        for a, b in zip(p, p[1:]):
            s.append(s[-1] + math.dist(a, b))
        G[i], S[i], L[i], CE[i] = p, s, s[-1], nm; V[i] = [(a / 1e5 * s[-1], v) for a, v in e['v']]; MA[i] = e.get('m', 0); LK[i * 2] = e.get('a', []); LK[i * 2 + 1] = e.get('b', [])
        h, t = [], 0
        for v in e['h']:
            t += v; h.append(t / 100)
        H[i] = h
        for k in range(1, len(p)):
            a, b = p[k - 1], p[k]; n = int(math.dist(a, b) // 25) + 1
            for u in {(int((a[0] + (b[0] - a[0]) * t / n) // GC), int((a[1] + (b[1] - a[1]) * t / n) // GC)) for t in range(n + 1)}:
                grid[u].append((i, k))
def near(p, r):
    o = {}
    R = int(r // GC) + 1; u, w = int(p[0] // GC), int(p[1] // GC)
    for a in range(u - R, u + R + 1):
        for b in range(w - R, w + R + 1):
            for i, k in grid.get((a, b), ()):
                A, B = G[i][k - 1], G[i][k]; dx, dz = B[0] - A[0], B[1] - A[1]; ll = dx * dx + dz * dz or 1e-9; t = max(0, min(1, ((p[0] - A[0]) * dx + (p[1] - A[1]) * dz) / ll)); q = (A[0] + dx * t, A[1] + dz * t); d = math.dist(p, q)
                if d <= r and (i not in o or d < o[i][0]):
                    o[i] = (d, i, S[i][k - 1] + math.sqrt(ll) * t, q)
    return sorted(o.values())
def at(i, s):
    P, q = G[i], S[i]; s = max(0, min(L[i], s)); k = 1
    while k < len(q) - 1 and q[k] < s:
        k += 1
    l = q[k] - q[k - 1] or 1e-9; t = (s - q[k - 1]) / l; a, b = P[k - 1], P[k]
    return a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, (b[0] - a[0]) / l, (b[1] - a[1]) / l
def krok(i, s, d, m):
    """posun o m metrov po trati (rovno cez výhybky); vráti (hrana, poloha, smer) alebo None"""
    for _ in range(200):
        z = L[i] - s if d > 0 else s
        if m <= z:
            return i, s + d * m, d
        m -= z; n = LK[i * 2 + (d > 0)]
        if not n:
            return None
        i, k = n[0] // 2, n[0] % 2; d = -1 if k else 1; s = L[i] if k else 0
    return None
CS = idx['cs']; cell = lambda p: '%d_%d' % (math.floor(p[0] / CS), math.floor(p[1] / CS))
st = [(X(q[1] / 1e7), Z(q[2] / 1e7), q[3]) for q in idx['st']]
def stnear(p, r=1500):
    d, k = min((math.dist(p, q[:2]), k) for k, q in enumerate(st)); return k if d < r else -1

# --- nástupištia
OSM = [e for e in json.load(open(os.path.join(SRC, 'pl.osm')))['elements'] if e['type'] == 'way' and len(e['geometry']) > 1]
rows0 = []
for c in C.values():
    for p in c['pl']:
        q = dec(p['p']); m = [((q[k][0] + q[k + 1][0]) / 2, (q[k][1] + q[k + 1][1]) / 2) for k in range(0, len(q), 2)]; rows0.append((p, m)); p.pop('n', None); p.pop('k', None)
def udaje(t, p):
    n = (t.get('local_ref') or t.get('ref') or '').strip()
    if 0 < len(n) <= 7:
        p['n'] = n.replace(';', '/')
    k = 2 if t.get('covered') == 'yes' or t.get('roof') == 'yes' else 1 if t.get('shelter') == 'yes' else 0
    if k:
        p['k'] = k
def vnutri(p, g):
    o = False
    for a, b in zip(g, g[1:] + g[:1]):
        if (a[1] > p[1]) != (b[1] > p[1]) and p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]:
            o = not o
    return o
nove = 0; vyrez = collections.Counter()
def hotovo(rows, t, z, s=None):
    """rows = [(ľavý, pravý okraj)] po 6 m"""
    global nove
    mid = rows[len(rows) // 2]; c = ((mid[0][0] + mid[1][0]) / 2, (mid[0][1] + mid[1][1]) / 2); s = stnear(c) if s is None else s
    if s < 0 or cell(c) not in C:
        return False
    p = dict(s=s, p=enc([q for r in rows for q in r]), z=z); udaje(t, p); C[cell(c)]['pl'].append(p); rows0.append((p, [((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) for a, b in rows])); nove += 1; return True
for e in OSM:
    t = e['tags']; g = [(X(q['lon']), Z(q['lat'])) for q in e['geometry']]
    if t.get('railway') != 'platform' or (t.get('tram') == 'yes' and t.get('train') != 'yes') or t.get('bus') == 'yes':
        continue
    if g[0] != g[-1]:  # čiara: už je v sieti, doplní sa len číslo a prístrešok
        m = g[len(g) // 2] if len(g) > 2 else ((g[0][0] + g[1][0]) / 2, (g[0][1] + g[1][1]) / 2)
        b = min(((min(math.dist(m, q) for q in r), k) for k, (p, r) in enumerate(rows0) if abs(r[0][0] - m[0]) < 700 and abs(r[0][1] - m[1]) < 700), default=(99, 0))
        if b[0] < 4.5:
            udaje(t, rows0[b[1]][0])
        continue
    g = g[:-1]; c = (sum(q[0] for q in g) / len(g), sum(q[1] for q in g) / len(g))
    if any(vnutri(q, g) for p, r in rows0 if abs(r[0][0] - c[0]) < 700 and abs(r[0][1] - c[1]) < 700 for q in r):
        vyrez['už je'] += 1; continue
    # koľaj, popri ktorej plocha leží: najviac bodov obrysu do 6 m
    hl = collections.Counter(); H2 = []
    for a, b in zip(g, g[1:] + g[:1]):
        n = max(1, round(math.dist(a, b) / 6)); H2 += [(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n) for k in range(n)]
    for q in H2:
        for d, i, s, _ in near(q, 6.5):
            hl[i] += 1
    if not hl:
        vyrez['ďaleko od koľaje'] += 1; continue
    i = hl.most_common(1)[0][0]; s0 = min((abs(at(i, L[i] * k / 40)[0] - c[0]) + abs(at(i, L[i] * k / 40)[1] - c[1]), L[i] * k / 40) for k in range(41))[1]
    rows = []
    for k in range(-90, 91):
        q = krok(i, s0, 1 if k >= 0 else -1, abs(k) * 5.0)
        if not q:
            continue
        x, z, tx, tz = at(q[0], q[1]); w = q[2] if k >= 0 else -q[2]; tx, tz = tx * w, tz * w; nx, nz = -tz, tx; o = []
        for a, b in zip(g, g[1:] + g[:1]):  # prienik kolmice s obrysom
            ua, ub = (a[0] - x) * tx + (a[1] - z) * tz, (b[0] - x) * tx + (b[1] - z) * tz
            if (ua > 0) != (ub > 0):
                f = ua / (ua - ub); v = ((a[0] + (b[0] - a[0]) * f - x) * nx + (a[1] + (b[1] - a[1]) * f - z) * nz)
                if abs(v) < 26:
                    o.append(v)
        if len(o) < 2:
            continue
        l, r = min(o), max(o); m = (l + r) / 2; P = (x + nx * m, z + nz * m); ko = [(q2[0] - x) * nx + (q2[1] - z) * nz for d, j, s, q2 in near(P, (r - l) / 2 + 3.2)]
        for v in ko:  # hrana presne 1,67 m od osi koľaje
            if v <= m:
                l = max(l, v + EDGE) if v + EDGE + 1.3 > l else l
            else:
                r = min(r, v - EDGE) if v - EDGE - 1.3 < r else r
        if r - l > 1.1:
            rows.append((k, (x + nx * l, z + nz * l), (x + nx * r, z + nz * r)))
    # súvislý pás
    best = []; cur = []
    for r in rows:
        if cur and r[0] != cur[-1][0] + 1:
            cur = []
        cur.append(r)
        if len(cur) > len(best):
            best = list(cur)
    if len(best) < 4:
        vyrez['krátke'] += 1; continue
    hotovo([(r[1], r[2]) for r in best], t, 1)
print('plochy z mapy', nove, dict(vyrez)); n1 = nove

# --- zastávky, kde podľa poriadku stoja vlaky, ale mapa nástupište nemá
gv = json.load(open(GVD)); stoji = collections.Counter()
for tr in gv['tr']:
    for a in tr[5]:
        if isinstance(a, list):
            stoji[a[0]] += 1
if not stoji:
    for tr in gv['tr']:
        for a in tr[5][::3]:
            stoji[a] += 1
ma = {p['s'] for p, _ in rows0}; bez = []
kriz = [(at(x[0], x[1] / 1e5 * L[x[0]])[:2]) for c in C.values() for x in c['x']]
for k in sorted(stoji):
    if k in ma:
        continue
    sx, sz, hal = st[k]; ko = [q for q in near((sx, sz), 60) if MA[q[1]]] or near((sx, sz), 60)
    if not ko:
        bez.append(idx['st'][k][0]); continue
    pol = 55 if hal else 80; ok = 0
    x, z, tx, tz = at(ko[0][1], ko[0][2]); par = sorted(((q[3][0] - x) * -tz + (q[3][1] - z) * tx, q) for q in ko)
    strany = [(par[0][1], -1), (par[-1][1], 1)] if len(par) > 1 and not (hal and len(par) == 1) else [(ko[0], 1), (ko[0], -1)]
    for q, sd in strany:
        if len(par) == 1 and ok:
            break
        fx, fz = at(q[1], q[2])[2:]; sm = 1 if fx * tx + fz * tz >= 0 else -1; rows = []
        for m in range(-pol, pol + 1, 6):
            r = krok(q[1], q[2], sm if m >= 0 else -sm, abs(m))
            if not r:
                continue
            a, b, ux, uz = at(r[0], r[1]); w = r[2] if m >= 0 else -r[2]; nx, nz = -uz * w * sd, ux * w * sd; P = (a + nx * 3.2, b + nz * 3.2)
            volne = all(d > 2.9 or j == r[0] for d, j, s, _ in near(P, 3)) and all(math.dist(P, y) > 7 for y in kriz if abs(y[0] - P[0]) < 9 and abs(y[1] - P[1]) < 9)
            A, B = (a + nx * EDGE, b + nz * EDGE), (a + nx * (EDGE + 2.7), b + nz * (EDGE + 2.7)); rows.append((m, volne, (A, B) if sd > 0 else (B, A)))
        best, cur = [], []
        for r in rows:
            cur = cur + [r[2]] if r[1] else []
            best = cur if len(cur) > len(best) else best
        if len(best) >= 6:
            ok += hotovo(best, {'shelter': 'yes'} if hal else {}, 2, k)
    if not ok:
        bez.append(idx['st'][k][0])
print('doplnené pri zastávkach', nove - n1, 'ostalo bez', len(bez), bez[:20])

# --- kilometrovníky: medzi bodmi z mapy sa kilometre dopočítajú po trati
mil = []
for e in json.load(open(os.path.join(SRC, 'sg.json')))['elements']:
    if e['tags'].get('railway') != 'milestone':
        continue
    try:
        km = float((e['tags'].get('railway:position:exact') or e['tags'].get('railway:position', '')).split(';')[0].replace(',', '.').replace('mi:', ''))
    except ValueError:
        continue
    q = near((X(e['lon']), Z(e['lat'])), 7)
    q = [r for r in q if MA[r[1]]] or q
    if q and 0 <= km < 500:
        mil.append((q[0][1], q[0][2], km * 1000))
naH = collections.defaultdict(list)
for i, s, km in mil:
    naH[i].append((s, km))
KM = {}
def chod(i, s, d, lim):
    """hrany po trati: (hrana, prejdené metre na jej začiatku v smere jazdy, vstup, smer)"""
    m = -(s if d > 0 else L[i] - s)
    while m < lim:
        yield i, m, d
        m += L[i]; n = LK[i * 2 + (d > 0)]
        if not n:
            return
        j, k = n[0] // 2, n[0] % 2; i, d = j, (-1 if k else 1)
smery = 0
for i, s, km in mil:
    for d in (1, -1):
        zn = 0
        for j, m, w in chod(i, s, d, 4200):  # susedný kilometrovník určí, či kilometre rastú
            for s2, k2 in naH.get(j, ()):
                u = m + (s2 if w > 0 else L[j] - s2)
                if u > 60 and abs(abs(k2 - km) - u) < 60 + u * 0.03:
                    zn = 1 if k2 > km else -1; break
            if zn:
                break
        if not zn:
            continue
        smery += 1
        for q in (d, -d):
            for j, m, w in chod(i, s, q, 15000):
                r = zn * (1 if q == d else -1); v = km + r * m if w > 0 else km + r * (m + L[j]); u = abs(m)  # km na začiatku hrany
                sg = r * w
                if j not in KM or u < KM[j][2]:
                    KM[j] = (v, sg, u)
        break
for i, (v, sg, u) in KM.items():
    C[CE[i]].setdefault('km', []).append([i, round(v), sg])
print('kilometrovníky z mapy', len(mil), 'hrany s kilometrami', len(KM), 'km trate', round(sum(L[i] for i in KM) / 1000))

# --- značky
ZN = collections.defaultdict(list); poc = collections.Counter()
def daj(i, s, d, k, v=0):
    ZN[i].append([i, round(max(0, min(1, s / L[i])) * 1e5), d, k, v]); poc[k] += 1
def rych(i, s):
    v = V[i][0][1]
    for a, q in V[i]:
        if a <= s + 0.01:
            v = q
    return v
for i in G:
    if not MA[i]:
        continue
    for d in (1, -1):
        zm = [(a, rych(i, a - 1) if d > 0 else rych(i, a + 1), rych(i, a + 1) if d > 0 else rych(i, a - 1)) for a, _ in V[i] if 1 < a < L[i] - 1]
        n = LK[i * 2 + (d > 0)]
        if n and MA[n[0] // 2]:
            j, k = n[0] // 2, n[0] % 2; zm.append((L[i] if d > 0 else 0, rych(i, L[i] if d > 0 else 0), rych(j, L[j] if k else 0)))
        for a, v0, v1 in zm:
            if v0 != v1 and v1:
                daj(i, a, d, 'v', v1)
                if v1 < v0:
                    q = krok(i, a, -d, 700 if v0 <= 100 else 1000)
                    if q and MA[q[0]] and rych(q[0], q[1]) > v1:
                        daj(q[0], q[1], -q[2], 'w', v1)
for c in C.values():
    for x in c['x']:
        if x[6] or not MA[x[0]]:
            continue
        for d in (1, -1):
            v = rych(x[0], x[1] / 1e5 * L[x[0]]); q = krok(x[0], x[1] / 1e5 * L[x[0]], -d, max(150, v * 3.6))
            if q:
                daj(q[0], q[1], -q[2], 'k')
for k in sorted(stoji):
    if not st[k][2]:
        continue
    for d0, i, s, _ in near(st[k][:2], 60):
        if MA[i]:
            for d in (1, -1):
                q = krok(i, s, -d, 700)
                if q and MA[q[0]]:
                    daj(q[0], q[1], -q[2], 'z')
def vys(i, s):
    f = s / L[i] * (len(H[i]) - 1); k = min(len(H[i]) - 2, int(f)); return H[i][k] + (H[i][k + 1] - H[i][k]) * (f - k)
for i in G:
    if not MA[i] or L[i] < 500:
        continue
    pr = None; s = 0; po = -1e9
    while s + 300 <= L[i]:
        g = (vys(i, s + 300) - vys(i, s)) / 0.3
        if pr is None or (abs(g - pr) > 3.5 and s - po > 600):
            if pr is not None:
                daj(i, s, 1, 's', round(g))
            pr = g; po = s
        s += 100
for i, l in ZN.items():
    C[CE[i]].setdefault('zn', []).extend(l)
print('značky', dict(poc))
tot = 0
for nm, c in C.items():
    f = os.path.join(NET, nm + '.json'); json.dump(c, open(f, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); tot += os.path.getsize(f)
print('siet', round(tot / 1e6, 1), 'MB; nástupištia', len(rows0), 'v staniciach', len({p['s'] for p, _ in rows0}))
