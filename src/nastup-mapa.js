// Nástup do vlaku z mapy hráčov: hráč sa vezie ako cestujúci alebo pracuje ako sprievodca, vo vlaku automatiky aj iného hráča.
// Stojí na pozeraní vlaku (online.sledujVlak a sledujHraca): vlak vedie niekto iný, hráč je v ňom medzi ľuďmi. S.vezie = { rola, k, od }.
import { druhPultu } from './pult-schema.js';

/** smie hráč pracovať ako sprievodca? (kurz v src/vycvik.js) */
export const smieSpr = (cfg) => { const p = cfg && cfg.profil, v = p && p.vycvik; return !!(v && v.spr); };
/** je na serveri kurz sprievodcu? */
const kurz = (cfg) => { const p = cfg && cfg.profil; return !!(p && p.vycvik && p.vycvik.spr !== undefined); };
/** tlačidlá na karte vlaku alebo hráča; k = 'v' + id vlaku alebo 'h' + id hráča, prevz = tlačidlo rušňovodiča */
export const nastupHtml = (k, cfg, osob, prevz = '') => !osob && !prevz ? '' : `<div class="mh-na"><b>Nastúpiť ako</b>${osob ? `<button type="button" data-a="nastup" data-r="cestujuci" data-k="${k}">Cestujúci</button>` : ''}${prevz}${!osob || !kurz(cfg) ? '' : smieSpr(cfg) ? `<button type="button" data-a="nastup" data-r="sprievodca" data-k="${k}">Sprievodca</button>` : '<button type="button" data-vycvik="s" title="Najprv si sprav krátky výcvik sprievodcu">Sprievodca, treba výcvik</button>'}</div>`;
/** má vlak hráča vozeň s kanónom? (pancierový vlak, includes/kanon.php) */
export const maKanon = (voz) => (voz || []).some((k) => /^(HTA|HTU|HDE)(Q[0-9A-Z]{1,8})?$/i.test(k));
export const strelecHtml = (k) => `<button type="button" data-a="nastup" data-r="strelec" data-k="${k}">Strelec pri kanóne</button>`;
/** vezie vlak z poriadku cestujúcich? */
export const osobnyT = (T) => druhPultu(T) !== 'n';

