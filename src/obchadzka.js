// Jazda po nesprávnej koľaji a vyhýbanie: ktorým smerom sa po koľaji jazdí a obchádzka vlaku z grafikonu okolo hráča.
/** smer jazdy po koľajach, po ktorých chodí aspoň osem vlakov a všetky jedným smerom: hrana → 1 alebo −1 */
export function smeryKolaji(trate) {
  const N = new Map(), S = new Map(); for (const R of trate.t) for (const j of R || []) N.set(j, (N.get(j) || 0) + 1);
  const C = new Map(); for (const [j, n] of N) { const u = trate.u[j]; if (!u) continue; for (let k = 2; k < u.length; k += 2) { const e = u[k] >> 1, c = C.get(e) || [0, 0]; c[u[k] & 1] += n; C.set(e, c); } }
  for (const [e, [a, b]] of C) if (a + b >= 8 && !(a && b)) S.set(e, a ? 1 : -1); return S;
}
const suma = (K) => K.reduce((a, q) => a + q[2], 0), rovna = (a, b) => a && b && a[0] === b[0] && a[1] === b[1];

/** cesta po koľajach z hrany a na niektorú z cieľových hrán, mimo blokovaných; vráti [hrany medzi nimi, index cieľa] */
export function hladaj(net, a, ciele, blok, max = 16000) {
  const kod = (q) => q[0] * 2 + (q[1] > 0 ? 1 : 0), D = new Map([[kod(a), 0]]), pr = new Map(), hot = new Set(), H = [[0, kod(a)]]; let c = 0;
  while (H.length && c++ < 2500) {
    let b = 0; for (let i = 1; i < H.length; i++) if (H[i][0] < H[b][0]) b = i; const [d, k] = H.splice(b, 1)[0]; if (hot.has(k)) continue; hot.add(k); if (d > max) break;
    if (ciele.has(k) && pr.has(k)) { const L = []; for (let q = pr.get(k); q !== undefined && pr.has(q); q = pr.get(q)) L.push([q >> 1, q & 1 ? 1 : -1, net.edges[q >> 1].len]); return [L.reverse(), ciele.get(k)]; }
    for (const nx of net.links.get(k) || []) { const e = nx >> 1, E = net.edges[e]; if (!E || blok(e, nx & 1 ? -1 : 1)) continue; const key = e * 2 + (nx & 1 ? 0 : 1), v = d + E.len; if (!hot.has(key) && !(D.get(key) <= v)) { D.set(key, v); pr.set(key, k); H.push([v, key]); } }
  } return null;
}
/** nahradí v slede o = { K, x } úsek medzi hranami a, b obchádzkou; false = obchádzka už neplatí */
export function pouzi(o, r, za) {
  const K = o.K, ia = K.findIndex((q) => rovna(q, r.a)), ib = K.findIndex((q, i) => i > ia && rovna(q, r.b)); let pre = [], base = 0, off; if (ia >= 0) { pre = K.slice(0, ia + 1); base = suma(pre); off = o.x - base; } else { const m = r.povodne.findIndex((q) => rovna(q, K[0])); if (m < 0) return false; off = o.x + suma(r.povodne.slice(0, m)); }
  if (off - r.Lo > za) return false; o.K = pre.concat(r.nove, ib >= 0 ? K.slice(ib) : [r.b]); if (off > 0) o.x = base + (off < r.Lo ? off * r.La / r.Lo : r.La + off - r.Lo); return true;
}
/** nájde obchádzku pre sled K; hlava = index hrany pod čelom, chvost = index hrany pod koncom; zle(e, smer) = tu ide hráč oproti, blok = obsadené, vidno = vlak je už na trati, obsad(e) = na hrane stojí hráč */
export function navrhni(net, K, hlava, zvysok, chvost, zle, blok, vidno, obsad) {
  let h = -1, l = -1, d = -(K[hlava] ? K[hlava][2] - zvysok : 0); for (let j = hlava; j < K.length && d < 12000; j++) { if (zle(K[j][0], K[j][1])) { if (h < 0) h = j; l = j; } d += K[j][2]; } if (h < 0 || l + 1 >= K.length) return null;
  const C = new Map(); for (let j = l + 1; j < K.length; j++) C.set(K[j][0] * 2 + (K[j][1] > 0 ? 1 : 0), j); const zac = vidno ? [zvysok > 40 ? hlava : hlava + 1] : Array.from({ length: chvost + 1 }, (_, i) => chvost - i);
  for (const i of zac) { if (!K[i] || i >= l || obsad(K[i][0])) continue; const r = hladaj(net, K[i], C, blok); if (!r || !r[0].length) continue; const povodne = K.slice(i + 1, r[1]); return { a: K[i], b: K[r[1]], nove: r[0], povodne, La: suma(r[0]), Lo: Math.max(1, suma(povodne)) }; } return null;
}
