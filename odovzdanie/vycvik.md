# Výcvik rušňovodiča a popisy vozidiel

## Čo je kde
- `data/vycvik/*.txt`: učivo a otázky. `includes/vycvik.php`: server (čítanie, testy, skúška, preukaz, zámok misií, nastavenie). `src/vycvik.js`: okno v hre.
- `src/historia-viac.js`: podrobné popisy a ďalšie roky do depa, záložky kreslí `src/historia.js`.
- Skúšky: `php tools/skusky/vycvik.php`, `node tools/skusky/vycvik.mjs /tmp/obr` (HRA=1 aj v zostavenej hre), `node tools/skusky/popisy.mjs`.

## Zápis učiva
`# id|názov|hodiny|blok`, `zdroj: …`, `## nadpis časti`, potom riadky: obyčajný text, `- ` odrážka, `@ návesť | popis` obrázok návestidla (názvy sú v `NAV` v `src/vycvik.js`), `! ` ako je to v hre, `~ ` odhad, `% schéma | popis` obrázok zo `src/vycvik-schemy.js` (ide na pravú stranu knihy), `= situácia | pole: hodnota; *pole: hodnota | vysvetlenie` cvičný lístok (hviezdička je chyba, bez nej je lístok v poriadku), `& kresba | veta` posledný riadok každej časti: kresba zo `src/vycvik-kresby.js` a veta „Zapamätaj si“ na pravej strane (namiesto kresby `-`, keď má časť schému, návesti alebo lístky). Tento riadok sa neráta do času čítania. Obrázok musí ukazovať to, o čom je strana (majiteľ 30. 12.). Text je celý vľavo, veľkosť písma si vyberie `pismo()`. Nová časť potrebuje kresbu aj vetu, overí to `tools/skusky/vycvik-kniha.mjs`.
Za časťami sú otázky: `? otázka` alebo `? [návesť] otázka`, `+ správna`, tri razy `- nesprávna`. `> zadanie` a riadky `1. krok` je situácia na ústnu skúšku.
Id kapitoly nesmie byť `pis`, `ust`, `jazda`, `cvic` ani `pult`. Po pridaní časti do prečítanej kapitoly ju hráč musí dočítať.

## Vzhľad Učebnica
Majiteľ 30. 12. vybral návrh 2 (návrhy kreslí `tools/navrhy-vycvik`). Okno je cez celú obrazovku, každá časť kapitoly je jedna dvojstrana (`strany()` rozdelí text a obrázky), na mobile sú strany pod sebou. Otáča sa tlačidlom alebo šípkami. Fotky sú v `assets/vycvik/`, sú to snímky z hry. Skúška `tools/skusky/vycvik.mjs`.

## Testy bez čítania a cvičný rušeň
Majiteľ 30. 12.: testy sa dajú robiť aj bez čítania, výcvik však odporúča čítanie a cvičné jazdenie. Tlačidlo Test má každá kapitola v obsahu, na úvodnej strane je Odporúčaná cesta. Kto prečíta celé učivo, zvládne všetky cvičenia aspoň na jednu hviezdičku a má preukaz (na poradí nezáleží), dostane zadarmo rušeň 742 (`mytn_cvicny_daj()`). Je jeden na účet (jedinečný `raz` v tabuľke pohybov a user meta `mytn_cvicny_rusen`) a nedá sa predať. Rad 742 a pravidlá vybral koordinátor. Skúška `php tools/skusky/cvicny-rusen.php`.

