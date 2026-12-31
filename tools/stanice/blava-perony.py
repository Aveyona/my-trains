"""Vypíše src/modely/stanice/blava-perony.js z výpisu, ktorý uloží tools/skusky/stanica-zblizka.py do $VYSTUP/perony.json.
python3 tools/stanice/blava-perony.py /tmp/skusky/perony.json"""
import json, os, sys
d = json.load(open(sys.argv[1])); R0 = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')
out = "// Okraje nástupíšť 1 až 5 v osiach modelu stanice Bratislava hlavná: [x severného okraja, z, x južného okraja, z, výška dlažby] asi po 10 m.\n// Zdroj: nástupištia z mapy hry (© prispievatelia OpenStreetMap). Píše tools/stanice/blava-perony.py, po zmene koľají alebo nástupíšť pustiť znova, ručne nemeniť.\nexport const PERONY = {\n"
for p in sorted(d['pl'], key=lambda p: str(p['n'])):
    if str(p['n']) not in '12345': continue
    L = []
    for r in p['r']:
        a, b = r[:2], r[2:4]
        if a[1] > b[1]: a, b = b, a
        L.append([round(x, 2) for x in (*a, *b, r[4] - d['y'] + 0.38)])
    if L[0][0] > L[-1][0]: L.reverse()
    out += "  %s: %s,\n" % (p['n'], json.dumps(L[::2] + ([] if len(L) % 2 else [L[-1]]), separators=(',', ':')))
open(os.path.join(R0, 'src/modely/stanice/blava-perony.js'), 'w', encoding='utf8').write(out + "};\n"); print(len(out))
