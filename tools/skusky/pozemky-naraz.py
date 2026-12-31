#!/usr/bin/env python3
"""Viac pozemkov pri trati na skutočnom WordPresse a MariaDB: hráč má pozemok zo starej verzie, nahrá sa nová a kúpi druhý.
HRA=<priečinok novej verzie> python3 -I tools/skusky/pozemky-naraz.py <WordPress> <priečinok starej verzie>
Prostredie (vlastná databáza, dvaja hráči, spomalené zápisy) si berie z biznis-naraz.py. Asi minúta."""
import os, sys
NOVA = os.path.realpath(os.environ.get('HRA') or os.path.join(os.path.dirname(__file__), '../..')); STARA = os.path.realpath(sys.argv[2])
Z = open(NOVA + '/tools/skusky/biznis-naraz.py').read().split('\n'); a = Z.index('srv = db = None'); k = next(i for i, l in enumerate(Z) if l.startswith('    srv = subprocess.Popen'))
__file__ = NOVA + '/tools/skusky/biznis-naraz.py'; exec('\n'.join(Z[:a]).replace('sys.exit', 'exit')); R = STARA
T = 'wp_mytn_pozemky'
try:
    srv = db = None; exec('if 1:\n' + '\n'.join(Z[a + 2:k + 1]))
    A, B = Hrac('hraca', 2), Hrac('hracb', 3); sql('UPDATE wp_mytn_profil SET xp = 100000')
    M = json.load(open(NOVA + '/assets/pozemky.json'))['p']; st = lambda h, **d: h.r('pozemky', akcia='stav', **d)[1]
    def index(): return sorted(set(sql(f'SHOW INDEX FROM {T}').split('\n')[i].split('\t')[2] for i in range(len(sql(f'SHOW INDEX FROM {T}').split('\n')))))
    s0 = st(A); print('   ', 'stará verzia, kľúče', index())
    cena = lambda m: int(php(f"echo mytn_poz_cena('{m['id']}');"))
    ponuka = lambda V: set(json.loads(php(f"echo wp_json_encode(array_values(array_filter({json.dumps(V).replace(chr(34), chr(39)).replace('[', 'array(').replace(']', ')')},'mytn_poz_vponuke')));"))); I = [m['id'] for m in M]; V0 = ponuka(I); P1 = next(m for m in M if m['id'] in V0)
    ucet(A, 90000000); ucet(B, 90000000)
    c, j = A.r('pozemky', akcia='kup', poz=P1['id'], nazov='Prve depo', cena=cena(P1)); ok('stará verzia: prvý pozemok kúpený', c, 200) if c == 200 else ok('stará verzia: prvý pozemok kúpený', j, 200)
    plat1 = cis(f"SELECT plat FROM {T} WHERE poz='{P1['id']}'")
    # nová verzia cez starú
    for x in ('includes', 'data', 'assets'): os.remove(f'{P}/{x}'); os.symlink(f'{NOVA}/{x}', f'{P}/{x}')
    shutil.copy(NOVA + '/my-trains.php', P); os.killpg(srv.pid, signal.SIGKILL); srv.wait(); exec(Z[k].strip()) # nový server, starý si pamätá cestu k starým súborom
    naraz([lambda: A.f('')] * 6 + [lambda: st(A)] * 6); K = index(); ok('starý kľúč hrac zmizol, poz ostal jedinečný', ['hrac' in K, 'poz' in K, 'majitel' in K], [False, True, True])
    s = st(A); ok('pozemok zo starej verzie ostal', [q['poz'] for q in s['moje']], [P1['id']]); ok('zaplatená suma sa nezmenila', cis(f"SELECT plat FROM {T} WHERE poz='{P1['id']}'"), plat1)
    volne = []; V1 = ponuka(I); print('    v ponuke:', len(V0), 'predtým,', len(V1), 'teraz')
    cn = cena
    def kup(h, m, naz='Depo dva', **x): return h.r('pozemky', 60, akcia='kup', poz=m['id'], nazov=naz, cena=x.get('cena', cn(m)))
    ucet(A, 900000000); ucet(B, 900000000)
    for m in M:
        if len(volne) >= 6: break
        if m['id'] not in V1 or m['id'] == P1['id'] or m['m'] in {q['m'] for q in volne}: continue
        volne.append(m)
    P2, P3, P4, P5, P6 = volne[:5]
    V = naraz([lambda: kup(A, P2)] * 8); ok('druhý pozemok 8-krát naraz: kúpi sa raz', ano(V), 1) if ano(V) == 1 else ok('druhý pozemok 8-krát naraz: kúpi sa raz', V[:2], 1)
    ok('druhý pozemok zaplatený raz', 900000000 - ma(A), cn(P2)); sedi('druhý pozemok', A)
    ok('hráč má dva pozemky', sorted(q['poz'] for q in st(A)['moje']), sorted([P1['id'], P2['id']]))
    V = naraz([lambda i=i: kup(A if i % 2 else B, P3) for i in range(10)]); ok('dvaja hráči naraz o jeden pozemok: má ho jeden', [ano(V), cis(f"SELECT COUNT(*) FROM {T} WHERE poz='{P3['id']}'")], [1, 1]); sedi('dvaja o jeden', A, B)
    print('    odpoveď druhému:', sorted({j.get('message') for c, j in V if c != 200}))
    ucet(B, cn(P4) + 10); V = naraz([lambda: kup(B, P4), lambda: kup(B, P5), lambda: kup(B, P4), lambda: kup(B, P5)]); ok('peniaze len na jeden z dvoch: do mínusu sa nejde', [ano(V) <= 1, ma(B) >= 0], [True, True]); sedi('peniaze na jeden', B)
    ok('nezaplatený pozemok nikomu neostal', cis(f"SELECT COUNT(*) FROM {T} WHERE poz IN ('{P4['id']}','{P5['id']}')"), ano(V))
    # stavba na druhom pozemku nemení prvý
    ucet(A, 900000000); s = st(A, moj=P2['id']); ok('otvorí sa vybraný pozemok', s['ja']['poz'], P2['id'])
    D0 = json.load(open(NOVA + '/data/depo-objekty.json')); t0 = next(k for k in ('strom', 'lampa', 'lavicka', 'plot', *D0) if k in D0 and not D0[k].get('zamok') and D0[k].get('l', 99) < 12); c0 = s['nast'].get('c', {}).get(t0, D0[t0]['c'])
    o = dict(t=t0, x=0, z=0, r=0); V = naraz([lambda: A.r('pozemky', 60, akcia='uloz', moj=P2['id'], rev=s['ja']['rev'], o=[o], cena=c0)] * 6); ok(f'stavba ({t0}) na druhom 6-krát naraz: raz', ano(V), 1) if ano(V) == 1 else ok('stavba na druhom raz', V[:2], 1); sedi('stavba', A)
    q = {x['poz']: x['n'] for x in st(A)['moje']}; ok('stavba je len na druhom pozemku', [q.get(P1['id']), q.get(P2['id'])], [0, 1])
    ok('cudzí pozemok sa meniť nedá', B.r('pozemky', akcia='uloz', moj=P2['id'], rev=2, o=[], cena=0)[0] == 200, False)
    ok('premenovanie platí len pre vybraný', [A.r('pozemky', akcia='premenuj', moj=P2['id'], nazov='Nove meno')[0], sorted(x['nazov'] for x in st(A)['moje'] if x['poz'] in (P1['id'], P2['id']))], [200, ['Nove meno', 'Prve depo']])
    s = st(A, moj=P2['id']); vk = round((cis(f"SELECT plat FROM {T} WHERE poz='{P2['id']}'") + c0) * s['nast'].get('vykup', 70) / 100); ucet(A, 1000)
    V = naraz([lambda: A.r('pozemky', 60, akcia='predaj', moj=P2['id'], cena=vk)] * 8); ok('predaj 8-krát naraz: peniaze raz', ma(A), 1000 + vk) if ma(A) == 1000 + vk else ok('predaj raz', [ma(A), V[:2]], 1000 + vk); sedi('predaj', A)
    ok('prvý pozemok po predaji druhého ostal', P1['id'] in [x['poz'] for x in st(A)['moje']], True); ok('predaný je zase voľný', P2['id'] in st(A)['obs'], False)
    t = open(D + '/php.log').read() if os.path.exists(D + '/php.log') else ''; ok('bez chýb PHP a databázy', sorted({l[23:260] for l in t.splitlines() if re.search('Fatal|Warning|Notice|database error|databázy|Deprecated', l) and 'WordPress.org' not in l}), [])
finally:
    if srv: os.killpg(srv.pid, signal.SIGKILL)
    if db: db.terminate(); db.wait()
    shutil.rmtree(D, ignore_errors=True)
print(f'Nesedí: {len(ZLE)}' if ZLE else 'Všetko sedí'); sys.exit(1 if ZLE else 0)
