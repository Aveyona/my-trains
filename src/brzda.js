// Brzdenie podľa brzdiacej hmotnosti. Každé vozidlo má mass (kg) a bv = brzdiacu hmotnosť v tonách, ako ju majú skutočné vozidlá napísanú na skrini.
// Spomalenie pri rýchlobrzde sa odvodzuje z brzdiacich percent: a = 0,19 + 0,6 · λ, kde λ = brzdiaca hmotnosť / hmotnosť. Plná prevádzková brzda dáva 80 %.
export const ROT = 1.08; // rotujúce hmoty
/** spomalenie pri rýchlobrzde v m/s² */
export const spomalenie = (o) => (o.mass ? 0.19 + 600 * (o.bv ?? o.mass * 0.00065) / o.mass : 0);
/** brzdná sila v N pri tlaku vo valci 4 bar (rýchlobrzda má 5 barov, teda 1,25-násobok); bez udaného bv platí 65 %, bežný ložený nákladný vozeň */
export const silaBrzdy = (o) => spomalenie(o) * o.mass * ROT / 1.25;
/** zábrzdná dráha z rýchlosti v km/h na rovine vrátane nábehu brzdy */
export const draha = (o, v) => { v /= 3.6; return v * 1.2 + v * v / 2 / spomalenie(o); };
/** hmotnosť a brzdenie vozňa podľa toho, koľko nákladu vezie; tara = hmotnosť prázdneho v kg, w.nal = 0 až 1. Prázdny vozeň má páku brzdy v polohe „prázdny“, preto brzdí menšou silou */
export const vaha = (w) => { const z = w.z, t = w.t.m.tara, k = w.nal ?? 1; if (!t || k > 0.995) return z; const mass = t + (z.mass - t) * k, bv = z.bv ?? z.mass * 0.00065; return { mass, bv: Math.min(bv, mass * 0.0009 * bv / (z.mass * 0.00065)) }; };
