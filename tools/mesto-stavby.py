#!/usr/bin/env python3
"""My Trains: väčšie a členité budovy Ružomberka (úrady, školy, nemocnica, haly, meštianske domy na námestí) ako modely z viacerých častí s nameranými strechami.
Použitie:  najprv okná a tools/mesto.py osm (postup v hlavičke mesto.py), potom python3 tools/mesto-stavby.py; zapíše src/modely/stavby/ruzomberok-mesto.json, kreslí ho tatry.js.
Rozklad obrysu na obdĺžniky a meranie striech robí tools/tatry-model.py. Budovy s vlastným modelom, kostoly a jednoduché bloky (stačí im okraj) sa vynechajú.
MENA: poloha, meno, druh stien, farba stien. ODHAD: farby stien a rozmiestnenie okien; tvary, výšky a farby striech sú namerané."""
import glob, importlib.util, json, math, os, re, sys
import numpy as np
from shapely.geometry import Polygon, Point
from shapely import STRtree
T = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, T); sys.dont_write_bytecode = True
VON = T + '/../src/modely/stavby/ruzomberok-mesto.json'; KX, KY = 73000., 111200.
MIESTO = {'n': 'Ružomberok, mesto', 'p': [49.069, 19.306], 'nm': 480, 'nie': []}
NIE = [(19.3125, 49.0772, 19.345, 49.0860)]  # Mondi SCP má vlastné modely
MENA = [
    (49.08151, 19.30343, 'Mestský úrad', 'omiet+m', 'ecd8b8', '6f9684'), (49.08308, 19.30203, 'Kultúrny dom Andreja Hlinku', 'omiet', 'e9e2d2'), (49.08122, 19.29788, 'Liptovské múzeum', 'omiet', 'e6dcc4'),
    (49.08144, 19.30628, 'Synagóga', 'omiet', 'eee6d2'), (49.08096, 19.30901, 'Kaštieľ sv. Žofie', 'omiet', 'f0e4c4'), (49.08153, 19.30478, 'Palác Štefana Rakovského', 'omiet', 'ecd9b4'),
    (49.07415, 19.31097, 'Ústredná vojenská nemocnica', 'omiet', 'e8e6df')]

STENY = [0xe9d9b4, 0xdfc79a, 0xe6dfcf, 0xd9c3a5, 0xe3cfc0, 0xcfd3c4, 0xd8d4ca, 0xe8dcc0, 0xcdb48f, 0xdcc9b9, 0xc9cfd2, 0xe2d6bb]; HALY = [0xc9ccca, 0xb9c1c5, 0xd6d3c8, 0xa9b4ba, 0xc7bfae]
def okraj():
    """druh a farba strechy domu z assets/okraj podľa polohy"""
    import mesto; from scipy.spatial import cKDTree
    L = [(X / 1e6 * KX, Y / 1e6 * KY, d['b'][j + 2], d['b'][j + 5]) for f, d, l in mesto.zaznamy() for X, Y, j in l]; t = cKDTree([q[:2] for q in L])
    def f(x, y):
        d, i = t.query((x, y)); return L[i][2:] if d < 6 else None
    return f
def hexs(c): return sum(round(255 * (1.055 * max(0, v) ** (1 / 2.4) - .055 if v > .0031 else 12.92 * v)) << s for v, s in zip(c, (16, 8, 0)))

