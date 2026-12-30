// Úlohy priamo na trati: spadnutý strom, ručne riadené priecestie a pomalá jazda pri výluke. Miesto si vyberú na ceste vlaku, postavia scénu a sledujú, čo rušňovodič robí.
// Ponuku, panel, odmenu a krok misie rieši src/udalosti.js (záznamy s poľom scena). Pracovníkov a pílenie stromu požičiava src/praca.js.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Clen, POZY } from './clen.js';
import { Praca } from './praca.js';
import { textMat } from './world.js';
import { prilba } from './cata-trat.js';
import { CATA_SAMA, CATA_DO } from './chyby.js';

/** rýchlosti v km/h, dĺžka pomalej jazdy v metroch, sekundy pílenia a zastavovania áut */
export const PJ = 30, PJ_DLZKA = 700, CEZ = 20, PILENIE = 45, AUTA_STOJA = 9;
const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), m0 = (d) => Math.max(0, Math.round(d / 10) * 10);
/** ľavá ruka hore = červená zástavka, pravá hore = zelená */
POZY.stojka = (G) => { G.children[4].rotation.set(2.75, 0, -0.15); G.children[5].rotation.set(0.1, 0, 0.1); };
POZY.volnotrat = (G, t) => { G.children[4].rotation.set(0.1, 0, -0.1); G.children[5].rotation.set(1.5 + Math.sin(t * 3) * 0.9, 0, 0.25); };
const zastavka = (c) => (b) => b.rod([0, -0.5, 0], [0, -1.05, -0.12], 0.012, 0xb58a55, 6).box(0.0, -0.92, -0.26, 0.012, 0.3, 0.34, c);

