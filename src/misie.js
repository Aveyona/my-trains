// Misie: ponuka úloh zo stanice, súpravy k nim, profil hráča (peniaze, XP, úroveň, odznaky).
import { cestaStanic, uzlove } from './cestovny.js';

export const DRUHY = {
  osobak: { n: 'Osobný vlak', d: 'Os', eur: 14, xp: 12, voz: ['B', 'B', 'BC', 'B'], t: 'Zastav v každej stanici a rozvez cestujúcich.' },
  rychlik: { n: 'Rýchlik', d: 'R', eur: 18, xp: 10, voz: ['B', 'B', 'BC', 'BC', 'BDS', 'WR', 'AP', 'A'], t: 'Preprav cestujúcich medzi veľkými mestami.' },
  ic: { n: 'InterCity', d: 'R', eur: 22, xp: 11, voz: ['B', 'B', 'B', 'BC', 'BDS', 'WR', 'AP', 'A'], t: 'Rýchly spoj na dlhú vzdialenosť, dôležitý je čas.' },
  nocny: { n: 'Nočný rýchlik', d: 'R', eur: 20, xp: 10, voz: ['B', 'BC', 'BDS', 'LE', 'LE', 'WL', 'WL', 'LAA'], t: 'Cestujúci spia, jazdi plynulo.' },
  naklad: { n: 'Nákladný vlak', d: 'Pn', eur: 26, xp: 12, voz: ['EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS'], t: 'Ťažký vlak, brzdi včas.' },
  rusen: { n: 'Presun rušňa', d: 'Lv', eur: 6, xp: 5, voz: [], t: 'Presuň rušeň do iného depa.' },
};
const NAKLADY = [['uhlie', Array(14).fill('EAS')], ['štrk', Array(12).fill('FAL')], ['kontajnery', Array(11).fill('SGS')], ['palivo', Array(12).fill('ZAE')], ['drevo', Array(10).fill('RES')], ['nové autá', Array(10).fill('LAA')]];
export const ODZNAKY = { prva: 'Prvá misia', desat: '10 misií', sto: '100 misií', km100: '100 km', km1000: '1 000 km', presny: 'Presný ako hodinky', naklad: 'Nákladiak', nocny: 'Nočná zmena', dialka: 'Diaľkový rušňovodič', vypravca: 'Výpravca', rozpis: 'Podľa rozpisu', pomocnik: 'Ochotný rušňovodič', pretekar: 'Pretekár', expres: 'Rýchlejší ako expres' };
export const suma = (n) => Math.round(n).toLocaleString('sk') + ' €';
export const odhad = (druh, d) => { const k = d / 1000, p = DRUHY[druh]; return { eur: Math.round((80 + k * p.eur) / 10) * 10, xp: Math.round((40 + k * p.xp) / 10) * 10 }; };

/** osem úloh zo stanice: rôzne druhy, vzdialenosti a smery */
export function ponukaMisii(g, stanice, st, rnd = Math.random) {
  const C = []; for (const s of [1, 0]) for (const i of uzlove(stanice)) { if (i === st) continue; const p = cestaStanic(g, st * 2 + s, i); if (p) C.push({ ciel: i, p, s, d: p[p.length - 1].d }); } const pouz = new Set(), o = [];
  const daj = (druh, lo, hi, extra) => { const v = C.filter((c) => c.d >= lo && c.d <= hi && !pouz.has(druh + c.ciel)); if (!v.length) return; const c = v[rnd() * v.length | 0]; pouz.add(druh + c.ciel); o.push({ druh, ...c, voz: DRUHY[druh].voz, ...extra, od: odhad(druh, c.d) }); };
  daj('osobak', 7e3, 50e3); daj('osobak', 15e3, 90e3); daj('rychlik', 40e3, 180e3); daj('ic', 150e3, 6e5); const n = rnd() * NAKLADY.length | 0; for (const k of [0, 1]) { const [co, voz] = NAKLADY[(n + k * 2 + (k ? 1 : 0)) % NAKLADY.length]; daj('naklad', 15e3, k ? 250e3 : 90e3, { co, voz }); } daj('nocny', 120e3, 6e5); daj('rusen', 7e3, 80e3); return o;
}
export const nazovMisie = (m) => DRUHY[m.druh].n + (m.co ? ': ' + m.co : '');
export function profilHtml(p, meno, e) {
  if (!p) return ''; const k = Math.max(3, Math.min(100, (p.xp - p.od) / Math.max(1, p.do - p.od) * 100)); return `<div class="mt-prof"><b>${e(meno)}</b><span>úroveň ${p.uroven}</span><span>${(p.body || 0).toLocaleString('sk')} b.</span><span>${suma(p.peniaze)}</span><i title="${p.xp} XP z ${p.do}"><u style="width:${k}%"></u></i><small>${p.xp.toLocaleString('sk')} XP, do ďalšej úrovne ${(p.do - p.xp).toLocaleString('sk')} · misie ${p.misie} · ${p.km.toLocaleString('sk')} km${p.havarie ? ' · havárie ' + p.havarie + ' (zavinené ' + (p.zavinene || 0) + ')' : ''}</small>${p.odznaky.length ? `<div class="odz">${p.odznaky.map((q) => `<em>${e(ODZNAKY[q] || q)}</em>`).join('')}</div>` : ''}</div>`;
}
