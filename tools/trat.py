#!/usr/bin/env python3
"""My Trains: z údajov OpenStreetMap (súbory .osm) urobí železničnú sieť SR pre hru: priečinok assets/siet.

Použitie:  python3 -I tools/trat.py <priečinok s .osm> assets/siet   (treba numpy, scipy, Pillow a internet: výšky z Mapterhorn)
Potom:  perony.py, opravy.py a krizenia.py (výška mostov nad inou traťou)
Stiahnutie údajov:  sh tools/stiahni-osm.sh <priečinok>   (Overpass server Freemap Slovakia)

Výstup: index.json (stanice a zoznam štvorcov) a jeden súbor na štvorec 8 km (koľaje, výhybky, výšky, nástupištia, návestidlá, priecestia).
Súradnice v súboroch sú zemepisné v 1e-7 stupňa (rozdiely), výšky v cm, poloha na hrane v stotisícinách jej dĺžky.
Údaje © prispievatelia OpenStreetMap, licencia ODbL; výšky © Mapterhorn.
"""
import collections, glob, json, math, os, sys
import xml.etree.ElementTree as ET

SRC, OUT = sys.argv[1], sys.argv[2]
LAT0, LON0 = 49.099743, 19.4165905  # stanica Liptovská Teplá
KY = 111132.95 - 559.85 * math.cos(2 * math.radians(LAT0))
KX = 111412.88 * math.cos(math.radians(LAT0)) - 93.5 * math.cos(3 * math.radians(LAT0))

N, W = {}, {}
for f in sorted(glob.glob(os.path.join(SRC, '*.osm'))):
    for e in ET.parse(f).getroot():
        t = {x.get('k'): x.get('v') for x in e.findall('tag')}
        if os.path.basename(f).startswith('z_st') and t.get('railway') in ('station', 'halt'):  # zoznam staníc v SR
            t['sk'] = '1'
            if e.tag == 'way':
                q = [N[x.get('ref')] for x in e.findall('nd') if x.get('ref') in N]; N['w' + e.get('id')] = (sum(p[0] for p in q) / len(q), sum(p[1] for p in q) / len(q), t)
        if e.tag == 'node':
            N[e.get('id')] = ((float(e.get('lon')) - LON0) * KX, -(float(e.get('lat')) - LAT0) * KY, t)
        elif e.tag == 'way':
            W[e.get('id')] = ([x.get('ref') for x in e.findall('nd')], t)
P = lambda i: N[i][:2]
dist = lambda a, b: math.hypot(a[0] - b[0], a[1] - b[1])

# --- koľaje: úseky medzi susednými bodmi, potom spojiť do hrán medzi uzlami (výhybky, konce)
seg = {}
adj = collections.defaultdict(set)
for wid, (nd, t) in W.items():
    if t.get('railway') != 'rail' or t.get('usage') == 'tourism' or t.get('gauge', '1435').split(';')[0] not in ('1435', '1520'):
        continue
    main = 0 if t.get('service') else {'main': 2, 'branch': 1}.get(t.get('usage'), 0)
    try:
        v = int(t.get('maxspeed', ''))
    except ValueError:
        v = 100 if main else 60 if t.get('usage') == 'branch' else 40
    nd = [n for n in nd if n in N]
    for a, b in zip(nd, nd[1:]):
        if a == b:
            continue
        seg[(a, b)] = dict(v=v, m=main, el=t.get('electrified') == 'contact_line', br=1 if t.get('bridge') not in (None, 'no') else 0, tu=1 if t.get('tunnel') not in (None, 'no', 'building_passage') else 0, fwd=True)
        seg[(b, a)] = dict(seg[(a, b)], fwd=False)
        adj[a].add(b); adj[b].add(a)

