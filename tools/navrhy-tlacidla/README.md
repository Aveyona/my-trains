# Návrhy troch tlačidiel a kruhovej mapy v jazde

Štyri návrhy na výber, nie sú súčasťou hry. Mapa je skutočná (okolie zastávky Lisková), ikony sú zo `src/dotyk.js`, pozadie je snímka z kabíny od majiteľa.

```
mkdir -p /tmp/tl
node tools/navrhy-tlacidla/mapa.mjs
python3 tools/navrhy-tlacidla/cisti.py      # odstráni zo snímky staré tlačidlá, cesta k snímke je v skripte
node tools/navrhy-tlacidla/snimky.cjs <priečinok na obrázky>
```
