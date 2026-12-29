# kroky skúšky spoluhraci.py: A = hráč 1 s osobným vlakom, B = hráč 2
A = hrac(1)
START = "(voz)=>{const M=MYTN;[...document.querySelectorAll('[data-m=go]')][0].click();M.vlak.set(voz,M.spec());M.vlak.ids=null;M.vlak.P=[M.vlak.P[M.vlak.P.length-1]];M.vlak.place({e:M.S.front.e,s:M.S.front.s,d:M.S.front.d},1);M.S.start=null;M.S.v=0}"
A.evaluate(START, ['BMP', 'B', 'BDS']); cak(A, "MYTN.S.run")
B = hrac(2); B.evaluate(START, []); cak(B, "MYTN.S.run"); B.evaluate("()=>{MYTN.S.v=0;MYTN.S.brake=10}")
def stav(pg, id): return pg.evaluate("(id)=>{const g=MYTN.spoluhr.P.get(id);if(!g)return null;const w=g.G.getWorldPosition(new MYTN.stierace.T.Vector3());return {vidno:g.G.visible&&!!g.G.parent,poloha:g.T.findIndex(m=>m&&m.visible),l:[g.x,g.y,g.z].map(n=>+n.toFixed(2)),svet:[w.x,w.y,w.z].map(n=>+n.toFixed(2)),O:!!g.O,dnu:g.G.parent!==g.O&&!!g.O}}", id)
def je(n, pod, *co): print(n, *co, flush=True); pod or zly(n)
# 1. rušňovodič sedí na stanovišti: nič navyše, figúrka na sedadle
cak(B, "MYTN.online.duchovia.has(1)&&MYTN.online.duchovia.get(1).L.body.visible"); B.wait_for_timeout(1500)
je('A vedie, postavu nemá', stav(B, 1) is None and B.evaluate("MYTN.online.duchovia.get(1).L.vodic.visible"))
if os.environ.get('CAST') != 'rusen': # CAST=rusen preskočí vozne
    # 2. A vstane a je vo vozni 1
    A.evaluate("()=>{const M=MYTN;M.S.sit=-1;M.S.view=0;M.vlak.vstup(1);M.S.wx=0;M.S.wz=2;M.look.yaw=.3}"); cak(B, "MYTN.spoluhr.P.has(1)", 20); B.wait_for_timeout(4000)
    s = stav(B, 1); print(D[1][1]['pes']); je('A stojí vo vozni', s and s['O'] and s['poloha'] == 0 and abs(s['l'][2] - 2) < .2, s); je('sedadlo rušňovodiča je prázdne', not B.evaluate("MYTN.online.duchovia.get(1).L.vodic.visible"))
    # 3. A si sadne
    A.evaluate("()=>{const M=MYTN,q=M.vlak.volne(0,2)||M.vlak.voz[0].seats.find(s=>!s.plne);M.S.ws=q}"); B.wait_for_timeout(5000); s = stav(B, 1); je('A sedí', s and s['poloha'] == 1, s, D[1][1]['pes'])
    # 4. B nastúpi do toho istého vozňa a vidia sa navzájom
    B.evaluate("()=>{const M=MYTN,g=M.online.duchovia.get(1),P=M.peso,p=g.V.voz[0].G.position;P.on=true;P.vo=null;P.vonku();P.x=p.x;P.y=p.y;P.z=p.z;P.L=P.vozidla();const q=P.L.find(k=>k.typ==='hrac'&&k.car===1);P.vojdi(q,4,{x:1,z:4});P.vo.x=0;P.vo.z=5;M.look.yaw=0;M.look.pitch=-.1}")
    cak(A, "MYTN.spoluhr.P.has(2)", 20); A.wait_for_timeout(5000); s = stav(A, 2); je('A vidí B vo vozni', s and s['dnu'] and abs(s['l'][2] - 5) < .3, s, D[2][1]['pes']); s = stav(B, 1); je('B vidí A zvnútra', s and s['dnu'], s)
    A.evaluate("()=>{const M=MYTN,w=M.S.ws;M.S.ws=null;M.S.wx=0;M.S.wz=1;M.look.yaw=Math.PI;M.look.pitch=-.1}"); B.wait_for_timeout(4000); foto(B, 'B_vidi_A_vo_vozni'); foto(A, 'A_vidi_B_vo_vozni')
    A.evaluate("()=>{const M=MYTN;M.S.ws=M.vlak.voz[0].seats.filter(s=>!s.plne&&s.z<3&&s.z>-3)[0]||null}"); B.wait_for_timeout(5000); s = stav(B, 1); print('sedadlo', s, D[1][1]['pes']); foto(B, 'B_vidi_A_sediet')
    # 5. vlak ide: postava ostáva na tom istom mieste vo vozni
    A.evaluate("()=>{const M=MYTN;M.S.ws=null;M.S.wx=0;M.S.wz=1;M.S.brake=0;M.S.cyl=0;M.S.v=15;clearInterval(CAS);window.CAS=setInterval(()=>{M.S.v=15;M.S.cyl=0;M.S.brake=0;M.step(.1)},100)}"); B.wait_for_timeout(5000)
    L = [stav(B, 1) for _ in range(6) if not B.wait_for_timeout(500)]; je('počas jazdy sa vo vozni nehýbe', all(q and abs(q['l'][2] - 1) < .3 and abs(q['l'][0]) < .3 for q in L), [q and q['l'] for q in L], 'svet', [q and q['svet'][0] for q in L], 'A', A.evaluate("[MYTN.S.v,MYTN.loko.x]"), 'B vo vlaku', B.evaluate("!!MYTN.peso.vo"))
    A.evaluate("()=>{const M=MYTN;clearInterval(CAS);window.CAS=setInterval(()=>{M.S.v=0;M.S.brake=10;M.step(.1)},100)}"); B.wait_for_timeout(5000)
    # 6. do druhého vozňa a do rušňa
    A.evaluate("()=>{const M=MYTN;M.vlak.vstup(2);M.S.wz=-8}"); B.wait_for_timeout(9000); s = stav(B, 1); je('A prešiel do druhého vozňa', s and s['O'] and abs(s['l'][2] + 8) < .4, s)
    A.evaluate("()=>{const M=MYTN;M.vlak.vstup(0);const s=M.cab.standAt[0];M.S.wx=s.x;M.S.wz=s.z}"); B.wait_for_timeout(9000); s = stav(B, 1); je('A stojí v rušni', s and D[1][1]['pes'][5] == 0, s, D[1][1]['pes'])