## Zoznam značiek a 3D modely
Majiteľ 30. 12.: zoznam značiek s 3D modelmi, vysvetlením a otázkami v testoch. Texty sú len na jednom mieste, v kapitolách `znacky` a `navesti` v `data/vycvik/3-prevadzka.txt` (riadky `@ obrázok | názov. význam`), zoznam z nich skladá `mytn_vycvik_znacky()` (akcia `znacky`). Modely kreslí `src/znacky-3d.js`: značky volaním `znacka()` zo `src/znacky.js`, návestidlá `World.signal()`, takže zmena modelu v hre sa prejaví aj v učebnici. Obrázok `z` + druh značky + číslo, napríklad `zs-8`, `n` + druh návestidla, ostatné sú svetelné návesti. Otázka s obrázkom: `? [zv] text`. Nová značka v hre = riadok v kapitole, otázka a prípadne výrez vo `VYREZ`.
Význam návestí 40, 41, 53, 55, 56, 81, 82 a 123 a 124 je z predpisu Ž 1 (iwan.eu07.pl/sk/Z1), pri návestiach pre elektrickú prevádzku sme overili názvy, opis postupu pri zberači je z ich názvu a z poradia v hre. Označník je návesť 90, námedzník 53, húkanie od výstražného kolíka čl. 303c pri návesti 104. `zar` + číslo je druh zarážadla (0 až 4), `kriz` je priecestie bez svetiel. Miesto zastavenia je náš návrh, v učebnici je to napísané. Skúška `tools/skusky/znacky.mjs`.

## Cvičné jazdenie
`src/trenazer.js`, päť cvičení na úvodnej strane učebnice (ovládače, rozjazd, presné zastavenie, skúška brzdy, príkaz Stoj). Zoznam je v `CVICENIA` v `src/vycvik.js`, najkratšie časy v `MYTN_VY_CVIC`. Jazdí sa na rušni 742 so štyrmi vozňami v stanici Vrútky (od 1.0.7), na poludnie, bez ostatných vlakov. Počas cvičenia sa neukladá jazda, po návrate má hráč svoj vlak, stanicu aj dennú dobu. Hviezdičky pamätá účet (akcia `cvicenie`), počíta ich hra, server stráži len začiatok a najkratší čas. Hranice hviezdičiek sú náš odhad. Pred cvičením aj pred skúšobnou jazdou je obrazovka načítania (`nacCakaj` v `src/main.js`). Skúška `tools/skusky/trenazer.mjs`, `CAST=4` skúša obrazovku načítania.

## Inštruktor
Majiteľ 30. 12. 2026 súhlasil. `src/instruktor.js`: v misiách online ide s hráčom, ktorý ešte nemá preukaz a výcvik ho zamyká (`profil.vycvik.zam`), hneď napíše, čo robí zle a prečo, a na karte po misii je zhrnutie. Len text, bez hlasu a zvuku. Zapína a vypína sa v učebnici pri kroku Cvičné jazdy (`instruktor` v store), v jazde tlačidlom Bez inštruktora. Na skúšobnej jazde nie je. Body ani odmenu nemení. V cvičeniach v kabíne ukazuje chyby hneď v okne trenažéra (`rada()` v `src/trenazer.js`). Hranice (kedy je brzdenie neskoré, prudké, ťah naraz) sú náš odhad. Skúška `tools/skusky/instruktor.mjs`.

## Zámok misií
Pri prvom spustení sa zapne pre nových hráčov, tak rozhodol majiteľ 30. 12. 2026. Mení sa v My Trains, Prehľad, Výcvik rušňovodiča. Bez preukazu potom ostávajú osobné vlaky, servis trate a voľná jazda. Účty založené pred spustením (30. 12. 2026 4:40, `MYTN_VY_STARI`) výcvik nepotrebujú (dá sa vypnúť). Rozhoduje len dátum registrácie na webe, nie jazdy, XP ani peniaze, takže sa nikto neoslobodí dodatočne. Kto má starý účet a hru začne hrať až teraz, výcvik tiež nepotrebuje. Kto výcvik dokončí, má všetky oprávnenia vždy, aj keď je zámok vypnutý. Pozastavenie za trestné body platí ďalej.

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

