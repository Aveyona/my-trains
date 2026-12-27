// Reštauračný vozeň: čašník chodí uličkou, berie objednávky a nosí jedlo od baru k stolom. Keď si hráč sadne k stolu, čašník príde za ním a objednať si môže aj on.
// Hostia sem prichádzajú z ostatných vozňov a po jedle odchádzajú späť, počet ľudí vo vlaku sa tým nemení. Beží len vo vozni, v ktorom hráč je.
import * as THREE from 'three';
import { Builder } from './build.js';
import { sprievodca, obsad } from './modely/vagony/ludia.js';
import { HM } from './modely/vagony/materialy.js';
import { F, okno } from './modely/vagony/spolocne.js';

const R = Math.random, vyber = (L) => L[R() * L.length | 0], BAR = [0.2, 3.1], ULICKA = 0.14, STOLY = [0, 1, 2, 3, 4, 5].map(okno);
/** kde čašník pracuje: bar, ulička, stoly a rozsah uličky; iný vozeň má svoje v t.m.casnik */
const WR = { bar: BAR, ulicka: ULICKA, stoly: STOLY, z0: -10.5, z1: 2.9, pohlad: Math.PI }, miesta = (w) => w && w.t && w.t.m && (w.t.m.casnik || (w.t.m.id === 'WR' ? WR : null));
/** jedálny lístok: názov, farby jedla na tanieri (alebo nápoj v šálke) */
const LISTOK = [['Rezeň so zemiakmi', [0xb8792c, 0xe8d06a]], ['Bryndzové halušky', [0xefe6c8, 0x9a4a28]], ['Kapustnica', [0xb0401c, 0xd86a2a], 1], ['Palacinky', [0xd9a552, 0x6a2a1c]], ['Káva', [0x2a1610], 2], ['Čaj s citrónom', [0xb5651d], 2]];
const PRAZDNY = [null, null];
let MAT = null; const mat = () => MAT || (MAT = new THREE.MeshLambertMaterial({ vertexColors: true }));
/** tanier, hlboký tanier alebo šálka; j = položka lístka, PRAZDNY = čistý tanier */
function jedlo(j) {
  const b = new Builder(), f = j[1], c = 0xfbfaf5; b.rod([0, 0, 0], [0, 0.024, 0], 0.142, c, 26).rod([0, 0.024, 0], [0, 0.034, 0], 0.13, 0xf0eee6, 26); if (!f) return new THREE.Mesh(b.build(), mat());
  if (j[2] === 2) { b.rod([0, 0.034, 0], [0, 0.105, 0], 0.045, c, 18).rod([0, 0.1055, 0], [0, 0.107, 0], 0.038, f[0], 18).box(0.055, 0.07, 0, 0.022, 0.035, 0.01, c); }
  else if (j[2]) b.rod([0, 0.034, 0], [0, 0.062, 0], 0.112, c, 24).rod([0, 0.0622, 0], [0, 0.065, 0], 0.1, f[0], 24).rod([0.03, 0.064, 0.02], [0.03, 0.074, 0.02], 0.02, f[1], 10).rod([-0.04, 0.064, -0.01], [-0.04, 0.073, -0.01], 0.017, f[1], 10);
  else { b.box(-0.025, 0.046, 0, 0.12, 0.022, 0.09, f[0], 0.4); for (let i = 0; i < 6; i++) b.rod([0.05 + (i % 2) * 0.03, 0.034, -0.05 + i * 0.02], [0.05 + (i % 2) * 0.03, 0.062, -0.05 + i * 0.02], 0.017, f[1], 8); b.rod([-0.03, 0.034, 0.075], [-0.03, 0.052, 0.075], 0.024, 0x5f8f3a, 10); }
  b.box(0.165, 0.004, 0, 0.014, 0.004, 0.17, 0xc9cdd0).box(-0.165, 0.004, 0, 0.018, 0.004, 0.17, 0xc9cdd0); return new THREE.Mesh(b.build(), mat());
}

