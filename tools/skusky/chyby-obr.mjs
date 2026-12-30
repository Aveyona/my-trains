// Obrázky stránky Chyby hry a skript hlásení v skutočnom prehliadači. Spúšťa ho chyby.py.
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
const { chromium } = createRequire(import.meta.url)('playwright'), [, , U, kam] = process.argv; await mkdir(kam, { recursive: true }); let zle = 0; const ok = (n, v) => { if (!v) zle++; console.log(v ? 'ok   ' : 'ZLE  ', n); };
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox'] }), c = await b.newContext({ viewport: { width: 1360, height: 900 }, deviceScaleFactor: 2 }), g = await c.newPage(), P = U + 'wp-admin/admin.php?page=my-trains-chyby';
{ // skript z includes/chyby.php na prázdnej stránke
  const kod = execFileSync('php', ['-r', "define('ABSPATH','/');const MYTN_VERSION='" + process.argv[4] + "';function add_action(){}function rest_url($x){return '/index.php?rest_route=/'.$x;}function wp_make_link_relative($x){return $x;}function wp_json_encode($x,$f=0){return json_encode($x,$f);}require $argv[1];mytn_chyby_skript();", new URL('../../includes/chyby.php', import.meta.url).pathname], { encoding: 'utf8' });
  const h = await c.newPage(); await h.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false })); await h.route('**/skuska-hry', (r) => r.fulfill({ contentType: 'text/html', body: `<!doctype html><meta charset=utf-8>${kod}<div id=mytn-app data-view=0></div><script>window.MYTN_CONFIG={karta:'Skúšobná karta'};for(let i=1;i<4;i++)setTimeout(()=>{throw new Error('Skúška z prehliadača 1')},i*10);Promise.reject(new TypeError('Odmietnutý sľub'));Promise.reject(new TypeError('Failed to fetch'))</script>` }));
  const o = h.waitForResponse((r) => r.url().includes('/chyby')); await h.goto(U + 'skuska-hry'); ok('prehliadač: hlásenie prijaté', (await (await o).json()).ok); await h.close();
  const j = await c.newPage(); await j.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false })); await j.route('**/skuska-hry', (r) => r.fulfill({ contentType: 'text/html', body: `<!doctype html><meta charset=utf-8><script>let T=0;window.requestAnimationFrame=(f)=>{if(T<70000)Promise.resolve().then(()=>f(T+=20))};localStorage.setItem('mytn_detaily','"ultra"')</script><div id=mytn-app data-view=0></div>${kod}` }));
  const w = j.waitForRequest((r) => r.url().includes('/chyby')); await j.goto(U + 'skuska-hry'); await j.bringToFront(); await j.evaluate(() => dispatchEvent(new Event('pagehide'))); const F = JSON.parse((await w).postData()).fps; ok('prehliadač: 50 FPS počas jazdy ' + JSON.stringify(F), Math.round(F.sn * 1000 / F.ms) === 50 && F.q === 'ultra'); await j.close();
}
await g.goto(U + 'wp-login.php'); await c.request.post(U + 'wp-login.php', { form: { log: 'spravca', pwd: 'skuska', testcookie: '1' } });
const f = async (n) => { await g.addStyleTag({ content: '#wpadminbar,#wpfooter,.update-nag{display:none!important}' }); await g.screenshot({ path: `${kam}/${n}.png`, fullPage: true }); };
await g.goto(P); await f('chyby'); await g.locator('td .t').last().click(); await f('chyba'); await g.goto(P + '&plynulost=1'); await f('plynulost');
await g.setViewportSize({ width: 400, height: 850 }); for (const x of ['', '&plynulost=1']) { await g.goto(P + x); ok('na telefóne sa zmestí na šírku' + x, await g.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)); await f('mobil' + (x ? '-plynulost' : '')); }
await b.close(); process.exitCode = zle ? 1 : 0;
