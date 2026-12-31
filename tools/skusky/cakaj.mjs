// Server odpovie 429: volanie počká podľa Retry-After a pošle sa znova, ostatné čakajú s ním, vlastné 429 hry sa neopakuje. node tools/skusky/cakaj.mjs (asi 8 sekúnd)
import { sPauzou, zahltene, odmietnute } from '../../src/cakaj.js';
let zle = 0; const over = (co, ok, x = '') => { console.log(ok ? 'ok  ' : 'ZLE ', co, x); if (!ok) zle++; };
const o = (status, h = {}) => new Response(status === 200 ? '{}' : 'x', { status, headers: h }), t0 = performance.now(), t = () => performance.now() - t0;
let n = 0, m = 0, tm = 0; const a = sPauzou(async () => (++n === 1 ? o(429, { 'Retry-After': '2' }) : o(200)));
await new Promise((r) => setTimeout(r, 50)); over('po 429 je pauza', zahltene() > 1500); const b = sPauzou(async () => { m++; tm = t(); return o(200); });
const [ra, rb] = await Promise.all([a, b]); over('krok sa poslal znova', ra.status === 200 && n === 2, `${n} volania za ${Math.round(t())} ms`); over('iné volanie počkalo', rb.status === 200 && m === 1 && tm > 2000, Math.round(tm) + ' ms'); over('dodržal čas servera', t() >= 2000 && t() < 3500);
n = 0; const c = await sPauzou(async () => { n++; return o(429, { 'Content-Type': 'application/json; charset=UTF-8' }); }); over('vlastné odmietnutie hry sa neopakuje', c.status === 429 && n === 1 && !zahltene());
n = 0; const d = await sPauzou(async () => { n++; return o(429, { 'Retry-After': '1' }); }); over('po troch opakovaniach vráti chybu', d.status === 429 && n === 4, n + ' volania');
over('502 sa tu neopakuje', !odmietnute(o(502))); over('dátum v hlavičke', odmietnute(o(429, { 'Retry-After': new Date(Date.now() + 5000).toUTCString() })) && zahltene() > 3000 && zahltene() <= 5000); console.log(zle ? 'CHYBY ' + zle : 'bez chýb');
process.exit(zle ? 1 : 0);
