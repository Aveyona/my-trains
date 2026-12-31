// Po skončení misie: ďalšia misia pre ten istý vlak v tejto stanici alebo v okolí. Kto chce, vystúpi a vyberie si inú, alebo ide voľnou jazdou.
// Osobný vlak, ktorý stojí správnym smerom, pokračuje z miesta. Inak ho posunovači pristavia na odchod: rušeň prepoja na druhý koniec alebo vozne dajú pod nakládku.
import { DRUHY, ciele, ciel, nakladVlaku, nazovMisie, odhad, suma, zamok, preukaz } from './misie.js';
import { cestaStanic, poriadok } from './cestovny.js';
import { naplanuj } from './praca.js';
import { hlavneMisie, TYP_DRUHU } from './misie-moje.js';
import { krokyText } from './kroky.js';
import { postupKratky } from './postup.js';
import { jeMuv } from './kategorie.js';
import { bezOsobnej } from './bez-osobnej.js';

const OKOLIE = 40000, OSOBNE = ['osobak', 'rychlik', 'ic', 'nocny'], km = (d) => (d / 1000).toFixed(d < 10000 ? 1 : 0).replace('.', ',') + ' km';
/** vzdialenosti, z ktorých sa vyberá po jednej misii */
const PASMA = [[5e3, 30e3], [30e3, 80e3], [80e3, 250e3]];

