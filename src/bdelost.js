// Bdelosť v náročnej misii: keď sa rušňovodič dlho nedotkne ovládania, rozsvieti sa kontrolka, ozve sa tón a nakoniec vlak zabrzdí rýchlobrzdou.
// Kontrolku v kabíne kreslí src/pristroje.js podľa S.bdel (0 nič, 1 svieti, 2 bliká), tón je snd.bdelost.
/** sekundy bez dotyku: rozsvieti sa kontrolka, začne tón, zabrzdí */
export const BDELOST = [30, 33, 37];

export class Bdelost {
  /** h = { app, S, snd, toast, plati() = beží náročná misia, klaves() = názov klávesu, potvrd() } */
  constructor(h) {
    this.h = h; const E = (this.el = document.createElement('button')); E.type = 'button'; E.className = 'mt-bdel'; E.hidden = true;
    E.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); h.potvrd(); }); E.addEventListener('click', (e) => { if (!e.detail) h.potvrd(); }); this.t = 0; this.zasah = 0; this.stupen = 0;
  }
  /** tón sa smie púšťať v každej snímke, po stíšení hry sa tak ozve znova */
  ton(on) { if (!on && !this.zni) return; this.zni = on; if (this.h.snd.bdelost) this.h.snd.bdelost(on); }
  stav(n) {
    if (n === this.stupen) return; this.stupen = n; this.h.S.bdel = n; this.ton(n === 2 ? 1 : 0); this.el.hidden = !n; this.el.dataset.s = n; if (n) { if (!this.el.isConnected) this.h.app.append(this.el); /* hra pri štarte obsah stránky prekresľuje */ const k = this.h.klaves(); this.el.innerHTML = '<b>Potvrď bdelosť</b><span></span>'; this.el.lastChild.textContent = k; this.el.lastChild.hidden = !k; }
  }
  reset() { this.t = 0; this.zasah = 0; this.stav(0); }
  /** stlačené tlačidlo; pri zásahu už nepomôže, vlak musí zastaviť */
  potvrd() { if (this.zasah) return; this.t = 0; this.stav(0); }
  krok(dt) {
    const { S, snd } = this.h, v = Math.abs(S.v); if (!this.h.plati()) { if (this.stupen || this.zasah || this.t) this.reset(); return; }
    if (this.zasah) { if (v > 0.05) { S.emerg = true; S.brake = 10; S.power = 0; } else this.reset(); return; }
    const p = S.power * 100 + S.brake, h = !!snd.h; if (p !== this.p || h || v < 1) { this.p = p; return this.potvrd(); }
    this.t += dt; if (this.t < BDELOST[2]) { this.stav(this.t < BDELOST[0] ? 0 : this.t < BDELOST[1] ? 1 : 2); if (this.stupen === 2) this.ton(1); return; }
    this.stav(0); this.zasah = 1; S.power = 0; S.brake = 10; S.emerg = true; snd.puff(0.4, 2.2); this.h.toast('Bdelosť nebola potvrdená, vlak brzdí rýchlobrzdou. Keď zastaví, odbrzdi a pokračuj.', 'bad');
  }
}
