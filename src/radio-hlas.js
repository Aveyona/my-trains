// Hlas cez vysielačku: hovorí sa, len kým hráč drží tlačidlo. Mikrofón je inak vypnutý. Hlas ide cez náš server (server/premavka/hlas.mjs), nikde sa neukladá a hráči nevidia svoje adresy.
import { zabal, rozbal, VZORIEK } from './adpcm.js';
export const NAJ = 30000; // najdlhšie jedno vysielanie
const PREDSTIH = 0.18;
const NAHRAJ = `registerProcessor('mytn-mik',class extends AudioWorkletProcessor{constructor(){super();this.o=new Float32Array(${VZORIEK});this.n=0;this.s=0;this.k=0;this.f=0}process(I){const x=I[0][0];if(!x)return true;const r=sampleRate/8000;for(const v of x){this.s+=v;this.k++;if(++this.f>=r){this.f-=r;this.o[this.n++]=this.s/this.k;this.s=this.k=0;if(this.n===${VZORIEK}){this.port.postMessage(this.o.slice());this.n=0}}}return true}});`;

export class RadioHlas {
  /** h = { spoj() → Spojenie, volaj(telo) → odpoveď webu, snd, zap() = hráč chce počuť hlas, jazdi(), meno(id), toast(t, c), zmena(stav), stlmeni() → čísla hráčov } */
  constructor(h) { this.h = h; this.ja = 0; this.on = null; this.zac = 0; this.plati = 0; this.podpis = ''; this.da = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.AudioWorkletNode); addEventListener('blur', () => this.pusti()); document.addEventListener('visibilitychange', () => { if (document.hidden) this.pusti(); }); setInterval(() => this.prihlas(), 4000); }
  /** lístok na hlas vydá web na 5 minút; kto má zákaz, nedostane ho */
  async prihlas() {
    const s = this.h.spoj(), ma = s && s.prihl; if (!ma || !this.h.jazdi() || !this.h.zap()) { if (this.w && ma && !this.h.zap()) s.posli({ k: 'hlas', on: 0 }); this.w = null; this.plati = 0; return; }
    const S = this.h.stlmeni().join(); if (this.w === s.w && performance.now() < this.plati && S === this.podpis) return; if (this.bezi || performance.now() < (this.dalsi || 0)) return; this.bezi = 1; const w = s.w;
    try { const r = await this.h.volaj({ akcia: 'hlas' }); this.dovod = r.dovod || ''; if (r.listok && s.w === w) { s.posli({ k: 'hlas', on: 1, t: r.listok, S: this.h.stlmeni().slice(0, 200) }); this.caka = w; this.dalsi = performance.now() + 20000; this.podpis = S; } else this.dalsi = performance.now() + 60000; } catch (e) { this.dalsi = performance.now() + 60000; } this.bezi = 0;
  }
  get hotovy() { const s = this.h.spoj(); return !!(this.w && s && s.w === this.w); }
  stav(t) { this.h.zmena(t ? { t, ja: !!this.ja, id: this.on ? this.on.id : 0 } : null); }
  /** hráč stlačil tlačidlo */
  async stlac() {
    if (this.zac || !this.h.jazdi()) return; if (!this.da) return this.h.toast('Tento prehliadač nevie poslať hlas.', 'bad'); if (!this.h.zap()) return this.h.toast('Hlas máš vypnutý v nastavení vysielačky.'); if (this.dovod) return this.h.toast(this.dovod, 'bad'); if (!this.hotovy) { this.prihlas(); return this.h.toast('Hlas teraz nie je pripojený, skús to o chvíľu.'); } if (this.on) return this.h.toast('Kanál je obsadený, hovorí ' + this.h.meno(this.on.id) + '.');
    const c = this.h.snd.c; if (!c || c.state === 'closed') return; const z = (this.zac = {}); let m = null; try { m = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); } catch (e) { if (this.zac === z) this.zac = 0; return this.h.toast(e.name === 'NotAllowedError' ? 'Mikrofón je zakázaný. Povolíš ho v prehliadači pri adrese stránky.' : 'Mikrofón sa nenašiel.', 'bad'); }
    z.m = m; if (this.zac !== z) { for (const t of m.getTracks()) t.stop(); if (!this.poucil) { this.poucil = 1; this.h.toast('Mikrofón je povolený. Podrž tlačidlo a hovor, po pustení sa vypne.', 'ok'); } return; }
    try { if (this.mod !== c) { const u = URL.createObjectURL(new Blob([NAHRAJ], { type: 'text/javascript' })); await c.audioWorklet.addModule(u); URL.revokeObjectURL(u); this.mod = c; } } catch (e) { return this.pusti(); } if (this.zac !== z) return void m.getTracks().forEach((t) => t.stop());
    z.s = c.createMediaStreamSource(m); z.n = new AudioWorkletNode(c, 'mytn-mik', { numberOfOutputs: 0 }); z.a = { p: 0, i: 0 }; z.n.port.onmessage = (e) => { if (this.zac !== z || !this.ja) return; const w = this.w, b = zabal(e.data, z.a); if (w && w.readyState === 1 && w.bufferedAmount < 8000) w.send(b); }; z.s.connect(z.n); this.poslal = this.h.spoj().posli({ k: 'vys', on: 1 }); if (!this.poslal) return this.pusti(); z.t = setTimeout(() => { this.pusti(); this.h.toast('Vysielanie trvalo 30 sekúnd, kanál sa uvoľnil.'); }, NAJ);
  }
  /** pustenie tlačidla, strata okna alebo koniec jazdy: mikrofón sa hneď vypne */
  pusti() { const z = this.zac; if (!z) return; this.zac = 0; clearTimeout(z.t); if (z.n) { z.n.port.onmessage = null; z.s.disconnect(); } if (z.m) for (const t of z.m.getTracks()) t.stop(); const s = this.h.spoj(); if (z.n && s) s.posli({ k: 'vys', on: 0 }); if (this.ja) { this.ja = 0; this.h.snd.radio(0.15); } this.stav(''); }
  /** správy servera: vys = môžem hovoriť, obsad = kanál je obsadený, hovori = iný vlak začal alebo skončil */
  sprava(d) {
    if (d.k === 'hlas') { this.w = d.ok ? this.caka : null; this.plati = d.ok ? performance.now() + 240000 : 0; if (d.ok) this.dalsi = 0; } /* starší server hlas nepozná a neodpovie */ else if (d.k === 'vys') { if (!this.zac) return; this.ja = 1; this.h.snd.radio(0.12); this.stav('VYSIELAŠ'); } else if (d.k === 'obsad') { this.pusti(); this.h.toast(d.i ? 'Kanál je obsadený, hovorí ' + this.h.meno(d.i) + '.' : 'Vysielanie sa skončilo.'); }
    else if (d.k === 'hovori') { if (d.on) { this.on = { id: d.i, t: 0 }; this.h.snd.radio(0.2); this.stav(this.h.meno(d.i)); } else if (this.on && this.on.id === d.i) { this.on = null; this.h.snd.radio(0.25); this.stav(''); } }
  }
  /** kúsok hlasu: [číslo hráča 4 bajty][balík ADPCM] */
  ramec(ab) {
    const snd = this.h.snd, c = snd.c, q = this.on; if (!c || !q || ab.byteLength < 8 || ab.byteLength > 400 || new DataView(ab).getUint32(0, true) !== q.id || c.state !== 'running') return; const f = rozbal(new Uint8Array(ab, 4)), b = c.createBuffer(1, f.length, 8000), s = c.createBufferSource(); b.copyToChannel(f, 0); s.buffer = b;
    if (!this.vst || this.vst.context !== c) { const hp = c.createBiquadFilter(), lp = c.createBiquadFilter(), g = c.createGain(); hp.type = 'highpass'; hp.frequency.value = 350; lp.type = 'lowpass'; lp.frequency.value = 2900; g.gain.value = 1.5; hp.connect(lp); lp.connect(g); g.connect(snd.g.hlas); this.vst = hp; } // úzke pásmo vysielačky, hodnoty sú odhad
    s.connect(this.vst); s.onended = () => s.disconnect(); if (q.t < c.currentTime + 0.01) q.t = c.currentTime + PREDSTIH; if (q.t > c.currentTime + 1.2) return; s.start(q.t); q.t += b.duration;
  }
}
