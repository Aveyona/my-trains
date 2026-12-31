// Vlaky v nočnej misii vo Vrútkach: osobný vlak príde k nástupišťu, zastane a odíde, oproti drezine posunuje rušeň s vozňami a pri vozňoch chodí posunovač s lampášom.
// Kde čo v ktorej sekunde je, počíta src/drezina-plan.js. Tu sú koľaje, kreslenie, hluk, brzdenie pred hráčom a posunovač, ktorý vie privolať hliadku.
// Vlaky sú len v tejto misii, premávky ostatných sa netýkajú. Koľaje úteku nepoužívajú, drezine teda nikdy nestoja v ceste.
import * as THREE from 'three';
import { Clen } from './clen.js';
import { Baterka, baterka } from './baterka.js';
import { VEST } from './posunovaci.js';
import { kBodu } from './drezina-utek.js';
import { kolajHrany } from './stanicne-hodiny.js';
import { OSOBNY, POSUN, POSUNOVAC, PlanOsobny, PlanPosun } from './drezina-plan.js';

const KROK = 4, VID = [420, 210], med = (x, a, b) => Math.max(a, Math.min(b, x));
/** dráha po koľaji od bodu staníc (alebo od koľaje { e, s, d }) cez body na západ; u = metre od začiatku */
export class Draha {
  constructor(m, od, cez) {
    const net = m.h.net, k = od.e ? od : m.kolaj(...od); if (!k || k.m > 8 || !net.edges[k.e]) return; let K = [k.e * 2 + (k.d > 0 ? 0 : 1)]; for (const b of cez) { const q = kBodu(net, K[K.length - 1], ...m.svet(...b)); if (!q) return; K = K.concat(q.slice(1)); }
    this.net = net; let d0 = 0; const L = K.map((key, i) => { const e = key >> 1, sg = key & 1 ? 1 : -1, E = net.edges[e], from = i ? (sg > 0 ? 0 : E.len) : k.s, len = sg > 0 ? E.len - from : from, q = { e, sg, from, len, d0 }; d0 += len; return q; }); this.dlzka = d0; this.L = L; this.B = []; for (let u = 0; u < d0; u += KROK) { const p = this.poloha(u), q = net.at(p.e, p.s, {}); this.B.push([q.x, q.z, m.miestne(q.x, q.z)[0]]); }
  }
  poloha(u) { const L = this.L; u = med(u, 0.1, this.dlzka - 0.5); let i = L.length - 1; while (i && L[i].d0 > u) i--; const q = L[i]; return { P: L.slice(Math.max(0, i - 8), i + 1).map((x) => [x.e, x.sg]), e: q.e, s: q.from + q.sg * (u - q.d0), d: q.sg }; }
  /** metre dráhy v mieste stanice x (x popri dráhe klesá) */
  naX(x) { const B = this.B; let i = 1; while (i < B.length - 1 && B[i][2] > x) i++; const a = B[i - 1][2], b = B[i][2]; return (i - 1 + med((a - x) / (a - b || 1), -9, 9)) * KROK; }
  /** najbližšie miesto dráhy k bodu sveta v úseku od u0 do u1: [u, vzdialenosť] */
  pri(x, z, u0 = 0, u1 = this.dlzka) { const B = this.B; let n = 1e9, u = 0; for (let i = Math.max(0, Math.floor(u0 / KROK)); i < B.length - 1 && i * KROK <= u1; i++) { const [ax, az] = B[i], dx = B[i + 1][0] - ax, dz = B[i + 1][1] - az, k = med(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1), 0, 1), d = Math.hypot(ax + dx * k - x, az + dz * k - z); if (d < n) { n = d; u = (i + k) * KROK; } } return [u, n]; }
}

