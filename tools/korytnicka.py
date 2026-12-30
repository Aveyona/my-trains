#!/usr/bin/env python3
"""Os bývalej úzkorozchodnej trate Ružomberok – Korytnica (Korytnička, 760 mm): vyrobí tools/korytnicka.json pre tools/uzkorozchodne.py --kor.

Použitie: python3 -I tools/korytnicka.py <priečinok s dlaždicami z uzkorozchodne.py>
Koľaj už neexistuje. Kde teleso zostalo, vedie po ňom cyklotrasa, lesná cesta alebo ulica a os ide presne po nich (OpenStreetMap). V Ružomberku vedie vedľa
dnešnej vlečky. Medzi koncom vlečky a Bielym Potokom je poloha odhad: pás hneď vedľa cesty I/59, ktorý vidno na výškovom modeli.
Kilometre zastávok sú z literatúry (23,467 km), ohlásená je odchýlka od nich. Údaje © prispievatelia OpenStreetMap, licencia ODbL.
"""
import collections, glob, heapq, json, math, os, sys
import numpy as np, mapbox_vector_tile as MVT
from scipy.sparse import diags
from shapely.geometry import LineString, Point
from scipy.sparse.linalg import spsolve
T = sys.argv[1]; LO0, LA0 = 19.29, 48.99; r = math.radians(LA0); KX = 111412.88 * math.cos(r) - 93.5 * math.cos(3 * r); KY = 111132.95 - 559.85 * math.cos(2 * r)
XZ = lambda lo, la: ((lo - LO0) * KX, -(la - LA0) * KY); LL = lambda p: (round(float(LO0 + p[0] / KX), 7), round(float(LA0 - p[1] / KY), 7)); dist = math.dist
CESTY = ('path', 'track', 'minor', 'service', 'tertiary')
# úseky zo severu na juh: 'po' = po čiare z mapy (triedy, body, bok v m vpravo v smere jazdy), 'bod' = ručne určené body
USEKY = [
    ('po', ('rail',), [(19.30960, 49.08248), (19.3126, 49.08098)], 4.5),  # vedľa ľavej manipulačnej koľaje, popri dnešnom parkovisku
    ('po', ('rail',), [(19.31325, 49.0805), (19.3140, 49.0792), (19.3142, 49.0771), (19.3090, 49.0713), (19.30625, 49.0691)], [(0, 4), (.35, .3), (.75, .3), (1.2, 4)]),
    ('bod', [(19.30592, 49.06825), (19.30583, 49.06788), (19.305825, 49.06675), (19.30581, 49.0660), (19.30579, 49.06553)]),  # malé nádražie: medzi výpravnou budovou a dnešnou manipulačnou koľajou
    ('po', ('rail',), [(19.3059, 49.0649), (19.30565, 49.0600)], 4),
    ('bod', [(19.30545, 49.0585), (19.3053, 49.0570)]),
    ('po', ('primary', 'trunk'), [(19.30455, 49.0545), (19.30165, 49.0503)], 13),
    ('po', CESTY, [(19.30133, 49.04945), (19.30105, 49.0486)], 0),
    ('po', ('minor',), [(19.30075, 49.0478), (19.29975, 49.0431)], -7),  # stredom ulice Raveň medzi dvoma pásmi
    ('po', ('minor',), [(19.29945, 49.0422), (19.2988, 49.0410)], 0),
    ('po', CESTY, [(19.29838, 49.04025), (19.29495, 49.0292)], [(0, 0), (1.31, 0), (1.76, -1.6)]),
    ('bod', [(19.294797, 49.02885), (19.294777, 49.028798), (19.294757, 49.028745), (19.294738, 49.028693), (19.294718, 49.02864), (19.294689, 49.02859), (19.294618, 49.028546), (19.294546, 49.028502), (19.294474, 49.028458), (19.294403, 49.028414), (19.294374, 49.028363), (19.294354, 49.028311), (19.294334, 49.028258), (19.294315, 49.028206), (19.294295, 49.028154)]),  # hlavnú cestu križuje strmšie, inak by tam nevzniklo priecestie
    ('po', ('primary', 'trunk'), [(19.29455, 49.0280), (19.29375, 49.0144)], 10),
    ('bod', [(19.293897, 49.014185), (19.293894, 49.014131), (19.293891, 49.014077), (19.293887, 49.014026), (19.293881, 49.013973), (19.293902, 49.013918), (19.29395, 49.013861), (19.293998, 49.013804), (19.294047, 49.013748), (19.294094, 49.01369), (19.294113, 49.013634), (19.294105, 49.01358), (19.294097, 49.013527), (19.294089, 49.013473), (19.29408, 49.013419)]),
    ('po', ('primary', 'trunk'), [(19.2938, 49.0133), (19.2935, 49.0116)], -10),  # za Jaziercami prechádza na východnú stranu cesty
    ('po', CESTY, [(19.2934, 49.0112), (19.2894, 49.0012), (19.2905, 48.9975), (19.2889, 48.9930), (19.2834, 48.9915), (19.28235, 48.99045)], 0),
    ('po', CESTY, [(19.2817, 48.99005), (19.2803, 48.9883), (19.2801, 48.9850), (19.2752, 48.9805), (19.2695, 48.9665), (19.2612, 48.9584), (19.2602, 48.9560), (19.25925, 48.9524), (19.2597, 48.9512), (19.26045, 48.9501), (19.2603, 48.9495), (19.2604, 48.9440), (19.26095, 48.9422), (19.2617, 48.9410), (19.2636, 48.9385), (19.2572, 48.9275), (19.2602, 48.9200), (19.2630, 48.9144)], [(0, 0), (72.88, 0), (73.48, 1.8), (74.78, 1.8), (75.38, 0)]),
    ('po', ('primary', 'trunk'), [(19.2645, 48.9124), (19.2690, 48.9040), (19.2670, 48.8990), (19.26795, 48.8968)], -12),  # lavička vo svahu hneď nad cestou
    ('bod', [(19.26834, 48.89634), (19.26858, 48.89602), (19.26879, 48.89558), (19.26881, 48.89535), (19.26874, 48.89503), (19.26866, 48.89471), (19.26861, 48.89450), (19.26844, 48.89420), (19.26826, 48.89394), (19.26804, 48.89364), (19.26785, 48.89334), (19.26769, 48.89302), (19.26751, 48.89276), (19.26726, 48.89253), (19.26694, 48.89234), (19.26670, 48.89221), (19.26643, 48.89205), (19.26624, 48.89190), (19.26617, 48.89170), (19.26609, 48.89149), (19.26592, 48.89128), (19.26572, 48.89101), (19.26557, 48.89078), (19.26548, 48.89057), (19.26540, 48.89040)]),
]
KM = {'Ružomberok, Korytnička': 0, 'Ružomberok malé nádražie, Korytnička': 2.266, 'Biely Potok': 5.427, 'Trlenská dolina': 6.652, 'Jazierce': 7.976, 'Podsuchá': 11.420, 'Liptovská Osada': 15.279, 'Liptovská Osada obec': 16.436, 'Patočiny': 20.549, 'Korytnica kúpele': 23.467}
C = []; n = 2 ** 14
for f in glob.glob(T + '/*.pbf'):
    tx, ty = map(int, os.path.basename(f)[:-4].split('_')); d = MVT.decode(open(f, 'rb').read(), default_options={'y_coord_down': True}).get('transportation', {'features': []})
    for g in d['features']:
        q = g['geometry']; L = [q['coordinates']] if q['type'] == 'LineString' else q['coordinates'] if q['type'] == 'MultiLineString' else []
        for c in L: C.append((g['properties']['class'], [XZ(360 * (tx + p[0] / 4096) / n - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (ty + p[1] / 4096) / n))))) for p in c], g['properties'].get('brunnel') == 'bridge'))
