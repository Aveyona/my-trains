// Jazda na pákovej drezine: pumpovanie v rytme, brzda, chôdza po plošine a vypadnutie. V misiách pre dvoch pumpujú obaja a parťák pri zastávkach urobí prácu okolo dreziny.
// Misie sú v data/misie-drezina.json, stav dvojice a odmenu stráži server (includes/drezina-misie.php). Deľba práce je rovnaká ako pri Karčiho misiách (src/karci.js).
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { JA, W, DL, zdvihy } from './drezina.js';
import { Clen } from './clen.js';
import { HV } from './modely/vagony/materialy.js';
import { OBLEK, PLET, VLASY } from './vodic.js';
import { FARBY } from './zver.js';
import { spolocny, jazda, ukazNavod, metre } from './drezina-navod.js';

/** úlohy parťáka podľa kroku misie: [čo robiť teraz, tlačidlo, koľkokrát, hotovo] */
export const PARTAK = {
  xdrez11: ['Priviaž balík lanom k plošine.', ['Prehodiť lano', 'Utiahnuť lano', 'Uviazať uzol'], 3, 'Balík drží.'],
  xdrez12: ['Zosadni a odtiahni konár z koľaje.', ['Chytiť konár', 'Potiahnuť', 'Potiahnuť', 'Hodiť do priekopy'], 4, 'Koľaj je voľná.'],
  xdrez13: ['Ohlás sa vysielačkou traťmajstrovi.', ['Zapnúť vysielačku', 'Ohlásiť sa'], 2, 'Traťmajster vás čaká.'],
  xdrez14: ['Zosadni a odvaľ kameň z koľaje.', ['Podložiť tyč', 'Zatlačiť', 'Zatlačiť', 'Zatlačiť'], 4, 'Kameň je preč.'],
  xdrez15: ['Pomôž bačovi odohnať ovce.', ['Zatlieskať', 'Zapískať', 'Odohnať poslednú ovcu'], 3, 'Ovce sú na lúke.'],
  xdrez21: ['Podlož hodinový stroj dekou.', ['Nadvihnúť stroj', 'Podložiť deku'], 2, 'Stroj leží v mäkkom.'],
  xdrez22: ['Daj vlaku znamenie, že má cestu voľnú.', ['Zdvihnúť lampáš', 'Zamávať lampášom', 'Zamávať lampášom'], 3, 'Vlak má voľnú cestu.'],
  xdrez23: ['Skontroluj, či stroj sedí na mieste.', ['Pozrieť kolieska', 'Pozrieť kyvadlo', 'Pozrieť popruh'], 3, 'Stroj je v poriadku.'],
  xdrez24: ['Utiahni popruh okolo stroja.', ['Narovnať stroj', 'Utiahnuť popruh', 'Utiahnuť popruh'], 3, 'Popruh drží.'],
  xdrez31: ['Vyčisti sklo lampáša.', ['Otvoriť dvierka', 'Utrieť sklo', 'Zavrieť dvierka'], 3, 'Lampáš svieti ako nový.'],
  xdrez32: ['Posvieť na koľaj, ohlás prekážku a odprac ju.', ['Posvietiť dopredu', 'Ohlásiť konár', 'Odtiahnuť konár'], 3, 'Koľaj je voľná.'],
  xdrez33: ['Zamávaj lampášom smerom k Trstenej.', 'Zamávať lampášom', 3, 'V Trstenej vás vidia.'],
  xdrez34: ['Stíš lampáš, aby srna odbehla.', ['Zakryť lampáš', 'Počkať potichu', 'Odkryť lampáš'], 3, 'Srna je v lese.'],
  xdrez35: ['Zapáľ lampáš.', ['Otvoriť dvierka', 'Škrtnúť zápalkou', 'Zavrieť dvierka'], 3, 'Lampáš horí.'],
};
/** čo leží alebo stojí na koľaji pred drezinou */
const NA_TRATI = { xdrez12: 'konar', xdrez32: 'konar', xdrez14: 'kamen', xdrez15: 'ovca', xdrez34: 'srnka' };
const PRED = 110, STOJI = 6, POSLI = 4000, NOC = 23, MIMO = 5; // m, m, ms, hodina; MIMO = úroveň hráča, ktorý vypadol z dreziny
const SAM = [0, 20, 27, 34, 40], DVAJA = [0, 45, 62, 80, 100], medzi = (T, x) => { const i = Math.min(T.length - 2, Math.floor(x)); return T[i] + (T[i + 1] - T[i]) * (x - i); };
/** ako rýchlo sa dá ísť (km/h) a akou silou (N, W) pumpujú hráči s úrovňou a, b: 0 nepumpuje, 1 len drží tempo, 4 presne v rytme. Vo dvojici rozhoduje najmä slabší z nich */
export function sila(a, b) { a = Math.max(0, Math.min(4, a)); b = Math.max(0, Math.min(4, b)); if (a < 0.15 || b < 0.15) { const x = Math.max(a, b); return { v: medzi(SAM, x), F: 380, P: 900 + 150 * x }; } const x = Math.max(1, Math.min(a, b) * 0.7 + Math.max(a, b) * 0.3); return { v: medzi(DVAJA, x), F: 700, P: 1500 + 1375 * x }; }
/** prvá otvorená a neurobená úloha parťáka; zrušenú alebo vynechanú, ktorú vodič nikdy neotvoril, preskočí */
export const narade = (d) => { let i = 0; while (d.kar >> i & 1 || (i < d.karc && !(d.kark || [])[i])) i++; return i; };
/** rytmus jedného hráča: ráta sa, ako presne zaberie, keď je jeho rukoväť hore; f = fáza jeho rukoväti v otáčkach (0.25 = hore). Každý sa hodnotí na svojej obrazovke, oneskorenie siete preto nevadí */
export class Rytmus {
  constructor() { this.L = []; this.t = -1e9; this.c = null; }
  /** ako blízko je rukoväť k hornej polohe, 0 až 1 */
  static hore(f) { const d = Math.abs(((f - 0.25) % 1 + 1.5) % 1 - 0.5); return Math.max(0, 1 - Math.max(0, d - 0.07) * 5); }
  /** záber; pri jednom zdvihu sa ráta len prvý. Vráti presnosť 0 až 1 alebo -1, keď už v tomto zdvihu zabral; drzi = kláves len drží */
  zaber(f, now, ide, drzi) { const c = Math.floor(f + 0.25), q = drzi ? 0.2 : ide ? Rytmus.hore(f) : 0.6; if (ide && c === this.c) return -1; this.c = c; this.L = this.L.concat(q).slice(-4); this.t = now; return q; }
  /** úroveň 0 až 4; hz = zdvihov za sekundu */
  stav(now, hz = 0.5) { if (now - this.t > 1900 / Math.max(0.5, hz)) { this.L = []; return 0; } const n = this.L.reduce((a, b) => a + b, 0) / this.L.length; return n >= 0.8 ? 4 : n >= 0.6 ? 3 : n >= 0.35 ? 2 : 1; }
}

