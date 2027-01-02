// Letecké súťaže My Planes (server includes/planes-sutaz.php). Prvá je najdlhší dolet z Veľkého Choča. Pilot sa prihlási na štarte, výsledok meria server.
// Súťaže sú záznamy zo servera (CFG.hrac.sutaz.zoznam): štartovisko, kategórie podľa počasia, trvanie. Každá kategória má vlastný rebríček.
// Panel na štarte si text a tlačidlá pýta cez MYTN_HRA.sutaz(id štartoviska).
import { cas, dlzka } from './lety.js';
/** výsledok slovom podľa druhu súťaže; nový druh = nový riadok */
const hms = (s) => `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(Math.round(s) % 60).padStart(2, '0')}`, VYSLEDOK = { dolet: dlzka, cas, trat: hms };
/** druh súťaže => o čo ide a čo sa ráta; predvoľba počasia => názov */
const OCO = { dolet: ['kto doletí najďalej', 'Ráta sa priama vzdialenosť odtiaľto po miesto, kde riadne pristaneš.'], cas: ['kto vydrží najdlhšie vo vzduchu', 'Ráta sa čas od odlepenia po riadne pristátie, pristáť môžeš kdekoľvek.'], trat: ['kto trať preletí najrýchlejšie', 'Ráta sa čas od odlepenia po riadne pristátie na cieľovom letisku. Otočné body stačí preletieť v okruhu 3 km, palivo máš na celú trať.'] }, POCASIE = { zive: 'Živé počasie', termika: 'Leto s termikou' };
/** časť karty pilota: poháre a ocenenia hráča, rebríčky terajšieho kola a víťazi minulého; D = CFG.hrac.sutaz, esc = ošetrenie textu */
export function kartaSutazi(D, esc) {
  if (!D || !D.zoznam) return ''; const P = D.pohare || [], K = D.kolo || { n: '', do: '', min: '' };
  const poh = `<h3>Poháre a ocenenia</h3>${P.length ? `<div class="pl-odz">${P.map((c) => `<div class="ma"><b>${esc(c.co)}</b>${esc(c.n.slice(c.co.length + 2))}, ${(VYSLEDOK[(D.zoznam[c.sut] || {}).druh] || String)(c.m)}</div>`).join('')}</div>` : '<p class="popis">Zatiaľ žiadne. Víťaz každej kategórie dostane po skončení mesačného kola zlatý pohár, druhý a tretí ocenenie.</p>'}`;
  const sut = Object.entries(D.zoznam).filter(([, q]) => q.bezi).map(([id, q]) => { const f = VYSLEDOK[q.druh] || String, V = (D.vitazi || []).filter((v) => v.sut === id);
    return `<h3>Súťaž ${esc(q.n)}${K.n ? `, kolo ${esc(K.n)}` : ''}</h3><p class="popis">Prihlásiš sa na štarte. Kolo sa končí ${esc(K.do)}, potom sa rozdajú poháre a začne nové.${V.length ? ` Kolo ${esc(K.min)} vyhrali: ${V.map((v) => `${esc(v.meno)} (${esc(q.kat[v.kat] || '')}, ${f(v.m)})`).join(', ')}.` : ''}</p><div class="pl-rebs">${Object.keys(q.kat).map((k) => { const L = ((D.reb || {})[id] || {})[k] || []; return `<div><h3>${esc(q.kat[k])}</h3>${L.length ? `<ol class="pl-reb">${L.map((r) => `<li${r.ja ? ' class="ja"' : ''}><span>${r.por}.</span><b>${esc(r.meno)}</b><span>${r.n}×</span><span>${f(r.m)}</span></li>`).join('')}</ol>` : '<p class="popis">V tomto kole ešte nikto neletel.</p>'}</div>`; }).join('')}</div>`; }).join('');
  return poh + sut;
}

