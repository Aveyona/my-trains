// Misie z cementárne v Ladciach (data/misie-ladce.json): falošný výpravca na vysielačke a znamenia lampášom na vlečke. Dopĺňa triedu RadioMisie (src/radio-misie.js).
// Údaje do kontrolných otázok sú skutočné, falošný výpravca je vymyslený. Lampáš dáva druhý hráč (src/karci.js), sám hráč ho dostáva od hry.
import * as THREE from 'three';
import { halo, lampaGeo } from './handlova.js';
import { LAMPAS, ZNAMENIA, splnil } from './ladce-ulohy.js';

/** brána areálu na vlečke od západného zhlavia, vozne idú pred rušňom */
const BRANA = { e: 7686, s: 90 }, DO = 30, CHOD = 12, POMALY = 6, REAKCIA = 14, ZVYK = 4;
/** kontrolné otázky: [otázka, pravdivá odpoveď, vymyslená odpoveď] */
export const OTAZKY = [
  ['Kedy sa cementáreň začala stavať?', '25. júna 1889.', 'Tuším na jar 1905.'], ['Kedy z nej vyšiel prvý cement?', '9. februára 1890.', 'Hneď po vojne, v lete 1919.'],
  ['Od ktorého roku sa tu robí hlinitanový cement?', 'Od roku 1932.', 'Od roku 1968, to vie predsa každý.'], ['Z ktorého lomu je vápenec?', 'Z lomu Butkov.', 'Z lomu niekde pri Bratislave.'],
];
const VYZVY = ['Tu výpravca. Hlavná koľaj je obsadená, odbočte na vedľajšiu pri starom sklade a zastavte tam.', 'Vlak s cementom, tu výpravca. Mením vám cestu, pôjdete na koľaj pri rampe a počkáte.', 'Tu výpravca. Plán sa zmenil, vlak odstavte na poslednej koľaji.'];
const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), svieti = new THREE.MeshBasicMaterial({ vertexColors: true }), nah = (l) => l[Math.random() * l.length | 0];
const kde = (d) => Math.max(0, Math.round(d / 10) * 10) + ' m';

