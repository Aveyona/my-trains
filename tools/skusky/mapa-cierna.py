"""Čierne stromy a koľajnice v Mape krajiny: odfotí okolie stanice a zmeria farbu spoločného obrázka stromov.
python3 tools/skusky/mapa-cierna.py ["Čierny Balog"] ; potrebuje zostavené assets/editor.js, obrázok mapa-cierna.jpg je vo VYSTUP. Asi minúta."""
import http.server,json,os,sys,threading,time
from urllib.parse import quote
from playwright.sync_api import sync_playwright
KOR=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));VY=os.environ.get('VYSTUP','/tmp/skusky/');os.makedirs(VY,exist_ok=True);ST=sys.argv[1] if len(sys.argv)>1 else 'Čierny Balog'
CF={'version':'t','test':0,'track':'/assets/siet/','trackVer':'','okolia':{},'api':'/x','spravca':False,'mapa':{'stv':{},'url':'/x/'},'nonce':'','loginUrl':'','hraUrl':'/','adminUrl':'','misieStanic':[]}
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=KOR,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        if not s.path.startswith('/e.html'): return super().do_GET()
        b=('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/editor.css><body><div id=mytn-editor></div><script>window.MYTN_CONFIG='+json.dumps(CF)+'</script><script src=/assets/editor.js></script>').encode()
        s.send_response(200);s.send_header('Content-Type','text/html');s.end_headers();s.wfile.write(b)
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':800,'height':500});E=[];pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.on('console',lambda m:E.append(m.text[:400]) if m.type in('error','warning') and 'ERR_' not in m.text else None);pg.set_default_timeout(110000)
    pg.goto('http://127.0.0.1:%d/e.html#stanica=%s'%(srv.server_address[1],quote(ST)));pg.wait_for_function('window.MYTNED&&MYTNED.ready')
    pg.evaluate("()=>{const M=MYTNED;M.P.d=300;M.P.pitch=.75;const s=document.createElement('style');s.textContent='#mytn-editor>*:not(canvas){display:none!important}';document.head.append(s)}");time.sleep(float(os.environ.get('CAKAJ','25')));pg.screenshot(path=VY+'/mapa-cierna.jpg',type='jpeg',quality=88,timeout=100000)
    r=pg.evaluate("""()=>{const t=MYTNED.trees.impM.map,R=MYTNED.sky.renderer,g=R.getContext(),w=t.image.width,B=new Float32Array(32*w),f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,R.properties.get(t).__webglTexture,0);g.readPixels(0,200,w,8,g.RGBA,g.FLOAT,B);g.deleteFramebuffer(f);R.resetState();let a=0,c=0;for(let i=0;i<B.length;i+=4)if(B[i+3]>.3){a++;c+=B[i+1]}return [a,c/a]}""")
    print('ZLE' if not r[0] or r[1]<.02 else 'ok','bodov stromov %d, priemerná zelená %.3f'%tuple(r),[e for e in E if 'GPU stall' not in e and '404' not in e][:4]);b.close()
