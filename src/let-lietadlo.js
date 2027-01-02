// Malé lietadlo a vrtuľník z hangára (window.MYTN_HRA.stroj(), docs/engine.md). Ovládanie je rovnaké ako pri motorovom rogale (Let v src/rogalo-let.js):
// hore plyn a stúpanie, dole klesanie a brzda, do strán zatáčanie. Kláves „smer“ (R) vysúva klapky lietadla a prepína vrtuľník medzi visením a letom vpred.
import { tvrde } from './let-havaria.js';
import { Let, stroj, stred, uhol, km } from './rogalo-let.js';
import { RogaloModel } from './rogalo-model.js';

const kmh = (v) => Math.round(v * 3.6 / 5) * 5;

/** vlastnosti letu lietadla z údajov hangára (pad, let, vne km/h, sto m/s, mtow kg, hp); kl = klapky 0 až 1 */
export function letoveLietadla(L, kl = 0) {
  const vs = (L.pad || 85) / 3.6 * (1 - 0.13 * kl), vl = (L.let || 180) / 3.6;
  return { vz: vs * 1.15, vl: kl ? Math.min(vl, vs * 1.9) : vl, sto: (L.sto || 3.5) * (1 - 0.25 * kl), akc: stred(1.8 + 14 * (L.hp || 100) / (L.mtow || 750), 2.2, 7), dolet: 60000, strop: 3000, hpri: 160, odp: 0.012, kv: 1.7, dole: 5 + 2 * kl, akro: kl || (L.mtow || 750) > 2500 ? 0 : L.akro || 4.4 /* najväčšie preťaženie pri loopingu; s klapkami a ťažkým strojom sa nerobí */ };
}

export class LetLietadlo extends Let {
  constructor(l, T, m = null) { super(l, T, m); this.druh = 'lietadlo'; this.meno = (this.S && this.S.n) || 'Lietadlo'; this.dl = 18; this.kl = 0; this.pod = 1; this.L = letoveLietadla(this.Lh); }
  model() { const S = (this.S = stroj('lietadlo')); this.Lh = (S && S.letove) || {}; return S && S.model ? S.model(this.h.scene) : new RogaloModel(this.h.scene); }
  /** klapky: zasunuté, na vzlet, na pristátie. Vysunuté znižujú pádovú rýchlosť, lietadlo s nimi letí pomalšie a klesá strmšie. */
  vgPrepni() { if (this.caka || !this.Lh.klapky) return; this.kl = ((this.kl || 0) + 0.5) % 1.5; this.L = letoveLietadla(this.Lh, this.kl); this.h.toast(['Klapky sú zasunuté.', 'Klapky sú vysunuté na vzlet.', 'Klapky sú vysunuté naplno, na pristátie.'][this.kl * 2]); this.panel(); }
  vgTlacidlo() { return this.Lh.klapky ? [{ t: ['Vysunúť klapky', 'Klapky naplno', 'Zasunúť klapky'][(this.kl || 0) * 2] + (this.h.touch ? '' : ` (${this.h.klaves('rev')})`), f: () => this.vgPrepni() }] : []; }
  krok(dt, f, r) { const T = this.T, hore = this.Lh.podvozok === 'zatahovaci' && this.let && this.ag > 25 && !(f < -0.2 && this.ag < 250); this.pod += ((hore ? 0 : 1) - this.pod) * Math.min(1, dt * 0.7); T.pod = this.pod; T.kl = this.kl || 0; T.br = 0; { const M = this.mo.L; if (this.Lh.ostroha && M && M.postoj) M.postoj(!this.let && T.v < this.L.vz * 0.45 ? 1 : 0); } /* lietadlo s ostrohou stojí na chvoste, pri rozbehu ho zdvihne */ super.krok(dt, f, r); }
  von() { if (this.let || this.T.v > 0.6 || this.caka) return super.von(); this.spat('Vystúpil si, lietadlo odtiahli na stojisko.'); }
  popis() { return [this.meno, this.let ? '' : this.T.v < 0.6 ? 'Vystúpiť' : '']; }
  teraz() {
    const { touch } = this.h, T = this.T, L = this.L, h = touch ? 'kruh vľavo hore' : 'W', d = touch ? 'kruh dole' : 'S', b = touch ? 'kruhom do strán' : 'A a D', kl = this.Lh.klapky ? (touch ? 'tlačidlom Klapky' : `klávesom ${this.h.klaves('rev')}`) : ''; if (this.nac) return 'Pripravuje sa krajina…'; if (this.dom) return 'Ďalej palivo nestačí, lietadlo sa samo otáča k letisku.'; if (this.let && this.odLetiska() > L.dolet - 4000) return `Palivo sa míňa, otoč sa späť k letisku. Zatáčaš ${b}.`; if (this.let && this.pri) return `Pozor, ${km(this.pri)} od teba letí iný stroj. Vyhni sa mu ${b}.`;
    if (!this.let) return T.v > 2 ? (this.pristal && T.v < L.vz ? `Brzdi: drž ${d}. Ak chceš letieť ďalej, drž ${h}.` : `Drž ${h} a smer ${b}. Pri ${kmh(L.vz)} km/h sa lietadlo samo odlepí.`) : `Zaroluj na dráhu (${h} pridáva plyn, ${b} zatáča)${kl && !this.kl ? `, vysuň klapky ${kl}` : ''} a drž ${h}. Odlepí sa pri ${kmh(L.vz)} km/h.`;
    if (this.ag < 160 && this.vz < 0) return `Pristávaš. Mier na dráhu a drž ${d}, tesne nad zemou lietadlo samo podrovná.${kl && this.kl < 1 ? ` Klapky vysuň ${kl}.` : ''}`; if (this.cas - (this.tV || 0) < 14) return `Letíš! Drž ${h} a stúpaj, zatáčaš ${b}.${this.kl ? ` Klapky zasuň ${kl}.` : ''}`;
    if (this.kl) return `Klapky sú vysunuté, lietadlo letí pomaly. Zasunieš ich ${kl}.`; return `Lietadlo drží výšku a ${kmh(L.vl)} km/h. ${h} stúpa, ${d} klesá a pristane, ${b} zatáčaš.`;
  }
}

