#!/usr/bin/env python3
"""Vyberie z budov s koľajou (tools/depa-hladaj.mjs) depá a dielne a zapíše assets/depa.json.

Depo = hala na železničnom pozemku alebo pri značke výtopne, dielne či točne; inde len menšia hala pri stanici, v ktorej sa koľaj končí. Fabriky sa vynechávajú.
Druh budovy (t): bez neho je to depo, teda hala s točňou, dielňou alebo výtopňou v okolí či s tromi a viac koľajami. Ostatné sú sklad, prekladisko (veľká hala) alebo vyroba (priemyselný areál),
tam sa neopravuje, ale nakladá a vykladá. Prípady, ktoré sa z mapy nedajú rozoznať, sú vo VYNIMKY.
Výstup: [{t: druh, s: stanica, p: [lon*1e7, lat*1e7], h: výška z mapy, o: [[dlon, dlat]…] obrys voči p, e: [čísla hrán koľajovej siete, ktoré vchádzajú dnu]}]
Čísla hrán platia pre aktuálnu assets/siet: po jej novom vygenerovaní treba oba nástroje spustiť znova, a predtým tools/tocne.py.

Použitie: python3 tools/depa-vyber.py haly.json landuse.json.gz znacky.json
  landuse.json.gz: way["landuse"="railway"] zo SR, out tags geom;  znacky.json: railway=depot|engine_shed|roundhouse|workshop|turntable a budovy s názvom depo
"""
import collections, gzip, json, math, os, re, sys
KOR = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SIET = KOR + '/assets/siet/'
haly, land, znacky = sys.argv[1:4]
O = json.load(open(haly)); L = json.loads(gzip.open(land).read())['elements']; D = json.load(open(znacky))['elements']
# (stanica, plocha v m²): druh podľa názvu, prevádzkovateľa alebo hráčov; None = prístrešok alebo krytá stanica, nie hala
VYNIMKY = {('Trnava', 3936): '', ('Liptovský Mikuláš', 176): '', ('Košice predmestie', 3333): '', ('Košice predmestie', 3126): '', ('Čierna nad Tisou zastávka', 6394): 'prekladisko', ('Bratislava-Nové Mesto', 2573): 'prekladisko',
           ('Poprad-Tatry', 1569): None, ('Bratislava hlavná stanica', 205): None, ('Bratislava-Vinohrady', 161): None, ('Štúrovo', 1218): None}
ZNAK = {'turntable': 400, 'roundhouse': 400, 'workshop': 370, 'service_station': 210, 'engine_shed': 100, 'traverser': 160}
FABRIKA = {'industrial', 'commercial', 'retail', 'quarry', 'military'}


def vn(P, x, y):
    v = False
    for a, b in zip(P, P[1:]):
        if (a[1] > y) != (b[1] > y) and x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]: v = not v
    return v


def mt(a, b): return math.hypot((a[0] - b[0]) * 73000, (a[1] - b[1]) * 111200)


G = collections.defaultdict(list)
for w in L:
    P = [(p['lon'], p['lat']) for p in w.get('geometry', [])]
    if P:
        X = [p[0] for p in P]; Y = [p[1] for p in P]
        for i in range(int(min(X) * 50), int(max(X) * 50) + 1):
            for j in range(int(min(Y) * 50), int(max(Y) * 50) + 1): G[i, j].append(P)
T = []
for e in D:
    t = e['tags']; g = e.get('geometry') or [{'lat': e.get('lat'), 'lon': e.get('lon')}]
    if t.get('operator') == 'DPB' or re.search('Packeta|GLS', t.get('name', '')) or t.get('landuse') == 'depot' or not g[0].get('lat') or t.get('railway') in ('traverser', 'tram_stop', 'platform', 'halt'): continue
    T.append(((sum(p['lon'] for p in g) / len(g), sum(p['lat'] for p in g) / len(g)), 220 if t.get('railway') == 'turntable' else 60))
