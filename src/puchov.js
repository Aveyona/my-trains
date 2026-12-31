// Misia Kaučuk od mora v Púchove (data/misie-puchov.json): pri tlačení vozňov medzi haly rušňovodič nevidí dopredu, metre a prekážky mu hlási človek na prvom vozni. Vo dvojici je to druhý hráč (src/karci.js), inak posunovač, ktorého hrá hra.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { AREALY } from './mondi.js';
import { dotyk } from './telefon.js';

const CIEL = AREALY[-93], LIM = 10, KON = 65 /* posledné metre už vedie obyčajný pokyn */, VOZIK = 70 /* vozík je toľko metrov za miestom, kde sa ozve Stoj */, CAKA = 9, TICHO = 22, HLASI = [600, 500, 400, 300, 250, 200, 170, 140, 110, 90];
/** hlásenie druhého hráča: meno = kto je na prvom vozni, '' = hrá ho hra; n = posledná správa z karkrok (1 až 9 metre dookola, STOJ, VOLNO) */
export const HLAS = { meno: '', n: 0 }, STOJ = 15, VOLNO = 16;
/** ako ďaleko od miesta vykládky príde vozík, rovnaké v oboch hrách; s = číslo dvojice */
export const prekazka = (s = 0) => 190 + (s % 5) * 18;
const m5 = (d) => Math.max(5, Math.round(d / 5) * 5);
/** druhý hráč: koľko metrov je z prvého vozňa k miestu vykládky (vzdušnou čiarou, koľaj medzi halami je skoro rovná) */
export const metre = (net, voz) => { const w = voz[voz.length - 1]; if (!w) return 1e9; const p = w.G.position; return Math.hypot(net.X(CIEL.lon) - p.x, net.Z(CIEL.lat) - p.z) - w.z.len / 2; };
/** úloha sa pridá k misiám vysielačky (src/radio-misie.js), miesto má pevné ako priecestie vo Svite */
export function pridajPuchov(P) {
  const kP = P.kPrameni;
  P.kPrameni = function (k) {
    if (k !== 'puhlas') return kP.call(this, k); const { net, trat } = this.h, c = net.edges[CIEL.e] && trat.h.celo(1); if (!c || !c.l) return null;
    for (const q of net.ahead(c.l, 1, 2600)) { const d = (CIEL.s - q.from) * q.sign; if (q.e === CIEL.e && d >= 0 && d <= q.len + 0.01) return { e: CIEL.e, s: CIEL.s, sm: q.sign, d: q.d0 + d }; } return null;
  };
  P.z_puhlas = function () {
    const L = this.kPrameni('puhlas'); if (!L || L.d < 320) return null; const { net } = this.h, kto = HLAS.meno || 'Posunovač'; HLAS.n = 0;
    return { ...L, a: net.at(L.e, L.s, {}), y: net.y(L.e, L.s), ob: prekazka(HLAS.s), hl: '', kto, sk: 1, tHl: this.T, t: `Vozne tlačíš pred sebou a dopredu nevidíš. ${HLAS.meno ? `${kto} stojí` : 'Posunovač stojí'} na prvom vozni a hlási ti metre. Choď najviac ${LIM} km/h a na slovo Stoj hneď zastav.` };
  };
  P.s_puhlas = function (s) { // vysokozdvižný vozík s paletou na koľaji
    const b = new Builder(); b.box(0, 0.75, 0, 1.15, 0.8, 2.0, 0xe0a21c).box(0, 1.45, 0.75, 1.1, 0.6, 0.5, 0x2c2f33).box(0, 2.2, 0.1, 1.1, 0.07, 1.3, 0x2c2f33).box(0, 0.75, -1.9, 1.1, 0.95, 1.1, 0x1c1d1f); for (const x of [-0.45, 0.45]) { b.box(x, 1.4, -1.1, 0.09, 2.6, 0.1, 0x3a3d42).box(x, 1.8, 0.65, 0.06, 0.8, 0.06, 0x2c2f33); for (const z of [-0.7, 0.7]) b.cyl ? b.cyl(x * 1.2, 0.3, z, 0.3, 0.2, 0x17181a) : b.box(x * 1.2, 0.3, z, 0.2, 0.6, 0.6, 0x17181a); }
    const G = (s.G = new THREE.Group()), M = new THREE.Mesh(b.build(), new THREE.MeshLambertMaterial({ vertexColors: true })); M.castShadow = true; G.add(M); this.h.scene.add(G); s.o = 0; this.vozik(s);
  };
  P.vozik = function (s) { const [x, z] = this.bod(s, -(s.ob - VOZIK), s.o), tx = s.a.tx * s.sm, tz = s.a.tz * s.sm; s.G.position.set(x, s.y + 0.12, z); s.G.rotation.y = Math.atan2(tz, -tx); };
  const povedz = (P, s, t, r = t) => { s.hl = t; s.tHl = P.T; P.h.radio(s.kto, r); };
  P.k_puhlas = function (s, dt, v, d) {
    const K = (a, b) => (dotyk ? b : a), h2 = HLAS.meno, nova = HLAS.n !== s.n0 ? HLAS.n : 0; s.n0 = HLAS.n; if (h2) s.kto = h2; s.skry = h2 ? 1 : 0; s.stoj = 0;
    if (s.f !== 2 && s.G && s.f !== 1) this.vozik(s);
    if (!s.f) {
      if (d <= s.ob || nova === STOJ) { if (d > s.ob + 60 && nova === STOJ) { s.stoj = 0; povedz(this, s, 'Falošný poplach, tlač ďalej.'); return; } s.tO = s.tO ?? this.T; if (!h2 || nova === STOJ || this.T - s.tO > 5) { s.f = 1; povedz(this, s, 'Stoj! Cez koľaj ide vozík.', 'Stoj! Stoj! Cez koľaj ide vysokozdvižný vozík!'); this.h.snd.beep(300, 0.35); } }
      else if (h2 && nova && nova < STOJ) povedz(this, s, `${m5(d)} metrov.`); else if (!h2 || this.T - s.tHl > TICHO) { const i = HLASI.findIndex((x) => d <= x && d > x - 25 && x !== s.i); if (i >= 0) { s.i = HLASI[i]; s.kto = h2 ? 'Posunovač' : s.kto; povedz(this, s, `${m5(d)} metrov.`); } }
    }
    if (s.f === 1) {
      s.stoj = 1; s.txt = v > 0.05 ? `Stoj! Cez koľaj ide vozík. Zastav${K(' (S)', ' pákou Brzda')}!` : 'Stoj a počkaj, kým vozík odíde.'; if (d < s.ob - VOZIK + 8) { if (s.G) s.G.visible = false; return this.hotovo(false, 'Vlak nezastavil včas. Vodič vozíka odskočil, paletu pneumatík pozbierajú.'); }
      if (v < 0.05) { s.g = (s.g || 0) + dt; s.o = Math.min(9, (s.o || 0) + dt * 1.6); if (s.G) this.vozik(s); if (nova === VOLNO && s.g > 4 || s.g > CAKA + (h2 ? 8 : 0)) { s.f = 2; s.stoj = 0; povedz(this, s, 'Voľno, tlač ďalej.', 'Koľaj je voľná, tlač ďalej.'); if (s.G) s.G.visible = false; } } return;
    }
    if (s.f === 2) { if (h2 && nova && nova < STOJ) povedz(this, s, `${m5(d)} metrov.`); else if ((!h2 || this.T - s.tHl > TICHO)) { const x = HLASI.find((y) => d <= y && d > y - 25 && y !== s.i); if (x) { s.i = x; povedz(this, s, `${m5(d)} metrov.`); } } }
    if (v * 3.6 > LIM + 4 && d < 700 && this.rychlo(s, dt, LIM, 'Vozne medzi halami išli prirýchlo. Človek na prvom vozni sa ledva držal.')) return;
    s.txt = `${s.hl ? `${s.kto} hlási: ${s.hl} ` : `${s.kto} sa ozve z prvého vozňa. `}Tlač najviac ${LIM} km/h.`; if (d < KON) this.hotovo(true, s.f ? 'Vozne sú medzi halami a nikomu sa nič nestalo. Posledné metre choď krokom.' : 'Vozne sú medzi halami. Posledné metre choď krokom.');
  };
}
