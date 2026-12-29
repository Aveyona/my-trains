"""Sklon všetkých ciest na teréne po 4 m, porovnanie pred zmenou a po nej: python3 tools/skusky/cesty.py výstup.json šírka,dĺžka …
Dva výstupy porovná: cesty.py pred.json po.json vypíše počet strmých úsekov a miesta, ktoré sa najviac zhoršili a zlepšili ([sklon %, výška v hre, výška terénu]).
R = okruh v metroch (500), KOREN, CHROME a HTTPS_PROXY ako v mosty.py."""
import sys,os,json,time,threading,http.server
if len(sys.argv)==3 and sys.argv[2].endswith('.json'):
    A,B=[json.load(open(f)) for f in sys.argv[1:]]
    for q in A:
        a,b=A[q],B.get(q,{});K=set(a)&set(b);print(q,'ciest',len(a),len(b),'| strmších než % (pred, po):',{l:(sum(abs(a[k][0])>l for k in K),sum(abs(b[k][0])>l for k in K)) for l in(15,25,40,60)})
        r=sorted(K,key=lambda k:-(abs(b[k][0])-abs(a[k][0])));[print('  ',n,k,a[k],b[k]) for n,z in(('horšie',r[:6]),('lepšie',r[-6:])) for k in z]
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
JS=r"""(R)=>{const M=MYTNED,L=M.land,t=L.t,T=M.T,W={motorway:11,trunk:9,primary:8,secondary:7,tertiary:6.5,minor:5.4,service:4},o={},g=(x,z)=>(t.lat0-z/t.ky).toFixed(5)+','+(t.lon0+x/t.kx).toFixed(5);
for(const q of t.v.values())if(q.z===14&&q.ok===1)for(const f of q.data.transportation||[]){if(f.t!==2||f.b||!W[f.c])continue;for(const r of f.r)for(let i=2;i<r.length;i+=2){const l=Math.hypot(r[i]-r[i-2],r[i+1]-r[i-1]),n=Math.max(1,Math.round(l/4));for(let k=0;k<n;k++){const a=[0,1].map(e=>[r[i-2]+(r[i]-r[i-2])*(k+e)/n,r[i-1]+(r[i+1]-r[i-1])*(k+e)/n]);if(Math.hypot(a[0][0]-T.x,a[0][1]-T.z)>R)continue;const h=a.map(p=>{const v=L.at(p[0],p[1]);return v?v[0]:null});if(h[0]===null||h[1]===null)continue;const d=l/n;if(d<1.5)continue;o[f.c+' '+g(a[0][0],a[0][1])]=[+((h[1]-h[0])/d*100).toFixed(0),+(h[0]+t.h0).toFixed(1),+(L.demGrid(a[0][0],a[0][1],1,2)[0]+t.h0).toFixed(1)]}}}return o}"""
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
