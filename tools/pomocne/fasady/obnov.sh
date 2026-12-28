# Pripraví prácu s farbami v novom prostredí: skripty do /tmp, údaje z OpenStreetMap, zoznam domov, ktoré ešte treba pozrieť.
# Pustiť z koreňa repozitára, ktorý má byť v /home/claude/my-trains. Sťahovanie trvá dlhšie, prerušené sa dá pustiť znova.
set -e; P=tools/pomocne; mkdir -p /tmp/sk /tmp/k /tmp/w
cp $P/*.sh $P/*.py $P/vs.mjs /tmp/; cp $P/*.js /tmp/k/; cp $P/_ed.html /tmp/w/; cp $P/fasady/*.py $P/fasady/*.sh /tmp/sk/
gzip -dc $P/fasady/hranica.json.gz > /tmp/sk/hr.json
[ -f /tmp/sk/stav.json ] || python3 -c "
import json;s=json.load(open('$P/fasady/stav.json'));json.dump(dict(farby={},preskoc=s['preskoc'],cis={},posl=[],info={},nn=s['nn']),open('/tmp/sk/stav.json','w'))"
python3 /tmp/sk/stiahni.py; python3 /tmp/sk/plan.py
