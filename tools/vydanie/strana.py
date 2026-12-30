# strana.py 0|2 SÚBOR…: v každom spore nechá našu (0) alebo ich (2) stranu
import sys;from hunk import *
for p in sys.argv[2:]:
    s=open(p,encoding='utf-8',newline='').read(); open(p,'w',encoding='utf-8',newline='').write(''.join(x if isinstance(x,str) else x[int(sys.argv[1])] for x in hunky(s))); print('strana',sys.argv[1],p)
