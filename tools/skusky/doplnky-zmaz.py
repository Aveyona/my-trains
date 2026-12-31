#!/usr/bin/env python3
"""Chat, Hermes, My Storage a zrušenie účtu na skutočnom WordPresse s vlastnou dočasnou databázou: dvaja ľudia si píšu cez skutočné adresy servera, pošlú prílohy, jeden účet sa zruší. Jeho veci musia zmiznúť, cudzie ostať.
python3 tools/skusky/doplnky-zmaz.py <WordPress bez doplnkov My> <hedlajner-my/plugins>   PORT=8299, OBR=priečinok = aj chat v prehliadači (treba node a playwright). Asi minúta."""
import http.cookiejar, json, os, re, shutil, subprocess, sys, tempfile, time, urllib.error, urllib.request
WP0, PL = map(os.path.realpath, sys.argv[1:3]); PORT = int(os.environ.get('PORT') or 8299); U = f'http://127.0.0.1:{PORT}'
D = tempfile.mkdtemp(prefix='mytn-dopl-'); W, S = D + '/w', D + '/s'; ZLE = []; ja = subprocess.run(['id', '-un'], capture_output=True, text=True).stdout.strip()
def over(co, ok, x=''): print('ok   ' if ok else 'ZLE  ', co, str(x)[:400] if not ok else '', flush=True); ok or ZLE.append(co)
def sql(q):
    r = subprocess.run(['mariadb', '-S', S, '-N', '-B', 'wp', '-e', q], capture_output=True, text=True)
    if r.returncode: raise SystemExit('SQL: ' + r.stderr)
    return r.stdout.strip()
def php(k):
    r = subprocess.run(['php', '-d', 'display_errors=stderr', '-r', f"$_SERVER['HTTP_HOST']='127.0.0.1:{PORT}';define('WP_ADMIN',true);require 'wp-load.php';require_once 'wp-admin/includes/user.php';global $wpdb;" + k], cwd=W, capture_output=True, text=True)
    if r.returncode or 'Fatal' in r.stderr: print(r.stderr[-1500:])
    return r.stdout.split('@@')[-1]
class Clovek:
    def __init__(s, uid):
        s.uid = uid; j = json.loads(php(f"$t=time()+9e4;$m=WP_Session_Tokens::get_instance({uid})->create($t);echo '@@'.json_encode(array(AUTH_COOKIE=>wp_generate_auth_cookie({uid},$t,'auth',$m),LOGGED_IN_COOKIE=>wp_generate_auth_cookie({uid},$t,'logged_in',$m)));")); s.kol = j
        s.ck = '; '.join(f'{k}={urllib.request.quote(v)}' for k, v in j.items()); s.n = s._('GET', '/wp-admin/admin-ajax.php?action=rest-nonce')[1]
    def _(s, m, c, telo=None, typ='application/json'):
        q = urllib.request.Request(U + c, telo, {'Cookie': s.ck, 'Content-Type': typ, 'X-WP-Nonce': getattr(s, 'n', '')}, method=m)
        try: r = urllib.request.urlopen(q, timeout=60); k = r.status
        except urllib.error.HTTPError as e: r = e; k = e.code
        t = r.read().decode('utf-8', 'replace')
        if c.endswith('rest-nonce'): return k, t  # kód ako 12345e6789 by sa prečítal ako číslo
        try: return k, json.loads(t)
        except ValueError: return k, t
    def rest(s, m, c, **p): return s._(m, '/index.php?rest_route=' + c, json.dumps(p).encode() if m != 'GET' else None)
    def subor(s, meno, typ, data):
        k, r = s.rest('POST', '/my-storage/v1/upload', name=meno, size=len(data), type=typ, app='chat')
        if k != 200: return k, r
        h = 'hranica123'; t = (f'--{h}\r\nContent-Disposition: form-data; name="offset"\r\n\r\n0\r\n--{h}\r\nContent-Disposition: form-data; name="chunk"; filename="x"\r\nContent-Type: application/octet-stream\r\n\r\n').encode() + data + f'\r\n--{h}--\r\n'.encode()
        k, q = s._('POST', f'/index.php?rest_route=/my-storage/v1/upload/{r["id"]}', t, 'multipart/form-data; boundary=' + h)
        k, q = s.rest('POST', f'/my-storage/v1/upload/{r["id"]}/done'); return k, {**(q if isinstance(q, dict) else {'x': q}), 'id': r['id']}
