// Posun v stanici: úlohy s vozňami na odstavných koľajach. Navigátor hľadá cestu cez výhybky aj s úvraťami, stavia ich a hovorí, kam ísť.
// Spúšťa sa z jazdy online (typ Posunovač v src/vyber.js), ostatné vlaky a hráči jazdia ďalej. Vozne úlohy vidí len hráč, na server sa neposielajú.
// Vozne patria spriahlu (src/spriahlo.js). Smer sg = +1 vpred, −1 vzad z pohľadu rušňovodiča; vstup nx = hrana * 2 + koniec, ktorým sa na ňu ide.
import * as THREE from 'three';
import { posunDielu } from './dvojica.js';
import { VAGONY } from './modely/vagony/index.js';
import { ODZNAKY, suma } from './misie.js';
import { NASYPKY, NAKLAD } from './modely/stavby/nasypky.js';
import { NAS_V } from './nasypka.js';
import { pokynPosunu, pripoj } from './navod-posun.js';
import { rozbehni, slova } from './navod-nakladky.js';
import { dotyk } from './telefon.js';
import { Stopy } from './stopy.js';
import { POSUN_MISIE } from './posun-misie.js';
import { nastavMisieStanic } from './misie-stanic.js';

/** stanice, z ktorých posunovač nakladá na násypke */
export const STANICE_S_NASYPKOU = [...new Set(NASYPKY.map((m) => m.stanica))];
const KU_NASYPKE = 2600, VOLNE = 12, OKOLIE = 1500, DRUHY = ['EAN', 'EAD', 'ES', 'GBQ', 'HBI', 'RIL', 'SHI', 'SHB', 'TAE', 'TDS', 'HAD', 'UAC', 'ZAC', 'EAS', 'EAM', 'FAL', 'FAN', 'FAC', 'UAD', 'HAB', 'HBB', 'RES', 'RIS', 'SGS', 'SNP', 'SPS', 'SDG', 'SDC', 'LAD', 'ZAE', 'ZAS'], slovo = (n) => (n === 1 ? 'vozeň' : n < 5 ? 'vozne' : 'vozňov');
const dlzka = (V) => V.reduce((a, v) => a + (v.z ? v.z.len : v), 0);

/** voľné miesto za vstupom nx: vráti výhybky [kľúč, poradie], alebo null, keď sa tam d metrov nezmestí */
export function izba(net, nx, d, zakaz, hlbka = 0) {
  const e = nx >> 1, E = net.edges[e]; if (!E || zakaz.has(e) || hlbka > 14) return null; if (E.len >= d) return []; const k = nx ^ 1, L = net.links.get(k); if (!L) return null;
  for (let i = 0; i < L.length; i++) { const r = izba(net, L[i], d - E.len, zakaz, hlbka + 1); if (r) return [[k, i], ...r]; } return null;
}
/** najkratší posun. vl = { celo: { 1: { l, over }, '-1': … }, P: hrany od konca po čelo v osi vlaku, flip, L, stoji(sg) → na koľaji pred týmto čelom stoja vozne }; ciel = { hrany, vstup(nx, sg) → koľko metrov za vstupom je hotovo, alebo −1; tu(sg) → koľko metrov chýba, keď už čelo na cieľovej koľaji je, alebo −1 }.
 *  Vráti { sg, d: metre po najbližšie zastavenie, sw: výhybky, obrat: ešte sa bude meniť smer, spolu, kon: smer pri príchode, nx } */
export function najdi(net, vl, ciel, zakaz, teraz = 0) {
  const plne = ciel.stoji ? new Set([...zakaz, ...ciel.hrany]) : zakaz; // cez vozne, po ktoré ide, sa nedá prejsť ani sa medzi nimi otočiť
  const D = new Map(), pr = new Map(), hot = new Set(), H = [], daj = (id, c, od) => { if (!hot.has(id) && !(D.get(id) <= c)) { D.set(id, c); pr.set(id, od); H.push([c, id]); } }, ID = (nx, sg) => nx * 2 + (sg > 0 ? 1 : 0); let naj = null;
  const susedia = (key, c, sg, od) => { const L = net.links.get(key); if (L) L.forEach((nx, i) => { if (net.edges[nx >> 1]) daj(ID(nx, sg), c + (L.length > 1 ? 4 : 0), { od, sw: [[key, i]], obrat: false, d: c }); }); };
  for (const sg of [1, -1]) {
    const c = vl.celo[sg], pok = teraz && teraz !== sg ? 80 : 0, t = ciel.tu(sg); if (t >= 0 && (!naj || t + pok < naj.spolu)) naj = { sg, d: t, sw: [], obrat: false, spolu: t + pok, kon: sg, nx: -1 };
    const E = net.edges[c.l.e], von = c.l.d * sg > 0, key = c.l.e * 2 + (von ? 1 : 0), zb = (von ? E.len - c.l.s : c.l.s) - c.over; const pred = vl.stoji(sg); if (!pred) susedia(key, Math.max(0, zb) + pok, sg, { sg, pok });
    // vlak stojí cez výhybku: popôjde, kým ju neuvoľní, a vráti sa druhou vetvou
    const os = sg * vl.flip, P = os > 0 ? vl.P : vl.P.slice().reverse().map((p) => ({ e: p.e, d: -p.d })), z = vl.celo[-sg]; let m = 0;
    for (let j = 1; j < P.length; j++) { const Q = P[j - 1], O = net.edges[Q.e]; m += j === 1 ? (Q.d > 0 ? O.len - z.l.s : z.l.s) : O.len; const nx = P[j].e * 2 + (P[j].d > 0 ? 0 : 1), L = net.links.get(nx); if (!L || L.length < 2) continue; const treba = m + VOLNE + z.over; let sw = []; if (treba > zb) { if (pred) continue; const V = net.links.get(key) || []; sw = null; for (let i = 0; i < V.length && !sw; i++) { const r = izba(net, V[i], treba - Math.max(0, zb), plne); if (r) sw = [[key, i], ...r]; } if (!sw) continue; }
      L.forEach((b, i) => { if (b >> 1 !== Q.e && net.edges[b >> 1]) daj(ID(b, -sg), treba + pok + 60, { od: { sg, pok }, sw, obrat: true, d: treba + pok, po: [[nx, i]] }); }); }
  }
  let n = 0; while (H.length && n++ < 6000) {
    let b = 0; for (let i = 1; i < H.length; i++) if (H[i][0] < H[b][0]) b = i; const [c, id] = H.splice(b, 1)[0]; if (hot.has(id)) continue; hot.add(id); if (c > 9000 || (naj && c >= naj.spolu)) break; const nx = id >> 1, sg = id & 1 ? 1 : -1, e = nx >> 1, E = net.edges[e];
    if (ciel.hrany.has(e)) { const v = ciel.vstup(nx, sg); if (v < 0 && ciel.stoji) continue; if (v >= 0 && (!naj || c + v < naj.spolu)) { const K = []; for (let q = id; typeof q === 'number'; q = pr.get(q).od) K.push(pr.get(q)); K.reverse(); const s0 = K[0].od, i = K.findIndex((q) => q.obrat), sw = []; for (let j = 0; j < (i < 0 ? K.length : i + 1); j++) sw.push(...K[j].sw); naj = { sg: s0.sg, d: (i < 0 ? c + v : K[i].d) - s0.pok, sw, obrat: i >= 0, spolu: c + v, kon: sg, nx }; } if (v >= 0) continue; }
    if (zakaz.has(e)) continue; susedia(nx ^ 1, c + E.len, sg, id); const L = net.links.get(nx); if (L && L.length > 1) { const r = izba(net, nx, vl.L + VOLNE, plne); if (r) L.forEach((q, i) => { if (net.edges[q >> 1]) daj(ID(q, -sg), c + vl.L + VOLNE + 60, { od: id, sw: r, obrat: true, d: c + vl.L + VOLNE, po: [[nx, i]] }); }); }
  }
  return naj;
}

