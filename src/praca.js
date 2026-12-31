// Práca vlaku počas online misie: nakládka a vykládka, počítanie cestujúcich a pracoviská servisného vlaku na trati.
import { podielVyl } from './moje.js';
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { sprievodca } from './modely/vagony/ludia.js';
import { typ } from './moje.js';
import { supravaVlaku } from './misie.js';
import { POZY } from './clen.js';
import { efekty } from './efekty.js';
import { Nakladanie, useky } from './nakladanie.js';
import { Nasypka } from './nasypka.js';
import { Hubica } from './hubica.js';
import { Pristavenie, casti, CAST, PRED, ZA, POMALY, navyse } from './pristavenie.js';
import { navod } from './navod-nakladky.js';
import { dotyk } from './telefon.js';
import { naSkladke } from './zilina.js';
/** klimatizované vlastné vozne: cestujúci začínajú spokojnejší a nastúpi ich viac */
const pohodlie = (K) => { const poh = podielVyl(K, 'poh'); return poh ? { poh, sp: Math.round(60 + 20 * poh) } : {}; };

/** t = koľko sekúnd treba stáť; km = kontrolný úsek v metroch pri najviac vmax km/h */
export const NAKL_MS = 900000; // meškanie, ktoré vznikne nakládkou, sa neráta; rovnaký strop má server (includes/misie.php)
export const PRACE = {
  nakladka: { n: 'Nakládka', t: 75 }, vykladka: { n: 'Vykládka', t: 60 },
  podbitie: { n: 'Podbíjanie koľaje', t: 50, z: 'koľaj sadla, treba ju podbiť' }, podval: { n: 'Výmena podvalov', t: 55, z: 'treba vymeniť prasknuté podvaly' }, kolajnica: { n: 'Výmena koľajnice', t: 60, z: 'na koľajnici je trhlina, treba ju vymeniť' },
  trolej: { n: 'Oprava trakčného vedenia', t: 50, z: 'uvoľnil sa záves trolejového vedenia' }, izolator: { n: 'Výmena izolátora', t: 45, z: 'na stožiari praskol izolátor' }, strom: { n: 'Odstránenie stromu', t: 40, z: 'pri koľaji leží spadnutý strom' },
  sneh: { n: 'Odhadzovanie snehu', t: 45, z: 'na koľaji leží sneh' }, kamene: { n: 'Odpratanie kameňov', t: 45, z: 'na koľaji ležia kamene' }, // len úlohy na trati, src/trat-ulohy.js
  kontrola: { n: 'Kontrolná jazda', km: 1000, vmax: 40, z: 'odmeriame stav koľaje' },
};
/** ihličnaté vetvy okolo ležiaceho kmeňa, os = smer k vrcholcu; pri vrcholci sú kratšie */
export function vetvy(c, os, i) { const o = new THREE.Vector3(...os).normalize(), b = new THREE.Vector3(-o.z, 0, o.x), h = new THREE.Vector3(0, 1, 0), s = new THREE.Vector3(), Q = new THREE.Quaternion(), M = new THREE.Matrix4(), V1 = new THREE.Vector3(1, 1, 1), L = 1.75 - i * 0.24; for (let j = 0; j < 26; j++) { const f = j * 2.4, u = (j / 26 - 0.5) * 1.5, d = L * (0.8 + ((j * 7) % 5) * 0.08); s.copy(b).multiplyScalar(Math.cos(f)).addScaledVector(h, Math.sin(f)).addScaledVector(o, 0.75).normalize(); if (s.y < -0.12) s.y = -0.12; const p = s.clone().multiplyScalar(d / 2).addScaledVector(o, u); p.y += 0.28; c.geo(new THREE.ConeGeometry(0.2, d, 5), [0x20382a, 0x294631, 0x1b3024][j % 3], M.compose(p, Q.setFromUnitVectors(h, s.normalize()), V1)); } }
const PRE = { trolej: ['trolej', 'izolator', 'strom', 'trolej'], podbijanie: ['podbitie', 'podbitie', 'kontrola', 'podval'], kontrola: ['kontrola', 'kontrola', 'podbitie', 'strom'], sam: ['kontrola', 'strom', 'izolator', 'kontrola'], oprava: ['podval', 'kolajnica', 'podbitie', 'strom'] };
const km = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m');
const cas = (p) => (p.us ? p.us.n * CAST[p.typ] : PRACE[p.typ].t);
const naMieste = (p) => p.typ === 'nakladka' || p.typ === 'vykladka';

