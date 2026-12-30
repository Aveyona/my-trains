"""Úzkorozchodné trate v Tatrách na skutočnej mape: python3 tools/skusky/uzke.py šírka,dĺžka[=názov] …
Pre každé miesto uloží do VYSTUP (/tmp/skusky) tri obrázky najbližšej úzkej koľaje: zblízka, z výšky rušňovodiča a zhora. KOREN, CHROME a HTTPS_PROXY ako v mosty.py."""
import sys,os,json,time,base64,threading,http.server
T=os.path.dirname(os.path.abspath(__file__));Z=open(T+'/troleje.py').read();C=Z[Z.index('from playwright'):Z.index('JS="""')]
V=os.environ.get('VYSTUP','/tmp/skusky').rstrip('/')+'/';os.makedirs(V,exist_ok=True);exec(C);CFG['napatie']='/assets/napatie.json';CFG['korytnica']={'zap':1,'ma':1}
FOTO="""async()=>{const M=MYTNED,W=M.world,N=W.net,c=M.cam,o=[],T0=c.position.clone(),cv=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width-a.width)[0];
let b=null;const U=N.around(T0.x,T0.z,300).filter(s=>N.edges[s[0]].rz<1435);for(const s of U){const d=Math.hypot((s[2]+s[4])/2-T0.x,(s[3]+s[5])/2-T0.z);if(!b||d<b.d)b={d,s}}if(!b)return[['nic','']];
const x=(b.s[2]+b.s[4])/2,z=(b.s[3]+b.s[5])/2,y=N.yNear(x,z,5),l=Math.hypot(b.s[4]-b.s[2],b.s[5]-b.s[3]),t=[(b.s[4]-b.s[2])/l,(b.s[5]-b.s[3])/l],P=(f,p,h)=>[x+t[0]*f-t[1]*p,y+h,z+t[1]*f+t[0]*p];
for(const [n,a,e] of [['blizko',P(-5,2.6,1.7),P(2,0,0)],['vpredu',P(0,0.3,2.5),P(40,0,2.2)],['zhora',P(-60,45,55),P(30,0,0)]]){c.position.set(...a);c.up.set(0,1,0);c.lookAt(...e);c.fov=55;c.near=.3;c.updateProjectionMatrix();c.updateMatrix();const Q=c.matrix.clone();c.updateMatrixWorld=function(){this.matrixWorld.copy(Q);this.matrixWorldInverse.copy(Q).invert()};c.updateMatrixWorld();
for(let i=0;i<(window.SNIMKY||14);i++){M.kresli();await new Promise(r=>setTimeout(r,40))}M.kresli();o.push([n,cv.toDataURL('image/jpeg',.85)])}return o}"""
with sync_playwright() as p:
    px=os.environ.get('HTTPS_PROXY');b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),proxy={'server':px,'bypass':'127.0.0.1'} if px else None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for j,q in enumerate(sys.argv[1:]):
        L,_,nm=q.partition('=');L=L.split(',');pg=b.new_context(viewport={'width':900,'height':600},ignore_https_errors=True).new_page();pg.on('requestfailed',lambda r:print('NEJDE',r.url[:120],r.failure));pg.on('pageerror',lambda e:print('CHYBA',str(e)[:400]));pg.on('console',lambda m:print('KONZOLA',m.text[:300]) if m.type=='error' and '404' not in m.text else None)
        pg.goto(f"http://127.0.0.1:{S.server_port}/e.html#{L[0]},{L[1]},120,60,20");pg.add_style_tag(content='.e-top,.e-vr,.e-ob,.e-dole{display:none!important}');pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=70000);kl=0;st=None;t0=time.time()
        for i in range(140):
            m=pg.evaluate(CAKA);kl=kl+1 if m==st and not m[3] else 0;st=m
            if (i>6 and kl>2 and m[0]==0) or time.time()-t0>float(os.environ.get('CAKAJ','110')): break
        pg.evaluate('n=>{window.SNIMKY=n}',int(os.environ.get('SNIMKY','14')))
        for n,d in pg.evaluate(FOTO):
            if d: open(V+f'{nm or j}-{n}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
            else: print(q,n)
        print(q,i,m,flush=True);pg.close()
