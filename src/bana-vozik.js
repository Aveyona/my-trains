// Príbeh Trinásty vozík, časť v bani (src/bana-misie.js): lampáreň s Baltazárom, dvanásť vozíkov, zhasínajúce lampy, klopanie, telefón vo výhybni, stúpajúca voda, vážnik a ticho o polnoci.
// Hrá ho jeden hráč alebo dvojica rušňovodič a závozník. Závozník svoje úlohy hlási udalosťou 'uloha' s číslom z UL. Pokyny môže doplniť server (ukaz).
import * as THREE from 'three';
import { Builder } from './build.js';
import { banskyMat, tma, tmaOs } from './bana.js';
import { efekty } from './efekty.js';

const UL = { LAMPY: 1, UZAVER: 2, VYHYBKA: 3, TELEFON: 4, PODPIS: 5 }, HOTOVE = ['', 'Lampy sú v rušni.', 'Uzáver násypky je otvorený.', 'Výhybka vedie na hlavnú koľaj.', '', 'Papiere sú podpísané.'];
const TMA = 400, KLOP = 690, KROK = 5 / 3.6, HLBKA = 15 /* cm, po ktoré vlak prejde */, STUPA = { '': 1, lahka: 1, normalna: 1.6, narocna: 2.4 };
const BALT = 'Baltazár', ONDR = 'Predák Ondrej', LAMPAREN = [[BALT, 'V poslednú zmenu v sedemdesiatom išlo dole trinásť lámp a trinásť vozíkov. Hore ich prišlo dvanásť.'], [ONDR, 'Ľudia vyšli všetci, Baltazár. A v papieroch je dvanásť.'], [BALT, 'V papieroch je vždy dvanásť.']];
const HLASY = [['Ondrej v telefóne', 'To pracuje drevo. Jazdite ďalej.'], ['Baltazár v telefóne', 'Drevo nevie počítať do troch. To je permoník.']];

export class Vozik {
  constructor(B) { this.B = B; this.R = []; this.tR = 0; this.t = 0; this.tm = 0; this.hh = 4; this.vezie = 0; this.podpis = 0; this.uk = ''; this.diely = this.privesok = null; }
  get sam() { return !this.B.par; }
  uloha(n) { return this.B.ev.some((e) => e[1] === 'uloha' && e[2] === n); }
  /** rozhovor po vetách, aby sa dal prečítať */
  hovor(L) { this.R.push(...L); }
  uvod() { this.hovor([['Mincovňa', 'Do rána potrebujeme zlato v Bratislave. Ak ostane dole, ostane tam navždy.'], [ONDR, 'O polnoci vypnú čerpadlá, doslúžili. Dvanásť vozíkov, potom si chodbu vezme voda.']]); }
  priprav(kus, tyc, g) {
    const B = this.B, O = B.O, [, b] = O.vyh, a0 = O.bod(0), a1 = O.bod(O.L), l = Math.hypot(a1.x - a0.x, a1.z - a0.z); this.os = [a0.x, a0.z, (a1.x - a0.x) / l, (a1.z - a0.z) / l]; tmaOs(...this.os); this.voda = [b + 120, b + 420]; this.koniecTmy = O.U[5] - 60;
    const vl = (u, r, h) => { const w = new THREE.Mesh(B.hladina(u, r), new THREE.MeshLambertMaterial({ color: 0x24434a, transparent: true, opacity: 0.8, emissive: 0x04090a })); w.renderOrder = 2; w.position.y = h; g.add(w); return w; };
    vl(585, 25, 0.03); this.hl = vl((this.voda[0] + this.voda[1]) / 2, 150, 0.04); // prvá voda pred výhybňou a dlhá za ňou
    const v = (this.uV = O.vytah - 5); kus(v, 1.5, 0.38, 0.5, 0.76, 1.0, 0x5c452f); kus(v, 1.48, 0.78, 0.6, 0.05, 1.15, 0x77603f); kus(v - 0.2, 1.42, 0.81, 0.27, 0.015, 0.38, 0xe8e2cf); kus(v + 0.4, 1.5, 0.95, 0.12, 0.3, 0.3, 0x3f5a4a); kus(v + 0.4, 1.43, 1.0, 0.02, 0.2, 0.22, 0xf2f0e6); // stôl vážnika, papiere a ukazovateľ váhy
    for (const o of [-0.62, 0.62]) kus(O.vytah - 1.2, o, -0.17, 0.08, 0.05, 2.4, 0xc9a21c); // rám váhy v koľaji
    B.postava('vaznik', v - 1.1, 1.5, -1).cakaj(1e9, 'zapisuje'); if (B.ob === 'normalna' || B.ob === 'narocna' || B.par) O.prehod(3, 0, 1);
  }
  zrus() { this.zmazDiely(); if (this.privesok) { this.privesok.removeFromParent(); this.privesok = null; } }

