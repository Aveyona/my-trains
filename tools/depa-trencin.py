#!/usr/bin/env python3
"""Tri rušňové depá v lese pri Trenčíne (vlečka pri Kubrej): python3 -I tools/depa-trencin.py [zapis]. Druhé spustenie nič nepridá.
Pôdorysy hál sú z OpenStreetMap (© prispievatelia, ODbL). V skutočnosti stoja haly 2 až 14 m vedľa koľají, preto je NAŠA ÚPRAVA: štyri haly sú rozšírené nad priľahlé koľaje a do piatej ( lesné depo ) je predĺžená slepá koľaj 5930.
V assets/depa.json: d = vlastné meno depa ( kupuje sa pod ním, nie pod stanicou ), lr = 1: z depa sa vychádza len s rušňom, bez vozňov, les = plochy lesa, ktoré v mape chýbajú.
Po zapis: python3 -I tools/depa-kontrola.py Trenčín zapis; python3 -I tools/depa-vysky.py; python3 tools/depa-predaj.py; node tools/zastavenia.mjs a VERZIA v src/zastavenie.js."""
import json, math, os, sys
KOR = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ZAPIS = 'zapis' in sys.argv
VOLNE = 2.7  # m od osi krajnej koľaje po stenu
# meno depa, štyri rohy haly ( lon, lat × 1e7 ), koľaje v hale
HALY = [('Dolné depo pri Trenčíne', [[180733472, 488870168], [180739654, 488871970], [180740292, 488871022], [180734110, 488869220]], [5876, 5877]),
        ('Dolné depo pri Trenčíne', [[180749570, 488874777], [180755750, 488876555], [180756362, 488875634], [180750181, 488873856]], [5870, 5878]),
        ('Lesné depo pri Trenčíne', [[180781042, 488796853], [180780290, 488802189], [180782610, 488802331], [180783363, 488796994]], [5930]),
        ('Horné depo pri Trenčíne', [[180756692, 488776741], [180753305, 488781054], [180754980, 488781624], [180758366, 488777311]], [5918]),
        ('Horné depo pri Trenčíne', [[180746574, 488787734], [180741711, 488791492], [180743258, 488792359], [180748121, 488788602]], [5918])]
# les okolo dolného depa: mapa tam má len plochu železnice bez porastu, na leteckej snímke ( ortofotomozaika 2017, © GKÚ, NLC ) je súvislý les až po koľaje
LES = [[[180725214, 488872998], [180737592, 488876655], [180748378, 488880445], [180749293, 488886367], [180762594, 488894367], [180763530, 488893519], [180765164, 488893072], [180767303, 488893965], [180769038, 488892260], [180776501, 488890213], [180777670, 488889153], [180774235, 488886695], [180779144, 488878179], [180772592, 488875991], [180763750, 488875565], [180759425, 488879736], [180756901, 488878144], [180726948, 488869262]]]
KX = 111320 * math.cos(math.radians(48.88)) / 1e7; KY = 111200 / 1e7; S = {}
for n in ('-13_2', '-13_3'): j = json.load(open(f'{KOR}/assets/siet/{n}.json')); S[n] = j
def hrana(g):
    for n, j in S.items():
        if 0 <= g - j['g'] < len(j['e']): return n, j['e'][g - j['g']]
def tvar(e):
    x = y = 0; P = []
    for k in range(0, len(e['p']), 2): x += e['p'][k]; y += e['p'][k + 1]; P.append((x, y))
    return P
dlz = lambda P: sum(math.hypot((b[0] - a[0]) * KX, (b[1] - a[1]) * KY) for a, b in zip(P, P[1:]))

