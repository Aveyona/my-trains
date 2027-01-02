// Základ lietania bez motora: vietor, stúpanie nad svahom, let krídla a zrážky. Nezávisí od vlakov, mapy ani od Three.js, aby sa dal prevziať do ďalšej hry (My Planes).
// Súradnice ako v hre: x = východ, y = hore, z = juh, uhol 0 = sever, π = juh, metre a sekundy. zem(x, z) vráti výšku terénu alebo null, keď ešte nie je načítaný.
const med = (x, a, b) => Math.max(a, Math.min(b, x));

/** vietor vo voľnom vzduchu [východ, juh] v m/s: fúka z juhu, jemné nárazy idú zo spoločného času, preto ich majú všetci rovnaké */
export function vietor(t, sila = 6) { const s = sila * (1 + 0.09 * Math.sin(t * 0.19) + 0.06 * Math.sin(t * 0.53 + 1)), a = 0.1 * Math.sin(t * 0.037) + 0.05 * Math.sin(t * 0.11 + 2); return [Math.sin(a) * s, -Math.cos(a) * s]; }
/** pri zemi vietor brzdí tráva a stromy */
export const priZemi = (H) => 0.55 + 0.45 * med(H / 18, 0, 1);

/** zvislá rýchlosť vzduchu nad terénom v m/s: vietor stúpa po náveternom svahu a za hrebeňom klesá. Čím vyššie, tým väčší kus svahu rozhoduje a tým je prúd slabší. */
export function svah(zem, x, y, z, w) {
  const V = Math.hypot(w[0], w[1]), g = zem(x, z); if (V < 0.3 || g === null) return 0; const H = Math.max(0, y - g), ux = w[0] / V, uz = w[1] / V; let s = 0, n = 0;
  for (const [r, k] of [[45 + H * 0.25, 1], [130 + H * 0.5, 1], [320 + H * 0.6, 0.6]]) { const a = zem(x - ux * r, z - uz * r), b = zem(x + ux * r, z + uz * r); if (a === null && b === null) continue; s += k * ((b ?? g) - (a ?? g)) / (a === null || b === null ? r : 2 * r); n += k; }
  return n ? med(V * 1.15 * (s / n) * Math.exp(-H / 420), -2.2, 4.5) : 0;
}

/** vlastnosti krídla: vt = rýchlosť bez zásahu, vmin a vmax = pri odtlačenej a pritiahnutej hrazde (m/s), kles = najmenšie klesanie (m/s), klz = najlepšia kĺzavosť, obrat = násobok rýchlosti nakláňania */
export const KRIDLO = { vt: 11, vmin: 8.6, vmax: 18, kles: 0.85, klz: 0, obrat: 1 };
/** klesanie v priamom lete pri rýchlosti v; najmenšie je 1 m/s pod bežnou rýchlosťou. Krivosť sa dopočíta tak, aby vyšla zadaná kĺzavosť, klz = 0 je pôvodné krídlo. */
export function klesanie(K, v) { const v0 = K.vt - 1, c = K.klz ? med(1 / (4 * K.klz ** 2 * Math.max(0.005, K.kles - v0 / K.klz)), 0.004, 0.08) : 0.03; return K.kles + c * (v - v0) ** 2 * (v > v0 ? 1 : 0.5); }

/** napnutie plachty (vg 0 až 1) na krídlach, ktoré ho majú (K.vg): letí rýchlejšie a ďalej, horšie sa nakláňa a pretiahne sa pri o niečo vyššej rýchlosti */
export function napnute(K, vg) { const g = K.vg ? med(vg || 0, 0, 1) : 0; return g ? { ...K, vt: K.vt + 1.6 * g, vmax: K.vmax * (1 + 0.12 * g), vmin: K.vmin + 0.5 * g, klz: K.klz * (1 + 0.1 * g), obrat: K.obrat * (1 - 0.45 * g) } : K; }
/** pretiahnutie: po koľkých sekundách naplno odtlačenej hrazdy pri najmenšej rýchlosti krídlo prepadne, o koľko m/s vtedy klesá navyše a pod akou výškou sa neráta (tam sa hrazdou podrovnáva na pristátie) */
export const PAD = { po: 2.5, kles: 5.5, nad: 5, odlep: 6 };

/** jeden krok letu krídla. T = { x, y, z, a, v (rýchlosť voči vzduchu), r (náklon), p, vz }, f = hrazda −1 až 1 (hore = rýchlejšie), r = náklon do strany, up = stúpanie vzduchu, w = vietor, H = výška nad zemou, k = o koľko vietor brzdí zem, kridlo = vlastnosti (nepovinné, čo chýba, je z KRIDLO),
 *  vg = napnutie plachty 0 až 1, od = sekundy od odlepenia (prvých PAD.odlep s krídlo neprepadne), pad = false pretiahnutie vypne (keď pristátie vedie hra).
 *  Do T zapisuje T.pad 0 až 1: krídlo je pretiahnuté, prepadá nosom dolu a takmer sa nedá riadiť; T.pt = ako dlho sa k tomu schyľuje (0 až 1, od 0,4 sa krídlo chveje). Vyberie sa samo, len čo pilot hrazdu pustí a krídlo naberie rýchlosť. */
