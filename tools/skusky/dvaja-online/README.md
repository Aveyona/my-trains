# Dvaja hráči naraz na skutočnom WordPresse

Skripty volajú server hry priamo cez PHP ako viac hráčov v tej istej chvíli. Potrebujú miestny WordPress v `/tmp/wp` so zapojeným doplnkom (postaví ho `server-hra.py`) a databázu len na skúšky. Mažú v nej havárie a menia účty, na skutočný web ich nepúšťať. Naraz spúšťať len jeden, databáza je spoločná.

Najprv `php hraci.php` (založí hráčov 2 až 5), potom `python3 <skript>.py`:

- `zrazka.py [0 0.05 1.5]` zrážka hráčov 2 a 3, čísla sú sekundy medzi hláseniami. Má vzniknúť jeden záznam, ten istý vrak a jeden trest.
- `zrazka-beh.py` obe hlásenia v tej istej chvíli, vypíše záznamy. V 0.614.0 vzniknú dva vraky (známa chyba, `mytn_hav_nahlas` nemá zámok).
- `cestujuci.py` pokuta bez lístka (šesť kontrol naraz), kontrolór hráč aj hra, herňa a stávka.
- `zvolen.py` misie Zvolen: poradie, piata pre dvoch, dar 320.2 po šiestej raz, kúpa a predaj sa odmietne.
- `cierna.py` misie z Čiernej nad Tisou: poradie, piata pre dvoch, odmena obom, podiel len u vozmajstra, vozmajster bez práce.
- `bane.py` kúpa baní troma hráčmi naraz.
- `podniky-ruleta.py` kúpa podniku a stávka v rulete naraz.

Skripty vypisujú odpovede servera, výsledok treba prečítať.
