# Oblaky

Zoznam druhov oblakov spoločnej mapy počasia je v `src/oblaky-druhy.js`, modely v `src/oblaky-modely.js`, kresba v `src/oblaky-kresba.js`.

- `node tools/oblaky/zoznam.mjs`: zo zoznamu vyrobí `data/oblaky.json` pre stránku Oblaky v administrácii. Spustiť po každej zmene zoznamu.
- `node tools/oblaky/nahlady.mjs [priečinok] [poradia]`: nakreslí každý druh mimo hry zďaleka a zblízka (asi minúta). S `NAHLADY=1` uloží aj malé náhľady pre stránku do `assets/oblaky/`. Spustiť po zmene modelov alebo kresby.
