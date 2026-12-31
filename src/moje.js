// Vlastné vozidlá hráčov. Kód „350q1a“ alebo „EASQ1A“ = typ, q a číslo kúpeného vozidla. Model sa odvodí od pôvodného typu,
// vzhľad (náter, nápisy, kresby, vylepšenia) sa načíta zo servera a doplní do už postaveného vozidla.
const VZHLAD = new Map(), CAKA = new Set(), ODVOD = new Map(), POSLUCH = new Set();
let url = '', cas = 0;
export const rozloz = (kod) => { const m = /^(gbq|[a-z0-9]+?)q([0-9a-z]{1,8})$/i.exec(kod || ''); return m ? { typ: m[1], id: m[2] } : null; };
/** typ vozidla bez čísla vlastného kusa */
export const typ = (kod) => { const r = rozloz(kod); return r ? r.typ : kod; };
export const nastavZdroj = (u) => { url = u || ''; };
/** f(kód) sa zavolá, keď sa vzhľad vozidla zmení */
export const priZmene = (f) => { POSLUCH.add(f); };
export function vzhlad(kod) { if (!VZHLAD.has(kod)) { VZHLAD.set(kod, {}); vypytaj(kod); } return VZHLAD.get(kod); }
export function nastavVzhlad(kod, d) { VZHLAD.set(kod, d || {}); const o = ODVOD.get(kod); if (o) o.prepocitaj(); for (const f of POSLUCH) f(kod); }
function vypytaj(kod) { if (!url) return; CAKA.add(kod); clearTimeout(cas); cas = setTimeout(nacitaj, 80); }
async function nacitaj() {
  const K = [...CAKA].slice(0, 80); for (const k of K) CAKA.delete(k); if (!K.length) return; if (CAKA.size) cas = setTimeout(nacitaj, 80);
  try { const r = await fetch(url + (url.includes('?') ? '&' : '?') + 'k=' + K.join(','), { credentials: 'omit' }), j = await r.json(); if (r.ok) for (const k of K) if (j[k]) nastavVzhlad(k, j[k]); } catch (e) { for (const k of K) VZHLAD.delete(k); /* skúsi sa znova pri ďalšom postavení */ }
}
/** iný hráč si zmenil vozidlá: načítať znova tie, ktoré už hra pozná */
export function obnov(K) { for (const k of K) if (rozloz(k) && VZHLAD.has(k)) vypytaj(k); }

