// Hlava, účesy, brada, okuliare a prsty ľudí z dav-model.js a kreslenie tváre a látok na grafickej karte.
// Tvár je hladká plocha s čelom, očnými jamkami, nosom, perami a bradou; oči, obočie a pery kreslí karta, preto sú ostré aj na ľahkom modeli. Predok = −z.
const g2 = (x, y, a, b) => Math.exp(-((x / a) ** 2) - (y / b) ** 2), med = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, OKO = 1.672, PERY = 1.6;

/** bod na hlave: a = uhol od nosa, f = výška od brady (−π/2) po temeno (π/2) */
function hlava(a, f, bez) {
  const c = Math.cos(f) ** (f > 0 ? 0.74 : 1), sy = Math.sin(f), sa = Math.sin(a), ca = Math.cos(a), pred = Math.max(0, ca); let x = 0.0755 * sa * c, y = 1.664 + 0.127 * sy, z = -0.098 * ca * c + 0.003;
  if (z > 0) { z *= 1.06 - 0.3 * med(1.63, 1.55, y); } const d = med(1.655, 1.55, y); x *= 1 - 0.13 * d + 0.05 * med(0.5, 1, Math.abs(sa)) * d; z -= pred * c * 0.004 + pred ** 2 * med(1.62, 1.555, y) * 0.016; if (bez) return [x, y, z];
  const ax = Math.abs(x), p = z < 0 ? 1 : 0; if (!p) return [x, y, z]; const nos = med(1.69, 1.63, y) * med(1.617, 1.628, y), w = 0.007 + 0.0055 * med(1.65, 1.63, y);
  z -= 0.0035 * g2(ax - 0.02, y - 1.692, 0.03, 0.011) + 0.0045 * g2(ax - 0.05, y - 1.64, 0.018, 0.02) + 0.007 * g2(x, y - PERY, 0.032, 0.024) + 0.0055 * g2(x, y - 1.556, 0.02, 0.014);
  z += 0.0085 * g2(ax - 0.031, y - OKO, 0.017, 0.011) - 0.0045 * g2(ax - 0.031, y - OKO, 0.011, 0.0065) + 0.0028 * g2(x, y - 1.579, 0.022, 0.006);
  z -= (0.006 + 0.0195 * nos) * Math.exp(-((x / w) ** 2)) * med(1.7, 1.68, y) * med(1.614, 1.626, y) + 0.007 * g2(ax - 0.0125, y - 1.63, 0.006, 0.0065) + 0.0028 * g2(x, y - 1.6045, 0.021, 0.0035) + 0.0036 * g2(x, y - 1.594, 0.018, 0.0045); z += 0.0016 * g2(x, y - PERY, 0.024, 0.0018);
  return [x, y, z];
}
/** plocha z bodov P(u 0–1 dookola, v 0–1 zdola nahor) */
function plocha(b, nu, nv, P, cast, povrch, ao = () => 1) {
  const b0 = b.p.length / 3; for (let j = 0; j <= nv; j++) for (let i = 0; i < nu; i++) { const q = P(i / nu, j / nv), t = ao(q); b.p.push(...q); b.c.push(t, t, t); b.z.push(cast, povrch); b.w.push(1, 0); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const A = b0 + j * nu + i, B = b0 + j * nu + (i + 1) % nu, C = A + nu, D = B + nu; b.i.push(A, C, B, B, C, D); }
}
const uhol = (u, s) => u * 2 * Math.PI - s * Math.sin(u * 2 * Math.PI);
/** výška, od ktorej rastú vlasy, podľa uhla od nosa */
const ciara = (a, z) => { const t = Math.abs(Math.atan2(Math.sin(a), Math.cos(a))), B = z ? [[0, 1.741], [0.35, 1.739], [0.75, 1.72], [1.15, 1.695], [1.45, 1.65], [1.75, 1.645], [2.1, 1.61], [3.15, 1.575]] : [[0, 1.734], [0.4, 1.741], [0.7, 1.727], [1.0, 1.695], [1.25, 1.692], [1.42, 1.642], [1.62, 1.645], [1.78, 1.684], [2.05, 1.66], [2.4, 1.59], [3.15, 1.572]]; let i = 1; while (i < B.length - 1 && B[i][0] < t) i++; const [p, q] = [B[i - 1], B[i]], k = Math.max(0, Math.min(1, (t - p[0]) / (q[0] - p[0]))); return p[1] + (q[1] - p[1]) * k - (z && t < 1.3 ? 0.013 * Math.sin(Math.atan2(Math.sin(a), Math.cos(a)) * 2.2 + 0.5) : 0); };
function vlas(a, f, hr, z) { const p = hlava(a, f, true), y = p[1], h = ciara(a, z), k = med(h - 0.004, h + 0.013, y), vrch = med(1.69, 1.79, y), t = -0.006 + k * (0.0115 + hr * vrch + 0.0025 * Math.sin(a * 9 + f * 5) * vrch), l = Math.hypot(p[0], (y - 1.66) * 0.8, p[2]) || 1; return [p[0] + p[0] / l * t, y + (y - 1.66) * 0.8 / l * t, p[2] + p[2] / l * t]; }

