// Vozne pancierového vlaku Hurban (Zvolen 1944): tankový, tankový s uhlím, delový, guľometný a vozeň s tykadlom.
// Doložené: druhy vozňov, tank LT-35 v plechovej skrini, počet a miesto strieľní, čečina. Rozmery, tvar tykadla a odtieň sú odhad, označenie na bokoch nie je doložené.
// V hre sú vozne vždy za rušňom, preto hlavne aj tykadlo mieria od neho (+z). V skutočnosti bol rušeň uprostred vlaku.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { V } from './nakladne.js';
import { uhlie } from '../rusne/rad3202.js';
import { ZK, ZT, ZS, RAM, OB, CI, CIE, PMAT, profil, nity, nityC, styk, cecina, narazniky, strielna, koleso } from '../pancier.js';

/** materiál vozňov kreslí plochy len z jednej strany, plechy preto majú obe */
class Obe extends Builder { tri(a, b, c, col, n) { super.tri(a, b, c, col, n); return super.tri(a, c, b, col, n && n.map((v) => -v)); } }
const RK = 0.48;
/** rám s ložiskami a listovými pružinami; l = dĺžka rámu, na = polohy náprav */
function spodok(l, na) {
  const b = new Obe(), k = l / 2; b.box(0, 1.14, 0, 2.7, 0.24, l, RAM).box(0, 0.98, 0, 0.5, 0.2, l - 0.5, CI);
  for (const s of [-1, 1]) for (const z of na) { profil(b, z - 0.42, z + 0.42, [[s * 0.92, 0.42], [s * 1.0, 0.42], [s * 1.0, 1.02], [s * 0.92, 1.02]], 0x2b2c25); b.box(s * 1.03, RK, z, 0.14, 0.22, 0.26, CIE); for (let i = 0; i < 4; i++) b.box(s * 1.04, 0.79 + i * 0.03, z, 0.09, 0.026, 0.5 + i * 0.24, i % 2 ? 0x33342d : 0x222319); for (const e of [-1, 1]) b.box(s * 1.04, 0.97, z + e * 0.6, 0.07, 0.12, 0.08, CI).box(s * 0.76, 0.5, z + e * 0.56, 0.1, 0.3, 0.07, 0x3a3833); }
  for (const e of [-1, 1]) { b.box(0, 1.1, e * k, 2.72, 0.34, 0.05, ZT); narazniky(b, e * (k + 0.02), e, 1.05, 0.43); } nity(b, 1.35, 1.14, -k + 0.2, k - 0.2, 0.34); return b;
}
const zastena = (b, a, c, y) => { for (const s of [-1, 1]) b.box(s * 1.37, (1.26 + y) / 2, (a + c) / 2, 0.025, 1.26 - y, c - a, ZK); nity(b, 1.383, y + 0.08, a + 0.1, c - 0.1); };
function tankovy(sUhlim) {
  const b = spodok(8.2, [-2.35, 2.35]), k = 4.1, a = -2.6, c = 2.6; b.box(0, 1.275, 0, 2.7, 0.03, 8.1, 0x55503f);
  for (const e of [-1, 1]) { for (const s of [-1, 1]) b.box(s * 1.35, 1.685, e * 3.325, 0.03, 0.85, 1.45, ZK); b.box(0, 1.685, e * (k - 0.06), 2.7, 0.85, 0.03, ZK); nity(b, 1.365, 2.02, e * 2.7, e * 3.95); nityC(b, e * (k - 0.045), e, 2.02, -1.2, 1.2); }
  // plechová skriňa okolo tanku: boky, skosenie dokola, strecha
  const X = 1.38, x1 = 0.98, z1 = 2.25; for (const s of [-1, 1]) { b.box(s * X, 1.755, 0, 0.03, 0.99, c - a, ZK); b.quad([s * X, 2.25, a], [s * X, 2.25, c], [s * x1, 2.85, z1], [s * x1, 2.85, -z1], ZS); b.box(0, 1.755, s * c, 2 * X, 0.99, 0.03, ZK); b.quad([-X, 2.25, s * c], [X, 2.25, s * c], [x1, 2.85, s * z1], [-x1, 2.85, s * z1], ZS); nityC(b, s * (c + 0.015), s, 2.17, -1.3, 1.3); nityC(b, s * (c + 0.015), s, 1.34, -1.3, 1.3); b.box(s * 1.21, 2.52, -1.85, 0.1, 0.09, 0.3, 0x14140f).box(s * 1.21, 2.52, 1.85, 0.1, 0.09, 0.3, 0x14140f); }
  b.quad([-x1, 2.85, -z1], [x1, 2.85, -z1], [x1, 2.85, z1], [-x1, 2.85, z1], ZT); for (const z of [-1.3, 0, 1.3]) { styk(b, X + 0.015, z, 1.28, 2.25); for (const s of [-1, 1]) b.rod([s * X, 2.255, z], [s * x1, 2.855, z], 0.008, 0x353a29, 5); } nity(b, X + 0.015, 1.34, a + 0.1, c - 0.1); nity(b, X + 0.015, 2.17, a + 0.1, c - 0.1); zastena(b, -2.15, 2.15, 0.52);
  b.rod([0, 2.84, 0], [0, 2.875, 0], 0.76, OB, 30); if (sUhlim) uhlie(b, 0, 2.12, -3.32, 2.6, 1.3, 7); const q = sUhlim ? 11 : 4; cecina(b, 0.9, 2.86, -1.6, 6, 0.4, q); cecina(b, -0.9, 2.86, 1.6, 6, 0.4, q + 1); cecina(b, 1.05, 2.72, 1.9, 5, 0.3, q + 2); return b;
}
function skrina(delo) {
  const b = spodok(7.2, [-2.25, 2.25]), X = 1.4, k = 3.55; for (const s of [-1, 1]) { b.box(s * X, 2.27, 0, 0.04, 2.06, 2 * k, ZK).box(0, 2.27, s * k, 2 * X, 2.06, 0.04, ZK); for (const z of [-1.8, 0, 1.8]) b.box(s * (X + 0.03), 2.27, z, 0.05, 2.06, 0.1, ZT); for (const e of [-1, 1]) { const z0 = e * 3.45, z2 = e * 1.95; b.box(s * (X + 0.035), 2.25, (z0 + z2) / 2, 0.03, 0.09, Math.hypot(1.5, 1.9), ZT, 0, -e * Math.atan2(1.9, 1.5) * -1); } b.box(s * (X + 0.022), 2.25, 0, 0.008, 0.02, 2 * k, OB); } for (const z of [-2.7, -0.9, 0.9, 2.7]) styk(b, X + 0.02, z, 1.26, 3.28); nity(b, X + 0.02, 3.22, -3.45, 3.45); nity(b, X + 0.02, 1.32, -3.45, 3.45);
  const N = 10, S = []; for (let i = 0; i <= N; i++) { const t = -1 + 2 * i / N; S.push([t * (X + 0.09), 3.29 + 0.17 * (1 - t * t)]); } for (let i = 0; i < N; i++) { const p = S[i], q = S[i + 1]; b.quad([...p, -k - 0.08], [...q, -k - 0.08], [...q, k + 0.08], [...p, k + 0.08], ZT); for (const e of [-1, 1]) b.quad([p[0], 3.26, e * k], [q[0], 3.26, e * k], [q[0], q[1], e * k], [p[0], p[1], e * k], ZK); }
  zastena(b, -1.6, 1.6, 0.5); for (const e of [-1, 1]) for (const y of [1.34, 3.2]) nityC(b, e * (k + 0.02), e, y, -1.3, 1.3); const dvere = (s, z) => { b.box(s * (X + 0.05), 2.17, z, 0.03, 1.75, 0.75, ZK).box(s * (X + 0.08), 2.15, z + 0.27, 0.03, 0.3, 0.03, CIE); for (const y of [1.6, 2.75]) b.box(s * (X + 0.075), y, z - 0.28, 0.02, 0.05, 0.2, OB); b.box(s * 1.36, 0.72, z, 0.2, 0.03, 0.6, CI); for (const e of [-1, 1]) b.rod([s * 1.36, 0.72, z + e * 0.27], [s * 1.33, 1.06, z + e * 0.27], 0.016, CI, 6); };
  if (delo) { for (const s of [-1, 1]) { strielna(b, s, X + 0.05, 2.55, 0); dvere(s, -2.72); } b.rod([0, 3.4, 0], [0, 3.72, 0], 0.46, ZK, 28).rod([0, 3.7, 0], [0, 3.79, 0], 0.54, ZT, 28).rod([0.12, 3.79, 0.05], [0.12, 4.05, 0.05], 0.035, CIE, 10).box(0.12, 4.05, 0.05, 0.12, 0.1, 0.18, CIE); for (let i = 0; i < 5; i++) { const a = i * 1.2566; b.box(Math.sin(a) * 0.465, 3.58, Math.cos(a) * 0.465, 0.2, 0.05, 0.02, 0x0f0f0c, a); }
    // čelný štít: hrubá doska okolo úzkej zvislej strieľne
    for (const s of [-1, 1]) b.box(s * 0.66, 2.27, k + 0.07, 0.9, 1.75, 0.1, ZT); b.box(0, 1.6, k + 0.07, 0.44, 0.42, 0.1, ZT).box(0, 2.95, k + 0.07, 0.44, 0.4, 0.1, ZT).box(0, 2.28, k + 0.03, 0.44, 0.96, 0.02, 0x0b0b09); nityC(b, k + 0.12, 1, 3.08, -1.0, 1.0); nityC(b, k + 0.12, 1, 1.46, -1.0, 1.0); }
  else { for (const s of [-1, 1]) { for (const z of [-0.95, 0.95]) strielna(b, s, X + 0.05, 2.6, z); dvere(s, -2.72); } b.box(0.0, 2.6, k + 0.05, 0.62, 0.6, 0.08, ZT).box(0, 2.6, k + 0.095, 0.26, 0.24, 0.01, 0x0f0f0d).rod([0, 2.6, k], [0, 2.58, k + 0.4], 0.024, CIE, 10); }
  cecina(b, 0.6, 3.44, -2.0, 7, 0.45, delo ? 21 : 31); cecina(b, -0.6, 3.44, 1.6, 7, 0.45, delo ? 22 : 32); cecina(b, 1.2, 3.35, 2.2, 4, 0.3, delo ? 23 : 33); return b;
}
function tykadlo() {
  const b = spodok(7.6, [-2.25, 2.25]); for (let i = 0; i < 38; i++) b.box(0, 1.31, -3.7 + i * 0.2, 2.7, 0.1, 0.19, [0x7a5f3f, 0x6d5437, 0x846846][i * 7 % 3]); for (const z of [-3.0, -1.3, 0.9, 2.8]) b.box(0, 1.44, z, 2.3, 0.16, 0.26, 0x5b4229);
  for (let j = 0; j < 2; j++) for (let i = 0; i < 6 - j; i++) { const x = -0.95 + j * 0.16 + i * 0.3, y = 1.53 + j * 0.16; b.box(x, y, 0, 0.13, 0.02, 6.9, 0x5b3f30).box(x, y + 0.06, 0, 0.025, 0.1, 6.9, 0x6d4a35).box(x, y + 0.12, 0, 0.07, 0.035, 6.9, 0x7a5240); }
  for (let i = 0; i < 6; i++) b.box(0.98 + (i % 2) * 0.02, 1.48 + Math.floor(i / 2) * 0.17 + (i % 2) * 0.004, -1.6 + (i % 2) * 0.02, 0.24, 0.16, 2.3, i % 2 ? 0x5b4229 : 0x674c30); b.box(0.98, 1.72, 1.6, 0.6, 0.68, 1.3, ZK).box(0.98, 2.07, 1.6, 0.64, 0.03, 1.34, ZT).rod([-0.7, 1.86, -3.0], [-0.7, 1.86, -1.0], 0.02, 0x4a4a48, 8).rod([-0.5, 1.88, -2.8], [-0.62, 1.88, -1.2], 0.022, 0x8a6844, 8); nity(b, 1.29, 2.0, 1.05, 2.15, 0.16);
  // tykadlo: štvormetrová tyč s kladkou nad koľajou, drží ju oceľové lano
  b.box(0, 1.5, 3.68, 0.7, 0.3, 0.22, RAM); for (const s of [-1, 1]) b.rod([s * 0.3, 1.5, 3.7], [s * 0.1, 0.66, 7.7], 0.05, 0x2a2b22, 10).rod([s * 0.3, 1.95, 3.7], [s * 0.18, 1.02, 6.0], 0.014, 0x2a2b22, 6).rod([s * 0.3, 1.5, 3.7], [s * 0.3, 1.97, 3.7], 0.026, 0x2a2b22, 8); b.rod([-0.76, 0.42, 7.8], [0.76, 0.42, 7.8], 0.035, 0x2a2b22, 10).rod([0, 0.62, 7.75], [0, 0.42, 7.8], 0.04, 0x2a2b22, 10); for (const s of [-1, 1]) { b.rod([s * 0.1, 0.66, 7.7], [s * 0.5, 0.42, 7.8], 0.03, 0x2a2b22, 8); koleso(b, s * 0.75, 0.24, 7.8, 0.235, s, 6); } for (const z of [4.7, 5.9, 7.0]) { const t = (z - 3.7) / 4; b.rod([-(0.3 - 0.2 * t), 1.5 - 0.84 * t, z], [0.3 - 0.2 * t, 1.5 - 0.84 * t, z], 0.022, 0x2a2b22, 7); } return b;
}

