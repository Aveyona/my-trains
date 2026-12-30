"""Lávky, mosty a ich rampy, ktoré by v hre zavadzali vlaku: python3 tools/skusky/lavky.py <priečinok na dlaždice> [výstup.json] [šírka,dĺžka …]
Bez miest prejde celú sieť: z dlaždíc tiles.openfreemap.org (© prispievatelia OpenStreetMap, ODbL) vyberie mosty blízko koľaje, na každom mieste spustí hru a zmeria,
či mostovka alebo rampa nie je v priechodnom profile (do 1,9 m od osi koľaje a menej než 4,6 m nad ňou). Končí kódom 1, keď niečo zavadzia. Treba zostavenú hru (npm run build).
SUBEZNE = počet prehliadačov (3), KOREN = iná kópia hry, CHROME ako v hra.py, za proxy sa použije HTTPS_PROXY. Treba: playwright, urllib3, mapbox-vector-tile, shapely, numpy."""
import sys, os, json, time, math, glob, gzip, threading, http.server
from concurrent.futures import ThreadPoolExecutor
R = os.path.abspath(os.environ.get('KOREN') or os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'))
T = sys.argv[1]; os.makedirs(T, exist_ok=True); VON = sys.argv[2] if len(sys.argv) > 2 else T + '/lavky.json'; MI = [a.split(',') for a in sys.argv[3:]]
KX, KY, n = 73200., 111200., 2 ** 14


def miesta():
    import mapbox_vector_tile as MVT, numpy as np, urllib3
    from shapely.geometry import LineString
    from shapely.strtree import STRtree
    G = []
    for f in glob.glob(R + '/assets/siet/*_*.json'):
        for e in json.load(open(f))['e']: G.append(LineString(np.array(e['p'], float).reshape(-1, 2).cumsum(0) / 1e7 * (KX, KY)))
    tx = lambda lo: (lo + 180) / 360 * n; ty = lambda la: (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * n
    S = {(int(tx(x / KX)), int(ty(y / KY))) for g in G for x, y in np.array(g.segmentize(150).coords)}; ST = STRtree(G)
    ca = os.environ.get('SSL_CERT_FILE'); H = urllib3.ProxyManager(os.environ['HTTPS_PROXY'], maxsize=10, ca_certs=ca) if os.environ.get('HTTPS_PROXY') else urllib3.PoolManager(maxsize=10, ca_certs=ca)
    ch = [q for q in S if not os.path.exists(f'{T}/{q[0]}_{q[1]}.pbf')]
    if ch:
        U = json.loads(H.request('GET', 'https://tiles.openfreemap.org/planet').data)['tiles'][0]
        def st(q):
            r = H.request('GET', U.replace('{z}', '14').replace('{x}', str(q[0])).replace('{y}', str(q[1])))
            if r.status == 200: open(f'{T}/{q[0]}_{q[1]}.pbf', 'wb').write(r.data)
        with ThreadPoolExecutor(10) as P: list(P.map(st, ch))
    V = []; poc = 0
    for a, b in S:
        if not os.path.exists(f'{T}/{a}_{b}.pbf'): continue
        r = open(f'{T}/{a}_{b}.pbf', 'rb').read(); r = gzip.decompress(r) if r[:2] == b'\x1f\x8b' else r
        for f in MVT.decode(r, default_options={'y_coord_down': True}).get('transportation', {'features': []})['features']:
            q = f['properties']
            if q.get('brunnel') != 'bridge' or q.get('class') in ('rail', 'transit') or 'Line' not in f['geometry']['type']: continue
            for c in [f['geometry']['coordinates']] if f['geometry']['type'] == 'LineString' else f['geometry']['coordinates']:
                c = np.array(c, float); g = LineString(np.stack([((a + c[:, 0] / 4096) / n * 360 - 180) * KX, np.degrees(np.arctan(np.sinh(np.pi * (1 - 2 * (b + c[:, 1] / 4096) / n)))) * KY], 1))
                p = np.array(g.coords); U_ = lambda a, b: a + (a - b) / (math.hypot(*(a - b)) or 1) * 45  # most cez trať, alebo lávka, ktorej predĺžená rampa by na trať mohla dôjsť
                if q['class'] in ('path', 'track'): h = LineString([U_(p[0], p[1]), *p, U_(p[-1], p[-2])])
                else: h = g
                if len(ST.query(h, predicate='dwithin', distance=4)): m = g.interpolate(.5, normalized=True); V.append((m.x, m.y)); poc += 1
    K = []
    for v in sorted(V):  # jedno miesto na všetky mosty do 250 m
        if not any(math.hypot(v[0] - k[0], v[1] - k[1]) < 250 for k in K[-400:]): K.append(v)
    print('mostov cez trať alebo smerom k nej', poc, 'miest', len(K), flush=True); return [(f'{y / KY:.5f}', f'{x / KX:.5f}') for x, y in K]


CFG = {'korytnica': {'zap': 1, 'ma': 1}, 'version': 't', 'test': 1, 'track': '/assets/siet/', 'trackVer': '', 'okolia': {}, 'api': '/x', 'spravca': False, 'mapa': {'stv': {}, 'url': '/x/'}, 'nonce': '', 'loginUrl': '', 'hraUrl': '/', 'adminUrl': ''}
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=R, **k)
    def log_message(s, *a): pass
    def do_GET(s):
        if not s.path.startswith('/e.html'): return super().do_GET()
        b = ('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/editor.css><body><div id=mytn-editor></div><script>window.MYTN_CONFIG=' + json.dumps(CFG) + '</script><script src=/assets/editor.js></script>').encode()
        s.send_response(200); s.send_header('Content-Type', 'text/html'); s.end_headers(); s.wfile.write(b)
# skutočne nakreslené mosty: body trojuholníkov v priechodnom profile koľaje [šírka, dĺžka, výška nad koľajou, od osi, počet bodov]
JS = """()=>{const M=MYTNED,L=M.land,t=L.t,o=[];let n=0;for(const c of L.ch.values())c.G.traverse((m)=>{if(!m.userData.most)return;n++;m.updateWorldMatrix(true,false);const E=m.matrixWorld.elements,P=m.geometry.attributes.position.array,I=m.geometry.index?m.geometry.index.array:null,N=I?I.length:P.length/3,v=(i)=>{const k=(I?I[i]:i)*3,x=P[k],y=P[k+1],z=P[k+2];return[E[0]*x+E[4]*y+E[8]*z+E[12],E[1]*x+E[5]*y+E[9]*z+E[13],E[2]*x+E[6]*y+E[10]*z+E[14]]};
for(let i=0;i<N;i+=3){const a=v(i),b=v(i+1),c=v(i+2),l=Math.max(Math.hypot(a[0]-b[0],a[2]-b[2]),Math.hypot(c[0]-b[0],c[2]-b[2]),Math.hypot(a[0]-c[0],a[2]-c[2])),q=Math.max(1,Math.ceil(l/1.2));const S=L.segs(Math.min(a[0],b[0],c[0]),Math.min(a[2],b[2],c[2]),Math.max(a[0],b[0],c[0]),Math.max(a[2],b[2],c[2])).filter(r=>r[6]!==2&&Math.min(r[0],r[2])<Math.max(a[0],b[0],c[0])+1.6&&Math.max(r[0],r[2])>Math.min(a[0],b[0],c[0])-1.6&&Math.min(r[1],r[3])<Math.max(a[2],b[2],c[2])+1.6&&Math.max(r[1],r[3])>Math.min(a[2],b[2],c[2])-1.6);if(!S.length)continue;
for(let j=0;j<=q;j++)for(let k=0;k<=q-j;k++){const e=j/q,f=k/q,g=1-e-f,x=a[0]*g+b[0]*e+c[0]*f,y=a[1]*g+b[1]*e+c[1]*f,z=a[2]*g+b[2]*e+c[2]*f;for(const r of S){const dx=r[2]-r[0],dz=r[3]-r[1],u=Math.max(0,Math.min(1,((x-r[0])*dx+(z-r[1])*dz)/(dx*dx+dz*dz||1e-9))),d=Math.hypot(r[0]+dx*u-x,r[1]+dz*u-z),h=y-r[4]-(r[5]-r[4])*u;if(d>1.6||h<0.25||h>4.5)continue;const la=t.lat0-z/t.ky,lo=t.lon0+x/t.kx,s=o.find(s=>Math.hypot((s[0]-la)*111200,(s[1]-lo)*73000)<25);if(!s)o.push([+la.toFixed(6),+lo.toFixed(6),+h.toFixed(2),+d.toFixed(2),1]);else{s[4]++;if(h<s[2])s[2]=+h.toFixed(2);if(d<s[3])s[3]=+d.toFixed(2)}}}}});return[n,o]}"""


def beh(Q):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        px = os.environ.get('HTTPS_PROXY'); b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), proxy={'server': px, 'bypass': '127.0.0.1'} if px else None, args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        while True:
            with ZAM:
                if not Q: break
                q = Q.pop(0)
            for pokus in (1, 2):
                pg = b.new_page(viewport={'width': 160, 'height': 100})
                try:
                    pg.goto(f'http://127.0.0.1:{S.server_port}/e.html#{q[0]},{q[1]},300,70,20'); pg.wait_for_function('window.MYTNED&&MYTNED.ready', timeout=60000); kl = 0; pg.evaluate('()=>{const M=MYTNED,w=M.world,L=M.land;L.range=330;L.lim=400;M.rychlo=()=>{w.update(M.T,4);L.update(M.cam.position,M.T,M.sky,0.05)}}')
                    for i in range(60):
                        m = pg.evaluate('()=>{const M=MYTNED,t=performance.now();while(performance.now()-t<350)M.rychlo();return M.land.miss}'); kl = kl + 1 if m == 0 else 0
                        if i > 4 and kl > 2: break
                    k, o = pg.evaluate(JS)
                    with ZAM:
                        V['mostov'] += k; V['miest'] += 1
                        for h in o:
                            if not any(abs(h[0] - x[0]) < 2e-4 and abs(h[1] - x[1]) < 3e-4 for x in V['zle']): V['zle'].append(h); print('ZAVADZIA', h, flush=True)
                        if V['miest'] % 50 == 0: print('miest', V['miest'], flush=True)
                        json.dump(V, open(VON, 'w'))
                    pg.close(); break
                except Exception as e:
                    pg.close()
                    if pokus == 2:
                        with ZAM: V['chyby'].append([q, str(e)[:120]]); print('CHYBA', q, str(e)[:120], flush=True)
        b.close()


V = {'miest': 0, 'mostov': 0, 'zle': [], 'chyby': []}; ZAM = threading.Lock(); Q = MI or miesta(); S = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=S.serve_forever, daemon=True).start()
W = [threading.Thread(target=beh, args=(Q,)) for _ in range(min(len(Q), int(os.environ.get('SUBEZNE', 3))))]
for w in W: w.start()
for w in W: w.join()
print('miest', V['miest'], 'mostov', V['mostov'], 'zavadzia', len(V['zle']), 'nenačítané', len(V['chyby'])); sys.exit(1 if V['zle'] or V['chyby'] else 0)
