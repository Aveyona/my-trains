// Vonkajšie dvere osobných vozňov: v stanici ich otvorí rušňovodič cestujúcim, pešo alebo vo vozni ich otvorí hráč klávesom L. Keď sa vlak pohne, zatvoria sa.
import { latka, polozKridla } from './modely/vagony/dvere-von.js';

const CAS = 1.15; // koľko sekúnd sa dvere otvárajú
export class Dvere {
  /** h = { snd, cam } */
  constructor(h) { this.h = h; this.A = new Set(); this.t = 0; }
  /** má vozeň skutočné dvere? */
  static ma(w) { return !!(w && w.t && w.t.dvv); }
  /** dvere vozňa w na strane s najbližšie k miestu z, najviac do vzdialenosti d; −1 = žiadne */
  static ktore(w, s, z, d = 0.62) { if (!Dvere.ma(w)) return -1; let n = -1; w.t.dvv.forEach((q, i) => { const e = Math.abs(q.z - z); if (q.s === s && e < d) { d = e; n = i; } }); return n; }
  /** dvere, pri ktorých stojí človek vo vozni na mieste x, z */
  static vnutri(w, x, z) { return Math.abs(x) > 0.4 ? Dvere.ktore(w, x < 0 ? -1 : 1, z) : -1; }
  stav(w) { if (!w.vd) { const n = w.t.dvv.length; w.vd = { o: Array(n).fill(0), c: Array(n).fill(0), st: Array(n).fill(-9), man: Array(n).fill(0), x: w.G.position.x, z: w.G.position.z }; } this.A.add(w); return w.vd; }
  otvorene(w, i) { const d = w.vd; return !!d && (d.man[i] > this.t || this.t - d.st[i] < 0.3); }
  /** v tomto snímku majú byť otvorené (stojí v stanici a nastupuje sa) */
  drz(w, i) { this.stav(w).st[i] = this.t; }
  /** dvere z nástupišťa (d = { w, s, z }); vráti, či ich vozeň naozaj má */
  stanica(d) { const i = Dvere.ktore(d.w, d.s, d.z, 1); if (i < 0) return false; this.drz(d.w, i); return true; }
  /** hráč otvorí alebo zatvorí; dlho = o koľko sekúnd sa zatvoria samy, 0 = až keď vlak pôjde */
  prepni(w, i, ano = !this.otvorene(w, i), dlho = 0) { const d = this.stav(w); d.man[i] = ano ? (dlho ? this.t + dlho : 1e9) : 0; if (!ano) d.st[i] = -9; return ano; }
  krok(dt) {
    this.t += dt; const { snd, cam } = this.h; for (const w of this.A) {
      const d = w.vd, p = w.G.position, v = Math.hypot(p.x - d.x, p.z - d.z) / Math.max(dt, 1e-3); d.x = p.x; d.z = p.z; if (v > 0.25 && dt > 0) { d.man.fill(0); d.st.fill(-9); } let zije = 0;
      for (let i = 0; i < d.o.length; i++) { const c = d.man[i] > this.t || this.t - d.st[i] < 0.3 ? 1 : 0; if (c !== d.c[i]) { d.c[i] = c; const l = Math.hypot(p.x - cam.position.x, p.z - cam.position.z); if (l < 45) snd.dvere(c, 0.9 / (1 + l * 0.12)); } d.o[i] = Math.max(0, Math.min(1, d.o[i] + (c ? 1 : -1) * dt / CAS)); if (c || d.o[i] > 0) zije = 1; }
      if (zije) { if (!w.dvM) { w.dvM = latka(w.dvT.material); w.dvM0 = w.dvT.material; } if (w.dvT.material !== w.dvM) { w.dvM0 = w.dvT.material; w.dvM.roughness = w.dvM0.roughness; w.dvM.metalness = w.dvM0.metalness; w.dvT.material = w.dvM; } w.dvM.uD.value.set(d.o[0] || 0, d.o[1] || 0, d.o[2] || 0, d.o[3] || 0); } else if (w.dvM0) w.dvT.material = w.dvM0;
      if (w.dvK) polozKridla(w.dvK, d.o); if (!zije || !w.G.parent) this.A.delete(w); }
  }
}
