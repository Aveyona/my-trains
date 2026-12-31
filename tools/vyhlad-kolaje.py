#!/usr/bin/env python3
"""Plynulé koľaje na celej sieti naraz: python3 -I tools/vyhlad-kolaje.py assets/siet [výstup]     (treba numpy a scipy, asi 1 minúta)

Prečo: mapa má v oblúkoch riedke body a na výhybkách ostré rohy. trat.py vyhladzuje každú hranu zvlášť, preto na spojoch ostali zlomy.
Tu sa počíta celá sieť spolu: hľadá sa poloha čo najbližšie k pôvodnej, v ktorej sa krivosť mení pozvoľna (oblúk s prechodnicou) aj cez spoje.
Na výhybke hlavný smer pokračuje bez zmeny krivosti, odbočka vychádza z dotyčnice. Kde by vyšiel priveľmi tesný oblúk, dostane trať o kúsok viac voľnosti.
Nemenia sa čísla hrán, spoje, výšky, rýchlosti ani podiely (návestidlá, stanice, mosty), len súradnice „p“. Konce pri točni a hroty úvratí stoja na mieste.
Len zvyšné ostré miesta: … assets/siet assets/siet zlomy.json (výstup zlomy.py -n 400 -j zlomy.json); hýbe sa len trať do 70 m od nich, body sú po 2 m a koľaj smie uhnúť viac.
Spúšťa sa po trat.py, perony.py a opravy.py, potom krizenia.py --kontrola a zlomy.py. Dá sa pustiť opakovane, druhý raz už takmer nič neposunie.
Úzke trate: UZKE=chz python3 -I … vyhladí len štvorce chz_* (Čierny Hron) hustejšími bodmi a s tesnejšími oblúkmi, meria tools/zlomy-uzke.py."""
import sys, json, os, math, collections
import numpy as np, scipy.sparse as sp, scipy.sparse.linalg as sl
from scipy.spatial import cKDTree
D = sys.argv[1] if len(sys.argv) > 1 else 'assets/siet'; OUT = sys.argv[2] if len(sys.argv) > 2 else D
MIESTA = json.load(open(sys.argv[3]))['naj'] if len(sys.argv) > 3 else None
KOR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STEP, ELL, MAXPOS, KMAX, DKMAX, EPS = 4.0, 14.0, 1.0, 1 / 190, 1.6e-4, 0.004
UZKE = os.environ.get('UZKE')
if UZKE: STEP, ELL, MAXPOS, KMAX, DKMAX = [float(v) for v in os.environ.get('PAR', '1.5,6,1,.0222,.002').split(',')]; HLV = float(os.environ.get('HLV', 3))
OK_ = 20  # okno, z ktorého sa berie skutočná krivosť
ks = lambda la: (111412.88 * np.cos(np.radians(la)) - 93.5 * np.cos(3 * np.radians(la)), 111132.95 - 559.85 * np.cos(2 * np.radians(la)))
ix = json.load(open(D + '/index.json')); C = {c[0]: json.load(open(f'{D}/{c[0]}.json')) for c in ix['c'] if not UZKE or c[0].startswith(UZKE + '_')}
E = {c['g'] + q: e for c in C.values() for q, e in enumerate(c['e'])}
toc = {k for t in json.load(open(KOR + '/assets/tocne.json')) for k in t['k']}

# 1. body: každá hrana po 4 m, spoločný uzol je jeden bod; hrot úvrate delí hranu na dve časti
X, W0, KO, CH, uz = [], [], [], {}, {}; pevne = set(); vrcholov = 0
if MIESTA:
    MAXPOS, KMAX = 1.8, 1 / 150; MP = np.array([[q['lon'], q['lat']] for q in MIESTA if q['uhol'] > float(os.environ.get('NAD', 2.5))]) * 1e7
blizko = lambda p, m, r=70: (np.hypot(*((p[:, None] - MP[None]) * m).transpose(2, 0, 1)).min(1) < r)
uprav = set()
def bod(p, w, k=0):
    X.append(p); W0.append(w); KO.append(k); return len(X) - 1
def uzol(p):
    k = (round(p[0]), round(p[1]))
    if k not in uz: uz[k] = bod(p, STEP)
    return uz[k]
