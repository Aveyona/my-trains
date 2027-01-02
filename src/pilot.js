// Kĺbový pilot rogala: beží s krídlom, po odlepení ešte kmitá nohami, ľahne si do postroja, prenáša telo za hrazdou a pred pristátím spustí nohy.
// Počiatok je miesto závesu pod krídlom, nos k −z, jednotky metre. Používa ho ZavesModel, ruky aj motorové rogalo a pohľad pilota (src/let-kokpit.js).
import * as THREE from 'three';
import { Builder } from './build.js';

const KOZA = 0xe2b48c, NOHAVICE = 0x2a3444, RUKAVICA = 0x22262a, GEO = {}, daj = (k, f) => (GEO[k] ||= f()), M = () => (GEO.m ||= new THREE.MeshLambertMaterial({ vertexColors: true }));
const med = (x, a, b) => Math.max(a, Math.min(b, x)), hl = (x) => { const k = med(x, 0, 1); return k * k * (3 - 2 * k); };
const HORE = new THREE.Vector3(0, 1, 0), V = Array.from({ length: 6 }, () => new THREE.Vector3()), SM = new THREE.Matrix4();
const LEZI = -1.17, STOJI = -0.88, BOK = 0.18, STEHNO = 0.41;

/** trup od pása po krk, hlava smeruje k −z; počiatok je stred tela */
function trup(c) { const b = new Builder(); b.rod([0, 0, -0.36], [0, 0, 0.2], 0.185, c, 10); b.geo(new THREE.SphereGeometry(0.185, 10, 6), c, new THREE.Matrix4().makeScale(1, 1, 0.7).setPosition(0, 0, -0.36)); b.geo(new THREE.SphereGeometry(0.18, 10, 6), NOHAVICE, new THREE.Matrix4().makeScale(1, 0.9, 0.7).setPosition(0, 0, 0.2)); b.rod([0, 0.02, -0.4], [0, 0.03, -0.52], 0.07, KOZA, 7); for (const s of [-1, 1]) b.box(s * 0.11, 0.02, -0.1, 0.05, 0.39, 0.5, 0x26292e); return b.build(); }
/** otvorený vak na nohy s popruhmi k závesu, kreslí sa v ležiacej polohe */
function kokon() { const b = new Builder(); b.rod([0, 0, 0.05], [0, 0.02, 0.9], 0.2, 0x26292e, 10); b.rod([0, 0.02, 0.9], [0, 0.03, 1.28], 0.16, 0x26292e, 10); for (const z of [-0.2, 0.3]) b.rod([0, 0.12, z], [0, -LEZI, 0], 0.008, 0x20242a, 3); return b.build(); }
function hlava() { const b = new Builder(); b.geo(new THREE.SphereGeometry(0.15, 12, 9), 0xf0f0ea); b.box(0, 0, -0.115, 0.2, 0.09, 0.07, 0x20262c); return b.build(); }
function stehno() { const b = new Builder(); b.rod([0, 0, 0], [0, -STEHNO, 0], 0.08, NOHAVICE, 7); return b.build(); }
function lytko() { const b = new Builder(); b.rod([0, 0.02, 0], [0, -0.4, 0], 0.062, NOHAVICE, 7); b.box(0, -0.43, -0.05, 0.11, 0.1, 0.27, 0x1c1c1c); return b.build(); }
/** jednotková časť ruky od 0 po +y; l = predlaktie s rukavicou */
function cast(c, l) { const b = new Builder(); if (l) { b.rod([0, 0, 0], [0, 0.82, 0], 1, c, 7); b.rod([0, 0.8, 0], [0, 1.06, 0], 1.12, RUKAVICA, 7); } else b.rod([0, 0, 0], [0, 1, 0], 1, c, 7); return b.build(); }

/** dve ruky, ktoré vždy siahnu na hrazdu: poloz(strana 0 alebo 1, rameno, dlaň, kam mieri lakeť) */
export class Ruky {
  constructor(c, mat = M(), tien = true) { this.G = new THREE.Group(); this.r = [0, 1].map(() => [0, 1].map((l) => { const m = new THREE.Mesh(daj('r' + l + c, () => cast(c, l)), mat); m.castShadow = tien; m.frustumCulled = false; this.G.add(m); return m; })); }
  poloz(i, R, D, L, h = 0.05) {
    const d = V[0].subVectors(D, R), l = Math.max(0.05, d.length()), a = 0.31, v = Math.sqrt(Math.max(0.0004, a * a - l * l / 4)); d.divideScalar(l); const k = V[1].copy(L).addScaledVector(d, -L.dot(d)).normalize(), E = V[2].copy(R).addScaledVector(d, l / 2).addScaledVector(k, v), [u, p] = this.r[i];
    for (const [m, A, B, w] of [[u, R, E, h], [p, E, D, h * 0.85]]) { const q = V[3].subVectors(B, A), n = q.length(); m.position.copy(A); m.quaternion.setFromUnitVectors(HORE, q.divideScalar(n)); m.scale.set(w, n, w); }
  }
}

