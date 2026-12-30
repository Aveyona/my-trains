#!/usr/bin/env python3
"""Plynulosť úzkych koľají: python3 -I tools/zlomy-uzke.py [assets/siet] [-p] [-v]     (treba numpy, sekunda)

Na úzkych tratiach sú oblúky tesné, preto tools/zlomy.py ukáže stovky bodov nad 1 stupeň, ktoré sú v poriadku. Tu sa meria to, čo vidno a cítiť:
  zlom    = o koľko stupňov sa koľaj zalomí v jednom bode navyše oproti oblúku okolo (aj cez spoje hrán a hranice štvorcov)
  polomer = najmenší polomer v okne 6 m
  trhnutie = zmena krivosti na 4 m (oblúk bez prechodnice alebo hrboľ)
  sklon   = zlom sklonu v ‰ medzi susednými úsekmi, aj na spoji
-v vypíše všetky miesta, inak len najhoršie. Skupiny: tez_ Tatry, chz_ Čierny Hron, bana_, kor_ Korytnička."""
import sys, json, math
import numpy as np
A = [a for a in sys.argv[1:] if a[0] != '-']; D = A[0] if A else 'assets/siet'; V = '-v' in sys.argv
ZL, RM, TR, SK = 1.5, 30, .012, 8  # hranice: stupne, m, 1/m na 4 m, ‰
ix = json.load(open(D + '/index.json')); E = {}; SK_ = {}
ks = lambda la: np.array((111412.88 * math.cos(math.radians(la)) - 93.5 * math.cos(3 * math.radians(la)), 111132.95 - 559.85 * math.cos(2 * math.radians(la))))
ST = np.array([[s[1] / 1e7, s[2] / 1e7] for s in ix['st']])
def kde(p): d = np.hypot(*((ST - p) * ks(p[1])).T); k = int(d.argmin()); return f"{ix['st'][k][0]} ({d[k] / 1000:.1f} km)"
for nm, *_ in ix['c']:
    c = json.load(open(f'{D}/{nm}.json'))
    for q, e in enumerate(c['e']):
        if e.get('rz') in (760, 1000): p = np.cumsum(np.array(e['p'], float).reshape(-1, 2), 0) / 1e7; E[c['g'] + q] = (e, p, np.cumsum(e['h']) / 100, nm.split('_')[0])
        if e.get('rz') in (760, 1000): K = ks(p[0, 1]); SK_[c['g'] + q] = (K, np.r_[0, np.cumsum(np.hypot(*(np.diff(p, axis=0) * K).T))])
kon = lambda t: (E[t >> 1][1][::-1], (E[t >> 1][2])[::-1]) if t & 1 else E[t >> 1][1:3]
wr = lambda a: (a + math.pi) % (2 * math.pi) - math.pi
def smer(t):  # smer von z hrany pri konci t
    p = kon(t)[0]; K = ks(p[0, 1]); m = (p - p[0]) * K; k = int(np.searchsorted(np.r_[0, np.cumsum(np.hypot(*np.diff(m, axis=0).T))], 3)); v = m[min(max(1, k), len(m) - 1)]; return math.atan2(-v[1], -v[0])
def kus(t, d=40):  # prvých d metrov hrany od konca t
    p, h = kon(t); K = ks(p[0, 1]); s = np.r_[0, np.cumsum(np.hypot(*(np.diff(p, axis=0) * K).T))]; n = max(2, int(np.searchsorted(s, d)) + 1); return p[:n]
