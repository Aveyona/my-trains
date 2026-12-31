#!/usr/bin/env python3
"""Nakladacie miesta s násypkou nad vedľajšou koľajou (assets/nasypky.json). Zoznam miest je z OpenStreetMap: lomy, bane, cementárne, obilné silá a cukrovary, ku ktorým v hre vedie vlečka.
Nástroj nájde na najbližšej vedľajšej koľaji rovný kus, kde sa stĺpy zmestia medzi susedné koľaje a vedľa je miesto na zásobník.
Výstup: [{ n názov, s stanica, d druh, p [dĺžka, šírka] * 1e7, e hrana, m metre od začiatku hrany, u [smer koľaje východ, juh], v vzdialenosť zásobníka od osi koľaje (záporná = vľavo, 0 = nie je preň miesto), h vzdialenosť hromady (0 = bez nej), k = [vľavo, vpravo] vzdialenosť stĺpov, bez = 1, keď silá kreslí model areálu }]
Použitie: python3 -I tools/nasypky.py okolie.json
  okolie.json: [[druh, [[dĺžka, šírka], …]], …] budovy (b), silá (s), cesty (c) a nástupištia (p) do 330 m od miest, z Overpass   (po novej sieti assets/siet treba spustiť znova)"""
import json, math, os, sys, collections
K = 'assets/siet/'; KY = 111200; kx = lambda la: 111320 * math.cos(math.radians(la))
MIESTA = [('Cementáreň Ladce', 'cement', 49.0334, 18.2900), ('Cementáreň Horné Srnie', 'cement', 48.99539, 18.1031), ('Cementáreň Turňa nad Bodvou', 'cement', 48.59103, 20.84139),
  ('Vápenka Žirany', 'strk', 48.38339, 18.16579), ('Vápenka Tisovec', 'strk', 48.68498, 19.94463), ('Kameňolom Slanec', 'strk', 48.65079, 21.48565), ('Kameňolom Ruskov', 'strk', 48.67707, 21.4465), ('Kameňolom Hačava', 'strk', 48.61271, 19.95963), ('Kameňolom Uľanka', 'strk', 48.80158, 19.09964), ('Kameňolom Plaveč', 'strk', 49.27291, 20.86111), ('Štrkopiesky Bytča', 'strk', 49.20638, 18.54794), ('Pieskovňa Šajdíkove Humence', 'strk', 48.65599, 17.28193), ('Kameňolom Gombasek', 'strk', 48.57781, 20.4584), ('Kameňolom Lučenec', 'strk', 48.33631, 19.65605), ('Magnezitka Lubeník', 'strk', 48.64195, 20.21669),
  ('Baňa Čáry', 'uhlie', 48.66057, 17.07424), ('Baňa Nováky', 'uhlie', 48.72008, 18.56321), ('Baňa Handlová', 'uhlie', 48.72886, 18.7539),
  ('Obilné silo Leopoldov', 'obilie', 48.43997, 17.75641), ('Obilné silo Dolný Štál', 'obilie', 47.95068, 17.74117), ('Obilné silo Dunajská Streda', 'obilie', 47.99408, 17.59966), ('Obilné silo Hontianske Tesáre', 'obilie', 48.20973, 18.9346), ('Obilné silo Hurbanovo', 'obilie', 47.87898, 18.1985), ('Obilné silo Lastovce', 'obilie', 48.52969, 21.61846), ('Obilné silo Zemianska Olča', 'obilie', 47.80656, 17.85452), ('Obilné silo Šenkvice', 'obilie', 48.30266, 17.3433), ('Obilné silo Prievidza', 'obilie', 48.76137, 18.61327), ('Obilné silo Bánovce nad Ondavou', 'obilie', 48.67225, 21.82669), ('Obilné silo Malacky', 'obilie', 48.42985, 17.02254), ('Obilné silo Galanta', 'obilie', 48.18372, 17.73287), ('Mlyn Sládkovičovo', 'obilie', 48.1981, 17.63958), ('Mlyn Šurany', 'obilie', 48.09148, 18.16263), ('Sladovňa Michalovce', 'obilie', 48.73894, 21.89773), ('Sladovňa Trnava', 'obilie', 48.36964, 17.59321), ('Obilné silo Trenčín-Zlatovce', 'obilie', 48.89977, 18.01263), ('Obilné silo Podunajské Biskupice', 'obilie', 48.12424, 17.22282),
  ('Cukrovar Sereď', 'repa', 48.27845, 17.73361), ('Cukrovar Trenčianska Teplá', 'repa', 48.94012, 18.11706)]
