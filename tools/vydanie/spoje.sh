# funkcie na zlučovanie viacerých vetiev bez zostavovania: zl COMMIT "text"
vyries(){ git diff --name-only --diff-filter=U | grep -qx tools/skusky/README.md && py -3 -X utf8 $D/oboje.py tools/skusky/README.md && git add tools/skusky/README.md; K=$(git diff --name-only --diff-filter=U | grep '^assets/.*\.js$'); [ -n "$K" ] && git checkout -q --ours $K && git add $K; for u in $(git diff --name-only --diff-filter=U); do py -3 -X utf8 $D/slova.py $u && git add $u; done; Z=$(git diff --name-only --diff-filter=U); [ -z "$Z" ] || { echo "KONFLIKT $1: $Z"; git diff -- $Z | cut -c1-900 | head -70; exit 1; }; }
zl(){ git merge --no-ff --no-commit $1 >/dev/null 2>&1; vyries $1; git commit -q -m "$2 ($1)

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"; echo "zlúčené $1"; }
obsah(){ git diff --binary $1 $2 -- . ':!assets/*.js' | git apply --index -3 2>&1 | grep -v "cleanly\|Falling"; vyries $2; git commit -q -m "$3 (obsah $2)

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"; echo "prevzatý obsah $2"; }
