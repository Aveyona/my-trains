// Lietanie vysoko nad zemou: blízka podrobná krajina (štvorce terénu, stromy, tráva, stanice a trať) sa kreslí len do 300 m nad zemou, vyššie iba vzdialená krajina.
// Inak bol pod lietadlom stále kruh podrobnej krajiny, ktorý vyzeral inak než okolie. Krajina ostáva načítaná a stavia sa ďalej: výška zeme, nárazy a pristátie fungujú rovnako
// a pri klesaní je hneď čo ukázať. Veci sa neskrývajú prepínaním visible (to si riadia balíky a ďalšie časti hry), ale len počas kreslenia scény.
export const VYSKA = 300, REZERVA = 30;
const S = { on: false, k: false };
/** „scéna“ pre triedy blízkej krajiny: čo do nej pridajú, ostane v skutočnej scéne, len sa z výšky nekreslí */
export function blizkaScena(scene) {
  const p = Object.create(scene); p.skutocna = scene; // vzdialená krajina (src/land.js) ide do skutočnej scény, tá sa kreslí vždy
  p.add = (...O) => { for (const o of O) if (!o.zVysky) { o.zVysky = 1; let v = o.visible; Object.defineProperty(o, 'visible', { get: () => v && !S.k, set: (q) => { v = q; }, configurable: true, enumerable: true }); } scene.add(...O); return p; };
  p.remove = (...O) => { scene.remove(...O); return p; };
  return p;
}
/** kreslenie scény: z výšky bez blízkej krajiny (aj v tieňoch a odrazoch) */
export function kresliZVysky(renderer, scene) { const r = renderer.render.bind(renderer); renderer.render = (s, c) => { S.k = S.on && s === scene; try { r(s, c); } finally { S.k = false; } }; }
/** ag = výška letiaceho hráča nad zemou v metroch, null = nelieta. Vráti, či sa kreslí len vzdialená krajina. */
export function zVysky(ag) { S.on = ag !== null && ag > (S.on ? VYSKA : VYSKA + REZERVA); return S.on; }