S = json.load(open(K + 'index.json')); E = {}; B = collections.defaultdict(list); bun = lambda x, y: (int(x * 700), int(y * 1000))
for f in os.listdir(K):
    if f == 'index.json': continue
    d = json.load(open(K + f))
    for q, e in enumerate(d['e']):
        a = b = 0; P = []
        for i in range(0, len(e['p']), 2): a += e['p'][i]; b += e['p'][i + 1]; P.append((a / 1e7, b / 1e7))
        i = d['g'] + q; E[i] = (e, P)
        for p, r in zip(P, P[1:]):
            n = max(1, int(math.hypot((r[0] - p[0]) * kx(p[1]), (r[1] - p[1]) * KY) / 40))
            for k in range(n + 1): B[bun(p[0] + (r[0] - p[0]) * k / n, p[1] + (r[1] - p[1]) * k / n)].append((i, p, r))
DEPA = [(x['p'][0] / 1e7, x['p'][1] / 1e7, max(math.hypot(*o) for o in x['o']) / 100) for x in json.load(open('assets/depa.json'))]
def blizko(x, y, r=1):
    c, d = bun(x, y); o = set()
    for i in range(-r, r + 1):
        for j in range(-r, r + 1): o.update(B.get((c + i, d + j), ()))
    return o
def bod(P, m):
    for p, r in zip(P, P[1:]):
        L = math.hypot((r[0] - p[0]) * kx(p[1]), (r[1] - p[1]) * KY)
        if m <= L and L > 0: k = m / L; return p[0] + (r[0] - p[0]) * k, p[1] + (r[1] - p[1]) * k, (r[0] - p[0]) * kx(p[1]) / L, -(r[1] - p[1]) * KY / L
        m -= L
OK = json.load(open(sys.argv[1]))
def lokalne(x, y, ux, uy, R=90):
    L = []
    for k, P in OK:
        Q = [((a - x) * kx(y), -(b - y) * KY) for a, b in P]
        if min(math.hypot(*q) for q in Q) < R + 150: L.append((k, [(X * ux + Y * uy, -X * uy + Y * ux) for X, Y in Q]))
    T = [((p[0] - x) * kx(y), -(p[1] - y) * KY, (r[0] - x) * kx(y), -(r[1] - y) * KY) for _, p, r in blizko(x, y, 2)]
    return L, [((a * ux + b * uy, -a * uy + b * ux), (c * ux + d * uy, -c * uy + d * ux)) for a, b, c, d in T]
def pretina(p, q, u0, u1, v0, v1):
    a, b = 0., 1.
    for s0, s1, lo_, hi in ((p[0], q[0], u0, u1), (p[1], q[1], v0, v1)):
        d = s1 - s0
        if abs(d) < 1e-9:
            if s0 < lo_ or s0 > hi: return False
            continue
        t, w = sorted(((lo_ - s0) / d, (hi - s0) / d)); a = max(a, t); b = min(b, w)
    return a <= b
def dnu(P, u, v):
    r = False
    for (a, b), (c, d) in zip(P, P[1:]):
        if (b > v) != (d > v) and u < (c - a) * (v - b) / (d - b) + a: r = not r
    return r
def volny(L, T, u0, u1, v0, v1, kol):
    if kol and any(pretina(p, q, u0 - kol, u1 + kol, v0 - kol, v1 + kol) for p, q in T): return False
    for k, P in L:
        if k == 's': continue
        m = {'c': 4.5, 'b': 1.5, 'p': 1}[k]
        if any(pretina(p, q, u0 - m, u1 + m, v0 - m, v1 + m) for p, q in zip(P, P[1:])) or (k != 'c' and dnu(P, (u0 + u1) / 2, (v0 + v1) / 2)): return False
    return True
