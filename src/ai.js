// AI vlaky v krajine: vlaky z grafikonu okolo hráča idú po skutočných koľajach (assets/trate.json) presne podľa hodín.
// Pred hráčom, haváriou a pred obsadenou jednokoľajkou samy zastavia; keď sa to nedá stihnúť, zrazia sa.
import { StojAi } from './stoj-ai.js';
import { zastavenia } from './zastavenie.js';
import { hybStieracmi } from './modely/rusne/stierac.js';
import { DAZD } from './auta.js';
import * as THREE from 'three';
import { Vlak } from './vlak.js';
import { jeVozen, zaMotorom, pushPull, PUSHPULL } from './kategorie.js';
import { typ as zakTyp, vzhlad } from './moje.js';
import { ohoreny } from './farby.js';
import { najdiRusen } from './modely/rusne/index.js';
import { bezHala } from './svetla.js';
import { sleduj } from './online.js';
import { Dym, kolajePri } from './havarie.js';
import { Nicenie, podlaHmotnosti } from './nicenie.js';
import { silaVlakov } from './naraz-model.js';
import { navrhni, pouzi, smeryKolaji } from './obchadzka.js';
import { teraz } from './hodiny.js';
import { NAKLADY, supravaVlaku } from './misie.js';
import { dialka } from './dialka.js';
import { Zhlavia } from './zhlavie.js';
import { Stretnutia } from './stretnutie.js';
import { SUPRAVY_MUV } from './modely/vagony/servisne.js';

const SUP = { osobak: [['BT', 'BT', 'BT'], ['BDE', 'BT', 'BT'], ['BDE', 'B', 'BDE'], ['BDM', 'BDM', 'BT', 'BDM'], ['BGT', 'BDM', 'BGT']], rychlik: [['BME', 'BME', 'BPE', 'BDH', 'WRM', 'APE'], ['BDO', 'BDO', 'BDP', 'BPZ', 'APZ'], ['BMZ', 'BDZ', 'BPZ', 'WRM', 'BPZ', 'APZ'], ['BMZ', 'BMZ', 'BDG', 'WRM', 'BMP', 'AMP'], ['BDT', 'BDT', 'BEE', 'ARP', 'APE'], ['DS', 'B', 'BC', 'BDT', 'AB'], ['B', 'B', 'BC', 'BDS', 'WR', 'A'], ['B', 'BC', 'BDS', 'A', 'AP']], ic: [['BMP', 'BMP', 'BMP', 'BDG', 'WRM', 'AMP'], ['BDT', 'BDT', 'BDT', 'BEE', 'BDT', 'ARP', 'APE']], nocny: [['B', 'BC', 'BDS', 'LE', 'LE', 'WL', 'WL'], ['BME', 'BDH', 'LE', 'WLM', 'WLM'], ['BME', 'BDH', 'LE', 'WLP', 'WLP']] };
const TAM = [...new Set([...PUSHPULL, 'PRI', ...Object.values(SUP).flat(2), ...NAKLADY.flatMap((q) => q[1]), ...SUPRAVY_MUV.flatMap((q) => q.voz)])];
const BEZ = { len: 0, bogie: 0, wheel: 0.5 }, NUDZA = 1.15, ROZJ = 0.8; // vozne bez rušňa; núdzové brzdenie a rozjazd automatiky v m/s²
const SKLAD = (navigator.deviceMemory || 8) >= 8 ? 16 : 4; // koľko postavených vlakov ostane v pamäti pripravených na ďalšie použitie
const DOHLAD = 3200, brzd = (v) => (v || 0) * (v || 0) / 1.24; // brzdná dráha automatiky v metroch
export const TUK = 4.2; // m/s (15 km/h): do tejto rýchlosti je náraz do stojaceho vlaku len ťuknutie nárazníkov

/** časť f hrany prejdená v smere q[1], v metroch hrany: sledy z trate.json majú mierku údajov, nie mierku hry */
const naHrane = (N, q, f) => (q[1] > 0 ? N.zu(q[0], f * 1e5) : N.edges[q[0]].len - N.zu(q[0], (1 - f) * 1e5));
export class AiVlaky {
  /** h = rozhranie hry; druh(T) vráti druh súpravy */
  constructor(h, druh) { Object.assign(this, { h, druh, V: new Map(), sklad: [], max: 4, zap: true, trate: null, tV: 0, tN: 0, skryte: new Map(), ob: new Map(), pred: null, off: new Map(), volno: false, vraky: new Map(), dym: new Dym(h.scene), bliz: new Map(), ext: [], doc: new Map(), docV: [] }); this.nic = new Nicenie({ scene: h.scene, slabe: () => !!(this.h.slabe && this.h.slabe()), vlak: (id) => (this.h.kohoVlak && this.h.kohoVlak(id)) || this.V.get(+id) || null, zvuk: (...a) => { if (this.h.zvuk) this.h.zvuk(...a); }, api: () => (this.h.nicApi ? this.h.nicApi() : null), usek: (id, p) => this.h.nicUsek(id, p), znic: (id, o) => this.h.nicZnic(id, o) }); this.str = new Stretnutia(this); this.zhl = new Zhlavia(this); }
  reset() { for (const [id, g] of this.V) this.von(id, g); for (const g of this.vraky.values()) this.zrus(g); this.vraky.clear(); this.off.clear(); this.bliz.clear(); this.skryte.clear(); this.ob.clear(); this.doc.clear(); this.docV = []; this.pred = null; this.str.reset(); this.zhl.reset(); }
  von(id, g) { this.nic.opravVlak(g.L, g.V); this.V.delete(id); this.zhl.zmaz(id); this.vidno(g, false); if (g.gen === this.h.net.gen && this.sklad.length < SKLAD && !g.vrak) this.sklad.push(g); else this.zrus(g); }
  zrus(g) { this.nic.opravVlak(g.L, g.V); if (g.L.model) dialka(g, this.h.scene, null); if (g.L.halo) bezHala(g.L.halo); g.V.set([], this.h.spec()); this.h.scene.remove(g.L.body, g.L.head, ...g.L.bogies); }
  vidno(g, ok) { if (g.ok === ok) return; g.ok = ok; if (!ok && g.L.model) dialka(g, this.h.scene, null); g.L.body.visible = g.L.head.visible = ok; g.L.bogies.forEach((b) => { b.visible = ok; }); g.V.voz.forEach((w) => { w.G.visible = ok; w.B.forEach((b) => { b.visible = ok; }); }); }

