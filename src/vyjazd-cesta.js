// Výjazd z depa, výpočty nad koľajovou sieťou: miesto rušňa v hale, voľná koľaj pre vozne v najbližšej stanici a cesta k nim aj s úvraťami. Kreslenie a návod sú vo vyjazd.js, skúška všetkých diep tools/skusky/vyjazd-depa.mjs.
import { TOC } from './net.js';

/** o koľko metrov za výhybku musí rušeň zájsť, aby sa dala prestaviť za ním */
export const ZA = 12;
/** haly, z ktorých sa v mape nedá vyjsť bez otáčania točne; skúška stráži, že iné takéto nie sú */
export const BEZ_VYJAZDU = new Set(['204147840,485546680', '186149650,487741370', '186147910,487741710']);
const UVRAT = 350, OKRAJ_V = 32, KRAJ_MIN = 12;

/** halda podľa ceny */
class Halda {
  constructor() { this.H = []; }
  get n() { return this.H.length; }
  daj(c, k) { const H = this.H; let i = H.push([c, k]) - 1; while (i) { const p = (i - 1) >> 1; if (H[p][0] <= H[i][0]) break; [H[p], H[i]] = [H[i], H[p]]; i = p; } }
  vezmi() { const H = this.H, o = H[0], z = H.pop(); if (H.length) { H[0] = z; let i = 0; for (;;) { let m = i; for (const j of [2 * i + 1, 2 * i + 2]) if (j < H.length && H[j][0] < H[m][0]) m = j; if (m === i) break; [H[m], H[i]] = [H[i], H[m]]; i = m; } } return o; }
}

/**
 * Najlacnejšia cesta rušňa, ktorý smie meniť smer. Z = začiatky [{ e, s, d: kam ide (+1/-1 po hrane), sg: 1 = predkom, -1 = zadkom }], L = dĺžka rušňa,
 * ciel(e, smer, od) → null alebo { d: metrov od miesta od, … }, zakaz(e) = tadiaľ sa nejde, cena(e) = násobok dĺžky.
 * Vráti { cena, c: čo vrátil ciel, U: [{ sg, m: metre, sw: [[výhybka, poradie], …], E: [[hrana, smer], …] }, …] } alebo null.
 */
export function hladaj(net, Z, L, ciel, { zakaz = () => false, cena = () => 1, max = 15000 } = {}) {
  const D = new Map(), pr = new Map(), hot = new Set(), H = new Halda(); let G = null;
  const daj = (k, c, p) => { if (hot.has(k) || D.get(k) <= c || c > max) return; D.set(k, c); pr.set(k, p); H.daj(c, k); };
  const skus = (k, e, dir, od, c, p) => { const q = ciel(e, dir, od); if (!q) return false; const v = c + q.d; if (!G || v < G.v) G = { v, q, k, e, dir, p, m: q.d }; return true; };
  // začiatky majú vlastné kľúče: hrana pod rušňom sa neprechádza celá
  Z.forEach((z, i) => { const E = net.edges[z.e]; if (!E) return; const k = 'z' + i; if (!skus(k, z.e, z.d, z.s, 0, null)) daj(k, z.d > 0 ? E.len - z.s : z.s, null); });
  while (H.n) {
    const [c, k] = H.vezmi(); if (hot.has(k)) continue; if (G && G.v <= c) break; hot.add(k); const z = typeof k === 'string' ? Z[+k.slice(1)] : null, key = z ? z.e * 2 + (z.d > 0 ? 1 : 0) : k;
    const O = net.links.get(key) || []; for (let i = 0; i < O.length; i++) {
      const nx = O[i], e = nx >> 1, E = net.edges[e]; if (!E || zakaz(e)) continue; const dir = nx & 1 ? -1 : 1, p = [k, key, i], K = e * 2 + (dir > 0 ? 1 : 0); if (skus(K, e, dir, dir > 0 ? 0 : E.len, c, p)) continue;
      daj(K, c + E.len * cena(e) + (O.length > 1 ? 3 : 0), p);
      // úvrať: celý rušeň musí stáť na tejto koľaji za výhybkou
      if (E.len >= L + ZA + 3) daj(e * 2 + (dir > 0 ? 0 : 1), c + 2 * (L + ZA) * cena(e) + UVRAT, [k, key, i, 1]);
    }
  }
  if (!G) return null;
  const R = []; for (let p = G.p, k = G.k; ; ) { R.push([k, p]); if (!p) break; k = p[0]; p = pr.get(k); } R.reverse(); const z = Z[+String(R[0][0]).slice(1)], E0 = net.edges[z.e], U = [{ sg: z.sg, m: R.length > 1 ? (z.d > 0 ? E0.len - z.s : z.s) : 0, sw: [], E: [[z.e, z.d]] }];
  for (let i = 1; i < R.length; i++) {
    const [, p] = R[i], u = U[U.length - 1], nx = net.links.get(p[1])[p[2]], e = nx >> 1, dir = nx & 1 ? -1 : 1, posl = i === R.length - 1; if (net.links.get(p[1]).length > 1) u.sw.push([p[1], p[2]]); u.E.push([e, dir]);
    if (p[3]) { u.m += L + ZA; U.push({ sg: -u.sg, m: posl ? 0 : ZA, sw: [], E: [[e, -dir]] }); } else if (!posl) u.m += net.edges[e].len;
  }
  { const u = U[U.length - 1], P = G.q.R || []; u.m += G.q.kraj ?? G.m; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], K = a * 2 + (b > 0 ? 1 : 0), l = net.links.get(K); if (l.length > 1) u.sw.push([K, l.findIndex((x) => x >> 1 === P[i][0])]); } }
  return { cena: G.v, c: G.q, U };
}

