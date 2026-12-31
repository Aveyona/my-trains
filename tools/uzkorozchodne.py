#!/usr/bin/env python3
"""My Trains: úzkorozchodné trate v Tatrách (TEŽ a ozubnica) pripojí na koniec siete hry; čísla doterajších hrán ani staníc sa nezmenia.

Použitie:  python3 -I tools/uzkorozchodne.py <priečinok na stiahnuté dlaždice> assets [--chz | --kor] [--zapis]
--chz = Čiernohronská železnica (760 mm, bez troleja) namiesto Tatier: k mape pridá starú trasu z tools/cierny-hron.json (hrany majú hi = 1, zrušený úsek).
--kor = bývalá Korytnička Ružomberok – Korytnica (760 mm): celá os aj koľaje staníc sú z tools/korytnicka.json (robí ju tools/korytnicka.py), štvorce kor_* sú v index.json vždy posledné.
Treba: pip install numpy scipy pillow shapely mapbox-vector-tile
Poloha koľají, ciest a nástupíšť je z vektorových dlaždíc OpenFreeMap (z14, presnosť 0,4 m), výšky z Mapterhorn. Zastávky, rýchlosti a zabezpečené
priecestia sú z tabuliek traťových pomerov ŽSR (TTP 112 D a 112 E). Beh sa dá opakovať: staré súbory tez_*.json sa nahradia.
Hrana má navyše rz = rozchod v mm, sp = splietka s normálnou koľajou (podvaly, lôžko a most sú spoločné), oz = úseky s ozubnicou, u = 4 (trolej 1,5 kV sa zapíše do napatie.json).
Údaje © prispievatelia OpenStreetMap, licencia ODbL; výšky © Mapterhorn.
"""
import collections, concurrent.futures as cf, glob, io, json, math, os, re, subprocess, sys
import numpy as np, mapbox_vector_tile as MVT
from PIL import Image
from scipy.sparse import coo_matrix, diags
from scipy.sparse.linalg import spsolve
from shapely.geometry import LineString, Polygon, Point, shape
from shapely.strtree import STRtree
T, AS = sys.argv[1:3]; ZAP = '--zapis' in sys.argv; CHZ = '--chz' in sys.argv; KOR = '--kor' in sys.argv; PR, RZ = ('kor_', 760) if KOR else ('chz_', 760) if CHZ else ('tez_', 1000); D = AS + '/siet/'; os.makedirs(T, exist_ok=True)
LO0, LA0 = (19.29, 48.99) if KOR else (19.63, 48.76) if CHZ else (20.2, 49.12); r_ = math.radians(LA0); KX = 111412.88 * math.cos(r_) - 93.5 * math.cos(3 * r_); KY = 111132.95 - 559.85 * math.cos(2 * r_)
XZ = lambda lo, la: ((lo - LO0) * KX, -(la - LA0) * KY); LL = lambda p: (LO0 + p[0] / KX, LA0 - p[1] / KY)  # z rastie na juh ako v hre
dist = math.dist; length = lambda p: sum(dist(a, b) for a, b in zip(p, p[1:]))
def nrm(x, y): l = math.hypot(x, y) or 1; return (x / l, y / l)

# ---------------------------------------------------------------- skutočné údaje
SPOLU = {'Poprad-Tatry TEŽ', 'Štrba OŽ'}  # tieto dve stanice už v zozname sú
STANICE = [  # názov v hre, názov v mape, približná poloha, zastávka
    ('Poprad-Tatry TEŽ', 20.2954, 49.06089, 0), ('Veľký Slavkov', 20.27747, 49.09121, 0), ('Nová Lesná', 20.26195, 49.11596, 1), ('Pod Lesom', 20.2452, 49.12596, 0),
    ('Dolný Smokovec', 20.23969, 49.132, 1), ('Starý Smokovec', 20.2225, 49.13907, 0), ('Nový Smokovec', 20.21607, 49.13689, 1), ('Sibír', 20.2106, 49.13477, 1), ('Tatranské Zruby', 20.1993, 49.13007, 1),
    ('Tatranská Polianka', 20.18619, 49.12271, 0), ('Danielov dom', 20.16817, 49.11875, 1), ('Nová Polianka', 20.15075, 49.11835, 1), ('Vyšné Hágy', 20.12321, 49.11882, 0), ('Popradské Pleso', 20.07496, 49.12604, 1), ('Štrbské Pleso', 20.06358, 49.11828, 0),
    ('Pekná Vyhliadka', 20.23295, 49.13927, 1), ('Horný Smokovec', 20.24087, 49.14259, 1), ('Tatranská Lesná', 20.2567, 49.15008, 1), ('Stará Lesná', 20.27106, 49.15496, 1), ('Tatranská Lomnica TEŽ', 20.27916, 49.1647, 0),
    ('Štrba OŽ', 20.06624, 49.084, 0), ('Tatranský Lieskovec', 20.0672, 49.09263, 1)]
D_KM = {'Poprad-Tatry TEŽ': 0, 'Veľký Slavkov': 5.132, 'Nová Lesná': 8.335, 'Pod Lesom': 10.064, 'Dolný Smokovec': 10.805, 'Starý Smokovec': 13.075, 'Nový Smokovec': 13.624, 'Sibír': 14.150, 'Tatranské Zruby': 15.209, 'Tatranská Polianka': 16.824, 'Danielov dom': 18.365, 'Nová Polianka': 19.773, 'Vyšné Hágy': 22.302, 'Popradské Pleso': 27.421, 'Štrbské Pleso': 29.110}
E_KM = {'Starý Smokovec': 0, 'Pekná Vyhliadka': .977, 'Horný Smokovec': 1.642, 'Tatranská Lesná': 3.281, 'Stará Lesná': 4.546, 'Tatranská Lomnica TEŽ': 5.938}
V_D = [(0, 20), (.4, 60), (1.027, 20), (1.165, 60), (4.003, 50), (4.056, 60), (4.696, 50), (4.889, 25), (5.25, 60), (5.514, 50), (5.957, 60), (6.315, 45), (6.456, 60), (7.323, 30), (7.467, 50), (7.963, 30), (8.038, 40), (8.492, 50), (9.725, 40), (9.896, 35), (9.96, 25), (10.15, 30), (10.273, 60), (10.701, 20), (10.991, 25), (11.168, 35), (11.629, 25), (11.803, 20), (12.282, 30), (12.868, 20), (13.77, 40), (14.17, 25), (14.44, 35), (14.528, 45), (15.157, 25), (15.291, 45), (15.402, 60), (15.697, 35), (15.935, 60), (16.388, 35), (16.646, 20), (16.9, 45), (17.05, 50), (17.585, 30), (17.71, 25), (18.04, 60), (18.515, 20), (18.671, 50), (19.102, 60), (20.053, 25), (20.911, 35), (21.194, 25), (21.741, 20), (21.892, 30), (22.144, 20), (22.503, 25), (22.684, 40), (23.042, 20), (23.258, 35), (23.445, 25), (24.063, 35), (24.373, 25), (24.511, 40), (24.776, 35), (24.956, 40), (25.152, 35), (25.274, 25), (25.411, 40), (25.598, 50), (26.079, 35), (26.31, 40), (26.662, 50), (27.274, 35), (27.497, 10), (27.581, 25), (27.682, 40), (28.45, 30), (28.944, 20)]
PZS_D = [2.278, 7.957, 9.773, 12.756, 13.989, 14.264, 15.322, 16.731, 22.206, 23.159, 24.113, 27.573, 27.872]; PZS_E = [5.688, 4.591, 1.692, .325]
V_LOMNICA, V_OZ = 40, 30  # odhad: TTP 112 E rýchlosti po úsekoch neuvádza čitateľne, pre ozubnicu je to rýchlosť jednotky na ozubnici
SKLON, SKLON_OZ = .057, .152; TUH = 4  # tuhosť vyhladenia koľaje
OKNO = (20.045, 20.315, 49.052, 49.172)  # dlaždice: od, do dĺžky, od, do šírky
if CHZ:  # zastávky podľa OpenStreetMap a h900 na rail.sk; Vydrovo horný tábor a Prostredná dolina: stará trasa
    SPOLU = {'Hronec zlievareň'}; OKNO = (19.572, 19.703, 48.692, 48.803); SKLON = .070  # najväčší sklon trate 70 promile, najmenší polomer 60 m
    STANICE = [('Čierny Balog', 19.65711, 48.74623, 0), ('Hronec zlievareň', 19.57909, 48.79887, 0), ('Hronec námestie', 19.58252, 48.79545, 1), ('Svätý Ján', 19.593, 48.78035, 1), ('Šánske', 19.6167, 48.7687, 0), ('Nový Krám', 19.62761, 48.76188, 1),
        ('Dobroč', 19.69605, 48.73354, 0), ('Vydrovo - Koliba', 19.64413, 48.73379, 1), ('Vydrovo - Korytárske', 19.63372, 48.72889, 0), ('Vydrovo - Horný tábor', 19.6255, 48.72318, 0), ('Prostredná dolina', 19.59268, 48.69975, 0)]
    TUH = 14; V_CHZ, V_KOL = 15, 10  # km/h: dnešná prevádzka 15; 10 pre vedľajšie koľaje je odhad
    DOP = json.load(open(os.path.dirname(os.path.abspath(__file__)) + '/cierny-hron.json'))
