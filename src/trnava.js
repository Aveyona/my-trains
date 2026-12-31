// Vozeň vo vzduchu (misia htrn3, data/misie-trnava.json): v hale opravovne v Trnave žeriav zdvihne vozeň, vodič spod neho vytiahne staré podvozky a zatlačí pod neho nové. Miesto zastavenia je v src/mondi.js (areál −107), práca žeriavnika v src/trnava-ulohy.js.
// Doložené: žeriavy v dielňach a opravy vozňov (zostt.sk). Úsudok: postup výmeny podvozkov rušňom. Miesto žeriavu v hale je odhad.
import * as THREE from 'three';
import { pridajKapelu } from './trnava-kapela.js';

/** koľaj v hale a metre na nej, kde stojí žeriav; ako presne má vozeň stáť; o koľko metrov treba podvozky vytiahnuť */
export const ZERIAV = { e: 3944, s: 450.3 }, TOL = 1.5, VON = 18;
const HORE = 1.7, HAK = 9.1, KROKOM = 5, ID = 'htrn3', dm = (d) => (Math.round(Math.abs(d) * 2) / 2).toLocaleString('sk') + ' m';
/** povely žeriavnika, idú cez server ako časť úlohy (karkrok n) */
export const POVELY = { 11: 'Ešte kus dozadu.', 12: 'Pomaly, už len kúsok.', 13: 'Stoj!', 14: 'Je to ďaleko, vráť sa dopredu.' };
let T = null;

export class Trnava {
  /** h = { S, net, scene, vlak(), volby, snd, online(), radioM(), spol() } */
  constructor(h) { this.h = h; this.f = 0; this.vy = 0; T = this; }
  get cp() { const o = this.h.online(), c = this.h.S.online && !this.h.S.sleduj && this.h.S.run && o ? o.cp : null; return c && c.misia && c.misia.vl === ID ? c : null; }
  /** rozrobená práca v hale */
  get p() { const c = this.cp; return (c && (c.prace || []).find((q) => q.kos === 4 && !q.stav)) || null; }
  /** druhý hráč vezúci sa v tomto vlaku */
  get dr() { const d = this.h.spol().d; return d && !d.vediem && d.rola === 'vozmajster' && this.h.S.sleduj === d.s && (d.kark || [])[0] === 'trzdvih' ? d : null; }
  miesto() { const { net } = this.h; if (this.gen !== net.gen || !this.a) { if (!net.edges[ZERIAV.e]) return this.a || null; this.gen = net.gen; const a = net.at(ZERIAV.e, ZERIAV.s, {}); this.a = { x: a.x, z: a.z, tx: a.tx, tz: a.tz, y: net.y(ZERIAV.e, ZERIAV.s) }; } return this.a; }
  /** o koľko metrov je stred vozňa (podvozkov) za žeriavom smerom do haly, záporné = ešte pred ním */
  od() { const w = this.h.vlak().voz[0], a = this.miesto(); if (!w || !a) return null; const [p, q] = w.B, x = (p.position.x + q.position.x) / 2 - a.x, z = (p.position.z + q.position.z) / 2 - a.z; return x * a.tx + z * a.tz; }
  hovor(t) { this.h.online().radio('Žeriavnik', t); }

