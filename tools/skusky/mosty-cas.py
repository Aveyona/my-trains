"""Najdlhší nedeliteľný krok pri príprave cestných mostov: python3 tools/skusky/mosty-cas.py výstup.json šírka,dĺžka …
Po načítaní mapy zahodí hotové mosty, pripraví ich znova po krokoch ako hra a vypíše počet príprav, súčet a najdlhšie kroky v ms. Do súboru zapíše vzdialenosti po cestách pre zárezy a násypy.
Dva súbory (pred zmenou a po nej) porovná: mosty-cas.py pred.json po.json. KOREN, CHROME a HTTPS_PROXY ako v mosty.py."""
import sys,os,json,time,threading,http.server
if len(sys.argv)==3 and sys.argv[2].endswith('.json'):
    A,B=[json.load(open(f)) for f in sys.argv[1:]];n=0;m=0;c=0
    for k in sorted(set(A)|set(B)):
        a,b=A.get(k),B.get(k);z=a is None or b is None or len(a)!=len(b)
        if not z: d=max((abs(x-y) for x,y in zip(a,b)),default=0);m=max(m,d);c+=len(a);z=d>1e-6
        if z: n+=1;print(k,'iné',None if a is None else len(a),None if b is None else len(b))
    print('mostov',len(A),len(B),'hodnôt',c,'iných mostov',n,'najväčší rozdiel',m);sys.exit()
from playwright.sync_api import sync_playwright
R=os.path.abspath(os.environ.get('KOREN') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))
CFG={'version':'t','test':1,'track':'/assets/siet/','trackVer':'','okolia':{},'api':'/x','spravca':False,'mapa':{'stv':{},'url':'/x/'},'nonce':'','loginUrl':'','hraUrl':'/','adminUrl':''}
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=R,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        if not s.path.startswith('/e.html'): return super().do_GET()
        b=('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/editor.css><body><div id=mytn-editor></div><script>window.MYTN_CONFIG='+json.dumps(CFG)+'</script><script src=/assets/editor.js></script>').encode()
        s.send_response(200);s.send_header('Content-Type','text/html');s.end_headers();s.wfile.write(b)
S=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=S.serve_forever,daemon=True).start()
JS="""()=>{const L=MYTNED.land,t=L.t,m=L.mosty,K=[...m.c.keys()],o={},kr=[];m.reset();let pocet=0,spolu=0;for(const k of K){const ts=k.split(',').filter(Boolean).map(q=>t.vec(14,...q.split('/').map(Number)));if(ts.some(q=>q.ok!==1))continue;pocet++;const it=m.zPo(ts);for(;;){const a=performance.now(),q=it.next(),d=performance.now()-a;kr.push(d);spolu+=d;if(q.done){for(const M of q.value){const p=M.B[M.B.length>>1],v=[];for(const x of M.pod||[])for(const s of x.siet||[])v.push(...s.D);for(const s of M.ved||[])v.push(...s.D);o[k.length+' '+M.c+' '+(t.lat0-p[1]/t.ky).toFixed(5)+','+(t.lon0+p[0]/t.kx).toFixed(5)+' '+M.L.toFixed(1)+' '+pocet]=v}break}}}kr.sort((a,b)=>b-a);return {o,pocet,spolu,kr:kr.slice(0,5)}}"""
with sync_playwright() as p:
    px=os.environ.get('HTTPS_PROXY');b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),proxy={'server':px,'bypass':'127.0.0.1'} if px else None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);V={}
    for q in sys.argv[2:]:
        pg=b.new_page(viewport={'width':500,'height':300});pg.on('pageerror',lambda e:print('CHYBA',str(e)[:300]))
        pg.goto(f'http://127.0.0.1:{S.server_port}/e.html#{q},300,70,20');pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=90000)
        kl=0
        for i in range(90):
            m=pg.evaluate('()=>{const M=MYTNED,t=performance.now();while(performance.now()-t<700)M.krok(0.05);return M.land.miss}');time.sleep(.2)
            kl=kl+1 if m==0 else 0
            if i>12 and kl>9: break
        d=pg.evaluate(JS);print(q,'príprav',d['pocet'],'spolu %.0f ms'%d['spolu'],'najdlhšie kroky',[round(x,1) for x in d['kr']],'mostov',len(d['o']));V.update({q+' '+k:v for k,v in d['o'].items()});pg.close()
    json.dump(V,open(sys.argv[1],'w'))
