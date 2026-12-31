// Otázka misie pre dvoch ide v jednej požiadavke so synchronizáciou, a keď sa to nedá, pošle sa samostatne. node tools/skusky/spolu-otazka.mjs (hneď)
import { mozeSpolu, posliSpolu } from '../../src/spolu-otazka.js';
let zle = 0; const over = (co, ok, x = '') => { console.log(ok ? 'ok  ' : 'ZLE ', co, x); if (!ok) zle++; }, b = { akcia: 'bmstav' };
const O = (x) => ({ treba: true, bezi: false, chyba: '', tS: 0, ...x }), s = (f) => O({ async sync(ak) { f(ak); } });
over('po dvoch sekundách spolu', mozeSpolu(O(), b, 2100) && !mozeSpolu(O(), b, 1500)); over('vo dvojici v kabíne skôr', mozeSpolu(O({ rychlo: true }), b, 1200)); over('iné kroky misie nikdy', !mozeSpolu(O(), { akcia: 'hotovo' }, 9999) && !mozeSpolu(O(), { akcia: 'bmkrok' }, 9999));
over('bez synchronizácie, počas nej a po výpadku samostatne', !mozeSpolu(O({ treba: false }), b, 9999) && !mozeSpolu(O({ bezi: true }), b, 9999) && !mozeSpolu(O({ chyba: 'x' }), b, 9999));
over('odpoveď misie', (await posliSpolu(s((a) => { a.poslane = 1; a.r = { j: { bana: 5 } }; }), b)).bana === 5); over('neodoslané = samostatne', await posliSpolu(s(() => {}), b) === undefined);
const st = s((a) => { a.poslane = 1; }); over('starší server = samostatne a už to neskúša', await posliSpolu(st, b) === undefined && !mozeSpolu(st, b, 9999)); over('429 = samostatne', await posliSpolu(s((a) => { a.poslane = 1; a.chyba = Object.assign(new Error('x'), { nespracovane: true }); }), b) === undefined);
const ch = async (o) => { try { await posliSpolu(o, b); } catch (e) { return e; } }; const e1 = await ch(s((a) => { a.poslane = 1; a.r = { zle: 'Misia už skončila.', status: 409 }; })); over('chyba misie', e1 && e1.message === 'Misia už skončila.' && e1.status === 409); over('výpadok sa neposiela druhýkrát', (await ch(s((a) => { a.poslane = 1; a.chyba = new Error('sieť'); }))).message === 'sieť');
console.log(zle ? 'CHYBY ' + zle : 'bez chýb'); process.exit(zle ? 1 : 0);