/** stav vozidiel hráča: kód (pri požičaných typ) → čísla podľa src/stav.js v stotinách percenta. Do 30 % sa nič nemení. */
const NOVE = Array(11).fill(0), OPOT = new Map(), slabne = (kod, i, naj) => { const o = OPOT.get(kod); return o ? naj * Math.max(0, (o[i] - 3000) / 7000) : 0; };
export const opotrebenie = (kod) => OPOT.get(kod) || NOVE;
export function nastavOpotrebenie(kod, o) { OPOT.set(kod, o || NOVE); for (const m of [ODVOD.get(kod) || POZIC.get(kod), POZIC.get(kod + '+s')]) if (m) m.prepocitaj(); }
const POZIC = new Map();
/** údaje rušňa, na ktorom hráč jazdí: požičaný má vlastnú kópiu zoslabenú stavom, aby sa nemenili vlaky automatiky */
export function specHraca(m) { if (m.moj) return m.spec; const kl = m.id + (m.siroka ? '+s' : ''); let q = POZIC.get(kl); if (!q) { q = { spec: { ...m.spec } }; q.prepocitaj = () => { Object.assign(q.spec, m.spec); oslab(q.spec, m.id); }; POZIC.set(kl, q); } q.prepocitaj(); return q.spec; }
/** účinnosť bŕzd požičaného vozňa */
export const brzdaVozna = (id) => (rozloz(id) ? 1 : 1 - slabne(id, 1, 0.25));
// ---------------------------------------------------------------- vlastný vzhľad v misiách: vlak ostáva pôvodný typ (id, výkon aj opotrebenie), len sa kreslí vo farbách kúpeného kusu
const SKINY = new Map(), vyzera = (d) => !!d && ['f', 'i', 's', 'l', 'k', 'v'].some((k) => (typeof d[k] === 'object' && d[k] ? Object.keys(d[k]).length : d[k]));
/** kód kusu, ktorého vzhľad má typ vozidla dostať; sk = { typ: kód }, cudzie údaje sa overia */
export const skinPre = (id, sk) => { const k = sk && sk[id], r = typeof k === 'string' && rozloz(k); return r && r.typ === id ? k : ''; };
const SIROKE = new Map();
/** elektráreň požičaná v misii na bežné koľaje bez ohľadu na to, čo má hráč prepnuté: zamenRusen('elektraren', { ...skiny, sir: 1 }) */
export function naSirokej(m) { if (!m.spec.rozchod) return m; const k = m.skin || m.id; if (!SIROKE.has(k)) SIROKE.set(k, Object.assign(Object.create(m), { siroka: 1, spec: { ...m.spec, rozchod: 0 } })); return SIROKE.get(k); }
/** rušeň m vo farbách kusu podľa sk; sk.sir = na bežných koľajach; bez vhodného kusu vráti m */
export function vSkine(m, sk) { if (sk && sk.sir && m && typ(m.id) === 'elektraren') return naSirokej(vSkine(m, { ...sk, sir: 0 })); const k = m && !m.moj && skinPre(m.id, sk); if (!k) return m; let q = SKINY.get(k); if (!q) { vzhlad(k); SKINY.set(k, (q = Object.assign(Object.create(m), { zaklad: m.id, skin: k }))); } return q; }
/** ktorý kus dáva vzhľad: hráčom určený (G.vzhladm, prázdny = žiadny), inak prvý, ktorý je nejako upravený */
export function mojeSkiny(G) { const o = {}, U = (G && G.vzhladm) || {}; for (const v of (G && G.vozidla) || []) { const u = U[v.typ]; if (u === '' || o[v.typ]) continue; const urceny = u && G.vozidla.some((q) => q.kod === u); if (urceny ? v.kod === u : vyzera(v.d)) o[v.typ] = v.kod; } return o; }
/** vzhľady, ktoré vlak naozaj používa: posielajú sa ostatným hráčom */
export function skinyVlaku(m, voz) { const o = {}; if (m && m.skin) o[m.id] = m.skin; for (const w of voz) if (w.t && w.t.skin) o[w.t.m.id] = w.t.skin; return o; }
/** má vlastné vozidlo toto vylepšenie? (kódy v src/vylepsenia.js); požičané nemá nikdy */
export const maVyl = (kod, co) => { if (!rozloz(kod)) return false; const x = vzhlad(kod).x; return !!x && x.includes(co); };
/** má hráč kúpenú prestavbu elektrárne na bežné koľaje? G = garáž hráča; nezáleží na tom, ktorý rozchod má práve prepnutý (na serveri mytn_ma_prestavbu) */
export const maPrestavbu = (G) => ((G && G.vozidla) || []).some((v) => v.typ === 'elektraren' && !!(v.d && v.d.x && v.d.x.includes('sir')));
/** aká časť vozňov vlaku má vylepšenie, 0 až 1; K = kódy vozňov, ktoré sa rátajú */
export const podielVyl = (K, co) => (K.length ? K.filter((k) => maVyl(k, co)).length / K.length : 0);
const krat = (o, kluce, k) => { for (const q of kluce) if (o[q]) o[q] *= k; };
const oslab = (s, kod, vy = 1, br = 1) => { krat(s, ['power', 'force', 'motor'], vy * (1 - slabne(kod, 2, 0.2)) * (1 - slabne(kod, 3, 0.1))); krat(s, ['bv'], br * (1 - slabne(kod, 1, 0.25))); s.opK = slabne(kod, 0, 1); };
/** model vlastného rušňa odvodený od typu z */
export function odvodRusen(z, kod) {
  if (ODVOD.has(kod)) return ODVOD.get(kod); const m = Object.create(z); Object.assign(m, { id: kod, zaklad: z.id, moj: true, spec: { ...z.spec } });
  Object.defineProperty(m, 'nazov', { get: () => vzhlad(kod).m || z.nazov }); m.prepocitaj = () => { const d = VZHLAD.get(kod) || {}; Object.assign(m.spec, z.spec); oslab(m.spec, kod, 1 + 0.05 * (d.vy || 0), 1 + 0.06 * (d.br || 0)); m.spec.x = d.x || []; if (m.spec.x.includes('sir') && !d.uz) m.spec.rozchod = 0; /* prestavané na bežné koľaje 1435 mm */ };
  ODVOD.set(kod, m); vzhlad(kod); m.prepocitaj(); return m;
}
/** model vlastného vozňa; roz = rozmery a brzdy tohto kusa */
export function odvodVozen(z, kod, ROZ) {
  if (ODVOD.has(kod)) return ODVOD.get(kod); const m = Object.create(z), zr = z.roz || ROZ; Object.assign(m, { id: kod, zaklad: z.id, moj: true, roz: { ...zr } });
  Object.defineProperty(m, 'nazov', { get: () => vzhlad(kod).m || z.nazov }); m.prepocitaj = () => { const d = VZHLAD.get(kod) || {}, nos = z.tara && (d.x || []).includes('nos'); m.roz.mass = zr.mass + (nos ? Math.round((zr.mass - z.tara) * 0.1) : 0); /* zosilnený vozeň odvezie o desatinu viac */ m.roz.bv = (zr.bv ?? zr.mass * 0.00065) * (1 + 0.08 * (d.br || 0)) * (1 - slabne(kod, 1, 0.25)); };
  ODVOD.set(kod, m); vzhlad(kod); m.prepocitaj(); return m;
}

// ---------------------------------------------------------------- ceny, rovnaký výpočet robí server (includes/garaz.php)
export function cenaUprav(stare, nove, rusen, zaklad, C, zadarmo) {
  const i = rusen ? 0 : 1; let e = 0; for (const [k, d] of [['f', 'plocha'], ['i', 'vnutro']]) { const a = stare[k] || {}, b = nove[k] || {}; for (const q of new Set([...Object.keys(a), ...Object.keys(b)])) if ((a[q] || '') !== (b[q] || '')) e += C[d][i]; }
  if ((stare.l || 0) !== (nove.l || 0)) e += C.lak[i]; if ((stare.s || '') !== (nove.s || '')) e += C.svetlo[i];
  if (nove.k && nove.k !== stare.k && !(zadarmo || []).includes(nove.k)) e += C.kresba[nove.k][i];
  for (const [k, d] of [['vy', 'vykon'], ['br', 'brzdy']]) e += Math.max(0, (nove[k] || 0) - (stare[k] || 0)) * Math.round(zaklad * C[d][i] / 100);
  for (const k of nove.x || []) if (!(stare.x || []).includes(k)) e += C.vyl[k][0] + Math.round(zaklad * C.vyl[k][1] / 100);
  const J = (v) => JSON.stringify(Object.keys(v).sort().map((k) => [k, v[k]])), mam = (stare.v || []).map(J); for (const v of nove.v || []) { const k = mam.indexOf(J(v)); if (k < 0) e += C[v.t][i]; else mam.splice(k, 1); } return e;
}
