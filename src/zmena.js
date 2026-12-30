// Zmena rušňovodiča: niekoľko skutočných vlakov po sebe, kde jeden končí, tam ďalší začína. Hra vlaky nájde v poriadku, overuje ich a odmenu ráta server (includes/zmena.php).
import { druhMisie } from './grafikon.js';
import { DRUHY, suma, zamok, odhad } from './misie.js';
import { hm } from './cestovny.js';

const MIN = 60000, cas = (ms) => { const m = Math.round(ms / MIN); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : ''); };
/** odchody podľa staníc v najbližších hodinách */
function odchody(G, zab, profil, t, hodin) {
  const M = new Map(), V = [], uzol = new Map(); for (const T of G.dnes(t)) {
    const Z = T.Z; if (zab.has(T.id) || T.hav || Z[Z.length - 1].pr < t || Z[0].od > t + (hodin + 1.5) * 36e5) continue; const dr = druhMisie(T); if (dr === 'servis') continue; const C = G.casy(T); if (!(C[C.length - 1].pr < 8e15)) continue; V.push([T, C, dr]); for (const c of C) if (c.od < 8e15) uzol.set(c.st, (uzol.get(c.st) || 0) + 1);
  }
  const dlho = Math.min(hodin, 2) * 36e5; for (const [T, C, dr] of V) { // osobný vlak alebo rýchlik sa dá odovzdať aj cestou, vo väčšej stanici
    const E = C.map((c, k) => k).filter((k) => k && (k === C.length - 1 || (dr !== 'naklad' && (uzol.get(C[k].st) || 0) >= 9 * Math.sqrt(hodin)))); for (let i = 0; i < C.length - 1; i++) { if (C[i].od < t + 2 * MIN || C[i].od > 8e15) continue; let n = 0; for (const k of E) { const dl = C[k].pr - C[i].od; if (k <= i || dl < 12 * MIN) continue; if (dl > dlho || n++ > 5) break; let L = M.get(C[i].st); if (!L) M.set(C[i].st, (L = [])); L.push({ T, i, k, dr, od: C[i].od, pr: C[k].pr, ciel: C[k].st }); } }
  } for (const L of M.values()) L.sort((a, b) => a.od - b.od); void profil; return M;
}
/**
 * nájde zmeny zo stanice st: hodin = dĺžka, vlakov = presný počet (pri pokračovaní), inak 2 až 6. Vráti najlepšie, každá začína iným vlakom.
 * Každá zmena je [{ T, i, k, dr, od, pr, ciel }], i = kde vlak preberieš, k = kde ho odovzdáš.
 */
export function najdiZmeny(G, zab, profil, st, hodin, vlakov = 0, kolko = 3, t = Date.now(), M = null) {
  M = M || odchody(G, zab, profil, t, hodin); const ciel = hodin * 36e5, N = []; let uzly = 0; const smie = new Map(), ok = (q) => { const k = (q.T.id * 128 + q.i) * 128 + q.k; if (!smie.has(k)) smie.set(k, !zamok(profil, q.dr, G.dlzka(q.T, q.i, q.k))); return smie.get(k); };
  const skore = (P) => { const d = P[P.length - 1].pr - P[0].od, cak = P.reduce((a, q, k) => a + (k ? q.od - P[k - 1].pr : 0), 0); return (vlakov ? d * 0.3 : Math.abs(d - ciel)) + cak * 0.6 - new Set(P.map((q) => q.dr)).size * 9 * MIN - (P[P.length - 1].ciel === st ? 12 * MIN : 0) + P.length * 2 * MIN; };
  const id = (s, t0, P, prvy) => {
    if (uzly++ > 6000) return; if (P.length >= 2 || (vlakov && P.length === vlakov)) { const d = P[P.length - 1].pr - P[0].od; if (vlakov ? P.length === vlakov : d > ciel * 0.7) { const k = skore(P); if (!prvy.n || k < prvy.k) { prvy.n = P.slice(); prvy.k = k; } if (vlakov || d > ciel * 0.95) return; } } if (P.length >= (vlakov || 6)) return;
    const L = M.get(s) || [], od = t0 + (P.length ? 4 : 2) * MIN, po = t0 + (P.length ? 25 : 40) * MIN; let n = 0; for (const q of L) { if (q.od < od) continue; if (q.od > po || n >= 9) break; if (P.some((x) => x.T === q.T) || (!vlakov && P.length && q.pr - P[0].od > ciel * 1.25) || !ok(q)) continue; n++; P.push(q); id(q.ciel, q.pr, P, prvy); P.pop(); }
  };
  for (const q of (M.get(st) || []).filter((q) => q.od >= t + 2 * MIN && q.od <= t + 40 * MIN).slice(0, 40)) { if (!ok(q)) continue; uzly = 0; const p = {}; id(q.ciel, q.pr, [q], p); if (p.n) N.push(p); }
  const uz = new Set(); return N.sort((a, b) => a.k - b.k).filter((p) => !uz.has(p.n[0].T.id) && uz.add(p.n[0].T.id)).slice(0, kolko).map((p) => p.n);
}

