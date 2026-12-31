// Misie pri Hornom Hričove (data/misie-hricov.json): koľajová váha na vlečke terminálu, hladká jazda s nádobou pod ventilom a pes, ktorý zaspal v kabíne.
// Váha je skutočná, jej presné miesto na vlečke je odhad. Poloha je zo siete koľají (assets/siet), miesta zastavenia v areáloch sú v src/mondi.js.
import * as THREE from 'three';
import { Builder } from './build.js';

const VAHA = { e: 9321, s: 60 }, POMALY = 10;
/** hladká jazda: o koľko metrov začne, ako je dlhá, najväčšia zmena rýchlosti v m/s² a koľko sekúnd nad ňou nádoba znesie */
export const HLADKO = { od: 400, dl: 3000, a: 0.6, s: 4 };
const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m');
export function pridajHricov(P) {
  const kP = P.kPrameni;
  P.kPrameni = function (k) {
    if (k !== 'hrvaha') return kP.call(this, k); const { net, trat } = this.h, c = net.edges[VAHA.e] && trat.h.celo(1); if (!c || !c.l) return null;
    for (const q of net.ahead(c.l, 1, 2600)) { const d = (VAHA.s - q.from) * q.sign; if (q.e === VAHA.e && d >= 0 && d <= q.len + 0.01) return { ...VAHA, sm: q.sign, d: q.d0 + d }; } return null;
  };
  P.z_hrvaha = function () { const L = this.kPrameni('hrvaha'); if (!L || L.d < 60) return null; const { net } = this.h; return { ...L, a: net.at(L.e, L.s, {}), y: net.y(L.e, L.s), t: `O ${kde(L.d)} je na vlečke koľajová váha. Prejdite cez ňu celým vlakom najviac ${POMALY} km/h.` }; };
  P.s_hrvaha = function (s) { s.bk = this.bok(s, 5) || 1; this.s_meranie(s); };
  P.k_hrvaha = function (s, dt, v, d) {
    const L = this.h.dlzka() + 12; if (d > 25) { s.txt = d > 700 ? `Koľajová váha je o ${kde(d)}.` : `Váha je o ${kde(d)}. Choď najviac ${POMALY} km/h.`; return; } s.pod = Math.min(1, Math.max(0, (25 - d) / (25 + L)));
    if (this.rychlo(s, dt, POMALY, 'Vlak išiel cez váhu rýchlejšie ako 10 km/h, čísla sa rozsypali. V termináli prezrú cisterny jednu po druhej.')) return; s.txt = v * 3.6 > POMALY + 3 ? `Spomaľ, choď najviac ${POMALY} km/h!` : `Vážia sa cisterny. Choď najviac ${POMALY} km/h, ešte ${kde(L + d)}.`;
    if (d < -L) this.hotovo(true, 'Zvláštne. Vlak je o šesťdesiat kíl ťažší než v papieroch. Volám políciu, v termináli ostaňte stáť.');
  };
  P.z_hrhladko = function () { return HLADKO.od + HLADKO.dl + 400 > this.h.trat.h.koniec() ? null : { t: `Pod ventilom visí nádoba. O ${kde(HLADKO.od)} začína hrboľatý úsek dlhý ${kde(HLADKO.dl)}. Rozbiehajte sa aj brzdite zľahka, inak sa z nej vyleje.` }; };
  P.k_hrhladko = function (s, dt, v) {
    const d = Math.abs(this.h.S.dist - s.D0) - HLADKO.od; if (dt > 0) { const a = Math.min(3, Math.abs(v - (s.v0 ?? v)) / dt); s.v0 = v; s.tr = (s.tr || 0) + (a - (s.tr || 0)) * Math.min(1, dt / 0.8); } if (d < 0) { s.txt = `Úsek začína o ${kde(-d)}. Ustáľ rýchlosť.`; return; }
    s.pod = Math.min(1, d / HLADKO.dl); s.leje = s.tr > HLADKO.a; if (s.leje) { s.zle += dt; if (s.zle > HLADKO.s) return this.hotovo(false, 'Nádoba sa prevrátila. V ďalšej stanici ju podložia znova a fľak posypú.'); } else s.zle = Math.max(0, s.zle - dt / 6);
    s.txt = s.leje ? 'Vylieva sa! Uber, zmeň rýchlosť pomalšie.' : s.tr > HLADKO.a * 0.6 ? `Hladina sa hojdá. Pridávaj aj brzdi po malých krokoch, ešte ${kde(HLADKO.dl - d)}.` : `Nádoba je pokojná, ešte ${kde(HLADKO.dl - d)}.`; if (d >= HLADKO.dl) this.hotovo(true, 'Pekná jazda, nevylialo sa nič. Nádoba je však skoro plná.');
  };
}