R = []
def linia(p, kde_od, i, druh):
    """p = body čiary, meria sa len úsek kde_od = (od, do) v metroch"""
    K = ks(p[0, 1]); m = (p - p[0]) * K; l = np.hypot(*np.diff(m, axis=0).T); ok = np.r_[True, l > .01]; m, pp = m[ok], p[ok]
    if len(m) < 3: return
    d = np.diff(m, axis=0); l = np.hypot(*d.T); s = np.r_[0, np.cumsum(l)]; u = np.unwrap(np.arctan2(d[:, 1], d[:, 0])); a = np.diff(u)
    f = lambda x: np.interp(x, (s[1:] + s[:-1]) / 2, u)  # smer v strede úseku, medzi nimi rovnomerne
    for k in range(len(a)):
        if not kde_od[0] <= s[k + 1] <= kde_od[1]: continue
        w = (l[k] + l[k + 1]) / 2; o = [abs(a[j]) / ((l[j] + l[j + 1]) / 2) for j in (k - 1, k + 1) if 0 <= j < len(a)]; z = math.degrees(abs(a[k]) - (max(o) if o else 0) * w)
        if abs(a[k]) > math.radians(60): R.append(('úvrať', math.degrees(abs(a[k])), i, druh, pp[k + 1])); return
        if z > ZL: R.append(('zlom', z, i, druh, pp[k + 1]))
    g = np.arange(max(3, kde_od[0]), min(s[-1] - 3, kde_od[1]), 1.0)
    if len(g) < 2: return
    kr = (f(g + 3) - f(g - 3)) / 6; at = lambda x: [np.interp(x, s, pp[:, 0]), np.interp(x, s, pp[:, 1])]
    def vrchy(v, hr, nazov, fn):
        j = 0
        while j < len(v):
            if v[j] > hr:
                e = j
                while e < len(v) and v[e] > hr: e += 1
                q = j + int(np.argmax(v[j:e])); R.append((nazov, fn(v[q]), i, druh, np.array(at(g[q])))); j = e
            else: j += 1
    vrchy(np.abs(kr), 1 / RM, 'polomer', lambda x: 1 / x); vrchy(np.abs(kr[4:] - kr[:-4]) if len(kr) > 4 else np.zeros(0), TR, 'trhnutie', lambda x: x)
for i, (e, p, h, g) in E.items():
    linia(p, (0, 1e9), i, 'trať'); s = SK_[i][1]; n = len(h) - 1
    if n > 1: q = np.diff(h) / (s[-1] / n) * 1000; [R.append(('sklon', abs(x), i, 'trať', p[min(len(p) - 1, int(np.searchsorted(s, s[-1] * (k + 1) / n)))])) for k, x in enumerate(np.diff(q)) if abs(x) > SK]
    for c in (0, 1):
        t = i * 2 + c
        for u in e.get('ab'[c]) or []:
            if u < t or u >> 1 not in E: continue
            a, b = kus(t), kus(u); K = ks(a[0, 1]); L = np.hypot(*(np.diff(a, axis=0) * K).T).sum()
            if math.hypot(*((a[0] - b[0]) * K)) > .03: R.append(('medzera', math.hypot(*((a[0] - b[0]) * K)), i, 'spoj', a[0]))
            druh = 'výhybka' if len(e.get('ab'[c])) > 1 or len(E[u >> 1][0].get('ab'[u & 1]) or []) > 1 else 'spoj'
            linia(np.r_[a[::-1], b[1:]], (L - 7, L + 7), i, f'{druh} {i}-{u >> 1}')
            sk = lambda t: (lambda h, s: (h[1] - h[0]) / (s / (len(h) - 1)) * 1000)(kon(t)[1], SK_[t >> 1][1][-1]); x = sk(t) + sk(u)
            if abs(kon(t)[1][0] - kon(u)[1][0]) > .03: R.append(('schod', abs(kon(t)[1][0] - kon(u)[1][0]) * 100, i, 'spoj', a[0]))
            if abs(x) > SK: R.append(('sklon', abs(x), i, f'{druh} {i}-{u >> 1}', a[0]))
print('hranice: zlom nad %.1f°, polomer pod %d m, trhnutie nad %.3f, zlom sklonu nad %d ‰' % (ZL, RM, TR, SK)); G = ['tez', 'chz', 'bana', 'kor']; print(f"{'':10}" + ''.join(f'{g:>8}' for g in G))
for n in ('zlom', 'polomer', 'trhnutie', 'sklon', 'medzera', 'schod', 'úvrať'): print(f'{n:10}' + ''.join(f"{sum(r[0] == n and E[r[2]][3] == g for r in R):8}" for g in G))
for g in G:
    for n in ('zlom', 'polomer', 'trhnutie', 'sklon', 'medzera', 'schod', 'úvrať'):
        q = sorted([r for r in R if r[0] == n and E[r[2]][3] == g], key=lambda r: r[1] if n == 'polomer' else -r[1])
        for r in q[:None if V else 6]: print(f"{g:5}{n:9}{r[1]:8.3f}  {r[2]} {r[3]:22} {r[4][1]:.6f},{r[4][0]:.6f}  {kde(r[4])}")
