// Zvuky, ktoré sa počítajú dlhšie (údery kolies, kvapky, vrava, hala, štrk, hlasy zvierat a ľudí), sa pripravia pri načítaní hry a v menu, aby za jazdy nezastavili obraz.
import { udolie, rozmaz } from './ozvena.js';
import { pistalka, tabula } from './stanica-zvuky.js';
import * as P from './priestor.js';
import { hala, kvapky, vrava } from './ruch.js';
import { oblukB, strkB } from './technika.js';
import { paraVopred } from './para.js';
import { deloVopred } from './delo.js';
import { narazVopred } from './naraz-zvuk.js';
import { VYPNUTE } from './hlasy-zvierat.js';

export class ZvukyVopred {
  /** h = { snd, hlasy (HlasyZvierat) } */
  constructor(h) { this.h = h; }
  /** nový zoznam prác; c stačí vzorkovanie a výroba prázdneho zvuku, zvuk ešte nemusí hrať */
  zoznam(c) { return [P.kolesa, P.membrana, P.sum, P.vlnenie, ...(this.h.snd.usp ? [] : [P.tunel, P.krajina, hala, udolie, rozmaz]), pistalka, tabula, strkB, oblukB, kvapky, ...(VYPNUTE.has('vrava') ? [] : [vrava]), (v) => P.bdelost(v, 0), (v) => P.bdelost(v, 1), ...paraVopred, ...deloVopred, ...narazVopred].map((f) => () => f(c)); }
  /** jedna práca na snímku */
  krok() {
    if (this.hotovo) return; if (!this.L) {
      this.L = []; try { const c = new (window.AudioContext || window.webkitAudioContext)(), sampleRate = c.sampleRate; c.close(); this.v = { sampleRate, createBuffer: (n, length, sr) => new AudioBuffer({ numberOfChannels: n, length, sampleRate: sr }) }; this.v.createBuffer(1, 1, sampleRate); this.L = this.zoznam(this.v); } catch (e) { this.hotovo = 1; } return; // starší prehliadač: zvuky vzniknú až pri prvom použití
    }
    const f = this.L.shift(); if (f) f(); else if (!this.h.hlasy.priprav(this.v)) this.hotovo = 1;
  }
  /** pri odchode sa dokončí, čo ešte chýba; hotové zvuky sa len nájdu */
  dokonci() { const c = this.h.snd.c; if (c) for (const f of this.zoznam(c)) f(); if (this.L) this.L.length = 0; }
}
