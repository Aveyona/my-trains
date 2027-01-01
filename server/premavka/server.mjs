// Server premávky My Trains: beží stále, počíta všetky vlaky podľa cestovného poriadku a pamätá si, čo sa na trati stalo.
// Vlastný výpočet je spoločný s hrou (src/grafikon.js). Web posiela podpísaný stav nehôd, vozňov, zásahov a vlakov hráčov (includes/server.php),
// hry dostávajú časy vlakov cez WebSocket. Stav sa ukladá na disk, po reštarte sa pokračuje.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { WebSocketServer } from 'ws';
import { Grafikon } from '../../src/grafikon.js';
import { stranka } from './stranka.mjs';
import { VlakyNaTrati } from './vlaky.mjs';
import { Zive } from './zive.mjs';
import { VlastneVlaky } from './vlastne.mjs';

const VER = '1.16.1', DATA = process.env.DATA || '/data', KLUC = process.env.PREMAVKA_KLUC || '', PORT = +(process.env.PORT || 8096), POVOD = (process.env.POVOD || 'https://hedlajner.sk,https://mytrains.hedlajner.sk').split(',');
const DEN = 864e5, F = (n) => path.join(DATA, n), citaj = (n, v) => { try { return JSON.parse(fs.readFileSync(F(n), 'utf8')); } catch { return v; } }, zapis = (n, d) => { fs.writeFileSync(F(n) + '.tmp', typeof d === 'string' ? d : JSON.stringify(d)); fs.renameSync(F(n) + '.tmp', F(n)); }, log = (...a) => console.log(new Date().toISOString().slice(0, 19), ...a);

/** denné zálohy stavu a histórie v DATA/zalohy; keď je stav.json poškodený, použije sa najnovšia */
function zoZalohy() { try { for (const n of fs.readdirSync(F('zalohy')).filter((q) => q.startsWith('stav-')).sort().reverse()) { const d = citaj('zalohy/' + n, null); if (d) { console.log('stav zo zálohy', n); return d; } } } catch { /* prvé spustenie */ } return {}; }
function zaloha() { const d = new Date().toISOString().slice(0, 10), Z = F('zalohy'); try { fs.mkdirSync(Z, { recursive: true }); if (fs.existsSync(path.join(Z, `stav-${d}.json`))) return; for (const [a, b] of [['stav.json', `stav-${d}.json`], ['historia.jsonl', `historia-${d}.jsonl`]]) if (fs.existsSync(F(a))) fs.copyFileSync(F(a), path.join(Z, b)); for (const t of ['stav-', 'historia-']) for (const n of fs.readdirSync(Z).filter((q) => q.startsWith(t)).sort().slice(0, -DNI)) fs.unlinkSync(path.join(Z, n)); log('denná záloha', d); } catch (e) { log('záloha zlyhala', e.message); } }
// ---------------------------------------------------------------- údaje a uložený stav
const D = citaj('grafikon.json', null), X = citaj('trate.json', null), ZS = citaj('zastavenia.json', null), ST = citaj('stanice.json', []), DNI = 14, HASH = (citaj('hash.json', {}) || {}).hash || '', st0 = citaj('stav.json', null) || zoZalohy(); let G = null, start = Date.now();
const S = { hav: st0.hav || [], odt: st0.odt || [], zas: st0.zas || [], vozne: st0.vozne || [], mesk: new Set(st0.mesk || []), web: st0.web || 0, zapnuty: st0.zapnuty || Date.now() }; let ziv = [], HIST = [];
if (D && X) { G = new Grafikon(D); G.trate = X; G.hav = S.hav; G.odt = S.odt; if (st0.hash === HASH) for (const [k, t] of st0.odis || []) G.odis.set(k, t); if (st0.hash === HASH) for (const [k, d] of st0.zdr || []) G.zdr.set(k, d); if (st0.hash === HASH) for (const q of st0.vlastne || []) if (q && q.Z && q.Z.length > 1) G.vlastne.set(q.id, q); /* skôr, než sa zahodia odchody neznámych vlakov */ G.dnes(); if (st0.hash === HASH && Date.now() - (st0.t || 0) < 9e5) { G.tR = st0.t; G.tRV = G.V; } G.zmena = true; G.zasahy(S.zas); G.krok(); log('vlakov dnes', G.V.length, 'obnovených odchodov', G.odis.size); } else log('čakám na cestovný poriadok z webu');
try { HIST = fs.readFileSync(F('historia.jsonl'), 'utf8').split('\n').filter(Boolean).map((r) => JSON.parse(r)).filter((u) => u.t > Date.now() - 30 * DEN).slice(-8000); zapis('historia.jsonl', HIST.map((u) => JSON.stringify(u) + '\n').join('')); } catch { /* prvé spustenie */ }
const uloz = () => { if (G) zapis('stav.json', { t: Date.now(), hash: HASH, odis: [...G.odis], hav: S.hav, odt: S.odt, zas: [...G.zas].map(([id, z]) => [id, z, 0]), vozne: S.vozne, mesk: [...S.mesk], vyh: [...zivo.K.V], vlastne: vlastne ? vlastne.zoznam() : [], vn: vlastne ? vlastne.n : 0, zdr: [...G.zdr], web: S.web, zapnuty: S.zapnuty }); };

