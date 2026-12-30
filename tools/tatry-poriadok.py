#!/usr/bin/env python3
"""Skutočný cestovný poriadok Tatier (TEŽ 183 a 184, ozubnica 182) z knižného poriadku ŽSR.
  python3 -I tools/tatry-poriadok.py citaj 182.pdf 183.pdf 184.pdf   prečíta PDF (balík pdfplumber) do tools/tatry-poriadok.json
  python3 -I tools/tatry-poriadok.py zapis                          pridá vlaky do assets/grafikon.json a assets/trate.json

PDF: www.zsr.sk, Pre cestujúcich, Cestovný poriadok, tabuľky KCP 182 až 184. Vlaky sa vkladajú pred mimoriadne ("mim"), čísla doterajších vlakov ani sledov
sa nemenia, posunú sa len mimoriadne. Opakované spustenie najprv odstráni vlaky z Tatier. Potom spustiť node tools/zastavenia.mjs.
Odhad: príchody. Poriadok uvádza pri zastávkach len odchod, príchod je podľa najkratšej jazdy na úseku a tak, aby vlak pri križovaní
prišiel skôr, než protiidúci odíde. Kde by celé minúty z poriadku znamenali jazdu nad traťovú rýchlosť, vlak odíde neskôr (najviac o minútu a pol).
"""
import collections, datetime as D, json, os, re, sys
T = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(T, '..', 'assets'); VON = os.path.join(T, 'tatry-poriadok.json')
MENO = {'Poprad-Tatry': 'Poprad-Tatry TEŽ', 'Pod lesom': 'Pod Lesom', 'Štrba': 'Štrba OŽ', 'Tatranská Lomnica': 'Tatranská Lomnica TEŽ'}
MES = {m: i + 1 for i, m in enumerate('I II III IV V VI VII VIII IX X XI XII'.split())}


def citaj(subory):
    import pdfplumber
    V = {}
    for f in subory:
        with pdfplumber.open(f) as p:
            R, POZN = [], {}
            for n, pg in enumerate(p.pages):
                r = collections.defaultdict(list)
                for w in pg.extract_words(x_tolerance=1.5, y_tolerance=2): r[round(w['top'])].append(w)
                k = None; riadky = []
                for y in sorted(r):
                    if k is not None and y - k < 3: riadky[-1] += r[y]
                    else: riadky.append(list(r[y])); k = y
                for q in riadky:
                    q.sort(key=lambda w: w['x0']); R.append(q)
                    for i, w in enumerate(q):  # vysvetlivka: znak a za ním ide / nejde
                        if w['text'][0] == '\uf429' and i + 1 < len(q) and q[i + 1]['text'] in ('ide', 'nejde'):
                            o = []
                            for z in q[i + 1:]:
                                if z['text'][0] >= '\ue000': break
                                o.append(z['text'])
                            POZN[w['text']] = ' '.join(o)
            hl = None
            for q in R:
                t = [w['text'] for w in q]
                if 'Vlak' in t: hl = [(w['x1'], w['text']) for w in q[t.index('Vlak') + 1:] if re.fullmatch(r'\d{4,5}', w['text'])]; continue
                if not hl or not re.search(r'\d:\d\d', ' '.join(t)): continue
                zac = [w for w in q if w['x1'] < 105 and not re.fullmatch(r'[\d,]+', w['text']) and w['text'][0] < '\ue000']; st = ' '.join(w['text'] for w in zac); st = MENO.get(st, st)
                for w in q:
                    if not re.fullmatch(r'\d+:\d\d', w['text']): continue
                    x, c = min(hl, key=lambda h: abs(h[0] - w['x1'])); assert abs(x - w['x1']) < 3, (f, c, w)
                    v = V.setdefault(c, {'zas': [], 'pozn': []}); h, m = map(int, w['text'].split(':')); v['zas'].append((os.path.basename(f), st, h * 60 + m))
                    lx = max([h[0] for h in hl if h[0] < x - 5] or [105])
                    for z in q:
                        if z['text'][0] == '\uf429' and lx < z['x0'] < w['x0']: v['pozn'].append((os.path.basename(f), z['text']))
            for v in V.values(): v['pozn'] = [POZN[q[1]] if isinstance(q, tuple) else q for q in v['pozn']]
    O = {}
    for c, v in V.items():
        z = sorted({(m, s) for _, s, m in v['zas']}, key=lambda q: q[0]); o = []
        for m, s in z:
            if o and o[-1][0] == s: o[-1][2] = m
            else: o.append([s, m, m])
        O[c] = {'dni': sorted(set(v['pozn'])), 'zas': o}
    json.dump(O, open(VON, 'w'), ensure_ascii=False, indent=0, separators=(',', ':')); print(len(O), 'vlakov')


