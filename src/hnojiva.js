// Misie pre sklad hnojív v Trenčianskych Bohuslaviciach (data/misie-hnojiva.json). Metódy sa pridávajú k triede RadioMisie (src/radio-misie.js), s.nav číta návod (src/navod.js).
// bohticho = nenápadná jazda (src/prekladisko.js), kotula = tekvica sa pri prudkom brzdení kotúľa po vozni, mraz = hnojivo v cisternách chladne, bohhad1 až 3 = cisterny sa po jednej pristavia k hadici.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';

/** a = zmena rýchlosti v m/s², ktorú popruhy znesú, s = koľko sekúnd nad ňou, dl = dĺžka úseku, naj = koľký raz sa odkotúľa naposledy, v = km/h, ktorými smie ísť vlak s voľnou tekvicou */
export const TEKVICA = { a: 0.6, s: 4, dl: 7000, naj: 3, v: 20, kraj: 4.6, r: 0.62, os: 1.86 };
/** teplota hnojiva na začiatku, hranica, dĺžka úseku a za koľko sekúnd klesne o stupeň; plachta = o koľko pomalšie chladne po prikrytí pri státí */
export const MRAZ = { zac: -2, hor: -10, dl: 7000, s: 68, plachta: 1.8 };
/** pristavenie cisterny: koniec koľaje, kde má stáť rušeň po poslednej, posledná je o toľko metrov skôr; presnosť, rýchlosť a najmenej sekúnd pri hadici */
export const HADICA = { e: 5326, s: 35, pred: 26, presne: 4, v: 10, min: 10 };
const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : d < 30 ? Math.max(0, Math.round(d)) + ' m' : Math.round(d / 10) * 10 + ' m'), st = (x) => x.toFixed(1).replace('.', ',').replace('-', '−') + ' °C';
const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), PORADIE = ['Prvá', 'Druhá', 'Tretia'], KU = ['prvú', 'druhú', 'tretiu'];

