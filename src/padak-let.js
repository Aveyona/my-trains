// Let padákovým klzákom z kopca: štart po fázach (plachta leží, plní sa, stúpa nad hlavu, rozbeh) a texty pre hráča. Ovláda sa rovnako ako rogalo: W držať = zdvihnúť plachtu a bežať, A a D = vyrovnať plachtu a zatáčať, S = brzda.
// Nadstavba na let rogala bez motora (LetZ v src/choc.js). Dostane ho ako parameter, aby sa dal zostaviť mimo hlavného súboru hry: const K = letPadak(LetZ).
// Plachtu pri štarte kreslí src/padak-model.js podľa T.pk = { n zdvihnutie, f naplnenie, k pád nabok, tah, sklon, kriz = krížový štart tvárou k plachte }.
const med = (x, a, b) => Math.max(a, Math.min(b, x));
const PAD = 0.62, SLOVA = [[/Závesné rogalo/g, 'Padákový klzák'], [/Rogalo sa samo otáča/g, 'Padák sa sám otáča'], [/rogalo sa samo otáča/g, 'padák sa sám otáča'], [/rogalo dosadne samo/g, 'padák dosadne sám'], [/rogalo mäkko dosadne/g, 'padák mäkko dosadne'], [/Rogalo pomaly klesá/g, 'Padák pomaly klesá'], [/iné rogalo/g, 'iný pilot'], [/Rogalo si zbalil/g, 'Padák si zbalil'], [/Rogalo si odložil na jeho/g, 'Padák si odložil na svoje'], [/Rogalo odložíš/g, 'Padák odložíš'], [/Odlož rogalo/g, 'Odlož padák'], [/Odložiť rogalo/g, 'Odložiť padák'], [/Zbaliť rogalo/g, 'Zbaliť padák'], [/Hrazdu si odtlačil/g, 'Brzdy si stiahol'], [/Hrazdu si neodtlačil/g, 'Brzdy si nestiahol'], [/hrazdu/g, 'brzdy'], [/Hrazdu/g, 'Brzdy'], [/Rogalo/g, 'Padák'], [/rogalo/g, 'padák']];
const slova = (t) => (typeof t === 'string' ? SLOVA.reduce((s, [a, b]) => s.replace(a, b), t) : t);

