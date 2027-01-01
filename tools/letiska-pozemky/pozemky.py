#!/usr/bin/env python3
"""Pozemky pri letiskách na kúpu (My Planes aj My Trains): pridá ich na koniec assets/pozemky.json. python3 tools/letiska-pozemky/pozemky.py [--zapis]

Pozemok 90 × 40 m leží vnútri hranice letiska (hr v assets/letiska.json), rovnobežne s hlavnou dráhou, najmenej 30 m od kraja dráhy, mimo, rolovacích dráh, plôch a budov.
Vnútri hranice hra nekreslí stromy ani domy, preto na pozemku nič nestojí. Letiská bez hranice, vojenské a zrušené pozemok nemajú.
Kód pozemku je kód letiska ICAO a poradie (LZNI1), pole let = kľúč letiska: kúpiť ho smie len hráč s právom na tom letisku (includes/pozemky.php).
Poradie v assets/pozemky.json sa nesmie meniť a nič sa z neho nemaže, preto skript už zapísané pozemky nechá a pridá len chýbajúce.
Bez --zapis len vypíše, čo by pridal."""
import json, math, os, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
W, H, CENA = 90, 40, 5500000  # rozmer a cena ako malý pozemok pri trati
PAS, KONIEC, OKRAJ = 30, 150, 12  # metre od kraja dráhy, za koncom dráhy a od ostatných prvkov

def rect(cx, cy, l, w, az):
    """rohy obdĺžnika: stred, dĺžka v smere azimutu az (stupne od severu), šírka naprieč; [východ, sever] v metroch"""
    s, c = math.sin(math.radians(az)), math.cos(math.radians(az))
    return [(cx + a * s * l / 2 + b * c * w / 2, cy + a * c * l / 2 - b * s * w / 2) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]

def vnutri(P, x, y):
    n, o = len(P), False
    for i in range(n):
        (x1, y1), (x2, y2) = P[i], P[(i + 1) % n]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: o = not o
    return o

def body(cx, cy, az, okraj=0, obvod=False):
    """mriežka bodov pozemku po 10 m (obvod = len okraj)"""
    s, c = math.sin(math.radians(az)), math.cos(math.radians(az)); o = []; a, b = W // 2 + okraj, H // 2 + okraj
    for i in range(-a, a + 1, 10):
        for j in range(-b, b + 1, 10):
            if not obvod or abs(i) > a - 10 or abs(j) > b - 10: o.append((cx + i * s + j * c, cy + i * c - j * s))
    return o

def main():
    L = json.load(open(R + '/assets/letiska.json'))['L']; B = json.load(open(R + '/tools/letisko-areal-podorysy.json'))
    F = R + '/assets/pozemky.json'; D = json.load(open(F)); mam = {p['id'] for p in D['p']}; nove = []
    for a in L:
        if not a.get('hr') or a.get('zr') or a['typ'] == 'vojenske': continue
        kod = (a['icao'] or a['id']).upper()[:6] + '1'
        if kod in mam: continue
        lo0, la0 = a['p']; kx = 111320 * math.cos(math.radians(la0 / 1e7)) / 1e7; ky = 111200 / 1e7
        xy = lambda p: ((p[0] - lo0) * kx, (p[1] - la0) * ky)
        hr = [(e / 10, n / 10) for e, n in a['hr']]; P = a['prvky'] + B.get(a['id'], [])
        drahy = sorted([e for e in a['prvky'] if e['q'] == 0], key=lambda e: -e['l'])
        if not drahy: continue
        d = drahy[0]; az = d['a'] / 10; dx, dy = xy(d['p']); prek = []
        for e in P:
            x, y = xy(e['p'])
            prek.append(rect(x, y, e['l'] / 10 + 2 * (KONIEC if e['q'] == 0 else OKRAJ), e['w'] / 10 + 2 * PAS if e['q'] == 0 else e['w'] / 10 + 2 * OKRAJ, e['a'] / 10))
        kruh = [(sum(x for x, _ in q) / 4, sum(y for _, y in q) / 4, math.hypot(q[0][0] - q[2][0], q[0][1] - q[2][1]) / 2) for q in prek]
        stavby = [xy(e['p']) for e in P if e['q'] >= 2] or [(dx, dy)]; naj = None
        s, c = math.sin(math.radians(az)), math.cos(math.radians(az))
        for po in range(-int(d['l'] / 20) + 60, int(d['l'] / 20) - 59, 30):
            for bok in [k * z for k in range(int(d['w'] / 20) + PAS + H // 2, 320, 5) for z in (1, -1)]:
                cx, cy = dx + po * s + bok * c, dy + po * c - bok * s
                if not vnutri(hr, cx, cy) or not all(vnutri(hr, x, y) for x, y in body(cx, cy, az, 3, True)): continue
                bl = [q for q, (qx, qy, qr) in zip(prek, kruh) if math.hypot(cx - qx, cy - qy) < qr + 55]
                if bl and any(vnutri(q, x, y) for q in bl for x, y in body(cx, cy, az)): continue
                m = min(math.hypot(cx - x, cy - y) for x, y in stavby) + abs(bok) / 4  # čo najbližšie k budovám a plochám
                if naj is None or m < naj[0]: naj = (m, cx, cy)
        if not naj: print('nezmestí sa:', a['n']); continue
        nove.append({'id': kod, 'm': 'Letisko ' + a['n'], 'n': 'Letisko ' + a['n'] + ' 1', 'v': 'm', 'nv': 1, 'let': a['id'], 'lo': round(lo0 + naj[1] / kx), 'la': round(la0 + naj[2] / ky), 'u': round((az - 90) % 360, 2), 'w': W, 'h': H, 'cena': CENA})
    print(len(nove), 'nových pozemkov:', ', '.join(p['id'] for p in nove))
    if '--zapis' in sys.argv and nove:
        D['p'] += nove; json.dump(D, open(F, 'w'), ensure_ascii=False, separators=(',', ':'))

main()
