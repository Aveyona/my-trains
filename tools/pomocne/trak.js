()=>{const M=MYTNED,W=M.world,L=M.land||W.land,O={sq:W.loaded.size,znova:0,st:0,blizko:[],podm:[],stl:[],drot:[],plot:0,most:0};const S=[];
const nam=['mast','mast2','mastm','mastm2','mreza','mreza2','kotva','lampa','veza'];const mo=L.mosty;
for(const g of W.loaded.values()){if(g.userData.znova)O.znova++;g.traverse(m=>{if(!m.isInstancedMesh||!nam.includes(m.name))return;const e=m.instanceMatrix.array;for(let i=0;i<m.count;i++)S.push([e[16*i+12]+g.position.x,e[16*i+13],e[16*i+14]+g.position.z,m.name])})}
for(const q of W.stlpy||[])if(q.br)S.push([q.x,q.y,q.z,'brana']);O.st=S.length;
const G=new Map();for(const s of S){const k=Math.floor(s[0]/3)+','+Math.floor(s[2]/3);for(const a of[-1,0,1])for(const b of[-1,0,1])for(const q of G.get((Math.floor(s[0]/3)+a)+','+(Math.floor(s[2]/3)+b))||[])if(Math.abs(q[1]-s[1])<4&&Math.hypot(q[0]-s[0],q[2]-s[2])<1.3)O.blizko.push([s[3],q[3],Math.round(s[0]),Math.round(s[2])]);if(!G.has(k))G.set(k,[]);G.get(k).push(s)}
const MS=new Set();for(const c of L.ch.values())for(const q of c.mz||[])if(q.Y&&q.kol)MS.add(q);const V=[...MS];O.most=V.length;
const cm=(x,z,y,r)=>{for(const q of V){if(x<q.x0||x>q.x1||z<q.z0||z>q.z1)continue;const e=mo.bod(q,x,z);if(e[2]<-r||e[2]>q.L+r||e[0]>q.w/2+.5+r||e[1]<y+3)continue;return [e[1]-q.th,e[1]]}return null};
for(const s of S)if(cm(s[0],s[2],s[1],1))O.podm.push([s[3],Math.round(s[0]),Math.round(s[2])]);
for(const s of S)if(W.net.nad(s[0],s[2],s[1],3)!==null)O.podm.push(['zel',s[3],Math.round(s[0]),Math.round(s[2])]);
for(const g of W.loaded.values()){const w=g.userData.wire;if(!w)continue;const p=w.geometry.attributes.position.array;for(let i=0;i<p.length;i+=6)for(const t of [0,.5]){const x=p[i]+(p[i+3]-p[i])*t+g.position.x,y=p[i+1]+(p[i+4]-p[i+1])*t,z=p[i+2]+(p[i+5]-p[i+2])*t+g.position.z;const c=cm(x,z,y-7,0);if(c&&y>c[0]&&y<c[1]+1.2)O.drot.push([Math.round(x),Math.round(z),+(y-c[0]).toFixed(2)])}}
for(const c of L.ch.values())if(c.bld)for(const m of c.bld.children){if(!m.userData.plot)continue;const p=m.geometry.attributes.position.array;for(let i=0;i<p.length;i+=9){const x=p[i]+m.parent.parent.position.x,z=p[i+2]+m.parent.parent.position.z;const y=p[i+1];if(W.net.vedla(x,z,y,3,-1)<1.8)O.plot++}}
O.drotN=O.drot.length;O.podN=O.podm.length;O.blN=O.blizko.length;O.drot=O.drot.slice(0,4);O.podm=O.podm.slice(0,6);O.blizko=O.blizko.slice(0,8);return O}
