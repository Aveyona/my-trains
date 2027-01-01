#!/usr/bin/env python3
"""assets/letiska.json: všetky letiská Slovenska pre My Trains, My Planes a editor mapy. Ručne nemeniť, úpravy patria do editora.
python3 tools/letiska.py osm.json budovy.json[,budovy2.json…] cesta/hedlajner-my/plugins/my-map/assets/letiska.json priečinok-na-dlaždice
osm.json   = Overpass, všetko s kľúčom aeroway na Slovensku (out geom, aby mali body aj relácie), budovy = way[building] v obdĺžniku okolo letísk (out tags geom)
Zdroje: © prispievatelia OpenStreetMap (ODbL), OurAirports (voľné dielo), výšky © Mapterhorn. Kľúče prvkov (k) sa pri ďalšom spustení zachovajú podľa čísla prvku v mape (o).
Letisko: id, icao, n názov, p [dĺžka, šírka]·1e7, typ, vyska m n. m., hr hranica, st najbližšia stanica, tr m od koľaje po okraj areálu, m = budovy má vlastný model v kóde, dr = jeho dráhy len pre Mapu (ako prvky), zr = zrušené, prvky
Prvok: k kľúč, t 'let', d letisko, p stred, q druh (0 dráha, 1 rolovacia, 2 plocha, 3 hangár, 4 budova, 5 veža, 6 rukáv), l × w v dm, a uhol od severu v 0,1°, h výška v dm, po povrch (0 asfalt, 1 betón, 2 tráva),
  n označenie, b pôdorys [východ, sever] v dm od p, vk výška koncov dráhy, s strecha (0 rovná, 1 sedlová, 2 oblúk), od = rozmer je odhad, o = číslo prvku v OpenStreetMap"""
import sys, os, json, math, glob, re, subprocess, unicodedata
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); VON = R + '/assets/letiska.json'
E = json.load(open(sys.argv[1]))['elements']; BUD = {b['id']: b for f in sys.argv[2].split(',') for b in json.load(open(f))['elements']}
OA = [a for a in json.load(open(sys.argv[3]))['ap'] if 'Heliport' not in a['n']]; DL = sys.argv[4]; os.makedirs(DL, exist_ok=True)
STARE = {l['id']: l for l in json.load(open(VON))['L']} if os.path.exists(VON) else {}
ID = {'LZIB': 'bratislava', 'LZKZ': 'kosice', 'LZTT': 'poprad', 'LZRU': 'liskova'}  # kľúče z includes/letiska.php
NAZOV = {'LZIB': 'Bratislava', 'LZKZ': 'Košice', 'LZRU': 'Lisková', 'LZMC': 'Malacky-Kuchyňa', 'LZPW': 'Prešov', 'LZTN': 'Trenčín', 'LZDB': 'Dubnica nad Váhom', 'LZTR': 'Trnava-Boleráz'}
MEDZ, VOJ, VLASTNY = {'LZIB', 'LZKZ', 'LZTT', 'LZPP', 'LZSL', 'LZZI'}, {'LZMC', 'LZPW'}, {'LZRU'}
_mp = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'letisko-areal-podorysy.json'); MODEL = {k: {q['o'] for q in v} for k, v in json.load(open(_mp)).items()} if os.path.exists(_mp) else {}  # budovy s vlastným modelom (tools/letisko-areal.py)
def D(a, b): k = math.cos(math.radians(a[0])) * 111320; return math.hypot((a[0] - b[0]) * 111200, (a[1] - b[1]) * k)
def geo(e):
    if e.get('geometry'): return [(p['lat'], p['lon']) for p in e['geometry'] if p]
    G = [(p['lat'], p['lon']) for m in e.get('members', []) if m.get('role') != 'inner' for p in m.get('geometry') or [] if p]
    return G or [(e['lat'], e['lon'])] if 'lat' in e else G
def xy(P, s): k = math.cos(math.radians(s[0])) * 111320; return [((b - s[1]) * k, (a - s[0]) * 111200) for a, b in P]
def spat(x, y, s): return (s[0] + y / 111200, s[1] + x / (math.cos(math.radians(s[0])) * 111320))
def dnu(P, x, y):
    c = False
    for (a, b), (d, e) in zip(P, P[1:] + P[:1]):
        if (b > y) != (e > y) and x < (d - a) * (y - b) / (e - b) + a: c = not c
    return c
def zjednod(P, t):
    if len(P) < 3: return P
    (ax, ay), (bx, by) = P[0], P[-1]; L = math.hypot(bx - ax, by - ay)
    d = [abs((bx - ax) * (y - ay) - (by - ay) * (x - ax)) / L if L > .01 else math.hypot(x - ax, y - ay) for x, y in P]; i = max(range(len(P)), key=d.__getitem__)
    return [P[0], P[-1]] if d[i] < t else zjednod(P[:i + 1], t)[:-1] + zjednod(P[i:], t)
