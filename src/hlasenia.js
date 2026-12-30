// Vety staničného rozhlasu podľa tabule vlakov (src/stanicne-hodiny.js): druh a číslo vlaku, smer, koľaj, pravidelný odchod a meškanie.
// Čiarka vo vete je krátka prestávka. Veta je zoznam kľúčov nahrávok z assets/hlasy (vyrába tools/hlasy.py), text() z nej spraví čitateľnú vetu pre skúšky a titulky.
const DRUH = { Os: 'Os', REX: 'REX', Zr: 'Zr', RRR: 'R', R: 'R', Ex: 'Ex', EC: 'EC', IC: 'IC', SC: 'IC', RJ: 'EC', rj: 'EC', rjx: 'EC', EN: 'EN', LE: 'Ex' };
/** nové nahrávky; kým v balíku nie sú, hlási sa postaru bez koľaje */
export const NOVE = ['k_na', 'k_kol', 'k_odide', 'k_zmena', 'p_odchod', 'h0', 'h23', 'm0', 'm59'];
export const novy = (I) => NOVE.every((k) => I.f[k]);

/** číslo vlaku po častiach: 3045 = 30 45, 605 = 600 5 */
export function cislaVlaku(n) {
  n = String(n).replace(/\D/g, ''); const o = [], dva = (q) => { if (q[0] === '0') o.push('c0', 'c' + q[1]); else o.push('c' + +q); }, tri = (q) => { if (q[0] === '0') { o.push('c0'); dva(q.slice(1)); } else { o.push('s' + q[0]); if (+q.slice(1)) o.push('c' + +q.slice(1)); } };
  if (n.length === 1 || n.length === 2) o.push('c' + +n); else if (n.length === 3) tri(n); else if (n.length === 4) { dva(n.slice(0, 2)); dva(n.slice(2)); } else if (n.length >= 5) { dva(n.slice(0, 2)); tri(n.slice(2, 5)); } return o;
}
export const vlakSlovom = (c) => { const m = /^(\S+)\s+(\d+)/.exec(c || ''); return m ? [DRUH[m[1]] || 'vlak', 'cis', ...cislaVlaku(m[2])] : ['vlak']; };
/** číslo koľaje: 2, 12, 101, 5a; prázdne = nevie sa */
export function kolajSlovom(k) { const m = /^(\d{1,3})([a-c]?)$/.exec(k || ''); if (!m || !+m[1]) return []; const n = +m[1], o = n < 100 ? ['c' + n] : ['s' + Math.floor(n / 100), ...(n % 100 ? ['c' + (n % 100)] : [])]; return m[2] ? [...o, 'p_' + m[2]] : o; }
const casSlovom = (t) => { const m = /^(\d\d):(\d\d)$/.exec(t || ''); return m ? ['h' + +m[1], 'm' + +m[2]] : []; };

/** druh: prichod, konci, odchod (vlak je pripravený), caka (o pár minút odíde), meska, zmena (iná koľaj); q = { cislo, do, zo = '@názov|náhradný názov', kol, cas = pravidelný odchod HH:MM, m = meškanie } */
export function veta(druh, q, nove = true) {
  const V = vlakSlovom(q.cislo), k = nove ? kolajSlovom(q.kol) : [], D = ['dost', q.do], c = nove ? casSlovom(q.cas) : [];
  switch (druh) {
    case 'prichod': return k.length ? ['vaz', ...V, ...(q.zo ? ['zost', q.zo] : []), ...D, 'k_na', ...k, ',', 'ustup'] : ['vaz', ...V, ...D, 'prich', 'ustup'];
    case 'konci': return ['vaz', ...V, 'zost', q.zo, ...(k.length ? ['k_na', ...k, ','] : ['prich']), 'vlak', 'konci'];
    case 'odchod': return [...V, ...D, ...(k.length ? ['k_kol', ...k, ','] : []), 'odch', 'nastup'];
    case 'caka': return c.length && k.length ? ['vaz', ...V, ...D, 'p_odchod', ...c, ',', 'k_odide', ...k] : null;
    case 'meska': return ['vaz', ...V, ...D, ...(c.length ? ['p_odchod', ...c, ','] : []), 'mesk', 'c' + q.m, 'min', 'ospr'];
    case 'zmena': return k.length ? ['k_zmena', ...V, ...D, 'k_odide', ...k] : null;
  }
  return null;
}
/** veta slovami; F = texty nahrávok podľa kľúča */
export const text = (K, F) => K.map((k) => (k[0] === '@' ? k.slice(1).split('|')[0] : k === ',' ? ',' : F[k] || '?' + k)).join(' ').replace(/ ([,.])/g, '$1').replace(/,,/g, ',');