# lesné depo: koľaj rovno po osi haly, spolu o 2,5 vzorky výšky dlhšia, aby doterajší profil ostal presne taký istý; v hale je vodorovná
n30, e = hrana(5930); P = tvar(e); L = dlz(P); zmena = False
if len(e['h']) == 8 and 'b' not in e:
    R = HALY[2][1]; kr = L / 7; c = [(R[0][0] + R[3][0]) / 2, (R[0][1] + R[3][1]) / 2]; a = P[-1]; d = math.hypot((c[0] - a[0]) * KX, (c[1] - a[1]) * KY); D = 2.5 * kr; m = 10
    assert d > D + 2, (d, D)
    Q = [(round(a[0] + (c[0] - a[0]) * D / d * k / m), round(a[1] + (c[1] - a[1]) * D / d * k / m)) for k in range(1, m + 1)]; o = P[-1]
    for q in Q: e['p'] += [q[0] - o[0], q[1] - o[1]]; o = q
    v = [e['h'][0]]
    for h in e['h'][1:]: v.append(v[-1] + h)
    w = [v[0]]
    for x, y in zip(v, v[1:]): w += [round((x + y) / 2), y]
    w += [v[-1]] * 5; e['h'] = [w[0]] + [y - x for x, y in zip(w, w[1:])]; zmena = True; print('koľaj 5930 predĺžená z', round(L, 1), 'na', round(dlz(tvar(e)), 1), 'm')

F = KOR + '/assets/depa.json'; DE = json.load(open(F)); mam = {tuple(q['p']) for q in DE}; pr = 0
for meno, R, K in HALY:
    x0 = sum(q[0] for q in R) / 4; y0 = sum(q[1] for q in R) / 4; M = lambda p: ((p[0] - x0) * KX, (p[1] - y0) * KY); A = [M(q) for q in R]
    s = [math.dist(A[0], A[1]), math.dist(A[1], A[2])]; i = 0 if s[0] > s[1] else 1; u = ((A[i + 1][0] - A[i][0]) / s[i], (A[i + 1][1] - A[i][1]) / s[i]); n = (-u[1], u[0]); l = s[i] / 2; w = s[1 - i] / 2; O = []
    for g in K:
        T = [M(p) for p in tvar(hrana(g)[1])]
        for a, b in zip(T, T[1:]):
            for k in range(21):
                p = (a[0] + (b[0] - a[0]) * k / 20, a[1] + (b[1] - a[1]) * k / 20)
                if abs(p[0] * u[0] + p[1] * u[1]) < l + 1: O.append(p[0] * n[0] + p[1] * n[1])
    v0, v1 = min(-w, min(O) - VOLNE), max(w, max(O) + VOLNE)
    B = [(x0 + (u[0] * a + n[0] * b) / KX, y0 + (u[1] * a + n[1] * b) / KY) for a, b in ((-l, v0), (l, v0), (l, v1), (-l, v1))]; p = [round(sum(q[0] for q in B) / 4), round(sum(q[1] for q in B) / 4)]
    print(meno, p, '%.0f × %.0f m, pôvodne šírka %.0f m' % (2 * l, v1 - v0, 2 * w), K)
    if tuple(p) in mam: continue
    DE.append({'s': 'Trenčín', 'd': meno, 'lr': 1, 'p': p, 'h': 5, 'o': [[round(a) - p[0], round(b) - p[1]] for a, b in B], 'e': K, **({'les': LES} if pr == 0 else {})}); pr += 1
print('nových hál', pr)
if ZAPIS:
    if zmena:
        open(f'{KOR}/assets/siet/{n30}.json', 'w').write(json.dumps(S[n30], ensure_ascii=False, separators=(',', ':')))
        I = json.load(open(KOR + '/assets/siet/index.json')); I['uprava'] += ' + depá pri Trenčíne 1'; open(KOR + '/assets/siet/index.json', 'w').write(json.dumps(I, ensure_ascii=False, separators=(',', ':')))
    if pr: open(F, 'w').write('[' + ',\n'.join(json.dumps(d, ensure_ascii=False, separators=(',', ':')) for d in DE) + ']\n')
