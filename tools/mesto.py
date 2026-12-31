#!/usr/bin/env python3
"""My Trains: budovy celého mesta podľa merania (nielen pás pri trati): druh, výška po odkvap, tvar a farba strechy pre každý dom v okne.
Použitie:  python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py            raz, príprava laserových výšok (chyba na konci po DMP1.npz a li.py nevadí)
           python3 tools/kostoly/okno.py rbk 49.069 19.306 2300 2300                       výšky okna, to isté s tools/tatry-snimka.py = letecká snímka
           python3 tools/mesto.py osm      budovy a využitie územia z OpenFreeMap (tie isté obrysy kreslí hra) do /tmp/mesto/ofm.json
           python3 tools/mesto.py zmeraj   zmeria domy a zapíše tools/mesto.json: [lon, lat, druh, strecha, odkvap dm, strecha dm, farba strechy]
           python3 tools/mesto.py plochy   spevnené plochy (cesty, dvory, parkoviská) zo snímky medzi budovami doplní do assets/arealy (dá sa opakovať); potom zvýšiť VER v src/arealy-povrch.js
           python3 tools/mesto.py zapis    zapíše ich do assets/okraj (dá sa opakovať); potom python3 tools/fasady.py, tools/odhad-farieb.py a zvýšiť VER v src/okraj.js
Domy, ktoré assets/okraj už pozná s výškou (pás 140 m od koľají), ostávajú, slúžia na kontrolu merania a na vyrovnanie farieb snímky.
Zdroje: © prispievatelia OpenStreetMap (ODbL), DMP 1.0 a Ortofotomozaika SR © ÚGKK SR, GKÚ, NLC (CC BY 4.0). ODHAD: druh budovy bez značky v mape (podľa veľkosti, výšky a územia), farby stien (odhad-farieb.py)."""
import collections, glob, gzip, json, math, os, subprocess, sys
import numpy as np
T = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, T); sys.dont_write_bytecode = True
KOR = T + '/..'; J = T + '/mesto.json'; W = '/tmp/mesto/'; K = '/tmp/kostoly/'; KX, KY = 73000., 111200.; n = 2 ** 14
OKNA = {'rbk': (49.069, 19.306), 'rbz': (49.0845, 19.2640)}  # Ružomberok, jeho západ (Klačno, Rybárpole)
NIE = [(19.3125, 49.0772, 19.345, 49.0860)]  # areály s vlastným modelom: západ, juh, východ, sever (Mondi SCP)
DOM, GARAZ, PANELAK, HALA, SKLAD, BUDA, OBCHOD, UZITOK = 1, 2, 3, 4, 5, 7, 10, 11

def osm():
    import concurrent.futures as cf, mapbox_vector_tile as mvt
    os.makedirs(W + 't', exist_ok=True); S = set()
    for m, (la, lo) in OKNA.items():
        r = np.load(K + m + '.npy', mmap_mode='r').shape; tx = lambda a, b: (int((a + 180) / 360 * n), int((1 - math.asinh(math.tan(math.radians(b))) / math.pi) / 2 * n)); a, b = tx(lo - r[1] / 2 / KX, la + r[0] / 2 / KY), tx(lo + r[1] / 2 / KX, la - r[0] / 2 / KY)
        S |= {(x, y) for x in range(a[0], b[0] + 1) for y in range(a[1], b[1] + 1)}
    U = json.loads(subprocess.check_output(['curl', '-sf', '-m', '30', 'https://tiles.openfreemap.org/planet']))['tiles'][0]
    def g(t):
        f = W + 't/%d_%d.pbf' % t
        if not os.path.exists(f):
            d = subprocess.check_output(['curl', '-sf', '--compressed', '-m', '30', U.format(z=14, x=t[0], y=t[1])]); open(f, 'wb').write(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d)
        return t, mvt.decode(open(f, 'rb').read(), default_options={'y_coord_down': True})
    O = {'b': [], 'u': [], 'p': []}
    with cf.ThreadPoolExecutor(4) as p:
        for (x, y), d in p.map(g, sorted(S)):
            ll = lambda q, e: [[(x + a / e) / n * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + b / e) / n))))] for a, b in q]
            for v, k in (('building', 'b'), ('landuse', 'u'), ('landcover', 'u')):
                e = d.get(v, {}).get('extent', 4096)
                for f in d.get(v, {}).get('features', []):
                    G = f['geometry']
                    for r in [G['coordinates']] if G['type'] == 'Polygon' else G['coordinates'] if G['type'] == 'MultiPolygon' else []:
                        a = np.array(r[0]); O[k].append([ll(r[0], e), f['properties'].get('class') if k == 'u' else f['properties'].get('render_height') or 0, bool(a.min() <= -63 or a.max() >= e + 63)])
            e = d.get('poi', {}).get('extent', 4096)
            for f in d.get('poi', {}).get('features', []):
                if f['geometry']['type'] == 'Point': O['p'].append([ll([f['geometry']['coordinates']], e)[0], f['properties'].get('class'), f['properties'].get('name')])
    json.dump(O, open(W + 'ofm.json', 'w'), ensure_ascii=False); print({k: len(v) for k, v in O.items()})

