#!/usr/bin/env python3
"""My Trains: porovná výšku a strechu staničných budov (src/modely/stanice, bloky D v predpise blok()) so zameraním DMP 1.0 (© ÚGKK SR, CC BY 4.0).
Použitie:  python3 tools/stanice-vysky.py hladaj   prečíta predpisy staníc a dá zoznam dlaždíc do /tmp/orto/li
           v /tmp/orto/li zmazať DMP1.dat a DMP1_ok.npy a spustiť PYTHONPATH=. python3 <tools>/vysky.py beh DMP1 10 (pozri tools/vysky-hal.py)
           python3 tools/stanice-vysky.py zmeraj   vypíše bloky, ktoré nesedia, a všetko uloží do /tmp/stanice/vysledok.json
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
        H = A - float(np.nanpercentile(A[(cv2.dilate(m, k3, iterations=11) > cv2.dilate(m, k3, iterations=3))], 15)); vy = (np.nan_to_num(H) > 2).astype(np.float32); V = m - .6 * (cv2.dilate(m, np.ones((5, 5), np.uint8)) - m)
        zh, dx, dy = max((float((np.roll(vy, (-b, -a), (0, 1)) * V).sum()) - (abs(a) + abs(b)) * .03 * m.sum(), a, b) for b in range(-4, 5) for a in range(-4, 5)); H = np.roll(H, (-dy, -dx), (0, 1)); kr = float(vy.sum() and (np.roll(vy, (-dy, -dx), (0, 1)) * m).sum() / max(1, m.sum()))
        for i, (d, p) in enumerate(zip(s['D'], px)):
            a, b = p[1] - p[0], p[3] - p[0]; L, B = np.hypot(*a), np.hypot(*b); Y, X = np.mgrid[0:h, 0:w]; X = X + .5 - p[0][0]; Y = Y + .5 - p[0][1]; u, v = (X * a[0] + Y * a[1]) / L, (X * b[0] + Y * b[1]) / B
            o = (u > 1) & (u < L - 1) & (v > 1) & (v < B - 1) & ~np.isnan(H); q = H[o]
            if len(q) < 25: C['malý blok'] += 1; continue
            M = float(np.median(q)); od = lambda e: float(np.sqrt(np.mean(np.clip(np.abs(e), 0, 3) ** 2))); T = [(od(q - M), 'p', M, 0.)]; dv, du = np.minimum(v, B - v)[o], np.minimum(u, L - u)[o]
            for k, x, po in (('s', dv, B / 2), ('q', du, L / 2), ('v', np.minimum(dv, du), min(L, B) / 2)):
                g = np.ones(len(q), bool)
                for _ in range(4): c = np.polyfit(x[g], q[g], 1); e = np.abs(q - np.polyval(c, x)); g = e < max(.5, 1.5 * float(np.median(e)))
                T.append((od(q - np.polyval(c, x)), k, float(c[1]), float(c[0]) * po))
            O.append(dict(f=s['f'], nazov=s['nazov'], i=i, D=d, blok=s['blok'], T=[(round(a, 2), k, round(z, 2), round(r, 2)) for a, k, z, r in T], M=round(M, 2), kr=round(kr, 2), posun=[dx, dy], p90=round(float(np.percentile(q, 90)), 1), p10=round(float(np.percentile(q, 10)), 1), L=round(float(L), 1), B=round(float(B), 1)))
    json.dump(O, open(W + 'vysledok.json', 'w'), ensure_ascii=False); print('blokov', len(O), dict(C))
if __name__ == '__main__': {'hladaj': hladaj, 'zmeraj': zmeraj}[sys.argv[1]]()