def main():
    O = json.load(open('/tmp/mesto/ofm.json')); la0, lo0 = MIESTO['p']
    vl = [Point(int(a) / 1e7 * KX, int(b) / 1e7 * KY) for f in glob.glob(T + '/../src/modely/**/*.js', recursive=True) for a, b in re.findall(r'(19[23]\d{6}), ?(490[5-9]\d{5})', open(f).read())]; VL = STRtree(vl)
    OKR = okraj(); ko = STRtree([Point(p[0][0] * KX, p[0][1] * KY) for p in O['p'] if p[1] == 'place_of_worship' and p[2] and 'Synag' not in p[2]])
    ind = [Polygon(np.array(q) * (KX, KY)).buffer(0) for q, c, _ in O['u'] if c in ('industrial', 'quarry', 'railway')]; IN = STRtree(ind); G = []
    for q in O['b']:
        g = Polygon(np.array(q[0]) * (KX, KY)).buffer(0); c = g.centroid
        if g.area < 150 or any(a < c.x / KX < b2 and b < c.y / KY < d for a, b, b2, d in NIE): continue
        if len(ko.query(g.buffer(4), predicate='intersects')) or len(VL.query(g.buffer(3), predicate='intersects')): continue
        x0, y0, x1, y1 = g.bounds; z = OKR((x0 + x1) / 2, (y0 + y1) / 2)
        if z and z[0] == 3: continue  # paneláky kreslí okraj s loggiami a nameranou farbou
        G.append((g, q[0]))
    os.makedirs('/tmp/osm', exist_ok=True); json.dump({'building': []}, open('/tmp/osm/t.json', 'w')) if not os.path.exists('/tmp/osm/t.json') else 0
    s = importlib.util.spec_from_file_location('tm', T + '/tatry-model.py'); M = importlib.util.module_from_spec(s); s.loader.exec_module(M)
    M.O = {'building': [[{}, 'Polygon', [r]] for _, r in G]}; M.H = '/tmp/osm'  # miesto() berie trať z tatry-trat.json: tu je „trať“ mesto samo, aby vzdialenosť domy nevyradila
    json.dump([[[lo0 - .03 + i * .0004, la] for i in range(150)] for la in np.arange(la0 - .02, la0 + .021, .0012)], open('/tmp/osm/tatry-trat.json', 'w'))
    STR = json.load(open(T + '/../src/strechy.json')); B = M.miesto('rbk', MIESTO); out = []
    for m in MENA:
        x = min(B, key=lambda b: math.hypot((b['g'][0] - m[0]) * KY, (b['g'][1] - m[1]) * KX) - math.sqrt(b['S']) / 2); d = math.hypot((x['g'][0] - m[0]) * KY, (x['g'][1] - m[1]) * KX)
        if d > 60: print('nenašiel sa', m[2], round(d)); continue
        x['m'], x['t'], x['w'] = m[2], m[3], int(m[4], 16)
        if len(m) > 5: x['st'] = int(m[5], 16)
        print(m[2], 'S', x['S'], 'od bodu', round(d), 'častí', len(x['r']))
    for b in B:
        S = sum((r[1] - r[0]) * (r[3] - r[2]) for r in b['r']); hs = [r[6] for r in b['r']]; sik = sum((r[1] - r[0]) * (r[3] - r[2]) for r in b['r'] if r[4]) / S
        if 'm' not in b:
            if S < .8 * b['S'] or max(r[8] for r in b['r']) > (3 if b['S'] > 400 else 2.2): continue  # laser a obrys sa nezhodujú
            if len(b['r']) == 1 and b['S'] < 700 or len(b['r']) > 1 and max(hs) - min(hs) < 2 and sik < .3: continue  # jednoduchý blok kreslí okraj
            v = max(hs) - b['z'][0]; b['t'] = 'sklad' if len(IN.query(Point(b['g'][1] * KX, b['g'][0] * KY), predicate='within')) and (b['S'] > 500 and v < 13 or v < 6) or b['S'] > 1500 and v < 8 else 'omiet'
        if 'w' not in b: b['w'] = (HALY if b['t'] == 'sklad' else STENY)[int(abs(b['c'][0] * 7 + b['c'][1] * 13)) % (5 if b['t'] == 'sklad' else 12)]
        z = OKR(b['g'][1] * KX, b['g'][0] * KY)
        for q in b['r']:
            if z and z[1] >= 20 and (q[7] >> 16) > 1.25 * (q[7] & 255): q[7] = hexs(STR[z[1] - 20])  # červené strechy: farba vyrovnaná podľa ostatných domov
        b['k'] = 1; b['r'] = [r[:8] for r in b['r']]; b.pop('d'); b.pop('g'); out.append(b)
    json.dump({'mesto': {'n': MIESTO['n'], 'p': MIESTO['p'], 'nm': MIESTO['nm'], 'b': out, 't': '', 'park': []}}, open(VON, 'w'), separators=(',', ':'), ensure_ascii=False)
    print('budov', len(out), 'častí', sum(len(b['r']) for b in out), os.path.getsize(VON) // 1024, 'kB')
if __name__ == '__main__': main()
