"""Zábery stanice z výšky človeka v osiach jej modelu: python3 tools/skusky/stanica-zblizka.py "Vrútky" vrutky:189234281,491152748,0.86152,0.50772 meno=u,v,výška>u,v,výška[@hodina] …
Prvé je názov stanice, druhé súbor z data/stanice, bod p a smer os z modelu; potom kamera > cieľ. PORT zmení port, VYSTUP priečinok (/tmp/skusky). Vypíše aj okraje nástupíšť z mapy v osiach modelu, s výškami ich uloží do perony.json, a skontroluje, či model stanice nezavadzia vlaku."""
import sys, http.server, threading, functools, json, os, time
from playwright.sync_api import sync_playwright
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'); V = os.environ.get('VYSTUP', '/tmp/skusky').rstrip('/') + '/'; os.makedirs(V, exist_ok=True); PO = int(os.environ.get('PORT', 8126))
ST, q = sys.argv[1], sys.argv[2]; SUB, q = q.split(':'); lo, la, c, s = map(float, q.split(','))
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=R, **k)
    def log_message(s, *a): pass
    def do_GET(s):
        if not s.path.startswith('/e.html'): return super().do_GET()
        b = ('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/assets/editor.css><body><div id=mytn-editor></div><script>window.MYTN_CONFIG=' + json.dumps({'version': 't', 'test': 1, 'track': '/assets/siet/', 'trackVer': '', 'okolia': {ST: '/data/stanice/%s.json' % SUB}, 'api': '/x', 'spravca': False, 'mapa': {'stv': {}, 'url': '/x/'}, 'nonce': '', 'loginUrl': '', 'hraUrl': '/', 'adminUrl': ''}) + '</script><script src=/assets/editor.js></script>').encode()
        s.send_response(200); s.send_header('Content-Type', 'text/html'); s.end_headers(); s.wfile.write(b)
S = http.server.ThreadingHTTPServer(('127.0.0.1', PO), H); threading.Thread(target=S.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/opt/pw-browsers/chromium'), args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); pg = b.new_page(viewport={'width': 1280, 'height': 720}, device_scale_factor=int(os.environ.get('HUSTOTA', 1))); pg.on('pageerror', lambda e: print('ERR', str(e)[:400]))
    pg.goto('http://127.0.0.1:%d/e.html#%f,%f,150,0,40' % (PO, la / 1e7, lo / 1e7)); pg.wait_for_function('window.MYTNED&&MYTNED.ready', timeout=90000); pg.add_style_tag(content='body>*:not(#mytn-editor),.e-top,.e-vr,.e-ob,.e-dole{display:none!important}')
    for i in range(40):
        m = pg.evaluate('()=>{const M=MYTNED,t=performance.now();while(performance.now()-t<900)M.krok(0.05);return M.land.miss}'); time.sleep(.1)
        if i > 6 and m == 0: break
    for a in sys.argv[3:]:
        n, k = a.split('=', 1); k, _, h = k.partition('@'); A, B = [[float(x) for x in w.split(',')] for w in k.split('>')]
        pg.evaluate("(h)=>{const e=document.querySelector('[data-s=cas]');e.value=h;e.dispatchEvent(new Event('change',{bubbles:true}))}", h or '12'); pg.evaluate('()=>{for(let i=0;i<10;i++)MYTNED.krok(0.05)}')
        print(n, pg.evaluate("""([A,B,lo,la,c,s])=>{const M=MYTNED,N=M.land.net,y0=N.yNear(N.X(lo)-10*-s,N.Z(la)-10*c,30)||0,w=([u,v,y])=>[N.X(lo)+u*c-v*s,y0+y,N.Z(la)+u*s+v*c],C=M.cam,O=Object.getPrototypeOf(C).lookAt;C.fov=62;C.lookAt=()=>{C.near=.1;C.position.set(...w(A));C.updateProjectionMatrix();O.call(C,...w(B));};M.krok(.02);M.kresli();return [C.position.x|0,C.position.y,C.position.z|0]}""", [A, B, lo, la, c, s])); pg.screenshot(path=V + n + '.png', timeout=90000)
    d = pg.evaluate("""([lo,la,c,s])=>{const W=MYTNED.world,N=MYTNED.land.net,X=N.X(lo),Z=N.Z(la),o=(x,z)=>[+((x-X)*c+(z-Z)*s).toFixed(2),+(-(x-X)*s+(z-Z)*c).toFixed(2)],y=N.yNear(X+10*s,Z-10*c,30);
      const V=X.constructor===Number&&new (MYTNED.cam.position.constructor)(),zle=[];let n=0,min=9;for(const G of W.loaded.values()){G.updateWorldMatrix(true,true);G.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||m.parent===G||m.parent.userData.lampy||!m.geometry.attributes.position)return;const P=m.geometry.attributes.position;if(Math.hypot(m.parent.position.x+G.position.x-X,m.parent.position.z+G.position.z-Z)>1)return;const T=[0,1,2].map(()=>V.clone()),I=m.geometry.index;for(let i=0;i+2<(I?I.count:P.count);i+=3){for(let k=0;k<3;k++)T[k].fromBufferAttribute(P,I?I.getX(i+k):i+k).applyMatrix4(m.matrixWorld);const l=Math.max(T[0].distanceTo(T[1]),T[1].distanceTo(T[2]),T[2].distanceTo(T[0])),q=Math.min(12,Math.ceil(l/1.2));for(let a=0;a<=q;a++)for(let b=0;a+b<=q;b++){const u=q?a/q:0,w=q?b/q:0,x=T[0].x*(1-u-w)+T[1].x*u+T[2].x*w,yy=T[0].y*(1-u-w)+T[1].y*u+T[2].y*w,z=T[0].z*(1-u-w)+T[1].z*u+T[2].z*w,d=N.near(x,z,2.6);if(d>2.5)continue;const r=N.yNear(x,z,2.6);if(r===null||yy<r+.6||yy>r+6.2)continue;n++;min=Math.min(min,d);if(d<1.8&&zle.length<20)zle.push([...o(x,z),+(yy-r).toFixed(2),+d.toFixed(2)])}}})}
      return {y,profil:{bodov:n,najblizsie:+min.toFixed(2),zle},pl:W.platforms.map(p=>({n:p.n,r:p.rows.map(q=>[...o(q[0],q[1]),...o(q[2],q[3]),+(q[4]||0).toFixed(2)])})).filter(p=>p.r.length&&Math.hypot(p.r[0][0],p.r[0][1])<500)}}""", [lo, la, c, s])
    print('model pri koľajach (0,6 až 6,2 m nad koľajnicou, menej než 1,8 m od osi je zle)', d['profil']); json.dump(d, open(V + 'perony.json', 'w'))
    print('nástupištia', pg.evaluate("""([lo,la,c,s])=>{const W=MYTNED.world,N=MYTNED.land.net,X=N.X(lo),Z=N.Z(la),o=(x,z)=>[((x-X)*c+(z-Z)*s).toFixed(1),(-(x-X)*s+(z-Z)*c).toFixed(1)].join(' ');const L=N.platforms||N.plats||W.platforms||[];return L.length?L.filter(p=>p.rows&&Math.hypot(p.rows[0][0]-X,p.rows[0][1]-Z)<500).map(p=>p.rows.filter((_,i)=>i%Math.ceil(p.rows.length/6)===0).map(q=>o(q[0],q[1])+' / '+o(q[2],q[3]))):Object.keys(N).join()}""", [lo, la, c, s]))
