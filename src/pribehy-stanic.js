// Príbehy staníc: všetky misie, ktoré dávajú stanice, po staniciach. Otvára ich ľavý stĺpec ponuky Hrať online.
// Odomknutú misiu hráč prijme rovno odtiaľto, hra ho presunie do jej stanice a pripraví vlak. Pri zamknutej vidí podmienku, cenu podielu a tlačidlo na jeho kúpu. Zoznam zostavuje server (includes/misie-stanic.php).
import { prehlad, prehladPara, prehladVykres } from './drezina-navod.js';
import { prehladKocka } from './kocka-misia.js';
import { POSUN_MISIE } from './posun-misie.js';
import { misieHraca } from './misie-stanic.js';
import { misiaPodla } from './misie-moje.js';
import { ciele, preukaz, suma } from './misie.js';

/** názov v menu aj v ponuke Hrať online */
export const PRIBEHY = 'Príbehy staníc';
/** misie staníc, ktoré sa spúšťajú z ponuky Hrať online; herňa a hry v stanici sem nepatria */
const vyber = () => misieHraca().filter((m) => m.hl && /^(pribeh|posun)$/.test(m.druh));
/** tri misie jednej farmy začínajú v rôznych staniciach, v zozname sú spolu pod menom farmy */
const farma = (m) => /^hfarma/.test(m.id);

const KUPIT = { st: 'Kúpiť podiel', farma: 'Kúpiť farmu', bana: 'Kúpiť baňu', stadion: 'Kúpiť štadión', cbanka: 'Kúpiť podiel v banke', urad: 'Kúpiť Dopravný úrad' };

