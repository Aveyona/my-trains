#!/usr/bin/env python3
"""My Trains: porovná výšku a strechu staničných budov (src/modely/stanice, bloky D v predpise blok()) so zameraním DMP 1.0 (© ÚGKK SR, CC BY 4.0).
Použitie:  python3 tools/stanice-vysky.py hladaj   prečíta predpisy staníc a dá zoznam dlaždíc do /tmp/orto/li
           v /tmp/orto/li zmazať DMP1.dat a DMP1_ok.npy a spustiť PYTHONPATH=. python3 <tools>/vysky.py beh DMP1 10 (pozri tools/vysky-hal.py)
           python3 tools/stanice-vysky.py zmeraj   všetko uloží do /tmp/stanice/vysledok.json
           python3 tools/stanice-vysky.py zapis [skuska]   prepíše v predpisoch výšku stien (5. číslo), prevýšenie strechy r a podlažia n tam, kde je meranie spoľahlivé; čo odporuje opisu z fotografií, len vypíše
Treba numpy, opencv, pyproj a npm install v koreni."""
import collections, json, math, os, re, subprocess, sys, numpy as np
KOR = os.path.realpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); W = '/tmp/stanice/'; LI = '/tmp/orto/li/'; X0, Y0, NX = -591662, -1132310, -(-426914 // 128); F = .35
JS = r"""import{build}from'esbuild';import fs from'fs';const D='src/modely/stanice/',O=[];const pl={name:'x',setup(b){b.onLoad({filter:/bloky\.js$/},()=>({contents:'export const blok=(o)=>({...o,blok:1})'}));b.onLoad({filter:/stavebnica\.js$/},()=>({contents:'export const stavebnica=()=>0,vchody=()=>[]'}))}};
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){},data:[]})})})};
const L=fs.readdirSync(D).filter(f=>!['index.js','spolocne.js','bloky.js','stavebnica.js','graffiti.js','pristresky.js','zastavky.js'].includes(f));
await build({stdin:{contents:L.map((f,i)=>`import*as m${i} from'./${f}'`).join(';')+';globalThis.M=['+L.map((f,i)=>'m'+i)+']',resolveDir:D},bundle:true,format:'esm',platform:'node',outfile:process.argv[2]+'m.mjs',plugins:[pl],logLevel:'error'});await import(process.argv[2]+'m.mjs');
M.forEach((m,i)=>{for(const o of Object.values(m))if(o&&o.p&&o.os)O.push({f:L[i],nazov:o.nazov,p:o.p,os:o.os,blok:o.blok||0,D:o.blok?o.D:(o.casti||[]),obrys:o.obrys,podlazia:o.podlazia,F:o.F})});fs.writeFileSync(process.argv[2]+'bloky.json',JSON.stringify(O));"""
def nacitaj():
    from pyproj import CRS, Transformer; from pyproj.aoi import AreaOfInterest
    os.makedirs(W, exist_ok=True); g = os.path.join(KOR, '.stanice-vysky.mjs'); open(g, 'w').write(JS)
    try: subprocess.run(['node', g, W], cwd=KOR, check=True)
    finally: os.remove(g)
    t = Transformer.from_crs(CRS.from_epsg(4326), CRS.from_epsg(8353), always_xy=True, area_of_interest=AreaOfInterest(16.8, 47.7, 22.6, 49.6)); R = json.load(open(W + 'bloky.json'))
    for s in R: # miestne x, z (východ, juh) na súradnice JTSK
        lo, la = s['p'][0] / 1e7, s['p'][1] / 1e7; my = 111132.95 - 559.85 * math.cos(2 * math.radians(la)); mx = 111412.88 * math.cos(math.radians(la)) - 93.5 * math.cos(3 * math.radians(la)); ux, uz = s['os']
        s['r'] = [np.stack(t.transform([lo + (x * ux - z * uz) / mx for x, z in K], [la - (x * uz + z * ux) / my for x, z in K]), 1).tolist() for d in s['D'] for K in [[(d[0], d[2]), (d[1], d[2]), (d[1], d[3]), (d[0], d[3])]]]
    return R
def hladaj():
    R = [s for s in nacitaj() if s['r']]; S = set()
    for s in R:
        P = np.concatenate([np.array(r) for r in s['r']]); lo, hi = P.min(0) - 14, P.max(0) + 14
        S |= {r * NX + c for c in range(int(lo[0] - X0) // 128, int(hi[0] - X0) // 128 + 1) for r in range(int(Y0 - hi[1]) // 128, int(Y0 - lo[1]) // 128 + 1)}
    m = np.load(LI + 'DMP1.npz')['off'].size; S = sorted(q for q in S if 0 <= q < m); np.save(LI + 'DMP1_idx.npy', np.array(S)); json.dump(R, open(W + 'st.json', 'w')); print('budov', len(R), 'z blokov', sum(s['blok'] for s in R), 'dlaždíc', len(S))
def zmeraj():
    import cv2; S = np.load(LI + 'DMP1_idx.npy'); SI = {int(q): i for i, q in enumerate(S)}; ok = np.load(LI + 'DMP1_ok.npy'); D = np.memmap(LI + 'DMP1.dat', np.uint16, 'r', shape=(len(S), 128, 128)); k3 = np.ones((3, 3), np.uint8); C = collections.Counter(); O = []
    def okno(x, y, w, h):
        o = np.full((h, w), np.nan, np.float32); c0, r0 = x - X0, Y0 - y
        for r in range(r0 // 128, (r0 + h - 1) // 128 + 1):
            for c in range(c0 // 128, (c0 + w - 1) // 128 + 1):
                i = SI.get(r * NX + c)
                if i is None or not ok[i]: continue
                a, b, e, d = max(c0, c * 128), max(r0, r * 128), min(c0 + w, c * 128 + 128), min(r0 + h, r * 128 + 128); v = D[i, b - r * 128:d - r * 128, a - c * 128:e - c * 128].astype(np.float32) / 20; v[(v < 50) | (v > 2700)] = np.nan; o[b - r0:d - r0, a - c0:e - c0] = v
        return o
    for s in json.load(open(W + 'st.json')):
        P = np.concatenate([np.array(r) for r in s['r']]); lo = np.floor(P.min(0) - 13).astype(int); hi = np.ceil(P.max(0) + 13).astype(int); w, h = map(int, hi - lo); A = okno(int(lo[0]), int(hi[1]), w, h)
        if np.isnan(A).mean() > .3: C['bez údajov'] += 1; continue
        m = np.zeros((h, w), np.uint8); px = [(np.array(r) - (lo[0], hi[1])) * (1, -1) for r in s['r']]
        for p in px: cv2.fillPoly(m, [np.round((p - .5) * 16).astype(np.int32)], 1, shift=4)
        zem = float(np.nanpercentile(A[(cv2.dilate(m, k3, iterations=11) > cv2.dilate(m, k3, iterations=3))], 15)); H = A - zem; vy = (np.nan_to_num(H) > 2).astype(np.float32); V = m - .6 * (cv2.dilate(m, np.ones((5, 5), np.uint8)) - m)
        zh, dx, dy = max((float((np.roll(vy, (-b, -a), (0, 1)) * V).sum()) - (abs(a) + abs(b)) * .03 * m.sum(), a, b) for b in range(-4, 5) for a in range(-4, 5)); H = np.roll(H, (-dy, -dx), (0, 1)); kr = float(vy.sum() and (np.roll(vy, (-dy, -dx), (0, 1)) * m).sum() / max(1, m.sum()))
        hl = max(range(len(px)), key=lambda q: (s['D'][q][1] - s['D'][q][0]) * (s['D'][q][3] - s['D'][q][2])); a, b = px[hl][1] - px[hl][0], px[hl][3] - px[hl][0]; Y, X = np.mgrid[0:h, 0:w]; X = X + .5 - px[hl][0][0]; Y = Y + .5 - px[hl][0][1]; u, v = (X * a[0] + Y * a[1]) / np.hypot(*a), (X * b[0] + Y * b[1]) / np.hypot(*b); o = (u > 0) & (u < np.hypot(*a)) & (v > -8) & (v < -1.5) & ~np.isnan(H) & (m < 1)
        if o.sum() > 15: pred = float(np.percentile(H[o], 20)); H = H - (pred if pred < 4 else 0) # nula modelu je pri koľaji, stanica na násype by inak vyšla vyššia
        else: pred = None
        for i, (d, p) in enumerate(zip(s['D'], px)):
            a, b = p[1] - p[0], p[3] - p[0]; L, B = np.hypot(*a), np.hypot(*b); Y, X = np.mgrid[0:h, 0:w]; X = X + .5 - p[0][0]; Y = Y + .5 - p[0][1]; u, v = (X * a[0] + Y * a[1]) / L, (X * b[0] + Y * b[1]) / B
            o = (u > 1) & (u < L - 1) & (v > 1) & (v < B - 1) & ~np.isnan(H); q = H[o]
            if len(q) < 25: C['malý blok'] += 1; continue
            M = float(np.median(q)); od = lambda e: float(np.sqrt(np.mean(np.clip(np.abs(e), 0, 3) ** 2))); T = [(od(q - M), 'p', M, 0.)]; dv, du = np.minimum(v, B - v)[o], np.minimum(u, L - u)[o]
            for k, x, po in (('s', dv, B / 2), ('q', du, L / 2), ('v', np.minimum(dv, du), min(L, B) / 2)):
                g = np.ones(len(q), bool)
                for _ in range(4): c = np.polyfit(x[g], q[g], 1); e = np.abs(q - np.polyval(c, x)); g = e < max(.5, 1.5 * float(np.median(e)))
                T.append((od(q - np.polyval(c, x)), k, float(c[1]), float(c[0]) * po))
            O.append(dict(f=s['f'], nazov=s['nazov'], i=i, D=d, blok=s['blok'], T=[(round(a, 2), k, round(z, 2), round(r, 2)) for a, k, z, r in T], M=round(M, 2), kr=round(kr, 2), pred=pred, posun=[dx, dy], p90=round(float(np.percentile(q, 90)), 1), p10=round(float(np.percentile(q, 10)), 1), L=round(float(L), 1), B=round(float(B), 1)))
    json.dump(O, open(W + 'vysledok.json', 'w'), ensure_ascii=False); print('blokov', len(O), dict(C))
def cleny(t, i):
    """prvky poľa, ktoré sa začína na t[i] == '[' : [(od, do)], koniec"""
    o, h, a, q = [], 0, i + 1, None
    for j in range(i, len(t)):
        c = t[j]
        if q: q = None if c == q else q
        elif c in "'\"": q = c
        elif c in '[{(': h += 1
        elif c in ']})':
            h -= 1
            if not h:
                if t[a:j].strip(): o.append((a, j))
                return o, j
        elif c == ',' and h == 1: o.append((a, j)); a = j + 1
def cis(x): return ('%.1f' % x).rstrip('0').rstrip('.')
def zapis(skuska=None):
    D = os.path.join(KOR, 'src/modely/stanice/'); Z = collections.defaultdict(list); C = collections.Counter(); nazvy = set(); sporne = []
    for o in json.load(open(W + 'vysledok.json')):
        if not o['blok']: C['ručný model'] += 1; continue
        d = o['D']; h, s = d[4], d[5]; v = d[6] if len(d) > 6 else {}; r = v.get('r', (d[3] - d[2]) * .28) if s != 'p' else 0
        if o['kr'] < .85 or o['M'] < 2.2: C['poloha nesedí alebo v čase merania nestála'] += 1; continue
        e, _, z, R = next(q for q in o['T'] if q[1] == {'o': 's'}.get(s, s)); mm = h + F + (r / 2 if s in 'sqo' else r / 3 if s == 'v' else .35); dv = o['M'] - mm
        if abs(dv) < .8: C['sedí'] += 1; continue
        if e >= .8 or s == 'o': C['neistá strecha, ostáva'] += 1; continue
        if s != 'p' and R < .8: R = r; z = o['M'] - (r / 2 if s in 'sq' else r / 3) # takmer rovná strecha: tvar podľa fotografie, výška podľa merania
        H = round(z - F - (.35 if s == 'p' else .12), 1); R = round(R, 1); n0 = v.get('n') or max(1, math.floor(h / 3.9 + .5))
        if not 2.2 <= H <= 25 or R > 8: C['mimo rozsahu'] += 1; continue
        Z[o['f'], o['nazov']].append((o['i'], h, H, r if s != 'p' else None, R, n0, v))
    for (f, nm), L in sorted(Z.items()):
        t = open(D + f).read(); i = t.index("nazov: '%s'" % nm); g = re.search(r'\bD: \[', t[i:])
        if not g: C['iný zápis'] += 1; continue
        opis = t[:300].split('\n')[0] if len(re.findall('nazov:', t)) == 1 else ''; foto = 'otografia sa nenašla' not in t[:400]; b0 = i + g.end() - 1; B, bk = cleny(t, b0); E = []; hl = max(range(len(B)), key=lambda k: (lambda q: (q[1] - q[0]) * (q[3] - q[2]))([float(t[a:b]) for a, b in cleny(t, t.index('[', B[k][0]))[0][:4]]))
        for k, h, H, r, R, n0, v in L:
            if foto and k == hl and ('prízemn' in opis and H > 6 or 'poschod' in opis and 'prízemn' not in opis and H < 5 and h > 5.5): sporne.append((nm, h, H)); continue
            n = n0 if 2.7 <= H / n0 <= (6 if foto else 5.4) else max(1, math.floor(H / 3.9 + .5))
            if foto and (k == hl and n != n0 or n < n0 or n > n0 and any(q[2] < 2.7 * q[5] for q in L)): sporne.append((nm, h, H)); continue # počet podlaží vidno na fotografii, tá má prednosť
            P, _ = cleny(t, t.index('[', B[k][0])); a, b = P[4]
            if abs(float(t[a:b]) - h) > .01: C['iný zápis'] += 1; continue
            E.append((a, b, ' ' + cis(H))); n = n0 if 2.7 <= H / n0 <= (6 if foto else 5.4) else max(1, math.floor(H / 3.9 + .5)); N = {}
            if r is not None and abs(R - r) > .3: N['r'] = cis(R)
            if n != max(1, math.floor(H / 3.9 + .5)) or 'n' in v: N['n'] = str(n)
            if n != n0: C['iný počet podlaží'] += 1; print('  podlažia', nm, k, n0, '->', n, 'výška', h, '->', H, '' if foto else '(bez fotky)')
            if N:
                if len(P) > 6:
                    a, b = P[6]; q = t[a:b]
                    for kl, x in N.items(): q, m = re.subn(r'([{ ])%s: [\d.]+' % kl, r'\g<1>%s: %s' % (kl, x), q, count=1); q = q if m else q.replace('{', '{ %s: %s,' % (kl, x), 1)
                    E.append((a, b, q))
                else: E.append((P[5][1], P[5][1], ', { ' + ', '.join('%s: %s' % q for q in N.items()) + ' }'))
            gq = re.search(r'\bQ: \[', t[bk:]); kon = t.find("nazov: '", bk); kon = len(t) if kon < 0 else kon
            if gq and bk + gq.end() < kon and k == hl: # priečne štíty idú so stenou, z ktorej vyrastajú
                for a, b in cleny(t, bk + gq.end() - 1)[0]:
                    a, b = cleny(t, t.index('[', a))[0][3]; x = float(t[a:b])
                    if abs(x - h) < 1.3: E.append((a, b, ' ' + cis(x + H - h)))
            gt = re.search(r'\bT: \[', t[bk:])
            if gt and bk + gt.end() < kon and k == hl:
                for a, b in cleny(t, bk + gt.end() - 1)[0]:
                    a, b = cleny(t, t.index('[', a))[0][2]
                    if not re.fullmatch(r'\s*[\d.]+', t[a:b]): continue
                    y = float(t[a:b]); y1 = y + H - h if y > h - .1 else min(y, H - .6) # nápis nad rímsou ide so strechou
                    if abs(y1 - y) > .05: E.append((a, b, ' ' + cis(y1)))
            C['opravené bloky'] += 1; nazvy.add(nm)
        for a, b, q in sorted(E, reverse=True): t = t[:a] + q + t[b:]
        if E and not skuska: open(D + f, 'w').write(t)
    print(dict(C), 'staníc', len(nazvy)); print('odporuje opisu z fotografie:', len(sporne), sporne)
if __name__ == '__main__': {'hladaj': hladaj, 'zmeraj': zmeraj, 'zapis': zapis}[sys.argv[1]](*sys.argv[2:])
