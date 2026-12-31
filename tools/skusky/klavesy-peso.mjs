// Klávesy pešo: ktorá možnosť v paneli má E, ktorá Q a čo ostáva na čísliciach; predvolené a zmenené klávesy.
// node tools/skusky/klavesy-peso.mjs   (bez prehliadača, hneď)
let zle = 0; const ok = (n, v, x) => { if (!v) zle++; console.log(v ? 'ok  ' : 'ZLE ', n, v ? '' : JSON.stringify(x)); };
const el = () => ({ dataset: {}, hidden: false, innerHTML: '', addEventListener() {}, setAttribute() {}, toggleAttribute() {}, append() {} }); globalThis.document = { createElement: el }; globalThis.addEventListener = () => {};
const { Volby } = await import('../../src/volby.js'), { Klavesy } = await import('../../src/klavesy.js');
const store = (m = {}) => ({ get: (k, d) => m[k] ?? d, set: (k, v) => { m[k] = v; } });
let pes = 1, pri = 0, kl = new Klavesy(store()), stlacil = ''; const V = new Volby({ app: el(), touch: 0, esc: (t) => t, bezi: () => true, zaneprazdneny: () => false, peso: () => pes, pri: () => pri, klaves: (a) => kl.prve(a) });
const m = (t, x = {}) => ({ t, f: () => { stlacil = t; }, ...x }), tl = () => [...V.el.innerHTML.matchAll(/<i>(.*?)<\/i> ([^<]*)/g)].map((q) => q[1] + ' ' + q[2]).join(', '), uk = (o, k = 'drezina') => { for (const q of Object.keys(V.O)) V.ukaz(q, null); V.ukaz(k, { nadpis: 'x', ...o }); return tl(); };
ok('kľúč je na E', uk({ volby: [m('Vziať kľúč', { main: 1 }), m('Dať sa do reči so strážnikom', { main: 1 }), m('Návod')] }) === 'E Vziať kľúč, 2 Dať sa do reči so strážnikom, 3 Návod', tl());
V.stlac('ukon'); ok('E zoberie kľúč', stlacil === 'Vziať kľúč', stlacil); V.volba(0); ok('číslica funguje ďalej', stlacil === 'Vziať kľúč'); ok('Q bez odloženia nerobí nič', V.stlac('zrus') === false);
ok('zbraň: E výzva, 2 výstrel, Q schovať', uk({ volby: [m('Stoj, polícia!', { main: 1 }), m('Vystreliť', { bad: 1 }), m('Schovať zbraň')] }, 'polz') === 'E Stoj, polícia!, 2 Vystreliť, Q Schovať zbraň', tl()); V.stlac('zrus'); ok('Q schová zbraň', stlacil === 'Schovať zbraň');
ok('zrušenie misie nie je na Q', uk({ volby: [m('Porozprávať sa', { main: 1 }), m('Zrušiť misiu')] }, 'polm') === 'E Porozprávať sa, 2 Zrušiť misiu', tl());
ok('Odložiť klin ako hlavný úkon je na E', uk({ volby: [m('Odložiť klin', { main: 1 }), m('Návod')] }) === 'E Odložiť klin, 2 Návod', tl());
ok('rozhovor má číslice', uk({ rec: 1, volby: [m('Dobrý večer', { main: 1 }), m('Zavrieť')] }) === '1 Dobrý večer, 2 Zavrieť', tl()); stlacil = ''; ok('E v rozhovore nič nevyberie', !V.stlac('ukon') && !stlacil);
ok('výber z rovnocenných možností má číslice', uk({ volby: [m('A'), m('B')] }) === '1 A, 2 B', tl()); ok('vstať zo sedadla je E', uk({ volby: [m('Čítať noviny'), m('Vstať', { e: 1 })] }, 'miesto') === '1 Čítať noviny, E Vstať', tl());
const T = { volby: [m('Ísť k taxíku', { main: 1 }), m('Zrušiť')] }; ok('taxík ďaleko od dverí je na E', uk(T, 'taxitel') === 'E Ísť k taxíku, 2 Zrušiť', tl()); pri = 1; V.obnov(); ok('pri dverách patrí E dverám', tl() === '1 Ísť k taxíku, 2 Zrušiť' && !V.maE(), tl()); pri = 0;
uk({ volby: [m('Vziať kľúč', { main: 1 })] }); pes = 0; V.obnov(); ok('v rušni ostávajú číslice', tl() === '1 Vziať kľúč' && !V.stlac('ukon'), tl()); pes = 1; V.obnov(); ok('po vstaní sa písmeno vráti', tl() === 'E Vziať kľúč', tl());
// nastavenie klávesov
ok('predvolené E a Q', kl.prve('ukon') === 'E' && kl.prve('zrus') === 'Q' && kl.akcia('KeyE') === 'vyhP' && kl.akcia('KeyQ') === 'vyhL');
kl.nastav('ukon', 0, 'KeyG'); V.obnov(); ok('po zmene klávesu sa zmení tlačidlo', tl() === 'G Vziať kľúč', tl()); ok('a hlášky', kl.text('E pri voľnom sedadle = sadnúť si, E = vstať') === 'G pri voľnom sedadle = sadnúť si, G = vstať', kl.text('E pri voľnom sedadle = sadnúť si, E = vstať')); ok('výhybky v hláškach ostali', kl.text('klávesmi Q a E') === 'klávesmi Q a E', kl.text('klávesmi Q a E')); ok('spriahlo v rušni ostalo na G', kl.akcia('KeyG') === 'spriahlo');
kl = new Klavesy(store({ klavesy: { horn: ['KeyQ', ''], light: ['KeyE', ''], vyhL: ['', ''], vyhP: ['', ''] } })); ok('kto si E a Q dal na iné, tomu ostanú', kl.prve('ukon') === kl.prve('von') && kl.prve('zrus') === '–', [kl.prve('ukon'), kl.prve('zrus')]);
console.log(zle ? 'CHYBY ' + zle : 'v poriadku'); process.exit(zle ? 1 : 0);
