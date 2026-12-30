#!/usr/bin/env python3
"""Body na trati medzi stanicami pre tools/kontrola.py: python3 -I tools/body-trate.py [hlavne|ostatne] [rozstup m]   vypíše riadky šírka,dĺžka.
hlavne = elektrifikované hlavné koľaje, ostatne = zvyšok siete. Vynechá okolie staníc (550 m, to kontroluje kontrola.py bez miest) a tunely.
Beh po častiach: python3 tools/kontrola.py vystup.json 0/3 $(python3 -I tools/body-trate.py hlavne)"""
import json, math, os, random, sys
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'siet'); A = sys.argv[1:]; HL = (A[0] if A else 'hlavne') == 'hlavne'; ROZ = float(A[1]) if len(A) > 1 else 1100
ix = json.load(open(D + '/index.json')); KX, KY = 111320 * math.cos(math.radians(48.7)) / 1e7, 111132 / 1e7; B = 1200; M = {}
def daj(x, y, st): M.setdefault((int(x // B), int(y // B)), []).append((x, y, st))
for s in ix['st']: daj(s[1] * KX, s[2] * KY, 1)
E = [e for c in ix['c'] for e in json.load(open(f'{D}/{c[0]}.json'))['e']]; O = []
def prejdi(E, von):
    for e in E:
        a = b = 0; P = []
        for k in range(0, len(e['p']), 2): a += e['p'][k]; b += e['p'][k + 1]; P.append((a * KX, b * KY))
        L = sum(math.dist(u, v) for u, v in zip(P, P[1:])) or 1; s = 0
        for u, v in zip(P, P[1:]):
            l = math.dist(u, v); n = int(l // 60) + 1
            for i in range(n):
                t = i / n; x, y = u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t; f = (s + l * t) / L * 1e5
                if any(p - 50 <= f <= q + 50 for p, q in e.get('tu') or []): continue
                if any(math.hypot(a - x, b - y) < (550 if st else ROZ * 0.9) for i2 in (-1, 0, 1) for j in (-1, 0, 1) for a, b, st in M.get((int(x // B) + i2, int(y // B) + j), ())): continue
                daj(x, y, 0)
                if von: O.append(f'{y / KY / 1e7:.6f},{x / KX / 1e7:.6f}')
            s += l
hl = [e for e in E if e.get('el') and e.get('m', 0) >= 1]; prejdi(hl, HL)
if not HL: prejdi([e for e in E if not (e.get('el') and e.get('m', 0) >= 1)], True)
print('\n'.join(O))
