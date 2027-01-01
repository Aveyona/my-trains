# Stromy na presných miestach

Zoznam stromov a krov podľa leteckej snímky alebo pohľadu z ulice pre jedno miesto (letisko, areál). Jeden súbor `meno.json` na miesto:

```json
{
  "miesto": "Letisko Lisková",
  "zdroj": "odkiaľ sú polohy",
  "stromy": [[49.08081, 19.36204, "listnac", 9]],
  "pasy": [{ "druh": "kry", "sirka": 4, "body": [[49.08115, 19.36072], [49.08065, 19.36104]] }],
  "bez": [[[49.081, 19.362], [49.082, 19.362], [49.082, 19.364]]]
}
```

- `stromy`: šírka, dĺžka, druh, výška v metroch. Druhy: ovocny, listnac (druh vyberie nástroj), lipa, javor, jasen, dub, buk, hrab, breza, topol, vrba, jelsa, agat, jarabina, smrek, borovica, smrekovec, jedla, tuja, ker.
- `pasy`: súvislý pás pozdĺž lomenej čiary, druh `kry`, `breh` (vŕby a jelše pri vode) alebo `stromy`, šírka v metroch.
- `bez` (netreba): plochy, kde hra nesmie sadiť nič vlastné.

Potom `python3 tools/stromy-miesta.py` (zapíše `data/stromy-miesta.json`) a `npm run build`. Okolo každého stromu a pásu hra vlastné stromy nesadí, aby nestáli dva v sebe. Kontrola obrázkom: `tools/skusky/miesto-obr.py`.