  // ---------------------------------------------------------------- odkaz zo servera
  /** { k: kľúč, sp: [[kto, text]], v: [[tlačidlo, id]], t: riadok Teraz, s: poznámka, drz: vlak stojí, sprav: 'lampa' = lampa je vybavená, voz: ďalší vozík na konci, diely: [[u, vpravo, výška, šírka, výška dielu, dĺžka, farba, svieti]] } */
  server(q) { const B = this.B; B.ukaz = q || null; const k = q ? q.k : ''; if (k === this.uk) return; this.uk = k; B.tP = 0; if (q && q.sprav === 'lampa') this.lampa(); if (q && q.sp) this.R.unshift(...q.sp); this.zmazDiely(); if (q && q.diely && q.diely.length) this.postavDiely(q.diely); if (this.privesok && !(q && q.voz)) { this.privesok.removeFromParent(); this.privesok = null; } }
  zmazDiely() { if (this.diely) { this.diely.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); this.diely.removeFromParent(); this.diely = null; } }
  postavDiely(D) { const g = (this.diely = new THREE.Group()), b = new Builder(), s = new Builder(); for (const [u, o, h, w, v, l, c, sv] of D) { const p = this.B.O.bod(u, o); (sv ? s : b).box(p.x, p.y + h, p.z, w, v, l, c, p.a); } if (!b.empty) { const G = b.build(); G.setAttribute('svit', new THREE.BufferAttribute(new Float32Array(G.attributes.position.count).fill(0.3), 1)); g.add(new THREE.Mesh(G, banskyMat())); } if (!s.empty) g.add(new THREE.Mesh(s.build(), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }))); this.B.h.scene.add(g); }
  async volba(id) { const B = this.B; if (this.ide) return; this.ide = 1; try { const r = await B.h.api({ akcia: 'bmvolba', v: id }); if (B.on && r.hotovo) return void B.hotovo(r.hotovo); if (B.on) B.stav(r.bana); } catch (e) { B.h.toast(B.h.esc(e.message), 'bad'); } finally { this.ide = 0; } }
  doplnPanel(q) { const u = this.B.ukaz, e = this.B.h.esc; if (u.t) { q.t = e(u.t); q.s = u.s ? e(u.s) : ''; delete q.p; } for (const [t, id] of u.v || []) (q.v = q.v || []).push([e(t), () => this.volba(id), u.t ? 1 : 0]); }
  /** ďalší vozík za posledným */
  vlecie() { const B = this.B, V = B.h.vlak(), w = V.voz.at(-1), n = B.ukaz && B.ukaz.voz; if (!n || !w) return; if (!this.privesok) { this.privesok = w.G.clone(); this.privesok.traverse((o) => { o.visible = true; }); B.h.scene.add(this.privesok); } const u = B.uVoz(w) - V.H.d * 2.05, p = B.O.bod(u), r = w.G.position; this.privesok.position.set(p.x, r.y + p.y - B.O.bod(B.uVoz(w)).y, p.z); this.privesok.rotation.copy(w.G.rotation); }

  // ---------------------------------------------------------------- priebeh
  krok(dt) {
    const B = this.B, O = B.O, S = B.h.S, u = B.vedie ? B.u : (B.dU ?? 0), [a, b] = O.vyh; this.t += dt;
    if ((this.tR -= dt) <= 0 && this.R.length) { const [k, t] = this.R.shift(); B.h.radio(k, t); this.tR = 3 + t.length * 0.055; }
    if (u > TMA - 60 || this.tm) { this.tm += dt * 45; tma(TMA, Math.min(this.koniecTmy, TMA + this.tm)); if (!this.zh) { this.zh = 1; B.h.toast('Lampy na stenách zhasínajú, jedna za druhou.'); } }
    if (Math.abs(u - KLOP) < 75 && u > 0) { this.tk = (this.tk ?? 0) - dt; if (this.tk <= 0) { const n = (this.nk = (this.nk || 0) + 1), f = 1 - Math.abs(u - KLOP) / 110; B.h.snd.hit(0.5 * f, 210); B.h.snd.hit(0.3 * f, 90); this.tk = n % 3 ? 0.55 : 3.2; if (n === 3) B.h.toast('Z tmy sa ozýva klopanie. Tri údery, ticho, tri údery.'); } }
    if (B.leg < 8 && u > O.U[5]) { this.tc = (this.tc ?? 0) - dt; if (this.tc <= 0) { this.tc = 1.1; B.h.snd.puff(0.02, 0.5); } } // čerpadlá pri výťahu bežia do polnoci
    this.hl.position.y = this.hh / 100; if (B.vedie) this.vodic(dt, u, a, b, S); else this.zavoznik(dt, u);
  }
  vodic(dt, u, a, b, S) {
    const B = this.B, O = B.O, v = Math.abs(S.v); B.leg = B.f; this.vlecie(); if (B.ukaz && B.ukaz.drz) { B.drz(1); B.drz(-1); }
    if (B.f <= 1) { if (this.sam) { if (!B.dv) return; if (B.f === 0) return B.vPeso(); } else { B.drz(1); if (!this.uloha(UL.LAMPY)) return; } B.splnene(1); B.f = 2; B.h.start(B.ob); return; }
    if (B.par && B.dz && B.dz.f & 1) B.kolega(dt); if (B.par && B.dz && !(B.dz.f & 1)) { const c = B.C.find((x) => x.kto === 'banik'); if (c) c.g.visible = false; }
    if (B.f === 2) { if (u > O.nakl + 45) B.drz(1); if (this.sam || this.uloha(UL.UZAVER)) B.nakladaj(dt); if (B.plnych === B.N) { B.splnene(2); B.f = 3; B.h.radio(ONDR, 'Dvanásť plných. Čas letí, choďte. Najviac desať.'); } else if (u > O.nakl + 38) B.povedz('spat', 'Niektorý vozík ostal prázdny. Zacúvaj ho pod násypku.', 12); }
    else if (B.f === 3) { if (this.sam && !(B.ob === 'normalna' || B.ob === 'narocna')) O.prehod(3, 0, 0); if (B.par && !this.uloha(UL.VYHYBKA) && u > a - 14 && u < a) B.drz(1); if (this.uloha(UL.VYHYBKA)) O.prehod(3, 0, 0); if (u > a + 25 && !this.zv) { this.zv = 1; this.tz = 0; } if (this.zv) this.zvoni(dt); if (u > b - 15) B.drz(1); if (B.par && this.uloha(UL.TELEFON)) this.zdvihol(); }
    else if (B.f === 4) { if (u > this.voda[0] && !this.mokro) { this.mokro = 1; B.h.toast('Voda siaha ku kolesám. Choď pomaly a nezastavuj, stúpa za tebou.'); } if (this.mokro) this.brod(dt, u, v, S); if (u - B.dl > this.voda[1]) { B.splnene(4); B.f = 5; } }
    else if (B.f === 5) { if (u > O.vytah + 2.5) B.drz(1); if (u > O.vytah - 5) S.v = Math.min(S.v, 1.2); }
    else if (B.f >= 7) { B.drz(1); B.drz(-1); if (B.f === 8 && B.par && this.uloha(UL.PODPIS)) this.koniec(); }
  }
  zvoni(dt) { if ((this.tz -= dt) <= 0) { this.tz = 2.4; this.B.h.snd.bell(0.4); } }
  zdvihol() { const B = this.B; B.splnene(3); B.f = 4; this.hovor(HLASY); B.O.prehod(3, 1, 0); }
  /** voda okolo kolies: vlak brzdí na krok, pri státí stúpa rýchlo; nad značkou vlak počká, kým ju Ondrej odčerpá */
  brod(dt, u, v, S) {
    const B = this.B, k = STUPA[B.ob] || 1, vnutri = u > this.voda[0] && u - B.dl < this.voda[1]; if (!vnutri) return; if (this.cerpa) { this.hh = Math.max(5, this.hh - dt * 0.8); B.drz(1); if (this.hh <= 5) { this.cerpa = 0; B.h.toast('Voda klesla. Choď ďalej a nezastavuj.'); } return; }
    this.hh += dt * k * (v < 0.3 ? 0.35 : v < 0.8 ? 0.06 : 0.012); if (v > KROK) S.v -= Math.sign(S.v) * Math.min(v - KROK, dt * 0.9);
    if (v > 0.4) { const p = B.O.bod(Math.min(u, this.voda[1])); efekty(B.h.scene).daj('voda', [p.x, p.y - 0.1, p.z], [0, 0.9, 0], 40 * dt * v, 0.5); }
    if (this.hh > HLBKA) { this.cerpa = 1; B.pok = 1; B.h.radio(ONDR, 'Stojte, voda je nad značkou. Púšťam posledné čerpadlo.'); B.h.toast('Vlak musí počkať, kým voda klesne. Odmena bude o štvrtinu nižšia.', 'bad'); }
  }
  polnoc() { const B = this.B; B.splnene(5); B.f = 8; B.h.toast('Polnoc. Čerpadlá stíchli a v bani je prvýkrát po rokoch úplné ticho.'); this.hovor([['Vážnik', 'Dvanásť. Podpíšte sa tu, tu a ešte tu.']]); }
  koniec() { const B = this.B; if (B.f === 9) return; B.f = 9; B.splnene(6); }
  lampa() { const B = this.B; if (B.vedie) { if (B.f === 0 && this.sam) { B.f = 1; this.hovor(LAMPAREN); } } else if (!this.uloha(UL.LAMPY)) { this.hotova(UL.LAMPY); this.hovor(LAMPAREN); } }
  prislo(n) { const B = this.B; B.h.snd.beep(880, 0.12); if (HOTOVE[n] && B.vedie) B.h.toast(HOTOVE[n]); if (n === UL.LAMPY && B.vedie) this.hovor(LAMPAREN); B.tP = 0; }
  hotova(n) { this.B.udalost('uloha', n); this.B.h.snd.beep(880, 0.12); }
  podpisuj(f) { if (++this.podpis >= 3) f(); else this.B.h.snd.click?.(0.2, 'prep'); }

  // ---------------------------------------------------------------- závozník
  zavoznik(dt, u) {
    const B = this.B, O = B.O, p = B.h.peso(), q = B.dz; if (!p.on && B.pos) { p.obnov(...B.pos, B.h.look.yaw); p.drzY = 0; B.povedz('zav', 'Ty si závozník, vlak vedie druhý hráč.'); } B.f = this.uloha(UL.LAMPY) ? 1 : 0; B.cudziVlak(dt); this.leg = q ? q.f >> 1 : 0; if (this.uloha(UL.VYHYBKA)) O.prehod(3, 0, 0);
    if (!this.vezie && this.leg >= 3) { this.vezie = 1; B.h.toast('Sedíš na poslednom vozíku. Drž lampu a sleduj, čo treba.'); } if (this.leg === 3 && u > O.vyh[0] + 25 && !this.uloha(UL.TELEFON)) this.zvoni(dt); if (this.uloha(UL.TELEFON) && !this.poc) { this.poc = 1; this.hovor(HLASY); } if (this.leg >= 8 && !this.pol) { this.pol = 1; this.hovor([['Vážnik', 'Dvanásť. Podpíšte sa tu, tu a ešte tu.']]); }
    if (this.vezie && B.duch) { const w = B.dU - (B.duch.V.len || 28) + 0.9, s = O.bod(w); Object.assign(p, { x: s.x, z: s.z, y: s.y + 0.75, oko: s.y + 0.35, vy: 0 }); B.uP = w; B.pos = [p.x, p.z, p.y]; }
  }

  // ---------------------------------------------------------------- návod
  navod() { return this.B.vedie ? this.vodicNavod() : this.zavNavod(); }
  vodicNavod() {
    const B = this.B, O = B.O, u = B.u, [a, b] = O.vyh, S = B.h.S, on = B.h.esc(B.meno), n = (k) => `krok ${k} zo 6`, cele = (x) => Math.max(0, Math.round(x / 10) * 10), stoji = Math.abs(S.v) < 0.05;
    if (B.par && !B.dz) return { pod: n(1), t: `Počkaj, ${on} sa ešte pripája.` };
    if (B.f === 0 && this.sam) { const d = Math.abs(B.uP - B.uL); return d < 3 ? { pod: n(1), t: 'Vezmi si lampu z pultu.', v: [['Vziať svoju lampu', () => { B.h.snd.beep(880, 0.1); this.lampa(); }]] } : { pod: n(1), t: `Choď do lampárne, je ${Math.round(d)} m od teba po pravej strane.` }; }
    if (B.f <= 1 && !this.sam) return { pod: n(1), t: `Počkaj v rušni, ${on} berie lampy pre oboch.` };
    if (B.f === 1) { const p = B.h.peso(), L = B.h.loko, d = Math.hypot(p.x - L.x, p.z - L.z); return { pod: n(1), t: d < 4 ? 'Nastúp do rušňa.' : `Prejdi popri vozíkoch k rušňu, je ${Math.round(d)} m pred tebou.`, v: d < 4 ? [['Nastúpiť', () => p.spat('')]] : [] }; }
    if (B.h.startuje()) return { pod: n(2), t: 'Priprav rušeň podľa návodu na štart.' };
    if (B.f === 2) return B.par && !this.uloha(UL.UZAVER) ? { pod: n(2), t: `Počkaj, ${on} otvára uzáver násypky.` } : B.nakladNavod(n(2));
    if (B.f === 3) {
      if (u < a) { const d = a - u, auto = this.sam && !(B.ob === 'normalna' || B.ob === 'narocna'), s = `Najviac 10 km/h, ideš ${Math.round(Math.abs(S.v) * 3.6)}`; if (B.par && !this.uloha(UL.VYHYBKA) && d < 60) return { pod: n(3), t: stoji && d < 45 ? `Stoj, ${on} prehadzuje výhybku.` : 'Zastav pred výhybňou, závozník prehodí výhybku.', s: `Výhybka je o ${Math.round(d)} m` }; return { pod: n(3), t: !auto && this.sam && d < 300 && O.naBok(3, 0) ? `Výhybňa je o ${cele(d)} m. Prehoď výhybku na hlavnú koľaj ${B.klVyh(0)}.` : `Choď k výhybni, je o ${cele(d)} m.`, s }; }
      if (!this.zv) return { pod: n(3), t: 'Vojdi do výhybne.' }; if (!stoji) return { pod: n(3), t: 'Vo výhybni zvoní telefón. Zastav.', s: `Koniec výhybne je o ${Math.max(0, Math.round(b - u))} m` }; return this.sam ? { pod: n(3), t: 'Zdvihni banský telefón.', v: [['Zdvihnúť telefón', () => this.zdvihol()]] } : { pod: n(3), t: `Stoj, ${on} zdvíha telefón.` };
    }
    if (B.f === 4) { const [z, k] = this.voda, vm = `Voda ${Math.round(this.hh)} cm, vlak prejde do ${HLBKA} cm`; if (this.cerpa) return { pod: n(4), t: 'Stoj a počkaj, kým voda klesne.', c: 'zle', p: 5 / Math.max(5, this.hh), s: vm }; return u < z ? { pod: n(4), t: `Choď ďalej. Voda na koľaji je o ${cele(z - u)} m, pred ňou spomaľ na 5 km/h.`, s: 'Najviac 10 km/h' } : { pod: n(4), t: 'Si vo vode. Choď najviac 5 km/h a nezastavuj, voda za tebou stúpa.', s: `${vm}. Ešte ${cele(k - u + B.dl)} m.` }; }
    if (B.f === 5) return B.vytahNavod(n(5), () => { B.f = 7; B.doVytahu(() => this.polnoc()); }); if (B.f === 7) return B.vyt ? { ...B.vytahNavod(n(5)), t: 'Počkaj, vážnik váži vozíky a posiela ich hore.' } : { pod: n(5), t: 'Počkaj chvíľu.' };
    if (B.f === 8) return this.sam ? { pod: n(6), t: 'Podpíš vážnikovi papiere, treba tri podpisy.', p: this.podpis / 3, v: [[`Podpísať ${this.podpis + 1}. papier`, () => this.podpisuj(() => this.koniec())]] } : { pod: n(6), t: `Počkaj, ${on} podpisuje papiere u vážnika.` };
    return { pod: n(6), t: 'Zlato je hore, odmena sa pripisuje.' };
  }
  zavNavod() {
    const B = this.B, O = B.O, q = B.dz, kde = B.uP ?? 0, pod = 'závozník', [a, b] = O.vyh, u = B.dU ?? 0, stoji = q && Math.abs(q.v) < 0.06; if (!q) return { pod, t: 'Počkaj, druhý hráč sa ešte pripája.' };
    if (!this.uloha(UL.LAMPY)) { const d = Math.abs(kde - B.uL); return d < 3 ? { pod, t: 'Vezmi z pultu lampy pre seba aj pre rušňovodiča.', v: [['Vziať obe lampy', () => { this.lampa(); }]] } : { pod, t: `Choď do lampárne, je ${Math.round(d)} m od teba po pravej strane.` }; }
    if (!this.uloha(UL.UZAVER)) { const d = Math.abs(kde - O.nakl); return d < 5 ? { pod, t: 'Otvor uzáver násypky, je tu červená páka.', v: [['Otvoriť uzáver', () => this.hotova(UL.UZAVER)]] } : { pod, t: `Choď k násypke, je ${Math.round(d)} m ${kde < O.nakl ? 'pred tebou smerom k rušňu' : 'za tebou'}.` }; }
    if (this.leg < 3) return { pod, t: 'Sleduj, či sa plnia všetky vozíky. Potom sa odvezieš s nimi.', p: q.n / B.N, s: `Naložené vozíky: ${q.n} z ${B.N}` };
    if (!this.uloha(UL.VYHYBKA)) return stoji && u > a - 50 ? { pod, t: 'Zoskoč a prehoď výhybku na hlavnú koľaj.', v: [['Prehodiť výhybku', () => { this.hotova(UL.VYHYBKA); B.h.snd.hit(0.4, 140); }]] } : { pod, t: 'Vezieš sa. Pred výhybňou vlak zastaví a ty prehodíš výhybku.', s: `Výhybňa je o ${Math.max(0, Math.round((a - u) / 10) * 10)} m` };
    if (!this.uloha(UL.TELEFON)) return stoji && u > a + 20 ? { pod, t: 'Zdvihni banský telefón.', v: [['Zdvihnúť telefón', () => this.hotova(UL.TELEFON)]] } : { pod, t: 'Vlak vchádza do výhybne. Keď zastaví, zdvihni telefón.' };
    if (this.leg < 7) return { pod, t: u < b ? 'Rušňovodič môže vyraziť.' : u < this.voda[1] + 25 && u > this.voda[0] ? 'Ste vo vode. Vlak nesmie zastaviť, sleduj vozíky.' : 'Stráž vozíky, vlak ide k výťahu.', s: `K výťahu je ${Math.max(0, Math.round((O.vytah - u) / 10) * 10)} m` };
    if (this.leg === 7) return { pod, t: 'Vážnik váži vozíky a posiela ich hore. Počkaj.' }; if (!this.uloha(UL.PODPIS)) return { pod, t: 'Podpíš vážnikovi papiere, treba tri podpisy.', p: this.podpis / 3, v: [[`Podpísať ${this.podpis + 1}. papier`, () => this.podpisuj(() => this.hotova(UL.PODPIS))]] };
    return { pod, t: 'Zlato je hore, odmena sa pripisuje.' };
  }
}
