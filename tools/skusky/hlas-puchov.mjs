// Misia Kaučuk od mora v Púchove: hlásenie metrov z prvého vozňa, sám aj vo dvojici, vozík na koľaji a vlak, ktorý na Stoj nezastaví. node tools/skusky/hlas-puchov.mjs   (bez prehliadača)
import { build } from 'esbuild'; import path from 'node:path';
globalThis.matchMedia = () => ({ matches: false }); const R = path.resolve(import.meta.dirname, '../..');
const o = await build({ stdin: { contents: "export * from './src/puchov.js'; export * from './src/puchov-ulohy.js';", resolveDir: R }, bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'error' }), { pridajPuchov, HLAS, STOJ, VOLNO, prekazka, novyChvost } = await import('data:text/javascript;base64,' + Buffer.from(o.outputFiles[0].contents).toString('base64'));
let zle = 0; const ok = (n, v, x = '') => { if (!v) zle++; console.log(v ? 'ok ' : 'ZLE', n, x); };
const jazda = (dvaja, brzdi = 1) => {
  class P { kPrameni() { return null; } rychlo() { return false; } hotovo(ok, text) { this.s.vys = { ok, text }; } } pridajPuchov(P.prototype); const p = new P(), reci = []; p.T = 0; p.h = { radio: (k, t) => reci.push(`${k}: ${t}`), snd: { beep() {} } }; Object.assign(HLAS, { meno: dvaja ? 'Peter' : '', n: 0, s: 2 });
  const s = (p.s = { kto: dvaja ? 'Peter' : 'Posunovač', ob: prekazka(2), tHl: 0, hl: '' }); let d = 700, v = 2.6, stal = 0, k = 0, n = 0, bol = 0;
  for (let i = 0; i < 9000 && !s.vys; i++) { const dt = 0.1; p.T += dt; if (dvaja && !(i % 80)) HLAS.n = s.f === 1 && v < 0.05 ? VOLNO : !bol && d < s.ob ? ((bol = 1), STOJ) : 1 + n++ % 9; if (s.stoj && brzdi) v = Math.max(0, v - 0.5 * dt); else v = Math.min(2.6, v + 0.3 * dt); if (s.stoj && v === 0) stal = 1; d -= v * dt; p.k_puhlas(s, dt, v, d); k++; } return { s, reci, stal, d: Math.round(d), t: Math.round(p.T) };
};
{ const j = jazda(0); ok('sám: posunovač hlási, vlak stál a dotlačil', j.s.vys && j.s.vys.ok && j.stal && j.reci.filter((x) => /metrov/.test(x)).length > 5, JSON.stringify(j.reci)); }
{ const j = jazda(1); ok('vo dvojici: hlási druhý hráč, vodič metre sám nevidí', j.s.vys && j.s.vys.ok && j.stal && j.s.skry && j.reci.some((x) => /^Peter: \d+ metrov/.test(x)), JSON.stringify(j.reci)); }
{ const j = jazda(0, 0); ok('kto na Stoj nezastaví, úlohu nesplní', j.s.vys && j.s.vys.ok === false); }
{ let z = 0; for (let i = 0; i < 2000; i++) { const { ch, L } = novyChvost(), M = new Map(); for (const x of L.flat()) M.set(x, (M.get(x) || 0) + 1); if (L.some((x) => x.length !== 5 || new Set(x).size !== 5) || M.get(ch) !== 3 || [...M].some(([k, n]) => k !== ch && n > 2)) z++; } ok('chvost je jediné auto na všetkých troch zastávkach', !z); }
console.log(zle ? 'CHYBY: ' + zle : 'bez chýb'); process.exit(zle ? 1 : 0);
