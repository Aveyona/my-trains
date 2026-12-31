#!/usr/bin/env python3
"""Misie podľa staníc na skutočnom WordPresse a MariaDB: úplnosť zoznamu, stav, odmena, podmienky, odkazy, oprávnenia, hľadanie.
python3 -I tools/skusky/misie-zoznam.py /priečinok/s/wordpressom [priečinok na obrázky]
Prípravu WordPressu berie z peniaze.py, platí tu to isté: databáza `skuska` sa celá vymaže. Do minúty."""
import html, json
from pathlib import Path
z = Path(__file__).resolve().parent / 'peniaze.py'; __file__ = str(z); exec(compile(z.read_text().split('\ntry:\n')[0], str(z), 'exec'))
KOR = R; S = 'wp-admin/admin.php?page=my-trains-misie'; Z = S + '&pohlad=stanice'
(MU / 'areal.php').unlink(missing_ok=True)
try:
    php('mytn_misie_moje();'); A, H = Kto('spravca'), Kto('h2'); X = json.loads(php("$o=mytn_misie_moje();echo json_encode(array('h'=>$o['hlavne'],'k'=>defined('MYTN_MISIE_PODIEL')?1:0));")); M = X['h']
    a, b = list(M)[:2]; php(f"$o=mytn_misie_moje();$o['hlavne']['{a}']['zap']=0;$o['hlavne']['{b}']['nazov']='Skúška <b>x</b>';$o['hlavne']['{b}']['uroven']=7;unset($o['hlavne']['{list(M)[2]}']);update_option('mytn_misie_moje',$o);")
    s, h = A.f(Z); R = {re.sub('<[^>]+>', '', html.unescape(x.split('<b>')[1].split('</b>')[0])): x for x in h.split('<tr data-s=')[1:]}; t = html.unescape(h)
    ok('stránka pre správcu, nie pre hráča', [s, H.f(Z)[0]], [200, 403]); ok('sú v nej všetky misie z nastavenia', [m['nazov'] for k, m in M.items() if k != b and html.escape(m['nazov'], True).replace('&#x27;', '&#039;') not in h], [])
    ok('vypnutá, odstránená, úroveň a ošetrený názov', [R[M[a]['nazov']].startswith('"vyp"'), R[M[list(M)[2]]['nazov']].startswith('"zmaz"'), 'Skúška &lt;b&gt;x' in h, 'Od úrovne 7' in h], [True] * 4)
    ok('preteky, drezina a odkazy', ['Preteky Košice – Bratislava' in t, 'Nočná zmena vo Vrútkach' in t, 'my-trains-editor&#038;stanica=Vr%C3%BAtky' in h or 'my-trains-editor&stanica=Vr%C3%BAtky' in t, f'#hlavne/{b}' in h], [True] * 4)
    if X['k']: ok('spoločný zoznam: Karči a opravárske', ['Prvé svetlo' in t, 'Najprv predchádzajúca misia: Prvé svetlo' in t, 'Nebrzdí!' in t, 'Automatické brzdy' in t and 'Svadba bez prúdu' in t, h.count('data-t="specialna"') >= 6], [True] * 5)
    if (P / 'includes/herna.php').exists(): ok('herňa', 'Herňa Disrespect' in t)
    # areály: skutočné väzby dáva includes/misie-majetok.php, kým v hre nie je, zastúpi ho skúšobná náhrada
    c1, c2, c3 = list(M)[3:6]; NAH = not (KOR / 'includes/misie-majetok.php').exists()
    if NAH: AR = """<?php function mytn_mj_vazby(){return array('%s'=>array(array('druh'=>'priemysel','id'=>'a1','n'=>'Píla <i>Hrádok</i>','cena'=>450000,'st'=>'Liptovský Hrádok'),array('druh'=>'rdepo','id'=>'d1','n'=>'Čadčianske depo','cena'=>800000,'st'=>'Čadca')),'%s'=>array(array('druh'=>'rdepo','id'=>'d1','n'=>'Čadčianske depo','cena'=>800000,'st'=>'Čadca')));} function mytn_mj_dnes_pocty(){return array('%s'=>3);}""" % (c1, c2, c1); (MU / 'areal.php').write_text(AR)
    php(f"global $wpdb;foreach(array(array(2,'{c3}'),array(2,'{c3}'),array(4,'{c3}'),array(4,'{c1}')) as $q){{$wpdb->insert('wp_mytn_misie',array('user_id'=>$q[0],'druh'=>'osobak','zac'=>1,'ciel'=>2,'km'=>5,'plan'=>1,'start'=>1,'koniec'=>time()*1000,'stav'=>'hotova','data'=>json_encode(array('vl'=>$q[1]))));}}")
    h = A.f(Z)[1]; bun = lambda k: [html.unescape(re.sub(r'\s+', ' ', re.sub('<[^>]+>', ' ', x))).strip() for x in re.findall(r'<td[^>]*>(.*?)</td>', next(x for x in h.split('<tr data-s=')[1:] if '#hlavne/%s"' % k in x), re.S)]
    if NAH:
        ok('areál, cena, dnešné splnenia', [bun(c1)[1], bun(c1)[5], bun(c2)[1], bun(c2)[5]], ['Píla <i>Hrádok</i> 450 000 € , Liptovský Hrádok Čadčianske depo 800 000 € , Čadca'.replace(' €  ', ' € ').replace(' € ,', ' €,'), '3', 'Čadčianske depo 800 000 €, Čadca', '0'])
        ok('filter podľa areálu', [html.unescape(x) for x in re.findall(r'<option value="(?:[+-]|\w+:\w+)">([^<]*)', h)][2:], ['Čadčianske depo (2)', 'Píla <i>Hrádok</i> (1)'])
    ok('misia bez areálu: dvaja rôzni hráči dnes', [bun(c3)[1], bun(c3)[5]], ['–', '2']); dva = set(json.loads(php("require MYTN_DIR.'includes/admin-misie-zoznam.php';echo json_encode(array_keys(mytn_mz_dvaja()));"))); ok('počet hráčov', [bun(k)[4] for k in M if k in dva and k in h][:3] + [bun(c3)[4]], ['2', '2', '2', '1'])
    if NAH: (MU / 'areal.php').unlink(); s, h = A.f(Z); ok('bez údajov o areáloch', [s, 'data-k="areal"' in h, '<th>Areál</th>' in h, '<th>Hráči</th>' in h], [200, False, False, True]); (MU / 'areal.php').write_text(AR)
    e = A.f(S)[1]; ok('editor ostal a má prepínač', ['window.MYTN_MISIE' in e, 'pohlad=stanice' in e, 'window.MYTN_MISIE' in h], [True, True, False])
    print('misií:', len(R), dict((k, h.count(f'<tr data-s="{k}"')) for k in ('hra', 'vyp', 'prip', 'zmaz')))
    if OBR: Path(OBR).mkdir(exist_ok=True); subprocess.run(['node', '-e', """const { chromium } = require('playwright'); (async () => { const [U, O] = process.argv.slice(1), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1300, height: 950 }, deviceScaleFactor: 2 }), E = []; p.on('pageerror', (e) => E.push(e.message));
      await p.goto(U + 'wp-login.php'); await p.fill('#user_login', 'spravca'); await p.fill('#user_pass', 'skuska'); await Promise.all([p.waitForNavigation(), p.click('#wp-submit')]); await p.goto(U + 'wp-admin/admin.php?page=my-trains-misie&pohlad=stanice'); await p.screenshot({ path: O + '/misie.png' });
      await p.fill('[data-k=hladaj]', 'ruzomb'); console.log('hľadanie ruzomb:', await p.textContent('[data-k=pocet]')); await p.fill('[data-k=hladaj]', ''); await p.selectOption('[data-k=stav]', 'zmaz'); await p.screenshot({ path: O + '/misie-pripravuje.png' });
      await p.selectOption('[data-k=stav]', ''); await p.selectOption('[data-k=areal]', { index: 3 }); console.log('filter areálu:', await p.textContent('[data-k=pocet]')); await p.screenshot({ path: O + '/misie-areal.png' });
      await p.setViewportSize({ width: 390, height: 844 }); console.log('šírka na mobile', await p.evaluate(() => document.documentElement.scrollWidth), 'chyby', E); await b.close(); })();""", U, OBR], check=True, cwd=str(z.parents[2]))
    c = (WP / 'chyby.log'); c = c.read_text() if c.exists() else ''; ok('bez chýb PHP a databázy', sorted(set(x for x in re.findall(r'(?:PHP|WordPress database error).{0,250}', c) if 'wordpress.org' not in x)), [])
finally: os.killpg(srv.pid, signal.SIGKILL)
print('Nesedí: %d' % zle if zle else 'Všetko sedí'); sys.exit(1 if zle else 0)
