// Cesta s cieľom: hráč, ktorý nastúpil z mapy ako cestujúci, si kúpi lístok s miestenkou, nájde svoje sedadlo a vystúpi v správnej stanici.
// Za prvú návštevu každej stanice dostane pečiatku. Cenu, čas cesty aj pečiatky stráži server (includes/listok.php). Ide to vo vlaku automatiky, ten má pevný poriadok.
import { hm } from './cestovny.js';

const vz = (n) => (n === 1 ? 'vozeň' : n < 5 ? 'vozne' : 'vozňov');
/** z ďalších zastávok vyberie najviac štyri: najbližšiu, konečnú a dve medzi nimi; Z = [{ st, pr }] */
export const vyberCielov = (Z) => { const n = Z.length; return n <= 4 ? Z : [0, Math.round((n - 1) / 3), Math.round((n - 1) * 2 / 3), n - 1].map((i) => Z[i]); };
/** číslo vozňa a miesta pre miestenku: voľné sedadlo v najbližšom vozni so sedadlami; voz = vozne, od = vozeň hráča (od 1), r = náhodné 0 až 1, lozko = 1 miesto pri voľnom lôžku */
export function miestenka(voz, osob, od, r = Math.random(), lozko = 0) {
  const L = []; for (let i = 0; i < osob; i++) { const w = voz[i]; if (!w || !w.seats || w.t.m.jedia || !!(w.lozka && w.lozka.length) !== !!lozko) continue; const S = w.seats.map((s, k) => ({ s, k })).filter((q) => !q.s.plne && (!lozko || w.lozka.some((l) => Math.abs(l.z - q.s.z) < 0.9 && Math.abs(l.x - q.s.x) < 1.3 && (q.s.y === undefined || (l.y > q.s.y && l.y < q.s.y + 1.7))))); if (S.length) L.push([Math.abs(i + 1 - od), i + 1, S]); }
  if (!L.length) return null; L.sort((a, b) => a[0] - b[0]); const m = L.slice(0, 3), [, car, S] = m[Math.min(m.length - 1, r * m.length | 0)], q = S[r * 97 % 1 * S.length | 0]; return { car, cislo: q.k + 1, x: q.s.x, z: q.s.z, lozko };
}

