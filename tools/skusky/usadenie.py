"""Sedia kostoly, veže a hrady na teréne? Na každej stanici porovná výšku zeme z laserového merania (pôvodná poloha modelu) s terénom hry a odfotí hrady do 6 km od trate.
python3 tools/skusky/usadenie.py 'Trenčín|Zvolen osobná stanica|…' ; vypíše modely s rozdielom nad 2,5 m, obrázky hrad-<stanica>-<hrad>.jpg"""
import os,sys;T=os.path.dirname(os.path.abspath(__file__));src=open(T+'/hra.py').read().split("pg.goto(")[0].replace('8126','8135').replace("'width':900,'height':520","'width':960,'height':540")
src+='''
    pg.goto('http://127.0.0.1:8135/e.html');import base64
    for _ in range(60):
        time.sleep(2)
        if pg.evaluate("!!(window.MYTN&&MYTN.S.ready)"): break
    pg.add_style_tag(content='#mytn-app>*:not(canvas){display:none!important}');pg.evaluate("()=>{MYTN.stop=false;MYTN.go()}"); time.sleep(10); pg.evaluate("()=>{MYTN.stop=true}");W={}
    for n in sys.argv[1].split('|'):
        try: r=pg.evaluate("""async(n)=>{const M=MYTN,si=M.net.stations.findIndex(s=>s.name===n);if(si<0)return null;await M.goTo(si,true);M.setHour&&M.setHour(12);for(let i=0;i<70;i++){M.step(0.1);await new Promise(r=>setTimeout(r,110))}
          for(let i=0;i<60;i++){M.draw();await new Promise(r=>setTimeout(r,30))}
          const K=M.land.kostoly,c=M.cam,o=[],F=[];for(const q of K.L){const a=M.land.at(q.x,q.z);if(!a)continue;let lo=1e9,hi=-1e9;for(const P of q.O)for(const p of P){const b=M.land.at(p[0],p[1]);if(b){lo=Math.min(lo,b[0]);hi=Math.max(hi,b[0])}}o.push([q.q[0],q.q[1],q.q[4]&7,+(a[0]-q.y).toFixed(1),+(hi-a[0]).toFixed(1),+(a[0]-lo).toFixed(1)])}
          let sc=K.G;while(sc.parent)sc=sc.parent;c.updateMatrixWorld();const W=c.position.clone().setFromMatrixPosition(c.matrixWorld),B=[];for(const d of M.world.domin){const D=Math.hypot(d[0]-W.x,d[1]-W.z);if(D<6000)B.push([d,D])}B.sort((a,b)=>a[1]-b[1]);
          for(const [d,D] of B.slice(0,2)){const C2=c.clone(),y=M.world.buildings.find(b=>Math.hypot(b.ob[0]-d[0],b.ob[1]-d[1])<2);C2.near=6;C2.far=60000;C2.position.copy(W);C2.position.y+=6;C2.up.set(0,1,0);C2.lookAt(d[0],y?y.y+12:W.y+80,d[1]);C2.fov=Math.max(3,Math.min(40,150/D*57));C2.updateProjectionMatrix();C2.updateMatrixWorld();for(let i=0;i<30;i++){M.renderer.render(sc,C2);await new Promise(r=>setTimeout(r,30))}M.renderer.render(sc,C2);F.push([Math.round(D),M.renderer.domElement.toDataURL('image/jpeg',.9)])}
          return [o,F]}""",n)
        except Exception as e: print(n,'chyba',str(e)[:150],flush=True);continue
        if r is None: print(n,'nie je');continue
        for q in r[0]: W[q[0],q[1]]=q
        for i,(d,x) in enumerate(r[1]): open(V+'hrad-%s-%d.jpg'%(n.replace(' ','_'),d),'wb').write(base64.b64decode(x.split(',')[1]))
        print(n,len(r[0]),'hrady',[d for d,_ in r[1]],'zle',[q for q in r[0] if abs(q[3])>2.5 or q[4]>3],flush=True)
    a=sorted(abs(q[3]) for q in W.values());print('spolu',len(a),'medián',a[len(a)//2] if a else 0,'nad 1,5 m',sum(x>1.5 for x in a),'nad 2,5 m',sum(x>2.5 for x in a));print(E[:5])
'''
exec(src)