for i, e in E.items():
    p = np.cumsum(np.array(e['p'], float).reshape(-1, 2), 0); kx, ky = ks(p[0, 1] / 1e7); K = np.array([kx, ky]) / 1e7; m = (p - p[0]) * K
    d = np.diff(m, axis=0); l = np.hypot(*d.T); s = np.r_[0, np.cumsum(l)]; L = s[-1]
    # úvrať: smer sa v rozpätí 3 m otočí o viac než 60 stupňov
    cut = []; u = np.arctan2(d[:, 1], d[:, 0]); k = 0
    while k < len(u) - 1:
        j = k + 1; best = 0
        while j < len(u) and s[j] - s[k + 1] < 6:
            t = abs((u[j] - u[k] + math.pi) % (2 * math.pi) - math.pi); best = max(best, t); j += 1
        if best > math.radians(60): a, b = k + 1, j - 1; q = max(range(a, b + 1), key=lambda v: abs((u[min(v, len(u) - 1)] - u[v - 1] + math.pi) % (2 * math.pi) - math.pi)); cut.append(s[q]); k = j
        else: k += 1
    st = STEP
    if MIESTA:
        g = np.arange(0, L + 5, 5); z = np.stack([np.interp(g, s, p[:, 0]), np.interp(g, s, p[:, 1])], 1)
        if np.abs((z[[0, len(z) // 2, -1]] - MP[np.abs(MP - z[0]).sum(1).argmin()]) * K).max(1).min() < L + 200 and blizko(z, K).any(): uprav.add(i); st = 2.0
    ot = np.unwrap(u); sm = lambda x: ot[np.clip(np.searchsorted(s, x, 'right') - 1, 0, len(ot) - 1)]; krv = lambda x: abs(sm(min(L, x + OK_)) - sm(max(0, x - OK_))) / max(OK_, min(L, x + OK_) - max(0, x - OK_))  # skutočná krivosť trate v okolí
    vrcholov += len(cut); G = [0, *cut, L]; idx = [uzol(p[0])]; parts = []
    for g, (a, b) in enumerate(zip(G, G[1:])):
        n = max(2, round((b - a) / st)); t = np.linspace(a, b, n + 1); q = np.stack([np.interp(t, s, p[:, 0]), np.interp(t, s, p[:, 1])], 1); part = [idx[-1]]
        for v in range(1, n): part.append(bod(q[v], (b - a) / n, krv(t[v])))
        if g == len(G) - 2: part.append(uzol(p[-1]))
        else: part.append(bod(q[-1], STEP)); pevne.add(part[-1])
        idx += part[1:]; parts.append(part)
    CH[i] = parts
    for g in (0, 1):
        if i * 2 + g in toc: q = parts[-1][::-1] if g else parts[0]; pevne.update(q[:3])
X = np.array(X); N = len(X); W0 = np.array(W0); kx, ky = ks(X[:, 1] / 1e7); KX = np.stack([kx, ky], 1) / 1e7
# pri nástupišti má koľaj ostať na mieste, aby medzera k hrane nástupišťa sedela
o = X.mean(0); KP = np.array(ks(o[1] / 1e7)) / 1e7; per = []
for c in C.values():
    for q in c.get('pl') or []:
        a = np.array(q['p'], float).reshape(-1, 2).cumsum(0); a = (np.r_[a, a[:1]] - o) * KP; z = np.r_[0, np.cumsum(np.hypot(*np.diff(a, axis=0).T))]; g = np.arange(0, z[-1], 1.5); per.append(np.stack([np.interp(g, z, a[:, 0]), np.interp(g, z, a[:, 1])], 1))
per = cKDTree(np.concatenate(per)).query((X - o) * KP, distance_upper_bound=3.2)[0] < 3.2; W0[per] *= 25
if UZKE:  # hlavná trať drží miesto, prispôsobí sa odbočka
    for i, e in E.items():
        if e.get('m'): hl = np.concatenate(CH[i]); W0[hl] = np.maximum(W0[hl], STEP * HLV)
print('hrán', len(E), 'bodov', N, 'hrotov úvratí', vrcholov, flush=True)

# 2. rovnice: zmena krivosti (R3), zlom dotyčnice v odbočke (RT)
ds = lambda a, b: max(0.3, math.hypot(*((X[a] - X[b]) * KX[a])))
r3 = [[], [], [], []]; rt = [[], [], []]; rows = [0, 0]
def krivost(a, b, c): h, g = ds(a, b), ds(b, c); f = 2 / (h + g); return ((a, f / h), (b, -f / h - f / g), (c, f / g)), h, g
def tretia(a, b, c, d):
    if len({a, b, c, d}) < 4: return
    A, h0, h1 = krivost(a, b, c); B, _, h2 = krivost(b, c, d); w = 1 / math.sqrt(h1); r = rows[0]; rows[0] += 1; r3[3].append((b, c))
    for (j, v), z in [(q, -1) for q in A] + [(q, 1) for q in B]: r3[0].append(r); r3[1].append(j); r3[2].append(v * w * z)
def dotyk(a, a1, n, b1, b):
    """dotyčnica v uzle n je z oboch strán rovnaká, krivosť sa môže zmeniť"""
    if len({a1, n, b1}) < 3: return
    h, g = ds(a1, n), ds(n, b1); T = [(b1, 1 / g), (n, -1 / g - 1 / h), (a1, 1 / h)]
    if len({n, b1, b}) == 3: T += [(j, -v * g / 2) for j, v in krivost(n, b1, b)[0]]
    if len({a, a1, n}) == 3: T += [(j, -v * h / 2) for j, v in krivost(a, a1, n)[0]]
    r = rows[1]; rows[1] += 1
    for j, v in T: rt[0].append(r); rt[1].append(j); rt[2].append(v)
for parts in CH.values():
    for q in parts:
        for k in range(len(q) - 3): tretia(*q[k:k + 4])
kon = lambda t: CH[t >> 1][-1][::-1] if t & 1 else CH[t >> 1][0]
def uhol(t, u):
    a, b = kon(t), kon(u); f = lambda q: (X[q[min(2, len(q) - 1)]] - X[q[0]]) * KX[q[0]]; v, w = f(a), -f(b); return abs((math.atan2(v[1], v[0]) - math.atan2(w[1], w[0]) + math.pi) % (2 * math.pi) - math.pi)
LK = {i * 2 + g: [t for t in (e.get('ab'[g]) or []) if t >> 1 in E] for i, e in E.items() for g in (0, 1)}; naj = {t: min(l, key=lambda u: uhol(t, u)) for t, l in LK.items() if l}; ostre = 0
for t, l in LK.items():
    for u in l:
        if u < t and t in LK.get(u, []): continue
        if uhol(t, u) > math.radians(60): ostre += 1; continue
        a, b = kon(t), kon(u)
        if naj[t] == u and naj.get(u) == t: tretia(a[2], a[1], a[0], b[1]); tretia(a[1], a[0], b[1], b[2])
        dotyk(a[min(2, len(a) - 1)], a[1], a[0], b[1], b[min(2, len(b) - 1)])
M3 = sp.csr_matrix((r3[2], (r3[0], r3[1])), (rows[0], N)); MT = sp.csr_matrix((rt[2], (rt[0], rt[1])), (rows[1], N)); Q = (M3.T @ M3) * ELL ** 6 + (MT.T @ MT) * 5e5; bc = np.array(r3[3])
kr = [q for parts in CH.values() for p in parts for q in zip(p, p[1:], p[2:])]; kr = np.array(kr)
h1 = np.hypot(*((X[kr[:, 1]] - X[kr[:, 0]]) * KX[kr[:, 1]]).T).clip(.3); h2 = np.hypot(*((X[kr[:, 2]] - X[kr[:, 1]]) * KX[kr[:, 1]]).T).clip(.3); f = 2 / (h1 + h2) * np.sqrt((h1 + h2) / 2); n = np.arange(len(kr))
M2 = sp.csr_matrix((np.r_[f / h1, -f / h1 - f / h2, f / h2], (np.r_[n, n, n], kr.T.ravel())), (len(kr), N)); V = np.zeros(len(kr)); lim = np.maximum(KMAX, 1.3 * np.array(KO)[kr[:, 1]])  # ohybová tuhosť len tam, kde by oblúk vyšiel tesnejší než skutočný

# 3. riešenie; po každom kole dostanú priveľmi tesné miesta menšiu váhu pôvodnej polohy
if MIESTA: pevne |= set(np.nonzero(~np.concatenate([blizko(X[k:k + 20000], KX[0]) for k in range(0, N, 20000)]))[0].tolist())
W = W0.copy(); W[list(pevne)] = 1e7; F = np.zeros(N); F[list(pevne)] = 1; Y = X; O = X.mean(0)
sused = sp.csr_matrix((np.ones(len(kr) * 2), (np.r_[kr[:, 0], kr[:, 1]], np.r_[kr[:, 1], kr[:, 2]])), (N, N)); sused = ((sused + sused.T) > 0).astype(float) + sp.eye(N)
for kolo in range(9):
    lu = sl.splu((Q + M2.T @ sp.diags(V) @ M2 + sp.diags(W)).tocsc(), permc_spec='MMD_AT_PLUS_A', options={'SymmetricMode': True}, diag_pivot_thresh=0.0)
    Y = np.stack([lu.solve(W * (X[:, c] - O[c])) for c in (0, 1)], 1) + O; pos = np.hypot(*((Y - X) * KX).T)
    A, B, Z = (Y[kr[:, c]] * KX[kr[:, 1]] for c in range(3)); u, v = B - A, Z - B; a = (u[:, 0] * v[:, 1] - u[:, 1] * v[:, 0]) / np.maximum(1e-6, np.hypot(*u.T) * np.hypot(*v.T)); kap = 2 * a / (np.hypot(*u.T) + np.hypot(*v.T)) ; kv = np.zeros(N); kv[kr[:, 1]] = kap
    zle = np.zeros(N); tes = np.abs(kap) > lim; zle[kr[:, 1][tes]] = 1; dal = pos[kr[:, 1]] > MAXPOS; V[tes & ~dal] = np.maximum(V[tes & ~dal] * 2.5, ELL ** 4 / 40); V[dal] *= .25; dk = np.abs(kv[bc[:, 0]] - kv[bc[:, 1]]) / STEP; zle[bc[dk > DKMAX].ravel()] = 1
    print('kolo', kolo, 'tesných bodov', int(tes.sum()), 'prudkých zmien', int(zle.sum()), 'posun m: medián %.3f, 99 %% %.3f, najviac %.2f' % (*np.percentile(pos, [50, 99]), pos.max()), flush=True)
    for _ in range(6): zle = sused @ zle
    zle = (zle > 0) & (F == 0) & ~per & (pos < MAXPOS * .7); W[zle] = np.maximum(W[zle] * .35, 0.003); W[(pos > MAXPOS) & (F == 0)] *= 3
    if kolo == 8: break

# 4. zápis: vynechajú sa len body, ktoré ležia na priamke
def rdp(p, eps):
    keep = {0, len(p) - 1}; st = [(0, len(p) - 1)]
    while st:
        i, j = st.pop()
        if j - i < 2: continue
        a, b = p[i], p[j]; l = math.hypot(*(b - a)) or 1e-9; q = np.abs((b[0] - a[0]) * (p[i + 1:j, 1] - a[1]) - (b[1] - a[1]) * (p[i + 1:j, 0] - a[0])) / l; k = int(q.argmax())
        if q[k] > eps: keep.add(i + 1 + k); st += [(i, i + 1 + k), (i + 1 + k, j)]
    return sorted(keep)
dl = []
for i, e in E.items():
    if MIESTA and i not in uprav: continue
    out = []
    for q in CH[i]: q = np.array(q); g = q[rdp((Y[q] - Y[q[0]]) * KX[q[0]], EPS)]; out += list(g if not out else g[1:])
    o = np.array(e['p'], float).reshape(-1, 2).cumsum(0); L = lambda a: np.hypot(*(np.diff(a, axis=0) * KX[CH[i][0][0]]).T).sum(); r = np.rint(Y[out]).astype(int); dl.append(abs(L(r) - L(o))); d = np.diff(r, axis=0, prepend=0); d[0] = r[0]; e['p'] = d.ravel().tolist()
dl = np.array(dl); print('zmena dĺžky hrany m: medián %.3f, 99 %% %.3f, najviac %.2f' % (*np.percentile(dl, [50, 99]), dl.max()), 'ostrých spojov', ostre)
os.makedirs(OUT, exist_ok=True)
for nm, c in C.items(): open(f'{OUT}/{nm}.json', 'w').write(json.dumps(c, ensure_ascii=False, separators=(',', ':')))
if OUT != D: open(OUT + '/index.json', 'w').write(open(D + '/index.json').read())
