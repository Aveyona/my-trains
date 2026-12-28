# uloz.py: po dávke prepíše stav v repozitári (pozreté domy bez farby). Farby samotné zapisuje zapis.py do tools/fasady.json.
import json
S=json.load(open('/tmp/sk/stav.json'));json.dump({'nn':S['nn'],'preskoc':sorted(set(S['preskoc'])-set(S['farby']))},open('/home/claude/my-trains/tools/pomocne/fasady/stav.json','w'),separators=(',',':'))
