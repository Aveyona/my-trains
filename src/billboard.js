// Billboard na súkromnom pozemku: hotové motívy a krátky text hráča. Text overuje server (mytn_text_von), správca ho vie zmazať v Stavbách hráčov.
// V objekte je o.b: '#3' = motív číslo 3, inak text.
import * as THREE from 'three';

/** [názov, nadpis, podnadpis, farba vľavo, farba vpravo]; poradie sa nesmie zmeniť, číslo motívu je uložené pri billboarde. Bez skutočných firiem. Počet je aj v includes/pozemky.php (MYTN_POZ_MOTIVY). */
export const MOTIVY = [
  ['Jazdi vlakom', 'JAZDI VLAKOM', 'pohodlne a bez zápchy', '#0f4c75', '#1b9aaa'], ['Tatry', 'TATRY ČAKAJÚ', 'vlakom až pod kopce', '#22456e', '#5d93c8'], ['Hľadáme rušňovodičov', 'HĽADÁME RUŠŇOVODIČOV', 'prihlás sa v najbližšom depe', '#7a1f1f', '#c9452f'], ['Domáci chlieb', 'DOMÁCI CHLIEB', 'každé ráno čerstvý', '#7b4b22', '#d79a4b'],
  ['Pozor na priecestí', 'ZASTAV. POZRI SA. POČÚVAJ.', 'na priecestí má vlak vždy prednosť', '#8a1c1c', '#30343a'], ['Nákladná doprava', 'NÁKLAD PATRÍ NA KOĽAJE', 'jeden vlak odvezie, čo desiatky áut', '#2f5d3a', '#79a84f'], ['Na predaj', 'POZEMOK NA PREDAJ', 'informácie u majiteľa', '#3b3f46', '#6b7a86'], ['Letný festival', 'LETNÝ FESTIVAL', 'hudba, jedlo a parné rušne', '#6a2c70', '#e2596b'],
];
let tex = new Map();
/** plátno s obsahom billboardu; w a h sú metre */
export function platno(b, w, h) {
  const m = /^#\d+$/.test(b || '') ? MOTIVY[+b.slice(1)] : null, t = m ? m[1] : b || 'VOĽNÁ PLOCHA', pod = m ? m[2] : b ? '' : 'motív si vyber v časti Moje impérium', c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 512, c.height); q.addColorStop(0, m ? m[3] : '#1d2b3a'); q.addColorStop(1, m ? m[4] : '#3a5068'); g.fillStyle = q; g.fillRect(0, 0, 512, c.height); g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.arc(440, c.height * 0.15, c.height * 0.6, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; const R = []; for (const s of t.split(/\s+/)) { if (R.length && (R[R.length - 1] + ' ' + s).length <= 15) R[R.length - 1] += ' ' + s; else R.push(s); } const miesto = c.height * (pod ? 0.62 : 0.86); let v = Math.min(86, miesto / R.length / 1.1); g.font = `700 ${v}px "Arial Narrow",Arial,sans-serif`; const s = Math.max(...R.map((r) => g.measureText(r).width)); if (s > 472) v *= 472 / s; g.font = `700 ${v}px "Arial Narrow",Arial,sans-serif`; const y0 = c.height * (pod ? 0.4 : 0.5) - (R.length - 1) * v * 0.55; R.forEach((r, i) => g.fillText(r, 256, y0 + i * v * 1.1)); if (pod) { g.font = '26px Arial,sans-serif'; g.fillText(pod, 256, c.height * 0.84, 472); } return c;
}
/** plocha billboardu; rovnaký obsah má jednu spoločnú textúru, zrusDepo ju nemaže (userData.cudzie) */
export function plagat(b, w, h) {
  const k = `${b}|${w}|${h}`; let T = tex.get(k); if (!T) { if (tex.size > 24) { for (const q of tex.values()) { q.mat.map.dispose(); q.mat.dispose(); q.geo.dispose(); } tex = new Map(); } const t = new THREE.CanvasTexture(platno(b, w, h)); t.colorSpace = THREE.SRGBColorSpace; T = { mat: new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }), geo: new THREE.PlaneGeometry(w, h) }; tex.set(k, T); } const q = new THREE.Mesh(T.geo, T.mat); q.userData.cudzie = 1; return q;
}
