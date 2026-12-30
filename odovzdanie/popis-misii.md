# Popis a postup misií

- Každá misia má pred začiatkom vo Vlakovom príkaze Postup po krokoch, Čo treba, Druhý hráč, Ako ho pozvať, Čo mení odmenu a Kedy zlyhá. Počas misie je ten istý postup v paneli jazdy pod tlačidlom Postup misie. Čo robiť práve teraz, hovorí ďalej riadok Teraz.
- Tvar je v `src/postup.js`, texty misií s príbehom v `src/postup-texty.js`. Misii bez zápisu sa postup poskladá podľa druhu vlaku.
- Nová misia: jeden riadok do `POSTUPY`, napríklad

```js
hmoja1: { treba: 'čo k misii treba mať', rola: 'vozmajster', druhy: 'čo robí druhý hráč', k: ['Prvý krok.', 'Druhý krok.', 'Tretí krok.'] },
```

- `k` = 2 až 5 krokov, každý jedna až dve krátke vety, končí bodkou. Štart a zastavenie v cieli sa dopĺňajú samy. `rola` a `druhy` len pre dvoch, `sam: 1` = druhý je dobrovoľný. `eur` a `zle` len keď sa odmena alebo koniec líšia od bežnej misie. `cely: 1` = misia s vlastným začiatkom a koncom.
- Úlohu, ktorá je len v niektorej variácii misie, nesľubovať („Keď panel vyzve…“) a prekvapenie neprezradiť. Prekážky na trati v ľahkej obtiažnosti nie sú.
- Nová rola potrebuje aj text tlačidla v `POZVANKA` (rovnaký ako `pozvankyHtml` v `src/spolocne.js`).
- Skúška: `node tools/skusky/postup.mjs`, v prehliadači `tools/skusky/pribehy.mjs`.
