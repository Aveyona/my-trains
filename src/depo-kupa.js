// Kúpa vozidla v depe: vozidlo príde bránou do haly, blikne svetlami a objaví sa nápis s konfetami.
// Nápis a konfety sú prvky stránky, ktoré hýbe CSS (assets/trains.css, .dp-kupa), do 3D scény sa nič nepridáva. Na mobile, pri nízkej grafike a pri obmedzenom pohybe vozidlo rovno stojí.
const DOJAZD = 3, SPOLU = 6, SPOLU_M = 3.5, METRE = 15, BLIK = [0.1, 0.32, 0.5, 0.72]; // sekundy; odkiaľ vozidlo ide; od príchodu svieti–nesvieti–svieti–nesvieti
const FARBY = ['#ffd27a', '#e5484d', '#3f8efc', '#46b26b', '#fffaf0'];
const pokoj = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

export class Kupa {
  constructor(depo) { this.d = depo; this.t = -1; this.z = 0; }
  get ide() { return this.t >= 0; }
  /** kameru má animácia, nie postava hráča */
  get kamera() { return this.ide && this.dojazd > 0; }
  /** ukáže práve kúpené a už vystavené vozidlo; nazov = názov radu, n = počet kusov */
  spusti(nazov, n = 1) {
    this.stop(); const d = this.d, h = d.h, L = d.L, m = h.model(), malo = h.touch || h.nizka(), P = pokoj(), uzky = L && m.spec.rozchod; /* úzkorozchodné stojí na vlastných položených koľajniciach */
    this.dojazd = malo || P || uzky ? 0 : DOJAZD; this.spolu = this.dojazd ? SPOLU : SPOLU_M; this.t = 0; this.napis = [nazov, n, P ? 0 : malo ? 14 : 44]; this.el = null; this.zvuk = 0;
    this.rad = L ? m.zaklad || m.id : d.vlak.voz[0] ? d.vlak.voz[0].t.m.zaklad || d.vlak.voz[0].t.m.id : '';
    if (this.dojazd) { this.P = { ...d.P }; d.pohlad('sikmo'); this.posun(-METRE); } /* aj pri chôdzi pešo sa pozerá od brány, potom sa pohľad vráti */
    this.klik = () => this.stop(); this.tK = setTimeout(() => { if (this.ide) for (const u of ['pointerdown', 'keydown']) addEventListener(u, this.klik, true); }, 0);
  }
  posun(z) { const d = this.d, o = z - this.z; if (!o) return; this.z = z; d.gL.position.z += o; d.gV.position.z += o; const kol = (B, r) => { for (const k of B.userData.wheels || []) k.rotation.x += o / r; }; if (d.L) for (const B of d.L.bogies) kol(B, d.h.model().spec.wheel || 0.5); for (const w of d.vlak.voz) for (const B of w.B) kol(B, 0.46); }
  svetlo(v) { if (this.d.L) this.d.L.lamps.forEach((l, k) => { l.white.visible = !k && v; }); }
  krok(dt) {
    if (!this.ide) return; const { d, dojazd: D } = this;
    if (!this.zvuk) { this.zvuk = 1; if (d.h.kupa) d.h.kupa({ rad: this.rad, rusen: !!d.L, dojazd: D, spolu: this.spolu }); } else this.t += Math.min(dt, 0.25);
    if (this.t < D) { const k = 1 - this.t / D; return this.posun(-METRE * k * k); }
    this.posun(0); if (!this.el) this.ukaz(); const b = this.t - D; this.svetlo(!(b > BLIK[0] && b < BLIK[1]) && !(b > BLIK[2] && b < BLIK[3])); if (this.t >= this.spolu) this.stop(true);
  }
  ukaz() {
    const [nazov, n, kusov] = this.napis, E = this.el = document.createElement('div'), h = this.d.h, r = (a, b) => (a + Math.random() * (b - a)).toFixed(2); E.className = 'dp-kupa'; E.style.setProperty('--t', this.spolu - this.dojazd + 's');
    E.innerHTML = `<div class="dp-kn1" role="status"><small>${n > 1 ? 'Nové vozidlá v tvojom depe' : 'Nové vozidlo v tvojom depe'}</small><b>${h.esc(nazov)}</b>${n > 1 ? `<span>${n} ks</span>` : ''}</div>${Array.from({ length: kusov }, (_, i) => `<i style="left:${r(2, 98)}%;background:${FARBY[i % FARBY.length]};--x:${r(-60, 60)}px;--o:${r(-900, 900)}deg;animation-delay:${r(0, 0.7)}s;animation-duration:${r(1.6, 2.7)}s"></i>`).join('')}`;
    this.d.el.append(E); this.d.tZm = performance.now();
  }
  /** koniec; hráč ho vyvolá aj ťuknutím alebo klávesom, výberom iného vozidla a zatvorením depa */
  stop(sam) {
    if (!this.ide) return; this.t = -1; clearTimeout(this.tK); for (const u of ['pointerdown', 'keydown']) removeEventListener(u, this.klik, true); this.posun(0); this.svetlo(true); if (this.el) this.el.remove(); this.el = null; if (this.dojazd && this.d.pesi.on) Object.assign(this.d.P, this.P); this.d.tZm = performance.now(); if (!sam && this.zvuk && this.d.h.kupaStop) this.d.h.kupaStop();
  }
}
