#!/usr/bin/env python3
"""Rastú stromy, ktoré našla tools/kontrola-stromov.py, aj v skutočnosti? Porovná ich s mapou výšky porastov (High Resolution Canopy Height Maps v2, © Meta a World Resources Institute, CC BY 4.0), z ktorej hra polohy stromov neberie.
Použitie: python3 tools/porast-body.py von.json kontrola1.json kontrola2.json …      von.json = [[druh, pôvod, dĺžka*1e7, šírka*1e7, výška v hre, najväčší porast do 5 m], …]
Treba numpy, opencv a rasterio. Číta sa len okolie bodov."""
import os, sys, json, math, collections, concurrent.futures as cf, importlib.util
T = os.path.dirname(os.path.abspath(__file__)); s = importlib.util.spec_from_file_location('koruny', T + '/koruny.py'); K = importlib.util.module_from_spec(s); s.loader.exec_module(K)
B = {}
for f in sys.argv[2:]:
    for v in json.load(open(f)).values():
        for o in v['O']: B[o[2], o[3], o[0]] = o
G = collections.defaultdict(list); W = 256
for o in B.values():
    c = (math.radians(o[2] / 1e7) * K.R + K.O) / K.PX; r = (K.O - math.log(math.tan(math.pi / 4 + math.radians(o[3] / 1e7) / 2)) * K.R) / K.PX; G[int(c) // W, int(r) // W].append((c, r, o))
def okno(k):
    m = 8
    for i in range(3):
        try: H = K.vyrez(k[0] * W - m, k[1] * W - m, W + 2 * m, W + 2 * m); break
        except Exception: K.T.__dict__.pop('m', 0)
    else: return []
    return [o + [int(H[max(0, int(r) - k[1] * W + m - 6):int(r) - k[1] * W + m + 7, max(0, int(c) - k[0] * W + m - 6):int(c) - k[0] * W + m + 7].max())] for c, r, o in G[k]]
with cf.ThreadPoolExecutor(12) as p: V = [o for l in p.map(okno, sorted(G)) for o in l]
json.dump(V, open(sys.argv[1], 'w')); S = collections.defaultdict(list)
for o in V: S[o[0], o[1]].append(o[5])
print('body', len(V), 'z', len(B), 'okien', len(G), '| druh, pôvod: počet, bez porastu (< 2 m)')
for k, a in sorted(S.items(), key=lambda t: -len(t[1])): print(len(a), sum(v < 2 for v in a), '%d %%' % (100 * sum(v < 2 for v in a) / len(a)), *k)
