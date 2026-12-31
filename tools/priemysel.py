#!/usr/bin/env python3
"""Priemyselné stavby pri tratiach (assets/priemysel.json): komíny, nádrže a silá bez obrysu budovy, chladiace veže, plynojemy, portálové žeriavy, dopravníky a nadzemné potrubia.

Polohy a druhy: OpenStreetMap (© prispievatelia OpenStreetMap, ODbL). Výšky a šírky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0).
Použitie (pracovný priečinok P je v premennej PRIEMYSEL, bežne /tmp/pri):
  1. P/p.json = odpoveď Overpass: man_made chimney, silo, storage_tank, cooling_tower, gasometer, crane, goods_conveyor, pipeline, tower:type=cooling, building silo, storage_tank, cooling_tower, digester; out tags geom
  2. python3 tools/priemysel.py zoznam          vyberie stavby do 2,5 km od trate a dlaždice povrchu
  3. (cd P/li && PYTHONPATH=. python3 <tools>/vysky.py beh DMP1 8)
  4. python3 tools/priemysel.py vystup
"""
import collections, json, math, os, pickle, re, sys
import numpy as np
W = os.environ.get('PRIEMYSEL', '/tmp/pri').rstrip('/') + '/'; TU = os.path.dirname(os.path.abspath(__file__)); X0, Y0 = -591662, -1132310
cislo = lambda v: float(m[1].replace(',', '.')) if (m := re.match(r'\s*(\d+(?:[.,]\d+)?)', v or '')) else 0
klb = lambda lo, la: (int(lo * 73500 / 250), int(la * 111200 / 250))


def prevod(naspat=False):
    from pyproj import CRS, Transformer
    from pyproj.aoi import AreaOfInterest
    a, b = CRS.from_epsg(4326), CRS.from_epsg(8353); return Transformer.from_crs(*((b, a) if naspat else (a, b)), always_xy=True, area_of_interest=AreaOfInterest(16.8, 47.7, 22.6, 49.6))


def kolaje():
    S = TU + '/../assets/siet/'; G = set()
    for q in json.load(open(S + 'index.json'))['c']:
        for e in json.load(open(S + q[0] + '.json'))['e']:
            p = e['p']; x, y = p[0], p[1]; G.add(klb(x / 1e7, y / 1e7))
            for i in range(2, len(p), 2):
                n = max(1, int(math.hypot(p[i] * .00735, p[i + 1] * .01112) / 200))
                for k in range(1, n + 1): G.add(klb((x + p[i] * k / n) / 1e7, (y + p[i + 1] * k / n) / 1e7))
                x += p[i]; y += p[i + 1]
    return G


def druh(t):
    m, b = t.get('man_made'), t.get('building')
    if t.get('tower:type') == 'cooling' or 'cooling_tower' in (m, b): return 'chladiaca'
    if t.get('tunnel') or str(t.get('layer', '0')).startswith('-') or t.get('location') in ('underground', 'underwater', 'tunnel') or t.get('disused') == 'demolished': return None
    if m == 'chimney': return 'komin' if not b else None  # komín s obrysom budovy už kreslí mapa
    if m in ('storage_tank', 'silo') and not b: return 'nadrz'
    if m == 'gasometer' or b == 'digester': return 'plynojem'
    if m == 'crane': return 'zeriav'
    if m == 'goods_conveyor': return 'dopravnik'
    if m == 'pipeline' and t.get('location') in ('overground', 'overhead', 'surface', 'outdoor', 'ground'): return 'potrubie'


