// Elektráreň na koľajniciach: zapínanie výroby prúdu. Stav je spoločný pre pohľad zvonku, kabínu aj misie.
// Zapína sa klikom na hlavnú páku v rozvádzači (prvok „dynamo“) alebo z misie cez zapniPrud(1).
export const PRUD = { zap: 0, f: 0, od: 0 };
/** f = rozbeh dynama 0 až 1, dá sa z neho brať aj jas dedinských svetiel; čas sa meria hodinami, preto netreba krok hry */
export function prud(t = performance.now()) { const dt = Math.min(0.2, Math.max(0, (t - PRUD.od) / 1000)); PRUD.od = t; PRUD.f += Math.max(-dt * 0.5, Math.min(dt * 0.35, PRUD.zap - PRUD.f)); return PRUD.f; }
export function zapniPrud(ano = 1) { PRUD.zap = ano ? 1 : 0; return PRUD.zap; }
/** miesta pod prístreškom v súradniciach vozidla, dopredu je −z: rušňovodič a dve miesta na lavici, tretie je na zadnej plošine vľavo od dverí a vpravo od nich sedí Domino; obaja pozerajú dozadu */
export const MIESTA = { vodic: { x: 0.44, z: -1.38, ry: 0 }, lavica: [{ x: -0.66, z: -0.62, ry: -Math.PI / 2 }, { x: -0.66, z: 0.02, ry: -Math.PI / 2 }], sedadlo: 1.22, plosina: { x: -0.66, z: 1.82, ry: Math.PI, sedadlo: 1.24 }, domino: { x: 0.66, z: 1.82, ry: Math.PI, sedadlo: 1.24 } };
