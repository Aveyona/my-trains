"""Map editor, obrazovka načítania (skladačka Slovenska): skutočný postup, dieliky, koniec, telefón, bez pohybu a bez obrázka terénu.
python3 tools/skusky/editor-nac.py ; obrázky editor-nac-*.jpg sú vo VYSTUP. Asi pol minúty."""
import http.server,json,os,re,threading
from playwright.sync_api import sync_playwright
KOR=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));VY=os.environ.get('VYSTUP','/tmp/skusky/');os.makedirs(VY,exist_ok=True)
K=re.search(r'<div id="mytn-enac".*?</div></div>',open(KOR+'/includes/editor.php').read(),re.S)[0];K=re.sub(r'<\?php.*?\?>','Map editor',K)
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=KOR,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        if not s.path.startswith('/e.html'): return super().do_GET()
        ed='editor' in s.path.split('?')[-1];c={'version':'t','test':0,'track':'/assets/siet/','trackVer':'','okolia':{},'api':'/x','spravca':False,'mapa':{'stv':{},'url':'/x/'},'nonce':'','loginUrl':'','hraUrl':'/','adminUrl':'','sr':'/assets/mapa-sr.json','relief':'/x.webp' if 'bez' in s.path else '/assets/relief.webp'}
        b=('<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=stylesheet href=/assets/editor.css><body><div id=mytn-editor></div>'+K+'<script>window.MYTN_CONFIG='+json.dumps(c)+'</script><script src=/assets/editor-nac.js></script>'+('<script src=/assets/editor.js></script>' if ed else '')).encode()
        s.send_response(200);s.send_header('Content-Type','text/html');s.end_headers();s.wfile.write(b)
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=srv.serve_forever,daemon=True).start();U='http://127.0.0.1:%d/e.html'%srv.server_address[1];ZLE=[]
def over(co,ok): print('ok  ' if ok else 'ZLE ',co,flush=True);ok or ZLE.append(co)
ST=[[0,int(a*1e7),int(b*1e7),0] for a,b in ((19.31,49.08),(18.74,49.22),(17.1,48.16),(21.26,48.72))]
def stav(pg,p,m,z): pg.evaluate("([p,m,z,s])=>{MYTN_NAC.ciel(19.31,49.083,'Ružomberok');MYTN_NAC.stanice(s);MYTN_NAC.stav(p,`Skladám krajinu, ${m} z ${z} dielikov`,'krajina')}",[p,m,z,ST])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);E=[]
    def okno(w,h,q='',**k): pg=b.new_context(viewport={'width':w,'height':h},**k).new_page();pg.on('pageerror',lambda e:E.append(str(e)));pg.on('console',lambda m:'animácia' in m.text and E.append(m.text));pg.goto(U+q);return pg
    foto=lambda pg,n: pg.screenshot(path=VY+'/editor-nac-'+n+'.jpg',type='jpeg',quality=88)
    pg=okno(1600,900);pg.wait_for_timeout(1200);foto(pg,'start');stav(pg,.62,214,345);pg.wait_for_timeout(1100);foto(pg,'pada');pg.wait_for_timeout(2500);foto(pg,'62')
    over('percentá, pás a texty',pg.inner_text('.en i')=='62 %' and pg.evaluate("document.querySelector('.en u').style.width")=='62%' and '214 z 345' in pg.inner_text('.en p') and '4 staníc' in pg.inner_text('.en small'))
    pg.evaluate("MYTN_NAC.stav(.3,'x')");over('postup sa nevracia',pg.inner_text('.en i')=='62 %')
    pg.evaluate("MYTN_NAC.zavri()");pg.wait_for_timeout(450);foto(pg,'koniec');pg.wait_for_timeout(1700);over('na konci zmizne',pg.evaluate("document.getElementById('mytn-enac').hidden"))
    pg.evaluate("MYTN_NAC.otvor('Presúvam sa…')");pg.wait_for_timeout(900);over('pri presune sa ukáže znova od začiatku',not pg.evaluate("document.getElementById('mytn-enac').hidden") and int(pg.inner_text('.en i').split()[0])<15);pg.close()
    for w,h,n,q,k in ((390,844,'telefon','',{'device_scale_factor':2}),(844,390,'telefon-nalezato','',{}),(2560,1080,'siroky','',{}),(1024,768,'tablet','',{}),(1200,700,'bez-pohybu','',{'reduced_motion':'reduce'}),(1200,700,'bez-terenu','?bez',{})): pg=okno(w,h,q,**k);stav(pg,.7,240,345);pg.wait_for_timeout(3000);foto(pg,n);r=pg.evaluate("(()=>{const r=document.querySelector('.en').getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight})()");over(n+': karta je celá na obrazovke',r);pg.close()
    pg=okno(1200,700,'?editor');T=[]
    for i in range(240):
        t=pg.evaluate("[document.querySelector('.en i').textContent,document.querySelector('.en p').textContent,document.getElementById('mytn-enac').hidden]")
        if not T or T[-1]!=t: T.append(t)
        if t[2]: break
        pg.wait_for_timeout(150)
    print(' | '.join(a+' '+c for a,c,_ in T[:40]));over('skutočný editor dobehne',T[-1][2] is True);over('dieliky sú zo skutočnej krajiny',any('dielikov' in t[1] for t in T));over('bez chýb '+str(E[:3]),not E);b.close()
print('ZLE: '+', '.join(ZLE) if ZLE else 'Všetko v poriadku')
