// Web: skúšobný účet kúpi najmenší voľný pozemok pri trati a hneď ho predá, vypíše misie v ponuke. Rozdiel ceny účtu prepadne.
// KOPIA=priečinok s vydanou hrou node tools/skusky/web-pozemok.mjs [1|2] [priečinok]
import { mkdirSync, readFileSync } from 'node:fs';
import { W, cas, prehliadac, hrac } from './web-spojenie.mjs';
import path from 'node:path';
const R = process.env.KOPIA || path.resolve(import.meta.dirname, '../..'), ucet = +process.argv[2] || 1, kam = process.argv[3] || '/tmp/web-pozemok'; mkdirSync(kam, { recursive: true }); let zle = 0;
const ok = (n, v, x = '') => { zle += !v; console.log(v ? 'ok  ' : 'ZLE ', cas(), n, typeof x === 'string' ? x : JSON.stringify(x).slice(0, 700)); };
const b = await prehliadac(), P = await hrac(b, ucet, R), { g, chyby } = P;
try {
  ok('prihlásenie', P.prihl === 200, P.prihl); if (P.prihl !== 200) throw new Error('bez prihlásenia sa ďalej nedá');
  await g.goto(W, { waitUntil: 'domcontentloaded', timeout: 90000 }); await g.waitForFunction('window.MYTN&&MYTN.S&&MYTN.S.ready&&MYTN.online', null, { timeout: 200000 });
  ok('hra sa načítala', 1, await g.evaluate(() => { const H = MYTN_CONFIG.hrac; return [MYTN_CONFIG.version, H.meno, H.profil.uroven, H.profil.peniaze, MYTN_CONFIG.misie.hlavne.length + ' misií']; }));
  await g.evaluate(async () => { window.requestAnimationFrame = () => 0; await MYTN.online.mapaP; await MYTN.online.grafP; });
  console.log('     ponuka', await g.evaluate(() => MYTN_CONFIG.misie.hlavne.map((m) => m.id + ' ' + m.zac).join(', ')));
  const f = (t) => g.evaluate((t) => { const H = MYTN_CONFIG.hrac; return fetch('/wp-json/my-trains/v1/pozemky', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': H.nonce }, body: JSON.stringify(t) }).then(async (q) => [q.status, await q.json().catch(() => ({}))]); }, t);
  const s0 = (await f({ akcia: 'stav' }))[1], T = JSON.parse(readFileSync(R + '/assets/pozemky.json', 'utf8')).p, moje0 = (s0.moje || []).map((q) => q.poz), obs = new Set([...(s0.obsadene || []), ...moje0].map((q) => (q && q.poz) || q));
  console.log('     stav', JSON.stringify(s0).slice(0, 500)); const V = T.filter((q) => !obs.has(q.id) && !q.star).sort((a, b) => a.cena - b.cena); let kup = null, Q;
  for (Q of V.slice(0, 6)) { let k = await f({ akcia: 'kup', poz: Q.id, nazov: 'Skusobne depo', cena: Q.cena }); const c = k[1].data && k[1].data.cena; if (k[0] !== 200 && c) k = await f({ akcia: 'kup', poz: Q.id, nazov: 'Skusobne depo', cena: c }); console.log('     kúpa', Q.id, k[0], JSON.stringify(k[1]).slice(0, 300)); if (k[0] === 200) { kup = k[1]; break; } }
  ok('pozemok je kúpený', !!kup, Q); if (kup) { const s1 = (await f({ akcia: 'stav' }))[1], M = s1.moje.find((q) => q.poz === Q.id); ok('je medzi mojimi pozemkami', !!M, M); const p = await f({ akcia: 'predaj', moj: Q.id, cena: M && (M.vykup ?? M.vyk) }); ok('pozemok je predaný', p[0] === 200, p); const s2 = (await f({ akcia: 'stav' }))[1]; ok('po predaji sú len pôvodné pozemky', JSON.stringify((s2.moje || []).map((q) => q.poz)) === JSON.stringify(moje0), (s2.moje || []).length); }
} catch (e) { ok('beh skúšky', false, String(e.message).slice(0, 300)); }
ok('bez chýb v hre', !chyby.length, [...new Set(chyby)].slice(0, 4)); console.log('požiadaviek', P.web, 'zopakované 502:', P.opak, 'chyby servera:', JSON.stringify(P.zle), zle ? 'nesedí ' + zle : 'všetko sedí'); await b.close(); process.exit(zle ? 1 : 0);
