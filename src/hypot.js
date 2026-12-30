// Rýchla náhrada Math.hypot pre celú hru: tools/zostav.mjs ňou pri zostavení nahradí každé Math.hypot(…) s dvoma alebo tromi číslami.
// Vstavaná funkcia chráni pred pretečením pri obrovských číslach, ktoré v hre nie sú, a je preto asi desaťkrát pomalšia. Volá sa tisíckrát za snímku.
export const mytnHypot = (a, b = 0, c = 0, d = 0) => Math.sqrt(a * a + b * b + c * c + d * d);
