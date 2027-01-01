// Vetroň: štartuje aerovlekom z letiska (LetV v src/aerovlek.js), lieta ako krídlo bez motora (krokKridla v src/lietanie.js) s vlastnou polárou,
// má vzdušné brzdy a pristáva na koleso. Stroj dáva hra cez window.MYTN_HRA.stroj() (docs/engine.md), údaje v km/h a m/s.
import { LetV } from './aerovlek.js';
import { ZavesModel } from './zaves-model.js';
import { LetZvuk } from './let-zvuk.js';
import { stroj } from './rogalo-let.js';
import { LietadloLet } from './planes/lietadlo3d.js';

export { stroj };
const BRZDY = ['Brzdy sú zasunuté.', 'Brzdy sú vysunuté napoly, vetroň klesá rýchlejšie.', 'Brzdy sú vysunuté naplno, vetroň klesá strmo. Pred dosadnutím ich nezasúvaj.'];

/** vlastnosti krídla pre krokKridla z údajov hangára; br = vysunutie bŕzd 0 až 1 */
export function kridloVetrona(L, br = 0) {
  const vmin = (L.pad || 65) / 3.6, vt = Math.max(vmin + 3, (L.let || 90) / 3.6), klz = (L.klz || 30) / (1 + 4 * br), kles = Math.max(L.kles || 0.7, vt / klz * 0.98);
  return { vt, vmin, vmax: Math.max(vt + 8, (L.vne || 220) / 3.6 * 0.8), kles, klz, obrat: 0.62 };
}

