// Úpravy krajiny z map editora. Krajinu ďalej generuje hra z mapy, tu sú len rozdiely: čo sa má skryť (neskôr aj posunúť a pridať).
// Pridané športovisko: { k, t: 'ihr', d: 'ihrisko' alebo 'tribuna', p, q: druh (src/ihriska.js), l, w: rozmery v decimetroch, a: uhol v desatinách stupňa, po: povrch }. Pridaný strom: { k, t: 'strom', d: 'strom', p, q: druh (poradie v stromy.js), s: veľkosť, a: otočenie v stotinách radiánu }. Úprava: { k: kľúč, t: 'skry', d: druh, p: [lon·1e7, lat·1e7], r: polomer v metroch (len stromy) }. Plocha bez automatických stromov: { k, t: 'plocha', d: 'strom', p: stred, r: polomer opísaného kruhu, b: [dx, dy, …] rohy od stredu v 1e-7 stupňa }, ostávajú v nej len stromy zasadené v editore. Pridaný drobný objekt (lavička, lampa, tabuľa…): { k, t: 'obj', d: 'objekt', p, q: druh (src/drobne.js), a: uhol v desatinách stupňa, n: nápis }. Miesto je zemepisné, prežije aj novú verziu mapy.

import { Letiska, geom } from './letisko-prvky.js';

export const DRUHY = {
  dom: 'Dom', stanica: 'Staničná budova', stavba: 'Stavba', stoziar: 'Trakčný stožiar', znacka: 'Značka pri trati', lampa: 'Pouličná lampa', strom: 'Strom',
  lavicka: 'Lavička', lampast: 'Lampa na nástupišti', tabula: 'Tabuľa s názvom stanice', pristresok: 'Prístrešok', strecha: 'Strecha nástupišťa', zastavka: 'Autobusová zastávka', stlp: 'Elektrický stĺp', kontajner: 'Kontajnery', stojan: 'Stojan na bicykle', kos: 'Odpadkový kôš', kvetinac: 'Kvetináč', zabradlie: 'Zábradlie',
  most: 'Železničný most', cmost: 'Cestný most', tunel: 'Tunel', zarazadlo: 'Zarážadlo', auto: 'Zaparkované auto', balik: 'Balík slamy',
  ihrisko: 'Športovisko', tribuna: 'Tribúna', nastupiste: 'Nástupište', navestidlo: 'Návestidlo', priecestie: 'Priecestie', kolaj: 'Koľaj', objekt: 'Pridaný objekt', letisko: 'Letisko',
};
/** druhy, ktoré sa dajú skryť; ostatné majú v hre funkciu */
const NAST = ['lavicka', 'lampast', 'tabula', 'pristresok', 'strecha'], OKOL = ['zastavka', 'stlp', 'kontajner', 'stojan', 'kos', 'kvetinac', 'zabradlie'];
export const SKRYT = ['dom', 'stanica', 'stavba', 'stoziar', 'znacka', 'lampa', 'strom', 'ihrisko', 'tribuna', 'objekt', ...NAST, ...OKOL];
/** čísla vrstiev kamery v editore; 0 = terén, obloha a svetlá */
export const VR = { kolaje: 1, trakcia: 2, navestidla: 3, stanice: 4, domy: 5, stromy: 6, upravy: 7, letiska: 9 };
const B = 5000, STV = 20; // jemná mriežka na hľadanie (0,0005°) a štvorce na ukladanie (0,05°)
export const stvorec = (p) => Math.floor(p[0] / 1e7 * STV) + '_' + Math.floor(p[1] / 1e7 * STV);

/** leží zemepisné miesto a, b vo vyznačenej ploche? */
export const vPloche = (u, a, b) => { const P = u.b, x = a - u.p[0], y = b - u.p[1]; let v = false; for (let i = 0, j = P.length - 2; i < P.length; j = i, i += 2) if ((P[i + 1] > y) !== (P[j + 1] > y) && x < (P[j] - P[i]) * (y - P[i + 1]) / (P[j + 1] - P[i + 1]) + P[i]) v = !v; return v; };

