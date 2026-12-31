// Misie baní Hodruša a Pezinok (src/bana-misie.js ich spúšťa rovnako ako príbeh z Kremnice, prvok X): Dlhý spád, Tichá smena, Štyridsať metrov, Víno a zlato, Na dvakrát, Čierny kameň.
// Vo dvojici jeden vedie vlak (vodic) a druhý pomáha (pomoc). Pomocník hlási hotovú prácu udalosťou 'uloha' s číslom, rovnako ju vidia obaja. Náhodné miesta vychádzajú z času začiatku misie, preto sú u oboch rovnaké.
// Návod vracia aj u = kam ísť, kmh a vzad, podľa toho hrá robot v tools/skusky/bana-misie.mjs.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { Vlak } from './vlak.js';
import { banskyMat, tma, tmaOs } from './bana.js';
import { efekty } from './efekty.js';
import { jednoduche } from './bana-misie.js';

const ONDR = 'Predák Ondrej', des = (x) => Math.max(0, Math.round(x / 10) * 10), met = (x) => (x > 60 ? des(x) : Math.max(0, Math.round(x)));
const HL = new THREE.MeshBasicMaterial({ vertexColors: true });

class Zaklad {
  constructor(B) { this.B = B; this.R = []; this.tR = 0; this.vezie = 0; this.klik = 0; this.kusy = []; this.st = 0; }
  get N() { return 10; } get lahka() { return !['normalna', 'narocna'].includes(this.B.ob); }
  /** náhodné číslo 0 až 1, rovnaké u oboch hráčov */
  nah(i) { const x = Math.sin((this.B.z % 1e6) * 0.013 + i * 12.9898) * 43758.5453; return x - Math.floor(x); }
  miesaj(A, k) { const o = [...A]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(this.nah(k + i) * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; }
  ma(n) { return this.B.ev.some((e) => e[1] === 'uloha' && e[2] === n); }
  posl(a, b) { let r = -1; for (const e of this.B.ev) if (e[1] === 'uloha' && e[2] >= a && e[2] <= b) r = e[2]; return r; }
  hovor(...L) { this.R.push(...L); }
  hotova(n) { this.B.udalost('uloha', n); this.B.h.snd.beep(880, 0.12); }
  /** práca na tri kliknutia */
  trikrat(t, f) { return [[`${t} (${this.klik + 1} z 3)`, () => { this.B.h.snd.hit(0.3, 150); if (++this.klik >= 3) { this.klik = 0; f(); } }]]; }
  prislo() { this.B.h.snd.beep(700, 0.1); this.B.tP = 0; } server() {} doplnPanel() {}
  chyba(t) { const B = this.B; if (!B.pok) { B.pok = 1; B.h.toast(t + ' Odmena bude o štvrtinu nižšia.', 'bad'); } else B.povedz('chyba', t, 12); }
  /** samostatný predmet z kociek v bani: f(box, b) s box(u, vpravo, výška, šírka, výška, dĺžka, farba) */
  predmet(f, svieti = 0) { const b = new Builder(), O = this.B.O, box = (u, o, h, w, v, l, c, a = 0) => { const p = O.bod(u, o); b.box(p.x, p.y + h, p.z, w, v, l, c, p.a + a); }; f(box, b); const G = b.build(); if (!svieti) G.setAttribute('svit', new THREE.BufferAttribute(new Float32Array(G.attributes.position.count).fill(this.svit ?? 0.35), 1)); const m = new THREE.Mesh(G, svieti ? HL : banskyMat()); this.B.g.add(m); return m; }
  zrus() { for (const k of this.kusy) k.removeFromParent(); this.kusy = []; }
  pesiPri(u, o = 0.6) { return (O) => { const p = O.bod(u(O), o); return [p.x, p.z, p.y, p.a]; }; }
  krok(dt) { const B = this.B; if ((this.tR -= dt) <= 0 && this.R.length) { const [k, t] = this.R.shift(); B.h.radio(k, t); this.tR = 3 + t.length * 0.055; } if (B.vedie) { B.leg = this.st; if (!this.zapol) { this.zapol = 1; B.f = 1; B.h.start(B.ob); } if (this.lahka || !this.o3) { this.o3 = 1; B.O.prehod(3, 0, 0); B.O.prehod(3, 1, 0); } if (B.par && B.dz) this.vidno(dt); this.vodic(dt); } else { B.f = 1; this.pomocnik(dt); this.pomoc(dt); } }
  /** postava druhého hráča pri vlaku vodiča */
  vidno(dt) { const B = this.B, pes = B.dz.f & 1; if (pes) B.kolega(dt); const c = B.C.find((x) => x.kto === 'banik'); if (c) c.g.visible = !!pes; this.kol = pes ? c : null; }
  /** druhý hráč ide pešo alebo sa vezie na poslednom vozíku */
  pomocnik(dt) {
    const B = this.B, p = B.h.peso(); if (!p.on && B.pos) { p.obnov(...B.pos, B.h.look.yaw); p.drzY = 0; B.povedz('zav', 'Vlak vedie druhý hráč, ty mu pomáhaš.'); } B.cudziVlak(dt);
    if (this.vezie && B.duch) { const w = B.dU - B.dz.d * ((B.duch.V.len || 28) - 0.9), s = B.O.bod(w); Object.assign(p, { x: s.x, z: s.z, y: s.y + 0.75, oko: s.y + 0.35, vy: 0 }); B.uP = w; B.pos = [p.x, p.z, p.y]; }
  }
  /** druhý hráč ešte nie je pripojený */
  get bez() { return !this.B.dz || (!this.B.vedie && this.B.dU === undefined); }
  get stojiD() { const q = this.B.dz; return !!q && Math.abs(q.v) < 0.06; }
  get kde() { return this.B.uP ?? 0; } blizko(u, r = 3.5) { return Math.abs(this.kde - u) < r; }
  /** návod chodcovi k miestu u, po príchode ponúkne tlačidlá */
  chod(pod, u, kam, t, v, s) { const d = u - this.kde; return this.blizko(u) ? { pod, t, v, s, u } : { pod, t: `Choď ${kam}, je ${Math.round(Math.abs(d))} m ${d > 0 ? 'smerom k výťahu' : 'smerom k bani'}.`, u, s }; }
  cakaj(pod) { return { pod, t: `Počkaj, ${this.B.h.esc(this.B.meno)} sa ešte pripája.` }; }
  /** brzdenie na konci a výťah */
  kVytahu() { const B = this.B, S = B.h.S; if (B.u > B.O.vytah + 2.5) B.drz(1); if (B.u > B.O.vytah - 5) S.v = Math.min(S.v, 1.2); }
  vytah(pod, k, veta) { const B = this.B; return { ...B.vytahNavod(pod, () => B.doVytahu(() => { B.f = 9; this.hovor([this.kto || ONDR, veta || this.konc]); B.splnene(k); })), u: B.O.vytah - 0.5 }; }
  /** nová zostava vlaku vodiča: D = druh rudy v každom vozíku, u = čelo rušňa */
  zloz(D, u, d = 1, bok = 0) { const B = this.B, V = B.h.vlak(); B.h.voz(D.length); B.h.umiestni(B.O.poloha(u, d, bok)); B.naloz(1); this.D = D; this.zafarbi(V, D); B.u = u; B.dl = V.len; }
  zafarbi(V, D) { V.voz.forEach((w, i) => { const f = FARBY[D[i]]; if (f && w.nk) { w.nk.material = w.nk.material.clone(); w.nk.material.color.setHex(f); } }); }
  /** odstavené vozíky: G = skupiny, u = predný okraj prvého */
  odstav(V, od, bok = 0) { const q = { bok, W: V.voz.slice(od).map((w) => ({ G: w.G.clone(), dy: 0 })) }; const O = this.B.O; for (const [i, w] of V.voz.slice(od).entries()) { const g = q.W[i].G; g.traverse((o) => { o.visible = true; }); g.position.copy(w.G.position); g.quaternion.copy(w.G.quaternion); this.B.h.scene.add(g); this.kusy.push(g); q.W[i].u = O.blizko(g.position.x, g.position.z).u; q.W[i].dy = g.position.y - O.bod(q.W[i].u, 0, bok).y; q.W[i].l = w.z.len; q.W[i].d = this.D ? this.D[od + i] : ''; } return q; }
  poloz(q) { for (const w of q.W) { const p = this.B.O.bod(w.u, 0, q.bok); w.G.position.set(p.x, p.y + w.dy, p.z); w.G.rotation.set(0, p.a, 0); } }
  // pokračovanie po obnovení stránky: priebeh misie a miesta odstavených vozíkov
  uloz() { return { ...jednoduche(this), par: this.odstavene().map((q) => q.W.map((w) => [w.u, w.d || ''])) }; }
  obnov(d) { const { par, ...o } = d; Object.assign(this, o); this.vrat((L, bok) => this.zaparkuj(L, bok), par || []); }
  odstavene() { return []; } vrat() {}
  /** odstavené vozíky na miesta L = [[u, druh]] koľaje bok */
  zaparkuj(L, bok) {
    const B = this.B, q = { bok, W: [] }; if (!L.length) return q; const D = B.vedie && B.h.vlak().voz.length ? null : B.h.duch(1); if (D) D.krok(B.O.poloha(B.O.U[1] + 60, 1, 1), 0, 1, 0); const v = (D ? D.V : B.h.vlak()).voz[0], y = v.G.position.y - ((p) => B.O.bod(p.u, 0, p.bok).y)(B.O.blizko(v.G.position.x, v.G.position.z)); if (!D) Vlak.nalozVoz(v, 1);
    for (const [u, d] of L) { const g = v.G.clone(); g.traverse((o) => { o.visible = true; if (v.nk && FARBY[d] && o.material === v.nk.material) { o.material = o.material.clone(); o.material.color.setHex(FARBY[d]); } }); B.h.scene.add(g); this.kusy.push(g); q.W.push({ G: g, u, l: v.z.len, dy: y, d }); } this.poloz(q); if (D) D.zrus(); return q;
  }
  zober(q) { for (const w of q.W) w.G.removeFromParent(); }
  /** dĺžka rušňa od čela po prvý vozík */
  lokD(V) { return V.len - V.voz.reduce((a, w) => a + w.z.len, 0); }
}
const FARBY = { zlato: 0xfff2d6, antimon: 0x6f7c8c, pyrit: 0xc9a648 };

// ---------------------------------------------------------------- Hodruša
/** Dlhý spád: desať vozíkov dolu kopcom, červená lampa zámočníka, presné zastavenie */
class Spad extends Zaklad {
  mesto = 'Hodruša'; konc = 'Kopec dole, vozíky celé. Brzda je tu dôležitejšia ako motor.';
  zac(O) { return { voz: 10, p: O.poloha(O.nakl - 5, 1) }; }
  uvod() { this.hovor([ONDR, 'Hore ťa brzdí kopec. Dolu ťa nebrzdí nič, len ty.']); }
  priprav(kus) { const B = this.B, O = B.O; this.uR = 380 + this.nah(1) * 90; this.lamp = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), new THREE.MeshBasicMaterial({ color: 0xff2a18 })); const p = O.bod(this.uR, 0.95); this.lamp.position.set(p.x, p.y + 1.25, p.z); B.g.add(this.lamp); kus(this.uR, 0.95, 0.45, 0.04, 1.4, 0.04, 0x3a3f42); this.zam = B.postava('banik', this.uR + 7, 0.1, -1); this.zam.cakaj(1e9); }
  vrat() { if (this.st >= 4) this.lamp.material.color.setHex(0x35d06a); if (this.ode) { const O = this.B.O, p = O.bod(this.uR + 9, O.sirka(this.uR) + 0.1); this.zam.zrus(); this.zam.na(p.x, p.z, p.y); this.zam.cakaj(1e9); } }
  vodic(dt) {
    const B = this.B, O = B.O, S = B.h.S, v = Math.abs(S.v), u = B.u;
    if (this.st >= 2 && !B.vyt) { if (v > 10.8 / 3.6) { this.rych = (this.rych || 0) + dt; if (this.rych > 2) { this.rych = -8; this.chyba('Vlak ide prirýchlo a ruda padá z vozíkov.'); const i = Math.floor(Math.random() * 10), w = B.h.vlak().voz[i]; if (w) Vlak.nalozVoz(w, 0.6); } } else this.rych = Math.min(0, this.rych || 0); if (v > 10.2 / 3.6) B.povedz('spad', 'Vlak zrýchľuje do kopca dolu, pribrzdi.', 8); }
    if (this.st === 0) { if (u > O.nakl + 45) B.drz(1); B.nakladaj(dt); if (B.plnych === 10) { B.splnene(1); this.st = 1; this.br = this.mv = 0; this.hovor([ONDR, 'Plné. Pred klesaním vyskúšaj brzdu, potom už bude neskoro.']); } else if (u > O.nakl + 34) B.povedz('spat', 'Niektorý vozík ostal prázdny. Zacúvaj ho pod násypku.', 12); }
    else if (this.st === 1) { if (v > 0.4) this.mv = 1; if (this.mv && S.brake > 2 && v < 0.05) this.br = 1; if (this.br && S.brake < 0.5 && v > 0.3) { B.splnene(2); this.st = 2; } else if (!this.br && u > O.nakl + 45) { B.drz(1); B.povedz('brzda', 'Najprv vyskúšaj brzdu, vlak musí zastaviť.'); } }
    else if (this.st === 2) { if (u > this.uR - 2) { if (v > 0.5) this.chyba('Prešiel si k červenej lampe, zámočník musel odskočiť.'); B.drz(1); } if (v < 0.05 && this.uR - u < 25) { this.st = 3; this.t = 14; this.hovor(['Banský zámočník', 'Vidím vás. Dotiahnem spojku na koľaji a idem.']); } }
    else if (this.st === 3) { B.drz(1); if ((this.t -= dt) < 5 && !this.ode) { this.ode = 1; const p = O.bod(this.uR + 9, O.sirka(this.uR) + 0.1); this.zam.zrus(); this.zam.chod(p.x, p.z, 1.2).cakaj(1e9); } if (this.t <= 0) { this.lamp.material.color.setHex(0x35d06a); B.splnene(3); this.st = 4; B.h.toast('Zelená lampa, trať je voľná.'); } }
    else if (this.st === 4) { if (u - B.dl > O.vyh[1] + 4) { B.splnene(4); this.st = 5; } } else this.kVytahu();
  }
  navod() {
    const B = this.B, O = B.O, u = B.u, n = (k) => `krok ${k} z 5`, s = `Najviac 10 km/h, ideš ${Math.round(Math.abs(B.h.S.v) * 3.6)}. Trať klesá.`; if (B.h.startuje()) return { pod: n(1), t: 'Priprav rušeň podľa návodu na štart.' };
    if (this.st === 0) return { ...B.nakladNavod(n(1)), u: B.pod >= 0 ? u : u + 20, kmh: 1.6 };
    if (this.st === 1) return this.br ? { pod: n(2), t: 'Brzda drží. Povoľ ju a vyraz.', s, u: this.uR - 8, kmh: 9 } : this.mv ? { pod: n(2), t: 'Vyskúšaj brzdu: zabrzdi, vlak musí zastaviť.', s, u } : { pod: n(2), t: 'Pohni sa kúsok dopredu a potom vyskúšaj brzdu.', s, u: u + 20, kmh: 4 };
    if (this.st === 2) { const d = this.uR - u; return { pod: n(3), t: d > 60 ? `Choď dolu, na trati svieti červená lampa. Je o ${des(d)} m.` : 'Zastav pred červenou lampou.', s, u: this.uR - 8, kmh: 9 }; }
    if (this.st === 3) return { pod: n(3), t: 'Stoj, zámočník dokončuje prácu na koľaji.', p: 1 - Math.max(0, this.t) / 14, u };
    if (this.st === 4) return { pod: n(4), t: 'Trať je voľná. Pokračuj cez výhybňu a drž rýchlosť brzdou.', s, u: O.vytah - 0.5, kmh: 9 }; return { ...this.vytah(n(5), 5), kmh: 9 };
  }
}

