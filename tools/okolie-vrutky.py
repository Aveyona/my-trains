#!/usr/bin/env python3
"""Okolie osobnej stanice Vrútky: python3 tools/okolie-vrutky.py → prepíše data/stanice/vrutky.json.
Body sú v osiach modelu src/modely/stanice/vrutky.js (u popri koľaji na juhovýchod, v od koľaje k mestu), obkreslené zo štátnej ortofotomozaiky (© GKÚ, NLC, CC BY 4.0, 2018).
Stromy: python3 tools/okolie-vrutky.py stromy snímka.jpg výšky.npy (oba súbory robí tools/kostoly/okno.py st 49.1148 18.9243 300 220), bez toho ostanú tie, čo v súbore sú.
ODHAD: lampy, lavičky, kvetináče a druhy stromov."""
import json, math, os, sys
KOR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); F = os.path.join(KOR, 'data/stanice/vrutky.json')
P0 = (18.9234281, 49.1152748); C, D = .86152, .50772; KX = 111319.5 * math.cos(math.radians(P0[1])); KY = 111250
def G(u, v): x, z = u * C - v * D, u * D + v * C; return [round((P0[0] + x / KX) * 1e7), round((P0[1] - z / KY) * 1e7)]
R = lambda L: [G(*p) for p in L]; U = lambda L: R(L + [L[0]]); AZ = round(90 + math.degrees(math.atan2(D, C)))  # azimut osi u
ASF, STR, RUZ, BEZ, BIE, TRA, BET = '#85837c', '#93918a', '#a8998c', '#b9b09c', '#d6d5cd', '#5d7a2f', '#aeaba0'
P = []; pl = lambda L, f, m='#000000': P.append({'p': U(L), 'farba': f, 'maska': m}); ci = lambda L, w, f=BIE: P.append({'p': R(L), 'farba': f, 'w': w})
def zebra(a, b, d, n):
    """prechod z a do b; pásy idú v smere osi cesty: d = ich dĺžka, os u alebo v podľa smeru chôdze"""
    q = abs(b[1] - a[1]) > abs(b[0] - a[0])
    for i in range(n):
        k = (i + .5) / n; x, y = a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k; w = math.dist(a, b) / n / 4; e, f = (d / 2, w) if q else (w, d / 2)
        pl([(x - e, y - f), (x + e, y - f), (x + e, y + f), (x - e, y + f)], BIE)
# --- parkovisko a nákladná rampa západne od stanice
pl([(-90, -3), (-46, -3), (-46, 7.5), (-84, 7.5)], BET); pl([(-84, 7.5), (-46, 7.5), (-46, -3), (-32, -3), (-32, 7), (-27, 12.5), (8, 12.5), (8, 17.5), (-74, 17.5)], ASF)
# --- ulica a priestor pred stanicou
pl([(9.8, 12.2), (31, 12.2), (31, 15.5), (45, 16), (62, 17), (71, 17.4), (97, 17.4), (108.5, 17), (109, 21.5), (128, 20.5), (131.5, 21), (133.5, 24), (142, 25), (172, 25), (250, 29), (250, 37), (205, 40), (170, 39.5), (136, 40.2), (110, 40), (97, 38), (60, 38), (46, 42), (42, 55), (43, 88), (52, 110), (28, 110), (30, 60), (30.5, 42.5), (-70, 42), (-70, 38.5), (8, 38.5), (21, 32), (31, 27), (30, 21), (16, 18)], ASF)
pl([(131, 0), (131, -2.5), (152, -2.5), (153, 8.5), (141, 9.5), (131.5, 12)], STR)                                      # stojany na bicykle za budovou
pl([(108.5, 12.4), (128.6, 12.4), (128.6, 18.4), (112, 18.4)], TRA, '#ff0000')                                          # trávnik pri východnom krídle
# --- autobusová stanica, parkovisko z dlaždíc a pešia zóna
pl([(43, 92), (55, 88), (64, 83), (76, 78), (86, 77.5), (94, 81), (98, 89), (98, 100), (94, 110), (50, 110)], ASF); ci([(62, 81), (76, 76), (87, 75.5), (96, 79.5), (100.5, 89), (100, 101), (96, 110)], 2.2, STR)
pl([(110, 40), (136, 40.2), (136, 71), (121.5, 71), (118.5, 60), (114, 49)], RUZ); pl([(121.5, 71), (136, 71), (141, 82), (150, 110), (134, 110), (128.5, 92)], BEZ)
zebra((71.5, 23), (65, 34.8), 3.4, 12); zebra((99.8, 23), (104.5, 35.2), 3.4, 12); zebra((33, 83.8), (41.5, 83.8), 3.6, 9); zebra((45.5, 89), (50, 109), 3, 18)
for u in range(136, 191, 3): ci([(u, 35.4), (u, 40)], .13)
for u in range(137, 173, 5): ci([(u, 25.4), (u, 27.6)], .13)
ci([(-52, 38.4), (8, 38.4), (21, 31.9)], .25); ci([(172, 40), (163, 48), (155, 56), (150, 66), (144, 75)], 1.2, '#a59b80')
# --- autá na miestach z leteckej snímky, zvyšok parkovísk dopĺňa hra
A = lambda u, v, a, k=0, c=0xE9E9E4: {'p': G(u, v), 'a': (AZ + a) % 360, 'k': k, 'c': c}
PA = [([(126.8, 40.6), (133, 40.6), (133, 57.6), (126.8, 57.6)], 6), ([(113.4, 41.5), (119.4, 41.5), (119.4, 50), (113.4, 50)], 3), ([(50, 31.4), (97.5, 31.4), (97.5, 37.2), (50, 37.2)], 8), ([(135.5, 34.9), (191, 34.9), (191, 40.8), (135.5, 40.8)], 10), ([(-63, 6.6), (-33, 6.6), (-33, 12.6), (-63, 12.6)], 7)]
AU = [A(47.8, 19.6, 90, 0, 0x26343B), A(53.4, 19.2, 90), A(57.9, 19.2, -90), A(155.5, 27.4, 0, 0, 0x4F7383), A(163.3, 27.4, 180, 0, 0xC0452F)]
V = []; v = lambda t, u, w, **k: V.append({'t': t, 'p': G(u, w), **k})
for u in (76, 80, 88, 92): v('kvetinac', u, 18.9, a=AZ)
for u in (33.5, 41.2): v('kvetinac', u, 16.6, a=AZ, l=1.2)
for u in (29.2, 45.6, 63.6, 98.6): v('lavicka', u, 18.6 if u > 40 else 16.8, a=AZ)
for u, w, a in ((20, 24.5, 0), (48, 24.2, 180), (86, 21.6, 180), (111, 38.8, 0), (136, 23.4, 180), (170, 41.3, 0), (118, 60, 90), (-20, 37, 180), (-50, 13.8, 0)): v('lampa', u, w, a=(AZ - 90 + a) % 360, h=8)
SA = [[(-75, -3), (-46, -9), (8, -7.4), (9, 12), (131, 12), (131, -2.5), (240, -2.5), (250, 40), (136, 41), (136, 110), (28, 110), (30, 42), (-75, 42)]]
d = {'nazov': 'Vrútky', 'zdroj': '© prispievatelia OpenStreetMap (ODbL), plochy a stromy podľa ortofotomozaiky a laserového skenovania © ÚGKK SR, GKÚ, NLC (CC BY 4.0)', 'dlazba': [], 'prechody': [], 'travniky': [], 'vysadba': json.load(open(F))['vysadba'], 'auta': AU, 'povrchy': P, 'veci': V, 'parkoviska': [{'p': U(L), 'auta': n, 'bezCiar': 1} for L, n in PA], 'vlastneStromy': [U(L) for L in SA]}
def vnutri(p, L):
    c = False
    for i in range(len(L)):
        (a, b), (e, f) = L[i - 1], L[i]
        if (b > p[1]) != (f > p[1]) and p[0] < (e - a) * (p[1] - b) / (f - b) + a: c = not c
    return c
