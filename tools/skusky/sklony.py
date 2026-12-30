"""Strmé cesty pri mostoch na skutočnej mape: python3 tools/skusky/sklony.py výstup.json šírka,dĺžka …
Vypíše mosty (aj s nájazdmi) so sklonom nad 12 % a cesty do 60 m od mosta, ktoré sú v hre strmšie než 22 % a o 10 % strmšie než terén.
R = okruh v metroch (500), KOREN, CHROME a HTTPS_PROXY ako v mosty.py."""
import sys,os,json,time,threading,http.server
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
JS=r"""(R)=>{const M=MYTNED,L=M.land,t=L.t,T=M.T,W={motorway:11,trunk:9,primary:8,secondary:7,tertiary:6.5,minor:5.4,service:4},o=[],g=(x,z)=>(t.lat0-z/t.ky).toFixed(5)+','+(t.lon0+x/t.kx).toFixed(5),y=(x,z)=>{const a=L.at(x,z);return a?a[0]:null},B=[...L.mosty.c.values()].flat().filter(m=>m.Y);
// sklon vozovky mosta a jeho nájazdov na úsekoch aspoň 6 m
for(const m of new Set(B)){if(m.w<4||m.B.every(p=>Math.hypot(p[0]-T.x,p[1]-T.z)>R))continue;let n=null;for(let i=0;i<m.V.length;i++){let j=i+1;while(j<m.V.length&&m.V[j][2]-m.V[i][2]<6)j++;if(j>=m.V.length)break;const s=(m.Y[j]-m.Y[i])/(m.V[j][2]-m.V[i][2]);if(!n||Math.abs(s)>Math.abs(n[0]))n=[s,m.V[i]]}if(n&&Math.abs(n[0])>.12)o.push(['most',m.c,+Math.abs(n[0]*100).toFixed(0),g(n[1][0],n[1][1]),'na '+n[1][2].toFixed(0)+' m z '+m.L.toFixed(0),'La '+m.La.toFixed(0)+' Lb '+m.Lb.toFixed(0)])}
// cesty na teréne do 60 m od mosta: skutočný sklon v hre a sklon v teréne z mapy
const bolo=new Set();for(const q of t.v.values())if(q.z===14&&q.ok===1)for(const f of q.data.transportation||[]){if(f.t!==2||f.b||!W[f.c])continue;for(const r of f.r){let P=[];for(let i=2;i<r.length;i+=2){const l=Math.hypot(r[i]-r[i-2],r[i+1]-r[i-1]),n=Math.ceil(l/2)||1;for(let k=i===2?0:1;k<=n;k++)P.push([r[i-2]+(r[i]-r[i-2])*k/n,r[i-1]+(r[i+1]-r[i-1])*k/n,l/n])}
let naj=null;for(let i=3;i<P.length;i++){const a=P[i-3],b=P[i];if(Math.hypot(b[0]-T.x,b[1]-T.z)>R)continue;const d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<4)continue;const A=y(a[0],a[1]),C=y(b[0],b[1]);if(A===null||C===null)continue;const s=Math.abs(C-A)/d;/* svah pod mostovkou, ktorá začína skôr než v mape, nevidno */if([a,b].some(p=>[...new Set(B)].some(m=>{if(Math.hypot(m.B[0][0]-p[0],m.B[0][1]-p[1])>m.L+60)return false;const q=L.mosty.bod(m,p[0],p[1]);return q[0]<m.w/2+1&&q[2]>-1&&q[2]<m.L+1&&q[1]>Math.min(A,C)+.6})))continue;if(s>.22&&(!naj||s>naj[0])&&B.some(m=>b[0]>m.x0-28&&b[0]<m.x1+28&&b[1]>m.z0-28&&b[1]<m.z1+28&&L.mosty.vzd(m.V.map(p=>[p[0],p[1]]),b)<60)){const h=(x,z)=>L.demGrid(x,z,1,2)[0];naj=[s,b,Math.abs(h(b[0],b[1])-h(a[0],a[1]))/d,C-A]}}
if(naj&&naj[0]>naj[2]+.1){const k=g(naj[1][0],naj[1][1]).split(',').map(v=>v.slice(0,-1)).join();if(!bolo.has(k)){bolo.add(k);o.push(['cesta',f.c,+(naj[0]*100).toFixed(0),g(naj[1][0],naj[1][1]),'terén '+(naj[2]*100).toFixed(0)+' %'])}}}}
return o.sort((a,b)=>b[2]-a[2])}"""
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
        V[q]=pg.evaluate(JS,int(os.environ.get('R',500)));print(q,len(V[q]));[print('  ',*v) for v in V[q]];pg.close()
    json.dump(V,open(sys.argv[1],'w'))
