#!/usr/bin/env python3
"""My Trains: skutočné podpery veľkých cestných mostov -> src/mosty-podpery.js
Použitie: node tools/mosty-zoznam.mjs 150 800 > mosty.json; python3 tools/mosty-podpery.py mosty.json
Zdroj polohy: polia mosta z technických článkov (asb.sk, structurae.net), miesta odčítané z Ortofotomozaiky SR (tools/mosty-snimky.py). Os mosta: OpenStreetMap.
MOSTY: (bod na moste, trieda, stredný bod musí byť na pravom (1) alebo ľavom (0) páse alebo None = platí pre oba, začiatok v m, polia alebo miesta, tvar)"""
import json, math, os, sys
V = json.load(open(sys.argv[1])); K = 73000.0
def D(a, b): return math.hypot((a[0] - b[0]) * 111195, (a[1] - b[1]) * 111320 * math.cos(math.radians(a[0])))
def os_(bod, d):  # jazdný pás najbližšie k bodu s danou dĺžkou
    c = [m for m in V if abs(m['d'] - d) < 4 and min(D(p, bod) for p in m['P']) < 400]; assert c, (bod, d); return min(c, key=lambda m: min(D(p, bod) for p in m['P']))['P']
def na(P, s):
    for a, b in zip(P, P[1:]):
        l = D(a, b)
        if s <= l or b is P[-1]: t = s / l; return a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t
        s -= l