# 7. B je hosť v rušni, ktorý vedie A
B.evaluate("()=>{const M=MYTN,P=M.peso;if(P.vo)P.opust();P.on=true;P.vonku();const g=M.online.duchovia.get(1);P.y=g.L.body.position.y;P.x=g.L.body.position.x;P.z=g.L.body.position.z;P.L=P.vozidla();const q=P.L.find(k=>k.typ==='hrac'&&k.lok);P.vojdi(q,0)}"); A.evaluate("()=>{const M=MYTN;M.S.sit=0;M.look.yaw=2.6;M.look.pitch=-.1}"); A.wait_for_timeout(5000); s = stav(A, 2); je('B je u A v rušni', s and s['dnu'], s, D[2][1]['pes']); foto(A, 'A_vidi_B_v_rusni')
B.wait_for_timeout(2000); je('A opäť vedie, postava zmizla', stav(B, 1) is None and B.evaluate("MYTN.online.duchovia.get(1).L.vodic.visible"))
# 8. B vystúpi, A ho vidí vonku
B.evaluate("()=>MYTN.peso.vystup()"); A.wait_for_timeout(5000); s = stav(A, 2); zem = A.evaluate("([x,y,z])=>[MYTN.peso.podlaha(x,z,MYTN.loko.y+1),MYTN.loko.y]", s['svet']) if s else [0]; je('A vidí B vonku', s and not s['O'] and abs(s['svet'][1] - zem[0]) < .4, s, 'zem a koľaj', zem, D[2][1]['pes'])
A.evaluate("()=>{const M=MYTN,g=M.spoluhr.P.get(2).G.position,P=M.peso;P.on=true;P.vo=null;P.vonku();P.tretia=0;P.x=g.x+2.5;P.z=g.z+2.5;P.y=P.oko=g.y;P.drzY=1e9;M.look.yaw=Math.atan2(2.5,2.5);M.look.pitch=-.15}"); foto(A, 'B_vonku')
