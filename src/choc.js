// Štartoviská závesných rogál: Predný Choč a v My Planes aj ďalšie zo src/startoviska.js; naraz je zapnuté len najbližšie. Predný Choč: V lete a za sucha sú na čistine rogalisti s trénerom klubu a traja paraglajdisti, občas niekto odštartuje a pristane na lúke letiska Lisková. Majiteľ letiska tu môže štartovať vlastným rogalom bez motora.
// Režim lietania: kto je na Choči alebo z neho letí, má leto, deň a južný vietor, ostatným sa počasie nemení. Let, vietor a stúpanie nad svahom sú v src/lietanie.js.
// Dráhy sú v src/choc-lety.js, stúpavé prúdy v src/stupaky.js, čistina bez stromov v src/modely/stavby/choc.js.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Let, km, stred, uhol } from './rogalo-let.js';
import { LetZvuk } from './let-zvuk.js';
import { PRISTATIE } from './choc-udaje.js';
import { STARTY, eura, naStranu, proti, smerStartu } from './startoviska.js';
import { ZavesModel } from './zaves-model.js';
import { rozlozenyPadak, FARBY_PADAK } from './padak-model.js';
import { PADAKY } from './planes/padaky.js';
import { terazLeti, dajLet, bod } from './choc-lety.js';
import { sprievodca } from './modely/vagony/ludia.js';
import { HV } from './modely/vagony/materialy.js';
import { civil, menovka } from './spoluhraci.js';
import { planes } from './letisko-liskova.js';
import { odkial } from './vietor-let.js';
import { KRIDLO, krokKridla, dosadnutie, naPristatie, priZemi, svah, vietor } from './lietanie.js';
import { havaria, tvrde } from './let-havaria.js';

const ODL = 0.4, CHRBAT = -2, STROP_NM = 2600; // o koľko m/s nad najmenšiu rýchlosť krídla sa v My Planes odlepí (dá sa aj v bezvetrí); najsilnejší vietor do chrbta pri zemi, s ktorým sa ešte odlepí; najvyššie m n. m.
// ľudia na čistine: [východ, juh, otočenie, číslo podoby]; prvý v každej skupine odchádza lietať
const MENO_TR = 'Marcel Bukovy, tréner'; // skutočný tréner, s menom v hre súhlasil (31. 12. 2026). Len meno: žiadna podoba ani výroky, rady v paneli sú pravidlá hry.
const ROGALISTI = [[-13, -4, 2.6, 41], [12, -13, 3.3, 52], [5, 13, 3.0, 105], [-18, 2, 2.4, 116], [17, 19, 3.5, 127]], TRENER = [-3.5, -9, 3.4, 63], PARA = [[-13, 9, 2.9, 74], [15, 7, 3.4, 85], [-7, 21, 3.1, 96]];

/** vlastné rogalo hráča z hry My Planes: h.rogalo() vráti { letove, model(scene) } alebo nič, vtedy platí základné krídlo. letove sú vlastnosti podľa KRIDLO v lietanie.js, model má rozhranie ako ZavesModel. */
const HORE = new THREE.Vector3(0, 1, 0);
const moje = (h) => (h.rogalo && h.rogalo()) || null, mojModel = (h) => { const q = moje(h); return q && q.model ? q.model(h.scene) : new ZavesModel(h.scene, 0); };

/** trieda letu: stroj môže priniesť vlastnú nadstavbu na LetZ (padákový klzák, src/padak-let.js) ako q.let = (LetZ) => trieda */
const TRIEDY = new Map(), trieda = (h) => { const q = moje(h); if (!q || !q.let) return LetZ; if (!TRIEDY.has(q.let)) TRIEDY.set(q.let, q.let(LetZ)); return TRIEDY.get(q.let); };

