"""Zmení číslo verzie, ktorá ešte nie je vydaná, všade naraz: python3 tools/vydanie/cislo.py 1.0.0
Staré číslo si prečíta z MYTN_VERSION. Prepíše hlavičku a konštantu v my-trains.php, záznam v includes/roadmap.php, článok a míľnik v includes/clanky.php,
nadpis v tools/dennik/dennik.py a data/dennik.json. Potom treba commit; npm run build netreba, zostavené súbory číslo neobsahujú."""
import os, re, sys
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
nove = sys.argv[1] if len(sys.argv) == 2 else ''
if not re.fullmatch(r'\d+\.\d+\.\d+', nove): sys.exit(__doc__)
citaj = lambda p: open(os.path.join(R, p), encoding='utf-8').read()
stare = re.search(r"MYTN_VERSION = '([\d.]+)'", citaj('my-trains.php'))[1]
if stare == nove: sys.exit('Číslo už je ' + nove)
if f"array( '{nove}'," in citaj('includes/roadmap.php'): sys.exit('Verzia ' + nove + ' už v histórii je')
for p in ('my-trains.php', 'includes/roadmap.php', 'includes/clanky.php', 'tools/dennik/dennik.py', 'data/dennik.json'):
    t, n = re.subn(r"(?<=['\" ])" + re.escape(stare) + r"(?=['\"\n])", nove, citaj(p))
    open(os.path.join(R, p), 'w', encoding='utf-8').write(t); print(f'{p}: {n}x')
print(stare, '->', nove)
