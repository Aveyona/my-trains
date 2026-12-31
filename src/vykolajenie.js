// Vykoľajenie v zákrute: elektráreň na úzkych koľajach je vysoká a ľahká, v ostrom oblúku sa pri vysokej rýchlosti prevráti. Po prestavbe na bežné koľaje neplatí.
// Hranica vychádza z polomeru oblúka a z rozchodu. Výška ťažiska a rezerva sú odhad. Pri povolenej rýchlosti trate (15 až 40 km/h podľa oblúkov, tools/uzke-rychlosti.mjs) sa vlak nikdy nevykoľají.
import { typ } from './moje.js';

const G = 9.81, TAZISKO = 1.15, KROK = 4, OKNO = 3; // m; smer koľaje sa porovnáva o 12 m pred a za miestom
/** bočné zrýchlenie, pri ktorom by sa vozidlo prevrátilo samo od seba (m/s²): polovica vzdialenosti koľajníc ku výške ťažiska */
export const prevrat = (rz) => G * (rz / 2000 + 0.025) / TAZISKO;
/** pohodlne bezpečné zrýchlenie a hranica vykoľajenia: nerovná koľaj a rozkolísaná búda uberú z teoretickej hodnoty asi dve tretiny */
export const bezpecne = (rz) => prevrat(rz) * 0.19, hranica = (rz) => prevrat(rz) * 0.35;
/** rýchlosť v km/h, pri ktorej je v oblúku s krivosťou k (1/m) bočné zrýchlenie a */
export const kmh = (a, k) => Math.sqrt(a / Math.max(1e-6, Math.abs(k))) * 3.6;
/** týka sa to tohto vozidla? */
export const hrozi = (m, spec) => typ(String(m.zaklad || m.id)) === 'elektraren' && spec.rozchod > 0 && spec.rozchod < 1435;

/** krivosť koľaje pred miestom loc v smere sm (±1 podľa loc.d), každé 4 m: [[vzdialenosť, krivosť], …]; plus = stred oblúka je vpravo pri pohľade v smere sm */
export function krivost(net, loc, sm, dlzka) {
  const T = [], zber = (s, max, zn) => {
    const U = net.ahead(loc, s, max + KROK), o = []; let i = 0;
    for (let d = zn < 0 ? KROK : 0; d <= max; d += KROK) { while (i < U.length && d > U[i].d0 + U[i].len) i++; const u = U[i]; if (!u) break; const p = net.at(u.e, u.from + u.sign * (d - u.d0)), z = u.sign * zn; o.push([p.tx * z, p.tz * z]); } return o;
  };
  const vzad = zber(-sm, OKNO * KROK, -1).reverse(), n0 = vzad.length; T.push(...vzad, ...zber(sm, dlzka + OKNO * KROK, 1)); const o = [];
  for (let i = n0; i < T.length; i++) { const a = T[Math.max(0, i - OKNO)], b = T[Math.min(T.length - 1, i + OKNO)], n = Math.min(T.length - 1, i + OKNO) - Math.max(0, i - OKNO); if (n < OKNO || (i - n0) * KROK > dlzka) break; o.push([(i - n0) * KROK, Math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1]) / (n * KROK)]); }
  return o;
}

export class Vykolajenie {
  /** h = { S, net, snd, jazda, toast(text, trieda), model(), spec(), smie() = vlak vedie hráč a nič iné, padni(von, v) } */
  constructor(h) { this.h = h; this.nova(); }
  nova() { this.a = 0; this.k = 0; this.nk = 0; this.cas = 0; this.tm = 0; this.pred = null; this.zle = 0; this.tT = -99; this.t = 0; this.tP = 0; this.h.S.naklon = 0; }
  /** po každom kroku fyziky; vráti true, keď sa vlak práve vykoľajil */
  krok(dt) {
    const { S, net } = this.h, sp = this.h.spec(); this.t += dt; if (!hrozi(this.h.model(), sp) || !this.h.smie() || S.front.e === undefined) { if (this.nk || this.zle || this.pred) this.nova(); return false; }
    const v = Math.abs(S.v), rz = sp.rozchod, aB = bezpecne(rz), aH = hranica(rz), sm = (Math.sign(S.v) || 1) * (S.flip || 1);
    if ((this.tm -= dt) <= 0) {
      this.tm = 0.15; const D = Math.min(160, 20 + v * 9), K = v > 1.5 ? krivost(net, S.front, sm, D) : []; this.k = K.length ? K[0][1] * sm : 0; this.pred = null; // k: plus = stred oblúka je vpravo od čela vlaku
      for (const [d, k] of K) { const vb = Math.sqrt(aB / Math.max(1e-6, Math.abs(k))); if (vb >= v) continue; if (d < v * 3 + (v * v - vb * vb) / 0.9) { if (!this.pred || vb < this.pred.v) this.pred = { d: this.pred ? this.pred.d : d, v: vb }; } }
    }
    this.a = v * v * this.k; const a = Math.abs(this.a), p = Math.min(1, a / aH); this.zle = a > aB ? 1 : 0;
    const c = p < 0.25 ? 0 : Math.sign(this.a) * 0.16 * p * p; this.nk += (c - this.nk) * Math.min(1, dt * 2.5); S.naklon = this.nk; // búda sa kláti von z oblúka
    if (this.zle) { const s = (a - aB) / (aH - aB); if ((this.tP -= dt) < 0) { this.tP = 0.16 + Math.random() * 0.2; this.h.jazda.naraz('bok', (Math.random() - 0.5) * 0.09 * (0.4 + s)); this.h.jazda.naraz('zvis', -0.05 * s); this.h.snd.hit(0.08 + 0.2 * Math.min(1, s), 60 + Math.random() * 50); } }
    this.h.snd.okolesnik(this.zle ? Math.min(1, 0.35 + (a - aB) / (aH - aB)) : 0, v);
    if ((this.zle || this.pred) && this.t - this.tT > 9) { this.tT = this.t; this.h.toast(this.zle ? '<b>Vlak sa v zákrute nakláňa!</b> Spomaľ, inak sa vykoľají.' : `<b>Pozor, zákruta.</b> Spomaľ aspoň na ${this.rychlost()} km/h.`, 'bad'); this.h.snd.beep(880, 0.2); }
    this.cas = a > aH ? this.cas + dt : Math.max(0, this.cas - dt * 2); if (this.cas < 0.6) return false;
    const von = -Math.sign(this.a); this.nova(); this.h.snd.okolesnik(0, 0); this.h.padni(von, v); return true;
  }
  /** na koľko km/h treba spomaliť, zaokrúhlené nadol na päť */
  rychlost() { const { S, net } = this.h, k = Math.abs(this.k), a = bezpecne(this.h.spec().rozchod), v = Math.min(this.pred ? this.pred.v * 3.6 : 999, k > 1e-5 ? kmh(a, k) : 999); return Math.max(10, Math.floor(v / 5) * 5); }
  /** pre riadok „Teraz“: { v, tu } alebo null */
  get vystraha() { return this.zle || this.pred ? { v: this.rychlost(), tu: !!this.zle } : null; }
}
