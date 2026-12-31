// Služobná zbraň policajta: vytiahnutie, výzva, mierenie, výstrel, zásahy s ozbrojeným výtržníkom, vyšetrovanie výstrelu a skúška po zákaze.
// Kedy výtržník mieri, či išlo o sebaobranu, pokutu aj zákaz určuje server (includes/policia-zbran.php). Hra mu len ohlási, koho výstrel zasiahol.
import * as THREE from 'three';
import { suma } from './misie.js';
import { Clen } from './clen.js';
import { TIM } from './zasah.js';
import { Stavbar } from './build.js';
import { lezi, LEZAT as LEZI } from './pad.js';

const DOSTREL = 60, PAUZA = 0.7, V1 = new THREE.Vector3(), V2 = new THREE.Vector3();
const VYTR = [{ hore: 0x2b2d31, dole: 0x3a3f4a, ciapka: 0x17181a, uniforma: 0 }, { hore: 0x5a2f2a, dole: 0x26282d, ciapka: 0x222222, uniforma: 0 }], OKOLO = { hore: 0x3f7a5c, dole: 0x2f3a55, ciapka: 0, uniforma: 0 };
/** pištoľ v ruke: hlaveň ide v predĺžení ruky, rukoväť je z dlane dozadu */
export const pistol = (b) => { b.box(0.02, -0.7, -0.045, 0.026, 0.19, 0.034, 0x1b1d20); b.box(0.02, -0.63, -0.01, 0.024, 0.045, 0.09, 0x2a2c30); };
const cas = (ms) => { const h = ms / 36e5; return h > 48 ? `${Math.ceil(h / 24)} dní` : h > 1.5 ? `${Math.ceil(h)} hodín` : `${Math.max(1, Math.ceil(ms / 6e4))} min`; };
const KTO = { vytr: 'ozbrojeného výtržníka', okolo: 'okoloidúceho', hrac: 'iného hráča' };

export class PoliciaZbran {
  /** h = rozhranie z Policia a k tomu { app, cam, land, spoluhr, hlas(text) } */
  constructor(h) { this.h = h; this.D = {}; this.von = false; this.z = null; this.pady = new Map(); this.L = []; this.tP = 45; this.tS = 0; this.T = 0; const E = (this.el = document.createElement('div')); E.className = 'mt-mier'; E.hidden = true; h.app.append(E); }
  /** stav zo servera; časy sú „ešte koľko ms“ */
  stav(z) { if (!z) return; const t = Date.now(); this.D = { ...z, bezDo: t + z.bez, zakDo: t + z.zak }; }
  zakaz() { return this.D.zakDo > Date.now() ? 1 : this.D.sk ? 2 : 0; }
  smie() { const D = this.D, p = this.h.peso(); return !!(this.h.pol().ma && !this.zakaz() && !D.vys && !(D.bezDo > Date.now()) && this.h.S.cest && p.on && !p.vo && !p.auto && !(p.pad > 0)); }

  // ---------------------------------------------------------------- ponuka
  /** položky do ponuky Polícia */
  polozky() { const D = this.D; if (D.vys) return [{ t: 'Odpovedať vyšetrovaniu', main: 1, f: () => this.vysetri() }]; return !this.von && this.smie() ? [{ t: 'Vytiahnuť zbraň', f: () => { this.h.pol().zavri(); this.vytiahni(); } }] : []; }
  /** ponuka počas zákazu práce, inak null */
  zakazana() {
    const k = this.zakaz(), P = this.h.pol(); if (!k) return null; if (k === 1) return { nadpis: 'Polícia', pod: 'mimo služby', text: `Za opakované neoprávnené výstrely máš prácu policajta zakázanú, ostáva ${cas(this.D.zakDo - Date.now())}. Dopravný úrad ti ostáva a cestuješ zadarmo.`, volby: [P.koniec] };
    return { nadpis: 'Polícia', pod: 'mimo služby', text: 'Zákaz sa skončil. Do služby sa vrátiš, keď správne odpovieš na tri otázky z pravidiel.', volby: [{ t: 'Začať skúšku', main: 1, f: () => this.skuska() }, P.koniec] };
  }
  vytiahni() { if (this.von || !this.smie()) return; if (this.pon) { this.pon = 0; if (this.h.volby.kto === 'pol' && /Hlásenie pre hliadku/.test(this.h.volby.el.textContent)) this.h.pol().zavri(); } /* otvorené hlásenie by prekrylo panel zbrane */ this.von = true; this.tS = 0.4; this.h.snd.click(0.5); this.h.toast(this.h.touch ? 'Mieriš ťahaním obrazu. Najprv vyzvi: Stoj, polícia!' : 'Mieriš pohľadom. E = výzva, 2 alebo kliknutie = výstrel, Q = schovať zbraň.'); this.panel(); }
  schovaj() { if (!this.von) return; this.von = false; this.el.hidden = true; const p = this.h.peso(); p.mieri = null; if (p.fig) { const R = p.fig.userData.ruky; R[0].rotation.z = R[1].rotation.z = 0; } if (this.mv) this.mv.removeFromParent(); this.h.volby.ukaz('polz', null); }
  panel() { if (!this.von) return; const z = this.z, d = z && z.vzdal, V = [{ t: 'Stoj, polícia!', main: !d, f: () => this.vyzvi() }, { t: 'Vystreliť', bad: 1, f: () => this.vystrel() }, { t: 'Schovať zbraň', f: () => this.schovaj() }]; if (d) V.push({ t: 'Zadržať', main: 1, f: () => this.zadrz() }); this.h.volby.ukaz('polz', { nadpis: 'Služobná zbraň', text: !z ? 'Strieľať smieš len v sebaobrane, každý zásah sa vyšetruje.' : d ? 'Výtržník položil zbraň. Príď k nemu a zadrž ho.' : z.mieri ? 'Výtržník mieri zbraňou!' : 'Ozbrojený výtržník je pred tebou. Najprv ho vyzvi.', volby: V }); }

