#!/usr/bin/env python3
"""Športoviská celého Slovenska (assets/ihriska) z OpenStreetMap: druh, poloha, otočenie, rozmery, povrch.

Výstup: súbory po 0,2° (názov = celá časť dĺžka*5 _ šírka*5), v každom zoznam [druh, x, y, uhol, dĺžka, šírka, povrch, ...].
  x, y = milióntiny stupňa od rohu štvorca, uhol v desatinách stupňa (os dĺžky, 0 = na východ, kladný k juhu), rozmery v decimetroch.
  Dráha (15): [15, x, y, šírka, povrch, uzavretá, dx, dy, dx, dy…] body voči x, y. Tribúna (16) má na konci stranu, na ktorú sa pozerá, a 1 = veľká.
Druhy a povrchy sú v src/ihriska.js. Po zmene tam zvýšiť VER.

Použitie: python3 -I tools/ihriska.py ihriska.json
  curl -A my-trains --data-urlencode 'data=[out:json][timeout:280];area["ISO3166-1"="SK"][admin_level=2]->.a;(way["leisure"~"^(pitch|track)$"](area.a);way["building"~"^(grandstand|stadium)$"](area.a);way["leisure"="bleachers"](area.a);way["leisure"="playground"](area.a););out tags geom;' <overpass>/api/interpreter -o ihriska.json
Potrebuje: pip install opencv-python-headless numpy
"""
import collections, json, math, os, shutil, sys
import cv2, numpy as np

CIEL = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets', 'ihriska')
FUTBAL, MALE, TENIS, BASKET, VOLEJ, PLAZ, MULTI, HOKEJ, HADZ, STOL, SKATE, SEKTOR, KONE, PETANG, DETSKE, DRAHA, TRIB, PLOCHA, BEJZBAL, CVIC = range(20)
SPORT = {'soccer': FUTBAL, 'soocer': FUTBAL, 'football': FUTBAL, 'american_football': FUTBAL, 'rugby_union': FUTBAL, 'futsal': MALE, 'field_hockey': MALE, 'tennis': TENIS, 'padel': TENIS, 'badminton': VOLEJ, 'basketball': BASKET, 'streetball': BASKET, 'netball': BASKET,
         'volleyball': VOLEJ, 'beachvolleyball': PLAZ, 'multi': MULTI, 'ice_hockey': HOKEJ, 'hockey': HOKEJ, 'ball_hockey': HOKEJ, 'ice_skating': HOKEJ, 'roller_skating': HOKEJ, 'handball': HADZ, 'team_handball': HADZ, 'table_tennis': STOL, 'skateboard': SKATE, 'athletics': SEKTOR, 'long_jump': SEKTOR,
         'equestrian': KONE, 'horse_racing': KONE, 'boules': PETANG, 'petanque': PETANG, 'baseball': BEJZBAL, 'softball': BEJZBAL, 'fitness': CVIC, 'gymnastics': CVIC, 'street_workout': CVIC}
# povrch: 0 neznámy, 1 tráva, 2 umelá tráva, 3 antuka, 4 asfalt a betón, 5 tartan a guma, 6 piesok, 7 štrk a zem, 8 tvrdý kurt
POVRCH = {'grass': 1, 'artificial_turf': 2, 'clay': 3, 'asphalt': 4, 'paved': 4, 'concrete': 4, 'concrete:plates': 4, 'paving_stones': 4, 'grass_paver': 4, 'tartan': 5, 'rubber': 5, 'plastic': 5, 'sand': 6, 'ground': 7, 'fine_gravel': 7, 'gravel': 7, 'dirt': 7, 'unpaved': 7, 'mud': 7, 'pebblestone': 7, 'acrylic': 8, 'decoturf': 8}
VYNECHAT = {'shooting', 'motocross', 'paintball', 'model_aerodrome', 'golf', 'cycling', 'bmx', 'chess', 'airsoft', 'archery', 'climbing', 'karting', 'dog_training', 'motor', 'skiing', 'swimming'}
KY = 110900


def obdlznik(e):
    g = e['geometry']; la, lo = g[0]['lat'], g[0]['lon']; kx = 111320 * math.cos(math.radians(la))
    p = np.array([[(q['lon'] - lo) * kx, -(q['lat'] - la) * KY] for q in g], 'float32')
    (cx, cy), (w, h), a = cv2.minAreaRect(p)
    if h > w:
        w, h, a = h, w, a + 90
    return lo + cx / kx, la - cy / KY, a % 180, w, h, cv2.contourArea(p) / max(1, w * h), p - np.array([cx, cy], 'float32')


