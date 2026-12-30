// Kde má stáť vlak na začiatku misie s nakládkou: tak, aby vedľa prvej časti vlaku viedla koľaj pre nakladací stroj a aby sa odtiaľ dalo odísť po trase.
import { cestaKolaj } from './cestovny.js';
import { casti, konce } from './pristavenie.js';

/** najďalej od stredu stanice, kde sa vlak ešte počíta ako vlak v stanici */
const DALEKO = 340, KROK = 20;

/** posunie práve postavený vlak na vhodné miesto; ciel = najbližšie stanice trasy. Vráti metre od pôvodného miesta, alebo -1, keď sa miesto nenašlo (vlak ostane, kde bol) */
export function kNakladke(h, nk, st, ciel) {
  const { net, vlak } = h, N = vlak.nakladne; if (!N.length || nk.miestoPreStroj(casti(N.length))) return 0;
  const stav = new Map(net.state), vrat = () => { net.state.clear(); for (const [k, v] of stav) net.state.set(k, v); }, m0 = vlak.at(vlak.L / 2), a0 = net.at(m0.e, m0.s), fx = a0.tx * m0.d, fz = a0.tz * m0.d, povod = { e: m0.e, s: m0.s, d: m0.d }, P0 = net.ahead(vlak.H, 1, 2500), za = new Set(P0.slice(-3).map((q) => q.e * 2 + (q.sign > 0 ? 1 : 0))), C = [];
  const pridaj = (e, s, d, cena) => { const p = net.at(e, s); C.push({ e, s, d, cena: cena + Math.hypot(p.x - a0.x, p.z - a0.z) + (net.smer && net.smer.get(e) === -d ? 150 : 0) }); };
  for (const sg of [1, -1]) for (let m = KROK; m <= 400; m += KROK) { const c = { ...povod }; if (Math.abs(net.move(c, sg * m)) < m) break; pridaj(c.e, c.s, c.d, 0); } vrat();
  for (const e of new Set(net.around(st.x, st.z, 500).map((s) => s[0]))) { const E = net.edges[e]; if (e === povod.e || E.len < 40 || (net.stojace && net.stojace.has(e)) || (net.drzane && net.drzane.has(e))) continue; for (let s = Math.min(20, E.len / 2); s < E.len; s += KROK) { const p = net.at(e, s), u = p.tx * fx + p.tz * fz; if (Math.abs(u) > 0.5) pridaj(e, s, u > 0 ? 1 : -1, 80); } }
  const cudzie = nk.o && h.ai && h.ai.h.odstavene ? h.ai.h.odstavene().flatMap((o) => o.voz.map((w) => w.G.position)) : [], K = konce(N, casti(N.length)), X = K[K.length - 1] - K[0], a = {};
  const dalej = () => { /* vedie odtiaľto cesta po trase? */ for (const q of ciel) if (net.stations[q].on.some((o) => net.edges[o.e]) && net.nacitane(net.stations[q].x, net.stations[q].z)) return !!cestaKolaj(net, vlak.H, q); const hot = new Set(), F = [vlak.H.e * 2 + (vlak.H.d > 0 ? 1 : 0)]; while (F.length && hot.size < 600) { const k = F.pop(); if (za.has(k)) return true; if (hot.has(k)) continue; hot.add(k); for (const n of net.links.get(k) || []) if (net.edges[n >> 1]) F.push((n >> 1) * 2 + (n & 1 ? 0 : 1)); } return false; };
  const skus = (c, mv) => { vrat(); vlak.place({ e: c.e, s: c.s, d: c.d }); const t = vlak.at(vlak.L), p = net.at(vlak.H.e, vlak.H.s); if (t.e !== vlak.T.e || Math.abs(t.s - vlak.T.s) > 0.5 || Math.hypot(p.x - st.x, p.z - st.z) > DALEKO) return false; if (mv) { const V = net.ahead(vlak.H, 1, X + 60), z = V[V.length - 1]; if (z.d0 + z.len < X + 30) return false; } if (!nk.miestoPreStroj(casti(N.length)) || !dalej()) return false; if (cudzie.length) for (let D = 0; D < vlak.L; D += 8) { const l = vlak.at(D); net.at(l.e, l.s, a); if (cudzie.some((q) => Math.hypot(q.x - a.x, q.z - a.z) < 4)) return false; } return true; };
  C.sort((q, w) => q.cena - w.cena); for (const mv of [1, 0]) for (const c of C) if (skus(c, mv)) return Math.round(c.cena) || 1;
  vrat(); vlak.place(povod); return -1;
}
