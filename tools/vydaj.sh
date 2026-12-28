#!/bin/bash
# vydaj.sh "text do zoznamu zmien" "správa commitu": commit, rebase na origin/main, zvýšenie verzie, zostavenie a push; keď niekto predbehne, zopakuje sa. Nikdy nerobí force.
# Ide na Linuxe aj na Windows (Git Bash): Python hľadá pod menami python3, py a python, konce riadkov necháva LF. Bez PHP sa kontrola zápisu roadmapy preskočí s upozornením.
set -e; cd "$(dirname "$0")/.."; [ -n "$2" ] || { sed -n 2p "$0"; exit 1; }
PY=; for p in python3 "py -3" python; do $p -c 'import sys; sys.exit(sys.version_info < (3, 6))' >/dev/null 2>&1 && { PY=$p; break; }; done; [ -n "$PY" ] || { echo "CHÝBA PYTHON 3"; exit 1; } # vo Windows je python3 často len odkaz do obchodu
git add -A; git diff --cached --quiet || git commit -qm "$2"
git fetch -q origin main; ! git merge-base --is-ancestor HEAD origin/main || git commit -q --allow-empty -m "$2" # odoslaný commit sa nesmie prepísať (amend nižšie)
Z=$(git rev-parse HEAD); export TEXT="$1"
for i in 1 2 3; do
  git checkout -q --detach "$Z"; git fetch -q origin main
  if ! git rebase origin/main >/tmp/rb 2>&1; then # zostavené súbory sa neriešia ručne, vyrobia sa znova
    git diff --name-only --diff-filter=U | grep -v '^assets/.*\.js$' && { echo KONFLIKT V ZDROJI; exit 1; }
    git checkout --ours assets/*.js; git add -A; GIT_EDITOR=true git rebase --continue >/tmp/rb 2>&1; fi
  V=$($PY -I - <<'P'
import re,os,sys,datetime
def cti(f): return open(f,encoding='utf-8',newline='').read()
def pis(f,t): open(f,'w',encoding='utf-8',newline='').write(t)
s=cti('my-trains.php');v=re.search(r"MYTN_VERSION = '([\d.]+)'",s)[1];a=v.split('.');n=f"{a[0]}.{int(a[1])+1}.0";assert s.count(v)==2;pis('my-trains.php',s.replace(v,n))
d=datetime.date.today();r=cti('includes/roadmap.php');k="\t\tarray( '%s',"%v;assert r.count(k)==1;t=os.environ['TEXT'].replace('\\','').replace("'","\\'")
pis('includes/roadmap.php',r.replace(k,"\t\tarray( '%s', '%d. %d. %d', '%s' ),\n"%(n,d.day,d.month,d.year,t)+k));sys.stdout.write(n)
P
)
  npm ci >/dev/null 2>&1; npm run build >/tmp/zostav.log 2>&1 || { cat /tmp/zostav.log; exit 1; }
  if command -v php >/dev/null; then php -l includes/roadmap.php >/dev/null; else echo "POZOR: PHP tu nie je, includes/roadmap.php skontroluj inak"; fi
  git add -A; git commit -q --amend -m "My Trains $V: $2"; git push -q origin HEAD:main 2>/tmp/push && { git log -1 --format='%h %s'; exit 0; }
done; echo NEPODARILO; cat /tmp/push; exit 1