/** Looping a prudké pritiahnutie: skutočný pohyb po oblúku z rýchlosti a preťaženia, nie z tabuľky. T.lp = sklon dráhy v rad (0 rovno, π hlavou dole), T.lpa = 1, kým manéver beží, T.g = preťaženie.
 *  Začne sa, keď pilot potiahne (tah) pri rýchlosti aspoň SLUCKA.vstup × pádová; krídlo dá najviac (v / vs)² g a najviac nmax. Hore rýchlosť ubúda: kto jej mal málo, hlavou dole prepadne (vráti 'pad').
 *  vs = pádová rýchlosť m/s, klz = kĺzavosť, motor = zrýchlenie od motora m/s², w = vietor, k = jeho podiel. Vráti null (manéver nebeží), 'pad', alebo prejdenú vzdialenosť v m. */
export const SLUCKA = { vstup: 1.8, von: 1.2, pad: 0.55 };
export function slucka(T, dt, { tah = false, smie = true, vs, nmax = 4.5, klz = 9, motor = 0, H = 1e3, w = [0, 0], k = 1 }) {
  if (!T.lpa) { if (!(tah && smie && T.v >= vs * SLUCKA.vstup && H > 20 && !T.pad && !T.start)) return null; T.lpa = 1; T.lp = Math.asin(med((T.vz || 0) / Math.max(1, T.v), -0.7, 0.7)); }
  const G = 9.81, v = Math.max(1, T.v), c = Math.cos(T.lp), hlavou = c < 0.3, ide = tah || hlavou /* hlavou dole sa už nedá prestať */, mam = (v / vs) ** 2, n = ide ? Math.min(nmax, mam) : c, tn = Math.atan2(Math.sin(T.lp), c);
  if (hlavou && v < vs * SLUCKA.pad) { T.lpa = 0; T.lp = 0; T.g = 1; T.pad = 1; T.pt = 1; T.ps = Math.random() < 0.5 ? 1 : -1; T.v = Math.max(v, vs * 0.8); T.vz = Math.min(T.vz || 0, -2); T.p = -0.5; return 'pad'; }
  T.lp += (ide ? G * (n - c) / v : -med(tn * 2.5, -1.2, 1.2)) * dt; if (T.lp > Math.PI * 2 - 0.02) T.lp -= Math.PI * 2;
  const vb = vs * 1.35, odpor = G / klz * (0.5 * (v / vb) ** 2 + 0.5 * n * n * (vb / v) ** 2); T.v = Math.max(1, v + (motor - G * Math.sin(T.lp) - odpor) * dt); T.g = n;
  const vh = T.v * Math.cos(T.lp), dx = (-Math.sin(T.a) * vh + w[0] * k) * dt, dz = (-Math.cos(T.a) * vh + w[1] * k) * dt; T.vz = T.v * Math.sin(T.lp); T.x += dx; T.z += dz; T.y += T.vz * dt; T.r += (0 - T.r) * Math.min(1, dt * 3); T.p = T.lp;
  if (Math.cos(T.lp) >= 0.3 && (T.v < vs * SLUCKA.von || (!tah && Math.abs(Math.atan2(Math.sin(T.lp), Math.cos(T.lp))) < 0.08))) { T.p = med(Math.atan2(Math.sin(T.lp), Math.cos(T.lp)), -0.5, 0.5); T.lpa = 0; T.lp = 0; T.g = 1; if (T.v < vs * SLUCKA.von) T.pt = 0.7; /* vyšiel z oblúka pomaly, krídlo je na hrane pretiahnutia */ }
  return Math.hypot(dx, dz);
}

