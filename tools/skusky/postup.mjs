// Popis a postup misií: každá misia má úplný návod, správnu rolu druhého hráča a tlačidlo pozvánky, ktoré v hre naozaj je. Bez prehliadača: node tools/skusky/postup.mjs
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { build } from 'esbuild';
const R = path.resolve(import.meta.dirname, '../..'), b = await build({ stdin: { contents: "export * from './src/postup.js';export { POSTUPY } from './src/postup-texty.js';export { ROLE } from './src/spolocne.js';", resolveDir: R }, bundle: true, format: 'esm', write: false, platform: 'node', loader: { '.json': 'json' }, external: ['three'] });
globalThis.matchMedia ??= () => ({ matches: false, addEventListener() {} });
const { postupMisie, hraciText, POSTUPY, POZVANKA, ROLE } = await import('data:text/javascript;base64,' + Buffer.from(b.outputFiles[0].contents).toString('base64')), zle = [], over = (ok, t) => { if (!ok) zle.push(t); };
const M = {}; for (const f of (await readdir(path.join(R, 'data'))).filter((x) => /^misie-.*\.json$/.test(x))) { const J = JSON.parse(await readFile(path.join(R, 'data', f), 'utf8')); for (const [id, m] of Object.entries(J.hlavne || {})) M[id] = { ...m, f }; }
const spol = await readFile(path.join(R, 'src/spolocne.js'), 'utf8'), bane = await readFile(path.join(R, 'includes/bana-misie.php'), 'utf8'), BM = [...bane.matchAll(/^\t'([a-z]+)'\s*=> array\( 'n' => .*?'hraci' => array\( (\d), (\d) \)/gm)];
const text = (P) => [...P.k, ...P.r.flat()].join(' '); let vlastne = 0;
for (const [id, m] of Object.entries(M)) {
  const P = postupMisie({ id, druh: m.druh, od: m.zac, do: m.ciel, uloh: 3 }); over(P && P.k.length >= 3 && P.k.length <= 7 && P.r.some((q) => q[0] === 'Kedy zlyhá') && P.r.some((q) => q[0] === 'Čo mení odmenu'), id + ': neúplný postup'); if (!P) continue; if (POSTUPY[id]) vlastne++;
  if (!/zaklad/.test(m.f)) over(POSTUPY[id], `${id}: misia s príbehom nemá vlastný postup (${m.f})`); if (/^Pre dvoch/.test(m.t)) over(/^dvaja/.test(hraciText(id)), id + ': misia je pre dvoch, postup o tom nevie');
}
for (const [, id, od, po] of BM) { const h = hraciText('bm-' + id); over(POSTUPY['bm-' + id], 'baňa ' + id + ': chýba postup'); over(po === '1' ? !h : od === '1' ? /^jeden alebo/.test(h) : /^dvaja/.test(h), 'baňa ' + id + ': počet hráčov ' + h); }
for (const [id, P] of Object.entries(POSTUPY)) { over(M[id] || /^(bm-|posun|nehoda)/.test(id), id + ': taká misia nie je'); over(P.k.length >= 2 && P.k.length <= 5, id + ': krokov ' + P.k.length); if (P.rola) over(POZVANKA[P.rola] && P.druhy && spol.includes(`>${POZVANKA[P.rola]}</button>`) && (ROLE[P.rola] || P.rola === 'posun'), id + ': pozvánka ' + P.rola); const t = text(postupMisie({ id, druh: 'naklad', od: 'A', do: 'B' })); over(!/undefined|null|NaN|[—–]|;;|\.\.|  /.test(t), id + ': text ' + t); for (const k of P.k) over(/^[A-ZÁ-Ž].*[.!]$/.test(k) && k.length < 170, id + ': krok „' + k + '“'); }
console.log(`misií ${Object.keys(M).length}, z nich s vlastným postupom ${vlastne}, bane ${BM.length}`); console.log(zle.length ? zle.join('\n') : 'bez chýb'); process.exitCode = zle.length ? 1 : 0;
