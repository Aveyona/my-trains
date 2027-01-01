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

/** Letová obrazovka (vlastný vzhľad, žiadny skutočný výrobca): umelý horizont cez celú plochu, vľavo pás rýchlosti, vpravo pás výšky a stĺpec stúpania, dole pás kurzu, v rohu výkon.
 *  o = { w, h v metroch, pad, vne }. Prekresľuje sa najviac 15-krát za sekundu. */
export class Obrazovka {
  constructor(o = {}) { this.typ = 'obrazovka'; this.o = o; const w = o.w || 0.26, h = o.h || 0.18; this.c = document.createElement('canvas'); this.c.width = 512; this.c.height = Math.round(512 * h / w); this.g = this.c.getContext('2d'); this.t = new THREE.CanvasTexture(this.c); this.t.colorSpace = THREE.SRGBColorSpace; this.t.anisotropy = 4; this.G = new THREE.Group();
    this.m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: this.t, toneMapped: false })); this.ram = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.016, h + 0.016), new THREE.MeshBasicMaterial({ color: 0x18191b })); this.ram.position.z = -0.001; this.G.add(this.ram, this.m); this.cas = 1; }
  /** h = { rychlost km/h, vyska m, vario m/s, kompas °, otacky 0–1, p, r } */
  daj(h, dt = 0.016) { this.cas += dt; if (this.cas < 0.066) return; this.cas = 0; const g = this.g, W = this.c.width, H = this.c.height, o = this.o, cx = W / 2, cy = H * 0.46, st = H / 50 /* bodov na stupeň sklonu */;
    g.save(); g.translate(cx, cy); g.rotate(-h.r); g.translate(0, h.p / RAD * st); g.fillStyle = '#2f86d8'; g.fillRect(-W, -H * 2, W * 2, H * 2); g.fillStyle = '#7a5230'; g.fillRect(-W, 0, W * 2, H * 2); g.strokeStyle = g.fillStyle = BIELA; g.lineWidth = 2; g.beginPath(); g.moveTo(-W, 0); g.lineTo(W, 0); g.stroke(); g.font = '600 13px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let s = -40; s <= 40; s += 5) { if (!s) continue; const d = s % 10 ? 18 : 40, y = -s * st; g.beginPath(); g.moveTo(-d, y); g.lineTo(d, y); g.stroke(); if (!(s % 10)) { g.fillText(String(Math.abs(s)), -d - 14, y); g.fillText(String(Math.abs(s)), d + 14, y); } } g.restore();
    g.strokeStyle = '#f0a020'; g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 70, cy); g.lineTo(cx - 24, cy); g.lineTo(cx - 24, cy + 10); g.moveTo(cx + 70, cy); g.lineTo(cx + 24, cy); g.lineTo(cx + 24, cy + 10); g.stroke(); g.fillStyle = '#f0a020'; g.fillRect(cx - 3, cy - 3, 6, 6);
    const pas = (x, hod, krok, cisla, px, farby) => { const w = 74, y0 = 26, y1 = H - 58, ym = (y0 + y1) / 2; g.fillStyle = 'rgba(8,10,14,0.62)'; g.fillRect(x, y0, w, y1 - y0); g.save(); g.beginPath(); g.rect(x, y0, w, y1 - y0); g.clip(); if (farby) farby(x, (v) => ym - (v - hod) * px); g.strokeStyle = g.fillStyle = BIELA; g.lineWidth = 2; g.font = '600 15px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      for (let v = Math.floor((hod - (ym - y0) / px) / krok) * krok; v <= hod + (ym - y0) / px + krok; v += krok) { if (v < 0) continue; const y = ym - (v - hod) * px, hl = Math.round(v / krok) % cisla === 0; g.beginPath(); g.moveTo(x + (x < cx ? w : 0), y); g.lineTo(x + (x < cx ? w - (hl ? 14 : 8) : hl ? 14 : 8), y); g.stroke(); if (hl) g.fillText(String(v), x + w / 2 + (x < cx ? -6 : 6), y); } g.restore();
      g.fillStyle = '#05070a'; g.strokeStyle = BIELA; g.lineWidth = 2; g.fillRect(x + 2, ym - 17, w - 4, 34); g.strokeRect(x + 2, ym - 17, w - 4, 34); g.fillStyle = BIELA; g.font = '700 21px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(Math.round(hod)), x + w / 2, ym + 1); };
    const vne = o.vne || 400, pad = o.pad || 0; pas(34, Math.max(0, h.rychlost), 10, 2, vne > 350 ? 1.7 : 2.6, (x, Y) => { const pr = (a, b, f) => { g.fillStyle = f; g.fillRect(x + 68, Y(b), 6, Y(a) - Y(b)); }; if (pad) pr(pad, vne * 0.8, '#2fb24c'); pr(vne * 0.8, vne, '#e9c21c'); pr(vne, vne + 400, '#e0261f'); if (pad) pr(0, pad, '#e0261f'); });
    pas(W - 124, Math.max(0, h.vyska), 20, 5, 0.75);
    const vx = W - 40, vm = (26 + H - 58) / 2, vh = (H - 84) / 2 - 12, max = 10; g.fillStyle = 'rgba(8,10,14,0.62)'; g.fillRect(vx, 26, 30, H - 84); g.fillStyle = h.vario >= 0 ? '#2fb24c' : '#e9c21c'; const d = Math.max(-1, Math.min(1, h.vario / max)) * vh; g.fillRect(vx + 9, d >= 0 ? vm - d : vm, 12, Math.abs(d)); g.fillStyle = BIELA; g.fillRect(vx + 3, vm - 1, 24, 2); g.font = '600 12px system-ui, sans-serif'; g.textAlign = 'center'; g.fillText((h.vario >= 0 ? '+' : '−') + Math.abs(h.vario).toFixed(1), vx + 15, 14); g.fillText('m/s', vx + 15, H - 46);
    g.font = '600 12px system-ui, sans-serif'; g.fillText('km/h', 71, 14); g.fillText('m', W - 87, 14);
    const ky = H - 44; g.fillStyle = 'rgba(8,10,14,0.78)'; g.fillRect(0, ky, W, 44); g.save(); g.beginPath(); g.rect(0, ky, W, 44); g.clip(); g.strokeStyle = g.fillStyle = BIELA; g.lineWidth = 2; g.font = '600 15px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; const ps = 5.2;
    for (let k = Math.floor((h.kompas - 55) / 5) * 5; k <= h.kompas + 55; k += 5) { const x = cx + (k - h.kompas) * ps, u = ((k % 360) + 360) % 360, hl = u % 10 === 0; g.beginPath(); g.moveTo(x, ky); g.lineTo(x, ky + (hl ? 10 : 6)); g.stroke(); if (u % 30 === 0) g.fillText(u % 90 ? String(u / 10) : 'SVJZ'[u / 90], x, ky + 27); } g.restore();
    g.fillStyle = '#05070a'; g.strokeStyle = BIELA; g.fillRect(cx - 28, ky - 26, 56, 24); g.strokeRect(cx - 28, ky - 26, 56, 24); g.fillStyle = BIELA; g.font = '700 17px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(Math.round(h.kompas) % 360).padStart(3, '0'), cx, ky - 13);
    g.fillStyle = 'rgba(8,10,14,0.62)'; g.fillRect(cx - 130, 4, 86, 22); g.fillStyle = BIELA; g.font = '600 14px system-ui, sans-serif'; g.fillText('VÝKON ' + Math.round(h.otacky * 100) + ' %', cx - 87, 16);
    this.t.needsUpdate = true; }
  uprac() { this.t.dispose(); this.m.geometry.dispose(); this.m.material.dispose(); this.ram.geometry.dispose(); this.ram.material.dispose(); }
}

