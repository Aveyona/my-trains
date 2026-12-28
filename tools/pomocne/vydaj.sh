# vydaj.sh "<text zmeny>" "<commit>"
cd /home/claude/my-trains; T="$1" python3 - <<'P'
import os
s=open('/tmp/v41a.sh',encoding='utf-8').read();i=s.index("'Ďalších 42 staníc");j=s.index("'",i+1)
open('/tmp/vx.sh','w',encoding='utf-8').write(s[:i]+"'"+os.environ['T']+s[j:])
P
timeout 60 bash /tmp/vx.sh </dev/null 2>&1 | grep -iE "conflict|->"; bash /tmp/kontrola.sh > /tmp/kon.txt 2>&1; tail -3 /tmp/kon.txt; grep -q "kolaje volne" /tmp/kon.txt && bash /tmp/v21b.sh "$2" </dev/null | tail -1; git status -sb | head -2; git log -1 --format='%h %s'
grep -rlqE "^<<<<<<< " src includes tools my-trains.php && { echo KONFLIKT; grep -rlE "^<<<<<<< " src includes tools; exit 1; }