  krok(dt) {
    const c = this.cp, d = c ? null : this.dr; if (!c && !d) { if (this.w || this.f) this.zahod(); return; } const w = this.h.vlak().voz[0]; if (this.w && this.w !== w) this.zahod(1); if (!w) return;
    if (d) this.f = d.kar & 4 ? 3 : d.kar & 2 ? 2 : d.kar & 1 ? 1 : 0; const o = this.od(); if (o === null || Math.abs(o) > 400) return; if (!this.w) { this.w = w; if (this.f < 2) this.hrdza(1); } this.scena(dt, w, o); if (d) return this.panel(d, o); if (this.f >= 2 && this.hrd) this.hrdza(0);
    const p = this.p, r = this.h.radioM().s; if (p) { p.q = { txt: r && r.txt && !r.vys ? r.txt : this.f === 3 ? 'Stoj, žeriav odchádza od vozňa.' : 'Stoj, žeriavnik sa chystá.' }; if (this.f === 3 && !this.vy && c.i === p.i + 1 && !(r && !r.vys)) this.h.online().praca.hotova(c, p); }
  }
  /** staré podvozky sú hrdzavé, nové majú svoju farbu */
  hrdza(ano) {
    if (!ano) { for (const [m, x] of this.hrd || []) { m.material = x; } for (const m of this.hm ? this.hm.values() : []) m.dispose(); this.hrd = this.hm = null; return; } this.hrd = []; this.hm = new Map(); const f = (x) => { if (!this.hm.has(x)) { const k = x.clone(); if (k.color) k.color.multiply(new THREE.Color(0xc07448)); this.hm.set(x, k); } return this.hm.get(x); };
    for (const B of this.w.B) B.traverse((m) => { if (m.isMesh && m.material) { this.hrd.push([m, m.material]); m.material = Array.isArray(m.material) ? m.material.map(f) : f(m.material); } });
  }
  /** skriňa visí na mieste pod žeriavom, podvozky idú s vlakom */
  scena(dt, w) {
    const ciel = this.f === 1 || this.f === 2 ? 1 : 0; if (!ciel && !this.vy) { if (this.G) this.poloz(); return; } if (!this.G) this.zaves(w); this.vy += Math.max(-dt / 7, Math.min(dt / 7, ciel - this.vy)); const h = this.vy * HORE; this.K.position.y = this.G.userData.y + h; for (const l of this.L) { const d = l.userData.y - (this.G.userData.v + h); l.scale.y = d; l.position.y = l.userData.y - d / 2; }
    if (!ciel && this.vy <= 0) this.poloz();
  }
  zaves(w) {
    const a = this.miesto(), G = (this.G = new THREE.Group()), l = w.z.len / 2 - 0.9, K = (this.K = w.G.clone(true)); K.visible = true; this.det = w.G.children.map((o) => [o, o.visible]); for (const [o] of this.det) o.visible = false; /* viditeľnosť samotnej skrine riadi vlak */ K.position.set(a.x, w.G.position.y, a.z); G.add(K); const y0 = a.y; G.userData = { y: w.G.position.y, v: y0 + 1.25 }; this.L = [];
    const g = new THREE.CylinderGeometry(0.035, 0.035, 1, 6), m = (this.mL = new THREE.MeshLambertMaterial({ color: 0x24282b })); for (const s of [-1, 1]) for (const e of [-1, 1]) { const x = new THREE.Mesh(g, m); x.position.set(a.x + a.tx * l * e - a.tz * 1.5 * s, 0, a.z + a.tz * l * e + a.tx * 1.5 * s); x.userData.y = y0 + HAK; this.L.push(x); G.add(x); }
    const z = (this.mZ = new THREE.MeshLambertMaterial({ color: 0xe3a81c })), nos = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.5, l * 2 + 0.6), z); nos.position.set(a.x, y0 + HAK + 0.2, a.z); nos.rotation.y = Math.atan2(a.tx, a.tz); G.add(nos); for (const e of [-1, 1]) { const q = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.35, 0.35), z); q.position.set(a.x + a.tx * l * e, y0 + HAK, a.z + a.tz * l * e); q.rotation.y = nos.rotation.y; G.add(q); } this.h.scene.add(G);
  }
  poloz() { const { G } = this; if (!G) return; this.h.scene.remove(G); for (const m of G.children) if (m !== this.K) m.geometry.dispose(); this.mL.dispose(); this.mZ.dispose(); this.G = this.K = null; this.vy = 0; for (const [o, x] of this.det || []) o.visible = x; this.det = null; }
  /** dalej = 1: vlak sa len postavil nanovo, stav práce ostáva */
  zahod(dalej) { this.vy = 0; this.poloz(); if (this.hrd) this.hrdza(0); this.w = null; if (!dalej) this.f = 0; if (this.pan) { this.h.volby.ukaz('trnava', null); this.pan = 0; } this.kp = undefined; }

  /** druhý hráč navádza vodiča, kým vlak cúva s novými podvozkami pod vozeň */
  panel(d, o) {
    const je = this.f === 2 && !((d.karc || 0) > 2); if (!je) { if (this.pan) { this.h.volby.ukaz('trnava', null); this.pan = 0; } return; } this.pan = 1; const t = Math.abs(o) <= TOL ? 'Podvozky sú pod vozňom. Povedz stoj!' : o > 0 ? `K vozňu chýba ${dm(o)}, vodič to nevidí. Naveď ho vysielačkou.` : `Podvozky zašli o ${dm(o)} ďalej, nech sa vodič vráti dopredu.`, H = t + (this.pov || ''); if (H === this.pH) return; this.pH = H;
    const daj = (n) => ({ t: POVELY[n].replace('.', ''), main: n === (Math.abs(o) <= TOL ? 13 : o < 0 ? 14 : o < 6 ? 12 : 11), f: () => { this.pov = n; this.h.snd.beep(820, 0.08); this.h.spol().volaj({ akcia: 'karkrok', i: 1, n }); } }); this.h.volby.ukaz('trnava', { nadpis: 'Žeriavnik', text: `<b>Teraz:</b> ${t}`, volby: [11, 12, 13, 14].map(daj) });
  }
}