O = []
for n, druh, la, lo in MIESTA:
    naj = None; H = {i for i, _, _ in blizko(lo, la, 2)}
    for i in H:
        e, P = E[i]
        if e.get('m', 0) in (1, 2) or e.get('br') or e.get('tu') or e.get('el'): continue
        L = sum(math.hypot((r[0] - p[0]) * kx(p[1]), (r[1] - p[1]) * KY) for p, r in zip(P, P[1:]))
        for m in range(14, int(L) - 13, 3):
            x, y, ux, uy = bod(P, m); d = math.hypot((x - lo) * kx(la), (y - la) * KY)
            if d > 260 or (not e.get('a') and m < 62) or (not e.get('b') and L - m < 62): continue  # za ústím musí byť miesto na vozne
            q, w = bod(P, m - 11), bod(P, m + 11)
            if not q or not w or q[2] * w[2] + q[3] * w[3] < 0.998: continue
            if any(math.hypot((a - x) * kx(y), (b - y) * KY) < r + 8 for a, b, r in DEPA): continue
            vol = {1: 99., -1: 99.}  # najbližšia iná koľaj na každej strane v páse ±9 m
            for j, p, r in blizko(x, y):
                if j == i: continue
                for k in range(11):
                    X = (p[0] + (r[0] - p[0]) * k / 10 - x) * kx(y); Y = -(p[1] + (r[1] - p[1]) * k / 10 - y) * KY; u = X * ux + Y * uy; v = -X * uy + Y * ux
                    if abs(u) < 12 and abs(v) < vol[1 if v > 0 else -1]: vol[1 if v > 0 else -1] = abs(v)
            if min(vol.values()) < 4.45: continue
            c = d + max(0, 60 - min(m, L - m)) * 0.8
            if naj and c >= naj[0]: continue
            LK, T = lokalne(x, y, ux, uy)
            if not volny(LK, T, -4, 4, -2.6, 2.6, 0): continue
            veza = min(((w, st) for st in (1, -1) for w in range(8, 27) if volny(LK, T, -6.5, 6.5, *sorted((st * (w - 3.2), st * (w + 3.2))), 2.2)), default=None)
            c += 90 if not veza else (veza[0] - 8) * 3
            if naj and c >= naj[0]: continue
            hr = 0
            if veza and druh != 'obilie' and druh != 'cement': hr = next((st * w for w in range(veza[0] + 12, veza[0] + 26) for st in [veza[1]] if volny(LK, T, -9, 9, *sorted((st * (w - 9), st * (w + 9))), 2.2)), 0)
            naj = (c, i, m, x, y, ux, uy, veza[0] * veza[1] if veza else 0, round(d), round(L), hr, vol)
    if not naj: print('NIE  ', n, len(H)); continue
    c, i, m, x, y, ux, uy, st, d, L, hr, vol = naj; s = min(S['st'], key=lambda q: math.hypot((q[1] / 1e7 - x) * kx(y), (q[2] / 1e7 - y) * KY)); ds = round(math.hypot((s[1] / 1e7 - x) * kx(y), (s[2] / 1e7 - y) * KY))
    O.append({'n': n, 's': s[0], 'd': druh, 'p': [round(x * 1e7), round(y * 1e7)], 'e': i, 'm': m, 'u': [round(ux, 5), round(uy, 5)], 'v': st, 'h': hr, 'k': [round(min(3.0, vol[-1] - 2.1), 2), round(min(3.0, vol[1] - 2.1), 2)]}); print('ok   ', n, '|', s[0], ds, 'm | hrana', i, L, 'm, na', m, '| od miesta', d, '| zásobník', st, 'hromada', hr, {k: round(v, 1) for k, v in vol.items()})
# Ladce: silá aj prestrešok nad koľajou kreslí src/modely/stavby/ladce-areal.js, násypka stojí pod prestreškom a kreslí sa bez síl (bez = 1)
for o in O:
    if o['n'] == 'Cementáreň Ladce': o.update(p=[182902941, 490337491], e=7669, m=152, u=[0.55603, -0.83116], v=8, h=0, k=[2.72, 3.0], bez=1)
json.dump(O, open('assets/nasypky.json', 'w'), ensure_ascii=False, separators=(',', ':')); print(len(O), 'miest')