def zaznamy():
    for f in sorted(glob.glob(KOR + '/assets/okraj/*.json')):
        d = json.load(open(f)); b = d['b']; X, Y = d['o']; L = []
        if d.get('v') != 3: continue
        for j in range(0, len(b), 10): X += b[j]; Y += b[j + 1]; L.append((X, Y, j))
        yield f, d, L

def budovy(O):
    """obrysy v metroch; budovu na hranici dlaždíc má mapa rozrezanú, hra ju spája"""
    import shapely; from shapely.geometry import Polygon; from shapely import STRtree
    B = [(Polygon(np.array(q) * (KX, KY)).buffer(0), h, z) for q, h, z in O['b']]; B = [q for q in B if not q[0].is_empty]; Z = [q for q in B if q[2]]; B = [q for q in B if not q[2]]; P = [q[0] for q in Z]; par = list(range(len(Z)))
    def fi(i):
        while par[i] != i: i = par[i]
        return i
    for i, j in zip(*STRtree(P).query(P, predicate='intersects')):
        if i < j and Z[i][1] == Z[j][1] and P[i].intersection(P[j]).area > 1: par[fi(j)] = fi(i)
    G = collections.defaultdict(list)
    for i in range(len(Z)): G[fi(i)].append(i)
    for v in G.values(): B.append((shapely.union_all([P[i] for i in v]), Z[v[0]][1], True))
    V = {}
    for g, h, z in B:
        g = max(g.geoms, key=lambda q: q.area) if hasattr(g, 'geoms') else g; x0, y0, x1, y1 = g.bounds
        if g.area >= 6: V[round((x0 + x1) / 2 * 2), round((y0 + y1) / 2 * 2)] = (g, h)
    return list(V.values())

