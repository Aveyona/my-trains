// Jemné povrchy v PC Ultra: štrk s kameňmi, betón, omietka, zem a asfalt so skutočným reliéfom, okná domov zapustené v múre, škridla.
// Obrázky povrchov si raz vyrobí grafická karta (päť vrstiev 1024 × 1024 bodov, asi 27 MB), procesor pri tom nič nepočíta a kreslenia nepribudnú.
// Materiál dostane #define MYTN_JEM len v Ultra, na Mobile a PC sa preto jeho program ani obraz nemení.
import * as THREE from 'three';

export const JEM = { uJem: { value: null } };
const MAT = new Set(); let zap = false;
const nastav = (m) => { const ma = !!(m.defines && 'MYTN_JEM' in m.defines); if (ma === zap) return; const d = { ...m.defines }; if (zap) d.MYTN_JEM = ''; else delete d.MYTN_JEM; m.defines = d; m.needsUpdate = true; };
/** materiál, ktorý má v Ultra jemný povrch; volá sa pri jeho vytvorení */
export function jemny(m) { MAT.add(m); m.addEventListener('dispose', () => MAT.delete(m)); nastav(m); return m; }
/** zapne alebo vypne jemné povrchy na všetkých materiáloch */
export function jemneStav(R, ano) { if (ano && !JEM.uJem.value) JEM.uJem.value = vyrob(R); zap = !!ano; for (const m of MAT) nastav(m); }

