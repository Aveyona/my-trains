"""Nestratili sa troleje? Dĺžka drôtov, stožiare a brány v každom štvorci okolo zadaných miest: python3 tools/skusky/troleje.py výstup.json šírka,dĺžka …
Dva výstupy (pred zmenou a po nej) porovná: troleje.py pred.json po.json. Kód 1 = niekde drôty chýbajú alebo sú o viac než 3 % kratšie.
KOREN, CHROME a HTTPS_PROXY ako v mosty.py."""
import sys,os,json,time,threading,http.server
if len(sys.argv)==3 and sys.argv[2].endswith('.json'):
    A,B=[json.load(open(f)) for f in sys.argv[1:]];zle=0;zm=0
    for k in sorted(set(A)|set(B)):
        a,b=A.get(k),B.get(k)
        if a is None or b is None: print(k,'štvorec je len v jednom výstupe',a,b);zle+=a is not None and a['m']>0;continue
        if b['m']<a['m']*0.97-1: zle+=1;print(k,'CHÝBAJÚ DRÔTY',a,b)
        elif a!=b: zm+=1
    s=lambda V,x:sum(v[x] for v in V.values())
    print('štvorcov',len(A),len(B),'iných',zm,'| drôty m',round(s(A,'m')),round(s(B,'m')),'| stožiare a stĺpy',s(A,'st'),s(B,'st'),'| z toho v domoch',s(A,'dom'),s(B,'dom'),'| brány',s(A,'br'),s(B,'br'));sys.exit(1 if zle else 0)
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
CAKA="()=>{const M=MYTNED,t=performance.now();while(performance.now()-t<700)M.krok(0.05);const W=M.world;let n=0;for(const g of W.loaded.values())if(g.userData.znova||g.userData.bezMapy)n++;return [M.land.miss,n,W.loaded.size,W.robS?1:0]}"
JS="""()=>{const W=MYTNED.world,o={};for(const [k,g] of W.loaded){let m=0;const w=g.userData.wire;if(w){const p=w.geometry.attributes.position;for(let i=0;i+1<p.count;i+=2)m+=Math.hypot(p.getX(i+1)-p.getX(i),p.getY(i+1)-p.getY(i),p.getZ(i+1)-p.getZ(i))}
const s=W.stlpy.filter(q=>q.klic===g.userData.klic);o[k]={m:Math.round(m),st:s.length,dom:s.filter(q=>W.domMapa(q.x,q.z,.1)===true).length,br:W.brany.filter(q=>q.klic===g.userData.klic).length}}return o}"""
with sync_playwright() as p:
    px=os.environ.get('HTTPS_PROXY');b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),proxy={'server':px,'bypass':'127.0.0.1'} if px else None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);V={}
    for q in sys.argv[2:]:
        pg=b.new_page(viewport={'width':500,'height':300});pg.on('pageerror',lambda e:print('CHYBA',str(e)[:300]))
        pg.goto(f'http://127.0.0.1:{S.server_port}/e.html#{q},300,70,20');pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=90000);kl=0;st=None
        for i in range(70):
            m=pg.evaluate(CAKA);time.sleep(.1);kl=kl+1 if m==st and m[0]==0 and not m[3] else 0;st=m
            if i>12 and kl>5: break
        d=pg.evaluate(JS);print(q,'krokov',i,'stav',m,'štvorcov',len(d),'drôty m',sum(v['m'] for v in d.values()),flush=True);V.update({q+' '+k:v for k,v in d.items()});pg.close()
    json.dump(V,open(sys.argv[1],'w'))
