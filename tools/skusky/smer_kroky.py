# kroky skúšky smer.py: A = hráč 1 vedie rušeň, B = hráč 2 jeho jazdu pozerá a skúša v kabíne prehodiť smer
def tlac(pg, kde):
    pg.evaluate("(e=>e&&(e.parentNode.hidden=true))(document.querySelector('.mt-pom'))")
    # skutočná myš na páke smeru; najprv sa hráč na páku pozrie
    q = pg.evaluate("""()=>{const M=MYTN,C=M.cab,L=C.levers[M.prv.strana()].rev,k=M.cabCam,p=L.localToWorld(L.position.clone().set(0,L.userData.len||.18,0)),e=k.position,dx=p.x-e.x,dy=p.y-e.y,dz=p.z-e.z,s=M.prv.strana()?Math.PI:0;M.look.yaw=Math.atan2(-dx,-dz)-s;M.look.pitch=Math.atan2(dy,Math.hypot(dx,dz));M.draw();M.step(.001);M.draw();
      const n=p.clone().project(k),r=document.querySelector('.mt-cv').getBoundingClientRect();return [r.left+(n.x+1)/2*r.width,r.top+(1-n.y)/2*r.height,M.prv.najdi(n.x,n.y)]}""")
    pg.evaluate("document.querySelectorAll('.mt-toast').forEach(t=>t.textContent='')"); pg.evaluate("()=>{const M=MYTN;clearInterval(M._z);M.S._r=[];M._z=setInterval(()=>M.S._r.push(M.S.rev),15)}")
    pg.mouse.move(q[0], q[1]); pg.mouse.down(); pg.mouse.up(); h1 = pg.evaluate("[...document.querySelectorAll('.mt-toast')].map(t=>t.textContent).join(' ')"); pg.wait_for_timeout(900)
    print(kde, '| pod myšou:', q[2], '| klik píše:', h1, '| smer po kliku:', pg.evaluate("[...new Set(MYTN.S._r)].join()+' -> '+MYTN.S.rev"), flush=True)
    pg.evaluate("document.querySelectorAll('.mt-toast').forEach(t=>t.textContent='')"); r = pg.evaluate("MYTN.S.rev"); pg.keyboard.press(KLAV); pg.wait_for_timeout(500); print('   kláves:', pg.evaluate("[...document.querySelectorAll('.mt-toast')].map(t=>t.textContent).join(' ')") or '(nič)', '| smer', r, '->', pg.evaluate("MYTN.S.rev"), flush=True)
KLAV = os.environ.get('KLAV', 'KeyR'); RUS = os.environ.get('RUSEN', '742')
A = hrac(1); A.evaluate("(id)=>{const a=document.querySelector('[data-m=rusen]');a.value=id;a.dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('[data-m=go]').click()}", RUS); cak(A, "MYTN.S.run&&MYTN.S.ready")
A.evaluate("()=>{const M=MYTN;M.start.preskoc();M.S.start=null;M.S.sit=0;M.S.view=0;M.S.brake=10;M.S.v=0;M.S.plne=1;M.online.ukaz=1}"); A.wait_for_timeout(1500); tlac(A, 'A vedie, stojí'); A.evaluate("()=>{MYTN.S.rev=1;MYTN.S.brake=0;MYTN.S.cyl=0;window.J=setInterval(()=>{MYTN.S.v=.55},20)}"); A.wait_for_timeout(600); tlac(A, 'A vedie, ide 2 km/h')
B = hrac(2); B.evaluate("()=>MYTN.online.otvor()"); cak(B, "MYTN.online.hraci.some(h=>h.id===1)"); B.evaluate("()=>{MYTN.online.sledujHraca(1)}"); cak(B, "MYTN.S.sleduj===1&&MYTN.S.run"); B.evaluate("()=>{MYTN.act.view(0);MYTN.S.view=0;MYTN.S.sit=0}"); B.wait_for_timeout(3000); B.evaluate("()=>MYTN.nac.zavri()")  # klávesy platia až po obrazovke načítania, tá v pomalom prehliadači ostáva
print('panel:', B.evaluate("document.querySelector('.mt-cp').innerText"), '| rušeň', B.evaluate("MYTN.cab&&MYTN.S.sleduj")); tlac(B, 'B pozerá, vlak ide'); A.evaluate("()=>{clearInterval(J);MYTN.S.v=0;MYTN.S.brake=10}"); B.wait_for_timeout(5000); tlac(B, 'B pozerá, vlak stojí'); foto(B, 'smer')
# ťahanie páky ťahu a kláves W pri pozeraní: nič nezmenia, len povedia prečo
q = B.evaluate("""()=>{const M=MYTN,s=[];for(let i=-60;i<60;i++)for(let j=-60;j<60;j++)if(M.prv.najdi(i/60,j/60)==='tah')s.push([i/60,j/60]);if(!s.length)return null;const c=s[s.length>>1],r=document.querySelector('.mt-cv').getBoundingClientRect();return [r.left+(c[0]+1)/2*r.width,r.top+(1-c[1])/2*r.height]}""")
vypis = "[...document.querySelectorAll('.mt-toast')].map(t=>t.textContent).join(' ')"; zmaz = "document.querySelectorAll('.mt-toast').forEach(t=>t.textContent='')"
if q:
    B.evaluate("()=>{const d=MYTN.dot||{};window.TAH=0;const S=MYTN.S;let p=S.power;Object.defineProperty(S,'power',{get:()=>p,set:v=>{if(v!==p)TAH++;p=v},configurable:true})}"); B.evaluate(zmaz)
    B.mouse.move(*q); B.mouse.down(); B.mouse.move(q[0], q[1] - 60, steps=6); t = B.evaluate(vypis); B.mouse.up(); print('ťahanie páky ťahu:', t or '(nič)', '| zmien ťahu', B.evaluate('TAH'), flush=True)
else: print('páku ťahu nevidno')
B.evaluate(zmaz); B.keyboard.press('ArrowUp'); print('šípka hore:', B.evaluate(vypis) or '(nič)')