export function krokKridla(T, dt, { f = 0, r = 0, up = 0, w = [0, 0], H = 1e3, k = priZemi(H), kridlo = null, vg = 0, od = 1e9, pad = true }) {
  const K = napnute(kridlo ? { ...KRIDLO, ...kridlo } : KRIDLO, vg); T.kri = r; T.vys = -f; /* výchylky pre kormidlá modelu */ { T.strT = T.str > 1 && T.v > Math.max(K.vmin * SLUCKA.vstup, K.vt * 1.4) ? 4 : Math.max(0, (T.strT || 0) - dt); /* do oblúka sa ide len zo strmého letu, bežné spomalenie ostáva po starom */ const s = slucka(T, dt, { tah: f < -0.5, smie: pad && T.strT > 0, vs: K.vmin, nmax: K.nmax || 4.5, klz: K.klz || 9, H, w, k }); if (s === 'pad') return 0; if (s !== null) return s; }
  const cr = Math.max(0.3, Math.cos(T.r)), vpad = K.vmin / Math.sqrt(cr) /* v zákrute sa krídlo pretiahne pri vyššej rýchlosti */; let P = T.pad || 0, pt = T.pt || 0;
  if (pad && !T.start && od > PAD.odlep && H > PAD.nad) { if (f < -0.5 && T.v <= vpad + 0.4) pt += dt / PAD.po * (1 + 3 * (1 / cr - 1)); else pt -= dt * 0.8; pt = med(pt, 0, 1); if (pt >= 1 && !P) { P = 1; T.ps = T.r > 0.03 ? 1 : T.r < -0.03 ? -1 : Math.random() < 0.5 ? 1 : -1; /* na ktorú stranu padne krídlo */ } } else { pt = 0; if (H <= PAD.nad || !pad) P = 0; }
  if (P) { if (f >= -0.5 || T.v > K.vt) P = Math.max(0, P - dt / 1.1); if (!P) pt = f < -0.5 ? 0.45 : 0; /* kto hrazdu drží ďalej, prepadne o chvíľu znova */ }
  T.pad = P; T.pt = pt; const ov = 1 - 0.8 * P; // pretiahnuté krídlo nepočúva
  T.r += (r * 0.62 * ov - T.r) * Math.min(1, dt * 2.6 * K.obrat * ov); if (P) T.r = med(T.r + T.ps * 0.55 * P * dt, -1, 1); T.a -= 9.81 * Math.tan(T.r) / Math.max(K.vmin - 0.6, T.v) * dt;
  T.str = f > 0.8 && !P ? (T.str || 0) + dt : 0; const strm = T.str > 1 && H > 30 /* hrazda držaná pri tele: strmý let až po najvyššiu dovolenú rýchlosť */, vm = P ? K.vt + 2.5 : strm ? (K.vne || K.vmax * 1.4) : f > 0.2 ? K.vt + (K.vmax - K.vt) * f : f < -0.2 ? (H < 5 ? 6 : K.vmin) : K.vt; T.v += med(vm - T.v, -3.5 * dt, (P ? 4.5 : strm ? 4 : 3) * dt);
  let kl = klesanie(K, T.v) / Math.cos(T.r) ** 1.5 + PAD.kles * P; if (H < 3 && T.v > 7) kl *= f < -0.2 ? 0.45 : 0.75; // tesne nad zemou krídlo nadnáša vankúš vzduchu
  T.vz += (up - kl - T.vz) * Math.min(1, dt * (P ? 2.6 : 2.6)); const dx = (-Math.sin(T.a) * T.v + w[0] * k) * dt, dz = (-Math.cos(T.a) * T.v + w[1] * k) * dt; T.x += dx; T.z += dz; T.y += T.vz * dt; T.p += (med((K.vt - T.v) * 0.045, -0.3, 0.2) - 0.5 * P - T.p) * Math.min(1, dt * (P ? 3.5 : 3.5)); return Math.hypot(dx, dz);
}

/** Ako dopadlo dosadnutie. T nemení, len vráti výsledok. vzem = rýchlosť voči zemi v m/s, vz = zvislá rýchlosť (dolu záporná), f = hrazda pri dotyku, H0 = v akej výške nad zemou ju pilot odtlačil (null = vôbec), kolieska = krídlo má kolieska.
 *  Správne sa hrazda odtláča až tesne nad zemou (do DOSAD.vcas m): krídlo zabrzdí a pilot dosadne na nohy. Kto odtlačí privysoko, stratí rýchlosť vo výške a spadne na zem; kto neodtlačí, dobieha, na kolieskach dosadne na brucho, pri veľkej rýchlosti padne na nos.
 *  Vráti { druh: 'makke' | 'dobeh' | 'brucho' | 'tvrde' | 'pad', v: sila nárazu ako rýchlosť v m/s (po zabrzdení krídlom, pohyb po zemi sa ráta polovicou; do 3 bez následkov, okolo 6 zranenie, nad 10 smrteľné), vzem, vz, uhol: sklon dráhy pri dopade v rad (0 = po zemi, π/2 = kolmo), sila: 0 až 1 pre následky, preco: 'skoro' | 'neskoro' | 'rychlo' | 'zvislo' | '' } */
