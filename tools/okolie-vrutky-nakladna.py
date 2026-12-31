#!/usr/bin/env python3
"""Okolie nákladnej stanice a depa Vrútky: python3 tools/okolie-vrutky-nakladna.py → doplní data/stanice/vrutkyn.json (dlažba a stromy pri budove ostanú).
Body sú obkreslené zo štátnej ortofotomozaiky (© GKÚ, NLC, CC BY 4.0, 2018) v bodoch snímky 1400 × 957 so stredom 49.1084, 18.9435 a šírkou 760 m. ODHAD: lampy."""
import json, os
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'stanice', 'vrutkyn.json')
O, A, B = (18.94349997, 49.10840005), (18.95091374, 49.10877502), (18.94407142, 49.10353279)
def G(x, y): a, b = (x - 700) / 1000, (y - 478.5) / 1000; return [round((O[i] + (A[i] - O[i]) * a + (B[i] - O[i]) * b) * 1e7) for i in (0, 1)]
R = lambda L: [G(*p) for p in L]; U = lambda L: R(L + [L[0]]); P = []
pl = lambda L, f: P.append({'p': U(L), 'farba': f, 'maska': '#000000'}); ci = lambda L, w, f: P.append({'p': R(L), 'farba': f, 'w': w})
ASF, STR = '#85837c', '#9c988c'
pl([(272, 296), (292, 306), (352, 330), (350, 372), (470, 392), (486, 345), (518, 350), (512, 408), (500, 436), (395, 420), (285, 398), (276, 350)], ASF)  # dvor medzi halami depa
ci([(108, 200), (104, 320), (135, 366), (190, 384), (290, 405), (400, 425), (500, 438), (640, 440)], 5, ASF)                                        # cesta od priecestia k halám
pl([(28, 240), (55, 222), (104, 222), (101, 325), (80, 308)], STR)                                                                                # parkovisko zamestnancov
ci([(655, 440), (700, 462), (800, 482), (866, 508)], 9, STR)                                                                                      # spevnený pás k tehlovej hale
ci([(405, 180), (440, 206), (520, 222), (660, 246), (800, 278), (960, 316), (1080, 344)], 3.5, STR)                                                # služobná cesta popri koľajisku
v = lambda t, x, y, **k: {'t': t, 'p': G(x, y), **k}
V = [v('lampa', x, y, a=a, h=8) for x, y, a in ((284, 345, 90), (400, 416, 0), (505, 340, 270), (590, 446, 0), (112, 280, 270), (1086, 392, 180))]
d = json.load(open(F)); d.update(povrchy=P, veci=V, parkoviska=[{'p': U([(56, 226), (72, 226), (92, 318), (78, 304)]), 'auta': 9, 'bezCiar': 1}, {'p': U([(86, 224), (103, 224), (101, 322), (88, 316)]), 'auta': 14, 'bezCiar': 1}])
d['zdroj'] = '© prispievatelia OpenStreetMap (ODbL), plochy podľa ortofotomozaiky © GKÚ, NLC (CC BY 4.0), okolie podľa fotografií'
json.dump(d, open(F, 'w'), ensure_ascii=False, separators=(',', ':')); print({k: len(q) for k, q in d.items() if isinstance(q, list)})
