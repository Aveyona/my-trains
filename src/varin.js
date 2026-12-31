// Misie pre dvoch okolo vápenky Varín, ktoré nejdú podľa bežných úloh pri zastávkach: Dvaja pod hubicou (vapenkar), Biele topánky (agent) a Biele stopy (stopar). Povie Karcimu (src/karci.js), ktorú úlohu má druhý hráč práve robiť.
import { HUB_VOZ } from './varin-ulohy.js';
import { odtlacky } from './stopy.js';

export const VARIN_ROLE = ['vapenkar', 'agent', 'stopar'];
const DRZI = 170; // s, po ktorých vlak odíde aj bez odovzdania

export class Varin {
  /** h = { S, spol, snd, toast, online() → Online, posun() → Posun, udal, karci() → Karci, spr, scene, zem(x, z, y) } */
  constructor(h) { this.h = h; this.a = null; this.kl = ''; }
  /** poradie úlohy, ktorú má druhý hráč práve robiť, alebo −1 */
  teraz(d) {
    const { online, posun, udal, spol } = this.h; if (!spol.druhy()) return -1; const hot = (i) => (i >= 0 && !(d.kar >> i & 1) ? i : -1);
    if (d.rola === 'stopar') { const P = posun(); return P.u && P.u.sp ? hot(P.stopy.uloha) : -1; } const on = online(), c = on && on.cp; if (!c || !c.misia) return -1;
    if (d.rola === 'vapenkar') { const i = on.praca.hub.teraz(); if (i >= 0) return hot(i); const u = udal.u; return u && u.kr && u.faza === 'stoji' && /^xvar3/.test(u.k) ? hot(HUB_VOZ) : -1; }
    const a = this.a; return !a || c.misia.vl !== 'hvar2' ? -1 : a.f === 'hlada' ? hot(0) : a.f === 'stoji' ? hot(1) : -1;
  }
  /** koľko sekúnd má druhý hráč na úlohu; hľadanie za jazdy trvá až po predposlednú stanicu */
  limit(d, zakl) { return d.rola === 'agent' && !(d.kar & 1) ? 1e9 : d.rola === 'stopar' || d.rola === 'vapenkar' ? 170 : zakl; }
  /** vlak stojí a čaká na odovzdanie muža polícii */
  drzi(c) { const a = this.a; return !!(a && a.f === 'stoji' && a.c === c && a.t < DRZI); }
  /** riadok pre rušňovodiča */
  html() { const a = this.a; return a && a.txt ? `<div class="boc"><b>Tajný agent</b><span class="teraz">${a.txt}</span></div>` : ''; }
  agent(dt) {
    const { S, online, spol, karci, snd } = this.h, on = online(), c = on && S.online && on.cp, d = karci().d; if (!c || !c.misia || c.misia.vl !== 'hvar2' || c.hotovo) { this.a = null; return; } const a = this.a && this.a.c === c ? this.a : (this.a = { c, f: 'caka', t: 0, txt: '' }), dvaja = !!(d && d.vediem && d.rola === 'agent' && spol.druhy()), z = c.body.length - 1, zmen = (f, txt) => { a.f = f; a.t = 0; a.txt = txt; on.cpPanel(); };
    if (a.f === 'caka') { a.txt = 'Drž cestovný poriadok. Agent začne hľadať po odchode vlaku.'; if (dvaja && d.kar >> 1 & 1) zmen('koniec', 'Muž s bielymi topánkami je u polície.'); else if (S.v > 2 && c.i >= 1) zmen(c.i < z && !(dvaja && d.kar & 1) ? 'hlada' : dvaja && d.kar & 1 ? 'znamenie' : 'koniec', 'Agent hľadá medzi cestujúcimi muža s bielymi topánkami. Jazdi plynulo, nech si nič nevšimne.'); }
    else if (a.f === 'hlada') { if (dvaja && d.kar & 1) { snd.radio(0.8); const b = c.body.slice(c.i).find((q) => q.zast); a.st = b ? b.st : -1; on.radio('Tajný agent', `Mám ho. V stanici ${on.meno(a.st)} podrž vlak, kým ho neodvediem.`); zmen('znamenie', `Agent dal znamenie. V stanici ${this.h.esc(on.meno(a.st))} zastav a nechaj vlak stáť.`); } else if (c.i >= z && S.v > 2) { if (dvaja) karci().posli({ akcia: 'karstoj', i: 0, bez: 1 }); on.radio('Polícia', 'Muž s bielymi topánkami už vystúpil. Pokračujte do cieľa.'); zmen('koniec', 'Muž vlak opustil skôr, než ho agent našiel.'); } }
    else if (a.f === 'znamenie') { const b = c.body.find((q) => q.st === a.st); if (S.v < 0.05 && S.stopped === a.st && b && b.stav === 'stoji') zmen('stoji', 'Stoj. Agent odovzdáva muža policajtom na nástupišti.'); else if (b && b.stav && b.stav !== 'stoji') zmen('koniec', 'Vlak nezastavil, muž ušiel do davu.'); }
    else if (a.f === 'stoji') { a.t += dt; if (dvaja && d.kar >> 1 & 1) { on.radio('Tajný agent', 'Hotovo, polícia ho má. Môžeme ísť.'); zmen('koniec', 'Muž s bielymi topánkami je u polície.'); } else if (S.v > 1) { if (dvaja) karci().posli({ akcia: 'karstoj', i: 1, bez: 1 }); zmen('koniec', 'Vlak odišiel skoro, muž sa policajtom stratil.'); } }
  }
  /** stopár vidí vozne, ktoré rušňovodič odstavil, a biele stopy pri nich */
  stopar(d) {
    const { spr, S, scene, vlak } = this.h, V = d && !d.vediem && d.rola === 'stopar' && S.sleduj === d.s ? d.karv : null, kl = V ? JSON.stringify(V) + vlak.voz.length + (vlak.voz[0] ? 1 : 0) : ''; if (kl === this.kl) return; this.kl = kl; for (const o of spr.vsetky) if (String(o.id)[0] === 's') spr.zmaz(o.id); if (this.M) { scene.remove(this.M); this.M.dispose(); this.M = null; } if (!V) return; let ok = 1; (V.v || []).forEach((q, i) => { if (!spr.postav('s' + i, q)) ok = 0; }); if (!ok) { this.kl = ''; return; }
    if (V.z !== 0 && V.z !== 1) return; const T = spr.vsetky.find((o) => String(o.id)[0] === 's' && o.P.every((p) => p.e === V.T)), W = V.z ? vlak.voz : T ? T.voz : [], w = V.z ? W[W.length - 1] : W[0]; if (w) this.M = odtlacky(scene, w.G, w.z.len, 1, this.h.zem);
  }
  krok(dt) { this.t = (this.t || 0) + dt; if (this.t < 0.3) return; const T = this.t; this.t = 0; this.agent(T); this.stopar(this.h.spol.d); }
}
