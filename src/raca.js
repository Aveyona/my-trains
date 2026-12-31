// Misie z troch areálov pri stanici Bratislava-Rača (data/misie-raca.json): psy, ktoré sa dajú odlákať na klobásy (Klobásový sprievod), záhada chýbajúceho benzínu (Stratené litre) a triedenie tyčí podľa farby (Farebné konce).
// Priebeh úloh dopĺňa triedu RadioMisie (src/radio-misie.js), panely oboch hráčov pri triedení volá src/karci.js. Miesta v areáloch sú v src/mondi.js (−160 až −163).
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { Zver } from './zver-model.js';
import { AREALY } from './mondi.js';
import { FARBY, TYCE, NA_CM, kod, zKodu, zoznam, zmenZoznam, vozneFarby } from './raca-ulohy.js';

const VLECKA = new Set([2000, 2002, 2085]), OBRAT = AREALY[-162];
/** psy: koľko ich je, dĺžka cesty so psami v metroch, koľko klobás visí, na koľko metrov ešte cítia vôňu, odkiaľ dočiahnu na vozeň, koľko ich má dôjsť */
export const PSY = { n: 12, dl: 620, klob: 60, vona: 45, skok: 5, treba: 6, beh: [9, 13, 7] };
const nah = (n) => Math.random() * n | 0, m5 = (d) => Math.max(0, Math.round(d)), SRSTI = [[0.42, 0.24, 0.1], [0.16, 0.13, 0.12], [0.72, 0.58, 0.4], [0.5, 0.48, 0.46], [0.6, 0.34, 0.16]];

