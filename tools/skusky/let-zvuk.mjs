// Zvuky lietania (src/let-zvuk.js) bez prehliadača, s napodobeninou Web Audio: či sa zapoja do správnych skupín hlasitosti, či vietor silnie s rýchlosťou, motor s plynom,
// variometer pípa pri stúpaní častejšie a vyššie, hučí pri silnom klesaní, na zemi mlčí, a či sa po vyp() všetko stíši. node tools/skusky/let-zvuk.mjs (sekunda)
import { LetZvuk, pipanie, VARIO } from '../../src/let-zvuk.js';
let zle = 0; const ok = (p, t) => { console.log((p ? '  ok  ' : '  ZLE ') + t); if (!p) zle++; };
const par = (v) => ({ value: v, setTargetAtTime(x) { this.value = x; } });
const uzol = (c, x = {}) => ({ c, von: [], connect(d) { this.von.push(d); return d; }, disconnect() { this.von = []; }, start() {}, stop() { this.stop_ = 1; }, ...x });
const ctx = () => { const c = { currentTime: 0, state: 'running', sampleRate: 48000 }; return Object.assign(c, { createGain: () => uzol(c, { gain: par(1) }), createBiquadFilter: () => uzol(c, { frequency: par(0), Q: par(1) }), createOscillator: () => uzol(c, { frequency: par(0) }), createBufferSource: () => uzol(c, {}) }); };
const zvuk = () => { const c = ctx(), g = Object.fromEntries(['lok', 'priroda', 'jazda', 'upoz'].map((k) => [k, { sk: k }])); return { c, g, buf: { duration: 2 }, B: [], H: [], beep(hz, l, v) { this.B.push([c.currentTime, hz, l, v]); }, hit(v) { this.H.push([c.currentTime, v]); } }; };
const bez = (Z, s, q, sek) => { for (let i = 0; i < sek * 50; i++) { s.c.currentTime += 0.02; Z.krok(q); } };
{ // závesné rogalo
  const s = zvuk(), Z = new LetZvuk(s, { vario: 1, beh: 1 }); Z.krok({ v: 0, let: 0 }); const N = Z.N;
  ok(N && N.G.every((g) => g.von.length === 1 && g.von[0].sk), 'každý zvuk ide do skupiny hlasitosti z Nastavení'); ok(!N.mG, 'rogalo bez motora nemá zvuk motora');
  bez(Z, s, { v: 6, let: 0 }, 2); ok(s.H.length >= 5 && !s.B.length, `rozbeh: kroky ${s.H.length}, variometer mlčí`); const krokov = s.H.length;
  bez(Z, s, { v: 10, let: 1, vs: 0 }, 1); const pomaly = N.vG.gain.value; bez(Z, s, { v: 26, let: 1, vs: -1 }, 1); ok(N.vG.gain.value > pomaly * 3 && N.lG.gain.value > 0, 'vietor s rýchlosťou silnie a laná začnú hvízdať'); ok(s.H.length === krokov && !s.B.length && N.kG.gain.value === 0, 'vo vzduchu bez krokov, pri bežnom kĺzaní variometer mlčí');
  const rovno = N.pG.gain.value; Z.krok({ v: 26, let: 1, vs: -1, r: 0.5 }); ok(N.pG.gain.value > rovno, 'v zákrute sa plachta trepoce viac');
  s.B.length = 0; bez(Z, s, { v: 12, let: 1, vs: 1 }, 4); const a = s.B.length, hz1 = s.B[0][1]; s.B.length = 0; bez(Z, s, { v: 12, let: 1, vs: 4 }, 4); ok(a >= 6 && s.B.length > a * 1.5 && s.B[0][1] > hz1, `stúpanie 1 m/s pípne ${a}-krát za 4 s, 4 m/s ${s.B.length}-krát a vyššie`);
  bez(Z, s, { v: 20, let: 1, vs: VARIO.dole - 2 }, 1); ok(N.kG.gain.value > 0, 'silné klesanie: súvislý tón'); bez(Z, s, { v: 8, let: 0, vs: 0, brucho: 1 }, 0.1); ok(N.kG.gain.value === 0 && N.zG.gain.value > 0, 'po dosadnutí tón stíchne a ozve sa kĺzanie po tráve');
  Z.vyp(); ok(N.G.every((g) => g.gain.value === 0) && N.Z.every((z) => z.stop_) && !Z.N, 'vyp() všetko stíši a zastaví'); Z.krok({ v: 5, let: 1 }); ok(Z.N && Z.N !== N, 'po vypnutí sa vie zapojiť znova');
}
{ // motorové rogalo
  const s = zvuk(), Z = new LetZvuk(s, { motor: 1 }); Z.krok({ v: 0, let: 0, plyn: 0.08 }); const N = Z.N, volno = [N.mG.gain.value, N.m1.frequency.value];
  Z.krok({ v: 15, let: 0, plyn: 1 }); ok(N.mG.gain.value > volno[0] * 2 && N.m1.frequency.value > volno[1] * 1.5 && N.mG.von[0].sk === 'lok', 'motor s plynom silnie a stúpa, patrí do skupiny motorov'); ok(N.zG.gain.value > 0 && !s.H.length, 'na zemi hrajú kolesá, nie kroky');
  bez(Z, s, { v: 24, let: 1, vs: 3, plyn: 0.66 }, 2); ok(!s.B.length && N.zG.gain.value === 0, 'motorové rogalo nepípa a vo vzduchu kolesá mlčia');
  const c2 = ctx(); s.c = c2; Z.krok({ v: 24, let: 1, plyn: 0.66 }); ok(Z.N.c === c2, 'po novom spustení zvuku hry sa zapojí do nového');
}
ok(pipanie(0.3).po > pipanie(3).po && pipanie(99).hz === 1500, 'pípanie má strop');
{ const Z = new LetZvuk({ c: null }, {}); Z.krok({ v: 5, let: 1 }); Z.vyp(); ok(!Z.N, 'bez spusteného zvuku nič nerobí a nespadne'); }
console.log(zle ? `${zle} ZLE` : 'všetko v poriadku'); process.exit(zle ? 1 : 0);
