"""Map editor ako správca: myšou vyznačí plochu bez stromov, overí ju, zasadí v nej strom, vráti kroky späť a prečíta uložený koncept. Na server nič neposiela.
python3 tools/skusky/plocha.py [šírka,dĺžka] ; posledný riadok má byť OK. Obrázky plocha0 až plocha2.png, koncept plocha.json."""
import os,sys,json;T=os.path.dirname(os.path.abspath(__file__));M=sys.argv[1] if len(sys.argv)>1 else '48.84457,17.51997';sys.argv=[sys.argv[0]]
src=open(T+'/pohlad.py').read().split("    for a in sys.argv[1:]:")[0].replace('8124','8141').replace("'spravca':False","'spravca':True")
src+='''
    pg=b.new_page(viewport={'width':1100,'height':620});E=[];U=[];pg.on('pageerror',lambda e:E.append(str(e)[:400]))
    def api(r):
        if r.request.method=='POST': U.append(json.loads(r.request.post_data));return r.fulfill(json={'rev':len(U)})
        r.fulfill(json={'stv':{}})
    pg.route('**/x**',api);pg.goto('http://127.0.0.1:8141/e.html#'+M+',220,0,1.5');pg.wait_for_function('window.MYTNED&&MYTNED.ready',timeout=60000)
    def krok(n=30):
        for i in range(n):
            m=pg.evaluate("()=>{const M=MYTNED,t=performance.now();M.land.lim=300;M.land.farUpdate=()=>{};M.land.vys.update=()=>{};for(const k of ['premavka','ludia','zvierata'])M.V[k].on=false;while(performance.now()-t<500){M.land.range=320;M.krok(0.05)}return M.land.miss}")
            if i>1 and m==0: break
        pg.evaluate("()=>{for(let i=0;i<6;i++)MYTNED.kresli()}")
    pocet="""(P)=>{const M=MYTNED,vn=(x,z)=>{let v=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>z)!==(P[j][1]>z)&&x<(P[j][0]-P[i][0])*(z-P[i][1])/(P[j][1]-P[i][1])+P[i][0])v=!v;return v};let a=0,k=0,o=0;for(const c of M.land.ch.values())for(const t of c.trees||[])if(vn(t[0],t[2])){if(t[7])k++;else a++}else o++;return [a,k,o]}"""
    ok=True;t0=time.time()
    def over(n,p):
        global ok;ok=ok and bool(p);print('áno' if p else 'NIE',n,round(time.time()-t0),'s',flush=True)
    print('načítané',round(time.time()-t0),flush=True);krok();print('postavené',round(time.time()-t0),flush=True)
    # pohľad na najhustejších 60 × 60 m v okolí
    pg.evaluate("()=>{const M=MYTNED,D=new Map();for(const c of M.land.ch.values())for(const t of c.trees||[]){if(Math.hypot(t[0]-M.T.x,t[2]-M.T.z)>200)continue;const k=Math.floor(t[0]/60)+','+Math.floor(t[2]/60);D.set(k,(D.get(k)||0)+1)}const k=[...D].sort((a,b)=>b[1]-a[1])[0][0].split(',');M.T.x=(+k[0]+.5)*60;M.T.z=(+k[1]+.5)*60}");krok()
    pg.screenshot(path=V+'plocha0.png',timeout=60000);pg.click('[data-tab=sadit]');pg.click('[data-sp=plocha]');R=[(380,180),(620,170),(660,420),(400,440)];P=[]
    for x,y in R:
        P.append(pg.evaluate("([x,y])=>{const z=MYTNED.naZemi(MYTNED.luc({clientX:x,clientY:y}));return [z.x,z.z]}",[x,y]));pg.mouse.move(x,y);pg.mouse.down();pg.mouse.up();time.sleep(.15)
    pred=pg.evaluate(pocet,P);pg.keyboard.press('Enter');krok();po=pg.evaluate(pocet,P);print('v ploche automatické, zasadené, mimo:',pred,po)
    over('pred tým tam stromy boli',pred[0]>20);over('v ploche nezostal automatický strom',po[0]==0);over('mimo plochy ostali',po[2]==pred[2]);pg.evaluate("()=>MYTNED.kresli()");pg.screenshot(path=V+'plocha1.png',timeout=60000)
    c=[sum(p[i] for p in P)/4 for i in (0,1)];pg.evaluate("([x,z])=>MYTNED.zasadJeden({x,z})",c);krok();q=pg.evaluate(pocet,P);over('zasadený strom v ploche ostal',q[:2]==[0,1]);pg.screenshot(path=V+'plocha2.png',timeout=60000)
    pg.click('[data-tab=upravy]');print(pg.inner_text('.e-ob')[:260].replace(chr(10),' | '))
    time.sleep(1.5);S_=[u for r in U for u in r['u'] if u['t']=='plocha'];over('koncept sa uložil',S_);json.dump(U[-1]['u'] if U else [],open(V+'plocha.json','w'))
    pg.evaluate("()=>{MYTNED.spat();MYTNED.spat()}");krok();z=pg.evaluate(pocet,P);print('po vrátení',z);over('po dvoch krokoch späť sú stromy ako predtým',z[0]==pred[0] and z[1]==0);print(E[:4]);print('OK' if ok and not E else 'CHYBA')
'''
exec(src)
