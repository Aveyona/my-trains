// Zoradenie a filtre zoznamov v depe: podľa názvu, výkonu, rýchlosti, roku výroby, hmotnosti, ceny a stavu. Voľba sa pamätá v prehliadači.
import { H } from './historia.js';
import { R } from './historia-viac.js';
import { typ } from './moje.js';
import { abc } from './kategorie.js';
import { suma } from './misie.js';

const cis = (n, d = 0) => n.toLocaleString('sk-SK', { maximumFractionDigits: d });
const VYR = /[Zz]ačiatok výroby|[Zz]ačína sa (sériová )?(výroba|prestavba)|[Pp]rvá sériová|sa začína výroba|stavia prototyp|dva prototypy|\|Výroba v |ŽOS Zvolen/;
/** prvý rok výroby alebo prestavby z overenej histórie, 0 = nevieme */
export function rok(id) { const k = typ(id), h = H[k] || [], m = /\b(1[89]|20)\d\d\b/.exec(h[1] || ''); if (m) return +m[0]; const L = (h[2] || []).filter((t) => /^\d{4}\|/.test(t)), q = L[0] || (R[k] || []).filter((t) => VYR.test(t)).sort()[0]; return q ? +q.slice(0, 4) : 0; }
/** výkon v kW: pri motorových výkon spaľovacieho motora, rovnako ako v údajoch vozidla */
export const vykon = (m) => (m.spec ? Math.round((m.spec.motor || m.spec.power || 0) / 1000) : 0);
/** vlastný spaľovací motor, naftový alebo benzínový (spec.benzin) */
export const naftovy = (m) => !!m.spec && !m.spec.electric && !m.spec.rucna && !m.spec.para;
/** [kľúč, názov, hodnota({ m, cena, stav }), ako ju napísať, od najväčšieho?, len rušne?, len moje?] */
const DRUHY = [
  ['nazov', 'názvu', null, () => '', 0],
  ['vykon', 'výkonu', (q) => vykon(q.m), (h) => cis(h) + ' kW', 1, 1],
  ['rych', 'rýchlosti', (q) => (q.m.spec ? q.m.spec.vmax : 0), (h) => h + ' km/h', 1, 1],
  ['rok', 'roku výroby', (q) => rok(q.m.id), (h) => 'od roku ' + h, 0],
  ['hmot', 'hmotnosti', (q) => (q.m.spec || q.m.roz || { mass: 41000 }).mass / 1000, (h) => cis(h, 1) + ' t', 1],
  ['cena', 'ceny', (q) => q.cena, (h) => suma(h), 0],
  ['stav', 'stavu', (q) => 100 - q.stav, (h) => 'stav ' + h + ' %', 0, 0, 1],
];
export class Zoradenie {
  constructor(store) { this.store = store; const u = store.get('depoRad', null) || {}; this.d = { r: ['nazov', 0], v: ['nazov', 0], m: ['nazov', 0], poh: '', cie: '', ...u }; }
  uloz() { this.store.set('depoRad', this.d); }
  /** zoznam = r (rušne v obchode), v (vozne v obchode), m (moje) */
  druhy(zoznam) { return DRUHY.filter((q) => (!q[5] || zoznam !== 'v') && (!q[6] || zoznam === 'm')); }
  /** zoradí L (položky { m, cena, stav }); čo údaj nemá, ide na koniec */
  zorad(L, zoznam) {
    const [k, op] = this.d[zoznam], D = this.druhy(zoznam).find((q) => q[0] === k) || DRUHY[0], A = abc(L.map((q) => ({ nazov: q.m.nazov, q }))).map((o) => o.q); if (!D[2]) return op ? A.reverse() : A;
    const s = (D[4] ? -1 : 1) * (op ? -1 : 1); return A.map((q) => [q, D[2](q)]).sort((a, b) => (!a[1] - !b[1]) || (a[1] - b[1]) * s).map((q) => q[0]);
  }
  /** údaj, podľa ktorého sa radí, do riadka zoznamu */
  udaj(q, zoznam) { const D = this.druhy(zoznam).find((x) => x[0] === this.d[zoznam][0]); if (!D || !D[2] || D[0] === 'cena' && zoznam !== 'm') return ''; const h = D[2](q); return h || D[0] === 'stav' ? D[3](Math.round(h * 10) / 10) : D[0] === 'rok' ? 'rok výroby nevieme' : ''; }
  html(zoznam) {
    const [k, op] = this.d[zoznam], D = this.druhy(zoznam).find((q) => q[0] === k) || DRUHY[0], hore = k === 'nazov' ? !op : !!D[4] === !!op, sm = k === 'nazov' ? (hore ? 'od A po Z' : 'od Z po A') : k === 'rok' ? (hore ? 'od najstaršieho' : 'od najnovšieho') : hore ? 'od najmenej' : 'od najviac';
    return `<div class="dp-zor"><label>Zoradiť podľa<select data-b="rad">${this.druhy(zoznam).map((q) => `<option value="${q[0]}"${q[0] === D[0] ? ' selected' : ''}>${q[1]}</option>`).join('')}</select></label><button type="button" data-b="smer" aria-label="Poradie ${sm}, otočiť">${sm}</button></div>`;
  }
  /** b = Depo.b, po = prekreslenie zoznamu */
  naviaz(T, zoznam, po) {
    const r = T.querySelector('[data-b="rad"]'), s = T.querySelector('[data-b="smer"]'); if (!r) return;
    r.onchange = () => { this.d[zoznam] = [r.value, 0]; this.uloz(); po(); const n = T.querySelector('[data-b="rad"]'); if (n) n.focus({ preventScroll: true }); }; s.onclick = () => { this.d[zoznam] = [this.d[zoznam][0], this.d[zoznam][1] ? 0 : 1]; this.uloz(); po(); const n = T.querySelector('[data-b="smer"]'); if (n) n.focus({ preventScroll: true }); };
  }
}
/** prepínač: volby = [[hodnota, text], …] */
export const cipy = (meno, volby, k) => `<div class="dp-cip" role="group">${volby.map(([h, t]) => `<button type="button" data-cip="${meno}:${h}" aria-pressed="${h === k}">${t}</button>`).join('')}</div>`;
