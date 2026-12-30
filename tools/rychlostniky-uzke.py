#!/usr/bin/env python3
"""Rýchlostníky na úzkorozchodných tratiach (zn v assets/siet/tez_* a chz_*): python3 -I tools/rychlostniky-uzke.py
Pravidlá ako v tools/perony.py: v = rýchlosť platí od značky, w = očakávajte nižšiu rýchlosť. Dá sa spustiť znova, treba po tools/uzkorozchodne.py.
Odhad: predzvestník stojí 200 m pred zmenou (pri 40 km/h), zrušené úseky (hi) značky nemajú."""
import collections, glob, json, math, os
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'siet'); PRED = 200; C, E, L, F = {}, {}, {}, {}
for f in sorted(glob.glob(D + '/tez_*.json') + glob.glob(D + '/chz_*.json')):
    C[f] = d = json.load(open(f)); d.pop('zn', None)
    for q, e in enumerate(d['e']):
        i = d['g'] + q; x = y = l = 0
        for k in range(0, len(e['p']), 2):
            if k: l += math.hypot(e['p'][k] / 1e7 * 73200, e['p'][k + 1] / 1e7 * 111200)
        E[i], L[i], F[i] = e, l, f
V = {i: [(a / 1e5 * L[i], v) for a, v in e['v']] for i, e in E.items()}; hl = lambda i: i in E and E[i].get('m') and not E[i].get('hi')
rych = lambda i, s: [v for a, v in V[i] if a <= s + .01 or a == V[i][0][0]][-1]
def dalej(i, d): n = [k for k in E[i].get('b' if d > 0 else 'a') or [] if hl(k >> 1)]; return n[0] if n else None
def krok(i, s, d, m):
    """miesto m metrov ďalej po hlavnej koľaji: hrana, poloha, smer"""
    while True:
        z = L[i] - s if d > 0 else s
        if m <= z: return i, s + d * m, d
        k = dalej(i, d)
        if k is None: return None
        m -= z; i, d = k >> 1, -1 if k & 1 else 1; s = 0 if d > 0 else L[i]
ZN, poc = collections.defaultdict(list), collections.Counter()
def daj(i, s, d, t, v): ZN[i].append([i, round(max(0, min(1, s / L[i])) * 1e5), d, t, v]); poc[t] += 1
for i in E:
    if not hl(i): continue
    for d in (1, -1):
        zm = [(a, rych(i, a - d), rych(i, a + d)) for a, _ in V[i] if 1 < a < L[i] - 1]; k = dalej(i, d)
        if k is not None: j = k >> 1; zm.append((L[i] if d > 0 else 0, rych(i, L[i] if d > 0 else 0), rych(j, L[j] if k & 1 else 0)))
        for a, v0, v1 in zm:
            if v0 == v1 or not v1: continue
            daj(i, a, d, 'v', v1); q = krok(i, a, -d, PRED) if v1 < v0 else None
            if q and rych(q[0], q[1]) > v1: daj(q[0], q[1], -q[2], 'w', v1)
for f, d in C.items():
    z = [q for i in range(d['g'], d['g'] + len(d['e'])) for q in ZN[i]]
    if z: d['zn'] = z
    json.dump(d, open(f, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(dict(poc))
