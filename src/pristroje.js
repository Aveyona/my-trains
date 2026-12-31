// Účinok prepínačov v kabíne: vzduch a kompresor, prekĺzavanie a pieskovanie, chladenie motorov, voľba motorov, kúrenie, rosenie skla,
// kúrenie a osvetlenie vlaku, palivové čerpadlo, ručná a priamočinná brzda. Polohy prepínačov drží Prvky (P), stav jazdy S.
import { klzkost } from './trnava-zapad.js';
import * as THREE from 'three';
import { silaBrzdy } from './brzda.js';
import { efekty } from './efekty.js';
import { dotyk } from './telefon.js';
import { STAV, zapis } from './kontrolky.js';
import { Dvere } from './dvere.js';
import { krokPara, novaPara, silaPary } from './kotol.js';
import { AGR, krokAgregat, novyAgregat, silaAgregatu } from './agregat.js';

const n1 = (v) => v.toFixed(1).replace('.', ','), st = (v) => Math.round(v) + ' °C', ku = (x, c, dt, T) => x + (c - x) * (1 - Math.exp(-dt / T)), min = Math.min, max = Math.max;
const ROK = { jar: 9, leto: 25, jesen: 8, zima: -4 };

/** svetlo kontroliek na pulte, zvyčajne bdelosti: svieti na tlačidle bdelosti a nad rýchlomerom, na obidvoch stanovištiach. Stav S.bdel: 0 nič, 1 svieti, 2 bliká */
class KontrolkaBdelosti {
  constructor(re = /^bdel[12]?$/, f = '255,176,20', d = 0.085) { this.re = re; this.f = f; this.d = d; this.bdel = re.test('bdel'); }
  obraz() { if (this.mat) return this.mat; const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), G = g.createRadialGradient(32, 32, 0, 32, 32, 32); for (const [k, f] of [[0, 'rgba(255,250,225,1)'], [0.2, `rgba(${this.f},1)`], [0.32, `rgba(${this.f},.55)`], [1, `rgba(${this.f},0)`]]) G.addColorStop(k, f); g.fillStyle = G; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return (this.mat = new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, fog: false })); }
  postav(C) {
    this.C = C; this.G = new THREE.Group(); const P = C.prvky || [], r = this.bdel && P.find((q) => q.id === 'rychlo'), M = P.filter((q) => this.re.test(q.id)).map((q) => [q.p, this.d]); if (r) M.push([[r.p[0], r.p[1] + r.r, r.p[2]], 0.06]);
    for (const m of C.levers && C.levers[1] ? [1, -1] : [1]) for (const [p, d] of M) {
      const s = new THREE.Sprite(this.obraz()), B = new THREE.Vector3(p[0] * m, p[1], p[2] * m + (m < 0 ? 2 * (C.os || 0) : 0)), v = new THREE.Vector3(); s.position.copy(B); s.scale.setScalar(d); s.renderOrder = 4;
      s.onBeforeRender = (R, S, cam) => { v.setFromMatrixPosition(cam.matrixWorld).sub(B).setLength(0.05).add(B); s.matrixWorld.setPosition(v); }; this.G.add(s); // kúsok pred tlačidlom, aby svetlo nezapadlo do pultu
    } C.scene.add(this.G);
  }
  krok(C, st) { if (!st) { if (this.G) this.G.visible = false; return; } if (!C || !C.scene) return; if (this.C !== C) { if (this.G) this.G.removeFromParent(); this.postav(C); } this.G.visible = st < 2 || performance.now() % 500 < 280; }
}

