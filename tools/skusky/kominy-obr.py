#!/usr/bin/env python3
"""Červené svetlá komínov na obrázku: to isté miesto cez deň, za šera a v noci, v okamihu, keď svetlo svieti. Spočíta aj svetlá v okolí a kreslenia.
Použitie: CHROME=… python3 tools/skusky/kominy-obr.py výstup šírka,dĺžka [diaľka] [sklon] [otočenie] [výška bodu, na ktorý sa pozerá] ; vznikne výstup-poludnie.jpg, výstup-vecer.jpg a výstup-noc.jpg; iné hodiny: CASY=21,23"""
import os, sys, base64
T = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); KOR = os.environ.get('KOR') or os.path.dirname(T); von, mi = sys.argv[1:3]; d, sk, ot, hy = (list(map(float, sys.argv[3:7])) + [500, 0.25, 0, 50][len(sys.argv) - 3:])[:4]; la, lo = map(float, mi.split(','))
src = open(T + '/kontrola.py').read().split('S = json.load')[0].replace('width:300px;height:200px', 'position:fixed;inset:0'); sys.argv = ['x', von]; __file__ = KOR + '/tools/kontrola.py'; exec(src)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), proxy={'server': PX, 'bypass': '127.0.0.1'} if PX else None, args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    pg = b.new_context(viewport={'width': 1280, 'height': 760}, ignore_https_errors=True).new_page(); pg.on('pageerror', lambda e: print('CHYBA', e)); pg.goto(f'http://127.0.0.1:{P}/e.html#{la},{lo},{d},0,1.5'); pg.wait_for_function('window.MYTNED&&MYTNED.ready', timeout=90000)
    pg.evaluate("([d,p,y])=>{const M=MYTNED;Object.assign(M.P,{d,pitch:p,yaw:y});M.rozsah=900;for(const k of ['premavka','ludia','zvierata'])M.V[k].on=false;const s=document.createElement('style');s.textContent='#mytn-editor>*:not(canvas){visibility:hidden}';document.head.append(s)}", [d, sk, ot])
    for k in range(60):
        if pg.evaluate("()=>{const M=MYTNED,t=performance.now();while(performance.now()-t<700)M.krok(0.05);return M.land.miss}") == 0 and k > 20: break
        pg.wait_for_timeout(200)
    for m, h in [(c, c) for c in os.environ['CASY'].split(',')] if 'CASY' in os.environ else (('poludnie', 'pol'), ('vecer', 'vecer'), ('noc', 'noc')):
        pg.evaluate("(h)=>{const s=document.querySelector(+h>=0?'[data-s=cas]':'[data-s=cast]');s.value=h;s.dispatchEvent(new Event('change',{bubbles:true}))}", h)
        for k in range(4): pg.evaluate("()=>{const t=performance.now();while(performance.now()-t<700)MYTNED.krok(0.05)}"); pg.wait_for_timeout(200)
        u = pg.evaluate("""(hy)=>{const M=MYTNED;let u=null,n=0,m=0;M.land.scene.traverse(o=>{if(o.name==='vystrazne'&&o.visible){u=o.material.uniforms;n+=o.userData.L.length;m++}});
          for(let i=0;u&&i<80&&Math.abs(u.uT.value/2%1-0.25)>0.03;i++)M.krok(0.05);const y=M.T.y;M.T.y+=hy;M.krok(0.001);M.kresli();const c=document.querySelector('#mytn-editor canvas');return [c.toDataURL('image/jpeg',0.92),{svetla:n,siete:m,noc:u&&u.uNight.value,hod:M.sky.hour}]}""", hy)
        print(m, u[1]); open(von + '-' + m + '.jpg', 'wb').write(base64.b64decode(u[0].split(',')[1]))
    b.close()
