// Plnenie vozňov pod hubicou vápenky Varín (misia Dvaja pod hubicou): vodič posúva vlak po jednom vozni presne pod hubicu, druhý hráč otvorí strechu, pustí vápno a zatvorí ju. Až potom je na rade ďalší vozeň.
// Hubica visí pod plniacou vežou nad koľajou č. 6, tak je to aj v skutočnosti (enviroportal.sk, kontrola 32312).
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { Nasypka } from './nasypka.js';
import { Vlak } from './vlak.js';
import { efekty } from './efekty.js';
import { navod } from './navod-nakladky.js';
import { dotyk } from './telefon.js';

/** koľaj, meter na nej a smer vlaku */
export const HUBICA = { e: 11740, s: 226, d: 1 };
const TOL = 2.5, SYPE = 9, CAKA = 150, HORE = 5.4, DOLE = 4.15; // m, o ktoré smie stred vozňa minúť hubicu; s na jeden vozeň; s, po ktorých prácu dokončí obsluha
/** rozpis misie: vlak sa plní po vozňoch, treba na to viac času */
export function podHubicu(cp) { const p = cp.prace.find((q) => q.typ === 'nakladka'); if (!p) return; p.hub = { i: 0, f: 'posun', t: 0 }; const ms = 420000 - (p.nav || 0); p.nav = 0; cp.body.forEach((b, i) => { if (i) b.pr += ms; b.od += ms; }); }
const med = (a, b, c) => Math.max(b, Math.min(c, a));

