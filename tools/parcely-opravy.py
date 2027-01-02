#!/usr/bin/env python3
"""My Trains: ručné opravy polí v assets/parcely podľa leteckej snímky a pohľadu z ulice (evidencia polí uvádza plodinu z jedného roku a lúku na ornej pôde vedie ako pole).

Použitie: python3 tools/parcely-opravy.py [zapis]      bez „zapis“ len vypíše, čo by zmenil. Treba shapely. Po zápise zvýšiť VER v src/parcely.js.
Opravy sú v tools/parcely-opravy/*.json, jeden súbor na miesto:
  {"miesto": "Letisko Lisková", "zdroj": "ortofoto 2018, pohľad z ulice 8/2026", "plochy": [{"typ": "pole", "plodina": 0, "obrys": [[šírka, dĺžka], …], "smer": 20}, {"typ": "luka", "obrys": […]}]}
typ „luka“: pole z evidencie, ktoré leží v obryse aspoň zo 60 %, zmizne (ostane tráva), z ostatných sa odreže časť v obryse.
typ „pole“: pole z evidencie, ktoré leží v obryse aspoň zo 60 %, dostane plodinu a hranice mu ostanú; z ostatných sa časť v obryse odreže a zvyšok obrysu sa pridá ako nové pole. „smer“ riadkov v stupňoch je nepovinný.
plodina ako v src/paint.js (PLODINY): 0 pšenica, 1 jačmeň, 2 kukurica, 3 repka, 4 strukoviny, 5 strnisko s balíkmi, 6 slnečnica, 7 zemiaky a zelenina, 8 zoraná pôda, 9 krmoviny.
Dá sa spustiť znova (pridané polia majú čísla od 9 000 000 a zakaždým sa vyrobia nanovo, odrezané časti od 8 000 000). Po novom behu tools/parcely.py spustiť znova."""
import glob, json, math, os, sys, zlib
import shapely
from shapely.geometry import Polygon, box
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); CIEL = K + '/assets/parcely/'; ZAPIS = 'zapis' in sys.argv[1:]; NOVE, CASTI, MALE = 9_000_000, 8_000_000, 2000
tx = lambda lo: (lo + 180) / 360 * 2048
ty = lambda la: (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * 2048
lon = lambda x: x / 2048 * 360 - 180
lat = lambda y: math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * y / 2048))))
KY = 111200.0
def m2(g): return g.area * KY * KY * math.cos(math.radians(g.centroid.y)) # plocha v m², súradnice sú v stupňoch
def citaj(f):
    d = json.load(open(f)); u, w = d['o']; P = []
    for i, pl, an, *R in d['p']:
        rs = []
        for a in R:
            o = []
            for k in range(0, len(a), 2): u += a[k]; w += a[k + 1]; o.append((u, w))
            rs.append(o)
        P.append([i, pl, an, rs])
    return d, P
def zapis(f, d, P):
    O = P[0][3][0][0]; po = O; out = []
    for i, pl, an, rs in P:
        z = [i, pl, an]
        for a in rs:
            q = [a[0][0] - po[0], a[0][1] - po[1]]
            for k in range(1, len(a)): q += [a[k][0] - a[k - 1][0], a[k][1] - a[k - 1][1]]
            z.append(q); po = a[-1]
        out.append(z)
    json.dump({'o': [O[0], O[1]], 'c': d.get('c', []), 'p': out}, open(f, 'w'), separators=(',', ':'))
def tvar(rs): g = Polygon([(x / 1e5, y / 1e5) for x, y in rs[0]], [[(x / 1e5, y / 1e5) for x, y in r] for r in rs[1:]]); return g if g.is_valid else g.buffer(0)
def kruhy(g): # späť na celé čísla 1e-5 stupňa, bez opakovania prvého bodu
    k = lambda r: [(int(round(x * 1e5)), int(round(y * 1e5))) for x, y in list(r.coords)[:-1]]
    return [k(g.exterior)] + [k(r) for r in g.interiors if m2(Polygon(r)) >= 400]
def tucne(q): return m2(q) >= MALE and m2(q) / (q.length * KY) > 9 # úzky pásik medzi hrubým obrysom a presnou hranicou poľa sa neráta
def casti(g, f=lambda q: m2(q) >= MALE): return [q for q in (g.geoms if hasattr(g, 'geoms') else [g]) if q.geom_type == 'Polygon' and not q.is_empty and f(q)]
def smer(g):
    o = list(shapely.minimum_rotated_rectangle(g).exterior.coords); c = math.cos(math.radians(g.centroid.y))
    s = [((o[k + 1][0] - o[k][0]) * c, o[k + 1][1] - o[k][1]) for k in range(2)]; e = max(s, key=lambda v: v[0] ** 2 + v[1] ** 2); return round(math.degrees(math.atan2(-e[1], e[0])) % 180)
