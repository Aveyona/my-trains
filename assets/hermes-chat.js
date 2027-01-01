/* My Trains: správy výpravcu Hermesa v chate (My Chat, window.MYC_EXT). Odseky ako rámčeky, tlačidlá správcu pod návrhom, misie dňa. */
(function () {
	'use strict';
	var Q = new URL(document.currentScript.src, location.href).searchParams;
	var STANICA = +Q.get('s'), MISIE = +Q.get('m'), LIET = (Q.get('l') || '').split('.').map(Number).filter(Boolean), HRA = Q.get('hra') || '', CAKA = 'Čaká na potvrdenie správcu:';
	var A = function () { return window.MYC_API; };
	var css = '.mytn-h{display:grid;gap:6px;min-width:min(270px,100%)}.mytn-h>div{padding:8px 11px;border-radius:9px;background:rgba(127,127,127,.13);white-space:pre-wrap;overflow-wrap:anywhere}.mytn-h b{display:block;font-weight:700}.mytn-h .tl{display:flex;flex-wrap:wrap;gap:7px;padding:0;background:none}.mytn-h .tl button,.mytn-h .tl a{min-height:38px;box-sizing:border-box;display:inline-flex;align-items:center;padding:0 14px;border:1px solid currentColor;border-radius:8px;background:none;color:inherit;font:inherit;text-decoration:none;cursor:pointer}.mytn-h .tl .h{background:#1f7a3a;border-color:#1f7a3a;color:#fff}.mytn-h .tl [disabled]{opacity:.5;cursor:default}';
	var styl = function () {
		if (document.getElementById('mytn-hermes-css')) { return; }
		var s = document.createElement('style'); s.id = 'mytn-hermes-css'; s.textContent = css; document.head.appendChild(s);
	};
	var volaj = function (cesta, telo) {
		var c = A().cfg(), u = String(c.rest).replace(/my-chat\/v1\/?$/, 'my-trains/v1/') + cesta;
		return fetch(u, { method: telo ? 'POST' : 'GET', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': c.nonce }, body: telo ? JSON.stringify(telo) : undefined }).then(function (r) {
			return r.json().then(function (j) { if (!r.ok) { throw new Error(j.message || 'Server neodpovedá.'); } return j; });
		});
	};
	var odseky = function (box, text) {
		text.split(/\n{2,}/).forEach(function (t) {
			var i = t.indexOf('\n'), d = A().el('div');
			if (i > 0) { d.appendChild(A().el('b', '', t.slice(0, i))); t = t.slice(i + 1); }
			var s = A().el('span'); A().text(s, t); d.appendChild(s); box.appendChild(d);
		});
	};
	var tlac = function (text, trieda, f) {
		var b = A().el('button', trieda, text); b.type = 'button';
		b.addEventListener('click', function (e) { e.stopPropagation(); f(b); });
		return b;
	};
	var karta = function (m) {
		if (!m.bot || !m.text || (m.room !== STANICA && m.room !== MISIE && LIET.indexOf(m.room) < 0)) { return null; }
		var caka = m.text.indexOf(CAKA) === 0, misie = MISIE && m.room === MISIE && /^Misie na /.test(m.text);
		if (!caka && !misie && m.text.indexOf('\n') < 0) { return null; } // jedna veta ostane bežnou správou
		styl();
		var box = A().el('div', 'mytn-h'), me = A().me() || {}, tl = A().el('div', 'tl');
		if (caka) {
			odseky(box, CAKA + '\n' + m.text.slice(CAKA.length).trim());
			if (me.admin) {
				var pos = function (ano) {
					tl.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
					volaj('hermes', { id: m.id, ano: ano }).then(function (j) { tl.replaceWith(A().el('b', '', j.text)); }).catch(function (e) { A().toast(e.message); });
				};
				tl.append(tlac('Potvrdiť', 'h', function () { pos(1); }), tlac('Zrušiť', '', function () { pos(0); })); box.appendChild(tl);
			}
			return box;
		}
		odseky(box, m.text);
		if (misie) {
			if (/^https:\/\//.test(HRA)) { var a = A().el('a', 'h', 'Hrať'); a.href = HRA; a.target = '_blank'; a.rel = 'noopener'; tl.appendChild(a); }
			['Zajtra', 'Pozajtra'].forEach(function (n, i) {
				tl.appendChild(tlac(n, '', function (b) {
					b.disabled = true;
					volaj('hermes/misie?den=' + (i + 1)).then(function (j) { odseky(box, j.text); b.remove(); }).catch(function (e) { b.disabled = false; A().toast(e.message); });
				}));
			});
			box.insertBefore(tl, box.children[1] || null);
		}
		return box;
	};
	(window.MYC_EXT = window.MYC_EXT || []).push({ card: karta });
})();
