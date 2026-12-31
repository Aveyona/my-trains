// Misie z automobilky pri Trnave (data/misie-automobilka.json): fotka z vlaku, navigácie vo vysielačke, krúpy s radarom a rampa pod sieťami, dlhý prvý vlak a výhybky.
// Úlohy sa pridávajú k misiám vysielačky (src/radio-misie.js). Koľaje areálu sú v src/mondi.js (-150 až -152), panel radaru druhého hráča kreslí src/karci.js.
import * as THREE from 'three';
import { VODIC, druhy } from './zilina.js';

/** kroky, ktoré plní sám vodič, na serveri MYTN_AUTOMOBILKA_VODIC v includes/automobilka.php */
for (const k of ['tafoto', 'tanavi1', 'tanavi2', 'takrup', 'tarampa', 'tavyh1', 'tavyh2']) VODIC.add(k);
/** krúpy: dĺžka úseku, stredy dvoch búrok a polovica ich šírky v metroch, ako ďaleko pred stredom ju radar ukáže, koľko sekúnd padá a koľko z nich vlak znesie */
export const KRUPY = { dl: 6300, M: [2600, 5500], pol: 250, vid: 2300, trva: 120, znesie: 10 };
/** rampa pod sieťami: koľaj a metre, kde má stáť rušeň (to isté ako AREALY[-151]), odkiaľ sa odpočítava, tolerancia, priemer v m/s, z ktorého sa ráta čas, a sekundy navyše */
export const RAMPA = { e: 4007, s: 12, od: 3300, tol: 35, v: 6.5, navyse: 60 };
/** výhybka: najviac km/h, koľko metrov po prejdení konca vlaku je hlásenie ešte včas */
export const VYHYBKA = { v: 40, rez: 150, od: 1000 };
const nah = (L) => L[Math.random() * L.length | 0], m0 = (d) => Math.max(0, Math.round(d / 10) * 10), kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : m0(d) + ' m');
const miesaj = (L) => { for (let i = L.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [L[i], L[j]] = [L[j], L[i]]; } return L; };

// ---------------------------------------------------------------- Fotka z vlaku
const FOTO = { n: 0 };
/** koľko vozňov je na fotke pred fotoaparátom (2 až 5); po obnovení stránky sa urobí nová */
export const naFotke = () => (FOTO.n = FOTO.n || 2 + (Math.random() * 4 | 0));
/** fotka ako obrázok: vlak v oblúku pred fotoaparátom, každý ďalší vozeň je menší */
export function fotka() {
  const n = naFotke(), K = []; let x = 24, y = 118, k = 1; const F = ['#c63a30', '#e9edf0', '#2f5f9e', '#d9b23c', '#454b52'];
  for (let i = 0; i <= n; i++) { const w = 84 * k, h = 50 * k, u = -9 * k; K.push({ x, y, w, h, u, k, i }); x += w + 6 * k; y -= (17 + i * 2) * k; k *= 0.8; }
  const voz = ({ x, y, w, h, u, i }) => { const P = (a, b) => `${(x + w * a).toFixed(1)},${(y + u * a - h * b).toFixed(1)}`, auta = (b, z) => [0.05, 0.36, 0.67].map((a, j) => `<polygon points="${P(a, b)} ${P(a, b + 0.16)} ${P(a + 0.07, b + 0.17)} ${P(a + 0.1, b + 0.3)} ${P(a + 0.2, b + 0.3)} ${P(a + 0.24, b + 0.16)} ${P(a + 0.28, b + 0.14)} ${P(a + 0.28, b)}" fill="${F[(i * 2 + j + z) % 5]}"/>`).join('');
    if (i === n) return `<polygon points="${P(0, 0.1)} ${P(0, 0.95)} ${P(0.95, 0.95)} ${P(1, 0.1)}" fill="#d8a02a"/><polygon points="${P(0.08, 0.55)} ${P(0.08, 0.8)} ${P(0.9, 0.8)} ${P(0.92, 0.55)}" fill="#26323c"/>`; // rušeň
    return `<polygon points="${P(0, 0.06)} ${P(0, 0.16)} ${P(1, 0.16)} ${P(1, 0.06)}" fill="#8b2f27"/>${auta(0.16, 0)}<polygon points="${P(0, 0.52)} ${P(0, 0.59)} ${P(1, 0.59)} ${P(1, 0.52)}" fill="#8b2f27"/>${auta(0.59, 2)}${[0.01, 0.33, 0.65, 0.97].map((a) => `<polygon points="${P(a, 0.1)} ${P(a, 0.56)} ${P(a + 0.02, 0.56)} ${P(a + 0.02, 0.1)}" fill="#6d2119"/>`).join('')}`; };
  return `<svg viewBox="0 0 320 130" role="img" aria-label="Fotka vlaku v oblúku" style="display:block;width:100%;max-width:340px;margin:6px 0;border:3px solid #f4f1e6;border-radius:3px;background:#a9c4d8"><path d="M0 74 Q160 46 320 60 V130 H0Z" fill="#7c9a5c"/><g transform="translate(24 118) scale(${Math.min(1, 286 / (x - 24)).toFixed(3)}) translate(-24 -118)"><path d="M8 124 Q170 96 ${(x + 12).toFixed(0)} ${(y + 2).toFixed(0)}" stroke="#6e655a" stroke-width="7" fill="none"/>${K.reverse().map(voz).join('')}</g><path d="M0 0H26Q14 60 20 130H0Z" fill="#59616a"/><text x="312" y="124" text-anchor="end" font-size="10" fill="#fff">utajené_auto.jpg</text></svg>`;
}

