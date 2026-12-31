// Misie zo skladu dreva pri stanici Piešťany (data/misie-piestany.json): kontrola kmeňov, sudy s bahnom, socha na žeriave a kmene pod obrysnicou.
// Prácu v areáli drží pole kos v rozpise jazdy (A = kmene, B = bahno, C = socha, D = ukladanie), miesta zastavenia sú v src/mondi.js, areál v src/modely/stavby/piestany-sklad.js.
// Vymyslené: obrysnica, nakladač, kotol s bahnom, čísla kmeňov a celý dej misií.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { Vlak } from './vlak.js';
import { efekty } from './efekty.js';
import { piesGeo, PIES_OS, PIES_RAMPA } from './modely/stavby/piestany-sklad.js';
import { socha } from './modely/vagony/piestany.js';
import { TRAMY } from './piestany-ulohy.js';

const NM = 161.3, BRANA = 24, ZL = 0xe3a81c, DK = 0x23272a, OC = 0x8d9599, KM = [0x9c7a50, 0x8a6a44, 0xa9875a], CELO = 0xd9bf92, PRUH = 31.6, NAKL = 6.5;
/** obrysnica: v = miesto v osi areálu, najviac km/h pod ňou; ložná dĺžka jednej strany vozňa v metroch, dovolený rozdiel strán v tonách */
export const OBRYS = { v: BRANA, lim: 10, dl: 12, t: 2 };
/** bahno: na koľko °C sa zohreje, koľko chladne za sekundu, od koľkých tečie a pri koľkých vyskočí veko, koľko sudov sa plní */
export const BAHNO = { od: 42, chlad: 0.28, hrej: 4, tecie: 38, var: 46, sudy: 8 };
const des = (x) => (Math.round(x * 100) / 100).toLocaleString('sk', { minimumFractionDigits: 2 }), pol = (x) => x.toLocaleString('sk'), hl = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const cele = (rnd, a, b) => a + Math.floor(rnd() * (b - a + 1)), mies = (L, rnd) => { for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };

/** kmene na kontrolu: c = číslo, l = dĺžka na liste, m = nameraná, h a t = letokruhy na hrubšom a tenšom konci. Strom má dole vždy viac letokruhov ako hore, zlepený kmeň to má naopak. */
export function kmene(n, rnd = Math.random) {
  const C = new Set(); while (C.size < n) C.add(cele(rnd, 11, 98)); const L = [...C].map((c) => { const l = cele(rnd, 14, 19) / 2, h = cele(rnd, 58, 96); return { c, l, m: l, h, t: h - cele(rnd, 7, 19) }; });
  const z = cele(rnd, Math.ceil(n / 3), n - 3), F = L[z]; F.zly = 1; F.m = F.l + 0.34; F.t = F.h + cele(rnd, 14, 27); // schovaný obraz
  let i = 0; for (const k of mies(L.map((_, j) => j).filter((j) => j !== z), rnd).slice(0, 3)) L[k].m = L[k].l + (i++ ? 0.02 : 0.31); // nevinné odchýlky: raz väčšia, dvakrát len meracie pásmo
  return L;
}
/** voľné miesto na rampe medzi stohmi, kam žeriav uloží šesťmetrovú sochu (od, do pozdĺž koľaje) */
const VOLNE = [-3.4, 24.4];
/** štyri zväzky pre jeden vozeň, ktoré sa dajú uložiť po dva na každú stranu: l = dĺžka v m, t = hmotnosť v tonách */
export function zvazky(rnd = Math.random) {
  for (;;) { const a = cele(rnd, 8, 15) / 2, b = OBRYS.dl - a - cele(rnd, 0, 1) / 2, c = cele(rnd, 8, 15) / 2, d = OBRYS.dl - c - cele(rnd, 0, 1) / 2, v = (l) => Math.max(3, Math.round(l * (0.9 + rnd() * 0.7))), B = [a, b, c, d].map((l) => ({ l, t: v(l) })); if (Math.abs(a - c) < 1 && Math.abs(a - d) < 1) continue; if (Math.abs(B[0].t + B[1].t - B[2].t - B[3].t) <= OBRYS.t) return mies(B, rnd); }
}
/** súčty strán: [[m, t], [m, t]] */
export const sucty = (B, S) => B.reduce((o, q, i) => { if (S[i] !== undefined) { o[S[i]][0] += q.l; o[S[i]][1] += q.t; } return o; }, [[0, 0], [0, 0]]);
/** čo na vozni nesedí; '' = všetko v poriadku */
export function chyba(B, S) { const [a, b] = sucty(B, S), d = Math.max(a[0], b[0]); return d > OBRYS.dl ? `Kmene ${a[0] > b[0] ? 'pri rampe' : 'na druhej strane'} majú spolu ${pol(d)} m, za sebou sa nezmestia a vybočujú von.` : Math.abs(a[1] - b[1]) > OBRYS.t ? `Vozeň sa nakláňa, jedna strana je o ${Math.abs(a[1] - b[1])} t ťažšia.` : ''; }

const STAV = { c: null };
/** obrysnica: do koľkých km/h sa pod ňou ide a čo má hráč robiť; null = vlak pod ňu nejde */
export const obrysnica = (c) => (c && c.pieB && !c.pieB.ok ? { lim: OBRYS.lim, stoj: c.pieB.stoj ? 'Vozeň sa pod obrysnicou nezmestil, prelož kmene tlačidlom.' : '', dalej: 'Celý vlak prejde pod obrysnicou, najviac 10 km/h.' } : null);

