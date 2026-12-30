#!/usr/bin/env python3
"""Okolie stanice Ružomberok: python3 tools/okolie-ruzomberok.py → prepíše data/stanice/ruzomberok.json (nechá prechody cez koľaje a stromy mimo asfaltu).
Body sú v metroch [na východ, na sever] od 19.30925, 49.08345, obkreslené zo štátnej ortofotomozaiky (© GKÚ, NLC, CC BY 4.0, 2018); drobnosti podľa verejného pohľadu z ulice (2025 a 2026), obrázky v hre nie sú.
ODHAD: výšky lámp, kruh kvetináčov pri križovatke (stav z roku 2018), počet parkovacích miest, rozmery bufetu a rampy, podrobnosti rušňa mimo viditeľnej strany."""
import json, math, os
F = os.path.join(os.path.dirname(__file__), '..', 'data', 'stanice', 'ruzomberok.json')
LO, LA = 19.30925, 49.08345; KX = 111320 * math.cos(math.radians(LA)); KY = 111200
G = lambda e, n: [round((LO + e / KX) * 1e7), round((LA + n / KY) * 1e7)]
R = lambda L: [G(*p) for p in L]; U = lambda L: R(L + [L[0]])
M = lambda p: ((p[0] / 1e7 - LO) * KX, (p[1] / 1e7 - LA) * KY)
ASF, BUS, DLA, BIE, ZLT, TRA, STK = '#7b7972', '#6c6b66', '#a19e96', '#d6d5cd', '#c9a94a', '#5d7a2f', '#847b6a'
P = []
pl = lambda L, f, m='#000000': P.append({'p': U(L), 'farba': f, 'maska': m})
ci = lambda L, w, f=BIE: P.append({'p': R(L), 'farba': f, 'w': w})
def zebra(a, b, d, n):
    """prechod od a po b, pásy majú dĺžku d naprieč"""
    L = math.dist(a, b); u = ((b[0] - a[0]) / L, (b[1] - a[1]) / L); v = (-u[1] * d / 2, u[0] * d / 2)
    for i in range(n):
        k = (i + .5) / n * L; w = L / n / 4; c = (a[0] + u[0] * k, a[1] + u[1] * k)
        pl([(c[0] + s * u[0] * w + t * v[0], c[1] + s * u[1] * w + t * v[1]) for s, t in ((-1, -1), (1, -1), (1, 1), (-1, 1))], BIE)

# --- parkovisko a nákladisko: asfalt od križovatky po koniec skladu
pl([(-55, 1), (-53, -9), (-51.5, -22), (-54, -38), (-60, -50), (-63.5, -58), (-62, -62), (-52, -71), (-37, -84), (-22, -97), (-8.7, -108.7), (5, -121), (20, -134), (40, -151), (60, -167), (80, -182), (128, -184), (133, -168), (131, -152), (118, -139), (99, -122), (78, -101), (44, -68), (34, -58), (31, -50), (24, -52), (3, -55), (0, -52), (-10, -59), (-28, -43), (-33, -38), (-46, -26), (-50, -10)], ASF)
# štrk v páse vlečiek zapustených do plochy
ci([(18, -71), (105, -152), (128, -176)], 3, STK); ci([(25, -110), (74, -154), (98, -170), (126, -185)], 3, STK)
# --- autobusová stanica bez trávnatých klinov
pl([(-197, 74), (-183, 72), (-172, 66), (-165, 62), (-151, 59), (-119, 46), (-113, 43), (-68, 1), (-74, -6), (-75, -16), (-69, -25), (-66.5, -35), (-70, -42), (-80, -44.5), (-92, -43), (-95, -34), (-99, -30), (-129, -3), (-132, 2), (-131.5, 16), (-139, 18), (-150, 19), (-160, 25), (-170, 36), (-190, 50), (-205, 60)], BUS)
pl([(-97, -31), (-128, -4), (-131, -8), (-100, -36)], DLA)                       # nástupište pod červenou strechou
pl([(-68, 1), (-114, 43), (-121, 36), (-75, -7)], DLA)                           # nástupište pod dlhou strechou
kruh = lambda x, y, r, n=20: [(x + r * math.cos(i * 2 * math.pi / n), y + r * math.sin(i * 2 * math.pi / n)) for i in range(n)]
# tienidlo pred ostrovčekom, potom ostrovček so zeleňou
for i in range(11):
    k = i / 10; y = -12 - k * 17; ci([(-93 + k * 7, y), (-93.5 + k * 16, y - 1.2)], .45)