def polia(P): o = []; s = 0; [(s := s + p, o.append(s)) for p in P]; return o[:-1]
def smer(P, zap): return P if (P[0][1] < P[-1][1]) == zap else P[::-1]  # od západu
O = []
def pridaj(meno, B): O.append((meno, B))
# Podtureň, D1: 16 podpier odčítaných zo snímky, každá zo dvoch stien (body priamo na mape)
PT = '49.056384,19.684929 49.056475,19.685715 49.056572,19.686521 49.056679,19.687329 49.056792,19.688144 49.056903,19.689017 49.057034,19.689959 49.057150,19.690897 49.057244,19.691799 49.057314,19.692621 49.057349,19.693410 49.057367,19.694238 49.057355,19.695147 49.057303,19.696099 49.057191,19.697033 49.057035,19.697944'
pridaj('Podtureň D1, letecká snímka', [(*map(float, p.split(',')), 'dvojstena5') for p in PT.split()])
# Podzávoz, D3 Čadca: polia z článku, sedia so snímkou zo stavby; vysoké polia majú dvojicu stien, ostatné dva stĺpy
A = polia([33, 44, 44, 44, 52.3, 74.95, 74.95, 74.95, 52.3] + [45] * 5 + [36]); B = polia([33, 40, 40, 40, 40, 54, 74.95, 74.95, 60] + [45] * 6 + [37])
def podz(P, S, a, b): return [(*na(P, s), 'dvojstena' if a <= i <= b else 'dvastlpy') for i, s in enumerate(S)]
pridaj('Podzávoz D3, ľavý most', podz(os_((49.455614, 18.781369), 769), A, 4, 7)); pridaj('Podzávoz D3, pravý most', podz(os_((49.454659, 18.781611), 759), B, 5, 8))
# D1 Prešov západ, Torysa: snímka zo stavby
P = os_((48.9646, 21.244742), 656); pridaj('D1 Prešov, letecká snímka', [(*na(P, s), 'ipilier') for s in (34, 76, 116, 156, 207, 258, 309, 361, 412, 463, 515, 566, 617)])
# D3 Svrčinovec – Skalité, vysoké údolie: tiene pilierov (prvý pilier je v tieni mostovky, odhad)
P = os_((49.511957, 18.841183), 597); pridaj('D3 pri Svrčinovci, letecká snímka', [(*na(P, s), 'dvojstena' if s in (466, 522) else 'vysoky') for s in (42, 98, 190, 282, 374, 466, 522)])
# D1 Hubová: polia z článku od východu, začiatok podľa snímky
P = os_((49.116615, 19.227399), 526); pridaj('D1 Hubová', [(*na(P, s), 'dvastlpyh') for s in (428, 328, 225.5, 140, 95, 35)])
# D1 Považská Bystrica: šesť polí po 122 m, pylóny podľa snímky; kraje sú odhad
P = os_((49.124219, 18.446289), 1429); pridaj('D1 Považská Bystrica', [(*na(P, s), 'pylon') for s in (467, 535, 658, 781, 904, 1026, 1143, 1265, 1336)] + [(*na(P, 1384), 'dvastlpy')])
# D1 Sverepec – Vrtižer: 25 polí po 40 m a 21 polí, spoje podľa snímky
P = os_((49.149363, 18.462326), 2090); pridaj('D1 Sverepec – Vrtižer', [(*na(P, 311 + 788 * i / 21), 'okruhle') for i in range(0, 21)] + [(*na(P, 1099 + s), 'okruhle') for s in [0] + polia([32] + [40] * 23 + [32])])
# D2 pri Malackách – D1/D2 polia po 36 m podľa spojov vo vozovke
P = os_((48.603858, 17.015438), 616); pridaj('D2 Kúty, spoje podľa snímky', [(*na(P, 616 * i / 17), 'okruhle') for i in range(1, 17)])
# R2 Kriváň – Mýtna: SO 209 od Kriváňa; stredný celok 695 m má polia odhadom (článok uvádza len 100 až 145 m), 800 m má 12 polí po 60 a 70 m
P = smer(os_((48.502048, 19.50128), 4340), True); d = sum(D(a, b) for a, b in zip(P, P[1:]))
S = polia([60] + [70] * 8 + [60] + [80, 140, 150, 150, 115, 50] + [50, 105, 120, 150, 120, 105, 50] + [100, 115, 132.5, 132.5, 115, 100] + [60, 70, 70, 70, 70, 60] * 2 + [48.75, 60, 60, 60, 60, 60, 48.75] * 2 + [0]); k = d / 4357.5
pridaj('R2 Kriváň – Mýtna SO 209', [(*na(P, s * k), 'vysoky') for s in S if s < 4350])
P = os_((48.478302, 19.521101), 1625); d = sum(D(a, b) for a, b in zip(P, P[1:])); pridaj('R2 Kriváň – Mýtna SO 210, 42 polí', [(*na(P, d * i / 42), 'stena') for i in range(1, 42)])
# ďalšie mosty zo snímok (piliere zo stavby alebo ich tiene); (e) = miesto zakryté mostovkou, doplnené rozstupom susedov
for m, b, d, S, t in [('D3 Oščadnica – Čadca, snímka zo stavby', (49.46037, 18.778285), 510, (20, 62, 102, 143, 186, 231, 274, 318, 361, 405, 444, 484), 'ipilier'), ('D3 Oščadnica – Čadca 2, snímka zo stavby, 356 a 396 (e)', (49.46606, 18.779449), 437, (39, 86, 130, 175, 220, 265, 311, 356, 396), 'ipilier'), ('D3 Skalité 1, tiene', (49.503061, 18.895363), 506, (63, 125, 218, 308, 401, 458), 'vysoky'), ('D3 vetva pri Čadci, tiene, 60, 107 a 401 (e)', (49.486388, 18.788987), 457, (60, 107, 157, 211, 261, 311, 356, 401), 'ipilier'), ('D3 Svrčinovec 2, tiene', (49.501904, 18.818926), 421, (74, 152, 237, 308, 373), 'vysoky'), ('D3 Svrčinovec 3, tiene', (49.495082, 18.808084), 393, (101, 195, 294), 'dvojstena5'), ('D3 Svrčinovec 4, tiene, 61 a 228 (e)', (49.50621, 18.830824), 288, (61, 103, 144, 186, 228), 'ipilier')]:
    P = os_(b, d); pridaj(m, [(*na(P, s), t) for s in S])
