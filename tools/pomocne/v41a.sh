cd /home/claude/my-trains; export GIT_AUTHOR_NAME=Claude GIT_AUTHOR_EMAIL=noreply@anthropic.com GIT_COMMITTER_NAME=Claude GIT_COMMITTER_EMAIL=noreply@anthropic.com
git checkout -q -- assets/trains.js assets/modely.js assets/editor.js; git add -A; git stash -q; git pull -q --rebase; git stash pop 2>&1 | grep CONFLICT
python3 - <<'P'
import re
s=open('my-trains.php',encoding='utf-8').read(); v=re.search(r"MYTN_VERSION = '([\d.]+)'",s)[1]; a=v.split('.'); n=f"{a[0]}.{int(a[1])+1}.0"; open('my-trains.php','w',encoding='utf-8').write(s.replace(v,n))
f='includes/roadmap.php'; r=open(f,encoding='utf-8').read(); m=re.search(r"^(\s*)array\( '"+re.escape(v)+"'.*$",r,re.M); assert m
d=re.search(r"array\( '[\d.]+', ('[^']*'), ",m[0]); line=m[1].replace('\n','')+f"array( '{n}', {d[1]}, 'Ďalších 42 staníc s vlastným modelom podľa fotografií, spolu ich je 352: Rusovce, Bratislava-Lamač, Hlohovec, Hurbanovo, Podhájska, Michaľany, Čaňa, Strážske, Tvrdošín, Oravský Podzámok, Kremnické Bane, Vrbovce a ďalšie.' ),\n"
r=r[:m.start()]+(m[1] if m[1].startswith('\n') else '')+line+r[m.start():].lstrip('\n'); open(f,'w',encoding='utf-8').write(r); open('/tmp/ver','w').write(n); print(v,'->',n)
P
V=$(cat /tmp/ver); npm run build 2>&1 | grep -iE error; php -l includes/roadmap.php; php -l my-trains.php; php -l includes/admin.php; git diff includes/roadmap.php | cut -c1-200
