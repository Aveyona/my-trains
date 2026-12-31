#!/usr/bin/env python3
"""Sklad dreva s vlečkou v Považskej Bystrici (medzi stanicou a Váhom): kopy guľatiny pre src/modely/stavby/udaje-sklad-dreva-pb.js.

Polohy a veľkosti kôp sú odčítané z leteckej snímky (Ortofotomozaika SR 2018, © GKÚ Bratislava, NLC, CC BY 4.0), zem 281,3 m je z laserového merania (© ÚGKK SR, CC BY 4.0). Výška kôp je odhad.
Použitie:  python3 tools/sklad-dreva-pb.py            zapíše údaje (treba pyproj, numpy; pár sekúnd)
Súradnice KOPY sú v bodoch výrezu 2640 × 1840 (1 bod = 25 cm) so stredom 49.1218, 18.4372:
  [stred x, stred y, dĺžka radu, dĺžka kmeňov, smer radu v stupňoch (kladný = doprava dole), výška v m]; kmene ležia naprieč radom.
Kopa, ktorá by v hre zasahovala ku koľaji bližšie než VOLNE m od osi, sa posunie nabok od nej; keď to do 6 m nejde, vynechá sa."""
import json, math, os, sys
import numpy as np
T = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, T); import letecke
LA, LO, W, H, M = 49.1218, 18.4372, 2640, 1840, .25; VOLNE = 3.6; KOLAJE = (8623, 8624, 8625)
HALA = [984.3, 473.3, 1233.3, 518.3, 975.7, 521.7]  # rohy haly na snímke: severozápad, severovýchod, juhozápad
KOPY = [[826, 467, 40, 50, 90, 2.2], [908, 460, 28, 40, 75, 2], [946, 497, 40, 50, 4, 2.4], [938, 572, 68, 58, 10, 2.8], [1012, 462, 60, 18, 14, 2], [1250, 522, 52, 18, 14, 2], [1258, 567, 60, 60, 10, 2.8], [1302, 497, 18, 50, 100, 1.8], [1342, 530, 46, 50, 100, 2.4],
        [1341, 625, 46, 57, 5, 2.4], [1514, 581, 40, 58, 8, 2.8], [1482, 659, 42, 60, 10, 2.8], [1450, 733, 56, 48, 95, 2.4], [818, 597, 72, 22, 14, 2.4], [1115, 614, 128, 20, 7, 2.4], [992, 600, 20, 20, 4, 1.8],
        [872, 641, 86, 22, 12, 2.3], [1010, 658, 78, 16, 3, 1.7], [1077, 684, 52, 24, 95, 2.2], [1185, 703, 100, 20, 11, 2.4], [1330, 706, 36, 26, 8, 2], [906, 697, 76, 22, 17, 2.4], [980, 718, 50, 14, 13, 1.9],
        [1292, 776, 138, 28, 9, 2.6], [1396, 787, 54, 40, 8, 2.8], [1462, 800, 72, 34, 13, 2.6], [634, 548, 74, 22, 50, 2.2], [738, 600, 58, 16, 42, 2], [612, 472, 60, 18, 48, 2], [563, 421, 24, 22, 20, 1.6]]


def main():
    ty, sp = letecke.tr(), letecke.tr(True); cx, cy = map(int, ty.transform(LO, LA)); geo = lambda x, y: sp.transform(cx + (x - W / 2) * M, cy - (y - H / 2) * M)
    idx = json.load(open(T + '/../assets/siet/index.json')); E = {}
    for c in idx['c']:
        if abs(c[1] / 1e7 - LO) > .2 or abs(c[2] / 1e7 - LA) > .2: continue
        d = json.load(open(f'{T}/../assets/siet/{c[0]}.json'))
        for q, e in enumerate(d['e']):
            if d['g'] + q in KOLAJE: E[d['g'] + q] = np.cumsum(np.array(e['p'], float).reshape(-1, 2), 0) / 1e7
    a, b = E[8625][0], E[8625][-1]; P0 = (a + b) / 2; kx, kz = 111320 * math.cos(math.radians(P0[1])), 111200  # osi: u pozdĺž koľaje na východ, v na juh
    r = math.atan2(-(b[1] - a[1]) * kz, (b[0] - a[0]) * kx); C, S = math.cos(r), math.sin(r)
    def uv(lo, la): x, z = (lo - P0[0]) * kx, (P0[1] - la) * kz; return np.array([x * C + z * S, -x * S + z * C])
    B = []
    for P in E.values():
        Q = np.array([uv(*p) for p in P])
        for p, q in zip(Q, Q[1:]): n = max(1, int(np.hypot(*(q - p)) / .5)); B += [p + (q - p) * i / n for i in range(n + 1)]
    B = np.array(B); O = []
    for x, y, w, l, s, h in KOPY:
        p = uv(*geo(x, y)); q = uv(*geo(x + 10 * math.cos(math.radians(s)), y + 10 * math.sin(math.radians(s)))); f = math.atan2(*(q - p)[::-1]); w, l = w * M, l * M; R = np.array([[math.cos(f), math.sin(f)], [-math.sin(f), math.cos(f)]])
        def blizko(p): d = np.abs((B - p) @ R.T) - [w / 2, l / 2]; d = np.hypot(*np.maximum(d, 0).T); i = int(d.argmin()); return d[i], B[i]
        for k in range(25):
            d, t = blizko(p)
            if d >= VOLNE or k == 24: break
            n = p - B[np.hypot(*(B - p).T).argmin()]; p = p + n / np.hypot(*n) * .25
        if d < VOLNE: print('vynechaná', x, y, round(d, 1)); continue
        if k: print('posunutá', x, y, 'o', k * .25, 'm')
        O.append([round(float(p[0]), 1), round(float(p[1]), 1), round(w, 1), round(l, 1), round(f, 3), h])
    dvor = [[round(float(t), 1) for t in uv(*geo(x, y))] for x, y in [[528, 405], [600, 430], [700, 500], [770, 425], [860, 415], [985, 440], [1240, 480], [1480, 530], [1545, 545], [1535, 620], [1505, 730], [1505, 826], [1360, 806], [1220, 775], [1040, 725], [860, 700], [770, 620], [660, 590], [600, 530]]]
    a, b, c = (uv(*geo(*HALA[i:i + 2])) for i in (0, 2, 4)); hala = [round(float(t), 2) for t in (*a, np.hypot(*(b - a)), np.hypot(*(c - a)), math.atan2(*(b - a)[::-1]))]  # severozápadný roh, dĺžka, šírka, smer
    stlp = [[round(float(t), 1) for t in uv(*geo(1052, 588))]]
    open(T + '/../src/modely/stavby/udaje-sklad-dreva-pb.js', 'w').write('// Vyrába tools/sklad-dreva-pb.py, ručne nemeniť. k = kopy [u, v, dĺžka radu, dĺžka kmeňov, smer, výška], dvor = spevnená plocha, hala = [u, v severozápadného rohu, dĺžka, šírka, smer].\nexport const D = ' + json.dumps({'p': [round(P0[0] * 1e7), round(P0[1] * 1e7)], 'os': [round(C, 5), round(S, 5)], 'k': O, 'dvor': dvor, 'stlp': stlp, 'hala': hala}, separators=(',', ':')) + ';\n'); print(len(O), 'kôp, otočenie', round(math.degrees(r), 1))


if __name__ == '__main__': main()
