"""Koľko trvá výpočet výšok cestných mostov: python3 tools/skusky/mosty-vypocet.py šírka,dĺžka …
Po načítaní mapy zabudne výšky všetkých mostov, vypočíta ich znova ako hra po jednom a vypíše najdlhšie volania profil() v ms a s PODIEL=1 aj podiel pomocných funkcií (obaly funkcií meranie predĺžia). KOREN, CHROME a HTTPS_PROXY ako v mosty.py."""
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
JS="""(OBALY)=>{const L=MYTNED.land,m=L.mosty,Ms=[...new Set([...m.c.values()].flat())],C={};
for(const [o,k] of OBALY.length?[[m,'ter'],[m,'kKolaji'],[m,'bod'],[m,'vzd'],[m,'susedia'],[L,'segs'],[L,'conform'],[L,'demGrid']]:[]){const f=o[k];C[k]=[0,0];o[k]=function(...a){if(C.z)return f.apply(this,a);C.z=1;const t=performance.now(),r=f.apply(this,a);C[k][0]+=performance.now()-t;C[k][1]++;C.z=0;return r}}
for(const M of Ms){M.k=-1;M.kd=0}const o=[],pr=[];for(const M of Ms){if(m.priprav){const it=m.priprav(M);for(;;){const a=performance.now(),q=it.next();pr.push(performance.now()-a);if(q.done)break}}const z=m.zm,t=performance.now();m.profil(M);o.push([+(performance.now()-t).toFixed(1),m.zm-z,M.V.length])}
o.sort((a,b)=>b[0]-a[0]);delete C.z;return JSON.stringify({mostov:Ms.length,spolu:+o.reduce((a,q)=>a+q[0],0).toFixed(0),najdlhsie:o.slice(0,6),priprava:pr.sort((a,b)=>b-a).slice(0,4).map(v=>+v.toFixed(1)),pripravaSpolu:+pr.reduce((a,q)=>a+q,0).toFixed(0),funkcie:Object.fromEntries(Object.entries(C).map(([k,v])=>[k,[+v[0].toFixed(0),v[1]]]))})}"""
with sync_playwright() as p:
    px=os.environ.get('HTTPS_PROXY');b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),proxy={'server':px,'bypass':'127.0.0.1'} if px else None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);V={}
    for q in sys.argv[1:]:
        pg=b.new_page(viewport={'width':500,'height':300});pg.on('pageerror',lambda e:print('CHYBA',str(e)[:300]))
        pg.goto(f'http://127.0.0.1:{S.server_port}/e.html#{q},300,70,20');pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=90000)
        kl=0
        for i in range(90):
            m=pg.evaluate('()=>{const M=MYTNED,t=performance.now();while(performance.now()-t<700)M.krok(0.05);return M.land.miss}');time.sleep(.2)
            kl=kl+1 if m==0 else 0
            if i>12 and kl>9: break
        print(q,pg.evaluate(JS,[1] if os.environ.get('PODIEL') else []));pg.close()
