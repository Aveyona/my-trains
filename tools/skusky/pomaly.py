"""Jazda na pomalom počítači: hra kreslí bez grafickej karty a so spomaleným procesorom, každých 5 s vypíše FPS, čas v hre a prácu kroku.
Ukáže, či hra pri 2 až 5 FPS stíha a či si sama zníži kvalitu (src/setric.js). python3 tools/skusky/pomaly.py [koľkokrát spomaliť] [sekúnd] [priečinok hry] [port]"""
import sys, http.server, threading, functools, time, json, os
from playwright.sync_api import sync_playwright
SP=float((sys.argv+['1'])[1]) if len(sys.argv)>1 else 1; DL=int(sys.argv[2]) if len(sys.argv)>2 else 60
R=sys.argv[3] if len(sys.argv)>3 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'); PORT=int(sys.argv[4]) if len(sys.argv)>4 else 8131
CFG={'version':'t','track':'/assets/siet/','trackVer':'','okolia':{},'api':'/x','spravca':False,'mapa':{'stv':{},'url':'/x/'},'nonce':'','loginUrl':'','hraUrl':'/','adminUrl':''}
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=R,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        if s.path.startswith('/e.html'):
            b=('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/trains.css><body><div id=mytn-app></div><script>window.MYTN_CONFIG='+json.dumps(CFG)+'</script><script src=/assets/trains.js></script>').encode()
            s.send_response(200); s.send_header('Content-Type','text/html'); s.end_headers(); s.wfile.write(b)
        else: super().do_GET()
S=http.server.ThreadingHTTPServer(('127.0.0.1',PORT),H); threading.Thread(target=S.serve_forever,daemon=True).start()
with sync_playwright() as p:
    c=os.environ.get('CHROME'); b=p.chromium.launch(**({'executable_path':c} if c else {}),args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':800,'height':450}); E=[]; pg.add_init_script("localStorage.setItem('mytn_detaily',JSON.stringify('%s'))"%os.environ.get('KVALITA','mid'))
    pg.on('pageerror',lambda e:E.append(str(e)[:300])); pg.goto(f'http://127.0.0.1:{PORT}/e.html'); pg.wait_for_function('window.MYTN&&MYTN.S.ready',timeout=120000)
    z=time.time(); pg.evaluate("()=>{window.Z={n:0};let k=()=>{Z.n++;requestAnimationFrame(k)};requestAnimationFrame(k);const u=document.querySelector('.mt-toast');new MutationObserver(()=>{if(/FPS/.test(u.textContent))Z.h=u.textContent}).observe(u,{childList:true,subtree:true})}")
    pg.wait_for_function("!document.querySelector('.mt-nac')||document.querySelector('.mt-nac').hidden||!document.querySelector('.mt-nac').offsetParent",timeout=120000); pg.evaluate("()=>document.querySelector('[data-m=go]').click()"); pg.wait_for_function('MYTN.S.run',timeout=60000); print('v jazde po',round(time.time()-z),'s',flush=True)
    pg.context.new_cdp_session(pg).send('Emulation.setCPUThrottlingRate',{'rate':SP}); t0=time.time(); a=pg.evaluate("()=>[performance.now(),Z.n,MYTN.S.t]")
    while time.time()-t0<DL:
        time.sleep(5); q=pg.evaluate("()=>[performance.now(),Z.n,MYTN.S.t,Z.h||'',document.querySelector('[data-m=qT]').textContent]"); d=(q[0]-a[0])/1000
        print(f"{time.time()-t0:5.0f} s  {(q[1]-a[1])/d:5.1f} FPS  hra ide {(q[2]-a[2])/d*100:4.0f} % skutočného času  {q[4]}  {q[3]}",flush=True); a=q
    print(E[:4])