export class Casnik {
  /** h = { vagon, ws() → sedadlo hráča alebo null, app, toast, esc } */
  constructor(h) {
    this.h = h; this.w = null; this.t = 0; const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-casn'; E.hidden = true; E.innerHTML = `<div class="hl"><b>Čo si dáte?</b></div><div class="li">${LISTOK.map((j, i) => `<button type="button" data-i="${i}">${j[0]}</button>`).join('')}<button type="button" data-i="-1">Ďakujem, nič</button></div>`; h.app.append(E);
    E.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) this.objednaj(+b.dataset.i); });
  }
  postav() {
    if (this.G) return; const G = (this.G = sprievodca(HM, { plet: 0xe3b592, vlasy: 0x2c1d14, hore: 0xf4f2ec, dole: 0x18191c, topanky: 0x111111, ciapka: 0, uniforma: 0, prazdne: 1, zastera: 1 })), b = new Builder(); b.rod([0, 0, 0], [0, 0.014, 0], 0.2, 0xb9bec2, 28).rod([0, 0.014, 0], [0, 0.02, 0], 0.185, 0x9aa1a6, 28); this.tacka = new THREE.Group(); this.tacka.add(new THREE.Mesh(b.build(), mat())); this.tacka.position.set(-0.2, 1.2, -0.56); this.tacka.visible = false; this.nese = new THREE.Group(); this.nese.position.y = 0.02; this.tacka.add(this.nese);
    const l = new Builder(); l.box(0, 0, 0, 0.09, 0.012, 0.13, 0xf7f5ee); this.blok = new THREE.Mesh(l.build(), mat()); this.blok.position.set(-0.08, 1.16, -0.33); this.blok.rotation.x = 0.5; this.blok.visible = false; G.add(this.tacka, this.blok);
  }
  vojdi(w) { this.von(); this.postav(); this.w = w; const K = (this.K = miesta(w)); Object.assign(this, { x: K.bar[0], y: F, z: K.bar[1], a: K.pohlad, f: 0, wk: 0, P: [], stav: 'bar', tc: 2 + R() * 4, cak: 0, tH: 20 + R() * 30, uz: null }); this.host = null; w.I.add(this.G); this.G.visible = true; this.h.vagon.casnik = { p: { G: this.G }, get x() { return this.c.x; }, get y() { return this.c.y; }, get z() { return this.c.z; }, c: this }; }
  von() { if (!this.w) return; this.zrusHraca(); if (this.G.parent) this.G.parent.remove(this.G); this.w = null; this.h.vagon.casnik = null; }
  polozka(M, kam) { for (const o of [...kam.children]) { kam.remove(o); o.geometry.dispose(); } if (M) kam.add(M); }
  /** hráč vstal alebo odišiel */
  zrusHraca() { const g = this.host; this.host = null; this.el.hidden = true; if (g && g.tanier.parent) { g.tanier.parent.remove(g.tanier); this.polozka(null, g.tanier); } if (g && this.stav !== 'bar' && this.uloha === g) { this.uloha = null; this.dalej(); } }
  /** hráč si sadol k stolu */
  novyHrac(s) { const T = new THREE.Group(), dz = Math.abs(Math.cos(s.ry)) > 0.5 ? -Math.sign(Math.cos(s.ry)) : 0; T.position.set(s.x, F + 0.757, s.z + dz * 0.42); this.w.I.add(T); this.polozka(jedlo(PRAZDNY), T); this.host = { s, tanier: T, faza: 'caka', x: s.x, z: s.z + dz * 0.62, t: this.t }; }
  objednaj(i) {
    const g = this.host; this.el.hidden = true; if (!g || g.faza !== 'pyta') return; if (i < 0) { g.faza = 'nic'; this.h.toast('<b>Čašník:</b> V poriadku. Keby ste si to rozmysleli, sadnite si k stolu znova.'); } else { g.faza = 'objednal'; g.j = LISTOK[i]; this.h.toast(`<b>Čašník:</b> ${g.j[0]}, hneď to bude.`); } this.blok.visible = true; this.tc = 1.2; this.stav = 'pise';
  }
  // ------------------------------------------------ úlohy čašníka
  chod(z, stav) { this.P = [[this.K.ulicka, Math.max(this.K.z0, Math.min(this.K.z1, this.z))], [this.K.ulicka, z]]; if (stav === 'bar') this.P.push(this.K.bar); this.stav = 'ide'; this.potom = stav; }
  /** čo ďalej, keď je práca hotová */
  dalej() { this.blok.visible = false; this.tacka.visible = false; this.uloha = null; this.chod(this.K.z1 - 0.3, 'bar'); this.tc = 2 + R() * 5; }
  vyberPracu() {
    const V = this.h.vagon, g = this.host; if (g && g.faza === 'caka') { this.uloha = g; return this.chod(g.z, 'pyta'); } if (g && g.faza === 'varia' && this.t > g.t) { this.uloha = g; this.polozka(jedlo(g.j), this.nese); this.tacka.visible = true; return this.chod(g.z, 'nesie'); } if (g && g.faza === 'dojedol') { this.uloha = g; return this.chod(g.z, 'berie'); }
    if (this.uz) { const u = this.uz; if (this.t < u.t) { this.tc = 1.5; return; } this.uz = null; this.uloha = u; this.polozka(jedlo(vyber(LISTOK)), this.nese); this.tacka.visible = true; return this.chod(u.z, 'poloz'); }
    const S = V.sediaci().map((k) => V.lu.sedia[k]).filter((s) => s && s.z < this.K.z1 - 0.3 && s.z > this.K.z0); if (!S.length) { this.tc = 5; return; } const s = vyber(S), z = this.K.stoly.reduce((a, b) => (Math.abs(b - s.z) < Math.abs(a - s.z) ? b : a)); this.uloha = { x: s.x, z, t: 0 }; this.chod(z, 'zapis');
  }
  prisiel() {
    const g = this.uloha, V = this.h; this.stav = this.potom; if (this.stav === 'bar') { this.tc = Math.max(this.tc, 1.5); return; } if (this.stav === 'pyta') { g.faza = 'pyta'; g.t = this.t; this.blok.visible = true; this.el.hidden = false; V.toast(`<b>Čašník:</b> ${vyber(['Dobrý deň, čo si dáte?', 'Vitajte, máte už vybraté?'])}`); this.tc = 45; } else if (this.stav === 'zapis') { this.blok.visible = true; this.tc = 3 + R() * 2.5; } else this.tc = 1.9;
  }
  hotovo() {
    const g = this.uloha; if (this.stav === 'pyta') { if (g) g.faza = 'nic'; this.el.hidden = true; this.h.toast('<b>Čašník:</b> Nechám vás ešte vybrať.'); return this.dalej(); }
    if (this.stav === 'pise') { if (g && g.faza === 'objednal') { g.faza = 'varia'; g.t = this.t + 12 + R() * 6; } return this.dalej(); } if (this.stav === 'zapis') { this.uz = { ...g, t: this.t + 7 + R() * 6 }; return this.dalej(); }
    if (this.stav === 'nesie' && g) { g.faza = 'je'; g.t = this.t + 75; this.polozka(jedlo(g.j), g.tanier); this.h.toast(`<b>Čašník:</b> Nech sa páči, ${g.j[0].toLowerCase()}. ${g.j[2] === 2 ? 'Nech vám chutí.' : 'Dobrú chuť.'}`); } if (this.stav === 'berie' && g) { g.faza = 'nic'; this.h.toast('<b>Čašník:</b> Chutilo vám? Prajem príjemnú cestu.'); } this.dalej();
  }
  /** hostia prichádzajú z ostatných vozňov a odchádzajú späť */
  hostia() {
    const V = this.h.vagon, w = this.w, I = V.K.V.voz.filter((u) => u !== w && u.od && u.od.length && u.hum && !u.lozka?.length), dv = w.dvere || [-11.2, 11.2]; if (V.L.length > 2 || !I.length) return; const von = w.n > w.od.length * (0.35 + R() * 0.5);
    if (von) { const S = V.sediaci(), k = vyber(S), u = vyber(I.filter((q) => q.n < q.od.length)); if (!S.length || !u) return; const q = V.vstan(k, 'odchod'); if (q) q.kam = () => { obsad(u, 1); u.obs = null; }; } else { const u = vyber(I.filter((q) => q.n > 2)); if (!u) return; const n = w.n; V.nastupil(w, dv[R() * 2 | 0], { fl: R() * 2 | 0, host: 1 }); if (w.n > n) { obsad(u, -1); u.obs = null; } }
  }
  krok(dt) {
    const V = this.h.vagon, w = V.W, ok = w && V.od === w && miesta(w) && V.K && V.K.v === w && V.M && V.P && V.P.hotova && w.I.parent; if (!ok) { if (this.w) this.von(); return; } if (this.w !== w) this.vojdi(w); dt = Math.min(dt, 0.1); this.t += dt;
    const s = this.h.ws(), g = this.host; if (g && (!s || Math.hypot(s.x - g.s.x, s.z - g.s.z) > 0.1)) this.zrusHraca(); else if (!g && s && s.z < this.K.z1) this.novyHrac(s); if (g && g.faza === 'je' && this.t > g.t) { g.faza = 'dojedol'; this.polozka(jedlo(PRAZDNY), g.tanier); }
    if ((this.tH -= dt) < 0) { this.tH = 35 + R() * 40; this.hostia(); }
    let ide = 0, ciel = this.a; if (this.stav === 'ide') { const c = this.P[0], dx = c[0] - this.x, dz = c[1] - this.z, d = Math.hypot(dx, dz), H = V.K; const pred = [...V.L.filter((q) => q.p.G.visible && !q.koniec), H.host ? { x: H.x, z: H.z } : s ? null : { x: H.x, z: H.z }].some((q) => { if (!q) return false; const ax = q.x - this.x, az = q.z - this.z, D = Math.hypot(ax, az); return D < 0.72 && Math.abs(q.x - this.K.ulicka) < 0.5 && ax * dx + az * dz > 0.3 * D * d; }); if (pred) this.cak += dt; else this.cak = Math.max(0, this.cak - dt * 0.4);
      if (d < 0.05) { this.P.shift(); if (!this.P.length) this.prisiel(); } else if (!pred || this.cak > 3.5) { const k = Math.min(d, 1.05 * dt); this.x += dx / d * k; this.z += dz / d * k; ciel = Math.atan2(-dx, -dz); ide = 1; } } else { if ((this.tc -= dt) < 0) { if (this.stav === 'bar') this.vyberPracu(); else this.hotovo(); } const u = this.uloha; ciel = this.stav === 'bar' ? this.K.pohlad : u ? (u.x < this.x ? Math.PI / 2 : -Math.PI / 2) : this.a; }
    let d = ciel - this.a; d = Math.atan2(Math.sin(d), Math.cos(d)); this.a += d * Math.min(1, dt * 7); this.wk += (ide - this.wk) * Math.min(1, dt * 7); this.f += dt * 6.2 * ide; const G = this.G, r = G.userData.ruky; G.position.set(this.x, this.y, this.z); G.rotation.set(0, this.a, 0); G.userData.hyb(this.f, this.wk, this.t);
    const klad = ['nesie', 'poloz', 'berie'].includes(this.stav) ? Math.sin(Math.min(1, Math.max(0, (1.9 - this.tc) / 1.9)) * Math.PI) : 0; if (this.tacka.visible) { r[0].rotation.x = 1.2; if (klad > 0) { r[1].rotation.x = 0.1 + klad * 1.15; G.rotation.x = -0.12 * klad; } if (klad && this.tc < 0.9 && this.nese.children.length) this.polozka(null, this.nese); } else if (klad) r[1].rotation.x = 0.1 + klad * 1.15; if (this.blok.visible && !ide) { r[0].rotation.x = 0.95; r[1].rotation.x = 1.0 + Math.sin(this.t * 9) * 0.05; G.userData.hlava.rotation.x = Math.sin(this.t * 0.9) > 0 ? -0.35 : 0; }
  }
}
