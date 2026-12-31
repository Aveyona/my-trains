// Misia Biele stopy: v jednom z ôsmich vozňov je schovaný špión a prezradia ho biele stopy od vápna. Vozne sa delia na polovice, po každom delení pribudnú stopy pri jednej z nich. Kroky posunu pridáva táto trieda, navigátor a pokyny robí src/posun.js.
import * as THREE from 'three';

const POKUTA = 45; // s za zle ukázanú polovicu
export const RAMPA = 11733;
const MP = new THREE.MeshBasicMaterial({ color: 0xf6f4ec, transparent: true, opacity: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
let GP = null;
/** biele odtlačky topánok, ktoré vedú k vozňu; G = vozeň, u = −1 predný, 1 zadný koniec, zem(x, z, y) = výška zeme */
export function odtlacky(scene, G, l, u, zem) {
  GP = GP || (() => { const a = new THREE.CircleGeometry(0.5, 12).scale(0.12, 0.2, 1).translate(0, -0.07, 0), b = new THREE.CircleGeometry(0.5, 10).scale(0.09, 0.1, 1).translate(0, 0.12, 0), g = new THREE.BufferGeometry(), p = [], n = []; for (const q of [a, b]) { const t = q.toNonIndexed(); p.push(...t.attributes.position.array); n.push(...t.attributes.normal.array); } g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); return g.rotateX(-Math.PI / 2); })();
  const n = 18, M = new THREE.InstancedMesh(GP, MP, n), v = new THREE.Vector3(), q = new THREE.Quaternion(), e = new THREE.Euler(), m = new THREE.Matrix4(), ja = new THREE.Vector3(1.9, 1.9, 1.9); G.updateWorldMatrix(true, false); const E = G.matrixWorld.elements, os = Math.atan2(E[8], E[10]);
  for (let i = 0; i < n; i++) { const s = i < n / 2 ? 1 : -1, k = i % (n / 2), f = k / (n / 2 - 1), x = s * (1.75 + f * 1.5), z = u * (l / 2 - 1.2 - f * 3.2) + (k % 2 ? 0.14 : -0.14); G.localToWorld(v.set(x, 0, z)); v.y = zem(v.x, v.z, G.matrixWorld.elements[13]) + 0.06; m.compose(v, q.setFromEuler(e.set(0, os + s * (Math.PI / 2 + 0.5), 0)), ja); M.setMatrixAt(i, m); }
  M.frustumCulled = false; M.renderOrder = 2; scene.add(M); return M;
}

export class Stopy {
  /** pos = Posun; k = () → Karci */
  constructor(pos) { this.pos = pos; this.h = pos.h; this.uloha = -1; }
  zacni(p) { this.zmaz(); return { n: p.voz / 2, T: p.sady[0].e, F: [...p.volne], r: 0, f: 'posun', vina: null, vid: 0 }; }
  zmaz() { this.uloha = -1; if (this.M) { this.h.scene.remove(this.M); this.M.dispose(); this.M = null; } }
  get spolu() { const K = this.h.karci && this.h.karci(), d = K && K.d; return d && d.vediem && d.rola === 'stopar' && this.h.druhy() ? d : null; }
  /** úlohu i robí druhý hráč: true = ešte ju nemá hotovú, false = hotovo alebo na ňu už netreba čakať */
  caka(i) { const d = this.spolu; if (!d) { this.uloha = -1; return false; } if (d.kar >> i & 1) { this.uloha = -1; return false; } if (this.uloha !== i) { this.uloha = i; this.od = performance.now(); } if (performance.now() - this.od > 170000) { this.uloha = -1; return false; } return true; }
  hotova(i) { const d = this.spolu; return !!(d && d.kar >> i & 1); }
  /** vlak stojí tak, že sa vozne dajú rozdeliť: vo dvojici ich odpojí stopár; true = rušňovodič čaká */
  odpaja(u, k) {
    const { spr, vlak } = this.h, i = u.sp.r * 2; if (!k.roz || !this.spolu) return false; if (this.caka(i)) { this.pos.pokyn(`Rozdeľ vozne: ${k.n} ostáva stáť`, { t: 'Stoj a počkaj, stopár odpája vozne.', p: 'Keď zakýva, pôjdeme ďalej.' }); return true; }
    if (this.hotova(i)) { spr.odpoj(vlak.voz.length - k.n); return true; } return false;
  }
  /** skupiny vozňov: [pri rušni, odstavené] */
  skupiny(u) { const { spr, vlak } = this.h, o = spr.vsetky.filter((q) => String(q.id)[0] === 'm' && spr.konce(q).every((z) => z.l.e === u.sp.T)).sort((a, b) => a.voz.length - b.voz.length)[0]; return [vlak.voz, o ? o.voz : []]; }
  kresli(u) { if (this.M) return; const V = this.skupiny(u)[u.sp.vina ? 0 : 1]; if (!V.length) return; const w = u.sp.vina ? V[V.length - 1] : V[0], g = this.h.vlak.voz.length ? this.h.vlak.voz[this.h.vlak.voz.length - 1].G : this.h.telo(), p = w.G.worldToLocal(g.getWorldPosition(new THREE.Vector3())); this.M = odtlacky(this.h.scene, w.G, w.z.len, u.sp.vina ? (V.length > 1 ? -1 : 1) * (p.z < 0 ? 1 : -1) || 1 : Math.sign(p.z) || 1, this.h.zem); }
  /** hráč klikol v paneli */
  klik(i) { const u = this.pos.u, s = u && u.sp; if (!s || s.f !== 'citaj') return; const { toast, snd } = this.h; if (i < 2) { if (s.rozm) { s.rozm = 0; toast('Po náraze sú stopy rozmazané, pozri sa ešte raz.', 'bad'); } else { s.vid |= 1 << i; snd.beep(880, 0.06); s.pos = i; } } else if ((i === 3) === !s.vina) this.dalej(u); else { u.t += POKUTA; snd.beep(300, 0.3); toast(`Vedľa, je tam prázdno. Stratil si ${POKUTA} sekúnd.`, 'bad'); s.vid = 0; } this.pos.t = 0; this.pos.krok(0.5); }
  /** polovica je známa, pridá ďalšie kroky posunu */
  dalej(u) {
    const s = u.sp, vina = s.vina; this.zmaz(); s.r++; s.vid = 0; s.vina = null; s.f = 'posun'; this.h.snd.beep(1100, 0.2); this.h.toast(`<b>Špión je ${vina ? 'pri rušni' : 'medzi odstavenými vozňami'}.</b> ${s.n > 1 ? `Podozrivé vozne: ${s.n}, deľ ďalej.` : 'Ostal jediný vozeň, odvez ho k rampe.'}`, 'ok');
    if (!vina) u.kroky.push({ odstav: s.F.shift(), n: s.n }, { vezmi: s.T }); if (s.n === 1) { s.f = 'rampa'; u.kroky.push({ odstav: RAMPA, n: 1 }); return; } s.n /= 2; if (vina) s.T = s.F.shift(); u.kroky.push({ odstav: s.T, n: s.n, roz: 1 });
  }
  /** všetky zadané kroky sú hotové; true = misia ešte pokračuje */
  krok(u) {
    const s = u.sp; if (s.f === 'hotovo') return false;
    if (s.f === 'rampa') { if (this.caka(6)) { this.pos.pas(null); this.pos.pokyn('Vozeň je pri rampe', { t: 'Stoj a počkaj, stopár volá políciu.', p: 'Ešte otvoriť dvere a je to.' }); return true; } this.zmaz(); s.f = 'hotovo'; this.h.toast('<b>Policajti otvorili vozeň.</b> Vo vnútri bol špión, vzorky a veľmi biele topánky.', 'ok', 9000); return false; }
    if (s.f !== 'citaj') { s.f = 'citaj'; s.vina = Math.random() < 0.5 ? 1 : 0; this.pos.pas(null); } this.kresli(u); const i = s.r * 2 + 1, m = ['pri rušni', 'odstavené'], co = `Podozrivé vozne: ${s.n * 2}`; if (this.caka(i)) { this.pos.pokyn(co, { t: 'Stoj a počkaj, stopár hľadá čerstvé stopy.', p: `${s.n} ${s.n === 1 ? 'vozeň stojí' : 'vozne stoja'} odpojené, ${s.n} máš pri rušni.` }); return true; } if (this.hotova(i)) { this.dalej(u); return true; }
    const V = s.vid, text = s.pos === undefined || !V ? 'Pozri sa na zem pri oboch častiach. Špión nechal biele stopy len pri jednej.' : (s.pos === 0) === !!s.vina ? `<b>Vozne ${m[s.pos]}:</b> čerstvé biele stopy idú až pod vozeň.` : `<b>Vozne ${m[s.pos]}:</b> len starý prach z nakládky, nikto tadiaľ nešiel.`;
    this.pos.vypis(co, `<strong class="teraz">${text}</strong>`, false, [], 1, `<button type="button" data-q="stopa" data-i="0">Pozrieť vozne pri rušni</button><button type="button" data-q="stopa" data-i="1">Pozrieť odstavené vozne</button>${V === 3 ? '<button type="button" data-q="stopa" data-i="2">Špión je pri rušni</button><button type="button" data-q="stopa" data-i="3">Špión je v odstavených</button>' : ''}`); return true;
  }
  /** pre stopára: vozne, ktoré rušňovodič odstavil, a pri ktorých sú stopy */
  preDruheho(u) { const { spr } = this.h, V = spr.vsetky.filter((q) => String(q.id)[0] === 'm').slice(0, 5).map((o) => spr.zapis(o)).map(({ voz, P, e, s, d }) => ({ voz, P, e, s, d })), s = u.sp; return { v: V, z: s.f === 'citaj' ? s.vina : -1, T: s.T }; }
}