/** rameno s plecom ako jedna hladká plocha, plece sa dotýka trupu; prierezy sú vodorovné */
export function rameno(b, s, r, c) {
  const V = [[1.13, 0.226, 0.041, 0.045, 0.008], [1.18, 0.223, 0.044, 0.049, 0.007], [1.25, 0.217, 0.048, 0.053, 0.006], [1.32, 0.21, 0.052, 0.058, 0.006], [1.37, 0.197, 0.053, 0.061, 0.007], [1.4, 0.183, 0.052, 0.062, 0.008], [1.423, 0.165, 0.046, 0.056, 0.01], [1.44, 0.148, 0.034, 0.044, 0.011], [1.447, 0.138, 0.004, 0.006, 0.011]], w = [0.4, 0.15];
  const b0 = b.p.length / 3; plocha(b, b.jem > 1 ? 16 : 9, V.length - 1, (u, v) => { const q = V[Math.round(v * (V.length - 1))], a = u * 2 * Math.PI; return [s * (q[1]) + Math.sin(a) * q[2], q[0], q[4] - Math.cos(a) * q[3]]; }, r, c, (q) => 0.94 + 0.06 * Math.sign(q[0]) * (q[0] - s * 0.21) / 0.05);
  for (let i = b0; i < b.p.length / 3; i++) { const y = b.p[3 * i + 1]; b.w[2 * i + 1] = y < 1.14 ? w[0] : y < 1.2 ? w[1] : 0; }
}

