#!/bin/bash
# vydaj.sh "text do zoznamu zmien" "správa commitu": commit, rebase na origin/main, zvýšenie verzie, zostavenie a push; keď niekto predbehne, zopakuje sa. Nikdy nerobí force.
set -e; cd "$(dirname "$0")/.."; [ -n "$2" ] || { sed -n 2p "$0"; exit 1; }
git add -A; git diff --cached --quiet || git commit -qm "$2"; Z=$(git rev-parse HEAD); export TEXT="$1"
for i in 1 2 3; do
  git checkout -q --detach "$Z"; git fetch -q origin main
  if ! git rebase origin/main >/tmp/rb 2>&1; then # zostavené súbory sa neriešia ručne, vyrobia sa znova
    git diff --name-only --diff-filter=U | grep -v '^assets/.*\.js$' && { echo KONFLIKT V ZDROJI; exit 1; }
    git checkout --ours assets/*.js; git add -A; GIT_EDITOR=true git rebase --continue >/tmp/rb 2>&1; fi
  V=$(python3 -I - <<'P'
import re,os,datetime
s=open('my-trains.php').read();v=re.search(r"MYTN_VERSION = '([\d.]+)'",s)[1];a=v.split('.');n=f"{a[0]}.{int(a[1])+1}.0";assert s.count(v)==2;open('my-trains.php','w').write(s.replace(v,n))
d=datetime.date.today();r=open('includes/roadmap.php').read();k="\t\tarray( '%s',"%v;assert r.count(k)==1;t=os.environ['TEXT'].replace('\\','').replace("'","\\'")
open('includes/roadmap.php','w').write(r.replace(k,"\t\tarray( '%s', '%d. %d. %d', '%s' ),\n"%(n,d.day,d.month,d.year,t)+k));print(n)
P
)
  npm ci >/dev/null 2>&1; npm run build >/tmp/zostav.log 2>&1 || { cat /tmp/zostav.log; exit 1; }; php -l includes/roadmap.php >/dev/null
  git add -A; git commit -q --amend -m "My Trains $V: $2"; git push -q origin HEAD:main 2>/tmp/push && { git log -1 --format='%h %s'; exit 0; }
done; echo NEPODARILO; cat /tmp/push; exit 1