j = """// Skutočné podpery veľkých cestných mostov. VYROBENÉ nástrojom tools/mosty-podpery.py, ručne nemeniť.
// Polohy: polia mostov z technických článkov a Ortofotomozaika SR (© GKÚ Bratislava, NLC, CC BY 4.0), os mosta © prispievatelia OpenStreetMap (ODbL).
// TVARY: časti podpery jedného jazdného pásu [posun pozdĺž, posun naprieč, dĺžka, šírka, 1 = okrúhla], v metroch
export const TVARY = {
  dvojstena5: [[-2.5, 0, 1.3, 6.5], [2.5, 0, 1.3, 6.5]], // Podtureň: hrúbka a rozostup zo snímky, šírka je odhad podľa mosta Podzávoz
  dvojstena: [[-1.85, 0, 0.9, 7.4], [1.85, 0, 0.9, 7.4]],
  dvastlpy: [[0, -3.05, 1.5, 2.2], [0, 3.05, 1.5, 2.2]],
  dvastlpyh: [[0, -2.7, 2.2, 2.5], [0, 2.7, 2.2, 2.5]],
  ipilier: [[0, 0, 2.5, 6]],
  vysoky: [[0, 0, 3.5, 7]], // šírka je odhad podľa mosta Vŕšok na D3
  pylon: [[0, 0, 3, 6]], // odhad
  stena: [[0, 0, 1.4, 6.5]], // hrúbka je odhad
  okruhle: [[0, -3.1, 1.8, 1.8, 1], [0, 3.1, 1.8, 1.8, 1]],
  male: [[0, -2.6, 1.2, 1.2, 1], [0, 2.6, 1.2, 1.2, 1]], // bežný most bez podkladov
  jeden: [[0, 0, 1.3, 1.3, 1]],
};
// [tvar, dĺžka, šírka, …] po podperách, súradnice × 1e6
export const PODPERY = [
"""
for m, B in O: j += '  /* %s */ [%s],\n' % (m, ', '.join("'%s', %d, %d" % (t, round(b * 1e6), round(a * 1e6)) for a, b, t in B))
j += """];

/** skutočné podpery na moste s bodmi V = [x, z, s] a dĺžkou L: [[s, tvar]] alebo null, keď nie sú známe */
export function podpery(V, L, t) {
  let n = null, D = 22; for (const A of PODPERY) {
    const x0 = (A[1] / 1e6 - t.lon0) * t.kx, z0 = (t.lat0 - A[2] / 1e6) * t.ky; if (Math.abs(x0 - V[0][0]) > 9000 || Math.abs(z0 - V[0][1]) > 9000) continue;
    const o = []; let d = 0; for (let i = 0; i < A.length; i += 3) { const x = (A[i + 1] / 1e6 - t.lon0) * t.kx, z = (t.lat0 - A[i + 2] / 1e6) * t.ky; let m = 1e9, s = 0; for (let j = 1; j < V.length; j++) { const p = V[j - 1], q = V[j], dx = q[0] - p[0], dz = q[1] - p[1], k = Math.max(0, Math.min(1, ((x - p[0]) * dx + (z - p[1]) * dz) / (dx * dx + dz * dz || 1e-9))), e = Math.hypot(p[0] + dx * k - x, p[1] + dz * k - z); if (e < m) { m = e; s = p[2] + (q[2] - p[2]) * k; } } if (m < 22 && s > 3 && s < L - 3) { o.push([s, A[i]]); d += m; } }
    if (o.length > 1 && d / o.length < D && (o.length > 3 || o.length * 90 > L)) { D = d / o.length; n = o; } }
  return n && n.sort((a, b) => a[0] - b[0]);
}
"""
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../src/mosty-podpery.js'), 'w').write(j); print(len(O), 'mostov', sum(len(b) for _, b in O), 'podpier')
