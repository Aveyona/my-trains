"""Skúša načítavač zo stránky hry (includes/page.php): server prvé odpovede na hlavné súbory odmietne chybou 502.
python3 tools/skusky/nacitavac.py   (CHROME = cesta k prehliadaču; vypíše, čo sa stalo pri troch druhoch výpadku)"""
import os, re, sys, subprocess, http.server, threading, json, collections, time
from playwright.sync_api import sync_playwright
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..')); K=re.search(r"json\.dumps\((\{.*\})\)\+'",open(os.path.join(R,'tools/skusky/hra.py'),encoding='utf-8').read())[1]
s=open(os.path.join(R,'includes/page.php'),encoding='utf-8').read(); f=s[s.index('function mytn_nacitavac'):s.index('function mytn_render')]
JS=subprocess.run(['php','-r','function wp_json_encode($a,$b=0){return json_encode($a,$b);} '+f+" mytn_nacitavac('/assets/hudba.js?ver=1','/assets/trains.js?ver=1');"],capture_output=True,text=True).stdout
NAC=re.search(r'<div id="mytn-nac">.*</div>',s)[0]
HTML='<!doctype html><meta charset=utf-8><link rel=stylesheet href="/assets/trains.css?ver=1" onerror="window.MYTN_STYL?MYTN_STYL(1):window.MYTN_BEZ_STYLU=1"><link rel=preload as=script href="/assets/trains.js?ver=1"><body><div id=mytn-app></div>'+NAC+'<script>window.MYTN_CONFIG='+json.dumps(eval(K))+'</script>'+JS
CHYB={}; N=collections.Counter()
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=R,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        u=s.path.split('?')[0]; m=os.path.basename(u)
        if u=='/': b=HTML.encode(); s.send_response(200); s.send_header('Content-Type','text/html'); s.end_headers(); s.wfile.write(b); return
        if 'assets' in u:
            N[m]+=1; c=next((v for k,v in CHYB.items() if k in m),0)
            if N[m]<=c: s.send_response(502); s.end_headers(); return
        super().do_GET()
S=http.server.ThreadingHTTPServer(('127.0.0.1',0),H); threading.Thread(target=S.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for meno,chyb in [('bez chyby',{}),('po dvoch 502 na hre, hudbe, štýle a písme',{'trains':2,'hudba.js':1,'latin-ext':2}),('hudba sa nestiahne vôbec',{'hudba.js':99}),('hra sa nestiahne, potom server ožije',{'trains.js':99})]:
        CHYB.clear(); CHYB.update(chyb); N.clear(); g=b.new_page(viewport={'width':900,'height':520}); E=[]; g.on('pageerror',lambda e:E.append(str(e)[:200])); t=time.time(); g.goto(f'http://127.0.0.1:{S.server_address[1]}/')
        if chyb.get('trains.js')==99:
            g.wait_for_selector('#mytn-nac button',timeout=40000); print(meno+': správa po',round(time.time()-t,1),'s:',g.inner_text('#mytn-nac').replace('\n',' | ')); g.screenshot(path=os.environ.get('VYSTUP','/tmp')+'/nacitavac.png'); CHYB.clear(); g.click('#mytn-nac button')
        g.wait_for_function('window.MYTN&&MYTN.S.ready',timeout=60000); g.wait_for_timeout(2500); print(meno+': hra pripravená po',round(time.time()-t,1),'s, žiadosti',{k:v for k,v in N.items() if re.search('trains|hudba.js|woff',k)},'hudba',g.evaluate('!!window.MYTN_HUDBA'),'štýl',g.evaluate("getComputedStyle(document.querySelector('.mt-cv')).position"),'písma',g.evaluate("[...document.fonts].map(f=>f.status).sort().join()"),'chyby',E); g.close()