/** kroky misie sa pridajú k misiám vysielačky (src/radio-misie.js) */
export function pridajTrnavu(P) {
  pridajKapelu(P); const kP = P.kPrameni;
  P.kPrameni = function (k) {
    if (!/^tr(zdvih|podv|spust)$/.test(k)) return kP.call(this, k); if (!T || !T.cp) return null; if (k === 'trpodv') return T.f === 1 && T.vy >= 1 ? { d: 0 } : null; if (k === 'trspust') return T.f === 2 ? { d: 0 } : null;
    const o = T.f ? null : T.od(), { net, trat } = this.h; if (o === null) return null; if (Math.abs(o) < 120) return { d: Math.abs(o), od: 500 }; const c = trat.h.celo(1); if (c && c.l) for (const q of net.ahead(c.l, 1, 2500)) { const d = (ZERIAV.s - q.from) * q.sign; if (q.e === ZERIAV.e && d >= 0 && d <= q.len + 0.01) return { d: q.d0 + d, od: 500 }; } return null;
  };
  P.z_trzdvih = function () { const m = this.kPrameni('trzdvih'); return m && { d: m.d, t: 'Som pri žeriave v hale. Choďte dovnútra krokom a zastavte vozňom presne podo mnou, potom ho zavesím.' }; };
  P.z_trpodv = () => ({ d: 0, t: `Vozeň visí. Popotiahnite dopredu aspoň ${VON} m, staré podvozky pôjdu s vami.` });
  P.z_trspust = () => ({ d: 0, t: 'Nové podvozky sú na koľaji. Pomaly cúvajte pod vozeň, budem vás navádzať vysielačkou.' });
  /** spoločný priebeh: vlak má zastaviť tak, aby bolo ok(o), potom pracuje žeriavnik a nakoniec hotovo() */
  const praca = function (s, dt, v, o, ok, nav, stoj, hotovo) {
    const { S } = this.h; s.d = Math.max(0, nav.d); if (s.stoji) { if (v > 0.4) { s.stoji = 0; return; } S.power = 0; if (S.brake < 4) S.brake = 4; s.cis += dt; s.txt = stoj; s.nav = { stoj }; if (s.cis > 2 && !(this.h.pomoc && this.h.pomoc())) hotovo(); return; }
    if (v < 0.05 && ok) { s.stoji = 1; s.cis = 0; return; } s.nav = { lim: KROKOM, ...nav }; s.txt = nav.p;
  };
  P.k_trzdvih = function (s, dt, v) {
    const o = T.od(); if (o === null) return; const D = Math.abs(o), z = o > TOL; if (o > 90) return this.hotovo(null, 'Vlak zašiel ďaleko za žeriav.');
    praca.call(this, s, dt, v, o, D <= TOL, { n: 'vozňom pod žeriavom', d: D, krok: D <= TOL, spat: z ? 1 : 0, lim: D > 60 ? 15 : KROKOM, p: D <= TOL ? 'Vozeň je pod žeriavom, zastav!' : z ? `Vozeň zašiel o ${dm(D)} ďalej. Cúvni.` : `K žeriavu má vozeň ešte ${dm(D)}.` }, 'Žeriavnik vešia vozeň na háky.', () => { T.f = 1; this.hotovo(true, 'Vozeň visí na štyroch hákoch.'); });
  };
  P.k_trpodv = function (s, dt, v) {
    const o = T.od(); if (o === null) return; praca.call(this, s, dt, v, o, o >= VON, { n: 'za žeriavom', d: Math.max(0, VON + 1 - o), krok: o >= VON, p: o >= VON ? 'Podvozky sú vonku, zastav!' : `Popotiahni dopredu ešte ${dm(VON - o)}.` }, 'Staré podvozky sa vymieňajú za nové.', () => { T.f = 2; this.hotovo(true, 'Nové podvozky sú na koľaji.'); });
  };
  P.k_trspust = function (s, dt, v) {
    const o = T.od(); if (o === null) return; const D = Math.abs(o), d = this.h.spol && this.h.spol(), dvaja = !!(d && d.druhy()), e = d && d.d, k = e && e.karp && e.karp[0] === 1 ? e.karp[1] : 0;
    if (T.kp === undefined) T.kp = k > 10 ? 0 : k; if (k !== T.kp) { T.kp = k; if (POVELY[k]) { s.pov = POVELY[k]; this.h.radio('Žeriavnik', s.pov); this.h.snd.beep(k === 13 ? 1200 : 760, 0.12); } }
    if (v > 0.3) s.kor = 0; else if (v < 0.05 && D > TOL && D < 14 && !s.kor && s.sla) { s.kor = 1; this.h.radio('Žeriavnik', o > 0 ? `Ešte ${dm(D)} dozadu.` : `O ${dm(D)} ďaleko, vráťte sa dopredu.`); } if (v > 0.5) s.sla = 1;
    const presne = !dvaja || s.kor || D <= TOL, hrubo = D > 10 ? `asi ${Math.round(D / 5) * 5} m` : 'už len kúsok'; praca.call(this, s, dt, v, o, D <= TOL, { n: 'pod visiacim vozňom', krok: !dvaja ? D <= TOL : undefined, d: presne ? D : Math.max(3, Math.round(D / 5) * 5), spat: o > -TOL ? 1 : 0, p: `${s.pov ? `Žeriavnik: ${s.pov} ` : ''}${D <= TOL && !dvaja ? 'Podvozky sú pod vozňom, zastav!' : o < -TOL ? `Podvozky zašli ďalej, vráť sa dopredu${presne ? ' o ' + dm(D) : ''}.` : `Cúvaj krokom, k vozňu je ${presne ? dm(D) : hrubo}.`}` }, 'Žeriavnik spúšťa vozeň na nové podvozky.', () => { T.f = 3; this.hotovo(true, 'Vozeň sedí na nových podvozkoch.'); });
  };
}
