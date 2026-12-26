// Úpravy modelov od správcu (Depo → Správa modelov): názov, popis, technické údaje, farby, vozidlo v údržbe.
import { RUSNE } from './modely/rusne/index.js';
import { VAGONY } from './modely/vagony/index.js';

const zaloha = new Map();
export const POLIA = [['power', 'Výkon', 'kW', 1000], ['force', 'Ťažná sila', 'kN', 1000], ['mass', 'Hmotnosť', 't', 1000], ['vmax', 'Najvyššia rýchlosť', 'km/h', 1]];
export const model = (id) => VAGONY[id] || RUSNE.find((r) => 'R' + r.id === id);
/** použije úpravu u na model id (R350, B, EAS…); prázdna úprava vráti pôvodný stav */
export function pouzi(id, u = {}) {
  const m = model(id); if (!m) return; if (!zaloha.has(id)) zaloha.set(id, { nazov: m.nazov, popis: m.popis, spec: { ...m.spec } }); const z = zaloha.get(id);
  m.nazov = u.nazov || z.nazov; if (m.spec) { m.popis = u.popis || z.popis; for (const [k] of POLIA) m.spec[k] = (u.spec && +u.spec[k]) || z.spec[k]; m.zakladFarby = null; } // farby si platí každý hráč na svojom vozidle
  m.udrzba = !!u.udrzba;
}
export const povodne = (id) => { if (!zaloha.has(id)) pouzi(id, {}); return zaloha.get(id); };
export function vsetky(o) { for (const [id, u] of Object.entries(o || {})) pouzi(id, u); }
