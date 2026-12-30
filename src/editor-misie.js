// Map editor: vrstva staníc s misiami. Značky nad mapou, odznak v zozname staníc a zoznam misií stanice. Údaje sú zo spoločného zoznamu (misie-stanic.js), upravujú sa v administrácii.
import * as THREE from 'three';
import { misieStanic, jeSpecialna, jeMiesto } from './misie-stanic.js';

const DOSAH = 40000, MAX_POPISOV = 3000, eur = (v) => v.toLocaleString('sk-SK') + ' €', slovo = (n) => n + ' ' + (n === 1 ? 'misia' : n > 1 && n < 5 ? 'misie' : 'misií');
/** názov stanice → jej misie */
const S = new Map(); for (const m of misieStanic()) if (!jeMiesto(m)) (S.get(m.st) || S.set(m.st, []).get(m.st)).push(m);
export const misieSt = (st) => S.get(st) || [], stanicSMisiami = S.size;
export const odmena = (e) => !e ? 'podľa výkonu' : e[0] === e[1] ? eur(e[0]) : eur(e[0]) + ' až ' + eur(e[1]);
/** hviezda ako na mape hráčov: základná samotná, špeciálna v tmavom kruhu */
const hviezda = (sp) => `<i class="e-hv${sp ? ' sp' : ''}" aria-hidden="true">★</i>`, spec = (st) => misieSt(st).some(jeSpecialna);
/** riadok v zozname staníc */
export const misieOdznak = (st) => S.has(st) ? `<small class="mi">${slovo(misieSt(st).length)}</small>` : '';
/** misie, ktorých priebeh si správca môže pozrieť (src/priebeh.js); zoznam údajov aj tak stráži server */
const maPriebeh = (m) => jeSpecialna(m) || /^(drezina|hdrez\d+)$/.test(m.id);
/** misie jednej stanice do panela; priebeh = ukázať aj tlačidlo na priebeh a simuláciu */
export const misieHtml = (st, esc, priebeh) => !S.has(st) ? '' : `<h3>Misie v tejto stanici</h3><ul class="e-mi">${misieSt(st).map((m) => `<li><b>${hviezda(jeSpecialna(m))} ${esc(m.n)}</b><small>${jeSpecialna(m) ? 'Špeciálna misia' : 'Základná misia'}</small>${m.t ? `<p>${esc(m.t)}</p>` : ''}<dl><div><dt>Odmena</dt><dd>${esc(odmena(m.eur))}</dd></div><div><dt>Odomknutie</dt><dd>${esc(m.pod || 'bez podmienky')}</dd></div>${m.hraci > 1 ? '<div><dt>Hráči</dt><dd>dvaja</dd></div>' : ''}${m.kde ? `<div><dt>Kde sa spustí</dt><dd>${esc(m.kde)}</dd></div>` : ''}</dl>${priebeh && maPriebeh(m) ? `<button class="pb" data-pb="${esc(m.id)}">Priebeh a simulácia</button>` : ''}</li>`).join('')}</ul>`;

/** značky nad stanicami; klik(i) = poradie stanice */
export class ZnackyMisii {
  constructor(app, net, esc, klik) {
    this.v = new THREE.Vector3(); const U = document.createElement('div'); U.className = 'e-mz'; U.hidden = true; app.querySelector('.e-cv').after(U); this.U = U; const bolo = new Set();
    this.L = net.stations.map((s, i) => ({ s, i })).filter(({ s }) => S.has(s.name) && !bolo.has(s.name) && bolo.add(s.name)).map((q) => { const b = document.createElement('button'); b.innerHTML = `<b>${hviezda(spec(q.s.name))} ${esc(q.s.name)}</b><span>${slovo(misieSt(q.s.name).length)}</span>`; b.hidden = true; b.addEventListener('click', () => { klik(q.i); b.blur(); }); U.append(b); return { ...q, b }; });
  }
  /** vyska(x, z) = zem v metroch */
  kresli(on, cam, T, w, h, vyska) {
    this.U.hidden = !on; if (!on) return; for (const q of this.L) {
      const { s, b, v = this.v } = q, D = Math.hypot(s.x - cam.position.x, s.z - cam.position.z); let je = D < DOSAH; if (je) { this.v.set(s.x, (D < 6000 ? vyska(s.x, s.z) : T.y) + 14, s.z).project(cam); je = v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 0.98; }
      if (b.hidden === je) b.hidden = !je; if (!je) continue; const mala = D > MAX_POPISOV * 4; if (q.mala !== mala) { q.mala = mala; b.classList.toggle('m', mala); } b.style.transform = `translate(${((v.x + 1) / 2 * w).toFixed(1)}px,${((1 - v.y) / 2 * h).toFixed(1)}px) translate(-50%,-100%)`; b.style.zIndex = String(Math.max(0, 40000 - Math.round(D)));
    }
  }
}
