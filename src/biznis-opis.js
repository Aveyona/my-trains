// Opis majetku v Mojom biznise: čo robí, čo a odkiaľ kam sa vozí, čísla (cena, zisk, návratnosť) a čo treba na kúpu. Používa ho karta na mape (src/biznis.js) aj zoznam Farmy a priemysel (src/sypky.js). Sumy prídu zo servera, tu sa z nich len počíta.
import { suma } from './misie.js';
import { odkial, kam } from './miesta-nakladky.js';

const mnoz = (n, [a, b, c]) => `${Math.round(n).toLocaleString('sk')} ${n === 1 ? a : n > 1 && n < 5 ? b : c}`;
export const dni = (n) => mnoz(n, ['deň', 'dni', 'dní']), vlaky = (n) => mnoz(n, ['vlak', 'vlaky', 'vlakov']), poVlakoch = (n) => mnoz(n, ['vlaku', 'vlakoch', 'vlakoch']), nakl = (n) => mnoz(n, ['náklad', 'náklady', 'nákladov']);
/** koľko vlakov za deň sa zmestí, keď miesto pribudne raz za `dopln` hodín; pri dlhšom čase je to menej ako jeden */
export const zaDen = (dopln) => (dopln > 24 ? 24 / dopln : Math.floor(24 / dopln));
export const najDen = (N, vlak, nas) => zaDen(N.dopln) * vlak * nas;

/** dlaždice s číslami: C = [[názov, hodnota, poznámka]], prázdne vynechá */
const eur = (t) => String(t).replace(/(\d) €/g, '$1\u00a0€');
export const cislaHtml = (C) => `<dl class="bo-c">${C.filter(Boolean).map(([a, b, c]) => `<div><dt>${a}</dt><dd>${eur(b)}</dd>${c ? `<dd class="bo-m">${eur(c)}</dd>` : ''}</div>`).join('')}</dl>`;
export const coHtml = (t, esc) => (t ? `<h4>Čo robí</h4><p>${esc(t)}</p>` : '');
/** V = [[tovar, odkiaľ, kam]] */
export const vozbaHtml = (V, esc) => (V.length ? `<h4>Čo sa vozí</h4><ul class="bo-v">${V.map(([t, a, b]) => `<li><b>${esc(t.replace(/^./, (z) => z.toUpperCase()))}</b><span>${esc(a)} <i aria-label="do">→</i> ${esc(b)}</span></li>`).join('')}</ul>` : '');
/** čo treba na kúpu; kolko = veta o tom, koľko si ich hráč môže kúpiť */
export const trebaHtml = (cena, eur, kolko = '', navyse = '') => `<h4>Čo treba na kúpu</h4><p>Stačí mať na účte ${suma(cena)}${eur < cena ? `, teraz máš ${suma(eur)}` : ''}. Úroveň ani preukaz netreba.${navyse && ' ' + navyse}${kolko && ' ' + kolko}</p>`;

/** cena, zisk a návratnosť majetku, ktorý platí za každý vlak. q = { cena, vlak, ja, plat, zar }, z = riadok zárobkov zo servera (mytn_biznis) alebo undefined */
export function cislaVlak(q, N, nas, z, co = ['vlak', 'vlaky', 'vlakov']) {
  const naj = najDen(N, q.vlak, nas), po = q.vlak > 0 ? Math.ceil(q.cena / (q.vlak * nas)) : 0;
  return cislaHtml([
    q.ja ? ['Zaplatil si', suma(q.plat)] : ['Cena', suma(q.cena)], q.ja && ['Doteraz zarobil' + (co[3] || ''), suma(q.zar)],
    ['Za vlak iného hráča', suma(q.vlak * nas)], ['Za tvoju jazdu', suma(q.vlak)],
    ['Najviac za deň', suma(naj), zaDen(N.dopln) >= 1 ? mnoz(zaDen(N.dopln), co) + ' iných hráčov' : ''],
    q.ja ? navrat(z) : naj > 0 && ['Cena sa vráti', `najskôr o ${dni(Math.ceil(q.cena / naj))}`, `po ${poVlakoch(po)} iných hráčov`]]);
}
/** návratnosť toho, čo už hráč má, podľa skutočného zisku */
export const navrat = (z) => ['Cena sa vráti', !z || z.vrati === null ? 'ukáže sa po prvom zisku' : z.vrati ? `asi o ${dni(z.vrati)}` : 'už sa vrátila', z && z.den ? `zarába priemerne ${suma(z.den)} za deň` : ''];

const zopar = (L, st) => { const S = L.filter((q) => q !== st); return S.length > 4 ? `${S.slice(0, 4).join(', ')} a ďalšie stanice` : S.join(', '); };
/** odkiaľ a kam sa vozí tovar podniku; miesta sú zo src/miesta-nakladky.js, kde nie sú doložené, platí ktorákoľvek stanica */
export const vozbaPodniku = (p) => (p.el || p.servis ? [] : [...p.dnu.map((t) => [t, zopar(odkial(t), p.st) || 'ktorákoľvek stanica', p.st]), ...p.von.map((t) => [t, p.st, zopar(kam(t), p.st) || 'ktorákoľvek stanica'])]);
export const vozbaSila = (st, ciele) => [['obilie', st, zopar(ciele, st)]];
/** jeden riadok do zoznamu */
export const kratko = (N, vlak, nas) => `Za vlak iného hráča ${suma(vlak * nas)}, najviac ${suma(najDen(N, vlak, nas))} za deň`;
