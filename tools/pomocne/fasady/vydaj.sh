# vydaj.sh "text" "commit"
cd /home/claude/my-trains; git pull -q --rebase || exit 1; python3 /tmp/sk/zapis.py; python3 /tmp/sk/uloz.py; python3 tools/fasady.py | tail -1; python3 tools/odhad-farieb.py | tail -1
V=$(grep -o "VER = [0-9]*" src/okraj.js | grep -o "[0-9]*"); sed -i "s/VER = $V,/VER = $((V+1)),/" src/okraj.js; bash /tmp/vydaj.sh "$1" "$2" | tail -3; grep "kolaje volne" /tmp/kon.txt; git fetch -q; git status -sb | head -2; git log --oneline -1; php -l includes/roadmap.php; echo "land.js $(git show --stat HEAD | grep -c src/land.js)"; echo KONIEC