/** dá sa z konca hrany key dostať bez úvrate na hlavnú trať? */
export function vonNaTrat(net, key, zakaz) {
  const F = [...(net.links.get(key) || [])], V = new Set(); while (F.length && V.size < 500) { const nx = F.shift(), e = nx >> 1, E = net.edges[e]; if (V.has(nx) || !E || zakaz(e)) continue; V.add(nx); if (E.main) return true; F.push(...(net.links.get(e * 2 + (nx & 1 ? 0 : 1)) || [])); } return false;
}

/**
 * Hľadá voľnú koľaj pre D metrov vozňov; použije sa ako ciel v hladaj(). volna(e) = koľaj sa hodí, stanica(e) → číslo stanice alebo -1.
 * Vráti { d, R: [[hrana, smer príchodu], …], kraj: metrov od začiatku koľaje po prvý vozeň, st }.
 */
export function miestoPreVozne(net, D, volna, stanica, zakaz) {
  const pam = new Map(); return (e, dir, od) => {
    const k = e * 2 + (dir > 0 ? 1 : 0); if (pam.has(k)) return pam.get(k); pam.set(k, null); const E = net.edges[e]; if (od !== (dir > 0 ? 0 : E.len) || !volna(e)) return null; const st = stanica(e); if (st < 0) return null;
    let R = null; const chod = (P, dl) => { if (R) return; const kr = Math.min(OKRAJ_V, (dl - D) / 2); if (kr >= KRAJ_MIN) { R = P; return void (R.kr = kr); } if (P.length > 3) return; const [q, s] = P[P.length - 1]; for (const nx of net.links.get(q * 2 + (s > 0 ? 1 : 0)) || []) { const n = nx >> 1; if (net.edges[n] && volna(n) && !P.some((x) => x[0] === n)) chod([...P, [n, nx & 1 ? -1 : 1]], dl + net.edges[n].len); } };
    chod([[e, dir]], E.len); if (!R) return null; const S = new Set(R.map((x) => x[0])); if (!vonNaTrat(net, e * 2 + (dir > 0 ? 0 : 1), (x) => S.has(x) || zakaz(x))) return null;
    const o = { d: R.kr + 200 * (R.length - 1) /* radšej jedna dlhá koľaj než viac kratších s výhybkami */, R, kraj: R.kr, st }; pam.set(k, o); return o;
  };
}
/** záznam pre odstavené vozne: prvý vozeň je na strane, odkiaľ rušeň príde */
export function zaznamVoznov(net, q, voz) {
  let i = 0, m = q.kraj; while (i < q.R.length - 1 && m > net.edges[q.R[i][0]].len) m -= net.edges[q.R[i++][0]].len; const [e, d] = q.R[i], E = net.edges[e];
  return { voz, nl: '', P: q.R.map(([a, b]) => [a, -b]).reverse(), e, s: +(d > 0 ? m : E.len - m).toFixed(2), d: -d };
}

