// Skutočný príbeh misie (data/pribehy.json, kľúč = id misie), dopĺňa krátku históriu z data/historia.json:
// { p: [[kedy alebo o čom, čo sa dialo]] do Vlakového príkazu, m: [[stanica, nadpis, text]] počas jazdy pri mieste, po: text na záverečnú kartu, z: ďalšie zdroje [[názov, https adresa]] }
// Píše sa len to, čo je v zdrojoch. Keď sa zdroje líšia, povie sa to. Mená súkromných osôb sem nepatria. Skúška: node tools/skusky/pribehy-texty.mjs
import DATA from '../data/pribehy.json';

const BLIZKO = 900, UKAZ = 26, MEDZI = 20; // m od stanice, sekúnd na obrazovke, najmenej sekúnd medzi dvoma
export const pribeh = (id) => DATA[id] || null;
/** časová os do Vlakového príkazu, '' = misia ju nemá */
export const pribehOs = (id, e) => { const q = DATA[id]; return q ? `<h4>Čo sa vtedy dialo</h4><dl class="prib-os">${q.p.map(([k, t]) => `<dt>${e(k)}</dt><dd>${e(t)}</dd>`).join('')}</dl>` : ''; };
/** ďalšie zdroje k príbehu */
export const pribehZdroje = (id) => (DATA[id] && DATA[id].z) || [];
/** na záverečnú kartu: ako to dopadlo a miesta z trate na dočítanie */
export const pribehKoniec = (id, e) => { const q = DATA[id]; return q ? `<div class="prib-k"><h3>Ako to bolo naozaj</h3><p>${e(q.po)}</p><details><summary>Miesta, ktorými si išiel</summary>${q.m.map(([s, n, t]) => `<p><b>${e(s)}: ${e(n)}</b><br>${e(t)}</p>`).join('')}</details></div>` : ''; };

/** malý panel pri mieste, kde sa to stalo. Neukáže sa, kým hráč do stanice brzdí ani keď je na obrazovke iná udalosť; zmizne sám. */
export class PribehMiesta {
  /** h = { app, S, center, esc, cp() → jazda online, st() → stanice } */
  constructor(h) {
    this.h = h; this.T = 0; this.t = 0; this.ticho = 0; this.c = null; this.bolo = new Set(); const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-prib'; E.hidden = true; E.setAttribute('role', 'status'); h.app.append(E);
    E.onclick = (ev) => { if (ev.target.closest('button')) { ev.target.blur(); this.zavri(); } };
  }
  zavri() { this.el.hidden = true; this.t = 0; this.ticho = MEDZI; }
  /** iný panel udalosti je na obrazovke */
  ine() { return [...this.h.app.querySelectorAll('.mt-ud')].some((x) => x !== this.el && !x.hidden && x.offsetHeight && !x.matches('.mt-spol')); }
  step(dt) {
    this.T += dt; if (this.T < 0.5) return; const d = this.T; this.T = 0; const { S, center } = this.h, c = this.h.cp(), q = c && c.misia && !c.misia.koniec && DATA[c.misia.vl];
    if (!q || !S.run || S.havaria) { if (!this.el.hidden) this.zavri(); if (!c) { this.c = null; this.bolo.clear(); } return; }
    if (this.c !== c) { this.c = c; this.bolo.clear(); this.ticho = 8; if (!this.el.hidden) this.zavri(); }
    if (!this.el.hidden) { this.t -= d; if (this.t <= 0 || this.ine() || S.emerg) this.zavri(); return; }
    if ((this.ticho -= d) > 0 || S.emerg || S.start || this.ine()) return;
    const L = this.h.st(), i = q.m.findIndex(([s], j) => !this.bolo.has(j) && L.some((x) => x.name === s && Math.hypot(x.x - center.x, x.z - center.z) < BLIZKO)); if (i < 0) return;
    const b = c.body.slice(c.i).find((x) => x.zast !== false), z = b && L[b.st]; // najbližšie zastavenie; môže to byť aj koľaj areálu vedľa stanice
    if (z && Math.abs(S.v) > 0.3 && L.some((x) => x.name === q.m[i][0] && Math.hypot(x.x - z.x, x.z - z.z) < BLIZKO)) return; // tu práve brzdí
    this.bolo.add(i); const e = this.h.esc, [s, n, t] = q.m[i]; this.el.innerHTML = `<div class="hl"><b>${e(n)}</b><span>${e(s)}</span></div><p>${e(t)}</p><button type="button">Zavrieť</button>`; this.el.hidden = false; this.t = UKAZ;
  }
}
