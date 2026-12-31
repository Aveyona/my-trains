"""Okolie tatranskej železnice: zábery krajiny z ľubovoľných miest: python3 tools/skusky/tatry-okolie.py '{"meno":[šírka,dĺžka,výška nad zemou, cieľ šírka,dĺžka,výška nad zemou, uhol záberu]}' stred šírka,dĺžka
KOREN = iná kópia hry (pred zmenou), VYSTUP, CHROME, HTTPS_PROXY ako v mosty.py, NOC = hodina, napríklad 21, CAKAJ = najviac sekúnd na načítanie."""
import sys,os,json,time,base64,threading,http.server
T=os.path.dirname(os.path.abspath(__file__));Z=open(T+'/troleje.py').read();C=Z[Z.index('from playwright'):Z.index('JS="""')]
NOC_=os.environ.get('NOC','-1');V=os.environ.get('VYSTUP','/tmp/skusky').rstrip('/')+'/';os.makedirs(V,exist_ok=True);exec(C);CFG['napatie']='/assets/napatie.json'
FOTO="""async(D)=>{const M=MYTNED,N=M.world.net,L=M.land,c=M.cam,o=[],cv=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width-a.width)[0];
const B=(la,lo,h)=>{const x=N.X(lo*1e7),z=N.Z(la*1e7);return[x,L.y(x,z,N.yNear(x,z,300)||0)+h,z]};
if(NOC>=0){M.sky.setHour(NOC);M.world.setNight(M.sky.night);for(let i=0;i<4;i++){M.krok(.05);await new Promise(r=>setTimeout(r,20))}}
for(const [n,q] of Object.entries(D)){const a=B(q[0],q[1],q[2]),e=B(q[3],q[4],q[5]);c.position.set(...a);c.up.set(0,1,0);c.lookAt(...e);c.fov=q[6]||55;c.near=.3;c.updateProjectionMatrix();c.updateMatrix();const Q=c.matrix.clone();c.updateMatrixWorld=function(){this.matrixWorld.copy(Q);this.matrixWorldInverse.copy(Q).invert()};c.updateMatrixWorld();
for(let i=0;i<3;i++){M.kresli();await new Promise(r=>setTimeout(r,30))}M.kresli();o.push([n,cv.toDataURL('image/jpeg',.85)])}{let v=0,t=0;M.world.scene.traverseVisible(q=>{if(!q.isMesh)return;const g=q.geometry,k=(g.index?g.index.count:g.attributes.position?g.attributes.position.count:0)/3;v++;t+=k*(q.isInstancedMesh?q.count:1)});console.log("MERANIE siete",v,"trojuholníky",Math.round(t))}return o}"""
with sync_playwright() as p:
    px=os.environ.get('HTTPS_PROXY');b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),proxy={'server':px,'bypass':'127.0.0.1'} if px else None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    D=json.loads(sys.argv[1]);L=sys.argv[2].split(',');pg=b.new_context(viewport={'width':960,'height':540},ignore_https_errors=True).new_page();pg.on('pageerror',lambda e:print('CHYBA',str(e)[:400]));pg.on('console',lambda m:print(m.text) if m.text.startswith('MERANIE') else print('KONZOLA',m.text[:300]) if m.type=='error' and '404' not in m.text else None)
    t0=time.time();pg.goto(f"http://127.0.0.1:{S.server_port}/e.html#{L[0]},{L[1]},120,60,20");pg.add_style_tag(content='.e-top,.e-vr,.e-ob,.e-dole{display:none!important}');pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=70000);kl=0;st=None
    for i in range(140):
        m=pg.evaluate(CAKA);kl=kl+1 if m==st and not m[3] else 0;st=m
        if (i>6 and kl>2 and m[0]==0) or time.time()-t0>float(os.environ.get('CAKAJ','75')): break
    print('načítané',round(time.time()-t0),i,m,flush=True)
    for n,d in pg.evaluate(FOTO.replace('NOC>=0','%s>=0'%NOC_).replace('setHour(NOC)','setHour(%s)'%NOC_),D): open(V+n+'.jpg','wb').write(base64.b64decode(d.split(',')[1]));print(n,flush=True)
    print('spolu',round(time.time()-t0))