/** doplní do poriadku prácu a posunie časy; voz = súprava, VAG = vozne */
export function naplanuj(cp, druh, voz, VAG, rnd = Math.random, kd = null) {
  const kody = voz; /* aj s číslami vlastných vozňov */
  /* kd = { n, v } zo src/miesta-nakladky.js: nakladá a vykladá sa len tam, kde sa to robí aj v skutočnosti; inde vlak stojí už naložený */
  voz = voz.map(typ); // vlastný vozeň sa počíta ako jeho typ
  const B = cp.body, z = B.length - 1, posun = (i, ms) => { for (let k = i; k <= z; k++) { if (k > i || i === 0) B[k].pr += k ? ms : 0; B[k].od += ms; } }; cp.prace = [];
  if (druh === 'naklad' && voz.length) { const T = voz.filter((v) => VAG[v] && VAG[v].tara), nav = T.every((v) => VAG[v].autovoz) ? 0 : navyse(T.length, PRACE.nakladka.t) * 1000; if (kd && kd.n) posun(0, PRACE.nakladka.t * 1000 + 15000 + nav); cp.prace = []; if (kd && kd.n) cp.prace.push({ typ: 'nakladka', i: 0, g: 0, nav }); if (kd && kd.v) cp.prace.push({ typ: 'vykladka', i: z, g: 0 }); cp.tony = tony(voz, VAG); }
  else if (druh === 'servis') {
    const T = PRE[!voz.length ? 'sam' : voz.includes('UTR') || voz.includes('UPP') ? 'trolej' : voz.includes('UKO') || voz.includes('UZE') || voz.includes('UPK') ? 'oprava' : voz.length > 2 || voz.includes('UPS') ? 'podbijanie' : 'kontrola'], U = []; for (let i = 1; i <= z; i++) if (B[i].d - B[i - 1].d > 1900) U.push(i); const n = Math.min(4, U.length, 1 + Math.floor(B[z].d / 8000)); for (let k = 0; k < n; k++) { const i = U[Math.floor((k + 0.5) * U.length / n)], typ = T[(k + (rnd() * 4 | 0)) % 4]; cp.prace.push({ typ, i, f: 0.3 + rnd() * 0.4, g: 0 }); const o = PRACE[typ]; for (let q = i; q <= z; q++) { const ms = (o.t || 60) * 1000 + 100000; B[q].pr += ms; B[q].od += ms; } }
  } else if (druh !== 'rusen') cp.ludia = { kap: voz.reduce((a, v) => a + (VAG[v] && !VAG[v].nakl ? (v === 'DS' ? 0 : v === 'WR' || v === 'WRM' ? 12 : v === 'WL' || v === 'WLM' || v === 'WLP' ? 30 : v === 'BDH' ? 26 : v === 'LE' ? 54 : 62) : 0), 0) || 90, vo: 0, spolu: 0, ...pohodlie(kody.filter((v) => VAG[typ(v)] && !VAG[typ(v)].nakl)) };
  return cp;
}

/** misia na nakladacej koľaji: vlak sa nakladá za pomalej jazdy, treba na to viac času */
export function naKolaj(cp) { const p = cp.prace.find((q) => q.typ === 'nakladka'); if (!p) return; p.nas = 1; const ms = 210000 - (p.nav || 0); p.nav = 0; cp.body.forEach((b, i) => { if (i) b.pr += ms; b.od += ms; }); }

/** vlak s vozňami naloženými na násypke: už sa nenakladá, v cieli sa vyloží */
export function nalozeny(cp, voz, VAG, kd) { cp.tony = tony(voz.map(typ), VAG); cp.prace = kd && kd.v ? [{ typ: 'vykladka', i: cp.body.length - 1, g: 0 }] : []; return cp; }

/** vlak prevzatý z grafikonu je už naložený, v cieli sa vyloží; servisný má pracoviská pred sebou */
export function preber(cp, druh, T, VAG, kd) {
  if (druh === 'naklad') { const voz = supravaVlaku(druh, T.nazov, T.id); cp.co = T.nazov; cp.tony = tony(voz, VAG); cp.prace = kd && kd.v ? [{ typ: 'vykladka', i: cp.body.length - 1, g: 0 }] : []; } else if (druh === 'osobak' || druh === 'rychlik' || druh === 'ic' || druh === 'nocny') cp.ludia = { kap: druh === 'osobak' ? 200 : 420, vo: 0, spolu: 0 };
  return cp;
}
const tony = (voz, VAG) => Math.round(voz.reduce((a, v) => a + (VAG[v] && VAG[v].tara ? VAG[v].roz.mass - VAG[v].tara : 0), 0) / 1000);