export class Listok {
  /** h = { S, vlak, volby, miesto() → { car, ws, von }, casom() = lístok do stanice nemá, ale platí mu lístok na čas, trat() → { Z: [{ st, pr }] ďalšie zastávky, z = stanica nástupu } alebo null, ciel(), meno(st), api, toast, esc, touch, vystup() } */
  constructor(h) { this.h = h; this.P = null; this.t = 0; }
  get on() { const { S } = this.h, v = S.vezie; return !!this.P && (!!S.cest || (!!v && v.rola === 'cestujuci')); }
  /** vlak, v ktorom hráč je: z mapy jeho vlastný objekt, na nástupišti nastúpil do cudzieho (hra ako cestujúci) */
  V() { const s = this.h.miesto(); return s && s.w ? s.w.V : this.h.vlak; }
  kluc() { const { S } = this.h, s = this.h.miesto(); return S.cest ? (s && s.w ? 'p' + s.w.id : '') : S.vezie ? S.vezie.k : ''; }
  /** pridelí miesto na sedenie vo vlaku, do ktorého hráč nastúpil s lístkom zo stanice */
  miesto() { const V = this.V(), s = this.h.miesto(); this.P.m = s && s.car ? miestenka(V.voz, V.osob, s.car) : null; this.P.sedel = this.P.pri = 0; this.t = 1; }
  /** po nástupe ponúkne ciele */
  async zacni() {
    if (this.h.S.cest) { if (this.P && this.P.zly) this.zrus(); return this.h.telefon(); } // cestujúci má lístky v telefóne
    this.zrus(); const T = this.h.trat(); if (!T || !T.Z.length) return; const Z = vyberCielov(T.Z), P = (this.P = { faza: 'vyber', Z, z: T.z }), k = this.kluc();
    try { P.info = await this.h.api({ akcia: 'cesinfo', z: T.z, st: Z.map((q) => q.st) }); if (!P.info || !Array.isArray(P.info.ceny)) throw 0; } catch { if (this.P === P) this.P = null; return; } if (this.P !== P || !k || this.kluc() !== k) { if (this.P === P && this.h.S.cest) this.P = null; return; } this.t = 1;
  }
  zrus() { this.P = null; this.h.volby.ukaz('cesta', null); }
  async kup(i) {
    const P = this.P, q = P.Z[i], { h } = this; if (P.caka) return; P.caka = 1; try { const r = await h.api({ akcia: 'cesstart', z: P.z, dal: P.Z[0].st, st: q.st, lozko: P.lozko ? 1 : 0 }); if (this.P !== P) return; Object.assign(P, { faza: 'cesta', st: q.st, pr: q.pr, eur: r.eur, m: miestenka(this.V().voz, this.V().osob, h.miesto()?.car || 1, Math.random(), P.lozko ? 1 : 0) }); h.toast(`Máš lístok do stanice <b>${h.esc(h.meno(q.st))}</b> za ${r.eur} €${P.m ? `, vozeň ${P.m.car}, ${this.co()} ${P.m.cislo}` : ''}.`, 'ok'); }
    catch (e) { h.toast(h.esc(e.message || 'Lístok sa nepodarilo kúpiť.'), 'bad'); } finally { P.caka = 0; this.t = 1; }
  }
  co() { return this.P.m && this.P.m.lozko ? 'lôžko' : 'miesto'; }
  /** sedí hráč na mieste z miestenky? */
  naMieste(s) { const m = this.P.m; return !!(m && s && s.ws && s.car === m.car && Math.hypot(s.ws.x - m.x, s.ws.z - m.z) < 0.6); }
  /** čo má cestujúci robiť teraz (bez slova Teraz), aj do panela pri sedení */
  teraz() {
    if (!this.on || this.P.faza !== 'cesta' || this.P.zly || (this.h.S.cest && this.h.casom && this.h.casom())) return ''; const P = this.P, { h } = this, X = h.esc(h.meno(P.st)), s = h.miesto(), c = h.ciel(), blizko = c && c.st === P.st;
    if (blizko && c.vStanici) return `Si v stanici ${X}. Vystúp.`; if (blizko && c.s < 100) return `Blíži sa stanica ${X}. ${s && s.ws ? 'Vstaň a choď' : 'Choď'} k dverám.`; if (P.sedel || (s && s.ws) || !P.m) return `Vezieš sa do stanice ${X}, príchod o ${hm(P.pr)}.`;
    const d = P.m.car - ((s && s.car) || 1); if (d) return `Tvoje ${this.co()} je vo vozni ${P.m.car}, číslo ${P.m.cislo}. Prejdi o ${Math.abs(d)} ${vz(Math.abs(d))} ${d > 0 ? 'dozadu' : 'dopredu'}.`; const m = P.m.z - (s && s.w ? s.w.z : h.S.wz); return Math.abs(m) > 1.2 ? `Tvoje ${this.co()} číslo ${P.m.cislo} je ${Math.round(Math.abs(m))} m ${m > 0 ? 'dozadu' : 'dopredu'}, ${P.m.x > 0 ? 'pri pravej' : 'pri ľavej'} strane v smere jazdy.` : `Tu je tvoje ${this.co()} číslo ${P.m.cislo}. ${h.touch ? 'Ťukni na Sadnúť.' : 'Sadni si klávesom ' + h.klaves() + '.'}`;
  }
  /** vystúpil v stanici st: server dá pečiatku */
  async vystupil(st) {
    const P = this.P, { h } = this; if (h.S.cest && P && P.faza === 'cesta' && st !== P.st) { P.m = null; P.sedel = P.pri = P.zly = 0; h.volby.ukaz('cesta', null); return h.toast(`Lístok do stanice <b>${h.esc(h.meno(P.st))}</b> platí ďalej, môžeš prestúpiť na iný vlak.`); }
    this.zrus(); if (!P || P.faza !== 'cesta' || st < 0) return; if (st !== P.st) return h.toast(`Vystúpil si inde, lístok bol do stanice <b>${h.esc(h.meno(P.st))}</b>.`);
    try { const r = await h.api({ akcia: 'ceskoniec', st, miesto: P.sedel ? 1 : 0 }); h.toast(`${r.nova ? '<b>Nová pečiatka:</b> ' : 'Cesta sa podarila: '}${h.esc(h.meno(st))}. Máš ${r.pec} z ${r.vsetkych} staníc.${r.xp ? ` Získal si ${r.xp} XP.` : ''}`, 'ok'); } catch (e) { h.toast(h.esc(e.message), 'bad'); }
  }
  krok(dt) {
    if ((this.t += dt) < 0.5) return; this.t = 0; const { h } = this, P = this.P; if (!P) return; if (!this.on) return this.zrus(); const s = h.miesto(), e = h.esc; if (h.S.cest && !(s && s.w)) return h.volby.ukaz('cesta', null); /* na nástupišti vedie src/cestujuci-online.js */
    if (h.S.cest && P.faza === 'cesta' && h.casom && h.casom()) return h.volby.ukaz('cesta', null); /* vo vlaku mimo svojho lístka cestuje na lístok na čas */
    if (P.zly) return h.volby.ukaz('cesta', { nadpis: 'Tento vlak tam nejde', text: `<b>Teraz:</b> Do stanice ${e(h.meno(P.st))} tento vlak nejde. Vystúp v najbližšej stanici, alebo si kúp nový lístok.`, volby: [{ t: 'Nový lístok', main: 1, f: () => this.zacni() }, { t: 'Len sa veziem', f: () => this.zrus() }] });
    if (P.faza === 'vyber') { if (!P.info) return; const bol = new Set(P.info.bol || []); return h.volby.ukaz('cesta', { nadpis: 'Kam cestuješ?', pod: `pečiatky ${P.info.pec} z ${P.info.vsetkych}`, text: '<b>Teraz:</b> Vyber si stanicu a kúp si lístok.', volby: [...P.Z.map((q, i) => ({ t: `${e(h.meno(q.st))}, ${hm(q.pr)}, ${P.info.ceny[i] + (P.lozko ? P.info.lozko : 0)} €${bol.has(q.st) ? ' ✓' : ''}`, main: !i, f: () => this.kup(i) })), ...(P.info.lozko && (P.jeL ??= miestenka(this.V().voz, this.V().osob, 1, 0, 1) ? 1 : 0) ? [{ t: P.lozko ? 'Radšej sedadlo' : `Chcem lôžko, +${P.info.lozko} €`, f: () => { P.lozko = P.lozko ? 0 : 1; this.t = 1; } }] : []), { t: 'Len sa veziem', f: () => this.zrus() }] }); }
    if (!P.sedel && this.naMieste(s)) { P.sedel = 1; h.toast(P.m.lozko ? 'Toto je tvoje lôžko. Môžeš si ľahnúť a pospať si.' : 'Sedíš na svojom mieste.', 'ok'); } const c = h.ciel(), tu = c && c.st === P.st && c.vStanici; if (c && c.st === P.st) P.pri = 1;
    if (P.pri && c && c.st !== P.st) { const T = h.trat(); return h.volby.ukaz('cesta', { nadpis: 'Prešiel si svoju stanicu', text: `<b>Teraz:</b> Vystúp v najbližšej stanici${c.nazov ? ' ' + e(c.nazov) : ''} alebo si kúp nový lístok.`, volby: [...(T && T.Z.length ? [{ t: 'Nový lístok', main: 1, f: () => this.zacni() }] : []), { t: 'Len sa veziem', f: () => this.zrus() }] }); }
    if (s && s.ws && !tu) return h.volby.ukaz('cesta', null); /* pri sedení je pokyn v paneli miesta */ h.volby.ukaz('cesta', { nadpis: `Lístok: ${e(h.meno(P.st))}`, pod: P.m ? `vozeň ${P.m.car}, ${this.co()} ${P.m.cislo}` : '', text: `<b>Teraz:</b> ${this.teraz()}`, volby: tu || (h.S.cest && c && c.vStanici) ? [{ t: 'Vystúpiť', main: tu, f: () => h.vystup() }] : [] });
  }
}
