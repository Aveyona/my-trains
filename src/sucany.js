// Misie z betonárskeho závodu Prefa Sučany (data/misie-sucany.json): dve miesta pod pásmi, ktoré vedú štrk ponad hlavnú trať (Dva pásy ponad trať), a kohút, ktorý zakikiríka pri každom brzdení (Kohút v rúre).
// Priebeh úloh dopĺňa triedu RadioMisie (src/radio-misie.js), prácu druhého hráča kreslí src/karci.js. Polohy sú v osiach areálu, pozri src/modely/stavby/sucany-areal.js.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';

/** miesto zastavenia na oboch hlavných koľajach [koľaj, meter]: pred prvým pásom a pred druhým, z ktorého padajú kamene; tretí riadok je koľaj pod druhým pásom */
const MIESTA = [[[13100, 2380], [13102, 2449]], [[13100, 2552], [13102, 2621]]], POD_PASOM = [[13100, 2585], [13102, 2654]];
const POMALY = 30, STOJ_S = 15, DO = 40, ZA = 45, VYSKA = 9, VIDNO = 900, TICHO_S = 11;
const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m');
const T = [
  ['Z pása ponad trať padajú kamene. O @ zastav pred prvým pásom, poviem ti kedy.', 'Vidím tvoje svetlá, spomaľ.', 'Stoj! Najprv sa pozriem hore.', 'Pred pásmi si nezastavil. Našťastie nič nepadlo.', 'Stoj. Strážca svieti na pásy a hľadá trhlinu.', 'Pás je zastavený, no na koľaji ostali kamene. Popojdi k druhému pásu.'],
  ['O @ ležia na koľaji kamene. Choď pomaly a zastav pri červenom svetle.', 'Mávam ti červenou, pomaly.', 'Stoj, ďalej je štrk!', 'Prešiel si na červené svetlo. Kamene musel odhrnúť pluh rušňa.', 'Stoj. Strážca čistí koľaj.', 'Biele svetlo, koľaj je čistá. Novú gumu vylož za druhým pásom.'],
];
/** úlohy sa pridajú k misiám vysielačky (src/radio-misie.js), miesto majú pevné ako voda v tuneli */
export function pridajSucany(P) {
  const kP = P.kPrameni;
  P.kPrameni = function (k) {
    if (!/^supas/.test(k)) return kP.call(this, k); const M = MIESTA[+k.slice(-1) - 1], { net, trat } = this.h, c = trat.h.celo(1); if (!M || !c || !c.l) return null;
    for (const q of net.ahead(c.l, 1, 4200)) for (const [e, s] of M) { const d = (s - q.from) * q.sign; if (q.e === e && d >= 0 && d <= q.len + 0.01) return { e, s, sm: q.sign, d: q.d0 + d }; } return null;
  };
  T.forEach(([t, blizko, stoj, zle, praca, ok], i) => {
    P['z_supas' + (i + 1)] = function () { const L = this.kPrameni('supas' + (i + 1)), v = Math.abs(this.h.S.v); if (!L || L.d < v * v / 1.1 + 30) return null; const { net } = this.h; return { ...L, i, cis: 0, a: net.at(L.e, L.s, {}), y: net.y(L.e, L.s), t: t.replace('@', kde(L.d)) }; };
    P['k_supas' + (i + 1)] = function (s, dt, v, d) {
      if (d < -ZA) return this.hotovo(false, zle);
      if (s.stoji) { if (v > 0.5) { s.stoji = 0; s.pod = undefined; return; } s.cis += dt; const caka = this.h.pomoc && this.h.pomoc(); s.pod = Math.min(caka ? 0.97 : 1, s.cis / STOJ_S); s.txt = praca; if (s.cis >= STOJ_S && !caka) this.hotovo(true, ok); return; }
      if (v < 0.05 && d <= DO) { s.stoji = 1; return; } if (d < 300 && this.rychlo(s, dt, POMALY, 'K pásom sa ide najviac 30 km/h. Kamene odprace ráno čata.')) return;
      if (d < 150 && !s.r1) { s.r1 = 1; this.h.radio('Strážca trate', blizko); } if (d < DO - 5 && !s.r2) { s.r2 = 1; this.h.radio('Strážca trate', stoj); }
      s.txt = d <= DO ? 'Zastav tu.' : v * 3.6 > POMALY + 4 && d < 500 ? `Spomaľ na ${POMALY} km/h!` : `${i ? 'Kamene na koľaji sú' : 'Prvý pás je'} o ${kde(d)}. Choď najviac ${POMALY} km/h a zastav pred ${i ? 'nimi' : 'ním'}.`;
    };
  });
}

