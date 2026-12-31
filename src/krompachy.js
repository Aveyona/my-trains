// Misie do huty Kovohuty v Krompachoch (data/misie-krompachy.json): provizórne opravený úsek pred stanicou, vozne s meďou uviaznuté na vlečke a tank, ktorý zíde z vozňa. Miesta zastavenia v areáli sú v src/mondi.js.
import * as THREE from 'three';
/** opravený úsek na oboch hlavných koľajach pred Krompachmi od východu: hrana → metre, kde sa začína a končí (sieť, assets/siet/13_2.json) */
const OPRAVA = { 18378: [1260, 380], 18384: [1180, 300] }, POMALY = 30;
const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m');
/** úloha sa pridá k misiám vysielačky (src/radio-misie.js), miesto má pevné ako voda v tuneli */
export function pridajKrompachy(P) {
  const kP = P.kPrameni;
  P.kPrameni = function (k) {
    if (k !== 'krpomaly') return kP.call(this, k); const { net, trat } = this.h, c = trat.h.celo(1); if (!c || !c.l) return null;
    for (const q of net.ahead(c.l, 1, 4200)) { const O = OPRAVA[q.e]; if (!O || q.sign > 0) continue; const d = q.from - O[0]; if (d >= 0 && d <= q.len + 0.01) return { e: q.e, s: O[0], sm: -1, d: q.d0 + d }; } return null;
  };
  P.z_krpomaly = function () { const L = this.kPrameni('krpomaly'); if (!L || L.d < 60) return null; const { net } = this.h; return { ...L, a: net.at(L.e, L.s, {}), y: net.y(L.e, L.s), t: `O ${kde(L.d)} sa začína úsek, kde ležali vykoľajené vozne. Koľaj je opravená len provizórne, choďte najviac ${POMALY} km/h, kým po nej neprejde celý vlak.` }; };
  P.k_krpomaly = function (s, dt, v, d) {
    const O = OPRAVA[s.e], dl = O[0] - O[1], z = dl + d + this.h.dlzka(); if (d > 0) { s.txt = `Opravený úsek sa začína o ${kde(d)}. Spomaľ na ${POMALY} km/h.`; return; }
    s.pod = Math.min(1, Math.max(0.01, 1 - z / (dl + this.h.dlzka()))); if (this.rychlo(s, dt, POMALY, 'Cez opravený úsek si išiel príliš rýchlo. Traťmajster musí koľaj znova prezrieť.')) return;
    s.txt = v * 3.6 > POMALY + 3 ? `Spomaľ, na opravenom úseku choď najviac ${POMALY} km/h!` : `Opravený úsek, najviac ${POMALY} km/h, ešte ${kde(z)}.`; if (z <= 0) this.hotovo(true, 'Celý vlak je za opraveným úsekom a koľaj drží. Ďakujeme.');
  };
}
/** štyri vozne s meďou, ktoré uviazli na vlečke medzi hutou a stanicou; inou koľajou sa von nedá */
export const UVIAZNUTE = { id: 'mkro', voz: ['HBB', 'HBB', 'HBB', 'HBB'], P: [[18301, 1]], e: 18301, s: 72, d: 1, nl: '' };
const ID = 'hkro3', M = new THREE.Matrix4(), S1 = new THREE.Vector3(1, 1, 1), Q = new THREE.Quaternion(), YY = new THREE.Vector3(0, 1, 0), hl = (t) => t * t * (3 - 2 * t);
/** o = Online, c = rozpis: postaví uviaznuté vozne skôr, než ich vidno, a pri vykládke spustí tank z vozňa; volá sa s každým krokom rozpisu */
export function krokKrompachy(o, c) {
  if (!c.misia || c.misia.vl !== ID) return; const h = o.h, { net } = h;
  if (!c.uvia && net.edges[UVIAZNUTE.e] && h.postavVozne && h.postavVozne(UVIAZNUTE)) c.uvia = 1;
  if (c.uvia === 1 && h.vlak.voz.length > 4) { c.uvia = 2; c.co = 'medené platne'; o.radio('Výpravca', `Vlak ${c.cislo}, vozne s meďou sú pripojené. Vytlačte ich pomaly do stanice Krompachy, tam si ich prevezme ďalší rušeň.`); o.cpPanel(); }
  const p = (c.prace || []).find((q) => q.typ === 'vykladka'); if (p && (p.g > 0 || p.stav === 'hotova') && c.i > p.i) tank(o, c, p);
}
/** tank sa na vozni otočí naprieč, zíde po rampe vedľa koľaje a ostane tam stáť */
function tank(o, c, p) {
  const h = o.h; if (c.tank === undefined || (c.tank && !o.tankG)) { const w = h.vlak.voz.find((q) => q.t.m.id === 'VTT'); if (!w || !w.nk || p.stav === 'hotova') { c.tank = 0; return; } const g = o.tankG = new THREE.Mesh(w.nk.geometry, w.nk.material); g.castShadow = g.receiveShadow = true; g.matrixAutoUpdate = false; w.G.updateMatrixWorld(true); g.userData.w = w; g.userData.G = w.G.matrixWorld.clone(); g.userData.t = 0; g.userData.T = performance.now(); h.scene.add(g); c.tank = 1; }
  const g = o.tankG; if (!g || g.userData.t >= 1) { if (g) g.userData.w.nk.visible = false; return; } const u = g.userData, t = performance.now(); u.t = Math.min(1, u.t + Math.min(0.2, (t - u.T) / 1000) / 26); u.T = t; u.w.nk.visible = false;
  const a = hl(Math.min(1, u.t / 0.3)), b = hl(Math.max(0, (u.t - 0.34) / 0.66)), x = b * 11, dole = Math.min(1, Math.max(0, (x - 1.6) / 7)); M.compose(new THREE.Vector3(x, -1.24 * dole, 0), Q.setFromAxisAngle(YY, a * Math.PI / 2), S1); g.matrix.multiplyMatrices(u.G, M); g.matrixWorldNeedsUpdate = true;
}
/** koniec misie: tank vedľa koľaje zmizne spolu s ňou */
export function zrusKrompachy(o) { if (o.tankG) { o.h.scene.remove(o.tankG); o.tankG = null; } }
