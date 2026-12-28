# Obrázok výškovej mriežky na kontrolu trás.
import json,numpy as np
from PIL import Image,ImageDraw
def obr(k,lev,sc):
    h=np.load(f'/tmp/ar/{k}.npy').astype(float)/100; B=json.load(open(f'/tmp/ar/{k}.json'))['B']; im=np.zeros(h.shape+(3,),np.uint8)
    d=h-lev; im[:]=(110,150,80); m=(h>-90)&(d<-0.3); im[m]=(40,60,140); m=(h>-90)&(abs(d)<=0.3); im[m]=(200,200,190); m=d>0.3; m&=h>-90; v=np.clip(d*6+70,70,230).astype(np.uint8); im[m]=np.stack([v,v//3,v//3],-1)[m]
    I=Image.fromarray(im).resize((int(im.shape[1]*sc),int(im.shape[0]*sc)),0); D=ImageDraw.Draw(I); st=20
    for x in range(B[0],B[1],st): D.line([((x-B[0])*2*sc,0),((x-B[0])*2*sc,I.height)],fill=(255,255,0) if x==0 else (90,90,60)); D.text(((x-B[0])*2*sc+2,2),str(x),fill='white')
    for z in range(B[2],B[3],st): D.line([(0,(z-B[2])*2*sc),(I.width,(z-B[2])*2*sc)],fill=(255,255,0) if z==0 else (90,90,60)); D.text((2,(z-B[2])*2*sc+2),str(z),fill='white')
    return I
if __name__=='__main__':
    L=[obr('bes',0,2),obr('mara',0,1.8),obr('hra',0,2),obr('mon',0,2)]; S=Image.new('RGB',(1560,900)); S.paste(L[0],(0,0)); S.paste(L[1],(730,0)); S.paste(L[2].resize((560,490)),(730,340)) ; S.paste(L[3].resize((500,500)),(200,400)) if 0 else None; S.save('/tmp/ar/a.png'); L[3].save('/tmp/ar/mon.png'); obr('kup',-6.35,1.4).save('/tmp/ar/kup.png')
