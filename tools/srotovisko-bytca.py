"""Šrotovisko pri stanici Bytča: odkiaľ sú polohy a výšky v src/modely/stavby/srotovisko-bytca.js. Nič nezapisuje, len odčíta snímku a laser.
Snímka: Ortofotomozaika SR 2018 (© GKÚ Bratislava, NLC, CC BY 4.0), výšky: povrch DMP 1.0 (© ÚGKK SR, CC BY 4.0).
Postup:
  1. python3 tools/kostoly/udaje.py rozbal; python3 tools/kostoly/index.py (stačí časť, ktorá zapíše /tmp/orto/li/DMP1.npz a li.py)
  2. python3 tools/kostoly/okno.py bytca 49.2064 18.5503 450 450
  3. python3 tools/srotovisko-bytca.py u0,v0 u1,v1 …     výškový rez medzi dvojicami bodov, metre nad 302 m n. m.
u na východ a v na juh v metroch od 49.2064, 18.5503. Rezy cez halu: -57,23 -29,52 (odkvap 7,5 m, hrebeň 13 m), kancelárie: -117,94 -97,87."""
import os, sys, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import letecke
T = letecke.tr(); LA, LO = 49.2064, 18.5503; CX, CY = map(int, T.transform(LO, LA)); Z = np.load(os.environ.get('KOSTOLY', '/tmp/kostoly').rstrip('/') + '/bytca.npy')
def vyska(u, v): x, y = T.transform(LO + u / 72735, LA - v / 111200); return round(float(Z[int(CY + 450 - y), int(x - CX + 450)]) - 302, 1)
B = [tuple(map(float, a.split(','))) for a in sys.argv[1:]]
for a, b in zip(B[::2], B[1::2]): print(a, b, [vyska(a[0] + (b[0] - a[0]) * t / 24, a[1] + (b[1] - a[1]) * t / 24) for t in range(25)])