/** let hráča bez motora: rozbeh dolu svahom, kĺzanie, stúpavé prúdy; ovláda sa prenášaním tela */
export class LetZ extends Let {
  get M() { return STARTY[this.miesto] || this.l.choc.M; }
  constructor(l, T) { super(l, T); this.nazov = 'Závesné rogalo'; this.y0 = T.y; this.max = -1e9; this.tP = 0; this.dl = 11; this.miesto = l.choc.id; /* odkiaľ štartoval */ this.juh = !this.h.pocasieHry; /* stály južný vietor Choča; v My Planes fúka podľa zvoleného počasia */ }
  model() { const q = moje(this.h); this.kridlo = { ...KRIDLO, ...(q && q.letove) }; this.kol = !!(q && q.kolieska); const m = mojModel(this.h); if (m && m.trieda >= 4 && this.kridlo.vg === undefined) this.kridlo.vg = 1; /* výkonné krídla majú napínanie plachty */ this.skolske = !!m && m.trieda === 1; return m; }
  /** napínanie plachty na výkonnom krídle: voľná, napoly, napnutá. Napnutá letí rýchlejšie a ďalej, ale horšie zatáča. */
  vgPrepni() { if (!this.kridlo.vg || this.caka) return; this.vg = ((this.vg || 0) + 0.5) % 1.5; this.h.toast(['Plachta je povolená: krídlo ľahko zatáča.', 'Plachta je napnutá napoly.', 'Plachta je napnutá: krídlo letí rýchlejšie a ďalej, zatáča ťažšie. Pred pristátím ju povoľ.'][this.vg * 2]); this.panel(); }
  vgTlacidlo() { return this.kridlo.vg ? [{ t: ['Napnúť plachtu', 'Napnúť plachtu viac', 'Povoliť plachtu'][(this.vg || 0) * 2] + (this.h.touch ? '' : ` (${this.h.klaves('rev')})`), f: () => this.vgPrepni() }] : []; }
  /** vietor, plachta, laná, variometer, kroky a dosadnutie: src/let-zvuk.js */
  zvukZap() { this.Z = new LetZvuk(this.h.snd, { vario: this.skolske ? 0 : 1 /* školské rogalo variometer nemá */, beh: 1 }); }
  zvuk() { if (this.Z) this.Z.krok({ v: this.T.v, let: this.let, vs: this.vs, r: this.T.r, brucho: this.T.brucho }); }
  /** o koľko m/s fúka krídlu z ľavej strany (kladné = zľava, dvíha ľavé krídlo) */
  bocny() { const w = this.w(), T = this.T, q = this.vetry(0, T.y, this.juh), c = Math.cos(T.a), s = Math.sin(T.a); return q ? q.w[0] * c - q.w[1] * s : (w[0] * c - w[1] * s) * priZemi(0); }
  /** nepodarený štart: pilot ostane na zemi na mieste, nič neplatí a o chvíľu to skúsi znova */
  pad(t) { const T = this.T; T.v = 0; this.zd = this.nk = 0; this.tPad = this.cas + 1.5; this.h.snd.hit(0.25, 80); this.h.toast(t, 'bad'); }
  /** štart krok za krokom: držaním vpred pilot zdvihne rogalo na ramená (1 s), bočný vietor mu nakláňa krídlo a do strán ho vyrovnáva, potom beží a krídlo postupne preberá váhu. Naklonené krídlo v rozbehu zachytí o zem, kto prestane bežať s nesúcim krídlom, spadne. Vráti silu vpred pre rozbeh. */
  rozbeh(dt, f, r) {
    const T = this.T; if (this.pristal || T.brucho || this.cakam || this.V) { T.start = this.cakam ? { zd: 0, nes: 0, nk: 0 } /* kým sa zisťuje vietor, rogalo ostáva opreté */ : null; this.zd = 0; return f; } if (this.cas < (this.tPad || 0)) f = Math.min(f, 0);
    if (f > 0) this.zd = Math.min(1, (this.zd || 0) + dt); else if (T.v < 0.3) this.zd = Math.max(0, (this.zd || 0) - 2 * dt); const zd = this.zd || 0, b = zd > 0.3 ? this.bocny() : 0, ciel = zd > 0.3 ? stred(b * 0.05, -0.4, 0.4) + 0.02 * Math.sin(this.cas * 1.3) + r * 0.5 : 0; this.nk = (this.nk || 0) + (ciel - (this.nk || 0)) * Math.min(1, dt * 1.5);
    const nes = stred(((T.v + this.protiVetru(0)) / (this.kridlo.vmin + (this.juh ? 1.9 : ODL))) ** 2, 0, 1) * (zd >= 1 ? 1 : 0); this.nes = nes; T.start = { zd, nes, nk: this.nk }; if (zd >= 1) T.a -= this.nk * 0.6 * dt * Math.min(1, T.v / 6); /* naklonené krídlo ťahá do strany */
    if (T.v > 4 && Math.abs(this.nk) > 0.3) { this.pad(`Krídlo sa naklonilo a ${this.nk > 0 ? 'pravým' : 'ľavým'} koncom zachytilo o zem. Nabudúce ho pred rozbehom vyrovnaj.`); return 0; }
    if (zd >= 1 && f > -0.2 && f <= 0 && nes > 0.6 && T.v > 5) { this.pad('Prestal si bežať, keď ťa krídlo už nieslo, a spadol si. Pri rozbehu nepoľavuj, zastaviť sa dá brzdou.'); return 0; }
    return zd < 1 ? Math.min(f, 0) : f;
  }
  poZemi(dt, f, r, g) {
    const T = this.T; this.cakam = this.cakaVietor(dt); if (this.cakam) f = Math.min(f, 0); f = this.rozbeh(dt, f, r); if ((this.zd || 0) > 0.3) r = 0; /* s rogalom na ramenách sa do strán vyrovnáva krídlo */ const s = Math.sin(T.a), k = Math.cos(T.a), svah = ((this.zem(T.x - s * 5, T.z - k * 5) ?? g) - g) / 5, vsade = this.M.smer === null && this.l.choc.id === this.miesto && Math.hypot(T.x - this.l.choc.sx, T.z - this.l.choc.sz) < 90, dolu = svah < (vsade ? 0.06 : -0.12) /* z holého vrcholu sa dá rozbehnúť aj po rovine */, vm = svah > 0.1 ? 2 : dolu ? Math.max(9.5, this.kridlo.vmin + 2.5 - Math.max(0, this.protiVetru(0))) /* pri bezvetrí treba bežať rýchlejšie */ : 5.5; this.dolu = dolu; if (dolu && f > 0 && T.v > 9 && this.cas - (this.tZad ?? -99) > 12 && this.protiVetru(0) < CHRBAT) { this.tZad = this.cas; this.h.toast('Vietor fúka zozadu, s ním sa neodlepíš.' + (vsade ? ' Otoč sa proti vetru.' : '')); } if (T.brucho) { T.v = Math.max(0, T.v + Math.min(-0.4, -0.9 - 6 * svah) * dt - (f < -0.2 ? 3 * dt : 0)); if (T.v < 0.3) T.brucho = T.v = 0; /* dojazd po kolieskach na hrazde, potom pilot vstane */ } else if (this.pristal && T.v > 0.3 && f <= 0) T.v = Math.max(0, T.v - 4 * dt); else if (f > 0) T.v += stred(vm - T.v, -4 * dt, 3.2 * dt * f); else T.v = Math.max(0, T.v - 5 * dt);
    T.a -= r * dt * 1.1; const d = T.v * dt, x = T.x - s * d, z = T.z - k * d, w = d ? this.zle(x - s * 1.2, z - k * 1.2) : ''; if (w && w !== 'svah' && !this.zle(T.x, T.z).replace('svah', '')) { if (T.v > 1) this.h.toast({ voda: 'Ďalej je voda, otoč sa.', dom: 'Pred tebou je budova, otoč sa.', kolaj: 'Cez koľaje s rogalom neprejdeš.', les: 'Ďalej je les, otoč sa.' }[w]); T.v = 0; } else { T.x = x; T.z = z; this.km += d; }
    T.y = this.zem(T.x, T.z) ?? g; T.p += ((T.brucho ? stred(Math.atan(svah) * 1.4, -0.6, 0.6) : stred(Math.atan(svah) * 0.5 + 0.12, -0.3, 0.3)) - T.p) * Math.min(1, dt * 5); T.r += ((T.start ? this.nk || 0 : 0) - T.r) * Math.min(1, dt * 5); /* kým sa čaká na vietor, náklon ešte nie je známy */ this.vz = this.vs = 0; const pro = this.protiVetru(0); if (T.v > 4 && T.v + pro > this.kridlo.vmin + (this.juh ? 1.9 : ODL) && dolu && f > 0) { this.let = 1; this.pristal = 0; this.tV = this.cas; if (!this.vzlet) this.plat(); this.vzlet = 1; this.vz = -0.2; T.v += pro; T.start = null; }
  }
  /** po prvom odlepení zaplatí vyvezenie; kľúč letu zaručí, že sa strhne len raz, aj keď sa správa zopakuje */
  cenaLetu() { return this.l.choc.cena(this.miesto); }
  get platba() { return { m: this.miesto, ...this.kdeSom() }; }
  /** poloha pri odlepení: server podľa nej určí, z ktorého štartoviska sa platí */
  kdeSom() { const r = this.h.net.raw, T = this.T; return { lo: +(r.lon + T.x / r.kx).toFixed(5), la: +(r.lat - T.z / r.ky).toFixed(5) }; }
  async plat() {
    const { l, h } = this; if (!this.cenaLetu()) return; const k = Math.random().toString(36).slice(2, 12).padEnd(8, '0'), P = this.platba; /* poloha z chvíle odlepenia, opakovaná správa ju nemení */
    for (let i = 0; i < 4; i++) try { if (i) await new Promise((r) => setTimeout(r, 3000 * i)); const r = await h.api({ akcia: 'vyvoz', k, ...P }); if (r.profil) { h.profil(r.profil); if (l.misie.D) l.misie.D.eur = r.profil.peniaze; } if (r.eur) h.toast(`${r.za || 'Vyvezenie ' + this.M.kam}: zaplatil si ${eura(r.eur)}.`); return; } catch (e) { if (/nemáš dosť/.test(e.message || '')) { l.misie.tN = 0; if (l.J === this) this.spat('Na štart nemáš dosť peňazí, nič sa ti nestrhlo.', 'bad'); return; } }
  }
  w() { return this.ticho ? [0, 0] : this.l.choc.vetrik(); }
  vetry(H, zem, juh) { return this.ticho ? { w: [0, 0], up: 0 } : super.vetry(H, zem, juh); }
  /** v My Planes sa so štartom chvíľu počká, kým hra vietor pozná: inak by pilot odštartoval, zaplatil a až potom zistil, že fúka do chrbta a za kopcom vzduch klesá. Keď údaje neprídu do 8 s, celý let je v bezvetrí. */
  cakaVietor(dt) { if (this.ticho || this.vzlet || !this.h.pocasieHry) return false; if (this.l.choc.vietorStart(this.miesto).w) { this.znamy = 1; return false; } if (this.znamy) return false; this.tCak = (this.tCak || 0) + dt; if (this.tCak > 8) { this.ticho = 1; return false; } return true; }
  /** o koľko m/s fúka krídlu proti nosu */
  protiVetru(H) { const w = this.w(), T = this.T; const q = this.vetry(H, T.y - H, this.juh); return q ? q.w[0] * Math.sin(T.a) + q.w[1] * Math.cos(T.a) : (w[0] * Math.sin(T.a) + w[1] * Math.cos(T.a)) * priZemi(H); }
  /** kĺzanie: hore = pritiahnuť hrazdu a zrýchliť, dole = odtlačiť a spomaliť, do strán = preniesť telo */
  vzduch(dt, f, r, g) {
    const T = this.T, vz0 = this.vz || 0; T.vg = this.vg || 0; T.lezi = this.kol && f >= -0.2; /* na kolieska sa dosadá poležiačky */ const { land, net } = this.h, H = T.y - g, od = this.cas - this.tV, D = this.odLetiska(), lo = net.raw.lon + T.x / net.raw.kx, la = net.raw.lat - T.z / net.raw.ky; /* lieta sa po celom Slovensku, späť otočí až hranica mapy */ this.dom = lo < 16.85 || lo > 22.55 || la < 47.74 || la > 49.6 ? 1 : 0; if (this.dom) { const u = uhol(this.kLetisku() - T.a); if (Math.abs(u) > 0.15) r = u > 0 ? -1 : 1; }
    const q = this.vetry(H, g, this.juh), w = q ? q.w : this.w(); this.vt = w; this.sv = q ? q.up : svah((x, z) => this.zem(x, z), T.x, T.y, T.z, w); /* prúdenie okolo kopcov z výpočtu, kým sa nenačíta, jednoduchý odhad podľa svahu */ this.up = this.sv + this.l.stup.vz(T.x, T.y, T.z); if (f < -0.2 && H < 35) this.up = Math.min(this.up, 0.2) - (H > 4 ? 1.3 : 0); /* nízko nad zemou odtlačená hrazda zruší vztlak, inak by vietor nad svahom nedovolil pristáť */ const c0 = this.l.choc, P = f < -0.2 && od > 12 ? naPristatie(T, { x: c0.sx, z: c0.sz, y: this.zem(c0.sx, c0.sz) ?? 1e9, r: 28, drz: !!this.pom }, (x, z) => this.zem(x, z), (x, z, R) => this.stromy(x, z, R), w) : null; this.pom = P; if (P && !P.dnu && Math.abs(r) < 0.5) r = P.r; if (P && P.dnu) T.v = Math.max(6, T.v - 3 * dt); if (f < -0.5) { if (this.H0 === undefined || this.H0 === null) this.H0 = H; } else if (f > -0.2) this.H0 = null; /* v akej výške pilot odtlačil hrazdu */ T.vz = this.vz; this.km += krokKridla(T, dt, { kridlo: this.kridlo, f, r, up: this.up, vg: this.vg || 0, od, pad: !P, w: P && P.dnu ? [0, 0] : w, H: P && P.dnu ? 1 : H, ...(q ? { k: 1 } : {}) }); if (P) { const k = Math.min(1, dt * 4), n = this.vz + (P.vz - this.vz) * k; T.y += (n - T.vz) * dt; T.vz = n; } /* s brzdou nad čistinou hra pomôže dosadnúť */
    const nm = T.y + net.raw.h0; if (nm > STROP_NM && T.vz > 0) T.vz = 0; this.vz = T.vz; this.vs = (this.vs || 0) + (this.vz - (this.vs || 0)) * Math.min(1, dt * 2); this.max = Math.max(this.max, nm);
    const z = this.zem(T.x, T.z) ?? g, m = land.at(T.x, T.z), h = T.y - z; if (od < (this.M.smer === null ? 26 : 5)) { const d = this.M.smer === null ? stred(od * 0.6, 0.4, 9) : 0.4; /* z plochého vrcholu ponad kosodrevinu */ if (h < d) T.y = z + d; return; } if (!P && this.zrazka(od)) return; /* pri pomoci s pristátím vedie let ponad koruny hra */ if (m && m[3] > 120 && h < 4 && !(P && P.dnu)) return void this.nudzove('les'); const c = this.l.choc, u = h < 9 && (h < 0.4 || land.vDome(T.x, T.z, 1)) ? this.zle(T.x, T.z) : ''; if (u && !(u === 'svah' && Math.hypot(T.x - c.sx, T.z - c.sz) < 45)) return void this.nudzove(u); // na čistinu na Choči sa dá pristáť do svahu
    if (h <= 0.05) {
      T.y = z; T.v = Math.max(0, T.v - Math.max(0, this.protiVetru(0))); const D = P && P.dnu ? { druh: 'makke', preco: '', sila: 0 } : this.dosadni(f, Math.min(vz0, this.vz)), PRECO = { skoro: 'Hrazdu si odtlačil privysoko a krídlo prepadlo.', neskoro: 'Hrazdu si neodtlačil a priletel si rýchlo.', rychlo: 'Priletel si príliš rýchlo.', zvislo: 'Klesal si príliš prudko.' }[D.preco] || ''; this.dosad = D; T.pad = T.pt = 0;
      if (D.druh === 'pad' || D.druh === 'tvrde') { this.h.snd.hit(D.druh === 'pad' ? 0.9 : 0.5, 70); if (D.druh === 'pad' ? havaria(this, 'zem', this.M.kam) : tvrde(this, f, this.M.kam)) return; /* zlomené rúrky a následky: src/let-havaria.js */ if (D.druh === 'pad') return void this.spat(`Dopadol si tvrdo na zem. ${PRECO} Záchranári ťa odviezli späť ${this.M.kam}.`, 'bad'); }
      this.let = 0; this.pristal = 1; T.brucho = D.druh === 'brucho' ? 1 : 0; /* kto neodtlačí hrazdu, dosadne na brucho */ if (D.druh === 'tvrde') { T.v = 0; this.h.toast(`Tvrdé pristátie! ${PRECO} ${this.suhrn()}`, 'bad'); } else { this.h.snd.hit(0.2, 90); this.h.toast(`${T.brucho ? this.naKolese || 'Pristál si na kolieskach!' : D.druh === 'makke' ? 'Pristál si mäkko na nohy!' : 'Pristál si, ale musíš dobehnúť. ' + PRECO} ${this.suhrn()}`, 'ok'); }
    }
  }
  /** ako dopadlo dosadnutie: { druh: 'makke' | 'dobeh' | 'brucho' | 'tvrde' | 'pad', preco, sila }; stroj s podvozkom si to počíta po svojom */
  dosadni(f, vz) { return dosadnutie(this.T, { f, H0: this.H0 ?? null, vzem: this.T.v, vz, kolieska: this.kol }); }
  suhrn() { const m = Math.max(1, Math.round((this.cas - this.tV) / 60)); return `Letel si ${m} min a ${km(this.km)}, najvyššie ${Math.round(this.max)} m n. m.`; }
  nudzove(w, kam = this.M.kam) { if (havaria(this, w, kam)) return; this.naraz = w; const t = { voda: 'Pod tebou bola voda', dom: 'Priletel si príliš nízko k budove', kolaj: 'Na koľajach sa pristávať nedá', les: 'Letel si príliš nízko nad lesom', strom: 'Zachytil si krídlom o strom', rogalo: 'Zrazil si sa s iným rogalom', svah: 'Svah bol príliš strmý' }[w]; this.h.snd.hit(0.4, 70); this.spat(`${t}, bolo to núdzové pristátie. Nič sa ti nestalo, záchranári ťa odviezli späť ${kam}.`, 'bad'); }
  async spat(t, c = 'ok', kam = () => this.l.choc.naStart(this.miesto)) { if (this.caka) return; this.caka = 1; const { l, h } = this; l.koniec(); try { await kam(); h.toast(t, c); } catch { h.toast('Miesto sa nepodarilo načítať, skús to znova.', 'bad'); } }
  von() { const T = this.T, { toast } = this.h; if (this.caka) return; if (this.let) return toast('Vystúpiť môžeš, až keď pristaneš.'); if (T.v > 0.6) return toast('Rogalo odložíš, až keď zastaneš.'); const p = this.h.peso(), y = this.zem(T.x, T.z) ?? T.y, l = this.l, let2 = this.vzlet; l.koniec(); l.choc.po = let2 ? 1 : 0; l.choc.zoS = this.miesto; Object.assign(p, { x: T.x, y, z: T.z, oko: y, vy: 0, px: T.x, pz: T.z, tri: null, L: [], dk: 0.8, pa: T.a }); this.h.look.pitch = p.tretia ? -0.08 : 0; toast(let2 ? 'Rogalo si zbalil do vaku.' : 'Rogalo si odložil na jeho miesto.'); }
  popis() { return ['Závesné rogalo', this.let ? '' : this.T.v < 0.6 ? 'Odložiť rogalo' : '']; }
  /** návod na štart podľa toho, čo pilot práve robí */
  rada(h, d, b) {
    const zd = this.zd || 0, nk = this.nk || 0, kam = (nk > 0 ? 'doprava' : 'doľava'), cim = this.h.touch ? `kruhom ${nk > 0 ? 'doľava' : 'doprava'}` : nk > 0 ? 'A' : 'D'; if (this.cas < (this.tPad || 0)) return 'Vstávaš a dvíhaš rogalo. O chvíľu to skús znova.';
    if (zd <= 0) return `1. Otoč sa ${b} dolu svahom a proti vetru. 2. Drž ${h}: zdvihneš rogalo na ramená a rozbehneš sa.`; if (Math.abs(nk) > 0.12) return `Krídlo sa nakláňa ${kam}, vyrovnaj ho ${cim}!${zd < 1 ? '' : ' Inak zachytí o zem.'}`;
    if (zd < 1) return `Dvíhaš rogalo na ramená. Krídlo drž rovno ${b}.`; return `Bež a ${h} nepúšťaj! Krídlo už nesie ${Math.round((this.nes || 0) * 100)} % váhy. Zastaviť sa dá len brzdou ${d}.`;
  }
  teraz() {
    const { touch } = this.h, h = touch ? 'kruh vľavo hore' : 'W', d = touch ? 'kruh dole' : 'S', b = touch ? 'kruhom do strán' : 'A a D'; if (this.nac) return 'Pripravuje sa krajina…'; if (this.dom) return 'Tu sa mapa končí, rogalo sa samo otáča späť.';
    if (this.cakam) return 'Vietor sa ešte zisťuje, o chvíľu môžeš štartovať.'; if (this.T.brucho) return `Rogalo sa kotúľa po kolieskach. ${d[0].toUpperCase() + d.slice(1)} brzdí.`; if (!this.let) return this.pristal ? (this.T.v > 0.6 ? 'Dobehni a zastav.' : 'Si na zemi. Odlož rogalo alebo sa vráť na štart.') : this.dolu === false ? `Otoč sa ${b} dolu svahom, na rovine sa rogalo bez motora neodlepí.` : this.rada(h, d, b);
    if (this.T.pad) return `Krídlo prepadlo! Pusti ${d} a nechaj ho nabrať rýchlosť.`; if ((this.T.pt || 0) > 0.4) return `Letíš príliš pomaly, krídlo sa chveje. Pusti ${d}, inak prepadne.`;
    if ((this.turb || 0) > 0.5) return `Rotor! Si v závetrí za kopcom, vzduch je tu rozbitý. Leť preč, najlepšie ${b} späť na náveternú stranu.`;
    if (this.pom) return `Pristávaš ${this.l.choc.M.kde}. Stále drž ${d}, rogalo dosadne samo.`; { const c = this.l.choc, T = this.T, D = Math.hypot(T.x - c.sx, T.z - c.sz); if (this.cas - this.tV > 25 && D < 260 && T.y - c.y(c.sx, c.sz) < 60 && Math.abs(uhol(this.k(c.sx, c.sz) - T.a)) < 0.7) return `Pred tebou je štartovisko ${this.l.choc.M.kde}. Ak chceš pristáť, mier na ňu a drž ${d}.`; }
    if (this.cas - this.tV < 12) return `Letíš! ${b} zatáčaš, ${h} zrýchli, ${d} spomalí. Mier od svahu nad dolinu.`; if (this.ag < 30 && this.vz < 0) return `Pristávaš. Leť rovno a ${d} stlač až asi 2 m nad zemou, rogalo mäkko dosadne. Skôr nie, krídlo by prepadlo.${this.kol ? ' Bez brzdenia dosadne na kolieska a dokotúľa sa.' : ''}`; if (this.pri) return `Pozor, ${km(this.pri)} od teba letí iné rogalo. Vyhni sa mu ${b}.`; if (this.sv > 0.9 && this.sv >= this.up) return `Vietor ťa nesie nad svahom. Lietaj popri hrebeni sem a tam, otáčaj sa vždy ${b} od svahu.`; if (this.up > 0.9) return `Si v stúpavom prúde. Krúž v ňom ${b}, kým stúpaš.`;
    return `Rogalo pomaly klesá. Výšku získaš nad svahmi, kde fúka vietor hore, alebo v stúpavom prúde, prezradia ho ${touch ? 'krúžiace vtáky' : 'krúžiace vtáky a biele kopy'}.`;
  }
  panel() {
    super.panel(); if (this.caka) return; const C = { t: 'Na štart', f: () => this.spat(`Si späť ${this.M.kde}.`) }, L = { t: 'Na letisko', f: () => this.spat('Si na letisku Lisková.', 'ok', () => this.l.naLetisko('liskova')) }, R = { t: 'Rádio', f: () => this.h.radio() }; this.h.volby.ukaz('auto', { nadpis: this.nazov || 'Závesné rogalo', text: '<b>Teraz:</b> ' + this.teraz(), volby: this.tlacidla ? this.tlacidla() : [...(this.let || this.T.v > 0.6 ? [] : [{ t: this.pristal ? 'Zbaliť rogalo' : 'Odložiť rogalo', f: () => this.von() }]), ...this.l.dymTlacidlo(), ...this.vgTlacidlo(), C, L, R] });
  }
}