const SIG = ['', 'VOĽNO', 'POMALY', 'STOJ'];
/** Tichá smena: bez prúdu a svetla, pomocník ide pred vlakom s lampou a dáva znamenia */
class Smena extends Zaklad {
  mesto = 'Hodruša'; konc = 'Potme, bez telefónu a nikto sa ani len neudrel. To bola tichá smena.';
  zac(O) { return B2(this, O, O.nakl + 32, (Q) => Q.nakl + 38); }
  uvod() { this.hovor([ONDR, 'Vypadol prúd. Lampy, telefón, nič nejde, aj reflektor je preč. Ten s lampou pôjde prvý.'], [ONDR, 'Vo výhybni je náhradný generátor. Kým nenaskočí, žiadne ponáhľanie.']); }
  priprav(kus, tyc) {
    const B = this.B, O = B.O, a0 = O.bod(0), a1 = O.bod(O.L), l = Math.hypot(a1.x - a0.x, a1.z - a0.z); tmaOs(a0.x, a0.z, (a1.x - a0.x) / l, (a1.z - a0.z) / l); this.od = -40; tma(this.od, O.L + 40); this.svit = 0.16;
    const d = O.vyh[0] - 30 - 235, D = this.miesaj(['doska', 'vozík', 'kamenie'], 5); this.P = [0, 1, 2].map((i) => ({ i, co: D[i], u: 235 + d * (i + 0.15 + this.nah(10 + i) * 0.6) / 3 }));
    for (const q of this.P) q.m = this.predmet((box) => { if (q.co === 'doska') { box(q.u, 0, 0.12, 2.0, 0.07, 0.26, 0x7a5c3e, 0.5); box(q.u + 0.7, 0.2, 0.16, 1.7, 0.06, 0.22, 0x6b5138, -0.35); } else if (q.co === 'vozík') { box(q.u, 0, 0.42, 0.85, 0.62, 1.5, 0x5a3a30, 0.25); box(q.u, 0, 0.77, 0.95, 0.07, 1.6, 0x3a2a24, 0.25); for (const [x, y] of [[-0.35, -0.5], [0.35, -0.5], [-0.35, 0.5], [0.35, 0.5]]) box(q.u + y, x, 0.08, 0.08, 0.28, 0.28, 0x24282a, 0.25); } else for (let i = 0; i < 24; i++) { const r = 0.14 + this.nah(i + 40) * 0.24; box(q.u + (this.nah(i + 70) - 0.5) * 1.8, (this.nah(i + 100) - 0.5) * 1.5, r / 2 - 0.1 + this.nah(i + 130) * 0.25, r * 1.3, r, r * 1.1, [0x5a554e, 0x6b645a, 0x4b463f][i % 3], this.nah(i) * 3); } });
    this.uG = (O.vyh[0] + O.vyh[1]) / 2 + 8; const s = 1.25; kus(this.uG, s, 0.12, 0.6, 0.66, 1.2, 0x2e5b46); kus(this.uG + 0.1, s, 0.52, 0.42, 0.2, 0.7, 0x3a3f42); kus(this.uG - 0.5, s - 0.3, 0.3, 0.06, 0.12, 0.12, 0xc4261d); tyc(this.uG + 0.45, s + 0.1, 0.4, 1.9, 0.035, 0x5d6a6e);
  }
  zrus() { super.zrus(); tma(); }
  vrat() { tma(this.od, this.B.O.L + 40); if (this.ma(5)) this.sv1 = 1; }
  spolu() { const q = this.B.O; for (const p of this.P) p.m.visible = !this.ma(10 + p.i); if (this.ma(5) && this.od < q.L + 40) { this.od += 0.7; tma(this.od, q.L + 40); } }
  get cista() { return this.P.every((p) => this.ma(10 + p.i)); }
  vodic(dt) {
    const B = this.B, O = B.O, S = B.h.S, v = Math.abs(S.v), u = B.u; this.spolu(); const sig = Math.max(0, this.posl(1, 3)), prud = this.ma(5);
    if (!prud) S.light = 0; else if (!this.sv1) { this.sv1 = 1; S.light = 1; B.h.toast('Generátor naskočil, svetlo sa vracia.'); }
    if (this.kol && !prud) { B.sv.position.set(this.kol.x, this.kol.g.position.y + 1.5, this.kol.z); B.sv.intensity = 16; }
    if (!B.dz || !B.druhy) { B.drz(1); return; } if (this.st === 0) { if (sig) { B.splnene(1); this.st = 1; } else B.drz(1); }
    if (!prud) { if (sig !== this.s0) { this.s0 = sig; this.tS = 0; B.h.snd.beep(sig === 3 ? 330 : 880, 0.2); } this.tS = (this.tS || 0) + dt; if (sig === 3 && this.tS > 6 && v > 0.3) { this.chyba('Znamenie je STOJ, ale vlak ide ďalej.'); B.drz(1); } if (v > 10.8 / 3.6) B.povedz('tma', 'Potme najviac 10 km/h.', 6); if (sig === 2 && v > 1.7) { S.v -= Math.sign(S.v) * dt * 0.7; B.povedz('pom', 'Znamenie je POMALY, najviac 5 km/h.', 8); } }
    for (const p of this.P) if (!this.ma(10 + p.i) && u > p.u - 4 && u < p.u + 2) { if (v > 1.2) this.chyba(`Rušeň narazil do prekážky.`); B.drz(1); }
    if (this.st === 1 && this.cista && u > O.vyh[0] + B.dl) { B.splnene(2); this.st = 2; } if (this.st === 2) { if (u > O.vyh[1] - 14) B.drz(1); if (prud && this.ma(6)) { B.splnene(3); this.st = 3; } } if (this.st === 3) this.kVytahu();
  }
  pomoc() { this.spolu(); if (this.ma(6)) this.vezie = 1; }
  navod() {
    const B = this.B, O = B.O; if (this.bez) return this.cakaj('krok 1 zo 4'); const sig = Math.max(0, this.posl(1, 3)), prud = this.ma(5);
    if (B.vedie) {
      const n = (k) => `krok ${k} zo 4`; if (B.h.startuje()) return { pod: n(1), t: 'Priprav rušeň podľa návodu na štart.' }; if (this.st === 0) return { pod: n(1), t: `Počkaj, ${B.h.esc(B.meno)} ide dopredu s lampou a dá ti znamenie.`, u: B.u };
      if (this.st <= 2 && !(prud && this.ma(6))) { const vnu = B.u > O.vyh[0] + B.dl; if (vnu) return { pod: n(3), t: Math.abs(B.h.S.v) > 0.05 ? 'Zastav, si vo výhybni.' : `Stoj vo výhybni. ${prud ? 'Druhý hráč nastupuje.' : 'Druhý hráč štartuje generátor.'}`, u: B.u }; const c = this.P.find((p) => !this.ma(10 + p.i)); return { pod: n(2), t: sig === 3 ? 'Znamenie STOJ. Zastav a počkaj.' : `Znamenie ${SIG[sig]}. Choď za lampou, ${sig === 2 ? 'najviac 5 km/h' : 'najviac 10 km/h'}.`, c: sig === 3 ? 'zle' : '', s: 'Prekážky vidí len druhý hráč. Trať klesá, buď pripravený brzdiť.', u: sig === 3 ? B.u : c ? c.u - 9 : O.vyh[0] + B.dl + 6, kmh: sig === 2 ? 4 : 8 }; }
      return { ...this.vytah(n(4), 4), kmh: 9 };
    }
    const pod = 'chodec s lampou', zn = [1, 2, 3].filter((k) => k !== sig).map((k) => [`Znamenie ${SIG[k]}`, () => this.hotova(k), 0]), s = `Vlak je ${Math.abs(Math.round(B.dU - this.kde))} m ${B.dU < this.kde ? 'za tebou' : 'pred tebou'}. Dávaš znamenie: ${SIG[sig] || 'žiadne'}`;
    const c = this.P.find((p) => !this.ma(10 + p.i)); if (c) { const q = this.chod(pod, c.u, `pred vlakom ďalej, na koľaji leží ${c.co}`, `Na koľaji leží ${c.co}. Odprac ${c.co === 'vozík' ? 'ho' : c.co === 'doska' ? 'ju' : 'ho'}, vlak zatiaľ drž na znamení STOJ alebo POMALY.`, this.trikrat('Odpratať', () => { this.klik = 0; this.hotova(10 + c.i); }), s); return { ...q, v: [...(q.v || []), ...zn] }; }
    if (!prud) { const q = this.chod(pod, this.uG, 'do výhybne ku generátoru', 'Naštartuj náhradný generátor.', this.trikrat('Potiahnuť štartér', () => this.hotova(5)), s); return { ...q, v: [...(q.v || []), ...zn] }; }
    if (!this.vezie) { const w = B.dU - 24; if (!(this.stojiD && B.dU > O.vyh[0] + 20)) return { pod, t: 'Generátor beží. Počkaj, kým vlak vojde do výhybne a zastaví.', v: zn, s }; return this.chod(pod, w, 'k poslednému vozíku', 'Nastúp na posledný vozík.', [['Nastúpiť na vozík', () => this.hotova(6)]], ''); }
    return { pod, t: 'Vezieš sa k výťahu, svetlo je späť.', s: `K výťahu je ${des(O.vytah - B.dU)} m` };
  }
}
/** spoločný začiatok pre dvojicu: vodič s naloženým vlakom, pomocník pešo pred ním */
const B2 = (X, O, u, pes, voz = X.N) => (X.B.vedie ? { voz, p: O.poloha(u, 1), nal: 1 } : { voz: 0, p: O.poloha(O.U[1] + 60, 1, 1), pes: X.pesiPri(pes) });

