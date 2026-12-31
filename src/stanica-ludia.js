// Ľudia v stanici: rozhovory pri tých, čo stoja pri sebe, kroky, kufre, dvere budovy a dážď na streche. Skutočné nahrávky (CC0, zdroje v THIRD-PARTY.md, výroba tools/nahravky/stanica.py).
// Slová sú poprehadzované, takže sa im rozumieť nedá. Každý hlas ide z miesta, kde človek stojí, a s diaľkou slabne aj stráca výšky.
import * as P from './priestor.js';
const R = Math.random, med = (v, a, b) => Math.max(a, Math.min(b, v)), OKRAJ = 0.12;
/** rozhovory v stanica-ludia.mp3: [1 = žena, začiatok, dĺžka v s] */
export const HOVOR = [[0, 0.25, 3.3], [0, 3.8, 2.95], [0, 7.0, 3.35], [0, 10.6, 3.31], [0, 14.15, 1.9], [1, 16.3, 3.35], [0, 19.91, 1.7], [1, 21.86, 3.35], [1, 25.46, 1.5], [1, 27.21, 3.6], [0, 31.06, 2.7], [1, 34.01, 3.35], [1, 37.61, 2.8], [1, 40.66, 1.75], [1, 42.66, 3.6], [1, 46.51, 1.6], [0, 48.36, 1.5]];
/** stanica-kroky.mp3: [0 = mäkká podrážka, 1 = tvrdá, 2 = dvere, začiatok, dĺžka] */
export const KROKY = [...Array.from({ length: 14 }, (_, i) => [i < 8 ? 0 : 1, 0.25 + i * 0.45, 0.25]), [2, 6.55, 1.4], [2, 8.15, 1.4], [2, 9.75, 1.4]];
/** tretina až polovica tých, čo stoja vedľa seba, sa rozpráva; v noci sa hovorí tichšie a menej */
export const noc = (h) => (h < 5 || h > 22 ? 0.45 : h < 6.5 || h > 20.5 ? 0.7 : 1);

