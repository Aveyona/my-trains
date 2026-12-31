#!/usr/bin/env python3
"""Medzistavy nahrávania: súbory novej verzie pridáva do starej po jednom v poradí zo zoznamu a po každom načíta WordPress a zavolá misie. Hľadá stav, v ktorom by web počas vydania padal.

python3 -I tools/skusky/medzistavy.py /priečinok/wordpressu /stará/verzia /nová/verzia /zoznam/poradia.txt      (databáza musí bežať, asi minúta)
Priečinok doplnku v tomto WordPresse sa prepíše, preto len skúšobný WordPress. Riadok my-trains.php@X = nový hlavný súbor so starým číslom verzie X (nové require, tak ho nahráva vydanie.sh), assets/ sa preskakujú.
"""
import re, shutil, subprocess, sys
from pathlib import Path
W, A, B, Z = map(Path, sys.argv[1:5])
P = W / 'wp-content/plugins/my-trains'
P.mkdir(parents=True, exist_ok=True)
for f in P.iterdir():
    if f.is_symlink() or f.is_file():
        f.unlink()
    else:
        shutil.rmtree(f)
shutil.copy(A / 'my-trains.php', P)
for d in ('includes', 'data'):
    shutil.copytree(A / d, P / d)
(P / 'assets').symlink_to(B / 'assets')
PHP = "$_SERVER['HTTP_HOST']='x';require $argv[1].'/wp-load.php';wp_set_current_user(2);foreach(array('misia'=>array('stav','prijat','hotovo','cescas','misie'),'podiely'=>array('stav'),'priemysel'=>array('stav')) as $c=>$L)foreach($L as $a){$q=new WP_REST_Request('POST','/my-trains/v1/'.$c);$q->set_header('content-type','application/json');$q->set_body(wp_json_encode(array('akcia'=>$a,'id'=>1)));$o=rest_do_request($q);if($o->get_status()>=500)echo 'KOD ',$c,' ',$a,' ',$o->get_status(),' ';}mytn_misie_moje();echo count(apply_filters('mytn_misie_stanic',array())),' ',MYTN_VERSION;"
zle, n, o = 0, 0, ''
for l in Z.read_text().split():
    if l.startswith('assets/'):
        continue
    c = l.split('@')[0]
    (P / c).parent.mkdir(parents=True, exist_ok=True)
    shutil.copy(B / c, P / c); _ = '@' in l and (P / c).write_text(re.sub(r"(Version:\s*|MYTN_VERSION = ')[0-9.]+", lambda m: m[1] + l.split('@')[1].strip(), (P / c).read_text()))
    n += 1
    r = subprocess.run(['php', '-d', 'display_errors=1', '-d', 'serialize_precision=100', '-r', PHP, str(W)], capture_output=True, text=True)
    o = r.stdout + r.stderr
    if r.returncode or re.search('Fatal|Warning|Notice|Deprecated|KOD', o) or not re.search(r'\d+ \d+\.\d+\.\d+\s*$', o):
        zle += 1
        print('ZLE', l, o[-500:])
rozdiel = [str(f.relative_to(B)) for d in ('includes', 'data') for f in (B / d).rglob('*') if f.is_file() and (not (P / f.relative_to(B)).exists() or (P / f.relative_to(B)).read_bytes() != f.read_bytes())]
if rozdiel:
    zle += 1
    print('ZLE v zozname chýbajú zmenené súbory:', rozdiel[:20])
print('súborov', n, 'posledný stav:', o[-40:], 'zlých', zle)
sys.exit(bool(zle))