export class Upravy {
  /** zoz = { štvorec: verzia } zverejnených úprav, url = adresa štvorca bez názvu */
  constructor(net, zoz, url) { this.net = net; this.zoz = zoz || {}; this.url = url || ''; this.stv = new Map(); this.let = new Letiska(net); this.nastav([]); this.let.nacitaj(((typeof window !== 'undefined' && window.MYTN_CONFIG) || {}).mapa?.let); }
  nastav(U) { this.U = new Map(); this.I = new Set(); this.O = new Set(); this.verO = (this.verO || 0) + 1; this.g = new Map(); this.let.vymaz(); for (const u of U) this.pridaj(u); }
  bunky(u) {
    if (u.t === 'let') return []; // letiská majú vlastné hľadanie
    const r = Math.max(2, u.r || 0), dx = r / 72000 * 1e7, dy = r / 111000 * 1e7, o = [];
    for (let a = Math.floor((u.p[0] - dx) / B); a <= Math.floor((u.p[0] + dx) / B); a++) for (let b = Math.floor((u.p[1] - dy) / B); b <= Math.floor((u.p[1] + dy) / B); b++) o.push(a + ',' + b); return o;
  }
  pridaj(u) { this.odober(u.k); this.U.set(u.k, u); if (u.t === 'let') this.let.pridaj(u); if (u.t === 'ihr') this.I.add(u); if (u.t === 'obj') { this.O.add(u); this.verO++; } for (const b of this.bunky(u)) { if (!this.g.has(b)) this.g.set(b, []); this.g.get(b).push(u); } }
  odober(k) { const u = this.U.get(k); if (!u) return null; this.U.delete(k); if (u.t === 'let') this.let.odober(k); this.I.delete(u); if (this.O.delete(u)) this.verO++; for (const b of this.bunky(u)) { const l = (this.g.get(b) || []).filter((q) => q.k !== k); if (l.length) this.g.set(b, l); else this.g.delete(b); } return u; }
  /** zemepisné miesto bodu v hre */
  gps(x, z) { const r = this.net.raw; return [Math.round((r.lon + x / r.kx) * 1e7), Math.round((r.lat - z / r.ky) * 1e7)]; }
  /** úprava, ktorá skrýva objekt druhu d na mieste x, z */
  naj(d, x, z) {
    if (!this.g.size) return null; const [a, b] = this.gps(x, z), l = this.g.get(Math.floor(a / B) + ',' + Math.floor(b / B)); if (!l) return null; const r = this.net.raw;
    if (d === 'strom') for (const u of l) if (u.t === 'plocha' && vPloche(u, a, b)) return u;
    for (const u of l) if (u.t === 'skry' && u.d === d && Math.hypot((u.p[0] - a) / 1e7 * r.kx, (u.p[1] - b) / 1e7 * r.ky) <= (u.r || 1.6)) return u; return null;
  }
  /** stromy zasadené v editore v štvorci od x0, z0 so stranou C: [úprava, x, z] */
  sadene(x0, z0, C) {
    if (!this.g.size) return []; const [a0, b1] = this.gps(x0, z0), [a1, b0] = this.gps(x0 + C, z0 + C), o = new Map();
    for (let a = Math.floor(a0 / B); a <= Math.floor(a1 / B); a++) for (let b = Math.floor(b0 / B); b <= Math.floor(b1 / B); b++) for (const u of this.g.get(a + ',' + b) || []) { if (u.t !== 'strom' || o.has(u.k)) continue; const x = this.net.X(u.p[0]), z = this.net.Z(u.p[1]); if (x >= x0 && x < x0 + C && z >= z0 && z < z0 + C) o.set(u.k, [u, x, z]); }
    return [...o.values()];
  }
  /** športoviská pridané v editore ako záznamy pre src/ihriska.js: [úprava, záznam, x, z] */
  ihriska() { const o = []; for (const u of this.I) o.push([u, [u.q, 0, 0, u.a, u.l, u.w, u.po, ...(u.q === 16 ? [1, 1] : [])], this.net.X(u.p[0]), this.net.Z(u.p[1])]); return o; }
  skr(d, x, z) { return !!this.naj(d, x, z) || this.let.skr(d, x, z); }
  /** stiahne zverejnené úpravy v okolí; nove(U) dostane úpravy z každého nového štvorca */
  load(x, z, R, nove) {
    const jobs = [this.let.caka]; for (const s in this.zoz) {
      if (this.stv.has(s)) continue; const [a, b] = s.split('_').map(Number), X = this.net.X((a + 0.5) / STV * 1e7), Z = this.net.Z((b + 0.5) / STV * 1e7); if (Math.max(Math.abs(X - x), Math.abs(Z - z)) > R + 3000) continue;
      this.stv.set(s, 1); jobs.push(fetch(this.url + s + '?v=' + this.zoz[s]).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((l) => { for (const u of l) this.pridaj(u); if (nove) nove(l); }).catch(() => { setTimeout(() => this.stv.delete(s), 8000); }));
    } return Promise.all(jobs);
  }
}

