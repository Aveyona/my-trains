// Pocit z jazdy: brzdy naskakujú od rušňa dozadu, nákladné vozne brzdia aj odbrzďujú pomalšie, spriahadlá sa pri rozjazde
// postupne napnú a kabína sa jemne kýve na výhybkách, stykoch, pri trhnutí a pri prekĺzavaní.
import { ROT, silaBrzdy, vaha } from './brzda.js';
import { brzdaVozna } from './moje.js';

const VLNA = 180, VLNA_R = 260; // m/s, ako rýchlo sa brzda šíri potrubím (prevádzkovo / rýchlobrzda)
// nábeh a odbrzdenie valca v bar/s: osobný vozeň, nákladný vozeň
const OS = [1.7, 3.2, 0.9], NAKL = [0.62, 1.2, 0.36];
const pruz = (T, zl) => ({ x: 0, v: 0, w: 6.283 / T, z: zl });
export class Jazda {
  /** h = { S, snd, spec(), vlak(), zap() } */
  constructor(h) { this.h = h; this.V = null; this.c = []; this.H = []; this.t = 0; this.P = { bok: pruz(0.85, 0.22), naklon: pruz(1.1, 0.2), zvis: pruz(0.32, 0.28), kyv: pruz(0.75, 0.3) }; this.F = []; this.nap = 0; this.dr = 0; this.a = 0; this.ry = 0; }
  /** brzdná sila vlaku v N pri terajšom tlaku vo valcoch; ciel = tlak, ktorý žiada brzdič */
  brzda(dt, ciel) {
    const { S } = this.h, V = this.h.vlak(), W = V.voz; this.t += dt; if (this.V !== W || this.vN !== V.vNal || this.c.length !== W.length) { this.V = W; this.vN = V.vNal; this.c = W.map((w, i) => ({ p: i < this.c.length ? this.c[i].p : S.cyl, os: !!(w.t && w.t.m && (w.t.m.os || w.t.m.dv)), sila: silaBrzdy(vaha(w)) * (w.t && w.t.m ? brzdaVozna(w.t.m.id) : 1), D: w.D })); }
    const H = this.H, n = H.length; if (!n || Math.abs(H[n - 1][1] - ciel) > 0.001) H.push([this.t, ciel]); while (H.length > 1 && H[1][0] < this.t - 8) H.shift();
    if (!n || ciel - this.pc > 0.25 && !this.br && Math.abs(S.v) > 1.5) { if (n) { this.br = 1; this.stlac(); } } if (ciel < 0.1) this.br = 0; this.pc = ciel;
    let F = S.cyl / 4 * silaBrzdy(this.h.spec()), i = H.length - 1; const vl = S.emerg ? VLNA_R : VLNA;
    for (const q of this.c) { const kedy = this.t - q.D / vl; while (i > 0 && H[i][0] > kedy) i--; const c = H[i][1], r = q.os ? OS : NAKL; q.p += Math.max(-r[2] * dt, Math.min((S.emerg ? r[1] : r[0]) * dt, c - q.p)); F += q.p / 4 * q.sila; } return F * (this.slabe || 1); // slabe = porucha bŕzd
  }
  /** čo dokáže tento vlak pri brzdení na šesť z desiatich stupňov, teda s rezervou (nad 40 km/h v klesaní 10 promile sedem, od 20 promile osem, tam rušňovodič pridá): a = spomalenie v m/s² podľa bŕzd, hmotnosti, opotrebenia a klesania, t = sekundy, kým brzda naskočí */
  brzdenie() {
    const V = this.h.vlak(), c = this.c.length === V.voz.length ? this.c : null, sila = silaBrzdy(this.h.spec()) + (c ? c.reduce((a, q) => a + q.sila, 0) : V.brake - silaBrzdy(this.h.spec())), nakl = c ? c.filter((q) => !q.os).length : 0;
    const g = Math.min(0, this.h.S.grade || 0); return { a: Math.max(0.08, (0.6 + (Math.abs(this.h.S.v) > 11.2 ? Math.min(0.2, -g * 10) : 0)) * sila * (this.slabe || 1) / (V.mass * ROT) + 0.02 /* valivý odpor */ + 9.81 * g), t: nakl * 2 > V.voz.length ? 7 : 5 };
  }
  /** tlak vo valci posledného vozňa */
  get zad() { return this.c.length ? this.c[this.c.length - 1].p : this.h.S.cyl; }
  /** nová jazda alebo obnovená poloha: brzdy celého vlaku sú rovnaké ako na rušni */
  nova() { this.V = null; this.c = []; this.H = []; this.F = []; this.nap = 0; this.br = 0; for (const p of Object.values(this.P)) p.x = p.v = 0; }
  naraz(o, k, za) { this.F.push([this.t + (za || 0), o, k]); }
  /** nárazníky nákladného vlaku sa pri brzdení stlačia, vozeň po vozni */
  stlac() { const N = this.c.filter((q) => !q.os).slice(0, 14); N.forEach((q, i) => this.cvak(q.D / VLNA * 1.6 + 0.25 + i * 0.03, 0.2 / (1 + i * 0.22))); if (N.length) this.naraz('kyv', -0.018, 0.5); }
  cvak(za, hl) { this.F.push([this.t + za, 'cvak', hl]); }
  /** vlak prešiel go metrov: napínanie spriahadiel pri rozjazde */
  posun(go, kmh) {
    if (kmh < 0.05) return; this.stal = 0; if (this.nap >= this.c.length || !this.c.length) return; this.dr += go; const q = this.c[this.nap], kus = q.os ? 0.02 : 0.055;
    if (this.dr >= kus) { this.dr -= kus; const k = this.nap++; if (!q.os || k < 2) { this.h.snd.hit((q.os ? 0.1 : 0.3) / (1 + k * 0.25), q.os ? 70 : 125); if (k < 6) this.naraz('kyv', (q.os ? 0.008 : 0.022) / (1 + k * 0.5)); } }
  }
  /** otras: kolesá prešli styk alebo výhybku; sm = strana, v = rýchlosť v m/s */
  otras(vyh, v) {
    if (v < 0.6) return; const V = this.h.vlak(), s = this.h.spec(), w = V.car > 0 ? V.voz[V.car - 1] : null, od = w ? Math.max(0, w.D - s.bogie) : 0, zle = 1 + 0.8 * (w ? 0 : s.opK || 0), roz = 2 * (w ? w.z.bogie : s.bogie), k = Math.min(1, v / 26) * zle;
    if (vyh) { const sm = (this.sm = -(this.sm || 1)); for (const [i, u] of [[0, 1], [1, -0.7]]) { const t = (od + i * roz) / v; if (t > 9) continue; this.naraz('bok', sm * u * (0.02 + 0.05 * k), t); this.naraz('naklon', sm * u * (0.008 + 0.022 * k), t); this.naraz('zvis', -0.07 * (0.3 + k), t); } } else for (const i of [0, 1]) this.naraz('zvis', -0.045 * (0.2 + k), (od % 25 + i * roz) / v);
  }
  /** pružiny kabíny; a = zrýchlenie vlaku v smere jazdy */
  krok(dt, smyk) {
    const { S, snd } = this.h, P = this.P; if (!(dt > 0)) return;
    for (let i = this.F.length - 1; i >= 0; i--) { const f = this.F[i]; if (f[0] > this.t) continue; this.F.splice(i, 1); if (f[1] === 'cvak') snd.hit(f[2], 120); else P[f[1]].v += f[2]; }
    const stoji = Math.abs(S.v) < 0.02, a = stoji ? 0 : S.a || 0; if (stoji && this.ide && Math.abs(this.a) > 0.12) { P.kyv.v += Math.max(-0.05, Math.min(0.05, -this.a * 0.055)); if (Math.abs(this.a) > 0.5) snd.hit(Math.min(0.3, Math.abs(this.a) * 0.18), 65); } this.ide = !stoji; if (stoji) { this.stal = (this.stal || 0) + dt; if (this.stal > 1.5) { this.nap = 0; this.dr = 0; } } this.a += (a - this.a) * Math.min(1, dt * 6); this.ry += (Math.max(-1.3, Math.min(1.3, this.a)) - this.ry) * Math.min(1, dt * 2.2);
    if (smyk > 0.25 && S.tract > 0.05) { P.zvis.v += (Math.random() - 0.5) * 0.05 * smyk; P.bok.v += (Math.random() - 0.5) * 0.03 * smyk; if ((this.ts = (this.ts || 0) - dt) < 0) { this.ts = 0.11 + Math.random() * 0.07; snd.hit(0.13 * smyk, 42 + Math.random() * 25); } }
    const n = Math.ceil(dt / 0.02), d = dt / n; for (const p of Object.values(P)) for (let i = 0; i < n; i++) { p.v += (-p.w * p.w * p.x - 2 * p.z * p.w * p.v) * d; p.x += p.v * d; }
  }
  /** posun hlavy a náklon pohľadu: x do boku, y zvislo, z proti smeru jazdy, p = záklon, r = naklonenie do boku */
  kam(o) { const k = this.h.zap() ? 1 : 0, P = this.P; o.x = P.bok.x * k; o.y = P.zvis.x * k; o.z = (P.kyv.x + this.ry * 0.012) * k; o.p = (P.kyv.x * 0.28 + this.ry * 0.0035) * k; o.r = P.naklon.x * k; return o; }
}
