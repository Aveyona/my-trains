#!/usr/bin/env python3
"""Stránka Vlastníctvo na skutočnom WordPresse a MariaDB: prevod, odobratie, zbúranie, vrátenie peňazí, dvojité kliknutie, oprávnenia a záznam zásahov.
python3 -I tools/skusky/vlastnictvo.py /priečinok/s/wordpressom [priečinok na obrázky]
Prípravu WordPressu berie z peniaze.py, platí tu to isté: databáza `skuska` sa celá vymaže. Do minúty."""
import sys
from pathlib import Path
z = Path(__file__).resolve().parent / 'peniaze.py'; __file__ = str(z); exec(compile(z.read_text().split('\ntry:\n')[0], str(z), 'exec'))
T = 'wp_mytn_pozemky'; L = 'wp_mytn_vlast_log'; ST = 'wp-admin/admin.php?page=my-trains-vlastnictvo'
try:
    php("""global $wpdb;$D=mytn_poz_druhy();$den=86400;$t=time();foreach(array(2,3,4,5,6) as $u){mytn_profil_zaloz($u);}
    $o=fn($i,$t,$x,$z,$r=0,$k=0,$v=null)=>array('i'=>$i,'t'=>$t,'x'=>$x,'z'=>$z,'r'=>$r,'c'=>$D[$t]['c'])+($k?array('k'=>$k):array())+(null===$v?array():array('v'=>$v));
    $j=fn($p,$u,$n,$O,$d)=>$wpdb->insert('wp_mytn_pozemky',array('poz'=>$p,'user_id'=>$u,'druh'=>'depo','nazov'=>$n,'data'=>wp_json_encode($O),'plat'=>40000,'rev'=>3,'cas'=>$t-$d*$den));
    $j('TT1',2,'Depo Trnávka',array($o(1,'hala',-29,-8,0,$t-20*$den),$o(2,'kanc',30,-12,0,$t-19*$den),$o(3,'plocha',5,-6),$o(4,'kolaj',5,10,0,$t-3*$den,array('350Q1','EASQ2')),$o(5,'plot',0,0),$o(6,'lampa',18,2,0,$t-$den)),21);
    $j('LM2',3,'Pod Tatrami',array($o(1,'hala',10,5,30,$t-2*$den),$o(2,'tabula',-30,12,0,$t-$den)),6);$j('LM3',4,'<b>Prázdne</b>',array(),1);
    foreach(array(2,3,5,9,15) as $d){mytn_na_ucet(2,500,'depo','Denný príjem z depa','depo-2-'.$d);$wpdb->query("UPDATE wp_mytn_pohyby SET cas=".(($t-$d*$den)*1000)." WHERE raz='depo-2-$d'");}""")
    A, H = Kto('spravca'), Kto('h2'); poz = lambda i: sql(f"SELECT CONCAT_WS('|', user_id, nazov, rev, skry) FROM {T} WHERE id = {i}"); spr = lambda u: sql(f"SELECT COUNT(*) FROM wp_mytn_zasahy_rv WHERE user_id = {u} AND co = 'majetok'")
    skry = lambda h: dict(re.findall(r'type="hidden" (?:id="\w+" )?name="(\w+)" value="([^"]*)"', h.split('Skontroluj a potvrď')[-1].split('</form>')[0])); posli = lambda q, k=A: k.f('wp-admin/admin-post.php', q)
    def potvrd(i, **d): return A.f(f'{ST}&depo={i}&co={d["co"]}&obj={d.get("obj", 0)}', dict(over=1, text='Skúška', vrat='nic') | d)[1]
    s, h = A.f(ST); ok('zoznam: kto, kde, čo a koľko', [s] + [x in h for x in ('Rýchly Jožo', 'Trnava 1', 'Hala pre rušeň, Kancelária', '84 500 €', '2 500 €', '&lt;b&gt;Prázdne', '<b>Prázdne')], [200, True, True, True, True, True, True, False])
    f = lambda q: [m in A.f(ST + '&s=' + urllib.parse.quote(q))[1].split('Záznam zásahov')[0] for m in ('Rýchly Jožo', 'Zuzka Výhybka')]; ok('hľadanie podľa mena, miesta a objektu, aj bez diakritiky', [f('rychly'), f('Mikuláš'), f('kancel'), f('xyz')], [[True, False], [False, True], [True, False], [False, False]])
    h = A.f(ST + '&depo=1')[1]; ok('detail: plán, dátum aj chýbajúci čas', ['<svg' in h, 'nezapísané' in h, '350Q1' in h, h.count('<polygon'), h.count('<circle')], [True, True, True, 5, 1])
    h = potvrd(1, co='prevod', komu=5, vrat='vykup'); q = skry(h); ok('potvrdenie nič nezmenilo', [poz(1), '59 150 €' in h, q.get('eur')], ['2|Depo Trnávka|3|0', True, '59150'])
    ok('hráč, neprihlásený ani zlý nonce neprejdú', [posli(q, H)[0] >= 400, bool(posli(q, Kto())), posli(q | {'_wpnonce': 'x'})[0], H.f(ST)[0], poz(1)], [True, True, 403, 403, '2|Depo Trnávka|3|0'])
    ok('zmenená suma neprejde', [posli(q | {'eur': 99999999})[0], poz(1), eur(2)], [200, '2|Depo Trnávka|3|0', 102500]); A.f(ST)
    naraz(6, lambda _: posli(q)); posli(q); ok('sedem kliknutí previedlo depo a vrátilo peniaze raz', [poz(1), eur(2), eur(5), sql(f'SELECT COUNT(*) FROM {L}'), spr(2), spr(5)], ['5|Depo Trnávka|4|0', 161650, 100000, '1', '1', '1']); ok('cudzie vozidlá na koľaji neostali', '350Q1' in sql(f'SELECT data FROM {T} WHERE id = 1'), False)
    ok('zárobok sa novému majiteľovi ráta od nuly', php("echo wp_json_encode(mytn_vlast_zarobky());"), '[]'); time.sleep(1.1); php("mytn_na_ucet(5,500,'depo','Denný príjem z depa','depo-5-x');"); ok('a potom mu pribúda', php("echo wp_json_encode(mytn_vlast_zarobky());"), '{"1":{"spolu":500,"d30":500}}')
    ok('hráčovi s depom sa druhé dať nedá', ['už depo má' in potvrd(1, co='prevod', komu=3), 'Skontroluj a potvrď' in potvrd(1, co='prevod', komu=3)], [True, False]); ok('bez dôvodu sa nedá pokračovať', 'Skontroluj a potvrď' in potvrd(1, co='odober', text=' '), False)
    q = skry(potvrd(1, co='zbur', obj=1, vrat='vsetko')); posli(q); posli(q); ok('zbúraná hala, vrátená celá cena raz', [poz(1), eur(5), php("echo implode(',',array_column(mytn_poz_objekty(mytn_vlast_depo(1)),'t'));")], ['5|Depo Trnávka|5|0', 125500, 'kanc,plocha,kolaj,plot,lampa'])
    q = skry(potvrd(1, co='nazov', nazov='Depo Západ')); posli(q); q = skry(potvrd(1, co='skry')); posli(q); posli(q); ok('premenovanie a skrytie', poz(1), '5|Depo Západ|7|1')
    q = skry(potvrd(2, co='odober')); sql(f'UPDATE {T} SET rev = rev + 1 WHERE id = 2'); h = posli(q)[1]; ok('keď hráč medzitým staval, nič sa nestane', [poz(2), 'medzitým zmenilo' in h], ['3|Pod Tatrami|4|0', True])
    posli(skry(potvrd(2, co='odober'))); ok('odobraté bez náhrady', [poz(2), eur(3), spr(3)], ['', 100000, '1'])
    sql(f'RENAME TABLE {L} TO {L}x'); q = skry(potvrd(3, co='odober', vrat='vsetko')); posli(q); ok('bez záznamu sa zásah neurobí', [poz(3), eur(4)], ['4|<b>Prázdne</b>|3|0', 100000]); posli(q); ok('tabuľka sa doplnila a druhý pokus prešiel', [poz(3), eur(4), sql(f'SELECT COUNT(*) FROM {L}')], ['', 140000, '1']); sql(f'DROP TABLE {L}; RENAME TABLE {L}x TO {L}')
    h = A.f(ST)[1].split('Záznam zásahov')[1]; ok('v zázname je čo, komu, koľko a prečo', all(x in h for x in ('Prevedené na hráča', 'Miro Brzdič', '59 150 €', 'Zbúrané', 'Hala pre rušeň', 'Odobraté', 'Skúška', 'spravca')))
    if (R / 'includes/podiely.php').exists(): # podiely v staniciach
        S = php("$k=array_keys(mytn_pod_priemer());usort($k,fn($a,$b)=>mytn_pod_priemer()[$b][0]<=>mytn_pod_priemer()[$a][0]);foreach(array(array(0,2,12),array(0,3,8),array(1,2,5)) as $q){mytn_pod_pridaj($k[$q[0]],$q[1],$q[2],1000+$q[0]);}echo $k[0];")
        PO = ST + '&podiely=1'; maj = lambda u: sql(f"SELECT COUNT(*) FROM wp_mytn_podiely WHERE st = '{S}' AND user_id = {u}"); e2 = eur(2)
        def pp(**d): return skry(A.f(f'{PO}&st={urllib.parse.quote(S)}&hrac=2&co={d["co"]}', dict(over=1, text='Skúška', vrat='vsetko') | d)[1])
        h = A.f(PO)[1]; ok('podiely: zoznam', [x in h for x in (S, '12 %', '12 000 €', 'vlakov denne', 'voľných 29 %')], [True] * 5)
        q = pp(co='prevod', komu=4, ks=5); ok('podiely: hráč ani zlý nonce neprejde', [posli(q, H)[0] >= 400, posli(q | {'hrac': 3})[0], maj(2)], [True, 403, '12'])
        naraz(6, lambda _: posli(q)); posli(q); ok('podiely: sedem kliknutí previedlo 5 % raz', [maj(2), maj(4), maj(3)], ['7', '5', '8'])
        q = pp(co='odober', ks=3); naraz(6, lambda _: posli(q)); posli(q); ok('podiely: odobraté 3 % a peniaze vrátené raz', [maj(2), eur(2) - e2], ['4', 3000])
        posli(pp(co='odober', ks=1, vrat='nic')); ok('podiely: odobraté bez náhrady', [maj(2), eur(2) - e2], ['3', 3000]); ok('podiely: viac, než má, sa nedá', pp(co='odober', ks=9).get('raz'), None)
        q = pp(co='odober', ks=3); sql(f"DELETE FROM wp_mytn_podiely WHERE st = '{S}' AND user_id = 2 LIMIT 1"); posli(q); ok('podiely: keď hráč medzitým predal, nič sa nestane', [maj(2), eur(2) - e2], ['2', 3000])
        h = A.f(PO)[1].split('Záznam zásahov')[1]; ok('podiely: záznam', [h.count('<tr>'), '5 % stanice' in h, '3 000 €' in h], [4, True, True])
    if (R / 'includes/sypky.php').exists(): # sýpky
        PO = ST + '&sypky=1'; sql("INSERT INTO wp_mytn_sypky (st, user_id, plat, cas, zar, vlaky) VALUES ('Senec', 2, 30000, UNIX_TIMESTAMP() - 500000, 2400, 3), ('Trnava', 3, 40000, UNIX_TIMESTAMP() - 90000, 0, 0); INSERT INTO wp_mytn_sypky_jazdy (misia, st, user_id, kto, cas, eur) VALUES (1, 'Senec', 2, 5, UNIX_TIMESTAMP() - 9000, 800)"); maj = lambda: sql("SELECT GROUP_CONCAT(user_id, ':', plat ORDER BY st) FROM wp_mytn_sypky"); e2, e3 = eur(2), eur(3)
        def ps(st, u, **d): return skry(A.f(f'{PO}&st={urllib.parse.quote(st)}&hrac={u}&co={d["co"]}', dict(over=1, text='Skúška', vrat='vsetko') | d)[1])
        h = A.f(PO)[1]; ok('sýpky: zoznam', [x in h for x in ('Senec', 'Trnava', '30 000 €', 'Rýchly Jožo', 'Podiely v staniciach')], [True] * 4 + [(R / 'includes/podiely.php').exists()]); h = A.f(PO + '&jazdy=Senec&maj=2')[1]; ok('sýpky: odvezené náklady', ['Posledné odvezené náklady' in h, 'Miro Brzdič' in h, '800 €' in h], [True] * 3)
        q = ps('Senec', 2, co='prevod', komu=4); ok('sýpky: hráč ani zlý nonce neprejde', [posli(q, H)[0] >= 400, posli(q | {'hrac': 3})[0], maj()], [True, 403, '2:30000,3:40000']); naraz(6, lambda _: posli(q)); posli(q); ok('sýpky: prevedená raz', [maj(), sql(f"SELECT COUNT(*) FROM {L} WHERE typ = 'sypka'")], ['4:30000,3:40000', '1'])
        ok('sýpky: pôvodný majiteľ ju už nemá', ps('Senec', 2, co='odober').get('raz'), None); q = ps('Trnava', 3, co='odober'); naraz(6, lambda _: posli(q)); posli(q); ok('sýpky: odobratá a peniaze vrátené raz', [maj(), eur(3) - e3, eur(2) - e2], ['4:30000', 40000, 0])
    def kusy(meno, karta, typ, tab, k, zaz): # bane a farmy: $zaz = dva riadky (kľúč, hráč, zaplatené, názov, stanica)
        PO = f'{ST}&{karta}=1'; (a, ua, pa, na, sa), (b, ub, pb, nb, sb) = zaz; maj = lambda: sql(f"SELECT GROUP_CONCAT({k}, ':', user_id, ':', plat ORDER BY {k}, user_id) FROM {tab}"); x0, y0 = eur(ua), eur(ub)
        def f(st, u, **d): return A.f(f'{PO}&st={st}&hrac={u}&co={d["co"]}', dict(over=1, text='Skúška', vrat='vsetko') | d)[1]
        r1, r2 = f'{a}:{ua}:{pa}', f'{b}:{ub}:{pb}'; h = A.f(PO)[1]; ok(f'{meno}: zoznam', [x in h for x in (na, sa, nb, sb, 'nav-tab-active')], [True] * 5); ok(f'{meno}: hľadanie', [na in A.f(PO + '&s=' + urllib.parse.quote(q))[1].split('Záznam zásahov')[0] for q in (na.lower(), sa, 'xyz')], [True, True, False])
        h = f(a, ua, co='prevod', komu=4); q = skry(h); ok(f'{meno}: potvrdenie, hráč ani zlý nonce nič nezmenia', ['Skontroluj a potvrď' in h, na in h, posli(q, H)[0] >= 400, posli(q | {'hrac': 5})[0], maj()], [True, True, True, 403, f'{r1},{r2}'])
        s0 = spr(4); naraz(6, lambda _: posli(q)); posli(q); ok(f'{meno}: sedem kliknutí previedlo raz', [maj(), sql(f"SELECT COUNT(*) FROM {L} WHERE typ = '{typ}'"), int(spr(4)) - int(s0), eur(ua) - x0], [f'{a}:4:{pa},{r2}', '1', 1, 0])
        ok(f'{meno}: pôvodný majiteľ už nemá čo stratiť', skry(f(a, ua, co='odober')).get('raz'), None); q = skry(f(b, ub, co='odober')); naraz(6, lambda _: posli(q)); posli(q); ok(f'{meno}: odobraté a peniaze vrátené raz', [maj(), eur(ub) - y0], [f'{a}:4:{pa}', pb])
        y4 = eur(4); q = skry(f(a, 4, co='odober', vrat='nic')); posli(q); ok(f'{meno}: odobraté bez náhrady', [maj(), eur(4) - y4], ['NULL', 0]); h = A.f(PO)[1].split('Záznam zásahov')[1]; ok(f'{meno}: záznam', [h.count('<tr>'), na in h, sa in h, 'Baňa Baňa' in h, sql("SELECT COUNT(*) FROM wp_mytn_zasahy_rv WHERE text LIKE '%baňu Baňa%'")], [4, True, True, False, '0'])
    ma = lambda fn: php(f"echo function_exists('{fn}')?1:0;") == '1'
    if ma('mytn_ban_prehlad'): # v ponuke je zatiaľ jedna baňa, druhý riadok je baňa, ktorá z ponuky zmizla
        sql("INSERT INTO wp_mytn_bane (bana, user_id, plat, cas, od, zar, vlaky) VALUES ('kremnica', 2, 70000, UNIX_TIMESTAMP() - 500000, 0, 9000, 3), ('zrusena', 3, 40000, UNIX_TIMESTAMP(), 0, 0, 0)"); n, st = php("echo MYTN_BANE['kremnica']['n'].'|'.MYTN_BANE['kremnica']['st'];").split('|')
        kusy('bane', 'bane', 'bana', 'wp_mytn_bane', 'bana', (('kremnica', 2, 70000, n, st), ('zrusena', 3, 40000, 'zrusena', '')))
    if ma('mytn_far_prehlad'):
        sql("INSERT INTO wp_mytn_farmy (farma, user_id, plat, cas, hotove, zach, zar) VALUES ('agat', 2, 60000, UNIX_TIMESTAMP() - 500000, 7, UNIX_TIMESTAMP() - 9000, 3000), ('agat', 5, 60000, UNIX_TIMESTAMP(), 1, 0, 0), ('topol', 3, 90000, UNIX_TIMESTAMP(), 3, 0, 0)"); h = A.f(ST + '&farmy=1')[1]; ok('farmy: postup misií', ['Zachránená' in h, '1 z 3' in h, '2 z 3' in h], [True] * 3)
        h = A.f(f'{ST}&farmy=1&st=agat&hrac=2&co=prevod', dict(over=1, text='Skúška', komu=5))[1]; ok('farmy: hráčovi, ktorý ju má, sa druhá dať nedá', ['už takú farmu má' in h, 'Skontroluj a potvrď' in h], [True, False]); sql("DELETE FROM wp_mytn_farmy WHERE user_id = 5")
        kusy('farmy', 'farmy', 'farma', 'wp_mytn_farmy', 'farma', (('agat', 2, 60000, 'Agátový dvor', 'Zemianska Olča'), ('topol', 3, 90000, 'Topoľový majer', 'Čata')))
    # každý druh majetku: odobratie s náhradou, vrátenie späť do pôvodného stavu a druhé vrátenie, ktoré už nič neurobí
    U6 = 6; tm = 'UNIX_TIMESTAMP() - 400000'; sql("UPDATE wp_mytn_profil SET peniaze = 100000 WHERE user_id = 6")
    sql(f'''DELETE FROM wp_mytn_bane; DELETE FROM wp_mytn_farmy; DELETE FROM wp_mytn_sypky; DELETE FROM wp_mytn_podiely;
    INSERT INTO wp_mytn_bane (bana, user_id, plat, cas, od, zar, vlaky) VALUES ('kremnica', 6, 7000, {tm}, 5, 900, 3); INSERT INTO wp_mytn_sypky (st, user_id, plat, cas, zar, vlaky) VALUES ('Senec', 6, 7000, {tm}, 240, 2);
    INSERT INTO wp_mytn_farmy (farma, user_id, plat, cas, hotove, zach, zar) VALUES ('agat', 6, 7000, {tm}, 3, 0, 0);
    INSERT INTO wp_mytn_garaz (id, user_id, rusen, typ, cena, cas, data, op) VALUES (901, 6, 1, '754', 7000, {tm}, '{{"m":"Žltý \"blesk\""}}', '1,2')''')
    php('''global $wpdb;$t=time()-400000;$i=fn($f,$r)=>$wpdb->insert($f(),$r+array('user_id'=>6,'plat'=>7000,'cas'=>$t,'zar'=>50));
    $i('mytn_prm_tab',array('podnik'=>array_key_first(mytn_prm_miesta()),'vlaky'=>1));$i('mytn_let_tab',array('letisko'=>array_key_first(MYTN_LETISKA),'dni'=>2));$i('mytn_sta_tab',array('stadion'=>array_key_first(MYTN_STADIONY),'zapasy'=>2));$i('mytn_kup_tab',array('vlaky'=>4));
    foreach(array(1,2) as $c){$i('mytn_cb_tab',array('c'=>$c,'den'=>mytn_ms_datum(mytn_polnoc()),'plat'=>3500));$i('mytn_pod_tab',array('st'=>'Senec','c'=>$c,'plat'=>3500));}
    update_user_meta(6,'mytn_supravy_moje',wp_slash(wp_json_encode(array(array('n'=>'Moja','rus'=>'754qp1','voz'=>array('Xq1'))))));
    $wpdb->insert('wp_mytn_pozemky',array('poz'=>'TT2','user_id'=>6,'nazov'=>'Šieste','data'=>'[]','plat'=>7000,'cas'=>$t));''')
    K = {k: php(f"echo array_key_first({v});") for k, v in dict(priemysel='mytn_prm_miesta()', letisko='MYTN_LETISKA', stadion='MYTN_STADIONY').items()}; dep = sql(f'SELECT id FROM {T} WHERE user_id = 6')
    def spat(i, **d): q = skry(A.f(f'{ST}&spat={i}')[1]); return q and q | dict(text='Omyl', stiahni='ano') | d
    ok('majetok hráča spolu', [x in A.f(ST + '&kto=1&hrac=6')[1] for x in ('Šieste', 'Senec, 2 %', 'Centrálna banka, 50 %', 'Agátový dvor', 'Kúpele', 'Letisko', 'Štadión', '754QP1')], [True] * 8); ok('zoznam hráčov s majetkom', [x in A.f(ST + '&kto=1&s=sypka')[1] for x in ('hrac=6', 'hrac=2')], [True, False])
    for typ, karta, st, tab, ks in (('podiel', 'podiely', 'Senec', 'podiely', 2), ('cbanka', 'cbanka', 'cbanka', None, 50), ('sypka', 'sypky', 'Senec', 'sypky', 0), ('bana', 'bane', 'kremnica', 'bane', 0), ('farma', 'farmy', 'agat', 'farmy', 0), ('priemysel', 'priemysel', K['priemysel'], None, 0), ('letisko', 'letiska', K['letisko'], None, 0), ('stadion', 'stadiony', K['stadion'], None, 0), ('kupele', 'kupele', 'korytnica', None, 0), ('vozidlo', 'vozidla', '901', 'garaz', 0), ('depo', '', '', 'pozemky', 0)):
        tb = 'wp_mytn_' + tab if tab else php(f"$q=mytn_vlast_tabulky()['{typ}'][0];echo $q();"); obr = lambda: sql(f"SELECT * FROM {tb} WHERE user_id = 6" + (' AND kon = 0' if typ == 'stadion' else '')); r0, e0, meta = obr(), eur(6), php("echo get_user_meta(6,'mytn_supravy_moje',true);")
        if typ == 'depo': q = skry(A.f(f'{ST}&depo={dep}', dict(co='odober', over=1, text='Skúška', vrat='vsetko'))[1])
        else: q = skry(A.f(f'{ST}&{karta}=1&st={urllib.parse.quote(st)}&hrac=6&co=odober', dict(over=1, text='Skúška', vrat='vsetko', ks=ks))[1])
        naraz(4, lambda _: posli(q)); po = [bool(r0), obr(), eur(6) - e0]; z = sql(f"SELECT MAX(id) FROM {L} WHERE od = 6 AND co = 'odober' AND typ = '{typ}'"); w = spat(z)
        ok(f'{typ}: odobraté s náhradou, hráč ani zlý nonce nevráti', [po, posli(w, H)[0] >= 400, posli(w | {'id': 1})[0], obr()], [[True, '', 7000], True, 403, '']); m1 = php("echo get_user_meta(6,'mytn_supravy_moje',true);")
        if typ == 'vozidlo': ok('vozidlo zmizlo zo súpravy, vozeň ostal', ['754qp1' in m1, 'Xq1' in m1], [False, True])
        if typ == 'bana': sql("UPDATE wp_mytn_profil SET peniaze = 10 WHERE user_id = 6"); h = posli(w)[1]; ok('bez peňazí sa náhrada stiahnuť nedá a nič sa nevráti', ['nemá na účte' in h, obr(), eur(6)], [True, '', 10]); sql(f"UPDATE wp_mytn_profil SET peniaze = {e0 + 7000} WHERE user_id = 6")
        naraz(4, lambda _: posli(w)); posli(w); ok(f'{typ}: vrátené presne raz a presne to isté', [obr(), eur(6), php("echo get_user_meta(6,'mytn_supravy_moje',true);")], [r0, e0, meta]); ok(f'{typ}: v zázname je vrátené', ['Vrátené späť' in A.f(ST + (f'&{karta}=1' if karta else ''))[1], spat(z)], [True, {}])
    # diely, ktoré medzitým kúpil iný hráč
    q = skry(A.f(f'{ST}&cbanka=1&st=cbanka&hrac=6&co=odober', dict(over=1, text='Skúška', vrat='nic', ks=50))[1]); posli(q); z = sql(f'SELECT MAX(id) FROM {L}'); cb = php('echo mytn_cb_tab();'); sql(f"INSERT INTO {cb} (c, user_id, plat, cas, den) VALUES (1, 3, 5, 5, '2026-01-01')"); posli(spat(z)); ok('banka: vrátené do voľných dielov', sql(f'SELECT GROUP_CONCAT(c, user_id ORDER BY c) FROM {cb}'), '13,26,36')
    ok('banka: polovica dielu sa odobrať nedá', skry(A.f(f'{ST}&cbanka=1&st=cbanka&hrac=6&co=odober', dict(over=1, text='Skúška', ks=30))[1]).get('raz'), None)
    q = skry(A.f(f'{ST}&cbanka=1&st=cbanka&hrac=6&co=prevod', dict(over=1, text='Skúška', komu=4, ks=25))[1]); naraz(4, lambda _: posli(q)); ok('banka: prevedených 25 % raz', php("echo mytn_cb_ma(4).' '.mytn_cb_ma(6);"), '25 25')
    q = skry(A.f(f'{ST}&cbanka=1&st=cbanka&hrac=6&co=odober', dict(over=1, text='Skúška', vrat='nic', ks=25))[1]); posli(q); z = sql(f'SELECT MAX(id) FROM {L}'); sql(f"INSERT IGNORE INTO {cb} (c, user_id, plat, cas, den) VALUES (1,3,5,5,'2026-01-01'),(2,3,5,5,'2026-01-01'),(3,3,5,5,'2026-01-01'),(4,3,5,5,'2026-01-01')"); h = posli(spat(z))[1]; ok('banka: keď je vypredaná, nič sa nevráti', ['dosť voľných percent' in h, php('echo mytn_cb_ma(6);')], [True, '0'])
    q = skry(A.f(f'{ST}&vozidla=1&st=901&hrac=6&co=prevod', dict(over=1, text='Skúška', komu=4))[1]); naraz(4, lambda _: posli(q)); ok('vozidlo: prevedené', [sql('SELECT user_id FROM wp_mytn_garaz WHERE id = 901'), 'Prevedené' in A.f('wp-admin/admin.php?page=my-trains-dennik')[1]], ['4', True]); ok('stránka banky má odkaz na zásahy', 'cbanka=1' in A.f('wp-admin/admin.php?page=my-trains-centrala')[1], True)
    if ma('mytn_nakupy'): # história nákupov zo zásahov správcu a z pohybov
        HI = ST + '&historia=1'; php("mytn_profil_zaloz(5);mytn_zaplat(5,1234,'bana','Kúpa bane: '.MYTN_BANE['kremnica']['n']);"); hi = lambda q='': A.f(HI + q)[1].split('<tbody>')[-1].split('</tbody>')[0]; h = hi()
        ok('história: kúpa, zásahy aj vrátenie', [x in h for x in ('1 234 €', 'Kúpené', 'Odobral správca', 'Vrátil správca', 'Previedol správca', 'Centrálna banka', '754', 'Miro Brzdič')], [True] * 8)
        v = hi('&druh=vozidlo'); ok('história: vozidlo', [v.count('<tr>'), 'Okuliarnik' in v, 'Vozidlo Rad' in v, 'od hráča' in v, 'Kremnica' in v], [3, True, False, True, False]); ok('história: hráč, záznam a hľadanie', [hi('&hrac=5&druh=bana&cin=kup').count('1 234 €'), 'Vrátil' in hi('&cin=odober'), 'Nič také' in hi('&s=nezmysel'), hi('&s=brzdic&druh=bana').count('1 234 €')], [1, False, True, 1])
        n = int(re.search(r'Záznamov spolu (\d+), strana 1 z (\d+)', A.f(HI)[1])[1]); ok('história: druhé načítanie nič nepridá', [int(re.search(r'Záznamov spolu (\d+)', A.f(HI)[1])[1]) - n, H.f(HI)[0]], [0, 403])
    c = (WP / 'chyby.log'); c = c.read_text() if c.exists() else ''; ok('bez chýb PHP a databázy', sorted(set(x for x in re.findall(r'(?:PHP|WordPress database error).{0,250}', c) if 'wordpress.org' not in x and L not in x)), [])
    if OBR:
        php("""global $wpdb;$wpdb->query("UPDATE wp_mytn_pozemky SET skry=0");$d=time()-9*86400;$wpdb->insert('wp_mytn_pozemky',array('poz'=>'LM2','user_id'=>3,'nazov'=>'Pod Tatrami','data'=>'[{"i":1,"t":"hala","x":10,"z":5,"r":30,"c":25000,"k":'.$d.'},{"i":2,"t":"tabula","x":-30,"z":12,"r":0,"c":500,"k":'.$d.'}]','plat'=>40000,'cas'=>$d));""")
        if ma('mytn_ban_prehlad'): sql("INSERT INTO wp_mytn_bane (bana, user_id, plat, cas, od, zar, vlaky) VALUES ('kremnica', 2, 1500000, UNIX_TIMESTAMP() - 500000, 0, 54000, 3)")
        if ma('mytn_far_prehlad'): sql("INSERT IGNORE INTO wp_mytn_farmy (farma, user_id, plat, cas, hotove, zach, zar) VALUES ('agat', 2, 60000, UNIX_TIMESTAMP() - 500000, 7, UNIX_TIMESTAMP() - 9000, 3000), ('agat', 5, 60000, UNIX_TIMESTAMP() - 90000, 1, 0, 0), ('topol', 3, 90000, UNIX_TIMESTAMP() - 9000, 3, 0, 0)")
        A.f(ST); posli(skry(A.f(f'{ST}&bane=1&st=kremnica&hrac=2&co=odober', dict(over=1, text='Kúpené omylom', vrat='vsetko'))[1])); A.f(ST)
        subprocess.run(['node', str(R / 'tools/skusky/vlastnictvo-obr.mjs'), U, OBR], check=True)
finally: os.killpg(srv.pid, signal.SIGKILL)
print('Nesedí: %d' % zle if zle else 'Všetko sedí'); sys.exit(1 if zle else 0)