// ---------------------------------------------------------------- pes Betón
let GEO = null;
/** stočený spiaci pes, dĺžka asi 60 cm, leží na y = 0, hlavou dopredu (−z) */
function pes() {
  if (GEO) return GEO; const b = new Builder(), S = 0x7c664c, T = 0x5a4836, P = 0xb9b4a8 /* cement */, g = (x, y, z, a, h, c, f, r = 0) => b.geo(new THREE.SphereGeometry(1, 16, 11), f, new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), r), new THREE.Vector3(a, h, c)));
  g(0.02, 0.1, 0.1, 0.15, 0.1, 0.13, S); g(0.09, 0.095, -0.02, 0.1, 0.093, 0.16, S, 0.3); g(0.04, 0.1, -0.14, 0.11, 0.09, 0.09, S, -0.4); g(0.05, 0.165, 0.02, 0.09, 0.035, 0.15, P, 0.2); // telo stočené do oblúka, na chrbte cement
  g(-0.09, 0.075, -0.17, 0.075, 0.062, 0.08, S, 0.9); g(-0.155, 0.055, -0.125, 0.036, 0.032, 0.06, T, 0.9); g(-0.2, 0.058, -0.09, 0.014, 0.012, 0.012, 0x17120f); // hlava, ňufák, nos
  g(-0.055, 0.1, -0.225, 0.02, 0.05, 0.035, T, 0.4); g(-0.1, 0.12, -0.13, 0.03, 0.018, 0.045, T, 0.9); for (const [x, z] of [[-0.128, -0.195], [-0.118, -0.128]]) g(x, 0.098, z, 0.012, 0.003, 0.004, 0x17120f, 0.9); // uši a zatvorené oči
  g(-0.12, 0.03, 0.0, 0.03, 0.026, 0.09, S, 0.5); g(-0.1, 0.03, 0.07, 0.03, 0.026, 0.09, S, 1.2); g(-0.15, 0.028, -0.06, 0.03, 0.022, 0.034, P, 0.5); g(-0.165, 0.028, 0.045, 0.034, 0.022, 0.03, P, 1.2); // labky od cementu
  for (let i = 0; i < 6; i++) { const u = 2.0 + i * 0.28, r = 0.2; g(Math.cos(u) * r * 0.9, 0.045, 0.06 + Math.sin(u) * r * 0.75, 0.034 - i * 0.003, 0.03 - i * 0.002, 0.045, i > 4 ? P : S, -u); } // chvost okolo tela
  return (GEO = b.build());
}
/** pes leží na druhom sedadle, alebo na podlahe pri ňom; počas misie sa zjaví, keď sa ide po stopách v Prefe */
export function pesBeton(cab, udal, dt) {
  const u = udal.u, je = !!(u && u.k === 'xhri23' && u.faza === 'stoji'); if (!cab || !cab.scene) return; let m = cab.pesBeton; if (!je) { if (m) { cab.scene.remove(m); cab.pesBeton = null; } return; }
  if (!m) {
    const s = cab.seats && cab.seats[0]; if (!s) return; cab.scene.updateMatrixWorld(true); const oko = cab.eyeSit || 2.6, y0 = cab.F ?? oko - 1.25, ray = new THREE.Raycaster(), dole = new THREE.Vector3(0, -1, 0), W = cab.scene.matrixWorld; let naj = null;
    for (const x of [-s.x, -s.x * 0.8, -s.x * 0.6, 0]) for (const dz of [0, 0.15, -0.15, 0.3, 0.6]) { const z = s.z + dz * (s.z < 0 ? 1 : -1), o = new THREE.Vector3(x, oko - 0.45, z).applyMatrix4(W); ray.set(o, dole); ray.far = 1.4; const h = ray.intersectObject(cab.scene, true).find((q) => q.object.visible && q.object.name !== 'vodic'); if (!h) continue; const y = cab.scene.worldToLocal(h.point.clone()).y, v = y - y0, k = v > 0.3 && v < 0.75 ? 2 : Math.abs(v) < 0.12 ? 1 : 0; if (k && (!naj || k > naj.k)) naj = { x, y, z, k }; }
    if (!naj) naj = { x: 0, y: y0, z: s.z + (s.z < 0 ? 0.6 : -0.6) }; m = cab.pesBeton = new THREE.Mesh(pes(), new THREE.MeshLambertMaterial({ vertexColors: true })); m.name = 'pesBeton'; m.position.set(naj.x, naj.y, naj.z); m.rotation.y = s.x > 0 ? 2.4 : 0.7; cab.scene.add(m);
  }
  m.userData.t = (m.userData.t || 0) + dt; m.scale.set(1.05, 1.05 * (1 + 0.035 * Math.sin(m.userData.t * 1.7)), 1.05); // dýcha
}