const STENA = [['zlato', 'V bielom kremeni sa lesknú mäkké žlté zrná. Lesk nemenia ani v tieni.'], ['pyrit', 'V kremeni sú žlté kocky s ostrými hranami. V tieni stmavnú.'], ['cisty', 'Biely kremeň je čistý, bez jediného zrnka.'], ['siva', 'Kremeňom idú sivé lesklé pásiky, žltého v ňom nič nie je.']];
/** Štyridsať metrov: päť krížikov na starej mape, dva sú pravé */
class Metrov extends Zaklad {
  mesto = 'Hodruša'; kto = 'Geologička Hana'; konc = 'Štyridsať metrov. Toľko im chýbalo a nikdy sa to nedozvedeli.';
  zac(O) { return B2(this, O, O.nakl + 32, (Q) => Q.nakl + 4); }
  uvod() { this.hovor(['Geologička Hana', 'Na starej mape je päť krížikov. Dva sú pravé, tri slepé. Baníci to vtedy nevedeli.'], ['Geologička Hana', 'Zlato tu našli až v roku 1992. Starí baníci boli od neho asi štyridsať metrov.']); }
  priprav(kus) {
    const Z = [250, 345, 440, 790, 930], pr = this.miesaj([0, 1, 2, 3, 4], 20).slice(0, 2), f = this.miesaj([1, 2, 3], 30); let j = 0; this.M = Z.map((z, i) => ({ i, u: z + this.nah(50 + i) * 60, d: pr.includes(i) ? 0 : f[j++] }));
    for (const m of this.M) { const o = -0.98; for (let k = 0; k < 26; k++) { const h = 0.85 + (k % 13) * 0.075, x = (this.nah(m.i * 40 + k) - 0.5) * 0.34 + (h - 1.3) * 0.5; kus(m.u + x, o - 0.06, h, 0.1, 0.1, 0.16 + this.nah(k) * 0.12, [0xcfc8b8, 0xbdb6a6, 0xd9d3c6][k % 3]); if (m.d === 0 && k % 2) kus(m.u + x + 0.03, o - 0.005, h + 0.02, 0.02, 0.022, 0.035, 0xe8b22c); if (m.d === 1 && k % 2) kus(m.u + x + 0.03, o - 0.005, h + 0.02, 0.03, 0.045, 0.045, 0xb59a3a); if (m.d === 3) kus(m.u + x, o - 0.005, h, 0.012, 0.018, 0.2, 0x7d8894); }
      kus(m.u + 0.75, -0.99, 1.35, 0.05, 0.42, 0.07, 0xc4261d); kus(m.u + 0.75, -0.99, 1.35, 0.05, 0.07, 0.42, 0xc4261d); }
  }
  get poc() { let n = 0; for (const m of this.M) if (this.ma(20 + m.i * 2) || this.ma(21 + m.i * 2)) n++; return n; }
  /** pri krížiku i: 0 treba prísť a rozhodnúť, 1 rozhodnuté, ešte nenastúpil, 2 hotovo */
  stav(i) { return this.ma(40 + i) ? 2 : this.ma(20 + i * 2) || this.ma(21 + i * 2) ? 1 : 0; }
  get cur() { return this.M.find((m) => this.stav(m.i) < 2); }
  vodic() { const B = this.B, c = this.cur, n = this.poc; if (this.st === 0) { B.drz(1); if (this.ma(1)) { B.splnene(1); this.st = 1; } return; } if (n >= 2) B.splnene(2); if (n >= 4 && this.stav(3) === 2) B.splnene(3); if (!c) { B.splnene(4); this.st = 2; return this.kVytahu(); } if (B.u > c.u + 22) B.drz(1); if (this.stav(c.i) === 1 || (B.dz && B.dz.f & 1)) B.drz(1); }
  pomoc() { const c = this.cur; if (this.ma(1) && this.dolu === undefined) this.vezie = 1; if (this.dolu !== undefined && c && this.dolu !== c.i) this.dolu = undefined; if (!c) this.vezie = 1; }
  navod() {
    const B = this.B, O = B.O, c = this.cur; if (this.bez) return this.cakaj('krok 1 z 5'); const n = (k) => `krok ${k} z 5`, on = B.h.esc(B.meno), poc = this.poc;
    if (B.vedie) {
      if (B.h.startuje()) return { pod: n(1), t: 'Priprav rušeň podľa návodu na štart.' }; if (this.st === 0) return { pod: n(1), t: `Počkaj, ${on} nastupuje na posledný vozík.`, u: B.u }; const pod = n(poc < 2 ? 2 : poc < 4 ? 3 : 4); if (!c) return { ...this.vytah(n(5), 5), kmh: 9 };
      const s = `Krížik ${c.i + 1} z 5, červený kríž na ľavej stene. Najviac 10 km/h, trať klesá.`; if (Math.abs(B.h.S.v) < 0.05 && B.u > c.u - 2 && B.u < c.u + 25) return { pod, t: `Stoj, ${on} skúma stenu.`, s, u: B.u }; const d = c.u + 10 - B.u; return { pod, t: d > 40 ? `Choď ku krížiku ${c.i + 1}, je o ${des(d)} m.` : d > -12 ? `Spomaľ a zastav tak, aby bol krížik ${c.i + 1} vedľa vozíkov${d > 3 ? `, ešte ${Math.round(d)} m` : ''}.` : 'Zacúvaj, krížik má byť vedľa vozíkov.', s, u: c.u + 10, kmh: 9 };
    }
    const pod = `pomocník geologičky`, w = B.dU - 24; if (!this.ma(1)) return this.chod(pod, w, 'k poslednému vozíku', 'Nastúp na posledný vozík.', [['Nastúpiť na vozík', () => this.hotova(1)]]); if (!c) return { pod, t: 'Vzorky sú vo vozíku. Vezieš sa k výťahu.', s: `K výťahu je ${des(O.vytah - B.dU)} m` };
    const pri = this.stojiD && B.dU > c.u - 3 && B.dU < c.u + 27, s = `Krížik ${c.i + 1} z 5, pravé sú dva. Vzorky vo vozíku: ${this.M.filter((m) => this.ma(21 + m.i * 2)).length}`; if (this.dolu === undefined && this.stav(c.i) === 0) return pri ? { pod, t: 'Vlak stojí pri krížiku. Zoskoč.', v: [['Zoskočiť', () => { this.dolu = c.i; this.vezie = 0; this.svieti = 0; }]], s } : { pod, t: `Vezieš sa ku krížiku ${c.i + 1}.`, s };
    if (this.stav(c.i) === 0) { if (!this.svieti) return this.chod(pod, c.u, 'k červenému krížu na stene', 'Posvieť lampou na stenu.', [['Posvietiť na stenu', () => { this.svieti = 1; B.h.snd.click?.(0.2, 'prep'); }]], s); const vez = (k) => () => { this.hotova(20 + c.i * 2 + k); if (k !== (c.d === 0 ? 1 : 0)) this.zle = 1; }; return { pod, t: STENA[c.d][1], s: 'Je to zlato? Rozhodni sa.', v: [['Vziať vzorku', vez(1)], ['Nechať tak', vez(0)]], u: c.u }; }
    return this.chod(pod, w, 'späť k poslednému vozíku', 'Nastúp, ide sa ďalej.', [['Nastúpiť na vozík', () => { this.hotova(40 + c.i); this.dolu = undefined; this.vezie = 1; if (!this.cur && this.zle) { this.chyba('Hana prezrela vzorky a niektorý krížik nesedí.'); } }]], s);
  }
}

