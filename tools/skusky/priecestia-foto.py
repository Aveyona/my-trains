"""Obrázky priecestí na skutočnej mape: python3 tools/skusky/priecestia-foto.py šírka,dĺžka[=názov] …
Pri každom mieste odfotí najbližšie priecestie z cesty (z oboch strán), pozdĺž koľaje a zhora do VYSTUP (/tmp/skusky). KOREN, CHROME, CAKAJ a HTTPS_PROXY ako v uzke.py."""
import sys,os,json,time,base64
T=os.path.dirname(os.path.abspath(__file__));Z=open(T+'/troleje.py').read();C=Z[Z.index('from playwright'):Z.index('JS="""')]
V=os.environ.get('VYSTUP','/tmp/skusky').rstrip('/')+'/';os.makedirs(V,exist_ok=True);import threading,http.server;exec(C);CFG['napatie']='/assets/napatie.json';CFG['korytnica']={'zap':1,'ma':1}
FOTO="""async()=>{const M=MYTNED,W=M.world,c=M.cam,o=[],T0=c.position.clone(),cv=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width-a.width)[0];
let g=null,D=60;for(const q of W.crossings){const d=Math.hypot(q.x-T0.x,q.z-T0.z);if(d<D){D=d;g=q}}if(!g)return[['nic','']];
const {x,z,y,u}=g,t=W.net.at(g.e,g.s,{}),v=(X,Z)=>{const h=M.land.y(X,Z,null);return h===null?y:Math.max(h,y-6)},P=(a,b,h)=>{const X=x+u[0]*a-u[1]*b,Z=z+u[1]*a+u[0]*b;return[X,v(X,Z)+h,Z]};
for(const [n,a,e] of [['cesta1',P(-17,2,2.2),[x,y+.4,z]],['cesta2',P(17,-2,2.2),[x,y+.4,z]],['trat',[x-t.tx*18,y+3,z-t.tz*18],[x,y+.4,z]],['zhora',[x-u[0]*3,y+32,z-u[1]*3],[x,y,z]]]){c.position.set(...a);c.up.set(0,1,0);c.lookAt(...e);c.fov=60;c.near=.3;c.updateProjectionMatrix();c.updateMatrix();const Q=c.matrix.clone();c.updateMatrixWorld=function(){this.matrixWorld.copy(Q);this.matrixWorldInverse.copy(Q).invert()};c.updateMatrixWorld();
for(let i=0;i<(window.SNIMKY||6);i++){M.kresli();await new Promise(r=>setTimeout(r,40))}M.kresli();o.push([n,cv.toDataURL('image/jpeg',.85)])}return o}"""
with sync_playwright() as p:
    px=os.environ.get('HTTPS_PROXY');b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),proxy={'server':px,'bypass':'127.0.0.1'} if px else None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for j,q in enumerate(sys.argv[1:]):
        L,_,nm=q.partition('=');L=L.split(',');pg=b.new_context(viewport={'width':600,'height':400},ignore_https_errors=True).new_page();pg.on('pageerror',lambda e:print('CHYBA',str(e)[:400]))
        pg.goto(f"http://127.0.0.1:{S.server_port}/e.html#{L[0]},{L[1]},60,60,20");pg.add_style_tag(content='.e-top,.e-vr,.e-ob,.e-dole{display:none!important}');pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=70000);kl=0;st=None;t0=time.time()
        for i in range(140):
            m=pg.evaluate(CAKA);kl=kl+1 if m==st and not m[3] else 0;st=m
            if (i>6 and kl>2 and m[0]==0) or time.time()-t0>float(os.environ.get('CAKAJ','60')): break
        for n,d in pg.evaluate(FOTO):
            if d: open(V+f'{nm or j}-{n}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
            else: print(q,n)
        print(q,i,round(time.time()-t0),m,flush=True);pg.context.close()
