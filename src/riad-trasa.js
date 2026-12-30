// Vlastný vlak výpravcu mimo grafikonu: trasa cez zvolené stanice zložená zo skutočných úsekov cestovného poriadku, nakládka a vykládka len na doložených miestach.
// Ten istý výpočet robí hra (ukážka) aj server premávky (platí jeho výsledok).
import { nakladaSa, vykladaSa } from './miesta-nakladky.js';

export const VLASTNE = 9000, NAJ_ZAST = 8; // poradie vlaku v dni od 9000 nepoužíva cestovný poriadok
const UVRAT = 900, NAJ_CAS = 10 * 3600, PREJAZD = 40, CUDZI = 600;
/** druhy vlakov: typ = skratka v čísle, v = najvyššia priemerná rýchlosť m/s, r = sekundy na rozjazd, p = státie v sekundách (z = prvá stanica, n/v = nakládka a vykládka, '' = zvolená, m = každá na ceste), ako = vlaky z poriadku, po ktorých úsekoch má ísť */
export const DRUHY_VL = {
  n: { n: 'Nákladný vlak', typ: 'Pn', v: 22, r: 60, p: { z: 120, n: 720, v: 600, '': 120, m: 0 } },
  o: { n: 'Osobný vlak', typ: 'Os', v: 30, r: 30, p: { z: 240, '': 60, m: 60 }, ako: /^(Os|REX|Zr)$/ },
  r: { n: 'Rýchlik', typ: 'R', v: 36, r: 40, cu: 60, p: { z: 240, '': 120, m: 0 }, ako: /^(?!Pn$|Sl$|Os$)/ },
  s: { n: 'Služobný vlak', typ: 'Sl', v: 18, r: 40, co: 'služobný vlak', p: { z: 180, '': 120, m: 0 } },
  l: { n: 'Pomocný rušeň', typ: 'Sl', v: 24, r: 40, co: 'pomocný rušeň', p: { z: 120, '': 60, m: 0 } },
};
export const DOVODY_VL = { mim: 'mimoriadny vlak', pos: 'posila pre veľa cestujúcich', nah: 'náhrada za meškajúci vlak', pre: 'preprava rušňa', pom: 'pomoc na trati', nak: 'mimoriadny náklad', ine: 'iný dôvod' };
export const NAJ_TEXT = 60;
const KRATKY = 300, DLHY = 1.5; // sekundy jazdy úseku, ktorý ešte nie je dlhý, a pokuta za každú ďalšiu sekundu
/** vlastný text dôvodu: len obyčajné písmená, číslice a znamienka, bez odkazov, adries a dlhých čísel, skrátený. Platí výsledok servera */
export function cistyText(t) { return String(t || '').slice(0, 400).normalize('NFC').replace(/\S*(:\/\/|www\.|@)\S*/gi, ' ').replace(/\S+\.(sk|cz|com|net|org|eu|info|io|ru|gg|tv)\b\S*/gi, ' ').replace(/[^\p{L}\p{N} .,!?():%+-]/gu, ' ').replace(/\d[\d ]{6,}\d/g, ' ').replace(/(.)\1{3,}/gu, '$1$1').replace(/\s+/g, ' ').trim().slice(0, NAJ_TEXT).trim(); }
/** kto, kedy a prečo pustil vlak q, pre karty na mape */
export const dovodVl = (q) => [q.dovod === 'ine' && q.text ? '' : DOVODY_VL[q.dovod], q.text].filter(Boolean).join(', ');
export const MIMO = 'mimo grafikonu ŽSR';
export function mimoHtml(T, e) { const q = T.vlastny; if (!q) return ''; const d = dovodVl(q), c = q.kedy ? new Date(q.kedy).toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Bratislava' }) : ''; return `<p class="mimo"><b>Vlak ${MIMO}</b> Pustil ho výpravca${q.kym ? ' ' + e(q.kym) : ''}${c ? ' o ' + c : ''}.${d ? ' Dôvod: ' + e(d) + '.' : ''}</p>`; }

/** úseky medzi stanicami tak, ako po nich jazdia vlaky z poriadku: stanica -> [{ j, z, c, s, prva, posl }]; s = sekundy jazdy nákladného vlaku */
export function usekyStanic(D, X, druh = 'n') {
  const { v: NAJ_V, r: ROZ, ako } = DRUHY_VL[druh] || DRUHY_VL.n;
  const M = new Map(), N = new Map(); D.tr.forEach((t, i) => { const R = X.t[i], s = t[5], cudz = !!ako && !ako.test(t[0].split(' ')[0]); if (!R) return; R.forEach((j, k) => { const u = X.u[j], a = s[k * 3], b = s[k * 3 + 3]; if (!u || a === undefined || b === undefined || a === b || !D.g[a + '-' + b]) return; const kon = u[u.length - 2]; N.set(kon >> 1, (N.get(kon >> 1) || 0) + 1); const cas = (s[k * 3 + 4] - s[k * 3 + 2]) * 30, q = M.get(j); if (q) { q.s = Math.min(q.s, cas); q.cudz = q.cudz && cudz; return; } let L = 0; for (let n = 3; n < u.length; n += 2) L += u[n]; M.set(j, { j, z: a, c: b, s: cas, L, cudz, prva: u[2], posl: kon }); }); });
  const V = new Map(); for (const q of M.values()) { q.s = Math.max(q.s, Math.round(q.L / NAJ_V) + ROZ); q.hust = N.get(q.posl >> 1) || 0; if (!V.has(q.z)) V.set(q.z, []); V.get(q.z).push(q); } return V;
}
/** čo je na zozname zastávok zle; '' = dá sa. P = [{ st: číslo stanice, a: '' | 'n' | 'v', co }] */
export function overZastavky(P, meno, vl = 'n') {
  if (!Object.hasOwn(DRUHY_VL, vl)) return 'Neznámy druh vlaku.';
  if (!Array.isArray(P) || P.length < 2) return 'Vyber aspoň dve stanice.'; if (P.length > NAJ_ZAST) return `Naraz sa dá naplánovať najviac ${NAJ_ZAST} staníc.`; let ma = '', druh = '';
  for (let i = 0; i < P.length; i++) { const q = P[i], n = q && meno(q.st); if (!n) return 'Neznáma stanica.'; if (i && P[i - 1].st === q.st) return `Stanica ${n} je v zozname dvakrát za sebou.`; if (!q.a) continue; if (vl !== 'n') return 'Tento vlak nevozí náklad.'; if (q.a !== 'n' && q.a !== 'v') return 'Neznáma práca v stanici.';
    if (q.a === 'n') { if (ma) return `V stanici ${n} sa nedá nakladať, vlak už vezie: ${ma}. Najprv ho vylož.`; if (!nakladaSa(n).includes(q.co)) return `V stanici ${n} sa ${q.co || 'tento tovar'} nenakladá.`; if (druh && druh !== q.co) return `Vlak má vozne na ${druh}. Na ${q.co} vyprav iný vlak.`; ma = druh = q.co; } else { if (!ma) return `V stanici ${n} nie je čo vyložiť, vlak je prázdny.`; if (!vykladaSa(n).includes(ma)) return `V stanici ${n} sa ${ma} nevykladá.`; ma = ''; }
  } return '';
}
/** najrýchlejšia cesta z niektorého úseku pred po stanicu c; pokuta(q) = sekundy navyše za úsek */
function medzi(V, z, c, pred, pokuta, cudzi = CUDZI) {
  const D = new Map(), O = new Map(), hot = new Set(), H = []; const vloz = (q, d, o) => { if (D.has(q.j) && D.get(q.j) <= d) return; D.set(q.j, d); O.set(q.j, o); let i = H.length; H.push([d, q]); while (i) { const p = (i - 1) >> 1; if (H[p][0] <= H[i][0]) break; [H[p], H[i]] = [H[i], H[p]]; i = p; } }, von = () => { const v = H[0], q = H.pop(); if (H.length) { H[0] = q; for (let i = 0; ;) { let k = 2 * i + 1; if (k >= H.length) break; if (k + 1 < H.length && H[k + 1][0] < H[k][0]) k++; if (H[k][0] >= H[i][0]) break; [H[k], H[i]] = [H[i], H[k]]; i = k; } } return v; };
  /* dlhý úsek bez stanice drží vlak v rade a málokedy je celý voľný, radšej viac krátkych */ const cena = (o, q) => q.s + PREJAZD + Math.max(0, q.s - KRATKY) * DLHY + (q.cudz ? cudzi : 0) + pokuta(q) + (q.c === c ? q.hust * 4 : 0) + (o && o.posl !== q.prva ? UVRAT : 0); for (const q of V.get(z) || []) vloz(q, cena(pred, q), null);
  while (H.length) { const [d, q] = von(); if (hot.has(q.j)) continue; hot.add(q.j); if (d > NAJ_CAS * 3) break; if (q.c === c) { const L = []; for (let k = q; k; k = O.get(k.j)) L.push(k); return L.reverse(); } for (const n of V.get(q.c) || []) if (!hot.has(n.j) && n.c !== q.z) vloz(n, d + cena(q, n), q); } return null;
}
/** celá trasa: { Z: [[stanica, príchod, odchod]] v ms, R: [úseky], P: [[poradie zastávky, práca, tovar]] } alebo text, prečo to nejde */
export function naplanuj(V, P, meno, od, pokuta = () => 0, druh = 'n') {
  const zle = overZastavky(P, meno, druh); if (zle) return zle; const POBYT = DRUHY_VL[druh].p, Z = [[P[0].st, od, od + POBYT[P[0].a || 'z'] * 1000]], R = [], pr = P[0].a ? [[0, P[0].a, P[0].co]] : []; let t = Z[0][2], pred = null, ma = P[0].a === 'n' ? P[0].co : '';
  for (let i = 1; i < P.length; i++) {
    const L = medzi(V, P[i - 1].st, P[i].st, pred, pokuta, DRUHY_VL[druh].cu); if (!L) return `Medzi stanicami ${meno(P[i - 1].st)} a ${meno(P[i].st)} sa vlakom prejsť nedá.`; L.forEach((q, k) => { if (pred && pred.posl !== q.prva) { const z = Z[Z.length - 1]; z[2] = Math.max(z[2], z[1] + UVRAT * 1000); t = z[2]; } /* zmena smeru: rušeň prejde na druhý koniec */ t += q.s * 1000; const kon = k === L.length - 1, a = kon ? P[i].a || '' : 'm'; Z.push([q.c, t, t + POBYT[a] * 1000]); t = Z[Z.length - 1][2]; R.push(q.j); pred = q; }); if (P[i].a) { pr.push([Z.length - 1, P[i].a, P[i].a === 'v' ? ma : P[i].co]); ma = P[i].a === 'n' ? P[i].co : ''; }
  } if (Z.length > 120 || t - od > NAJ_CAS * 1000) return 'Trasa je príliš dlhá, najviac 10 hodín.'; return { Z, R, P: pr };
}