// ---------------------------------------------------------------- Pezinok
/** Víno a zlato: tri vozíky so sudmi, každé trhnutie kúsok vína vyleje */
class Vino extends Zaklad {
  mesto = 'Pezinok'; kto = 'Vinár Jozef'; w = 100;
  get konc() { return this.w >= 80 ? 'Plné až po zátku. Na zlato nemyslím, to je vaše. Toto je moje.' : 'Sudy sú celé, ale vína je v nich akosi menej. Nabudúce pomalšie.'; }
  zac(O) { return { voz: 10, p: O.poloha(O.nakl - 5, 1) }; }
  uvod() { this.hovor([ONDR, 'Prekopali sme sa do starej pivnice. V posledných troch vozíkoch sú sudy, sedem ostatných je na rudu.'], ['Vinár Jozef', 'Tie sudy tam nechal ešte môj dedo. Opatrne s nimi, víno nemá rado trhanie.']); }
  priprav() { this.sudy = []; const V = this.B.h.vlak(); V.voz.slice(7).forEach((w) => { const b = new Builder(); for (const z of [-0.36, 0.36]) { b.rod([-0.34, 0.98, z], [0.34, 0.98, z], 0.27, 0x7a4f2c, 18); for (const x of [-0.26, -0.1, 0.1, 0.26]) b.rod([x - 0.012, 0.98, z], [x + 0.012, 0.98, z], 0.283, 0x3a3f42, 18); b.rod([0, 1.24, z], [0, 1.29, z], 0.03, 0xc9a46a, 8); } const G = b.build(); G.setAttribute('svit', new THREE.BufferAttribute(new Float32Array(G.attributes.position.count).fill(0.4), 1)); const m = new THREE.Mesh(G, banskyMat()); w.G.add(m); this.sudy.push(m); this.kusy.push(m); }); }
  vodic(dt) {
    const B = this.B, O = B.O, S = B.h.S, u = B.u, v = Math.abs(S.v); if (this.sudN === undefined) { this.sudN = 1; for (const i of [7, 8, 9]) B.nal[i] = 1; }
    if (B.vyt) this.sudy.forEach((m, i) => { if (B.vyt.i > 7 + i) m.visible = false; }); else { const a = (S.v - (this.v0 ?? S.v)) / dt; this.v0 = S.v; this.a = (this.a || 0) + (a - (this.a || 0)) * Math.min(1, dt * 3); const w0 = this.w; if (Math.abs(this.a) > 0.4) this.w -= (Math.abs(this.a) - 0.4) * dt * 22; if (v > 5.6 / 3.6) { this.w -= dt * 0.9; B.povedz('vino', 'So sudmi najviac 5 km/h, víno sa vylieva.', 8); } this.w = Math.max(0, this.w); if (w0 - this.w > 0.02 && Math.random() < 0.3) { const p = O.bod(u - B.dl + 3); efekty(B.h.scene).daj('voda', [p.x, p.y + 1.1, p.z], [0, 0.6, 0], 2, 0.3); } if (this.w < 80) this.chyba('V sudoch ostalo menej ako 80 % vína.'); }
    if (this.st === 0) { if (u > O.nakl + 45) B.drz(1); B.nakladaj(dt); if (B.plnych === 10) { B.splnene(1); this.st = 1; this.hovor([ONDR, 'Sedem rudy, tri vína. Najviac päť, a rozbiehaj sa zľahka.']); } else if (u > O.nakl + 34) B.povedz('spat', 'Niektorý vozík ostal prázdny. Zacúvaj ho pod násypku.', 12); }
    else if (this.st === 1) { if (u > O.vyh[0] + 5) { B.splnene(2); this.st = 2; } } else if (this.st === 2) { if (u - B.dl > O.vyh[1] + 2) { B.splnene(3); this.st = 3; } } else this.kVytahu();
  }
  navod() {
    const B = this.B, O = B.O, n = (k) => `krok ${k} zo 4`, vino = { p: this.w / 100, c: this.w < 85 ? 'zle' : '', s: `Víno v sudoch: ${Math.round(this.w)} %. Rýchlosť najviac 5 km/h, ideš ${Math.round(Math.abs(B.h.S.v) * 3.6)}.` }; if (B.h.startuje()) return { pod: n(1), t: 'Priprav rušeň podľa návodu na štart.' };
    if (this.st === 0) { const q = B.nakladNavod(n(1)); return { ...q, s: `Naložené vozíky: ${B.plnych} z 10, posledné tri vezú sudy. Víno: ${Math.round(this.w)} %. Pod násypkou choď najviac 2 km/h.`, u: B.pod >= 0 ? B.u : B.u + 20, kmh: 1.6 }; }
    if (this.st === 3) { const q = this.vytah(n(4), 4); return { ...q, ...(q.v || B.vyt ? {} : vino), kmh: 4.6 }; } return { pod: n(this.st + 1), t: this.st === 1 ? `Pomaly do kopca k výhybni, je o ${des(O.vyh[0] - B.u)} m. Rozbiehaj sa a brzdi jemne.` : 'Prejdi výhybňou, sudy nesmú trhnúť.', ...vino, u: O.vytah - 0.5, kmh: 4.6 };
  }
}

