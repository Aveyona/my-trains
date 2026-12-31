# Vydanie z Windows (počítač pYusX)
Skripty na zlúčenie vetiev, kontrolu a nahratie na web. Cesty sú pevné: premenná `D` v skriptoch ukazuje na pracovný priečinok, kam ich treba skopírovať spolu s `node_modules` (playwright, php-parser) a `venv` (playwright, Pillow).
- Zlúčenie: `spoje.sh` (`zl COMMIT "text"`, `obsah ZÁKLAD COMMIT "text"`), spory riešia `slova.py` (`ZAKLAD=commit` pri viacerých spoločných predkoch, `OBA=1` keď obe strany len vkladajú), `strana.py`, `oba.py`, `mytn.py`, obrázky vozidiel `harok.py`. Úplnosť po zlúčení: `slovka.py ZÁKLAD:COMMIT`.
- Pomocník: `pomoc.sh COMMIT…`, na konci vypíše hash.
- Kontrola: `funkcie.py`, `php.cjs`, `hladaj.cjs`, `dym.cjs` (krátka jazda na pozadí bez grafickej karty).
- Vydanie: `vydaj1.sh`, potom `naweb.sh` (`PRVE` poradie, `VYNECH` súbory, ktoré na web nejdú, `NAVYSE` súbory mimo my-trains). Počas nahrávania `sleduj.mjs` a `suhrn.sh`, po ňom `live.cjs`, `web.py`, `zvysky.py`, server premávky `premavka.mjs (v súkromnom repozitári, tools/)`.

## Poradie pri nových PHP súboroch

Keď zmenený PHP súbor volá funkcie z nového súboru, stránka padá (500), kým sa nenahrá aj my-trains.php. Pri 0.605.0 to trvalo asi 20 sekúnd. Nabudúce nahrať najprv nové súbory a my-trains.php s novými require, ale so starým číslom verzie, potom ostatné a nakoniec my-trains.php s novou verziou.

`poradie.py <čo je na webe> <nové>` vypíše poradie súborov na nahratie (nové súbory, my-trains.php so starým číslom, zmeny, my-trains.php s novým číslom). Vyskúša ho `PORADIE=súbor python3 tools/skusky/wordpress.py …`.

`cislo.py 1.0.0` zmení číslo ešte nevydanej verzie všade naraz (hlavička, konštanta, história, článok, míľnik, denník).

## Vydanie podľa zoznamu poradia

- `vydanie.sh`: vydá pripravenú vetvu `vydanie-<N>` podľa `poradie<N>.txt`. Premenné sú opísané v hlavičke, `NASUCHO=1` len overí vstupy.
- `medzistav.py STARY NOVY PORADIE`: v každom kroku nahrávania hľadá PHP funkcie a konštanty, ktoré na webe ešte nie sú. Spusti ho pred každým vydaním.
- `odtlacok.py COMMIT`: odtlačok údajov, ktorý má mať po vydaní server premávky.
- `casy.py COMMIT`: do denníka zmien prenesie časy už vydaných verzií.
- Premenná `NASTROJE` je priečinok s nástrojmi, zoznamami poradia, `node_modules` a `venv`. Bez nej sa použije priečinok skriptu. Cestu s menom používateľa počítača do súborov nepíš, repozitár je verejný.
