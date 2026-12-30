#!/usr/bin/env python3
"""Stromy pri stanici Ružomberok: python3 tools/stromy-ruzomberok.py → prepíše vysadba a vlastneStromy v data/stanice/ruzomberok.json, dá sa spustiť znova.
Body sú v metroch [na východ, na sever] od 19.30925, 49.08345 ako v tools/okolie-ruzomberok.py. V plochách vlastneStromy hra nesadí nič sama, rastú tam len stromy zo zoznamu vysadba.
Miesta stromov v páse pri Váhu sú z mapy výšky porastov a z OpenStreetMap, druhy podľa opisu z verejného pohľadu z ulice (august 2025).
ODHAD: poradie druhov v páse a výšky stromov v nízkom rade. Strieborný smrek je obyčajný smrek, striebornú farbu hra nemá, namiesto tují sú úzke smreky."""
import json, math, os
F = os.path.join(os.path.dirname(__file__), '..', 'data', 'stanice', 'ruzomberok.json')
LO, LA = 19.30925, 49.08345; KX = 111320 * math.cos(math.radians(LA)); KY = 111200
G = lambda e, n: [round((LO + e / KX) * 1e7), round((LA + n / KY) * 1e7)]; M = lambda p: ((p[0] / 1e7 - LO) * KX, (p[1] / 1e7 - LA) * KY)
SMREK, VYSOKY, JASEN, JAVOR, KER, BOROVICA, BREZA, UZKY, VRBA, LIPA, HORSKY = 0, 1, 2, 3, 4, 5, 6, 7, 10, 18, 19
OKRAJ = [(-62, -62), (-52, -71), (-37, -84), (-22, -97), (-8.7, -108.7), (5, -121), (20, -134), (40, -151), (60, -167), (80, -182)]  # hrana parkoviska a nákladiska
PAS = [(-64, -60)] + [(x + 1.5, y + 1.5) for x, y in OKRAJ] + [(84, -205), (68, -222), (40, -196), (-30, -133), (-66, -92)]
ZAHRADA = [(-78, 17), (-68, 13), (-50, 20), (-50, 33), (-62, 42), (-78, 34)]
STANICA = [(-74, 2), (-66, 2), (-63, -20), (-66, -36), (-72, -34), (-75, -12)]   # pruh medzi cestou a ostrovčekom
RAD = [(-59, -71, 6, .8), (-55.7, -74.5, 10, .95), (-49.3, -80.5, 6, 1), (-43.8, -85.6, 10, 1.05), (-38.4, -91.6, 6, .95), (-32.1, -98.1, 10, 1), (-25.2, -105.1, 6, .95),
  (-1, -127.5, 6, 1), (3.6, -134, 10, .95), (10.3, -141, 6, .9), (16, -147.9, 0, .7), (21.7, -153.1, 10, 1), (26.6, -159.1, 6, .95), (32.1, -165.4, 6, 1), (37.5, -170.7, 10, 1), (42.1, -175.5, 6, .85), (48, -180.9, 10, .95), (54.7, -188.3, 6, .85), (61, -194, 6, 1), (68, -200, 10, .95), (75, -206, 6, .9)]
VZADU = [(-58.8, -84, 10, 1.45), (-48, -94.7, 6, 1.45), (-40.7, -101.5, 10, 1.5), (-34.5, -109, 6, 1.5), (-28.5, -116.3, 10, 1.55), (-21, -123, 10, 1.4), (-12.5, -131.3, 10, 1.5), (-5, -138, 6, 1.35), (.6, -146, 10, 1.5), (8, -154, 6, 1.4), (15.9, -163.2, 10, 1.5), (23.5, -170.8, 6, 1.45), (31, -177.5, 10, 1.4), (39, -185, 6, 1.35), (47, -192.5, 1, .95), (56, -201, 6, 1.35), (65, -210, 10, 1.4)]
RUSEN = [(-7.6, -119.6, SMREK, .75), (-17.6, -121.3, UZKY, .28), (-15.6, -122.6, UZKY, .3), (-13.4, -123.6, UZKY, .27)]   # strieborný smrek a tuje za rušňom
KRY = [(-52, -86, KER, .9), (-36, -96.5, KER, 1), (5, -143, KER, .9), (28, -166, KER, 1), (51, -190, KER, .9)]
ZAH = [(-64.5, 27.5, VYSOKY, 1.1), (-58.5, 25.5, BOROVICA, 1), (-68, 22.5, HORSKY, .95)]
BUS = [(-70.1, -12.1, LIPA, .9), (-69, -4.5, HORSKY, .75), (-67.3, -21, LIPA, .75), (-69.3, -29, HORSKY, .8)]
def vnutri(p, L):
    c = False
    for a, b in zip(L, L[1:] + L[:1]):
        if (a[1] > p[1]) != (b[1] > p[1]) and p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]: c = not c
    return c
V = RAD + VZADU + RUSEN + KRY + ZAH + BUS; PL = [PAS, ZAHRADA, STANICA]
A = math.radians(137); u = (math.sin(A), math.cos(A)); R = (-13.8, -109.6)   # rušeň na podstavci 10 × 3,7 m
def odRusna(x, y): dx, dy = x - R[0], y - R[1]; a, b = abs(dx * u[0] + dy * u[1]), abs(dx * u[1] - dy * u[0]); return math.hypot(max(0, a - 5), max(0, b - 1.85))
for q in V: assert odRusna(*q[:2]) >= 6, ('pri rušni', q, odRusna(*q[:2])); assert any(vnutri(q[:2], L) for L in PL), ('mimo plochy', q)
d = json.load(open(F)); d['vlastneStromy'] = [[G(*p) for p in L] for L in PL]
d['vysadba'] = [q for q in d['vysadba'] if not any(vnutri(M(q['p']), L) for L in PL)] + [{'p': G(x, y), 't': t, 's': s} for x, y, t, s in V]
json.dump(d, open(F, 'w'), ensure_ascii=False, separators=(',', ':')); print(len(V), 'stromov a kríkov,', len(d['vysadba']), 'spolu')
