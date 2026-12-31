"""Vodorovné koľaje v halách: podlaha haly je rovná, preto majú mať všetky jej koľaje rovnakú výšku, inak vozidlo v hale stojí v podlahe alebo nad ňou.
python3 -I tools/depa-vysky.py [zapis]   Bez zapis len vypíše haly, kde výšky nesedia o viac než 0,3 m. Pred halou sa rozdiel plynulo stratí do 120 m po koľaji, hlavné koľaje sa nemenia.
Po zapis zmeniť `uprava` v assets/siet/index.json, spustiť node tools/zastavenia.mjs a zvýšiť VERZIA v src/zastavenie.js."""
import json, glob, math, os, sys
T = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/assets/'; ZAPIS = 'zapis' in sys.argv; PRAH = 0.3; DOSAH = 120
D = json.load(open(T + 'depa.json')); S = {}; H = {}; KDE = {}
for f in sorted(glob.glob(T + 'siet/*.json')):
    j = json.load(open(f))
    if isinstance(j, dict) and 'g' in j:
        S[f] = j
        for k, e in enumerate(j['e']): H[j['g'] + k] = e; KDE[j['g'] + k] = f
VY = {}
def vysky(n):
    if n not in VY:
        v = 0; o = []
        for q in H[n]['h']: v += q; o.append(v)
        VY[n] = o
    return VY[n]
def tvar(n):
    e = H[n]; x = y = 0; P = []
    for a in range(0, len(e['p']), 2): x += e['p'][a]; y += e['p'][a + 1]; P.append((x, y))
    return P
def body(n, X, Y, kx, ky):  # vzorky výšky: [x, z] v metroch od stredu haly, rozstup
    P = [((x - X) * kx, (y - Y) * ky) for x, y in tvar(n)]; s = [0]
    for a, b in zip(P, P[1:]): s.append(s[-1] + math.dist(a, b))
    m = len(H[n]['h']); o = []; i = 0
    for k in range(m):
        t = s[-1] * k / max(1, m - 1)
        while i < len(s) - 2 and s[i + 1] < t: i += 1
        f = (t - s[i]) / ((s[i + 1] - s[i]) or 1); o.append((P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f))
    return o, s[-1] / max(1, m - 1)
def dnu(O, x, y):
    v = False
    for (a, b), (c, d) in zip(O, O[1:] + O[:1]):
        if (b > y) != (d > y) and x < (c - a) * (y - b) / (d - b) + a: v = not v
    return v
SPOL = {}  # výška haly = stred medzi najnižším a najvyšším miestom jej koľají
for i, d in enumerate(D):
    kx = 111320 * math.cos(math.radians(d['p'][1] / 1e7)) / 1e7; ky = 111200 / 1e7; O = [(a * kx, b * ky) for a, b in d['o']]; vn = [vysky(n)[k] for n in d['e'] for k, q in enumerate(body(n, *d['p'], kx, ky)[0]) if dnu(O, *q)]
    if vn and (max(vn) - min(vn)) / 100 > (0.04 if d.get('t') == 'posuvna' else PRAH):  # otvorená posuvňa musí byť celkom rovná
         SPOL[i] = round((max(vn) + min(vn)) / 2)
