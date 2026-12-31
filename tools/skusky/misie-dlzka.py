"""Dĺžka jazdy a najdlhší hluchý úsek každej misie (simulácia z Map editora, src/priebeh.js). CHROME=… python3 tools/skusky/misie-dlzka.py [id …] > dlzka.json ; vypíše JSON, asi 4 minúty.
Hluchý úsek = minúty medzi dvoma udalosťami príbehu, úlohami alebo zastávkami. Vlaky oproti, prekážky a rozhovory v ňom nie sú."""
import glob,http.server,json,os,subprocess,sys,threading
from playwright.sync_api import sync_playwright
KOR=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));VY=os.environ.get('VYSTUP','/tmp/skusky/');os.makedirs(VY,exist_ok=True);PX=os.environ.get('HTTPS_PROXY')
F=VY+'/priebeh-misie.json';subprocess.run(['php',KOR+'/tools/skusky/priebeh.php',F],check=True,stdout=subprocess.DEVNULL);DATA=json.load(open(F));M=DATA['m'];MA={m['id'] for m in M}
for f in sorted(glob.glob(KOR+'/data/misie-*.json')): # aj obyčajné misie, ktoré v Map editore nie sú
    d=json.load(open(f))
    if isinstance(d,dict):
        DATA['b'].update({k:v for k,v in (d.get('bocne') or {}).items() if k not in DATA['b']})
        for k,v in (d.get('hlavne') or {}).items():
            if k not in MA and v.get('zac') and v.get('ciel'): MA.add(k);M.append(dict(id=k,st=v['zac'],n=v['nazov'],t=v['t'],hraci=1,h={**v,'id':k}))
DATA=json.dumps(DATA).encode();PYT=[]
MIS=[dict(st=m['st'],id=m['id'],n=m['n'],t=m['t'],hraci=m['hraci'],eur=None,pod='',ok=True,druh='pribeh',kde='',hl=1,typ='specialna' if 'h' not in m or not m['id'].startswith('hdrez') else 'zakladna') for m in M]
def cfg(adm,test): return {'version':'t','test':test,'track':'/assets/siet/','trackVer':'','okolia':{},'api':'/x','spravca':adm,'priebeh':'/assets/priebeh.js' if adm else '','sr':'/assets/mapa-sr.json?ver=1','relief':'/assets/relief.webp','mapa':{'stv':{},'url':'/x/'},'nonce':'','loginUrl':'','hraUrl':'/','adminUrl':'','korytnica':{'zap':1,'ma':1},'misieStanic':MIS}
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
CHCE=sys.argv[1:] or [m['id'] for m in M if 'h' in m];V={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page();pg.set_default_timeout(180000);pg.goto(U+'?test#stanica=Vr%C3%BAtky');pg.wait_for_function('window.MYTNED&&MYTNED.ready');pg.evaluate("document.querySelector('[data-a=priebeh]').click()");pg.wait_for_function("window.MYTNED.pm&&MYTNED.pm.E&&MYTNED.pm.E.length");pg.evaluate("()=>{const h=MYTNED.pm.h;h.prejdi=async()=>{}}")
    for id in CHCE:
        try: V[id]=pg.evaluate("""async(id)=>{const q=MYTNED.pm;await q.otvor(id);const V=[],n=document.querySelectorAll('[data-p=var] option').length||1;for(let v=0;v<n;v++){if(v)await q.priprav(v);const o={L:Math.round(q.L),nah:!!(q.T&&q.T.nahradna),druh:q.J?q.J.m.druh:'',nazov:q.J?q.J.m.nazov:'',va:q.J&&v?((q.J.m.n||'')+''):'',E:q.E.map(e=>[e.typ,Math.round(e.d),e.n,e.stop||0,e.nema?1:0]),Z:q.T&&q.T.Z?q.T.Z.map(z=>[(q.T.N||q.h.net).stations[z.st].name,Math.round(z.d)]):[]};
            q.scena=q.mapka=q.info=()=>{};q.rate=20;q.hraj();await new Promise(r=>setTimeout(r,20));let t=0;const P=[];while(!q.hot&&t<2e4){q.krok(0.5);q.pom=0;t++;P.push(Math.round(q.m));}o.P=P;o.hot=!!q.hot;delete q.scena;delete q.mapka;delete q.info;V.push(o);}return V}""",id)
        except Exception as e: V[id]=str(e)[:200]
        print(id,file=sys.stderr,flush=True)
    b.close()
print(json.dumps(V,ensure_ascii=False))
