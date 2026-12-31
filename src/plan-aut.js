// Spoločný plán áut: všetci hráči vidia na tom istom mieste tie isté autá bez toho, aby si o nich čokoľvek posielali.
// Z čísla cesty v mape a zo spoločného času servera sa vypočíta, kde a kedy auto vyrazí, aké je a kadiaľ pôjde. Kto príde neskôr, dopočíta si, kde je práve teraz.
import { DRUHY } from './vozidla.js';

const mix = (h, v) => { h = Math.imul(h ^ (v | 0), 0x9E3779B1); h ^= h >>> 15; h = Math.imul(h, 0x85EBCA77); return h ^ (h >>> 13); };
/** číslo z celých čísel, u každého hráča rovnaké */
export const cislo = (...a) => { let h = 0x2545F491; for (const v of a) h = mix(h, v); return (h ^ (h >>> 16)) | 0; };
/** „náhoda“ 0 až 1 z celých čísel, u každého hráča rovnaká */
export const nah = (...a) => (cislo(...a) >>> 0) / 4294967296;
/** číslo miesta na mape, nezávislé od miestneho počiatku súradníc hráča (štvorec asi 11 m) */
export const miesto = (net, x, z) => cislo(Math.round((net.raw.lon + x / net.raw.kx) * 1e4), Math.round((net.raw.lat - z / net.raw.ky) * 1e4));

const P = 100, DALEKO = 500, NECH = 550; // s, jazda podľa plánu; m, kde sa auto smie objaviť a zmiznúť
const M = 360, MJ = 280, MH = 3e-5; // raz za M sekúnd môže niekde vyraziť zásahové vozidlo, jazdí MJ sekúnd
export const HUST = 1.4 / 260;
/** podiel zaokrúhlený nadol na stupne po pätine: malý rozdiel v načítanom okolí nezmení, koho hráči vidia */
export const stupne = (p) => (p >= 1 ? 1 : 0.8 ** Math.ceil(Math.log(Math.max(1e-6, p)) / Math.log(0.8) - 1e-9));

/** retazec na číslo */
export const zRetazca = (t) => { let h = 7; for (let i = 0; i < t.length; i++) h = Math.imul(h, 31) + t.charCodeAt(i) | 0; return h; };
/** rad „náhod“ z jedného čísla, u každého hráča rovnaký */
export const rad = (h) => { let i = 0; return () => nah(h, ++i); };

/** ulice, na ktorých smetiari zbierajú odpad */
export const uliceZberu = (l) => l.k[0] > 8 && l.k[0] < 14;
/** zber je na každej ulici raz za dva týždne (deň podľa čísla ulice), inak by nádoby stáli každý deň všade. ZBER.vzdy = každý deň, na skúšky */
/** dátum a hodiny na Slovensku v čase t (s) ako bežný Date (platia getDay, getDate, getMonth, getHours): kto hrá z inej krajiny, vidí ten istý deň ako ostatní */
let skK = NaN, skR = 0; const skF = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Bratislava', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' });
export const skDatum = (t = Date.now() / 1000) => { const k = Math.floor(t / 900); if (k !== skK) { skK = k; const p = Object.fromEntries(skF.formatToParts(new Date(k * 9e5)).map((q) => [q.type, +q.value])); skR = new Date(p.year, p.month - 1, p.day, p.hour, p.minute) - k * 9e5; } return new Date(t * 1000 + skR); };
export const ZBER = { den: 0, vzdy: false };
const denZberu = (t) => { const d = skDatum(t), n = Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) + 3, w = n % 7; return w > 4 ? -1 : (Math.floor(n / 7) % 2) * 5 + w; }; // 0–9 = pracovný deň v dvojtýždni, pondelok 0
export const zber = (l) => uliceZberu(l) && (ZBER.vzdy || (nah(l.kl, 62) * 10 | 0) === ZBER.den);

