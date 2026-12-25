# Modely vozidiel

- `rusne/` – rušne, každý vo vlastnom súbore, zoznam v `rusne/index.js` (z neho je výber v menu).
- `vagony/` – vagóny, zoznam vo `vagony/index.js`.

Vozeň vracia `id`, `nazov`, `napis`, `obsad` (obsadenosť), `exterier()`, `interier()` (stavba, sedadlá), `os` (trasa sprievodcu) a `chodba` (kde sa dá chodiť); spoločné časti sú v `vagony/spolocne.js`, ľudia v `vagony/ludia.js`.

Každý rušeň vracia: `id`, `nazov`, `popis`, `spec` (hmotnosť, výkon, ťažná sila, rýchlosť, rozmery), `exterier()` (pohľad zvonku), `interier()` (kabína a strojovňa, kde sa dá chodiť).
Súradnice: metre, 0 = temeno koľajnice v strede vozidla, −z = 1. stanovište, +x = vpravo pri pohľade z 1. stanovišťa.

Spúšťanie rušňa je pole `start` (poradie krokov: `druh`, `prvok` v kabíne, `nazov`, `popis`, `cas`) a `tlak` hlavného vzduchojemu. Druhy krokov vykonáva `src/start.js`: riadenie, zberac, vysielacka, navestidlo, hv, kompresor, ventil, svetla, brzda, smer, odchod. Postup sa ukáže v hre aj v depe. `exterier()` môže vrátiť `zberac(t)`, ktorý zdvihne zberač (0 až 1).