/** pre fragment shader: bod povrchu, x a y = sklon, z = odtieň okolo 0,5, w = výška */
export const JEMNE = `
#ifdef MYTN_JEM
uniform sampler2DArray uJem;
/* w = bod vo svete, N = jeho kolmica, v = vrstva, mier = rozmer obrázka v metroch; dif = farba plochy */
vec3 jemPl(vec3 w,vec3 N,float v,float mier,float sila,float ton,inout vec3 dif){ vec3 a=abs(N),T,B; vec2 u; if(a.y>0.62){ u=w.xz; T=vec3(1,0,0); B=vec3(0,0,1); } else if(a.x>a.z){ u=w.zy; T=vec3(0,0,1); B=vec3(0,1,0); } else { u=w.xy; T=vec3(1,0,0); B=vec3(0,1,0); }
  vec4 s=texture(uJem,vec3(u/mier,v)); vec2 n=(s.xy*2.0-1.0)*sila; dif*=mix(1.0,s.z*2.0,ton); return normalize(N+T*n.x+B*n.y); }
#endif
`;
const SV = 'inverseTransformDirection(normal,viewMatrix)', PH = '(viewMatrix*vec4(jN,0.0)).xyz';
const DRUHY = {
  // koľajové lôžko: kamene s výškou, pohľad sa do medzier medzi nimi posunie
  strk: `{ float jd=length(vViewPosition), jk=(1.0-smoothstep(16.0,48.0,jd))*(1.0-clamp(sneh(vSw,vSy)*uSila*1.4,0.0,1.0)); vec2 ju=vSw.xz/1.15, jx=dFdx(ju), jy=dFdy(ju); if(jk>0.01){ vec3 jV=(vSw-cameraPosition)/jd;
    if(jd<11.0){ float jl=log2(max(length(jx),length(jy))*1024.0+1e-6), kr=0.022*(1.0-smoothstep(6.0,11.0,jd)); vec2 js=jV.xz/max(0.22,-jV.y)*kr/1.15/12.0; float jh=1.0, jp=0.0; for(int i=0;i<12;i++){ float a=textureLod(uJem,vec3(ju,0.0),jl).w-jh; if(a>=0.0){ ju-=js*(a/max(a-jp,1e-4)); break; } jp=a; ju+=js; jh-=1.0/12.0; } }
    vec4 s=textureGrad(uJem,vec3(ju,0.0),jx,jy); vec3 pr=textureLod(map,vMapUv,7.0).rgb*(0.8+0.4*texture(uJem,vec3(vSw.xz/23.0,1.0)).z); vec3 c=pr*(0.12+2.35*s.z)*mix(0.06,1.15,smoothstep(0.16,0.66,s.w)); c=mix(c,c*vec3(1.12,0.98,0.84),fract(s.z*37.0)*0.7); diffuseColor.rgb=mix(diffuseColor.rgb,c,jk);
    vec3 jN=${SV}; vec2 n=(s.xy*2.0-1.0)*1.5; jN=normalize(jN+vec3(n.x,0.0,n.y)*jk); normal=normalize(${PH}); } }`,
  // betónové podvaly
  podval: `{ float jd=length(vViewPosition), jk=1.0-smoothstep(14.0,40.0,jd); if(jk>0.01){ vec3 jN=${SV}; jN=jemPl(vSw,jN,1.0,0.9,0.7*jk,0.75*jk,diffuseColor.rgb); normal=normalize(${PH}); } }`,
  // nástupištia a staničné budovy: vodorovné plochy betón, steny omietka
  stanica: `{ float jd=length(vViewPosition), jk=1.0-smoothstep(18.0,60.0,jd); if(jk>0.01){ vec3 jN=${SV}; bool zv=abs(jN.y)<0.62; jN=jemPl(vSw,jN,zv?2.0:1.0,zv?1.3:1.7,(zv?0.38:0.5)*jk,(zv?0.35:0.7)*jk,diffuseColor.rgb); normal=normalize(${PH}); } }`,
  // krajina: asfalt a hlina s trávou; ces, sk a gWater pozná jej shader
  zem: `{ float jd=length(vViewPosition), jk=(1.0-smoothstep(14.0,45.0,jd))*(1.0-clamp(sk,0.0,1.0)*0.8)*(1.0-gWater); if(jk>0.01){ vec3 jN=${SV}, d0=diffuseColor.rgb, d1=d0; vec3 n0=jemPl(vW,jN,4.0,1.1,0.55*jk,0.7*jk,d0), n1=jemPl(vW,jN,3.0,1.5,0.8*jk,0.7*jk,d1); diffuseColor.rgb=mix(d1,d0,ces); jN=normalize(mix(n1,n0,ces)); normal=normalize(${PH}); } }`,
};
/** pripojí jemný povrch k materiálu, ktorý už má úpravu počasia (zasnez) */
export function jemnyPovrch(m, druh) {
  const f = m.onBeforeCompile, k = m.customProgramCacheKey.bind(m); m.onBeforeCompile = (s, r) => { f.call(m, s, r); s.uniforms.uJem = JEM.uJem; s.fragmentShader = s.fragmentShader.replace('void main() {', JEMNE + 'void main() {').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n#ifdef MYTN_JEM\n' + DRUHY[druh] + '\n#endif'); };
  m.customProgramCacheKey = () => k() + '-jem-' + druh; return jemny(m);
}
export const JEMNA_ZEM = '#ifdef MYTN_JEM\n' + DRUHY.zem + '\n#endif';

/** domy z mapy: vlož pred kreslenie okien; keď sa vykoná, jh = true a obyčajné okná sa preskočia. Tvar domu sa nemení, hĺbku okna počíta karta z uhla pohľadu */
export const DOM_OKNA = `
#ifdef MYTN_JEM
  jN0=inverseTransformDirection(normalize(vNormal),viewMatrix); jV0=inverseTransformDirection(-normalize(vViewPosition),viewMatrix); float jf=length(vViewPosition); bool jh=jf<130.0&&dom>0.5; jSk=0.0; jOm=dom>0.5?1.0:0.0;
  vec3 jT=normalize(cross(vec3(0.0,1.0,0.0),jN0)+vec3(1e-5,0.0,0.0)), jTv=(viewMatrix*vec4(jT,0.0)).xyz; vec2 jcx=vec2(dFdx(vU.x),dFdy(vU.x)); float jz=sign(dot(jTv,dFdx(-vViewPosition))*jcx.x+dot(jTv,dFdy(-vViewPosition))*jcx.y);
  if(jh){ vec2 ce=vec2(2.9,2.95), c=vec2(vU.x/2.9,(vU.y-0.35)/2.95), f=fract(c)-0.5, id=floor(c), w=pw/ce; float jk=1.0-smoothstep(55.0,125.0,jf), dk=smoothstep(0.5,1.2,max(w.x,w.y));
    vec3 vs=vec3(dot(jV0,jT)*jz,jV0.y,max(0.10,-dot(jV0,jN0))); vec2 po=vs.xy/vs.z/ce; float D=0.17*jk;
    diffuseColor.rgb*=mix(0.62,1.0,smoothstep(0.0,0.35,vU.y));
    float rad=floor((vU.z-dom)*50.0+0.5); if(id.y>=0.0&&(rad<0.5||id.y<rad)){ vec3 st=diffuseColor.rgb; bool hn=fract(dom*0.37)>0.62; vec3 rm=hn?vec3(0.16,0.08,0.045):vec3(0.72); float hl=mtH(id+dom*7.3);
      float a=pas(f.x,0.21,w.x)*pas(f.y,0.24,w.y); vec2 f1=f+po*D, f2=f+po*(D+0.04*jk), f3=f+po*(D+0.16*jk);
      if(fract(dom*0.71)>0.42){ float su=pas(f.x,0.252,w.x)*pas(f.y,0.283,w.y)*(1.0-a)*step(-0.24,f.y); diffuseColor.rgb=mix(diffuseColor.rgb,min(st*1.35+0.06,vec3(0.86)),su*jk*0.85); } /* obruba okna */
      float pr=pas(f.y+0.256,0.014,w.y)*pas(f.x,0.236,w.x), ps=pas(f.x+0.006,0.232,w.x)*smoothstep(-0.36,-0.27,f.y)*step(f.y,-0.268); diffuseColor.rgb*=1.0-0.5*ps*jk; diffuseColor.rgb=mix(diffuseColor.rgb,hn?vec3(0.30,0.19,0.13):vec3(0.62,0.61,0.58),pr*jk); /* parapet a jeho tieň */
      float vn=pas(f1.x,0.21,w.x)*pas(f1.y,0.24,w.y), b=pas(f2.x,0.17,w.x)*pas(f2.y,0.205,w.y)*(1.0-pas(f1.x,0.013,w.x)*smoothstep(110.0,60.0,jf))*vn; if(hl>0.45) b*=1.0-pas(f1.y-0.085,0.010,w.y)*jk;
      vec3 os=st*(f1.y>0.24?0.42:f1.y<-0.24?1.05:0.66); vec3 vnu=mix(os,rm*(0.72+0.28*smoothstep(0.24,0.12,f1.y)),vn);
      float za=hl>0.28?smoothstep(0.075+0.05*fract(hl*13.0),0.10+0.05*fract(hl*13.0),abs(f3.x))*jk:0.0; vec3 sk=mix(vec3(0.030,0.042,0.052),vec3(0.30,0.29,0.27)*(0.72+0.28*sin(f3.x*260.0)),za*0.8); if(fract(hl*29.0)>0.8) sk=mix(sk,vec3(0.36,0.35,0.32),smoothstep(-0.02,0.0,f3.y-0.02)*jk*0.8); vnu=mix(vnu,sk,b);
      vec3 Ls=vec3(dot(uSun,jT)*jz,uSun.y,dot(uSun,jN0)); if(Ls.z>0.03){ vec2 g=f1+Ls.xy/Ls.z*D/ce; vnu*=mix(0.5,1.0,pas(g.x,0.21,w.x)*pas(g.y,0.24,w.y)); } else vnu*=0.85;
      diffuseColor.rgb=mix(diffuseColor.rgb,vnu,a); jOm*=1.0-a; b*=a; jSk=b*(1.0-za*0.45);
      gLit=b*mix(step(1.0-uSvit,hl),uSvit,dk)*step(0.4,uNight); float fr=fract(hl*57.0); gCol=fr<0.62?vec3(1.0,0.66,0.3):fr<0.88?vec3(1.0,0.83,0.58):vec3(0.45,0.62,1.0)*(0.8+0.2*mix(mtH(vec2(floor(uT),hl)),mtH(vec2(floor(uT)+1.0,hl)),smoothstep(0.0,1.0,fract(uT)))); gCol*=0.6+0.7*fract(hl*131.0); gCol*=(1.0+0.5*f3.y)*mix(1.0,0.62+0.12*sin(f3.x*260.0),za); gCol=mix(gCol,vec3(0.88,0.67,0.41),dk); } }
  if(!jh)
#endif
`;
/** domy: reliéf omietky a škridly; vlož za výpočet kolmice */
export const DOM_RELIEF = `
#ifdef MYTN_JEM
  if(jf<120.0){ vec3 jN=jN0; if(jOm>0.02){ float jk=(1.0-smoothstep(16.0,55.0,jf))*jOm; if(jk>0.01) jN=jemPl(vWs.xyz,jN,2.0,1.25,0.5*jk,0.45*jk,diffuseColor.rgb); }
    else if(dom<0.5&&vU.y>0.001&&jN.y>0.25&&jN.y<0.97){ /* strecha: rady a vlny škridiel */ float al=dot(vWs.xyz,jT)/0.25, jw=length(vec2(dFdx(al),dFdy(al))), r=fract(vU.y*2.6-0.25), jk=(1.0-smoothstep(0.22,0.6,jw))*(1.0-smoothstep(70.0,120.0,jf)), jr=1.0-smoothstep(0.25,0.7,pw.y*2.6); vec3 dl=normalize(cross(jT,jN0)); if(dl.y>0.0) dl=-dl;
      bool sk=diffuseColor.r>diffuseColor.g*1.18; float s=sin(al*6.2832); if(sk){ jN=normalize(jN0+jT*s*0.62*jk+dl*0.16*jr); diffuseColor.rgb*=mix(1.0,(0.80+0.28*(0.5+0.5*cos(al*6.2832)))*(0.88+0.24*mtH(vec2(floor(al+0.5),floor(vU.y*2.6-0.25)+floor(vWs.x*0.1)))),jk)*mix(1.0,mix(0.50,1.05,smoothstep(0.0,0.24,r)),jr); }
      else { float q=abs(fract(al*0.5)-0.5); jN=normalize(jN0+jT*(q<0.05?sign(fract(al*0.5)-0.5)*0.7:0.0)*jk); diffuseColor.rgb*=mix(1.0,q<0.05?1.12:q<0.10?0.80:1.0,jk); } }
    normal=normalize((viewMatrix*vec4(jN,0.0)).xyz); }
#endif
`;
/** domy: v skle sa odráža obloha */
export const DOM_SKLO = `
#ifdef MYTN_JEM
  if(jSk>0.01){ vec3 jR=reflect(jV0,jN0); float fe=0.10+0.90*pow(1.0-max(-dot(jV0,jN0),0.0),4.0); vec3 jo=mix(uHor*0.28,mix(uHor,uZen,pow(max(jR.y,0.0),0.6)),smoothstep(-0.04,0.30,jR.y)); outgoingLight=mix(outgoingLight,jo,clamp(fe+0.12,0.0,0.85)*jSk*(1.0-gLit)); }
#endif
`;
export const DOM_PREMENNE = '\n#ifdef MYTN_JEM\nvec3 jN0,jV0; float jSk,jOm;\n#endif\n' + JEMNE;

/* výroba obrázkov: výška povrchu v dlaždici, ktorá na okrajoch nadväzuje; sklon sa počíta z rozdielu výšok */
const VYR = `precision highp float; varying vec2 vU; uniform float uV;
float h1(vec2 p){ p=fract(p*vec2(0.1031,0.1030)+0.17); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); } vec2 h2(vec2 p){ return vec2(h1(p),h1(p+57.3)); }
float ns(vec2 p,float n){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); vec2 j=mod(i+1.0,n); i=mod(i,n); return mix(mix(h1(i),h1(vec2(j.x,i.y)),f.x),mix(h1(vec2(i.x,j.y)),h1(j),f.x),f.y); }
float fb(vec2 u,float n){ float s=0.0,a=0.5; for(int i=0;i<5;i++){ s+=a*ns(u*n+float(i)*0.0,n); n*=2.0; a*=0.5; } return s; }
/* drvené kamene: v každom políčku jeden, s náhodnými rovinami; vyhráva najvyšší */
vec2 kam(vec2 u,float n,float sd){ vec2 p=u*n, c=floor(p); float H=-1.0, id=0.0; for(int y=-2;y<=2;y++) for(int x=-2;x<=2;x++){ vec2 g=c+vec2(x,y), m=mod(g,n)+sd, o=h2(m); vec2 d=p-g-0.15-0.7*o; float e=h1(m+3.1), an=h1(m+7.7)*6.2832, R=0.62+0.42*h1(m+11.3); d=mat2(cos(an),-sin(an),sin(an),cos(an))*d; d.x*=0.72+0.5*h1(m+5.5);
    float h=0.34+0.52*e; vec2 sk=(h2(m+21.0)-0.5)*0.55; float v=h+dot(d,sk); for(int k=0;k<5;k++){ float b=(float(k)+0.6*h1(m+float(k)*4.1))*1.2566; v=min(v,h+(R*(0.62+0.3*h1(m+float(k)*9.7))-dot(d,vec2(cos(b),sin(b))))*1.5-0.42+0.2*h1(m+float(k))); } if(v>H){ H=v; id=h1(m+1.9); } } return vec2(H,id); }
vec2 vys(vec2 u){ /* výška, odtieň */
  if(uV<0.5){ vec2 a=kam(u,34.0,0.0), b=kam(u+0.37,58.0,90.0); b.x-=0.30; vec2 q=a.x>b.x?a:b; q.x+=(fb(u,64.0)-0.5)*0.05; return vec2(clamp(q.x,0.0,1.0),0.12+0.62*q.y*q.y+0.12*q.y+(fb(u,48.0)-0.5)*0.35); }
  if(uV<1.5){ float f=fb(u,96.0), g=fb(u+0.3,6.0), po=smoothstep(0.80,0.92,ns(u*150.0,150.0)), tr=smoothstep(0.020,0.0,abs(fb(u+0.7,5.0)-0.5)); return vec2(0.6+0.25*f-0.35*po-0.22*tr,0.5+(g-0.5)*0.34+(f-0.5)*0.42-0.16*po-0.18*tr); }
  if(uV<2.5){ float f=fb(u,140.0), k=ns(u*210.0,210.0), g=fb(u+0.2,5.0); return vec2(0.4+0.45*f+0.25*smoothstep(0.35,0.9,k),0.5+(g-0.5)*0.22+(k-0.5)*0.16); }
  if(uV<3.5){ float f=fb(u,18.0), g=fb(u+0.4,70.0), t=ns(vec2(u.x*220.0,u.y*40.0),40.0*5.5); return vec2(0.55*f+0.35*g,0.5+(f-0.5)*0.55+(g-0.5)*0.8); }
  vec2 a=kam(u,110.0,30.0); return vec2(0.25+0.55*a.x,0.34+0.30*a.y+(fb(u,40.0)-0.5)*0.25); }
void main(){ vec2 a=vys(vU); float e=1.0/1024.0, k=uV<0.5?0.030:uV<1.5?0.012:uV<2.5?0.010:uV<3.5?0.040:0.010, m=uV<0.5?1.9:uV<1.5?1.2:uV<2.5?1.25:uV<3.5?1.5:1.1;
  vec2 n=-vec2(vys(vU+vec2(e,0.0)).x-vys(vU-vec2(e,0.0)).x,vys(vU+vec2(0.0,e)).x-vys(vU-vec2(0.0,e)).x)*k/(2.0*e*m); n/=max(1.0,length(n)); gl_FragColor=vec4(n*0.5+0.5,clamp(a.y,0.0,1.0),clamp(a.x,0.0,1.0)); }`;
function vyrob(R) {
  const S = 1024, N = 5, T = new THREE.WebGLArrayRenderTarget(S, S, N, { depthBuffer: false }), t = T.texture; t.generateMipmaps = false; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  const m = new THREE.ShaderMaterial({ vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.0,1.0); }', fragmentShader: VYR.replace('precision highp float; ', ''), uniforms: { uV: { value: 0 } }, depthTest: false, depthWrite: false, toneMapped: false }), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
  const o = new THREE.Mesh(g, m), s = new THREE.Scene(), k = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), st = [R.getRenderTarget(), R.lenive, R.shadowMap.autoUpdate, R.autoClear]; o.frustumCulled = false; s.add(o); R.lenive = false; R.shadowMap.autoUpdate = false; R.autoClear = false;
  for (let i = 0; i < N; i++) { m.uniforms.uV.value = i; if (i === N - 1) t.generateMipmaps = true; R.setRenderTarget(T, i); R.render(s, k); } R.setRenderTarget(st[0]); R.lenive = st[1]; R.shadowMap.autoUpdate = st[2]; R.autoClear = st[3]; m.dispose(); g.dispose(); return t;
}