export class Posun {
  /** h = { app, S, net, scene, vlak, spr, celo(sg), spec(), stanica() → stanica, toast, dist, dist, esc, snd, klavesy(text), rucna(), blizi() → názov prichádzajúceho vlaku alebo '', stanicaI() → číslo stanice, api(telo) alebo null pre neprihláseného } */
  constructor(h) { this.h = h; this.stopy = new Stopy(this); this.u = null; this.t = 0; const el = this.el = document.createElement('div'); el.className = 'mt-pos'; el.hidden = true; el.onclick = (e) => { const b = e.target.closest('[data-q]'); if (!b) return; b.blur(); if (b.dataset.q === 'odvoz') { const q = this.O && this.O[+b.dataset.i]; if (q) { this.el.querySelectorAll('button').forEach((x) => { x.disabled = true; }); this.h.odvoz.start(q).finally(() => this.el.querySelectorAll('button').forEach((x) => { x.disabled = false; })); } } else if (b.dataset.q === 'stopa') this.stopy.klik(+b.dataset.i); else if (b.dataset.q === 'dalsi') this.start(); else this.zrus(); }; this.mat = new THREE.MeshBasicMaterial({ color: 0xffb52e, transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, side: THREE.DoubleSide }); }
  /** odťahuje hráč cudzie vozne? vráti ich označenie v spriahle ('v' + číslo) alebo '' */
  get odt() { return this.akt && this.u.odt ? 'v' + this.u.odt : ''; }
  /** misia Odtiahnutie vozňov: r = odpoveď servera (mytn_odt_zac). Vozne sú skutočné, vidia ich všetci */
  odtiahni(r) {
    this.zrus(); const { spr, S, toast, esc } = this.h; for (const o of spr.vsetky) if (String(o.id)[0] === 'm') spr.zmaz(o.id); spr.nech = false; spr.plny = 0; S.napVsade = 1; this.t = 0;
    this.u = { nazov: 'odtiahnutie vozňov', odt: r.vozne, n: r.n, K: r.kolaje, do: r.do, id: r.id, eur: r.peniaze, xp: r.xp, meno: r.meno, kroky: [{ vezmi: -1 }, { odstav: -1 }], sady: [], i: 0, t: 0, narazy: 0, spoje: 0, bolo: 0, stanica: this.h.stanica().name };
    toast(`<b>Odtiahnutie vozňov.</b> Pripoj ${r.n} ${slovo(r.n)} hráča ${esc(r.meno)} a odstav ${r.n === 1 ? 'ho' : 'ich'} na vyznačenú bočnú koľaj.`, 'ok'); return true;
  }
  /** krok misie Odtiahnutie vozňov: { vezmi, o } alebo { odstav, n }; null = stav už vypísal sám */
  krokOdt(vl) {
    const u = this.u, { net, spr, vlak, toast } = this.h, V = vlak.voz, cas = Math.max(0, Math.ceil((u.do - Date.now()) / 60000)); u.cas25 = cas;
    if (!V.length) {
      u.i = 0; u.T = -1; if (!cas) { toast('Čas na odtiahnutie vozňov vypršal, vezme ich posunovač.', 'bad'); this.zrus(); return null; }
      const o = spr.vsetky.find((q) => String(q.id) === 'v' + u.odt), m = o ? null : spr.vsetky.find((q) => String(q.id)[0] === 'm'); u.hl = o ? 0 : (u.hl || 0) + 0.4; if (o || (m && u.hl > 14)) return { vezmi: 1, o: o || m };
      if (m) this.vypis('Vozne sú odpojené', 'Hlásim to dispečerovi…'); else if (u.hl > 60) { toast('Vozne už na trati nie sú, odťahovať ich netreba.'); this.zrus(); } else this.vypis('Pripravujem trasu', 'Čakám, kým sa načítajú vozne…'); return null;
    }
    u.i = 1; const zak = this.zabrate(null), dl = dlzka(V); if (u.T >= 0 && net.edges[u.T] && !zak.has(u.T) && (this.naMieste(u.T, V.length) || Math.abs(this.h.S.v) > 0.05 || najdi(net, vl, this.naKolaj(u.T, dl, vl, zak), zak))) return { odstav: u.T, n: V.length };
    let naj = null; for (const T of u.K) { const E = net.edges[T]; if (!E || E.depo || zak.has(T)) continue; const r = najdi(net, vl, this.naKolaj(T, dl, vl, zak), zak); if (r && (!naj || r.spolu < naj.s)) naj = { T, s: r.spolu }; }
    if (!naj) { this.pas(null); this.vypis('Hľadám voľnú koľaj', 'Odtiaľto na žiadnu nevedie cesta. Popôjdi za najbližšiu výhybku.'); return null; } u.T = naj.T; return { odstav: naj.T, n: V.length };
  }
  /** server zapísal odstavené vozne; q.nie = prečo ešte nie je odmena */
  odtHotovo(q) {
    const u = this.u; if (!u || !u.odt || u.hotovo) return; if (q.nie && !q.koniec) { this.h.toast(this.h.esc(q.nie), 'bad'); return; }
    u.hotovo = true; u.cas = u.t; this.pas(null); const { spr } = this.h; spr.nech = false; spr.plny = 0; if (q.nie) u.bez = q.nie; else { u.r = q; if (q.profil && this.h.profil) this.h.profil(q.profil); } this.h.snd.beep(1320, 0.3); this.zaver();
  }
  get akt() { return !!(this.u && !this.u.hotovo); }
  zrus() { const u = this.u; if (u && u.id && !u.hotovo && this.h.api) this.h.api({ akcia: 'zrusit', id: u.id }).catch(() => {}); this.u = null; this.stopy.zmaz(); this.el.hidden = true; this.pas(null); }
  /** hrany, na ktorých stoja vozne; bez = súprava, ktorá sa nepočíta */
  zabrate(bez) { const o = new Set(); for (const q of this.h.spr.vsetky) if (q !== bez) for (const p of q.P) o.add(p.e); return o; }
  vlak() { const { vlak, celo, S } = this.h; return { celo: { 1: celo(1), '-1': celo(-1) }, P: vlak.P, flip: S.flip, L: vlak.len, stoji: (sg) => { const c = celo(sg); return this.h.spr.vsetky.some((o) => this.h.spr.konce(o).some((q) => q.l.e === c.l.e && (q.l.s - c.l.s) * c.l.d * sg > 0)); } }; }
  /** cieľ „prísť k vozňom o“; voz = koľko vozňov už vlak má; z = koniec koľaje (0 alebo 1), z ktorého sa má prísť, nepovinné */
  kVoznom(o, vl, voz, z) {
    const { net, spr } = this.h, K = spr.konce(o), hrany = new Set(K.map((q) => q.l.e)), smie = (sg) => !voz || sg === -vl.flip, po = (e, s, dir) => { let b = -1; for (const q of K) if (q.l.e === e) { const d = (q.l.s - s) * dir - q.over; if (d > -9 && (b < 0 || d < b)) b = Math.max(0, d); } return b; };
    return { hrany, stoji: true, vstup: (nx, sg) => { if (!smie(sg) || (z !== undefined && (nx & 1) !== z)) return -1; const e = nx >> 1; return po(e, nx & 1 ? net.edges[e].len : 0, nx & 1 ? -1 : 1); }, tu: (sg) => { const c = vl.celo[sg]; if (!smie(sg) || !hrany.has(c.l.e) || (z !== undefined && (c.l.d * sg > 0 ? 0 : 1) !== z)) return -1; const d = po(c.l.e, c.l.s, c.l.d * sg); return d < 0 ? -1 : Math.max(0, d - c.over); } };
  }
  /** cieľ „odstaviť posledných m metrov vlaku na koľaj T“ */
  naKolaj(T, m, vl, zakaz) {
    const { net } = this.h, E = net.edges[T], von = (nx) => (net.links.get(nx ^ 1) || []).some((q) => net.edges[q >> 1] && !zakaz.has(q >> 1)), treba = (nx, sg) => { const cely = sg === vl.flip, d = (cely ? vl.L : m) + VOLNE; return E.len < d + 3 || (cely && !von(nx)) ? -1 : d; };
    return { hrany: new Set([T]), vstup: treba, tu: (sg) => { const c = vl.celo[sg]; if (c.l.e !== T) return -1; const dir = c.l.d * sg, d = treba(T * 2 + (dir > 0 ? 0 : 1), sg); return d < 0 ? -1 : Math.max(0, d - (dir > 0 ? c.l.s : E.len - c.l.s) - c.over); } };
  }
  /** stoja posledné n vozne vlaku celé na koľaji T? */
  naMieste(T, n) { const { vlak } = this.h, V = vlak.voz; if (V.length < n) return false; const a = V[V.length - n], b = V[V.length - 1], k = vlak.loko.bogie; const x = vlak.at(k + a.D - a.z.len / 2), y = vlak.at(k + b.D + b.z.bogie); return x.e === T && y.e === T; }
  naKolaji(T) { return this.h.spr.vsetky.filter((o) => this.h.spr.konce(o).every((q) => q.l.e === T)).reduce((a, o) => a + o.voz.length, 0); }

