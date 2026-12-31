#!/usr/bin/env python3
"""Dielne a sklady pri Hornáde v Košiciach (ulica Rampová): haly so skutočnou výškou, tvarom a farbou strechy, údaje pre src/modely/stavby/rampova-areal.js.

Výšky: laserové skenovanie, povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0). Farby striech: Ortofotomozaika SR 2019 (© GKÚ Bratislava, NLC, CC BY 4.0). Pôdorysy: © prispievatelia OpenStreetMap (ODbL).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py hornad 48.7366 21.2640 420 420    výšky po 1 m do /tmp/kostoly/hornad.npy
  3. python3 tools/rampova-areal.py snimka                           letecká snímka po 25 cm do /tmp/kostoly/hornad-celok.png
  4. python3 tools/rampova-areal.py                                  zapíše src/modely/stavby/udaje-rampova-areal.js
Hala: [u0, u1, v0, v1, odkvap 1, hrebeň, odkvap 2, zem (dm nad nm), farba 1, farba 2, os hrebeňa (0 = u, 1 = v)]. Priečnu vysokú budovu s vežou, komín a svetlíky kreslí model ručne z tých istých meraní."""
import gzip, json, math, os, sys, urllib.request
import numpy as np, cv2
TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU); import letecke
W = os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/'; LA0, LO0, R = 48.7366, 21.2640, 420; KZ = 111200.0; KX = KZ * math.cos(math.radians(LA0)); T = letecke.tr(); CX, CY = map(int, T.transform(LO0, LA0))
# skupiny hál s rovnakým natočením: [názov, stredy hál (m v S-JTSK od ľavého horného rohu okna)]; prvá je pri koľajach
SKUPINY = [['dielne', [[409, 517], [395, 510], [397, 500], [377, 431], [425, 400], [393, 372], [413, 291], [408, 321], [383, 306], [392, 285], [399, 269], [426, 276], [445, 297], [457, 303], [465, 307], [472, 309], [467, 271], [498, 283], [519, 294], [485, 406], [437, 385], [434, 460]]],
           ['sklady', [[492, 321], [522, 351], [476, 358], [465, 363]]], ['haly', [[470, 570], [455, 524], [413, 572], [445, 580]]]]
VYSOKA = (413, 291)


def snimka():
    E = {(k, m): v for k, m, v in json.load(open(W + 'tfw.json'))}; Z = json.load(open(W + 'zip.json')); M = np.zeros((8 * R, 8 * R, 3), np.uint8)
    for k in Z:
        for l in Z[k]:
            v = E.get((k, l[0][:-4])) if l[0].endswith('.tif') else None
            if not v or v[4] > CX + R or v[4] + 2500 < CX - R or v[5] < CY - R or v[5] - 2000 > CY + R: continue
            im = cv2.imdecode(np.frombuffer(letecke.clen(k, l), np.uint8), 1); s = v[0]; ox = round((v[4] - s / 2 - (CX - R)) / s); oy = round(((CY + R) - (v[5] - v[3] / 2)) / s); h, w = im.shape[:2]
            a, b, c, d = max(0, ox), min(M.shape[1], ox + w), max(0, oy), min(M.shape[0], oy + h); P = im[c - oy:d - oy, a - ox:b - ox]; m = P.any(2); M[c:d, a:b][m] = P[m]
    cv2.imwrite(W + 'hornad-celok.png', M); print('snímka pokrýva', M.any(2).mean())


def budovy():
    import mapbox_vector_tile as mvt
    N = 2 ** 14; g = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mapa/1'}), timeout=60).read(); U = json.loads(g('https://tiles.openfreemap.org/planet'))['tiles'][0]; o = []
    X = lambda lo: int((lo + 180) / 360 * N); Y = lambda la: int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N)
    for x in range(X(21.2605), X(21.268) + 1):
        for y in range(Y(48.7385), Y(48.734) + 1):
            d = g(U.replace('{z}', '14').replace('{x}', str(x)).replace('{y}', str(y))); d = mvt.decode(gzip.decompress(d) if d[:2] == b'\x1f\x8b' else d).get('building')
            for f in d['features'] if d else []:
                Q = f['geometry']['coordinates']; Q = [Q] if f['geometry']['type'] == 'Polygon' else Q; e = d['extent']
                for P in Q: o.append([((x + p[0] / e) / N * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + 1 - p[1] / e) / N))))) for p in P[0]])
    return o