  stojT() { const D = zastavenia(); if (!this.sto || this.sto.D !== D || this.sto.X !== this.trate) this.sto = new StojAi(D, this.trate); return this.sto; }
  /** sled hrán okolo vlaku: K = [[hrana, smer]], x = poloha stredu vlaku od začiatku sledu */
  sled(T, p, dl = 0) {
    const R = this.trate.t[T.id % 10000], N = this.h.net, K = []; if (!R) return null; const cur = p.stoji ? Math.max(0, p.i - 1) : p.i - 1, f = p.stoji ? (p.i ? 1 : 0) : p.f; let x = 0, mam = false;
    for (let j = Math.max(0, cur - 3); j <= Math.min(R.length - 1, cur + 3); j++) {
      const u = this.trate.u[R[j]], n = u.length / 2 - 1, H = []; for (let k = 0; k < n; k++) H.push([u[2 + 2 * k] >> 1, u[2 + 2 * k] & 1 ? -1 : 1, u[3 + 2 * k]]);
      const l = K[K.length - 1]; if (l && (l[0] !== H[0][0] || l[1] !== H[0][1])) { if (j > cur) break; K.length = 0; x = 0; } else if (l) K.pop(); // úvrať alebo preskok: sled začína nanovo
      let zac = K.reduce((a, q) => a + q[2], 0); if (j === cur) { const a = H[0][1] > 0 ? u[0] / 1e4 * H[0][2] : (1 - u[0] / 1e4) * H[0][2], L = H.reduce((s, q) => s + q[2], 0), e = H[n - 1], b = L - (e[1] > 0 ? 1 - u[1] / 1e4 : u[1] / 1e4) * e[2]; x = zac + a + (b - a) * f + (dl ? this.stojT().posun(T, j, f, dl) : 0); mam = true; } K.push(...H);
    }
    if (!mam) return null; // načítaná časť sledu okolo vlaku, dĺžky podľa siete
    let i = 0, s = 0; while (i < K.length - 1 && s + K[i][2] < x) s += K[i++][2]; if (!N.edges[K[i][0]]) return null; let fr = (x - s) / Math.max(1, K[i][2]), a = i, b = i; const kr = 450 / Math.max(1, K[i][2]); while (a > 0 && N.edges[K[a - 1][0]]) a--; while (b < K.length - 1 && N.edges[K[b + 1][0]]) b++;
    const O = K.slice(a, b + 1).map((q) => [q[0], q[1], N.edges[q[0]].len]); return { K: O, x: O.slice(0, i - a).reduce((t, q) => t + q[2], 0) + naHrane(N, K[i], Math.max(dl && !i ? -kr : 0, Math.min(dl && i === K.length - 1 ? 1 + kr : 1, fr))) /* posunuté miesto môže byť aj za koncom sledu, najviac o 450 m (src/stoj-ai.js), predĺži ho predlz() */ };
  }
  /** predĺži sled po koľaji, keď pred alebo za vlakom chýba kus */
  predlz(o, L) {
    const N = this.h.net, dalej = (e, d) => { const l = N.links.get(e * 2 + (d > 0 ? 1 : 0)); if (!l) return null; const k = l.map((q) => [q >> 1, q & 1 ? -1 : 1]).filter((q) => N.edges[q[0]] && !N.edges[q[0]].depo /* do vlastného depa hráča vlak nezájde */).sort((a, b) => N.edges[b[0]].main - N.edges[a[0]].main)[0]; return k ? [k[0], k[1], N.edges[k[0]].len] : null; };
    for (let n = 0; n < 12 && o.x < L; n++) { const q = dalej(o.K[0][0], -o.K[0][1]); if (!q) break; o.K.unshift([q[0], -q[1], q[2]]); o.x += q[2]; }
    for (let n = 0; n < 12; n++) { const s = o.K.reduce((t, q) => t + q[2], 0); if (s - o.x > L) break; const e = o.K[o.K.length - 1], q = dalej(e[0], e[1]); if (!q) break; o.K.push(q); } return o;
  }
  /** výpravca poslal vlak po inej koľaji (src/plan.js): platí, len čo je začiatok zmeny v načítanom slede */
  odVypravcu(id, K) { const Q = this.server, m = Q && Q.mam.get(id), o = this.ob.get(id); if (o && o.vyp && !m) this.ob.delete(id); if (!m || !m.vyp || this.ob.has(id) || Q.presli.has(m.vyp) || !m.nove.every((q) => this.h.net.edges[q[0]])) return; if (K.some((q) => q[0] === m.a[0] && q[1] === m.a[1]) || m.povodne.some((q) => q[0] === K[0][0] && q[1] === K[0][1])) this.ob.set(id, { ...m, gen: this.h.net.gen }); }
  /** hlásenie polohy v tvare, akému rozumie sleduj() */
  hlas(T, p, V) {
    const o = this.sled(T, p, V.len); if (!o) return null; this.odVypravcu(T.id, o.K); const L = V.len / 2, r = this.ob.get(T.id); if (r && (r.gen !== this.h.net.gen && r.nove.some((q) => !this.h.net.edges[q[0]]) || !pouzi(o, r, V.L + 60))) { this.ob.delete(T.id); if (this.server) this.server.presli.add(r.vyp || T.id); } this.predlz(o, L + 30); const S = o.K.reduce((t, q) => t + q[2], 0); let c = Math.min(S - 0.5, o.x + L) - (V.loko.len / 2 - V.loko.bogie); if (c - V.L < 0) c = Math.min(S - 0.5, V.L + 0.5); if (c - V.L < 0) return null; let i = 0, s = 0; while (i < o.K.length - 1 && s + o.K[i][2] < c) s += o.K[i++][2]; const [e, d, len] = o.K[i], m = c - s;
    let ch = i, cs = c - V.L; while (ch > 0 && s - o.K.slice(ch, i).reduce((t, q) => t + q[2], 0) > cs) ch--; return { K: o.K, i, ch, zv: len - m, e, s: d > 0 ? m : len - m, d, v: p.v, f: 1, cs: 1, P: o.K.slice(Math.max(0, ch - 3), i + 1).map((q) => [q[0], q[1]]), c: o.K.slice(i + 1, i + 14).map((q) => [q[0], q[1]]) };
  }
  /** rušeň a vozne vlaku z grafikonu; ten istý vlak má vždy tie isté */
  zlozenie(T) { if (T.vlastny && T.vlastny.druh === 'l') return { rus: this.h.rusenVlaku(T, 'naklad'), voz: [] }; /* pomocný rušeň ide sám */ const dr = this.druh(T), v = SUP[dr], rus = this.h.rusenVlaku(T, dr); return { rus, voz: jeVozen(rus) ? zaMotorom(rus, T.id) : dr === 'osobak' && pushPull(rus) ? PUSHPULL : v ? v[T.id % v.length] : supravaVlaku(dr, T.nazov, T.id) }; }
  /** vlak, ktorý hráč pozerá: ide v súprave V podľa hodín, pred vlakom hráča, stojacim vlakom a vrakom zastaví; { p, d } = poloha a hlásenie pre sleduj(), d je null, kým nie sú načítané koľaje */
  pozerany(T, V, graf) {
    const now = teraz(), ub = Math.min(1000, now - (this.pozT || now)); this.pozT = now; let of = this.off.get(T.id) || 0; const p = graf.poloha(T, now - of); if (!p) return null; const d = this.trate && this.hlas(T, p, V); if (!d) return { p, d: null }; let r = 1;
    if (!p.havaria) { const q = this.prekazka([[d.e, d.d, d.s], ...d.c], this.O || [], 'ja', 1800); if (q && (q.o.hrac || q.o.vrak || (!q.oproti && q.o.v < 0.5))) { const vm = Math.sqrt(Math.max(0, 1.24 * (q.gap - 48))); if (p.stoji && q.gap < 900) r = 0; else if (vm < p.v) r = vm / p.v; } }
    of = r < 1 ? of + ub * (1 - r) : Math.max(0, of - ub * 0.15); if (of) this.off.set(T.id, of); else this.off.delete(T.id); d.v = p.v = p.v * r; return { p, d };
  }
  /** kl = vozne, rus = typ rušňa, fa = farby hráča; ten istý vlak dostane vždy ten istý rušeň, aj po havárii */
  postav(kl, rus, fa) {
    const kk = [kl.join(), rus, fa ? JSON.stringify(fa) : ''].join('|'), k = this.sklad.findIndex((g) => g.kk === kk && g.gen === this.h.net.gen); if (k >= 0) { const g = this.sklad.splice(k, 1)[0]; g.N.state = new Map(); g.V.loc = false; return g; } for (const g of this.sklad.splice(0)) if (g.gen !== this.h.net.gen || this.sklad.length >= SKLAD - 3) this.zrus(g); else this.sklad.push(g);
    const N = Object.create(this.h.net); N.state = new Map(); const V = new Vlak(this.h.scene, N), L = this.h.lokoNova(fa, rus); V.spolu = true; V.set(kl, L.spec); V.telo = L.body; V.det = this.h.vlak.det; V.detail(V.det); this.h.scene.add(L.body, L.head, ...L.bogies); return { kk, kl: kl.join(), gen: this.h.net.gen, N, V, L, w: 0, dist: 0, ok: true };
  }
  /** cestujúci sa pripravia po jednom type vozňa ešte v menu */
  dl(g, s, c) { dialka(g, s, c); }
  priprav() { if (!this.zap || !this.trate) return; this.pr = this.pr || TAM.slice(); const t = this.pr.pop(); if (!t) return; const V = new Vlak(new THREE.Scene(), this.h.net); V.spolu = true; V.set([t], this.h.spec()); return V.scene; }
  /** podoby rušňov pre grafickú kartu: postaví sa jeden rušeň z radu a vráti sa na prípravu programov */
  pripravRusen() { this.prR = this.prR || ['350', '757', '240', '840', '363', '131', '736', '861', '671']; const id = this.prR.shift(); if (!id || !najdiRusen(id)) return null; const L = this.h.lokoNova(null, id), G = new THREE.Group(); G.add(L.body, L.head, ...L.bogies); if (L.halo) bezHala(L.halo); return G; }

