#!/bin/bash
# naweb.sh VERZIA PREDOSLY_COMMIT "text commitu" ; env HC = commit pomocníka na zlúčenie, POM = python skript, ktorý upraví pomocníka
V=$1; P=$2; TXT=$3; D=${NASTROJE:-$(cygpath -m "$(cd "$(dirname "$0")" && pwd)")}; MT=/f/_Webs/Hedlajner/my-trains; PY="$D/venv/Scripts/python.exe"; N=$(echo $V | sed -E 's/^0\.([0-9]+)\..*/0\1/')
export GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.autocrlf GIT_CONFIG_VALUE_0=false PYTHONUTF8=1 NODE_PATH="$D/node_modules" CHROME="C:/Program Files/Google/Chrome/Application/chrome.exe"
cd /f/_Webs/Hedlajner/hedlajner-my || exit 1
G=$(git -C $MT diff --name-only --diff-filter=d $P HEAD | grep -E '^(assets|data|includes)/|^my-trains\.php$' | grep -vE "${VYNECH:-^$}"); echo "zmazané: $(git -C $MT diff --name-only --diff-filter=D $P HEAD | tr '\n' ' ')"
OLD=$(for f in $G; do git -C $MT cat-file -e $P:$f 2>/dev/null && echo $f; done | grep -vE "${NOVE_WEB:-^$}"); PG=$(for f in $G; do echo plugins/my-trains/$f; done); H=
# NOVE_WEB = vzor súborov, ktoré v gite boli už skôr, ale na webe ešte nie sú
# PRVE = vzor súborov, ktoré sa nahrajú ako prvé v tom istom kroku
[ -n "$PRVE" ] && PG=$( { for v in $PRVE; do echo "$PG" | grep -E "$v"; done; echo "$PG"; } | awk '!x[$0]++')
git fetch -q origin; git merge -q --ff-only origin/main || exit 1; [ -z "$(git status --porcelain)" ] || { git status --short; exit 1; }
[ -n "$HC$POM" ] && H="plugins/my-help/includes/docs/my-trains.php plugins/my-help/my-help.php $NAVYSE"
"$PY" $D/web.py F:/_Webs/Hedlajner/my-trains $P plugins/my-trains/ $OLD > $D/cmp.txt; [ -n "$H" ] && "$PY" $D/web.py F:/_Webs/Hedlajner/hedlajner-my HEAD "" $H >> $D/cmp.txt
echo "web pred nahratím: rovnaké $(grep -c '^ROVNAKE' $D/cmp.txt) z $(echo $OLD $H | wc -w)"; [ $(grep -c '^ROVNAKE' $D/cmp.txt) = $(echo $OLD $H | wc -w) ] || { grep -v '^ROVNAKE' $D/cmp.txt; echo WEB SA LISI; exit 1; }
if [ -n "$HC" ]; then git log --oneline HEAD..$HC; git merge --no-ff -q -m "Zlúčenie pomocníka k My Trains $V

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" $HC || { [ "$(git diff --name-only --diff-filter=U)" = plugins/my-help/my-help.php ] && git checkout -q --ours plugins/my-help/my-help.php && git add plugins/my-help/my-help.php && git commit -q --no-edit || { git merge --abort; exit 1; }; }; git diff --stat HEAD~1 HEAD | cat; fi
[ -n "$POM" ] && { py -3 -X utf8 "$POM" || exit 1; git add plugins/my-help; }
[ -n "$H" ] && { grep "MYHELP_VERSION'," plugins/my-help/my-help.php; for f in $H; do node $D/php.cjs $f || exit 1; done; }
bash tools/sync-my-trains.sh 2>&1 | grep -v '^$' | tail -1; git add -A plugins/my-trains
git -C $MT ls-files -s | awk '$1=="100755"{print $4}' | while read f; do [ -f plugins/my-trains/$f ] && git update-index --chmod=+x plugins/my-trains/$f; done
sed -i "s/^PLUGIN_TREE=.*/PLUGIN_TREE=$(git write-tree --prefix=plugins/my-trains/)/" .my-trains-sync; git add .my-trains-sync; git status --short | cut -c1-110 | head -30
grep -q "^VERSION=$V" .my-trains-sync || { echo ZLA VERZIA; exit 1; }
git commit -q -m "My Trains $V: prevzaté z Aveyona/my-trains ($TXT)

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"; git fetch -q origin; [ -z "$(git log --oneline HEAD..origin/main)" ] || { echo main sa pohol; exit 1; }; git push -q || exit 1
# PRV = vzor súborov, ktoré musia byť na webe skôr (spolu s my-trains.php)
if [ -n "$PRV" ]; then M=$(py -3 -X utf8 -c "import json,sys;print(json.dumps({f:f for f in sys.argv[1:]}))" $(echo $PG | tr ' ' '\n' | grep -E "$PRV") plugins/my-trains/my-trains.php); py -3 -X utf8 tools/upload.py "$(cygpath -m "$PWD")" my-trains-$N-prv "$M" || { echo PRVY KROK ZLYHAL; exit 1; }; curl -s -o /dev/null -w 'hra po prvom kroku %{http_code}\n' https://hedlajner.sk/trains/; fi
# DAVKY=1: nahrá podľa poradie$N.txt po malých dávkach s opakovaním (davky.py), inak postaru v jednom spojení
if [ -n "$DAVKY" ]; then py -3 -X utf8 $D/davky.py "$DAVKY" $V "$DPORADIE" $P my-trains-$N $H > $D/up.txt 2>&1; K=$?; grep -E "^(dávk|[0-9:]{8} dávka|HOTOVO|NENAHRAT|MISM)|zlyhala" $D/up.txt; echo "kod $K"; [ $K = 0 ] || exit 1
else
# NOVE_PHP = nové PHP súbory: idú prvé spolu s my-trains.php, ktorý ich už načíta, ale má ešte staré číslo verzie; stránka tak medzi krokmi nepadá
if [ -n "$NOVE_PHP" ]; then py -3 -X utf8 $D/prvykrok.py "$(cygpath -m "$PWD")" "$(git -C $MT show $P:my-trains.php | grep -oE "Version: *[0-9.]+" | grep -oE '[0-9.]+$')" $V my-trains-$N-prv $NOVE_PHP || { echo PRVY KROK ZLYHAL; exit 1; }; curl -s -o /dev/null -w 'hra po prvom kroku %{http_code}\n' https://mytrains.hedlajner.sk/; fi
printf '%s\n' $PG $H | py -3 -X utf8 $D/nahraj.py "$(cygpath -m "$PWD")" my-trains-$N > $D/up.txt 2>&1; K=$?; grep -v '^OK' $D/up.txt; echo "OK súborov: $(grep -c '^OK' $D/up.txt)"; echo "kod $K"; [ $K = 0 ] || exit 1
fi
curl -s https://hedlajner.sk/wp-json/my-trains/v1/verzia; echo
"$PY" $D/web.py F:/_Webs/Hedlajner/hedlajner-my origin/main "" $PG $H > $D/cmp2.txt & { [ -n "$BEZ_HRY" ] && curl -s https://mytrains.hedlajner.sk/ | grep -oE "trains\.js[^\"]{0,20}" | sort -u || node $D/live.cjs; } & wait
echo "web po nahratí: rovnaké $(grep -c '^ROVNAKE' $D/cmp2.txt) z $(echo $PG $H | wc -w)"; grep -v '^ROVNAKE' $D/cmp2.txt; git status -sb; git -C $MT status -sb
