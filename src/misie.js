// Misie: ponuka úloh zo stanice, súpravy k nim, profil hráča (peniaze, XP, úroveň, odznaky).
import { moze, systemy } from './napatie.js';
import { cestaStanic, uzlove } from './cestovny.js';
import { jeMuv, jeVozen } from './kategorie.js';
import { SUPRAVY_MUV } from './modely/vagony/servisne.js';

export const DRUHY = {
  osobak: { n: 'Osobný vlak', d: 'Os', eur: 14, xp: 12, voz: ['B', 'B', 'BC', 'B'], t: 'Zastav v každej stanici a rozvez cestujúcich.' },
  rychlik: { n: 'Rýchlik', d: 'R', eur: 18, xp: 10, voz: ['B', 'B', 'BC', 'BC', 'BDS', 'WR', 'AP', 'A'], t: 'Preprav cestujúcich medzi veľkými mestami.' },
  ic: { n: 'InterCity', d: 'R', eur: 22, xp: 11, voz: ['B', 'B', 'B', 'BC', 'BDS', 'WR', 'AP', 'A'], t: 'Rýchly spoj na dlhú vzdialenosť, dôležitý je čas.' },
  nocny: { n: 'Nočný rýchlik', d: 'R', eur: 20, xp: 10, voz: ['B', 'BC', 'BDS', 'LE', 'LE', 'WL', 'WL', 'LAA'], t: 'Cestujúci spia, jazdi plynulo.' },
  naklad: { n: 'Nákladný vlak', d: 'Pn', eur: 26, xp: 12, voz: ['EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS'], t: 'Počkaj na nakládku, náklad dovez do cieľa a nechaj ho vyložiť.' },
  servis: { n: 'Servis trate', d: 'Sl', eur: 20, xp: 12, voz: SUPRAVY_MUV[0].voz, t: 'Zastav pri každom pracovisku na trati a počkaj, kým sa práca dokončí.' },
  rusen: { n: 'Presun rušňa', d: 'Lv', eur: 6, xp: 5, voz: [], t: 'Presuň rušeň do iného depa.' },
};
export const NAKLADY = [['uhlie', Array(14).fill('EAS')], ['štrk', Array(12).fill('FAL')], ['kontajnery', Array(11).fill('SGS')], ['palivo', Array(12).fill('ZAE')], ['drevo', Array(10).fill('RES')], ['nové autá', Array(10).fill('LAA')], ['zmiešaný tovar', ['GAG', 'GAG', 'EAS', 'EAS', 'FAL', 'ZAS', 'ZAE', 'SGS', 'RES', 'GAG', 'LAA']]];
/** súprava vlaku z grafikonu: nákladný podľa nákladu v názve, servisný podľa čísla */
export const supravaVlaku = (druh, nazov, id = 0) => (druh === 'servis' ? SUPRAVY_MUV[id % SUPRAVY_MUV.length].voz : druh === 'naklad' ? (NAKLADY.find((q) => q[0] === nazov) || NAKLADY[0])[1] : DRUHY[druh].voz);
export const ODZNAKY = { prva: 'Prvá misia', desat: '10 misií', sto: '100 misií', km100: '100 km', km1000: '1 000 km', presny: 'Presný ako hodinky', naklad: 'Nákladiak', nocny: 'Nočná zmena', dialka: 'Diaľkový rušňovodič', vypravca: 'Výpravca', rozpis: 'Podľa rozpisu', pomocnik: 'Ochotný rušňovodič', pretekar: 'Pretekár', expres: 'Rýchlejší ako expres', udrzbar: 'Údržbár trate', tisic: '1 000 cestujúcich', zasah: 'Chladná hlava', hrdina: 'Hrdina trate', odprac: 'Čistič trate' };
export const suma = (n) => Math.round(n).toLocaleString('sk') + ' €';
export const odhad = (druh, d) => { const k = d / 1000, p = DRUHY[druh]; return { eur: Math.round((80 + k * p.eur) / 10) * 10, xp: Math.round((40 + k * p.xp) / 10) * 10 }; };

