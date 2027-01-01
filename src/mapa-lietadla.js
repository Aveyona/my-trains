// Skutočné lietadlá na mape vlakov, len tie nad územím Slovenska a vo vzduchu. Polohy dáva obloha hry (src/lietadla.js), mapa sama nič nesťahuje,
// takže lietadlo je na mape tam, kde ho hráč vidí na oblohe. Čo zdroj nevie, to karta neukáže.
import { MH_F } from './mapa-farby.js';
import { teraz } from './hodiny.js';

const VRT = new Path2D('M0-6.5C2.4-6.5 3.2-4 3.2-1.5C3.2 1 2 3 1 4L.8 8.4H3.2V10.2H-3.2V8.4H-.8L-1 4C-2 3-3.2 1-3.2-1.5C-3.2-4-2.4-6.5 0-6.5Z'), ROTOR = new Path2D('M8.5-1.5A8.5 8.5 0 1 1-8.5-1.5A8.5 8.5 0 1 1 8.5-1.5Z'); // vrtuľník zhora: trup s chvostom a kruh rotora
const TVAR = new Path2D('M0-11C1-11 1.5-9.4 1.5-7.4V-3L10.5 3.2V5.4L1.5 2.6V7L4.4 9.3V11L0 9.7L-4.4 11V9.3L-1.5 7V2.6L-10.5 5.4V3.2L-1.5-3V-7.4C-1.5-9.4-1-11 0-11Z'), FARBA = '#25324a', FONT = 'BarlowT, "Segoe UI", system-ui, sans-serif';
const SVG = `<svg viewBox="-12 -12 24 24" aria-hidden="true"><path transform="rotate(45)" d="M0-11C1-11 1.5-9.4 1.5-7.4V-3L10.5 3.2V5.4L1.5 2.6V7L4.4 9.3V11L0 9.7L-4.4 11V9.3L-1.5 7V2.6L-10.5 5.4V3.2L-1.5-3V-7.4C-1.5-9.4-1-11 0-11Z" fill="${FARBA}"/></svg>`;
const STRANY = ['sever', 'severovýchod', 'východ', 'juhovýchod', 'juh', 'juhozápad', 'západ', 'severozápad'], cislo = (n) => Math.round(n).toLocaleString('sk-SK'), je = (n) => Number.isFinite(n);
/** leží bod vnútri uzavretej čiary [x, y, x, y, …]? */
export function vnutri(P, x, y) { let v = false; for (let i = 0, j = P.length - 2; i < P.length; j = i, i += 2) if ((P[i + 1] > y) !== (P[j + 1] > y) && x < (P[j] - P[i]) * (y - P[i + 1]) / (P[j + 1] - P[i + 1]) + P[i]) v = !v; return v; }

