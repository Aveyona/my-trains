// Klávesy hry: predvolené, hráčom zmenené a ich názvy. Každá akcia má dve miesta.
export const AKCIE = [
  ['Jazda', [
    ['up', 'Pridať ťah, odbrzdiť', 'KeyW', 'ArrowUp'], ['down', 'Ubrať ťah, brzdiť', 'KeyS', 'ArrowDown'], ['emerg', 'Rýchlobrzda (znova = povoliť)', 'KeyX'], ['rev', 'Smer vpred / vzad, keď stojíš', 'KeyR'], ['bdelost', 'Potvrdiť bdelosť (náročná misia), pešo skok', 'Space'],
    ['vyhL', 'Najbližšia výhybka vľavo', 'KeyQ'], ['vyhP', 'Najbližšia výhybka vpravo', 'KeyE'], ['horn', 'Húkačka', 'KeyD'], ['hornV', 'Húkačka, vysoký tón', 'Comma'], ['hornP', 'Píšťala', 'Period'], ['light', 'Svetlá', 'KeyA', 'KeyP'], ['wiper', 'Stierače', 'KeyF'], ['ostrek', 'Ostriekať čelné sklo, kde to rušeň vie', 'Shift+KeyF'],
    ['spriahlo', 'Odpojiť alebo pripojiť vozne', 'KeyG'], ['cabin', 'Prejsť na druhý koniec vlaku', 'KeyV'], ['krok', 'Ďalší krok pri spúšťaní rušňa', 'KeyN'], ['piesok', 'Sypať piesok, keď sa kolesá šmýkajú', 'KeyY', 'KeyZ']]],
  ['Pohľad a mapa', [['view', 'Pohľad: kabína, zvonku, pri trati', 'KeyC'], ['okno', 'Okienko: v stanici vyzrieť, počas jazdy otvoriť', 'KeyJ'], ['map', 'Mapa: malá, veľká, schovaná', 'KeyM'], ['hladaj', 'Hľadať obec alebo stanicu na mape', 'KeyI'], ['trasa', 'Zápisník: trasa a cieľ', 'Digit8', 'Numpad8'], ['noviny', 'Noviny', 'Digit9', 'Numpad9'], ['hud', 'Skryť údaje', 'KeyU']]],
  ['Vysielačka a správy', [['radio', 'Vysielačka', 'KeyT'], ['hovor', 'Hovoriť vysielačkou (držať)', 'KeyH'], ['chat', 'Nahlásiť poruchu, chat Vlaky', 'KeyB'], ['hudba', 'Rádio s hudbou', 'Digit0', 'Numpad0'], ['volba1', 'Prvá odpoveď pri udalosti', 'Digit1', 'Numpad1'], ['volba2', 'Druhá odpoveď pri udalosti', 'Digit2', 'Numpad2']]],
  ['Chôdza', [['ukon', 'Pešo: zobrať, otvoriť, nastúpiť, sadnúť si, osloviť', 'KeyE'], ['zrus', 'Pešo: odložiť, schovať, zavrieť, teraz nie', 'KeyQ'], ['telefon', 'Pešo vonku: vytiahnuť telefón a zavolať taxík', 'KeyP'], ['walk', 'Vstať od pultu alebo si k nemu sadnúť', 'KeyL'], ['vlak', 'Do vlaku a späť do rušňa', 'KeyK'], ['von', 'Vystúpiť z vlaku, nastúpiť do vlaku', 'KeyO'], ['chV', 'Dopredu', 'KeyW', 'ArrowUp'], ['chZ', 'Dozadu', 'KeyS', 'ArrowDown'], ['chL', 'Doľava', 'KeyA', 'ArrowLeft'], ['chP', 'Doprava', 'KeyD', 'ArrowRight'], ['beh', 'Rýchlejšie', 'ShiftLeft']]],
];
/** úkony vodiča na rušni: v náročnej misii vynulujú čas bdelosti rovnako ako jej tlačidlo */
export const UKON = /^(up|down|brake|release|emerg|rev|horn[VP]?|light|wiper|ostrek|cabin|spriahlo|krok|piesok|okno|vyh[LP]|radio|bdelost)$/;
/** Hráč smie dať bdelosti a rýchlobrzde spoločný kláves: v náročnej misii potvrdí bdelosť, inak brzdí. Predvolený medzerník mimo náročnej misie nerobí nič. */
const SPOLU = (a, b) => a !== b && [a, b].every((x) => x === 'emerg' || x === 'bdelost');
/** presunuté 30. 12. 2026: kto si nový kláves už dal na niečo iné, ostane mu a akcia si vezme prvý voľný z týchto */
const NAHRADA = { horn: ['KeyD', 'KeyH'], wiper: ['KeyF', 'KeyJ', 'KeyH'], okno: ['KeyJ', 'KeyF', 'KeyH'], hovor: ['KeyH', 'Semicolon'], hornV: ['Comma', 'Slash', 'BracketLeft'], hornP: ['Period', 'Slash', 'BracketRight'] };
const VSET = AKCIE.flatMap((s) => s[1]), CH = /^(ch[VZLP]|beh|ukon|zrus|telefon)$/, NEDA = /^(Escape|F\d+|Tab|Enter|NumpadEnter|Meta|OS|Control|Alt|ContextMenu|CapsLock|NumLock|ScrollLock|PrintScreen|NumpadAdd|NumpadSubtract)/;
const MENA = { Space: 'Medzerník', ArrowUp: '▲', ArrowDown: '▼', ArrowLeft: '◄', ArrowRight: '►', ShiftLeft: 'Shift', ShiftRight: 'Shift vpravo', Backspace: 'Backspace', Delete: 'Delete', Insert: 'Insert', Home: 'Home', End: 'End', PageUp: 'Page Up', PageDown: 'Page Down', Backquote: ';', Minus: '=', Equal: '´', BracketLeft: 'ú', BracketRight: 'ä', Semicolon: 'ô', Quote: '§', Backslash: 'ň', Comma: ',', Period: '.', Slash: '-' };

