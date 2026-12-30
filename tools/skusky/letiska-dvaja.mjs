// Misia Hmla nad Tatrami od pozvánky po odmenu: dva prehliadače s prihlásenými hráčmi na skutočnom WordPresse. Rušňovodič h2 letisko nemá, Košice vlastní taxikár h3.
// SKUSKA=letiska-dvaja.mjs python3 -I tools/skusky/server-hra.py /priečinok/s/wordpressom [priečinok na snímky]   (treba zostavenú hru a internet kvôli mape)
// Nehody sa v skúške nevyšetrujú, inak by zavinená zrážka misiu ukončila. Taxík sa pred stanicu prenesie a server dostane skorší začiatok jazdy, vlak ide celú cestu so zrýchleným časom podľa návodu. KRATKO=1 vlak prenesie k poslednej stanici.
import { createRequire } from 'node:module';
import { execFileSync, execFile } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
const { chromium } = createRequire(import.meta.url)('playwright'), [, , U, OBR] = process.argv, WP = process.env.WPD, PX = process.env.HTTPS_PROXY, CACHE = '/tmp/chodci-mapa'; mkdirSync(CACHE, { recursive: true });
const sql = (q) => execFileSync('mariadb', ['-uskuska', '-pskuska', '-N', 'skuska', '-e', q]).toString().trim(), php = (k) => execFileSync('php', ['-r', `$_SERVER['HTTP_HOST']='x';require $argv[1].'/wp-load.php';global $wpdb;$t=(int)round(microtime(true)*1000);${k}`, WP]).toString().trim();
let zle = 0; const ok = (n, v, x) => { zle += !v; console.log(Math.round(performance.now() / 1000) + ' s', v ? ' ok ' : ' ZLE', n, x === undefined ? '' : JSON.stringify(x).slice(0, 700)); };
php('mytn_profil_zaloz(3);mytn_na_ucet(3,9000000,"spravca","x");$s=mytn_vycvik(3);$s["ok"]=time()*1000;update_user_meta(3,MYTN_VY_KURZY["r"][1],wp_slash(wp_json_encode($s)));$wpdb->insert(mytn_let_tab(),array("letisko"=>"kosice","user_id"=>3,"cas"=>$t,"plat"=>1600000));echo $wpdb->last_error;');
ok('letisko má len taxikár', sql('SELECT user_id FROM wp_mytn_letiska') === '3', sql('SELECT * FROM wp_mytn_letiska'));
const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), ...(PX ? { proxy: { server: PX, bypass: '127.0.0.1' } } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), P = {};
const otvor = async (u) => {
  const g = await (await b.newContext({ viewport: { width: 900, height: 560 } })).newPage(); g.on('pageerror', (e) => { if (/wp-(login|admin)/.test(String(e.stack))) return; zle++; console.log('CHYBA h' + u, String(e.stack || e).slice(0, 600)); });
  g.on('response', async (r) => { const q = r.request(), k = decodeURIComponent(r.url()).match(/v1\/(\w+)/); if (q.method() !== 'POST' || !k) return; let a = {}; try { a = JSON.parse(q.postData() || '{}'); } catch { return; } if (r.status() >= 400) console.log('  odpoveď', u, k[1], a.akcia, r.status(), (await r.text().catch(() => '')).slice(0, 300)); if (a.akcia) P[u + a.akcia] = await r.json().catch(() => null); });
  await g.route(/openfreemap|mapterhorn/, async (r) => { const l = r.request().url(), f = CACHE + '/' + l.replace(/\W+/g, '_'); if (!existsSync(f)) await new Promise((k) => execFile('curl', ['-sfL', '-m', '40', '--retry', '2', '-o', f, l], () => k())); try { await r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*', 'content-type': /planet$/.test(l) ? 'application/json' : 'application/octet-stream' }, body: await readFile(f) }); } catch { await r.fulfill({ status: 404, headers: { 'access-control-allow-origin': '*' }, body: '' }).catch(() => 0); } });
  await g.addInitScript(() => { document.hasFocus = () => false; }); await g.goto(U + 'wp-login.php'); await g.fill('#user_login', 'h' + u); await g.fill('#user_pass', 'skuska'); await Promise.all([g.waitForNavigation(), g.click('#wp-submit')]);
  await g.goto(U + 'trains/', { waitUntil: 'domcontentloaded' }); await g.waitForFunction('window.MYTN&&MYTN.S.ready&&MYTN.graf&&MYTN.online&&MYTN.online.m&&MYTN.online.graf', null, { timeout: 180000 }); await g.evaluate(() => { const h = document.querySelector('.mt-help'); if (h) h.hidden = true; window.requestAnimationFrame = () => 0; MYTN.stop = true; });
  g.setDefaultTimeout(120000); return g;
};
const A = await otvor(2), B = await otvor(3), sync = (g) => g.evaluate(async () => { const O = MYTN.online; for (let i = 0; i < 60 && O.bezi; i++) await new Promise((r) => setTimeout(r, 100)); await O.sync().catch((e) => String(e)); });
const pockaj = async (g, f, n = 40, a = null, s = 1) => { for (let i = 0; i < n; i++) { if (await g.evaluate(f, a)) return true; if (s && i % 4 === 0) await sync(g); await g.evaluate(() => { for (let k = 0; k < 6; k++) MYTN.step(0.05); }); await g.waitForTimeout(150); } return false; };
const panel = (g) => g.evaluate(() => { const e = document.querySelector('.mt-spol'); return e && !e.hidden ? e.innerText.replace(/\s+/g, ' ') : ''; }), toast = (g) => g.evaluate(() => (document.querySelector('.mt-toast') || {}).textContent), klik = (g, t) => g.evaluate((t) => { const e = [...document.querySelectorAll('.mt-volby [data-i], .mt-spol [data-s], .mt-radio button')].find((q) => q.textContent.includes(t)); if (e) e.click(); return !!e; }, t);
const foto = async (g, n) => { if (!OBR) return; await g.evaluate(() => { const e = document.getElementById('mytn-nac'); if (e) e.style.display = 'none'; for (let i = 0; i < 3; i++) { MYTN.step(0.02); MYTN.draw(); } }); await g.screenshot({ path: `${OBR}/${n}.png` }); };
/** ponuka hlet4 v Košiciach, vráti chybu alebo '' */
const spusti = () => A.evaluate(async () => {
  const M = MYTN, O = M.online, st = O.st.findIndex((s) => s.name === 'Košice'); O.h.sel.st = st; await O.h.dostan(st); const k = O.h.karta(); await O.vstup(k); O.vy = { ...(O.vy || {}), st }; O.vyKresli(k); let q = null; for (let i = 0; i < 60 && !q; i++) { O.vy.V = null; O.vy.M = null; O.vyKresli(k); q = O.vy.V.tu.find((x) => x.vl && x.vl.id === 'hlet4'); } if (!q) return 'v ponuke nie je'; 
  await O.vyStart(document.createElement('button'), { ...q, zac: O.vy.st, pridel: 1 }); for (let i = 0; i < 150 && !(O.cp && M.S.run && M.S.online); i++) await new Promise((r) => setTimeout(r, 100)); return O.cp && O.cp.misia ? '' : 'nezačala sa: ' + (document.querySelector('.mt-toast') || {}).textContent;
});
const E0 = () => sql('SELECT user_id, peniaze, xp FROM wp_mytn_profil WHERE user_id IN (2,3) ORDER BY user_id').split('\n').map((l) => l.split('\t').map(Number));
ok('sám ju nespustí', /ponuke nie je|taxikára/.test(await spusti()), await toast(A));
for (const g of [A, B]) { await g.evaluate(() => MYTN.cestStart(MYTN.net.stations.findIndex((s) => s.name === 'Košice'), 0)); await sync(g); await sync(g); } await sync(B);
await B.evaluate(() => MYTN.spol.pozvi(2, 'taxikar', 1)); ok('pozvánka prišla rušňovodičovi', await pockaj(A, () => !!document.querySelector('.mt-radio .ok')), await A.evaluate(() => (document.querySelector('.mt-radio') || {}).innerText)); await A.evaluate(() => document.querySelector('.mt-radio .ok').click());
ok('dvojica vznikla', await pockaj(A, () => !!MYTN.spol.d) && await pockaj(B, () => !!MYTN.spol.d), [await A.evaluate(() => MYTN.spol.d), await panel(B)]);
await A.waitForTimeout(1500); const ch = await spusti(); ok('rušňovodič spustil misiu', !ch, ch || await panel(A)); if (ch) { await b.close(); process.exit(1); }
await A.evaluate(() => { if (MYTN.S.start) MYTN.start.zrus(); MYTN.start.preskoc(); MYTN.skBrzdy.h.zap = () => false; MYTN.nasl.stalo = () => {}; }); await sync(A);
ok('taxikár vidí, že má ísť na letisko', await pockaj(B, () => MYTN.spol.d && MYTN.spol.d.lid && !MYTN.spol.d.let && [...document.querySelectorAll('.mt-spol [data-s]')].some((q) => /taxíkom/.test(q.textContent))), [await panel(B), await toast(B)]); await foto(B, '1-taxikar');
/** rušeň podľa riadka „Teraz“, s = sekúnd hry; vráti stav */
await A.evaluate(() => {
  const M = MYTN, S = M.S, X = { t: performance.now(), d: Date.now(), n: 0, nav: [], y: '', huk: 0 }; window.JAZDA = async (s, kon) => {
    const O = M.online, pn = performance.now, dn = Date.now, realne = pn.bind(performance), T0 = realne(); X.t = Math.max(X.t, realne()); X.d = Math.max(X.d, dn()); performance.now = () => X.t; Date.now = () => X.d;
    try { for (let i = 0; i < s * 10 && O.cp && !(O.cp.misia && O.cp.misia.koniec) && realne() - T0 < 40000; i++) {
      X.n++; X.t += 100; X.d += 100; M.step(0.1); if (X.n % 50 === 0) { M.net.load(M.center.x, M.center.z, 6000, () => 0).catch(() => {}); } if (X.n % 50 === 0 || (O.cp && O.cp.hotovo)) await new Promise((r) => setTimeout(r, 3)); if (X.n % 5 || !O.cp) continue;
      O.tNv = 0; O.navodKresli(); const E = O.panel.querySelector('[data-nv] .teraz'), x = E ? E.innerText : '', y = x.replace(/[\d,:]+( k?m)?/g, '#'); if (y !== X.y) { X.y = y; X.nav.push(x); }
      const A = M.act, k = Math.abs(S.v) * 3.6, lim = +(x.match(/ajviac (\d+)/) || [0, 0])[1]; if (/\(D\)/.test(x)) { A.horn(); X.huk = 15; } else if (X.huk && !--X.huk) A.horn(false);
      if (/Prepni smer/.test(x)) A.rev(); else if (/\(X\)/.test(x)) A.emerg(); else if (/\(S\)/.test(x)) { if (X.n % 10 === 0 && (S.power || S.brake < 6 || (k < 6 && S.brake < 10 && /^Zastav/.test(x)) || k > (lim ? lim + 6 : 40))) A.down(); if (S.power) S.power = Math.max(0, S.power - 3); } else if (/\(W\)/.test(x)) { if (X.n % 10 === 0) A.up(); } else if (lim) { if (S.brake > 0.5) A.up(); else if (k < lim * 0.75 && S.power < 8 && X.n % 10 === 0) A.up(); else if (k > lim - 1 && S.power) A.down(); }
    } } finally { performance.now = pn; Date.now = dn; }
    return { i: O.cp ? O.cp.i : -1, z: O.cp ? O.cp.body.length : 0, hot: !O.cp || !!O.cp.hotovo, v: Math.round(Math.abs(S.v) * 3.6), nav: X.nav.slice(-3), km: +((O.cp && O.cp.prejdene || 0) / 1000).toFixed(1) };
  };
});
const x0 = await A.evaluate(() => [MYTN.S.x, MYTN.S.z]); let s = await A.evaluate(() => JAZDA(90)); ok('vlak bez cestujúcich neodíde', s.v === 0 && s.i <= 1, [s, await panel(A)]);
ok('tlačidlo taxíka', await klik(B, 'taxíkom')); ok('taxikár sedí v taxíku pri letisku', await pockaj(B, () => !!(MYTN.peso.auto && MYTN.peso.auto.m && MYTN.letJ.r && MYTN.letJ.J), 400), [P['3jazda'] && P['3jazda'].min, await toast(B)]); await foto(B, '2-letisko');
await sync(B); ok('kým ide taxík, príchod server neuzná', await B.evaluate(() => MYTN.letJ.h.api({ akcia: 'ciel', narazy: 0, brzdy: 0 }).then(() => false, (e) => e.message)));
php('$j=mytn_lej_meta(3,"mytn_let_jazda");$j["od"]-=600000;mytn_lej_uloz(3,"mytn_let_jazda",$j);'); const pl0 = +sql("SELECT plan FROM wp_mytn_misie WHERE user_id = 2 AND stav = 'ide'"), e0 = E0();
await B.evaluate(() => { const j = MYTN.peso.auto, k = j.koncovy; Object.assign(j.T, { x: k[0], z: k[1], v: 0 }); }); ok('cestujúci sú pri vlaku', await pockaj(B, () => /na stanici/.test((document.querySelector('.mt-volby') || {}).innerText || ''), 400), [P['3ciel'], await toast(B)]);
ok('majiteľ letiska dostal 250 €', E0()[1][1] - e0[1][1] === 250, [e0, E0()]); ok('čakanie na taxík sa posunulo v pláne', +sql("SELECT plan FROM wp_mytn_misie WHERE user_id = 2 AND stav = 'ide'") > pl0);
ok('rušňovodič sa dozvie, že môže ísť', await pockaj(A, () => MYTN.spol.d && MYTN.spol.d.let), [await panel(A), await toast(A)]);
await sync(A); await klik(B, 'Nastúpiť'); ok('taxikár sedí vo vlaku', await pockaj(B, () => MYTN.S.sleduj === 2 || (document.querySelector('.mt-spol') || {}).hidden, 120), [await B.evaluate(() => [MYTN.S.sleduj, MYTN.peso.vo && 1, MYTN.online.hraci.map((q) => [q.id, q.vek])]), await panel(B), await toast(B)]); await foto(B, '3-vo-vlaku');
s = await A.evaluate(() => JAZDA(240)); ok('vlak odišiel zo stanice', s.i >= 1 && s.nav.length > 0 && (s.v > 0 || s.i > 1), s); await sync(A); await pockaj(B, () => false, 8); ok('taxikár sa vezie ďalej', await B.evaluate(() => MYTN.S.sleduj === 2), [await panel(B), await toast(B)]);
sql("UPDATE wp_mytn_misie SET start = LEAST(1798375199000, start - 7200000) WHERE user_id = 2 AND stav = 'ide'"); const T = Date.now(); let pi = -1;
while (!s.hot && Date.now() - T < 2400000) { s = await A.evaluate(() => JAZDA(600)); if (s.i !== pi) { pi = s.i; console.log(Math.round(performance.now() / 1000) + ' s', `  zastávka ${s.i}/${s.z}, ${s.v} km/h`, s.nav.at(-1)); } await sync(A); await sync(B); }
ok('vlak došiel do Popradu', s.hot, s); for (let i = 0; i < 40 && !P['2hotovo']; i++) { await A.evaluate(() => { for (let k = 0; k < 20; k++) MYTN.step(0.05); }); await A.waitForTimeout(500); }
const r = P['2hotovo'] || {}, e1 = E0(); ok('odmena rušňovodiča', r.peniaze > 0 && !r.nezap, { eur: r.peniaze, xp: r.xp, nezap: r.nezap, spol: r.spol, code: r.message }); ok('taxikár dostal odmenu tiež', e1[1][1] - e0[1][1] >= 250 + (r.peniaze || 1) * 0.99, [e0, e1]); ok('misia je zapísaná obom', /hlet4/.test(php('echo get_user_meta(2,"mytn_let_hotove",true);')) && /hlet4/.test(php('echo get_user_meta(3,"mytn_let_hotove",true);')));
await sync(B); await pockaj(B, () => false, 6); console.log('karta A:', await A.evaluate(() => (document.querySelector('.mt-card, .mt-karta') || document.body).innerText.replace(/\s+/g, ' ').slice(0, 500))); console.log('panel B:', await panel(B), '|', await toast(B)); await foto(A, '4-karta'); await foto(B, '5-koniec-taxikar');
console.log(zle ? 'chýb: ' + zle : 'bez chýb'); await b.close(); process.exit(zle ? 1 : 0);
