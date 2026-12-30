// Vyššia odmena za vlak prevzatý z trate na dlhej trase. Rozhoduje server (includes/grafikon.php, mytn_dlha), hra ju len vopred ukáže.
// Dĺžka je plánovaný čas jazdy od prevzatia po cieľ; z každého státia sa ráta najviac 5 minút, meškanie sa neráta vôbec.
const STATIE = 3e5;
/** plánovaný čas jazdy vlaku T medzi zastávkami a a b v ms */
export function planMs(T, a, b = T.Z.length - 1) { let s = 0; for (let i = a + 1; i <= b; i++) s += T.Z[i].pr - T.Z[i - 1].od + (i < b ? Math.min(STATIE, T.Z[i].od - T.Z[i].pr) : 0); return s; }
/** metódy pre Online */
export const DLHA = {
  /** násobok eur podľa dĺžky; pásma [hodiny, násobok] posiela server */
  dlhaNas(ms) { const m = this.h.misieCfg && this.h.misieCfg(); let n = 1; for (const [h, k] of (m && m.dlha) || []) if (ms > h * 36e5) n = k; return n; },
  /** „4 h 20 min, dlhá trasa 3×“ */
  dlhaText(ms, nas = this.dlhaNas(ms)) { const m = Math.round(ms / 60000); return `${m >= 60 ? Math.floor(m / 60) + ' h ' : ''}${m % 60 || m < 60 ? m % 60 + ' min' : ''}`.trim() + (nas > 1 ? `, dlhá trasa ${String(nas).replace('.', ',')}×` : ''); },
};