export function tvar(b, R, G) {
  const U = b.jem > 1, nu = U ? 44 : 22, nv = U ? 38 : 18, F = (v) => (v - 0.5) * Math.PI * 0.998, ao = (q) => 1 - 0.3 * med(1.58, 1.545, q[1]) * med(-0.085, -0.02, q[2]);
  plocha(b, nu, nv, (u, v) => hlava(uhol(u, 0.62), F(v)), 9, 0, ao);
  // ucho s ušnicou
  for (const s of [-1, 1]) { R([[1.688, 0.012, 0.005, 0.012, s * 0.076], [1.678, 0.013, 0.0075, 0.0175, s * 0.0795], [1.655, 0.009, 0.0075, 0.0175, s * 0.08], [1.638, 0.003, 0.006, 0.011, s * 0.0765], [1.628, 0.0, 0.004, 0.007, s * 0.073]], 9, 0, null, { n: U ? 12 : 6, tien: 0.2 }); if (U) G(s * 0.0865, 1.66, 0.009, 0.002, 0.012, 0.008, 9, 7, 0xa8705a, { n: 7 }); }
  // krátke vlasy, dlhé vlasy, drdol
  const vu = U ? 40 : 18, vv = U ? 20 : 8, G0 = (z, hr) => (u, v) => vlas(uhol(u, 0.25), -0.75 + v * (Math.PI / 2 + 0.748), hr, z);
  plocha(b, vu, vv, G0(0, 0.013), 10, 3, (q) => 0.78 + 0.27 * med(1.6, 1.79, q[1])); plocha(b, vu, vv, G0(1, 0.015), 5, 3, (q) => 0.78 + 0.27 * med(1.6, 1.79, q[1]));
  { const V = [[1.4, 0.05, 0.014, 0.098], [1.425, 0.078, 0.027, 0.094], [1.48, 0.088, 0.036, 0.082], [1.55, 0.088, 0.045, 0.062], [1.62, 0.089, 0.062, 0.036], [1.69, 0.086, 0.078, 0.02], [1.745, 0.06, 0.06, 0.02]]; plocha(b, U ? 36 : 12, V.length - 1, (u, v) => { const r = V[Math.round(v * (V.length - 1))], a = u * 2 * Math.PI, vl = 1 + (U ? 0.035 : 0.02) * Math.sin(a * 11) * (r[0] < 1.66 ? 1 : 0), c = Math.cos(a); return [r[1] * Math.sin(a) * vl, r[0] - (r[0] < 1.41 ? 0.012 * Math.cos(a * 5) : 0), r[3] + r[2] * c * vl]; }, 5, 3, (q) => 0.68 + 0.3 * med(1.42, 1.7, q[1])); }
  G(0, 1.742, 0.122, 0.037, 0.036, 0.034, 11, 3, null, U ? { n: 14 } : {}); if (U) R([[1.742, 0.096, 0.026, 0.026], [1.742, 0.101, 0.029, 0.029], [1.742, 0.106, 0.026, 0.026]], 11, 7, 0x3a2a30, { n: 12 });
  // brada a fúzy muža
  plocha(b, U ? 40 : 14, U ? 14 : 5, (u, v) => { const a = (u < 0.5 ? u * 2 : 2 - u * 2) * 3.1 - 1.55, f = -1.15 + v * 1.05, p = hlava(a, f), ax = Math.abs(p[0]), usta = g2(p[0], p[1] - PERY, 0.027, 0.011), h = 1.622 + 0.03 * med(0.045, 0.07, ax), k = med(h + 0.004, h - 0.012, p[1]) * (1 - med(0.35, 0.8, usta)); const t = u < 0.5 ? -0.008 + k * 0.0155 : -0.01; return [p[0] * (1 + t * 5), p[1] - Math.max(0, t) * 0.6, p[2] - t * Math.max(0.3, Math.cos(a))]; }, 26, 3, () => 0.9);
  // okuliare: obruby, mostík a stranice
  for (const s of [-1, 1]) { const N = U ? 18 : 8, O = [], r0 = 0.0015; for (let i = 0; i <= N; i++) { const a = i / N * 2 * Math.PI; O.push([Math.cos(a), Math.sin(a)]); } const b0 = b.p.length / 3; O.forEach(([c, d]) => { for (const [q, z] of [[1, -0.0015], [1.13, 0], [1, 0.0015]]) { const ex = Math.sign(c) * Math.abs(c) ** 0.8, ey = Math.sign(d) * Math.abs(d) ** 0.8; b.p.push(s * (0.032 + ex * 0.0205 * q), 1.669 + ey * 0.0155 * q, -0.1055 + Math.abs(ex * 0.02 + 0.02) * 0.32 + z); b.c.push(1, 1, 1); b.z.push(27, 4); b.w.push(1, 0); } }); for (let i = 0; i < N; i++) for (let k = 0; k < 2; k++) { const A = b0 + i * 3 + k, B = A + 1, C = A + 3, D = A + 4; b.i.push(A, B, C, B, D, C, A, C, B, B, C, D); }
    R([[1.674, -0.09, r0, 0.0026, s * 0.055], [1.674, -0.05, r0, 0.0026, s * 0.0775], [1.676, 0.004, r0, 0.0026, s * 0.082]], 27, 4, null, { n: 4, hr: 1 }); }
  R([[1.673, -0.1075, 0.011, 0.0016], [1.676, -0.1078, 0.011, 0.0016]], 27, 4, null, { n: 4, hr: 1 });
  // prsty
  if (U) for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const z = 0.018 - i * 0.0165, d = [0.05, 0.062, 0.066, 0.058][i]; R([[0.812, z - 0.006, 0.0085, 0.0085, s * 0.228], [0.79, z - 0.008, 0.0082, 0.0082, s * 0.2275], [0.79 - d * 0.5, z - 0.011, 0.0076, 0.0076, s * 0.225], [0.79 - d, z - 0.012, 0.0045, 0.0045, s * 0.2215]], s < 0 ? 3 : 4, 0, null, { n: 7, kol: [1, 1, 1, 1] }); }
}

