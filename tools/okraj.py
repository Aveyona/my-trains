#!/usr/bin/env python3
"""My Trains: okolie trate podľa skutočnosti: druh, podlažia, strecha a farby budov, ploty, múry, živé ploty, stromy, sady a kríky do 140 m od koľají.

Použitie:  python3 tools/okraj.py <raw> <cesty> assets/siet assets/okraj [orto.json alebo stromy.json]   (treba numpy a opencv)
raw, cesty = priečinky s odpoveďami Overpass (out tags geom) po štvorcoch siete; orto.json = farby striech a stromy z ortofotomozaiky (tools/orto.py)
Po každom spustení treba znova zapísať fasády: python3 tools/fasady.py
Druh budovy bez značky v mape sa odhadne podľa veľkosti, susedov a využitia územia. Ploty záhrad k trati, ktoré v mape chýbajú, sú doplnené odhadom.
Výstup (dlaždice 11): o = začiatok v 1e-6 stupňa, b = [dx, dy, druh, podlažia, strecha, farba strechy, farba stien, smer/10°], s = [dx, dy, druh stromu, mierka %], p = [druh plotu, výška dm, body...]
Údaje © prispievatelia OpenStreetMap (ODbL); stromy High Resolution Canopy Height Maps © Meta, WRI (CC BY 4.0); farby striech Ortofotomozaika SR © GKÚ Bratislava, NLC (CC BY 4.0).
"""
import collections, glob, json, math, os, random, re, sys
import cv2, numpy as np
RAW, CES, NET, OUT = sys.argv[1:5]; OR = json.load(open(sys.argv[5])) if len(sys.argv) > 5 else {'f': {}, 's': []}; FS = OR['f']; LB = OR.get('b', {}) # b = {budova: [tvar 0-5, výška odkvapu dm, výška strechy dm]} z laserového skenovania
ix = json.load(open(NET + '/index.json')); KY = 111200.0; ZO = 11
DOM, GARAZ, PANELAK, HALA, SKLAD, MASTAL, BUDA, CHATKA, SKLENIK, OBCHOD, UZITOK, KOSTOL, TRAFO, RUINA, PRISTR, VODOJEM = range(1, 17)
B2K = {'house': DOM, 'detached': DOM, 'semidetached_house': DOM, 'terrace': DOM, 'bungalow': DOM, 'residential': DOM, 'farm': DOM, 'garage': GARAZ, 'garages': GARAZ, 'apartments': PANELAK, 'dormitory': PANELAK, 'industrial': HALA, 'manufacture': HALA, 'hangar': HALA, 'sports_hall': HALA, 'riding_hall': HALA, 'warehouse': SKLAD, 'storage_tank': 0, 'barn': MASTAL, 'cowshed': MASTAL, 'stable': MASTAL, 'sty': MASTAL, 'farm_auxiliary': MASTAL, 'agricultural': MASTAL, 'shed': BUDA, 'hut': BUDA, 'container': BUDA, 'toilets': BUDA, 'outbuilding': BUDA, 'cabin': CHATKA, 'allotment_house': CHATKA, 'greenhouse': SKLENIK, 'retail': OBCHOD, 'supermarket': OBCHOD, 'kiosk': BUDA, 'mall': OBCHOD, 'commercial': UZITOK, 'office': UZITOK, 'school': UZITOK, 'kindergarten': UZITOK, 'university': UZITOK, 'college': UZITOK, 'hospital': UZITOK, 'hotel': UZITOK, 'civic': UZITOK, 'public': UZITOK, 'government': UZITOK, 'fire_station': UZITOK, 'church': KOSTOL, 'chapel': KOSTOL, 'cathedral': KOSTOL, 'monastery': UZITOK, 'service': TRAFO, 'transformer_tower': TRAFO, 'ruins': RUINA, 'collapsed': RUINA, 'roof': PRISTR, 'carport': PRISTR}
FARBY = [None, (.30, .085, .045), (.36, .14, .07), (.17, .075, .05), (.10, .06, .045), (.07, .07, .072), (.20, .20, .195), (.42, .42, .40), (.66, .66, .64), (.08, .14, .09), (.06, .11, .22), (.24, .17, .11), (.72, .66, .52), (.70, .55, .28), (.62, .36, .22), (.60, .42, .38), (.42, .56, .36), (.36, .50, .64)]
MENA = {'red': 'c0392b', 'brown': '7a4a30', 'grey': '808080', 'gray': '808080', 'white': 'f4f4f0', 'black': '303030', 'green': '4a7a4a', 'blue': '3f5f8f', 'yellow': 'e4c070', 'orange': 'd98a4a', 'beige': 'e4d8b8', 'pink': 'd9a8a0', 'maroon': '7a3030', 'silver': 'b8b8b8', 'lightgrey': 'c8c8c8', 'lightgray': 'c8c8c8', 'darkgrey': '585858', 'darkgray': '585858'}
GEN = {'picea': 0, 'abies': 14, 'pinus': 5, 'larix': 12, 'betula': 6, 'quercus': 9, 'salix': 10, 'robinia': 11, 'fagus': 16, 'carpinus': 17, 'tilia': 18, 'acer': 19, 'alnus': 20, 'sorbus': 21, 'fraxinus': 2, 'populus': 8, 'prunus': 15, 'malus': 15, 'pyrus': 15, 'juglans': 15, 'aesculus': 18, 'platanus': 19, 'thuja': 7}
def farba(t, L):
    if not t: return 0
    t = MENA.get(t.strip().lower(), t.strip().lstrip('#')); t = ''.join(c * 2 for c in t) if len(t) == 3 else t
    if not re.fullmatch('[0-9a-fA-F]{6}', t): return 0
    c = [(int(t[i:i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4)]; return min(L, key=lambda k: sum((math.sqrt(a) - math.sqrt(b)) ** 2 for a, b in zip(c, FARBY[k])))
num = lambda s: float(re.match(r'\s*(\d+(\.\d+)?)', s or '')[1]) if re.match(r'\s*\d', s or '') else 0
def dec(p):
    x = y = 0; o = []
    for k in range(0, len(p), 2): x += p[k]; y += p[k + 1]; o.append((x / 1e7, y / 1e7))
    return o
def plocha(P): return abs(sum(P[i - 1][0] * P[i][1] - P[i][0] * P[i - 1][1] for i in range(len(P)))) / 2
hs = lambda *a: random.Random(repr(a)).random()
bud, ploty, stromy = {}, {}, {}; stat = collections.Counter()
for ci, (nm, lo0, la0, *_) in enumerate(ix['c']):
    f = '%s/%s.json' % (RAW, nm)
    if not os.path.exists(f): print('chýba', nm); continue
    d = json.load(open(f))['elements']; g = '%s/%s.json' % (CES, nm); ces = json.load(open(g))['elements'] if os.path.exists(g) else []; cell = json.load(open('%s/%s.json' % (NET, nm)))
    E = [dec(e['p']) for e in cell['e']]; pts = [q for e in E for q in e]; lon0, lat0 = min(q[0] for q in pts), max(q[1] for q in pts); KX = 111412 * math.cos(math.radians((lat0 + min(q[1] for q in pts)) / 2)); M = 170; S = 1.5
    X = lambda lo: (lo - lon0) * KX + M; Y = lambda la: (lat0 - la) * KY + M; W, H = int((X(max(q[0] for q in pts)) + M) / S) + 2, int((Y(min(q[1] for q in pts)) + M) / S) + 2
    if W * H > 9e7: S = math.sqrt(W * H * S * S / 9e7); W, H = int((X(max(q[0] for q in pts)) + M) / S) + 2, int((Y(min(q[1] for q in pts)) + M) / S) + 2
    ip = lambda P: np.round(np.array(P) / S * 16).astype(np.int32)
    # využitie územia, budovy, cesty a koľaje do rastra
    LU = np.zeros((H, W), np.uint8); BI = np.zeros((H, W), np.int32); CE = np.zeros((H, W), np.uint8); KO = np.zeros((H, W), np.uint8); CV = np.zeros((H, W), np.uint8)
    def ring(e):
        if e['type'] == 'way': return [[(X(q['lon']), Y(q['lat'])) for q in e.get('geometry', []) if q]]
        return [[(X(q['lon']), Y(q['lat'])) for q in m['geometry'] if q] for m in e.get('members', []) if m.get('role') == 'outer' and m.get('geometry')]
    TU = {'residential': 1, 'industrial': 2, 'railway': 2, 'commercial': 3, 'retail': 3, 'farmyard': 4, 'allotments': 5, 'garages': 6, 'orchard': 7, 'cemetery': 8, 'garden': 9}; pol = []
    for e in d:
        t = e.get('tags', {}); u = t.get('landuse') or ('garden' if t.get('leisure') == 'garden' else None)
        if u in TU: pol += [(plocha(r), TU[u], r) for r in ring(e) if len(r) > 3]
    for a, u, r in sorted(pol, key=lambda q: -q[0]): cv2.fillPoly(LU, [ip(r)], u, shift=4)
    L = []
    for e in d:
        t = e.get('tags', {})
        if 'building' not in t or t['building'] in ('no', 'construction', 'train_station', 'demolished') or t.get('location') == 'underground': continue
        for r in ring(e):
            if len(r) < 4 or r[0] != r[-1]: continue
            P = r[:-1]; a = plocha(P)
            if a < 4 or a > 60000: continue
            xs, ys = [p[0] for p in P], [p[1] for p in P]; L.append({'id': e['id'], 't': t, 'P': P, 'a': a, 'c': ((min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2), 'm': (sum(xs) / len(xs), sum(ys) / len(ys))})
    for i, b in enumerate(L): cv2.fillPoly(BI, [ip(b['P'])], i + 1, shift=4)
    rd = []; UL = []
    for e in ces:
        t = e.get('tags', {}); G = [(X(q['lon']), Y(q['lat'])) for q in e.get('geometry', []) if q]
        if len(G) < 2 or t.get('tunnel') in ('yes', 'culvert'): continue
        h = t.get('highway'); w = {'motorway': 12, 'trunk': 12, 'primary': 9, 'secondary': 8, 'tertiary': 7, 'residential': 6, 'unclassified': 5.5, 'living_street': 5, 'service': 4.5, 'track': 3.5, 'pedestrian': 4}.get(h, 2.5) if h else (14 if t.get('waterway') == 'river' else 4)
        if t.get('natural') == 'water' and G[0] == G[-1]: cv2.fillPoly(CE, [ip(G)], 1, shift=4)
        else: cv2.polylines(CE, [ip(G)], False, 1, max(1, round((w + 1) / S)), shift=4)
        if h not in ('footway', 'path', 'cycleway', 'steps', 'pedestrian', 'bridleway'): cv2.polylines(CV, [ip(G)], False, 1, max(1, round((w + 1) / S)), shift=4)
        if h in ('residential', 'unclassified', 'service', 'tertiary', 'living_street', 'secondary', 'track', 'primary'): rd.append(G); UL += [(G, w)] if h in ('residential', 'unclassified', 'living_street', 'tertiary', 'secondary', 'primary') else []
    for p in E: cv2.polylines(KO, [ip([(X(a), Y(b)) for a, b in p])], False, 1, max(1, round(4 / S)), shift=4)
    NA = np.zeros((H, W), np.uint8)
    for q in cell.get('pl', []): P = [(X(a), Y(b)) for a, b in dec(q['p'])]; cv2.fillPoly(NA, [ip(P[0::2] + P[1::2][::-1])], 1, shift=4)
    NA = cv2.dilate(NA, np.ones((9, 9), np.uint8))
    DC = cv2.distanceTransform((CE == 0).astype(np.uint8), cv2.DIST_L2, 3) * S if rd else np.full((H, W), 99, np.float32)
    DR = cv2.distanceTransform((KO == 0).astype(np.uint8), cv2.DIST_L2, 3) * S
    at = lambda A, x, y: A[min(H - 1, max(0, int(y / S))), min(W - 1, max(0, int(x / S)))]
    # susedia: malé budovy v radoch sú garáže
    gr = collections.defaultdict(list)
    for i, b in enumerate(L): gr[int(b['c'][0] // 30), int(b['c'][1] // 30)].append(i)
    def okolo(b, R): return [j for a in range(-1, 2) for c in range(-1, 2) for j in gr.get((int(b['c'][0] // 30) + a, int(b['c'][1] // 30) + c), []) if L[j] is not b and math.dist(L[j]['c'], b['c']) < R]
    for b in L:
        t, a = b['t'], b['a']; v = t['building']; k = B2K.get(v); lev = int(round(num(t.get('building:levels')))); lz = LB.get(str(b['id'])); lev = lev or (int(round((lz[1] / 10 - .4) / 2.95)) if lz and lz[0] and lz[1] > 100 and a > 110 else 0); lu = int(at(LU, *b['m'])); n = len(b['P'])
        if t.get('ruins') == 'yes' or t.get('abandoned') == 'yes' and hs(b['id']) < .3: k = RUINA
        if t.get('power') in ('substation', 'transformer'): k = TRAFO
        if t.get('amenity') == 'place_of_worship': k = KOSTOL
        if t.get('shop') in ('supermarket', 'convenience', 'car', 'doityourself', 'furniture') and a > 90 and k in (None, UZITOK, HALA): k = OBCHOD
        if t.get('amenity') in ('school', 'kindergarten', 'hospital', 'townhall', 'clinic', 'community_centre'): k = UZITOK
        if v == 'residential' and (lev > 3 or a > 420): k = PANELAK
        if v == 'service' and a > 60: k = SKLAD
        if v in ('house', 'detached') and a < 22: k = BUDA
        if t.get('man_made') == 'water_tower' or v == 'water_tower': k = VODOJEM; lev = int(round((num(t.get('height')) or 30) / 3))
        if k is None: # druh mapa nepozná: odhad
            su = okolo(b, 9) if a < 45 else []; male = sum(12 <= L[j]['a'] < 45 for j in su)
            if a < 11: k = BUDA
            elif lu == 5: k = CHATKA if a < 70 else DOM
            elif lu == 6 or (12 <= a < 42 and male >= 2): k = GARAZ
            elif lev > 3 and not (lu in (2, 4) and a > 300): k = PANELAK
            elif a < 28: k = GARAZ if lu in (1, 3) and a > 14 and hs(b['id'], 1) < .45 else BUDA
            elif lu == 2: k = HALA if a > 260 else SKLAD if a > 60 else BUDA
            elif lu == 4: k = MASTAL if a > 110 else BUDA if a < 45 else DOM
            elif lu == 3: k = HALA if a > 900 else UZITOK if a > 160 else SKLAD
            elif a > 1100: k = HALA
            elif a > 420: k = UZITOK if lu == 1 else SKLAD
            elif a < 48: k = GARAZ if any(100 < L[j]['a'] < 320 for j in okolo(b, 26)) and hs(b['id'], 2) < .5 else BUDA
            else: k = DOM
        b['k'] = k; b['l'] = min(30, lev)
    for b in L:
        t = b['t']; rs = t.get('roof:shape', ''); s = 1 if rs == 'flat' else 3 if rs in ('hipped', 'pyramidal', 'half-hipped') else 2 if rs in ('gabled', 'gambrel', 'mansard', 'skillion', 'saltbox') else 0
        fr = farba(t.get('roof:colour'), range(1, 12)) or FS.get(str(b['id']), 0); fw = farba(t.get('building:colour'), [7, 8, 12, 13, 14, 15, 16, 17]); ar = 0
        if b['k'] in (GARAZ, HALA, SKLAD, OBCHOD, BUDA): # strana s vrátami: voľná a obrátená k ceste
            P = b['P']; cw = sum(P[i - 1][0] * P[i][1] - P[i][0] * P[i - 1][1] for i in range(len(P))) > 0; best = None
            for i in range(len(P)):
                p, q = P[i - 1], P[i]; l = math.dist(p, q)
                if l < 1.9: continue
                nx, ny = (q[1] - p[1]) / l, -(q[0] - p[0]) / l; nx, ny = (nx, ny) if cw else (-nx, -ny); mx, my = (p[0] + q[0]) / 2, (p[1] + q[1]) / 2
                blk = sum(int(at(BI, mx + nx * o, my + ny * o)) > 0 for o in (2, 3.5, 5)); c = blk * 30 + min(40, float(at(DC, mx + nx * 3, my + ny * 3))) + (abs(l - 3.2) * .8 if b['k'] == GARAZ and b['a'] < 45 else -min(l, 40) * .3)
                if best is None or c < best[0]: best = (c, math.degrees(math.atan2(ny, nx)))
            if best: ar = round(best[1] % 360 / 10) % 36 or 36
        if b['k'] == PANELAK and b['a'] < 700: # rad domov: hrebeň ide v smere susedov
            P = b['P']; best = 0
            for i in range(len(P)):
                p, q = P[i - 1], P[i]; l = math.dist(p, q)
                if l < 5: continue
                nx, ny = (q[1] - p[1]) / l, -(q[0] - p[0]) / l; mx, my = (p[0] + q[0]) / 2, (p[1] + q[1]) / 2; me = int(at(BI, *b['m'])); z = sum(int(at(BI, mx + nx * o, my + ny * o)) not in (0, me) for o in (2.5, -2.5))
                if z and l > best: best = l; ar = round(math.degrees(math.atan2(ny, nx)) % 180 / 10) or 18
        lz = LB.get(str(b['id'])) or [0, 0, 0]; s = lz[0] or s
        if b['k'] == DOM and not (b['l'] or s or fr or fw or lz[1]): stat['dom bez údajov'] += 1; continue
        stat[b['k']] += 1; bud[b['id'], round(b['c'][0]), round(b['c'][1])] = (lon0 + (b['c'][0] - M) / KX, lat0 - (b['c'][1] - M) / KY, b['k'], b['l'], s, fr, fw, ar, lz[1], lz[2])
    geo = lambda x, y: (lon0 + (x - M) / KX, lat0 - (y - M) / KY)
    def plot(kl, t, h, P):
        if len(P) > 1: ploty[kl] = (t, int(round(h * 10)), [geo(*p) for p in P])
    FT = {'wood': 2, 'panel': 2, 'wood_panel': 2, 'concrete': 3, 'metal_sheet': 4, 'corrugated_metal': 4, 'sheet_metal': 4, 'wall': 6}
    for e in d:
        t = e.get('tags', {}); b = t.get('barrier')
        if e['type'] == 'node' and t.get('natural') == 'tree':
            x, y = X(e['lon']), Y(e['lat']); ge = (t.get('genus') or t.get('species') or t.get('taxon') or '').split(' ')[0].lower(); i = GEN.get(ge); r = random.Random(e['id'])
            if i is None: i = r.choice([0, 0, 5, 14, 12]) if t.get('leaf_type') == 'needleleaved' else r.choice([18, 18, 19, 3, 2, 6, 9, 17])
            h = num(t.get('height')); stromy[e['id'], 0] = (*geo(x, y), i, int(max(35, min(150, h * 7 if h else 62 + r.random() * 50))))
        elif t.get('natural') == 'tree_row' and e['type'] == 'way':
            G = [(X(q['lon']), Y(q['lat'])) for q in e['geometry']]; r = random.Random(e['id']); i = GEN.get((t.get('genus') or t.get('species') or '').split(' ')[0].lower()); i = i if i is not None else r.choice([0, 5]) if t.get('leaf_type') == 'needleleaved' else r.choice([18, 8, 15, 19, 6, 2]); kr = 8.5 if i != 8 else 5; z = 1; nn = 0
            for p, q in zip(G, G[1:]):
                l = math.dist(p, q)
                while z < l: stromy[e['id'], nn] = (*geo(p[0] + (q[0] - p[0]) * z / l + r.uniform(-.5, .5), p[1] + (q[1] - p[1]) * z / l + r.uniform(-.5, .5)), i, int(60 + r.random() * 40)); nn += 1; z += kr * r.uniform(.8, 1.2)
                z -= l
        elif b and e['type'] == 'way':
            G = [(X(q['lon']), Y(q['lat'])) for q in e['geometry']]; h = num(t.get('height')); ty = 5 if b == 'hedge' else 6 if b in ('wall', 'retaining_wall') else FT.get(t.get('fence_type'), 1)
            if t.get('wall') == 'noise_barrier': ty, h = 3, h or 3
            plot((e['id'], 0), ty, min(5, h or {1: 1.7, 2: 1.7, 3: 2.1, 4: 2, 5: 1.7, 6: 1.1 if b == 'retaining_wall' else 1.8}[ty]), G); stat['plot'] += 1
        elif (t.get('landuse') in ('orchard', 'allotments', 'vineyard') or t.get('natural') == 'scrub'):
            u = t.get('landuse') if t.get('landuse') in ('orchard', 'allotments', 'vineyard') else 'scrub'; kr = {'orchard': 6.5, 'allotments': 13, 'vineyard': 0, 'scrub': 7.5}[u]
            if not kr: continue
            for r_ in ring(e):
                if len(r_) < 4: continue
                xs, ys = [p[0] for p in r_], [p[1] for p in r_]
                if (max(xs) - min(xs)) * (max(ys) - min(ys)) > 4e6: continue
                m = np.zeros((int((max(ys) - min(ys)) / 2) + 2, int((max(xs) - min(xs)) / 2) + 2), np.uint8); cv2.fillPoly(m, [np.round((np.array(r_) - (min(xs), min(ys))) / 2).astype(np.int32)], 1); r = random.Random(e['id']); nn = 0
                for a in np.arange(min(xs) + kr / 2, max(xs), kr):
                    for c in np.arange(min(ys) + kr / 2, max(ys), kr):
                        x, y = a + r.uniform(-.5, .5) * (1 if u == 'orchard' else kr * .9), c + r.uniform(-.5, .5) * (1 if u == 'orchard' else kr * .9)
                        if not (0 < x < W * S and 0 < y < H * S) or not m[min(m.shape[0] - 1, max(0, int((y - min(ys)) / 2))), min(m.shape[1] - 1, max(0, int((x - min(xs)) / 2)))] or at(BI, x, y) or at(BI, x + 2.5, y) or at(BI, x - 2.5, y) or at(CE, x, y) or not 5 < at(DR, x, y) < (65 if u == 'scrub' else 110): continue
                        if u == 'scrub' and r.random() < .35: continue
                        stromy[e['id'], nn] = (*geo(x, y), 4 if u == 'scrub' and r.random() < .8 else r.choice([10, 6, 11, 20]) if u == 'scrub' else 15, int((45 + r.random() * 55) if u != 'orchard' else 60 + r.random() * 25)); nn += 1
    # ploty záhrad medzi domami a traťou
    OB = {DOM, GARAZ, BUDA, CHATKA}; PR = {HALA, SKLAD, MASTAL}; KI = np.array([0] + [1 if b['k'] in OB else 2 if b['k'] in PR else 3 for b in L], np.int32); po = np.zeros((H, W), np.uint8)
    for Q, sir in [([(X(a), Y(b)) for a, b in p], 0) for p in sorted(E, key=lambda q: -len(q))] + UL: # sir > 0 = plot pozdĺž ulice
        V = [Q[0]]
        for a, b in zip(Q, Q[1:]):
            l = math.dist(a, b); m_ = max(1, int(l / 5))
            V += [(a[0] + (b[0] - a[0]) * j / m_, a[1] + (b[1] - a[1]) * j / m_) for j in range(1, m_ + 1)]
        if len(V) < 6: continue
        A = np.array(V); T = np.zeros_like(A); T[1:-1] = A[2:] - A[:-2]; T[0] = A[1] - A[0]; T[-1] = A[-1] - A[-2]; T /= np.maximum(1e-6, np.hypot(T[:, 0], T[:, 1]))[:, None]; hot = (po if not sir else np.maximum(NA, (DR > 135).astype(np.uint8)))[np.clip((A[:, 1] / S).astype(int), 0, H - 1), np.clip((A[:, 0] / S).astype(int), 0, W - 1)] > 0
        if not sir: cv2.polylines(po, [ip(Q)], False, 1, max(1, round(26 / S)), shift=4)
        for sd in (1, -1):
            N_ = np.stack([-T[:, 1], T[:, 0]], 1) * sd; n = len(A); zac = np.full(n, 2.); kon = np.full(n, -1.); bid = np.zeros(n, np.int32); ziv = ~hot
            for o in np.arange(sir / 2 + 1.6 if sir else 4., 30. if sir else 62., S):
                Pp = A + N_ * o; i, j = np.clip((Pp[:, 1] / S).astype(int), 0, H - 1), np.clip((Pp[:, 0] / S).astype(int), 0, W - 1); k = KO[i, j] > 0; zac[ziv & k] = o; ziv &= ~(k & bool(sir)); b_ = BI[i, j]; hit = ziv & (b_ > 0); kon[hit] = o; bid[hit] = b_[hit]; ziv &= ~hit; ch_ = ziv & (CE[i, j] > 0) & (CV[i, j] == 0); zac[ch_ & bool(sir)] = o; ziv &= ~(((CV if sir and o > sir / 2 + 3.4 else CE if not sir else NA)[i, j] > 0) | (NA[i, j] > 0))
            dr = np.where(bid > 0, KI[bid], 0); zac = np.maximum(zac, sir / 2 + .6) if sir else zac; vol = kon - zac; ok = (bid > 0) & (dr < (2 if sir else 3)) & (vol > (4 if sir else 9)); fo = zac + (np.where(vol > 6.5, 2.1, 1.1) if sir else np.clip(vol * .4, 4.5, 15))
            i = 0
            while i < n:
                if not ok[i]: i += 1; continue
                j = i; posl = i
                while j < n and j - posl < 7 and not hot[j]:
                    if ok[j]: posl = j
                    j += 1
                if posl - i >= 3:
                    ii = np.arange(i, posl + 1); m = ok[ii]; y_ = np.interp(ii, ii[m], fo[ii][m]); y_ = np.array([y_[max(0, q - 4):q + 5].min() for q in range(len(y_))]); y_ = np.convolve(np.pad(y_, 3, 'edge'), np.ones(7) / 7, 'valid')
                    Pp = A[ii] + N_[ii] * y_[:, None]; ci_, cj_ = np.clip((Pp[:, 1] / S).astype(int), 0, H - 1), np.clip((Pp[:, 0] / S).astype(int), 0, W - 1); zle = (KO[ci_, cj_] > 0) | (CE[ci_, cj_] > 0) | (BI[ci_, cj_] > 0) | (NA[ci_, cj_] > 0); z = 0; bb = bid[ii]
                    while z < len(ii) - 1: # každý pozemok má vlastný plot
                        w = z + 1
                        while w < len(ii) - 1 and not zle[w] and (bb[w] == bb[z] or bb[w] == 0 or w - z < 3) and w - z < 12: w += 1
                        if not zle[z] and not zle[w] and w - z >= 2:
                            r = hs(nm, sd, round(Pp[z][0] / 40), round(Pp[z][1] / 40)); pri = dr[ii][z] == 2; ty = (7 if r < .44 else 2 if r < .6 else 5 if r < .78 else 6 if r < .88 else 1) if sir else (3 if r < .5 else 1 if r < .85 else 4) if pri else (1 if r < .58 else 2 if r < .74 else 5 if r < .88 else 3 if r < .95 else 4)
                            plot((nm, 'z', len(ploty)), ty, {1: 1.55, 2: 1.4 if sir else 1.6, 3: 2.1 if pri else 1.7, 4: 1.9, 5: 1.5 if sir else 1.75, 6: 1.2, 7: 1.5}[ty], [tuple(Pp[q]) for q in list(range(z, w, 2)) + [w]] if not sir else [tuple(Pp[z] + (Pp[min(w, z + 1)] - Pp[z]) * .55)] + [tuple(Pp[q]) for q in range(z + 1, w)] + [tuple(Pp[w])]); stat['plot záhrady'] += 1
                            if not pri and not sir and kon[ii][w] > 0: # plot medzi susedmi
                                q0 = Pp[w]; dlz = min(28, kon[ii][w] - zac[ii][w] + 6 - (y_[w] - zac[ii][w])); q1 = q0 + N_[ii][w] * dlz; c0 = [at(BI, *(q0 + (q1 - q0) * s)) or at(CE, *(q0 + (q1 - q0) * s)) for s in np.linspace(0, 1, 12)]
                                cut = next((s for s, c in zip(np.linspace(0, 1, 12), c0) if c), 1)
                                if cut * dlz > 4: plot((nm, 'z', len(ploty)), 1 if r < .75 else 2, 1.5, [tuple(q0), tuple(q0 + (q1 - q0) * (cut - .05))])
                        z = w
                i = j
    if ci % 40 == 0: print(nm, ci, len(bud), len(ploty), len(stromy), flush=True)
# lesné plochy mapy ako mnohouholníky v mriežke
LG = collections.defaultdict(list); lid = set()
for f in glob.glob(RAW + '/*.json') if OR['s'] else []:
    for e in json.load(open(f))['elements']:
        t = e.get('tags', {})
        if (t.get('landuse') != 'forest' and t.get('natural') != 'wood') or (e['type'], e['id']) in lid: continue
        lid.add((e['type'], e['id']))
        for G in [e.get('geometry')] if e['type'] == 'way' else [m.get('geometry') for m in e.get('members', []) if m.get('role') == 'outer']:
            if not G or len(G) < 4: continue
            P = np.array([[q['lon'], q['lat']] for q in G if q]) * (1e4, 1.5e4); b = (P.min(0), P.max(0))
            for x in range(int(b[0][0] // 100), int(b[1][0] // 100) + 1):
                for y in range(int(b[0][1] // 100), int(b[1][1] // 100) + 1): LG[x, y].append((b, (P * 16).astype(np.float32)))
def lesy(lo, la): x, y = lo * 1e4, la * 1.5e4; return any(b[0][0] <= x <= b[1][0] and b[0][1] <= y <= b[1][1] and cv2.pointPolygonTest(P, (x * 16, y * 16), False) >= 0 for b, P in LG.get((int(x // 100), int(y // 100)), []))
# stromy z ortofotomozaiky alebo mapy výšky porastov, ktoré mapa nemá (do 3 m od známeho stromu je to ten istý)
MR = collections.defaultdict(list)
for q in stromy.values(): MR[int(q[0] / 5e-5), int(q[1] / 3.5e-5)].append(q)
for i, (lo, la, r, *v) in enumerate(OR['s']):
    a, c = int(lo / 5e-5), int(la / 3.5e-5)
    if any(math.hypot((q[0] - lo) * 73200, (q[1] - la) * KY) < 3.4 for x in (-1, 0, 1) for y in (-1, 0, 1) for q in MR.get((a + x, c + y), [])): continue
    if v and lesy(lo, la): stat['strom v lese'] += 1; continue # lesy sadí hra
    if len(v) > 1: stromy['o', i] = (lo, la, v[1], v[0]); stat['strom z laserového skenovania'] += 1; continue # výška v dm a druh: 99 listnatý, 98 ihličnatý, 97 ker
    stromy['o', i] = (lo, la, 99, int((v[0] if v else r * 2.6) * 10 + hs(lo, la) * 9)); stat['strom z diaľkového snímania'] += 1
# zápis po dlaždiciach
n2 = 2 ** ZO; dl = collections.defaultdict(lambda: {'b': [], 's': [], 'p': []}); tx = lambda lo, la: (int((lo + 180) / 360 * n2), int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * n2)); u6 = lambda v: round(v * 1e6)
for b in bud.values(): dl[tx(b[0], b[1])]['b'].append((u6(b[0]), u6(b[1]), *b[2:]))
for s in stromy.values(): dl[tx(s[0], s[1])]['s'].append((u6(s[0]), u6(s[1]), *s[2:]))
for t, h, P in ploty.values(): dl[tx(*P[0])]['p'].append((t, h, [(u6(a), u6(b)) for a, b in P]))
os.makedirs(OUT, exist_ok=True); tot = 0
for f in glob.glob(OUT + '/*.json'): os.remove(f)
for (x, y), q in sorted(dl.items()):
    ox, oy = u6(x / n2 * 360 - 180), u6(math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * y / n2))))); r = {'v': 3, 'k': int(bool(OR['s'])), 'o': [ox, oy], 'b': [], 's': [], 'p': []}
    for k in 'bs':
        a = b = 0
        for z in sorted(set(q[k])): r[k] += [z[0] - ox - a, z[1] - oy - b, *z[2:]]; a, b = z[0] - ox, z[1] - oy
    for t, h, P in q['p']:
        l = [t, h]; a = b = 0
        for u, v in P: l += [u - ox - a, v - oy - b]; a, b = u - ox, v - oy
        r['p'].append(l)
    s = json.dumps(r, separators=(',', ':')); tot += len(s); open('%s/%d_%d.json' % (OUT, x, y), 'w').write(s)
print('dlaždíc', len(dl), 'MB', round(tot / 1e6, 1), 'budov', len(bud), 'plotov', len(ploty), 'stromov', len(stromy)); print(dict(stat))