if KOR:  # sklon a rýchlosť sú odhad, doložená je len najväčšia rýchlosť 30 km/h; miesto zastavenia v koncových staniciach je uprostred obchádzacej koľaje
    SPOLU = set(); OKNO = (19.255, 19.325, 48.885, 49.09); SKLON = .028; V_KOR, V_KOL = 30, 10
    KJ = json.load(open(os.path.dirname(os.path.abspath(__file__)) + '/korytnicka.json')); KOS = [XZ(*q) for q in KJ['os']]; ZAST = {'Biely Potok', 'Trlenská dolina', 'Liptovská Osada obec', 'Patočiny'}
    KL = LineString(KOS); STANICE = []
    for n, q in KJ['st'].items(): s = max(75, min(KL.length - 75, KL.project(Point(XZ(*q))))); STANICE.append((n, *(round(v, 6) for v in LL(KL.interpolate(s).coords[0])), int(n in ZAST)))

# ---------------------------------------------------------------- dlaždice
Z = 14; n_ = 2 ** Z; tx = lambda lo: (lo + 180) / 360 * n_; ty = lambda la: (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * n_
K = [(x, y) for x in range(int(tx(OKNO[0])), int(tx(OKNO[1])) + 1) for y in range(int(ty(OKNO[3])), int(ty(OKNO[2])) + 1)]; URL = None
def stiahni(k):
    f = f'{T}/{k[0]}_{k[1]}.pbf'
    if not os.path.exists(f): subprocess.run(['curl', '-fsS', '--compressed', '--retry', '4', '-o', f, URL.format(z=Z, x=k[0], y=k[1])], check=True)
if any(not os.path.exists(f'{T}/{a}_{b}.pbf') for a, b in K): URL = json.loads(subprocess.check_output(['curl', '-fsS', 'https://tiles.openfreemap.org/planet']))['tiles'][0]
with cf.ThreadPoolExecutor(8) as ex: list(ex.map(stiahni, K))
def orez(c, E=4096):
    """časti čiary vnútri dlaždice; body na okraji sa dorátajú"""
    o = []; cur = []
    for a, b in zip(c, c[1:]):
        t0, t1 = 0.0, 1.0; d = (b[0] - a[0], b[1] - a[1]); ok = True
        for p, q in ((-d[0], a[0]), (d[0], E - a[0]), (-d[1], a[1]), (d[1], E - a[1])):
            if p == 0: ok &= q >= 0
            elif p < 0: t0 = max(t0, q / p)
            else: t1 = min(t1, q / p)
        if not ok or t0 >= t1:
            if len(cur) > 1: o.append(cur)
            cur = []; continue
        P = lambda t: (a[0] + d[0] * t, a[1] + d[1] * t)
        if not cur: cur = [P(t0)]
        cur.append(P(t1))
        if t1 < 1: o.append(cur); cur = []
    if len(cur) > 1: o.append(cur)
    return o
KOL, CES, PLO = [], [], []
for x, y in K:
    d = MVT.decode(open(f'{T}/{x}_{y}.pbf', 'rb').read(), default_options={'y_coord_down': True}).get('transportation', {'features': []}); W = lambda p: XZ(360 * (x + p[0] / 4096) / n_ - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + p[1] / 4096) / n_)))))
    for f in d['features']:
        p, g = f['properties'], f['geometry']; L = {'LineString': lambda: [g['coordinates']], 'MultiLineString': lambda: g['coordinates']}.get(g['type'], lambda: [])()
        if p['class'] == 'rail' and p.get('subclass') == 'narrow_gauge' and not KOR:
            for c in L:
                for q in orez(c): KOL.append(([W(v) for v in q], p.get('service'), p.get('brunnel') == 'bridge', [min(v[0], v[1], 4096 - v[0], 4096 - v[1]) < .01 for v in (q[0], q[-1])], (x, y)))
        elif p.get('subclass') == 'platform' and not KOR:
            if L: PLO += [LineString([W(v) for v in q]).buffer(1.6, cap_style=2) for c in L for q in orez(c)]
            else:
                q = shape(g).buffer(0).intersection(Polygon([(0, 0), (4096, 0), (4096, 4096), (0, 4096)]))
                for h in getattr(q, 'geoms', [q]):
                    if h.geom_type == 'Polygon' and not h.is_empty: PLO.append(Polygon([W(v) for v in h.exterior.coords]))
        elif p['class'] in ('primary', 'secondary', 'tertiary', 'minor', 'service', 'track', 'motorway', 'trunk') and not p.get('brunnel'):
            for c in L:
                for q in orez(c): CES.append(([W(v) for v in q], p['class']))
if CHZ:
    blz = lambda p: min(((dist(q, p), q) for P, *_ in KOL for q in (P[0], P[-1])))[1]  # presný koniec koľaje z mapy
    for k, sl in (('hist', None), ('obch', 'siding'), ('hronec', None), ('zliev', None)):
        P = [next((c for c in [blz(XZ(*q))] if dist(c, XZ(*q)) < 1.5), XZ(*q)) for q in DOP[k]]
        KOL.append((P, sl, False, [False, False], None))
    HIST = LineString([XZ(*q) for q in DOP['hist']]).buffer(6)
if KOR: KOL = [(KOS, None, False, [False, False], None)] + [([XZ(*q) for q in k], 'siding', False, [False, False], None) for k in KJ['kol']]
# ---------------------------------------------------------------- graf: rovnaké body, spojenie na okraji dlaždíc, prichytenie koncov na výhybky
par = {}
def kor(a):
    while par.setdefault(a, a) != a: par[a] = par[par[a]]; a = par[a]
    return a
key = lambda p: (round(p[0], 2), round(p[1], 2)); POS = {}; kraje = []
for P, s, b, kr, dl_ in KOL:
    for p in P: POS.setdefault(key(p), p); kor(key(p))
    kraje += [(key(q), dl_) for q, k in ((P[0], kr[0]), (P[-1], kr[1])) if k]
