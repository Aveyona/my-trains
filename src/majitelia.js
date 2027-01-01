// Kto vlastní miesto v Mojom biznise: všetko okrem pozemkov na depo môže mať viac majiteľov. V = [[herné meno, som to ja, percentá (len pri staniciach)]] zo servera (mytn_biz_majitelia, mytn_pod_majitelia), stanice od najväčšieho podielu.

/** krátko do menovky na mape: prvý majiteľ a počet ďalších */
export function ktoMa(V) {
  const p = (V || []).length && V[0][2], I = p ? V : (V || []).filter((q) => !q[1]); if (!I.length || (p && I.length === 1 && I[0][1])) return '';
  const [m, ja] = I[0], n = I.length - 1, meno = m.length > 16 ? m.slice(0, 15).trim() + '…' : m, dalsi = n ? ` a ${n} ${n < 5 ? 'ďalší' : 'ďalších'}` : '';
  return p ? (ja ? ', najviac máš ty' : `, ${n ? 'najviac ' : ''}${meno} ${p} %${dalsi}`) : `, ${I.length < V.length ? 'aj' : 'má'} ${meno}${dalsi}`;
}

/** všetci majitelia na karte; pri staniciach percentá pod sebou, najväčší podiel hore */
export function majiteliaHtml(V, esc) {
  V = V || []; const m = ([n, ja]) => (ja ? '<b>Ty</b>' : esc(n)), h = `<h4>${V.length > 1 ? `Majitelia (${V.length})` : 'Majiteľ'}</h4>`;
  if (V.length && V[0][2]) return `${h}<ul class="bz-mj">${V.map((q) => `<li><span>${m(q)}</span><em>${q[2]} %</em></li>`).join('')}</ul>`;
  const n = V.filter((q) => !q[1]).length; // bežný hráč cudzie mená zo servera nedostane (kto čo vlastní, vidí len správca), len počet
  if (n && V.every((q) => q[1] || q[0] === 'iný hráč')) return `${h}<p>${[n < V.length ? '<b>Ty</b>' : '', `${n} ${n === 1 ? 'iný hráč' : n < 5 ? 'iní hráči' : 'iných hráčov'}`].filter(Boolean).join(' a ')}. Mená majiteľov sú tajné.</p>`;
  return `${h}<p>${V.length ? [...V].sort((a, b) => b[1] - a[1]).map(m).join(', ') : 'Zatiaľ nikto, môžeš byť prvý.'}</p>`;
}