/** krajina na miestach úprav sa vygeneruje znova */
export function obnov(world, land, zoz, dost = 1e9, x0 = 0, z0 = 0) {
  for (const u of zoz) { if (u.t === 'let') { const z = land.up && land.up.let.Z.get(u.k); for (const e of [u, z]) if (e && e.q < 6) obnovLetisko(world, land, e); continue; } /* úprava mohla nahradiť alebo odstrániť základný prvok, ten ležal možno inde */ if (u.t === 'obj') continue; /* kreslí src/drobne.js */ const x = world.net.X(u.p[0]), z = world.net.Z(u.p[1]); if (Math.hypot(x - x0, z - z0) >= dost) continue; if (u.d === 'strom' && land.up && (u.t === 'strom' || land.up.U.has(u.k))) land.stromyNanovo(x, z, u.r || 0.5); else obnovMiesto(world, land, x, z, u.t === 'ihr' ? Math.hypot(u.l, u.w) / 20 + 6 : (u.r || 1) + (NAST.includes(u.d) ? 30 : u.d === 'ihrisko' || u.d === 'tribuna' ? 110 : 6)); }
  if (land.okolie && zoz.some((u) => OKOL.includes(u.d))) land.okolie.obnov();
}
/** krajina okolo miesta sa vygeneruje znova */
export function obnovMiesto(world, land, x, z, r = 2) {
  const C = 200; for (let a = Math.floor((x - r) / C); a <= Math.floor((x + r) / C); a++) for (let b = Math.floor((z - r) / C); b <= Math.floor((z + r) / C); b++) {
    const k = a + ',' + b, g = world.loaded.get(k); if (g) { world.dispose(g); world.loaded.delete(k); } const c = land.ch.get(k); if (c) { land.drop(c); land.ch.delete(k); }
  } land.trees.last = null;
}
/** pod prvkom letiska sa krajina vygeneruje znova po štvorcoch pozdĺž dĺžky, aj v diaľke */
function obnovLetisko(world, land, u) {
  const e = geom(world.net, u), S = new Set(), n = Math.max(1, Math.ceil(e.L / 50)), R = e.u.b ? Math.hypot(e.L, e.W) : e.W; land.fRe = true;
  for (let i = -n; i <= n; i++) { const x = e.x + e.dx * e.L * i / n, z = e.z + e.dz * e.L * i / n, r = R + 45; for (let a = Math.floor((x - r) / 200); a <= Math.floor((x + r) / 200); a++) for (let b = Math.floor((z - r) / 200); b <= Math.floor((z + r) / 200); b++) S.add(a + ',' + b); }
  for (const k of S) if (land.ch.get(k) || world.loaded.get(k)) { const [a, b] = k.split(',').map(Number); obnovMiesto(world, land, a * 200 + 100, b * 200 + 100, 2); }
}
