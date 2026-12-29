"""Výška a farby postavených domov, porovnanie pred zmenou a po nej: python3 tools/skusky/budovy.py výstup.json šírka,dĺžka …
Dva výstupy porovná: budovy.py pred.json po.json vypíše podľa druhu, koľko domov zmenilo tvar alebo len farbu, a najväčšie zmeny výšky ([druh, najvyšší bod nad zemou, pôdorys šírka × dĺžka]).
R = okruh v metroch (500), KOREN, CHROME a HTTPS_PROXY ako v mosty.py."""
import sys,os,json,time,threading,http.server
if len(sys.argv)==3 and sys.argv[2].endswith('.json'):
    A,B=[json.load(open(f)) for f in sys.argv[1:]]
    for q in A:
        a,b=A[q],B.get(q,{});K=set(a)&set(b);print(q,'domov',len(a),len(b),'| len v jednom',len(set(a)^set(b)));T={}
        for k in K:
            t=T.setdefault(a[k][0],[0,0,0]);t[0]+=1
            if a[k][4]!=b[k][4]: t[1]+=1
            elif a[k][5]!=b[k][5]: t[2]+=1
        print('  druh: [domov, iný tvar, len iná farba]',{k:T[k] for k in sorted(T) if T[k][1] or T[k][2]})
        for k in sorted(K,key=lambda k:-abs(b[k][1]-a[k][1]))[:8]:
            if a[k][1]!=b[k][1]: print('  ',k,a[k][:4],'->',b[k][1])
    sys.exit()
from playwright.sync_api import sync_playwright
R=os.path.abspath(os.environ.get('KOREN') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))
CFG={'version':'t','test':1,'track':'/assets/siet/','trackVer':'','okolia':{},'api':'/x','spravca':False,'mapa':{'stv':{},'url':'/x/'},'nonce':'','loginUrl':'','hraUrl':'/','adminUrl':''}
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=R,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        if not s.path.startswith('/e.html'): return super().do_GET()
        b=('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/editor.css><body><div id=mytn-editor></div><script>window.MYTN_CONFIG='+json.dumps(CFG)+'</script><script src=/assets/editor.js></script>').encode()
        s.send_response(200);s.send_header('Content-Type','text/html');s.end_headers();s.wfile.write(b)
S=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=S.serve_forever,daemon=True).start()
JS=r"""(R)=>{const M=MYTNED,L=M.land,t=L.t,T=M.T,o={},g=(x,z)=>(t.lat0-z/t.ky).toFixed(5)+','+(t.lon0+x/t.kx).toFixed(5);
for(const c of L.ch.values()){let P=null,C=null;if(c.bld)c.bld.traverse(m=>{const p=m.geometry&&m.geometry.attributes.position;if(p&&(!P||p.count>P.count)){P=p;C=m.geometry.attributes.color}});if(!P)continue;const mx=c.bld.position?c.bld.position.y:0;
for(const h of c.hs||[]){if(h.ax===undefined||Math.hypot(h.ax-T.x,h.az-T.z)>R)continue;let y=-1e9,s=7,f=7;const zem=h.top-h.vy;for(let i=Math.floor(h.r0/3);i<Math.min(P.count,h.r1/3);i++){const v=P.getY(i);if(v>y)y=v;s=(Math.imul(s,31)+Math.round((v-zem)*10))|0;if(C)f=(Math.imul(f,31)+Math.round(C.getX(i)*250)+300*Math.round(C.getY(i)*250)+90000*Math.round(C.getZ(i)*250))|0}o[g(h.ax,h.az)]=[h.druh,+(y+mx-zem).toFixed(1),+(h.x1-h.x0).toFixed(0),+(h.z1-h.z0).toFixed(0),s,f]}}return o}"""
with sync_playwright() as p:
    px=os.environ.get('HTTPS_PROXY');b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),proxy={'server':px,'bypass':'127.0.0.1'} if px else None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);V={}
    for q in sys.argv[2:]:
        pg=b.new_page(viewport={'width':500,'height':300});pg.on('pageerror',lambda e:print('CHYBA',str(e)[:300]))
        pg.goto(f'http://127.0.0.1:{S.server_port}/e.html#{q},400,70,20');pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=90000)
        kl=0
        for i in range(90):
            m=pg.evaluate('()=>{const M=MYTNED,t=performance.now();while(performance.now()-t<700)M.krok(0.05);return M.land.miss}');time.sleep(.2)
            kl=kl+1 if m==0 else 0
            if i>12 and kl>9: break
        V[q]=pg.evaluate(JS,int(os.environ.get('R',500)));print(q,len(V[q]));0;pg.close()
    json.dump(V,open(sys.argv[1],'w'))
