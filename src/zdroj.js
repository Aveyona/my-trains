// Odkiaľ hra berie mapu a výšky: najprv vlastné údaje krajín (server/mapy), pri výpadku alebo mimo pripravenej krajiny pôvodné služby.
import './stahuj.js';
const MAPA = 'https://tiles.openfreemap.org/planet', VYSKY = 'https://tiles.mapterhorn.com', cfg = () => (typeof window !== 'undefined' && window.MYTN_CONFIG) || {};
let P = null, chyb = 0, tpl = null;
/** fetch, ktorý sa po ms milisekundách vzdá; bez toho by na slabom mobilnom internete visel aj minúty */
export const sCasom = (u, ms, o = {}) => { const c = new AbortController(), t = setTimeout(() => c.abort(), ms); return fetch(u, { ...o, signal: c.signal }).finally(() => clearTimeout(t)); };
/** adresa vlastných dlaždíc platnej verzie alebo null */
export const vlastne = () => (P ||= !cfg().mapy ? Promise.resolve(null) : sCasom(cfg().mapy + '/platne', 4000).then((r) => (r.ok ? r.json() : null)).then((j) => (j && j.krajiny.length ? cfg().mapy + '/d/' + j.zn : null)).catch(() => null));
async function odNas(druh, z, x, y) { if (chyb >= 5) return null; const b = await vlastne(); if (!b) return null; try { const r = await sCasom(`${b}/${druh}/${z}/${x}/${y}`, 12000); if (r.ok) { chyb = 0; return r; } if (r.status !== 404) chyb++; } catch { chyb++; if (chyb === 5) setTimeout(() => { chyb = 0; }, 60000); } return null; }
/** dlaždica mapy (vektorová, schéma OpenMapTiles) ako Response; len = 1: iba z vlastných údajov, inak null */
export async function mapaDlazdica(z, x, y, len) { const r = await odNas('mapa', z, x, y); if (r || len) return r; const u = await (tpl ||= fetch(MAPA).then((q) => q.json()).then((j) => j.tiles[0]).catch(() => { tpl = null; return null; })); if (!u) throw new Error('404 mapa'); return fetch(u.replace('{z}', z).replace('{x}', x).replace('{y}', y)); }
/** výšky terénu ako Response */
export const vyskyDlazdica = async (z, x, y) => (await odNas('vysky', z, x, y)) || fetch(`${VYSKY}/${z}/${x}/${y}.webp`);
