// Stále číslo z textu (rovnaké u všetkých hráčov), samostatne bez Three.js, aby ho mohli použiť aj stránky bez hry.
export const zRetazca = (t) => { let h = 7; for (let i = 0; i < t.length; i++) h = Math.imul(h, 31) + t.charCodeAt(i) | 0; return h; };
