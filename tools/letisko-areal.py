#!/usr/bin/env python3
"""Budovy letísk so skutočnou výškou, tvarom strechy a farbou: údaje pre src/modely/stavby/letisko-areal.js.

Zdroje: laser DMP 1.0 (© ÚGKK SR, CC BY 4.0), Ortofotomozaika SR 2019 (© GKÚ Bratislava, NLC, CC BY 4.0), pôdorysy z assets/letiska.json (© prispievatelia OpenStreetMap, ODbL).
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py   (stačí časť, ktorá zapíše DMP1.npz a li.py, na konci smie spadnúť)
  2. python3 tools/kostoly/okno.py lztt 49.0685 20.2467 450 350; python3 tools/kostoly/okno.py lzkz 48.6725 21.2415 900 700   (výšky po 1 m hneď, snímka asi 5 minút)
  3. python3 tools/letisko-areal.py tabulka lztt     namerané výšky; python3 tools/letisko-areal.py   zapíše údaje
  4. python3 tools/letiska.py …  (z letiska.json vynechá budovy, ktoré majú model; ich pôdorysy sú v letisko-areal-podorysy.json)
"""
import json, math, os, sys
import numpy as np, cv2
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU); import letecke
W = os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/'; T = letecke.tr()
AUTO = json.load(open(TU + '/letisko-areal-okna.json'))                         # meno: [šírka, dĺžka, polomer V-Z, polomer S-J, kľúče budov], meno = letisko-poradie
OKNA = {'lztt': (49.0685, 20.2467, 450, 350), 'lzkz': (48.6725, 21.2415, 900, 700), **{k: tuple(v[:4]) for k, v in AUTO.items()}}


class Okno:
    def __init__(s, n):
        la, lo, s.rx, s.ry = OKNA[n]; s.x, s.y = map(int, T.transform(lo, la)); s.la, s.lo = la, lo; s.n = n
        s.KX = math.cos(math.radians(la)) * 111320; s.KZ = 111250
        s.Z = np.load(W + n + '.npy').astype(np.float32); s.J = cv2.imread(W + n + '.jpg'); s.J = np.zeros((8 * s.ry, 8 * s.rx, 3), np.uint8) if s.J is None else s.J

    def ll(s, e, j): return s.lo + e / s.KX, s.la - j / s.KZ                     # metre na východ a juh od stredu

    def px(s, e, j):                                                            # do pixelov výšok (1 m)
        X, Y = T.transform(*s.ll(np.asarray(e, float), np.asarray(j, float))); return np.array(X) - s.x + s.rx, s.y + s.ry - np.array(Y)

    def vz(s, e, j): a, b = s.px(e, j); return s.Z[np.clip(b.astype(int), 0, s.Z.shape[0] - 1), np.clip(a.astype(int), 0, s.Z.shape[1] - 1)]

    def fa(s, e, j): a, b = s.px(e, j); return s.J[np.clip((b * 4).astype(int), 0, s.J.shape[0] - 1), np.clip((a * 4).astype(int), 0, s.J.shape[1] - 1)]


def podorys(o, q):
    e, j = (q['p'][0] / 1e7 - o.lo) * o.KX, (o.la - q['p'][1] / 1e7) * o.KZ
    if q.get('b'): return np.array([[e + a / 10, j - b / 10] for a, b in q['b']])
    a = math.radians(q['a'] / 10); u, v = np.array([math.sin(a), -math.cos(a)]), np.array([math.cos(a), math.sin(a)]); l, w = q['l'] / 20, q['w'] / 20
    return np.array([[e, j] + u * s * l + v * t * w for s, t in ((-1, -1), (1, -1), (1, 1), (-1, 1))])


def body(P, krok=.5, od=0.):
    """body mriežky vo vnútri mnohouholníka aspoň „od“ metrov od okraja (záporné = prstenec okolo)"""
    k = 4; lo = P.min(0) - 12; hi = P.max(0) + 12; w, h = ((hi - lo) * k).astype(int) + 1; m = np.zeros((h, w), np.uint8); cv2.fillPoly(m, [((P - lo) * k).round().astype(np.int32)], 1)
    if od >= 0: m = cv2.distanceTransform(m, cv2.DIST_L2, 5) > od * k
    else: d = cv2.distanceTransform(1 - m, cv2.DIST_L2, 5); m = (d > -od * k) & (d < -od * k + 5 * k)
    s = max(1, int(krok * k)); y, x = np.nonzero(m[::s, ::s]); return np.stack([x * s / k + lo[0], y * s / k + lo[1]], 1)