def kalendar(pozn, od, dni):
    """bity dní podľa vysvetliviek „ide / nejde 13.XII. – 14.III., 31.V. – 26.IX.“"""
    B = [True] * dni
    def den(t, m=None):
        q = re.fullmatch(r'(\d+)\.([IVX]*)\.?', t); mm = MES[q[2]] if q[2] else m
        return next(i for i in (((D.date(r, mm, int(q[1])) - od).days) for r in (od.year, od.year + 1)) if 0 <= i < dni), mm
    for p in pozn:
        ide, z = p.split(' ', 1); m = None; S = set()
        for c in reversed([x.strip() for x in z.split(',')]):  # deň bez mesiaca má mesiac toho za ním
            q = [x.strip() for x in c.split('–')]; b, m = den(q[-1], m); a = den(q[0], m)[0]; S |= set(range(a, b + 1))
        B = [x and ((i in S) == (ide == 'ide')) for i, x in enumerate(B)]
    return B


def jazda(g, j):
    """najkratší čas sledu j v polminútach podľa traťovej rýchlosti, aj s rozjazdom a brzdením"""
    u, t = g['U'][j], 0; n = len(u) // 2 - 1
    for k in range(n):
        h, l = u[2 * k + 2], u[2 * k + 3]; a, b = 0, 1e5
        if k == 0: a, b = (a, u[0] * 10) if h & 1 else (u[0] * 10, b)
        if k == n - 1: a, b = (u[1] * 10, b) if h & 1 else (a, u[1] * 10)
        v = g['E'][h >> 1][2]['v']; t += sum(max(0, min(b, v[i + 1][0] if i + 1 < len(v) else 1e5) - max(a, p)) / 1e5 * l / (q / 3.6) for i, (p, q) in enumerate(v))
    return max(1, round((t + 18) / 30))


def dorovnaj(tr, g):
    """príchod najskôr po najkratšej jazde, odchod najskôr pol minúty po príchode"""
    for i, t in enumerate(tr):
        s = t[5]
        for k, j in enumerate(g['TT'][i]):
            m = 3 * k + 4; s[m] = max(s[m], s[m - 2] + jazda(g, j)); s[m + 1] = max(s[m + 1], s[m] + (m + 2 < len(s)))


