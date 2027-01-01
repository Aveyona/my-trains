// Predný Choč: štartovisko závesných rogál. V lete a za sucha sú na čistine rogalisti s trénerom klubu a traja paraglajdisti, občas niekto odštartuje a pristane na lúke letiska Lisková. Majiteľ letiska tu môže štartovať vlastným rogalom bez motora.
// Režim lietania: kto je na Choči alebo z neho letí, má leto, deň a južný vietor, ostatným sa počasie nemení. Let, vietor a stúpanie nad svahom sú v src/lietanie.js.
// Dráhy sú v src/choc-lety.js, stúpavé prúdy v src/stupaky.js, čistina bez stromov v src/modely/stavby/choc.js.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Let, km, stred, uhol } from './rogalo-let.js';
import { ROZBEH, STRED, PRISTATIE } from './choc-udaje.js';
import { ZavesModel, rozlozeny } from './zaves-model.js';
import { terazLeti, dajLet, bod } from './choc-lety.js';
import { sprievodca } from './modely/vagony/ludia.js';
import { HV } from './modely/vagony/materialy.js';
import { civil, menovka } from './spoluhraci.js';
import { planes } from './letisko-liskova.js';
import { odkial } from './vietor-let.js';
import { KRIDLO, krokKridla, naPristatie, priZemi, svah, vietor } from './lietanie.js';

const ODL = 0.4, BEH = 9.5, STROP_NM = 2600, MOJE = [3.5, -5]; // o koľko m/s nad najmenšiu rýchlosť krídla sa v My Planes odlepí (dá sa aj v bezvetrí); ako rýchlo pilot beží dolu svahom; najvyššie m n. m.; kde stojí rogalo hráča (východ a juh od stredu čistiny)
// ľudia na čistine: [východ, juh, otočenie, číslo podoby]; prvý v každej skupine odchádza lietať
const MENO_TR = 'Marcel Bukovy, tréner'; // skutočný tréner, s menom v hre súhlasil (31. 12. 2026). Len meno: žiadna podoba ani výroky, rady v paneli sú pravidlá hry.
const ROGALISTI = [[-13, -4, 2.6, 41], [12, -13, 3.3, 52], [5, 13, 3.0, 105], [-18, 2, 2.4, 116], [17, 19, 3.5, 127]], TRENER = [-3.5, -9, 3.4, 63], PARA = [[-13, 9, 2.9, 74], [15, 7, 3.4, 85], [-7, 21, 3.1, 96]];

/** vlastné rogalo hráča z hry My Planes: h.rogalo() vráti { letove, model(scene) } alebo nič, vtedy platí základné krídlo. letove sú vlastnosti podľa KRIDLO v lietanie.js, model má rozhranie ako ZavesModel. */
const moje = (h) => (h.rogalo && h.rogalo()) || null, mojModel = (h) => { const q = moje(h); return q && q.model ? q.model(h.scene) : new ZavesModel(h.scene, 0); };