def main():
    chc = {tuple(map(int, os.path.basename(p)[:-4].split('_'))) for p in glob.glob(K + '/assets/polia/11/*.png')}
    D = {}; G = {} # dlaždica -> hlavička; číslo poľa -> [plodina, smer, tvar]
    for f in glob.glob(CIEL + '*.json'):
        d, P = citaj(f); D[tuple(map(int, os.path.basename(f)[:-5].split('_')))] = d
        for i, pl, an, rs in P:
            if i < NOVE and i not in G: G[i] = [pl, an, tvar(rs), rs]
    n = 0; ZM = set(); sprava = []
    for f in sorted(glob.glob(K + '/tools/parcely-opravy/*.json')):
        o = json.load(open(f))
        for j, p in enumerate(o['plochy']):
            n += 1; U = Polygon([(b, a) for a, b in p['obrys']]); U = U if U.is_valid else U.buffer(0); b = U.bounds; zvysok = U; zm = [0, 0, 0]
            for i in [i for i, v in G.items() if v[2].bounds[0] < b[2] and v[2].bounds[2] > b[0] and v[2].bounds[1] < b[3] and v[2].bounds[3] > b[1]]:
                g = G[i][2]; s = g.intersection(U); ps = m2(s) if not s.is_empty else 0
                if ps < 300: continue
                if ps < 0.6 * m2(g) and not casti(s, tucne): continue
                if ps >= 0.6 * m2(g):
                    if p['typ'] == 'pole': ZM.add(i); G[i][0] = p['plodina']; zvysok = zvysok.difference(g); zm[0] += 1
                    else: ZM.add(i); del G[i]; zm[1] += 1
                    continue
                C = casti(g.difference(U)); zm[2] += 1; ZM.add(i)
                if not C: del G[i]; continue
                C.sort(key=lambda q: -q.area); G[i][2] = C[0]; G[i][3] = None
                for k, q in enumerate(C[1:]): G[CASTI + zlib.crc32(f'{i}/{k}'.encode()) % 1_000_000] = [G[i][0], G[i][1], q, None]
            if p['typ'] == 'pole':
                for k, q in enumerate(casti(zvysok, tucne)): G[NOVE + n * 10 + k] = [p['plodina'], p.get('smer', smer(q)), q, None]; zm.append(round(m2(q)))
            sprava.append(f"{o['miesto']} {j + 1} ({p['typ']}): plodinu zmenilo {zm[0]}, zmizlo {zm[1]}, orezaných {zm[2]}" + (f", pridané polia {zm[3:]} m²" if len(zm) > 3 else ''))
    print('\n'.join(sprava)); T = {}
    for i, (pl, an, g, rs) in G.items():
        b = g.bounds
        if rs: xs = [q[0] / 1e5 for q in rs[0]]; ys = [q[1] / 1e5 for q in rs[0]]; b = (min(xs), min(ys), max(xs), max(ys)) # nezmenené pole ostáva presne tak, ako bolo
        rs = rs or kruhy(g)
        for X in range(int(tx(b[0])), int(tx(b[2])) + 1):
            for Y in range(int(ty(b[3])), int(ty(b[1])) + 1):
                if (X, Y) in chc: T.setdefault((X, Y), []).append([i, pl, an, rs])
    zmenene = []
    for k, P in sorted(T.items()):
        P.sort(key=lambda q: q[0]); f = f'{CIEL}{k[0]}_{k[1]}.json'; stare = sorted(citaj(f)[1]) if os.path.exists(f) else []
        if stare == sorted(P): continue
        zmenene.append(f'{k[0]}_{k[1]}')
        if ZAPIS: zapis(f, D.get(k, {'c': []}), P)
    print('zmenené dlaždice:', ' '.join(zmenene) or 'žiadne', '' if ZAPIS else '(nezapísané, pridaj „zapis“)')
    if ZAPIS: json.dump(sorted(f'{x}_{y}' for x, y in T), open(K + '/src/parcely-zoznam.json', 'w'), separators=(',', ':'))
main()
