# Výškové mriežky modelov areálov po pol metre (pohľad zhora). Potrebuje zostavený /tmp/ar/ar.js s funkciou AR(názov, rozsah, krok), ktorá vykreslí model zhora do výškovej mapy.
import json,numpy as np
from playwright.sync_api import sync_playwright
L={'kup':('Termálne kúpalisko Bešeňová',[-200,130,-140,350]),'bes':('Vodná elektráreň Bešeňová',[-60,120,-80,60]),'mara':('Vodná elektráreň Liptovská Mara',[-40,190,-50,40]),'hra':('Priehrada Liptovská Mara',[-30,130,-60,80]),'mon':('Kotolne Mondi SCP',[-80,80,-80,80])}
open('/tmp/ar/i.html','w').write('<script src="ar.js"></script>')
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(); pg.on('pageerror',lambda e:print(e)); pg.goto('file:///tmp/ar/i.html')
    for k,(n,B) in L.items():
        r=pg.evaluate("([n,b])=>AR(n,b,0.5)",[n,B]); h=np.array(r['o'],dtype=np.int32).reshape(r['H'],r['W']); np.save(f'/tmp/ar/{k}.npy',h); json.dump({'B':B,'p':r['p'],'os':r['os'],'obrys':r['obrys']},open(f'/tmp/ar/{k}.json','w')); print(k,h.shape,(h>-9999).mean())