  // ---------------------------------------------------------------- nesprávna koľaj
  /** ide sa po hrane e smerom d proti obvyklému smeru? */
  zla(e, d) { return !!(this.h.net.smer && this.h.net.smer.get(e) === -d); }
  /** hráč ide po nesprávnej koľaji oproti: vlak ho obíde po druhej koľaji, keď je pred ním výhybka alebo ešte len prichádza */
  vyhniSa(T, g, d, O, t) {
    const Q = this.server && this.server.ok() ? this.server : null, hot = Q && !this.ob.has(T.id) && !Q.presli.has(T.id) && Q.mam.get(T.id); if (hot && !hot.vyp) { this.ob.set(T.id, { ...hot, gen: this.h.net.gen }); return true; }
    if (g.tO > t || this.ob.has(T.id)) return false; g.tO = t + 1500; const H = O.filter((o) => (o.id === 'ja' || o.hrac) && !o.vrak && o.cesta); if (!H.length) return false; let zla = 0, moja = 0;
    const zle = (e, q) => { for (const o of H) { const r = o.M.get(e), s = o.cesta.get(e); if ((r && r[2] * (o.sm || 1) === -q) || s === -q) { if (this.zla(e, -q)) { zla++; if (o.id === 'ja') moja++; } return true; } } return false; };
    const r = navrhni(this.h.net, d.K, d.i, d.zv, d.ch, zle, (e, q) => zle(e, q) || O.some((o) => o.id !== T.id && o.M.has(e)), g.ok && !g.novy, (e) => H.some((o) => o.M.has(e))); if (!r || !zla || (Q && !moja)) return false; /* so serverom obchádzku navrhne hra toho, kto ide po nesprávnej koľaji */ if (Q) Q.posli(T.id, r); r.gen = this.h.net.gen; this.ob.set(T.id, r); this.obisiel = { id: T.id, cislo: T.cislo, t }; return true;
  }

