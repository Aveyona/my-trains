// Misie pre cukrovar v Trenčianskej Teplej (data/misie-cukrovar.json): postrk do kopca medzi Svinnou a Mníchovou Lehotou, znamenia lampou, diviaky pri krmelci a rozhovor s dispečerom.
// Poloha kopca je zo siete koľají (assets/siet, koľaj 6564). Úlohy sa pridajú k misiám vysielačky (src/radio-misie.js), úlohy pri zastavení sú v src/cukrovar-ulohy.js.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { Zver } from './zver-model.js';
import { lampaGeo } from './handlova.js';

const KOPEC = { e: 6564, sm: -1, dl: 2600 }, ZHODA = 2.5, ZLE_S = 40, POSTRK_ID = 'u2', TLAK = 180e3 /* N */, VYKON = 1000e3 /* W */, NECH_S = 25;
const POSTY = [700, 1500, 2300], KRMELEC = { od: 150, v: 15 }, mat = new THREE.MeshLambertMaterial({ vertexColors: true }), svieti = new THREE.MeshBasicMaterial({ vertexColors: true });
const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m');
/** spoločný stav postrku: faza 0 nič, 1 čaká na zatrúbenie, 2 tlačí; P = stupeň postrku, V = stupeň vodiča, prid = koľkokrát druhý hráč pridal, druhy = jeho meno */
export const POSTRK = { faza: 0, P: 0, V: 0, prid: 0, druhy: '' };
/** pre druhého hráča spolu s polohou vlaku (src/online.js) */
export const postrkVon = () => (POSTRK.faza ? { kot: [POSTRK.faza, Math.round(POSTRK.P * 10), Math.round(Math.min(10, POSTRK.V) * 10), 0] } : {});
/** pokyn pre druhého hráča a či teraz smie pridať */
export function postrkText(faza, P, V) { if (faza < 2) return ['Vodič pred kopcom zatrúbi. Potom začni tlačiť.', false]; if (P > V + ZHODA) return ['Tlačíš viac ako vodič, vozne sa stláčajú. Chvíľu počkaj.', false]; if (P < V - ZHODA) return ['Vodič ťahá viac ako ty, pridaj!', true]; return ['Tlačíte rovnako. Stupeň pomaly klesá, preto občas pridaj.', P < V + 0.5]; }

