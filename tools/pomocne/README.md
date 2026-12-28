# Pomocné skripty

Pracovné skripty na farby domov, kontroly a vydávanie. Hra ich nepotrebuje. Cesty sú pevné: repozitár v `/home/claude/my-trains`, prevzatie v `/home/claude/hedlajner-my`, pracovné súbory v `/tmp`.

## Farby domov podľa skutočnosti (`fasady/`)

1. `bash tools/pomocne/fasady/obnov.sh` pripraví `/tmp/sk`: domy a ulice z OpenStreetMap, zoznam domov do 60 m od trate a stanovištia. Už pozreté domy vynechá.
2. `cd /tmp/sk; python3 n.py dalej 80 0.3` vypíše riadky `await V(…)`. Púšťajú sa na stránke podľa `pohlad.js`. Pozerá sa len očami, snímky sa neukladajú.
3. `bash d.sh "číslo:rrggbb …" "" 80 0.3` zapíše farby a vypíše ďalšiu dávku. Číslo bez farby sa už neponúkne. V druhom údaji sú rozsahy, ktoré sa nenačítali a majú sa vrátiť.
4. `bash vydaj.sh "text zmeny" "názov commitu"` zapíše farby, dopočíta odhad okolitých domov, zvýši verziu, skontroluje a odošle.

Dom, ktorý je zakrytý, rozmazaný alebo sa nedá určiť, ostáva bez overenej farby. Hra mu dá farbu odhadnutú podľa overených susedov.

## Vydanie a kontrola

| Súbor | Čo robí |
|---|---|
| `vydaj.sh`, `v41a.sh`, `v21b.sh` | nová verzia, zostavenie, kontrola, commit a prevzatie do hedlajner-my |
| `zluc.sh` | prečísluje poslednú zmenu, keď medzitým odoslal niekto iný |
| `kontrola.sh`, `vs.mjs`, `vsetky.py` | staničné budovy a dlažba nie sú na koľajach (potrebuje výrezy OSM v `/tmp/osm`, bez nich stanicu vypíše ako „bez dat“) |
| `nahraj.sh` | nahratie na hosting z počítača majiteľa |
| `siet.py`, `siet.js`, `suhrn.py` | prejde celú sieť: mosty, stožiare, troleje |
| `run*.py`, `rcad.py`, `rlav.py`, `meraj-miesta.py` | pustia merací skript v editore na zadaných miestach |
| `audit.js`, `trak.js`, `mosty*.js`, `cesty.js`, `cad.js`, `lav.js`, `podjazdy-meranie.js` | merané veci: domy, stĺpy, mosty, cesty, podjazdy |
| `str_run.py`, `ok_run.py`, `ok.js` | obrázky a počty z vybraných miest |
| `fa.py` až `fg.py`, `dalsie.py`, `poradie.py`, `zapis.py` | starší postup farieb po úsekoch a počty overených domov |