export class Pristroje {
  /** h = { S, snd, toast, start, P(), VYCH, cab(), spec(), vlak(), tlak(), pocasie, tunel(), noc(), turbo(), ot(), voda() } */
  constructor(h) { this.h = h; this.agr = AGR; if (h.start) { h.start.spec = h.spec; h.start.prist = this; } this.bd = new KontrolkaBdelosti(); this.kz = new KontrolkaBdelosti(/^zaver$/); this.kp = new KontrolkaBdelosti(/^prietok$/); this.ks = new KontrolkaBdelosti(/^piesok$/, '255,190,40', 0.075); this.kh = new KontrolkaBdelosti(/^hvzap$/, '50,230,110', 0.06); this.kv = new KontrolkaBdelosti(/^hvvyp$/, '255,60,40', 0.06); this.kq = new KontrolkaBdelosti(/^kontrola$/, '255,60,40', 0.07); this.nova(); }
  /** nová jazda: plný vzduchojem a piesok, studené motory */
  nova() { const { S } = this.h; novaPara(); novyAgregat(); Object.assign(this, { komp: 0, smyk: 0, piesok: 1, sype: 0, treba: false, zaver: false, prietok: 0, plni: 0, tm: 40, tk: 18, tv: 20, rosa: 0, rosaZ: 0, suche: 0, kc: 0, br: S.brake, T: {} }); S.vzd = this.h.tlak(); S.rucka = 0; S.pb = 0; S.bdel = 0; S.hv = true; S.zb = S.zbv = 1; if (this.h.start) { this.h.start.nap.nova(); const P = this.h.P(); if (P) Object.assign(P, { cerpadlo: 1, kompresor: 1, radenie: 0, piesok: 1 }); const q = this.h.start.nap.prv(); if (q) { q.otoc(); q.tlacidloPiesok(null); } } /* zložený zberač ani zhasnutý motor sa neprenáša z minulej jazdy */ this.bd.krok(null, 0); }
  /** poloha prepínača; čo rušeň v kabíne nemá, beží samo; piesok má vždy aj kláves */
  p(id) { const c = this.h.cab(); if (this.kab !== c) { this.kab = c; this.ma = new Set((c.prvky || []).map((q) => q.id)); } return this.ma.has(id) || id === 'piesok' ? this.h.P()[id] : this.h.VYCH(id); }
  povedz(k, t, c = 'bad', po = 45) { const n = performance.now(); if (n - (this.T[k] || -1e9) < po * 1000) return; this.T[k] = n; this.h.toast(t, c); }
  get prud() { const { S } = this.h; return S.hv !== false && (this.h.spec().electric ? !S.bezN && !(S.zbv < 0.98) : this.h.ot() > 200); }
  get vonku() { const p = this.h.pocasie, d = p.data; if (p.skut() && d) return d.t; const a = p.a || {}, t = (ROK[p.rok()] ?? 10) - this.h.noc() * 5 - (a.sivo || 0) * 2; return a.sneh > 0.1 ? min(-1, t) : t; }
  /** podiel ťahu podľa zvolených motorov */
  get podiel() { return this.p('radenie') ? 0.5 : 1; }
  /** výkon, ktorý motorovému rušňu berie kúrenie osobných vozňov */
  get odber() { return this.h.spec().electric || !this.p('vlakkur') || this.vonku > 14 ? 0 : min(0.3, 28000 * this.h.vlak().osob / this.h.spec().power); }
  /** priľnavosť koľaje aj s pieskom, 1 = suchá */
  get kolaj() { const f = this.kolajB; return this.sype > 0 ? 1 - (1 - f) * (this.vyl('sklz') ? 0.04 : 0.08) : f; }
  /** priľnavosť bez piesku; v tuneli neprší */
  get kolajB() { if (this.naOz) return 1; const gk = klzkost(); if (gk < 1) return gk; /* sklené guľôčky na koľaji */ const a = this.h.pocasie.a; if (!a || this.h.tunel()) return 1; let f = min(1 - 0.34 * min(1, max((a.dazd || 0) * 4, (this.h.pocasie.mokro || 0) * 1.3)), 1 - 0.4 * min(1, (a.sneh || 0) * 4)); if (f > 0.9 && this.h.pocasie.rok() === 'jesen') f = 0.9; return this.vyl('sklz') ? 1 - (1 - f) * 0.55 : f; }
  /** má vlastný rušeň toto vylepšenie? (src/vylepsenia.js) */
  vyl(k) { const x = this.h.spec().x; return !!x && x.includes(k); }
  bezVzduchu() { return this.h.S.vzd < 4.8 || (this.por('motor') && this.p('radenie') !== 1) || (this.pokazeny && this.p('radenie') !== 1); }
  /** porucha, ktorú treba práve riešiť */
  por(d) { return !!this.h.poruchy && this.h.poruchy.je(d); }
  /** motory druhého podvozka sú po poruche odpojené do konca jazdy */
  get pokazeny() { return !!this.h.poruchy && this.h.poruchy.vyr.has('motor'); }
  /** vozidlo s ozubenými kolesami práve stojí v ozubnici: nešmýka sa a brzdí aj cez ozubené kolesá */
  get naOz() { return !!this.h.ozub && this.h.ozub(); }
  /** ťažná sila po zmenšení teplom, voľbou motorov a priľnavosťou kolies */
  tah(F, dt) {
    const { S } = this.h, sp = this.h.spec(), pd = this.podiel, teplo = max(0.25, min(1, 1 - (this.tm - 145) / 30)), v = Math.abs(S.v) * 3.6; F *= pd * teplo; if (sp.para) F *= silaPary(); else if (sp.agregat) F *= silaAgregatu();
    const k = this.kolaj, lim = min(sp.force * 1.3, sp.mass * 9.81 * 0.36) * (1 - 0.15 * (sp.opK || 0)) * (this.vyl('sklz') ? 1.08 : 1) * pd * k * (0.75 + 11 / (v + 44)); this.treba = F > lim / k * this.kolajB * 0.97; /* bez piesku by sa kolesá šmýkali */ this.smyk = max(0, min(1, this.smyk + (F > lim * (1 - this.smyk * 0.12) ? 0.8 : this.vyl('sklz') ? -2.6 : -1.3) * dt)); return this.smyk > 0 ? min(F, lim) * (1 - (this.vyl('sklz') ? 0.2 : 0.5) * this.smyk) : F;
  }
  /** tlak v brzdovom valci, ktorý sa nedá povoliť, keď chýba vzduch */
  get samobrzda() { return max(0, min(4, (4.8 - this.h.S.vzd) * 5)); }
  /** účinok brzdy na mokrej koľaji bez piesku */
  get brzdaK() { return this.naOz ? 2.4 : 1 - (1 - this.kolaj) * 0.38 * max(0, min(1, this.h.S.cyl - 3)); }
  /** brzdná sila samotného rušňa v N: priamočinná a ručná brzda; ť. sila sa k nej nepočíta */
  brzdaR() { const { S } = this.h, sp = this.h.spec(); return max(0, (S.pb || 0) * 0.4 - S.cyl) / 4 * silaBrzdy(sp) + (S.rucka ? sp.mass * 9.81 * (this.naOz ? 0.3 : 0.1) : 0); }
  krok(dt) {
    const { S, snd } = this.h, el = this.h.spec().electric, V = this.h.vlak(), tl = this.h.tlak(), prud = this.prud, vo = this.vonku, noc = this.h.noc(); this.bd.krok(this.h.cab(), S.bdel);
    AGR.mot = this.h.spec().agregat && this.h.ot() > 200 ? 1 : 0; if (this.h.spec().para || this.h.spec().agregat) (this.h.spec().para ? krokPara : krokAgregat)(dt, { S, snd, spec: this.h.spec(), sam: () => !(this.h.poruchy && this.h.poruchy.h.ob() === 'narocna'), stanica: () => S.stopped >= 0, povedz: (...a) => this.povedz(...a), pumpa: () => snd.hit(S.view === 0 ? 0.09 : 0.03, 230) });
    // vzduch: odbrzdenie plní potrubie celého vlaku, brzdenie valce
    if (this.h.spec().rucna) { S.vzd = tl; this.komp = 0; const z = Math.floor(Math.abs(S.wheel || 0) * this.h.spec().wheel / 2.25); if (z !== this.zdvih && S.tract > 0.05) snd.hit(0.035, 190); this.zdvih = z; } /* páková drezina: brzdí sa rukou, pri každom zdvihu ticho klepne páka */ else if (S.start) this.komp = this.h.start.kompresor ? 1 : 0; else {
      const dc = S.cyl - this.kc, db = this.br - S.brake, n = 1 + V.voz.length * 0.05; let u = 0.0035; S.vzd ??= tl;
      if (dc > 0) S.vzd -= dc * 0.06 * n; if (db > 0) S.vzd -= db * 0.03 * n; if (this.sype > 0) u += 0.012; if (snd.h) u += 0.04; S.vzd = max(3.6, S.vzd - u * dt);
      const k = this.p('kompresor'), bol = this.komp; if (this.por('unik')) S.vzd = max(5.2, S.vzd - 0.075 * dt); if (!k || !prud || (k === 1 && this.por('kompresor'))) this.komp = 0; else if (k === 2) this.komp = 1; else if (S.vzd < max(tl - 1.5, 6.3)) this.komp = 1; /* skôr než hlásenie o nedostatku vzduchu */ else if (S.vzd >= tl) this.komp = 0;
      if (this.komp) S.vzd += 0.05 * dt; if (k === 2 && S.vzd > tl + 0.5) { S.vzd = tl + 0.35; snd.puff(0.25, 1.1); } if (bol && !this.komp && k) snd.puff(0.2, 0.9);
      if (S.vzd < 6 && !this.komp) this.povedz('vzduch', 'Vo vzduchojeme je len ' + n1(S.vzd) + ' bar. ' + (k ? 'Kompresor nemá prúd.' : 'Zapni <b>kompresor</b>.')); if (S.vzd < 4.8) this.povedz('brzdi', 'Málo vzduchu: brzdy sa zaťahujú samy a motory nemajú ťah.');
    }
    // kontrolky brzdy: prietok svieti pri plnení potrubia, záver, keď je zabrzdené a tlak sa už nemení
    if (S.cyl < this.kc - 1e-4) this.plni = 1.2 + V.voz.length * 0.12; else this.plni = max(0, this.plni - dt); this.stoji = S.cyl > 0.2 && Math.abs(S.cyl - this.kc) < 1e-4 ? (this.stoji || 0) + dt : 0; this.zaver = this.stoji > 0.4 && !S.emerg; this.prietok = this.plni > 0; const po = performance.now() < STAV.skusDo, nap = S.hv !== false || !S.start; this.kz.krok(this.h.cab(), nap && (this.zaver || po) ? 1 : 0); this.kp.krok(this.h.cab(), nap && (this.prietok || po) ? 1 : 0);
    this.kontrolky(po); this.kc = S.cyl; this.br = S.brake;
    // piesok
    const pi = this.p('piesok'), da = this.piesok > 0 && S.vzd > 5; if (this.sype > 0) { this.sype -= dt; this.piesok = max(0, this.piesok - dt / (this.vyl('sklz') ? 700 : 420)); if ((this.sT = (this.sT || 0) - dt) < 0) { this.sT = 0.5; snd.puff(this.sypal ? 0.075 : 0.17, 0.6); this.sypal = true; } this.zrna(dt); } else this.sypal = false;
    if (da && !S.start && (pi === 2 ? Math.abs(S.v) > 0.05 || S.tract > 0.05 : pi === 1 && (this.smyk > 0.25 || (S.cyl > 3.4 && Math.abs(S.v) > 1 && this.sucha < 0.9) || (this.sype > 0 && this.treba)))) this.sype = max(this.sype, pi === 2 ? 0.3 : 3); this.sucha = this.sype > 0 ? this.sucha ?? 1 : this.kolaj; if (pi === 2 && !(S.tract > 0.05) && Math.abs(S.v) < 0.05) this.sype = 0;
    if (this.smyk > 0.45) this.povedz('smyk', 'Kolesá sa šmýkajú, uber ťah (S)' + (!da ? '. ' + this.dovod() : pi === 2 ? '. Piesok už sype.' : (dotyk ? ' a ťukni na <b>Piesok</b>.' : ' a zapni piesok (Y) alebo klikni na <b>Piesok</b>.')), 'bad', 12); this.sm8 = this.smyk > 0.25 ? 8 : max(0, (this.sm8 || 0) - dt); { const q = this.h.start && this.h.start.nap.prv(), zas = Math.round(this.piesok * 100) + ' %'; if (q && q.tlacidloPiesok) q.tlacidloPiesok(S.start || S.sleduj || !(pi === 2 || (this.sm8 > 0 && this.piesok)) ? null : pi === 2 ? (this.sype > 0 ? 'sype, vypnúť · ' : 'zapnutý, vypnúť · ') + zas : 'zapnúť · ' + zas, pi === 2); } if (!this.piesok) this.povedz('piesok', 'Piesok sa minul.', 'bad', 600);
    // teplota trakčných motorov
    const ve = this.p('ventil'), fu = ve && prud && !(ve === 1 && this.por('ventil')); this.tm += (S.tract * S.tract * (S.run ? 0.42 : 0) - (this.tm - vo) * (fu ? (ve === 2 ? 0.0055 : 0.0045) : 0.0011)) * dt; if (this.tm > 130) this.povedz('teplo', 'Trakčné motory majú ' + st(this.tm) + (ve ? '. Uber ťah.' : '. Zapni <b>ventilátory motorov</b>.')); if (this.tm > 146) this.povedz('teplo2', 'Motory sú prehriate, ochrana znižuje ťah.');
    // stanovište: slabé kúrenie drží 20 °C, naplno hreje stále
    const ku1 = this.p('kurenie'), te = el ? prud : this.h.voda() > 35, vt = this.p('vetranie'), hr = te ? (ku1 === 2 ? 34 : ku1 === 1 && this.tk < 20 ? 30 : 0) + (this.p('nohy') && this.tk < 20 ? 6 : 0) : 0; if (!S.start && te && this.vyl('kab')) this.tk = ku(this.tk, 21, dt, 90); /* klimatizácia */ else if (!S.start) this.tk = ku(this.tk, vo + 3 + (1 - noc) * 2 + hr * (1 - vt * 0.09), dt, 260 - vt * 50); else this.tk = max(this.tk, 14);
    if (this.tk < 7) this.povedz('zima', 'Na stanovišti je ' + st(this.tk) + '. Zapni <b>kúrenie</b>.', '', 300); if (this.tk > 33) this.povedz('horuco', 'Na stanovišti je ' + st(this.tk) + '. Uber kúrenie alebo pridaj <b>vetranie</b>.', '', 300);
    // rosa na čelnom skle
    const a = this.h.pocasie.a || {}, vlh = 0.22 + 0.5 * min(1, (a.dazd || 0) * 2) + 0.5 * min(1, (a.sneh || 0) * 2) + max(0, min(0.7, (12 - vo) / 20)) - vt * 0.2 - (this.p('nohy') ? 0.05 : 0) - (this.p('sklo') ? 1.6 : 0), rc = max(0, min(1, vlh)); this.rosa = ku(this.rosa, rc, dt, rc > this.rosa ? 45 : 14); if (this.rosa > 0.45) this.povedz('rosa', 'Čelné sklo sa rosí. Zapni jeho <b>vyhrievanie</b> alebo pridaj vetranie.', '', 120);
    const zc = max(0, min(1, vlh + vt * 0.2 + (this.p('sklo') ? 1.6 : 0) - 0.1 - (this.p('zrkadla') ? 1.6 : 0))); this.rosaZ = ku(this.rosaZ, zc, dt, zc > this.rosaZ ? 60 : 20);
    // vlak: teplo a svetlo pre cestujúcich
    const vk = this.p('vlakkur') && prud; this.tv = ku(this.tv, vk ? max(20, vo) : max(vo, vo + 3), dt, 420); V.jasLamp = this.p('vlaksv') ? 1 : 0.1; if (V.vezie && !S.start) { if (this.tv < 13) this.povedz('vozne', 'Cestujúci sa sťažujú na zimu, vo vozňoch je ' + st(this.tv) + '. Zapni <b>vykurovanie vlaku</b>.', 'bad', 240); if ((V.jasLamp ?? 1) < 1 && (noc > 0.45 || this.h.tunel())) this.povedz('tma', 'Cestujúci sedia potme. Zapni <b>osvetlenie vlaku</b>.', 'bad', 240); }
    // bez paliva motor o chvíľu zhasne
    if (!el && !S.start && S.hv !== false && !this.p('cerpadlo')) { this.suche += dt; if (this.suche > 7) { S.hv = false; S.power = 0; this.suche = 0; snd.hit(0.4, 55); this.povedz('palivo', 'Motor zhasol, nemá palivo. Zapni <b>palivové čerpadlo</b> a naštartuj.', 'bad', 1); } } else this.suche = 0;
    if (this.pokazeny && S.power > 0 && this.p('radenie') !== 1) this.povedz('motor', 'Motory druhého podvozka sú pokazené. Voľbu motorov nechaj na <b>podvozku 1</b>.', 'bad', 20);
    if (S.rucka && S.tract > 0.05) this.povedz('rucka', 'Ručná brzda je zatiahnutá.', 'bad', 15); if (S.pb > 0 && S.tract > 0.05) this.povedz('pb', 'Priamočinná brzda rušňa je zabrzdená.', 'bad', 15);
  }
  /** skutočný stav pre kontrolky na pulte a pre svetlá v tlačidlách; po = beží skúška kontroliek */
  kontrolky(po) {
    const { S } = this.h, C = this.h.cab(), ziv = S.riad !== 0, el = this.h.spec().electric, hv = S.hv !== false && (!el || (S.zbv ?? 1) >= 0.98), V = this.h.vlak(), k1 = this.p('kurenie'), sm = this.smyk > 0.25, por = !!(this.h.poruchy && this.h.poruchy.d) || this.pokazeny;
    zapis({ ziv, skus: po, dvere: !this.otvorene(V), sype: this.sype > 0, smyk: sm, kur: k1 > 0 && (el ? this.prud : this.h.voda() > 35), vlakkur: !!this.p('vlakkur') && this.prud, por, ohen: this.tm > 146 || (!el && this.h.voda() > 105), svetla: !!S.light, bdel: S.bdel || 0, vent: !!this.p('ventil') && this.prud && !(this.p('ventil') === 1 && this.por('ventil')), komp: !!this.komp });
    this.ks.krok(C, ziv && (STAV.sype || po) ? 1 : 0); this.kh.krok(C, el && ziv && (hv || po) ? 1 : 0); this.kv.krok(C, el && ziv && (!hv || po) ? 1 : 0); this.kq.krok(C, C.kontPor && ziv && (por || S.emerg || !hv || po) ? 1 : 0);
  }
  /** sú niekde vo vlaku alebo na jednotke otvorené dvere? */
  otvorene(V) {
    const n = performance.now(), ot = (w) => !!(w && w.vd && w.vd.o.some((o) => o > 0.02)); if (V.voz.some(ot)) return true; if (!this.h.spec().osob || !V.H || !V.scene) return false;
    if (n > (this.telT || 0)) { this.telT = n + 2000; const H = V.at(this.h.spec().bogie || 0), q = V.net.at(H.e, H.s, {}); let b = null, bd = 6; for (const o of V.scene.children) if (o.userData.typ) { const d = Math.hypot(o.position.x - q.x, o.position.z - q.z); if (d < bd) { bd = d; b = o; } } this.tel = b ? [b, b.userData.par && b.userData.par.body].filter(Boolean) : []; }
    return this.tel.some((o) => { const D = Dvere.diel(o); return !!D && ot(D.w); });
  }
  /** prečo piesok nesype, aj keď je zapnutý; prázdne = všetko v poriadku */
  dovod() { const { S } = this.h, pi = this.p('piesok'); return !this.piesok ? 'Zásoba piesku sa minula.' : S.vzd <= 5 ? 'Piesok nesype, vo vzduchojeme je málo vzduchu.' : pi === 2 && Math.abs(S.v) < 0.05 && !(S.tract > 0.05) ? 'Začne sypať, keď sa pohneš.' : ''; }
  /** piesok padá na obe koľajnice pred prvé koleso každého podvozka v smere jazdy */
  zrna(dt) {
    const { S } = this.h, V = this.h.vlak(), N = V.net, sc = V.scene, b = this.h.spec().bogie; if (S.view === 0 || !N || !sc || !V.H || !V.P.length) return; const A = V.at(0), a = N.at(A.e, A.s, {}), B = V.at(2 * (b || 4)), c = N.at(B.e, B.s, {}); let x = a.x - c.x, z = a.z - c.z; const l = Math.hypot(x, z); if (!(l > 0.1)) return; x /= l; z /= l;
    const E = efekty(sc), sm = S.v < -0.05 || (Math.abs(S.v) <= 0.05 && S.rev < 0) ? -1 : 1, n = min(4, 65 * dt), w = S.v * 0.72; for (const [q, y] of [[a, N.y(A.e, A.s)], [c, N.y(B.e, B.s)]]) for (const s of [-0.75, 0.75]) { const px = q.x + x * sm * 2 - z * s, pz = q.z + z * sm * 2 + x * s; E.daj('zrno', [px, y + 0.42, pz], [x * w, -1.2, z * w], n, 0.25, 0.04); E.daj('prach', [px, y + 0.2, pz], [x * w, 0.1, z * w], n * 0.35, 0.3, 0.12); }
  }
  /** čo prístroj práve robí, do bubliny pri prvku */
  hodnota(id) {
    const { S } = this.h, sm = this.p(id); switch (id) {
      case 'kompresor': return (this.komp ? 'beží' : 'stojí') + ', ' + n1(S.vzd ?? this.h.tlak()) + ' bar'; case 'piesok': return (this.sype > 0 && sm !== 2 ? 'práve sype, ' : '') + 'zásoba ' + Math.round(this.piesok * 100) + ' %'; case 'dovod': return this.dovod(); case 'zaver': return this.zaver ? 'svieti' : 'nesvieti'; case 'prietok': return this.prietok ? 'svieti' : 'nesvieti'; case 'ventil': return 'motory ' + st(this.tm); case 'kurenie': case 'vetranie': case 'nohy': return 'na stanovišti ' + st(this.tk);
      case 'sklo': return this.rosa > 0.12 ? 'sklo je zarosené' : 'sklo je čisté'; case 'zrkadla': return this.rosaZ > 0.12 ? 'zrkadlá sú zarosené' : 'zrkadlá sú čisté'; case 'vlakkur': return this.h.vlak().vezie ? 'vo vozňoch ' + st(this.tv) : 'bez cestujúcich'; case 'radenie': return sm ? 'polovičný ťah' : ''; case 'cerpadlo': return sm ? '' : 'motor zhasne'; default: return '';
    }
  }
}
