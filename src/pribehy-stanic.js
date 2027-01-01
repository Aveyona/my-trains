// Príbehy staníc: všetky misie, ktoré dávajú stanice, po staniciach. Otvára ich ľavý stĺpec ponuky Hrať online.
// Odomknutú misiu hráč prijme rovno odtiaľto, hra ho presunie do jej stanice a pripraví vlak. Misie, ktoré odomkne až kúpa, sa neukazujú. Hore sú misie, ktoré ešte nehral, pod nimi časť Už hrané a celkom dole tie, čo dnes už nepôjdu. Zoznam zostavuje server (includes/misie-stanic.php).
import { prehlad, prehladPara, prehladVykres } from './drezina-navod.js';
import { prehladKocka } from './kocka-misia.js';
import { POSUN_MISIE } from './posun-misie.js';
import { misieHraca, jeSpecialna } from './misie-stanic.js';
import { misiaPodla } from './misie-moje.js';
import { ciele, preukaz, suma } from './misie.js';

/** názov v menu aj v ponuke Hrať online */
export const PRIBEHY = 'Príbehy staníc';
/** misie staníc, ktoré sa spúšťajú z ponuky Hrať online; herňa a hry v stanici sem nepatria */
const vyber = () => misieHraca().filter((m) => m.hl && /^(pribeh|posun)$/.test(m.druh));
/** tri misie jednej farmy začínajú v rôznych staniciach, v zozname sú spolu pod menom farmy */
const farma = (m) => /^hfarma/.test(m.id);