export class TratUlohy {
  /** h = { S, I, scene, net, world, land, cars, ces, snd, center, celo(smer), stanice(), huka(), radio(kto, text), dlzka() = metre od čela po koniec vlaku, praca = h pre Praca } */
  constructor(h) { this.h = h; this.T = 0; this.s = null; }
  get je() { return !!this.s; }
  zrus() { const s = this.s; if (!s) return; this.s = null; if (s.g) s.g.rucne = 0; for (const c of s.C || []) c.zahod(); if (s.P) s.P.skry(); if (s.G) { this.h.scene.remove(s.G); s.G.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.userData.tab) { o.material.map.dispose(); o.material.dispose(); } }); } }
  /** bod na ceste vlaku vo vzdialenosti r: { e, s, sm, a, y } */
  bod(r) { const q = (this.h.I.path || []).find((x) => r >= x.d0 && r < x.d0 + x.len); if (!q) return null; const s = q.from + q.sign * (r - q.d0), { net } = this.h; return { e: q.e, s, sm: q.sign, a: net.at(q.e, s, {}), y: net.y(q.e, s) }; }
  /** voľná trať mimo tunela, mosta, priecestia a stanice */
  volne(b, st = 450) { const { net, world, stanice } = this.h, E = net.edges[b.e], v = (l, m) => (l || []).some((x) => b.s > x[0] - m && b.s < x[1] + m); return !(b.s < 25 || b.s > E.len - 25 || v(E.tu, 90) || v(E.br, 50) || world.crossings.some((x) => Math.hypot(x.x - b.a.x, x.z - b.a.z) < 80) || (st && stanice().some((x) => Math.hypot(x.x - b.a.x, x.z - b.a.z) < st))); }
  /** koľko dospelých stromov stojí 4 až 16 m od koľaje */
  stromy(b) { const { land } = this.h; let n = 0; if (land && land.ch) for (const c of land.ch.values()) for (const t of c.trees || []) if (Math.abs(t[0] - b.a.x) < 16 && Math.abs(t[2] - b.a.z) < 16 && t[4] > 0.6 && Math.hypot(t[0] - b.a.x, t[2] - b.a.z) > 4) n++; return n; }
  get brzdna() { const v = Math.abs(this.h.S.v); return Math.max(850, v * v / 0.7 + 450); }

  /** postaví úlohu na trati pred vlakom; krok = úloha je krok misie; vráti vzdialenosť v metroch alebo 0, keď tu nie je kde */
  zacni(k, krok) { if (this.s) { if (!this.s.po || this.s.d > 0) return 0; this.zrus(); } const s = this['z_' + k] ? this['z_' + k](krok) : null; if (!s) return 0; Object.assign(s, { k, D: this.h.S.dist, bolo: 0, vmax: 0, huk: 0, cas: 0, zle: 0, faza: 'cesta', vys: null, txt: '' }); this.s = s; return s.d; }
  z_strom(krok) {
    let naj = null; for (let r = this.brzdna; r < this.brzdna + 1500; r += 60) { const b = this.bod(r); if (!b) break; if (!this.volne(b)) continue; const n = this.stromy(b); if (n && (!naj || n > naj.n)) naj = { ...b, n, d: r }; if (n > 5) break; if (!n && krok && !naj) naj = { ...b, n: 0, d: r }; } if (!naj) return null; // na poli strom na trať nepadne
    const P = this.praca(), p = { typ: 'strom', m: { e: naj.e, s: naj.s, d: naj.sm }, g: 0, t: PILENIE }; return { ...naj, P, p };
  }
  z_priecestie() {
    const { I, cars } = this.h, od = this.brzdna; let n = null; for (const q of I.path || []) { if (q.d0 > 2600) break; for (const g of cars.groups) if (g.bar) for (const m of g.m) if (m.e === q.e) { const d = q.d0 + (m.s - q.from) * q.sign; if (d > od && d < q.d0 + q.len && d < 2600 && (!n || d < n.d)) n = { g, e: m.e, s: m.s, sm: q.sign, d }; } } if (!n) return null;
    const { net } = this.h, a = net.at(n.e, n.s, {}); n.g.rucne = 1; return { ...n, a, y: net.y(n.e, n.s), C: [] };
  }
  z_vyluka() {
    for (let r = this.brzdna; r < this.brzdna + 1400; r += 100) { const V = [0, 0.25, 0.5, 0.75, 1].map((k) => this.bod(r + k * PJ_DLZKA)); if (V.some((b) => !b)) return null; const st = V.map((b) => this.h.stanice().some((x) => Math.hypot(x.x - b.a.x, x.z - b.a.z) < 400)); if (st.some(Boolean) || !this.volne(V[0], 0) || !this.volne(V[4], 0)) continue; const c = V.slice(1, 4).find((b) => this.volne(b, 0)); if (!c) continue; if (this.h.net.limit(V[0].e, V[0].s) <= PJ + 5) continue; const z = r > 1300 ? this.bod(r - 700) : null; return { ...V[0], d: r, kon: V[4], z, P: this.praca(), p: { typ: 'podval', m: { e: c.e, s: c.s, d: c.sm }, g: 0 } }; } return null;
  }
  praca() { return new Praca({ h: this.h.praca(), st: this.h.stanice(), duchovia: new Map(), cp: null, radio() {}, cpPanel() {} }); }

  /** vzdialenosť čela vlaku od miesta úlohy, za ním záporná; null = vlak odbočil inam */
  kolko(s) {
    const { net, celo, S } = this.h, dr = S.dist - s.D; s.D = S.dist; if (!s.bolo) for (const q of net.ahead(celo(1).l, 1, 4200)) { const d = (s.s - q.from) * q.sign; if (q.e === s.e && d >= 0 && d <= q.len + 0.01) { s.mimo = 0; return q.d0 + d; } }
    if (!s.bolo && s.d > 70) return (s.mimo = (s.mimo || 0) + 1) > 8 ? null : s.d; s.bolo = 1; return s.d - dr;
  }
  /** obmedzenie rýchlosti výluky: { v, d } = o koľko metrov začne, 0 = už platí; platí, kým ho neprejde celý vlak */
  limit() { const s = this.s; return s && s.k === 'vyluka' && s.d > -(PJ_DLZKA + this.h.dlzka()) ? { v: PJ, d: Math.max(0, s.d) } : null; }
  /** uzavrie úlohu: ok = podarila sa; text pri neúspechu */
  hotovo(ok, text) { const s = this.s; if (s.vys) return; s.vys = { ok, text }; s.po = 1; }

  krok(dt) {
    this.T += dt; const s = this.s, { S } = this.h; if (!s) return; if (!S.run || S.sleduj || S.havaria || !this.h.net.edges[s.e]) return this.zrus(); const v = Math.abs(S.v), pr = s.d, d = this.kolko(s); if (d === null) { s.prec = 1; return this.zrus(); } s.d = d; if (this.h.huka() && d > 0 && d < 400) s.huk = 1; s.stal = v < 0.05 && d > 0 && d < CATA_DO ? (s.stal || 0) + dt : 0; s.sama = s.stal > CATA_SAMA; /* kto dlho stojí ďaleko, na toho čata nečaká */ this['k_' + s.k](s, dt, v, d, pr); if (this.s !== s) return;
    const D = Math.hypot(s.a.x - this.h.center.x, s.a.z - this.h.center.z); if (s.po && s.d < -(PJ_DLZKA + this.h.dlzka()) - 100 && D > 700) return this.zrus(); if (D > 6000) return this.zrus(); if (D < 1300 && !s.je) { s.je = 1; this['s_' + s.k](s); }
    if (s.P && s.je) { s.P.d = d; s.P.kresli(s.p); } if (s.C && D < 420) for (const c of s.C) c.krok(dt, this.T);
  }
  // ------------------------------------------------------------ spadnutý strom
  s_strom() {}
  k_strom(s, dt, v, d) {
    if (s.vys) return; if (d < 3 && v > 0.3) { s.p.g = PILENIE; this.h.snd.hit(0.7, 70); return this.hotovo(false, 'Nezastavil si včas a rušeň odhodil korunu stromu. Trať je voľná, ale čelo rušňa treba pri najbližšej prehliadke skontrolovať.'); }
    if (s.faza === 'cesta') { if (v < 0.05 && (d < 180 || s.sama)) { s.faza = 'praca'; s.txt = 'Čata píli strom. Stoj, kým ho neodtiahnu.'; this.h.radio('Vedúci čaty', 'Vidíme vás, stojte. Strom rozpílime a odtiahneme.'); } else s.txt = v < 0.05 ? 'Popojdi bližšie, čata ťa odtiaľto nevidí.' : d < 180 ? 'Zastav pred stromom.' : 'Spomaľ a zastav pred stromom, najviac 180 m od neho.'; }
    else { if (v < 0.05) s.p.g = Math.min(PILENIE, s.p.g + dt); s.txt = v < 0.05 ? 'Čata píli strom. Stoj, kým ho neodtiahnu.' : 'Zastav, strom je ešte na koľaji.'; s.pod = s.p.g / PILENIE; if (s.p.g >= PILENIE) this.hotovo(true); }
  }
  // ------------------------------------------------------------ ručne riadené priecestie
  s_priecestie(s) {
    const { ces, scene, net } = this.h, g = s.g, zem = (x, z) => (net.near(x, z, 3) < 1.7 ? s.y - 0.1 : ces.zem(x, z, s.y)), daj = (x, z, na) => { const c = new Clen({ scene, ces: { zem } }, mat, { hore: 0xff6a12, dole: 0x2c3a52, ciapka: 0, uniforma: 0 }, { doplnky: prilba(0xf4f4ee), nastroj: Object.assign(zastavka(0x1f9d4d), { lava: zastavka(0xd0231c) }) }); c.na(x, z, s.y); c.smer = Math.atan2(-(na[0] - x), -(na[1] - z)); c.cakaj(1e6, 'volny', c.smer); s.C.push(c); return c; };
    const tx = s.a.tx * s.sm, tz = s.a.tz * s.sm, u = -(g.w / 2 + 2.2), bok = [1, -1].map((k) => [s.a.x + tx * u - tz * 3.1 * k, s.a.z + tz * u + tx * 3.1 * k]).sort((p, q) => net.near(...q, 9, s.e) - net.near(...p, 9, s.e))[0]; daj(bok[0], bok[1], [bok[0] - tx * 50, bok[1] - tz * 50]);
    for (const k of [-1, 1]) { const o = (k < 0 ? g.a : g.b) + k * (g.off || 4.6), v = [-g.u[1], g.u[0]], w = -k * (g.w / 2 + 0.5); daj(g.x + g.u[0] * o + v[0] * w, g.z + g.u[1] * o + v[1] * w, [g.x + g.u[0] * (o + k * 40), g.z + g.u[1] * (o + k * 40)]); }
  }
  /** pracovník pri koľaji ukazuje vlaku, dvaja na ceste autám */
  poza(s, vlak, auta) { (s.C || []).forEach((c, i) => c.zrus().cakaj(1e6, i ? auta : vlak, c.smer)); }
  k_priecestie(s, dt, v, d) {
    if (!this.h.cars.groups.includes(s.g)) { const n = this.h.cars.groups.find((g) => g.m.some((m) => m.e === s.e && Math.abs(m.s - s.s) < 1)); if (n) { n.rucne = s.g.rucne; s.g = n; } } // priecestia sa po načítaní okolia skladajú nanovo
    if (s.vys) { if (d < -this.h.dlzka() - 12 && s.g.rucne === 2) { s.g.rucne = 1; this.poza(s, 'volny', 'volnotrat'); } if (d < -this.h.dlzka() - 250) s.g.rucne = 0; return; }
    if (d < 25 && d > -15) s.vmax = Math.max(s.vmax, v * 3.6); if (s.faza !== 'volno' && s.je && d < 420 && s.g.rucne === 1) { s.g.rucne = 2; this.poza(s, 'stojka', 'stojka'); }
    if (s.faza === 'cesta') { if (d < 4 && v > 0.3) { s.g.rucne = 2; return this.hotovo(false, 'Prešiel si cez priecestie bez zastavenia. Pracovník našťastie zastavil autá skôr.'); } if (v < 0.05 && (d < 150 || s.sama)) { s.faza = 'auta'; s.huk = 0; this.h.radio('Pracovník na priecestí', 'Vidím vás, stojte. Zastavujem autá.'); } s.txt = v < 0.05 ? (d < 150 ? 'Stoj, pracovník zastavuje autá.' : 'Popojdi bližšie k priecestiu.') : 'Závory nejdú. Zastav pred priecestím, najviac 150 m od neho.'; }
    else if (s.faza === 'auta') { if (v < 0.05) s.cas += dt; s.pod = s.cas / AUTA_STOJA; if (d < 4 && v > 0.3) return this.hotovo(false, 'Vošiel si na priecestie skôr, než ti pracovník dal znamenie.'); s.txt = v < 0.05 ? 'Stoj, pracovník zastavuje autá.' : 'Zastav, znamenie si ešte nedostal.'; if (s.cas >= AUTA_STOJA) { s.faza = 'volno'; s.pod = undefined; s.huk = 0; this.poza(s, 'volnotrat', 'stojka'); this.h.snd.beep(990, 0.2); this.h.radio('Pracovník na priecestí', `Autá stoja, máte voľno. Zahúkajte a choďte najviac ${CEZ} km/h.`); } }
    else { s.txt = `${s.huk ? '' : 'Zahúkaj. '}Cez priecestie choď najviac ${CEZ} km/h.`; if (d < -15) { const r = s.vmax > CEZ + 4; this.hotovo(!r && !!s.huk, r ? `Cez priecestie si išiel ${Math.round(s.vmax)} km/h, dovolených bolo ${CEZ}.` : 'Prešiel si bez zahúkania. Ľudia pri ceste o vlaku nemuseli vedieť.'); } }
  }
  // ------------------------------------------------------------ výluka s pomalou jazdou
  s_vyluka(s) {
    const { ces } = this.h, G = (s.G = new THREE.Group()); for (const [b, t, bg, tvar] of [[s.z, String(PJ / 10), '#f4c61e', 3], [s, 'Z', '#f4c61e', 4], [s.kon, 'K', '#f4f4ee', 4]]) { if (!b) continue;
      const tx = b.a.tx * b.sm, tz = b.a.tz * b.sm, x = b.a.x - tz * 2.9, z = b.a.z + tx * 2.9, y = Math.max(b.y - 1.4, Math.min(b.y - 0.1, ces.zem(x, z, b.y))), q = new Builder(); q.rod([0, -0.3, 0], [0, 2.15, 0], 0.035, 0xd8d8d2, 8); const g = new THREE.Group(), o = new THREE.Mesh(q.build(), mat), M = textMat(t, { bg, fg: '#14171a', w: 256, h: 256, frame: tvar === 4 }); o.castShadow = true; M.side = THREE.DoubleSide;
      const T = new THREE.Mesh(tvar === 3 ? trojuholnik() : new THREE.PlaneGeometry(0.62, 0.62), M); T.userData.tab = 1; T.position.set(0, 2.05, 0.05); T.castShadow = true; g.add(o, T); g.position.set(x, y, z); g.rotation.y = Math.atan2(-tx, -tz); G.add(g); } this.h.scene.add(G);
  }
  k_vyluka(s, dt, v, d) {
    if (s.vys) return; const kon = PJ_DLZKA + this.h.dlzka(), kmh = v * 3.6; if (d > 0) { s.txt = kmh > PJ + 3 ? `Spomaľ na ${PJ} km/h, kým prídeš k návesti Z.` : 'Rýchlosť je v poriadku.'; return; }
    const zost = kon + d; s.pod = -d / kon; if (zost <= 0) return this.hotovo(true); if (kmh > PJ + 4) { s.zle += dt; if (s.zle > 6) return this.hotovo(false, `V pomalej jazde sa ide najviac ${PJ} km/h. Čata musela prácu prerušiť.`); } s.txt = kmh > PJ + 4 ? `Spomaľ na ${PJ} km/h!` : zost > this.h.dlzka() ? `Drž najviac ${PJ} km/h, ešte ${m0(zost)} m.` : `Čelo je už za návesťou K. Zrýchli, až keď prejde celý vlak, ešte ${m0(zost)} m.`;
  }
}
/** predzvesť pomalej jazdy: trojuholník hrotom dole */
function trojuholnik() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-0.48, 0.36, 0, 0, -0.46, 0, 0.48, 0.36, 0], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([-0.1, 0.95, 0.5, -0.1, 1.1, 0.95], 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); return g; }
