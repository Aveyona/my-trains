// Prípojný vlak: prestup medzi vlakom hráča a skutočným osobným vlakom z cestovného poriadku. Raz hráč vezie ľudí na prípoj, inokedy je prípojom on.
import { druhMisie } from './grafikon.js';
import { hm } from './cestovny.js';

const OS = new Set(['osobak', 'rychlik', 'ic', 'nocny']), osobny = (T) => OS.has(druhMisie(T));
/** ľudia potrebujú na prestup aspoň minútu, dlhšie ako 12 minút sa na prípoj nečaká */
export const PRESTUP = 60000, NAJ = 720000;
const popis = (g, meno, q) => ({ T: q.T, cislo: q.T.cislo, ciel: meno(g.casy(q.T)[g.casy(q.T).length - 1].st), od: q.od, do: q.od - PRESTUP });

/** prípoj, ktorý odchádza zo stanice st krátko po príchode hráča; pr = najskorší príchod, ja = { gvd, dalej: zvyšné stanice hráča } */
export function pripojZo(g, meno, st, pr, ja) {
  if (!g) return null; const moje = new Set(ja.dalej), L = g.odchody(st, pr + PRESTUP + 45000, pr + NAJ).filter((q) => { if (q.T.id === ja.gvd || !osobny(q.T)) return false; const C = g.casy(q.T); return !moje.has(C[C.length - 1].st) && !moje.has(C[q.i + 1].st); }); return L.length ? popis(g, meno, L[0]) : null;
}
/** ďalší vlak rovnakým smerom, keď prípoj ušiel */
export function dalsi(g, meno, st, p) { const C = g.casy(p.T), c = C[C.length - 1].st, L = g.odchody(st, p.od + 1000, p.od + 144e5).filter((q) => osobny(q.T) && g.casy(q.T).some((x, i) => i > q.i && x.st === c)); return L.length ? popis(g, meno, L[0]) : null; }
/** vlak, ktorý do stanice st príde krátko po plánovanom odchode hráča a niekto z neho chce prestúpiť k hráčovi */
export function pripojDo(g, meno, st, od, ja) {
  if (!g) return null; const moje = new Set(ja.dalej); let n = null; for (const T of g.dnes()) { if (T.id === ja.gvd || !osobny(T)) continue; const C = g.casy(T), i = C.findIndex((c) => c.st === st); if (i < 1 || C[i].pr < od + 5000 || C[i].pr > od + 200000 || (C[i + 1] && moje.has(C[i + 1].st)) || moje.has(C[i - 1].st)) continue; if (!n || C[i].pr < n.pr) n = { T, i, pr: C[i].pr, cislo: T.cislo, z: meno(C[0].st) }; } return n;
}
/** kedy ten vlak naozaj príde, poriadok sa medzitým môže zmeniť */
export const prichod = (g, n) => g.casy(n.T)[n.i].pr;
export const vetaPripoj = (p) => `Vlak ${p.cislo} do stanice ${p.ciel} odchádza o ${hm(p.od)}.`;
export const pokynPripoj = (p) => `Príď najneskôr o ${hm(p.do)}, prípoj je vlak ${p.cislo} do stanice ${p.ciel}.`;