def obal(P):
    """najmenší obdĺžnik: stred, dĺžka, šírka, uhol dĺžky od severu"""
    best = None
    for (a, b), (c, d) in zip(P, P[1:] + P[:1]):
        l = math.hypot(c - a, d - b)
        if l < .3: continue
        u, v = (c - a) / l, (d - b) / l; X = [x * u + y * v for x, y in P]; Y = [-x * v + y * u for x, y in P]; w, h = max(X) - min(X), max(Y) - min(Y)
        if best is None or w * h < best[0] - .01: mx, my = (max(X) + min(X)) / 2, (max(Y) + min(Y)) / 2; best = (w * h, (mx * u - my * v, mx * v + my * u), w, h, math.degrees(math.atan2(u, v)))
    _, s, w, h, a = best; return (s, w, h, a % 180) if w >= h else (s, h, w, (a + 90) % 180)
def cislo(t):
    m = re.match(r'[\d.]+', str(t or '').replace(',', '.')); return float(m[0]) if m else 0
# ---- výšky zeme
Z, T = 13, {}
def dl(la, lo): n = 2 ** Z * 512; r = math.radians(la); return int((lo + 180) / 360 * n), int((1 - math.asinh(math.tan(r)) / math.pi) / 2 * n)
def stiahni(k):
    f = f'{DL}/{Z}_{k[0]}_{k[1]}.webp'
    if not os.path.exists(f): subprocess.run(['curl', '-fsS', '-m', '40', '--retry', '3', '-o', f, f'https://tiles.mapterhorn.com/{Z}/{k[0]}/{k[1]}.webp'], check=True)
    a = np.asarray(Image.open(f).convert('RGB')).astype(float); T[k] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