forced = set()
is_node = lambda n: len(adj[n]) != 2 or n in forced
edges, used = [], set()
def trace(a, b):
    path = [a, b]; used.add((a, b)); used.add((b, a)); run = dist(P(a), P(b))
    while not is_node(path[-1]):
        if run > 2600:  # dlhé úseky rozdeliť, aby sa dali načítavať po kúskoch
            forced.add(path[-1]); again.append(path[-1]); break
        nx = [x for x in adj[path[-1]] if x != path[-2]][0]
        if (path[-1], nx) in used:
            break
        used.add((path[-1], nx)); used.add((nx, path[-1])); run += dist(P(path[-1]), P(nx)); path.append(nx)
    return path
again = []
for n in list(adj):
    if len(adj[n]) != 2:
        for b in list(adj[n]):
            if (n, b) not in used:
                edges.append(trace(n, b))
        while again:
            m = again.pop()
            for b in list(adj[m]):
                if (m, b) not in used:
                    edges.append(trace(m, b))

# len súvislé časti, na ktorých je stanica
STN = [(x, z, t) for x, z, t in N.values() if t.get('railway') in ('station', 'halt') and t.get('name') and t.get('sk')]
comp, nc = {}, 0
for n0 in adj:
    if n0 in comp:
        continue
    nc += 1; comp[n0] = nc; todo = [n0]
    while todo:
        for m in adj[todo.pop()]:
            if m not in comp:
                comp[m] = nc; todo.append(m)
