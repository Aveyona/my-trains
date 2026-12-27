// Vonkajšie dvere osobných vozňov: v stanici ich otvorí rušňovodič cestujúcim, pešo alebo vo vozni ich otvorí hráč klávesom L. Keď sa vlak pohne, zatvoria sa.
import * as THREE from 'three';
import { latka, polozKridla, HD } from './modely/vagony/dvere-von.js';
import { poloz, HORE } from './modely/vagony/plosina.js';
import { tlDnu } from './modely/vagony/dvere-jed.js';

const NULA = Array(8).fill(0), CAS = 1.15, CASP = 6.5; // koľko sekúnd sa otvárajú dvere a spúšťa plošina
export class Dvere {
  /** h = { snd, cam, zem(x, z, y) = výška nástupišťa alebo zeme } */
  constructor(h) { this.h = h; this.A = new Set(); this.t = 0; }
  /** má vozeň skutočné dvere? */
  static ma(w) { return !!(w && w.t && w.t.dvv); }
  /** vozeň alebo diel jednotky s dverami: { w, f }, f = −1, keď je diel v telese otočený. o = vozeň, { G } alebo teleso jednotky */
  static diel(o) { if (!o) return null; if (o.t) return o.t.dvv ? { w: o, f: 1 } : null; const G = o.isObject3D ? o : o.G; if (!G) return null; if (G.userData.dvj) return { w: G.userData.dvj, f: 1 }; const g = G.children.find((q) => q.userData.dvj); return g ? { w: g.userData.dvj, f: Math.abs(g.rotation.y) > 1 ? -1 : 1 } : null; }
  /** dvere na strane s najbližšie k miestu z, najviac do vzdialenosti d: { w, i, z = ich stred } alebo null */
  static kde(o, s, z, d = 0.62) { const D = Dvere.diel(o); if (!D) return null; let n = -1; D.w.t.dvv.forEach((q, i) => { const e = Math.max(0, Math.abs(q.z * D.f - z) - (q.hw ? q.hw - 0.41 : 0)); if (q.s * D.f === s && e < d) { d = e; n = i; } }); return n < 0 ? null : { w: D.w, i: n, f: D.f, z: D.w.t.dvv[n].z * D.f }; }
  /** dvere, pri ktorých stojí človek vo vozni na mieste x, z; vys = výška podlahy, na poschodí dvere nie sú */
  static vnutri(o, x, z, vys) { if (Math.abs(x) <= 0.4) return null; const k = Dvere.kde(o, x < 0 ? -1 : 1, z, 0.85); return k && k.w.t.dvd.jed && vys > k.w.t.dvd.F + 0.3 ? null : k; }
  /** vedie miesto x, z otvorenými dverami von? */
  static von(o, x, z, vys) { const a = Math.abs(x); if (a < 0.8 || a > 1.8) return false; const k = Dvere.vnutri(o, x, z, vys); return !!(k && k.w.vd && k.w.vd.o[k.i] > 0.8 && (!k.w.t.dvv[k.i].pl || k.w.vd.pl[k.i] > 0.45) && Math.abs(z - k.z) < (k.w.t.dvv[k.i].hw || k.w.t.dvd.hw || HD[k.w.t.dvd.typ]) - 0.15); }
  /** miesto tlačidla dverí k: vo vozni v jeho súradniciach, alebo zvonku vo svete */
  static tlDnu(k) { const q = k.w.t.dvv[k.i], D = k.w.t.dvd, ot = D.ot || 1, p = q.ti || tlDnu(D, q.s * ot, q.z * ot).map((v, j) => (j === 1 ? v : v * ot)); return new THREE.Vector3(p[0] * k.f, p[1], p[2] * k.f); }
  static tlVon(k) { const { p, z } = k.w.t.dvv[k.i].tv; k.w.G.updateMatrixWorld(true); return k.w.G.localToWorld(new THREE.Vector3(p[0], p[1], p[2] + z * (k.w.vd ? k.w.vd.o[k.i] : 0))); }
  /** prvé tlačidlo, na ktoré mieri lúč z kamery cam cez bod nx, ny obrazovky */
  static mieri(cam, nx, ny, p) { cam.updateMatrixWorld(); const d = new THREE.Vector3(nx, ny, 0.5).unproject(cam).sub(cam.position).normalize(), v = p.clone().sub(cam.position), l = v.length(); return l < 3.2 && v.dot(d) > 0 && d.multiplyScalar(v.dot(d)).distanceTo(v) < 0.13; }
  stav(w) { if (!w.vd) { const n = w.t.dvv.length; w.vd = { o: Array(n).fill(0), c: Array(n).fill(0), st: Array(n).fill(-9), rem: Array(n).fill(-9), ide: 0, man: Array(n).fill(0), pl: Array(n).fill(0), py: [], pi: 0, ur: Array(n).fill(1) /* kam má plošina ísť: 1 dole, HORE k podlahe */, drzi: Array(n).fill(0) /* nastupuje vozičkár */, x: 0, z: 0 }; } if (!this.A.has(w)) { /* od posledného otvorenia mohol vlak odísť inam */ const e = w.G.matrixWorld.elements; w.vd.x = e[12]; w.vd.z = e[14]; w.vd.ide = 0; this.A.add(w); } return w.vd; }
  otvorene(w, i) { const d = w.vd; return !!d && (d.man[i] > this.t || this.t - d.st[i] < 0.3 || (this.t - d.rem[i] < 0.3 && d.ide < 0.6)); }
  /** v tomto snímku majú byť otvorené (stojí v stanici a nastupuje sa) */
  drz(w, i) { this.stav(w).st[i] = this.t; }
  /** dvere z nástupišťa (d = { w, s, z }); vráti, či ich vozeň naozaj má */
  stanica(d) { const k = Dvere.kde(d.w, d.s, d.z, 1); if (!k) return false; this.drz(k.w, k.i); return true; }
  /** hráč otvorí alebo zatvorí; dlho = o koľko sekúnd sa zatvoria samy, 0 = až keď vlak pôjde */
  prepni(w, i, ano = !this.otvorene(w, i), dlho = 0) { const d = this.stav(w); d.man[i] = ano ? (dlho ? this.t + dlho : 1e9) : 0; d.rem[i] = -9; if (!ano) d.st[i] = -9; if (this.zasah) this.zasah(w, i, ano, dlho); return ano; }
  /** plošinu dverí i poslať hore k podlahe (h = 1) alebo dole; ostatným hráčom ide ako ďalšie číslo za dverami */
  uroven(w, i, h) { this.stav(w).ur[i] = h ? HORE : 1; if (this.zasah) this.zasah(w, w.t.dvv.length + w.t.dvv.slice(0, i).filter((q) => q.pl).length, h, 0); }
  /** číslo i z iného hráča patrí plošine? Vráti číslo jej dverí alebo −1 */
  static plos(w, i) { const D = w.t.dvv; let k = i - D.length; return k < 0 ? -1 : D.findIndex((q) => q.pl && k-- === 0); }
  /** dvere otvoril (c = 1) alebo zatvoril iný hráč, volá sa každý snímok (dvere-online.js) */
  cudzie(w, i, c) { const d = this.stav(w), pl = Dvere.plos(w, i); if (pl >= 0) { d.ur[pl] = c ? HORE : 1; return; } d.man[i] = 0; d.rem[i] = c ? this.t : -9; }
  /** plošina i vozňa w sa po otvorení dverí vysunie a spustí, pred zatvorením sa zloží */
  plosina(w, i, c, dt) {
    const d = w.vd, dole = c && d.o[i] >= 1 && !(d.man[i] > 0 && d.man[i] < 1e8), p = d.pl[i], kam = dole ? d.ur[i] : 0; if (!p && !dole) return;
    if (!p) { /* miesto, kam dosadne: najvyšší bod pod doskou */ const q = w.t.dvv[i]; w.G.updateMatrixWorld(true); let y = null; for (const x of [1.75, 2.15, 2.6]) for (const z of [-0.9, -0.15]) { const b = w.G.localToWorld(new THREE.Vector3(q.s * x, 0, q.z + z)), h = this.h.zem ? this.h.zem(b.x, b.z, b.y + 1.2) : null; if (h !== null && h !== undefined) { b.y = h; const l = w.G.worldToLocal(b).y; if (y === null || l > y) y = l; } } d.py[i] = Math.max(-0.35, Math.min(1.2, y ?? 0.2)); }
    { const k = dt / CASP * (d.ide > 0 ? 6 : 1); d.pl[i] = p < kam ? Math.min(kam, p + k) : Math.max(kam, p - k); }
    if (d.pl[i] !== p && (d.pi -= dt) <= 0) { d.pi = 0.9; const e = w.G.matrixWorld.elements, { snd, cam } = this.h, l = Math.hypot(e[12] - cam.position.x, e[14] - cam.position.z); if (l < 40 && snd.beep) snd.beep(1150, 0.16, 0.05 / (1 + l * 0.12)); }
  }
  /** rušňovodič chce ísť: vysunuté plošiny sa zložia a dvere zatvoria; vráti, či ešte treba počkať */
  sklop(voz) { let n = 0; for (const w of voz) if (w.vd && w.vd.pl) w.vd.pl.forEach((p, i) => { if (!w.t.dvv[i].pl || !(p > 0 || w.vd.o[i] > 0)) return; n++; if (w.vd.drzi[i]) return; if (this.otvorene(w, i)) this.prepni(w, i, false); }); return n > 0; }
  krok(dt) {
    this.t += dt; const { snd, cam } = this.h, E = this.h.vnutri && this.h.vnutri(); if (E) { const D = Dvere.diel(E.G), L = E.C.dvk && E.C.dvk[E.C.sek || 0]; if (D && L) polozKridla(L, D.w.vd ? D.w.vd.o : NULA); } /* jednotka, v ktorej hráč stojí */
    for (const w of this.A) {
      const d = w.vd, e = w.G.matrixWorld.elements, p = { x: e[12], z: e[14] }, v = Math.hypot(p.x - d.x, p.z - d.z) / Math.max(dt, 1e-3); d.x = p.x; d.z = p.z; d.ide = v > 0.25 ? d.ide + dt : 0; if (v > 0.25 && dt > 0) { d.man.fill(0); d.st.fill(-9); } let zije = 0;
      for (let i = 0; i < d.o.length; i++) { const ot = this.otvorene(w, i); if (w.t.dvv[i].pl) this.plosina(w, i, ot, dt); const c = ot || d.pl[i] > 0 ? 1 : 0; if (c !== d.c[i]) { d.c[i] = c; const l = Math.hypot(p.x - cam.position.x, p.z - cam.position.z); if (l < 45) snd.dvere(c, 0.9 / (1 + l * 0.12)); } d.o[i] = Math.max(0, Math.min(1, d.o[i] + (c ? 1 : -1) * dt / CAS)); if (c || d.o[i] > 0) zije = 1; }
      if (zije) { if (!w.dvM) { w.dvM = latka(w.dvT.material, w.t.dvd.X); w.dvM0 = w.dvT.material; } if (w.dvT.material !== w.dvM) { w.dvM0 = w.dvT.material; w.dvM.roughness = w.dvM0.roughness; w.dvM.metalness = w.dvM0.metalness; w.dvT.material = w.dvM; } w.dvM.uD.value.set(d.o); } else if (w.dvM0) w.dvT.material = w.dvM0;
      for (const L of [w.plG, w.plI]) if (L) poloz(L, d.pl, d.py); if (w.dvK) polozKridla(w.dvK, d.o); if (!zije || !w.G.parent) this.A.delete(w); }
  }
}
