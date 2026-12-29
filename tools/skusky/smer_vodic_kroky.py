# kroky skúšky smer.py KROKY=smer_vodic_kroky: A naozaj jazdí klávesmi, B ho pozerá a kliká; A zastaví, prehodí smer a cúva
RUS = os.environ.get('RUSEN', '742'); ST = os.environ.get('STANICA', 'Bratislava hlavná stanica'); VOZ = [v for v in os.environ.get('VOZ', '').split(',') if v]
def st(pg): return pg.evaluate("()=>{const S=MYTN.S,t=[...document.querySelectorAll('.mt-toast')].map(t=>t.textContent).join(' ');return {v:+(S.v*3.6).toFixed(2),rev:S.rev,flip:S.flip,power:S.power,brake:S.brake,cyl:+S.cyl.toFixed(1),emerg:!!S.emerg,start:!!S.start,sklon:+(1000*(S.grade||0)).toFixed(1),toast:t.slice(0,130)}}")
def k(pg, *K):
    for x in K: pg.keyboard.press(x); pg.wait_for_timeout(60)
def pis(co): print(co, st(A), flush=True)
def caka(js, s=60):
    for _ in range(s * 2):
        if A.evaluate(js): return True
        A.wait_for_timeout(500)
    print('  NEDOČKAL', js); return False
A = hrac(1); i = A.evaluate("(n)=>MYTN.net.stations.findIndex(s=>s.name===n)", ST); print('stanica', i)
if i >= 0: A.evaluate("(i)=>MYTN.choose&&MYTN.choose(i)", i); A.wait_for_timeout(1500)
cak(A, "MYTN.S.ready"); A.evaluate("([id,voz])=>{const a=document.querySelector('[data-m=rusen]');a.value=id;a.dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('[data-m=go]').click()}", [RUS, VOZ]); cak(A, "MYTN.S.run&&MYTN.S.ready")
# 0. rušeň sa spúšťa celým postupom; po kroku „smer“ ho musí vedieť prehodiť aj pred prvým rozbehnutím
A.evaluate("()=>{const M=MYTN,st=M.start;M.S.sit=0;M.S.view=0;M.S.plne=1;M.online.ukaz=1;(e=>e&&(e.parentNode.hidden=true))(document.querySelector('.mt-pom'));if(!st.k)st.zacni(M.depo.h.model());for(let i=0;i<4000&&st.k&&st.k.druh!=='odchod';i++){if(st.k.druh==='brzda')M.S.brake=6;st.odp=1;st.urob();M.S.cyl=Math.min(2.4,M.S.cyl+.05);st.krok(.1)}}"); print('krok spúšťania:', A.evaluate("MYTN.start.k&&[MYTN.start.k.druh,MYTN.start.k.nazov]")); pis('A spustil rušeň')
k(A, 'KeyR'); pis('   R pred prvým rozbehnutím'); print('   klik na páku:', A.evaluate("()=>{const a=MYTN.S.rev;MYTN.prv.klik('smer');return a!==MYTN.S.rev?'prehodil':'NEPREHODIL'}")); A.evaluate("()=>{MYTN.S.rev=1}")
A.evaluate("()=>{MYTN.S.power=0;MYTN.S.brake=0}"); A.wait_for_timeout(9000); pis('   odbrzdené, bez ťahu'); k(A, *['KeyS'] * 9); caka("MYTN.S.v===0", 20); k(A, 'KeyR'); pis('   znova stojí a R')
A.evaluate("(voz)=>{const M=MYTN;M.S.rev=1;M.start.preskoc();M.S.sit=0;M.S.view=0;M.S.plne=1;M.online.ukaz=1;(e=>e&&(e.parentNode.hidden=true))(document.querySelector('.mt-pom'));if(voz.length){M.vlak.set(voz,M.spec());M.vlak.ids=null}}", VOZ); A.wait_for_timeout(800); pis('A pripravený')
B = hrac(2); B.evaluate("()=>MYTN.online.otvor()"); cak(B, "MYTN.online.hraci.some(h=>h.id===1)"); B.evaluate("()=>{MYTN.online.sledujHraca(1)}"); cak(B, "MYTN.S.sleduj===1&&MYTN.S.run"); B.evaluate("()=>{MYTN.act.view(0);MYTN.S.view=0;MYTN.S.sit=0}")
for kolo in (1, 2):
    k(A, *['KeyW'] * 16); caka("Math.abs(MYTN.S.v)>2.2"); pis(f'{kolo}. A ide'); k(A, *['KeyS'] * 10); k(A, 'KeyR'); pis('   R za jazdy'); k(A, *['KeyS'] * 8); caka("MYTN.S.v===0"); pis('   A stojí')
    B.evaluate("()=>{MYTN.act.rev();MYTN.prv.klik('smer')}"); A.wait_for_timeout(1500); pis('   po klikaní B'); k(A, 'KeyR'); pis('   R v stoji'); A.wait_for_timeout(2500); pis('   o chvíľu')
# ako vie hráč páku chytiť: klik, klik s trasením ruky, ťahanie; a pomalé rozbehnutie na svahu, keď tachometer ukazuje 0
def mys(posun, kroky=4):
    q = A.evaluate("()=>{const M=MYTN,C=M.cab,L=C.levers[M.prv.strana()].rev,c=M.cabCam;const p=L.localToWorld(L.position.clone().set(0,L.userData.len||.18,0)),e=c.position,s=M.prv.strana()?Math.PI:0,dx=p.x-e.x,dy=p.y-e.y,dz=p.z-e.z;M.look.yaw=Math.atan2(-dx,-dz)-s;M.look.pitch=Math.atan2(dy,Math.hypot(dx,dz));M.draw();M.step(.001);M.draw();const n=p.project(c),r=document.querySelector('.mt-cv').getBoundingClientRect();return [r.left+(n.x+1)/2*r.width,r.top+(1-n.y)/2*r.height]}")
    a = A.evaluate("MYTN.S.rev"); nad = A.evaluate("([x,y])=>{const e=document.elementFromPoint(x,y),r=e.getBoundingClientRect();return [e.className,(e.closest('[class^=mt-]')||{}).className,MYTN.prv.najdi((x-r.left)/r.width*2-1,1-(y-r.top)/r.height*2),MYTN.S.view,MYTN.S.sit]}", q); A.mouse.move(*q); A.mouse.down()
    if posun: A.mouse.move(q[0], q[1] + posun, steps=kroky)
    A.mouse.up(); A.wait_for_timeout(200); b = A.evaluate("MYTN.S.rev"); print(f'myš, pohyb {posun} bodov:', 'prehodil' if a != b else 'NEPREHODIL', q, nad, flush=True)
A.set_viewport_size({'width': 1366, 'height': 768}); A.evaluate("(e=>e&&(e.style.display='none'))(document.querySelector('.mt-skb'))"); k(A, *['KeyS'] * 14); caka("MYTN.S.v===0"); [mys(n) for n in (0, 3, 6, 9, 40)]