/** úlohy sa pridajú k misiám vysielačky */
export function pridajRacu(P) {
  const kP = P.kPrameni, zv = P.zver;
  P.kPrameni = function (k) {
    if (!/^x?rac/.test(k)) return kP.call(this, k); const { net, trat, S } = this.h, c = trat.h.celo(1); if (!c || !c.l) return null;
    if (k === 'racpsy') return VLECKA.has(c.l.e) && S.v > 0.3 ? { d: 0 } : null;
    if (k === 'racfarby') { const o = net.stations[-162]; return o && Math.abs(S.v) < 0.05 && c.l.e === OBRAT.e && Math.hypot(o.x - this.h.center.x, o.z - this.h.center.z) < OBRAT.r + 5 ? { d: 0 } : null; }
    return VLECKA.has(c.l.e) ? null : { d: 0 }; // psy ostali na vlečke, ide sa ďalej
  };
  // ------------------------------------------------------------ Klobásový sprievod
  P.z_racpsy = function () { return { klob: PSY.klob, psy: Array.from({ length: PSY.n }, (_, i) => ({ r: i * 1.5 + Math.random(), o: [0.1, -1.9, 2.0, -0.5][i % 4] + (Math.random() - 0.5) * 0.4, f: Math.random() * 6, w: 0, s: Math.random(), m: 0.8 + Math.random() * 0.45, c: SRSTI[nah(5)] })), odst: 14, t: 'Pohli sa! Dvanásť psov ide za klobásami. Odlákaj ich od brány ku stanici, tam ich čakajú misky a útulok. Neujdi im, ale nenechaj ich ani dobehnúť vozeň.' }; };
  P.k_racpsy = function (s, dt, v) {
    const { S } = this.h, on = this.h.on(), d = S.dist - s.D0, cast = Math.min(2, Math.max(0, Math.floor(d / PSY.dl * 3))), cerv = !!(on && on.kol && on.kol.stoji && on.kol.stoji()); s.zver = s.zver || new Zver(this.h.scene); s.pod = Math.min(1, Math.max(0, d / PSY.dl));
    if (cast !== s.cast) { if (s.cast !== undefined) this.h.radio('Vrátnik', cast === 1 ? 'Zacítili ich poriadne a bežia rýchlejšie. Pridaj!' : 'Už nevládzu, jazyky majú po zem. Spomaľ!'); s.cast = cast; }
    const n = s.psy.length, beh = PSY.beh[cast], vd = v < 0.3 && cerv ? 0 : beh / 3.6 * (1 + Math.max(-0.35, Math.min(0.45, (s.odst - 18) / 60))); s.vd = vd; s.odst = Math.max(2, s.odst + (v - vd) * dt); s.uh = (s.uh || 0) + dt;
    if (s.odst > PSY.vona && s.uh > 3.5) { s.uh = 0; const p = s.psy.pop(); (s.stal = s.stal || []).push({ ...p, D: S.dist }); this.h.radio('Vrátnik', s.psy.length ? `Jeden to vzdal, ostáva ich ${s.psy.length}. Spomaľ!` : 'Všetky sa vrátili k bráne.'); }
    if (s.odst < PSY.skok && !(v < 0.3 && cerv) && s.uh > 2) { s.uh = 0; s.klob = Math.max(0, s.klob - 2 - nah(3)); this.h.snd.beep(240, 0.12); }
    this.klobasy = s.klob; if (n < PSY.treba) return this.hotovo(false, 'Psy sa ti stratili a vrátili sa k bráne. Vrátnik im číta jedálny lístok.'); if (!s.klob) return this.hotovo(false, 'Klobásy z vozňa zmizli do poslednej. Psy ležia pri koľaji a usmievajú sa.');
    const lim = Math.round(beh); s.nav = { lim: beh + (s.odst > 28 ? -3 : s.odst < 12 ? 4 : 1) }; s.txt = `Psov ${n}, klobás ${s.klob}. Sú ${m5(s.odst)} m za vozňom. ${v < 0.3 && cerv ? 'Sadli si a čakajú s tebou na návestidlo.' : s.odst > 32 ? 'Strácajú stopu, spomaľ!' : s.odst < 8 ? 'Dobiehajú vozeň, pridaj!' : `Drž okolo ${lim} km/h.`}`;
    if (d >= PSY.dl) this.hotovo(true, `Ku stanici dobehlo ${n} psov a dostali plné misky. Klobás ostalo ${s.klob} z ${PSY.klob}.`);
  };
  /** psy za posledným vozňom; idú po koľaji, ktorou vlak prešiel, a kreslia sa aj po skončení úlohy, kým sú na dohľad */
  P.zver = function (s, dt) {
    if (s.k !== 'racpsy') return zv.call(this, s, dt); const { net, trat, S, cam, ces } = this.h, c = trat.h.celo(1); if (!c || !c.l || !s.psy) return; if (s.vys) { s.vd = Math.max(0, (s.vd || 0) - dt * 1.2); s.odst += (Math.abs(S.v) - s.vd) * dt; } if (s.odst > 260) return s.zver.vycisti();
    const L0 = this.h.dlzka(), H = net.ahead(c.l, -1, L0 + s.odst + 30), L = [], kde = (r) => { const q = H.find((x) => r >= x.d0 && r <= x.d0 + x.len); if (!q) return null; const m = q.from + q.sign * (r - q.d0), a = net.at(q.e, m, {}); return { x: a.x, z: a.z, tx: -a.tx * q.sign, tz: -a.tz * q.sign, y: net.y(q.e, m) }; };
    for (const p of s.psy) { const a = kde(L0 + s.odst + p.r); if (!a) continue; const beh = s.vd > 0.3 ? 1 : 0, o = p.o, x = a.x - a.tz * o, z = a.z + a.tx * o, y = Math.abs(o) < 1.4 ? a.y - 0.12 : ces.zem(x, z, a.y - 0.3); p.y = p.y === undefined ? y : p.y + (y - p.y) * Math.min(1, dt * 8); p.f += s.vd * dt * 5.5; p.w += (beh - p.w) * Math.min(1, dt * 6); L.push({ k: 'pes', x, y: p.y, z, a: Math.atan2(-a.tx, -a.tz), f: p.f, w: p.w, hl: beh ? -0.1 : 0.2, m: p.m, p: 0, s: p.s, st: s.vd > 2.6 ? 1 : 0, c1: p.c, c2: [0.86, 0.8, 0.7] }); }
    s.zver.kresli(L, cam.position);
  };
  P.z_racklob = function () { return { d: 0, t: 'Tu expedícia. Sprievod sa vydaril, teraz mi treba papiere. O chvíľu sa spýtam, koľko klobás ide na dodací list.' }; };
  P.k_racklob = function (s) {
    const d = this.h.S.dist - s.D0, zjed = PSY.klob - (this.klobasy ?? PSY.klob - 7), ost = PSY.klob - zjed, KTO = 'Expedícia'; s.txt = 'Expedícia sa ozve kvôli dodaciemu listu.'; if (d < 500) { s.pod = d / 500; return; } s.pod = undefined; const p = Math.random() < 0.5, ine = ost + (ost > 50 ? -10 : 10);
    this.pytaj(KTO, `Naložili sme ${PSY.klob} klobás${zjed ? `, psy zjedli ${zjed}` : ' a psy nezjedli ani jednu'}. Koľko mám napísať na dodací list?`, String(p ? ost : ine), String(p ? ine : ost), 40, (i) => {
      if (i < 0 || (i === 0) !== p) return this.hotovo(false, `Správne bolo ${ost}. Predavačka v Novom Meste to prerátala za teba.`);
      if (!zjed) return this.hotovo(true, 'Ani jedna nechýba. Psy na teba budú spomínať len nosom.');
      this.pytaj(KTO, `A čo napíšem k tým ${zjed}, ktoré chýbajú?`, 'Skúška kvality', 'Straty pri preprave', 30, (j) => this.hotovo(true, j === 1 ? 'Straty pri preprave. Strata mala dvanásť chvostov.' : `Skúška kvality, výsledok: ${zjed} ráz výborne.`));
    });
  };
  // ------------------------------------------------------------ Stratené litre: koľko smie klesnúť hladina, keď sa benzín ochladí
  P.z_raclit1 = function () { return { d: 0, t: 'Terminál počúva. Skoro v každej cisterne je menej benzínu ako ráno. Kým zavoláme políciu, zisti, či ho nevzala len zima. O chvíľu ti pošlem merania.' }; };
  P.k_raclit1 = function (s) {
    const d = this.h.S.dist - s.D0; s.txt = 'Terminál pripravuje merania. V chlade sa benzín stiahne a hladina klesne.'; if (d < 500) { s.pod = d / 500; return; } s.pod = undefined; const KTO = 'Terminál', a = 2, b = 3, t = 4 + nah(2), x = t * NA_CM, p = Math.random() < 0.5, q = Math.random() < 0.5, zle = (tx) => this.hotovo(false, tx);
    this.pytaj(KTO, `Druhá cisterna sa ochladila o ${a * NA_CM} °C a klesla o ${a} cm. Piata sa ochladila o ${b * NA_CM} °C a klesla o ${b} cm. Na koľko stupňov pripadá 1 cm?`, p ? `Na ${NA_CM} °C` : `Na ${2 * NA_CM} °C`, p ? `Na ${2 * NA_CM} °C` : `Na ${NA_CM} °C`, 45, (i) => {
      if (i < 0 || (i === 0) !== p) return zle(`Je to 1 cm na každých ${NA_CM} °C. Pamätaj si to, pri ďalšom meraní podľa toho nájdeš zlodeja.`);
      this.pytaj(KTO, `Prvá cisterna je chladnejšia o ${x} °C a hladina klesla o ${t + 2} cm. Zima, alebo zlodej?`, q ? 'Zlodej' : 'Len zima', q ? 'Len zima' : 'Zlodej', 45, (j) => (j < 0 || (j === 0) !== q ? zle(`Zima vysvetlí len ${t} cm, zvyšné 2 cm niekto odčerpal. Zlodej je vo vlaku.`) : this.hotovo(true, `Presne. Zima vysvetlí ${t} cm, no 2 cm odčerpal niekto vo vlaku. Pri ďalšom zastavení zmeraj všetky cisterny.`)));
    });
  };
  // ------------------------------------------------------------ Farebné konce: druhý hráč hlási farbu, vodič podľa zoznamu určí koľaj
  P.z_racfarby = function () { TRIED.n = 0; TRIED.F = []; return { d: 0, n: 0, zle_: 0, L: zoznam(), B: vozneFarby(), cak: 0, t: 'Tu sklad železa. Každá oceľ má inú farbu koncov a patrí na inú koľaj. Zoznam máš v paneli. Farby zistí človek pri vozňoch, ty mu povedz číslo koľaje.' }; };
  P.k_racfarby = function (s, dt, v) { s.nav = { stoj: 'Stoj, kým všetky vozne nemajú číslo koľaje.' }; s.pod = s.n / TYCE.voz; s.txt = s.n >= TYCE.voz ? 'Píše sa posledné číslo.' : `Zatriedené vozne: ${s.n} z ${TYCE.voz}. Vyber koľaj v paneli.`; s.cak += dt; if (v > 0.5) { s.ujde = (s.ujde || 0) + dt; if (s.ujde > 6) this.hotovo(false, 'Vlak odišiel skôr, než mali vozne čísla. V sklade ich pretriedi posunovač.'); } };
}

