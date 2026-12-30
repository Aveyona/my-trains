# Výcvik rušňovodiča a popisy vozidiel

## Čo je kde
- `data/vycvik/*.txt`: učivo a otázky. `includes/vycvik.php`: server (čítanie, testy, skúška, preukaz, zámok misií, nastavenie). `src/vycvik.js`: okno v hre.
- `src/historia-viac.js`: podrobné popisy a ďalšie roky do depa, záložky kreslí `src/historia.js`.
- Skúšky: `php tools/skusky/vycvik.php`, `node tools/skusky/vycvik.mjs /tmp/obr` (HRA=1 aj v zostavenej hre), `node tools/skusky/popisy.mjs`.

## Zápis učiva
`# id|názov|hodiny|blok`, `zdroj: …`, `## nadpis časti`, potom riadky: obyčajný text, `- ` odrážka, `@ návesť | popis` obrázok návestidla (názvy sú v `NAV` v `src/vycvik.js`), `! ` ako je to v hre, `~ ` odhad, `= situácia | pole: hodnota; *pole: hodnota | vysvetlenie` cvičný lístok (hviezdička je chyba, bez nej je lístok v poriadku).
Za časťami sú otázky: `? otázka` alebo `? [návesť] otázka`, `+ správna`, tri razy `- nesprávna`. `> zadanie` a riadky `1. krok` je situácia na ústnu skúšku.
Id kapitoly nesmie byť `pis`, `ust`, `jazda`, `cvic` ani `pult`. Po pridaní časti do prečítanej kapitoly ju hráč musí dočítať.

## Zámok misií
Pri prvom spustení sa zapne pre nových hráčov, tak rozhodol majiteľ 30. 12. 2026. Mení sa v My Trains, Prehľad, Výcvik rušňovodiča. Bez preukazu potom ostávajú osobné vlaky, servis trate a voľná jazda. Kto pred zapnutím dokončil aspoň jednu misiu, výcvik nepotrebuje (dá sa vypnúť). Kto výcvik dokončí, má všetky oprávnenia vždy, aj keď je zámok vypnutý. Pozastavenie za trestné body platí ďalej.

## Kurz výpravcu
- Lekcie `data/vycvik/vypravca/*.txt` (rovnaký zápis, zatiaľ 8 lekcií), stav hráča v user meta `mytn_vypravca`. Request má navyše `kurz: 'v'`.
- Cvičný pult: úlohy skladá a posudzuje `includes/vycvik-pult.php`, kreslí `src/cvicny-pult.js`. Je to vymyslená stanica, na skutočnú premávku nemá vplyv. Cvičenie sa môže opakovať, na skúške treba 7 z 8 a žiadnu nebezpečnú chybu.
- Riadenie premávky: voľba v administrácii pri výcviku. Pri prvom spustení sa nastaví, že stačia XP alebo kurz (rozhodol majiteľ). Dá sa zvoliť aj len XP alebo oboje. Kontroluje to `mytn_riadenie_smie()` a v hre `riadZam()`.
- Zásahy mimo výcviku: `includes/online.php` (mytn_riadenie_smie), `includes/page.php` (riadenie.os, riadenie.kurz), `src/main.js` (riadZam, new Vycvik), `src/menu.js` (položka Výcvik), `src/online.js` (skuskaHtml), `src/misie.js`, `includes/misie.php`, `kariera.php`, `tresty.php`, `admin.php`.
- Dĺžku skutočného kurzu výpravcu sme nenašli, preto pri lekciách nie sú hodiny.

## Kolok
Pred záverečnou skúškou sa platí kolok, predvolene 66 € za rušňovodiča a 77 € za výpravcu (`MYTN_VY_KOLOK`, `MYTN_VY_KOLOKV`, mení sa v administrácii pri výcviku, 0 = zadarmo). Platí sa zvlášť za rušňovodiča a výpravcu, v cene sú dva opravné pokusy. Po treťom neúspechu sa platí znova. Že opravné pokusy sú v cene, je naše čítanie zadania.

## Kurz sprievodcu
- Zámerne krátky a lacný (želanie majiteľa 30. 12.): 4 lekcie v `data/vycvik/sprievodca/*.txt`, aj s kontrolou lístkov na cvičných lístkoch a hlásením rušňovodičovi, bez testov po lekciách, jeden test (12 otázok, 10 minút, 80 %), po ňom hneď preukaz. Stav hráča je v user meta `mytn_sprievodca`, request má `kurz: 's'`.
- Oprávnenie: na serveri `mytn_sprievodca_ma( $uid )`, v hre `CFG.hrac.profil.vycvik.spr`. Prvok s `data-vycvik="s"` otvorí okno rovno na tomto kurze.
- Kolok 20 € v herných peniazoch, mení sa v administrácii pri výcviku (option `mytn_sprievodca_kolok`), v cene sú dva opravné pokusy. Výška, počet otázok a opravné pokusy sú náš návrh.
- Skúška: `php tools/skusky/sprievodca.php`, v prehliadači je súčasťou `tools/skusky/vycvik.mjs`.

## Zdroje
- Výpravca: vyhláška 351/2010 Z. z. § 14 až § 23, ponuka práce na úrade práce (upsvr.gov.sk), článok noviny.sk 425456 (niekoľko mesiacov zaškoľovania).
- Výcvik a skúšky: vyhláška 245/2010 Z. z. (od 1. 1. 2027 v znení 368/2026 Z. z.), zákon 514/2009 Z. z. Pravidlá jazdy: vyhláška 351/2010 Z. z. Návesti: predpis Ž 1.
- Vozidlá: anglická Wikipédia (články o radoch ČSD a ZSSK, Škoda 109E, ČD 471), Railvolution (jednotky 660 a 661, Vectron 383), Railway Gazette (KISS 561, jednotka 861), označenie vozňov podľa UIC.

## Odhady
Hranica 80 %, počty otázok, časy, tri cvičné jazdy a 60 km, 75 bodov na skúšobnej jazde, zoradenie krokov ako ústna skúška, rozdelenie hodín medzi kapitoly v okruhoch 7.2 až 7.4. Texty o používaní vozňov vychádzajú z ich konštrukcie. Podiel bodov a časy sú konštanty `MYTN_VY_*`.

## Neskúšané
Celá skúšobná jazda v skutočnej hre so serverom na webe. Vyhodnotenie sa skúša len na serverovom kóde.
