// Spoločné veci pre štyri návrhy: údaje, popisky bez prekrývania, koľajisko stanice, karta vlaku.
const {V,st,hr,tr,S,H,G,plan,den,now}=D,SEL=V[D.sel],hm=t=>new Date(t).toLocaleTimeString('sk-SK',{timeZone:'Europe/Bratislava',hour:'2-digit',minute:'2-digit'}),meno=i=>st[i][0];
const DR=v=>v.t==='Pn'||v.t==='Sl'?'n':v.t==='Os'||v.t==='REX'||v.t==='Zr'?'o':'r';
const krat=s=>s.replace(' hlavná stanica',' hl. st.').replace(' osobná stanica','').replace('Liptovský','Lipt.').replace(' nad Váhom',' n. V.').replace(' nad Bodvou',' n. B.').replace('Spišská Nová Ves','Spišská N. Ves').replace(' nákladná stanica',' nákl. st.');
const tw=(()=>{const c=document.createElement('canvas').getContext('2d');return(t,f)=>{c.font=f;return c.measureText(t).width}})();
class Mriezka{constructor(){this.b=[]}volno(r){return!this.b.some(b=>r[0]<b[2]&&r[2]>b[0]&&r[1]<b[3]&&r[3]>b[1])}daj(r){this.b.push(r)}}
// koľaje stanice Ružomberok: skutočný plán z hry; ruta = postavená cesta, obs = obsadená koľaj
function stanica(w,h,o){
 const K=plan.K.filter(k=>k.P.some(q=>q&&Math.abs(q[0])<1000&&q[1]<=o.hi&&q[1]>=o.lo)),U=o.u||950,X=u=>w/2+(u-(o.u0||0))/U*w/2,Y=v=>12+(v-o.lo)/(o.hi-o.lo)*(h-24);
 const pt=k=>k.P.filter(Boolean),el=pt.length;let s='';
 const cesta=(k)=>{let d='',on=0;for(const q of k.P){if(!q||q[1]>o.hi+4||q[1]<o.lo-4){on=0;continue}d+=(on?'L':'M')+X(q[0]).toFixed(1)+' '+Y(q[1]).toFixed(1);on=1}return d};
 // susednosť cez spoločné konce
 const ends=K.map(k=>{const p=pt(k);return[p[0],p.at(-1)]}),bl=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])<1.2;
 const zac=K.map((k,i)=>[i,Math.max(...pt(k).map(q=>q[0])),k.m]).filter(q=>q[2]).sort((a,b)=>b[1]-a[1])[0][0];
 const best={};const Q=[[zac,[zac]]];const vid=new Set([zac]);while(Q.length){const[i,c]=Q.shift();best[i]=c;const p=ends[i],l=p[0][0]<p[1][0]?p[0]:p[1];K.forEach((k,j)=>{if(vid.has(j))return;const e=ends[j],r=e[0][0]>e[1][0]?e[0]:e[1];if(bl(l,r)){vid.add(j);Q.push([j,[...c,j]])}})}
 const mid=Object.keys(best).map(i=>{const p=pt(K[i]);const a=p.filter(q=>Math.abs(q[0]-(o.u0||0))<400);return[+i,a.length?a.reduce((x,q)=>x+q[1],0)/a.length:-99,Math.abs(p[0][0]-p.at(-1)[0])]}).filter(q=>q[1]>-90&&q[2]>150&&q[1]<o.hi-4).sort((a,b)=>b[1]-a[1]);
 const ciel=mid[o.kt||0]||mid[0],rt=new Set(ciel?best[ciel[0]]:[]);const obs=mid.filter(q=>!rt.has(q[0])&&q[2]>250&&!K[q[0]].m).at(-1);
 K.forEach((k,i)=>{const r=rt.has(i),b=obs&&obs[0]===i;s+=`<path d="${cesta(k)}" fill="none" stroke="${r?o.ruta:b?o.obs:k.m?o.hl:o.ved}" stroke-width="${r||b?(o.sw||3)+2.5:o.sw||3}" stroke-linecap="round" stroke-linejoin="round"/>`});
 const M=new Mriezka;for(const v of plan.V){const[u,q]=v.q;if(q>o.hi||q<o.lo||Math.abs(u-(o.u0||0))>U-10)continue;const x=X(u),y=Y(q),on=v.l.some(e=>[...rt].some(i=>K[i].e===e));s+=o.vyh?o.vyh(x,y,on):`<circle cx="${x}" cy="${y}" r="5.5" fill="${on?o.ruta:o.bod}" stroke="${o.pod}" stroke-width="2"/>`}
 const na=(i,f,t,b,c)=>{const p=pt(K[i]).filter(q=>Math.abs(q[0]-(o.u0||0))<U-60),q=p[Math.floor(p.length*f)];if(!q)return'';const x=X(q[0]),y=Y(q[1]),W=tw(t,'600 13px Barlow')+16;return`<rect x="${x-W/2}" y="${y-11}" width="${W}" height="22" rx="${o.rx??5}" fill="${b}"/><text x="${x}" y="${y+4.5}" text-anchor="middle" font-size="13" font-weight="600" fill="${c}">${t}</text>`};
 if(obs)s+=na(obs[0],.45,'Pn 47200',o.obs,o.obsT||'#fff');if(ciel)s+=na(ciel[0],.5,'Pn 46142 príde 18:44',o.ruta,o.rutaT||'#111');
 return`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg>`}
