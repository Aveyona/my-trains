// Na ktorej strane koľaje stojí návestidlo a ktoré číslo patrí ktorému smeru. Predpis ŽSR Ž 1, článok 45: návestidlo stojí vpravo od svojej koľaje, na dvojkoľajnej trati a pri súbehu koľají na vonkajšej strane krajnej koľaje, v stanici vpravo.
// Stožiar potrebuje voľno aj od susednej koľaje. Medzi koľaje so stredmi 4 m od seba sa návestidlo s priechodným prierezom nezmestí.
const VOLNO = 2.25, VOLNO_NIZKE = 2;
/** návestidlo na širej trati alebo na jej konci (oddielové, vchodové, predzvesť), pre ktoré platí vonkajšia strana; odchodové a cestové stoja v stanici vpravo */
export const tratove = (kind, ref) => { const r = ref || ''; return kind === 'd' || (kind === 'm' && (/^(OPr)?(\d-)?\d{3,}|^\d-\d{2,}|^OPr/i.test(r) || /^\d?[a-zŠ]?[LS](\/.*)?$/.test(r) || /[LS]o\d*$/.test(r))); };
/** opakovacia predzvesť je v mape zapísaná ako hlavné návestidlo */
export const opakovacia = (ref) => /^OPr/i.test(ref || '');
/** smer podľa označenia: 1 = nepárny (L, nepárne číslo oddielu), 0 = párny (S), -1 = nedá sa určiť */
export const parita = (ref) => { const r = String(ref || '').trim(), m = /^-?(?:OPr)?(?:\d[-.](\d{2,})|(\d{3,}))[a-z]?$/i.exec(r); if (m) return +(m[1] || m[2]) % 2; const q = /^(?:O?Pr)?\d*[a-zŠ]?([LS])(?:o\d*|c?\d+[a-zš]?|š)?$/.exec(r); return q ? (q[1] === 'L' ? 1 : 0) : -1; };
/** spoločný záznam oboch smerov „1-2734/1-2737“ alebo „2863/PrSo“ rozdelí na [nepárny smer, párny smer], inak null */
export const dvaSmery = (ref) => { const c = String(ref || '').split(/\s*[/;]\s*/); if (c.length !== 2) return null; const a = parita(c[0]), b = parita(c[1]); return a < 0 || b < 0 || a === b ? null : (a ? c : [c[1], c[0]]).map((q) => q.replace(/^-/, '').replace(/^(\d)\./, '$1-')); };
/** každému smeru spoločného záznamu dá jeho vlastné návestidlo; cis = zoznam „hrana,poloha“, kde nepárny smer ide proti smeru hrany (vyrába tools/navest-cisla.mjs) */
export function rozdelSmery(sg, cis) { const mam = new Set(sg.map((q) => q[0] + ',' + q[1] + ',' + q[2] + ',' + q[5])); for (const q of sg) { const c = dvaSmery(q[5]); if (!c || !mam.has(q[0] + ',' + q[1] + ',' + -q[2] + ',' + q[5])) continue; q[5] = c[(q[2] > 0) === !cis.has(q[0] + ',' + q[1]) ? 0 : 1]; if (/^Pr/.test(q[5]) && q[3] === 'm') q[3] = 'd'; } }
/** odstup od osi koľaje, kladný = vpravo v smere jazdy: p = bod koľaje, d = smer, n = { kind, ref, dwarf }, strana = 1 | -1 vynútená, naPer(x, z) = leží tam nástupište, plne(x, z) = stojí tam iné návestidlo */
export function odstup(net, p, d, n = {}, strana = 0, naPer = null, plne = null) {
  const kde = (o) => [p.x - p.tz * d * o, p.z + p.tx * d * o], vol = (o) => net.near(...kde(o), 6), vedla = (s) => { for (let o = 3; o <= 7; o += 0.2) if (vol(s * o) < 0.35) return true; return false; };
  const treba = n.dwarf ? VOLNO_NIZKE : VOLNO, hladaj = (s) => { for (const o of [2.36, 2.7, 3.1, 3.6, 4.2]) if (vol(s * o) >= treba && !(plne && plne(...kde(s * o)))) return s * o; return 0; };
  let s = strana; if (!s) s = tratove(n.kind, n.ref) && !n.dwarf && vedla(1) && !vedla(-1) ? -1 : 1;
  let o = hladaj(s) || (strana ? 0 : hladaj(-s)); if (!o) { let m = -1; for (const z of [s, -s]) for (let q = 1.9; q <= 3.6; q += 0.05) { const v = vol(z * q) - (z === s ? 0 : 0.15) - (plne && plne(...kde(z * q)) ? 1 : 0); if (v > m + 0.01) { m = v; o = z * q; } } }
  if (naPer && !n.dwarf && Math.abs(o) < 3 && naPer(...kde(o))) for (const q of [3.2, 3]) if (naPer(...kde(Math.sign(o) * q)) && vol(Math.sign(o) * q) >= VOLNO) return Math.sign(o) * q; // na nástupišti ďalej od hrany, aby nestálo cestujúcim v ceste pri dverách
  return o;
}
