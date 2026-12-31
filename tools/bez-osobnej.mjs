// Zoznam staníc a zastávok, v ktorých podľa grafikonu nestojí ani jeden vlak s cestujúcimi: node tools/bez-osobnej.mjs
// Píše assets/bez-osobnej.json (názvy). Používa ho hra (src/bez-osobnej.js) aj server (mytn_bez_osobnej() v includes/stanice.php).
// Úzkorozchodné trate a bane majú vlastnú dopravu, tie sa nerátajú. Spúšťa sa po každej zmene assets/grafikon.json (po doplnenie-poriadku.py).
import { readFileSync, writeFileSync } from 'node:fs';
const js = (f) => JSON.parse(readFileSync(new URL('../assets/' + f, import.meta.url))), G = js('grafikon.json'), ST = js('siet/index.json').st, je = new Set();
/** sezónne vlaky, ktoré v údajoch grafikonu nie sú (zoznam ŽSR: trať 187 „okrem sezónnych vlakov“) */
const SEZONA = ['Spišské Podhradie'];
for (const t of G.tr) if (!/^(Pn|Sl|Mn|Lv)/.test(t[0])) for (let k = 0; k < t[5].length; k += 3) je.add(t[5][k]);
const L = ST.filter((s, i) => !je.has(i) && (s[4] || 1435) === 1435 && !SEZONA.includes(s[0])).map((s) => s[0]); const dvojite = L.filter((n) => ST.filter((s) => s[0] === n).length > 1); if (dvojite.length) throw new Error('rovnaký názov: ' + dvojite);
writeFileSync(new URL('../assets/bez-osobnej.json', import.meta.url), JSON.stringify(L.sort((a, b) => a.localeCompare(b, 'sk')), null, 0).replace(/","/g, '",\n"') + '\n'); console.log(L.length, 'z', ST.length);
