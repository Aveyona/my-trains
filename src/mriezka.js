// Mapa štvorcov s kľúčom „x,z“, z ktorej sa dá čítať aj priamo číslami: na(x, z) neskladá text, preto je v miestach volaných tisíckrát za snímku oveľa rýchlejšia.
// Zapisuje sa ako doteraz textom. Čísla štvorcov musia byť od −16384 do 16383 (pri 50 m štvorcoch je to 819 km od stredu).
const cislo = (a, b) => (a + 16384) * 32768 + b + 16384, zTextu = (k) => { const i = k.indexOf(','); return cislo(+k.slice(0, i), +k.slice(i + 1)); };
export class Mriezka extends Map {
  constructor() { super(); this.C = new Map(); }
  set(k, v) { this.C.set(zTextu(k), v); return super.set(k, v); }
  delete(k) { this.C.delete(zTextu(k)); return super.delete(k); }
  clear() { this.C.clear(); super.clear(); }
  na(a, b) { return this.C.get(cislo(a, b)); }
}
