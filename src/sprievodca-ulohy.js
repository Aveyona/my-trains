// Úlohy sprievodcu podľa hodnosti: otázka na príchod, spor o miesto a prestup. Hodnosti a body počíta server (includes/sprievodca.php, MYTN_SPR_HOD), poradie musí sedieť.
export const HODNOSTI = ['Pomocný sprievodca', 'Sprievodca', 'Starší sprievodca', 'Vlakvedúci'];
/** čo sa hráč s hodnosťou naučí nové, do oznamu o povýšení */
export const NOVE = ['', 'Cestujúci sa ťa budú pýtať na príchod.', 'Budeš riešiť aj spory o miesto.', 'Budeš vybavovať aj prestupy na iné vlaky.'];
export const PRESTUP = 5; // koľko minút treba na prestup

const MIN = 60000, hm = (t) => { const d = new Date(t); return d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); }, den = (t) => { const d = new Date(t); return d.getDate() + '. ' + (d.getMonth() + 1) + '.'; };
const zamies = (L, r) => { const o = [...L]; for (let i = o.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [o[i], o[j]] = [o[j], o[i]]; } return o; };
const minut = (n) => n + (n === 1 ? ' minútu' : n > 1 && n < 5 ? ' minúty' : ' minút');

/** kedy budeme v stanici: jedna z troch možností je podľa poriadku */
export function cas(c, r) {
  const Z = c.trasa.filter((z) => z.pr > c.teraz + 2 * MIN).slice(0, 6); if (Z.length < 2) return null; const z = Z[r() * Z.length | 0], o = r() < 0.5 ? -1 : 1;
  return { druh: 'cas', n: 'Otázka cestujúceho', text: `„Prosím vás, kedy budeme v stanici ${c.esc(z.nazov)}?“`, poriadok: Z.map((q) => `${c.esc(q.nazov)} ${hm(q.pr)}`).join('<br>'), v: zamies([[hm(z.pr), 1], [hm(z.pr + o * 7 * MIN), 0], [hm(z.pr - o * 16 * MIN), 0]], r), dobre: 'Ďakujem, zavolám domov, nech ma čakajú.', zle: `Podľa poriadku je príchod o ${hm(z.pr)}.` };
}
/** dvaja na jednom mieste: jeden z lístkov je na iný deň alebo do iného vozňa */
export function miesto(c, r) {
  const m = 11 + (r() * 60 | 0), voz = c.voz, zly = r() < 0.5 ? 0 : 1, inyDen = r() < 0.5, L = [0, 1].map((i) => ({ den: i === zly && inyDen ? c.teraz + 864e5 : c.teraz, voz: i === zly && !inyDen ? voz + 1 : voz }));
  return { druh: 'miesto', n: 'Spor o miesto', text: `Dvaja cestujúci chcú to isté miesto ${m} vo vozni ${voz}. Dnes je ${den(c.teraz)}<br>${L.map((l, i) => `<b>${i + 1}. lístok:</b> ${den(l.den)}, vozeň ${l.voz}, miesto ${m}`).join('<br>')}<br>Kto tu má sedieť?`, v: [['Prvý cestujúci', zly === 1 ? 1 : 0], ['Druhý cestujúci', zly === 0 ? 1 : 0]], dobre: 'Aha, moja chyba. Prepáčte, hneď si presadnem.', zle: `${zly ? 'Druhý' : 'Prvý'} lístok je ${inyDen ? 'na iný deň' : 'do iného vozňa'}, miesto patrí ${zly ? 'prvému' : 'druhému'}.` };
}
/** stihne cestujúci prestup? odchody(st, od, do) → [{ cislo, ciel, od }] */
export function prestup(c, r) {
  const M = [], mimo = new Set([...(c.presli || []), c.z, ...c.trasa.map((q) => q.nazov)]); /* späť, ani tam, kam ideme sami, neprestupuje */ for (const z of c.trasa.filter((q) => q.pr > c.teraz + 3 * MIN).slice(0, 5)) for (const o of c.odchody(z.st, z.pr + MIN, z.pr + 25 * MIN)) if (!mimo.has(o.ciel)) M.push([z, o, Math.floor(o.od / MIN) - Math.floor(z.pr / MIN)]); if (!M.length) return null;
  const T = M.filter((q) => q[2] < PRESTUP), D = M.filter((q) => q[2] >= PRESTUP), V = T.length && (!D.length || r() < 0.5) ? T : D, [z, o, n] = V[r() * V.length | 0], ok = n >= PRESTUP;
  return { druh: 'prestup', n: 'Prestup', text: `„V stanici ${c.esc(z.nazov)} prestupujem na vlak ${c.esc(o.cislo)}, smer ${c.esc(o.ciel)}, stihnem to?“<br>Náš príchod: ${hm(z.pr)}. Odchod prípoja: ${hm(o.od)}.<small>Na prestup treba aspoň ${PRESTUP} minút.</small>`, v: [['Áno, stihnete', ok ? 1 : 0], ['Zavolám výpravcovi', ok ? 0 : 1]], radio: ok ? '' : `Tu sprievodca. V stanici ${z.nazov} máme cestujúceho na vlak ${o.cislo}, na prestup má len ${minut(n)}.`, dobre: ok ? 'Výborne, ešte si stihnem kúpiť kávu.' : 'Ďakujem, že ste za mňa zavolali.', zle: `Na prestup je ${minut(n)}, ${ok ? 'to stačí' : 'to je málo, treba zavolať výpravcovi'}.` };
}
/** náhodná úloha pre hodnosť, najradšej iná než naposledy; null = teraz sa žiadna nehodí */
export function uloha(hod, c, r = Math.random, bola = '') { const F = zamies([cas, miesto, prestup].slice(0, hod), r).map((f) => () => f(c, r)); let zal = null; for (const f of F) { const u = f(); if (!u) continue; if (u.druh !== bola) return u; zal = zal || u; } return zal; }
