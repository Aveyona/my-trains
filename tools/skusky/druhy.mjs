// Vidí vodič pomocníka, ktorý nastúpil do jeho vlaku? Kto sa vezie, nie je v zozname vlakov, a bez neho sa vodičovi neotvoria úlohy pre dvoch.
// Odpoveď skladá skutočný mytn_sync (druhy.php), číta ju skutočný src/spolocne.js, nič sa nenapodobňuje. node tools/skusky/druhy.mjs   (bez prehliadača, pár sekúnd)
import { build } from 'esbuild'; import { execFileSync } from 'node:child_process'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const R = path.resolve(import.meta.dirname, '../..'), von = `/tmp/druhy-skuska-${process.pid}.mjs`; await build({ entryPoints: [path.join(R, 'src/spolocne.js')], bundle: true, format: 'esm', platform: 'node', outfile: von, logLevel: 'error' });
const { Spolocne } = await import(pathToFileURL(von)), odp = JSON.parse(execFileSync('php', [path.join(import.meta.dirname, 'druhy.php')], { maxBuffer: 1e8, stdio: ['ignore', 'pipe', 'inherit'] }));
const vidi = (o) => { const s = Object.create(Spolocne.prototype); s.d = o.spol; s.h = { on: () => ({ hraci: o.hraci }) }; const q = s.druhy(); return q ? [q.id, typeof q.d.v, typeof q.d.stoji].join() : null; };
const MA = { caka: ['2,number,number', '1,number,number'], vezie: ['2,number,number', '1,number,number'], inde: [null, '1,number,number'], prec: [null, null] }; let zle = 0;
for (const [rola, o] of Object.entries(odp)) for (const [k, [v, p]] of Object.entries(MA)) {
  const V = vidi(o[k].vodic), P = k === 'prec' ? null : vidi(o[k].pomocnik), ok = V === v && P === p; if (!ok) zle++; console.log(ok ? 'ok  ' : 'ZLE ', rola, k, ok ? '' : JSON.stringify({ vodic: V, pomocnik: P }));
}
if (!Object.keys(odp).length) zle++; console.log(zle ? `CHYBY: ${zle}` : 'bez chýb'); process.exit(zle ? 1 : 0);