def zoznam():
    G = kolaje(); T = prevod(); L = []; S = set(); z = np.load(W + 'li/DMP1.npz'); nx = -(-int(z['meta'][0]) // 128)
    DO = {'komin': 10, 'chladiaca': 10, 'nadrz': 4, 'plynojem': 4, 'zeriav': 4, 'dopravnik': 4, 'potrubie': 1}  # dosah od trate po 250 m
    for e in json.load(open(W + 'p.json'))['elements']:
        k = druh(e['tags'])
        if not k or e['type'] == 'relation': continue
        P = [(e['lon'], e['lat'])] if e['type'] == 'node' else [(p['lon'], p['lat']) for p in e['geometry'] if p]
        r = DO[k]
        if not any((a + i, b + j) in G for a, b in {klb(*p) for p in P} for i in range(-r, r + 1) for j in range(-r, r + 1)): continue
        X, Y = T.transform(*zip(*P)); q = np.array([X, Y]).T
        L.append(dict(id=e['type'][0] + str(e['id']), k=k, t=e['tags'], P=P, q=q)); m = 14
        B = [(q.min(0) - m, q.max(0) + m)] if k not in ('dopravnik', 'potrubie') else [(np.minimum(a, b) - 6, np.maximum(a, b) + 6) for a, b in zip(q, q[1:])]
        for lo, hi in B: S |= {r_ * nx + c for c in range(int(lo[0] - X0) // 128, int(hi[0] - X0) // 128 + 1) for r_ in range(int(Y0 - hi[1]) // 128, int(Y0 - lo[1]) // 128 + 1)}
    pickle.dump(L, open(W + 'l.pkl', 'wb')); np.save(W + 'li/DMP1_idx.npy', np.array(sorted(S))); print(collections.Counter(l['k'] for l in L), len(S), 'dlaždíc')


class Povrch:
    """výrezy povrchu DMP 1.0 po metroch"""
    def __init__(s):
        z = np.load(W + 'li/DMP1.npz'); s.nx = -(-int(z['meta'][0]) // 128); S = np.load(W + 'li/DMP1_idx.npy'); s.S = {int(q): i for i, q in enumerate(S)}
        s.D = np.memmap(W + 'li/DMP1.dat', np.uint16, 'r', shape=(len(S), 128, 128)); s.ok = np.load(W + 'li/DMP1_ok.npy')
    def okno(s, x, y, w, h):  # x = západ, y = sever
        o = np.full((h, w), np.nan, np.float32); c0, r0 = x - X0, Y0 - y
        for r in range(r0 // 128, (r0 + h - 1) // 128 + 1):
            for c in range(c0 // 128, (c0 + w - 1) // 128 + 1):
                i = s.S.get(r * s.nx + c)
                if i is None or not s.ok[i]: continue
                a, b, e, d = max(c0, c * 128), max(r0, r * 128), min(c0 + w, c * 128 + 128), min(r0 + h, r * 128 + 128)
                v = s.D[i, b - r * 128:d - r * 128, a - c * 128:e - c * 128].astype(np.float32) / 20; v[v < 50] = np.nan; o[b - r0:d - r0, a - c0:e - c0] = v
        return o


def valec(D, x, y, R, posun):
    """najvyššia stavba okolo bodu: [výška, polomer, posun x, posun y, profil polomerov po výške, terén]"""
    m = int(max(14, R + 9)); A = D.okno(int(math.floor(x)) - m, int(math.floor(y)) + m + 1, 2 * m + 1, 2 * m + 1)
    if np.isnan(A).mean() > .4: return None
    g = float(np.nanpercentile(A, 8)); H = np.nan_to_num(A - g); yy, xx = np.mgrid[-m:m + 1, -m:m + 1]; d = np.hypot(xx, yy); T = np.where(d <= R + posun, H, 0); h = float(np.sort(T.ravel())[-2])
    if h < 2: return [h, 0, 0, 0, [], g]
    k = T > max(h * .7, h - 25); cx, cy = float(xx[k].mean()), float(-yy[k].mean()); q = np.hypot(xx - cx, yy + cy) <= R + posun; pr = [round(math.sqrt(float(((H > h * f) & q).sum()) / math.pi), 2) for f in (.15, .3, .5, .7, .9)]
    return [h, pr[3], cx, cy, pr, g]


def ciara(D, q, kr, s, dv, mn, mx):
    """body čiary po najviac kr metroch s nameranou výškou [x, y, výška]; ojedinelé skoky (stromy, domy) sa vyhladia"""
    B = []
    for a, b in zip(q, q[1:]):
        n = max(1, int(math.ceil(float(np.hypot(*(b - a))) / 4))); B += [(*(a + (b - a) * i / n), i == 0) for i in range(n)]
    B.append((*q[-1], True)); H = []
    for x, y, _ in B:
        A = D.okno(int(x) - 9, int(y) + 10, 19, 19); H.append(float(np.nanmax(A[9 - s:10 + s, 9 - s:10 + s]) - np.nanpercentile(A, 6)) if np.isnan(A).mean() < .4 and not np.isnan(A[9 - s:10 + s, 9 - s:10 + s]).all() else np.nan)
    H = np.array(H); k = (H < .35) | (H > mx * 1.6) | np.isnan(H); zm = float((~k).mean())
    M = float(np.median(H[~k])) if (~k).any() else dv; H = np.where(k, min(M, mx), H); G = [float(np.median(H[max(0, i - 2):i + 3])) for i in range(len(H))]; o = []; d = 0
    for i, (x, y, r) in enumerate(B):
        if i: d += math.hypot(x - B[i - 1][0], y - B[i - 1][1])
        if r or d >= kr - .1 or (o and abs(G[i] - o[-1][2]) > 1.2 and d > 3): o.append((x, y, min(mx, max(mn, G[i])))); d = 0
    return o, zm


def vystup():
    D = Povrch(); L = pickle.load(open(W + 'l.pkl', 'rb')); N = prevod(True); K = []; NA = []; C = []; Z = []; DP = []; PO = []; st = collections.Counter(); E6 = lambda x, y: [int(round(v * 1e6)) for v in N.transform(x, y)]
    for l in L:
        k, t, q = l['k'], l['t'], l['q']; ho = cislo(t.get('height'))
        if k in ('dopravnik', 'potrubie'):
            if len(q) < 2 or np.hypot(*np.diff(q, axis=0).T).sum() < 6: st[k, 'krátke'] += 1; continue
            hore = t.get('location') == 'overhead'; o, zm = ciara(D, q, 12, 1, *((6, 2.5, 34) if k == 'dopravnik' else (5.5, 4, 9) if hore else (1, .5, 6.5)))
            if zm < .25 and not hore: st[k, 'nie je'] += 1; continue
            P = [E6(x, y) for x, y, _ in o]; R = [P[0][0], P[0][1], int(round(o[0][2] * 10))]
            for a, b, w in zip(P, P[1:], o[1:]): R += [b[0] - a[0], b[1] - a[1], int(round(w[2] * 10))]
            r = cislo(t.get('diameter')); r = r / 2000 if r > 20 else 0; plyn = t.get('substance') == 'gas'; (DP if k == 'dopravnik' else PO).append(R if k == 'dopravnik' else [1 if plyn else 0, *R]); st[k] += 1; continue
        lo, hi = q.min(0), q.max(0); c = (lo + hi) / 2; R = float(max(hi - lo)) / 2 if len(q) > 3 else 0
        if k == 'zeriav':
            if len(q) != 5: st[k, 'bod'] += 1; continue
            a, b = q[1] - q[0], q[2] - q[1]; u, v = float(np.hypot(*a)), float(np.hypot(*b)); a, u, v = (a, u, v) if u > v else (b, v, u)
            if u < 9 or v < 3: continue
            z = valec(D, *c, u / 2, 2); h = z[0] if z and 7 < z[0] < 45 else 13; la = E6(*c); K2 = E6(*(c + a / u * 10)); Z.append([*la, K2[0] - la[0], K2[1] - la[1], int(u * 10), int(v * 10), int(h * 10)]); st[k] += 1; continue
        z = valec(D, *c, R or (3 if k == 'komin' else 4), 3 if k == 'komin' else 2); g = int(z[5]) if z else 0
        if z and z[0] < (8 if k == 'komin' else 2): st[k, 'už nestojí'] += 1; continue
        if not z and not ho: st[k, 'bez merania'] += 1; continue
        h = z[0] if z else ho; x, y = c + (z[2:4] if z and k == 'komin' else (0, 0))
        if ho and k == 'komin' and z and z[0] < ho * .6: st[k, 'nižší než v mape'] += 1; continue
        p = E6(x, y)
        if k == 'komin':
            r = min(max(.45, (z[4][4] if z else 1.2) - .65), .5 + h * .035, 4.5); mt = t.get('material') or t.get('building:material') or ''; K.append([*p, int(round(h)), int(round(r * 10)), 1 if 'brick' in mt else 2 if mt in ('metal', 'steel') or r < .8 and h < 45 else 1 if h < 48 and r < 1.7 else 0, g])
        elif k == 'chladiaca':
            if h / max(1, R) < 1.3: st[k, 'nízka'] += 1; continue
            C.append([*p, int(round(h)), int(round(R * 10)), g])
        else:
            if t.get('building') and k == 'plynojem' and not (z and h < R * 1.35): st[k, 'kreslí mapa'] += 1; continue
            r = R or (z[1] if z else 0)
            if r < 1 or r > 60 or h > 45: st[k, 'nejasné'] += 1; continue
            NA.append([*p, int(round(h * 10)), int(round(r * 10)), 1 if k == 'plynojem' else 0, 1 if t.get('building') else 0])
        st[k] += 1
    # Svit: laser zachytil paru nad vežou (47 m, naozaj 35 m), dva rady ventilátorov nie sú chladiace veže a výfuky kogenerácie nie sú murovaný komín, kreslí ich src/modely/stavby/svit-areal.js
    # Považská Bystrica: komín 201 m sa od augusta 2016 búral (TASR), laser zachytil ešte 170 m
    BEZ = ([18418139, 49117602], [20189914, 49058792], [20187777, 49057222], [20179955, 49054854]); K, C = ([q for q in L if q[:2] not in BEZ] for L in (K, C)); C = [[20187310, 49057080, 35, *q[3:]] if q[:2] == [20187266, 49057103] else q for q in C]
    json.dump({'k': K, 'c': C, 'n': NA, 'z': Z, 'd': DP, 'p': PO}, open(TU + '/../assets/priemysel.json', 'w'), separators=(',', ':')); print(st)


if __name__ == '__main__': {'zoznam': zoznam, 'vystup': vystup}[sys.argv[1]]()
