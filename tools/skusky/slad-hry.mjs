// Riešenie hier zo sladovne len z toho, čo je v paneli: text a názvy tlačidiel, ako ich vidí hráč. Vráti poradie tlačidla. Používa karci.mjs (dvojica) a karci-jazda.mjs (celá jazda).
export function riesSlad(text, tl) {
  const i = (r) => tl.findIndex((t) => r.test(t)), T = text.replace(/<[^>]+>/g, '');
  if (i(/Toto je falošné/) >= 0) { if (/Hrubé sito 2,5 mm: neprepadlo. Jemné sito 2,2 mm: prepadlo/.test(T)) return i(/falošné/); const s = i(/^(\d )?(Hrubé|Jemné) sito/); return s >= 0 ? s : i(/Ďalšie/); }
  if (i(/Hotovo, ideme/) >= 0) return i(/Hotovo/);
  if (/Za rušňom:/.test(T)) { /* slad na 1. koľaj, syr na 2., potom späť slad a nakoniec syr */ const [, v, a] = T.match(/Za rušňom: ([^.]*)\. 1\. koľaj: ([^.]*)\. 2\. koľaj: ([^.]*)\./), syr = T.match(/2\. koľaj: ([^.]*)\./)[1].includes('syr'); if (!syr) return /slad$/.test(v) ? i(/Posledný na 1/) : i(/Posledný na 2/); return a !== 'prázdna' ? i(/z 1\. koľaje/) : i(/z 2\. koľaje/); }
  if (i(/Odovzdať/) >= 0) { const F = Object.fromEntries([...T.split('Motúz: ')[1].split('.')[0].matchAll(/(\S+) má ([^,]+)/g)].map((m) => [m[1], m[2]])), mam = Object.fromEntries([...T.split('Na vozíku: ').pop().matchAll(/(\d+)× ([^\s,.]+)/g)].map((m) => [m[2], +m[1]])); for (const m of T.matchAll(/(\d+) vr\S+, (\S+) slad/g)) if ((mam[F[m[2]]] || 0) < +m[1]) return tl.findIndex((t) => t.toLowerCase().includes(F[m[2]])); return i(/Odovzdať/); }
  return -1;
}
