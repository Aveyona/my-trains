// Oblaky v lete, vlastnosti mapy, vlna a rotor bez prehliadača: node tools/skusky/planes-pocasie-mapa-vlastnosti.mjs (sekunda)
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { OBLAKY_DRUHY, druhOblaku } from '../../src/planes/oblaky-druhy.js';
import { kusy, stupPod } from '../../src/planes/oblaky-let.js';
import { MapaPocasia } from '../../src/planes/pocasie-mapa.js';
import { Vlastnosti, POVRCHY, VRSTVY } from '../../src/planes/mapa-vlastnosti.js';
import { Vzduch, staly } from '../../src/vzduch.js';
const R = path.resolve(import.meta.dirname, '../..'); let zle = 0; const ok = (n, v, x) => { if (!v) zle++; console.log(v ? 'ok  ' : 'ZLE ', n, x === undefined ? '' : JSON.stringify(x).slice(0, 300)); };
const subor = async (u) => { try { const b = await readFile(path.join(R, u)); return new Response(b); } catch { return new Response('', { status: 404 }); } };
// druhy
ok('desať druhov, každý má účinok a krytie', OBLAKY_DRUHY.length === 10 && OBLAKY_DRUHY.every((d) => d.uc && d.a > 0 && druhOblaku(d.q) === d));
for (const d of OBLAKY_DRUHY) { const P = kusy(d.q, { r: d.vzor.r, v: d.vzor.vrch - d.vzor.dno, mn: d.vzor.mn / 100, s: 7 }), P2 = kusy(d.q, { r: d.vzor.r, v: d.vzor.vrch - d.vzor.dno, mn: d.vzor.mn / 100, s: 7 }); ok(`${d.n}: kusy do 30, rovnaké pre všetkých, bez chýb`, P.length > 2 && P.length <= 30 && JSON.stringify(P) === JSON.stringify(P2) && P.every((p) => p.length === 11 && p.every(Number.isFinite)), P.length); }
ok('menej oblakov pri menšom množstve', kusy(9, { r: 8000, v: 400, mn: 0.3, s: 2 }).length < kusy(9, { r: 8000, v: 400, mn: 1, s: 2 }).length);
// účinok na let
const P0 = [193300000, 491100000], ob = (q, o = {}) => ({ k: 'a', t: 'oblak', p: P0, q, r: 1500, dno: 1800, vrch: 2600, kr: 90, mn: 100, od: 0, do: 24, ...o }), M = (o) => new MapaPocasia({ z: { rezim: 'vlastne', ter: 100, od: 0, do: 24, obl: 20, dno: 2400, vid: 40, dazd: 0, vie: [[180, 2], [180, 3], [180, 4], [180, 5]] }, o });
const cu = ob(0, { r: 500 }); ok('pod kopou to nesie až po jej spodok, nad ňou nie', stupPod(cu, 50, 1500, 600) > 1 && stupPod(cu, 50, 1950, 600) === 0 && stupPod(cu, 50, 650, 600) < 0.1 && stupPod(cu, 480, 1500, 600) < 0.2, [stupPod(cu, 50, 1500, 600), stupPod(cu, 50, 1790, 600)]);
ok('búrkový oblak nasáva až do vrchu a je silnejší', M([ob(2, { vrch: 8000 })]).up(19.33, 49.11, 3000, 600, 12, 0) > 4);
ok('riasa let nemení', M([ob(3, { dno: 8000, vrch: 8600 })]).up(19.33, 49.11, 1500, 600, 12, 0) === 0);
const st = (q, o) => M([ob(q, o)]).stav(19.33, 49.11, 12);
ok('riasa skoro netieni, dažďová sloha tieni úplne a prší z nej', st(3).tien < 0.1 && st(8).tien > 0.85 && st(8).dazd > 0.4 && st(8).vid < 15 && st(0).dazd === 0, [st(3), st(8)]);
ok('strop termiky dáva len nízky oblak', st(3, { dno: 8000, vrch: 8600 }).dno === 2400 && st(9, { dno: 1500, vrch: 1900 }).dno === 1500);
ok('búrkový oblak prší a hádže', st(2).dazd > 0.9 && st(2).turb > 0.7);
// vlastnosti mapy
const V = new Vlastnosti({ url: 'assets/termika/', fetch: subor }); await V.nacitaj(19.5, 49.1); const mara = V.bod(19.50, 49.105), les = V.bod(19.33, 49.14), pole = V.bod(19.42, 49.075);
ok('index sedí s modulom', JSON.stringify(V.meta.vrstvy) === JSON.stringify(VRSTVY) && V.meta.povrchy.length === POVRCHY.length && V.meta.povrchy.every((p, i) => p.id === POVRCHY[i].id && p.ohrev === POVRCHY[i].ohrev));
ok('Liptovská Mara je voda bez ohrevu a bez prúdov', mara && mara.povrch === 0 && mara.ohrev < 30 && mara.spust === 0, mara);
ok('les na Choči hreje menej než pole v doline', les && pole && les.ohrev < pole.ohrev, [les, pole]);
V.upravy = [{ t: 'uprava', p: [195000000, 491050000], r: 800, vr: 0, h: 180 }, { t: 'uprava', p: [193300000, 491400000], r: 800, vr: 2, h: 5 }];
ok('ručná oprava prekryje vrstvu', V.bod(19.50, 49.105).ohrev === 180 && V.bod(19.33, 49.14).povrch === 5 && V.bod(19.42, 49.075).ohrev === pole.ohrev, [V.bod(19.50, 49.105), V.bod(19.33, 49.14)]);
ok('mimo Slovenska a nenačítané je null', V.bod(10, 40) === null && V.bod(21.9, 48.6) === null);
// vlna
const A = new Vzduch({ url: 'assets/vietor/', fetch: subor }); await A.nacitaj(19.33, 49.0); await A.nacitaj(19.33, 49.2); A.profil = staly(0, 11); let naj = -9, najm = 9, kde = 0;
for (let la = 49.12; la > 48.98; la -= 0.002) { const w = A.vlna(19.33, la, 1500, 600, 1); if (w > naj) { naj = w; kde = la; } najm = Math.min(najm, w); }
ok('severný vietor 11 m/s robí za Chočskými vrchmi vlnu: pásy stúpania aj klesania', naj > 0.5 && najm < -0.3, { naj, kde, najm });
ok('bez stability a pri slabom vetre vlna nie je', A.vlna(19.33, kde, 1500, 600, 0) === 0 && (A.profil = staly(0, 4), A.vlna(19.33, kde, 1500, 600, 1)) === 0);
A.profil = staly(0, 11); ok('pri zemi vlna necítiť', Math.abs(A.vlna(19.33, kde, 60, 600, 1)) < 0.01);
let rot = 0; for (let la = 49.125; la > 49.09; la -= 0.001) rot = Math.max(rot, A.vzduch(19.33, la, 80, 900).t); ok('v závetrí Choča je pri severnom vetre rotor', rot > 0.3, rot);
process.exit(zle ? 1 : 0);