const CAKA = 60; // s, po ktorých prácu za parťáka dokončí hra

export class Pumpari {
  /** h = { S, spol, udal, volby, snd, toast, esc, scene, net, I, zver, zvierata, spec(), loko, look, app, touch, telo() = plošina, cab(), peso(), ces, start(), drzi(akcia) = drží kláves?, klaves(akcia) = jeho názov (do páky sa zaberá medzerníkom, akcia bdelost, tú drezina nepotrebuje; W ostáva ako záloha), zamok() = páka je zamknutá, nocna() = beží nočná misia vo Vrútkach, volno(), zmena() } */
  constructor(h) { this.h = h; this.t = 0; this.n = 0; this.k = ''; this.r = new Rytmus(); this.tR = -1e9; this.pos = 0; this.v = this.p = this.w = 1; this.o = null; this.u = 0; this.onS = 0; this.riz = 0; this.ax = 0; this.pad = null; this.panel(); }
  get d() { const d = this.h.spol.d; return d && d.rola === 'pumpar' ? { ...d, kar: d.dr || 0, karc: d.drc || 0, kark: d.drk || {} } : null; }
  async posli(b) { if (this.ide) return; this.ide = 1; try { await this.h.spol.volaj(b); } finally { this.ide = 0; } }
  /** úloha misie, pri ktorej drezina práve stojí a parťák ju ešte neurobil: jej poradie alebo -1 */
  teraz() { const d = this.d, { udal } = this.h, u = udal.u, K = udal.h.kroky(); if (!d || !d.vediem || !u || u.faza !== 'stoji' || !u.kr || !PARTAK[u.k] || !K || !this.h.spol.druhy()) return -1; const i = K.L.indexOf(u.kr); return i >= 0 && !(d.kar >> i & 1) ? i : -1; }
  /** má drezina ešte počkať na parťáka? */
  caka() { return this.teraz() >= 0 && this.cas < CAKA; }
  uloha(dt) {
    if ((this.t += dt) < 0.4) return; const T = this.t; this.t = 0; const d = this.d, { volby, snd, toast } = this.h, zavri = () => { if (volby.je('partak')) volby.ukaz('partak', null); }; if (!d) { zavri(); this.k = ''; return; }
    if (d.vediem) { const i = this.teraz(), k = i < 0 ? '' : this.h.udal.u.k + i; if (k !== this.k) { this.k = k; this.cas = 0; } if (i >= 0) { this.cas += T; if (!(d.karc > i)) this.posli({ akcia: 'drezstoj', i }); } return zavri(); }
    const i = narade(d), key = i < d.karc ? d.kark[i] : '', D = PARTAK[key], k = D ? key + i : ''; if (k !== this.k) { this.k = k; this.n = 0; if (D) snd.radio(0.6); } if (!D) return zavri();
    const [t, tl, n, ok] = D, f = () => { if (this.ide || this.k !== k || this.n >= n) return; this.n++; snd.beep(880, 0.06); if (this.n >= n) this.posli({ akcia: 'drezkrok', i }).then(() => { const e = this.d; if (e && e.kar >> i & 1) { snd.beep(990, 0.25); toast(`<b>${ok}</b>`); } else this.n = 0; }); this.t = 1; this.uloha(0); };
    volby.ukaz('partak', { nadpis: 'Parťák', pod: `${Math.min(this.n, n)} z ${n}`, text: `<b>Teraz:</b> ${t} Drezina stojí a čaká na teba.`, volby: this.n < n ? [{ t: Array.isArray(tl) ? tl[this.n] : tl, main: 1, f }] : [] });
  }
  /** názov klávesu, ktorým sa zaberá do páky */
  get kPaka() { const k = this.h.klaves('bdelost') || this.h.klaves('up'); return k === 'Medzerník' ? 'medzerník' : k; }
  get dreziny() { return !!this.h.spec().rucna; }
  /** je hráč teraz na spoločnej drezine? */
  get spolu() { const d = this.d, { S } = this.h; return !!d && S.run && !this.h.nocna() && this.dreziny && (d.vediem ? !S.sleduj && !!this.h.spol.druhy() : S.sleduj === d.s); }
  /** posledná jazda je v noci pre oboch */
  hodina() { const d = this.d; return d && d.dm === 'hdrez3' && this.spolu ? NOC : null; }
  /** je hráč na ceste drezinou, sám alebo s parťákom? */
  get jazdi() { const { S } = this.h; return !!(S.run && !S.havaria && this.dreziny && (!S.sleduj || this.spolu)); }
  /** hráč je parťák na cudzej drezine */
  get partak() { return !!(this.h.S.sleduj && this.spolu); }
  /** stojí pri páke? */
  get priPake() { const { S } = this.h; return S.sit >= 0 && !this.h.peso().on; }
  /** smie sa pumpovať: zámok je preč a postup pred odchodom je pri poslednom kroku */
  get mozno() { const { S } = this.h, k = S.start && this.h.start().k; return this.priPake && !this.h.zamok() && !(k && k.druh !== 'odchod'); }
  krok(dt) {
    this.uloha(dt); const { S, app } = this.h, d = this.d, sp = this.spolu, j = this.jazdi; S.dvaja = sp ? 1 : 0; S.dr = j ? 1 : 0; this.prekazky(dt, d); const T = (sp && d.tp) || [0, 0], on = T[sp && d.vediem ? 1 : 0] || 0; S.bezDr = sp && on === MIMO ? 1 : 0;
    if (j !== this.bolo) { this.bolo = j; app.classList.toggle('mt-rucna', j); this.u = this.onS = 0; this.r = new Rytmus(); if (!j) this.koniec(); else if (this.priPake) this.pohl(); } if (!j) { this.v = this.p = this.w = 1; this.druhy(dt, 0); return; } if (!S.rev && !S.sleduj) S.rev = 1; /* drezina nemá páku smeru */
    const now = performance.now(), v = Math.abs(S.v), hz = zdvihy(v), c = this.h.cab(); if (c && c.ruky) { c.lampas(!!S.light); c.ruky.forEach((m, i) => { m.visible = this.priPake && S.sit === i; }); c.oproti(sp && !S.bezDr ? 1 - ((S.flip > 0 ? 0 : 1) ^ (S.sleduj ? 1 : 0)) : -1); } if (hz) JA.f += hz * dt; else { const x = S.sit > 0 ? 0.25 : 0.75; JA.f += (Math.round(JA.f - x) + x - JA.f) * Math.min(1, dt * 3); } // v státí čaká rukoväť hore
    this.pumpuj(dt, now, hz); const ja = this.pad ? MIMO : this.priPake ? this.r.stav(now, hz) : 0; this.ja = ja; this.on = on; this.onS += ((on === MIMO ? 0 : on) - this.onS) * Math.min(1, dt * 0.9);
    if (sp) this.hlas(ja, now); const k = sila(ja === MIMO ? 0 : ja, sp ? this.onS : 0), sc = this.h.spec(); this.v = k.v / sc.vmax; this.p = k.F / sc.force; this.w = k.P / sc.power;
    if (!S.sleduj) this.riad(dt, v, on, sp); this.plosina(dt, v); this.druhy(dt, on === MIMO); this.kresli(dt, d, sp, ja, on, v, now);
  }
  /** úroveň pre druhého hráča ide na server len pri zmene a najviac raz za štyri sekundy, pád hneď */
  hlas(ja, now) { if (ja !== this.pos && !this.ideR && (now - this.tR > POSLI || (ja === MIMO) !== (this.pos === MIMO))) { this.tR = now; this.pos = ja; this.ideR = 1; Promise.resolve(this.h.spol.volaj({ akcia: 'drezrytmus', t: ja })).catch(() => { this.pos = -1; }).finally(() => { this.ideR = 0; }); } else if (ja && now - this.tR > 40000 && !this.ideR) this.pos = -1; /* server zabudne po minúte */ }

