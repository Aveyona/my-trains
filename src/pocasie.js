// Počasie: skutočné (Open-Meteo cez náš server) alebo zvolené hráčom, plynulé prechody, dážď a sneženie okolo kamery.
import * as THREE from 'three';
import { POC, obdobie, DEN } from './rocne.js';
import { Luce, SVIETI } from './luce.js';
import { Burka } from './burka.js';
import { Prasenie } from './prasenie.js';
import { TMA, tmaV } from './tma.js';
import { Strecha, STRECHA, strechaU } from './strecha.js';
import { pocasieLetu, slovHodina } from './planes/pocasie-let.js';
import { druhyZo } from './oblaky.js';
import { skladba } from './oblaky-zive.js';
import { VIETOR } from './dym.js';

export const ROKY = [['teraz', 'Skutočné'], ['jar', 'Jar'], ['leto', 'Leto'], ['jesen', 'Jeseň'], ['zima', 'Zima']];
export const TYPY = { teraz: ['Skutočné'], jasno: ['Jasno', 0.3, 0, 40000], oblacno: ['Oblačno', 0.55, 0.15, 30000], zamracene: ['Zamračené', 1, 0.85, 16000], dazd: ['Dážď', 1, 0.95, 7000, 0.8, 0], sneh: ['Sneženie', 1, 0.9, 2600, 0, 0.8], hmla: ['Hmla', 1, 0.9, 420], burka: ['Búrka', 1, 1, 7000, 1, 0] };
const lum = (c) => c.r * 0.3 + c.g * 0.59 + c.b * 0.11;