def zmeraj(o, P):
    """zem, odkvap, hrebeň, smer hrebeňa a odchýlky pre jeden pôdorys"""
    K = body(P, .5, -2.); g = float(np.percentile(o.vz(*K.T), 25)); B = body(P, .5, 1.); B = B if len(B) > 8 else body(P, .5, .3); z = o.vz(*B.T); r = cv2.minAreaRect(P.astype(np.float32)); a = math.radians(r[2]); u = np.array([math.cos(a), math.sin(a)]); l, w = r[1]
    if l < w: u = np.array([-u[1], u[0]]); l, w = w, l
    v = np.array([-u[1], u[0]]); c = np.array(r[0]); t = (B - c) @ v / (w / 2); s = (B - c) @ u / (l / 2); m = float(np.median(z)); o_ = [round(float(np.mean(np.abs(z - m))), 2)]; best = (o_[0], 0, m, m)
    for i, q in ((1, t), (2, s)):
        A = np.stack([np.ones(len(q)), 1 - np.abs(q)], 1); wt = np.ones(len(q), bool)
        for _ in range(4):
            k, *_r = np.linalg.lstsq(A[wt], z[wt], rcond=None); d = np.abs(z - A @ k); wt = d < max(.4, 1.6 * np.std(d[wt]))
        e = float(np.mean(np.abs(z - A @ k))); o_.append(round(e, 2))
        if k[1] > .7 and e < best[0] * .62: best = (e, i, float(k[0]), float(k[0] + k[1]))
        k = np.polyfit(q, z, 1); e = float(np.mean(np.abs(z - np.polyval(k, q)))); o_.append(round(e, 2))
        if abs(k[0]) > .35 and e < best[0] * .6: best = (e, 2 + i if k[0] > 0 else 4 + i, float(k[1] - abs(k[0])), float(k[1] + abs(k[0])))
    return dict(g=g, t=best[1], h=best[2], r=best[3], R=[c + u * a * l / 2 + v * b * w / 2 for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))], p=[round(float(np.percentile(z, x)), 1) for x in (5, 25, 50, 75, 95)], o=o_, l=l, w=w, u=u)


def tabulka(n):
    o = Okno(n); L = next(x for x in json.load(open(TU + '/../assets/letiska.json'))['L'] if x['icao'].lower() == n or x['id'] == n.split('-')[0]); V = AUTO[n][4] if n in AUTO else None
    for q in L['prvky']:
        if q['q'] in (3, 4, 5) and (V is None or q['k'][len(L['id']):] in V):
            P = podorys(o, q); m = zmeraj(o, P); print(q['k'][len(L['id']):], '%.0fx%.0f' % (m['l'], m['w']), 'zem %.1f' % m['g'], ('plochá', 'sedlo', 'sedlo naprieč', 'pult', 'pult naprieč', 'pult', 'pult naprieč')[m['t']], 'výška %.1f' % (m['h'] - m['g']), 'hrebeň %.1f' % (m['r'] - m['g']), [round(x - m['g'], 1) for x in m['p']], m['o'])