/** najdlhšie úseky koľají vnútri haly m: [{ e, s: stred, dl }] */
export function vHale(net, m) {
  if (!m.priprav(net)) return []; const x0 = net.X(m.p[0]), z0 = net.Z(m.p[1]), [ux, uz] = m.os, o = [], p = {}; for (const e of m.hrany) {
    const E = net.edges[e]; let a = -1, naj = null; for (let s = 0; ; s = Math.min(E.len, s + 1)) { net.at(e, s, p); const dx = p.x - x0, dz = p.z - z0, dnu = m.vnutri(dx * ux + dz * uz, -dx * uz + dz * ux); if (dnu && a < 0) a = s; if (a >= 0 && (!dnu || s >= E.len)) { if (!naj || s - a > naj.dl) naj = { e, s: (a + s) / 2, dl: s - a }; a = -1; } if (s >= E.len) break; } if (naj && naj.dl > 6) o.push(naj);
  } return o;
}
/** kam v hale postaviť rušeň: L = dĺžka, b = vzdialenosť podvozkov od stredu; hl(Z) = hľadanie cesty; vráti { e, s, d, t: cesta } alebo null. s = predný podvozok */
export function miestoRusna(net, m, L, b, hl, zakaz = () => false) {
  let n = null; for (const q of vHale(net, m)) {
    // kruhová hala: most točne sa pripraví ku koľaji, z ktorej rušeň vyjde; pokračuje sa po koľaji presne oproti
    const T = [...net.toc.values()].find((x) => x.K.some((k) => k.k >> 1 === q.e)), u0 = T && T.u, u1 = T && T.K.find((k) => k.k >> 1 === q.e).u; if (T) net.natocMost(T, u1, true);
    const E = net.edges[q.e], l = (x) => Math.max(0, Math.min(E.len, x)), k = Math.min(L, E.len) / 2, s = E.len < L ? E.len / 2 : Math.max(k, Math.min(E.len - k, q.s)), t = hl([{ e: q.e, s: l(s + b), d: 1, sg: 1 }, { e: q.e, s: l(s - b), d: -1, sg: -1 }]); if (T) net.natocMost(T, u0, true); if (!t) continue;
    const c = t.cena + (q.dl < L ? (L - q.dl) * 25 : 0) + (zakaz(q.e) ? 3000 : 0); if (n && n.c <= c) continue; const d = t.U[0].sg; if (d < 0) for (const u of t.U) u.sg = -u.sg; n = { c, e: q.e, s: l(s + d * b), d, t, toc: T && t.U.some((x) => x.E.some((y) => y[0] === T.e)) ? { [T.i]: u1 } : null };
  } return n;
}

/** pravidlá pre okolie depa: H = { hlavna(e): idú po nej vlaky z grafikonu, obsad: Set hrán s odstavenými vlakmi, haly: Set hrán v halách, nap: napätia elektrického rušňa alebo null (jazdí všade), rz } */
export function pravidla(net, H) {
  const zakaz = (e) => net.edges[e].rz !== H.rz, /* vlak odstavený na jedinej ceste z depa sa v tejto jazde nepostaví */ stoji = (e) => H.obsad.has(e), bezPrudu = (e) => !!H.nap && !H.nap.includes(net.edges[e].nap);
  const volna = (e) => { const E = net.edges[e]; return e < TOC && !E.main && !E.hist && !E.br.length && !E.tu.length && !net.onEdge.has(e) && !net.priecestia.has(e) && !H.haly.has(e) && !zakaz(e) && !stoji(e) && !H.hlavna(e) && !bezPrudu(e); };
  const blizko = new Map(), stanica = (e) => { if (blizko.has(e)) return blizko.get(e); const E = net.edges[e], k = E.n >> 1; let n = -1, b = 1e9; net.stations.forEach((s, i) => { const d = Math.hypot(s.x - E.x[k], s.z - E.z[k]) + (s.halt ? 500 : 0); if (d < 1500 && d < b) { b = d; n = i; } }); blizko.set(e, n); return n; };
  return { zakaz, volna, stanica, bezPrudu, cena: (e) => (stoji(e) ? 20 : H.hlavna(e) ? 1.6 : 1) * (bezPrudu(e) ? 4 : 1) };
}
/** cieľ jazdy bez vozňov: dlhá koľaj na hlavnej trati */
export const naTrat = (net, zakaz) => (e, dir, od) => { const E = net.edges[e]; if (!E.main) return null; const P = net.ahead({ e, s: od, d: dir }, 1, 1500), z = P[P.length - 1]; return (P.open || z.d0 + z.len > 900) && !P.some((p) => zakaz(p.e)) ? { d: Math.min(E.len, 30), trat: 1 } : null; };
/**
 * Celý plán výjazdu z haly m: kde stojí rušeň, kade pôjde a kde čaká D(n) metrov vozňov, n = počet vozňov.
 * Keď sa celá súprava nikam nezmestí, odstaví sa jej časť. Vráti { e, s, d, t, n, zly: elektrický rušeň by prišiel o prúd } alebo null.
 */
export function naplanuj(net, m, o, H) {
  const a = skus(net, m, o, H); if (!H.nap || (a && a.n === (o.n || 0))) return a;
  // pod trolejom sa miesto nenašlo: elektrický rušeň pôjde v tejto jazde aj bez neho
  const c = skus(net, m, o, { ...H, nap: null }); return c && (!a || c.n > a.n) ? { ...c, zly: true } : a;
}
function skus(net, m, { L, b, n = 0, D = () => 0 }, H) {
  const P = pravidla(net, H), zv = H.obsad; for (let k = n; ; k = k > 3 ? Math.floor(k * 0.75) : k - 1) {
    const ciel = k > 0 ? miestoPreVozne(net, D(k), P.volna, P.stanica, P.zakaz) : naTrat(net, P.zakaz), q = miestoRusna(net, m, L, b, (Z) => hladaj(net, Z, L, ciel, P), (e) => zv.has(e));
    if (q) return { ...q, n: Math.max(0, k), voz: k > 0 ? q.t.c : null, zly: [q.e, ...q.t.U.flatMap((u) => u.E.map((x) => x[0]))].some(P.bezPrudu) }; if (k <= 0) return null;
  }
}
