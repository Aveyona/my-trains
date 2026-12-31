// Skutočná história pri misiách stanice (data/historia.json): misia existuje, odkazy sú https, video má správne id, autora aj názov, vymyslená časť je priznaná a každá misia za podiel ju má.
// node tools/skusky/historia.mjs   (bez prehliadača, hneď)
import { readFileSync, readdirSync } from 'node:fs'; import path from 'node:path';
const R = path.resolve(import.meta.dirname, '../..'), J = (f) => JSON.parse(readFileSync(path.join(R, f), 'utf8')), H = J('data/historia.json'), M = Object.assign(Object.fromEntries(Object.entries(J('assets/posun-dvaja.json')).map(([k, q]) => ['pd:' + k, { nazov: q.n }])), { hpil3: { nazov: 'Ranný posun na píle' }, vykres: { nazov: 'Výkres z roku 1940' }, kocka: { nazov: 'Kocka číslo sedem' }, hvar1: { nazov: 'Biele stopy' } }, ...readdirSync(path.join(R, 'data')).filter((f) => /^misie-.*\.json$/.test(f)).map((f) => J('data/' + f).hlavne || {}));
const php = ['includes/misie-stanic.php', 'includes/zlato.php'].map((f) => readFileSync(path.join(R, f), 'utf8')).join('\n'), za = [...new Set(php.match(/'(hkarci|hmik)\d'/g).map((x) => x.slice(1, -1)))].concat(Object.keys(M).filter((k) => k.startsWith('pd:')), 'hzlato4', 'hzlato5', 'hzlato6', ...[1, 2, 3, 4, 5, 6].flatMap((i) => ['hzvo' + i, 'hhan' + i]), ...[1, 2, 3, 4].map((i) => 'hkor' + i), ...[1, 2, 3, 4, 5, 6].map((i) => 'hcie' + i), ...[1, 2, 3, 4, 5].flatMap((i) => ['hcad' + i, 'hhut' + i]), 'hkna1', 'hlad4', 'hmen2', 'hmen3', 'hmen4', ...[1, 2, 3].flatMap((i) => ['hmon' + i, 'hkrm' + i, 'hspv' + i, 'hkys' + i, 'hkon' + i, 'hpst' + i, 'hhri' + i, 'hlad' + i, 'hbyt' + i, 'hsla' + i, 'hzil' + i, 'hpbs' + i, 'hram' + i, 'hmag' + i, 'hkro' + i, 'hkos' + i, 'hsiz' + i, 'hlie' + i]), ...[1, 2, 3, 4].map((i) => 'hvar' + i)); let zle = 0; // pd: + stanica = posun vo dvojici
const ok = (id, v, t) => { if (!v) { zle++; console.log('ZLE ', id, t); } };
for (const id of za) ok(id, H[id], 'nemá históriu');
for (const [id, q] of Object.entries(H)) {
  ok(id, M[id], 'taká misia nie je'); ok(id, q.h.length > 1 && q.h.every((t) => t.length > 30), 'krátky text'); ok(id, q.h.some((t) => /vymyslen|vymysle/i.test(t)), 'vymyslená časť nie je priznaná');
  ok(id, q.z.length && q.z.every(([n, u]) => n && /^https:\/\//.test(u)), 'zdroj bez názvu alebo adresy'); if (q.v) ok(id, /^[\w-]{11}$/.test(q.v.yt) && q.v.n && q.v.a, 'video bez autora, názvu alebo id');
  console.log('ok  ', id, (M[id] || {}).nazov, '|', q.h.length, 'odseky,', q.z.length, 'zdroje,', q.v ? 'video ' + q.v.a : 'bez videa');
}
console.log(zle ? `chýb: ${zle}` : 'Všetko sedí'); process.exit(zle ? 1 : 0);