/** Na dvakrát: do kopca sa ide s polovicou vlaku, druhá počká zabrzdená */
class Nadva extends Zaklad {
  mesto = 'Pezinok'; konc = 'Na dvakrát, ale celé. Kto sa ponáhľa, ide na trikrát.';
  zac(O) { return B2(this, O, O.nakl + 32, (Q) => Q.nakl + 20); }
  uvod() { this.hovor([ONDR, 'Ruda je mokrá a ťažká. Do kopca vytiahneš najviac päť vozíkov, tak ju vyvezte na dvakrát.']); }
  priprav(kus) { const O = this.B.O; this.uS = O.U[2] + 14; this.PI = [0, 1, 2, 3, 4, 5].map((i) => this.uS + 26 + i * 38); kus(this.uS + 1, O.sirka(this.uS), 1.3, 0.05, 0.4, 0.5, 0xf2f0e6); kus(this.uS + 1, O.sirka(this.uS) - 0.03, 1.3, 0.03, 0.12, 0.4, 0xe2b51c); this.pm = this.PI.map((u) => { const m = this.predmet((box) => { for (const s of [-0.3, 0.3]) for (let i = 0; i < 16; i++) box(u - 6 + i * 0.8, s, 0.0, 0.16, 0.02, 0.7, i % 2 ? 0xc9ad74 : 0xbda068); }); m.visible = false; return m; }); this.predmet((box) => { for (let i = 0; i < 5; i++) box(this.uS + 6 + i * 0.35, 1.05, -0.05 + (i % 2) * 0.12, 0.34, 0.2, 0.5, 0xa89468, i); }); }
  get piesok() { return this.PI.filter((_, i) => this.ma(10 + i)).length; }
  odstavene() { return this.Q && !this.Q.von ? [this.Q] : []; }
  vrat(f, par) { if (par[0] && par[0].length) this.Q = f(par[0], 0); else if (this.uF !== undefined) this.Q = { bok: 0, W: [], von: 1 }; }
  /** odstavená polovica u toho, kto práve vidí celý vlak V */
  odpoj(V) { if (this.Q || V.voz.length < 10) return false; this.Q = this.odstav(V, 5); this.uF = this.Q.W[0].u + this.Q.W[0].l / 2; return true; }
  spolu() { this.pm.forEach((m, i) => { m.visible = this.ma(10 + i); }); if (this.ma(4) && this.Q && !this.Q.von) { this.Q.von = 1; this.zober(this.Q); } }
  vodic() {
    const B = this.B, O = B.O, S = B.h.S, u = B.u, V = B.h.vlak(), v = Math.abs(S.v); this.spolu();
    if (this.st === 0) { if (u > this.uS + 1) B.drz(1); if (this.ma(1) && this.ma(2) && v < 0.05) { this.odpoj(V); const x = u; this.zloz(Array(5).fill(''), x); B.splnene(1); this.st = 1; this.hovor([ONDR, 'Päť vozíkov je akurát. Choď, druhá polovica počká.']); } }
    else if (this.st === 1) this.kVytahu(); else if (this.st === 2) { if (u < this.uF + 0.7) B.drz(-1); if (this.piesok === 6 && v < 0.05 && u < this.uF + 3) { B.splnene(3); this.st = 3; } }
    else if (this.st === 3) { B.drz(-1); B.drz(1); if (this.ma(3) && this.ma(4)) { const l = this.lok; this.spolu(); this.zloz(Array(5).fill(''), this.uF + l); B.splnene(4); this.st = 4; } } else this.kVytahu();
  }
  pomoc() { const B = this.B, L = B.dz ? B.dz.f >> 1 : 0; this.L = L; if (B.duch && B.duch.V.voz.length === 10 && B.duch.V.voz[9].G.position.lengthSq() && this.ma(1) && this.ma(2)) this.odpoj(B.duch.V); this.duchN = !(this.ma(1) && this.ma(2)) || !this.Q ? 10 : L === 2 || L === 3 ? 0 : 5; this.spolu(); this.vezie = L === 4 ? 1 : 0; }
  navod() {
    const B = this.B, O = B.O; if (this.bez) return this.cakaj('krok 1 z 5'); const on = B.h.esc(B.meno), n = (k) => `krok ${k} z 5`;
    if (B.vedie) {
      if (B.h.startuje()) return { pod: n(1), t: 'Priprav rušeň podľa návodu na štart.' }; const v = Math.abs(B.h.S.v);
      if (this.st === 0) { const d = this.uS - B.u; return d > 4 ? { pod: n(1), t: `Popoď k žltej značke pred kopcom, je o ${met(d)} m, a zastav.`, u: this.uS - 1, kmh: 5 } : { pod: n(1), t: v > 0.05 ? 'Zastav, začína sa kopec.' : `Stoj, ${on} odpája a brzdí zadnú polovicu.`, u: B.u }; }
      if (this.st === 1) { const q = B.vytahNavod(n(2), () => B.doVytahu(() => { this.lok = this.lokD(B.h.vlak()); B.splnene(2); this.zloz([], O.vyh[0] + 12, -1); this.st = 2; B.h.toast('Prvá polovica je hore, prázdne vozíky ostali pri výťahu. Rušeň je už späť vo výhybni.'); })); return { ...q, u: O.vytah - 0.5, kmh: 9 }; }
      if (this.st === 2) { const d = B.u - this.uF; return d > 3 ? { pod: n(3), t: `Choď späť dolu k druhej polovici, je o ${met(d)} m.${d < 40 ? ' Približ sa krokom.' : ''}`, s: 'Najviac 10 km/h, trať klesá', u: this.uF + 1, kmh: d < 40 ? 3 : 9 } : { pod: n(3), t: this.piesok < 6 ? `Stoj pri vozíkoch. ${on} ešte sype piesok na koľaj.` : 'Zastav pri vozíkoch.', s: `Posypané miesta: ${this.piesok} zo 6`, u: B.u }; }
      if (this.st === 3) return { pod: n(4), t: `Stoj, ${on} zapája vozíky a odbrzďuje ich.`, u: B.u }; return { ...this.vytah(n(5), 5), kmh: 9 };
    }
    const pod = 'pomocník pri vozíkoch', V = B.duch && B.duch.V, sp = V && V.voz.length === 10 ? B.dU - this.lokD(V) - 5 * V.voz[0].z.len : B.dU - 14;
    if (!this.ma(1)) return !(this.stojiD && B.dU > this.uS - 5) ? { pod, t: 'Počkaj, kým vlak zastaví pri žltej značke pred kopcom.', u: this.uS - 14 } : this.chod(pod, sp, 'doprostred vlaku, medzi piaty a šiesty vozík', 'Odpoj zadnú polovicu vlaku.', [['Rozpojiť spojku', () => this.hotova(1)]]);
    if (!this.ma(2)) return this.chod(pod, sp - 3, 'k šiestemu vozíku', 'Zabrzdi odpojené vozíky, inak ujdú.', this.trikrat('Utiahnuť ručnú brzdu', () => this.hotova(2)));
    if (this.piesok < 6) { const i = this.PI.findIndex((_, k) => !this.ma(10 + k)); return this.chod(pod, this.PI[i], 'do kopca posypať koľaj', 'Nasyp piesok na koľajnice.', this.trikrat('Sypať piesok', () => this.hotova(10 + i)), `Posypané miesta: ${this.piesok} zo 6`); }
    const uF = this.uF ?? sp; if (this.L < 3) return { pod, t: this.L < 2 ? 'Koľaj je posypaná. Vráť sa k vozíkom a počkaj na rušeň.' : 'Rušeň sa vracia. Počkaj pri vozíkoch.', u: uF, s: this.L < 2 ? `${on} je na ceste k výťahu` : `Rušeň je o ${des(B.dU - uF)} m` };
    if (!this.ma(3)) return this.chod(pod, uF, 'k prvému odstavenému vozíku', 'Zapoj vozíky k rušňu.', [['Zapojiť spojku', () => this.hotova(3)]]); if (!this.ma(4)) return this.chod(pod, uF - 3, 'k brzde vozíkov', 'Odbrzdi vozíky.', this.trikrat('Povoliť ručnú brzdu', () => this.hotova(4)));
    return { pod, t: 'Vezieš sa s druhou polovicou k výťahu.', s: `K výťahu je ${des(O.vytah - B.dU)} m` };
  }
}