export const PRIBEHY_STANIC = {
  /** pripravená misia m s vlakom a trasou, zapamätá sa, kým je obrazovka otvorená */
  prMisia(m) {
    const y = this.vy, M = (y.PR = y.PR || new Map()); if (!M.has(m.id)) M.set(m.id, m.ok && m.druh === 'pribeh' && m.id !== 'drezina' && m.id !== 'para' && m.id !== 'vykres' && m.id !== 'kocka' && !/^(bm-|hpol[1-4]$)/.test(m.id) ? misiaPodla(m.id, { stanice: this.st, g: this.m.g, mam: (st) => this.mam(st), C: (st) => ciele(this.m.g, this.st, st, true), el: (c) => (this.h.nap ? this.h.nap.trasa(c.p) : true), supravy: this.h.supravy().filter((q) => !q.moj) }) : null); return M.get(m.id);
  },
  /** misia m ako jazda pre zoznam a príkaz */
  prJazda(m, v) {
    const e = this.h.esc, y = this.vy, i = this.st.findIndex((s) => s.name === m.st), r = this.prMisia(m), pa = m.id === 'para', vk = m.id === 'vykres', ko = m.id === 'kocka', dz = vk ? this.h.vykres() : pa ? this.h.para() : ko ? this.h.kocka() : m.id === 'drezina' && this.h.drez(), dvaja = m.hraci > 1, zn = [m.hot ? 'splnená' : '', dvaja ? 'pre dvoch hráčov' : ''].filter(Boolean).join(', '), hraci = ['Hráči', dvaja ? 'dvaja, druhého pozveš' : 'jeden'];
    const eur = !m.eur ? '' : suma(m.druh === 'posun' ? m.eur[0] : dz && dz.cena ? (dz.cfg.u ? Math.round(dz.cena / 4) : dz.cena) : this.eurObt(m.eur[0])), zaklad = { v, id: m.id, m, zn, nazov: m.n, pod: m.sk || '', eur, t: m.t, hist: m.id, post: m.id === 'drezina' || pa || vk || ko ? null : { id: POSUN_MISIE[m.id] ? 'posun3' : m.druh === 'posun' ? 'posun2' : m.id }, ciel: i, trasa: 'Stanica ' + m.st, p: [], mapa: { z: i } };
    if (!m.ok) { const k = m.kup; return { ...zaklad, pod: '', zam: m.pod || 'Zatiaľ zamknutá.', kup: k, tl: k ? (KUPIT[k[0]] || KUPIT.st) : 'Zamknuté', pozn: 'odmena za misiu', riadky: [hraci, [k ? { farma: 'Farma', bana: 'Baňa', stadion: 'Štadión', urad: 'Areál' }[k[0]] || 'Podiel' : '', k ? `${k[3] ? 'od ' + k[3] + ' % za ' : ''}${suma(k[2])}` : ''], ['Obtiažnosť', m.druh === 'posun' ? '' : this.obtText()]] }; }
    if (POSUN_MISIE[m.id]) return { ...zaklad, pod: 'posun na vlečke', tl: 'Začať misiu', riadky: [hraci, ['Čas', `${POSUN_MISIE[m.id].limit / 60} minút, potom je odmena polovičná`], ['Opakovanie', 'odmena raz za deň']] };
    if (m.druh === 'posun' && m.sam) return { ...zaklad, pod: 'posun s vozňami', tl: 'Začať misiu', riadky: [hraci, ['Priebeh', 'vedieš posunovací rušeň, výhybky ti stavia hra'], ['Odmena', 'raz za deň']] };
    if (m.druh === 'posun') return { ...zaklad, pod: 'posun vo dvojici', tl: 'Pozvať hráča', riadky: [hraci, ['Priebeh', 'ty staviaš cestu ako výhybkár, pozvaný hráč vedie rušeň'], ['Odmena', 'dostanete ju obaja']] };
    if (dz) return { ...zaklad, pod: 'pešo, potichu', tl: 'Začať misiu', nie: !dz.cena, riadky: [hraci, ...(vk ? prehladVykres : ko ? prehladKocka : pa ? prehladPara : prehlad)(dz.cfg.pokuta || 500), ko ? ['Opakovanie', 'štvrtina odmeny, raz za deň'] : pa ? ['Rušeň', 'parný rušeň 475.1 Šľachtičná ti ostane natrvalo'] : vk ? ['Potom', 'odomkne sa misia Výkres do múzea'] : ['Potom', 'odomknú sa tri misie na Orave pre dvoch'], ['Obtiažnosť', this.obtText()]] };
    if (/^hpol[1-4]$/.test(m.id)) return { ...zaklad, eur: suma(m.eur[0]), pod: 'policajná misia', tl: 'Začať misiu', riadky: [hraci, ['Opakovanie', 'raz za deň'], ['Obtiažnosť', 'rovnaká pre všetkých']] };
    if (/^bm-/.test(m.id)) return { ...zaklad, eur: suma(this.eurObt(((this.h.bana().cfg || { m: [] }).m.find((q) => 'bm-' + q.id === m.id) || { eur: m.eur[0] }).eur)), pod: 'podzemná železnica', tl: 'Začať misiu', riadky: [hraci, ['Opakovanie', 'štvrtina odmeny, raz za deň'], ['Obtiažnosť', this.obtText()]] };
    if (!r) return { ...zaklad, nie: 1, riadky: [['Teraz', 'misia sa nedá pripraviť, načítaj hru znova']] };
    const J = this.vyMisia(r.q, v, r.st, { ...r.q }), od = this.meno(r.st); return { ...J, id: m.id, m, r, zn, zam: preukaz(this.cfg.profil, r.q.druh), z: r.st, pod: `${od} › ${J.pod}`, mapa: { ciel: r.st, z: r.q.ciel }, riadky: [J.riadky[0][1] ? J.riadky[0] : hraci, ['Začiatok', r.st === y.st ? '' : `presunieš sa do stanice ${e(od)}`], ...J.riadky.slice(1)] };
  },
  /** zoznam po staniciach, najprv tie, kde má hráč čo hrať */
  vyPribehy(T, g) {
    const e = this.h.esc, S = new Map(), J = vyber().map((m, v) => this.prJazda(m, v)), znova = () => this.vyPribehy(T, g); for (const q of J) { const k = (farma(q.m) ? '' : q.m.st) + '|' + (q.m.sk || ''); if (!S.has(k)) S.set(k, []); S.get(k).push(q); }
    const L = [...S.values()].sort((a, b) => b.some((q) => q.m.ok) - a.some((q) => q.m.ok));
    T.innerHTML = `<div class="cps">${L.map((Q) => { const m = Q[0].m, k = (Q.find((q) => q.kup) || {}).kup; return `<div class="lab prs"><b>${e(farma(m) ? m.sk : m.st)}</b>${m.sk ? `<span>${e(farma(m) ? 'farma' : m.sk)}</span>` : ''}</div>${Q.map((q) => this.joRiadok(q)).join('')}${k ? `<button type="button" class="ine" data-kup="${Q.find((q) => q.kup).v}">${KUPIT[k[0]] || KUPIT.st} ${k[3] ? `od ${k[3]} % ` : ''}za ${e(suma(k[2]))}</button>` : ''}`; }).join('') || '<p>Zatiaľ nemáš žiadne misie staníc. Odomkne ich areál, depo, farma, baňa alebo podiel v stanici. Kúpiš ich v ponuke Môj biznis, na karte každého miesta sú jeho misie.</p>'}</div>`;
    let v = 0; const P = L.flat(), d = P.find((q) => q.m.ok && !q.zam && !q.nie) || P[0]; this.obtVyber(T, znova); this.joJazdy(T, g, P, d ? d.v : -1, (n) => { v = n; }); T.querySelectorAll('[data-kup]').forEach((b) => { b.onclick = () => this.h.kupMisie(J[+b.dataset.kup].kup); });
    g.onclick = () => {
      const q = J[v]; if (!q) return; if (!q.m.ok) return q.kup && this.h.kupMisie(q.kup); if (POSUN_MISIE[q.m.id]) return this.posunMisia(q.m.id); if (q.m.druh === 'posun') return q.m.sam ? this.h.posunD.sam(q.m.kl) : this.h.posunD.ponuka(q.m.kl || q.m.st); if (q.m.id === 'drezina') return this.h.drez().start(); if (q.m.id === 'para') return this.h.para().start(); if (q.m.id === 'vykres') return this.h.vykres().start(); if (q.m.id === 'kocka') return this.h.kocka().start(); if (/^hpol[1-4]$/.test(q.m.id)) return this.polStart(q.m.id); if (/^bm-/.test(q.m.id)) return this.h.bana().start(q.m.id.slice(3));
      return this.vyStart(g, { ...q.r.q, zac: q.r.st, pridel: 1 });
    };
  },
};
