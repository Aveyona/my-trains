"""Voľba grafiky v menu: čo sa vyberie samo na PC, mobile a tablete a či sa zachovajú staršie nastavenia hráča. python3 tools/skusky/grafika.py; na konci OK alebo zoznam chýb"""
import sys, re, http.server, threading, functools, time, json, os
from playwright.sync_api import sync_playwright
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'); V=os.environ.get('VYSTUP','/tmp/skusky').rstrip('/')+'/'; os.makedirs(V,exist_ok=True)
cfg=re.search(r"json\.dumps\((\{.*\})\)\+'",open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'hra.py'),encoding='utf-8').read()) # to isté nastavenie hry ako hra.py
CFG=json.dumps(eval(cfg[1]))
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=R,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        if s.path.startswith('/e.html'):
            b=('<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=stylesheet href=/assets/trains.css><body><div id=mytn-app></div><script>window.MYTN_CONFIG='+CFG+'</script><script src=/assets/trains.js></script>').encode()
            s.send_response(200); s.send_header('Content-Type','text/html'); s.end_headers(); s.wfile.write(b)
        else: super().do_GET()
S=http.server.ThreadingHTTPServer(('127.0.0.1',8127),H); threading.Thread(target=S.serve_forever,daemon=True).start()
PC={'viewport':{'width':1100,'height':700}}; MOB={'viewport':{'width':390,'height':800},'screen':{'width':390,'height':800},'has_touch':True,'is_mobile':True}; TAB={'viewport':{'width':820,'height':1180},'screen':{'width':820,'height':1180},'has_touch':True,'is_mobile':True}
# názov, zariadenie, uložené nastavenia, stlačené tlačidlo, dohľad, stromy, tiene; bývalé voľby (Automaticky, Tablet a slabší PC, Vysoká, Vlastná) prejdú na najbližší stupeň a hodnoty ostanú
T=[('pc',PC,{},'full','2600','125','norm'),('mobil',MOB,{},'low','800','55','vyp'),('tablet',TAB,{},'low','800','55','vyp'),('pc-auto',PC,{'detaily':'auto'},'full','2600','125','norm'),('mobil-auto-tiene',MOB,{'detaily':'auto','tiene':'niz'},'low','800','55','niz'),('pc-nizka',PC,{'detaily':'low'},'low','800','55','vyp'),('pc-stredna',PC,{'detaily':'mid'},'low','1300','90','norm'),('mobil-plne',MOB,{'detaily':'full'},'full','2600','125','norm'),('pc-vysoka',PC,{'detaily':'high'},'full','1900','115','norm'),('pc-ultra',PC,{'detaily':'ultra'},'ultra','4000','180','norm'),('pc-vlastna',PC,{'detaily':'mid','vlastne':{'on':1,'d':3000,'s':50}},'low','3000','50','norm'),('pc-auto-vlastna',PC,{'detaily':'auto','vlastne':{'on':1,'d':700,'s':0},'tiene':'vyp'},'full','700','0','vyp')]
Z=[]; STAV="()=>({q:[...document.querySelectorAll('[data-m=q] [aria-pressed=true]')].map(b=>b.dataset.v).join(),d:document.querySelector('[data-m=dohlad]').value,s:document.querySelector('[data-m=stromy]').value,p:['ludia','auta','objekty'].map((k)=>document.querySelector('[data-m='+k+']').value).join(),ti:[...document.querySelectorAll('[data-m=tien] [aria-pressed=true]')].map(b=>b.dataset.v).join(),n:document.querySelectorAll('[data-m=q] button').length,t:document.querySelector('[data-m=qT]').textContent,u:localStorage.mytn_detaily})"
# počet ľudí, áut a ostatných objektov: nové nastavenia dostanú hodnotu podľa zariadenia alebo doterajšieho stupňa
POC={'pc-stredna':'60,50,50','pc-ultra':'100,145,100','pc-vlastna':'60,50,50','mobil-plne':'100,100,100','pc-nizka':'40,30,30'}; poc=lambda n,q:POC.get(n,'40,30,30' if q=='low' else '100,100,100')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for n,z,ul,q,d,st,ti in T:
        if len(sys.argv)>1 and n not in sys.argv[1:]: continue
        c=b.new_context(**z); c.add_init_script('if(!localStorage.mytn_detaily){'+''.join(f'localStorage.setItem("mytn_{k}",{json.dumps(json.dumps(v))});' for k,v in ul.items())+'}'); pg=c.new_page(); E=[]; pg.on('pageerror',lambda e:E.append(str(e)[:300])); t0=time.time()
        pg.goto('http://127.0.0.1:8127/e.html'); pg.wait_for_function("(document.querySelector('[data-m=qT]')&&document.querySelector('[data-m=q] [aria-pressed=true]'))",timeout=150000); s=pg.evaluate(STAV); print(n,s,round(time.time()-t0),'s',E,flush=True)
        if (s['q'],s['d'],s['s'],s['ti'],s['n'],s['t'],s['u'])!=(q,d,st,ti,3,'','"'+q+'"') or s['p']!=poc(n,q) or E: Z.append((n,s,E))
        if n in('pc','pc-auto-vlastna'): # prepínanie stupňa nemení vzdialenosť, stromy ani tiene; Vrátiť predvolené vráti všetko
            K=lambda v:(pg.evaluate(f"document.querySelector('{v}').click()"),pg.evaluate(STAV))[1]
            for v in('low','ultra','full'):
                a=K(f'[data-m=q] [data-v={v}]'); print(' ',v,a)
                if (a['q'],a['d'],a['s'],a['ti'],a['p'])!=(v,d,st,ti,s['p']): Z.append(('prepínanie',v,a))
            a=K('[data-m=grafOn]')
            if (a['q'],a['d'],a['s'],a['ti'],a['p'])!=('full','2600','125','norm','100,100,100'): Z.append(('predvolené',a))
        if n in('pc','mobil'):
            pg.evaluate("document.querySelector('[data-m=n_nast]').click()"); time.sleep(1); pg.screenshot(path=V+f'grafika-{n}.png',timeout=100000)
        c.close()
print('OK' if not Z else Z)
