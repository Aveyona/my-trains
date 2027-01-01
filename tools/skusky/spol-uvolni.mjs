// Vodič nečaká na pomocníka, ktorý nie je vo vlaku, a kolísanie okolo povolenej rýchlosti je jedno prekročenie: node tools/skusky/spol-uvolni.mjs
import { buildSync } from 'esbuild'; import fs from 'node:fs';
const K = new URL('../../src/', import.meta.url).pathname, L = { '.png': 'dataurl', '.jpg': 'dataurl', '.webp': 'dataurl' };
globalThis.document = { body: {}, createElement: () => ({ style: {}, classList: { toggle() {} } }), querySelector: () => null, getElementById: () => null }; globalThis.window = globalThis; globalThis.localStorage = { getItem: () => null, setItem() {} };
const m = await import('data:text/javascript;base64,' + Buffer.from(buildSync({ stdin: { contents: "export * from './spolocne.js'", resolveDir: K }, bundle: true, format: 'esm', write: false, loader: L, logLevel: 'error' }).outputFiles[0].text).toString('base64'));
const P = Object.values(m).find((q) => q.prototype && q.prototype.nepracuje).prototype;
let zle = 0; const ok = (t, x) => { console.log(x ? 'ok  ' : 'ZLE ', t); if (!x) zle++; };
const on = { cp: { misia: { id: 5 } }, hraci: [{ id: 2 }] }, s = Object.assign(Object.create(P), { h: { on: () => on } }), ako = (d) => { s.d = { s: 2, meno: 'Hráč 2', vediem: 1, rola: 'domino', vovlaku: 0, ...d }; return !!s.druhy(); }, T = Date.now;
ok('prvé dve minúty misie sa na nástup čaká', ako()); Date.now = () => T() + 130000;
ok('potom sa na hráča mimo vlaku nečaká', !ako()); ok('kto je vo vlaku, pracuje', ako({ vovlaku: 1 })); ok('druhý rušňovodič vo vlaku byť nemusí', ako({ rola: 'druhyvlak' })); ok('pomocník vodiča vidí stále', ako({ vediem: 0 }));
on.cp = { misia: { id: 6 } }; ok('nová misia dá nový čas na nástup', ako());
const o = fs.readFileSync(K + 'online.js', 'utf8').match(/if \(S\.over >= 8\) \{[^}]*\} else if \([^)]*\) this\.ov = 0;/)[0], g = fs.readFileSync(K + 'main.js', 'utf8'), h = g.slice(g.indexOf('S.podLim ='), g.indexOf('} else S.over = 0;', g.indexOf('S.podLim =')) + 18);
const jazda = (rych) => { const S = { run: 1, v: 0, over: 0 }, c = {}, t = {}, f = new Function('S', 'I', 'toast', 'snd', h), q = new Function('S', 'c', o); for (const v of rych) for (let i = 0; i < 10; i++) { S.v = v / 3.6; f(S, { lim: 40 }, () => 0, { beep() {} }); q.call(t, S, c); } return c.ryc || 0; };
ok('kolísanie 44 až 47 pri 40 km/h je jedno prekročenie', jazda([47, 44, 47, 44, 47, 43, 46]) === 1); ok('po návrate pod 40 sa ďalšie ráta', jazda([47, 39, 47, 44]) === 2); ok('dodržaná rýchlosť nič neráta', jazda([40, 44, 45]) === 0);
console.log(zle ? zle + ' chýb' : 'bez chýb'); process.exit(zle ? 1 : 0);
