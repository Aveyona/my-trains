// Drobné objekty položené v Map editore: lavičky, lampy, tabule, koše a podobne. Úprava: { k, t: 'obj', d: 'objekt', p, q: poradie v PREDMETY, a: otočenie v desatinách stupňa, n: nápis na tabuli }.
// Nový predmet sa pridáva vždy na koniec PREDMETY, lebo v databáze je uložené jeho poradie; počet treba zvýšiť aj v includes/editor.php (MYTN_EDITOR_PREDMETY).
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { textMat } from './world.js';
import { lampy } from './svetla.js';
import { PriKolaji } from './pri-kolaji.js';
import { Zahrady } from './zahrady.js';
import { LetiskoPrvky } from './letisko-prvky.js';

const VRL = 9; // vrstva kamery Letiská v editore (VR.letiska v src/upravy.js)

const DR = 0x8a5a2c, KOV = 0x3a3f43, SIV = 0x8d9296, BET = 0xb4b0a6, SKLO = 0x9fb4bb, MODRA = 0x0d2f6c;
const kvety = (b, w, d, y) => { const F = [0xc93a3a, 0xe2b22e, 0xb05aa8, 0xe8e4da], nx = Math.round(w / 0.13), nz = Math.max(1, Math.round(d / 0.17)); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const h = 0.1 + (i * 7 + j * 5) % 6 * 0.018, x = (i + 0.5) / nx * w - w / 2, z = (j + 0.5) / nz * d - d / 2; b.box(x, y + h / 2, z, 0.12, h, 0.12, (i + j) % 2 ? 0x3f6a2c : 0x51803a, i * 1.3 + j, 0.2); if ((i * 3 + j) % 4) b.box(x, y + h + 0.02, z, 0.075, 0.055, 0.075, F[(i * 5 + j * 3) % 4], i, 0.35); } };
const lavicka = (b, L, operadlo) => { const n = L / 2 - 0.2; for (const z of [-0.14, 0, 0.14]) b.box(0, 0.45, z, L, 0.045, 0.12, DR); for (const x of [-n, n]) b.box(x, 0.2, 0, 0.06, 0.46, 0.38, KOV); if (operadlo) { for (const y of [0.64, 0.8]) b.box(0, y, -0.22, L, 0.11, 0.035, DR, 0, -0.12); for (const x of [-n, n]) b.rod([x, 0.42, -0.17], [x, 0.88, -0.25], 0.025, KOV); } };
const stlpiky = (b, w, h, r = 0.04) => { for (const x of [-w / 2, w / 2]) b.rod([x, -0.3, 0], [x, h, 0], r, 0x4c5358); };
/** n = názov, s = skupina, l × w = pôdorys v metroch (predok je na strane +z), h = výška, f(b) = tvar, sv = miesta svetiel, tab = nápis { w, h, y, z, zadna, stanica } */
export const PREDMETY = [
  { n: 'Lavička s operadlom', s: 'Sedenie', l: 1.8, w: 0.6, h: 0.9, f: (b) => lavicka(b, 1.8, 1) },
  { n: 'Lavička bez operadla', s: 'Sedenie', l: 1.7, w: 0.45, h: 0.5, f: (b) => lavicka(b, 1.7) },
  { n: 'Stôl s lavicami', s: 'Sedenie', l: 1.8, w: 1.6, h: 0.8, f: (b) => { b.box(0, 0.74, 0, 1.8, 0.05, 0.75, DR); for (const z of [-0.65, 0.65]) b.box(0, 0.44, z, 1.8, 0.05, 0.28, DR); for (const x of [-0.65, 0.65]) b.box(x, 0.4, 0, 0.08, 0.06, 1.5, KOV).box(x, 0.35, -0.22, 0.08, 0.76, 0.08, KOV).box(x, 0.35, 0.22, 0.08, 0.76, 0.08, KOV); } },
  { n: 'Prístrešok s lavičkou', s: 'Sedenie', l: 4.2, w: 1.7, h: 2.5, f: (b) => { const g = 0x5b6a70; for (const x of [-1.95, 1.95]) { for (const z of [-0.7, 0.7]) b.rod([x, -0.2, z], [x, 2.35, z], 0.04, g); b.box(x, 1.25, 0, 0.03, 1.8, 1.4, SKLO); } b.box(0, 2.42, 0, 4.3, 0.08, 1.75, 0x3e4a50).box(0, 1.25, -0.7, 3.9, 1.8, 0.03, SKLO).box(0, 0.45, -0.42, 3, 0.05, 0.4, DR); for (const x of [-1.2, 0, 1.2]) b.box(x, 0.2, -0.42, 0.06, 0.46, 0.34, KOV); } },
  { n: 'Lampa na nástupište', s: 'Svetlá', l: 0.4, w: 0.4, h: 4.6, sv: [[0, 4.36, 0.62]], f: (b) => { b.rod([0, -0.3, 0], [0, 4.5, 0], 0.055, 0x5b6468, 8).box(0, 0.12, 0, 0.26, 0.24, 0.26, 0x4c5358).rod([0, 4.45, 0], [0, 4.5, 0.85], 0.03, 0x5b6468).box(0, 4.47, 0.62, 0.24, 0.09, 0.5, 0x4a5054); } },
  { n: 'Lampa s dvoma ramenami', s: 'Svetlá', l: 0.4, w: 0.4, h: 4.6, sv: [[0, 4.36, 0.62], [0, 4.36, -0.62]], f: (b) => { b.rod([0, -0.3, 0], [0, 4.5, 0], 0.055, 0x5b6468, 8).box(0, 0.12, 0, 0.26, 0.24, 0.26, 0x4c5358); for (const s of [1, -1]) b.rod([0, 4.45, 0], [0, 4.5, 0.85 * s], 0.03, 0x5b6468).box(0, 4.47, 0.62 * s, 0.24, 0.09, 0.5, 0x4a5054); } },
  { n: 'Pouličná lampa', s: 'Svetlá', l: 0.4, w: 0.4, h: 6.3, sv: [[0, 6.02, 1.3]], f: (b) => { b.rod([0, -0.3, 0], [0, 6, 0], 0.06, 0x7d8486, 8).rod([0, 6, 0], [0, 6.15, 1.3], 0.035, 0x7d8486).box(0, 6.13, 1.35, 0.22, 0.08, 0.6, 0x4a5054); } },
  { n: 'Parková lampa', s: 'Svetlá', l: 0.35, w: 0.35, h: 3.5, sv: [[0, 3.05, 0]], f: (b) => { b.rod([0, -0.3, 0], [0, 2.9, 0], 0.045, 0x24382c, 8).rod([0, 0, 0], [0, 0.45, 0], 0.085, 0x24382c, 8).rod([0, 2.88, 0], [0, 2.93, 0], 0.17, 0x24382c, 8).rod([0, 2.93, 0], [0, 3.26, 0], 0.13, 0xe8e6dc, 8).rod([0, 3.26, 0], [0, 3.32, 0], 0.2, 0x24382c, 8).rod([0, 3.32, 0], [0, 3.46, 0], 0.05, 0x24382c, 6); } },
  { n: 'Tabuľa s názvom stanice', s: 'Tabule', l: 3.2, w: 0.2, h: 2.95, tab: { w: 3.1, h: 0.58, y: 2.6, z: 0.045, zadna: 1, stanica: 1 }, f: (b) => { stlpiky(b, 2.6, 2.95); b.box(0, 2.6, 0, 3.16, 0.62, 0.07, MODRA); } },
  { n: 'Smerová tabuľa', s: 'Tabule', l: 1.5, w: 0.2, h: 2.5, tab: { w: 1.5, h: 0.36, y: 2.25, z: 0.035, zadna: 1, napis: 'K vlakom' }, f: (b) => { b.rod([0, -0.3, 0], [0, 2.5, 0], 0.04, 0x4c5358).box(0, 2.25, 0, 1.54, 0.4, 0.05, MODRA); } },
  { n: 'Vývesná tabuľa s poriadkom', s: 'Tabule', l: 1.3, w: 0.2, h: 2.1, tab: { w: 1.16, h: 0.2, y: 1.93, z: 0.05, napis: 'Cestovný poriadok' }, f: (b) => { stlpiky(b, 1.24, 2.08, 0.035); b.box(0, 1.42, 0, 1.24, 1.26, 0.07, 0x4c5358).box(0, 1.33, 0.03, 1.12, 0.94, 0.03, 0xf0eee4); for (const x of [-0.28, 0.28]) { b.box(x, 1.7, 0.047, 0.44, 0.06, 0.006, MODRA); for (let i = 0; i < 9; i++) b.box(x, 1.58 - i * 0.08, 0.047, 0.42 - i % 3 * 0.05, 0.022, 0.006, 0x6d7478); } } },
  { n: 'Odpadkový kôš', s: 'Vybavenie', l: 0.5, w: 0.5, h: 0.9, f: (b) => { b.rod([0, -0.05, 0], [0, 0.8, 0], 0.21, 0x2f5a3c, 10).rod([0, 0.8, 0], [0, 0.84, 0], 0.235, 0x25282a, 10); } },
  { n: 'Koše na triedený odpad', s: 'Vybavenie', l: 1.6, w: 0.5, h: 1.1, f: (b) => { [0x2b62a8, 0xd8b01e, 0x2f7a3a].forEach((c, i) => b.box((i - 1) * 0.52, 0.48, 0, 0.48, 0.96, 0.44, 0x565c60).box((i - 1) * 0.52, 0.99, 0, 0.5, 0.1, 0.46, c).box((i - 1) * 0.52, 0.8, 0.222, 0.26, 0.09, 0.01, 0x17191a)); } },
  { n: 'Kontajnery', s: 'Vybavenie', l: 3.9, w: 1.1, h: 1.4, f: (b) => { [0x2f7a3a, 0x2b62a8, 0xd8b01e].forEach((c, i) => b.box((i - 1) * 1.35, 0.65, 0, 1.15, 1.3, 1, c).box((i - 1) * 1.35, 1.34, 0, 1.2, 0.1, 1.05, 0x2b2e30)); } },
  { n: 'Stojan na bicykle', s: 'Vybavenie', l: 2.6, w: 0.9, h: 0.75, f: (b) => { for (let i = 0; i < 4; i++) { const x = (i - 1.5) * 0.8; for (const z of [-0.42, 0.42]) b.rod([x, -0.1, z], [x, 0.72, z], 0.025, 0x9aa2a6); b.rod([x, 0.72, -0.42], [x, 0.72, 0.42], 0.025, 0x9aa2a6).rod([x, 0.35, -0.42], [x, 0.35, 0.42], 0.018, 0x9aa2a6); } } },
  { n: 'Betónový kvetináč', s: 'Vybavenie', l: 1.1, w: 0.5, h: 0.7, f: (b) => { b.box(0, 0.2, 0, 1.1, 0.5, 0.5, BET).box(0, 0.455, 0, 0.98, 0.03, 0.38, 0x3a2b1e); kvety(b, 0.96, 0.36, 0.46); } },
  { n: 'Kvetinový záhon', s: 'Vybavenie', l: 2.6, w: 1.2, h: 0.35, f: (b) => { b.box(0, 0.02, 0, 2.6, 0.2, 1.2, BET).box(0, 0.115, 0, 2.44, 0.03, 1.04, 0x3a2b1e); kvety(b, 2.4, 1, 0.12); } },
  { n: 'Zábradlie, 2 m', s: 'Zábrany', l: 2, w: 0.1, h: 1.05, f: (b) => { for (const x of [-1, 1]) b.rod([x, -0.2, 0], [x, 1.02, 0], 0.03, SIV); for (const y of [0.12, 0.55, 1]) b.rod([-1, y, 0], [1, y, 0], 0.022, SIV, 5); } },
  { n: 'Stĺpik', s: 'Zábrany', l: 0.2, w: 0.2, h: 0.95, f: (b) => { b.rod([0, -0.2, 0], [0, 0.9, 0], 0.06, KOV, 10).rod([0, 0.7, 0], [0, 0.8, 0], 0.063, 0xe8e6dc, 10).rod([0, 0.9, 0], [0, 0.94, 0], 0.04, KOV, 10); } },
  { n: 'Betónová zábrana', s: 'Zábrany', l: 2, w: 0.6, h: 0.86, f: (b) => { const R = [[0.3, -0.1], [0.3, 0.08], [0.14, 0.34], [0.1, 0.86], [-0.1, 0.86], [-0.14, 0.34], [-0.3, 0.08], [-0.3, -0.1]]; for (let i = 1; i < R.length; i++) { const [z, y] = R[i - 1], [e, h] = R[i]; b.quad([-1, y, z], [1, y, z], [1, h, e], [-1, h, e], 0xc3beb1); } for (const s of [1, -1]) for (const [i, j] of [[0, 7], [1, 6], [2, 5]]) { const A = [[s, R[i][1], R[i][0]], [s, R[j][1], R[j][0]], [s, R[j - 1][1], R[j - 1][0]], [s, R[i + 1][1], R[i + 1][0]]]; b.quad(...(s > 0 ? A : A.reverse()), 0xb9b4a7); } } },
  { n: 'Hranica dreva', s: 'Ostatné', l: 2, w: 0.7, h: 1.2, f: (b) => { for (let j = 0; j < 6; j++) for (let i = 0; i < 9 - j % 2; i++) b.rod([(i - 4 + j % 2 / 2) * 0.21, 0.11 + j * 0.18, -0.33], [(i - 4 + j % 2 / 2) * 0.21, 0.11 + j * 0.18, 0.33], 0.1, [0x8b6a45, 0x9c7a52, 0x7a5a3a][(i + j) % 3], 7); for (const x of [-1, 1]) b.box(x, 0.55, 0, 0.07, 1.2, 0.07, 0x5a4530); } },
  { n: 'Palety', s: 'Ostatné', l: 1.2, w: 0.8, h: 0.75, f: (b) => { for (let k = 0; k < 5; k++) { const y = k * 0.145; for (const z of [-0.34, 0, 0.34]) b.box(0, y + 0.06, z, 1.2, 0.09, 0.1, 0x9a7748); for (let i = 0; i < 6; i++) b.box(-0.54 + i * 0.216, y + 0.118, 0, 0.13, 0.022, 0.8, i % 2 ? 0xb08a58 : 0xa67f4d); } } },
];
/** predmet z hry, ktorý sa dá v editore skopírovať: druh v krajine → poradie v PREDMETY */
export const PODLA = { lavicka: 1, pristresok: 3, lampast: 4, lampa: 6, tabula: 8, kos: 11, kontajner: 13, stojan: 14, kvetinac: 15, zabradlie: 17 };
const G0 = new Map(), TM = new Map(), TG = new Map();
/** hotový tvar predmetu so stredom v nule */
export const tvar = (i) => { let g = G0.get(i); if (!g) { const b = new Builder(); PREDMETY[i].f(b); G0.set(i, g = b); } return g; };
const napisMat = (s, w, h) => { const k = s + '|' + w; let m = TM.get(k); if (!m) { if (TM.size > 150) TM.clear(); TM.set(k, m = textMat(s, { bg: '#0d2f6c', h: Math.max(64, Math.round(1024 * h / w)) })); } return m; };
/** tabule s nápisom ako samostatné siete; G = skupina, do ktorej patria */
export function napis(G, i, s, x, y, z, a) {
  const t = PREDMETY[i].tab; if (!t) return; s = s || t.napis || 'Stanica'; const k = t.w + ',' + t.h; if (!TG.has(k)) TG.set(k, new THREE.PlaneGeometry(t.w, t.h));
  for (const o of t.zadna ? [0, Math.PI] : [0]) { const m = new THREE.Mesh(TG.get(k), napisMat(s, t.w, t.h)); m.position.set(x + Math.sin(a + o) * t.z, y + t.y, z + Math.cos(a + o) * t.z); m.rotation.y = a + o; m.userData.spolocne = 1; G.add(m); }
}
/** jeden predmet pre prehľad modelov v administrácii */
export function ukazka(i, mat) { const G = new THREE.Group(); G.add(new THREE.Mesh(tvar(i).build(), mat)); napis(G, i, '', 0, 0, 0, 0); return G; }

