#!/usr/bin/env python3
"""Zaparkované autá v domoch: pri staniciach postaví okolie v stránke Map editora aj s cestami a zmeria, ktoré auto (pri stanici, pri dome) pôdorysom zasahuje do budovy alebo stojí na koľaji. Potom okolie postaví znova (ako po úprave v editore) a zmeria ešte raz.
Použitie: CHROME=… python3 tools/skusky/auta-v-domoch.py [diel/počet] [koľko miest] [šírka,dĺžka …]   (asi 10 s na miesto, diely sa dajú pustiť naraz)"""
import http.server, json, os, random, sys, threading, time, glob
from playwright.sync_api import sync_playwright
KOR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); A = sys.argv[1:]; PX = os.environ.get('HTTPS_PROXY')
diel = tuple(int(v) for v in A.pop(0).split('/')) if A and '/' in A[0] else (0, 1); poc = int(A.pop(0)) if A and A[0].isdigit() else 6
OK = {json.load(open(f))['nazov']: '/data/stanice/' + os.path.basename(f) for f in glob.glob(KOR + '/data/stanice/*.json')}
CFG = {'version': 't', 'test': 1, 'track': '/assets/siet/', 'trackVer': '', 'okolia': OK, 'api': '/x', 'spravca': False, 'mapa': {'stv': {}, 'url': '/x/'}, 'nonce': '', 'loginUrl': '', 'hraUrl': '/', 'adminUrl': ''}
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=KOR, **k)
    def log_message(s, *a): pass
    def do_GET(s):
        if not s.path.startswith('/e.html'): return super().do_GET()
        b = ('<!doctype html><meta charset=utf-8><body><div id=mytn-editor style="width:300px;height:200px"></div><script>window.MYTN_CONFIG=' + json.dumps(CFG) + '</script><script src=/assets/editor.js></script>').encode(); s.send_response(200); s.send_header('Content-Type', 'text/html'); s.end_headers(); s.wfile.write(b)
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start(); P = srv.server_address[1]
S = json.load(open(KOR + '/assets/siet/index.json'))['st']; random.Random(11).shuffle(S)
M = [(a, *[float(v) for v in a.split(',')]) for a in A] or [(s[0], s[2] / 1e7, s[1] / 1e7) for i, s in enumerate(S[:poc * diel[1]]) if i % diel[1] == diel[0]]
ZAC = '''()=>{const M=MYTNED,o=M.land.okolie;M.land.farUpdate=()=>{};M.trees.update=()=>{};M.land.vys.update=()=>{};for(const k of ["ludia","zvierata"])M.V[k].on=false;M.zver.update=()=>{};M.zvierata.update=()=>{};M.V.premavka.on=true;o.cesty=M.cars;M.rozsah=700}'''
KROK = '''()=>{const M=MYTNED,t=performance.now();M.land.lim=400;while(performance.now()-t<700){M.land.range=M.rozsah;M.krok(0.05)}const d=M.land.okolie.doma;return [M.land.miss,M.land.pokial||0,!!d.rob,d.L.length]}'''
MER = '''()=>{const M=MYTNED,L=M.land,ok=L.okolie,O=[];let n=0,m=0;
const stan=(x,z)=>M.world.buildings.some(b=>{if(!b.pts||Math.hypot(b.c[0]-x,b.c[1]-z)>b.r+1)return false;let v=false;const P=b.pts;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>z)!==(P[j][1]>z)&&x<(P[j][0]-P[i][0])*(z-P[i][1])/(P[j][1]-P[i][1])+P[i][0])v=!v;return v});
const znacka=(o,c)=>{if(!o.ed.some(q=>q.d==='auto'&&Math.hypot(q.x-c.x,q.z-c.z)<0.1))O.push(['pri stanici','značka v editore je inde než auto'])};
const zle=(c)=>{const sx=-Math.sin(c.a),sz=-Math.cos(c.a);for(const e of [-2,-1,0,1,2])for(const w of [-.8,0,.8]){const x=c.x+sx*e-sz*w,z=c.z+sz*e+sx*w;if(L.vDome(x,z,0))return 'v dome';if(stan(x,z))return 'v stanici'}return M.net.near(c.x,c.z,6)<2.6?'na koľaji':''};
const zapis=(k,c)=>{const v=zle(c);if(v){const g=M.upr.gps(c.x,c.z);O.push([k,v,+(g[1]/1e7).toFixed(5),+(g[0]/1e7).toFixed(5)])}};
for(const c of ok.doma.L){m++;zapis('pri dome',c)}for(const o of ok.d.values())if(o.G&&Math.hypot(o.cars[0]?.x-M.T.x,o.cars[0]?.z-M.T.z)<700)for(const c of o.cars){n++;zapis('pri stanici',c);znacka(o,c)}return [n,m,O]}'''
SUM = [0, 0, 0]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), proxy={'server': PX, 'bypass': '127.0.0.1'} if PX else None, args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    for n, la, lo in M:
        t = time.time(); cx = b.new_context(viewport={'width': 300, 'height': 200}, ignore_https_errors=True); pg = cx.new_page()
        try:
            pg.goto(f'http://127.0.0.1:{P}/e.html#{la},{lo},200,0,1.5'); pg.wait_for_function('window.MYTNED&&MYTNED.ready', timeout=60000); pg.evaluate(ZAC); klud = 0
            for k in range(40):
                q = pg.evaluate(KROK); klud = klud + 1 if (q[0] == 0 or q[1] > 750) and not q[2] else 0
                if klud > 2: break
                time.sleep(0.1)
            r = pg.evaluate(MER); pg.evaluate('()=>MYTNED.land.okolie.obnov()'); pg.evaluate(KROK); r[2] += [['po prestavaní', *z] for z in pg.evaluate(MER)[2] if z not in r[2]]; SUM = [SUM[0] + r[0], SUM[1] + r[1], SUM[2] + len(r[2])]; print(n, 'pri stanici', r[0], 'pri domoch', r[1], 'zle', r[2], round(time.time() - t, 1), 's', '' if klud > 2 else 'NEDOKONČENÉ ' + str(q), flush=True)
        except Exception as e: print(n, 'CHYBA', str(e)[:200], flush=True)
        cx.close()
print('SPOLU pri stanici', SUM[0], 'pri domoch', SUM[1], 'zle', SUM[2])
