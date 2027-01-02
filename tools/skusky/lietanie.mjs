// Fyzika krídla bez prehliadača (src/lietanie.js): pretiahnutie, napnutie plachty a hodnotenie dosadnutia. Dráha bežného letu sa oproti pôvodnej nesmie zmeniť.
// node tools/skusky/lietanie.mjs   (sekunda, nič nepotrebuje)
import { krokKridla, dosadnutie, napnute, klesanie, KRIDLO, PAD } from '../../src/lietanie.js';
let zle = 0; const ok = (n, v, x) => { if (!v) zle++; console.log(v ? '  ok ' : '  ZLE', n, x === undefined ? '' : JSON.stringify(x)); };
const let1 = (o = {}) => ({ x: 0, y: 1000, z: 0, a: 0, v: 11, r: 0, p: 0, vz: -1, ...o }), dt = 0.05;
const lec = (T, s, f, r, o = {}) => { let min = T.y, pad = 0; for (let t = 0; t < s; t += dt) { krokKridla(T, dt, { f: typeof f === 'function' ? f(t, T) : f, r, H: o.H ?? 500, ...o }); min = Math.min(min, T.y); pad = Math.max(pad, T.pad); } return { min, pad }; };
// 1. bežný let sa nemení: bez zásahu, so zrýchlením, v zákrute, s krátkym aj miernym brzdením
{ const T = let1(); const q = lec(T, 60, 0, 0); ok('priamy let neprepadne', q.pad === 0 && Math.abs(T.v - KRIDLO.vt) < 0.1, [T.v, T.vz]); ok('klesanie ako predtým', Math.abs(-T.vz - klesanie(KRIDLO, T.v)) < 0.02, T.vz); }
{ const T = let1(); const q = lec(T, 40, 0, 1); ok('zákruta bez brzdy neprepadne', q.pad === 0, T.r); }
{ const T = let1(); const q = lec(T, 40, -0.4, 0); ok('mierne odtlačená hrazda len spomalí', q.pad === 0 && Math.abs(T.v - KRIDLO.vmin) < 0.1, T.v); }
{ const T = let1(); const q = lec(T, 40, (t) => (t % 4 < 1.5 ? -1 : 0), 0); ok('krátke brzdenia neprepadnú', q.pad === 0); }
// 2. pretiahnutie
{ const T = let1(); let t0 = null; for (let t = 0; t < 12 && t0 === null; t += dt) { krokKridla(T, dt, { f: -1, H: 500 }); if (T.pad) t0 = t; } ok('naplno odtlačená hrazda: krídlo prepadne asi po ' + PAD.po + ' s pri najmenšej rýchlosti', t0 !== null && t0 > PAD.po && t0 < PAD.po + 2.5, t0);
  const y0 = T.y; let vz = 0, p = 0; for (let t = 0; t < 1.2; t += dt) { krokKridla(T, dt, { f: -1, H: 500 }); vz = Math.min(vz, T.vz); p = Math.min(p, T.p); } ok('pri páde klesá rýchlo a nosom dolu', vz < -4 && p < -0.25, [vz, p]);
  for (let t = 0; t < 6; t += dt) krokKridla(T, dt, { f: 0, H: 500 }); ok('po pustení hrazdy sa vyberie', T.pad === 0 && T.pt === 0 && T.v > KRIDLO.vt - 0.5 && T.p > -0.1, [T.v, T.p]); ok('stratí 8 až 40 m', y0 - T.y > 8 && y0 - T.y < 40, y0 - T.y); }
{ const a = let1(), b = let1(); let ta = null, tb = null; for (let t = 0; t < 12; t += dt) { krokKridla(a, dt, { f: -1, r: 0, H: 500 }); krokKridla(b, dt, { f: -1, r: 1, H: 500 }); if (a.pad && ta === null) ta = t; if (b.pad && tb === null) tb = t; } ok('v zákrute prepadne skôr', tb !== null && tb < ta, [ta, tb]); }
{ const T = let1(); const q = lec(T, 20, -1, 0, { H: 3 }); ok('tesne nad zemou sa neprepadá (podrovnanie)', q.pad === 0); }
{ const T = let1(); const q = lec(T, 5.5, -1, 0, { od: 2 }); ok('po odlepení sa neprepadá', q.pad === 0); const T2 = let1({ start: { zd: 1, nes: 1, nk: 0 } }); ok('pri rozbehu sa neprepadá', lec(T2, 10, -1, 0).pad === 0); ok('vypnuté (pomoc pri pristátí)', lec(let1(), 10, -1, 0, { pad: false }).pad === 0); }
// 3. napnutie plachty
{ const K = { ...KRIDLO, klz: 14, vg: 1 }, N = napnute(K, 1); ok('napnuté: rýchlejšie, ďalej, menej obratné', N.vmax > K.vmax && N.klz > K.klz && N.obrat < K.obrat && N.vt > K.vt, N); ok('krídlo bez napínania sa nemení', napnute(KRIDLO, 1) === KRIDLO && napnute(K, 0) === K);
  const a = let1(), b = let1(); lec(a, 8, 0, 1, { kridlo: K }); lec(b, 8, 0, 1, { kridlo: K, vg: 1 }); const c = let1(), d = let1(); lec(c, 0.8, 0, 1, { kridlo: K }); lec(d, 0.8, 0, 1, { kridlo: K, vg: 1 }); ok('napnuté sa nakláňa pomalšie', Math.abs(d.r) < Math.abs(c.r) * 0.8, [c.r, d.r]);
  const e = let1(), g = let1(); lec(e, 60, 1, 0, { kridlo: K }); lec(g, 60, 1, 0, { kridlo: K, vg: 1 }); ok('napnuté letí rýchlejšie', g.v > e.v + 1.5, [e.v, g.v]); }