S_, A_, T_, H_, G_ = 0, 1, 2, 3, 4   # štýl stien: búda a sklad, administratíva, terminál, hangár s vrátami, garáže
# Skupiny: kľúče pôdorysov z letiska.json (r = ručne) a ručné časti (metre na východ a juh od stredu okna). Vlastnosti: s štýl, c farba steny, f farba strechy, h výška nad zemou, r hrebeň, t tvar,
# d = strany s vrátami (svetová strana steny), od = výška, od ktorej stenu vidno (časť stojí na nižšej budove), b = len doplnok bez vlastného obrysu.
SKUPINY = {'lztt': {
    'Letisko Poprad, terminál': [('budova13', dict(s=T_, c='d9dcd9')), ('budova18', dict(s=T_, c='e3e1da')), ('budova23', dict(s=A_, c='d8d3c6')), ('budova12', dict(s=T_, c='d8d3c6', h=4.75, t=0)), ('budova22', dict(s=A_, c='d8d3c6', h=4.65, t=0)),
        ([[110.7, -43.5], [115.3, -47.4], [127.8, -33], [122.5, -28.8], [121, -30.3]], dict(s=T_, c='d8d3c6')), ([[60.5, -14.7], [76, -19.3], [79, -9], [64, -4.5]], dict(s=A_, c='d8d3c6', od=4.7)),
        ([[77.5, -24.5], [84, -27], [91.5, -33], [99, -25], [90, -17], [79.5, -17]], dict(s=A_, c='d8d3c6', od=4.8, f='c4bdb2')), ([[76.3, -17.5], [86.5, -21], [93, -25], [99.5, -31], [107.8, -20.8], [100, -14.5], [92, -10], [81.5, -5]], dict(s=A_, c='d8d3c6')),
        ([[86, -20.5], [93, -25], [98.5, -15.5], [89, -10.5]], dict(s=S_, c='9aa2a4', h=16.4, od=13.4, b=1)), ([[149, -76.5], [156.5, -71.5], [153.5, -67.5], [147, -73]], dict(s=S_, c='a9afb0', h=7.6, od=5.8, b=1)), ([[176, -84], [183, -90], [185.5, -87], [178, -81]], dict(s=S_, c='a9afb0', h=7.7, od=5.8, b=1)),
        ([[131, -35.5], [137, -41], [140, -38], [133.5, -31.5]], dict(s=T_, c='a9afb0', h=4.4)), ([[172.5, -64], [179.5, -70], [182, -67], [175, -61]], dict(s=S_, c='c9cbc8', h=3.1, b=1)), ([[153, -87], [157, -91], [160, -88], [156, -84.5]], dict(s=S_, c='c9cbc8', h=3.2, b=1)), ([[109.5, -50], [114, -53.5], [117, -50], [112.5, -46.5]], dict(s=S_, c='c9cbc8', h=3.4, b=1))],
    'Letisko Poprad, hangáre a riadiaca veža': [('hangar1', dict(s=H_, c='b9c0c0', d='VZ', f='a9b2b2')), ('hangar2', dict(s=G_, c='c6c3b8', d='J', h=7.1, t=0)), ('budova3', {}), ('budova10', {}), ('budova4', {}), ('budova6', dict(h=5.9)), ('budova8', dict(h=6.0)), ('budova21', dict(s=H_, d='J', c='d5d8d6')), ('budova20', dict(s=H_, d='J', c='c9cecd', h=7, r=8.5, t=1, f='c4c9c8')),
        ([[14.6, 3.9], [27.6, 2.2], [32.6, 45.3], [19.4, 46.8]], dict(s=A_, c='cfc8b6')), ([[16.3, 3.3], [27, 2.2], [28.2, 11.2], [17.3, 12.2]], dict(s=5, c='cfc8b6', od=15.6, h=21.4)), ([[20, 26], [25.5, 25.4], [26.3, 33.5], [20.8, 34.1]], dict(s=S_, c='b3b2aa', od=15.5, h=18, b=1)),
        ([[.5, -3.6], [39, -8], [40.5, 5.8], [1.8, 10.4]], dict(s=A_, c='cfc8b6')), ([[2.4, 27.5], [9, 26.8], [9.9, 36.6], [3.3, 37.4]], dict(s=S_)), ([[-38.5, 20], [-7.5, 16], [-7, 24], [-38, 27]], dict(s=S_, c='8fa3a8', od=7.1, h=9.5, b=1))],
    'Letisko Poprad, budovy pri ceste': [('budova19', dict(s=A_, c='e2ded2', h=3.6, t=0)), ([[-26.5, 111.5], [-10, 109.7], [-10.5, 106.5], [1.2, 105], [1.7, 108.7], [6, 108], [7.8, 120.2], [-24.5, 124]], dict(s=A_, c='e2ded2')), ('budova1', dict(f='4fb0d8', h=4.2)), ('budova2', {}), ('budova5', {}), ('budova7', dict(s=S_, h=4.1)), ('budova9', {}), ('budova11', {})],
}, 'lzkz': {
    'Letisko Košice, prílety a služby': [('budova69', dict(s=T_, c='d3d0c6', h=4.3, t=0)), ('budova86', dict(s=A_, c='cfc9ba', h=4.6, t=0)), ([[-326.5, 13.5], [-312.5, 22], [-318.5, 35.5], [-333.5, 27]], dict(s=T_, c='d3d0c6', f='6b7072')), ([[-333, 27.3], [-318, 36.8], [-330.5, 60.5], [-346, 50]], dict(s=T_, c='d3d0c6')),
        ([[-353, 74], [-344.4, 79.4], [-352.5, 93.7], [-362.5, 88]], dict(s=A_, c='cfc9ba')), ([[-307 + 5.7 * math.cos(x * math.pi / 6), 3.7 + 5.7 * math.sin(x * math.pi / 6)] for x in range(12)], dict(s=T_, c='c9cdcc', h=9.1))],
    'Letisko Košice, riadenie letovej prevádzky': [('budova26', dict(s=A_, c='dcd8cd', h=7.3, t=0)), ('budova28', dict(s=A_, c='d6d2c6')), ('budova20', dict(s=G_, d='V', c='cfd2cf')), ('budova24', dict(s=G_, d='V', c='cfd2cf')), ('budova25', dict(s=A_, c='d6d2c6')), ('budova85', {}), ('budova91', dict(s=S_, c='cfd2cf')), ('budova21', {}), ('budova22', {}), ('budova23', {}), ('budova90', {}), ('budova84', {})],
    'Letisko Košice, hasiči a technika': [('budova30', dict(s=G_, c='d5cfc0', d='SV', h=7.3, t=0)), ('budova29', dict(s=S_, h=3.4, t=0)), ('budova50', {}), ('budova61', dict(h=3.8, t=0))] + [('budova%d' % i, dict(s=G_, d='JV') if i in (47, 66, 63) else dict(h=4.1, t=0) if i == 75 else {}) for i in (31, 77, 68, 74, 75, 39, 48, 59, 63, 47, 66, 51, 52, 42, 41, 36, 70, 33, 43, 62, 46)],
    'Letisko Košice, hangár a dielne': [('hangar2', dict(s=H_, c='c9cfd1', d='V'))] + [('budova%d' % i, {}) for i in (60, 67, 38, 40, 45, 55, 49, 73, 72, 54, 35)],
    'Múzeum letectva Košice': [('budova32', dict(s=S_, c='d9d9d4', t=7, h=6, r=11.6)), ('budova71', dict(s=H_, d='V', c='b8bfc0'))] + [('budova%d' % i, {}) for i in (58, 37, 57, 44, 53, 65, 64, 34, 83)],
    'Letisko Košice, severné budovy': [('budova81', dict(s=H_, d='J', c='c9cfd1')), ('budova82', dict(s=H_, d='S', c='c9cfd1')), ('budova79', dict(h=3.4, t=0)), ('budova80', dict(h=5.2, t=0))],
    'Letisko Košice, východný areál': [('hangar1', dict(s=H_, d='J', c='c2c8c6'))] + [('budova%d' % i, dict(h=3.5, t=0) if i in (12, 13, 87) else {}) for i in (6, 7, 8, 9, 10, 11, 12, 13, 87)],
}}


