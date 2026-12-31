// Misie do dvoch areálov pri stanici Veľké Kostoľany (data/misie-vkostolany.json): rozdelenie vlaku po troch vozňoch, prejazd staníc v určenej minúte a nahrávanie zvukov vlaku pre rozhlas.
// Úlohy sa pridávajú k misiám vysielačky (src/radio-misie.js). Miesta na vlečkách sú v src/mondi.js (RETAZ), prácu druhého hráča má src/vkostolany-ulohy.js.
const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m'), dve = (n) => String(n).padStart(2, '0');
/** kde vlak stojí pri práci druhého hráča a najmenej koľko sekúnd to trvá */
const STOJ = { vkot1: -127, vkot2: -128, vkot3: -118 }, STOJ_S = 18;
/** šifra: ako ďaleko má byť stanica, rýchlosť, s ktorou sa ráta, v m/s, a rezerva v sekundách */
export const SIFRA = { od: 2500, naj: 1500, v: 17, rez: 45 };
/** nahrávanie: pokusy, metre medzi nimi; trúbenie do s sekúnd, výbeh: rýchlosť v km/h a dĺžka v metroch, zastavenie: najvyšší stupeň brzdy */
export const NAHRAJ = { pokusy: 3, medzi: 500, s: 6, v: 40, dl: 500, brzda: 3 };
export const cas = (s) => { const x = ((Math.floor(s) % 86400) + 86400) % 86400; return `${dve(Math.floor(x / 3600))}:${dve(Math.floor(x / 60) % 60)}`; };
/** minúta prejazdu (v sekundách od polnoci, začiatok minúty) pre stanicu vzdialenú d metrov */
export const cielMinuta = (t, d, v = SIFRA.v) => (Math.floor((t + d / v + SIFRA.rez) / 60) + 1) * 60;

