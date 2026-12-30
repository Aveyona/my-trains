// Obrázky stránky Vlastníctvo z WordPressu, ktorý pripravil vlastnictvo.py. Spúšťa ho vlastnictvo.py.
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
const { chromium } = createRequire(import.meta.url)('playwright'), [, , U, kam] = process.argv; await mkdir(kam, { recursive: true });
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox'] }), c = await b.newContext({ viewport: { width: 1360, height: 900 }, deviceScaleFactor: 2 }), g = await c.newPage(); let zle = 0;
await g.goto(U + 'wp-login.php'); await c.request.post(U + 'wp-login.php', { form: { log: 'spravca', pwd: 'skuska', testcookie: '1' } });
const P = U + 'wp-admin/admin.php?page=my-trains-vlastnictvo', f = async (n) => { await g.addStyleTag({ content: '#wpadminbar,#wpfooter,.update-nag{display:none!important}' }); await g.screenshot({ path: `${kam}/${n}.png`, fullPage: true }); };
await g.goto(P); await f('zoznam'); await g.goto(P + '&depo=1'); await f('depo'); await g.click('text=Previesť na iného hráča'); await g.selectOption('[name=komu]', { label: 'Rýchly Jožo' }); await g.fill('[name=text]', 'Dohodli ste sa na výmene'); await f('prevod'); await g.click('text=Pokračovať'); await f('potvrdit');
const pod = (await g.goto(P + '&podiely=1'), await g.locator('text=Podiely v staniciach').count()); if (pod) { await f('podiely'); await g.locator('text=Odobrať').first().click(); await g.fill('[name=text]', 'Skúška'); await g.click('text=Pokračovať'); await f('podiely-potvrdit'); }
const syp = (await g.goto(P + '&sypky=1'), await g.locator('.nav-tab-active', { hasText: 'Sýpky' }).count()); if (syp) { if (await g.locator('a[href*=jazdy]').count()) await g.locator('a[href*=jazdy]').first().click(); await f('sypky'); }
const kus = []; for (const [k, t] of [['bane', 'Bane'], ['farmy', 'Farmy']]) { await g.goto(P + `&${k}=1`); if (await g.locator('.nav-tab-active', { hasText: t }).count()) { kus.push([k, `&${k}=1`]); await f(k); } }
await g.setViewportSize({ width: 400, height: 850 }); for (const [n, x] of [['zoznam', ''], ['depo', '&depo=1'], ['prevod', '&depo=1&co=prevod'], ...(pod ? [['podiely', '&podiely=1']] : []), ...(syp ? [['sypky', '&sypky=1']] : []), ...kus]) { await g.goto(P + x); const v = await g.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1); if (!v) zle++; console.log(v ? 'ok   ' : 'ZLE  ', n + ': na telefóne sa zmestí na šírku'); await f(n + '-mobil'); }
await b.close(); process.exitCode = zle ? 1 : 0;