export const PRIBEHY_STANIC = {
  /** pripravená misia m s vlakom a trasou, zapamätá sa, kým je obrazovka otvorená */
  prMisia(m) {
    const y = this.vy, M = (y.PR = y.PR || new Map()); if (!M.has(m.id)) M.set(m.id, m.ok && m.druh === 'pribeh' && m.id !== 'drezina' && m.id !== 'para' && m.id !== 'vykres' && m.id !== 'kocka' && !/^(bm-|hpol[1-4]$)/.test(m.id) ? misiaPodla(m.id, { stanice: this.st, g: this.m.g, mam: (st) => this.mam(st), C: (st) => ciele(this.m.g, this.st, st, true), el: (c) => (this.h.nap ? this.h.nap.trasa(c.p) : true), supravy: this.h.supravy().filter((q) => !q.moj) }) : null); return M.get(m.id);
  },
  /** misia m ako jazda pre zoznam a príkaz */
  prJazda(m, v) {
    const e = this.h.esc, y = this.vy, i = this.st.findIndex((s) => s.name === m.st), r = this.prMisia(m), pa = m.id === 'para', vk = m.id === 'vykres', ko = m.id === 'kocka', dz = vk ? this.h.vykres() : pa ? this.h.para() : ko ? this.h.kocka() : m.id === 'drezina' && this.h.drez(), dvaja = m.hraci > 1, zn = [m.hot ? 'splnená' : '', dvaja ? 'pre dvoch hráčov' : ''].filter(Boolean).join(', '), hraci = ['Hráči', dvaja ? 'dvaja, druhého pozveš' : dz ? 'jeden alebo dvaja' : 'jeden'];
    const eur = !m.eur ? '' : suma(m.druh === 'posun' ? m.eur[0] : dz && dz.cena ? (dz.cfg.u ? Math.round(dz.cena / 4) : dz.cena) : this.eurObt(m.eur[0])), zaklad = { v, id: m.id, m, zn, nazov: m.n, pod: m.sk || '', eur, t: m.t, hist: m.id, post: m.id === 'drezina' || pa || vk || ko ? null : { id: POSUN_MISIE[m.id] ? 'posun3' : m.druh === 'posun' ? 'posun2' : m.id }, ciel: i, trasa: 'Stanica ' + m.st, p: [], mapa: { z: i } };
    if (!m.ok) return { ...zaklad, pod: '', zam: m.pod || 'Zatiaľ zamknutá.', zamn: m.dnes ? 'Dnes' : '', tl: m.dnes ? 'Dnes splnená' : 'Zamknuté', pozn: 'odmena za misiu', riadky: [hraci, ['Obtiažnosť', m.druh === 'posun' ? '' : this.obtText()]] };
    if (m.id === 'kufor') return { ...zaklad, eur: suma(m.eur[0]), pod: 'ako cestujúci', tl: 'Hrá sa ako cestujúci', nie: 1, riadky: [hraci, ['Ako začať', `v ponuke Hrať online vyber Cestujúci a stanicu ${e(m.st)}`], ['Opakovanie', 'raz za deň']] };
    if (POSUN_MISIE[m.id]) return { ...zaklad, pod: 'posun na vlečke', tl: 'Začať misiu', riadky: [hraci, ['Čas', `${POSUN_MISIE[m.id].limit / 60} minút, potom je odmena polovičná`], ['Opakovanie', 'odmena raz za deň']] };
    if (m.druh === 'posun' && m.sam) return { ...zaklad, pod: 'posun s vozňami', tl: 'Začať misiu', riadky: [hraci, ['Priebeh', 'vedieš posunovací rušeň, výhybky ti stavia hra'], ['Odmena', 'raz za deň']] };
    if (m.druh === 'posun') return { ...zaklad, pod: 'posun vo dvojici', tl: 'Pozvať hráča', riadky: [hraci, ['Priebeh', 'ty staviaš cestu ako výhybkár, pozvaný hráč vedie rušeň'], ['Odmena', 'dostanete ju obaja']] };
    if (dz) return { ...zaklad, pod: 'pešo, potichu', tl: 'Začať misiu', dvojica: m.id === 'drezina', nie: !dz.cena, riadky: [hraci, ...(vk ? prehladVykres : ko ? prehladKocka : pa ? prehladPara : prehlad)(dz.cfg.pokuta || 500), ko ? ['Opakovanie', 'štvrtina odmeny, raz za deň'] : pa ? ['Rušeň', 'parný rušeň 475.1 Šľachtičná ti ostane natrvalo'] : vk ? ['Potom', 'odomkne sa misia Výkres do múzea'] : ['Potom', 'odomknú sa tri misie na Orave pre dvoch'], ['Obtiažnosť', this.obtText()]] };
    if (/^hpol[1-4]$/.test(m.id)) return { ...zaklad, eur: suma(m.eur[0]), pod: 'policajná misia', tl: 'Začať misiu', riadky: [hraci, ['Opakovanie', 'raz za deň'], ['Obtiažnosť', 'rovnaká pre všetkých']] };
    if (/^bm-/.test(m.id)) return { ...zaklad, eur: suma(this.eurObt(((this.h.bana().cfg || { m: [] }).m.find((q) => 'bm-' + q.id === m.id) || { eur: m.eur[0] }).eur)), pod: 'podzemná železnica', tl: 'Začať misiu', riadky: [hraci, ['Opakovanie', 'štvrtina odmeny, raz za deň'], ['Obtiažnosť', this.obtText()]] };
    if (!r) return { ...zaklad, nie: 1, riadky: [['Teraz', 'misia sa nedá pripraviť, načítaj hru znova']] };
    const J = this.vyMisia(r.q, v, r.st, { ...r.q }), od = this.meno(r.st); return { ...J, id: m.id, m, r, zn, zam: preukaz(this.cfg.profil, r.q.druh), z: r.st, pod: `${od} › ${J.pod}`, mapa: { ciel: r.st, z: r.q.ciel }, riadky: [J.riadky[0][1] ? J.riadky[0] : hraci, ['Začiatok', r.st === y.st ? '' : `presunieš sa do stanice ${e(od)}`], ...J.riadky.slice(1)] };
  },
  /** zoznam: najprv nehrané po staniciach (stanice, kde má hráč čo hrať, prvé), potom Už hrané a na konci misie, ktoré dnes už nepôjdu */
  vyPribehy(T, g) {
    const e = this.h.esc, S = new Map(), J = vyber().map((m, v) => this.prJazda(m, v)), znova = () => this.vyPribehy(T, g), hrana = (q) => q.m.hot || q.m.dnes, nadpis = (a, b) => `<div class="lab prs"><b>${e(a)}</b>${b ? `<span>${e(b)}</span>` : ''}</div>`;
    for (const q of J) { if (hrana(q)) continue; const k = (farma(q.m) ? '' : q.m.st) + '|' + (q.m.sk || ''); if (!S.has(k)) S.set(k, []); S.get(k).push(q); }
    const L = [...S.values()].sort((a, b) => b.some((q) => q.m.ok) - a.some((q) => q.m.ok)), H = J.filter(hrana).sort((a, b) => !!b.m.ok - !!a.m.ok).map((q) => ({ ...q, zn: q.zn.replace(/^splnená(, )?/, ''), pod: q.pod.includes(q.m.st) ? q.pod : [q.m.st, q.pod].filter(Boolean).join(', ') }));
    const kde = 'v ponuke Moje impérium kúpou areálu, depa, farmy, bane alebo podielu v stanici.', veta = !J.length ? `Zatiaľ nemáš žiadne misie. Získaš ich ${kde}` : J.some((q) => jeSpecialna(q.m)) ? '' : `Ďalšie misie získaš ${kde}`;
    T.innerHTML = `<div class="cps">${L.map((Q) => { const m = Q[0].m; return nadpis(farma(m) ? m.sk : m.st, farma(m) ? 'farma' : m.sk) + Q.map((q) => this.joRiadok(q)).join(''); }).join('')}${H.length ? nadpis('Už hrané') + H.map((q) => this.joRiadok(q)).join('') : ''}${veta ? `<p>${veta}</p>` : ''}</div>`;
    let v = 0; const P = [...L.flat(), ...H], d = P.find((q) => q.m.id === this.chcemMisiu) || P.find((q) => q.m.ok && !q.zam && !q.nie) || P[0]; /* chcemMisiu = misia vybraná na karte stanice v Mojom impériu */ this.obtVyber(T, znova); this.joJazdy(T, g, P, d ? d.v : -1, (n) => { v = n; });
    g.onclick = () => {
      const q = J[v]; if (!q || !q.m.ok) return; if (POSUN_MISIE[q.m.id]) return this.posunMisia(q.m.id); if (q.m.druh === 'posun') return q.m.sam ? this.h.posunD.sam(q.m.kl) : this.h.posunD.ponuka(q.m.kl || q.m.st); if (q.m.id === 'drezina') return this.h.drez().start(!this.vy.dv); if (q.m.id === 'para') return this.h.para().start(); if (q.m.id === 'vykres') return this.h.vykres().start(); if (q.m.id === 'kocka') return this.h.kocka().start(); if (/^hpol[1-4]$/.test(q.m.id)) return this.polStart(q.m.id); if (/^bm-/.test(q.m.id)) return this.h.bana().start(q.m.id.slice(3));
      return this.vyStart(g, { ...q.r.q, zac: q.r.st, pridel: 1 });
    };
  },
};
