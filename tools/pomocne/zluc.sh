# zluc.sh – prečísluje moju poslednú zmenu nad novší origin/main
cd /home/claude/my-trains; M=$(git log -1 --format=%s | sed 's/^My Trains [0-9.]*: //'); MV=$(grep -o "MYTN_VERSION = '[0-9.]*" my-trains.php | grep -o "[0-9.]*$")
git fetch -q; OV=$(git show origin/main:my-trains.php | grep -o "MYTN_VERSION = '[0-9.]*" | grep -o "[0-9.]*$")
NV=$(python3 -c "a='$OV'.split('.');print(f'{a[0]}.{int(a[1])+1}.0')"); echo "$MV origin $OV -> $NV"
git rebase origin/main >/dev/null 2>&1
MV=$MV NV=$NV python3 - <<'E'
import re,os,subprocess
mv,nv=os.environ['MV'],os.environ['NV']
p='includes/roadmap.php';s=open(p,encoding='utf8').read()
m=re.search(r'<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',s,re.S)
if m: s=s[:m.start()]+m[2].replace(mv,nv)+m[1]+s[m.end():]
assert '<<<<<<<' not in s; open(p,'w',encoding='utf8').write(s)
p='my-trains.php';s=open(p,encoding='utf8').read()
s=re.sub(r'<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',r'\1',s,flags=re.S)
s=re.sub(r'(\* Version: )[\d.]+',r'\g<1>'+nv,s);s=re.sub(r"(MYTN_VERSION = ')[\d.]+",r'\g<1>'+nv,s);open(p,'w',encoding='utf8').write(s)
E
if grep -rlE "^<<<<<<< " src tools includes my-trains.php; then echo KONFLIKT; exit 1; fi
npm run build 2>&1 | grep -iE " error" ; if [ -z "$RYCHLO" ]; then bash /tmp/kontrola.sh > /tmp/kon.txt 2>&1; tail -2 /tmp/kon.txt; grep -q "kolaje volne" /tmp/kon.txt || exit 1; fi
git add -A; git -c core.editor=true rebase --continue >/dev/null 2>&1; git commit -q --amend -m "My Trains $NV: $M"; git push -q 2>&1 | tail -1; git status -sb | head -2; git log --oneline -3; grep -n "'$NV'\|'$OV'" includes/roadmap.php | cut -c1-90
