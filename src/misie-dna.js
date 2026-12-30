// Misie dňa: každý deň niekoľko bežných misií podľa skutočných podujatí a správ, rovnaké pre všetkých. Vyrába ich server (includes/misie-dna.php),
// tu je len časť výberu „Misie dňa“. Hráč ich vidí v každej stanici; misia z inej stanice ho tam po kliknutí presunie aj s druhom jazdy.
import { odhad, suma } from './misie.js';
import { misieDna, TYP_DRUHU } from './misie-moje.js';

/** riadky do vlakového príkazu: čo a kedy sa naozaj koná a odkiaľ to hra vie */
export function dnaRiadky(m, e) {
  const d = m && m.dna; if (!d) return []; const z = d.zdroj || {}, ok = /^https?:\/\//i.test(z.url || '');
  return [[(d.info || '').startsWith('Námet je') ? 'Námet' : 'Podujatie', d.info ? e(d.info) : ''], ['Zdroj', ok ? `<a style="color:inherit" href="${e(z.url)}" target="_blank" rel="noopener noreferrer nofollow">${e(z.n || 'odkaz')}</a>` : ''], ['Autor', d.kto === 'hermes' ? 'Hermes, umelá inteligencia' : '']];
}

/** metódy pre Online */
export const DNA = {
  /** všetky misie dňa; tu = [[id, jazda]], ktoré sa dajú začať z vybranej stanice, tie sú prvé */
  dnaZoznam(tu) {
    const y = this.vy, T = new Map(tu), a = [], b = []; misieDna().forEach((m, i) => {
      if (T.has(m.id)) { a.push({ ...T.get(m.id), dna: m.id }); return; }
      const st = this.st.findIndex((s) => s.name === m.zac), typ = TYP_DRUHU[m.druh]; if (st < 0) return; const doma = st === y.st && typ === y.typ, q = { v: 4000 + i, dna: m.id, nazov: m.nazov, pod: `${m.zac} › ${m.ciel}, ${m.dna.km} km`, eur: suma(this.eurObt(odhad(m.druh, m.dna.km * 1000).eur)), p: [] };
      b.push(doma ? { ...q, ciel: this.st.findIndex((s) => s.name === m.ciel), zn: 'teraz na ňu nie je vhodný vlak', t: m.t, nie: 1 } : { ...q, ciel: st === y.st ? -1 : st, zn: st === y.st ? 'začína tu' : 'presunieš sa na začiatok', cin: () => { y.typ = typ; this.h.store.set('jtyp', typ); y.dna = m.id; y.sel = null; this.vyStanica(st); } });
    }); return [...a, ...b];
  },
};
