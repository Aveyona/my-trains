// Štartovisko závesných rogál a paraglajdov na Prednom Choči: čistina v lese podľa leteckej snímky a laserového merania (ÚGKK SR, CC BY 4.0), v skutočnosti udržiavaná lúka s lavičkami a výhľadom na juh.
// Stavba len drží les mimo čistiny a dáva jej trávu, terén nemení. Lavičky, rogalá a ľudí kreslí src/choc.js, lebo stoja na svahu.
import { stavebnica } from '../stanice/stavebnica.js';
import { spolu } from './film.js';
import { CISTINA, STRED } from '../../choc-udaje.js';

const K = Math.cos(STRED[1] * Math.PI / 180) * 111320, pts = CISTINA.map(([lo, la]) => [(lo - STRED[0]) * K, -(la - STRED[1]) * 111250]);
export const startChoc = {
  nazov: 'Štartovisko Predný Choč', druh: 'štartovisko závesného lietania', holy: 1, p: STRED.map((q) => Math.round(q * 1e7)), os: [1, 0], podlazia: 1, nm: 1172, zem: 0, oblast: 1, stred: [0, 0], dosah: 60,
  obrys: [[-1, -1], [1, -1], [1, 1], [-1, 1]], casti: [], uzemia: [pts], povrch: [{ pts, farba: '#7d9a4c', maska: '#d80000' }],
  postav: (nazov, textMat) => { const S = stavebnica({ F: 0 }, textMat); S.b.box(0, -6, 0, 0.3, 0.3, 0.3, 0x8a8a80); return spolu(S); }, // prázdna stavba by nemala čo kresliť, kameň je hlboko pod zemou
};