pl(kruh(-80, -33.8, 6.6), DLA); pl(kruh(-80, -33.8, 4), TRA, '#ff0000')
for x, a, b in ((-116, 31, 16.5), (-112.5, 28, 13), (-108, 25, 9), (-104, 20, 4.5), (-99.5, 16, .5), (-95.5, 12, -2.5), (-91.5, 9, -6.5), (-87.5, 5, -10), (-83.5, 1, -14), (-79, -3, -19)): ci([(x, a), (x + .5, b)], .14)
for x, a, b in ((-116.5, 1.5, -6), (-113, -1, -8), (-109, -4, -12), (-105.5, -7, -15), (-102, -10, -18)): ci([(x, a), (x + .3, b)], .14)
ci([(-98, -14), (-96, -18), (-95, -26), (-93.5, -39)], .14)
zebra((-133.5, 17), (-119.5, 31.5), 3, 16)
# --- dlažba pred stanicou, pri bufete a cestička k veži
D = [(-61, 9), (-55, 1), (-53, -9), (-51, -22), (-47, -26.5), (-40, -33.5), (-33, -39.5), (-25, -46), (-16, -54), (-12, -58), (-8, -61), (0, -53), (1, -51), (-6, -46), (-11, -39), (-11.5, -32), (-8, -29), (15, -30.3), (-46.5, 29), (-50, 31), (-57, 23), (-66, 12)]
pl(D, DLA); pl(kruh(-46, -46, 5.4), DLA)
ci([(-55, 1), (-53, -9), (-51, -22), (-47, -26.5), (-40, -33.5), (-33, -39.5), (-25, -46), (-16, -54), (-12, -58), (-8, -61), (0, -53)], .28, '#c4c0b6')   # žulový obrubník
# --- prechody a čiary na parkovisku
zebra((-61, -11.3), (-54, -11.3), 3.6, 7); zebra((-50.5, -24.5), (-36.5, -37.5), 2.8, 15); zebra((-35, -37), (-42.5, -44), 2.8, 8); zebra((-50, -50.5), (-60.5, -62), 3.2, 13); zebra((-68.5, 3.5), (-62.5, 9.5), 3, 6); zebra((-154, 62), (-150.5, 69), 3.4, 6)
A, B = [(-31, -46), (-4, -73), (12, -89)], [(-33.5, -48.5), (-6.5, -75.5)]
ci(A[:2], .16); ci(B, .16)
for i in range(9):
    k = i / 9; j = (i + 1) / 9; f = lambda a, b, t: (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t); ci([f(A[0], A[1], k), f(B[0], B[1], j)], .13)