// 4. dosadnutie
const D = (o) => dosadnutie({ v: o.vzem, vz: o.vz }, o);
ok('odtlačené včas v bežnej rýchlosti: mäkko', D({ f: -1, H0: 1.2, vzem: 5, vz: -0.8 }).druh === 'makke', D({ f: -1, H0: 1.2, vzem: 5, vz: -0.8 }));
ok('odtlačené včas, ale rýchlo: dobeh', D({ f: -1, H0: 1.2, vzem: 9, vz: -0.8 }).druh === 'dobeh');
ok('odtlačené privysoko: tvrdo', ['tvrde', 'pad'].includes(D({ f: -1, H0: 8, vzem: 5, vz: -1.5 }).druh) && D({ f: -1, H0: 8, vzem: 5, vz: -1.5 }).preco === 'skoro', D({ f: -1, H0: 8, vzem: 5, vz: -1.5 }));
ok('bez odtlačenia pomaly: dobeh', D({ f: 0, vzem: 4, vz: -1 }).druh === 'dobeh'); ok('bez odtlačenia rýchlo: tvrdo na nos', D({ f: 0, vzem: 8, vz: -1 }).druh === 'tvrde' && D({ f: 0, vzem: 8, vz: -1 }).preco === 'neskoro');
ok('bez odtlačenia veľmi rýchlo: pád', D({ f: 1, vzem: 15, vz: -2 }).druh === 'pad' && D({ f: 1, vzem: 15, vz: -2 }).sila > 0.4 && D({ f: 1, vzem: 22, vz: -2 }).sila > 0.8 && D({ f: 0, vzem: 11, vz: -0.8 }).sila < 0.4 /* bežná rýchlosť bez odtlačenia: zranenie, nie smrť */, D({ f: 1, vzem: 15, vz: -2 }));
ok('kolieska bez odtlačenia: na brucho', D({ f: 0, vzem: 9, vz: -1, kolieska: true }).druh === 'brucho'); ok('kolieska veľmi rýchlo: tvrdo', D({ f: 1, vzem: 20, vz: -1, kolieska: true }).druh !== 'brucho');
ok('prepadnutie zvislo: pád', D({ f: -1, H0: 1, vzem: 3, vz: -6 }).druh === 'pad' && D({ f: -1, H0: 1, vzem: 3, vz: -6 }).uhol > 1, D({ f: -1, H0: 1, vzem: 3, vz: -6 }));
ok('proti silnému vetru takmer na mieste: mäkko aj bez odtlačenia', D({ f: 0, vzem: 1, vz: -0.9 }).druh === 'makke'); { const T = { v: 7, vz: -1, x: 1 }, k = JSON.stringify(T); dosadnutie(T, { f: -1, H0: 1 }); ok('dosadnutie nemení T', JSON.stringify(T) === k); }
console.log(zle ? 'ZLE: ' + zle : 'VŠETKO OK'); process.exit(zle ? 1 : 0);
