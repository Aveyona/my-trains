// Plán trasy vlastného vlaku: cesta cez zastávky zvoleným smerom a jej platená dĺžka. Rovnaký výpočet má server v includes/trasa.php, zmenu robiť v oboch.
import { cielCez } from './misie.js';

/** trasa vlastného vlaku P = { ciel, cez, smer }: { ciel, p, s, d, priamo = dĺžka najkratšej cesty, plat = platená dĺžka, ten istý úsek len raz } alebo null. Rovnako ráta server, mytn_plan_trasa() v includes/trasa.php */
export function trasaPlanu(g, st, P) { const c = cielCez(g, st, P.cez, P.ciel, P.smer === undefined ? [1, 0] : [P.smer]); if (!c) return null; const z = cielCez(g, st, [], P.ciel); const U = new Set(); let plat = 0; c.p.forEach((q, i) => { if (!i) return; const a = c.p[i - 1].k >> 1, b = q.k >> 1, k = Math.min(a, b) + '-' + Math.max(a, b); if (!U.has(k)) { U.add(k); plat += q.d - c.p[i - 1].d; } }); return { ...c, cez: [...P.cez], priamo: z ? z.d : c.d, plat }; }

/** pridá zastávku i na miesto, kde cestu predĺži najmenej; null = cez ňu sa do cieľa nedá */
export function vlozZastavku(g, st, P, i) { let b = null; for (let k = 0; k <= P.cez.length; k++) { const cez = [...P.cez.slice(0, k), i, ...P.cez.slice(k)], c = trasaPlanu(g, st, { ...P, cez }); if (c && (!b || c.d < b.d - 1)) b = { d: c.d, cez }; } return b && b.cez; }
