#!/usr/bin/env python3
"""Nesvieti voda v noci? Jas hladiny v strede obrazu a zeme vedľa nej v rôznych hodinách; voda nesmie byť za šera a v noci výrazne jasnejšia než okolie.
Použitie: CHROME=… python3 tools/skusky/voda-noc.py výstup šírka,dĺžka [diaľka] [sklon] [otočenie] [0] ; CASY=12,21 iné hodiny, VK=0 stupeň vody (0 Mobil až 3), VEDLA=0.5,0.8 miesto zeme na obraze (0 až 1), KOR=iná kópia hry"""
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
    if os.environ.get('VK'): pg.evaluate("(v)=>{MYTNED.land.voda(+v)}", os.environ['VK'])
    for h in os.environ.get('CASY', '12,17,18,19,20,21,22,23,4,5,6').split(','):
        pg.evaluate("(h)=>{const s=document.querySelector('[data-s=cas]');s.value=h;s.dispatchEvent(new Event('change',{bubbles:true}))}", h)
        for k in range(3): pg.evaluate("()=>{const t=performance.now();while(performance.now()-t<600)MYTNED.krok(0.05)}"); pg.wait_for_timeout(100)
        u = pg.evaluate("""()=>{const M=MYTNED,S=M.sky,l=(c)=>0.21*c.r+0.72*c.g+0.07*c.b;M.krok(0.001);M.kresli();const c=document.querySelector('#mytn-editor canvas'),k=document.createElement('canvas');k.width=c.width;k.height=c.height;const g=k.getContext('2d');g.drawImage(c,0,0);
          const pr=(x,y,r)=>{const d=g.getImageData(x*c.width-r|0,y*c.height-r|0,2*r,2*r).data,o=[0,0,0];for(let i=0;i<d.length;i+=4)for(let j=0;j<3;j++)o[j]+=d[i+j]*4/d.length;return o.map(Math.round)};
          return [c.toDataURL('image/jpeg',0.92),{noc:+S.night.toFixed(2),slnko:+(l(S.sun.color)*S.sun.intensity).toFixed(3),hore:+Math.max(0,S.dir.y).toFixed(2),obloha:+(l(S.hemi.color)*S.hemi.intensity).toFixed(3),hor:+l(S.u.hor.value).toFixed(3),zen:+l(S.u.zen.value).toFixed(3),voda:pr(0.5,0.5,12),okolie:pr(VEDLA,12)}]}""".replace('VEDLA', os.environ.get('VEDLA', '0.5,0.8')))
        print(h, u[1], flush=True); open(von + '-' + h + '.jpg', 'wb').write(base64.b64decode(u[0].split(',')[1]))
    b.close()