export class DrezinaVlaky {
  /** O, P, Plan = iný osobný vlak a posunovanie (null = žiadne) pre inú misiu, napr. src/para-vlaky.js. m = misia (src/drezina-misia.js), m.h.suprava(rušeň alebo null, vozne) postaví vlak mimo premávky */
  constructor(m, { O = OSOBNY, P = POSUN, Plan = PlanOsobny } = {}) {
    this.m = m; this.t = [0, 0]; this.r = [1, 1]; this.pod = 0; this.ticho = 0; this.tH = -99; this.T = 0; this.bolo = {}; this.v = 0; const h = m.h; this.os = O;
    try { const d = new Draha(m, O.od, O.cez); if (d.L) { const s = h.suprava(O.rus, O.voz), o = s.V.loko.len / 2 - s.V.loko.bogie; this.O = { d, s, o, len: s.V.len, plan: O.bod ? new Plan(d.pri(...m.svet(...O.bod))[0], 0, O) : new Plan(d.naX(O.stoji), Math.min(d.naX(O.kon), d.dlzka - 5)), vid: null }; } } catch (e) { console.warn('Osobný vlak misie', e); }
    if (P) try { const d = new Draha(m, P.od, [P.do]); if (d.L) { const s = h.suprava(P.rus, P.voz), k = h.suprava(null, P.stoja); for (const q of [...s.V.voz, ...k.V.voz]) if (q.konc) { q.konc.removeFromParent(); q.konc = null; } this.P = { d, s, k, o: s.V.loko.len / 2 - s.V.loko.bogie, len: s.V.len, kl: k.V.len, plan: new PlanPosun(s.V.len), vid: null }; const c = this.c = new Clen({ scene: h.scene, ces: h.ces }, new THREE.MeshLambertMaterial({ vertexColors: true }), { hore: VEST, dole: 0x2c3a52, ciapka: 0xf4f4ee, uniforma: 0 }, { nastroj: Object.assign(() => 0, { lava: baterka }) }); c.bat = new Baterka(h.scene, h.ces); c.y = m.y0; c.luc = m.novyLuc(); } } catch (e) { console.warn('Posunovanie misie', e); }
    this.stav();
  }
  stav() { if (this.O) this.O.q = this.O.plan.v(this.t[0]); if (this.P) { this.P.q = this.P.plan.v(this.t[1]); const p = this.P.plan.clovek(this.t[1]), [x, z] = this.m.svet(p.x, p.z); this.p = { ...p, x, z, a: this.m.uhol(p.dir), st: 'hliadka', pod: this.pod }; } }
  /** úsek dráhy, ktorý vlak zaberá: [koniec, čelo] v metroch; dráha vedie na západ, čelo je vždy na západnom konci */
  usekO() { const u = this.O.q.u; return [u - this.O.len, u]; }
  usekP() { const { d, q, len, kl } = this.P, u = d.naX(q.x); return [u - len - (q.spoj ? kl : 0), u]; }
  /** ako rýchlo majú bežať hodiny vlaku, keď je pred ním na koľaji človek (0 = stojí) */
  pred(d, [z, c], v, H) { if (Math.abs(v) < 0.02) v = 0; let r = 1; for (const h of H) { const [u, m] = d.pri(h.x, h.z, z - 60, c + 190); if (m > 2.1) continue; const a = v > 0 ? u - c : v < 0 ? z - u : Math.max(u - c, z - u); if (a < -1 || a > 180) continue; r = Math.min(r, med((a - 5) / (v * v / 1.8 + 3), 0, 1)); } return r; }
  /** H = hráči pešo, jazda = drezina už odchádza, vodic = tejto hre patria hodiny, sprava = [hodiny vlaku, hodiny posunu, podozrenie, chod vlaku, chod posunu] od vodiča a jej vek */
  krok(dt, H, jazda, sprava, vek = 0) {
    this.T += dt; if (sprava) { for (const i of [0, 1]) { const r = sprava[3 + i] ?? 1, c = sprava[i] + r * Math.min(2, vek), o = c - this.t[i]; this.r[i] = r; this.t[i] = Math.abs(o) > 3 ? c : this.t[i] + Math.max(0, dt * r + o * Math.min(1, dt * 1.5)); } this.pod = sprava[2] || 0; }
    else if (dt > 0) { for (const i of [0, 1]) { const V = i ? this.P : this.O; if (!V) continue; const v = i ? -V.q.v : V.q.v; let c = !i && !V.q.st ? (jazda ? 0 : 1) : this.pred(V.d, i ? this.usekP() : this.usekO(), v, H); if (c < 0.02) c = 0; this.r[i] += (c - this.r[i]) * Math.min(1, dt * (c < this.r[i] ? 4 : 0.8)); if (this.r[i] < 0.01 && !c) this.r[i] = 0; this.t[i] += dt * this.r[i]; } }
    this.stav(); this.ide = dt > 0 ? 1 : 0; if (!dt) return; const { O, P } = this, L = this.m.h; if (O && O.q.st) this.hlasenie(O.q); if (P && P.q.naraz && !this.bolo.nar) { const p = this.kusP(); L.snd.hit(0.8 * med(1 - p / 170, 0, 1) ** 1.5, 70); this.tH = this.T; } this.bolo.nar = P && P.q.naraz;
    if (O && this.r[0] < 0.4 && O.q.st !== 2 && O.q.st && this.T - (this.tB || -99) > 20) { this.tB = this.T; L.toast('Rušňovodič brzdí, lebo stojíš na koľaji. Odstúp, vlak ide ďalej.', 'bad'); }
  }
  kusP() { const c = this.m.h.cam.position; return this.P.d.pri(c.x, c.z, ...this.usekP())[1]; }
  /** staničný rozhlas pred príchodom a pred odchodom */
  hlasenie(q) {
    const O = this.O, zo = this.os.zo || 'Kraľovany', kl = q.st + '.' + q.n, je = q.st === 1 ? q.c > O.plan.t1 - 34 : q.st === 2 && q.c > O.plan.t2 - 14; if (!je || this.bolo.hl === kl) return; this.bolo.hl = kl; const k = kolajHrany(O.d.poloha(O.plan.uS).e), c = /^[1-9]\d?$/.test(k) ? ['c' + k] : null;
    this.m.h.rozhlas(q.st === 1 ? ['vaz', 'vlak', 'zost', '@' + zo, ...(c ? ['k_na', ...c, ','] : ['prich']), 'ustup'] : ['vlak', ...(c ? ['k_kol', ...c, ','] : []), 'odch', 'nastup']); this.m.h.toast(q.st === 1 ? `<b>Staničný rozhlas:</b> Vlak zo stanice ${zo} prichádza${c ? ` na koľaj číslo ${k}` : ' do stanice'}. Ustúpte od kraja nástupišťa.` : '<b>Staničný rozhlas:</b> Vlak je pripravený na odchod.');
  }
  /** nakoľko hluk vlakov v bode prekryje kroky: 0 = vôbec, 1 = úplne */
  hluk(x, z) { let n = 0; if (!this.ide) return 0; const { O, P } = this; if (O && O.q.st && Math.abs(O.q.v) * this.r[0] > 1) n = 0.95 * med(1.5 - O.d.pri(x, z, ...this.usekO())[1] / 70, 0, 1); if (P) { const d = P.d.pri(x, z, ...this.usekP())[1]; if (Math.abs(P.q.v) * this.r[1] > 0.4) n = Math.max(n, 0.7 * med(1.6 - d / 28, 0, 1)); if (this.T - this.tH < 2) n = Math.max(n, 0.95 * med(1.5 - d / 60, 0, 1)); } return n; }
  /** posunovač zbadá človeka vo svetle lampáša a zavolá hliadku. Drezinu nenaháňa. Vráti toho, koho zbadal, alebo null */
  vidi(dt, H, S) {
    const p = this.p; if (!p) return null; let w = 0, kto = null; this.ticho = Math.max(0, this.ticho - dt); for (const h of H) { if (h.rec) continue; const dx = h.x - p.x, dz = h.z - p.z, d = Math.hypot(dx, dz); if (d > POSUNOVAC.vidi) continue; let u = Math.atan2(-dx, -dz) - p.a; while (u > Math.PI) u -= 6.283185; while (u < -Math.PI) u += 6.283185; if (Math.abs(u) > (d < 2 ? 1.9 : POSUNOVAC.uhol) || this.m.zakryte(p.x, p.z, h.x, h.z)) continue; const k = Math.max(0.2, 1 - d / POSUNOVAC.vidi); if (k > w) { w = k; kto = h; } }
    if (this.ticho) w = 0; this.pod = med(this.pod + (w ? w * S.k.rast * 1.5 : -0.2) * dt, 0, 1); if (this.pod < 1) return null; this.pod = 0.3; this.ticho = 15; S.privolaj(kto.x, kto.z); return kto;
  }
  /** vozidlá pre kolízie a skrývanie; rýchlosť je zámerne malá, vlak hráča len odsunie */
  vozidla() { const o = [], v = (x, r) => (this.ide ? med(Math.abs(x) * r, 0, 1.2) : 0); if (this.O && this.O.q.st) o.push({ id: 'mO', V: this.O.s.V, L: this.O.s.L, v: v(this.O.q.v, this.r[0]) }); if (this.P) o.push({ id: 'mP', V: this.P.s.V, L: this.P.s.L, v: v(this.P.q.v, this.r[1]) }, { id: 'mK', V: this.P.k.V, L: null, v: this.P.q.spoj ? v(this.P.q.v, this.r[1]) : 0 }); return o; }
  /** pre zvuk cudzích vlakov: [id, vlak] */
  zvuky() { const o = [], z = (id, V, v, rad, el) => o.push([id, { ok: 1, vrak: 0, rad, el, L: V.s.L, V: V.s.V, v: this.ide ? Math.abs(v) : 0 }]); if (this.O && this.O.q.st) z('mO', this.O, this.O.q.v * this.r[0], this.os.rus, !this.os.motor); if (this.P) z('mP', this.P, this.P.q.v * this.r[1], POSUN.rus, false); return o; }
  kresli(dt, T) {
    const { O, P } = this, h = this.m.h, C = h.cam.position, D = VID[h.touch ? 1 : 0], blizko = (d, [a, b], m) => d.pri(C.x, C.z, a, b)[1] < m;
    if (O) { const vid = !!O.q.st && blizko(O.d, this.usekO(), D * 3); if (vid !== O.vid) { O.vid = vid; O.s.vidno(vid); } if (vid) O.s.krok(O.d.poloha(O.q.u - O.o), O.q.v * this.r[0], dt * this.ide); }
    if (P) { const U = this.usekP(), vid = blizko(P.d, U, D), v = -P.q.v * this.r[1], uk = P.d.naX(P.q.kx); if (vid !== P.vid) { P.vid = vid; P.s.vidno(vid); P.k.vidno(vid); } if (vid) { P.s.krok(P.d.poloha(U[1] - P.o), v, dt * this.ide); P.k.krok(P.d.poloha(P.q.spoj ? U[1] - P.len : uk), P.q.spoj ? v : 0, dt * this.ide); }
      const c = this.c, p = this.p, bl = Math.hypot(p.x - C.x, p.z - C.z) < D * 0.6; if (c.g.visible !== bl) { c.g.visible = c.luc.visible = bl; if (!bl) c.bat.krok(c, null, 0, 0); } c.x = p.x; c.z = p.z; if (bl) { this.m.S.otoc(c, p.a, dt * 6); p.a = c.a; c.y += ((h.ces.zem(p.x, p.z, c.y) ?? c.y) - c.y) * Math.min(1, dt * 9); const ide = p.ide * this.r[1]; c.w += ((ide > 0.2 ? 1 : 0) - c.w) * Math.min(1, dt * 8); c.kr += dt * ide * 3.4; c.akt = p.poza; c.kresli(c.g, c.x, c.y, c.z, c.a, p.poza, T); c.bat.krok(c, null, 0, 1); p.pod = this.pod; if ((this.nL = !this.nL)) this.m.luc(p, c, POSUNOVAC); } }
  }
  zmaz() { if (this.O) this.O.s.zrus(); if (this.P) { this.P.s.zrus(); this.P.k.zrus(); } if (this.c) { this.c.bat.zahod(); this.c.zahod(); } this.O = this.P = this.c = this.p = null; }
}