/** zapíše udalosť do pamäte trate a pošle ju hrám */
function udalost(typ, text, u = {}) { const q = { t: Date.now(), typ, text, ...u }; HIST.push(q); if (HIST.length > 8500) HIST.splice(0, 500); fs.appendFile(F('historia.jsonl'), JSON.stringify(q) + '\n', () => {}); posli({ k: 'udalost', u: q }); log(typ, text); }
const meno = (i) => (ST[i] ? ST[i][0] : ''), kde = (x, y) => { let n = -1, m = 1e9; ST.forEach((s, i) => { const d = Math.hypot((s[1] / 1e7 - x) * 73.2, (s[2] / 1e7 - y) * 111.2); if (d < m) { m = d; n = i; } }); return n < 0 ? 'na trati' : (m < 1.2 ? 'v stanici ' : 'pri stanici ') + meno(n); };

// ---------------------------------------------------------------- stav z webu
const PRACE = ['požiar je uhasený', 'vraky sú odtiahnuté', 'koľaj je opravená'];
function zWebu(d) {
  const now = Date.now(), prve = !S.web; S.web = now; for (const h of d.hav || []) {
    const i = S.hav.findIndex((q) => q.id === h.id), b = S.hav[i], n = b ? { ...b, ...h, hraci: h.hraci && h.hraci.length ? h.hraci : b.hraci } : h, cis = [...(n.hraci || []).map((u) => u.cislo), ...(n.ai ? [n.ai.cislo] : [])].filter(Boolean), miesto = { x: n.x, y: n.y, id: 'h' + h.id }; if (i < 0) S.hav.push(n); else S.hav[i] = n; if (!n.x) continue;
    if (!b && !prve && h.koniec > now) udalost('nehoda', `Nehoda ${kde(n.x, n.y)}: ${cis.join(' a ') || 'dva vlaky'}. Trať je zablokovaná.`, miesto); if (b && (n.prace || 0) > (b.prace || 0) && n.prace < 3) udalost('praca', `Nehoda ${kde(n.x, n.y)}: ${PRACE[n.prace - 1]}.`, miesto);
    if (b && n.koniec < now + 1000 && b.koniec > n.koniec) { udalost('otvorene', `Trať ${kde(n.x, n.y)} je po nehode opäť prejazdná.`, miesto); n.ozn = 1; }
  }
  if (Array.isArray(d.vozne)) { const mam = new Map(S.vozne.map((v) => [v.id, v])), nove = new Set(d.vozne.map((v) => v.id)); if (!prve) { for (const v of d.vozne) if (!mam.has(v.id)) udalost('vozne', `Odstavené vozne ${kde(v.x, v.y)}: ${v.voz.length}.`, { x: v.x, y: v.y, id: 'v' + v.id }); for (const v of S.vozne) if (!nove.has(v.id)) udalost('odtiahnute', `Vozne ${kde(v.x, v.y)} niekto odtiahol.`, { x: v.x, y: v.y, id: 'v' + v.id }); } S.vozne = d.vozne; }
  for (const [id, cas] of d.odt || []) if (!S.odt.some((q) => q[0] === id)) { S.odt.push([id, cas]); const T = G.vlak(id), p = T && G.poloha(T, cas - 1000); const st = (Array.isArray(d.stiah) ? d.stiah : []).includes(id); if (T && !prve) udalost('odtiahnute', st ? `Vlak ${T.cislo} stiahol z trate správca${p ? ', končí ' + kde(p.x, p.y) : ''}.` : `Vlak ${T.cislo} odtiahol hráč${p ? ' ' + kde(p.x, p.y) : ''}.`, p ? { x: +p.x.toFixed(5), y: +p.y.toFixed(5), gvd: id } : { gvd: id }); }
  ziv = (d.hraci || []).map((q) => ({ gvd: q[0], gi: q[1], vs: q[2], x: q[3], y: q[4], t: now })); hracov = d.pocet || 0; G.zasahy((d.zas || []).filter(([id, z]) => JSON.stringify(G.zas.get(id)) !== JSON.stringify(z))); G.hav = S.hav; G.odt = S.odt; zivo.K.vypravca(Array.isArray(d.disi) ? d.disi : d.dis); if (vlastne) { for (const [i, m] of Array.isArray(d.mena) ? d.mena.slice(0, 50) : []) vlastne.mena.set(+i, String(m)); } zivo.K.smieGvd = Array.isArray(d.gvdspr) ? new Set(d.gvdspr.map(Number)) : null; { const o = JSON.stringify([(d.vozne || []).map((v) => [v.id, v.voz.length]), (d.hav || []).map((h) => [h.id, h.prace, h.koniec]), (d.odt || []).length, d.zas || []]); if (o !== obsah) { if (obsah) zivo.obnov(); obsah = o; } } const k = JSON.stringify([S.hav.map((h) => [h.id, h.koniec]), S.odt.length]); if (k !== klucStavu) { klucStavu = k; G.zmena = true; } krok();
}
let obsah = '', podpisCiest = '', klucStavu = '', hracov = 0;

