#!/bin/bash
# vydaj1.sh "zlúčenie čoho (commit)" "text roadmapy" "krátka správa"
D=C:/Users/johns/AppData/Local/Temp/claude/s/734819450913/scratchpad/nastroje; cd /f/_Webs/Hedlajner/my-trains; C="

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
git fetch -q origin && test -z "$(git log --oneline HEAD..origin/main)" || { echo POHYB; exit 1; }
git add -A; ! git diff --cached -- src includes tools '*.md' | grep -qE '^\+(<<<<<<<|>>>>>>>) ' || exit 1
{ git diff --cached --quiet || git commit -q -m "$1$C"; } && git push -q origin HEAD:main && bash tools/vydaj.sh "$2" "$3$C" 2>&1 | tail -1
git checkout -q main; git fetch -q origin; git reset -q --keep origin/main; git status -sb; git log --oneline -1
for f in my-trains.php $(git diff --name-only HEAD~2 HEAD -- includes); do node $D/php.cjs $f || exit 1; done
