# Návrhy vzhľadu mapy premávky

Štyri návrhy obrazovky „Riadiť premávku“ na výber. Nie sú súčasťou hry, kreslia sa zo skutočných údajov z `assets/` (vlaky podľa poriadku 30. 12. o 18:30, trate, koľajisko Ružomberka). Meškania a udalosti sú ukážkové.

```
mkdir -p /tmp/nav
npx esbuild dump.mjs --bundle --platform=node --format=esm --outfile=/tmp/nav/dump.out.mjs && node /tmp/nav/dump.out.mjs
npx esbuild hrany.mjs --bundle --platform=node --format=esm --outfile=/tmp/nav/h.out.mjs && node /tmp/nav/h.out.mjs
node snimky.cjs <priečinok na obrázky> 2
```

Skripty čítajú repozitár z `/home/user/my-trains` a medzivýsledky ukladajú do `/tmp/nav`.