kraje = list(dict.fromkeys(kraje)); hot = set()
for d, a, b in sorted((dist(a[0], b[0]), a, b) for x, a in enumerate(kraje) for b in kraje[x + 1:] if a[1] != b[1] and dist(a[0], b[0]) < 1.6):  # koniec na okraji patrí práve jednému koncu v susednej dlaždici
    if a in hot or b in hot: continue
    hot |= {a, b}; par[kor(a[0])] = kor(b[0])
seg = {}
for P, s, b, kr, _ in KOL:
    q = [kor(key(p)) for p in P]
    for a, c in zip(q, q[1:]):
        if a != c: seg.setdefault((min(a, c), max(a, c)), (s, b))
adj = collections.defaultdict(set)
for a, b in seg: adj[a].add(b); adj[b].add(a)
def zrus(a, b): seg.pop((min(a, b), max(a, b)), None); adj[a].discard(b); adj[b].discard(a)
def daj(a, b, v): seg[(min(a, b), max(a, b))] = v; adj[a].add(b); adj[b].add(a)
for a in [n for n in adj if len(adj[n]) == 1]:  # konec blízko inej koľaje: výhybka, ktorej spoločný bod dlaždica vynechala
    best = None
    for (c, d), v in seg.items():
        if a in (c, d) or c in adj[a] or d in adj[a]: continue
        u = (d[0] - c[0], d[1] - c[1]); t = max(0, min(1, ((a[0] - c[0]) * u[0] + (a[1] - c[1]) * u[1]) / (u[0] ** 2 + u[1] ** 2))); e = dist(a, (c[0] + u[0] * t, c[1] + u[1] * t))
        if e < 1.2 and (best is None or e < best[0]): best = (e, c, d, v)
    if best: _, c, d, v = best; k = min((c, d), key=lambda q: dist(q, a)); zrus(c, d); daj(c, a, v); daj(a, d, v)
def spoj_blizke():  # veľmi krátke úseky vznikajú na okrajoch dlaždíc
    for (a, b), v in list(seg.items()):
        if (a, b) in seg and dist(a, b) < .8:
            k, z = (a, b) if len(adj[a]) >= len(adj[b]) else (b, a)
            for c in list(adj[z]):
                w = seg[(min(z, c), max(z, c))]; zrus(z, c)
                if c != k: daj(k, c, w)
spoj_blizke()
comp = {}
for n0 in list(adj):
    if n0 in comp or not adj[n0]: continue
    st = [n0]; comp[n0] = n0
    while st:
        for m in adj[st.pop()]:
            if m not in comp: comp[m] = n0; st.append(m)
vel = collections.Counter()
for (a, b) in seg: vel[comp[a]] += dist(a, b)
print('súvislé časti (m):', [(round(v), '%.5f,%.5f' % LL(k)[::-1]) for k, v in vel.most_common()])
for (a, b) in list(seg):
    if vel[comp[a]] < 400: zrus(a, b)
# ---------------------------------------------------------------- hrany medzi uzlami a reťazce cez uzly (hlavný smer), aby výhybka nespravila zlom
DEL = {kor(key(blz(XZ(*DOP['hist'][0]))))} if CHZ else set(); uzol = lambda n: len(adj[n]) != 2 or n in DEL;  # tu sa začína zrušený úsek
H, used = [], set()
for n in list(adj):
    if not uzol(n): continue
    for b in list(adj[n]):
        if (n, b) in used: continue
        p = [n, b]; used |= {(n, b), (b, n)}
        while not uzol(p[-1]): m = next(c for c in adj[p[-1]] if c != p[-2]); used |= {(p[-1], m), (m, p[-1])}; p.append(m)
        H.append(p)
SV = lambda p: [seg[(min(a, b), max(a, b))] for a, b in zip(p, p[1:])]
hl = [sum(dist(a, b) for a, b, v in zip(p, p[1:], SV(p)) if not v[0]) > length(p) / 2 for p in H]
def along(p, d):
    for a, b in zip(p, p[1:]):
        l = dist(a, b)
        if d <= l: k = d / l if l else 0; return (a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k)
        d -= l
    return p[-1]
def von(p, d=14): q = along(p, min(d, length(p))); return nrm(q[0] - p[0][0], q[1] - p[0][1])
kon = collections.defaultdict(list)
for i, p in enumerate(H): kon[p[0]].append((i, 0, von(p))); kon[p[-1]].append((i, 1, von(p[::-1])))
dal = {}
for n, l in kon.items():
    par2 = sorted((a[2][0] * b[2][0] + a[2][1] * b[2][1] - .3 * (hl[a[0]] and hl[b[0]]), a[:2], b[:2]) for x, a in enumerate(l) for b in l[x + 1:]); hot = set()
    for c, a, b in par2:
        if c < -.85 and a not in hot and b not in hot: dal[a] = b; dal[b] = a; hot |= {a, b}
RET, vz = [], set()
for i in sorted(range(len(H)), key=lambda i: (-hl[i], -length(H[i]))):
    if i in vz: continue
    c = collections.deque([(i, 0)]); vz.add(i)  # (hrana, opačne)
    for smer in (1, 0):
        while True:
            j, o = c[-1] if smer else c[0]; q = dal.get((j, (1 - o) if smer else o))
            if not q or q[0] in vz: break
            vz.add(q[0]); (c.append if smer else c.appendleft)((q[0], q[1] if smer else 1 - q[1]))
    RET.append(list(c))
G = [None] * len(H); FIX = {}; h_ = 4.0; najR = []; naO = []
for c in RET:
    P, uz = [], []
    for j, o in c: q = H[j][::-1] if o else H[j]; uz.append(len(P) - 1 if P else 0); P += q[1:] if P else q
    uz.append(len(P) - 1); S = np.r_[0, np.cumsum([dist(a, b) for a, b in zip(P, P[1:])])]; L = S[-1]; n = max(2, round(L / h_)); h = L / n; g = 4  # g duchov na každej strane
    A, B, V, W_ = [], [], [], []; m = 0
    def ob(s, p, w):
        global m
        f = max(-g, min(n + g - 1e-6, s / h)); k = math.floor(f); A.append((m, k + g, w * (1 - f + k))); A.append((m, k + g + 1, w * (f - k))); V.append((p[0] * w, p[1] * w)); m += 1
    for k in range(n + 2 * g - 2): 
        for q, w in ((0, -1), (1, 3), (2, -3), (3, 1)):
            if k + 3 < n + 2 * g + 1: A.append((m, k + q, w * (4 if CHZ and sum(length(H[j]) for j, _ in c if hl[j]) < length([q for j, _ in c for q in H[j]]) / 2 else TUH)))
        V.append((0, 0)); m += 1
    kz = [k for k in (0, len(P) - 1) if P[k] in FIX]
    for k, p in enumerate(P):
        if k in kz or (0 < k < len(P) - 1 and P[k] not in FIX and any(abs(S[k] - S[z]) < min(14, L / 3) for z in kz)): continue
        if P[k] in FIX: p = FIX[P[k]][0]
        ob(S[k], p, 1 if 0 < k < len(P) - 1 else 2)
        if k and S[k] - S[k - 1] > 45:
            a = P[k - 1]; l = S[k] - S[k - 1]
            for t in np.arange(18, l - 18, 8): ob(S[k - 1] + t, (a[0] + (p[0] - a[0]) * t / l, a[1] + (p[1] - a[1]) * t / l), .5)
    for k in kz:  # odbočka: začína v bode a smere hlavnej koľaje
        p, d = FIX[P[k]]; q = along(P if k == 0 else P[::-1], min(14, L)); sg = 1 if d[0] * (q[0] - p[0]) + d[1] * (q[1] - p[1]) > 0 else -1; s = 0 if k == 0 else L; e = -1 if k == 0 else 1
        ob(s, p, 500)
        for t in (1, 2, 3): ob(s + e * t * h, (p[0] - sg * d[0] * t * h, p[1] - sg * d[1] * t * h), 60)
        ob(s - e * h, (p[0] + sg * d[0] * h, p[1] + sg * d[1] * h), 60)
    M = coo_matrix(([a[2] for a in A], ([a[0] for a in A], [a[1] for a in A])), shape=(m, n + 2 * g + 1)).tocsr(); V = np.array(V); R = np.array([spsolve((M.T @ M + diags(np.full(n + 2 * g + 1, 1e-9))).tocsc(), M.T @ V[:, k]) for k in (0, 1)]).T[g:-g]
    RL = LineString(R); od = [RL.distance(Point(q)) for q in P]; naO.append(max((o, '%.5f,%.5f' % LL(q)[::-1]) for o, q in zip(od, P))); dd = np.diff(R, axis=0); u = np.unwrap(np.arctan2(dd[:, 1], dd[:, 0])); kr = np.abs(np.diff(u)) / h
    najR.append((1 / max(kr.max() if len(kr) else 0, 1e-9), L, max(od), hl[c[0][0]], LL(R[int(kr.argmax()) + 1]) if len(kr) else 0))
    bod = lambda s: tuple(R[min(n, math.floor(s / h))] + (R[min(n, math.floor(s / h) + 1)] - R[min(n, math.floor(s / h))]) * (s / h - math.floor(s / h)))
    for (j, o), a, b in zip(c, uz, uz[1:]):
        q = [bod(S[a])] + [tuple(R[k]) for k in range(math.floor(S[a] / h) + 1, math.ceil(S[b] / h)) if S[a] + .6 < k * h < S[b] - .6] + [bod(S[b])]
        for z, kk in ((a, 0), (b, -1)):
            if P[z] in FIX: q[kk] = FIX[P[z]][0]
        G[j] = q[::-1] if o else q
    for a in uz:
        if P[a] not in FIX: k = min(n - 1, max(0, round(S[a] / h))); FIX[P[a]] = (bod(S[a]), nrm(*(R[min(n, k + 1)] - R[max(0, k - 1)])))
