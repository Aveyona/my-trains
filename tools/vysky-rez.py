#!/usr/bin/env python3
"""Výškový rez budovy z DMP 1.0 (© ÚGKK SR, CC BY 4.0) v osiach budovy, na modely ako src/modely/stavby/centralna-banka.js.
Použitie: python3 tools/vysky-rez.py budova.geojson teren_m lon1,lat1 lon2,lat2 šírka dĺžka [krok]
geojson má jednu alebo viac budov s vlastnosťou druh = "budova"; bod 1 je začiatok, bod 2 udáva smer osi u, v ide od nej doprava (na mape).
Dlaždice pripraví tools/korytnica-vysky.py dlazdice a tools/vysky.py beh DMP1 10. Vypíše mriežku výšok nad terénom."""
import os, sys, numpy as np
A0 = sys.argv[1:]; sys.argv = ['x', 'zmeraj', A0[0]]
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'korytnica-vysky.py')).read().split('for c, P in sorted(B)')[0])
def bod(q): x, y = t.transform(*map(float, q.split(','))); return np.array([x - o[0], o[1] - y])
H = np.nan_to_num(A) - float(A0[1]); a, b = bod(A0[2]), bod(A0[3]); eu = (b - a) / np.linalg.norm(b - a); ev = np.array([-eu[1], eu[0]]); k = float(A0[6]) if len(A0) > 6 else 3
U = np.arange(0, float(A0[5]) + k, k); print('v/u ' + ' '.join(f'{u:4.0f}' for u in U))
for v in np.arange(0, float(A0[4]) + k, k): print(f'{v:3.0f} ' + ' '.join(f'{H[int(p[1]), int(p[0])]:4.0f}' for p in (a + u * eu + v * ev for u in U)))
