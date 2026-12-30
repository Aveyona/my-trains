// Spoločné pre skúšky na skutočnom webe z cloudu (web-misie.mjs, web-hermes.mjs): prihlásenie skúšobného účtu, šetrné sťahovanie a opakovanie pri 502 na ceste z cloudu.
// 502 s textom „upstream request failed“ bez hlavičky Server neposiela web (ten je openresty), ale cesta medzi cloudom a webom, preto sa čítanie zopakuje. Kľúč testera pridáva sieť prostredia, skript ho nepozná.
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
export const W = 'https://mytrains.hedlajner.sk/', cas = () => new Date().toLocaleTimeString('sk', { timeZone: 'Europe/Bratislava' }), cakaj = (ms) => new Promise((r) => setTimeout(r, ms));
export const prehliadac = () => chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
/** stránka so skúšobným účtom; kopia = priečinok s rovnakou verziou hry, mapové súbory sa berú z nej */
export async function hrac(b, ucet, kopia, okno = { width: 1280, height: 800 }) {
  const c = await b.newContext({ viewport: okno }), g = await c.newPage(), P = { g, chyby: [], opak: 0, zle: [], web: 0 }; let naraz = 0; g.on('pageerror', (e) => P.chyby.push(String(e.stack || e).slice(0, 300)));
  await c.route((u) => u.host === 'mytrains.hedlajner.sk', async (r) => {
    const q = r.request(), u = new URL(q.url()); if (u.pathname.endsWith('/v1/tester')) return r.continue(); const p = decodeURIComponent(u.pathname).split('/plugins/my-trains/')[1], f = p && path.join(kopia, p);
    if (f && !/\.(js|css|php)$/.test(p) && f.startsWith(kopia + path.sep) && existsSync(f)) return r.fulfill({ path: f });
    while (naraz >= 3) await cakaj(60); naraz++; P.web++; try { for (let i = 0; ; i++) { let o = null; try { o = await r.fetch({ maxRedirects: 0, timeout: 60000 }); } catch (e) { if (i > 3) return await r.abort(); } if (o && (o.status() !== 502 || o.headers().server || i > 3)) { if (o.status() >= 400) P.zle.push(`${cas()} ${o.status()} ${q.method()} ${u.pathname}`); return await r.fulfill({ response: o }); } P.opak++; await cakaj(700 * (i + 1)); } } catch { /* stránka sa medzitým zavrela */ } finally { naraz--; }
  });
  await g.addInitScript(() => { document.hasFocus = () => false; }); await g.goto(W + 'robots.txt');
  for (let i = 0; i < 4 && P.prihl !== 200; i++) { if (i) await cakaj(6000); P.prihl = await g.evaluate(async (ucet) => (await fetch('/wp-json/my-trains/v1/tester', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ucet }) })).status, ucet); if (P.prihl !== 502 && P.prihl !== 200) break; } return P;
}
