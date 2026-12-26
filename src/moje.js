// Vlastné vozidlá hráčov. Kód „350q1a“ alebo „EASQ1A“ = typ, q a číslo kúpeného vozidla. Model sa odvodí od pôvodného typu,
// vzhľad (náter, nápisy, kresby, vylepšenia) sa načíta zo servera a doplní do už postaveného vozidla.
const VZHLAD = new Map(), CAKA = new Set(), ODVOD = new Map(), POSLUCH = new Set();
let url = '', cas = 0;
export const rozloz = (kod) => { const m = /^([a-z0-9]+?)q([0-9a-z]{1,8})$/i.exec(kod || ''); return m ? { typ: m[1], id: m[2] } : null; };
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

/** opotrebenie vlastných vozidiel hráča: kód → [kolesá, brzdy, motor] v stotinách percenta; cudzie vozidlá ho nemajú. Do 30 % sa nič nemení. */
const OPOT = new Map(), slabne = (kod, i, naj) => { const o = OPOT.get(kod); return o ? naj * Math.max(0, (o[i] - 3000) / 7000) : 0; };
export const opotrebenie = (kod) => OPOT.get(kod) || [0, 0, 0];
export function nastavOpotrebenie(kod, o) { OPOT.set(kod, o || [0, 0, 0]); const m = ODVOD.get(kod); if (m) m.prepocitaj(); }
const krat = (o, kluce, k) => { for (const q of kluce) if (o[q]) o[q] *= k; };
/** model vlastného rušňa odvodený od typu z */
export function odvodRusen(z, kod) {
  if (ODVOD.has(kod)) return ODVOD.get(kod); const m = Object.create(z); Object.assign(m, { id: kod, zaklad: z.id, moj: true, spec: { ...z.spec } });
  Object.defineProperty(m, 'nazov', { get: () => vzhlad(kod).m || z.nazov }); m.prepocitaj = () => { const d = VZHLAD.get(kod) || {}; Object.assign(m.spec, z.spec); krat(m.spec, ['power', 'force', 'motor'], (1 + 0.05 * (d.vy || 0)) * (1 - slabne(kod, 2, 0.2))); krat(m.spec, ['bv'], (1 + 0.06 * (d.br || 0)) * (1 - slabne(kod, 1, 0.25))); m.spec.opK = slabne(kod, 0, 1); };
  ODVOD.set(kod, m); vzhlad(kod); m.prepocitaj(); return m;
}
/** model vlastného vozňa; roz = rozmery a brzdy tohto kusa */
export function odvodVozen(z, kod, ROZ) {
  if (ODVOD.has(kod)) return ODVOD.get(kod); const m = Object.create(z), zr = z.roz || ROZ; Object.assign(m, { id: kod, zaklad: z.id, moj: true, roz: { ...zr } });
  Object.defineProperty(m, 'nazov', { get: () => vzhlad(kod).m || z.nazov }); m.prepocitaj = () => { const d = VZHLAD.get(kod) || {}; m.roz.bv = (zr.bv ?? zr.mass * 0.00065) * (1 + 0.08 * (d.br || 0)) * (1 - slabne(kod, 1, 0.25)); };
  ODVOD.set(kod, m); vzhlad(kod); m.prepocitaj(); return m;
}

// ---------------------------------------------------------------- ceny, rovnaký výpočet robí server (includes/garaz.php)
export function cenaUprav(stare, nove, rusen, zaklad, C) {
  const i = rusen ? 0 : 1; let e = 0; for (const [k, d] of [['f', 'plocha'], ['i', 'vnutro']]) { const a = stare[k] || {}, b = nove[k] || {}; for (const q of new Set([...Object.keys(a), ...Object.keys(b)])) if ((a[q] || '') !== (b[q] || '')) e += C[d][i]; }
  if ((stare.l || 0) !== (nove.l || 0)) e += C.lak[i]; if ((stare.s || '') !== (nove.s || '')) e += C.svetlo[i];
  for (const [k, d] of [['vy', 'vykon'], ['br', 'brzdy']]) e += Math.max(0, (nove[k] || 0) - (stare[k] || 0)) * Math.round(zaklad * C[d][i] / 100);
  const J = (v) => JSON.stringify(Object.keys(v).sort().map((k) => [k, v[k]])), mam = (stare.v || []).map(J); for (const v of nove.v || []) { const k = mam.indexOf(J(v)); if (k < 0) e += C[v.t][i]; else mam.splice(k, 1); } return e;
}
