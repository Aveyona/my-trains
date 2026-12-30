# pomoc.sh COMMIT…: zlúči pomocníka bokom, konflikty položiek rieši polozky.py, na stdout vypíše len hash
cd /f/_Webs/Hedlajner/hedlajner-my || exit 1; D=C:/Users/johns/AppData/Local/Temp/claude/s/734819450913/scratchpad/nastroje; T=plugins/my-help/includes/docs/my-trains.php; [ -z "$(git status --porcelain)" ] || { echo "nie je čisté" >&2; exit 1; }; git checkout -q --detach
zle(){ echo "$1" >&2; git merge --abort; git checkout -q main; exit 1; }
for h in "$@"; do git merge --no-ff --no-commit $h >/dev/null 2>&1; U=$(git diff --name-only --diff-filter=U); for u in $U; do case $u in plugins/my-help/my-help.php) git checkout -q --ours $u;; $T) py -3 -X utf8 $D/polozky.py $T >&2 || zle "KONFLIKT $h";; *) zle "KONFLIKT $h $u";; esac; git add $u; done
X=$(git diff --cached --name-only | grep -vE '^plugins/(my-help|my-map)/'); [ -z "$X" ] || zle "aj iné súbory: $X"; grep -qE '^(<<<<<<<|=======|>>>>>>>)' $T plugins/my-help/my-help.php && zle "značky konfliktu"; git diff --cached --stat >&2; git commit -q -m "Zlúčenie pomocníka ($h)

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"; done; git rev-parse HEAD; git checkout -q main
