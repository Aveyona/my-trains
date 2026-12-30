// Misie v staniciach na mape vlakov: hviezda pri stanici, zoznam v ľavom paneli a podrobnosti v karte stanice.
// Zoznam misií je spoločný s oknom Moje stavby, mapa ho len číta a o podmienkach sama nerozhoduje.
import { suma } from './misie.js';

const ZLATA = '#ffc82e', HV = new Path2D(Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5, r = i % 2 ? 0.45 : 1; return `${i ? 'L' : 'M'}${(Math.sin(a) * r).toFixed(3)} ${(-Math.cos(a) * r).toFixed(3)}`; }).join('') + 'Z');
const misii = (n) => `${n} ${n === 1 ? 'misia' : n > 1 && n < 5 ? 'misie' : 'misií'}`, stanic = (n) => `${n} ${n === 1 ? 'stanica' : n > 1 && n < 5 ? 'stanice' : 'staníc'}`;
const odmena = (q) => (Array.isArray(q.eur) && q.eur[0] === q.eur[1] ? suma(q.eur[0]) : Array.isArray(q.eur) ? `${suma(q.eur[0])} až ${suma(q.eur[1])}` : q.eur > 0 ? suma(q.eur) : 'odmena podľa dĺžky jazdy'), pre = (L) => { const H = new Set(L.map((q) => (q.hraci > 1 ? 2 : 1))); return H.size > 1 ? 'pre jedného aj dvoch' : H.has(2) ? 'pre dvoch' : 'pre jedného'; };

/** zvláštna misia stanice, ostatné sú príbehové s pevnou začiatočnou stanicou */
const zvl = (q) => !!q.hl || q.druh !== 'pribeh';

export const MISIE_MAPA = {
  /** číslo stanice → { i, L: misie, sp: má aj inú než príbehovú misiu }; platí 5 sekúnd */
  misieH() {
    const t = performance.now(); if (this.MM && t - this.MM.t < 5000) return this.MM.M; const f = window.MYTN && window.MYTN.misieStanic, M = new Map(); if (f && this.st) { if (!this.menaSt) this.menaSt = new Map(this.st.map((s, i) => [s.name, i])); try { for (const q of f()) { const i = this.menaSt.get(q.st); if (i === undefined) continue; if (!M.has(i)) M.set(i, { i, L: [], sp: false }); const o = M.get(i); o.L.push(q); if (zvl(q)) o.sp = true; } } catch (e) { M.clear(); } }
    for (const o of M.values()) o.L.sort((a, b) => zvl(b) - zvl(a)); this.MM = { t, M }; return M;
  },
  /** hviezdy: zvláštne misie vždy, príbehové menšie, v paneli sa dajú vypnúť; vráti kreslenie na neskôr */
  misieMapa(xy, vid, uz, z, B) {
    this.MV = []; for (const o of this.misieH().values()) { if (!o.sp && !this.priOn && z < 4 && o.i !== this.vStan) continue; const s = this.st[o.i], [x, y] = xy(s.lon / 1e7, s.lat / 1e7); if (!vid(x, y)) continue; const r = o.sp ? (uz ? 9 : 11) : uz ? 5.5 : 6.5; this.MV.push({ i: o.i, x, y, r, ok: o.L.some((q) => q.ok) }); B.push([x - r, y - r, x + r, y + r]); }
    return (g) => { for (const q of this.MV) { g.save(); g.translate(q.x, q.y); g.scale(q.r, q.r); g.lineJoin = 'round'; g.lineWidth = 5.5 / q.r; g.strokeStyle = '#fff'; g.stroke(HV); g.lineWidth = 2.6 / q.r; g.strokeStyle = '#3a2c00'; g.stroke(HV); g.fillStyle = q.ok ? ZLATA : '#fff'; g.fill(HV); g.restore(); } };
  },
  /** ľavý panel: stanice so zvláštnymi misiami a vypínač príbehových */
  misiePanel(e) {
    const V = [...this.misieH().values()], S = V.filter((o) => o.sp).sort((a, b) => b.L.some((q) => q.ok) - a.L.some((q) => q.ok) || this.meno(a.i).localeCompare(this.meno(b.i), 'sk')), n = V.filter((o) => o.L.some((q) => !zvl(q))).length; if (!V.length) return '';
    return `<h3>Misie v staniciach</h3>${S.map((o) => { const L = o.L.filter(zvl); return `<button type="button" class="mh-ri mh-ms${o.i === this.vStan ? ' on' : ''}" data-a="mstan" data-id="${o.i}"><u class="${o.L.some((q) => q.ok) ? 'ok' : ''}"></u><span><b>${e(this.meno(o.i))}</b> ${misii(L.length)} ${pre(L)}</span></button>`; }).join('')}${n ? `<button type="button" class="mh-ud viac" data-a="mpri" aria-pressed="${!!this.priOn}">${this.priOn ? 'Skryť príbehové misie' : `Ukázať príbehové misie (${stanic(n)})`}</button>` : ''}`;
  },
  /** karta stanice: aké misie tu sú, pre koľkých, odmena, podmienka a kde sa spustia */
  misieKarta(i, e) {
    const o = this.misieH().get(i); if (!o) return ''; return `<h4 class="mh-mh">Misie v tejto stanici</h4><ul class="mh-ml">${o.L.map((q) => `<li class="${q.ok ? 'ok' : ''}"><b>${e(q.n)}</b><span>${[q.hraci > 1 ? 'pre dvoch hráčov' : 'pre jedného hráča', odmena(q)].filter(Boolean).join(', ')}</span>${q.t ? `<p>${e(q.t)}</p>` : ''}<small>${q.ok ? 'Môžeš hrať.' + (q.kde ? ' Spustíš ju v menu ' + e(q.kde) + '.' : '') : 'Zamknuté. ' + e(q.pod || '')}</small></li>`).join('')}</ul>`;
  },
};