/** let hráča bez motora: rozbeh dolu svahom, kĺzanie, stúpavé prúdy; ovláda sa prenášaním tela */
export class LetZ extends Let {
  constructor(l, T) { super(l, T); this.nazov = 'Závesné rogalo'; this.y0 = T.y; this.max = -1e9; this.tP = 0; this.dl = 11; this.juh = !this.h.pocasieHry; /* stály južný vietor Choča; v My Planes fúka podľa zvoleného počasia */ }
  model() { const q = moje(this.h); this.kridlo = { ...KRIDLO, ...(q && q.letove) }; this.kol = !!(q && q.kolieska); return mojModel(this.h); }
  zvukZap() { const { snd } = this.h, c = snd.c; if (!c || !snd.out) return; const N = c.sampleRate * 2, B = c.createBuffer(1, N, c.sampleRate), D = B.getChannelData(0); for (let i = 0; i < N; i++) D[i] = Math.random() * 2 - 1; const o = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); o.buffer = B; o.loop = true; f.type = 'bandpass'; f.frequency.value = 400; f.Q.value = 0.7; g.gain.value = 0; o.connect(f); f.connect(g); g.connect(snd.out); o.start(); this.Z = { c, o, f, g }; }
  zvukVyp() { const Z = this.Z; this.Z = null; if (!Z || Z.c.state === 'closed') return; Z.g.gain.setTargetAtTime(0, Z.c.currentTime, 0.15); Z.o.stop(Z.c.currentTime + 1); setTimeout(() => Z.g.disconnect(), 1200); }
  /** vietor v závese a pípanie variometra: čím rýchlejšie stúpa, tým vyššie a častejšie */
  zvuk() {
    const { snd } = this.h; if (snd.c && (!this.Z || this.Z.c !== snd.c)) { this.Z = null; this.zvukZap(); } const Z = this.Z; if (!Z) return; const t = Z.c.currentTime, k = stred(this.T.v / 18, 0, 1); Z.f.frequency.setTargetAtTime(250 + 700 * k, t, 0.2); Z.g.gain.setTargetAtTime((this.let ? 0.02 + 0.1 * k * k : 0) * (snd.rad ? 0.35 : 1), t, 0.2);
    if (this.let && this.vs > 0.3 && this.cas > this.tP) { this.tP = this.cas + stred(0.75 - this.vs * 0.13, 0.22, 0.75); snd.beep(620 + 130 * this.vs, 0.09, 0.05); }
  }
  poZemi(dt, f, r, g) {
    const T = this.T, s = Math.sin(T.a), k = Math.cos(T.a), svah = ((this.zem(T.x - s * 5, T.z - k * 5) ?? g) - g) / 5, dolu = svah < -0.12, vm = svah > 0.1 ? 2 : dolu ? 9.5 : 5.5; this.dolu = dolu; if (T.brucho) { T.v = Math.max(0, T.v + Math.min(-0.4, -0.9 - 6 * svah) * dt - (f < -0.2 ? 3 * dt : 0)); if (T.v < 0.3) T.brucho = T.v = 0; /* dojazd po kolieskach na hrazde, potom pilot vstane */ } else if (this.pristal && T.v > 0.3 && f <= 0) T.v = Math.max(0, T.v - 4 * dt); else if (f > 0) T.v += stred(vm - T.v, -4 * dt, 3.2 * dt * f); else T.v = Math.max(0, T.v - 5 * dt);
    T.a -= r * dt * 1.1; const d = T.v * dt, x = T.x - s * d, z = T.z - k * d, w = d ? this.zle(x - s * 1.2, z - k * 1.2) : ''; if (w && w !== 'svah' && !this.zle(T.x, T.z).replace('svah', '')) { if (T.v > 1) this.h.toast({ voda: 'Ďalej je voda, otoč sa.', dom: 'Pred tebou je budova, otoč sa.', kolaj: 'Cez koľaje s rogalom neprejdeš.', les: 'Ďalej je les, otoč sa.' }[w]); T.v = 0; } else { T.x = x; T.z = z; this.km += d; }
    T.y = this.zem(T.x, T.z) ?? g; T.p += ((T.brucho ? stred(Math.atan(svah) * 1.4, -0.6, 0.6) : stred(Math.atan(svah) * 0.5 + 0.12, -0.3, 0.3)) - T.p) * Math.min(1, dt * 5); T.r += (-T.r) * Math.min(1, dt * 5); this.vz = this.vs = 0; const pro = this.protiVetru(0); if (T.v > 4 && T.v + pro > this.kridlo.vmin + (this.juh ? 1.9 : ODL) && dolu && f > 0) { this.let = 1; this.pristal = 0; this.tV = this.cas; if (!this.vzlet) this.plat(); this.vzlet = 1; this.vz = -0.2; T.v += pro; }
  }
  /** po prvom odlepení zaplatí vyvezenie; kľúč letu zaručí, že sa strhne len raz, aj keď sa správa zopakuje */
  cenaLetu() { return this.l.majitel() ? 0 : this.l.choc.cena(); }
  async plat() {
    const { l, h } = this; if (!this.cenaLetu()) return; const k = Math.random().toString(36).slice(2, 12).padEnd(8, '0');
    for (let i = 0; i < 4; i++) try { if (i) await new Promise((r) => setTimeout(r, 3000 * i)); const r = await h.api({ akcia: 'vyvoz', k, ...this.platba }); if (r.profil) { h.profil(r.profil); if (l.misie.D) l.misie.D.eur = r.profil.peniaze; } if (r.eur) h.toast(`${r.za || 'Vyvezenie na Predný Choč'}: zaplatil si ${r.eur} €.`); return; } catch (e) { if (/nemáš dosť/.test(e.message || '')) { l.misie.tN = 0; if (l.J === this) this.spat('Na štart nemáš dosť peňazí, nič sa ti nestrhlo.', 'bad'); return; } }
  }
  w() { return this.l.choc.vetrik(); }
  /** o koľko m/s fúka krídlu proti nosu */
  protiVetru(H) { const w = this.w(), T = this.T; const q = this.vetry(H, T.y - H, this.juh); return q ? q.w[0] * Math.sin(T.a) + q.w[1] * Math.cos(T.a) : (w[0] * Math.sin(T.a) + w[1] * Math.cos(T.a)) * priZemi(H); }
  /** kĺzanie: hore = pritiahnuť hrazdu a zrýchliť, dole = odtlačiť a spomaliť, do strán = preniesť telo */
  vzduch(dt, f, r, g) {
    const T = this.T; T.lezi = this.kol && f >= -0.2; /* na kolieska sa dosadá poležiačky */ const { land, net } = this.h, H = T.y - g, od = this.cas - this.tV, D = this.odLetiska(); if (D > 20000) this.dom = 1; else if (D < 19000) this.dom = 0; if (this.dom) { const u = uhol(this.kLetisku() - T.a); if (Math.abs(u) > 0.15) r = u > 0 ? -1 : 1; }
    const q = this.vetry(H, g, this.juh), w = q ? q.w : this.w(); this.vt = w; this.sv = q ? q.up : svah((x, z) => this.zem(x, z), T.x, T.y, T.z, w); /* prúdenie okolo kopcov z výpočtu, kým sa nenačíta, jednoduchý odhad podľa svahu */ this.up = this.sv + this.l.stup.vz(T.x, T.y, T.z); if (f < -0.2 && H < 35) this.up = Math.min(this.up, 0.2) - (H > 4 ? 1.3 : 0); /* nízko nad zemou odtlačená hrazda zruší vztlak, inak by vietor nad svahom nedovolil pristáť */ const c0 = this.l.choc, P = f < -0.2 && od > 12 ? naPristatie(T, { x: c0.sx, z: c0.sz, y: this.zem(c0.sx, c0.sz) ?? 1e9, r: 28, drz: !!this.pom }, (x, z) => this.zem(x, z), (x, z, R) => this.stromy(x, z, R), w) : null; this.pom = P; if (P && !P.dnu && Math.abs(r) < 0.5) r = P.r; if (P && P.dnu) T.v = Math.max(6, T.v - 3 * dt); T.vz = this.vz; this.km += krokKridla(T, dt, { kridlo: this.kridlo, f, r, up: this.up, w: P && P.dnu ? [0, 0] : w, H: P && P.dnu ? 1 : H, ...(q ? { k: 1 } : {}) }); if (P) { const k = Math.min(1, dt * 4), n = this.vz + (P.vz - this.vz) * k; T.y += (n - T.vz) * dt; T.vz = n; } /* s brzdou nad čistinou hra pomôže dosadnúť */
    const nm = T.y + net.raw.h0; if (nm > STROP_NM && T.vz > 0) T.vz = 0; this.vz = T.vz; this.vs = (this.vs || 0) + (this.vz - (this.vs || 0)) * Math.min(1, dt * 2); this.max = Math.max(this.max, nm);
    const z = this.zem(T.x, T.z) ?? g, m = land.at(T.x, T.z), h = T.y - z; if (od < 5) { if (h < 0.4) T.y = z + 0.4; return; } if (!P && this.zrazka(od)) return; /* pri pomoci s pristátím vedie let ponad koruny hra */ if (m && m[3] > 120 && h < 4 && !(P && P.dnu)) return void this.nudzove('les'); const c = this.l.choc, u = h < 9 && (h < 0.4 || land.vDome(T.x, T.z, 1)) ? this.zle(T.x, T.z) : ''; if (u && !(u === 'svah' && Math.hypot(T.x - c.sx, T.z - c.sz) < 45)) return void this.nudzove(u); // na čistinu na Choči sa dá pristáť do svahu
    if (h <= 0.05) { T.y = z; T.v = Math.max(0, T.v - Math.max(0, this.protiVetru(0))); this.let = 0; this.pristal = 1; T.brucho = this.kol && f >= -0.2 && T.v > 1.5 ? 1 : 0; /* kto neodtlačí hrazdu, dosadne na brucho */ this.h.snd.hit(0.2, 90); this.h.toast(`${T.brucho ? 'Pristál si na kolieskach!' : 'Pristál si!'} ${this.suhrn()}`, 'ok'); }
  }
  suhrn() { const m = Math.max(1, Math.round((this.cas - this.tV) / 60)); return `Letel si ${m} min a ${km(this.km)}, najvyššie ${Math.round(this.max)} m n. m.`; }
  nudzove(w, kam = 'na Predný Choč') { this.naraz = w; const t = { voda: 'Pod tebou bola voda', dom: 'Priletel si príliš nízko k budove', kolaj: 'Na koľajach sa pristávať nedá', les: 'Letel si príliš nízko nad lesom', strom: 'Zachytil si krídlom o strom', rogalo: 'Zrazil si sa s iným rogalom', svah: 'Svah bol príliš strmý' }[w]; this.h.snd.hit(0.4, 70); this.spat(`${t}, bolo to núdzové pristátie. Nič sa ti nestalo, záchranári ťa odviezli späť ${kam}.`, 'bad'); }
  async spat(t, c = 'ok', kam = () => this.l.choc.naStart()) { if (this.caka) return; this.caka = 1; const { l, h } = this; l.koniec(); try { await kam(); h.toast(t, c); } catch { h.toast('Miesto sa nepodarilo načítať, skús to znova.', 'bad'); } }
  von() { const T = this.T, { toast } = this.h; if (this.caka) return; if (this.let) return toast('Vystúpiť môžeš, až keď pristaneš.'); if (T.v > 0.6) return toast('Rogalo odložíš, až keď zastaneš.'); const p = this.h.peso(), y = this.zem(T.x, T.z) ?? T.y, l = this.l, let2 = this.vzlet; l.koniec(); l.choc.po = let2 ? 1 : 0; Object.assign(p, { x: T.x, y, z: T.z, oko: y, vy: 0, px: T.x, pz: T.z, tri: null, L: [], dk: 0.8, pa: T.a }); this.h.look.pitch = p.tretia ? -0.08 : 0; toast(let2 ? 'Rogalo si zbalil do vaku.' : 'Rogalo si odložil na jeho miesto.'); }
  popis() { return ['Závesné rogalo', this.let ? '' : this.T.v < 0.6 ? 'Odložiť rogalo' : '']; }
  teraz() {
    const { touch } = this.h, h = touch ? 'kruh vľavo hore' : 'W', d = touch ? 'kruh dole' : 'S', b = touch ? 'kruhom do strán' : 'A a D'; if (this.nac) return 'Pripravuje sa krajina…'; if (this.dom) return 'Ďalej od letiska sa letieť nedá, rogalo sa samo otáča späť.';
    if (this.T.brucho) return `Rogalo sa kotúľa po kolieskach. ${d[0].toUpperCase() + d.slice(1)} brzdí.`; if (!this.let) return this.pristal ? (this.T.v > 0.6 ? 'Dobehni a zastav.' : 'Si na zemi. Odlož rogalo alebo sa vráť na štart.') : this.dolu === false ? `Otoč sa ${b} dolu svahom, na rovine sa rogalo bez motora neodlepí.` : `Drž ${h} a rozbehni sa dolu svahom. Krídlo ťa proti vetru samo zdvihne.`;
    if (this.pom) return `Pristávaš na Choči. Stále drž ${d}, rogalo dosadne samo.`; { const c = this.l.choc, T = this.T, D = Math.hypot(T.x - c.sx, T.z - c.sz); if (this.cas - this.tV > 25 && D < 260 && T.y - c.y(c.sx, c.sz) < 60 && Math.abs(uhol(this.k(c.sx, c.sz) - T.a)) < 0.7) return `Pred tebou je čistina na Choči. Ak chceš pristáť, mier na ňu a drž ${d}.`; }
    if (this.cas - this.tV < 12) return `Letíš! ${b} zatáčaš, ${h} zrýchli, ${d} spomalí. Mier od svahu nad dolinu.`; if (this.ag < 30 && this.vz < 0) return `Pristávaš. Vyrovnaj let a tesne nad zemou drž ${d}, rogalo mäkko dosadne.${this.kol ? ' Bez brzdenia dosadne na kolieska a dokotúľa sa.' : ''}`; if (this.pri) return `Pozor, ${km(this.pri)} od teba letí iné rogalo. Vyhni sa mu ${b}.`; if (this.sv > 0.9 && this.sv >= this.up) return `Vietor ťa nesie nad svahom. Lietaj popri hrebeni sem a tam, otáčaj sa vždy ${b} od svahu.`; if (this.up > 0.9) return `Si v stúpavom prúde. Krúž v ňom ${b}, kým stúpaš.`;
    return `Rogalo pomaly klesá. Výšku získaš nad južnými svahmi, kde fúka vietor hore, alebo v stúpavom prúde, prezradia ho ${touch ? 'krúžiace vtáky' : 'krúžiace vtáky a biele kopy'}.`;
  }
  panel() {
    super.panel(); if (this.caka) return; const C = { t: 'Na štart', f: () => this.spat('Si späť na Prednom Choči.') }, L = { t: 'Na letisko', f: () => this.spat('Si na letisku Lisková.', 'ok', () => this.l.naLetisko('liskova')) }, R = { t: 'Rádio', f: () => this.h.radio() }; this.h.volby.ukaz('auto', { nadpis: 'Závesné rogalo', text: '<b>Teraz:</b> ' + this.teraz(), volby: this.tlacidla ? this.tlacidla() : [...(this.let || this.T.v > 0.6 ? [] : [{ t: this.pristal ? 'Zbaliť rogalo' : 'Odložiť rogalo', f: () => this.von() }]), C, L, R] });
  }
}