if len(sys.argv) > 1:
    import cv2, numpy as np
    sys.path.insert(0, os.path.join(KOR, 'tools')); import letecke as Q
    t = Q.tr(); X, Y = t.transform(18.9243, 49.1148); im = cv2.imread(sys.argv[2]).astype(np.float32); H = np.load(sys.argv[3]); S = []
    UU, VV = np.meshgrid(np.arange(-75, 250, .5), np.arange(-9, 110, .5)); g = [np.array(G(0, 0)) / 1e7, np.array(G(100, 0)) / 1e7, np.array(G(0, 100)) / 1e7]; g = [np.array(t.transform(*q)) for q in g]
    E = g[0][0] + UU * (g[1] - g[0])[0] / 100 + VV * (g[2] - g[0])[0] / 100; N = g[0][1] + UU * (g[1] - g[0])[1] / 100 + VV * (g[2] - g[0])[1] / 100
    h = cv2.remap(H.astype(np.float32), (E - int(X) + 299.5).astype(np.float32), (int(Y) + 219.5 - N).astype(np.float32), cv2.INTER_LINEAR) - 382.8
    f = cv2.remap(cv2.blur(im, (9, 9)), ((E - X) * 4 + im.shape[1] / 2).astype(np.float32), ((Y - N) * 4 + im.shape[0] / 2).astype(np.float32), cv2.INTER_LINEAR); b, z, r = cv2.split(f); zel = (2 * z - r - b) / (r + z + b + 1) * 3
    s = cv2.GaussianBlur(h, (0, 0), 2); mx = cv2.dilate(s, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13))); dr = np.abs(h - cv2.GaussianBlur(h, (0, 0), 1.2)); dr = cv2.blur(dr, (9, 9))
    DOMY = [(-26, 1, 0, 12), (0, 130, -9, 12.7), (31, 97, 12, 17.6), (130.5, 180, 12, 25), (184, 224, 12, 24.5), (44, 100, 37.5, 53), (96, 128, 37, 97)]
    for j, i in zip(*np.nonzero((s == mx) & (s > 2.5) & (zel > .02) & (dr > .25))):
        u, w = float(UU[j, i]), float(VV[j, i])
        if any(a <= u <= b and c <= w <= e for a, b, c, e in DOMY) or not any(vnutri((u, w), L) for L in SA): continue
        S.append((u, w, float(h[max(0, j - 3):j + 4, max(0, i - 3):i + 4].max())))
    VY = json.loads(os.environ['DRUHY'])  # [[číslo druhu, výška v hre], …]
    d['vysadba'] = []
    for u, w, y in S: k, q = VY[int(abs(u * 7 + w * 3)) % len(VY)]; d['vysadba'].append({'p': G(u, w), 't': k, 's': round(max(.45, min(1.7, y / q)), 2)})
    print(len(S), 'stromov, výšky', sorted(round(q[2]) for q in S))
json.dump(d, open(F, 'w'), ensure_ascii=False, separators=(',', ':')); print({k: len(q) for k, q in d.items() if isinstance(q, list)})
