// Zvuky rušňa počítané vo Web Audio (bez nahrávok): ventilátory, transformátor, trakcia, stýkače, kompresor, valenie, vzduch, húkačka.
// Cesta zvuku: zdroj → hlasitosť skupiny (g) → filter miesta (stroj, spodok, vonok: v kabíne tlmia výšky) → výstup; bokom ide ozvena tunela a krajiny.
import * as P from './priestor.js';
import { hlas, menicTon, pulzTon, novaBdelost } from './hlasy.js';
import { huk } from './hukacka.js';
import { Para } from './para.js';
import { vystrel, nabitie } from './delo.js';
import * as N from './naraz-zvuk.js';
/** skupiny zvukov, ktorých hlasitosť sa dá nastaviť zvlášť (hlas číta prehliadač, nejde cez Web Audio) */
/** pískanie klátikov podľa nahrávok: [Hz, sila, kolísanie] */
const PISK = [[4670, 1, 10], [3580, 0.22, 22], [7170, 0.2, 18], [2335, 0.28, 26]];
/** sila zvuku mostov a tunela: dunenie, oceľ, oceľ vysoko, tunel, tunel vysoko */
const MOST = [1.1, 1.9, 0.75, 1.1, 0.75];
/** zvarená (bezstyková) koľaj podľa druhu trate a rýchlosti: hlavné trate od 60 km/h, vedľajšie od 80. Mapa tento údaj nemá, je to odhad */
export const zvarena = (E, lim) => (E.main > 1 ? lim >= 60 : E.main ? lim >= 80 : 0);
export const ZVUKY = { lok: 'Rušeň a motory', jazda: 'Kolesá a koľaje', huk: 'Húkačka', dvere: 'Dvere vo vlaku', okolie: 'Priecestia, autá a dážď', priroda: 'Príroda, vietor a ľudia', rych: 'Pípanie pri prekročení rýchlosti', upoz: 'Ostatné upozornenia', radio: 'Šum vysielačky', hlas: 'Hlas vo vysielačke', stan: 'Rozhlas v stanici a vo vlaku', tlac: 'Klikanie tlačidiel', hudbar: 'Rádio v kabíne a vo vozňoch' };
/** čo stíši zapnuté rádio (src/kabradio.js); húkačka, výstrahy, vysielačka a priecestia ostanú */
const POD_RADIOM = { lok: 0.12, jazda: 0.25, priroda: 0.3 };
export class Sound {
  constructor() { this.vol = 0.7; this.sk = Object.fromEntries(Object.keys(ZVUKY).map((k) => [k, 1])); }
  /** usp = úsporný režim (bez dozvukov a jemného kolísania), vystup: 0 stereo, 1 slúchadlá s priestorovým zvukom, 2 reproduktory vpredu aj vzadu, ak ich počítač má; stred = zostava má stredný reproduktor; prejaví sa hneď */
  rezim(usp, vystup, stred = 0) { if (this.usp === usp && this.vystup === vystup && this.stred === stred) return; this.usp = usp; this.vystup = vystup; this.stred = stred; this.sluch = vystup === 1 ? 1 : 0; if (this.c) { const m = this.mute; this.start(); if (m) this.pause(true); } }
  /** napojí výstup na reproduktory: stereo, alebo 4, 6 a 8 kanálov, ak ich zariadenie má. Predné a zadné majú vlastný obmedzovač, lebo ten v prehliadači zvládne len dva kanály. */
  vystupy(c, lim) {
    const D = c.destination, out = this.out, max = this.kanaly = D.maxChannelCount || 2; this.outS = null; this.rep = null; this.sluch = this.vystup === 1 ? 1 : this.vystup === 2 && max >= 4 && !this.usp ? 2 : 0; if (this.sluch !== 2) { out.connect(lim); lim.connect(D); this.rep = { m: lim, K: [[0], [1]] }; return; }
    const N = max >= 8 ? 8 : max >= 6 ? 6 : 4; try { if (D.channelCount !== N) D.channelCount = N; if (D.channelCountMode !== 'explicit') D.channelCountMode = 'explicit'; D.channelInterpretation = 'discrete'; } catch (e) { this.sluch = 0; out.connect(lim); lim.connect(D); this.rep = { m: lim, K: [[0], [1]] }; return; }
    const K = N === 4 ? [[0], [1], [2], [3]] : N === 6 ? [[0], [1], [4], [5]] : [[0], [1], [4, 6], [5, 7]], m = c.createChannelMerger(N), s = c.createChannelSplitter(4), limZ = c.createDynamicsCompressor(); limZ.threshold.value = -14; limZ.ratio.value = 8; P.styri(out).connect(s); m.connect(D); this.rep = { m, K, stred: N > 4 && this.stred ? 2 : -1, bas: N > 4 ? 3 : -1 };
    [lim, limZ].forEach((l, j) => { const a = c.createChannelMerger(2), b = c.createChannelSplitter(2); s.connect(a, j * 2, 0); s.connect(a, j * 2 + 1, 1); a.connect(l); l.connect(b); for (const i of [0, 1]) for (const k of K[j * 2 + i]) if (K[j * 2 + i].length > 1) { const g = c.createGain(); g.gain.value = 0.71; b.connect(g, i); g.connect(m, 0, k); } else b.connect(m, i, k); });
    if (N > 4) { const f = c.createBiquadFilter(), g = c.createGain(); f.type = 'lowpass'; f.frequency.value = 85; g.gain.value = 0.35; f.channelCount = 1; f.channelCountMode = 'explicit'; lim.connect(f); f.connect(g); g.connect(m, 0, 3); }
    if (N > 4 && this.stred) { const o = this.outS = c.createGain(), l = c.createDynamicsCompressor(), g = c.createGain(); o.gain.value = this.nacit ? 0 : this.vol * 1.25; o.channelCount = 1; o.channelCountMode = 'explicit'; l.threshold.value = -14; l.ratio.value = 8; g.gain.value = 2.6; o.connect(g); g.connect(l); l.connect(m, 0, 2); }
  }
  /** koľko kanálov hlási zariadenie; funguje aj pred prvým spustením zvuku */
  pocetKanalov() { if (this.c) return this.c.destination.maxChannelCount || 2; try { const c = new (window.AudioContext || window.webkitAudioContext)(), n = c.destination.maxChannelCount || 2; c.close(); return n; } catch (e) { return 2; } }
  /** skúška reproduktorov: každý zahrá zvlášť; oznam(názov) priebežne, potom() na konci */
  skuskaRep(oznam, potom) {
    if (!this.c) this.start(); if (!this.c) return; this.mute = false; this.c.resume(); clearTimeout(this.uk); clearInterval(this.skR); const { K, stred = -1, bas = -1 } = this.rep, L = [['Ľavý predný', K[0]], ...(stred > 0 ? [['Stredný', [stred]]] : []), ['Pravý predný', K[1]], ...(K[2] ? [['Pravý zadný', K[3]], ['Ľavý zadný', K[2]]] : []), ...(bas > 0 ? [['Basový', [bas]]] : [])]; let i = 0;
    const dalsi = () => {
      const c = this.c; if (i >= L.length || !c || this.rep.K.length !== K.length) { clearInterval(this.skR); oznam(''); potom(); return; } const { m } = this.rep, [t, k] = L[i++]; oznam(t); if (this.mute) this.pause(false); // zvuk sa mohol medzitým postaviť nanovo
      const T = c.currentTime + 0.05, g = c.createGain(), v = Math.max(0.15, this.vol) * 0.5; g.gain.setValueAtTime(0, T);
      for (const d of [0, 0.35]) { g.gain.linearRampToValueAtTime(v, T + d + 0.02); g.gain.setValueAtTime(v, T + d + 0.2); g.gain.linearRampToValueAtTime(0, T + d + 0.3); }
      const F = t === 'Basový' ? [55] : [330, 494, 659]; for (const f of F) { const o = c.createOscillator(), q = c.createGain(); o.type = 'triangle'; o.frequency.value = f; q.gain.value = 1 / F.length; o.connect(q); q.connect(g); o.start(T); o.stop(T + 0.75); }
      if (K[2]) for (const q of k) g.connect(m, 0, q); else { const x = c.createStereoPanner(); x.pan.value = k[0] ? 1 : -1; g.connect(x); x.connect(m); }
    }; dalsi(); this.skR = setInterval(dalsi, 1100);
  }
  setSk(k, v) { this.sk[k] = v; if (this.c && this.g[k]) this.g[k].gain.setTargetAtTime(this.silaSk(k), this.c.currentTime, 0.04); }
  silaSk(k) { return this.sk[k] * (this.rad && POD_RADIOM[k] || 1) * (this.her && k !== 'tlac' ? (k === 'stan' ? 1 : 0) : 1); }
  /** hráč je v herni: zvonka tlmene doliehajú len hlásenia stanice, všetko ostatné stíchne */
  vHerni(on) { if (!!this.her === on) return; this.her = on; if (this.c) for (const k in this.g) this.g[k].gain.setTargetAtTime(this.silaSk(k), this.c.currentTime, 0.3); }
  /** hrá rádio: motor a kolesá sa plynule stíšia, po vypnutí sa vrátia */
  podRadiom(on) { if (!!this.rad === on) return; this.rad = on; if (this.c) for (const k in POD_RADIOM) this.g[k].gain.setTargetAtTime(this.silaSk(k), this.c.currentTime, 0.35); }
  /** krátka ukážka skupiny, aj keď je hra pozastavená v menu */
  ukazka(k, potom) {
    if (!this.c) this.start(); if (!this.c) return; this.mute = false; this.c.resume(); clearTimeout(this.uk); ({ lok: () => { this.click(0.5); this.puff(0.3, 0.7); }, jazda: () => this.kolo(0.6, 70), huk: () => { this.horn(true); setTimeout(() => this.horn(false), 500); }, dvere: () => this.dvere(1, 1), priroda: () => this.priroda && this.priroda(), okolie: () => { this.bell(0.8); setTimeout(() => this.bell(0.8), 500); }, rych: () => { for (const t of [0, 420, 840]) setTimeout(() => this.beep(880, 0.12, 0.16, 'rych'), t); }, upoz: () => this.beep(1100, 0.25), radio: () => this.radio(0.7), tlac: () => this.klik && this.klik.hraj('bezne') }[k] || (() => {}))(); this.uk = setTimeout(potom, 1100);
  }
  /** pri každom štarte sa zvuk postaví nanovo: nový výstup sa napojí na práve používané reproduktory alebo slúchadlá */
  start(ctx) {
    if (this.c) { const o = this.c; this.c = null; try { o.close(); } catch (e) { /* už zatvorený */ } }
    this.mute = false; this.most = null; this.h = null; this.n = 0; this.hid = undefined; this.tu = undefined; this.ak = null;
    const A = ctx ? 0 : window.AudioContext || window.webkitAudioContext; if (!ctx && !A) return;
    if (!ctx && !this.on) { this.on = true; const w = () => { if (this.c && !this.mute && this.c.state !== 'running') this.c.resume(); }; addEventListener('pointerdown', w); addEventListener('keydown', w); addEventListener('focus', w); document.addEventListener('visibilitychange', w); try { navigator.mediaDevices.addEventListener('devicechange', () => { if (this.c && !this.mute) this.start(); }); } catch (e) { /* staršie prehliadače */ } }
    const c = this.c = ctx || new A(), out = this.out = c.createGain(); out.gain.value = this.nacit ? 0 : this.vol * 1.25; const lim = c.createDynamicsCompressor(); lim.threshold.value = -14; lim.ratio.value = 8; this.vystupy(c, lim); const sur = this.sluch === 2, sir = (n) => (sur ? P.styri(n) : n), pod = this.pod = sir(c.createGain()), rec = this.rec = sir(c.createGain()); pod.connect(out); rec.connect(out); this.pk = 1; this.zije = []; this.g = {}; const ar = this.ar = c.createAnalyser(), arV = P.doOzveny(c, ar, this.sluch); ar.fftSize = 2048; rec.connect(arV);
    for (const k in ZVUKY) { const q = this.g[k] = sir(c.createGain()); q.gain.value = this.silaSk(k); if (this.outS && /^(hlas|rych|upoz|radio)$/.test(k)) { q.connect(this.outS); if (k === 'hlas') q.connect(arV); } else q.connect(k === 'stan' ? P.okolo(c, rec, this.sluch, 0.8, this.usp) : k === 'hlas' ? rec : /^(rych|upoz|radio)$/.test(k) ? out : pod); } this.rb = new Float32Array(2048); const an = this.an = c.createAnalyser(); an.fftSize = 1024; lim.connect(an); this.ab = new Float32Array(1024); c.resume();
    // miesto poslucháča: každá skupina ide cez vlastný filter, v tuneli a pri húkačke pribudne ozvena
    const cez = (k, f) => { const q = sir(c.createBiquadFilter()); q.type = 'lowpass'; q.frequency.value = f; q.Q.value = 0.4; for (const z of k) { this.g[z].disconnect(); this.g[z].connect(q); } q.connect(pod); return q; };
    this.stroj = cez(['lok'], 9000); this.spodok = cez(['jazda'], 12000); this.vonok = cez(['huk', 'okolie', 'priroda'], 16000);
    /** vstupy pre zvuky, ktoré nemajú smer a znejú všade okolo */
    const O = this.o = {}; for (const [k, z] of [['jazda', 0.75], ['lok', 0.45], ['okolie', 0.9], ['priroda', 0.9]]) O[k] = P.okolo(c, this.g[k], this.sluch, z, this.usp); O.pod = P.okolo(c, pod, this.sluch, 0.9, this.usp); this.kP = this.sluch ? [0.55, -0.6].map((z) => { const p = P.smerovac(c, this.g.jazda, this.sluch); p.daj(0, z); return p.n; }) : [this.g.jazda, this.g.jazda];
    const oz = (buf, z) => { const g = c.createGain(); g.gain.value = 0; for (const q of z) q.connect(g); if (this.usp) { const d = c.createDelay(0.6), f = c.createGain(), l = c.createBiquadFilter(); d.delayTime.value = buf; f.gain.value = 0.5; l.type = 'lowpass'; l.frequency.value = 1600; g.connect(d); d.connect(l); l.connect(f); f.connect(d); f.connect(pod); return g; } const k = c.createConvolver(); k.buffer = buf(c); g.connect(P.doOzveny(c, k, this.sluch)); k.connect(O.pod); return g; };
    this.tunS = oz(this.usp ? 0.07 : P.tunel, [this.stroj, this.spodok, this.vonok]); this.kraS = oz(this.usp ? 0.42 : P.krajina, [this.vonok]); this.kraS.gain.value = 0.35;
    const buf = this.buf = P.sum(c), dl = buf.duration, vl = c.createBufferSource(); vl.buffer = P.vlnenie(c); vl.loop = true; vl.start(0, Math.random() * 9);
    /** živé kolísanie: sila (podiel) sa pridá k hlasitosti, výška v centoch k ladeniu */
    const kolise = (p, k, vzdy) => { if (this.usp && !vzdy) return; const g = c.createGain(), d = c.createDelay(4); d.delayTime.value = Math.random() * 3.9; g.gain.value = k; vl.connect(d); d.connect(g); g.connect(p); };
    const zivo = (k, kam) => { const g = c.createGain(); g.gain.value = 1; kolise(g.gain, k, 1); g.connect(kam); return g; };
    const zj = zivo(0.3, O.jazda), zl = zivo(0.16, O.lok), zo = zivo(0.35, O.okolie), Z = { jazda: zj, lok: zl, okolie: zo };
    const noise = (type, f, q, sk = 'jazda', kam) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(kam || Z[sk]); P.brana(g, kam || Z[sk]); s.start(0, Math.random() * dl); return { fl, g }; };
    const mf = this.mf = c.createBiquadFilter(); mf.type = 'lowpass'; mf.frequency.value = 2400; mf.connect(zl);
    const osc = (t, f, ce = 9, kam = mf) => { const o = c.createOscillator(), g = c.createGain(); if (typeof t === 'string') o.type = t; else o.setPeriodicWave(t); o.frequency.value = f; g.gain.value = 0; kolise(o.detune, ce); o.connect(g); g.connect(kam); P.brana(g, kam); o.start(); return { o, g }; };
    this.roll = noise('lowpass', 300, 0.5); this.rum = noise('bandpass', 520, 0.6); this.hiss = noise('bandpass', 1400, 0.6); this.air = noise('highpass', 2500, 0.5, 'lok'); this.trenie = noise('bandpass', 900, 0.8); this.mos = noise('lowpass', 70, 0.8); this.mos1 = noise('bandpass', 640, 0.55); this.mos2 = noise('highpass', 1900, 0.5); this.tul = noise('bandpass', 420, 0.4); this.tuh = noise('highpass', 1800, 0.5); // mosty a tunel
    // pískanie zdrží: niekoľko kovových tónov, ktoré sa chytajú a púšťajú, s drsnosťou od šumu
    { const g = this.pisk = c.createGain(), dr = c.createGain(), ds = c.createBiquadFilter(), sm = c.createBufferSource(); g.gain.value = 0; dr.gain.value = 0.5; ds.type = 'lowpass'; ds.frequency.value = 38; const dz = c.createGain(); dz.gain.value = 9; sm.buffer = buf; sm.loop = true; sm.connect(ds); ds.connect(dz); dz.connect(dr.gain); sm.start(0, Math.random() * dl); dr.connect(g); g.connect(zj); this.piT = PISK.map(([f, a, ce]) => { const q = osc('sine', f, ce, dr); q.g.gain.value = a * 0.5; return q; }); }
    // cudzí vlak: hukot s rytmom podvozkov a vlastný motor, každé z iného smeru
    const pan = () => P.smerovac(c, this.g.jazda, this.sluch);
    this.pv = pan(); this.pm = pan(); const mr = c.createGain(); mr.gain.value = 0.75; mr.connect(this.pv.n); this.rytm = osc(P.vlna(c, 5, 6, 0.8), 3, 0, c.createGain()); this.rytm.g.gain.value = 0.55; this.rytm.g.disconnect(); this.rytm.g.connect(mr.gain);
    const mfl = this.amf = c.createBiquadFilter(); mfl.type = 'lowpass'; mfl.frequency.value = 900; mfl.connect(this.pm.n); this.am1 = osc(P.vlna(c, 21), 120, 14, mfl); this.am2 = osc('triangle', 240, 14, mfl); this.amv = noise('bandpass', 700, 0.7, 'jazda', this.pm.n);
    this.mimo = noise('bandpass', 420, 0.5, 'jazda', mr); this.mimo2 = noise('bandpass', 1500, 0.7, 'jazda', mr); this.dazd = noise('highpass', 1700, 0.4, 'okolie'); this.auta = noise('bandpass', 640, 0.5, 'okolie'); this.vent = noise('bandpass', 620, 0.8, 'lok'); this.vent2 = noise('bandpass', 1250, 1.6, 'lok'); this.hum = osc(P.vlna(c, 31, 12, 1.1), 100, 1); this.hum2 = osc('triangle', 300, 1); this.m1 = osc(P.vlna(c, 7), 120, 8); this.m2 = osc('triangle', 240, 11); this.m3 = osc(P.vlna(c, 13, 10), 121, 13); this.zub = noise('bandpass', 900, 5, 'lok'); this.fan = osc(P.vlna(c, 17, 9), 196, 16);
    // kompresor: piest za piestom, nie rovný tón
    this.comp = osc(P.valce(c, 2, 1.4, 5), 12, 18); this.kom = noise('bandpass', 1500, 0.8, 'lok');
    // naftový motor: zapaľovanie valcov, spodné dunenie a pískanie turbodúchadla
    const df = this.df = c.createBiquadFilter(); df.type = 'lowpass'; df.frequency.value = 260; df.Q.value = 0.9; df.connect(zl); this.d1 = osc('sawtooth', 48, 14, df); this.d2 = osc('sawtooth', 4, 14, df); this.d3 = osc('sawtooth', 49, 20, df); this.dn = noise('bandpass', 170, 0.8, 'lok'); this.ds = noise('bandpass', 1500, 0.35, 'lok'); this.dl = c.createOscillator(); this.dl.type = 'sawtooth'; this.dl.frequency.value = 24; this.dlg = c.createGain(); this.dlg.gain.value = 0; this.dl.connect(this.dlg); this.dlg.connect(this.dn.g.gain); this.dl.start(); this.tur = osc('sine', 1500, 20); this.turs = noise('bandpass', 1500, 7, 'lok'); const ml = c.createBiquadFilter(); ml.type = 'lowpass'; ml.frequency.value = 2400; ml.connect(zl); this.me = osc('sawtooth', 300); this.me.g.disconnect(); this.me.g.connect(ml); P.brana(this.me.g, ml); this.me2 = osc('triangle', 600); this.me2.g.disconnect(); this.me2.g.connect(ml); P.brana(this.me2.g, ml);
    // húkačka: vzdialenosť
    this.hd = c.createGain(); this.hd.connect(this.g.huk);
  }
  /** reč má prednosť: kým hovorí rozhlas alebo vysielačka, ostatné zvuky sa stíšia podľa toho, ako hlasno reč znie; vlastná húkačka ostane počuť */
  prednost(t) {
    this.ar.getFloatTimeDomainData(this.rb); let s = 0; for (let i = 0; i < 2048; i += 2) s += this.rb[i] ** 2; const r = Math.sqrt(s / 1024); if (r > 0.004) { this.recT = t; this.recV = Math.max(r, (this.recV || 0) * 0.97); } else if (t - (this.recT || -9) > 0.6) this.recV = 0;
    const x = Math.max(this.hovori ? 1 : 0, Math.min(1, (this.recV || 0) / 0.05)), k = 1 - x * (this.h ? 0.3 : 0.68); if (Math.abs(k - this.pk) < 0.004) return; P.nastav(this.pod.gain, k, t, k < this.pk ? 0.09 : 0.45, t); this.pk = k;
  }
  /** je voľné miesto na ďalší krátky zvuk? Pri plnom počte sa vynechajú najprv tie tiché; a = sila, l = kedy skončí o l sekúnd */
  miesto(a, l) { const t = this.c.currentTime, Z = this.zije, max = this.usp ? 26 : 90; if (Z.length > max * 0.5) { let j = 0; for (const q of Z) if (q > t) Z[j++] = q; Z.length = j; } if (Z.length >= max || (Z.length > max * 0.6 && a < 0.08)) return false; Z.push(t + l); return true; }
  /** všetky trvalé zvuky vlaku stíchnu (depo); update() ich znova rozozvučí */
  ticho() { this.bdelost(0); this.policia(0); if (!this.c) return; if (this.para) this.para.ticho(); const t = this.c.currentTime; for (const k of ['mos', 'mos1', 'mos2', 'tul', 'tuh', 'roll', 'rum', 'hiss', 'trenie', 'dazd', 'auta', 'vent', 'vent2', 'hum', 'hum2', 'm1', 'm2', 'm3', 'zub', 'fan', 'comp', 'kom', 'd1', 'd2', 'd3', 'dn', 'ds', 'tur', 'turs', 'me', 'me2', 'mimo', 'mimo2', 'am1', 'am2', 'amv']) if (this[k]) this[k].g.gain.setTargetAtTime(0, t, 0.1); this.pisk.gain.setTargetAtTime(0, t, 0.1); }
  /** zvuk po kúpe vozidla; o = { rad, rusen, dojazd, spolu } v sekundách. Zahrá ho hala depa v ruch.js, ktorá zvuk aj zapne */
  kupa(o) { this.kupene = o; }
  kupaStop() { if (this.kupaZ) this.kupaZ(); this.kupaZ = null; }
  pause(on) { this.mute = on; if (this.c) { if (on) this.c.suspend(); else this.c.resume(); } }
  set(v) { this.vol = v; if (this.c) for (const o of [this.out, this.outS]) if (o) o.gain.setTargetAtTime(this.nacit ? 0 : v * 1.25, this.c.currentTime, 0.05); }
  /** obrazovka načítania: zvuky hry ani hlasy nehrajú, kým sa nezavrie (hudba z menu ide mimo). Po načítaní sa zvuk plynulo vráti. */
  nacitava(on) { on = !!on; if (on === !!this.nacit) return; this.nacit = on; if (on) { try { window.speechSynthesis.cancel(); } catch (e) { /* bez hlasu prehliadača */ } } if (this.c) for (const o of [this.out, this.outS]) if (o) { const t = this.c.currentTime; o.gain.cancelScheduledValues(t); o.gain.setTargetAtTime(on ? 0 : this.vol * 1.25, t, on ? 0.03 : 0.25); } }
  /** hlasitosť, ktorá práve odchádza do reproduktorov (0–1) */
  level() { if (!this.c) return 0; this.an.getFloatTimeDomainData(this.ab); let s = 0; for (const v of this.ab) s += v * v; return Math.sqrt(s / this.ab.length); }
  /** krátka skúška: dva tóny a húkačka */
  test() { this.start(); if (!this.c) return; const c = this.c; [660, 880].forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + 0.05 + i * 0.25; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.4, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0005, t + 0.24); o.connect(g); g.connect(this.out); o.start(t); o.stop(t + 0.26); }); setTimeout(() => this.horn(true), 600); setTimeout(() => this.horn(false), 1300); }

  update(kmh, load, brake, inside, o = {}) {
    if (!this.c || !Number.isFinite(kmh + load + brake)) return;
    if (this.c.state !== 'running' && !this.mute) this.c.resume();
    if (++this.n % 30 === 0) { this.an.getFloatTimeDomainData(this.ab); if (!Number.isFinite(this.ab[0])) { this.start(); return; } }
    if (this.bdZ && (!this.bd || this.bd.c !== this.c)) this.bdelost(1);
    if (this.n % 3) return; // parametre stačí meniť 20-krát za sekundu
    this.parny(kmh, load, inside, o);
    const t = this.c.currentTime, v = Math.min(260, Math.abs(kmh)), S = (p, x, k = 0.12) => P.nastav(p, x, t, k, t), vz = (this.voz && this.vz) || { q: 1, f: 1 }, tl = this.tlm || 0, q = inside ? (this.voz ? (this.voz > 1 ? 0.75 : 0.5) * vz.q : o.ticha ? 0.36 : 0.64) : 1, near = inside || !o.far ? 1 : o.far, r = Math.min(1, v / 100), tu = o.tun ? 1 : 0;
    this.prednost(t);
    // kabína tlmí výšky zvonku, strojovňa nie; z diaľky dôjdu len hlbšie tóny
    S(this.stroj.frequency, o.room ? 14000 : inside && this.para && !this.voz ? 5200 : inside ? (o.ticha && !this.voz ? 1300 : 2600) : 1500 + 9500 * near); S(this.spodok.frequency, inside ? (this.voz ? (this.voz > 1 ? 1300 : 560) * vz.f : o.okno ? 7000 : o.ticha ? 900 : 1500) : 1300 + 11000 * near); S(this.vonok.frequency, inside ? (o.okno && !this.voz ? 9000 : o.ticha && !this.voz ? 1000 : 1700) : (1800 + 14000 * near) * (1 - tl * 0.45)); S(this.hd.gain, (inside ? 0.85 : 0.25 + 0.75 * near) * (o.silna ? 1.3 : 1));
    S(this.tunS.gain, tu * (inside ? 0.5 : 0.9), 0.25); S(this.kraS.gain, tu ? 0 : (inside ? 0.3 : 0.55) * (1 - tl * 0.75) * (this.kra ?? 1), 0.3); if (this.tu !== undefined && tu !== this.tu && v > 30) this.tlak(tu, v, inside ? 1 : 0.6 * near); this.tu = tu;
    // mosty podľa nahrávky z kabíny 754: oceľový bez štrku hučí o 6 až 10 dB viac medzi 400 a 1 600 Hz, so štrkom pribudne len dunenie do 63 Hz; tunel vráti hluk kolies od stien
    { const m = this.most, u = r * q * near * (inside ? 1 : 0.6), k = m ? m[1] * u : 0, oc = m && m[0] ? k : 0; S(this.mos.g.gain, k * MOST[0] * (oc ? 0.4 : 1), 0.08); S(this.mos1.g.gain, oc * MOST[1], 0.06); S(this.mos2.g.gain, oc * MOST[2], 0.06); S(this.tul.g.gain, tu * u * MOST[3], 0.15); S(this.tuh.g.gain, tu * u * MOST[4], 0.15); }
    S(this.roll.g.gain, r * 0.55 * q * near * (1 + tu * 0.35)); S(this.roll.fl.frequency, 220 + v * (inside ? 6 : 12)); S(this.rum.g.gain, r * 0.42 * q * near); S(this.rum.fl.frequency, 300 + v * 5);
    { const a = o.ai, u = a ? Math.min(1, 14 / Math.max(6, a.d)) ** 1.3 * (inside ? 0.8 : 1) : 0, k = a ? Math.min(1, a.v / 33) * u : 0; S(this.mimo.g.gain, k * 1.1, 0.1); S(this.mimo2.g.gain, k * 0.55, 0.1);
      if (a) {
        // blížiaci sa vlak znie vyššie, vzďaľujúci nižšie; prepnutie na iný vlak sa nesmie počítať ako pohyb
        const A = this.ak && this.ak.id === a.id ? this.ak : (this.ak = { id: a.id, t, dl: a.dl, w: 0, H: hlas(a.rad) }), dt = t - A.t; if (dt > 0.03) { const w = (a.dl - A.dl) / dt; if (Math.abs(w) < 110) A.w += (w - A.w) * Math.min(1, dt * 5); A.t = t; A.dl = a.dl; }
        const D = 340 / (340 + A.w), H = A.H, km = a.v * 3.6, z = Math.min(1, 24 / Math.max(10, a.dl)) ** 1.2 * (inside ? 0.7 : 1), f = a.el ? H.m[0] + km * H.m[1] : (320 + Math.min(1, km / 70) * 480) / 60 * H.valce;
        S(this.mimo.fl.frequency, (300 + a.v * 9) * D); S(this.mimo2.fl.frequency, 1500 * D); S(this.rytm.o.frequency, Math.max(0.2, a.v / 13)); this.pv.daj(a.pan, a.vp, 0.08); this.pm.daj(a.panl, a.vpl, 0.08);
        S(this.amf.frequency, (a.el ? 1500 : H.dol[0] * 2.6) * (0.35 + 0.65 * z)); S(this.am1.g.gain, H.para ? 0 : z * (a.el ? 0.05 * H.m[2] * Math.min(1, 0.25 + km / 50) : 0.22), 0.15); S(this.am1.o.frequency, f * D, 0.08); S(this.am2.g.gain, H.para ? 0 : z * (a.el ? 0.03 : 0.1), 0.15); S(this.am2.o.frequency, f * D * (a.el ? 2 : 0.5), 0.08); S(this.amv.g.gain, z * 0.13 * H.vent[1], 0.15); S(this.amv.fl.frequency, H.vent[0] * D);
      } else { this.ak = null; for (const x of [this.am1, this.am2, this.amv]) S(x.g.gain, 0, 0.2); } }
    S(this.auta.g.gain, (o.auta || 0) * (inside ? 0.1 : 0.28), 0.2); S(this.dazd.g.gain, (o.dazd || 0) * 0.1 * (1 + r * 0.25), 0.8); S(this.hiss.g.gain, Math.min(1, v / 150) ** 2 * (inside ? 0.22 : 0.35) * near);
    if (o.id !== this.hid) { this.hid = o.id; this.hl = hlas(o.id); this.st = undefined; const s = [...String(o.id || 1)].reduce((a, z) => a * 7 + z.charCodeAt(0), 1) % 9973; this.d2.o.setPeriodicWave(P.valce(this.c, this.hl.valce, this.hl.klop, s, this.hl.zlozky)); this.m1.o.setPeriodicWave(P.vlna(this.c, s)); } const H = this.hl, sm = v + (o.smyk || 0) * 22;
    // ventilátory bežia stále, s ťahom silnejšie; v strojovni sú najhlasnejšie
    this.bdK = (inside && (o.lok ?? 1) > 0.2 ? 1 : 0.1) * Math.min(1, 0.25 + Math.max(o.otm > 1 ? (o.ot / o.otm) ** 2 * 0.7 : 0, load * 0.5, v / 130)); if (this.bd) S(this.bd.g.gain, this.bdK * (this.bd.n ? 0.3 : 0.42), 0.3);
    const ds = o.ot > 0 || o.otm > 1, lk0 = o.lok ?? 1, lk = ds ? lk0 * 0.35 : lk0; { const z = ds ? Math.min(1.1, o.ot / o.otm) : 0, a = ds && o.ot > 60 ? (0.1 + z * 0.2 + load * 0.14) * lk0 * (o.room ? 2 : inside ? 0.8 : 1.2) * near * H.sila : 0, f = Math.max(4, (o.ot || 0) / 60 * H.valce); const zk = H.zlozky ? 0.12 : 1; S(this.d1.g.gain, a * 0.3 * zk, 0.2); S(this.d3.g.gain, a * 0.25 * zk, 0.2); S(this.ds.g.gain, a * H.sum * (inside ? 1 : 1.7) * (0.25 + z * 0.4 + load * 0.35), 0.3); S(this.d2.g.gain, a * (H.zlozky ? 1.35 : 2.1), 0.2); S(this.d1.o.frequency, f, 0.15); S(this.d3.o.frequency, f * 1.013, 0.15); S(this.d2.o.frequency, f / (2 * H.valce), 0.15); S(this.df.frequency, H.dol[0] + z * H.dol[1] + load * 420, 0.3); S(this.dn.g.gain, a * 0.9 * H.klop, 0.2); S(this.dlg.gain, a * 0.8 * H.klop, 0.2); S(this.dl.frequency, f / 2, 0.15); S(this.tur.g.gain, a * load * 0.035 * H.turbo[0], 0.6); S(this.tur.o.frequency, H.turbo[1] + z * H.turbo[2], 0.9); S(this.turs.g.gain, a * (0.1 + load * 0.5) * H.turbo[0], 0.6); S(this.turs.fl.frequency, H.turbo[1] + z * H.turbo[2], 0.9); }
    const vt = H.vent[1] * (o.fuk ?? 1) * (0.13 * (0.35 + 0.65 * lk) + load * 0.2 * lk) * (o.room ? 2.2 : 1) * near; S(this.vent.g.gain, vt, 0.5); S(this.vent2.g.gain, vt * 0.55, 0.5); S(this.vent.fl.frequency, H.vent[0], 0.5); S(this.vent2.fl.frequency, H.vent[0] * 1.7 + load * 500, 0.7); S(this.fan.g.gain, (0.02 + load * 0.03) * near); S(this.fan.o.frequency, H.vent[2] - 10 + load * 60, 0.8);
    S(this.hum.g.gain, (0.012 + load * 0.03) * H.hum[2] * near * lk); S(this.hum2.g.gain, (0.014 + load * 0.03) * H.hum[2] * near * lk); S(this.hum.o.frequency, H.hum[0]); S(this.hum2.o.frequency, H.hum[1]);
    S(this.m1.g.gain, (v > 0.3 ? 0.012 + load * 0.075 : load * 0.03) * H.m[2] * near * lk); S(this.m1.o.frequency, H.m[0] + sm * H.m[1]); S(this.m2.g.gain, (v > 1 ? 0.012 + load * 0.06 : 0) * H.m[2] * near * lk); S(this.m2.o.frequency, H.m[0] * 2 + sm * H.m[1] * 1.875); S(this.m3.g.gain, (v > 0.3 ? 0.008 + load * 0.045 : 0) * H.m[2] * near * lk); S(this.m3.o.frequency, (H.m[0] + sm * H.m[1]) * 1.012); S(this.zub.g.gain, (v > 2 ? 0.05 + load * 0.22 : 0) * Math.min(1, v / 40) * H.m[2] * near * lk); S(this.zub.fl.frequency, Math.min(3800, 260 + (H.m[0] + sm * H.m[1]) * 2.4));
    // regulácia ťahu: menič a tyristory spievajú, stýkače a kontrolér cvakajú
    { const mn = H.trak === 'menic', p = H.trak === 'pulz', w = Math.max(load, mn && brake > 0.1 && v > 4 ? brake * 0.7 : 0), g = mn ? w * 0.045 * Math.max(0.12, 1 - v / 90) : p ? load * 0.04 * Math.max(0.25, 1 - v / 160) : 0, f = mn ? menicTon(sm) : pulzTon(sm); S(this.me.g.gain, g * near * lk0, 0.08); S(this.me.o.frequency, f, mn ? 0.05 : 0.02); S(this.me2.g.gain, g * 0.8 * near * lk0, 0.08); S(this.me2.o.frequency, f * (mn ? 2 : 3), mn ? 0.05 : 0.02); }
    this.hluk = Math.max(load, Math.min(1, v / 90)); if (H.stup) { const k = load < 0.04 ? 0 : 1 + Math.floor((load * 0.45 + Math.min(1, v / 70) * 0.55) * H.stup); if (this.st !== undefined && k !== this.st && performance.now() - (this.sc || 0) > 130) { this.sc = performance.now(); this.click(0.2 * near * lk0 * (o.room ? 2 : 1)); this.st = k; } if (this.st === undefined || k === 0) this.st = k; }
    // brzdy: pri vyššej rýchlosti trú zdrže o koleso, tesne pred zastavením začnú pískať; každé zastavenie znie trochu inak
    { const kl = this.klat ?? 1, w = brake > 0.1 && v > 0.4 && v < 24 ? Math.min(1, 0.35 + brake) * ((24 - v) / 24) ** 1.4 * (0.15 + 0.85 * kl) : 0; if (w > 0 && !this.pi) { this.pi = 1; this.piL = 0.97 + Math.random() * 0.06; this.piS = Math.random() < 0.25 ? 0.12 : 0.4 + Math.random() * 0.6; } if (!w && v < 0.2 || v > 40) this.pi = 0; const ko = this.okol || 0; S(this.pisk.gain, Math.max(w * 0.15 * (this.piS || 1), ko * 0.11) * near, v < 0.5 ? 0.04 : 0.2); if (w || ko) PISK.forEach((q, i) => S(this.piT[i].o.frequency, q[0] * (w ? this.piL : 0.62) * (1 + v * 0.0002), 0.2)); S(this.trenie.g.gain, brake > 0.05 && v > 2 ? brake * (0.14 + 0.2 * (this.klat ?? 1)) * Math.min(1, v / 25) * near : 0, 0.2); S(this.trenie.fl.frequency, 600 + v * 7); }
    const kp = o.komp && !H.para; S(this.kom.g.gain, kp ? 0.05 * lk * (o.room ? 1.8 : 1) * near : 0, 0.3); S(this.comp.g.gain, kp ? 0.16 * lk * (o.room ? 1.8 : 1) * near : 0, 0.3); S(this.comp.o.frequency, (o.komp ? H.komp : 20) / 4, o.komp ? 0.8 : 0.4);
  }
  /** parný rušeň hráča a najbližší cudzí parný vlak */
  parny(kmh, load, inside, o) {
    const z = hlas(o.id).para, a = o.ai, za = a && hlas(a.rad).para; if (this.para && (!z || this.para.c !== this.c)) { this.para.ticho(); this.para = null; } if (z && !this.para) this.para = new Para(this, this.g.lok, z);
    if (z) this.para.krok(Math.abs(kmh), load, { near: (inside || !o.far ? 1 : o.far) * (o.lok ?? 1), dnu: inside, smyk: o.smyk, dist: o.dist, uhol: o.uhol, komp: o.komp });
    if (za) { if (!this.paraA || this.paraA.c !== this.c) this.paraA = new Para(this, this.pm.n, za); this.paraA.krok(a.v * 3.6, a.v > 1 ? 0.5 : 0, { near: Math.min(1, 24 / Math.max(10, a.dl)) ** 1.2 * (inside ? 0.7 : 1), len: 1 }); }
  }
  /** výstrel z kanóna, o = { d, smer, vpred, dnu, sila }; nabitie: a = sila */
  vystrel(o) { vystrel(this, o); }
  nabitie(a) { nabitie(this, a); }
  hit(vol, f = 95) { if (!this.c || !(vol > 0.004)) return; const c = this.c, t = c.currentTime, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.buf; fl.type = 'lowpass'; fl.frequency.value = f * 7; g.gain.setValueAtTime(vol * 1.5, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.13); s.connect(fl); fl.connect(g); g.connect(this.g.jazda); s.start(t, Math.random() * 2, 0.2); }
  /** prejazd cez styk alebo výhybku: každá náprava udrie zvlášť podľa rozostupov (m) a rýchlosti (km/h) */
  kolo(vol, kmh, N = [0, 2.9, 8.3, 11.2]) {
    if (!this.c || !(vol > 0.004) || !(kmh > 1)) return; const c = this.c, t = c.currentTime + 0.005, K = P.kolesa(c);
    N.forEach((m, i) => { const d = m * 3.6 / kmh; if (d > 2.5) return; const s = c.createBufferSource(), g = c.createGain(); s.buffer = K[Math.floor(Math.random() * K.length)]; s.playbackRate.value = 0.92 + Math.random() * 0.16; g.gain.value = vol * 0.46 * (i < 2 ? 1 : 0.6) * (0.75 + Math.random() * 0.45); s.connect(g); g.connect(this.kP[i < 2 ? 0 : 1]); s.start(t + d); });
  }
  /** styky pod kolesami; E = hrana siete, lim = traťová rýchlosť, m = prejdené metre. Zvarená koľaj neklope, má len ojedinelé izolované styky; koľajnice po 25 m majú vedľajšie trate a staničné koľaje. Vráti 1, keď vlak prešiel styk */
  styk(E, lim, m, kmh, N) {
    const z = zvarena(E, lim); this.sty = (this.sty || 0) + m; if (this.sty < (z ? this.izol || 900 : 25)) return 0;
    this.sty = z ? 0 : this.sty % 25; if (z) this.izol = 700 + Math.random() * 900; this.kolo(z ? Math.min(0.2, kmh / 500) : Math.min(0.4, kmh / 140), kmh, N); return 1;
  }
  /** vjazd do tunela a výjazd z neho: tlaková vlna, rastie s druhou mocninou rýchlosti; von je slabšia */
  tlak(dnu, v, k) {
    const c = this.c, t = c.currentTime, a = Math.min(1, (v / 110) ** 2) * k * (dnu ? 1.6 : 0.8), s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); if (a < 0.02) return;
    s.buffer = this.buf; s.loop = true; fl.type = 'lowpass'; fl.Q.value = 0.7; fl.frequency.setValueAtTime(dnu ? 170 : 110, t); fl.frequency.exponentialRampToValueAtTime(50, t + 0.7); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(a, t + 0.09); g.gain.exponentialRampToValueAtTime(0.001, t + 1); s.connect(fl); fl.connect(g); g.connect(this.g.jazda); s.start(t, Math.random() * 4); s.stop(t + 1.05);
  }
  /** suché cvaknutie; st = stýkač v strojovni, prep = prepínač, tlac = tlačidlo */
  click(v = 0.4, typ = 'st') { this.tC = performance.now(); if (!this.c) return; const c = this.c, t = c.currentTime; for (const [d, f, a] of { st: [[0, 1700, 1], [0.035, 900, 0.7]], prep: [[0, 3100, 0.9], [0.012, 1500, 0.8]], tlac: [[0, 2400, 0.55], [0.085, 1900, 0.4]] }[typ]) { const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.buf; fl.type = 'bandpass'; fl.frequency.value = f; fl.Q.value = 1.4; g.gain.setValueAtTime(v * a * (typ === 'prep' || typ === 'tlac' ? 1.1 : 1.6), t + d); g.gain.exponentialRampToValueAtTime(0.001, t + d + 0.05); s.connect(fl); fl.connect(g); g.connect(this.g.lok); s.start(t + d, Math.random() * 2, 0.07); } }
  /** posuvné dvere: zasyčanie vzduchu, šúchanie krídla a dosadnutie */
  dvere(otvara, v) {
    if (!this.c || !(v > 0.02)) return; const c = this.c, t = c.currentTime, L = otvara ? 0.5 : 0.68, sum = (type, f0, f1, q, a, t0, l) => { const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.buf; fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f0, t + t0); fl.frequency.exponentialRampToValueAtTime(f1, t + t0 + l); g.gain.setValueAtTime(0.0001, t + t0); g.gain.linearRampToValueAtTime(a * v * 0.55, t + t0 + Math.min(0.04, l / 3)); g.gain.exponentialRampToValueAtTime(0.0005, t + t0 + l); s.connect(fl); fl.connect(g); g.connect(this.g.dvere); s.start(t + t0, Math.random() * 1.5, l + 0.02); };
    sum('highpass', 3200, 2200, 0.5, 0.75, 0, 0.3); sum('bandpass', otvara ? 500 : 800, otvara ? 850 : 420, 1.1, 0.8, 0.05, L); sum('lowpass', 260, 120, 0.7, 2.2, L, 0.16); sum('bandpass', 1900, 1300, 2, 0.8, L, 0.05);
  }
  /** zárez páky ťahu: kovové „cv-ak“ západky. Kontrolér je v kabíne, preto ide mimo filtra strojovne; tóny sú krátke, aby prešli cez motor aj bez veľkej špičky; pri plnom výkone je silnejšie než na stojacom rušni */
  zarez(v = 0.4 + 0.34 * (this.hluk || 0)) {
    this.tC = performance.now(); if (!this.c) return; const c = this.c, sr = c.sampleRate; if (!this.zB || this.zC !== c) { this.zC = c; const m = sr * 0.12 | 0, B = this.zB = c.createBuffer(1, m, sr), x = B.getChannelData(0); let h = 0;
      for (const [d, a, k] of [[0, 0.7, 1.12], [0.042, 1, 1]]) for (let i = d * sr | 0; i < m; i++) { const t = i / sr - d; for (const [f, q, u] of [[1730, 0.9, 130], [2690, 0.8, 170], [4170, 0.6, 230], [390, 0.7, 90]]) x[i] += a * q * Math.sin(6.283185 * f * k * t) * Math.exp(-t * u); x[i] += a * 0.8 * (Math.random() * 2 - 1) * Math.exp(-t * 420); }
      for (const q of x) h = Math.max(h, Math.abs(q)); for (let i = 0; i < m; i++) x[i] /= h; }
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = this.zB; s.playbackRate.value = 0.97 + Math.random() * 0.06; g.gain.value = v * this.sk.lok; s.connect(g); g.connect(this.pod); s.start();
  }
  /** stupeň páky: ťah zreteľne cvakne, brzda ticho sykne; pri rýchlom potiahnutí cez viac stupňov nezaznie každý */
  stupen(co, uvolni = false) { const t = performance.now(); if (t - (this.tP || -99) < 70) return; this.tP = t; if (co === 'tah') this.zarez(); else this.puff(uvolni ? 0.035 : 0.022, uvolni ? 0.45 : 0.3); }
  /** ostrekovač čelného skla, počuť ho len v kabíne: 1,2 s bzučí čerpadlo a voda dopadá na sklo */
  ostrek(a = 1) {
    if (!this.c || this.mute || !this.miesto(0.1, 1.6)) return; const c = this.c, t = c.currentTime + 0.02, o = c.createOscillator(), fo = c.createBiquadFilter(), go = c.createGain(), s = c.createBufferSource(), h = c.createBiquadFilter(), l = c.createBiquadFilter(), g = c.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(205, t + 0.12); o.frequency.linearRampToValueAtTime(192, t + 1.15); o.frequency.exponentialRampToValueAtTime(110, t + 1.3); fo.type = 'lowpass'; fo.frequency.value = 620; go.gain.setValueAtTime(0.0001, t); go.gain.linearRampToValueAtTime(0.035 * a, t + 0.05); go.gain.setValueAtTime(0.035 * a, t + 1.15); go.gain.linearRampToValueAtTime(0, t + 1.32);
    s.buffer = this.buf; h.type = 'highpass'; h.frequency.value = 900; l.type = 'lowpass'; l.frequency.value = 4200; g.gain.setValueAtTime(0, t); g.gain.setValueAtTime(0, t + 0.1); g.gain.linearRampToValueAtTime(0.05 * a, t + 0.2); for (let k = 0.28; k < 1.15; k += 0.08) g.gain.linearRampToValueAtTime(a * (0.035 + Math.random() * 0.03), t + k); g.gain.linearRampToValueAtTime(0, t + 1.5);
    o.connect(fo); fo.connect(go); go.connect(this.g.lok); s.connect(h); h.connect(l); l.connect(g); g.connect(this.g.lok); o.start(t); o.stop(t + 1.35); s.start(t, Math.random() * 2, 1.55); s.onended = () => { go.disconnect(); g.disconnect(); };
  }
  puff(vol, len) { if (!this.c) return; const g = this.air.g.gain, f = this.air.fl.frequency, t = this.c.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(vol * 0.5, t); g.linearRampToValueAtTime(vol * 1.7, t + 0.025); g.exponentialRampToValueAtTime(vol * 0.5 + 0.0001, t + len * 0.45); g.exponentialRampToValueAtTime(0.0001, t + len * 1.25); f.cancelScheduledValues(t); f.setValueAtTime(3600, t); f.exponentialRampToValueAtTime(1500, t + len * 1.25); if (vol > 0.09) this.hit(vol * 0.5, 70); }
  radio(len) { if (!this.c || this.repro === 0) return; const c = this.c, t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.buf; f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = 0.9; g.gain.setValueAtTime(0.16, t); g.gain.setValueAtTime(0.05, t + 0.06); g.gain.setValueAtTime(0.16, t + len - 0.05); g.gain.setValueAtTime(0, t + len); s.connect(f); f.connect(g); g.connect(this.g.radio); s.start(t, Math.random(), len + 0.05); }
  /** nehody (src/naraz-zvuk.js): o = { sila 0–1, d = vzdialenosť v m, smer −1 až 1, vpred −1 až 1 }, náraz aj vozne = počet ďalších vozidiel, vykoľajenie aj dlzka v sekundách */
  naraz(sila, o) { N.naraz(this, sila, o); }
  plech(o) { N.plech(this, o); }
  vykolajenie(o) { N.vykolajenie(this, o); }
  prevratenie(o) { N.prevratenie(this, o); }
  zasah(o) { N.zasah(this, o); }
  /** signál prístroja: tón malého reproduktora s mäkkým nábehom; 990 Hz = hotovo, za ním zaznie vyšší tón */
  /** výstražný tón tlačidla bdelosti: 1 = prerušovane znie, 0 = stíchne; môže sa volať aj v každej snímke. Pri hlasnejšom vlaku pridá, mimo kabíny ho skoro nepočuť. typ: 0 bzučiak, 1 novší tón, inak podľa vozidla */
  bdelost(on, typ) {
    this.bdZ = !!on; const b = this.bd; if (b && (!on || b.c !== this.c)) { this.bd = null; if (b.c === this.c) { const t = b.c.currentTime; b.g.gain.cancelScheduledValues(t); b.g.gain.setTargetAtTime(0, t, 0.012); b.s.stop(t + 0.1); } } if (!on || this.bd || !this.c) return;
    const c = this.c, n = typ ?? (novaBdelost(this.hid) ? 1 : 0), s = c.createBufferSource(), g = c.createGain(); s.buffer = P.bdelost(c, n); s.loop = true; g.gain.value = (this.bdK ?? 0.4) * (n ? 0.3 : 0.42); s.connect(g); g.connect(this.g.upoz); s.onended = () => g.disconnect(); s.start(); this.bd = { c, s, g, n };
  }
  /** škrípanie okolesníka o koľajnicu v ostrej zákrute, sila 0 až 1 */
  okolesnik(sila) { this.okol = sila; }
  beep(f = 1000, len = 0.12, v = 0.16, sk = 'upoz') {
    if (!this.c) return; const c = this.c, w = this.wB && this.wB.c === c ? this.wB.w : (this.wB = { c, w: c.createPeriodicWave(new Float32Array(8), new Float32Array([0, 1, 0.16, 0.3, 0.05, 0.1, 0, 0.03])) }).w, ton = (F, t, l) => { const o = c.createOscillator(), g = c.createGain(), b = c.createBiquadFilter(); o.setPeriodicWave(w); o.frequency.value = F; b.type = 'lowpass'; b.frequency.value = 4200; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v * 0.8, t + 0.006); g.gain.setValueAtTime(v * 0.8, t + Math.max(0.01, l - 0.03)); g.gain.linearRampToValueAtTime(0.0001, t + l + 0.02); o.connect(b); b.connect(g); g.connect(this.g[sk]); o.start(t); o.stop(t + l + 0.04); };
    ton(f, c.currentTime, len); if (f === 990) ton(1320, c.currentTime + len + 0.03, len * 1.4);
  }
  /** píšťalka výpravcu */
  pistala() { if (!this.c) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), l = c.createOscillator(), lg = c.createGain(), g = c.createGain(); o.type = 'sine'; o.frequency.value = 2650; l.type = 'square'; l.frequency.value = 34; lg.gain.value = 170; l.connect(lg); lg.connect(o.frequency); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.09, t + 0.04); g.gain.setValueAtTime(0.09, t + 0.75); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.95); o.connect(g); g.connect(this.g.upoz); o.start(t); l.start(t); o.stop(t + 1); l.stop(t + 1); }
  /** siréna zásahového vozidla: v = hlasitosť (0 = ticho), t = čas pre kolísanie, smer, D = zmena výšky pri približovaní, vpred */
  sirena(v, t = 0, smer = 0, D = 1, vpred = 0.5) {
    v = 0.06 * (v / 0.16) ** 1.5 * (this.tech && this.tech.h.dnu() ? 0.5 : 1); // v premávke len v pozadí: s diaľkou rýchlo slabne a v kabíne je polovičná
    if (!this.c) return; let s = this.sir; const c = this.c; if (!s || s.c !== c) { if (!v) return; const o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), p = P.smerovac(c, this.g.okolie, this.sluch); o.type = 'sawtooth'; f.type = 'bandpass'; f.frequency.value = 1300; f.Q.value = 0.8; g.gain.value = 0; o.connect(f); f.connect(g); g.connect(p.n); o.start(); s = this.sir = { c, o, f, g, p }; }
    s.g.gain.setTargetAtTime(v, c.currentTime, 0.12); if (!v) return; const u = (t % 4.6) / 4.6, k = u < 0.4 ? u / 0.4 : 1 - (u - 0.4) / 0.6; s.o.frequency.setTargetAtTime((620 + 820 * k * k * (3 - 2 * k)) * D, c.currentTime, 0.04); s.p.daj(smer, vpred);
  }
  /** siréna policajného auta hráča, samostatná od premávky (sirena). Volať v každom snímku, kým má znieť; zap = 0 ju vypne a bez volania do 1,5 s stíchne sama.
   * o = { dnu: počúva sa vo vnútri auta, d = vzdialenosť v m, smer a vpred −1 až 1, k = zmena výšky pri približovaní (1 = žiadna) } */
  policia(zap, o = {}) {
    const c = this.c; if (!c) return; let s = this.pol; const t = c.currentTime, d = Math.max(0, o.d || 0), v = zap ? (o.dnu ? 0.04 : 0.055 / (1 + (d / 70) ** 1.4) * Math.max(0, 1 - d / 900)) : 0;
    if (!s || s.c !== c) { if (!v) return; const m = c.createGain(), f = c.createBiquadFilter(), l = c.createBiquadFilter(), g = c.createGain(), p = P.smerovac(c, this.g.okolie, this.sluch), L = [0, 4].map((x) => { const q = c.createOscillator(); q.type = 'sawtooth'; q.frequency.value = 620; q.detune.value = x; q.connect(m); q.start(); return q; }); m.gain.value = 0.55; f.type = 'bandpass'; f.frequency.value = 1300; f.Q.value = 0.8; l.type = 'lowpass'; l.frequency.value = 4000; g.gain.value = 0; m.connect(f); f.connect(l); l.connect(g); g.connect(p.n); s = this.pol = { c, L, l, g, p, t0: t, on: 0 }; }
    if (!v && !s.on) return; if (v && !s.on) s.t0 = t; s.on = v ? 1 : 0; s.g.gain.cancelScheduledValues(t); s.g.gain.setTargetAtTime(v, t, 0.1); if (!v) return; s.g.gain.setTargetAtTime(0, t + 1.5, 0.2); const u = ((t - s.t0) % 4.6) / 4.6, k = u < 0.4 ? u / 0.4 : 1 - (u - 0.4) / 0.6, f = (620 + 820 * k * k * (3 - 2 * k)) * (o.dnu ? 1 : o.k || 1);
    for (const q of s.L) q.frequency.setTargetAtTime(f, t, 0.04); s.l.frequency.setTargetAtTime(o.dnu ? 850 : 900 + 3400 / (1 + d / 120), t, 0.15); s.p.daj(o.dnu ? 0 : o.smer || 0, o.dnu ? 0.5 : o.vpred ?? 0.5);
  }
  /** zvonenie priecestia: smer −1 až 1, k = zmena výšky pri približovaní a vzďaľovaní */
  bell(v, smer = 0, k = 1, vpred = 0.5) { if (!this.c) return; const c = this.c, t = c.currentTime, sm = P.smerovac(c, this.g.okolie, this.sluch), von = sm.n; sm.daj(smer, vpred); for (const [f, a, l] of [[1180, 1, 0.5], [1187, 0.45, 0.42], [2790, 0.4, 0.26], [4620, 0.2, 0.12], [592, 0.25, 0.6]]) { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f * k; g.gain.setValueAtTime(v * a * 0.35, t); g.gain.exponentialRampToValueAtTime(0.0005, t + l); o.connect(g); g.connect(von); o.start(t); o.stop(t + l + 0.05); } }
  /** húkačka rušňa: druh n = hlboký tón, v = vysoký, nv = oba, p = píšťala. Bez neho znie hlboký tón a pri rýchlom druhom stlačení vysoký. */
  horn(on, druh) {
    if (!this.c) return; const c = this.c, t = performance.now();
    if (on && !this.h) { const id = this.hid, k = druh || (t - (this.tHk || -9e9) < 400 && this.dH === 'n' ? 'v' : 'n'); this.dH = k; this.h = { c, stop: huk(c, this.hd, id, k, this.buf) }; }
    this.tH = t; if (!on && this.h) { this.tHk = t; if (this.h.c === c) this.h.stop(); this.h = null; }
  }
}
