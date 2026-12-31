// Zvláštne ciele posunu v misiách z nákladnej stanice Košice (assets/posun-dvaja.json): vozeň na presné miesto koľaje a spúšťanie vozňov cez zvážny pahorok.
// Bez grafiky, používa ich hra (src/posun-dvaja.js), simulácia v Map editore (src/priebeh-posun.js) aj nástroj tools/posun-kosice.mjs. Tvar cieľa je ako v src/posun.js (najdi).
/** pred pahorkom sa ide krokom: KROK = odporúčaná rýchlosť v km/h, NAJVIAC = nad ňou sa posun končí chybou, KOTUL = najvyššia rýchlosť voľného vozňa v m/s, ROZ = zrýchlenie na svahu */
export const KROK = 5, NAJVIAC = 9, KOTUL = 4.2, ROZ = 0.16, BRZDI = 0.3;
/** pritlačiť vozne tak, aby ich predný koniec stál k.hl metrov za vstupom na slepú koľaj k.e */
export function naMiesto(net, k, vl) {
  const E = net.edges[k.e], tla = (sg) => sg === -vl.flip, ok = (nx, sg) => (tla(sg) && E.len >= k.hl ? k.hl : -1);
  return { hrany: new Set([k.e]), vstup: ok, tu: (sg) => { const c = vl.celo[sg]; if (c.l.e !== k.e || !tla(sg)) return -1; const von = c.l.d * sg > 0; return Math.max(0, k.hl - (von ? c.l.s : E.len - c.l.s) - c.over); } };
}
/** cieľ „pretlačiť cez pahorok posledné vozne s dĺžkou m“: P = { e: hrana pahorka, s: vrchol v metroch, k: koniec, ktorým sa z neho zostupuje }; vozne idú pred rušňom */
export function kPahorku(net, P, m, vl) {
  const E = net.edges[P.e], do_ = P.k ? P.s : E.len - P.s, vst = P.e * 2 + (P.k ? 0 : 1);
  return { hrany: new Set([P.e]), vstup: (nx, sg) => (nx === vst && sg === -vl.flip ? do_ + m : -1), tu: (sg) => { const c = vl.celo[sg]; if (sg !== -vl.flip) return -1; const x = zaVrcholom(net, P, vl.celo[sg]); return x === null ? -1 : Math.max(0, m - x); } };
}
/** koľko metrov za vrcholom pahorka je predný koniec vozňov c = { l, over }; pred vrcholom záporné, null = nie je na pahorku ani za ním do 700 m */
export function zaVrcholom(net, P, c) {
  const E = net.edges[P.e]; if (c.l.e === P.e) return (P.k ? c.l.s - P.s : P.s - c.l.s) + c.over;
  const v = new Map([[P.e * 2 + P.k, P.k ? E.len - P.s : P.s]]), H = [P.e * 2 + P.k]; while (H.length) { const key = H.shift(), d = v.get(key); for (const nx of net.links.get(key) || []) { const e = nx >> 1, F = net.edges[e]; if (!F) continue; if (e === c.l.e) return d + (nx & 1 ? F.len - c.l.s : c.l.s) + c.over; if (d + F.len < 700 && !v.has(nx ^ 1)) { v.set(nx ^ 1, d + F.len); H.push(nx ^ 1); } } } return null;
}
/** výhybky a hrany z pahorka na koľaj T: { sw: [[kľúč, poradie]], hrany: [[hrana, smer]] } alebo null */
export function dolu(net, P, T) {
  const pr = new Map(), z = P.e * 2 + P.k, H = [[0, z]], hot = new Set(); while (H.length) { let b = 0; for (let i = 1; i < H.length; i++) if (H[i][0] < H[b][0]) b = i; const [d, key] = H.splice(b, 1)[0]; if (hot.has(key)) continue; hot.add(key);
    if (key >> 1 === T) { const sw = [], hrany = []; for (let q = key; q !== z; q = pr.get(q)[0]) { const [od, i] = pr.get(q); sw.unshift([od, i]); hrany.unshift([q >> 1, q & 1 ? 1 : -1]); } return { sw, hrany }; }
    if (d > 2000) continue; (net.links.get(key) || []).forEach((nx, i) => { const E = net.edges[nx >> 1], q = nx ^ 1; if (E && !hot.has(q) && !pr.has(q)) { pr.set(q, [key, i]); H.push([d + E.len, q]); } }); } return null;
}
/** kde na koľaji T zastane predný koniec vozňov, metre od vstupu; m = dĺžka vozňov, stoji = dĺžky, ktoré tam už stoja */
export const kdeZastane = (net, T, stoji) => { const L = net.edges[T].len; return Math.max(40, Math.min(L - 40, L * 0.62) - stoji); };