/** Prístrojová doska: mriežka prístrojov. o.obrazovka = { w, h, y, pad, vne } pridá letovú obrazovku (stred o y nad stredom mriežky), o.y posunie mriežku. o = { pristroje: [[typ, nastavenie]], stlpce = 3, priemer = 0.08 m, roztec = 0.095 m }. G má počiatok v strede mriežky a pozerá k +z (k pilotovi).
 *  daj(T, dt): T = { v: rýchlosť m/s, nm: výška nad morom v m (inak y), vz: stúpanie m/s, a: kurz modelu v radiánoch (0 = nos k −z = sever), p: sklon, r: náklon, ot: otáčky 0 až 1,35 } ako posiela let; ručičky sa dotiahnu plynulo. */
export class Doska {
  constructor(o) { this.G = new THREE.Group(); this.P = []; const n = o.pristroje.length, st = o.stlpce || 3, ro = o.roztec || 0.095, pr = (o.priemer || 0.08) / 2, rad = Math.ceil(n / st); o.pristroje.forEach(([typ, nast], i) => { const p = new Pristroj(typ, nast); p.G.scale.setScalar(pr); p.G.position.set((i % st - (Math.min(st, n) - 1) / 2) * ro, ((rad - 1) / 2 - Math.floor(i / st)) * ro + (o.y || 0), 0); this.G.add(p.G); this.P.push(p); }); if (o.obrazovka) { const p = new Obrazovka(o.obrazovka); p.G.position.y = o.obrazovka.y || 0; this.G.add(p.G); this.P.push(p); } this.h = null; }
  daj(T, dt = 0.016) {
    const c = { rychlost: (T.v || 0) * 3.6, vyska: T.nm !== undefined ? T.nm : T.y || 0, vario: T.vz || 0, kompas: (((T.kurz !== undefined ? T.kurz : -(T.a || 0) / RAD) % 360) + 360) % 360, otacky: (T.ot || 0) / 1.35 }, k = this.h ? Math.min(1, dt * 6) : 1, h = (this.h = this.h || { ...c, p: 0, r: 0 });
    for (const n of ['rychlost', 'vyska', 'vario', 'otacky']) h[n] += (c[n] - h[n]) * k; h.kompas += ((c.kompas - h.kompas + 540) % 360 - 180) * k; h.p += ((T.p || 0) - h.p) * k; h.r += ((T.r || 0) - h.r) * k;
    for (const p of this.P) if (p.typ === 'obrazovka') p.daj(h, dt); else if (p.typ === 'horizont') p.daj(h.p, h.r); else p.daj(h[p.typ]);
  }
  uprac() { for (const p of this.P) p.uprac(); }
}
/** zvyčajná šestica malého lietadla podľa jeho údajov (src/planes/lietadla.js): rýchlomer, horizont, výškomer, otáčkomer, kompas, variometer */
export const sestica = (r) => ({ stlpce: 3, pristroje: [['rychlost', { pad: r.pad, let: r.let, vne: r.vne, klapky: r.klapky ? Math.round(r.pad * 1.75) : 0 }], ['horizont'], ['vyska'], ['otacky'], ['kompas'], ['vario', { max: r.sto > 8 ? 20 : 10 }]] });
/** lietadlo s letovou obrazovkou: obrazovka a pod ňou tri záložné prístroje (rýchlomer, horizont, výškomer) */
export const sklo = (r) => ({ stlpce: 3, priemer: 0.056, roztec: 0.07, y: -0.125, obrazovka: { w: 0.26, h: 0.17, y: 0.02, pad: r.pad, vne: r.vne }, pristroje: [['rychlost', { pad: r.pad, let: r.let, vne: r.vne }], ['horizont'], ['vyska']] });
/** Doska vetroňa: rýchlomer, variometer, výškomer a kompas na ploche, ktorú pripravil model (R = Vetron3D: R.doska = { p, w, h, sklon }, R.v = údaje stroja, R.L = skupina modelu). Vráti Dosku už vloženú do modelu; volať ju cez daj(T, dt), pred zmenou stroja uprac() a R.L.remove(doska.G). */
export function doskaVetrona(R) { const q = R.doska, v = R.v || {}, pr = Math.min(0.078, q.h * 0.44), st = q.w > pr * 4.6 ? 4 : 2, D = new Doska({ stlpce: st, priemer: pr, roztec: pr * 1.13, pristroje: [['rychlost', { pad: v.pad, let: v.let, vne: v.vne }], ['vario', { max: 5 }], ['vyska'], ['kompas']] });
  D.G.rotation.x = -q.sklon; D.G.position.set(q.p[0], q.p[1] + Math.sin(q.sklon) * 0.018, q.p[2] + Math.cos(q.sklon) * 0.018); R.L.add(D.G); return D; }