def main():
    A = np.load(W + 'hornad.npy').astype(np.float32); A = cv2.medianBlur(np.nan_to_num(A, nan=208), 3); I = cv2.GaussianBlur(cv2.imread(W + 'hornad-celok.png'), (0, 0), 2); B = budovy(); von = []; ki = I.shape[0] / (2 * R)
    px = lambda lo, la: (lambda x, y: (np.array(x) - CX + R, CY + R - np.array(y)))(*T.transform(lo, la)); BP = []
    for P in B: x, y = px([p[0] for p in P], [p[1] for p in P]); BP.append(np.stack([x, y], 1).astype(np.float32))
    for meno, S in SKUPINY:
        V = []
        for s in S:
            k = min(range(len(B)), key=lambda i: math.dist(cv2.minAreaRect(BP[i])[0], s)); assert math.dist(cv2.minAreaRect(BP[k])[0], s) < 4, s; V.append((s, np.array([((lo - LO0) * KX, (LA0 - la) * KZ) for lo, la in B[k]], np.float32)))
        uh = [];
        for s, Q in V: (_, (w, h), a) = cv2.minAreaRect(Q); uh += [(a % 90, w * h)]
        U = math.radians(sum(a * w for a, w in uh) / sum(w for _, w in uh)); C, D = math.cos(U), math.sin(U); print(meno, 'natočenie %.1f' % math.degrees(U), [round(a, 1) for a, _ in uh]); K = []; vsetky = np.concatenate([Q for _, Q in V]); m = (vsetky.min(0) + vsetky.max(0)) / 2
        def vz(src, u, v, k):
            x, z = m[0] + u * C - v * D, m[1] + u * D + v * C; a, b = px((LO0 + x / KX).ravel(), (LA0 - z / KZ).ravel()); return cv2.remap(src, (a.reshape(u.shape) * k - .5).astype(np.float32), (b.reshape(u.shape) * k - .5).astype(np.float32), cv2.INTER_NEAREST)
        for s, Q in V:
            q = Q - m; u, v = q[:, 0] * C + q[:, 1] * D, -q[:, 0] * D + q[:, 1] * C; c, (w, h), _a = cv2.minAreaRect(np.stack([u, v], 1)); w, h = (w, h) if abs(_a % 180) < 45 or abs(_a % 180) > 135 else (h, w); u0, u1, v0, v1 = c[0] - w / 2, c[0] + w / 2, c[1] - h / 2, c[1] + h / 2
            os_ = 0 if w >= h else 1; n = 9; uu, vv = np.meshgrid(np.arange(u0 + .5, u1), np.arange(v0 + .5, v1)); Z = vz(A, uu, vv, 1); J = vz(I, uu, vv, ki)
            if os_: Z = Z.T; J = J.transpose(1, 0, 2) # riadky naprieč hrebeňu
            H = [float(np.median(Z[int(len(Z) * a):max(int(len(Z) * a) + 1, int(len(Z) * b)), 2:-2])) for a, b in [(i / n, (i + 1) / n) for i in range(n)]]; g_u, g_v = np.meshgrid(np.arange(u0 - 5, u1 + 5), np.arange(v0 - 5, v1 + 5)); G = vz(A, g_u, g_v, 1); zem = float(np.percentile(G, 6))
            e1, e2, r = H[1] - (H[2] - H[1]) if n else 0, H[-2] - (H[-3] - H[-2]), max(H[3:6]); plo = r - (H[1] + H[-2]) / 2 < .35
            if plo: e1 = r = e2 = float(np.median(H))
            else: e1, e2 = min(r, max(H[1] - .8, e1)), min(r, max(H[-2] - .8, e2))
            far = lambda X: '%02x%02x%02x' % tuple(int(x) for x in np.clip((np.median(X.reshape(-1, 3), 0)[::-1] / 255) ** 1.4 * 255 * (1.04, 1., .94), 0, 255)); t = len(J) // 2
            K.append([round(float(x), 1) for x in (u0, u1, v0, v1)] + [e1, r, e2, zem, far(J[1:t]), far(J[t:-1]), os_]); print(' ', s, K[-1][:4], 'výšky', [round(x - zem, 1) for x in H], 'zem %.1f' % zem, K[-1][8:])
        for k, q in zip(K, S):
            if q == [392, 285]: k[8] = k[9] = '4c5457' # strecha je na snímke v tieni vysokej budovy
        nm = round(float(np.median([k[7] for k in K])), 1)
        if meno == 'dielne': # najväčšia hala má na západe nižšiu loď, jej výšky a dĺžky sú odčítané z merania
            i = next(i for i, s in enumerate(S) if s == [434, 460]); a, b, c, d, *_r, z, f1, f2, _o = K[i]; K[i] = [a + 5, b, c, d, z + 8.9, z + 9.2, z + 7.8, z, f1, f2, 1]; K.append([a - .5, a + 5, c, 78.0, z + 5.1, z + 5.4, z + 5.7, z, f1, f1, 1])
        for k in K:
            for i in range(4, 8): k[i] = round((k[i] - nm) * 10)
        j = min(range(len(S)), key=lambda i: math.dist(S[i], VYSOKA)); von.append({'n': meno, 'p': [round((LO0 + float(m[0]) / KX) * 1e7), round((LA0 - float(m[1]) / KZ) * 1e7)], 'os': [round(C, 5), round(D, 5)], 'nm': nm, 'k': K, 'v': j if math.dist(S[j], VYSOKA) < 3 else -1})
    F = TU + '/../src/modely/stavby/udaje-rampova-areal.js'; open(F, 'w').write('// Vytvára tools/rampova-areal.py z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a pôdorysov © prispievatelia OpenStreetMap (ODbL). Hala: [u0, u1, v0, v1, odkvap, hrebeň, odkvap, zem (dm nad nm), farby strechy, os hrebeňa], v = poradie vysokej budovy. Neupravovať ručne.\nexport const O = ' + json.dumps(von, separators=(',', ':')) + ';\n'); print(os.path.getsize(F), 'B')


if __name__ == '__main__': snimka() if sys.argv[1:2] == ['snimka'] else main()
