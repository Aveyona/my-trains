#!/usr/bin/env python3
"""Doplní do grafikonu zastávky, ktoré tools/grafikon.py stratí, lebo ich v údajoch ŽSR nespozná alebo ich spojí s inou stanicou.

  python3 tools/doplnenie-poriadku.py citaj priecinok   # z knižného poriadku ŽSR (KCP 128.pdf, KCP 150.pdf) urobí tools/doplnenie-poriadku.json
  python3 tools/doplnenie-poriadku.py                   # zapíše zmeny do assets/grafikon.json a assets/trate.json

1. Trať 150: osobné vlaky končili v Hliníku nad Hronom, idú až do Zvolena (Žiar nad Hronom zastávka, Žiar nad Hronom, Šášovské Podhradie, Jalná, Hronská Dúbrava, Zvolen).
2. Trať 128: chýbala Turzovka zastávka a začiatok trate v Čadci. Vlaky do Makova odchádzajú z Makovského nástupišťa.
3. Trať 173: vlaky stoja v zastávke Prakovce zastávka, nie v zrušenej zastávke Gelnica zastávka (v údajoch ŽSR má Prakovce zastávka zlé súradnice).
Spúšťa sa po tatry-poriadok.py a pred naklad.py. Po ňom node tools/zastavenia.mjs, node tools/nastupistia-vlakov.mjs, node tools/zastavenia.mjs a zvýšiť VERZIA v src/zastavenie.js.
Druhé spustenie nič nezmení."""
import html, json, os, re, subprocess, sys
T = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(T, '..', 'assets'); VON = os.path.join(T, 'doplnenie-poriadku.json')
TRATE = {'128': r'40\d\d', '150': r'57[0-4]\d'}
MENA = {'Čadca': 'Čadca (Makovské nástupište)', 'Zvolen os. st.': 'Zvolen osobná stanica'}