  // ---------------------------------------------------------------- pumpovanie a brzda
  pumpuj(dt, now, hz) {
    const drz = this.mozno && this.h.volno() && (this.h.drzi('bdelost') || this.h.drzi('up') || this.dT) ? 1 : 0; if (this.tuk) { this.tuk = 0; if (this.mozno) this.zaber(); } else if (drz && !this.drz) this.zaber(); this.dl = drz ? (this.dl || 0) + dt : 0; this.drz = drz;
    if (drz && this.dl > 0.45 && (hz ? Rytmus.hore(this.faza) > 0.9 : now - this.r.t > 800)) this.zaber(1); /* kto kláves len drží, pumpuje pomaly sám */ this.u = Math.max(0, this.u - dt * Math.max(0.5, hz) / 1.7);
  }
  /** jeden záber do páky; drzi = hráč tlačidlo len drží */
  zaber(drzi) {
    if (!this.mozno) return; const { S, snd } = this.h, ide = Math.abs(S.v) > 0.12, q = this.r.zaber(this.faza, performance.now(), ide, drzi); if (q < 0) return; this.u = 1; if (!S.sleduj && !ide) { S.emerg = false; S.brake = 0; }
    if (!drzi) { this.slovo = [q >= 0.8 ? 'Presne!' : q >= 0.5 ? 'Dobre' : ((this.faza - 0.25) % 1 + 1) % 1 > 0.5 ? 'Priskoro' : 'Neskoro', q >= 0.5 ? 1 : 0, performance.now()]; if (ide) snd.beep(q >= 0.8 ? 760 : q >= 0.5 ? 620 : 240, 0.05); try { if (this.h.touch && navigator.vibrate) navigator.vibrate(q >= 0.5 ? 12 : 4); } catch (e) { /* bez vibrácií */ } } this.tV = 0;
  }
  /** sila a brzda dreziny; počíta ju len ten, kto vedie */
  riad(dt, v, on, sp) {
    const { S, udal } = this.h, z = this.h.start().k; if (this.h.zamok() || S.ended) { this.u = 0; return; } const brzdi = this.priPake && this.h.volno() && (this.h.drzi('down') || this.h.drzi('emerg') || this.dB || (this.brT = Math.max(0, (this.brT || 0) - dt)) > 0), par = sp && this.onS > 0.4 ? 1 : 0; this.caP = sp && on === MIMO ? (this.caP || 0) + dt : 0;
    if (this.pad || (this.caP > 0 && this.caP < 90)) { this.u = 0; S.power = 0; if (v > 0.05) { const a = (this.a0 = this.a0 || Math.max(0.7, Math.min(3, v * v / 130))) * dt; S.v = v <= a ? 0 : S.v - Math.sign(S.v) * a; S.brake = 5; } else { S.brake = 8; this.a0 = 0; } return; } this.a0 = 0;
    if (brzdi) { this.brz = 1; this.stal = 1; this.u = 0; S.power = 0; S.brake = Math.min(10, S.brake + dt * 22); return; } if (z && z.druh !== 'odchod') { S.power = 0; if (this.brz && S.brake < 5) S.brake = 5; return; }
    if (this.u > 0) this.stal = 0; const roz = par && !this.stal && !(udal.u && udal.u.faza === 'stoji') && !this.h.cervena(); if (roz && v < 0.3) S.emerg = false; /* drezinu v státí rozbehne aj druhý hráč, ak ju vodič nezastavil brzdou */ this.brz = 0; const tah = this.u > 0 || (par && (v > 0.3 || roz)), spat = S.v * S.rev < -0.02; S.power = tah ? Math.max(1, Math.round(10 * Math.min(1, Math.max(this.u * 1.8, par)))) : 0; if (!S.emerg) S.brake = tah || (v > 0.05 && !spat) ? 0 : Math.max(6, S.brake); // v státí a pri kotúľaní späť drží pedál zaistený
  }
  /** klávesy a tlačidlá vlaku, ktoré na drezine znamenajú niečo iné; true = vybavené tu */
  klaves(a) {
    if (!this.jazdi) return false; const { S } = this.h; if (this.h.peso().on) { if (!this.partak || !/^(ukon|walk|von|vlak)$/.test(a)) return false; this.nastup(); return true; }
    if (a === 'bdelost' || a === 'up') { if (!this.drz) this.tuk = 1; return true; } if (a === 'down' || a === 'brake') { this.brT = 0.25; return true; } if (/^(emerg|release|wiper|okno|cabin)$/.test(a)) return a !== 'cabin' || S.sleduj || this.spolu; if (a === 'walk' || (a === 'ukon' && this.partak)) return this.pusti(); return false;
  }
  /** pustí páku a chodí po plošine, alebo sa páky znova chytí */
  pusti() {
    const { S, look, app, toast, touch } = this.h, C = this.h.cab(), moje = (S.flip > 0 ? 0 : 1) ^ (S.sleduj ? 1 : 0); this.tV = 0; if (S.view !== 0 || this.h.zamok()) return true; if (S.sit >= 0) { const q = C.standAt[S.sit]; look.yaw += C.seats[S.sit].yaw; S.wx = q.x; S.wz = q.z; S.sit = -1; app.classList.add('mt-walk'); toast(touch ? 'Pustil si páku. Kruhom vľavo dole chodíš po plošine. Drž sa ďalej od kraja, počas jazdy sa dá vypadnúť.' : 'Pustil si páku. W A S D chodíš po plošine. Drž sa ďalej od kraja, počas jazdy sa dá vypadnúť.'); this.h.zmena(); return true; }
    const i = C.seats.findIndex((q) => Math.hypot(q.x - S.wx, q.z - S.wz) < 1.05); if (i < 0) { toast('Páky sa chytíš na konci plošiny, pri jej rukoväti.'); return true; } if (i !== moje) { if (!S.sleduj && !this.spolu && Math.abs(S.v) < 0.05) return false; toast(this.spolu ? 'Toto je miesto druhého hráča, prejdi k svojej rukoväti.' : 'Na druhú stranu páky sa postavíš, až keď drezina stojí.'); return true; }
    S.sit = i; this.pohl(); app.classList.remove('mt-walk'); this.riz = 0; this.h.zmena(); return true;
  }

