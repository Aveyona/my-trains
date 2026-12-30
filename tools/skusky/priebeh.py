"""Map editor, priebeh a simulácia misií (src/priebeh.js): každá špeciálna misia má trasu a kroky v poradí, simulácia príde do konca, obyčajný návštevník nič nevidí.
CHROME=… VYSTUP=/tmp/pr/ python3 tools/skusky/priebeh.py [id misie …] ; bez id prejde všetky. OBR=1 = len obrázky zadaných misií v krajine. Údaje pripraví tools/skusky/priebeh.php. Všetky asi 4 minúty."""
import http.server,json,os,subprocess,sys,threading
from playwright.sync_api import sync_playwright
KOR=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));VY=os.environ.get('VYSTUP','/tmp/skusky/');os.makedirs(VY,exist_ok=True);PX=os.environ.get('HTTPS_PROXY')
F=VY+'/priebeh-misie.json';subprocess.run(['php',KOR+'/tools/skusky/priebeh.php',F],check=True,stdout=subprocess.DEVNULL);DATA=open(F,'rb').read();M=json.loads(DATA)['m'];PYT=[]
MIS=[dict(st=m['st'],id=m['id'],n=m['n'],t=m['t'],hraci=m['hraci'],eur=None,pod='',ok=True,druh='pribeh',kde='',hl=1,typ='specialna' if 'h' not in m or not m['id'].startswith('hdrez') else 'zakladna') for m in M]
def cfg(adm,test): return {'version':'t','test':test,'track':'/assets/siet/','trackVer':'','okolia':{},'api':'/x','spravca':adm,'priebeh':'/assets/priebeh.js' if adm else '','sr':json.load(open(KOR+'/assets/mapa-sr.json')) if adm else None,'relief':'/assets/relief.webp','mapa':{'stv':{},'url':'/x/'},'nonce':'','loginUrl':'','hraUrl':'/','adminUrl':'','misieStanic':MIS}
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=KOR,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        p=s.path.split('?')[0];b=None;PYT.append(p)
        if p=='/e.html': b=('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/editor.css><body><div id=mytn-editor></div><script>window.MYTN_CONFIG='+json.dumps(cfg('host' not in s.path,1 if 'test' in s.path else 0))+'</script><script src=/assets/editor.js></script>').encode();t='text/html'
        elif p=='/x/misie': b=DATA;t='application/json'
        elif p.startswith('/x'): b=b'{"stv":{}}';t='application/json'
        if b is None: return super().do_GET()
        s.send_response(200);s.send_header('Content-Type',t);s.end_headers();s.wfile.write(b)
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=srv.serve_forever,daemon=True).start();U='http://127.0.0.1:%d/e.html'%srv.server_address[1]
ZLE=[]
def over(co,ok): print('ok  ' if ok else 'ZLE ',co,flush=True);ok or ZLE.append(co)
CHCE=sys.argv[1:] or [m['id'] for m in M]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),proxy={'server':PX,'bypass':'127.0.0.1'} if PX else None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def okno(q):
        pg=b.new_context(viewport={'width':1280,'height':760},ignore_https_errors=True).new_page();pg.E=[];pg.on('pageerror',lambda e:pg.E.append(str(e)[:300]+(e.stack or '')[:500]));pg.set_default_timeout(120000);pg.goto(U+q);pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=120000);return pg
    if not os.environ.get('OBR'):
        pg=okno('?test#stanica=Vr%C3%BAtky');pg.evaluate("document.querySelector('[data-a=priebeh]').click()");
        try: pg.wait_for_function("window.MYTNED.pm&&MYTNED.pm.E&&MYTNED.pm.E.length",timeout=30000)
        except Exception: print('panel:',pg.evaluate("(document.querySelector('.e-pm')||{}).innerText"),pg.evaluate("document.querySelector('.e-toast').textContent"),pg.E);sys.exit(1)
        for m in [m for m in M if m['id'] in CHCE and m['id'].startswith('pd:')]: # posun: rušeň v krajine naozaj prejde všetky kroky
            r=pg.evaluate("""async(id)=>{const q=MYTNED.pm;await q.otvor(id);if(!q.ps)return{zle:'bez vlaku'};const P=q.ps,K=q.D.K.length,o=[];let t=0;while(P.i<K&&!P.zle&&t<40000){const i=P.i;P.krok(0.1);t++;if(P.i>i)o.push([Math.round(t/600),P.voz.length,P.G.map(g=>g.voz.length).join('+')]);}return{i:P.i,K,zle:P.zle,o,m:Math.round(P.di),kde:P.krk&&P.krk.d}}""",m['id'])
            over(f"{m['id']} {m['n']}: posun prešiel {r.get('i')} z {r.get('K')} krokov, {r.get('m')} m",r.get('i')==r.get('K') and not r.get('zle'));r.get('i')==r.get('K') or print('    ',r)
        pg.evaluate("()=>{const h=MYTNED.pm.h;h.prejdi=async()=>{}}")
        for m in [m for m in M if m['id'] in CHCE]:
            r=pg.evaluate("""async(id)=>{const q=MYTNED.pm;await q.otvor(id);const V=[];const n=document.querySelectorAll('[data-p=var] option').length||1;for(let v=0;v<n;v++){if(v)await q.priprav(v);const o={L:Math.round(q.L),E:q.E.map(e=>[e.typ,Math.round(e.d),e.n,e.kde||'',e.nema?1:0]),st:document.querySelector('.pm-s').textContent,nah:!!(q.T&&q.T.nahradna),vlak:q.J?q.J.rus+'+'+q.J.voz.length:''};
                if(q.E.length&&q.typ!=='posun'){q.scena=q.mapka=q.info=()=>{};q.rate=20;q.hraj();await new Promise(r=>setTimeout(r,20));let t=0;const vid=[];while(!q.hot&&t<4e6){const a=q.akt;q.krok(0.5);q.pom=0;t++;if(q.akt!==a)vid.push(q.akt);}o.hot=q.hot;o.vid=vid.length;o.cas=Math.round(t*10/60);delete q.scena;delete q.mapka;delete q.info;}V.push(o);}return V}""",m['id'])
            for i,o in enumerate(r):
                k=[e for e in o['E'] if e[4]];d=[e[1] for e in o['E']];dobre=len(o['E'])>1 and not o['nah'] and not k and d==sorted(d) and o.get('hot',True) is not False and o['st']==''
                over(f"{m['id']} {m['n']} ({i}): {o['L']} m, krokov {len(o['E'])}, {o['vlak']}, simulácia {o.get('cas','-')} min",dobre)
                if not dobre or len(CHCE)<4: print('    ',str(o)[:900])
        over('bez chýb '+str(pg.E[:3]),not pg.E);pg.close();PYT.clear();pg=okno('?host&test#stanica=Vr%C3%BAtky')
        over('návštevník nemá tlačidlo ani súbor',pg.locator('[data-a=priebeh],[data-pb]').count()==0 and not [x for x in PYT if 'priebeh' in x or 'misie' in x]);pg.close()
    else:
        for id in CHCE:
            pg=okno('');pg.evaluate("document.querySelector('[data-a=priebeh]').click()");pg.wait_for_function("window.MYTNED.pm&&MYTNED.pm.data");pg.evaluate("async(id)=>{await MYTNED.pm.otvor(id)}",id);pg.wait_for_function("MYTNED.ready&&(document.querySelector('#mytn-enac')?.hidden??true)",timeout=240000);pg.evaluate("()=>{const q=MYTNED.pm;q.rate=20;q.hraj();for(let i=0;i<+'%s';i++)q.krok(.05)}"%os.environ.get('KROKOV','600'));pg.wait_for_timeout(int(os.environ.get('CAKAJ','15'))*1000);pg.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>{window.requestAnimationFrame=()=>0;r()}))");print(id,pg.inner_text('.pm-i'),pg.E[:3]);pg.screenshot(path=VY+f"/priebeh-{id.replace(':','-')}.jpg",type='jpeg',quality=85,timeout=120000);pg.close()
    b.close()
print('ZLE: '+', '.join(ZLE) if ZLE else 'Všetko v poriadku');sys.exit(1 if ZLE else 0)