/** čo už rušňovodič o farbách vie: n = koľko vozňov je zatriedených, F = farby vozňov, ktoré smie táto hra ukázať */
export const TRIED = { n: 0, F: [] };
const vzor = (f) => `<span style="display:inline-block;width:.9em;height:.9em;border-radius:50%;vertical-align:-.1em;background:${FARBY[f][1]};box-shadow:0 0 0 1px rgba(255,255,255,.6)"></span> ${FARBY[f][0]}`;
/** panel rušňovodiča pri triedení; K = Karci. true = panel je jeho. Bez druhého hráča hlási farby posunovač. */
export function triediVodic(K, d, T) {
  const { udal, volby, snd, toast, spol, S } = K.h, u = udal.u, s = u && u.k === 'racfarby' && u.sc; if (!s || s.vys || !u.kr || u.faza === 'ponuka') return false; const R = udal.h.radioM, je = !!(d && d.vediem && d.rola === 'vozmajster' && spol.druhy()), Q = udal.h.kroky(), i = Q ? Q.L.indexOf(u.kr) : -1, kto = je ? K.h.esc(d.meno) : 'Posunovač', radio = (t) => udal.h.radio(je ? d.meno : 'Posunovač', t);
  if (je && i >= 0 && !(d.karc > i)) K.posli({ akcia: 'karstoj', i }); s.cakT = (s.cakT || 0) + T; s.posT = (s.posT || 0) + T;
  if (s.farba === undefined && s.n < TYCE.voz) { let f; if (je) { const q = d.karp && d.karp[0] === i ? zKodu(d.karp[1]) : null; if (q && q.n === s.n % 5) f = q.f; } else if (s.cakT > 5) f = s.B[s.n]; if (f !== undefined) { s.farba = f; TRIED.F[s.n] = f; snd.radio(0.5); radio(`${s.n + 1}. vozeň, konce sú ${FARBY[f][0]}.`); } }
  if (je && s.odp && s.posT > 1.6 && !(d.karh && d.karh[0] === i && d.karh[1] === s.odp[0] && d.karh[2] === s.odp[1])) { s.posT = 0; K.posli({ akcia: 'karstoj', i, n: s.odp[0], hvizd: s.odp[1] }); } // odpoveď sa opakuje, kým ju server nepotvrdí
  if (s.n >= TYCE.voz) { if (!je ? s.cakT > 3 : d.kar >> i & 1 || s.cakT > 60) R.hotovo(s.zle_ <= TYCE.chyb, s.zle_ > TYCE.chyb ? 'Priveľa vozňov dostalo zlé číslo, v sklade ich musia pretriediť znova. Vozne teraz zatlač do skladu.' : `Všetky vozne majú číslo koľaje${s.zle_ ? ' a jednu chybu sklad odpustil' : ' a ani jedna chyba'}. Teraz ich zatlač do skladu, posunovač ich rozdelí podľa čísel.`); volby.ukaz('karci', { nadpis: 'Zoznam skladu', pod: `${s.n} z ${TYCE.voz}`, text: 'Hotovo, ešte sa píše posledné číslo.', volby: [] }); return true; }
  const daj = (k) => () => {
    if (s.farba === undefined) return; if (k !== s.L[s.farba]) { s.zle_++; snd.beep(300, 0.2); toast(`Podľa zoznamu patria <b>${FARBY[s.farba][0]}</b> konce inam. Pozri ešte raz.`, 'bad'); return; }
    snd.beep(880, 0.06); s.n++; TRIED.n = s.n; s.odp = [s.n, k]; s.farba = undefined; s.cakT = 0; s.posT = 9; if (s.n === TYCE.zmena) { const z = zmenZoznam(s.L); s.L = z.L; s.nove = z.f; udal.h.radio('Sklad železa', `Pozor, zmena! ${FARBY[z.f][0][0].toUpperCase() + FARBY[z.f][0].slice(1)} konce idú odteraz na koľaj ${z.k}.`); } K.t = 1; K.krok(0);
  };
  const L = FARBY.map((_, f) => `${vzor(f)}: koľaj ${s.L[f]}${s.nove === f ? ' (zmena)' : ''}`).join('<br>'), stoji = Math.abs(S.v) < 0.05;
  volby.ukaz('karci', { nadpis: 'Zoznam skladu', pod: `${s.n} z ${TYCE.voz}`, text: `<b>Teraz:</b> ${!stoji ? 'Zastav, vozne sa ešte triedia.' : s.farba === undefined ? `${kto} ide k ${s.n + 1}. vozňu a ohlási farbu.` : `${kto} hlási: ${s.n + 1}. vozeň má ${vzor(s.farba)} konce. Na ktorú koľaj patrí?`}<br>${L}`, volby: s.farba === undefined || !stoji ? [] : [1, 2, 3].map((k) => ({ t: `Koľaj ${k}`, f: daj(k) })) }); return true;
}
/** panel druhého hráča: pri každom vozni ohlási farbu, počká na číslo koľaje a napíše ho kriedou */
export function triediDruhy(K, d, i, D) {
  const { volby, snd, toast, klaves, touch } = K.h, H = K.hrac(d), zn = () => { K.t = 1; K.krok(0); }; if (K.trK !== K.k) { K.trK = K.k; K.tr = { n: 0, B: vozneFarby(), hl: 0, t: 0 }; TRIED.F = K.tr.B; TRIED.n = 0; } const s = K.tr; s.t += 0.4; if (H) H.akcia = null;
  const panel = (t, V = []) => volby.ukaz('karci', { nadpis: 'Farby na tyčiach', pod: `${s.n} z ${TYCE.voz}`, text: `<b>Teraz:</b> ${t}`, volby: V });
  if (s.n >= TYCE.voz) { if (!K.ide) K.posli({ akcia: 'karkrok', i }).then(() => { const e = K.d; if (e && e.kar >> i & 1) { snd.beep(990, 0.25); toast(`<b>${D[3]}</b>`); } }); return panel(D[3]); }
  const kh = d.karh || [], kol = kh[0] === i && kh[1] === s.n + 1 ? kh[2] : 0, f = s.B[s.n], c = H && H.ciel('racfarby', s.n, TYCE.voz, kol ? 'Napísať číslo' : 'Pozrieť farbu'), k = c && H.kam(c); if (H) H.ukaz(k);
  if (s.hl && !kol) { if (s.t > 2 && !(d.karp && d.karp[0] === i && d.karp[1] === kod(s.n, f))) { s.t = 0; K.h.spol.volaj({ akcia: 'karkrok', i, n: kod(s.n, f) }); } return panel(`Ohlásil si ${vzor(f)} konce na ${s.n + 1}. vozni. Rušňovodič hľadá koľaj v zozname.`); }
  if (H && H.praca) return panel(kol ? 'Píšeš na vozeň číslo koľaje…' : 'Pozeráš na konce tyčí…');
  if (H && !k.tu) { const V = []; if (k.pomoc) { V.push({ t: k.pomoc.t, main: 1, f: () => { k.pomoc.f(); zn(); } }); H.akcia = k.pomoc.f; } V.push({ t: 'Presunúť ma na miesto', f: () => { H.presun(c); zn(); } }); return panel(`${k.cez ? k.cez + ' ' : ''}${k.pomoc ? '' : K.kde({ ...k, cez: '' }, `${s.n + 1}. vozeň`)}`, V); }
  if (kol) { const pis = () => { s.n++; TRIED.n = s.n; s.hl = 0; s.t = 0; snd.beep(880, 0.06); zn(); }, f1 = H ? () => { H.rob(c, pis); zn(); } : pis; if (H) H.akcia = f1; return panel(`Rušňovodič určil koľaj ${kol}. Napíš ju kriedou na vozeň.${H && !touch ? ` Stlač <b>${klaves()}</b>.` : ''}`, [{ t: `Napísať ${kol}`, main: 1, f: f1 }]); }
  const povedz = (q) => () => { if (q !== f) { snd.beep(300, 0.2); toast('Pozri sa na konce tyčí ešte raz.', 'bad'); return; } s.hl = 1; s.t = 9; snd.radio(0.4); zn(); };
  return panel(`${s.n + 1}. vozeň má ${vzor(f)} konce tyčí. Ohlás farbu rušňovodičovi.`, FARBY.map((q, j) => ({ t: q[0][0].toUpperCase() + q[0].slice(1), f: povedz(j) })));
}

