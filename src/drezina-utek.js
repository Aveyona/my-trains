// Útek na drezine z Vrútok: koľaj zo slepej koľaje k výhybke, za ktorou sa delia trate, stojan s pákou výhybky a policajný motorový vozík.
// Misia nie je v jazde online, výhybka sa preto prestaví len v hre tohto hráča (vo dvojici aj u druhého) a vlakom ostatných sa cesta nemení.
import * as THREE from 'three';
import { Builder } from './build.js';
import { CEZ, VETVY } from './drezina-miesta.js';

/** naskok = o koľko sekúnd po poplachu vyrazí vozík, naj = jeho rýchlosť v m/s, T = ako rýchlo dobieha (väčšie číslo = nechá si väčší odstup) */
export const OBT_UTEKU = { lahka: { naskok: 62, naj: 8.5, T: 30 }, normalna: { naskok: 50, naj: 9.5, T: 23 }, narocna: { naskok: 36, naj: 11, T: 17 } };
/** m: zmizla po, uvidia kam odbočil, hotovo za výhybkou, na zlej trati čaká druhá hliadka */
export const ZMIZLA = 110, VIDIA = 35, PREC = 260, OPROTI = 420;

/** najkratšia cesta po koľaji od konca key (e * 2 + 1 = koniec hrany) k hrane, ktorej koniec je pri bode [x, z]; vráti konce hrán */
export function kBodu(net, key, x, z) {
  const D = new Map([[key, 0]]), od = new Map(), R = [key]; while (R.length) {
    let j = 0; for (let i = 1; i < R.length; i++) if (D.get(R[i]) < D.get(R[j])) j = i; const k = R.splice(j, 1)[0], E = net.edges[k >> 1], q = net.at(k >> 1, k & 1 ? E.len : 0, {}); if (Math.hypot(q.x - x, q.z - z) < 5) { const O = []; for (let a = k; a !== undefined; a = od.get(a)) O.push(a); return O.reverse(); }
    if (D.get(k) > 6000) return null; for (const n of net.links.get(k) || []) { const N = net.edges[n >> 1]; if (!N) continue; const v = n ^ 1, d = D.get(k) + N.len; if (d < (D.get(v) ?? 1e9)) { if (!D.has(v)) R.push(v); D.set(v, d); od.set(v, k); } }
  } return null;
}
/** Koľaj úteku: u = metre od miesta, kde drezina stála, vetva = 0 alebo 1 podľa VETVY */
export class Trasa {
  /** z = { e, s, d } drezina, svet(x, z) = miesto stanice vo svete, cez = body spoločnej cesty po výhybku, vetvy = dve trate za ňou [{ n = názov smeru, cez }] (inú stanicu a iný vlak vie zadať aj iná misia) */
  constructor(net, z, svet, spolu = CEZ, vetvy = VETVY) {
    this.net = net; this.vetvy = vetvy; const cez = (key, B) => { let K = [key]; for (const b of B) { const q = kBodu(net, K[K.length - 1], ...svet(...b)); if (!q) return null; K = K.concat(q.slice(1)); } return K; }, spol = cez(z.e * 2 + (z.d > 0 ? 1 : 0), spolu), V = spol && vetvy.map((v) => cez(spol[spol.length - 1], v.cez)); if (!V || V.some((v) => !v || v.length < 2)) return;
    this.L = V.map((v) => { let d0 = 0; return spol.concat(v.slice(1)).map((k, i) => { const e = k >> 1, sg = k & 1 ? 1 : -1, E = net.edges[e], from = i ? (sg > 0 ? 0 : E.len) : z.s, len = sg > 0 ? E.len - from : from, q = { key: k, e, sg, from, len, d0 }; d0 += len; return q; }); });
    this.i = spol.length - 1; const q = this.L[0][this.i]; this.uzol = q.d0 + q.len; this.dlzka = Math.min(...this.L.map((l) => l[l.length - 1].d0 + l[l.length - 1].len)); this.vetva = 0;
  }
  get je() { return !!this.L; }
  /** prestaví výhybky: všetky po ceste a tú hlavnú na vetvu v */
  postav(v) { this.vetva = v; for (const L of [this.L[1 - v], this.L[v]]) L.forEach((q, i) => { const n = L[i + 1], o = n && this.net.links.get(q.key); if (o && o.length > 1) { const k = o.findIndex((x) => (x ^ 1) === n.key); if (k >= 0) this.net.state.set(q.key, k); } }); }
  /** miesto na koľaji v metroch u: poloha pre Vlak.zPolohy */
  poloha(u, v) { const L = this.L[v]; u = Math.max(0.1, Math.min(this.dlzka - 1, u)); const i = L.findIndex((q) => u < q.d0 + q.len), q = L[i]; return { P: L.slice(Math.max(0, i - 6), i + 1).map((x) => [x.e, x.sg]), e: q.e, s: q.from + q.sg * (u - q.d0), d: q.sg }; }
  /** kde je čelo vlaku { e, s }: [u, vetva] alebo null mimo cesty; pred výhybkou je vetva tá, na ktorú vedie */
  kde(f) { for (const v of [this.vetva, 1 - this.vetva]) { const q = this.L[v].find((x) => x.e === f.e); if (q) return [q.d0 + (f.s - q.from) * q.sg, v]; } return null; }
  /** bod vedľa koľaje v metroch u, b metrov vpravo: [x, z, y, uhol pozdĺž koľaje] */
  bod(u, b = 0, v = this.vetva) { const p = this.poloha(u, v), q = this.net.at(p.e, p.s, {}), sx = q.tx * p.d, sz = q.tz * p.d; return [q.x - sz * b, q.z + sx * b, this.net.y(p.e, p.s), Math.atan2(-sx, -sz)]; }
}

