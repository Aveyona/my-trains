// Karčiho misie pre dvoch: Karči zastaví, Domino spraví prácu (src/karci.js) proti kódu servera, všetky misie aj variácie. Aj sám Karči a Domino, ktorý nič nerobí.
// node tools/skusky/karci.mjs   (bez prehliadača, pár sekúnd)
import { build } from 'esbuild'; import { spawn } from 'node:child_process'; import { createInterface } from 'node:readline'; import path from 'node:path'; import { pathToFileURL } from 'node:url'; import { readFileSync } from 'node:fs';
// src/zlato.js volá okná hry, tie skúška bez prehliadača nepotrebuje
const BEZ_OKNA = { name: 'bez-okna', setup(b) { b.onResolve({ filter: /./ }, (a) => (a.importer.endsWith('src/zlato.js') && a.path.endsWith('.js') ? { path: a.path, namespace: 'nic' } : null)); b.onLoad({ filter: /./, namespace: 'nic' }, () => ({ contents: 'export const nastavHlavne = () => {}, nastavMisieStanic = () => {}, povolZlato = () => {};' })); } };
const R = path.resolve(import.meta.dirname, '../..'), von = '/tmp/karci-skuska.mjs'; await build({ entryPoints: [path.join(R, 'src/karci.js')], bundle: true, format: 'esm', platform: 'node', plugins: [BEZ_OKNA], outfile: von, logLevel: 'error' });
const { Karci, DOMINO } = await import(pathToFileURL(von)), cti = (f) => JSON.parse(readFileSync(path.join(R, `data/misie-${f}.json`))), KA = cti('karci'), MI = cti('mikulas'), ZV = cti('zvolen'), D = { hlavne: { ...KA.hlavne, ...Object.fromEntries(Object.entries(MI.hlavne).filter(([k]) => k > 'hmik3')), hzvo5: ZV.hlavne.hzvo5 }, bocne: { ...KA.bocne, ...Object.fromEntries(Object.entries(MI.bocne).filter(([k]) => k > 'xmik4')), ...Object.fromEntries(Object.entries(ZV.bocne).filter(([k]) => k.startsWith('xzvo5'))) } }, php = spawn('php', [path.join(R, 'tools/skusky/dvaja-server.php')], { stdio: ['pipe', 'pipe', 'inherit'] }), cak = [];
createInterface({ input: php.stdout }).on('line', (l) => { let j; try { j = JSON.parse(l); } catch { console.log('PHP:', l); return; } cak.shift()(j); });
const srv = (uid, b) => new Promise((r) => { cak.push(r); php.stdin.write(JSON.stringify({ uid, b }) + '\n'); }), pock = () => new Promise((r) => setTimeout(r, 15)); let zle = 0; const ok = (n, v, x) => { if (!v) zle++; console.log(v ? '  ok ' : '  ZLE', n, x === undefined ? '' : JSON.stringify(x)); };
const mk = (uid) => { const o = { p: {}, u: null, K: null }; o.spol = { d: null, druhy: () => ({}), volaj: async (b) => { const r = await srv(uid, b); if (r.chyba) { o.ch = r.chyba; return null; } o.spol.d = r.stav; return r; } }; o.k = new Karci({ S: {}, spol: o.spol, udal: { get u() { return o.u; }, h: { kroky: () => o.K } }, volby: { je: (k) => !!o.p[k], ukaz: (k, q) => { o.p[k] = q; } }, snd: { beep() {}, radio() {} }, toast: (t) => { o.t = t; } }); return o; };
const A = mk(1), B = mk(2), stav = async () => { A.spol.d = (await srv(1, { akcia: 'spr' })).stav; B.spol.d = (await srv(2, { akcia: 'spr' })).stav; };
const pouzite = new Set(); for (const m of Object.values(D.hlavne)) for (const L of [m.bocne, ...m.var.map((v) => v.bocne)]) L.forEach((k) => pouzite.add(k));
ok('každá úloha má text pre Domina aj misiu', [...pouzite].every((k) => DOMINO[k] && D.bocne[k]) && Object.keys(DOMINO).length === pouzite.size && Object.keys(D.bocne).length === pouzite.size, pouzite.size);
ok('tlačidiel je toľko, koľko treba', Object.values(DOMINO).every(([, t, n]) => !Array.isArray(t) || t.length === n));
for (const [id, m] of Object.entries(D.hlavne)) for (let va = 0; va <= m.var.length; va++) {
  const { kroky } = await srv(1, { akcia: 'karci', id, va }); await stav(); A.K = { L: kroky.map((k) => ({ k, s: '' })) }; let cakal = 0, tuk = 0;
  for (const q of A.K.L) {
    q.s = 'ide'; A.u = { k: q.k, kr: q, faza: 'cesta' }; A.k.krok(0.5); B.k.krok(0.5); if (B.p.karci) zle++; A.u.faza = 'stoji'; A.k.krok(0.5); if (A.k.caka()) cakal++; await pock(); await stav();
    for (let n = 0; n < 12; n++) { B.k.krok(0.5); const p = B.p.karci; if (!p || !p.volby[0]) break; p.volby[B.k.hi === B.k.hz && p.volby[1] ? 1 : 0].f(); tuk++; } await pock(); await stav(); A.k.krok(0.5); if (A.k.caka()) zle++; q.s = 'ok'; A.u = null; A.k.krok(0.5);
  }
  ok(`${id} variácia ${va}`, kroky.length === 3 && cakal === 3 && A.spol.d.kar === 7, { kroky, tuk, ch: A.ch || B.ch });
}
await srv(1, { akcia: 'karci', id: 'hkarci1', va: 0 }); await stav(); A.K = { L: [{ k: 'xkar11' }] }; A.u = { k: 'xkar11', kr: A.K.L[0], faza: 'stoji' }; let s = 0; do { A.k.krok(0.5); s += 0.5; } while (A.k.caka() && s < 200); ok('nečinný Domino vlak nezdrží dlho', s > 50 && s < 70, s);
A.spol.d = null; A.k.krok(0.5); ok('sám Karči na nikoho nečaká', !A.k.caka()); php.stdin.end(); console.log(zle ? 'CHYBY: ' + zle : 'bez chýb'); process.exit(zle ? 1 : 0);
