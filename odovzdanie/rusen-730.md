# Rušeň 730, rozpracované (29. 12. 2026)

Nevydávať, kým sa neskontroluje vzhľad. Vetva `claude/project-thread-1kjcps`.

## Hotové
- `src/modely/rusne/rad730.js`: prvá podoba zvonku, kabína s dvoma pultmi, údaje, farby, postup štartu. Vzor je 730 617-8.
- `src/modely/rusne/kapota.js`: iné okná na pravom boku (`okna.bokP`), okno s vlastnými rohmi (7. prvok okna), `rucka: 1` vynechá brzdu na stene.
- Zaradenie: `index.js`, `stierac.js`, `hlasy.js`, `vodic.js`, `misie.js`, `historia.js`, `README.md`, `data/cennik.json`, `data/stierace.json` (odmerané).
- `tools/skusky/rusen.mjs`: meranie stieračov funguje, obrázky z depa ešte nie.

## Chýba
- Vzhľad nikto nevidel, zvonku ani v kabíne. V `rusen.mjs` sa po kliknutí na `[data-m=depo]` depo do 60 s neotvorilo (`MYTN.depo.otv`), príčina nezistená. Starý `t.py` mal v nastavení navyše `hrac` a `depoSprava`, skúsiť najprv to.
- Skontrolovať prekrývanie dielov a ovládačov, sklá, štítky, páky, výhľad rušňovodiča (`vodic.js` je odhad), stierače.
- Overiť, že sa zmenou `kapota.js` nezmenili 742, 721, 720, 731, 710, 110, 210.
- Obrázky pre majiteľa, potom commit na vydanie.

## Odhady
- Rohy kabíny sú zjednodušené na pravý uhol, skutočné sú skosené.
- Priradenie pák: ľavá v drážke je kontrolér, pravá priamočinná brzda, veľký otočný prepínač smer.
- Prístroje teploty oleja a paliva sú podľa pultov 730 628 a 638. Brzdiaca hmotnosť, výkon na kolesách a zvuk sú odhad.
- Zdroje uvádzajú aj variant 13,98 m a 69,5 t, použité je 14 m a 68,4 t.

## Podklady (len predloha, nekopírovať)
- Kabína a typový výkres: https://www.prototypy.cz/zobrgal.php?gallery_name=730bo (730kabi1, 730kabi2, 730638kabi1, 730638kabi2, 730628kabi1, 730002kabi1, 730typak)
- Nočný pult 730 016-3: https://www.strojvedouciplzen.cz/index.php?page=fotografie&id=11052
- Zvonku 730 617-8: https://www.railpictures.net/photo/450829
- Ďalšie: atlaslokomotiv.net (730-606), vlaky.net (galéria 003443, snímka 06, bok kabíny 730 006)
