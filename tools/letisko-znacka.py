"""Značka porovnaného okolia letiska v assets/letiska.json: python3 tools/letisko-znacka.py id 1|2 "zdroj a dátum" [ob]
1 = letecká snímka a laser, 2 = aj fotografie alebo pohľad z ulice, ob = snímky z ulice nie sú. Súbor má jedno letisko na riadok, mení sa len jeho riadok."""
import json, sys, os, re
f = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'letiska.json'); R = open(f, encoding='utf-8').read().split('\n'); z = '{"id":"%s",' % sys.argv[1]
i = next(k for k, r in enumerate(R) if r.startswith(z)); r = re.sub(r'"(ok|ob)":\d+,|"oz":"[^"]*",', '', R[i]); m = re.search(r'"n":"[^"]*",', r)
R[i] = r[:m.end()] + '"ok":%d,"oz":%s,' % (int(sys.argv[2]), json.dumps(sys.argv[3], ensure_ascii=False)) + ('"ob":1,' if len(sys.argv) > 4 else '') + r[m.end():]
open(f, 'w', encoding='utf-8').write('\n'.join(R)); json.load(open(f, encoding='utf-8')); print(sys.argv[1], 'označené')