const KAMEN = { zlato: ['Biely kremeň s mäkkými žltými zrnkami.', 1.6], antimon: ['Olovenosivý, lesklý, samé dlhé ihlice.', 2.4], pyrit: ['Žlté kocky s ostrými hranami, v tieni stmavnú.', 2.1] };
/** Čierny kameň: desať vozíkov v zlom poradí, zlato na hlavnú koľaj, ostatné na bočnú */
class Kamen extends Zaklad {
  mesto = 'Pezinok'; konc = 'Zlato hore, antimón bokom. Oči máte dobré, takých baníkov treba.'; vlastne5 = 1;
  zac(O) { this.kresli(); return this.B.vedie ? { voz: 10, p: O.poloha(O.vytah - 4, 1), nal: 1 } : { voz: 0, p: O.poloha(O.U[1] + 60, 1, 1), pes: this.pesiPri((Q) => Q.vytah - 34) }; }
  /** poradie druhov po skupinách, aby sa posúvalo päťkrát až šesťkrát */
  kresli() { const r = this.nah(3), A = r < 0.33 ? [1, 2, 2, 1, 2, 2] : r < 0.66 ? [2, 1, 2, 2, 1, 2] : [1, 2, 1, 2, 2, 2]; let k = 0; this.DR = A.flatMap((n, i) => Array(n).fill(0).map(() => (i % 2 === 0 ? 'zlato' : this.nah(60 + k++) < 0.6 ? 'antimon' : 'pyrit'))); }
  uvod() { this.hovor([ONDR, 'Pri výťahu stojí desať vozíkov a nikto nevie, čo je v ktorom. Hore smie len zlato.'], ['Vážnik', 'Antimón je sivý a ťažký. Pyrit sa tvári ako zlato, ale má hrany. Pozerajte dobre.']); this.D = [...this.DR]; this.B.O.prehod(5, 1, 0); this.par = [{ bok: 0, W: [] }, { bok: 1, W: [] }]; }
  priprav(kus) { const O = this.B.O, u = (this.uV = O.U[6] - 1); kus(u, 1.35, 0.1, 0.2, 0.5, 0.2, 0x24282a); kus(u, 1.35, 0.5, 0.06, 0.5, 0.06, 0xe2b51c); }
  odstavene() { return this.par || []; }
  vrat(f, par) { this.D = this.D || [...this.DR]; this.par = [0, 1].map((b) => f(par[b] || [], b)); }
  /** rozhodnutie pomocníka o vozíku i (číslo podľa pôvodného poradia): 1 zlato, 0 nie, -1 ešte nič */
  roz(i) { return this.ma(21 + i * 2) ? 1 : this.ma(20 + i * 2) ? 0 : -1; }
  get prezrete() { let n = 0; for (let i = 0; i < 10; i++) if (this.roz(i) >= 0) n++; return n; }
  get rezov() { let n = 0; for (const e of this.B.ev) if (e[1] === 'uloha' && e[2] >= 50 && e[2] < 70) n++; return n; }
  /** koľko vozíkov ostalo po c odpojeniach a aká skupina je na konci: { n, r, k = 1 zlato, konc = zvyšok je už len zlato } */
  plan(c) { let n = 10, q = null; for (let i = 0; i <= c; i++) { if (q) n -= q.r; const k = n ? this.roz(n - 1) : 1; let r = 0; while (r < n && this.roz(n - 1 - r) === k) r++; q = { n, r, k, konc: r === n && k === 1 }; } return q; }
  get kolaj() { return this.posl(30, 31) === 31 ? 1 : 0; }
  spolu() { this.B.O.prehod(5, 1, this.kolaj); }
  /** odpojí skupinu z konca vlaku V a pridá ju na jej koľaj; ďalšie vozíky tlačia tie, čo tam stoja */
  odpoj(V, q) { const bok = q.k ? 0 : 1, n = this.odstav(V, q.n - q.r, bok); this.par[bok].W.unshift(...n.W); }
  tlac(uT, bok) { const q = this.par[bok]; if (!q.W.length) return; const f = q.W[0].u + q.W[0].l / 2; if (uT < f && uT > this.B.O.U[5]) { for (const w of q.W) w.u += uT - f; this.poloz(q); } }
  celo(bok) { const w = this.par[bok].W[0]; return w ? w.u + w.l / 2 : -1; }
  get konRez() { return this.B.O.U[6] - 17; }
  vodic() {
    const B = this.B, O = B.O, S = B.h.S, V = B.h.vlak(), v = Math.abs(S.v), u = B.u; this.spolu(); if (!this.ofarb) { this.ofarb = 1; this.zafarbi(V, this.DR); } const uT = u - B.dl;
    if (this.st === 0) { B.drz(1); B.drz(-1); if (this.prezrete === 10) { B.splnene(1); this.st = 1; } return; } if (this.st === 2) return this.kVytahu();
    const c = this.rezov, q = this.plan(c), chce = q.k ? 0 : 1; if (this.rez !== c) { // pomocník odpojil skupinu
      if (this.rez !== undefined && c > this.rez) { const p = this.plan(this.rez); this.odpoj(V, p); const bok = p.k ? 0 : 1; this.zloz(this.D.slice(0, p.n - p.r), u, 1, bok); B.splnene(2); } this.rez = c; }
    if (u > O.vytah + 2.5) B.drz(1); if (uT < O.U[6] + 1 && uT > O.U[6] - 1 && this.kolaj !== chce) { B.drz(-1); B.povedz('vyh', 'Výhybka ešte vedie na druhú koľaj, počkaj na pomocníka.', 8); } if (uT < O.U[6] - 1) this.tlac(uT, this.B.O.bocna(V.at(Math.max(0, B.dl - 1))));
    if (q.konc && this.ma(70)) { const l = this.lokD(V), g = this.par[0], N = this.D.slice(0, q.n), k = g.W.length; this.zober(g); g.W = []; this.zloz([...N, ...Array(k).fill('zlato')], u); void l; B.splnene(3); this.st = 2; return; }
    if (uT < O.U[5] + 3) B.drz(-1); this.pri = q.konc ? Math.abs(uT - this.celo(0)) < 0.6 : uT + q.r * 2.05 < this.konRez;
  }
  pomoc() {
    const B = this.B, L = B.dz ? B.dz.f >> 1 : 0; this.L = L; this.spolu(); const V = B.duch && B.duch.V, c = this.rezov, q = this.plan(c); if (!V || !B.dz) return; if (V.voz.length === (this.duchN ?? 10) && this.of !== V) { this.of = V; this.zafarbi(V, L === 2 ? Array(10).fill('zlato') : this.D); }
    if (this.rez === undefined) this.rez = c; if (c > this.rez && V.voz.length) { this.odpoj(V, this.plan(this.rez)); this.rez = c; this.duchN = q.n; this.of = null; } if (L === 2 && !this.spoj) { this.spoj = 1; this.duchN = q.n + this.par[0].W.length; this.zober(this.par[0]); this.par[0].W = []; this.of = null; }
    if (L === 1) { const uT = B.dU - (V.len || 28); if (uT < B.O.U[6] - 1) this.tlac(uT, B.dz.t || this.kolaj); } if (L === 2) this.vezie = 1;
  }
  uVozik(V, i) { return this.B.dU - this.lokD(V) - (i + 0.5) * 2.05; }
  navod() {
    const B = this.B, O = B.O; if (this.bez) return this.cakaj('krok 1 zo 4'); const on = B.h.esc(B.meno), n = (k) => `krok ${k} zo 4`, c = this.rezov, q = this.plan(c), chce = q.k ? 0 : 1, kam = chce ? 'bočnú' : 'hlavnú';
    if (B.vedie) {
      if (B.h.startuje()) return { pod: n(1), t: 'Priprav rušeň podľa návodu na štart.' }; if (this.st === 0) return { pod: n(1), t: `Stoj, ${on} prezerá vozíky.`, p: this.prezrete / 10, s: `Prezreté: ${this.prezrete} z 10`, u: B.u }; if (this.st === 2) return { ...this.vytah(n(4), 4), kmh: 4 };
      const uT = B.u - B.dl, s = `Vo vlaku ostáva ${q.n} vozíkov. Pri posune choď najviac 5 km/h.`, pod = n(c ? 3 : 2); if (uT < O.U[6] - 3 && O.bocna(B.h.vlak().at(Math.max(0, B.dl - 1))) !== chce) return { pod, t: 'Popoď dopredu, kým posledný vozík neprejde výhybku.', s, u: O.U[6] + B.dl + 3, kmh: 4 };
      if (this.kolaj !== chce) return uT < O.U[6] + 1 ? { pod, t: 'Popoď dopredu, kým posledný vozík neprejde výhybku.', s, u: O.U[6] + B.dl + 3, kmh: 4 } : { pod, t: `Stoj, ${on} prehadzuje výhybku na ${kam} koľaj.`, s, u: B.u };
      if (this.pri) return { pod, t: Math.abs(B.h.S.v) > 0.05 ? 'Zastav.' : q.konc ? `Stoj, ${on} zapája zlaté vozíky.` : `Stoj, ${on} odpája ${q.r === 1 ? 'posledný vozík' : `posledné ${q.r} vozíky`}.`, s, u: B.u };
      return q.konc ? { pod, t: 'Vo vlaku je už len zlato. Zacúvaj na hlavnú koľaj k zlatým vozíkom.', s, u: this.celo(0) + B.dl + 0.2, kmh: 3, vzad: 1 } : { pod, t: `Zacúvaj na ${kam} koľaj, posledné vozíky musia prejsť celé za výhybku.`, s: `${s} Ešte ${Math.max(1, Math.round(uT + q.r * 2.05 - this.konRez))} m.`, u: this.konRez - q.r * 2.05 + B.dl - 0.6, kmh: 4, vzad: 1 };
    }
    const pod = 'prezeráš a posúvaš', V = B.duch && B.duch.V; if (!V || !V.voz.length && this.L < 1) return this.cakaj(pod);
    if (this.prezrete < 10) { const i = Array.from({ length: 10 }, (_, k) => k).filter((k) => this.roz(k) < 0).sort((x, y) => Math.abs(this.uVozik(V, x) - this.kde) - Math.abs(this.uVozik(V, y) - this.kde))[0], u = this.uVozik(V, i), s = `Prezreté: ${this.prezrete} z 10`; if (Math.abs(u - this.kde) > 1.1) return { pod, t: `Choď k vozíku číslo ${i + 1}, je ${Math.max(1, Math.round(Math.abs(u - this.kde)))} m ${u > this.kde ? 'smerom k výťahu' : 'smerom k bani'}.`, s, u }; const [t, w] = KAMEN[this.DR[i]], roz = (z) => () => { this.hotova(20 + i * 2 + z); if (z !== (this.DR[i] === 'zlato' ? 1 : 0)) this.zle = 1; }; return { pod, t: `Vozík ${i + 1}: ${t}`, s: `Váha ${String((w + this.nah(i + 200) * 0.2).toFixed(1)).replace('.', ',')} t. ${s}`, v: [['Je to zlato', roz(1)], ['Nie je to zlato', roz(0)]], u }; }
    if (this.zle && !this.zleP) { this.zleP = 1; B.pok = 1; } if (this.L === 2) return { pod, t: 'Zlatý vlak ide k výťahu. Hotovo.' };
    const uT = B.dU - V.len, s = `Odpojené skupiny: ${c}. Zlato patrí na hlavnú koľaj, ostatné na bočnú.`; if (this.kolaj !== chce) return !(uT > O.U[6] + 0.2) ? { pod, t: 'Počkaj, kým posledný vozík prejde cez výhybku smerom k výťahu.', s, u: this.uV } : this.chod(pod, this.uV, 'k výhybke', `Prehoď výhybku na ${kam} koľaj.`, [['Prehodiť výhybku', () => { this.hotova(30 + chce); B.h.snd.hit(0.4, 140); }]], s);
    if (q.konc) { const f = this.celo(0); return this.stojiD && Math.abs(uT - f) < 1.6 ? this.chod(pod, f, 'k spojke', 'Zapoj zlaté vozíky k vlaku.', [['Zapojiť spojku', () => this.hotova(70)]], s) : { pod, t: 'Vlak cúva k zlatým vozíkom. Počkaj pri nich.', s, u: f }; }
    const sp = uT + q.r * 2.05; return this.stojiD && sp < this.konRez + 1 ? this.chod(pod, sp, 'k spojke', `Odpoj ${q.r === 1 ? 'posledný vozík' : `posledné ${q.r} vozíky`}.`, [['Rozpojiť spojku', () => this.hotova(50 + c)]], s) : { pod, t: `Vlak cúva na ${kam} koľaj. Počkaj pri výhybke.`, s, u: this.konRez };
  }
}

export const DALSIE = { spad: Spad, smena: Smena, metrov: Metrov, vino: Vino, nadva: Nadva, kamen: Kamen };
