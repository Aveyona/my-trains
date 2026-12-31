"""Návestidlá, značky a troleje zblízka na skutočnej mape: python3 tools/skusky/popri-trati.py výstup.json šírka,dĺžka[,dosah] …
Pre každé miesto uloží do VYSTUP (/tmp/skusky) obrázky najbližšieho návestidla každého druhu a stožiarov, do výstupu zapíše počty: značky v návestidle,
stožiare v návestidle, zdvojené návestidlá, trojuholníky. FOTO=0 len počty. KOREN, CHROME a HTTPS_PROXY ako v mosty.py."""
import sys,os,json,time,base64,threading,http.server
T=os.path.dirname(os.path.abspath(__file__));Z=open(T+'/troleje.py').read();C=Z[Z.index('from playwright'):Z.index('JS="""')]
V=os.environ.get('VYSTUP','/tmp/skusky').rstrip('/')+'/';os.makedirs(V,exist_ok=True);exec(C);CFG['napatie']='/assets/napatie.json'
POC="""()=>{const W=MYTNED.world,S=[],o={navestidla:0,kopie:0,dvojice:0,stoziare:W.stlpy.length,znacky:0,znackaVNavestidle:0,stoziarVNavestidle:0,troj:{},kresleni:0};
for(const l of W.navest.values())for(const n of l){if(n.kopia){o.kopie++;continue}o.navestidla++;if(n.par===2)o.dvojice++;S.push([n.x-n.fz*n.o,n.z+n.fx*n.o])}
for(const q of W.stlpy)if(S.some(s=>Math.hypot(s[0]-q.x,s[1]-q.z)<.9))o.stoziarVNavestidle++;
for(const l of (W.znG||new Map()).values())for(const z of l){o.znacky++;if(S.some(s=>Math.hypot(s[0]-z[0],s[1]-z[1])<.9))o.znackaVNavestidle++}
for(const g of W.loaded.values())g.traverse(m=>{if(!m.isMesh&&!m.isLineSegments||!m.geometry.attributes.position)return;const k=m.isInstancedMesh?m.name||'instancie':'pevne';o.troj[k]=(o.troj[k]||0)+Math.round((m.isInstancedMesh?m.count:1)*m.geometry.attributes.position.count/3);o.kresleni++});return o}"""
FOTO="""async()=>{const M=MYTNED,W=M.world,c=M.cam,o=[],T0=c.position.clone(),D=new Map(),cv=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width-a.width)[0];
const Q=[];for(const l of W.navest.values())for(const n of l){if(n.kopia)continue;if(Math.hypot(n.x-T0.x,n.z-T0.z)>900)continue;const k=n.kind+(n.dwarf?'n':'')+(/^(\\d-\\d\\d|\\d{3})/.test(n.ref)?'blok':/^\\d*[LS]$/.test(n.ref)?'vchod':'')+(n.par||''),d=Math.hypot(n.x-T0.x,n.z-T0.z);if(!D.has(k)||D.get(k).d>d)D.set(k,{n,d})}
for(const [k,{n}] of D){const X=n.x-n.fz*n.o,Z=n.z+n.fx*n.o,h=n.dwarf?.6:n.kind==='s'?2:3.2;Q.push(['nav-'+k,[X-n.fx*(n.dwarf?3:9)+n.fz*1.5,n.y+h,Z-n.fz*(n.dwarf?3:9)-n.fx*1.5],[X,n.y+h,Z]])}
const U=[...W.znG.values()].flat().filter(z=>z[2][0]==='u').sort((a,b)=>Math.hypot(a[0]-T0.x,a[1]-T0.z)-Math.hypot(b[0]-T0.x,b[1]-T0.z))[0];if(U){const y=W.net.yNear(U[0],U[1],20);for(const s of [5,-5])Q.push(['upoz'+s,[U[0]+s,y+2,U[1]+s],[U[0],y+1.4,U[1]]])}
for(const z of [...W.znG.values()].flat().filter(z=>/^m\\d/.test(z[2])).sort((a,b)=>Math.hypot(a[0]-T0.x,a[1]-T0.z)-Math.hypot(b[0]-T0.x,b[1]-T0.z)).slice(0,2)){const f=z[2].split(',')[3]/9,E=W.net.around(z[0],z[1],6).sort((a,b)=>Math.hypot((a[2]+a[4])/2-z[0],(a[3]+a[5])/2-z[1])-Math.hypot((b[2]+b[4])/2-z[0],(b[3]+b[5])/2-z[1]))[0];if(!E)continue;let tx=E[4]-E[2],tz=E[5]-E[3];const L=Math.hypot(tx,tz)||1,s=tx*f<0?-1:1,y=W.net.yNear(z[0],z[1],20);tx*=s/L;tz*=s/L;Q.push(['zast'+z[2].split(',')[0],[z[0]-tx*9,y+2.6,z[1]-tz*9],[z[0],y+1.5,z[1]]])}
const S=W.stlpy.filter(q=>!q.br).sort((a,b)=>Math.hypot(a.x-T0.x,a.z-T0.z)-Math.hypot(b.x-T0.x,b.z-T0.z));let i=0;for(const s of S.slice(0,60)){if(i>1)break;const E=W.net.around(s.x,s.z,6).sort((a,b)=>Math.hypot((a[2]+a[4])/2-s.x,(a[3]+a[5])/2-s.z)-Math.hypot((b[2]+b[4])/2-s.x,(b[3]+b[5])/2-s.z))[0];if(!E||W.net.nad(s.x,s.z,s.y,20)!==null)continue;const tx=E[4]-E[2],tz=E[5]-E[3],L=Math.hypot(tx,tz)||1,ux=tx/L,uz=tz/L,k=(s.x-E[2])*ux+(s.z-E[3])*uz,cx=E[2]+ux*k,cz=E[3]+uz*k,p=[(cx-s.x)/3.15,(cz-s.z)/3.15];Q.push(['trolej'+i,[cx+p[0]*1-ux*8,s.y+3.4,cz+p[1]*1-uz*8],[cx-p[0]*1.6,s.y+4.9,cz-p[1]*1.6]]);Q.push(['trat'+i++,[cx-ux*45,s.y+3,cz-uz*45],[cx,s.y+4,cz]])}
for(const [n,a,b] of Q){c.position.set(...a);c.up.set(0,1,0);c.lookAt(...b);c.fov=n.startsWith('trolej')?52:48;c.near=.3;c.updateProjectionMatrix();c.updateMatrix();const P=c.matrix.clone();c.updateMatrixWorld=function(){this.matrixWorld.copy(P);this.matrixWorldInverse.copy(P).invert()};c.updateMatrixWorld();for(let i=0;i<4;i++){M.kresli();await new Promise(r=>setTimeout(r,20))}M.kresli();o.push([n,cv.toDataURL('image/jpeg',.88)])}return o}"""
with sync_playwright() as p:
    px=os.environ.get('HTTPS_PROXY');b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),proxy={'server':px,'bypass':'127.0.0.1'} if px else None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);O={}
    for j,q in enumerate(sys.argv[2:]):
        L=q.split(',');pg=b.new_page(viewport={'width':760,'height':560},device_scale_factor=float(os.environ.get('MIERKA','1')));pg.on('pageerror',lambda e:print('CHYBA',str(e)[:400]));pg.on('console',lambda m:print('KONZOLA',m.text[:300]) if m.type=='error' and '404' not in m.text else None)
        pg.goto(f"http://127.0.0.1:{S.server_port}/e.html#{L[0]},{L[1]},{L[2] if len(L)>2 else 300},70,20");pg.add_style_tag(content='.e-top,.e-vr,.e-ob,.e-dole{display:none!important}');pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=30000);kl=0;st=None
        for i in range(45):
            m=pg.evaluate(CAKA);kl=kl+1 if m==st and not m[3] else 0;st=m
            if i>6 and kl>2: break
        O[q]=pg.evaluate(POC);print(q,i,m,json.dumps(O[q],ensure_ascii=False),flush=True)
        if os.environ.get('FOTO')!='0':
            for n,d in pg.evaluate(FOTO): open(V+f'{j}-{n}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
        pg.close()
    json.dump(O,open(sys.argv[1],'w'),ensure_ascii=False,indent=1)
