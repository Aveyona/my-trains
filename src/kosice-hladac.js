// Misia Stratené číslo: kým posunovač čaká, druhý hráč chodí pešo medzi koľajami a číta listy na vozňoch. V zozname sú vymenené dve číslice, správny vozeň sedí odosielateľom, plombou aj číslicami.
// Koľaje a kroky sú v assets/posun-dvaja.json (kľúč Košice: číslo), nájdený vozeň potvrdí server (includes/posun-dvaja.php, pdnasiel). Listy, firmy aj čísla sú vymyslené, tvar čísla je skutočný.

const MESTA = ['Trnava', 'Žilina', 'Lučenec', 'Zvolen', 'Galanta', 'Humenné'], PLOMBY = ['červená', 'zelená', 'žltá', 'biela'], NAKLAD = ['káva v zrnkách', 'papier do tlačiarní', 'detské bicykle', 'pracie prášky', 'dlaždice', 'zemiakové lupienky', 'kancelárske stoličky', 'sirup'];
const ZO = 'Nitra', PL = 'modrá', TREST = 40, PRI = 2.4;
/** náhodné čísla podľa čísla misie, po obnovení stránky vyjdú rovnaké listy */
const nahoda = (n) => { let a = (n * 2654435761) >>> 0 || 1; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
/** kontrolná číslica čísla vozňa: číslice sa striedavo násobia dvoma a jednotkou a sčítajú sa cifry výsledkov */
export const kontrolna = (c) => { let s = 0; [...c].forEach((z, i) => { const n = +z * (i % 2 ? 1 : 2); s += n > 9 ? n - 9 : n; }); return (10 - (s % 10)) % 10; };
const tvar = (c) => `${c.slice(0, 2)} ${c.slice(2, 4)} ${c.slice(4, 8)} ${c.slice(8, 11)}-${c[11]}`;
const cislo = (rnd) => { const c = '3156' + (2000 + Math.floor(rnd() * 999)) + String(Math.floor(rnd() * 1000)).padStart(3, '0'); return c + kontrolna(c); };
/** listy pre všetky vozne: L[koľaj][vozeň] = { c, zo, pl }, z = zle opísané číslo zo zoznamu. T = [koľaj, vozeň] s liekmi */
export function listy(id, kolaji, vozniv, T) {
  const rnd = nahoda(id); let c, i; do { c = cislo(rnd); i = 5 + Math.floor(rnd() * 5); } while (c[i] === c[i + 1]); const z = c.slice(0, i) + c[i + 1] + c[i] + c.slice(i + 2);
  const L = Array.from({ length: kolaji }, () => Array.from({ length: vozniv }, () => ({ c: cislo(rnd), zo: MESTA[rnd() * MESTA.length | 0], pl: PLOMBY[rnd() * PLOMBY.length | 0], n: NAKLAD[rnd() * NAKLAD.length | 0] }))); L[T[0]][T[1]] = { c, zo: ZO, pl: PL, ok: 1 };
  // falošné stopy: tri vozne sedia len v niečom, posledný sedí odosielateľom aj plombou, ale má iné číslice
  const V = []; for (let a = 0; a < kolaji; a++) for (let b = 0; b < vozniv; b++) if (a !== T[0] || b !== T[1]) V.push(L[a][b]); const ber = () => V.splice(rnd() * V.length | 0, 1)[0]; ber().zo = ZO; ber().pl = PL; const q = ber(); q.zo = ZO; const p = ber(); p.zo = ZO; p.pl = PL; const k = c.slice(0, 10) + (+c[10] + 3) % 10; p.c = k + kontrolna(k); return { L, z };
}

export class Hladac {
  /** h = { S, net, spr, peso(), volby(), esc, toast, snd, cest(stanica) → Promise, poloz(e, { voz }), posli(b) } */
  constructor(h) { this.h = h; this.d = null; this.t = 0; }
  get on() { return !!this.d; }
  async start(d) {
    if (this.d) return; this.d = d; const i = this.h.net.stations.findIndex((s) => s.name === d.st); try { await this.h.cest(i); } catch (e) { this.d = null; this.h.toast(this.h.esc(e.message), 'bad'); return; } if (this.d !== d) return; this.S = d.S.map((q) => ({ ...q })); this.O = []; this.zle = 0; this.cak = 0; this.citane = new Set(); const T = [d.S.findIndex((q) => q.e === d.hl.e), d.hl.p]; this.Q = listy(d.id, d.S.length, d.S[0].voz.length, T);
  }
  koniec() { if (!this.d) return; this.d = null; this.h.volby().ukaz('hladac', null); }
  /** vozne sa postavia, keď sú koľaje načítané; hráč sa potom objaví medzi nimi */
  postav() {
    const { spr, net } = this.h; for (let i = this.O.length; i < this.S.length; i++) { const n0 = new Set(spr.vsetky.map((o) => o.id)); if (!this.h.poloz(this.S[i].e, this.S[i])) return false; this.O.push(spr.vsetky.find((o) => !n0.has(o.id))); }
    const w = this.O[0].voz[0].G.position, e = this.S[0].e, a = net.at(e, net.edges[e].len / 2, {}), l = Math.hypot(a.x - w.x, a.z - w.z) || 1, x = w.x - (a.x - w.x) / l * 16, z = w.z - (a.z - w.z) / l * 16; this.h.peso().obnov(x, z, w.y + 0.3, Math.atan2(-(a.x - x), -(a.z - z))); this.h.snd.radio(0.6); return true;
  }
  /** vozeň, pri ktorom hráč stojí: [koľaj, poradie] alebo null; najbližší */
  pri() { const p = this.h.peso(); let n = null; this.O.forEach((o, i) => o.voz.forEach((w, j) => { const m = w.G.worldToLocal(w.G.position.clone().set(p.x, w.G.position.y, p.z)), d = Math.hypot(Math.max(0, Math.abs(m.x) - 1.5), Math.max(0, Math.abs(m.z) - (w.z.len || 14) / 2)); if (d < PRI && (!n || d < n[2])) n = [i, j, d]; })); return n; }
  krok(dt) {
    if (!this.d || !this.Q || (this.t -= dt) > 0) return; this.t = 0.25; const V = this.h.volby(); if (this.O.length < this.S.length && !this.postav()) return void V.ukaz('hladac', { nadpis: 'Stratené číslo', pod: '', text: 'Vozne sa pripravujú na koľaje…', volby: [] });
    if (this.cak > 0) { this.cak -= 0.25; if (this.cak > 0) return void V.ukaz('hladac', { nadpis: 'Zlý vozeň', pod: `ostáva ${Math.ceil(this.cak)} s`, text: `Vo vnútri je ${this.co}. Vozeň treba znova zavrieť a zaplombovať.`, volby: [] }); }
    const p = this.pri(), pocet = this.S.length * this.S[0].voz.length, hl = `Hľadáš vozeň s liekmi. V zozname je číslo <b>${tvar(this.Q.z)}</b>, dve susedné číslice sú však vymenené. Odosielateľ ${ZO}, plomba ${PL}.`;
    if (!p) return void V.ukaz('hladac', { nadpis: 'Stratené číslo', pod: `prečítané ${this.citane.size} z ${pocet}`, text: `<b>Teraz:</b> Choď medzi vozne a zastav sa pri každom, ukáže sa jeho list. ${hl}`, volby: [] });
    const q = this.Q.L[p[0]][p[1]]; this.citane.add(p[0] + '-' + p[1]); V.ukaz('hladac', { nadpis: 'List na vozni', pod: `${p[0] + 1}. koľaj, ${p[1] + 1}. vozeň`, text: `Číslo <b>${tvar(q.c)}</b><br>Odosielateľ ${q.zo}, plomba ${q.pl}, náklad je rozmazaný.<br><small>${hl}</small>`, volby: [{ t: 'Toto je on, otvoriť', f: () => this.tip(q) }] });
  }
  async tip(q) {
    if (this.ide || this.cak > 0) return; if (!q.ok) { this.zle++; this.cak = TREST; this.co = q.n || 'iný náklad'; this.h.snd.beep(300, 0.3); this.t = 0; return; }
    this.ide = 1; try { await this.h.posli({ akcia: 'pdnasiel', i: 0, e: this.d.hl.e }); this.h.snd.beep(990, 0.25); } catch (e) { this.h.toast(this.h.esc(e.message), 'bad'); } this.ide = 0;
  }
}
