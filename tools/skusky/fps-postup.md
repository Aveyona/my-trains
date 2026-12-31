# Meranie plynulosti verzie 1.0.5 na počítači majiteľa (asi 25 až 30 minút)

Merať, len kým majiteľ nehrá. Keď sa vráti k počítaču, prestať. Zatvárať len okná, ktoré otvoril skript.
Počas merania na okno neklikať, neprekrývať ho a nespúšťať nič iné. Na web sa nič nezapisuje.

## Príprava
Samostatná kópia gitu mimo pracovnej (hra 1.0.5 = main 596bf07e, skript z vetvy grafiky):

    git fetch origin main claude/project-thread-le9mp4
    git worktree add --detach ../fps-105 596bf07e
    cd ../fps-105
    npm ci
    git checkout origin/claude/project-thread-le9mp4 -- tools/skusky/fps.py

Treba python s playwright a nainštalovaný Chrome. full = PC, ultra = PC Ultra.
Skript spúšťa hru z tejto kópie bez prihlásenia, profil majiteľa v prehliadači nemení.

## Merania (PowerShell, celý výstup ukladať do jedného súboru)
Pred každým meraním vymazať premenné: Remove-Item Env:POHLAD,Env:HODINA,Env:POCASIE,Env:MONITOR,Env:STOPA,Env:CHROME -ErrorAction SilentlyContinue

Prvé meranie 31. 12. ukázalo dosť FPS (PC v jazde priemer 162), ale zaseknutia 107 až 205 ms v kreslení. Preto je poradie nové, najdôležitejšie je prvé.
Majiteľ má monitor 164 Hz, s MONITOR=1 sa hra správa ako pri hraní.

1. Príčina zaseknutí:   $env:POHLAD=0; $env:HODINA=10; $env:MONITOR=1; $env:STOPA=1; python tools/skusky/fps.py full,ultra "Kraľovany" 40
2. To isté v Opere:     ako 1 a navyše $env:CHROME="cesta k opera.exe". Ak ju skript neotvorí, vynechať a napísať to.
3. Najplnšia stanica:   $env:POHLAD=0; $env:HODINA=10; $env:MONITOR=1; $env:STOPA=1; python tools/skusky/fps.py full,ultra "Žilina osobná stanica" 40
4. Bez obmedzenia, noc: $env:POHLAD=0; $env:HODINA=22; python tools/skusky/fps.py full,ultra "Kraľovany" 20
5. Bez obmedzenia, deň, Ultra: $env:POHLAD=0; $env:HODINA=10; python tools/skusky/fps.py ultra "Kraľovany" 20
6. Pohľad vonku:        $env:POHLAD=1; $env:HODINA=10; python tools/skusky/fps.py full,ultra "Kraľovany" 20
7. Pamäť na 8 km:       $env:POHLAD=0; $env:HODINA=10; python tools/skusky/fps.py full "Kraľovany" 120
8. Sneženie v Ultra:    $env:POHLAD=0; $env:HODINA=10; $env:POCASIE="sneh"; python tools/skusky/fps.py ultra "Žilina osobná stanica" 20

Ak čas nestačí, stačia prvé dve (asi 8 minút).

## Čo poslať
Celý výstup, nič neskracovať. K nemu: frekvencia monitora vo Windows, či beží niečo náročné (video, iná hra) a či je napájanie na plný výkon.
Skript sám vypíše kartu, rozlíšenie, FPS, najdlhšie snímky, podiel procesora, miesta v kóde pri zaseknutiach a pamäť.

## Čo tým overujem
- PC a Ultra oproti starším verziám 0.577 a 0.600 (Kraľovany PC deň 130 a 122 FPS, noc 137 a 118, Ultra 102 a 92)
- či brzdí procesor alebo karta, a či kabína so zrkadlami uberá FPS aj na PC
- rast pamäte (skôr asi 365 MB za 8 km, príčina neznáma)
- zaseknutia pri dostavovaní krajiny (farBuild 14 až 35 ms)
- prečo hra v Opere ukazovala 60 FPS

Zaseknutia hodnotiť len z behov s `MONITOR=1`. Bez obmedzenia na monitor sa zaplní rad grafickej karty a snímky nad 100 ms sú chybou merania, nie hry.
