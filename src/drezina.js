// Páková drezina: pohyb páky podľa otáčania kolies a postava, ktorá pumpuje. Model je v src/modely/rusne/drezina.js.
import * as THREE from 'three';
import { sprievodca } from './modely/vagony/ludia.js';
import { HM } from './modely/vagony/materialy.js';
import { OBLEK, PLET, VLASY } from './vodic.js';

/** rozmery spoločné pre model a postavu: F podlaha, YC čap páky, LP rameno, KM metrov jazdy na jeden zdvih, UH výkyv páky, ZS kde stojí človek */
export const F = 0.62, YC = F + 0.98, LP = 0.86, KM = 4.5, UH = 0.29, ZS = 1.2, R = 0.25;
/** dráha dreziny, v ktorej sedí hráč, v metroch */
export const JA = { m: 0 };
/** uhol páky po m metroch jazdy; kladný = zadná rukoväť (+z) dolu */
export const uhol = (m) => UH * Math.sin(m / KM * Math.PI * 2);

/** človek pri páke, chodidlami na podlahe v bode (0, F, ZS), pozerá smerom −z; hyb(a) ho ohne podľa uhla páky */
export function pumpar(k = 0) {
  k %= OBLEK.length; const G = sprievodca(HM, { zena: k === 3, plet: PLET[k], vlasy: VLASY[k], topanky: 0x151515, ciapka: 0, uniforma: 0, okuliare: k === 2, prazdne: 1, ...OBLEK[k] }), { ruky, hlava } = G.userData, HB = 0.92, H = new THREE.Group(); H.position.y = HB;
  for (const m of [G.children[0], hlava, ...ruky]) { m.position.y -= HB; H.add(m); } G.add(H); const RAM = 1.41 - HB, DR = 0.55;
  G.userData.pumpuj = (a) => {
    const hy = YC - F - Math.sin(a) * LP, hz = Math.cos(a) * LP - ZS; let o = 0.04, dy = 0, dz = 0; for (; o < 1.2; o += 0.02) { dy = hy - HB - RAM * Math.cos(o); dz = hz + RAM * Math.sin(o); if (Math.hypot(dy, dz) <= DR) break; }
    H.rotation.x = -o; hlava.rotation.x = o * 0.75; for (const r of ruky) r.rotation.x = Math.atan2(-dz, -dy) + o;
  };
  G.userData.pumpuj(0); return G;
}
/** doplní do exteriéru páku v pohybe a postavu; L = exteriér, paka = sieť páky s čapom v nule */
export function ozivDrezinu(L, paka) {
  const kol = L.bogies[0].userData.wheels[0], P = [null, null]; let a = 0; L.postava = (k, i = 0) => { if (P[i]) return P[i]; const g = (P[i] = new THREE.Group()), q = pumpar(k); q.position.set(0, F, ZS); g.rotation.y = i ? Math.PI : 0; g.add(q); g.userData.q = q; g.userData.i = i; L.body.add(g); return g; };
  paka.onBeforeRender = () => { a = uhol(kol.rotation.x * R); paka.rotation.x = a; paka.updateMatrixWorld(true); L.hybPostavy(); };
  /** i = kto pri páke stojí: 0 vpredu, 1 vzadu, 2 obaja, -1 nikto */
  L.riadi = (i) => { [0, 1].forEach((j) => { const v = i === j || i === 2; if (v) L.postava(j === 0 || i === j ? 1 : 2, j).visible = true; else if (P[j]) P[j].visible = false; }); };
  L.hybPostavy = () => { for (const g of P) if (g && g.visible) g.userData.q.userData.pumpuj(g.userData.i ? -a : a); };
}
/** každá snímka: dráha pre páku pri pohľade z dreziny a človek pri nej pri pohľade zvonku */
export function krokDreziny(S, L) { JA.m = (S.wheel || 0) * R; const ja = S.flip < 0 ? 1 : 0; L.riadi(!S.run || S.view > 3 || S.sit < 0 ? -1 : S.view === 0 ? (S.dvaja ? 1 - (S.sit > 0 ? 1 : 0) : -1) : S.dvaja ? 2 : ja); }