  // ---------------------------------------------------------------- chôdza po plošine a vypadnutie
  /** ako veľmi je hráč na kraji: 0 = bezpečne, 1 = na hrane */
  get kraj() { const { S } = this.h; return Math.max(0, (Math.abs(S.wx) - (W - 0.14)) / 0.14, (Math.abs(S.wz) - (DL - 0.14)) / 0.14); }
  plosina(dt, v) {
    const { S } = this.h, p = this.h.peso(), s = S.v * S.flip, y = S.yaw; if (dt > 0 && this.y0 !== undefined) { let w = y - this.y0; w = Math.atan2(Math.sin(w), Math.cos(w)) / dt; if (Math.abs(w) < 1) this.ax += (w * s - this.ax) * Math.min(1, dt * 3); this.az = (this.az || 0) + (Math.max(-6, Math.min(6, (s - this.s0) / dt)) - (this.az || 0)) * Math.min(1, dt * 4); } this.y0 = y; this.s0 = s;
    if (this.pad) { this.pad.t += dt; if (!p.on) { this.pad = null; this.u = 0; this.h.app.classList.remove('mt-drpad'); if (this.partak) this.naMiesto(); else this.pohl(); this.h.toast(this.partak ? 'Si späť na drezine, pumpuj ďalej.' : 'Si späť na drezine, môžeš pumpovať.', 'ok'); } return; }
    if (S.sit >= 0 || S.view !== 0 || p.on) { this.riz = 0; return; } const can = this.h.cab().can; if (v > 2) { const X = S.wx + this.ax * 0.11 * dt, Z = S.wz + this.az * 0.09 * dt; if (can(X, S.wz)) S.wx = X; if (can(S.wx, Z)) S.wz = Z; } // v zákrute a pri brzdení človeka ťahá von
    if (Math.abs(S.wx) > W + 0.02 || Math.abs(S.wz) > DL + 0.02) return this.von(v); const k = this.kraj; if (!k || v < 1.2) { this.riz = Math.max(0, this.riz - dt); return; }
    const von = Math.max(0, Math.sign(S.wx) * this.ax, Math.abs(S.wz) > DL - 0.14 ? Math.sign(S.wz) * this.az : 0); this.riz += dt * (0.05 + 0.028 * v + 0.35 * von) * (0.6 + 0.6 * Math.min(1, k)); if (this.riz > 0.15 && performance.now() - (this.tK || -1e9) > 2500) { this.tK = performance.now(); this.h.snd.beep(520, 0.12); this.tV = 0; } if (this.riz >= 1) this.von(v);
  }
  /** hráč prestúpil cez okraj: v státí zosadne, za jazdy vypadne */
  von(v) {
    const { S, toast, ces, net, app, look } = this.h, p = this.h.peso(), G = this.h.telo(), x = S.wx, z = S.wz, m = Math.sign(x) || 1, q = new THREE.Vector3(); this.riz = 0; if (v < 0.05 && !S.sleduj) { S.wx = Math.sign(x) * 0.6; p.vykroc(m); if (!p.on) S.wz = Math.sign(z) * 1.2; return; }
    G.updateMatrixWorld(true); const y = G.position.y; let n = null; for (const [s, o] of [[m, 2.3], [-m, 2.3], [m, 2.8], [-m, 2.8]]) { G.localToWorld(q.set(s * o, 0, z)); const h = ces.zem(q.x, q.z, y + 0.5), k = [q.x, h, q.z]; if (h === null || Math.abs(h - y) > 2.4 || net.near(q.x, q.z, 9) < 1.8 || !p.volne(q.x, q.z)) continue; n = k; break; }
    if (!n) { G.localToWorld(q.set(0, 0, (Math.sign(S.v * S.flip) || 1) * (DL + 2))); n = [q.x, ces.zem(q.x, q.z, y + 0.5) ?? y, q.z]; } /* na moste a v tuneli ostane na koľaji za drezinou */
    const V = S.v, rych = v > 1.2, a = rych ? S.yaw + (S.v < 0 ? Math.PI : 0) : Math.atan2(-(G.position.x - n[0]), -(G.position.z - n[2])), sit = S.sleduj ? (S.flip < 0 ? 0 : 1) : S.flip > 0 ? 0 : 1; p.obnov(n[0], n[2], n[1], a); p.drzY = 0; S.v = V; S.sit = sit; this.pad = { t: 0, rych }; this.tV = 0; if (S.sleduj) app.classList.add('mt-drpad');
    if (rych) { app.classList.remove('mt-pad'); void app.offsetWidth; app.classList.add('mt-pad'); setTimeout(() => app.classList.remove('mt-pad'), 1300); this.h.snd.hit(0.35, 90); toast('Vypadol si z dreziny, nič sa ti nestalo. Drezina zabrzdí a počká, dobehni ju.', 'bad'); } else toast('Zosadol si z dreziny. Počká na teba.'); this.h.zmena();
  }
  /** parťák sa vráti na plošinu; blizko = musí stáť pri nej */
  nastup(hned) { const { S, toast } = this.h, p = this.h.peso(), L = this.h.loko; if (!p.on || !this.pad) return; if (!hned && Math.abs(S.v) > 0.3) return void toast('Drezina ešte ide, počkaj, kým zastane.'); if (!hned && Math.hypot(p.x - L.x, p.z - L.z) > 3.6) return void toast('Drezina je ďalej, podíď až k nej.'); if (this.partak) p.dnu(); else p.spat(''); }
  /** pohľad na páku aj na trať */
  pohl() { const { look } = this.h; look.yaw = 0; look.pitch = -0.34; }
  naMiesto() { const { S, app } = this.h; S.view = 0; app.dataset.view = 0; S.sit = S.flip < 0 ? 0 : 1; this.pohl(); app.classList.remove('mt-walk'); }
  koniec() { const { app, S } = this.h, p = this.h.peso(); app.classList.remove('mt-drpad', 'mt-pad'); this.el.hidden = true; if (this.pad) { this.pad = null; if (p.on && S.sleduj) { p.dnu(); S.view = 1; app.dataset.view = 1; } } this.dT = this.dB = 0; }
  /** druhý hráč, ktorý vypadol: vodič ho vidí bežať vedľa koľaje za drezinou. Presnú polohu server neposiela */
  druhy(dt, je) {
    let c = this.dr; if (!je) { if (c) { c.zahod ? c.zahod() : c.g.removeFromParent(); this.dr = null; } return; } const { S, ces, scene } = this.h, G = this.h.telo(), q = new THREE.Vector3(); if (!c) { const i = 2 % OBLEK.length; c = this.dr = new Clen({ scene, ces }, HV, { plet: PLET[i], vlasy: VLASY[i], topanky: 0x151515, ciapka: 0, uniforma: 0, ...OBLEK[i] }); G.localToWorld(q.set(2.3, 0, 0)); c.x = q.x; c.z = q.z; c.y = ces.zem(q.x, q.z, G.position.y + 0.5) ?? G.position.y; c.kr = 0; c.T = 0; }
    G.localToWorld(q.set(1.75, 0, 0.6)); const dx = q.x - c.x, dz = q.z - c.z, l = Math.hypot(dx, dz), ide = l > 0.3 && Math.abs(S.v) < 6 ? 1 : 0, k = Math.min(l, 4.4 * dt) * ide; if (l > 0.01) { c.x += dx / l * k; c.z += dz / l * k; c.a = Math.atan2(-dx, -dz); } c.y = ces.zem(c.x, c.z, c.y + 0.4) ?? c.y; c.w += ((ide ? 1.5 : 0) - c.w) * Math.min(1, dt * 8); c.kr += dt * ide * 9; c.T += dt; c.g.visible = true; c.kresli(c.g, c.x, c.y, c.z, c.a, 'volny', c.T);
  }