export class StanicaLudia {
  /** r = Ruch */
  constructor(r) { this.r = r; this.t = 0; this.D = []; this.bolo = []; this.pokoj = new Map(); this.dDv = 8; this.kr = -1; this.sl = {}; }
  /** jeden úsek nahrávky z miesta q; dosah = vzdialenosť, pri ktorej je o polovicu slabší */
  hraj(b, od, d, a, q, { rate = 1, dosah = 5, kam = 'priroda', lp = 9000 } = {}) {
    const { snd } = this.r.h, c = snd.c, [s, e, z] = this.r.smer(q), dnu = this.r.h.dnu(), v = a / (1 + (e / dosah) ** 1.5) * (dnu ? 0.35 : 1); if (v < 0.003 || !snd.miesto(v, d)) return false;
    const n = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), p = P.smerovac(c, snd.g[kam], snd.sluch); n.buffer = b; n.playbackRate.value = rate; f.type = 'lowpass'; f.Q.value = 0.4; f.frequency.value = Math.min(dnu ? 1300 : lp, lp / (1 + e / 22)); g.gain.value = v; p.daj(s, z); n.connect(f); f.connect(g); g.connect(p.n); n.start(0, od, d); n.onended = () => { g.disconnect(); p.n.disconnect(); }; return true;
  }
  /** úsek hlasu, ktorý nezaznel medzi poslednými */
  veta(zena) { const L = HOVOR.map((q, i) => i).filter((i) => HOVOR[i][0] === zena && !this.bolo.includes(i)), i = L[R() * L.length | 0]; this.bolo.push(i); if (this.bolo.length > 5) this.bolo.shift(); return HOVOR[i]; }
  /** kto sa práve rozpráva: najviac tri dvojice naraz, po rozhovore je chvíľu ticho */
  vyber(L, tichy) {
    const { r } = this, t = r.t, max = Math.max(1, Math.round((r.h.snd.usp ? 1 : L.length > 14 ? 3 : 2) * tichy)); for (const [k, v] of this.pokoj) if (v < t) this.pokoj.delete(k);
    this.D = this.D.filter((d) => L.includes(d.a) && L.includes(d.b) && d.n > 0); if (this.D.length >= max) return; const S = L.filter((q) => q.v < 0.2 && !q.dieta && !this.pokoj.has(q) && !this.D.some((d) => d.a === q || d.b === q));
    for (const a of S) { const b = S.find((q) => q !== a && Math.hypot(q.x - a.x, q.z - a.z) < 2.6); if (!b) continue; if (R() > 0.45 * tichy) { this.pokoj.set(a, t + 12 + R() * 25); this.pokoj.set(b, t + 12 + R() * 25); continue; } this.D.push({ a, b, n: 3 + (R() * 6 | 0), t: t + R() * 1.5 }); if (this.D.length >= max) return; }
  }
  /** slučka: kufor ide z miesta človeka, dážď z oboch strán */
  slucka(k, a, d, q) {
    const { snd } = this.r.h, c = snd.c, t = c.currentTime; let h = this.sl[k]; if (!h) { if (a < 0.003) return; const b = snd.nahravky.daj(c, k); if (!b) return; const s = c.createBufferSource(), g = c.createGain(), p = q ? P.smerovac(c, snd.g.priroda, snd.sluch) : null; s.buffer = b; s.loop = true; s.loopStart = OKRAJ; s.loopEnd = OKRAJ + d; g.gain.value = 0; s.connect(g); g.connect(p ? p.n : snd.o.priroda); s.start(0, OKRAJ + R() * d); h = this.sl[k] = { s, g, p, t0: t }; }
    P.nastav(h.g.gain, a, t, 0.25, t); if (h.p && q) { const [s, , z] = this.r.smer(q); h.p.daj(s, z, 0.2); } if (a > 0) h.t0 = t; else if (t - h.t0 > 4) { h.s.stop(); h.g.disconnect(); if (h.p) h.p.n.disconnect(); delete this.sl[k]; }
  }
  ticho() { this.D = []; for (const k in this.sl) { const h = this.sl[k]; try { h.s.stop(); } catch (e) { /* zvuk medzitým postavený nanovo */ } h.g.disconnect(); if (h.p) h.p.n.disconnect(); } this.sl = {}; }
  krok(dt) {
    const { r } = this, { snd, S, cam, cestujuci, sky, pocasie } = r.h, N = snd.nahravky; if (!N) return; if (this.c !== snd.c) { this.c = snd.c; this.sl = {}; }
    if ((this.t -= dt) < 0) { this.t = 0.3; const V = snd.miesta ? snd.miesta.vel : -1, p = cam.position; this.blizki = !S.run || V < 0 || cestujuci.on === false || Math.abs(r.rychlost()) > 30 ? [] : cestujuci.L.filter((q) => Math.hypot(q.x - p.x, q.z - p.z) < 32); this.tichy = noc(sky.hour ?? 12); this.vyber(this.blizki, this.tichy);
      let ku = 0, kq = this.kq; for (const q of this.blizki) if (q.v > 0.4 && r.kufor(q)) { const a = 1 / (1 + (Math.hypot(q.x - p.x, q.z - p.z) / 5) ** 1.5); if (a > ku) { ku = a; kq = q; } } this.kq = kq; this.slucka('stanica-kufor', ku > 0.05 ? ku * 0.45 * (r.h.dnu() ? 0.3 : 1) : 0, 6, kq || { x: p.x, z: p.z });
      const da = S.run && V >= 1 && !r.h.dnu() ? ((pocasie.a || {}).dazd || 0) * (V === 3 ? 0.42 : 0.16) : 0; this.slucka('stanica-dazd', da, 12); }
    const L = this.blizki; if (!L || !L.length) return; if (this.D.length) { const b = N.daj(snd.c, 'stanica-ludia'); if (b) for (const d of this.D) if (r.t > d.t) { const q = d.n % 2 ? d.a : d.b, [, od, l] = this.veta(q.fl & 1), m = 0.95 + ((q.h || 0) % 100) / 1000; this.hraj(b, od, l, 0.48 * (0.75 + R() * 0.35) * (0.6 + 0.4 * this.tichy), q, { rate: m, dosah: 5 }); d.n--; d.t = r.t + l / m + (R() < 0.25 ? -0.25 : 0.2 + R() * 1.3); if (!d.n) for (const k of [d.a, d.b]) this.pokoj.set(k, r.t + 20 + R() * 40); } }
    // dvere budovy: len keď je pri stanici niekto, kto chodí
    if (snd.miesta.vel >= 1 && (this.dDv -= dt * (0.3 + Math.min(1, L.length / 12))) < 0) { this.dDv = 14 + R() * 26; const b = N.daj(snd.c, 'stanica-kroky'), D = KROKY.filter((k) => k[0] === 2), [, od, l] = D[R() * D.length | 0], q = L.find((k) => k.v > 0.4); if (b && q) this.hraj(b, od, l, 0.16, q, { rate: 0.92 + R() * 0.14, dosah: 12, lp: 3500 }); }
  }
  /** krok človeka q; vráti false, kým sa nahrávka nestiahla */
  noha(q) { const N = this.r.h.snd.nahravky, b = N && N.daj(this.r.c, 'stanica-kroky'); if (!b) return false; const z = (q.h || 0) % 3 === 0 ? 1 : 0, L = KROKY.filter((k, i) => k[0] === z && i !== this.kr), k = L[R() * L.length | 0]; this.kr = KROKY.indexOf(k); this.hraj(b, k[1], k[2], 0.3 * (0.75 + R() * 0.4), q, { rate: 0.94 + R() * 0.12, dosah: 4 }); return true; }
}