/** stojan výhybky: páka a svietiaca tabuľka s tým, kam výhybka práve vedie */
export class Stojan {
  constructor(scene, T, zem, mena = T.vetvy.map((v) => v.n)) {
    const [x, z, y, a] = T.bod(T.uzol - 1, 2.6); this.x = x; this.z = z; this.scene = scene; const g = (this.g = new THREE.Group()), b = new Builder(), B = (q, l, h, w, c, px, py, pz) => q.geo(new THREE.BoxGeometry(l, h, w), c, new THREE.Matrix4().makeTranslation(px, py, pz)); this.y = zem(x, z, y) ?? y; g.position.set(x, this.y, z); g.rotation.y = a;
    B(b, 0.5, 0.16, 0.9, 0x4a3a2c, 0, 0.05, 0); B(b, 0.22, 0.5, 0.3, 0x23272a, 0, 0.35, 0); B(b, 0.07, 1.25, 0.07, 0xd8d8d2, 0, 1.0, 0.32); B(b, 0.86, 0.3, 0.1, 0x16191b, 0, 1.72, 0.32); const p = new Builder(); B(p, 0.05, 1.05, 0.05, 0x2b2f33, 0, 0.55, 0); B(p, 0.09, 0.26, 0.09, 0xc4291f, 0, 1.12, 0);
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true }); g.add(new THREE.Mesh(b.build(), mat)); this.paka = new THREE.Mesh(p.build(), mat); this.paka.position.set(0, 0.35, 0); g.add(this.paka); this.T = mena.map((meno) => { const c = document.createElement('canvas'); c.width = 256; c.height = 80; const k = c.getContext('2d'); k.fillStyle = '#f3efe0'; k.fillRect(0, 0, 256, 80); k.fillStyle = '#15181a'; k.font = '700 46px "Segoe UI", system-ui, sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(meno, 128, 42, 240); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; });
    this.m = new THREE.MeshBasicMaterial({ map: this.T[0], color: 0xd8d2c0 }); for (const s of [1, -1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.26), this.m); m.position.set(0, 1.72, 0.32 + s * 0.056); if (s < 0) m.rotation.y = Math.PI; g.add(m); } scene.add(g); this.k = -1;
  }
  krok(dt, v) { if (this.k !== v) { this.m.map = this.T[v]; this.m.needsUpdate = true; if (this.k < 0) this.paka.rotation.z = v ? 0.75 : -0.75; this.k = v; } this.paka.rotation.z += ((v ? 0.75 : -0.75) - this.paka.rotation.z) * Math.min(1, dt * 4); }
  zmaz() { this.scene.remove(this.g); this.g.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); this.T.forEach((t) => t.dispose()); this.m.dispose(); }
}

/** Naháňačka: čistý výpočet, kde je policajný vozík. st: 0 = nikto nič nevie, 1 = poplach, 2 = ide za drezinou, 3 = odbočil po starej trati */
export class Nahanacka {
  /** povodna = vetva, na ktorú výhybka viedla pred útekom: tam pôjde polícia */
  constructor(obt, uzol, povodna) { Object.assign(this, { k: OBT_UTEKU[obt] || OBT_UTEKU.normalna, uzol, povodna, st: 0, t: 0, u: 0, v: 0, vetva: povodna, cas: 0, roz: 0 }); }
  /** u, vetva = kde je drezina; vráti '', 'poplach', 'vyrazil', 'odbocil', 'dobehol', 'oproti' alebo 'hotovo' */
  krok(dt, u, vetva) {
    if (!this.st) { this.cas += dt; if (u > ZMIZLA || (this.cas > 40 && u > 25)) { this.st = 1; this.t = this.k.naskok; return 'poplach'; } return ''; }
    const za = u - this.uzol, inam = vetva !== this.povodna; if (za > PREC && inam) return 'hotovo'; if (za > OPROTI) return 'oproti'; if (this.st === 1) { if ((this.t -= dt) > 0) return ''; this.st = 2; this.u = 0; return 'vyrazil'; }
    const g = u - this.u - 5, c = this.st === 3 ? this.k.naj : Math.max(1.5, Math.min(this.k.naj, g / (za > 0 && !inam ? this.k.T / 3 : this.k.T))); this.v += Math.max(-2 * dt, Math.min(1.1 * dt, c - this.v)); this.u += this.v * dt; if (this.st === 3) return '';
    if (!this.roz && this.u > this.uzol - VIDIA) { this.roz = 1; if (inam && za > VIDIA) { this.st = 3; this.vetva = this.povodna; return 'odbocil'; } this.vetva = vetva; } if (this.roz) this.vetva = vetva;
    return g < 5 ? 'dobehol' : '';
  }
}