/** typ jazdy v online režime a druhy misií, ktoré doň patria */
export const TYPY_JAZDY = {
  osobny: { n: 'Osobný vlak', t: 'Vozíš ľudí zo stanice do stanice.' },
  nakladny: { n: 'Nákladný vlak', t: 'Naložíš náklad a dovezieš ho do cieľa.' },
  servis: { n: 'Servis trate', t: 'S pracovníkmi opravuješ trať.' },
};
const SERVIS = [['oprava koľaje', 0], ['trakčné vedenie', 1], ['podbíjanie koľaje', 2], ['kontrola trate', 3]];
const DIESEL = ['754', '757', '750', '751', '752', '742', '721', '812', '840', '861', '69muv', '69muvr'], RUSNE_PRE = { osobak: ['163', '263', '162', '363', '812', '840', '861', '671', '660', '561'], rychlik: ['362', '350', '361'], ic: ['383', '350', '361'], nocny: ['362', '350'], naklad: ['363', '163', '383'], rusen: ['363', '162', '754'], servis: ['69muv', '69muvr'] };
/** rušeň k misii; el = false: trať nemá trolej, zoznam kódov = napätia na trase (src/napatie.js), mam = rušne v ponuke hry, d = dĺžka trasy v metroch; motorový vozeň len na kratšie osobné vlaky */
export function rusenPre(druh, mam, el = true, rnd = Math.random, d = 1e9) { const mozno = (q) => mam.includes(q) && (!jeVozen(q) || (druh === 'osobak' && d < 7e4)), die = DIESEL.filter((q) => !jeMuv(q)), K = Array.isArray(el) ? el : null; let v = (druh === 'servis' || (el && !(K && K.includes(0))) ? RUSNE_PRE[druh] : die).filter((q) => mozno(q) && (!K || DIESEL.includes(q) || moze(systemy({ id: q, spec: { electric: true } }), K))); if (!v.length) v = die.filter(mozno); return v.length ? v[rnd() * v.length | 0] : ''; }
export const jeDiesel = (id) => DIESEL.includes(id);
/** stanice, do ktorých sa dá ísť: uzly SR a väčšie stanice v okolí; vždy kratší z oboch smerov */
export function ciele(g, stanice, st) {
  const s0 = stanice[st], bl = stanice.map((s, i) => [i, Math.hypot((s.lon - s0.lon) * 0.66, s.lat - s0.lat)]).filter(([i, d]) => i !== st && !stanice[i].halt && !/^Výhybňa/.test(stanice[i].name) && d < 5e6).sort((a, b) => a[1] - b[1]).slice(0, 22).map((q) => q[0]), o = []; for (const i of new Set(uzlove(stanice).concat(bl))) if (i !== st) { const c = ciel(g, st, i); if (c) o.push(c); } return o;
}
export function ciel(g, st, i) { let b = null; for (const s of [1, 0]) { const p = cestaStanic(g, st * 2 + s, i); if (p && (!b || p[p.length - 1].d < b.d)) b = { ciel: i, p, s, d: p[p.length - 1].d }; } return b; }
/** úlohy zo stanice pre daný typ jazdy: rôzne druhy, vzdialenosti a smery; C = ciele() */
export function ponukaMisii(C, typ, mam, el, rnd = Math.random) {
  const pouz = new Set(), o = []; const daj = (druh, lo, hi, extra) => { if (DRUHY[druh].vyp) return; const v = C.filter((c) => c.d >= lo && c.d <= hi && !pouz.has(c.ciel)); if (!v.length) return; const c = v[rnd() * v.length | 0]; pouz.add(c.ciel); const rus = rusenPre(druh, mam, typeof el === 'function' ? el(c) : el, rnd, c.d); o.push({ druh, ...c, voz: jeVozen(rus) ? [] : DRUHY[druh].voz, rus, ...extra, od: odhad(druh, c.d) }); };
  if (typ === 'osobny') { daj('osobak', 6e3, 35e3); daj('osobak', 12e3, 70e3); daj('osobak', 25e3, 110e3); daj('rychlik', 40e3, 180e3); daj('rychlik', 80e3, 320e3); daj('ic', 150e3, 6e5); daj('nocny', 120e3, 6e5); }
  else if (typ === 'nakladny') { const n = rnd() * NAKLADY.length | 0; [[8e3, 45e3], [15e3, 90e3], [30e3, 160e3], [60e3, 260e3], [120e3, 5e5]].forEach(([a, b], k) => { const [co, voz] = NAKLADY[(n + k) % NAKLADY.length]; daj('naklad', a, b, { co, voz }); }); daj('rusen', 7e3, 80e3); }
  else { const n = rnd() * 4 | 0; [[5e3, 16e3], [7e3, 24e3], [11e3, 34e3], [16e3, 48e3]].forEach(([a, b], k) => { const [co, i] = SERVIS[(n + k) % 4]; daj('servis', a, b, { co, voz: SUPRAVY_MUV[i].voz }); }); }
  return o;
}
/** čo vezie nákladná súprava zostavená hráčom */
export function nakladVlaku(voz) { const N = { EAS: 'uhlie', FAL: 'štrk', ZAS: 'palivo', ZAE: 'palivo', GAG: 'balený tovar', SGS: 'kontajnery', RES: 'drevo', LAA: 'nové autá' }, p = {}; for (const v of voz) if (N[v]) p[N[v]] = (p[N[v]] || 0) + 1; const k = Object.entries(p).sort((a, b) => b[1] - a[1]); return k.length > 2 ? 'zmiešaný tovar' : k.map((q) => q[0]).join(' a '); }
export const nazovMisie = (m) => DRUHY[m.druh].n + (m.co ? ': ' + m.co : '');
export function profilHtml(p, meno, e) {
  if (!p) return ''; const k = Math.max(3, Math.min(100, (p.xp - p.od) / Math.max(1, p.do - p.od) * 100)); return `<div class="mt-prof"><b>${e(meno)}</b><span>úroveň ${p.uroven}</span><span>${(p.body || 0).toLocaleString('sk')} b.</span><span>${suma(p.peniaze)}</span><i title="${p.xp} XP z ${p.do}"><u style="width:${k}%"></u></i><small>${p.xp.toLocaleString('sk')} XP, do ďalšej úrovne ${(p.do - p.xp).toLocaleString('sk')} · misie ${p.misie} · ${p.km.toLocaleString('sk')} km${p.havarie ? ' · havárie ' + p.havarie + ' (zavinené ' + (p.zavinene || 0) + ')' : ''}</small>${p.odznaky.length ? `<div class="odz">${p.odznaky.map((q) => `<em>${e(ODZNAKY[q] || q)}</em>`).join('')}</div>` : ''}</div>`;
}