export class PlanAut {
  /** o = miery plánu: P = ako dlho sa ide podľa plánu (s), DALEKO a NECH = kde sa smie objaviť a zmiznúť (m), hust(l) = koľko ich je na ceste, diel(l) = podiel, ktorý sa z nich ukáže (smie závisieť len od mapy a kvality), v(q, l) = rýchlosť; bez o sú to autá */
  constructor(pr, o) { this.pr = pr; this.o = { P, DALEKO, NECH, maj: 1, volno: 14, diel: () => 1, hust: (l) => l.len * l.k[2] * HUST, v: PlanAut.rychlost, ...o }; this.reset(); }
  reset() { this.m = new Map(); this.tS = 0; this.t0 = 0; this.tl = 0; }
  /** hráč ubral počet v nastaveniach: z naplánovaných, ktoré ešte nevyrazili, ostane podiel k */
  uber(k) { for (const [id, q] of this.m) if (!q.st && !q.maj && nah(q.h, 91) >= k) this.m.delete(id); }
  /** spoločný čas v sekundách */
  cas() { return (Date.now() + (this.pr.posun ? this.pr.posun() : 0)) / 1000; }
  /** rýchlosť, s akou plán počíta */
  static rychlost(c, l) { return Math.min(DRUHY[c.k].v || 99, l.k[0] * c.f, c.maj ? 28 : 99, c.k === 17 && zber(l) ? 4 : 99) * 0.8; } // smetiari na uliciach stoja pri domoch
  update(cam, podiel) {
    const { pr } = this, t = this.cas(), L = pr.lines; ZBER.den = denZberu(t); if (!L.length) return; if (this.tl && Math.abs(t - this.tl) > 8) { this.reset(); pr.vycisti(); } this.tl = t; if (!this.t0) this.t0 = t;
    const prve = t - this.t0 < 10; if (Math.abs(t - this.tS) > 1) { this.tS = t; this.hladaj(t, podiel); }
    let n = prve ? 60 : 6; for (const [id, q] of this.m) { if (q.st) { if (t - q.t0 > this.o.P * 5) this.m.delete(id); continue; } if (q.dalsi > t) continue; if (n-- <= 0) break; this.skus(q, t, cam, prve); }
  }
  hladaj(t, podiel) {
    const { P, hust, maj, diel } = this.o, sl = Math.floor(t / M), id = 'M' + sl; let naj = null;
    for (const l of this.pr.lines) {
      const n = hust(l), kolko = n * podiel * diel(l); for (let j = 0; j < n + 1; j++) { const ph = nah(l.kl, j, 7) * P, e = Math.floor((t + ph) / P); for (let b = 0; b < 3; b++) { if (j + nah(l.kl, j, e - b) >= kolko) continue; const k = l.kl + ',' + j + ',' + (e - b); if (!this.m.has(k)) this.novy(k, l, cislo(l.kl, j, e - b, 3), (e - b) * P - ph); } }
      if (!maj || l.k[2] < 0.3) continue; const w = l.len * l.k[2]; if (w > 25) { const r = nah(l.kl, sl, 99) / w; if (r < MH && (!naj || r < naj.r)) naj = { r, l }; }
    }
    if (naj && !this.m.has(id)) { const h = cislo(naj.l.kl, sl, 5), u = nah(h, 1); this.novy(id, naj.l, h, sl * M + nah(sl, 4) * 60, u < 0.5 ? 13 : u < 0.8 ? 15 : 14); }
  }
  novy(id, l, h, t0, k) { this.m.set(id, { id, h, hn: 0, l, s: nah(h, 1) * l.len, d: (this.o.maj && l.f.o) || (nah(h, 2) < 0.5 ? 1 : -1), t0, tn: 0, st: 0, dalsi: 0, maj: k ? 1 : 0, zije: k ? MJ : this.o.P, ...this.pr.vlastnosti(l, h, k) }); }
  /** posunie auto po trase tam, kde má byť teraz, a ak je to ďaleko pred hráčom, pustí ho na cestu */
  skus(q, t, cam, prve) {
    const { pr } = this, { DALEKO, NECH, v: rych } = this.o, p = this._p || (this._p = {}), ciel = t - q.t0; q.dalsi = t + 1; if (ciel < 0) return; const kde = () => { pr.pt(q.l, q.s, p); return Math.hypot(p.x - cam.x, p.z - cam.z); }; let D = kde();
    for (let i = 0; i < 400; i++) { if (D > DALEKO) q.ok = 1; if (q.tn > q.zije && D > NECH) { q.st = 2; return; } if (q.tn >= ciel) break; const v = rych(q, q.l), z = q.d > 0 ? q.l.len - q.s : q.s, m = Math.min(z, 90, (ciel - q.tn) * v); q.s += q.d * m; q.tn += m / v + 0.001; if (z - m < 0.01) { const n = pr.dalsia(q); q.hn++; if (n) { q.l = n.q; q.s = n.s; q.d = n.d; } else if (this.o.maj && q.l.f.o) { q.st = 2; return; } else q.d = -q.d; } D = kde(); }
    if (ciel > this.o.P * 2.5 && !q.maj) { q.st = 2; return; } if (!q.ok || (!prve && D < DALEKO * 0.7) || !pr.inside(p.x, p.z) || pr.plno(p.x, p.z, this.o.volno) || (q.l.x || []).some((x) => Math.abs(x.s - q.s) < 18)) return;
    if (pr.predZavrenym && pr.predZavrenym(q, rych(q, q.l))) return; // tesne pred zatvoreným priecestím by už nezastavilo, objaví sa neskôr
    q.st = 1; pr.zPlanu(q);
  }
  /** auto z plánu o svojom oneskorení: po zdržaní trochu pridá, keď je napred, trochu uberie */
  tempo(c, dt, t) { const q = c.pl; c.tn += c.v * dt / PlanAut.rychlost(c, c.l); return Math.max(0.85, Math.min(1.18, 1 + (t - q.t0 - c.tn) * 0.03)); }
  /** doslúžilo a nikto ho už nevidí? */
  koniec(c, t, D) { return t - c.pl.t0 > c.pl.zije && D > this.o.NECH; }
}
