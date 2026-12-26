// Vlaky z viacerých pevne spojených dielov: rušeň 131 a jednotka 840 majú dve polovice (diely: 2), jednotky 671 a 861 tri vozne (diely: 3, L.mod je stredný vozeň), 660 štyri (diely: 4, L.mods sú stredné vozne za sebou). spec.len je dĺžka jedného dielu.
// Jednotka s krajnými vozňami inej dĺžky (561): spec.len je dvojnásobok vzdialenosti od stredu podvozkov krajného vozňa po čelo, spec.posun vzdialenosť stredov krajných vozňov a spec.stredy polohy stredných vozňov za prvým.
// L.body je vždy polovica, z ktorej sa vedie (stred S.front/S.rear), L.par je druhá; jej diely sú aj v L.bogies, aby ich hra pridávala, skrývala a farbila spolu s podvozkami.

/** o koľko metrov je koncový diel s druhým stanovišťom za prvým */
export const posunDielu = (spec) => (spec.posun ? spec.posun : spec.diely > 1 ? spec.len * (spec.diely - 1) : 0);
/** celková dĺžka rušňa */
export const celkom = (spec) => spec.len + posunDielu(spec);

/** stredné diely jednotky od prvého stanovišťa; stredZ = o koľko metrov je i-ty z nich za prvým dielom */
export const stredne = (L) => L.mods || (L.mod ? [L.mod] : []);
export const stredZ = (L, spec, i) => (spec.stredy ? spec.stredy[i] : posunDielu(spec) * (i + 1) / (stredne(L).length + 1));
/** diel, v ktorom hráč stojí: sek 0 = prvé stanovište, 1 = druhé, 2 a viac = stredné vozne */
export const dielSek = (L, sek) => (sek > 1 ? stredne(L)[sek - 2] : sek ? L.par : L);

/** postaví polovicu P na dva podvozky; a, b = poloha podvozkov v smere osi vlaku, w = otočenie kolies */
export function polozDiel(net, P, a, b, bogie, w) {
  const p = {}, q = {}; net.at(a.e, a.s, p); net.at(b.e, b.s, q); p.y = net.y(a.e, a.s); q.y = net.y(b.e, b.s); const sklon = Math.atan2(p.y - q.y, 2 * bogie);
  P.body.position.set((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2); P.body.rotation.set(sklon, Math.atan2(-(p.x - q.x), -(p.z - q.z)), 0, 'YXZ');
  [[p, a], [q, b]].forEach(([c, l], i) => { const B = P.bogies[i]; B.position.set(c.x, c.y, c.z); B.rotation.set(sklon, Math.atan2(-c.tx * l.d, -c.tz * l.d), 0, 'YXZ'); B.userData.wheels.forEach((k) => { k.rotation.x = -w; }); });
}
/** stredný diel jednotky (hnací modul 840, vložený vozeň 671): stojí na vlastných nápravách alebo podvozkoch vo vzdialenosti m.e od stredu; at(D) = poloha D metrov za prvým podvozkom */
export function polozModul(net, L, spec, at, w) { stredne(L).forEach((m, i) => { const D = spec.bogie + stredZ(L, spec, i); polozDiel(net, m, at(D - m.e), at(D + m.e), m.e, w); }); }
/** stojaci rušeň v depe a v prehliadke modelov; z0 = posun celého rušňa */
export function rozloz(L, spec, z0 = 0) {
  L.body.position.set(0, 0, z0); L.bogies.slice(0, 2).forEach((b, k) => b.position.set(0, 0, z0 + (k ? 1 : -1) * spec.bogie));
  if (L.par) { const z = z0 + posunDielu(spec); L.strana(1); L.par.body.position.set(0, 0, z); L.par.bogies.forEach((b, k) => b.position.set(0, 0, z + (k ? 1 : -1) * spec.bogie)); }
  stredne(L).forEach((m, i) => { const z = z0 + stredZ(L, spec, i); m.body.position.set(0, 0, z); m.bogies.forEach((b, k) => b.position.set(0, 0, z + (k ? 1 : -1) * m.e)); });
}
/** jednotka z troch a viacerých vozňov v depe stojí rozpojená na troch koľajach vedľa seba; stredné vozne majú spoločnú koľaj a vidno len jeden */
export function rozpoj(L, dx) { const z = L.body.position.z; for (const [d, x] of [[L.par, -dx], ...stredne(L).map((m) => [m, dx])]) { const p = d.body.position.z - z; for (const o of [d.body, ...d.bogies]) { o.position.x = x; o.position.z -= p; } } }
/** prechod mechom do susedného dielu; vráti novú súradnicu z, alebo null. sek: 0 = prvé stanovište, 1 = druhé, 2 a viac = stredné vozne; dvojity.rad = poradie vozňov za sebou */
export function prejdi(cab, z) {
  if (!cab.dvojity) return null; const { dl, hr } = cab.dvojity; if (cab.dvojity.zs) { /* vozne rôznej dĺžky: zs = polohy stredov, kr = od stredu krajného vozňa po mech */ const { rad: N, zs, kr } = cab.dvojity, i = N.indexOf(cab.sek), n = z > (i ? hr : kr) ? i + 1 : z < -(i < N.length - 1 ? hr : kr) ? i - 1 : -1; if (n < 0 || n >= N.length) return null; cab.nastavSek(N[n]); return z + zs[i] - zs[n]; }
  if (cab.dvojity.rad) { const N = cab.dvojity.rad, i = N.indexOf(cab.sek), n = z > hr ? i + 1 : z < -hr ? i - 1 : -1; if (n < 0 || n >= N.length) return null; cab.nastavSek(N[n]); return z + (n > i ? -dl : dl); }
  cab.sused(cab.sek ? z < 1 : z > -1);
  if (!cab.sek && z > hr) { cab.nastavSek(1); return z - dl; } if (cab.sek && z < -hr) { cab.nastavSek(0); return z + dl; } return null;
}