let NG = null;
function dvojkolesie() { if (!NG) { const b = new Builder(); for (const s of [-1, 1]) koleso(b, s * 0.75, 0, 0, RK, s, 10); b.rod([-0.92, 0, 0], [0.92, 0, 0], 0.075, 0x3a3835, 12); NG = b.build(); } const B = new THREE.Group(), q = new THREE.Mesh(NG, PMAT); q.position.y = RK; q.castShadow = true; B.add(q); B.userData.wheels = [q]; return B; }

// ---- otočná veža a delo. Vracajú { G, otoc(uhol), zdvih(uhol), stav, usti, oko, medze } pre src/kanon.js; uhol 0 = hlaveň mieri na +z vozňa ----
const GV = {};
const zbran = (kluc, stav, hl) => { if (!GV[kluc]) { const a = new Builder(), c = new Builder(); stav(a); hl(c); GV[kluc] = [a.build(), c.build()]; } return GV[kluc].map((g) => { const m = new THREE.Mesh(g, PMAT); m.castShadow = true; return m; }); };
function spoj(miesto, pivot, usti, oko, medze, [telo, hlaven]) {
  const G = new THREE.Group(), H = new THREE.Group(), u = new THREE.Object3D(), o = new THREE.Object3D(); G.position.set(...miesto); H.position.set(...pivot); if (telo) G.add(telo); H.add(hlaven, u, o); u.position.set(...usti); o.position.set(...oko); G.add(H); const stav = { a: 0, z: 0, spat: 0 };
  return { G, H, usti: u, oko: o, medze, stav, hlaven, nastav() { G.rotation.y = stav.a; H.rotation.x = -stav.z; hlaven.position.z = -stav.spat; } };
}
/** veža tanku LT-35: 37 mm kanón, vedľa guľomet, vzadu veliteľská vežička */
const veza = () => spoj([0, 2.85, 0], [0, 0.32, 0.62], [0.04, 0.0, 1.42], [0.3, 0.2, 0.18], { otoc: Math.PI, dole: -0.1, hore: 0.44 }, zbran('lt35', (b) => {
  b.geo(new THREE.CylinderGeometry(0.62, 0.72, 0.545, 28), ZK, new THREE.Matrix4().makeTranslation(0, 0.2775, 0)).geo(new THREE.CylinderGeometry(0.63, 0.63, 0.02, 28), ZT, new THREE.Matrix4().makeTranslation(0, 0.555, 0)); for (let i = 0; i < 26; i++) { const a = i * 0.24166; b.box(Math.sin(a) * 0.715, 0.07, Math.cos(a) * 0.715, 0.026, 0.026, 0.014, 0x3a3f2c, a); }
  b.box(0, 0.3, 0.6, 0.86, 0.42, 0.16, ZT).rod([-0.24, 0.56, -0.18], [-0.24, 0.74, -0.18], 0.31, ZT, 24).rod([-0.24, 0.73, -0.18], [-0.24, 0.79, -0.18], 0.34, ZK, 24); for (const a of [0, 1.57, 3.14, 4.71]) b.box(-0.24 + Math.sin(a) * 0.31, 0.65, -0.18 + Math.cos(a) * 0.31, 0.22, 0.06, 0.02, 0x14140f, a); b.box(0.3, 0.57, -0.1, 0.36, 0.03, 0.4, ZK).box(-0.55, 0.3, -0.36, 0.1, 0.16, 0.2, ZT);
}, (b) => { b.box(0.04, 0, 0.08, 0.34, 0.32, 0.14, ZT).rod([0.04, 0, 0], [0.04, 0, 0.55], 0.055, 0x33352a, 16).rod([0.04, 0, 0.5], [0.04, 0, 1.38], 0.034, CI, 16).rod([0.04, 0, 1.34], [0.04, 0, 1.42], 0.044, CI, 16).rod([0.04, 0.1, 0.1], [0.04, 0.1, 0.5], 0.036, 0x33352a, 12).rod([-0.25, -0.06, 0.1], [-0.25, -0.06, 0.48], 0.022, CIE, 10).rod([-0.25, -0.06, 0.1], [-0.25, -0.06, 0.3], 0.036, CIE, 10); }));
/** poľné delo 8 cm v čelnom štíte delového vozňa, otáča sa len málo */
const delo = () => spoj([0, 2.35, 3.35], [0, 0, 0], [0, 0, 1.18], [0.36, 0.42, 0.42], { otoc: 0.2, dole: -0.06, hore: 0.3 }, [null, zbran('d80', () => {}, (b) => { b.rod([0, 0, -0.5], [0, 0, 0.72], 0.12, 0x33352a, 20).rod([0, 0, 0.7], [0, 0, 1.12], 0.085, CI, 20).rod([0, 0, 1.08], [0, 0, 1.18], 0.105, CIE, 20).box(0, -0.16, 0.1, 0.2, 0.12, 1.1, 0x33352a); })[1]]);