def krizovanie(tr, g, cal):
    """dva protiidúce vlaky na tej istej koľaji: prichádzajúci príde o chvíľu skôr, stojacemu na tej istej koľaji sa dá druhá; vráti počet zmien"""
    O, zm, SP = collections.defaultdict(list), 0, []
    for i, t in enumerate(tr):
        for k, j in enumerate(g['TT'][i]):
            u, L, x = g['U'][j], None, 0; H = [(u[q], u[q + 1]) for q in range(2, len(u), 2)]
            z = (1 - u[0] / 1e4 if H[0][0] & 1 else u[0] / 1e4) * H[0][1]; kon = sum(l for _, l in H) - (u[1] / 1e4 if H[-1][0] & 1 else 1 - u[1] / 1e4) * H[-1][1]; od, pr = t[5][3 * k + 2], t[5][3 * k + 4]
            for n, (h, l) in enumerate(H):
                a, b = max(x, z), min(x + l, kon); x += l; T = lambda v: od + (pr - od) * (v - z) / max(1, kon - z)
                O[h >> 1].append((t[5][3 * k + 1] if n == 0 else T(a), t[5][3 * k + 5] if n == len(H) - 1 else T(b), i, k, h & 1, n == len(H) - 1, n == 0))
    for e, L in O.items():
        for n, a in enumerate(L):
            for b in L[n + 1:]:
                if a[2] == b[2] or a[4] == b[4] or min(a[1], b[1]) - max(a[0], b[0]) < .5 or not any(int(x, 16) & int(y, 16) for x, y in zip(cal[tr[a[2]][2]], cal[tr[b[2]][2]])): continue
                popis = (e, tr[a[2]][0], tr[b[2]][0], [g['ST'][tr[q[2]][5][3 * q[3] + 3]][0] for q in (a, b)], a[:2], b[:2])
                stoja = [q for q in (a, b) if (q[5] or q[6]) and g['E'][e][2].get('st')]
                kl = (tr[a[2]][0], tr[a[2]][5][3 * (a[3] + a[5])])
                if len(stoja) == 2 and kl not in g['VED']: g['VED'][kl] = e; zm += 1; continue
                for p, d in ((a, b), (b, a)):  # p prichádza do stanice, z ktorej d odchádza
                    s = tr[p[2]][5]; m = 3 * p[3] + 4
                    if s[m - 1] in tr[d[2]][5][::3] and p[0] <= d[0] and s[m] - s[m - 2] > jazda(g, g['TT'][p[2]][p[3]]) and s[m + 1] - s[m] < 10: s[m] -= 1; zm += 1; break
                    n0 = tr[d[2]][5]; o = 3 * d[3] + 2
                    if s[m - 1] == n0[o - 2] and p[0] <= d[0] and p[5] and d[6]: n0[o] += 1; zm += 1; break
                else: SP.append(popis)
    if not zm:
        for p in SP: print('KRIŽOVANIE', *p)
    return zm