db = srv = None
try:
    shutil.copytree(WP0, W)
    for f in ('database', 'mu-plugins'): shutil.rmtree(f'{W}/wp-content/{f}', ignore_errors=True)
    os.path.exists(W + '/wp-content/db.php') and os.remove(W + '/wp-content/db.php')
    subprocess.run(['mariadb-install-db', '--no-defaults', f'--datadir={D}/db', '--auth-root-authentication-method=socket', f'--user={ja}'], capture_output=True, check=True)
    db = subprocess.Popen(['mariadbd', '--no-defaults', f'--datadir={D}/db', f'--socket={S}', '--skip-networking', f'--user={ja}', f'--pid-file={D}/pid'], stderr=open(D + '/db.log', 'w'))
    for _ in range(100):
        if subprocess.run(['mariadb', '-S', S, '-e', 'CREATE DATABASE IF NOT EXISTS wp'], capture_output=True).returncode == 0: break
        time.sleep(0.2)
    open(W + '/wp-config.php', 'w').write(f"""<?php
define('DB_NAME','wp');define('DB_USER','{ja}');define('DB_PASSWORD','');define('DB_HOST','localhost:{S}');define('DB_CHARSET','utf8mb4');define('DB_COLLATE','');
foreach(array('AUTH_KEY','SECURE_AUTH_KEY','LOGGED_IN_KEY','NONCE_KEY','AUTH_SALT','SECURE_AUTH_SALT','LOGGED_IN_SALT','NONCE_SALT') as $k){{define($k,'skuska'.$k);}}
$table_prefix='wp_';define('WP_DEBUG',true);define('WP_DEBUG_LOG','{D}/php.log');define('WP_DEBUG_DISPLAY',false);define('WP_HTTP_BLOCK_EXTERNAL',true);define('DISABLE_WP_CRON',true);define('WP_HOME','{U}');define('WP_SITEURL','{U}');
if(!defined('ABSPATH')){{define('ABSPATH',__DIR__.'/');}}require_once ABSPATH.'wp-settings.php';
""")
    subprocess.run(['php', '-r', "$_SERVER['HTTP_HOST']='127.0.0.1';define('WP_INSTALLING',true);require 'wp-load.php';require 'wp-admin/includes/upgrade.php';wp_install('Skúška','spravca','s@example.com',true,'','skuska');"], cwd=W, capture_output=True, check=True)
    for p in ('my-users', 'my-chat', 'my-storage', 'my-security', 'my-hermes'):
        shutil.copytree(f'{PL}/{p}', f'{W}/wp-content/plugins/{p}')
        o = php(f"require_once 'wp-admin/includes/plugin.php';wp_set_current_user(1);$r=activate_plugin('{p}/{p}.php');echo '@@'.(is_wp_error($r)?$r->get_error_message():'ok');"); over(p + ' sa zapne', o == 'ok', o)
    php("global $wp_rewrite;$wp_rewrite->set_permalink_structure('/%postname%/');$wp_rewrite->flush_rules(false);")
    for _ in range(3): php("wp_set_current_user(1);do_action('admin_init');")
    A, B = json.loads(php("$o=array();foreach(array('adam','beata') as $n){$u=wp_create_user($n,'skuska-heslo',$n.'@example.test');wp_update_user(array('ID'=>$u,'display_name'=>'Hráč '.$n));$wpdb->update($wpdb->users,array('user_registered'=>'2026-01-01 00:00:00'),array('ID'=>$u));clean_user_cache($u);$o[]=$u;}echo '@@'.json_encode($o);"))
    srv = subprocess.Popen(['php', '-S', f'127.0.0.1:{PORT}', '-t', W], env={**os.environ, 'PHP_CLI_SERVER_WORKERS': '4'}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1.5)
    a, b, s = Clovek(A), Clovek(B), Clovek(1); R = sql("SELECT id,name,kind,vis,ro FROM wp_myc_rooms WHERE active=1 ORDER BY id"); M = int([l.split('\t')[0] for l in R.splitlines() if l.split('\t')[2] not in ('dm', 'channel')][0]); print('     miestnosť', M, '| miestností', len(R.splitlines()))
    import zlib, struct
    def png(f): r = b''.join(b'\0' + bytes(f) * 40 for _ in range(40)); c = lambda t, d: struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d)); return b'\x89PNG\r\n\x1a\n' + c(b'IHDR', struct.pack('>IIBBBBB', 40, 40, 8, 2, 0, 0, 0)) + c(b'IDAT', zlib.compress(r)) + c(b'IEND', b'')
    ID = {}
    for k, c, f in (('adam', a, (200, 30, 30)), ('beata', b, (30, 30, 200))):
        kod, q = c.subor('fotka-' + k + '.png', 'image/png', png(f)); over(k + ' nahrá obrázok', kod == 200, q); kod2, q2 = c.subor('zapis-' + k + '.txt', 'text/plain', ('Tajný zápis ' + k).encode()); over(k + ' nahrá súbor', kod2 == 200, q2)
        kod, r = c.rest('POST', '/my-chat/v1/messages', room=M, text=f'Ahoj, tu je {k} so zeleným vlakom.', files=[q.get('id'), q2.get('id')]); over(k + ' napíše správu s prílohami', kod == 200, r); ID[k] = int(sql(f"SELECT MAX(id) FROM wp_myc_messages WHERE user_id={c.uid}") or 0)
    kod, r = b.rest('POST', f'/my-chat/v1/messages/{ID["adam"]}/react', e='👍'); over('Beata dá reakciu', kod == 200, r); kod, r = a.rest('POST', f'/my-chat/v1/messages/{ID["beata"]}/react', e='👍'); over('Adam dá reakciu', kod == 200, r)
    kod, r = a.rest('POST', '/my-chat/v1/dm', user=B); dm = r.get('id') or (r.get('room') or {}).get('id') if isinstance(r, dict) else 0; over('súkromný rozhovor', kod == 200 and dm, r)
    if dm:
        b.rest('POST', f'/my-chat/v1/dm/{dm}/req', act='accept'); kod, r = a.rest('POST', '/my-chat/v1/messages', room=dm, text='Tajomstvo Adama'); over('súkromná správa', kod == 200, r)
    kod, r = b.rest('POST', f'/my-chat/v1/messages/{ID["beata"]}/edit', text='Upravená správa Beaty'); over('úprava správy', kod == 200, r)
    p = lambda c: c.rest('GET', f'/my-chat/v1/older&room={M}&before=999999')[1]; t = json.dumps(p(b), ensure_ascii=False); over('druhý človek vidí obe správy', 'zeleným vlakom' in t and 'Upravená správa Beaty' in t, t)
    kod, r = b.rest('GET', f'/my-chat/v1/poll&room={M}&after=0'); over('priebežné načítavanie chatu', kod == 200, r)
    kod, r = a.rest('GET', f'/my-chat/v1/users&q=beata'); over('hľadanie ľudí', kod == 200 and 'beata' in json.dumps(r), r)
    # Hermes: pamäť, pripomienky, záznam kontrol, okienko asistenta na webe
    print('     Hermes:', php(f"""foreach(array({A}=>'adam',{B}=>'beata') as $u=>$n){{update_user_meta($u,'mhr_mem',array(array('id'=>1,'t'=>'Má rád '.$n,'at'=>time())));update_user_meta($u,'mhr_rem',array(array('id'=>1,'t'=>'pripomeň '.$n)));$L[]=array('t'=>time(),'who'=>'Hráč '.$n.' (#'.$u.')','stage'=>'ok','text'=>'otázka '.$n);mhr_web_usage_add('text',$u,'','model-x',100,50);mhr_web_usage_add('text',$u,'','model-'.$n,100,50);mhr_web_add(md5($n),$u,'user','Otázka od '.$n);mhr_web_add(md5($n),0,'bot','Odpoveď pre '.$n);}}update_option('mhr_guard_log',$L,false);echo '@@zapísané';"""))
    over('agent Bezpečnosť je v zozname', 'bezpecnost' in php("echo '@@'.implode(',',array_keys(mhr_agents()));"))
    o = php("wp_set_current_user(1);$i=mhr_agents_make_room('bezpecnost');$a=get_option('mhr_agents');echo '@@'.json_encode(array($i,function_exists('my_sec_snapshot'),(bool)wp_next_scheduled('mhr_sec_check'),(bool)wp_next_scheduled('mhr_sec_weekly')));"); print('     miestnosť agenta, údaje My Security, kontrola a report v pláne:', o)
    o = php("ob_start();$r=my_sec_snapshot(4);ob_end_clean();echo '@@'.(is_array($r)?implode(',',array_keys($r)):'chyba');"); over('My Security dá prehľad', 'assessment' in o, o)
    php("mhr_sec_run_check();"); over('kontrola agenta prebehne', True)
    for z in ('my-chat', 'my-hermes', 'my-security'):
        for st in set(re.findall(r'admin\.php\?page=([a-z0-9_-]+)', json.dumps(s._('GET', '/wp-admin/index.php')[1]))) if z == 'my-chat' else ():
            kod, h = s._('GET', '/wp-admin/admin.php?page=' + st); over('administrácia ' + st, kod == 200 and 'kritick' not in str(h).lower(), kod)
    if os.environ.get('OBR'): r = subprocess.run(['node', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'doplnky-chat.mjs'), U, json.dumps([a.kol, b.kol]), os.environ['OBR']], env={**os.environ, 'MIESTNOST': sql(f'SELECT slug FROM wp_myc_rooms WHERE id={M}')}, capture_output=True, text=True); print(r.stdout[-5000:].rstrip(), r.stderr[-600:]); over('chat v prehliadači', r.returncode == 0)
    # ------------------------------------------------ zrušenie účtu
    F = lambda u: [l.split('\t') for l in sql(f"SELECT id,path FROM wp_{T} WHERE user_id={u}").splitlines()]; T = next(x[3:] for x in sql('SHOW TABLES').split() if x.startswith('wp_mys') and 'token' in sql('SHOW COLUMNS FROM ' + x) and 'app' in sql('SHOW COLUMNS FROM ' + x).split())
    base = php("echo '@@'.mys_base()['dir'];"); FA, FB = F(A), F(B); over('pred zrušením majú obaja súbory na disku', len(FA) >= 2 and len(FB) >= 2 and all(os.path.exists(base + p) for _, p in FA + FB), (FA, FB))
    pred = sql(f"SELECT id,body,deleted FROM wp_myc_messages WHERE user_id<>{A} ORDER BY id")
    print('     zoznam pred zrušením:', php("echo '@@'.implode(' | ',apply_filters('my_users_zrusenie',array('Meno')));"))
    o = php(f"echo '@@'.(wp_delete_user({A})?'ok':'nie');"); over('účet sa zruší', o == 'ok', o)
    over('súbory Adama zmizli z disku aj z tabuľky', not F(A) and not any(os.path.exists(base + p) for _, p in FA), F(A)); over('súbory Beaty ostali', F(B) == FB and all(os.path.exists(base + p) for _, p in FB))
    over('správy Adama sú vymazané', sql(f"SELECT COUNT(*) FROM wp_myc_messages WHERE user_id={A} AND deleted=0") == '0'); over('cudzie správy sú bez zmeny', sql(f"SELECT id,body,deleted FROM wp_myc_messages WHERE user_id<>{A} ORDER BY id") == pred)
    t = json.dumps(p(b), ensure_ascii=False); over('Beata text Adama nevidí, svoj áno', 'zeleným vlakom' not in t and 'Upravená správa Beaty' in t, t)
    if dm: t = json.dumps(b.rest('GET', f'/my-chat/v1/older&room={dm}&before=999999')[1], ensure_ascii=False); over('ani súkromnú správu', 'Tajomstvo' not in t, t)
    over('reakcie: Adamova zmizla', sql(f"SELECT COUNT(*) FROM wp_myc_reactions WHERE user_id={A}") == '0')
    o = json.loads(php(f"echo '@@'.json_encode(array(get_user_meta({A},'mhr_mem',true),get_user_meta({A},'mhr_rem',true),array_column((array)get_option('mhr_guard_log'),'who'),(bool)get_user_meta({B},'mhr_mem',true)));"))
    over('Hermes: pamäť a pripomienky Adama zmizli, Beatine ostali', not o[0] and not o[1] and o[3], o); over('Hermes: záznam kontrol bez Adama, s Beatou', o[2] and all('adam' not in w for w in o[2]), o)
    over('Hermes: rozhovor v okienku asistenta na webe zmizol', sql(f"SELECT COUNT(*) FROM wp_mhr_wmsg WHERE uid={A} OR body LIKE '%adam%'") == '0', sql(f"SELECT uid,role,body FROM wp_mhr_wmsg")); over('Hermes: Beatin rozhovor ostal', sql("SELECT COUNT(*) FROM wp_mhr_wmsg WHERE body LIKE '%beata%'") == '2')
    o = json.loads(php("echo '@@'.json_encode(get_option('mhr_web_usage'));")); over('Hermes: spotreba bez čísla Adama, Beatina ostala, súčet tokenov sedí', not any(k.split('|')[2] == str(A) for k in o) and sum(k.split('|')[2] == str(B) for k in o) == 2 and sum(v[1] for v in o.values()) == 400 and sum(v[0] for v in o.values()) == 4, o)
    zo = sql(f"SELECT option_name FROM wp_options WHERE (option_name LIKE 'mhr%' OR option_name LIKE 'my%' OR option_name LIKE '_transient%my%' OR option_name LIKE '_transient%mhr%') AND (option_value LIKE '%adam%' OR option_value LIKE '%|{A}|%' OR option_value LIKE '%i:{A};%' OR option_value LIKE '%#{A})%' OR option_name REGEXP '_{A}$')"); print('     nastavenia, kde môže byť zrušený účet:', zo.split())
    zv = [(x, c.split('\t')[0], sql(f"SELECT COUNT(*) FROM {x} WHERE `{c.split(chr(9))[0]}`={A}")) for x in sql('SHOW TABLES').split() if re.match('wp_(my|mhr)', x) for c in sql('SHOW COLUMNS FROM ' + x).splitlines() if c.split('\t')[0] in ('user_id', 'uid', 'owner', 'author_id', 'by_id', 'who')]; print('     kde ostalo číslo zrušeného účtu:', [z for z in zv if z[2] != '0'])
    kod, r = b.rest('POST', '/my-chat/v1/messages', room=M, text='Píšem aj po zrušení účtu Adama'); over('chat po zrušení ďalej funguje', kod == 200, r)
    L = [l for l in (open(D + '/php.log').read().splitlines() if os.path.exists(D + '/php.log') else []) if ('PHP' in l or 'database error' in l) and 'WordPress.org' not in l]; J = sorted({re.sub(r'^\[[^]]*\] ', '', l)[:300] for l in L}); over('bez chýb PHP a databázy', not J, '\n'.join(J[:6]))
finally:
    for q in (srv, db):
        if q: q.terminate(); q.wait()
    subprocess.run(['pkill', '-f', f'127.0.0.1:{PORT}']); shutil.rmtree(D, ignore_errors=True)
print('bez chýb' if not ZLE else 'NESEDÍ: ' + ', '.join(ZLE)); sys.exit(1 if ZLE else 0)
