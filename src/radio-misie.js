// Desať bočných misií, ktoré ponúka vysielačka: koncové svetlá, prehliadka po búrke, skúška priecestia, prednosť rýchliku, kolega na striedanie, skúška signálu,
// vlak bez vysielačky, pes pri trati, fotografi a nočný kľud. Ponuku, panel a odmenu rieši src/udalosti.js (záznamy s poľom radio), tu je miesto a priebeh.
// Stretnutia sú vždy so skutočným vlakom z poriadku. Keď sa misia nedá dokončiť nie vinou hráča, skončí sa bez výčitky aj bez odmeny.
import * as THREE from 'three';
import { teraz } from './hodiny.js';
import { Stavbar as Builder } from './build.js';
import { Clen } from './clen.js';
import { vetvy } from './praca.js';
import { Zver } from './zver-model.js';
import { hladaj } from './obchadzka.js';
import { druhMisie } from './grafikon.js';
import { pridajHandlovu } from './handlova.js';
import { pridajSvit } from './svit.js';
import { pridajCukrovar } from './cukrovar-misie.js';
import { pridajHricov } from './hricov.js';
import { pridajPotichu } from './potichu.js';
import { pridajDrot } from './elektrina.js';
import { pridajKysak } from './kysak.js';
import { pridajKostolany } from './kostolany.js';
import { pridajKrompachy } from './krompachy.js';
import { pridajRampova } from './rampova.js';
import { pridajZilinu } from './zilina.js';
import { pridajNoveMesto } from './nove-mesto.js';
import { pridajLadce } from './ladce.js';
import { pridajStrojarne } from './strojarne.js';
import { pridajPrekladisko } from './prekladisko.js';
import { pridajAutomobilku } from './automobilka.js';
import { pridajKosice } from './kosice-hry.js';
import { pridajLieh } from './liehovar.js';
import { pridajPuchov } from './puchov.js';
import { pridajDevinsku } from './devinska.js';
import { pridajTurany } from './turany.js';
import { pridajSucany } from './sucany.js';
import { pridajTsk } from './tsk.js';
import { pridajTrafo } from './trafo.js';
import { pridajLeopoldov } from './leopoldov.js';
import { pridajOpravovne } from './opravovne.js';
import { pridajVkostolany } from './vkostolany.js';
import { pridajTrnavu } from './trnava.js';
import { pridajZapad } from './trnava-zapad.js';
import { pridajRacu } from './raca.js';
import { pridajHnojiva } from './hnojiva.js';
import { pridajTeplaren } from './teplaren.js';
import { pridajDynamitku } from './dynamitka.js';

export const LIM = { meranie: 10, burka: 40, pes: 40, foto: 40, klud: 60 }, BURKA_M = 1500, ODPOVED_S = 15, OTAZKA_S = 30, KLUD_M = 800, STRETNE_S = 900, CAKA_S = 600;
/** misia Šetri prúdom: najvyšší stupeň ťahu, o koľko metrov sa začne rátať, dĺžka úseku a koľko sekúnd meniareň znesie viac */
export const SETRI = { tah: 6, od: 500, dl: 3000, s: 6 };
/** horúce ložisko: o koľko metrov sa začne rátať, dĺžka úseku, najviac stupňov, teplota pri státí a o koľko stúpne na každý km/h (pri 48 km/h sa ustáli tesne pod hranicou), za koľko sekúnd sa mení */
export const LOZ = { od: 500, dl: 4000, max: 110, zac: 40, km: 1.45, s: 70 };
const NAVYSE = 45, mat = new THREE.MeshLambertMaterial({ vertexColors: true }), nah = (l) => l[Math.random() * l.length | 0], m0 = (d) => Math.max(0, Math.round(d / 10) * 10), RYCH = new Set(['rychlik', 'ic', 'nocny']);
const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : m0(d) + ' m');
const VOLNY = { hore: 0x3f5a3a, dole: 0x23262b }, FOTO = (b) => { b.box(0, -0.6, -0.04, 0.14, 0.1, 0.07, 0x17181a).rod([0, -0.62, -0.05], [0, -0.7, -0.05], 0.035, 0x26282b, 12); };

/** vedľajšia koľaj pred vlakom: P = I.path, od = najbližšia použiteľná vzdialenosť, L = dĺžka vlaku, plna(e) = obsadená hrana, pri(e) = je v stanici; vráti { d, z hrany, povodne, V výhybky [kľúč, hrana] } */
export function vedlajsia(net, P, od, L, plna, pri = () => true) {
  const cesta = new Set(P.map((q) => q.e)); let naj = null;
  for (let i = 0; i < P.length - 2; i++) {
    const p = P[i], d = p.d0 + p.len; if (d < od || !p.opts || p.opts.length < 2) continue; if (d > od + 6000) break;
    for (const o of p.opts) {
      const e = o >> 1, s = o & 1 ? -1 : 1, E = net.edges[e]; if (!E || e === P[i + 1].e || cesta.has(e) || plna(e)) continue;
      const J = new Map(); for (let j = i + 2; j < P.length; j++) J.set(P[j].e * 2 + (P[j].sign > 0 ? 1 : 0), j); const r = hladaj(net, [e, s], J, (x, q) => plna(x) || (cesta.has(x) && !J.has(x * 2 + (q > 0 ? 1 : 0))), 3500); if (!r) continue;
      const z = [[e, s, E.len], ...r[0]], D = z.reduce((a, q) => a + q[2], 0), dl = z.reduce((a, q) => (q[2] > a[2] ? q : a)); if (D < L + 90 || D > 3200 || net.edges[dl[0]].main || !pri(dl[0])) continue; if (naj && naj.D <= D) continue;
      const V = [[p.key, e]]; for (let k = 1; k < z.length; k++) { const kl = z[k - 1][0] * 2 + (z[k - 1][1] > 0 ? 1 : 0); if ((net.links.get(kl) || []).length > 1) V.push([kl, z[k][0]]); } naj = { d, D, z: z.map((q) => q[0]), povodne: P.slice(i + 1, r[1]).map((q) => q.e), V };
    } if (naj) return naj;
  } return null;
}