export const letPadak = (LetZ) => class LetPadak extends LetZ {
  constructor(l, T) { super(l, T); this.nazov = 'Padákový klzák'; { const q = this.h.rogalo && this.h.rogalo(); if (q && q.n) this.nazov = q.n; } this.pk = T.pk = { n: 0.02, f: 0, k: 0, tah: 0, sklon: 0 }; this.pf = 0; this.ps = Math.random() < 0.5 ? -1 : 1; this.stroj = 'padak'; }
  /** štart rogala (zdvihnutie na ramená) padák nemá, fázy plachty rieši poZemi */
  rozbeh(dt, f) { this.T.start = null; return f; }
  /** šušťanie plachty pri dvíhaní, buchnutie pri zaklopení a znovunafúknutí */
  zvuk() { super.zvuk(); const S = this.pk, { snd } = this.h, zk = this.mo.zak > 0.2 ? 1 : 0; if (zk !== (this.zk0 || 0)) { this.zk0 = zk; snd.hit(zk ? 0.3 : 0.2, zk ? 110 : 190); } if (this.let || !snd.puff) return; const k = S.f > 0.03 ? 0.25 + 3 * S.n * (1 - S.n) : 0; if (k > 0.3 && this.cas > (this.tSu || 0)) { this.tSu = this.cas + 0.45; snd.puff(0.07 * k, 0.5); } }
  /** texty rogala sa pri padáku povedia po padákovo */
  poPadakovo(f) { const h = this.h, v = h.volby, t0 = h.toast, u0 = v.ukaz, mal = Object.prototype.hasOwnProperty.call(h, 'toast'); let r; try { h.toast = (t, ...a) => t0.call(h, slova(t), ...a); } catch { /* len na čítanie */ } v.ukaz = (k, o) => u0.call(v, k, o && k === 'auto' ? { ...o, nadpis: slova(o.nadpis), text: slova(o.text), volby: (o.volby || []).map((b) => ({ ...b, t: slova(b.t) })) } : o); try { r = f(); } finally { v.ukaz = u0; try { if (mal) h.toast = t0; else delete h.toast; } catch { /* nič */ } } return r; }
  panel() { return this.poPadakovo(() => super.panel()); }
  von() { return this.poPadakovo(() => super.von()); }
  popis() { return super.popis().map(slova); }
  /** fázy štartu: 0 plachta leží, 1 stúpa, 2 je nad hlavou a beží sa, 3 spadla nabok */
  poZemi(dt, f, r, g) {
    const T = this.T, S = this.pk, s = Math.sin(T.a), c = Math.cos(T.a), hore = this.zem(T.x + s * 6, T.z + c * 6); T.pk = S; S.sklon = hore === null ? 0 : med((hore - g) / 6, -0.2, 0.6);
    if (this.pristal) { // po pristátí plachta klesne za pilota
      if (T.v < 1) { S.n += (0.02 - S.n) * Math.min(1, dt * 1.4); S.f += (0 - S.f) * Math.min(1, dt * 1.2); S.k = 0; S.tah = 0; if (S.n < 0.1) { this.pristal = 0; this.pf = 0; } } return super.poZemi(dt, Math.min(f, 0), r, g); }
    if (this.pf === 3) { S.k += (this.ps * 1.12 - S.k) * Math.min(1, dt * 2.2); S.f += (0.25 - S.f) * Math.min(1, dt * 1.5); S.n += (0.55 - S.n) * Math.min(1, dt * 1.5); S.tah = 0; this.pt += dt; super.poZemi(dt, -1, 0, g); if (this.pt > 2.6 && f <= 0) { this.pf = 0; this.ps = Math.random() < 0.5 ? -1 : 1; Object.assign(S, { n: 0.02, f: 0, k: 0 }); } return; }
    const a0 = T.a; super.poZemi(dt, f, this.pf === 2 ? r * 0.6 : r * (S.n > 0.1 ? 0.25 : 1), g); if (this.let) { S.k = 0; return; } const tahaj = f > 0 && this.dolu && !this.cakam && this.protiVetru(0) > -2;
    if (this.pf === 0 && !tahaj) S.kriz = this.protiVetru(0) > 3 ? 1 : 0; /* pri silnejšom vetre pilot dvíha plachtu tvárou k nej */
    if (tahaj) { S.tah = S.n < 0.97 ? 1 : 0; S.f = Math.min(1, S.f + dt / (S.kriz ? 1 : 1.4)); if (S.f > 0.35) S.n = Math.min(1, S.n + dt / (S.kriz ? 2.1 : 2.7)); } else { S.tah = 0; S.n = Math.max(0.02, S.n - dt / 1.6); if (S.n < 0.5) S.f = Math.max(0, S.f - dt / 1.5); }
    if (S.n < 0.97) { T.v = Math.min(T.v, tahaj ? 0.4 + 0.9 * S.n : 0.4); if (!tahaj && S.n > 0.1) T.a = a0; } this.pf = S.n >= 0.97 ? 2 : S.n > 0.06 ? 1 : 0;
    // plachta ide do strany, hráč ju vyrovná klávesom na tú stranu, kam ide (podbehne pod ňu); malé výchylky dorovná pilot sám
    if (S.n > 0.25 && S.n > 0.03) { const w = this.pf === 2 ? 0.7 : 1; S.k += (this.ps * 0.11 * w + 0.55 * w * S.k - r * 0.8 - (Math.abs(S.k) < 0.07 && this.pf === 2 ? S.k * 1.5 : 0)) * dt; if (this.pf === 2 && T.v > 6 && Math.abs(S.k) < 0.25) S.k *= Math.exp(-dt * 1.5); if (Math.abs(S.k) > PAD) { this.pf = 3; this.pt = 0; this.ps = Math.sign(S.k); this.h.snd.hit(0.25, 75); this.h.toast('Plachta spadla nabok. Pusť kláves, rozloží sa znova a štart zopakuješ.', 'bad'); } } else S.k *= Math.exp(-dt * 3);
  }
  teraz() {
    const { touch } = this.h, h = touch ? 'kruh vľavo hore' : 'W', b = touch ? 'kruhom do strán' : 'A a D', S = this.pk, kam = (k) => (touch ? (k > 0 ? 'kruh doprava' : 'kruh doľava') : k > 0 ? 'D' : 'A');
    if (!this.let && !this.pristal && !this.nac && !this.cakam && !this.dom) {
      if (this.pf === 3) return 'Plachta spadla nabok. Pusť kláves a počkaj, kým sa rozloží.'; if (this.dolu === false) return `Otoč sa ${b} dolu svahom, na rovine sa padák neodlepí.`; if (this.protiVetru(0) <= -2) return 'Vietor fúka zozadu, plachta sa nezdvihne. Otoč sa proti vetru.';
      const kr = Math.abs(S.k) > 0.1 ? ` Plachta ide ${S.k > 0 ? 'doprava' : 'doľava'}, stlač ${kam(S.k)}.` : ''; if (this.pf === 0) return S.kriz ? `Fúka silnejšie, štartuje sa tvárou k plachte. Drž ${h}: pilot ju zdvihne a sám sa otočí.` : `Drž ${h}: pilot potiahne a plachta sa zdvihne nad hlavu.`; if (this.pf === 1) return `Drž ${h}, plachta stúpa.${kr}`; return `Plachta je nad hlavou. Drž ${h} a bež dolu svahom, padák ťa zdvihne.${kr}`;
    }
    return slova(super.teraz());
  }
};