najR.sort(); print('najmenšie polomery hlavných koľají:', [(round(r), round(L), round(o, 2), '%.5f,%.5f' % (q[1], q[0])) for r, L, o, z, q in najR if z][:6]); print('  vedľajšie:', [(round(r), round(L), round(o, 2)) for r, L, o, z, q in najR if not z][:12]); print('najväčšie odchýlky od mapy:', [('%.2f' % a, b) for a, b in sorted(naO)[:-7:-1]])
# dlhé hrany rozdeliť, aby sa dali načítavať po kusoch
MOST = [];  # úseky mostov na hrane v metroch
for p, q in zip(H, G):
    f = length(q) / length(p); s = 0; o = []
    for a, b, v in zip(p, p[1:], SV(p)):
        l = dist(a, b) * f
        if v[1]:
            if o and s - o[-1][1] < .5: o[-1][1] = s + l
            else: o.append([s, s + l])
        s += l
    MOST.append(o)
HR = []  # a, b, body, hlavná, mosty
for i, (p, q) in enumerate(zip(H, G)):
    L = length(q); k = max(1, math.ceil(L / 1500)); S = np.r_[0, np.cumsum([dist(a, b) for a, b in zip(q, q[1:])])]; rz = [0] + [int(np.argmin(np.abs(S - L * t / k))) for t in range(1, k)] + [len(q) - 1]
    for t in range(k):
        a, b = rz[t], rz[t + 1]; HR.append(dict(a=p[0] if t == 0 else (i, t), b=p[-1] if t == k - 1 else (i, t + 1), p=q[a:b + 1], m=int(hl[i]), br=[[max(0, u - S[a]), min(S[b], v) - S[a]] for u, v in MOST[i] if u < S[b] and v > S[a]], sl=sum(1 for v in SV(p) if v[0])))
if KOR:
    for e in HR:
        if e['m']: l = LineString(e['p']); a, b = sorted((KL.project(Point(e['p'][0])), KL.project(Point(e['p'][-1])))); e['br'] = [sorted(l.project(KL.interpolate(min(b, max(a, v)))) for v in q) for q in KJ['mosty'] if q[0] < b and q[1] > a]
for e in HR: e['L'] = length(e['p']); e['S'] = np.r_[0, np.cumsum([dist(a, b) for a, b in zip(e['p'], e['p'][1:])])]
kon = collections.defaultdict(list)
for i, e in enumerate(HR): kon[e['a']].append((i, 0, von(e['p']))); kon[e['b']].append((i, 1, von(e['p'][::-1])))
LK = collections.defaultdict(list)
for n, l in kon.items():
    for a in l:
        for b in l:
            c = a[2][0] * b[2][0] + a[2][1] * b[2][1]
            if a is not b and c < -.88: LK[a[:2]].append((c - .02 * HR[b[0]]['m'], b[:2]))
    if len(l) > 1 and any(not LK[a[:2]] for a in l): print('uzol bez pokračovania', '%.5f,%.5f' % LL(HR[l[0][0]]['p'][0 if l[0][1] == 0 else -1])[::-1], [(a[0], round(HR[a[0]]['L'])) for a in l if not LK[a[:2]]])
# ---------------------------------------------------------------- trasy: kilometre
STR = STRtree([LineString(e['p']) for e in HR]); ST = {q[0]: XZ(q[1], q[2]) for q in STANICE}
def naj(p, r=60, hlavna=None):
    b = [(LineString(HR[i]['p']).distance(Point(p)), int(i)) for i in STR.query(Point(p).buffer(r)) if hlavna is None or HR[i]['m'] == hlavna]
    if not b: return None
    d, i = min(b); return (d, i, LineString(HR[i]['p']).project(Point(p)))
import heapq
def cesta(a, b, od=None):
    """hrany medzi stanicami: [(hrana, smer)]; od = hrana a smer, kde skončila predošlá časť"""
    k_ = lambda n: {int(j): (LineString(HR[int(j)]['p']).project(Point(ST[n])), LineString(HR[int(j)]['p']).distance(Point(ST[n]))) for j in STR.query(Point(ST[n]).buffer(60)) if LineString(HR[int(j)]['p']).distance(Point(ST[n])) < 60 and .5 < LineString(HR[int(j)]['p']).project(Point(ST[n])) < HR[int(j)]['L'] - .5}
    A, B = k_(a), k_(b); A = {od[0]: A[od[0]]} if od else A; hot = []; D_ = {}; x = 0; pok = lambda j, d: d * 3 + (0 if HR[j]['m'] else 60)
    for j, (s, d) in A.items():
        for k in ((od[1],) if od else (0, 1)): x += 1; heapq.heappush(hot, (pok(j, d) - (s if k else HR[j]['L'] - s), x, (j, k), None))
    while hot:
        d, _, s, pr = heapq.heappop(hot)
        if s in D_: continue
        D_[s] = pr
        if s[0] in B and (pr or s[0] not in A or (B[s[0]][0] > A[s[0]][0]) == (s[1] == 1)):
            o = [s]
            while D_[o[-1]]: o.append(D_[o[-1]])
            return o[::-1]
        for c, (j, k) in LK[s]: x += 1; heapq.heappush(hot, (d + HR[s[0]]['L'] + (0 if HR[j]['m'] else 60), x, (j, 1 - k), s))
    raise SystemExit('nevedie koľaj ' + a + ' ' + b)
