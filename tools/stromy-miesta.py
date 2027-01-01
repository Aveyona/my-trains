#!/usr/bin/env python3
"""My Trains: stromy a kry na presných miestach mimo staníc (okolie letísk a podobne) podľa zoznamov z leteckej snímky a pohľadu z ulice.

Každé miesto má súbor tools/stromy-miesta/<meno>.json:
  "miesto": názov, "zdroj": odkiaľ sú údaje,
  "stromy": [[šírka, dĺžka, druh, výška v metroch], …]          jednotlivé stromy
  "pasy":   [{"druh": "kry" | "breh" | "stromy", "sirka": metre, "body": [[šírka, dĺžka], …]}, …]   pás pozdĺž čiary (medza, breh potoka, stromoradie)
  "bez":    [[[šírka, dĺžka], …], …]                              nepovinné: plochy, kde hra sama nesadí nič (na ploche ostanú len stromy zo zoznamu)
Druhy stromov: ovocny, listnac, lipa, javor, jasen, dub, breza, topol, vrba, jelsa, agat, jarabina, smrek, borovica, smrekovec, jedla, tuja, ker.
Pás „kry“ = kry a sem-tam nízky strom, „breh“ = vŕby, jelše a kry, „stromy“ = súvislý rad listnáčov s krami.
Okolo každého stromu a pásu hra vlastné (vymyslené) stromy vynechá, aby nestáli dva na sebe.

Použitie: python3 tools/stromy-miesta.py   → prepíše data/stromy-miesta.json (číta ho src/stromy-miesta.js), potom npm run build. Dá sa spúšťať opakovane, výsledok je vždy rovnaký.
"""
import glob, json, math, os, random, sys, zlib
T = os.path.dirname(os.path.abspath(__file__)); VON = os.path.join(T, '..', 'data', 'stromy-miesta.json')
# druh: (poradie v STROMY v src/stromy.js, výška modelu v metroch)
DRUHY = {'smrek': (0, 15.5), 'jasen': (2, 14), 'javor': (3, 8.6), 'ker': (4, 2.4), 'borovica': (5, 16), 'breza': (6, 13), 'tuja': (7, 16.5), 'topol': (8, 21), 'dub': (9, 16), 'vrba': (10, 10.5), 'agat': (11, 14),
         'smrekovec': (12, 16.5), 'jedla': (14, 18), 'ovocny': (15, 5.2), 'buk': (16, 18), 'hrab': (17, 13), 'lipa': (18, 15), 'jelsa': (20, 14), 'jarabina': (21, 8)}
LISTNAC = ['javor', 'lipa', 'jasen', 'javor', 'hrab']   # „listnac“ bez bližšieho určenia: druh sa vyberie podľa miesta, vždy rovnako
PASY = {'kry': [('ker', 2.4, 78), ('javor', 5, 9), ('ovocny', 4.5, 7), ('jarabina', 5, 6)], 'breh': [('ker', 2.6, 40), ('vrba', 8, 25), ('jelsa', 9, 25), ('jasen', 9, 10)], 'stromy': [('ker', 2.4, 25), ('javor', 8, 25), ('lipa', 11, 20), ('jasen', 11, 20), ('hrab', 9, 10)]}
KY = 111200.0
def miesto(f):
    d = json.load(open(f, encoding='utf-8')); meno = os.path.basename(f)[:-5]; r = random.Random(zlib.crc32(meno.encode())); S = []; V = []; B = []
    B += [p[:2] for p in d.get('stromy', [])] + [q for p in d.get('pasy', []) for q in p['body']] + [q for P in d.get('bez', []) for q in P]
    if not B: sys.exit(f + ': bez bodov')
    la0 = sum(b[0] for b in B) / len(B); lo0 = sum(b[1] for b in B) / len(B); KX = 111320 * math.cos(math.radians(la0))
    m = lambda la, lo: ((lo - lo0) * KX, (la - la0) * KY); g = lambda x, y: [round((lo0 + x / KX) * 1e7), round((la0 + y / KY) * 1e7)]
    def strom(x, y, druh, h):
        if druh == 'listnac': druh = LISTNAC[(int(x * 3) * 7 + int(y * 3)) % len(LISTNAC)]
        if druh not in DRUHY: sys.exit('%s: neznámy druh %s' % (f, druh))
        t, H = DRUHY[druh]; S.append(g(x, y) + [t, max(30, min(170, round(h / H * 100)))])
    for la, lo, druh, h in d.get('stromy', []):
        x, y = m(la, lo); strom(x, y, druh, h); V.append([g(x + a, y + b) for a, b in ((-6, -6), (6, -6), (6, 6), (-6, 6))])
    for p in d.get('pasy', []):
        if p['druh'] not in PASY: sys.exit('%s: neznámy pás %s' % (f, p['druh']))
        L = [m(*q) for q in p['body']]; w = p.get('sirka', 5) / 2; Z = PASY[p['druh']]; vaha = sum(z[2] for z in Z); lava = []; prava = []
        for i, (a, b) in enumerate(zip(L, L[1:])):
            dx, dy = b[0] - a[0], b[1] - a[1]; l = math.hypot(dx, dy) or 1; ux, uy = dx / l, dy / l; k = 0.8 + r.random() * 2
            while k < l:
                q = r.random() * vaha
                for druh, h, v in Z:
                    q -= v
                    if q < 0: break
                o = (r.random() - .5) * 2 * w * (0.5 if druh != 'ker' else 1); strom(a[0] + ux * k - uy * o, a[1] + uy * k + ux * o, druh, h * (0.7 + r.random() * 0.6)); k += (2.6 if druh == 'ker' else 5.5) * (0.7 + r.random() * 0.7)
            e = w + 5; z0 = -e if i == 0 else 0; z1 = l + e if i == len(L) - 2 else l   # pruh okolo pásu, kde hra sama nesadí
            V.append([g(a[0] + ux * z0 - uy * e, a[1] + uy * z0 + ux * e), g(a[0] + ux * z1 - uy * e, a[1] + uy * z1 + ux * e), g(a[0] + ux * z1 + uy * e, a[1] + uy * z1 - ux * e), g(a[0] + ux * z0 + uy * e, a[1] + uy * z0 - ux * e)])
    for P in d.get('bez', []): V.append([g(*m(*q)) for q in P])
    R = max(math.hypot(*m(*b)) for b in B) + 20
    return meno, {'n': d.get('miesto', meno), 'p': g(0, 0), 'r': round(R), 's': S, 'v': V}
if __name__ == '__main__':
    O = dict(miesto(f) for f in sorted(glob.glob(os.path.join(T, 'stromy-miesta', '*.json'))))
    json.dump(O, open(VON, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); print('miest', len(O), 'stromov a krov', sum(len(q['s']) for q in O.values()), os.path.getsize(VON) // 1024, 'kB')
    for k, q in O.items(): print(' ', k, q['n'], len(q['s']), 'kusov, dosah', q['r'], 'm')
