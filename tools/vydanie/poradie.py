#!/usr/bin/env python3
"""Poradie súborov na nahratie: python3 tools/vydanie/poradie.py <čo je na webe> <nové> > poradie.txt
Najprv includes/server.php (ak sa zmenil), nové súbory, potom my-trains.php s novými require a starým číslom (zapísaný ako my-trains.php@číslo, po ňom počkať asi 5 s),
potom zmenené PHP, údaje, obrázky a zostavený kód, page.php a my-trains.php s novým číslom ako posledné.
Každé poradie treba vyskúšať: PORADIE=poradie.txt python3 tools/skusky/wordpress.py <WordPress> <čo je na webe> <mu-plugin>
a python3 tools/skusky/odmena-poradie.py <WordPress> poradie.txt <čo je na webe> <mu-plugin> (misia sa musí dať dokončiť v každom medzistave)"""
import re, subprocess, sys
stare, nove = sys.argv[1:3]
g = lambda *a: subprocess.run(['git', *a], capture_output=True, text=True, check=True).stdout
Z = [l.split('\t') for l in g('diff', '--no-renames', '--name-status', stare, nove, '--', '.', ':!src', ':!tools', ':!odovzdanie', ':!server', ':!package.json', ':!package-lock.json', ':!*.md', ':!.gitignore').splitlines()]
ver = re.search(r"MYTN_VERSION = '([^']+)'", g('show', stare + ':my-trains.php'))[1]
N = sorted(f for s, f in Z if s == 'A'); M = sorted(f for s, f in Z if s == 'M'); D = [f for s, f in Z if s == 'D']
if D: print('Zmazané súbory, na webe sa nemusia mazať: ' + ', '.join(D), file=sys.stderr)
SKOR = ['includes/spolocne.php', 'includes/letiska.php', 'includes/udalosti.php', 'includes/trasa.php', 'includes/peniaze.php', 'includes/misie-stanic.php', 'includes/posun.php', 'includes/opravar.php', 'includes/autovlak.php', 'includes/rozhodca.php', 'includes/karci.php', 'includes/zmena.php', 'includes/zlato.php', 'includes/banka.php', 'includes/vycvik.php', 'includes/pozemky.php', 'includes/statistika.php', 'includes/zamknute.php', 'includes/vozne.php']  # volajú ich nové súbory alebo zmenené PHP; súbor, ktorý sám volá nové súbory, sem nepatrí (1.0.7: misie, auto, admin-vlastnictvo)
UDAJE = [f for f in M if re.match(r'(data/(misie-.*|kratke-misie|historia|depo-objekty|priemysel)|assets/(pozemky|pozemky-kolaje))\.json$', f)]  # údaje skôr než PHP, ktoré ich číta: texty misií (karci.php), pozemky a ich stavby (pozemky.php)
NAKONIEC = ['includes/preteky.php', 'includes/misie.php', 'includes/sutaz.php'] if 'includes/preteky.php' in M else []  # výsledok pretekov sa zapisuje do stĺpca, ktorý pribudne až s novým číslom verzie: tesne pred ním, aby sa žiadny nestratil
SKOR = [f for f in SKOR if f not in NAKONIEC]
VLAKY = ['assets/grafikony.json', 'assets/grafikon.json', 'assets/trate.json', 'assets/zastavenia.json']  # patria k sebe, nahrávajú sa hneď za sebou
KOD = ['assets/trains.css', 'assets/editor.css', 'assets/modely.js', 'assets/misie.js', 'assets/editor.js', 'assets/trains.js']
php = lambda f: f.startswith('includes/'); ind = lambda L: sorted(L, key=lambda f: (f.rsplit('/', 1)[0], f.endswith('index.json'), f))
PRVE = [f for f in ['includes/server.php'] if f in M]  # zapamätá si údaje pre server premávky skôr, než sa zmenia; po ňom počkať asi 20 s
O = PRVE + ind(f for f in N if not php(f)) + UDAJE + [f for f in N if php(f)] + [f for f in SKOR if f in M] + ['my-trains.php@' + ver]
P = [f for f in M if php(f) and f not in SKOR + PRVE + NAKONIEC and f != 'includes/page.php']; P.sort(key=lambda f: (f != 'includes/vozne.php', f != 'includes/stanice.php', f != 'includes/misie.php', 'admin-' in f, f))
R = [f for f in M if not php(f) and f not in KOD and f != 'my-trains.php']; O += P + ind(f for f in R if f.startswith('data/') and f not in UDAJE) + ind(f for f in R if f.startswith('assets/') and f not in VLAKY + UDAJE) + [f for f in VLAKY if f in M] + [f for f in KOD if f in M]
O += [f for f in NAKONIEC if f in M] + ['includes/page.php'] * ('includes/page.php' in M) + ['my-trains.php']
assert sorted(f for f in O if '@' not in f) == sorted(N + M), set(N + M) ^ set(O)
print('\n'.join(O))