def trasa(kms):
    """poloha na trati v km pre každú hlavnú hranu: hrana -> [(m na hrane, km)] zo staníc"""
    st = sorted(kms, key=kms.get); hr = []
    for a, b in zip(st, st[1:]): c = cesta(a, b, hr[-1] if hr else None); hr += c[1:] if hr else c
    zac = {}; s = 0
    for j, k in hr: zac.setdefault(j, (s, k)); s += HR[j]['L']
    def sm(n): d, j, m = min((LineString(HR[j]['p']).distance(Point(ST[n])), j, LineString(HR[j]['p']).project(Point(ST[n]))) for j in zac); z, k = zac[j]; return z + (m if k else HR[j]['L'] - m)
    q = sorted((sm(n), kms[n]) for n in st); dl = [(round((b[0] - a[0]) / (b[1] - a[1])) if b[1] > a[1] else 0) for a, b in zip(q, q[1:])]; print('metrov koľaje na kilometer TTP medzi stanicami:', dl)
    return zac, s, (lambda km: float(np.interp(km, [k for _, k in q], [m for m, _ in q])) if km <= q[-1][1] else q[-1][0] + (km - q[-1][1]) * 1000)
if '--uzly' in sys.argv:
    for n, l in kon.items(): print('%.5f,%.5f' % LL(HR[l[0][0]]['p'][0 if l[0][1] == 0 else -1])[::-1], [(a[0], a[1], round(HR[a[0]]['L']), 'H' if HR[a[0]]['m'] else '', len(LK[a[:2]])) for a in l])
    sys.exit()
TRD, TRE, TRF = (({}, 0, None), ({}, 0, None), []) if CHZ or KOR else (trasa(D_KM), trasa(E_KM), cesta('Štrba OŽ', 'Štrbské Pleso'))
VR = {}
for (zac, L, f), VV in ((TRD, V_D), (TRE, [(0, V_LOMNICA), (5.75, 20)])):
    if CHZ or KOR: break
    R = [(f(k) if k else -1e9, v) for k, v in VV]
    for j, (z, k) in zac.items():
        a, b = z, z + HR[j]['L']; o = []
        for (s, v), nx in zip(R, R[1:] + [(1e9, 0)]):
            u, w = max(s, a), min(nx[0], b)
            if w - u > 3: o.append((u - z, w - z, v))
        if not k: o = [(HR[j]['L'] - w, HR[j]['L'] - u, v) for u, w, v in o][::-1]
        VR.setdefault(j, [[0 if q == 0 else u, v] for q, (u, w, v) in enumerate(o)])
OZ = {j for j, k in TRF if j not in TRD[0]}
for j in OZ: VR[j] = [[0, V_OZ]]
if CHZ: VR = {j: [[0, V_CHZ if HR[j]['m'] else V_KOL]] for j in range(len(HR))}
# rýchlosti Korytničky a ČHŽ potom ešte prepíše tools/uzke-rychlosti.mjs --zapis (31. 12. 2026, misie boli zdĺhavé)
if KOR:  # podľa polomeru oblúka: 30 v priamej, 20 pod 80 m; na koncoch trate 15
    for j, e in enumerate(HR):
        l = LineString(e['p']); o = []
        for s in np.arange(0, l.length, 20):
            a, b, c = (l.interpolate(min(l.length, max(0, s + d))) for d in (-15, 0, 15)); f = abs((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)) / 2; R = a.distance(b) * b.distance(c) * a.distance(c) / (4 * f) if f > .01 else 1e9; k = KL.project(b)
            v = V_KOL if not e['m'] else 15 if k < 180 or k > KL.length - 200 else V_KOR if R > 110 else 25 if R > 80 else 20
            if not o or o[-1][1] != v: o.append([float(s), v])
        q = o[:1]  # krátke zrýchlenie medzi oblúkmi nemá zmysel
        for i in range(1, len(o)):
            if o[i][1] > q[-1][1] and (o[i + 1][0] if i + 1 < len(o) else l.length) - o[i][0] < 120: continue
            if o[i][1] != q[-1][1]: q.append(o[i])
        VR[j] = q
print('ozubnica km %.2f' % (sum(HR[j]['L'] for j in OZ) / 1000), '| hrán', len(HR), 'km koľají %.1f' % (sum(e['L'] for e in HR) / 1000))
# ---------------------------------------------------------------- výšky
CACHE = T + '/dem'; os.makedirs(CACHE, exist_ok=True); DZ, TS = 14, 512; _d = {}
def dlazd(k):
    f = f'{CACHE}/{DZ}_{k[0]}_{k[1]}.webp'
    if not os.path.exists(f): subprocess.run(['curl', '-fsS', '--retry', '4', '-m', '60', '-o', f, f'https://tiles.mapterhorn.com/{DZ}/{k[0]}/{k[1]}.webp'], check=True)
    if k not in _d: a = np.asarray(Image.open(f).convert('RGB')).astype(np.float32); _d[k] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    return _d[k]
