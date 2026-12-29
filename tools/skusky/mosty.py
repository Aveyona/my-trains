"""Výšky cestných mostov okolo miest na skutočnej mape: python3 tools/skusky/mosty.py výstup.json šírka,dĺžka …
Do súboru zapíše každý most (trieda, stred, dĺžka, výšky vozovky v m n. m. po 5 m). Dva súbory (pred zmenou a po nej) porovná: mosty.py pred.json po.json
KOREN = iná kópia hry (napríklad git worktree staršej verzie), CHROME ako v hra.py, za proxy sa použije HTTPS_PROXY."""
import sys,os,json,time,threading,http.server
if len(sys.argv)==3 and sys.argv[2].endswith('.json'):
    A,B=[json.load(open(f)) for f in sys.argv[1:]];n=0
    for k in sorted(set(A)|set(B)):
        a,b=A.get(k),B.get(k);d=None if not a or not b or len(a)!=len(b) else max(abs(x-y) for x,y in zip(a,b))
        if d is None or d>0.05: n+=1;print(k,'chýba alebo má iný tvar' if d is None else 'rozdiel do %.2f m'%d)
    print('mostov',len(A),len(B),'zmenených',n);sys.exit()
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
JS="""()=>{const L=MYTNED.land,t=L.t,o={};for(const l of L.mosty.c.values())for(const m of l){if(!m.Y)continue;const p=m.B[m.B.length>>1];o[m.c+' '+(t.lat0-p[1]/t.ky).toFixed(5)+','+(t.lon0+p[0]/t.kx).toFixed(5)+' '+m.L.toFixed(0)+' m']=(m.Yk||m.Y).map(y=>+(y+t.h0).toFixed(2))}return o}"""
with sync_playwright() as p:
    px=os.environ.get('HTTPS_PROXY');b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),proxy={'server':px,'bypass':'127.0.0.1'} if px else None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);V={}
    for q in sys.argv[2:]:
        pg=b.new_page(viewport={'width':500,'height':300});pg.on('pageerror',lambda e:print('CHYBA',str(e)[:300]))
        pg.goto(f'http://127.0.0.1:{S.server_port}/e.html#{q},300,70,20');pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=90000)
        kl=0
        for i in range(90):
            m=pg.evaluate('()=>{const M=MYTNED,t=performance.now();while(performance.now()-t<700)M.krok(0.05);return M.land.miss}');time.sleep(.2)
            kl=kl+1 if m==0 else 0
            if i>12 and kl>9: break
        d=pg.evaluate(JS);print(q,'mostov',len(d));V.update(d);pg.close()
    json.dump(V,open(sys.argv[1],'w'))
