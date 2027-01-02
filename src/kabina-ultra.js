// Nové kabíny na stupni PC a PC Ultra: zapína a vypína podrobný model kabíny (napr. src/modely/rusne/rad350-ultra.js) podľa
// src/modely-uroven.js a v PC Ultra pridáva tiene od slnka a od svetla z okien. Odlesky okien a povrchy (src/povrchy.js) sú aj na PC.
// Tieň slnka sa prekreslí, len keď sa slnko voči kabíne pohne (v oblúku), tieň od okien raz pre stanovište; v hlavnom kreslení nič nepribudne.
// Použitie v modeli rušňa: return kabinaNova({ scene, hemi, sun, ... }, kabina350Ultra) na konci interier().
import * as THREE from 'three';
import { povrch } from './povrchy.js';
import { noveModely, narocneModely, priZmeneModelov } from './modely-uroven.js';

let ENV = null, R = null; const KAB = new Set();
/** okolie na odlesky: tmavá kabína so svetlými oknami vpredu, vzadu a po bokoch */
function okolie() {
  if (ENV) return ENV; const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, '#3b3d3c'); g.addColorStop(0.55, '#2a2b2a'); g.addColorStop(1, '#141312'); x.fillStyle = g; x.fillRect(0, 0, 256, 128);
  const okno = (u, s, e0, e1, f) => { const y0 = (0.5 - e1 / 180) * 128, y1 = (0.5 - e0 / 180) * 128, q = x.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, f[0]); q.addColorStop(1, f[1]); x.fillStyle = q; x.fillRect((u - s) * 256, y0, 2 * s * 256, y1 - y0); };
  okno(0.25, 0.13, -8, 34, ['#ffffff', '#cfd6cf']); okno(0.75, 0.13, -8, 34, ['#ffffff', '#cfd6cf']); okno(0.5, 0.045, 2, 26, ['#e8eef2', '#aab3ad']); okno(0.0, 0.045, 2, 26, ['#e8eef2', '#aab3ad']); okno(1.0, 0.045, 2, 26, ['#e8eef2', '#aab3ad']);
  const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace; const p = new THREE.PMREMGenerator(R); ENV = p.fromEquirectangular(t).texture; p.dispose(); t.dispose(); return ENV;
}
/** svetlo novej kabíny; tiene = PC Ultra. Vráti funkciu, ktorá všetko vráti späť. */
function svetlo(cab, tiene) {
  const sc = cab.scene, spat = [], stare = { env: sc.environment, ei: sc.environmentIntensity, f: sc.onBeforeRender }, sun = cab.sun;
  sc.traverse((o) => { if (!o.isMesh) return; const ms = [].concat(o.material); if (!ms.every((m) => m.isMeshStandardMaterial && !m.transparent)) return; if (tiene) { const a = o.castShadow, b = o.receiveShadow; spat.push(() => { o.castShadow = a; o.receiveShadow = b; }); o.receiveShadow = true; if (o.userData.bezTiena === undefined) o.castShadow = true; } for (const m of ms) if (!m.map && !m.userData.kabU) { povrch(m, false); spat.push(() => m.userData.bezPovrchu && m.userData.bezPovrchu()); } });
  if (R) sc.environment = okolie();
  const okno = new THREE.DirectionalLight(0xffffff, 0), ciel = new THREE.Object3D(), posl = new THREE.Vector3(), smer = new THREE.Vector3(), sunT = sun.target; let stan = 0;
  if (tiene) { sc.add(okno, ciel, okno.target); const tien = (l, n, b) => { l.castShadow = true; l.shadow.mapSize.set(n, n); const c = l.shadow.camera; c.left = c.bottom = -2.3; c.right = c.top = 2.3; c.near = 0.5; c.far = 13; c.updateProjectionMatrix(); l.shadow.bias = -0.0004; l.shadow.normalBias = b; l.shadow.autoUpdate = false; l.shadow.needsUpdate = true; }; tien(sun, 2048, 0.006); tien(okno, 512, 0.02); sun.target = ciel; }
  sc.onBeforeRender = (r, s, cam) => {
    const h = cab.hemi.intensity, den = Math.min(1, h / 1.1); sc.environmentIntensity = 0.06 + den * 0.5; if (cab.ultra) cab.ultra.matO.emissiveIntensity = 0.12 + 1.3 * (1 - den);
    if (!tiene) { cab.hemi.intensity = h * 0.88; return; }
    const e = cam.position.z < 0 ? -1 : 1; if (e !== stan) { stan = e; ciel.position.set(0, 2.9, e * 6.5); ciel.updateMatrixWorld(); okno.target.position.copy(ciel.position); okno.target.updateMatrixWorld(); okno.position.set(0, 6.1, e * 13); okno.shadow.needsUpdate = true; posl.set(0, 0, 0); }
    smer.copy(sun.position).normalize(); if (smer.distanceToSquared(posl) > 1e-4) { posl.copy(smer); sun.shadow.needsUpdate = true; }
    sun.position.copy(smer).multiplyScalar(6.5).add(ciel.position); sun.intensity *= 2.6; okno.color.copy(cab.hemi.color); okno.intensity = h * 0.8; cab.hemi.intensity = h * 0.4;
  };
  return () => { for (const f of spat) f(); sc.environment = stare.env; sc.environmentIntensity = stare.ei; sc.onBeforeRender = stare.f; if (tiene) { sun.castShadow = false; sun.target = sunT; sc.remove(okno, ciel, okno.target); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } } okno.dispose(); };
}
function nastav(z) {
  const cab = z.cab.deref(); if (!cab) { KAB.delete(z); return; } const nove = noveModely(), t = narocneModely();
  if (z.sv && (!nove || z.t !== t)) { z.sv(); z.sv = null; } if (z.mod && !nove) { z.mod(); z.mod = null; }
  if (nove && !z.mod) z.mod = z.stavaj(cab); if (nove && !z.sv) { z.sv = svetlo(cab, t); z.t = t; }
}
/** zaregistruje kabínu; stavaj(cab) pridá podrobný model a vráti funkciu, ktorá ho odstráni. Vráti cab. */
export function kabinaNova(cab, stavaj) { const z = { cab: new WeakRef(cab), stavaj, mod: null, sv: null, t: false }; KAB.add(z); nastav(z); return cab; }
/** hra oznámi kresliča (na odlesky) */
export function kabinaKreslic(r) { R = r; }
priZmeneModelov(() => { for (const z of [...KAB]) nastav(z); });
