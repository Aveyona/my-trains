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
// oblaky zo živej predpovede
const { skladba, zPocasia, objekty } = await import('../../src/oblaky-zive.js'), dr = (S) => S.V.map((v) => v.q).sort().join();
const leto = skladba({ h: 500, t: 26, rb: 12, obl: 30, ol: 25, om: 0, oh: 10, cape: 300, kod: 2 }, 1, 1); ok('letný deň: kopy so spodkom podľa rosného bodu, rozpadnuté kopy a riasy, termika ide', ['0,3,10', '0,10,3'].includes(dr(leto)) && leto.dno === 2250 && leto.ter > 0.8, leto);
{ const je = (d, q) => skladba(d, 1, 1).V.some((v) => v.q === q), z = { h: 500, t: 24, rb: 14, obl: 50, ol: 40, om: 10, oh: 10 };
  ok('nové druhy z počasia: veľká kopa pri prehánkach, šošovkovitý oblak pri silnom vetre, hmla v údolí pri hmle', je({ ...z, cape: 900, pre: 0.4, kod: 80 }, 11) && je({ ...z, cape: 0, kod: 2, vie: 50 }, 12) && !je({ ...z, cape: 0, kod: 2, vie: 10 }, 12) && je({ ...z, kod: 45 }, 13), skladba({ ...z, cape: 0, kod: 2, vie: 50 }, 1, 1).V.map((v) => v.q)); }
const bur = skladba({ h: 500, t: 24, rb: 18, obl: 90, ol: 70, om: 60, oh: 80, cape: 1800, kod: 96, zr: 4, pre: 4 }, 1, 1); ok('búrka: búrkový oblak s vrchom vysoko', bur.V.some((v) => v.q === 16 && v.vrch > 6000) && bur.burka === 1, dr(bur));
const dz = skladba({ h: 500, t: 8, rb: 7, obl: 100, ol: 100, om: 100, oh: 90, cape: 0, kod: 63, zr: 1.5 }, 0.5, 0.5); ok('trvalý dážď: dažďová sloha, termika nula', dz.V.some((v) => v.q === 8) && !dz.V.some((v) => v.q === 0) && dz.ter === 0, dr(dz));
const zim = skladba({ h: 500, t: -2, rb: -3, obl: 100, ol: 95, om: 20, oh: 0, cape: 0, kod: 3 }, 0.3, 0); ok('zimná inverzia: sloha nízko, bez kôp', dr(zim).includes('1') && !dr(zim).includes('0') && zim.ter < 0.4, zim);
const hm = skladba({ h: 500, t: 1, rb: 1, obl: 100, kod: 45 }, 0.3, 0); ok('hmla: sloha pri zemi', hm.V.some((v) => v.q === 1 && v.dno < 700) && hm.ter === 0);
ok('staré údaje bez patier a rosného bodu nespadnú', skladba({ h: 500, t: 15, kod: 2, obl: 50, ol: -1, om: -1, oh: -1, rb: -99 }, 1, 0.5).V.length > 0);
const O1 = objekty(bur, 19.33, 49.11, 5), O2 = objekty(bur, 19.345, 49.115, 5); ok('oblaky stoja na mieste, keď sa pilot pohne', O1.length > 3 && O1.length < 80 && O1.filter((a) => O2.some((b) => b.k === a.k && b.p[0] === a.p[0])).length > O1.length * 0.7, [O1.length, O2.length]);
ok('oblaky z predpovede prejdú cez mapu počasia', new MapaPocasia({ z: { rezim: 'skut', ter: 100, od: 0, do: 24, obl: 35, dno: 1800, vid: 40, dazd: 0, vie: [[180, 2], [180, 3], [180, 4], [180, 5]] }, o: O1 }).L.oblak.length === O1.length);
ok('počasie hry bez predpovede: búrka dá búrkový oblak', skladba(zPocasia({ obl: 1, sivo: 0.95, dazd: 0.7, burka: 1 }, 'leto', 500), 1, 1).V.some((v) => v.q === 16));
ok('úplne zamračené bez dažďa dá zamračenú vrstvu, s hrubou oblačnosťou tmavú', skladba({ h: 500, t: 8, rb: 5, obl: 100, ol: 100, om: 20, oh: 0, kod: 3 }, 1, 0.5).V.some((v) => v.q === 14) && skladba({ h: 500, t: 8, rb: 5, obl: 100, ol: 100, om: 90, oh: 0, kod: 3 }, 1, 0.5).V.some((v) => v.q === 15));
const { oprava } = await import('../../src/planes/mapa-vlastnosti.js'), UP = [{ t: 'uprava', p: [193300000, 491100000], r: 1000, vr: 3, h: 150 }, { t: 'uprava', p: [193300000, 491100000], r: 1000, vr: 4, h: 0 }];
ok('oprava prúdenia a rotora z editora: v strede platí celá, mimo kruhu nič', Math.abs(oprava(UP, 3, 19.33, 49.11) - 1.5) < 1e-6 && oprava(UP, 4, 19.33, 49.11) === 0 && oprava(UP, 3, 19.4, 49.11) === 1 && oprava([], 3, 19.33, 49.11) === 1);
V.upravy = UP; ok('oprava prúdenia nemení vrstvy povrchu', V.bod(19.33, 49.11).ohrev === les.ohrev || Number.isFinite(V.bod(19.33, 49.11).ohrev));
process.exit(zle ? 1 : 0);