Z = [(-28, -44)]                                                                   # žltý pás zastávky
for i in range(12): x, y = Z[-1]; Z.append((x + 3.1, y) if i % 2 else (x + 2.9, y - 5.6))
ci(Z, .12, ZLT)
# --- drobnosti
V = []
v = lambda t, vy, se, **k: V.append({'t': t, 'p': G(vy, se), **k})
for e, n, a in ((-52.2, -13.5, 172), (-51.2, -18, 172), (-48.4, -24, 135), (-45.6, -26.8, 135), (-42.8, -29.6, 135), (-40, -32.2, 135), (-37.2, -34.8, 135), (-15.2, -48.7, 137), (-11.6, -53.6, 137), (-9.4, -56.1, 137), (-7.9, -58.1, 137), (-5.6, -60.1, 137)): v('kvetinac', e, n, a=a)
for i in range(9): t = math.radians(60 + i * 26); v('kvetinac', -46 + 4.7 * math.cos(t), -46 + 4.7 * math.sin(t), k=1, l=.9, h=.5)
for e, n, a in ((-43.5, -14.5, 60), (-42.5, -16.4, 240), (-37, -21.4, 60), (-36, -23.3, 240), (-23.5, -33.2, 60), (-22.5, -35.1, 240)): v('lavicka', e, n, a=a)
v('zastavka', -20.5, -44.2, a=129, l=14, w=2.8); v('stanok', -12.4, -50.8, a=100, l=2.3, w=1.3, h=2.3)
v('stanok', -46.2, -4.6, a=134, l=3.6, w=2.6, h=2.6, f=0xA5321F, r=0x9A3427); v('domcek', -50.6, 1.4, a=138, l=9, w=4.6, h=2.6, s=1.5)
v('tabula', -43, -8.2, a=60, l=5.4, h=2.2, y=2.1); v('rampa', 23.5, -117, a=137, l=8, w=5.6, h=1.1)
v('rusen', -13.8, -109.6, a=137, n='U 37.006')
for e, n, a in ((-51, -11, 90), (-29.5, -36, 45), (-10, -49.5, 45)): v('lampa', e, n, a=a, h=8)
for e, n, a in ((.4, -61.6, 45), (-22.4, -62.9, 225), (-2.6, -86.6, 225), (22, -82, 225), (39, -102, 45), (58, -121, 45), (77, -139, 45), (98, -155, 45), (30, -129, 225), (54, -146.5, 225)): v('lampa', e, n, a=a, o=1)
v('lampa', 11, -56.5, a=225); v('lampa', -67.4, 32.6, a=45, h=8)
V.append({'t': 'murik', 'p': R([(-60.5, 9), (-56.8, 5), (-51.5, -3), (-49, -5.8)])}); V.append({'t': 'zabradlie', 'p': R([(-65.5, 13.6), (-72.7, 21.4), (-82, 30.5)]), 'f': 0x1F55B5})
# --- parkovacie miesta s autami (len po čiarach z leteckej snímky)
PA = [([(-56, -62.5), (-37, -46), (-9.5, -74.5), (-24, -92.5)], 20), ([(-20.5, -98), (-16.8, -93.8), (-6.7, -102.6), (-10.4, -106.8)], 3), ([(1, -116.9), (4.7, -112.7), (24.3, -130), (20.6, -134.2)], 5), ([(42.4, -77.3), (70, -103.6), (66.1, -107.7), (38.5, -81.4)], 7)]
d = json.load(open(F)); pl0 = [p for q in P[:1] for p in [[M(r) for r in q['p']]]][0]
def vnutri(p, L):
    c = False
    for a, b in zip(L, L[1:]):
        if (a[1] > p[1]) != (b[1] > p[1]) and p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]: c = not c
    return c
d['zdroj'] = '© prispievatelia OpenStreetMap (ODbL), plochy podľa ortofotomozaiky © GKÚ, NLC (CC BY 4.0), okolie podľa fotografií z Wikimedia Commons a verejných pohľadov z ulice'
d['dlazba'] = [U(D)]; d['povrchy'] = P; d['veci'] = V; d['parkoviska'] = [{'p': U(p), 'auta': n} for p, n in PA]
d['vysadba'] = [q for q in d['vysadba'] if not vnutri(M(q['p']), pl0) and not (math.dist(M(q['p']), (-56.9, .2)) < 1 or math.dist(M(q['p']), (-51.3, 3.2)) < 1)]
json.dump(d, open(F, 'w'), ensure_ascii=False, separators=(',', ':')); print(len(P), 'plôch a čiar,', len(V), 'drobností,', os.path.getsize(F), 'B')
