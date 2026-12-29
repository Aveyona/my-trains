// Variácie hlavných misií: tá istá misia prebehne zakaždým trochu inak (druh vlaku, trasa, počasie, úlohy, ich poradie a záver).
// Variácia mení len to, čo má vyplnené, ostatné platí zo základnej misie. To isté robí server (mytn_hlavna_var v includes/misie-editor.php).
import { jeNocna } from './nocny.js';

let POSL = {};
/** poradie variácie, ktorú mal hráč pri misii naposledy; 0 = základná */
export const nastavPosledne = (o) => { POSL = { ...(o || {}) }; };
export const zapisVariaciu = (id, va) => { POSL[id] = va || 0; };

/** misia vo variácii i; 0 = základná */
export function obmena(m, i) {
  const v = i > 0 && m.var ? m.var[i - 1] : null; if (!v) return { ...m, va: 0 };
  const o = { ...m, ...(v.druh ? { rus: '', supr: '' } : {}) }; for (const [k, x] of Object.entries(v)) if (k !== 'n' && (Array.isArray(x) ? x.length : x)) o[k] = x;
  o.kmdo = Math.max(o.kmdo, o.kmod + 5); return { ...o, sadz: m.druh, va: i };
}
/** variácie v náhodnom poradí, naposledy hraná až na koniec; variácia len na deň alebo na noc sa mimo svojho času neponúka */
export function poradieVariacii(m, rnd = Math.random, t = Date.now()) {
  const L = [0, ...(m.var || []).map((v, i) => i + 1)].filter((i) => { const k = i && m.var[i - 1].kedy; return !k || (k === 'noc') === jeNocna(t, t + 18e5); }).map((i) => [rnd(), i]).sort((a, b) => a[0] - b[0]).map((q) => q[1]), p = POSL[m.id];
  return p === undefined || L.length < 2 ? L : [...L.filter((i) => i !== p), ...L.filter((i) => i === p)];
}
