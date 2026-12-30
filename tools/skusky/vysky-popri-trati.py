"""Nevisia stožiare, návestidlá a značky nad terénom a nie sú v ňom utopené? python3 tools/skusky/vysky-popri-trati.py výstup.json šírka,dĺžka …
Porovná spodok základu každého objektu s terénom, ktorý hra naozaj postavila (aj s násypmi). Mosty, ktoré objekt držia samy, vynechá.
Záporné „pod“ = objekt je utopený. KOREN, CHROME a HTTPS_PROXY ako v mosty.py. Jedno miesto (dosah asi 1,3 km) trvá 10 až 20 s."""
import sys,os,json,time,threading,http.server
T=os.path.dirname(os.path.abspath(__file__));Z=open(T+'/troleje.py').read();C=Z[Z.index('from playwright'):Z.index('JS="""')];exec(C);CFG['napatie']='/assets/napatie.json'
JS="""()=>{const M=MYTNED,W=M.world,N=M.net,L=M.land,o={n:{},zle:[]},K=Math.PI/180;
const t=(d,x,z,y,dno,vrch)=>{const g=L.zem(x,z);if(g===null)return;o.n[d]=(o.n[d]||0)+1;if(N.naMoste(x,z,y))return;const vis=y-dno-g,top=g-(y+vrch);if(vis>.05||top>.15)o.zle.push([d,+(vis>.05?vis:-top).toFixed(2),(N.raw.lat-z/N.raw.ky).toFixed(5)+','+(N.raw.lon+x/N.raw.kx).toFixed(5),+N.near(x,z,45).toFixed(1)])};
for(const q of W.stlpy)t(q.br?'brána':'stožiar',q.x,q.z,q.y,3.4,.1);
for(const l of W.navest.values())for(const n of l)if(!n.kopia)t('návestidlo',n.x-n.fz*n.o,n.z+n.fx*n.o,n.y,n.dwarf?1.2:3.2,-.1);
for(const l of W.znG.values())for(const z of l){const y=N.yNear(z[0],z[1],8);if(y!==null)t('značka',z[0],z[1],y,2.4,.2)}
return o}"""
with sync_playwright() as p:
    px=os.environ.get('HTTPS_PROXY');b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),proxy={'server':px,'bypass':'127.0.0.1'} if px else None,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);O={}
    for q in sys.argv[2:]:
        try:
            pg=b.new_page(viewport={'width':320,'height':200});pg.on('pageerror',lambda e:print('CHYBA',str(e)[:300]))
            pg.goto(f'http://127.0.0.1:{S.server_port}/e.html#{q},300,70,20');pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=60000);kl=0;st=None
            for i in range(40):
                m=pg.evaluate(CAKA);kl=kl+1 if m==st and m[0]==0 and not m[3] else 0;st=m
                if i>6 and kl>2: break
            O[q]=pg.evaluate(JS);print(q,i,m,O[q]['n'],'zle',len(O[q]['zle']),sorted(O[q]['zle'],key=lambda v:-abs(v[1]))[:4],flush=True)
        except Exception as e: print(q,'NEVYŠLO',str(e)[:120],flush=True)
        pg.close();json.dump(O,open(sys.argv[1],'w'),ensure_ascii=False)