def zmeraj():
    import cv2, letecke as Q, shapely; from shapely import STRtree; from shapely.geometry import Polygon, Point; from scipy.spatial import cKDTree
    t = Q.tr(); O = json.load(open(W + 'ofm.json')); B = budovy(O); C = collections.Counter(); k3 = np.ones((3, 3), np.uint8); OK = []
    for m, (la, lo) in OKNA.items():
        A = np.load(K + m + '.npy'); x, y = t.transform(lo, la); OK.append((A, int(x) - A.shape[1] // 2, int(y) + A.shape[0] // 2, cv2.imread(K + m + '-c.jpg'), json.load(open(K + m + '-c.json'))))
    E = [(X, Y, *d['b'][j + 2:j + 10]) for f, d, L in zaznamy() for X, Y, j in L]; TE = cKDTree(np.array([(q[0] / 1e6 * KX, q[1] / 1e6 * KY) for q in E])); STR = np.array(json.load(open(KOR + '/src/strechy.json')))
    U = [(Polygon(np.array(q) * (KX, KY)).buffer(0), c) for q, c, _ in O['u']]; TU = STRtree([q[0] for q in U]); PO = [(Point(q[0][0] * KX, q[0][1] * KY), q[1]) for q in O['p']]; TP = STRtree([q[0] for q in PO]); R = []
    for g, rh in B:
        x0, y0, x1, y1 = g.bounds; c = ((x0 + x1) / 2, (y0 + y1) / 2)
        if any(q[0] < c[0] / KX < q[2] and q[1] < c[1] / KY < q[3] for q in NIE): continue
        P = np.array(g.exterior.coords) / (KX, KY); P = np.stack(t.transform(P[:, 0], P[:, 1]), 1); ok = None
        for q in OK:
            if P[:, 0].min() > q[1] + 16 and P[:, 0].max() < q[1] + q[0].shape[1] - 16 and P[:, 1].max() < q[2] - 16 and P[:, 1].min() > q[2] - q[0].shape[0] + 16: ok = q; break
        if not ok: continue
        D, i = TE.query(c); st = E[i] if D <= min(4, .9 + math.hypot(x1 - x0, y1 - y0) * .12) else None  # to isté pravidlo má budova() v src/okraj.js
        A, L, V, I, JJ = ok; lo = np.floor(P.min(0) - 13).astype(int); hi = np.ceil(P.max(0) + 13).astype(int); w, h = map(int, hi - lo); r0, c0 = V - hi[1], lo[0] - L; H = A[max(0, r0):r0 + h, max(0, c0):c0 + w]
        if H.shape != (h, w) or np.isnan(H).mean() > .3: C['bez údajov'] += 1; continue
        p = (P - (lo[0], hi[1])) * (1, -1); M = np.zeros((h, w), np.uint8); cv2.fillPoly(M, [np.round((p - .5) * 16).astype(np.int32)], 1, shift=4)
        kr = (cv2.dilate(M, k3, iterations=10) > cv2.dilate(M, k3, iterations=2)); yy, xx = np.nonzero(kr); z = H[yy, xx]; zem = float(np.nanpercentile(z, 15))
        # sklon terénu: rovina cez nízke body okolo domu, výška sa v hre ráta od najvyššieho rohu
        f = ~np.isnan(z) & (z < zem + 2.5); a = np.stack([np.ones(f.sum()), xx[f], yy[f]], 1); s = np.linalg.lstsq(a, z[f], rcond=None)[0] if f.sum() > 40 else [zem, 0, 0]; s = [zem, 0, 0] if math.hypot(s[1], s[2]) > .25 else s
        gy = lambda X, Y: s[0] + s[1] * X + s[2] * Y; vrch = float(max(gy(*q) for q in p)); sN = np.nan_to_num(H, nan=zem) - vrch
        vy = (sN > 1.8).astype(np.float32); VV = M - .6 * (cv2.dilate(M, np.ones((5, 5), np.uint8)) - M); _, dx, dy = max((float((np.roll(vy, (-b, -a), (0, 1)) * VV).sum()) - (abs(a) + abs(b)) * .03 * M.sum(), a, b) for b in range(-3, 4) for a in range(-3, 4)); sN = np.roll(sN, (-dy, -dx), (0, 1))
        (cx, cy), (la_, lb), an = cv2.minAreaRect(p.astype(np.float32)); an = math.radians(an)
        if la_ < lb: la_, lb = lb, la_; an += math.pi / 2
        r, cc = np.nonzero(M); x, y = cc + .5 - cx, r + .5 - cy; u, v = x * math.cos(an) + y * math.sin(an), -x * math.sin(an) + y * math.cos(an); q = sN[r, cc]; o = cv2.distanceTransform(M, cv2.DIST_L2, 3)[r, cc] > (1.2 if g.area > 60 else .6); q, u, v = q[o], u[o], v[o]
        if len(q) < 8: C['malé'] += 1; continue
        md = float(np.median(q)); od = lambda e: float(np.sqrt(np.mean(np.clip(np.abs(e), 0, 3) ** 2))); tv = None
        if md > 1.7:
            T_ = []
            for x, k, po in ((lb / 2 - np.abs(v), 2, lb / 2), (la_ / 2 - np.abs(u), 4, la_ / 2), (np.minimum(lb / 2 - np.abs(v), la_ / 2 - np.abs(u)), 3, lb / 2)): s_ = np.polyfit(x, q, 1); T_.append((od(q - np.polyval(s_, x)), k, float(s_[0]) * po, float(s_[1])))
            e, k, zd, z = min(T_); e0 = od(q - md)
            if e < 1.1 and e < .8 * e0 and zd >= .9 and z > 1.3 and zd / (la_ / 2 if k == 4 else lb / 2) < 1.6: tv = (k, z, zd, 1 - e / max(.01, e0))
            else:
                S_ = np.sort(q); kk = np.searchsorted(S_, S_ + 2, 'right') - np.arange(len(S_)); i = int(kk.argmax()); h_ = float(np.median(S_[i:i + kk[i]])) if kk[i] >= .4 * len(S_) else md; tv = (1, h_, 0, kk[i] / len(S_))
        # farba osvetlenej polovice strechy na leteckej snímke
        m = Polygon(P).buffer(-.6); m = m if m.area > 6 else Polygon(P); mm = np.array((max(m.geoms, key=lambda q: q.area) if hasattr(m, 'geoms') else m).exterior.coords); mm = (mm - (JJ[0], JJ[1])) * (1, -1) / JJ[2]; a0 = np.floor(mm.min(0)).astype(int); a1 = np.ceil(mm.max(0)).astype(int); im = I[max(0, a0[1]):a1[1] + 1, max(0, a0[0]):a1[0] + 1]; mk = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(mk, [np.round((mm - np.maximum(a0, 0)) * 16).astype(np.int32)], 1, shift=4); px = im[mk > 0].astype(float)
        if len(px) < 6: continue
        l = px.mean(1); rgb = np.median(px[l >= np.percentile(l, 45)], 0)[::-1]
        lu = {U[j][1] for j in TU.query(g.representative_point(), predicate='within')}; po = {PO[j][1] for j in TP.query(g.buffer(1.5), predicate='contains')}
        R.append(dict(c=c, a=g.area, w=lb, l=la_, rh=rh, tv=tv, rgb=(rgb / 255) ** 2.2, lu=lu, po=po, st=st, zel=float((px[:, 1] > np.maximum(px[:, 0], px[:, 2]) * 1.06).mean())))
    print('budov v okne', len(R), dict(C)); X = [(q['rgb'], STR[q['st'][5] - 20], q['a']) for q in R if q['st'] and q['st'][5] >= 20]
    ff = lambda c: np.stack([np.ones(len(c)), *np.sqrt(c).T], 1); a = ff(np.array([q[0] for q in X])); b = np.sqrt(np.array([q[1] for q in X])); wt = np.ones(len(a))
    for _ in range(8): M_ = np.linalg.lstsq(a * wt[:, None], b * wt[:, None], rcond=None)[0]; wt = 1 / np.sqrt(np.maximum(.03, np.abs(a @ M_ - b).mean(1)))
    print('farba: vzoriek', len(X), 'stredná odchýlka', round(float(np.median(np.abs(a @ M_ - b))), 3))
    e = [(q['tv'][1] + (q['tv'][2] if q['tv'][0] > 1 else 0)) - (q['st'][8] + q['st'][9]) / 10 for q in R if q['tv'] and q['st'] and q['st'][8] > 15]; print('výška oproti doterajšej: vzoriek', len(e), 'kvantily', np.round(np.percentile(e, [5, 25, 50, 75, 95]), 1)); Z = []; C = collections.Counter()
    for q in R:
        st, tv, a, lu, po = q['st'], q['tv'], q['a'], q['lu'], q['po']
        if st and st[8] > 15: C['pozná ju okraj'] += 1; continue
        F = np.clip(ff(q['rgb'][None]) @ M_, .02, .9)[0]; fs = 20 + int(((np.sqrt(STR) - F) ** 2).sum(1).argmin()); k = st[2] if st else 0; ok = tv and tv[1] > 1.7
        if ok and tv[0] == 1 and a < 180 and tv[1] > 4.5 + .85 * math.sqrt(a) + 2 or ok and q['zel'] > .6 and a < 260 and tv[3] < .5: ok = False  # laser zmeral strom nad malým domom
        h = tv[1] + (tv[2] if ok and tv[0] > 1 else 0) / 2 if ok else 0; pr = lu & {'industrial', 'quarry', 'railway'}; verej = lu & {'school', 'hospital', 'kindergarten', 'university', 'library'} or po & {'school', 'hospital', 'town_hall', 'police', 'college', 'library', 'office', 'museum', 'lodging', 'fire_station'}; kup = lu & {'retail', 'commercial'} or po & {'grocery', 'shop'}
        if not k:
            if a < 24: k = BUDA
            elif q['w'] < 7.5 and q['l'] > 3.2 * q['w'] and ok and h < 3.8: k = GARAZ
            elif a < 45 and h < 3.6: k = GARAZ if a > 15 and tv and tv[0] == 1 else BUDA
            elif pr: k = HALA if a > 900 else UZITOK if h > 7.5 else SKLAD
            elif verej and a > 150: k = UZITOK
            elif h > 11 and a > 130 and q['w'] < 26: k = PANELAK
            elif a > 420 and q['w'] > 18 and h < 11: k = OBCHOD if kup or a < 2500 and h < 8 else HALA
            elif a > 330: k = UZITOK if h > 5 else SKLAD
            elif kup and a > 110: k = OBCHOD if h < 8 else UZITOK
            else: k = DOM
        C['zmeraná' if ok else 'bez výšky'] += 1; C[k] += 1
        x, y = (st[0], st[1]) if st else (round(q['c'][0] / KX * 1e6), round(q['c'][1] / KY * 1e6)); Z.append([x / 1e6, y / 1e6, k, *((tv[0], round(tv[1] * 10), round(tv[2] * 10)) if ok else (0, 0, 0)), fs])
    Z.sort(key=lambda q: (int(q[1] * 500), q[0])); json.dump(Z, open(J, 'w'), separators=(',', ':')); print('zapísaných', len(Z), dict(C), os.path.getsize(J) // 1024, 'kB')

def plochy():
    """asfalt a betón medzi budovami mesta; areály pri trati už majú vlastné plochy (arealy-plochy.py), tie sa nemenia"""
    import cv2, importlib.util, letecke as Q, shapely, mapbox_vector_tile as mvt; from shapely.geometry import Polygon, shape
    sp = importlib.util.spec_from_file_location('ap', T + '/arealy-plochy.py'); ap = importlib.util.module_from_spec(sp); sp.loader.exec_module(ap)
    t = Q.tr(); ti = Q.tr(True); O = json.load(open(W + 'ofm.json')); N = collections.defaultdict(list); C = collections.Counter(); X = []
    for f in glob.glob(W + 't/*'):  # voda z tých istých dlaždíc
        d = open(f, 'rb').read(); d = gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d
        a, b = map(int, os.path.basename(f).split('.')[0].split('_')[-2:])
        for q in mvt.decode(d, default_options={'y_coord_down': True}).get('water', {}).get('features', []):
            if q['geometry']['type'].endswith('Polygon'): X.append(shapely.transform(shape(q['geometry']).buffer(0), lambda p: np.stack([(a + p[:, 0] / 4096) / n * 360 - 180, np.degrees(np.arctan(np.sinh(np.pi * (1 - 2 * (b + p[:, 1] / 4096) / n))))], 1)))
    print('vodných plôch', len(X))
    X += [Polygon(q) for q, c, _ in O['u'] if c in ('wood', 'pitch', 'playground', 'farmland', 'quarry', 'cemetery', 'stadium', 'track')] + [shapely.box(*q) for q in NIE]
    AR = {}
    for f in glob.glob(KOR + '/assets/arealy/*.json'):
        k = os.path.basename(f)[:-5]; x, y = map(int, k.split('_')); lo = (x + .5) / 2048 * 360 - 180; la = math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + .5) / 2048))))
        if not any(abs(lo - b) < .12 and abs(la - a) < .08 for a, b in OKNA.values()): continue
        d = json.load(open(f)); d['p'] = d['p'][:d.get('m', len(d['p']))]; d['m'] = len(d['p']); z = np.array(d['o'])
        for u in d['p']:
            for i, r in enumerate(u[1:]):
                r = np.array(r).reshape(-1, 2).cumsum(0) + z; z = r[-1]
                if i == 0 and len(r) > 2: X.append(Polygon(r / 2e5))
        AR[k] = [f, d, z]
    hot = None
    for m, (la, lo) in OKNA.items():
        J_ = json.load(open(K + m + '-c.json')); I = cv2.imread(K + m + '-c.jpg'); h, w = I.shape[0] // 4, I.shape[1] // 4; I = cv2.resize(I[:h * 4, :w * 4], (w, h), interpolation=cv2.INTER_AREA)
        def ras(L, c=1):
            M = np.zeros((h, w), np.uint8)
            for q in L:
                for g in getattr(q, 'geoms', [q]):
                    if g.geom_type == 'Polygon': cv2.fillPoly(M, [np.round((np.stack(t.transform(*np.array(r.coords)[:, :2].T), 1) - J_[:2]) * (1, -1)).astype(np.int32) for r in (g.exterior, *g.interiors)], c)
            return M
        bu = ras([Polygon(q[0] if isinstance(q[0][0], list) else q) for q in O['b']]); uz = cv2.dilate(bu, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (101, 101))); uz[ras(X) > 0] = 0
        if hot is not None: uz[ras([hot]) > 0] = 0
        c = ap.povrch(cv2.convertScaleAbs(I, alpha=.8), uz, bu);  # snímka mesta je svetlejšia, cesty by vyšli ako betón
        cv2.imwrite(W + m + '-plochy.png', np.uint8([[0, 0, 0], [60, 140, 70], [110, 110, 110], [190, 200, 205], [60, 110, 150]])[c]); c[(c == 1) | (c == 4)] = 0
        for i, R in ap.plochy(c):
            R = [np.stack(ti.transform(J_[0] + r[:, 0] + .5, J_[1] - r[:, 1] - .5), 1) for r in R]; p = shapely.make_valid(Polygon(R[0], R[1:]))
            for k in AR:
                x, y = map(int, k.split('_')); B = [x / 2048 * 360 - 180, (x + 1) / 2048 * 360 - 180] + [math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * q / 2048)))) for q in (y, y + 1)]; g = p.intersection(shapely.box(B[0], B[3], B[1], B[2]))
                for g in getattr(g, 'geoms', [g]):
                    if g.geom_type == 'Polygon' and g.area * KX * KY > 110: N[k].append((i, [np.array(r.coords)[:-1] for r in (g.exterior, *g.interiors)])); C[i] += g.area * KX * KY / 1e4
        c0 = [t.transform(lo, la)]; e = [ti.transform(J_[0] + a, J_[1] - b) for a, b in ((0, 0), (w, 0), (w, h), (0, h))]; hot = Polygon(e)
    for k, (f, d, z) in AR.items():
        for i, R in N[k]:
            u = [i]
            for r in R:
                a = np.round(r * 2e5).astype(int); a = a[np.any(a != np.roll(a, 1, 0), 1)]
                if len(a) > 2: u.append(np.diff(a, axis=0, prepend=z[None]).ravel().tolist()); z = a[-1]
                elif len(u) == 1: break
            if len(u) > 1: d['p'].append(u)
        if N[k]: json.dump(d, open(f, 'w'), separators=(',', ':')); print(k, 'pôvodných', d['m'], 'nových', len(d['p']) - d['m'], os.path.getsize(f) // 1024, 'kB')
    print('ha', {k: round(v, 1) for k, v in C.items()})

def zapis():
    dl = lambda lo, la: '%d_%d' % (int((lo + 180) / 360 * 2048), int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * 2048)); N = collections.defaultdict(list); C = collections.Counter()
    for q in json.load(open(J)): N[dl(q[0], q[1])].append(q)
    for f, d, L in zaznamy():
        Q_ = N.pop(os.path.basename(f)[:-5], None)
        if not Q_: continue
        b = d['b']; mam = {(X, Y): j for X, Y, j in L}; X, Y = L[-1][:2] if L else d['o']
        for lo, la, k, s, h, r, fs in Q_:
            x, y = round(lo * 1e6), round(la * 1e6); j = mam.get((x, y))
            if j is not None: b[j + 2], b[j + 4], b[j + 5], b[j + 8], b[j + 9] = k, s, fs, h, r; C['prepísané'] += 1; continue
            b += [x - X, y - Y, k, 0, s, fs, 0, 0, h, r]; X, Y = x, y; C['nové'] += 1
        json.dump(d, open(f, 'w'), separators=(',', ':'))
    print(dict(C), 'mimo dlaždíc', {k: len(v) for k, v in N.items()})
if __name__ == '__main__': {'osm': osm, 'zmeraj': zmeraj, 'plochy': plochy, 'zapis': zapis}[sys.argv[1]]()