export class RadioMisie {
  /** h = { S, I, scene, net, world, cars, ces, cam, snd, ai, center, trat (src/trat-ulohy.js), graf(), moj() = číslo môjho vlaku z poriadku, dlzka(), vlak(), hod(), prsi(), huka(), radio(kto, text), vyhybka(kľúč, hrana), lokoPoloha(), pred() = stanice pred vlakom } */
  constructor(h) { this.h = h; this.T = 0; this.s = null; this.K = null; this.vedlajsia = vedlajsia; }
  zrus() { const s = this.s; this.s = null; if (s) this.uprac(s); }
  uprac(s) { if (this['u_' + s.k]) this['u_' + s.k](s); this.svietia(s, true); for (const c of s.C || []) c.zahod(); s.C = null; if (s.G) { this.h.scene.remove(s.G); s.G.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); s.G = null; } if (s.zver) { for (const q of s.zver.M.values()) { this.h.scene.remove(q.o); q.o.geometry.dispose(); q.m.dispose(); q.d.dispose(); } s.zver = null; } if (s.g) s.g.nesvieti = 0; }
  /** pripraví misiu; vráti vzdialenosť v metroch, 0 = teraz sa nedá */
  zacni(k) { if (this.s) { if (!this.s.vys) return null; this.zrus(); } const s = this['z_' + k](); if (!s) return null; const { S } = this.h; Object.assign(s, { k, D: S.dist, D0: S.dist, bolo: 0, prijate: 0, t0: this.T, zle: 0, huk: 0, hukol: this.h.huka() ? 1 : 0, vys: null, otazka: null, txt: '' }); s.d = s.d ?? 0; return (this.s = s); }
  prijmi() { const s = this.s; if (!s) return; s.prijate = 1; s.t0 = this.T; s.D0 = this.h.S.dist; }
  hotovo(ok, text) { const s = this.s; if (!s || s.vys) return; s.otazka = null; s.vys = { ok, text }; if (s.g) s.g.nesvieti = 0; }
  pytaj(kto, text, a, b, cas, f) { this.s.otazka = { text, tl: [a, b], do: this.T + cas, f }; this.h.radio(kto, text); }
  odpovedz(i) { const o = this.s && this.s.otazka; if (!o) return false; this.s.otazka = null; o.f(i); return true; }

  // ------------------------------------------------------------ spoločné
  /** odkiaľ sa dá úloha začať, aby hráč stihol odpovedať aj spomaliť */
  get od() { return this.h.trat.brzdna + Math.abs(this.h.S.v) * NAVYSE; }
  /** čelo vlaku a smer jazdy */
  celo() { const { S, net } = this.h; if (!S.front || !net.edges[S.front.e]) return null; const F = net.at(S.front.e, S.front.s, {}), d = S.front.d; return { x: F.x, z: F.z, dx: F.tx * d, dz: F.tz * d }; }
  /** poloha pred čelom: [koľko dopredu, koľko nabok] */
  voci(c, x, z) { const X = x - c.x, Z = z - c.z; return [X * c.dx + Z * c.dz, Math.abs(X * c.dz - Z * c.dx)]; }
  mapa(p) { const { net } = this.h; return [net.X(p.x * 1e7), net.Z(p.y * 1e7)]; }
  /** voľné miesto vedľa koľaje: strana vpravo 1, vľavo −1 alebo 0, keď sú koľaje aj tam */
  bok(b, o = 6.5) { const { net } = this.h, a = b.a, f = (k) => net.near(a.x - a.tz * b.sm * o * k, a.z + a.tx * b.sm * o * k, 12, b.e), r = f(1), l = f(-1); return Math.max(r, l) < 5 ? 0 : r >= l ? 1 : -1; }
  /** bod u metrov dopredu a o metrov nabok (kladné vpravo v smere jazdy) */
  bod(b, u, o) { const a = b.a, tx = a.tx * b.sm, tz = a.tz * b.sm; return [a.x + tx * u - tz * o, a.z + tz * u + tx * o]; }
  miesto(od, po, st = 350, o = 6.5) { const { trat } = this.h; for (let r = od; r < od + po; r += 70) { const b = trat.bod(r); if (!b) return null; if (!trat.volne(b, st)) continue; const k = this.bok(b, o); if (k) return { ...b, d: r, bk: k }; } return null; }
  /** najbližší skutočný vlak, ktorý prejde týmto miestom oproti; v pamäti drží jeho číslo */
  oproti() {
    const graf = this.h.graf(), c = this.celo(); if (!graf || !graf.trate || !c) return null; const now = teraz(), v = Math.max(12, Math.abs(this.h.S.v)); let n = null;
    for (const T of graf.dnes(now)) { if (T.id === this.h.moj()) continue; const p = graf.poloha(T, now); if (!p || p.havaria) continue; const [x, z] = this.mapa(p), [u] = this.voci(c, x, z), D = Math.hypot(x - c.x, z - c.z); if (u < 0 || D > 16000 || D < (v + 25) * NAVYSE + 700 || (n && D > n.D)) continue;
      let A = [x, z], ok = 0; for (let t = 15; t <= STRETNE_S && !ok; t += 15) { const q = graf.poloha(T, now + t * 1000); if (!q) break; const B = this.mapa(q), dx = B[0] - A[0], dz = B[1] - A[1], l = dx * dx + dz * dz; if (l > 1) { const k = Math.max(0, Math.min(1, ((c.x - A[0]) * dx + (c.z - A[1]) * dz) / l)); if (Math.hypot(A[0] + dx * k - c.x, A[1] + dz * k - c.z) < 160 && dx * c.dx + dz * c.dz < 0) ok = 1; } A = B; } if (ok) n = { T, D };
    } return n && { T: n.T, d: 0, cislo: n.T.cislo };
  }
  /** kde je sledovaný vlak: pred = čelo pred nami, zad = jeho koniec pred nami, bok = ako ďaleko nabok, vidno = je v krajine */
  vlak(s) {
    const c = this.celo(); if (!c) return null; const g = this.h.ai.V.get(s.T.id); if (g && g.ok && !g.vrak) { const L = g.L.body.position, w = g.V.voz[g.V.voz.length - 1], z = w ? w.G.position : L, [a, b] = this.voci(c, L.x, L.z), [e] = this.voci(c, z.x, z.z); return { pred: a, zad: e, bok: b, vidno: 1, g, w }; }
    const p = this.h.graf() && this.h.graf().poloha(s.T); if (!p) return null; const [a, b] = this.voci(c, ...this.mapa(p)); return { pred: a, zad: a, bok: b, vidno: 0 };
  }
  /** zhasne alebo rozsvieti koncové svetlá sledovaného vlaku */
  svietia(s, ano) { if (ano) { if (s.zhas) for (const o of s.zhas) o.visible = true; s.zhas = null; return; } const q = this.vlak(s), k = q && q.w && q.w.konc; if (k && (!s.zhas || s.zhas[0] !== k)) { this.svietia(s, true); k.visible = false; s.zhas = [k]; } }
  clovek(s, x, z, y, o, dopl) { const c = new Clen({ scene: this.h.scene, ces: this.h.ces }, mat, { vlasy: 0x4a3020, ciapka: 0, uniforma: 0, ...o }, dopl); c.na(x, z, y); (s.C = s.C || []).push(c); return c; }
  /** rýchlosť nad limitom: po piatich sekundách misia končí; vráti true, keď skončila */
  rychlo(s, dt, lim, text) { const v = Math.abs(this.h.S.v) * 3.6; if (v > lim + 4) { s.zle += dt; if (s.zle > 5) { this.hotovo(false, text); return true; } } return false; }

  krok(dt) {
    this.T += dt; const { S, trat } = this.h; if (this.K) { this.K.krok(dt, this.T); if (this.K.hotovy) { this.K.zahod(); this.K = null; } } const s = this.s; if (!s) return; if (!S.run || S.sleduj || S.havaria) return this.zrus();
    if (s.e !== undefined) { if (!this.h.net.edges[s.e]) return this.zrus(); const d = trat.kolko(s); if (d === null) return s.prijate && !s.vys ? this.hotovo(null, 'Cesta vlaku sa zmenila, misiu dostane iný vlak.') : this.zrus(); s.d = d; }
    if (s.prijate && s.a) { const D = Math.hypot(s.a.x - this.h.center.x, s.a.z - this.h.center.z); if (D < 1200 && !s.je) { s.je = 1; if (this['s_' + s.k]) this['s_' + s.k](s); } if (s.vys && s.d < 0 && D > 500) return this.zrus(); }
    const hu = this.h.huka(); s.zahukal = hu && !s.hukol; s.hukol = hu ? 1 : 0; if (s.C && s.d < 500) for (const c of s.C) c.krok(dt, this.T); if (s.zver) this.zver(s, dt); if (!s.prijate) return;
    if (s.vys) { if (!s.a && this.T > (s.tK = s.tK || this.T + 60)) this.zrus(); return; } if (s.otazka) { s.txt = ''; if (this.T > s.otazka.do) { const o = s.otazka; s.otazka = null; o.f(-1); } if (this.s === s && s.k !== 'signal' && s.k !== 'burka' && !s.k.startsWith('trbal') && s.k !== 'ctlampa' && s.k !== 'skltok' /* pece tuhnú, aj kým vodič rozmýšľa */ && s.k !== 'leoatr' /* papier sa hreje aj medzi stlačeniami */) return; } if (!s.vys) this['k_' + s.k](s, dt, Math.abs(S.v), s.d);
  }

  // ------------------------------------------------------------ 1 koncové svetlá
  z_koncove() { const s = this.oproti(); if (!s) return null; s.zhasnute = Math.random() < 0.35; s.t = `Vlaku ${s.cislo}, ktorý ide oproti vám, hlásili nesvietiaci koniec. Keď ho stretnete, pozrite sa, či mu vzadu svietia červené svetlá, a nahláste nám to.`; return s; }
  k_koncove(s) {
    const q = this.vlak(s); if (!q || this.T - s.t0 > STRETNE_S) return this.hotovo(null, `Vlak ${s.cislo} ste nestretli, pozrie sa naňho niekto iný.`); if (s.zhasnute && q.vidno) this.svietia(s, false); s.txt = q.pred > 0 && q.vidno ? `Vlak ${s.cislo} prichádza. Sleduj, či mu vzadu svietia dve červené svetlá.` : `Čakaj na vlak ${s.cislo}, príde oproti.`;
    if (q.pred < -30 && !q.vidno) return this.hotovo(null, `Vlak ${s.cislo} išiel inou koľajou, pozrie sa naňho niekto iný.`); if (!q.vidno || q.zad > -25) return; const sv = !s.zhas; if (q.bok > 90) return this.hotovo(null, `Vlak ${s.cislo} išiel ďaleko od vás, pozrie sa naňho niekto iný.`);
    this.pytaj('Dispečer', `Vlak ${s.cislo} vás minul. Svietia mu vzadu červené svetlá?`, 'Svietia', 'Nesvietia', OTAZKA_S, (i) => (i < 0 ? this.hotovo(false, 'Hlásenie neprišlo, koniec vlaku skontrolujú v stanici.') : (i === 0) === sv ? this.hotovo(true, sv ? 'Ďakujem, vlak je celý a svietia mu obe svetlá.' : 'Ďakujem, v najbližšej stanici mu svetlá vymenia.') : this.hotovo(false, sv ? 'V stanici zistili, že svetlá svietia. Vlak stál zbytočne.' : 'V stanici zistili, že svetlá nesvietia. Hlásenie bolo nesprávne.')));
  }
  // ------------------------------------------------------------ 2 prehliadka po búrke
  z_burka() { const b = this.miesto(this.od + BURKA_M * 0.55, 1500); if (!b || !this.h.trat.bod(b.d + BURKA_M * 0.45)) return null; const z = b.d - BURKA_M * 0.55; if (this.h.net.limit(b.e, b.s) <= LIM.burka) return null; return { ...b, strom: Math.random() < 0.6, t: `V noci bola búrka. O ${kde(z)} začína úsek, ktorý treba prezrieť. Prejdite ${kde(BURKA_M)} najviac ${LIM.burka} km/h a potom nahláste, či pri trati niečo leží.` }; }
  s_burka(s) {
    if (!s.strom) return; const b = new Builder(); for (let i = 0; i < 6; i++) { const u = -4.6 + i * 1.5; b.rod([u, 0.3 + i * 0.03, 0], [u + 1.52, 0.33 + i * 0.03, 0.05], 0.21 - i * 0.026, 0x5c4029, 9); if (i > 1) { const P = new THREE.Matrix4().setPosition(u + 0.75, 0.05, 0); vetvy({ geo: (g, c, m) => b.geo(g, c, m.clone().premultiply(P)) }, [1.5, 0, 0], i); } } b.rod([-4.62, 0.3, 0], [-4.59, 0.3, 0], 0.2, 0xc9a06a, 9);
    const G = (s.G = new THREE.Group()), m = new THREE.Mesh(b.build(), mat), [x, z] = this.bod(s, 0, s.bk * 5.6), y = this.h.ces.zem(x, z, s.y); m.castShadow = m.receiveShadow = true; G.add(m); G.position.set(x, y, z); G.rotation.y = Math.atan2(-s.a.tz, s.a.tx) + 0.35; this.h.scene.add(G);
  }
  k_burka(s, dt, v, d) {
    const z = d - BURKA_M * 0.55, k = d + BURKA_M * 0.45; if (s.otazka) return; if (z > 0) { s.txt = `Prehliadka začína o ${kde(z)}. Spomaľ na ${LIM.burka} km/h.`; return; } s.pod = -z / BURKA_M; if (this.rychlo(s, dt, LIM.burka, `Prehliadka sa robí najviac ${LIM.burka} km/h. Úsek prezrie iný vlak.`)) return; s.txt = v * 3.6 > LIM.burka + 4 ? `Spomaľ na ${LIM.burka} km/h!` : `Pozeraj sa vedľa trate, ešte ${m0(k)} m.`;
    if (k <= 0) { s.pod = undefined; this.pytaj('Dispečer', 'Úsek máte za sebou. Čo ste videli pri trati?', 'Leží tam strom', 'Trať je čistá', OTAZKA_S, (i) => (i < 0 ? this.hotovo(false, 'Hlásenie neprišlo, úsek prezrie iný vlak.') : (i === 0) === s.strom ? this.hotovo(true, s.strom ? 'Ďakujem, k stromu posielam čatu s pílou.' : 'Ďakujem, úsek otváram na plnú rýchlosť.') : this.hotovo(false, s.strom ? 'Pri trati ležal strom, našiel ho až ďalší vlak.' : 'Čata tam žiadny strom nenašla.'))); }
  }
  // ------------------------------------------------------------ slabá meniareň (misia Šetri prúdom)
  z_setrit() { return SETRI.od + SETRI.dl + 400 > this.h.trat.h.koniec() ? null : { t: `Meniareň v Kráľovej Lehote ide len na polovicu. O ${kde(SETRI.od)} stiahnite ťah na ${SETRI.tah}. stupeň alebo nižšie a držte ho tak ${kde(SETRI.dl)}. Pri väčšom odbere sa vypne.` }; }
  k_setrit(s, dt) {
    const { S } = this.h, d = S.dist - s.D0 - SETRI.od, st = Math.ceil((S.tract || 0) * 10 - 0.3), vela = st > SETRI.tah; if (d < 0) { s.txt = `Slabý úsek začína o ${kde(-d)}. Stiahni ťah na ${SETRI.tah}. stupeň alebo nižšie.`; return; }
    s.pod = Math.min(1, d / SETRI.dl); s.vela = vela; if (vela) { s.zle += dt; if (s.zle > SETRI.s) return this.hotovo(false, 'Vlak bral priveľa prúdu a meniareň sa vypla. O chvíľu ju zapnú, môžeš ísť ďalej naplno.'); } else s.zle = Math.max(0, s.zle - dt / 3);
    s.txt = vela ? `Ťah je na ${st}. stupni, uber ho na ${SETRI.tah}. alebo nižšie!` : `Drž ťah najviac na ${SETRI.tah}. stupni, ešte ${kde(SETRI.dl - d)}.`; if (d >= SETRI.dl) this.hotovo(true, 'Meniareň to vydržala, ďalej môžete ťahať naplno.');
  }
  // ------------------------------------------------------------ horúce ložisko (misia Vozeň, ktorý klope)
  z_lozisko() { return LOZ.od + LOZ.dl + 400 > this.h.trat.h.koniec() ? null : { T: 85, t: `Ložisko klopúceho kolesa sa hreje. O ${kde(LOZ.od)} ho začnem merať. Prejdite ${kde(LOZ.dl)} tak, aby neprešlo cez ${LOZ.max} °C. Pri 45 km/h vydrží, pri rýchlejšej jazde sa ohrieva.` }; }
  k_lozisko(s, dt, v) {
    const d = this.h.S.dist - s.D0 - LOZ.od; if (d < 0) { s.txt = `Meranie ložiska začína o ${kde(-d)}. Spomaľ asi na 45 km/h.`; return; } s.pod = Math.min(1, d / LOZ.dl);
    s.T += (LOZ.zac + v * 3.6 * LOZ.km - s.T) * Math.min(1, dt / LOZ.s); const t = Math.round(s.T); s.vela = s.T > LOZ.max - 8; if (s.T > LOZ.max) return this.hotovo(false, 'Ložisko sa prehrialo a dymí. Ďalej choďte pomaly, v opravovni ho vymenia.');
    s.txt = `Ložisko má ${t} °C, najviac môže mať ${LOZ.max}. ${s.vela ? 'Spomaľ, hreje sa!' : 'Drž asi 45 km/h.'} Ešte ${kde(LOZ.dl - d)}.`; if (d >= LOZ.dl) this.hotovo(true, 'Ložisko vydržalo. Do Košíc choďte opatrne.');
  }
  // ------------------------------------------------------------ váha a meracia brána pred oceliarňami (misia Šrot do novej ocele)
  z_meranie() { const { trat } = this.h, b = this.miesto(this.od, 2200, 120, 5); if (!b || b.d + this.h.dlzka() + 200 > trat.h.koniec()) return null; /* celý vlak musí bránou prejsť ešte pred cieľom */ return { ...b, t: `O ${kde(b.d)} je váha s meracou bránou. Prejdite cez ňu krokom, najviac ${LIM.meranie} km/h, kým neprejde celý vlak.` }; }
  s_meranie(s) {
    const { net } = this.h, b = new Builder(), y0 = net.y(s.e, s.s), volne = (k) => net.near(s.a.x - s.a.tz * s.sm * 5 * k, s.a.z + s.a.tx * s.sm * 5 * k, 12, s.e) >= 4.2;
    for (const k of [1, -1]) { if (!volne(k)) continue; const [x, z] = this.bod(s, 0, k * 3.1), h = this.h.ces.zem(x, z, s.y) - y0; b.box(k * 3.1, h - 0.1, 0, 0.9, 0.5, 1.6, 0x9a968c); b.box(k * 3.1, 1.95, 0, 0.42, 3.7, 0.9, 0xe0b020); b.box(k * 2.87, 2.1, 0, 0.05, 2.7, 0.66, 0x2b3034); for (const y of [0.75, 3.45]) b.box(k * 3.1, y, 0, 0.44, 0.22, 0.92, 0x23272a); }
    { const [x, z] = this.bod(s, 2.6, s.bk * 4.6), h = this.h.ces.zem(x, z, s.y) - y0; b.box(s.bk * 4.6, h + 1.15, -2.6, 1.7, 2.5, 2.1, 0xc9ccc6); b.box(s.bk * 4.6, h + 2.46, -2.6, 1.95, 0.14, 2.35, 0x4a5054); b.box(s.bk * 3.73, h + 1.5, -2.6, 0.04, 0.8, 1.1, 0x39505c); }
    const G = (s.G = new THREE.Group()), m = new THREE.Mesh(b.build(), mat); m.castShadow = m.receiveShadow = true; G.add(m); G.position.set(s.a.x, y0, s.a.z); G.rotation.y = Math.atan2(-s.a.tx * s.sm, -s.a.tz * s.sm); this.h.scene.add(G);
  }
  k_meranie(s, dt, v, d) {
    const L = this.h.dlzka() + 12; if (d > 25) { s.txt = d > 700 ? `Váha s meracou bránou je o ${kde(d)}.` : `Váha je o ${kde(d)}. Choď najviac ${LIM.meranie} km/h.`; return; } s.pod = Math.min(1, Math.max(0, (25 - d) / (25 + L)));
    if (this.rychlo(s, dt, LIM.meranie, 'Vlak išiel cez váhu rýchlejšie ako 10 km/h, meranie neplatí. V závode ho zopakujú.')) return; s.txt = v * 3.6 > LIM.meranie + 3 ? `Spomaľ, choď najviac ${LIM.meranie} km/h!` : `Váži sa vlak. Choď najviac ${LIM.meranie} km/h, ešte ${m0(L + d)} m.`; if (d < -L) this.hotovo(true, 'Vlak je odvážený a brána nič nehlási. Závod vás čaká.');
  }
  // ------------------------------------------------------------ 3 skúška priecestia
  z_zavory() { const { I, cars } = this.h, od = Math.abs(this.h.S.v) * (NAVYSE + 8) + 300; let n = null; for (const q of I.path || []) { if (q.d0 > 4500) break; for (const g of cars.groups) if (g.bar && !g.rucne) for (const m of g.m) if (m.e === q.e) { const d = q.d0 + (m.s - q.from) * q.sign; if (d > od && d < q.d0 + q.len && (!n || d < n.d)) n = { g, e: m.e, s: m.s, sm: q.sign, d }; } } if (!n) return null; return { ...n, a: this.h.net.at(n.e, n.s, {}), chyba: Math.random() < 0.4, t: `Na priecestí o ${kde(n.d)} dnes opravovali závory. Keď cezeň pôjdete, sledujte, či klesli závory a či blikajú červené svetlá.` }; }
  k_zavory(s, dt, v, d) {
    if (!this.h.cars.groups.includes(s.g)) { const n = this.h.cars.groups.find((g) => g.m.some((m) => m.e === s.e && Math.abs(m.s - s.s) < 1)); if (n) { s.g.nesvieti = 0; s.g = n; } } s.g.nesvieti = s.chyba ? 1 : 0; s.txt = d > 0 ? `Priecestie je o ${kde(d)}. Sleduj závory a červené svetlá.` : 'Priecestie máš za sebou.'; if (d > -15) return;
    this.pytaj('Technik', 'Ste za priecestím. Ako to tam vyzeralo?', 'Závory dole, bliká', 'Závory dole, nebliká', OTAZKA_S, (i) => (i < 0 ? this.hotovo(false, 'Hlásenie neprišlo, priecestie skontrolujeme sami.') : (i === 1) === s.chyba ? this.hotovo(true, s.chyba ? 'Ďakujem, svetlá hneď opravíme.' : 'Ďakujem, priecestie je v poriadku.') : this.hotovo(false, s.chyba ? 'Svetlá na priecestí neblikali, zistila to až hliadka.' : 'Svetlá blikali správne, technik tam išiel zbytočne.')));
  }
  // ------------------------------------------------------------ 4 prednosť rýchliku
  z_rychlik() {
    const { net, I, ai, S } = this.h, graf = this.h.graf(), c = this.celo(); if (!graf || !graf.trate || !c) return null; const O = ai.O || [], st = this.h.pred(), Q = vedlajsia(net, I.path || [], this.od, this.h.dlzka(), (e) => O.some((o) => o.id !== 'ja' && o.M && o.M.has(e)), (e) => { const a = net.at(e, net.edges[e].len / 2, {}); return st.some((x) => Math.hypot(net.stations[x.st].x - a.x, net.stations[x.st].z - a.z) < 900); }); if (!Q) return null;
    const e = Q.z.reduce((a, q) => (net.edges[q].len > net.edges[a].len ? q : a)), a = net.at(e, net.edges[e].len / 2, {}), now = teraz(), eta = Q.d / Math.max(9, Math.abs(S.v) * 0.7) + 45; let n = null;
    for (const T of graf.dnes(now)) { if (T.id === this.h.moj() || !RYCH.has(druhMisie(T))) continue; const p = graf.poloha(T, now); if (!p || p.havaria) continue; const [x, z] = this.mapa(p); if (this.voci(c, x, z)[0] > -600 || Math.hypot(x - c.x, z - c.z) > 30000) continue; let A = null; for (let t = eta; t < eta + CAKA_S - 60; t += 10) { const q = graf.poloha(T, now + t * 1000); if (!q) break; const B = this.mapa(q); if (Math.hypot(B[0] - a.x, B[1] - a.z) < 450 && A && (B[0] - A[0]) * c.dx + (B[1] - A[1]) * c.dz > 0) { if (!n || t < n.t) n = { T, t }; break; } A = B; } }
    if (!n) return null; const s = st.map((x) => ({ ...x, r: Math.hypot(net.stations[x.st].x - a.x, net.stations[x.st].z - a.z) })).sort((p, q) => p.r - q.r)[0]; return { T: n.T, cislo: n.T.cislo, Q, stn: net.stations[s.st].name, t: `Za vami ide rýchlik ${n.T.cislo} a dobieha meškanie. V stanici ${net.stations[s.st].name} vám postavím cestu na vedľajšiu koľaj. Zastavte tam celým vlakom a počkajte, kým prejde.` };
  }
  k_rychlik(s, dt, v) {
    const { S, I, ai } = this.h, Q = s.Q; const t = ai.teleso(this.h.vlak(), 'ja'), pod = t ? [...t.M.keys()] : [], na = S.front && Q.z.includes(S.front.e), cely = pod.length > 0 && pod.every((e) => Q.z.includes(e)); if (na) s.bola = 1;
    if (!s.bola) { if ((s.tv = (s.tv || 0) - dt) <= 0) { s.tv = 1; for (const [k, e] of Q.V) { const i = (I.path || []).findIndex((q) => q.key === k); if (i >= 0 && I.path[i + 1] && I.path[i + 1].e !== e) this.h.vyhybka(k, e); } } if (S.front && Q.povodne.includes(S.front.e)) return this.hotovo(null, 'Cesta na vedľajšiu koľaj sa nepostavila, rýchlik pôjde za vami.'); }
    else if (!na && S.front) return this.hotovo(false, `Odišiel si skôr, než rýchlik ${s.cislo} prešiel. Teraz ide za tebou a mešká.`);
    if (!s.stoji) { if (cely && v < 0.05) { s.stoji = this.T; this.h.radio('Výpravca', `Vidím vás na vedľajšej koľaji. Stojte, rýchlik ${s.cislo} je na ceste.`); } s.txt = !s.bola ? `Spomaľ, v stanici ${s.stn} odbočíš na vedľajšiu koľaj. Výhybka je o ${kde(Math.max(0, this.kVyhybke(Q)))}.` : cely ? 'Celý vlak je na vedľajšej koľaji. Zastav.' : v < 0.05 ? 'Popojdi, koniec vlaku je ešte na výhybke.' : 'Zájdi na vedľajšiu koľaj celým vlakom a zastav.'; if (this.T - s.t0 > 1500) return this.hotovo(null, 'Rýchlik už pustili inou cestou.'); return; }
    s.txt = `Stoj a počkaj, kým prejde rýchlik ${s.cislo}.`; const q = this.vlak(s); if (q && q.pred > 60 && q.zad > 20) return this.hotovo(true, `Rýchlik ${s.cislo} prešiel. Ďakujem, že ste ho pustili.`); if (!q || this.T - s.stoji > CAKA_S) return this.hotovo(true, `Rýchlik ${s.cislo} zdržali v predošlej stanici. Ďakujem za ochotu, môžete ísť.`);
  }
  kVyhybke(Q) { const p = (this.h.I.path || []).find((q) => q.key === Q.V[0][0]); return p ? p.d0 + p.len : 0; }
  // ------------------------------------------------------------ 5 kolega na striedanie: priebeh je v src/udalosti.js, tu len postava
  kolega(von) {
    if (this.K) this.K.zahod(); const { ces, net, scene } = this.h, c = this.celo(), L = this.h.lokoPoloha(); if (!c) return; const f = (k, o) => [L.x - c.dz * o * k, L.z + c.dx * o * k], V = [1, -1].map((k) => { const [x, z] = f(k, 3), y = ces.zem(x, z, L.y); return { k, y, kol: net.near(...f(k, 4.6), 6) < 2 ? 1 : 0 }; }).sort((a, b) => a.kol - b.kol || b.y - a.y)[0], P = (u, o) => { const [x, z] = f(V.k, o); return [x + c.dx * u, z + c.dz * u]; };
    const K = (this.K = new Clen({ scene, ces }, mat, { hore: 0x24405f, dole: 0x20242a, vlasy: 0x3a2a1e, ciapka: 0x1d3350, uniforma: 0 }, { nastroj: (b) => b.box(0, -0.86, 0, 0.1, 0.3, 0.4, 0x2b2a28) })); if (von) K.na(...P(-3, 1.9)).chod(...P(-3, 3), 1.2).cakaj(2.2, 'mava', Math.atan2(c.dz * -V.k, -c.dx * -V.k)).chod(...P(-22, 3.2), 1.4).zmiz(); else K.na(...P(-20, 3.2)).chod(...P(-3, 3), 1.5).cakaj(1, 'mava').chod(...P(-3, 1.8), 1).zmiz();
  }
  // ------------------------------------------------------------ 6 skúška signálu
  z_signal() { const v = Math.abs(this.h.S.v); return v < 6 ? null : { X: [v * 12 + 200, v * 12 + 1500, v * 12 + 2900], i: 0, t: `Meriam, kde na trati slabne vysielačka. Trikrát sa ozvem s číslom, zopakujte ho do ${ODPOVED_S} sekúnd.` }; }
  k_signal(s) {
    if (s.otazka) return; const d = this.h.S.dist - s.D0; s.pod = s.i / 3; s.txt = `Počúvaj vysielačku, technik sa ozve ${['prvý', 'druhý', 'posledný'][s.i]} raz.`; if (d < s.X[s.i]) return; const a = 2 + (Math.random() * 7 | 0), b = a > 5 ? a - 1 - (Math.random() * 3 | 0) : a + 1 + (Math.random() * 3 | 0), c = `${a}${b}`, z = `${b}${a}`, p = Math.random() < 0.5;
    this.pytaj('Technik', `Skúška číslo ${s.i + 1}. Zopakujte číslo ${c}.`, p ? c : z, p ? z : c, ODPOVED_S, (i) => { if (i < 0) return this.hotovo(false, `Odpoveď neprišla do ${ODPOVED_S} sekúnd, meranie zopakujem s iným vlakom.`); if ((i === 0) !== p) return this.hotovo(false, `Zopakoval si nesprávne číslo, správne bolo ${c}. Meranie urobí iný vlak.`); if (++s.i >= 3) return this.hotovo(true, 'Počujem vás všade dobre. Meranie je hotové, ďakujem.'); this.h.radio('Technik', 'Počujem vás dobre, pokračujte.'); });
  }
  // ------------------------------------------------------------ 7 vlak bez vysielačky
  z_bezradia() { const s = this.oproti(); if (!s) return null; s.t = `Vlaku ${s.cislo}, ktorý ide oproti vám, nejde vysielačka a nevie, že pred ním pracujú ľudia. Keď ho uvidíte, dajte mu výstrahu: vypnite a zapnite svetlá a zahúkajte.`; return s; }
  k_bezradia(s) {
    const q = this.vlak(s), sv = this.h.S.light ? 1 : 0; if (!q || this.T - s.t0 > STRETNE_S) return this.hotovo(null, `Vlak ${s.cislo} ste nestretli, výstrahu mu odovzdá stanica.`); const blizko = q.vidno && q.pred > 0 && q.pred < 1500; if (s.sv === undefined) s.sv = sv; if (sv !== s.sv) { s.sv = sv; if (blizko) s.blik = (s.blik || 0) + 1; } if (s.zahukal && blizko) s.huk = 1;
    s.txt = !blizko ? `Čakaj na vlak ${s.cislo}, príde oproti.` : `Vlak ${s.cislo} je o ${kde(q.pred)}. ` + ((s.blik || 0) < 2 ? 'Vypni a zapni svetlá.' : s.huk ? 'Výstraha je odovzdaná.' : 'Teraz zahúkaj.') + (s.huk && (s.blik || 0) < 2 ? ' Húkanie už počul.' : '');
    if ((s.blik || 0) >= 2 && s.huk) return this.hotovo(true, `Vlak ${s.cislo} výstrahu pochopil a spomaľuje. Ľudia na trati ďakujú.`); if (q.pred < -5) return this.hotovo(q.vidno || s.videl ? false : null, q.vidno || s.videl ? `Vlak ${s.cislo} prešiel bez výstrahy. Zastavili ho až návestidlom.` : `Vlak ${s.cislo} ste nestretli, výstrahu mu odovzdá stanica.`); if (blizko) s.videl = 1;
  }
  // ------------------------------------------------------------ 8 pes pri trati
  z_pes() { const b = this.miesto(this.od, 1600); return b && { ...b, kam: Math.random() < 0.5 ? 1 : -1, t: `O ${kde(b.d)} behá pri trati pes. Spomaľte na ${LIM.pes} km/h, zatrúbte a nahláste, na ktorú stranu odbehol.` }; }
  s_pes(s) { s.zver = new Zver(this.h.scene); s.p = { u: 0, o: s.kam * -1.2, f: 0, w: 0, st: 'stoji' }; }
  zver(s, dt) {
    const p = s.p, G = s.zver; if (!p) return; let r = 0; if (p.st === 'bezi') { r = p.r = Math.min(7.5, (p.r || 1) + dt * 9); p.o += s.kam * r * dt; p.u += r * 0.35 * dt; if (Math.abs(p.o) > 55) { p.st = 'prec'; G.vycisti(); } } if (p.st === 'prec' || Math.abs(s.d) > 900) { G.vycisti(); return; }
    const [x, z] = this.bod(s, p.u, p.o), na = Math.abs(p.o) < 1.7, y = na ? s.y + 0.02 : this.h.ces.zem(x, z, s.y), [qx, qz] = this.bod(s, p.u + (r ? 0.35 : 0), p.o + (r ? s.kam : s.kam * 0.6)), a = Math.atan2(-(qx - x), -(qz - z)); p.y = p.y === undefined ? y : p.y + (y - p.y) * Math.min(1, dt * 9); p.f += r * dt * 5.5; p.w += ((r ? 1 : 0) - p.w) * Math.min(1, dt * 8);
    G.kresli([{ k: 'pes', x, y: p.y, z, a, f: p.f, w: p.w, hl: r ? 0 : 0.35 + Math.sin(this.T * 0.8) * 0.25, m: 1, p: 0, s: 0.4, st: r > 3 ? 1 : 0, c1: [0.42, 0.24, 0.1], c2: [0.86, 0.8, 0.7] }], this.h.cam.position);
  }
  k_pes(s, dt, v, d) {
    if (this.h.huka() && d < 450 && d > 0) s.huk = 1; if (!s.utek) { s.txt = d > 450 ? `Pes je o ${kde(d)}. Spomaľ na ${LIM.pes} km/h.` : v * 3.6 > LIM.pes + 4 ? `Pes je na koľaji o ${kde(d)}. Spomaľ na ${LIM.pes} km/h!` : 'Pes je na koľaji. Zatrúb a sleduj, kam odbehne.'; const rychlo = v * 3.6 > LIM.pes + 6;
      if (s.p && s.huk && d < 300) { s.utek = this.T; s.p.st = 'bezi'; } else if (d < Math.max(25, v * 4)) { s.utek = this.T; if (s.p) s.p.st = 'bezi'; return this.hotovo(false, s.huk && rychlo ? 'Išiel si príliš rýchlo. Pes ušiel sám a je v poriadku.' : 'Nezatrúbil si. Pes ušiel na poslednú chvíľu sám a je v poriadku.'); } if (d > 200 && rychlo) s.rychl = 1; if (d <= 200 && rychlo) return this.hotovo(false, `Pri psovi si mal ísť najviac ${LIM.pes} km/h. Ušiel sám a je v poriadku.`); return; }
    s.txt = 'Sleduj, kam pes odbehol.'; if (this.T - s.utek < 3.5) return; this.pytaj('Dispečer', 'Kam pes odbehol?', 'Vľavo', 'Vpravo', OTAZKA_S, (i) => (i < 0 ? this.hotovo(false, 'Hlásenie neprišlo, psa hľadá majiteľ na oboch stranách.') : (i === 1 ? 1 : -1) === s.kam ? this.hotovo(true, 'Ďakujem, majiteľ už ide za ním. Pes je v poriadku.') : this.hotovo(false, 'Pes bol na druhej strane trate. Majiteľ ho nakoniec našiel.')));
  }
  // ------------------------------------------------------------ 9 fotografi pri trati
  z_foto() { const h = this.h.hod(); if (h < 8 || h > 18 || this.h.prsi()) return null; const b = this.miesto(this.od, 1600, 350, 8); return b && { ...b, min: 1e9, max: 0, t: `O ${kde(b.d)} stoja bezpečne ďalej od trate fotografi a čakajú na váš vlak. Prejdite okolo nich rovnomerne ${LIM.foto} km/h so zapnutými svetlami.` }; }
  s_foto(s) { [0, 1, 2, 3].forEach((i) => { const [x, z] = this.bod(s, i * 1.7 - 2.5 + (i % 2) * 0.5, s.bk * (7.6 + (i % 2) * 1.1)); this.clovek(s, x, z, s.y, { ...VOLNY, hore: [0x3f5a3a, 0x9a3b2c, 0x2f4a78, 0x6a6f52][i], ciapka: i % 2 ? 0x23262b : 0, zena: i === 2 }, { nastroj: FOTO }); }); }
  k_foto(s, dt, v, d) {
    const { S, center } = this.h, kmh = v * 3.6; for (const c of s.C || []) { const a = Math.atan2(-(center.x - c.x), -(center.z - c.z)); c.zrus().cakaj(1, d < 280 ? 'foti' : 'volny', a); } if (d < 130 && d > -20) { s.min = Math.min(s.min, kmh); s.max = Math.max(s.max, kmh); if (!S.light) s.tma = 1; }
    s.txt = (d > 130 ? `Fotografi sú o ${kde(d)}. ` : '') + (S.light ? '' : 'Zapni svetlá. ') + `Drž ${LIM.foto} km/h, najviac o 6 viac alebo menej.`; if (d > -20) return; for (const c of s.C || []) c.zrus().cakaj(6, 'mava').cakaj(1e6);
    this.hotovo(s.min >= LIM.foto - 6 && s.max <= LIM.foto + 6 && !s.tma, s.tma ? 'Vlak nemal zapnuté svetlá, fotografie sa nepodarili.' : s.min >= LIM.foto - 6 && s.max <= LIM.foto + 6 ? 'Fotografie sa podarili, ďakujeme za peknú jazdu.' : `Vlak išiel ${Math.round(s.min)} až ${Math.round(s.max)} km/h, fotografie sú rozmazané alebo ich je málo.`);
  }
  // ------------------------------------------------------------ 10 nočný kľud
  z_klud() { const h = this.h.hod(); if (h >= 6 && h < 22) return null; const { net } = this.h, st = this.h.pred().find((x) => x.d - KLUD_M > this.od - 300 && x.d < 4100); if (!st) return null; const b = this.h.trat.bod(st.d); return b && { ...b, d: st.d, hk: 0, mesto: net.stations[st.st].name, t: `Ľudia v obci ${net.stations[st.st].name} sa sťažujú na hluk v noci. Prejdite obcou najviac ${LIM.klud} km/h, nebrzdite prudko a húkajte len pred priecestím.` }; }
  priecestie(r = 500) { const c = this.celo(); return !!c && this.h.cars.groups.some((g) => { const [u, b] = this.voci(c, g.x, g.z); return u > -40 && u < r && b < 60; }); }
  k_klud(s, dt, v, d) {
    const { S } = this.h, z = d - KLUD_M; if (z > 0) { s.txt = `Obec ${s.mesto} začína o ${kde(z)}. Spomaľ na ${LIM.klud} km/h.`; return; } s.pod = -z / (2 * KLUD_M); if (this.rychlo(s, dt, LIM.klud, `Obcou si išiel rýchlejšie ako ${LIM.klud} km/h. Ľudí to zobudilo.`)) return; if ((S.emerg || S.brake >= 8) && v > 3) return this.hotovo(false, 'Prudké brzdenie zobudilo celú ulicu.'); if (s.zahukal && !this.priecestie() && ++s.hk > 1) return this.hotovo(false, 'Húkal si aj mimo priecestia. Ľudia sa zobudili.');
    s.txt = v * 3.6 > LIM.klud + 4 ? `Spomaľ na ${LIM.klud} km/h!` : s.hk ? 'Už raz si zahúkal mimo priecestia. Ďalej jazdi potichu.' : `Tichá jazda, ešte ${m0(d + KLUD_M)} m.`; if (d < -KLUD_M) this.hotovo(true, 'Obec spí ďalej. Ďakujeme za tichú jazdu.');
  }
}
pridajHandlovu(RadioMisie.prototype); pridajSvit(RadioMisie.prototype); pridajPotichu(RadioMisie.prototype); pridajDrot(RadioMisie.prototype); pridajCukrovar(RadioMisie.prototype); pridajKostolany(RadioMisie.prototype); pridajPuchov(RadioMisie.prototype); pridajTsk(RadioMisie.prototype); pridajTrafo(RadioMisie.prototype); pridajDevinsku(RadioMisie.prototype);
pridajKysak(RadioMisie.prototype); pridajKrompachy(RadioMisie.prototype); pridajHricov(RadioMisie.prototype); pridajTurany(RadioMisie.prototype); pridajSucany(RadioMisie.prototype); pridajLeopoldov(RadioMisie.prototype); pridajOpravovne(RadioMisie.prototype); pridajTeplaren(RadioMisie.prototype);
pridajRacu(RadioMisie.prototype);
pridajRampova(RadioMisie.prototype); pridajZilinu(RadioMisie.prototype); pridajNoveMesto(RadioMisie.prototype); pridajLadce(RadioMisie.prototype); pridajStrojarne(RadioMisie.prototype); pridajVkostolany(RadioMisie.prototype); pridajZapad(RadioMisie.prototype); pridajHnojiva(RadioMisie.prototype); pridajPrekladisko(RadioMisie.prototype); pridajAutomobilku(RadioMisie.prototype); pridajKosice(RadioMisie.prototype); pridajLieh(RadioMisie.prototype); pridajTrnavu(RadioMisie.prototype);
pridajDynamitku(RadioMisie.prototype);
