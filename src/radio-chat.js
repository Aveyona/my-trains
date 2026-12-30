// Správy medzi vlakmi cez vysielačku: komu, hotové správy, odoslanie, stlmenie a nahlásenie. Server: includes/vysielacka.php, prijaté správy nesie online.js (typ vys, vysm).
export const DOSAH = 15000, ZNAKOV = 160;
/** rovnaké kľúče a texty má MYTN_VYS_RYCHLE v includes/vysielacka.php */
export const RYCHLE = { pozdrav: ['Pozdrav', 'Zdravím na trati, šťastnú cestu.'], zver: ['Zver pri trati', 'Pozor, zver pri trati. Choďte opatrne a trúbte.'], prekazka: ['Prekážka', 'Pozor, prekážka na trati. Buďte pripravení zastaviť.'], zatebou: ['Idem za tebou', 'Idem za tebou.'], stojim: ['Stojím na trati', 'Stojím na trati, za mnou opatrne.'], pomoc: ['Potrebujem pomoc', 'Mám poruchu, potrebujem pomoc.'], dakujem: ['Ďakujem', 'Ďakujem, rozumiem.'] };

export class RadioChat {
  /** cfg = CFG.hrac; hraci() = online.hraci; ja() = [dĺžka, šírka] vlaku v stupňoch */
  constructor(cfg, hraci, ja) { Object.assign(this, { cfg, hraci, ja }); this.stlmeni = []; this.vyp = 0; this.zakaz = ''; this.url = cfg ? cfg.vysielacka || cfg.sync.replace(/sync(?=$|[?&#/])/, 'vysielacka') : ''; }
  async volaj(b) {
    const c = this.cfg, pos = () => fetch(this.url, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': c.nonce }, body: JSON.stringify(b) }); let r = await pos(), j = await r.json().catch(() => ({}));
    if (r.status === 403 && /nonce/.test(j.code || '')) { const n = await fetch(c.nonceUrl, { credentials: 'same-origin' }).then((q) => q.text()); if (/^[a-f0-9]{8,12}$/.test(n)) { c.nonce = n; r = await pos(); j = await r.json().catch(() => ({})); } }
    if (!r.ok) throw new Error(j.message || 'Vysielačka teraz neodpovedá.'); if (j.stlmeni) Object.assign(this, { stlmeni: j.stlmeni, vyp: j.vyp, zakaz: j.zakaz }); return j;
  }
  /** vlaky, ktoré ma počujú, od najbližšieho: { id, meno, vlak, d } */
  okolie() {
    const p = this.ja(); if (!p || !this.cfg) return []; const kx = 111320 * Math.cos(p[1] * Math.PI / 180), T = new Set(this.stlmeni.map((q) => q.id));
    return this.hraci().filter((q) => q.d && q.id !== this.cfg.id && Number.isFinite(q.d.x) && !T.has(q.id)).map((q) => ({ id: q.id, meno: q.meno, vlak: q.d.vlak || 'vlak bez čísla', d: Math.hypot((q.d.x - p[0]) * kx, (q.d.y - p[1]) * 110540) })).filter((q) => q.d <= DOSAH).sort((a, b) => a.d - b.d);
  }
  vlak(id) { const q = this.hraci().find((x) => x.id === id); return (q && q.d && q.d.vlak) || ''; }
  posli(komu, o) { return this.volaj({ akcia: 'posli', komu, ...o }); }
  /** kto práve riadi premávku: [{ id, meno, st }] */
  vypravcovia() { return (this.dis ? this.dis() : []).filter((q) => q.id !== (this.cfg || {}).id); }
  /** výpravca vlakom: o = { druh: prikaz, upoz alebo text, kluc, text, komu, st } */
  dispecer(o) { return this.volaj({ akcia: 'dis', ...o }); }
  potvrd(id, ano) { return this.volaj({ akcia: 'potvrd', id, ano: ano ? 1 : 0 }); }
  stlm(kto, on) { return this.volaj({ akcia: 'stlm', kto, on: on ? 1 : 0 }); }
  nahlas(id) { return this.volaj({ akcia: 'nahlas', id }); }
}
