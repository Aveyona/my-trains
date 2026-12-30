"""Zábery krajiny zhora z Map editora: python3 tools/skusky/pohlad.py meno=šírka,dĺžka,vzdialenosť,otočenie,sklon@hodina … ; obrázky meno1.png a meno0.png (dve fázy blikania svetiel) sú v priečinku VYSTUP (/tmp/skusky)."""
import sys, http.server, threading, functools, time, json
from playwright.sync_api import sync_playwright
import os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..')
V=os.environ.get('VYSTUP','/tmp/skusky').rstrip('/')+'/';os.makedirs(V,exist_ok=True)
OKO=json.loads(os.environ.get('OKOLIA') or '{}') # napríklad {"Ružomberok":"/data/stanice/ruzomberok.json"}, inak bez okolia staníc
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=R,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        if s.path.startswith('/e.html'):
            b=('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/editor.css><body><div id=mytn-editor></div><script>window.MYTN_CONFIG='+json.dumps({'version':'t','test':1,'track':'/assets/siet/','trackVer':'','okolia':OKO,'api':'/x','spravca':False,'mapa':{'stv':{},'url':'/x/'},'nonce':'','loginUrl':'','hraUrl':'/','adminUrl':''})+'</script><script src=/assets/editor.js></script>').encode()
            s.send_response(200); s.send_header('Content-Type','text/html'); s.end_headers(); s.wfile.write(b)
        else: super().do_GET()
S=http.server.ThreadingHTTPServer(('127.0.0.1',8124),H); threading.Thread(target=S.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for a in sys.argv[1:]:
        n,q=a.split('=',1); vk=q.split('@')[1] if '@' in q else ''; q=q.split('@')[0]; cx=b.new_context(viewport={'width':1100,'height':620},ignore_https_errors=True); pg=cx.new_page(); ROK=os.environ.get('ROK'); ROK and pg.add_init_script("localStorage.setItem('mytn_pocasie',JSON.stringify({rok:'"+ROK+"',typ:'zamracene'}))"); pg.on('pageerror',lambda e:print('ERR',str(e)[:600])); pg.on('console',lambda m:print(m.type,m.text[:300]) if m.type=='error' else None)
        pg.goto('http://127.0.0.1:8124/e.html#'+q); pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=90000)
        pg.add_style_tag(content='.e-top,.e-vr,.e-ob,.e-dole{display:none!important}')
        for i in range(60):
            m=pg.evaluate('()=>{const M=MYTNED,t=performance.now();while(performance.now()-t<900)M.krok(0.05);return [M.land.miss,M.land.ch.size]}'); time.sleep(.2)
            if i>8 and m[0]==0: break
        hh=pg.evaluate("(h)=>{const e=document.querySelector('[data-s=cas]');e.value=h;e.dispatchEvent(new Event('change',{bubbles:true}));return e.value}",vk or '12')
        # čakať na zvolenú fázu blikania
        for nm,fz in (('1',0.25),('0',0.8)):
            for k in range(60):
                f=pg.evaluate("()=>{MYTNED.krok(0.05);let t=0;MYTNED.world&&0;MYTNED.land.world;const o=[];(MYTNED.cam.parent||MYTNED.sky);let v=null;for(const g of [...MYTNED.world.loaded.values(),MYTNED.land.vys.G])g.traverse(q=>{if(q.name==='vystrazne')v=q.material.uniforms.uT.value});return v}")
                if f is None: print('ziadne svetla'); break
                if abs((f/2)%1-fz)<0.03: break
            pg.evaluate("()=>MYTNED.kresli()"); pg.screenshot(path=V+f'{n}{nm}.png',timeout=90000)
        print(n,m,hh,pg.evaluate("()=>{const v=MYTNED.land.vys;return [v.L.length,v.G.children.length,v.G.children.reduce((a,o)=>a+(o.count||0),0),v.G.children.reduce((a,o)=>a+(o.geometry.attributes.position.count*(o.count||1)/3|0),0)]}")); cx.close()
