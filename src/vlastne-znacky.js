// Vlastné značky na vozidlách: zložená z tvaru, znaku a písmen (vrstva „znak“) a nahraný obrázok (vrstva „obr“).
// Nahraný obrázok uvidia ostatní až po schválení správcom, o tom rozhoduje server (includes/znacky.php). Žiadne skutočné logá tu nie sú.

const TAU = Math.PI * 2, cesta = (P) => (g) => { P.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); };
/** tvary v štvorci −1 až 1: [názov, obrys, čo je pod ním] */
export const TVARY = [
  ['Štít', (g) => { g.moveTo(-0.82, -0.9); g.quadraticCurveTo(0, -0.72, 0.82, -0.9); g.bezierCurveTo(0.95, 0.1, 0.55, 0.7, 0, 0.98); g.bezierCurveTo(-0.55, 0.7, -0.95, 0.1, -0.82, -0.9); g.closePath(); }],
  ['Kruh', (g) => { g.arc(0, 0, 0.95, 0, TAU); g.closePath(); }],
  ['Šesťuholník', cesta(Array.from({ length: 6 }, (_, i) => [Math.cos(i / 6 * TAU) * 0.98, Math.sin(i / 6 * TAU) * 0.98]))],
  ['Tabuľka', (g) => { g.roundRect(-1.35, -0.72, 2.7, 1.44, 0.24); }],
  ['Kosoštvorec', cesta([[-1.3, 0], [0, -0.95], [1.3, 0], [0, 0.95]])],
  ['Krídla', (g) => { g.arc(0, 0, 0.8, 0, TAU); g.closePath(); }, (g) => { for (const s of [1, -1]) { g.moveTo(s * 0.5, -0.5); g.bezierCurveTo(s * 1.2, -0.95, s * 1.9, -0.75, s * 2.3, -0.6); g.lineTo(s * 1.95, -0.3); g.lineTo(s * 2.05, -0.15); g.lineTo(s * 1.65, 0.05); g.lineTo(s * 1.7, 0.2); g.lineTo(s * 1.2, 0.35); g.lineTo(s * 0.5, 0.45); g.closePath(); } }],
  ['Ozubené koleso', cesta(Array.from({ length: 48 }, (_, i) => { const r = i % 4 < 2 ? 0.98 : 0.8, a = i / 48 * TAU; return [Math.cos(a) * r, Math.sin(a) * r]; }))],
  ['Stuha', cesta([[-1.6, -0.35], [-1.15, -0.35], [-1.15, -0.6], [1.15, -0.6], [1.15, -0.35], [1.6, -0.35], [1.4, 0.1], [1.6, 0.6], [1.0, 0.6], [1.0, 0.42], [-1.0, 0.42], [-1.0, 0.6], [-1.6, 0.6], [-1.4, 0.1]])],
];
const hv = (n, a, b) => cesta(Array.from({ length: n * 2 }, (_, i) => { const r = i % 2 ? b : a, u = i / n * Math.PI - Math.PI / 2; return [Math.cos(u) * r, Math.sin(u) * r]; }));
const plne = (f) => (g) => { g.beginPath(); f(g); g.fill(); }, dieru = (g, f) => { g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); f(g); g.fill(); g.restore(); };
/** znaky do stredu, jednou farbou, v štvorci −1 až 1 */
export const ZNAKY = [
  ['Bez znaku', () => {}],
  ['Rušeň', (g) => { plne((q) => q.roundRect(-0.62, -0.85, 1.24, 1.35, 0.26))(g); plne((q) => q.rect(-0.78, 0.55, 1.56, 0.14))(g); for (const x of [-0.5, 0.5]) plne(cesta([[x - 0.1, 0.72], [x + 0.1, 0.72], [x * 1.45 + 0.1, 1], [x * 1.45 - 0.1, 1]]))(g); dieru(g, (q) => { q.roundRect(-0.46, -0.62, 0.92, 0.46, 0.1); for (const x of [-0.38, 0.38]) { q.moveTo(x + 0.12, 0.2); q.arc(x, 0.2, 0.12, 0, TAU); } }); }],
  ['Koľaj', (g) => { for (const s of [-1, 1]) plne(cesta([[s * 0.18, -0.9], [s * 0.3, -0.9], [s * 0.85, 0.95], [s * 0.6, 0.95]]))(g); for (const [y, w] of [[-0.62, 0.42], [-0.28, 0.6], [0.12, 0.78], [0.6, 1]]) plne((q) => q.rect(-w, y, w * 2, 0.1 + w * 0.08))(g); }],
  ['Koleso', (g) => { plne((q) => { q.arc(0, 0, 0.95, 0, TAU); q.moveTo(0.72, 0); q.arc(0, 0, 0.72, 0, TAU, true); })(g); for (let i = 0; i < 8; i++) { g.save(); g.rotate(i / 8 * TAU); g.fillRect(-0.055, 0, 0.11, 0.8); g.restore(); } plne((q) => q.arc(0, 0, 0.24, 0, TAU))(g); }],
  ['Štíty', (g) => { plne(cesta([[-1, 0.7], [-0.42, -0.35], [-0.18, 0.02], [0.2, -0.85], [1, 0.7]]))(g); dieru(g, cesta([[0.2, -0.62], [0.42, -0.18], [0.24, -0.28], [0.14, -0.08], [0.02, -0.24]])); }],
  ['Smrek', plne(cesta([[0, -1], [0.38, -0.42], [0.2, -0.42], [0.58, 0.1], [0.32, 0.1], [0.78, 0.66], [0.13, 0.66], [0.13, 0.98], [-0.13, 0.98], [-0.13, 0.66], [-0.78, 0.66], [-0.32, 0.1], [-0.58, 0.1], [-0.2, -0.42], [-0.38, -0.42]]))],
  ['Hviezda', plne(hv(5, 1, 0.42))],
  ['Blesk', plne(cesta([[0.25, -1], [-0.6, 0.12], [-0.08, 0.12], [-0.3, 1], [0.62, -0.22], [0.08, -0.22]]))],
  ['Koruna', plne(cesta([[-0.9, 0.6], [-0.95, -0.45], [-0.45, 0.05], [0, -0.8], [0.45, 0.05], [0.95, -0.45], [0.9, 0.6]]))],
  ['Srdce', plne((q) => { q.moveTo(0, 0.9); q.bezierCurveTo(-1.35, 0, -0.95, -1, -0.35, -0.85); q.bezierCurveTo(-0.12, -0.8, 0, -0.6, 0, -0.45); q.bezierCurveTo(0, -0.6, 0.12, -0.8, 0.35, -0.85); q.bezierCurveTo(0.95, -1, 1.35, 0, 0, 0.9); q.closePath(); })],
  ['Kladivá', (g) => { for (const s of [1, -1]) { g.save(); g.rotate(s * 0.75); g.fillRect(-0.08, -0.7, 0.16, 1.65); g.beginPath(); g.moveTo(-0.42, -0.95); g.lineTo(0.3, -0.95); g.lineTo(0.48, -0.75); g.lineTo(0.3, -0.58); g.lineTo(-0.42, -0.58); g.closePath(); g.fill(); g.restore(); } }],
  ['Vták', plne((q) => { q.moveTo(-1, -0.45); q.bezierCurveTo(-0.55, -0.6, -0.2, -0.35, 0, 0.05); q.bezierCurveTo(0.2, -0.35, 0.55, -0.6, 1, -0.45); q.bezierCurveTo(0.65, -0.28, 0.4, 0.05, 0.18, 0.42); q.lineTo(0, 0.72); q.lineTo(-0.18, 0.42); q.bezierCurveTo(-0.4, 0.05, -0.65, -0.28, -1, -0.45); q.closePath(); })],
  ['Slnko', (g) => { plne(hv(12, 1, 0.66))(g); dieru(g, (q) => { q.arc(0, 0, 0.56, 0, TAU); }); plne((q) => q.arc(0, 0, 0.44, 0, TAU))(g); }],
  ['Kotva', (g) => { g.lineWidth = 0.2; g.strokeStyle = g.fillStyle; g.lineCap = 'round'; g.beginPath(); g.arc(0, -0.72, 0.18, 0, TAU); g.moveTo(0, -0.5); g.lineTo(0, 0.85); g.moveTo(-0.42, -0.22); g.lineTo(0.42, -0.22); g.moveTo(-0.8, 0.2); g.quadraticCurveTo(-0.65, 0.85, 0, 0.88); g.quadraticCurveTo(0.65, 0.85, 0.8, 0.2); g.stroke(); }],
];
let pom = null;
/** znak sa kreslí bokom, aby sa z neho dali vyrezať okná a nezmizol pritom podklad */
function znak(g, m, e, x, y, r) { const z = ZNAKY[m]; if (!z || !m) return; const n = 256; pom = pom || document.createElement('canvas'); pom.width = pom.height = n; const c = pom.getContext('2d'); c.setTransform(n / 2.4, 0, 0, n / 2.4, n / 2, n / 2); c.fillStyle = e; z[1](c); g.drawImage(pom, x - r * 1.2, y - r * 1.2, r * 2.4, r * 2.4); }
/** zložená značka v štvorci −1 až 1; v = { k: tvar, m: znak, w: písmená, c: plocha, d: okraj, e: znak a písmo } */
export function kresliZnak(g, v) {
  const [nazov, obrys, pod] = TVARY[v.k] || TVARY[0]; g.save(); g.lineJoin = 'round'; for (const f of pod ? [pod, obrys] : [obrys]) { g.beginPath(); f(g); g.strokeStyle = '#14110d'; g.lineWidth = 0.2; g.stroke(); g.strokeStyle = v.d; g.lineWidth = 0.13; g.stroke(); g.fillStyle = v.c; g.fill(); }
  const w = v.w || '', siroky = nazov === 'Tabuľka' || nazov === 'Stuha', st = nazov === 'Stuha' ? -0.09 : 0, sirka = siroky ? 2.1 : nazov === 'Kosoštvorec' ? 1.25 : 1.3; let ty = st, th = siroky ? 0.72 : 0.66;
  if (v.m && w) { if (siroky) { znak(g, v.m, v.e, -0.78, st, 0.38); } else { znak(g, v.m, v.e, 0, -0.26, 0.42); ty = 0.42; th = 0.42; } } else if (v.m) znak(g, v.m, v.e, 0, st, siroky ? 0.42 : 0.58);
  if (w) { const x = v.m && siroky ? 0.32 : 0, mx = v.m && siroky ? 1.45 : ty > 0.2 ? sirka * 0.78 : sirka; g.fillStyle = v.e; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(x, ty + th * 0.06); const S = 100; g.scale(1 / S, 1 / S); g.font = `600 ${th * S * 1.2}px BarlowC, "Arial Narrow", sans-serif`; const q = g.measureText(w).width / S, k = Math.min(1, mx / q); g.scale(k, k); g.fillText(w, 0, 0); }
  g.restore();
}
export const NOVY_ZNAK = { k: 0, m: 1, w: '', c: '#1f4e8c', d: '#f2c230', e: '#ffffff' };

