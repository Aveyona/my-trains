// Misie zo strojárskeho areálu v Považskej Bystrici (data/misie-strojarne.json): počítanie pri vlečke, znamenie svetlami, menená objednávka mopedov a skúšobný vlak s ložiskami.
// Úlohy sa pridávajú k misiám vysielačky (src/radio-misie.js). Vlečka je zo siete koľají (assets/siet, koľaj 8351), začiatok vlaku v areáli je v src/mondi.js.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { textMat } from './world.js';

/** stred úseku, na ktorom sa počíta, a polovica jeho dĺžky v metroch */
const POCET = { e: 8351, s: 335, pol: 215 }, KROK = 15, STOJA = 3 /* komíny pri teplárni: 80, 36 a 30 m */, BLIK = 3, BLIK_M = 900;
/** skúšobný vlak: rozsah rýchlosti, pomalá jazda s horúcim ložiskom, rozbeh, dĺžka úseku v metroch a koľko sekúnd smie byť mimo */
export const SKUSKA = { od: 45, do: 65, pomaly: 40, roz: 1500, dl: 3000, s: 12 };
const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), nah = (n) => Math.random() * n | 0, m0 = (d) => Math.max(0, Math.round(d / 10) * 10), kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : m0(d) + ' m');
/** [čo, prvé znenie, zmena] objednávky; posledné platí */
const FARBY = ['červené', 'modré', 'zelené', 'žlté'], KLAKSON = ['s klaksónom', 'so zvončekom', 's trúbkou'], PIESEN = ['v slovenčine', 'v holandčine', 'len zahvízdanú'];
const dva = (L) => { const a = nah(L.length), b = (a + 1 + nah(L.length - 1)) % L.length; return [L[a], L[b]]; };

