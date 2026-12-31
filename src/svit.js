// Misie do továrne Chemosvit vo Svite (data/misie-svit.json): priecestie vlečky s cestou I/18. Poloha je zo siete koľají (assets/siet, koľaj 16603), miesta zastavenia v areáli sú v src/mondi.js.
/** koľaj vlečky zo stanice a metre na nej, kde ju križuje hlavná cesta */
const PRIEC = { e: 16603, s: 241 }, POMALY = 10, OD = 400;
const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m');
/** úloha sa pridá k misiám vysielačky (src/radio-misie.js), miesto má pevné ako voda v tuneli */
export function pridajSvit(P) {
  const kP = P.kPrameni;
  P.kPrameni = function (k) {
    if (k !== 'svpriec') return kP.call(this, k); const { net, trat } = this.h, c = net.edges[PRIEC.e] && trat.h.celo(1); if (!c || !c.l) return null;
    for (const q of net.ahead(c.l, 1, 2600)) { const d = (PRIEC.s - q.from) * q.sign; if (q.e === PRIEC.e && d >= 0 && d <= q.len + 0.01) return { ...PRIEC, sm: q.sign, d: q.d0 + d }; } return null;
  };
  P.z_svpriec = function () { const L = this.kPrameni('svpriec'); if (!L || L.d < 60) return null; const { net } = this.h; return { ...L, a: net.at(L.e, L.s, {}), y: net.y(L.e, L.s), t: `O ${kde(L.d)} vlečka križuje hlavnú cestu. Vodiči si odvykli, že tu chodí vlak. Choďte najviac ${POMALY} km/h a pred cestou zatrúbte.` }; };
  P.k_svpriec = function (s, dt, v, d) {
    const L = this.h.dlzka() + 8; if (d < OD && d > -8 && s.zahukal) s.ok = 1; if (d < 120 && this.rychlo(s, dt, POMALY, 'Cez cestu si išiel príliš rýchlo. Vodiči ťa zbadali na poslednú chvíľu.')) return;
    if (d < -8 && !s.ok) return this.hotovo(false, 'Cez hlavnú cestu si prešiel bez zatrúbenia. Našťastie nikto nešiel.'); if (d < 0) s.pod = Math.min(1, -d / L);
    s.txt = v * 3.6 > POMALY + 3 && d < 250 ? `Spomaľ, cez cestu choď najviac ${POMALY} km/h!` : d > OD ? `Hlavná cesta je o ${kde(d)}.` : !s.ok ? 'Teraz zatrúb, blíži sa hlavná cesta!' : d > 0 ? `Vodiči ťa počujú. Cesta je o ${kde(d)}, choď najviac ${POMALY} km/h.` : `Ešte ${kde(L + d)}, kým vlak cestu uvoľní.`;
    if (d < -L) this.hotovo(true, 'Celý vlak je za cestou a autá sa znova pohli. Ďakujeme za zatrúbenie.');
  };
}
