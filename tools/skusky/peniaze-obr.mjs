// Obrázky k herným peniazom z WordPressu, ktorý pripravil peniaze.py: administrácia a hra prihláseného hráča. Spúšťa ho peniaze.py.
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
const { chromium } = createRequire(import.meta.url)('playwright'), [, , U, kam] = process.argv; await mkdir(kam, { recursive: true });
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let zle = 0; const ok = (n, v) => { if (!v) zle++; console.log(v ? 'ok   ' : 'ZLE  ', n); };
const kto = async (meno, vp) => { const c = await b.newContext({ viewport: vp, deviceScaleFactor: 2 }), g = await c.newPage(); await g.goto(U + 'wp-login.php'); await c.request.post(U + 'wp-login.php', { form: { log: meno, pwd: 'skuska', testcookie: '1' } }); return g; };
const adm = async () => {
  const g = await kto('spravca', { width: 1360, height: 900 }), p = 'wp-admin/admin.php?page=my-trains', f = async (n) => { await g.addStyleTag({ content: '#wpadminbar,#wpfooter,.update-nag{display:none!important}' }); await g.screenshot({ path: `${kam}/${n}.png`, fullPage: true }); };
  await g.goto(U + p + '-statistika&fin=1'); await f('financie'); await g.goto(U + p + '-statistika&hrac=2'); await f('hrac');
  await g.goto(U + p + '-peniaze&hrac=7'); await g.fill('[name=text]', 'Na opravu vozidiel, nech môžeš znova jazdiť'); await f('poslat'); await g.click('text=Pokračovať'); await f('potvrdit'); await g.dblclick('.pe-b .button-primary'); await g.waitForSelector('.notice-success'); await f('odoslane');
  await g.setViewportSize({ width: 400, height: 850 }); for (const [n, x] of [['financie', '-statistika&fin=1'], ['hrac', '-statistika&hrac=2'], ['poslat', '-peniaze']]) { await g.goto(U + p + x); ok(n + ': na telefóne sa zmestí na šírku', await g.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)); await f(n + '-mobil'); }
};
const hra = async (n, vp, meno) => {
  const g = await kto(meno, vp), chyby = []; g.on('pageerror', (e) => chyby.push(String(e.stack || e).slice(0, 300)));
  await g.goto(U + ('trains/')); await g.waitForFunction('window.MYTN&&MYTN.S.ready', null, { timeout: 90000, polling: 300 }); await g.evaluate(() => { window.requestAnimationFrame = () => 0; document.getElementById('mytn-nac')?.remove(); }); await g.waitForFunction(() => document.querySelector('.mt-rv:not([hidden]) .rv-st'), null, { timeout: 30000, polling: 300 }); ok(n + ': oznam o peniazoch', (await g.textContent('.mt-rv')).includes('100 000')); await g.screenshot({ path: `${kam}/oznam-${n}.png` });
  await g.evaluate(() => { document.querySelector('.mt-rv').hidden = true; }); if (n === 'mobil') await g.locator('section.on .spat').click().catch(() => 0); await g.locator('[data-m=karta]').click(); await g.locator('[data-tab=sta]').click(); await g.waitForSelector('.kpo'); await g.addStyleTag({ content: '.mt-karta .mt-card{max-height:none!important;overflow:visible!important}.mt-karta{position:absolute!important;height:auto!important;bottom:auto!important}' }); await g.setViewportSize({ width: vp.width, height: 1900 }); await g.locator('.mt-card:has(.kpo)').screenshot({ path: `${kam}/karta-${n}.png` }); ok(n + ': bez chýb v hre', !chyby.length); if (chyby.length) console.log(chyby);
};
await Promise.all([adm(), hra('pc', { width: 1280, height: 800 }, 'h2'), hra('mobil', { width: 390, height: 844 }, 'h4')]); await b.close(); process.exitCode = zle ? 1 : 0;