export class Praca {
  constructor(o) { this.o = o; this.h = o.h; this.t = 0; this.tH = 0; this.d = null; this.nk = new Nakladanie(o); this.ns = new Nasypka(o, this); this.hub = new Hubica(o, this); this.pris = new Pristavenie(this); }
  /** cestujúci pri zastavení: časť vystúpi, noví nastúpia; v cieli vystúpia všetci */
  zastavka(c, i) {
    const L = c.ludia, b = c.body[i]; if (!L || !b || L.i === i || !b.zast) return; L.i = i; const s = this.o.st[b.st], kon = i >= c.body.length - 1, von = kon ? L.vo : Math.round(L.vo * (0.06 + Math.random() * 0.22) * (s && s.halt ? 0.5 : 1)), volne = L.kap - L.vo + von, dnu = kon ? 0 : Math.min(volne, Math.round(L.kap * (i ? 0.05 + Math.random() * 0.13 : 0.28 + Math.random() * 0.25) * (s && s.halt ? 0.35 : 1) * (0.7 + (L.sp ?? 60) / 200) * (1 + 0.15 * (L.poh || 0))) /* spokojní cestujúci prilákajú ďalších */);
    L.vo += dnu - von; L.spolu += dnu; L.dnu = dnu; L.von = von;
  }
  /** nákladný vlak nesmie odísť, kým sa nakladá */
  drzi(c) { const p = c && c.prace && c.prace[0]; if (p && p.typ === 'nakladka' && !p.stav && (p.nas || p.hub || (p.us && p.us.i) || this.h.S.stopped === c.body[0].st)) return true; const v = this.cestou(c); return !!(v && c.i === v.i + 1); }
  /** nedokončená vykládka uprostred trasy: v areáli papierne sa vyloží a prázdne vozne idú späť */
  cestou(c) { return (c && c.prace && c.prace.find((p) => p.typ === 'vykladka' && !p.stav && p.i < c.body.length - 1)) || null; }
  /** práca na starej stanici Kostoľany (src/kostolany.js) */
  kos(c) { return (c && c.prace && c.prace.find((p) => p.kos && !p.stav && c.i === p.i + 1)) || null; }
  zostava(c) { return !!(c.prace || []).find((p) => p.typ === 'vykladka' && !p.stav); }
  /** hotové práce pre server; pri nákladnom vlaku sa počíta aj nakládka a vykládka, ktorá sa v tej stanici nerobí */
  preServer(c) { const P = c.prace || []; if (P.length === 1 && P[0].kos >= 3) return P[0].stav ? 2 : 0; return this.hotovych(c) + ((c.tony || c.prazdne) && !P.some((p) => !naMieste(p)) ? Math.max(0, 2 - P.length) : 0); }
  hotovych(c) { return (c.prace || []).filter((p) => p.stav === 'hotova').length; }
  hovor(c, t) { this.o.radio('Dispečer údržby', `Vlak ${c.cislo}, ${t}`); }
  hotova(c, p) {
    p.stav = 'hotova'; this.d = null; if (naMieste(p)) this.napln(c); const n = PRACE[p.typ].n; this.h.snd.beep(990, 0.2);
    if (p.typ === 'nakladka') this.o.radio('Výpravca', `Vlak ${c.cislo}, je naložené${c.co ? ', veziete ' + c.co : ''}. Po povolení môžete odísť.`); else if (p.typ === 'vykladka' && p.i < c.body.length - 1) { c.co = 'prázdne vozne'; this.o.radio('Obsluha nakládky', `Vlak ${c.cislo}, všetko je dole. ${c.potom || 'Prejdite na druhé stanovište a vráťte prázdne vozne do stanice.'}`); } else if (p.typ === 'vykladka') { this.h.toast(p.kos === 4 ? '<b>Vozeň stojí na nových podvozkoch.</b> Môže ísť do sveta.' : p.kos === 3 ? '<b>Vozne sú zaistené.</b> Ráno ich môžu nakladať.' : '<b>Vyložené.</b> Náklad je v cieli.', 'ok'); this.o.dokonci(); } else { const z = c.prace.filter((q) => !q.stav).length; this.hovor(c, `${n.toLowerCase()}: hotovo. ${z ? 'Zostáva pracovísk: ' + z + '.' : 'To bolo posledné pracovisko, pokračujte do cieľa.'}`); }
    this.o.cpPanel();
  }
  /** nájde na trati miesto pre pracovisko: mimo tunela, mosta, priecestia a stanice */
  miesto(c, p) {
    const { S, net, celo } = this.h; if (p.m) return net.edges[p.m.e] ? p.m : null; const B = c.body, L = B[p.i].d - B[p.i - 1].d; if (p.ciel === undefined) p.ciel = S.dist + Math.max(700, Math.min(L - 700, L * p.f)); const r0 = p.ciel - S.dist; if (r0 > 2400) return null;
    const P = net.ahead(celo(1).l, 1, 3400), W = this.h.world; for (let r = Math.max(260, r0); r < r0 + 900; r += 60) { const q = P.find((x) => r >= x.d0 && r < x.d0 + x.len); if (!q) return null; const s = q.from + q.sign * (r - q.d0), E = net.edges[q.e], v = (l, m) => l.some((x) => s > x[0] - m && s < x[1] + m); if (v(E.tu, 60) || v(E.br, 40)) continue; const a = net.at(q.e, s); if (W.crossings.some((x) => Math.hypot(x.x - a.x, x.z - a.z) < 60) || this.o.st.some((x) => Math.hypot(x.x - a.x, x.z - a.z) < 320)) continue; return (p.m = { e: q.e, s: +s.toFixed(1), d: q.sign }); }
    if (r0 < 300) p.ciel += 500; return null;
  }
  /** vzdialenosť čela vlaku od miesta, za čelom záporná */
  kolko(m) { const { net, celo, center } = this.h; for (const q of net.ahead(celo(1).l, 1, 3600)) if (q.e === m.e && (m.s - q.from) * q.sign >= 0) return q.d0 + Math.abs(m.s - q.from); const a = net.at(m.e, m.s); return -Math.max(1, Math.hypot(a.x - center.x, a.z - center.z) - 8); }
  /** náklad vo vozňoch ide podľa nakládky a vykládky, vozeň po vozni */
  napln(c) {
    const V = this.h.vlak, n = c.prace.find((p) => p.typ === 'nakladka'), v = c.prace.find((p) => p.typ === 'vykladka'); if ((!v && !n) || !V.nakladne.length || (n && (n.nas || n.kos || n.hub) && !n.stav)) return;
    const p = n && n.stav !== 'vynechana' && !(v && v.g) ? n : v && v.g > 0 ? v : null; if (!p) return; const vy = p === v, h = p.stav === 'hotova' ? 1 : p.g / cas(p); if (p.uz === h) return; p.uz = h; const u = p.us && !p.stav ? p.us : null, k = u ? this.podiel(p) : h; V.naloz(vy ? 1 - k : k, vy ? 1 : 0, u ? u.n : useky(V.nakladne.length), u ? u.i : -1);
  }
  /** ide vlak smerom k miestu, kde sa má pokračovať? vtedy rýchlejšia jazda prácu nezruší */
  kStroju(p) { const d = p.us && p.us.m ? this.pris.kolko(p.us.m) : null; return d !== null && d * this.h.S.v * (this.h.S.flip < 0 ? -1 : 1) > 0; }
  /** hotový podiel práve robenej časti vlaku */
  podiel(p) { return Math.max(0, Math.min(1, p.g / CAST[p.typ] - p.us.i)); }
  /** nakládka alebo vykládka stojaceho vlaku; po každej hotovej časti treba vlak popotiahnuť */
  naloz(c, p, dt) {
    if (naSkladke()) return; /* vozne ešte nie sú pod prístreškom */ const vy = p.typ === 'vykladka'; if (p.us === undefined) { const ide = this.pris.zacni(p); if (ide) this.o.radio('Obsluha nakládky', `Vlak ${c.cislo}, ${vy ? 'vykladáme' : 'nakladáme'} na ${p.us.n} časti. ${this.pris.naZemi() ? 'Stojte, stroj prejde popri celom vlaku.' : 'Stojte, po každej časti vlak kúsok popotiahnete.'}`); else if (p.nav && !p.g) { c.body.forEach((q, i) => { if (i) q.pr -= p.nav; q.od -= p.nav; }); this.o.cpPanel(); } p.nav = 0; }
    const u = p.us; if (u && u.m) { this.nk.cakaj(); const d = this.pris.kolko(u.m); if (d !== null && (d > PRED || d < -ZA)) { p.st = 0; if (d < -ZA && !p.za) { p.za = 1; this.o.radio('Obsluha nakládky', `Vlak ${c.cislo}, zašli ste o ${Math.round(-d)} m ďalej. Zastavte a cúvnite, postup máte v paneli ${PRACE[p.typ].n}.`); } return; } if ((p.st = (p.st || 0) + dt) < 1.5) return; u.m = null; p.za = 0; p.st = 0; this.h.snd.beep(880, 0.15); this.o.radio('Obsluha nakládky', `Vlak ${c.cislo}, dobre, stojte. ${vy ? 'Vykladáme' : 'Nakladáme'} ${u.i + 1}. časť.`); }
    if (c.miesta && !this.h.S.power && this.h.S.brake < 4 && (this.o.st[c.body[p.i].st] || {}).areal) this.h.S.brake = 4; // v areáli stojí pri práci zabrzdený
    { const k = u ? this.podiel(p) : Math.min(1, p.g / cas(p)); this.nk.pracuj(vy, vy ? 1 - k : k, u); p.stroj = this.nk.ide ? 1 : 0; if (p.stroj) return; } p.g += dt; if (u && u.i < u.n - 1 && p.g >= (u.i + 1) * CAST[p.typ]) { p.g = (u.i + 1) * CAST[p.typ]; const m = this.pris.dalsia(p); if (m) this.nk.cakaj(); this.napln(c); this.o.radio('Obsluha nakládky', `Vlak ${c.cislo}, ${u.i}. časť je ${vy ? 'vyložená' : 'naložená'}. ${m ? `Popotiahnite o ${m} m, najviac ${POMALY} km/h.` : 'Zostaňte stáť, ďalšiu časť urobíme tu.'}`); return; }
    const k = u ? this.podiel(p) : Math.min(1, p.g / cas(p)); this.nk.pracuj(vy, vy ? 1 - k : k, u); if (p.g >= cas(p)) this.hotova(c, p);
  }
  krok(c) {
    const now = performance.now(), dt = Math.min(0.5, (now - this.t) / 1000); this.t = now; if (c.tony && !c.plne && this.h.vlak.nakladne.length) { c.plne = 1; const V = this.h.vlak; /* tu sa nenakladá, vlak stojí už naložený */ if (!(c.prace || []).some((p) => p.typ === 'nakladka') && c.i <= 1 && this.h.S.dist < 5 && V.uroven < 0.99) V.naloz(1, 0); } if (c.prace && c.prace.length) this.napln(c); const { S } = this.h, st = S.v === 0; if (!c.prace || !c.prace.length) { if (c.ludia && c.ludia.i === undefined) this.zastavka(c, 0); return; } let akt = null;
    { const p = c.prace[0], ms = Date.now() - c.body[0].od; if (p.typ === 'nakladka' && !p.stav && ms > (c.nakl || 0)) c.nakl = Math.min(NAKL_MS, ms); }
    { /* do stanice s vykládkou: stroj už stojí na mieste */ const p = c.prace.find((q) => !q.stav), b = p && p.typ === 'vykladka' && c.i === p.i && c.body[p.i], s = b && !p.kos && this.o.st[b.st]; if (s && !p.cakal && S.v > 1 && Math.hypot(s.x - this.h.center.x, s.z - this.h.center.z) < 650) { p.cakal = 1; const n = casti(this.h.vlak.nakladne.length); this.nk.priprav(s, n > 1 ? { n, i: 0 } : null); } }
    for (const p of c.prace) {
      if (p.stav) continue; const o = PRACE[p.typ]; if (p.kos) break; /* vedie ju src/kostolany.js */ if (p.nas || p.hub) { if (c.i > p.i + 1) { p.stav = 'vynechana'; continue; } break; }
      if (naMieste(p)) { const b = c.body[p.i], tu = S.stopped === b.st || !!(p.us && (c.hotovo || p.us.i) && (Math.abs(S.v) < 5 || this.kStroju(p))) /* pri popotiahnutí môže stred vlaku vyjsť z okolia stanice */; if (tu && st && c.i === p.i + 1) { akt = p; this.naloz(c, p, dt); } else if (p.typ === 'nakladka' && !tu && Math.abs(S.v) > 1) { p.stav = 'vynechana'; this.o.radio('Výpravca', `Vlak ${c.cislo}, odišli ste skôr, ako sa dokončila nakládka. Odmena bude nižšia.`); } else if (p.i < c.body.length - 1 && c.i > p.i && !tu && Math.hypot(this.o.st[b.st].x - this.h.center.x, this.o.st[b.st].z - this.h.center.z) > 700) { p.stav = 'vynechana'; this.o.radio('Výpravca', `Vlak ${c.cislo}, odišli ste skôr, ako sa náklad vyložil. Odmena bude nižšia.`); } break; }
      if (c.i > p.i) { p.stav = 'vynechana'; this.hovor(c, `pracovisko ${o.n.toLowerCase()} ste vynechali, urobí ho iný vlak.`); this.o.cpPanel(); continue; } if (c.i < p.i) break; akt = p; const m = this.miesto(c, p); if (!m) break; const d = (this.d = this.kolko(m));
      if (!p.h1 && d < 1700) { p.h1 = 1; this.hovor(c, o.km ? `o ${km(d)} začína kontrolný úsek dlhý 1 km, ${o.z}. Choďte najviac ${o.vmax} km/h.` : `o ${km(d)} je pracovisko: ${o.z}. Zastavte pri pracovníkoch v oranžovom.`); }
      if (o.km) { if (d < 0) { const v = Math.abs(S.v) * 3.6; if (v <= o.vmax + 3) { p.g += Math.abs(S.v) * dt; p.nad = 0; } else if (!p.nad) { p.nad = 1; this.h.toast(`Pri kontrolnej jazde choď najviac <b>${o.vmax} km/h</b>, rýchlejší úsek sa nepočíta.`, 'bad'); } if (p.g >= o.km) this.hotova(c, p); } }
      else if (st && d > -80 && d < 45) { p.g += dt; if (p.g >= o.t) this.hotova(c, p); } else if (d < -140 && !p.h2) { p.h2 = 1; this.hovor(c, 'prešli ste pracovisko. Zastavte a vráťte sa, kláves R mení smer. Ak pôjdete ďalej, práca sa nezapočíta.'); }
      break;
    }
    this.kresli(akt && akt.m && !akt.stav ? akt : null); if (now - this.tH > (akt && akt.us && akt.us.m ? 150 : 400)) { this.tH = now; const e = this.o.panel.querySelector('[data-pr]'); if (e) e.innerHTML = this.html(c); }
  }
  /** koľko ton je práve vo vozňoch */
  vaha(c) { const [a, b] = this.h.vlak.tony; return b ? (a > b - 0.5 ? Math.round(b) + ' t' : Math.round(a) + ' z ' + Math.round(b) + ' t') : c.tony + ' t'; }
  /** riadky do panela s poriadkom */
  html(c) {
    const e = this.h.esc, L = c.ludia; let H = ''; if (L) H += `<span>Vo vlaku <strong>${L.vo}</strong> ľudí${!L.hostia && L.i !== undefined && (L.dnu || L.von) ? `, nastúpilo ${L.dnu}, vystúpilo ${L.von}` : ''}${L.hostia ? '' : ' · spolu ' + L.spolu}</span>${this.h.partak.html(L)}`; if (c.co || c.tony) H += `<span>Náklad: ${e(c.co || 'zmiešaný')}${c.tony ? ', ' + this.vaha(c) : ''}</span>`; const P = c.prace || [], p = P.find((q) => !q.stav); if (!P.length) return H; const tr = P.filter((q) => !naMieste(q)); if (tr.length) H += `<span>Pracoviská: hotové ${tr.filter((q) => q.stav === 'hotova').length} z ${tr.length}</span>`; if (!p) return H;
    const o = PRACE[p.typ], k = Math.min(100, Math.round(p.g / (o.km || cas(p)) * 100)), d = this.d; let t = ''; if (p.nas) return H + this.ns.html(); if (p.hub) return H + this.hub.html(); if (this.kos(c)) return H + this.kosHtml(p); if (p.kos === 4) return H + this.kosHtml(p); if (p.kos === 3) return H + '<div class="boc"><b>Zaistiť vozne</b>pri rampe na starej stanici</div>'; if (this.vedie(c)) return H + this.poCastiach(p); if (p.typ === 'nakladka') t = 'stoj v stanici, kým sa nenaloží'; else if (p.typ === 'vykladka') t = c.hotovo ? 'stoj, vykladá sa' : c.vlecka ? 'na koľaji ' + this.o.st[c.vlecka].areal.v : 'v cieľovej stanici'; else if (!p.m || c.i !== p.i || d === null) t = `medzi stanicami ${e(this.o.meno(c.body[p.i - 1].st))} a ${e(this.o.meno(c.body[p.i].st))}`; else if (o.km) t = d > 0 ? `začne o ${km(d)}, najviac ${o.vmax} km/h` : `drž najviac ${o.vmax} km/h`; else t = d >= 45 ? `o ${km(d)}, zastav pri pracovníkoch` : d > -80 ? (this.h.S.v === 0 ? 'pracuje sa, stoj' : 'zastav tu') : `${km(-d)} za tebou, vráť sa (R)`;
    return H + `<div class="boc"><b>${o.n}</b>${t}${k > 0 ? `<i class="pg"><u style="width:${k}%"></u></i>` : ''}</div>`;
  }
  /** panel pri práci na starej stanici: rovnaký pokyn ako pri tlačidlách */
  kosHtml(p) { if (p.kos === 4) return `<div class="boc"><b>Výmena podvozkov</b><span>${this.h.esc((p.q && p.q.txt) || 'v hale pod žeriavom')}</span></div>`; const N = this.h.vlak.nakladne; return `<div class="boc"><b>${p.kos === 3 ? 'Zaistiť vozne' : p.kos === 'C' ? 'Vykládka' : 'Nakládka'}</b><span class="teraz">${this.h.esc((p.q && p.q.txt) || 'Stoj, pripravuje sa práca.')}</span>${p.kos === 3 ? '' : `<i class="nv">${N.map((w) => `<u><s style="height:${Math.round((w.nal || 0) * 100)}%"></s></u>`).join('')}</i>`}<small>${p.kos === 3 ? 'Misia sa skončí, keď budú vozne zaistené a výkoľajka späť na koľaji.' : p.kos === 'C' ? 'Misia sa skončí, keď bude socha stáť na rampe.' : 'Tlačidlá sú v okne navrchu. Zelená príde po naložení všetkých vozňov.' + this.meska()}</small></div>`; }
  /** panel pri nakládke a vykládke: čo má rušňovodič urobiť práve teraz, koľko je vo vozňoch a prečo svieti Stoj */
  poCastiach(p) {
    const u = p.us, vy = p.typ === 'vykladka', N = this.h.vlak.nakladne, d = u && u.m ? this.pris.kolko(u.m) : 0, od = u ? Math.round(u.i * N.length / u.n) : 0, po = u ? Math.round((u.i + 1) * N.length / u.n) : N.length, k = u ? this.podiel(p) : Math.min(1, p.g / cas(p)), i = Math.min(po, od + 1 + Math.floor(k * (po - od)));
    const q = p.stroj ? { t: 'Stoj, prichádza nakladací stroj.' } : navod(this.h.S, d, `${vy ? 'vykladá' : 'nakladá'} sa vozeň ${i} z ${N.length}${i < N.length ? `, potom ešte ${N.length - i}` : ', posledný'}`, dotyk), kl = this.h.klText || ((x) => x);
    return `<div class="boc${q.zle ? ' zle' : ''}"><b>${PRACE[p.typ].n}</b><span class="teraz">${kl(q.t)}</span><i class="nv">${N.map((w, i) => `<u${i >= od && i < po ? ' class="on"' : ''}><s style="height:${Math.round((w.nal || 0) * 100)}%"></s></u>`).join('')}</i><small>${vy ? (this.cestou(this.o.cp) ? this.o.cp.potom ? 'Po vyložení pôjdeš po vozne s meďou.' : 'Po vyložení sa vrátiš s prázdnymi vozňami do stanice.' : 'Misia sa skončí po vyložení všetkých vozňov.') : 'Na návestidle je Stoj. Zelená príde po naložení všetkých vozňov.' + this.meska()}</small></div>`;
  }
  /** počíta sa meškanie počas nakládky? */
  meska() { const c = this.o.cp, z = NAKL_MS - ((c && c.nakl) || 0); if (!c || !c.nakl) return ''; const s = Math.ceil(z / 1000); return z > 0 ? ` Meškanie sa počas nakládky nepočíta, ešte ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} min.` : ' <b>15 minút na nakládku sa minulo, meškanie sa už počíta.</b>'; }
  /** vedie hráča práve panel nakládky alebo vykládky? */
  vedie(c) { if (naSkladke()) return false; const p = (c.prace || []).find((q) => !q.stav); return !!(p && p.kos !== 4 && (p.kos ? c.i === p.i + 1 : p.nas || p.hub ? c.i <= p.i + 1 : naMieste(p) && this.h.vlak.nakladne.length && ((p.us && c.i === p.i + 1) || (this.h.S.v === 0 && c.i === p.i + 1 && this.h.S.stopped === c.body[p.i].st)))); }
  /** pracovisko servisného vlaku pre návod: { n, d, stoj, vmax, spat, p } */
  miestoPrace(c) {
    const p = (c.prace || []).find((q) => !q.stav), d = this.d; if (!p || naMieste(p) || c.i !== p.i || !p.m || d === null || d > 1700) return null; const o = PRACE[p.typ], n = `pri pracovníkoch: ${o.n.toLowerCase()}`;
    if (o.km) return d < o.vmax * 8 ? { vmax: o.vmax } : null; if (d < 45 && d > -80) return { stoj: `${o.n}, pracuje sa.` }; return d <= -80 ? { n, d: -d, spat: 1, p: 'Prešiel si pracovisko, vráť sa.' } : { n, d: d - 10, p: `${o.n}: ${o.z}.` };
  }
  /** prečo je na návestidle Stoj, krátko k údaju o návestidle */
  dovod(c) { const p = c && c.prace && c.prace[0]; return p && !p.nas && !p.hub && this.drzi(c) ? 'zelená po naložení' : ''; }
  skry() { if (this.G) { this.h.scene.remove(this.G); this.G.traverse((o) => { if (o.geometry && !o.userData.spol) o.geometry.dispose(); }); this.G = null; this.p = null; } this.d = null; }
  /** náradie do ruky podľa práce; i = poradie robotníka */
  nastroj(typ, i) {
    const b = new Builder(), Z = 0xe9b21a, C = 0x22262a, K = 0x9aa0a4; if (i === 4) return b.rod([0.02, -0.55, -0.05], [0.02, -0.55, -0.75], 0.014, 0xd8d8d2, 6).box(0.02, -0.42, -0.62, 0.02, 0.26, 0.34, 0xc4231d); if (typ === 'sneh') return b.rod([0.02, -0.35, 0.2], [0.02, -1.05, -0.5], 0.018, 0xb58a55, 6).box(0.02, -1.12, -0.6, 0.34, 0.03, 0.36, K); if (typ === 'podbitie') return b.box(0.18, -0.62, -0.2, 0.3, 0.34, 0.26, Z).rod([0.18, -0.78, -0.2], [0.18, -1.35, -0.42], 0.03, K, 7).box(0.18, -1.36, -0.43, 0.12, 0.08, 0.03, C); if (typ === 'strom') return i > 1 ? null : b.box(0.12, -0.62, -0.18, 0.2, 0.2, 0.34, 0xe8641c).box(0.12, -0.64, -0.62, 0.02, 0.09, 0.6, K); if (typ === 'kolajnica') return i % 2 ? b.rod([0.1, -0.5, 0], [0.1, -1.15, -0.5], 0.02, C, 6).box(0.1, -1.15, -0.5, 0.12, 0.12, 0.16, C) : b.box(0.14, -0.62, -0.25, 0.22, 0.24, 0.4, Z).geo(new THREE.CylinderGeometry(0.17, 0.17, 0.015, 18).rotateZ(Math.PI / 2), K, new THREE.Matrix4().setPosition(0.14, -0.72, -0.52)); if (typ === 'trolej' || typ === 'izolator') return b.rod([0.02, -0.5, -0.05], [0.02, -0.72, -0.3], 0.02, C, 6).box(0.02, -0.74, -0.32, 0.07, 0.05, 0.1, K); return b.rod([0.02, -0.35, 0.2], [0.02, -1.15, -0.55], 0.018, K, 6);
  }
  /** každý snímok: keď vlak stojí a pred ním je miesto, robotníci vojdú na koľaj a pracujú; keď sa vlak pohne, ustúpia */
  pracuj(p, t) {
    const dt = Math.min(0.1, Math.max(0.001, t - (this.tp || t))); this.tp = t; const { a, y, nx, nz } = this.os, st = p.robi || (Math.abs(this.h.S.v) < 0.05 && p.g > 0), pred = p.robi || (this.d !== null && this.d > 7), po = Math.min(1, (p.g || 0) / (p.t || PRACE[p.typ].t || 60)), typ = p.typ, E = efekty(this.h.scene), vys = typ === 'trolej' || typ === 'izolator';
    this.Z.forEach((g, i) => {
      const q = g.userData; let U = q.u0, O = q.o0, poza = i === 4 ? 'mava' : 'volny', ot = q.otoc; if (st && i < 4) { poza = typ === 'podbitie' || (typ === 'strom' && i < 2) ? 'stroj' : i % 2 ? 'klaci' : 'praca'; if (pred && !vys && typ !== 'strom') { O = i === 3 ? 1.75 : 1.35; U = q.u0 * 0.75 + (typ === 'podbitie' ? Math.sin(t * 0.12 + i) * 1.1 : 0); } if (typ === 'podval' && i > 1) { const k = (t * 0.11) % 1, c = k < 0.5 ? k * 2 : 2 - k * 2, s = c * c * (3 - 2 * c); U = (i === 2 ? -5.6 : -7.6) + s * 5.2; O = 3.3 - s * (pred ? 1.9 : 0.6); poza = 'nesie'; q.nes = k < 0.5; } if (typ === 'strom') { const n = Math.min(5, Math.floor(po * 6)); if (i < 2) { U = -4 + (5 - n) * 1.45 + (i ? -0.8 : 0.9); O = 3.5 - (5 - n) * 0.62 + 0.75; } else { const k = (t * 0.1 + i * 0.12) % 1, c = k < 0.5 ? k * 2 : 2 - k * 2; U = 2 - c * 9; O = 3.9; poza = 'nesie'; } } if (vys && i === 0) { U = 0; O = 2.93; } else if (vys && i === 1) { U = 0.35; O = 3.55; poza = 'tlaci'; } }
      const du = U - q.u, d0 = O - q.o, l = Math.hypot(du, d0), s = Math.min(l, 1.25 * dt); if (l > 0.02) { q.u += du / l * s; q.o += d0 / l * s; } const ide = l > 0.15; q.w += ((ide ? 1 : 0) - q.w) * Math.min(1, dt * 7); q.kr += dt * 5 * q.w; const hor = vys && i === 0 && st && !ide ? 3.55 : 0; q.hor += Math.max(-1.1 * dt, Math.min(0.8 * dt, hor - q.hor)); const b = this.bod(q.u, q.o); if (q.o < 1.9) b[1] = y - 0.19; g.position.set(b[0] - a.x, b[1] + q.hor, b[2] - a.z); if (ide) ot = Math.atan2(-(a.tx * du + nx * d0), -(a.tz * du + nz * d0)); let e = ot - (q.a ?? ot); while (e > Math.PI) e -= 6.283185; while (e < -Math.PI) e += 6.283185; q.a = (q.a ?? ot) + e * Math.min(1, dt * 6); g.rotation.set(0, q.a, 0); g.userData.hyb(q.kr, q.w, t + i); const P = ide && poza !== 'nesie' ? 'volny' : q.hor > 0.2 ? 'praca' : poza; (POZY[P] || POZY.volny)(g, t + i);
      if (!st || ide || i > 3) return; const v = [b[0] - Math.sin(q.a) * 0.55, b[1] + 0.12, b[2] - Math.cos(q.a) * 0.55]; if (typ === 'podbitie') E.daj('prach', v, [0, 0.5, 0], 9 * dt, 0.5, 0.12); else if (typ === 'kolajnica' && i % 2 === 0) E.daj('iskry', v, [-Math.sin(q.a) * -2.4, 1.6, -Math.cos(q.a) * -2.4], 70 * dt, 1.1, 0.03); else if (typ === 'strom' && i < 2) E.daj('piliny', [v[0], v[1] + 0.35, v[2]], [Math.sin(q.a) * 1.8, 0.8, Math.cos(q.a) * 1.8], 55 * dt, 0.8, 0.04); else if (vys && q.hor > 3.3 && Math.random() < dt * 0.8) E.daj('iskry', [b[0], b[1] + q.hor + 2.1, b[2]], [0, 0.5, 0], 10, 1.2, 0.03);
    });
    if (typ === 'podval') { if (!this.tm.podval) { const b = new Builder(); b.box(0, 0, 0, 2.3, 0.15, 0.26, 0x9c988e); this.tm.podval = new THREE.Mesh(b.build(), this.mat); this.tm.podval.castShadow = true; this.G.add(this.tm.podval); } const [q, r] = [this.Z[2], this.Z[3]], m = this.tm.podval; m.visible = st && !!q.userData.nes; m.position.copy(q.position).add(r.position).multiplyScalar(0.5); m.position.y += 0.88; m.rotation.y = Math.atan2(-(q.position.z - r.position.z), q.position.x - r.position.x); }
    if (typ === 'kolajnica' && st && po > 0.72) { const b = this.bod(-0.9, 0.75); E.daj('ohen', [b[0], y + 0.05, b[2]], [0, 1.3, 0], 40 * dt, 0.35, 0.1); E.daj('biely', [b[0], y + 0.3, b[2]], [0, 1.4, 0], 10 * dt, 0.3, 0.15); }
    for (const [i, k] of (this.tm.kusy || []).entries()) { const c = Math.max(0, Math.min(1, (po * 6 - (5 - i) - 0.55) / 0.45)), e = c * c * (3 - 2 * c); k.e.position.lerpVectors(k.z, k.do, e); k.e.position.y += Math.sin(e * Math.PI) * 0.8; }
  }
  /** pracovníci, náradie a výstražné terče vedľa koľaje */
  kresli(p) {
    if (this.p !== p) { const d = this.d; this.skry(); this.d = d; if (p) this.postav(p); this.p = p; } if (!this.G) return; const t = performance.now() / 1000; this.pracuj(p, t); this.maj.visible = t * 1.6 % 1 < 0.45;
  }
  postav(p) {
    const { net, scene } = this.h, land = this.h.world.land, a = net.at(p.m.e, p.m.s), y = net.y(p.m.e, p.m.s), nx = -a.tz, nz = a.tx, voz = (k) => net.near(a.x + nx * 4.2 * k, a.z + nz * 4.2 * k, 9, p.m.e), s = voz(1) >= voz(-1) ? 1 : -1, zem = (x, z) => { const h = land && land.t ? land.y(x, z, null) : null; return Math.max(y - 1.4, Math.min(y - 0.22, h === null ? y - 0.6 : h)); }, G = (this.G = new THREE.Group()), bod = (u, o) => { const x = a.x + a.tx * u + nx * o * s, z = a.z + a.tz * u + nz * o * s; return [x, o < 2.5 ? y - 0.24 : zem(x, z), z]; }; G.position.set(a.x, 0, a.z); const m = (this.mat = this.mat || new THREE.MeshLambertMaterial({ vertexColors: true })); this.Z = []; const strom = p.typ === 'strom';
    this.bod = bod; this.os = { a, y, nx: nx * s, nz: nz * s }; this.kt = 0; this.tp = 0; this.tm = {};
    if (!PRACE[p.typ].km) for (const [u, o, na, c] of [[-3.4, 2.9, 1, 0xf2d022], [-1.2, 2.5, 1, 0xf2d022], [1.4, 2.6, 1, 0xf4f4ee], [3.6, 3.1, 1, 0xf2d022], [6.4, 3.4, 0, 0xc4231d]]) { const g = sprievodca(m, { hore: 0xff6a12, dole: 0x2c3a52, ciapka: c, uniforma: 0, prazdne: 1 }), q = bod(u, o); g.position.set(q[0] - a.x, q[1], q[2] - a.z); g.rotation.y = na ? Math.atan2(nx * s, nz * s) : Math.atan2(a.tx, a.tz) + u; const T = this.nastroj(p.typ, this.Z.length); if (T) g.children[5].add(new THREE.Mesh(T.build(), m)); g.rotation.order = 'YXZ'; g.traverse((x) => { if (x.isMesh) x.castShadow = true; }); G.add(g); Object.assign(g.userData, { u, o, u0: u, o0: o, kr: u, w: 0, otoc: Math.atan2(nx * s, nz * s), hor: 0 }); this.Z.push(g); }
    const b = new Builder(), ry = Math.atan2(a.tx, a.tz), kv = (u, o, h, w, v, l, c) => { const q = bod(u, o); b.box(q[0] - a.x, q[1] + h, q[2] - a.z, w, v, l, c, ry); }, tyc = (u, o, h0, h1, r, c) => { const q = bod(u, o); b.rod([q[0] - a.x, q[1] + h0, q[2] - a.z], [q[0] - a.x, q[1] + h1, q[2] - a.z], r, c, 10); };
    for (const u of PRACE[p.typ].km ? [0] : [-45, 45]) { tyc(u, 2.6, -0.4, 1.75, 0.03, 0xd8d8d2); const q = bod(u, 2.6), R = new THREE.Matrix4().makeRotationX(Math.PI / 2).premultiply(new THREE.Matrix4().makeRotationY(ry)); b.geo(new THREE.CylinderGeometry(0.34, 0.34, 0.03, 24), 0xf4f4ee, R.clone().setPosition(q[0] - a.x, q[1] + 1.85, q[2] - a.z)); b.geo(new THREE.CylinderGeometry(0.28, 0.28, 0.045, 24), 0xff6a12, R.clone().setPosition(q[0] - a.x, q[1] + 1.85, q[2] - a.z)); }
    if (!PRACE[p.typ].km) { kv(5.4, 3.6, 0.35, 0.8, 0.7, 1.3, 0xe9b21a); kv(5.4, 3.6, 0.75, 0.6, 0.12, 1.0, 0x33383a); if (strom) { const D = this.tm.kusy = []; for (let i = 0; i < 6; i++) { const c = new Builder(), q0 = bod(-4 + i * 1.45, 3.7 - i * 0.62), q1 = bod(-4 + (i + 1) * 1.45, 3.7 - (i + 1) * 0.62), x0 = [(q0[0] + q1[0]) / 2, Math.max(q0[1], q1[1]), (q0[2] + q1[2]) / 2]; c.rod([q0[0] - x0[0], 0.3, q0[2] - x0[2]], [q1[0] - x0[0], 0.27, q1[2] - x0[2]], 0.2 - i * 0.018, 0x5c4029, 9); if (i > 1) vetvy(c, [q1[0] - q0[0], 0, q1[2] - q0[2]], i); const e = new THREE.Mesh(c.build(), m); e.castShadow = true; e.position.set(x0[0] - a.x, x0[1], x0[2] - a.z); G.add(e); const k = bod(-7.5 - (i % 3) * 0.45, 4.2 + Math.floor(i / 3) * 0.3); D.push({ e, z: e.position.clone(), do: new THREE.Vector3(k[0] - a.x, k[1] + Math.floor(i / 3) * 0.32, k[2] - a.z) }); } } else if (p.typ === 'trolej' || p.typ === 'izolator') { for (const o of [2.7, 3.15]) { tyc(0, o, 0, 5.2, 0.035, 0xc3c8c8); } for (let h = 0.4; h < 5.2; h += 0.35) kv(0, 2.92, h, 0.42, 0.035, 0.035, 0xc3c8c8); } else if (p.typ !== 'sneh' && p.typ !== 'kamene') for (let i = 0; i < 5; i++) kv(-6.6 + (i % 2) * 0.1, 3.3, 0.1 + i * 0.17, 0.26, 0.15, 2.3, i % 2 ? 0x9c988e : 0x8b877d); tyc(7.6, 3.2, 0, 1.6, 0.04, 0x33383a); }
    const o = new THREE.Mesh(b.build(), m); o.castShadow = o.receiveShadow = true; G.add(o); const q = bod(PRACE[p.typ].km ? 0 : 7.6, PRACE[p.typ].km ? 2.6 : 3.2); this.maj = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffa11a, fog: false })); this.maj.position.set(q[0] - a.x, q[1] + (PRACE[p.typ].km ? 2.4 : 1.7), q[2] - a.z); G.add(this.maj); scene.add(G);
  }
}
