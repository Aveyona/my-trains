// Spoločné koľajisko: jazdné cesty hráčov. Hra pošle sled hrán pod vlakom a pred ním, server ho pridelí po návestidlo, za ktorým už cestu drží iný vlak.
// Rovnaký smer po tej istej koľaji si neprekáža (rozostup strážia návestidlá), opačný smer a iná poloha výhybky áno. Polohy výhybiek si pamätá a rozošle všetkým.
const STOJI = 45000, STANICA = 60000, PAMAT = 72e5, von = (q) => q[0] * 2 + (q[1] > 0 ? 1 : 0), dnu = (q) => q[0] * 2 + (q[1] > 0 ? 0 : 1);
const sled = (z, max) => (Array.isArray(z) ? z.slice(0, max).filter((q) => Array.isArray(q) && Number.isInteger(q[0]) && q[0] >= 0 && q[0] < 1e7).map((q) => [q[0], q[1] < 0 ? -1 : 1]) : []);

export class Kolajisko {
  /** stoji(id) = ako dlho vlak stojí v ms, posli(id, správa), vsetkym(správa) */
  constructor(ulozene, h) { this.h = h; this.H = new Map(); this.V = new Map((Array.isArray(ulozene) ? ulozene : []).filter((q) => Array.isArray(q) && q.length === 2)); this.zm = new Map(); this.dis = new Set(); this.podp = ''; this.stop = new Map(); /* hráč -> kto ho drží */ this.ST = new Map(); /* stanica -> [výpravca, kedy sa ozval] */ this.smieGvd = null; /* prepínač práv z webu: null = koľaj vlaku z poriadku mení každý výpravca, inak len správcovia v zozname */ this.kto = new Map(); /* výhybka -> [výpravca, kedy] */ }
  /** kto sú výpravcovia, hlási web (číslo alebo zoznam); keď niektorý skončí, jeho príkazy zanikajú a riadi automatika */
  vypravca(d) { const L = (Array.isArray(d) ? d : [d]).map((q) => +q || 0).filter(Boolean).slice(0, 50), p = L.join(); if (p === this.podp) return; this.podp = p; this.dis = new Set(L); for (const [st, q] of this.ST) if (!this.dis.has(q[0])) this.ST.delete(st); for (const [i, kto] of [...this.stop]) if (!this.dis.has(kto)) { this.stop.delete(i); this.pocitaj(i); } }
  /** každú stanicu riadi jeden výpravca, kto ju otvorí prvý; bez ozvania sa po minúte uvoľní. Vráti id toho, kto ju má */
  stanica(kto, st, now = Date.now()) { for (const [s, q] of this.ST) if (now - q[1] > STANICA || (q[0] === kto && s !== st)) this.ST.delete(s); if (!Number.isInteger(st) || st < 0 || st > 5000) return 0; const q = this.ST.get(st); if (q && q[0] !== kto) return q[0]; this.ST.set(st, [kto, now]); return kto; }
  /** smie výpravca meniť výhybky? sám na sieti vždy, inak len vo svojej stanici */
  ma(kto, now = Date.now()) { if (this.dis.size < 2) return true; for (const q of this.ST.values()) if (q[0] === kto && now - q[1] <= STANICA) return true; return false; }
  /** príkaz výpravcu: ďalšiu cestu hráčovi nedávať (stojacemu ju hneď vziať) alebo ho pustiť */
  prikaz(kto, d) {
    if (!this.dis.has(kto)) return; const nie = (t) => this.h.posliDis({ k: 'vyhnie', t }, kto); if (d.kom === 'stanica') return this.h.posliDis({ k: 'stanica', st: d.st, kto: this.stanica(kto, d.st) }, kto);
    if (d.kom === 'vyprav' || d.kom === 'ukonci') { const W = this.h.vlastne && this.h.vlastne(); if (!W) return; const r = d.kom === 'vyprav' ? W.vyprav(kto, d.P, d) : W.ukonci(kto, Number.isInteger(d.id) ? d.id : 0); return this.h.posliDis({ k: 'vyprav', ...(typeof r === 'string' ? { t: r } : { id: r.id }), kom: d.kom }, kto); } // vlak mimo grafikonu
    if (d.kom === 'kolaj') { // vlak z poriadku po inej koľaji
      const V = this.h.vlaky && this.h.vlaky(); if (!V || !Number.isInteger(d.id)) return; if (this.smieGvd && d.id % 10000 < 9000 && !this.smieGvd.has(kto)) return nie('Vlaky podľa grafikonu smie meniť len správca.'); if (!this.ma(kto)) return nie('Stanicu riadi iný výpravca.'); if (!d.r) { if (!V.zrusPresmerovanie(d.id)) return nie('Vlak je už príliš blízko, cesta sa nedá zrušiť.'); return this.h.vsetkym({ k: 'obch', V: { [d.id]: null } }); } const r = V.presmeruj(d.id, d.r, [...this.H.values()].map((q) => q.z.slice(0, q.n))); return typeof r === 'string' ? nie(r) : this.h.vsetkym({ k: 'obch', V: { [d.id]: r } });
    }
    if (d.kom === 'vyh') { if (!this.ma(kto)) return nie('Stanicu riadi iný výpravca.'); // výhybka v stanici; na postavenej ceste sa neprestaví
      const { key: K, ciel: c } = d; if (!Number.isInteger(K) || !Number.isInteger(c) || K < 0 || K > 2e7 || c < 0 || c > 1e7) return; const iny = this.kto.get(K); if (iny && iny[0] !== kto && this.dis.has(iny[0]) && Date.now() - iny[1] < 18e4) return nie('Výhybku práve prestavil iný výpravca.'); for (const [id, q] of this.H) for (let i = 1; i < q.n; i++) { const a = q.z[i - 1], b = q.z[i]; if (von(a) === K || dnu(b) === K) return this.h.posliDis({ k: 'vyhnie', id }, kto); } this.kto.set(K, [kto, Date.now()]); this.V.set(K, [c, Date.now()]); return this.h.vsetkym({ k: 'vyh', r: 1, V: [[K, c]] });
    }
    if (!this.H.has(d.id)) return; const q = this.H.get(d.id); if (d.kom === 'drz') { this.stop.set(d.id, kto); if (this.h.stoji(d.id) > 0) { q.n = q.zn; q.mal = new Set(q.z.slice(0, q.zn).map(von)); } } else if (d.kom === 'pust') this.stop.delete(d.id); else return; this.pocitaj(d.id); }
  ziadost(id, d) {
    const z = sled(d.z, 90); if (!z.length) return this.zrus(id); const s = this.H.get(id), zn = Math.max(1, Math.min(z.length, Math.floor(+d.zn) || 1)), q = { z, zn, g: Number.isInteger(d.g) && d.g > 0 ? d.g : 0, zs: (Array.isArray(d.zs) ? d.zs.slice(0, 40) : []).filter((i) => Number.isInteger(i) && i >= 0 && i < z.length), vy: (Array.isArray(d.vy) ? d.vy.slice(0, 90) : []).filter((v) => Array.isArray(v) && Number.isInteger(v[0]) && Number.isInteger(v[1]) && v[0] >= 0 && v[0] < 2e7 && v[1] >= 0 && v[1] < 1e7), n: 0, blok: null, poslane: s && s.poslane, cesta: s && s.cesta, mal: new Set(s ? s.z.slice(0, s.n).map(von) : []) };
    this.H.set(id, q); this.pocitaj(id);
  }
  zrus(id) { this.stop.delete(id); if (this.H.delete(id)) this.h.vsetkym({ k: 'drzi', H: { [id]: null } }); }
  /** prekážka na úseku i sledu z: kto cestu drží; makke = cesta dlho stojaceho vlaku sa dá prevziať */
  prekazka(id, z, i, zn) {
    const [e, s] = z[i], a = z[i - 1]; for (const [iny, B] of this.H) { if (iny === id) continue; const mak = this.h.stoji(iny) > STOJI; for (let k = 0; k < B.n; k++) {
      const [f, t] = B.z[k], b = B.z[k - 1]; let zle = f === e && t !== s && i >= zn; if (!zle && a && b) for (const [K1, c1] of [[von(a), e], [dnu(z[i]), a[0]]]) for (const [K2, c2] of [[von(b), f], [dnu(B.z[k]), b[0]]]) if (K1 === K2 && c1 !== c2) zle = true; if (zle) return { iny, makke: mak && k >= B.zn };
    } } const p = this.vlak(z, i, zn, (this.H.get(id) || {}).g); return p ? { iny: 0, ...p } : null;
  }
  /** vlak z poriadku, ktorý už vyšiel a s hráčom by sa na úseku i stretol; od = kde sa začína spoločná koľaj v opačnom smere */
  vlak(z, i, zn, g) {
    const V = this.h.vlaky && this.h.vlaky(); if (!V || i < zn) return null; const { E, K, S } = V.index(), now = Date.now(), v = Math.max(16, this.v || 0); let d = 0; for (let k = zn; k < i; k++) d += V.dlzka(z[k][0]); const l = V.dlzka(z[i][0]), a = now + d / v * 1000 - 45000, b = now + (d + l) / v * 1000 + 60000, zaMnou = (id) => { const s = S.get(id); return z.slice(0, zn).some((q) => s.has(von(q))); }, cas = (o) => o.a < b && o.b > a;
    for (const o of E.get(z[i][0] * 2 + (z[i][1] > 0 ? 0 : 1)) || []) if (cas(o) && o.id !== g) { const s = S.get(o.id); let k = i; while (k > zn && s.has(z[k - 1][0] * 2 + (z[k - 1][1] > 0 ? 0 : 1))) k--; return { cislo: o.cislo, od: k }; }
    for (const [k, c] of [[von(z[i - 1]), z[i][0]], [dnu(z[i]), z[i - 1][0]]]) for (const o of K.get(k) || []) if (o.c !== c && o.id !== g && cas(o) && !zaMnou(o.id)) return { cislo: o.cislo }; return null;
  }
  pocitaj(id) {
    const q = this.H.get(id); if (!q) return; this.v = Math.abs(this.h.rychlost ? this.h.rychlost(id) : 0); let k = q.zn, bl = null, vl = '', ber = [], drz = -1; if (this.stop.has(id)) { drz = 0; while (drz < q.z.length && (drz < q.zn || q.mal.has(von(q.z[drz])))) drz++; } for (; k < q.z.length; k++) { if (k === drz) { bl = -1; vl = 'výpravca'; break; } const p = this.prekazka(id, q.z, k, q.zn); if (!p) continue; if (p.makke) { ber.push([k, p.iny]); continue; } bl = p.iny; vl = p.cislo || ''; if (p.od !== undefined) k = p.od; break; }
    let n = k; if (bl !== null) { n = q.zn; for (const i of q.zs) if (i < k) n = Math.max(n, i + 1); let m = 0; while (m < k && (m < q.zn || q.mal.has(von(q.z[m])))) m++; n = Math.max(n, m); }
    q.n = n; q.mal = new Set(q.z.slice(0, n).map(von)); for (const iny of new Set(ber.filter((b) => b[0] < n).map((b) => b[1]))) { const B = this.H.get(iny); if (B) { B.n = B.zn; B.mal = new Set(B.z.slice(0, B.n).map(von)); B.blok = id; this.oznam(iny, B); } }
    q.blok = bl; q.vlak = vl; q.blokE = bl !== null ? q.z[k] : null; this.oznam(id, q);
    const mam = new Set(); for (let i = 1; i < n; i++) { mam.add(von(q.z[i - 1]) + ':' + q.z[i][0]); mam.add(dnu(q.z[i]) + ':' + q.z[i - 1][0]); } const now = Date.now(); for (const [K, c] of q.vy) if (mam.has(K + ':' + c)) { const v = this.V.get(K); if (!v || v[0] !== c) this.zm.set(K, c); this.V.set(K, [c, now]); }
  }
  oznam(id, q) {
    const v = { z: q.z.slice(0, q.n), n: q.zn, b: q.blok, v: q.vlak || undefined, s: this.stop.has(id) ? 1 : undefined }, d = JSON.stringify(v); if (d !== q.poslane) { q.poslane = d; this.h.vsetkym({ k: 'drzi', H: { [id]: v } }); }
    const c = JSON.stringify([q.blok, q.vlak, q.blokE, q.n > q.zn]); if (c !== q.cesta) { q.cesta = c; this.h.posli(id, { k: 'cesta', kto: q.blok, vlak: q.vlak || undefined, e: q.blokE, ide: q.n > q.zn ? 1 : 0 }); }
  }
  /** raz za sekundu: kto už nejazdí, uvoľní cestu; čakajúci skúsia znova */
  tik(zivi) {
    for (const id of [...this.H.keys()]) if (!zivi.has(id)) this.zrus(id); for (const [id, q] of this.H) if (q.blok !== null) this.pocitaj(id);
    if (this.zm.size) { this.h.vsetkym({ k: 'vyh', V: [...this.zm] }); this.zm.clear(); } const t = Date.now(); if (t - (this.tU || 0) > 6e5) { this.tU = t; for (const [K, v] of this.V) if (t - v[1] > PAMAT) this.V.delete(K); for (const [K, v] of this.kto) if (t - v[1] > 18e4) this.kto.delete(K); }
  }
  cele() { return [{ k: 'vyh', cele: 1, V: [...this.V].slice(-4000).map(([K, v]) => [K, v[0]]) }, { k: 'drzi', cele: 1, H: Object.fromEntries([...this.H].map(([id, q]) => [id, { z: q.z.slice(0, q.n), n: q.zn, b: q.blok, v: q.vlak || undefined, s: this.stop.has(id) ? 1 : undefined }])) }]; }
  caka() { let n = 0; for (const q of this.H.values()) if (q.blok !== null) n++; return n; }
}
