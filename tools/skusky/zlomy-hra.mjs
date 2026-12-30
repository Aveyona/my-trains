// Zlomy koľají tak, ako ich vidí hra (po dopočítaní oblúkov v src/net.js), na celej sieti: node --max-old-space-size=8000 tools/skusky/zlomy-hra.mjs [assets/siet]
// Vypíše počet zlomov nad 0,5/1/2/3/5 stupňov vnútri hrán a na spojoch. Zlomy v samotných údajoch s miestami a stanicami: tools/zlomy.py
import fs from 'node:fs'; import { buildSync } from 'esbuild';
const { Net } = await import('data:text/javascript;base64,' + Buffer.from(buildSync({ entryPoints: [new URL('../../src/net.js', import.meta.url).pathname], bundle: true, format: 'esm', write: false, logLevel: 'error' }).outputFiles[0].contents).toString('base64'));
const run=(D)=>{const ix=JSON.parse(fs.readFileSync(D+'/index.json'));let N=0;const B=[.5,1,2,3,5];let t0=performance.now(),mt=0;
 const n=new Net(ix,'','');n.setOrigin(n.stations.find(s=>s.name.startsWith('Žilina')));
 for(const [nm] of ix.c){const t=performance.now();n.add(JSON.parse(fs.readFileSync(D+'/'+nm+'.json')));mt=Math.max(mt,performance.now()-t);}
 let z=0,zl=0;const c=B.map(()=>0),cl=B.map(()=>0);
 for(const E of n.list){N+=E.n;let p=null;for(let k=1;k<E.n;k++){const u=Math.atan2(E.z[k]-E.z[k-1],E.x[k]-E.x[k-1]);if(p!==null){const a=Math.abs(Math.atan2(Math.sin(u-p),Math.cos(u-p)))*57.3;B.forEach((b,i)=>{if(a>b)c[i]++});}p=u;}}
 for(const [k,l] of n.links)for(const q of l){if(!n.edges[k>>1]||!n.edges[q>>1])continue;const a=n.at(k>>1,k&1?n.edges[k>>1].len:0,{}),b=n.at(q>>1,q&1?n.edges[q>>1].len:0,{});const s=(k&1?1:-1)*(q&1?-1:1),x=Math.acos(Math.min(1,s*(a.tx*b.tx+a.tz*b.tz)))*57.3;B.forEach((b,i)=>{if(x>b)cl[i]+=.5});}
 console.log(D,'bodov',N,'vnútri >',B.join('/'),c.join(' '),'spoje',cl.join(' '),'ms',Math.round(performance.now()-t0),'max štvorec',Math.round(mt));};
run(process.argv[2] || 'assets/siet');
