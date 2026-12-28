# Nahratie na hosting, beží na počítači majiteľa. $1 = posledná nahratá verzia (commit), $2 = predpona zálohy.
# MT = kópia tohto repozitára, NASTROJ = aktuálny tools/upload.py z hedlajner-my. Prihlasovacie údaje tu nie sú a nesmú byť.
# Kód 75 = nahráva niekto iný, skúsiť neskôr. Kód 76 = na webe je novšia verzia, najprv zlúčiť git.
cd "${MT:?}"
M=$(git diff --name-only --diff-filter=d $1 HEAD -- assets data includes my-trains.php | python3 -c "
import sys,json
L=[l.strip() for l in sys.stdin if l.strip() and l.strip()!='my-trains.php']+['my-trains.php']
print(json.dumps({f:'plugins/my-trains/'+f for f in L}))")
python3 "${NASTROJ:?}" "$MT" "$2" "$M"; k=$?; echo "KOD $k"; exit $k
