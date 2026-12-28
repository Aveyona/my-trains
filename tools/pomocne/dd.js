()=>{const M=MYTNED,L=M.land||M.world.land;const H=[];for(const c of L.ch.values())for(const h of c.hs||[]){const P=[];for(let i=0;i<h.n;i++)P.push([h.g[2*i],h.g[2*i+1]]);H.push([h,P])}
const inn=(P,x,z)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [ax,az]=P[i],[bx,bz]=P[j];if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)r=!r}return r},A=(P)=>{let s=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length];s+=p[0]*q[1]-q[0]*p[1]});return Math.round(Math.abs(s)/2)};
const O=[];const n=M.net;const g=(x,z)=>{const t=L.t;return [x|0,z|0]};
for(let i=0;i<H.length;i++)for(let j=0;j<H.length;j++)if(i!==j){const h=H[i][0],q=H[j][0];if(h.ax>q.x0&&h.ax<q.x1&&h.az>q.z0&&h.az<q.z1&&inn(H[j][1],h.ax,h.az)&&O.length<30&&i%7===0)O.push([...g(h.ax,h.az),A(H[i][1]),h.n,+(h.top-L.at(h.ax,h.az)[0]).toFixed(1),A(H[j][1]),q.n,+(q.top-L.at(q.ax,q.az)[0]).toFixed(1),q.ax|0,q.az|0])}
return {keys:Object.keys(n).slice(0,40),proto:Object.getOwnPropertyNames(Object.getPrototypeOf(n)).slice(0,60),O}}
