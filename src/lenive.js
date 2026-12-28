// Kreslenie, ktoré nikdy nečaká na grafickú kartu. Karta naraz pripravuje len niekoľko programov (otázka na hotový program by inak čakala
// za dlhým radom) a v jednej snímke sa prvýkrát použije najviac toľko nových, koľko dovolí prvych. Miesto v Three.js pridáva tools/zostav.mjs.
import { Sphere } from 'three';
const NARAZ = 6; // koľko programov smie karta pripravovať súčasne; pri väčšom rade by nestíhala ukazovať obraz
// Nové tvary a textúry sa na kartu posielajú po dávkach: celá stanica naraz (17 MB) zastavila obraz na štvrť sekundy.
const DAVKA = 3e6, MALE = 6e4, nahrate = new WeakSet();
const vaha = (o) => { const g = o.geometry; let n = g.index ? g.index.array.byteLength : 0; for (const k in g.attributes) n += (g.attributes[k].array || g.attributes[k].data.array).byteLength; for (const m of [].concat(o.material)) { const i = m && m.map && !nahrate.has(m.map) && m.map.image; if (i && i.width) n += i.width * i.height * 4; } return n; };
/** smie sa objekt nakresliť už v tejto snímke? */
export function smie(R, o) {
  if (nahrate.has(o.geometry)) return true; const n = vaha(o); if (R.davka <= 0 && n > MALE && !o.geometry.userData.hned) { R.caka++; return false; }
  R.davka -= n; nahrate.add(o.geometry); for (const m of [].concat(o.material)) if (m && m.map) nahrate.add(m.map); return true;
}
const gula = new Sphere();
/** je objekt v zábere a dosť veľký, aby ho bolo vidno? Veci pod pár bodov obrazu sa nekreslia: každé kreslenie stojí procesor rovnako, nech je akokoľvek malé */
export function vidno(R, fr, o, cam) {
  if (o.kusy) return o.kusy.vyber(fr, cam, R); // balík krajiny: každý štvorec sa skúša zvlášť
  if (o.isInstancedMesh && !o.count) return false; // prázdna hromada stojí procesor rovnako ako plná
  const g = o.geometry; let s = o.boundingSphere; if (s === undefined) { if (g.boundingSphere === null) g.computeBoundingSphere(); s = g.boundingSphere; } else if (s === null) { o.computeBoundingSphere(); s = o.boundingSphere; }
  gula.copy(s).applyMatrix4(o.matrixWorld); if (!fr.intersectsSphere(gula)) return false; const t = R.getRenderTarget(), e = cam.matrixWorld.elements, c = gula.center, d = Math.hypot(c.x - e[12], c.y - e[13], c.z - e[14]) - gula.radius; if (d < 20) return true;
  const px = gula.radius / d * cam.projectionMatrix.elements[5] * (t ? t.height : R.domElement.height) * 0.5, m = o.material; const min = t ? 2.5 : m.transparent && m.map && gula.radius < 1.5 ? 4 : 1.1; if (t) return px > min; return o.bolVidno = px > (o.bolVidno ? min * 0.75 : min); // čo už vidno, zmizne až keď je o štvrtinu menšie, inak by na hranici preblikávalo
  // nápisy na vozňoch sú čitateľné až zblízka
}
/** vykoná f a vráti počet vecí, ktoré sa ešte nenakreslili */
export function lenivo(R, f, prvych = 4, naraz = NARAZ) {
  const st = [R.lenive, R.caka]; R.lenive = true; R.caka = 0; R.nehotove = nehotove(R); R.prvych = prvych; R.naraz = naraz; R.davka = prvych > 4 ? Infinity : DAVKA; R.smie = smie; R.vidno = vidno; try { f(); } finally { const n = R.caka; [R.lenive, R.caka] = st; R.poslCaka = n; } return R.poslCaka;
}
export const nehotove = (R) => R.info.programs.reduce((a, p) => a + (p.uzPouzity || p.isReady() ? 0 : 1), 0);