def smer(L, q):
    """svetová strana, na ktorú má hangár vráta: k najbližšej ploche, rolovačke alebo dráhe"""
    K = math.cos(math.radians(q['p'][1] / 1e7)) * 111320; best = (1e9, 0, 0)
    for r in L['prvky']:
        if r['q'] > 2: continue
        a = math.radians(r['a'] / 10); e, n = (r['p'][0] - q['p'][0]) / 1e7 * K, (r['p'][1] - q['p'][1]) / 1e7 * 111250; l, w = r['l'] / 20, r['w'] / 20; u = (math.sin(a), math.cos(a)); t = max(-l, min(l, -(e * u[0] + n * u[1]))); x, y = e + u[0] * t, n + u[1] * t; v = (u[1], -u[0]); t = max(-w, min(w, -(x * v[0] + y * v[1]))); x, y = x + v[0] * t, y + v[1] * t
        d = math.hypot(x, y); best = min(best, (d, x, y))
    return best[1], best[2]


def urovne(o, P, m, w, q):
    """jedna budova: základ a vyššie časti, ktoré laser vidí na jej streche"""
    A = m['l'] * m['w']; h0 = (q['h'] or 40) / 10; B = body(P, .5, .8); z = o.vz(*B.T) - m['g'] if len(B) > 6 else np.array([h0]); md = float(np.median(z)); stromy = A < 260 and m['t'] == 0 and np.percentile(z, 75) - np.percentile(z, 25) > 2.2
    if md < 1.9 or md > 45 or o.Z[0, 0] == 0 and not o.Z.any(): return [(None, {**w, 'h': w.get('h', h0), 't': 0})]                 # novšia budova než laser: výška z mapy
    if stromy or md > 12 and A < 120 and q['q'] != 5: return [(None, {**w, 'h': w.get('h', min(4., md)), 't': 0})]                 # korunu stromu nad strechou nebrať
    if m['t'] or 'h' in w or q['q'] == 5 or A < 150: return [(None, w)]
    u = m['u']; v = np.array([-u[1], u[0]]); c = P.mean(0); K = body(P, .5, .3); zk = o.vz(*K.T) - m['g']; x, y = (K - c) @ u, (K - c) @ v; x0, y0 = x.min(), y.min(); N = (int((y.max() - y0) * 2) + 2, int((x.max() - x0) * 2) + 2); G = np.zeros(N, np.float32); M = np.zeros(N, np.uint8); i, j = ((y - y0) * 2).round().astype(int), ((x - x0) * 2).round().astype(int); G[i, j] = zk; M[i, j] = 1; G = cv2.medianBlur(np.where(M > 0, G, cv2.dilate(G, np.ones((3, 3)))), 5); M = cv2.morphologyEx(M, cv2.MORPH_CLOSE, np.ones((3, 3)))
    zz = G[M > 0]; hs, hr = np.histogram(zz, np.arange(1.5, 40, .5)); ok = [k for k in range(len(hs)) if hs[max(0, k - 1):k + 2].sum() > .1 * len(zz)]
    if not ok: return [(None, w)]
    zaklad = float(np.median(zz[np.abs(zz - hr[ok[0]] - .25) < .8])); von = [(None, {**w, 'h': round(zaklad, 2), 't': 0})]; R = ((G > zaklad + 1.3) & (M > 0)).astype(np.uint8); R = cv2.morphologyEx(R, cv2.MORPH_OPEN, np.ones((5, 5)))
    for prah in range(2):
        k, LB, S, _ = cv2.connectedComponentsWithStats(R, connectivity=4); nove = np.zeros_like(R)
        for c_ in sorted(range(1, k), key=lambda a: -S[a][4])[:6]:
            X, Y, sw, sh, pl = S[c_]
            if pl < 60: continue
            zc = G[LB == c_]; hh = float(np.median(zc))
            if hh > w.get('mx', 99): continue
            if hh > zaklad + 14 and A < 2500 and pl < 300: continue
            if pl < .72 * sw * sh:                                              # nepravidelný tvar: obrys zjednodušený na rohy
                kt, _ = cv2.findContours((LB == c_).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE); T_ = cv2.approxPolyDP(max(kt, key=cv2.contourArea), 3.5, True)[:, 0]
                if len(T_) < 4: continue
            else: T_ = np.array([[X, Y], [X + sw, Y], [X + sw, Y + sh], [X, Y + sh]])
            von.append(([(c + u * (a / 2 + x0) + v * (b / 2 + y0)).tolist() for a, b in T_], {**{a: b for a, b in w.items() if a in 'scf'}, 's': w.get('s', S_) if pl > 320 else S_, 'od': round(zaklad if not prah else zaklad + 1, 2), 'h': round(hh, 2)})); nove |= ((LB == c_) & (G > hh + 1.6)).astype(np.uint8)
        R = cv2.morphologyEx(nove, cv2.MORPH_OPEN, np.ones((5, 5)))
        if not R.any(): break
    return von