/** vlastnosti vrtuľníka: vl cestovná m/s, sto stúpanie m/s */
const letoveVrtulnika = (L) => ({ vz: 0, vl: (L.let || 170) / 3.6, sto: L.sto || 5, dolet: 40000, strop: 2000 });

export class LetVrtulnik extends Let {
  constructor(l, T, m = null) { super(l, T, m); this.druh = 'vrtulnik'; this.meno = (this.S && this.S.n) || 'Vrtuľník'; this.dl = 16; this.vp = 0; this.rot = 0; this.L = letoveVrtulnika(this.Lh); }
  model() { const S = (this.S = stroj('vrtulnik')); this.Lh = (S && S.letove) || {}; return S && S.model ? S.model(this.h.scene) : new RogaloModel(this.h.scene); }
  /** visenie alebo let vpred */
  vgPrepni() { if (this.caka) return; this.vp = this.vp ? 0 : 1; this.h.toast(this.vp ? `Let vpred: vrtuľník sa rozbehne na ${kmh(this.L.vl)} km/h.` : 'Visenie: vrtuľník spomalí a zastane vo vzduchu.'); this.panel(); }
  vgTlacidlo() { return [{ t: (this.vp ? 'Zavisnúť' : 'Letieť vpred') + (this.h.touch ? '' : ` (${this.h.klaves('rev')})`), main: this.let && !this.vp ? 1 : 0, f: () => this.vgPrepni() }]; }
  krok(dt, f, r) { super.krok(dt, f, r); this.T.ot = 0.1 + this.rot * 1.1; this.T.pod = 1; }
  /** na zemi sa roztočí rotor, potom vrtuľník zvislo vzlietne; po zemi nejazdí */
  poZemi(dt, f, r, g) {
    const T = this.T; T.v = Math.max(0, T.v - 6 * dt); T.y = g; T.p *= 1 - Math.min(1, dt * 4); T.r *= 1 - Math.min(1, dt * 4); this.vz = 0; this.rot = stred(this.rot + (f > 0 ? dt / 4 : -dt / 8), 0, 1); if (this.rot > 0.3) T.a -= r * dt * 0.5 * this.rot;
    if (this.rot >= 1 && f > 0) { this.let = 1; this.vz = 1; this.vp = 0; this.tV = this.cas; this.vzlet = (this.vzlet || 0) + 1; }
  }
  vzduch(dt, f, r, g) {
    const T = this.T, { land } = this.h, L = this.L, D = this.odLetiska(), H = T.y - g, dolu = f < -0.2; this.rot = 1; if (D > L.dolet) this.dom = 1; else if (D < L.dolet - 900) this.dom = 0; if (this.dom) { this.vp = 1; const u = uhol(this.kLetisku() - T.a); if (Math.abs(u) > 0.15) r = u > 0 ? -1 : 1; }
    T.kri = r; T.vys = f; const v0 = T.v; T.v += stred((this.vp ? L.vl : 0) - T.v, -4 * dt, 3.2 * dt); const k = stred(T.v / 12, 0, 1); /* vo visení sa otáča na mieste, v lete vpred náklonom */ T.r += (r * 0.45 * k - T.r) * Math.min(1, dt * 3.2); T.a -= (9.81 * Math.tan(T.r) / Math.max(12, T.v) * 1.1 * k + r * 0.8 * (1 - k)) * dt; T.p += (stred(-(T.v - v0) / Math.max(dt, 1e-3) * 0.05 - T.v / L.vl * 0.07, -0.25, 0.2) - T.p) * Math.min(1, dt * 2.5);
    let vc = f > 0.2 ? L.sto * f : dolu ? -Math.min(5, Math.max(0.8, H * 0.35)) : 0; const sx = -Math.sin(T.a), sz = -Math.cos(T.a), g1 = T.v > 3 ? this.zem(T.x + sx * T.v * 3, T.z + sz * T.v * 3) ?? g : g, H1 = T.y - Math.max(g, g1), min = T.v > 6 ? 18 : 2.5; if (!dolu && H1 < min) vc = Math.max(vc, Math.min(8, 1 + (min - H1) * 0.6)); /* pred svahom a nad zemou si výšku drží sám */
    const vt = this.vetry(H, g), vk = stred((H - 8) / 30, 0, 1); this.vt = vt && vt.w; this.up = 0; if (vt) { T.x += vt.w[0] * vk * dt; T.z += vt.w[1] * vk * dt; } if (H > L.strop && vc > 0) vc = 0; this.vz += stred(vc - this.vz, -7 * dt, 7 * dt); const d = T.v * dt; T.x += sx * d; T.z += sz * d; T.y += this.vz * dt; this.km += d; const z = this.zem(T.x, T.z) ?? g;
    if (this.zrazka(this.cas - this.tV)) return; const w = T.y - z < 9 && (T.y - z < 0.4 || land.vDome(T.x, T.z, 1)) ? this.zle(T.x, T.z) : ''; if (w && w !== 'svah') return void this.nudzove(w); if (T.y <= z + 0.05 && this.vz <= 0 && this.cas - this.tV > 1) { const tvrdo = T.v > 5 || this.vz < -3; T.y = z; if (tvrdo && tvrde(this, -1, 'na letisko')) { this.vz = 0; this.vp = 0; return; } this.let = 0; this.vz = 0; T.v = 0; this.vp = 0; this.pristal = 1; this.h.snd.hit(tvrdo ? 0.6 : 0.25, 70); if (tvrdo) this.h.toast('Tvrdé pristátie! Vrtuľník má dosadať zvislo a pomaly, najprv zavisni.', 'bad'); }
  }
  von() { if (this.let || this.caka) return super.von(); if (this.rot > 0.05) return this.h.toast('Počkaj, kým sa rotor zastaví.'); return super.von(); }
  popis() { return [this.meno, this.let ? '' : this.rot < 0.05 ? 'Vystúpiť' : '']; }
  teraz() {
    const { touch } = this.h, h = touch ? 'kruh vľavo hore' : 'W', d = touch ? 'kruh dole' : 'S', b = touch ? 'kruhom do strán' : 'A a D', p = touch ? 'tlačidlom' : `klávesom ${this.h.klaves('rev')}`; if (this.nac) return 'Pripravuje sa krajina…'; if (this.dom) return 'Ďalej palivo nestačí, vrtuľník sa sám otáča k letisku.';
    if (!this.let) return this.rot < 1 ? (this.rot > 0 ? `Rotor sa roztáča, ${Math.round(this.rot * 100)} %. Drž ${h}.` : `Drž ${h}: roztočí sa rotor a vrtuľník zvislo vzlietne.`) : `Rotor beží. Drž ${h} a vzlietneš.`;
    if (this.ag < 12 && this.vz < 0) return this.T.v > 4 ? `Letíš vpred príliš rýchlo na pristátie. Zavisni ${p}.` : `Pristávaš. Drž ${d}, vrtuľník zvislo dosadne.`; if (!this.vp) return `Visíš vo vzduchu. ${h} stúpa, ${d} klesá, ${b} sa otáčaš. Let vpred zapneš ${p}.`;
    return `Letíš vpred ${kmh(this.T.v)} km/h. ${h} stúpa, ${d} klesá, ${b} zatáčaš. Pred pristátím zavisni ${p}.`;
  }
}
