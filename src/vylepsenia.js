// Vylepšenia vlastných vozidiel: názvy, popisy a tempomat. Kódy, ceny a kam patria sú v includes/garaz.php (MYTN_VYLEPSENIA), platí sa len hernými eurami.
// Účinky: svetlá svetla-typy.js, šmyk a teplo v kabíne pristroje.js, opotrebenie a poškodenie includes/opotrebenie.php, odmena includes/garaz.php (mytn_nosnost).
import { druhSvetiel } from './svetla-typy.js';
import { typ, maVyl } from './moje.js';
/** kód → [názov, čo to v hre urobí] */
export const VYLEPSENIA = {
  led: ['LED reflektory', 'V noci svietia bielo, silnejšie a ďalej.'],
  sklz: ['Protisklz a lepšie pieskovanie', 'V daždi a snehu sa kolesá šmýkajú menej, vlak lepšie ťahá aj brzdí a piesok vydrží dlhšie.'],
  temp: ['Tempomat', 'Sám drží nastavenú rýchlosť, aj z kopca. Vypne sa, len čo pohneš ťahom alebo brzdou.'],
  podv: ['Odolnejší podvozok a motor', 'Opotrebujú sa o tretinu pomalšie.'],
  nat: ['Ochranný náter', 'Špina a hrdza pribúdajú o polovicu pomalšie.'],
  celo: ['Zosilnené čelo', 'Po zrážke je poškodenie o 40 % menšie a oprava lacnejšia.'],
  huk: ['Silnejšia húkačka', 'Počuť ju ďalej, zvieratá utečú z trate skôr.'],
  kab: ['Tichá kabína s klimatizáciou', 'V kabíne je menej hluku a stále príjemných 21 °C.'],
  sir: ['Prestavba na bežné koľaje', 'Širší podvozok 1 435 mm: elektráreň smie jazdiť po celom Slovensku a v zákrutách sa už nevykoľají. Rozchod potom prepínaš zadarmo.'],
  poh: ['Klimatizácia, nové sedadlá a wifi', 'Cestujúci sú spokojnejší a nastúpi ich viac, preto je vyššia aj odmena.'],
  nos: ['Zosilnený vozeň', 'Odvezie o desatinu viac nákladu. Vlak je ťažší, odmena za nákladnú misiu až o desatinu vyššia.'],
};
/** čo sa dá dať na toto vozidlo; C = cenník úprav zo servera, m = model */
export const ponukaVyl = (C, m, rusen) => Object.entries(C.vyl || {}).filter(([k, q]) => VYLEPSENIA[k] && q[2] === (rusen ? 'r' : m.nakl ? 'n' : 'o')
  && !(k === 'sir' && typ(m.id) !== 'elektraren') && !(k === 'led' && druhSvetiel(typ(m.id)) === 'led') && !(k === 'nos' && !m.tara) && !(m.spec && m.spec.rucna && k !== 'nat')).map(([k]) => k);

/** Tempomat: drží rýchlosť ťahom aj miernym brzdením. Úkon vodiča (ťah, brzda, rýchlobrzda) ho vypne. Bdelosť nepotvrdzuje. */
export class Tempomat {
  /** h = { app, S, snd, toast, kod() = rušeň hráča, spec(), smie() = vodič je na stanovišti a nič iné vlak nevedie } */
  constructor(h) {
    this.h = h; this.v = 0; this.brz = 0; this.i = 0; const E = (this.el = document.createElement('div')); E.className = 'mt-temp'; E.hidden = true;
    E.innerHTML = '<button type="button" data-t="-5" aria-label="Pomalšie">−</button><button type="button" data-t="0"></button><button type="button" data-t="5" aria-label="Rýchlejšie">+</button>';
    E.addEventListener('pointerdown', (e) => e.stopPropagation()); E.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; b.blur(); const n = +b.dataset.t; if (n) this.zmen(n); else this.prepni(); });
  }
  get on() { return this.v > 0; }
  prepni() {
    if (this.on) return this.vypni(); const { S, snd } = this.h, k = Math.abs(S.v) * 3.6; if (k < 15) return this.h.toast('Tempomat sa dá zapnúť od 15 km/h.'); if (S.brake > 0 || S.emerg) return this.h.toast('Najprv uvoľni brzdu, potom zapni tempomat.');
    this.v = Math.min(this.h.spec().vmax, Math.round(k / 5) * 5); this.i = S.tract; this.p = S.power; this.brz = 0; snd.click(0.3, 'prep'); this.kresli();
  }
  zmen(n) { if (!this.on) return; this.v = Math.max(15, Math.min(this.h.spec().vmax, this.v + n)); this.h.snd.click(0.25, 'prep'); this.kresli(); }
  /** páka ťahu ostane tam, kde tempomat práve ťahal, aby vlak neskočil */
  vypni(t) { if (!this.on) return; const { S } = this.h; S.power = S.brake > 0 || S.emerg ? 0 : Math.round(S.tract * 10); this.v = 0; this.brz = 0; this.h.snd.click(0.25, 'prep'); if (t) this.h.toast(t); this.kresli(); }
  /** ťah 0 až 1, ktorý má rušeň dať; volá sa v každom kroku fyziky */
  tah(dt) {
    const { S } = this.h, e = this.v / 3.6 - Math.abs(S.v); if (S.brake > 0 || S.emerg || !S.rev || !this.h.smie() || S.hv === false) { this.vypni('Tempomat je vypnutý.'); return 0; }
    if (S.power !== this.p) { const n = S.power > this.p ? 1 : -1; this.vypni('Tempomat je vypnutý.'); S.power = Math.max(0, Math.min(10, S.power + n)); return S.power / 10; }
    const u = e * 0.55 + this.i; if (!(u > 1 && e > 0) && !(u < 0 && e < 0)) this.i = Math.max(0, Math.min(1, this.i + e * 0.06 * dt)); this.brz = e < -0.7 ? Math.min(1.8, (-e - 0.7) * 0.9) : 0; return this.brz ? 0 : Math.max(0, Math.min(1, u));
  }
  kresli() { const b = this.el.children[1], on = this.on; b.textContent = on ? 'Tempomat ' + this.v + ' km/h' : 'Zapnúť tempomat'; b.setAttribute('aria-pressed', on); this.el.children[0].hidden = this.el.children[2].hidden = !on; }
  krok() {
    const ma = this.h.smie() && maVyl(this.h.kod(), 'temp'); if (this.on && !ma) this.vypni(); if (ma === this.vid && this.el.isConnected) return; this.vid = ma; this.el.hidden = !ma; if (!this.el.isConnected) this.h.app.append(this.el); this.kresli();
  }
}
