()=>{const M=MYTNED,L=M.land||M.world.land,n=M.net,mo=L.mosty,O={most:0,kol:0,Z:[]};const inv=(x,z)=>{const a=n.X(180000000),b=n.X(200000000),c=n.Z(480000000),d=n.Z(500000000);return [+(48+(z-c)/(d-c)*2).toFixed(5),+(18+(x-a)/(b-a)*2).toFixed(5)]};
const S=new Map();for(const c of L.ch.values())for(const q of c.mz||[])if(q.Y){const k=Math.round(q.B[0][0])+','+Math.round(q.B[0][1])+q.c;if(!S.has(k))S.set(k,q)}
const add=(t,p,v,q)=>O.Z.push([t,...inv(p[0],p[1]),+v.toFixed(2),q.c,q.w]);
for(const q of S.values()){O.most++;if(q.kol)O.kol++;const V=q.V;let b=0,bp;for(let i=0;i<V.length;i++){const p=V[i],s=p[2];if((s<-1.5||s>q.L+1.5)&&q.w>=4){const a=L.at(p[0],p[1]);if(!a)continue;const oth=[...S.values()].some(r=>r!==q&&p[0]>r.x0&&p[0]<r.x1&&p[1]>r.z0&&p[1]<r.z1&&mo.bod(r,p[0],p[1])[0]<r.w/2+3);if(oth)continue;const d=a[0]-q.Y[i];if(Math.abs(d)>Math.abs(b)){b=d;bp=p}}}
if(Math.abs(b)>.5)add('najazd',bp,b,q);
let g=0,gp;for(let i=1;i<V.length;i++){const d=V[i][2]-V[i-1][2];if(d<1)continue;const k=Math.abs(q.Y[i]-q.Y[i-1])/d;if(k>g){g=k;gp=V[i]}}if(g>.16&&q.w>=4)add('sklon',gp,g,q);
if(q.kol){let m=99,mp;for(const p of V){if(p[2]<0||p[2]>q.L)continue;const i=V.indexOf(p);for(const s of n.around(p[0],p[1],2.6)){const E=n.edges[s[0]];const y=n.y(s[0],E.s[s[1]-1]);const S0=E.s[s[1]-1];if(E.tu.some(t=>S0>t[0]-2&&S0<t[1]+2))continue;const h=q.Y[i]-q.th-y;if(h>-2&&h<m){m=h;mp=p}}}if(m<5.8)add('nizko_kolaj',mp,m,q)}
for(const r of q.pod||[]){const e=mo.bod(q,r.x,r.z),a=L.at(r.x,r.z);if(a&&r.w>=4&&e[1]-q.th-a[0]<3)add('nizko_cesta',[r.x,r.z],e[1]-q.th-a[0],q)}}
return O}
