// Skúška skutočného webu bez prihlásenia: verzia, chyby, chýbajúce súbory, menu, okno prihlásenia, voľná jazda.
// Medzi dvoma behmi nechaj aspoň 5 minút: hosting pri rýchlom sťahovaní vracia 429 a potom adresu na chvíľu odpojí.
// node tools/skusky/web.mjs [očakávaná verzia] [priečinok na obrázky]   (balík playwright; CHROME = cesta k prehliadaču; asi minúta)
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const ver = process.argv[2] || '', kam = process.argv[3] || '/tmp/web'; mkdirSync(kam, { recursive: true });
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const g = await b.newPage({ viewport: { width: 1100, height: 620 } }), chyby = [], subory = new Set(), cudzie = new Set(); let zle = 0;
const over = (n, ok, x = '') => { if (!ok) zle++; console.log(ok ? 'ok  ' : 'ZLE ', n, x); };
g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 400)));
g.on('response', (r) => { if (r.status() >= 400) (new URL(r.url()).host === 'mytrains.hedlajner.sk' ? subory : cudzie).add(r.status() + ' ' + r.url().slice(0, 160)); });
g.on('requestfailed', (r) => cudzie.add('nenačítané ' + new URL(r.url()).host));
try {
  const t = Date.now(); await g.goto('https://mytrains.hedlajner.sk/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  const v = await g.evaluate(() => (window.MYTN_CONFIG || {}).version); over('verzia', !!v && (!ver || v === ver), v);
  await g.waitForFunction('window.MYTN&&MYTN.S&&MYTN.S.ready', null, { timeout: 120000 }); console.log('     pripravené za', ((Date.now() - t) / 1000).toFixed(1), 's');
  await g.waitForTimeout(1500); await g.screenshot({ path: kam + '/menu.png', timeout: 60000 });
  over('menu má text', (await g.locator('#mytn-app').innerText()).length > 100);
  const p = await g.evaluate(async () => { const r = await fetch('/prihlasenie?okno=1'); const h = await r.text(); return { stav: r.status, formular: /mu_action/.test(h), robot: /name="mu_rc"/.test(h) }; }); over('formulár prihlásenia', p.stav === 200 && p.formular, JSON.stringify(p));
  const s = await g.evaluate(async () => { const M = MYTN, S = M.S; S.run = true; const d = S.dist; for (let i = 0; i < 50; i++) M.step(0.05); return { ready: S.ready, dist: S.dist - d, v: S.v }; }); over('krok hry bez chyby', s.ready, JSON.stringify(s));
  await g.screenshot({ path: kam + '/jazda.png', timeout: 60000 });
} catch (e) { over('beh skúšky', false, String(e).slice(0, 300)); }
over('bez chýb v hre', !chyby.length, chyby.slice(0, 4).join('\n')); over('žiadny chýbajúci súbor', !subory.size, [...subory].slice(0, 8).join('\n'));
if (cudzie.size) console.log('     iné adresy (v cloude môžu byť blokované):', [...cudzie].slice(0, 8).join(', '));
console.log(zle ? 'nesedí ' + zle : 'všetko sedí'); await b.close(); process.exit(zle ? 1 : 0);
