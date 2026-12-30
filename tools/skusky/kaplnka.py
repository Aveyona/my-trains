"""Kaplnka sv. Ondreja v Korytnici zo štyroch strán, bez hry (pár sekúnd): python3 tools/skusky/kaplnka.py ; obrázok kaplnka.png v priečinku VYSTUP."""
import os,subprocess
from playwright.sync_api import sync_playwright
T=os.path.dirname(os.path.abspath(__file__));R=os.path.join(T,'../..');V=os.environ.get('VYSTUP','/tmp/skusky').rstrip('/')+'/';os.makedirs(V,exist_ok=True)
subprocess.run([R+'/node_modules/.bin/esbuild',T+'/kaplnka.js','--bundle','--outfile='+V+'kaplnka-o.js','--log-level=error'],check=True);open(V+'kaplnka.html','w').write('<body style="margin:0"><script src=kaplnka-o.js></script>')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport=dict(width=1400,height=900));pg.on('pageerror',lambda e:print('ERR',str(e)[:500]));pg.goto('file://'+V+'kaplnka.html');pg.wait_for_function('window.HOTOVO',timeout=30000);pg.screenshot(path=V+'kaplnka.png');b.close()
