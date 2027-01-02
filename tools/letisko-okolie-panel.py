# pomocka: Z(id, la, lo, semeno) vrati (K, z) kde z prepocita body panela 500 bodov
import os; os.chdir('/home/user/my-trains/tools'); exec(open('letisko-okolie-pomoc.py').read())
def P(la,lo,s):
    K=Okno(la,lo,300,300,s); return K,(lambda L:[(x*3.2,y*3.2) for x,y in L])
