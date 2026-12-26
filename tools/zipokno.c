// rozbalenie deflate od ľubovoľného miesta: nájde začiatok bloku, neznáme bajty z okna označí 256
#include <stdint.h>
#include <string.h>
#include <stdlib.h>
typedef struct{const uint8_t*p;uint64_t pos,end;}B;
static inline uint32_t pk(B*b){uint64_t i=b->pos>>3;uint64_t v=0;uint64_t n=(b->end>>3);if(i+8<=n)memcpy(&v,b->p+i,8);else for(int k=0;k<8&&i+k<n;k++)v|=(uint64_t)b->p[i+k]<<(8*k);return (uint32_t)(v>>(b->pos&7));}
static inline uint32_t gb(B*b,int n){uint32_t v=pk(b)&((1u<<n)-1);b->pos+=n;return v;}
static int build(const uint8_t*l,int n,uint16_t*t,int strict){int c[16]={0},nx[16];for(int i=0;i<n;i++)c[l[i]]++;c[0]=0;int code=0,left=1;for(int i=1;i<16;i++){left=(left<<1)-c[i];if(left<0)return -1;code=(code+(i>1?c[i-1]:0))<<1;nx[i]=code;}
 if(left&&strict)return -2;memset(t,0,65536);
 for(int i=0;i<n;i++){int L=l[i];if(!L)continue;uint32_t k=nx[L]++,r=0;for(int j=0;j<L;j++)r|=((k>>j)&1)<<(L-1-j);for(uint32_t q=r;q<32768;q+=1u<<L)t[q]=(uint16_t)(i<<4|L);}return left;}
static const uint16_t LB[]={3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258},DBS[]={1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577};
static const uint8_t LE[]={0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0},DE[]={0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13},OR[]={16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15};
static int hdr(B*b,uint16_t*tl,uint16_t*td,uint16_t*tc){int hl=gb(b,5)+257,hd=gb(b,5)+1,hc=gb(b,4)+4;if(hl>286||hd>30)return -1;uint8_t cl[19]={0},l[320];for(int i=0;i<hc;i++)cl[OR[i]]=gb(b,3);if(build(cl,19,tc,1))return -1;int i=0;while(i<hl+hd){if(b->pos+20>b->end)return -9;uint16_t e=tc[pk(b)&32767];if(!e)return -1;b->pos+=e&15;int s=e>>4;if(s<16)l[i++]=s;else{int r,v=0;if(s==16){if(!i)return -1;v=l[i-1];r=3+gb(b,2);}else if(s==17)r=3+gb(b,3);else r=11+gb(b,7);if(i+r>hl+hd)return -1;while(r--)l[i++]=v;}}
 if(!l[256])return -1;if(build(l,hl,tl,1))return -1;if(build(l+hl,hd,td,0)<0)return -1;return 0;}
// vráti 1 koniec bloku, 0 došiel vstup, <0 chyba, 2 plný výstup
static int blok(B*b,uint16_t*o,int64_t*n,int64_t mx,uint16_t*tl,uint16_t*td){int64_t k=*n;for(;;){if(b->pos+64>b->end){*n=k;return 0;}if(k+300>mx){*n=k;return 2;}uint16_t e=tl[pk(b)&32767];if(!e){*n=k;return -1;}b->pos+=e&15;int s=e>>4;if(s<256){o[k++]=s;continue;}if(s==256){*n=k;return 1;}s-=257;if(s>28)return -1;int L=LB[s]+gb(b,LE[s]);e=td[pk(b)&32767];if(!e)return -1;b->pos+=e&15;s=e>>4;if(s>29)return -1;int D=DBS[s]+gb(b,DE[s]);for(int i=0;i<L;i++,k++)o[k]=k-D<0?256:o[k-D];}}
int64_t zosync(const uint8_t*in,int64_t len,uint16_t*o,int64_t mx,int64_t*kde,int64_t*koniec){uint16_t*tl=malloc(65536*3),*td=tl+32768,*tc=td+32768;int64_t best=-1;
 int64_t sb=-1;for(int64_t i=0;i+70000<len&&sb<0;i++){int64_t q=i;int k=0;while(k<3&&q+5<len&&in[q]==0&&(in[q+1]^in[q+3])==255&&(in[q+2]^in[q+4])==255&&(in[q+1]|in[q+2]<<8)>500){q+=5+(in[q+1]|in[q+2]<<8);k++;}if(k==3||(k==2&&q+5>=len))sb=i;} // reťaz neskomprimovaných blokov
 for(uint64_t st=0;st+2000<(uint64_t)len*8;st++){B b={in,st,(uint64_t)len*8};int64_t n=0;int r,bl=0,ok=1;if((int64_t)st==sb*8&&sb>=0){r=1;goto dalej;}uint32_t v=pk(&b);if((v&7)!=4)continue;if(((v>>3)&31)>29||((v>>8)&31)>29)continue;b.pos+=3;if(hdr(&b,tl,td,tc))continue;r=blok(&b,o,&n,mx,tl,td);if(r<0||(r==1&&n<200))continue;
  dalej: while(r==1){bl++;if(b.pos+80>b.end){r=0;break;}int f=gb(&b,1),t=gb(&b,2);if(t==0){b.pos=(b.pos+7)&~7ull;uint32_t q=gb(&b,16),z=gb(&b,16);if((q^z)!=0xffff){ok=0;break;}for(uint32_t i=0;i<q;i++){if(b.pos+16>b.end||n+300>mx){r=0;break;}o[n++]=gb(&b,8);}if(!r)break;}
   else if(t==1){uint8_t l[288];for(int i=0;i<288;i++)l[i]=i<144?8:i<256?9:i<280?7:8;build(l,288,tl,0);uint8_t d[30];memset(d,5,30);build(d,30,td,0);r=blok(&b,o,&n,mx,tl,td);}
   else if(t==2){if(hdr(&b,tl,td,tc)){ok=b.pos+4000>b.end;r=0;break;}r=blok(&b,o,&n,mx,tl,td);}else{ok=0;break;}
   if(r<0){ok=0;break;}if(f&&r==1){r=0;*koniec=1;break;}}
  if(!ok||(bl<1&&len>400000))continue;*kde=st;best=n;break;}
 free(tl);return best;}