export function pridajVkostolany(P) {
  // ------------------------------------------------------------ Po troch k rampe: vlak stojí na mieste z rozpisu, druhý hráč pracuje
  const kP = P.kPrameni;
  P.kPrameni = function (k) {
    if (!STOJ[k]) return kP.call(this, k); const c = this.h.rozpis && this.h.rozpis(), b = c && c.i > 0 && c.body[c.i - 1]; return b && b.st === STOJ[k] && Math.abs(this.h.S.v) < 0.05 ? { d: 0 } : null;
  };
  const TX = { vkot1: ['Sme za stanicou. Vozmajster otvorí dvere a podľa farby banánov určí, ktoré vozne pôjdu k rampe prvé. Zatiaľ stojte.', 'Stoj, vozmajster určuje poradie podľa farby banánov.', 'Najzrelšie sú hneď za rušňom. Zadné trojice cestou odstavíte.'],
    vkot2: ['Tu ostanú prvé tri vozne. Stojte, vozmajster ich odpojí a prehodí výhybku.', 'Stoj, vozmajster je medzi vozňami. Odpája posledné tri.', 'Tri vozne stoja a sú zabrzdené. Môžete ísť, výhybka je prehodená.'],
    vkot3: ['Tu odstavíme ďalšie tri vozne. Stojte, kým ich vozmajster neodpojí.', 'Stoj, vozmajster je medzi vozňami. Odpája ďalšie tri.', 'Ostali tri najzrelšie vozne. Zatlačte ich k rampe.'] };
  for (const k of Object.keys(STOJ)) {
    P['z_' + k] = function () { return this.kPrameni(k) ? { d: 0, cis: 0, stoji: 1, bezD: 1, t: TX[k][0] } : null; };
    P['k_' + k] = function (s, dt, v) {
      if (v > 0.5) return this.hotovo(false, k === 'vkot1' ? 'Vlak odišiel skôr, než vozmajster pozrel všetky vozne. Poradie určia až pri rampe.' : 'Vlak sa pohol, kým bol vozmajster pri vozňoch. Vozne ostali pripojené.');
      s.cis += dt; const caka = !!(this.h.pomoc && this.h.pomoc()); s.pod = Math.min(caka ? 0.95 : 1, s.cis / STOJ_S); s.txt = TX[k][1]; if (s.cis < STOJ_S || caka) return;
      if (k !== 'vkot1' && this.h.odves) { const n = this.h.vlak().voz.length; this.h.odves(k === 'vkot2' ? n - Math.floor(n / 3) : Math.ceil(n / 2)); } this.hotovo(true, TX[k][2]);
    };
  }
  // ------------------------------------------------------------ Minúta je šifra
  const teraz = (h) => (h.presne || h.hod)() * 3600; /* hod() sa obnovuje len raz za 40 s */
  for (const i of [1, 2, 3]) {
    P['z_vkom' + i] = function () {
      const { trat, S, I } = this.h, L = this.h.pred().filter((q) => q.d + 400 < trat.h.koniec() && q.st !== this.vkoSt), x = L.find((q) => q.d > SIFRA.od) || L.filter((q) => q.d > SIFRA.naj).pop(); if (!x) return null; const v = Math.min(SIFRA.v, Math.max(8, (I.lim || 80) / 3.6 * 0.8)), m = cielMinuta(teraz(this.h) + (Math.abs(S.v) < 8 ? 40 : 0), x.d, v), n = this.h.net.stations[x.st].name; this.vkoSt = x.st;
      return { d: x.d, st: x.st, n, m, kriz0: this.h.kriz ? this.h.kriz() : 0, nav: {}, t: `${['Prvé číslo šifry', 'Druhé číslo šifry', 'Posledné číslo šifry'][i - 1]} je ${cas(m).slice(3)}. Stanicou ${n} prejdite v čase ${cas(m)}, ani o minútu skôr, ani neskôr.` };
    };
    P['k_vkom' + i] = function (s) {
      const now = teraz(this.h); if (this.h.kriz && this.h.kriz() > s.kriz0 + 5000) return this.hotovo(null, 'Vlak čakal na protiidúci vlak a čas sa nedal dodržať. Toto číslo pošle niekto iný.');
      if (this.T - (s.tp ?? -9) > 0.2) { s.tp = this.T; const q = this.h.pred().find((x) => x.st === s.st); if (q) { s.d = q.d; s.nie = 0; } else if (s.d < 80 || s.d - (this.h.S.dist - (s.sd ?? this.h.S.dist)) < 0) s.pre = 1; else if (++s.nie > 60) return this.hotovo(null, `Vlak ide inou cestou, stanicou ${s.n} neprejde.`); if (q) s.sd = this.h.S.dist; }
      const zost = s.m - now; s.pod = undefined;
      if (s.pre) return zost > 0 ? this.hotovo(false, `Stanicou ${s.n} si prešiel už o ${cas(now)}, malo to byť o ${cas(s.m)}. Agent si zapísal zlé číslo.`) : this.hotovo(true, `Vlak prešiel stanicou ${s.n} presne o ${cas(s.m)}. Agent si zapísal číslo ${cas(s.m).slice(3)}.`);
      if (zost < -60) return this.hotovo(false, `Je ${cas(now)} a vlak ešte neprešiel stanicou ${s.n}. Agent čakal na čas ${cas(s.m)} a nezapísal si nič.`);
      const lim = Math.round(this.h.I.lim || 80), kmh = Math.round(Math.max(0, s.d) / Math.max(5, zost + 30) * 3.6 / 5) * 5, rada = zost < 0 ? 'Teraz je tá minúta, prejdi stanicou!' : kmh > lim ? 'Pridaj, koľko trať dovolí.' : kmh < 10 ? 'Spomaľ takmer do zastavenia.' : `Drž asi ${kmh} km/h.`;
      s.txt = `Stanicou ${s.n} prejdi o ${cas(s.m)}. Teraz je ${cas(now)}:${dve(Math.floor(now) % 60)}, stanica je o ${kde(s.d)}. ${rada}`;
    };
  }
  // ------------------------------------------------------------ Ticho, nahrávame
  const RED = 'Redaktor', C = ['Prvý', 'Druhý', 'Tretí'];
  const zla = function (s, co, koniec) { s.pok++; if (s.pok >= NAHRAJ.pokusy) return this.hotovo(false, koniec); s.f = 0; s.x = this.h.S.dist; s.tf = 0; this.h.radio(RED, `${co} ${C[s.pok]} pokus bude na ďalšom úseku.`); };
  const mozne = (o, m) => o.h.trat.h.koniec() > m;
  P.z_vkon1 = function () { return mozne(this, 2200) ? { d: 0, pok: 0, f: 0, x: 0, nav: {}, t: 'Začneme húkačkou. Kým nedám znamenie, ani hlások. Na znamenie hneď zatrúbte.' } : null; };
  P.k_vkon1 = function (s) {
    const ide = this.h.S.dist - (s.x || s.D0); if (!s.f) { s.teraz = 0; s.txt = s.pok ? `Záznam sa nepodaril. O chvíľu to skúsime znova, je to ${C[s.pok].toLowerCase()} pokus.` : 'Redaktor pripravuje mikrofón. Ešte netrúb.'; if (ide < (s.pok ? NAHRAJ.medzi : 200)) return; s.f = 1; s.tf = this.T; s.po = 7 + Math.random() * 9; this.h.radio(RED, 'Ticho, nahrávame!'); return; }
    const t = this.T - s.tf; if (s.f === 1) { s.txt = 'Nahráva sa ticho pred znamením. Netrúb, čakaj na redaktora.'; if (s.zahukal) return zla.call(this, s, 'Priskoro, ešte som nedal znamenie.', 'Tri razy zaznelo trúbenie v nesprávnej chvíli. Redaktor použije zvuk z archívu.'); if (t > s.po) { s.f = 2; s.tf = this.T; s.teraz = 1; this.h.radio(RED, 'Teraz!'); } return; }
    s.txt = 'Teraz zatrúb!'; if (s.zahukal) { s.teraz = 0; return this.hotovo(true, 'Krásne, nieslo sa to až k lesu. Húkačku máme.'); } if (t > NAHRAJ.s) zla.call(this, s, 'Neskoro, na páske je len ticho.', 'Tri razy ostalo na páske ticho. Redaktor použije zvuk z archívu.');
  };
  P.z_vkon2 = function () { return mozne(this, 3000) ? { d: 0, pok: 0, f: 0, x: 0, nav: {}, t: `Teraz chcem počuť len kolesá na koľajniciach. Rozbehnite sa aspoň na ${NAHRAJ.v} km/h. Na znamenie dajte ťah na nulu a nebrzdite.` } : null; };
  P.k_vkon2 = function (s, dt, v) {
    const { S, I } = this.h, k = v * 3.6, ide = S.dist - (s.x || s.D0), chce = Math.min(NAHRAJ.v, (I.lim || 80) - 5); s.pod = undefined;
    if (!s.f) { s.txt = k < chce ? `Rozbehni sa aspoň na ${Math.round(chce)} km/h.` : 'Drž rýchlosť, redaktor pripravuje mikrofón.'; if (ide < (s.pok ? NAHRAJ.medzi : 200) || k < chce) return; s.f = 1; s.tf = this.T; this.h.radio(RED, 'Motor potichu. O chvíľu nahrávame.'); return; }
    if (s.f === 1) { const t = this.T - s.tf; s.txt = `Daj ťah na nulu a nebrzdi. Nahrávanie začne o ${Math.max(1, Math.ceil(9 - t))} s.`; if (t > 9) { s.f = 2; s.x = S.dist; s.zl = 0; this.h.radio(RED, 'Ticho, nahrávame!'); } return; }
    const d = S.dist - s.x, co = S.power > 0 ? 'Na páske je motor.' : S.brake > 0 || S.emerg ? 'Na páske škrípu brzdy.' : k < 5 ? 'Vlak skoro zastal a kolesá nepočuť.' : ''; s.pod = Math.min(1, d / NAHRAJ.dl); s.txt = co ? 'Motor aj brzdy musia byť ticho!' : `Nahráva sa. Nechaj vlak voľne bežať, ešte ${kde(NAHRAJ.dl - d)}.`;
    s.zl = co ? s.zl + dt : 0; if (s.zl > 1.5) { s.pod = undefined; return zla.call(this, s, co, 'Tri razy bolo na páske počuť viac než kolesá. Redaktor použije zvuk z archívu.'); } if (d >= NAHRAJ.dl) this.hotovo(true, 'Ta-dam, ta-dam, ta-dam. Presne toto som chcel.');
  };
  P.z_vkon3 = function () { return mozne(this, 3500) ? { d: 0, pok: 0, f: 0, x: 0, max: 0, nav: {}, t: `Ostáva zastavenie. Keď poviem, zastavte tak, aby sa brzdy neozvali: najviac ${NAHRAJ.brzda}. stupeň brzdy a žiadna rýchlobrzda.` } : null; };
  P.k_vkon3 = function (s, dt, v) {
    const { S } = this.h, k = v * 3.6, ide = S.dist - (s.x || s.D0); if (!s.f) { s.txt = k < 25 ? 'Rozbehni sa aspoň na 25 km/h, potom začneme.' : 'Choď ďalej, redaktor povie, kedy zastaviť.'; if (ide < (s.pok ? NAHRAJ.medzi : 300) || k < 25) return; s.f = 1; s.max = 0; this.h.radio(RED, 'Ticho, nahrávame! Zastavte, ale potichu.'); return; }
    s.max = Math.max(s.max, S.brake); if (S.emerg || s.max > NAHRAJ.brzda) return zla.call(this, s, 'Brzdy zaškrípali.', 'Brzdy zaškrípali aj na tretí raz. Poslucháči si budú myslieť, že zastavujeme naozaj rýchlo.');
    if (v < 0.05) return this.hotovo(true, 'Ticho ako v štúdiu. Máme všetko, môžeme ísť do cieľa.'); s.txt = `Daj ťah na nulu a zastav, brzda najviac na ${NAHRAJ.brzda}. stupeň. Teraz je na ${Math.round(S.brake)}.`;
  };
}