export function pridajCukrovar(P) {
  const kP = P.kPrameni, kr = P.krok, zv = P.zver, zr = P.zrus;
  // ------------------------------------------------------------ Posledná repa: postrk
  P.kPrameni = function (k) {
    if (k !== 'ctpostrk') return kP.call(this, k); const { net, trat } = this.h, E = net.edges[KOPEC.e], c = E && trat.h.celo(1); if (!c || !c.l) return null;
    for (const q of net.ahead(c.l, 1, 2600)) if (q.e === KOPEC.e && q.sign === KOPEC.sm) return q.d0 > 0 ? { d: q.d0 } : null; return null;
  };
  P.z_ctpostrk = function () { const L = this.kPrameni('ctpostrk'); if (!L || L.d < 150) return null; return { d: L.d, zac: this.h.S.dist + L.d, zla: 0, t: `O ${kde(L.d)} začína kopec. Zatrúb a postrk začne tlačiť. Potom drž približne taký stupeň ťahu, aký hlási postrk.` }; };
  P.k_ctpostrk = function (s, dt) {
    const { S, snd } = this.h; if (!this.pk) this.novyPostrk(); const d = (s.d = s.zac - S.dist); POSTRK.V = (S.tract || 0) * 10;
    if (s.zahukal && d < 800 && !s.ok) { s.ok = 1; POSTRK.faza = 2; POSTRK.P = Math.max(2, Math.min(10, POSTRK.V)); snd.horn && setTimeout(() => { snd.horn(true, 'v'); setTimeout(() => snd.horn(false), 500); }, 900); this.h.radio('Postrk', 'Počujem vás, tlačím. Hlásim vám svoj stupeň, držte sa ho.'); }
    if (!s.ok) { POSTRK.faza = 1; s.trub = d < 700 ? 1 : 0; s.txt = d < 700 ? 'Postrk čaká na zatrúbenie, potom začne tlačiť.' : `Kopec začína o ${kde(d)}.`; if (d < -200) { this.pustPostrk(6); this.hotovo(false, 'Nezatrúbil si. Postrk začal tlačiť, až keď vlak spomalil.'); } return; }
    s.trub = 0; const roz = POSTRK.V - POSTRK.P, zle = Math.abs(roz) > ZHODA && !(S.cyl > 0.3); if (d > 0) { s.txt = `Postrk tlačí na ${Math.round(POSTRK.P)}. stupni. Kopec začína o ${kde(d)}.`; return; }
    s.pod = Math.min(1, -d / KOPEC.dl); s.zla = zle ? s.zla + dt : Math.max(0, s.zla - dt / 4); const P0 = Math.round(POSTRK.P);
    if (s.zla > ZLE_S) { this.pustPostrk(6); return this.hotovo(false, roz > 0 ? 'Vodič ťahal, postrk nestíhal a vlak trhal. Postrk už tlačí po svojom, do Mníchovej Lehoty prídete.' : 'Postrk tlačil do vlaku, ktorý neťahal, a vozne na seba narážali. Postrk už ide po svojom, do Mníchovej Lehoty prídete.'); }
    s.txt = `Postrk tlačí na ${P0}. stupni, ty si na ${Math.round(POSTRK.V)}. ${zle ? (roz > 0 ? 'Uber ťah!' : 'Pridaj ťah!') : 'Dobre, drž to.'} Ešte ${kde(KOPEC.dl + d)}.`;
    if (-d >= KOPEC.dl) { this.pustPostrk(5); this.hotovo(true, 'Najhorší kúsok kopca je za vami a vlak ani raz netrhol. V Mníchovej Lehote zastavte, postrk sa odpojí.'); }
  };
  /** úloha skončila, postrk ešte tlačí sám až do prvého zastavenia */
  P.pustPostrk = function (p) { POSTRK.faza = 0; POSTRK.P = p; if (this.pk) this.pk.sam = 1; };
  P.novyPostrk = function () { POSTRK.faza = 1; POSTRK.P = POSTRK.V = POSTRK.prid = 0; return (this.pk = { sam: 0, t: 0, nech: 0, stal: 0, os: 0 }); };
  P.zrusPostrk = function () { if (!this.pk) return; this.pk = null; this.h.S.postrk = 0; Object.assign(POSTRK, { faza: 0, P: 0, V: 0, prid: 0 }); const spr = this.h.trat.h.spr(); if (spr) spr.zmaz(POSTRK_ID); };
  P.zrus = function () { const s = this.s; zr.call(this); if (s && s.k === 'ctpostrk' && !s.vys) this.zrusPostrk(); };
  /** tlak na konci vlaku a rušeň za posledným vozňom; beží aj po splnení úlohy, kým vlak nezastaví */
  P.krokPostrk = function (dt) {
    const Q = this.pk, { S, net, center } = this.h, spr = this.h.trat.h.spr(), v = Math.abs(S.v); if (!Q) return; if (!S.run || S.sleduj || S.havaria) return this.zrusPostrk();
    if (Q.sam && !Q.dole) { if (v < 0.05) Q.stal += dt; if (Q.stal > 3) { Q.dole = 1; S.postrk = 0; } }
    if (POSTRK.faza === 2 && !Q.sam) {
      if (POSTRK.prid) { POSTRK.P = Math.min(10, POSTRK.P + 2 * POSTRK.prid); POSTRK.prid = 0; Q.nech = 0; } Q.nech += dt;
      if (POSTRK.druhy && Q.nech < NECH_S) POSTRK.P = Math.max(2, POSTRK.P - dt * 0.25); // vedie ho druhý hráč
      else if ((Q.t -= dt) <= 0) { const st = (w) => (w < 1 ? 10 : w > 15.5 ? 2 : w > 13 ? 4 : w > 9 ? 6 : 8), c = st(v + 0.8) <= POSTRK.P && st(v - 0.8) >= POSTRK.P ? POSTRK.P : st(v) /* pri hranici sa stupeň stále nemení */; if (Math.abs(c - POSTRK.P) > 0.6) { POSTRK.P += Math.max(-2, Math.min(2, c - POSTRK.P)); Q.t = 12; } }
    }
    const tlaci = !Q.dole && (POSTRK.faza === 2 || Q.sam) && !(S.cyl > 0.3) && !S.emerg && (v > 0.5 || S.tract > 0.05) && v < 16.6; S.postrk = tlaci ? POSTRK.P / 10 * Math.min(TLAK, VYKON / Math.max(2, v)) * S.rev : 0;
    if (!spr || !S.front || !net.edges[S.front.e]) return; let o = Q.o; if (o && !spr.M.has(POSTRK_ID)) o = Q.o = null; const L = this.h.dlzka() - 3.7; /* S.front je pri prvom podvozku, postrk sa meria od predného spriahadla */
    if (Q.dole) { if (o) { const p = o.voz[0].G.position; if (Math.hypot(p.x - center.x, p.z - center.z) > 900) this.zrusPostrk(); } else this.zrusPostrk(); return; }
    if (o) { const ds = S.dist - Q.dist; Q.dist = S.dist; if (ds > 0) { o.move(ds, () => {}); Q.os += ds; o.pose(Q.os, Q.os / 0.5, v); } }
    if ((Q.cak = (Q.cak || 0) - dt) > 0) return; Q.cak = 1; const cesta = net.ahead(S.front, -1, L + 60), i = cesta.findIndex((q) => L >= q.d0 && L <= q.d0 + q.len); if (i < 0) return; const q = cesta[i], s0 = q.from + (L - q.d0) * q.sign;
    if (o && o.gen === net.gen && (o.H.e !== q.e || Math.abs(o.H.s - s0) < 3)) return; /* koleso v koľaji sedí; na výhybke sa poloha porovná o sekundu */ if (o) { spr.zmaz(POSTRK_ID); Q.o = null; } const P0 = cesta.slice(i).reverse().map((x) => [x.e, -x.sign]);
    if (spr.postav(POSTRK_ID, { voz: ['R751'], nl: '', P: P0, e: q.e, s: s0, d: -q.sign }, '')) { Q.o = spr.M.get(POSTRK_ID); Q.dist = S.dist; }
  };
  P.krok = function (dt) { kr.call(this, dt); if (this.pk) this.krokPostrk(dt); };

  // ------------------------------------------------------------ Sviečky, ktoré sladia: znamenia lampou
  P.z_ctlampa = function () {
    const { trat, S } = this.h; if (POSTY[2] + 500 > trat.h.koniec()) return null; const L = POSTY.map((r) => { const b = trat.bod(r); return b && { ...b, d0: S.dist + r, bk: this.bok(b, 5) || 1 }; }); if (L.some((x) => !x)) return null;
    return { L, i: 0, ano: 0, zbad: 0, cyk: 0, d: POSTY[0], t: 'Pri trati stoja traja strážnici. Keď pôjdeme okolo, mávni im lampou, ale len keď sa pašerák nedíva. Stačí, ak nás uvidia dvaja.' };
  };
  P.k_ctlampa = function (s, dt) {
    const { S, scene, ces, center } = this.h, b = s.L[s.i]; s.cyk += dt; const c = s.cyk % 15, diva = c < 8, zmena = Math.ceil(diva ? 8 - c : 15 - c); if (!b) { s.otazka = null; const ok = s.ano >= 2; return this.hotovo(ok, ok ? 'Strážnici znamenie videli a poslali správu do Horného Srnia. Pašerák nič netuší.' : 'Znamenie videl najviac jeden strážnik. Colník si musí poradiť sám.'); }
    const d = (s.d = b.d0 - S.dist); if (d < 700 && !b.c) {
      const [x, z] = this.bod(b, 0, b.bk * 5), y = ces.zem(x, z, b.y); b.c = this.clovek(s, x, z, y, { hore: 0x2f3b33, dole: 0x23262b, ciapka: 0x1f2a24, uniforma: 0 }); const [tel, pl] = lampaGeo(), G = b.G = new THREE.Group(); G.add(new THREE.Mesh(tel, mat), new THREE.Mesh(pl, svieti)); G.position.set(x + 0.35, y + 1.25, z); G.scale.setScalar(1.4); b.y1 = y + 1.25;
      if (!s.G) { s.G = new THREE.Group(); scene.add(s.G); } s.G.add(G);
    }
    for (const q of s.L) if (q.c) { const a = Math.atan2(-(center.x - q.c.x), -(center.z - q.c.z)); q.c.zrus().cakaj(1, q.videl ? 'mava' : 'volny', a); q.G.position.y = q.y1 + (q.videl ? 0.35 + Math.sin(this.T * 4) * 0.12 : 0); }
    const stav = diva ? `Pašerák sa díva von, počkaj. Odvráti sa asi o ${zmena} s.` : `Pašerák sa nedíva, máš ešte ${zmena} s.`; s.pod = Math.min(1, s.i / 3);
    if (d > 400) { s.otazka = null; s.txt = `${s.i + 1}. strážnik je o ${kde(d)}. Znamenie videli ${s.ano} z 3.`; return; }
    if (d < -15) { s.otazka = null; s.i++; if (!b.videl) this.h.snd.beep(300, 0.12); return; }
    if (b.videl) { s.otazka = null; s.txt = 'Strážnik ti odpovedal lampou.'; return; }
    const f = (i) => { if (i !== 0) return; if (s.cyk % 15 < 8) { s.zbad++; if (s.zbad >= 2) return this.hotovo(false, 'Pašerák lampu zbadal druhýkrát, vyskočil z vlaku a zmizol v tme. Debna však ostala u vás.'); b.d0 = Math.min(b.d0, S.dist - 16); this.h.radio('Tajný colník', 'Pozor, díval sa! Povedal som mu, že si svietiš na manometer. Druhýkrát mi neuverí.'); } else { b.videl = 1; s.ano++; this.h.snd.beep(880, 0.08); } };
    s.txt = ''; s.otazka = { text: `Strážnik je o ${kde(d)}. ${stav}`, tl: ['Mávnuť lampou', 'Počkať'], do: this.T + Math.max(1, d / Math.max(3, Math.abs(S.v))), f };
  };

  // ------------------------------------------------------------ Diviaky z Diviakov: krmelec s kukuricou
  P.z_ctdiviak = function () { const b = this.miesto(this.od, 2600, 200, 7); if (!b || b.d + 300 > this.h.trat.h.koniec()) return null; return { ...b, rep: 100, t: `Diviaky zjedajú repu po celom vozni. O ${kde(b.d)} je pri trati krmelec s kukuricou, tú majú radšej. Pred ním spomaľte na ${KRMELEC.v} km/h a zatrúbte.` }; };
  P.s_ctdiviak = function (s) {
    const b = new Builder(), [x, z] = this.bod(s, 0, s.bk * 7.5), y = this.h.ces.zem(x, z, s.y), D = 0x7a5a38, G = (s.G = new THREE.Group()); for (const u of [-1.2, 1.2]) for (const o of [-0.5, 0.5]) b.rod([u, 0, o], [u, o > 0 ? 1.9 : 1.6, o], 0.05, D, 7);
    b.box(0, 0.62, 0, 2.6, 0.08, 1, D); for (const o of [-0.5, 0.5]) b.box(0, 0.78, o, 2.6, 0.26, 0.05, D); b.box(0, 0.8, 0, 2.4, 0.22, 0.86, 0xe0b32c); b.box(0, 1.86, 0, 3, 0.07, 1.6, 0x5c4a33); for (let i = 0; i < 26; i++) b.box(((i * 37) % 50) / 10 - 2.5, 0.04, ((i * 23) % 30) / 10 - 1.5, 0.12, 0.07, 0.2, 0xe8bd35);
    const m = new THREE.Mesh(b.build(), mat); m.castShadow = m.receiveShadow = true; G.add(m); G.position.set(x, y, z); G.rotation.y = Math.atan2(-s.a.tz, s.a.tx); this.h.scene.add(G); s.zver = new Zver(this.h.scene); s.Z = null;
  };
  P.zver = function (s, dt) {
    if (s.k !== 'ctdiviak') return zv.call(this, s, dt); if (!s.Z) return; const K = [];
    s.Z.forEach((q, i) => { if ((q.cak -= dt) > 0) return; const U = [-1.9, -0.7, 0.6, 1.8, 0][i], O = s.bk * (i === 4 ? 9.3 : i % 2 ? 6.2 : 6.5), dl = Math.hypot(U - q.u, O - q.o), r = Math.min(dl / Math.max(dt, 1e-3), q.u < -6 ? 8 : 4), sm = [(U - q.u) / (dl || 1), (O - q.o) / (dl || 1)]; let a; if (dl > 0.1) { q.u += sm[0] * r * dt; /* najprv od vlaku, potom popri trati */ q.o += (Math.abs(q.o) < 4.4 ? s.bk * 3 : sm[1] * r) * dt; } const [x, z] = this.bod(s, q.u, q.o), y = this.h.ces.zem(x, z, s.y), ide = dl > 0.15; { const [X, Z] = ide ? this.bod(s, q.u + sm[0], q.o + sm[1]) : this.bod(s, U, s.bk * 7.5); a = Math.atan2(-(X - x), -(Z - z)); } q.f += (ide ? r : 0) * dt * 5; K.push({ k: 'diviak', x, y, z, a, f: q.f, w: ide ? 1 : 0, hl: ide ? 0 : 0.7 + Math.sin(this.T * 2 + i) * 0.15, m: i < 2 ? 1.05 - i * 0.12 : 0.62, p: 0, s: i / 5, st: ide && r > 3 ? 1 : 0, c1: [0.2, 0.16, 0.13], c2: [0.32, 0.26, 0.2] }); });
    s.zver.kresli(K, this.h.cam.position);
  };
  P.k_ctdiviak = function (s, dt, v, d) {
    const kmh = v * 3.6, von = () => { if (!s.Z) s.Z = [0, 1, 2, 3, 4].map((i) => ({ u: -d - 38 - i * 1.6, o: s.bk * 2.2, f: i, cak: i * 0.45 })); }; if (s.von) { s.txt = 'Diviaky vyskočili a bežia ku krmelcu!'; if (this.T - s.von > 16) this.hotovo(true, `Všetkých päť diviakov je pri krmelci. V najplnšom vozni ostalo ${Math.round(s.rep)} % repy.`); return; }
    s.rep = Math.max(0, s.rep - dt / 6); s.pod = s.rep / 100; if (s.rep < 30) return this.hotovo(false, 'Diviaky dojedli vozeň, zaspali v ňom a poľovník ich vyložil až neskôr.'); s.lim = d < 450 ? KRMELEC.v : d < 1000 ? 40 : d < 1800 ? 60 : 0; s.trub = d < KRMELEC.od && d > 0 && kmh <= KRMELEC.v + 3 && !s.ok ? 1 : 0;
    if (s.zahukal && d < KRMELEC.od && d > -20) { if (kmh <= KRMELEC.v + 3) s.ok = 1; else s.rych = this.T; } if (s.ok && d < 60) { s.von = this.T; von(); return; }
    if (d < -30) return this.hotovo(false, kmh > KRMELEC.v + 3 ? 'Vlak išiel prirýchlo, diviaky sa báli vyskočiť. Vyložili ich až pri vedľajšom poli.' : 'Pri krmelci si nezatrúbil a diviaky ho prespali za repou. Vyložili ich až pri vedľajšom poli.');
    s.txt = s.ok ? 'Diviaky zacítili kukuricu. Drž rýchlosť, hneď vyskočia.' : s.trub ? `Krmelec je o ${kde(d)}, diviaky ešte jedia.` : d < 700 ? `Spomaľ na ${KRMELEC.v} km/h, krmelec je o ${kde(d)}. V najplnšom vozni je ${Math.round(s.rep)} % repy.` : `Krmelec je o ${kde(d)}. V najplnšom vozni je ešte ${Math.round(s.rep)} % repy.`;
  };

  // ------------------------------------------------------------ Diviaky z Diviakov: dispečer si myslí, že ide o stanicu
  const OT = [['Hlásite, že vám Diviaky zjedli repu. Stanica predsa repu nejedáva. Kto ju zjedol?', 'Nie stanica, zvieratá', 'Áno, celé Diviaky', 'Zjedli ju Diviaky, píšem, celá obec. To bude dlhé hlásenie.'], ['Zvieratá? A ako viete, že to boli diviaky, a nie cestujúci z Diviakov?', 'Mali štyri nohy a rypák', 'Povedali, že sú odtiaľ', 'Tak predsa cestujúci. Mali aspoň lístok?'], ['Dobre, štyri nohy. A kde tie diviaky vystúpili?', 'Sami pri krmelci', 'V stanici Diviaky', 'Takže vystúpili doma. Potom je všetko v poriadku.']];
  P.z_ctdisp = function () { return { i: 0, dobre: 0, dal: 0, t: 'Vo vlaku vám chýba repa a v hlásení je napísané, že ju zjedli Diviaky. Vysvetlite mi to, prosím.' }; };
  P.k_ctdisp = function (s) {
    if (s.i >= OT.length) return s.dobre >= 2 ? this.hotovo(true, 'Už rozumiem, diviaky z Diviakov. Toto hlásenie si dám zarámovať.') : this.hotovo(false, 'Zapisujem, že repu zjedla stanica Diviaky. Budú sa čudovať.'); s.pod = s.i / OT.length; s.txt = 'Dispečer si to zapisuje.'; if (this.T < s.dal) return;
    const [t, ano, nie, zle] = OT[s.i], na = Math.random() < 0.5 ? 0 : 1; this.pytaj('Dispečer', t, na ? nie : ano, na ? ano : nie, 30, (i) => { s.i++; s.dal = this.T + 4; if (i === na) s.dobre++; else if (s.i < OT.length) this.h.radio('Dispečer', i < 0 ? 'Ste tam? Píšem si, že neviete.' : zle); });
  };
}
