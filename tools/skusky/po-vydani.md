# Skúšky po vydaní

Robí ich tester. Kód hry nemení a nič nenahráva. Každá chyba sa hlási takto: verzia, kroky, čo sa stalo, čo sa malo stať.

## 1. Bez webu, pred každým hlásením (asi 3 minúty)

- Kód servera: `misie-server.php`, `tresty.php`, `rusnovodici.php`, `kroky.php`, `riadenie.php`, `sutaz.php` (posledný riadok „Všetko sedí“).
- Hra: `sutaz.mjs`, `rusnovodici.mjs`, `vyber.mjs`, `narocna.mjs 350 … odvolanie`, `narocna.mjs 350 … odvoz`, `narocna.mjs 363 … nakladka`.

Server je v nich napodobnený. Že prejdú, neznamená, že to ide aj na webe.

## 2. Web bez prihlásenia

- Verzia na webe je tá, ktorá sa vydala, a stránka nemá chyby v konzole ani chýbajúce súbory.
- Menu, voľná jazda, okno prihlásenia.

## 3. Web so skúšobným účtom

Po každom vydaní body 1 až 3 a to, čoho sa vydanie týka. Ostatné raz denne.

1. Prihlásenie, menu, profil, odhlásenie.
2. Preteky Košice – Bratislava: štart, správny vlak (350 a 4 vozne), beh hodín, pokračovanie po zavretí hry. Celá trasa trvá vyše 4 hodín, ide sa len na požiadanie.
3. Náročná misia s nakládkou: štart kľúčom, bdelosť, nakládka, skúška brzdy, jazda, vykládka, odmena.
4. Zavinená nehoda: koniec jazdy, trest, odvoz vlaku automatikou, hlavné menu.
5. Preukaz: pozastavenie, čo je dovolené, žiadosť o vrátenie, odpoveď správcu.
6. Dva účty: vidia sa na mape, vonku, vo vozni a v rušni, prosba o miesto v rušni, spoločná misia.
7. Chat a vysielačka, len medzi skúšobnými účtami.

## Pravidlá na webe

- Pred jazdou pozrieť mapu. Skúšať ďaleko od skutočných hráčov, najmä nehody.
- Nehodu skúšať s autom alebo s automatickým vlakom, nikdy s hráčom.
- Skutočných hráčov nepozývať, nepísať im a nebrať im vlaky.
- Nepreberať riadenie premávky, naraz ho má len jeden hráč.
- Naraz najviac dva prehliadače. Po skúške jazdu ukončiť, aby vlak neostal na trati.
- Prihlasovací kľúč ani heslo nikdy nevypisovať, neukladať do gitu ani na obrázok.