# ručné úpravy automatických skupín: letisko → kľúč budovy → vlastnosti ako v SKUPINY (None = nekresliť, kreslí ju ručný model)
RUCNE = {'bratislava': {'budova1': None, 'budova23': None, 'budova64': dict(s=A_, h=5.9, t=0), 'budova13': dict(s=T_, mx=15), 'budova16': dict(mx=13), 'budova15': dict(s=T_), 'budova14': dict(s=T_), 'hangar3': dict(d='J'), 'hangar4': dict(s=G_, d='J')},
    'lzzi': {'budova4': dict(s=T_), 'budova6': dict(s=A_, f='2f5a92'), 'hangar1': dict(d='Z'), 'hangar2': dict(d='Z'), 'hangar3': dict(d='Z'), 'hangar4': dict(d='V'), 'hangar5': dict(d='V')},
    'lzpp': {'budova12': dict(s=T_), 'budova9': dict(s=A_, mx=16), 'budova1': dict(s=G_, mx=8), 'budova7': dict(s=G_, mx=8), 'budova6': dict(s=H_, d='S'), 'budova11': dict(s=H_, d='Z'), 'budova26': dict(s=A_, mx=13), 'budova59': dict(mx=5), 'budova48': dict(mx=5)},
    'lzsl': {'budova4': dict(s=T_), 'budova9': dict(s=A_), 'budova8': dict(s=H_, d='Z'), 'budova63': dict(s=H_, d='Z'), 'budova11': dict(s=H_, d='Z'), 'budova102': dict(h=3.4, t=0), 'budova37': dict(s=A_), 'budova10': dict(s=A_),
        'budova36': dict(s=H_, d='Z'), **{'budova%d' % b: dict(s=H_, ob=1) for b in (41, 50, 29, 52, 28, 19, 49, 45, 18, 48, 38)}},
    'lzpw': {'hangar2': dict(ot=1), 'budova17': dict(s=6)},
    'lztn': {'budova15': dict(h=3.2, t=0), 'budova74': dict(h=3.2, t=0), 'budova1': dict(s=A_)},
    'lzdn': {'budova2': dict(hg=1)},
    'lzjs': {'budova1': dict(hg=1)},
    'lzkc': {'budova2': dict(hg=1)},
    'lzni': {'budova2': dict(hg=1)},
    'lznz': {'budova2': dict(s=6), 'budova3': dict(hg=1)},
    'lzoc': {'budova3': dict(hg=1)},
    'lzsv': {'budova2': dict(hg=1), 'budova3': dict(hg=1)},
    'lzsk': {'budova2': dict(hg=1), 'budova3': dict(hg=1)},
    'lztr': {'budova3': dict(hg=1), 'budova8': dict(hg=1)},
    'lzlu': {'budova6': None, 'budova1': dict(s=A_), 'budova25': dict(h=3.2, t=0), 'budova2': dict(hg=1), 'budova4': dict(hg=1), 'budova5': dict(hg=1)},
    'krakovany': {'budova1': dict(hg=1), 'budova2': dict(hg=1), 'budova3': dict(hg=1)},
    'mirkovce': {'budova1': dict(hg=1)},
    'kamennymost': {'budova1': dict(hg=1), 'budova3': dict(hg=1)},
    'janovalehota': {'budova1': dict(hg=1)},
    'tekovskyhrad': {'budova1': dict(hg=1)},
    'lzmc': {'budova49': dict(s=A_, mx=12), 'budova14': dict(s=A_), 'budova57': dict(h=3.4, t=0), 'hangar2': dict(ob=1), 'hangar3': dict(ob=1), 'hangar4': dict(ob=1), 'budova23': dict(s=H_, ob=1)}}
