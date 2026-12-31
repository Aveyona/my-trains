// Výmena programu servera premávky naostro, len na tomto počítači: beží starý program, web mu pošle nové údaje, program sa vymení a vráti späť.
// node tools/skusky/server-vymena.mjs <starý program> <nový program> <priečinok so starými údajmi> [priečinok s novými, inak assets]
// V priečinku sú grafikon.json, trate.json, zastavenia.json a index.json (assets/siet/index.json) z príslušného vydania. Kľúč je vymyslený, web ani skutočný server sa nepoužije.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { spawn } from 'node:child_process';
import WebSocket from 'ws';
const R = path.resolve(import.meta.dirname, '../..'), [STARY, NOVY, UD0, UD1] = process.argv.slice(2), DATA = fs.mkdtempSync(path.join(os.tmpdir(), 'vymena-')), KLUC = crypto.randomBytes(24).toString('hex'), PORT = 18096, U = `http://127.0.0.1:${PORT}`;
let zle = 0; const ok = (a, s) => { console.log((a ? 'OK  ' : 'ZLE ') + s); if (!a) zle++; }, spi = (t) => new Promise((r) => setTimeout(r, t)), md = (b) => crypto.createHash('md5').update(b).digest('hex');
/** údaje a odtlačok rovnako ako includes/server.php */
const udaje = (d) => { const c = (n) => fs.readFileSync(d ? path.join(d, n) : path.join(R, 'assets', n === 'index.json' ? 'siet/index.json' : n)), [g, t, z] = ['grafikon.json', 'trate.json', 'zastavenia.json'].map(c), st = JSON.parse(c('index.json')).st.map((q) => q.slice(0, 3)), hash = md(md(g) + md(t) + md(z)).slice(0, 16); return { hash, st, telo: zlib.gzipSync(`{"hash":"${hash}","stanice":${JSON.stringify(st)},"grafikon":${g},"trate":${t},"zastavenia":${z}}`) }; };
const A = udaje(UD0), B = udaje(UD1); console.log('odtlačok starých údajov', A.hash, ', nových', B.hash);
let P = null, prog = '', kody = [], bezi = true, log = ''; const spusti = () => { P = spawn(process.execPath, [prog], { env: { ...process.env, DATA, PORT, PREMAVKA_KLUC: KLUC, NODE_NO_WARNINGS: '1' } }); for (const s of [P.stdout, P.stderr]) s.on('data', (b) => { log += b; }); const p = P; p.on('exit', (k) => { kody.push(k); if (bezi && P === p) setTimeout(spusti, 300); /* strážca reštartuje, ako na serveri */ }); };
const zmen = async (c) => { bezi = false; if (P) { const p = P; await new Promise((r) => { p.on('exit', r); p.kill('SIGTERM'); }); } prog = c; bezi = true; spusti(); return stav(); };
const stav = async (dobre = (q) => q.ver) => { for (let k = 0; k < 120; k++) { try { const q = await (await fetch(U + '/vlaky/stav.json')).json(); if (dobre(q)) return q; } catch { /* ešte nebeží */ } await spi(250); } return {}; };
const posli = async (c, telo) => { const t = Math.floor(Date.now() / 1000), b = Buffer.from(telo); const r = await fetch(U + '/vlaky' + c, { method: 'POST', body: b, headers: { 'x-premavka-cas': String(t), 'x-premavka-podpis': crypto.createHmac('sha256', KLUC).update(t + '.').update(b).digest('hex') } }); return r.json(); };
const web = (h) => posli('/web', JSON.stringify({ hash: h, dis: 1, disi: [1], mena: [[1, 'Skúška']], hav: [], vozne: [], odt: [], zas: [], hraci: [], pocet: 0 }));
/** hra výpravcu: vypraví vlak a vráti odpoveď servera */
const hra = (P0, D = { druh: 'n', dovod: 'nak', text: '' }) => new Promise((r, zl) => { const w = new WebSocket(U.replace('http', 'ws') + '/vlaky/ws'), k = setTimeout(() => zl(new Error('hra nedostala odpoveď')), 15000), t = '1.' + (Math.floor(Date.now() / 1000) + 900), o = {}; w.on('open', () => w.send(JSON.stringify({ k: 'prihlas', t: t + '.' + crypto.createHmac('sha256', KLUC).update('hrac.' + t).digest('hex') }))); w.on('message', (b) => { const d = JSON.parse(b); if (d.k === 'cele') o.cele = d; if (d.k === 'prihlaseny') { if (!P0) { clearTimeout(k); w.close(); r(o); } else w.send(JSON.stringify({ k: 'vyp', kom: 'vyprav', P: P0, ...D })); } if (d.k === 'vyprav') { clearTimeout(k); w.close(); r({ ...o, ...d }); } }); w.on('error', zl); });
const S = (n, X = B) => X.st.findIndex((q) => q[0] === n), T = (a, b, co) => [{ st: S(a), a: 'n', co }, { st: S(b), a: 'v', co }], Lm = T('Varín', 'Ružomberok', 'štrk'), Nm = T('Liptovský Hrádok', 'Ružomberok', 'štiepky');
try {
  let q = await zmen(STARY); const v0 = q.ver; await posli('/data', A.telo); q = await stav((x) => x.hash === A.hash && x.vlakov > 0); ok(q.vlakov > 0, `1. program ${q.ver} so starými údajmi: vlakov ${q.vlakov}, ide ${q.ide}`); await web(A.hash);
  // web má nové vydanie, program je ešte starý
  let r = await web(B.hash); ok(r.data === true, '2. nové vydanie na webe, starý program: vypýta si údaje'); const p0 = kody.length; await posli('/data', B.telo); q = await stav((x) => x.hash === B.hash && x.vlakov > 0); await spi(1500); ok(q.hash === B.hash && q.vlakov > 0 && kody.length === p0 + 1 && kody.at(-1) === 0, `   prijal ich, raz sa sám reštartoval a jazdí: ${q.ver}, vlakov ${q.vlakov}, ide ${q.ide}`); r = await web(B.hash); ok(r.ok && !r.data, '   údaje si znova nepýta');
  let h = await hra(Lm); ok(h.id && h.cele.hash === B.hash, '   hra sa pripojí a vlak z doterajšieho miesta nakládky sa vypraví' + (h.t ? ': ' + h.t : '')); const moj = h.id; h = await hra(Nm); console.log('   vlak z nového miesta nakládky (píla Liptovský Hrádok):', h.id ? 'vypravený' : 'odmietnutý: ' + h.t); const starNove = !!h.id; await spi(11000);
  // výmena programu
  const hist = (await stav()).historia; q = await zmen(NOVY); q = await stav((x) => x.vlakov > 0); ok(q.ver !== v0 && q.hash === B.hash && q.vlakov > 0 && q.historia >= hist, `3. nový program ${q.ver} nad tým istým priečinkom údajov: vlakov ${q.vlakov}, ide ${q.ide}, história ${hist} → ${q.historia}`); r = await web(B.hash); ok(r.ok && !r.data, '   údaje si nepýta'); h = await hra(); ok(h.cele.vl[moj], '   vlak mimo grafikonu, ktorý už išiel, ostal'); h = await hra(Nm); ok(h.id, '   vlak z nového miesta nakládky sa vypraví' + (h.t ? ': ' + h.t : '')); const n2 = h.id; const p1 = (await stav()).ide; await spi(11000);
  // návrat
  q = await zmen(STARY); q = await stav((x) => x.vlakov > 0); ok(q.ver === v0 && q.hash === B.hash && q.vlakov > 0, `4. návrat na ${q.ver}: vlakov ${q.vlakov}, ide ${q.ide} (predtým ${p1})`); h = await hra(); ok(h.cele.vl[moj] && h.cele.vl[n2], '   vypravené vlaky ostali aj po návrate');
  // nový program skôr než vydanie hry, a návrat hry
  await posli('/data', A.telo); await stav((x) => x.hash === A.hash); q = await zmen(NOVY); q = await stav((x) => x.vlakov > 0); ok(q.hash === A.hash && q.vlakov > 0, `5. nový program so starými údajmi: vlakov ${q.vlakov}, ide ${q.ide}`); r = await web(A.hash); ok(r.ok && !r.data, '   údaje si nepýta'); r = await web(B.hash); await posli('/data', B.telo); q = await stav((x) => x.hash === B.hash && x.vlakov > 0); ok(r.data && q.ver !== v0 && q.vlakov > 0, '   potom prijme aj nové vydanie');
  // prázdny priečinok
  ok(!kody.some((k) => k) && !/PÁD|chyba /.test(log), 'žiadny pád ani chyba v zázname, ukončení ' + kody.length); console.log(starNove ? 'Starý program pozná aj nové miesta nakládky.' : 'Pozor: starý program nové miesta nakládky odmieta, kým sa nevymení.');
} catch (e) { ok(false, e.stack); console.log(log.slice(-1500)); } finally { bezi = false; if (P) P.kill('SIGTERM'); await spi(500); fs.rmSync(DATA, { recursive: true, force: true }); }
console.log(zle ? 'CHYBY: ' + zle : 'bez chýb'); process.exit(zle ? 1 : 0);
