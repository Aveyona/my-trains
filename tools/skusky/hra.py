"""Rýchla kontrola: spustí zostavenú hru v prehliadači bez okna na 75 s a vypíše chyby; posledný riadok [] = bez chýb. python3 tools/skusky/hra.py"""
import sys, http.server, threading, functools, time, json
from playwright.sync_api import sync_playwright
import os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..')
V=os.environ.get('VYSTUP','/tmp/skusky').rstrip('/')+'/';os.makedirs(V,exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=R,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        if s.path.startswith('/e.html'):
            b=('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><body><div id=mytn-app></div><script>window.MYTN_CONFIG='+json.dumps({'version':'t','test':1,'track':'/assets/siet/','trackVer':'','okolia':{},'api':'/x','spravca':False,'mapa':{'stv':{},'url':'/x/'},'nonce':'','loginUrl':'','hraUrl':'/','adminUrl':''})+'</script><script src=/assets/trains.js></script>').encode()
            s.send_response(200); s.send_header('Content-Type','text/html'); s.end_headers(); s.wfile.write(b)
        else: super().do_GET()
S=http.server.ThreadingHTTPServer(('127.0.0.1',8126),H); threading.Thread(target=S.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':900,'height':520}); E=[]
    pg.on('pageerror',lambda e:E.append(str(e)[:400])); pg.on('console',lambda m:E.append(m.text[:400]) if m.type=='error' and '404' not in m.text else None)
    pg.goto('http://127.0.0.1:8126/e.html'); time.sleep(75); print(pg.evaluate("Object.keys(window).filter(k=>/mytn/i.test(k))")); print(E[:6]); pg.screenshot(path=V+'hra.png',timeout=100000)
