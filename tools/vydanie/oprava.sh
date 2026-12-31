#!/bin/bash
# oprava.sh: malá oprava hry nad verziou, ktorá je na webe, z vlastnej vetvy; main my-trains sa nemení
# env: OC commit opravy (v GitHube), WEB commit na webe, VW verzia na webe, HMOK známy main hedlajner-my, TXT popis; NASUCHO=1 = len kontroly
for x in OC WEB VW HMOK TXT; do [ -n "${!x}" ] || { echo "chýba $x"; exit 1; }; done
D=$(cygpath -m "$(cd "$(dirname "$0")" && pwd)"); PY="$D/venv/Scripts/python.exe"; MT=/f/_Webs/Hedlajner/my-trains; H=/f/_Webs/Hedlajner/hedlajner-my; SK=$D/../skener/oprava
export GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.autocrlf GIT_CONFIG_VALUE_0=false PYTHONUTF8=1 NODE_PATH="$D/node_modules"
cd $MT && git fetch -q origin && git -C $H fetch -q origin || exit 1; OC=$(git rev-parse $OC) || exit 1
[ -n "$(git branch -r --contains $OC)" ] && git merge-base --is-ancestor $WEB $OC || { echo "commit nie je v GitHube alebo nestojí na $WEB"; exit 1; }
G=$(git diff --name-only $WEB $OC | grep -E '^(assets|data|includes)/|^my-trains\.php$'); echo "$G"; [ -z "$(git diff --name-only --diff-filter=D $WEB $OC)" ] && [ $(echo "$G" | grep -c .) -le ${NAJVIAC:-8} ] && [ -n "$G" ] || { echo "priveľa súborov alebo mazanie"; exit 1; }
curl -s https://hedlajner.sk/wp-json/my-trains/v1/verzia | grep -q "\"$VW\"" || { echo "na webe nie je $VW"; exit 1; }
[ "$(git -C $H rev-parse --short=8 origin/main)" = $HMOK ] && [ -z "$(git -C $H status --porcelain)" ] || { echo "hedlajner-my sa pohol alebo nie je čistý"; exit 1; }
rm -rf $SK; mkdir -p $SK; git archive $OC | tar -x -C $SK; DF=$(ls -d "/c/ProgramData/Microsoft/Windows Defender/Platform/"4*/X86/MpCmdRun.exe | tail -1)
MSYS_NO_PATHCONV=1 "$DF" -Scan -ScanType 3 -File "$(cygpath -w $SK)" -DisableRemediation | grep -q "found no threats" && [ $(find $SK -type f | wc -l) = $(git ls-tree -r --name-only $OC | wc -l) ] || { echo "Defender: nález alebo neúplná kontrola"; exit 1; }; echo "Defender bez nálezu"
for f in $(echo "$G" | grep '\.php$'); do node $D/php.cjs $SK/$f || exit 1; done
if [ -z "$BEZ_ZOSTAV" ]; then cp -r node_modules $SK/node_modules; (cd $SK && md5sum assets/*.js > ../o.md5 && npm run build > ../o.txt 2>&1 && md5sum -c ../o.md5 | grep -v ': OK'; grep -c "ERROR" ../o.txt) | tee ../o2.txt 2>/dev/null; (cd $SK && md5sum -c ../o.md5 --quiet) || { echo "zostavenie vyšlo inak"; exit 1; }; echo "zostavenie rovnaké"; fi
OLD=$(for f in $G my-trains.php; do git cat-file -e $WEB:$f 2>/dev/null && echo $f; done | sort -u); "$PY" $D/web.py F:/_Webs/Hedlajner/my-trains $WEB plugins/my-trains/ $OLD | tee $D/ocmp.txt; [ $(grep -c '^ROVNAKE' $D/ocmp.txt) = $(echo $OLD | wc -w) ] || { echo "web sa líši"; exit 1; }
[ -n "$NASUCHO" ] && { echo "nasucho ok"; exit; }
cd $H && git merge -q --ff-only origin/main && bash tools/sync-my-trains.sh $OC 2>&1 | grep -v '^$' | tail -1; git add -A plugins/my-trains
git -C $MT ls-tree -r $OC | awk '$1=="100755"{print $4}' | while read f; do [ -f plugins/my-trains/$f ] && git update-index --chmod=+x plugins/my-trains/$f; done
sed -i "s/^PLUGIN_TREE=.*/PLUGIN_TREE=$(git write-tree --prefix=plugins/my-trains/)/" .my-trains-sync; git add .my-trains-sync; git status --short | head -20
[ $(git diff --cached --name-only -- plugins/my-trains/assets plugins/my-trains/includes plugins/my-trains/data plugins/my-trains/my-trains.php | wc -l) = $(echo "$G" | wc -l) ] && grep -q "^SOURCE=$OC" .my-trains-sync || { echo "prevzatie nesedí"; exit 1; }
git commit -q -m "My Trains, oprava na webe: $TXT

Prevzaté z Aveyona/my-trains ${OC:0:8}.

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" && git push -q origin main || exit 1
PG=$(for f in $G my-trains.php; do echo plugins/my-trains/$f; done | awk '!x[$0]++'); printf '%s\n' $PG | py -3 -X utf8 $D/nahraj.py "$(cygpath -m "$PWD")" my-trains-oprava; K=$?; echo "kod $K"; [ $K = 0 ] || exit 1
"$PY" $D/web.py F:/_Webs/Hedlajner/hedlajner-my origin/main "" $PG
for u in https://mytrains.hedlajner.sk/ https://hedlajner.sk/ https://hedlajner.sk/wp-admin/admin-ajax.php https://hedlajner.sk/wp-json/my-trains/v1/verzia; do curl -s -o /dev/null -w "%{http_code} $u\n" $u; done; curl -s https://mytrains.hedlajner.sk/ | grep -oE 'trains\.js[^"]{0,24}' | sort -u
git status -sb | head -2; git log -1 --format='%h %s'
