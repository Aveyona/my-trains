# Rádio v kabíne

Prenosné rádio stojí v každej kabíne na mieste z tabuľky `src/kabradio-miesta.js`. Jej kľúč je označenie kabíny (`typStier`).

Nové vozidlo:

1. Zostav hru (`npm run build`).
2. `node tools/kabradio/miesta.mjs 754 /tmp/m.json` nájde rovnú plochu mimo gombíkov, zápisníka a novín. Bez označenia prejde všetky vozidlá, `1/8` len prvú osminu. Naraz spúšťaj najviac dva behy po ôsmich až desiatich vozidlách, dlhší beh zhodí prehliadač na pamäti.
3. `node tools/kabradio/miesta.mjs zapis /tmp/m.json …` zapíše tabuľku. Zapíše len to, čo je v zadaných súboroch, a riadky s poznámkou `// ručne`, preto jej daj výsledky všetkých vozidiel. Jedno vozidlo je jednoduchšie dopísať ručne.
4. Zostav hru a pozri si snímky: `node tools/kabradio/prehlad.mjs /tmp/kabiny 754`. Rádio nesmie zakryť budíky ani trať.

Skúška celého rádia je `tools/skusky/kabradio.mjs`.
