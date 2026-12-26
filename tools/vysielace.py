#!/usr/bin/env python3
"""Vysielače a telekomunikačné veže celého Slovenska (assets/vysielace.json) z OpenStreetMap, výšky päty z mapterhorn.com.

Výstup: {"v": [[dĺžka*1e6, šírka*1e6, výška veže v m, päta v m nad morom, tvar, svetlá, dom], …]}
  tvar: 0 štíhly stožiar mobilnej siete, 1 priehradová veža, 2 kotvený stožiar, 3 televízna veža s betónovým driekom
  svetlá: 0 žiadne, 1 bliká hrot, 2 bliká hrot a pod ním svietia a blikajú ďalšie rady
  dom: 1 = mapa má na tom mieste obrys budovy, ktorý sa nekreslí ako dom
Vynechané: stožiare, pri ktorých mapa nemá výšku (okrem televíznych a rozhlasových vysielačov), stožiare na strechách domov, rozhľadne, zvonice, osvetlenie a veže s vlastným modelom v src/modely/stavby.

Použitie: python3 -I tools/vysielace.py veze.json domy.json <priečinok na výškové dlaždice>
  veze.json: [out:json];area["ISO3166-1"="SK"][admin_level=2]->.a;(nwr["man_made"~"^(mast|tower|communications_tower)$"](area.a);nwr["communication:television"](area.a);nwr["communication:radio"](area.a););out center tags;
  domy.json: budovy do 10 m od uzlov: {"b": [[id, man_made, [[šírka, dĺžka], …]], …]}
"""
import collections, json, math, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import cv2, numpy as np

INE = {'bell_tower', 'observation', 'defensive', 'lighting', 'watchtower', 'lightning_protection', 'cooling', 'firefighter_training', 'climbing', 'radar', 'clock', 'siren', 'monitoring', 'minaret'}
VLASTNE = [(49.1045741, 19.4702781), (49.084079, 19.3180132)]  # Úložisko, Mních
# známe vysielače: poloha, tvar (výška je v mape)
TVAR = [(48.18257, 17.09473, 3), (48.73868, 18.99609, 2), (48.92373, 21.46242, 2), (49.09582, 18.81926, 2), (48.88281, 20.13984, 2), (48.85738, 17.67515, 2)]
Z = 12
cislo = lambda v: float(m[1].replace(',', '.')) if (m := re.match(r'\s*(\d+(?:[.,]\d+)?)', v or '')) else 0


def vnutri(P, a, o):
    r = False
    for (a1, o1), (a2, o2) in zip(P, P[1:]):
        if (a1 > a) != (a2 > a) and o < (o2 - o1) * (a - a1) / (a2 - a1) + o1: r = not r
    return r


