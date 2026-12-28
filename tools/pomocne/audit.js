()=>{const M=MYTNED,L=M.land||M.world.land,W=M.world;const segs=[];const cs=[...L.ch.values()].filter(c=>c.trees||c.bld);let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;const C=200;
for(const c of cs){x0=Math.min(x0,c.cx*C);x1=Math.max(x1,c.cx*C+C);z0=Math.min(z0,c.cz*C);z1=Math.max(z1,c.cz*C+C)}
const S=(L.segs(x0,z0,x1,z1)||[]).filter(s=>s[6]!==2);
const ds=(x,z,s)=>{const dx=s[2]-s[0],dz=s[3]-s[1],k=Math.max(0,Math.min(1,((x-s[0])*dx+(z-s[1])*dz)/(dx*dx+dz*dz||1e-9)));return Math.hypot(s[0]+dx*k-x,s[1]+dz*k-z)};
const G=new Map(),K=(a,b)=>a+','+b;for(const s of S){const n=Math.ceil(Math.hypot(s[2]-s[0],s[3]-s[1])/20)||1;for(let i=0;i<=n;i++){const x=s[0]+(s[2]-s[0])*i/n,z=s[1]+(s[3]-s[1])*i/n;const k=K(Math.floor(x/40),Math.floor(z/40));let a=G.get(k);if(!a)G.set(k,a=new Set());a.add(s)}}
const dk=(x,z)=>{let m=99;const i=Math.floor(x/40),j=Math.floor(z/40);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const s of G.get(K(i+a,j+b))||[])m=Math.min(m,ds(x,z,s));return m};
const inn=(P,x,z)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [ax,az]=P[i],[bx,bz]=P[j];if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)r=!r}return r};
const H=[];for(const c of cs)for(const h of c.hs||[]){const P=[];for(let i=0;i<h.n;i++)P.push([h.g[2*i],h.g[2*i+1]]);H.push([h,P])}
const ge=(x,z)=>{const lo=M.net.lon?M.net.lon(x):x,la=M.net.lat?M.net.lat(z):z;return [lo,la]};
const Z=[],add=(t,x,z,v)=>Z.push([t,+x.toFixed(1),+z.toFixed(1),v===undefined?0:+(+v).toFixed(2)]);let n=0;
for(const c of cs)for(const t of c.trees||[]){n++;const [x,,z]=t;const d=dk(x,z);if(d<2.6)add('strom_kolaj',x,z,d);const a=L.at(x,z);if(a&&a[2]>150)add('strom_cesta',x,z,a[2]);for(const [h,P] of H)if(x>h.x0&&x<h.x1&&z>h.z0&&z<h.z1&&inn(P,x,z)){add('strom_dom',x,z);break}}
for(const [h,P] of H){let m=99,lo=1e9,hi=-1e9,ce=0,vz=0,ar=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];ar+=p[0]*q[1]-q[0]*p[1];const k=Math.max(1,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/3));for(let j=0;j<k;j++){const x=p[0]+(q[0]-p[0])*j/k,z=p[1]+(q[1]-p[1])*j/k;m=Math.min(m,dk(x,z));const y=L.at(x,z);if(y){lo=Math.min(lo,y[0]);hi=Math.max(hi,y[0])}}}
ar=Math.abs(ar)/2;if(m<2.2)add('dom_kolaj',h.ax,h.az,m);for(let i=0;i<5;i++)for(let j=0;j<5;j++){const x=h.x0+(h.x1-h.x0)*(i+.5)/5,z=h.z0+(h.z1-h.z0)*(j+.5)/5;if(inn(P,x,z)){vz++;const y=L.at(x,z);if(y&&y[2]>150)ce++}}
if(vz>3&&ce/vz>.3)add('dom_cesta',h.ax,h.az,ce/vz);const v=h.top-lo;if(v<1.7||(v>14&&ar<90)||v>75||v>4.5*Math.sqrt(ar))add('dom_vyska',h.ax,h.az,v);if(hi-lo>5)add('dom_svah',h.ax,h.az,hi-lo)}
for(let i=0;i<H.length;i++)for(let j=0;j<H.length;j++)if(i!==j){const h=H[i][0],q=H[j][0];if(h.ax>q.x0&&h.ax<q.x1&&h.az>q.z0&&h.az<q.z1&&inn(H[j][1],h.ax,h.az)&&i<j)add('dom_dom',h.ax,h.az)}
return {n,domy:H.length,ch:cs.length,okr:[...L.t.o.values()].map(q=>q.ok).join(''),Z}}
