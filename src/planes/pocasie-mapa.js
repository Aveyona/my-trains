// Počasie My Planes, ktoré správca nastavil v editore počasia: základ pre celé Slovensko a objekty na mape (stupáky, oblaky, vietor, zrážky).
// Samostatný modul bez väzby na mapu aj na Three.js: číta ho editor a rovnako ho má čítať let. Údaje dáva includes/planes-pocasie.php, rozsahy hodnôt musia byť rovnaké ako tam.
// Použitie v lete: const M = new MapaPocasia(d); M.up(lon, lat, m, zem, hod, cas) m/s hore; M.profil(lon, lat, hod, zaklad) pre triedu Vzduch; M.stav(lon, lat, hod) oblačnosť, dohľad, dážď, turbulencia.
import { OBLAKY_DRUHY, POCET_DRUHOV, druhOblaku, mnozstvo } from './oblaky-druhy.js';
import { stupPod } from './oblaky-let.js';
const med = (x, a, b) => Math.max(a, Math.min(b, x)), hl = (a, b, x) => { const k = med((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
export const ZAKLAD = { ter: [0, 200], od: [0, 24], do: [0, 24], obl: [0, 100], dno: [300, 4000], vid: [0.1, 60], dazd: [0, 100] };
export const HLADINY = [300, 1000, 2000, 3500]; // m n. m., pre každú smer a rýchlosť vetra
export const DRUHY = {
  stup: { r: [40, 800], w: [-6, 8], h: [400, 4500], cyk: [0, 60], kopa: [0, 1] },
  oblak: { q: [0, POCET_DRUHOV - 1], r: [200, 30000], dno: [200, 12000], vrch: [300, 14000], kr: [5, 100], mn: [0, 100] }, // q = druh zo src/planes/oblaky-druhy.js, kr = hustota, mn = množstvo v oblasti
  vietor: { r: [300, 60000], sm: [0, 359], v: [0, 30], turb: [0, 100] },
  zrazky: { r: [300, 60000], dazd: [0, 100], vid: [0.1, 60] },
  uprava: { r: [100, 20000], vr: [0, 4], h: [0, 255] }, // ručná oprava vlastností mapy: vr 0 = prehrievanie (h v % oproti lúke, najviac 200), 1 = ochota odtrhnúť stupák (h 0 až 255), 2 = povrch (h = id povrchu, 0 voda), 3 = nosnosť svahu (h v % zvislého prúdu vyrátaného z terénu, najviac 200), 4 = rotor (h v % vyrátaného rotora v závetrí, najviac 200); vr 3 a 4 uplatní opravVzduch(); platí celý deň, nemá od a do
};
export const OBLAKY = Array.from({ length: POCET_DRUHOV }, (_, q) => druhOblaku(q).n);
export const prazdne = () => ({ z: { rezim: 'skut', ter: 100, od: 10, do: 18, obl: 35, dno: 1800, vid: 40, dazd: 0, vie: [[180, 2], [180, 5], [190, 7], [200, 10]] }, o: [] });
/** metre od bodu objektu [východ, sever] */
export const metre = (u, lon, lat) => [(lon - u.p[0] / 1e7) * 111320 * Math.cos(lat * Math.PI / 180), (lat - u.p[1] / 1e7) * 111320];
const slozky = (sm, v) => ({ v: -v * Math.sin(sm * Math.PI / 180), s: -v * Math.cos(sm * Math.PI / 180) });
/** nakoľko objekt v danú hodinu platí, 0 až 1; polhodinový nábeh, od = do znamená celý deň, od > do cez polnoc */
export function platnost(u, hod) { if (u.sila !== undefined) return u.sila; /* objekt z predvoľby počasia, silu mení jej priebeh */ if (u.od === u.do || (u.od <= 0 && u.do >= 24)) return 1; const d = (u.do - u.od + 24) % 24 || 24, x = (((hod - u.od) % 24) + 24) % 24; return x > d ? 0 : Math.min(1, x / 0.5 + 0.1, (d - x) / 0.5 + 0.1); }
/** striedavý stupák: tri štvrtiny času fúka, zvyšok odpočíva. cas = spoločný čas v sekundách, preto ho majú všetci piloti rovnako */
export function cyklus(u, cas) { if (!u.cyk) return 1; const T = u.cyk * 60, a = T * 0.75, f = (cas + (u.p[0] + u.p[1]) % 9973) % T, n = Math.min(120, a / 4); return f > a ? 0 : hl(0, n, f) * (1 - hl(a - n, a, f)); }
/** rýchlosť vzduchu v stupáku, rovnaký tvar ako prud() v src/stupaky.js: r = vzdialenosť od osi, v = výška nad zemou, H = výška vrcholu nad zemou */
export function tvar(R, W, H, r, v) { if (v < 0 || v >= H) return 0; const q = r / R, t = Math.min(220, H * 0.3); return W * (0.35 + 0.65 * hl(20, 220, v)) * (1 - hl(H - t, H, v)) * (1.2 * Math.exp(-q * q) - 0.2 * Math.exp(-q * q / 5)); }
const okraj = (u, r) => 1 - hl(u.r * 0.7, u.r, r);

/** ručné opravy toho, ako vietor obteká kopce: a = výsledok Vzduch.vzduch() { v, s, h, t }, U = objekty 'uprava' (MapaPocasia.L.uprava). V kruhu opravy vr 3 sa zvislý prúd násobí (h %), vr 4 rovnako násobí turbulenciu rotora; k okraju plynule. Mení a vracia a. */
export function opravVzduch(U, a, lon, lat) { for (const u of U) { if (u.vr !== 3 && u.vr !== 4) continue; const [x, y] = metre(u, lon, lat), k = okraj(u, Math.hypot(x, y)); if (!k) continue; const f = 1 + (Math.min(200, u.h) / 100 - 1) * k; if (u.vr === 3) a.h *= f; else a.t = Math.min(1, a.t * f); } return a; }
export class MapaPocasia {
  constructor(d) { this.d = d || prazdne(); this.L = { stup: [], oblak: [], vietor: [], zrazky: [], uprava: [] }; for (const u of this.d.o) if (this.L[u.t]) this.L[u.t].push(u); }
  /** sila samočinnej termiky hry 0 až 2 v danú hodinu */
  termika(hod) { const z = this.d.z; return z.ter / 100 * platnost(z, hod); }
  /** o koľko m/s vzduch stúpa vo výške m nad morom; zem = výška zeme tamtiež */
  up(lon, lat, m, zem, hod, cas) {
    let v = 0; for (const u of this.L.stup) { const [x, y] = metre(u, lon, lat), r = Math.hypot(x, y); if (r > u.r * 4) continue; const k = platnost(u, hod) * cyklus(u, cas); if (k) v += tvar(u.r, u.w * k, u.h - zem, r, m - zem); }
    for (const u of this.L.oblak) { if (!druhOblaku(u.q).uc.stup || m > u.vrch) continue; const [x, y] = metre(u, lon, lat), r = Math.hypot(x, y); if (r < u.r) v += stupPod(u, r, m, zem) * platnost(u, hod); } // pod kopou to nesie, búrkový oblak nasáva vzduch zospodu
    return med(v, -8, 12);
  }
  /** vietor po výškach [{ m, v: na východ, s: na sever }] pre triedu Vzduch; zaklad = profil z predpovede, použije sa pri skutočnom počasí */
  profil(lon, lat, hod, zaklad) {
    const z = this.d.z, P = z.rezim === 'vlastne' ? z.vie.map(([sm, v], i) => ({ m: HLADINY[i], ...slozky(sm, v) })) : zaklad; if (!P) return null; let Q = P;
    for (const u of this.L.vietor) { if (u.v === undefined) continue; const [x, y] = metre(u, lon, lat), k = okraj(u, Math.hypot(x, y)) * platnost(u, hod); if (!k) continue; const w = slozky(u.sm, u.v); Q = Q.map((q) => ({ m: q.m, v: q.v + (w.v - q.v) * k, s: q.s + (w.s - q.s) * k })); } return Q;
  }
  /** počasie v bode: obl = pokrytie oblohy 0–1, tien = ako veľmi oblaky z mapy tienia zem 0–1 (tlmí termiku), dno = spodok nízkych oblakov m n. m. (strop termiky), vid = dohľad km, dazd 0–1, turb 0–1; skut = skutočné počasie v tom istom tvare, keď základ nie je vlastný */
  stav(lon, lat, hod, skut = null) {
    const z = this.d.z, o = z.rezim === 'vlastne' ? { obl: z.obl / 100, dno: z.dno, vid: z.vid, dazd: z.dazd / 100, turb: 0, tien: 0 } : { obl: 0.35, dno: 1800, vid: 40, dazd: 0, turb: 0, tien: 0, ...skut };
    for (const t of ['oblak', 'vietor', 'zrazky']) for (const u of this.L[t]) {
      const [x, y] = metre(u, lon, lat), k = okraj(u, Math.hypot(x, y)) * platnost(u, hod); if (!k) continue;
      if (t === 'vietor') o.turb = Math.max(o.turb, u.turb / 100 * k); else if (t === 'zrazky') { o.dazd = Math.max(o.dazd, u.dazd / 100 * k); o.vid = Math.min(o.vid, Math.exp(Math.log(o.vid) + (Math.log(u.vid) - Math.log(o.vid)) * k)); }
      else { const c = druhOblaku(u.q).uc, h = k * (u.q === 2 ? 1 : u.kr / 100 * mnozstvo(u)); o.obl = Math.max(o.obl, h * c.obl); o.tien = Math.max(o.tien, h * c.tien); if (c.nizky && k > 0.3) o.dno = Math.min(o.dno, u.dno); o.dazd = Math.max(o.dazd, h * c.dazd); o.turb = Math.max(o.turb, h * c.turb); if (c.vid) o.vid = Math.min(o.vid, Math.exp(Math.log(o.vid) + (Math.log(c.vid) - Math.log(o.vid)) * h)); }
    } return o;
  }
}