def vys(g): X, Y = dl(*g); return round(float(T[X // 512, Y // 512][Y % 512, X % 512]), 1)
# ---- letiská: mapa a k nej OurAirports
L = []
for e in E:
    t = e['tags']
    if t['aeroway'] in ('aerodrome', 'airstrip'):
        P = geo(e); s = ((min(p[0] for p in P) + max(p[0] for p in P)) / 2, (min(p[1] for p in P) + max(p[1] for p in P)) / 2)
        L.append({'s': s, 'P': P if len(P) > 3 else None, 'n': t.get('name', ''), 'icao': t.get('icao', ''), 'zr': bool(t.get('abandoned') or t.get('disused')), 'oa': None, 'w': []})
for a in OA:
    g = (a['la'], a['lo']); b = min(L, key=lambda l: D(l['s'], g)); m = re.sub(r'^(Letisko|Letná plocha) ', '', a['n'])
    if D(b['s'], g) < 1300 and not b['oa']: b['oa'] = a; b['icao'] = b['icao'] or a['c']; b['n'] = b['n'] or m
    else: L.append({'s': g, 'P': None, 'n': m, 'icao': a['c'], 'zr': False, 'oa': a, 'w': []})
for l in L: l['n'] = NAZOV.get(l['icao']) or re.sub(r'^(Letisko|Športové Letisko) |( Airstrip| Airfield)$', '', l['n'], flags=re.I).replace('Kamenný most', 'Kamenný Most')
def patri(g, d=2600): b = min(L, key=lambda l: D(l['s'], g)); return b if D(b['s'], g) < d else None
for e in E:
    if e['tags']['aeroway'] in ('aerodrome', 'airstrip'): continue
    P = geo(e); b = patri((sum(p[0] for p in P) / len(P), sum(p[1] for p in P) / len(P))) if P else None
    if b and not (e['tags'].get('disused') and not b['zr']): b['w'].append((e, P))
MAM = {e['id'] for l in L for e, _ in l['w']}
for b in BUD.values():
    if b['id'] in MAM: continue
    P = geo(b); g = (sum(p[0] for p in P) / len(P), sum(p[1] for p in P) / len(P))
    for l in L:
        if l['P'] and D(l['s'], g) < 4000 and dnu([(q[1], q[0]) for q in l['P']], g[1], g[0]): l['w'].append((b, P)); break
# ---- koľaje
I = json.load(open(R + '/assets/siet/index.json')); K = {}
for f in glob.glob(R + '/assets/siet/*_*.json'):
    for e in json.load(open(f))['e']:
        p = e['p']; x, y = p[0], p[1]
        for k in range(2, len(p) - 1, 2):
            a, b = x, y; x += p[k]; y += p[k + 1]; K.setdefault((a // 1000000, b // 1000000), []).append((b / 1e7, a / 1e7, y / 1e7, x / 1e7))
def odTrate(g):
    m = 1e9; cx, cy = int(g[1] * 10), int(g[0] * 10)
    for r in range(5):
        for X in range(cx - r, cx + r + 1):
            for Y in range(cy - r, cy + r + 1):
                if max(abs(X - cx), abs(Y - cy)) == r:
                    for s in K.get((X, Y), ()):
                        (ax, ay), (bx, by) = xy([s[:2], s[2:]], g); dx, dy = bx - ax, by - ay; q = dx * dx + dy * dy; t = max(0, min(1, -(ax * dx + ay * dy) / q)) if q else 0; m = min(m, math.hypot(ax + t * dx, ay + t * dy))
        if m < r * 7000: break
    return m
with ThreadPoolExecutor(8) as ex: list(ex.map(stiahni, {tuple(v // 512 for v in dl(*g)) for l in L for g in [l['s'], *(l['P'] or []), *(q for e, P in l['w'] if e['tags'].get('aeroway') == 'runway' for q in P)]}))
MENO = ['draha', 'rolov', 'plocha', 'hangar', 'budova', 'veza', 'rukav']; VON_L, ids = [], set()
for l in L:
    s, ic = l['s'], l['icao']; id_ = ID.get(ic) or ic.lower() or re.sub('[^a-z0-9]', '', unicodedata.normalize('NFD', l['n'].lower()).encode('ascii', 'ignore').decode())[:12]
    while id_ in ids: id_ += '2'
    ids.add(id_); st = STARE.get(id_, {}); stare = {q['o']: q['k'] for q in st.get('prvky', [])}; cis = {}; O = []
    for k in [*stare.values(), *st.get('kb', [])]: m = re.match(re.escape(id_) + r'([a-z]+)(\d+)$', k); cis[m[1]] = max(cis.get(m[1], 0), int(m[2]))
    velke = ic in MEDZ | VOJ | {'LZTN'}
    def pridaj(o, q, c, dlz, sir, uh, **v):
        k = stare.get(o)
        if not k: cis[MENO[q]] = cis.get(MENO[q], 0) + 1; k = f'{id_}{MENO[q]}{cis[MENO[q]]}'
        g = spat(*c, s); O.append({'k': k, 't': 'let', 'd': id_, 'p': [round(g[1] * 1e7), round(g[0] * 1e7)], 'q': q, 'l': round(dlz * 10), 'w': round(sir * 10), 'a': round(uh * 10) % 3600, **{a: b for a, b in v.items() if b not in (None, '')}, 'o': o}); return O[-1]
    druh = lambda e: {'runway': 0, 'taxiway': 1, 'apron': 2, 'hangar': 3, 'terminal': 4, 'tower': 5, 'control_tower': 5, 'windsock': 6}.get(e['tags'].get('aeroway'), 3 if e['tags'].get('building') == 'hangar' else 4)
    drahy = []
    if ic in VLASTNY: l['w'] = []  # dráhy aj budovy kreslí vlastný model v kóde
    for e, P in sorted(l['w'], key=lambda w: (druh(w[0]), len(w[1]) > 3 and w[1][0] == w[1][-1], w[0]['id'])):
        t, q, M, o = e['tags'], druh(e), xy(P, s), e['type'][0] + str(e['id'])
        pov = t.get('surface', ''); po = 2 if pov in ('grass', 'dirt', 'ground', 'unpaved') else 1 if 'concrete' in pov else 0 if pov else None; kruh = len(P) > 3 and P[0] == P[-1]
        if q == 6: pridaj(o, 6, M[0], 2.5, 0.6, 0, h=60, od=1); continue
        if q == 0:
            if kruh: c, dlz, sir, uh = obal(M[:-1]); od = None
            else: a, b = M[0], M[-1]; c = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); dlz = math.hypot(b[0] - a[0], b[1] - a[1]); uh = math.degrees(math.atan2(b[0] - a[0], b[1] - a[1])) % 180; sir = cislo(t.get('width')); od = None if sir else 1; sir = sir or (30 if po in (2, None) else 20 if ic else 12)
            if dlz < 60 or any(math.hypot(c[0] - d[0][0], c[1] - d[0][1]) < 90 and abs((uh - d[1] + 90) % 180 - 90) < 4 and abs(c[0] * math.cos(math.radians(uh)) - c[1] * math.sin(math.radians(uh)) - d[0][0] * math.cos(math.radians(uh)) + d[0][1] * math.sin(math.radians(uh))) < 15 for d in drahy): continue
            drahy.append((c, uh)); u = (math.sin(math.radians(uh)) * dlz / 2, math.cos(math.radians(uh)) * dlz / 2)
            pridaj(o, 0, c, dlz, sir, uh, po=2 if po is None else po, n=t.get('ref', '').replace('-', '/'), vk=[vys(spat(c[0] - u[0], c[1] - u[1], s)), vys(spat(c[0] + u[0], c[1] + u[1], s))], od=od or (1 if po is None else None))
        elif q == 1 and not kruh:
            M = zjednod(M, 3)
            for i, (a, b) in enumerate(zip(M, M[1:])):
                dlz = math.hypot(b[0] - a[0], b[1] - a[1])
                if dlz > 2: pridaj(f'{o}.{i}', 1, ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), dlz, cislo(t.get('width')) or (18 if velke else 10), math.degrees(math.atan2(b[0] - a[0], b[1] - a[1])) % 180, po=po or 0, n=t.get('ref'), od=None if t.get('width') else 1)
        elif len(M) > 3:
            N = zjednod(M, 0.4 if q > 2 else 1.5); N = N[:-1] if N[0] == N[-1] else N
            if len(N) < 3: continue
            c, dlz, sir, uh = obal(N)
            if q > 2 and dlz * sir < 12: continue
            h = cislo(t.get('height')) or cislo(t.get('building:levels')) * 3.2; od = None if h else 1; h = h or {3: 7, 4: 9 if t.get('aeroway') == 'terminal' else 4, 5: 20}.get(q, 0)
            b = [[round((x - c[0]) * 10), round((y - c[1]) * 10)] for x, y in N]
            pridaj(o, 2 if q == 1 else q, c, dlz, sir, uh, **({'po': po or 0} if q < 3 else {'h': round(h * 10), 's': 1 if q == 3 else None, 'od': od}), n=t.get('name') if q > 2 else None, b=b if len(b) != 4 or abs(dlz * sir - abs(sum(x * v - u * y for (x, y), (u, v) in zip(N, N[1:] + N[:1]))) / 2) > dlz * sir * .06 else None)
    okraj = list(l['P'] or [l['s']]); hr = zjednod(xy(l['P'], s), 4) if l['P'] else None
    if hr and hr[0] == hr[-1]: hr = hr[:-1]
    for d in O:
        if d['q'] == 0: u = math.radians(d['a'] / 10); g = (d['p'][1] / 1e7, d['p'][0] / 1e7); okraj = okraj + [spat(math.sin(u) * d['l'] / 20 * z, math.cos(u) * d['l'] / 20 * z, g) for z in (-1, 1)]
    S = min(I['st'], key=lambda q: D(l['s'], (q[2] / 1e7, q[1] / 1e7)))
    VON_L.append({'id': id_, 'icao': ic, 'n': l['n'], 'p': [round(s[1] * 1e7), round(s[0] * 1e7)], 'typ': 'medzinarodne' if ic in MEDZ else 'vojenske' if ic in VOJ else 'sportove' if ic else 'ine', 'vyska': vys(s), 'st': S[0], 'tr': round(min(odTrate(g) for g in okraj)), **({'hr': [[round(x * 10), round(y * 10)] for x, y in hr]} if hr and len(hr) > 2 else {}), **({'m': 1, **({'dr': STARE[id_]['dr']} if STARE.get(id_, {}).get('dr') else {})} if ic in VLASTNY else {}), **({'zr': 1} if l['zr'] else {}), **{k: STARE[id_][k] for k in ('ok', 'oz', 'ob') if k in STARE.get(id_, {})}, 'prvky': [d for d in O if d.get('o') not in MODEL.get(id_, ())]})
VON_L.sort(key=lambda l: (['medzinarodne', 'vojenske', 'sportove', 'ine'].index(l['typ']), l['n']))
with open(VON, 'w', encoding='utf-8') as f: f.write('{"src":"© prispievatelia OpenStreetMap (ODbL), OurAirports, výšky © Mapterhorn","L":[\n' + ',\n'.join(json.dumps(l, ensure_ascii=False, separators=(',', ':')) for l in VON_L) + '\n]}\n')
for l in VON_L: print(l['id'], '|', l['icao'], '|', l['n'], '|', l['typ'], l['vyska'], '| tr', l['tr'], l['st'], '|', ' '.join(f"{d.get('n', '?')} {d['l'] // 10}x{d['w'] // 10}{'ABT'[d['po']]}{'~' if d.get('od') else ''}" for d in l['prvky'] if d['q'] == 0), '|', [sum(d['q'] == i for d in l['prvky']) for i in range(7)], 'zr' if l.get('zr') else '')
print(len(VON_L), 'letísk', sum(len(l['prvky']) for l in VON_L), 'prvkov', os.path.getsize(VON), 'B')