export const LIETADLA = {
  /** spoločný údaj s oblohou, alebo null, kým ho hra nemá */
  zdrojL() { const L = window.MYTN && window.MYTN.lietadla; return L && L.skutocne ? L : null; },
  /** lietadlá vo vzduchu nad Slovenskom; výpočet platí pol sekundy */
  lietadlaH() {
    const t = performance.now(); if (this.LS && t - this.LS.t < 400) return this.LS.L; const Z = this.zdrojL(); let L = []; if (Z && this.hr) try { L = Z.skutocne().filter((q) => !q.zem && je(q.lat) && je(q.lon) && q.lon > 16.8 && q.lon < 22.6 && q.lat > 47.7 && q.lat < 49.7 && vnutri(this.hr, q.lon, q.lat)); } catch (e) { L = []; }
    this.LS = { t, L }; return L;
  },
  menoL(q) { return q.let || q.reg || (q.vrtulnik ? 'Vrtuľník' : 'Lietadlo'); },
  /** vybrané lietadlo; platí, len kým nie je vybraný vlak, hráč ani stanica */
  vybLiet() { return this.vybL && this.liOn && !this.vybV && !this.vyb && this.vStan < 0 ? this.lietadlaH().find((q) => q.id === this.vybL) || null : null; },
  vyberLiet(id, tu) { this.vybV = this.vyb = 0; this.vStan = -1; this.vTrasa = null; this.vybL = id; this.liOn = 1; const q = this.vybLiet(); if (q && !tu) this.priblizNa(q.lon, q.lat, 3); this.zoznam(true); this.kresli(); },
  /** značky: miesto si zaberú až po názvoch staníc, aby sa názvy neposúvali; vráti kreslenie na neskôr */
  lietadlaMapa(g, xy, vid, uz, z, B, text) {
    this.LV = []; if (!this.liOn) return () => {}; const v = this.vybLiet(), le = this.letecka(), k = (uz ? 0.78 : z > 4 ? 1.2 : 1) * (le ? 1.25 : 1); for (const q of this.lietadlaH()) { const [x, y] = xy(q.lon, q.lat); if (vid(x, y)) this.LV.push({ q, x, y }); } for (const { x, y } of this.LV) B.push([x - 9 * k, y - 9 * k, x + 9 * k, y + 9 * k]);
    if (z > 2.2 || (le && this.LV.length < 9)) for (const { q, x, y } of this.LV) if (q !== v) text(this.menoL(q) + (le && je(q.vyska) ? ', ' + cislo(q.vyska) + ' m' : ''), x, y, `600 ${uz ? 11 : 12.5}px ${FONT}`, FARBA, [13, 17]);
    return (stitok) => { for (const { q, x, y } of this.LV) { const on = q === v; if (on) { g.beginPath(); g.arc(x, y, uz ? 15 : 19, 0, 7); g.fillStyle = 'rgba(11,87,208,.28)'; g.strokeStyle = MH_F.vyb; g.lineWidth = 3; g.fill(); g.stroke(); } g.save(); g.translate(x, y); if (je(q.kurz)) g.rotate(q.kurz * Math.PI / 180); g.scale(k, k); g.lineJoin = g.lineCap = 'round'; const T = q.vrtulnik ? VRT : TVAR, f = on ? MH_F.vyb : FARBA; g.strokeStyle = '#fff'; if (q.vrtulnik) { g.fillStyle = 'rgba(255,255,255,.75)'; g.fill(ROTOR); g.lineWidth = 4.4; g.stroke(ROTOR); g.lineWidth = 1.8; g.strokeStyle = f; g.stroke(ROTOR); g.strokeStyle = '#fff'; } g.lineWidth = q.vrtulnik ? 1.6 : 3.4; g.stroke(T); g.fillStyle = f; g.fill(T); g.restore(); if (on) stitok(this.menoL(q), x, y, MH_F.vyb); } };
  },
  /** políčko v lište: počet a vypínač; keď zdroj nejde, povie to */
  lietadlaStav(c) { const Z = this.zdrojL(); if (!Z) return ''; const n = this.lietadlaH().length, ok = Z.stav ? Z.stav().ok : true; return `<button type="button" data-h="liet" aria-pressed="${!!this.liOn}" title="${ok ? 'Ukázať alebo skryť skutočné lietadlá nad Slovenskom' : 'O lietadlách teraz nie sú údaje'}">${SVG}<span>${ok ? c(n, (n === 1 ? 'lietadlo' : n > 1 && n < 5 ? 'lietadlá' : 'lietadiel')) : c('–', 'lietadlá')}</span></button>`; },
  lietadloH(q, e) {
    const Z = this.zdrojL(), s = Z && Z.stav ? Z.stav() : {}, m = [['Výška', je(q.vyska) ? cislo(q.vyska) + ' m' : ''], ['Rýchlosť', je(q.rychlost) ? cislo(q.rychlost) + ' km/h' : ''], ['Smer', je(q.kurz) ? STRANY[Math.round(q.kurz / 45) % 8] : ''], ['Let', je(q.stupa) ? (q.stupa > 1.5 ? 'stúpa' : q.stupa < -1.5 ? 'klesá' : 'drží výšku') : ''], ['Odkiaľ', q.z], ['Kam', q.kam], ['Registrácia', q.reg]].filter((r) => r[1]), vek = je(q.cas) ? Math.max(0, Math.round((teraz() - q.cas) / 1000)) : -1;
    return `<div class="mh-hl"><h3>${e(this.menoL(q))}</h3><span>${q.typ ? e(q.typ) : 'typ zdroj neuvádza'}</span><b class="ok">${q.vrtulnik ? 'skutočný vrtuľník' : 'skutočné lietadlo'}</b></div><dl class="mh-le">${m.map(([a, b]) => `<div><dt>${a}</dt><dd>${e(b)}</dd></div>`).join('')}</dl><p>${vek >= 0 ? `Poloha prijatá pred ${vek < 90 ? Math.floor(vek / 10) * 10 || 'menej ako 10' : Math.round(vek / 60) * 60} s. ` : ''}${s.zdroj ? 'Zdroj: ' + e(s.zdroj) + '.' : ''}</p>`;
  },
};
