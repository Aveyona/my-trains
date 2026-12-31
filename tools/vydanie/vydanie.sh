#!/bin/bash
# vydanie.sh: vydá pripravenú vetvu vydanie-<N> (číslo verzie aj texty zmien už v nej sú) podľa zoznamu poradie<N>.txt
# env: VER verzia, N krátke číslo, Z main my-trains na webe, MT commit my-trains, HM main hedlajner-my, HC commit pomocníka, HV nové číslo pomocníka, NAZOV názov verzie, TXT text do commitu
for x in VER N Z MT HM HC HV NAZOV TXT; do [ -n "${!x}" ] || { echo "chýba $x"; exit 1; }; done; VE=${VER//./\\.}
D=${NASTROJE:-$(cygpath -m "$(cd "$(dirname "$0")" && pwd)")}; # priečinok s nástrojmi a zoznamami poradia, inak ten, v ktorom leží tento skript
export NASTROJE=$D
cd ${KDE:-/f/_Webs/Hedlajner/my-trains}; T=plugins/my-trains; P=$D/poradie$N.txt; S=$D/sl$N.txt
for r in . ../hedlajner-my; do [ -z "$(git -C $r status --porcelain)" ] && [ "$(git -C $r branch --show-current)" = main ] || { echo nečistý strom $r; exit 1; }; git -C $r fetch -q origin; done
[ "$(git rev-parse --short=8 origin/main)" = $Z ] && [ "$(git -C ../hedlajner-my rev-parse --short=8 origin/main)" = $HM ] || { echo main sa pohol; exit 1; }
[ "$(git rev-parse --short=8 vydanie-$N)" = $MT ] || { echo iný commit; exit 1; }
A=$(sed -n '1,/^my-trains.php@/p' $P | grep -v '^my-trains'); B=$(sed '1,/^my-trains.php@/d' $P | grep -v '^my-trains'); grep -q '^my-trains.php@' $P || { B=$A; A=; } # bez medzikroku
[ -n "$B" ] || { echo zlé poradie; exit 1; }
WZ=${WEB:-$Z} # WEB = commit vydaný na webe, keď je main už ďalej (preskočená verzia)
export HV HC POM=$D/pomn.py WEBKOM=$WZ NOVE_PHP="$(for f in $A; do echo -n "$T/$f "; done)" PRVE="$(for f in $B; do echo -n "/$f$ "; done)"
[ -n "$NASUCHO" ] && { echo "nasucho ok: bloky $(echo "$A" | grep -c .) a $(echo "$B" | grep -c .)"; exit; }
if git merge-base --is-ancestor HEAD vydanie-$N; then git merge -q --ff-only vydanie-$N || exit 1
else # vetva stojí na predošlej verzii ešte bez času vydania: líšiť sa smie len data/dennik.json
git merge -q --no-ff -m "Zlúčenie: My Trains $VER

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" vydanie-$N >/dev/null 2>&1 || { [ "$(git diff --name-only --diff-filter=U)" = data/dennik.json ] || { git merge --abort; echo konflikt; exit 1; }; git checkout -q --theirs data/dennik.json; git add data/dennik.json; git commit -q --no-edit; }
py -3 -X utf8 $D/casy.py $Z || exit 1; [ -z "$(git diff --name-only $MT | grep -v '^data/dennik.json$')" ] || { echo zlúčený strom sa líši od $MT; exit 1; }; fi
[ $(grep -c "$VE" my-trains.php) = 2 ] && [ $(grep -c "array( '$VE'," includes/roadmap.php) = 1 ] || { echo zlá verzia alebo zoznam zmien; exit 1; }
sed -i -E "2,4s/^(\"(${VECAS:-$VE})\"): \[\"[^\"]*\"/\1: [\"$(date '+%F %H:%M')\"/" data/dennik.json; sed -n 2,3p data/dennik.json | cut -c1-60; py -3 -c "import json;json.load(open('data/dennik.json',encoding='utf-8'))" || exit 1
[ -n "$LENZLUC" ] && { git log --oneline -4; git diff --stat $MT | cat; sed -n 2,5p data/dennik.json | cut -c1-60; exit; }
git commit -qam "My Trains $VER: $NAZOV

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" && git push -q origin HEAD:main || exit 1; git status -sb | head -1; git log -1 --format='%h %s'
rm -f $S*; node $D/sleduj.mjs $S & : > $D/up.txt
bash $D/naweb.sh $VER $WZ "$TXT" | grep -v "^[MA]  "; date +%T; sleep 25; touch $S.stop; wait
grep MISM $D/up.txt; bash $D/suhrn.sh $S $VER
M=../hedlajner-my/tools/premavka-stav.mjs; [ -f $M ] && node $M || echo "stav servera premávky neoverený, chýba $M alebo server neodpovedá" # adresa servera je len v súkromnom repozitári
echo "očakávaný odtlačok $(py -3 $D/odtlacok.py HEAD)"
for u in https://mytrains.hedlajner.sk/novinky "https://hedlajner.sk/wp-json/my-trains/v1/noviny?co=sk" https://hedlajner.sk/wp-admin/admin-ajax.php https://hedlajner.sk/; do curl -s -L -o /dev/null -w "%{http_code} %{time_total} $u\n" "$u"; done
cd ../hedlajner-my; py -3 -X utf8 $D/zvysky.py