def dem(P):
    P = np.array(P); lo, la = LO0 + P[:, 0] / KX, LA0 - P[:, 1] / KY; n = 2 ** DZ * TS; u = (lo + 180) / 360 * n - .5; v = (1 - np.arcsinh(np.tan(np.radians(la))) / math.pi) / 2 * n - .5; i, j = np.floor(u).astype(int), np.floor(v).astype(int); o = np.zeros(len(P))
    kl = sorted({(int(a) // TS, int(b) // TS) for a, b in zip(np.r_[i, i + 1, i, i + 1], np.r_[j, j, j + 1, j + 1])})
    with cf.ThreadPoolExecutor(6) as ex: list(ex.map(dlazd, kl))
    for a, b, w in ((i, j, (1 - u + i) * (1 - v + j)), (i + 1, j, (u - i) * (1 - v + j)), (i, j + 1, (1 - u + i) * (v - j)), (i + 1, j + 1, (u - i) * (v - j))): o += w * np.array([dlazd((int(p) // TS, int(q) // TS))[int(q) % TS, int(p) % TS] for p, q in zip(a, b)])
    return o
HS = 10.0; idn = {}; var = 0; SM = []
for e in HR:
    for k in 'ab':
        if e[k] not in idn: idn[e[k]] = var; var += 1
for e in HR: n = max(1, round(e['L'] / HS)); ids = [idn[e['a']]] + list(range(var, var + n - 1)) + [idn[e['b']]]; var += n - 1; SM.append((n, ids))
ro, co, va, m, rh = [], [], [], 0, []
def eq(ix_, k_, w, r=0.0):
    global m
    for a, b in zip(ix_, k_): ro.append(m); co.append(a); va.append(b * w)
    rh.append(r * w); m += 1
PV, Wd = {}, np.zeros(var); LIM, A_, B_, DL = [], [], [], []
at = lambda i, s: along(HR[i]['p'], s)
for i, (n, ids) in enumerate(SM):
    h = HR[i]['L'] / n; oz = i in OZ
    for k, v in enumerate(ids):
        if v not in PV: PV[v] = (at(i, h * k), i, h * k); Wd[v] = 0.0 if any(a - 8 < h * k < b + 8 for a, b in HR[i]['br']) else 1.0
    for k in range(1, n): eq(ids[k - 1:k + 2], (1, -2, 1), (12 if oz else 40) * (HS / h) ** 1.5)
    sta = KOR and (not HR[i]['m'] or any(not HR[j]['m'] and LineString(HR[j]['p']).distance(Point(at(i, HR[i]['L'] / 2))) < 6 for j in range(len(HR))) or HR[i]['L'] < 80)  # v stanici najviac 8 promile, aby odstavené vozne neušli
    A_ += ids[:-1]; B_ += ids[1:]; DL += [h] * n; LIM += [.008] * n if sta else [SKLON_OZ if oz else SKLON if HR[i]['m'] else .045 if CHZ else .03] * n
VS = sorted(PV); DM = np.zeros(var); DM[VS] = dem([PV[v][0] for v in VS]) + .2
for (i, k), l in LK.items():
    for c, b in l:
        if (i, k) < b: A, B = SM[i][1], SM[b[0]][1]; eq((A[1] if k == 0 else A[-2], A[0] if k == 0 else A[-1], B[1] if b[1] == 0 else B[-2]), (1, -2, 1), 25)
for v, (p, i, s) in PV.items():  # súbežné koľaje majú rovnakú výšku
    for j in STR.query(Point(p).buffer(6.5)):
        j = int(j)
        if j == i: continue
        l = LineString(HR[j]['p']); d = l.distance(Point(p))
        if not .5 < d < 6.5: continue
        t = l.project(Point(p)); n, ids = SM[j]; f = min(n - 1e-6, t / HR[j]['L'] * n); k = int(f); eq((v, ids[k], ids[k + 1]), (1, -(1 - f + k), -(f - k)), 3)
# most ponad normálnu trať: spodok mosta 1,25 m pod koľajou, trolej pod ním 5,5 m
ix = json.load(open(D + 'index.json')); STD = []; C = {}
for nm, lo, la in ix['c']:
    if nm.startswith(PR): continue
    if nm.startswith('kor_'): raise SystemExit('Korytnička (kor_*) musí ostať posledná: jej štvorce najprv odobrať z index.json a potom ju vyrobiť znova s --kor')
    if KOR and nm[:4] in ('tez_', 'chz_') or KOR and nm.startswith('bana_') or CHZ and nm.startswith('tez_'): C[nm] = json.load(open(D + nm + '.json')); continue
    if nm.startswith('chz_'): raise SystemExit('Tatry sa dajú vyrobiť znova len bez Čiernohronskej železnice, jej hrany sú za nimi')
    C[nm] = json.load(open(D + nm + '.json')); q = XZ(lo / 1e7, la / 1e7)
    if abs(q[0]) > 16000 or abs(q[1]) > 16000: continue
    for e in C[nm]['e']:
        a = b = 0; P = []
        for k in range(0, len(e['p']), 2): a += e['p'][k]; b += e['p'][k + 1]; P.append(XZ(a / 1e7, b / 1e7))
        STD.append((LineString(P), np.cumsum(e['h']) / 100))
ST2 = STRtree([q[0] for q in STD]); kriz = []
for i, e in enumerate(HR):
    l = LineString(e['p'])
    for j in ST2.query(l):
        x = l.intersection(STD[j][0])
        for p in getattr(x, 'geoms', [x]):
            if p.geom_type != 'Point': continue
            s = l.project(p); y = float(np.interp(STD[j][0].project(p, normalized=True), np.linspace(0, 1, len(STD[j][1])), STD[j][1])); n, ids = SM[i]; f = min(n - 1e-6, s / e['L'] * n); k = int(f); eq((ids[k], ids[k + 1]), (1 - f + k, f - k), 8, y + (7.1 if not KOR and any(u - 3 < s < v_ + 3 for u, v_ in e['br']) else 0)); kriz.append((i, s, y, e['br']))
if KOR:  # vedľa dnešnej vlečky a v splietke rovnaká výška
    for v, (p, i, s) in PV.items():
        b = [(STD[int(j)][0].distance(Point(p)), int(j)) for j in ST2.query(Point(p).buffer(7))]
        if b and min(b)[0] < 7: l, y = STD[min(b)[1]]; eq((v,), (1,), 6, float(np.interp(l.project(Point(p), normalized=True), np.linspace(0, 1, len(y)), y)))
print('križovaní s normálnou traťou', len(kriz), 'mimo mosta', [(i, round(s)) for i, s, y, b in kriz if not any(u - 3 < s < v + 3 for u, v in b)])
RQ = coo_matrix((va, (ro, co)), shape=(m, var)).tocsr(); RR = RQ.T @ RQ; RH = RQ.T @ np.array(rh); A_, B_, DL, LIM = map(np.array, (A_, B_, DL, LIM)); w, st_, tg = Wd.copy(), np.zeros(len(A_)), np.zeros(len(A_))
for it in range(18):
    G_ = coo_matrix((np.r_[st_, st_, -st_, -st_], (np.r_[A_, B_, A_, B_], np.r_[A_, B_, B_, A_])), shape=(var, var)).tocsr(); r = (w + 1e-6) * DM + RH; np.add.at(r, B_, st_ * tg); np.add.at(r, A_, -st_ * tg)
    Y = spsolve((RR + G_ + diags(w + 1e-6)).tocsc(), r); w = Wd / np.maximum(1, np.abs(Y - DM) / .5) ** 1.5; dh = Y[B_] - Y[A_]; ov = np.abs(dh) > LIM * DL * .985; st_ = np.where(ov, np.maximum(st_ * 3, 5), st_); tg = np.where(ov, np.sign(dh) * LIM * DL * .98, tg)
o = np.abs(Y - DM)[Wd > 0]; sk = np.abs(Y[B_] - Y[A_]) / DL; ozm = LIM == SKLON_OZ; print('od terénu: medián %.2f, 95 %% %.2f, najviac %.1f m | sklon adhézna %.1f ‰, ozubnica %.1f ‰' % (np.median(o), np.percentile(o, 95), o.max(), sk[~ozm].max() * 1000, sk[ozm].max(initial=0) * 1000))
for v in sorted((v for v in PV if Wd[v]), key=lambda v: -abs(Y[v] - DM[v]))[:6]: print('   ', '%.5f,%.5f' % LL(PV[v][0])[::-1], 'koľaj %.1f terén %.1f' % (Y[v], DM[v]))
vys = lambda n: (lambda q: float(np.interp(q[2] / HR[q[1]]['L'], np.linspace(0, 1, SM[q[1]][0] + 1), Y[SM[q[1]][1]])))(naj(ST[n], 90)); print({n: round(vys(n)) for n in ST})
# ---------------------------------------------------------------- ozubnica: kde je sklon nad 60 promile (na miernych úsekoch pri staniciach adhézne)
OZU = {}
for j, k in TRF:
    if j not in OZ: continue
    n, ids = SM[j]; hh = HR[j]['L'] / n; s = [abs(Y[b] - Y[a]) / hh for a, b in zip(ids, ids[1:])]; OZU[j] = s
seq = [(j, q if k else SM[j][0] - 1 - q) for j, k in TRF if j in OZ for q in range(SM[j][0])]; str_ = [i for i, (j, q) in enumerate(seq) if OZU[j][q] > .06]; ozr = collections.defaultdict(list)
if str_:
    for j, q in seq[str_[0]:str_[-1] + 1]: ozr[j].append(q)
    ozr = {j: [min(q) / SM[j][0], (max(q) + 1) / SM[j][0]] for j, q in ozr.items()}
if str_: print('ozubnica od %.0f m po %.0f m od začiatku' % (str_[0] * HS, str_[-1] * HS))
# ---------------------------------------------------------------- priecestia, nástupištia, stanice
SIR = {'primary': 8, 'secondary': 7, 'tertiary': 6.5, 'minor': 5.5, 'service': 4.5, 'track': 3.5, 'motorway': 8, 'trunk': 8}; pz = []
for (zac, L, f), KM in () if CHZ or KOR else ((TRD, PZS_D), (TRE, PZS_E)):
    for km in KM:
        s = f(km)
        for j, (z, k) in zac.items():
            if z <= s <= z + HR[j]['L']: pz.append(Point(at(j, s - z if k else HR[j]['L'] - s + z))); break
PRI = []
if KOR: CES.sort(key=lambda q: -SIR[q[1]])  # pri dvoch cestách na jednom mieste má prednosť širšia
for P, c in CES:
    l = LineString(P)
    for j in STR.query(l):
        j = int(j); x = l.intersection(LineString(HR[j]['p']))
        for p in getattr(x, 'geoms', [x]):
            if p.geom_type != 'Point': continue
            s = LineString(HR[j]['p']).project(p); t = l.project(p); a, b = l.interpolate(max(0, t - 6)), l.interpolate(min(l.length, t + 6)); u = nrm(b.x - a.x, b.y - a.y); g = at(j, max(0, s - 3)), at(j, min(HR[j]['L'], s + 3)); v = nrm(g[1][0] - g[0][0], g[1][1] - g[0][1])
            if any(a_ - 2 < s < b_ + 2 for a_, b_ in HR[j]['br']) or abs(u[0] * v[1] - u[1] * v[0]) < (.17 if KOR and c in ('primary', 'secondary', 'trunk') else .3) or any(q[0] == j and abs(q[1] - s) < (25 if KOR else 6) for q in PRI): continue
            PRI.append([j, s, u, SIR[c], int(c == 'track'), int(any(q.distance(p) < 45 for q in pz)), p])
if KOR: print('cesty cez koľaj', [(round(KL.project(q[6]) / 1000, 2), q[3]) for q in sorted(PRI, key=lambda q: KL.project(q[6])) if q[3] > 5.6])
print('priecestia', len(PRI), 'so závorami/svetlami', sum(q[5] for q in PRI), 'z', len(pz), '| zabezpečené bez cesty:', ['%.5f,%.5f' % LL((q.x, q.y))[::-1] for q in pz if not any(r[6].distance(q) < 45 for r in PRI)])
OKR = 1.5; NAS = []
spojene = []
for q in PLO:
    spojene.append(q)
from shapely.ops import unary_union
u_ = unary_union([q.buffer(.4) for q in spojene]).buffer(-.4); sn = lambda p: min((dist(p, z), n) for n, z in ST.items())
for q in getattr(u_, 'geoms', [u_]):
    c = q.centroid; bl = [(LineString(HR[j]['p']).distance(c), int(j)) for j in STR.query(q.buffer(4)) if LineString(HR[j]['p']).distance(q) < 3.5]
    if not bl or q.area < 25 or sn((c.x, c.y))[0] > 220: continue
    _, j = max(((LineString(HR[j]['p']).buffer(6).intersection(q).area), j) for _, j in bl); r = []; l = LineString(HR[j]['p']); S = np.arange(0, l.length, 4)
    for s in S:
        p, a, b = l.interpolate(s), at(j, max(0, s - 2)), at(j, min(l.length, s + 2)); t = nrm(b[0] - a[0], b[1] - a[1]); nx, nz = -t[1], t[0]; x = LineString([(p.x - nx * 14, p.y - nz * 14), (p.x + nx * 14, p.y + nz * 14)]).intersection(q)
        if x.is_empty or x.length < .8: r.append(None); continue
        g = max(getattr(x, 'geoms', [x]), key=lambda z: z.length); d = [(v[0] - p.x) * nx + (v[1] - p.y) * nz for v in (g.coords[0], g.coords[-1])]; lo, hi = min(d), max(d); xs = [0.0]
        for k in STR.query(Point(p.x, p.y).buffer(14)):  # okraje podľa všetkých koľají vedľa
            y = LineString([(p.x - nx * 14, p.y - nz * 14), (p.x + nx * 14, p.y + nz * 14)]).intersection(LineString(HR[int(k)]['p']))
            xs += [(v.x - p.x) * nx + (v.y - p.y) * nz for v in getattr(y, 'geoms', [y]) if v.geom_type == 'Point']
        md = (lo + hi) / 2; vl = [v for v in xs if v < md]; vp = [v for v in xs if v > md]
        if vl and lo - max(vl) < 3: lo = max(vl) + OKR
        if vp and min(vp) - hi < 3: hi = min(vp) - OKR
        r.append(((p.x + nx * lo, p.y + nz * lo), (p.x + nx * hi, p.y + nz * hi)) if hi - lo > .9 else None)
    ok = [k for k, v in enumerate(r) if v]
    if len(ok) > 2: k0 = ok[0]; r = [v for v in r[k0:ok[-1] + 1] if v]; NAS.append(dict(s=sn((c.x, c.y))[1], p=r, c=(c.x, c.y)))
if KOR:  # nízke sypané nástupištia pri koľaji: dĺžka 40 m, šírka 2 m a strana sú odhad (za obchádzacou koľajou, kde by inak zavadzala vlečka alebo cesta)
    for n, p in ST.items():
        s0 = KL.project(Point(p)); w = 0
        if n.startswith('Ružomberok'):
            w = 4
            if s0 > 1000: s0 = KL.project(Point(LineString([XZ(*q) for q in KJ['kol'][1]]).interpolate(75)))
        sg = -1 if n in ('Podsuchá', 'Liptovská Osada', 'Jazierce') else 1; r = []
        for d in range(-20, 21, 4): a, b, c = (KL.interpolate(s0 + d + k) for k in (-2, 0, 2)); t = nrm(c.x - a.x, c.y - a.y); r.append(tuple((b.x - t[1] * sg * (w + k), b.y + t[0] * sg * (w + k)) for k in (OKR, OKR + 2)))
        NAS.append(dict(s=n, p=r, c=KL.interpolate(s0).coords[0]))
print('nástupištia', collections.Counter(q['s'] for q in NAS), 'bez nástupišťa', [n for n in ST if not any(q['s'] == n for q in NAS)])
if not ZAP: sys.exit()
# ---------------------------------------------------------------- zápis
for f in glob.glob(D + PR + '*.json'): os.remove(f)
ix['c'] = [c for c in ix['c'] if not c[0].startswith(PR)]; G0 = max(c['g'] + len(c['e']) for c in C.values()); CS = 8000
ix['st'] = [s for s in ix['st'] if KOR or not (len(s) > 4 and s[4] == RZ and s[0] not in SPOLU)]; idx = {}
for n, lo, la, h in STANICE:
    r = [n, round(lo * 1e7), round(la * 1e7), h, RZ]
    if n in SPOLU or KOR and any(s[0] == n for s in ix['st']): k = next(i for i, s in enumerate(ix['st']) if s[0] == n); ix['st'][k] = r
    else: k = len(ix['st']); ix['st'].append(r)
    idx[n] = k
stv = lambda p: (math.floor(p[0] / CS), math.floor(p[1] / CS)); por = sorted(range(len(HR)), key=lambda i: stv(at(i, HR[i]['L'] / 2))); gid = {i: G0 + k for k, i in enumerate(por)}; E5 = lambda s, L: max(0, min(100000, round(s / L * 1e5)))
def enc(P):
    o, a, b = [], 0, 0
    for p in P: u, v = LL(p); u, v = round(u * 1e7), round(v * 1e7); o += [u - a, v - b]; a, b = u, v
    return o
def rdp(p, eps=.012):
    keep = {0, len(p) - 1}; st = [(0, len(p) - 1)]
    while st:
        i, j = st.pop(); a, b = p[i], p[j]; l = dist(a, b) or 1e-9; q = max(((abs((b[0] - a[0]) * (p[k][1] - a[1]) - (b[1] - a[1]) * (p[k][0] - a[0])) / l, k) for k in range(i + 1, j)), default=(0, 0))
        if q[0] > eps: keep.add(q[1]); st += [(i, q[1]), (q[1], j)]
    return [p[i] for i in sorted(keep)]
ON = collections.defaultdict(list)
for n, p in ST.items():
    for j in STR.query(Point(p).buffer(130)):
        l = LineString(HR[int(j)]['p'])
        s, w = l.project(Point(p)), l.distance(Point(p))
        if w > 80 and 5 < s < l.length - 5: continue  # iná trať, ktorá vedie len vedľa zastávky (Pekná Vyhliadka a trať do Popradu)
        if w < 130: ON[int(j)].append([idx[n], E5(s, l.length)])
CC = {}; SPL = {i for i, e in enumerate(HR) if KOR and e['m'] and KL.project(Point(at(i, e['L'] / 2))) < 1500}  # splietka s normálnou koľajou na moste cez Váh
for i in por:
    c = CC.setdefault(stv(at(i, HR[i]['L'] / 2)), dict(e=[], pl=[], b=[], sg=[], x=[], g=gid[i])); e = HR[i]; hh = [round(Y[v] * 100) for v in SM[i][1]]; L = e['L']; r = dict(p=enc(rdp(e['p'])), h=[hh[0]] + [b - a for a, b in zip(hh, hh[1:])], v=[[E5(a, L), v] for a, v in VR.get(i, [[0, 20]])], rz=RZ)
    for k in (0, 1):
        if LK.get((i, k)): r['ab'[k]] = [gid[b[0]] * 2 + b[1] for _, b in sorted(LK[(i, k)])]
    if e['m']: r['m'] = 1
    if KOR:
        r['hi'] = 1; l = LineString(e['p']); q = [s for s in np.arange(0, L, 2) if any(STD[int(j)][0].distance(l.interpolate(s)) < 2.1 for j in ST2.query(l.interpolate(s).buffer(3)))] if i in SPL else []
        if q: r['sp'] = [[E5(q[0], L), E5(q[-1], L)]]; print('splietka na hrane', gid[i], '%.0f až %.0f m' % (q[0], q[-1]))
    elif CHZ:
        if HIST.contains(LineString(e['p'])): r['hi'] = 1
    else: r['el'] = 1
    if e['br']: r['br'] = [[E5(a, L), E5(b, L)] for a, b in e['br']]
    if i in ozr: r['oz'] = [[round(v * 1e5) for v in ozr[i]]]
    if ON.get(i): r['st'] = sorted(ON[i])
    c['e'].append(r)
bl = lambda p: CC.get(stv(p)) or CC[min(CC, key=lambda k: dist(((k[0] + .5) * CS, (k[1] + .5) * CS), p))]
for q in NAS: bl(q['c'])['pl'].append(dict(s=idx[q['s']], p=enc([v for r in q['p'] for v in r])))
for j, s, u, wd, tr, zv, _ in PRI: CC[stv(at(j, HR[j]['L'] / 2))]['x'].append([gid[j], E5(s, HR[j]['L']), round(u[0], 3), round(u[1], 3), wd, tr, zv])
for (a, b), c in CC.items(): nm = f'{PR}{a}_{b}'; json.dump(c, open(D + nm + '.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); lo, la = LL(((a + .5) * CS, (b + .5) * CS)); ix['c'].append([nm, round(lo * 1e7), round(la * 1e7)])
# stanice TEŽ a OŽ boli doteraz priradené normálnym koľajam vedľa: tie patria stanici Poprad-Tatry a Štrba
NA = {} if KOR else {idx['Hronec zlievareň']: next(i for i, s in enumerate(ix['st']) if s[0] == 'Hronec')} if CHZ else {idx['Štrba OŽ']: next(i for i, s in enumerate(ix['st']) if s[0] == 'Štrba'), idx['Poprad-Tatry TEŽ']: next(i for i, s in enumerate(ix['st']) if s[0] == 'Poprad-Tatry')}
for nm, c in C.items():
    zm = 0
    for e in c['e']:
        if any(k in NA for k, _ in e.get('st', [])):
            s = {k: a for k, a in e['st'] if k not in NA}
            for k, a in e['st']:
                if k in NA: s.setdefault(NA[k], a)
            e['st'] = [[k, a] for k, a in s.items()]; zm = 1
    if not KOR and not CHZ:  # nástupištia TEŽ a OŽ sú už medzi NAS, zo starých údajov by ostali dvakrát (v Poprade spodné pod estakádou)
        zv = [q for q in c.get('pl', []) if q['s'] != idx['Poprad-Tatry TEŽ']]; zm = zm or len(zv) != len(c.get('pl', [])); c['pl'] = zv
    for q in c.get('pl', []):
        if q['s'] in NA: q['s'] = NA[q['s']]; zm = 1
    if zm: json.dump(c, open(D + nm + '.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); print('upravený štvorec', nm)
ix['uprava'] = re.sub(r' \+ ' + ('Korytnička' if KOR else 'ČHŽ' if CHZ else 'TEŽ') + '.*', '', ix.get('uprava', '')) + (' + Korytnička 1' if KOR else ' + ČHŽ 1' if CHZ else ' + TEŽ 3'); 
if KOR: ix['kor'] = [min(idx.values()), len(idx)]; assert max(idx.values()) == len(ix['st']) - 1, 'stanice Korytničky musia byť v zozname posledné (src/korytnicka.js)'
json.dump(ix, open(D + 'index.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
g = json.load(open(AS + '/grafikon.json')); zm = 0
for t in g['tr']:
    s = t[5]
    for k in range(0, len(s), 3):
        if s[k] in NA:
            assert NA[s[k]] not in s[max(0, k - 3):k + 4:3], t; s[k] = NA[s[k]]; zm += 1
    for k in (3, 4):
        if t[k] in SPOLU and t[5]: t[k] = t[k].replace(' TEŽ', '').replace(' OŽ', '')
for k in list(g['g']):
    a, b = map(int, k.split('-')); q = '%d-%d' % (NA.get(a, a), NA.get(b, b))
    if q != k: v = g['g'].pop(k); g['g'].setdefault(q, v)
if zm: json.dump(g, open(AS + '/grafikon.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); print('v grafikone prepísaných zastavení', zm)
N = json.load(open(AS + '/napatie.json')); k = sum(N['h'][1::2]); o, x = [], 0
for a, b in zip(N['h'][::2], N['h'][1::2]):
    b = min(b, G0 - x)
    if b > 0: o += [a, b]
    x += b
if x < G0: o += [0, G0 - x]
N['h'] = o + [0 if CHZ or KOR else 4, len(HR)]; N['st'] = (N['st'] + [0] * 99)[:len(ix['st'])]
for q in idx.values(): N['st'][q] = 0 if CHZ or KOR else 4
json.dump(N, open(AS + '/napatie.json', 'w'), separators=(',', ':')); print('zapísané: hrany', G0, 'až', G0 + len(HR) - 1, 'stanice', idx)
# ---------------------------------------------------------------- prehľadová mapa: nové trate pribudnú, ostatné údaje ostanú
MP = AS + '/mapa-sr.json'; M0 = json.load(open(MP)); X = {idx[n] for n in SPOLU}; tmp = T + '/mapa.json'; subprocess.run([sys.executable, '-I', os.path.dirname(os.path.abspath(__file__)) + '/mapa.py', AS + '/siet', MP, tmp], check=True, stdout=subprocess.DEVNULL); M1 = json.load(open(tmp)); nt = sum(1 for e in HR if e['m'])
zm = [i for i in range(len(M1['g'])) if i >= len(M0['g']) or i in idx.values() or any(k >> 1 in X for s in M0['g'][i] for k, _ in s)]; st = {json.dumps(t) for t in M1['t'][-nt:]}
M0['g'] = [M1['g'][i] if i in zm else M0['g'][i] for i in range(len(M1['g']))]; M0['t'] = [t for t in M0['t'] if json.dumps(t) not in st] + (M1['t'][-nt:] if not KOR else []); json.dump(M0, open(MP, 'w'), separators=(',', ':')); print('v mape pribudlo čiar', nt, 'zmenené stanice v grafe', len(zm))
assert not any((k >> 1 in idx.values()) != (i in idx.values()) for i, g_ in enumerate(M0['g']) for s in g_ for k, _ in s)