export class Pocasie {
  constructor(scene, sky, url) {
    this.sky = sky; this.url = url; this.volba = { rok: 'teraz', typ: 'teraz' }; this.real = false; this.mis = ''; /* počasie, ktoré určuje misia */ this.data = null; this.cas = 0; this.kde = null; this.a = null; this.tS = 0;
    const box = [46, 26, 46], u = this.u = { uC: { value: new THREE.Vector3() }, uT: { value: 0 }, uW: { value: new THREE.Vector2(1, 0.4) }, uO: { value: new THREE.Vector2() }, uF: { value: 1 }, uP: { value: 900 } }, B = `vec3(${box.map((v) => v.toFixed(1)).join(',')})`, N = this.N = 14000, r = new Float32Array(N * 3); for (let i = 0; i < r.length; i++) r[i] = Math.random();
    strechaU(u); const tail = '#include <tonemapping_fragment>\n#include <colorspace_fragment>', gs = new THREE.BufferGeometry(); gs.setAttribute('position', new THREE.BufferAttribute(r, 3));
    this.sn = new THREE.Points(gs, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, vertexShader: `uniform vec3 uC; uniform vec2 uO; uniform float uT,uP; varying float vA; varying vec3 vL; ${SVIETI} ${STRECHA} void main(){ vec3 b=${B}, p=position*b; float k=0.75+0.5*fract(position.x*37.0); p.y-=uT*1.35*k; p.xz+=uO*k+vec2(sin(uT*1.1+position.y*40.0),cos(uT*0.9+position.x*50.0))*0.35; p=mod(p-uC,b)-b*0.5+uC; vec4 m=viewMatrix*vec4(p,1.0); float d=length(m.xyz); vA=smoothstep(2.2,4.0,d)*smoothstep(23.0,15.0,d); if(vA>0.0) vA*=volno(p); vL=svieti(p); gl_Position=projectionMatrix*m; gl_PointSize=clamp(uP*0.034*(0.7+0.7*fract(position.z*53.0))/max(0.5,-m.z),1.6,13.0); }`, fragmentShader: `uniform float uF; varying float vA; varying vec3 vL; void main(){ float d=length(gl_PointCoord-0.5); gl_FragColor=vec4(vec3(0.92,0.95,1.0)*uF+vL,vA*smoothstep(0.5,0.18,d)*0.9); ${'\n' + tail} }` }));
    const q = new Float32Array(N * 3), e = new Float32Array(N); for (let i = 0; i < N; i++) { const k = i >> 1; for (let j = 0; j < 3; j++) q[3 * i + j] = r[3 * k + j]; e[i] = i & 1; } const gd = new THREE.BufferGeometry(); gd.setAttribute('position', new THREE.BufferAttribute(q, 3)); gd.setAttribute('e', new THREE.BufferAttribute(e, 1));
    this.dz = new THREE.LineSegments(gd, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, vertexShader: `attribute float e; uniform vec3 uC; uniform vec2 uW,uO; uniform float uT; varying float vA; varying vec3 vL; ${SVIETI} ${STRECHA} void main(){ vec3 b=${B}, p=position*b, v=vec3(uW.x*1.6,-9.5,uW.y*1.6); p+=vec3(uO.x*1.6,-9.5*uT,uO.y*1.6); p=mod(p-uC,b)-b*0.5+uC; float d=distance(p,uC); p-=v*0.05*e; vA=smoothstep(2.2,4.0,d)*smoothstep(23.0,13.0,d)*(1.0-e*0.7); if(vA>0.0) vA*=volno(p); vL=svieti(p); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.0); }`, fragmentShader: `uniform float uF; varying float vA; varying vec3 vL; void main(){ gl_FragColor=vec4(vec3(0.72,0.78,0.85)*uF+vL,vA*min(0.9,0.42+vL.r*0.35)); ${'\n' + tail} }` }));
    this.luce = new Luce(scene, u); this.prasenie = new Prasenie(scene, u); this.popras = null; this.vlaky = null; /* () => [{ o: teleso, l: dĺžka, prvy }], dá ho hra */ for (const o of [this.sn, this.dz]) { o.frustumCulled = false; o.visible = false; o.renderOrder = 5; scene.add(o); }
    this.mokro = 0; this.fuk = 1; this.burka = new Burka(scene, sky); this.strecha = new Strecha(scene); this.R = null; /* dá ho hra */ this.mapa = pocasieLetu; this.ed = this.poz = null; /* [dĺžka, šírka] kamery */
  }
  /** režim lietania (src/choc.js): leto, jasno a stály vietor [východ, juh] len pre tohto hráča; null = vypnuté */
  get let() { return this.let_ || null; }
  /* `pred` = počasie, ktoré určila iná hra (docs/engine.md, predvolba), len pre tohto hráča; null = vypnuté */
  rok() { return this.pred ? this.pred.rok : this.let_ ? 'leto' : this.real || this.volba.rok === 'teraz' ? obdobie() : this.volba.rok; }
  den() { if (this.pred) return this.pred.den ?? DEN[this.pred.rok]; if (this.let_) return DEN.leto; if (!this.real && this.volba.rok !== 'teraz') return DEN[this.volba.rok]; const d = new Date(); return Math.round((d - new Date(d.getFullYear(), 0, 1)) / 864e5); }
  skut() { return !this.pred && !this.let_ && ( this.real || this.volba.typ === 'teraz'); }
  /** My Planes: oblačnosť, dohľad a dážď zverejnené v editore počasia pre miesto kamery; v My Trains vždy null. Prepočíta sa dvakrát za sekundu. */
  zEditora(obl, vis) {
    const M = this.mapa(), n = performance.now(); if (!M || !this.poz) { this.ed = null; return null; } if (this.ed && this.edM === M && n - this.edT < 500) return this.ed; this.edM = M; this.edT = n;
    const s = M.stav(this.poz[0], this.poz[1], slovHodina(Date.now() / 1000), { obl, vid: vis / 1000 }), d = s.dazd < 0.02 ? 0 : s.dazd, z = Math.max(Math.min(0.95, d * 1.6), 0.9 * Math.min(1, Math.max(0, (6 - s.vid) / 4.5))); /* dážď aj hmla potrebujú sivú oblohu, inak by bola hmla modrá */ return (this.ed = { obl: Math.max(s.obl, z), sivo: Math.max(Math.max(0, s.obl - 0.65) / 0.35 * 0.9, z), vis: Math.max(60, Math.min(vis, s.vid * 1000)), dazd: d });
  }
  /** živé počasie v hre, kde si ho hráč vyberá (hra = 1): editor k skutočnému počasiu pridá svoje oblasti, vlastný základ ho nahradí celé */
  sEditorom(o) { const M = this.mapa(), vl = !!M && M.d.z.rezim === 'vlastne', e = this.zEditora(o.obl, vl ? 40000 : o.vis); this.edVid = !!e && (vl || e.vis < o.vis); /* dohľad určil editor */ if (!e) return o; if (vl) return { ...o, ...e, sneh: 0, burka: 0 }; return { ...o, obl: Math.max(o.obl, e.obl), sivo: Math.max(o.sivo, e.sivo), vis: Math.min(o.vis, e.vis), dazd: o.sneh ? o.dazd : Math.max(o.dazd, e.dazd) }; }
  /** cieľový stav: oblačnosť, sivosť, dohľadnosť, dážď, sneženie, hranica a pokrytie snehom, vietor */
  ciel() {
    const p = this.pred; if (p) return { obl: p.obl, sivo: p.sivo, vis: p.vis, dazd: p.dazd, sneh: p.sneh, w: p.w, burka: p.burka || 0, ...this.snehRoka(p.rok, p.sneh ? 'sneh' : p.dazd ? 'dazd' : '') };
    if (this.let_) { const [, obl, sivo, vis] = TYPY.jasno; return { obl, sivo, vis, dazd: 0, sneh: 0, w: this.let_, burka: 0, ...this.snehRoka('leto', 'jasno'), ...this.zEditora(obl, vis) }; } const o = this.hra ? this.sEditorom(this.zaklad()) : this.zaklad(), t = this.real && TYPY[this.mis]; if (!t || !t.length || t.length < 4) return o; const sn = t[5] && this.rok() !== 'zima' ? TYPY.dazd : t; /* mimo zimy namiesto snehu prší */
    Object.assign(o, { obl: sn[1], sivo: sn[2], vis: sn[3], dazd: sn[4] || 0, sneh: sn[5] || 0, burka: this.mis === 'burka' ? 1 : 0 }); if (o.sneh) Object.assign(o, { hr: -500, pok: 1 }); if (o.burka) o.w = [6, 3.2]; return o;
  }
  zaklad() {
    const r = this.rok(), d = this.data; let o;
    if (this.skut() && d) {
      const z = Math.max(0, d.zr || 0), sn = d.kod >= 71 && d.kod <= 77 || d.kod === 85 || d.kod === 86, prsi = !sn && (z > 0.05 || (d.kod >= 51 && d.kod <= 67) || (d.kod >= 80 && d.kod <= 82) || d.kod >= 95), ob = (d.obl ?? 40) / 100, m = d.kod === 45 || d.kod === 48;
      o = { obl: 0.18 + ob * 0.82, sivo: Math.max(0, ob - 0.65) / 0.35 * 0.9, vis: Math.min(m ? 700 : 40000, Math.max(150, d.vid || 30000)), dazd: prsi ? Math.min(1, 0.25 + z / 3) : 0, sneh: sn ? Math.min(1, 0.35 + z / 1.5) : 0, w: [-Math.sin((d.smer || 0) * Math.PI / 180) * (d.vie || 0) / 3.6, Math.cos((d.smer || 0) * Math.PI / 180) * (d.vie || 0) / 3.6] };
      o.burka = d.kod >= 95 ? (d.kod > 95 ? 1 : 0.75) : 0; if (o.burka) { o.dazd = Math.max(o.dazd, 0.6); o.sivo = Math.max(o.sivo, 0.95); }
      const mes = new Date().getMonth() + 1, sk = d.sn || 0; if (sk > 0.01) { o.hr = (d.h || 300) - 220; o.pok = Math.min(1, 0.55 + sk * 4); } else { o.hr = mes >= 11 || mes <= 3 ? Math.max(520, Math.min(1500, 800 + (d.t || 0) * 55)) : mes === 4 || mes === 10 ? 1650 : 9999; o.pok = mes === 11 ? 0.8 : 1; } if (sn) { o.hr = Math.min(o.hr, (d.h || 300) - 100); o.pok = Math.max(o.pok, 0.6); }
      if (r !== obdobie()) Object.assign(o, this.snehRoka(r, sn ? 'sneh' : '')); return o;
    }
    const k = this.skut() ? (r === 'zima' ? 'zamracene' : 'oblacno') : this.volba.typ, t = TYPY[k]; return { obl: t[1], sivo: t[2], vis: t[3], dazd: t[4] || 0, sneh: t[5] || 0, w: k === 'burka' ? [6, 3.2] : [1.8, 0.8], burka: k === 'burka' ? 1 : 0, ...this.snehRoka(r, k) };
  }
  snehRoka(r, typ) { return typ === 'sneh' ? { hr: -500, pok: r === 'zima' ? 1 : 0.75 } : r === 'zima' ? (typ === 'dazd' || typ === 'burka' ? { hr: 800, pok: 1 } : { hr: 60, pok: 0.9 }) : r === 'leto' ? { hr: 9999, pok: 0 } : { hr: r === 'jar' ? 1500 : 1700, pok: 1 }; }
  /** slovný stav pre obrazovku */
  slovo() { const a = this.a; return !a ? '' : a.burka > 0.4 ? 'búrka' : a.sneh > 0.08 ? 'sneženie' : a.dazd > 0.08 ? 'dážď' : a.vis < 1200 ? 'hmla' : a.obl > 0.88 ? 'zamračené' : a.obl > 0.5 ? 'polooblačno' : 'jasno'; }
  popis() { const d = this.data; return this.skut() && d ? `${Math.round(d.t)} °C` : ''; }
  async nacitaj(x, y, v) {
    this.poz = [x, y];
    if (!this.url || this.beh || !this.skut()) return; const n = Date.now(); if (this.kde && n - this.cas < 9e5 && Math.hypot((x - this.kde[0]) * 0.66, y - this.kde[1]) < 0.14) return; if (n - (this.pok || 0) < 60000) return; this.beh = true; this.pok = n;
    try { const r = await fetch(this.url + (this.url.includes('?') ? '&' : '?') + 'x=' + x.toFixed(2) + '&y=' + y.toFixed(2) + '&v=' + Math.round(v / 100) * 100); if (r.ok) { this.data = await r.json(); this.cas = n; this.kde = [x, y]; if (!this.a || !this.bolo) { this.a = null; this.bolo = 1; } } } catch (e) { /* bez spojenia ostane odhad podľa obdobia */ } this.beh = false;
  }
  /** mokro na koľajach a cestách: namokne asi za pol minúty, schne podľa teploty a vetra 4 až 18 minút */
  vlhko(dt, s) { const c = Math.min(1, s.dazd * 1.4), t = this.skut() && this.data ? this.data.t || 0 : { zima: 2, jar: 12, leto: 23, jesen: 9 }[this.rok()]; this.mokro = c > this.mokro ? Math.min(c, this.mokro + dt / 25) : Math.max(c, this.mokro - dt / Math.max(240, Math.min(1080, 1000 / (1 + Math.max(0, t) / 12 + Math.hypot(...s.w) / 8)))); }
  /** 0–1: nakoľko je kamera krytá pred dažďom (tunel, strecha, most) */
  kryte(p) { return Math.max(tmaV(p) > 0.05 ? 1 : 0, this.strecha.k); }
  /** vráti true, keď treba prepočítať oblohu */
  update(dt, cam, vys, tunel) {
    if ((this.tDr = (this.tDr || 0) - dt) <= 0) { this.tDr = 3; const d = this.skut() && !this.mis && this.data; druhyZo(d ? skladba(d, 1 - this.sky.night, { leto: 1, jar: 0.85, jesen: 0.5, zima: 0.12 }[this.rok()] ?? 0.5) : null); } // druhy oblakov zo živej predpovede aj pri jazde vlakom; pri zvolenom počasí a v misii s vlastným počasím obloha ako doteraz
    const c = this.ciel(), a = this.a, now = performance.now(); this.sky.dohlad = !!((this.let_ ? this.ed : this.hra && !this.pred && this.edVid) && Math.min(c.vis, a ? a.vis : c.vis) < 30000); /* dohľad zadaný v editore platí presne */ let zm = false; if (!a) { this.a = c; this.mokro = Math.min(1, c.dazd * 1.4); zm = true; } else { const k = 1 - Math.exp(-dt / 7); for (const q of ['obl', 'sivo', 'dazd', 'sneh', 'pok', 'burka']) a[q] += (c[q] - a[q]) * k; a.vis = Math.exp(Math.log(a.vis) + (Math.log(c.vis) - Math.log(a.vis)) * k); a.hr += (c.hr - a.hr) * (c.pok < 0.01 || a.pok < 0.01 ? 1 : k); a.w = a.w.map((v, i) => v + (c.w[i] - v) * k); }
    const s = this.a, sum = s.obl + s.sivo + s.burka * 2 + Math.log(s.vis) + s.pok * 0.5; if (zm || (Math.abs(sum - (this.sum ?? -9)) > 0.05 && now - this.tS > 1500 && !this.burka.z)) { this.sum = sum; this.tS = now; zm = true; Object.assign(this.sky, { obl: s.obl, sivo: s.sivo, vis: s.vis, tma: s.burka }); }
    POC.uSn.value.set(s.hr, s.pok); this.vlhko(dt, s); POC.uMok.value = this.mokro; POC.uPrsi.value = s.dazd < 0.05 || this.kryte(cam.position) ? 0 : Math.min(1, 0.25 + s.dazd * 0.75); this.sky.biela = s.pok * Math.min(1, Math.max(0, (vys - s.hr + 110) / 250));
    const n = this.sky.night; this.u.uT.value = (this.u.uT.value + dt) % 3600; this.u.uC.value.copy(cam.position); const T = (this.tV = (this.tV || 0) + dt); this.fuk = 1 + s.burka * (0.45 + 0.8 * Math.sin(T * 0.61) * Math.sin(T * 0.23 + 1)); this.u.uW.value.set(s.w[0] * this.fuk, s.w[1] * this.fuk); this.u.uO.value.addScaledVector(this.u.uW.value, dt); this.sky.vietor = this.u.uW.value; VIETOR.value.copy(this.u.uW.value); /* ten istý vietor hýbe dymom a časticami (src/dym.js) */ this.burka.update(dt, cam, s, tunel); this.luce.krok(dt, cam, s, n, tunel, this.sky.hmla.d); this.u.uF.value = (0.75 - s.sivo * 0.12) * (1 - n * 0.86); this.u.uP.value = innerHeight * Math.min(2, devicePixelRatio) / Math.tan(cam.fov * Math.PI / 360) / 2;
    const B = this.sky.biela, pc = POC.uLesk.value < 0.5 ? 0 : B * (s.sneh > 0.05 ? 1 : 0.62) * (1 - Math.min(1, this.mokro * 1.6)); /* poprašok na strechách: pri snežení pribudne asi za minútu */ this.popras = this.popras === null || zm && !a ? pc : this.popras + Math.max(-dt / 90, Math.min(dt / 60, pc - this.popras)); if (TMA.t) { TMA.t.popras = this.popras; this.prasenie.tma = TMA.t; } this.prasenie.krok(dt, cam, s, this.u.uW.value, B, tunel, this.vlaky);
    this.strecha.krok(this.R, cam, s.sneh > 0.03 || s.dazd > 0.03, this.vlaky && this.vlaky()); const hlb = tmaV(cam.position) > 0.99; /* hlboko v tuneli sa zrážky ani nekreslia */ this.sn.visible = s.sneh > 0.03 && !hlb; this.sn.geometry.setDrawRange(0, Math.round(this.N * Math.min(1, s.sneh))); this.dz.visible = s.dazd > 0.03 && !hlb; this.dz.geometry.setDrawRange(0, Math.round(this.N * Math.min(1, s.dazd) / 2) * 2); return zm;
  }
}
export { lum };
