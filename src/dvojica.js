// Dvojdielny rušeň (rad 131): dve pevne spojené polovice, každá s jedným stanovišťom.
// L.body je vždy polovica, z ktorej sa vedie (stred S.front/S.rear), L.par je druhá; jej diely sú aj v L.bogies, aby ich hra pridávala, skrývala a farbila spolu s podvozkami.

/** o koľko metrov je druhá polovica za prvou */
export const posunDielu = (spec) => (spec.diely === 2 ? spec.len : 0);
/** celková dĺžka rušňa */
export const celkom = (spec) => spec.len + posunDielu(spec);

/** postaví polovicu P na dva podvozky; a, b = poloha podvozkov v smere osi vlaku, w = otočenie kolies */
export function polozDiel(net, P, a, b, bogie, w) {
  const p = {}, q = {}; net.at(a.e, a.s, p); net.at(b.e, b.s, q); p.y = net.y(a.e, a.s); q.y = net.y(b.e, b.s); const sklon = Math.atan2(p.y - q.y, 2 * bogie);
  P.body.position.set((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2); P.body.rotation.set(sklon, Math.atan2(-(p.x - q.x), -(p.z - q.z)), 0, 'YXZ');
  [[p, a], [q, b]].forEach(([c, l], i) => { const B = P.bogies[i]; B.position.set(c.x, c.y, c.z); B.rotation.set(sklon, Math.atan2(-c.tx * l.d, -c.tz * l.d), 0, 'YXZ'); B.userData.wheels.forEach((k) => { k.rotation.x = -w; }); });
}
/** krátky hnací modul uprostred jednotky (840): stojí na vlastných dvoch nápravách; at(D) = poloha D metrov za prvým podvozkom */
export function polozModul(net, L, spec, at, w) { const D = spec.bogie + spec.len / 2, m = L.mod; polozDiel(net, m, at(D - m.e), at(D + m.e), m.e, w); }
/** stojaci rušeň v depe a v prehliadke modelov; z0 = posun celého rušňa */
export function rozloz(L, spec, z0 = 0) {
  L.body.position.set(0, 0, z0); L.bogies.slice(0, 2).forEach((b, k) => b.position.set(0, 0, z0 + (k ? 1 : -1) * spec.bogie));
  if (L.par) { const z = z0 + spec.len; L.strana(1); L.par.body.position.set(0, 0, z); L.par.bogies.forEach((b, k) => b.position.set(0, 0, z + (k ? 1 : -1) * spec.bogie)); }
  if (L.mod) { const z = z0 + spec.len / 2; L.mod.body.position.set(0, 0, z); L.mod.bogies.forEach((b, k) => b.position.set(0, 0, z + (k ? 1 : -1) * L.mod.e)); }
}
/** prechod mechom do druhej polovice; vráti novú súradnicu z, alebo null */
export function prejdi(cab, z) {
  if (!cab.dvojity) return null; const { dl, hr } = cab.dvojity; cab.sused(cab.sek ? z < 1 : z > -1);
  if (!cab.sek && z > hr) { cab.nastavSek(1); return z - dl; } if (cab.sek && z < -hr) { cab.nastavSek(0); return z + dl; } return null;
}
