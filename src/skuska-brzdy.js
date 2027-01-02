// Skúška brzdy pred odchodom: vozmajster ukáže „zabrzdiť“, prejde popri vozňoch a poklepe klátiky, či doľahli na kolesá, potom po druhej strane vlaku (ak je tam voľno) skontroluje, či sa uvoľnili, a ukáže „brzda v poriadku“.
// Postup je podľa predpisu ČD V 15/I, čl. 142: poklep vonkajšieho klátika na krajných dvojkolesiach podvozkov, dvojnápravový vozeň na jednom konci, kotúčová brzda na ukazovateli.
// Hodnotí skutočný tlak v brzdových valcoch (jazda.js). Skúška je dobrovoľná: keď sa vlak pohne alebo ju hráč preskočí, vozmajster odstúpi.
// V náročnej misii sa preskočiť nedá a brzdu ovláda hráč pákou v kabíne, v ľahkej skúška nie je. Pri nakládke príde vozmajster, až keď je hotová.
import * as THREE from 'three';
import { POZY, nohy, predklon } from './clen.js';
import { dotyk } from './telefon.js';
import { postup } from './start.js';
import { Baterka, pri } from './baterka.js';

const v = new THREE.Vector3(), BOK = 2.35, PO = 4, r = Math.random;
/** tempo vozmajstra: chôdza v m/s a násobok času pri každom klátiku (majiteľ 1. 1. 2027: zrýchliť kúsok, asi o štvrtinu) */
const CHODZA = 3, CAS = 0.75;
const ruky = (G, a, b, za = 0, zb = 0) => { G.children[4].rotation.set(a, 0, za); G.children[5].rotation.set(b, 0, zb); };
Object.assign(POZY, {
  // znamenia rukami: zabrzdiť (ruky spojené nad hlavou), odbrzdiť (ruka opisuje oblúk nad hlavou), brzda v poriadku (vystretá ruka zvisle hore)
  bZabrzdi: (G) => ruky(G, 2.95, 2.95, 0.34, -0.34), bOdbrzdi: (G, t) => ruky(G, 0.05, 2.95, 0, Math.sin(t * 3) * 0.75), bDobre: (G) => ruky(G, 0.05, 3.08, 0, 0.04),
  bPozera: (G, t) => { nohy(G, 0.4, -0.45, 0.05, -0.3); predklon(G, 0.5, 0.03); ruky(G, 0.5, 0.15); G.children[1].rotation.set(-0.2, Math.sin(t * 2.2) * 0.4, 0); },
});