export class NastupMapa {
  /** h = { S, cfg, online(), vlak, spec(), act, toast, esc, touch, meno(st), ciel() = najbližšia stanica (vagon.h.ciel), ohlas(názov) = vlakový rozhlas, koniec(text), vyber(st), sprH, cesta } */
  constructor(h) { this.h = h; this.t = 0; }
  async nastup(k, rola) {
    const { S, toast, act, vlak, touch, cfg } = this.h, on = this.h.online(); if (this.bezi || !on) return; if (rola === 'sprievodca' && !smieSpr(cfg)) return toast('Ako sprievodca môžeš nastúpiť, keď si spravíš krátky výcvik.');
    this.bezi = 1; try { if (S.vezie) { await this.h.sprH.koniec(); S.vezie = null; }
      await on.pozriZ(k); if (!S.run || !S.sleduj || S.sleduj === 'zaznam') return; if (rola === 'usporiadatel') return toast('Ideš vo vlaku ako <b>usporiadateľ</b>. Úlohy sa ti ukážu, keď vlak stojí.'); if (rola === 'strazca') return toast('Ideš vo vlaku ako <b>strážca zlata</b>. Úlohy sa ti ukážu, keď vlak zastaví.'); if (rola === 'domino' && !vlak.osob && !this.h.spec().osob) return toast('Ideš vo vlaku ako <b>kurič Domino</b>. Prikladaj drevo do kotla a na zastávkach urob svoju prácu.'); if (rola === 'veterinar') return toast('Ideš vo vlaku ako <b>veterinár</b>. Úlohy sa ti ukážu, keď vlak zastaví.'); if (rola === 'tunelar' && !vlak.osob && !this.h.spec().osob) return toast('Ideš vo vlaku ako <b>pomocník z Handlovej</b>. Úlohy sa ti ukážu, keď vlak zastaví.'); if (rola === 'pumpar') { if (!this.h.spec().rucna) return toast('Vodič ešte nie je na drezine. Nastúp, keď prijme misiu.'); S.vezie = { rola, k, od: Date.now() }; S.sit = S.flip < 0 ? 0 : 1; act.view.call(null, 0); return toast('Stojíš pri páke oproti vodičovi. Zaberaj s ním v rytme a pri zastávkach urob svoju prácu.'); } if (rola === 'strelec') { S.vezie = { rola, k, od: Date.now() }; on.h.kam().chce = 1; for (let i = 0; i < 30 && on.bezi; i++) await new Promise((r) => setTimeout(r, 100)); await on.sync(); const dv = on.h.spol && on.h.spol.d; if (dv && dv.rola === 'strelec' && !dv.vediem) return toast('Ideš vo vlaku ako <b>strelec</b>. Keď vodič zastaví pri úlohe, sadneš si ku kanónu a dostaneš cvičné náboje.'); return on.h.kanon().sadni(); } if (!vlak.osob && !this.h.spec().osob) return toast('Tento vlak nevezie cestujúcich, môžeš ho len pozerať.');
      S.vezie = { rola, k, od: Date.now() }; act.vlak(); if (rola === 'sprievodca') this.h.sprH.zacni(); else { this.h.cesta.zacni(); toast('Vezieš sa ako cestujúci. ' + (touch ? 'Sadnúť = sadneš si alebo sa porozprávaš, Vystúpiť je v paneli vlaku.' : `<b>${this.h.klaves()}</b> = sadnúť si, porozprávať sa, pri dverách v stanici vystúpiť, C = vlak zvonku.`)); }
    } finally { this.bezi = 0; }
  }
  /** vystúpi v stanici, kde vlak práve stojí */
  vystup() {
    const { S, toast } = this.h; if (!S.vezie) return; if (Math.abs(S.v) > 0.05) return toast('Vlak ide. Vystúpiš, až keď zastaví v stanici.'); const c = this.h.ciel(), st = c && c.vStanici ? c.st : -1; if (st >= 0) this.h.vyber(st); this.h.cesta.vystupil(st); this.h.koniec(st >= 0 ? `Vystúpil si v stanici <b>${this.h.esc(this.h.meno(st))}</b>.` : 'Vystúpil si z vlaku.');
  }
  /** tlačidlo v paneli vlaku: v stanici sa vystupuje, cestou sa dá jazda skončiť */
  tlacidlo() { const { S } = this.h; if (!S.vezie) return null; const c = Math.abs(S.v) < 0.05 && this.h.ciel(); return c && c.vStanici ? { t: 'Vystúpiť', stoji: 1, f: () => this.vystup() } : { t: 'Skončiť cestu', f: () => this.h.koniec() }; }
  /** cestujúcemu ohlási stanicu vlakový rozhlas, sprievodca to robí sám */
  krok(dt) { if ((this.t += dt) < 1) return; this.t = 0; const { S, volby, esc } = this.h; if (!S.vezie || S.vezie.rola !== 'cestujuci') { if (volby.je('vystup')) volby.ukaz('vystup', null); return; } const c = this.h.ciel(), tu = c && c.vStanici && Math.abs(S.v) < 0.05; if (tu || volby.je('vystup')) volby.ukaz('vystup', tu && !this.h.cesta.on ? { nadpis: 'Stanica ' + esc(c.st >= 0 ? this.h.meno(c.st) : c.nazov), volby: [{ t: 'Vystúpiť', f: () => this.vystup() }] } : null); if (c && !c.vStanici && c.s < 100 && S.vezie.hl !== c.id) { S.vezie.hl = c.id; this.h.ohlas(c.nazov); } }
}
