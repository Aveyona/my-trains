// Letové prístroje do kabíny: rýchlomer, výškomer, variometer, kompas, otáčkomer a umelý horizont. Každý je kotúč s nakreslenou stupnicou a ručičkou, ktorá sa otáča podľa údaja.
// Sú spoločné pre lietadlá, vetrone aj vrtuľníky: Doska poskladá ľubovoľný výber do mriežky. Jednotky: rýchlosť km/h, výška m nad morom, stúpanie m/s, kurz v stupňoch (0 = sever), otáčky 0 až 1 (1 = plný výkon).
import * as THREE from 'three';

const B = 256, RAD = Math.PI / 180, BIELA = '#f1f1ec';
let SPOL = null; const spol = () => SPOL || (SPOL = { kruh: new THREE.CircleGeometry(1, 40), ram: new THREE.RingGeometry(1, 1.13, 40), ruc: new THREE.PlaneGeometry(0.05, 0.86).translate(0, 0.33, 0), kratka: new THREE.PlaneGeometry(0.075, 0.52).translate(0, 0.2, 0), stred: new THREE.CircleGeometry(0.085, 14), mR: new THREE.MeshBasicMaterial({ color: 0xf4f4ee, toneMapped: false }), mT: new THREE.MeshBasicMaterial({ color: 0x18191b }), mO: new THREE.MeshBasicMaterial({ color: 0xf0a020, toneMapped: false }) });
function platno(kresli, w = B, h = B) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); kresli(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
/** bod na stupnici: uhol v stupňoch v smere hodín od vrchu, polomer 0 až 1 */
const bod = (u, r) => [B / 2 + Math.sin(u * RAD) * r * B / 2, B / 2 - Math.cos(u * RAD) * r * B / 2];
function podklad(g, napis, jedn) { g.fillStyle = '#0c0d0f'; g.fillRect(0, 0, B, B); g.fillStyle = BIELA; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '600 15px system-ui, sans-serif'; if (napis) g.fillText(napis, B / 2, B * 0.34); g.font = '13px system-ui, sans-serif'; if (jedn) g.fillText(jedn, B / 2, B * 0.68); }
/** stupnica: hodnoty od a do b na uhloch u0 až u1, dieliky po d, čísla po c */
function stupnica(g, a, b, u0, u1, d, c, f = (x) => x) { const U = (x) => u0 + (x - a) / (b - a) * (u1 - u0); g.strokeStyle = BIELA; g.fillStyle = BIELA; g.font = '600 21px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let x = a; x <= b + 1e-6; x += d) { const hl = Math.abs(x / c - Math.round(x / c)) < 1e-6; g.lineWidth = hl ? 4 : 2; g.beginPath(); g.moveTo(...bod(U(x), 0.94)); g.lineTo(...bod(U(x), hl ? 0.78 : 0.85)); g.stroke(); if (hl) g.fillText(String(f(Math.round(x * 100) / 100)), ...bod(U(x), 0.62)); } return U; }
function obluk(g, U, a, b, farba, r = 0.9, w = 9) { g.strokeStyle = farba; g.lineWidth = w; g.beginPath(); g.arc(B / 2, B / 2, r * B / 2, (U(a) - 90) * RAD, (U(b) - 90) * RAD); g.stroke(); }
const zaokruhli = (x, k) => Math.ceil(x / k) * k;

/** Jeden prístroj. typ: 'rychlost' { pad, let, vne, klapky: najviac s klapkami }, 'vyska', 'vario' { max m/s }, 'kompas', 'otacky', 'horizont'. Má skupinu G s priemerom 2 (zmenší ju Doska) a daj(údaj). */
export class Pristroj {
  constructor(typ, o = {}) {
    const S = spol(), G = (this.G = new THREE.Group()); this.typ = typ; this.T = []; const tvar = (t) => { this.T.push(t); const m = new THREE.Mesh(S.kruh, new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); G.add(m); return m; }, ruc = (g = S.ruc) => { const m = new THREE.Mesh(g, S.mR); m.position.z = 0.02; G.add(m); return m; };
    if (typ === 'rychlost') { const max = zaokruhli((o.vne || 300) * 1.08, o.vne > 350 ? 100 : 50), d = max > 400 ? 20 : 10; this.U = null; tvar(platno((g) => { podklad(g, 'RÝCHLOSŤ', 'km/h'); const U = stupnica(g, 0, max, 25, 335, d, max > 400 ? 100 : max > 250 ? 50 : 40); if (o.pad) { const zel = Math.min(o.let || 1e9, o.vne * 0.8); obluk(g, U, o.pad, zel, '#2fb24c'); obluk(g, U, zel, o.vne, '#e9c21c'); if (o.klapky) obluk(g, U, o.pad * 0.92, o.klapky, '#f1f1ec', 0.82, 5); g.strokeStyle = '#e0261f'; g.lineWidth = 5; g.beginPath(); g.moveTo(...bod(U(o.vne), 0.96)); g.lineTo(...bod(U(o.vne), 0.74)); g.stroke(); } })); this.max = max; this.r = ruc(); }
    else if (typ === 'vyska') { tvar(platno((g) => { podklad(g, 'VÝŠKA', 'm × 100'); stupnica(g, 0, 9.999, 0, 360, 0.2, 1); })); this.k = ruc(S.kratka); this.r = ruc(); }
    else if (typ === 'vario') { const max = (this.max = o.max || 10), k = max > 10 ? 5 : max > 5 ? 2 : 1; tvar(platno((g) => { podklad(g, '', 'm/s'); g.fillStyle = BIELA; g.font = '600 14px system-ui, sans-serif'; g.fillText('STÚPANIE', B * 0.6, B * 0.38); g.fillText('KLESANIE', B * 0.6, B * 0.6); stupnica(g, -max, max, -260, 80, max > 10 ? 1 : k / 2, k, Math.abs); })); this.r = ruc(); }
    else if (typ === 'kompas') { this.ruza = tvar(platno((g) => { podklad(g); stupnica(g, 0, 359, 0, 359, 5, 30, (x) => (x % 90 ? x / 10 : 'SVJZ'[x / 90])); })); for (const [x, y, w, h] of [[0, 0, 0.1, 0.9], [0, 0.1, 0.62, 0.09], [0, -0.32, 0.3, 0.07]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), S.mO); m.position.set(x, y, 0.02); G.add(m); this.vl = (this.vl || []).concat(m); } }
    else if (typ === 'otacky') { tvar(platno((g) => { podklad(g, 'OTÁČKY', '%'); const U = stupnica(g, 0, 110, -140, 140, 5, 20); obluk(g, U, 30, 100, '#2fb24c'); obluk(g, U, 100, 110, '#e0261f'); })); this.r = ruc(); }
    else if (typ === 'horizont') { const t = platno((g, w, h) => { g.fillStyle = '#3f8fd6'; g.fillRect(0, 0, w, h / 2); g.fillStyle = '#7a5230'; g.fillRect(0, h / 2, w, h / 2); g.strokeStyle = g.fillStyle = BIELA; g.lineWidth = 3; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke(); g.font = '600 14px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let s = -60; s <= 60; s += 10) { if (!s) continue; const y = h / 2 - s * h / 180, d = s % 20 ? 22 : 40; g.lineWidth = 2; g.beginPath(); g.moveTo(w / 2 - d, y); g.lineTo(w / 2 + d, y); g.stroke(); if (!(s % 20)) { g.fillText(String(Math.abs(s)), w / 2 - d - 16, y); g.fillText(String(Math.abs(s)), w / 2 + d + 16, y); } } }, B, B * 2); t.center.set(0.5, 0.5); t.repeat.set(1, 0.4); this.obr = t; tvar(t);
      for (const [x, w] of [[-0.42, 0.42], [0.42, 0.42], [0, 0.09]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.07), S.mO); m.position.set(x, 0, 0.02); G.add(m); this.vl = (this.vl || []).concat(m); } }
    if (this.r || this.k) { const s = new THREE.Mesh(S.stred, S.mT); s.position.z = 0.03; G.add(s); } const ram = new THREE.Mesh(S.ram, S.mT); ram.position.z = 0.01; G.add(ram); this.daj(typ === 'kompas' ? 0 : 0, 0);
  }
  /** údaj prístroja; horizont berie (sklon, náklon) v radiánoch, sklon kladný = nos hore, náklon kladný = pravé krídlo dolu */
  daj(x, y = 0) {
    const t = this.typ, med = (a, b, c) => Math.max(b, Math.min(c, a));
    if (t === 'rychlost') this.r.rotation.z = -(25 + med(x, 0, this.max) / this.max * 310) * RAD;
    else if (t === 'vyska') { const v = Math.max(0, x); this.r.rotation.z = -(v % 1000) / 1000 * Math.PI * 2; this.k.rotation.z = -(v % 10000) / 10000 * Math.PI * 2; }
    else if (t === 'vario') this.r.rotation.z = -(-90 + med(x, -this.max, this.max) / this.max * 170) * RAD;
    else if (t === 'kompas') this.ruza.rotation.z = x * RAD;
    else if (t === 'otacky') this.r.rotation.z = -(-140 + med(x, 0, 1.1) * 100 / 110 * 280) * RAD;
    else if (t === 'horizont') { this.obr.rotation = y; this.obr.offset.set(0, med(x / RAD, -50, 50) / 180); }
  }
  uprac() { for (const t of this.T) t.dispose(); this.G.traverse((o) => { if (o.isMesh && o.material.map) o.material.dispose(); }); for (const m of this.vl || []) m.geometry.dispose(); }
}

/** Prístrojová doska: mriežka prístrojov. o = { pristroje: [[typ, nastavenie]], stlpce = 3, priemer = 0.08 m, roztec = 0.095 m }. G má počiatok v strede mriežky a pozerá k +z (k pilotovi).
 *  daj(T, dt): T = { v: rýchlosť m/s, nm: výška nad morom v m (inak y), vz: stúpanie m/s, a: kurz modelu v radiánoch (0 = nos k −z = sever), p: sklon, r: náklon, ot: otáčky 0 až 1,35 } ako posiela let; ručičky sa dotiahnu plynulo. */
export class Doska {
  constructor(o) { this.G = new THREE.Group(); this.P = []; const n = o.pristroje.length, st = o.stlpce || 3, ro = o.roztec || 0.095, pr = (o.priemer || 0.08) / 2, rad = Math.ceil(n / st); o.pristroje.forEach(([typ, nast], i) => { const p = new Pristroj(typ, nast); p.G.scale.setScalar(pr); p.G.position.set((i % st - (Math.min(st, n) - 1) / 2) * ro, ((rad - 1) / 2 - Math.floor(i / st)) * ro, 0); this.G.add(p.G); this.P.push(p); }); this.h = null; }
  daj(T, dt = 0.016) {
    const c = { rychlost: (T.v || 0) * 3.6, vyska: T.nm !== undefined ? T.nm : T.y || 0, vario: T.vz || 0, kompas: (((T.kurz !== undefined ? T.kurz : -(T.a || 0) / RAD) % 360) + 360) % 360, otacky: (T.ot || 0) / 1.35 }, k = this.h ? Math.min(1, dt * 6) : 1, h = (this.h = this.h || { ...c, p: 0, r: 0 });
    for (const n of ['rychlost', 'vyska', 'vario', 'otacky']) h[n] += (c[n] - h[n]) * k; h.kompas += ((c.kompas - h.kompas + 540) % 360 - 180) * k; h.p += ((T.p || 0) - h.p) * k; h.r += ((T.r || 0) - h.r) * k;
    for (const p of this.P) if (p.typ === 'horizont') p.daj(h.p, h.r); else p.daj(h[p.typ]);
  }
  uprac() { for (const p of this.P) p.uprac(); }
}
/** zvyčajná šestica malého lietadla podľa jeho údajov (src/planes/lietadla.js): rýchlomer, horizont, výškomer, otáčkomer, kompas, variometer */
export const sestica = (r) => ({ stlpce: 3, pristroje: [['rychlost', { pad: r.pad, let: r.let, vne: r.vne, klapky: r.klapky ? Math.round(r.pad * 1.75) : 0 }], ['horizont'], ['vyska'], ['otacky'], ['kompas'], ['vario', { max: r.sto > 8 ? 20 : 10 }]] });
