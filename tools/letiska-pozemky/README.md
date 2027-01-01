# Pozemky pri letiskách

`python3 tools/letiska-pozemky/pozemky.py` vypíše, ktoré pozemky by pridal, s `--zapis` ich pridá na koniec `assets/pozemky.json`.

- Pozemok 90 × 40 m leží vnútri hranice letiska, rovnobežne s hlavnou dráhou, najmenej 30 m od jej kraja, mimo rolovacích dráh, plôch a budov.
- Letiská bez hranice v `assets/letiska.json`, vojenské a tie, kde sa pozemok nezmestí, pozemok nemajú.
- Pole `let` je kľúč letiska. Kúpiť pozemok smie hráč s 10 akciami letiska, pri veľkom letisku jeho majiteľ (`mytn_poz_let_brani` v `includes/pozemky.php`).
- Už zapísané pozemky skript nemení, poradie v súbore musí ostať.