## Parný rušeň
- Dobrovoľný krátky kurz (majiteľ 30. 12. súhlasil s výcvikom, povinný byť nemá): 5 lekcií v `data/vycvik/para/*.txt`, jeden test (12 otázok, 10 minút, 80 %), zadarmo, osvedčenie. Request má `kurz: 'p'`, stav hráča je v user meta `mytn_parny`. Nič neodomyká ani nezamyká, k preukazu ani k cvičnému rušňu sa neráta. `data-vycvik="p"` otvorí okno rovno na ňom. Krátke kurzy (s, p) spája `mytn_vycvik_kratky()` a `kratky()`.
- Cvičenia `CVICENIA_P` (obsluha kotla, príprava na odchod, jazda pod parou) sú v `src/trenazer.js` ako `k_k`, `k_p`, `k_j`, najkratšie časy v `MYTN_VY_CVICP`. Jazdí sa na požičanom rušni 3202 so súpravou `hurban`, hráč ho tým nezíska. `PARA.rucne` v `src/kotol.js` dá kuričovi voľno aj mimo náročnej obtiažnosti. Krúžok na prvku kreslí `start.terc()`.
- Hranice hviezdičiek, tlaku a vody v cvičeniach sú náš odhad podľa toho, ako rýchlo sa v hre míňa voda a oheň.
- Fotka `assets/vycvik/para.jpg` je snímka z hry (`FOTKA=1 CAST=5`). Skúšky: `php tools/skusky/para.php`, `CAST=5 node tools/skusky/trenazer.mjs`.
- Neskúšané: skutočný telefón a skutočný server.

## Zdroje
- Parný rušeň: TM 55-270 Operation of Railroads, 1945 (govinfo.gov), anglická Wikipédia (Backhead, Fusible plug), kevinboone.me/steam101.html, vyhláška 245/2010 Z. z. § 6 ods. 2 a príloha 1 (prax, hodiny).
- Výpravca: vyhláška 351/2010 Z. z. § 14 až § 23, ponuka práce na úrade práce (upsvr.gov.sk), článok noviny.sk 425456 (niekoľko mesiacov zaškoľovania).
- Výcvik a skúšky: vyhláška 245/2010 Z. z. (od 1. 1. 2027 v znení 368/2026 Z. z.), zákon 514/2009 Z. z. Pravidlá jazdy: vyhláška 351/2010 Z. z. Návesti: predpis Ž 1.
- Vozidlá: anglická Wikipédia (články o radoch ČSD a ZSSK, Škoda 109E, ČD 471), Railvolution (jednotky 660 a 661, Vectron 383), Railway Gazette (KISS 561, jednotka 861), označenie vozňov podľa UIC.

## Odhady
Hranica 80 %, počty otázok, časy, tri cvičné jazdy a 60 km, 75 bodov na skúšobnej jazde, zoradenie krokov ako ústna skúška, rozdelenie hodín medzi kapitoly v okruhoch 7.2 až 7.4. Texty o používaní vozňov vychádzajú z ich konštrukcie. Podiel bodov a časy sú konštanty `MYTN_VY_*`.

## Skúšobná komisia vo Vrútkach (od 1.0.7)
Majiteľ 31. 12. 2026: testy rušňovodičov, jazdy aj skúšky, sa robia v stanici Vrútky. Miesto určuje `MYTN_VY_MIESTO` v `includes/vycvik.php`. Skúšobná jazda sa uzná len z misie, ktorá sa vo Vrútkach začala (`mytn_vycvik_miesto`), nehoda na vlaku odinakiaľ skúšku neruší. Prihláška si pamätá `jm`; kto sa prihlásil ešte pred zmenou, `jm` nemá a smie jazdu začať kdekoľvek. Učebnica má tlačidlo „Ísť do stanice Vrútky“ a v ponuke Hrať online sú vhodné vlaky označené. Písomná a ústna skúška sa otvoria v menu Výcvik alebo pešo dverami komisie (`DVERE_V` v `src/stanica-vnutri.js`). Od 1.0.9 je za nimi miestnosť `src/komisia-izba.js` (kreslí ju `src/herna.js`, kód miestnosti pre online `k`): komisia, lavice, prístroj a tabuľa volajú `vyc.skuska('ust' | 'pis' | 'psy' | 'jazda')`, zavretie okna vráti hráča do miestnosti. Počas nočnej misie s drezinou sú dvere zamknuté. Vnútro je vymyslené, skutočnú miestnosť nepoznáme. Otázky, ceny a podmienky preukazu sa nezmenili. Skúška `tools/skusky/skuska-vrutky.mjs`.

