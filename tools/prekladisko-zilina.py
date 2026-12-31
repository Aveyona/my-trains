#!/usr/bin/env python3
"""Kontajnerové prekladisko Žilina pri Bratislavskej ceste: hromady kontajnerov z laserového merania. Údaje pre src/modely/stavby/prekladisko-zilina.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby kontajnerov: Ortofotomozaika SR 2017–2019 (© GKÚ Bratislava, NLC, CC BY 4.0), odčítané očami.
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py zapad 49.2300 18.7195 420 260 a to isté pre stred 49.2303 18.7237 a vychod 49.2306 18.7285
  3. python3 tools/prekladisko-zilina.py             zapíše src/modely/stavby/udaje-prekladisko-zilina.js
     python3 tools/prekladisko-zilina.py nahlad obr.png   namerané výšky a z nich poskladané hromady
Každý úsek plochy má vlastné osi (u pozdĺž koľaje na východ, v na juh), lebo plocha sa stáča. Hromada: [u stred, v stred, dĺžka 6 alebo 12, počet na seba]."""
import json, math, os, sys
import numpy as np, cv2
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU); import letecke
W = os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/'; T = letecke.tr(); LA0, LO0 = 49.2300, 18.7235; CX, CY = T.transform(LO0, LA0); RX, RY = 620, 140; KX, KZ = 72760., 111200.
# pole = rozostup polí po 12 m kontajneroch, bez = [u0, u1, v0, v1] kde sú stromy, súprava na koľaji alebo prívesy
# úsek: ľavý horný roh a uhol osi u v obrázku (x na východ, y na juh od rohu výrezu), dĺžka, šírka, výška zeme
USEKY = [dict(n='západ', x=322, y=134, a=-2.5, l=84, w=38, zem=330.0, bez=[(0, 84, 0, 10)]), dict(n='západ 2', x=398, y=130, a=-7.5, l=150, w=40, zem=330.0, bez=[(26, 150, 0, 14), (145, 150, 0, 40)]), dict(n='stred', x=546, y=125, a=-6.3, l=158, w=34, zem=330.15, pole=14.2),
         dict(n='stred 2', x=702, y=108, a=-6.3, l=154, w=34, zem=330.3, pole=14.2), dict(n='východ', x=864, y=90, a=-6.0, l=130, w=30, zem=330.4, pole=13.7, bez=[(80, 130, 0, 14)]), dict(n='východná plocha', x=1056, y=96, a=9.5, l=56, w=42, zem=330.6, pole=14.2, bez=[(0, 56, 0, 4), (0, 56, 24, 42), (0, 8, 0, 42)]), dict(n='rad pri koľaji', x=1060, y=68, a=-6, l=74, w=14, zem=330.6)]


def vyrez():
    H = np.full((RY * 2, RX * 2), np.nan, np.float32); Y = CY + RY - np.arange(RY * 2) - .5; X = CX - RX + np.arange(RX * 2) + .5
    for n, la, lo in (('zapad', 49.2300, 18.7195), ('stred', 49.2303, 18.7237), ('vychod', 49.2306, 18.7285)):
        x, y = T.transform(lo, la); h = np.load(W + n + '.npy'); r = (int(y) + 260 - Y).astype(int); c = (X - int(x) + 420).astype(int); v = h[np.clip(r, 0, 519)][:, np.clip(c, 0, 839)]; v[:, (c < 0) | (c > 839)] = np.nan; H = np.where(np.isnan(H), v, H)
    return H


def kolaje():
    o = []
    for n in ('-7_-2', '-6_-2', '-8_-2'):
        f = TU + '/../assets/siet/' + n + '.json'
        for e in json.load(open(f))['e'] if os.path.exists(f) else []: p = np.cumsum(np.array(e['p'], float).reshape(-1, 2), 0) / 1e7; X, Y = map(np.array, T.transform(p[:, 0], p[:, 1])); o.append(np.stack([X - CX + RX, CY + RY - Y], 1))
    return [k for k in o if ((k[:, 0] > -400) & (k[:, 0] < 2 * RX + 400)).any()]


def odKolaje(K, P):
    m = 1e9
    for k in K:
        a, b = k[:-1], k[1:]; d = b - a; t = np.clip(((P - a) * d).sum(1) / np.maximum(1e-9, (d * d).sum(1)), 0, 1); m = min(m, float(np.hypot(*(a + d * t[:, None] - P).T).min()))
    return m