/** celý pilot; c = farba kombinézy */
export class Pilot {
  constructor(c) {
    const o = (k, f) => { const m = new THREE.Mesh(daj(k, f), M()); m.castShadow = true; return m; }; this.G = new THREE.Group(); this.sm = new THREE.Group(); this.sm.matrixAutoUpdate = false; this.T = new THREE.Group(); this.T.rotation.order = 'YXZ'; this.G.add(this.sm); this.sm.add(this.T); this.trup = o('t' + c, () => trup(c)); this.hl = new THREE.Group(); this.hl.position.set(0, 0.07, -0.6); this.prilba = o('h', hlava); this.hl.add(this.prilba); this.vak = new THREE.Group(); this.kokon = o('k', kokon); this.vak.add(this.kokon);
    this.nohy = [-1, 1].map((s) => { const a = new THREE.Group(), b = new THREE.Group(); a.add(o('s', stehno), b); b.add(o('l', lytko)); a.position.set(s * 0.1, 0, BOK); b.position.y = -STEHNO; this.T.add(a); return [a, b]; }); this.T.add(this.trup, this.hl, this.vak); this.ruky = new Ruky(c); this.G.add(this.ruky.G); this.lez = 0; this.f = 0; this.k = 0; this.sx = 0; this.sz = 0; this.pozri = 0; this.A = new THREE.Vector3(); this.B = new THREE.Vector3(); this.C = new THREE.Vector3();
  }
  /** o = { lez: cieľ 0 stojí až 1 leží, v: rýchlosť behu, kmit: 0 až 1 nohy vo vzduchu, f: hrazda −1 odtlačená až 1 pritiahnutá, r: do strany −1 až 1, flare: 0 až 1 podrovnanie, bx, by, bz: hrazda, hup: výkyv od vzduchu, drep: 0 až 1 pilot je pod krídlom opretým o zem, nes: 0 až 1 akú časť váhy už nesie krídlo, kolena: 0 až 1 po páde kľačí, ky: o koľko je krídlo nižšie alebo vyššie } */
  krok(dt, o) {
    const J = (r) => 1 - Math.exp(-dt * r); this.lez += (o.lez - this.lez) * J(o.lez > this.lez ? 2.1 : 3.4); const L = hl(this.lez), v = o.v || 0, beh = v > 0.3; this.k += ((beh ? 1 : o.kmit || 0) - this.k) * J(beh ? 9 : 2.2); this.f += dt * (beh ? 3.2 + v * 1.25 : 7.5); const dr = o.drep || 0, kn = o.kolena || 0, ns = o.nes || 0, K = this.k, hop = K * (1 - L) * Math.abs(Math.sin(this.f)) * 0.05 * (beh ? 1 : 0) * (1 - ns * 0.8); /* čím viac krídlo nesie, tým sú kroky ľahšie a dlhšie a pilot vzpriamenejší */ this.hop = hop;
    this.sx += ((o.r || 0) * 0.34 * (0.35 + 0.65 * L) - this.sx) * J(3.2); this.sz += (L * (0.44 - 0.42 * (o.f || 0)) - 0.16 * (o.flare || 0) * (1 - L) - this.sz) * J(3.4); this.pozri += ((o.r || 0) - this.pozri) * J(4);
    const hu = o.hup || 0, sx = this.sx + hu * 0.05; SM.identity(); SM.elements[4] = -sx / 1.17; SM.elements[6] = -this.sz / 1.17; this.sm.matrix.copy(SM); this.sm.matrixWorldNeedsUpdate = true; /* telo visí na popruhoch, preto sa pri posune len zošikmí */
    const th = (1 - L) * (1.45 - Math.min(0.5, v * 0.055) * (beh ? 1 : 0) * (1 - 0.7 * ns) - 0.25 * dr - 0.45 * kn) + L * 0.04, T = this.T; T.position.set(0, STOJI + (LEZI - STOJI) * L + hop + (1 - L) * (ns * 0.07 - 0.12 * dr - 0.42 * kn), 0); T.rotation.set(th, L * (-this.sx * 0.55 + hu * 0.08), 0); this.cas = (this.cas || 0) + dt; const roz = o.vzduch ? L : 0; /* vo vzduchu sa pilot občas rozhliadne a pohne hlavou */ this.hl.rotation.set(-th + L * 0.3 - 0.06 + roz * Math.sin(this.cas * 0.43 + 1) * 0.05, -this.pozri * 0.6 + roz * Math.sin(this.cas * 0.31) * Math.sin(this.cas * 0.113 + 2) * 0.32, 0); this.vak.visible = L > 0.3; const nohy = L < 0.78;
    this.nohy.forEach(([a, b], i) => { a.visible = nohy; if (!nohy) return; const q = this.f + i * Math.PI, s = Math.sin(q), A = beh ? Math.min(1.15, 0.3 + v * 0.085 + 0.3 * ns) : 0.5, vis = (1 - K) * (1 - L) * (o.vzduch ? 0.28 - i * 0.22 : 0); a.rotation.x = -th - (L > 0 ? L * 1.35 : 0) + K * A * s + vis + (o.flare || 0) * 0.35 + (1 - L) * (0.5 * dr + 0.15 * kn); b.rotation.x = -K * Math.max(0, Math.sin(q - 1.1)) * (0.5 + A) - vis * 1.2 - 0.06 - (1 - L) * (0.9 * dr + 1.45 * kn); });
    // ruky: v lete na hrazde, pri behu a pristávaní na bočných rúrkach
    this.sm.updateMatrix = () => 0; T.updateMatrix(); for (const i of [0, 1]) { const s = i ? 1 : -1, R = this.A.set(s * 0.19, 0.02, -0.36).applyMatrix4(T.matrix).applyMatrix4(SM), u = 0.44 + 0.16 * (1 - (o.flare || 0)), D = this.B.set(s * ((1 - L) * (0.03 + (o.bx - 0.03) * u) + L * 0.36), (1 - L) * (-0.1 + (o.by + 0.1) * u + (o.ky || 0)) + L * (o.by + 0.03), (1 - L) * -0.13 + L * (o.bz + 0.02)); this.ruky.poloz(i, R, D, this.C.set(s, -0.5 * (1 - L) - 0.1, 0.5 * L)); }
  }
}
