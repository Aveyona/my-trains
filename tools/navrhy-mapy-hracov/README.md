# Návrhy mapy hráčov

Štyri návrhy samostatnej obrazovky „Mapa hráčov“ na výber, majiteľ vybral 3 (Reliéf, v hre `src/mapa-hracov.js`). Nie sú súčasťou hry. Polohy, trasy, grafikon a odchody sú skutočné údaje z `assets/` (30. 12. 2026 o 18:30). Mená, výpravcovia, udalosti a meškania sú ukážkové. Náhľad vlaku je starší záber z hry (iný vlak Tatran), v hre ho má kresliť živý pohľad.

```
mkdir -p /tmp/nmh
npx esbuild udaje.mjs --bundle --platform=node --format=esm --outfile=/tmp/nmh/u.mjs && REPO=<repozitár> node /tmp/nmh/u.mjs /tmp/nmh/data.js
(printf 'const NAH='; cat ../../data/nahlady.json) > /tmp/nmh/nahlady.js
python3 ../relief.py /tmp/nmh/dl /tmp/nmh/relief.jpg     # výšky Mapterhorn, len pre návrh 3
node snimky.cjs <priečinok na obrázky> 2
```

Obrázok náhľadu sa čaká v `/tmp/nmh/vlak3d.jpg`.
