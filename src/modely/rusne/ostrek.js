// Ktoré vozidlá majú ostrekovač čelného skla a kde majú jeho tlačidlo na pulte. Zdroje a odhady sú v odovzdanie/depo-a-rusne.md.
import * as THREE from 'three';

/** z = doložené zdrojom, p = rovnaký pult ako doložené vozidlo, o = odhad (vozidlo alebo prestavba z posledných rokov). Čo tu nie je, ostrekovač nemá. */
export const OSTREK = { 163: 'z', 363: 'z', 162: 'p', 263: 'p', 362: 'p', 361: 'p', 7426: 'p', 381: 'o', 383: 'o', 193: 'o', 1932: 'o', 1933: 'o', 1934: 'o', 1935: 'o', 425: 'o', 495: 'o', 561: 'o', 660: 'o', 661: 'o', 671: 'o', 757: 'o', 813: 'o', 8131: 'o', 840: 'o', 861: 'o', 8611: 'o' };
export const maOstrek = (typ) => typ in OSTREK;

/** voľné miesto na pulte: posun od prepínača stieračov doprava a k rušňovodičovi v metroch */
const KDE = { 381: [-0.036, 0.12], 383: [-0.062, 0], 425: [0.03, 0.07], 561: [0.112, 0.002], 671: [0.04, 0.05], 7426: [0, 0.08], 813: [-0.015, 0.085], 8131: [0.235, 0.185], 840: [0.18, 0.155], 861: [0.22, 0.09] };
Object.assign(KDE, { 495: KDE[425], 660: KDE[425], 661: KDE[425], 8611: KDE[861] }); for (const k of [193, 1932, 1933, 1934, 1935]) KDE[k] = KDE[383];

let mat, napis;
function tlacidlo() {
  if (!mat) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#e8eae6'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#10151a'; g.font = '700 42px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('OSTREK', 128, 35, 236);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; napis = new THREE.MeshStandardMaterial({ map: t, roughness: 0.7 }); mat = [new THREE.MeshStandardMaterial({ color: 0xb4babc, roughness: 0.4, metalness: 0.5 }), new THREE.MeshStandardMaterial({ color: 0x1f6fd0, roughness: 0.45 })];
  }
  const G = new THREE.Group(), k = new THREE.Mesh(new THREE.CylinderGeometry(0.0145, 0.016, 0.006, 20), mat[0]), h = new THREE.Mesh(new THREE.CylinderGeometry(0.0105, 0.0112, 0.013, 20), mat[1]), n = new THREE.Mesh(new THREE.PlaneGeometry(0.036, 0.009), napis);
  k.position.y = 0.003; h.position.y = 0.0085; n.rotation.x = -Math.PI / 2; n.position.set(0, 0.0022, 0.0225); G.add(k, h, n); return G;
}
/** upraví kabínu podľa skutočnosti: pridá tlačidlo tam, kde ostrekovač je a na pulte chýba, a odstráni ho tam, kde nie je */
export function kabinaOstrek(typ, cab) {
  const P = cab.prvky, G = cab.gomb; cab.ostrek = maOstrek(typ); if (!P || !G) return cab; const mam = P.findIndex((q) => q.id === 'ostrek');
  if (!cab.ostrek) { if (mam >= 0) { P.splice(mam, 1); for (const m of G.ostrek || []) m.visible = false; delete G.ostrek; } return cab; }
  const d = KDE[typ], s = P.find((q) => q.id === 'stierace'); if (mam >= 0 || !d || !s) return cab;
  const v = P.find((q) => q.id === 'svetla') || s, dx = v.p[0] - s.p[0], dz = v.p[2] - s.p[2], uhol = Math.abs(dx) > 0.01 ? Math.atan(-dz / dx) : 0, L = G.stierace || [], os = new THREE.Vector3(), hore = new THREE.Vector3(0, 1, 0), Q = new THREE.Quaternion(); // popis ide rovnobežne s radom prepínačov
  G.ostrek = L.map((m, i) => { // druhé stanovište je otočené o 180°; pult môže byť natočená skupina, preto sa počíta v súradniciach kabíny
    const T = tlacidlo(), k = i ? -1 : 1, r = m.parent, R = new THREE.Quaternion(); r.updateWorldMatrix(true, false); r.getWorldQuaternion(R); os.set(0, 1, 0).applyQuaternion(m.quaternion).applyQuaternion(R); Q.setFromUnitVectors(hore, os);
    T.position.set(d[0] * k, 0, d[1] * k).applyQuaternion(Q).add(r.localToWorld(m.position.clone())); r.worldToLocal(T.position); T.quaternion.setFromAxisAngle(hore, uhol + (i ? Math.PI : 0)).premultiply(Q).premultiply(R.invert()); T.name = 'ostrek'; r.add(T); return T.children[1];
  });
  P.push({ id: 'ostrek', p: [s.p[0] + d[0], s.p[1] - 0.012, s.p[2] + d[1]], r: 0.024 }); return cab;
}
