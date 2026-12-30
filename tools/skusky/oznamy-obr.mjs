// Obrázky stránok Práve teraz a Oznam hráčom a pruh s oznamom v skutočnom prehliadači. Spúšťa ho oznamy.py.
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
const { chromium } = createRequire(import.meta.url)('playwright'), [, , U, kam] = process.argv; await mkdir(kam, { recursive: true }); let zle = 0; const ok = (n, v) => { if (!v) zle++; console.log(v ? 'ok   ' : 'ZLE  ', n); };
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox'] }), c = await b.newContext({ viewport: { width: 1360, height: 900 }, deviceScaleFactor: 2 }), g = await c.newPage(), P = U + 'wp-admin/admin.php?page=my-trains-';
const kod = execFileSync('php', ['-r', "define('ABSPATH','/');function add_action(){}function rest_url($x){return '/index.php?rest_route=/'.$x;}function wp_make_link_relative($x){return $x;}function wp_json_encode($x,$f=0){return json_encode($x,$f);}require $argv[1];mytn_oznamy_skript();", new URL('../../includes/oznamy.php', import.meta.url).pathname], { encoding: 'utf8' });
for (const [n, w] of [['pc', 1100], ['mobil', 390]]) {
  const x = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 2 }), h = await x.newPage(), ch = []; h.on('pageerror', (e) => ch.push(String(e))); await h.clock.install(); await h.route('**/skuska-hry', (r) => r.fulfill({ contentType: 'text/html', body: `<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width"><link rel=stylesheet href=/wp-content/plugins/my-trains/assets/trains.css>${kod}<div id=mytn-app data-view=0 class=mt-inmenu></div>` }));
  await h.goto(U + 'skuska-hry'); const s = async (t) => { for (let i = 0; i < t; i++) { await h.clock.runFor(1000); await new Promise((r) => setTimeout(r, 40)); } }, E = h.locator('.mt-ozn'), vid = async () => (await E.count()) > 0 && await E.isVisible(); for (let i = 0; i < 20 && !(await vid()); i++) await s(1);
  ok(n + ': pruh v menu', await vid()); await h.screenshot({ path: `${kam}/pruh-${n}.png` }); ok(n + ': zmestí sa', await E.evaluate((e) => { const q = e.getBoundingClientRect(); return q.left >= 0 && q.right <= innerWidth; }));
  await h.evaluate(() => document.getElementById('mytn-app').classList.remove('mt-inmenu')); await s(3); const j0 = await vid(); await s(32); const j1 = await vid(); await h.evaluate(() => document.getElementById('mytn-app').classList.add('mt-inmenu')); await s(3); ok(n + ': v jazde sám zmizne, v menu sa vráti', j0 && !j1 && await vid());
  await E.locator('button').click(); ok(n + ': zavretý', !(await vid())); await s(65); await h.reload(); await s(5); ok(n + ': ostane zavretý aj po obnovení stránky', !(await vid())); ok(n + ': bez chýb ' + ch.join(), !ch.length); await x.close();
}
await g.goto(U + 'wp-login.php'); await c.request.post(U + 'wp-login.php', { form: { log: 'spravca', pwd: 'skuska', testcookie: '1' } });
const f = async (n) => { await g.addStyleTag({ content: '#wpadminbar,#wpfooter,.update-nag{display:none!important}' }); await g.screenshot({ path: `${kam}/${n}.png`, fullPage: true }); };
await g.goto(P + 'teraz'); await f('teraz'); await g.goto(P + 'oznamy&komu=2'); ok('hráč je predvyplnený', await g.locator('[name=komu]').inputValue() === '2'); await g.goto(P + 'oznamy'); await f('oznamy');
await g.setViewportSize({ width: 400, height: 850 }); for (const x of ['teraz', 'oznamy']) { await g.goto(P + x); ok(x + ': na telefóne sa zmestí na šírku', await g.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)); }
await b.close(); process.exitCode = zle ? 1 : 0;
