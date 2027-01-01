# Živé polohy cez server premávky (program 1.16.0 a novší)

Cieľ majiteľa: mapu má hrať aj 1 000 hráčov naraz a každý vidí naživo hráčov aj ostatné objekty. Všetko, čo sa hýbe, ide cez server premávky (WebSocket), web ostáva na pomalé veci.

Starý program servera neznáme správy zahodí a stará hra nové správy nedostane, takže hru aj server možno vymeniť v ľubovoľnom poradí.

## Hra → server

| správa | kedy | obsah |
| --- | --- | --- |
| `{ k: 'v', v: 2, m: 0 }` | hneď po `prihlaseny` a pri každej zmene `m` | hra vie šetrné rozdávanie; `m: 1` = hráč má otvorenú mapu a chce body všetkých |
| `{ k: 'ja', cele, d }` | vlak, ako doteraz | pod 30 km/h 4-krát za sekundu, rýchlejšie stačí 2-krát, stojaci raz za 2 s |
| `{ k: 'som', t, d }` | lietadlo, auto, chodec | `t`: `lietadlo`, `auto` alebo `chodec` |
| `{ k: 'nesom' }` | hráč vystúpil, pristál a odišiel, skončil | objekt zmizne ostatným hneď |
| `{ k: 'kde', x, y }` | hráč len pozerá | ako doteraz |

Pole `d` správy `som` (všetko čísla, server ich oreže do rozsahu, ostatné polia zahodí):

| pole | význam | rozsah |
| --- | --- | --- |
| `x`, `y` | zemepisná dĺžka a šírka, 6 desatinných miest | povinné |
| `z` | výška nad morom v metroch | −100 až 9 000 |
| `a` | smer v radiánoch | −7 až 7 |
| `v` | vodorovná rýchlosť v m/s | −100 až 150 |
| `vz` | stúpanie v m/s | −60 až 60 |
| `w` | zatáčanie v rad/s | −3 až 3 |
| `n`, `s` | náklon a sklon v radiánoch | |
| `e` | stav podľa hry (motor, pohyb postavy), celé číslo | 0 až 255 |
| `m` | typ stroja, malé písmená, číslice a pomlčka, najviac 16 znakov | |

Ako často posielať `som`: lietadlo v lete raz za sekundu, pri zemi a pod 30 km/h 4-krát za sekundu, auto 2-krát za sekundu, chodec raz za 1 až 2 sekundy, stojaci objekt raz za 5 sekúnd (po 12 sekundách ticha ho server zabudne). Na jedno spojenie je najviac 12 správ za sekundu.

## Server → hra verzie 2

- `{ k: 'v', v: 2 }`: potvrdenie hneď po správe `v`, podľa neho hra vie, že server šetrné rozdávanie pozná.
- Hráč môže mať naraz vlak (`ja`) aj postavu alebo stroj (`som`), napríklad keď z vlaku vystúpil. Server ich vedie zvlášť.
- `{ k: 'hraci', H }`: vlaky ako doteraz (`{ i, o, d }`, prvý raz `cele: 1`). Bod bez `d` znamená, že vlak odišiel z dohľadu.
- `{ k: 'obj', O, X }`: `O` sú objekty `{ i, t, o, d }`, kde `i` je hráč, `o` vek údaja v ms a `d` polia vyššie. `X` sú hráči, ktorých objekt skončil alebo odišiel z dohľadu.
- `{ k: 'body', B }`: len pri `m: 1`, raz za 5 sekúnd všetci mimo dohľadu ako `[hráč, dĺžka, šírka, smer, druh, rýchlosť v m/s]`, druh 0 vlak, 1 lietadlo, 2 auto, 3 chodec.

Ako často server rozdáva: najbližších 40 do 1,5 km v každom takte (250 ms), ďalších 120 v dohľade raz za sekundu (chodec raz za 3 s), zvyšok v dohľade raz za 5 sekúnd. Dohľad: vlak a auto 12 km, lietadlo 25 km, chodec 3 km. Posiela sa len to, čo sa zmenilo.

Hra má pohyb medzi údajmi dopočítať: poloha + rýchlosť × (vek + čas od prijatia), smer + zatáčanie × čas, a k novému údaju sa plynulo dotiahnuť. Objekt, o ktorom 20 sekúnd nič neprišlo, má zmiznúť.

Meno hráča, vzhľad a ostatné pomalé údaje server premávky nepozná, tie hra berie z webu ako doteraz.

## Skúšky

- `node tools/skusky/zive-v2.mjs`: pravidlá rozdávania, stará hra, zlé údaje.
- `node tools/skusky/zataz-zive.mjs 1000 0 2`: záťaž s 1 000 hráčmi (tretí údaj 2 = šetrná hra, 2m = aj s mapou).