const S = 200;
export class Drobne {
  /** zem(x, z) = výška povrchu vrátane nástupíšť alebo null, kým krajina nie je hotová; vrstva = vrstva kamery v editore */
  constructor(scene, net, land, zem, vrstva) { Object.assign(this, { scene, net, land, zem, vrstva }); this.M = new Map(); this.L = []; this.t = 0; this.let = new LetiskoPrvky(scene, net, land, vrstva ? VRL : 0); this.pas = vrstva ? null : new PriKolaji(scene, net, land, zem); this.zahrady = vrstva ? null : new Zahrady(scene, net, land); /* burina, žľaby a podvaly pri koľajach, len v hre */ }
  /** burina a záhrady z nastavení hráča, 0 až 1; objekty položené v Map editore sa nemenia */
  pocet(n) { for (const q of [this.pas, this.zahrady]) if (q && (q.podiel ?? 1) !== n) { q.podiel = n; q.reset(); } }
  reset() { for (const m of this.M.values()) this.zrus(m); this.M.clear(); this.L = []; this.t = 0; }
  zrus(m) { if (!m.G) return; this.land.world.ine.delete(m); this.scene.remove(m.G); m.G.traverse((o) => { if (o.geometry && !o.userData.spolocne) o.geometry.dispose(); }); m.G = null; }
  /** kreslí sa po štvorcoch do vzdialenosti R; výšky sa kontrolujú raz za sekundu, lebo terén aj nástupištia sa načítavajú postupne */
  update(c, R = 700) {
    this.let.update(c);
    if (this.pas) { this.pas.update(c); this.zahrady.update(c); }
    const up = this.land.up; if (!up) return; if (this.gen !== this.net.gen) { this.reset(); this.gen = this.net.gen; } if (!up.O.size && !this.M.size) return;
    const n = performance.now(); if (this.ver === up.verO && n - this.t < 1000) return; this.t = n; this.ver = up.verO; const Q = new Map(); this.L = [];
    for (const u of up.O) { const x = this.net.X(u.p[0]), z = this.net.Z(u.p[1]); if (Math.abs(x - c.x) > R || Math.abs(z - c.z) > R || !PREDMETY[u.q]) continue; const y = this.zem(x, z); if (y === null || y === undefined) continue; const k = Math.floor(x / S) + ',' + Math.floor(z / S); if (!Q.has(k)) Q.set(k, []); Q.get(k).push([u, x, y, z]); }
    for (const [k, m] of this.M) if (!Q.has(k)) { this.zrus(m); this.M.delete(k); }
    for (const [k, L] of Q) { const s = L.map(([u, , y]) => u.k + ':' + Math.round(y * 50)).join(); let m = this.M.get(k); if (!m) this.M.set(k, m = {}); if (m.s !== s) { this.zrus(m); m.s = s; this.postav(m, L); } this.L.push(...m.L); }
  }
  postav(m, L) {
    const G = m.G = new THREE.Group(), b = new Builder(), [, ox, , oz] = L[0], Q = []; m.L = []; G.position.set(ox, 0, oz);
    for (const [u, x, y, z] of L) {
      const P = PREDMETY[u.q], t = tvar(u.q), a = u.a / 1800 * Math.PI, c = Math.cos(a), s = Math.sin(a), X = x - ox, Z = z - oz, { p, n } = t;
      for (let i = 0; i < p.length; i += 3) { b.p.push(X + p[i] * c + p[i + 2] * s, y + p[i + 1], Z - p[i] * s + p[i + 2] * c); b.n.push(n[i] * c + n[i + 2] * s, n[i + 1], -n[i] * s + n[i + 2] * c); b.c.push(t.c[i], t.c[i + 1], t.c[i + 2]); }
      napis(G, u.q, u.n || (P.tab && P.tab.stanica ? u.st : ''), X, y, Z, a);
      for (const [e, h, f] of P.sv || []) { const U = X + e * c + f * s, W = Z - e * s + f * c, r = 9, v = (i, j) => { const q = this.zem(U + ox + i * r, W + oz + j * r); return q === null || q === undefined ? y : q; }; Q.push([U, y + h, W, [v(-1, -1), v(1, -1), v(1, 1), v(-1, 1)]]); }
      m.L.push({ d: 'objekt', q: u.q, k: u.k, x, z, y: y - 0.1, r: Math.max(0.3, Math.hypot(P.l, P.w) / 2), h: P.h + 0.1, a: u.a / 10, n: u.n || '', pts: roh(u.q, x, z, u.a / 10, 0.08) });
    }
    this.land.world.zapisStlpy(m, { zvisle: L.flatMap(([u, x, , z]) => tvar(u.q).zvisle.length || PREDMETY[u.q].sv ? [[x, z]] : []) }, (x, z) => [x, z]);
    const o = new THREE.Mesh(b.build(), this.land.deckM); o.castShadow = o.receiveShadow = true; G.add(o); if (Q.length) G.add(lampy(Q)); if (this.vrstva) G.traverse((q) => q.layers.set(this.vrstva)); this.scene.add(G);
  }
}
/** rohy pôdorysu predmetu i na mieste x, z s otočením a v stupňoch */
export function roh(i, x, z, a, okraj = 0) { const P = PREDMETY[i], u = a / 180 * Math.PI, c = Math.cos(u), s = Math.sin(u), l = P.l / 2 + okraj, w = P.w / 2 + okraj; return [[-l, -w], [l, -w], [l, w], [-l, w]].map(([e, f]) => [x + e * c + f * s, z - e * s + f * c]); }
