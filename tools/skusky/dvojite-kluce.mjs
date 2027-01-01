// Rovnaký kľúč dvakrát v jednom objekte: druhý potichu prepíše prvý. node tools/skusky/dvojite-kluce.mjs
import { buildSync } from 'esbuild';
const r = buildSync({ entryPoints: [new URL('../../src/main.js', import.meta.url).pathname], bundle: true, write: false, format: 'iife', logLevel: 'silent', logLimit: 0, loader: { '.png': 'dataurl', '.jpg': 'dataurl', '.webp': 'dataurl' } });
const D = r.warnings.filter((w) => w.id === 'duplicate-object-key'); for (const w of D) console.log('ZLE ', w.text, w.location.file + ':' + w.location.line);
console.log(D.length ? 'dvojitých kľúčov: ' + D.length : 'bez chýb'); process.exit(D.length ? 1 : 0);
