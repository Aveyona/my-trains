"""Modely kostolov a veží vedľa seba, 5 v rade: python3 tools/skusky/galeria.py "[dĺžka*1e6,…]" noc uhol ; noc 0 až 1, uhol pohľadu v radiánoch. Obrázok galeria.png."""
import sys,os,json,http.server,threading,functools,subprocess
from playwright.sync_api import sync_playwright
T=os.path.dirname(os.path.abspath(__file__));R=os.path.join(T,'../..')
V=os.environ.get('VYSTUP','/tmp/skusky').rstrip('/')+'/';os.makedirs(V,exist_ok=True)
subprocess.run([R+'/node_modules/.bin/esbuild',T+'/galeria.js','--bundle','--outfile='+V+'galeria-o.js','--loader:.json=json','--log-level=error'],check=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
    def do_GET(s):
        if s.path=='/': b=b'<body style="margin:0"><script src=/galeria-o.js></script>';s.send_response(200);s.send_header('Content-Type','text/html');s.end_headers();s.wfile.write(b)
        elif s.path=='/kostoly.json': b=open(R+'/assets/kostoly.json','rb').read();s.send_response(200);s.end_headers();s.wfile.write(b)
        else: s.directory=V; super().do_GET()
S=http.server.ThreadingHTTPServer(('127.0.0.1',8131),H);threading.Thread(target=S.serve_forever,daemon=True).start()
ids=json.loads(sys.argv[1]);noc=float(sys.argv[2]) if len(sys.argv)>2 else 0;u=sys.argv[3] if len(sys.argv)>3 else '0.9'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport=dict(width=2000,height=1500));pg.on('pageerror',lambda e:print('ERR',str(e)[:500]));pg.on('console',lambda m:m.type=='error' and print(m.text[:300]));pg.goto('http://127.0.0.1:8131/');st=pg.evaluate('([i,n,u])=>{window.UHOL=u;return gal(i,n,400,370,5)}',[ids,noc,float(u)]);print(max(s[2] for s in st),[int(s[2]) for s in st]);print('ms',pg.evaluate('()=>window.CAS'));pg.screenshot(path=V+'galeria.png')