// ---------------------------------------------------------------- nahrané obrázky
const OBR = new Map(); let url = '', nonce = () => '';
/** u = adresa servera pre jednu značku, n() = kľúč prihláseného hráča, aby videl aj svoje neschválené značky */
export function nastavZnacky(u, n) { url = u || ''; nonce = n || nonce; }
export const zabudniZnacku = (id) => { OBR.delete(+id); };
/** obrázok značky, alebo null, kým sa načíta či keď ho server nedá; hotovo() sa zavolá po načítaní */
export function znackaObr(id, hotovo) {
  let z = OBR.get(+id); if (z && z.zle && Date.now() - z.zle > 60000) z = null; if (!z) { z = { img: null, zle: 0, F: new Set() }; OBR.set(+id, z); nacitaj(+id, z); }
  if (z.img) return z.img; if (hotovo && !z.zle) z.F.add(hotovo); return null;
}
async function nacitaj(id, z) {
  try { const n = nonce(); let r = n && await fetch(url + id, { credentials: 'same-origin', headers: { 'X-WP-Nonce': n } }); if (!r || r.status === 403) r = await fetch(url + id, { credentials: 'omit' }); /* starý kľúč: schválenú značku vidí každý */ const j = r.ok ? await r.json() : null; if (!j || !/^data:image\/png;base64,/.test(j.obr)) throw 0; const i = new Image(); i.src = j.obr; await i.decode(); z.img = i; } catch (e) { z.zle = Date.now(); }
  if (z.img) for (const f of z.F) f(); z.F.clear();
}
/** súbor z počítača zmenší na najviac 256 bodov a vráti ho ako údaje PNG */
export async function pripravSubor(f) {
  if (!/^image\/(png|jpeg|webp)$/.test(f.type)) throw new Error('Vyber obrázok PNG, JPG alebo WebP.'); if (f.size > 8e6) throw new Error('Súbor je príliš veľký, najviac môže mať 8 MB.');
  let b; try { b = await createImageBitmap(f); } catch (e) { throw new Error('Tento obrázok sa nedá otvoriť.'); } if (Math.min(b.width, b.height) < 16) throw new Error('Obrázok je príliš malý.');
  const k = Math.min(1, 256 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = Math.max(16, Math.round(b.width * k)); c.height = Math.max(16, Math.round(b.height * k)); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(b, 0, 0, c.width, c.height); return c.toDataURL('image/png');
}
