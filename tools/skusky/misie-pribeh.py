#!/usr/bin/env python3
"""Nové krátke príbehy skrátených Príbehov staníc (majiteľ 2. 1. 2027: nie len odseknúť, majú dávať zmysel).
Vstup: tools/skusky/pribehy/*.json = {misia: {t, z, zz, var: {názov: {t, z, zz}}, ulohy: {úloha: {n, t, u, stan}}}}.
Zapíše texty do data/misie-*.json a dvojice [pôvodné, nové] do data/kratke-pribehy.json (prechod uložených misií na webe).
Spustenie z koreňa repozitára: python3 tools/skusky/misie-pribeh.py"""
import json, glob, sys
KR = 'data/kratke-pribehy.json'; N = json.load(open(KR)); P = N['polia']; VAR = N.setdefault('var', {})
J = {}; FM = {}; KDE = {}; KB = {}
for f in sorted(glob.glob('data/misie-*.json')):
    s = open(f).read(); j = json.loads(s)
    if not isinstance(j, dict): continue
    fmt = None
    for ind in (None, 0, 1, 2, 3, 4):
        for kw in ({}, {'separators': (',', ':')}):
            if json.dumps(j, ensure_ascii=False, indent=ind, **kw).strip() == s.strip(): fmt = (ind, kw, s.endswith('\n'))
    J[f] = j; FM[f] = fmt
    for k in (j.get('hlavne') or {}): KDE[k] = f
    for k in (j.get('bocne') or {}): KB[k] = f
STROP = {'t': 450, 'z': 380, 'zz': 380}
zle = []; pocet = 0; ZMENENE = set(); TXT = {}
SUB = None
def nastav(k, f, val, zaznam):
    o = P[k][f][0] if k in P and f in P[k] else zaznam.get(f, '')
    if val == o: P.get(k, {}).pop(f, None)
    else: P.setdefault(k, {})[f] = [o, val]
    if zaznam.get(f, '') != val: TXT.setdefault(SUB, []).append((zaznam.get(f, ''), val))
    zaznam[f] = val
for pf in sorted(glob.glob('tools/skusky/pribehy/*.json')):
    for k, e in json.load(open(pf)).items():
        if k not in KDE: zle.append(k + ': neznáma misia'); continue
        m = J[KDE[k]]['hlavne'][k]; pocet += 1; ZMENENE.add(KDE[k]); SUB = KDE[k]
        for f in e:
            if f not in ('var', 'ulohy'):
                if isinstance(e[f], str) and len(e[f]) > STROP.get(f, 60): zle.append('%s.%s: %d znakov' % (k, f, len(e[f])))
                nastav(k, f, e[f], m)
        for n, q in (e.get('var') or {}).items():
            v = [x for x in m.get('var', []) if x.get('n') == n]
            if not v: zle.append(k + ': variácia ' + n); continue
            for f, val in q.items():
                if len(val) > 380: zle.append('%s var %s.%s: %d' % (k, n, f, len(val)))
                o = VAR.get(k, {}).get(n, {}).get(f, [v[0].get(f, '')])[0]
                if val != o: VAR.setdefault(k, {}).setdefault(n, {})[f] = [o, val]
                if v[0].get(f, '') != val: TXT.setdefault(KDE[k], []).append((v[0].get(f, ''), val))
                v[0][f] = val
        for b, q in (e.get('ulohy') or {}).items():
            if b not in KB: zle.append(k + ': úloha ' + b + ' nie je v údajoch'); continue
            u = J[KB[b]]['bocne'][b]; ZMENENE.add(KB[b]); SUB = KB[b]
            for f, val in q.items(): nastav(b, f, val, u)
if zle: print('\n'.join(zle)); sys.exit(1)
for f in sorted(ZMENENE):
    j = J[f]
    if not FM[f]:  # ručne formátovaný súbor: vymení sa len text hodnoty
        s = open(f).read()
        for a, b in TXT.get(f, []):
            a, b = json.dumps(a, ensure_ascii=False), json.dumps(b, ensure_ascii=False)
            assert a != '""' and s.count(a) == 1, f + ': ' + a[:60]
            s = s.replace(a, b)
        assert json.loads(s) == j, f
        open(f, 'w').write(s); continue
    ind, kw, nl = FM[f]
    open(f, 'w').write(json.dumps(j, ensure_ascii=False, indent=ind, **kw) + ('\n' if nl else ''))
open(KR, 'w').write(json.dumps(N, ensure_ascii=False, indent=1) + '\n')
zvysok = [k for k, f in KDE.items() for m in [J[f]['hlavne'][k]] if any('Skrátená jazda' in str(m.get(x, '')) or 'odovzdal kolegovi' in str(m.get(x, '')) for x in ('t', 'z', 'zz'))]
print('prepísaných misií:', pocet, '| ešte s mechanickou vetou:', len(zvysok), ' '.join(zvysok[:200]))
