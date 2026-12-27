// Spoločné materiály vnútra vozňov a motorových vlakov: priestor pre cestujúcich svieti aj v noci, hlavy ľudí sa pomaly otáčajú.
import * as THREE from 'three';

export const U = { uLit: { value: 0.2 }, uCas: { value: 0 }, uSpi: { value: 0 } };
export const LM = new THREE.MeshLambertMaterial({ vertexColors: true });
LM.onBeforeCompile = (s) => { Object.assign(s.uniforms, U); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uLit;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vec3(1.0,0.93,0.8) * uLit;'); };
LM.customProgramCacheKey = () => 'vagon';
export const HM = new THREE.MeshLambertMaterial({ vertexColors: true }); // ľudia: hlavy sa pomaly otáčajú
HM.onBeforeCompile = (s) => { LM.onBeforeCompile(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 pa; uniform float uCas,uSpi;\nfloat spi(){return pa.w>0.5&&fract(pa.w*0.731)<uSpi?0.36+0.05*sin(uCas*0.5+pa.w):0.0;}\nmat2 otoc(){if(spi()>0.0)return mat2(1.0);float f=sin(uCas*0.23+pa.w*1.7)+sin(uCas*0.11+pa.w*3.1);float a=pa.w<0.5?0.0:0.42*smoothstep(0.35,1.1,abs(f))*sign(f);return mat2(cos(a),-sin(a),sin(a),cos(a));}').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal.xz=otoc()*objectNormal.xz;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.xz=pa.xz+otoc()*(transformed.xz-pa.xz); { float sa=spi(); if(sa>0.0){ vec2 sq=transformed.yz-pa.yz; sa*=fract(pa.w*3.7)<0.5?1.0:-0.55; transformed.yz=pa.yz+vec2(sq.x*cos(sa)-sq.y*sin(sa),sq.x*sin(sa)+sq.y*cos(sa)); } }'); };
HM.customProgramCacheKey = () => 'ludia';