const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), nahS = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
let KLOB = null, TYC = null, KON = null; const SIVA = 0x8b8f92, KM = [];
/** klobásy vo vysokostennom vozni a veniec prevesený cez zadnú stenu */
function klobasy() {
  if (KLOB) return KLOB; const b = new Builder(), CO = [0x8e3322, 0x7a2a1c, 0xa04430], kus = (x, y, z, a, sk, c) => { const l = 0.16, dx = Math.cos(a) * l, dz = Math.sin(a) * l; b.rod([x - dx, y - sk, z - dz], [x, y + 0.03, z], 0.045, c, 6).rod([x, y + 0.03, z], [x + dx, y + sk, z + dz], 0.045, c, 6); };
  b.box(0, 2.35, 0, 2.7, 0.5, 12.6, 0x6d2a1e); for (let i = 0; i < 230; i++) { const x = (nahS(i, 1) - 0.5) * 2.5, z = (nahS(i, 2) - 0.5) * 12.2; kus(x, 2.63 + (1 - Math.abs(x) / 1.4) * 0.42 * nahS(i, 3) + 0.04, z, nahS(i, 4) * 6.28, (nahS(i, 5) - 0.5) * 0.12, CO[i % 3]); }
  for (const z of [6.56, -6.56]) for (let i = 0; i < 9; i++) { const x = -1.2 + i * 0.3, y = 3.3 - 0.55 * Math.sin((i + 0.5) / 9 * Math.PI * 3) ** 2; b.rod([x, y, z], [x + 0.15, y - 0.09, z], 0.05, CO[i % 3], 7).rod([x + 0.15, y - 0.09, z], [x + 0.3, 3.3 - 0.55 * Math.sin((i + 1.5) / 9 * Math.PI * 3) ** 2, z], 0.05, CO[(i + 1) % 3], 7); } return (KLOB = b.build());
}
/** zväzky oceľových tyčí na plošinovom vozni a ich konce, ktoré majú farbu podľa druhu ocele */
function tyce() {
  if (TYC) return [TYC, KON]; const b = new Builder(), k = new Builder(), R = 0.075;
  for (const z of [-4.65, 4.65]) for (const x0 of [-0.86, 0, 0.86]) { for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - (r === 2 ? 1 : 0); i++) { const x = x0 + (i - 1.5 + (r === 2 ? 0.5 : 0)) * 0.165, y = 1.42 + r * 0.15; b.rod([x, y, z - 4.3], [x, y, z + 4.3], R, r % 2 ? 0x5d6265 : 0x6b7073, 6); for (const e of [-1, 1]) k.rod([x, y, z + e * 4.02], [x, y, z + e * 4.33], R + 0.008, 0xffffff, 6); } for (const q of [-2.6, 0, 2.6]) b.box(x0, 1.3, z + q, 0.74, 0.1, 0.1, 0xb08d55).box(x0, 1.56, z + q, 0.7, 0.46, 0.03, 0x24282a); }
  return [(TYC = b.build()), (KON = k.build())];
}
const farba = (f) => (KM[f + 1] ||= new THREE.MeshLambertMaterial({ vertexColors: true, color: f < 0 ? SIVA : FARBY[f][2] }));
/** náklad, ktorý v misiách nahradí bežný náklad vozňa: klobásy v poslednom vozni a tyče s farebnými koncami. Rušňovodič vidí farbu, až keď mu ju druhý hráč ohlási. */
export class RacaNaklad {
  /** h = { vlak, on() = 1 klobásy, 3 tyče, 0 nič; psy() = úloha so psami alebo null, stekaj(x, z) } */
  constructor(h) { this.h = h; this.t = this.tS = 0; this.M = []; }
  zahod() { for (const q of this.M) { q.w.G.remove(q.m); if (q.w.nk) q.w.nk.visible = q.w.nal > 0.02; } this.M = []; this.kl = ''; this.V = null; }
  krok(dt) {
    const p = this.h.psy(); if (p && (this.tS -= dt) < 0) { this.tS = 1.5 + Math.random() * 3.5; const w = this.h.vlak.voz.at(-1); if (w) this.h.stekaj(w.G.position.x, w.G.position.z); }
    if ((this.t += dt) < 0.3) return; this.t = 0; const V = this.h.vlak.voz, on = this.h.on(); if (!on || this.V !== V || this.kl !== on) { if (this.M.length) this.zahod(); if (!on) return; this.V = V; this.kl = on; if (on === 1) { const w = V.at(-1); if (w && w.t.m.id === 'EAS') this.daj(w, [klobasy()]); } else V.forEach((w) => { if (w.t.m.id === 'RES') this.daj(w, tyce()); }); }
    for (const q of this.M) { if (q.w.nk) q.w.nk.visible = false; q.m.visible = q.w.nal > 0.3; if (q.k) { const f = TRIED.F[V.indexOf(q.w)]; q.k.material = farba(f === undefined ? -1 : f); } }
  }
  daj(w, [g, k]) { const m = new THREE.Group(), a = new THREE.Mesh(g, mat), q = { w, m }; a.castShadow = a.receiveShadow = true; m.add(a); if (k) m.add((q.k = new THREE.Mesh(k, farba(-1)))); w.G.add(m); this.M.push(q); }
}