export class Klavesy {
  constructor(store) {
    this.store = store; this.moje = store.get('klavesy', {}) || {}; this.rozl = null; this.zmena = null; this.bdi = null; /* () => beží náročná misia */ this.zostav();
    try { if (navigator.keyboard && navigator.keyboard.getLayoutMap) navigator.keyboard.getLayoutMap().then((m) => { this.rozl = m; if (this.zmena) this.zmena(); }).catch(() => {}); } catch (e) { /* prehliadač rozloženie neprezradí */ }
  }
  zostav() { this.K = {}; for (const [id, , a = '', b = ''] of VSET) { const m = this.moje[id]; this.K[id] = Array.isArray(m) ? [m[0] || '', m[1] || ''] : [a, b]; } if (!this.moje.piesok) for (const id in this.moje) if (!CH.test(id) && Array.isArray(this.moje[id])) this.K.piesok = this.K.piesok.map((c) => (this.moje[id].includes(c) ? '' : c)); /* piesok nevezme kláves, ktorý si hráč už nastavil */ { const U = new Set(); for (const id in this.K) if (!CH.test(id) && !(id in NAHRADA && !this.moje[id])) for (const c of this.K[id]) U.add(c); for (const id in NAHRADA) if (!this.moje[id]) { const c = NAHRADA[id].find((q) => !U.has(q)) || ''; this.K[id] = [c, '']; U.add(c); } } this.A = {}; for (const id in this.K) if (!CH.test(id)) for (const c of this.K[id]) if (c && (id !== 'bdelost' || !this.A[c])) this.A[c] = id;
    if (!this.moje.ukon && ![undefined, 'vyhP', 'vyhL'].includes(this.A.KeyE)) this.K.ukon = [...this.K.von]; /* E si hráč dal na niečo iné, pešo ostane kláves na nastúpenie */
    if (!this.moje.zrus && ![undefined, 'vyhP', 'vyhL'].includes(this.A.KeyQ)) this.K.zrus = ['', '']; // Q si hráč dal na niečo iné, pešo ostanú číslice
    if (!this.moje.bdelost && this.A.Space !== 'emerg' && this.A.Space !== 'bdelost') this.K.bdelost = [this.volny('KeyZ') ? 'KeyZ' : '', '']; /* medzerník si hráč dal inde */ for (const c of this.K.bdelost) if (c && !this.A[c]) this.A[c] = 'bdelost';
    if (this.K.emerg.some(Boolean) && this.K.emerg.every((c) => !c || this.K.bdelost.includes(c))) { const c = ['KeyX', 'KeyZ'].find((q) => this.volny(q)); if (c) { this.K.emerg[this.K.emerg[0] ? 1 : 0] = c; this.A[c] = 'emerg'; } } /* rýchlobrzda musí ostať aj v náročnej misii */ }
  /** záložný kláves pre bdelosť a rýchlobrzdu; piesok ho uvoľní, druhý mu ostane */
  volny(c) { if (this.A[c] === 'piesok' && !this.moje.piesok) { this.K.piesok = this.K.piesok.map((q) => (q === c ? '' : q)); delete this.A[c]; } return !this.A[c]; }
  uloz() { this.store.set('klavesy', this.moje); this.zostav(); if (this.zmena) this.zmena(); }
  akcia(c, shift) { if (shift && this.A['Shift+' + c]) return this.A['Shift+' + c]; /* Shift + písmeno, len kde je tak nastavené */ return c && this.K.bdelost.includes(c) && this.bdi && this.bdi() ? 'bdelost' : this.A[c]; }
  je(id, c) { return this.K[id].includes(c); }
  drzi(id, held) { return this.K[id].some((c) => c && held.has(c)) ? 1 : 0; }
  chodza(c) { return ['chV', 'chZ', 'chL', 'chP'].some((id) => this.je(id, c)); }
  /** kláves tak, ako je napísaný na klávesnici hráča */
  meno(c) { if (!c) return ''; if (/^Shift\+/.test(c)) return 'Shift + ' + this.meno(c.slice(6)); if (/^Digit/.test(c)) return c.slice(5); if (/^Numpad\d/.test(c)) return 'Num ' + c.slice(6); const r = this.rozl && !/^(Space|Arrow|Shift)/.test(c) && this.rozl.get(c); if (r && r.trim()) return r.toLocaleUpperCase('sk'); return MENA[c] || c.replace(/^Key/, '').replace(/^Numpad/, 'Num '); }
  popis(id) { return this.K[id].filter(Boolean).map((c) => this.meno(c)).join(' / '); }
  prve(id) { return this.meno(this.K[id][0] || this.K[id][1]) || '–'; }
  zmenene() { return Object.keys(this.moje).length > 0; }
  predvolene() { this.moje = {}; this.uloz(); }
  /** nastaví kláves; vráti dôvod, prečo sa nedá, alebo názov akcie, ktorej ho vzal */
  nastav(id, i, c) {
    if (c && NEDA.test(c)) return { chyba: 'Tento kláves používa hra alebo prehliadač, vyber iný.' }; let vzal = '';
    if (c) for (const [k, n] of VSET) if (CH.test(k) === CH.test(id) && !SPOLU(k, id) && this.K[k].includes(c) && !(k === id && this.K[k][i] === c)) { this.moje[k] = this.K[k].map((q) => (q === c ? '' : q)); if (k !== id && k !== 'bdelost') vzal = n; if (k === 'bdelost' && k !== id && !this.moje[k].some(Boolean)) delete this.moje[k]; this.zostav(); }
    const p = [...this.K[id]]; p[i] = c || ''; this.moje[id] = p; this.uloz(); return { vzal };
  }
  /** v hláškach nahradí predvolené písmená tými, ktoré si hráč nastavil */
  text(h) {
    if (typeof h !== 'string' || (!this.zmenene() && !this.rozl)) return h; const N = {}; for (const [id, , a] of VSET) if (!CH.test(id) && /^Key/.test(a)) N[a.slice(3)] = this.prve(id); const vyh = [this.prve('vyhL'), this.prve('vyhP')]; N.E = this.prve('ukon'); N.Q = this.prve('zrus'); /* E a Q samotné sú v hláškach úkony pešo, výhybky majú vlastný tvar */ const z = (x) => N[x] || x;
    return h.replace(/W A S D/g, ['chV', 'chL', 'chZ', 'chP'].map((i) => this.prve(i)).join(' ')).replace(/klávesmi Q a E/g, () => `klávesmi ${vyh[0]} a ${vyh[1]}`).replace(/(kláves(?:om)? (?:<b>)?)([A-Z])(?![a-zá-ž])/g, (m, a, b) => a + z(b)).replace(/((?:cez|stlač) )([A-Z])(?![a-zá-ž])/g, (m, a, b) => a + z(b)).replace(/\(([A-Z])\)/g, (m, b) => `(${z(b)})`).replace(/(^|[ ,(])([A-Z])(?= = )/g, (m, a, b) => a + z(b)).replace(/(^|[ ,.] )([CEKL])(?= (?:mení|ťa|pri|ešte|alebo klik)(?![a-zá-ž]))/g, (m, a, b) => a + z(b));
  }
}