// ---------------------------------------------------------------- slučka
let posl = new Map(), tR = 0; const VT = G ? new VlakyNaTrati(G, X, ZS) : null, vlastne = G ? new VlastneVlaky({ G, X, D, meno, VT, posli, udalost, kde: (i) => (ST[i] ? { x: +(ST[i][1] / 1e7).toFixed(5), y: +(ST[i][2] / 1e7).toFixed(5) } : null) }, st0.hash === HASH ? st0.vlastne : [], st0.vn) : null;
function krok() {
  if (!G) return; const now = Date.now(), Z = new Map(); for (const q of ziv) { if (now - q.t > 25000) continue; const T = G.vlak(q.gvd); if (!T || !T.Z[q.gi]) continue; const s = ST[T.Z[q.gi].st]; if (s) Z.set(q.gvd, { i: q.gi, stoji: !!q.vs, este: Math.max(20000, Math.hypot((s[1] / 1e7 - q.x) * 73200, (s[2] / 1e7 - q.y) * 111200) / 20 * 1000) }); } G.ziv = Z; const mali = (G.hraciNaTrati || []).length; const NT = zivo.naTrati(); VT.zdrz(NT, now); G.hraciNaTrati = VT.obsadene(NT, now); const pod = NT.map((h) => h.id + ':' + h.n).join(); if (pod !== podpisCiest || (mali && !G.hraciNaTrati.length)) { podpisCiest = pod; G.zmena = true; } G.krok(now); if (G.tR === tR) return; tR = G.tR; rozdiel(now);
  for (const h of S.hav) if (!h.ozn && h.x && h.koniec < now && h.koniec > now - 6e4) { h.ozn = 1; udalost('otvorene', `Trať ${kde(h.x, h.y)} je po nehode opäť prejazdná.`, { x: h.x, y: h.y, id: 'h' + h.id }); }
}
function rozdiel(now) {
  const n = new Map(), zm = {}; let c = 0; for (const T of G.V) { const o = G.odchylky(T), j = o ? JSON.stringify(o) : ''; if (j) n.set(T.id, j); if ((posl.get(T.id) || '') !== j) { zm[T.id] = o; c++; }
    if (o && !S.mesk.has(T.id) && T.S[0].od <= now) { const k = T.S.findIndex((q) => q.pr > now); if (k > 0 && T.S[k].pr < 8e15 && T.S[k].pr - T.Z[k].pr >= 15 * 60000) { S.mesk.add(T.id); const z = Object.entries(G.zas.get(T.id) || {}).filter(([i, d]) => +i < k && d > 0), p = G.poloha(T, now), pr = T.S.slice(0, k + 1).map((q) => q.cak).filter(Boolean).pop(); udalost('meskanie', z.some(([, d]) => d >= 7200) ? `Vlak ${T.cislo} podržal výpravca${p ? ' ' + kde(p.x, p.y) : ''}.` : `Vlak ${T.cislo} mešká ${Math.round((T.S[k].pr - T.Z[k].pr) / 60000)} min${z.length ? ', zdržal ho výpravca' : pr ? ', dôvod: ' + (pr === 'havária na trati' ? 'nehoda na trati' : 'čakal na ' + pr) : ''}.`, p ? { x: +p.x.toFixed(5), y: +p.y.toFixed(5), gvd: T.id } : { gvd: T.id }); } } }
  posl = n; if (c) posli({ k: 'zmena', t: now, V: zm });
}
const cele = () => ({ k: 'cele', vl: vlastne ? Object.fromEntries(vlastne.zoznam().map((q) => [q.id, q])) : {}, t: Date.now(), ver: VER, hash: HASH, V: Object.fromEntries([...posl].map(([id, j]) => [id, JSON.parse(j)])), hist: HIST.filter((u) => u.t > Date.now() - DEN).slice(-150) });
setInterval(krok, 1000); setInterval(() => { if (vlastne) vlastne.uprac(); }, 20000); setTimeout(zaloha, 30000); setInterval(zaloha, 36e5); setInterval(uloz, 10000); setInterval(() => posli({ k: 'tik', t: Date.now() }), 6000);
setInterval(() => { const t = Date.now(); S.hav = S.hav.filter((h) => h.koniec > t - 30 * 36e5); S.odt = S.odt.filter((q) => q[1] > t - 30 * 36e5); if (G) { S.mesk = new Set([...S.mesk].filter((id) => G.M.has(id))); G.hav = S.hav; G.odt = S.odt; } }, 6e5);

