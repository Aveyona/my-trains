"""Map editor a Korytnička: koľaje, stanice s menami, hľadanie, kúpele, misie a uložená úprava inde; návštevník bez kúpeľov vidí len koľaje, po vypnutí nič.
CHROME=… python3 tools/skusky/editor-korytnica.py ; asi 2 minúty. Práva na serveri stráži korytnica.php."""
import http.server,json,os,threading,time
from urllib.parse import quote
from playwright.sync_api import sync_playwright
KOR=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));PX=os.environ.get('HTTPS_PROXY')
MIS=[dict(st='Korytnica kúpele',id='hkor1',n='Prvý vlak do kúpeľov',t='Veta.',hraci=1,eur=[4000,20000],pod='Otvorí sa kúpou kúpeľov.',ok=False,druh='pribeh',kde='Hrať online',hl=1,typ='specialna')]
UPR={'k':'skuska1','t':'obj','d':'objekt','p':[191500000,490837000],'q':0,'a':0,'c':1}
def cfg(q):
    adm='host' not in q; return {'version':'t','test':1,'track':'/assets/siet/','trackVer':'','okolia':{},'api':'/x','spravca':adm,'mapa':{'stv':{},'url':'/x/'},'nonce':'','loginUrl':'','hraUrl':'/','adminUrl':'','misieStanic':MIS,**({} if 'stare' in q else {'korytnica':{'zap':0 if 'vyp' in q else 1,'ma':1 if adm and 'vyp' not in q else 0}})}
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=KOR,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        if s.path.startswith('/x'): b=b'{"stv":{}}';t='application/json'
        elif s.path.startswith('/e.html'): b=('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/editor.css><body><div id=mytn-editor></div><script>window.MYTN_CONFIG='+json.dumps(cfg(s.path))+'</script><script src=/assets/editor.js></script>').encode();t='text/html'
        else: return super().do_GET()
        s.send_response(200);s.send_header('Content-Type',t);s.end_headers();s.wfile.write(b)
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=srv.serve_forever,daemon=True).start();U='http://127.0.0.1:%d/e.html'%srv.server_address[1]
ZLE=[]
def over(co,ok): print('ok  ' if ok else 'ZLE ',co,flush=True);ok or ZLE.append(co)
STAV="""()=>{const M=MYTNED,n=M.net,T=M.T,X=n.X(192657390),Z=n.Z(488910350);return {hran:n.around(X,Z,400).length,st:n.stations.filter(s=>/Korytn|Patočiny|Podsuchá/.test(s.name)).map(s=>s.name),bez:n.stations.filter(s=>!s.name).length,kup:M.world.predl?[...M.world.predl].filter(m=>/Korytnic/.test(m.nazov||'')).length:-1,poc:n.stations.length}}"""
def hladaj(pg,t): return pg.evaluate("(t)=>{const i=document.querySelector('.e-hl input');i.value=t;i.dispatchEvent(new Event('input',{bubbles:true}));return [...document.querySelectorAll('.e-na button')].map(b=>b.textContent)}",t)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),proxy={'server':PX,'bypass':'127.0.0.1'} if PX else None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for q,meno in (('','správca'),('?host','návštevník bez kúpeľov'),('?vyp','vypnutá Korytnička'),('?stare','bez údaja zo servera')):
        pg=b.new_context(viewport={'width':1200,'height':700},ignore_https_errors=True).new_page();E=[];pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.goto(U+q+'#49.0790,19.3050,320,0.5,0.6');pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=90000);pg.evaluate('()=>MYTNED.prejdi(19.26574,48.89104,320)');pg.wait_for_timeout(6000)  # bez koľají Korytničky sa mapa priamo pri kúpeľoch neotvorí, preto z Ružomberka
        r=pg.evaluate(STAV);h=hladaj(pg,'korytn');z=pg.evaluate("()=>[...document.querySelectorAll('.e-st li span')].map(s=>s.textContent)");print(meno,r,h);zap=q in ('','?host')
        over(meno+': koľaje',(r['hran']>0)==zap);over(meno+': kúpele',(r['kup']>0)==zap);over(meno+': počet staníc Korytničky s menom',len(r['st'])==(5 if q=='' else 0));over(meno+': nájde stanicu',any('Korytnica kúpele' in x for x in h)==(q==''));over(meno+': v zozname nie je stanica bez mena','' not in z);over(meno+': bez chýb '+str(E[:2]),not E)
        if q=='':
            K="document.querySelector('.e-na [data-s]').click()";hladaj(pg,'Korytnica kúpele');pg.evaluate(K);pg.wait_for_function("document.querySelector('.e-ob h2')?.textContent==='Korytnica kúpele'",timeout=30000)
            pg.evaluate("()=>{const c=document.querySelector('[data-v=misie]');if(c&&!MYTNED.V.misie.on)c.click()}");pg.wait_for_timeout(1500);over('misie stanice Korytnica kúpele','Prvý vlak do kúpeľov' in pg.inner_text('.e-ob'))
        pg.close()
    # uložená úprava na inom mieste ostane na svojich súradniciach a pri tej istej stanici, či je Korytnička zapnutá alebo nie
    O=[]
    for q in ('','?stare'):
        pg=b.new_context(viewport={'width':1200,'height':700},ignore_https_errors=True).new_page();pg.goto(U+q+'#48.7363,19.1460,300,0.5,0.6');pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=90000)
        O.append(pg.evaluate("(u)=>{const M=MYTNED,n=M.net;const x=n.X(u.p[0]),z=n.Z(u.p[1]);const d=(s)=>Math.hypot(s.lon-u.p[0],s.lat-u.p[1]);const k=n.stations.map((s,i)=>[d(s),i,s.name]).sort((a,b)=>a[0]-b[0])[0];return [Math.round(x),Math.round(z),k[1],k[2],n.stations.slice(0,943).map(s=>s.name).join().length]}",UPR));pg.close()
    print(O);over('úpravy inde ostali na mieste a poradie staníc sa nezmenilo',O[0]==O[1]);b.close()
print('ZLE: '+', '.join(ZLE) if ZLE else 'Všetko v poriadku')
