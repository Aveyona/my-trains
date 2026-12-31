"""Voľný vjazd do hál (assets/depa.json) v skutočnej 3D scéne: python3 tools/skusky/vrata-hra.py [číslo haly alebo časť stanice …]
Po každej koľaji haly prejde lúčmi v šírke a výške vlaku od 40 m pred halou až dnu a vypíše, čo stojí v ceste (stena, stĺp troleja, návestidlo, dom, zariadenie). Kód 1 = niekde niečo stojí.
Bez parametra haly s trolejom. FOTO=dopredu,vbok,výška[,cieľ výška] uloží aj obrázok haly do VYSTUP (/tmp/skusky). KOREN, CHROME a HTTPS_PROXY ako v mosty.py."""
import sys,os,json,time,base64,threading,http.server,glob
T=os.path.dirname(os.path.abspath(__file__));Z=open(T+'/troleje.py').read();exec(Z[Z.index('from playwright'):Z.index('JS="""')])
CFG['napatie']='/assets/napatie.json';D=json.load(open(R+'/assets/depa.json'));EL=set();V=os.environ.get('VYSTUP','/tmp/skusky').rstrip('/')+'/';os.makedirs(V,exist_ok=True)
for f in glob.glob(R+'/assets/siet/*.json'):
    j=json.load(open(f))
    if isinstance(j,dict) and 'g' in j: EL|={j['g']+k for k,e in enumerate(j['e']) if e.get('el')}