// ---------------------------------------------------------------- HTTP a WebSocket
const telo = (q, max) => new Promise((ok, zle) => { const K = []; let n = 0; q.on('data', (b) => { n += b.length; if (n > max) { zle(new Error('priveľa údajov')); q.destroy(); } else K.push(b); }); q.on('end', () => ok(Buffer.concat(K))); q.on('error', zle); });
const podpis = (q, b) => { const t = +(q.headers['x-premavka-cas'] || 0), p = String(q.headers['x-premavka-podpis'] || ''), o = crypto.createHmac('sha256', KLUC).update(t + '.').update(b).digest('hex'); return KLUC.length > 30 && Math.abs(Date.now() / 1000 - t) < 180 && p.length === o.length && crypto.timingSafeEqual(Buffer.from(p), Buffer.from(o)); };
function stav() {
  const now = Date.now(); let ide = 0, stoji = 0, mesk = 0, caka = 0; if (G) for (const T of G.V) { const p = G.poloha(T, now); if (!p) continue; if (p.stoji || !p.v) stoji++; else ide++; const C = T.S && T.S[p.i]; if (C && C.pr - T.Z[p.i].pr > 3e5) mesk++; if (T.S && T.S[p.i] && T.S[p.i].cak && p.stoji) caka++; }
  return { ver: VER, hash: HASH, bezi: Math.round((now - start) / 1000), pamatOd: S.zapnuty, pamat: Math.round(process.memoryUsage().rss / 1048576), web: S.web ? Math.round((now - S.web) / 1000) : -1, spojeni: wss.clients.size, zivo: zivo.H.size, cesty: zivo.K.H.size, cakaju: zivo.K.caka(), zdrzane: G ? [...G.zdr.values()].filter((d) => d.some((q) => q.on)).length : 0, vyhybky: zivo.K.V.size, hracov, vlakov: ide + stoji, ide, stoji, meska: mesk, caka, nehody: S.hav.filter((h) => h.koniec > now).length, vozne: S.vozne.length, historia: HIST.length };
}
const srv = http.createServer(async (q, r) => {
  const u = new URL(q.url, 'http://x'), c = u.pathname.replace(/^\/vlaky/, '') || '/', po = q.headers.origin, von = (s, t, d) => { r.writeHead(s, { 'Content-Type': t + '; charset=utf-8', 'Cache-Control': 'no-store', ...(po && POVOD.includes(po) ? { 'Access-Control-Allow-Origin': po, Vary: 'Origin' } : {}) }); r.end(d); }, js = (s, d) => von(s, 'application/json', JSON.stringify(d));
  try {
    if (q.method === 'GET') { if (c === '/') return von(200, 'text/html', stranka(stav(), HIST.slice(-60).reverse())); if (c === '/stav.json') return js(200, stav()); if (c === '/historia.json') { const od = +(u.searchParams.get('od') || Date.now() - DEN); return js(200, HIST.filter((h) => h.t > od).slice(-Math.max(1, Math.min(3000, +(u.searchParams.get('n') || 500))))); } if (c === '/zdravie') return js(G && Date.now() - tR < 120000 ? 200 : 503, { ok: !!G }); return js(404, {}); }
    if (q.method !== 'POST' || (c !== '/web' && c !== '/data')) return js(404, {}); const b = await telo(q, c === '/data' ? 6e6 : 2e6); if (!podpis(q, b)) return js(403, { chyba: 'podpis' });
    if (c === '/data') { const d = JSON.parse(zlib.gunzipSync(b, { maxOutputLength: 3e7 }).toString()); if (!d.grafikon || !d.trate || !d.stanice) return js(400, {}); zapis('grafikon.json', d.grafikon); zapis('trate.json', d.trate); zapis('zastavenia.json', d.zastavenia || null); zapis('stanice.json', d.stanice); zapis('hash.json', { hash: String(d.hash) }); uloz(); js(200, { ok: true }); log('nový cestovný poriadok, reštart'); return setTimeout(() => process.exit(0), 400); }
    const d = JSON.parse(b.toString()); if (!G || d.hash !== HASH) return js(200, { data: true }); zWebu(d); return js(200, { ok: true, ...(fs.existsSync(F('zastavenia.json')) ? {} : { data: true }) /* staršia verzia ich neukladala, web ich pošle raz */, viac: 1 /* vie viac výpravcov naraz */, vlastne: vlastne ? vlastne.preWeb() : [] });
  } catch (e) { log('chyba', e.message); if (!r.headersSent) js(400, { chyba: 'požiadavka' }); }
});
const zivo = new Zive(KLUC, st0.hash === HASH ? st0.vyh : [], () => VT, () => vlastne), wss = new WebSocketServer({ noServer: true, maxPayload: 8192, perMessageDeflate: { threshold: 1024 } });
/** adresa hráča od Caddy; jedna adresa smie mať naraz najviac 25 spojení */
const ip = (q) => String(q.headers['x-forwarded-for'] || '').split(',').pop().trim() || q.socket.remoteAddress, zIP = (q) => { const a = ip(q); let n = 0; for (const w of wss.clients) if (w.ip === a) n++; return n; };
srv.on('upgrade', (q, s, h) => { const c = q.url.split('?')[0].replace(/^\/vlaky/, ''); if (c !== '/ws' || (q.headers.origin && !POVOD.includes(q.headers.origin)) || wss.clients.size > 500 || zIP(q) >= 25) { log('odmietnuté spojenie', String(q.headers.origin).slice(0, 80), c.slice(0, 40)); return s.destroy(); } wss.handleUpgrade(q, s, h, (w) => { w.zije = true; w.ip = ip(q); w.on('pong', () => { w.zije = true; }); w.on('error', () => {}); zivo.pridaj(w); w.send(JSON.stringify(cele())); }); });
setInterval(() => { for (const w of wss.clients) { if (!w.zije) { w.terminate(); continue; } w.zije = false; w.ping(); } }, 30000);
function posli(d) { if (typeof wss === 'undefined' || !wss.clients.size) return; const t = JSON.stringify(d); for (const w of wss.clients) if (w.readyState === 1 && w.bufferedAmount < 4e6) w.send(t); }
for (const z of ['SIGTERM', 'SIGINT']) process.on(z, () => { uloz(); process.exit(0); });
process.on('uncaughtException', (e) => { log('PÁD', e.stack); try { uloz(); } catch { /* nič */ } process.exit(1); });
srv.listen(PORT, () => log('premávka', VER, 'port', PORT)); krok();
