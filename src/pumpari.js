// Misie s drezinou pre dvoch: obaja stoja pri páke a pumpujú v spoločnom rytme, parťák pri zastávkach urobí prácu okolo dreziny.
// Misie sú v data/misie-drezina.json, stav dvojice a odmenu stráži server (includes/drezina-misie.php). Deľba práce je rovnaká ako pri Karčiho misiách (src/karci.js).
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { JA, KM } from './drezina.js';
import { FARBY } from './zver.js';
import { spolocny, ukazNavod, metre } from './drezina-navod.js';

/** úlohy parťáka podľa kroku misie: [čo robiť teraz, tlačidlo, koľkokrát, hotovo] */
export const PARTAK = {
  xdrez11: ['Priviaž balík lanom k plošine.', ['Prehodiť lano', 'Utiahnuť lano', 'Uviazať uzol'], 3, 'Balík drží.'],
  xdrez12: ['Zosadni a odtiahni konár z koľaje.', ['Chytiť konár', 'Potiahnuť', 'Potiahnuť', 'Hodiť do priekopy'], 4, 'Koľaj je voľná.'],
  xdrez13: ['Ohlás sa vysielačkou traťmajstrovi.', ['Zapnúť vysielačku', 'Ohlásiť sa'], 2, 'Traťmajster vás čaká.'],
  xdrez14: ['Zosadni a odvaľ kameň z koľaje.', ['Podložiť tyč', 'Zatlačiť', 'Zatlačiť', 'Zatlačiť'], 4, 'Kameň je preč.'],
  xdrez15: ['Pomôž bačovi odohnať ovce.', ['Zatlieskať', 'Zapískať', 'Odohnať poslednú ovcu'], 3, 'Ovce sú na lúke.'],
  xdrez21: ['Podlož hodinový stroj dekou.', ['Nadvihnúť stroj', 'Podložiť deku'], 2, 'Stroj leží v mäkkom.'],
  xdrez22: ['Daj vlaku znamenie, že má cestu voľnú.', ['Zdvihnúť lampáš', 'Zamávať lampášom', 'Zamávať lampášom'], 3, 'Vlak má voľnú cestu.'],
  xdrez23: ['Skontroluj, či stroj sedí na mieste.', ['Pozrieť kolieska', 'Pozrieť kyvadlo', 'Pozrieť popruh'], 3, 'Stroj je v poriadku.'],
  xdrez24: ['Utiahni popruh okolo stroja.', ['Narovnať stroj', 'Utiahnuť popruh', 'Utiahnuť popruh'], 3, 'Popruh drží.'],
  xdrez31: ['Vyčisti sklo lampáša.', ['Otvoriť dvierka', 'Utrieť sklo', 'Zavrieť dvierka'], 3, 'Lampáš svieti ako nový.'],
  xdrez32: ['Posvieť na koľaj, ohlás prekážku a odprac ju.', ['Posvietiť dopredu', 'Ohlásiť konár', 'Odtiahnuť konár'], 3, 'Koľaj je voľná.'],
  xdrez33: ['Zamávaj lampášom smerom k Trstenej.', 'Zamávať lampášom', 3, 'V Trstenej vás vidia.'],
  xdrez34: ['Stíš lampáš, aby srna odbehla.', ['Zakryť lampáš', 'Počkať potichu', 'Odkryť lampáš'], 3, 'Srna je v lese.'],
  xdrez35: ['Zapáľ lampáš.', ['Otvoriť dvierka', 'Škrtnúť zápalkou', 'Zavrieť dvierka'], 3, 'Lampáš horí.'],
};
/** čo leží alebo stojí na koľaji pred drezinou */
const NA_TRATI = { xdrez12: 'konar', xdrez32: 'konar', xdrez14: 'kamen', xdrez15: 'ovca', xdrez34: 'srnka' };
const PRED = 110, STOJI = 6, TRVA = 25000, POSLI = 8000, NOC = 23; // m, m, ms, ms, hodina
/** rýchlosť a sila podľa toho, ako pumpujú obaja (0 nie, 1 áno, 2 v rytme) */
export const sila = (a, b) => ({ v: 0.72 + 0.07 * (a + b), p: 1 + 0.25 * (a + b) });
/** rytmus jedného hráča: ťah sa ráta, keď je jeho rukoväť hore; f = fáza páky v otáčkach (0.25 = hore) */
/** prvá otvorená a neurobená úloha parťáka; zrušenú alebo vynechanú, ktorú vodič nikdy neotvoril, preskočí */
export const narade = (d) => { let i = 0; while (d.kar >> i & 1 || (i < d.karc && !(d.kark || [])[i])) i++; return i; };
export class Rytmus {
  constructor() { this.L = []; this.t = -1e9; }
  /** ako blízko je rukoväť k hornej polohe, 0 až 1 */
  static hore(f) { const d = Math.abs(((f - 0.25) % 1 + 1.5) % 1 - 0.5); return Math.max(0, 1 - d * 4); }
  zaber(f, now, ide) { const ok = !ide || Rytmus.hore(f) >= 0.25; this.L = this.L.concat(ok ? 1 : 0).slice(-5); this.t = now; return ok; }
  stav(now) { if (now - this.t > TRVA) { this.L = []; return 0; } const n = this.L.reduce((a, b) => a + b, 0); return n >= 4 ? 2 : this.L.length ? 1 : 0; }
}