/** kreslenie zblízka: vL = miesto na nehybnom tele, vK = časť, povrch, semeno, pohlavie (0 muž, 1 žena, +2 dieťa), vV = farba vlasov, vD = farba nohavíc */
export const MALBA = `
 { vec3 p=vL; float k=floor(vK.x+0.5), c=floor(vK.y+0.5), h=vK.z, zena=mod(vK.w,2.0)>0.5?1.0:0.0, diet=vK.w>1.5?1.0:0.0, ax=abs(p.x), o=fwidth(p.y)+fwidth(p.x)+0.0003;
  if(k==9.0&&c==0.0&&p.z<-0.02){ vec3 pl=diffuseColor.rgb; float s1=fract(h*17.3), s2=fract(h*43.7);
   pl*=mix(vec3(1.0),vec3(1.06,0.86,0.82),0.55*exp(-pow((ax-0.046)/0.018,2.0)-pow((p.y-1.634)/0.015,2.0))+0.35*exp(-pow(p.x/0.012,2.0)-pow((p.y-1.632)/0.01,2.0)));
   if(zena+diet<0.5&&s1>0.35) pl=mix(pl,pl*0.62+vV*0.12,0.42*S1(1.63,1.612,p.y+0.35*max(0.0,0.05-ax)-0.012)*S1(1.535,1.55,p.y));
   float zm=1.0-0.93*step(0.965,sin(uMt*1.3+h*97.0)*sin(uMt*0.71+h*31.0)+0.02); vec2 e=vec2(ax-0.0315,p.y-1.6715-0.05*(ax-0.0315)*zena); float q=1.0-pow(e.x/0.0148,2.0), yu=mix(-0.0045,0.0068*(1.0+0.12*zena),zm)*q, yl=-0.0054*q, vn=S1(-o*0.5,o*0.5,yu-e.y)*S1(-o*0.5,o*0.5,e.y-yl)*step(0.0,q); float sx=p.x<0.0?-1.0:1.0, d=length(vec2(e.x+(s1-0.5)*0.004*sx,e.y-0.0008));
   pl*=1.0-0.2*exp(-pow((e.y-yu-0.0045)/0.0016,2.0))*step(0.0,q)-0.13*exp(-pow((e.y-yl+0.004)/0.004,2.0))*step(0.0,q)-0.12*exp(-pow(e.x/0.02,2.0)-pow(e.y/0.011,2.0));
   vec3 du=s2<0.45?vec3(0.13,0.06,0.025):s2<0.75?vec3(0.1,0.2,0.32):vec3(0.12,0.2,0.1), ok=mix(vec3(0.74,0.71,0.68),du*(0.55+0.9*S1(0.001,0.0058,d)),S1(0.0061+o*0.4,0.0061-o*0.4,d)); ok=mix(ok,vec3(0.006),S1(0.0027+o*0.4,0.0027-o*0.4,d)); ok*=0.6+0.4*S1(0.0,0.004,yu-e.y); ok+=0.85*S1(0.0013+o*0.3,0.0013-o*0.3,length(vec2(e.x*sx+0.002,e.y-0.003)));
   pl=mix(pl,ok,vn); pl=mix(pl,vec3(0.02,0.013,0.01),(0.65+0.3*zena)*S1(0.0015+0.0009*zena+o*0.5,0.0005,abs(e.y-yu))*step(-0.12,q));
   float bx=clamp((ax-0.012)/0.042,0.0,1.0), by=1.6895+0.0062*sin(bx*2.5)-0.003*bx+0.002*(s2-0.5), bt=(0.0036-0.0014*zena)*(1.0-0.65*bx); pl=mix(pl,vV*0.55+0.008,(0.82-0.2*diet)*S1(bt+o*0.6,bt*0.45,abs(p.y-by))*S1(0.01,0.0155,ax)*S1(0.056,0.051,ax));
   float us=0.0035*(s2-0.25), pw=0.0235+0.002*zena, py=p.y-1.6-us*pow(ax/pw,2.0), pq=1.0-pow(ax/pw,2.0), hu=(0.0052+0.0008*zena)*pq*(1.0-0.22*exp(-pow(p.x/0.005,2.0))), hl=-(0.0066+0.0012*zena)*pq; float pe=S1(-o*0.6,o*0.6,hu-py)*S1(-o*0.6,o*0.6,py-hl)*step(0.0,pq);
   pl=mix(pl,pl*mix(vec3(0.86,0.6,0.57),mix(vec3(0.85,0.42,0.42),vec3(0.8,0.22,0.25),step(0.6,s1)),zena*(1.0-diet)),pe*0.9); pl*=1.0-0.62*S1(0.0011+o*0.5,0.0002,abs(py))*step(-0.06,pq); pl*=1.0-0.12*exp(-pow(p.x/0.0035,2.0)-pow((p.y-1.614)/0.005,2.0));
   if(p.y<1.633&&p.y>1.618) pl*=1.0-0.6*S1(1.1,0.55,length(vec2((ax-0.0078)/0.0044,(p.y-1.6225)/0.0026))); diffuseColor.rgb=pl; }
  else if(c==3.0&&k!=9.0){ float a=atan(p.x,p.z-0.01), pr=a*26.0+(k==26.0?p.y*200.0:2.2*sin(p.y*24.0+a*2.0)), u=0.5+0.5*sin(pr), w=0.5+0.5*sin(a*61.0+p.y*18.0), v1=S1(0.0035,0.0012,o); diffuseColor.rgb*=mix(0.92,0.76+0.2*u+0.2*u*w,v1); if(k==26.0) diffuseColor.rgb*=0.85; }
  else if(c==0.0&&(k==3.0||k==4.0)){ if(p.y<0.835&&ax>0.2){ float f=abs(fract((p.z+0.0265)/0.0165)-0.5); diffuseColor.rgb*=1.0-0.35*S1(0.4,0.5,f)*S1(0.835,0.81,p.y); } diffuseColor.rgb*=mix(vec3(1.0),vec3(1.04,0.88,0.85),0.6*S1(0.86,0.8,p.y)); }
  #ifdef LATKA
  else if(c==1.0||c==10.0){ float t=fract(h*91.7), vz=p.y, sirka=clamp(0.012/max(o,0.0002)*0.25,0.0,1.0); vec3 a=diffuseColor.rgb, b2=vD*0.8+0.05; if(fract(vR+0.1)>0.25) b2=min(b2,a*0.45); else b2=mix(b2,vec3(0.62,0.6,0.56),0.75);
   if(vR<0.5||k==3.0&&vR<0.5){ if(t<0.2){ float r=abs(fract(vz/0.055)-0.5)*2.0; a=mix(a,b2,S1(0.62-sirka*0.0,0.72,r)*0.85); } else if(t<0.38&&zena<0.5){ float r=S1(0.3,0.38,abs(fract(vz/0.07)-0.5)), s=S1(0.3,0.38,abs(fract((k==0.0?p.x:p.z)/0.07)-0.5)); a=mix(a,b2,0.38*(r+s)); a=mix(a,vec3(0.75,0.72,0.66),0.4*S1(0.03,0.01,abs(fract(vz/0.07)-0.5))); } else if(t<0.52){ a=mix(a,b2,0.85*S1(1.215,1.218,vz)*S1(1.302,1.299,vz)); a=mix(a,b2,0.85*S1(1.196,1.199,vz)*S1(1.206,1.203,vz)); }
    if(t>=0.2&&t<0.38&&zena<0.5&&k==0.0&&p.z<0.0){ a*=1.0-0.25*S1(0.0022,0.0008,abs(ax-0.016)); a=mix(a,vec3(0.75),S1(0.0048,0.0036,length(vec2(p.x,(fract(vz/0.085)-0.5)*0.085)))); }
    if(k==0.0) a*=1.0-0.2*S1(0.003,0.001,abs(vz-0.985)); else a*=1.0-0.25*S1(0.003,0.001,abs(vz-1.165)); }
   else if(k==14.0){ a*=1.0-0.3*S1(0.004,0.001,abs(vz-0.905)); if(t>0.55) a=mix(a,b2*0.8,0.8*S1(1.262,1.27,vz)*S1(1.45,1.44,vz)); }
   if(vR>0.5&&t>0.55&&(k==3.0||k==4.0)) a=mix(a,b2*0.8,0.8*S1(1.262,1.27,vz)); diffuseColor.rgb=a; }
  else if(c==2.0||c==11.0){ vec3 a=diffuseColor.rgb; bool rif=a.b>a.r*1.35; if((k==1.0||k==2.0)&&c==2.0||k==0.0||k==1.0||k==2.0){ if(rif){ float kolen=exp(-pow((p.y-0.62)/0.2,2.0))*S1(0.0,-0.05,p.z); a=mix(a,a*1.7+0.02,0.4*kolen); a*=0.93+0.14*fract(sin(dot(floor(p.xy*700.0),vec2(12.9,78.2)))*43758.5)*S1(0.004,0.001,o); a=mix(a,vec3(0.5,0.3,0.1),0.45*S1(0.0022,0.0008,abs(p.z))*step(0.1,ax)*S1(0.003,0.0015,o)); }
    if(k==0.0){ float pas=S1(0.956,0.96,p.y)*0.0+S1(0.934,0.937,p.y); a=mix(a,vec3(0.035,0.022,0.015),pas); if(p.z<0.0) a=mix(a,vec3(0.5,0.47,0.4),pas*S1(0.018,0.016,ax)*S1(0.013,0.016,ax)); a*=1.0-0.35*S1(0.003,0.001,abs(p.x))*step(p.z,0.0)*(1.0-pas); } } if(k==16.0) a*=1.0-0.14*(0.5+0.5*sin(atan(p.x,p.z)*22.0)); diffuseColor.rgb=a; }
  else if(c==4.0&&k<2.5){ float te=step(0.55,fract(h*13.7)); if(te>0.5){ float sn=step(p.z,-0.045)*step(-0.11,p.z)*step(0.05,p.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.75),0.8*sn*S1(0.15,0.22,abs(fract(p.z/0.016)-0.5))*S1(0.022,0.02,abs(ax-0.086))); } }
  #endif
 }`;