  // ---------------------------------------------------------------- ukazovateľ rytmu a tlačidlá
  panel() {
    const E = (this.el = document.createElement('div')), { app, touch } = this.h; E.className = 'mt-dr'; E.hidden = true; E.innerHTML = `<div class="dr-pan"><p aria-live="polite"></p><span class="dr-k"><i></i><em></em></span><small></small><div class="dr-tl"></div></div>${touch ? '<button type="button" class="dr-b" data-t="dB"><b>Brzda</b>drž</button><button type="button" class="dr-z" data-t="dT"><b>Zaber</b></button>' : ''}`; app.append(E); this.q = { t: E.querySelector('p'), k: E.querySelector('.dr-k'), i: E.querySelector('.dr-k i'), s: E.querySelector('.dr-k em'), m: E.querySelector('small'), b: E.querySelector('.dr-tl') };
    E.querySelectorAll('[data-t]').forEach((b) => { const k = b.dataset.t, hore = () => { this[k] = 0; b.classList.remove('dolu'); }; b.addEventListener('pointerdown', (e) => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) { /* prst už je preč */ } if (k === 'dT' && !this.drz) this.tuk = 1; this[k] = 1; if (k === 'dT') { this.drz = 1; this.dl = 0; } b.classList.add('dolu'); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, hore); b.addEventListener('contextmenu', (e) => e.preventDefault()); });
    this.q.b.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (!b) return; b.blur(); this.tV = 0; ({ navod: () => this.navod(this.d ? this.d.vediem : 1), paka: () => { if (this.h.S.view === 0) this.pusti(); }, nastup: () => this.nastup(), spat: () => this.nastup(1), nocna: () => this.h.nocnaMisia() })[b.dataset.c](); });
  }
  /** čo má hráč urobiť práve teraz: [text, 1 = pozor] */
  teraz1(d, sp, ja, on, v) {
    const { S, touch, udal } = this.h, W1 = touch ? 'tlačidlo Zaber' : this.kPaka, S1 = touch ? 'tlačidlo Brzda' : this.h.klaves('down'), stoji = v < 0.3, u = udal.u, meno = d ? this.h.esc(d.meno) : ''; if (this.pad) { const p = this.h.peso(), L = this.h.loko, m = Math.hypot(p.x - L.x, p.z - L.z); return stoji ? [m < 3.6 ? `nastúp na drezinu${touch ? ' tlačidlom' : ` (${this.h.klaves('ukon')})`}.` : `dobehni k drezine, je ${metre(m)} od teba.`] : [`bež za drezinou, už brzdí a počká na teba (${metre(m)}).`]; }
    if (S.sit < 0) return this.kraj && v > 1.2 ? ['stojíš na kraji, ustúp k páke, inak vypadneš!', 1] : [`${this.kraj ? 'ešte krok a zosadneš na zem. ' : 'chodíš po plošine. '}Pumpovať môžeš len pri páke.`];
    if (sp && on === MIMO) return [`${meno} je na zemi vedľa trate. Drezina počká, kým nastúpi.`]; if (sp && u && u.faza === 'stoji' || (sp && !d.vediem && stoji && narade(d) < d.karc)) return [d.vediem ? 'stoj, parťák pracuje.' : 'urob úlohu v paneli Parťák.'];
    if (sp && d.vediem && this.o) return stoji ? ['popojdi bližšie k prekážke na koľaji a zastav pred ňou.'] : [`na koľaji je prekážka, ešte ${metre(this.oD || 0)}. Prestaň pumpovať a drž ${S1}.`, 1]; if (stoji && sp && !d.vediem) return [`začni pumpovať: ${touch ? 'ťukaj na Zaber' : `stláčaj ${W1}`}. Drezinu rozbehneš aj ty${ja ? ', o chvíľu sa pohne' : `, ${meno} sa pridá`}.`]; if (stoji && sp && on > 0) return [`${meno} už zaberá, ${this.h.cervena() ? 'ale návestidlo je na stoj.' : `pridaj sa: ${W1}.`}`];
    if (stoji) return [`začni pumpovať: ${touch ? 'ťukaj na Zaber' : `stláčaj ${W1}`}. Brzda sa povolí sama.`]; if (S.brake > 1) return [`brzdíš. Keď ${S1} pustíš, drezina pôjde ďalej.`]; if (!ja) return [`pumpuj, drezina spomaľuje: ${W1}. Brzdíš, keď držíš ${S1}.`]; if (ja === 1) return [`${touch ? 'ťukni na Zaber' : `stlač ${W1}`} vždy, keď je značka v žltom poli. Pôjdeš rýchlejšie.`]; return [ja === 4 ? (sp && on < 3 ? `výborne! Keď bude v rytme aj ${meno}, pôjdete najrýchlejšie.` : 'výborne, drž tento rytmus!') : 'dobre, skús zaberať ešte presnejšie v žltom poli.'];
  }
  kresli(dt, d, sp, ja, on, v, now) {
    const { S } = this.h, E = this.el, vid = this.h.volno() && !this.h.zamok() && !(S.start && this.h.start().k && this.h.start().k.druh !== 'odchod' && this.h.start().k.druh !== 'brzda') && !(this.h.peso().on && !this.pad); if (E.hidden === vid) E.hidden = !vid; if (!vid) return; const Q = this.q, pak = this.priPake; this.q.i.style.left = 50 + 46 * Math.sin(this.faza * Math.PI * 2) + '%'; const sl = this.slovo && now - this.slovo[2] < 650 ? this.slovo : null, tx = sl ? sl[0] : ''; if (Q.s.textContent !== tx) { Q.s.textContent = tx; Q.k.dataset.s = sl ? sl[1] : ''; }
    if ((this.tV = (this.tV || 0) - dt) > 0) return; this.tV = 0.25; const [t, p] = this.teraz1(d, sp, ja, on, v), bod = (n) => `<b class="dr-u" aria-label="${n === MIMO ? 'mimo dreziny' : n + ' zo 4'}">${n === MIMO ? 'mimo dreziny' : '●'.repeat(n) + '<s>' + '●'.repeat(4 - n) + '</s>'}</b>`, H = `<b>Teraz:</b> ${t}`;let M = pak ? `Ty ${bod(ja)}${sp ? ` &nbsp; ${this.h.esc(d.meno)} ${bod(on)}` : ''}` : ''; const B = this.pad ? (this.pad.t > 25 ? '<button type="button" data-c="spat">Vrátiť sa hneď</button>' : '') + (v < 0.3 && Math.hypot(this.h.peso().x - this.h.loko.x, this.h.peso().z - this.h.loko.z) < 3.6 ? '<button type="button" class="main" data-c="nastup">Nastúpiť</button>' : '') : (S.view === 0 ? `<button type="button" data-c="paka">${pak ? 'Pustiť páku' : 'Chytiť páku'}${this.h.touch ? '' : ` (${this.h.klaves(pak ? 'walk' : 'ukon')})`}</button>` : '') + (v < 0.3 ? '<button type="button" data-c="navod">Návod</button>' : '') + (sp && d.vediem && !d.dm && v < 0.3 && this.h.vedie() ? '<button type="button" data-c="nocna">Hrať Nočnú zmenu</button>' : '');
    if (this.partak && !d.dm) M += `${M ? '<br>' : ''}Ideš na voľnej jazde, misia ešte nebeží. Začne ju ${this.h.esc(d.meno)} a ty pôjdeš hneď s ním.`; const K = H + M + B + p; if (K !== this.kH) { this.kH = K; Q.t.innerHTML = H; Q.m.innerHTML = M; Q.b.innerHTML = B; E.classList.toggle('pozor', !!p); E.classList.toggle('chodi', !pak); E.classList.toggle('prac', /parťák pracuje|paneli Parťák/.test(t)); }
  }
  navod(vediem) { ukazNavod(this.h.karta(), this.d ? 'Jazda na drezine vo dvojici' : 'Jazda na drezine', this.d ? spolocny(vediem, this.h.touch, this.kPaka) : jazda(this.h.touch, this.kPaka)); }
  /** prekážka na koľaji pre mapu */
  ciel() { const o = this.o; return o ? { x: o.x, z: o.z, n: 'Prekážka' } : null; }
  /** fáza vlastnej rukoväti, 0.25 = hore; kto stojí vzadu (miesto 0), má ju oproti prednému opačnú */
  get faza() { return this.h.S.sit > 0 ? JA.f : JA.f + 0.5; }

  // ---------------------------------------------------------------- prekážka na koľaji
  prekazky(dt, d) {
    const { udal, S } = this.h, u = d && d.vediem && !S.sleduj ? udal.u : null; let k = '', m = 0; if (u && u.kr) { k = u.k; m = Math.max(PRED, S.v * S.v * 0.62 + 90); /* aj z najvyššej rýchlosti sa dá pred ňou zabrzdiť */ } else if (d && !d.vediem && S.sleduj === d.s) { const i = narade(d); if (i < d.karc) { k = d.kark[i]; m = STOJI; } } const c = NA_TRATI[k];
    if (!c || !S.run) { if (this.o) this.zmaz(); return; } if (!this.o || this.o.k !== k) { this.zmaz(); this.o = this.postav(k, c, m); if (!this.o) return; } const o = this.o, L = this.h.loko, D = (this.oD = Math.hypot(o.x - L.x, o.z - L.z)), f = [-Math.sin(S.yaw), -Math.cos(S.yaw)], pred = ((o.x - L.x) * f[0] + (o.z - L.z) * f[1]) * (S.v < 0 ? -1 : 1);
    if (d.vediem && u.faza !== 'stoji' && D < 4.2 && pred > 0 && S.v) { S.v = 0; S.power = 0; S.tract = 0; S.brake = 10; if (!o.naraz) { o.naraz = 1; this.h.snd.hit(0.2, 120); this.h.toast('Drezina zastala tesne pred prekážkou.', 'bad'); } }
    if (o.Z.length) { o.t += dt; const pr = this.praca(d); if (pr > 0.5) o.bez = 1; for (const q of o.Z) { q.w = o.bez ? 1 : 0; q.st = o.bez && c === 'srnka' ? 1 : 0; if (o.bez) { const v = (c === 'srnka' ? 6 : 1.4) * dt; q.x += q.bx * v; q.z += q.bz * v; q.y += (this.h.zem(q.x, q.z, q.y) - q.y) * Math.min(1, dt * 6); q.a = Math.atan2(-q.bx, -q.bz); q.f += v / (c === 'srnka' ? 2.2 : 0.9) * 6.2832; } else q.hl = 0.5 + Math.sin(o.t * 0.8 + q.i) * 0.5; } this.h[c === 'srnka' ? 'zvierata' : 'zver'].navyse = o.Z; } else o.G.position.copy(o.P).addScaledVector(o.B, 3.2 * Math.max(0, this.praca(d) * 1.4 - 0.4));
  }
  /** podiel hotovej práce na otvorenej úlohe */
  praca(d) { const u = this.h.udal.u; if (d.vediem) return u && u.faza === 'stoji' ? Math.min(1, u.g / Math.max(1, u.treba)) : 0; const U = this.o && PARTAK[this.o.k]; return U ? this.n / U[2] : 0; }
  postav(k, c, m) {
    const { net, I, scene } = this.h, r = m, q = (I.path || []).find((x) => r >= x.d0 && r < x.d0 + x.len); if (!q) return null; const s = q.from + q.sign * (r - q.d0), a = net.at(q.e, s, {}), y = net.y(q.e, s), B = new THREE.Vector3(a.tz, 0, -a.tx), o = { k, x: a.x, z: a.z, B, P: new THREE.Vector3(a.x, y, a.z), Z: [], t: 0 };
    if (c === 'ovca' || c === 'srnka') { const F = FARBY[c], n = c === 'ovca' ? 2 : 1; for (let i = 0; i < n; i++) { const g = F && F[i % F.length]; o.Z.push({ k: c, d: c, i, h: 7 + i, s: 0.4, n: 0.4, p: 0, m: 1, par: 0, c1: g && g[0], c2: g && g[1], f: 0, w: 0, hl: 0, b: 0, g: 0, t: 0, a: Math.atan2(-B.x, -B.z) + i * 0.6, sf: 0, sb: 0, st: 0, x: a.x + a.tx * i * 1.3, y: y - 0.12, z: a.z + a.tz * i * 1.3, bx: B.x, bz: B.z }); } return o; }
    const b = new Builder(); if (c === 'konar') { b.rod([-1.5, 0.16, -0.2], [0.4, 0.22, 0.05], 0.09, 0x5b4632, 7).rod([0.4, 0.22, 0.05], [1.9, 0.3, 0.35], 0.06, 0x64503a, 6).rod([-0.4, 0.2, -0.1], [0.3, 0.55, -0.9], 0.035, 0x64503a, 5).rod([0.5, 0.22, 0.05], [1.2, 0.6, -0.5], 0.03, 0x64503a, 5).rod([0.9, 0.24, 0.15], [1.3, 0.3, 1], 0.03, 0x64503a, 5); for (let i = 0; i < 16; i++) { const x = 0.5 + (i * 0.37) % 1.6, z = -0.75 + (i * 0.61) % 1.7, g = new THREE.IcosahedronGeometry(0.16 + (i % 3) * 0.05, 0); g.scale(1, 0.6, 1); b.geo(g, [0x3f5a2a, 0x4c6a31, 0x5b7436][i % 3], new THREE.Matrix4().setPosition(x, 0.3 + (i % 4) * 0.1, z)); } } else { const g = new THREE.IcosahedronGeometry(0.42, 1), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const f = 0.85 + 0.25 * Math.abs(Math.sin(P.getX(i) * 9 + 1) * Math.cos(P.getZ(i) * 7 + P.getY(i) * 5)); P.setXYZ(i, P.getX(i) * f, P.getY(i) * f * 0.85, P.getZ(i) * f); } g.computeVertexNormals(); b.geo(g, 0x8b867c, new THREE.Matrix4().setPosition(0, 0.3, 0)); }
    const M = new THREE.Mesh(b.build(), new THREE.MeshLambertMaterial({ vertexColors: true })); M.castShadow = true; o.G = new THREE.Group(); o.G.add(M); o.G.position.copy(o.P); o.G.rotation.y = Math.atan2(-a.tx, -a.tz); scene.add(o.G); return o;
  }
  zmaz() { const o = this.o; this.o = null; if (!o) return; if (o.Z.length) this.h[o.Z[0].k === 'srnka' ? 'zvierata' : 'zver'].navyse = []; if (o.G) { this.h.scene.remove(o.G); o.G.traverse((q) => { if (q.geometry) { q.geometry.dispose(); q.material.dispose(); } }); } }
}
