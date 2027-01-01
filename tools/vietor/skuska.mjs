// Skúška modulu src/vzduch.js nad údajmi v assets/vietor bez prehliadača. Použitie: node tools/vietor/skuska.mjs [odpoveď servera .json zo skuska-server.php]
import { readFile } from 'node:fs/promises';
import { Vzduch, Predpoved, juzny, staly, zlozky } from '../../src/vzduch.js';
const K = new URL('../../assets/vietor/', import.meta.url).href, V = new Vzduch({ url: K, fetch: async (u) => { try { return new Response(await readFile(new URL(u))); } catch { return new Response('', { status: 404 }); } } });
let zle = 0; const ok = (c, t) => { console.log((c ? 'v poriadku ' : 'CHYBA      ') + t); if (!c) zle++; }, f = (o) => Object.entries(o).map(([k, x]) => k + ' ' + x.toFixed(2)).join(', ');
const S = zlozky(180, 8); ok(S.s > 7.9 && Math.abs(S.v) < 1e-9, 'južný vietor fúka na sever'); ok(zlozky(270, 5).v > 4.9, 'západný vietor fúka na východ');
const LO = 19.32953, LA = 49.11789; await V.nacitaj(LO, LA); V.profil = juzny(8); const cas = performance.now(); for (let i = 0; i < 1e4; i++) V.vzduch(LO + i * 1e-6, LA, 120, 1170); console.log(`jedno čítanie ${((performance.now() - cas) / 10).toFixed(1)} µs`);
console.log('Rez juh – sever cez Predný Choč, južný vietor 8 m/s, zvislý prúd v m/s vo výškach 50, 150, 400, 1000 m nad zemou:');
for (let d = -0.03; d <= 0.0301; d += 0.005) console.log((LA + d).toFixed(4), [50, 150, 400, 1000].map((z) => V.vzduch(LO, LA + d, z, 1000).h.toFixed(2).padStart(6)).join(' '));
const j = V.vzduch(LO, LA, 100, 1170); ok(j.h > 1, 'nad štartoviskom vzduch pri južnom vetre stúpa: ' + f(j)); V.profil = staly(0, 8); ok(V.vzduch(LO, LA, 100, 1170).h < -0.5, 'pri severnom vetre tam klesá: ' + f(V.vzduch(LO, LA, 100, 1170)));
V.profil = juzny(8); await V.nacitaj(17.9, 48.0); ok(Math.abs(V.vzduch(17.9, 48.0, 100, 115).h) < 0.25, 'nad Podunajskou nížinou nič: ' + f(V.vzduch(17.9, 48, 100, 115)));
let mx = 0, a = V.vzduch(LO, LA - 0.03, 150, 1000).h; for (let d = -0.03; d < 0.03; d += 0.0001) { const b = V.vzduch(LO, LA + d, 150, 1000).h; mx = Math.max(mx, Math.abs(b - a)); a = b; } ok(mx < 0.6, 'bez skokov, najväčšia zmena na 11 m je ' + mx.toFixed(2) + ' m/s');
if (process.argv[2]) {
  const R = await readFile(process.argv[2]), P = new Predpoved({ url: 'x', fetch: async () => new Response(R) }); ok(await P.nacitaj(), 'predpoveď načítaná'); const ms = P.d.hodiny[0].cas * 1000;
  for (const [n, lo, la, zem] of [['Bratislava', 17.21, 48.17, 133], ['Predný Choč', LO, LA, 1170], ['Poprad', 20.25, 49.07, 694], ['Chopok', 19.592, 48.944, 2005], ['Košice', 21.22, 48.67, 230]]) {
    V.profil = P.profil(lo, la, ms); await V.nacitaj(lo, la); const sm = (q) => `${Math.hypot(q.v, q.s).toFixed(1)} m/s od ${Math.round((Math.atan2(-q.v, -q.s) * 180 / Math.PI + 360) % 360)}°`; console.log(n.padEnd(12), [10, 100, 500, 1500].map((z) => { const q = V.vzduch(lo, la, z, zem); return `${z} m: ${sm(q)}, zvislo ${q.h.toFixed(1)}`; }).join(' | '));
    ok(V.profil.every((q) => Number.isFinite(q.v + q.s + q.m) && Math.hypot(q.v, q.s) < 70), n + ': ' + V.profil.length + ' hladiny');
  }
}
process.exit(zle ? 1 : 0);
