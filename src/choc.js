// Predný Choč: štartovisko závesných rogál. V lete a za sucha sú na čistine rogalisti s trénerom klubu a traja paraglajdisti, občas niekto odštartuje a pristane na lúke letiska Lisková. Majiteľ letiska tu môže štartovať vlastným rogalom bez motora.
// Dráhy sú v src/choc-lety.js, stúpavé prúdy v src/stupaky.js, čistina bez stromov v src/modely/stavby/choc.js.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Let, km, stred, uhol } from './rogalo-let.js';
import { ROZBEH, STRED, PRISTATIE } from './choc-udaje.js';
import { ZavesModel, PadakModel, rozlozeny } from './zaves-model.js';
import { terazLeti, dajLet, bod, HLP } from './choc-lety.js';
import { sprievodca } from './modely/vagony/ludia.js';
import { HV } from './modely/vagony/materialy.js';
import { civil, menovka } from './spoluhraci.js';

const V_ODL = 8, STROP_NM = 2600, MOJE = [3.5, -5]; // m/s odlepenia; najvyššie m n. m.; kde stojí rogalo hráča (východ a juh od stredu čistiny)
// ľudia na čistine: [východ, juh, otočenie, číslo podoby]; prvý v každej skupine odchádza lietať
const MENO_TR = 'Marcel Bukovy, tréner'; // skutočný tréner, s menom v hre súhlasil (31. 12. 2026). Len meno: žiadna podoba ani výroky, rady v paneli sú pravidlá hry.
const ROGALISTI = [[-13, -4, 2.6, 41], [12, -13, 3.3, 52]], TRENER = [-3.5, -9, 3.4, 63], PARA = [[-13, 9, 2.9, 74], [15, 7, 3.4, 85], [-7, 21, 3.1, 96]];

