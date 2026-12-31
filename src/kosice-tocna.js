// Misia Rušeň vzadu v rotunde: potrebný rušeň stojí za iným a výjazd zapratal tretí. Hráč sadá do jedného po druhom a cez točňu ich prekladá.
// Údaje sú v assets/posun-dvaja.json (kľúč Košice: točňa, pole rot), kroky a odmenu stráži server (includes/posun-dvaja.php), točňu ovláda src/tocne.js. Bez grafiky, panel kreslí PosunDvaja.
import { slova } from './navod-nakladky.js';
import { dotyk } from './telefon.js';
import { najdiRusen } from './modely/rusne/index.js';

/** najbližšie k točni smie zaparkovaný rušeň stáť, a kde sa odovzdáva posledný, v metroch od konca koľaje */
export const OD_TOCNE = 8, ODOVZDAJ = 70;
const dlzka = (r) => (najdiRusen(r) || { len: 17 }).len || 17;

export class Rotunda {
  /** h = PosunDvaja.h rozšírené o prenes(rušeň, { e, s, d }) a store */
  constructor(h) { this.h = h; this.pd = null; }
  /** nový stav zo servera; nanovo = začiatok jazdy, rušne sa rozostavia */
  stav(d, nanovo) {
    const bol = this.pd; this.pd = d; if (!d) { if (bol) this.uprac(); this.R = null; return; } if (!nanovo && this.R) return;
    const z = this.h.store.get('rotunda', null), q = d.rot; this.R = q.R.map((r) => ({ ...r })); if (z && z.id === d.id && z.R.length === q.R.length && z.R.filter((r) => r.ok).length === d.i) this.R.forEach((r, i) => Object.assign(r, z.R[i])); else this.R.slice(0, d.i).forEach((r, i) => Object.assign(r, { e: q.volne[i], s: this.stred(q.volne[i]), ok: 1 }));
    this.ja = -1; this.cakaj = 1;
  }
  stred(e) { const E = this.h.net.edges[e]; return E ? E.len / 2 : 90; }
  uprac() { const { spr } = this.h; for (const o of spr.vsetky) if (String(o.id).startsWith('mrot')) spr.zmaz(o.id); }
  /** točňa, okolo ktorej sa misia hrá */
  get T() { return this.h.net.toc.get(this.pd.rot.T); }
  meno(e) { const i = this.T.K.findIndex((q) => q.k >> 1 === e); return `Koľaj ${i + 1}`; }
  /** rozostaví rušne, ktoré hráč nevedie */
  postav(i) {
    const { net, spr } = this.h, r = this.R[i], E = net.edges[r.e]; if (!E) return false; const s = Math.max(1, Math.min(E.len - 1, r.s + r.d * dlzka(r.r) / 2)); return spr.postav('mrot' + i, { voz: ['R' + r.r], nl: '', P: [[r.e, r.d]], e: r.e, s, d: r.d }, r.n);
  }
  /** hráč nastúpi do rušňa i, ostatné ostanú stáť na svojich miestach */
  nastup(i) { const r = this.R[i]; this.uprac(); this.h.prenes(r.r, { e: r.e, s: r.s, d: r.d }); this.ja = i; this.R.forEach((_, j) => { if (j !== i) this.postav(j); }); this.uloz(); this.h.snd.beep(880, 0.08); this.h.toast(`Sedíš v rušni <b>${this.h.esc(r.n)}</b>.`, 'ok'); }
  uloz() { this.h.store.set('rotunda', { id: this.pd.id, R: this.R.map(({ e, s, d, ok }) => ({ e, s, d, ok })) }); }
  /** vybral si správny rušeň? Posledný sa von nedostane, kým stojí niekto pred ním a na výjazde */
  vyber(i) { const r = this.R[i], n = this.R.filter((q) => q.ok).length; if (Math.abs(this.h.S.v) > 0.05) return this.h.toast('Najprv zastav.', 'bad'); if (r.von && n < this.R.length - 1) return this.h.toast(this.R.some((q) => !q.ok && !q.von && q.e === r.e) ? 'Tento rušeň sa ešte nepohne, iný stojí medzi ním a točňou.' : 'Von sa ešte nedostane, na výjazdovej koľaji stojí iný rušeň.', 'bad'); if (r.pred !== undefined && !this.R[r.pred].ok) return this.h.toast('Tento rušeň sa ešte nepohne, iný stojí medzi ním a točňou.', 'bad'); this.nastup(i); }
  /** kde stojí hráčov rušeň: { e, s, d, cely } */
  poloha() { const { vlak, celo } = this.h, a = celo(1).l, b = celo(-1).l; return { e: vlak.H.e, cely: a.e === b.e && vlak.H.e === vlak.T.e, a, b, s: (vlak.H.s + vlak.T.s) / 2, d: vlak.H.d }; }
  /** vráti { t, p, zle, tl } pre panel; ok = krok je splnený */
  krok() {
    const { net, S, vlak } = this.h, d = this.pd, q = d.rot, T = this.T; if (!T || !q.R.every((r) => net.edges[r.e]) || !q.volne.every((e) => net.edges[e])) return { t: 'Príprava', p: 'Rušne sa pripravujú…' };
    if (this.cakaj) { this.cakaj = 0; const i = this.R.findIndex((r) => !r.ok); this.nastup(i < 0 ? 0 : i); if (d.i < this.R.length - 1 && !d.i) this.vyberaj = 1; }
    const r = this.R[this.ja], P = this.poloha(), stoji = Math.abs(S.v) < 0.05, v = Math.abs(S.v) * 3.6, W = slova(dotyk), E = net.edges[P.e];
    if (r.ok) { const L = this.R.map((x, i) => [x, i]).filter(([x]) => !x.ok); return { t: 'Vyber ďalší rušeň.', p: 'Prejdeš doň pešo popri koľaji. Pozor na poradie, posledný ide von len po voľnej koľaji.', tl: L.map(([x, i]) => `<button type="button" class="main" data-pd="rus${i}">${this.h.esc(x.n)}</button>`).join('') }; }
    if (vlak.voz.length) return { t: 'Odpoj druhý rušeň.', p: 'Na točňu sa zmestí len jeden.', zle: 1 };
    if (v > 12) return { t: `Spomaľ na 10 km/h: ${W.brzdi}.`, p: 'Pri točni sa jazdí krokom.', zle: 1 };
    const ciel = r.von ? [q.von] : q.volne, naT = P.e === T.e || vlak.T.e === T.e, mena = ciel.map((e) => this.meno(e)).join(' alebo ');
    if (!naT && r.vysiel && !r.stal) return { t: 'Vráť sa na most a zastav.', p: 'Každý rušeň musí na moste zastaviť, až potom smie ďalej.', zle: 1 };
    if (!naT && ciel.includes(P.e) && (P.e !== r.e || r.vysiel)) { // za točňou na cieľovej koľaji
      const k = T.K.find((x) => x.k >> 1 === P.e).k & 1, odT = (l) => (k ? E.len - l.s : l.s), bl = Math.min(odT(P.a), odT(P.b)), zad = Math.max(odT(P.a), odT(P.b)), zvys = E.len - zad;
      if (r.von) { if (P.cely && zvys < ODOVZDAJ) return stoji ? this.hotov(P, 1) : { t: `Zastav: ${W.brzdi}.`, p: 'Tu na rušeň čaká rušňovodič vlaku.', zle: 1 }; return { t: 'Choď k výjazdu z depa.', p: `Rušeň odovzdáš o ${Math.max(5, Math.round((zvys - ODOVZDAJ + 10) / 5) * 5)} m.` }; }
      if (P.cely && bl > OD_TOCNE) return stoji ? this.hotov(P) : { t: `Zastav: ${W.brzdi}.`, p: 'Celý rušeň je mimo točne, tu môže ostať.' }; return { t: 'Zíď z mosta celým rušňom.', p: `Zastav až ${OD_TOCNE} m za točňou, aby sa most mohol otáčať.` };
    }
    if (naT) { r.vysiel = 1; if (!(vlak.H.e === T.e && vlak.T.e === T.e)) return { t: 'Zájdi na most a zastav v strede.', p: 'Najviac 5 km/h. Most je len o pár metrov dlhší než rušeň.' }; if (stoji) r.stal = 1; const spojP = T.spoj[S.front.d > 0 ? 1 : 0], dobre = spojP && ciel.includes(spojP.k >> 1); return !r.stal ? { t: `Zastav v strede mosta: ${W.brzdi}.`, p: 'Strojmajster pozrie, či rušeň nikde neprečnieva.' } : dobre ? { t: 'Zíď z točne na koľaj pred tebou.', p: `Vpredu je ${this.meno(spojP.k >> 1).toLowerCase()}, tá je správna.` } : stoji ? { t: `Otoč most: vyber ${mena} a stlač Otočiť.`, p: r.von ? 'To je výjazd z depa.' : 'Na tejto koľaji rušeň nikomu nezavadzia.' } : { t: `Zastav v strede mosta: ${W.brzdi}.`, p: 'Potom vyberieš koľaj.' }; }
    if (P.e !== r.e && T.K.some((x) => x.k >> 1 === P.e)) return { t: 'Vráť sa na točňu.', p: `Táto koľaj musí ostať voľná. Rušeň patrí na ${mena.toLowerCase()}.`, zle: 1 };
    if (!T.K.some((x) => x.k >> 1 === P.e)) return { t: 'Vráť sa k točni.', p: 'Odišiel si príliš ďaleko.', zle: 1 };
    { const k = T.K.find((x) => x.k >> 1 === P.e).k & 1, m = Math.min(...[P.a, P.b].map((l) => (k ? E.len - l.s : l.s))); return { t: 'Choď pomaly k točni.', p: `${r.von ? 'Tento rušeň čaká vlak. ' : ''}Ostáva ${Math.max(0, Math.round(m))} m, najviac 10 km/h. Most sa k tebe natočí sám.` }; }
  }
  /** rušeň stojí na mieste, krok sa pošle serveru */
  hotov(P, von) { const r = this.R[this.ja]; Object.assign(r, { e: P.e, s: P.s, d: P.d, ok: 1 }); this.uloz(); return { t: von ? 'Rušeň je odovzdaný' : 'Rušeň je preložený', p: 'Zapisujem…', ok: 1 }; }
}