# ručne pridané časti automatických okien (v mape chýbajú): okno → [mnohouholník, vlastnosti]
_ba = lambda e, j, a, b, **w: ([[e + x * .697 + y * .717, j - x * .717 + y * .697] for x, y in ((-a, -b), (a, -b), (a, b), (-a, b))], dict(s=T_, c='d9dcd9', **w))
NAVYSE = {'bratislava-0': [_ba(264.5, 141.2, 66, 5, h=9.7), _ba(318.5, 79, 17, 2.2, h=9.9, od=5.2), _ba(297, 118, 9, 4.5, h=6.2), _ba(272, 144, 9, 4.5, h=6.2), _ba(246, 173, 9, 4.5, h=6.2), _ba(214, 194.5, 11, 6.5, h=6.2),
    *([[[e - 4.2, j - 7.2], [e + 9.5, j + 6.2], [e + 6.3, j + 9.4], [e - 7.4, j - 4]], dict(s=T_, c='d9dcd9', h=9.7, od=5)] for e, j in ((297.5, 84), (273, 109.5), (261, 121.5), (244.5, 138), (219.5, 165)))]}


def automat(n, L, Q):
    """skupiny z okna n: časti do 330 m, štýl steny podľa druhu, výšky a plochy"""
    o = Okno(n); U = RUCNE.get(L['id'], {}); B = []
    for k in AUTO[n][4]:
        if k not in Q or k in U and U[k] is None: continue
        q = Q[k]; P = podorys(o, q); m = zmeraj(o, P); A = m['l'] * m['w']; v = float(np.median(o.vz(*body(P, .5, .5).T))) - m['g']; w = {}; men = (q.get('n') or '').lower()
        if q['q'] == 3 or U.get(k, {}).get('hg'): dx, dy = smer(L, q); w = dict(s=H_, c='c6cdcf', d=('V' if dx > 0 else 'Z') if abs(dx) > abs(dy) else ('S' if dy > 0 else 'J'), vx=(dx, -dy))
        elif q['q'] == 5: w = dict(s=6, c='dcd8cd')
        elif 'termin' in men or 'odbav' in men: w = dict(s=T_, c='d9dcd9')
        elif v > 6 and 9 < m['w'] < 24: w = dict(s=A_)
        elif A > 380: w = dict(s=G_)
        w.update({a: b for a, b in U.get(k, {}).items() if a != "hg"}); B.append((k, q, P, m, w))
    for co, w in NAVYSE.get(n, []): P = np.array(co); B.append((co, None, P, None, w))
    if not B: return o, []
    C = np.array([b[2].mean(0) for b in B]); cas = [list(range(len(B)))]
    while True:                                                                 # priveľkú časť rozdelí naprieč dlhším smerom v najväčšej medzere
        i = next((i for i, g in enumerate(cas) if max(np.ptp(C[g], 0)) > 330), None)
        if i is None: break
        g = cas.pop(i); ax = int(np.argmax(np.ptp(C[g], 0))); g.sort(key=lambda a: C[a][ax]); d = [(C[g[a + 1]][ax] - C[g[a]][ax]) * (1 - abs((C[g[a]][ax] - C[g[0]][ax]) / np.ptp(C[g], 0)[ax] - .5)) for a in range(len(g) - 1)]; a = int(np.argmax(d)) + 1; cas += [g[:a], g[a:]]
    von = []
    for g in cas:
        K = []
        for i in g:
            k, q, P, m, w = B[i]; vx = w.pop('vx', None)
            if q is None: K.append((k, w)); continue
            if vx: u = m['u']; v = np.array([-u[1], u[0]]); N_ = max([u, -u, v, -v], key=lambda a: a @ np.array(vx)); w['d'] = ('V' if N_[0] > 0 else 'Z') if abs(N_[0]) > abs(N_[1]) else ('J' if N_[1] > 0 else 'S')
            for co, x in urovne(o, P, m, w, q): K.append((k if co is None else co, x if co is None else {**x, 'zk': k}))
        von.append(K)
    return o, von


