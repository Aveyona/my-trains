# Návrhy Mapy pre mobil

Päť vzhľadov stránky Mapa na telefóne na výber (31. 12. 2026). Nie sú súčasťou hry. Mapa, vlaky, časy, misie a odmeny sú z hry (30. 12. 2026 o 18:30), hráči, počasie a meškania sú ukážkové. Obrázok vlaku je starší záber z hry.

Skripty rátajú so zostavenou kópiou hry v `/tmp/m104` a s podkladmi v `/tmp/nmm`:

```
php misie.php            # /tmp/nmm/misie.json
node zachyt.mjs          # pripraví /tmp/m104/tools/skusky/_zachyt.mjs, ten spustiť: skutočná mapa v rozmeroch telefónu a data.json
node snimky.mjs /tmp/m104 /tmp/nmm <kam>
```

Obrázok vlaku sa čaká v `/tmp/nmm/vlak3d.jpg`.
