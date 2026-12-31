// Rozhovory s policajtom a so strážnikom bez hry: prejde všetky cesty, ktorými sa dá odpovedať, a skontroluje výsledok aj texty.
// node tools/skusky/rozhovor.mjs          VYPIS=1 vypíše vety
import path from 'node:path';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';
const R = path.resolve(import.meta.dirname, '../..'), von = path.join(mkdtempSync(path.join(tmpdir(), 'rozhovor-')), 'r.mjs');
await esbuild.build({ stdin: { contents: "export * from './src/rec.js'; export * from './src/policia-rozhovor.js'; export { Rozhovor } from './src/drezina-rec.js';", resolveDir: R }, bundle: true, format: 'esm', platform: 'node', outfile: von, logLevel: 'error' });
const { Rec, policajt, kontrolovany, DOVODY, POVAHY, Rozhovor } = await import(pathToFileURL(von)); let zle = 0; const ok = (n, v, x) => { if (!v) zle++; console.log(v ? '  ok ' : '  ZLE', n, v || x === undefined ? '' : JSON.stringify(x)); };
const tik = async () => { for (let i = 0; i < 12; i++) await 0; }, texty = new Set();
/** jeden prechod: ide = poradie volieb; keď dôjdu, vráti panel s ďalšími možnosťami */
async function chod(ide, start) { let O = null; const rec = new Rec({ esc: (s) => String(s).replace(/</g, '&lt;'), volby: { ukaz: (k, o) => { O = o; } } }, 'pol'); let hot, r; const p = start(rec); (p.slub || p).then((x) => { hot = 1; r = x; }); await tik(); for (const i of ide) { O.volby[i].f(); await tik(); } if (O) { texty.add(O.text); O.volby.forEach((v) => texty.add(v.t)); } return { hot, r, O, rec, p }; }
/** všetky cesty do hĺbky n */
async function vsetky(start, n = 9) { const V = []; let hlboko = 0; const dalej = async (ide) => { const q = await chod(ide, start); if (q.hot) { V.push([q.r, q.O]); return; } if (!q.O || !q.O.volby.length) { V.push(['VISÍ', q.O]); return; } if (q.O.volby.length > 6) V.push(['VEĽA MOŽNOSTÍ', null]); if (ide.length >= n) { hlboko++; return; } for (let i = 0; i < q.O.volby.length; i++) if (!/^Späť$/.test(q.O.volby[i].t)) await dalej([...ide, i]); }; await dalej([]); return [V, hlboko]; }
const smie = { napomen: 1, pokuta: [111, 222], preukaz: 1, oddelenie: 1 }; let ciest = 0;
for (const kto of ['cestujuci', 'vodic', 'sprievodca', 'peso']) for (const hrac of [0, 1]) for (const povaha of hrac ? ['slusny'] : POVAHY) for (const ma of [0, 1]) for (const pr of kto === 'vodic' ? [null, { co: 'rychlo', nad: 22 }] : [null]) {
  const [V, h] = await vsetky((rec) => policajt(rec, { kto, hrac, povaha, ma, pr, meno: 'Ján <b>', smie, napis: async () => 'Fajčenie' })), D = V.filter(([r]) => r); ciest += V.length; const n = [kto, hrac ? 'hráč' : povaha, ma ? 'má' : 'nemá', pr ? 'priestupok' : ''].join(' ');
  const dobre = D.every(([r, o]) => !o && ['ok', 'napomen', 'pokuta', 'preukaz', 'oddelenie'].includes(r.co) && (r.co === 'ok' ? !r.dovod && !(!ma || pr) : !!DOVODY[r.dovod]) && (r.co === 'pokuta' ? [111, 222].includes(r.eur) : r.eur === 0) && (r.co !== 'preukaz' || kto === 'vodic')); if (!dobre || h || !D.some(([r]) => r.co === 'pokuta')) ok(n, false, [h, D.find(([r]) => !r.co) || D.slice(0, 3)]);
}
ok(`policajt: ${ciest} ciest`, ciest > 500);
for (const co of ['pokuta', 'preukaz', 'oddelenie']) { const [V] = await vsetky((rec) => kontrolovany(rec, { meno: 'Eva', co, dovod: 'listok', text: '', eur: 111, dokedy: '24 hodín' })), K = [...new Set(V.map(([r]) => r && r.co))].sort().join(); ok('kontrolovaný: ' + co, K === (co === 'oddelenie' ? 'idem,nejdem' : 'namietam,zaplatim'), K); }
{ const q = await chod([], (rec) => kontrolovany(rec, { meno: 'Eva', co: 'oddelenie', dovod: 'listok', cas: 60 })); q.p.krok(59); await tik(); const pred = !!q.O; q.p.krok(2); const r = await q.p.slub; ok('bez odpovede nejde na oddelenie', pred && r && r.co === 'nejdem', r); }
{ const q = await chod([0], (rec) => policajt(rec, { kto: 'cestujuci', meno: 'Eva', smie })); q.rec.zavri(); await tik(); const r = await chod([], (rec) => { const a = policajt(rec, { kto: 'cestujuci', meno: 'A', smie }); policajt(rec, { kto: 'cestujuci', meno: 'B', smie }); return a; }); ok('zavretie zvonka aj nový rozhovor', r.hot && r.r === null && r.O.nadpis === 'B', r.O); }
ok('meno a text sú ošetrené', ![...texty].some((t) => /Ján <b>|<script/.test(t))); ok('bez chýb v textoch', ![...texty].some((t) => /undefined|NaN|\[object|\{|\s\s/.test(t)), [...texty].filter((t) => /undefined|NaN|\[object|\{|\s\s/.test(t)).slice(0, 3));
{ const r = new Rozhovor(0, () => 0.4), prva = r.q.t, i = r.q.v.findIndex((v) => v[1] === 1), t0 = r.t, re = r.q.v[i][2]; r.odpovedz(i); ok('strážnik reaguje na odpoveď', re && r.q.t.startsWith(re) && r.q.t !== prva && r.t > t0, r.q.t); for (let k = 0; k < 125; k++) r.krok(0.1); ok('strážnik si všimne mlčanie', /nepoviete|nenahovoríte/.test(r.q.t), r.q.t); const z = new Rozhovor(0, Math.random, [['Vlastná?', ['Áno.', 1], ['Nie.', -1]]]); z.odpovedz(0); ok('otázky bez vlastnej reakcie', !/undefined/.test(z.q.t), z.q.t); }
if (process.env.VYPIS) console.log([...texty].join('\n')); console.log(zle ? `CHYBY: ${zle}` : 'Rozhovory sú v poriadku.'); process.exit(zle ? 1 : 0);
