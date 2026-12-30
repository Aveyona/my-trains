// Pri ktorej koľaji a kde zastavujú vlaky z poriadku vo vybraných staniciach: node tools/kontrola-zastaveni.mjs [stanica …]
// Vypíše zastavenia pri nástupišti, mimo neho, prekážajúce na výhybke a dva vlaky naraz na tej istej koľaji. Číta len údaje (assets), jazdu na serveri nesleduje.
import { readFileSync } from 'node:fs';
import { miestoZastavenia, kolajVlaku } from '../src/zastavenie.js';
const js = (f) => JSON.parse(readFileSync(new URL('../assets/' + f, import.meta.url), 'utf8')), D = js('zastavenia.json'), T = js('trate.json'), G = js('grafikon.json').tr, ST = js('siet/index.json').st;
const MENA = process.argv.slice(2).length ? process.argv.slice(2) : ['Bratislava hlavná stanica', 'Žilina osobná stanica', 'Košice', 'Zvolen osobná stanica'], hod = (m) => String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(Math.round(m) % 60).padStart(2, '0');

const CAL = js('grafikon.json').cal, den = (a, b) => { const x = CAL[a], y = CAL[b]; for (let i = 0; i < x.length; i++) if (parseInt(x[i], 16) & parseInt(y[i], 16)) return true; return false; };
for (const M of MENA) {
  const st = ST.findIndex((s) => s[0] === M); if (st < 0) { console.log(M, 'nie je v sieti'); continue; } const s = { zastaveni: 0, nakladne: 0, priNastupisti: 0, bezNastupista: 0, castMimo: 0, prekaza: 0, bezUdaja: 0 }, O = new Map(), zle = [];
  G.forEach((t, i) => { const Z = t[5], R = T.t[i]; for (let n = 0; n * 3 < Z.length; n++) { if (Z[3 * n] !== st) continue; const u = T.u[R[n - 1] ?? R[n]]; if (!u) { s.bezUdaja++; continue; }
    const h = n ? u[u.length - 2] : u[2], e = h >> 1, d = h & 1 ? -1 : 1, q = n ? kolajVlaku(D, R[n - 1], R[n], e, st) : (D.k[e] || []).find((x) => x[0] === st), nak = /^(Pn|Sl|Mn|Lv)/.test(t[0]); if (nak) { s.nakladne++; continue; } s.zastaveni++; if (!q) { s.bezUdaja++; zle.push(t[0] + ' bez údaja, koľaj ' + e); continue; }
    const L = /^(Ex|IC|EC|EN|R|RR|SC|RJ)\b/.test(t[0]) ? 200 : 100, o = miestoZastavenia(q, d, L); if (!q[2]) { s.bezNastupista++; zle.push(`${t[0]} ${hod(Z[3 * n + 1])} ${t[3]} – ${t[4]}: koľaj ${e} bez nástupišťa`); } else if (o.nast < Math.min(L, q[2][1] - q[2][0]) - 8) s.castMimo++; else s.priNastupisti++; if (!o.volny) { s.prekaza++; zle.push(`${t[0]} ${hod(Z[3 * n + 1])}: koľaj ${e}, ${L} m prekáža na výhybke, voľné ${JSON.stringify(q[3])}`); }
    const k = O.get(e) || []; k.push([Z[3 * n + 1], Math.max(Z[3 * n + 2], Z[3 * n + 1] + 1), t[2], t[0], n === 0 || 3 * n + 3 >= Z.length]); O.set(e, k); } });
  let dva = 0; const pr = []; for (const [e, l] of O) { l.sort((a, b) => a[0] - b[0]); for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length && l[j][0] < l[i][1]; j++) if (den(l[i][2], l[j][2])) { dva++; pr.push(`${l[i][3]} a ${l[j][3]} o ${hod(l[j][0])}, koľaj ${e}`); } }
  console.log('\n' + M, JSON.stringify(s), '| používané koľaje', O.size, '| dva vlaky naraz na koľaji', dva); [...zle.slice(0, 8), ...pr.slice(0, 5)].forEach((q) => console.log('  ' + q));
}