const CAKA = 60; // s, po ktorých prácu za parťáka dokončí hra

export class Pumpari {
  /** h = { S, spol, udal, volby, snd, toast, esc, scene, net, I, zver, zvierata, spec(), loko, celo(), prekazka = čo spraviť pri naraze } */
  constructor(h) { this.h = h; this.t = 0; this.n = 0; this.k = ''; this.r = new Rytmus(); this.tR = -1e9; this.pos = 0; this.v = 1; this.p = 1; this.o = null; }
  get d() { const d = this.h.spol.d; return d && d.rola === 'pumpar' ? { ...d, kar: d.dr || 0, karc: d.drc || 0, kark: d.drk || {} } : null; }
  async posli(b) { if (this.ide) return; this.ide = 1; try { await this.h.spol.volaj(b); } finally { this.ide = 0; } }
  /** úloha misie, pri ktorej drezina práve stojí a parťák ju ešte neurobil: jej poradie alebo -1 */
  teraz() { const d = this.d, { udal } = this.h, u = udal.u, K = udal.h.kroky(); if (!d || !d.vediem || !u || u.faza !== 'stoji' || !u.kr || !PARTAK[u.k] || !K || !this.h.spol.druhy()) return -1; const i = K.L.indexOf(u.kr); return i >= 0 && !(d.kar >> i & 1) ? i : -1; }
  /** má drezina ešte počkať na parťáka? */
  caka() { return this.teraz() >= 0 && this.cas < CAKA; }
  uloha(dt) {
    if ((this.t += dt) < 0.4) return; const T = this.t; this.t = 0; const d = this.d, { volby, snd, toast } = this.h, zavri = () => { if (volby.je('partak')) volby.ukaz('partak', null); }; if (!d) { zavri(); this.k = ''; return; }
    if (d.vediem) { const i = this.teraz(), k = i < 0 ? '' : this.h.udal.u.k + i; if (k !== this.k) { this.k = k; this.cas = 0; } if (i >= 0) { this.cas += T; if (!(d.karc > i)) this.posli({ akcia: 'drezstoj', i }); } return zavri(); }
    const i = narade(d), key = i < d.karc ? d.kark[i] : '', D = PARTAK[key], k = D ? key + i : ''; if (k !== this.k) { this.k = k; this.n = 0; if (D) snd.radio(0.6); } if (!D) return zavri();
    const [t, tl, n, ok] = D, f = () => { if (this.ide || this.k !== k || this.n >= n) return; this.n++; snd.beep(880, 0.06); if (this.n >= n) this.posli({ akcia: 'drezkrok', i }).then(() => { const e = this.d; if (e && e.kar >> i & 1) { snd.beep(990, 0.25); toast(`<b>${ok}</b>`); } else this.n = 0; }); this.t = 1; this.uloha(0); };
    volby.ukaz('partak', { nadpis: 'Parťák', pod: `${Math.min(this.n, n)} z ${n}`, text: `<b>Teraz:</b> ${t} Drezina stojí a čaká na teba.`, volby: this.n < n ? [{ t: Array.isArray(tl) ? tl[this.n] : tl, main: 1, f }] : [] });
  }
  get dreziny() { return !!this.h.spec().rucna; }
  /** je hráč teraz na spoločnej drezine? */
  get spolu() { const d = this.d, { S } = this.h; return !!d && S.run && this.dreziny && (d.vediem ? !S.sleduj && !!this.h.spol.druhy() : S.sleduj === d.s); }
  /** posledná jazda je v noci pre oboch */
  hodina() { const d = this.d; return d && d.dm === 'hdrez3' && this.spolu ? NOC : null; }
  krok(dt) {
    this.uloha(dt); const { S, volby } = this.h, d = this.d, sp = this.spolu; S.dvaja = sp ? 1 : 0; this.prekazky(dt, d);
    if (!sp) { this.v = this.p = 1; if (volby.je('pumpa')) volby.ukaz('pumpa', null); return; }
    const now = performance.now(), ja = this.r.stav(now), T = d.tp || [0, 0], on = T[d.vediem ? 1 : 0] || 0, k = sila(ja, on); this.v = k.v; this.p = k.p; if (ja !== this.pos && now - this.tR > POSLI && !this.ideR) { this.tR = now; this.pos = ja; this.ideR = 1; this.h.spol.volaj({ akcia: 'drezrytmus', t: ja }).finally(() => { this.ideR = 0; }); } else if (ja && now - this.tR > 40000 && !this.ideR) this.pos = -1; /* server zabudne po minúte */
    if ((this.tV = (this.tV || 0) - dt) <= 0) { this.tV = 0.25; const SL = ['nepumpuje', 'pumpuje', 'pumpuje v rytme'], stoji = Math.abs(S.v) < 0.3; volby.ukaz('pumpa', { nadpis: 'Páka', pod: `${Math.round(Math.abs(S.v) * 3.6)} km/h`, text: `<b>Teraz:</b> ${stoji && !d.vediem ? `počkaj, kým sa ${this.h.esc(d.meno)} pohne.` : this.h.udal.u && this.h.udal.u.faza === 'stoji' ? (d.vediem ? 'stoj, parťák pracuje.' : 'urob úlohu v paneli Parťák.') : d.vediem && this.o && !stoji ? `na koľaji je prekážka, ešte ${metre(this.oD || 0)}. Uber a zabrzdi pred ňou.` : d.vediem && this.o ? 'popojdi bližšie k prekážke na koľaji a zastav pred ňou.' : stoji ? 'povoľ brzdu a pridaj, potom zaberajte obaja.' : 'zaber, keď je značka v žltom poli.'}<span class="dr-k"><i></i></span><small>Ty: ${SL[ja]}. ${this.h.esc(d.meno)}: ${SL[on]}.</small>`, volby: stoji ? [{ t: 'Návod', f: () => this.navod(d.vediem) }] : [{ t: 'Zaber', main: 1, f: () => this.zaber() }] }); }
    const E = volby.kto === 'pumpa' && volby.el.querySelector('.dr-k i'); if (E) E.style.left = 50 + 46 * Math.sin(this.faza * Math.PI * 2) + '%';
  }
  navod(vediem) { ukazNavod(this.h.karta(), 'Jazda na drezine vo dvojici', spolocny(vediem, this.h.touch)); }
  /** prekážka na koľaji pre mapu */
  ciel() { const o = this.o; return o ? { x: o.x, z: o.z, n: 'Prekážka' } : null; }
  /** fáza vlastnej rukoväti, 0.25 = hore; kto stojí vzadu (miesto 0), má ju oproti prednému opačnú */
  get faza() { const f = JA.m / KM; return this.h.S.sit > 0 ? f : f + 0.5; }
  zaber() { const ok = this.r.zaber(this.faza, performance.now(), 1); this.h.snd.beep(ok ? 660 : 240, 0.05); this.tV = 0; }

