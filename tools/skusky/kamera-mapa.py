"""Obrázky ktoréhokoľvek miesta na mape bez ovládacích prvkov: python3 tools/skusky/kamera-mapa.py <predpona> <pohľad> šírka,dĺžka [šírka,dĺžka …]
pohľad = x_y_výška_kamX_kamY_kamVýška v metroch od miesta (x na východ, y na sever, výška nad terénom), viac pohľadov cez čiarku, napr. -120_-210_75_60_0_10
KOREN = iná kópia hry (porovnanie pred a po), CHROME ako v hra.py. Treba zostavenú hru. Na načítanie používa tunely.py."""
import os, sys
os.environ['O'], os.environ['M'] = sys.argv[1], sys.argv[2]; sys.argv = [sys.argv[0], '/tmp/kamera-mapa.json'] + sys.argv[3:]
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tunely.py')).read()
JS2=r"""async([mode,hod])=>{const M=MYTNED,L=M.land,T=M.T,cc=M.cam,V=cc.position.constructor;const [e,n,u,te,tn,tu]=mode.split('_').map(Number),h=(L.at(T.x,T.z)||[T.y||0])[0];
cc.position.copy(new V(T.x+e,h+u,T.z-n));cc.up.set(0,1,0);cc.lookAt(new V(T.x+te,h+tu,T.z-tn));cc.fov=55;cc.near=.5;cc.updateProjectionMatrix();cc.updateMatrix();cc.PM=cc.matrix.clone();cc.updateMatrixWorld=function(){this.matrixWorld.copy(this.PM);this.matrixWorldInverse.copy(this.PM).invert()};cc.updateMatrixWorld();for(const e of document.querySelectorAll('#mytn-editor *'))if(e.tagName!=='CANVAS'&&!e.querySelector('canvas'))e.style.visibility='hidden';for(let i=0;i<9;i++){M.kresli();await new Promise(r=>setTimeout(r,60))}return 1}"""
src=src.replace("k, o = pg.evaluate(JS)","""k,o=0,[]
                    for i in range(25): pg.evaluate('()=>{const M=MYTNED,t=performance.now();while(performance.now()-t<600)M.krok(0.05)}')
                    for md in os.environ.get('M','von,von2').split(','):
                        (pg.evaluate(JS2,[md,float(os.environ['HOD']) if os.environ.get('HOD') else None])); pg.screenshot(path=f"{os.environ['O']}-{MI.index(q) if q in MI else q[2]}-{md}.jpg",type='jpeg',quality=85)""").replace("'width': 160, 'height': 100","'width': 1100, 'height': 620").replace("MI = [[float(v) for v in a.split(',')] for a in sys.argv[2:]]","MI = [[float(v) for v in a.split(',')]+[i] for i,a in enumerate(sys.argv[2:])]")
src=src.replace("V = {'miest'","JS2=r'''"+JS2+"'''\nV = {'miest'",1)
exec(compile(src,'x','exec'),{'__file__': os.path.abspath(__file__),'__name__':'__main__'})