def main(veze, domy, tmp):
    B = collections.defaultdict(list)
    for i, mm, P in json.load(open(domy))['b']:
        for k in {(int(a * 500), int(o * 500)) for a, o in P}: B[k].append((mm, P))
    L, n = [], collections.Counter()
    for e in json.load(open(veze))['elements']:
        t = e['tags']; mm = t.get('man_made'); tt = t.get('tower:type'); la, lo = (e['lat'], e['lon']) if 'lat' in e else (e['center']['lat'], e['center']['lon'])
        if mm not in ('mast', 'tower', 'communications_tower') or tt in INE or any(math.hypot((la - a) * 111000, (lo - o) * 73000) < 60 for a, o in VLASTNE): n['iné'] += 1; continue
        kom = any(k.startswith('communication:') for k in t); txt = ' '.join(t.get(k, '') for k in ('name', 'operator', 'description')).lower()
        if tt not in ('communication', 'telecommunication', 'bts', 'broadcast') and mm != 'communications_tower' and not kom and not re.search(r'vysiela|bts|gsm|towercom', txt): n['bez údaja'] += 1; continue
        h = cislo(t.get('height')); dom = 1 if e['type'] != 'node' else 0
        if not dom:
            D = [m for m, P in B[(int(la * 500), int(lo * 500))] if vnutri(P, la, lo)]
            if D and not any(D) and h < 40: n['na streche'] += 1; continue
            dom = 1 if D else 0
        if h and h < 12: n['nízke'] += 1; continue
        meno = t.get('name', '').lower(); tv = (bool(re.search(r'vysiela|\btvs\b|\btvp\b|\brvs\b|\brrb\b|televíz|krížava', meno)) and not re.search(r'gsm|bts', meno)) or 'communication:television' in t
        if not h and not tv: n['bez výšky'] += 1; continue
        kon = t.get('tower:construction', '')
        if not h: h = 40
        tvar = next((k for a, o, k in TVAR if math.hypot((la - a) * 111000, (lo - o) * 73000) < 150 and h > 100), None)
        if tvar is None: tvar = 2 if h > 100 else 1 if kon == 'lattice' or h >= 45 or (tv and h >= 30) else 0
        if 'communication:gsm-r' in t or 'gsm-r' in txt or 'žsr' in txt or 'železnice' in txt: tvar = 0  # stožiar železničnej siete stojí tesne pri koľaji, je štíhly
        L.append([la, lo, round(h), tvar, 2 if h >= 60 else 1 if h >= 40 or tv else 0, dom, tt])
    # to isté miesto zapísané dvakrát (uzol aj obrys): zostane vyšší
    L.sort(key=lambda q: -q[2]); V = []; M = collections.defaultdict(list)
    for q in L:
        k = (int(q[0] * 2000), int(q[1] * 2000)); bl = [w for a in (-1, 0, 1) for o in (-1, 0, 1) for w in M[(k[0] + a, k[1] + o)]]
        if any(math.hypot((q[0] - w[0]) * 111000, (q[1] - w[1]) * 73000) < 9 for w in bl): n['dvakrát'] += 1; continue
        M[k].append(q); V.append(q)
    N = 2 ** Z * 512
    def uv(la, lo): return (lo + 180) / 360 * N - .5, (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N - .5
    os.makedirs(tmp, exist_ok=True); K = {(int(u + d) // 512, int(v + c) // 512) for q in V for u, v in [uv(q[0], q[1])] for d in (0, 1) for c in (0, 1)}
    def stiahni(k):
        f = os.path.join(tmp, '%d_%d_%d.webp' % ((Z,) + k))
        if not os.path.exists(f): subprocess.run(['curl', '-fsS', '-m', '60', '--retry', '3', '-o', f, 'https://tiles.mapterhorn.com/%d/%d/%d.webp' % ((Z,) + k)], check=True)
    with ThreadPoolExecutor(12) as x: list(x.map(stiahni, K))
    T = {}
    def px(i, j):
        k = (i // 512, j // 512)
        if k not in T: m = cv2.imread(os.path.join(tmp, '%d_%d_%d.webp' % ((Z,) + k))).astype(np.float32); T[k] = m[..., 2] * 256 + m[..., 1] + m[..., 0] / 256 - 32768
        return float(T[k][j % 512, i % 512])
    von = []
    for la, lo, h, tv, sv, dom, _ in sorted(V, key=lambda q: (q[1], q[0])):
        u, v = uv(la, lo); i, j = int(u), int(v); a, b = u - i, v - j; y = (px(i, j) * (1 - a) + px(i + 1, j) * a) * (1 - b) + (px(i, j + 1) * (1 - a) + px(i + 1, j + 1) * a) * b
        von.append([round(lo * 1e6), round(la * 1e6), h, round(y), tv, sv, dom])
    f = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets', 'vysielace.json')
    open(f, 'w').write('{"v":[' + ',\n'.join(json.dumps(q, separators=(',', ':')) for q in von) + ']}\n')
    print(len(von), 'vysielačov, vynechané:', dict(n)); print('tvary', collections.Counter(q[4] for q in von), 'svetlá', collections.Counter(q[5] for q in von), os.path.getsize(f), 'B'); print([q for q in von if q[2] >= 80])


main(*sys.argv[1:4])