def druh(o):
    k = (o['st'], round(o['ar']))
    if k in VYNIMKY: return VYNIMKY[k]
    for e in D:
        g = e.get('geometry') or [e]; r = ZNAK.get(e['tags'].get('railway'), 0)
        if r and e['tags'].get('operator') != 'DPB' and g[0].get('lat') and mt(o['c'], (sum(p['lon'] for p in g) / len(g), sum(p['lat'] for p in g) / len(g))) < r: return ''
    if sum(q['b'] - q['a'] > 8 for q in o['k']) >= 3: return ''
    return 'vyroba' if 'industrial' in o['lu'] else 'prekladisko' if o['ar'] > 1300 else 'sklad'


# súvislosť siete: vchádza sa len tam, kam sa dá dôjsť z hlavnej trate
E, adj = {}, collections.defaultdict(set)
for f in os.listdir(SIET):
    if f != 'index.json':
        d = json.load(open(SIET + f)); E.update({d['g'] + q: e for q, e in enumerate(d['e'])})
for i, e in E.items():
    for c in (e.get('a') or []) + (e.get('b') or []): adj[i].add(c >> 1); adj[c >> 1].add(i)
for t in json.load(open(KOR + '/assets/tocne.json')):  # cez točňu sa dá prejsť na každú jej koľaj
    for k in t['k']: adj[t['k'][0] >> 1].add(k >> 1); adj[k >> 1].add(t['k'][0] >> 1)
vid = {i for i, e in E.items() if e.get('m') == 2}; Q = list(vid)
while Q:
    for y in adj[Q.pop()]:
        if y in E and y not in vid: vid.add(y); Q.append(y)
V = []
for o in O:
    c = o['c']; zel = any(vn(P, *c) for P in G[int(c[0] * 50), int(c[1] * 50)]) or any(mt(c, p) < r for p, r in T); fab = bool(set(o['lu']) & FABRIKA); kon = any(k['za'] or k['zb'] for k in o['k']); dl = max(k['b'] - k['a'] for k in o['k'])
    if dl >= 14 and 90 < o['ar'] < 7000 and (zel or (kon and o['ar'] < 1300 and o['d'] < (250 if fab else 800))): V.append(o)
# haly hneď vedľa depa patria k nemu, aj keď koľaj prechádza naskrz
V += [o for o in O if o not in V and max(k['b'] - k['a'] for k in o['k']) >= 14 and 90 < o['ar'] < 2500 and any(mt(o['c'], v['c']) < 130 for v in V)]
W = []
for o in sorted(V, key=lambda o: -o['ar']):
    if any(mt(o['c'], w['c']) < max(12, .25 * math.sqrt(w['ar'])) for w in W): continue
    if any(k['e'] in vid and k['b'] - k['a'] > 9 for k in o['k']): W.append(o)
    else: print('bez spojenia s traťou:', o['st'], o['c'][::-1], o['ar'], 'm²')
W.sort(key=lambda o: (o['st'], -o['ar'])); von = []
for o in W:
    t = druh(o)
    if t is None: continue
    p = [round(o['c'][0] * 1e7), round(o['c'][1] * 1e7)]; R = o['R'][0]; R = R[:-1] if R[0] == R[-1] else R
    von.append({**({'t': t} if t else {}), 's': o['st'], 'p': p, 'h': o['h'] or 5, 'o': [[round(x * 1e7) - p[0], round(y * 1e7) - p[1]] for x, y in R], 'e': sorted({k['e'] for k in o['k'] if k['b'] - k['a'] > 1})})
open(KOR + '/assets/depa.json', 'w').write('[' + ',\n'.join(json.dumps(d, ensure_ascii=False, separators=(',', ':')) for d in von) + ']\n')
for t in ('', 'sklad', 'prekladisko', 'vyroba'): print(t or 'depo', sum(d.get('t', '') == t for d in von), sorted({d['s'] for d in von if d.get('t', '') == t}))
print(len(von), 'hál pri', len({d['s'] for d in von}), 'staniciach')
