# My Trains: pokyny pre vývoj

- S majiteľom (Aveyona) vždy po slovensky. README, dokumentácia a texty v hre po slovensky.
- Tento repozitár (Aveyona/my-trains, verejný, GPL-2.0) je **hlavný zdroj**. Doplnok sa upravuje len tu, nie v Aveyona/hedlajner-my.
- Pracuje tu viac agentov naraz: pred prácou aj pred odoslaním `git pull --rebase`, potom znova načítať číslo verzie. Nikdy `push --force`. Väčšiu prácu robiť vo vlastnej vetve.
- `assets/trains.js`, `modely.js` a `editor.js` sú zostavené súbory. Konflikt v nich sa nerieši ručne, zlúči sa `src/` a spustí `npm run build`.
- Hra My Planes beží z tej istej hry cez druhý vstup `/my-planes` (staré `/planes` len presmeruje) (od 1.0.18 pre všetkých, voľba `mytn_planes_zap` = 0 ho zavrie pre všetkých okrem správcu). Jej súbory sú v `src/planes/`, v spoločnom kóde sa spúšťajú len pri `CFG.hra === 'planes'`. Kto hru ešte nevidí, dostane na `/my-planes` len hlavné menu bez hry (`includes/planes.php`, `src/planes/uvod.js`). `assets/planes.css` je zostavený z `trains.css` a `src/planes/planes.css`.
- My Planes zapína samostatný doplnok My Planes (`plugins/my-planes` v hedlajner-my, upravuje sa tam). Jeho súbory `includes/planes*.php`, `src/planes/` a `assets/planes*` ostávajú tu a upravujú sa tu; načíta ich `mytn_planes_nacitaj()` v `my-trains.php`. Kým doplnok nikto nezapol (voľba `mypl_doplnok`), načíta ich My Trains sám. Nový súbor PHP pre My Planes pridať do zoznamu v tej funkcii a všetko z neho volať cez `function_exists()`. Skúška `php tools/skusky/my-planes-doplnok.php`.
- Pri každej zmene zvýšiť verziu (hlavička `Version` aj `MYTN_VERSION` v `my-trains.php`) a pridať riadok do `includes/roadmap.php`. Pomocník je v hedlajner-my (`plugins/my-help/includes/docs/my-trains.php`, zvýšiť `MYHELP_VERSION`).
- Po odoslaní sa zmena preberie do hedlajner-my nástrojom `tools/sync-my-trains.sh` a odtiaľ sa nahrá na hosting. Otestované zmeny sa nahrávajú hneď, robia sa len rýchle kontroly.
- Na hosting sa nahráva len nástrojom `tools/upload.py` z hedlajner-my v aktuálnej kópii. Má zámok (naraz nahráva jeden) a staršiu verziu cez novšiu nenahrá. Kód 75 = nahráva niekto iný, skúsiť neskôr. Kód 76 = na webe je novšia verzia, treba zlúčiť najnovší git. V zozname musí byť aj `my-trains.php`.
- Plán je v My Notes v poznámke `plan-my-trains`, priebežne ju aktualizovať.
- Repozitár je verejný: nesmú sem ísť heslá, kľúče, osobné údaje ani adresy serverov.
- Doplnky My Users a My Hermes volať len cez `function_exists()`.
- Denník zmien pre hráčov (stránka /novinky) berie texty z `includes/roadmap.php`. Píš ich zrozumiteľne pre hráčov, bez ciest, kľúčov a vecí o ochrane hry. Po pridaní riadka spusti `python3 tools/dennik/dennik.py` (doplní `data/dennik.json`). Veľká zmena dostane aj článok v `includes/clanky.php`.
- Pomocné nástroje: `tools/vydaj.sh "text zmeny" "správa"` (commit, rebase, verzia, zostavenie, push), `tools/skusky/` (kontrola hry v prehliadači), `tools/kostoly/` (kostoly, veže, Most SNP). Každý priečinok má README.