const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
/** kamene na hlavnej trati pod druhým pásom a štrk, ktorý ešte padá; vidia ich obaja hráči */
export class KamenePas {
  /** h = { scene, net, center, S, on() = beží misia, pada() = pás ešte ide, hot() = koľaj je čistá } */
  constructor(h) { this.h = h; this.t = 0; this.G = null; }
  zahod() { if (!this.G) return; this.h.scene.remove(this.G); this.G.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); this.G = null; }
  krok(dt) {
    if ((this.t += dt) > 0.5) { this.t = 0; const { net, center, S } = this.h, [e, s] = POD_PASOM[0], ma = S.run && this.h.on() && !this.h.hot() && net.edges[e] && net.edges[POD_PASOM[1][0]], a = ma && net.at(e, s, {}), je = !!a && Math.hypot(a.x - center.x, a.z - center.z) < VIDNO; if (je && !this.G) this.postav(); else if (!je) this.zahod(); }
    if (!this.G) return; this.kv.visible = this.h.pada(); if (!this.kv.visible) return; const A = this.kv.geometry.attributes.position; for (let i = 0; i < A.count; i++) { let y = A.getY(i) - dt * (2 + (VYSKA - A.getY(i)) * 1.6); if (y < 0.1) y = VYSKA; A.setY(i, y); } A.needsUpdate = true;
  }
  postav() {
    const { net } = this.h, G = (this.G = new THREE.Group()), b = new Builder(), r = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); }, K = []; let n = 0;
    for (const [e, s] of POD_PASOM) { const a = net.at(e, s, {}), y = net.y(e, s); if (!n) { G.position.set(a.x, y, a.z); } const X = a.x - G.position.x, Z = a.z - G.position.z, Y = y - G.position.y; for (let i = 0; i < 70; i++) { n++; const u = (r(n, 1) - 0.5) * 7, o = (r(n, 2) - 0.5) * 3.4, m = 0.05 + r(n, 3) ** 3 * 0.32; b.box(X + a.tx * u - a.tz * o, Y - 0.12 + m * 0.4 + (1 - Math.abs(u) / 3.5) * 0.14, Z + a.tz * u + a.tx * o, m * 1.3, m, m, [0x8d8a83, 0x77756f, 0xa19d94][n % 3], r(n, 4) * 6); }
      for (let i = 0; i < 24; i++) { n++; K.push(X + a.tx * (r(n, 5) - 0.5) * 1.6 - a.tz * (r(n, 6) - 0.5) * 2, r(n, 7) * VYSKA, Z + a.tz * (r(n, 5) - 0.5) * 1.6 + a.tx * (r(n, 6) - 0.5) * 2); } }
    const m = new THREE.Mesh(b.build(), mat), g = new THREE.BufferGeometry(); m.castShadow = m.receiveShadow = true; g.setAttribute('position', new THREE.Float32BufferAttribute(K, 3)); this.kv = new THREE.Points(g, (this.km = this.km || new THREE.PointsMaterial({ color: 0x8d8a83, size: 0.11 }))); this.kv.frustumCulled = false; G.add(m, this.kv); this.h.scene.add(G);
  }
}
/** kohút v betónovej rúre: ozve sa, keď vlak začne brzdiť, kým ho niekto nevytiahne */
export class KohutRura {
  /** h = { S, on() = kohút je ešte v rúre, ozvi() = zakikiríka, toast } */
  constructor(h) { this.h = h; this.n = this.T = 0; this.br = 0; }
  krok(dt) {
    this.T -= dt; const { S } = this.h, b = S.brake > 0 && Math.abs(S.v) > 2; if (b && !this.br && this.T <= 0 && this.h.on()) { this.T = TICHO_S; this.n++; this.h.ozvi(); this.h.toast(this.n === 1 ? '<b>Kikirikí!</b> To bolo z rúr za rušňom. Kohút sa asi zľakol brzdenia.' : `<b>Kikirikí!</b> Už ${this.n}. raz. Brzdi zľahka, nech nezobudí celú stanicu.`); } this.br = b; if (!S.run) this.n = 0;
  }
}