def main():
    H = vyrez(); F = []; obr = []; KO = kolaje()
    for q in USEKY:
        a = math.radians(q['a']); K = 2; u, v = np.meshgrid((np.arange(q['l'] * K) + .5) / K, (np.arange(q['w'] * K) + .5) / K); mx, my = q['x'] + u * math.cos(a) - v * math.sin(a), q['y'] + u * math.sin(a) + v * math.cos(a)
        Z = cv2.remap(H, (mx - .5).astype(np.float32), (my - .5).astype(np.float32), 0) - q['zem']; L = np.clip(np.round(Z / 2.65), 0, 5); L[Z > 15] = 0; hr = []
        for a0, a1, b0, b1 in q.get('bez', []): L[int(b0 * K):int(b1 * K), int(a0 * K):int(a1 * K)] = 0
        # rady po 2,5 m, v každom rade dieliky 6,1 m (dva rovnako vysoké vedľa seba sú jeden 12 m kontajner)
        R = max(range(5), key=lambda s: sum(np.abs(np.diff(L[s:], axis=0))[4::5].sum(1))) # posun radov: hrany hromád padnú na hranice radov
        if 'pole' in q: # medzery medzi poľami sú pravidelné: nájde ich začiatok a v každom poli určí výšku radu podľa stredných 9 m
            st = lambda o: np.arange(o, q['l'] + q['pole'], q['pole']); S = max(np.arange(0, q['pole'], .25), key=lambda o: -sum(L[:, int(x * K):int(x * K) + 2].sum() for x in st(o) if x < q['l'] - 1))
            for x in st(S - q['pole'] + .5):
                c = x + q['pole'] / 2
                if c < 6 or c > q['l'] - 6: continue
                for j in range(R, L.shape[0] - 4, 5):
                    n = int(np.median(L[j + 1:j + 4, int((c - 4.5) * K):int((c + 4.5) * K)]))
                    if n: hr.append([round(float(c), 1), round((j + 2.5) / K, 1), 12, n])
        for j in range(R, L.shape[0] - 4, 5) if 'pole' not in q else ():
            P = [np.median(L[j + 1:j + 4, i]) for i in range(L.shape[1])]; i = 0
            while i < len(P):
                if P[i] < 1: i += 1; continue
                e = i
                while e < len(P) and P[e] == P[i]: e += 1
                n = (e - i) / K; s = i / K; kus = []
                while n >= 11: kus.append(12); n -= 12.4
                if n >= 4.8: kus.append(6)
                for d in kus: s += (12.19 if d == 12 else 6.06) / 2; hr.append([round(s, 1), round((j + 2.5) / K, 1), d, int(P[i])]); s += (12.4 if d == 12 else 6.3) - (12.19 if d == 12 else 6.06) / 2
                i = e
        W2 = lambda u, v: np.array([q['x'] + u * math.cos(a) - v * math.sin(a), q['y'] + u * math.sin(a) + v * math.cos(a)]); n0 = len(hr)
        hr = [h for h in hr if min(odKolaje(KO, W2(h[0] + e * (6 if h[2] == 12 else 3), h[1] - 1.22)) for e in (-1, 0, 1)) > 2.2]; print('príliš pri koľaji', n0 - len(hr)) # koľaj v hre je asi o meter inde než v skutočnosti
        hore = [round(max(min(h[1] for h in hr) - 9, next((v for v in np.arange(0, q['w'], .5) if odKolaje(KO, W2(u, v)) > 2.6 and all(odKolaje(KO, W2(u, z)) > 2.6 for z in np.arange(v, min(v + 12, q['w']), 1))), 0)), 1) for u in np.linspace(0, q['l'], 5)]
        lo, la = T.transform(CX - RX + q['x'], CY + RY - q['y'], direction='INVERSE'); lo2, la2 = T.transform(CX - RX + q['x'] + 100 * math.cos(a), CY + RY - q['y'] - 100 * math.sin(a), direction='INVERSE'); dx, dz = (lo2 - lo) * KX, (la - la2) * KZ; m = math.hypot(dx, dz)
        F.append(dict(p=[round(lo * 1e7), round(la * 1e7)], os=[round(dx / m, 5), round(dz / m, 5)], nm=q['zem'], l=q['l'], w=q['w'], o=[float(x) for x in hore], h=hr)); print(q['n'], 'hromád', len(hr), 'kontajnerov', sum(x[3] for x in hr), 'posun', R)
        A = np.repeat(np.clip(Z / 14, 0, 1)[..., None] * 255, 3, 2).astype(np.uint8); B = np.zeros_like(A)
        for s, w, d, n in hr: g = (12.19 if d == 12 else 6.06) / 2; cv2.rectangle(B, (int((s - g) * K), int((w - 1.2) * K)), (int((s + g) * K) - 1, int((w + 1.2) * K) - 1), (0, 50 * n, 255 - 45 * n), -1)
        obr.append(cv2.copyMakeBorder(cv2.resize(np.vstack([A, B]), None, fx=3, fy=3, interpolation=0), 0, 8, 0, 960 - q['l'] * 6, cv2.BORDER_CONSTANT, value=(90, 90, 90)))
    if sys.argv[1:2] == ['nahlad']: cv2.imwrite(sys.argv[2], np.vstack(obr)); return
    N = TU + '/../src/modely/stavby/udaje-prekladisko-zilina.js'; open(N, 'w').write('// Vytvára tools/prekladisko-zilina.py z laserového merania (© ÚGKK SR, CC BY 4.0). Úsek plochy: p = roh × 1e7, os = smer osi u, o = severný okraj plochy v piatich bodoch, h = hromady [u, v, dĺžka v m, počet na seba]. Neupravovať ručne.\nexport const USEKY = %s;\n' % json.dumps(F, separators=(',', ':'), ensure_ascii=False)); print(os.path.getsize(N), 'B')


main()
