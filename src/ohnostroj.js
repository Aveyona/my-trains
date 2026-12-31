// Silvestrovské ohňostroje: raz v roku, 31. 12. od 20:00 ojedinelé rakety a od polnoci (slovenský čas) 10 minút nad celou krajinou.
// Najväčší je nad papierňou Mondi SCP v Ružomberku a má vlastný príbeh: strom, papier, žeriav z papiera, vlak a číslo nového roka.
// Všetko sa počíta z času a z pevného základu, preto každý hráč vidí v tej istej chvíli to isté a server o ničom nemusí vedieť.
// Polohu iskier ráta grafická karta (jedno kreslenie bodov), procesor len vyberá, ktoré rakety sú práve v dohľade.
import * as THREE from 'three';

/** komín 204 m (src/modely/stavby/mondi.js); sem sa nedá načítať, zmenilo by sa poradie zostavenia stavieb */ const komin204 = { p: [193326168, 490792557], nm: 484 };
const OD = -14400, PO = 610, TMA = 600; // sekundy od polnoci: prvé rakety o 20:00, úplný koniec; tma na mape je pre každého od 23:50 do 0:10 (majiteľ 31. 12. 2026)
const TX = 5; // koľko štvoríc čísel má jedna raketa v textúre
/** druhy výbuchov: guľa, plná guľa, prstenec, palma, srdce, hviezda; obrázky; číslice odpočtu 1 až 10 od riadku CIS */
const R = { gula: 0, plna: 1, prsten: 2, palma: 3, srdce: 4, hviezda: 5, vlak: 6, strom: 7, papier: 8, zeriav: 9, zeriav2: 10, rok: 11 }, CIS = 12, RIADKOV = 22;
const F = [0xff3020, 0xffa51f, 0x3dff5a, 0x35a0ff, 0xc04dff, 0xff4fa8, 0xffffff, 0xffd257, 0x2fffe0], ZLATA = 0xffb03a, BIELA = 0xfff4e0;
/** stupne: rakiet naraz, iskier v rakete, chvost iskry (bodov), obcí v okolí */
const STUPNE = { low: [14, 90, 2, 6], mid: [22, 120, 3, 8], full: [56, 210, 6, 15], ultra: [72, 260, 7, 18] };
const OBCE = { dosah: [30000, 18000, 9000, 6000, 5000], perioda: [0.8, 1.6, 4, 9, 13], trva: [590, 540, 420, 300, 240], sirka: [2600, 800, 320, 200, 160], vopred: [0.55, 0.3, 0.1, 0.05, 0.03] };

const hash = (a, b, c = 0) => { let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(c | 0, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); h = Math.imul(h ^ (h >>> 16), 2246822519); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };
/** čas t (ms) → { t: sekundy od najbližšej silvestrovskej polnoci, rok: nový rok }; na prelome roka platí na Slovensku vždy UTC+1 */
export function silvester(ms) { const rok = new Date(ms + 3600e3 + 6 * 3600e3).getUTCFullYear(); return { t: (ms - Date.UTC(rok, 0, 1) + 3600e3) / 1000, rok }; }
export const horia = (t) => t >= OD && t <= PO;

