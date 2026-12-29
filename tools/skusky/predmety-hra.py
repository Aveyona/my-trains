"""Zverejnené drobné objekty z Map editora v hre: pri každej stanici sú štyri skúšobné a skript overí, že ich hra pri začiatku nakreslila. python3 tools/skusky/predmety-hra.py ; posledný riadok má byť OK."""
import os,json;T=os.path.dirname(os.path.abspath(__file__))
src=open(T+'/hra.py').read().split("    pg.goto(")[0].replace('8126','8143')
src+='''
    I=json.load(open(R+'/assets/siet/index.json'));ST={}
    for i,s in enumerate(I['st']):
        for j,(q,dx) in enumerate(((0,0),(4,600),(8,1200),(11,1800))):
            p=[s[1]+dx,s[2]+900];ST.setdefault('%d_%d'%(p[0]//500000,p[1]//500000),[]).append({'k':'t%05d%d'%(i,j),'t':'obj','d':'objekt','p':p,'q':q,'a':450,'st':s[0]})
    pg.route('**/x/**',lambda r:r.fulfill(json=ST.get(r.request.url.split('/x/')[1].split('?')[0],[])));pg.add_init_script("let c;Object.defineProperty(window,'MYTN_CONFIG',{get(){return c},set(v){v.mapa={stv:%s,url:'/x/'};c=v}})"%json.dumps({k:1 for k in ST}))
    pg.goto('http://127.0.0.1:8143/e.html');N=[]
    for i in range(80):
        time.sleep(1);pg.evaluate("()=>{if(window.MYTN&&MYTN.S.ready&&!window.KR){window.KR=1;let t=performance.now();setInterval(()=>{const n=performance.now(),d=Math.min(.3,(n-t)/1000);t=n;MYTN.step(d)},120)}}");N=pg.evaluate("()=>window.MYTN&&MYTN.drobne?[MYTN.drobne.L.length,[...MYTN.drobne.M.values()].map(m=>m.G&&m.G.children.length),MYTN.drobne.L.slice(0,4).map(q=>+q.y.toFixed(2))]:null")
        if N and N[0]>=4: break
    pg.evaluate('async()=>{const M=MYTN;for(let i=0;i<40;i++){M.draw();await new Promise(r=>setTimeout(r,100));if(i>8&&!M.renderer.poslCaka)break}}');print('stav',pg.evaluate("()=>{const M=window.MYTN;return M?[M.S.ready,M.S.run,M.cestujuci.world.up.O.size,M.cestujuci.world.land.ch.size,!!M.cestujuci.world.net.raw]:0}"));pg.screenshot(path=V+'predmety-hra.png',timeout=60000);print(i,'s, nakreslené:',N);print(E[:5]);print('OK' if N and N[0]>=4 and not E else 'CHYBA')
'''
exec(src)
