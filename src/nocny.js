// Nočný príplatok misie: hráč má v nastaveniach zapnutú noc a aspoň polovica jazdy vyjde na noc podľa slovenského času.
// O príplatku rozhoduje server podľa svojich hodín (includes/misie.php, MYTN_NOC), hra ho len vopred odhadne podľa cestovného času.
export const NOC = { od: 22, do: 6, nas: 1.4, podiel: 0.5 };
const H = 36e5, DEN = 24 * H, F = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Bratislava', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23' });
/** posun slovenského času oproti svetovému v ms */
const posun = (t) => { const p = Object.fromEntries(F.formatToParts(t).map((q) => [q.type, +q.value])); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(t / 1000) * 1000; };
/** koľko ms z času a až b pripadá na noc */
export function nocMs(a, b) { const p = posun(a); let s = 0; a += p; b += p; for (let d = Math.floor(a / DEN) - 1; d * DEN < b; d++) s += Math.max(0, Math.min(b, (d + 1) * DEN + NOC.do * H) - Math.max(a, d * DEN + NOC.od * H)); return s; }
export const jeNocna = (a, b) => b > a && nocMs(a, b) >= (b - a) * NOC.podiel;

/** metódy pre Online */
export const NOCNY = {
  nocZap() { return !!+this.h.store.get('noc', 1); },
  /** do požiadavky na prijatie aj dokončenie misie */
  nocApi() { return { noc: this.nocZap() ? 1 : 0 }; },
  /** odmena za jazdu od a do b aj s nočným príplatkom, ak naň vychádza */
  eurNoc(eur, a, b) { return this.nocZap() && jeNocna(a, b) ? Math.round(eur * NOC.nas) : eur; },
  casJazdy(c) { const m = c.misia; m.t0 = m.t0 || c.body[0].od; return [m.t0, c.body[c.body.length - 1].pr]; },
  nocText(a, b) { return this.nocZap() && jeNocna(a, b) ? ` s nočným príplatkom ${String(NOC.nas).replace('.', ',')}×` : ''; },
};