  // ---------------------------------------------------------------- prekážka na koľaji
  prekazky(dt, d) {
    const { udal, S } = this.h, u = d && d.vediem && !S.sleduj ? udal.u : null; let k = '', m = 0; if (u && u.kr) { k = u.k; m = PRED; } else if (d && !d.vediem && S.sleduj === d.s) { const i = narade(d); if (i < d.karc) { k = d.kark[i]; m = STOJI; } } const c = NA_TRATI[k];
    if (!c || !S.run) { if (this.o) this.zmaz(); return; } if (!this.o || this.o.k !== k) { this.zmaz(); this.o = this.postav(k, c, m); if (!this.o) return; } const o = this.o, L = this.h.loko, D = (this.oD = Math.hypot(o.x - L.x, o.z - L.z)), f = [-Math.sin(S.yaw), -Math.cos(S.yaw)], pred = ((o.x - L.x) * f[0] + (o.z - L.z) * f[1]) * (S.v < 0 ? -1 : 1);
    if (d.vediem && u.faza !== 'stoji' && D < 4.2 && pred > 0 && S.v) { S.v = 0; S.power = 0; S.tract = 0; S.brake = 10; if (!o.naraz) { o.naraz = 1; this.h.snd.hit(0.2, 120); this.h.toast('Drezina zastala tesne pred prekážkou.', 'bad'); } }
    if (o.Z.length) { o.t += dt; const pr = this.praca(d); if (pr > 0.5) o.bez = 1; for (const q of o.Z) { q.w = o.bez ? 1 : 0; q.st = o.bez && c === 'srnka' ? 1 : 0; if (o.bez) { const v = (c === 'srnka' ? 6 : 1.4) * dt; q.x += q.bx * v; q.z += q.bz * v; q.y += (this.h.zem(q.x, q.z, q.y) - q.y) * Math.min(1, dt * 6); q.a = Math.atan2(-q.bx, -q.bz); q.f += v / (c === 'srnka' ? 2.2 : 0.9) * 6.2832; } else q.hl = 0.5 + Math.sin(o.t * 0.8 + q.i) * 0.5; } this.h[c === 'srnka' ? 'zvierata' : 'zver'].navyse = o.Z; } else o.G.position.copy(o.P).addScaledVector(o.B, 3.2 * Math.max(0, this.praca(d) * 1.4 - 0.4));
  }
  /** podiel hotovej práce na otvorenej úlohe */
  praca(d) { const u = this.h.udal.u; if (d.vediem) return u && u.faza === 'stoji' ? Math.min(1, u.g / Math.max(1, u.treba)) : 0; const U = this.o && PARTAK[this.o.k]; return U ? this.n / U[2] : 0; }
  postav(k, c, m) {
    const { net, I, scene } = this.h, r = m, q = (I.path || []).find((x) => r >= x.d0 && r < x.d0 + x.len); if (!q) return null; const s = q.from + q.sign * (r - q.d0), a = net.at(q.e, s, {}), y = net.y(q.e, s), B = new THREE.Vector3(a.tz, 0, -a.tx), o = { k, x: a.x, z: a.z, B, P: new THREE.Vector3(a.x, y, a.z), Z: [], t: 0 };
    if (c === 'ovca' || c === 'srnka') { const F = FARBY[c], n = c === 'ovca' ? 2 : 1; for (let i = 0; i < n; i++) { const g = F && F[i % F.length]; o.Z.push({ k: c, d: c, i, h: 7 + i, s: 0.4, n: 0.4, p: 0, m: 1, par: 0, c1: g && g[0], c2: g && g[1], f: 0, w: 0, hl: 0, b: 0, g: 0, t: 0, a: Math.atan2(-B.x, -B.z) + i * 0.6, sf: 0, sb: 0, st: 0, x: a.x + a.tx * i * 1.3, y: y - 0.12, z: a.z + a.tz * i * 1.3, bx: B.x, bz: B.z }); } return o; }
    const b = new Builder(); if (c === 'konar') { b.rod([-1.5, 0.16, -0.2], [0.4, 0.22, 0.05], 0.09, 0x5b4632, 7).rod([0.4, 0.22, 0.05], [1.9, 0.3, 0.35], 0.06, 0x64503a, 6).rod([-0.4, 0.2, -0.1], [0.3, 0.55, -0.9], 0.035, 0x64503a, 5).rod([0.5, 0.22, 0.05], [1.2, 0.6, -0.5], 0.03, 0x64503a, 5).rod([0.9, 0.24, 0.15], [1.3, 0.3, 1], 0.03, 0x64503a, 5); for (let i = 0; i < 16; i++) { const x = 0.5 + (i * 0.37) % 1.6, z = -0.75 + (i * 0.61) % 1.7, g = new THREE.IcosahedronGeometry(0.16 + (i % 3) * 0.05, 0); g.scale(1, 0.6, 1); b.geo(g, [0x3f5a2a, 0x4c6a31, 0x5b7436][i % 3], new THREE.Matrix4().setPosition(x, 0.3 + (i % 4) * 0.1, z)); } } else { const g = new THREE.IcosahedronGeometry(0.42, 1), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const f = 0.85 + 0.25 * Math.abs(Math.sin(P.getX(i) * 9 + 1) * Math.cos(P.getZ(i) * 7 + P.getY(i) * 5)); P.setXYZ(i, P.getX(i) * f, P.getY(i) * f * 0.85, P.getZ(i) * f); } g.computeVertexNormals(); b.geo(g, 0x8b867c, new THREE.Matrix4().setPosition(0, 0.3, 0)); }
    const M = new THREE.Mesh(b.build(), new THREE.MeshLambertMaterial({ vertexColors: true })); M.castShadow = true; o.G = new THREE.Group(); o.G.add(M); o.G.position.copy(o.P); o.G.rotation.y = Math.atan2(-a.tx, -a.tz); scene.add(o.G); return o;
  }
  zmaz() { const o = this.o; this.o = null; if (!o) return; if (o.Z.length) this.h[o.Z[0].k === 'srnka' ? 'zvierata' : 'zver'].navyse = []; if (o.G) { this.h.scene.remove(o.G); o.G.traverse((q) => { if (q.geometry) { q.geometry.dispose(); q.material.dispose(); } }); } }
}