export class Sutaz {
  /** h = { data() = CFG.hrac.sutaz { url, reg: 'súťaž:kategória', reb = rebríčky terajšieho kola, zoznam, kolo, pohare, vitazi } alebo null, zmen(údaje zo servera), posli(url, telo), toast, esc, pocasie() = id zvolenej predvoľby, stroj() = 'rogalo' alebo 'padak' } */
  constructor(h) { this.h = h; this.viac = 0; this.ide = 0; }
  /** súťaž, ktorá štartuje zo štartoviska id a práve beží: [id súťaže, záznam] */
  naStarte(id) { const D = this.h.data(); return (D && Object.entries(D.zoznam || {}).find(([, q]) => q.start === id && q.bezi)) || null; }
  /** kategória súťaže q podľa počasia, v ktorom hráč práve je; '' = v tomto počasí sa nesúťaží */
  kat(q) { const p = q.pocasie[this.h.pocasie()]; return !p ? '' : q.podla === 'stroj' ? (q.kat[this.h.stroj(q)] ? this.h.stroj(q) : '') : p; }
  /** prihláška, ktorá sa v terajšom počasí dá letieť: 'súťaž:kategória' alebo '' */
  platna() { const D = this.h.data(), id = D && D.reg ? D.reg.split(':')[0] : '', q = id && D.zoznam[id]; return q && D.reg === id + ':' + this.kat(q) ? D.reg : ''; }
  /** súťaž na trati, do ktorej je pilot prihlásený: záznam s otočnými bodmi alebo null */
  trat() { const r = this.platna(), q = r && this.h.data().zoznam[r.split(':')[0]]; return q && q.body && q.body.length ? q : null; }
  /** vzlet: otočné body sa rátajú odznova */
  vzlet() { this.bod = 0; this.tB = 0; }
  /** poloha za letu { lo, la }: pri otočnom bode ho ohlási serveru a povie, kam ďalej */
  poloha(m) {
    const q = this.trat(), n = performance.now(); if (!q || this.posielam || n < (this.tB || 0)) return; this.tB = n + 1000; const i = this.bod || 0, b = q.body[i]; if (!b || i >= q.body.length - 1) return;
    if (Math.hypot((m.lo - b.lo) * Math.cos(b.la * Math.PI / 180) * 111320, (m.la - b.la) * 111250) > b.km * 1000 - 150) return; this.posielam = 1;
    this.h.posli(this.h.data().url, { akcia: 'bod', lo: m.lo, la: m.la }).then((r) => { this.bod = r.bodov; const d = q.body[r.bodov]; this.h.toast(`Otočný bod ${b.n} máš zaletený. ${r.bodov >= q.body.length - 1 ? `Teraz leť do cieľa a pristaň: ${d.n}.` : `Ďalší bod: ${d.n}.`}`, 'ok'); }, (e) => { this.tB = performance.now() + 8000; console.warn('Otočný bod', e); }).finally(() => { this.posielam = 0; });
  }
  /** čo sa pridá k hláseniu vzletu a konca letu */
  plus() { const r = this.platna(); return r ? { sut: r } : {}; }
  async posli(telo) { const D = this.h.data(); if (!D || this.ide) return; this.ide = 1; try { this.h.zmen(await this.h.posli(D.url, telo)); return true; } catch (e) { this.h.toast('Súťaž: ' + this.h.esc(e.message || 'server neodpovedal'), 'bad'); } finally { this.ide = 0; } }
  async prihlas(id, q) { const k = this.kat(q); if (k && await this.posli({ akcia: 'prihlas', sut: id, kat: k })) this.h.toast(`Si prihlásený do súťaže ${q.n}, kategória ${q.kat[k]}. Ráta sa tvoj najbližší let odtiaľto.`, 'ok'); }
  async odhlas() { if (await this.posli({ akcia: 'odhlas' })) this.h.toast('Zo súťaže si odhlásený, najbližší let sa neráta.'); }
  riadky(id, q, k, n) { const D = this.h.data(), L = ((D.reb && D.reb[id] && D.reb[id][k]) || []).filter((r, i) => i < n || r.ja), f = VYSLEDOK[q.druh] || String; return L.length ? L.map((r) => `${r.por}. ${r.ja ? '<b>' : ''}${this.h.esc(r.meno)}${r.ja ? '</b>' : ''} ${f(r.m)}`).join(', ') : 'zatiaľ nikto'; }
  /** doplnok panela na štarte: { text, volby }; kde nie je súťaž a bez prihlásenia prázdny */
  panel(start) {
    const S = this.naStarte(start), D = this.h.data(); if (!S) return { text: '', volby: [] }; const [id, q] = S, k = this.kat(q), N = Object.keys(q.pocasie).map((p) => POCASIE[p] || p), O = OCO[q.druh] || OCO.dolet, R = { t: this.viac ? 'Skryť rebríček' : 'Rebríček súťaže', f: () => { this.viac = !this.viac; } };
    const reb = this.viac ? Object.keys(q.kat).map((c) => `<br><b>${q.kat[c]}:</b> ${this.riadky(id, q, c, 10)}.`).join('') : k ? ` Vedie: ${this.riadky(id, q, k, 1)}.` : '', H = `<br><b>Súťaž ${q.n}:</b> `;
    if (!k) return { text: `${H}${q.pocasie[this.h.pocasie()] ? 's týmto strojom sa nesúťaží.' : `lieta sa len v počasí ${N.join(' alebo ')}. Počasie si vyberieš v menu pred štartom.`}${reb}`, volby: [R] };
    if (this.platna() === id + ':' + k) return { text: `${H}si prihlásený, kategória ${q.kat[k]}. ${O[1]}${reb}`, volby: [{ t: 'Odhlásiť zo súťaže', f: () => this.odhlas() }, R] };
    return { text: `${H}${q.body && q.body.length ? `štart tu, ${q.body.map((b, i) => (i < q.body.length - 1 ? 'ponad ' : 'pristátie ') + b.n).join(', ')}; ` : ''}${O[0]}${D.kolo ? ` v kole ${D.kolo.n}, víťaz získa zlatý pohár` : ''}. Teraz sa letí kategória ${q.kat[k]}.${reb}`, volby: [{ t: 'Prihlásiť sa do súťaže', f: () => this.prihlas(id, q) }, R] };
  }
  /** odpoveď servera po súťažnom lete */
  zapis(s) {
    this.h.zmen(s); const D = this.h.data(), q = (D.zoznam || {})[s.id] || { n: '', kat: {}, druh: 'dolet' }, f = VYSLEDOK[q.druh] || String, ja = ((s.reb && s.reb[s.id] && s.reb[s.id][s.kat]) || []).find((r) => r.ja);
    setTimeout(() => this.h.toast(s.plati ? `Súťaž ${q.n}, ${q.kat[s.kat] || ''}: ${f(s.m)}.${s.rekord ? ' Je to tvoj najlepší výsledok!' : ''}${ja ? ` V rebríčku si ${ja.por}. s ${f(ja.m)}.` : ''}` : `Súťažný let neplatí: ${this.h.esc(s.dovod)} Na ďalší pokus sa prihlás znova na štarte.`, s.plati ? 'ok' : 'bad'), this.h.po ?? 9000);
  }
}
