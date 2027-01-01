// Súťaž o dolet z Veľkého Choča, časť v hre (src/planes/sutaz.js): panel na štarte podľa počasia, prihláška, čo sa pridá k hláseniu letu. node tools/skusky/planes-sutaz.mjs
import { Sutaz } from '../../src/planes/sutaz.js';
let zle = 0, poc = 'zive'; const T = [], P = [], je = (co, a, b) => { const ok = JSON.stringify(a) === JSON.stringify(b); zle += !ok; console.log(ok ? 'ok  ' : 'ZLE ', co, ok ? '' : JSON.stringify(a) + ' namiesto ' + JSON.stringify(b)); };
const D = { url: '/s', reg: '', reb: { zive: [{ por: 1, meno: 'Ja<na>', ja: false, m: 42300 }, { por: 14, meno: 'Ja', ja: true, m: 5100 }], leto: [] } };
const S = new Sutaz({ data: () => D, zmen: (s) => Object.assign(D, { reg: s.reg || '', reb: s.reb || D.reb }), posli: async (u, t) => { P.push(t); return { reg: t.akcia === 'prihlas' ? t.kat : '', reb: D.reb }; }, toast: (t) => T.push(t), esc: (t) => String(t).replace(/</g, '&lt;'), pocasie: () => poc });
je('mimo Veľkého Choča nič', S.panel('choc'), { text: '', volby: [] });
let p = S.panel('velky'); je('živé počasie ponúka prihlášku', [p.volby.map((v) => v.t), /Živé počasie/.test(p.text), /Ja&lt;na> 42,3 km/.test(p.text)], [['Prihlásiť sa do súťaže', 'Rebríček súťaže'], true, true]); je('bez prihlášky sa k letu nič nepridá', S.plus(), {});
await p.volby[0].f(); je('prihláška išla na server', [P[0], D.reg, S.plus()], [{ akcia: 'prihlas', kat: 'zive' }, 'zive', { sut: 'zive' }]); p = S.panel('velky'); je('prihlásený sa vie odhlásiť', p.volby[0].t, 'Odhlásiť zo súťaže');
poc = 'termika'; je('v inom počasí prihláška neplatí', [S.plus(), S.panel('velky').volby[0].t, /Leto s termikou/.test(S.panel('velky').text)], [{}, 'Prihlásiť sa do súťaže', true]);
poc = 'zima'; p = S.panel('velky'); je('v zime sa nesúťaží', [p.volby.map((v) => v.t), /len v živom počasí/.test(p.text), S.plus()], [['Rebríček súťaže'], true, {}]);
p.volby[0].f(); p = S.panel('velky'); je('rebríček ukáže obe kategórie aj hráča', [/14\. <b>Ja<\/b> 5,1 km/.test(p.text), /Leto s termikou:<\/b> zatiaľ nikto/.test(p.text), p.volby[0].t], [true, true, 'Skryť rebríček']);
console.log(zle ? `\nZLE: ${zle}` : '\nVšetko sedí.'); process.exit(zle ? 1 : 0);
