"""Nahrávanie po jednom súbore: v KAŽDOM medzistave sa začne a dokončí misia, sám aj vo dvojici s Dominom, a odmena musí prísť. Predtým sa pozrie, či niektorý súbor nepoužíva
novú funkciu alebo konštantu skôr, než je na webe. Prípravu berie z wordpress.py, misiu z odmena-wordpress.py. Asi 3 minúty.
python3 tools/skusky/odmena-poradie.py <priečinok s WordPressom> <poradie.txt> [čo je na webe, origin/main] [mu-plugin]"""
import os, re, subprocess, sys, tempfile
i = tempfile.mkdtemp(); open(i + '/hosting.ini', 'w').write('serialize_precision=100\n'); os.environ['PHP_INI_SCAN_DIR'] = ':' + i
WP_, PORADIE_ = sys.argv[1:3]; STARA_ = sys.argv[3] if len(sys.argv) > 3 else 'origin/main'; sys.argv = [sys.argv[0], WP_, STARA_, *sys.argv[4:]]
T_ = os.path.dirname(os.path.realpath(__file__)); z = os.path.join(T_, 'wordpress.py'); t = open(z).read(); __file__ = z
a = t.index("    print('== zo staršej"); b = t.index('\nfinally:'); t = t[:a] + '    TEST()\n' + t[b:]
KOD = re.search(r'KOD = r"""(.*?)"""', open(os.path.join(T_, 'odmena-wordpress.py')).read(), re.S)[1]
# dvojica: pomocník Domino s jednou hotovou úlohou, zapísaná ešte pred začiatkom misie, práca tesne pred koncom
DVOJICA = KOD.replace("$P($z);$r=$R(", "$w=wp_create_user('skuska-'.wp_rand(),wp_generate_password(),wp_rand().'@example.test');mytn_profil_zaloz($w);$sp=fn($s,$x=array())=>array('s'=>$s,'vodic'=>$u,'rola'=>'domino','od'=>$ms(),'cis'=>7,'st'=>array(),'voz'=>0)+$x;mytn_spol_uloz($w,$sp($u));mytn_spol_uloz($u,$sp($w));$P($z);$r=$R(", 1).replace("$h=$R(array('akcia'=>'hotovo'", "mytn_spol_uloz($w,$sp($u));mytn_spol_uloz($u,$sp($w,array('kar'=>1,'karc'=>1,'kark'=>array(1),'karn'=>1)));$h=$R(array('akcia'=>'hotovo'", 1).replace("'km'=>round", "'druhy'=>(int)mytn_profil($w)['peniaze']-$e0,'km'=>round", 1).replace("$P($z);$r=$R(", "$e0=(int)mytn_profil($w)['peniaze'];$P($z);$r=$R(", 1)
def symboly(texty):
    o = {}
    for f, s in texty.items():
        for m in re.finditer(r'^\s*(?:function\s+(mytn_\w+)|const\s+(MYTN_\w+))|define\(\s*\'(MYTN_\w+)\'', s, re.M): o[m[1] or m[2] or m[3]] = f
    return o
def TEST():
    G = lambda *q: subprocess.run(['git', '-C', R, *q], capture_output=True, text=True).stdout
    L = open(PORADIE_).read().split(); php_ = lambda v: {f: G('show', f'{v}:{f}') for f in G('ls-tree', '-r', '--name-only', v, 'includes', 'my-trains.php').split() if f.endswith('.php')}
    web, nove = php_(STARA_), php_('HEAD'); S0, S1 = symboly(web), symboly(nove); N = set(S1) - set(S0); print('     nové názvy:', ', '.join(sorted(N)))
    ok_ = lambda s, n: re.search(r"(function_exists|defined)\(\s*'" + n + r"'", s)
    for r in L:
        f, _, cis = r.partition('@')
        if not f.endswith('.php'): continue
        web[f] = nove[f]; ma = {f for f in web if f == 'my-trains.php' or f"'{f}'" in web['my-trains.php']}; je = symboly({f: web[f] for f in ma})
        for g in sorted(ma):
            for n in sorted(N - set(je)):
                if re.search(r'\b' + n + r'\b', web[g]) and not ok_(web[g], n): over(f'po {r}: {g} používa {n}, ktoré ešte nie je na webe', False)
    novy_web(); doplnok(STARA_); zapni(); [otvor('/') for _ in range(4)]
    for r in ['(čo je na webe)'] + L:
        f, _, cis = r.partition('@')
        if f[0] != '(':
            t = open(f'{R}/{f}', 'rb').read(); t = re.sub(rb"(const MYTN_VERSION = ')[^']+", rb'\g<1>' + cis.encode(), t) if cis else t; os.makedirs(os.path.dirname(f'{P}/{f}') or P, exist_ok=True); open(f'{P}/{f}', 'wb').write(t)
            if f.startswith('assets/'): continue
        otvor('/')
        for meno, k in (('sám', KOD), ('dvojica', DVOJICA)):
            o, e, _k = php(ZAV + k); q = o.split('@@')[-1]; j = json.loads(q) if '@@{' in o else {}
            over(f'{r}: {meno}', j.get('odmena', 0) > 0 and j.get('druhykrat') == 0 and (meno == 'sám' or j.get('druhy', 0) > 0) and 'Fatal' not in e, f"{j.get('odmena')} € {j.get('druhy', '')}" if j.get('odmena') else (q[-300:] + ' ' + e[-400:]))
    M = lambda: json.loads(php(ZAV + "echo '@@'.json_encode(array(get_option('mytn_misie_moje'),mytn_vycvik_max??0));".replace(',mytn_vycvik_max??0', ''))[0].split('@@')[1])[0]
    A = M(); novy_web(); doplnok(''); zapni(); [otvor('/') for _ in range(4)]; B = M()
    for c in ('hlavne', 'bocne'): over(f'misie po postupnom nahratí sú rovnaké ako na novom webe ({c})', A[c] == B[c], ', '.join(k for k in set(A[c]) | set(B[c]) if A[c].get(k) != B[c].get(k))[:300])
exec(compile(t, z, 'exec'))