def zapis():
    global HOTOVE; HOTOVE = set(json.load(open(TU + '/letisko-areal-podorysy.json')))  # letiská, ktoré už model majú, sa vyrobia vždy
    LJ = json.load(open(TU + '/../assets/letiska.json'))['L']; von = []; hotove = {}; dm = lambda x: round(float(x) * 10)
    poc = {}
    for n in [*SKUPINY, *(k for k in AUTO if os.path.exists(W + k + '.npy') and (os.path.exists(W + k + '.jpg') or '--bez-snimok' in sys.argv) and (len(sys.argv) < 2 or {'vsetko', k.split('-')[0]} & set(sys.argv) or k.split('-')[0] in HOTOVE))]:
        L = next(x for x in LJ if x['icao'].lower() == n or x['id'] == n.split('-')[0]); Q = {q['k'][len(L['id']):]: q for q in L['prvky']}; hotove.setdefault(L['id'], [])
        ST = TU + '/letisko-areal-podorysy.json'; DS = json.load(open(ST)) if os.path.exists(ST) else {}     # letiska.py tieto budovy vynecháva, pôdorysy preto ostávajú tu
        for q in DS.get(L['id'], []): Q.setdefault(q['k'][len(L['id']):], q)
        if n in SKUPINY: o = Okno(n); SK = SKUPINY[n]
        else:
            o, cs = automat(n, {**L, 'prvky': list(Q.values())}, Q); SK = {}
            for K in cs: poc[L['id']] = poc.get(L['id'], 0) + 1; SK['Letisko %s, budovy %d' % (L['n'], poc[L['id']])] = K
        for meno, CA in SK.items():
            K = []
            for i, (co, w) in enumerate(CA):
                P = podorys(o, Q[co]) if isinstance(co, str) else np.array(co, float); m = zmeraj(o, P); zk = next((k for k in K if k.get('kl') == w.get('zk')), None) if 'zk' in w else None
                if isinstance(co, str): hotove[L['id']].append(Q[co])
                t = w.get('t', m['t']); obd = cv2.contourArea(P.astype(np.float32)) / (m['l'] * m['w']); g = zk['g'] if zk else m['g'] if 'od' not in w else min(k['g'] for k in K)
                if (w.get('h') and 't' not in w and 'r' not in w) or (t and obd < .9 and t != 7 and not w.get('ot')): t = 0
                h = g + w['h'] if 'h' in w else m['h'] if t else float(np.median(o.vz(*body(P, .5, .8).T))); r = g + w['r'] if 'r' in w else m['r']
                if t: P = np.array(m['R'])
                # obdĺžnik: hrebeň alebo nižšia hrana pultu ide od rohu 0 k rohu 1
                if t in (2, 4, 6): P = np.roll(P, -1, 0)
                if t in (5,): P = np.roll(P, -2, 0)
                if t == 4: P = np.roll(P, -2, 0)
                if t in (3, 4, 5, 6): t = 3
                if t == 2: t = 1
                if w.get('ob') and t == 1: t = 2; h -= 1.7; r -= .5                 # oblúk namiesto sedla
                B = body(P, .5, 1.2); f = w.get('f') or '%02x%02x%02x' % tuple(int(min(255, max(0, x))) for x in np.median(o.fa(*(B if len(B) > 3 else body(P, .5, .2)).T), 0)[::-1] * ((1.09, .98, 1.0) if n == 'lztt' else (1, .98, 1)))
                s = w.get('s', A_ if h - g > 6 and m['w'] > 9 else S_); K.append(dict(kl=co if isinstance(co, str) else '', P=P, t=t, h=h, r=r, g=g, f=f, s=s, c=w.get('c', ''), d=w.get('d', ''), od=w.get('od', 0), b=w.get('b', 0), a=math.atan2(m['u'][1], m['u'][0]), A=m['l'] * m['w']))
            X = np.concatenate([k['P'] for k in K]); c = (X.min(0) + X.max(0)) / 2; ua = max(K, key=lambda k: k['A'])['a']; R = np.array([[math.cos(ua), math.sin(ua)], [-math.sin(ua), math.cos(ua)]]); nm = round(float(np.median([k['g'] for k in K])), 1); O = []; C = []; Y = []
            for k in K:
                q = (k['P'] - c) @ R.T; x, z = q[:, 0], q[:, 1]
                if (x * np.roll(z, -1) - np.roll(x, -1) * z).sum() > 0: q = q[::-1] if k['t'] not in (1, 2, 3) else q[[1, 0, 3, 2]]
                O.append([[dm(v) for p in q for v in p], k['t'], dm(k['h'] - nm), dm(k['r'] - nm), dm(k['g'] - nm), k['f'], k['s'], k['c'], k['d'], dm(k['od']), ] )
                if k['b'] or k['od']: continue
                m = cv2.moments(q.astype(np.float32)); B = body(q, .5, .8); v = B[np.argmin(np.hypot(*(B - q.mean(0)).T))]; Y.append([dm(v[0]), dm(v[1])])
                lo, hi = q.min(0), q.max(0)                                     # obdĺžniky na náraz v osiach skupiny
                if cv2.contourArea(q.astype(np.float32)) > .9 * np.prod(hi - lo): C.append([dm(lo[0]), dm(hi[0]), dm(lo[1]), dm(hi[1])]); continue
                sx = 3.; B = body(q, .5, .1)
                for a in np.arange(lo[0], hi[0], sx):
                    T_s = B[(B[:, 0] >= a) & (B[:, 0] < a + sx)]
                    if len(T_s) > 3: C.append([dm(a), dm(min(a + sx, hi[0])), dm(np.percentile(T_s[:, 1], 8)), dm(np.percentile(T_s[:, 1], 92))])
            lo, la = o.ll(*c); von.append({'n': meno, 'c': [round(float(x), 1) for x in c], 'p': [round(lo * 1e7), round(la * 1e7)], 'a': round(ua, 4), 'nm': nm, 'K': O, 'C': C, 'S': Y}); print(meno, 'nm', nm, 'častí', len(K), 'rozsah', (X.max(0) - X.min(0)).round())
    F = TU + '/../src/modely/stavby/udaje-letisko-areal.js'
    open(F, 'w').write('// Vytvára tools/letisko-areal.py z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a pôdorysov © prispievatelia OpenStreetMap (ODbL). Neupravovať ručne.\n// K = [pôdorys x, z v dm, tvar strechy (0 plochá, 1 sedlo, 2 oblúk s čelnými stenami, 3 pult, 7 ihlan), odkvap, hrebeň, zem (dm nad nm), farba strechy, štýl steny, farba steny, strany s vrátami, odkiaľ stenu vidno], C = obrysy na náraz, S = domy z mapy na skrytie\nexport const O = [\n' + ',\n'.join(json.dumps(x, ensure_ascii=False, separators=(',', ':')) for x in von) + '\n];\n'); print(os.path.getsize(F), 'B')
    for i, U in RUCNE.items():
        if i in hotove and i not in SKUPINY: PR = {q['k']: q for q in [*next(x for x in LJ if x['id'] == i)['prvky'], *DS.get(i, [])]}; hotove[i] += [PR[i + k] for k, v in U.items() if v is None]
    KQ = {q['k']: q for q in [*next(x for x in LJ if x['id'] == 'kosice')['prvky'], *json.load(open(ST))['kosice']]}; hotove['kosice'] += [KQ[k] for k in ('kosicebudova27', 'kosicebudova78')]                # oblúkový terminál a veža sú ručne v letisko-areal.js
    json.dump(hotove, open(ST, 'w'), separators=(',', ':'))


if __name__ == '__main__':
    if sys.argv[1:2] == ['tabulka']: tabulka(sys.argv[2])
    else: zapis()