  // ---------------------------------------------------------------- obsadené koľaje
  /** koľaje pod vlakom: hrana -> [od, do] aj s presahom vozidiel */
  teleso(V, id, o = {}) {
    const N = this.h.net, M = new Map(), P = V.P, n = P.length, pr = 3.4; if (!V.H || !V.T || !n) return null; let i0 = 0; while (i0 < n - 1 && (P[i0].e !== V.T.e || P[i0].d !== V.T.d)) i0++;
    for (let i = i0; i < n; i++) { const { e, d } = P[i], E = N.edges[e]; if (!E) continue; let a = d > 0 ? 0 : E.len, b = d > 0 ? E.len : 0; if (i === i0) a = V.T.s - d * pr; if (i === n - 1) b = V.H.s + d * pr; M.set(e, [Math.min(a, b), Math.max(a, b), d]); } return { id, M, v: 0, ...o };
  }
  /** miesto nehody zahradí všetky koľaje, kým sa trať neodprace */
  zataras(graf, now, O) {
    if (this.volno) return; const { net, center } = this.h, C = this.zat || (this.zat = new Map()); for (const h of graf.hav) { if (now > h.koniec || !h.x) { C.delete(h.id); continue; } const x = net.X(h.x * 1e7), z = net.Z(h.y * 1e7); if (Math.hypot(x - center.x, z - center.z) > DOHLAD) continue; let q = C.get(h.id); if (!q || q.gen !== net.gen || (!q.o.M.size && now - q.t > 3000)) { const M = new Map(); for (const [e, s] of kolajePri(net, x, z)) M.set(e, [Math.max(0, s - 28), Math.min(net.edges[e].len, s + 28), 1]); q = { gen: net.gen, t: now, o: { id: 'z' + h.id, M, v: 0, vrak: true, cislo: 'havarovaný vlak' } }; C.set(h.id, q); } if (q.o.M.size) O.push(q.o); }
  }
  /** úseky, pred ktorými má mať hráč Stoj: vlak oproti alebo vlak na zhlaví */
  get prek() { return this.str.prek.concat(this.zhl.prek); }
  /** cesty hráčov pre zhlavia: koľaje pod vlakom a pred ním, [hrana, smer, vzdialenosť začiatku od čela] */
  cestyHracov(ja, cesta, O) {
    const H = [], pod = (o) => { const P = [...o.M].map(([e, r]) => [e, r[2] * (o.sm || 1), -1]); return (o.sm || 1) < 0 ? P.reverse() : P; }, S = this.h.S, spoj = (P, C) => { for (const c of C) { const z = P[P.length - 1]; if (z && z[0] === c[0]) continue; P.push(c); } return P; };
    if (ja && S.front && S.run) { const n = this.h.navest && (this.h.navest.L || []).find((q) => q.n.kind === 'm' && q.stav === 'stoj'); H.push({ id: 'ja', v: S.v, stoj: n ? n.d : undefined, P: spoj(pod(ja), cesta.map((q) => [q.e, q.sign, q.d0])) }); }
    for (const o of O) if (o.hrac && o.id !== 'ja') { const P = pod(o), C = []; let d = 0; const z = P[P.length - 1]; if (z && this.h.net.edges[z[0]]) { const E = this.h.net.edges[z[0]], r = o.M.get(z[0]); d = z[1] > 0 ? E.len - r[1] : r[0]; } for (const [e, s] of o.cesta || []) { const E = this.h.net.edges[e]; if (!E) break; if (o.M.has(e)) continue; C.push([e, s, d]); d += E.len; } H.push({ id: 'h' + o.id, v: o.v, P: spoj(P, C) }); }
    return H;
  }
  /** najbližšia prekážka na ceste [[hrana, smer, odkiaľ]]: { gap, o, oproti } */
  prekazka(C, O, sam, max) {
    const N = this.h.net; let d = 0, best = null; for (const [e, q, s0] of C) { const E = N.edges[e]; if (!E || d > max) break; const s = s0 === undefined ? (q > 0 ? 0 : E.len) : s0; for (const o of O) { if (o.id === sam) continue; const r = o.M.get(e); if (!r) continue; const x = q > 0 ? (r[1] < s ? 1e9 : Math.max(0, r[0] - s)) : (r[0] > s ? 1e9 : Math.max(0, s - r[1])); if (x < 1e8 && (!best || d + x < best.gap)) best = { gap: d + x, o, oproti: r[2] * (o.sm || 1) === -q }; } if (best) return best; d += q > 0 ? E.len - s : s; } return null;
  }