const TRASA=[['Liptovský Mikuláš','odišiel 17:53','ok'],['Liptovská Teplá','stojí, odchod 18:36','tu'],['Ružomberok','príchod 18:44 · vyložiť štrk','nak'],['Ľubochňa','19:41',''],['Turany','19:54',''] ];
const PLAN_ID=['Liptovský Mikuláš','Liptovská Teplá','Ružomberok','Kraľovany','Turany'].map(n=>st.findIndex(s=>s[0]===n));
const UDAL=[['18:29','Pn 46142 mešká 4 min, zdržal ho výpravca',''],['18:21','Bratislava-Vajnory: vozne niekto odtiahol','2×'],['18:21','Bernolákovo: vozne niekto odtiahol','2×']];
const TR=(x,y,a,r,f,s,sw=1.5)=>`<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(-a*180/Math.PI).toFixed(0)})" d="M0 ${-r}L${r*.68} ${r*.8}L${-r*.68} ${r*.8}Z" fill="${f}" stroke="${s}" stroke-width="${sw}" stroke-linejoin="round"/>`;
function geo(x0,y0,s){return(lon,lat)=>[x0+(lon-16.83)*s,y0+(49.62-lat)*1.515*s]}
const cd=(P,xy)=>P.map((p,i)=>(i?'L':'M')+xy(p[0],p[1]).map(q=>q.toFixed(1)).join(' ')).join('');
// trasa plánu po skutočnej trati: body tratí medzi stanicami
const HR=H.find(h=>h.a==='kr'&&h.b==='rk'),HL=H.find(h=>h.a==='rk'&&h.b==='lm'),HK=H.find(h=>h.a==='vr'&&h.b==='kr');
const TPL=[...HL.P].reverse().concat([...HR.P].reverse().slice(1),[...HK.P].reverse().slice(1)),iT=TPL.findIndex(p=>meno(p[3])==='Turany'),TP=TPL.slice(0,iT+1);
const pocty={o:0,r:0,n:0};V.forEach(v=>pocty[DR(v)]++);const mesk=V.filter(v=>v.m).sort((a,b)=>b.m-a.m);
const UZL=['Bratislava hlavná stanica','Košice','Žilina osobná stanica','Zvolen osobná stanica','Poprad-Tatry','Nové Zámky','Trnava','Trenčín','Prešov','Humenné','Banská Bystrica','Nitra','Prievidza','Čadca','Lučenec','Michalovce','Komárno','Štúrovo','Liptovský Mikuláš','Ružomberok','Spišská Nová Ves','Kúty','Levice','Rožňava','Brezno','Trstená','Medzilaborce','Čierna nad Tisou','Plaveč','Fiľakovo'];
/** zemepisná mapa: vráti časti SVG; c = farby */
function mapa(xy,c,M){
 let s=`<path d="${cd(hr,xy)}Z" fill="${c.zem}" stroke="${c.hran}" stroke-width="${c.hw||1.5}"/>`;
 for(const k of[0,1])s+=`<path d="${tr.filter(t=>(t.m>1)==!!k).map(t=>cd(t.p,xy)).join('')}" fill="none" stroke="${k?c.t2:c.t1}" stroke-width="${k?c.w2:c.w1}" stroke-linejoin="round"/>`;
 s+=`<path d="${cd(TP,xy)}" fill="none" stroke="${c.pl}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`;
 const P=V.map(v=>({v,p:xy(v.x,v.y)}));for(const{v,p}of P){const r=v.m||v===SEL?9:6;M.daj([p[0]-r,p[1]-r,p[0]+r,p[1]+r])}
 // uzly: krúžok a názov na voľné miesto okolo
 for(const n of UZL){const q=st.find(s=>s[0]===n);if(!q)continue;const[x,y]=xy(q[1],q[2]),f='600 15px Barlow',t=krat(n),W=tw(t,f);s+=`<circle cx="${x}" cy="${y}" r="4.5" fill="${c.bod}" stroke="${c.bodS}" stroke-width="2"/>`;
  const mo=[];for(const r of[13,20,28,38,50])for(const[a,b]of[[1,0],[-1,0],[0,-1],[0,1],[.8,-1],[.8,1],[-.8,-1],[-.8,1]])mo.push([x+(a>0?r*.8:a<0?-W-r*.8:-W/2),y+b*r]);
  const m=mo.find(([a,b])=>M.volno([a-2,b-9,a+W+2,b+9]));if(!m)continue;M.daj([m[0]-2,m[1]-9,m[0]+W+2,m[1]+9]);s+=`<text x="${m[0]}" y="${m[1]+5}" font-size="15" font-weight="600" fill="${c.txt}" stroke="${c.hal}" stroke-width="4" paint-order="stroke">${t}</text>`}
 return{s,P}}
