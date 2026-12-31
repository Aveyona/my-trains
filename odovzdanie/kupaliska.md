# Kúpaliská a aquaparky

Podklad pre vydanie. Číslo verzie, riadok v `includes/roadmap.php`, článok v `includes/clanky.php` a denník dopĺňa ten, kto vydáva.

## Riadok do histórie vývoja

Na mape pribudlo jedenásť skutočných kúpalísk a aquaparkov s bazénmi, toboganmi, budovami a parkoviskami: AquaCity Poprad, Tatralandia, Podhájska, Štúrovo, Veľký Meder, Senec, Dunajská Streda, Turčianske Teplice, Rajecké Teplice, Dolný Kubín a Nové Zámky. V Mojom biznise si ich môžeš kúpiť, spolu s Bešeňovou je ich dvanásť. Zarábajú každý deň samy, najviac v lete a cez víkend, a prilepšia si za každý osobný vlak hráča, ktorý zastaví v najbližšej stanici.

## Článok do Noviniek

- adresa `kupaliska-a-aquaparky`, nadpis: Kúp si aquapark
- úvod: Jedenásť skutočných kúpalísk pribudlo na mape a spolu s Bešeňovou ich môžeš vlastniť.
- Bazény, tobogany, budovy aj parkoviská stoja tam, kde v skutočnosti. AquaCity Poprad a Podhájsku vidno rovno z trate.
- Zisk chodí každý deň sám. Najviac zarobia v júli a auguste, cez víkend viac ako v pracovný deň. Letný Štrand v Nových Zámkoch zarába len od júna do septembra.
- Za každý osobný vlak hráča v najbližšej stanici dostane majiteľ ešte 5 % bežného dňa, za vlak iného živého hráča dvojnásobok.
- To isté kúpalisko môže mať viac hráčov, každý za plnú cenu a s celým ziskom. Pri predaji sa vráti 80 % ceny.
- ako to vyskúšať: Otvor Môj biznis a na mape klikni na kúpalisko.

## Pre vývojárov

- Server: `includes/kupaliska.php` (tabuľka `mytn_kupaliska`, hodinová úloha `mytn_kupaliska_tik`). Karta: `src/kupaliska.js`.
- Modely: `src/modely/stavby/kupaliska.js` kreslí, `kupaliska.json` vyrába `tools/kupaliska-model.py` z údajov od `tools/kupaliska.py`. JSON ručne nemeniť. Bešeňová má vlastný model a nemenila sa.
- Zdroje: OpenStreetMap (ODbL) a otvorené údaje ÚGKK SR (výšky a letecké snímky len na odmeranie, v hre nie sú).
- Odhad: farby stien, okná, vnútro hál, presný tvar závitov toboganov a výška veží, ktoré výškové údaje nezachytili.
