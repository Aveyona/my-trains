// Bočné misie počas jazdy podľa rozpisu: ponúkne ich vysielačka, odmenu pripíše server (najviac jednu na zastavenie).
export const BOCNE = {
  presne: { n: 'Prípoj nečaká', xp: 60, eur: 150, body: 15 },
  balik: { n: 'Zásielka', xp: 90, eur: 250, body: 20 },
  lekar: { n: 'Záchranár', xp: 70, eur: 200, body: 15 },
  plynulo: { n: 'Pokojná jazda', xp: 80, eur: 200, body: 20 },
};
export const CO = ['lieky pre nemocnicu', 'náhradný diel pre depo', 'poštu', 'krv pre transfúznu stanicu', 'zabudnutý kufor'];

/** vyberie úlohu podľa zostávajúcich zastávok; meno = názov stanice, hm = čas */
export function ponuka(cp, meno, hm, mes, rnd = Math.random) {
  const Z = cp.body.map((b, i) => ({ b, i })).filter((q) => q.i >= cp.i && q.b.zast), T = ['plynulo']; if (!Z.length) return null; if (mes <= 2) T.push('presne'); if (Z.length > 1) T.push('lekar'); if (Z.length > 2) T.push('balik', 'balik'); for (let i = T.length; i--;) if (!BOCNE[T[i]]) T.splice(i, 1); if (!T.length) return null; let typ = T[rnd() * T.length | 0]; if (typ === cp.bolTyp) typ = T[rnd() * T.length | 0];
  const v = BOCNE[typ], A = Z[typ === 'plynulo' || typ === 'presne' ? Math.min(Z.length - 1, rnd() * 2 | 0) : 0], a = meno(A.b.st);
  if (typ === 'presne') return { typ, a: A.i, u: `do stanice ${a} najneskôr o ${hm(A.b.pr + 60000)}`, t: `v stanici ${a} čaká prípoj. Príďte tam najneskôr o ${hm(A.b.pr + 60000)}.` };
  if (typ === 'plynulo') return { typ, a: A.i, u: `do stanice ${a} bez prudkého brzdenia a prekročenia rýchlosti`, t: `vezieme školský výlet a deti spia. Do stanice ${a} jazdite plynulo, bez prudkého brzdenia a bez prekročenia rýchlosti.` };
  if (typ === 'lekar') return { typ, a: A.i, u: `v stanici ${a} stoj aspoň 60 s`, t: `cestujúcemu prišlo zle. V stanici ${a} stojte aspoň minútu, nastúpi záchranár.` };
  const B = Z[1 + (rnd() * Math.min(3, Z.length - 1) | 0)], co = CO[rnd() * CO.length | 0]; return { typ, a: A.i, b: B.i, co, u: `v stanici ${a} prevezmi ${co}, stoj aspoň 30 s`, u2: `odovzdaj ${co} v stanici ${meno(B.b.st)}`, t: `v stanici ${a} prevezmite ${co} a odovzdajte v stanici ${meno(B.b.st)}. Pri nakládke stojte aspoň 30 sekúnd.`, v };
}
/** krok úlohy; s = { stoji: index zastávky alebo -1, i: ďalší bod, now, prudko, over }; vráti 'ok', 'zle' alebo '' */
export function krok(q, s) {
  const cas = (ms) => { if (!q.od) q.od = s.now; return s.now - q.od >= ms; };
  if (q.typ === 'plynulo' && (s.prudko || s.over)) return 'zle';
  if (q.typ === 'balik' && q.mam) return s.stoji === q.b ? 'ok' : s.i > q.b ? 'zle' : '';
  if (s.stoji === q.a) { if (q.typ === 'presne') return s.prisiel <= q.do ? 'ok' : 'zle'; if (q.typ === 'plynulo') return 'ok'; if (q.typ === 'lekar') return cas(60000) ? 'ok' : ''; if (cas(30000)) { q.mam = 1; q.u = q.u2; q.zmena = 1; } return ''; }
  return s.i > q.a ? 'zle' : '';
}