export function pridajLadce(P) {
  // ------------------------------------------------------------ falošný výpravca: v jednej jazde volá raz pravý a raz falošný
  for (const i of [0, 1]) {
    P['z_ladvyp' + (i + 1)] = function () { if (this.h.trat.h.koniec() < 2500) return null; const p = i && this.ladP !== undefined ? !this.ladP : Math.random() < 0.5; let q = nah(OTAZKY); if (i && q === this.ladQ) q = OTAZKY[(OTAZKY.indexOf(q) + 1) % OTAZKY.length]; this.ladP = p; this.ladQ = q; return { pravy: p, q, f: 0, t: nah(VYZVY) }; };
    P['k_ladvyp' + (i + 1)] = function (s) {
      s.pod = s.f / 2; s.txt = s.f ? 'Pýtaš sa výpravcu na históriu cementárne. Počúvaj odpoveď.' : 'Ozval sa výpravca. Najprv si over, či je pravý.'; if (this.T - (s.tf || s.t0) < 6) return;
      if (!s.f) return this.pytaj('Výpravca', 'Potvrďte, že idete na vedľajšiu koľaj.', 'Overím si vás', 'Rozumiem, idem tam', 45, (o) => {
        if (o) return this.hotovo(false, o < 0 ? 'Neodpovedal si a hlas zmizol. Kto volal, sa už nezistí.' : s.pravy ? 'Tentoraz to bol pravý výpravca, no vôbec si si ho neoveril. Nabudúce to nemusí vyjsť.' : 'Bol to podvodník. Skutočný výpravca zrušil odbočku v poslednej chvíli.'); s.f = 1; s.tf = this.T; this.h.radio('Ty', s.q[0]); });
      this.pytaj('Výpravca', `Pýtaš sa: ${s.q[0]} Hlas odpovedá: ${s.q[s.pravy ? 1 : 2]}`, 'Verím mu', 'Je to podvodník', 60, (o) => {
        if (o < 0) return this.hotovo(false, 'Odpovedal si príliš neskoro, hlas zmizol.'); const dobre = (o === 0) === s.pravy; if (dobre) s.f = 2;
        this.hotovo(dobre, dobre ? (s.pravy ? 'Áno, som to ja. Dobre, že sa pýtate. Koľaj sa medzitým uvoľnila, choďte rovno.' : 'Hlas zmĺkol. Pravý výpravca ďakuje a posiela na slepú koľaj políciu. Choďte rovno.') : s.pravy ? 'Bol to pravý výpravca a teraz sa hnevá. Odpoveď bola správna.' : 'Odpoveď bola vymyslená. Skutočný výpravca zrušil odbočku v poslednej chvíli.');
      });
    };
  }
  // ------------------------------------------------------------ reč lampáša
  const kP = P.kPrameni;
  P.kPrameni = function (k) {
    if (k !== 'ladlamp') return kP.call(this, k); const { net, trat } = this.h, c = net.edges[BRANA.e] && trat.h.celo(1); if (!c || !c.l) return null;
    for (const q of net.ahead(c.l, 1, 2600)) { const d = (BRANA.s - q.from) * q.sign; if (q.e === BRANA.e && d >= 0 && d <= q.len + 0.01) return { ...BRANA, sm: q.sign, d: q.d0 + d }; } return null;
  };
  P.z_ladlamp = function () { const L = this.kPrameni('ladlamp'); if (!L || L.d < 40) return null; const { net } = this.h; return { ...L, i: 0, a: net.at(L.e, L.s, {}), y: net.y(L.e, L.s), t: `O ${kde(L.d)} je brána cementárne. Vysielačka tam nejde. Zastavte pred bránou, ďalej vás povedie lampáš.` }; };
  /** lampáš v ruke človeka, ktorý ide popri prvom vozni */
  P.lampas = function (s, z) {
    const { net, scene, ces, trat } = this.h, c = trat.h.celo(1), F = c && c.l && net.at(c.l.e, c.l.s, {}); if (!F) return; if (!s.G) { const [tel, pl] = lampaGeo(), h = halo(4, 0.8); h.position.y = -0.15; s.G = new THREE.Group(); s.G.add(new THREE.Mesh(tel, mat), new THREE.Mesh(pl, svieti), h); scene.add(s.G); }
    const tx = F.tx * c.l.d, tz = F.tz * c.l.d, x = F.x + tx * 9 - tz * 3.1, Z = F.z + tz * 9 + tx * 3.1, y = ces.zem(x, Z, net.y(c.l.e, c.l.s)), T = this.T, [u, v] = z === 'chod' ? [0, Math.sin(T * 4) * 0.75] : z === 'pomaly' ? [Math.sin(T * 2.6) * 0.85, 0] : z === 'stoj' ? [Math.cos(T * 6) * 0.7, Math.sin(T * 6) * 0.7] : [0, 0];
    if (!s.C) this.clovek(s, x, Z, y, { hore: 0xd8641a, dole: 0x23262b, ciapka: 0xe0b52a }); const m = s.C[0]; m.na(x, Z, y); m.a = Math.atan2(tx, tz); if (m.volny) m.cakaj(1e6, z ? 'mava' : 'volny', m.a); s.G.position.set(x - tz * u, y + 1.75 + v, Z + tx * u);
  };
  P.k_ladlamp = function (s, dt, v, d) {
    if (d < 700) this.lampas(s, s.stoji && s.i ? LAMPAS[s.i - 1][1] : ''); const kmh = v * 3.6;
    s.lim = CHOD; s.brzdi = 0; if (!s.stoji) { if (v < 0.05 && d < DO) { s.stoji = 1; s.tz = this.T; return; } if (d < -40) return this.hotovo(false, 'Bránou si prešiel bez zastavenia. Čata musela uskočiť a vozne pristaví ráno.'); s.txt = d < DO ? 'Zastav, stojíš pri bráne.' : `${v < 0.05 ? 'Pridaj ťah a tlač' : 'Tlač'} vozne k bráne, najviac ${CHOD} km/h. Je o ${kde(d)}, zastav pred ňou.`; return; }
    const h = this.h, pomaha = !!(h.pomoc && h.pomoc()), kp = pomaha && h.lampas ? h.lampas() : 0, z = s.i ? LAMPAS[s.i - 1] : null, ok = !z || (s.spl = s.spl || splnil(z[1], v)), t = this.T - s.tz; // s.i = koľké znamenie platí
    if (s.i < LAMPAS.length && (pomaha ? kp > s.i : ok && t > (z ? z[2] : ZVYK))) { s.i++; s.tz = this.T; s.spl = 0; s.zle = 0; s.dlho = 0; h.snd && h.snd.beep(740, 0.08); return; }
    s.pod = s.i / LAMPAS.length; if (!z) { s.brzdi = 1; s.txt = 'Pozeraj sa dopredu, kým lampáš nedá znamenie.'; return; } const [ako, co] = ZNAMENIA[z[1]];
    s.brzdi = z[1] === 'stoj'; if (s.brzdi) { if (v > 0.05 && t > REAKCIA) return this.hotovo(false, 'Lampáš ukazoval Stoj a vlak išiel ďalej. Vozík uskočil, ale vozne pristaví ráno.'); s.txt = `Lampáš sa hýbe ${ako}. ${co}!`; if (s.i === LAMPAS.length && v < 0.05 && !pomaha) return this.hotovo(true, 'Lampáš zhasol, výhybka je prehodená a cesta k hadiciam je voľná. Nikto nepovedal ani slovo.'); return; }
    const lim = s.lim = z[1] === 'pomaly' ? POMALY : CHOD; if (t > REAKCIA && this.rychlo(s, dt, lim, `Za lampášom si išiel rýchlejšie ako ${lim} km/h. Vozne pristaví ranná zmena.`)) return; s.txt = kmh > lim + 1 ? `Spomaľ na ${lim} km/h, lampáš nestíha!` : `Lampáš sa hýbe ${ako}. ${co}, najviac ${lim} km/h.`;
  };
}