// ---------------------------------------------------------------- navigácie vo vysielačke
const NAV = {
  nic: ['O tristo metrov odbočte doprava.', 'Na kruhovom objazde použite tretí výjazd.', 'Prešli ste odbočku. Otočte sa, ak je to možné.', 'Zaraďte sa do ľavého pruhu.', 'Cieľ sa nachádza po vašej pravej strane.'],
  huk: ['Pred vami je zápcha. Zatrúbte!', 'Auto pred vami stojí na zelenej. Zatrúbte!'],
  svetla: ['Oslňujete vodiča v protismere. Prepnite svetlá!', 'Vchádzate do tunela. Prepnite svetlá!'],
};
const VYP = { huk: ['skúška húkačky, zahúkajte.', 25], svetla: ['skúška svetiel, prepnite svetlá.', 30], rych: ['spomaľte na 40 kilometrov za hodinu.', 100] };
const ROB = { huk: 'Zahúkal si', svetla: 'Prepol si svetlá' };
/** číslo, ktoré sa od správneho líši prehodenými číslicami */
export const skoroCislo = (c) => { const q = [...String(c)], I = q.map((z, i) => (/\d/.test(z) ? i : -1)).filter((i) => i >= 0); for (let i = I.length - 1; i > 0; i--) if (q[I[i]] !== q[I[i - 1]]) { [q[I[i]], q[I[i - 1]]] = [q[I[i - 1]], q[I[i]]]; return q.join(''); } return c + '1'; };