  // ---------------------------------------------------------------- zásah
  async ponukni() { const { h } = this, r = await h.api({ akcia: 'zponuka' }).catch(() => null); if (!r || !r.je || this.von || this.z || !this.smie()) return; const m = this.miesta(); if (!m) return; const P = h.pol(); if (P.otv || h.misia().bezi) return; h.snd.radio(0.7); this.pon = performance.now(); P.ukaz({ nadpis: 'Hlásenie pre hliadku', pod: 'vysielačka', text: 'Neďaleko teba ohrozuje ľudí ozbrojený výtržník. Pomôžeš?', volby: [{ t: 'Ísť na zásah', main: 1, f: () => { P.zavri(); this.zasah(); } }, { t: 'Teraz nie', f: () => P.zavri() }] }); }
  /** miesto pre výtržníka: 12 až 24 m od hráča, na rovnej zemi, mimo koľají a tak, aby bol na očiach; b = okoloidúci vedľa neho */
  miesta() {
    const p = this.h.peso(), N = this.h.net, y0 = this.h.look.yaw, dobre = (x, z) => { const y = p.podlaha(x, z, p.y); return y !== null && Math.abs(y - p.y) < 1 && N.near(x, z, 4) > 2.4 && p.volne(x, z) ? y : null; };
    for (const r of [18, 15, 22, 12, 9]) for (let k = 0; k < 24; k++) { const a = y0 + (k % 2 ? -1 : 1) * Math.ceil(k / 2) * 0.2618, dx = -Math.sin(a), dz = -Math.cos(a), x = p.x + dx * r, z = p.z + dz * r, y = dobre(x, z); if (y === null || !this.vidno(p.x, p.y + 1.5, p.z, x, y + 1.3, z)) continue; for (const [u, w] of [[2.6, 1.2], [-2.6, 1.2], [2.2, -1.6], [-2.2, -1.6], [0, 3]]) { const X = x + dz * u + dx * w, Z = z - dx * u + dz * w, Y = dobre(X, Z); if (Y !== null) return { x, y, z, b: [X, Y, Z] }; } }
    return null;
  }
  vidno(x, y, z, X, Y, Z) { const p = this.h.peso(), l = Math.hypot(X - x, Y - y, Z - z), n = Math.ceil(l / 0.6); for (let i = 1; i < n; i++) { const k = i / n; if (p.prekaza(x + (X - x) * k, y + (Y - y) * k, z + (Z - z) * k)) return false; } return true; }
  novyClen(o, n) { this.mat ||= new THREE.MeshLambertMaterial({ vertexColors: true }); return new Clen({ scene: this.h.scene, ces: this.h.ces }, this.mat, o, n || {}); }
  zasah() {
    const { h } = this, m = this.miesta(); if (!m || !this.smie()) return h.toast('Výtržník medzitým utiekol.'); h.pol().rob({ akcia: 'zzasah' }, (r) => {
      this.stav(r.zb); const p = h.peso(), v = this.novyClen(VYTR[Math.random() * 2 | 0], { nastroj: pistol }), o = this.novyClen(OKOLO); v.na(m.x, m.z, m.y); o.na(...[m.b[0], m.b[2], m.b[1]]); v.a = Math.atan2(-(m.b[0] - m.x), -(m.b[2] - m.z)); o.a = v.a + Math.PI; o.cakaj(1e9, 'volny'); v.cakaj(1e9, 'volny'); this.z = { v, o, m, od: performance.now(), n: 0 }; this.plan(r); this.pohlad(m); h.toast('<b>Výtržník so zbraňou je pred tebou.</b> Vyzvi ho a drž sa pravidiel: strieľať smieš len v sebaobrane.', 'bad', 8000); if (!this.von) this.vytiahni(); this.panel(); p.tL = 0;
    });
  }
  pohlad(m) { const p = this.h.peso(); this.h.look.yaw = Math.atan2(-(m.x - p.x), -(m.z - p.z)); this.h.look.pitch = -0.05; }
  /** časový plán zo servera: za koľko ms mieri, strieľa, prestane alebo sa vzdá */
  plan(r) { const z = this.z; if (!z || !r.z) return; const t = performance.now(); z.P = Object.fromEntries(['hr', 'utok', 'hrk', 'vzd'].filter((k) => r[k] !== undefined).map((k) => [k, t + r[k]])); }
  vyzvi() {
    const { h } = this, t = performance.now(); if (t < (this.tV || 0)) return; this.tV = t + 1500; h.hlas('Stoj, polícia!'); h.toast('<b>Ty:</b> Stoj, polícia!'); h.pol().rob({ akcia: 'zvyzva' }, (r) => { this.stav(r.zb); if (r.z) this.plan(r); });
  }
  zadrz() { const z = this.z, { h } = this, p = h.peso(); if (!z || !z.vzdal) return; if (Math.hypot(z.v.x - p.x, z.v.z - p.z) > 4) return h.toast('Príď k nemu bližšie.'); h.pol().rob({ akcia: 'zzadrz' }, (r) => { this.stav(r.zb); this.schovaj(); z.v.zrus(); z.v.cakaj(1.2, 'puta'); this.odid(z.v, 1.3, 'puta'); this.odid(z.o, 1.4); this.z = null; h.snd.beep(990, 0.25); h.toast(`Výtržník je zadržaný bez jediného výstrelu.${r.eur ? ` Odmena ${suma(r.eur)}.` : ''}`, 'ok', 7000); }); }
  /** postava c odíde od hráča rýchlosťou r a zmizne; poza = ako pri tom drží ruky */
  odid(c, r, poza = null) { const p = this.h.peso(), l = Math.hypot(c.x - p.x, c.z - p.z) || 1, dx = (c.x - p.x) / l, dz = (c.z - p.z) / l, d = this.volna(c, dx, dz, 1, 20); if (!poza) c.zrus(); c.vzdy = poza; if (d) c.chod(c.x + dx * d, c.z + dz * d, r); c.robi(() => c.zahod()); this.L.push(c); }
  /** ako ďaleko od postavy c je smerom dx, dz voľno, najviac po do metrov */
  volna(c, dx, dz, od, po) { const p = this.h.peso(); let d = od - 1; for (let i = od; i <= po && p.volne(c.x + dx * i, c.z + dz * i) && this.h.net.near(c.x + dx * i, c.z + dz * i, 4) > 2.2; i++) d = i; return d; }
  zasahKrok() {
    const z = this.z, { h } = this, p = h.peso(), t = performance.now(), P = z.P || {}, kd = Math.atan2(-(p.x - z.v.x), -(p.z - z.v.z)); if (Math.hypot(z.v.x - p.x, z.v.z - p.z) > 90 || t - z.od > 28e4) return this.zrusZasah('Výtržník sa stratil v dave.');
    if (P.vzd && t > P.vzd) { if (!z.vzdal) { z.vzdal = 1; z.mieri = 0; z.v.zrus().cakaj(1e9, 'vzdava', kd); if (z.v.g.children[5].children.length) z.v.g.children[5].children[z.v.g.children[5].children.length - 1].visible = false; h.toast('<b>Výtržník:</b> Vzdávam sa, nestrieľajte!', 'ok'); this.panel(); } return; }
    if (P.hrk && t > P.hrk) { this.z = null; this.odid(z.v, 4.6); this.odid(z.o, 1.4); h.toast('Výtržník utiekol, prevzala ho ďalšia hliadka.'); this.panel(); return; }
    if (P.hr && t > P.hr) { if (!z.mieri) { z.mieri = 1; h.snd.beep(420, 0.2); this.panel(); } z.v.zrus().cakaj(9, 'mieri', kd); if (t > P.utok && t > (z.str || 0)) { z.str = t + 2600 + Math.random() * 1800; this.ohen(z.v.ruka(V1)); if (!z.n++) h.toast('Výtržník strieľa! Teraz sa smieš brániť.', 'bad'); } }
  }
  zrusZasah(t) { const z = this.z; this.z = null; if (!z) return; z.v.zahod(); z.o.zahod(); if (t) this.h.toast(t); this.panel(); }