A=sys.argv[1:];HALY=[i for i,d in enumerate(D) if (any(a==str(i) or (not a.isdigit() and a in d['s']) for a in A) if A else set(d['e'])&EL)]
JS="""async([i,foto])=>{const M=MYTNED,W=M.world,N=W.net,c=M.cam,m=[...W.predl].find(q=>q.depo===i);if(!m||!(m.geo||m.pos))return{zle:['hala sa nenačítala'],n:0};
const {O,B}=m.geo||m.pos,[ux,uz]=m.os,X=N.X(m.p[0]),Y=N.Z(m.p[1]),L=(x,z)=>[(x-X)*ux+(z-Y)*uz,-(x-X)*uz+(z-Y)*ux],V3=c.position.constructor,scena=W.scene;scena.updateMatrixWorld(true);const zle={};let n=0;
// Raycaster nie je vystavený: lúč sa skúša ručne proti trojuholníkom blízkych sietí
const T=[],r0=Math.hypot(B[1]-B[0],B[3]-B[2])/2+48,cx=(B[0]+B[1])/2,cz=(B[2]+B[3])/2,CX=X+cx*ux-cz*uz,CZ=Y+cx*uz+cz*ux,v=new V3(),Mx=c.matrixWorld.constructor;
const cesta=[];for(const e of m.hrany){const E=N.edges[e],p={};if(!E)continue;const k0=(N.links.get(e*2)||[]).length?0:3,k1=(N.links.get(e*2+1)||[]).length?0:3; /* zarážadlo na slepom konci nie je prekážka */ for(let s=k0;s<=E.len-k1;s+=1){N.at(e,s,p);const [u,w]=L(p.x,p.z);if(u<B[0]-40||u>B[1]+40||w<B[2]-40||w>B[3]+40)continue;cesta.push([e,p.x,N.y(e,s),p.z,p.tx,p.tz])}}
const bun=new Map(),kl=(x,z)=>Math.floor(x/2)+','+Math.floor(z/2);cesta.forEach((q,k)=>{for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const h=kl(q[1]+a*2,q[3]+b*2);(bun.get(h)||bun.set(h,[]).get(h)).push(k)}});
const meno=o=>{let s='';for(let q=o;q&&q!==scena;q=q.parent)if(q.name){s=q.name;break}return s||o.type};
const skus=(o,mw)=>{const g=o.geometry,P=g.attributes.position,I=g.index,N3=I?I.count:P.count;const p=[0,1,2].map(()=>new V3());for(let k0=0;k0+2<N3;k0+=3){const k=k0;for(let j=0;j<3;j++)p[j].fromBufferAttribute(P,I?I.getX(k+j):k+j).applyMatrix4(mw);const x0=Math.min(p[0].x,p[1].x,p[2].x),x1=Math.max(p[0].x,p[1].x,p[2].x),z0=Math.min(p[0].z,p[1].z,p[2].z),z1=Math.max(p[0].z,p[1].z,p[2].z);if(x1<CX-r0||x0>CX+r0||z1<CZ-r0||z0>CZ+r0)continue;
 // body trojuholníka po 0,4 m: padne niektorý do prejazdného profilu?
 const a=Math.max(p[0].distanceTo(p[1]),p[0].distanceTo(p[2]),p[1].distanceTo(p[2])),d=Math.min(160,Math.ceil(a/0.4));for(let s=0;s<=d;s++)for(let t=0;t<=d-s;t++){const f=s/d||0,h=t/d||0,x=p[0].x+(p[1].x-p[0].x)*f+(p[2].x-p[0].x)*h,z=p[0].z+(p[1].z-p[0].z)*f+(p[2].z-p[0].z)*h,K=bun.get(kl(x,z));if(!K)continue;const y=p[0].y+(p[1].y-p[0].y)*f+(p[2].y-p[0].y)*h;for(const k of K){const q=cesta[k];if(y<q[2]+0.7||y>q[2]+4)continue;const dx=x-q[1],dz=z-q[3];if(Math.abs(dx*q[4]+dz*q[5])>0.55)continue;const b=Math.abs(-dx*q[5]+dz*q[4]);if(b>1.45)continue;const u=L(x,z),h2=meno(o)+' pri koľaji '+q[0];const Q=zle[h2]||(zle[h2]=[0,b,u.map(v=>+v.toFixed(1)),+(y-q[2]).toFixed(1)]);Q[0]++;Q[4]=Math.min(Q[4]??99,+(y-q[2]).toFixed(1));Q[5]=Math.max(Q[5]??0,+(y-q[2]).toFixed(1));if(!Q[6]){const C=g.attributes.color;Q[6]=C?[0,1,2].map(j=>Math.round(255*Math.sqrt(C.getComponent(I?I.getX(k0):k0,j)))).join('.'):o.material.name||o.material.type}break}}}};
const L0=[];scena.traverseVisible(o=>{if(o.isMesh&&o.geometry&&o.geometry.attributes.position&&!/strom|trava|sneh|dazd|obloh|sky/i.test(o.name))L0.push(o)});let t0=performance.now();
for(const o of L0){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();if(o.isInstancedMesh){const A=new Mx();for(let k=0;k<o.count;k++){o.getMatrixAt(k,A);A.premultiply(o.matrixWorld);if(Math.hypot(A.elements[12]-CX,A.elements[14]-CZ)<r0+5)skus(o,A)}}else{const s=o.geometry.boundingSphere;v.copy(s.center).applyMatrix4(o.matrixWorld);if(Math.hypot(v.x-CX,v.z-CZ)<s.radius+r0)skus(o,o.matrixWorld)}n++}
let f='';if(foto){const [a,b,h,hc=2]=foto,cv=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width-a.width)[0],y=N.yNear(CX,CZ,60)||0,G=(u,w,h)=>[X+u*ux-w*uz,y+h,Y+u*uz+w*ux];c.position.set(...G(cx+a,cz+b,h));c.up.set(0,1,0);c.lookAt(...G(cx+(foto[4]||0),cz+(foto[5]||0),hc));c.fov=50;c.near=.3;c.updateProjectionMatrix();c.updateMatrix();const Q=c.matrix.clone();c.updateMatrixWorld=function(){this.matrixWorld.copy(Q);this.matrixWorldInverse.copy(Q).invert()};c.updateMatrixWorld();for(let k=0;k<14;k++){M.kresli();await new Promise(r=>setTimeout(r,40))}M.kresli();f=cv.toDataURL('image/jpeg',.88)}
return{zle:Object.entries(zle).map(([k,q])=>k+' '+JSON.stringify(q)),n,k:cesta.length,B,ms:Math.round(performance.now()-t0),f}}"""
F=os.environ.get('FOTO');F=[float(x) for x in F.split(',')] if F else None;zle=0
with sync_playwright() as p:
    px=os.environ.get('HTTPS_PROXY');b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),proxy={'server':px,'bypass':'127.0.0.1'} if px else None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for i in HALY:
        pg=b.new_context(viewport={'width':1100,'height':700} if F else {'width':300,'height':200},ignore_https_errors=True).new_page();pg.on('pageerror',lambda e:print('CHYBA',str(e)[:300]))
        pg.goto(f"http://127.0.0.1:{S.server_port}/e.html#{D[i]['p'][1]/1e7},{D[i]['p'][0]/1e7},120,60,20");pg.add_style_tag(content='.e-top,.e-vr,.e-ob,.e-dole{display:none!important}');pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=90000);kl=0;st=None;t0=time.time()
        while time.time()-t0<float(os.environ.get('CAKAJ','75')):
            m=pg.evaluate(CAKA);kl=kl+1 if m==st and m[0]==0 and not m[3] else 0;st=m
            if kl>3: break
        o=pg.evaluate(JS,[i,F]);zle+=bool(o['zle']);print(i,D[i]['s'],'v ceste: '+'; '.join(o['zle']) if o['zle'] else 'voľné','| stav',m,'sietí',o['n'],'bodov',o.get('k'),round(time.time()-t0),'s',flush=True)
        if o.get('f'): open(f"{V}hala-{i}.jpg",'wb').write(base64.b64decode(o['f'].split(',')[1]))
        pg.close()
print('hál',len(HALY),'s prekážkou',zle);sys.exit(1 if zle else 0)
