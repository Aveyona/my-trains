#!/usr/bin/env python3
"""Zmeria roviny, po ktorých sa kývu stierače (data/stierace.json), z tvaru čela každého rušňa.

Spustiť po zmene TYPY v src/modely/rusne/stierac.js alebo tvaru čela: npm run build, python3 tools/stierace.py, npm run build.
Potrebuje Playwright a Chrome. Voliteľný argument: čísla radov oddelené čiarkou.
"""
import functools, http.server, json, pathlib, sys, threading
from playwright.sync_api import sync_playwright

R = pathlib.Path(__file__).resolve().parent.parent
STR = b'<!doctype html><meta charset=utf-8><div id=mytn-app></div><script>window.MYTN_CONFIG={version:"t",test:1,track:"/assets/siet/",trackVer:"",okolia:{},modely:{}}</script><script src=/assets/trains.js></script>'
MERAJ = """(id) => { const M = MYTN, { rozmery, lista, skrina, T } = M.stierace, r = M.RUSNE.find((q) => q.id === id), L = r.exterier(), c = r.interier(), W0 = rozmery(id, 0); if (!W0.length) return null;
  for (const s of L.stier || []) s.G.removeFromParent();
  const C = [c.celo || { Y0: 2.66, Y1: 3.83, Z0: -8, Z1: -7.14 }].flat()[0], os = c.konce && c.os ? c.os : 0; let dy = 0; if (c.konce) { c.scene.updateMatrixWorld(true); dy = c.konce[0].matrixWorld.elements[13]; }
  const zp = (y) => C.Z0 + (C.Z1 - C.Z0) * (y - dy - C.Y0) / (C.Y1 - C.Y0), RC = new T.Raycaster(), chyby = [];
  const meraj = (B, e, dvoj) => { B.updateMatrixWorld(true); const Bi = B.matrixWorld.clone().invert(), S = []; B.traverse((o) => { if (o.isMesh && o.visible) { const d = o.material; for (const m of [d].flat()) m.side = T.DoubleSide; S.push(o); } });
    const luc = (x, y, od) => { const z = zp(y) - od, o = e ? new T.Vector3(-x, y, 2 * os - z) : new T.Vector3(x, y, z), d = new T.Vector3(0, 0, e ? -1 : 1); RC.set(o.applyMatrix4(B.matrixWorld), d.transformDirection(B.matrixWorld)); RC.far = 0.9; const h = RC.intersectObjects(S, false)[0]; if (!h) return null; const p = h.point.applyMatrix4(Bi); return e ? 2 * os - p.z : p.z; };
    const O = []; let ok = 0, vs = 0; for (const w of rozmery(id, e)) { const P = []; for (let i = 0; i <= 12; i++) for (let k = -4; k <= 4; k++) { const f = lista(w, Math.PI * i / 12), t = k / 8 * w.L, x = w.x + f.x + f.q[0] * t, y = w.y + f.y + f.q[1] * t, z = luc(x, y, 0.22); vs++; if (z !== null) { ok++; P.push([x - w.x, y - w.y, z]); } } if (P.length < 30) return null;
      let m = null; { let a = Array.from({ length: 3 }, () => [0, 0, 0, 0]); for (const [x, y, z] of P) { const v = [1, x, y]; for (let i = 0; i < 3; i++) { for (let k = 0; k < 3; k++) a[i][k] += v[i] * v[k]; a[i][3] += v[i] * z; } } for (let i = 0; i < 3; i++) { const d = a[i][i]; for (let k = i; k < 4; k++) a[i][k] /= d; for (let j = 0; j < 3; j++) if (j !== i) { const q = a[j][i]; for (let k = i; k < 4; k++) a[j][k] -= q * a[i][k]; } } m = a.map((r) => r[3]); }
      let von = 0, dnu = 0; for (const [x, y, z] of P) { const d = z - (m[0] + m[1] * x + m[2] * y); von = Math.min(von, d); dnu = Math.max(dnu, d); } const z0 = m[0] + von - 0.008, h = luc(w.x, w.y, 0.35), dl = h === null ? 0.12 : Math.max(0.02, Math.min(0.4, h - z0 + 0.01)); let pod = h === null ? 'cap mimo ' : ''; if (h !== null && h < z0 - 0.06) pod = 'cap pod skrinou ' + (z0 - h).toFixed(3) + ' '; if (dnu - von > 0.05) pod += 'oblost ' + (dnu - von).toFixed(3); if (pod) chyby.push(e + ':' + (w.zr || 0) + ' ' + pod); O.push([z0, m[1], m[2], dl].map((v) => +v.toFixed(4))); }
    return O; };
  const B0 = L.par ? skrina(L.body) : L.body, r0 = meraj(B0, 0), r1 = L.par ? null : meraj(B0, 1), o = { r: Array.isArray(r1) && r1.length !== undefined && JSON.stringify(rozmery(id, 0)) !== JSON.stringify(rozmery(id, 1)) ? [r0, r1] : [r0], k: [r0 ? 0 : -1, r1 ? 1 : -1].filter((v) => v >= 0) };
  if (L.par) { const P = skrina(L.par.body), a = meraj(P, 0), b = a ? null : meraj(P, 1); if (a || b) o.pk = [a ? 0 : 1]; } if (os) o.os = os; return [o, chyby]; }"""

class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        if self.path != '/': return super().do_GET()
        self.send_response(200); self.send_header('Content-Type', 'text/html'); self.end_headers(); self.wfile.write(STR)

def main():
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(R))); threading.Thread(target=srv.serve_forever, daemon=True).start()
    p = R / 'data/stierace.json'; D = json.loads(p.read_text()) if p.exists() else {}; len_ = set(sys.argv[1].split(',')) if len(sys.argv) > 1 else None
    with sync_playwright() as pw:
        b = pw.chromium.launch(channel='chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox']); g = b.new_page(); g.on('pageerror', lambda e: print('chyba', str(e)[:200]))
        g.goto(f'http://127.0.0.1:{srv.server_port}/'); g.wait_for_function('window.MYTN&&MYTN.depo', timeout=90000); g.evaluate('()=>{window.requestAnimationFrame=()=>0}')
        for i in g.evaluate('()=>MYTN.RUSNE.map(r=>r.id)'):
            if len_ and i not in len_: continue
            r = g.evaluate(MERAJ, i)
            if not r or not r[0]['r'][0]: print(i, 'bez stieračov'); continue
            D[i] = r[0]; print(i, r[0]['k'], r[0].get('pk', ''), ' | '.join(r[1]))
        b.close()
    p.write_text('{\n' + ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v, separators=(",", ":"))}' for k, v in sorted(D.items())) + '\n}\n')

main()