export class SkuskaBrzdy {
  /** h = { app, S, snd, lud (Posunovaci), vlak, spec(), loko(), jazda, esc, toast, radio(kto, text), tuk(c), brzda(n), zap() }; spúšťanie rušňa (krúžok, kláves N, nakládka) a obtiažnosť si berie zo src/start.js */
  constructor(h) {
    this.h = h; this.T = 0; this.f = null; this.ma = 0; this.H = ''; if (postup.s) postup.s.skb = this; const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-skb'; E.hidden = true; E.setAttribute('role', 'status'); h.app.append(E);
    E.addEventListener('click', (e) => { const b = e.target.closest('[data-b]'); if (!b) return; b.blur(); if (b.dataset.b === 'x') { this.ma = 0; this.odstup(); } else { this.h.brzda(b.dataset.b === '1' ? 6 : 0); } });
  }
  /** obtiažnosť misie alebo '' */
  get obt() { const o = postup.s && postup.s.h.online(), c = o && o.cp; return (c && c.misia && c.misia.ob) || ''; }
  get narocna() { return this.obt === 'narocna'; }
  /** krok na tlačidlo alebo kláves N */
  urob() { const { S } = this.h, z = this.f === 'zabrzdi' && S.brake < 4, o = this.f === 'odbrzdi' && S.brake >= 0.5; if (!z && !o) return; if (this.narocna) return postup.s.rucne(); this.h.brzda(z ? 6 : 0); }
  get bezi() { return !!this.f && this.f !== 'von'; }
  /** nový vlak alebo pripojené vozne: brzdu treba vyskúšať */
  treba() { this.ma = 1; this.stoj = 0; this.du = 0; }
  reset() { for (const c of [this.c, this.c2]) if (c) { c.bat?.zahod(); c.zahod(); } this.c = this.c2 = null; this.pust(); this.f = null; this.stoj = 0; this.el.hidden = true; this.H = ''; this.panel(); }
  /** počas odbrzdenia drží vlak priamočinná brzda rušňa, aby sa na svahu nepohol */
  drz() { const { S } = this.h; if (this.pb === undefined) { this.pb = S.pb || 0; S.pb = Math.max(this.pb, 6); } }
  pust() { if (this.pb !== undefined) { this.h.S.pb = this.pb; this.pb = undefined; } }
  tlaky() { return this.h.jazda.c.map((q) => q.p); }
  zacni() {
    const { h } = this, V = h.vlak.voz, L = h.lud, w = V[0], B = h.loko(), dl = (h.spec().len || 16) / 2; B.updateMatrixWorld(true);
    const q = B.worldToLocal(v.copy(w.G.position)), e = q.z > 0 ? -1 : 1, b = (x, z) => { const p = B.localToWorld(v.set(x, 0, z)); return [p.x, p.z, B.position.y - 0.4]; };
    // strana sa určí pri prvom vozni; pred rušňom musí byť voľno od vedľajšej koľaje
    const s = L.strana(w, 0), g = w.G.localToWorld(v.set(s * BOK, 0, 0)), l = B.worldToLocal(g).x > 0 ? 1 : -1; let d = 7; const vol = (z) => { const p = b(l * BOK, z); return h.lud.h.net.near(p[0], p[1], 3) > 1.7; }; while (d > 0 && !vol(e * (dl + d))) d -= 1.5; if (d < 0) d = 0;
    Object.assign(this, { V, s, bod: [b(l * BOK, e * (dl + d)), b(l * BOK, e * dl), b(l * BOK, -e * dl)], n: Math.min(PO, V.length), i: 0, f: 'zabrzdi', opr: 0, oprava: 0, chyba: V.length > 1 && r() < 0.18 ? 1 + (r() * (Math.min(PO, V.length) - 1) | 0) : -1, t: 0 }); h.vlak.prezrety = V; const c = (this.c = L.novy(1)); c.na(...this.bod[0]); c.r = CHODZA; c.uder = (k) => h.tuk(c, k, this.f === 'k1' && (this.i !== this.chyba || !!this.opr)); this.b2 = [b(-l * BOK, e * (dl + d)), b(-l * BOK, e * dl), b(-l * BOK, -e * dl)]; this.smerR = () => { const p = B.position; return Math.atan2(-(p.x - c.x), -(p.z - c.z)); }; c.a = this.smerR();
    if (V.length > PO) { const k = V[V.length - 1], [e2, l2] = L.koniec(k, V[V.length - 2].G.position), c2 = (this.c2 = L.novy(1)); c2.uder = (d) => h.tuk(c2, d, this.f === 'k1'); c2.na(...L.svet(k, s * BOK, -e2 * (k.z.bogie || l2 * 0.6))); c2.r = 1.7; const p = L.svet(k, 0, -e2 * (k.z.bogie || l2 * 0.6)); c2.a = this.a2 = Math.atan2(-(p[0] - c2.x), -(p[1] - c2.z)); }
    h.radio('Vozmajster', 'Ideme skúsiť brzdu. Zabrzdite.');
  }
  /** cesta popri vozňoch: tam (zabrzdené) alebo späť (odbrzdené) */
  obchod(tam) {
    const { c, V, n } = this, L = this.h.lud, W = V.slice(0, n), kr = tam ? W.map((w, i) => i) : W.map((w, i) => n - 1 - i); this.spolu = n; this.hot = 0; c.zrus(); if (tam) c.chod(...this.bod[1].slice(0, 2)).chod(...this.bod[2].slice(0, 2)); else if (this.druhaStrana()) { const w = V[n - 1], [e, l] = L.koniec(w, n > 1 ? V[n - 2].G.position : this.h.loko().position), z = -e * (l + 1.9); c.chod(...L.svet(w, this.s * BOK, z).slice(0, 2)).chod(...L.svet(w, -this.s * BOK, z).slice(0, 2)); this.s = -this.s; this.bod = this.b2; }
    for (const i of kr) c.robi(() => {
      const w = V[i]; if (!w.G.parent) return; const dal = c.U; c.U = []; const [e, l] = L.koniec(w, i ? V[i - 1].G.position : this.h.loko().position), z = e * (w.z.bogie || l * 0.6), za = tam ? z : -z, zb = -za, A = L.svet(w, this.s * BOK, za), B = L.svet(w, this.s * BOK, zb), Q = L.brzdy(w, tam ? e : -e), k = (p, zz) => { const o = L.svet(w, 0, zz); return Math.atan2(-(o[0] - p[0]), -(o[1] - p[1])); }; this.i = i;
      Q.z.slice(0, tam ? 2 : 1).forEach((zz, j) => { const p = L.svet(w, this.s * 1.95, zz), a = k(p, zz); if (j) c.chod(A[0], A[1]); c.chod(p[0], p[1]); if (Q.kot) c.cakaj((tam ? 1.9 : 1.4) * CAS, 'ukazovatel', a); else if (tam) c.cakaj(2.5 * CAS, 'klepe', a); else c.cakaj(1.9 * CAS, 'klepe1', a); if (tam && !j && i % 3 === 1 && i !== this.chyba) c.cakaj(2 * CAS, 'podVozen', a); });
      if (tam && i === this.chyba) c.robi(() => { this.oprava = 1; }).cakaj(5.5 * CAS, 'klaci', k(A, za)).robi(() => { this.oprava = 0; this.opr = 1; this.h.snd.puff(0.12, 1.1); });
      c.chod(B[0], B[1]); c.robi(() => { this.hot++; }); c.U.push(...dal);
    });
    if (!tam) c.chod(...this.bod[2].slice(0, 2)).chod(...this.bod[1].slice(0, 2)).chod(...this.bod[0].slice(0, 2)); c.robi(() => this.hotovo(tam));
  }
  /** späť sa ide po druhej strane vlaku, keď je krátky, za ním aj vedľa neho je voľno a nie je tam nástupište */
  druhaStrana() {
    const { V, n } = this, L = this.h.lud, { net, ces } = L.h; if (n < V.length) return false; const w = V[n - 1], [e, l] = L.koniec(w, n > 1 ? V[n - 2].G.position : this.h.loko().position), volno = (p) => net.near(p[0], p[1], 3) > 2.1, rovno = (p, q) => Math.abs(ces.zem(...p) - ces.zem(...q)) < 0.35;
    if (!this.b2.every(volno)) return false; for (const q of V) for (const k of [-0.5, 0, 0.5]) { const p = L.svet(q, -this.s * BOK, k * q.z.len); if (!volno(p) || !rovno(p, L.svet(q, this.s * BOK, k * q.z.len))) return false; }
    const z = -e * (l + 1.9); return rovno(L.svet(w, BOK, z), L.svet(w, -BOK, z));
  }
  hotovo(tam) { this.t = 0; if (tam) { this.f = 'odbrzdi'; this.drz(); this.h.radio('Vozmajster', this.opr ? `Vozeň ${this.chyba + 1} mal zatvorený brzdový kohút, otvoril som ho. Všetko brzdí, odbrzdite.` : 'Všetky vozne brzdia. Odbrzdite.'); } else { this.f = 'dobre'; this.ma = 0; this.pust(); if (this.h.S.brake < 4) this.h.brzda(4); this.c.zrus().cakaj(6, 'bDobre', this.smerR()); this.h.snd.beep(1250, 0.07, 0.07); this.h.radio('Vozmajster', 'Brzda v poriadku. Šťastnú cestu.'); } }
  /** vozmajstri odstúpia od koľaje a odídu */
  odstup() {
    this.pust(); this.f = 'von'; this.t = 0; this.el.hidden = true; this.H = ''; this.panel(); const { net } = this.h.lud.h, B = this.h.loko();
    for (const c of [this.c, this.c2]) if (c) { c.vzdy = null; c.zrus(); let w = null, m = 1e9; for (const G of [B, ...this.V.map((q) => q.G)]) { const d = Math.hypot(G.position.x - c.x, G.position.z - c.z); if (d < m) { m = d; w = G; } } const p = w.worldToLocal(v.set(c.x, c.y, c.z)), x = p.x, sx = Math.sign(x) || 1, z = p.z; for (const o of [2.2, 1]) { const q = w.localToWorld(v.set(x + sx * o, 0, z)); if (net.near(q.x, q.z, 3) > 1.9) { c.chod(q.x, q.z, 2.2); break; } } c.cakaj(12).zmiz(); }
  }
  krok(dt) {
    const { S, vlak } = this.h; this.T += dt; const st = Math.abs(S.v) < 0.05; if (!S.run || S.sleduj || S.havaria) { if (this.f) this.reset(); return; }
    if (this.ma && this.obt === 'lahka') this.ma = 0; if (!this.f && this.ma && postup.s && postup.s.nakl()) { this.stoj = this.du = 0; return; }
    if (this.ma) { this.du = (this.du || 0) + Math.abs(S.v) * dt; if (this.du > 40) this.ma = 0; }
    if (!this.f) { if (!this.ma) return; this.stoj = st && vlak.voz.length && !vlak.car && !vlak.loko?.osob && this.h.zap() ? (this.stoj || 0) + dt : 0; if (this.stoj > 3 && vlak.voz.every((w) => w.G.parent)) this.zacni(); return; }
    if (this.f !== this.f0) { this.f0 = this.f; this.fT = 0; } this.fT += dt; const nar = this.narocna;
    if (nar && this.bezi && this.f !== 'dobre' && this.fT < 150 && S.power > 0) { S.power = 0; if (this.T - (this.tP || -9) > 4) { this.tP = this.T; this.h.toast('Najprv dokonči skúšku brzdy.'); } } // keby vozmajster niekde uviazol, po 150 s sa dá odísť
    if (this.f !== 'von' && (Math.abs(S.v) > 0.15 || vlak.voz !== this.V || !this.h.zap())) this.odstup();
    if (this.bezi && this.pb !== undefined && S.power > 0) this.odstup();
    this.t += dt; const P = this.tlaky(), c = this.c, c2 = this.c2;
    if (this.f === 'zabrzdi') { if (!c.U.length) c.cakaj(1, 'bZabrzdi', this.smerR()); if (S.brake >= 4 && P.every((p) => p > 1.3) && this.t > 3) { this.f = 'k1'; this.obchod(true); if (c2) c2.zrus().cakaj(2, 'bPozera', this.a2).cakaj(2.6, 'klepe', this.a2).cakaj(4, 'bPozera', this.a2).cakaj(900); } }
    else if (this.f === 'k1') { if (S.brake < 3 && !this.vr) { this.vr = 1; this.h.toast('Nechaj zabrzdené, vozmajster ešte kontroluje brzdy.'); } if (S.brake >= 3) this.vr = 0; }
    else if (this.f === 'odbrzdi') { if (!c.U.length) c.cakaj(1, 'bOdbrzdi', this.smerR()); if (S.brake < 0.5 && P.every((p) => p < 0.25) && this.t > 2) { this.f = 'k2'; this.t = 0; this.obchod(false); if (c2) c2.zrus().cakaj(1.9, 'klepe1', this.a2).cakaj(3, 'bPozera', this.a2).cakaj(900); } }
    else if (this.f === 'k2' && S.brake > 2 && this.t > 1) { this.f = 'odbrzdi'; this.t = 0; c.zrus(); }
    else if (this.f === 'dobre' && this.t > 6) this.odstup();
    for (const q of [c, c2]) if (q && !q.hotovy) { q.krok(dt, this.T); this.svieti(q); }
    if (this.f === 'von') { if ([c, c2].every((q) => !q || q.hotovy)) this.reset(); return; } this.kresli(P); const st1 = postup.s; if (st1 && ((this.f === 'zabrzdi' && S.brake < 4) || (this.f === 'odbrzdi' && S.brake >= 0.5))) { if (!st1.r.parentNode) this.h.app.append(st1.r); st1.terc({ prvok: 'brzda', druh: 'skb' }); }
  }
  /** v noci si vozmajster svieti na brzdu */
  svieti(q) { const { h } = this, H = h.lud.h; if (!H.noc) return; (q.bat ||= new Baterka(H.scene, H.ces)).krok(q, ...pri(q, [[h.loko(), (h.spec().len || 16) / 2], ...this.V.map((w) => [w.G, w.z.len / 2])]), H.noc()); }
  /** panel spúšťania rušňa sa počas skúšky schová, oba by boli na tom istom mieste */
  panel() { const b = this.bezi; if (b !== this.pn) { this.pn = b; this.h.app.classList.toggle('mt-skuska', b); } }
  /** okno so stavom: fáza, vozne po jednom, tlaky a na čo skúška čaká */
  kresli(P) {
    const { S } = this.h, n = this.V.length, f = this.f, nar = this.narocna, N = dotyk ? '' : ' (N)', B = (k, t) => (nar ? '' : `<div class="tl">${t ? `<button type="button" data-b="${k}">${t}${N}</button>` : ''}<button type="button" data-b="x">Preskočiť</button></div>`), c1 = (x) => x.toFixed(1).replace('.', ',') + ' bar';
    const FAZY = ['zabrzdi', 'k1', 'odbrzdi', 'k2', 'dobre'], fi = FAZY.indexOf(f), z = P.filter((p) => p > 1.3).length, o = P.filter((p) => p < 0.25).length, w = Math.min(this.i || 0, n - 1), pri = f === 'k1' || f === 'k2', hot = this.hot || 0;
    // vozne: zvýraznený = vozmajster je pri ňom; farba = brzdí, odbrzdený, práve sa mení
    const ok = (i) => (f === 'k1' ? i < hot : f === 'k2' ? i < this.n && i >= this.n - hot : f === 'dobre'), vozne = `<div class="skv">${P.map((p, i) => `<i class="${p > 1.3 ? 'b' : p < 0.25 ? 'o' : 'm'}${ok(i) ? ' ok' : ''}${pri && i === w ? ' tu' : ''}"></i>`).join('')}</div>`;
    const tl = `<p class="skt"><span>Potrubie <b>${c1(S.emerg ? 0 : 5 - S.brake * 0.15)}</b></span><span>Valce vozňov <b>${c1(Math.min(...P))}${Math.max(...P) - Math.min(...P) > 0.15 ? ' až ' + c1(Math.max(...P)) : ''}</b>${f === 'zabrzdi' || f === 'k1' ? ', treba nad 1,3' : ', treba pod 0,3'}</span></p>`;
    let co = '', robi = '', tlac = B();
    if (f === 'zabrzdi') { if (S.brake < 4) { robi = dotyk ? 'Zabrzdi označenou pákou aspoň na 4.' : 'Zabrzdi označenou pákou aspoň na 4 (S).'; co = 'Vozmajster čaká, kým zabrzdíš.'; tlac = B(1, 'Zabrzdiť'); } else co = `Brzdy naskakujú, brzdí ${z} z ${n} vozňov. Počkaj.`; }
    else if (f === 'k1') { co = this.oprava ? `Vozeň ${w + 1} z ${n} nebrzdí, vozmajster otvára brzdový kohút.` : `Vozmajster je pri vozni ${w + 1} z ${n}, ${P[w] > 1.3 ? 'brzdí' : 'nebrzdí'}.${n > this.n ? ` Kontroluje prvé ${this.n}, koniec vlaku druhý vozmajster.` : ''}`; if (S.brake < 3) robi = 'Znova zabrzdi aspoň na 4, vozmajster ešte kontroluje.'; else co += ' Nechaj zabrzdené.'; }
    else if (f === 'odbrzdi') { if (S.brake >= 0.5) { robi = dotyk ? 'Odbrzdi, daj označenú páku na nulu.' : 'Odbrzdi, daj označenú páku na nulu (W).'; co = 'Vozmajster čaká, kým odbrzdíš. Vlak drží brzda rušňa.'; tlac = B(0, 'Odbrzdiť'); } else co = `Brzdy povoľujú, odbrzdených ${o} z ${n} vozňov. Počkaj.`; }
    else if (f === 'k2') co = `Vozmajster sa vracia, je pri vozni ${w + 1} z ${n}, ${P[w] < 0.25 ? 'odbrzdený' : 'ešte brzdí'}.`;
    else { co = 'Vozmajster dvíha ruku: môžeš ísť, keď dostaneš návestidlo.'; tlac = ''; }
    this.panel(); const H = `<div class="hl"><b>${f === 'dobre' ? 'Brzda v poriadku' : 'Skúška brzdy'}</b><span>${f === 'dobre' ? 'hotovo' : fi + 1 + ' z 4'}</span></div><ol class="skf">${['Zabrzdenie', 'Kontrola', 'Odbrzdenie', 'Kontrola'].map((t, i) => `<li class="${i < fi ? 'ok' : i === fi ? 'teraz' : ''}">${t}</li>`).join('')}</ol>${robi ? `<p class="skr">${robi}</p>` : ''}<p>${co}</p>${vozne}${f === 'dobre' ? '' : tl}${tlac}`;
    this.el.hidden = false; this.el.dataset.s = f === 'dobre' ? 'ok' : robi ? 'pyta' : ''; if (H !== this.H) { this.H = H; this.el.innerHTML = H; }
  }
}
