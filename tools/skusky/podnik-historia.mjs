// Kontrola data/podniky/*.json: tvar, roky po poradí, dĺžka viet, zdroje a či sa história naozaj dostane na kartu. node tools/skusky/podnik-historia.mjs, sekunda.
// Súbor bez podniku v data/priemysel.json je len upozornenie (areál ešte nie je zlúčený), podnik bez histórie tiež.
import fs from 'node:fs';
import * as esbuild from 'esbuild';
const P = JSON.parse(fs.readFileSync('data/priemysel.json', 'utf8')).p.map((p) => p.id), S = fs.readdirSync('data/podniky').map((f) => f.replace('.json', '')), Z = [];
const { outputFiles: [o] } = await esbuild.build({ entryPoints: ['src/podnik-historia.js'], bundle: true, format: 'esm', write: false }), { historiaPodniku } = await import('data:text/javascript;base64,' + Buffer.from(o.text).toString('base64'));
for (const id of S) {
  const q = JSON.parse(fs.readFileSync(`data/podniky/${id}.json`, 'utf8')), zle = (t) => Z.push(`${id}: ${t}`); let pred = 0;
  for (const k of Object.keys(q)) if (!['historia', 'vlak', 'zdroje'].includes(k)) zle('neznáme pole ' + k);
  for (const [i, [r, t]] of q.historia.entries()) { const dnes = /^dnes$/i.test(r) && i === q.historia.length - 1, n = dnes ? 2026 : +String(r).slice(0, 4); if (!(dnes || /^\d{4}/.test(r)) || n < pred || n > 2026) zle('rok ' + r); pred = n; if (!/[.!]$/.test(t) || t.length > 230) zle(`veta pri ${r}, ${t.length} znakov`); }
  if (q.vlak && q.vlak.length > 320) zle('dlhý text o vlakoch'); if ((!q.zdroje.length && q.historia.some(([r]) => !/^dnes$/i.test(r))) || q.zdroje.some(([n, u]) => !n || (u !== undefined && !/^https?:\/\//.test(u)))) zle('zdroje');
  if (/[–—]/.test(JSON.stringify([q.historia, q.vlak]))) zle('pomlčka');
  const h = historiaPodniku(id, (t) => t, 1); if (h.split('<li>').length - 1 !== q.historia.length || !h.includes('</summary>') || /undefined/.test(h)) zle('na karte chýba');
}
if (historiaPodniku('neexistuje', (t) => t) !== '') Z.push('podnik bez histórie má byť prázdny');
const bez = P.filter((id) => !S.includes(id)), navyse = S.filter((id) => !P.includes(id));
console.log(`${S.length} histórií, chyby: ${Z.length ? '\n' + Z.join('\n') : 'žiadne'}`); if (bez.length) console.log('bez histórie:', bez.join(', ')); if (navyse.length) console.log('zatiaľ nie sú v priemysel.json:', navyse.join(', ')); process.exit(Z.length ? 1 : 0);
