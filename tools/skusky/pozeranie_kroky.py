import base64
def foto(n):
    # programy karty sa pripravujú po častiach, kým nie sú hotové, obraz ostáva čierny
    d=pg.evaluate("async()=>{const M=MYTN;for(let i=0;i<150;i++){M.draw();await new Promise(r=>setTimeout(r,150));if(i>8&&!M.renderer.poslCaka)break}M.draw();return M.renderer.domElement.toDataURL('image/jpeg',.9)}"); open(V+n+'_3d.jpg','wb').write(base64.b64decode(d.split(',')[1])); pg.screenshot(path=V+n+'.png',timeout=100000)
pg.add_style_tag(content='#mytn-nac{display:none!important}')
pg.evaluate("()=>{let t=performance.now();setInterval(()=>{const n=performance.now(),d=Math.min(.3,(n-t)/1000);t=n;if(MYTN.S.ready)MYTN.step(d)},150)}")
stav('zac')
pg.evaluate("()=>{[...document.querySelectorAll('[data-m=go]')][0].click();}"); cak("MYTN.S.run"); pg.evaluate("()=>{MYTN.S.start=null;MYTN.S.v=8;MYTN.S.brake=0;MYTN.S.cyl=0}"); time.sleep(4); stav('vlastna jazda')
pg.evaluate("()=>MYTN.online.otvor()"); time.sleep(3)
print(pg.evaluate("()=>{const G=MYTN.graf,A=G.dnes().map(T=>({T,p:G.poloha(T)})).filter(q=>q.p&&!q.p.stoji&&q.p.v>12&&q.p.f<.6);window.TT=A[3].T;MYTN.online.vyberVlak(TT.id);return [A.length,TT.cislo,A[3].p]}"))
time.sleep(1); pg.screenshot(path=V+'p1.png',timeout=100000)
pg.click('.mt-mapa .main[data-a=pozriv]'); cak("MYTN.S.sleduj==='gvd'"); time.sleep(12); stav('pozera'); foto('p2')
for i in range(3): time.sleep(5); stav('ide'); print(pg.evaluate("()=>{const p=MYTN.graf.poloha(TT);return [p.x,p.y,p.v]}"))
foto('p3')
pg.evaluate("document.querySelector('.mt-cp button').click()"); cak("!MYTN.S.sleduj&&MYTN.S.run"); time.sleep(5); stav('naspat'); foto('p4')
# online vlastny vlak: pozerat a vratit sa
pg.evaluate("()=>{const O=MYTN.online;MYTN.S.v=0;O.prevezmi(MYTN.graf.dnes().map(T=>({T,p:MYTN.graf.poloha(T)})).filter(q=>q.p&&q.p.i<q.T.Z.length-3)[2].T.id).catch(e=>console.error('P '+e.message))}")
cak("MYTN.S.run&&MYTN.S.online&&MYTN.online.cp"); time.sleep(4); stav('online'); print(pg.evaluate("[MYTN.online.cp.cislo,MYTN.online.cp.gvd]")); IZ[0]=pg.evaluate("MYTN.online.cp.body[0].gi"); print("zastávka",IZ[0])
pg.evaluate("()=>{MYTN.online.otvor();const G=MYTN.graf,A=G.dnes().map(T=>({T,p:G.poloha(T)})).filter(q=>q.p&&!q.p.stoji&&q.p.v>12&&q.p.f<.6);MYTN.online.sledujVlak(A[5].T.id)}")
cak("MYTN.S.sleduj==='gvd'"); time.sleep(8); stav('pozera2'); foto('p5')
pg.evaluate("document.querySelector('.mt-cp button').click()"); cak("!MYTN.S.sleduj&&MYTN.S.run"); time.sleep(4); stav('naspat2'); print(pg.evaluate("(()=>{const c=MYTN.online.cp;return c&&[c.cislo,c.body[0].gi,c.hotovo||0,c.i,MYTN.online.meno(c.body[0].st)]})()"))
# koniec bez vlastnej jazdy
pg.evaluate("()=>{MYTN.S.run=false;MYTN.S.online=false;MYTN.S.plne=0;MYTN.online.stop();const G=MYTN.graf,A=G.dnes().map(T=>({T,p:G.poloha(T)})).filter(q=>q.p&&!q.p.stoji);MYTN.online.sledujVlak(A[1].T.id)}")
cak("MYTN.S.sleduj==='gvd'"); time.sleep(4); stav('pozera3'); pg.evaluate("()=>{const p=MYTN.graf.poloha.bind(MYTN.graf);MYTN.graf.poloha=(T,n)=>T.id===MYTN.S.gvd?null:p(T,n)}"); cak("!MYTN.S.sleduj&&MYTN.S.ready"); time.sleep(3); stav('koniec'); pg.screenshot(path=V+'p6.png',timeout=100000)
