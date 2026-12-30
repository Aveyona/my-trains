# nahraj.py PRIEČINOK_GITU PREFIX < zoznam ciest (po jednej na riadok): to isté ako tools/upload.py, len zoznam ide cez vstup, lebo Windows má najdlhší príkaz 32 KB
import sys,os
sys.stdout.reconfigure(encoding='utf-8'); src=os.path.abspath(sys.argv[1]); sys.path.insert(0,src+'/tools'); import upload as u
u.nahraj(src,sys.argv[2],{r.strip():r.strip() for r in sys.stdin if r.strip()})