def main(f):
    E = json.load(open(f))['elements']; von = []; n = collections.Counter()
    for e in E:
        t = e.get('tags', {})
        if len(e.get('geometry', [])) < 2 or t.get('indoor') == 'yes' or t.get('location') == 'indoor' or t.get('covered') == 'yes':
            continue
        lon, lat, a, L, W, plno, p = obdlznik(e); po = POVRCH.get(t.get('surface', '').split(';')[0], 0); le = t.get('leisure'); s = t.get('sport', '').split(';')
        if le == 'track':
            if not {'athletics', 'running'} & set(s) or L < 25:
                continue
            z = e['geometry'][0] == e['geometry'][-1]; c = cv2.approxPolyDP(p.reshape(-1, 1, 2), 0.35, z).reshape(-1, 2); plo = cv2.contourArea(p) / max(1, cv2.arcLength(p, True))
            if t.get('area') == 'yes' or (z and plo < 6 and len(p) > 12):
                continue  # plocha alebo obrys, nie os dráhy
            pp = [int(round(v)) for d in np.diff(np.vstack([c, c[:1]]) if z else c, axis=0) for v in d * 10]
            von.append((9e9, lon + c[0][0] / (111320 * math.cos(math.radians(lat))), lat - c[0][1] / KY, [DRAHA, int(round(min(9, max(2.5, float(t.get('width', 0) or 0) or (6.1 if z else 5))) * 10)), po, int(z)], pp)); n['dráha'] += 1; continue
        if t.get('building') == 'grandstand' or le == 'bleachers':
            if L < 4 or W < 1.5 or plno < 0.6 or L > 160 or W > 40:
                continue
            von.append((1, lon, lat, [TRIB, a, L, W, 0, None, int(t.get('building') == 'grandstand')], None)); n['tribúna'] += 1; continue
        if le == 'playground':
            if not 40 < L * W < 9000:
                continue
            k = DETSKE
        elif le == 'pitch':
            if set(s) & VYNECHAT and not set(s) & set(SPORT):
                continue
            Z = [SPORT[q] for q in s if q in SPORT]; k = MULTI if len(set(Z)) > 1 else Z[0] if Z else PLOCHA
            if k == PLOCHA and plno > 0.85:  # šport nie je zapísaný: podľa rozmerov
                k = FUTBAL if L > 75 and W > 42 and L / W < 2.3 else MULTI if 24 < L < 62 and 12 < W < 34 and L / W < 2.6 else PLOCHA
            if k == FUTBAL and L < 68:
                k = MALE
            if k in (FUTBAL, MALE, TENIS, BASKET, VOLEJ, PLAZ, MULTI, HADZ, HOKEJ) and plno < 0.8:
                k = PLOCHA
        else:
            continue
        if L * W < 6 or L > 400:
            continue
        von.append((L * W, lon, lat, [k, a, L, W, po], [(int(round(x * 10)), int(round(y * 10))) for x, y in cv2.approxPolyDP(p.reshape(-1, 1, 2), 0.5, True).reshape(-1, 2)] if (plno < 0.88 and k in (PLOCHA, DETSKE, SKATE, KONE)) or (plno < 0.97 and k == TENIS) else None)); n[k] += 1
    S = collections.defaultdict(list); hry = [(q[1], q[2]) for q in von if q[3][0] in (FUTBAL, MALE, TENIS, HOKEJ, MULTI, KONE, BASKET, HADZ, PLAZ, VOLEJ)]
    for _, lon, lat, d, pts in sorted(von, key=lambda q: -q[0]):
        c = (math.floor(lon * 5), math.floor(lat * 5)); x, y = round((lon - c[0] / 5) * 1e6), round((lat - c[1] / 5) * 1e6); kx = 111320 * math.cos(math.radians(lat))
        if d[0] == DRAHA:
            S[c].append([DRAHA, x, y, d[1], d[2], d[3], *pts]); continue
        o = [d[0], x, y, round(d[1] * 10), round(d[2] * 10), round(d[3] * 10), d[4]]
        if d[0] == TRIB:  # strana k najbližšiemu ihrisku, kladná = v smere +v (kolmo na dĺžku)
            q = min(hry, key=lambda q: math.hypot((q[0] - lon) * kx, (q[1] - lat) * KY)); b = ((q[0] - lon) * kx, -(q[1] - lat) * KY); r = math.radians(d[1]); o += [1 if -math.sin(r) * b[0] + math.cos(r) * b[1] > 0 else -1, d[6]]
        elif pts:  # tvar mimo obdĺžnika: body voči stredu
            o.append([v for q in pts for v in q])
        S[c].append(o)
    shutil.rmtree(CIEL, ignore_errors=True); os.makedirs(CIEL); b = 0
    for c, l in S.items():
        f = os.path.join(CIEL, f'{c[0]}_{c[1]}.json'); open(f, 'w').write(json.dumps(l, separators=(',', ':'))); b += os.path.getsize(f)
    print(len(S), 'súborov', round(b / 1e3), 'kB', dict(n), 'najväčší', max(map(len, S.values())))


main(sys.argv[1])