/** záhyby látky, prešívaná bunda a pokožka: len PC a Ultra */
export const ZAHYBY = `
 { float k=floor(vK.x+0.5), c=floor(vK.y+0.5), h=vK.z, H=0.0; vec3 p=vL; float o=fwidth(p.y)+fwidth(p.x)+fwidth(p.z), s=h*61.0;
  if(o<0.02){ if(c==1.0||c==10.0||c==2.0||c==11.0){ float a0=atan(p.x-sign(p.x)*(k==0.0||k>13.0?0.0:k<2.5?0.086:0.215),p.z), a=1.6*sin(a0+s);
    if(k==3.0||k==4.0) H=0.0032*exp(-pow((p.y-1.14)/0.07,2.0))*sin(p.y*190.0+a*1.7+s)+0.0022*exp(-pow((p.y-1.34)/0.06,2.0))*sin(p.y*110.0-a*2.5+s);
    else if(k==1.0||k==2.0) H=0.0034*exp(-pow((p.y-0.5)/0.08,2.0))*sin(p.y*120.0+a*3.4+s)+0.0036*exp(-pow((p.y-0.13)/0.06,2.0))*sin(p.y*170.0+a*2.4+s)+0.0026*exp(-pow((p.y-0.84)/0.07,2.0))*sin(p.y*95.0-a*3.0+s);
    else if(k==0.0||k==14.0) H=0.0034*exp(-pow((p.y-1.03)/0.09,2.0))*sin(p.y*88.0+a*2.0+s)+0.0024*exp(-pow((p.y-1.33)/0.07,2.0))*sin(p.y*50.0+abs(p.x)*70.0+s);
    else H=0.004*sin(a0*9.0)*S1(0.98,0.6,p.y);
    if(vR>0.5&&vR<1.5&&fract(h*31.3)<0.45&&(c==1.0||c==10.0)&&p.y>0.88) H=H*0.4+0.0055*sqrt(abs(sin(p.y*46.0))); }
   else if(c==3.0) H=0.0009*sin(atan(p.x,p.z-0.01)*26.0+2.2*sin(p.y*24.0+atan(p.x,p.z-0.01)*2.0)); else if(k==13.0||k==18.0) H=0.0016*abs(sin(atan(p.x,p.z)*26.0))+0.0006*sin(p.y*500.0);
   H*=(c==3.0||vR>0.5&&vR<1.5?1.0:0.6)*S1(0.02,0.004,o); vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition), r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1); vec3 gr=sign(dt)*(dFdx(H)*r1+dFdy(H)*r2); normal=normalize(abs(dt)*normal-gr); } }`;
