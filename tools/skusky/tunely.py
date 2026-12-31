"""Čo v hre zasahuje do prierezu železničných tunelov: python3 tools/skusky/tunely.py [výstup.json] [šírka,dĺžka …]
Bez miest prejde všetky tunely z assets/siet po celej dĺžke (aj oba portály) a zmeria skutočne nakreslené trojuholníky a stromy vo vnútri klenby: do 3 m od osi koľaje, 0,3 až 6,2 m nad ňou.
Terén, ktorý hra v tuneli vyrezáva, sa neráta. Trolej a koľaje sa neskúšajú, tie do tunela patria. Hľadá aj klenbu, ktorá trčí zo zeme ďalej než 12 m od portálu. Končí kódom 1, keď niečo zavadzia. Treba zostavenú hru (npm run build).
Banské chodby (rozchod 600) ležia mimo povrchu a nič sa pri nich nekreslí, preskočia sa. SUBEZNE = počet prehliadačov (3), KOREN = iná kópia hry, CHROME ako v hra.py. Treba: playwright."""
import sys, os, json, math, glob, threading, http.server
R = os.path.abspath(os.environ.get('KOREN') or os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'))
VON = sys.argv[1] if len(sys.argv) > 1 else '/tmp/tunely.json'; MI = [[float(v) for v in a.split(',')] for a in sys.argv[2:]]
KX, KY = 73200., 111200.


def miesta():
    K = []; n = 0; dl = 0
    for f in sorted(glob.glob(R + '/assets/siet/*_*.json')):
        if '/bana' in f: continue
        for e in json.load(open(f))['e']:
            if not e.get('tu') or e.get('rz') == 600: continue
            x = y = 0; P = []
            for i in range(0, len(e['p']), 2): x += e['p'][i]; y += e['p'][i + 1]; P.append((x / 1e7 * KX, y / 1e7 * KY))
            S = [0]
            for a, b in zip(P, P[1:]): S.append(S[-1] + math.dist(a, b))
            for a, b in e['tu']:
                a, b = a / 1e5 * S[-1], b / 1e5 * S[-1]; n += 1; dl += b - a; m = max(1, math.ceil((b - a) / 380))
                for k in range(m + 1):
                    s = a + (b - a) * k / m; i = min(len(S) - 2, next((j for j in range(len(S) - 1) if S[j + 1] >= s), len(S) - 2)); t = (s - S[i]) / ((S[i + 1] - S[i]) or 1); p = [P[i][j] + (P[i + 1][j] - P[i][j]) * t for j in (0, 1)]
                    if not any(math.dist(p, q) < 130 for q in K): K.append(p)
    print('kusov tunela', n, 'spolu', round(dl / 1000, 1), 'km, miest', len(K), flush=True); return [(y / KY, x / KX) for x, y in K]


CFG = {'korytnica': {'zap': 1, 'ma': 1}, 'version': 't', 'test': 1, 'track': '/assets/siet/', 'trackVer': '', 'okolia': {}, 'api': '/x', 'spravca': False, 'mapa': {'stv': {}, 'url': '/x/'}, 'nonce': '', 'loginUrl': '', 'hraUrl': '/', 'adminUrl': ''}
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=R, **k)
    def log_message(s, *a): pass
    def do_GET(s):
        if not s.path.startswith('/e.html'): return super().do_GET()
        b = ('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/editor.css><body><div id=mytn-editor></div><script>window.MYTN_CONFIG=' + json.dumps(CFG) + '</script><script src=/assets/editor.js></script>').encode()
        s.send_response(200); s.send_header('Content-Type', 'text/html'); s.end_headers(); s.wfile.write(b)