export function pridajStrojarne(P) {
  const kP = P.kPrameni;
  P.kPrameni = function (k) {
    if (k === 'pstsvetlo') { const c = this.h.trat.h.celo(1); return c && c.l && (c.l.e < 8333 || c.l.e > 8363) ? { d: 0 } : null; } /* vlak je už mimo areálu (napríklad po obnovení stránky): počítanie sa vynechá */
    if (k !== 'pstpocet') return kP.call(this, k); const { net, trat } = this.h, c = net.edges[POCET.e] && trat.h.celo(1); if (!c || !c.l) return null;
    for (const q of net.ahead(c.l, 1, 1500)) { const d = (POCET.s - q.from) * q.sign; if (q.e === POCET.e && d >= 0 && d <= q.len + 0.01) return { e: POCET.e, s: POCET.s, sm: q.sign, d: q.d0 + d }; } return null;
  };
  // ------------------------------------------------------------ Sedemdesiatosem objektov: počítanie popri vlečke
  P.z_pstpocet = function () {
    const L = this.kPrameni('pstpocet'); if (!L || L.d < POCET.pol - 60) return null; const { net } = this.h, h = 2 + nah(4), v = 3 + nah(5);
    return { ...L, a: net.at(L.e, L.s, {}), y: net.y(L.e, L.s), h, voz: v, lim: KROK, t: `Pôjdeš celým závodom. Drž najviac ${KROK} km/h a nenápadne počítaj tri veci: tabule HALA pri koľaji, debny pod plachtou a komíny teplárne. Komíny stoja za vlakom, spočítaj ich hneď pri pohľade zvonku. Chladiacu vežu nerátaj.` };
  };
  P.s_pstpocet = function (s) {
    const { net, ces, scene } = this.h, G = (s.G = new THREE.Group()), b = new Builder(), T = textMat('HALA', { bg: '#f2efe4', fg: '#1b2a3a', w: 512, h: 256 }), N = s.h + s.voz, R = [...Array(s.h).fill(1), ...Array(s.voz).fill(0)]; for (let i = N - 1; i > 0; i--) { const j = nah(i + 1); [R[i], R[j]] = [R[j], R[i]]; }
    const vBudove = (x, z) => { const f = this.h.world.blocked(x, z, 1); return !!(f && f(x, z, 1.4)); }, poloz = (u) => { for (let k = 0; k < 6; k++) { const q = s.s + s.sm * (u + k * 4), E = net.edges[s.e]; if (q < 8 || q > E.len - 8) continue; const a = net.at(s.e, q, {}), tx = a.tx * s.sm, tz = a.tz * s.sm, w = 4.6, V = [1, -1].map((z) => ({ z, x: a.x - tz * w * z, zz: a.z + tx * w * z })).filter((o) => net.near(o.x, o.zz, 12, s.e) > 4 && !vBudove(o.x, o.zz)); if (V.length) return { ...V[nah(V.length)], tx, tz, y: net.y(s.e, q) }; } return null; };
    s.h = s.voz = 0; R.forEach((tab, i) => {
      const o = poloz(-POCET.pol + 25 + (2 * POCET.pol - 50) * (i + 0.5) / N); if (!o) return; const y = ces.zem(o.x, o.zz, o.y); if (tab) s.h++; else s.voz++;
      if (tab) { b.rod([o.x, y - 0.4, o.zz], [o.x, y + 2.9, o.zz], 0.05, 0x6d7376, 7); const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.75), T), z = m.clone(); m.position.set(o.x - o.tx * 0.07, y + 2.45, o.zz - o.tz * 0.07); m.rotation.y = Math.atan2(-o.tx, -o.tz); z.position.set(o.x + o.tx * 0.07, y + 2.45, o.zz + o.tz * 0.07); z.rotation.y = Math.atan2(o.tx, o.tz); G.add(m, z); }
      else { const r = Math.atan2(-o.tz, o.tx); b.box(o.x, y + 0.1, o.zz, 2.5, 0.3, 1.7, 0x7c5a38, r).box(o.x, y + 0.95, o.zz, 2.3, 1.4, 1.5, 0x4d6147, r).box(o.x, y + 1.7, o.zz, 1.9, 0.12, 1.1, 0x5a7053, r); }
    });
    const m = new THREE.Mesh(b.build(), mat); m.castShadow = m.receiveShadow = true; G.add(m); scene.add(G);
  };
  P.k_pstpocet = function (s, dt, v, d) {
    const z = d - POCET.pol, k = d + POCET.pol; if (z > 0) { s.txt = `Komíny teplárne stoja za vlakom, spočítaj ich zvonku. Tabule a debny začnú o ${kde(z)}, choď najviac ${KROK} km/h.`; return; } s.bezD = 1; /* v úseku platí „ešte“, nie vzdialenosť k jeho stredu */ s.pod = Math.min(1, -z / (2 * POCET.pol));
    if (this.rychlo(s, dt, KROK, `Išiel si rýchlejšie ako ${KROK} km/h a nič si nestihol spočítať. Správa odíde bez čísel.`)) return;
    s.txt = v * 3.6 > KROK + 3 ? `Spomaľ na ${KROK} km/h!` : `Počítaj tabule HALA a debny pod plachtou. Ešte ${m0(k)} m.`; if (k > 0) return; s.pod = undefined;
    const O = [['tabúľ HALA', s.h], ['debien pod plachtou', s.voz], ['komínov pri teplárni', STOJA]], KTO = 'Neznámy hlas', pr = 1 + nah(2), D = O.map((q) => q[1] + pr).join(' '); let i = 0;
    const zle = (t) => this.hotovo(false, t), pytaj = () => {
      if (i < 3) { const [n, c] = O[i], x = Math.max(0, c + (Math.random() < 0.5 && c > 1 ? -1 : 1)), p = Math.random() < 0.5; this.pytaj(KTO, `Koľko si napočítal ${n}?`, String(p ? c : x), String(p ? x : c), 30, (j) => (j < 0 ? zle('Neodpovedal si a správa odišla bez čísel.') : (j === 0) !== p ? zle(`Číslo nesedí, ${n} bolo ${c}. Správa má menšiu cenu.`) : (i++, pytaj()))); return; }
      const F = O.map((q, j) => q[1] + (j === 1 ? pr + 1 : pr)).join(' '), p = Math.random() < 0.5; this.pytaj(KTO, `Čísla sedia: ${O.map((q) => q[1]).join(', ')}. Ku každému pripočítaj ${pr}. Čo pošleš?`, p ? D : F, p ? F : D, 40, (j) => (j < 0 ? zle('Správa ostala nedopísaná.') : (j === 0) !== p ? zle(`Šifra je zlá, správne bolo ${D}.`) : this.hotovo(true, `Správa znie ${D}. Teraz ju už len odovzdať.`)));
    }; pytaj();
  };
  // ------------------------------------------------------------ znamenie svetlami vlaku oproti, bez neho človeku s lampou
  P.z_pstsvetlo = function () {
    const co = `Presne ${BLIK}-krát zhasni a rozsvieť svetlá rušňa, ani raz navyše.`, s = this.oproti(); if (s) return { ...s, zh: 0, t: `Správu prevezme rušňovodič vlaku ${s.cislo}, ktorý ide oproti. Keď ho uvidíš, daj mu dohodnuté znamenie. ${co}` };
    const b = this.miesto(Math.max(this.od, BLIK_M + 300), 2500, 250); return b && { ...b, zh: 0, t: `O ${kde(b.d)} stojí pri trati človek s lampou a čaká na správu. Keď budeš blízko, daj mu dohodnuté znamenie. ${co}` };
  };
  P.s_pstsvetlo = function (s) { if (s.T) return; const [x, z] = this.bod(s, 0, s.bk * 6); this.clovek(s, x, z, s.y, { hore: 0x4b4538, dole: 0x2a2c30, ciapka: 0x33302a }, { nastroj: (b) => b.box(0, -0.72, 0, 0.14, 0.2, 0.14, 0xd9a516) }); };
  P.k_pstsvetlo = function (s, dt, v, d) {
    let r = d, komu = 'Človek s lampou', vid = 1; if (s.T) { const q = this.vlak(s); if (!q || this.T - s.t0 > 900 || (q.pred < -30 && !s.videl)) return this.hotovo(null, `Vlak ${s.cislo} si nestretol, správu prevezme niekto iný.`); r = q.pred; vid = q.vidno; komu = `Vlak ${s.cislo}`; }
    const blizko = vid && r > 0 && r < BLIK_M, sv = this.h.S.light ? 1 : 0; if (s.sv === undefined) s.sv = sv; if (sv !== s.sv) { s.sv = sv; if (blizko) { s.videl = 1; if (sv) { s.zh++; s.tz = this.T; } else s.vyp = 1; } } if (blizko) s.videl = 1;
    if (s.zh > BLIK) return this.hotovo(false, 'Bliklo to priveľa ráz, znamenie nesedelo. Správa ostala u teba.'); if (s.zh === BLIK && sv && this.T - s.tz > 4) return this.hotovo(true, s.T ? `Vlak ${s.cislo} krátko zablikal späť. Správa je odovzdaná.` : 'Človek zdvihol lampu a zmizol medzi stromami. Správa je odovzdaná.');
    if (r <= 0) return s.zh === BLIK ? this.hotovo(true, 'Znamenie videl na poslednú chvíľu. Správa je odovzdaná.') : this.hotovo(false, `${komu} čakal na znamenie, no nesedelo. Správa ostala u teba.`);
    s.txt = !blizko ? (s.T ? `Čakaj na vlak ${s.cislo}, príde oproti.` : `Človek s lampou je o ${kde(r)}.`) : s.zh === BLIK ? 'Dosť, viac neblikaj.' : `${komu} je o ${kde(r)}. ${sv ? 'Zhasni' : 'Rozsvieť'} svetlá, hotovo ${s.zh} z ${BLIK}.`;
  };
  // ------------------------------------------------------------ Babetta chce väčšie kolesá: objednávka sa mení, platí posledné znenie
  /** objednávka tejto jazdy; po obnovení stránky sa vytvorí nová a celé znenie povie posledná úloha */
  P.objednavka = function (nova) { if (nova || !this.obj) { const [f0, f] = dva(FARBY), [k0, k] = dva(KLAKSON); this.obj = { f0, f, k0, k, p: PIESEN[nah(PIESEN.length)], cela: nova ? 0 : 1 }; } return this.obj; };
  const ZAK = 'Zákazník';
  P.z_pstzel1 = function () { const o = this.objednavka(1); return { d: 0, o, t: `Tu zákazník z Holandska. Kolesá chceme väčšie, devätnásťpalcové. A mopedy nech sú ${o.f0}. Rušňovodič, zapíšte si to, prosím.` }; };
  P.k_pstzel1 = function (s) {
    const d = this.h.S.dist - s.D0, o = s.o; s.txt = 'Zapamätaj si objednávku. Platí vždy posledné prianie.'; if (d < 900) { s.pod = d / 900; return; } s.pod = undefined; const p = Math.random() < 0.5;
    this.pytaj(ZAK, `Rozmysleli sme si to. Nie ${o.f0}, ale ${o.f}. Kolesá ostávajú väčšie. Zopakujte objednávku!`, `Väčšie kolesá, ${p ? o.f : o.f0}`, `Väčšie kolesá, ${p ? o.f0 : o.f}`, 40, (i) => (i < 0 ? this.hotovo(false, `Zákazník čakal na odpoveď a zavesil. Platí: väčšie kolesá, ${o.f}.`) : (i === 0) === p ? this.hotovo(true, `Výborne, väčšie kolesá a ${o.f}. Zatiaľ.`) : this.hotovo(false, `To bola stará objednávka. Platí: väčšie kolesá, ${o.f}.`)));
  };
  P.z_pstzel2 = function () { const o = this.objednavka(); return { d: 0, o, t: `Tu zase zákazník. Mopedy chceme ${o.k0}. A keď sa volajú podľa pesničky, nech ju v Čadci niekto zaspieva.` }; };
  P.k_pstzel2 = function (s) {
    const d = this.h.S.dist - s.D0, o = s.o; s.txt = 'Zákazník sa ešte ozve. Pamätaj si, čo platí naposledy.'; if (d < 1200) { s.pod = d / 1200; return; } s.pod = undefined; const p = Math.random() < 0.5;
    this.pytaj(ZAK, `Zmena! ${o.k[0].toUpperCase() + o.k.slice(1)}, nie ${o.k0}. Pesničku chceme ${o.p}. Čo som práve povedal?`, `${p ? o.k : o.k0}, pesnička ${o.p}`, `${p ? o.k0 : o.k}, pesnička ${o.p}`, 40, (i) => (i < 0 ? this.hotovo(false, `Zákazník to vzdal. Platí: ${o.k}, pesnička ${o.p}.`) : (i === 0) === p ? this.hotovo(true, `Presne tak: ${o.k}, pesnička ${o.p}.`) : this.hotovo(false, `Vedúci skladu si vzdychol. Platí: ${o.k}, pesnička ${o.p}.`)));
  };
  P.z_pstlist = function () { const o = this.objednavka(); return { d: 0, o, t: `V Čadci už píšu dodací list a majú dve verzie. O chvíľu ti ich prečítajú, potvrď tú, ktorá platí.${o.cela ? ` Posledná objednávka bola: väčšie kolesá, ${o.f}, ${o.k}.` : ''}` }; };
  P.k_pstlist = function (s) {
    const d = this.h.S.dist - s.D0, o = s.o; s.txt = 'Spomeň si na poslednú objednávku: kolesá, farbu a klaksón.'; if (d < 600) { s.pod = d / 600; return; } s.pod = undefined; const ok = `väčšie kolesá, ${o.f}, ${o.k}`, zl = [`väčšie kolesá, ${o.f0}, ${o.k}`, `väčšie kolesá, ${o.f}, ${o.k0}`, `malé kolesá, ${o.f}, ${o.k}`][nah(3)], p = Math.random() < 0.5;
    this.pytaj('Sklad Čadca', 'Máme dva dodacie listy. Ktorý platí?', p ? ok : zl, p ? zl : ok, 45, (i) => (i < 0 ? this.hotovo(false, `Dodací list museli vypísať bez teba. Platilo: ${ok}.`) : (i === 0) === p ? this.hotovo(true, 'Správny list. Zákazník nemá čo namietať, tak aspoň poďakoval.') : this.hotovo(false, `Zlý list, platilo: ${ok}. Prepíšu ho, kým prídeš.`)));
  };
  // ------------------------------------------------------------ Milión kilometrov: vodič drží rýchlosť, vozmajster medzitým nemá čo merať
  const skuska = (P1) => function () { const { od, do: h, pomaly, roz, dl } = SKUSKA; if (P1) this.volby = {}; const zle = !P1 && this.volby && this.volby.xpst32 === 1; if (roz + dl + 500 > this.h.trat.h.koniec()) return null; return { d: 0, pom: zle ? 1 : 0, lim: zle ? pomaly : h, t: zle ? `Teplé ložisko ostalo vo vlaku. Najbližšie ${kde(roz + dl)} choďte najviac ${pomaly} km/h, nech sa neprehreje.` : `Skúšobný úsek začína o ${kde(roz)} a meria ${kde(dl)}. Držte rovnomerne ${od} až ${h} km/h, ložiská sa musia zohriať rovnako.` }; };
  P.z_pstrych1 = skuska(1); P.z_pstrych2 = skuska(0);
  P.k_pstrych1 = P.k_pstrych2 = function (s, dt, v) {
    const { od, do: h, pomaly, roz, dl } = SKUSKA, R = s.pom ? 500 : roz, D = s.pom ? roz + dl - 500 : dl, d = this.h.S.dist - s.D0 - R, k = v * 3.6, tr = this.h.I.lim || 200, dole = Math.min(od, tr * 0.7), L = s.pom ? pomaly : h;
    if (d < 0) { s.txt = s.pom ? `Spomaľ na ${pomaly} km/h, máš na to ešte ${kde(-d)}.` : `Úsek začína o ${kde(-d)}. Dostaň sa na ${od} až ${h} km/h.`; return; } s.pod = Math.min(1, d / D); const stoj = v < 1.5 /* stojí pred návestidlom, to nie je jeho chyba */, moc = k > L + 2, malo = !s.pom && k < dole && !stoj;
    if (stoj) s.stal = this.T; if (moc || (malo && this.T - (s.stal || -999) > 90)) { s.zle += dt; if (s.zle > SKUSKA.s) return this.hotovo(false, moc ? (s.pom ? 'Ložisko sa zohrialo ešte viac. Vozmajster ho musí v cieli vymeniť.' : 'Išiel si prirýchlo a meranie neplatí. Zopakujú ho pri ďalšej jazde.') : 'Vlak išiel prípomaly a ložiská sa nezohriali. Meranie zopakujú.'); } else s.zle = Math.max(0, s.zle - dt / 4);
    s.txt = moc ? `Spomaľ, choď najviac ${L} km/h!` : malo ? `Pridaj, drž aspoň ${Math.round(dole)} km/h.` : `${s.pom ? `Choď najviac ${pomaly} km/h` : `Drž ${od} až ${h} km/h`}, ešte ${kde(D - d)}.`; if (d >= D) this.hotovo(true, s.pom ? 'Teplota ložiska klesla. Rozhodli ste dobre.' : 'Rovnomerná jazda, presne takú sme potrebovali.');
  };
}