export class LetVetron extends LetV {
  constructor(l, T) { super(l, T); this.nazov = (this.S && this.S.n) || 'Vetroň'; this.druh = 'vetron'; this.dl = 16; }
  model() { const S = (this.S = stroj('vetron')), L = (this.Lv = (S && S.letove) || {}); this.br = 0; this.kridlo = kridloVetrona(L); this.kol = 1; this.skolske = false; return S && S.model ? S.model(this.h.scene) : new ZavesModel(this.h.scene, 0); }
  /** za vetroňom musí ťahač letieť rýchlejšie ako jeho pádová rýchlosť, vlek ide do 600 m */
  vlek() { const v = (this.Lv.pad || 65) / 3.6; return { lano: 55, v: Math.max(24, v * 1.4), stupa: 3.5, hore: 600, odlep: v * 1.08 }; }
  /** vetrone ťahá Zlín Z-37A Čmelák */
  tahac() { try { return new LietadloLet(this.h.scene, { id: 'z37', lod: 1 }); } catch (e) { return super.tahac(); } }
  zvukZap() { this.Z = new LetZvuk(this.h.snd, { vario: 1 }); }
  /** vzdušné brzdy: zasunuté, napoly, naplno (kláves ako napínanie plachty) */
  vgPrepni() { if (this.caka || this.vlecie) return; this.br = ((this.br || 0) + 0.5) % 1.5; this.kridlo = kridloVetrona(this.Lv, this.br); this.T.br = this.br; this.h.toast(BRZDY[this.br * 2]); this.panel(); }
  vgTlacidlo() { return this.vlecie ? [] : [{ t: ['Vysunúť brzdy', 'Vysunúť brzdy naplno', 'Zasunúť brzdy'][(this.br || 0) * 2] + (this.h.touch ? '' : ` (${this.h.klaves('rev')})`), f: () => this.vgPrepni() }]; }
  /** na kolese vetroň dosadne a dobehne, tvrdé je len prudké klesanie */
  dosadni(f, vz) { const d = Math.max(0, -vz), v = this.T.v; return { druh: d > 5 ? 'pad' : d > 2.6 ? 'tvrde' : 'brucho', preco: d > 2.6 ? 'zvislo' : '', sila: Math.min(1, d / 8), v, vz: -d }; }
  /** po zemi sa bez ťahača len dobieha, brzdí sa klávesom dole */
  rozbeh(dt, f) { this.T.start = null; return Math.min(f, 0); }
  krok(dt, f, r) { this.T.br = this.br || 0; this.T.pod = 1; super.krok(dt, f, r); }
  von() { if (this.caka) return; if (this.let) return this.h.toast('Vystúpiť môžeš, až keď pristaneš.'); if (this.T.v > 0.6) return this.h.toast('Vystúpiť môžeš, až keď vetroň zastane.'); this.spat(this.vzlet ? 'Vetroň odtiahli do hangára a ty si späť na letisku.' : 'Vetroň ostal v hangári.'); }
  get naKolese() { return 'Vetroň dosadol na koleso!'; }
  tlacidla() { return [...(this.vlecie && this.let ? [{ t: 'Odpojiť sa', main: 1, f: () => this.odpoj() }] : []), ...(this.let || this.T.v > 0.6 ? [] : [{ t: 'Vystúpiť', f: () => this.von() }]), ...this.vgTlacidlo(), { t: 'Na letisko', f: () => this.spat('Si späť na letisku.') }, { t: 'Rádio', f: () => this.h.radio() }]; }
  popis() { return [this.nazov, this.let ? '' : this.T.v < 0.6 ? 'Vystúpiť' : '']; }
  teraz() {
    const { touch } = this.h, h = touch ? 'kruh vľavo hore' : 'W', d = touch ? 'kruh dole' : 'S', b = touch ? 'kruhom do strán' : 'A a D', br = touch ? 'tlačidlom Brzdy' : `klávesom ${this.h.klaves('rev')}`, T = this.T; if (this.nac) return 'Pripravuje sa krajina…'; if (this.dom) return 'Ďalej od letiska sa letieť nedá, vetroň sa sám otáča späť.';
    if (this.vlecie) { if (!this.V.faza) return `Lano je zapnuté. Stlač ${h} a vlečné lietadlo sa rozbehne.`; if (!this.let) return `Vetroň sa rozbieha za vlečným lietadlom. Krídla drž vodorovne ${b}.`; return this.ag < 30 ? 'Stúpaš vo vleku.' : `Vlek ťa nesie hore, máš ${Math.round(this.ag)} z ${this.vl.hore} m. Odpojiť sa môžeš tlačidlom hocikedy.`; }
    if (!this.let) return T.v > 0.6 ? `Vetroň dobieha po kolese. ${d[0].toUpperCase() + d.slice(1)} brzdí.` : this.vzlet ? 'Stojíš. Vystúp, vetroň odtiahnu do hangára.' : 'Vystúp a skús to znova.';
    if (T.pad) return `Vetroň prepadol! Pusti ${d} a nechaj ho nabrať rýchlosť.`; if ((T.pt || 0) > 0.4) return `Letíš príliš pomaly, vetroň sa chveje. Pusti ${d}.`;
    if (this.ag < 120 && this.vz < 0) return `Pristávaš. Mier na dráhu, klesanie pridaj brzdami ${br} a tesne nad zemou jemne pritiahni ${d}. Dosadneš na koleso.`;
    if (this.br) return `Brzdy sú vysunuté, klesáš ${Math.abs(this.vz).toFixed(1).replace('.', ',')} m/s. Zasunieš ich ${br}.`;
    if (this.up > 0.9) return `Si v stúpavom prúde. Krúž v ňom ${b} a leť pomalšie (${d}), kým stúpaš.`; if (this.cas - this.tV < 15) return `Letíš sám. ${h} zrýchli, ${d} spomalí, ${b} zatáčaš. Stúpavé prúdy prezradia kopovité oblaky a krúžiace vtáky.`;
    return `Vetroň kĺže, z ${Math.round(this.ag)} m doletíš asi ${String(Math.round(this.ag * this.kridlo.klz / 100) / 10).replace('.', ',')} km. Medzi stúpavými prúdmi leť rýchlejšie (${h}).`;
  }
}