/** let hráča bez motora: rozbeh dolu svahom, kĺzanie, stúpavé prúdy; ovláda sa prenášaním tela */
export class LetZ extends Let {
  constructor(l, T) { super(l, T); this.nazov = 'Závesné rogalo'; this.y0 = T.y; this.max = -1e9; this.tP = 0; this.dl = 11; }
  model() { return new ZavesModel(this.h.scene, 0); }
  zvukZap() { const { snd } = this.h, c = snd.c; if (!c || !snd.out) return; const N = c.sampleRate * 2, B = c.createBuffer(1, N, c.sampleRate), D = B.getChannelData(0); for (let i = 0; i < N; i++) D[i] = Math.random() * 2 - 1; const o = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); o.buffer = B; o.loop = true; f.type = 'bandpass'; f.frequency.value = 400; f.Q.value = 0.7; g.gain.value = 0; o.connect(f); f.connect(g); g.connect(snd.out); o.start(); this.Z = { c, o, f, g }; }
  zvukVyp() { const Z = this.Z; this.Z = null; if (!Z || Z.c.state === 'closed') return; Z.g.gain.setTargetAtTime(0, Z.c.currentTime, 0.15); Z.o.stop(Z.c.currentTime + 1); setTimeout(() => Z.g.disconnect(), 1200); }
  /** vietor v závese a pípanie variometra: čím rýchlejšie stúpa, tým vyššie a častejšie */
  zvuk() {
    const { snd } = this.h; if (snd.c && (!this.Z || this.Z.c !== snd.c)) { this.Z = null; this.zvukZap(); } const Z = this.Z; if (!Z) return; const t = Z.c.currentTime, k = stred(this.T.v / 18, 0, 1); Z.f.frequency.setTargetAtTime(250 + 700 * k, t, 0.2); Z.g.gain.setTargetAtTime((this.let ? 0.02 + 0.1 * k * k : 0) * (snd.rad ? 0.35 : 1), t, 0.2);
    if (this.let && this.vs > 0.3 && this.cas > this.tP) { this.tP = this.cas + stred(0.75 - this.vs * 0.13, 0.22, 0.75); snd.beep(620 + 130 * this.vs, 0.09, 0.05); }
  }
  poZemi(dt, f, r, g) {
    const T = this.T, s = Math.sin(T.a), k = Math.cos(T.a), svah = ((this.zem(T.x - s * 5, T.z - k * 5) ?? g) - g) / 5, dolu = svah < -0.12, vm = svah > 0.1 ? 2 : dolu ? 9.5 : 5.5; this.dolu = dolu; if (this.pristal && T.v > 0.3 && f <= 0) T.v = Math.max(0, T.v - 4 * dt); else if (f > 0) T.v += stred(vm - T.v, -4 * dt, 3.2 * dt * f); else T.v = Math.max(0, T.v - 5 * dt);
    T.a -= r * dt * 1.1; const d = T.v * dt, x = T.x - s * d, z = T.z - k * d, w = d ? this.zle(x - s * 1.2, z - k * 1.2) : ''; if (w && w !== 'svah' && !this.zle(T.x, T.z).replace('svah', '')) { if (T.v > 1) this.h.toast({ voda: 'Ďalej je voda, otoč sa.', dom: 'Pred tebou je budova, otoč sa.', kolaj: 'Cez koľaje s rogalom neprejdeš.', les: 'Ďalej je les, otoč sa.' }[w]); T.v = 0; } else { T.x = x; T.z = z; this.km += d; }
    T.y = this.zem(T.x, T.z) ?? g; T.p += (stred(Math.atan(svah) * 0.5 + 0.12, -0.3, 0.3) - T.p) * Math.min(1, dt * 5); T.r += (-T.r) * Math.min(1, dt * 5); this.vz = this.vs = 0; if (T.v > V_ODL && dolu && f > 0) { this.let = 1; this.pristal = 0; this.tV = this.cas; this.vzlet = 1; this.vz = -0.5; }
  }
  /** kĺzanie: hore = pritiahnuť hrazdu a zrýchliť, dole = odtlačiť a spomaliť, do strán = preniesť telo */
  vzduch(dt, f, r, g) {
    const T = this.T, { land, net } = this.h, H = T.y - g, od = this.cas - this.tV, D = this.odLetiska(); if (D > 20000) this.dom = 1; else if (D < 19000) this.dom = 0; if (this.dom) { const u = uhol(this.kLetisku() - T.a); if (Math.abs(u) > 0.15) r = u > 0 ? -1 : 1; }
    T.r += (r * 0.62 - T.r) * Math.min(1, dt * 1.5); T.a -= 9.81 * Math.tan(T.r) / Math.max(8, T.v) * dt; const vm = f > 0.2 ? 11 + 7 * f : f < -0.2 ? (H < 5 ? 6 : 8.6) : 11; T.v += stred(vm - T.v, -2.4 * dt, 1.8 * dt);
    let kl = (0.85 + 0.03 * (T.v - 10) ** 2 * (T.v > 10 ? 1 : 0.5)) / Math.cos(T.r) ** 1.5; if (H < 3 && T.v > 7) kl *= f < -0.2 ? 0.45 : 0.75; // nad zemou krídlo nadnáša vankúš vzduchu
    const sv = H < 160 ? stred(((this.zem(T.x, T.z - 40) ?? g) - (this.zem(T.x, T.z + 40) ?? g)) / 80 * 2.4, 0, 1.3) * (1 - H / 160) : 0; this.up = Math.max(sv, this.l.stup.vz(T.x, T.y, T.z)); // svah obrátený na juh: vietor z doliny po ňom stúpa
    this.vz += (this.up - kl - this.vz) * Math.min(1, dt * 1.6); this.vs = (this.vs || 0) + (this.vz - (this.vs || 0)) * Math.min(1, dt * 2); const nm = T.y + net.raw.h0; if (nm > STROP_NM && this.vz > 0) this.vz = 0; const d = T.v * dt; T.x -= Math.sin(T.a) * d; T.z -= Math.cos(T.a) * d; T.y += this.vz * dt; this.km += d; this.max = Math.max(this.max, nm); T.p += (stred((11 - T.v) * 0.045, -0.3, 0.2) - T.p) * Math.min(1, dt * 2);
    const z = this.zem(T.x, T.z) ?? g, m = land.at(T.x, T.z), h = T.y - z; if (od < 5) { if (h < 0.4) T.y = z + 0.4; return; } if (m && m[3] > 120 && h < 9) return void this.nudzove('les'); const w = h < 9 && (h < 0.4 || land.vDome(T.x, T.z, 1)) ? this.zle(T.x, T.z) : ''; if (w) return void this.nudzove(w);
    if (h <= 0.05) { T.y = z; this.let = 0; this.pristal = 1; this.h.snd.hit(0.2, 90); this.h.toast(`Pristál si! ${this.suhrn()}`, 'ok'); }
  }
  suhrn() { const m = Math.max(1, Math.round((this.cas - this.tV) / 60)); return `Letel si ${m} min a ${km(this.km)}, najvyššie ${Math.round(this.max)} m n. m.`; }
  nudzove(w) { const t = { voda: 'Pod tebou bola voda', dom: 'Priletel si príliš nízko k budove', kolaj: 'Na koľajach sa pristávať nedá', les: 'Letel si príliš nízko nad lesom', svah: 'Svah bol príliš strmý' }[w]; this.h.snd.hit(0.4, 70); this.spat(`${t}, bolo to núdzové pristátie. Nič sa ti nestalo, záchranári ťa odviezli späť na Predný Choč.`, 'bad'); }
  async spat(t, c = 'ok', kam = () => this.l.choc.naStart()) { if (this.caka) return; this.caka = 1; const { l, h } = this; l.koniec(); try { await kam(); h.toast(t, c); } catch { h.toast('Miesto sa nepodarilo načítať, skús to znova.', 'bad'); } }
  von() { const T = this.T, { toast } = this.h; if (this.caka) return; if (this.let) return toast('Vystúpiť môžeš, až keď pristaneš.'); if (T.v > 0.6) return toast('Rogalo odložíš, až keď zastaneš.'); const p = this.h.peso(), y = this.zem(T.x, T.z) ?? T.y, l = this.l, let2 = this.vzlet; l.koniec(); l.choc.po = let2 ? 1 : 0; Object.assign(p, { x: T.x, y, z: T.z, oko: y, vy: 0, px: T.x, pz: T.z, tri: null, L: [], dk: 0.8, pa: T.a }); this.h.look.pitch = p.tretia ? -0.08 : 0; toast(let2 ? 'Rogalo si zbalil do vaku.' : 'Rogalo si odložil na jeho miesto.'); }
  popis() { return ['Závesné rogalo', this.let ? '' : this.T.v < 0.6 ? 'Odložiť rogalo' : '']; }
  teraz() {
    const { touch } = this.h, h = touch ? 'kruh vľavo hore' : 'W', d = touch ? 'kruh dole' : 'S', b = touch ? 'kruhom do strán' : 'A a D'; if (this.nac) return 'Pripravuje sa krajina…'; if (this.dom) return 'Ďalej od letiska sa letieť nedá, rogalo sa samo otáča späť.';
    if (!this.let) return this.pristal ? (this.T.v > 0.6 ? 'Dobehni a zastav.' : 'Si na zemi. Odlož rogalo alebo sa vráť na štart.') : this.dolu === false ? `Otoč sa ${b} dolu svahom, na rovine sa rogalo bez motora neodlepí.` : `Drž ${h} a rozbehni sa dolu svahom. Pri 30 km/h ťa krídlo zdvihne.`;
    if (this.cas - this.tV < 12) return `Letíš! ${b} zatáčaš, ${h} zrýchli, ${d} spomalí. Mier od svahu nad dolinu.`; if (this.ag < 30 && this.vz < 0) return `Pristávaš. Vyrovnaj let a tesne nad zemou drž ${d}, rogalo mäkko dosadne.`; if (this.up > 0.9) return `Si v stúpavom prúde. Krúž v ňom ${b}, kým stúpaš.`;
    return this.l.stup.S > 0.12 ? `Rogalo pomaly klesá. Výšku získaš v stúpavom prúde, prezradia ho ${touch ? 'krúžiace vtáky' : 'krúžiace vtáky a biele kopy'}.` : `Rogalo pomaly klesá a stúpavé prúdy teraz nie sú. Leť k letisku Lisková a pristaň na lúke.`;
  }
  panel() {
    super.panel(); if (this.caka) return; const C = { t: 'Na štart', f: () => this.spat('Si späť na Prednom Choči.') }, L = { t: 'Na letisko', f: () => this.spat('Si na letisku Lisková.', 'ok', () => this.l.naLetisko()) }, R = { t: 'Rádio', f: () => this.h.radio() }; this.h.volby.ukaz('auto', { nadpis: 'Závesné rogalo', text: '<b>Teraz:</b> ' + this.teraz(), volby: [...(this.let || this.T.v > 0.6 ? [] : [{ t: this.pristal ? 'Zbaliť rogalo' : 'Odložiť rogalo', f: () => this.von() }]), C, L, R] });
  }
}