export class Piestany {
  /** h = { S, net, scene, center, vlak(), volby, snd, online(), spol, toast } */
  constructor(h) { this.h = h; this.t = 0; this.nv = 30; this.f = 0; this.mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.1, side: THREE.DoubleSide }); }
  get cp() { const o = this.h.online(); return this.h.S.online && !this.h.S.sleduj && o ? o.cp : null; }
  get p() { const c = this.cp; return (c && c.prace && c.prace.find((q) => typeof q.kos === 'string' && !q.stav)) || null; }
  ukaz(o) { if (!o && !this.pan) return; this.h.volby.ukaz('piestany', o); this.pan = !!o; }
  hovor(kto, t) { this.h.online().radio(kto, `Vlak ${this.cp.cislo}, ${t}`); }
  stoj() { const { S } = this.h; S.power = 0; if (S.brake < 4) S.brake = 4; }
  panel(q, nadpis, pod, text, volby = []) { q.txt = text; this.ukaz({ nadpis, pod, text, volby }); }

  krok(dt) {
    this.t += dt; const c = this.cp, p = this.p, { S } = this.h, ide = p && c.i === p.i + 1 && S.run && !S.havaria; this.scena(dt, c);
    if (c && c.misia && c.misia.vl === 'hpie2' && !c.hotovo) { const b = c.body[c.i - 1]; if (b && b.uvrat && b.stav && !ide && b.od > Date.now() + 5000) b.od = Date.now() + 5000; }
    if (ide) { if (!p.q) p.q = { f: '', i: 0, j: 0, t: 0 }; p.q.t += dt; S.v = 0; this.stoj(); this['prac' + p.kos](c, p, p.q, dt); if (p.stav) this.ukaz(null); return; }
    if (c && c.pieB && !c.pieB.ok && S.run && !S.havaria && this.brana(c, c.pieB, dt)) return; this.ukaz(null);
  }
  hotova(c, p) { this.h.vlak().odvaz(); this.h.online().praca.hotova(c, p); const b = c.body[p.i], t = Date.now() + 45000; if (b && b.od < 8e15 && b.od > t) b.od = t; /* naložené skôr, netreba čakať na čas z rozpisu */ }

  // ------------------------------------------------------------ A: kmeň, ktorý nesedí
  pracA(c, p, q) {
    const V = this.h.vlak(), N = V.nakladne, n = N.length * 3, { snd } = this.h, NA = 'Kontrola kmeňov'; if (!q.L) { V.naloz(0, 0); q.L = kmene(n); q.uz = []; q.f = 'pozri'; q.t = 0; this.hovor('Nakladač', 'v každom zväzku je navrchu jeden očíslovaný kmeň. Povedzte, či sedí s nákladným listom. Strom má dole vždy viac letokruhov ako hore.'); }
    const k = q.L[q.i], w = N[Math.floor(q.i / 3)], pod = `${q.i + 1}. kmeň z ${n}`;
    if (q.f === 'pozri') {
      this.kam(w); const roz = k.m - k.l, sedi = `List: číslo ${k.c}, ${des(k.l)} m. Pásmo ukazuje ${des(k.m)} m${roz ? `, o ${Math.round(roz * 100)} cm viac` : ''}.`, let_ = q.vid ? ` Letokruhy: na hrubšom konci ${k.h}, na tenšom ${k.t}.` : '';
      return this.panel(q, NA, pod, sedi + let_ + (q.zle ? ` ${q.zle}` : ''), [...(q.vid ? [] : [{ t: 'Pozrieť letokruhy', f: () => { q.vid = 1; snd.beep(760, 0.07); } }]), { t: 'Naložiť', main: 1, f: () => { q.f = 'nesie'; q.t = 0; q.zle = ''; if (k.zly) q.usiel = 1; snd.hit(0.3, 120); } }, { t: 'Odložiť, nesedí', f: () => { if (!k.zly) { q.zle = q.vid ? 'Letokruhov dole je viac, je to jeden poctivý strom.' : 'Dĺžka sama nestačí, pozri letokruhy.'; q.vid = 1; snd.beep(300, 0.2); return; } q.f = 'nasiel'; q.t = 0; snd.beep(990, 0.25); } }]);
    }
    if (q.f === 'nesie') { this.kam(w); if (this.ide_(q)) return this.panel(q, NA, pod, 'Nakladač ide k vozňu.'); const g = Math.min(1, q.t / NAKL); this.robi = { g, w }; this.panel(q, NA, pod, `Nakladač ukladá zväzok s kmeňom ${k.c}.`); if (g >= 0.72) Vlak.nalozVoz(w, ((q.i % 3) + 1) / 3); if (g >= 1) { this.robi = null; q.i++; q.vid = 0; q.t = 0; q.f = 'pozri'; if (q.i >= n) { q.f = q.nas ? 'koniec' : 'znova'; if (!q.nas) this.hovor('Nakladač', 'váha nesedí, jeden kmeň je dutý a ušiel nám. Nájdite ho podľa letokruhov, vlak zatiaľ nepustím.'); } } return; }
    if (q.f === 'nasiel') {
      const T = [[`Kmeň ${k.c} má dole ${k.h} letokruhov a hore ${k.t}. Strom takto nerastie, sú to dva kusy zlepené dokopy.`, 'Rozpojiť kmeň'], ['V dutine je zrolované plátno v olejovom papieri. Je to ukradnutý obraz, ktorý hľadá celé Slovensko.', 'Uložiť obraz do kabíny'], ['Obraz odovzdáš polícii v Leopoldove. Kupec nesmie nič tušiť, preto ide vlak načas a s plným nákladom.', 'Naložiť náhradný kmeň']][q.j];
      return this.panel(q, 'Dutý kmeň', pod, T[0], q.t < 1 ? [] : [{ t: T[1], main: 1, f: () => { snd.hit(0.3, 160); q.t = 0; if (++q.j >= 3) { q.nas = 1; q.j = 0; delete k.zly; if (q.usiel) q.f = 'koniec'; else q.f = 'nesie'; } } }]);
    }
    if (q.f === 'znova') {
      if (!q.K) { const z = q.L.findIndex((x) => x.zly), O = mies(q.L.map((_, i) => i).filter((i) => i !== z), Math.random).slice(0, 3); q.K = mies([z, ...O], Math.random); }
      return this.panel(q, 'Ktorý kmeň je dutý?', 'letokruhy dole a hore', q.zle || 'Živý strom má dole vždy viac letokruhov ako hore. Vyber kmeň, pri ktorom to nesedí.', q.K.map((i) => ({ t: `Kmeň ${q.L[i].c}: dole ${q.L[i].h}, hore ${q.L[i].t}`, f: () => { if (!q.L[i].zly) { q.zle = `Kmeň ${q.L[i].c} je v poriadku, dole má letokruhov viac. Hľadaj ďalej.`; snd.beep(300, 0.2); return; } q.i = i; q.j = 0; q.f = 'nasiel'; q.t = 0; snd.beep(990, 0.25); } })));
    }
    this.hotova(c, p); this.hovor('Nakladač', 'všetko je naložené. Choďte do Leopoldova a o plátne nikomu ani slovo.');
  }

  // ------------------------------------------------------------ B: bahno nepočká
  pracB(c, p, q, dt) {
    const V = this.h.vlak(), N = V.nakladne, { snd } = this.h, n = BAHNO.sudy, NA = 'Sudy s bahnom', naV = Math.ceil(n / N.length), w = N[Math.min(N.length - 1, Math.floor(q.i / naV))], E = efekty(this.h.scene);
    if (!q.f) { V.naloz(0, 0); q.T = BAHNO.od; q.f = 'plni'; q.vtip = [2, 5]; this.hovor('Vedúca skladu', `bahno v kotle chladne. Plňte ho do sudov medzi ${BAHNO.tecie} a ${BAHNO.var} stupňami. Studené stuhne a horúcemu vyskočí veko.`); }
    q.T = Math.max(24, q.T - BAHNO.chlad * dt * (q.f === 'skladnik' ? 0.4 : 1)); for (const v of N) Vlak.kryt(v, v === w ? { s: this.stranaHaly(v), z: 0.1 } : null, dt); this.para = Math.max(0, (q.T - 30) / 20);
    const tep = `V kotle je ${Math.round(q.T)} °C.`, pod = `${Math.min(q.i + 1, n)}. sud z ${n}`, hrej = { t: 'Prihriať bahno', f: () => { q.T += BAHNO.hrej; snd.beep(520, 0.12); q.zle = ''; } };
    if (q.f === 'plni') {
      if (q.i >= n) { for (const v of N) { Vlak.nalozVoz(v, 1); Vlak.kryt(v, null, 1e9); } this.para = 0; this.hotova(c, p); this.hovor('Vedúca skladu', 'sudy sú plné, veká držia a skladníci sú spočítaní. Aspoň dúfam. Vytlačte vozne pred stanicu a choďte.'); return; }
      const rada = q.T < BAHNO.tecie ? 'Je husté ako asfalt, najprv ho prihrej.' : q.T >= BAHNO.var ? 'Je príliš horúce, chvíľu počkaj.' : 'Tečie akurát.';
      return this.panel(q, NA, pod, `${q.zle ? q.zle + ' ' : ''}${tep} ${rada}`, [{ t: 'Naplniť sud', main: q.T >= BAHNO.tecie && q.T < BAHNO.var, f: () => { q.zle = ''; q.t = 0; if (q.T < BAHNO.tecie) { q.zle = 'Bahno stuhlo v lieviku a nevytieklo.'; snd.hit(0.4, 60); return; } if (q.T >= BAHNO.var) { q.zle = 'Buch! Veko vyletelo až pod strechu a sud treba umyť.'; q.f = 'veko'; snd.hit(0.7, 230); const P = new THREE.Vector3(); w.G.getWorldPosition(P); E.daj('para', [P.x, P.y + 2.6, P.z], [0, 2.4, 0], 26, 1.2, 0.8); return; } q.f = 'tecie'; snd.hit(0.25, 90); } }, hrej]);
    }
    if (q.f === 'veko') { this.panel(q, NA, pod, q.zle); if (q.t > 4) q.f = 'plni'; return; }
    if (q.f === 'tecie') { this.panel(q, NA, pod, `Bahno tečie do suda. ${tep}`, [hrej]); if (q.t < 3.5) return; q.i++; Vlak.nalozVoz(w, Math.min(1, ((q.i - 1) % naV + 1) / naV)); q.t = 0; q.f = q.vtip.includes(q.i - 1) ? 'skladnik' : 'plni'; q.zle = ''; return; }
    const S = q.i < 4 ? ['V sude, ktorý si práve naplnil, sedí skladník Milan po krk v bahne. Vraj ho seklo v krížoch a lekár odporúča tri týždne.', 'Milan odchádza, chrbát má rovný ako koľajnicu. Sud treba doliať.', 'Milan zaspal a chrápe do suda. O chvíľu k nemu prelezie druhý.'] : ['Ďalší sud je podozrivo ťažký. Pozerá z neho Milan aj jeho švagor a hrajú karty.', 'Švagor vylieza a pýta sa, či je to na poisťovňu. Sud treba doliať.', 'Dali ďalšie kolo. Vedúca skladu sa už pozerá na hodinky.'];
    this.panel(q, 'Skladník v sude', pod, q.spi ? S[2] : S[0], q.t < 1 ? [] : [{ t: 'Vyhnať zo suda', main: 1, f: () => { q.f = 'plni'; q.i--; q.vtip = q.vtip.filter((x) => x !== q.i); q.zle = S[1]; q.spi = 0; q.t = 0; snd.beep(880, 0.15); } }, ...(q.spi ? [] : [{ t: 'Nechať ho ešte chvíľu', f: () => { q.spi = 1; q.t = 0; snd.beep(420, 0.2); } }])]);
  }
  /** strana vozňa, na ktorej je sklad: 1 alebo −1 v osi x vozňa */
  stranaHaly(w) { if (!this.G) return 1; const a = this.G.localToWorld(new THREE.Vector3(0, 0, 0)); return w.G.worldToLocal(a).x > 0 ? 1 : -1; }

  // ------------------------------------------------------------ C: socha na žeriave
  /** druhý hráč, ktorý podkladá trámy, alebo null */
  druhy() { const s = this.h.spol, d = s && s.d; return d && d.vediem && d.rola === 'vozmajster' && s.druhy() ? d : null; }
  posli(b) { if (this.ide) return; this.ide = 1; Promise.resolve(this.h.spol.volaj(b)).catch(() => {}).finally(() => { this.ide = 0; }); }
  pracC(c, p, q, dt) {
    const V = this.h.vlak(), w = V.voz.find((v) => v.t.m.id === 'SOH'), { snd } = this.h, NA = 'Žeriav na rampe', n = TRAMY.length; if (!w || !w.nk) return this.hotova(c, p);
    if (!q.f) { q.f = 'pride'; q.nak = 0; this.hovor('Žeriavnik', 'nadvihnite sochu len o kúsok a počkajte, kým sa pod ňu podloží trám. Bez neho sa vozeň nakloní a dvadsaťdva ton skĺzne.'); }
    if (this.Z && this.zv !== undefined) { const v = this.G.worldToLocal(w.G.getWorldPosition(new THREE.Vector3())).z, d = v - this.zv; this.zv += Math.max(-1.6 * dt, Math.min(1.6 * dt, d)); if (q.f === 'pride') { this.panel(q, NA, '', 'Žeriav sa presúva k soche.'); if (Math.abs(d) < 0.1) { q.f = 'zdvih'; q.t = 0; } return; } } else if (q.f === 'pride') { if (q.t > 4) q.f = 'zdvih'; return this.panel(q, NA, '', 'Žeriav sa pripravuje.'); }
    const D = this.druhy(), bit = 2 + q.j; w.nk.visible = false; this.soch(w, q, dt);
    if (q.f === 'zdvih') return this.panel(q, NA, `${q.j + 1}. zdvih z ${n}`, `${q.j ? 'Trám drží. ' : ''}Zdvihni sochu o ďalších dvadsať centimetrov.`, q.t < 1 ? [] : [{ t: 'Zdvihnúť o kúsok', main: 1, f: () => { q.f = 'caka'; q.t = 0; q.cak = 0; snd.hit(0.4, 55); } }]);
    if (q.f === 'caka') {
      q.cak += dt; if (D && !(D.karc > bit) && q.cak > 1 && (q.tp || 0) < this.t) { q.tp = this.t + 2; this.posli({ akcia: 'karstoj', i: bit }); } const hot = D ? D.kar >> bit & 1 : 0; if (hot) { q.f = q.j + 1 < n ? 'zdvih' : 'prenes'; q.j++; q.t = 0; snd.hit(0.5, 90); return; }
      if (D && q.cak < 180) return this.panel(q, NA, `${q.j + 1}. zdvih z ${n}`, `Vozeň sa nakláňa. Nehýb žeriavom, ${D.meno || 'druhý hráč'} podkladá trám.`);
      return this.panel(q, NA, `${q.j + 1}. zdvih z ${n}`, 'Vozeň sa nakláňa. Podlož trám skôr, než zdvihneš ďalej.', q.cak < 1.5 ? [] : [{ t: 'Podložiť trám', main: 1, f: () => { if (D) this.posli({ akcia: 'karstoj', i: bit, bez: 1 }); q.f = q.j + 1 < n ? 'zdvih' : 'prenes'; q.j++; q.t = 0; snd.hit(0.5, 90); } }]);
    }
    if (q.f === 'prenes') return this.panel(q, NA, 'posledný zdvih', 'Socha leží rovno na trámoch. Teraz ju zdvihni celú a prenes na rampu.', q.t < 1 ? [] : [{ t: 'Preniesť na rampu', main: 1, f: () => { q.f = 'let'; q.t = 0; snd.hit(0.4, 50); } }]);
    if (q.f === 'let') { this.panel(q, NA, '', q.t < 5 ? 'Socha je vo vzduchu. Nikto pod ňu nesmie.' : q.t < 11 ? 'Žeriav sa pomaly otáča nad rampu.' : 'Socha si sadá na rampu.'); if (q.t > 15) { q.f = 'ticho'; q.t = 0; snd.hit(0.8, 38); } return; }
    this.panel(q, NA, '', 'Dvadsaťdva ton stojí na rampe. Chvíľu je úplné ticho.'); if (q.t > 4) { Vlak.nalozVoz(w, 0); this.hotova(c, p); }
  }
  /** socha pri práci: leží na vozni, dvíha sa a nakláňa, potom ide oblúkom na rampu */
  soch(w, q, dt) {
    if (!this.G) return; if (!this.Sg) { const b = new Builder(); socha(b, 0); this.Sg = this.mesh(b); this.G.add(this.Sg); this.Tr = []; for (let i = 0; i < TRAMY.length; i++) { const t = new Builder(); for (const z of [-2.4, 2.4]) t.box(0, 0, z, 1.5, 0.17, 0.26, 0xa98a5c); const m = this.mesh(t); m.visible = false; this.G.add(m); this.Tr.push(m); } }
    const P = this.G.worldToLocal(w.G.localToWorld(new THREE.Vector3(0, 1.42, 0))), y0 = P.y, kr = (q.f === 'caka' ? q.j + Math.min(1, q.cak / 1.5) : q.j) * 0.19, nk = q.f === 'caka' ? 0.085 * Math.min(1, q.cak / 2) : 0; q.nak += (nk - q.nak) * Math.min(1, dt * 3);
    const t = q.f === 'let' ? q.t : q.f === 'ticho' ? 99 : 0, a = hl(t / 5), o = hl((t - 5) / 6), d = hl((t - 11) / 4), u = P.x + (24.6 - P.x) * o, v = P.z + (Math.max(VOLNE[0], Math.min(VOLNE[1], P.z)) - P.z) * o, y = d >= 1 ? PIES_RAMPA.y : (y0 + kr) + a * 4.4 + (PIES_RAMPA.y - y0 - kr - 4.4) * d; this.Sg.position.set(u, y, v); this.Sg.rotation.set(0, o * 0.5, q.nak);
    this.Tr.forEach((m, i) => { m.visible = i < q.j; m.position.set(P.x, y0 + 0.08 + i * 0.19, P.z); }); this.hak = [u, y + 1.1, v];
  }

  // ------------------------------------------------------------ D: ukladanie kmeňov a obrysnica
  pracD(c, p, q) {
    const V = this.h.vlak(), N = V.nakladne, n = N.length, { snd } = this.h, NA = 'Ukladanie kmeňov'; if (!q.W) { V.naloz(0, 0); q.W = N.map(() => ({ B: zvazky(), S: [] })); q.f = 'vyber'; this.hovor('Nakladač', `povedzte, na ktorú stranu vozňa mám zväzok uložiť. Na jednu sa zmestí ${OBRYS.dl} metrov za sebou a rozdiel strán smie byť najviac ${OBRYS.t} tony. Potom vás zmeria obrysnica.`); }
    const w = N[q.i], W = q.W[q.i], pod = `${q.i + 1}. vozeň z ${n}`; if (!w) { c.pieB = { W: q.W, i: 0 }; this.hotova(c, p); this.hovor('Nakladač', 'choďte krokom pod obrysnicu, najviac 10 km/h. Keď zazvoní, vozeň preložíme.'); return; }
    const [R, D] = sucty(W.B, W.S), na = `Pri rampe ${pol(R[0])} m a ${R[1]} t, na druhej strane ${pol(D[0])} m a ${D[1]} t.`; this.kam(w);
    if (q.f === 'vyber') {
      if (q.j >= 4) return this.panel(q, NA, pod, `${na} Vozeň je plný.`, [{ t: q.i + 1 < n ? 'Stiahnuť popruhy, ďalší vozeň' : 'Stiahnuť popruhy, ideme', main: 1, f: () => { q.i++; q.j = 0; snd.hit(0.4, 110); } }, ...this.vymeny(W, () => { q.f = 'pres'; q.t = 0; })]);
      const k = W.B[q.j], z = W.B.slice(q.j + 1), daj = (s) => () => { W.S[q.j] = s; q.f = 'nesie'; q.t = 0; snd.hit(0.3, 120); }, m = (s) => W.S.filter((x) => x === s).length < 2;
      return this.panel(q, NA, pod, `Na rade je zväzok ${pol(k.l)} m, ${k.t} t. ${z.length ? `Potom ${z.map((x) => `${pol(x.l)} m a ${x.t} t`).join(', ')}. ` : ''}${q.j ? na : 'Na každú stranu patria dva zväzky.'}`, [...(m(0) ? [{ t: 'Uložiť k rampe', f: daj(0) }] : []), ...(m(1) ? [{ t: 'Uložiť na druhú stranu', f: daj(1) }] : [])]);
    }
    if (this.ide_(q)) return this.panel(q, NA, pod, 'Nakladač ide k vozňu.'); const g = Math.min(1, q.t / NAKL); this.robi = { g, w, s: W.S[Math.min(3, q.j)] }; this.panel(q, NA, pod, `${q.f === 'pres' ? 'Nakladač prekladá zväzky.' : 'Nakladač ukladá zväzok.'} ${na}`); if (q.f === 'nesie' && g > 0.72) Vlak.nalozVoz(w, (q.j + 1) / 4); if (g >= 1) { if (q.f === 'nesie') q.j++; q.f = 'vyber'; this.robi = null; }
  }
  /** výmena jedného zväzku pri rampe s jedným na druhej strane */
  vymeny(W, po) { const A = [0, 1, 2, 3].filter((i) => !W.S[i]), B = [0, 1, 2, 3].filter((i) => W.S[i]), o = []; for (const a of A) for (const b of B) if (o.length < 3 && (a !== A[0] || b !== B[0] || 1)) o.push([a, b]); return o.map(([a, b]) => ({ t: `Vymeniť ${pol(W.B[a].l)} m a ${W.B[a].t} t za ${pol(W.B[b].l)} m a ${W.B[b].t} t`, f: () => { W.S[a] = 1; W.S[b] = 0; this.h.snd.hit(0.4, 130); po(); } })); }
  /** vlak ide pod obrysnicou: každý vozeň sa zmeria, zlý vlak zastaví a kmene sa preložia na mieste. true = panel je obsadený */
  brana(c, b, dt) {
    const { S, snd } = this.h, N = this.h.vlak().nakladne, w = N[b.i]; if (!w || !this.G) { b.ok = !w; if (b.ok && !b.pov) { b.pov = 1; this.hovor('Nakladač', 'obrysnica mlčí, celý náklad sedí. Šťastnú cestu.'); } return false; }
    const v = this.G.worldToLocal(w.G.getWorldPosition(new THREE.Vector3())).z, W = b.W[b.i]; if (b.stoj) {
      S.power = 0; if (S.brake < 5) S.brake = 5; if (Math.abs(S.v) > 0.05) return false; this.kam(w); b.t = (b.t || 0) + dt; const [R, D] = sucty(W.B, W.S), na = `Pri rampe ${pol(R[0])} m a ${R[1]} t, na druhej strane ${pol(D[0])} m a ${D[1]} t.`, pod = `${b.i + 1}. vozeň z ${N.length}`;
      if (b.robi) { if (this.ide_(b)) { this.panel(b, 'Obrysnica', pod, 'Nakladač ide k vozňu.'); return true; } const g = Math.min(1, b.t / NAKL); this.robi = { g, w }; this.panel(b, 'Obrysnica', pod, 'Nakladač prekladá zväzky.'); if (g >= 1) { b.robi = 0; this.robi = null; } return true; }
      const z = chyba(W.B, W.S); if (!z) { b.stoj = 0; b.i++; snd.beep(990, 0.2); this.hovor('Nakladač', 'teraz to sedí. Odbrzdite a pokračujte krokom.'); return false; }
      this.panel(b, 'Obrysnica', pod, `${z} ${na}`, this.vymeny(W, () => { b.robi = 1; b.t = 0; })); return true;
    }
    if (v > BRANA - 4 && Math.abs(S.v) * 3.6 > OBRYS.lim + 2 && (b.var || 0) < this.t) { b.var = this.t + 6; this.h.toast('Pod obrysnicou najviac 10 km/h, inak nestíha merať.', 'bad'); }
    if (v < BRANA + 6) return false; const z = chyba(W.B, W.S); if (!z) { b.i++; snd.beep(880, 0.1); return false; } b.stoj = 1; b.t = 0; snd.beep(1300, 0.5); this.h.toast('<b>Obrysnica zvoní!</b> Vlak zastavuje.', 'bad'); return false;
  }

  // ------------------------------------------------------------ čo vidno
  mesh(b) { const m = new THREE.Mesh(b.build(), this.mat); m.castShadow = m.receiveShadow = true; return m; }
  /** nakladač ide k vozňu w */
  /** nakladač ešte nie je pri vozni: nakládka počká, najviac pol minúty */
  ide_(q) { if (this.robi || !this.N || Math.abs(this.kv - this.nv) < 1.5 || (q.cn = (q.cn || 0) + q.t) > 30) { q.cn = 0; return false; } q.t = 0; return true; }
  kam(w) { if (this.G) this.kv = Math.max(-60, Math.min(74, this.G.worldToLocal(w.G.getWorldPosition(new THREE.Vector3())).z)); }
  scena(dt, c) {
    const { net, scene, center } = this.h, [lo, la] = piesGeo(0, 0), X = net.X(lo), Z = net.Z(la), D = Math.hypot(X - center.x, Z - center.z); if (D > 1500 || !net.edges[5038]) { if (this.G && D > 1800) this.zahod(); return; } if (!this.G || this.gG !== net.gen) this.postav(X, Z);
    const soc = !!(c && c.misia && c.misia.vl === 'hpie3'); if (soc && !this.Z) this.zeriav(); else if (!soc && this.Z && D > 400) { this.G.remove(this.Z); this.Z = null; } if (this.Z) this.zeriavKrok();
    if (this.kv !== undefined && !this.robi) { const d = this.kv - this.nv, s = Math.max(-3.6 * dt, Math.min(3.6 * dt, d)); this.nv += s; this.N.position.z = this.nv; this.kol += s / 0.62; for (const k of this.K) k.rotation.x = this.kol; }
    this.ramena(dt); if (this.para > 0 && Math.random() < dt * 8 * this.para) { const P = this.G.localToWorld(new THREE.Vector3(40, 5.2, -247.4)); efekty(scene).daj('para', [P.x, P.y, P.z], [0, 0.9, 0], 1, 0.3, 0.3); }
  }
  zahod() { this.h.scene.remove(this.G); this.G.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); this.G = this.Z = this.Sg = null; }
  postav(X, Z) {
    if (this.G) this.zahod(); const { net, scene } = this.h; this.gG = net.gen; const G = (this.G = new THREE.Group()); G.position.set(X, NM - net.raw.h0, Z); G.rotation.y = -Math.atan2(PIES_OS[1], PIES_OS[0]); G.updateMatrixWorld(true); const R = PIES_RAMPA.y;
    { // obrysnica: rám nad nakladacou koľajou, dva kývavé hroty na každej strane, zvonček a tabuľka
      const q = net.at(5038, 115, {}), L = G.worldToLocal(new THREE.Vector3(q.x, net.y(5038, 115), q.z)), b = new Builder(), x = L.x, y = L.y, s = 1.92, H = 4.72; this.kolaj = x; for (const e of [-1, 1]) { b.rod([x + e * s, e < 0 ? R : y - 0.9, BRANA], [x + e * s, y + H, BRANA], 0.075, e ? ZL : DK, 10); for (const h of [1.6, 2.6, 3.6]) b.rod([x + e * s, y + h, BRANA], [x + e * (s - 0.26), y + h, BRANA], 0.022, 0xc4231d, 6); b.rod([x + e * s, y + 3.9, BRANA], [x + e * 1.0, y + H, BRANA], 0.04, 0xc4231d, 6); }
      b.rod([x - s, y + H, BRANA], [x + s, y + H, BRANA], 0.075, ZL, 10).box(x - s - 0.05, y + 2.3, BRANA + 0.12, 0.5, 0.36, 0.05, 0xf2f2ec).rod([x - s, y + 3.9, BRANA + 0.14], [x - s, y + 3.9, BRANA + 0.3], 0.13, OC, 14); for (let i = 0; i < 6; i++) b.box(x - s + 0.32 + i * 0.64, y + H, BRANA, 0.3, 0.17, 0.17, i % 2 ? 0xf2f2ec : 0xc4231d); G.add(this.mesh(b)); }
    { // kotol s bahnom pri severnej stene haly
      const b = new Builder(); b.rod([40, 0.9, -246.4], [40, 4.2, -246.4], 1.25, 0xb9c0c2, 26).rod([40, 4.2, -246.4], [40, 4.45, -246.4], 0.6, OC, 18).rod([40, 4.4, -247.4], [40, 5.2, -247.4], 0.1, OC, 10).rod([40, 4.4, -246.4], [40, 4.4, -247.4], 0.1, OC, 10).rod([40, 1.2, -245.2], [40, 1.2, -243.1], 0.12, 0x6f4a33, 10); for (const [x, z] of [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]]) b.rod([40 + x, -0.5, -246.4 + z], [40 + x, 1.1, -246.4 + z], 0.08, DK, 8); for (let i = 0; i < 5; i++) b.rod([43 + i * 0.7, 0, -245], [43 + i * 0.7, 0.9, -245], 0.3, [0x3c6b8f, 0x8f3c36][i % 2], 16); G.add(this.mesh(b)); }
    const N = (this.N = new THREE.Group()); N.position.set(PRUH, R, this.nv); G.add(N); this.kol = this.kol || 0; this.K = [];
    { const b = new Builder(); b.box(0, 0.95, 0, 1.5, 0.5, 4.6, DK).box(0, 1.25, 0, 2.2, 0.16, 3.4, ZL); for (const e of [-1, 1]) b.box(0, 0.35, e * 2.9, 2.5, 0.12, 0.5, DK).rod([0, 0.8, e * 2.2], [0, 0.4, e * 2.9], 0.09, DK, 6); N.add(this.mesh(b)); for (const x of [-1, 1]) for (const z of [-1.55, 1.55]) { const k = new Builder(); k.rod([-0.2, 0, 0], [0.2, 0, 0], 0.62, 0x17191a, 22).rod([x * 0.2, 0, 0], [x * 0.23, 0, 0], 0.3, ZL, 14).box(x * 0.24, 0, 0, 0.03, 0.5, 0.1, DK); const m = this.mesh(k); m.position.set(x * 1.05, 0.62, z); N.add(m); this.K.push(m); } }
    const V = (this.V = new THREE.Group()); V.position.y = 1.35; N.add(V); { const b = new Builder(), SK = 0x22303a; b.rod([0, 0, 0], [0, 0.2, 0], 0.8, DK, 20).box(0, 0.75, -1.1, 2.3, 1.1, 2.1, ZL).box(0, 1.34, -1.1, 1.9, 0.08, 1.7, DK).box(-0.72, 1.45, 0.75, 0.95, 0.12, 1.3, ZL).box(-0.72, 0.85, 0.75, 0.9, 1.1, 1.24, SK).box(-0.72, 2.1, 0.75, 0.9, 1.2, 1.24, SK).box(-0.72, 2.75, 0.75, 1, 0.1, 1.35, ZL).box(0.35, 0.8, 0.45, 0.7, 0.9, 0.9, ZL).rod([-0.5, 2.8, 0.4], [-0.5, 2.98, 0.4], 0.09, 0xffa11a, 10); V.add(this.mesh(b)); } // horná stavba, výložník ide po jej osi z
    const diel = (r0, r1, f) => { const b = new Builder(); b.box(0, 0, 0.5, r0, r1, 1, f); const m = this.mesh(b); V.add(m); return m; }; this.A1 = diel(0.36, 0.5, ZL); this.A2 = diel(0.28, 0.36, ZL); { const b = new Builder(); b.rod([0, 0.1, 0], [0, -0.7, 0], 0.09, DK, 8).box(0, -0.72, 0, 0.5, 0.24, 0.34, OC); for (const e of [-1, 1]) for (const z of [-0.18, 0.18]) b.rod([e * 0.2, -0.8, z], [e * 0.72, -1.15, z], 0.05, OC, 6).rod([e * 0.72, -1.15, z], [e * 0.5, -1.75, z], 0.05, OC, 6); this.U = this.mesh(b); V.add(this.U); }
    { const b = new Builder(); let i = 0; for (const [x, y] of [[-0.42, 0], [0, 0], [0.42, 0], [-0.21, 0.36], [0.21, 0.36]]) { b.rod([x, y, -3.2 + i * 0.05], [x, y, 3.2 - i * 0.07], 0.2, KM[i++ % 3], 9); for (const e of [-1, 1]) b.rod([x, y, e * 3.2], [x, y, e * 3.23], 0.19, CELO, 9); } this.Zv = this.mesh(b); this.Zv.visible = false; G.add(this.Zv); } scene.add(G);
    this.cie = this.cie || [0, 4.6, 4.2]; this.oto = this.oto ?? Math.PI; this.ramena(0);
  }
  /** výložník nakladača: r = vodorovne od osi, y = výška drapáka nad točnou, uhol otočenia; zväzok berie zo skládky pri pruhu a kladie na vozeň */
  ramena(dt) {
    const R = this.robi; let r = 4, y = 2.6, a = Math.PI, nes = 0; if (R) { const g = R.g, W = this.G.worldToLocal(R.w.G.getWorldPosition(new THREE.Vector3())), z = W.z - this.nv, x = W.x - PRUH + (R.s === undefined ? 0 : R.s ? 0.65 : -0.65), aW = Math.atan2(x, z), rW = Math.max(3, Math.hypot(x, z)), sk = -Math.PI / 2; if (g < 0.25) { a = sk; r = 6.2; y = 2.6 - 2.1 * hl(g / 0.2); } else if (g < 0.4) { a = sk; r = 6.2; y = 0.5 + 3.6 * hl((g - 0.25) / 0.15); nes = 1; } else if (g < 0.6) { a = sk + (aW - sk) * hl((g - 0.4) / 0.2); r = 6.2 + (rW - 6.2) * hl((g - 0.4) / 0.2); y = 4.1; nes = 1; } else if (g < 0.76) { a = aW; r = rW; y = 4.1 - 1.3 * hl((g - 0.6) / 0.14); nes = g < 0.74; } else { a = aW; r = rW; y = 2.8 + 1.4 * hl((g - 0.76) / 0.2); } }
    const k = R ? 1 : Math.min(1, dt * 2), C = this.cie; let da = a - this.oto; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI; if (R && this.minR !== R.w && R.g < 0.12) this.oto += da * Math.min(1, dt * 5); else { this.oto += da * k; this.minR = R ? R.w : null; } C[1] += (y - C[1]) * k; C[2] += (r - C[2]) * k;
    this.V.rotation.y = this.oto; const L = 4.6, h0 = 1.05, z0 = 0.3, dz = C[2] - z0, dy = C[1] + 0.9 - h0, d = Math.min(2 * L - 0.05, Math.hypot(dz, dy)), e = Math.atan2(dy, dz) + Math.acos(d / 2 / L), P = [z0 + Math.cos(e) * L, h0 + Math.sin(e) * L], do_ = (m, a1, b1) => { const lz = b1[0] - a1[0], ly = b1[1] - a1[1]; m.position.set(0.35, a1[1], a1[0]); m.rotation.x = -Math.atan2(ly, lz); m.scale.z = Math.hypot(lz, ly); }; do_(this.A1, [z0, h0], P); do_(this.A2, P, [C[2], C[1] + 0.9]); this.U.position.set(0.35, C[1] + 0.9, C[2]); this.U.rotation.y = -this.oto;
    this.Zv.visible = !!nes; if (nes) { this.Zv.position.set(PRUH + Math.sin(this.oto) * C[2] + Math.cos(this.oto) * 0.35, PIES_RAMPA.y + 1.35 + C[1] - 0.55, this.nv + Math.cos(this.oto) * C[2] - Math.sin(this.oto) * 0.35); this.Zv.rotation.y = 0; }
  }
  /** autožeriav na rampe: stojí tu už pred príchodom sochy, výložník drží hák nad ňou */
  zeriav() {
    const g = (this.Z = new THREE.Group()); if (this.zv === undefined) this.zv = -4; const b = new Builder(), F = 0xe8b21e, SK = 0x22303a; b.box(0, 0.95, 0, 2.5, 0.45, 10.4, DK).box(0, 1.35, -0.6, 2.5, 0.35, 8, F).box(0, 1.9, 4.6, 2.5, 1.9, 1.7, F).box(0, 2.3, 5.47, 2.2, 0.8, 0.04, SK).box(-1.26, 2.3, 4.7, 0.04, 0.7, 1, SK).box(1.26, 2.3, 4.7, 0.04, 0.7, 1, SK); for (const z of [-3.9, -2.4, 2.2, 3.7]) for (const e of [-1, 1]) b.rod([e * 0.85, 0.55, z], [e * 1.25, 0.55, z], 0.55, 0x17191a, 20); for (const z of [-4.9, 1]) for (const e of [-1, 1]) { const x = e < 0 ? -1.7 : 2.4; b.box(x * 0.71, 0.7, z, Math.abs(x) * 0.67, 0.22, 0.26, F).rod([x, 0.06, z], [x, 0.9, z], 0.1, OC, 10).box(x, 0.04, z, 0.6, 0.08, 0.6, DK); /* pri stohoch sú opery vysunuté menej */ }; g.add(this.mesh(b));
    const t = (this.Zt = new THREE.Group()); t.position.set(0, 1.55, -1.8); g.add(t); { const c = new Builder(); c.rod([0, 0, 0], [0, 0.25, 0], 0.9, DK, 20).box(0, 0.95, -1.4, 2.4, 1.3, 1.9, F).box(-0.85, 1.05, 0.6, 0.75, 1.6, 1.5, SK).box(-0.85, 1.9, 0.6, 0.85, 0.1, 1.6, F); t.add(this.mesh(c)); } { const c = new Builder(); c.box(0, 0, 0.5, 0.5, 0.62, 1, F); this.Zb = this.mesh(c); t.add(this.Zb); const l = new Builder(); l.box(0, -0.5, 0, 0.05, 1, 0.05, DK); this.Zl = this.mesh(l); this.G.add(this.Zl); this.Zl2 = null; } g.position.set(29.6, PIES_RAMPA.y, this.zv); this.G.add(g);
  }
  zeriavKrok() {
    const g = this.Z, H = this.hak || [this.kolaj || 37, 6, this.zv]; g.position.z = this.zv + 1.8; const q = this.p, akt = q && q.kos === 'C' && this.hak, x = H[0] - g.position.x, z = (akt ? H[2] : this.zv) - this.zv, top = 11.5, r = Math.max(1.5, Math.hypot(x, z)); this.Zt.rotation.y = Math.atan2(x, z); this.Zb.position.set(0.35, 1.2, 0); this.Zb.rotation.x = -Math.atan2(top - 1.2, r); this.Zb.scale.z = Math.hypot(r, top - 1.2);
    const w = [H[0], PIES_RAMPA.y + 1.55 + top, akt ? H[2] : this.zv], dole = akt ? H[1] : PIES_RAMPA.y + 6.5; this.Zl.visible = true; this.Zl.position.set(w[0], w[1], w[2]); this.Zl.scale.y = Math.max(0.2, w[1] - dole);
  }
}