export class Choc {
  /** l = LetiskoLiskova */
  constructor(l) { this.l = l; this.h = l.h; this.t = 0; this.blizko = false; this.O = []; this.F = null; this.npc = null; this.po = 0; this.rez = this.tam = false; /* tam = hráč je na Choči alebo odtiaľ letí, rez = k tomu leto a južný vietor */ }
  miesta() { const { net } = this.h; if (!net.raw) return false; if (this.raw === net.raw) return true; this.raw = net.raw; /* nový počiatok krajiny */ this.zmaz(); this.odides(); this.blizko = false; this.D = 1e9; this.t = 0; const X = ([lo, la]) => [net.X(lo * 1e7), net.Z(la * 1e7)]; [this.sx, this.sz] = X(STRED); [this.rx, this.rz] = X(ROZBEH); [this.px, this.pz] = X(PRISTATIE); this.mx = this.sx + MOJE[0]; this.mz = this.sz + MOJE[1]; return true; }
  /** lieta sa len v lete, cez deň a za sucha */
  leta() { const { rok, poc, E } = this.h, a = (poc && poc()) || {}; return !!rok && rok() === 'leto' && (a.dazd || 0) < 0.08 && (a.sneh || 0) < 0.05 && (E ? E() : 40) > 9; }
  /** režim lietania zapne alebo vypne: leto a vietor z juhu len pre tohto hráča */
  leto(v) { if (this.tam === !!v) return; this.tam = !!v; this.rez = this.tam && !this.h.pocasieHry; /* v My Planes si počasie vyberá hráč */ if (this.h.letny) this.h.letny(v ? [0, -6] : null); this.t = 0; }
  /** vietor na Choči [východ, juh] v m/s */
  vetrik() { if (this.rez) return vietor(this.h.cas() % 1e5); const q = this.h.pocasieHry && this.vietorStart(); return (q && q.w) || (this.h.vietor && this.h.vietor()) || [0, 0]; }
  /** vietor na štarte pre pilota, dá sa volať aj z menu bez načítanej krajiny: { w [východ, juh] m/s alebo null, kým nie je známy, text „vietor S 5 m/s“, ok = dá sa odlepiť, dovod }; v My Trains je vždy južný */
  vietorStart() {
    if (!this.h.pocasieHry) { const w = vietor(this.h.cas() % 1e5); return { w, text: odkial(w), ok: true, dovod: '' }; } const n = performance.now(); if (this.vS && n - this.tS < 1000) return this.vS; this.tS = n;
    const w = this.l.vetry.vo(STRED[0], STRED[1], 1180), q = moje(this.h), chyba = { ...KRIDLO, ...(q && q.letove) }.vmin + ODL - BEH; if (!w) return (this.vS = { w: null, text: 'vietor sa zisťuje', ok: true, dovod: '' });
    const ok = -w[1] * 0.4 > chyba + 0.05, text = odkial(w); return (this.vS = { w, text, ok, dovod: ok ? '' : w[1] > 0.5 ? `Na Prednom Choči je dnes ${text}, teda do chrbta. Štartuje sa na juh a rogalo sa neodlepí.` : `Na Prednom Choči je ${text}. S týmto rogalom treba silnejší vietor z juhu, aby sa odlepilo.` });
  }
  y(x, z) { return this.h.land.y(x, z); }
  // ------------------------------------------------------------ čistina
  /** lavičky s výhľadom na dolinu sú tu celý rok */
  postav() {
    const b = new Builder(), D = 0x8a6a45, y0 = this.y(this.sx, this.sz); for (const [u, v, a] of [[-10, -17, 0.1], [9, -21, -0.15], [17, -4, -0.3]]) { const x = this.sx + u, z = this.sz + v, c = Math.cos(a), s = Math.sin(a), y = this.y(x, z) - y0; const P = (i, j) => [u + i * c + j * s, v - i * s + j * c]; for (const i of [-0.7, 0.7]) { const [X, Z] = P(i, 0); b.box(X, y, Z, 0.12, 0.9, 0.34, 0x6a4f33, a); const [X1, Z1] = P(i, -0.2); b.box(X1, y + 0.45, Z1, 0.1, 0.95, 0.07, 0x6a4f33, a); } for (const j of [-0.12, 0.04, 0.2]) { const [X, Z] = P(0, j); b.box(X, y + 0.47, Z, 1.9, 0.05, 0.13, D, a); } for (const h of [0.68, 0.86]) { const [X, Z] = P(0, -0.24); b.box(X, y + h, Z, 1.9, 0.13, 0.04, D, a); } }
    const m = new THREE.Mesh(b.build(), (this.mat ||= new THREE.MeshLambertMaterial({ vertexColors: true }))); m.castShadow = m.receiveShadow = true; m.position.set(this.sx, y0, this.sz); this.h.scene.add(m); this.O.push(m); this.stuzka();
  }
  /** stožiar so stužkou, ktorá ukazuje, kam fúka vietor */
  stuzka() {
    const b = new Builder(), x = this.sx + 8.5, z = this.sz - 6; b.rod([0, -0.3, 0], [0, 4.6, 0], 0.035, 0xe8e8e4, 8); b.rod([0, 0, 0], [0, 0.35, 0], 0.16, 0x9a968c, 9); b.rod([0, 4.6, 0], [0, 4.7, 0], 0.06, 0xc4231d, 8); const m = new THREE.Mesh(b.build(), this.mat), N = 14, g = new THREE.BufferGeometry(), I = []; m.castShadow = true; m.position.set(x, this.y(x, z), z);
    for (let i = 0; i < N; i++) I.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((N + 1) * 6), 3)); g.setIndex(I); const s = new THREE.Mesh(g, (this.smat ||= new THREE.MeshBasicMaterial({ color: 0xff5a1f, side: THREE.DoubleSide }))); s.frustumCulled = false; s.position.set(x, m.position.y + 4.5, z); this.st = { s, N }; for (const o of [m, s]) { this.h.scene.add(o); this.O.push(o); }
  }
  vlaj(t) {
    const { s, N } = this.st, w = this.vetrik(), V = Math.hypot(...w), P = s.geometry.attributes.position, D = 2.4 / N, sk = stred(1.35 - V * 0.2, 0.08, 1.35); let a = Math.atan2(w[0], w[1]), x = 0, y = 0, z = 0; for (let i = 0; i <= N; i++) { const h = 0.13 * (1 - i / N * 0.55); P.setXYZ(2 * i, x, y + h, z); P.setXYZ(2 * i + 1, x, y - h, z); const c = i / N, b = a + 0.5 * c * Math.sin(t * (3 + V * 0.5) - i * 0.75), e = sk + 0.12 * c * Math.sin(t * 5.3 - i * 0.6); x += Math.sin(b) * Math.cos(e) * D; z += Math.cos(b) * Math.cos(e) * D; y -= Math.sin(e) * D; } P.needsUpdate = true;
  }
  zmaz() { this.st = null; for (const o of this.O) { this.h.scene.remove(o); o.geometry.dispose(); } this.O = []; }
  osoba([u, v, a, id], o = {}) { const x = this.sx + u, z = this.sz + v, G = sprievodca(HV, { ...civil(id), prazdne: 1, ...o }); G.traverse((q) => { if (q.isMesh) q.castShadow = true; }); G.position.set(x, this.y(x, z), z); G.rotation.y = a; this.h.scene.add(G); return { G, id, u, v }; }
  /** rogalisti, tréner klubu a traja paraglajdisti */
  prides() {
    const { scene } = this.h; this.L = { r: ROGALISTI.map((q, i) => { const m = new ZavesModel(scene, i + 1), x = this.sx + q[0] + 3.4, z = this.sz + q[1] + 1.5; m.odlozene(x, this.y(x, z), z, Math.PI + (i ? 0.25 : -0.2), 0.42); return { o: this.osoba(q), m }; }), t: this.osoba(TRENER, { hore: 0xd8d23a }), p: PARA.map((q, i) => { const m = rozlozeny(i, this.sx + q[0], this.sz + q[1] - 2.6, 0.1 * (i - 1), (x, z) => this.y(x, z)); m.receiveShadow = true; scene.add(m); return { o: this.osoba(q), m }; }) }; const n = menovka(MENO_TR, 30); n.position.y = 1.98; this.L.t.G.add(n); this.L.meno = n;
  }
  odides() { const L = this.L, { scene } = this.h; if (!L) return; this.L = null; L.meno.removeFromParent(); L.meno.material.map.dispose(); L.meno.material.dispose(); const pre = (o) => { scene.remove(o.G); o.G.traverse((q) => { if (q.geometry) q.geometry.dispose(); }); }; pre(L.t); for (const q of L.r) { pre(q.o); q.m.uprac(); } for (const q of L.p) { pre(q.o); scene.remove(q.m); q.m.geometry.dispose(); } }
  // ------------------------------------------------------------ hráč
  /** cena vyvezenia v €: v My Planes platí, kto nevlastní letisko Lisková; 0 = zadarmo, null = ešte nevieme */
  cena() { const D = this.l.misie.D; return !D ? null : D.ma ? 0 : D.vyvoz || 0; }
  /** poplatok pre menu My Planes v € */
  get poplatok() { const D = this.l.misie.D; return D && D.vyvoz ? D.vyvoz : 50; }
  /** smie hráč štartovať? majiteľ letiska vždy, v My Planes každý, kto má na vyvezenie */
  smie() { const D = this.l.misie.D; return this.l.majitel() || (planes() && !!this.h.uid && !!D && D.eur >= this.cena()); }
  pri(x, z, y) { const p = this.h.peso(); if (!this.blizko || this.l.J || !this.smie() || !p.on || p.vo || this.h.zamknute() || Math.hypot(x - this.mx, z - this.mz) > 3.6 || Math.abs(this.y(x, z) - y) > 3) return null; return { meno: 'Závesné rogalo', co: 'Zapnúť sa a štartovať', vojdi: () => this.sadni() }; }
  sadni() { const { l, h } = this, p = h.peso(), { look, online, toast, touch } = h; if (l.J || !this.smie() || !p.on || p.vo) return null; this.leto(true); if (this.stoj) this.stoj.skry(); l.nechane = null; this.po = 0; l.pan = 0; h.volby.ukaz('rogalo', null); l.J = p.auto = new LetZ(l, { x: this.mx, z: this.mz, y: this.y(this.mx, this.mz), a: Math.PI, v: 0, p: 0, r: 0 }); look.yaw = Math.PI; look.pitch = -0.13; h.zmena(); if (online()) online().skor(); toast(touch ? 'Kruh vľavo hore = rozbeh a rýchlejšie, dole = pomalšie, do strán = zatáčanie.' : 'W = rozbeh a rýchlejšie, S = pomalšie, A a D = zatáčanie, C = pohľad.'); return l.J; }
  /** zo stanice Lisková zastávka: pozrieť sa na Choč môže každý prihlásený hráč, aj bez letiska */
  tlacidlo() { const { l, h } = this, p = h.peso(); if (l.J || !h.uid || !this.miesta() || !p.on || p.vo || p.auto) return null; const s = (l.sta ||= h.net.stations.find((q) => q.name === 'Lisková zastávka')); return s && Math.hypot(s.x - p.x, s.z - p.z) < 300 ? { t: 'Na Predný Choč k rogalistom', f: () => this.letiet() } : null; }
  async letiet() {
    if (planes() && this.h.uid) { await this.l.misie.nacitaj(); if (!this.smie() && this.cena()) return this.h.toast(`Vyvezenie na Predný Choč stojí ${this.cena()} € a toľko na účte nemáš.`, 'bad'); }
    const v = this.h.pocasieHry ? this.vietorStart() : null; await this.l.letiet(() => this.naStart(), v && v.w ? `Ideš na Predný Choč, je tam ${v.text}…` : 'Ideš na Predný Choč…'); const k = v && this.vietorStart(); if (k && !k.ok) this.h.toast(k.dovod, 'bad');
  }
  async naStart() { this.l.nastav('liskova'); this.miesta(); this.po = 0; const K = Math.cos(STRED[1] * Math.PI / 180) * 111320; this.ide = 1; this.leto(true); try { await this.l.naMiesto(STRED[0] + (MOJE[0] - 1.6) / K, STRED[1] - (MOJE[1] - 2) / 111250, () => [this.mx + 1, this.mz + 30]); } finally { this.ide = 0; } }
  /** panel chodca na štarte a po pristátí; true = ukazuje sa */
  pesi(p) {
    const { S, volby, touch, klaves, uid, zamknute } = this.h; if (!this.miesta()) return false; const D = Math.hypot(p.x - this.mx, p.z - this.mz), ok = S.run && p.on && !p.vo && !p.auto && !zamknute(), tu = ok && this.blizko && D < 90; if (!ok && !this.l.J) this.po = p.on && this.po; if (!tu && !(ok && this.po)) return false;
    const spat = S.cest ? [{ t: 'Späť na nástupište', f: () => { this.leto(false); p.naPeron(); } }] : [], L = { t: 'Na letisko Lisková', f: () => this.l.letiet() }; if (!tu) { if (Math.hypot(p.x - this.l.sx, p.z - this.l.sz) < 120) { this.po = 0; return false; } volby.ukaz('rogalo', { nadpis: 'Po prelete', text: '<b>Teraz:</b> Rogalo máš zbalené. Vyber si, kam pôjdeš.', volby: [{ t: 'Znova na Predný Choč', main: 1, f: () => this.letiet() }, L, ...spat] }); return true; }
    const cena = this.cena(); if (!this.smie()) { volby.ukaz('rogalo', { nadpis: 'Predný Choč', text: planes() ? (!uid ? 'Lietať môžeš po prihlásení.' : cena === null ? 'Pripravujem štart…' : `Vyvezenie na Predný Choč stojí ${cena} € a toľko na účte nemáš. Zarobíš si v My Trains.`) : uid && !this.l.misie.D ? 'Overujem, či je letisko Lisková tvoje…' : 'Odtiaľto štartujú závesné rogalá. Lietať môžeš, keď si v časti Moje impérium kúpiš letisko Lisková.', volby: [L, ...spat] }); return true; }
    const T = this.L ? Math.hypot(p.x - this.L.t.G.position.x, p.z - this.L.t.G.position.z) : 99, pri = D < 3.6, rada = T < 3 ? '<br><b>Rada:</b> Rozbehni sa naplno a nezastavuj. Vietor fúka z juhu a nad svahom ťa ponesie.' : '', vS = this.h.pocasieHry ? this.vietorStart() : null; volby.ukaz('rogalo', { nadpis: 'Predný Choč, 1 180 m n. m.', text: `<b>Teraz:</b> ${pri ? `Zapni sa do rogala ${touch ? 'tlačidlom dole' : 'klávesom ' + klaves('ukon')} a štartuj.` : `Choď k svojmu rogalu na čistine, je ${km(Math.max(10, D))} od teba.`}${vS ? ` Teraz je tu <b>${vS.text}</b>, ukazuje to aj stužka.${cena ? ` Vyvezenie stojí ${cena} €, zaplatíš ho až po odlepení.` : ''}${vS.ok ? '' : `<br><b>Pozor:</b> ${vS.dovod}`}` : ` Vietor ukazuje stužka na stožiari.${cena ? ` Vyvezenie stojí ${cena} €, zaplatíš ho až po odlepení.` : ''}${rada}`}`, volby: [{ t: 'Štartovať', main: 1, f: () => this.sadni() }, L, ...spat] }); return true;
  }
  // ------------------------------------------------------------ každý snímok
  krok(dt) {
    if (!this.miesta()) return; const { center, land, cas, scene } = this.h; if ((this.t -= dt) <= 0) {
      this.t = 0.9; const D = Math.hypot(center.x - this.sx, center.z - this.sz), p = this.h.peso(); if (this.tam && !this.ide && !(this.l.J instanceof LetZ) && (!this.h.S.run || !p.on || (D > 2500 && (p.vo || p.auto)))) this.leto(false); const je = D < 1500 && !!land.at(this.sx, this.sz) && !!land.at(this.sx, this.sz + 25) && !!land.at(this.sx, this.sz - 25); this.D = D; this.blizko = je; if (je && !this.O.length) this.postav(); else if (D > 2000 && this.O.length) this.zmaz(); const l = this.rez || this.leta(); this.lt = l; if (je && D < 700 && l && !this.L) this.prides(); else if (this.L && (D > 900 || !l || !je)) this.odides();
      const uz = je && D < 900 && !this.l.J && this.smie(); if (uz) { this.stoj ||= mojModel(this.h); const y = this.y(this.mx, this.mz); this.stoj.odlozene(this.mx, y, this.mz, Math.PI, 0.42); } else if (this.stoj) { this.stoj.uprac(); this.stoj = null; } /* nabudúce môže mať hráč iné rogalo z hangára */
    }
    const T = cas(); if (this.L) { const t = T % 1e5; for (const q of [this.L.t, ...this.L.r.map((k) => k.o), ...this.L.p.map((k) => k.o)]) if (q.G.visible) q.G.userData.hyb(0, 0, t + q.id); } if (this.st && this.D < 400) this.vlaj(T % 1e5); this.lietaj(T, dt);
  }
  /** rogalista, ktorý krúži nad Chočom, pristane na čistine a znova odštartuje; dráha ide zo spoločného času, preto ho všetci vidia rovnako */
  lietaj(T, dt) {
    const { land, net, scene, center } = this.h, e = this.lt && (this.D ?? 1e9) < 6500 ? terazLeti(T) : null; this.npc = null; if (this.L) { const q = this.L.r[0]; q.o.G.visible = q.m.G.visible = !e; } if (!e) { if (this.F) { this.F.uprac(); this.F = null; } return; }
    const M = (this.F ||= new ZavesModel(scene, 1)), l = dajLet(), o = bod(l, Math.max(0, e.t), (this.B ||= {})), x = this.rx + o.x, z = this.rz + o.z; if (Math.hypot(x - center.x, z - center.z) > 7000) return M.skry(); const m = land.at(x, z), g = m ? m[0] : null, naz = e.t < l.od, dole = e.t > l.dol; let y = o.h - net.raw.h0; if (naz || dole) { if (g === null) return M.skry(); y = g; } else if (g !== null) y = Math.max(y, g + Math.min(22, (e.t - l.od) * 1.2, (l.dol - e.t) * 0.9)); /* nikdy nie do stromov, k zemi len pri štarte a pristátí */
    const q = { x, y, z, a: o.a, r: naz || dole ? 0 : o.r, p: 0, v: o.v, let: !naz && !dole }; M.daj(q, dt, g); if (q.let) this.npc = q;
  }
}
