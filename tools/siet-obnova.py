#!/usr/bin/env python3
"""My Trains: porovná koľajovú sieť hry (assets/siet) s vlastným skladom údajov OSM a obnoví ju bez zmeny čísel hrán.
Od čísel hrán závisí cestovný poriadok, depá, odstavené aj zamknuté vlaky, preto sa sieť nestavia nanovo.

Použitie:  python3 -I tools/siet-obnova.py zel.json.gz assets/siet [--zapis] [--podrobne]     (zel.json.gz robí tools/mapy/zeleznice.py)
Obnoví sa: rýchlosti, návestidlá, priecestia, názvy staníc.  Iba sa vypíše: nové a zrušené koľaje (nové dopĺňa tools/doplnit.py), nové a zrušené stanice.
Údaje © prispievatelia OpenStreetMap, licencia ODbL.
"""
import bisect, collections, gzip, json, math, os, sys
SRC, D = sys.argv[1:3]; ZAP, POD = '--zapis' in sys.argv, '--podrobne' in sys.argv
O = json.load(gzip.open(SRC, 'rt', encoding='utf8')); N = {int(k): v for k, v in O['n'].items()}; W = O['w']; ix = json.load(open(D + '/index.json'))
KY = 1112e-5 * 1.0; kx = lambda la: 0.0111412 * math.cos(math.radians(la / 1e7))  # metre na 1e-7 stupňa
KX0 = kx(487000000); X = lambda p: (p[0] * KX0, p[1] * 0.01112)
C, E = {}, {}
for nm, *_ in ix['c']:
    c = C[nm] = json.load(open(f'{D}/{nm}.json'))
    for q, e in enumerate(c['e']):
        a = b = 0; P = []
        for k in range(0, len(e['p']), 2): a += e['p'][k]; b += e['p'][k + 1]; P.append((a * kx(b) , b * 0.01112, a, b))
        # miestna mierka: x sa ráta z rozdielov, poloha na mriežke zo spoločnej mierky
        G = [(p[2] * KX0, p[3] * 0.01112) for p in P]; S = [0.0]
        for u, v in zip(P, P[1:]): S.append(S[-1] + math.hypot((v[2] - u[2]) * kx(u[3]), (v[3] - u[3]) * 0.01112))
        E[c['g'] + q] = dict(nm=nm, e=e, G=G, S=S, L=S[-1])
