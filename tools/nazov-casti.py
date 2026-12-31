#!/usr/bin/env python3
"""Zmení názov časti hry s mapou majetku (pôvodne Môj biznis) vo všetkých textoch pre hráča aj správcu.

    python3 tools/nazov-casti.py "Nový názov" [--v "v Novom názve"] [--z "z Nového názvu"] [--g "Nového názvu"] [--pomocnik ../hedlajner-my/plugins/my-help/includes/docs/my-trains.php]

Bez --v, --z a --g píše „v časti Názov“, „z časti Názov“ a „časti Názov“, to sedí pre každý názov, aj viacslovný.
Bez názvu len doplní terajší názov tam, kde po zlúčení cudzej vetvy ostal starý (Môj biznis alebo Magnát). Terajší názov a jeho tvary sú v tools/nazov-casti.json.
Potom treba pustiť tools/dennik/dennik.py a npm run build.
Nemení komentáre, adresy, kľúče v kóde ani staršiu históriu zmien (includes/roadmap.php okrem 1.0.9, data/dennik.json, článok 0.607.0)."""
import argparse, json, pathlib, re

KOREN = pathlib.Path(__file__).resolve().parent.parent
STAV = pathlib.Path(__file__).with_suffix('.json')
KOMENTAR = re.compile(r'^\s*(//|/?\*|#)')
STARE = [('v', 'v Mojom biznise'), ('v', 'v Môj biznis'), ('z', 'z Môjho biznisu'), ('z', 'z Mojho biznisu'), ('g', 'Môjho biznisu'), ('n', 'Môj biznis'),
         ('v', 'v časti Magnát'), ('z', 'z časti Magnát'), ('g', 'časti Magnát'), ('n', 'Magnát')]
# tu sa pôvodný názov spomína zámerne
NECHAJ = ('Môj biznis sa volá', 'predtým Môj biznis', 'Dnes má Môj biznis', "'t' => 'Môj biznis: stanice")
velke = lambda t: t[0].upper() + t[1:]

p = argparse.ArgumentParser()
p.add_argument('nazov', nargs='?')
for k in 'vzg':
    p.add_argument('--' + k)
p.add_argument('--pomocnik')
A = p.parse_args()
teraz = json.loads(STAV.read_text(encoding='utf8'))
novy = teraz
if A.nazov:
    novy = {'n': A.nazov, 'v': A.v or 'v časti ' + A.nazov, 'z': A.z or 'z časti ' + A.nazov, 'g': A.g or 'časti ' + A.nazov}
    if re.search(r"['\"<>&\\`$]", ''.join(novy.values())):
        p.error('názov nesmie mať úvodzovky, apostrof ani znaky < > & \\ ` $')
elif A.v or A.z or A.g:
    p.error('k tvarom treba zadať aj názov')

# starý tvar => nový; dlhšie idú prvé a všetko naraz, aby sa už zmenený text nemenil znova
T = {}
for k, t in [(k, teraz[k]) for k in 'vzgn'] + STARE:
    T.setdefault(t, novy[k])
    if k != 'n':
        T.setdefault(velke(t), velke(novy[k]))
VZOR = re.compile('(' + '|'.join(map(re.escape, NECHAJ)) + r')|(?<!\w)(' + '|'.join(map(re.escape, sorted(T, key=len, reverse=True))) + r')(?!\w)')


def oprav(f, len_riadok=''):
    f, n = pathlib.Path(f), 0

    def zmen(m):
        nonlocal n
        if m[1]:
            return m[1]
        n += T[m[2]] != m[2]
        return T[m[2]]
    von = [r if len_riadok not in r or KOMENTAR.match(r) else VZOR.sub(zmen, r) for r in f.read_text(encoding='utf8').splitlines(True)]
    if n:
        f.write_text(''.join(von), encoding='utf8')
        print(f, n)


for d, v in (('src', '*.js'), ('includes', '*.php'), ('data', '*.json')):
    for f in sorted((KOREN / d).rglob(v)):
        if f.name not in ('roadmap.php', 'dennik.json'):
            oprav(f)
oprav(KOREN / 'includes/roadmap.php', "array( '1.0.9'")
for s in ('moje-depo.mjs', 'moje-depo-nacitanie.mjs', 'rusnovodici.mjs'):
    oprav(KOREN / 'tools/skusky' / s)
if A.pomocnik:
    oprav(A.pomocnik)
STAV.write_text(json.dumps(novy, ensure_ascii=False) + '\n', encoding='utf8')
