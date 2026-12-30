// Hermes na skutočnom webe ako skúšobný účet: napíše do miestnosti a počká na odpoveď. Ide cez rozhranie chatu na adrese hry, okno chatu (chat.hedlajner.sk) z cloudu nevidno.
// node tools/skusky/web-hermes.mjs číslo-miestnosti "Hermes, stav" ["voľná otázka"]   Voľná otázka volá AI a stojí peniaze, posielať najviac jednu. Čítanie ide cez /older, lebo /poll by nový účet verejne privítal v Hlavnej.
import { cas, prehliadac, hrac } from './web-spojenie.mjs';
const [, , izba, ...T] = process.argv, b = await prehliadac(), P = await hrac(b, 1, process.env.KOPIA || '/nie-je'), { g } = P; console.log('prihlásenie', P.prihl, cas());
await g.evaluate(async () => { window.nn = ((await (await fetch('/', { credentials: 'same-origin' })).text()).match(/"nonce":"([a-f0-9]{8,12})"/) || [])[1]; });
const citaj = () => g.evaluate(async (r) => { const q = await fetch(`/wp-json/my-chat/v1/older?room=${r}&before=999999999`, { credentials: 'same-origin', headers: { 'X-WP-Nonce': window.nn } }), j = await q.json(); return (j.messages || []).map((m) => [m.id, !!m.bot, m.text || '']); }, +izba);
for (const t of T) {
  const pred = (await citaj()).length, r = await g.evaluate(async ([room, text]) => { const q = await fetch('/wp-json/my-chat/v1/messages', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': window.nn }, body: JSON.stringify({ room, text }) }), j = await q.json().catch(() => ({})); return [q.status, j.message || '']; }, [+izba, t]); console.log(cas(), 'poslané', t, r); if (r[0] !== 200) continue;
  const T0 = Date.now(); let M = []; for (let i = 0; i < 20; i++) { await g.waitForTimeout(3000); M = await citaj(); if (M.length >= pred + 2) break; } console.log('odpoveď po', Math.round((Date.now() - T0) / 1000), 's', JSON.stringify(M.slice(pred), null, 1)); await g.waitForTimeout(12000);
}
console.log('zopakované 502:', P.opak, P.zle); await b.close();
