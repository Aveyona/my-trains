// Dvaja skúšobní hráči naraz v herni v Ružomberku na skutočnom webe, bez 3D okna hry (len volania servera v rytme hry: poloha každé 2 s, spojenie každé 3 s, stôl každých 5 s). Vidia sa, obaja stavia 10 € v tom istom kole a kolo sa vytočí (jedno trvá asi 40 s). Počíta odpovede podľa kódu, hlavne 502.
// SEVER=metre od nástupišťa na sever (1.0.0 z nástupišťa nepustí, server vidí Korytničku; stačí 95). SEVER=0 skúša vstup z nástupišťa.
// KOPIA=priečinok s vydanou hrou node tools/skusky/web-herna.mjs [sekúnd v herni]
import { W, cas, cakaj, prehliadac, hrac } from './web-spojenie.mjs';
const S = +process.argv[2] || 100, LAT = 49.082249 + (process.env.SEVER || 0) / 111200, LON = 19.30989; let zle = 0; const ok = (n, v, x = '') => { zle += !v; console.log(v ? 'ok  ' : 'ZLE ', cas(), n, typeof x === 'string' ? x : JSON.stringify(x).slice(0, 700)); }, b = await prehliadac(), H = [];
for (const u of [1, 2]) {
  const P = await hrac(b, u, process.env.KOPIA), { g } = P; H.push(P); P.kody = {}; P.ms = []; ok('prihlásenie ' + u, P.prihl === 200, P.prihl);
  await g.route(/\.(js|css)(\?|$)/, (r) => r.abort()); /* hra sa nespúšťa */
  const t = await (await g.goto(W, { waitUntil: 'commit', timeout: 60000 })).text(), url = (k) => (t.match(new RegExp(`"${k}":"([^"]+)"`)) || ['', ''])[1].replace(/\\/g, ''), nonce = url('nonce'), sync = url('sync'), herna = sync.replace(/sync(?=$|[?&])/, 'herna');
  const vol = (ad, d) => g.evaluate(async ([ad, n, d]) => { const t = performance.now(), r = await fetch(ad, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': n }, body: JSON.stringify(d) }), j = await r.json().catch(() => ({})); return { s: r.status, j, t: performance.now() - t }; }, [ad, nonce, d]).then((r) => { const k = (ad === sync ? 'spojenie ' : d.akcia + ' ') + r.s; P.kody[k] = (P.kody[k] || 0) + 1; P.ms.push(r.t); return r; });
  P.sync = (d) => vol(sync, d || { rezim: 'mapa', ja: null, vez: { k: 'n', rola: 'cestujuci', p: [LON, LAT, 0.81] }, auto: null, od: 0, poslat: [], zv: 0, zt: 0 }); P.h = (akcia, d = {}) => vol(herna, { akcia, ...d });
}
for (const [i, P] of H.entries()) { await P.sync(); const r = await P.h('vstup'); ok('vstup ' + (i + 1), r.s === 200, [r.s, r.j.message, r.j.peniaze ?? r.j.zvysok]); P.kto = r.j; if (r.s !== 200) { for (const Q of H) await Q.sync({ koniec: 1, opustil: 1 }); await b.close(); process.exit(1); } }
const kon = Date.now() + S * 1000, vid = [0, 0], stavky = [[], []], vysl = new Map(); let bezi = 1;
const kazdych = async (ms, f) => { while (bezi) { const t = Date.now(); await f().catch((e) => ok('volanie', false, String(e.message).slice(0, 200))); await cakaj(Math.max(50, ms - (Date.now() - t))); } };
const ulohy = H.flatMap((P, i) => [
  kazdych(2000, async () => { const x = Math.round(Math.random() * 100), r = await P.h('kde', { m: 'i', s: 0, p: [[x, 0, -200, 0]] }); if (r.s === 200) vid[i] = Math.max(vid[i], (r.j.h || []).length); }),
  kazdych(3000, () => P.sync()),
  kazdych(5000, async () => { const r = await P.h('stav'); if (r.s !== 200) return; const c = r.j; if (c.cislo !== null && c.cislo !== undefined) vysl.set(c.kolo, c.cislo); if (!stavky[i].some((q) => q[0] === c.kolo) && stavky[i].length < 3 && c.cislo === null) { const q = await P.h('stavka', { kolo: c.kolo, stavky: { [i ? 'cierna' : 'cervena']: 10 } }); if (q.s === 200) stavky[i].push([c.kolo, q.j.stol.length]); else console.log('    ', cas(), 'stávka', i + 1, q.s, q.j.message); } P.posl = c; }),
]);
while (Date.now() < kon) await cakaj(500); bezi = 0; await Promise.all(ulohy); await cakaj(20000); const po = []; for (const P of H) po.push((await P.h('stav')).j);
ok('hráči sa vidia', vid.every((n) => n > 0), vid); ok('obaja stavili aspoň dvakrát', stavky.every((q) => q.length >= 2), stavky); ok('spolu v tom istom kole pri stole', stavky[0].some((q) => stavky[1].some((r) => r[0] === q[0]) && Math.max(q[1], (stavky[1].find((r) => r[0] === q[0]) || [0, 0])[1]) >= 2), [...vysl]); console.log('     stôl po hre', JSON.stringify(po.map((q) => ({ peniaze: q.peniaze, zvysok: q.zvysok, hist: (q.hist || []).slice(0, 8) }))));
for (const [i, P] of H.entries()) { await P.h('odchod', { von: 1 }); await P.sync({ koniec: 1, opustil: 1 }); const M = P.ms.sort((a, c) => a - c); ok('hráč ' + (i + 1) + ' bez 5xx', !Object.keys(P.kody).some((k) => +k.slice(-3) >= 500) && !P.opak, { kody: P.kody, zopakovane502: P.opak, stredna_ms: Math.round(M[M.length >> 1]), najdlhsia_ms: Math.round(M.at(-1)) }); }
console.log(zle ? 'nesedí ' + zle : 'všetko sedí'); await b.close(); process.exit(zle ? 1 : 0);