export class Choc {
  /** l = LetiskoLiskova */
  constructor(l) { this.id = 'choc'; this.l = l; this.h = l.h; this.t = 0; this.blizko = false; this.O = []; this.F = null; this.npc = null; this.po = 0; this.rez = this.tam = false; /* tam = hráč je na Choči alebo odtiaľ letí, rez = k tomu leto a južný vietor */ }
  get M() { return STARTY[this.id]; }
  /** štartoviská pre menu: cena v € pre tohto hráča, null = ešte nevieme */
  get miesta_() { return (planes() ? Object.values(STARTY) : [STARTY.choc]).map((M) => ({ id: M.id, n: M.n, nm: M.nm, cena: this.cena(M.id) })); }
  nastav(id) { if (this.id === id || !STARTY[id]) return; this.id = id; this.raw = null; if (this.stoj) { this.stoj.uprac(); this.stoj = null; } if (this.F) { this.F.uprac(); this.F = null; } this.npc = null; this.vS = null; this.miesta(); }
  /** v My Planes zapne štartovisko, ktoré je najbližšie pri kamere */
  najblizsie() { if (!planes() || this.ide) return; const { net, center } = this.h; let n = null, D = 1e9; for (const M of Object.values(STARTY)) { const d = Math.hypot(net.X(M.stred[0] * 1e7) - center.x, net.Z(M.stred[1] * 1e7) - center.z) + (M.id === this.id ? 0 : 300); if (d < D) { D = d; n = M; } } if (n && D < 7000) this.nastav(n.id); }
  miesta() { const { net } = this.h; if (!net.raw) return false; if (this.raw === net.raw) return true; this.raw = net.raw; /* nový počiatok krajiny */ this.zmaz(); this.odides(); this.blizko = false; this.D = 1e9; this.t = 0; const X = ([lo, la]) => [net.X(lo * 1e7), net.Z(la * 1e7)]; [this.sx, this.sz] = X(this.M.stred); [this.rx, this.rz] = X(this.M.rozbeh); [this.px, this.pz] = X(PRISTATIE); this.mx = this.sx + this.M.moje[0]; this.mz = this.sz + this.M.moje[1]; return true; }
  /** lieta sa cez deň a za sucha, v My Trains len v lete */
  leta() { const { rok, poc, E } = this.h, a = (poc && poc()) || {}; return !!rok && (planes() || rok() === 'leto') && (a.dazd || 0) < 0.08 && (a.sneh || 0) < 0.05 && (E ? E() : 40) > 9; }
  /** režim lietania zapne alebo vypne: leto a vietor z juhu len pre tohto hráča */
  leto(v) { if (this.tam === !!v) return; this.tam = !!v; this.rez = this.tam && !this.h.pocasieHry; /* v My Planes si počasie vyberá hráč */ if (this.h.letny) this.h.letny(v ? [0, -6] : null); this.t = 0; }
  /** vietor na Choči [východ, juh] v m/s */
  vetrik() { if (this.rez) return vietor(this.h.cas() % 1e5); const q = this.h.pocasieHry && this.vietorStart(); return (q && q.w) || (this.h.vietor && this.h.vietor()) || [0, 0]; }
  /** vietor na štarte pre pilota, dá sa volať aj z menu bez načítanej krajiny: { w [východ, juh] m/s alebo null, kým nie je známy, text „vietor S 5 m/s“, ok = dá sa odlepiť, dovod }; v My Trains je vždy južný */
  vietorStart(id = this.id) {
    if (!this.h.pocasieHry) { const w = vietor(this.h.cas() % 1e5); return { w, text: odkial(w), ok: true, dovod: '' }; } const n = performance.now(), M = STARTY[id] || STARTY.choc, C = (this.vS ||= {})[M.id]; if (C && n - C.t < 1000) return C;
    const w = this.l.vetry.vo(M.stred[0], M.stred[1], M.nm); if (!w) return (this.vS[M.id] = { t: n, w: null, text: 'vietor sa zisťuje', ok: true, dovod: '' });
    const ok = proti(w, smerStartu(M, w)) * 0.4 > CHRBAT, text = odkial(w); return (this.vS[M.id] = { t: n, w, text, ok, dovod: ok ? '' : `${M.kde[0].toUpperCase() + M.kde.slice(1)} je teraz ${text}, teda do chrbta. Štartuje sa ${naStranu(M.smer)} a rogalo sa neodlepí.` });
  }
  y(x, z) { return this.h.land.y(x, z); }
  /** odložený stroj leží na svahu: nakloní sa podľa zeme pod sebou, inak by mal polovicu krídla v kopci */
  poloz(m, x, z, a, sk) { const e = 1.5, n = (this.nz ||= new THREE.Vector3()).set(this.y(x - e, z) - this.y(x + e, z), 2 * e, this.y(x, z - e) - this.y(x, z + e)).normalize(); m.odlozene(x, this.y(x, z), z, a, sk); m.G.quaternion.premultiply((this.nq ||= new THREE.Quaternion()).setFromUnitVectors(HORE, n)); }
  // ------------------------------------------------------------ čistina
  /** lavičky s výhľadom na dolinu sú tu celý rok */
  postav() {
    if (!this.M.lavicky) return this.M.stuzka ? this.stuzka() : undefined; const b = new Builder(), D = 0x8a6a45, y0 = this.y(this.sx, this.sz); for (const [u, v, a] of [[-10, -17, 0.1], [9, -21, -0.15], [17, -4, -0.3]]) { const x = this.sx + u, z = this.sz + v, c = Math.cos(a), s = Math.sin(a), y = this.y(x, z) - y0; const P = (i, j) => [u + i * c + j * s, v - i * s + j * c]; for (const i of [-0.7, 0.7]) { const [X, Z] = P(i, 0); b.box(X, y, Z, 0.12, 0.9, 0.34, 0x6a4f33, a); const [X1, Z1] = P(i, -0.2); b.box(X1, y + 0.45, Z1, 0.1, 0.95, 0.07, 0x6a4f33, a); } for (const j of [-0.12, 0.04, 0.2]) { const [X, Z] = P(0, j); b.box(X, y + 0.47, Z, 1.9, 0.05, 0.13, D, a); } for (const h of [0.68, 0.86]) { const [X, Z] = P(0, -0.24); b.box(X, y + h, Z, 1.9, 0.13, 0.04, D, a); } }
    const m = new THREE.Mesh(b.build(), (this.mat ||= new THREE.MeshLambertMaterial({ vertexColors: true }))); m.castShadow = m.receiveShadow = true; m.position.set(this.sx, y0, this.sz); this.h.scene.add(m); this.O.push(m); this.stuzka();
  }
  /** stožiar so stužkou, ktorá ukazuje, kam fúka vietor */
  stuzka() {
    const b = new Builder(), x = this.sx + 8.5, z = this.sz - 6 * this.M.zrk; this.mat ||= new THREE.MeshLambertMaterial({ vertexColors: true }); b.rod([0, -0.3, 0], [0, 4.6, 0], 0.035, 0xe8e8e4, 8); b.rod([0, 0, 0], [0, 0.35, 0], 0.16, 0x9a968c, 9); b.rod([0, 4.6, 0], [0, 4.7, 0], 0.06, 0xc4231d, 8); const m = new THREE.Mesh(b.build(), this.mat), N = 14, g = new THREE.BufferGeometry(), I = []; m.castShadow = true; m.position.set(x, this.y(x, z), z);
    for (let i = 0; i < N; i++) I.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((N + 1) * 6), 3)); g.setIndex(I); const s = new THREE.Mesh(g, (this.smat ||= new THREE.MeshBasicMaterial({ color: 0xff5a1f, side: THREE.DoubleSide }))); s.frustumCulled = false; s.position.set(x, m.position.y + 4.5, z); this.st = { s, N }; for (const o of [m, s]) { this.h.scene.add(o); this.O.push(o); }
  }
  vlaj(t) {
    const { s, N } = this.st, w = this.vetrik(), V = Math.hypot(...w), P = s.geometry.attributes.position, D = 2.4 / N, sk = stred(1.35 - V * 0.2, 0.08, 1.35); let a = Math.atan2(w[0], w[1]), x = 0, y = 0, z = 0; for (let i = 0; i <= N; i++) { const h = 0.13 * (1 - i / N * 0.55); P.setXYZ(2 * i, x, y + h, z); P.setXYZ(2 * i + 1, x, y - h, z); const c = i / N, b = a + 0.5 * c * Math.sin(t * (3 + V * 0.5) - i * 0.75), e = sk + 0.12 * c * Math.sin(t * 5.3 - i * 0.6); x += Math.sin(b) * Math.cos(e) * D; z += Math.cos(b) * Math.cos(e) * D; y -= Math.sin(e) * D; } P.needsUpdate = true;
  }
  zmaz() { this.st = null; for (const o of this.O) { this.h.scene.remove(o); o.geometry.dispose(); } this.O = []; }
  osoba([u, v, a, id], o = {}) { if (this.M.zrk < 0) { v = -v; a = Math.PI - a; } const x = this.sx + u, z = this.sz + v, G = sprievodca(HV, { ...civil(id), prazdne: 1, ...o }); G.traverse((q) => { if (q.isMesh) q.castShadow = true; }); G.position.set(x, this.y(x, z), z); G.rotation.y = a; this.h.scene.add(G); return { G, id, u, v }; }
  /** rogalisti, tréner klubu a traja paraglajdisti */
  prides() {
    const { scene } = this.h, { zrk, smer, trener } = this.M; this.L = { r: ROGALISTI.map((q, i) => { const m = new ZavesModel(scene, i + 1), x = this.sx + q[0] + 3.4, z = this.sz + (q[1] + 1.5) * zrk; this.poloz(m, x, z, smer + (i ? 0.25 : -0.2), 0.42); return { o: this.osoba(q), m }; }), p: [] }; if (!trener) return; Object.assign(this.L, { t: this.osoba(TRENER, { hore: 0xd8d23a }), p: PARA.map((q, i) => { const cx = this.sx + q[0], cz = this.sz + q[1] - 2.6, a = Math.PI + 0.1 * (i - 1), ox = cx - Math.sin(a) * 6.5, oz = cz - Math.cos(a) * 6.5, oy = this.y(ox, oz); return { o: this.osoba(q), m: rozlozenyPadak(scene, FARBY_PADAK[i], ox, oy, oz, a, (this.y(cx, cz) - oy) / 6.5, PADAKY[i]) }; }) /* skutočná plachta so šnúrami zo src/padak-model.js, leží tam, kde predtým jednoduchá */ }); const n = menovka(MENO_TR, 30); n.position.y = 1.98; this.L.t.G.add(n); this.L.meno = n;
  }
  odides() { const L = this.L, { scene } = this.h; if (!L) return; this.L = null; if (L.meno) { L.meno.removeFromParent(); L.meno.material.map.dispose(); L.meno.material.dispose(); } const pre = (o) => { scene.remove(o.G); o.G.traverse((q) => { if (q.geometry) q.geometry.dispose(); }); }; if (L.t) pre(L.t); for (const q of L.r) { pre(q.o); q.m.uprac(); } for (const q of L.p) { pre(q.o); q.m.uprac(); } }
  // ------------------------------------------------------------ hráč
  /** cena vyvezenia v €: v My Planes platí, kto nevlastní letisko Lisková, na Veľký Choč každý; 0 = zadarmo, null = ešte nevieme */
  cena(id = this.id) { const D = this.l.misie.D; if (this.l.sam()) return 0; return !D ? null : D.ma && STARTY[id].lisk ? 0 : (D.starty && D.starty[id]) ?? (id === 'choc' ? D.vyvoz || 0 : null); }
  /** poplatok pre menu My Planes v € */
  get poplatok() { const D = this.l.misie.D; return D && D.vyvoz ? D.vyvoz : 50; }
  /** smie hráč štartovať? majiteľ letiska vždy, v My Planes každý, kto má na vyvezenie */
  smie(id = this.id) { const D = this.l.misie.D, c = this.cena(id); return this.l.sam() || (this.l.majitel() && !!STARTY[id].lisk) || (planes() && !!this.h.uid && !!D && c !== null && D.eur >= c); }
  pri(x, z, y) { const p = this.h.peso(); if (!this.blizko || this.l.J || !this.smie() || !p.on || p.vo || this.h.zamknute() || Math.hypot(x - this.mx, z - this.mz) > 6 || Math.abs(this.y(x, z) - y) > 3) return null; return { meno: 'Závesné rogalo', co: 'Zapnúť sa a štartovať', vojdi: () => this.sadni() }; }
  /** kam sa štartuje, na holom vrchole proti vetru */
  smerS() { return smerStartu(this.M, this.M.smer === null ? this.vetrik() : null); }
  sadni() { const { l, h } = this, p = h.peso(), { look, online, toast, touch } = h; if (l.J || !this.smie() || !p.on || p.vo) return null; this.leto(true); const a = this.smerS(); if (this.stoj) this.stoj.skry(); l.nechane = null; this.po = 0; l.pan = 0; h.volby.ukaz('rogalo', null); l.J = p.auto = new (trieda(h))(l, { x: this.mx, z: this.mz, y: this.y(this.mx, this.mz), a, v: 0, p: 0, r: 0 }); look.yaw = a; look.pitch = -0.13; h.zmena(); if (online()) online().skor(); toast(touch ? 'Kruh vľavo hore = rozbeh a rýchlejšie, dole = pomalšie, do strán = zatáčanie.' : 'W = rozbeh a rýchlejšie, S = pomalšie, A a D = zatáčanie, C = pohľad.'); return l.J; }
  /** zo stanice Lisková zastávka: pozrieť sa na Choč môže každý prihlásený hráč, aj bez letiska */
  tlacidlo() { if (planes()) return null; const { l, h } = this, p = h.peso(); if (l.J || !h.uid || !this.miesta() || !p.on || p.vo || p.auto) return null; const s = (l.sta ||= h.net.stations.find((q) => q.name === 'Lisková zastávka')); return s && Math.hypot(s.x - p.x, s.z - p.z) < 300 ? { t: 'Na Predný Choč k rogalistom', f: () => this.letiet() } : null; }
  async letiet(id = 'choc') {
    if (!planes() || !STARTY[id]) id = 'choc'; const M = STARTY[id]; if (planes() && this.h.uid) { await this.l.misie.nacitaj(); if (!this.smie(id) && this.cena(id)) return this.h.toast(`Vyvezenie ${M.kam} stojí ${eura(this.cena(id))} a toľko na účte nemáš.`, 'bad'); }
    const v = this.h.pocasieHry ? this.vietorStart(id) : null; await this.l.letiet(() => this.naStart(id), `Ideš ${M.kam}${v && v.w ? ', je tam ' + v.text : ''}…`); const k = v && this.vietorStart(id); if (k && !k.ok) this.h.toast(k.dovod, 'bad');
  }
  async naStart(id = 'choc') { this.l.nastav('liskova'); this.nastav(id); this.miesta(); this.po = 0; const { stred: P, moje: O } = this.M, K = Math.cos(P[1] * Math.PI / 180) * 111320, a = this.smerS(), s = Math.sin(a), c = Math.cos(a); this.ide = 1; this.leto(true); try { await this.l.naMiesto(P[0] + (O[0] - 1.6 + 5 * s) / K, P[1] - (O[1] + 5 * c) / 111250 /* päť metrov za rogalom, bližšie by stál v plachte */, () => [this.mx + 1 - 30 * s, this.mz - 30 * c]); } finally { this.ide = 0; } }
  /** panel chodca na štarte a po pristátí; true = ukazuje sa */
  pesi(p) {
    const { S, volby, touch, klaves, uid, zamknute } = this.h; if (!this.miesta()) return false; const D = Math.hypot(p.x - this.mx, p.z - this.mz), ok = S.run && p.on && !p.vo && !p.auto && !zamknute(), tu = ok && this.blizko && D < 90; if (!ok && !this.l.J) this.po = p.on && this.po; if (!tu && !(ok && this.po)) return false;
    const spat = S.cest ? [{ t: 'Späť na nástupište', f: () => { this.leto(false); p.naPeron(); } }] : [], L = { t: 'Na letisko Lisková', f: () => this.l.letiet() }; if (!tu) { if (Math.hypot(p.x - this.l.sx, p.z - this.l.sz) < 120) { this.po = 0; return false; } volby.ukaz('rogalo', { nadpis: 'Po prelete', text: '<b>Teraz:</b> Rogalo máš zbalené. Vyber si, kam pôjdeš.', volby: [{ t: 'Znova ' + STARTY[this.zoS || 'choc'].kam, main: 1, f: () => this.letiet(this.zoS) }, L, ...spat] }); return true; }
    const cena = this.cena(); if (!this.smie()) { volby.ukaz('rogalo', { nadpis: this.M.n, text: planes() ? (cena === null ? 'Pripravujem štart…' : `Vyvezenie ${this.M.kam} stojí ${eura(cena)} a toľko na účte nemáš. Zarobíš si v My Trains.`) : uid && !this.l.misie.D ? 'Overujem, či je letisko Lisková tvoje…' : 'Odtiaľto štartujú závesné rogalá. Lietať môžeš, keď si v časti Moje impérium kúpiš letisko Lisková.', volby: [L, ...spat] }); return true; }
    const SU = (planes() && window.MYTN_HRA && window.MYTN_HRA.sutaz && window.MYTN_HRA.sutaz(this.id)) || { text: '', volby: [] } /* súťaž o dolet z Veľkého Choča */, T = this.L && this.L.t ? Math.hypot(p.x - this.L.t.G.position.x, p.z - this.L.t.G.position.z) : 99, pri = D < 6, rada = T < 3 ? '<br><b>Rada:</b> Rozbehni sa naplno a nezastavuj. Vietor fúka z juhu a nad svahom ťa ponesie.' : '', vS = this.h.pocasieHry ? this.vietorStart() : null; volby.ukaz('rogalo', { nadpis: `${this.M.n}, ${String(this.M.nm).replace(/(\d)(\d{3})$/, '$1 $2')} m n. m.`, text: `<b>Teraz:</b> ${pri ? `Zapni sa do rogala ${touch ? 'tlačidlom dole' : 'klávesom ' + klaves('ukon')} a štartuj.` : `Choď k svojmu rogalu, je ${km(Math.max(10, D))} od teba.`}${vS ? ` Teraz je tu <b>${vS.text}</b>${this.M.stuzka ? ', ukazuje to aj stužka' : ''}.${this.M.smer === null ? ' Štartovať môžeš na všetky strany, najľahšie proti vetru.' : ''}${cena ? ` Vyvezenie stojí ${eura(cena)}, zaplatíš ho až po odlepení.` : ''}${vS.ok ? '' : `<br><b>Pozor:</b> ${vS.dovod}`}` : ` Vietor ukazuje stužka na stožiari.${cena ? ` Vyvezenie stojí ${eura(cena)}, zaplatíš ho až po odlepení.` : ''}${rada}`}${SU.text}`, volby: [{ t: 'Štartovať', main: 1, f: () => this.sadni() }, ...SU.volby, L, ...spat] }); return true;
  }
  // ------------------------------------------------------------ každý snímok
  krok(dt) {
    if (!this.miesta()) return; const { center, land, cas, scene } = this.h; if ((this.t -= dt) <= 0) {
      this.najblizsie(); if (!this.miesta()) return; this.t = 0.9; const D = Math.hypot(center.x - this.sx, center.z - this.sz), p = this.h.peso(); if (this.tam && !this.ide && !(this.l.J instanceof LetZ) && (!this.h.S.run || !p.on || (D > 2500 && (p.vo || p.auto)))) this.leto(false); const je = D < 1500 && !!land.at(this.sx, this.sz) && !!land.at(this.sx, this.sz + 25) && !!land.at(this.sx, this.sz - 25); this.D = D; this.blizko = je; if (je && !this.O.length) this.postav(); else if (D > 2000 && this.O.length) this.zmaz(); const l = this.rez || this.leta(); this.lt = l; if (je && D < 700 && l && !this.L && this.M.ludia) this.prides(); else if (this.L && (D > 900 || !l || !je)) this.odides();
      const uz = je && D < 900 && !this.l.J && this.smie(); if (uz) { this.stoj ||= mojModel(this.h); this.poloz(this.stoj, this.mx, this.mz, this.smerS(), this.M.smer === null ? 0.15 : 0.42); } else if (this.stoj) { this.stoj.uprac(); this.stoj = null; } /* nabudúce môže mať hráč iné rogalo z hangára */
    }
    const T = cas(); if (this.L) { const t = T % 1e5; for (const q of [...(this.L.t ? [this.L.t] : []), ...this.L.r.map((k) => k.o), ...this.L.p.map((k) => k.o)]) if (q.G.visible) q.G.userData.hyb(0, 0, t + q.id); } if (this.st && this.D < 400) this.vlaj(T % 1e5); this.lietaj(T, dt);
  }
  /** rogalista, ktorý krúži nad Chočom, pristane na čistine a znova odštartuje; dráha ide zo spoločného času, preto ho všetci vidia rovnako */
  lietaj(T, dt) {
    const { land, net, scene, center } = this.h, e = this.lt && (this.D ?? 1e9) < 6500 ? this.M.ludia && terazLeti(T + this.M.faza) : null; this.npc = null; if (this.L) { const q = this.L.r[0]; q.o.G.visible = q.m.G.visible = !e; } if (!e) { if (this.F) { this.F.uprac(); this.F = null; } return; }
    const M = (this.F ||= new ZavesModel(scene, 1)), l = dajLet(), o = bod(l, Math.max(0, e.t), (this.B ||= {})), zr = this.M.zrk, x = this.rx + o.x, z = this.rz + o.z * zr; if (Math.hypot(x - center.x, z - center.z) > 7000) return M.skry(); const m = land.at(x, z), g = m ? m[0] : null, naz = e.t < l.od, dole = e.t > l.dol; let y = o.h + this.M.h0 - STARTY.choc.h0 - net.raw.h0; if (naz || dole) { if (g === null) return M.skry(); y = g; } else if (g !== null) y = Math.max(y, g + Math.min(22, (e.t - l.od) * 1.2, (l.dol - e.t) * 0.9)); /* nikdy nie do stromov, k zemi len pri štarte a pristátí */
    const q = { x, y, z, a: zr < 0 ? Math.PI - o.a : o.a, r: naz || dole ? 0 : o.r * zr, p: 0, v: o.v, let: !naz && !dole }; M.daj(q, dt, g); if (q.let) this.npc = q;
  }
}