if 4 in SPOL and 5 in SPOL: SPOL[4], SPOL[5] = 16905, 16855  # Bratislava hl. st.: haly na jednej stúpajúcej koľaji za sebou, zvolené tak, aby medzi nimi nebol prudký sklon
zle = 0; zmenene = set()
for i, d in enumerate(D):
    X, Y = d['p']; kx = 111320 * math.cos(math.radians(Y / 1e7)) / 1e7; ky = 111200 / 1e7; O = [(a * kx, b * ky) for a, b in d['o']]; okraj = lambda q: 0 if dnu(O, *q) else min(math.hypot(a + (c - a) * t - q[0], b + (e - b) * t - q[1]) for (a, b), (c, e) in zip(O, O[1:] + O[:1]) for t in [max(0, min(1, ((q[0] - a) * (c - a) + (q[1] - b) * (e - b)) / ((c - a) ** 2 + (e - b) ** 2 or 1)))])
    B = {n: body(n, X, Y, kx, ky) for n in d['e']}; vn = [(math.hypot(*q), vysky(n)[k]) for n in d['e'] for k, q in enumerate(B[n][0]) if okraj(q) < 1]
    if not vn: continue
    y0 = SPOL.get(i, min(vn)[1]); r = max(abs(v - y0) for _, v in vn) / 100
    if i not in SPOL: continue
    zle += 1; print(i, d['s'], d.get('t', 'depo'), 'rozdiel výšok koľají v hale', round(r, 2), 'm')
    if not ZAPIS: continue
    # okolité koľaje do DOSAH metrov po koľaji
    vz = {n: 0 for n in d['e']}; fr = list(d['e'])
    while fr:
        n = fr.pop(0)
        for st in ('a', 'b'):
            for q in H[n].get(st, []):
                m = q >> 1
                if m in vz or H[m].get('m'): continue
                if m not in B: B[m] = body(m, X, Y, kx, ky)
                w = vz[n] + (0 if n in d['e'] else B[n][1] * (len(B[n][0]) - 1))
                if w < DOSAH: vz[m] = w; fr.append(m)
    uz = {}; par = lambda k: k if uz.setdefault(k, k) == k else par(uz[k])
    for n in vz:
        for st, kon in (('a', 0), ('b', len(B[n][0]) - 1)):
            for q in H[n].get(st, []):
                m = q >> 1
                if m in vz: uz[par((n, kon))] = par((m, len(B[m][0]) - 1 if q & 1 else 0))
                else: uz.setdefault((n, kon), (n, kon)); uz[par((n, kon))] = par(('pevne', 0))
    INE = [[((a + z['p'][0] - X) * kx, (b + z['p'][1] - Y) * ky) for a, b in z['o']] for z in D if z is not d and math.hypot((z['p'][0] - X) * kx, (z['p'][1] - Y) * ky) < 400]
    C = {}; P = {('pevne', 0): 0}; S1 = {}
    for n in vz:
        L = B[n][0]; h = vysky(n)
        for k, q in enumerate(L):
            u = par((n, k)); C.setdefault(u, 0); o = okraj(q)
            if o < 1: P[u] = y0 - h[k]
            elif any(dnu(R, *q) for R in INE): P.setdefault(u, 0)  # susedná hala, má vlastný krok
            elif o > DOSAH or H[n].get('m'): P.setdefault(u, 0)
            if k: v = par((n, k - 1)); S1.setdefault(u, []).append((v, B[n][1])); S1.setdefault(v, []).append((u, B[n][1]))
    P[par(('pevne', 0))] = 0; C.update(P)
    for _ in range(6000):
        z = 0
        for u, L in S1.items():
            if u in P: continue
            c = sum(C[v] / max(0.01, l) for v, l in L) / sum(1 / max(0.01, l) for _, l in L); z = max(z, abs(c - C[u])); C[u] = c
        if z < 0.002: break
    naj = 0
    for n in vz:
        h = vysky(n); g = [round(h[k] + C[par((n, k))]) for k in range(len(h))]
        naj = max([naj] + [abs(b - a) / 100 / max(0.5, B[n][1]) for a, b in zip(g, g[1:])] if B[n][1] > 2 else [naj])
        if g != h: VY[n] = g; H[n]['h'] = [g[0]] + [b - a for a, b in zip(g, g[1:])]; zmenene.add(n)
    print('   upravených koľají', len(zmenene), 'najväčší sklon', round(naj * 1000), '‰')
if ZAPIS:
    for f in {KDE[n] for n in zmenene}: open(f, 'w').write(json.dumps(S[f], ensure_ascii=False, separators=(',', ':')))
print('hál s rozdielom', zle)