// ---------------------------------------------------------------- radar
/** údaj radaru pre druhého hráča v jednom čísle: poloha vlaku v úseku po 50 m + 1 a pri každej búrke sekundy do začiatku + 300 (999 = ešte ju nevidno) */
const zapis = (s) => (Math.min(998, Math.round(Math.max(0, s.x) / 50) + 1)) * 1e6 + s.B.reduce((a, b) => a * 1000 + (b.od === null ? 999 : Math.max(1, Math.min(998, Math.round(b.od - s.T) + 300))), 0);
export const citaj = (n) => ({ x: (Math.floor(n / 1e6) - 1) * 50, B: [Math.floor(n / 1000) % 1000, n % 1000].map((q) => (q === 999 ? null : q - 300)) });
const RAD = { n: 0, t: -1e9 };
export const radarVon = (m) => (m && m.vl === 'htau3' && performance.now() - RAD.t < 1500 ? { krp: RAD.n } : {});
/** obrázok radaru: trať zľava doprava, búrka prichádza zhora a na trati je, kým z nej padajú krúpy */
export function radarObr(R) {
  const { dl, M, pol, trva } = KRUPY, X = (m) => 14 + 292 * Math.max(0, Math.min(1, m / dl)), r = 292 * pol / dl + 4;
  const B = R.B.map((t, i) => { if (t === null) return ''; const y = t > 0 ? 50 - Math.min(38, 14 + t * 0.35) : t > -trva ? 50 : 50 + Math.min(38, 14 + (-trva - t) * 0.35), f = t > 0 ? '#e0a020' : t > -trva ? '#d92f2f' : '#5f7a8a'; return `<ellipse cx="${X(M[i]).toFixed(1)}" cy="${y.toFixed(1)}" rx="${r.toFixed(1)}" ry="11" fill="${f}" opacity=".8"/><text x="${X(M[i]).toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${t > 0 ? t + ' s' : t > -trva ? trva + t + ' s' : ''}</text>`; }).join('');
  return `<svg viewBox="0 0 320 100" role="img" aria-label="Radar" style="display:block;width:100%;max-width:360px;margin:6px 0;border-radius:4px;background:#0f2530"><path d="M14 50H306" stroke="#7fb0c4" stroke-width="3"/>${[1, 2, 3].map((q) => `<path d="M${14 + 73 * q} 6V94" stroke="#1f4252"/>`).join('')}${B}<path d="M${(X(R.x) - 7).toFixed(1)} 44l13 6-13 6z" fill="#fff"/></svg>`;
}
/** čo má vlak urobiť: 1 pridaj, 2 spomaľ, 3 počkaj, 4 voľno; v = m/s, L = dĺžka vlaku */
export function rada(R, v, L = 206) {
  const { M, pol, trva } = KRUPY; for (let i = 0; i < 2; i++) { const t = R.B[i], d = M[i] - pol - R.x; if (t === null || t < -trva || d + 2 * pol + L < 0) continue; const w = Math.max(v, 3), pr = d / Math.max(18, v) /* po „voľno“ sa vlak zase rozbehne */, von = (d + 2 * pol + L) / w; if (d <= 0) return t > 0 && von < t ? 4 : 1; if (von < t || pr > t + trva + 5) return 4; return t > 45 && (d + 2 * pol + L) / Math.max(14, v) < t + 10 ? 1 : d < 700 ? 3 : 2; } return 4;
}
const HLAS = { 1: 'Pridaj! Musíš prejsť skôr, než príde búrka.', 2: 'Spomaľ, búrka je ešte pred tebou.', 3: 'Zastav a počkaj, kým krúpy prejdú.', 4: 'Voľno, choď ďalej ako zvyčajne.' };