const voz = (id, nazov, popis, len, bogie, mass, f, zb, sirka = 1.45) => ({ ...V(id, nazov, popis, len, bogie, mass, f), tara: mass, podv: dvojkolesie, zbran: zb, sirka, texty: [], odmena: true, lenKupa: true, zisk: 'Kúpiť sa nedá. Jazdí len s rušňom 320.2, ktorý získaš za misie vo Zvolene.' });
export const HURBAN = {
  HTA: voz('HTA', 'Tankový vozeň vlaku Hurban', 'tank LT-35', 9.06, 2.35, 27000, () => tankovy(0), veza), HTU: voz('HTU', 'Tankový vozeň s uhlím vlaku Hurban', 'tank LT-35 a uhlie', 9.06, 2.35, 30000, () => tankovy(1), veza),
  HDE: voz('HDE', 'Delový vozeň vlaku Hurban', 'delo 8 cm', 8.06, 2.25, 24000, () => skrina(1), delo), HGU: voz('HGU', 'Guľometný vozeň vlaku Hurban', 'štyri strieľne', 8.06, 2.25, 21000, () => skrina(0)), HTY: voz('HTY', 'Vozeň s tykadlom vlaku Hurban', 'plošinový', 8.46, 2.25, 16000, tykadlo),
};
