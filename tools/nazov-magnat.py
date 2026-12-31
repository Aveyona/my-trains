#!/usr/bin/env python3
"""Premenuje „Môj biznis“ na „Magnát“ v textoch pre hráča aj správcu (majiteľ 31. 12. 2026). Dá sa pustiť znova, napríklad po zlúčení cudzej vetvy so starým názvom.

    python3 tools/nazov-magnat.py [cesta k my-help/includes/docs/my-trains.php]

Nemení komentáre, adresy, kľúče v kóde ani históriu zmien (includes/roadmap.php, data/dennik.json, článok 0.607.0)."""
import pathlib, re, sys

KOREN = pathlib.Path(__file__).resolve().parent.parent
PRAVIDLA = [(r'\bv Mojom biznise', 'v časti Magnát'), (r'\bV Mojom biznise', 'V časti Magnát'), (r'\bz M[oô]jho biznisu', 'z časti Magnát'), (r'\bZ M[oô]jho biznisu', 'Z časti Magnát'),
            (r'\bM[oô]jho biznisu', 'časti Magnát'), (r'\bv Môj biznis', 'v časti Magnát'), (r'\bV Môj biznis', 'V časti Magnát'), (r'\bMôj biznis', 'Magnát')]
KOMENTAR = re.compile(r'^\s*(//|/?\*|#)')


def oprav(f, len_riadok=''):
    von, n = [], 0
    for r in f.read_text(encoding='utf8').splitlines(True):
        if len_riadok in r and not KOMENTAR.match(r) and not (f.name == 'clanky.php' and ("'moj-biznis'" in r or 'Dnes má Môj biznis' in r)):
            for a, b in PRAVIDLA:
                r, k = re.subn(a, b, r)
                n += k
        von.append(r)
    if n:
        f.write_text(''.join(von), encoding='utf8')
        print(f, n)


for p, v in (('src', '*.js'), ('includes', '*.php'), ('data', '*.json')):
    for f in sorted((KOREN / p).rglob(v)):
        if f.name not in ('roadmap.php', 'dennik.json'):
            oprav(f)
# v histórii zmien sa mení len riadok 1.0.9, v ktorom nový názov prišiel; potom treba pustiť tools/dennik/dennik.py
oprav(KOREN / 'includes/roadmap.php', "array( '1.0.9'")
for a in sys.argv[1:]:
    oprav(pathlib.Path(a))
