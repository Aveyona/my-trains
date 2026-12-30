import {Grafikon,TYP} from '/home/user/my-trains/src/grafikon.js';
import {Net} from '/home/user/my-trains/src/net.js';
import {PlanStanice} from '/home/user/my-trains/src/plan.js';
import {cestaStanic} from '/home/user/my-trains/src/cestovny.js';
import fs from 'fs';
const A='/home/user/my-trains/assets/',J=(f)=>JSON.parse(fs.readFileSync(A+f));
const g=new Grafikon(J('grafikon.json')),m=J('mapa-sr.json'),idx=J('siet/index.json');
globalThis.fetch=async(u)=>({ok:true,json:async()=>JSON.parse(fs.readFileSync(u.split('?')[0]))});
const st=idx.st.map(s=>[s[0],s[1]/1e7,s[2]/1e7,s[3]?1:0]);
const now=Date.parse('2026-12-30T18:30:00+01:00');const hm=t=>new Date(t).toLocaleTimeString('sk-SK',{timeZone:'Europe/Bratislava',hour:'2-digit',minute:'2-digit'});
const V=[];for(const T of g.dnes(now)){const p=g.poloha(T,now);if(!p)continue;V.push({id:T.id,c:T.cislo,n:T.nazov,t:T.typ,f:(TYP[T.typ]||TYP.Os)[1],x:p.x,y:p.y,a:p.a,v:Math.round(p.v*3.6),i:p.i,s:p.stoji,z:T.z,k:T.ciel,m:g.meska(T,p.i),Z:g.casy(T).map(q=>[q.st,q.pr,q.od])})}
const cum=(a,i0)=>{const o=[];let x=0,y=0;for(let i=i0;i<a.length;i+=2){x+=a[i];y+=a[i+1];o.push([x/1e4,y/1e4])}return o};
const out={now,st,V,hr:cum(m.h,0),tr:m.t.map(t=>({m:t[0],p:cum(t,1)})),deg:m.g.map(q=>q[0].length+q[1].length)};
const plan=async(name)=>{const s=idx.st.findIndex(q=>q[0]===name),N=new Net(idx,A+'siet/','');N.setOrigin(N.stations[s]);await N.load(0,0,1700,()=>{});const D=PlanStanice.prototype.narovnaj.call(Object.create(PlanStanice.prototype),N,s);return{s,name,lo:D.lo,hi:D.hi,K:D.K.map(k=>({e:k.e,m:N.edges[k.e].main,P:k.P})),V:D.V.map(v=>({q:v.q,l:v.l.map(k=>k>>1)}))}};
out.plan=await plan('Ružomberok');
out.den=g.dnes(now).map(T=>({c:T.cislo,t:T.typ,id:T.id,Z:g.casy(T).map(q=>[q.st,q.pr,q.od])})).filter(T=>T.Z.at(-1)[1]>now-36e5&&T.Z[0][2]<now+4*36e5);
fs.writeFileSync('/tmp/nav/data.json',JSON.stringify(out));
console.log(V.length,out.plan.K.length,out.plan.V.length,out.plan.lo,out.plan.hi,hm(now));
for(const v of V)if(v.x>18.7&&v.x<20.4&&v.y>48.95&&v.y<49.3)console.log(v.c,v.n,v.s?'stojí':'ide',v.Z.map((q,i)=>(i==v.i?'*':'')+st[q[0]][0]+' '+hm(q[2])).join(' | ').slice(0,420));