export class Hubica {
  /** o = Online, pr = Praca */
  constructor(o, pr) { this.o = o; this.pr = pr; this.h = o.h; this.G = null; this.A = null; this.t = 0; }
  get p() { const c = this.o.cp; return c && (c.prace || []).find((q) => q.hub) || null; }
  /** poradie vozňa, na ktorý čaká druhý hráč, alebo -1 */
  teraz() { const p = this.p; return p && !p.stav && p.hub.f === 'praca' ? p.hub.i : -1; }
  zrus() { if (!this.G) return; this.h.scene.remove(this.G); this.G.traverse((x) => { if (x.geometry) x.geometry.dispose(); }); this.G = null; this.A = null; }
  postav() {
    const { net, scene } = this.h, a = net.at(HUBICA.e, HUBICA.s), y = net.y(HUBICA.e, HUBICA.s), b = new Builder(), G = (this.G = new THREE.Group()); this.gen = net.gen; this.a = { x: a.x, z: a.z, y, tx: a.tx * HUBICA.d, tz: a.tz * HUBICA.d }; G.position.set(a.x, y, a.z); G.rotation.y = Math.atan2(-this.a.tx, -this.a.tz);
    b.rod([0, 0, 0], [0, 2.6, 0], 0.27, 0xb8c0be, 18).rod([0, 0, 0], [0, 0.55, 0], 0.36, 0x2b3033, 18); for (let i = 0; i < 6; i++) b.rod([0, 0.7 + i * 0.28, 0], [0, 0.78 + i * 0.28, 0], 0.31, 0x8a9290, 18); // teleskopická hubica s krúžkami
    this.R = new THREE.Mesh(b.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, metalness: 0.15 })); this.R.castShadow = true; this.R.position.y = HORE; G.add(this.R);
    this.pru = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 1, 12).translate(0, -0.5, 0), new THREE.MeshLambertMaterial({ color: 0xf1efe8 })); this.pru.visible = false; G.add(this.pru); scene.add(G);
  }
  /** koľko metrov má vlak ešte popôjsť, aby bol stred vozňa w pod hubicou; záporné = prešiel */
  kolko(w) { this.A = Nasypka.prototype.kde.call({ h: this.h, p: { m: HUBICA }, a: this.a, A: this.A }); return this.h.vlak.loko.bogie + w.D - this.A; }
  /** plné sú skôr, než rátal rozpis: vlak nečaká a celá cesta sa posunie dopredu */
  skor(c) { const ms = c.body[0].od - Date.now() - 20000; if (ms > 0) c.body.forEach((b, i) => { if (i) b.pr -= ms; b.od -= ms; }); }
  krok(dt) {
    const p = this.p, c = this.o.cp, { S, vlak, net, snd } = this.h; if (!p || !S.run || !net.edges[HUBICA.e]) return this.zrus(); if (this.G && this.gen !== net.gen) this.zrus(); if (!this.G) this.postav(); this.t += dt; const h = p.hub, N = vlak.nakladne, cam = this.h.ai.h.cam.position, dc = Math.hypot(this.a.x - cam.x, this.a.z - cam.z);
    if (p.stav) { this.R.position.y += med(HORE - this.R.position.y, -dt, dt); this.pru.visible = false; for (const w of N) Vlak.kryt(w, null, dt); if (dc > 900) this.zrus(); return; }
    if (!h.zac) { h.zac = 1; vlak.naloz(0, 0); this.o.radio('Obsluha hubice', `Vlak ${c.cislo}, plníme ${N.length} vozňov po jednom. Popotiahni, kým nebude prvý vozeň presne pod hubicou.`); this.o.cpPanel(); }
    const w = N[h.i]; if (!w) return this.pr.hotova(c, p); const d = (this.d = this.kolko(w)), tu = d > -TOL && d < TOL, stoji = Math.abs(S.v) < 0.05, K = this.h.karci && this.h.karci(), sp = K && K.d, spolu = !!(sp && sp.vediem && sp.rola === 'vapenkar'); h.t += dt;
    if (h.f === 'posun') { if (tu && stoji) { if (h.t > 1) { h.f = 'praca'; h.t = 0; S.power = 0; S.brake = Math.max(4, S.brake); this.o.radio('Obsluha hubice', `Dobre, stoj. ${h.i + 1}. vozeň je pod hubicou.`); snd.beep(880, 0.15); this.o.cpPanel(); } } else h.t = 0; }
    else if (h.f === 'praca') { if (!stoji && !tu) { h.f = 'posun'; h.t = 0; } else if (spolu && sp.kar >> h.i & 1) { h.f = 'sype'; h.t = 0; } else if (h.t > (spolu ? CAKA : 20)) { h.f = 'sype'; h.t = 0; this.o.radio('Obsluha hubice', 'Dokončím to za vás, nech vlak nemešká.'); } }
    else if (h.f === 'sype') { if (!stoji) { if (h.t % 6 < dt) this.h.toast('Vápno sa ešte sype, <b>zastav</b>.', 'bad'); h.t = Math.max(0, h.t - dt); } const k = med((h.t - 1.5) / (SYPE - 3), 0, 1); if (k > w.nal) { Vlak.nalozVoz(w, k, 0); if ((this.tV = (this.tV || 0) - dt) <= 0) { this.tV = 0.4; vlak.odvaz(); } } if (h.t >= SYPE) { Vlak.nalozVoz(w, 1, 0); vlak.odvaz(); h.i++; h.f = 'posun'; h.t = 0; snd.beep(990, 0.2); if (h.i >= N.length) { this.skor(c); return this.pr.hotova(c, p); } this.o.radio('Obsluha hubice', `${h.i}. vozeň je plný. Popotiahni na ďalší.`); this.o.cpPanel(); } }
    const dole = h.f !== 'posun', sype = h.f === 'sype' && h.t > 1 && h.t < SYPE - 1; N.forEach((q, i) => Vlak.kryt(q, dole && i === h.i ? { s: 1, z: 0 } : null, dt)); const y = this.R.position.y + med((dole ? DOLE : HORE) - this.R.position.y, -1.2 * dt, 1.2 * dt); this.R.position.y = y;
    this.pru.visible = sype; if (sype) { this.pru.position.y = y; this.pru.scale.set(1 + Math.sin(this.t * 31) * 0.06, y - 2.2, 1 + Math.cos(this.t * 27) * 0.06); if (dc < 260) efekty(this.h.scene).daj('biely', [this.a.x, this.a.y + y - 0.3, this.a.z], [0, 0.5, 0], 9 * dt, 0.7, 0.4); }
    this.pr.nk.zat = sype ? 0.8 : 0.2; if (dc < 220) this.pr.nk.motor((1 - dc / 220) ** 2 * (S.view === 0 ? 0.3 : 0.8) * (sype ? 1 : 0.3)); else this.pr.nk.motor(0);
  }
  /** riadky do panela */
  html() {
    const p = this.p, N = this.h.vlak.nakladne; if (!p || !this.G || !N[p.hub.i]) return ''; const h = p.hub, n = `${h.i + 1}. vozeň zo ${N.length}`, q = h.f === 'posun' ? navod(this.h.S, this.d ?? 0, 'vozeň sa hneď začne plniť', dotyk, TOL) : { t: h.f === 'sype' ? `Stoj, sype sa vápno: ${n}.` : `Stoj, druhý hráč otvára strechu: ${n}.` }, kl = this.h.klText || ((x) => x);
    return `<div class="boc${q.zle ? ' zle' : ''}"><b>Plnenie pod hubicou, ${n}</b><span class="teraz">${kl(q.t)}</span><i class="nv">${N.map((w, i) => `<u${i === h.i ? ' class="on"' : ''}><s style="height:${Math.round((w.nal || 0) * 100)}%"></s></u>`).join('')}</i><small>Stred vozňa má byť pod hubicou, stačí na dva metre. Najlepšie to vidíš zvonku${dotyk ? '' : ' (C)'}.</small></div>`;
  }
}