def zapis():
    kod = open(os.path.join(T, 'grafikon.py')).read(); g = {'__name__': 'x'}; sys.argv = ['x', os.path.join(A, 'siet'), '', '', '']; J = lambda f: json.load(open(os.path.join(A, f)))
    exec(kod.split('# stanice grafikonu')[0], g); P, G, X, E = json.load(open(VON)), J('grafikon.json'), J('trate.json'), g['E']; ST = [s[0] for s in g['ST']]; RZ = [s[4] if len(s) > 4 else 1435 for s in g['ST']]
    
    for st, L in g['POS'].items():  # v stanici s výhybňou sa stojí na jej koľajach, nie na jednokoľajke pred výhybkou
        dn = [q for q in L if 5 < q[1] < E[q[0]][1][-1] - 5]
        if RZ[st] == 1000 and dn: g['POS'][st] = dn
    g['POS'][ST.index('Pekná Vyhliadka')] = [q for q in g['POS'][ST.index('Pekná Vyhliadka')] if any(k == ST.index('Horný Smokovec') for k, _ in E[q[0]][2]['st'])]  # len koľaj do Lomnice, nie súbežná do Popradu
    uz = lambda t: RZ[t[5][0]] == 1000; von = [i for i, t in enumerate(G['tr']) if uz(t)]; mim = G['mim'] - sum(1 for i in von if i < G['mim'])
    if von:  # predošlý zápis preč aj so sledmi na konci zoznamu
        N = min(j for i in von for j in X['t'][i]); s = set(von); X['t'] = [t for i, t in enumerate(X['t']) if i not in s]; G['tr'] = [t for i, t in enumerate(G['tr']) if i not in s]; assert max(j for t in X['t'] for j in t) < N; X['u'], X['r'] = X['u'][:N], X['r'][:N]
    od = D.date.fromisoformat(G['od']); hx = lambda B: ''.join('%x' % sum(1 << k for k in range(4) if i + k < len(B) and B[i + k]) for i in range(0, len(B), 4)); tr = []; g['G'] = {}
    naj = {}
    for v in P.values():
        for a, b in zip(v['zas'], v['zas'][1:]): k = (ST.index(a[0]), ST.index(b[0])); naj[k] = min(naj.get(k, 99), b[1] - a[2])
    for c, v in sorted(P.items(), key=lambda q: int(q[0])):
        Z = [(ST.index(s), a, b) for s, a, b in v['zas']]; k = hx(kalendar(v['dni'], od, G['dni']))
        if k not in G['cal']: G['cal'].append(k)
        o = []
        for n, (s, a, b) in enumerate(Z): o += [s, a * 2 if a < b or n in (0, len(Z) - 1) else min(b * 2 - 1, Z[n - 1][2] * 2 + naj[Z[n - 1][0], s] * 2), b * 2]
        for (a, _, _), (b, _, _) in zip(Z, Z[1:]):
            kl = '%d-%d' % (a, b)
            if kl not in G['g'] or kl not in g['G']: p = g['cesta'](a, b, max(3000, g['math'].hypot((g['ST'][a][1] - g['ST'][b][1]) / 1e7 * g['KX'], (g['ST'][a][2] - g['ST'][b][2]) / 1e7 * g['KY']) * 1.8)); assert p, (c, ST[a], ST[b]); g['G'][kl] = G['g'][kl] = g['delta'](g['dp']([x for u in p for x in g['usek'](*u[:3])], 60))
        tr.append(['Os ' + c, '', G['cal'].index(k), v['zas'][0][0], v['zas'][-1][0], o])
    g['tr'] = tr; g['dl'] = lambda a, b: g['math'].hypot((g['ST'][a][1] - g['ST'][b][1]) / 1e7 * g['KX'], (g['ST'][a][2] - g['ST'][b][2]) / 1e7 * g['KY'])
    sled = compile('# presný' + kod.split('# presný', 1)[1].split("json.dump({'v': fi")[0].replace('dlho = T[5]', 'dlho = VED.get((T[0], b)) or T[5]'), 'grafikon.py', 'exec'); g['VED'] = {}; cs = g['cesta']; assert 'VED' in sled.co_names

    def cesta(a, b, lim, z=None, dlho=False):  # dlho = číslo hrany, ktorej sa má vlak v stanici b vyhnúť, lebo na nej stojí iný
        if type(dlho) is bool: return cs(a, b, lim, z, dlho)
        L = g['POS'][b]; g['POS'][b] = [q for q in L if q[0] != dlho]; r = cs(a, b, lim, z, False); g['POS'][b] = L; return r
    g['cesta'] = cesta
    for kolo in range(30):
        exec(sled, g); dorovnaj(tr, g); zm = krizovanie(tr, g, G['cal'])
        if not zm: break
    print('kolá', kolo + 1, 'na druhej koľaji', len(g['VED'])); assert not zm, 'križovanie nevyšlo'
    zu, zc = len(X['u']), 1 + max(q >> 1 for r in X['r'] for q in r[::3])
    X['u'] += g['U']; X['r'] += [[v + 2 * zc if i % 3 == 0 else v for i, v in enumerate(r)] for r in g['RR']]; X['t'][mim:mim] = [[j + zu for j in t] for t in g['TT']]; G['tr'][mim:mim] = tr; G['mim'] = mim + len(tr); assert len(X['t']) == len(G['tr'])
    po = [(t[5][k + 2] / 2 - z[2], t[0], z[0]) for t in tr for k, z in zip(range(0, len(t[5]), 3), P[t[0][3:]]['zas'])]; print('odchod neskôr než v poriadku: najviac', max(po), 'viac než minútu', sum(q[0] > 1 for q in po), 'z', len(po))
    v = G['v'].split('t')[0] + 't1'; G['v'] = X['v'] = v
    for f, d in (('grafikon.json', G), ('trate.json', X)): json.dump(d, open(os.path.join(A, f), 'w'), ensure_ascii=False, separators=(',', ':'))
    print(len(tr), 'vlakov, sledov', len(g['U']), 'skoky', g['skok'], 'úvrate', g['uvrat'], 'úsekov koľají', len(g['CID']))


citaj(sys.argv[2:]) if sys.argv[1] == 'citaj' else zapis()
