"""Stoja stromy popri trati na zemi? Vlak prejde od stanice DLZKA metrov, potom sa každý strom porovná s trojuholníkmi terénu, ktoré sa naozaj kreslia.
python3 tools/skusky/stromy-vysky.py PORT POČET [diel/dielov] [DLZKA] ; asi 25 s na miesto. Vypíše, koľko stromov visí (spodok aspoň 0,15 m nad zemou na nižšej strane kmeňa) a koľko je priveľmi zahrabaných (nad 0,8 m).
STANICE=meno,meno namiesto náhodného výberu. Výsledok VYSTUP/vysky_DIEL.json; súhrn: stromy-vysky.py SPOLU súbor…"""
import sys,os,json
if sys.argv[1]=='SPOLU':
    R=[m for f in sys.argv[2:] for m in json.load(open(f))];S=[sum(m['v'][i] for m in R) for i in range(6)]
    print('miest %d, stromov %d, visí nad 0,15 m: %d, nad 0,5 m: %d, nad 1 m: %d, zahrabaných nad 0,8 m: %d | impostor iná výška než strom: %d | najviac %.1f m (%s)'%(len(R),*S[:5],S[5],max(m['naj'][0] for m in R),max(R,key=lambda m:m['naj'][0])['n']))
    for k,t in (('dm','domy [všetky, terén pod nimi klesol o 0,6 m, stúpol o 0,6 m]'),('lp','lampy [všetky, visí nad 0,3 m, zahrabané nad 0,6 m]')): print(t,[sum(m.get(k,[0]*4)[i] for m in R) for i in range(3)],'najviac',max((m.get(k,[0]*4)[3],m['n']) for m in R))
    for m in sorted(R,key=lambda m:-m['v'][1])[:12]: print('  %-28s stromov %5d visí %4d nad 1 m %4d najviac %.1f m pri %s'%(m['n'],m['v'][0],m['v'][1],m['v'][3],m['naj'][0],m['naj'][1:]))
    sys.exit()
T=os.path.dirname(os.path.abspath(__file__));src=open(T+'/hra.py').read().split("pg.goto(")[0].replace('8126',sys.argv[1]).replace("'width':900,'height':520","'width':320,'height':180")
__file__=T+"/x.py"
POC=int(sys.argv[2]);DIEL,DIELOV=[int(v) for v in (sys.argv[3] if len(sys.argv)>3 else '0/1').split('/')];DLZKA=float(sys.argv[4]) if len(sys.argv)>4 else 1500
src+='''
    import random
    pg.add_init_script("document.hasFocus=()=>false;localStorage.setItem('mytn_detaily',JSON.stringify('full'));localStorage.setItem('mytn_noc','1');localStorage.setItem('mytn_pocasie',JSON.stringify({rok:'leto',typ:'jasno'}))");pg.goto('http://127.0.0.1:'+sys.argv[1]+'/e.html');pg.wait_for_function('window.MYTN&&MYTN.S.ready',timeout=150000)
    pg.evaluate("()=>MYTN.go()");time.sleep(3);n=pg.evaluate("()=>MYTN.net.stations.length");MI=list(range(n));random.Random(11).shuffle(MI);MI=MI[:POC][DIEL::DIELOV]
    if os.environ.get('STANICE'): MI=[pg.evaluate("(n)=>MYTN.net.stations.findIndex(s=>s.name===n)",q) for q in os.environ['STANICE'].split(',')]
    VY=[];t0=time.time()
    for si in MI:
        try: r=pg.evaluate("""async([si,dl])=>{const M=MYTN,S=M.S,L=M.land;M.draw=()=>{};await M.goTo(si,true);M.setHour(11);const ck=(ms)=>new Promise(r=>setTimeout(r,ms));for(let i=0;i<200;i++){S.v=0;M.step(.05);await ck(12);if(i>40&&L.miss<3)break}
          const d0=S.dist;for(let i=0;i<dl/4&&S.dist-d0<dl;i++){S.run=true;S.emerg=false;S.brake=0;S.v=40;M.step(.1);if(i%2==0)await ck(8)}for(let i=0;i<160;i++){S.v=0;S.brake=5;M.step(.05);await ck(12)}
          const zem=(x,z)=>{const c=L.ch.get(Math.floor(x/200)+','+Math.floor(z/200));if(!c)return null;const u=(x-c.cx*200)/c.st,v=(z-c.cz*200)/c.st,n=200/c.st,i=Math.min(n-1,Math.floor(u)),j=Math.min(n-1,Math.floor(v)),a=u-i,b=v-j,h=(p,q)=>c.g[(q+1)*c.m+p+1],A=h(i,j),B=h(i+1,j),C=h(i,j+1),D=h(i+1,j+1);if((i+j)&1)return a+b<=1?A+(B-A)*a+(C-A)*b:D+(C-D)*(1-a)+(B-D)*(1-b);return a>b?A+(B-A)*a+(D-B)*b:A+(C-A)*b+(D-C)*a};
          const c0=M.cam.position,v=[0,0,0,0,0,0],naj=[0];const lod=[0,0,0];for(const c of L.ch.values()){if(!c.trees)continue;const ia=c.imp&&c.imp.geometry.attributes.ia;c.trees.forEach((t,i)=>{if(Math.hypot(t[0]-c0.x,t[2]-c0.z)>900||M.net.near(t[0],t[2],140)>140)return;const r=.3*t[4];let m=1e9;for(const [a,b] of [[0,0],[r,0],[-r,0],[0,r],[0,-r]]){const q=zem(t[0]+a,t[2]+b);if(q!==null)m=Math.min(m,q)}if(m>1e8)return;const e=t[1]-m;v[0]++;if(e>.15)v[1]++;if(e>.5)v[2]++;if(e>1)v[3]++;if(e<-.8)v[4]++;if(ia&&Math.abs(ia.array[i*4+1]-t[1])>.05)v[5]++;if(e>naj[0]){naj.splice(0,9,+e.toFixed(2),+(M.net.raw.lat-t[2]/M.net.raw.ky).toFixed(5),+(M.net.raw.lon+t[0]/M.net.raw.kx).toFixed(5),'lod'+c.lod,'druh'+t[3])}})}
          const dm=[0,0,0,0],lp=[0,0,0,0];for(const c of L.ch.values()){for(const h of c.hs||[]){if(Math.hypot(h.ax-c0.x,h.az-c0.z)>900||M.net.near(h.ax,h.az,140)>140)continue;const e=h.top-h.vy-(zem(h.ax,h.az)??1e9);if(e<-1e8)continue;dm[0]++;if(e>.6)dm[1]++;if(e<-.6)dm[2]++;dm[3]=Math.max(dm[3],+Math.abs(e).toFixed(2))}for(const l of c.lp||[]){if(M.net.near(l[0],l[2],140)>140)continue;const e=l[1]-(zem(l[0],l[2])??1e9);if(e<-1e8)continue;lp[0]++;if(e>.3)lp[1]++;if(e<-.6)lp[2]++;lp[3]=Math.max(lp[3],+e.toFixed(2))}}
          return {dm,lp,n:M.net.stations[si].name,v,naj,dist:Math.round(S.dist-d0)}}""",[si,DLZKA])
        except Exception as e: print('chyba',str(e)[:300],flush=True);continue
        VY.append(r);json.dump(VY,open(V+'vysky_%d.json'%DIEL,'w'),ensure_ascii=False);print(len(VY),r,round(time.time()-t0),flush=True)
        if time.time()-t0>float(os.environ.get('CAS','400')): break
'''
exec(src)
