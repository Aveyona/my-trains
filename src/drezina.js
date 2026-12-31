// Páková drezina: pohyb páky podľa otáčania kolies a postava, ktorá pumpuje. Model je v src/modely/rusne/drezina.js.
import * as THREE from 'three';
import { sprievodca } from './modely/vagony/ludia.js';
import { HM } from './modely/vagony/materialy.js';
import { OBLEK, PLET, VLASY } from './vodic.js';

/** rozmery spoločné pre model a postavu: F podlaha, YC čap páky, LP rameno, UH výkyv páky, ZS kde stojí človek, W a DL polovica šírky a dĺžky plošiny */
export const F = 0.62, YC = F + 0.98, LP = 0.86, UH = 0.33, ZS = 1.2, R = 0.25, W = 0.8, DL = 1.5;
/** páka dreziny, v ktorej sedí hráč: f = fáza v otáčkach kľuky */
export const JA = { f: 0.75 };
/** koľkokrát za sekundu sa páka zdvihne pri rýchlosti v (m/s): prevod sa s rýchlosťou predlžuje, aby sa pri 100 km/h ešte dalo stíhať */
export const zdvihy = (v) => (v < 0.12 ? 0 : 0.5 + 0.75 * (1 - Math.exp(-v / 7)));
/** uhol páky vo fáze f; kladný = zadná rukoväť (+z) dolu */
export const uhol = (f) => UH * Math.sin(f * Math.PI * 2);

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
/** doplní do exteriéru páku v pohybe a postavy; L = exteriér, paka = sieť páky s čapom v nule. Cudzej drezine sa rýchlosť páky dopočíta z otáčania kolies */
export function ozivDrezinu(L, paka) {
  const kol = L.bogies[0].userData.wheels[0], P = [null, null]; let a = 0, f = 0.75, w0 = 0, t0 = 0; L.postava = (k, i = 0) => { if (P[i]) return P[i]; const g = (P[i] = new THREE.Group()), q = pumpar(k); q.position.set(0, F, ZS); g.rotation.y = i ? Math.PI : 0; g.add(q); g.userData.q = q; g.userData.i = i; L.body.add(g); return g; };
  paka.onBeforeRender = () => {
    if (L.moja) f = JA.f; else { const t = performance.now() / 1000, w = kol.rotation.x, dt = t - t0; if (dt > 0.004) { const v = dt < 0.5 ? Math.abs(w - w0) * R / dt : 0; L.vp = (L.vp || 0) + ((v < 60 ? v : 0) - (L.vp || 0)) * Math.min(1, dt * 4); f = (f + zdvihy(L.vp) * Math.min(dt, 0.1)) % 1; w0 = w; t0 = t; } }
    a = uhol(f); paka.rotation.x = a; paka.updateMatrixWorld(true); L.hybPostavy();
  };
  /** i = kto pri páke stojí: 0 vpredu, 1 vzadu, 2 obaja, -1 nikto */
  L.riadi = (i) => { [0, 1].forEach((j) => { const v = i === j || i === 2; if (v) L.postava(j === 0 || i === j ? 1 : 2, j).visible = true; else if (P[j]) P[j].visible = false; }); };
  L.hybPostavy = () => { for (const g of P) if (g && g.visible) g.userData.q.userData.pumpuj(g.userData.i ? -a : a); };
}
/** každá snímka: človek pri páke; S.bezDr = parťák práve pri páke nestojí (chodí po plošine alebo z nej vypadol) */
export function krokDreziny(S, L) { L.moja = 1; const ja = S.flip < 0 ? 1 : 0, on = S.dvaja && !S.bezDr, moje = S.sleduj ? 1 - ja : ja; if (!S.run || S.view > 3 || S.sit < 0) return L.riadi(S.run && on && S.sit < 0 || S.run && on && S.view === 4 ? 1 - moje : -1); L.riadi(S.view === 0 ? (on ? 1 - (S.sit > 0 ? 1 : 0) : -1) : on ? 2 : S.dvaja ? moje : ja); }