  /** každý snímok; zab = vlaky, ktoré vedú hráči; cudzi = telesá ostatných hráčov */
  update(dt, graf, zab, cudzi) {
    const { net, center, S } = this.h, now = teraz(), t = performance.now(), ub = Math.max(0, now - (this.pos || now)); this.pos = now; this.pred = null; this.zvuk = null; this.ext = []; if (graf && this.trate && !graf.trate) { graf.trate = this.trate; graf.zmena = true; } if (this.trate && !net.smer) net.smer = smeryKolaji(this.trate); if (graf) graf.krok(now); if (!graf || !this.trate || !S.ready) { if (this.V.size) this.reset(); return; }
    if (t - this.tV > 400) { // výber najbližších
      this.tV = t; this.str.krok(graf, now, S.front && !S.pohlad && !S.cest ? this.teleso(this.h.vlak, 'ja', { sm: S.v * S.flip < -0.1 ? -1 : 1 }) : null, this.h.I.path || [], zab); const K = []; if (this.zap && !this.volno) for (const T of graf.dnes(now)) { if (zab && zab.has(T.id)) continue; const p = graf.poloha(T, now - (this.off.get(T.id) || 0)); if (!p) continue; const d = Math.hypot(net.X(p.x * 1e7) - center.x, net.Z(p.y * 1e7) - center.z); if (d < DOHLAD + (this.V.has(T.id) ? 400 : 0)) K.push({ T, d }); } K.sort((a, b) => a.d - b.d); this.K = K.slice(0, this.max); const id = new Set(this.K.map((q) => q.T.id)); for (const [k, g] of this.V) if (!id.has(k) || g.gen !== net.gen || (g.vrak && !g.T.hav)) this.von(k, g); for (const [k, q] of this.skryte) if (t > q) this.skryte.delete(k);
    }
    const ja = S.pohlad || S.cest ? null : this.teleso(this.h.vlak, 'ja', { v: S.v, sm: S.v * S.flip < -0.1 ? -1 : 1 }), O = this.volno ? [] : (cudzi || []).slice(), HR = O.length; if (ja && S.front) O.push(ja); if (this.h.odstavene) for (const V of this.h.odstavene()) { const o = this.teleso(V, 'odst' + V.id, { v: 0, sm: 1, cislo: 'odstavené vozne' }); if (o) O.push(o); } this.zataras(graf, now, O); for (const g of this.vraky.values()) if (g.t) O.push(g.t); for (const [id, g] of this.V) if (g.ok && g.t) O.push(g.t); void HR;
    const cesta = this.h.I.path || [], moja = new Map(); for (const q of cesta) { if (q.d0 > 4500) break; moja.set(q.e, q.sign); }
    if (ja) ja.cesta = new Map(cesta.map((q) => [q.e, q.sign]));
    const naV = new Set([...this.V].filter(([, g]) => g.ok && g.t).map(([id]) => id)); for (const id of [...this.zhl.Z.keys()]) if (typeof id !== 'string' && !naV.has(id)) this.zhl.zmaz(id); /* skrytý vlak nič neberie */ if (!this.volno) this.zhl.hraci(this.cestyHracov(ja, cesta, O), Math.min(1, ub / 1000));
    for (const { T } of this.K || []) {
      const g0 = this.V.get(T.id); let of = this.off.get(T.id) || 0; if (g0 && g0.rate !== undefined && !T.hav) { const r = this.doc.has(T.id) || (ub > 1200 && g0.pr) ? 0 : g0.rate; if (r < 1) of += ub * (1 - r); else if (of > 0) of = Math.max(0, of - ub * 0.15); if (of > 9e5 && !(g0.pr && g0.pr.o.vrak) || (g0.pr && g0.pr.oproti && g0.pr.o.T && !g0.pr.o.vrak && g0.stal > 40 && g0.pr.o.v < 0.3 && T.id > g0.pr.o.T.id)) { /* dva automatické vlaky čelom proti sebe na jednej koľaji: jeden ustúpi */ this.skryte.set(T.id, t + 6e5); of = 0; } if (of) this.off.set(T.id, of); else this.off.delete(T.id); } const p = graf.poloha(T, now - of); if (!p || this.skryte.has(T.id)) { const g = this.V.get(T.id); if (g) { this.vidno(g, false); g.t = null; } continue; }
      { const h = this.doc.get(T.id); if (h) { if (T.hav || now > h.koniec) this.doc.delete(T.id); else { p.v = 0; p.havaria = h; } } }
      let g = this.V.get(T.id); if (!g) { if (t - this.tN < 700) continue; this.tN = t; const { rus, voz } = this.zlozenie(T); g = this.postav(voz, rus); g.rad = rus; g.el = this.h.jeEl(rus); g.novy = 1; g.vrak = 0; g.t = null; g.rate = undefined; g.pr = null; this.V.set(T.id, g); } g.T = T;
      let rate = 1, d = this.hlas(T, p, g.V); if (d && !p.havaria && !this.volno && this.vyhniSa(T, g, d, O, t)) d = this.hlas(T, p, g.V); if (!d) { this.vidno(g, false); g.t = null; continue; }
      if (!p.havaria) { // brzdenie pred prekážkou a čakanie na voľnú jednokoľajku
        const q = this.prekazka([[d.e, d.d, d.s], ...d.c], O, T.id, 1800), cuz = q && (q.o.id === 'ja' || q.o.hrac || q.o.vrak || (q.oproti && q.o.ob && !this.ob.has(T.id)) || (!q.oproti && (q.o.v < 0.5 || of > 1500 || (this.off.get(q.o.id) || 0) > 1500)) || (q.gap < (q.oproti ? brzd(p.v) + brzd(q.o.v) : brzd(p.v) - brzd(q.o.v)) + 90)); g.pr = null; if (!cuz) g.vch = 0;
        if (cuz) { const gap = q.gap - 3.4, ciel = q.oproti && Math.abs(q.o.v) > 1 && (q.o.id === 'ja' || q.o.hrac) ? 160 : 45, hs = !p.stoji && !q.o.vrak && (q.o.id === 'ja' || q.o.hrac) && Math.abs(q.o.v || 0) < 0.5 ? this.str.vchod([[d.e, d.d, d.s], ...d.c], q.gap) : 0; g.vch = hs && (g.vch || (hs - 10) * 1.24 >= (g.vs === undefined ? p.v : g.vs) ** 2) ? 1 : 0; /* na koľaj, kde stojí hráč, vlak nevojde: počká pred vchodovým návestidlom, ak pred ním ešte zabrzdí */
          const vm = Math.sqrt(Math.max(0, 2 * 0.62 * (g.vch ? hs - 10 : gap - ciel))); g.pr = { ...q, gap }; if (p.stoji && gap < 900) rate = 0; else if (vm < p.v) rate = p.v ? vm / p.v : 1; }
        if (p.stoji && rate && ja && T.Z[p.i + (p.i ? 0 : 0)] && p.i < T.Z.length - 1) { const u = this.trate.u[(this.trate.t[T.id % 10000] || [])[p.i]]; if (u) for (let k = 2; k < u.length; k += 2) { const e = u[k] >> 1, sg = u[k] & 1 ? -1 : 1, r = ja.M.get(e); if (this.ob.has(T.id) && this.ob.get(T.id).povodne.some((q) => q[0] === e)) continue; if ((r && r[2] * ja.sm === -sg && Math.abs(S.v) > 0.5) || (Math.abs(S.v) > 1 && moja.get(e) === -sg)) { rate = 0; break; } } }
      }
      if (!p.havaria && !this.volno) { // zhlavie, cez ktoré má cestu hráč alebo iný vlak
        const kam = this.zhl.vlak(T.id, d, g.vs === undefined ? p.v : g.vs, g.V.len, p.stoji, Math.min(1, ub / 1000), p.stoji && !p.havaria ? p.este : 0); if (kam < 0 && kam !== null) { g.novy = 1; g.t = null; for (let k = O.length - 1; k >= 0; k--) if (O[k].id === T.id) O.splice(k, 1); this.skryte.set(T.id, t + (kam === -1 ? 6e5 : 15000)); if (kam === -1) this.off.delete(T.id); this.vidno(g, false); continue; }
        if (kam !== null) { if (p.stoji) { if (kam < 300) rate = 0; } else { const vm = Math.sqrt(2 * 0.62 * Math.max(0, kam - 2)); if (vm < p.v * rate) rate = vm / p.v; } }
      }
      if (!p.havaria) {
        const q = g.pr, vc = g.nudza > Date.now() ? 0 : p.v * rate, dtr = Math.min(0.3, ub / 1000), nu = g.nudza > Date.now() && p.v >= 0.01, zast = this.str.stop.has(T.id) && g.vs !== undefined, rozr = nu || (q && this.rozrusene(T.id, q.o, of)), stare = g.novy || !g.ok || g.vs === undefined || ub > 1200 ? vc : g.vs; let vs = p.v < 0.01 ? 0 : Math.min(vc, zast ? Math.max(0, stare - 0.7 * dtr) : stare + ROZJ * dtr); if (rozr && p.v >= 0.01) vs = Math.max(vs, Math.min(p.v, stare - NUDZA * dtr));
        if (q && q.gap < 60) { if (g.kt !== q.o.id) { g.kt = q.o.id; g.kg = q.gap; } } else if (!q) g.kt = null;
        if (q && q.gap <= 0.3 && vs > 0) { const o = q.o, vr = Math.abs(q.oproti ? vs + Math.abs(o.v || 0) : vs - Math.abs(o.v || 0)); if (vr >= TUK && rozr && !o.hrac && g.kt === o.id && g.kg > 2 && (o.id !== 'ja' || S.havaria)) this.narazAi(T, g, q, vr, now, of); vs = 0; }
        g.vs = vs; rate = p.v > 0.01 ? vs / p.v : 1; if (p.stoji && this.str.drz.has(T.id)) rate = 0; // hráč má postavenú cestu oproti
        const cu = this.str.ustup(T, g, p, Math.min(0.3, ub / 1000), now, !p.stoji || this.str.drz.has(T.id) || now - this.str.odch.t < 5000, graf), uh = Math.abs(g.vs || 0) < 0.1 && this.str.uhne(T.id, now); if (cu === null || uh) { g.novy = 1; g.t = null; g.rate = 1; g.vs = 0; for (let k = O.length - 1; k >= 0; k--) if (O[k].id === T.id) O.splice(k, 1); this.skryte.set(T.id, t + (uh ? 6e5 : 15000)); this.vidno(g, false); continue; } if (cu) { g.vs = 0; rate = -cu / p.v; }
      } else g.vs = 0;
      // hráč práve vystupuje alebo nastupuje: vlak ešte chvíľu počká
      if (p.stoji || p.havaria) g.drz = 0; else if (g.stal > 0 && (g.drz || 0) < 45 && this.pocka && this.pocka(T.id)) { g.drz = (g.drz || 0) + ub / 1000; rate = 0; g.vs = 0; }
      g.rate = rate; d.v = p.v * rate; const v = sleduj(g.V, g.N, d, 0, dt); if (v === null) { this.vidno(g, false); g.t = null; continue; }
      { // na obsadenej koľaji sa vlak neukáže; kontrola platí pri každom novom zobrazení, nie len prvý raz
        const x = this.teleso(g.V, T.id), nove = g.novy || !g.ok, kryje = (o, m) => o.id !== T.id && x && [...x.M].some(([e, r]) => { const y = o.M.get(e); return y && y[0] < r[1] + m && y[1] > r[0] - m; });
        if (x && !p.havaria && O.some((o) => (o.id === 'ja' || o.hrac ? kryje(o, nove ? 60 : -5) : kryje(o, nove ? 15 : 0)))) { g.novy = 1; g.t = null; for (let k = O.length - 1; k >= 0; k--) if (O[k].id === T.id) O.splice(k, 1); this.skryte.set(T.id, t + 15000); if (O.some((o) => o.id === 'ja' && kryje(o, 60))) { this.str.cuva.set(T.id, { stav: 'prec', t: now }); g.rate = 1; } this.vidno(g, false); continue; } g.novy = 0; }
      this.vidno(g, true); this.kresli(g, v, dt, p.havaria); g.v = v; g.stal = Math.abs(v) < 0.05 ? (g.stal || 0) + dt : 0; g.t = this.teleso(g.V, T.id, { v: Math.abs(v), cislo: T.cislo, T, g, dalej: d.c, vrak: !!p.havaria, ob: this.ob.has(T.id) }); if (p.havaria) g.vrak = 1; if (g.t) { const k = O.findIndex((o) => o.id === T.id); if (k >= 0) O[k] = g.t; else O.push(g.t); }
      { // najbližší vlak znie z miesta, kde je jeho najbližšia časť, motor z miesta rušňa
        const c = this.h.cam.position, M = this.h.cam.matrixWorld.elements, L = g.L.body.position, dl = Math.hypot(L.x - c.x, L.z - c.z); let D = dl, B = L; for (const w of g.V.voz) { const q = Math.hypot(w.G.position.x - c.x, w.G.position.z - c.z); if (q < D) { D = q; B = w.G.position; } }
        const pan = (p, d) => Math.max(-1, Math.min(1, ((p.x - c.x) * M[0] + (p.z - c.z) * M[2]) / Math.max(4, d))), vp = (p, d) => -((p.x - c.x) * M[8] + (p.z - c.z) * M[10]) / Math.max(4, d); if (!this.zvuk || D < this.zvuk.d) this.zvuk = { id: T.id, d: D, v: Math.abs(v), pan: pan(B, D), vp: vp(B, D), dl, panl: pan(L, dl), vpl: vp(L, dl), rad: g.rad, el: g.el }; }
      // pre závory na priecestiach
      const path = new Map(); let q0 = d.d > 0 ? net.edges[d.e].len - d.s : d.s; path.set(d.e, { d0: 0, from: d.s, sign: d.d }); for (const [e, q] of d.c) { const E = net.edges[e]; if (!E || q0 > 1600) break; path.set(e, { d0: q0, from: q > 0 ? 0 : E.len, sign: q }); q0 += E.len; } this.ext.push({ path, v: Math.abs(v), veh: [[g.L.body.position.x, g.L.body.position.z, 16], ...g.V.voz.map((w) => [w.G.position.x, w.G.position.z, 19])] });
    }
    this.vrakyHracov(graf, dt, now); this.O = O; { const Q = new Set(); for (const o of O) if (o.id !== 'ja' && Math.abs(o.v || 0) < 0.3) for (const e of o.M.keys()) Q.add(e); net.stojace = Q; } this.zhl.stoj(S.run && !S.havaria && !this.volno ? cesta : [], (id) => { const g = this.V.get(id); return g ? g.T.cislo : ''; }); this.hrac(O, ja, cesta, t);
    const M = []; for (const [id, g] of [...this.V, ...this.vraky]) if (g.ok && g.vrak && g.hv) { const b = g.hv.zad ? (g.V.voz[g.V.voz.length - 1] || { G: g.L.body }).G.position : g.L.body.position; M.push([id, b.x, b.y, b.z, g.hv.ohen ? g.hv.sila || 0.5 : 0.12, g.hv.ohen]); } if (S.havaria) { const b = S.havaria.miesto; M.push(['ja', b.x, b.y, b.z, S.havaria.sila, 1]); } this.nic.krok(dt); M.push(...this.nic.dymy()); this.dym.update(M, dt, 1 - this.h.noc() * 0.85);
  }
  kresli(g, v, dt, hv) {
    g.dist += Math.abs(v) * dt; g.w += v * dt / this.h.spec().wheel; this.h.polozLoko(g.L, g.V, 1, g.w); g.V.pose(g.dist, g.w, v); hybStieracmi(g.L, dt, DAZD.value, v < 0); g.V.blizko(this.h.cam); if (g.L.model) dialka(g, this.h.scene, hv ? null : this.h.cam);
    if (hv) { const s = hv.stav && (hv.stav[g.kto] || hv.stav[g.T && g.T.id]) || {}; g.hv = { sila: hv.sila ?? 0.5, zad: s.zad }; if (hv.prace >= 2) { this.vidno(g, false); g.hv = null; return; } g.hv.ohen = hv.prace ? 0 : 1; for (const l of g.L.lamps || []) l.white.visible = l.red.visible = false; if (g.L.halo) g.L.halo.visible = false; const kl = (hv.x || 0) + ',' + (hv.y || 0) + ',' + (g.kto || (g.T && g.T.id)); this.nic.vrak(g.L, g.V, s, { kl, sila: g.hv.sila, x: hv.x, y: hv.y, t: this.nic.cas(kl, teraz() - hv.cas < 15000), zasId: g.kto || (g.T && g.T.id) }); }
  }
  /** vraky vlakov hráčov, polohu poslal hráč pri havárii */
  vrakyHracov(graf, dt, now) {
    const { net, center } = this.h, z = new Set(), POS = new Map(); for (const h of graf.hav) if (now <= h.koniec) for (const u of h.hraci || []) { const p = POS.get(u.ja ? 'ja' : u.id); if (!p || h.cas > p.cas) POS.set(u.ja ? 'ja' : u.id, h); } // jeden hráč má na trati len jeden vrak, zo svojej poslednej nehody
    if (!this.volno) for (const h of graf.hav) { if (now > h.koniec) continue; for (const u of h.hraci || []) { if (!u.poz || (this.h.S.havaria && u.ja) || POS.get(u.ja ? 'ja' : u.id) !== h) continue; const k = 'v' + h.id + '-' + u.id, x = net.X(u.poz.x * 1e7), y = net.Z(u.poz.y * 1e7); if (Math.hypot(x - center.x, y - center.z) > DOHLAD || u.poz.P.some((q) => !net.edges[q[0]])) continue; z.add(k); let g = this.vraky.get(k); if (g && g.gen !== net.gen) { this.zrus(g); g = null; } if (!g) { const rus = zakTyp(u.poz.rus || '350'), m = najdiRusen(rus); g = this.postav(u.poz.voz, rus, m ? { [rus]: ohoreny(m, rus === u.poz.rus ? null : vzhlad(u.poz.rus).f) } : null); g.vrak = 1; g.kto = 'h' + u.id; this.vraky.set(k, g); } if (sleduj(g.V, g.N, { ...u.poz, v: 0 }, 0, dt) === null) { this.vidno(g, false); g.t = null; continue; } this.vidno(g, true); this.kresli(g, 0, dt, h); g.t = this.teleso(g.V, k, { vrak: true, cislo: u.cislo || 'havarovaný vlak' }); } }
    this.docV = this.docV.filter((h) => now < h.koniec && !graf.hav.some((q) => q.odst && q.odst.kod === h.odst.kod)); if (!this.volno) for (const h of [...graf.hav, ...this.docV]) { // vozne, do ktorých niekto narazil
      const u = h.odst; if (!u || !u.poz || now > h.koniec || !u.poz.voz.length) continue; const k = 'o' + (u.kod || h.id); if (z.has(k) || Math.hypot(net.X(u.poz.x * 1e7) - center.x, net.Z(u.poz.y * 1e7) - center.z) > DOHLAD || !u.poz.P.length || !net.edges[u.poz.e] || u.poz.P.some((q) => !net.edges[q[0]])) continue; z.add(k); let g = this.vraky.get(k); if (g && g.gen !== net.gen) { this.zrus(g); g = null; }
      if (!g) { const V = new Vlak(this.h.scene, net), P = new THREE.Group(); V.spolu = true; V.set(u.poz.voz, BEZ); V.nl = u.poz.nl; V.zPolohy(u.poz); g = { V, gen: net.gen, vrak: 1, ok: true, L: { body: P, head: new THREE.Group(), bogies: [] }, w: 0, dist: 0 }; this.vraky.set(k, g); }
      this.vidno(g, true); g.V.pose(0, 0, 0); g.V.blizko(this.h.cam); g.L.body.position.copy(g.V.voz[0].G.position); g.t = this.teleso(g.V, k, { vrak: true, cislo: 'havarované vozne' }); if (h.prace >= 2) { this.vidno(g, false); g.hv = null; continue; }
      g.hv = { sila: h.sila ?? 0.5, zad: u.zad, ohen: 0 }; this.nic.vrak(g.L, g.V, u, { kl: k, sila: g.hv.sila, x: h.x, y: h.y, t: this.nic.cas(k, teraz() - (h.cas || 0) < 15000) });
    }
    for (const [k, g] of this.vraky) if (!z.has(k)) { this.zrus(g); this.vraky.delete(k); }
  }
  /** čo má hráč pred sebou a či sa s niečím nezrazil */
  hrac(O, ja, cesta, t) {
    const { S, I } = this.h; if (!ja || S.havaria || !S.run || S.sleduj) return; const C = cesta.map((q, i) => (i ? [q.e, q.sign] : [q.e, q.sign, q.from])), q = this.prekazka(C, O.filter((o) => !String(o.id).startsWith('odst')), 'ja', 3500), naraz = (o, gap, oproti, ktoNaraza) => {
      const b = this.bliz.get(o.id); this.bliz.set(o.id, { g: gap, t }); if (gap > 0.4 || !b || (b.g > 60 && !b.bol)) { if (gap > 0.4) this.bliz.get(o.id).bol = 1; return; } if (!b.bol) { this.bliz.get(o.id).bol = b.bol; return; } const vr = oproti ? Math.abs(S.v) + Math.abs(o.v) : Math.abs(Math.abs(S.v) - Math.abs(o.v)); if (vr < (Math.min(Math.abs(S.v), Math.abs(o.v || 0)) < 0.3 ? TUK : 2.8)) { /* pomalý dotyk nie je havária */ if (ktoNaraza === 'ja') { S.v = 0; S.power = 0; S.tract = 0; if (vr > 0.15 && t - (this.tuk || 0) > 1500) { this.tuk = t; this.h.tuknutie(o, vr); } } return; } this.bliz.clear(); this.zrazka(o, { typ: oproti ? 'oproti' : 'zozadu', naraza: ktoNaraza, vr }); };
    if (q) { const gap = Math.max(0, q.gap - (I.over || 3.4)); this.pred = { d: gap, cislo: q.o.cislo || 'iný vlak', oproti: q.oproti, v: Math.abs(q.o.v || 0), vrak: q.o.vrak, id: q.o.id }; naraz(q.o, gap, q.oproti, 'ja'); if (S.havaria) return; }
    for (const g of this.V.values()) if (g.ok && g.pr && g.pr.o.id === 'ja' && g.t && !(q && q.o.id === g.t.id)) { naraz(g.t, g.pr.gap, g.pr.oproti, 'iny'); if (S.havaria) return; }
  }
  zrazka() { /* nastaví hra */ }
  /** smie z toho byť nehoda? Áno pri vozňoch, vrakoch a vlaku hráča, medzi dvoma automatickými vlakmi len keď ich niečo vyviedlo z poriadku */
  rozrusene(id, o, of) { return !o.T || o.vrak || of > 15000 || (this.off.get(o.id) || 0) > 15000; }
  /** automatický vlak do niečoho narazil: vlak a to, do čoho narazil, ostanú stáť ako vraky, hra nehodu zapíše */
  narazAi(T, g, q, vr, now, of) {
    const o = q.o, sila = +silaVlakov(vr).toFixed(2), strana = Math.random() < 0.5 ? 1 : -1, mA = g.V.mass, mB = this.hmota(o) || mA, stav = { [T.id]: { zad: false, strana, s: +podlaHmotnosti(vr, mA, mB).toFixed(2) } }, h = { id: 'l' + now + T.id, cas: now, koniec: now + 25000, sila, prace: 0, typ: q.oproti ? 'oproti' : 'zozadu', stav, vlaky: [T.id], tp: { [T.id]: now - of }, hraci: [] }; this.doc.set(T.id, h);
    if (o.T && !o.vrak) { stav[o.T.id] = { zad: !q.oproti, strana: -strana, s: +podlaHmotnosti(vr, mB, mA).toFixed(2) }; h.vlaky.push(o.T.id); h.tp[o.T.id] = now - (this.off.get(o.T.id) || 0); this.doc.set(o.T.id, h); }
    this.nehoda(h, { T, o, vr, miesto: g.L.body.position.clone() });
  }
  /** hmotnosť vlaku alebo vozňov, do ktorých sa narazilo; 0 = nevie sa */
  hmota(o) { return (o.g && o.g.V.mass) || (this.h.hmota && this.h.hmota(o)) || 0; }
  nehoda() { /* nastaví hra */ }
  /** body pre malú mapu */
  body() { return [...this.V.values(), ...this.vraky.values()].filter((g) => g.ok).map((g) => ({ p: g.L.body.position, vrak: g.vrak })); }
}
