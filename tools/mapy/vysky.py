#!/usr/bin/env python3
"""Výšky terénu z Mapterhornu: do širokého pásu priblíženia 9 až 12 (hory v diaľke), pri krajine podrobné priblíženie 14. Použitie: vysky.py <výstup> <práca>
Zdroj: https://mapterhorn.com, licencie zdrojov https://mapterhorn.com/attribution. Každý riadok výstupu je hlásenie o postupe."""
import json, math, os, subprocess, sys
from shapely.geometry import shape
D, P = sys.argv[1:3]; U = 'https://download.mapterhorn.com/'
# výšky sa takmer nemenia: rovnaký výrez z predošlej verzie sa len prepojí, nezaberá miesto a nič sa nesťahuje
K = os.path.dirname(D.rstrip('/')); STARE = [K + '/' + v for v in sorted(os.listdir(K), reverse=True) if len(v) == 10 and K + '/' + v != D.rstrip('/') and os.path.exists(K + '/' + v + '/.hotovo')]
rovnaky = lambda s, r: os.path.exists(f'{s}/{r}.geojson') and open(f'{s}/{r}.geojson').read() == open(f'{D}/{r}.geojson').read()
def vyrez(src, out, region, z0, z1):
    if os.path.exists(out): return
    for s in STARE:
        q = s + '/' + os.path.basename(out)
        if os.path.exists(q) and rovnaky(s, region): os.link(q, out); return
    subprocess.run(['pmtiles', 'extract', U + src, out + '.n', f'--region={D}/{region}.geojson', f'--minzoom={z0}', f'--maxzoom={z1}', '--download-threads=4'], check=True, stdout=subprocess.DEVNULL); os.replace(out + '.n', out)
print('Sťahujem výšky do diaľky', flush=True); vyrez('planet.pmtiles', D + '/vysky-daleko.pmtiles', 'siroke', 9, 12)
g = shape(json.load(open(D + '/blizke.geojson'))['features'][0]['geometry']); a, b, c, d = g.bounds; n = 64
tx = lambda lo: int((lo + 180) / 360 * n); ty = lambda la: int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * n)
L = [(x, y) for x in range(tx(a), tx(c) + 1) for y in range(ty(d), ty(b) + 1)]
for i, (x, y) in enumerate(L):
    print(f'Sťahujem podrobné výšky, časť {i + 1} z {len(L)}', flush=True); vyrez(f'6-{x}-{y}.pmtiles', f'{D}/vysky-{x}-{y}.pmtiles', 'blizke', 14, 14)
