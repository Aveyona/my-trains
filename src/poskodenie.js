// Stopy po zrážke a jazde: krv, špina a prasklina na čelnom skle, prach na karosérii. V jazde online stav ukladá server, vo voľnej jazde prehliadač.
import { zlozRohy } from './narazniky.js';
import T from '../data/poskodenie.json';
import { opotrebenie } from './moje.js';
import { KONTROLA, ZNECIST, SKLO, KRV, PREDOK } from './stav.js';
import { predok } from './predok.js';

const HNEDA = [0.66, 0.6, 0.52], STUPNE = 6;
export class Poskodenie {
  /** h = { S, store, toast, rusen() → kód, meno(), online() → vlak jazdí online, api(telo), prijmi(vozidlo), loco(), dlzka(), vlak() } */
  constructor(h) { this.h = h; this.L = h.store.get('poskodenie', {}) || {}; this.t = 0; this.M = new Map(); this.v0 = null; }
  /** stopy na rušni: { krv, spina, sklo } od 0 do 1, spolu zo servera aj z voľnej jazdy */
  stav(id = this.h.rusen()) { const o = opotrebenie(id), l = this.L[id] || [0, 0, 0, 0], q = (i, k) => Math.min(1, Math.max(o[i] || 0, l[k]) / 1e4); return { krv: q(KRV, 0), spina: q(ZNECIST, 1), sklo: q(SKLO, 2), predok: q(PREDOK, 3) }; }
  /** rušne znečistené vo voľnej jazde, čistia sa zadarmo */
  volne() { return Object.keys(this.L).filter((k) => this.L[k].some((x) => x > 0)); }
  vycisti(id) { delete this.L[id]; this.h.store.set('poskodenie', this.L); this.t = 0; }
  /** co = druh zvieraťa, vozidla alebo clovek; v = rýchlosť v m/s */
  zrazka(co, v) {
    const p = T[co], h = this.h; if (!Array.isArray(p) || this.T - (this.z || -9) < 5) return; this.z = this.T; const id = h.rusen(), k = Math.max(0.2, Math.min(1, v * 3.6 / 90)), sam = () => { const l = this.L[id] || []; this.L[id] = [0, 1, 2, 6].map((j, i) => Math.round(Math.min(1e4, (l[i] || 0) + p[j] * k))); h.store.set('poskodenie', this.L); };
    this.umyte = 0; this.uR = id; this.zotrel(id); this.t = 0; if (!h.online()) return sam(); // hneď vidno odhad, potom platí stav zo servera
    const o = [...opotrebenie(id)]; [[KRV, 0], [ZNECIST, 1], [SKLO, 2], [PREDOK, 6]].forEach(([i, n]) => { o[i] = Math.min(1e4, (o[i] || 0) + p[n] * k); }); this.odhad = { id, o }; h.api({ akcia: 'poskod', rus: id, co, v: Math.round(v * 3.6) }).then((r) => { this.odhad = null; if (r && r.vozidlo) h.prijmi(r.vozidlo); else sam(); }).catch(() => { this.odhad = null; sam(); }).finally(() => { this.t = 0; });
    setTimeout(() => h.toast(`<b>${h.meno()}</b> potrebuje kontrolu a čistenie. V depe pri stanici je to za polovicu, v depe v menu hneď.`, ''), 9000);
  }
  zotrel(id) { const Z = this.h.store.get('zotrete', {}) || {}; if ((Z[id] || 0) === this.umyte) return; if (this.umyte) Z[id] = this.umyte; else delete Z[id]; this.h.store.set('zotrete', Z); }
  get T() { return performance.now() / 1000; }
  krok(dt, stier) {
    const rus = this.h.rusen(), rez = stier.ost > 0 ? 2 : this.h.S.stier || 0; if (this.uR !== rus) { this.uR = rus; this.umyte = (this.h.store.get('zotrete', {}) || {})[rus] || 0; }
    if (rez && (this.umyte || 0) < 1) { this.umyte = Math.min(1, (this.umyte || 0) + dt * (stier.ost > 0 ? 1 / 7 : (rez > 1 ? 2 : 1) * (0.016 + 0.05 * Math.min(1, Math.max(stier.mokro || 0, stier.zas || 0) * 1.5)))); if (this.umyte === 1) this.zotrel(rus); } // nasucho pol minúty až minúta, v daždi a s ostrekovačom rýchlo; mimo záberu stierača ostane špina do čistenia v depe
    const u = stier.u, ci = this.ci || (this.ci = { krv: 0, spina: 0, sklo: 0, prach: 0 }); u.uK.value = ci.krv; u.uZ.value = Math.min(1, ci.spina + ci.prach * 0.3); u.uC.value = ci.sklo; u.uU.value = this.umyte || 0; if ((this.t -= dt) > 0) return; this.t = 0.6;
    const id = this.h.rusen(), s = this.stav(id), O = this.odhad && this.odhad.id === id ? this.odhad.o : null; if (O) { s.krv = Math.max(s.krv, O[KRV] / 1e4); s.spina = Math.max(s.spina, O[ZNECIST] / 1e4); s.sklo = Math.max(s.sklo, O[SKLO] / 1e4); s.predok = Math.max(s.predok, O[PREDOK] / 1e4); } Object.assign(ci, s, { prach: (opotrebenie(id)[5] || 0) / 1e4 }); this.karoserie(id); predok(this.h.loco(), this.h.dlzka(), s.predok); this.kod = Math.round(s.predok * 100) * 10 + (this.h.loco().body.userData.prach || 0);
    if (this.h.S.run && this.v0 !== id) { this.v0 = id; const o = opotrebenie(id); if (this.h.online() && (o[KONTROLA] >= 1e4 || o[ZNECIST] > 0)) this.h.toast(`<b>${this.h.meno()}</b> čaká na ${o[ZNECIST] > 0 ? 'čistenie po zrážke' : 'kontrolu'}. Kým ju neurobíš, opotrebúva sa rýchlejšie.`, ''); } else if (!this.h.S.run) this.v0 = null;
  }
  // ---------------------------------------------------------------- prach na karosérii
  karoserie(id) { const L = this.h.loco(), V = this.h.vlak(), o = opotrebenie(id), st = (q) => Math.round(Math.min(1, (q[5] || 0) / 1e4 * 0.8 + (q[4] || 0) / 1e4 * 0.35) * STUPNE); for (const B of [L.body, L.par && L.par.body, ...[(L.par && L.par.stred) || []].flat().map((m) => m.body)]) if (B) this.zaspin(B, st(o)); for (const w of V.voz) if (w.G && w.t && w.t.telo) this.zaspin(w.G, st(opotrebenie(w.t.m.id)), w.t.telo); }
  /** predok a prach na rušni iného hráča; kod = číslo z online údajov */
  cudzi(L, len, kod) { if (L.stopy === kod) return; L.stopy = kod; for (const B of [L.body, L.par && L.par.body]) if (B) this.zaspin(B, kod % 10); predok(L, len, Math.floor(kod / 10) / 100); }
  zaspin(B, k, telo) {
    if (B.userData.prach === k && this.M.has(B.uuid)) return; if (!k && !B.userData.prach) return; B.userData.prach = k; this.M.set(B.uuid, 1); zlozRohy(B); B.traverse((m) => {
      if (!m.isMesh || m.userData.roh || (telo && m.geometry !== telo) || m.userData.nalepka) return; const c = m.userData.cisty || m.material; if (Array.isArray(c) || c.isMeshBasicMaterial || c.isShaderMaterial || c.transparent || !c.vertexColors || !c.color) return; if (!k) { if (m.userData.cisty) { m.material = c; m.userData.cisty = null; } return; } const kl = c.uuid + k; let n = this.M.get(kl); if (!n) { n = c.clone(); n.onBeforeCompile = c.onBeforeCompile; n.customProgramCacheKey = c.customProgramCacheKey; const q = k / STUPNE * 0.75; n.color.copy(c.color); n.color.r *= 1 - q * (1 - HNEDA[0]); n.color.g *= 1 - q * (1 - HNEDA[1]); n.color.b *= 1 - q * (1 - HNEDA[2]); if (n.roughness !== undefined) n.roughness = Math.min(1, c.roughness + q * 0.5); this.M.set(kl, n); } m.userData.cisty = c; m.material = n; });
  }
}