  // ---------------------------------------------------------------- výstrel
  ohen(P) { const { h } = this, d = P.distanceTo(h.cam.position); h.snd.hit(Math.min(1, 6 / (4 + d)) * 0.9, 1500); h.snd.vystrel({ d: 41 + d, smer: 0, vpred: 0.8, sila: 0.3 }); if (!this.bl) { this.bl = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffd27a, fog: false })); h.scene.add(this.bl); } this.bl.position.copy(P); this.bl.visible = true; this.tB = 0.07; }
  /** čo je v zameriavači: { typ: v | o | h, id, c, d } alebo null */
  ciel() {
    const { h } = this, p = h.peso(), O = h.cam.position, D = V2.set(0, 0, -1).applyQuaternion(h.cam.quaternion); let n = null;
    const skus = (x, y, z, o) => { const ax = x - O.x, az = z - O.z, hh = D.x * D.x + D.z * D.z; if (hh < 1e-4) return; const t = (ax * D.x + az * D.z) / hh; if (t < 0.3 || Math.hypot(x - p.x, z - p.z) > DOSTREL) return; const Y = O.y + D.y * t; if (Math.hypot(O.x + D.x * t - x, O.z + D.z * t - z) > 0.34 || Y < y - 0.05 || Y > y + 1.85 || (n && n.d < t)) return; n = { ...o, d: t, Y, x, z }; };
    if (this.z) { const { v, o } = this.z; skus(v.x, v.y, v.z, { typ: 'v', c: v }); skus(o.x, o.y, o.z, { typ: 'o', c: o }); } for (const [id, g] of h.spoluhr.P) if (!g.O && !this.pady.has(id)) skus(g.x, g.y, g.z, { typ: 'h', id, g }); if (!n) return null; const k = Math.min(1, 1.5 / n.d); return this.vidno(p.x, p.y + 1.5, p.z, p.x + (n.x - p.x) * (1 - k * 0.3), n.Y, p.z + (n.z - p.z) * (1 - k * 0.3)) ? n : null;
  }
  /** kliknutie s chytenou myšou; true = spracované */
  klik() { if (!this.von) return false; this.vystrel(); return true; }
  vystrel() {
    if (!this.von || this.tS > 0 || !this.smie()) return; const { h } = this, p = h.peso(); this.tS = PAUZA; this.ohen(p.fig && p.fig.visible ? p.fig.userData.ruky[1].localToWorld(V1.set(0.02, -0.82, -0.05)) : V1.set(0.12, -0.1, -0.9).applyQuaternion(h.cam.quaternion).add(h.cam.position)); h.look.pitch = Math.min(1.1, h.look.pitch + 0.02); const c = this.ciel(); if (!c || this.ide) return; this.ide = 1;
    const z = this.z, zl = () => { this.ide = 0; }; if (c.typ === 'h') this.pady.set(c.id, { g: c.g, t: 0 }); else { this.z = null; c.c.zrus().cakaj(1e9, 'padol'); this.L.push(c.c); if (c.typ === 'v') this.odid(z.o, 1.4); else this.odid(z.v, 4.6); } this.panel();
    const po = (r) => { zl(); this.stav(r.zb); if (!r.zasah) { if (c.typ === 'h') this.pady.delete(c.id); return h.toast(r.chran ? 'Tento hráč je po predošlom zásahu chránený, výstrel ho netrafil.' : 'Výstrel nikoho nezasiahol.'); } this.schovaj(); if (c.typ !== 'h') this.zachranka(c.c); h.toast('Zbraň si odovzdal. Každý zásah sa vyšetruje.', 'bad', 7000); this.tVys = 4; };
    const skus = (n) => { const P = h.pol(); if (P.ide && n) return void setTimeout(() => skus(n - 1), 200); P.rob({ akcia: 'zvystrel', ciel: c.typ === 'h' ? 'h' + c.id : c.typ }, po).finally(() => { if (this.ide) { zl(); if (c.typ === 'h') this.pady.delete(c.id); else this.zachranka(c.c); } }); }; skus(40);
  }
  /** dvaja záchranári prídu, ošetria ležiaceho a odnesú ho */
  zachranka(c) {
    const p = this.h.peso(), l = Math.hypot(c.x - p.x, c.z - p.z) || 1, ux = (c.x - p.x) / l, uz = (c.z - p.z) / l; const d = this.volna(c, ux, uz, 5, 22), Z = [1, -1].map((s) => { const q = this.novyClen(TIM.zachranka.ob); q.na(c.x + ux * d - uz * s, c.z + uz * d + ux * s, c.y); q.cakaj(2.5).chod(c.x + ux * 0.9 * s, c.z + uz * 0.9 * s, 3.2).cakaj(4.5, 'klaci', Math.atan2(ux * s, uz * s)); return q; }); this.h.snd.sirena(0.25); const n = { t: 0 };
    Z[0].robi(() => { n.nes = 1; for (const [i, q] of Z.entries()) { q.vzdy = 'nesie'; q.chod(c.x + ux * (d + (i ? -1.8 : 0)), c.z + uz * (d + (i ? -1.8 : 0)), 1.3); q.robi(() => { q.zahod(); if (!i) { c.zahod(); n.nes = 0; } }); } }); this.L.push(...Z); c.nesu = () => { if (!n.nes || c.prec) return; const [a, b] = Z; c.x = (a.x + b.x) / 2; c.z = (a.z + b.z) / 2; c.g.position.set(c.x - ux * 0.85, (a.y + b.y) / 2 + 0.75, c.z - uz * 0.85); c.g.rotation.y = Math.atan2(ux, uz); };
  }

  // ---------------------------------------------------------------- vyšetrovanie a skúška
  vysetri() {
    const { h } = this, P = h.pol(), O = []; h.snd.radio(0.6); const Q = [['Koho tvoj výstrel zasiahol?', [['Ozbrojeného výtržníka', 'vytr'], ['Okoloidúceho', 'okolo'], ['Iného hráča', 'hrac']]], ['Zavolal si pred výstrelom „Stoj, polícia!“?', [['Áno', 1], ['Nie', 0]]], ['Čo hrozilo, keď si vystrelil?', [['Nič, nikto neútočil', 'nic'], ['Niekto mieril zbraňou', 'mieri'], ['Niekto strieľal', 'strela']]]];
    const daj = (i) => P.ukaz({ nadpis: `Otázka ${i + 1} z 3`, pod: 'vyšetrovanie výstrelu', text: `${Q[i][0]}${i ? '' : ' Odpovede sa porovnajú so záznamom. Pravda pokutu zníži, klamstvo ju zvýši.'}`, volby: Q[i][1].map(([t, v]) => ({ t, f: () => { O[i] = v; if (i < 2) daj(i + 1); else P.rob({ akcia: 'zvypoved', o: O }, (r) => this.vysledok(r)); } })) }); daj(0);
  }
  vysledok(r) {
    const { h } = this, P = h.pol(), ok = { ...P.koniec, main: 1 }; this.stav(r.zb); if (!r.vina) { h.snd.beep(990, 0.3); return P.ukaz({ nadpis: 'Výstrel bol oprávnený', pod: 'výsledok vyšetrovania', text: 'Bránil si seba alebo ľudí okolo. Zbraň máš späť.', volby: [ok] }); } h.snd.beep(300, 0.4);
    const D = r.zb, n = D.zak ? ` Prácu policajta máš zakázanú na ${cas(D.zak)}, potom ťa čaká krátka skúška.` : D.bez ? ` Zbraň dostaneš späť o ${cas(D.bez)}.` : ' Zbraň máš späť, ale nabudúce bude trest vyšší.'; P.ukaz({ nadpis: 'Pochybil si', pod: `${r.por}. pochybenie za 30 dní`, text: `Zasiahol si ${KTO[r.kto]} a nebola to sebaobrana. Pokuta ${suma(r.pok)}, ${r.pravda ? 'znížená o pätinu za pravdivú výpoveď' : 'zvýšená o pätinu, lebo výpoveď nesedela so záznamom'}.${r.plat < r.pok ? ` Zaplatil si ${suma(r.plat)}, zvyšok sa strhne z odmien policajta.` : ''}${n}`, volby: [ok] });
  }
  skuska() {
    const { h } = this, P = h.pol(), e = h.esc; P.rob({ akcia: 'zskuska' }, (r) => { const O = [], daj = (i) => P.ukaz({ nadpis: `Otázka ${i + 1} z ${r.ot.length}`, pod: 'skúška z pravidiel', text: e(r.ot[i][0]), volby: r.ot[i][1].map((t, k) => ({ t: e(t), f: () => { O[i] = k; if (i < r.ot.length - 1) daj(i + 1); else P.rob({ akcia: 'zskuska', o: O }, (q) => { this.stav(q.zb); h.snd.beep(q.dobre ? 990 : 300, 0.3); P.ukaz(q.dobre ? { nadpis: 'Skúška je hotová', text: 'Si späť v službe a zbraň máš pri sebe.', volby: [{ ...P.koniec, main: 1 }] } : { nadpis: 'Skúška nevyšla', text: `Správne odpovede: ${q.n} z 3. Skúsiť to môžeš hneď znova.`, volby: [{ t: 'Znova', main: 1, f: () => this.skuska() }, P.koniec] }); }); } })) }); daj(0); });
  }

  // ---------------------------------------------------------------- zasiahnutý hráč
  /** správa: zasiahol ma policajt */
  zasiahnuty(meno) { const { h } = this, p = h.peso(); this.schovaj(); if (p.on && !p.vo && !p.auto) { p.pad = LEZI; if (p.tretia) h.look.pitch = Math.min(h.look.pitch, -0.45); /* inak by ležiaca postava bola pod okrajom obrazu */ } h.snd.hit(0.8, 90); h.toast(`Policajt <b>${h.esc(meno)}</b> ťa zasiahol. O ${LEZI} sekúnd vstaneš, o nič neprídeš a 10 minút ťa žiadny výstrel netrafí. Prípad sa vyšetruje.`, 'bad', 10000); }

  krok(dt) {
    const { h } = this, p = h.peso(), sm = this.smie(); this.T += dt; if (this.tB > 0 && (this.tB -= dt) <= 0) this.bl.visible = false; if (this.tS > 0) this.tS -= dt; if ((this.von || this.z) && !sm && !this.ide) { this.zrusZasah(); this.schovaj(); }
    if (this.tVys > 0 && (this.tVys -= dt) <= 0 && this.D.vys) this.vysetri(); if (sm && !this.von /* hlásenie by prekrylo panel zbrane */ && !this.z && !h.misia().bezi && (this.tP -= dt) <= 0) { this.tP = 60; if (h.net.near(p.x, p.z, 90) < 90) this.ponukni(); } if (this.pon && performance.now() - this.pon > 6e4) { this.pon = 0; if (document.querySelector('.mt-volby[data-k=pol]') && /Hlásenie pre hliadku/.test(h.volby.el.textContent)) h.pol().zavri(); }
    if (this.z) { this.zasahKrok(); if (this.z) { this.z.v.krok(dt, this.T); this.z.o.krok(dt, this.T); } } for (const c of this.L) if (!c.prec) { c.krok(dt, this.T); if (c.nesu && !c.prec) c.nesu(); } if (this.L.length) this.L = this.L.filter((c) => !c.prec);
    if (this.von) { p.mieri = (G) => { G.rotation.y = p.pa = h.look.yaw; const R = G.userData.ruky, a = 1.5 + h.look.pitch; R[0].rotation.set(a, 0, 0.36); R[1].rotation.set(a, 0, -0.1); if (!this.mv) { const b = new Stavbar(); pistol(b); this.mv = new THREE.Mesh(b.build(), (this.mat ||= new THREE.MeshLambertMaterial({ vertexColors: true }))); } if (this.mv.parent !== R[1]) { R[1].add(this.mv); this.mv.position.set(0, 0, 0); this.mv.rotation.set(0, 0, 0); } }; this.el.hidden = false; }
  }
  /** po vykreslení postáv ostatných hráčov: zasiahnutý leží 10 s, potom vstane */
  poHracoch(dt) { for (const [id, q] of this.pady) { q.t += dt; const g = this.h.spoluhr.P.get(id); if (!g || q.t > LEZI + 0.8 || g.O) { if (g) { g.T[0].rotation.x = 0; g.T[0].position.y = 0; } this.pady.delete(id); continue; } const k = lezi(q.t); g.T[0].rotation.x = k * Math.PI / 2; g.T[0].position.y = k * 0.14; g.m.position.y = 1.98 - k * 1.4; } }
}
