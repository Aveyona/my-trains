// Zverejnené počasie z editora My Planes pre let (src/vietor-let.js, src/stupaky.js). Platí len v hre My Planes (window.MYTN_HRA.id === 'planes'), v My Trains vráti vždy null a let sa nemení.
import { MapaPocasia } from './pocasie-mapa.js';
const PLATI = 3e5, ZNOVA = 3e4; let F = null, hK = -1, hV = 0;
/** hodina na Slovensku 0 až 24 zo spoločného času v sekundách, podľa nej platia objekty z editora */
export function slovHodina(s) { const m = Math.floor(s / 60); if (m !== hK) { hK = m; F ||= new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Bratislava', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }); const o = {}; for (const p of F.formatToParts(new Date(m * 6e4))) o[p.type] = +p.value; hV = o.hour + o.minute / 60; } return hV + (s / 60 - m) / 60; }
/** drží poslednú zverejnenú verziu, obnoví ju raz za 5 minút; pri výpadku ostane posledná známa */
export class PocasieLetu {
  constructor(url, f) { this.url = url; this.f = f || ((u) => fetch(u)); this.M = null; this.t = -1e9; }
  async nacitaj() { const r = await this.f(this.url); if (!r.ok) throw new Error('počasie ' + r.status); const d = (await r.json()).d; this.M = d && d.z && Array.isArray(d.o) ? new MapaPocasia(d) : null; }
  daj() { const n = performance.now(); if (n > this.t) { this.t = n + PLATI; this.nacitaj().catch(() => { this.t = performance.now() + ZNOVA; }); } return this.M; }
}
let spolocne = null;
/** počasie z editora patrí k živému počasiu; keď si hráč pred štartom zvolil predvoľbu, platí namiesto neho ona (src/planes/predvolby.js) */
let predD = null, predM = null;
const NIC = [];
/** ručné opravy vlastností mapy z editora (objekty uprava). Platia pri každom počasí, aj zvolenom pred štartom, lebo opisujú krajinu, nie počasie. */
export function upravyMapy() { const H = globalThis.MYTN_HRA; if (!H || H.id !== 'planes') return NIC; spolocne ||= new PocasieLetu(H.pocasie || '/wp-json/my-planes/v1/pocasie'); const M = spolocne.daj(); return M ? M.L.uprava : NIC; }
/** MapaPocasia zvoleného počasia, pri živom null */
export function pocasieLetu() { const H = globalThis.MYTN_HRA; if (!H || H.id !== 'planes') return null; const d = H.predvolbaLet ? H.predvolbaLet() : null; if (d) { if (d !== predD) { predD = d; predM = new MapaPocasia(d); } return predM; } return null; /* majiteľ 1. 1. 2027: počasie sa v editore nenastavuje, je skutočné podľa predpovede. Zo zverejnenej mapy hra berie už len opravy krajiny (upravyMapy), staré ručné oblaky, stupáky, vietor a dážď nečíta. */ }
