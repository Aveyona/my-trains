// Obrázky stránky Návštevnosť. Spúšťa ho navstevnost.py.
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
const { chromium } = createRequire(import.meta.url)('playwright'), [, , U, kam] = process.argv; await mkdir(kam, { recursive: true }); let zle = 0; const ok = (n, v) => { if (!v) zle++; console.log(v ? 'ok   ' : 'ZLE  ', n); };
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox'] });
const c = await b.newContext({ viewport: { width: 1360, height: 900 }, deviceScaleFactor: 2 }), g = await c.newPage(), S = U + 'wp-admin/admin.php?page=my-trains-navstevnost';
await g.goto(U + 'wp-login.php'); await c.request.post(U + 'wp-login.php', { form: { log: 'spravca', pwd: 'skuska', testcookie: '1' } });
for (const [n, w, u] of [['pc', 1360, ''], ['pc-90', 1360, '&obd=90'], ['mobil', 400, '']]) {
  await g.setViewportSize({ width: w, height: 900 }); await g.goto(S + u); ok(n + ': zmestí sa na šírku', await g.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)); await g.addStyleTag({ content: '#wpadminbar,#wpfooter,.update-nag{display:none!important}' });
  if (n === 'pc') { await g.hover('.st-s:nth-child(20)'); ok('údaj pri stĺpci', /návštevní/.test(await g.locator('.st-t').innerText())); await g.mouse.move(0, 0); } await g.screenshot({ path: `${kam}/navstevnost-${n}.png`, fullPage: true });
}
await b.close(); process.exitCode = zle ? 1 : 0;
