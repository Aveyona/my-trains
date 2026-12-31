"""Mosty, ktoré v hre visia vo vzduchu: python3 tools/skusky/mosty-vzduch.py <priečinok na dlaždice> [výstup.json] [šírka,dĺžka …]
Vypočíta: pilier (cestný, železničný aj pri lávke), ktorého spodok je nad skutočne nakresleným terénom, a lávku alebo chodník, ktorý sa na konci nedotýka zeme ani iného mosta.
Bez miest prejde všetky mosty do 300 m od koľají z dlaždíc tiles.openfreemap.org (© prispievatelia OpenStreetMap, ODbL) a železničné mosty nad 34 m z assets/siet. Končí kódom 1, keď niečo visí. S MIESTA=súbor.json len uloží zoznam miest pre rýchlejšiu skúšku mosty-tvar.mjs (celá mapa).
SUBEZNE, KOREN a CHROME ako v tunely.py, ktorá hru načítava. Treba zostavenú hru, playwright, urllib3, mapbox-vector-tile, shapely, numpy."""
import sys, os
T = sys.argv[1]; os.makedirs(T, exist_ok=True); D = os.path.dirname(os.path.abspath(__file__)); sys.argv = [sys.argv[0], sys.argv[2] if len(sys.argv) > 2 else T + '/vzduch.json'] + sys.argv[3:]
JS2 = r"""()=>{const M=MYTNED,L=M.land,W=M.world,net=M.net||W.net,t=L.t,m=L.mosty,T=M.T,o=[],uz=new Set();let n=0;
const g=(x,z)=>L.at(x,z)[0],blizko=(x,z)=>Math.hypot(x-T.x,z-T.z)<300,daj=(d,x,z,v,kto)=>o.push([d,+(t.lat0-z/t.ky).toFixed(6),+(t.lon0+x/t.kx).toFixed(6),+v.toFixed(1),kto]);
const Ms=new Set();for(const c of L.ch.values())for(const q of c.mz||[]){const k=q.c+q.V.length+':'+Math.round(q.V[0][0])+':'+Math.round(q.V[0][1]);if(!uz.has(k)){uz.add(k);Ms.add(q)}}
for(const q of Ms){const Y=q.Yk||q.Y;if(!Y)continue;n++;for(const p of q.piliere||[])if(blizko(p.x,p.z)){const v=p.y0-g(p.x,p.z);if(v>0.05)daj('pilier nad zemou',p.x,p.z,v,q.c+' '+Math.round(q.L)+' m')}
 if(q.w>=4)continue;const V=q.V,N=V.length-1;for(const e of[0,1]){const D=q.rampy?q.rampy[e][0]:0;let b=-1;for(let i=0;i<=N;i++){const s=V[i][2],pr=e?s-q.L:-s;if(pr<=D+0.02&&(b<0||(e?s>V[b][2]:s<V[b][2])))b=i}
  const p=V[b];if(!blizko(p[0],p[1]))continue;let v=1e9;for(const [a,c] of[[0,0],[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]])v=Math.min(v,Math.abs(Y[b]-g(p[0]+a,p[1]+c)));if(v<0.7)continue;
  if([...Ms].some(k=>{if(k===q||!(k.Yk||k.Y))return false;const d=m.bokom(k,p[0],p[1]);return d[0]<k.w/2+2.5&&d[2]>-4-(k.rampa||0)&&d[2]<k.L+4+(k.rampa||0)&&Math.abs(d[1]-Y[b])<1.2}))continue;
  if(net.list){const u=net.near(p[0],p[1],6);void u}daj(D>0.05?'koniec rampy vo vzduchu':'koniec lávky vo vzduchu',p[0],p[1],Y[b]-g(p[0],p[1]),q.c+' '+Math.round(q.L)+' m, '+(e?'koniec':'začiatok'))}}
if(W.oporyTrate)for(const p of W.oporyTrate(T.x,T.z,300)){n++;const v=p.y0-g(p.x,p.z);if(v>0.05)daj('pilier nad zemou',p.x,p.z,v,'železničný most')}
return[n,o]}"""
def miesta2():
    import glob, gzip, json, math, urllib3, numpy as np, mapbox_vector_tile as MVT
    from concurrent.futures import ThreadPoolExecutor
    from shapely.geometry import LineString
    from shapely.strtree import STRtree
    KX, KY, n = 73200., 111200., 2 ** 14; R = os.path.abspath(os.environ.get('KOREN') or D + '/../..'); G = []; Z = []
    for f in glob.glob(R + '/assets/siet/*_*.json'):
        if '/bana' in f: continue
        for e in json.load(open(f))['e']:
            g = LineString(np.array(e['p'], float).reshape(-1, 2).cumsum(0) / 1e7 * (KX, KY)); G.append(g)
            for a, b in e.get('br') or []:
                if (b - a) / 1e5 * g.length > 34: Z += [tuple(g.interpolate(a / 1e5 * g.length + k). coords[0]) for k in np.arange(0, (b - a) / 1e5 * g.length + 1, 400)]
    tx = lambda lo: (lo + 180) / 360 * n; ty = lambda la: (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * n
    S = {(int(tx(x / KX)) + 0, int(ty(y / KY)) + 0) for g in G for x, y in np.array(g.segmentize(150).coords)}; ST = STRtree(G); ca = os.environ.get('SSL_CERT_FILE')
    H = urllib3.ProxyManager(os.environ['HTTPS_PROXY'], maxsize=10, ca_certs=ca) if os.environ.get('HTTPS_PROXY') else urllib3.PoolManager(maxsize=10, ca_certs=ca); ch = [q for q in S if not os.path.exists(f'{T}/{q[0]}_{q[1]}.pbf')]
    if ch:
        U = json.loads(H.request('GET', 'https://tiles.openfreemap.org/planet').data)['tiles'][0]
        def st(q):
            r = H.request('GET', U.replace('{z}', '14').replace('{x}', str(q[0])).replace('{y}', str(q[1])))
            if r.status == 200: open(f'{T}/{q[0]}_{q[1]}.pbf', 'wb').write(r.data)
        with ThreadPoolExecutor(10) as P: list(P.map(st, ch))
    B = [(x, y, 0) for x, y in Z]
    for a, b in S:
        if not os.path.exists(f'{T}/{a}_{b}.pbf'): continue
        r = open(f'{T}/{a}_{b}.pbf', 'rb').read(); r = gzip.decompress(r) if r[:2] == b'\x1f\x8b' else r
        for f in MVT.decode(r, default_options={'y_coord_down': True}).get('transportation', {'features': []})['features']:
            q = f['properties']
            if q.get('brunnel') != 'bridge' or q.get('class') in ('rail', 'transit') or 'Line' not in f['geometry']['type']: continue
            for c in [f['geometry']['coordinates']] if f['geometry']['type'] == 'LineString' else f['geometry']['coordinates']:
                c = np.array(c, float); g = LineString(np.stack([((a + c[:, 0] / 4096) / n * 360 - 180) * KX, np.degrees(np.arctan(np.sinh(np.pi * (1 - 2 * (b + c[:, 1] / 4096) / n)))) * KY], 1))
                if q['class'] not in ('path', 'pedestrian') and g.length < 24: continue # krátky cestný most nemá piliere
                for s in np.arange(min(g.length / 2, 200), g.length + 1, 400):
                    p = g.interpolate(s)
                    if len(ST.query(p, predicate='dwithin', distance=300)): B.append((p.x, p.y, 1))
    K = {}; o = []
    for x, y, _ in sorted(B):
        i, j = int(x // 220), int(y // 220)
        if any(math.hypot(x - k[0], y - k[1]) < 220 for a in (-1, 0, 1) for b in (-1, 0, 1) for k in K.get((i + a, j + b), [])): continue
        K.setdefault((i, j), []).append((x, y)); o.append((y / KY, x / KX))
    print('mostov', len(B), 'miest', len(o), flush=True)
    if os.environ.get('MIESTA'): json.dump([[round(a, 5), round(b, 5)] for a, b in o], open(os.environ['MIESTA'], 'w')); sys.exit(0)  # len zoznam miest pre mosty-tvar.mjs
    return o
s = open(D + '/tunely.py').read(); i = s.index('JS = r"""'); j = s.index('"""', i + 10) + 3; s = s[:i] + 'JS = JS2' + s[j:]; s = s.replace('MI or miesta()', 'MI or miesta2()').replace('z[1:6]', 'z[1:5]')
exec(compile(s, 'tunely', 'exec'), {'__file__': D + '/tunely.py', '__name__': '__main__', 'JS2': JS2, 'miesta2': miesta2})
