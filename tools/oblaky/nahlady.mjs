// Obrázky modelov oblakov: každý druh zďaleka a zblízka. node tools/oblaky/nahlady.mjs [priečinok] [čísla c oddelené čiarkou]
// Do priečinka (predvolene /tmp/oblaky) dá veľké obrázky c-id-dalej.jpg a c-id-blizko.jpg; s NAHLADY=1 aj malé náhľady pre stránku Oblaky do assets/oblaky/id-dalej.jpg a id-blizko.jpg.
import * as esbuild from 'esbuild'; import { createRequire } from 'node:module'; import { mkdirSync, writeFileSync } from 'node:fs'; import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.resolve(import.meta.dirname, '../..'), V = process.argv[2] || '/tmp/oblaky', LEN = process.argv[3] ? process.argv[3].split(',').map(Number) : null;
mkdirSync(V, { recursive: true }); const { outputFiles: [js] } = await esbuild.build({ entryPoints: [R + '/tools/oblaky/nahlad-vstup.js'], bundle: true, write: false, format: 'iife', minify: true });
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await b.newPage({ viewport: { width: 1280, height: 720 } });
g.on('pageerror', (e) => console.log('CHYBA', String(e).slice(0, 300))); g.on('console', (m) => { if (m.type() === 'error') console.log('CHYBA', m.text().slice(0, 300)); });
await g.setContent('<!doctype html><body></body>'); await g.addScriptTag({ content: js.text });
const uloz = (f, u) => writeFileSync(f, Buffer.from(u.split(',')[1], 'base64'));
for (const d of (await g.evaluate('DRUHY')).sort((a, b) => a.c - b.c)) {
  if (LEN && !LEN.includes(d.c)) continue;
  for (const p of ['dalej', 'blizko']) uloz(`${V}/${String(d.c).padStart(2, '0')}-${d.id}-${p}.jpg`, await g.evaluate(([q, p]) => OBLAK(q, p, 1280, 720), [d.q, p]));
  if (process.env.NAHLADY) { mkdirSync(R + '/assets/oblaky', { recursive: true }); for (const p of ['dalej', 'blizko']) uloz(`${R}/assets/oblaky/${d.id}-${p}.jpg`, await g.evaluate(([q, p]) => OBLAK(q, p, 320, 180, 0.8), [d.q, p])); }
  console.log(d.c, d.n);
}
await b.close();
