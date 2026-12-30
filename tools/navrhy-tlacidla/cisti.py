import cv2,numpy as np
i=cv2.imread('/mnt/user-data/uploads/4a3f4800-image.png');print(i.shape)
h,w=i.shape[:2];k=w/2000
b,g,r=[i[...,n].astype(int) for n in range(3)]
m=((r>170)&(g<90)&(b<100)).astype(np.uint8)*255
z=np.zeros_like(m);z[:int(165*k),int(1735*k):]=1
m=m*z
m=cv2.dilate(m,np.ones((9,9)))
for a in [(1882,10,1930,56),(1862,60,1930,106)]:
  x0,y0,x1,y1=[int(v*k) for v in a];m[y0:y1,x0:x1]=255
o=cv2.inpaint(i,m,7,cv2.INPAINT_TELEA)
o=o[int(3*k):int(1155*k),int(22*k):int(1936*k)]
cv2.imwrite('/tmp/tl/kabina.png',o);print(o.shape)