## Psychotest (od 1.0.8)
Majiteľ 31. 12.: psychotesty do výcviku pre rušňovodičov a ďalších, nie sú povinné, povinné až po zlyhaní rušňovodiča, dobrovoľne kedykoľvek. Tlačidlo je v kurze rušňovodiča aj výpravcu, na preukaz ani skúšku nemá vplyv.
- `includes/psychotesty.php`: výber úloh, bodovanie, REST `/psychotest`, meta `mytn_psychotest`. `src/psychotesty.js`: okno.
- Pre iný súbor: `mytn_psy_vysledok( $uid )` vráti null alebo `ok`, `b`, `t` (ms); akcia `mytn_psy_hotovo( $uid, array( ok, b, t, kde ) )`; v hre `psy.otvor( { kde: 'nemocnica', hotovo: ( v ) => {} } )`, null = zavreté bez dokončenia. Miesto `kde` hlási hra, oprávnenie na vyšetrenie si preto overuje vyšetrovňa sama.
- Povinnosť po zlyhaní, predvolanie a zákaz drží vyšetrovňa v Pezinku, nie tento súbor.
- Doložené: oblasti skúšania podľa prílohy č. 9 vyhlášky 245/2010 Z. z. (od 1. 1. 2027 ju mení vyhláška 368/2026 Z. z.). Náš návrh: podoba piatich úloh, časy, priemer 70 a najmenej 40 bodov v každej, 16 situácií v `MYTN_PSY_SITUACIE`.
- Reakcie a riadenie rýchlosti meria hra, server kontroluje len rozsah a najkratší čas. Neskúšané na skutočnom telefóne.

## Odovzdanie testu a obrázky otázok (1.0.11)

- Každý test má číslo. Server si pamätá výsledok posledného testu (`vy`), druhé odovzdanie toho istého testu ho len vráti. Hra stratené odovzdanie dvakrát zopakuje.
- Rozrobený test je odložený v prehliadači (`mytn-test-…`), po obnovení stránky sa dá dokončiť, kým je otvorený aj na serveri.
- Pri preskúšaní sa hra raz za pol minúty a pri chybe odovzdania pýta, či preukaz medzitým nevrátil správca.
- Keď sa z hry odstráni značka, treba zmeniť aj jej otázku. Otázku bez obrázka hra serveru nahlási (`bez`) a server ju nedá, `tools/skusky/otazky.mjs` ju nájde.

## Neskúšané
Celá skúšobná jazda v skutočnej hre so serverom na webe. Vyhodnotenie sa skúša len na serverovom kóde.

## Popisy vozidiel: doplnky z 30. 12. 2026

`src/historia-doplnky.js` pridáva ďalšie časti (`D`) a roky (`RD`) k `src/historia-viac.js`. Nové vozidlo musí mať záznam v historia-viac.js, doplnok je dobrovoľný.

- Rušne 110, 130, 181, 210, 720, 730, 731, 736: atlaslokomotiv.net (`loko-RAD.html`). Ďalej 130: vlaky.net 003311, 731 a 735: loco-info.com, 110 a 210: trainsdepot.org, 736: zoszv.sk, 181 až 183: loco-info.com/locomotive/12943.
- Motorové vozne: vlaky.net 002793 (811), 002838 (812), 003625 a 003638 (850), sita.sk (813).
- Osobné vozne, počty, miesta a vyradenie: vagonweb.cz, popisy vozňov ZSSK. Nákladné: parostroj.net (Raj, Es, Res, Falls, Taes).
- Služobné: vlaky.net 003313 (MUV 69), 002833 (MVTV 2), 002595 (stroje), história na zsr.sk (koľajnice, podvaly, žeriavy), plassertheurer.com (podbíjanie).
- Zdroje sa rozchádzajú: koniec výroby 210 (1983 alebo 1988) a roky prestavby 736 (naša stará tabuľka mala 2003 až 2009). Pri 736 je teraz len začiatok.
- Bez doplnku: vozidlá, ku ktorým sa nič overené nenašlo (napríklad Rils, Tdgns, Hadgs).
