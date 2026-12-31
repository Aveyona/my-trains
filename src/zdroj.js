// Odkiaľ hra berie mapu a výšky: najprv vlastné údaje krajín (server/mapy), pri výpadku alebo mimo pripravenej krajiny pôvodné služby.
import './stahuj.js';
const MAPA = 'https://tiles.openfreemap.org/planet', VYSKY = 'https://tiles.mapterhorn.com', cfg = () => (typeof window !== 'undefined' && window.MYTN_CONFIG) || {};
let P = null, chyb = 0, tpl = null;
/** fetch, ktorý sa po ms milisekundách vzdá; bez toho by na slabom mobilnom internete visel aj minúty */
export const sCasom = (u, ms, o = {}) => { const c = new AbortController(), t = setTimeout(() => c.abort(), ms); return fetch(u, { ...o, signal: c.signal }).finally(() => clearTimeout(t)); };
/** adresa vlastných dlaždíc platnej verzie alebo null */
const pamat = (v) => { try { if (v) localStorage.setItem('mytn_mapy_zn', v); return localStorage.getItem('mytn_mapy_zn'); } catch { return null; } };
/** bez spojenia sa použije posledná známa verzia: jej dlaždice môžu byť ešte v pamäti prehliadača; o pol minúty sa skúsi znova */
const nahradne = () => { setTimeout(() => { P = null; }, 30000); const z = pamat(); return z ? cfg().mapy + '/d/' + z : null; };
export const vlastne = () => (P ||= !cfg().mapy ? Promise.resolve(null) : sCasom(cfg().mapy + '/platne', 4000).then((r) => (r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)))).then((j) => { if (!j || !j.krajiny.length) return null; pamat(j.zn); return cfg().mapy + '/d/' + j.zn; }).catch(nahradne));
async function odNas(druh, z, x, y) { if (chyb >= 5) return null; const b = await vlastne(); if (!b) return null; try { const r = await sCasom(`${b}/${druh}/${z}/${x}/${y}`, 12000); if (r.ok) { chyb = 0; return r; } if (r.status !== 404) chyb++; } catch { chyb++; if (chyb === 5) setTimeout(() => { chyb = 0; }, 60000); } return null; }
/** dlaždica mapy (vektorová, schéma OpenMapTiles) ako Response; len = 1: iba z vlastných údajov, inak null */
export async function mapaDlazdica(z, x, y, len) { const r = await odNas('mapa', z, x, y); if (r || len) return r; const u = await (tpl ||= fetch(MAPA).then((q) => q.json()).then((j) => j.tiles[0]).catch(() => { tpl = null; return null; })); if (!u) throw new Error('mapa: bez spojenia'); return sCasom(u.replace('{z}', z).replace('{x}', x).replace('{y}', y), 20000); }
/** výšky terénu ako Response */
export const vyskyDlazdica = async (z, x, y) => (await odNas('vysky', z, x, y)) || sCasom(`${VYSKY}/${z}/${x}/${y}.webp`, 20000);