  /** pripraví novú úlohu; vráti false, keď na ňu stanica nemá koľaje */
  start(rnd = Math.random) {
    const { net, spr, vlak, S, toast, esc } = this.h, st = this.h.stanica(); this.zrus(); if (vlak.voz.length) { toast('Najprv odpoj svoje vozne (G).'); return false; } for (const o of spr.vsetky) if (String(o.id)[0] === 'm') spr.zmaz(o.id); spr.nech = false; spr.plny = 0;
    const moje = new Set(vlak.P.map((p) => p.e)), cudz = this.cudz = this.obsadene(), stred = new Set(st.on.map((o) => o.e)), T = []; net.edges.forEach((E, e) => { if (!E || E.main || E.depo || E.len < 60 || E.br.length || E.tu.length || moje.has(e) || cudz.has(e)) return; const p = net.at(e, E.len / 2), d = Math.hypot(p.x - st.x, p.z - st.z); if (d < OKOLIE + 900) T.push({ e, len: E.len, d: d + (stred.has(e) ? 400 : 0) }); });
    const vyber = (L) => L[rnd() * L.length | 0], typ = () => { const id = vyber(DRUHY.filter((q) => VAGONY[q])); return id; }, len = (V) => V.reduce((a, v) => a + ((VAGONY[v].roz || {}).len || 24.5), 0); const PLAN = [this.pristav, this.zostav, this.vyrad], NM = this.h.nasypky.okolo(st.x, st.z, KU_NASYPKE), nasyp = NM.length && this.minula !== 'nakladka' ? 45 : 0;
    for (let k = -nasyp; k < 90; k++) { const blizko = T.filter((q) => q.d < (k < 0 ? OKOLIE + 900 : k < 45 ? 900 : OKOLIE)); if (blizko.length < 2) continue; const p = (k < 0 ? this.nakladka : PLAN[(k + (rnd() * 3 | 0)) % 3]).call(this, { M: NM[0], vyber: (min, bez) => { const L = blizko.filter((q) => q.len >= min && !bez.includes(q.e)); return L.length ? vyber(L).e : -1; }, typ, len, rnd }); if (!p || !this.zvladne(p)) continue;
      for (const q of p.sady) { const E = net.edges[q.e], s = E.len / 2 + len(q.voz) / 2; spr.postav('m' + ++spr.n, { voz: q.voz, nl: p.prazdne || Math.random() < 0.5 ? '0'.repeat(q.voz.length) : '', P: [[q.e, 1]], e: q.e, s, d: 1 }); } this.minula = p.prazdne ? 'nakladka' : ''; this.u = { ...p, i: 0, t: 0, narazy: 0, spoje: 0, bolo: 0, stanica: st.name }; S.napVsade = 1; this.t = 0; this.prihlas(); this.krok(0.6); toast('<b>Posun: ' + esc(p.nazov) + '</b>. ' + p.t, 'ok'); return true; }
    toast('V stanici <b>' + esc(st.name) + '</b> nie je na posun dosť vhodných koľají. Vyber v ponuke Hrať online väčšiu, napríklad Ružomberok, Vrútky alebo Trnavu.', 'bad'); return false;
  }
  /** postaví vozne na stred koľaje; prvý je na strane, z ktorej sa na koľaj dá prísť */
  poloz(e, q) { const { net, spr } = this.h, E = net.edges[e]; if (!E) return false; const d = (net.links.get(e * 2 + 1) || []).length ? 1 : -1; return spr.postav('m' + ++spr.n, { voz: q.voz, nl: q.p ? '0'.repeat(q.voz.length) : '', P: [[e, d]], e, s: E.len / 2 + d * q.voz.reduce((a, v) => a + ((VAGONY[v].roz || {}).len || 24.5), 0) / 2, d }); }
  /** misia s pevným plánom zo src/posun-misie.js */
  startMisia(id) {
    const p = POSUN_MISIE[id], { net, spr, vlak, S, toast, esc } = this.h; if (!p) return false; this.zrus(); if (vlak.voz.length) { toast('Najprv odpoj svoje vozne (G).'); return false; } for (const o of spr.vsetky) if (String(o.id)[0] === 'm') spr.zmaz(o.id); spr.nech = false; spr.plny = 0;
    const cudz = this.cudz = this.obsadene(), K = [...new Set([...p.sady.map((q) => q.e), ...(p.skuska || p.kroky).map((k) => k.odstav).filter(Boolean)])]; if (K.some((e) => !net.edges[e] || cudz.has(e)) || !this.zvladne(p.skuska ? { ...p, kroky: p.skuska } : p) || !p.sady.every((q) => this.poloz(q.e, q))) { for (const o of spr.vsetky) if (String(o.id)[0] === 'm') spr.zmaz(o.id); toast('Koľaje pre túto misiu sú práve obsadené. Skús to o chvíľu znova.', 'bad'); return false; }
    this.minula = ''; this.u = { nazov: p.nazov, misia: id, limit: p.limit, sady: p.sady, kroky: p.kroky.slice(), i: 0, t: 0, narazy: 0, spoje: 0, bolo: 0, stanica: p.st, ...(p.volne ? { sp: this.stopy.zacni(p), tx: p.tx } : {}) }; S.napVsade = 1; this.t = 0; this.prihlas(); this.krok(0.6); toast('<b>' + esc(p.nazov) + '</b>. ' + p.t, 'ok'); return true;
  }
  /** koľaje, na ktorých stoja cudzie vozne a vlaky */
  obsadene() { const { spr } = this.h, o = new Set(); for (const q of spr.vsetky) if (String(q.id)[0] === 'v') for (const p of q.P) o.add(p.e); for (const q of spr.h.cudzie()) if (q.V.P) for (const p of q.V.P) o.add(p.e); return o; }
  /** prázdne vozne naložiť na násypke a odstaviť */
  nakladka({ vyber, len, rnd, M }) { const D = NAKLAD[M.naklad], v = D.co[rnd() * D.co.length | 0], V = Array(2 + (rnd() * 3 | 0)).fill(v), a = vyber(len(V) + 25, [M.e]), b = vyber(len(V) + 30, [M.e, a]); return a < 0 || b < 0 ? null : { nazov: 'nakládka, ' + M.nazov, t: `Zober ${V.length} prázdne vozne, prejdi s nimi popod násypku (${D.n}) a naložené ich odstav.`, prazdne: 1, sady: [{ e: a, voz: V }], kroky: [{ vezmi: a }, { naloz: M.nasypka, n: V.length }, { odstav: b, n: V.length }] }; }
  /** cieľ „prísť k násypke m“; dv = dĺžka vozňov. Za násypkou musí byť miesto, aby popod ňu prešli všetky vozne: tlačené samé, ťahané aj s rušňom */
  kNasypke(m, vl, dv, zakaz) {
    const { net } = this.h, len = net.edges[m.e].len, do_ = (nx) => (nx & 1 ? len - m.s : m.s), ide = (nx, sg) => !!izba(net, nx, do_(nx) + (sg === -vl.flip ? dv : vl.L) + 4, zakaz);
    return { hrany: new Set([m.e]), vstup: (nx, sg) => (ide(nx, sg) ? do_(nx) : -1), tu: (sg) => { const c = vl.celo[sg]; if (c.l.e !== m.e) return -1; const dir = c.l.d * sg, d = (m.s - c.l.s) * dir - c.over; return d < -1 || !ide(m.e * 2 + (dir > 0 ? 0 : 1), sg) ? -1 : Math.max(0, d); } };
  }
  /** vlak je pod násypkou: povie, ktorým smerom a ako rýchlo ďalej, a postaví výhybky pred čelom; null = treba k nej ešte prísť */
  podNasypkou(m, vl, uloha) {
    const { net, vlak, S, nasypky } = this.h, W = vlak.voz, V = W.filter((w) => w.nal < 0.9), vz = W.map((w) => nasypky.voci(m, w.G)), loko = this.h.telo(), lk = nasypky.voci(m, loko); if (!W.some((w) => nasypky.pod(m, w.G, w.z.len + 3)) && !(Math.abs(lk[1]) < 1.7 && Math.abs(lk[0]) < this.h.spec().len / 2 + 2)) return null; if (!V.length) return null;
    const v = Math.abs(S.v) * 3.6, stoji = v < 0.2, akt = nasypky.akt, w = V.slice().sort((a, b) => Math.abs(nasypky.voci(m, a.G)[0]) - Math.abs(nasypky.voci(m, b.G)[0]))[0], a = nasypky.voci(m, w.G)[0], os = vz[W.length - 1][0] < lk[0] ? 1 : -1; // os = kam ukazuje rušeň od vozňov v osi koľaje
    const teraz = S.rev > 0 ? 1 : -1, sg = !stoji && akt && akt.nal < 0.9 ? teraz : (-a * os > 0 ? 1 : -1) * vl.flip, kam = sg > 0 ? 'vpred' : 'vzad', i = W.indexOf(akt || w) + 1;
    if (!this.h.rucna()) { const c = vl.celo[sg], von = c.l.d * sg > 0, E = net.edges[c.l.e], key = c.l.e * 2 + (von ? 1 : 0), zb = (von ? E.len - c.l.s : c.l.s) - c.over, treba = Math.max(...V.map((q) => Math.abs(nasypky.voci(m, q.G)[0]) + q.z.len / 2)) + 4; if (treba > zb) { const L = net.links.get(key) || [], zak = this.zabrate(null); for (let j = 0; j < L.length; j++) { const r = izba(net, L[j], treba - Math.max(0, zb), zak); if (r) { for (const [k, q] of [[key, j], ...r]) if ((net.links.get(k) || []).length > 1) net.state.set(k, q); break; } } } }
    if (sg !== teraz) return this.pokyn(uloha, stoji ? rozbehni(S, sg, dotyk, `Popod násypku choď najviac ${NAS_V} km/h.`) : { t: `Zastav: ${slova(dotyk).brzdi}.`, p: `Potom pôjdeš ${kam}.` }) || true;
    { const p = `Plní sa vozeň ${i} z ${W.length} (${Math.round((akt || w).nal * 100)} %).`; this.pokyn(uloha, v > NAS_V + 0.7 ? { t: `Spomaľ na ${NAS_V} km/h: ${slova(dotyk).brzdi}.`, p: 'Vozne sa nestíhajú plniť.', zle: 1 } : (stoji && rozbehni(S, sg, dotyk, p)) || { t: `Choď ${kam} najviac ${NAS_V} km/h.`, p }); } return true;
  }
  nalozene(n) { const V = this.h.vlak.voz; return V.length >= n && V.every((w) => w.nal === undefined || w.nal >= 0.9); }
  pristav({ vyber, typ, len, rnd }) { const v = typ(), V = Array(1 + (rnd() * 3 | 0)).fill(v), a = vyber(len(V) + 25, []), b = vyber(len(V) + 30, [a]); return a < 0 || b < 0 ? null : { nazov: 'pristavenie vozňov', t: `Odvez ${V.length} ${slovo(V.length)} na vyznačenú koľaj.`, sady: [{ e: a, voz: V }], kroky: [{ vezmi: a }, { odstav: b, n: V.length }] }; }
  zostav({ vyber, typ, len, rnd }) { const A = Array(1 + (rnd() * 2 | 0)).fill(typ()), B = Array(1 + (rnd() * 2 | 0)).fill(typ()), a = vyber(len(A) + 25, []), b = vyber(len(B) + 25, [a]), c = vyber(len(A) + len(B) + 30, [a, b]); return a < 0 || b < 0 || c < 0 ? null : { nazov: 'zostavenie vlaku', t: 'Pozbieraj vozne z dvoch koľají a odstav ich spolu na tretej.', sady: [{ e: a, voz: A }, { e: b, voz: B }], kroky: [{ vezmi: a }, { vezmi: b }, { odstav: c, n: A.length + B.length }] }; }
  vyrad({ vyber, typ, len, rnd }) { const n = 2 + (rnd() * 2 | 0), V = Array.from({ length: n }, typ), a = vyber(len(V) + 25, []), b = vyber(60, [a]), c = vyber(len(V.slice(1)) + 40, [a, b]); return a < 0 || b < 0 || c < 0 ? null : { nazov: 'vyradenie vozňa', t: `Posledný vozeň odstav na jednu koľaj, ${n === 2 ? 'druhý' : 'ostatné'} na druhú.`, sady: [{ e: a, voz: V }], kroky: [{ vezmi: a }, { odstav: b, n: 1 }, { odstav: c, n: n - 1 }] }; }
  /** nanečisto prejde celú úlohu, aby sa dala dokončiť */
  zvladne(p) {
    const { net, vlak } = this.h, R = this.h.spec().len + posunDielu(this.h.spec()), L0 = (V) => V.reduce((a, v) => a + ((VAGONY[v].roz || {}).len || 24.5), 0); let vl = this.vlak(), voz = [], sady = p.sady.slice(); const plne = new Set();
    for (const k of p.kroky) {
      const zak = new Set([...plne, ...(this.cudz || [])]), q = k.vezmi !== undefined && sady.find((s) => s.e === k.vezmi), M = k.naloz === undefined ? null : NASYPKY[k.naloz], T = q ? q.e : M ? M.e : k.odstav; for (const s of sady) if (s !== q) zak.add(s.e); const E = net.edges[T], g = q || M ? 0 : L0(voz.slice(voz.length - k.n));
      const c = q ? { hrany: new Set([T]), stoji: true, vstup: (nx, sg) => ((voz.length && sg !== -vl.flip) || (k.z !== undefined && (nx & 1) !== k.z) ? -1 : (E.len - L0(q.voz)) / 2), tu: () => -1 } : M ? this.kNasypke(M, vl, L0(voz), zak) : this.naKolaj(T, g, vl, zak), r = najdi(net, vl, c, zak); if (!r || r.nx < 0 || r.spolu > (M ? 8000 : 5000)) return false;
      if (q) { voz = voz.concat(q.voz); sady = sady.filter((s) => s !== q); } else if (!M) { voz = voz.slice(0, voz.length - k.n); plne.add(T); }
      // ďalej sa počíta z tejto koľaje; rušeň je na strane, z ktorej prišiel, pri ťahaní na opačnej
      const vst = r.nx & 1 ? -1 : 1, rus = q || r.kon === -vl.flip ? -vst : vst, m = M ? M.s : E.len / 2, l = Math.min(Math.min(m, E.len - m) - 1, (R + L0(voz)) / 2), n = (s) => ({ l: { e: T, s: m + s * rus * l, d: rus }, over: 3 }); vl = { celo: { 1: n(1), '-1': n(-1) }, P: [{ e: T, d: rus }], flip: 1, L: R + L0(voz), stoji: (sg) => !q && sg === -1 };
    } return true;
  }
  /** prihlásený hráč má za posun odmenu, sumu určí server */
  /** čo má vidieť stopár v misii Biele stopy */
  stav() { return this.u && this.u.sp ? this.stopy.preDruheho(this.u) : null; }
  async prihlas() { const u = this.u; if (!this.h.api) return; try { const r = await this.h.api({ akcia: 'posunzac', ...(u.misia ? { misia: u.misia } : {}), stanica: this.h.stanicaI(), vozne: Math.max(...u.kroky.filter((k) => k.n).map((k) => k.n), u.sady.reduce((a, q) => a + q.voz.length, 0)), kroky: u.kroky.length }); if (this.u !== u) return; u.id = r.id; u.eur = r.peniaze; u.xp = r.xp; if (u.hotovo) this.odmena(); } catch (e) { u.bez = e.message; } }
  async odmena() { const u = this.u; if (!u.id || u.posl) return; u.posl = 1; for (let i = 0; i < 4 && this.u === u; i++) try { u.r = await this.h.api({ akcia: 'posunhotovo', id: u.id, narazy: u.narazy }); nastavMisieStanic(u.r.misieStanic); break; } catch (e) { u.bez = e.message; if (e.status) break; await new Promise((z) => setTimeout(z, 3000)); } if (this.u === u) this.zaver(); }
  zaver() {
    const u = this.u, K = u.kroky.find((k) => k.naloz !== undefined), D = K && NAKLAD[NASYPKY[K.naloz].naklad]; if (D && this.h.odvoz && this.h.api && !u.O && (u.r || u.bez)) { u.O = 1; this.O = this.h.odvoz.ponuky(u.sady[0].voz, D.n); } const O = D && u.O ? this.O || [] : []; const { esc } = this.h, m = Math.floor(u.cas / 60), s = String(Math.floor(u.cas % 60)).padStart(2, '0'), r = u.r; this.vypis('Hotovo', `Čas ${m}:${s}, spojení ${u.spoje}, tvrdých nárazov ${u.narazy}.${u.narazy ? ' K vozňom choď najviac 5 km/h.' : ' Pekná práca.'}${u.limit ? (u.cas <= u.limit ? ` ${u.tx ? u.tx[1] : 'Stihol si to pred začiatkom zmeny'}.` : ` ${u.tx ? u.tx[2] : 'Zmena už začala'}, odmena je polovičná.`) : ''}<br>${u.odt && r ? `Trať je voľná. Vozne ostali hráčovi ${esc(u.meno)}, dostane o tom správu.<br>` : ''}` + (r && r.bez ? 'Bez odmeny: ' + esc(r.bez) : r ? `Odmena <b>${suma(r.peniaze)}</b> a <b>${r.xp} XP</b>.${r.nova ? ` Nová úroveň ${r.profil.uroven}!` : ''}${r.noveOdznaky.length ? ' Nový odznak: ' + r.noveOdznaky.map((q) => esc(ODZNAKY[q] || q)).join(', ') + '.' : ''}${r.spol && r.spol.podiel ? ` ${esc(r.spol.meno)} dostane ${suma(r.spol.jeho)}.` : ''}` : u.bez ? 'Bez odmeny: ' + esc(u.bez) : u.id ? 'Pripisujem odmenu…' : this.h.api ? '' : 'Peniaze a XP dostanú prihlásení hráči.') + (O.length ? `<br>Vozne sú naložené (${D.n}). Kam ich odvezieš?` : ''), true, O);
  }
  /** úloha sa ukladá s jazdou, po obnovení stránky pokračuje */
  uloz() { const u = this.u; if (!this.akt) return null; const { gen, posl, ...q } = u; return q; }
  obnov(q) { if (!q || !Array.isArray(q.kroky)) return; this.u = { ...q, bolo: this.h.vlak.voz.length }; this.t = 0; }
  /** hra hlási náraz do vozňov */
  naraz(kmh) { if (!this.akt || !(kmh > 6)) return; this.u.narazy++; if (this.u.sp && this.u.sp.f !== 'hotovo') { this.u.sp.rozm = 1; this.h.toast('Tvrdý náraz! Špión sa zľakol a prebehol inam, stopy budú rozmazané.', 'bad'); } }
  krok(dt) {
    const u = this.u; if (!u) return; const { S, net, vlak, spr, dist } = this.h; if (!S.run || S.online || !S.plne || S.sleduj) return this.zrus(); if (net.gen !== (u.gen ??= net.gen)) { if (!u.odt) return this.zrus(); u.gen = net.gen; this.pas(null); } if (u.hotovo) return; u.t += dt; if (vlak.voz.length > u.bolo) u.spoje++; u.bolo = vlak.voz.length; if ((this.t -= dt) > 0) return; this.t = 0.4;
    const vl = this.vlak(); let k = u.odt ? this.krokOdt(vl) : u.kroky[u.i]; if (u.odt && !k) return; while (!u.odt && k && (k.vezmi !== undefined ? !spr.vsetky.some((o) => o.P.some((p) => p.e === k.vezmi)) : k.naloz !== undefined ? this.nalozene(k.n) : this.naKolaji(k.odstav) === k.n)) { u.i++; k = u.kroky[u.i]; if (k) this.h.snd.beep(990, 0.12); }
    if (!k && u.sp && this.stopy.krok(u)) return;
    if (!k) { u.hotovo = true; this.pas(null); u.cas = u.t; this.odmena(); this.h.snd.beep(1320, 0.3); return this.zaver(); }
    const V = vlak.voz; let o = null, T = k.odstav, M = k.naloz === undefined ? null : NASYPKY[k.naloz], uloha; if (M && (!net.edges[M.e] || (M.gen !== net.gen && !M.priprav(net)))) return this.vypis('Násypka', 'Koľaje sa ešte načítavajú.'); if (k.o) o = k.o; else if (k.vezmi !== undefined) o = spr.vsetky.find((q) => q.P.some((p) => p.e === k.vezmi)); else if (V.length < k.n) { const hot = new Set(u.kroky.slice(0, u.i).map((q) => q.odstav)); o = spr.vsetky.filter((q) => String(q.id)[0] === 'm' && !spr.konce(q).every((z) => hot.has(z.l.e))).sort((a, b) => a.voz.length - b.voz.length)[0]; if (!o) return this.vypis('Vozne sa stratili', 'Ukonči posun a začni nový.'); }
    const stoji = Math.abs(S.v) < 0.05; if (o) { uloha = `Pripoj ${o.voz.length} ${slovo(o.voz.length)}`; this.pas(new Set(o.P.map((p) => p.e))); const q = spr.najblizsie(); if (stoji && q && q.o === o && q.m <= 6 && (!V.length || q.sg === -S.flip)) return this.pokyn(uloha, pripoj(dotyk)); }
    else if (M) { uloha = `Nalož vozne: ${this.h.esc(M.nazov)}`; this.pas(new Set([M.e])); if (this.podNasypkou(M, vl, uloha)) return; }
    else { uloha = `Odstav ${k.n === V.length ? (V.length === 1 ? 'vozeň' : 'všetky vozne') : k.n === 1 ? 'posledný vozeň' : 'posledné ' + k.n + ' ' + slovo(k.n)}`; this.pas(new Set([T])); if (this.naKolaji(T) > k.n) return this.vypis(uloha, 'Na koľaji je priveľa vozňov. Pripoj ich späť (<b>G</b>) a odpoj len ' + k.n + '.'); if (this.naMieste(T, k.n)) return (stoji && u.sp && this.stopy.odpaja(u, k)) || this.pokyn(uloha, stoji ? { t: `Odpoj vozne${dotyk ? ' tlačidlom Odpojiť vozne' : ' klávesom G'}${V.length - k.n ? ' a pri rušni nechaj ' + (V.length - k.n) : V.length > 1 ? ' a pri rušni nenechaj žiadny' : ''}.`, p: 'Vozne sú na mieste, odpojené sa samy zabrzdia.' } : { t: `Zastav tu: ${slova(dotyk).brzdi}.`, p: 'Vozne sú na mieste.' }); }
    const zak = this.zabrate(o), r = najdi(net, vl, o ? this.kVoznom(o, vl, V.length, k.z) : M ? this.kNasypke(M, vl, dlzka(V), zak) : this.naKolaj(T, dlzka(V.slice(V.length - k.n)), vl, zak), zak, stoji ? 0 : Math.sign(S.v)); this.r = r; if (S.start) return this.vypis(uloha, 'Najprv spusti rušeň podľa postupu hore.');
    if (!r) return this.vypis(uloha, V.length ? 'Odtiaľto sa tam nedostaneš. Popôjdi za výhybku, alebo rušeň prejde na druhý koniec vozňov (<b>V</b>).' : 'Odtiaľto tam cesta nevedie, popôjdi za najbližšiu výhybku.');
    if (!this.h.rucna() && (stoji || Math.sign(S.v) === r.sg)) for (const [key, i] of r.sw) if ((net.links.get(key) || []).length > 1 && net.state.get(key) !== i) { net.state.set(key, i); }
    const m = Math.max(0, r.d), bl = this.h.blizi && this.h.blizi(); if (bl && this.hlavnou(vl, r)) return this.pokyn(uloha, { t: stoji ? 'Stoj a počkaj.' : `Zastav pred výhybkou: ${slova(dotyk).brzdi}.`, p: `Blíži sa ${bl}, pôjdeš, keď prejde.`, zle: stoji ? 0 : 1 });
this.pokyn(uloha, pokynPosunu({ S, sg: r.sg, d: m, dotyk, kam: r.obrat ? 'za výhybku' : o ? 'k vozňom' : M ? 'k násypke' : 'na vyznačenú koľaj', vozne: !!o && !r.obrat, ku: r.obrat ? 0 : o ? undefined : M ? NAS_V : 0, potom: r.obrat ? 'Tam zastavíš a pôjdeš opačným smerom.' : '' }));
  }
  /** vedie najbližší kus posunu cez hlavnú koľaj, na ktorej ešte nestojím? */
  hlavnou(vl, r) { const { net, vlak } = this.h, c = vl.celo[r.sg], ja = new Set(vlak.P.map((p) => p.e)); if ([...ja].some((e) => net.edges[e] && net.edges[e].main)) return false; return net.ahead(c.l, r.sg, Math.min(r.d + c.over, 400)).some((p) => !ja.has(p.e) && net.edges[p.e].main); }
  /** jeden úkon, čo urobiť práve teraz, a pod ním prečo; q = { t, p, zle } */
  pokyn(a, q) { const e = this.h.esc; this.el.classList.toggle('zle', !!q.zle); this.vypis(a, `<strong class="teraz">${e(q.t)}</strong>${q.p ? `<small>${e(q.p)}</small>` : ''}`, false, [], 1); }
  vypis(a, b, koniec, O = [], tr = 0, tl = '') { if (!tr) this.el.classList.remove('zle'); const u = this.u, t = `<small>${u.odt ? 'Servis' : u.misia ? this.h.esc(u.nazov) : 'Posun'} · ${koniec ? this.h.esc(u.stanica) : u.sp ? `podozrivé vozne: ${u.sp.f === 'rampa' ? 1 : u.sp.r ? u.sp.n * 2 : 8}` : `krok ${u.i + 1} z ${u.kroky.length}`}${!koniec && u.eur ? ` · odmena ${suma(u.eur)}` : ''}${!koniec && u.odt ? ` · ešte ${u.cas25} min` : ''}</small><b>${a}</b><p>${this.h.klavesy(b)}</p>${u.limit && !koniec ? `<p>${u.t < u.limit ? `${u.tx ? u.tx[0] : 'Do začiatku zmeny'} ostáva <b>${Math.floor((u.limit - u.t) / 60)}:${String(Math.floor((u.limit - u.t) % 60)).padStart(2, '0')}</b>.` : `${u.tx ? u.tx[2] : 'Zmena už začala'}, odmena bude polovičná.`}</p>` : ''}<div>${O.map((q, i) => `<button type="button" class="odv" data-q="odvoz" data-i="${i}">${this.h.esc(q.meno)}<small>${this.h.dist(q.d)} · ${suma(q.od.eur)}</small></button>`).join('')}${koniec ? '<button type="button" data-q="dalsi">Ďalší posun</button><button type="button" data-q="koniec">Zavrieť</button>' : '<button type="button" data-q="koniec">' + (u.odt ? 'Ukončiť misiu' : 'Ukončiť posun') + '</button>'}${tl}</div>`; if (t !== this.txt || this.el.hidden) { this.txt = t; this.el.innerHTML = t; } if (!this.el.isConnected) this.h.app.append(this.el); this.el.hidden = false; }
  /** žltý pás medzi koľajnicami cieľovej koľaje */
  pas(H) {
    const id = H ? [...H].join() : ''; if (id === this.pasId) return; this.pasId = id; if (this.mesh) { this.h.scene.remove(this.mesh); this.mesh.geometry.dispose(); this.mesh = null; } if (!H) return; const { net } = this.h, P = [], p = {}; for (const e of H) { const E = net.edges[e], n = Math.max(2, Math.ceil(E.len / 4)); let a = null; for (let i = 0; i <= n; i++) { const s = E.len * i / n; net.at(e, s, p); const y = net.y(e, s) + 0.02, b = [[p.x - p.tz * 0.35, y, p.z + p.tx * 0.35], [p.x + p.tz * 0.35, y, p.z - p.tx * 0.35]]; if (a) P.push(...a[0], ...a[1], ...b[1], ...a[0], ...b[1], ...b[0]); a = b; } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); this.mesh = new THREE.Mesh(g, this.mat); this.mesh.renderOrder = 2; this.h.scene.add(this.mesh);
  }
}
