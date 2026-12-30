// Misie v staniciach na mape vlakov: hviezda pri stanici (špeciálne misie majú hviezdu v tmavom kruhu), zoznam v ľavom paneli a podrobnosti v karte stanice.
// Zoznam misií je spoločný s oknom Moje stavby, mapa ho len číta a o podmienkach sama nerozhoduje.
import { suma } from './misie.js';
import { misieStanic, jeSpecialna, jeMiesto } from './misie-stanic.js';

const ZLATA = '#ffc82e', HV = new Path2D(Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5, r = i % 2 ? 0.45 : 1; return `${i ? 'L' : 'M'}${(Math.sin(a) * r).toFixed(3)} ${(-Math.cos(a) * r).toFixed(3)}`; }).join('') + 'Z');
const misii = (n) => `${n} ${n === 1 ? 'misia' : n > 1 && n < 5 ? 'misie' : 'misií'}`;
const odmena = (q) => (Array.isArray(q.eur) && q.eur[0] === q.eur[1] ? suma(q.eur[0]) : Array.isArray(q.eur) ? `${suma(q.eur[0])} až ${suma(q.eur[1])}` : q.eur > 0 ? suma(q.eur) : 'odmena podľa dĺžky jazdy'), pre = (L) => { const H = new Set(L.map((q) => (q.hraci > 1 ? 2 : 1))); return H.size > 1 ? 'pre jedného aj dvoch' : H.has(2) ? 'pre dvoch' : 'pre jedného'; };

export const MISIE_MAPA = {
  /** číslo stanice → { i, L: misie, sp: má špeciálnu misiu, za: má základnú }; platí 5 sekúnd */
  misieH() {
    const t = performance.now(); if (this.MM && t - this.MM.t < 5000) return this.MM.M; const M = new Map(); if (this.st) { if (!this.menaSt) this.menaSt = new Map(this.st.map((s, i) => [s.name, i])); try { for (const q of misieStanic()) { const i = this.menaSt.get(q.st); if (i === undefined) continue; if (!M.has(i)) M.set(i, { i, L: [], sp: false, za: false }); const o = M.get(i); o.L.push(q); if (jeMiesto(q)) continue; if (jeSpecialna(q)) o.sp = true; else o.za = true; } } catch (e) { M.clear(); } }
    for (const o of M.values()) o.L.sort((a, b) => jeSpecialna(b) - jeSpecialna(a)); this.MM = { t, M }; return M;
  },
  /** hviezdy podľa filtra v paneli, vybraná stanica vždy; vráti kreslenie na neskôr */
  misieMapa(xy, vid, uz, z, B) {
    this.MV = []; for (const o of this.misieH().values()) { const sp = o.sp && !!this.speOn; if (!sp && !(o.za && this.zakOn) && o.i !== this.vStan) continue; const s = this.st[o.i], [x, y] = xy(s.lon / 1e7, s.lat / 1e7); if (!vid(x, y)) continue; const r = sp ? (uz ? 10 : 13) : uz ? (z < 1.6 ? 4 : 5.5) : 6.5; this.MV.push({ i: o.i, x, y, r, sp, ok: o.L.some((q) => q.ok && !jeMiesto(q) && jeSpecialna(q) === sp) }); B.push([x - r, y - r, x + r, y + r]); }
    return (g) => { for (const q of this.MV) { g.save(); g.translate(q.x, q.y); if (q.sp) { g.beginPath(); g.arc(0, 0, q.r, 0, 7); g.fillStyle = '#2b2200'; g.strokeStyle = '#fff'; g.lineWidth = 2.4; g.fill(); g.stroke(); g.scale(q.r * 0.76, q.r * 0.76); g.fillStyle = q.ok ? ZLATA : '#fff'; g.fill(HV); g.restore(); continue; } g.scale(q.r, q.r); g.lineJoin = 'round'; g.lineWidth = 5.5 / q.r; g.strokeStyle = '#fff'; g.stroke(HV); g.lineWidth = 2.6 / q.r; g.strokeStyle = '#3a2c00'; g.stroke(HV); g.fillStyle = q.ok ? ZLATA : '#fff'; g.fill(HV); g.restore(); } };
  },
  /** ľavý panel: filter základných a špeciálnych misií, pod ním stanice so špeciálnymi */
  misiePanel(e) {
    const V = [...this.misieH().values()], spe = (q) => !jeMiesto(q) && jeSpecialna(q), maOk = (o) => o.L.some((q) => q.ok && spe(q)), S = V.filter((o) => o.sp).sort((a, b) => maOk(b) - maOk(a) || this.meno(a.i).localeCompare(this.meno(b.i), 'sk')); if (!V.length) return ''; const f = (k, on, t, n) => `<button type="button" data-a="mfil" data-f="${k}" aria-pressed="${!!(on && n)}"${n ? '' : ' disabled'}><u class="${k}"></u>${t} <b>${n}</b></button>`;
    return `<h3>Stanice s misiami</h3><div class="mh-mf" role="group" aria-label="Ktoré misie ukázať na mape">${f('zak', this.zakOn, 'Základné', V.filter((o) => o.za).length)}${f('spe', this.speOn, 'Špeciálne', S.length)}</div>${this.speOn ? S.map((o) => { const L = o.L.filter(spe); return `<button type="button" class="mh-ri mh-ms${o.i === this.vStan ? ' on' : ''}" data-a="mstan" data-id="${o.i}"><u class="spe${maOk(o) ? '' : ' zam'}"></u><span><b>${e(this.meno(o.i))}</b> ${misii(L.length)} ${pre(L)}${maOk(o) ? '' : ', zamknuté'}</span></button>`; }).join('') : ''}`;
  },
  /** karta stanice: špeciálne a základné misie, pre koľkých, odmena, podmienka a kde sa spustia */
  misieKarta(i, e) {
    const o = this.misieH().get(i); if (!o) return ''; const cast = (t, L) => (L.length ? `<section><h4 class="mh-mh">${t}${L.length > 1 ? ` <i>${L.length}</i>` : ''}</h4><ul class="mh-ml">${L.map((q) => `<li class="${q.ok ? 'ok' : ''}"><b>${e(q.n)}</b><span>${[q.hraci > 1 ? 'pre dvoch hráčov' : 'pre jedného hráča', odmena(q)].filter(Boolean).join(', ')}</span>${q.t ? `<p>${e(q.t)}</p>` : ''}<small>${q.ok ? 'Môžeš hrať' + (q.kde ? ': ' + e(q.kde) : '') : 'Zamknuté. ' + e(q.pod || '')}</small></li>`).join('')}</ul></section>` : ''); const M = o.L.filter((q) => !jeMiesto(q)), V = o.L.filter(jeMiesto); return (V.length ? `<h4 class="mh-mh">V stanici</h4><ul class="mh-ml">${V.map((q) => `<li class="${q.ok ? 'ok' : ''}"><b>${e(q.n)}</b>${q.t ? `<p>${e(q.t)}</p>` : ''}<small>${q.ok ? e(q.kde || '') : 'Zamknuté. ' + e(q.pod || '')}</small></li>`).join('')}</ul>` : '') + cast('Špeciálne misie', M.filter(jeSpecialna)) + cast('Základné misie', M.filter((q) => !jeSpecialna(q)));
  },
};
