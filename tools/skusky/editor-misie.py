"""Map editor, vrstva Stanice s misiami: otvorenie cez #stanica=…&misie=1, značka, zoznam misií, filter a vypnutie vrstvy. Misie sú vzorové, bez servera.
python3 tools/skusky/editor-misie.py ; obrázky editor-misie-*.jpg sú vo VYSTUP. Asi 40 sekúnd."""
import http.server,json,os,threading,time
from urllib.parse import quote
from playwright.sync_api import sync_playwright
KOR=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));VY=os.environ.get('VYSTUP','/tmp/skusky/');os.makedirs(VY,exist_ok=True);PX=os.environ.get('HTTPS_PROXY')
m=lambda st,id,n,t,eur,pod,**k:dict(dict(st=st,id=id,n=n,t=t,hraci=1,eur=eur,pod=pod,ok=pod=='',druh='pribeh',kde='Hrať, Jazda online',hl=0),**k)
MIS=[m('Ružomberok','herna','Herňa','',None,'',druh='ina'),m('Žilina osobná stanica','byt','Vzorový byt','',None,'',druh='ina'),m('Žilina osobná stanica','a','Skúšobná <b>misia</b>','Prvá veta misie.',[3000,15000],'Kúp si podiel v tejto stanici.',typ='specialna'),m('Žilina osobná stanica','b','Posun pre dvoch','',None,'',hraci=2),m('Bytčica','c','Vzorová nakládka','Odvez drevo.',[1200,1200],''),m('Neznáma stanica','d','Nemá sa ukázať','',None,'')]
def cfg(mis): return {'version':'t','test':0,'track':'/assets/siet/','trackVer':'','okolia':{},'api':'/x','spravca':False,'mapa':{'stv':{},'url':'/x/'},'nonce':'','loginUrl':'','hraUrl':'/','adminUrl':'','misieStanic':mis}
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=KOR,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        if not s.path.startswith('/e.html'): return super().do_GET()
        b=('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/editor.css><body><div id=mytn-editor></div><script>window.MYTN_CONFIG='+json.dumps(cfg([] if 'bez' in s.path else MIS))+'</script><script src=/assets/editor.js></script>').encode()
        s.send_response(200);s.send_header('Content-Type','text/html');s.end_headers();s.wfile.write(b)
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=srv.serve_forever,daemon=True).start();U='http://127.0.0.1:%d/e.html'%srv.server_address[1]
ZLE=[]
def do(vyraz,ms=20000):
    try: pg.wait_for_function(vyraz,timeout=ms);return True
    except Exception: return False
KL=lambda q: pg.evaluate('(q)=>document.querySelector(q).click()',q)
def over(co,ok): print('ok  ' if ok else 'ZLE ',co,flush=True);ok or ZLE.append(co)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),proxy={'server':PX,'bypass':'127.0.0.1'} if PX else None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_context(viewport={'width':1200,'height':700},ignore_https_errors=True).new_page();E=[];pg.on('pageerror',lambda e:E.append(str(e)))
    pg.goto(U+'#stanica='+quote('Žilina osobná stanica')+'&misie=1');pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=60000);pg.wait_for_selector('.e-mi',timeout=20000)
    over('otvorila sa Žilina',pg.inner_text('.e-ob h2')=='Žilina osobná stanica');t=pg.inner_text('.e-mi');print(t.replace('\n',' | '))
    over('odmena, podmienka a dvaja hráči',all(x in t for x in ('3','až','Kúp si podiel','Špeciálna misia','Základná misia','bez podmienky','dvaja')) and pg.locator('.e-mi li').count()==2);over('herňa a byt medzi misiami nie sú','Vzorový byt' not in t);over('názov nevloží HTML',pg.locator('.e-mi li b b').count()==0)
    pg.wait_for_function("[...document.querySelectorAll('.e-mz button')].some(b=>!b.hidden)",timeout=30000);over('značky len pre známe stanice',pg.locator('.e-mz button').count()==2);pg.screenshot(path=VY+'/editor-misie-stanica.jpg',type='jpeg',quality=85)
    KL('.e-ob [data-st="-1"]');KL('[data-lmi]');pg.wait_for_timeout(1200);over('filter Len s misiami',pg.locator('.e-st li').count()==2 and pg.locator('small.mi').count()==2)
    pg.evaluate("()=>{const M=MYTNED;M.P.d=3500;M.P.pitch=.7;const s=M.net.stations.find(s=>s.name==='Bytčica');M.T.x=s.x;M.T.z=s.z}");pg.wait_for_timeout(2500);pg.screenshot(path=VY+'/editor-misie-mapa.jpg',type='jpeg',quality=85)
    pg.evaluate("()=>[...document.querySelectorAll('.e-mz button')].find(b=>b.textContent.includes('Bytčica')).click()");pg.wait_for_timeout(1500);over('klik na značku otvorí stanicu',pg.inner_text('.e-ob h2')=='Bytčica' and 'Vzorová nakládka' in pg.inner_text('.e-ob'))
    KL('[data-v=misie]');over('vypnutá vrstva nič neukáže',do("document.querySelector('.e-mz').hidden&&!document.querySelector('.e-mi')"))
    pg.goto(U+'?bez');pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=60000);over('bez zoznamu vrstva nie je',pg.locator('[data-v=misie]').count()==0);over('bez chýb '+str(E[:3]),not E);b.close()
print('ZLE: '+', '.join(ZLE) if ZLE else 'Všetko v poriadku')
