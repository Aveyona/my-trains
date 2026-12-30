"""Chvenie korún stromov do 65 m pri plynulej jazde: python3 tools/skusky/koruny.py PORT Stanica 'meno=x,y,z,w' …
Kamera stojí tam, kde je pri trati najviac blízkych stromov, a ide po 5 cm. V bodoch lístia sa ráta druhý rozdiel jasu (snímka oproti priemeru susedných, plynulý pohyb dá malé číslo),
podiel skokov nad 24, ostrosť a jas koruny. Mená rozlišujú obrázky (pokusná uniforma uB v trees.u dostane hodnoty x,y,z,w), meno s ! meria v dvojnásobnom rozlíšení. Asi 1 až 2 minúty, obrázky vo VYSTUP."""
import os,sys
ARG=sys.argv[:];KOR=ARG[3:] or ['teraz'];sys.argv=[ARG[0],ARG[1],ARG[2],'kabina','1']
exec(open(os.path.dirname(os.path.abspath(__file__))+'/blikanie.py').read().split("    SK=[];CH=[]")[0]+"'''\n")
src+=r'''
    pg.evaluate("()=>{const Y=MYTN.trees;T_.lis=(v)=>T_.sc.traverse(q=>{if(Y.types.some(t=>t.leafM===q))q.visible=v})}")
    foto=lambda x:pg.evaluate("(x)=>{T_.kam(x);T_.up(16);return T_.foto()}",x)
    print('miesto',pg.evaluate("""()=>{const M=MYTN,L=[];for(const c of M.land.ch.values())for(const t of c.trees||[])L.push(t);let b=[-1,0];for(let d=10;d<420;d+=8){const a=T_.trat(d);let n=0;for(const t of L){const x=t[0]-a[0],z=t[2]-a[2],D=Math.hypot(x,z),f=x*a[3]+z*a[4],H=M.trees.types[t[3]].H*t[4];if(D>9&&D<52&&f>D*.8&&H>5)n+=300/D/D*H}if(n>b[0])b=[n,d]}T_.x=b[1];T_.kam(T_.x);T_.up(1000);T_.up(1000);return b}"""),flush=True)
    X0=pg.evaluate("()=>T_.x");KR=float(os.environ.get('KROK','.05'));POC=int(os.environ.get('SNIMOK','7'))
    foto(X0);pg.evaluate("async()=>{for(let k=0;k<30;k++){T_.foto();await new Promise(r=>setTimeout(r,40));if(k>6&&!MYTN.renderer.poslCaka)break}}")
    A=im(foto(X0+KR));pg.evaluate("()=>T_.lis(false)");Z=im(foto(X0+KR));pg.evaluate("()=>T_.lis(true)");MA=abs(A-Z)>14;print('listie na',round(MA.mean()*100,1),'% bodov',flush=True)
    for a in KOR:
        n,q=(a.split('=')+['0,1,0,0'])[:2];dv=n.endswith('!')
        pg.evaluate("([v,k])=>{const u=MYTN.trees.u;if(u.uB)u.uB.value.set(...v);MYTN.renderer.setPixelRatio(k)}",[[float(k) for k in q.split(',')],2 if dv else 1])
        F=[]
        for i in range(POC):
            b=foto(X0+i*KR);I=im(b)
            if I.shape!=MA.shape: h,w=MA.shape;k=I.shape[0]//h;I=I[:h*k,:w*k].reshape(h,k,w,k).mean((1,3))
            F.append(I)
            if i==3: open(V+'kor_'+n.strip('!')+'.png','wb').write(base64.b64decode(b.split(',')[1]))
        print('%-10s druhy rozdiel %.2f | skok nad 24: %.2f %% | ostrost %.2f | jas %.1f'%(n,np.mean([abs(F[i+1]-2*F[i]+F[i-1])[MA].mean()/2 for i in range(1,POC-1)]),np.mean([(abs(F[i+1]-F[i])[MA]>24).mean()*100 for i in range(POC-1)]),np.mean([abs(np.diff(f,axis=1))[MA[:,1:]].mean() for f in F]),np.mean([f[MA].mean() for f in F])),flush=True)
    print([q for q in E if 'TUNNEL' not in q][:5],round(time.time()-t0),'s')
'''
exec(src)