export const DOSAD = { vcas: 2.5, skoro: 4.5 };
export function dosadnutie(T, { f = 0, H0 = null, vzem = T.v, vz = T.vz || 0, kolieska = false } = {}) {
  const dolu = Math.max(0, -vz), brzdil = f < -0.2 && H0 !== null, vcas = brzdil && H0 <= DOSAD.vcas, skoro = brzdil && H0 > DOSAD.skoro; vzem = Math.max(0, vzem);
  const zv = dolu + (skoro ? 2.2 : brzdil && !vcas ? 0.9 : 0) /* kto odtlačil privysoko, prepadne z výšky */, vh = vcas ? vzem * 0.25 /* včas odtlačená hrazda krídlo takmer zastaví, v bezvetrí sa dá dosadnúť na nohy */ : brzdil ? vzem * 0.6 : kolieska ? vzem * 0.3 : vzem, v = Math.hypot(vh * 0.5, zv) /* šmyk po zemi ublíži menej ako pád zhora */, uhol = Math.atan2(zv, Math.max(0.01, vzem));
  let druh, preco = '';
  if (zv > 5 || vh > 9) { druh = 'pad'; preco = zv > 5 ? (skoro ? 'skoro' : 'zvislo') : 'rychlo'; }
  else if (zv > 2.8 || vh > 5.5) { druh = 'tvrde'; preco = zv > 2.8 ? (skoro ? 'skoro' : 'zvislo') : brzdil ? 'rychlo' : 'neskoro'; }
  else if (!brzdil && kolieska && vzem > 1.5) druh = 'brucho';
  else if (vh > 2 || (brzdil && !vcas)) { druh = 'dobeh'; preco = skoro ? 'skoro' : brzdil ? (vcas ? 'rychlo' : 'skoro') : 'neskoro'; }
  else druh = 'makke';
  return { druh, v: +v.toFixed(2), vzem: +vzem.toFixed(2), vz: +(-dolu).toFixed(2), uhol: +uhol.toFixed(3), sila: +med((v - 3) / 9, 0, 1).toFixed(2), preco };
}

/** pomoc pri pristávaní na malú plochu: pilot drží brzdu a mieri na ňu. m = { x, z, y (stred plochy), r (polomer), drz (pomoc už beží, nepustí ho, ani keď ho bočný vietor stočí) }, zem(x, z) výška terénu, stromy ako pri narazStrom, w vietor.
 *  Vráti null alebo { vz, r, dnu }: ďalej vedie krídlo ponad koruny stromov na stred plochy a opravuje bočný vietor, nad plochou (dnu) ho plynulo položí na zem, aj keď priletelo vysoko. */
export function naPristatie(T, m, zem, stromy, w) {
  const dx = m.x - T.x, dz = m.z - T.z, D = Math.hypot(dx, dz) || 1, g = zem(T.x, T.z); if (g === null || D > 150) return null; const H = T.y - g, sx = -Math.sin(T.a), sz = -Math.cos(T.a);
  if (D < m.r) { if (H > 60) return null; const b = zem(T.x + sx * 4, T.z + sz * 4) ?? g; return { dnu: 1, r: 0, vz: med((b - g) / 4 * 7 - Math.max(1.4, H), -12, 4) }; }
  const ex = dx / D, ez = dz / D; if (T.y - m.y > 70 || T.y - m.y < -14 || sx * ex + sz * ez < (m.drz ? -0.3 : 0.6)) return null; let y = m.y + 7; for (const s of stromy(T.x + ex * 14, T.z + ez * 14, 20)) if (Math.hypot(s.x - m.x, s.z - m.z) > m.r - 6) y = Math.max(y, s.vrch + 2);
  const b = med((w[0] * -ez + w[1] * ex) / T.v, -0.7, 0.7), c = Math.sqrt(1 - b * b), hx = ex * c + ez * b, hz = ez * c - ex * b, u = Math.atan2(-hx, -hz) - T.a, uu = Math.atan2(Math.sin(u), Math.cos(u)); // nos trochu proti bočnému vetru
  return { dnu: 0, r: med(-uu * 2.2, -1, 1), vz: med((y - T.y) * (y > T.y ? 1.2 : 0.5), -7, 5) };
}

/** strom, do ktorého krídlo narazilo; stromy = funkcia (x, z, polomer) → zoznam { x, z, r (koruna), vrch } */
export function narazStrom(T, stromy) { for (const s of stromy(T.x, T.z, 12)) if (T.y < s.vrch - 0.6 && Math.hypot(T.x - s.x, T.z - s.z) < s.r * 0.75 + 2.6) return s; return null; }
/** najbližšie iné lietadlo a či sa krídla dotkli; ine = zoznam { x, y, z } */
export function blizko(T, ine) { let n = null; for (const q of ine) { const d = Math.hypot(q.x - T.x, q.z - T.z), v = Math.abs(q.y - T.y), D = Math.hypot(d, v); if (!n || D < n.D) n = { q, D, naraz: d < 8 && v < 2.6 }; } return n; }
