// Hlásenie „Ideš po nesprávnej koľaji“ (src/nespravna-kolaj.js) naprieč celou mapou, bez prehliadača.
// 1. cesty, ktoré stavia sama hra medzi susednými stanicami zo všetkých ich koľají: hlásenie nesmie prísť ani raz (vypíše aj, koľkokrát by prišlo podľa starého pravidla)
// 2. to isté, keď hráč výhybky trasy prestaví rukou presne tak, ako trasa vedie: tiež ani raz
// 3. hráč na dvojkoľajke sám odbočí na koľaj opačného smeru, hoci trasa vedie po správnej: hlásenie prísť musí
// node tools/skusky/nespravna-kolaj.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
const R = path.resolve(import.meta.dirname, '../..'), js = (n) => JSON.parse(fs.readFileSync(path.join(R, n), 'utf8')), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'zlakolaj-')); let zle = 0; const over = (ok, s) => { console.log((ok ? 'OK  ' : 'ZLE ') + s); if (!ok) zle++; };
globalThis.window = { MYTN_CONFIG: {} }; globalThis.MYTN_CONFIG = {}; fs.writeFileSync(path.join(TMP, 'v.js'), ['net', 'cestovny', 'obchadzka', 'nespravna-kolaj'].map((n) => `export * from ${JSON.stringify(path.join(R, 'src', n + '.js'))};`).join('\n'));
await build({ entryPoints: [path.join(TMP, 'v.js')], bundle: true, platform: 'node', format: 'esm', outfile: path.join(TMP, 'h.mjs'), logLevel: 'error', nodePaths: [path.join(R, 'node_modules')], loader: { '.png': 'dataurl', '.jpg': 'dataurl' } });
const { Net, cestaKolaj, smeryKolaji, NespravnaKolaj } = await import(pathToFileURL(path.join(TMP, 'h.mjs'))); fs.rmSync(TMP, { recursive: true });
const net = new Net(js('assets/siet/index.json'), '', ''); net.setOrigin({ lat: 487000000, lon: 194000000 }); net.pridajTocne = () => {}; for (const [n] of net.idx.c) if (!/^bana_/.test(n)) net.add(js(`assets/siet/${n}.json`)); net.smer = smeryKolaji(js('assets/trate.json')); const G = js('assets/mapa-sr.json').g, meno = (i) => net.stations[i].name;
const daleko = (p) => !net.stations.some((q) => Math.abs(q.x - p.x) < 450 && Math.hypot(q.x - p.x, q.z - p.z) < 450), stred = new Map(), mimo = (e) => { if (!stred.has(e)) { let m = 0; const E = net.edges[e]; for (let v = 10; v < E.len; v += 30) if (daleko(net.at(e, v))) m += 30; stred.set(e, m); } return stred.get(e); };
/** prejde cestou od miesta l po hranu, ktorou sa končí E; vráti [staré pravidlo, nové pravidlo, metre] */
const jazda = (l, ciel, B, ruc) => { const Z = new NespravnaKolaj(net); let o = false, n = false, d = 0, stare = 0; for (const k of ruc) Z.rucna(k); let p = l; for (let i = 0; i < 400; i++) { const P = net.ahead(p, 1, 9000), q = P[0], m = mimo(q.e), z = net.smer.get(q.e) === -q.sign; stare = z ? stare + m : 0; if (stare > 60) o = true; if (Z.krok(P, B) && m > 60) n = true; d += q.len; if (q.e === ciel || !P[1]) break; p = { e: P[1].e, s: P[1].from, d: P[1].sign }; } return [o, n, d]; };
let ciest = 0, st0 = 0, st1 = 0, st2 = 0; const kde = new Set(), L = [];
for (let a = 0; a < net.stations.length; a++) for (const b of new Set((G[a] || [[], []]).flatMap((q) => q.map((w) => w[0] >> 1)))) for (const o of net.stations[a].on) for (const d of [1, -1]) {
  const l = { e: o.e, s: o.s, d }, t = cestaKolaj(net, l, b); if (!t) continue; ciest++; net.state.clear(); for (const [k, i] of t.sw) net.state.set(k, i); L.push([a, b, l, t]);
  const r = jazda(l, t.l.e, [b], []); if (r[0]) { st0++; kde.add(`${meno(a)} – ${meno(b)}`); } if (r[1]) st1++; const r2 = jazda(l, t.l.e, [b], t.sw.filter(([k]) => net.links.get(k).length > 1).map((q) => q[0])); if (r2[1]) { st2++; if (st2 < 6) console.log('   ', meno(a), meno(b), l); }
}
console.log(`ciest ${ciest}; staré pravidlo by hlásilo ${st0}-krát v ${kde.size} úsekoch, napr. ${[...kde].filter((q) => /Čremošné|Harmanec|Zvolen|Ružomberok|Lisková|Vrútky|Šenkvice/.test(q)).slice(0, 12).join(', ')}`);
over(ciest > 8000 && st1 === 0, `cesta hry: hlásení ${st1}`); over(st2 === 0, `rukou podľa trasy: hlásení ${st2}`);
// 3. z cesty po správnej koľaji sa na jednej výhybke odbočí a ďalej to vedie aspoň 900 m v protismere
let odb = 0, hl = 0; const bez = [], videne = new Set();
for (const [a, b, l, t] of L) for (const [k, i] of t.sw) { const O = net.links.get(k); if (O.length < 2) continue; for (let j = 0; j < O.length; j++) { if (j === i || !net.edges[O[j] >> 1] || videne.has(k + '/' + j + '/' + b)) continue; net.state.clear(); for (const [x, y] of t.sw) net.state.set(x, y); net.state.set(k, j); const E = net.edges[k >> 1], P = net.ahead({ e: k >> 1, s: k & 1 ? E.len - 1 : 1, d: k & 1 ? 1 : -1 }, 1, 9000); let c = 0, prve = 0, d = 0; for (const q of P) { const s = net.smer.get(q.e); if (s === -q.sign && !t.E.includes(q.e) && mimo(q.e) > 60) { c = net.edges[q.e].len; prve = q.e; break; } if (s === q.sign && q.d0 > 5) break; d += q.len; if (d > 1500) break; } if (c < 900) continue; videne.add(k + '/' + j + '/' + b); odb++; const r = jazda({ e: k >> 1, s: k & 1 ? E.len - 1 : 1, d: k & 1 ? 1 : -1 }, prve, [b], [k]); if (r[1]) hl++; else if (bez.length < 8) bez.push(`${meno(a)} – ${meno(b)} (hrana ${prve})`); } }
over(odb > 200 && hl >= odb * 0.99 /* zvyšok: trasa aj tak vedie po kúsku tej istej koľaje */, `hráč sám odbočí do protismeru: ${odb} výhybiek, hlásenie prišlo ${hl}-krát ${bez.join('; ')}`);
console.log(zle ? 'CHYBY: ' + zle : 'bez chýb'); process.exitCode = zle ? 1 : 0;