def graf(tr):
    A = collections.defaultdict(dict); k = lambda p: (round(p[0], 1), round(p[1], 1)); ko = []; B = set()
    for c, P, b in C:
        if c not in tr: continue
        P = [tuple(a[q] + (z[q] - a[q]) * i / m for q in (0, 1)) for a, z in zip(P, P[1:]) for m in [max(1, math.ceil(dist(a, z) / 12))] for i in range(m)] + [P[-1]]
        for a, z in zip(P, P[1:]):
            a, z = k(a), k(z)
            if a != z: A[a][z] = A[z][a] = dist(a, z); b and B.update((a, z))
        ko += [k(P[0]), k(P[-1])]
    ko = sorted(set(ko))
    V = collections.defaultdict(list)
    for a in A: V[(a[0] // 45, a[1] // 45)].append(a)
    for a in ko:  # okraje dlaždíc a prerušenia do 45 m (drahšie); dlaždice sa prekrývajú
        for i in (-1, 0, 1):
            for j in (-1, 0, 1):
                for z in V[(a[0] // 45 + i, a[1] // 45 + j)]:
                    if z != a and dist(a, z) < 45 and z not in A[a]: A[a][z] = A[z][a] = dist(a, z) * (1.5 if dist(a, z) < 6 else 5) + 1
    return A
GR = {}
def trasa(tr, B):
    A = GR.setdefault(tr, graf(tr)); o = []; N = [min(A, key=lambda q: dist(q, XZ(*b))) for b in B]
    for b, x in zip(B, N):
        if dist(x, XZ(*b)) > 40: print('bod ďaleko od čiary', b, round(dist(x, XZ(*b))), LL(x))
    for a, z in zip(N, N[1:]):
        D = {a: (0, None)}; H = [(0, a)]; hot = set()
        while H:
            d, x = heapq.heappop(H)
            if x in hot: continue
            hot.add(x)
            if x == z: break
            for y, l in A[x].items():
                if d + l < D.get(y, (1e9,))[0]: D[y] = (d + l, x); heapq.heappush(H, (d + l, y))
        if z not in D: raise SystemExit('nevedie čiara %s %s' % (LL(a), LL(z)))
        p = [z]
        while p[-1] != a: p.append(D[p[-1]][1])
        o += p[::-1][1 if o else 0:]
    return o
def prevzor(P, h=5.0):
    S = [0]
    for a, b in zip(P, P[1:]): S.append(S[-1] + dist(a, b))
    m = max(1, round(S[-1] / h)); o = []; j = 0
    for i in range(m + 1):
        s = S[-1] * i / m
        while j < len(S) - 2 and S[j + 1] < s: j += 1
        t = (s - S[j]) / ((S[j + 1] - S[j]) or 1); o.append(tuple(P[j][k] + (P[j + 1][k] - P[j][k]) * t for k in (0, 1)))
    return o
def bok(P, w):
    """čiara posunutá do boku; w môže byť aj zoznam [podiel dĺžky v stovkách m, bok] pre splietku na moste cez Váh"""
    if not w: return P
    P = prevzor(P); o = []; W = w if isinstance(w, list) else [(0, w)]
    for i, p in enumerate(P): a, b = P[max(0, i - 3)], P[min(len(P) - 1, i + 3)]; l = dist(a, b); w = float(np.interp(i * 5 / 100, *zip(*W))); o.append((p[0] - (b[1] - a[1]) / l * w, p[1] + (b[0] - a[0]) / l * w))
    return o
OS = []; REZ = []
for u in USEKY:
    p = [XZ(*b) for b in u[1]] if u[0] == 'bod' else bok(trasa(u[1], u[2]), u[3])
    if OS: print('medzera %.0f m pred %s' % (dist(OS[-1], p[0]), LL(p[0])))
    OS += p
OS = [p for i, p in enumerate(OS) if not i or dist(p, OS[i - 1]) > .5]; P = prevzor(OS)
RMIN = 60  # najmenší polomer v m je odhad, na doložených úsekoch ho cyklotrasa miestami mierne vyrovnáva
def pol(P, i, d=3):
    a, b, c = P[i - d], P[i], P[i + d]; s = abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2; return dist(a, b) * dist(b, c) * dist(a, c) / (4 * s) if s > 1e-6 else 1e9
def vyhlad(P):
    """druhé rozdiely; v ostrých miestach sa tuhosť zvyšuje, kým oblúk nemá aspoň RMIN"""
    m = len(P); A = np.array(P); W = np.full(m, 1.0); W[[0, -1]] = 1e5; T_ = np.full(m - 2, 30.0); D = diags([1.0, -2.0, 1.0], [0, 1, 2], shape=(m - 2, m))
    for k in range(60):
        M = (diags(W) + D.T @ diags(T_) @ D).tocsc(); R = np.array([spsolve(M, W * A[:, q]) for q in (0, 1)]).T; zle = [i for i in range(3, m - 3) if pol(R, i) < RMIN]
        if not zle: break
        for i in zle: T_[max(0, i - 7):i + 6] *= 1.25
    o = np.hypot(*(R - A).T); print('vyhladenie: %d krokov, posun najviac %.1f m v %s, 95 %% do %.1f m' % (k, o.max(), LL(A[int(o.argmax())])[::-1], np.percentile(o, 95))); return [tuple(p) for p in R], o
P, POS = vyhlad(P)
for i in range(0, len(P), 20):
    if POS[i:i + 20].max() > 8: print('  posun %.0f m %s' % (POS[i:i + 20].max(), LL(P[i])[::-1]))
S = [0]
for a, b in zip(P, P[1:]): S.append(S[-1] + dist(a, b))
print('dĺžka %.0f m, literatúra %.0f' % (S[-1], 23467)); ST = {}
for m, k in KM.items(): i = min(range(len(S)), key=lambda i: abs(S[i] / S[-1] * 23.467 - k)); ST[m] = LL(P[i]); print('%-40s %.3f km  %.5f,%.5f' % (m, S[i] / 1000, ST[m][1], ST[m][0]))
# koľaje staníc: od, do (km), bok v m; miesta a dĺžky sú odhad, literatúra uvádza len počet (Jazierce nakladacia, Podsuchá jedna vedľajšia, v Osade výtopňa pre jeden rušeň)
L = S[-1] / 1000; KOLAJE = [('Ružomberok, Korytnička', .025, .185, 4), ('Ružomberok malé nádražie, Korytnička', 2.28, 2.43, 4), ('Jazierce', 7.9, 8.04, 4), ('Podsuchá', 11.32, 11.48, 4), ('Liptovská Osada', 15.17, 15.34, 4), ('Korytnica kúpele', L - .19, L - .03, -4)]
def obch(a, b, w, pr=38):
    i, j = round(a * 1000 / S[-1] * (len(P) - 1)), round(b * 1000 / S[-1] * (len(P) - 1)); o = []
    for k in range(i, j + 1):
        A, B = P[max(0, k - 1)], P[min(len(P) - 1, k + 1)]; l = dist(A, B); t = min(S[k] - S[i], S[j] - S[k], pr) / pr; q = w * (.5 - .5 * math.cos(math.pi * t)); o.append((P[k][0] - (B[1] - A[1]) / l * q, P[k][1] + (B[0] - A[0]) / l * q))
    return o
K = [obch(a, b, w) for _, a, b, w in KOLAJE]
q = obch(15.245, 15.32, 9, 60); K.append(q[:next(k for k in range(len(q)) if dist(q[0], q[k]) > 62)])  # k výtopni v Liptovskej Osade
# mosty podľa OpenStreetMap: cesta po telese má v mape most; dĺžky sú z mapy (Váh 73 m, literatúra 75 m); klenbový priepust asi 400 m pred koncom je z literatúry
OL = LineString(P); M_ = [[S[-1] - 402, S[-1] - 398]]; MO = []
for c, q, b in C:
    if not b or c in ('primary', 'trunk', 'minor') or max(OL.distance(Point(p)) for p in q) > (6 if c == 'rail' else 3): continue
    a = sorted(OL.project(Point(p)) for p in q); M_.append([a[0], a[-1]])
for a, b in sorted(M_):
    if b - a < 3 or a < 700 and b - a < 20: continue
    if MO and a < MO[-1][1] + 1: MO[-1][1] = max(MO[-1][1], b)
    else: MO.append([a, b])
print('mosty', [(round(a), round(b - a)) for a, b in MO])
json.dump(dict(os=[LL(p) for p in P], st=ST, kol=[[LL(p) for p in q] for q in K], mosty=[[round(a, 1), round(b, 1)] for a, b in MO]), open(os.path.dirname(os.path.abspath(__file__)) + '/korytnicka.json', 'w'), separators=(',', ':'))
# zjednodušená os pre hru: z mapy vynechá dnešné cesty, ktoré ležia na telese trate (src/korytnicka.js)
o, u, v = [], 0, 0
for q in OL.simplify(.15).coords: a, b = (round(x * 1e6) for x in LL(q)); o += [a - u, b - v]; u, v = a, b
json.dump(o, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'korytnicka-os.json'), 'w'), separators=(',', ':')); print('os pre hru: bodov', len(o) // 2)