export function pridajHnojiva(P) {
  // ------------------------------------------------------------ Cesta mamutieho hrotu
  P.z_bohticho = function () { const s = P.z_nenapad.call(this); return { ...s, t: 'Pašerák sleduje vlak. ' + s.t.replace('Vlak odteraz niekto sleduje. ', ''), prezradil: 'Pašerák zmizol, hrot je však zachránený.', nikto: 'Pašerák si nič nevšimol. Pokračujte do Leopoldova.' }; };
  P.k_bohticho = function (...a) { return this.k_nenapad(...a); };

  // ------------------------------------------------------------ Žofka má sestru
  const uprac = P.uprac; P.uprac = function (s) { uprac.call(this, s); if (s.tek) { s.tek.position.set(0, 0, 0); s.tek.rotation.x = 0; } };
  P.z_kotula = function () { return TEKVICA.dl + 1500 > this.h.trat.h.koniec() ? null : { po: 0, n: 0, p: 0, ci: 0, t: `Tekvica je priviazaná, ale je ťažká. Najbližších ${kde(TEKVICA.dl)} brzdite zľahka, inak sa odkotúľa na druhý koniec vozňa.` }; };
  /** posunie tekvicu po vozni, p = −1 až 1 */
  P.tekvica = function (s, dt) {
    if (!s.tek) { const w = (this.h.vlak().voz || []).find((q) => q.t && q.t.m && q.t.m.id === 'TEK'); if (!w || !w.nk) return; s.tek = w.nk; const c = this.celo(), f = new THREE.Vector3(0, 0, 1).applyQuaternion(w.G.quaternion); s.sm = c && f.x * c.dx + f.z * c.dz < 0 ? -1 : 1; }
    s.p += Math.max(-dt * 0.9, Math.min(dt * 0.9, s.ci - s.p)); const X = TEKVICA, z = s.p * X.kraj * s.sm, u = z / X.r, y = X.os; s.tek.rotation.x = u; s.tek.position.set(0, y - y * Math.cos(u), z - y * Math.sin(u)); // otáča sa okolo svojho stredu
  };
  P.k_kotula = function (s, dt, v) {
    const { S } = this.h, X = TEKVICA, d = S.dist - s.D0, kmh = v * 3.6; if (dt > 0) { const a = Math.max(-3, Math.min(3, ((s.v0 ?? v) - v) / dt)); s.v0 = v; s.br = (s.br || 0) + (a - (s.br || 0)) * Math.min(1, dt / 0.8); } this.tekvica(s, dt); s.pod = Math.min(1, Math.max(0, d / X.dl)); s.nav = {};
    if (s.volna) {
      if (v < 0.05) {
        s.nav = { stoj: 'Stoj, tekvica sa priväzuje.' }; s.txt = s.nav.stoj; if (s.otazka) return; if (this.T < (s.tO || 0)) return;
        return this.pytaj('Záhradník', 'Tekvica leží na druhom konci vozňa. Čo s ňou?', 'Priviazať popruhmi', 'Porozprávať sa s ňou', 25, (i) => { if (i === 0) { s.volna = 0; s.po = 0; s.vt = 0; this.h.radio('Záhradník', 'Drží. Povedala, že sa jej trochu točí hlava.'); } else { s.tO = this.T + 5; this.h.radio('Záhradník', i === 1 ? 'Vypočula ma, ale popruhy by aj tak chcela.' : 'Radšej ju priviažme, takto ju domov nedovezieme.'); } });
      }
      s.nav = { lim: X.v }; s.txt = `Tekvica je voľná! Zastav, treba ju znova priviazať.`; s.vt = (s.vt || 0) + dt * (kmh > X.v ? 1 : 0.25); if (s.vt > 45) return this.hotovo(false, 'Tekvica sa kotúľala tak dlho, že sa jej záhradník radšej chytil a do cieľa ju držal v náručí.'); return;
    }
    if (d >= X.dl) return this.hotovo(true, s.n ? 'Tekvica to prežila. Má len jeden nový odtlačok od popruhu.' : 'Tekvica sa ani nepohla. Záhradník hovorí, že takto jemne nejazdí ani s kočíkom.');
    if (s.br > X.a && v > 1) s.po += dt * (S.emerg ? 2 : 1) / X.s; else s.po = Math.max(0, s.po - dt / 25);
    if (s.po >= 1) { s.n++; s.volna = 1; s.ci = s.ci > 0 ? -1 : 1; this.h.snd.hit && this.h.snd.hit(0.5, 90); if (s.n >= X.naj) return this.hotovo(false, 'Tekvica sa odkotúľala tretí raz. Záhradník si k nej sadol a drží ju už sám.'); this.h.radio('Záhradník', s.n === 1 ? 'Brzdili ste prudko a tekvica sa odkotúľala na druhý koniec vozňa! Zastavte, prosím.' : 'Už je zase na opačnom konci. Zastavte, kým si zvykne.'); return; }
    s.txt = s.po > 0.45 ? 'Popruhy vŕzgajú! Povoľ brzdu.' : `Tekvica drží, ešte ${kde(X.dl - d)}. Brzdi zľahka a včas.`;
  };

  // ------------------------------------------------------------ Desať pod nulou
  P.z_mraz = function () { return MRAZ.dl + 1500 > this.h.trat.h.koniec() ? null : { te: MRAZ.zac, k: 1, t: `Hnojivo má ${st(MRAZ.zac)} a chladne. Pod ${st(MRAZ.hor)} nesmie klesnúť. Najbližších ${kde(MRAZ.dl)} sa nezdržujte.` }; };
  P.k_mraz = function (s, dt, v) {
    const X = MRAZ, d = this.h.S.dist - s.D0, on = this.h.on(), cerv = !!(on && on.kol && on.kol.stoji && on.kol.stoji()); s.pod = Math.min(1, Math.max(0, d / X.dl)); s.nav = {}; if (!cerv) s.te -= dt / (X.s * (v < 0.3 && s.pl ? X.plachta : 1)); // čakanie na Stoj nie je vina vodiča
    if (s.te <= X.hor) return this.hotovo(false, 'Hnojivo v prvej cisterne zamrzlo. Bude sa rozpúšťať pomaly, až kým nepríde teplejší deň.'); if (d >= X.dl) return this.hotovo(true, `Najhorší mráz je za nami. Hnojivo má ${st(s.te)} a je stále tekuté.`);
    if (v < 0.3 && !cerv && !s.pyt && s.te < -4 && !s.otazka) return this.pytaj('Vozmajster', `Hnojivo má ${st(s.te)}. Mám na ventily pridať druhú plachtu?`, 'Pridať plachtu', 'Nie, ideme', 20, (i) => { s.pyt = 1; if (i !== 0) return; s.pl = 1; this.h.radio('Vozmajster', 'Hotovo, chladne pomalšie. Aj tak radšej choďme.'); });
    s.txt = `Hnojivo má ${st(s.te)}, hranica je ${st(X.hor)}. ${cerv ? 'Čakáš na návestidlo, toto zdržanie sa neráta.' : v < 0.3 ? 'Stojíš a mrzne, pohni sa.' : v * 3.6 < 45 ? 'Ak to trať dovolí, zrýchli.' : `Ideš dobre, ešte ${kde(X.dl - d)}.`}`;
  };
  const kP = P.kPrameni;
  /** kde má stáť predok vlaku, aby bola i-ta cisterna pri hadici; hadica je pri každej na tom istom mieste */
  P.kPrameni = function (k) {
    const m = /^bohhad(\d)$/.exec(k); if (!m) return kP.call(this, k); const { net, trat } = this.h, X = HADICA, c = net.edges[X.e] && trat.h.celo(1); if (!c || !c.l) return null; const voz = this.h.vlak().voz || [], n = Math.min(3, voz.length), i = +m[1]; if (i > n) return null; let spat = X.pred; for (let j = i; j < n; j++) spat += voz[j - 1].z.len / 2 + voz[j].z.len / 2;
    for (const q of net.ahead(c.l, 1, 1500)) { if (q.e !== X.e) continue; const d = q.d0 + (X.s - q.from) * q.sign - spat; return d < -45 ? null : { d, od: 600, e: q.e, s: X.s, sm: q.sign }; } return null;
  };
  for (let i = 1; i <= 3; i++) {
    const k = 'bohhad' + i;
    P['z_' + k] = function () { const L = this.kPrameni(k), v = Math.abs(this.h.S.v); if (!L || L.d < v * v / 0.9 - 1) return null; const b = this.miestoKolaje(L.d); return b ? { ...b, d: L.d, cis: 0, t: i > 1 ? `Posuňte vlak o ${kde(L.d)}, pristavíme ${KU[i - 1]} cisternu.` : `O ${kde(L.d)} je pri koľaji značka. Zastavte rušňom presne pri nej, prvá cisterna bude pri hadici pod prístreškom.` } : null; };
    P['s_' + k] = function (s) { this.hadica(s, i); };
    P['k_' + k] = function (s, dt, v, d) {
      const X = HADICA; if (d < -45) return this.hotovo(false, 'Značka je ďaleko za vami. Cisternu prečerpajú neskôr z iného miesta.'); if (d < 150 && !s.stoji && this.rychlo(s, dt, X.v, 'K hadici si išiel príliš rýchlo. Majster vlak zastavil a cisternu pristavia posunovači.')) return;
      if (s.stoji) { if (v > 0.5) { s.stoji = 0; s.pod = undefined; return this.hotovo(false, 'Vlak sa pohol, kým bola hadica pripojená. Prečerpanie dokončí iná čata.'); } s.cis += dt; const caka = this.h.pomoc && this.h.pomoc(); s.pod = Math.min(caka ? 0.97 : 1, s.cis / X.min); s.txt = 'Stoj, hadica je pripojená.'; if (s.cis >= X.min && !caka) this.hotovo(true, i < 3 ? `${PORADIE[i - 1]} cisterna je prázdna.` : 'Všetky cisterny sú prázdne. Popotiahnite na koniec koľaje a zastavte.'); return; }
      if (v < 0.05 && Math.abs(d) <= X.presne) { s.stoji = 1; return; } s.txt = d < -X.presne ? `Značka je ${kde(-d)} za tebou. Zastav a pomaly cúvni.` : d <= X.presne ? 'Si pri značke, zastav.' : `Zastav rušňom pri značke, je o ${kde(d)}. Choď krokom, najviac ${X.v} km/h.`;
    };
  }
  /** miesto na koľaji vo vzdialenosti d od čela, aj kúsok za ním */
  P.miestoKolaje = function (d) { const { net, trat } = this.h, c = trat.h.celo(1); if (!c || !c.l) return null; const vpred = d >= 0, r = Math.abs(d); for (const q of net.ahead(c.l, vpred ? 1 : -1, r + 50)) if (r >= q.d0 && r <= q.d0 + q.len) { const s = q.from + q.sign * (r - q.d0); return { e: q.e, s, sm: vpred ? q.sign : -q.sign, a: net.at(q.e, s, {}), y: net.y(q.e, s) }; } return null; };
  /** žltá značka pri mieste rušňa a stojan s hadicou pod malým prístreškom pri cisterne; prístrešok je zjednodušený, skutočný je na snímkach z roku 2009 */
  P.hadica = function (s, i) {
    const { scene, ces } = this.h, voz = this.h.vlak().voz || [], w = voz[i - 1]; if (!w) return; const vz = voz.slice(0, i - 1).reduce((a, q) => a + q.z.len, this.h.dlzka() - voz.reduce((a, q) => a + q.z.len, 0)) + w.z.len / 2, G = (s.G = new THREE.Group()); scene.add(G);
    const daj = (q, f, o) => { const b = new Builder(), k = this.bok(q, o) || 1, x = q.a.x - q.a.tz * q.sm * k * o, z = q.a.z + q.a.tx * q.sm * k * o, m0 = ces.zem(x, z, q.y) - q.y; f(b, m0); const m = new THREE.Mesh(b.build(), mat); m.castShadow = true; m.position.set(x, q.y, z); m.rotation.y = Math.atan2(-q.a.tx * q.sm, -q.a.tz * q.sm) + (k > 0 ? 0 : Math.PI); G.add(m); };
    daj({ ...s }, (b, h) => { b.rod([0, h, 0], [0, h + 1.9, 0], 0.045, 0xe8e4d8, 8).box(0, h + 1.75, 0, 0.6, 0.6, 0.05, 0xf2c21a).box(0, h + 1.75, 0, 0.12, 0.42, 0.07, 0x17191b); }, 2.7);
    const H = this.miestoKolaje(s.d - vz); if (!H) return; daj(H, (b, h) => { for (const e of [-1, 1]) for (const x of [0, 1.5]) b.rod([x, h, e * 1.5], [x, h + 3.3, e * 1.5], 0.06, 0x6b7074, 6); b.box(0.75, h + 3.36, 0, 2.2, 0.08, 3.6, 0x8a9296).box(0.9, h + 0.55, 0.5, 0.7, 1.1, 0.8, 0x2f6f8f).rod([0.9, h + 1.1, 0.5], [0.9, h + 1.6, 0.5], 0.07, 0xc3c7c6, 10); const R = [[0.9, 1.55, 0.5], [0.5, 1.5, 0.2], [0.05, 1.1, -0.1], [-0.35, 0.75, -0.1], [-0.75, 0.7, 0]]; for (let j = 1; j < R.length; j++) b.rod([R[j - 1][0], h + R[j - 1][1], R[j - 1][2]], [R[j][0], h + R[j][1], R[j][2]], 0.055, 0x17191b, 8); }, 2.9);
  };
}
