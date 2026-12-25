# Modely vozidiel

- `rusne/` – rušne, každý vo vlastnom súbore, zoznam v `rusne/index.js` (z neho je výber v menu).
- `vagony/` – vagóny, zoznam vo `vagony/index.js`.

Vozeň vracia `id`, `nazov`, `napis`, `obsad` (obsadenosť), `exterier()`, `interier()` (stavba, sedadlá), `os` (trasa sprievodcu) a `chodba` (kde sa dá chodiť); spoločné časti sú v `vagony/spolocne.js`, ľudia v `vagony/ludia.js`.

Každý rušeň vracia: `id`, `nazov`, `popis`, `spec` (hmotnosť, výkon, ťažná sila, rýchlosť, rozmery), `exterier()` (pohľad zvonku), `interier()` (kabína a strojovňa, kde sa dá chodiť).
Súradnice: metre, 0 = temeno koľajnice v strede vozidla, −z = 1. stanovište, +x = vpravo pri pohľade z 1. stanovišťa.
