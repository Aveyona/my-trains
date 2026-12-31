// Cudzia ciacha (misia hpbs1, data/misie-sklad-pb.json): naložený vlak stojí v noci v sklade dreva v Považskej Bystrici. Hráč vystúpi, svieti si baterkou na čelá kmeňov a porovnáva vyrazenú ciachu s dokladom.
// Kým nenájde tri falošné, vlak sa nepohne. Čakanie sa nepočíta ako meškanie. Miesta sú čelá kôp južne od koľají z údajov skladu, falošné ciachy sú zakaždým inde.
import * as THREE from 'three';
import { D } from './modely/stavby/udaje-sklad-dreva-pb.js';

const KLUC = 'mytn-ciacha', ID = 'hpbs1', PRAVA = 'PB 1147', ZLE = ['PB 1174', 'PB 1141', 'PR 1147', 'PB 7147', 'RB 1147'], KOLKO = 8, FALOSNYCH = 3, DOSAH = 2.6, POMOC = 25, VEDUCI = 'Vedúci skladu';
const zamiesaj = (L) => { L = [...L]; for (let i = L.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [L[i], L[j]] = [L[j], L[i]]; } return L; };
const [C, S] = D.os;

/** čelá kôp, ku ktorým sa dá prísť: [u, v, nu, nv] = bod na čele a smer od neho, v metroch v osiach skladu; od rušňa (u −125) po ďalšie */
export function miesta(n = KOLKO) {
  const vnutri = (u, v, m) => D.k.some(([a, b, L, l, r]) => { const c = Math.cos(r), s = Math.sin(r), x = (u - a) * c + (v - b) * s, z = -(u - a) * s + (v - b) * c; return Math.abs(x) < L / 2 + m && Math.abs(z) < l / 2 + m; }), O = [];
  for (const [u, v, , l, r] of D.k) { if (v < 3) continue; for (const q of [1, -1]) { const nu = -Math.sin(r) * q, nv = Math.cos(r) * q, a = u + nu * l / 2, b = v + nv * l / 2; if (!vnutri(a + nu * 1.4, b + nv * 1.4, 0.4)) { O.push([a, b, nu, nv]); break; } } }
  return O.sort((a, b) => Math.hypot(a[0] + 125, a[1]) - Math.hypot(b[0] + 125, b[1])).slice(0, n);
}
/** čelo kmeňa s vyrazenou ciachou */
function celo(text) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const p = c.getContext('2d'); p.fillStyle = '#c69a62'; p.beginPath(); p.arc(64, 64, 63, 0, 7); p.fill(); p.strokeStyle = 'rgba(110,70,35,.45)'; for (let r = 8; r < 60; r += 7) { p.beginPath(); p.arc(62, 66, r, 0, 7); p.stroke(); }
  p.strokeStyle = p.fillStyle = '#24170c'; p.lineWidth = 3; p.strokeRect(18, 40, 92, 48); p.textAlign = 'center'; p.textBaseline = 'middle'; const [a, b] = text.split(' '); p.font = '700 24px sans-serif'; p.fillText(a, 64, 54); p.fillText(b, 64, 76); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export class SkladMisia {
  /** h = { S, online(), scene, net, zem(x, z, y), look, peso(), volby, snd, toast, radio(kto, text), ine() = beží iný postup, noc() } */
  constructor(h) { this.h = h; this.id = 0; this.f = ''; this.t = 0; this.T = 0; }
  get m() { const o = this.h.online(), c = o && o.cp, m = c && !c.hotovo && c.misia; return this.h.S.online && m && m.vl === ID ? m : null; }
  /** ciachy ešte nie sú skontrolované, vlak nesmie odísť */
  get drzi() { return !!this.id && this.f !== 'jazda'; }
  uloz() { try { sessionStorage.setItem(KLUC, JSON.stringify({ id: this.id, f: this.f, L: this.g ? this.L.map((q) => [q.text, q.zla ? 1 : 0, q.hot ? 1 : 0]) : this.zL })); } catch { /* bez úložiska sa po obnovení stránky hľadá znova */ } }
  zacni(m) { this.zrus(); let z = null; try { z = JSON.parse(sessionStorage.getItem(KLUC)); } catch { /* nič */ } const c = this.h.online().cp; Object.assign(this, { id: m.id, T: 0, tV: 0, chodi: 0, naj: 1e9, uvod: 0 }); this.f = (z && z.id === m.id && z.f === 'jazda') || c.i > 1 || this.h.S.dist > 30 ? 'jazda' : 'hladaj'; this.zL = null; if (this.f !== 'jazda' && z && z.id === m.id && Array.isArray(z.L) && z.L.length === miesta().length) { this.zL = z.L; if (z.f === 'pokyn') this.f = 'pokyn'; } this.uloz(); }
  zrus() { this.uprac(); this.id = 0; this.f = ''; if (this.h.volby.je('sklad')) this.h.volby.ukaz('sklad', null); }
  uprac() { if (!this.g) return; this.h.scene.remove(this.g); this.g.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); this.g = null; this.L = []; }
  /** osi skladu → svet */
  svet(u, v) { const { net } = this.h; return [net.X(D.p[0]) + u * C - v * S, net.Z(D.p[1]) + u * S + v * C]; }
  postav() {
    const M = miesta(), F = new Set(zamiesaj(M.map((_, i) => i)).slice(0, FALOSNYCH)), Z = zamiesaj(ZLE), g = (this.g = new THREE.Group()), kruh = new THREE.CircleGeometry(0.34, 22); let z = 0;
    this.L = M.map(([u, v, nu, nv], i) => { const [x, y] = this.svet(u, v), n = [nu * C - nv * S, nu * S + nv * C], ul = this.zL && this.zL[i], zla = ul ? !!ul[1] : F.has(i), text = ul ? ul[0] : zla ? Z[z++] : PRAVA, mat = new THREE.MeshBasicMaterial({ map: celo(text), color: 0x000000 }), o = new THREE.Mesh(kruh, mat), Y = this.h.zem(x + n[0], y + n[1], this.h.net.yNear(x, y, 80) ?? 0); o.position.set(x + n[0] * 0.06, Y + 1.25, y + n[1] * 0.06); o.rotation.y = Math.atan2(n[0], n[1]); g.add(o); return { o, mat, text, zla, hot: ul ? ul[2] : 0, x: x + n[0] * 1.5, z: y + n[1] * 1.5, a: Math.atan2(n[0], n[1]), y: Y }; });
    const T = 32, B = new Uint8Array(T * T * 4); for (let i = 0; i < T * T; i++) { const r = Math.hypot(i % T - 15.5, (i / T | 0) - 15.5) / 15.5, k = Math.max(0, 1 - r) ** 1.6 * 190; B.set([k, k * 0.93, k * 0.74, 255], i * 4); } const t = new THREE.DataTexture(B, T, T); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
    this.sv = new THREE.Mesh(new THREE.CircleGeometry(1, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: t, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); this.sv.renderOrder = 3; this.sv.visible = false; g.add(this.sv); this.h.scene.add(g); this.uloz();
  }
  krok(dt) {
    const m = this.m; if (!m) { if (this.id) this.zrus(); return; } if (this.id !== m.id) this.zacni(m); if (this.f === 'jazda') { if (this.g) this.uprac(); return; } const { S: A, volby } = this.h; this.T += dt; if (!this.g) { if (!this.h.net.raw) return; this.postav(); }
    if (this.h.ine()) { if (volby.je('sklad')) volby.ukaz('sklad', null); return; } this.stoj(dt); this.svieti(); if ((this.t += dt) < 0.25) return; const d = this.t; this.t = 0; if (Math.abs(A.v) > 1) return; this.panel(d);
  }
  stoj(dt) { const { S: A, toast } = this.h, c = this.h.online().cp; if (Math.abs(A.v) > 1) return; if (A.power > 0) { A.power = 0; A.tract = 0; if (this.T > this.tV) { this.tV = this.T + 6; toast('Vedúci skladu ešte nedal súhlas. <b>Najprv nájdi falošné ciachy.</b>', 'bad'); } } A.v = 0; if (c && Date.now() > c.body[0].od) c.kriz = Math.min(18e5, (c.kriz || 0) + dt * 1000); }
  /** baterka: kruh svetla na zemi a osvetlené čelo, na ktoré sa hráč pozerá */
  svieti() {
    const P = this.h.peso(), von = P.on && !P.vo, y = this.h.look.yaw, sx = -Math.sin(y), sz = -Math.cos(y), den = this.h.noc() ? 0 : 0.8; this.sv.visible = von && !den; if (this.sv.visible) { const x = P.x + sx * 2.4, z = P.z + sz * 2.4; this.sv.position.set(x, this.h.zem(x, z, P.y) + 0.07, z); this.sv.scale.setScalar(1.7); }
    for (const q of this.L) { let k = den; if (von) { const dx = q.o.position.x - P.x, dz = q.o.position.z - P.z, l = Math.hypot(dx, dz), c = (dx * sx + dz * sz) / (l || 1); k = Math.max(k, Math.max(0, 1 - l / 9) * Math.max(0, Math.min(1, (c - 0.6) * 3.3))); } q.mat.color.setScalar(Math.max(0.05, k)); }
  }
  panel(d) {
    const { volby, snd, toast, radio } = this.h, P = this.h.peso(), von = P.on && !P.vo, n = this.L.filter((q) => q.hot && q.zla).length, E = (text, V) => volby.ukaz('sklad', { nadpis: 'Cudzia ciacha', pod: `${n} z ${FALOSNYCH}`, text: `<b>Teraz:</b> ${text}`, volby: V });
    if (!this.uvod) { this.uvod = 1; snd.radio(0.6); radio(VEDUCI, `Dobrý večer. Medzi mojimi kmeňmi sú tri cudzie, niekto na ne vyrazil falošnú ciachu. V doklade je ${PRAVA}. Zoberte baterku a nájdite ich, ja zatiaľ zavolám políciu.`); }
    if (this.f === 'pokyn') return E(von ? 'Falošné kmene ostanú naložené ako návnada. Vráť sa do rušňa.' : 'Potvrď odchod a vyraz do Trenčianskej Teplej.', [von ? { t: 'Nastúpiť do rušňa', main: 1, f: () => P.dnu() } : { t: 'Potvrdiť odchod', main: 1, f: () => this.odchod() }]);
    let b = null, l = 1e9; for (const q of this.L) { if (q.hot) continue; const r = von ? Math.hypot(q.x - P.x, q.z - P.z) : 0; if (r < l) { l = r; b = q; } } if (!von) return E(`V doklade je ciacha <b>${PRAVA}</b>. Vystúp z rušňa a prezri čelá kmeňov.`, [{ t: 'Vystúpiť s baterkou', main: 1, f: () => this.presun(b, 5) }]);
    if (l < DOSAH) { const ok = (zla) => { if (b.hot) return; if (zla !== b.zla) { snd.beep(300, 0.2); toast(zla ? 'Táto ciacha <b>sedí s dokladom</b>. Prečítaj ju znova.' : 'Táto ciacha <b>s dokladom nesedí</b>. Pozri sa na ňu znova.', 'bad'); return; } b.hot = 1; this.chodi = 0; snd.beep(zla ? 990 : 880, 0.12); if (zla && this.L.filter((q) => q.hot && q.zla).length >= FALOSNYCH) { this.f = 'pokyn'; radio(VEDUCI, 'To sú ony. Nechajte ich naložené, nech si falšovateľ myslí, že nič nevieme. Kto sa na ne bude pýtať, ten ich označil.'); } this.uloz(); this.t = 1; }; return E(`Na kmeni je <b>${b.text}</b>, v doklade <b>${PRAVA}</b>.`, [{ t: 'Sedí s dokladom', f: () => ok(false) }, { t: 'Je falošná', f: () => ok(true) }]); }
    this.chodi += d; const u = Math.atan2(-(b.x - P.x), -(b.z - P.z)) - this.h.look.yaw, a = Math.atan2(Math.sin(u), Math.cos(u)), kam = Math.abs(a) < 0.5 ? 'pred tebou' : Math.abs(a) > 2.5 ? 'za tebou' : a > 0 ? 'vľavo' : 'vpravo';
    E(`V doklade je <b>${PRAVA}</b>. Ďalšia hromada je ${l < 8 ? 'hneď' : l < 25 ? 'kúsok' : 'ďalej'} ${kam}.`, this.chodi > POMOC ? [{ t: 'Presunúť ma k hromade', f: () => this.presun(b, 0) }] : []);
  }
  presun(q, o) { const b = 0.9 /* nabok, aby postava ciachu nezakrývala */, x = q.x + Math.sin(q.a) * o + Math.cos(q.a) * b, z = q.z + Math.cos(q.a) * o - Math.sin(q.a) * b; this.h.peso().obnov(x, z, this.h.zem(x, z, q.y), q.a); this.chodi = 0; this.t = 1; }
  odchod() { if (this.f !== 'pokyn') return; this.f = 'jazda'; this.uloz(); this.h.volby.ukaz('sklad', null); this.h.snd.beep(990, 0.2); this.uprac(); }
  /** pokyn do riadku „Teraz“ */
  navod() { if (!this.drzi || !this.m) return null; return this.f === 'pokyn' ? { t: 'Vráť sa do rušňa a ťukni na Potvrdiť odchod.', p: 'Falošné kmene ostanú naložené ako návnada.' } : { t: 'Vystúp a nájdi tri falošné ciachy.', p: `V doklade je ${PRAVA}. Čakanie sa nepočíta ako meškanie.` }; }
}
