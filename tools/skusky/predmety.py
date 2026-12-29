"""Map editor ako správca: myšou položí na nástupište a na zem drobné objekty, zmení ich, skryje lavičku z hry, vráti kroky späť a pozrie, či ich vidí aj hráč. Na server nič neposiela.
python3 tools/skusky/predmety.py [šírka,dĺžka] ; posledný riadok má byť OK. Obrázky predmety0 až predmety4.png, koncept predmety.json."""
import os,sys,json;T=os.path.dirname(os.path.abspath(__file__));M=sys.argv[1] if len(sys.argv)>1 else '49.12696,19.17213';sys.argv=[sys.argv[0]]
src=open(T+'/pohlad.py').read().split("    for a in sys.argv[1:]:")[0].replace('8124','8142').replace("'spravca':False","'spravca':'hrac' not in s.path")
src+='''
    E=[];U=[];t0=time.time();ok=True
    def strana(adr,z=1):
        pg=b.new_page(viewport={'width':1100,'height':620});pg.on('pageerror',lambda e:E.append(str(e)[:400]))
        def api(r):
            if r.request.method=='POST': U.append(json.loads(r.request.post_data));return r.fulfill(json={'rev':len(U)})
            r.fulfill(json={'stv':{}})
        pg.route('**/x**',api);pg.goto('http://127.0.0.1:8142/'+adr+'#'+M+',60,0,0.8');pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=60000);return pg
    def krok(pg,n=30):
        for i in range(n):
            m=pg.evaluate("()=>{const M=MYTNED,t=performance.now();M.land.lim=300;M.land.farUpdate=()=>{};M.land.vys.update=()=>{};for(const k of ['premavka','ludia','zvierata'])M.V[k].on=false;while(performance.now()-t<500){M.land.range=320;M.krok(0.05)}return M.land.miss}")
            if i>1 and m==0: break
        pg.evaluate("()=>{for(let i=0;i<5;i++)MYTNED.kresli()}")
    def over(n,p):
        global ok;ok=ok and bool(p);print('áno' if p else 'NIE',n,round(time.time()-t0),'s',flush=True)
    pg=strana('e.html');krok(pg)
    # stred pohľadu na najbližšie nástupište
    S0=pg.evaluate("""()=>{const M=MYTNED,q=M.okolo(M.T.x,M.T.z,400).find(e=>e.q.d==='nastupiste');if(!q)return null;M.T.x=q.q.x;M.T.z=q.q.z;M.P.d=30;M.P.pitch=.9;return q.q.st}""");krok(pg);over('nástupište sa našlo',S0 is not None)
    bod=lambda x,z:pg.evaluate("([x,z])=>{const M=MYTNED,v=M.cam.position.clone().set(x,M.povrch(x,z),z).project(M.cam),r=document.querySelector('.e-cv').getBoundingClientRect();return [r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height]}",[x,z])
    L=lambda:pg.evaluate("()=>{MYTNED.drobne.t=0;MYTNED.drobne.update(MYTNED.T);return MYTNED.drobne.L.map(q=>({q:q.q,k:q.k,x:q.x,y:q.y,z:q.z,a:q.a,n:q.n}))}")
    def klik(x,z):
        X,Y=bod(x,z);pg.mouse.move(X,Y);time.sleep(.12);pg.mouse.move(X+1,Y);time.sleep(.12);pg.mouse.down();pg.mouse.up();time.sleep(.1)
    pg.click('[data-tab=sadit]');pg.click('[data-co=predmety]');c=pg.evaluate("()=>[MYTNED.T.x,MYTNED.T.z]")
    # miesta: na nástupišti pozdĺž koľaje a vedľa na zemi
    N=pg.evaluate("""()=>{const M=MYTNED,O=[],Z=[];for(let r=0;r<18;r+=.4)for(let a=0;a<6.28;a+=.1){const x=M.T.x+Math.cos(a)*r,z=M.T.z+Math.sin(a)*r;if([0,4,11,13,15].some(q=>M.objPrekaza(q,x,z,M.kuKolaji(x,z))))continue;const v=M.cam.position.clone().set(x,M.povrch(x,z),z).project(M.cam),X=(v.x+1)*550,Y=(1-v.y)*310;if(X<300||X>735||Y<110||Y>540)continue;const p=M.povrch(x,z)-M.land.at(x,z)[0];(p>.15?O:Z).push([x,z])}const v=(L)=>{const o=[];for(const p of L)if(o.every(q=>Math.hypot(q[0]-p[0],q[1]-p[1])>2.6))o.push(p);return o};return [v(O),v(Z)]}""");print('miest na nástupišti a na zemi',len(N[0]),len(N[1]));P,Z=N
    klik(*P[0]);l=L();over('lavička sa položila',len(l)==1 and l[0]['q']==0);h=pg.evaluate("([x,z])=>[MYTNED.povrch(x,z),MYTNED.land.at(x,z)[0]]",P[0]);over('stojí na nástupišti, nie na teréne',l and abs(l[0]['y']+.1-h[0])<.03 and h[0]-h[1]>.15);over('je pod kurzorom',l and ((l[0]['x']-P[0][0])**2+(l[0]['z']-P[0][1])**2)**.5<.25)
    for i,m in ((4,P[1%len(P)]),(8,P[2%len(P)]),(11,P[3%len(P)]),(6,Z[0]),(15,Z[1]),(13,Z[2]),(17,Z[3])):
        pg.click('[data-pr="%d"]'%i);klik(*m)
    l=L();print(sorted(q['q'] for q in l));over('pribudli ďalšie objekty',len(l)>=7);krok(pg,3);pg.screenshot(path=V+'predmety0.png',timeout=60000)
    kol=pg.evaluate("()=>{const M=MYTNED,s=M.net.around(M.T.x,M.T.z,30)[0],n=M.drobne.L.length,u=M.polozObj({x:(s[2]+s[4])/2,z:(s[3]+s[5])/2});return [!!u,M.upr.O.size]}");over('na koľaj sa položiť nedá',not kol[0] and kol[1]==len(l))
    # výber klikom, otočenie, nápis, posun, odstránenie
    pg.click('[data-tab=objekty]');t=next(q for q in l if q['q']==8);pg.evaluate("(k)=>MYTNED.vyber(MYTNED.drobne.L.find(q=>q.k===k))",t['k']);pg.fill('[data-oe=n]','Skúšobná tabuľa <b>');pg.keyboard.press('Tab');t2=next((q for q in L() if q['q']==8),None);over('nápis sa zmenil',t2 and t2['n']=='Skúšobná tabuľa <b>');krok(pg,2)
    pg.evaluate("()=>document.activeElement.blur()");pg.keyboard.press('Period');t3=next(q for q in L() if q['q']==8);over('kláves bodka otočí o 5 stupňov',(t3['a']-t2['a'])%360==5)
    pg.evaluate("()=>MYTNED.vyber(null)");a=next(q for q in L() if q['q']==0);X,Y=bod(a['x'],a['z']);pg.mouse.move(X,Y-3);pg.mouse.down();pg.mouse.up();time.sleep(.1);over('klik vyberie položenú lavičku',pg.evaluate("()=>MYTNED.vyb&&MYTNED.vyb.k")==a['k'])
    pg.click('[data-b=presun]');klik(*Z[4]);a2=next(q for q in L() if q['q']==0);print('hlásenie:',pg.inner_text('.e-toast'),pg.evaluate('([x,z])=>[MYTNED.objPrekaza(0,x,z,MYTNED.vyb.a),MYTNED.vyb.a,MYTNED.kuKolaji(x,z)]',Z[4]),bod(*Z[4]));over('lavička sa posunula',((a2['x']-Z[4][0])**2+(a2['z']-Z[4][1])**2)**.5<.3)
    n=len(L());pg.keyboard.press('Delete');over('Delete ju odstráni',len(L())==n-1);pg.keyboard.press('Control+z');over('Ctrl+Z ju vráti',len(L())==n)
    # objekt z hry
    g=pg.evaluate("()=>{const M=MYTNED,q=M.okolo(M.T.x,M.T.z,250).map(e=>e.q).find(q=>['lavicka','tabula','lampa','kos','kvetinac'].includes(q.d));if(!q)return null;M.vyber(q);return [q.d,q.x,q.z]}")
    if g:
        over('objekt z hry sa dá skopírovať',pg.query_selector('[data-b=kopia]'));pg.keyboard.press('Delete');krok(pg,12);over('skrytý objekt z hry zmizol: '+g[0],pg.evaluate("([d,x,z])=>!MYTNED.okolo(x,z,2).some(e=>e.q.d===d&&Math.hypot(e.q.x-x,e.q.z-z)<.5)",g))
    else: print('v okolí nie je žiadny objekt z hry')
    pg.click('[data-tab=upravy]');print(pg.inner_text('.e-ob')[:330].replace(chr(10),' | '))
    pg.select_option('[data-s=cas]','23');krok(pg,3);pg.screenshot(path=V+'predmety1.png',timeout=60000);pg.select_option('[data-s=cas]','12');time.sleep(1.4);pg.evaluate("()=>MYTNED.uloz()");K=pg.evaluate("()=>[...MYTNED.upr.U.values()]");over('koncept sa uložil',U and {u['k'] for r in U for u in r['u']}>={u['k'] for u in K});json.dump(K,open(V+'predmety.json','w'),ensure_ascii=False)
    # všetky druhy vedľa seba
    for k in ('hotove','okoliem','stromy','upravy'): pg.uncheck('[data-v=%s]'%k)
    print('miesto prehliadky',pg.evaluate("""()=>{const M=MYTNED;let n=null;for(let r=60;r<280&&!n;r+=10)for(let a=0;a<6.28&&!n;a+=.2){const x=M.T.x+Math.cos(a)*r,z=M.T.z+Math.sin(a)*r;let ok=1;const y=M.land.at(x,z);if(!y)continue;for(let i=-3;i<4&&ok;i++)for(let j=-2;j<3&&ok;j++){const X=x+i*4.5,Z=z+j*4.5,q=M.land.at(X,Z);if(!q||q[1]<60||Math.abs(q[0]-y[0])>1.5||M.objPrekaza(3,X,Z,0)||M.land.vDome(X,Z,2))ok=0}if(ok)n=[x,z]}if(!n)return null;const P=[];for(let i=0;i<22;i++)P.push({k:'test'+(1000+i),t:'obj',d:'objekt',p:M.upr.gps(n[0]-12+(i%6)*4.8,n[1]-8+Math.floor(i/6)*4.6),q:i,a:200});M.urob(P);M.T.x=n[0];M.T.z=n[1];M.P.d=27;M.P.pitch=.5;M.P.yaw=0;return n}"""));krok(pg,8);pg.add_style_tag(content='.e-top,.e-vr,.e-ob,.e-dole{display:none!important}');pg.evaluate("()=>MYTNED.kresli()");pg.screenshot(path=V+'predmety2.png',timeout=60000);pg.evaluate("()=>{const e=document.querySelector('[data-s=cas]');e.value=23;e.dispatchEvent(new Event('change',{bubbles:true}));for(let i=0;i<4;i++){MYTNED.krok(.05);MYTNED.kresli()}}");pg.screenshot(path=V+'predmety3.png',timeout=60000);pg.close()
    # hráč vidí zverejnené
    s=sorted({'%d_%d'%(u['p'][0]//500000,u['p'][1]//500000) for u in K});ST={k:[u for u in K if '%d_%d'%(u['p'][0]//500000,u['p'][1]//500000)==k] for k in s}
    pg=b.new_page(viewport={'width':1100,'height':620});pg.on('pageerror',lambda e:E.append(str(e)[:400]));pg.route('**/x/**',lambda r:r.fulfill(json=ST.get(r.request.url.split('/x/')[1].split('?')[0],[])));pg.add_init_script("let c;Object.defineProperty(window,'MYTN_CONFIG',{get(){return c},set(v){v.mapa={stv:%s,url:'/x/'};c=v}})"%json.dumps({k:1 for k in s}))
    pg.goto('http://127.0.0.1:8142/e.html?hrac#'+M+',60,0,0.8');pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=60000);pg.evaluate("([x,z])=>{MYTNED.T.x=x;MYTNED.T.z=z;MYTNED.P.d=26}",c);krok(pg);over('hráč vidí zverejnené objekty',len(L())==sum(u['t']=='obj' for u in K));over('hráč ich meniť nemôže',not pg.query_selector('[data-tab=sadit]'))
    print(E[:4]);print('OK' if ok and not E else 'CHYBA')
'''
exec(src)