/** body obrázka: kresli(g) na plátno 400 × 200, výsledok n bodov [x, y, farba 0/1] v jednotkách výšky obrázka, stred v nule */
function body(n, kresli, zaklad) {
  const c = document.createElement('canvas'); c.width = 400; c.height = 200; const g = c.getContext('2d', { willReadFrequently: true }); g.lineWidth = 7; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = g.fillStyle = '#f00'; kresli(g);
  const d = g.getImageData(0, 0, 400, 200).data, P = []; for (let y = 0; y < 200; y += 2) for (let x = 0; x < 400; x += 2) { const i = (y * 400 + x) * 4; if (d[i + 3] > 120) P.push([(x - 200) / 100, (100 - y) / 100, d[i + 2] > 120 ? 1 : 0]); }
  const o = []; if (!P.length) P.push([0, 0, 0]); for (let i = 0; i < n; i++) o.push(P[Math.min(P.length - 1, Math.floor((i + hash(i, zaklad)) / n * P.length))]);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(hash(i, zaklad, 7) * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o;
}
const ciara = (g, ...b) => { g.beginPath(); b.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }, kruh = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); };
const napis = (t, v = 150) => (g) => { g.font = `900 ${v}px Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 6; g.strokeText(t, 200, 106); }, druha = (g) => { g.strokeStyle = g.fillStyle = '#00f'; };
const KRESBY = {
  srdce: (g) => { g.beginPath(); g.moveTo(200, 175); g.bezierCurveTo(60, 95, 110, 5, 200, 60); g.bezierCurveTo(290, 5, 340, 95, 200, 175); g.stroke(); },
  hviezda: (g) => { g.beginPath(); for (let i = 0; i <= 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 38 : 92; g.lineTo(200 + Math.cos(a) * r, 100 + Math.sin(a) * r); } g.stroke(); },
  vlak: (g) => { // parný rušeň s dvomi vozňami
    ciara(g, [372, 138], [372, 92], [300, 92], [300, 58], [256, 58], [256, 138], [372, 138]); ciara(g, [348, 92], [344, 58], [364, 58], [360, 92]); ciara(g, [270, 72], [288, 72], [288, 90], [270, 90], [270, 72]); ciara(g, [372, 138], [388, 156]); kruh(g, 320, 92, 6);
    for (const x of [28, 142]) ciara(g, [x, 138], [x, 72], [x + 96, 72], [x + 96, 138], [x, 138]); ciara(g, [124, 134], [142, 134]); ciara(g, [238, 134], [256, 134]); druha(g);
    for (const x of [274, 306, 338, 48, 104, 162, 218]) kruh(g, x, 152, 13); for (const x of [40, 72, 154, 186]) ciara(g, [x, 86], [x + 20, 86], [x + 20, 106], [x, 106], [x, 86]); ciara(g, [10, 172], [392, 172]);
    for (const [x, y, r] of [[340, 36, 10], [312, 22, 13], [276, 18, 11]]) kruh(g, x, y, r); },
  strom: (g) => { for (const [y, s] of [[12, 44], [52, 62], [98, 80]]) { ciara(g, [200, y], [200 - s, y + 58], [200 + s, y + 58], [200, y]); ciara(g, [200 - s * 0.45, y + 44], [200 + s * 0.45, y + 44]); } druha(g); ciara(g, [190, 160], [190, 192], [210, 192], [210, 160]); },
  papier: (g) => { ciara(g, [138, 14], [232, 14], [268, 50], [268, 188], [138, 188], [138, 14]); ciara(g, [232, 14], [232, 50], [268, 50]); druha(g); for (const y of [74, 98, 122, 146, 168]) ciara(g, [158, y], [y > 160 ? 210 : 248, y]); },
  zeriav: (g) => { ciara(g, [40, 60], [128, 118], [200, 150], [262, 118], [330, 44], [366, 62], [330, 44]); ciara(g, [40, 60], [110, 134], [200, 150]); ciara(g, [262, 118], [200, 150]); druha(g); ciara(g, [150, 126], [168, 8], [232, 130], [150, 126]); ciara(g, [168, 8], [200, 150]); ciara(g, [190, 60], [262, 14], [232, 130]); },
  zeriav2: (g) => { ciara(g, [40, 60], [128, 118], [200, 150], [262, 118], [330, 44], [366, 62], [330, 44]); ciara(g, [40, 60], [110, 134], [200, 150]); ciara(g, [262, 118], [200, 150]); druha(g); ciara(g, [150, 126], [118, 196], [232, 130], [150, 126]); ciara(g, [118, 196], [200, 150]); ciara(g, [190, 142], [276, 194], [232, 130]); },
};

/** nápis hore nesmie zakryť povolenú rýchlosť, mapu ani tlačidlá: posunie sa pod to, čo by prekryl (hlavne telefón na výšku) */
export function podHornouListou(box, app) {
  box.style.top = ''; const b = box.getBoundingClientRect(), a = app.getBoundingClientRect().top; let y = b.top, z = 1; const R = [...app.querySelectorAll('.mt-next,.mt-map,.mt-dot .hlt button,.mt-hlr,.mt-toast.on,.mt-cp')].filter((e) => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden').map((e) => e.getBoundingClientRect());
  while (z) { z = 0; for (const r of R) if (r.left < b.right + 6 && r.right > b.left - 6 && r.top < y + b.height && r.bottom > y - 6) { y = r.bottom + 8; z = 1; } } if (y > b.top && y - a < app.clientHeight * 0.6) box.style.top = Math.round(y - a) + 'px';
}

/** program ohňostroja nad Mondi: udalosti { t, typ, … }, x a z sú metre od komína 204 m (x východ, z juh), h výška nad zemou */
function program(rok) {
  const E = []; let n = 0; const U = (t, o) => E.push({ t, x: 0, z: 0, h: 260, R: 90, zivot: 3.6, hore: 1.9, typ: 0, tvar: R.gula, c1: ZLATA, c2: BIELA, g: 1, bl: 0, k: 'm' + n++, vaha: 9, ...o });
  const obraz = (t, tvar, tvar2, zivot, premena, o) => U(t, { typ: 1, tvar, tvar2, zivot, premena, hore: 0, R: 130, h: 420, ...o });
  const gejzir = (t, zivot, x, z, vys, o) => U(t, { typ: 2, x, z, h: 2, R: vys, zivot, hore: 0, ...o });
  const rad = (t, zivot, vys, c1, c2) => { for (let i = 0; i < 7; i++) gejzir(t + Math.abs(i - 3) * 0.25, zivot, (i - 3) * 75, 95, vys * (1 - Math.abs(i - 3) * 0.09), { c1, c2 }); };
  const vejar = (t, c, o) => { for (let i = 0; i < 5; i++) U(t + i * 0.22, { x: (i - 2) * 110, z: 40, h: 250 + (2 - Math.abs(i - 2)) * 55, R: 105, c1: c[i % c.length], c2: c[(i + 1) % c.length], ...o }); };
  const spirala = (t, c1, c2) => U(t, { typ: 3, h: 0, R: 206, zivot: 13, hore: 0, c1, c2 });
  const vodopad = (t, zivot) => U(t, { typ: 4, h: 205, R: 195, zivot, hore: 0, c1: 0xffa030, c2: 0xffe0a0 });
  for (let i = 10; i > 0; i--) obraz(-i, CIS + i - 1, CIS + i - 1, 1.02, 99, { R: 95, h: 340, c1: i < 4 ? 0xff4020 : ZLATA, c2: BIELA, g: 0 }); // odpočet na oblohe
  // 1. polnoc: číslo nového roka, vejár a rad gejzírov
  obraz(0.1, R.rok, R.rok, 15, 99, { R: 150, h: 470, c1: ZLATA, c2: BIELA }); rad(0, 14, 85, ZLATA, BIELA); vejar(1.2, [F[0], F[6], F[3]]); vejar(5, [ZLATA], { tvar: R.palma, g: 1.6, zivot: 4.6 }); vejar(10, [F[2], F[6], F[5]], { bl: 1 });
  // 2. komín: dvojitá špirála a zlatý vodopád z výšky 204 m
  spirala(17, 0xff4a2a, 0xffd257); vodopad(24, 34); for (let i = 0; i < 8; i++) U(26 + i * 3.6, { tvar: R.prsten, h: 270 + (i % 3) * 50, x: (i % 2 ? 1 : -1) * 130, R: 100, c1: F[(i * 2 + 3) % 9], c2: BIELA }); spirala(46, 0x35a0ff, 0xffffff); vejar(56, [F[4], F[8]]);
  // 3. príbeh papiera: strom → hárok → žeriav, ktorý zamáva krídlami a odletí
  obraz(66, R.strom, R.strom, 9.2, 99, { c1: 0x35e050, c2: 0xb06a30 }); for (let i = 0; i < 4; i++) gejzir(66 + i, 10, -150 + i * 100, 90, 60, { c1: 0x40ff60, c2: 0xd0ffb0 });
  obraz(75, R.strom, R.papier, 12, 0.3, { c1: 0xf4f8ff, c2: 0x5aa8ff }); obraz(86.6, R.papier, R.zeriav, 24, 0.3, { c1: 0xfff2dc, c2: 0xff6a4a, krid: 1, vx: 17, vy: 7 }); vejar(94, [0xe8f2ff, 0x5aa8ff], { h: 200, R: 55 });
  // 4. vlak prejde nad areálom, z komína mu stúpajú biele oblaky iskier
  for (const [t, s, c] of [[118, 1, 0xff5030], [338, -1, 0x35a0ff]]) { obraz(t, R.vlak, R.vlak, 26, 99, { x: -s * 330, R: 125, h: 380, c1: c, c2: 0xffd257, vx: 26, hned: 1 }); rad(t + 2, 20, 45, c, ZLATA); for (let i = 0; i < 8; i++) U(t + 3 + i * 2.7, { x: (i % 2 ? -1 : 1) * 190, h: 230 + 30 * (i % 3), R: 60, tvar: R.plna, c1: BIELA, c2: c, bl: 1 }); }
  // 5. srdcia, hviezdy a vŕby
  for (let i = 0; i < 6; i++) U(150 + i * 4.5, { typ: 1, tvar: i % 2 ? R.hviezda : R.srdce, tvar2: i % 2 ? R.hviezda : R.srdce, premena: 99, zivot: 4.2, hore: 0, R: 70, h: 330 + (i % 3) * 45, x: (i % 3 - 1) * 190, c1: i % 2 ? 0xffd257 : 0xff3a5a, c2: BIELA });
  for (let i = 0; i < 9; i++) U(180 + i * 5, { h: 380, x: (hash(i, 5) - 0.5) * 380, R: 130, zivot: 7, g: 2.6, tvar: R.plna, c1: ZLATA, c2: 0xff8a20, bl: i % 2 });
  spirala(232, 0x3dff5a, 0xffffff); vodopad(240, 40); rad(262, 14, 95, F[4], F[8]); vejar(266, F.slice(0, 5)); vejar(272, F.slice(4));
  // 6. kŕdeľ papierových žeriavov
  for (let i = 0; i < 5; i++) obraz(300 + i * 1.3, R.papier, R.zeriav, 25, 1.4, { R: 52, h: 330 + (i % 3) * 75, x: -300 + i * 105, c1: [BIELA, 0xffb0c8, 0xa8d8ff, 0xffe08a, 0xb8ffc8][i], c2: BIELA, krid: 1, vx: 13, vy: 4 });
  for (let i = 0; i < 12; i++) U(334 + i * 7, { tvar: [R.prsten, R.palma, R.gula][i % 3], h: 300 + (i % 4) * 35, x: (hash(i, 9) - 0.5) * 460, R: 105, c1: F[i % 9], c2: F[(i + 4) % 9], bl: i % 4 === 0 ? 1 : 0, zivot: 4.4 });
  // 7. stupňovanie a záver
  for (let i = 0; i < 9; i++) { vejar(356 + i * 11, [F[i % 9], F[(i + 3) % 9], BIELA], { tvar: i % 3 }); } spirala(376, 0xffd257, 0xff4fa8); vodopad(396, 60); rad(436, 24, 100, ZLATA, 0xff5030);
  obraz(480, R.strom, R.papier, 10, 4, { c1: 0x35e050, c2: BIELA }); obraz(489.6, R.papier, R.rok, 40, 0.3, { R: 160, h: 480, c1: BIELA, c2: BIELA });
  spirala(531, 0xffffff, 0xffb03a); vodopad(538, 50); rad(532, 56, 105, ZLATA, BIELA); for (let i = 0; i < 34; i++) U(532 + i * 1.55, { x: (hash(i, 21) - 0.5) * 560, z: (hash(i, 22) - 0.5) * 160, h: 260 + hash(i, 23) * 170, R: 85 + hash(i, 24) * 45, tvar: [0, 1, 3, 2][i % 4], c1: F[i * 5 % 9], c2: BIELA, bl: i % 2 });
  for (let i = 0; i < 7; i++) U(587 + i * 0.12, { x: (i - 3) * 105, h: 430 - Math.abs(i - 3) * 30, R: 150, zivot: 9, g: 2.8, tvar: R.plna, c1: 0xffc050, c2: 0xff9a30, bl: 1 }); // zlatá koruna na rozlúčku
  for (let i = 0; i < 500; i++) { const t = 15 + i * 1.35 + hash(rok, i, 1); if (t > 531 || (t > 64 && t < 112 && i % 3)) continue; U(t, { x: (hash(rok, i, 2) - 0.5) * 620, z: (hash(rok, i, 3) - 0.5) * 220, h: 190 + hash(rok, i, 4) * 150, R: 70 + hash(rok, i, 5) * 60, tvar: Math.floor(hash(rok, i, 6) * 4), c1: F[Math.floor(hash(rok, i, 7) * 9)], c2: F[Math.floor(hash(rok, i, 8) * 9)], bl: hash(rok, i, 9) > 0.7 ? 1 : 0, vaha: 4 }); }
  return E.sort((a, b) => a.t - a.hore - b.t + b.hore);
}

const VS = `uniform highp sampler2D uTv,uSl; uniform float uT,uH,uVid; uniform int uN,uE; varying vec3 vF; varying float vM;
vec3 farba(float c){ return pow(vec3(floor(c/65536.0),mod(floor(c/256.0),256.0),mod(c,256.0))/255.0,vec3(2.2)); }
void main(){
  int s=gl_VertexID/uN,j=gl_VertexID-s*uN,e=j-(j/uE)*uE; float q=position.x,q2=fract(q*37.13),q3=fract(q*91.7),fj=float(j)/float(uN);
  vec4 A=texelFetch(uSl,ivec2(0,s),0),B=texelFetch(uSl,ivec2(1,s),0),C=texelFetch(uSl,ivec2(2,s),0),D=texelFetch(uSl,ivec2(3,s),0),G=texelFetch(uSl,ivec2(4,s),0);
  float t=uT-A.w,typ=B.x,R=B.y,L=B.z,hore=B.w,jas=0.0,vel=R*0.013+0.6; vec3 p=A.xyz,f1=farba(C.x),f2=farba(C.y),f=f1; vM=0.0;
  if(typ<0.5){
    if(t<0.0){ if(j<40&&t>-hore){ float l=float(j)/40.0,w=1.0+(t-l*0.55)/hore; if(w>0.0){ p.y-=G.w*(1.0-w)*(1.0-w); p.xz+=(vec2(q,q2)-0.5)*l*5.0; f=vec3(1.0,0.62,0.26); jas=(1.0-l)*1.6; vel=1.0; } } }
    else if(j==0){ jas=0.12*exp(-t*6.0); vel=R*1.0; vM=1.0; }
    else { vec4 V=texelFetch(uTv,ivec2(j,int(D.x)),0); float tt=t-float(e)*0.055*(0.6+L*0.14); if(tt>0.0&&tt<L){ float z=tt/L; p+=V.xyz*R*(1.0-exp(-2.3*tt))*(0.97+0.06*q3); p.y-=C.z*(tt-(1.0-exp(-1.3*tt))/1.3)*7.0;
      f=mix(f1,f2,V.w); f=mix(vec3(1.0,0.93,0.80)*2.0,f,smoothstep(0.0,0.45,tt)); jas=pow(1.0-z,1.25)*(1.0-0.80*float(e)/float(uE))*2.3; if(D.w>0.5) jas*=mix(1.0,step(0.55,fract(q*13.0+uT*(7.0+5.0*q2)))*2.2,smoothstep(0.35,0.65,z)); } }
  } else if(typ<1.5){
    if(t>0.0&&t<L){ vec4 a=texelFetch(uTv,ivec2(j,int(D.x)),0),b=texelFetch(uTv,ivec2(j,int(D.y)),0); if(G.w>0.5) b=mix(b,texelFetch(uTv,ivec2(j,int(D.y)+1),0),0.5+0.5*sin(max(0.0,t-D.z-1.5)*3.4-1.57));
      float m=smoothstep(D.z,D.z+2.2,t-q*0.9),v=m*(1.0-m)*4.0,nab=D.w>0.5?1.0:1.0-exp(-t*(L<2.0?16.0:4.5)); vec3 o=mix(a.xyz,b.xyz,m)*nab; o+=vec3(sin(q*50.0+t*2.0),cos(q2*50.0+t*2.4),sin(q3*50.0))*0.22*v; float konc=L<2.0?0.0:max(0.0,t-L+1.8); 
      float dr=max(0.0,t-(D.z<90.0?D.z+3.2:0.0)); o.y-=konc*konc*0.16*q2; p+=(vec3(cos(C.w),0.0,sin(C.w))*o.x+vec3(0.0,1.0,0.0)*o.y+vec3(-sin(C.w),0.0,cos(C.w))*(o.z+(q3-0.5)*0.03))*R; p+=vec3(cos(C.w),0.0,sin(C.w))*G.x*dr+vec3(0.0,G.y*dr,0.0);
      f=mix(f1,f2,mix(a.w,b.w,m)); jas=(0.75+0.45*sin(uT*(9.0+7.0*q)+q2*40.0))*(1.0-smoothstep(L-(L<2.0?0.2:1.8),L,t+q*0.2))*1.9; if(D.w>0.5) jas*=smoothstep(0.0,1.6,t-fj*0.8); vel=R*0.012+0.5; }
  } else if(typ<2.5){
    float pr=1.5+q2,ph=fract(t/pr+q),zr=t-ph*pr; if(zr>0.0&&zr<L){ float u=q3*6.283,sk=0.20*sqrt(fract(q*7.7)); p+=vec3(cos(u)*sk*ph,1.0-pow(1.0-1.65*ph,2.0),sin(u)*sk*ph)*R*(0.8+0.25*q2); f=mix(f2,f1,min(1.0,ph*1.8)); jas=(1.0-ph)*1.3; vel=0.9; }
  } else if(typ<3.5){
    float cel=t/(L*0.55),vek=(cel-fj)*L*0.55; if(vek>0.0&&t<L){ float u=fj*26.0+t*0.9+(e/2*2==e?0.0:3.1416),r=9.0+(3.5+6.0*q2)*min(vek,4.0); p+=vec3(cos(u)*r,fj*R-vek*vek*1.3,sin(u)*r); f=e/2*2==e?f1:f2; jas=exp(-vek*0.55)*2.4*(0.6+0.4*sin(uT*20.0+q*60.0)); vel=1.5; }
  } else {
    float pr=3.0+q2,ph=fract(t/pr+q),zr=t-ph*pr; if(zr>0.0&&zr<L){ float u=q3*6.283,r=4.0+(6.0+14.0*fract(q*7.7))*sqrt(ph); p+=vec3(cos(u)*r,6.0*ph-R*ph*ph,sin(u)*r); f=mix(f2,f1,ph); jas=pow(1.0-ph,0.7)*1.5*(0.65+0.35*sin(uT*17.0+q*90.0)); vel=1.2; }
  }
  if(jas<0.004||p.y<-9000.0){ gl_Position=vec4(2.0,2.0,2.0,1.0); gl_PointSize=1.0; vF=vec3(0.0); return; }
  vec4 P=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*P; float px=vel*uH*projectionMatrix[1][1]/max(1.0,-P.z)*2.2,mi=vM>0.5?1.0:2.7*max(1.0,uH/500.0);
  gl_PointSize=min(max(px,mi),vM>0.5?500.0:46.0); vF=f*jas*3.2*clamp(px/mi,0.30,1.0)*max(0.35,exp(P.z/uVid));
}`;
const FS = `varying vec3 vF; varying float vM; void main(){ float d=length(gl_PointCoord-0.5)*2.0; if(d>1.0) discard; float k=1.0-d; gl_FragColor=vec4(vF*(vM>0.5?k*k*0.8:k*k*k*1.4+smoothstep(0.62,0.30,d)*0.9),1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;

export class Ohnostroj {
  /** h = { net, land, sky, cam, center, snd, app, cas() → ms podľa servera, obce: adresa zoznamu obcí, stupen(), vyska() plátna, dnu(), tunel(), jazda(), toast() } */
  constructor(scene, h) { this.scene = scene; this.h = h; this.on = 1; this.skok = 0; this.A = new Map(); this.t = -1e9; this.tK = 0; this.tM = 0; this.sv = null; this.oh = null; }
  /** skúška z konzoly: MYTN.ohen.skus(-15) posunie len u tohto hráča ohňostroj na zadanú sekundu od polnoci */
  skus(s = -12) { const n = this.h.cas(), { t } = silvester(n); this.skok = 0; this.pol = null; const rok = new Date(n + 3600e3).getUTCFullYear(); this.skok = Date.UTC(rok + (t > 0 && t < PO ? 0 : 1), 0, 1) - 3600e3 + s * 1000 - n; this.zrus(); }
  /** hodina na oblohe 10 minút pred polnocou a po nej, inak null; platí pre každého, aj keď má deň alebo ohňostroje vypnuté */
  hodina() { return this.t >= -TMA && this.t <= TMA ? 0 : null; }
  zapni(v) { this.on = +v; if (!this.on) this.zrus(); }
  zrus() { this.A.clear(); this.stavZhasni(); if (this.o) { this.scene.remove(this.o); this.o.geometry.dispose(); this.o.material.dispose(); this.tv.dispose(); this.sl.dispose(); this.o = null; } if (this.box) { this.box.remove(); this.box = null; } }
  stavZhasni() { const q = this.sv, H = this.h.sky.hemi; if (q && H.intensity === q.po) { H.intensity = q.pred; H.color.copy(q.f); } this.sv = null; }

  postav(rok, st) {
    const [slotov, iskier, E] = STUPNE[st], N = iskier * E, T = new Float32Array(N * RIADKOV * 4), daj = (r, j, x, y, z, w) => T.set([x, y, z, w], (r * N + j) * 4); this.st = st; this.rok = rok; this.N = N; this.max = slotov;
    for (let i = 0; i < iskier; i++) { // smery iskier; celý chvost jednej iskry má rovnaký smer
      const y = 1 - 2 * (i + 0.5) / iskier, r = Math.sqrt(1 - y * y), u = i * 2.39996, a = hash(i, 3), b = hash(i, 4), v = Math.cbrt(0.15 + 0.85 * a), ram = i % 11, pu = ram / 11 * 6.283, w = i / iskier * 6.283, vn = i % 5 === 0;
      const d = [[Math.cos(u) * r, y, Math.sin(u) * r, i % 2], [Math.cos(u) * r * v, y * v, Math.sin(u) * r * v, a > 0.5 ? 1 : 0], vn ? [Math.cos(u) * r * 0.35, y * 0.35, Math.sin(u) * r * 0.35, 1] : [Math.cos(w), Math.sin(w) * 0.42, Math.sin(w) * 0.9, 0], [Math.cos(pu) * (0.55 + 0.45 * a) + (b - 0.5) * 0.1, 0.18 + 0.72 * a * (ram % 2 ? 1 : 0.7), Math.sin(pu) * (0.55 + 0.45 * a) + (hash(i, 6) - 0.5) * 0.1, a > 0.8 ? 1 : 0]];
      for (let e = 0; e < E; e++) d.forEach((q, k) => daj(k, i * E + e, ...q));
    }
    const K = { ...Object.fromEntries(Object.entries(KRESBY).map(([k, f]) => [R[k], f])), [R.rok]: napis(String(rok), 152) }; for (let i = 1; i <= 10; i++) K[CIS + i - 1] = napis(String(i), 180); for (const [r, f] of Object.entries(K)) body(N, f, +r).forEach(([x, y, c], j) => daj(+r, j, x, y, 0, c));
    const tex = (d, w, v) => { const q = new THREE.DataTexture(d, w, v, THREE.RGBAFormat, THREE.FloatType); q.needsUpdate = true; return q; }; this.tv = tex(T, N, RIADKOV); this.S = new Float32Array(slotov * TX * 4); this.sl = tex(this.S, TX, slotov);
    const g = new THREE.BufferGeometry(), q = new Float32Array(slotov * N); for (let i = 0; i < q.length; i++) q[i] = hash(i, 17, 5); g.setAttribute('position', new THREE.BufferAttribute(q, 1)); g.setDrawRange(0, 0); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e9);
    this.o = new THREE.Points(g, new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, uniforms: { uTv: { value: this.tv }, uSl: { value: this.sl }, uT: { value: 0 }, uH: { value: 400 }, uVid: { value: 40000 }, uN: { value: N }, uE: { value: E } } }));
    this.o.frustumCulled = false; this.o.renderOrder = 5; this.o.name = 'ohnostroj'; this.scene.add(this.o); this.P = program(rok); this.A.clear(); this.volne = Array.from({ length: slotov }, (_, i) => slotov - 1 - i); this.tM = 0; this.pol = null;
  }
  /** obce v okolí, najprv tie, ktoré budú na oblohe najväčšie; výšku zeme dajú dlaždice terénu, v diaľke najbližšia stanica */
  okolie() {
    const { net, center } = this.h; this.tM = 3; if (!this.obce) { if (this.h.obce && !this.sta) { this.sta = 1; fetch(this.h.obce).then((r) => r.json()).then((o) => { this.obce = o; this.tM = 0; }).catch(() => { this.sta = 0; this.tM = 60; }); } this.B = []; } else {
      const o = []; this.obce.forEach(([n, la, lo, r], i) => { const x = net.X(lo * 1000), z = net.Z(la * 1000), d = Math.hypot(x - center.x, z - center.z); if (d < OBCE.dosah[r]) o.push({ i, r, x, z, d, v: [6, 3, 1.4, 0.9, 0.7][r] / (600 + d) }); }); o.sort((a, b) => b.v - a.v); this.B = o.slice(0, STUPNE[this.st][3]); for (const b of this.B) b.y = this.zem(b.x, b.z); }
    const [lo, la] = komin204.p; this.M = { x: net.X(lo), z: net.Z(la) }; this.M.y = komin204.nm - net.raw.h0; this.M.d = Math.hypot(this.M.x - center.x, this.M.z - center.z);
  }
  zem(x, z) { try { const y = this.h.land.demGrid(x, z, 10, 2)[0]; if (Number.isFinite(y) && y > -900) return y; } catch { /* terén ešte nie je */ } return this.h.center.y; }

  /** raketa e nad miestom m; keď nie je voľné miesto, ustúpi tá, ktorú je najmenej vidno */
  pridaj(k, e, m, t) {
    const { cam } = this.h, uh = Math.atan2(cam.position.x - m.x, m.z - cam.position.z) + Math.PI, ob = e.typ === 1, x = m.x + (ob ? Math.cos(uh) * e.x : e.x), z = m.z + (ob ? Math.sin(uh) * e.x : e.z), d = Math.hypot(x - cam.position.x, z - cam.position.z), v = (e.vaha || 1) * e.R / (300 + d); let s = this.volne.pop();
    if (s === undefined) { let n = null; for (const a of this.A.values()) if (!n || a.v < n.v) n = a; if (!n || n.v >= v) return; this.A.delete(n.k); s = n.s; }
    const y = m.y + e.h, a = { k, s, e, v, x, y, z, t0: e.t, kon: e.t + e.zivot, buch: t < e.t ? 0 : 1 }; if (e.typ === 0 && t < e.t - e.hore + 0.3) this.pisk(a, d); this.A.set(k, a);
    // obrázky sú otočené k hráčovi a posúvajú sa zľava doprava, aby ich každý videl spredu a nie zrkadlovo
    this.S.set([x - this.o.position.x, y - this.o.position.y, z - this.o.position.z, e.t, e.typ, e.R, e.zivot, e.hore, e.c1, e.c2, e.g, uh, e.tvar, e.tvar2 ?? e.tvar, e.premena ?? 0, e.typ === 1 ? e.hned || 0 : e.bl || 0, e.vx || 0, e.vy || 0, 0, e.typ === 0 ? e.h : e.krid || 0], s * TX * 4); this.sl.needsUpdate = true;
  }
  /** k-ta raketa obce: všetko je dané číslom obce, poradím a rokom */
  obec(b, k, P, vopred) {
    const h = (c) => hash(b.i * 31 + (vopred ? 7 : 0), k, this.rok * 16 + c), r = b.r, t = k * P + h(1) * P * 0.9, mest = r < 2; if (vopred ? h(9) > OBCE.vopred[r] || t > -15 : t < 0 || t > OBCE.trva[r] * (0.8 + 0.2 * hash(b.i, 1))) return null;
    const st = Math.floor(h(2) * (mest ? 6 : 2)), u = hash(b.i, st, 3) * 6.283, w = OBCE.sirka[r] * Math.sqrt(hash(b.i, st, 4)), vel = 34 + h(3) * 30 + (r === 0 ? 34 : r === 1 ? 20 : 0), tv = Math.floor(h(4) * 5), vrba = tv === 4;
    return { t, x: Math.cos(u) * w + (h(10) - 0.5) * 60, z: Math.sin(u) * w + (h(11) - 0.5) * 60, h: 95 + vel * 1.1 + h(5) * 70, R: vel, zivot: vrba ? 5 : 2.6 + h(6) * 1.2, hore: 1.5 + h(12) * 0.5, typ: 0, tvar: vrba ? 1 : tv, c1: vrba ? ZLATA : F[Math.floor(h(7) * 9)], c2: F[Math.floor(h(8) * 9)], g: vrba ? 2.2 : 0.9, bl: h(13) > 0.72 ? 1 : 0, vaha: mest ? 1.6 : 1 };
  }

  krok(dt) {
    const { h } = this, { t, rok } = silvester(h.cas() + this.skok); this.t = t; if (!this.on || !horia(t) || !h.net.raw) { if (this.o) this.zrus(); return; } this.oznam(t, rok);
    const st = STUPNE[h.stupen()] ? h.stupen() : 'full'; if (!this.o || this.st !== st || this.rok !== rok) { this.zrus(); this.postav(rok, st); }
    const o = this.o, c = h.cam.position, U = o.material.uniforms; if ((this.tM -= dt) <= 0) this.okolie();
    if (!this.pol || Math.hypot(c.x - this.pol.x, c.z - this.pol.z) > 4000) { // čísla pre grafickú kartu ostávajú malé, inak by sa iskry ďaleko od začiatku mapy triasli
      const n = this.pol = new THREE.Vector3(Math.round(c.x), Math.round(c.y), Math.round(c.z)), d = o.position.clone().sub(n); for (const a of this.A.values()) { const i = a.s * TX * 4; this.S[i] += d.x; this.S[i + 1] += d.y; this.S[i + 2] += d.z; } o.position.copy(n); this.sl.needsUpdate = true; }
    if ((this.tK -= dt) <= 0) {
      this.tK = 0.1; for (const a of [...this.A.values()]) if (t > a.kon + 0.3 || t < a.t0 - a.e.hore - 1) { this.A.delete(a.k); this.volne.push(a.s); }
      const nove = (k, e, m) => { if (e && t >= e.t - e.hore && t < e.t + e.zivot - 0.3 && !this.A.has(k)) this.pridaj(k, e, m, t); };
      if (this.M && this.M.d < 32000) for (const e of this.P) { if (e.t - e.hore > t) break; if (e.t + e.zivot > t) nove(e.k, e, this.M); }
      for (const b of this.B || []) { const vop = t < 0, P = vop ? 60 : OBCE.perioda[b.r]; for (let k = Math.floor((t - 6) / P); k * P < t + 2.2; k++) nove(b.i + '/' + k + (vop ? 'v' : ''), this.obec(b, k, P, vop), b); }
    }
    let n = 0; for (const a of this.A.values()) { n = Math.max(n, a.s + 1); if (!a.buch && t >= a.t0) { a.buch = 1; if (a.e.typ === 0) this.vybuch(a); } }
    for (const s of this.volne) if (s < n) this.S[s * TX * 4 + 3] = 1e6; if (this.volne.length !== this.vN) { this.vN = this.volne.length; this.sl.needsUpdate = true; }
    o.geometry.setDrawRange(0, n * this.N); o.visible = n > 0; U.uT.value = t; U.uH.value = h.vyska() / 2; U.uVid.value = Math.max(2500, h.sky.vis * 1.3 || 40000); this.svetlo(t);
  }
  /** záblesky na chvíľu prisvietia krajinu farbou rakety; bez ďalšieho svetla v scéne, len cez svetlo oblohy */
  svetlo(t) {
    const H = this.h.sky.hemi, c = this.h.cam.position; this.stavZhasni(); let r = 0, g = 0, b = 0; for (const a of this.A.values()) { const u = t - a.t0; if (u < 0 || t > a.kon) continue; const e = a.e, d = Math.hypot(a.x - c.x, a.z - c.z); if (d > 3500) continue; const s = (e.typ === 0 ? Math.exp(-u * 2.4) * 0.8 : 0.16) * (e.R / 90) * Math.min(1, (500 / (d + 60)) ** 1.4); r += s * (e.c1 >> 16) / 255; g += s * (e.c1 >> 8 & 255) / 255; b += s * (e.c1 & 255) / 255; }
    const m = Math.max(r, g, b); if (m < 0.01) return; const k = Math.min(1, 0.9 / m), si = m * k * 0.17, q = this.sv = { pred: H.intensity, f: H.color.clone(), po: 0 }, p = si / (si + H.intensity * Math.max(0.05, H.color.r, H.color.g, H.color.b)); (this._c || (this._c = new THREE.Color())).setRGB(r / m, g / m, b / m); H.color.lerp(this._c, p * 0.55); H.intensity = q.pred + si; q.po = H.intensity;
  }

  /** odpočet a prianie na kraji obrazovky, pozvánka pred polnocou */
  oznam(t, rok) {
    if (!this.h.jazda()) { if (this.box) { this.box.remove(); this.box = null; } return; }
    const f = t < -600 ? 1 : t < -30 ? 2 : 3; if (f !== this.poz && f < 3 && t > -5400) { this.poz = f; this.h.toast(`${f === 1 ? 'O polnoci' : 'O chvíľu, o polnoci,'} sa nad celým Slovenskom rozžiaria <b>ohňostroje</b>. Najkrajší bude nad papierňou Mondi SCP v Ružomberku.`, 'ok'); }
    const x = t >= -10 && t < 0 ? String(Math.ceil(-t)) : t >= 0 && t < 12 ? `Šťastný nový rok ${rok}!` : ''; if (x === (this.boxT || '')) return; this.boxT = x; if (!x) { if (this.box) this.box.remove(); this.box = null; return; }
    if (!this.box) { this.box = document.createElement('div'); this.box.className = 'mt-ohen'; this.box.setAttribute('role', 'status'); this.h.app.appendChild(this.box); } this.box.textContent = x; podHornouListou(this.box, this.h.app);
  }

  /** zvuk letí 340 m/s: vzdialený výbuch počuť až po chvíli a hlbšie. V kabíne ho stlmí filter zvukov zvonku. */
  hlas(d, f, sila, l) { const s = this.h.snd, c = s.c; if (!c || s.mute || c.state !== 'running' || !s.g || !s.buf || this.h.tunel() || !s.miesto(sila, l + d / 340)) return null; const g = c.createGain(), T = c.currentTime + d / 340 + 0.02; let kam = g; if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = f; g.connect(p); kam = p; } kam.connect(s.g.priroda); return { c, g, T, s }; }
  smer(a) { const { cam } = this.h, v = new THREE.Vector3(a.x - cam.position.x, 0, a.z - cam.position.z).normalize(), f = cam.getWorldDirection(new THREE.Vector3()); return Math.max(-0.85, Math.min(0.85, (v.x * -f.z + v.z * f.x) * 0.85)); }
  vybuch(a) {
    const c0 = this.h.cam.position, d = Math.hypot(a.x - c0.x, a.y - c0.y, a.z - c0.z), slaby = this.st === 'low' || this.st === 'mid'; if (d > (slaby ? 3000 : 6500)) return; const sila = Math.min(0.9, a.e.R / 90 * Math.min(1, 420 / d) * 0.85); if (sila < 0.02) return; const q = this.hlas(d, this.smer(a), sila, 1.8); if (!q) return; const { c, g, T, s } = q;
    const n = c.createBufferSource(), fl = c.createBiquadFilter(), z = c.createGain(), dl = 0.35 + a.e.R / 130 + d / 6000; n.buffer = s.buf; fl.type = 'lowpass'; fl.frequency.setValueAtTime(260 + 3200 * Math.exp(-d / 900), T); fl.frequency.exponentialRampToValueAtTime(90, T + dl); g.gain.value = sila; z.gain.setValueAtTime(0, T); z.gain.linearRampToValueAtTime(1.6, T + 0.012); z.gain.exponentialRampToValueAtTime(0.002, T + dl); n.connect(fl); fl.connect(z); z.connect(g); n.start(T, Math.random() * Math.max(0.1, s.buf.duration - 3)); n.stop(T + dl + 0.05);
    const o = c.createOscillator(), y = c.createGain(); o.frequency.setValueAtTime(95, T); o.frequency.exponentialRampToValueAtTime(34, T + 0.4); y.gain.setValueAtTime(0, T); y.gain.linearRampToValueAtTime(1.1, T + 0.01); y.gain.exponentialRampToValueAtTime(0.002, T + 0.55); o.connect(y); y.connect(g); o.start(T); o.stop(T + 0.6);
    if (a.e.bl && d < 1500 && !slaby) { const p = c.createBufferSource(), v = c.createGain(); p.buffer = this.praskot(c); v.gain.value = 0.55; p.connect(v); v.connect(g); p.start(T + a.e.zivot * 0.4); }
  }
  pisk(a, d) { if (d > 700 || a.e.hore < 1) return; const q = this.hlas(d, this.smer(a), 0.05, 1.5); if (!q) return; const { c, g, T } = q, o = c.createOscillator(), k = a.e.hore * 0.9; o.type = 'triangle'; o.frequency.setValueAtTime(700 + hash(a.s, a.x) * 300, T); o.frequency.exponentialRampToValueAtTime(1900, T + k); g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(0.045 * Math.min(1, 250 / d), T + 0.1); g.gain.linearRampToValueAtTime(0, T + k); o.connect(g); o.start(T); o.stop(T + k + 0.05); }
  praskot(c) { if (this.pr && this.pr.sampleRate === c.sampleRate) return this.pr; const n = c.sampleRate * 1.5 | 0, b = this.pr = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < 90; i++) { const s = Math.random() * (n - 900) | 0, v = (0.3 + Math.random() * 0.7) * (1 - s / n); for (let j = 0; j < 700; j++) d[s + j] += (Math.random() * 2 - 1) * v * Math.exp(-j / 90); } return b; }
}