box = collections.defaultdict(set)
for n in comp:
    x, z = P(n); box[(int(x // 150), int(z // 150))].add(comp[n])
good = set()
for x, z, t in STN:
    for u in (-1, 0, 1):
        for w in (-1, 0, 1):
            good |= box.get((int(x // 150) + u, int(z // 150) + w), set())
edges = [e for e in edges if comp[e[0]] in good]
# za hranicou stačí 15 km od najbližšej stanice SR
near_st = {(int(x // 5000) + u, int(z // 5000) + w) for x, z, t in STN for u in range(-3, 4) for w in range(-3, 4)}
edges = [e for e in edges if any((int(P(n)[0] // 5000), int(P(n)[1] // 5000)) in near_st for n in (e[0], e[-1]))]

def along(path, d):
    """bod vo vzdialenosti d od začiatku lomenej čiary"""
    for a, b in zip(path, path[1:]):
        l = dist(a, b)
        if d <= l:
            k = d / l if l else 0
            return (a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k)
        d -= l
    return path[-1]
def length(p):
    return sum(dist(a, b) for a, b in zip(p, p[1:]))
def norm(x, z):
    l = math.hypot(x, z) or 1
    return (x / l, z / l)

ends = collections.defaultdict(list)  # uzol -> [(hrana, koniec 0/1, smer von)]
xy = [[P(n) for n in e] for e in edges]
for i, e in enumerate(edges):
    for k, path in ((0, xy[i]), (1, xy[i][::-1])):
        q = along(path, min(14, length(path)))
        ends[e[0] if k == 0 else e[-1]].append((i, k, norm(q[0] - path[0][0], q[1] - path[0][1])))

def dot(a, b):
    return a[0] * b[0] + a[1] * b[1]
tang, links = {}, collections.defaultdict(list)
for n, el in ends.items():
    pairs = sorted((dot(a[2], b[2]), x, y) for x, a in enumerate(el) for y, b in enumerate(el) if x < y)
    for c, x, y in pairs:
        if c < -0.88:  # dá sa prejsť (odklon do 28°)
            A, B = el[x], el[y]
            links[(A[0], A[1])].append((c, B)); links[(B[0], B[1])].append((c, A))
    if len(el) == 1:
        tang[(el[0][0], el[0][1])] = el[0][2]
        continue
    for a in el:
        if len(el) == 3 and pairs[0][0] < -0.88:  # výhybka: os hlavného smeru pre všetky tri konce
            p = el[pairs[0][1]][2]; q = el[pairs[0][2]][2]
            ax = norm(p[0] - q[0], p[1] - q[1])
        else:
            b = min((b for b in el if b is not a), key=lambda b: dot(a[2], b[2]))
            ax = norm(a[2][0] - b[2][0], a[2][1] - b[2][1]) if dot(a[2], b[2]) < -0.88 else a[2]
        if dot(ax, a[2]) < 0:
            ax = (-ax[0], -ax[1])
        tang[(a[0], a[1])] = ax

STEP = 4.0
def smooth(path, t0, t1):
    """prevzorkovanie po 4 m a vyhladenie; konce držia bod aj dotyčnicu"""
    L = length(path); n = max(2, round(L / STEP)); h = L / n
    pts = [along(path, i * h) for i in range(n + 1)]; pts[-1] = path[-1]
    g = 5
    a, b = path[0], path[-1]
    import numpy as np
    full = np.array([(a[0] - t0[0] * h * i, a[1] - t0[1] * h * i) for i in range(g, 0, -1)] + pts + \
           [(b[0] - t1[0] * h * i, b[1] - t1[1] * h * i) for i in range(1, g + 1)])
    for _ in range(26):
        full[g + 1:-g - 1] = (full[g:-g - 2] + full[g + 2:-g]) * .25 + full[g + 1:-g - 1] * .5
    return [tuple(q) for q in full[g:-g].tolist()]
def rdp(p, eps):
    keep = {0, len(p) - 1}; st = [(0, len(p) - 1)]
    while st:
        i, j = st.pop()
        if j - i < 2:
            continue
        a, b = p[i], p[j]; l = dist(a, b) or 1e-9; best, bi = 0, 0
        for k in range(i + 1, j):
            d = abs((b[0] - a[0]) * (p[k][1] - a[1]) - (b[1] - a[1]) * (p[k][0] - a[0])) / l
            if d > best:
                best, bi = d, k
        if best > eps:
            keep.add(bi); st += [(i, bi), (bi, j)]
    return [p[i] for i in sorted(keep)]

cm = lambda v: round(v * 100)
geo, outE, nodeId = [], [], {}
def nid(n):
    return nodeId.setdefault(n, len(nodeId))
signals = []
for i, e in enumerate(edges):
    g = rdp(smooth(xy[i], tang[(i, 0)], tang[(i, 1)]), 0.012)
    geo.append(g)
    L0, Lg = length(xy[i]), length(g)
    runs, s, main, elec, brs, tus = [], 0.0, 0, 0, [], []
    for a, b in zip(e, e[1:]):
        sg = seg[(a, b)]; l = dist(P(a), P(b))
        if not runs or runs[-1][1] != sg['v']:
            runs.append([round(s / L0 * Lg), sg['v']])
        for on, li in ((sg['br'], brs), (sg['tu'], tus)):
            if on:
                p0, p1 = round(s / L0 * Lg, 1), round((s + l) / L0 * Lg, 1)
                if li and abs(li[-1][1] - p0) < 0.2:
                    li[-1][1] = p1
                else:
                    li.append([p0, p1])
        main += l * sg['m']; elec += l * sg['el']; s += l
    s = 0.0
    for k, n in enumerate(e):
        if k:
            s += dist(P(e[k - 1]), P(n))
        t = N[n][2]
        if t.get('railway') == 'signal':
            fwd = seg[(e[k - 1], n)]['fwd'] if k else seg[(n, e[1])]['fwd']
            dr = t.get('railway:signal:direction', 'forward')
            kind = next((c for c, key in (('m', 'main'), ('m', 'combined'), ('d', 'distant'), ('s', 'shunting'))
                         if 'railway:signal:' + key in t), None)
            if not kind:
                continue
            for want in (('forward', 'backward') if dr == 'both' else (dr,)):
                signals.append([i, cm(s / L0 * Lg), 1 if (want == 'forward') == fwd else -1, kind,
                                1 if 'dwarf' in (t.get('railway:signal:%s:height' % {'m': 'main', 'd': 'distant', 's': 'shunting'}[kind], '')) else 0,
                                t.get('ref', '')])
    flat, px, pz = [], 0, 0
    for x, z in g:
        flat += [cm(x) - px, cm(z) - pz]; px, pz = cm(x), cm(z)
    outE.append(dict(a=nid(e[0]), b=nid(e[-1]), p=flat, v=runs, m=int(round(main / L0)), el=int(elec > L0 / 2), **({'br': brs} if brs else {}), **({'tu': tus} if tus else {})))

# prejazdy uzlom: koniec hrany -> možné pokračovania, prvé je predvolené (hlavná koľaj, potom najrovnejšie)
outL = []
for (i, k), l in sorted(links.items()):
    l.sort(key=lambda c: c[0] - (0.02 if outE[c[1][0]]['m'] else 0))
    outL.append([i, k] + [v for c, b in l for v in (b[0], b[1])])

# --- hľadanie najbližšej koľaje
CELL = 60
grid = collections.defaultdict(list)
for i, g in enumerate(geo):
    s = 0
    for a, b in zip(g, g[1:]):
        l = dist(a, b)
        for q in range(int(l // CELL) + 2):
            k = min(1, q * CELL / l) if l else 0
            c = (int((a[0] + (b[0] - a[0]) * k) // CELL), int((a[1] + (b[1] - a[1]) * k) // CELL))
            if (i, a, b, s) not in grid[c]:
                grid[c].append((i, a, b, s))
        s += l
def near(p, r):
    cx, cz, R = int(p[0] // CELL), int(p[1] // CELL), int(r // CELL) + 1
    seen = set()
    for u in range(cx - R, cx + R + 1):
        for w in range(cz - R, cz + R + 1):
            for it in grid.get((u, w), ()):
                if it in seen:
                    continue
                seen.add(it); i, a, b, s = it
                dx, dz = b[0] - a[0], b[1] - a[1]; ll = dx * dx + dz * dz or 1e-9
                k = max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / ll))
                q = (a[0] + dx * k, a[1] + dz * k); d = dist(p, q)
                if d <= r:
                    yield d, i, s + k * math.sqrt(ll), q

# --- stanice
stations = []
seen = {}
for x, z, t in sorted(STN, key=lambda q: q[2]['railway'] == 'halt'):
    if 'Hlavná stanica' in t['name'] and 'Ružomberok' in t['name'] or t.get('station') in ('funicular', 'light_rail', 'subway'):
        continue
    if any(math.hypot(x - q[0], z - q[1]) < 1500 for q in seen.get(t['name'], [])):
        continue
    best = {}
    for d, i, s, q in near((x, z), 130):
        if i not in best or d < best[i][0]:
            best[i] = (d, s, q)
    if not best or min(b[0] for b in best.values()) > 60:
        continue
    seen.setdefault(t['name'], []).append((x, z))
    stations.append(dict(n=t['name'].replace('Výh. ', 'Výhybňa '), x=x, z=z, h=int(t['railway'] == 'halt'), on=[(i, b[1]) for i, b in sorted(best.items())]))
sgrid = collections.defaultdict(list)
for k, q in enumerate(stations):
    sgrid[(int(q['x'] // 2000), int(q['z'] // 2000))].append(k)
def stnear(p):
    c = [k for u in (-1, 0, 1) for w in (-1, 0, 1) for k in sgrid.get((int(p[0] // 2000) + u, int(p[1] // 2000) + w), ())]
    return min(((dist(p, (stations[k]['x'], stations[k]['z'])), k) for k in c), default=(1e9, -1))

# --- nástupištia: pás medzi okrajmi, okraj 1,67 m od osi susednej koľaje
EDGE = 1.67
plats = []
for wid, (nd, t) in W.items():
    if t.get('railway') != 'platform' or len(nd) < 2 or nd[0] == nd[-1]:
        continue
    path = [P(n) for n in nd if n in N]
    if not any(True for _ in near(path[0], 9)) and not any(True for _ in near(path[-1], 9)):
        continue
    L = length(path); n = max(1, round(L / 6)); rows = []
    for i in range(n + 1):
        p = along(path, L * i / n); q0 = along(path, max(0, L * i / n - 3)); q1 = along(path, min(L, L * i / n + 3))
        tx, tz = norm(q1[0] - q0[0], q1[1] - q0[1]); nx, nz = -tz, tx
        l, r = 1.5, 1.5
        off = [(q[0] - p[0]) * nx + (q[1] - p[1]) * nz for d, e, s, q in near(p, 7) if abs((q[0] - p[0]) * tx + (q[1] - p[1]) * tz) < 1]
        pos = [o for o in off if o > 0]; neg = [-o for o in off if o <= 0]
        if pos and neg:
            r, l = min(pos) - EDGE, min(neg) - EDGE
        elif pos:
            r = min(pos) - EDGE; l = max(1.5, 3 - r)
        elif neg:
            l = min(neg) - EDGE; r = max(1.5, 3 - l)
        rows.append((p, nx, nz, l, r))
    rows = [x for x in rows if x[3] + x[4] > 0.9]
    if len(rows) < 2:
        continue
    flat = []
    for p, nx, nz, l, r in rows:
        flat += [cm(p[0] - nx * l), cm(p[1] - nz * l), cm(p[0] + nx * r), cm(p[1] + nz * r)]
    mid = rows[len(rows) // 2][0]
    d, st = stnear(mid)
    if d < 1500:
        plats.append(dict(s=st, p=flat, c=mid))

# --- staničné budovy (obrys)
blds = []
for wid, (nd, t) in W.items():
    if t.get('building') == 'train_station' and len(nd) > 3 and all(n in N for n in nd):
        pts = [P(n) for n in nd[:-1]]
        c = (sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts))
        d, st = stnear(c)
        if d < 400:
            blds.append(dict(c=c, s=st, l=int(float(t.get('building:levels', '2').split(';')[0].replace(',', '.') or 2)), p=[cm(v) for p in pts for v in p]))

# --- výšky: model terénu Mapterhorn (dlaždice z14), vyhladený spoločne pre celú sieť
import concurrent.futures, io, subprocess
import numpy as np
from PIL import Image
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import spsolve
Z, TS = 13, 512
CACHE = os.path.join(SRC, 'dem'); os.makedirs(CACHE, exist_ok=True)
def fetch(k):
    f = os.path.join(CACHE, '%d_%d_%d.webp' % ((Z,) + k))
    if not os.path.exists(f):
        for _ in range(3):
            if subprocess.run(['curl', '-fsS', '-m', '60', '-o', f + '.t', 'https://tiles.mapterhorn.com/%d/%d/%d.webp' % ((Z,) + k)], capture_output=True).returncode == 0:
                os.rename(f + '.t', f); break
def dem_many(pts):
    p = np.array(pts); lat, lon = LAT0 - p[:, 1] / KY, LON0 + p[:, 0] / KX; n = 2 ** Z * TS
    u = (lon + 180) / 360 * n - .5; v = (1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * n - .5
    i, j = np.floor(u).astype(int), np.floor(v).astype(int); fu, fv = u - i, v - j; out = np.zeros(len(p))
    I = np.concatenate([i, i + 1, i, i + 1]); J = np.concatenate([j, j, j + 1, j + 1]); w = np.concatenate([(1 - fu) * (1 - fv), fu * (1 - fv), (1 - fu) * fv, fu * fv]); q = np.tile(np.arange(len(p)), 4)
    key = (I // TS) * 100000 + J // TS; o = np.argsort(key, kind='stable'); ks, st = np.unique(key[o], return_index=True); st = list(st) + [len(o)]
    tl = [(int(k // 100000), int(k % 100000)) for k in ks]; print('výškových dlaždíc', len(tl), flush=True)
    with concurrent.futures.ThreadPoolExecutor(6) as ex:
        list(ex.map(fetch, tl))
    for t, a, b in zip(tl, st, st[1:]):
        f = os.path.join(CACHE, '%d_%d_%d.webp' % ((Z,) + t)); rd = lambda f: (lambda im: im[..., 0] * 256 + im[..., 1] + im[..., 2] / 256 - 32768)(np.asarray(Image.open(f).convert('RGB')).astype(np.float32))
        if os.path.exists(f):
            h = rd(f)
        else:  # za hranicou je podrobnosť len z12
            g = os.path.join(CACHE, 'p%d_%d.webp' % (t[0] // 2, t[1] // 2))
            if not os.path.exists(g):
                subprocess.run(['curl', '-fsS', '-o', g, 'https://tiles.mapterhorn.com/12/%d/%d.webp' % (t[0] // 2, t[1] // 2)], check=True)
            p = rd(g); q0, q1 = t[0] % 2 * 256, t[1] % 2 * 256; h = np.asarray(Image.fromarray(p[q1:q1 + 256, q0:q0 + 256]).resize((512, 512), Image.BILINEAR))
        z = o[a:b]; np.add.at(out, q[z], h[J[z] % TS, I[z] % TS] * w[z])
    return out
HS = 20.0
var, smp = len(nodeId), []   # premenné: uzly, potom vnútorné vzorky hrán
for i, g in enumerate(geo):
    L = length(g); n = max(1, round(L / HS)); ids = [outE[i]['a']] + list(range(var, var + n - 1)) + [outE[i]['b']]; var += n - 1
    smp.append((L, n, ids))
D, Wd = np.zeros(var), np.zeros(var)
rows, cols, vals, m = [], [], [], 0
def eq(ix, co, w):
    global m
    for a, b in zip(ix, co):
        rows.append(m); cols.append(a); vals.append(b * w)
    m += 1
posV = {}
for i, (L, n, ids) in enumerate(smp):
    br = outE[i].get('br', []) + outE[i].get('tu', [])
    for k, v in enumerate(ids):
        s = L * k / n
        if v in posV:
            continue
        p = along(geo[i], s); posV[v] = (p, i, s)
        Wd[v] = 0.0 if any(a - 12 < s < b + 12 for a, b in br) else 1.0
    h = L / n
    for k in range(1, n):
        eq(ids[k - 1:k + 2], (1, -2, 1), 40 * (HS / h) ** 1.5)
VS = sorted(posV); D[VS] = dem_many([posV[v][0] for v in VS]) + 0.25
for (i, k), l in links.items():  # plynulosť cez uzol
    for c, b in l:
        if (i, k) < (b[0], b[1]):
            A, B = smp[i][2], smp[b[0]][2]; eq((A[1] if k == 0 else A[-2], A[0] if k == 0 else A[-1], B[1] if b[1] == 0 else B[-2]), (1, -2, 1), 25)
for v, (p, i, s) in posV.items():  # susedné koľaje majú rovnakú výšku
    for d, j, sj, q in near(p, 7):
        qa, qb = along(geo[j], max(0, sj - 3)), along(geo[j], min(smp[j][0], sj + 3)); ta, tb = along(geo[i], max(0, s - 3)), along(geo[i], min(smp[i][0], s + 3))
        if j != i and d > 0.5 and abs(dot(norm(qb[0] - qa[0], qb[1] - qa[1]), norm(tb[0] - ta[0], tb[1] - ta[1]))) > .985:  # len rovnobežné, nie križujúce sa
            L, n, ids = smp[j]; f = min(n - 1e-6, sj / L * n); k = int(f); eq((v, ids[k], ids[k + 1]), (1, -(1 - (f - k)), -(f - k)), 1.2)
R = coo_matrix((vals, (rows, cols)), shape=(m, var)).tocsr(); RR = R.T @ R
from scipy.sparse import diags
A_, B_, DL = [], [], []
for i, (L, n, ids) in enumerate(smp):
    A_ += ids[:-1]; B_ += ids[1:]; DL += [L / n] * n
A_, B_, DL = np.array(A_), np.array(B_), np.array(DL); LIM = 0.032
H, w, st_, tg = D.copy(), Wd.copy(), np.zeros(len(A_)), np.zeros(len(A_))
for it in range(14):  # odľahlé body (mosty, zárezy v modeli) strácajú váhu, sklon najviac 32 promile
    G_ = coo_matrix((np.concatenate([st_, st_, -st_, -st_]), (np.concatenate([A_, B_, A_, B_]), np.concatenate([A_, B_, B_, A_]))), shape=(var, var)).tocsr()
    rhs = (w + 1e-6) * D; np.add.at(rhs, B_, st_ * tg); np.add.at(rhs, A_, -st_ * tg)
    H = spsolve((RR + G_ + diags(w + 1e-6)).tocsc(), rhs); r = np.abs(H - D); w = Wd / np.maximum(1, r / 0.35) ** 1.5
    dh = H[B_] - H[A_]; ov = np.abs(dh) > LIM * DL * 0.98; st_ = np.where(ov, np.maximum(st_ * 3, 5), st_); tg = np.where(ov, np.sign(dh) * LIM * DL * 0.97, tg)
H0 = 0.0
gr = 0
for i, (L, n, ids) in enumerate(smp):
    hh = [round((H[v] - H0) * 100) for v in ids]; outE[i]['h'] = [hh[0]] + [b - a for a, b in zip(hh, hh[1:])]
    if outE[i]['m']:
        gr = max(gr, max(abs(H[b] - H[a]) / (L / n) for a, b in zip(ids, ids[1:])))
rr = np.abs(H - D)[Wd > 0]; print('výška stanice', H0, 'rozdiel od terénu: medián %.2f, 95 %% %.2f, max %.1f m; najväčší sklon hlavnej trate %.1f ‰; rozsah %.0f až %.0f' % (np.median(rr), np.percentile(rr, 95), rr.max(), gr * 1000, H.min(), H.max()))

# --- priecestia: bod na koľaji a smer cesty
cross, wayAt = [], collections.defaultdict(list)
ROAD = {'primary': 8, 'secondary': 7, 'tertiary': 6.5, 'unclassified': 5.5, 'residential': 5.5, 'service': 4.5, 'track': 3.5, 'living_street': 5}
for wid, (nd, t) in W.items():
    if t.get('highway') in ROAD:
        for k, n in enumerate(nd):
            if N.get(n, (0, 0, {}))[2].get('railway') == 'level_crossing':
                a, b = P(nd[max(0, k - 1)]), P(nd[min(len(nd) - 1, k + 1)]); wayAt[n].append((dist(a, b), a, b, ROAD[t['highway']], t['highway']))
for n, l in wayAt.items():
    if n not in adj or comp.get(n) not in good:
        continue
    _, a, b, wd, hw = max(l); u = norm(b[0] - a[0], b[1] - a[1]); q = min(near(P(n), 3), default=None)
    if q:
        cross.append([q[1], cm(q[2]), round(u[0], 3), round(u[1], 3), wd, int(hw == 'track'), int(N[n][2].get('crossing:barrier', 'no') not in ('no',))])
print('priecestia', len(cross), 'mosty', sum(len(e.get('br', [])) for e in outE))

# --- zápis po štvorcoch 8 km
CS = 8000
ll = lambda x, z: (round((LON0 + x / KX) * 1e7), round((LAT0 - z / KY) * 1e7))
def enc(pts):
    o, a, b = [], 0, 0
    for x, z in pts:
        u, v = ll(x, z); o += [u - a, v - b]; a, b = u, v
    return o
E5 = lambda s, L: max(0, min(100000, round(s / L * 1e5)))
cellof = lambda p: (math.floor(p[0] / CS), math.floor(p[1] / CS))
LG = [length(g) for g in geo]
cells = collections.defaultdict(lambda: dict(e=[], pl=[], b=[], sg=[], x=[]))
order = sorted(range(len(geo)), key=lambda i: cellof(along(geo[i], LG[i] / 2)))
gid = {i: k for k, i in enumerate(order)}
lk = {(r[0], r[1]): r[2:] for r in outL}
onst = collections.defaultdict(list)
for k, st in enumerate(stations):
    for i, s in st['on']:
        onst[i].append([k, E5(s, LG[i])])
for i in order:
    c = cells[cellof(along(geo[i], LG[i] / 2))]; e = outE[i]
    if 'g' not in c:
        c['g'] = gid[i]
    r = dict(p=enc(geo[i]), h=e['h'], v=[[E5(a, LG[i]), v] for a, v in e['v']])
    for k in (0, 1):
        if (i, k) in lk:
            q = lk[(i, k)]; r['ab'[k]] = [gid[q[t]] * 2 + q[t + 1] for t in range(0, len(q), 2)]
    if e['m']:
        r['m'] = e['m']
    if e['el']:
        r['el'] = 1
    if e.get('br'):
        r['br'] = [[E5(a, LG[i]), E5(b, LG[i])] for a, b in e['br']]
    if e.get('tu'):
        r['tu'] = [[E5(a, LG[i]), E5(b, LG[i])] for a, b in e['tu']]
    if i in onst:
        r['st'] = onst[i]
    c['e'].append(r)
unc = lambda f: [(f[k] / 100, f[k + 1] / 100) for k in range(0, len(f), 2)]
for p in plats:
    cells[cellof(p['c'])]['pl'].append(dict(s=p['s'], p=enc(unc(p['p']))))
for b in blds:
    cells[cellof(b['c'])]['b'].append(dict(s=b['s'], l=b['l'], p=enc(unc(b['p']))))
for q in signals:
    i = q[0]; cells[cellof(along(geo[i], LG[i] / 2))]['sg'].append([gid[i], E5(q[1] / 100, LG[i])] + q[2:])
for q in cross:
    i = q[0]; cells[cellof(along(geo[i], LG[i] / 2))]['x'].append([gid[i], E5(q[1] / 100, LG[i])] + q[2:])
os.makedirs(OUT, exist_ok=True)
for f in glob.glob(os.path.join(OUT, '*.json')):
    os.remove(f)
idx, tot = [], 0
for (a, b), c in sorted(cells.items()):
    if not c['e']:
        continue
    nm = '%d_%d' % (a, b); f = os.path.join(OUT, nm + '.json'); u, v = ll((a + .5) * CS, (b + .5) * CS)
    json.dump(c, open(f, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); tot += os.path.getsize(f); idx.append([nm, u, v])
SL = [[q['n'], *ll(q['x'], q['z']), q['h']] for q in stations]
json.dump(dict(src='© prispievatelia OpenStreetMap (ODbL), výšky © Mapterhorn', cs=CS, c=idx, st=SL), open(os.path.join(OUT, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
deg = collections.Counter(len(v) for v in ends.values())
print('hrany', len(outE), 'km koľají', round(sum(LG) / 1000), 'uzly', dict(deg), 'body', sum(len(g) for g in geo), 'návestidlá', len(signals), 'nástupištia', len(plats), 'budovy', len(blds))
print('tunely', sum(len(e.get('tu', [])) for e in outE), 'stanice', len(stations), 'štvorce', len(idx), 'MB', round(tot / 1e6, 1))
bad = [(i, k) for i in range(len(edges)) for k in (0, 1) if (i, k) not in links and len(ends[edges[i][0 if k == 0 else -1]]) > 1]
print('konce v uzle bez pokračovania:', len(bad))