# nálezy [druh, šírka, dĺžka, metre od portálu, výška nad koľajou, od osi, počet bodov]
JS = r"""()=>{const M=MYTNED,L=M.land,W=M.world,net=M.net||W.net,t=L.t,o=[],C=200;
const cc=M.T,SG=L.segs(cc.x-280,cc.z-280,cc.x+280,cc.z+280),T=SG.filter(s=>s[6]===2),O=SG.filter(s=>s[6]!==2);
const PO=[];for(const s of T)for(const k of [0,2])if(O.some(q=>Math.hypot(q[0]-s[k],q[1]-s[k+1])<.5||Math.hypot(q[2]-s[k],q[3]-s[k+1])<.5))PO.push([s[k],s[k+1]]);
const portal=(x,z)=>Math.min(999,...PO.map(p=>Math.hypot(p[0]-x,p[1]-z)));
const G=new Map(),kl=(x,z)=>Math.floor(x/30)+','+Math.floor(z/30);for(const s of T)for(let i=0;i<=2;i++)for(const a of[-8,0,8])for(const b of[-8,0,8]){const k=kl(s[0]+(s[2]-s[0])*i/2+a,s[1]+(s[3]-s[1])*i/2+b),l=G.get(k)||G.set(k,new Set()).get(k);l.add(s)}
const vnutri=(x,y,z,R=0)=>{let n=null;for(const s of G.get(kl(x,z))||[]){const dx=s[2]-s[0],dz=s[3]-s[1],l2=dx*dx+dz*dz||1e-9,u=((x-s[0])*dx+(z-s[1])*dz)/l2;if(u<0||u>1)continue;const d=Math.hypot(s[0]+dx*u-x,s[1]+dz*u-z),h=y-s[4]-(s[5]-s[4])*u;const w=h<4.4?3:h<5.8?2.4:1.3;if(d<w+R&&h<6.2&&(R||h>.3)&&(!n||d<n[1]))n=[h,d]}return n};
const daj=(druh,x,y,z,q)=>{const s=o.find(s=>s[0]===druh&&Math.hypot((s[1]-(t.lat0-z/t.ky))*111200,(s[2]-(t.lon0+x/t.kx))*73000)<30);if(s){s[6]++;return}o.push([druh,+(t.lat0-z/t.ky).toFixed(6),+(t.lon0+x/t.kx).toFixed(6),Math.round(portal(x,z)),+q[0].toFixed(1),+q[1].toFixed(1),1])};
const vyr=new Map(),rez=(c)=>{let r=vyr.get(c);if(!r){r=c.rez||L.mouths(L.segs(c.cx*C-45,c.cz*C-45,c.cx*C+C+45,c.cz*C+C+45)).slice(0,8);vyr.set(c,r)}return r};
const diera=(c,x,y,z)=>rez(c).some(s=>{const dx=s[2]-s[0],dz=s[3]-s[1],l=Math.hypot(dx,dz)||1,u=((x-s[0])*dx+(z-s[1])*dz)/l;if(!c.rez){const k=Math.max(-.12,Math.min(1.12,u/l)),h=Math.min(s[4],s[5]);return Math.hypot(s[0]+dx*k-x,s[1]+dz*k-z)<3.3&&y>h-1.2&&y<h+7.2}const h=y-s[4]-(s[5]-s[4])*Math.max(0,Math.min(1,u/l));return -u<=(s.tp&1?.6:.05)&&u-l<=(s.tp&2?.6:.05)&&Math.abs(dx*(z-s[1])-dz*(x-s[0]))/l<3.3&&h>-1.2&&h<7.2});
let scena=null;const E16=(e,x,y,z)=>[e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]];
const tri=(m,E,druh,c)=>{const P=m.geometry.attributes.position;if(!P)return;const I=m.geometry.index?m.geometry.index.array:null,N=Math.min(I?I.length:P.count,m.geometry.drawRange.count+m.geometry.drawRange.start),v=(i)=>{const k=I?I[i]:i;return E16(E,P.getX(k),P.getY(k),P.getZ(k))};
for(let i=m.geometry.drawRange.start;i+2<N;i+=3){const a=v(i),b=v(i+1),d=v(i+2);const x0=Math.min(a[0],b[0],d[0]),x1=Math.max(a[0],b[0],d[0]),z0=Math.min(a[2],b[2],d[2]),z1=Math.max(a[2],b[2],d[2]);if(x1-x0>400||z1-z0>400)continue;let je=false;for(let x=x0;x<=x1+30&&!je;x+=30)for(let z=z0;z<=z1+30;z+=30)if(G.has(kl(Math.min(x,x1),Math.min(z,z1)))){je=true;break}if(!je)continue;
const l=Math.max(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),Math.hypot(d[0]-b[0],d[1]-b[1],d[2]-b[2]),Math.hypot(a[0]-d[0],a[1]-d[1],a[2]-d[2])),q=Math.min(60,Math.max(1,Math.ceil(l/.9)));
for(let j=0;j<=q;j++)for(let k=0;k<=q-j;k++){const e=j/q,f=k/q,g=1-e-f,x=a[0]*g+b[0]*e+d[0]*f,y=a[1]*g+b[1]*e+d[1]*f,z=a[2]*g+b[2]*e+d[2]*f,r=vnutri(x,y,z);if(r&&!(druh==='návestidlo'&&r[1]>1.6)&&!(c&&diera(c,x,y,z)))daj(druh,x,y,z,r)}}};
const kto=new Map();for(const c of L.ch.values()){kto.set(c.mesh,['kopec',c]);if(c.bld)c.bld.traverse(m=>kto.set(m,[m.userData.most?'cestný most':m.userData.plot?'plot':'dom',null]));scena=c.G.parent||scena;
 for(const s of c.trees||[]){const y=L.trees.types[s[3]],R=y.W*s[4]*.5,q=vnutri(s[0],s[1],s[2],R*.7);if(q&&q[0]+y.H*s[4]>.3)daj('strom',s[0],s[1],s[2],q)}}
const VR=['?'];const vr=(m)=>{for(let k=0;k<20;k++)if(m.layers.mask===1<<k)return k;return -1};
const X=[];scena.traverse(m=>{if(!m.isMesh||!m.visible)return;for(let p=m;p;p=p.parent)if(!p.visible)return;if(m.material.isShaderMaterial||m.material.isMeshBasicMaterial&&m.material.transparent||m.frustumCulled===false&&!m.isInstancedMesh)return;X.push(m)});
for(const m of X){m.updateWorldMatrix(true,false);const k=kto.get(m);let druh=k?k[0]:null,G0=m;for(let p=m;p;p=p.parent)G0=p.parent===scena?p:G0;const svet=!k&&[...W.loaded.values()].includes(G0);if(svet){if(m.material===W.m.tube||W.vrstvy&&[__VR.kolaje,__VR.trakcia].includes(vr(m)))continue;druh=vr(m)===3?'návestidlo':vr(m)===4?'stanica':'trať'}if(!druh)druh='iné '+(m.name||m.material.name||m.material.type)+(m.isInstancedMesh?' ×'+m.count:'')+' '+JSON.stringify(Object.keys(m.userData)).slice(0,60);
 if(L.trees.types.some(q=>[q.leafM,q.trunkM,q.leafD,q.trunkD].includes(m)))continue;
 if(m.geometry.isInstancedBufferGeometry)continue;
 if(m.isInstancedMesh){const e=m.instanceMatrix.array,A=m.matrixWorld.elements;for(let i=0;i<m.count;i++){const p=E16(A,e[i*16+12],e[i*16+13],e[i*16+14]);if(!G.has(kl(p[0],p[2])))continue;const B=m.matrixWorld.clone(),Q=B.clone();Q.fromArray(e,i*16);B.multiply(Q);tri(m,B.elements,druh.replace(/ ×\d+/,''),null)}}else tri(m,m.matrixWorld.elements,druh,k&&k[0]==='kopec'?k[1]:null)}
for(const s of T){const n=Math.ceil(Math.hypot(s[2]-s[0],s[3]-s[1])/6);for(let i=0;i<=n;i++){const x=s[0]+(s[2]-s[0])*i/n,z=s[1]+(s[3]-s[1])*i/n,y=s[4]+(s[5]-s[4])*i/n,g=L.y(x,z,null);if(g===null||g>y+6.7)continue;if(portal(x,z)>12)daj('klenba nad zemou',x,y,z,[g-y,0])}}
return[T.length,o]}"""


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
                    pg.goto(f'http://127.0.0.1:{S.server_port}/e.html#{q[0]:.6f},{q[1]:.6f},60,30,20'); pg.wait_for_function('window.MYTNED&&MYTNED.ready', timeout=60000); kl = 0; pg.evaluate('()=>{const M=MYTNED,w=M.world,L=M.land;window.__VR={kolaje:1,trakcia:2};L.range=330;L.lim=400;M.rychlo=()=>{w.update(M.T,4);L.update(M.T,M.T,M.sky,0.05)}}')
                    for i in range(60):
                        m = pg.evaluate('()=>{const M=MYTNED,t=performance.now();while(performance.now()-t<350)M.rychlo();return M.land.miss}'); kl = kl + 1 if m == 0 else 0
                        if i > 4 and kl > 2: break
                    k, o = pg.evaluate(JS)
                    with ZAM:
                        V['kusov'] += k; V['miest'] += 1
                        for h in o:
                            if not any(h[0] == x[0] and abs(h[1] - x[1]) < 2e-4 and abs(h[2] - x[2]) < 3e-4 for x in V['zle']): V['zle'].append(h)
                        if V['miest'] % 20 == 0: print('miest', V['miest'], 'nálezov', len(V['zle']), flush=True)
                        json.dump(V, open(VON, 'w'), ensure_ascii=False)
                    pg.close(); break
                except Exception as e:
                    pg.close()
                    if pokus == 2:
                        with ZAM: V['chyby'].append([q, str(e)[:200]]); print('CHYBA', q, str(e)[:200], flush=True)
        b.close()


V = {'miest': 0, 'kusov': 0, 'zle': [], 'chyby': []}; ZAM = threading.Lock(); Q = MI or miesta(); S = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=S.serve_forever, daemon=True).start()
W = [threading.Thread(target=beh, args=(Q,)) for _ in range(min(len(Q), int(os.environ.get('SUBEZNE', 3))))]
for w in W: w.start()
for w in W: w.join()
from collections import Counter
for d, n in Counter(z[0] for z in V['zle']).most_common(): print(n, d, [z[1:6] for z in V['zle'] if z[0] == d][:6 if not MI else 40])
print('miest', V['miest'], 'nálezov', len(V['zle']), 'nenačítané', len(V['chyby'])); sys.exit(1 if V['zle'] or V['chyby'] else 0)