export const ZMENA = {
  /** príplatok v % za zmenu dlhú h hodín a navyše bez meškania (nastavuje sa v administrácii) */
  zmenaPr(h) { const p = this.cfg.zmenaPr || { h1: 50, h2: 100, h3: 200, nacas: 100 }; return [p['h' + h], p['h' + h] + p.nacas, p.nacas]; },
  zmenaTelo(P) { return P.map((q) => [q.T.id, q.i, q.k]); },
  zmenaRiadky(P) { const e = this.h.esc; return `<ol class="zml">${P.map((q) => `<li><b>${hm(q.od)}</b> ${e(q.T.cislo)} do stanice ${e(this.meno(q.ciel))}<small>${e(DRUHY[q.dr].n)}, ${q.k < q.T.Z.length - 1 ? 'odovzdáš' : 'príchod'} ${hm(q.pr)}</small></li>`).join('')}</ol>`; },
  /** záložka Zmena vo výbere online jazdy */
  vyZmena(T, g) {
    const e = this.h.esc, y = this.vy, G = this.graf, S = this.h.store, z = this.cfg.zmena, p = this.cfg.profil; if (z) return this.vyZmenaIde(T, g, z); const hod = y.hod || (y.hod = +S.get('jhod', 1) || 1), k = y.st + ':' + hod; if (!y.Z || y.Zk !== k || Date.now() - y.Zt > 60000) { y.Z = najdiZmeny(G, this.zabrate(), p, y.st, hod); y.Zk = k; y.Zt = Date.now(); y.Zn = null; }
    const H = `<p>Odvezieš niekoľko skutočných vlakov po sebe, na konci jedného na teba čaká ďalší. Čím dlhšia zmena, tým vyšší príplatok k odmene za všetky vlaky. Keď žiadny nemešká viac ako 5 minút, dostaneš ešte ${this.zmenaPr(hod)[2]} % navyše. Dokončiť ju môžeš aj neskôr, do troch dní.</p><div class="seg" role="group" aria-label="Dĺžka zmeny">${[1, 2, 3].map((h) => `<button type="button" data-hod="${h}" aria-pressed="${h === hod}">${h === 1 ? '1 hodina' : h + ' hodiny'}<small>+${this.zmenaPr(h)[0]} %</small></button>`).join('')}</div>`;
    if (!y.Z.length && !y.Zn) { const s0 = this.st[y.st], M = odchody(G, this.zabrate(), p, Date.now(), hod); y.Zn = []; for (const q of this.st.map((s, i) => ({ i, d: Math.hypot((s.lon - s0.lon) * 0.66, s.lat - s0.lat) })).filter((q) => q.i !== y.st && !this.st[q.i].halt && (M.get(q.i) || []).length > 2).sort((a, b) => a.d - b.d).slice(0, 14)) { if (najdiZmeny(G, null, p, q.i, hod, 0, 1, Date.now(), M).length) y.Zn.push(q.i); if (y.Zn.length > 3) break; } }
    const J = y.Z.map((P, v) => { const zak = P.reduce((a, q) => a + odhad(q.dr, G.dlzka(q.T, q.i, q.k)).eur, 0), [p1, p2] = this.zmenaPr(hod), eur = suma(Math.round(zak * (1 + p1 / 100))), K = P[P.length - 1]; return { v, id: 'z' + P[0].T.id, nazov: `${P.length} ${P.length < 5 ? 'vlaky' : 'vlakov'}, ${cas(K.pr - P[0].od)}`, pod: `${hm(P[0].od)} až ${hm(K.pr)}, koniec ${this.meno(K.ciel)}`, ciel: K.ciel, p: P.flatMap((q) => G.casy(q.T).slice(q.i, q.k + 1).map((c) => c.st)), eur, pozn: `približne, bez meškania ${suma(Math.round(zak * (1 + p2 / 100)))}`, hl: 'Príkaz na zmenu', riadky: [['Vlaky', this.zmenaRiadky(P)], ['Príplatok', `${p1} % za celú zmenu, bez meškania ${p2} %`]], tl: 'Začať zmenu' }; }), N = y.Z.length ? [] : this.vyStanice(y.Zn, 'zmena');
    let v = 0; T.innerHTML = H + (J.length ? `<div class="cps">${J.map((q) => this.joRiadok(q)).join('')}</div>` : `<p>Zo stanice ${e(this.meno(y.st))} teraz vlaky na zmenu nenadväzujú.${N.length ? ' Skús stanicu v okolí:' : ' Skús inú dĺžku alebo väčšiu stanicu.'}</p>${N.length ? `<div class="cps">${N.map((q) => this.joRiadok(q)).join('')}</div>` : ''}`);
    this.joJazdy(T, g, J.length ? J : [{ v: 0, hl: 'Príkaz na zmenu', nazov: 'Žiadna zmena', ciel: -1, t: 'Vyber inú dĺžku zmeny alebo inú stanicu.', nie: 1, tl: 'Začať zmenu' }, ...N], 0, (i) => { v = i; }); T.querySelectorAll('[data-hod]').forEach((b) => { b.onclick = () => { y.hod = +b.dataset.hod; S.set('jhod', y.hod); y.sel = null; this.vyKresli(this.vyKarta); }; });
    g.onclick = async () => { g.disabled = true; try { const r = await this.api({ akcia: 'zmenazac', hod, plan: this.zmenaTelo(y.Z[v]) }); this.cfg.zmena = r.zmena; y.Z = null; await this.zmenaDalej(); } catch (x) { g.disabled = false; y.Z = null; this.h.toast(e(x.message), 'bad'); } };
  },
  /** rozrobená zmena */
  vyZmenaIde(T, g, z) {
    const e = this.h.esc; T.innerHTML = `<div class="zms"><b>Zmena: hotové vlaky ${z.hot.length} z ${z.n}</b>${z.hot.length ? `<ol class="zml">${z.hot.map((q) => `<li>${e(q.c)} do stanice ${e(this.meno(q.ciel))}<small>${suma(q.eur)}, ${q.xp} XP${q.mes > 1 ? ', meškanie ' + q.mes + ' min' : ', načas'}</small></li>`).join('')}</ol>` : ''}<p>Ďalší vlak ide zo stanice <b>${e(this.meno(z.st))}</b>. Zmenu treba dokončiť do ${new Date(z.do).toLocaleString('sk-SK', { weekday: 'long', hour: '2-digit', minute: '2-digit' })}, potom dostaneš príplatok ${this.zmenaPr(z.hod || 1)[0]} %, bez meškania ${this.zmenaPr(z.hod || 1)[1]} %.</p><button type="button" data-zk>Ukončiť zmenu bez príplatku</button></div>`;
    this.joJazdy(T, g, [{ v: 0, hl: 'Príkaz na zmenu', nazov: `Zmena, vlak ${z.hot.length + 1} z ${z.n}`, ciel: z.st, trasa: 'Ďalší vlak ide zo stanice ' + this.meno(z.st), p: [], tl: z.hot.length ? 'Pokračovať v zmene' : 'Začať zmenu' }], 0); g.onclick = async () => { g.disabled = true; try { await this.zmenaDalej(); } catch (x) { g.disabled = false; this.h.toast(e(x.message), 'bad'); } };
    const k = T.querySelector('[data-zk]'); k.onclick = async () => { if (!k.dataset.iste) { k.dataset.iste = 1; k.textContent = 'Naozaj ukončiť?'; return; } k.disabled = true; try { await this.api({ akcia: 'zmenakoniec' }); this.cfg.zmena = null; } catch (x) { this.h.toast(e(x.message), 'bad'); } if (this.vyKarta) this.vyKresli(this.vyKarta); };
  },
  /** ďalší vlak zmeny; keď už odišiel alebo ho má niekto iný, nájde náhradu na celý zvyšok */
  async zmenaDalej() {
    const z = this.cfg.zmena, G = this.graf, t = Date.now(), zab = this.zabrate(); if (!z) throw new Error('Zmena už skončila.'); let p = z.plan[0]; const T = p && G.vlak(p[0]), C = T && G.casy(T)[p[1]];
    if (!C || zab.has(p[0]) || T.hav || C.od < t + 20000 || C.od > t + 60 * MIN) { const N = najdiZmeny(G, zab, this.cfg.profil, z.st, 4, z.n - z.hot.length, 1, t)[0]; if (!N) throw new Error(`Zo stanice ${this.meno(z.st)} teraz nejde vlak, ktorým by sa dalo pokračovať. Skús to neskôr, zmena ti ostáva.`); const r = await this.api({ akcia: 'zmenaplan', plan: this.zmenaTelo(N) }); this.cfg.zmena = r.zmena; p = r.zmena.plan[0]; this.h.toast('Pôvodný vlak už odišiel, dostal si iný.'); }
    this.vyKarta = null; await this.prevezmi(p[0], p[1], p[2]);
  },
  /** text o zmene na kartu po dojazde */
  zmenaHtml(q) {
    if (!q) return ''; const e = this.h.esc; if (q.koniec) return `<div class="zms"><b>Zmena je hotová</b><p>Vlakov: ${q.n}, priemer ${q.hod} bodov zo 100. ${q.nacas ? 'Všetky vlaky prišli bez väčšieho meškania.' : ''}${q.pr ? ` Príplatok ${q.pr} %:` : ''}</p><div class="odm"><b>+${suma(q.eur)}</b><b>+${q.xp} XP</b></div></div>`;
    const p = q.stav && q.stav.plan[0], T = p && this.graf.vlak(p[0]), c = T && this.graf.casy(T); return `<div class="zms"><b>Zmena: ${q.hot} z ${q.n}</b><p>${c ? `Ďalší vlak ${e(T.cislo)} do stanice ${e(this.meno(c[p[2]].st))}, odchod ${hm(c[p[1]].od)}.` : ''}</p></div>`;
  },
};
