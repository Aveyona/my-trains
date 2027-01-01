// Mostík spoločných nastavení My Planes a My Trains (src/planes/most.js) bez prehliadača: node tools/skusky/planes-most.mjs, asi 2 s
const { zapniMost } = await import('../../src/planes/most.js');
let zle = 0; const ok = (n, v, x = '') => { if (!v) zle++; console.log(v ? '  ok ' : '  ZLE', n, x); };
const sklad = (o) => ({ d: { ...o }, getItem(k) { return k in this.d ? this.d[k] : null; }, setItem(k, v) { this.d[k] = String(v); }, removeItem(k) { delete this.d[k]; } });
async function pokus(vlaky, lietadla, odpovie = true) {
  const SV = sklad(vlaky), SL = sklad(lietadla), poc = [], K = ['detaily', 'mob_detaily', 'vol'], P = 'https://mytrains.web.test'; let int = null, cw;
  const okno = { localStorage: SL, addEventListener: (t, f) => { if (t === 'message') poc.push(f); }, setTimeout, clearTimeout, setInterval: (f) => { int = f; }, document: { addEventListener() {}, body: { appendChild(r) { if (!odpovie) return; setTimeout(() => poc.forEach((f) => f({ origin: P, source: cw, data: { t: 'most' } })), 5); } }, createElement: () => ({ contentWindow: cw, setAttribute() {} }) } };
  cw = { postMessage(d, kam) { if (kam !== P) throw new Error('zlý cieľ'); if (d.t === 'daj') { const o = {}; for (const k of K) if (SV.getItem('mytn_' + k) !== null) o[k] = SV.getItem('mytn_' + k); setTimeout(() => poc.forEach((f) => f({ origin: P, source: cw, data: { t: 'mam', o } })), 5); } else if (d.t === 'uloz') for (const k of K) { const v = d.o[k]; if (v === null) SV.removeItem('mytn_' + k); else if (typeof v === 'string') SV.setItem('mytn_' + k, v); } } };
  const pred = zapniMost({ url: P + '/my-planes/most', kluce: K }, okno, SL), t0 = Date.now(); await new Promise((r) => pred(r));
  return { SV, SL, ms: Date.now() - t0, tik: () => int && int(), cudzi: () => poc.forEach((f) => f({ origin: 'https://zly.test', source: cw, data: { t: 'mam', o: { detaily: '"zle"' } } })) };
}
{ const r = await pokus({ mytn_detaily: '"ultra"', mytn_vol: '0.3', mytn_ine: '1' }, { mytn_detaily: '"low"', mytn_mob_detaily: '"low"', mytn_plStroj: '"x"' });
  ok('nastavenia vlakov platia aj v lietadlách ešte pred štartom hry', r.SL.d.mytn_detaily === '"ultra"' && r.SL.d.mytn_vol === '0.3' && r.ms < 500, JSON.stringify(r.SL.d));
  ok('čo majú len lietadlá, dostanú vlaky; ostatné kľúče sa neprenášajú', r.SV.d.mytn_mob_detaily === '"low"' && !('mytn_plStroj' in r.SV.d) && !('mytn_ine' in r.SL.d), JSON.stringify(r.SV.d));
  r.SL.setItem('mytn_detaily', '"full"'); r.tik(); ok('zmena v lietadlách príde do vlakov', r.SV.d.mytn_detaily === '"full"');
  r.cudzi(); ok('cudzia adresa nič nezmení', r.SL.d.mytn_detaily === '"full"'); }
{ const r = await pokus({ mytn_detaily: '"ultra"' }, { mytn_detaily: '"low"' }, false); ok('bez mostíka hra počká najviac 1,5 s a beží s vlastnými nastaveniami', r.ms >= 1400 && r.ms < 2500 && r.SL.d.mytn_detaily === '"low"', r.ms + ' ms'); }
ok('bez nastavenia mostík nie je', zapniMost(null, {}, {}) === null);
if (process.argv[2] === 'prehliadac') { // skutočná stránka mostíka z includes/planes.php a zostavený assets/planes.js v prehliadači na dvoch adresách
  const { createRequire } = await import('node:module'), { execFileSync } = await import('node:child_process'), { readFileSync } = await import('node:fs'), R = new URL('../..', import.meta.url).pathname;
  const { chromium } = createRequire(import.meta.url)('playwright'), T = 'https://mytrains.web.test', L = 'https://myplanes.web.test';
  const most = execFileSync('php', [R + 'tools/skusky/my-planes-domena.php', 'mytrains.web.test', '/my-planes/most', 'nikto', 'mytrains.web.test', 'myplanes.web.test', ''], { env: { ...process.env, CELE: '1' } }).toString();
  const kluce = JSON.parse(/,K=(\[.*?\]);/.exec(most)[1]), b = await chromium.launch({ args: ['--no-sandbox'] }), c = await b.newContext({ ignoreHTTPSErrors: true }), g = await c.newPage(), ch = []; g.on('pageerror', (e) => ch.push(String(e)));
  await c.route('**/*', (r) => { const u = new URL(r.request().url()); if (u.origin === T && u.pathname === '/my-planes/most') return r.fulfill({ contentType: 'text/html', body: most, headers: { 'Content-Security-Policy': 'frame-ancestors ' + L } }); if (u.origin === T) return r.fulfill({ contentType: 'text/html', body: '<!doctype html><title>vlaky</title>' });
    if (u.pathname === '/planes.js') return r.fulfill({ contentType: 'text/javascript', body: readFileSync(R + 'assets/planes.js') }); return r.fulfill({ contentType: 'text/html', body: `<!doctype html><meta charset=utf-8><body><script>window.MYTN_CONFIG=${JSON.stringify({ most: { url: T + '/my-planes/most', kluce } })};</script><script src=/planes.js></script><script>window.T0=performance.now();(window.MYTN_PRED||function(f){f()})(function(){window.STAV={ms:performance.now()-T0,d:localStorage.getItem('mytn_detaily'),t:localStorage.getItem('mytn_tiene')}});</script>` }); });
  await g.goto(T + '/'); await g.evaluate(() => { localStorage.setItem('mytn_detaily', '"ultra"'); localStorage.setItem('mytn_tiene', '"norm"'); localStorage.setItem('mytn_tajne', '"x"'); });
  await g.goto(L + '/'); await g.waitForFunction('window.STAV', null, { timeout: 5000 }); const s = await g.evaluate(() => STAV);
  ok('v prehliadači: lietadlá prevezmú nastavenia vlakov pred štartom', s.d === '"ultra"' && s.t === '"norm"' && s.ms < 1400 && await g.evaluate(() => localStorage.getItem('mytn_tajne')) === null, JSON.stringify(s));
  await g.evaluate(() => { localStorage.setItem('mytn_detaily', '"low"'); localStorage.setItem('mytn_hladke', 'true'); }); await g.waitForTimeout(3600); await g.goto(T + '/');
  ok('v prehliadači: zmena v lietadlách je aj vo vlakoch', await g.evaluate(() => localStorage.getItem('mytn_detaily') + localStorage.getItem('mytn_hladke')) === '"low"true'); ok('bez chýb v prehliadači', !ch.length, ch); await b.close();
}
console.log(zle ? zle + ' chýb' : 'všetko v poriadku'); process.exit(zle ? 1 : 0);
