// Vlaky, ktoré v misii nikoho nevezú: bez cestujúcich, bez zastávok cestou, odmena a čas do cieľa ostávajú. node tools/skusky/bez-ludi.mjs
import fs from 'node:fs';
import { bezLudi, bezLudiPreco, PRAZDNE, HOSTIA } from '../../src/bez-ludi.js';
let zle = 0; const over = (t, ok) => { if (!ok) { zle++; console.log('CHYBA:', t); } };
const cesta = () => ({ cislo: 'Os 3183', i: 1, ludia: { kap: 90, vo: 0, spolu: 0 }, body: [0, 1, 2, 3].map((i) => ({ st: i, pr: i * 1e5, od: i * 1e5 + 5e4, zast: true })) }), HUR = ['HTU', 'HGU', 'HTA', 'HTA', 'HDE', 'HTY'];
const M = {}; for (const f of fs.readdirSync(new URL('../../data/', import.meta.url)).filter((q) => /^misie-.*\.json$/.test(q))) { const d = JSON.parse(fs.readFileSync(new URL('../../data/' + f, import.meta.url))); if (d && d.hlavne) Object.assign(M, d.hlavne); }
for (const id of [...Object.keys(PRAZDNE), ...Object.keys(HOSTIA)]) { over(id + ' nie je medzi misiami', M[id]); over(id + ' nie je osobný vlak, pravidlo netreba', M[id] && /^(osobak|rychlik|ic|nocny)$/.test(M[id].druh)); }
for (const [id, m] of Object.entries(M)) if (m.rus === '3202' && /^(osobak|rychlik|ic|nocny)$/.test(m.druh)) over(id + ': pancierový vlak ako osobný bez pravidla', bezLudiPreco(id));
for (const id of Object.keys(PRAZDNE)) { const c = bezLudi(bezLudi(cesta(), id, HUR), id, HUR); over(id + ' má cestujúcich', !c.ludia); over(id + ' číslo ' + c.cislo, c.cislo === 'Sv 3183'); over(id + ' zastávky', c.body.map((b) => +b.zast).join('') === '1001'); over(id + ' čas do cieľa', c.body[3].pr === 3e5); }
for (const id of Object.keys(HOSTIA)) { const c = bezLudi(cesta(), id, HUR); over(id + ' hostia', c.ludia && c.ludia.hostia && c.ludia.kap === 60 && c.body.map((b) => +b.zast).join('') === '1001'); }
{ const c = bezLudi(cesta(), 'hranna1', ['B', 'B']); over('bežný osobný vlak sa zmenil', c.ludia && !c.sluz && c.cislo === 'Os 3183' && c.body.every((b) => b.zast)); const p = bezLudi(cesta(), '', HUR); over('Hurban mimo misie vezie ľudí', !p.ludia); const j = bezLudi(cesta(), '', []); over('motorový vlak bez vozňov prišiel o cestujúcich', !!j.ludia); }
console.log(zle ? `${zle} chýb` : 'všetko sedí'); process.exit(zle ? 1 : 0);