export class Choc {
  /** l = LetiskoLiskova */
  constructor(l) { this.l = l; this.h = l.h; this.t = 0; this.blizko = false; this.O = []; this.F = [null, null]; this.po = 0; }
  miesta() { const { net } = this.h; if (!net.raw) return false; if (this.raw === net.raw) return true; this.raw = net.raw; /* nový počiatok krajiny */ this.zmaz(); this.odides(); this.blizko = false; this.D = 1e9; this.t = 0; const X = ([lo, la]) => [net.X(lo * 1e7), net.Z(la * 1e7)]; [this.sx, this.sz] = X(STRED); [this.rx, this.rz] = X(ROZBEH); [this.px, this.pz] = X(PRISTATIE); this.mx = this.sx + MOJE[0]; this.mz = this.sz + MOJE[1]; return true; }
  /** lieta sa len v lete, cez deň a za sucha */
  leta() { const { rok, poc, E } = this.h, a = (poc && poc()) || {}; return !!rok && rok() === 'leto' && (a.dazd || 0) < 0.08 && (a.sneh || 0) < 0.05 && (E ? E() : 40) > 9; }
  y(x, z) { return this.h.land.y(x, z); }
  // ------------------------------------------------------------ čistina
  /** lavičky s výhľadom na dolinu sú tu celý rok */
  postav() {
    const b = new Builder(), D = 0x8a6a45, y0 = this.y(this.sx, this.sz); for (const [u, v, a] of [[-10, -17, 0.1], [9, -21, -0.15], [17, -4, -0.3]]) { const x = this.sx + u, z = this.sz + v, c = Math.cos(a), s = Math.sin(a), y = this.y(x, z) - y0; const P = (i, j) => [u + i * c + j * s, v - i * s + j * c]; for (const i of [-0.7, 0.7]) { const [X, Z] = P(i, 0); b.box(X, y, Z, 0.12, 0.9, 0.34, 0x6a4f33, a); const [X1, Z1] = P(i, -0.2); b.box(X1, y + 0.45, Z1, 0.1, 0.95, 0.07, 0x6a4f33, a); } for (const j of [-0.12, 0.04, 0.2]) { const [X, Z] = P(0, j); b.box(X, y + 0.47, Z, 1.9, 0.05, 0.13, D, a); } for (const h of [0.68, 0.86]) { const [X, Z] = P(0, -0.24); b.box(X, y + h, Z, 1.9, 0.13, 0.04, D, a); } }
    const m = new THREE.Mesh(b.build(), (this.mat ||= new THREE.MeshLambertMaterial({ vertexColors: true }))); m.castShadow = m.receiveShadow = true; m.position.set(this.sx, y0, this.sz); this.h.scene.add(m); this.O.push(m);
  }
  zmaz() { for (const o of this.O) { this.h.scene.remove(o); o.geometry.dispose(); } this.O = []; }
  osoba([u, v, a, id], o = {}) { const x = this.sx + u, z = this.sz + v, G = sprievodca(HV, { ...civil(id), prazdne: 1, ...o }); G.traverse((q) => { if (q.isMesh) q.castShadow = true; }); G.position.set(x, this.y(x, z), z); G.rotation.y = a; this.h.scene.add(G); return { G, id, u, v }; }
  /** rogalisti, tréner klubu a traja paraglajdisti */
  prides() {
    const { scene } = this.h; this.L = { r: ROGALISTI.map((q, i) => { const m = new ZavesModel(scene, i + 1), x = this.sx + q[0] + 3.4, z = this.sz + q[1] + 1.5; m.odlozene(x, this.y(x, z), z, Math.PI + (i ? 0.25 : -0.2), 0.42); return { o: this.osoba(q), m }; }), t: this.osoba(TRENER, { hore: 0xd8d23a }), p: PARA.map((q, i) => { const m = rozlozeny(i, this.sx + q[0], this.sz + q[1] - 2.6, 0.1 * (i - 1), (x, z) => this.y(x, z)); m.receiveShadow = true; scene.add(m); return { o: this.osoba(q), m }; }) }; const n = menovka(MENO_TR, 30); n.position.y = 1.98; this.L.t.G.add(n); this.L.meno = n;
  }
  odides() { const L = this.L, { scene } = this.h; if (!L) return; this.L = null; L.meno.removeFromParent(); L.meno.material.map.dispose(); L.meno.material.dispose(); const pre = (o) => { scene.remove(o.G); o.G.traverse((q) => { if (q.geometry) q.geometry.dispose(); }); }; pre(L.t); for (const q of L.r) { pre(q.o); q.m.uprac(); } for (const q of L.p) { pre(q.o); scene.remove(q.m); q.m.geometry.dispose(); } }
  // ------------------------------------------------------------ hráč
  pri(x, z, y) { const p = this.h.peso(); if (!this.blizko || this.l.J || !this.l.moj() || !p.on || p.vo || this.h.zamknute() || Math.hypot(x - this.mx, z - this.mz) > 3.6 || Math.abs(this.y(x, z) - y) > 3) return null; return { meno: 'Závesné rogalo', co: 'Zapnúť sa a štartovať', vojdi: () => this.sadni() }; }
  sadni() { const { l, h } = this, p = h.peso(), { look, online, toast, touch } = h; if (l.J || !l.moj() || !p.on || p.vo) return null; if (this.stoj) this.stoj.skry(); l.nechane = null; this.po = 0; l.pan = 0; h.volby.ukaz('rogalo', null); l.J = p.auto = new LetZ(l, { x: this.mx, z: this.mz, y: this.y(this.mx, this.mz), a: Math.PI, v: 0, p: 0, r: 0 }); look.yaw = Math.PI; look.pitch = -0.13; h.zmena(); if (online()) online().skor(); toast(touch ? 'Kruh vľavo hore = rozbeh a rýchlejšie, dole = pomalšie, do strán = zatáčanie.' : 'W = rozbeh a rýchlejšie, S = pomalšie, A a D = zatáčanie, C = pohľad.'); return l.J; }
  /** zo stanice Lisková zastávka: pozrieť sa na Choč môže každý prihlásený hráč, aj bez letiska */
  tlacidlo() { const { l, h } = this, p = h.peso(); if (l.J || !h.uid || !this.miesta() || !p.on || p.vo || p.auto) return null; const s = (l.sta ||= h.net.stations.find((q) => q.name === 'Lisková zastávka')); return s && Math.hypot(s.x - p.x, s.z - p.z) < 300 ? { t: 'Na Predný Choč k rogalistom', f: () => this.letiet() } : null; }
  letiet() { return this.l.letiet(() => this.naStart(), 'Ideš na Predný Choč…'); }
  naStart() { this.miesta(); this.po = 0; const K = Math.cos(STRED[1] * Math.PI / 180) * 111320; return this.l.naMiesto(STRED[0] + (MOJE[0] - 1.6) / K, STRED[1] - (MOJE[1] - 2) / 111250, this.mx + 1, this.mz + 30); }
  /** panel chodca na štarte a po pristátí; true = ukazuje sa */
  pesi(p) {
    const { S, volby, touch, klaves, uid, zamknute } = this.h; if (!this.miesta()) return false; const D = Math.hypot(p.x - this.mx, p.z - this.mz), ok = S.run && p.on && !p.vo && !p.auto && !zamknute(), tu = ok && this.blizko && D < 90; if (!ok && !this.l.J) this.po = p.on && this.po; if (!tu && !(ok && this.po)) return false;
    const spat = S.cest ? [{ t: 'Späť na nástupište', f: () => p.naPeron() }] : [], L = { t: 'Na letisko Lisková', f: () => this.l.letiet() }; if (!tu) { if (Math.hypot(p.x - this.l.sx, p.z - this.l.sz) < 120) { this.po = 0; return false; } volby.ukaz('rogalo', { nadpis: 'Po prelete', text: '<b>Teraz:</b> Rogalo máš zbalené. Vyber si, kam pôjdeš.', volby: [{ t: 'Znova na Predný Choč', main: 1, f: () => this.letiet() }, L, ...spat] }); return true; }
    if (!this.l.moj()) { volby.ukaz('rogalo', { nadpis: 'Predný Choč', text: uid && !this.l.misie.D ? 'Overujem, či je letisko Lisková tvoje…' : 'Odtiaľto štartujú závesné rogalá. Lietať môžeš, keď si v časti Moje impérium kúpiš letisko Lisková.', volby: [L, ...spat] }); return true; }
    const T = this.L ? Math.hypot(p.x - this.L.t.G.position.x, p.z - this.L.t.G.position.z) : 99, pri = D < 3.6, S0 = this.leta(), rada = T < 3 ? '<br><b>Rada:</b> Rozbehni sa naplno a nezastavuj. Stúpavý prúd hľadaj nad skalami pod štartom.' : ''; volby.ukaz('rogalo', { nadpis: 'Predný Choč, 1 180 m n. m.', text: `<b>Teraz:</b> ${pri ? `Zapni sa do rogala ${touch ? 'tlačidlom dole' : 'klávesom ' + klaves('ukon')} a štartuj.` : `Choď k svojmu rogalu na čistine, je ${km(Math.max(10, D))} od teba.`}${S0 ? '' : ' Stúpavé prúdy sú teraz slabé alebo žiadne, bude to krátky zlet do doliny.'}${rada}`, volby: [{ t: 'Štartovať', main: 1, f: () => this.sadni() }, L, ...spat] }); return true;
  }
  // ------------------------------------------------------------ každý snímok
  krok(dt) {
    if (!this.miesta()) return; const { center, land, cas, scene } = this.h; if ((this.t -= dt) <= 0) {
      this.t = 0.9; const D = Math.hypot(center.x - this.sx, center.z - this.sz), je = D < 1500 && !!land.at(this.sx, this.sz) && !!land.at(this.sx, this.sz + 25) && !!land.at(this.sx, this.sz - 25); this.D = D; this.blizko = je; if (je && !this.O.length) this.postav(); else if (D > 2000 && this.O.length) this.zmaz(); const l = this.leta(); this.lt = l; if (je && D < 700 && l && !this.L) this.prides(); else if (this.L && (D > 900 || !l || !je)) this.odides();
      const uz = je && D < 900 && !this.l.J && this.l.moj(); if (uz) { this.stoj ||= new ZavesModel(scene, 0); const y = this.y(this.mx, this.mz); this.stoj.odlozene(this.mx, y, this.mz, Math.PI, 0.42); } else if (this.stoj) this.stoj.skry();
    }
    const T = cas(); if (this.L) { const t = T % 1e5; for (const q of [this.L.t, ...this.L.r.map((k) => k.o), ...this.L.p.map((k) => k.o)]) if (q.G.visible) q.G.userData.hyb(0, 0, t + q.id); } for (const d of [0, 1]) this.lietaj(d, T, dt);
  }
  skusT(d, T) { return terazLeti(d, T); }
  /** jeden let, d = 0 rogalo, 1 padák */
  lietaj(d, T, dt) {
    const { land, net, scene, center } = this.h, e = this.lt && Math.min(this.D ?? 1e9, Math.hypot(center.x - this.px, center.z - this.pz)) < 6500 ? terazLeti(d, T) : null, vz = !!e && e.t > -25; if (this.L) { const q = this.L[d ? 'p' : 'r'][0]; q.o.G.visible = !vz; if (d) q.m.visible = !vz; else q.m.G.visible = !vz; } if (!vz) { if (this.F[d]) { this.F[d].uprac(); this.F[d] = null; } return; }
    const M = (this.F[d] ||= d ? new PadakModel(scene, 0) : new ZavesModel(scene, 1)), l = dajLet(d), o = bod(l, Math.max(0, e.t), (this.B ||= {})), x = this.rx + o.x, z = this.rz + o.z; if (Math.hypot(x - center.x, z - center.z) > 7000) return M.skry(); const m = land.at(x, z), g = m ? m[0] : null, naz = e.t < l.od, dole = e.t > l.dol; let y = o.h - net.raw.h0; if (g !== null) { if (naz || dole) y = g; else { const k = stred((e.t - l.dol + 40) / 30, 0, 1); /* tesne pred dosadnutím podľa zeme pod letcom */ y = Math.max(g + 0.3, y + (g + o.h - HLP - y) * k); } } else if (naz) return M.skry();
    M.daj({ x, y, z, a: o.a, r: naz || dole ? 0 : o.r, p: 0, v: e.t < 0 || dole ? (dole ? o.v : 0) : o.v, let: !naz && !dole }, dt, g);
  }
}
