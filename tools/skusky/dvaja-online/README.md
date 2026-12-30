# Dvaja hráči naraz na skutočnom WordPresse

Skripty volajú server hry priamo cez PHP ako viac hráčov v tej istej chvíli. Potrebujú miestny WordPress v `/tmp/wp` so zapojeným doplnkom (postaví ho `server-hra.py`) a databázu len na skúšky. Mažú v nej havárie a menia účty, na skutočný web ich nepúšťať. Naraz spúšťať len jeden, databáza je spoločná.

Najprv `php hraci.php` (založí hráčov 2 až 5), potom `python3 <skript>.py`:

- `zrazka.py [0 0.05 1.5]` zrážka hráčov 2 a 3, čísla sú sekundy medzi hláseniami. Má vzniknúť jeden záznam, ten istý vrak a jeden trest.
- `zrazka-beh.py` obe hlásenia v tej istej chvíli, vypíše záznamy (od 0.615.0 má byť jeden).
- `cestujuci.py` pokuta bez lístka (šesť kontrol naraz), kontrolór hráč aj hra, herňa a stávka.
- `zvolen.py` misie Zvolen: poradie, piata pre dvoch, dar 320.2 po šiestej raz, kúpa a predaj sa odmietne.
- `cierna.py` misie z Čiernej nad Tisou: poradie, piata pre dvoch, odmena obom, podiel len u vozmajstra, vozmajster bez práce.
- `bane.py` kúpa baní troma hráčmi naraz.
- `podniky-ruleta.py` kúpa podniku a stávka v rulete naraz.
- `vojna.py [bunker] [misie] [kanon]` kúpa bunkra štyrmi požiadavkami naraz, šesť vojenských misií pre dvoch, náboje, tri zničené vlaky, náhrada, povolenie, strelec v cudzom vlaku.

Skripty vypisujú odpovede servera, výsledok treba prečítať.
- `prechod-podnik.py /tmp/wp /stará/hra /nová/hra [počet jázd]`: výmena kľúča tabuliek podnikov 0.615 → 0.616, kým hráči hrajú (stránky, kúpy a vlaky naraz, súbory po jednom). Majitelia, jazdy a zárobok musia ostať. Databázu celú vymaže. Asi minúta. Hlásenie „Multiple primary key defined“ zo starej požiadavky je neškodné.
- `banka.py`: pôžička, splátky, omeškanie, splatenie a kúpy naraz, ten istý podnik pre dvoch majiteľov. Do minúty.
- `nezapisana.py`: misia pre dvoch bez práce pomocníka, opakovanie v ten istý deň, pomocník odíde pred cieľom, štyri hlásenia cieľa naraz. Do minúty.
- `restart.py`: reštart misie, bane a misie pre dvoch: platba raz pri súbehu aj opakovaní.
- `auto-vlak.py`: hráč v aute a hráč vo vlaku na serveri: zrážka, pokuta a náhrada raz, taxík, peší hráč pod vlakom.
- `dvaja-auto.py`: to isté v dvoch prehliadačoch s prihlásenými hráčmi, vrak je u oboch rovnaký (`HRA=` zostavená hra, `python3 -I dvaja-auto.py /wordpress [obrázky]`, databázu `skuska` vymaže).