let KM = null; const krupa = () => (KM = KM || [new THREE.SphereGeometry(0.035, 5, 4), new THREE.MeshBasicMaterial({ color: 0xf2f6f8 })]);
/** pridá úlohy k misiám vysielačky */
export function pridajAutomobilku(P) {
  const kP = P.kPrameni;
  P.kPrameni = function (k) {
    if (k !== 'tarampa') return kP.call(this, k); const { net, trat } = this.h, c = net.edges[RAMPA.e] && trat.h.celo(1); if (!c || !c.l) return null;
    for (const q of net.ahead(c.l, 1, RAMPA.od + 300)) { const d = (RAMPA.s - q.from) * q.sign; if (q.e === RAMPA.e && d >= 0 && d <= q.len + 0.01) return { e: RAMPA.e, s: RAMPA.s, sm: q.sign, d: q.d0 + d, od: RAMPA.od }; } return null;
  };
  P.mojeCislo = function () { const on = this.h.on && this.h.on(); return String((on && on.cp && on.cp.cislo) || '47 318'); };
  // ------------------------------------------------------------ Fotka z vlaku
  P.z_tafoto = function () { if (this.h.trat.h.koniec() < 4500) return null; FOTO.n = 0; naFotke(); return { d: 0, n: FOTO.n, t: 'Na internete je nová fotka utajeného auta a je z vášho vlaku. Niekto má na vozni skrytý fotoaparát. V najbližšom oblúku vám ju ukážeme, spočítajte vozne pred ním.' }; };
  P.k_tafoto = function (s) {
    const d = this.h.S.dist - s.D0; s.txt = 'Choď ďalej. V oblúku uvidíš, odkiaľ sa fotí.'; if (d < 400 || (d < 3000 && !this.obluk(0))) return; const V = [2, 3, 4, 5];
    s.obr = fotka(); s.otazka = { text: 'Rušeň je žltý. Koľko vozňov je na fotke medzi ním a fotoaparátom?', tl: V.map(String), do: this.T + 60, f: (i) => (i < 0 ? this.hotovo(false, 'Neodpovedal si. Fotku si pozrieš ešte raz v Cíferi.') : V[i] === s.n ? this.hotovo(true, `Áno, ${s.n}. Fotoaparát je teda na vozni hneď za nimi, ${s.n + 1}. od rušňa.`) : this.hotovo(false, 'Vozňov na fotke je iný počet. V Cíferi si ju pozrieš ešte raz.')) }; this.h.radio('Ochranka automobilky', 'Posielam vám fotku. Koľko vozňov je pred fotoaparátom?');
  };
  // ------------------------------------------------------------ navigácie
  const navig = (druhe) => function () {
    const c = this.mojeCislo(), z = skoroCislo(c), v = (co) => ({ kto: 'Výpravca', co, cas: VYP[co][1], plati: 1, t: `Vlak ${c}, ${VYP[co][0]}` }), n = (co) => ({ kto: 'Navigácia', co, cas: 14, t: nah(NAV[co]) });
    const L = druhe ? [v('rych'), v('huk'), n('svetla'), { kto: 'Navigácia', co: 'huk', cas: 14, t: `Vlak ${z}, ${VYP.huk[0]}` }] : [v('huk'), v('svetla'), n('nic'), n('huk')];
    return { d: 0, c, L: miesaj(L), i: -1, om: 0, tp: 0, t: druhe ? `Navigácie sa už naučili aj naše slová. Riaďte sa len pokynom pre vlak ${c}, čísla počúvajte celé.` : `V autách sa naraz zapli všetky navigácie a počuť ich vo vysielačke. Platí len pokyn pre vlak ${c}.` };
  };
  P.z_tanavi1 = navig(0); P.z_tanavi2 = navig(1);
  P.k_tanavi1 = P.k_tanavi2 = function (s, dt, v) {
    const sv = this.h.S.light ? 1 : 0, q = s.L[s.i], dalsi = (ch) => { if (ch) { s.om++; s.po = ch; this.h.snd.beep(300, 0.25); } else s.po = ''; if (s.om >= 2) return this.hotovo(false, 'Už nikto nevie, či vlak vedieš ty, alebo dvesto navigácií. Výpravca to radšej vzdal.'); s.q = 0; s.tp = this.T + 5; };
    if (!s.q) { s.txt = s.po || `Počúvaj. Tvoj vlak má číslo ${s.c}.`; if (this.T - s.t0 < 5 || this.T < s.tp) return; if (++s.i >= s.L.length) return this.hotovo(true, s.om ? 'Vypočuté. Jedna navigácia ťa síce nachytala, no vlak ide správne.' : 'Ani jedna navigácia ťa nenachytala. Prepočítavam trasu.'); s.q = 1; s.tq = this.T; s.sv = sv; s.po = ''; const n = s.L[s.i]; this.h.radio(n.kto, n.t); this.h.snd.beep(n.plati ? 1040 : 760, 0.12); return; }
    const huk = s.zahukal && !(this.priecestie && this.priecestie()), prep = sv !== s.sv, t = this.T - s.tq; s.pod = (s.i + Math.min(1, t / q.cas)) / s.L.length; s.txt = `Počuješ: „${q.t}“ Platí len pokyn pre vlak ${s.c}.`; if (t < 0.5) return;
    if (q.plati) { if ((q.co === 'huk' && s.zahukal) || (q.co === 'svetla' && prep) || (q.co === 'rych' && v * 3.6 <= 43)) return dalsi(); if (t > q.cas) return dalsi(`Pokyn pre vlak ${s.c} bol od výpravcu a neposlúchol si ho.`); }
    else { if ((huk && q.co === 'huk') || (prep && q.co === 'svetla')) return dalsi(`${ROB[q.co]}, no hovorila to navigácia.`); if (t > q.cas) return dalsi(); }
  };
  // ------------------------------------------------------------ krúpy
  /* cieľ v areáli sa medzi staniciami vpredu nehľadá, preto sa pozerá aj na Trnavu a na rampu */ P.z_takrup = function () { const m = KRUPY.dl + 900, { net, trat } = this.h; return m > trat.h.koniec() || this.kPrameni('tarampa') || (this.h.I.path || []).some((p) => p.d0 < m && (net.onEdge.get(p.e) || []).some((q) => q.st >= 0 && net.stations[q.st].name === 'Trnava')) ? null : { d: 0, B: [{ od: null }, { od: null }], porad: miesaj([0, 1]), x: 0, T: this.T, kr: 0, lim: 0, t: `Na radare sú dve búrky s krúpami a obe idú cez trať. Najbližších ${kde(KRUPY.dl)} sa im musíte vyhnúť. Budeme vám hlásiť, kedy pridať, spomaliť alebo počkať.` }; };
  P.k_takrup = function (s, dt, v) {
    const { S, trat } = this.h, D = druhy(), L = this.h.dlzka(), { M, pol, vid, trva, znesie, dl } = KRUPY; s.x = S.dist - s.D0; s.T = this.T; s.pod = Math.min(1, s.x / dl); let v1 = 0;
    s.B.forEach((b, i) => {
      if (b.od === null && s.x > M[i] - vid) { const w = Math.max(12, Math.min(24, v)), E = (M[i] - pol - s.x) / w; b.od = this.T + (s.porad[i] ? E - 55 : E + (2 * pol + L) / w + 22); this.h.snd.beep(1040, 0.15); }
      if (b.od !== null && this.T > b.od && this.T < b.od + trva && s.x > M[i] - pol && s.x - L < M[i] + pol) v1 = 1;
    });
    RAD.n = zapis(s); RAD.t = performance.now(); this.krupy(s, dt, v1, trat); s.kr += v1 ? dt : 0; if (s.kr > znesie) return this.hotovo(false, 'Krúpy vlak zastihli. Pár áut má v streche jamky, do salónu pôjdu so zľavou.');
    const R = citaj(RAD.n); if (D) { if (s.zn === undefined) s.zn = D.znav || 0; if (D.znav && D.znav !== s.zn) { s.zn = D.znav; s.tP = this.T; s.po = D.znav % 10; this.h.radio(D.meno, HLAS[s.po]); } s.obr = ''; }
    if (!D || this.T - (s.tP ?? s.t0) > 45) { const r = rada(R, v, L); if (!D) s.obr = radarObr(R); if (r !== s.po && this.T - (s.tP || -99) > 6) { s.po = r; s.tP = this.T; this.h.radio('Meteorológ', HLAS[r]); } }
    s.txt = v1 ? 'Padajú krúpy! Čo najskôr preč z búrky!' : `${D ? D.meno : 'Meteorológ'} hlási: ${HLAS[s.po || 4]}`; if (s.x >= dl) { RAD.t = -1e9; this.hotovo(true, 'Obe búrky sú za vlakom a autá nemajú ani jamku.'); }
  };
  /** tmavá clona nad búrkou pred vlakom a padajúce krúpy, keď je vlak v nej */
  P.krupy = function (s, dt, v1, trat) {
    if (typeof document === 'undefined') return; const { scene, cam } = this.h; if (!s.G) { s.G = new THREE.Group(); scene.add(s.G); s.K = s.B.map(() => null); }
    s.B.forEach((b, i) => {
      const t = b.od === null ? 999 : b.od - this.T, r = KRUPY.M[i] - s.x; if (!s.K[i] && t < 60 && r > 60) { const q = trat.bod(r); if (q) { const m = new THREE.Mesh(new THREE.CylinderGeometry(320, 230, 420, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0x3c4752, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, fog: false })); m.position.set(q.a.x, q.y + 205, q.a.z); m.renderOrder = 3; s.K[i] = m; s.G.add(m); } }
      const m = s.K[i]; if (m) { m.material.opacity = Math.max(0, Math.min(0.5, t > 0 ? 0.5 - t / 120 : t > -KRUPY.trva ? 0.5 : 0.5 + (t + KRUPY.trva) / 40)); m.visible = m.material.opacity > 0.01; m.rotation.y += dt * 0.05; }
    });
    if (v1 && !s.H && cam) { const [g, m] = krupa(), N = 420; s.H = new THREE.InstancedMesh(g.clone(), m, N); s.H.frustumCulled = false; s.hb = Array.from({ length: N }, () => [Math.random() * 60 - 30, Math.random() * 22, Math.random() * 60 - 30]); s.G.add(s.H); }
    if (s.H) { s.H.visible = !!v1; if (v1) { const o = new THREE.Matrix4(), c = cam.position; s.hb.forEach((q, i) => { q[1] -= dt * 16; if (q[1] < 0) q[1] += 22; o.makeTranslation(c.x + q[0], c.y - 9 + q[1], c.z + q[2]); s.H.setMatrixAt(i, o); }); s.H.instanceMatrix.needsUpdate = true; } }
  };
  // ------------------------------------------------------------ rampa pod sieťami
  P.z_tarampa = function () { const L = this.kPrameni('tarampa'); if (!L || L.d < 300) return null; const { net } = this.h, cas = Math.round((L.d / RAMPA.v + RAMPA.navyse) / 10) * 10; return { ...L, a: net.at(L.e, L.s, {}), y: net.y(L.e, L.s), cas, t: `Búrka ide aj nad závod. Krúpy začnú padať o ${Math.floor(cas / 60)} min ${cas % 60} s. Dovtedy zastavte pri rampe, siete nad ňou autá ochránia.` }; };
  P.k_tarampa = function (s, dt, v, d) {
    const z = Math.ceil(s.cas - (this.T - s.t0)); s.pod = Math.min(1, (this.T - s.t0) / s.cas); if (z <= 0) return this.hotovo(false, 'Krúpy boli rýchlejšie. Posledné vozne ostali mimo sietí a na strechách sú jamky.');
    s.stat = v < 0.05 && d <= RAMPA.tol ? (s.stat || 0) + dt : 0; if (s.stat > 1.5) return this.hotovo(true, `Vlak stojí pod sieťami, ostávalo ešte ${z} s. Krúpy búšia nadarmo.`);
    s.txt = `Krúpy začnú o ${Math.floor(z / 60)}:${String(z % 60).padStart(2, '0')}. ${v < 0.05 && d < 400 ? `Podíď ešte ${m0(d)} m k zarážadlu.` : 'Zastav na konci rampy medzi sieťami.'}`;
  };
  // ------------------------------------------------------------ dlhý vlak a výhybka
  const vyhybka = function () {
    const od = Math.max(this.od, VYHYBKA.od), L = this.h.dlzka(), kon = this.h.trat.h.koniec(); for (const p of this.h.I.path || []) { const d = p.d0 + p.len; if (d < od || !p.opts || p.opts.length < 2) continue; if (d > od + 6000 || d + L + 600 > kon) return null; return { d, m: this.h.S.dist + d, L, lim: VYHYBKA.v, t: `O ${kde(d)} idete cez výhybku, najviac ${VYHYBKA.v} km/h. Váš vlak má ${m0(L)} metrov a jeho koniec nevidíte. Nahláste nám, keď prejde celý, až potom smiete zrýchliť.` }; } return null;
  };
  P.z_tavyh1 = P.z_tavyh2 = vyhybka;
  P.k_tavyh1 = P.k_tavyh2 = function (s, dt, v) {
    const p = this.h.S.dist - s.m; s.d = Math.max(0, -p); if (p < 0) { s.txt = `Pred výhybkou spomaľ na ${VYHYBKA.v} km/h.`; return; } s.tl = ['Koniec vlaku je za výhybkou'];
    if (s.stlac) return p < s.L ? this.hotovo(false, `Priskoro, na výhybke bolo ešte ${m0(s.L - p) || 10} metrov vlaku. Posledné vozne to hodilo do strany.`) : p <= s.L + VYHYBKA.rez ? this.hotovo(true, 'Presne, celý vlak je za výhybkou. Môžete zrýchliť.') : this.hotovo(false, `Neskoro, koniec vlaku prešiel už pred ${m0(p - s.L)} metrami. Za vami medzitým čakal rýchlik.`);
    if (p > s.L + 2 * VYHYBKA.rez) return this.hotovo(false, 'Hlásenie neprišlo a výpravca musel koniec vlaku skontrolovať sám.'); if (this.rychlo(s, dt, VYHYBKA.v, 'Zrýchlil si, kým boli posledné vozne ešte na výhybke. Autá poskočili, výpravca tiež.')) return;
    s.txt = v * 3.6 > VYHYBKA.v + 3 ? `Spomaľ na ${VYHYBKA.v} km/h, vlak je ešte na výhybke!` : `Rušeň prešiel výhybkou. Vlak má ${m0(s.L)} m, pri ${Math.max(5, Math.round(v * 3.6 / 5) * 5)} km/h prejde každú sekundu ${(Math.max(1.4, Math.round(v * 3.6 / 5) * 5 / 3.6)).toFixed(0)} m. Odhadni, kedy prejde jeho koniec.`;
  };
}
/** panel druhého hráča: vidí radar a hovorí vodičovi, čo má robiť; false = teraz nie je čo hlásiť */
export function radar(K, d) {
  const { spol, volby, S } = K.h, q = d.rola === 'vozmajster' && !d.vediem && S.sleduj === d.s && spol.druhy(), n = q && q.d && q.d.krp; if (!n) return false;
  const R = citaj(n), v = Math.abs(q.d.v || 0), dob = rada(R, v), T = ['', 'Pridaj', 'Spomaľ', 'Počkaj', 'Voľno'], posli = (h) => () => { if (K.nvT && performance.now() - K.nvT < 1200) return; K.nvT = performance.now(); K.nvH = h; spol.volaj({ akcia: 'zilnav', h }); K.t = 1; K.krok(0); };
  volby.ukaz('karci', { nadpis: 'Radar', pod: `${Math.round(v * 3.6)} km/h`, text: `${radarObr(R)}<b>Teraz:</b> ${R.B.every((t) => t === null) ? 'Sleduj radar, búrka sa ukáže zhora.' : 'Žltá búrka ešte len príde, červená práve padá na trať, sivá je preč. Číslo sú sekundy do začiatku alebo do konca.'} Vodič ju nevidí, povedz mu, čo má robiť.${K.nvH ? ` Naposledy si hlásil: ${T[K.nvH]}.` : ''}`, volby: [1, 2, 3, 4].map((h) => ({ t: T[h], main: h === dob, f: posli(h) })) }); return true;
}
