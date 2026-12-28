// Čelné sklo kabíny: kvapky dažďa a sneh a miesto, ktoré zotrie stierač (0 vypnuté, 1 pomaly, 2 rýchlo). Tvar stieračov je v modely/rusne/stierac.js.
import * as THREE from 'three';
import { celoStieracov } from './modely/rusne/stierac.js';

/** poloha čelných skiel; rušeň ju môže zmeniť cez cab.celo */
const CELO = { Y0: 2.66, Y1: 3.83, Z0: -8.0, Z1: -7.14, X0: 0.05, X1: 1.12 }, PER = [0, 2.6, 1.25];

export class Stierace {
  constructor(cab, id = cab.typStier || '350') {
    const C = [cab.celo || CELO].flat(); // dve položky: každý koniec kabíny má iné okno
    const u = this.u = { uT: { value: 0 }, uP: { value: 0 }, uPer: { value: 2.6 }, uOd: { value: 1e4 }, uN: { value: 0 }, uD: { value: 0 }, uS: { value: 0 }, uR: { value: 0 }, uK: { value: 0 }, uZ: { value: 0 }, uC: { value: 0 }, uU: { value: 0 }, uF: { value: 1 }, uH: { value: new THREE.Color(0.7, 0.75, 0.8) } }; this.faza = 0; this.mokro = 0; this.zas = 0; this.bezi = 0;
    const m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'attribute vec2 sw; attribute vec4 sa; attribute vec3 sb; varying vec2 v,w; varying vec4 a4; varying vec3 b3; void main(){ v=uv; w=sw; a4=sa; b3=sb; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }', fragmentShader: `varying vec2 v,w; varying vec4 a4; varying vec3 b3; uniform float uT,uP,uPer,uOd,uD,uS,uF,uN,uR,uK,uZ,uC,uU; uniform vec3 uH; float gS;
      float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      // každá kvapka má vlastný náhodný život a po zotretí padne inam
      vec2 vrs(vec2 p,float hust,float r0,float r1){ vec2 i=floor(p),f=fract(p); float zi=h(i+11.3)*9.0+uT/(4.0+7.0*h(i+4.4)), t=fract(zi); i+=mod(floor(zi),61.0)*vec2(17.13,9.71)+gS*vec2(3.71,5.37); float a=h(i),b=h(i+7.7),c=h(i+3.1); if(a>hust) return vec2(0.0); float r=mix(r0,r1,b)*smoothstep(0.0,0.03,t)*(1.0-smoothstep(0.93,1.0,t))+0.001; vec2 q=f-vec2(mix(r,1.0-r,c),mix(r,1.0-r,h(i+1.9))); float d=length(q)/r; return vec2(1.0-smoothstep(0.72,1.0,d),0.5+0.5*q.y/r); }
      float sum(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1.0,0.0)),f.x),mix(h(i+vec2(0.0,1.0)),h(i+vec2(1.0,1.0)),f.x),f.y); }
      // škvrny po zrážke: kvapky s okrajom roztrhaným šumom, k = koľko ich je
      float skvrny(vec2 p,float k,float r0,float r1){ float m=0.0; vec2 i0=floor(p); for(int a=-1;a<=1;a++) for(int b=-1;b<=1;b++){ vec2 i=i0+vec2(float(a),float(b)); if(h(i+2.7)>k) continue; vec2 c=i+vec2(h(i+5.1),h(i+8.3)); float r=mix(r0,r1,pow(h(i+1.7),2.5)); float d=length((p-c)*vec2(1.0,0.8))+(sum(p*7.0)-0.5)*r*0.7; m=max(m,1.0-smoothstep(r*0.78,r,d)); } return m; }
      // prasklina: lúče z bodu nárazu a pár oblúkov medzi nimi, x = biela čiara
      float prask(vec2 v,vec2 s,float k){ vec2 d=(v-s)*vec2(0.9,1.0); float r=length(d), dl=k*0.62, a=atan(d.y,d.x), n=9.0+floor(k*5.0); if(r>dl*1.2) return 0.0; float q=a/6.2831853*n+(sum(vec2(r*9.0,2.0))-0.5)*0.55, id=mod(floor(q),n), dlz=dl*(0.35+0.65*h(vec2(id,3.0))); float cx=abs(fract(q)-0.5)*6.2831853/n*max(r,0.004); float c=(1.0-smoothstep(0.0008,0.0028,cx))*step(r,dlz)*(1.0-0.5*r/dlz);
        for(int j=1;j<=3;j++){ float R=dl*0.13*float(j)*(0.85+0.3*h(vec2(id,float(j)))); c=max(c,(1.0-smoothstep(0.0008,0.0026,abs(r-R-0.012*cos((fract(q)-0.5)*3.0)+0.03*(h(vec2(id,9.0))-0.5)*(fract(q)-0.5))))*step(h(vec2(id+7.0,float(j))),0.38)*step(R,dlz)*0.55); } return max(c,(1.0-smoothstep(0.004,0.016+0.012*k,r))*0.75); }
      // miesto na skle od čapu stierača: okr = zotreté lištou, a = fáza, pri ktorej lišta prejde týmto miestom
      void main(){ float A=a4.x, Ld=a4.y*0.5, uh, kraj1; if(b3.x>0.5){ uh=asin(clamp(w.x/A,-1.0,1.0)); kraj1=min(Ld-abs(w.y-A*cos(uh)),(A-abs(w.x))*4.0); } else { uh=atan(w.x,w.y); kraj1=Ld-abs(length(w)-A); }
        float lo=min(a4.z,a4.w), hi=max(a4.z,a4.w), okr=smoothstep(0.0,0.02,kraj1)*smoothstep(lo-0.02,lo+0.01,uh)*smoothstep(hi+0.02,hi-0.01,uh);
        float a=acos(clamp((uh-(a4.z+a4.w)*0.5)/((a4.z-a4.w)*0.5),-1.0,1.0)), T=6.2831853, s1=mod(uP-a,T), s2=mod(uP-(T-a),T), od=min(s1,s2)*uPer/T+uOd; gS=okr>0.5?mod(floor((uN-a)/T)+floor((uN-T+a)/T),89.0):0.0; float ov=od*(0.05+0.09*max(uD,uS)); float vl=mix(1.0,1.0-exp(-ov*ov*1.4),okr); // po zotretí ostane sklo pár sekúnd čisté
        vec3 c=vec3(0.0); float al=0.0; float d1=uD*vl; // kvapky
        if(uD>0.01){ vec2 A=vrs(v*vec2(20.0,27.0),d1*0.62,0.16,0.42), B=vrs(v*vec2(43.0,58.0)+5.0,d1*0.75,0.16,0.4), D=vrs(vec2(v.x*15.0,v.y*3.2+uT*(0.25+0.4*h(vec2(floor(v.x*15.0),2.0)))),d1*0.34,0.05,0.2); float m=max(max(A.x,B.x*0.8),D.x*0.7), sv=A.x>B.x?A.y:B.y; c=mix(uH*0.22,uH*1.05,smoothstep(0.75,0.1,sv)); al=m*0.55; al=max(al,d1*0.05); }
        if(uS>0.01){ float k=uS*vl; vec2 A=vrs(v*vec2(24.0,32.0)+3.0,k*0.7,0.2,0.46), B=vrs(v*vec2(50.0,66.0),k*0.7,0.2,0.45); float n=max(A.x,B.x)*0.85; float kr=(1.0-okr)*uS*smoothstep(0.1,0.5,h(floor(v*vec2(70.0,90.0)))*0.5+0.35); float x=max(n,kr*0.9); c=mix(c,vec3(0.86,0.9,0.96)*max(uF,0.16),x); al=max(al,x*0.9); }
        if(uR>0.01){ float kraj=min(min(v.x,1.0-v.x),min(v.y,1.0-v.y)); /* rosa zvnútra: začína pri krajoch, stierač ju nezotrie */ float z=0.5+0.25*sin(v.x*9.0+sin(v.y*7.0)*1.3)+0.25*sin(v.y*11.0+sin(v.x*6.0)*1.7), rs=smoothstep(0.0,0.55,uR*1.55-min(kraj*2.2,0.8)*0.75-z*0.14)*(0.82+0.06*h(floor(v*vec2(260.0,340.0)))); c=mix(c,uH*0.82,rs); al=max(al,rs); }
        if(uZ>0.01){ float z=sum(v*vec2(7.0,9.0))*0.6+sum(v*vec2(31.0,37.0))*0.4, kr=1.0-okr*uU; z+=okr*uU*(1.0-uU)*1.2*(sum(vec2(v.x*3.0+length(v)*5.0,v.y*24.0))-0.3); float b=skvrny(v*vec2(13.0,16.0)+3.0,uZ*0.5,0.1,0.42)*0.75, f=smoothstep(0.95-uZ*0.55,1.25,z+uZ*0.25)*0.55+uZ*0.07, q=max(b,f)*kr; c=mix(c,vec3(0.085,0.064,0.042)*max(uF,0.12),q); al=max(al,q*0.85); } // blato a prach, stierač ich vo svojom zábere zotrie
        if(uK>0.01){ vec2 p=vec2(v.x,v.y+0.02*sin(v.x*40.0)); float dole=smoothstep(1.05,0.1,v.y+0.35*sum(v*4.0)), b=max(skvrny(p*vec2(9.0,11.0)+17.0,uK*0.42*dole,0.08,0.34),skvrny(p*vec2(27.0,31.0)+9.0,uK*0.42*dole,0.08,0.3)), st=skvrny(vec2(v.x*34.0,v.y*2.6+4.0),uK*0.2*dole,0.06,0.16)*0.8, q=max(b,st), roz=okr*uU; q*=1.0-smoothstep(0.0,0.7,roz); float smu=okr*uK*smoothstep(0.0,0.12,uU)*(1.0-smoothstep(0.25,1.0,uU))*0.75*sum(vec2(v.x*3.0+length(v)*5.0,v.y*24.0)); vec3 kf=mix(vec3(0.035,0.002,0.002),vec3(0.095,0.005,0.004),sum(v*23.0))*max(uF,0.14); float w=max(q*0.88,smu); c=mix(c,kf,w/max(0.001,max(w,al*0.7))*step(0.004,w)); al=max(al,w); } // krv: drobné kvapky, prvé zábery ju rozmažú, ďalšie zotrú
        if(uC>0.01){ float p=prask(v,vec2(0.36,0.42),uC); c=mix(c,vec3(0.86,0.92,0.95)*max(uF,0.1),p); al=max(al,p*0.85); }
        gl_FragColor=vec4(c,al);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
    this.C = []; for (const e of [0, 1]) { const K = C[e] || C[0], { Y0, Y1, Z0, Z1, X0, X1 } = K, jeden = K.jeden || K.X0 < 0, ko = cab.konce ? cab.konce[e] : cab.scene, g = new THREE.Group(), S = celoStieracov(id, e); g.rotation.y = e ? Math.PI : 0; ko.add(g);
      let dy = 0; if (cab.konce) { cab.konce[0].updateWorldMatrix(true, false); dy = cab.konce[0].matrixWorld.elements[13]; } S.G.position.y = -dy; g.add(S.G); this.C.push(S); // súradnice stieračov sú od koľajnice
      for (const s of jeden ? [1] : [-1, 1]) { // jeden = jediné sklo so stieračom v strede
        const a = jeden ? (X0 < 0 ? X0 : -X1) : s > 0 ? X0 : -X1, c = s > 0 ? X1 : -X0, w = S.W.find((q) => jeden || Math.sign(q.x) === s), q = new THREE.BufferGeometry(), B = [[a, Y0, Z0], [c, Y0, Z0], [c, Y1, Z1], [a, Y1, Z1]], za4 = (v) => new THREE.Float32BufferAttribute([v, v, v, v].flat(), v.length); q.setAttribute('position', new THREE.Float32BufferAttribute(B.flat(), 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); q.setIndex([0, 1, 2, 0, 2, 3]);
        q.setAttribute('sw', new THREE.Float32BufferAttribute(B.flatMap(([x, y]) => (w ? [(x - w.x) * w.zr * w.sx, (y + dy - w.y) * w.dy * w.sy] : [9, 9])), 2)); q.setAttribute('sa', za4(w ? [w.A, w.L, w.u0, w.u1] : [1, 0, 0, 1])); q.setAttribute('sb', za4(w ? [w.r, 0, 0] : [0, 0, 0])); const sk = new THREE.Mesh(q, m); sk.renderOrder = 6; g.add(sk); } }
  }
  /** ostrekovač: voda na skle a jeden až dva zábery stieračov */
  ostrek() { this.mokro = 1; this.zas *= 0.25; this.ost = 3.2; }
  /** rez = 0–2, dazd a sneh 0–1, v = rýchlosť m/s; vráti true, keď lišta práve obrátila smer */
  update(dt, rez, dazd, sneh, svetlo, farba) {
    if (this.ost > 0) { this.ost -= dt; if (this.ost < 2.6) rez = rez || 2; if (this.ost <= 0) this.mokro *= 0.1; else this.mokro = Math.max(this.mokro, this.ost / 3.2); } const u = this.u; u.uT.value = (u.uT.value + dt) % 1000; const k = dazd > 0.03 || sneh > 0.03 ? 1 : 0; this.mokro += ((k ? Math.min(1, 0.45 + dazd * 0.6) * (dazd > 0.03 ? 1 : 0) : 0) - this.mokro) * (1 - Math.exp(-dt / (k ? 5 : 35))); this.zas += ((sneh > 0.03 ? Math.min(1, 0.5 + sneh * 0.5) : 0) - this.zas) * (1 - Math.exp(-dt / (sneh > 0.03 ? 6 : 30))); u.uD.value = this.mokro; u.uS.value = this.zas; u.uF.value = svetlo; u.uH.value.copy(farba).multiplyScalar(0.9);
    const T = PER[rez] || PER[1]; let obrat = false; if (rez || this.faza > 0.02) { const f = this.faza + dt / T * 6.2831853; u.uN.value = (u.uN.value + dt / T * 6.2831853) % 628.31853; obrat = Math.floor(f / Math.PI) !== Math.floor(this.faza / Math.PI); this.faza = f % 6.2831853; if (!rez && f >= 6.2831853) this.faza = 0; u.uOd.value = 0; this.bezi = 1; if (!rez && this.faza === 0) this.od = 0; } else { this.faza = 0; this.od = (this.od ?? 1e4) + dt; u.uOd.value = this.od; }
    u.uP.value = this.faza; u.uPer.value = T; for (const c of this.C) c.nastav(this.faza); return obrat;
  }
}