/** metódy pre Online */
export const DALSIA = {
  /** súprava hráča tak, ako práve stojí */
  mojVlak() { return { rus: this.h.rusen(), voz: this.h.vlak.voz.map((v) => v.t.m.id) }; },
  /** ciele zo stanice st, kam môj vlak smie: napätie aj oprávnenie; druh určuje súprava a dĺžka cesty */
  mojeCiele(st, { rus, voz } = this.mojVlak()) {
    if (jeMuv(rus) && !voz.length) return []; const nap = this.h.nap; return ciele(this.m.g, this.st, st).map((c) => ({ ...c, druh: this.typMisie(voz, c.p, rus) })).filter((c) => !(c.bez && OSOBNE.includes(c.druh)) && c.d >= PASMA[0][0] && c.d < PASMA[2][1] && DRUHY[c.druh] && !DRUHY[c.druh].vyp && (!nap || nap.moze(rus, nap.trasa(c.p))));
  },
  /** misie pre môj vlak zo stanice st: najviac dve zvláštne a po jednej z každého pásma vzdialenosti */
  mojeMisie(st, rnd = Math.random) {
    const V = this.mojVlak(), C = this.mojeCiele(st, V), co = nakladVlaku(V.voz), ur = (this.cfg.profil && this.cfg.profil.uroven) || 1, o = [], inde = []; for (const typ of new Set(C.map((c) => TYP_DRUHU[c.druh]))) {
      const sedi = (m) => !m.supr && (!m.rus || m.rus === V.rus) && (m.druh !== 'servis') && (!m.co || m.co === co), H = hlavneMisie({ typ, st, stanice: this.st, C, g: this.m.g, mam: [V.rus], el: () => true, uroven: ur, supravy: [], sedi: (q) => sedi(q.vl) && C.some((c) => c.ciel === q.ciel && c.druh === q.druh) }, rnd);
      o.push(...H.tu.filter((q) => !preukaz(this.cfg.profil, q.druh)).sort(() => rnd() - 0.5).slice(0, 2)); inde.push(...H.inde.filter((q) => q.st >= 0 && sedi(q.m)));
    }
    for (const [a, b] of PASMA) { const L = C.filter((c) => c.d >= a && c.d < b && !zamok(this.cfg.profil, c.druh, c.d) && !o.some((q) => q.ciel === c.ciel)); if (L.length) { const N = L.sort(() => rnd() - 0.5).slice(0, 6), c = N.find((q) => this.vpred(st, q)) || N[0]; /* radšej tam, kam sa dá pokračovať z miesta */ o.push({ ...c, co: c.druh === 'naklad' ? co : c.druh === 'servis' ? 'údržba trate' : '', od: odhad(c.druh, c.d) }); } }
    return { tu: o.map((q) => ({ ...q, zac: st, rus: V.rus, voz: V.voz, vpred: this.vpred(st, q) })).sort((a, b) => !!b.vpred - !!a.vpred), inde: this.okolie(st, inde) };
  },
  /** cesta rovno dopredu z miesta, kde osobný vlak stojí; null = vlak treba pristaviť */
  vpred(st, q) { if (!OSOBNE.includes(q.druh) && q.druh !== 'rusen') return null; const u = this.h.S.run && this.h.S.stopped === st && this.uzolVpredu(), p = u && u.d === 0 && u.st === st && cestaStanic(this.m.g, u.k, q.ciel), d = p ? p[p.length - 1].d : 0; return d && d <= q.d * 1.15 + 500 ? { p, d } : null; },
  /** zvláštne misie, ktoré začínajú do 40 km; keď odtiaľto nič nejde, aj najbližšie stanice, z ktorých ide */
  okolie(st, L) { const o = []; for (const { m, st: i } of L) { const c = ciel(this.m.g, st, i); if (c && c.d <= OKOLIE) o.push({ st: i, d: c.d, m }); } return o.sort((a, b) => a.d - b.d).slice(0, 3); },
  najblizsie(st) { const s = this.st[st], V = this.mojVlak(), o = []; for (const i of this.st.map((q, k) => [k, Math.hypot((q.lon - s.lon) * 0.66, q.lat - s.lat)]).filter(([k]) => k !== st && !this.st[k].halt && !/^Výhybňa/.test(this.st[k].name) && !(bezOsobnej(this.st[k]) && this.h.vlak.vezie)).sort((a, b) => a[1] - b[1]).slice(0, 12)) { const c = ciel(this.m.g, st, i[0]); if (c && c.d <= OKOLIE && this.mojeCiele(i[0], V).some((q) => !zamok(this.cfg.profil, q.druh, q.d))) o.push({ st: i[0], d: c.d }); if (o.length > 2) break; } return o.sort((a, b) => a.d - b.d); },

  /** karta s misiami pre môj vlak */
  dalsia(K, st) {
    const e = this.h.esc, bezV = this.h.odpojene(), M = bezV ? { tu: [], inde: [] } : this.mojeMisie(st), B = M.inde.concat(M.tu.length || bezV ? [] : this.najblizsie(st)), t = Date.now(); this.vyKarta = null; this.cielM = null;
    const kde = (i) => { const T = this.trasaDo(i); return T && T.length ? 'ukážem ti cestu' : 'leží za vlakom, najprv zmeň smer (R)'; };
    K.innerHTML = `<h2>Ďalšia misia pre tento vlak</h2><p>${e(this.menoRusna(this.h.rusen()))}, ${this.h.vlak.voz.length ? 'počet vozňov ' + this.h.vlak.voz.length : 'bez vozňov'}, stanica ${e(this.meno(st))}</p><div data-o="t">${bezV ? '<p>Vlak je rozpojený. Najprv pripoj vozne, potom dostaneš ďalšiu misiu.</p>' : ''}${M.tu.length ? `<div class="cps">${M.tu.map((q, i) => { const c = q.vpred || q, tr = this.trvanie({ ...q, p: c.p }), kr = krokyText(q.vl, this.obt()); return `<button data-v="${i}"><b>${e(q.vl ? q.vl.nazov : nazovMisie(q))} › ${e(this.meno(q.ciel))}</b><small>${e((q.vl && q.vl.t) || DRUHY[q.druh].t)}</small>${kr ? `<small class="kro">${e(kr)}</small>` : ''}${((p) => (p ? `<small>Postup: ${e(p)}</small>` : ''))(q.vl && postupKratky(q.vl.id))}<small>${km(c.d)}, asi ${Math.max(5, Math.round(tr / 300000) * 5)} min · ${q.vpred ? 'pokračuješ z miesta' : 'posunovači ti vlak pristavia na odchod'}</small><small class="odme">${suma(this.eurNoc(this.eurObt(q.od.eur), t, t + tr))}${this.nocText(t, t + tr)} · ${q.od.xp} XP</small></button>`; }).join('')}</div>` : bezV ? '' : '<p>Z tejto stanice teraz pre tento vlak žiadna misia nie je.</p>'}${B.length ? `<div class="cps"><div class="lab">V okolí</div>${B.map((q, i) => `<button data-i="${i}"><b>${q.m ? e(q.m.nazov) + ', ' : 'Misie '}zo stanice ${e(this.meno(q.st))}</b><small>${km(q.d)} odtiaľto, ${kde(q.st)}. Po zastavení ti misiu ponúknem.</small></button>`).join('')}</div>` : M.tu.length || bezV ? '' : '<p>Ani do 40 km odtiaľto. Vyber si iný vlak alebo jazdi voľne.</p>'}</div><div class="go"><button data-d>Vystúpiť a vybrať inú misiu</button><button data-z>Voľná jazda</button></div>`;
    const T = K.querySelector('[data-o="t"]'); if (M.tu.length) this.obtVyber(T, () => this.dalsia(K, st));
    K.querySelectorAll('[data-v]').forEach((b) => { b.onclick = () => this.vezmi(K, b, M.tu[+b.dataset.v]); }); K.querySelectorAll('[data-i]').forEach((b) => { b.onclick = () => this.kMisii(K, B[+b.dataset.i]); }); this.poMisii(K, st);
  },
  /** tlačidlá Vystúpiť a Voľná jazda, rovnaké na karte po misii aj pri výbere ďalšej */
  poMisii(K, st) {
    this.servisKarta(K);
    K.querySelector('[data-z]').onclick = () => { K.parentNode.hidden = true; if (this.cp) this.bezMisie(); this.h.toast('Jazdíš ďalej voľne. Keď zastavíš v stanici, ďalšiu misiu pre tento vlak nájdeš v ponuke Hrať online.'); };
    K.querySelector('[data-d]').onclick = async () => { K.innerHTML = '<h2>Misie</h2><p>Hľadám nové úlohy…</p>'; this.stop(); this.h.koniecJazdy(); await this.h.dostan(st); this.vstup(K); };
  },
  /** prijme misiu: z miesta, alebo vlak nanovo pristaví v tej istej stanici */
  async vezmi(K, b, q) {
    this.vyKarta = K; if (!q.vpred || this.h.S.stopped !== q.zac || this.h.S.v !== 0) return this.vyStart(b, { ...q, znova: 1 });
    b.disabled = true; let cp; try { cp = await this.prijmi({ ...q, p: q.vpred.p, d: q.vpred.d, povod: q }); } catch (x) { b.disabled = false; return this.h.toast(this.h.esc(x.message), 'bad'); }
    this.vyKarta = null; this.stop(); cp.misia.st = 1; /* rušeň už beží */ this.h.trasa(null); this.minD = this.minS = this.odp = undefined; this.h.S.online = true; if (this.h.novaMisia) this.h.novaMisia(); K.parentNode.hidden = true; this.start(cp); if (cp.misia.t) this.radio('Výpravca', cp.misia.t);
  },
  /** voľnou jazdou k misii v okolí; po zastavení v tej stanici sa ponuka otvorí sama */
  kMisii(K, q) {
    if (this.cp) this.bezMisie(); K.parentNode.hidden = true; this.cielM = { st: q.st }; const T = this.trasaDo(q.st); if (T && T.length) this.h.trasa(T); else this.h.toast(`Stanica <b>${this.h.esc(this.meno(q.st))}</b> leží za vlakom, ${km(q.d)}. Zmeň smer (R) a cúvaj, alebo si trasu nastav na mape.`);
  },
  /** voľná jazda: zastavil hráč tam, kde ho čaká misia? */
  prisielPoMisiu() { const c = this.cielM, { S } = this.h; if (!c || this.cp || !S.run || S.sleduj || S.havaria || S.v !== 0 || S.stopped !== c.st) return; this.cielM = null; this.dalsia(this.h.karta(), c.st); },
};
