#!/usr/bin/env python3
"""Obrázok miesta v krajine cez stránku Map editora bez jeho okien, na porovnanie pred a po zmene.
Použitie: CHROME=… python3 tools/skusky/miesto-obr.py výstup.jpg šírka,dĺžka [diaľka] [sklon] [otočenie] ; ROK=jar|leto|jesen|zima; KOR=priečinok inej kópie hry (napríklad git worktree starej verzie)"""
import os, sys
T = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); KOR = os.environ.get('KOR') or os.path.dirname(T); von, mi = sys.argv[1:3]; d, sk, ot = (list(map(float, sys.argv[3:6])) + [60, 0.25, 0][len(sys.argv) - 3:])[:3]; la, lo = map(float, mi.split(','))
src = open(T + '/kontrola.py').read().split('S = json.load')[0].replace('width:300px;height:200px', 'position:fixed;inset:0'); sys.argv = ['x', von]; __file__ = KOR + '/tools/kontrola.py'; exec(src)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), proxy={'server': PX, 'bypass': '127.0.0.1'} if PX else None, args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    pg = b.new_context(viewport={'width': 1000, 'height': 620}, ignore_https_errors=True).new_page(); pg.goto(f'http://127.0.0.1:{P}/e.html#{la},{lo},{d},0,1.5'); pg.wait_for_function('window.MYTNED&&MYTNED.ready', timeout=90000)
    pg.evaluate("([d,p,y])=>{const M=MYTNED;Object.assign(M.P,{d,pitch:p,yaw:y});M.rozsah=900;for(const k of ['premavka','ludia','zvierata'])M.V[k].on=false;const s=document.createElement('style');s.textContent='#mytn-editor>*:not(canvas){display:none!important}';document.head.append(s)}", [d, sk, ot])
    if os.environ.get('ROK'): pg.evaluate("(r)=>{const o=[...document.querySelectorAll('#mytn-editor select')].find((q)=>[...q.options].some((e)=>e.value===r));o.value=r;o.dispatchEvent(new Event('change',{bubbles:true}));if(o.onchange)o.onchange()}", os.environ['ROK'])
    for k in range(40):
        if pg.evaluate("()=>{const M=MYTNED,t=performance.now();while(performance.now()-t<700)M.krok(0.05);return M.land.miss}") == 0 and k > 14: break
        pg.wait_for_timeout(200)
    pg.wait_for_timeout(2500); u = pg.evaluate("()=>{const M=MYTNED,c=document.querySelector('#mytn-editor canvas');M.krok(0.05);M.kresli();return [c.toDataURL('image/jpeg',0.9),c.width,c.height,M.P.d,M.T.x]}"); print(u[1:]); import base64; open(von, 'wb').write(base64.b64decode(u[0].split(',')[1])); b.close()