def citaj(kde):
    """časy podľa polohy slov na strane; vlak -> [[stanica, príchod, odchod v minútach]]"""
    O = {}
    for tr, vzor in TRATE.items():
        x = subprocess.run(['pdftotext', '-bbox', os.path.join(kde, 'KCP %s.pdf' % tr), '-'], capture_output=True, text=True, check=True).stdout
        for p in x.split('<page ')[1:]:
            W = [(float(a), float(b), float(c), html.unescape(t)) for a, b, c, t in re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="[\d.]+">(.*?)</word>', p)]
            H = sorted((w for w in W if w[3] == 'Vlak'), key=lambda w: w[1])
            for n, h in enumerate(H):
                kon = H[n + 1][1] if n + 1 < len(H) else 1e9; C = [((w[0] + w[2]) / 2, w[3]) for w in W if abs(w[1] - h[1]) < 4 and re.fullmatch(vzor, w[3])]
                vsetky = [((w[0] + w[2]) / 2, w[3]) for w in W if abs(w[1] - h[1]) < 4 and re.fullmatch(r'\d{3,5}', w[3])]; S = {}
                for w in sorted(W, key=lambda w: w[1]):
                    if not (h[1] < w[1] < kon - 3 and re.fullmatch(r'\D?\d{1,2}:\d\d\D?', w[3])): continue  # pred časom býva značka, napríklad zastavenie na znamenie
                    s = min(vsetky, key=lambda q: abs(q[0] - (w[0] + w[2]) / 2))
                    if s not in C or abs(s[0] - (w[0] + w[2]) / 2) > 16: continue
                    m = ' '.join(v[3] for v in sorted(v for v in W if abs(v[1] - w[1]) < 4 and v[0] < h[0])); m = re.sub(r'[\ue000-\uf8ff]', '', m).strip(); m = re.sub(r'^\d+ | [\d,]+$', '', m).strip(); m = MENA.get(m, m)
                    a, b = map(int, re.search(r'(\d+):(\d\d)', w[3]).groups()); t = a * 60 + b; L = S.setdefault(s, [])
                    if L and t < L[-1][2]: t += 1440
                    if L and L[-1][0] == m: L[-1][2] = t
                    else: L.append([m, t, t])
                for (_, c), L in S.items(): assert c not in O or O[c] == L, c; O[c] = L
    json.dump(O, open(VON, 'w'), ensure_ascii=False, separators=(',', ':')); print(len(O), 'vlakov')


def zapis():
    kod = open(os.path.join(T, 'grafikon.py')).read(); g = {'__name__': 'x'}; sys.argv = ['x', os.path.join(A, 'siet'), '', '', '']; J = lambda f: json.load(open(os.path.join(A, f)))
    exec(kod.split('# stanice grafikonu')[0], g); P, G, X = json.load(open(VON)), J('grafikon.json'), J('trate.json'); ST = [s[0] for s in g['ST']]; IX = {n: i for i, n in enumerate(ST)}
    pz, gz = IX['Prakovce zastávka'], IX['Gelnica zastávka']; koniec = lambda m: MENA.get(m, {'Zvolen osob.st.': 'Zvolen osobná stanica'}.get(m, m)); zmen, nove = [], 0
    for i, t in enumerate(G['tr']):
        if re.match('Pn|Sl|Mn|Lv', t[0]): continue
        s = t[5]; o = [s[k:k + 3] for k in range(0, len(s), 3)]; o = [[pz if q[0] == gz else q[0]] + q[1:] for q in o]; v = P.get(t[0][3:]) if t[0].startswith('Os ') else None
        if v:
            je = {q[0]: q for q in o}; L = [[IX[m], a * 2, b * 2] for m, a, b in v]; spolu = [n for n, q in enumerate(L) if q[0] in je]; assert spolu, t[0]
            hr = [n for n, q in enumerate(L) if ST[q[0]] in (koniec(t[3]), koniec(t[4]))]; a, b = min(spolu + hr), max(spolu + hr)  # vlak, ktorý v niektoré dni ide kratšie, ostane kratší
            z = []
            for n, q in enumerate(L[a:b + 1]):
                p = je.get(q[0])
                if p and abs(p[1] - q[1]) < 8 and abs(p[2] - q[2]) < 8: q = [q[0], p[1], p[2]]  # presnejší čas na polminúty; Turzovka mala čas svojej zastávky
                if z: q = [q[0], max(q[1], z[-1][2] + 1), max(q[2], q[1], z[-1][2] + 1)]
                z.append(q)
            assert not set(je) - {q[0] for q in z}, (t[0], [ST[x] for x in set(je) - {q[0] for q in z}]); z[0][1], z[-1][2] = z[0][2], z[-1][1]; o = z
        n = [x for q in o for x in q]
        if n != s: nove += len(o) - len(s) // 3; t[5] = n; zmen.append(i)
    if not zmen: return print('Nič nové.')
    tr = [G['tr'][i] for i in zmen]; hyp = g['math'].hypot; g['dl'] = lambda a, b: hyp((g['ST'][a][1] - g['ST'][b][1]) / 1e7 * g['KX'], (g['ST'][a][2] - g['ST'][b][2]) / 1e7 * g['KY'])
    for t in tr:
        for k in range(0, len(t[5]) - 3, 3):
            a, b = t[5][k], t[5][k + 3]; kl = '%d-%d' % (a, b)
            if kl not in G['g']: p = g['cesta'](a, b, max(3000, g['dl'](a, b) * 1.8)); assert p, (t[0], ST[a], ST[b]); G['g'][kl] = g['delta'](g['dp']([x for u in p for x in g['usek'](*u[:3])], 60))
    g['tr'] = tr; exec(compile('# presný' + kod.split('# presný', 1)[1].split("json.dump({'v': fi")[0], 'grafikon.py', 'exec'), g)
    zu, zc = len(X['u']), 1 + max(q >> 1 for r in X['r'] for q in r[::3]); X['u'] += g['U']; X['r'] += [[v + 2 * zc if i % 3 == 0 else v for i, v in enumerate(r)] for r in g['RR']]
    for i, L in zip(zmen, g['TT']): X['t'][i] = [j + zu for j in L]
    pouz = {'%d-%d' % (t[5][k], t[5][k + 3]) for t in G['tr'] for k in range(0, len(t[5]) - 3, 3)}; G['g'] = {k: v for k, v in G['g'].items() if k in pouz}
    for f, d in (('grafikon.json', G), ('trate.json', X)): json.dump(d, open(os.path.join(A, f), 'w'), ensure_ascii=False, separators=(',', ':'))
    print('zmenených vlakov', len(zmen), 'nových zastavení', nove, 'skoky', g['skok'], 'úvrate', g['uvrat'])


citaj(sys.argv[2]) if sys.argv[1:2] == ['citaj'] else zapis()