B = 40.0; grid = collections.defaultdict(list)
for i, q in E.items():
    for k in range(1, len(q['G'])):
        a, b = q['G'][k - 1], q['G'][k]; n = int(math.dist(a, b) / 15) + 1; hot = set()
        for t in range(n + 1): hot.add((int((a[0] + (b[0] - a[0]) * t / n) // B), int((a[1] + (b[1] - a[1]) * t / n) // B)))
        for z in hot: grid[z].append((i, k))
def naj(p, r, smer=None):
    """najbližšia hrana: (vzdialenosť, hrana, poloha v m, kosínus smeru); smer = jednotkový vektor, aby sa nebrala križujúca koľaj"""
    best = None; cx, cy = int(p[0] // B), int(p[1] // B)
    for u in (-1, 0, 1):
        for v in (-1, 0, 1):
            for i, k in grid.get((cx + u, cy + v), ()):
                q = E[i]; a, b = q['G'][k - 1], q['G'][k]; dx, dy = b[0] - a[0], b[1] - a[1]; ll = dx * dx + dy * dy or 1e-9; t = max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / ll)); d = math.hypot(a[0] + dx * t - p[0], a[1] + dy * t - p[1]); c = 0
                if smer: c = (dx * smer[0] + dy * smer[1]) / math.sqrt(ll)
                if d <= r and (not smer or abs(c) > .8) and (best is None or d < best[0]): best = (d, i, q['S'][k - 1] + (q['S'][k] - q['S'][k - 1]) * t, c)
    return best
def jed(a, b):
    l = math.dist(a, b) or 1e-9; return ((b[0] - a[0]) / l, (b[1] - a[1]) / l)
def rych(t):
    m = {'main': 2, 'branch': 1}.get(t.get('usage'), 0) if not t.get('service') else 0
    try: return int(t.get('maxspeed', ''))
    except ValueError: return 100 if m else 60 if t.get('usage') == 'branch' else 40
RAIL = [w for w in W if w[2].get('railway') == 'rail' and w[2].get('gauge', '1435').split(';')[0] in ('1435', '1520')]
# --- 1. koľaje zo skladu na hrany hry: pokrytie a rýchlosti
vz = collections.defaultdict(list); chyb = []; spolu = 0.0; smerN = {}
for wid, nd, t in RAIL:
    P = [X(N[n]) for n in nd if n in N]; v = rych(t); mimo = 0.0
    for n0, n1, a, b in zip(nd, nd[1:], P, P[1:]):
        if a == b: continue
        s = jed(a, b); smerN.setdefault(n0, (s, wid)); smerN[n1] = (s, wid); l = math.dist(a, b); n = max(1, round(l / 10)); spolu += l
        for k in range(n):
            f = (k + .5) / n; q = naj((a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f), 3.0, s)
            if q: vz[q[1]].append((q[2], v))
            else: mimo += l / n
    if mimo > 25: chyb.append((mimo, wid, t, nd))
# koľaje mimo siete hry sú väčšinou vlečky bez spojenia alebo cudzina; ukáž len tie, čo sa siete dotýkajú
dot = lambda nd: [n for n in (nd[0], nd[-1]) if n in N and naj(X(N[n]), 1.5)]
nove = sorted([q for q in chyb if dot(q[3])], reverse=True, key=lambda q: q[0])
zrus = [(E[i]['L'], i) for i in E if len(vz[i]) * 10 < E[i]['L'] * .5 - 15]; zrus.sort(reverse=True)
E5 = lambda s, L: max(0, min(100000, round(s / L * 1e5)))
# --- 2. rýchlosti: len keď sa úsek naozaj líši (hranice majú vôľu 25 m)
zmv = []
for i, q in E.items():
    A = sorted(vz[i])
    if len(A) * 10 < q['L'] * .8: continue
    st = q['e']['v']; f = lambda s: st[max(0, bisect.bisect_right([a / 1e5 * q['L'] for a, _ in st], s) - 1)][1]
    zle = sum(10 for s, v in A if f(s) != v and f(max(0, s - 25)) != v and f(s + 25) != v)
    if zle < 30: continue
    R = []
    for s, v in A:
        if not R or R[-1][1] != v: R.append([0 if not R else s, v])
    # drobné striedanie do 25 m je chyba priradenia na výhybke
    R = [r for k, r in enumerate(R) if k + 1 == len(R) or R[k + 1][0] - r[0] > 25 or k == 0 and len(R) == 1]; o = []
    for s, v in R:
        if not o or o[-1][1] != v: o.append([E5(s, q['L']) if o else 0, v])
    if zle >= 100 and o != st: zmv.append((zle, i, st, o))
# --- 3. návestidlá
KIND = (('m', 'main'), ('m', 'combined'), ('d', 'distant'), ('s', 'shunting')); nsg = collections.defaultdict(list)
for n, (lo, la, t) in N.items():
    if t.get('railway') != 'signal' or n not in smerN: continue
    kind = next((c for c, k in KIND if 'railway:signal:' + k in t), None)
    if not kind: continue
    q = naj(X((lo, la)), 3.0, smerN[n][0])
    if not q: continue
    dr = t.get('railway:signal:direction', 'forward'); tr = 1 if 'dwarf' in t.get('railway:signal:%s:height' % {'m': 'main', 'd': 'distant', 's': 'shunting'}[kind], '') else 0
    for w in (('forward', 'backward') if dr == 'both' else (dr,)): nsg[q[1]].append([q[1], E5(q[2], E[q[1]]['L']), 1 if (w == 'forward') == (q[3] > 0) else -1, kind, tr, t.get('ref', '')])
ssg = collections.defaultdict(list)
for c in C.values():
    for s in c.get('sg', []): ssg[s[0]].append(s)
def sediv(a, b, L, r): return a[2] == b[2] and a[3] == b[3] and abs(a[1] - b[1]) / 1e5 * L <= r
def okolo(s, S):  # to isté návestidlo môže po prichytení padnúť na susednú hranu pri uzle
    q = E[s[0]]; f = s[1] / 1e5 * q['L']; k = max(1, min(len(q['S']) - 1, bisect.bisect_left(q['S'], f))); u = (f - q['S'][k - 1]) / ((q['S'][k] - q['S'][k - 1]) or 1); return (q['G'][k - 1][0] + (q['G'][k][0] - q['G'][k - 1][0]) * u, q['G'][k - 1][1] + (q['G'][k][1] - q['G'][k - 1][1]) * u)
def rozd(A, B_, r=12.0):  # poloha na hrane sa prepočtom posunie o pár metrov, to nie je zmena
    M = collections.defaultdict(list)
    for L in B_.values():
        for s in L: p = okolo(s, 0); M[(int(p[0] // 20), int(p[1] // 20))].append((p, s))
    o = []
    for L in A.values():
        for s in L:
            p = okolo(s, 0); c = (int(p[0] // 20), int(p[1] // 20))
            if not any(math.dist(p, z) <= r and s[3] == w[3] for a in (-1, 0, 1) for b in (-1, 0, 1) for z, w in M.get((c[0] + a, c[1] + b), ())): o.append(s)
    return o
sg_nove, sg_zrus = rozd(nsg, ssg), rozd(ssg, nsg)
refz = [(a, b) for i in nsg for a in nsg[i] for b in ssg.get(i, ()) if sediv(a, b, E[i]['L'], 4) and (a[5] != b[5])]
sg_nove = [s for s in sg_nove if 50 < s[1] < 99950]
# --- 4. priecestia
ROAD = {'primary': 8, 'secondary': 7, 'tertiary': 6.5, 'unclassified': 5.5, 'residential': 5.5, 'service': 4.5, 'track': 3.5, 'living_street': 5}; ces = collections.defaultdict(list)
for wid, nd, t in W:
    if t.get('highway') in ROAD:
        for k, n in enumerate(nd):
            if n in N and N[n][2].get('railway') == 'level_crossing':
                a, b = X(N[nd[max(0, k - 1)]]), X(N[nd[min(len(nd) - 1, k + 1)]]); ces[n].append((math.dist(a, b), a, b, ROAD[t['highway']], t['highway']))
nx, sx = {}, collections.defaultdict(list)
for c in C.values():
    for s in c.get('x', []): sx[s[0]].append(s)
nx = collections.defaultdict(list)
for n, l in ces.items():
    q = naj(X(N[n]), 3.0)
    if not q or n not in smerN: continue
    _, a, b, wd, hw = max(l); u = jed(a, b); nx[q[1]].append([q[1], E5(q[2], E[q[1]]['L']), round(u[0], 3), round(-u[1], 3), wd, int(hw == 'track'), int(N[n][2].get('crossing:barrier', 'no') not in ('no',))])
def rozx(A, B_):
    M = [(okolo(s, 0), s) for L in B_.values() for s in L]; G = collections.defaultdict(list)
    for p, s in M: G[(int(p[0] // 20), int(p[1] // 20))].append((p, s))
    o = []
    for L in A.values():
        for s in L:
            p = okolo(s, 0); c = (int(p[0] // 20), int(p[1] // 20)); m = [w for _, _, w in sorted((s[0] != w[0], math.dist(p, z), w) for a in (-1, 0, 1) for b in (-1, 0, 1) for z, w in G.get((c[0] + a, c[1] + b), ()) if math.dist(p, z) <= 12)]
            o.append((s, m))
    return o
rx = rozx(nx, sx); x_nove = [s for s, m in rx if not m]; x_zav = [(s, m[0]) for s, m in rx if m and s[6] != m[0][6]]; x_zrus = [s for s, m in rozx(sx, nx) if not m]
q_ = []
for s in x_nove:  # dve cesty cez ten istý bod = jedno priecestie
    if 50 < s[1] < 99950 and not any(z[0] == s[0] and abs(z[1] - s[1]) / 1e5 * E[s[0]]['L'] < 6 for z in q_): q_.append(s)
x_nove = q_
# --- 5. stanice
OS = [(t['name'].replace('Výh. ', 'Výhybňa '), lo, la, t['railway']) for n, (lo, la, t) in N.items() if t.get('railway') in ('station', 'halt') and t.get('name')]
for wid, nd, t in W:
    if t.get('railway') in ('station', 'halt') and t.get('name'): L = [N[n] for n in nd if n in N]; OS.append((t['name'].replace('Výh. ', 'Výhybňa '), sum(q[0] for q in L) / len(L), sum(q[1] for q in L) / len(L), t['railway']))
prem = []; st_zrus = []
for k, s in enumerate(ix['st']):
    p = X((s[1], s[2])); b = sorted((math.dist(p, X((q[1], q[2]))), q) for q in OS if abs(q[1] - s[1]) < 60000 and abs(q[2] - s[2]) < 40000)
    if any(q[0] == s[0] and d < 400 for d, q in b): continue
    if b and b[0][0] < 60: prem.append((k, s[0], b[0][1][0]))
    else: st_zrus.append((k, s[0], b[:1]))
st_nove = [q for q in OS if not any(abs(q[1] - s[1]) < 60000 and math.dist(X((q[1], q[2])), X((s[1], s[2]))) < 1500 and (s[0] == q[0] or math.dist(X((q[1], q[2])), X((s[1], s[2]))) < 60) for s in ix['st']) and naj(X((q[1], q[2])), 38)]
misto = lambda i: '%.5f,%.5f' % ((lambda q: (sum(q['e']['p'][1:2]) / 1e7, q['e']['p'][0] / 1e7))(E[i]))
print('údaje skladu z', O['cas'], '| hrán', len(E), 'km siete %.0f' % (sum(q['L'] for q in E.values()) / 1000), '| koľají v sklade %.0f km' % (spolu / 1000))
print('rýchlosti zmenené na hranách:', len(zmv)); print('návestidlá: v hre', sum(map(len, ssg.values())), 'v sklade', sum(map(len, nsg.values())), 'nové', len(sg_nove), 'zrušené', len(sg_zrus), 'iné označenie', len(refz))
print('priecestia: nové', len(x_nove), 'zrušené', len(x_zrus), 'zmena závor', len(x_zav)); print('stanice: premenované', prem, 'chýbajú v sklade', len(st_zrus), 'nové pri sieti', [(q[0], q[3]) for q in st_nove][:20])
print('nové koľaje pripojené na sieť:', len(nove), 'km %.1f' % (sum(q[0] for q in nove) / 1000), '| hrany bez koľaje v sklade:', len(zrus), 'km %.1f' % (sum(q[0] for q in zrus) / 1000))
if POD:
    for q in nove[:40]: p = N[q[3][len(q[3]) // 2]]; print('  nová', q[1], round(q[0]), 'm', q[2].get('service', q[2].get('usage', '')), q[2].get('name', ''), '%.5f,%.5f' % (p[1] / 1e7, p[0] / 1e7))
    for q in zrus[:25]: print('  bez koľaje', q[1], round(q[0]), 'm', misto(q[1]))
    for q in zmv[:15]: print('  rýchlosť', q[1], q[0], 'm', q[2], '->', q[3], misto(q[1]))
    for q in sg_nove[:8]: print('  návestidlo +', q, misto(q[0]))
    for q in sg_zrus[:8]: print('  návestidlo -', q, misto(q[0]))
    for q in st_zrus: print('  stanica -', q)
if ZAP:
    zm = set()
    for z, i, a, b in zmv: E[i]['e']['v'] = b; zm.add(E[i]['nm'])
    for L, k, zr in ((sg_nove, 'sg', sg_zrus), (x_nove, 'x', x_zrus)):
        for q in zr: C[E[q[0]]['nm']][k].remove(q); zm.add(E[q[0]]['nm'])
        for q in L: C[E[q[0]]['nm']].setdefault(k, []).append(q); zm.add(E[q[0]]['nm'])
    for a, b in x_zav: b[6] = a[6]; zm.add(E[b[0]]['nm'])
    for a, b in refz: b[5] = a[5]; zm.add(E[b[0]]['nm'])
    for k, a, b in prem: ix['st'][k][0] = b
    for nm in zm: json.dump(C[nm], open(f'{D}/{nm}.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    ix['r'] = ix.get('r', 0) + 1  # nový čas súboru index.json = prehliadače si stiahnu nové štvorce
    if zm or prem: json.dump(ix, open(D + '/index.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    print('zapísané štvorce:', len(zm), sorted(zm))
