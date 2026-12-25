(()=>{var Al="170";var t0=0,dh=1,e0=2;var Tu=1,n0=2,ni=3,wi=0,nn=1,Te=2,Si=0,Es=1,Uo=2,ph=3,mh=4,i0=5,Xi=100,s0=101,r0=102,o0=103,a0=104,c0=200,l0=201,h0=202,u0=203,cc=204,lc=205,f0=206,d0=207,p0=208,m0=209,x0=210,g0=211,v0=212,_0=213,y0=214,hc=0,uc=1,fc=2,Rs=3,dc=4,pc=5,mc=6,xc=7,Rl=0,M0=1,b0=2,Ei=0,S0=1,E0=2,w0=3,Cl=4,T0=5,A0=6,R0=7;var Au=300,Cs=301,Ps=302,gc=303,vc=304,na=306,Yn=1e3,Zi=1001,_c=1002,fn=1003,C0=1004;var Qr=1005;var Xn=1006,Ca=1007;var si=1008;var ai=1009,Ru=1010,Cu=1011,Mr=1012,Pl=1013,$i=1014,qn=1015,ts=1016,Il=1017,Ll=1018,Is=1020,Pu=35902,Iu=1021,Lu=1022,An=1023,Du=1024,Uu=1025,ws=1026,Ls=1027,Dl=1028,Ul=1029,zu=1030,zl=1031;var Nl=1033,Co=33776,Po=33777,Io=33778,Lo=33779,yc=35840,Mc=35841,bc=35842,Sc=35843,Ec=36196,wc=37492,Tc=37496,Ac=37808,Rc=37809,Cc=37810,Pc=37811,Ic=37812,Lc=37813,Dc=37814,Uc=37815,zc=37816,Nc=37817,Fc=37818,kc=37819,Oc=37820,Bc=37821,Do=36492,Hc=36494,Vc=36495,Nu=36283,Gc=36284,Wc=36285,Xc=36286;var zo=2300,qc=2301,Pa=2302,xh=2400,gh=2401,vh=2402;var P0=3200,I0=3201;var Fl=0,L0=1,bi="",de="srgb",Os="srgb-linear",ia="linear",ve="srgb";var as=7680;var _h=519,D0=512,U0=513,z0=514,Fu=515,N0=516,F0=517,k0=518,O0=519,yh=35044;var Mh="300 es",ri=2e3,No=2001,Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ia=Math.PI/180,Fo=180/Math.PI;function Dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function en(i,t,e){return Math.max(t,Math.min(e,i))}function B0(i,t){return(i%t+t)%t}function La(i,t,e){return(1-e)*i+e*t}function lr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var te=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],g=s[0],x=s[3],p=s[6],v=s[1],y=s[4],_=s[7],E=s[2],w=s[5],T=s[8];return r[0]=o*g+a*v+l*E,r[3]=o*x+a*y+l*w,r[6]=o*p+a*_+l*T,r[1]=c*g+h*v+u*E,r[4]=c*x+h*y+u*w,r[7]=c*p+h*_+u*T,r[2]=f*g+d*v+m*E,r[5]=f*x+d*y+m*w,r[8]=f*p+d*_+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Da.makeScale(t,e)),this}rotate(t){return this.premultiply(Da.makeRotation(-t)),this}translate(t,e){return this.premultiply(Da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Da=new Qt;function ku(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function H0(){let i=ko("canvas");return i.style.display="block",i}var bh={};function vr(i){i in bh||(bh[i]=!0,console.warn(i))}function V0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function G0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function W0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ue={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(i.r=Ts(i.r),i.g=Ts(i.g),i.b=Ts(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bi?ia:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sh=[.64,.33,.3,.6,.15,.06],Eh=[.2126,.7152,.0722],wh=[.3127,.329],Th=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ue.define({[Os]:{primaries:Sh,whitePoint:wh,transfer:ia,toXYZ:Th,fromXYZ:Ah,luminanceCoefficients:Eh,workingColorSpaceConfig:{unpackColorSpace:de},outputColorSpaceConfig:{drawingBufferColorSpace:de}},[de]:{primaries:Sh,whitePoint:wh,transfer:ve,toXYZ:Th,fromXYZ:Ah,luminanceCoefficients:Eh,outputColorSpaceConfig:{drawingBufferColorSpace:de}}});var cs,Yc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{cs===void 0&&(cs=ko("canvas")),cs.width=t.width,cs.height=t.height;let n=cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=cs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ko("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},X0=0,Oo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Dr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ua(s[o].image)):r.push(Ua(s[o]))}else r=Ua(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var q0=0,sn=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zi,s=Zi,r=Xn,o=si,a=An,l=ai,c=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Dr(),this.name="",this.source=new Oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yn:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case _c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yn:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case _c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Au;sn.DEFAULT_ANISOTROPY=1;var _e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],g=l[2],x=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,E=(p+1)/2,w=(h+f)/4,T=(u+g)/4,A=(m+x)/4;return y>_&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=T/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=T/r,s=A/r),this.set(n,s,r,e),this}let v=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(x-m)/v,this.y=(u-g)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zc=class extends Ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Oo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Zc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Bo=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $c=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ne=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=g;return}if(u!==g||l!==f||c!==d||h!==m){let x=1-a,p=l*f+c*d+h*m+u*g,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let E=Math.sqrt(y),w=Math.atan2(E,p*v);x=Math.sin(x*w)/E,a=Math.sin(a*w)/E}let _=a*v;if(l=l*x+f*_,c=c*x+d*_,h=h*x+m*_,u=u*x+g*_,x===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return za.copy(this).projectOnVector(t),this.sub(za)}reflect(t){return this.sub(za.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},za=new H,Rh=new Ne,Cn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),eo.subVectors(this.max,hr),ls.subVectors(t.a,hr),hs.subVectors(t.b,hr),us.subVectors(t.c,hr),xi.subVectors(hs,ls),gi.subVectors(us,hs),ki.subVectors(ls,us);let e=[0,-xi.z,xi.y,0,-gi.z,gi.y,0,-ki.z,ki.y,xi.z,0,-xi.x,gi.z,0,-gi.x,ki.z,0,-ki.x,-xi.y,xi.x,0,-gi.y,gi.x,0,-ki.y,ki.x,0];return!Na(e,ls,hs,us,eo)||(e=[1,0,0,0,1,0,0,0,1],!Na(e,ls,hs,us,eo))?!1:(no.crossVectors(xi,gi),e=[no.x,no.y,no.z],Na(e,ls,hs,us,eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Kn=[new H,new H,new H,new H,new H,new H,new H,new H],En=new H,to=new Cn,ls=new H,hs=new H,us=new H,xi=new H,gi=new H,ki=new H,hr=new H,eo=new H,no=new H,Oi=new H;function Na(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Oi.fromArray(i,r);let a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=t.dot(Oi),c=e.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Y0=new Cn,ur=new H,Fa=new H,Pn=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Y0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(Fa)),this.expandByPoint(ur.copy(t.center).sub(Fa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},jn=new H,ka=new H,io=new H,vi=new H,Oa=new H,so=new H,Ba=new H,br=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ka.copy(t).add(e).multiplyScalar(.5),io.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(ka);let r=t.distanceTo(e)*.5,o=-this.direction.dot(io),a=vi.dot(this.direction),l=-vi.dot(io),c=vi.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ka).addScaledVector(io,f),d}intersectSphere(t,e){jn.subVectors(t.center,this.origin);let n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,n,s,r){Oa.subVectors(e,t),so.subVectors(n,t),Ba.crossVectors(Oa,so);let o=this.direction.dot(Ba),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,t);let l=a*this.direction.dot(so.crossVectors(vi,so));if(l<0)return null;let c=a*this.direction.dot(Oa.cross(vi));if(c<0||l+c>o)return null;let h=-a*vi.dot(Ba);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,m,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,g,x)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),o=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,g=c*u;e[0]=f+g*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=g+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,g=c*u;e[0]=f-g*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,g=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=g-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-g*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Z0,t,$0)}lookAt(t,e,n){let s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),_i.crossVectors(n,hn),_i.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),_i.crossVectors(n,hn)),_i.normalize(),ro.crossVectors(hn,_i),s[0]=_i.x,s[4]=ro.x,s[8]=hn.x,s[1]=_i.y,s[5]=ro.y,s[9]=hn.y,s[2]=_i.z,s[6]=ro.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],v=n[3],y=n[7],_=n[11],E=n[15],w=s[0],T=s[4],A=s[8],M=s[12],b=s[1],R=s[5],D=s[9],I=s[13],z=s[2],W=s[6],X=s[10],Y=s[14],Z=s[3],ut=s[7],gt=s[11],lt=s[15];return r[0]=o*w+a*b+l*z+c*Z,r[4]=o*T+a*R+l*W+c*ut,r[8]=o*A+a*D+l*X+c*gt,r[12]=o*M+a*I+l*Y+c*lt,r[1]=h*w+u*b+f*z+d*Z,r[5]=h*T+u*R+f*W+d*ut,r[9]=h*A+u*D+f*X+d*gt,r[13]=h*M+u*I+f*Y+d*lt,r[2]=m*w+g*b+x*z+p*Z,r[6]=m*T+g*R+x*W+p*ut,r[10]=m*A+g*D+x*X+p*gt,r[14]=m*M+g*I+x*Y+p*lt,r[3]=v*w+y*b+_*z+E*Z,r[7]=v*T+y*R+_*W+E*ut,r[11]=v*A+y*D+_*X+E*gt,r[15]=v*M+y*I+_*Y+E*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+g*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+x*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],g=t[13],x=t[14],p=t[15],v=u*x*c-g*f*c+g*l*d-a*x*d-u*l*p+a*f*p,y=m*f*c-h*x*c-m*l*d+o*x*d+h*l*p-o*f*p,_=h*g*c-m*u*c+m*a*d-o*g*d-h*a*p+o*u*p,E=m*u*l-h*g*l-m*a*f+o*g*f+h*a*x-o*u*x,w=e*v+n*y+s*_+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return t[0]=v*T,t[1]=(g*f*r-u*x*r-g*s*d+n*x*d+u*s*p-n*f*p)*T,t[2]=(a*x*r-g*l*r+g*s*c-n*x*c-a*s*p+n*l*p)*T,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*T,t[4]=y*T,t[5]=(h*x*r-m*f*r+m*s*d-e*x*d-h*s*p+e*f*p)*T,t[6]=(m*l*r-o*x*r-m*s*c+e*x*c+o*s*p-e*l*p)*T,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*T,t[8]=_*T,t[9]=(m*u*r-h*g*r-m*n*d+e*g*d+h*n*p-e*u*p)*T,t[10]=(o*g*r-m*a*r+m*n*c-e*g*c-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*T,t[12]=E*T,t[13]=(h*g*s-m*u*s+m*n*f-e*g*f-h*n*x+e*u*x)*T,t[14]=(m*a*s-o*g*s-m*n*l+e*g*l+o*n*x-e*a*x)*T,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,g=o*h,x=o*u,p=a*u,v=l*c,y=l*h,_=l*u,E=n.x,w=n.y,T=n.z;return s[0]=(1-(g+p))*E,s[1]=(d+_)*E,s[2]=(m-y)*E,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+p))*w,s[6]=(x+v)*w,s[7]=0,s[8]=(m+y)*T,s[9]=(x-v)*T,s[10]=(1-(f+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=fs.set(s[0],s[1],s[2]).length(),o=fs.set(s[4],s[5],s[6]).length(),a=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],wn.copy(this);let c=1/r,h=1/o,u=1/a;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,e.setFromRotationMatrix(wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ri){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,m;if(a===ri)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===No)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ri){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,d=(n+s)*h,m,g;if(a===ri)m=(o+r)*u,g=-2*u;else if(a===No)m=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},fs=new H,wn=new yt,Z0=new H(0,0,0),$0=new H(1,1,1),_i=new H,ro=new H,hn=new H,Ch=new yt,Ph=new Ne,He=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ch.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ch,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};He.DEFAULT_ORDER="XYZ";var Ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},J0=0,Ih=new H,ds=new Ne,Qn=new yt,oo=new H,fr=new H,K0=new H,j0=new Ne,Lh=new H(1,0,0),Dh=new H(0,1,0),Uh=new H(0,0,1),zh={type:"added"},Q0={type:"removed"},ps={type:"childadded",child:null},Ha={type:"childremoved",child:null},De=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new He,n=new Ne,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new Qt}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(Lh,t)}rotateY(t){return this.rotateOnAxis(Dh,t)}rotateZ(t){return this.rotateOnAxis(Uh,t)}translateOnAxis(t,e){return Ih.copy(t).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lh,t)}translateY(t){return this.translateOnAxis(Dh,t)}translateZ(t){return this.translateOnAxis(Uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oo.copy(t):oo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(fr,oo,this.up):Qn.lookAt(oo,fr,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(Qn),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zh),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Q0),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zh),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,K0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,j0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};De.DEFAULT_UP=new H(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new H,ti=new H,Va=new H,ei=new H,ms=new H,xs=new H,Nh=new H,Ga=new H,Wa=new H,Xa=new H,qa=new _e,Ya=new _e,Za=new _e,qi=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Tn.subVectors(s,e),ti.subVectors(n,e),Va.subVectors(t,e);let o=Tn.dot(Tn),a=Tn.dot(ti),l=Tn.dot(Va),c=ti.dot(ti),h=ti.dot(Va),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ei.x),l.addScaledVector(o,ei.y),l.addScaledVector(a,ei.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return qa.setScalar(0),Ya.setScalar(0),Za.setScalar(0),qa.fromBufferAttribute(t,e),Ya.fromBufferAttribute(t,n),Za.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(qa,r.x),o.addScaledVector(Ya,r.y),o.addScaledVector(Za,r.z),o}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),ti.subVectors(t,e),Tn.cross(ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Tn.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ms.subVectors(s,n),xs.subVectors(r,n),Ga.subVectors(t,n);let l=ms.dot(Ga),c=xs.dot(Ga);if(l<=0&&c<=0)return e.copy(n);Wa.subVectors(t,s);let h=ms.dot(Wa),u=xs.dot(Wa);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ms,o);Xa.subVectors(t,r);let d=ms.dot(Xa),m=xs.dot(Xa);if(m>=0&&d<=m)return e.copy(r);let g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(xs,a);let x=h*m-d*u;if(x<=0&&u-h>=0&&d-m>=0)return Nh.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Nh,a);let p=1/(x+g+f);return o=g*p,a=f*p,e.copy(n).addScaledVector(ms,o).addScaledVector(xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},ao={h:0,s:0,l:0};function $a(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=de){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=B0(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=$a(o,r,t+1/3),this.g=$a(o,r,t),this.b=$a(o,r,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=de){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=de){let n=Ou[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=de){return ue.fromWorkingColorSpace(Ze.copy(this),t),Math.round(en(Ze.r*255,0,255))*65536+Math.round(en(Ze.g*255,0,255))*256+Math.round(en(Ze.b*255,0,255))}getHexString(t=de){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=de){ue.fromWorkingColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==de?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(ao);let n=La(yi.h,ao.h,e),s=La(yi.s,ao.s,e),r=La(yi.l,ao.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Lt;Lt.NAMES=Ou;var td=0,In=class extends Ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Dr(),this.name="",this.blending=Es,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cc,this.blendDst=lc,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cc&&(n.blendSrc=this.blendSrc),this.blendDst!==lc&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(n.stencilFail=this.stencilFail),this.stencilZFail!==as&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ye=class extends In{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new H,co=new te,Xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yh,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)co.fromBufferAttribute(this,e),co.applyMatrix3(t),this.setXY(e,co.x,co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=lr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=lr(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=lr(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=lr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=lr(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yh&&(t.usage=this.usage),t}};var Vo=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Go=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var kt=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},ed=0,xn=new yt,Ja=new De,gs=new H,un=new Cn,dr=new Cn,Be=new H,pe=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ku(t)?Go:Vo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return Ja.lookAt(t),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];dr.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(un.min,dr.min),un.expandByPoint(Be),Be.addVectors(un.max,dr.max),un.expandByPoint(Be)):(un.expandByPoint(dr.min),un.expandByPoint(dr.max))}un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Be.fromBufferAttribute(a,c),l&&(gs.fromBufferAttribute(t,c),Be.add(gs)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new H,l[A]=new H;let c=new H,h=new H,u=new H,f=new te,d=new te,m=new te,g=new H,x=new H;function p(A,M,b){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(R),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(R),a[A].add(g),a[M].add(g),a[b].add(g),l[A].add(x),l[M].add(x),l[b].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,M=v.length;A<M;++A){let b=v[A],R=b.start,D=b.count;for(let I=R,z=R+D;I<z;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new H,_=new H,E=new H,w=new H;function T(A){E.fromBufferAttribute(s,A),w.copy(E);let M=a[A];y.copy(M),y.sub(E.multiplyScalar(E.dot(M))).normalize(),_.crossVectors(w,M);let R=_.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,R)}for(let A=0,M=v.length;A<M;++A){let b=v[A],R=b.start,D=b.count;for(let I=R,z=R+D;I<z;I+=3)T(t.getX(I+0)),T(t.getX(I+1)),T(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),g=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let g=0,x=l.length;g<x;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Xe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fh=new yt,Bi=new br,lo=new Pn,kh=new H,ho=new H,uo=new H,fo=new H,Ka=new H,po=new H,Oh=new H,mo=new H,mt=class extends De{constructor(t=new pe,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ka.fromBufferAttribute(u,t),o?po.addScaledVector(Ka,h):po.addScaledVector(Ka.sub(e),h))}e.add(po)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(lo.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(lo,kh)===null||Bi.origin.distanceToSquared(kh)>(t.far-t.near)**2))&&(Fh.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(Fh),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],v=Math.max(x.start,d.start),y=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let _=v,E=y;_<E;_+=3){let w=a.getX(_),T=a.getX(_+1),A=a.getX(_+2);s=xo(this,p,t,n,c,h,u,w,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let v=a.getX(x),y=a.getX(x+1),_=a.getX(x+2);s=xo(this,o,t,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],v=Math.max(x.start,d.start),y=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let _=v,E=y;_<E;_+=3){let w=_,T=_+1,A=_+2;s=xo(this,p,t,n,c,h,u,w,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let v=x,y=x+1,_=x+2;s=xo(this,o,t,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function nd(i,t,e,n,s,r,o,a){let l;if(t.side===nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===wi,a),l===null)return null;mo.copy(a),mo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mo);return c<e.near||c>e.far?null:{distance:c,point:mo.clone(),object:i}}function xo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ho),i.getVertexPosition(l,uo),i.getVertexPosition(c,fo);let h=nd(i,t,e,n,ho,uo,fo,Oh);if(h){let u=new H;qi.getBarycoord(Oh,ho,uo,fo,u),s&&(h.uv=qi.getInterpolatedAttribute(s,a,l,c,u,new te)),r&&(h.uv1=qi.getInterpolatedAttribute(r,a,l,c,u,new te)),o&&(h.normal=qi.getInterpolatedAttribute(o,a,l,c,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new H,materialIndex:0};qi.getNormal(ho,uo,fo,f.normal),h.face=f,h.barycoord=u}return h}var Pe=class i extends pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function m(g,x,p,v,y,_,E,w,T,A,M){let b=_/T,R=E/A,D=_/2,I=E/2,z=w/2,W=T+1,X=A+1,Y=0,Z=0,ut=new H;for(let gt=0;gt<X;gt++){let lt=gt*R-I;for(let Rt=0;Rt<W;Rt++){let Dt=Rt*b-D;ut[g]=Dt*v,ut[x]=lt*y,ut[p]=z,c.push(ut.x,ut.y,ut.z),ut[g]=0,ut[x]=0,ut[p]=w>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(Rt/T),u.push(1-gt/A),Y+=1}}for(let gt=0;gt<A;gt++)for(let lt=0;lt<T;lt++){let Rt=f+lt+W*gt,Dt=f+lt+W*(gt+1),$=f+(lt+1)+W*(gt+1),ft=f+(lt+1)+W*gt;l.push(Rt,Dt,ft),l.push(Dt,$,ft),Z+=6}a.addGroup(d,Z,M),d+=Z,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=Ds(i[e]);for(let s in n)t[s]=n[s]}return t}function id(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var sd={clone:Ds,merge:Ke},rd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends In{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rd,this.fragmentShader=od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=id(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Wo=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mi=new H,Bh=new te,Hh=new te,We=class extends Wo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,Bh,Hh),e.subVectors(Hh,Bh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ia*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vs=-90,_s=1,Jc=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(vs,_s,t,e);s.layers=this.layers,this.add(s);let r=new We(vs,_s,t,e);r.layers=this.layers,this.add(r);let o=new We(vs,_s,t,e);o.layers=this.layers,this.add(o);let a=new We(vs,_s,t,e);a.layers=this.layers,this.add(a);let l=new We(vs,_s,t,e);l.layers=this.layers,this.add(l);let c=new We(vs,_s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===No)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Xo=class extends sn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Cs,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kc=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Pe(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Si});r.uniforms.tEquirect.value=e;let o=new mt(s,r),a=e.minFilter;return e.minFilter===si&&(e.minFilter=Xn),new Jc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ja=new H,ad=new H,cd=new Qt,ii=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ja.subVectors(n,e).cross(ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ja),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cd.getNormalMatrix(t),s=this.coplanarPoint(ja).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hi=new Pn,go=new H,Sr=class{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,o=new ii){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],g=s[10],x=s[11],p=s[12],v=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,x-d,_-p).normalize(),n[1].setComponents(l+r,f+c,x+d,_+p).normalize(),n[2].setComponents(l+o,f+h,x+m,_+v).normalize(),n[3].setComponents(l-o,f-h,x-m,_-v).normalize(),n[4].setComponents(l-a,f-u,x-g,_-y).normalize(),e===ri)n[5].setComponents(l+a,f+u,x+g,_+y).normalize();else if(e===No)n[5].setComponents(a,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ld(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],g=u[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let g=u[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ae=class i extends pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let v=p*f-o;for(let y=0;y<c;y++){let _=y*u-r;m.push(_,-v,0),g.push(0,0,1),x.push(y/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let y=v+c*p,_=v+c*(p+1),E=v+1+c*(p+1),w=v+1+c*p;d.push(y,_,w),d.push(_,E,w)}this.setIndex(d),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(g,3)),this.setAttribute("uv",new kt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ud=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,md=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,_d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Sd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ed=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Dd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ud=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,zd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Gd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ep=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,np=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ap=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_p=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ap=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Zp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Qp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,im=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,xm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,vm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Em=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Am=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Rm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Pm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Im=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Um=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,km=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Om=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Hm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:hd,alphahash_pars_fragment:ud,alphamap_fragment:fd,alphamap_pars_fragment:dd,alphatest_fragment:pd,alphatest_pars_fragment:md,aomap_fragment:xd,aomap_pars_fragment:gd,batching_pars_vertex:vd,batching_vertex:_d,begin_vertex:yd,beginnormal_vertex:Md,bsdfs:bd,iridescence_fragment:Sd,bumpmap_pars_fragment:Ed,clipping_planes_fragment:wd,clipping_planes_pars_fragment:Td,clipping_planes_pars_vertex:Ad,clipping_planes_vertex:Rd,color_fragment:Cd,color_pars_fragment:Pd,color_pars_vertex:Id,color_vertex:Ld,common:Dd,cube_uv_reflection_fragment:Ud,defaultnormal_vertex:zd,displacementmap_pars_vertex:Nd,displacementmap_vertex:Fd,emissivemap_fragment:kd,emissivemap_pars_fragment:Od,colorspace_fragment:Bd,colorspace_pars_fragment:Hd,envmap_fragment:Vd,envmap_common_pars_fragment:Gd,envmap_pars_fragment:Wd,envmap_pars_vertex:Xd,envmap_physical_pars_fragment:np,envmap_vertex:qd,fog_vertex:Yd,fog_pars_vertex:Zd,fog_fragment:$d,fog_pars_fragment:Jd,gradientmap_pars_fragment:Kd,lightmap_pars_fragment:jd,lights_lambert_fragment:Qd,lights_lambert_pars_fragment:tp,lights_pars_begin:ep,lights_toon_fragment:ip,lights_toon_pars_fragment:sp,lights_phong_fragment:rp,lights_phong_pars_fragment:op,lights_physical_fragment:ap,lights_physical_pars_fragment:cp,lights_fragment_begin:lp,lights_fragment_maps:hp,lights_fragment_end:up,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:dp,logdepthbuf_pars_vertex:pp,logdepthbuf_vertex:mp,map_fragment:xp,map_pars_fragment:gp,map_particle_fragment:vp,map_particle_pars_fragment:_p,metalnessmap_fragment:yp,metalnessmap_pars_fragment:Mp,morphinstance_vertex:bp,morphcolor_vertex:Sp,morphnormal_vertex:Ep,morphtarget_pars_vertex:wp,morphtarget_vertex:Tp,normal_fragment_begin:Ap,normal_fragment_maps:Rp,normal_pars_fragment:Cp,normal_pars_vertex:Pp,normal_vertex:Ip,normalmap_pars_fragment:Lp,clearcoat_normal_fragment_begin:Dp,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:zp,iridescence_pars_fragment:Np,opaque_fragment:Fp,packing:kp,premultiplied_alpha_fragment:Op,project_vertex:Bp,dithering_fragment:Hp,dithering_pars_fragment:Vp,roughnessmap_fragment:Gp,roughnessmap_pars_fragment:Wp,shadowmap_pars_fragment:Xp,shadowmap_pars_vertex:qp,shadowmap_vertex:Yp,shadowmask_pars_fragment:Zp,skinbase_vertex:$p,skinning_pars_vertex:Jp,skinning_vertex:Kp,skinnormal_vertex:jp,specularmap_fragment:Qp,specularmap_pars_fragment:tm,tonemapping_fragment:em,tonemapping_pars_fragment:nm,transmission_fragment:im,transmission_pars_fragment:sm,uv_pars_fragment:rm,uv_pars_vertex:om,uv_vertex:am,worldpos_vertex:cm,background_vert:lm,background_frag:hm,backgroundCube_vert:um,backgroundCube_frag:fm,cube_vert:dm,cube_frag:pm,depth_vert:mm,depth_frag:xm,distanceRGBA_vert:gm,distanceRGBA_frag:vm,equirect_vert:_m,equirect_frag:ym,linedashed_vert:Mm,linedashed_frag:bm,meshbasic_vert:Sm,meshbasic_frag:Em,meshlambert_vert:wm,meshlambert_frag:Tm,meshmatcap_vert:Am,meshmatcap_frag:Rm,meshnormal_vert:Cm,meshnormal_frag:Pm,meshphong_vert:Im,meshphong_frag:Lm,meshphysical_vert:Dm,meshphysical_frag:Um,meshtoon_vert:zm,meshtoon_frag:Nm,points_vert:Fm,points_frag:km,shadow_vert:Om,shadow_frag:Bm,sprite_vert:Hm,sprite_frag:Vm},wt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Wn={basic:{uniforms:Ke([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ke([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ke([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ke([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ke([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ke([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ke([wt.points,wt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ke([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ke([wt.common,wt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ke([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ke([wt.sprite,wt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Ke([wt.common,wt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Ke([wt.lights,wt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Wn.physical={uniforms:Ke([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var vo={r:0,b:0,g:0},Vi=new He,Gm=new yt;function Wm(i,t,e,n,s,r,o){let a=new Lt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function g(v){let y=!1,_=m(v);_===null?p(a,l):_&&_.isColor&&(p(_,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,y){let _=m(y);_&&(_.isCubeTexture||_.mapping===na)?(h===void 0&&(h=new mt(new Pe(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Ds(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vi.copy(y.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gm.makeRotationFromEuler(Vi)),h.material.toneMapped=ue.getTransfer(_.colorSpace)!==ve,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new mt(new Ae(2,2),new Zn({name:"BackgroundMaterial",uniforms:Ds(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ue.getTransfer(_.colorSpace)!==ve,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(vo,Bu(i)),n.buffers.color.setClear(vo.r,vo.g,vo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:g,addToRenderList:x}}function Xm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,R,D,I,z){let W=!1,X=u(I,D,R);r!==X&&(r=X,c(r.object)),W=d(b,I,D,z),W&&m(b,I,D,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(b,R,D,I),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,R,D){let I=D.wireframe===!0,z=n[b.id];z===void 0&&(z={},n[b.id]=z);let W=z[R.id];W===void 0&&(W={},z[R.id]=W);let X=W[I];return X===void 0&&(X=f(l()),W[I]=X),X}function f(b){let R=[],D=[],I=[];for(let z=0;z<e;z++)R[z]=0,D[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:I,object:b,attributes:{},index:null}}function d(b,R,D,I){let z=r.attributes,W=R.attributes,X=0,Y=D.getAttributes();for(let Z in Y)if(Y[Z].location>=0){let gt=z[Z],lt=W[Z];if(lt===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(lt=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(lt=b.instanceColor)),gt===void 0||gt.attribute!==lt||lt&&gt.data!==lt.data)return!0;X++}return r.attributesNum!==X||r.index!==I}function m(b,R,D,I){let z={},W=R.attributes,X=0,Y=D.getAttributes();for(let Z in Y)if(Y[Z].location>=0){let gt=W[Z];gt===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(gt=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(gt=b.instanceColor));let lt={};lt.attribute=gt,gt&&gt.data&&(lt.data=gt.data),z[Z]=lt,X++}r.attributes=z,r.attributesNum=X,r.index=I}function g(){let b=r.newAttributes;for(let R=0,D=b.length;R<D;R++)b[R]=0}function x(b){p(b,0)}function p(b,R){let D=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;D[b]=1,I[b]===0&&(i.enableVertexAttribArray(b),I[b]=1),z[b]!==R&&(i.vertexAttribDivisor(b,R),z[b]=R)}function v(){let b=r.newAttributes,R=r.enabledAttributes;for(let D=0,I=R.length;D<I;D++)R[D]!==b[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function y(b,R,D,I,z,W,X){X===!0?i.vertexAttribIPointer(b,R,D,z,W):i.vertexAttribPointer(b,R,D,I,z,W)}function _(b,R,D,I){g();let z=I.attributes,W=D.getAttributes(),X=R.defaultAttributeValues;for(let Y in W){let Z=W[Y];if(Z.location>=0){let ut=z[Y];if(ut===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor)),ut!==void 0){let gt=ut.normalized,lt=ut.itemSize,Rt=t.get(ut);if(Rt===void 0)continue;let Dt=Rt.buffer,$=Rt.type,ft=Rt.bytesPerElement,Tt=$===i.INT||$===i.UNSIGNED_INT||ut.gpuType===Pl;if(ut.isInterleavedBufferAttribute){let Mt=ut.data,Vt=Mt.stride,Ht=ut.offset;if(Mt.isInstancedInterleavedBuffer){for(let zt=0;zt<Z.locationSize;zt++)p(Z.location+zt,Mt.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let zt=0;zt<Z.locationSize;zt++)x(Z.location+zt);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let zt=0;zt<Z.locationSize;zt++)y(Z.location+zt,lt/Z.locationSize,$,gt,Vt*ft,(Ht+lt/Z.locationSize*zt)*ft,Tt)}else{if(ut.isInstancedBufferAttribute){for(let Mt=0;Mt<Z.locationSize;Mt++)p(Z.location+Mt,ut.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Mt=0;Mt<Z.locationSize;Mt++)x(Z.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let Mt=0;Mt<Z.locationSize;Mt++)y(Z.location+Mt,lt/Z.locationSize,$,gt,lt*ft,lt/Z.locationSize*Mt*ft,Tt)}}else if(X!==void 0){let gt=X[Y];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(Z.location,gt);break;case 3:i.vertexAttrib3fv(Z.location,gt);break;case 4:i.vertexAttrib4fv(Z.location,gt);break;default:i.vertexAttrib1fv(Z.location,gt)}}}}v()}function E(){A();for(let b in n){let R=n[b];for(let D in R){let I=R[D];for(let z in I)h(I[z].object),delete I[z];delete R[D]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let D in R){let I=R[D];for(let z in I)h(I[z].object),delete I[z];delete R[D]}delete n[b.id]}function T(b){for(let R in n){let D=n[R];if(D[b.id]===void 0)continue;let I=D[b.id];for(let z in I)h(I[z].object),delete I[z];delete D[b.id]}}function A(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:x,disableUnusedAttributes:v}}function qm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*f[g];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ym(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==An&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===ts&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ai&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==qn&&!A)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:E,maxSamples:w}}function Zm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ii,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let v=r?0:n,y=v*4,_=p.clippingState||null;l.value=_,_=h(m,f,y,d);for(let E=0;E!==y;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=l.value,m!==!0||x===null){let p=d+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<p)&&(x=new Float32Array(p));for(let y=0,_=d;y!==g;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(x,_),x[_+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function $m(i){let t=new WeakMap;function e(o,a){return a===gc?o.mapping=Cs:a===vc&&(o.mapping=Ps),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===gc||a===vc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Kc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Us=class extends Wo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bs=4,Vh=[.125,.215,.35,.446,.526,.582],Yi=20,Qa=new Us,Gh=new Lt,tc=null,ec=0,nc=0,ic=!1,Wi=(1+Math.sqrt(5))/2,ys=1/Wi,Wh=[new H(-Wi,ys,0),new H(Wi,ys,0),new H(-ys,0,Wi),new H(ys,0,Wi),new H(0,Wi,-ys),new H(0,Wi,ys),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],qo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tc,ec,nc),this._renderer.xr.enabled=ic,t.scissorTest=!1,_o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:ts,format:An,colorSpace:Os,depthBuffer:!1},s=Xh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jm(r)),this._blurMaterial=Km(r,t,e)}return s}_compileMaterial(t){let e=new mt(this._lodPlanes[0],t);this._renderer.compile(e,Qa)}_sceneToCubeUV(t,e,n,s){let a=new We(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Gh),h.toneMapping=Ei,h.autoClear=!1;let d=new ye({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new mt(new Pe,d),g=!1,x=t.background;x?x.isColor&&(d.color.copy(x),t.background=null,g=!0):(d.color.copy(Gh),g=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let y=this._cubeSize;_o(s,v*y,p>2?y:0,y,y),h.setRenderTarget(s),g&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Cs||t.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;_o(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Qa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wh[(s-r-1)%Wh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new mt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Yi-1),g=r/m,x=isFinite(r)?1+Math.floor(h*g):Yi;x>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Yi}`);let p=[],v=0;for(let T=0;T<Yi;++T){let A=T/g,M=Math.exp(-A*A/2);p.push(M),T===0?v+=M:T<x&&(v+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let _=this._sizeLods[s],E=3*_*(s>y-bs?s-y+bs:0),w=4*(this._cubeSize-_);_o(e,E,w,3*_,2*_),l.setRenderTarget(e),l.render(u,Qa)}};function Jm(i){let t=[],e=[],n=[],s=i,r=i-bs+1+Vh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-bs?l=Vh[o-i+bs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,g=3,x=2,p=1,v=new Float32Array(g*m*d),y=new Float32Array(x*m*d),_=new Float32Array(p*m*d);for(let w=0;w<d;w++){let T=w%3*2/3-1,A=w>2?0:-1,M=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];v.set(M,g*m*w),y.set(f,x*m*w);let b=[w,w,w,w,w,w];_.set(b,p*m*w)}let E=new pe;E.setAttribute("position",new Xe(v,g)),E.setAttribute("uv",new Xe(y,x)),E.setAttribute("faceIndex",new Xe(_,p)),t.push(E),s>bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xh(i,t,e){let n=new Rn(i,t,e);return n.texture.mapping=na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _o(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Km(i,t,e){let n=new Float32Array(Yi),s=new H(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function qh(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Yh(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function kl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function jm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===gc||l===vc,h=l===Cs||l===Ps;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new qo(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new qo(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Qm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function t1(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let g=f.morphAttributes[m];for(let x=0,p=g.length;x<p;x++)t.remove(g[x])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let g=d[m];for(let x=0,p=g.length;x<p;x++)t.update(g[x],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,g=0;if(d!==null){let v=d.array;g=d.version;for(let y=0,_=v.length;y<_;y+=3){let E=v[y+0],w=v[y+1],T=v[y+2];f.push(E,w,w,T,T,E)}}else if(m!==void 0){let v=m.array;g=m.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let E=y+0,w=y+1,T=y+2;f.push(E,w,w,T,T,E)}}else return;let x=new(ku(f)?Go:Vo)(f,1);x.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,x)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function e1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];e.update(x,n,1)}function u(f,d,m,g){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,m);let p=0;for(let v=0;v<m;v++)p+=d[v]*g[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function n1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function i1(i,t,e){let n=new WeakMap,s=new _e;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),g===!0&&(y=3);let _=a.attributes.position.count*y,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*E*4*u),T=new Bo(w,_,E,u);T.type=qn,T.needsUpdate=!0;let A=y*4;for(let b=0;b<u;b++){let R=x[b],D=p[b],I=v[b],z=_*E*4*b;for(let W=0;W<R.count;W++){let X=W*A;d===!0&&(s.fromBufferAttribute(R,W),w[z+X+0]=s.x,w[z+X+1]=s.y,w[z+X+2]=s.z,w[z+X+3]=0),m===!0&&(s.fromBufferAttribute(D,W),w[z+X+4]=s.x,w[z+X+5]=s.y,w[z+X+6]=s.z,w[z+X+7]=0),g===!0&&(s.fromBufferAttribute(I,W),w[z+X+8]=s.x,w[z+X+9]=s.y,w[z+X+10]=s.z,w[z+X+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new te(_,E)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function s1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Yo=class extends sn{constructor(t,e,n,s,r,o,a,l,c,h=ws){if(h!==ws&&h!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ws&&(n=$i),n===void 0&&h===Ls&&(n=Is),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:fn,this.minFilter=l!==void 0?l:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vu=new sn,Zh=new Yo(1,1),Gu=new Bo,Wu=new $c,Xu=new Xo,$h=[],Jh=[],Kh=new Float32Array(16),jh=new Float32Array(9),Qh=new Float32Array(4);function Bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$h[s];if(r===void 0&&(r=new Float32Array(s),$h[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sa(i,t){let e=Jh[t];e===void 0&&(e=new Int32Array(t),Jh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function r1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function c1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function l1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;Qh.set(n),i.uniformMatrix2fv(this.addr,!1,Qh),ke(e,n)}}function h1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;jh.set(n),i.uniformMatrix3fv(this.addr,!1,jh),ke(e,n)}}function u1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;Kh.set(n),i.uniformMatrix4fv(this.addr,!1,Kh),ke(e,n)}}function f1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function x1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zh.compareFunction=Fu,r=Zh):r=Vu,e.setTexture2D(t||r,s)}function M1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wu,s)}function b1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Xu,s)}function S1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gu,s)}function E1(i){switch(i){case 5126:return r1;case 35664:return o1;case 35665:return a1;case 35666:return c1;case 35674:return l1;case 35675:return h1;case 35676:return u1;case 5124:case 35670:return f1;case 35667:case 35671:return d1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return x1;case 36294:return g1;case 36295:return v1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return S1}}function w1(i,t){i.uniform1fv(this.addr,t)}function T1(i,t){let e=Bs(t,this.size,2);i.uniform2fv(this.addr,e)}function A1(i,t){let e=Bs(t,this.size,3);i.uniform3fv(this.addr,e)}function R1(i,t){let e=Bs(t,this.size,4);i.uniform4fv(this.addr,e)}function C1(i,t){let e=Bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function P1(i,t){let e=Bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function I1(i,t){let e=Bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function L1(i,t){i.uniform1iv(this.addr,t)}function D1(i,t){i.uniform2iv(this.addr,t)}function U1(i,t){i.uniform3iv(this.addr,t)}function z1(i,t){i.uniform4iv(this.addr,t)}function N1(i,t){i.uniform1uiv(this.addr,t)}function F1(i,t){i.uniform2uiv(this.addr,t)}function k1(i,t){i.uniform3uiv(this.addr,t)}function O1(i,t){i.uniform4uiv(this.addr,t)}function B1(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Vu,r[o])}function H1(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Wu,r[o])}function V1(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Xu,r[o])}function G1(i,t,e){let n=this.cache,s=t.length,r=sa(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gu,r[o])}function W1(i){switch(i){case 5126:return w1;case 35664:return T1;case 35665:return A1;case 35666:return R1;case 35674:return C1;case 35675:return P1;case 35676:return I1;case 5124:case 35670:return L1;case 35667:case 35671:return D1;case 35668:case 35672:return U1;case 35669:case 35673:return z1;case 5125:return N1;case 36294:return F1;case 36295:return k1;case 36296:return O1;case 35678:case 36198:case 36298:case 36306:case 35682:return B1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return G1}}var jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=E1(e.type)}},Qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W1(e.type)}},tl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},sc=/(\w+)(\])?(\[|\.)?/g;function tu(i,t){i.seq.push(t),i.map[t.id]=t}function X1(i,t,e){let n=i.name,s=n.length;for(sc.lastIndex=0;;){let r=sc.exec(n),o=sc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){tu(e,c===void 0?new jc(a,i,t):new Qc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new tl(a),tu(e,u)),e=u}}}var As=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);X1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function eu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var q1=37297,Y1=0;function Z1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var nu=new Qt;function $1(i){ue._getMatrix(nu,ue.workingColorSpace,i);let t=`mat3( ${nu.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case ia:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Z1(i.getShaderSource(t),o)}else return s}function J1(i,t){let e=$1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function K1(i,t){let e;switch(t){case S0:e="Linear";break;case E0:e="Reinhard";break;case w0:e="Cineon";break;case Cl:e="ACESFilmic";break;case A0:e="AgX";break;case R0:e="Neutral";break;case T0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yo=new H;function j1(){ue.getLuminanceCoefficients(yo);let i=yo.x.toFixed(4),t=yo.y.toFixed(4),e=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function tx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ex(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function _r(i){return i!==""}function su(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ru(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function el(i){return i.replace(nx,sx)}var ix=new Map;function sx(i,t){let e=Jt[t];if(e===void 0){let n=ix.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return el(e)}var rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ou(i){return i.replace(rx,ox)}function ox(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function au(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ax(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===n0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function cx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cs:case Ps:t="ENVMAP_TYPE_CUBE";break;case na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ps:t="ENVMAP_MODE_REFRACTION";break}return t}function hx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Rl:t="ENVMAP_BLENDING_MULTIPLY";break;case M0:t="ENVMAP_BLENDING_MIX";break;case b0:t="ENVMAP_BLENDING_ADD";break}return t}function ux(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function fx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ax(e),c=cx(e),h=lx(e),u=hx(e),f=ux(e),d=Q1(e),m=tx(r),g=s.createProgram(),x,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_r).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_r).join(`
`),p.length>0&&(p+=`
`)):(x=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),p=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Ei?K1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,J1("linearToOutputTexel",e.outputColorSpace),j1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_r).join(`
`)),o=el(o),o=su(o,e),o=ru(o,e),a=el(a),a=su(a,e),a=ru(a,e),o=ou(o),a=ou(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+x+o,_=v+p+a,E=eu(s,s.VERTEX_SHADER,y),w=eu(s,s.FRAGMENT_SHADER,_);s.attachShader(g,E),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g).trim(),I=s.getShaderInfoLog(E).trim(),z=s.getShaderInfoLog(w).trim(),W=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,E,w);else{let Y=iu(s,E,"vertex"),Z=iu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+Y+`
`+Z)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(I===""||z==="")&&(X=!1);X&&(R.diagnostics={runnable:W,programLog:D,vertexShader:{log:I,prefix:x},fragmentShader:{log:z,prefix:p}})}s.deleteShader(E),s.deleteShader(w),A=new As(s,g),M=ex(s,g)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,q1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=w,this}var dx=0,nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new il(t),e.set(t,n)),n}},il=class{constructor(t){this.id=dx++,this.code=t,this.usedTimes=0}};function px(i,t,e,n,s,r,o){let a=new Ho,l=new nl,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function x(M,b,R,D,I){let z=D.fog,W=I.geometry,X=M.isMeshStandardMaterial?D.environment:null,Y=(M.isMeshStandardMaterial?e:t).get(M.envMap||X),Z=Y&&Y.mapping===na?Y.image.height:null,ut=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let gt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,lt=gt!==void 0?gt.length:0,Rt=0;W.morphAttributes.position!==void 0&&(Rt=1),W.morphAttributes.normal!==void 0&&(Rt=2),W.morphAttributes.color!==void 0&&(Rt=3);let Dt,$,ft,Tt;if(ut){let he=Wn[ut];Dt=he.vertexShader,$=he.fragmentShader}else Dt=M.vertexShader,$=M.fragmentShader,l.update(M),ft=l.getVertexShaderID(M),Tt=l.getFragmentShaderID(M);let Mt=i.getRenderTarget(),Vt=i.state.buffers.depth.getReversed(),Ht=I.isInstancedMesh===!0,zt=I.isBatchedMesh===!0,ce=!!M.map,Yt=!!M.matcap,le=!!Y,G=!!M.aoMap,me=!!M.lightMap,$t=!!M.bumpMap,Kt=!!M.normalMap,Pt=!!M.displacementMap,xe=!!M.emissiveMap,Ft=!!M.metalnessMap,U=!!M.roughnessMap,C=M.anisotropy>0,q=M.clearcoat>0,rt=M.dispersion>0,ot=M.iridescence>0,it=M.sheen>0,Nt=M.transmission>0,_t=C&&!!M.anisotropyMap,bt=q&&!!M.clearcoatMap,ie=q&&!!M.clearcoatNormalMap,dt=q&&!!M.clearcoatRoughnessMap,At=ot&&!!M.iridescenceMap,Gt=ot&&!!M.iridescenceThicknessMap,Xt=it&&!!M.sheenColorMap,Ct=it&&!!M.sheenRoughnessMap,ee=!!M.specularMap,nt=!!M.specularColorMap,ne=!!M.specularIntensityMap,V=Nt&&!!M.transmissionMap,St=Nt&&!!M.thicknessMap,K=!!M.gradientMap,j=!!M.alphaMap,xt=M.alphaTest>0,ht=!!M.alphaHash,Ut=!!M.extensions,jt=Ei;M.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(jt=i.toneMapping);let ae={shaderID:ut,shaderType:M.type,shaderName:M.name,vertexShader:Dt,fragmentShader:$,defines:M.defines,customVertexShaderID:ft,customFragmentShaderID:Tt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:zt,batchingColor:zt&&I._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&I.instanceColor!==null,instancingMorph:Ht&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Os,alphaToCoverage:!!M.alphaToCoverage,map:ce,matcap:Yt,envMap:le,envMapMode:le&&Y.mapping,envMapCubeUVHeight:Z,aoMap:G,lightMap:me,bumpMap:$t,normalMap:Kt,displacementMap:f&&Pt,emissiveMap:xe,normalMapObjectSpace:Kt&&M.normalMapType===L0,normalMapTangentSpace:Kt&&M.normalMapType===Fl,metalnessMap:Ft,roughnessMap:U,anisotropy:C,anisotropyMap:_t,clearcoat:q,clearcoatMap:bt,clearcoatNormalMap:ie,clearcoatRoughnessMap:dt,dispersion:rt,iridescence:ot,iridescenceMap:At,iridescenceThicknessMap:Gt,sheen:it,sheenColorMap:Xt,sheenRoughnessMap:Ct,specularMap:ee,specularColorMap:nt,specularIntensityMap:ne,transmission:Nt,transmissionMap:V,thicknessMap:St,gradientMap:K,opaque:M.transparent===!1&&M.blending===Es&&M.alphaToCoverage===!1,alphaMap:j,alphaTest:xt,alphaHash:ht,combine:M.combine,mapUv:ce&&g(M.map.channel),aoMapUv:G&&g(M.aoMap.channel),lightMapUv:me&&g(M.lightMap.channel),bumpMapUv:$t&&g(M.bumpMap.channel),normalMapUv:Kt&&g(M.normalMap.channel),displacementMapUv:Pt&&g(M.displacementMap.channel),emissiveMapUv:xe&&g(M.emissiveMap.channel),metalnessMapUv:Ft&&g(M.metalnessMap.channel),roughnessMapUv:U&&g(M.roughnessMap.channel),anisotropyMapUv:_t&&g(M.anisotropyMap.channel),clearcoatMapUv:bt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:ie&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&g(M.sheenRoughnessMap.channel),specularMapUv:ee&&g(M.specularMap.channel),specularColorMapUv:nt&&g(M.specularColorMap.channel),specularIntensityMapUv:ne&&g(M.specularIntensityMap.channel),transmissionMapUv:V&&g(M.transmissionMap.channel),thicknessMapUv:St&&g(M.thicknessMap.channel),alphaMapUv:j&&g(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Kt||C),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!W.attributes.uv&&(ce||j),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Vt,skinning:I.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Rt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:jt,decodeVideoTexture:ce&&M.map.isVideoTexture===!0&&ue.getTransfer(M.map.colorSpace)===ve,decodeVideoTextureEmissive:xe&&M.emissiveMap.isVideoTexture===!0&&ue.getTransfer(M.emissiveMap.colorSpace)===ve,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Te,flipSided:M.side===nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ut&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&M.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ae.vertexUv1s=c.has(1),ae.vertexUv2s=c.has(2),ae.vertexUv3s=c.has(3),c.clear(),ae}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)b.push(R),b.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(v(b,M),y(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function v(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=m[M.type],R;if(b){let D=Wn[b];R=sd.clone(D.uniforms)}else R=M.uniforms;return R}function E(M,b){let R;for(let D=0,I=h.length;D<I;D++){let z=h[D];if(z.cacheKey===b){R=z,++R.usedTimes;break}}return R===void 0&&(R=new fx(i,b,M,r),h.push(R)),R}function w(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function A(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:A}}function mx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function xx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function cu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,m,g,x){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),t++,p}function a(u,f,d,m,g,x){let p=o(u,f,d,m,g,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,g,x){let p=o(u,f,d,m,g,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||xx),n.length>1&&n.sort(f||cu),s.length>1&&s.sort(f||cu)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function gx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new lu,i.set(n,[o])):s>=r.length?(o=new lu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Lt};break;case"SpotLight":e={position:new H,direction:new H,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function _x(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var yx=0;function Mx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bx(i){let t=new vx,e=_x(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new yt,o=new yt;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,v=0,y=0,_=0,E=0,w=0,T=0;c.sort(Mx);for(let M=0,b=c.length;M<b;M++){let R=c[M],D=R.color,I=R.intensity,z=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*I,u+=D.g*I,f+=D.b*I;else if(R.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(R.sh.coefficients[X],I);T++}else if(R.isDirectionalLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,Z=e.get(R);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,n.directionalShadow[d]=Z,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=R.shadow.matrix,v++}n.directional[d]=X,d++}else if(R.isSpotLight){let X=t.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(D).multiplyScalar(I),X.distance=z,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[g]=X;let Y=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,Y.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[g]=Y.matrix,R.castShadow){let Z=e.get(R);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,n.spotShadow[g]=Z,n.spotShadowMap[g]=W,_++}g++}else if(R.isRectAreaLight){let X=t.get(R);X.color.copy(D).multiplyScalar(I),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[x]=X,x++}else if(R.isPointLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let Y=R.shadow,Z=e.get(R);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,Z.shadowCameraNear=Y.camera.near,Z.shadowCameraFar=Y.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=R.shadow.matrix,y++}n.point[m]=X,m++}else if(R.isHemisphereLight){let X=t.get(R);X.skyColor.copy(R.color).multiplyScalar(I),X.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[p]=X,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==g||A.rectAreaLength!==x||A.hemiLength!==p||A.numDirectionalShadows!==v||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==E||A.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,A.directionalLength=d,A.pointLength=m,A.spotLength=g,A.rectAreaLength=x,A.hemiLength=p,A.numDirectionalShadows=v,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=E,A.numLightProbes=T,n.version=yx++)}function l(c,h){let u=0,f=0,d=0,m=0,g=0,x=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),d++}else if(y.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function hu(i){let t=new bx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Sx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new hu(i),t.set(s,[a])):r>=o.length?(a=new hu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var sl=class extends In{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=P0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rl=class extends In{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Tx(i,t,e){let n=new Sr,s=new te,r=new te,o=new _e,a=new sl({depthPacking:I0}),l=new rl,c={},h=e.maxTextureSize,u={[wi]:nn,[nn]:wi,[Te]:Te},f=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:Ex,fragmentShader:wx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new pe;m.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new mt(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tu;let p=this.type;this.render=function(w,T,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Si),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=p!==ni&&this.type===ni,z=p===ni&&this.type!==ni;for(let W=0,X=w.length;W<X;W++){let Y=w[W],Z=Y.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ut=Z.getFrameExtents();if(s.multiply(ut),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,Z.mapSize.y=r.y)),Z.map===null||I===!0||z===!0){let lt=this.type!==ni?{minFilter:fn,magFilter:fn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Rn(s.x,s.y,lt),Z.map.texture.name=Y.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let gt=Z.getViewportCount();for(let lt=0;lt<gt;lt++){let Rt=Z.getViewport(lt);o.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),D.viewport(o),Z.updateMatrices(Y,lt),n=Z.getFrustum(),_(T,A,Z.camera,Y,this.type)}Z.isPointLightShadow!==!0&&this.type===ni&&v(Z,A),Z.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(M,b,R)};function v(w,T){let A=t.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Rn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,A,f,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,A,d,g,null)}function y(w,T,A,M){let b=null,R=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)b=R;else if(b=A.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let D=b.uuid,I=T.uuid,z=c[D];z===void 0&&(z={},c[D]=z);let W=z[I];W===void 0&&(W=b.clone(),z[I]=W,T.addEventListener("dispose",E)),b=W}if(b.visible=T.visible,b.wireframe=T.wireframe,M===ni?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=A}return b}function _(w,T,A,M,b){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===ni)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let I=t.update(w),z=w.material;if(Array.isArray(z)){let W=I.groups;for(let X=0,Y=W.length;X<Y;X++){let Z=W[X],ut=z[Z.materialIndex];if(ut&&ut.visible){let gt=y(w,ut,M,b);w.onBeforeShadow(i,w,T,A,I,gt,Z),i.renderBufferDirect(A,null,I,gt,w,Z),w.onAfterShadow(i,w,T,A,I,gt,Z)}}}else if(z.visible){let W=y(w,z,M,b);w.onBeforeShadow(i,w,T,A,I,W,null),i.renderBufferDirect(A,null,I,W,w,null),w.onAfterShadow(i,w,T,A,I,W,null)}}let D=w.children;for(let I=0,z=D.length;I<z;I++)_(D[I],T,A,M,b)}function E(w){w.target.removeEventListener("dispose",E);for(let A in c){let M=c[A],b=w.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var Ax={[hc]:uc,[fc]:mc,[dc]:xc,[Rs]:pc,[uc]:hc,[mc]:fc,[xc]:dc,[pc]:Rs};function Rx(i,t){function e(){let V=!1,St=new _e,K=null,j=new _e(0,0,0,0);return{setMask:function(xt){K!==xt&&!V&&(i.colorMask(xt,xt,xt,xt),K=xt)},setLocked:function(xt){V=xt},setClear:function(xt,ht,Ut,jt,ae){ae===!0&&(xt*=jt,ht*=jt,Ut*=jt),St.set(xt,ht,Ut,jt),j.equals(St)===!1&&(i.clearColor(xt,ht,Ut,jt),j.copy(St))},reset:function(){V=!1,K=null,j.set(-1,0,0,0)}}}function n(){let V=!1,St=!1,K=null,j=null,xt=null;return{setReversed:function(ht){if(St!==ht){let Ut=t.get("EXT_clip_control");St?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);let jt=xt;xt=null,this.setClear(jt)}St=ht},getReversed:function(){return St},setTest:function(ht){ht?Mt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(ht){K!==ht&&!V&&(i.depthMask(ht),K=ht)},setFunc:function(ht){if(St&&(ht=Ax[ht]),j!==ht){switch(ht){case hc:i.depthFunc(i.NEVER);break;case uc:i.depthFunc(i.ALWAYS);break;case fc:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case dc:i.depthFunc(i.EQUAL);break;case pc:i.depthFunc(i.GEQUAL);break;case mc:i.depthFunc(i.GREATER);break;case xc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=ht}},setLocked:function(ht){V=ht},setClear:function(ht){xt!==ht&&(St&&(ht=1-ht),i.clearDepth(ht),xt=ht)},reset:function(){V=!1,K=null,j=null,xt=null,St=!1}}}function s(){let V=!1,St=null,K=null,j=null,xt=null,ht=null,Ut=null,jt=null,ae=null;return{setTest:function(he){V||(he?Mt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(he){St!==he&&!V&&(i.stencilMask(he),St=he)},setFunc:function(he,Qe,Mn){(K!==he||j!==Qe||xt!==Mn)&&(i.stencilFunc(he,Qe,Mn),K=he,j=Qe,xt=Mn)},setOp:function(he,Qe,Mn){(ht!==he||Ut!==Qe||jt!==Mn)&&(i.stencilOp(he,Qe,Mn),ht=he,Ut=Qe,jt=Mn)},setLocked:function(he){V=he},setClear:function(he){ae!==he&&(i.clearStencil(he),ae=he)},reset:function(){V=!1,St=null,K=null,j=null,xt=null,ht=null,Ut=null,jt=null,ae=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,v=null,y=null,_=null,E=null,w=null,T=new Lt(0,0,0),A=0,M=!1,b=null,R=null,D=null,I=null,z=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Y=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=Y>=1):Z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=Y>=2);let ut=null,gt={},lt=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),Dt=new _e().fromArray(lt),$=new _e().fromArray(Rt);function ft(V,St,K,j){let xt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(V,ht),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<K;Ut++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(St+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return ht}let Tt={};Tt[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(i.DEPTH_TEST),o.setFunc(Rs),$t(!1),Kt(dh),Mt(i.CULL_FACE),G(Si);function Mt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Vt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Ht(V,St){return u[V]!==St?(i.bindFramebuffer(V,St),u[V]=St,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=St),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=St),!0):!1}function zt(V,St){let K=d,j=!1;if(V){K=f.get(St),K===void 0&&(K=[],f.set(St,K));let xt=V.textures;if(K.length!==xt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Ut=xt.length;ht<Ut;ht++)K[ht]=i.COLOR_ATTACHMENT0+ht;K.length=xt.length,j=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,j=!0);j&&i.drawBuffers(K)}function ce(V){return m!==V?(i.useProgram(V),m=V,!0):!1}let Yt={[Xi]:i.FUNC_ADD,[s0]:i.FUNC_SUBTRACT,[r0]:i.FUNC_REVERSE_SUBTRACT};Yt[o0]=i.MIN,Yt[a0]=i.MAX;let le={[c0]:i.ZERO,[l0]:i.ONE,[h0]:i.SRC_COLOR,[cc]:i.SRC_ALPHA,[x0]:i.SRC_ALPHA_SATURATE,[p0]:i.DST_COLOR,[f0]:i.DST_ALPHA,[u0]:i.ONE_MINUS_SRC_COLOR,[lc]:i.ONE_MINUS_SRC_ALPHA,[m0]:i.ONE_MINUS_DST_COLOR,[d0]:i.ONE_MINUS_DST_ALPHA,[g0]:i.CONSTANT_COLOR,[v0]:i.ONE_MINUS_CONSTANT_COLOR,[_0]:i.CONSTANT_ALPHA,[y0]:i.ONE_MINUS_CONSTANT_ALPHA};function G(V,St,K,j,xt,ht,Ut,jt,ae,he){if(V===Si){g===!0&&(Vt(i.BLEND),g=!1);return}if(g===!1&&(Mt(i.BLEND),g=!0),V!==i0){if(V!==x||he!==M){if((p!==Xi||_!==Xi)&&(i.blendEquation(i.FUNC_ADD),p=Xi,_=Xi),he)switch(V){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFunc(i.ONE,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}v=null,y=null,E=null,w=null,T.set(0,0,0),A=0,x=V,M=he}return}xt=xt||St,ht=ht||K,Ut=Ut||j,(St!==p||xt!==_)&&(i.blendEquationSeparate(Yt[St],Yt[xt]),p=St,_=xt),(K!==v||j!==y||ht!==E||Ut!==w)&&(i.blendFuncSeparate(le[K],le[j],le[ht],le[Ut]),v=K,y=j,E=ht,w=Ut),(jt.equals(T)===!1||ae!==A)&&(i.blendColor(jt.r,jt.g,jt.b,ae),T.copy(jt),A=ae),x=V,M=!1}function me(V,St){V.side===Te?Vt(i.CULL_FACE):Mt(i.CULL_FACE);let K=V.side===nn;St&&(K=!K),$t(K),V.blending===Es&&V.transparent===!1?G(Si):G(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let j=V.stencilWrite;a.setTest(j),j&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),xe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function $t(V){b!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),b=V)}function Kt(V){V!==t0?(Mt(i.CULL_FACE),V!==R&&(V===dh?i.cullFace(i.BACK):V===e0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),R=V}function Pt(V){V!==D&&(X&&i.lineWidth(V),D=V)}function xe(V,St,K){V?(Mt(i.POLYGON_OFFSET_FILL),(I!==St||z!==K)&&(i.polygonOffset(St,K),I=St,z=K)):Vt(i.POLYGON_OFFSET_FILL)}function Ft(V){V?Mt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function U(V){V===void 0&&(V=i.TEXTURE0+W-1),ut!==V&&(i.activeTexture(V),ut=V)}function C(V,St,K){K===void 0&&(ut===null?K=i.TEXTURE0+W-1:K=ut);let j=gt[K];j===void 0&&(j={type:void 0,texture:void 0},gt[K]=j),(j.type!==V||j.texture!==St)&&(ut!==K&&(i.activeTexture(K),ut=K),i.bindTexture(V,St||Tt[V]),j.type=V,j.texture=St)}function q(){let V=gt[ut];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ot(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _t(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ie(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function dt(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function At(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Xt(V){Dt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Dt.copy(V))}function Ct(V){$.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),$.copy(V))}function ee(V,St){let K=c.get(St);K===void 0&&(K=new WeakMap,c.set(St,K));let j=K.get(V);j===void 0&&(j=i.getUniformBlockIndex(St,V.name),K.set(V,j))}function nt(V,St){let j=c.get(St).get(V);l.get(St)!==j&&(i.uniformBlockBinding(St,j,V.__bindingPointIndex),l.set(St,j))}function ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ut=null,gt={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,v=null,y=null,_=null,E=null,w=null,T=new Lt(0,0,0),A=0,M=!1,b=null,R=null,D=null,I=null,z=null,Dt.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:Vt,bindFramebuffer:Ht,drawBuffers:zt,useProgram:ce,setBlending:G,setMaterial:me,setFlipSided:$t,setCullFace:Kt,setLineWidth:Pt,setPolygonOffset:xe,setScissorTest:Ft,activeTexture:U,bindTexture:C,unbindTexture:q,compressedTexImage2D:rt,compressedTexImage3D:ot,texImage2D:At,texImage3D:Gt,updateUBOMapping:ee,uniformBlockBinding:nt,texStorage2D:ie,texStorage3D:dt,texSubImage2D:it,texSubImage3D:Nt,compressedTexSubImage2D:_t,compressedTexSubImage3D:bt,scissor:Xt,viewport:Ct,reset:ne}}function uu(i,t,e,n){let s=Cx(n);switch(e){case Iu:return i*t;case Du:return i*t;case Uu:return i*t*2;case Dl:return i*t/s.components*s.byteLength;case Ul:return i*t/s.components*s.byteLength;case zu:return i*t*2/s.components*s.byteLength;case zl:return i*t*2/s.components*s.byteLength;case Lu:return i*t*3/s.components*s.byteLength;case An:return i*t*4/s.components*s.byteLength;case Nl:return i*t*4/s.components*s.byteLength;case Co:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Io:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:case Sc:return Math.max(i,16)*Math.max(t,8)/4;case yc:case bc:return Math.max(i,8)*Math.max(t,8)/2;case Ec:case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Do:case Hc:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nu:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cx(i){switch(i){case ai:case Ru:return{byteLength:1,components:1};case Mr:case Cu:case ts:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case $i:case Pl:case qn:return{byteLength:4,components:1};case Pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Px(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,C){return d?new OffscreenCanvas(U,C):ko("canvas")}function g(U,C,q){let rt=1,ot=Ft(U);if((ot.width>q||ot.height>q)&&(rt=q/Math.max(ot.width,ot.height)),rt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let it=Math.floor(rt*ot.width),Nt=Math.floor(rt*ot.height);u===void 0&&(u=m(it,Nt));let _t=C?m(it,Nt):u;return _t.width=it,_t.height=Nt,_t.getContext("2d").drawImage(U,0,0,it,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+it+"x"+Nt+")."),_t}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),U;return U}function x(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(U,C,q,rt,ot=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let it=C;if(C===i.RED&&(q===i.FLOAT&&(it=i.R32F),q===i.HALF_FLOAT&&(it=i.R16F),q===i.UNSIGNED_BYTE&&(it=i.R8)),C===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.R8UI),q===i.UNSIGNED_SHORT&&(it=i.R16UI),q===i.UNSIGNED_INT&&(it=i.R32UI),q===i.BYTE&&(it=i.R8I),q===i.SHORT&&(it=i.R16I),q===i.INT&&(it=i.R32I)),C===i.RG&&(q===i.FLOAT&&(it=i.RG32F),q===i.HALF_FLOAT&&(it=i.RG16F),q===i.UNSIGNED_BYTE&&(it=i.RG8)),C===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RG8UI),q===i.UNSIGNED_SHORT&&(it=i.RG16UI),q===i.UNSIGNED_INT&&(it=i.RG32UI),q===i.BYTE&&(it=i.RG8I),q===i.SHORT&&(it=i.RG16I),q===i.INT&&(it=i.RG32I)),C===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RGB8UI),q===i.UNSIGNED_SHORT&&(it=i.RGB16UI),q===i.UNSIGNED_INT&&(it=i.RGB32UI),q===i.BYTE&&(it=i.RGB8I),q===i.SHORT&&(it=i.RGB16I),q===i.INT&&(it=i.RGB32I)),C===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),q===i.UNSIGNED_INT&&(it=i.RGBA32UI),q===i.BYTE&&(it=i.RGBA8I),q===i.SHORT&&(it=i.RGBA16I),q===i.INT&&(it=i.RGBA32I)),C===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),C===i.RGBA){let Nt=ot?ia:ue.getTransfer(rt);q===i.FLOAT&&(it=i.RGBA32F),q===i.HALF_FLOAT&&(it=i.RGBA16F),q===i.UNSIGNED_BYTE&&(it=Nt===ve?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(U,C){let q;return U?C===null||C===$i||C===Is?q=i.DEPTH24_STENCIL8:C===qn?q=i.DEPTH32F_STENCIL8:C===Mr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===$i||C===Is?q=i.DEPTH_COMPONENT24:C===qn?q=i.DEPTH_COMPONENT32F:C===Mr&&(q=i.DEPTH_COMPONENT16),q}function E(U,C){return x(U)===!0||U.isFramebufferTexture&&U.minFilter!==fn&&U.minFilter!==Xn?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function w(U){let C=U.target;C.removeEventListener("dispose",w),A(C),C.isVideoTexture&&h.delete(C)}function T(U){let C=U.target;C.removeEventListener("dispose",T),b(C)}function A(U){let C=n.get(U);if(C.__webglInit===void 0)return;let q=U.source,rt=f.get(q);if(rt){let ot=rt[C.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&M(U),Object.keys(rt).length===0&&f.delete(q)}n.remove(U)}function M(U){let C=n.get(U);i.deleteTexture(C.__webglTexture);let q=U.source,rt=f.get(q);delete rt[C.__cacheKey],o.memory.textures--}function b(U){let C=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(C.__webglFramebuffer[rt]))for(let ot=0;ot<C.__webglFramebuffer[rt].length;ot++)i.deleteFramebuffer(C.__webglFramebuffer[rt][ot]);else i.deleteFramebuffer(C.__webglFramebuffer[rt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[rt])}else{if(Array.isArray(C.__webglFramebuffer))for(let rt=0;rt<C.__webglFramebuffer.length;rt++)i.deleteFramebuffer(C.__webglFramebuffer[rt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let rt=0;rt<C.__webglColorRenderbuffer.length;rt++)C.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[rt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let q=U.textures;for(let rt=0,ot=q.length;rt<ot;rt++){let it=n.get(q[rt]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(q[rt])}n.remove(U)}let R=0;function D(){R=0}function I(){let U=R;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),R+=1,U}function z(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function W(U,C){let q=n.get(U);if(U.isVideoTexture&&Pt(U),U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){let rt=U.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(q,U,C);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+C)}function X(U,C){let q=n.get(U);if(U.version>0&&q.__version!==U.version){$(q,U,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+C)}function Y(U,C){let q=n.get(U);if(U.version>0&&q.__version!==U.version){$(q,U,C);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+C)}function Z(U,C){let q=n.get(U);if(U.version>0&&q.__version!==U.version){ft(q,U,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+C)}let ut={[Yn]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[_c]:i.MIRRORED_REPEAT},gt={[fn]:i.NEAREST,[C0]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[Xn]:i.LINEAR,[Ca]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},lt={[D0]:i.NEVER,[O0]:i.ALWAYS,[U0]:i.LESS,[Fu]:i.LEQUAL,[z0]:i.EQUAL,[k0]:i.GEQUAL,[N0]:i.GREATER,[F0]:i.NOTEQUAL};function Rt(U,C){if(C.type===qn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Xn||C.magFilter===Ca||C.magFilter===Qr||C.magFilter===si||C.minFilter===Xn||C.minFilter===Ca||C.minFilter===Qr||C.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,ut[C.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,ut[C.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,ut[C.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,gt[C.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,gt[C.minFilter]),C.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,lt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===fn||C.minFilter!==Qr&&C.minFilter!==si||C.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Dt(U,C){let q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",w));let rt=C.source,ot=f.get(rt);ot===void 0&&(ot={},f.set(rt,ot));let it=z(C);if(it!==U.__cacheKey){ot[it]===void 0&&(ot[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ot[it].usedTimes++;let Nt=ot[U.__cacheKey];Nt!==void 0&&(ot[U.__cacheKey].usedTimes--,Nt.usedTimes===0&&M(C)),U.__cacheKey=it,U.__webglTexture=ot[it].texture}return q}function $(U,C,q){let rt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(rt=i.TEXTURE_3D);let ot=Dt(U,C),it=C.source;e.bindTexture(rt,U.__webglTexture,i.TEXTURE0+q);let Nt=n.get(it);if(it.version!==Nt.__version||ot===!0){e.activeTexture(i.TEXTURE0+q);let _t=ue.getPrimaries(ue.workingColorSpace),bt=C.colorSpace===bi?null:ue.getPrimaries(C.colorSpace),ie=C.colorSpace===bi||_t===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let dt=g(C.image,!1,s.maxTextureSize);dt=xe(C,dt);let At=r.convert(C.format,C.colorSpace),Gt=r.convert(C.type),Xt=y(C.internalFormat,At,Gt,C.colorSpace,C.isVideoTexture);Rt(rt,C);let Ct,ee=C.mipmaps,nt=C.isVideoTexture!==!0,ne=Nt.__version===void 0||ot===!0,V=it.dataReady,St=E(C,dt);if(C.isDepthTexture)Xt=_(C.format===Ls,C.type),ne&&(nt?e.texStorage2D(i.TEXTURE_2D,1,Xt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Xt,dt.width,dt.height,0,At,Gt,null));else if(C.isDataTexture)if(ee.length>0){nt&&ne&&e.texStorage2D(i.TEXTURE_2D,St,Xt,ee[0].width,ee[0].height);for(let K=0,j=ee.length;K<j;K++)Ct=ee[K],nt?V&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Ct.width,Ct.height,At,Gt,Ct.data):e.texImage2D(i.TEXTURE_2D,K,Xt,Ct.width,Ct.height,0,At,Gt,Ct.data);C.generateMipmaps=!1}else nt?(ne&&e.texStorage2D(i.TEXTURE_2D,St,Xt,dt.width,dt.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,At,Gt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,Xt,dt.width,dt.height,0,At,Gt,dt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){nt&&ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Xt,ee[0].width,ee[0].height,dt.depth);for(let K=0,j=ee.length;K<j;K++)if(Ct=ee[K],C.format!==An)if(At!==null)if(nt){if(V)if(C.layerUpdates.size>0){let xt=uu(Ct.width,Ct.height,C.format,C.type);for(let ht of C.layerUpdates){let Ut=Ct.data.subarray(ht*xt/Ct.data.BYTES_PER_ELEMENT,(ht+1)*xt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,ht,Ct.width,Ct.height,1,At,Ut)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ct.width,Ct.height,dt.depth,At,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Xt,Ct.width,Ct.height,dt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ct.width,Ct.height,dt.depth,At,Gt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Xt,Ct.width,Ct.height,dt.depth,0,At,Gt,Ct.data)}else{nt&&ne&&e.texStorage2D(i.TEXTURE_2D,St,Xt,ee[0].width,ee[0].height);for(let K=0,j=ee.length;K<j;K++)Ct=ee[K],C.format!==An?At!==null?nt?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Ct.width,Ct.height,At,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Xt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?V&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Ct.width,Ct.height,At,Gt,Ct.data):e.texImage2D(i.TEXTURE_2D,K,Xt,Ct.width,Ct.height,0,At,Gt,Ct.data)}else if(C.isDataArrayTexture)if(nt){if(ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Xt,dt.width,dt.height,dt.depth),V)if(C.layerUpdates.size>0){let K=uu(dt.width,dt.height,C.format,C.type);for(let j of C.layerUpdates){let xt=dt.data.subarray(j*K/dt.data.BYTES_PER_ELEMENT,(j+1)*K/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,dt.width,dt.height,1,At,Gt,xt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,At,Gt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,dt.width,dt.height,dt.depth,0,At,Gt,dt.data);else if(C.isData3DTexture)nt?(ne&&e.texStorage3D(i.TEXTURE_3D,St,Xt,dt.width,dt.height,dt.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,At,Gt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,dt.width,dt.height,dt.depth,0,At,Gt,dt.data);else if(C.isFramebufferTexture){if(ne)if(nt)e.texStorage2D(i.TEXTURE_2D,St,Xt,dt.width,dt.height);else{let K=dt.width,j=dt.height;for(let xt=0;xt<St;xt++)e.texImage2D(i.TEXTURE_2D,xt,Xt,K,j,0,At,Gt,null),K>>=1,j>>=1}}else if(ee.length>0){if(nt&&ne){let K=Ft(ee[0]);e.texStorage2D(i.TEXTURE_2D,St,Xt,K.width,K.height)}for(let K=0,j=ee.length;K<j;K++)Ct=ee[K],nt?V&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,At,Gt,Ct):e.texImage2D(i.TEXTURE_2D,K,Xt,At,Gt,Ct);C.generateMipmaps=!1}else if(nt){if(ne){let K=Ft(dt);e.texStorage2D(i.TEXTURE_2D,St,Xt,K.width,K.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Gt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Xt,At,Gt,dt);x(C)&&p(rt),Nt.__version=it.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function ft(U,C,q){if(C.image.length!==6)return;let rt=Dt(U,C),ot=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+q);let it=n.get(ot);if(ot.version!==it.__version||rt===!0){e.activeTexture(i.TEXTURE0+q);let Nt=ue.getPrimaries(ue.workingColorSpace),_t=C.colorSpace===bi?null:ue.getPrimaries(C.colorSpace),bt=C.colorSpace===bi||Nt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let ie=C.isCompressedTexture||C.image[0].isCompressedTexture,dt=C.image[0]&&C.image[0].isDataTexture,At=[];for(let j=0;j<6;j++)!ie&&!dt?At[j]=g(C.image[j],!0,s.maxCubemapSize):At[j]=dt?C.image[j].image:C.image[j],At[j]=xe(C,At[j]);let Gt=At[0],Xt=r.convert(C.format,C.colorSpace),Ct=r.convert(C.type),ee=y(C.internalFormat,Xt,Ct,C.colorSpace),nt=C.isVideoTexture!==!0,ne=it.__version===void 0||rt===!0,V=ot.dataReady,St=E(C,Gt);Rt(i.TEXTURE_CUBE_MAP,C);let K;if(ie){nt&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,ee,Gt.width,Gt.height);for(let j=0;j<6;j++){K=At[j].mipmaps;for(let xt=0;xt<K.length;xt++){let ht=K[xt];C.format!==An?Xt!==null?nt?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt,0,0,ht.width,ht.height,Xt,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt,ee,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt,0,0,ht.width,ht.height,Xt,Ct,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt,ee,ht.width,ht.height,0,Xt,Ct,ht.data)}}}else{if(K=C.mipmaps,nt&&ne){K.length>0&&St++;let j=Ft(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,ee,j.width,j.height)}for(let j=0;j<6;j++)if(dt){nt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,At[j].width,At[j].height,Xt,Ct,At[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ee,At[j].width,At[j].height,0,Xt,Ct,At[j].data);for(let xt=0;xt<K.length;xt++){let Ut=K[xt].image[j].image;nt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt+1,0,0,Ut.width,Ut.height,Xt,Ct,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt+1,ee,Ut.width,Ut.height,0,Xt,Ct,Ut.data)}}else{nt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Xt,Ct,At[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ee,Xt,Ct,At[j]);for(let xt=0;xt<K.length;xt++){let ht=K[xt];nt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt+1,0,0,Xt,Ct,ht.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,xt+1,ee,Xt,Ct,ht.image[j])}}}x(C)&&p(i.TEXTURE_CUBE_MAP),it.__version=ot.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Tt(U,C,q,rt,ot,it){let Nt=r.convert(q.format,q.colorSpace),_t=r.convert(q.type),bt=y(q.internalFormat,Nt,_t,q.colorSpace),ie=n.get(C),dt=n.get(q);if(dt.__renderTarget=C,!ie.__hasExternalTextures){let At=Math.max(1,C.width>>it),Gt=Math.max(1,C.height>>it);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,it,bt,At,Gt,C.depth,0,Nt,_t,null):e.texImage2D(ot,it,bt,At,Gt,0,Nt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),Kt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,ot,dt.__webglTexture,0,$t(C)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,ot,dt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(U,C,q){if(i.bindRenderbuffer(i.RENDERBUFFER,U),C.depthBuffer){let rt=C.depthTexture,ot=rt&&rt.isDepthTexture?rt.type:null,it=_(C.stencilBuffer,ot),Nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=$t(C);Kt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,it,C.width,C.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,it,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,it,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,U)}else{let rt=C.textures;for(let ot=0;ot<rt.length;ot++){let it=rt[ot],Nt=r.convert(it.format,it.colorSpace),_t=r.convert(it.type),bt=y(it.internalFormat,Nt,_t,it.colorSpace),ie=$t(C);q&&Kt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,bt,C.width,C.height):Kt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,bt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,bt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Vt(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(C.depthTexture);rt.__renderTarget=C,(!rt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),W(C.depthTexture,0);let ot=rt.__webglTexture,it=$t(C);if(C.depthTexture.format===ws)Kt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(C.depthTexture.format===Ls)Kt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Ht(U){let C=n.get(U),q=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let rt=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),rt){let ot=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,rt.removeEventListener("dispose",ot)};rt.addEventListener("dispose",ot),C.__depthDisposeCallback=ot}C.__boundDepthTexture=rt}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Vt(C.__webglFramebuffer,U)}else if(q){C.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[rt]),C.__webglDepthbuffer[rt]===void 0)C.__webglDepthbuffer[rt]=i.createRenderbuffer(),Mt(C.__webglDepthbuffer[rt],U,!1);else{let ot=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=C.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Mt(C.__webglDepthbuffer,U,!1);else{let rt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(U,C,q){let rt=n.get(U);C!==void 0&&Tt(rt.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Ht(U)}function ce(U){let C=U.texture,q=n.get(U),rt=n.get(C);U.addEventListener("dispose",T);let ot=U.textures,it=U.isWebGLCubeRenderTarget===!0,Nt=ot.length>1;if(Nt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=C.version,o.memory.textures++),it){q.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer[_t]=[];for(let bt=0;bt<C.mipmaps.length;bt++)q.__webglFramebuffer[_t][bt]=i.createFramebuffer()}else q.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer=[];for(let _t=0;_t<C.mipmaps.length;_t++)q.__webglFramebuffer[_t]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let _t=0,bt=ot.length;_t<bt;_t++){let ie=n.get(ot[_t]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Kt(U)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let _t=0;_t<ot.length;_t++){let bt=ot[_t];q.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[_t]);let ie=r.convert(bt.format,bt.colorSpace),dt=r.convert(bt.type),At=y(bt.internalFormat,ie,dt,bt.colorSpace,U.isXRRenderTarget===!0),Gt=$t(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,At,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,q.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,C);for(let _t=0;_t<6;_t++)if(C.mipmaps&&C.mipmaps.length>0)for(let bt=0;bt<C.mipmaps.length;bt++)Tt(q.__webglFramebuffer[_t][bt],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,bt);else Tt(q.__webglFramebuffer[_t],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);x(C)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let _t=0,bt=ot.length;_t<bt;_t++){let ie=ot[_t],dt=n.get(ie);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),Rt(i.TEXTURE_2D,ie),Tt(q.__webglFramebuffer,U,ie,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,0),x(ie)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(_t=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,rt.__webglTexture),Rt(_t,C),C.mipmaps&&C.mipmaps.length>0)for(let bt=0;bt<C.mipmaps.length;bt++)Tt(q.__webglFramebuffer[bt],U,C,i.COLOR_ATTACHMENT0,_t,bt);else Tt(q.__webglFramebuffer,U,C,i.COLOR_ATTACHMENT0,_t,0);x(C)&&p(_t),e.unbindTexture()}U.depthBuffer&&Ht(U)}function Yt(U){let C=U.textures;for(let q=0,rt=C.length;q<rt;q++){let ot=C[q];if(x(ot)){let it=v(U),Nt=n.get(ot).__webglTexture;e.bindTexture(it,Nt),p(it),e.unbindTexture()}}}let le=[],G=[];function me(U){if(U.samples>0){if(Kt(U)===!1){let C=U.textures,q=U.width,rt=U.height,ot=i.COLOR_BUFFER_BIT,it=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(U),_t=C.length>1;if(_t)for(let bt=0;bt<C.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let bt=0;bt<C.length;bt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[bt]);let ie=n.get(C[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,q,rt,0,0,q,rt,ot,i.NEAREST),l===!0&&(le.length=0,G.length=0,le.push(i.COLOR_ATTACHMENT0+bt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(le.push(it),G.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let bt=0;bt<C.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[bt]);let ie=n.get(C[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,ie,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let C=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function $t(U){return Math.min(s.maxSamples,U.samples)}function Kt(U){let C=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Pt(U){let C=o.render.frame;h.get(U)!==C&&(h.set(U,C),U.update())}function xe(U,C){let q=U.colorSpace,rt=U.format,ot=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||q!==Os&&q!==bi&&(ue.getTransfer(q)===ve?(rt!==An||ot!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),C}function Ft(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=Y,this.setTextureCube=Z,this.rebindTextures=zt,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Kt}function Ix(i,t){function e(n,s=bi){let r,o=ue.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ru)return i.BYTE;if(n===Cu)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===ts)return i.HALF_FLOAT;if(n===Iu)return i.ALPHA;if(n===Lu)return i.RGB;if(n===An)return i.RGBA;if(n===Du)return i.LUMINANCE;if(n===Uu)return i.LUMINANCE_ALPHA;if(n===ws)return i.DEPTH_COMPONENT;if(n===Ls)return i.DEPTH_STENCIL;if(n===Dl)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===zu)return i.RG;if(n===zl)return i.RG_INTEGER;if(n===Nl)return i.RGBA_INTEGER;if(n===Co||n===Po||n===Io||n===Lo)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yc||n===Mc||n===bc||n===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===wc||n===Tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ec||n===wc)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Uc||n===zc||n===Nc||n===Fc||n===kc||n===Oc||n===Bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ac)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ic)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Do||n===Hc||n===Vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Do)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nu||n===Gc||n===Wc||n===Xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Do)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ol=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},re=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lx={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),p=this._getHandJoint(c,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ux=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,al=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new sn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Zn({vertexShader:Dx,fragmentShader:Ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new mt(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cl=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,g=new al,x=e.getContextAttributes(),p=null,v=null,y=[],_=[],E=new te,w=null,T=new We;T.viewport=new _e;let A=new We;A.viewport=new _e;let M=[T,A],b=new ol,R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ft=y[$];return ft===void 0&&(ft=new yr,y[$]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function($){let ft=y[$];return ft===void 0&&(ft=new yr,y[$]=ft),ft.getGripSpace()},this.getHand=function($){let ft=y[$];return ft===void 0&&(ft=new yr,y[$]=ft),ft.getHandSpace()};function I($){let ft=_.indexOf($.inputSource);if(ft===-1)return;let Tt=y[ft];Tt!==void 0&&(Tt.update($.inputSource,$.frame,c||o),Tt.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",W);for(let $=0;$<y.length;$++){let ft=_[$];ft!==null&&(_[$]=null,y[$].disconnect(ft))}R=null,D=null,g.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,v=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",z),s.addEventListener("inputsourceschange",W),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let ft={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Rn(d.framebufferWidth,d.framebufferHeight,{format:An,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let ft=null,Tt=null,Mt=null;x.depth&&(Mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=x.stencil?Ls:ws,Tt=x.stencil?Is:$i);let Vt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Vt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Rn(f.textureWidth,f.textureHeight,{format:An,type:ai,depthTexture:new Yo(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W($){for(let ft=0;ft<$.removed.length;ft++){let Tt=$.removed[ft],Mt=_.indexOf(Tt);Mt>=0&&(_[Mt]=null,y[Mt].disconnect(Tt))}for(let ft=0;ft<$.added.length;ft++){let Tt=$.added[ft],Mt=_.indexOf(Tt);if(Mt===-1){for(let Ht=0;Ht<y.length;Ht++)if(Ht>=_.length){_.push(Tt),Mt=Ht;break}else if(_[Ht]===null){_[Ht]=Tt,Mt=Ht;break}if(Mt===-1)break}let Vt=y[Mt];Vt&&Vt.connect(Tt)}}let X=new H,Y=new H;function Z($,ft,Tt){X.setFromMatrixPosition(ft.matrixWorld),Y.setFromMatrixPosition(Tt.matrixWorld);let Mt=X.distanceTo(Y),Vt=ft.projectionMatrix.elements,Ht=Tt.projectionMatrix.elements,zt=Vt[14]/(Vt[10]-1),ce=Vt[14]/(Vt[10]+1),Yt=(Vt[9]+1)/Vt[5],le=(Vt[9]-1)/Vt[5],G=(Vt[8]-1)/Vt[0],me=(Ht[8]+1)/Ht[0],$t=zt*G,Kt=zt*me,Pt=Mt/(-G+me),xe=Pt*-G;if(ft.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(xe),$.translateZ(Pt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Vt[10]===-1)$.projectionMatrix.copy(ft.projectionMatrix),$.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{let Ft=zt+Pt,U=ce+Pt,C=$t-xe,q=Kt+(Mt-xe),rt=Yt*ce/U*Ft,ot=le*ce/U*Ft;$.projectionMatrix.makePerspective(C,q,rt,ot,Ft,U),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ut($,ft){ft===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ft.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ft=$.near,Tt=$.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(Tt=g.depthFar)),b.near=A.near=T.near=ft,b.far=A.far=T.far=Tt,(R!==b.near||D!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,D=b.far),T.layers.mask=$.layers.mask|2,A.layers.mask=$.layers.mask|4,b.layers.mask=T.layers.mask|A.layers.mask;let Mt=$.parent,Vt=b.cameras;ut(b,Mt);for(let Ht=0;Ht<Vt.length;Ht++)ut(Vt[Ht],Mt);Vt.length===2?Z(b,T,A):b.projectionMatrix.copy(T.projectionMatrix),gt($,b,Mt)};function gt($,ft,Tt){Tt===null?$.matrix.copy(ft.matrixWorld):($.matrix.copy(Tt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ft.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ft.projectionMatrix),$.projectionMatrixInverse.copy(ft.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Fo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let lt=null;function Rt($,ft){if(h=ft.getViewerPose(c||o),m=ft,h!==null){let Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Mt=!1;Tt.length!==b.cameras.length&&(b.cameras.length=0,Mt=!0);for(let Ht=0;Ht<Tt.length;Ht++){let zt=Tt[Ht],ce=null;if(d!==null)ce=d.getViewport(zt);else{let le=u.getViewSubImage(f,zt);ce=le.viewport,Ht===0&&(t.setRenderTargetTextures(v,le.colorTexture,f.ignoreDepthValues?void 0:le.depthStencilTexture),t.setRenderTarget(v))}let Yt=M[Ht];Yt===void 0&&(Yt=new We,Yt.layers.enable(Ht),Yt.viewport=new _e,M[Ht]=Yt),Yt.matrix.fromArray(zt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(zt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ce.x,ce.y,ce.width,ce.height),Ht===0&&(b.matrix.copy(Yt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Mt===!0&&b.cameras.push(Yt)}let Vt=s.enabledFeatures;if(Vt&&Vt.includes("depth-sensing")){let Ht=u.getDepthInformation(Tt[0]);Ht&&Ht.isValid&&Ht.texture&&g.init(t,Ht,s.renderState)}}for(let Tt=0;Tt<y.length;Tt++){let Mt=_[Tt],Vt=y[Tt];Mt!==null&&Vt!==void 0&&Vt.update(Mt,ft,c||o)}lt&&lt($,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),m=null}let Dt=new Hu;Dt.setAnimationLoop(Rt),this.setAnimationLoop=function($){lt=$},this.dispose=function(){}}},Gi=new He,zx=new yt;function Nx(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Bu(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,_)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,v,y):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===nn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===nn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,_=v.envMapRotation;y&&(x.envMap.value=y,Gi.copy(_),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),x.envMapRotation.value.setFromMatrix4(zx.makeRotationFromEuler(Gi)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,v,y){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*v,x.scale.value=y*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,v){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let v=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(m(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",x));let E=y.program;n.updateUBOMapping(v,E);let w=t.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function h(v){let y=u();v.__bindingPointIndex=y;let _=i.createBuffer(),E=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,T=_.length;w<T;w++){let A=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,b=A.length;M<b;M++){let R=A[M];if(d(R,w,M,E)===!0){let D=R.__offset,I=Array.isArray(R.value)?R.value:[R.value],z=0;for(let W=0;W<I.length;W++){let X=I[W],Y=g(X);typeof X=="number"||typeof X=="boolean"?(R.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,D+z,R.__data)):X.isMatrix3?(R.__data[0]=X.elements[0],R.__data[1]=X.elements[1],R.__data[2]=X.elements[2],R.__data[3]=0,R.__data[4]=X.elements[3],R.__data[5]=X.elements[4],R.__data[6]=X.elements[5],R.__data[7]=0,R.__data[8]=X.elements[6],R.__data[9]=X.elements[7],R.__data[10]=X.elements[8],R.__data[11]=0):(X.toArray(R.__data,z),z+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,_,E){let w=v.value,T=y+"_"+_;if(E[T]===void 0)return typeof w=="number"||typeof w=="boolean"?E[T]=w:E[T]=w.clone(),!0;{let A=E[T];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return E[T]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function m(v){let y=v.uniforms,_=0,E=16;for(let T=0,A=y.length;T<A;T++){let M=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,R=M.length;b<R;b++){let D=M[b],I=Array.isArray(D.value)?D.value:[D.value];for(let z=0,W=I.length;z<W;z++){let X=I[z],Y=g(X),Z=_%E,ut=Z%Y.boundary,gt=Z+ut;_+=ut,gt!==0&&E-gt<Y.storage&&(_+=E-gt),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=Y.storage}}}let w=_%E;return w>0&&(_+=E-w),v.__size=_,v.__cache={},this}function g(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function x(v){let y=v.target;y.removeEventListener("dispose",x);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Zo=class{constructor(t={}){let{canvas:e=H0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=de,this.toneMapping=Ei,this.toneMappingExposure=1;let _=this,E=!1,w=0,T=0,A=null,M=-1,b=null,R=new _e,D=new _e,I=null,z=new Lt(0),W=0,X=e.width,Y=e.height,Z=1,ut=null,gt=null,lt=new _e(0,0,X,Y),Rt=new _e(0,0,X,Y),Dt=!1,$=new Sr,ft=!1,Tt=!1,Mt=new yt,Vt=new yt,Ht=new H,zt=new _e,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function le(){return A===null?Z:1}let G=n;function me(S,L){return e.getContext(S,L)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Al}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),G===null){let L="webgl2";if(G=me(L,S),G===null)throw me(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let $t,Kt,Pt,xe,Ft,U,C,q,rt,ot,it,Nt,_t,bt,ie,dt,At,Gt,Xt,Ct,ee,nt,ne,V;function St(){$t=new Qm(G),$t.init(),nt=new Ix(G,$t),Kt=new Ym(G,$t,t,nt),Pt=new Rx(G,$t),Kt.reverseDepthBuffer&&f&&Pt.buffers.depth.setReversed(!0),xe=new n1(G),Ft=new mx,U=new Px(G,$t,Pt,Ft,Kt,nt,xe),C=new $m(_),q=new jm(_),rt=new ld(G),ne=new Xm(G,rt),ot=new t1(G,rt,xe,ne),it=new s1(G,ot,rt,xe),Xt=new i1(G,Kt,U),dt=new Zm(Ft),Nt=new px(_,C,q,$t,Kt,ne,dt),_t=new Nx(_,Ft),bt=new gx,ie=new Sx($t),Gt=new Wm(_,C,q,Pt,it,d,l),At=new Tx(_,it,Kt),V=new Fx(G,xe,Kt,Pt),Ct=new qm(G,$t,xe),ee=new e1(G,$t,xe),xe.programs=Nt.programs,_.capabilities=Kt,_.extensions=$t,_.properties=Ft,_.renderLists=bt,_.shadowMap=At,_.state=Pt,_.info=xe}St();let K=new cl(_,G);this.xr=K,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let S=$t.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=$t.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(S){S!==void 0&&(Z=S,this.setSize(X,Y,!1))},this.getSize=function(S){return S.set(X,Y)},this.setSize=function(S,L,F=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=S,Y=L,e.width=Math.floor(S*Z),e.height=Math.floor(L*Z),F===!0&&(e.style.width=S+"px",e.style.height=L+"px"),this.setViewport(0,0,S,L)},this.getDrawingBufferSize=function(S){return S.set(X*Z,Y*Z).floor()},this.setDrawingBufferSize=function(S,L,F){X=S,Y=L,Z=F,e.width=Math.floor(S*F),e.height=Math.floor(L*F),this.setViewport(0,0,S,L)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(lt)},this.setViewport=function(S,L,F,O){S.isVector4?lt.set(S.x,S.y,S.z,S.w):lt.set(S,L,F,O),Pt.viewport(R.copy(lt).multiplyScalar(Z).round())},this.getScissor=function(S){return S.copy(Rt)},this.setScissor=function(S,L,F,O){S.isVector4?Rt.set(S.x,S.y,S.z,S.w):Rt.set(S,L,F,O),Pt.scissor(D.copy(Rt).multiplyScalar(Z).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(S){Pt.setScissorTest(Dt=S)},this.setOpaqueSort=function(S){ut=S},this.setTransparentSort=function(S){gt=S},this.getClearColor=function(S){return S.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(S=!0,L=!0,F=!0){let O=0;if(S){let N=!1;if(A!==null){let Q=A.texture.format;N=Q===Nl||Q===zl||Q===Ul}if(N){let Q=A.texture.type,st=Q===ai||Q===$i||Q===Mr||Q===Is||Q===Il||Q===Ll,at=Gt.getClearColor(),pt=Gt.getClearAlpha(),Et=at.r,vt=at.g,ct=at.b;st?(m[0]=Et,m[1]=vt,m[2]=ct,m[3]=pt,G.clearBufferuiv(G.COLOR,0,m)):(g[0]=Et,g[1]=vt,g[2]=ct,g[3]=pt,G.clearBufferiv(G.COLOR,0,g))}else O|=G.COLOR_BUFFER_BIT}L&&(O|=G.DEPTH_BUFFER_BIT),F&&(O|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),bt.dispose(),ie.dispose(),Ft.dispose(),C.dispose(),q.dispose(),it.dispose(),ne.dispose(),V.dispose(),Nt.dispose(),K.dispose(),K.removeEventListener("sessionstart",ir),K.removeEventListener("sessionend",sr),Vn.stop()};function j(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let S=xe.autoReset,L=At.enabled,F=At.autoUpdate,O=At.needsUpdate,N=At.type;St(),xe.autoReset=S,At.enabled=L,At.autoUpdate=F,At.needsUpdate=O,At.type=N}function ht(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ut(S){let L=S.target;L.removeEventListener("dispose",Ut),jt(L)}function jt(S){ae(S),Ft.remove(S)}function ae(S){let L=Ft.get(S).programs;L!==void 0&&(L.forEach(function(F){Nt.releaseProgram(F)}),S.isShaderMaterial&&Nt.releaseShaderCache(S))}this.renderBufferDirect=function(S,L,F,O,N,Q){L===null&&(L=ce);let st=N.isMesh&&N.matrixWorld.determinant()<0,at=B(S,L,F,O,N);Pt.setMaterial(O,st);let pt=F.index,Et=1;if(O.wireframe===!0){if(pt=ot.getWireframeAttribute(F),pt===void 0)return;Et=2}let vt=F.drawRange,ct=F.attributes.position,Wt=vt.start*Et,Zt=(vt.start+vt.count)*Et;Q!==null&&(Wt=Math.max(Wt,Q.start*Et),Zt=Math.min(Zt,(Q.start+Q.count)*Et)),pt!==null?(Wt=Math.max(Wt,0),Zt=Math.min(Zt,pt.count)):ct!=null&&(Wt=Math.max(Wt,0),Zt=Math.min(Zt,ct.count));let se=Zt-Wt;if(se<0||se===1/0)return;ne.setup(N,O,at,F,pt);let Ot,qt=Ct;if(pt!==null&&(Ot=rt.get(pt),qt=ee,qt.setIndex(Ot)),N.isMesh)O.wireframe===!0?(Pt.setLineWidth(O.wireframeLinewidth*le()),qt.setMode(G.LINES)):qt.setMode(G.TRIANGLES);else if(N.isLine){let It=O.linewidth;It===void 0&&(It=1),Pt.setLineWidth(It*le()),N.isLineSegments?qt.setMode(G.LINES):N.isLineLoop?qt.setMode(G.LINE_LOOP):qt.setMode(G.LINE_STRIP)}else N.isPoints?qt.setMode(G.POINTS):N.isSprite&&qt.setMode(G.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)qt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))qt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let It=N._multiDrawStarts,bn=N._multiDrawCounts,ge=N._multiDrawCount,Sn=pt?rt.get(pt).bytesPerElement:1,os=Ft.get(O).currentProgram.getUniforms();for(let ln=0;ln<ge;ln++)os.setValue(G,"_gl_DrawID",ln),qt.render(It[ln]/Sn,bn[ln])}else if(N.isInstancedMesh)qt.renderInstances(Wt,se,N.count);else if(F.isInstancedBufferGeometry){let It=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,bn=Math.min(F.instanceCount,It);qt.renderInstances(Wt,se,bn)}else qt.render(Wt,se)};function he(S,L,F){S.transparent===!0&&S.side===Te&&S.forceSinglePass===!1?(S.side=nn,S.needsUpdate=!0,or(S,L,F),S.side=wi,S.needsUpdate=!0,or(S,L,F),S.side=Te):or(S,L,F)}this.compile=function(S,L,F=null){F===null&&(F=S),p=ie.get(F),p.init(L),y.push(p),F.traverseVisible(function(N){N.isLight&&N.layers.test(L.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),S!==F&&S.traverseVisible(function(N){N.isLight&&N.layers.test(L.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let O=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let Q=N.material;if(Q)if(Array.isArray(Q))for(let st=0;st<Q.length;st++){let at=Q[st];he(at,F,N),O.add(at)}else he(Q,F,N),O.add(Q)}),y.pop(),p=null,O},this.compileAsync=function(S,L,F=null){let O=this.compile(S,L,F);return new Promise(N=>{function Q(){if(O.forEach(function(st){Ft.get(st).currentProgram.isReady()&&O.delete(st)}),O.size===0){N(S);return}setTimeout(Q,10)}$t.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Qe=null;function Mn(S){Qe&&Qe(S)}function ir(){Vn.stop()}function sr(){Vn.start()}let Vn=new Hu;Vn.setAnimationLoop(Mn),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(S){Qe=S,K.setAnimationLoop(S),S===null?Vn.stop():Vn.start()},K.addEventListener("sessionstart",ir),K.addEventListener("sessionend",sr),this.render=function(S,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(L),L=K.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,L,A),p=ie.get(S,y.length),p.init(L),y.push(p),Vt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),$.setFromProjectionMatrix(Vt),Tt=this.localClippingEnabled,ft=dt.init(this.clippingPlanes,Tt),x=bt.get(S,v.length),x.init(),v.push(x),K.enabled===!0&&K.isPresenting===!0){let Q=_.xr.getDepthSensingMesh();Q!==null&&di(Q,L,-1/0,_.sortObjects)}di(S,L,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(ut,gt),Yt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Yt&&Gt.addToRenderList(x,S),this.info.render.frame++,ft===!0&&dt.beginShadows();let F=p.state.shadowsArray;At.render(F,S,L),ft===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let O=x.opaque,N=x.transmissive;if(p.setupLights(),L.isArrayCamera){let Q=L.cameras;if(N.length>0)for(let st=0,at=Q.length;st<at;st++){let pt=Q[st];jr(O,N,S,pt)}Yt&&Gt.render(S);for(let st=0,at=Q.length;st<at;st++){let pt=Q[st];Kr(x,S,pt,pt.viewport)}}else N.length>0&&jr(O,N,S,L),Yt&&Gt.render(S),Kr(x,S,L);A!==null&&(U.updateMultisampleRenderTarget(A),U.updateRenderTargetMipmap(A)),S.isScene===!0&&S.onAfterRender(_,S,L),ne.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],ft===!0&&dt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?x=v[v.length-1]:x=null};function di(S,L,F,O){if(S.visible===!1)return;if(S.layers.test(L.layers)){if(S.isGroup)F=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(L);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||$.intersectsSprite(S)){O&&zt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Vt);let st=it.update(S),at=S.material;at.visible&&x.push(S,st,at,F,zt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||$.intersectsObject(S))){let st=it.update(S),at=S.material;if(O&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),zt.copy(S.boundingSphere.center)):(st.boundingSphere===null&&st.computeBoundingSphere(),zt.copy(st.boundingSphere.center)),zt.applyMatrix4(S.matrixWorld).applyMatrix4(Vt)),Array.isArray(at)){let pt=st.groups;for(let Et=0,vt=pt.length;Et<vt;Et++){let ct=pt[Et],Wt=at[ct.materialIndex];Wt&&Wt.visible&&x.push(S,st,Wt,F,zt.z,ct)}}else at.visible&&x.push(S,st,at,F,zt.z,null)}}let Q=S.children;for(let st=0,at=Q.length;st<at;st++)di(Q[st],L,F,O)}function Kr(S,L,F,O){let N=S.opaque,Q=S.transmissive,st=S.transparent;p.setupLightsView(F),ft===!0&&dt.setGlobalState(_.clippingPlanes,F),O&&Pt.viewport(R.copy(O)),N.length>0&&rs(N,L,F),Q.length>0&&rs(Q,L,F),st.length>0&&rs(st,L,F),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function jr(S,L,F,O){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[O.id]===void 0&&(p.state.transmissionRenderTarget[O.id]=new Rn(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?ts:ai,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let Q=p.state.transmissionRenderTarget[O.id],st=O.viewport||R;Q.setSize(st.z,st.w);let at=_.getRenderTarget();_.setRenderTarget(Q),_.getClearColor(z),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),Yt&&Gt.render(F);let pt=_.toneMapping;_.toneMapping=Ei;let Et=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),p.setupLightsView(O),ft===!0&&dt.setGlobalState(_.clippingPlanes,O),rs(S,F,O),U.updateMultisampleRenderTarget(Q),U.updateRenderTargetMipmap(Q),$t.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let ct=0,Wt=L.length;ct<Wt;ct++){let Zt=L[ct],se=Zt.object,Ot=Zt.geometry,qt=Zt.material,It=Zt.group;if(qt.side===Te&&se.layers.test(O.layers)){let bn=qt.side;qt.side=nn,qt.needsUpdate=!0,rr(se,F,O,Ot,qt,It),qt.side=bn,qt.needsUpdate=!0,vt=!0}}vt===!0&&(U.updateMultisampleRenderTarget(Q),U.updateRenderTargetMipmap(Q))}_.setRenderTarget(at),_.setClearColor(z,W),Et!==void 0&&(O.viewport=Et),_.toneMapping=pt}function rs(S,L,F){let O=L.isScene===!0?L.overrideMaterial:null;for(let N=0,Q=S.length;N<Q;N++){let st=S[N],at=st.object,pt=st.geometry,Et=O===null?st.material:O,vt=st.group;at.layers.test(F.layers)&&rr(at,L,F,pt,Et,vt)}}function rr(S,L,F,O,N,Q){S.onBeforeRender(_,L,F,O,N,Q),S.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(_,L,F,O,S,Q),N.transparent===!0&&N.side===Te&&N.forceSinglePass===!1?(N.side=nn,N.needsUpdate=!0,_.renderBufferDirect(F,L,O,N,S,Q),N.side=wi,N.needsUpdate=!0,_.renderBufferDirect(F,L,O,N,S,Q),N.side=Te):_.renderBufferDirect(F,L,O,N,S,Q),S.onAfterRender(_,L,F,O,N,Q)}function or(S,L,F){L.isScene!==!0&&(L=ce);let O=Ft.get(S),N=p.state.lights,Q=p.state.shadowsArray,st=N.state.version,at=Nt.getParameters(S,N.state,Q,L,F),pt=Nt.getProgramCacheKey(at),Et=O.programs;O.environment=S.isMeshStandardMaterial?L.environment:null,O.fog=L.fog,O.envMap=(S.isMeshStandardMaterial?q:C).get(S.envMap||O.environment),O.envMapRotation=O.environment!==null&&S.envMap===null?L.environmentRotation:S.envMapRotation,Et===void 0&&(S.addEventListener("dispose",Ut),Et=new Map,O.programs=Et);let vt=Et.get(pt);if(vt!==void 0){if(O.currentProgram===vt&&O.lightsStateVersion===st)return k(S,at),vt}else at.uniforms=Nt.getUniforms(S),S.onBeforeCompile(at,_),vt=Nt.acquireProgram(at,pt),Et.set(pt,vt),O.uniforms=at.uniforms;let ct=O.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ct.clippingPlanes=dt.uniform),k(S,at),O.needsLights=J(S),O.lightsStateVersion=st,O.needsLights&&(ct.ambientLightColor.value=N.state.ambient,ct.lightProbe.value=N.state.probe,ct.directionalLights.value=N.state.directional,ct.directionalLightShadows.value=N.state.directionalShadow,ct.spotLights.value=N.state.spot,ct.spotLightShadows.value=N.state.spotShadow,ct.rectAreaLights.value=N.state.rectArea,ct.ltc_1.value=N.state.rectAreaLTC1,ct.ltc_2.value=N.state.rectAreaLTC2,ct.pointLights.value=N.state.point,ct.pointLightShadows.value=N.state.pointShadow,ct.hemisphereLights.value=N.state.hemi,ct.directionalShadowMap.value=N.state.directionalShadowMap,ct.directionalShadowMatrix.value=N.state.directionalShadowMatrix,ct.spotShadowMap.value=N.state.spotShadowMap,ct.spotLightMatrix.value=N.state.spotLightMatrix,ct.spotLightMap.value=N.state.spotLightMap,ct.pointShadowMap.value=N.state.pointShadowMap,ct.pointShadowMatrix.value=N.state.pointShadowMatrix),O.currentProgram=vt,O.uniformsList=null,vt}function P(S){if(S.uniformsList===null){let L=S.currentProgram.getUniforms();S.uniformsList=As.seqWithValue(L.seq,S.uniforms)}return S.uniformsList}function k(S,L){let F=Ft.get(S);F.outputColorSpace=L.outputColorSpace,F.batching=L.batching,F.batchingColor=L.batchingColor,F.instancing=L.instancing,F.instancingColor=L.instancingColor,F.instancingMorph=L.instancingMorph,F.skinning=L.skinning,F.morphTargets=L.morphTargets,F.morphNormals=L.morphNormals,F.morphColors=L.morphColors,F.morphTargetsCount=L.morphTargetsCount,F.numClippingPlanes=L.numClippingPlanes,F.numIntersection=L.numClipIntersection,F.vertexAlphas=L.vertexAlphas,F.vertexTangents=L.vertexTangents,F.toneMapping=L.toneMapping}function B(S,L,F,O,N){L.isScene!==!0&&(L=ce),U.resetTextureUnits();let Q=L.fog,st=O.isMeshStandardMaterial?L.environment:null,at=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Os,pt=(O.isMeshStandardMaterial?q:C).get(O.envMap||st),Et=O.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vt=!!F.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),ct=!!F.morphAttributes.position,Wt=!!F.morphAttributes.normal,Zt=!!F.morphAttributes.color,se=Ei;O.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(se=_.toneMapping);let Ot=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,qt=Ot!==void 0?Ot.length:0,It=Ft.get(O),bn=p.state.lights;if(ft===!0&&(Tt===!0||S!==b)){let mn=S===b&&O.id===M;dt.setState(O,S,mn)}let ge=!1;O.version===It.__version?(It.needsLights&&It.lightsStateVersion!==bn.state.version||It.outputColorSpace!==at||N.isBatchedMesh&&It.batching===!1||!N.isBatchedMesh&&It.batching===!0||N.isBatchedMesh&&It.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&It.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&It.instancing===!1||!N.isInstancedMesh&&It.instancing===!0||N.isSkinnedMesh&&It.skinning===!1||!N.isSkinnedMesh&&It.skinning===!0||N.isInstancedMesh&&It.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&It.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&It.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&It.instancingMorph===!1&&N.morphTexture!==null||It.envMap!==pt||O.fog===!0&&It.fog!==Q||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==dt.numPlanes||It.numIntersection!==dt.numIntersection)||It.vertexAlphas!==Et||It.vertexTangents!==vt||It.morphTargets!==ct||It.morphNormals!==Wt||It.morphColors!==Zt||It.toneMapping!==se||It.morphTargetsCount!==qt)&&(ge=!0):(ge=!0,It.__version=O.version);let Sn=It.currentProgram;ge===!0&&(Sn=or(O,L,N));let os=!1,ln=!1,ar=!1,be=Sn.getUniforms(),Gn=It.uniforms;if(Pt.useProgram(Sn.program)&&(os=!0,ln=!0,ar=!0),O.id!==M&&(M=O.id,ln=!0),os||b!==S){Pt.buffers.depth.getReversed()?(Mt.copy(S.projectionMatrix),G0(Mt),W0(Mt),be.setValue(G,"projectionMatrix",Mt)):be.setValue(G,"projectionMatrix",S.projectionMatrix),be.setValue(G,"viewMatrix",S.matrixWorldInverse);let pi=be.map.cameraPosition;pi!==void 0&&pi.setValue(G,Ht.setFromMatrixPosition(S.matrixWorld)),Kt.logarithmicDepthBuffer&&be.setValue(G,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&be.setValue(G,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,ln=!0,ar=!0)}if(N.isSkinnedMesh){be.setOptional(G,N,"bindMatrix"),be.setOptional(G,N,"bindMatrixInverse");let mn=N.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),be.setValue(G,"boneTexture",mn.boneTexture,U))}N.isBatchedMesh&&(be.setOptional(G,N,"batchingTexture"),be.setValue(G,"batchingTexture",N._matricesTexture,U),be.setOptional(G,N,"batchingIdTexture"),be.setValue(G,"batchingIdTexture",N._indirectTexture,U),be.setOptional(G,N,"batchingColorTexture"),N._colorsTexture!==null&&be.setValue(G,"batchingColorTexture",N._colorsTexture,U));let cr=F.morphAttributes;if((cr.position!==void 0||cr.normal!==void 0||cr.color!==void 0)&&Xt.update(N,F,Sn),(ln||It.receiveShadow!==N.receiveShadow)&&(It.receiveShadow=N.receiveShadow,be.setValue(G,"receiveShadow",N.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(Gn.envMap.value=pt,Gn.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&L.environment!==null&&(Gn.envMapIntensity.value=L.environmentIntensity),ln&&(be.setValue(G,"toneMappingExposure",_.toneMappingExposure),It.needsLights&&tt(Gn,ar),Q&&O.fog===!0&&_t.refreshFogUniforms(Gn,Q),_t.refreshMaterialUniforms(Gn,O,Z,Y,p.state.transmissionRenderTarget[S.id]),As.upload(G,P(It),Gn,U)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(As.upload(G,P(It),Gn,U),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&be.setValue(G,"center",N.center),be.setValue(G,"modelViewMatrix",N.modelViewMatrix),be.setValue(G,"normalMatrix",N.normalMatrix),be.setValue(G,"modelMatrix",N.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let mn=O.uniformsGroups;for(let pi=0,mi=mn.length;pi<mi;pi++){let fh=mn[pi];V.update(fh,Sn),V.bind(fh,Sn)}}return Sn}function tt(S,L){S.ambientLightColor.needsUpdate=L,S.lightProbe.needsUpdate=L,S.directionalLights.needsUpdate=L,S.directionalLightShadows.needsUpdate=L,S.pointLights.needsUpdate=L,S.pointLightShadows.needsUpdate=L,S.spotLights.needsUpdate=L,S.spotLightShadows.needsUpdate=L,S.rectAreaLights.needsUpdate=L,S.hemisphereLights.needsUpdate=L}function J(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(S,L,F){Ft.get(S.texture).__webglTexture=L,Ft.get(S.depthTexture).__webglTexture=F;let O=Ft.get(S);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=F===void 0,O.__autoAllocateDepthBuffer||$t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,L){let F=Ft.get(S);F.__webglFramebuffer=L,F.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(S,L=0,F=0){A=S,w=L,T=F;let O=!0,N=null,Q=!1,st=!1;if(S){let pt=Ft.get(S);if(pt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(G.FRAMEBUFFER,null),O=!1;else if(pt.__webglFramebuffer===void 0)U.setupRenderTarget(S);else if(pt.__hasExternalTextures)U.rebindTextures(S,Ft.get(S.texture).__webglTexture,Ft.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ct=S.depthTexture;if(pt.__boundDepthTexture!==ct){if(ct!==null&&Ft.has(ct)&&(S.width!==ct.image.width||S.height!==ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(S)}}let Et=S.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(st=!0);let vt=Ft.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(vt[L])?N=vt[L][F]:N=vt[L],Q=!0):S.samples>0&&U.useMultisampledRTT(S)===!1?N=Ft.get(S).__webglMultisampledFramebuffer:Array.isArray(vt)?N=vt[F]:N=vt,R.copy(S.viewport),D.copy(S.scissor),I=S.scissorTest}else R.copy(lt).multiplyScalar(Z).floor(),D.copy(Rt).multiplyScalar(Z).floor(),I=Dt;if(Pt.bindFramebuffer(G.FRAMEBUFFER,N)&&O&&Pt.drawBuffers(S,N),Pt.viewport(R),Pt.scissor(D),Pt.setScissorTest(I),Q){let pt=Ft.get(S.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+L,pt.__webglTexture,F)}else if(st){let pt=Ft.get(S.texture),Et=L||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,pt.__webglTexture,F||0,Et)}M=-1},this.readRenderTargetPixels=function(S,L,F,O,N,Q,st){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let at=Ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&st!==void 0&&(at=at[st]),at){Pt.bindFramebuffer(G.FRAMEBUFFER,at);try{let pt=S.texture,Et=pt.format,vt=pt.type;if(!Kt.textureFormatReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=S.width-O&&F>=0&&F<=S.height-N&&G.readPixels(L,F,O,N,nt.convert(Et),nt.convert(vt),Q)}finally{let pt=A!==null?Ft.get(A).__webglFramebuffer:null;Pt.bindFramebuffer(G.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(S,L,F,O,N,Q,st){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let at=Ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&st!==void 0&&(at=at[st]),at){let pt=S.texture,Et=pt.format,vt=pt.type;if(!Kt.textureFormatReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=S.width-O&&F>=0&&F<=S.height-N){Pt.bindFramebuffer(G.FRAMEBUFFER,at);let ct=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ct),G.bufferData(G.PIXEL_PACK_BUFFER,Q.byteLength,G.STREAM_READ),G.readPixels(L,F,O,N,nt.convert(Et),nt.convert(vt),0);let Wt=A!==null?Ft.get(A).__webglFramebuffer:null;Pt.bindFramebuffer(G.FRAMEBUFFER,Wt);let Zt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await V0(G,Zt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ct),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Q),G.deleteBuffer(ct),G.deleteSync(Zt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,L=null,F=0){S.isTexture!==!0&&(vr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,S=arguments[1]);let O=Math.pow(2,-F),N=Math.floor(S.image.width*O),Q=Math.floor(S.image.height*O),st=L!==null?L.x:0,at=L!==null?L.y:0;U.setTexture2D(S,0),G.copyTexSubImage2D(G.TEXTURE_2D,F,0,0,st,at,N,Q),Pt.unbindTexture()},this.copyTextureToTexture=function(S,L,F=null,O=null,N=0){S.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,S=arguments[1],L=arguments[2],N=arguments[3]||0,F=null);let Q,st,at,pt,Et,vt,ct,Wt,Zt,se=S.isCompressedTexture?S.mipmaps[N]:S.image;F!==null?(Q=F.max.x-F.min.x,st=F.max.y-F.min.y,at=F.isBox3?F.max.z-F.min.z:1,pt=F.min.x,Et=F.min.y,vt=F.isBox3?F.min.z:0):(Q=se.width,st=se.height,at=se.depth||1,pt=0,Et=0,vt=0),O!==null?(ct=O.x,Wt=O.y,Zt=O.z):(ct=0,Wt=0,Zt=0);let Ot=nt.convert(L.format),qt=nt.convert(L.type),It;L.isData3DTexture?(U.setTexture3D(L,0),It=G.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(U.setTexture2DArray(L,0),It=G.TEXTURE_2D_ARRAY):(U.setTexture2D(L,0),It=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,L.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,L.unpackAlignment);let bn=G.getParameter(G.UNPACK_ROW_LENGTH),ge=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Sn=G.getParameter(G.UNPACK_SKIP_PIXELS),os=G.getParameter(G.UNPACK_SKIP_ROWS),ln=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,se.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,se.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,pt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Et),G.pixelStorei(G.UNPACK_SKIP_IMAGES,vt);let ar=S.isDataArrayTexture||S.isData3DTexture,be=L.isDataArrayTexture||L.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Gn=Ft.get(S),cr=Ft.get(L),mn=Ft.get(Gn.__renderTarget),pi=Ft.get(cr.__renderTarget);Pt.bindFramebuffer(G.READ_FRAMEBUFFER,mn.__webglFramebuffer),Pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let mi=0;mi<at;mi++)ar&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ft.get(S).__webglTexture,N,vt+mi),S.isDepthTexture?(be&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ft.get(L).__webglTexture,N,Zt+mi),G.blitFramebuffer(pt,Et,Q,st,ct,Wt,Q,st,G.DEPTH_BUFFER_BIT,G.NEAREST)):be?G.copyTexSubImage3D(It,N,ct,Wt,Zt+mi,pt,Et,Q,st):G.copyTexSubImage2D(It,N,ct,Wt,Zt+mi,pt,Et,Q,st);Pt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else be?S.isDataTexture||S.isData3DTexture?G.texSubImage3D(It,N,ct,Wt,Zt,Q,st,at,Ot,qt,se.data):L.isCompressedArrayTexture?G.compressedTexSubImage3D(It,N,ct,Wt,Zt,Q,st,at,Ot,se.data):G.texSubImage3D(It,N,ct,Wt,Zt,Q,st,at,Ot,qt,se):S.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,N,ct,Wt,Q,st,Ot,qt,se.data):S.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,N,ct,Wt,se.width,se.height,Ot,se.data):G.texSubImage2D(G.TEXTURE_2D,N,ct,Wt,Q,st,Ot,qt,se);G.pixelStorei(G.UNPACK_ROW_LENGTH,bn),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ge),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Sn),G.pixelStorei(G.UNPACK_SKIP_ROWS,os),G.pixelStorei(G.UNPACK_SKIP_IMAGES,ln),N===0&&L.generateMipmaps&&G.generateMipmap(It),Pt.unbindTexture()},this.copyTextureToTexture3D=function(S,L,F=null,O=null,N=0){return S.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,O=arguments[1]||null,S=arguments[2],L=arguments[3],N=arguments[4]||0),vr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,L,F,O,N)},this.initRenderTarget=function(S){Ft.get(S).__webglFramebuffer===void 0&&U.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?U.setTextureCube(S,0):S.isData3DTexture?U.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?U.setTexture2DArray(S,0):U.setTexture2D(S,0),Pt.unbindTexture()},this.resetState=function(){w=0,T=0,A=null,Pt.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var rn=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new He,this.environmentIntensity=1,this.environmentRotation=new He,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Er=class extends In{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}};var ll=class extends sn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=fn,h=fn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ji=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ms=new yt,fu=new yt,Mo=[],du=new Cn,kx=new yt,pr=new mt,mr=new Pn,gn=class extends mt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),du.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(du)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),mr.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),fu.multiplyMatrices(n,Ms),pr.matrixWorld=fu,pr.raycast(t,Mo);for(let o=0,a=Mo.length;o<a;o++){let l=Mo[o];l.instanceId=r,l.object=this,e.push(l)}Mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ll(new Float32Array(s*this.count),s,this.count,Dl,qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var wr=class extends In{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$o=new H,Jo=new H,pu=new yt,xr=new br,bo=new Pn,rc=new H,mu=new H,hl=class extends De{constructor(t=new pe,e=new wr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)$o.fromBufferAttribute(e,s-1),Jo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=$o.distanceTo(Jo);t.setAttribute("lineDistance",new kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,t.ray.intersectsSphere(bo)===!1)return;pu.copy(s).invert(),xr.copy(t.ray).applyMatrix4(pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=c){let p=h.getX(g),v=h.getX(g+1),y=So(this,t,xr,l,p,v);y&&e.push(y)}if(this.isLineLoop){let g=h.getX(m-1),x=h.getX(d),p=So(this,t,xr,l,g,x);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=c){let p=So(this,t,xr,l,g,g+1);p&&e.push(p)}if(this.isLineLoop){let g=So(this,t,xr,l,m-1,d);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function So(i,t,e,n,s,r){let o=i.geometry.attributes.position;if($o.fromBufferAttribute(o,s),Jo.fromBufferAttribute(o,r),e.distanceSqToSegment($o,Jo,rc,mu)>n)return;rc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(rc);if(!(l<t.near||l>t.far))return{distance:l,point:mu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var xu=new H,gu=new H,Ko=class extends hl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)xu.fromBufferAttribute(e,s),gu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xu.distanceTo(gu);t.setAttribute("lineDistance",new kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zs=class extends In{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vu=new yt,ul=new br,Eo=new Pn,wo=new H,Tr=class extends De{constructor(t=new pe,e=new zs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,t.ray.intersectsSphere(Eo)===!1)return;vu.copy(s).invert(),ul.copy(t.ray).applyMatrix4(vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,g=d;m<g;m++){let x=c.getX(m);wo.fromBufferAttribute(u,x),_u(wo,x,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,g=d;m<g;m++)wo.fromBufferAttribute(u,m),_u(wo,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _u(i,t,e,n,s,r,o){let a=ul.distanceSqToPoint(i);if(a<e){let l=new H;ul.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Re=class extends sn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jo=class i extends pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new H,h=new te;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ue=class i extends pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,g=[],x=n/2,p=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function v(){let _=new H,E=new H,w=0,T=(e-t)/n;for(let A=0;A<=r;A++){let M=[],b=A/r,R=b*(e-t)+t;for(let D=0;D<=s;D++){let I=D/s,z=I*l+a,W=Math.sin(z),X=Math.cos(z);E.x=R*W,E.y=-b*n+x,E.z=R*X,u.push(E.x,E.y,E.z),_.set(W,T,X).normalize(),f.push(_.x,_.y,_.z),d.push(I,1-b),M.push(m++)}g.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){let b=g[M][A],R=g[M+1][A],D=g[M+1][A+1],I=g[M][A+1];(t>0||M!==0)&&(h.push(b,R,I),w+=3),(e>0||M!==r-1)&&(h.push(R,D,I),w+=3)}c.addGroup(p,w,0),p+=w}function y(_){let E=m,w=new te,T=new H,A=0,M=_===!0?t:e,b=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,x*b,0),f.push(0,b,0),d.push(.5,.5),m++;let R=m;for(let D=0;D<=s;D++){let z=D/s*l+a,W=Math.cos(z),X=Math.sin(z);T.x=M*X,T.y=x*b,T.z=M*W,u.push(T.x,T.y,T.z),f.push(0,b,0),w.x=W*.5+.5,w.y=X*.5*b+.5,d.push(w.x,w.y),m++}for(let D=0;D<s;D++){let I=E+D,z=R+D;_===!0?h.push(z,z+1,I):h.push(z+1,z,I),A+=3}c.addGroup(p,A,_===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ox={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=qu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=Wx(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)u=i[m],f=i[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Ar(r,o,e,a,l,d,0),o}};function qu(i,t,e,n,s){let r,o;if(s===eg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=yu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=yu(r,i[r],i[r+1],o);return o&&ra(o,o.next)&&(Cr(o),o=o.next),o}function Ki(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ra(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ar(i,t,e,n,s,r,o){if(!i)return;!o&&r&&$x(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Hx(i,n,s,r):Bx(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Cr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Vx(Ki(i),t,e),Ar(i,t,e,n,s,r,2)):o===2&&Gx(i,t,e,n,s,r):Ar(Ki(i),t,e,n,s,r,1);break}}}function Bx(i){let t=i.prev,e=i,n=i.next;if(Ce(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Ss(s,a,r,l,o,c,m.x,m.y)&&Ce(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Hx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ce(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,g=a>l?a>c?a:c:l>c?l:c,x=h>u?h>f?h:f:u>f?u:f,p=fl(d,m,t,e,n),v=fl(g,x,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&Ss(a,h,l,u,c,f,y.x,y.y)&&Ce(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=g&&_.y>=m&&_.y<=x&&_!==s&&_!==o&&Ss(a,h,l,u,c,f,_.x,_.y)&&Ce(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&Ss(a,h,l,u,c,f,y.x,y.y)&&Ce(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=g&&_.y>=m&&_.y<=x&&_!==s&&_!==o&&Ss(a,h,l,u,c,f,_.x,_.y)&&Ce(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Vx(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ra(s,r)&&Yu(s,n,n.next,r)&&Rr(s,r)&&Rr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Cr(n),Cr(n.next),n=i=r),n=n.next}while(n!==i);return Ki(n)}function Gx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jx(o,a)){let l=Zu(o,a);o=Ki(o,o.next),l=Ki(l,l.next),Ar(o,t,e,n,s,r,0),Ar(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Wx(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=qu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Kx(c));for(s.sort(Xx),r=0;r<s.length;r++)e=qx(s[r],e);return e}function Xx(i,t){return i.x-t.x}function qx(i,t){let e=Yx(i,t);if(!e)return t;let n=Zu(e,i);return Ki(n,n.next),Ki(e,e.next)}function Yx(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ss(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Rr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Zx(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Zx(i,t){return Ce(i.prev,i,t.prev)<0&&Ce(t.next,i,i.next)<0}function $x(i,t,e,n){let s=i;do s.z===0&&(s.z=fl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jx(s)}function Jx(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function fl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Kx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ss(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function jx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Qx(i,t)&&(Rr(i,t)&&Rr(t,i)&&tg(i,t)&&(Ce(i.prev,i,t.prev)||Ce(i,t.prev,t))||ra(i,t)&&Ce(i.prev,i,i.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ra(i,t){return i.x===t.x&&i.y===t.y}function Yu(i,t,e,n){let s=Ao(Ce(i,t,e)),r=Ao(Ce(i,t,n)),o=Ao(Ce(e,n,i)),a=Ao(Ce(e,n,t));return!!(s!==r&&o!==a||s===0&&To(i,e,t)||r===0&&To(i,n,t)||o===0&&To(e,i,n)||a===0&&To(e,t,n))}function To(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ao(i){return i>0?1:i<0?-1:0}function Qx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Yu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Rr(i,t){return Ce(i.prev,i,i.next)<0?Ce(i,t,i.next)>=0&&Ce(i,i.prev,t)>=0:Ce(i,t,i.prev)<0||Ce(i,i.next,t)<0}function tg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zu(i,t){let e=new dl(i.i,i.x,i.y),n=new dl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yu(i,t,e,n){let s=new dl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function eg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Pr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Mu(t),bu(n,t);let o=t.length;e.forEach(Mu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,bu(n,e[l]);let a=Ox.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Mu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ln=class i extends pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new H,f=new H,d=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let w=E/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),x.push(w+_,1-y),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let y=h[p][v+1],_=h[p][v],E=h[p+1][v],w=h[p+1][v+1];(p!==0||o>0)&&d.push(y,_,w),(p!==n-1||l<Math.PI)&&d.push(_,E,w)}this.setIndex(d),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(g,3)),this.setAttribute("uv",new kt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ns=class i extends pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new H,u=new H,f=new H;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let g=m/s*r,x=d/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let g=(s+1)*d+m-1,x=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,v=(s+1)*d+m;o.push(g,x,v),o.push(x,p,v)}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var fe=class extends In{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Oe=class extends In{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ro(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ng(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Fs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pl=class extends Fs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gh:r=t,a=2*e-n;break;case vh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gh:o=t,l=2*n-e;break;case vh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),g=m*m,x=g*m,p=-f*x+2*f*g-f*m,v=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*m+1,y=(-1-d)*x+(1.5+d)*g+.5*m,_=d*x-d*g;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+v*o[c+E]+y*o[l+E]+_*o[u+E];return r}},ml=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},xl=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ro(e,this.TimeBufferType),this.values=Ro(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ro(t.times,Array),values:Ro(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zo:e=this.InterpolantFactoryMethodDiscrete;break;case qc:e=this.InterpolantFactoryMethodLinear;break;case Pa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zo;case this.InterpolantFactoryMethodLinear:return qc;case this.InterpolantFactoryMethodSmooth:return Pa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ng(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let g=e[u+m];if(g!==e[f+m]||g!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=qc;var ji=class extends Dn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=zo;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends Dn{};gl.prototype.ValueTypeName="color";var vl=class extends Dn{};vl.prototype.ValueTypeName="number";var _l=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ne.slerpFlat(r,0,o,c-a,o,c,l);return r}},Qo=class extends Dn{InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}};Qo.prototype.ValueTypeName="quaternion";Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=zo;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends Dn{};yl.prototype.ValueTypeName="vector";var Ml=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},ig=new Ml,bl=class{constructor(t){this.manager=t!==void 0?t:ig,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ks=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ai=class extends ks{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},oc=new yt,Su=new H,Eu=new H,Ir=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Su.setFromMatrixPosition(t.matrixWorld),e.position.copy(Su),Eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eu),e.updateMatrixWorld(),oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sl=class extends Ir{constructor(){super(new We(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Fo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ta=class extends ks{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Sl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},wu=new yt,gr=new H,ac=new H,El=class extends Ir{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),gr.setFromMatrixPosition(t.matrixWorld),n.position.copy(gr),ac.copy(n.position),ac.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ac),n.updateMatrixWorld(),s.makeTranslation(-gr.x,-gr.y,-gr.z),wu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wu)}},Lr=class extends ks{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new El}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},wl=class extends Ir{constructor(){super(new Us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ri=class extends ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new wl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ea=class extends pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ol="\\[\\]\\.:\\/",sg=new RegExp("["+Ol+"]","g"),Bl="[^"+Ol+"]",rg="[^"+Ol.replace("\\.","")+"]",og=/((?:WC+[\/:])*)/.source.replace("WC",Bl),ag=/(WCOD+)?/.source.replace("WCOD",rg),cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bl),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bl),hg=new RegExp("^"+og+ag+cg+lg+"$"),ug=["material","materials","bones","map"],Tl=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sg,"")}static parseTrackName(t){let e=hg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ug.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Tl;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Al}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Al);var Ci=new Lt,Bt=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r){if(!r){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];r=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];let l=Math.hypot(...r)||1;r=[r[0]/l,r[1]/l,r[2]/l]}Ci.set(s);for(let o of[t,e,n])this.p.push(o[0],o[1],o[2]),this.n.push(r[0],r[1],r[2]),this.c.push(Ci.r,Ci.g,Ci.b)}quad(t,e,n,s,r){this.tri(t,e,n,r),this.tri(t,n,s,r)}geo(t,e,n){let s=t.index?t.toNonIndexed():t;n&&(s=(s===t?t.clone():s).applyMatrix4(n));let r=s.attributes.position,o=s.attributes.normal;Ci.set(e);for(let a=0;a<r.count;a++)this.p.push(r.getX(a),r.getY(a),r.getZ(a)),this.n.push(o.getX(a),o.getY(a),o.getZ(a)),this.c.push(Ci.r,Ci.g,Ci.b);return this}box(t,e,n,s,r,o,a,l=0,c=0){return this.geo(new Pe(s,r,o),a,new yt().makeRotationFromEuler(new He(c,l,0,"YXZ")).setPosition(t,e,n))}rod(t,e,n,s,r=6){let o=new H(...t),a=new H(...e),l=a.clone().sub(o),c=l.length();return this.geo(new Ue(n,n,c,r),s,new yt().compose(o.add(a).multiplyScalar(.5),new Ne().setFromUnitVectors(new H(0,1,0),l.normalize()),new H(1,1,1)))}get empty(){return!this.p.length}build(){let t=new pe;return t.setAttribute("position",new kt(this.p,3)),t.setAttribute("normal",new kt(this.n,3)),t.setAttribute("color",new kt(this.c,3)),t}};var Ur=12456729,es=14869213,aa=8226701,zr=5857380,Hs=2040356,Hl=9147030,oa=3882818,Vs=7612962,fg=4936020,Ju={mass:89600,power:4e6,force:21e4,vmax:160,brake:95e3,len:16.74,bogie:4.15,wheel:.625,floor:1.66,electric:!0},on=i=>i<=1.51?7.75:i<=1.8?7.75+(i-1.51)/.29*.25:i<=2.62?8:i<=3.9?8-(i-2.62)/1.28*.92:7.08-(i-3.9)/.13*1.08,$u=i=>i<=3.5?1.47:1.47-(i-3.5)/.5*.33;function dg(){let i=new re,t=new Bt,e=new Bt,n=(E,w,T,A=[0,2.3,0])=>{let[M,b,R]=w,D=[b[0]-M[0],b[1]-M[1],b[2]-M[2]],I=[R[0]-M[0],R[1]-M[1],R[2]-M[2]],z=[D[1]*I[2]-D[2]*I[1],D[2]*I[0]-D[0]*I[2],D[0]*I[1]-D[1]*I[0]];z[0]*(M[0]-A[0])+z[1]*(M[1]-A[1])+z[2]*(M[2]-A[2]*0)<0&&(w=[...w].reverse()),w.length===3?E.tri(...w,T):E.quad(...w,T)},s=E=>5.98-Math.max(0,E-1.73)*.24,r=E=>E<1.21?zr:E<1.73?es:E<3.5?Ur:Hl,o=E=>E<1.21?zr:E<2.48?es:E>=3.42&&E<3.5?Ur:aa,a=E=>E<1.21?zr:E<1.73?Ur:E<2.48?es:aa,l=[.93,1.21,1.51,1.73,1.8,2.48,2.62,3.42,3.5,3.9,4.03];for(let E=1;E<l.length;E++)for(let w of[-1,1]){let T=l[E-1],A=l[E],M=$u(T),b=$u(Math.min(4,A)),R=s(T),D=s(A);n(t,[[w*M,T,-R],[w*M,T,R],[w*b,A,D],[w*b,A,-D]],r(T));for(let I of[-1,1]){n(t,[[w*M,T,I*R],[w*M,T,I*6],[w*b,A,I*6],[w*b,A,I*D]],o(T));let z=on(T),W=on(A),X=lt=>lt-.11,Y=M-.27,Z=b-.27,ut=Math.max(6,z-.2),gt=Math.max(6,W-.2);n(t,[[w*M,T,I*6],[w*X(M),T,I*ut],[w*X(b),A,I*gt],[w*b,A,I*6]],T>=1.21&&T<1.73?es:o(T)),n(t,[[w*X(M),T,I*ut],[w*Y,T,I*z],[w*Z,A,I*W],[w*X(b),A,I*gt]],a(T)),w>0&&n(t,[[-Y,T,I*z],[Y,T,I*z],[Z,A,I*W],[-Z,A,I*W]],a(T))}}t.box(0,4.02,0,2.3,.03,12.1,Hl),t.quad([-1.47,.93,-7.6],[1.47,.93,-7.6],[1.47,.93,7.6],[-1.47,.93,7.6],Hs);for(let E of[-1,1])n(t,[[E*1.46,.95,-2.5],[E*1.46,.95,2.5],[E*1.46,.62,1.35],[E*1.46,.62,-1.35]],zr),t.box(E*1.2,.62,0,.5,.04,2.7,Hs),t.box(E*1.473,1.21,0,.03,.03,13.2,3817282);for(let E of[-1,1])for(let w=1.79;w<3.46;w+=.093)t.box(E*1.473,w,0,.022,.026,2*s(w)-.08,Ur);for(let E of[-1,1])t.box(E*1.475,3.5,0,.05,.045,13,7304568);let c=(E,w,T,A,M,b,R)=>{t.box(E*1.487,T+M/2,w,.035,b,A+b,R).box(E*1.487,T-M/2,w,.035,b,A+b,R).box(E*1.487,T,w-A/2,.035,M,b,R).box(E*1.487,T,w+A/2,.035,M,b,R)};for(let E of[-1,1]){e.box(-1.488,2.94,E*.97,.03,.42,.84,988956),c(-1,E*.97,2.94,.86,.44,.035,2369578),t.box(-1.482,2.94,E*4.37,.025,.5,.9,5857638);for(let w=0;w<17;w++)t.box(-1.5,2.94,E*4.37-.42+w*.0525,.022,.47,.024,10990265);c(-1,E*4.37,2.94,.92,.52,.035,9410975);for(let w of[1.45,4])e.box(1.488,3,E*w,.03,.5,1.14,988956),c(1,E*w,3,1.16,.52,.04,2369578);for(let w of[-1,1]){t.box(w*1.487,2.13,E*4.2,.02,.58,1.46,11014166),c(w,E*4.2,2.13,1.46,.58,.018,10293269);for(let T of[-.6,.6])t.rod([w*1.49,2.38,E*4.2+T],[w*1.505,2.38,E*4.2+T],.022,8129809,8);if(E<0)for(let T=0;T<7;T++)t.box(w*1.503,1.94+T*.055,-3.75,.015,.02,.24,8129809)}}for(let E of[-1,1]){t.box(E*1.49,1.245,.05,.035,.42,1.62,es),c(E,.05,1.245,1.64,.44,.025,3817282);for(let w of[-.6,.7])t.box(E*1.512,1.11,w,.02,.05,.12,9410975)}{let T=[1.5,3.47],A=[1.27,4.42],M=R=>[T[0]+(A[0]-T[0])*R,T[1]+(A[1]-T[1])*R],b=10726318;for(let R of[-1,1]){let D=(I,z,W=0)=>{let X=M(I);return[R*(X[0]+W),X[1],z*(2.2+-.16000000000000014*I)/2.2]};n(t,[D(0,-2.2),D(0,2.2),D(1,2.2),D(1,-2.2)],1382426,[0,3.9,0]);for(let[I,z]of[[0,.2],[.88,1]])n(t,[D(I,-2.2,.025),D(I,2.2,.025),D(z,2.2,.025),D(z,-2.2,.025)],b,[0,3.9,0]);for(let I=0;I<=4;I++){let z=-2.2+I*2.2/2*.985+.02;n(t,[D(.18,z-.05,.03),D(.18,z+.05,.03),D(.9,z+.05,.03),D(.9,z-.05,.03)],b,[0,3.9,0])}for(let I=0;I<9;I++){let z=M(.24+I*.075);t.box(R*(z[0]-.005),z[1],0,.05,.016,2*2.04,5988965,0,0)}}for(let R of[-1,1])n(t,[[-T[0],T[1],R*2.2],[T[0],T[1],R*2.2],[A[0],A[1],R*2.04],[-A[0],A[1],R*2.04]],b,[0,3.9,0]);t.box(0,A[1]+.015,0,2*A[0]+.1,.04,2*2.04+.1,b);for(let R=-3;R<=3;R++)t.box(0,A[1]+.045,R*.6,2.3,.03,.05,8291977)}for(let E of[-1,1])for(let w of[-1,1]){let T=w*6.62,A=E*1.442;t.box(A,2.6,T,.05,1.86,.7,es),c(E,T,2.6,.72,1.88,.02,5593434),t.box(A+E*.012,3.06,T,.04,.86,.62,2369578),e.box(A+E*.026,3.06,T,.03,.78,.54,988956),t.box(A+E*.044,3.41,T,.01,.025,.54,10133667);for(let M of[-.44,.44]){t.rod([E*1.53,1.62,T+M],[E*1.53,3.12,T+M],.017,14672608);for(let b of[1.62,3.12])t.rod([E*1.53,b,T+M],[E*1.44,b,T+M],.013,14672608,5)}t.box(A+E*.045,1.98,T+.22,.03,.03,.12,10133667);for(let M of[1.3,1.55])t.box(E*1.462,M,T,.04,.13,.42,1316375).box(E*1.475,M-.055,T,.05,.025,.42,14266911);for(let[M,b]of[[1.04,0],[.78,.02],[.5,.04]])t.box(E*(1.4+b),M,T,.2,.03,.44,2435371).box(E*(1.5+b),M,T,.012,.045,.44,14266911);for(let M of[-.23,.23])t.box(E*1.44,.76,T+M,.03,.56,.03,2435371);t.rod([E*1.1,.62,w*7.14],[E*1.42,.62,w*7.14],.21,5988708,18).rod([E*1.42,.62,w*7.14],[E*1.45,.62,w*7.14],.15,8028548,16).rod([E*1.36,.45,w*7.14],[E*1.2,.2,w*6.95],.03,2435371,7)}for(let E of[-1,1]){let w=(A,M,b)=>{let R=2.62+1.28*M;return[A,R+b*.58,E*(on(R)+b*.81)]},T=(A,M,b,R,D,I,z)=>n(A,[w(M,R,I),w(b,R,I),w(b,D,I),w(M,D,I)],z,[0,2,0]);for(let A of[-1,1]){T(t,A*.05,A*1.14,.09,.86,.012,1513754),T(e,A*.09,A*1.1,.13,.82,.022,857370);let M=w(A*.75,.05,.05),b=w(A*.35,.55,.05);t.rod(M,b,.012,Hs),t.rod(w(A*.2,.2,.045),w(A*.48,.78,.045),.012,Hs),t.rod([A*1.12,2.5,E*8.03],[A*.35,2.5,E*8.05],.015,14672608,7)}t.box(0,3.86,E*7.36,.52,.22,.44,10198943),t.box(0,3.99,E*7.2,.5,.05,.6,aa);for(let A of[-1,1]){t.box(A*.86,1.7,E*7.93,.52,.24,.12,13225162);for(let M of[-.12,.12])t.rod([A*.86+M,1.7,E*7.97],[A*.86+M,1.7,E*8.005],.1,4869712,16)}t.box(0,1.7,E*7.93,.92,.19,.08,8129809);for(let A of[-.45,.45])t.box(A,2.42,E*8.01,.06,.1,.05,Hs);t.box(0,1.08,E*7.72,2.76,.34,.14,4936021);for(let A of[-1,1])t.rod([A*.875,1.05,E*7.75],[A*.875,1.05,E*8.28],.11,oa,14),t.box(A*.875,1.05,E*8.33,.64,.36,.05,2829872),t.box(A*.875,1.05,E*8.362,.58,.3,.012,5593435);t.box(0,1.05,E*7.95,.09,.2,.42,oa),t.rod([0,1,E*8.14],[0,.58,E*8.08],.035,oa);for(let A of[-.42,.42,-.58,.58])t.rod([A,1,E*7.8],[A*1.05,.68,E*8],.03,Hs,6),t.box(A,.98,E*7.82,.07,.07,.1,Math.abs(A)>.5?14200862:12854813);for(let A of[-1,1])t.box(A*.72,.42,E*7.86,1.3,.44,.04,fg,-A*E*.12,E*.22),t.box(A*.72,.215,E*7.92,1.32,.05,.05,2830129,-A*E*.12);for(let A of[-.5,-.3])t.rod([A,4.14,E*6.1],[A,4.17,E*6.5],.045,12830664,10)}let h=5909020,u=(E,w,T,A,M=.055)=>{t.rod([E,T,w],[E,A,w],M*.55,h,8);for(let b=T+.04;b<A-.02;b+=.06)t.rod([E,b,w],[E,b+.025,w],M,h,10);t.rod([E,A,w],[E,A+.03,w],M*.5,10133667,8)};for(let E of[-1,1]){for(let w of[2.5,2.85,3.2,5.35,5.75])u(.62,E*w,4.03,4.36);for(let w of[2.5,3.2])u(-.62,E*w,4.03,4.32);t.rod([.62,4.4,E*2.5],[.62,4.4,E*5.75],.018,12088115).rod([.62,4.4,E*2.5],[.62,4.6,E*2.1],.018,12088115).rod([-.62,4.36,E*2.5],[-.62,4.36,E*3.2],.018,12088115).rod([-.62,4.36,E*3.2],[.62,4.4,E*3.2],.018,12088115),t.box(0,4.09,E*6.25,1.5,.12,.34,10133667);for(let w=0;w<8;w++)t.box(-.65+w*.185,4.17,E*6.25,.05,.05,.36,7304568);t.box(.95,4.06,E*3.6,.3,.06,2.4,8291977);for(let w=0;w<9;w++)t.box(.95,4.1,E*(2.5+w*.27),.3,.02,.03,6251623)}for(let E of[-1.9,0,1.9])u(.62,E,4.44,4.58,.045);t.rod([.62,4.62,-2.1],[.62,4.62,2.1],.018,12088115),t.box(-.6,4.16,-3.1,.6,.22,.6,9146515).box(-.6,4.16,3.1,.6,.22,.6,9146515);let f=(E,w)=>{let T=E*4.4,A=E*5.86,M=E*4.1,b=w?4.98:4.52,R=w?5.5:4.62;for(let D of[-.5,.5])for(let I of[3.75,5.3])t.rod([D,4.02,E*I],[D,4.3,E*I],.055,5909020,8);t.box(0,4.33,E*4.52,1.12,.05,1.7,Vs),t.rod([0,4.38,T],[0,b,A],.05,Vs,8),t.rod([-.3,4.38,T],[-.08,b,A],.02,Vs).rod([-.14,b,A],[-.44,R-.08,M],.024,Vs).rod([.14,b,A],[.44,R-.08,M],.024,Vs);for(let D of[-.25,.25])t.rod([D,4.42,E*4.7],[D,4.42,E*5.3],.05,4869712,8);for(let D of[-.17,.17]){t.box(0,R-.03,M+D,1.3,.045,.05,3027251);for(let I of[-1,1])t.rod([I*.64,R-.03,M+D],[I*.9,R-.22,M+D],.02,3027251)}};f(-1,!1),f(1,!0),t.box(0,.5,0,1.5,.36,1.9,3093301);for(let E of[-1,1])t.box(E*.98,.72,0,.6,.4,2.8,oa);let d=new mt(t.build(),new fe({vertexColors:!0,roughness:.42,metalness:.08})),m=new mt(e.build(),new fe({vertexColors:!0,roughness:.06,metalness:.55}));d.castShadow=d.receiveShadow=!0,i.add(d,m);let g=[],x=(E,w,T,A,M,b,R,D)=>{let I=document.createElement("canvas");I.width=512,I.height=Math.round(512*T/w);let z=I.getContext("2d");z.fillStyle="#ffffff",z.textAlign="center",z.textBaseline="middle";let W=I.height*.95;do z.font=`700 ${W}px Arial, sans-serif`,W-=3;while(z.measureText(E).width>500);z.fillText(E,256,I.height*.54);let X=new Re(I);X.colorSpace=de,X.anisotropy=8;let Y=new mt(new Ae(w,T),new fe({map:X,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));Y.position.set(A,M,b),Y.rotation.y=R,i.add(Y),g.push([Y,D])};for(let E of[-1,1]){let w=document.createElement("canvas");w.width=4096,w.height=84;let T=w.getContext("2d"),A=I=>(E<0?I+6:6-I)/12*4096,M=(I,z,W,X,Y=600)=>{T.font=`${Y} ${X}px Arial, sans-serif`,T.fillText(I,A(z),W)};T.fillStyle="#ffffff",T.strokeStyle="#ffffff",T.lineWidth=3,T.textAlign="center",T.textBaseline="middle";let b=E<0?1:-1;M("SK-ZSSK 91 56 6 350 001-4",b*-2.55,42,58,700),M("89,6 t",b*-4.55,26,24),M("16,74 m",b*-4.55,58,24),T.strokeRect(A(b*-5.25)-76,14,152,56),M("350",b*-5.25,43,36,700),M("8,3 m",b*1.35,24,24),M("160 km/h",b*2.2,42,30,700),M("3 kV =   25 kV 50 Hz",b*3.5,42,26),M("Brzda D 104 t \xB7 P 84 t",b*5,42,24);for(let I of[-3.95,4.25])T.beginPath(),T.moveTo(A(I)-14,20),T.lineTo(A(I)+14,20),T.lineTo(A(I),44),T.fill();let R=new Re(w);R.colorSpace=de,R.anisotropy=8;let D=new mt(new Ae(12,.246),new fe({map:R,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));D.position.set(E*1.476,1.075,0),D.rotation.y=E*Math.PI/2,i.add(D),g.push([D,"ram"]),x("1",.12,.17,E*1.476,1.62,-7.2+.05,E*Math.PI/2,"pas"),x("2",.12,.17,E*1.476,1.62,7.15,E*Math.PI/2,"pas")}for(let E of[-1,1])x("350 001-4",.84,.17,0,1.7,E*7.975,E>0?0:Math.PI,"hlavna");let p=[-1,1].map(E=>{let w=new Bt,T=new Bt;for(let R of[-1,1])w.rod([R*.74,1.7,E*8.004],[R*.74,1.7,E*8.016],.085,16774876,16).rod([R*.98,1.7,E*8.004],[R*.98,1.7,E*8.016],.085,16774876,16),T.rod([R*.98,1.7,E*8.004],[R*.98,1.7,E*8.016],.085,16722458,16);w.box(0,3.86,E*7.585,.42,.14,.01,16774876);let A=new ye({vertexColors:!0}),M=new mt(w.build(),A),b=new mt(T.build(),A);return i.add(M,b),{white:M,red:b}}),v=[-1,1].map(()=>{let E=new re,w=new Bt,T=4869970;for(let D of[-1,1]){w.box(D*1.05,.78,0,.16,.24,4.3,T).box(D*1.05,.56,0,.2,.3,1.1,T);for(let I of[-1.6,1.6]){w.box(D*1.08,.625,I,.26,.34,.44,3356474).rod([D*1.18,.625,I],[D*1.24,.625,I],.13,10396580,14);for(let z of[-.4,.4])for(let W=0;W<4;W++)w.rod([D*1.12,.66+W*.075,I+z],[D*1.12,.7+W*.075,I+z],.085,W%2?8225670:5988451,10)}for(let I of[-.22,.22])for(let z=0;z<6;z++)w.rod([D*1.16,.32+z*.09,I],[D*1.16,.37+z*.09,I],.13,z%2?9080978:6712430,12);w.box(D*1.12,.27,0,.32,.06,.8,T);for(let I of[-1,1]){w.rod([D*1.24,.98,I*.62],[D*1.24,.42,I*.5],.032,2830129,9).rod([D*1.24,.72,I*.565],[D*1.24,.4,I*.497],.045,8028548,10),w.rod([D*1.22,.93,I*1.15],[D*1.22,.93,I*.78],.09,3817282,12).rod([D*1.22,.93,I*1.15],[D*1.18,.72,I*1.28],.025,10396580,6),w.box(D*1.1,.78,I*2.2,.2,.36,.22,3356731).rod([D*1.06,.62,I*2.22],[D*.86,.12,I*2.32],.022,2040356,6),w.box(D*.86,.6,I*2.27,.1,.26,.08,5917244);let z=null;for(let W=0;W<=7;W++){let X=W/7,Y=[D*1.27,.98-Math.sin(X*3.14)*.3,I*(.95+X*.95)];z&&w.rod(z,Y,.016,1382168,5),z=Y}}w.box(D*1.2,.8,0,.05,.1,.34,14211798)}w.box(0,.72,0,2,.3,.8,2830129).box(0,.62,-.95,1.1,.6,.7,3356730).box(0,.62,.95,1.1,.6,.7,3356730);let A=new mt(w.build(),new fe({vertexColors:!0,roughness:.75,metalness:.2}));A.castShadow=!0,E.add(A);let M=new Bt;for(let D of[-1,1]){M.rod([D*.69,0,0],[D*.82,0,0],.625,9275779,36).rod([D*.675,0,0],[D*.69,0,0],.655,10132896,36).rod([D*.82,0,0],[D*.826,0,0],.61,13619661,36).rod([D*.826,0,0],[D*.83,0,0],.545,4933444,32).rod([D*.83,0,0],[D*.842,0,0],.4,6775389,28).rod([D*.842,0,0],[D*.846,0,0],.3,5591116,24).rod([D*.842,0,0],[D*.88,0,0],.16,8025455,16);for(let I=0;I<8;I++){let z=I/8*6.283;M.rod([D*.842,Math.cos(z)*.35,Math.sin(z)*.35],[D*.856,Math.cos(z)*.35,Math.sin(z)*.35],.024,10130830,6)}}M.rod([-.7,0,0],[.7,0,0],.1,4867393,10);let b=M.build(),R=new fe({vertexColors:!0,roughness:.5,metalness:.45});return E.userData.wheels=[-1.6,1.6].map(D=>{let I=new mt(b,R);return I.position.set(0,.625,D),I.castShadow=!0,E.add(I),I}),E}),y=new re,_=[-1,1].map(E=>{let w=new ta(16773328,0,420,.24,.6,1.1);return w.position.set(0,2.2,E*8.2),w.target.position.set(0,.2,E*60),y.add(w,w.target),w});return{body:i,head:y,bogies:v,lamps:p,spots:_,napisy:g}}function pg(){let i=new rn,t=new re;i.add(t);let e=10003361,n=8358793,s=10792362,r=10857125,o=1935032,a=2500906,l=8079927,c=1316118,h=5918790,u=Ju.floor,f=new fe({vertexColors:!0,roughness:.78,metalness:.03}),d=[],m=new re,g=(P,k,B,tt,J,S,L,F,O=.07)=>{let N=[B,tt];L.forEach(Q=>N.push(Q[0],Q[1])),N.sort((Q,st)=>Q-st);for(let Q=1;Q<N.length;Q++){let st=N[Q-1],at=N[Q];if(at-st<.005)continue;let pt=(st+at)/2,Et=L.find(vt=>pt>vt[0]&&pt<vt[1]);Et?(P.box(k,(J+Et[2])/2,pt,O,Et[2]-J,at-st,F),P.box(k,(Et[3]+S)/2,pt,O,S-Et[3],at-st,F)):P.box(k,(J+S)/2,pt,O,S-J,at-st,F)}},x=new re,p=new Bt,v=-5.25,y=null,_=(P,k,B,tt,J)=>{let S=new H(...P),L=new H(...k),F=L.distanceTo(S),O=new yt().lookAt(S,L,new H(1,0,0)).setPosition(S.clone().add(L).multiplyScalar(.5));p.geo(new Pe(tt,B,F),J,O)},E=P=>-on(P)+.05;_([0,2.64,E(2.64)],[0,3.84,E(3.84)],.09,.07,r);let w=[],T=(P,k,B)=>{let tt=[0,1,2].map(L=>k[1][L]-k[0][L]),J=[0,1,2].map(L=>k[2][L]-k[0][L]),S=[tt[1]*J[2]-tt[2]*J[1],tt[2]*J[0]-tt[0]*J[2],tt[0]*J[1]-tt[1]*J[0]];P.quad(...S[0]*-k[0][0]+S[2]*(-6-k[0][2])<0?[...k].reverse():k,B)},A=-7.05,M=(P,k)=>{let B=-on(k);return[[P*1.03,k,B+.02],[P*1.05,k,B+.075],[P*1.17,k,B+.085],[P*1.35,k,Math.min(A-.02,B+.27)],[P*1.362,k,A]]};for(let P of[-1,1]){let k=[2.5,2.62,3,3.3,3.54,3.9];for(let tt=1;tt<k.length;tt++){let J=M(P,k[tt-1]),S=M(P,k[tt]);for(let L=0;L<3;L++)T(p,[J[L],J[L+1],S[L+1],S[L]],L?L===1?r:10528675:c);w.push([P,J[3],J[4],S[4],S[3]])}let B=(tt,J,S)=>[P*S,tt,-on(tt)+J];for(let tt of[1.075,1.155])_(B(2.7,.09,tt),B(3.86,.09,tt),.018,.022,9410193);for(let tt=0;tt<6;tt++){let J=2.85+tt*.19;p.rod(B(J,.08,1.115),B(J,.096,1.115),.009,8225663,8)}_([P*.05,2.7,-on(2.7)+.045],[P*1.06,2.7,-on(2.7)+.045],.05,.05,c),_([P*.05,3.85,-on(3.85)+.045],[P*1.06,3.85,-on(3.85)+.045],.05,.05,c)}p.box(0,3.93,-6.98,2.5,.16,.3,r).box(0,2.52,-7.93,2.6,.24,.14,r).box(0,2.05,-7.9,2.6,.8,.1,r),p.box(0,3.95,-6.1,2.7,.06,1.8,13224902).box(0,u-.04,-6.55,2.85,.08,2.7,h);for(let P=0;P<9;P++)p.box(.62,u+.012,-7.35+P*.09,.9,.02,.05,7163700);for(let P of[-1,1]){let k=[-6.93,-6.31,2.66,3.46],B=P*1.352,tt=[k];g(p,P*1.4,-7.3,v,u,2.6,[],n),g(p,P*1.4,A,v,2.6,3.95,[k],e),g(p,P*1.32,-7.9,-7.28,u,2.62,[],n),g(p,B,-7,-6.24,u+.05,3.72,tt,s,.035);for(let J of[-7.03,-6.21])p.box(P*1.35,2.74,J,.05,2.14,.05,7172720);p.box(P*1.35,3.79,-6.62,.05,.05,.86,7172720);for(let J of[k[0],k[1]])p.box(P*1.345,3.06,J,.075,.835,.035,c);for(let J of[k[2],k[3]])p.box(P*1.345,J,-6.62,.075,.035,.655,c);p.box(P*1.352,3.425,-6.62,.02,.03,.59,12172731).box(P*1.33,3.425,-6.62,.035,.022,.14,14211280),p.box(B,2.62,-6.62,.09,.05,.7,5593434).box(P*1.32,2.27,-6.36,.03,.16,.06,5593434).rod([P*1.3,2.28,-6.36],[P*1.3,2.28,-6.52],.014,14211280,8),p.box(B-P*.02,1.95,-6.62,.012,.3,.56,7172720);for(let J of[-7.12,-6.1])p.rod([P*1.3,2.1,J],[P*1.3,3.3,J],.016,14736587,8).rod([P*1.3,2.1,J],[P*1.38,2.1,J],.012,14736587,6).rod([P*1.3,3.3,J],[P*1.38,3.3,J],.012,14736587,6);p.geo(new Pe(.8,.2,.015),2898484,new yt().makeRotationX(.75).setPosition(P*.56,3.79,-6.98)).rod([P*.2,3.87,-6.92],[P*.92,3.87,-6.92],.01,10462115,6)}p.box(0,3.905,-6.2,.7,.04,.2,15330276);let b=2.42,R=b+.03,D=13225423,I=15001314;p.box(.36,2.03,-7.42,1.86,.7,.72,o).box(-.2,1.9,-7.2,.06,.5,.5,1735336).box(.36,1.86,-7.05,.9,.34,.02,1184532),p.box(.36,b,-7.32,1.9,.06,.78,l).rod([-.58,b-.005,-6.925],[1.3,b-.005,-6.925],.04,6568490,12).box(-.95,2,-7.5,.72,.74,.6,r).box(-.95,2.39,-7.5,.76,.03,.64,l);let z=-.95,W=2.6,X=-7.7;p.geo(new Pe(1.9,.4,.05),a,new yt().makeRotationX(z+.35).setPosition(.36,W,X)),p.geo(new Pe(1.9,.02,.17),c,new yt().makeRotationX(-.42).setPosition(.36,2.728,-7.885));let Y=(P,k,B,tt,J,S,L=18)=>p.rod([P,R+B,k],[P,R+tt,k],J,S,L),Z=(P,k)=>Y(P,k,0,.004,.009,D,10),ut=(P,k,B)=>{Y(P,k,0,.0018,B,I,26),Y(P,k,0,.0026,B-.004,1513754,26)},gt=(P,k,B,tt=1,J=!1)=>{ut(P,k,.052*tt),Y(P,k,.002,.026,.032*tt,921360),J&&(Y(P,k,.026,.034,.029*tt,2106149),Y(P,k,.034,.038,.024*tt,11449268)),p.box(P,R+.036,k,.019*tt,.034,.068*tt,J?14080472:723981,B).box(P+Math.sin(B)*-.022*tt,R+.054,k-Math.cos(B)*.022*tt,.004,.002,.02*tt,15921902,B)},lt=[],Rt={},Dt=(P,k,B,tt,J)=>lt.push({id:P,p:[k,B,tt],r:J}),$=(P,k,B,tt=.045)=>Dt(P,k,R+.025,B,tt),ft=(P,k,B,tt,J)=>{ut(k,B,.052*tt);for(let O=0;O<5;O++){let N=-1.1+O*.55;p.box(k+Math.sin(N)*.045*tt,R+.003,B-Math.cos(N)*.045*tt,.002,.002,.006,I,-N)}let S=new Bt,L=(O,N,Q,st)=>S.rod([0,O,0],[0,N,0],Q*tt,st,20);J?(L(.002,.03,.037,1052946),L(.03,.036,.034,2500907),S.box(0,.038,0,.017*tt,.006,.062*tt,14080472)):(L(.002,.012,.036,1513754),L(.012,.03,.03,723981),S.box(0,.034,0,.026*tt,.03,.074*tt,921360).box(0,.05,-.024*tt,.004,.002,.022*tt,15921902));let F=new mt(S.build(),f);return F.position.set(k,R,B),F.name=P,Rt[P]=[F],$(P,k,B,.05*tt),F},Tt=[];[["svetla",-.308],["stierace",-.219],["kabina",-.128],["kurenie",-.038]].forEach(([P,k])=>Tt.push(ft(P,k,-7.518,.82,!0))),[["zberac",-.414,-7.37],["kompresor",-.134,-7.366],["vlakkur",-.318,-7.215],["ventil",-.231,-7.215],["vlaksv",-.134,-7.212],["vetranie",-.042,-7.213],["sklo",.05,-7.217],["radenie",.051,-7.069]].forEach(([P,k,B])=>Tt.push(ft(P,k,B,.86,!1))),ut(-.324,-7.356,.046),Y(-.324,-7.356,0,.012,.014,D,14),p.box(-.324,R+.013,-7.356,.003,.004,.018,1118481,.5).box(-.49,R+.004,-7.44,.085,.006,.045,14918202,.25).box(-.436,R+.004,-7.43,.03,.004,.006,D,.3),$("kluc",-.324,-7.356,.04),p.box(.05,R+.001,-7.37,.095,.002,.085,1052946),Y(.05,-7.37,0,.03,.02,11449268),Y(.05,-7.37,.03,.045,.04,13904430,26),Y(.05,-7.37,.045,.05,.034,14694458,26),$("hribik",.05,-7.37,.05),[["piesok","ostrek",-.395],["zrkadla","nohy",-.232],["repro","budik",-.068]].forEach(([P,k,B])=>{p.box(B,R+8e-4,-7.072,.13,.002,.088,I).box(B,R+.0014,-7.072,.125,.002,.083,1316375);for(let[J,S]of[[P,-.032],[k,.032]]){p.box(B+S,R+.003,-7.072-.033,.04,.001,.007,12172472),Y(B+S,-7.072+.008,.002,.01,.025,12172733,20),Y(B+S,-7.072+.008,.01,.022,.019,10133408,20);let L=new Bt;L.rod([0,.02,0],[0,.03,0],.016,1052946,16).box(0,.036,0,.011,.018,.04,723981);let F=new mt(L.build(),f);F.position.set(B+S,R,-7.072+.008),F.name=J,Rt[J]=[F],Tt.push(F),$(J,B+S,-7.072,.03)}});for(let[P,k]of[[-.555,-7.5],[.09,-7.53],[-.555,-6.985],[.09,-6.985],[.13,-7.55],[.78,-7.55],[.78,-6.985],[.13,-6.985],[1.27,-7]])Z(P,k);for(let P of[.11,.8])p.box(P,R+.001,-7.27,.004,.003,.66,9278100);for(let[P,k]of[[.207,-7.305],[.682,-7.296]]){p.geo(new Ue(.088,.088,.078,30,1,!1,0,Math.PI),1711133,new yt().makeRotationZ(Math.PI/2).setPosition(P,R-.034,k));for(let B of[-.041,.041])p.geo(new Ue(.0895,.0895,.004,30,1,!1,0,Math.PI),9212048,new yt().makeRotationZ(Math.PI/2).setPosition(P+B,R-.034,k));p.box(P,R+.0545,k,.012,.002,.06,329222);for(let B=0;B<9;B++){let tt=-.95+B*.2375;for(let J of[-1,1])p.box(P+J*.024,R-.034+Math.cos(tt)*.0885,k+Math.sin(tt)*.0885,B%2?.01:.018,.002,.004,I,0,tt)}}p.rod([.25,R+.034,-7.082],[.735,R+.034,-7.09],.0145,11897926,14);for(let[P,k,B]of[["bdel1",.238,-7.08],["bdel2",.745,-7.09]])p.box(k,R+.001,B,.085,.003,.075,10335430),Y(k,B,0,.02,.024,11186354),Y(k,B,.02,.048,.015,2237477),Y(k,B,.045,.062,.031,789774,24),Dt("bdel",k,R+.045,B,.045);for(let[P,k]of[[0,.27],[.6,.83]]){p.rod([P+.05,b+.01,-6.868],[k-.05,b+.01,-6.868],.019,7103586,14);for(let[B,tt]of[[P,P+.055],[k,k-.055]])p.rod([B,b-.015,-6.92],[tt,b+.01,-6.868],.02,9126696,12)}p.box(.9,R+6e-4,-7.2,.23,.0012,.5,1645340).box(.9,R+.012,-7.34,.17,.024,.13,10397084);for(let P=0;P<9;P++)p.box(.9,R+.0245,-7.385+P*.011,.14,.001,.004,3817274);{let P=document.createElement("canvas");P.width=1024,P.height=560;let k=P.getContext("2d");k.fillStyle="#eeebe0",k.fillRect(0,0,1024,560),k.fillStyle="#d3cfc2",k.fillRect(500,0,24,560),k.fillStyle="#26282a";let B=["\u017Dilina","Vr\xFAtky","Turany","Kra\u013Eovany","\u013Duboch\u0148a","Ru\u017Eomberok","Liptovsk\xE1 Tepl\xE1","Liptovsk\xFD Mikul\xE1\u0161","Kr\xE1\u013Eova Lehota","\u0160trba","\u0160tart","Poprad-Tatry"];for(let S of[24,548]){k.font="700 24px Arial",k.fillText(S<100?"\u017Dilina \u2013 Poprad-Tatry":"Poprad-Tatry \u2013 \u017Dilina",S,40),k.font="500 20px Arial";let L=B.filter(F=>F!=="\u0160tart");S>100&&L.reverse(),L.forEach((F,O)=>{let N=84+O*40;k.fillText(F,S,N),k.fillText(String(6+(O/6|0)).padStart(2,"0")+":"+String(8+O*9%50).padStart(2,"0"),S+290,N),k.fillText("140",S+385,N),k.fillStyle="#b5b1a4",k.fillRect(S,N+11,440,1.5),k.fillStyle="#26282a"})}let tt=new Re(P);tt.colorSpace=de,tt.anisotropy=8;let J=new mt(new Ae(.35,.192),new fe({map:tt,roughness:.9}));J.rotation.x=-Math.PI/2+.12,J.position.set(.445,R+.027,-7.225),x.add(J),p.box(.445,R+.012,-7.225,.36,.02,.2,9144960,0,.12).box(.445,R+.012,-7.112,.38,.022,.012,11120558);for(let S=0;S<4;S++)p.rod([.445,R+.03,-7.29+S*.042],[.445,R+.042,-7.29+S*.042],.006,12173248,6)}p.box(.915,R+8e-4,-7.09,.2,.002,.066,I).box(.915,R+.0014,-7.09,.196,.002,.062,1316375).box(.952,R+8e-4,-6.99,.135,.002,.062,I).box(.952,R+.0014,-6.99,.131,.002,.058,1316375);for(let[P,k,B]of[["hukacka",.851,-7.09],["vysiel",.915,-7.09],["mapa",.979,-7.09],["pohlad",.92,-6.99],["vstat",.985,-6.99]])Y(k,B,.002,.012,.024,11844026,22),Y(k,B,.012,.016,.018,3817281,20),Y(k,B,.016,.018,.013,P==="hukacka"?3826372:3122810,18),$(P,k,B,.03);p.geo(new Ue(.05,.1,.15,20),9278098,new yt().makeTranslation(1.05,R+.075,-7.42)),Y(1.05,-7.42,0,.02,.115,7764859,24),p.rod([1.05,R+.06,-7.42],[1.26,R+.03,-7.46],.022,7172722,10),Y(1.17,-7.05,0,.004,.082,I,28),Y(1.17,-7.05,0,.012,.079,1908769,28),Y(1.17,-7.05,.01,.07,.036,1711133),Y(1.17,-7.05,.07,.078,.022,3817024),p.rod([1.19,R+.06,-7.05],[1.1,R+.066,-7.03],.022,9409685,14).rod([1.1,R+.066,-7.03],[1.075,R+.068,-7.025],.024,11747370,14),Dt("pbrzda",1.15,R+.05,-7.045,.085),p.box(-.8,2.425,-7.33,.2,.05,.34,1052946).box(-.8,2.475,-7.33,.06,.035,.3,1513498);for(let P of[-7.46,-7.2])p.box(-.8,2.462,P,.075,.05,.075,1513498);{let P=null;for(let k=0;k<=70;k++){let B=k/70,tt=B*75,J=[-.74+B*.12+Math.cos(tt)*.012,2.44-Math.sin(B*3.14)*.05+Math.sin(tt)*.012,-7.17+B*.2];P&&p.rod(P,J,.0035,789774,4),P=J}}p.box(-1.05,2.415,-7.38,.24,.01,.32,15723227),Dt("telefon",-.8,2.47,-7.33,.13),p.geo(new Pe(.34,.05,.3),c,new yt().makeRotationX(.35).setPosition(.62,u+.1,-7.3)),p.box(0,2.655,-7.9,2.3,.02,.03,11901530);let Mt=p,Vt=new Bt;Vt.rod([.62,u,-6.3],[.62,u+.34,-6.3],.05,5593434,12).box(.62,u+.02,-6.3,.42,.04,.42,3817024).box(.62,u+.42,-6.3,.48,.12,.46,2902627).box(.62,u+.82,-6.3+.27,.46,.66,.1,2902627,0,.14).box(.62,u+1.2,-6.3+.33,.28,.14,.08,2902627);for(let P of[-1,1])p.rod([P*1,2.68,-7.94],[P*.42,2.78,-7.88],.006,c);x.add(new mt(Mt.build(),f),new mt(Vt.build(),f));let Ht=1.5,zt=document.createElement("canvas");zt.width=1536*Ht,zt.height=324*Ht;let ce=new Re(zt);ce.colorSpace=de,ce.anisotropy=8;let Yt=new mt(new Ae(1.88,.3966),new ye({map:ce,toneMapped:!1}));Yt.rotation.x=z+.35,Yt.position.set(.36,W+.0146,X+.0212),x.add(Yt);{let P=z+.35,k=Math.sin(P),B=Math.cos(P),tt=new Bt,J=(O,N,Q=0)=>{let st=(O/1536-.5)*1.88,at=(.5-N/324)*.3966;return[.36+st,W+.0146+at*B-Q*k,X+.0212+at*k+Q*B]},S=(O,N,Q,st,at,pt,Et=20)=>tt.rod(J(O,N,Q),J(O,N,st),at,pt,Et),L=(O,N,Q,st,at,pt)=>{let Et=J(O,N,at/2);tt.geo(new Pe(Q/1536*1.88,st/324*.3966,at),pt,new yt().makeRotationX(P).setPosition(...Et))};for(let O of[20,452]){tt.rod(J(O,26,.028),J(O,206,.028),.008,1382426,10);for(let N of[26,206])S(O,N,0,.03,.009,789774,10)}S(96,262,0,.004,.03,3817024,26),S(96,262,.004,.026,.024,1382170,26),S(96,262,.026,.029,.018,2830129,22);for(let[O,N,Q,st]of[[884,40,288,12],[884,272,288,12],[746,156,12,244],[1022,156,12,244]])L(O,N,Q,st,.02,1777184);L(1066,236,40,62,.045,2106149),L(1066,214,34,12,.055,3817282);{let O=null;for(let N=0;N<=12;N++){let Q=N/12,st=J(1074+Math.sin(Q*3.1)*26,262+Q*46,.02+Math.sin(Q*3.14)*.03);O&&tt.rod(O,st,.0032,789774,5),O=st}}S(1332,226,0,.003,.026,5074842,24),S(1332,226,.003,.024,.019,1842988,22),S(1458,46,0,.006,.024,11120045,24),S(1458,46,.006,.01,.019,1711133,22),S(1478,226,0,.022,.022,1118739,22);let F=(O,N,Q,st)=>Dt(O,...J(N,Q,.01),st*1.88/1536);F("vysiel",232,112,120),F("osvetl",96,262,34),F("bat",291,266,34),F("vzdm",361,266,34),F("trolej",546,88,58),F("prud1",670,88,58),F("trolej2",546,242,58),F("prud2",670,242,58),F("rychlo",884,156,118),F("mikro",1066,236,40),F("lzb",1066,96,42),F("valec",1196,88,58),F("vzduch",1328,78,58),F("km",1202,240,46),F("jas",1332,226,26),F("kontrola",1458,46,26),F("hvzap",1440,118,26),F("hvvyp",1498,112,26),F("voltm",1478,226,30),x.add(new mt(tt.build(),f))}{let P=document.createElement("canvas");P.width=P.height=32;let k=P.getContext("2d");k.fillStyle="#fff",k.fillRect(0,0,32,32),k.fillStyle="#39403f",k.beginPath(),k.arc(16,16,5.5,0,7),k.fill();for(let vt of[-1,1])for(let[ct,Wt,Zt,se]of[[-6.05,-5.32,1.75,3.9]]){let Ot=new Re(P);Ot.wrapS=Ot.wrapT=Yn,Ot.repeat.set((Wt-ct)/.03,(se-Zt)/.03),Ot.colorSpace=de,Ot.anisotropy=8;let qt=new mt(new Ae(Wt-ct,se-Zt),new fe({map:Ot,color:e,roughness:.7}));qt.rotation.y=-vt*Math.PI/2,qt.position.set(vt*1.362,(Zt+se)/2,(ct+Wt)/2),x.add(qt)}let B=[],tt=[];for(let[vt,...ct]of w){let Wt=[ct[1][0]-ct[0][0],0,ct[1][2]-ct[0][2]],Zt=[ct[2][0]-ct[0][0],ct[2][1]-ct[0][1],0],Ot=(Wt[1]*Zt[2]-Wt[2]*Zt[1])*-vt<0?[ct[0],ct[2],ct[1],ct[0],ct[3],ct[2]]:[ct[0],ct[1],ct[2],ct[0],ct[2],ct[3]];for(let qt of Ot)B.push(...qt),tt.push(qt[2]/.03,qt[1]/.03)}let J=new Re(P);J.wrapS=J.wrapT=Yn,J.colorSpace=de,J.anisotropy=8;let S=new pe;S.setAttribute("position",new kt(B,3)),S.setAttribute("uv",new kt(tt,2)),S.computeVertexNormals(),x.add(new mt(S,new fe({map:J,color:e,roughness:.7})));let L=document.createElement("canvas");L.width=L.height=256;let F=L.getContext("2d");F.fillStyle="rgba(190,222,216,.1)",F.fillRect(0,0,256,256);for(let[vt,ct,Wt]of[[10,60,.26],[88,16,.2],[165,70,.15]]){let Zt=F.createLinearGradient(vt,0,vt+ct,ct*.35);Zt.addColorStop(0,"rgba(255,255,255,0)"),Zt.addColorStop(.5,`rgba(255,255,255,${Wt})`),Zt.addColorStop(1,"rgba(255,255,255,0)"),F.fillStyle=Zt,F.beginPath(),F.moveTo(vt+60,0),F.lineTo(vt+ct+60,0),F.lineTo(vt+ct,256),F.lineTo(vt,256),F.fill()}let O=new Re(L);O.colorSpace=de,y=new ye({map:O,transparent:!0,depthWrite:!1,side:Te});let N=new pe,Q=[],st=[],at=[],pt=vt=>{let ct=Q.length/3;vt.forEach(Wt=>Q.push(...Wt)),st.push(0,0,1,0,1,1,0,1),at.push(ct,ct+1,ct+2,ct,ct+2,ct+3)};for(let vt of[-1,1])pt([[vt*.04,2.68,-on(2.68)+.03],[vt*1.06,2.68,-on(2.68)+.03],[vt*1.06,3.87,-on(3.87)+.03],[vt*.04,3.87,-on(3.87)+.03]]),pt([[vt*1.352,2.66,-6.93],[vt*1.352,2.66,-6.31],[vt*1.352,3.425,-6.31],[vt*1.352,3.425,-6.93]]);N.setAttribute("position",new kt(Q,3)),N.setAttribute("uv",new kt(st,2)),N.setIndex(at);let Et=new mt(N,y);Et.renderOrder=5,x.add(Et)}let le=(P,k,B,tt,J=2303527)=>{let S=new re,L=new Bt;return tt?L.rod([0,0,0],[0,B*.55,0],.011,2895664,12).rod([0,B*.5,0],[0,B,0],.0145,4145988,14).rod([-.05,B+.008,0],[.04,B+.014,0],.0235,J,18).geo(new Ln(.0235,14,10),J,new yt().makeTranslation(-.05,B+.008,0)).geo(new Ln(.0235,14,10),J,new yt().makeTranslation(.04,B+.014,0)):L.rod([0,0,0],[0,B*.62,0],.024,8225411,14).rod([0,B*.6,0],[.1,B*.86,.03],.021,c,12).geo(new Ln(.026,12,10),12858154,new yt().makeTranslation(0,B*.66,0)),S.add(new mt(L.build(),f)),S.position.set(P,b+.05,k),S.userData.len=B,S};x.add(...Tt),x.add(le(.207,-7.305,.185,!0),le(.682,-7.296,.185,!0,14180378),le(1.05,-7.42,.24,!1));let G=x.clone();G.rotation.y=Math.PI,m.add(x,G);for(let P of[x,G]){let k=P.children.length;d.push({rev:P.children[k-3],power:P.children[k-2],brake:P.children[k-1]})}for(let P in Rt)Rt[P].push(G.getObjectByName(P));[x,G].forEach((P,k)=>{let B=k?-1:1,tt=new Bt,J=(L,F,O,N,Q,st,at)=>tt.box(L*B,F,O,N,Q,st,at),S=(L,F,O,N,Q,st)=>tt.rod([L*B,F,N],[L*B,O,N],Q,st,12);J(-.41,2.8,v,1.98,2.3,.07,e),J(.96,3.76,v,.76,.4,.07,e),J(1.36,2.8,v,.09,2.3,.07,e);for(let L of[.59,1.32])J(L,2.6,v,.05,1.92,.12,7172720);J(.955,3.57,v,.78,.05,.12,7172720),J(-1,2.3,v+.1,.5,1.3,.14,11449256),J(-.77,2.35,v+.18,.02,.14,.02,5593434);for(let L=0;L<6;L++)J(-1,1.85+L*.05,v+.172,.34,.015,.01,7172720);S(.35,1.9,2.4,v+.13,.07,12854813),S(.35,2.4,2.47,v+.13,.025,2236962),J(-.35,3,v+.05,.5,.35,.02,15328466),tt.rod([-.1*B,3.45,v+.04],[-.1*B,3.45,v+.075],.15,3356730,24).rod([-.1*B,3.45,v+.07],[-.1*B,3.45,v+.08],.13,15921382,24),J(-.1,3.495,v+.085,.012,.09,.006,c),J(-.065,3.45,v+.085,.07,.012,.006,c),k||tt.rod([-.75,u,-6],[-.75,u+.34,-6],.05,5593434,12).box(-.75,u+.02,-6,.42,.04,.42,3817024).box(-.75,u+.42,-6,.48,.12,.46,2902627).box(-.75,u+.82,-6+.27,.46,.66,.1,2902627,0,.14).box(-.75,u+1.2,-6+.33,.28,.14,.08,2902627),P.add(new mt(tt.build(),f))});let me=new Bt,$t=[];me.box(.96,u-.04,0,.8,.08,10.6,5593434);for(let P=-5.1;P<5.1;P+=.2)me.box(.96,u+.004,P,.74,.012,.03,7633274);g(me,1.4,-5.3,5.3,u,3.5,[[-4.59,-3.41,2.73,3.27],[-2.04,-.86,2.73,3.27],[.86,2.04,2.73,3.27],[3.41,4.59,2.73,3.27]],12040882),me.geo(new Pe(.62,.05,10.6),10988196,new yt().makeRotationZ(-.95).setPosition(1.26,3.72,0)).box(-.42,u-.05,0,2,.08,10.6,4869968).box(1.38,u-.05,0,.12,.08,10.6,4869968).box(.75,3.93,0,.8,.05,10.6,10988196).box(-.4,3.95,0,1.9,.05,10.6,9277836).box(-1.4,2.8,0,.06,2.4,10.6,8027770);let Kt=9412748,Pt=.58;for(let P of[-1,1]){me.rod([-.45,2.7,P*4],[.5,2.7,P*4],.72,Kt,28).rod([.5,2.7,P*4],[.56,2.7,P*4],.5,4870736,28).box(-.45,u+.18,P*4,1.9,.36,1.6,6055010).rod([Pt-.05,2.7,P*4],[Pt,2.7,P*4],.14,13222474,16);for(let k=0;k<6;k++){let B=k/6*6.283;me.rod([.56,2.7+Math.cos(B)*.14,P*4+Math.sin(B)*.14],[.56,2.7+Math.cos(B)*.49,P*4+Math.sin(B)*.49],.03,7963006,6)}}me.box(-.4,2.65,-2.72,1.9,1.95,.7,10725276).box(Pt-.02,2.7,-2.72,.03,1.6,.56,9343880).box(Pt+.005,2.7,-2.52,.03,.14,.03,2829871).box(Pt+.01,3.3,-2.72,.01,.12,.3,15911466);for(let P=0;P<4;P++)for(let k=0;k<9;k++){let B=u+.35+P*.42,tt=-1.95+k*.42;me.box(-.1,B,tt,.5,.26,.22,5913124).box(.2,B+.02,tt,.12,.18,.16,3093301).box(.24,B+.15,tt,.05,.03,.3,12088115)}for(let P=0;P<4;P++)me.rod([.34,u+.2+P*.42,-2.1],[.34,u+.2+P*.42,1.8],.018,12088115,6);{let P=new yt().makeRotationZ(.42).setPosition(-.3,3.72,-.1);me.geo(new Pe(1.7,.05,4.2),10133658,P)}me.rod([-.3,2.35,2.35],[-.3,2.35,2.95],.3,4876876,18).rod([.15,u+.5,2.3],[.15,u+.5,3],.2,4876876,18).box(-.2,u+.12,2.65,1.3,.24,.8,4869712);for(let[P,k]of[[.3,2.9],[.42,3.05],[.36,3.2]])me.rod([P,k,2.2],[P,k,5.1],.022,P>.4?12854813:10133664,8);for(let P of[3.42,3.5])me.rod([1.33,P,-5.1],[1.33,P,5.1],.02,7370357,8);for(let P of[-4.9,-2.3,2.1,4.9])me.box(Pt,2.8,P,.05,2.2,.05,6120289);let xe=new Bt;for(let P of[-3.6,0,3.6])xe.box(1,3.88,P,.12,.04,.7,16774360);m.add(new mt(me.build(),f),new mt(xe.build(),new ye({vertexColors:!0})));let Ft=document.createElement("canvas");Ft.width=Ft.height=64;let U=Ft.getContext("2d");U.strokeStyle="#6f7674",U.lineWidth=5,U.beginPath(),U.moveTo(0,0),U.lineTo(64,64),U.moveTo(64,0),U.lineTo(0,64),U.stroke();let C=new Re(Ft);C.wrapS=C.wrapT=Yn,C.repeat.set(62,32),C.colorSpace=de;let q=new mt(new Ae(4.4,2.2),new fe({map:C,alphaTest:.4,side:Te,roughness:.6}));q.rotation.y=Math.PI/2,q.position.set(Pt,2.78,-.1),m.add(q);let rt=document.createElement("canvas");rt.width=256,rt.height=128;let ot=rt.getContext("2d");ot.fillStyle="#f2ca2a",ot.fillRect(0,0,256,128),ot.fillStyle="#151515",ot.font="700 30px Arial",ot.textAlign="center",ot.fillText("VYSOK\xC9 NAP\xC4TIE",128,54),ot.font="700 22px Arial",ot.fillText("3 000 V / 25 000 V",128,94);let it=new Re(rt);it.colorSpace=de;let Nt=new mt(new Ae(.5,.25),new fe({map:it}));Nt.rotation.y=Math.PI/2,Nt.position.set(Pt+.012,3.05,.5),m.add(Nt);let _t=document.createElement("canvas");_t.width=512,_t.height=160;let bt=_t.getContext("2d");bt.fillStyle="#1f7a45",bt.fillRect(0,0,512,160),bt.strokeStyle="#ffffff",bt.lineWidth=8,bt.strokeRect(10,10,492,140),bt.fillStyle="#ffffff",bt.font="700 62px Arial",bt.textAlign="center",bt.textBaseline="middle",bt.fillText("DO VLAKU \u25B2",256,84);let ie=new Re(_t);ie.colorSpace=de;let dt=new mt(new Ae(.72,.225),new ye({map:ie}));dt.rotation.y=Math.PI,dt.position.set(.35,3.62,6.75),m.add(dt);let At=dt.clone();At.position.set(.96,3.74,5.2),At.scale.setScalar(.8),m.add(At),t.add(m);let Gt=new Ai(16777215,9406330,1.1),Xt=new Ri(16777215,1),Ct=[-6.3,-2.4,2.4,6.3].map(P=>{let k=new Lr(16769720,0,5.5,1.3);return k.position.set(Math.abs(P)>5?0:.95,3.75,P),i.add(k),k});i.add(Gt,Xt);let ee=new Lr(16758888,0,1.1,1.2);i.add(ee);let nt=zt.getContext("2d"),ne=1,V=0,St="",K=(P,k,B=0)=>{let tt=parseInt(P.slice(1),16),J=tt>>16,S=tt>>8&255,L=tt&255;return`rgb(${Math.min(255,J*(k+B))|0},${Math.min(255,S*(k+B*.8))|0},${Math.min(255,L*(k+B*.5))|0})`},j=P=>K(P,ne),xt=P=>K(P,ne,V*.62),ht=(P,k,B,tt,J,S="left",L=700)=>{nt.font=`${L} ${tt}px Arial`,nt.fillStyle=J,nt.textAlign=S,nt.fillText(P,k,B)},Ut=(P,k,B,tt,J,S=6)=>{nt.fillStyle=J,nt.beginPath(),nt.roundRect(P,k,B,tt,S),nt.fill()},jt=(P,k,B,tt)=>{nt.fillStyle=tt,nt.beginPath(),nt.arc(P,k,B,0,7),nt.fill()},ae=(P,k,B,tt,J,S)=>{nt.strokeStyle=S,nt.lineWidth=J,nt.beginPath(),nt.moveTo(P,k),nt.lineTo(B,tt),nt.stroke()},he=(P,k,B)=>{if(V<.02)return;let tt=nt.createRadialGradient(P,k,B*.5,P,k,B*1.5);tt.addColorStop(0,`rgba(255,190,110,${.26*V})`),tt.addColorStop(1,"rgba(255,170,90,0)"),nt.fillStyle=tt,nt.fillRect(P-B*1.5,k-B*1.5,B*3,B*3)},Qe=(P,k,B)=>{if(V<.02)return;let tt=nt.createRadialGradient(P,k-B*.5,B*.2,P,k,B*1.35);tt.addColorStop(0,"rgba(0,0,0,0)"),tt.addColorStop(1,`rgba(20,8,0,${.5*V})`),nt.fillStyle=tt,nt.fillRect(P-B,k-B,B*2,B*2)},Mn=(P,k,B,tt,J,S,L)=>{he(P+B/2,k+B/2,B*.7),Ut(P-5,k-5,B+10,B+10,j("#0a0b0b"),3),Ut(P,k,B,B,xt("#f1efe4"),2);let F=P+B*.46,O=k+B*.58,N=at=>(-215+200*at)*Math.PI/180,Q=xt("#23251f");nt.save(),nt.beginPath(),nt.rect(P,k,B,B),nt.clip(),nt.strokeStyle=xt("#4d8a55"),nt.lineWidth=2,nt.beginPath(),nt.arc(F,O,B*.46,N(.28),N(.75)),nt.stroke();for(let at=0;at<=20;at++){let pt=N(at/20),Et=B*.44,vt=at%5?B*.39:B*.34;ae(F+Math.cos(pt)*Et,O+Math.sin(pt)*Et,F+Math.cos(pt)*vt,O+Math.sin(pt)*vt,at%5?1.2:2.4,Q),at%5||ht(String(Math.round(J*at/20*10)/10),F+Math.cos(pt)*B*.25,O+Math.sin(pt)*B*.25,10,Q,"center",600)}ht(S,F+B*.28,O+B*.28,15,Q,"center"),ht(L,P+B*.12,k+B*.92,7,Q,"left",500);let st=N(Math.min(1.02,Math.max(0,tt/J)));ae(F-Math.cos(st)*B*.1,O-Math.sin(st)*B*.1,F+Math.cos(st)*B*.42,O+Math.sin(st)*B*.42,2.6,xt("#141514")),jt(F,O,6.5,xt("#202220")),jt(F,O,2.5,xt("#8a8c84")),nt.restore(),Qe(P+B/2,k+B/2,B/2)},ir=(P,k,B)=>{he(P+29,k+30,34),Ut(P-2,k-2,62,74,j("#8c9091"),3),Ut(P,k,58,44,xt("#efede3"),2),Ut(P,k+44,58,26,xt("#b9bcb9"),2);let tt=O=>(-150+120*O)*Math.PI/180,J=P+29,S=k+42,L=xt("#222222");nt.save(),nt.beginPath(),nt.rect(P,k,58,44),nt.clip();for(let O=0;O<=10;O++){let N=tt(O/10);ae(J+Math.cos(N)*31,S+Math.sin(N)*31,J+Math.cos(N)*(O%5?26:22),S+Math.sin(N)*(O%5?26:22),O%5?1:2,L)}let F=tt(B);ae(J,S,J+Math.cos(F)*28,S+Math.sin(F)*28,2,L),nt.restore(),jt(J,k+56,5,j("#111111"))},sr=(P,k,B,tt,J)=>{he(P,k,B),jt(P,k,B+6,j("#1b1d1e")),jt(P,k,B+3,j("#8a8f90")),jt(P,k,B,xt("#f0eee3"));let S=F=>(-225+270*Math.min(1,Math.max(0,F/J)))*Math.PI/180,L=xt("#202020");for(let F=0;F<=J*5;F++){let O=S(F/5),N=F%10?F%5?.88:.83:.76;ae(P+Math.cos(O)*B*.95,k+Math.sin(O)*B*.95,P+Math.cos(O)*B*N,k+Math.sin(O)*B*N,F%5?.9:2,L),F%10||ht(String(F/5),P+Math.cos(O)*B*.58,k+Math.sin(O)*B*.58,13,L,"center")}ht("bar",P,k+B*.62,11,L,"center"),tt.forEach((F,O)=>{let N=S(F);ae(P-Math.cos(N)*B*.2,k-Math.sin(N)*B*.2,P+Math.cos(N)*B*.86,k+Math.sin(N)*B*.86,3,xt(O?"#b02818":"#111111"))}),jt(P,k,5,L),Qe(P,k,B)},Vn=(P,k)=>{jt(P,k,4.5,j("#a09a90")),ae(P-3,k-2,P+3,k+2,1.5,j("#2b2d2e"))},di=(P,k,B,tt)=>{Ut(k-tt/2,B-8,tt,16,j("#101112"),2),nt.strokeStyle=j("#9ea3a3"),nt.lineWidth=1,nt.strokeRect(k-tt/2,B-8,tt,16),ht(P,k,B+1,9,xt("#e8e8e0"),"center",600)},Kr=(P,k,B,tt,J)=>{let S=.55+.45*ne,L=Ot=>K(Ot,S),F=L("#dfe6ea"),O=L("#8fa3b0"),N=L("#e8c53a"),Q=L("#e8402c"),st=Math.max(0,J.lim||0);Ut(P,k,B,tt,L("#06203c"),2),nt.strokeStyle=L("#1d4468"),nt.lineWidth=1.5;for(let Ot of[44,196])ae(P+Ot,k,P+Ot,k+164,1.2,L("#1d4468"));ae(P,k+164,P+B,k+164,1.2,L("#1d4468")),ae(P,k+24,P+44,k+24,1.2,L("#1d4468"));let at=P+120,pt=k+86,Et=70,vt=Ot=>(-234+288*Math.min(1,Math.max(0,Ot/180)))*Math.PI/180;nt.lineCap="butt",nt.lineWidth=6,nt.strokeStyle=L("#6f8391"),nt.beginPath(),nt.arc(at,pt,Et+5,vt(0),vt(st)),nt.stroke(),J.v>st+1&&(nt.strokeStyle=J.over?Q:L("#f08a24"),nt.lineWidth=9,nt.beginPath(),nt.arc(at,pt,Et+5,vt(st),vt(J.v)),nt.stroke());{let Ot=vt(st);ae(at+Math.cos(Ot)*(Et-8),pt+Math.sin(Ot)*(Et-8),at+Math.cos(Ot)*(Et+9),pt+Math.sin(Ot)*(Et+9),5,F)}for(let Ot=0;Ot<=180;Ot+=5){let qt=vt(Ot),It=Ot%20===0;ae(at+Math.cos(qt)*Et,pt+Math.sin(qt)*Et,at+Math.cos(qt)*(Et-(It?11:Ot%10?4:7)),pt+Math.sin(qt)*(Et-(It?11:Ot%10?4:7)),It?2.2:1,F),It&&ht(String(Ot),at+Math.cos(qt)*(Et-21),pt+Math.sin(qt)*(Et-21),11,F,"center",600)}let ct=J.over?Q:J.v>st+1?L("#f08a24"):F,Wt=vt(J.v);ae(at,pt,at+Math.cos(Wt)*36,pt+Math.sin(Wt)*36,8,ct),ae(at+Math.cos(Wt)*34,pt+Math.sin(Wt)*34,at+Math.cos(Wt)*(Et-7),pt+Math.sin(Wt)*(Et-7),3,ct),jt(at,pt,19,ct),ht(String(Math.round(J.v)),at,pt+1,20,ct===F?"#06203c":"#ffffff","center");let Zt=J.ciel>=0?J.ciel:-1;ht(Zt>=0?Zt>=1e3?(Zt/1e3).toFixed(1).replace(".",",")+" km":Math.round(Zt/10)*10+" m":"",P+22,k+13,10,F,"center",600);for(let Ot=0;Ot<=10;Ot++)ae(P+8,k+34+Ot*12,P+(Ot%5?14:18),k+34+Ot*12,1,O);if(Zt>=0){let Ot=Math.min(1,Math.log10(1+Zt/100)/Math.log10(26));Ut(P+22,k+34+120*(1-Ot),12,120*Ot,N,0)}let se=(Ot,qt,It,bn)=>{Ut(P+202,k+qt,56,24,L(It),2),ht(Ot,P+230,k+qt+13,11,L(bn),"center")};se("LS",8,"#153a5e","#dfe6ea"),se("MIREL",40,"#153a5e","#dfe6ea"),se(J.dir==="VZAD"?"VZAD":"VPRED",72,"#153a5e","#8fe0ae"),se(J.emerg?"BRZDA":J.brake?"BRZD\xCD":"VO\u013DNO",104,J.emerg?"#a5281d":"#153a5e","#dfe6ea"),se(J.hv===!1?"HV VYP":"HV ZAP",136,"#153a5e",J.hv===!1?"#f08a24":"#8fe0ae"),ht((J.st||"").slice(0,22)+(J.sd?"  "+J.sd:""),P+8,k+178,12,F,"left",600),ht(J.nl?"R\xFDchlos\u0165 "+J.nl:J.gr||"",P+8,k+195,11,O,"left",500),ht("350 001-4",P+8,k+211,10,O,"left",500),ht(J.time,P+B-8,k+207,18,F,"right")};function jr(P,k){let B=P.osv===void 0?2:P.osv;k=Math.round(k*20)/20,ee.position.set(...P.sed===1?[-.42,2.8,7.42]:[.42,2.8,-7.42]),ee.intensity=k*B*.12;let tt=[P.time,P.st,Math.round(P.v*2),Math.round(P.kv*30),Math.round(P.i1/8),Math.round(P.pipe*25),Math.round(P.cyl*25),P.power>0,P.brake>0,P.emerg,P.over,P.hv,Math.floor((P.km||0)*10),P.lim,P.nl,P.sd,P.dir,P.gr,Math.round((P.ciel??-1)/10),k,B].join();if(tt===St)return;St=tt,ne=1-k*.86,V=k*[0,.5,.85,1.2][B],nt.setTransform(Ht,0,0,Ht,0,0),nt.textBaseline="middle",nt.fillStyle=j("#191b1c"),nt.fillRect(0,0,1536,324);for(let S of[474,736,1114,1400])ae(S,4,S,320,4,j("#090a0a")),ae(S+3,4,S+3,320,1,j("#3a3e40"));Ut(6,6,462,212,j("#0c0d0e"),6),Ut(30,12,414,200,j("#2b2e30"),4),ht("KAPSCH",372,28,17,xt("#d2a63c")),Ut(46,44,196,66,"#040706",3),nt.strokeStyle=j("#8d9294"),nt.lineWidth=1,nt.strokeRect(40,38,208,78),nt.save(),nt.beginPath(),nt.rect(48,46,192,62),nt.clip(),ht(P.time+"  350 001-4",56,64,19,"#37c79a","left",600),ht((P.st||"").slice(0,20),56,91,16,"#2fae88","left",600),nt.restore();let J=(S,L,F,O,N,Q,st)=>{Ut(S,L,F,O,K(N,ne,V*.28),2),Q&&ht(Q,S+F/2,L+O/2+1,10,K(st,ne,V*.4),"center")};nt.strokeStyle=j("#c8cccc"),nt.lineWidth=1,nt.strokeRect(42,134,212,66),nt.strokeRect(264,40,88,140),nt.strokeRect(364,40,62,140);for(let S=0;S<8;S++)J(46+S*26,138,23,27,S<4?"#d9822f":"#3a97dc",S<4?["TM","\u25C1","ZN",""][S]:"\u263E","#f6efe0"),J(46+S*26,169,23,27,S===0?"#a3262a":S<4?"#d9822f":"#3a97dc","","#fff");for(let S=0;S<5;S++){for(let L=0;L<3;L++)J(268+L*28,44+S*27,24,23,"#b9b8a4",S<3?String(S*3+L+1):S===3?"*0#"[L]:"",S<3?"#0c8a5c":"#5d6054");for(let L=0;L<2;L++)J(368+L*28,44+S*27,24,23,S===1?"#2fa572":"#b9b8a4",S===1?"EN":"","#0b3a28")}ht("OSVETLENIE PR\xCDSTROJOV",96,308,11,xt("#e8e8e0"),"center",600),ir(262,232,P.hv===!1?.42:.62),ir(332,232,.72);for(let[S,L,F,O,N,Q,st]of[[494,36,P.kv,4,"TROLEJ. NAP\xC4TIE ~","kV","E\u017D"],[618,36,P.i1,1200,"TRAK. PR\xDAD I","A","E\u017D"],[494,190,P.kv*.98,4,"TROLEJ. NAP\xC4TIE =","kV","E\u017D"],[618,190,P.i1*.98,1200,"TRAK. PR\xDAD II","A","E\u017D"]])Mn(S,L,104,F,O,Q,st),Ut(S+2,L-24,100,15,xt("#dcc63a"),2),ht(N,S+52,L-16,9,"#17191a","center",700);Kr(752,46,264,220,P),Ut(1030,14,74,166,j("#0a0b0c"),3),nt.strokeStyle=j("#303436"),nt.lineWidth=2,nt.strokeRect(1030,14,74,166),Ut(1038,26,58,40,"#140404",2),ht(String(Math.round(P.lim||0)),1067,47,30,P.over?"#ff5a3a":"#e8331f","center"),jt(1050,92,6,"#3f63ff"),jt(1084,92,6,P.over?"#ffb02a":"#3a2c10"),jt(1050,120,6,P.emerg?"#ff3a28":"#3a1210"),jt(1084,120,6,P.hv===!1?"#3a1210":"#2fd07a"),di("VLAKOV\xDD ZAB.",1067,152,66),ht("Rad 350",1067,300,10,j("#8d9294"),"center",500),sr(1196,88,52,[P.pipe,P.cyl],10),sr(1328,78,52,[8.6],12),di("POTRUBIE / VALEC",1196,162,98),di("VZDUCHOJEM",1328,152,84),Ut(1156,190,92,104,j("#0d0e0f"),4),Ut(1166,200,72,84,K("#27331d",Math.max(ne,.25),V*.5),2);{let S=K("#a9c24a",Math.max(ne,.4),V*.4);ht((P.km||0).toFixed(1).replace(".",","),1202,228,20,S,"center"),ht("km",1202,252,12,S,"center"),ht(P.hv===!1?"VYP":"HV",1202,272,11,S,"center")}di("JAS",1332,262,44);for(let[S,L,F]of[[1458,82,34],[1436,152,50],[1500,146,40]])Ut(S-F/2,L-6,F,12,j("#d8cf2c"),1);ht("HV ZAP",1436,153,8,j("#1a1a1a"),"center"),ht("HV VYP",1500,147,8,j("#1a1a1a"),"center");for(let[S,L]of[[1440,118],[1498,112]])jt(S,L,20,j("#b0b4b4"));jt(1440,118,15,P.hv===!1?j("#1f6a40"):K("#2fc274",Math.max(ne,.45),V*.3)),jt(1498,112,15,P.hv===!1||P.emerg?K("#f0444c",Math.max(ne,.8)):j("#a8303a"));for(let[S,L]of[[1430,186],[1510,184],[1428,268],[1508,262]])jt(S,L,4,j("#c9cdcd"));for(let[S,L]of[[1506,206],[1500,244]])jt(S,L,5,j("#d8cf2c"));for(let S of[484,728,746,1022,1106,1124,1392,1412,1526])for(let L of[8,316])Vn(S,L);for(let S of[14,460])Vn(S,228);ce.needsUpdate=!0}let rs=[[-1.2,1.2,-6.72,-5.4],[.74,1.16,-5.6,-4.9],[.74,1.2,-5,5],[.74,1.16,4.9,5.6],[-1.2,1.2,5.4,6.72]],rr=[{x:.62,z:-6.42,yaw:0},{x:-.62,z:6.42,yaw:Math.PI}];return{scene:i,sklo:y,znaky:[dt,At],panel:jr,levers:d,prvky:lt,gomb:Rt,hemi:Gt,sun:Xt,lamp:Ct,seats:rr,can:(P,k)=>rs.some(B=>P>=B[0]&&P<=B[1]&&k>=B[2]&&k<=B[3])&&!rr.some(B=>Math.hypot(P-B.x,k-(B.z+Math.sign(-B.z)*.12))<.36)&&!(Math.hypot(P+.75,k+6.05)<.4),eyeSit:3.08,eyeStand:u+1.68,standAt:[{x:.02,z:-6.3},{x:-.02,z:6.3}]}}var mg=[{id:"hlavna",nazov:"Skri\u0148a",diely:[Ur,11014166,10293269,8129809]},{id:"pas",nazov:"P\xE1s a dvere",diely:[es]},{id:"kabina",nazov:"Kab\xEDny",diely:[aa]},{id:"ram",nazov:"R\xE1m",diely:[zr,4936021]},{id:"strecha",nazov:"Strecha",diely:[Hl,10726318]},{id:"podvozok",nazov:"Podvozky",diely:[4869970]},{id:"doplnky",nazov:"Zbera\u010De",diely:[Vs]}],Ku={id:"350",nazov:"Rad 350 \u201EGorila\u201C",popis:"Elektrick\xFD ru\u0161e\u0148, 4 000 kW, 160 km/h",spec:Ju,farby:mg,exterier:dg,interier:pg};var Nr=[Ku];var vn={len:24.5,bogie:8.6,wheel:.46,mass:41e3,brake:43e3},et=1.25,Ve=1.41,qe=1.34,Se=11.95,ha=3.46,ua=1.86,xg=2.06,gg=2.98,Le=i=>(i-4.5)*ua,zn=11736347,ci=15787724,vg=8817550,Un=2369578,la=1316118,Ie=12172731,Nn=(i=0,t=9,e=1.36,n=xg,s=gg)=>{let r=[];for(let o=i;o<=t;o++)r.push([Le(o)-e/2,Le(o)+e/2,n,s]);return r},Qu=()=>[-1,1].map(i=>[i*11.2-.23,i*11.2+.23,2.12,2.95]);function tf(i,t,e,n,s,r,o){let a=[n,s];for(let l of o)a.push(l[0],l[1]);a.sort((l,c)=>l-c);for(let l=1;l<a.length;l++){let c=a[l-1],h=a[l];if(h-c<1e-4)continue;let u=o.find(f=>(c+h)/2>f[0]&&(c+h)/2<f[1]);for(let[f,d,m]of r)for(let[g,x]of u?[[f,Math.min(d,u[2])],[Math.max(f,u[3]),d]]:[[f,d]])if(x-g>1e-4){let p=[[t,g,h],[t,g,c],[t,x,c],[t,x,h]];i.quad(...e>0?p:p.reverse(),m)}}}var Vl=(i,t,[e,n,s,r],o,a,l,c)=>{let h=(e+n)/2,u=(s+r)/2;i.box(t*o,s,h,l,a,n-e+a,c).box(t*o,r,h,l,a,n-e+a,c).box(t*o,u,e,l,r-s,a,c).box(t*o,u,n,l,r-s,a,c)};function Gs({L:i,P:t,pas:e,batoz:n}){let s=new Bt,r=new Bt,o=12,a=[],l=e||[[.96,1.92,zn],[1.92,3.12,ci],[3.12,3.34,zn]];for(let c=0;c<=o;c++){let h=c/o*Math.PI;a.push([Math.sign(Math.cos(h))*Math.abs(Math.cos(h))**.62*Ve,3.34+Math.sin(h)**.72*.7])}for(let c=0;c<o;c++){let[h,u]=a[c],[f,d]=a[c+1];s.quad([h,u,Se],[h,u,-Se],[f,d,-Se],[f,d,Se],c===0||c===o-1?7304568:vg)}for(let[c,h]of[[-1,i],[1,t]]){let u=[...h,...Qu()];tf(s,c*Ve,c,-Se,Se,l,u);for(let f of u){Vl(s,c,f,Ve,.045,.04,Ie);let d=c*(Ve-.012),m=[[d,f[2],f[1]],[d,f[2],f[0]],[d,f[3],f[0]],[d,f[3],f[1]]];r.quad(...c>0?m:m.reverse(),1780272),f[1]-f[0]>1&&s.box(c*Ve,f[3]-.26,(f[0]+f[1])/2,.03,.025,f[1]-f[0],Ie)}for(let f of[-1,1]){let d=f*11.2;for(let m of[-.41,.41])s.box(c*Ve,2.18,d+m,.02,2,.018,Un);s.box(c*Ve,3.17,d,.02,.018,.82,Un);for(let m of[-.52,.52])s.rod([c*1.46,1.45,d+m],[c*1.46,2.75,d+m],.015,Ie);s.box(c*1.43,2.02,d-.28,.04,.03,.12,Ie);for(let[m,g]of[[.5,1.36],[.82,1.32]])s.box(c*g,m,d,.26,.035,.76,Un);s.box(c*1.25,.72,d-.38,.1,.5,.02,Un).box(c*1.25,.72,d+.38,.1,.5,.02,Un),s.box(c*(Ve+.004),2.5,f*9.95,.01,.62,.5,13095122),Vl(s,c,[f*9.95-.25,f*9.95+.25,2.19,2.81],Ve,.035,.03,Ie)}s.box(c*(Ve+.004),1.92,0,.012,.025,2*Se,14201946).box(c*1.36,.93,0,.1,.1,2*Se,Un)}if(n)for(let c of[-1,1]){s.box(c*(Ve+.02),2.16,n,.05,2.1,1.9,14472122);for(let h=-4;h<=4;h++)s.box(c*(Ve+.05),2.16,n+h*.21,.015,2,.03,12169625);s.box(c*(Ve+.05),3.24,n-.6,.05,.05,3.4,Un).box(c*(Ve+.05),2.1,n+.8,.05,.3,.04,Ie)}for(let c of[-1,1]){let h=[0,2.2,c*Se],u=[[Ve,.96],[Ve,3.34],...a,[-Ve,3.34],[-Ve,.96]];for(let f=0;f<u.length;f++){let d=u[f],m=u[(f+1)%u.length],g=[h,[d[0],d[1],c*Se],[m[0],m[1],c*Se]];s.tri(...c>0?g:[g[0],g[2],g[1]],9310486)}s.box(0,2.32,c*(Se+.005),.86,2.02,.03,4936020).box(0,2.6,c*(Se+.025),.42,.8,.02,1185819);for(let f of[-1,1])s.rod([f*.56,1.3,c*(Se+.17)],[f*.56,3.3,c*(Se+.17)],.15,la,12),s.rod([f*.875,1.05,c*(Se-.1)],[f*.875,1.05,c*12.18],.09,Un,12).rod([f*.875,1.05,c*12.18],[f*.875,1.05,c*12.24],.24,3883075,18),s.box(f*1.2,1.45,c*(Se+.02),.16,.16,.05,7998476);s.rod([-.56,3.38,c*(Se+.17)],[.56,3.38,c*(Se+.17)],.15,la,12).rod([0,1,c*Se],[0,.95,c*12.34],.05,Un,8).rod([0,1,c*12.3],[0,.6,c*12.26],.04,Un,8);for(let f of[-.38,.38])s.rod([f,.98,c*12],[f*.9,.62,c*12.2],.028,la,6)}s.quad([-1.36,.96,-Se],[1.36,.96,-Se],[1.36,.96,Se],[-1.36,.96,Se],Un);for(let[c,h,u,f,d,m]of[[-.85,-3.2,.7,.5,2.2,3817282],[.85,-2.6,.7,.45,1.5,3356730],[.8,1.1,.75,.5,2,3817282],[-.85,1.6,.7,.4,1.6,3027765]])s.box(c,.93-f/2,h,u,f,d,m);s.rod([0,.62,3.2],[0,.62,5.2],.2,4870227,14).rod([-.4,.55,-5.2],[-.4,.55,-4.4],.17,4870227,14);for(let c of[-9.9,-5,0,5,9.9])s.box(0,4.06,c,.5,.1,.42,7304568);return{telo:s.build(),sklo:r.build()}}var ca=null,ju=[.75,.5].map(i=>new fe({vertexColors:!0,roughness:i,metalness:.25}));function Fr(){if(!ca){let e=new Bt,n=new Bt,s=3949125;for(let r of[-1,1]){e.box(r*1,.6,0,.13,.17,3.3,s).box(r*1,.45,0,.17,.2,.9,s);for(let o of[-1.3,1.3]){e.box(r*1.03,.46,o,.2,.25,.3,2961972).rod([r*1.12,.46,o],[r*1.16,.46,o],.1,9080721,12);for(let a of[-.27,.27])for(let l=0;l<4;l++)e.rod([r*1.03,.46+l*.05,o+a],[r*1.03,.49+l*.05,o+a],.07,l%2?7830912:5593950,8)}for(let o=0;o<6;o++)e.rod([r*1.03,.42+o*.075,0],[r*1.03,.465+o*.075,0],.13,o%2?8357256:5922915,12)}e.box(0,.62,0,2,.2,.5,s);for(let r of[-1.62,1.62])e.box(0,.6,r,2,.12,.1,s);for(let r of[-1,1])n.rod([r*.69,0,0],[r*.82,0,0],.46,8815228,28).rod([r*.675,0,0],[r*.69,0,0],.488,10132896,28).rod([r*.82,0,0],[r*.825,0,0],.38,3814963,24).rod([r*.825,0,0],[r*.86,0,0],.12,7170146,12);n.rod([-.7,0,0],[.7,0,0],.08,4867393,8);for(let r of[-.3,.3])n.rod([r-.05,0,0],[r+.05,0,0],.3,9409169,20);ca=[e.build(),n.build()]}let i=new re,t=new mt(ca[0],ju[0]);return t.castShadow=!0,i.add(t),i.userData.wheels=[-1.3,1.3].map(e=>{let n=new mt(ca[1],ju[1]);return n.position.set(0,.46,e),n.castShadow=!0,i.add(n),n}),i}function Ws({L:i,P:t,zad:e,steny:n=14867659,spodok:s=10259310,podlaha:r=5988194,koberec:o=7023150,zaves:a=10104618}){let l=new Bt,c=Se-.04;l.quad([-qe,et,c],[qe,et,c],[qe,et,-c],[-qe,et,-c],r),o&&l.box(o[1]??0,et+.004,0,.56,.008,18.5,o[0]??o);let h=[[-qe,3.2],[-1.12,3.4],[-.6,ha],[.6,ha],[1.12,3.4],[qe,3.2]];for(let u=1;u<h.length;u++)l.quad([h[u-1][0],h[u-1][1],-c],[h[u][0],h[u][1],-c],[h[u][0],h[u][1],c],[h[u-1][0],h[u-1][1],c],15723746);for(let[u,f]of[[-1,i],[1,t]]){let d=[...f,...Qu()];tf(l,u*qe,-u,-c,c,[[et,1.9,s],[1.9,3.2,n]],d);for(let m of d)if(Vl(l,u,m,1.372,.03,.075,la),m[1]-m[0]>1){if(l.box(u*(qe-.03),m[2]-.02,(m[0]+m[1])/2,.09,.03,m[1]-m[0]+.1,Ie),a)for(let g of[0,1])for(let x=0;x<4;x++)l.box(u*(qe-.035-x%2*.012),(m[2]+m[3])/2+.03,m[g]+(g?-1:1)*(.02+x*.035),.012,m[3]-m[2]+.1,.036,x%2?a:new Lt(a).multiplyScalar(.8).getHex());l.rod([u*(qe-.04),m[3]+.09,m[0]-.05],[u*(qe-.04),m[3]+.09,m[1]+.05],.009,Ie)}l.box(u*(qe-.02),et+.09,0,.05,.16,18.6,4869455)}return[-1,1].forEach((u,f)=>{let[d,m]=e[f],g=9.35,x=10.55,p=u*(g+x)/2;for(let v of[-1,1])l.box(v*.88,2.35,u*(c-.02),.94,2.24,.03,14275780).box(v*.43,2.27,u*(c-.03),.05,2.08,.06,9410197).box(v*.46,2.27,u*12.13,.05,2.1,.4,1908513).box(v*.445,2.27,u*12.02,.05,2.06,.03,3422266).box(v*.445,2.27,u*12.14,.05,2.06,.03,3422266).box(v*.445,2.27,u*12.26,.05,2.06,.03,3422266);l.box(0,3.38,u*(c-.02),.9,.18,.03,14275780).box(0,3.29,u*(c-.03),.9,.05,.06,9410197).box(0,3.33,u*12.13,.96,.06,.4,1908513).box(0,et-.02,u*12.1,.92,.05,.46,7172981);for(let v=0;v<5;v++)l.box(0,et+.008,u*(11.95+v*.075),.8,.006,.02,9278614);for(let[v,y]of[[-qe,d],[m,qe]]){if(y-v<.1)continue;l.box((v+y)/2,2.34,p,y-v,2.2,x-g,14275263);let _=v<-1?y+.008:v-.008,E=v<-1?1:-1;l.box(_,2.25,p,.014,1.95,.62,12166527).box(_+E*.02,2.2,p-.22,.03,.03,.1,Ie).box(_+E*.006,2.95,p,.012,.14,.2,2382246)}for(let v of[g,x]){l.box((Math.max(-qe,d)+Math.min(qe,m))/2,3.38,u*v,m-d,.12,.05,9410197);for(let y of[d,m])Math.abs(y)<1.3&&l.box(y,2.3,u*v,.04,2.1,.07,9410197)}for(let v of[-1,1])l.box(v*(qe-.02),2,u*11.2,.04,.03,.14,Ie).box(v*1.05,et+.006,u*11.2,.5,.012,.7,3882817);l.box(-.9,1.75,u*(c-.14),.4,.9,.2,8357766),l.rod([1.1,1.5,u*(c-.1)],[1.1,1.95,u*(c-.1)],.07,12854813,12)}),l}function ef(i){let t=new Bt,e=10199972,n=2.04,s=et+n/2;t.box(0,et+.42,0,i,.84,.028,e).box(0,et+.42,.016,i-.2,.6,.006,8818319).box(0,et+.42,-.016,i-.2,.6,.006,8818319).box(0,et+n-.09,0,i,.18,.028,e);for(let r of[-1,1])t.box(r*(i/2-.06),s,0,.12,n,.028,e).box(r*(i/2-.125),et+1.35,0,.014,1.02,.034,2500907);t.box(0,et+.85,0,i-.24,.014,.034,2500907).box(0,et+n-.19,0,i-.24,.014,.034,2500907);for(let r of[-1,1])t.box(i/2-.07,et+1,r*.03,.03,.26,.03,Ie);return t.build()}function Xs(i,t=-9,e=9){let n=new Bt;for(let s of i)for(let r=t;r<=e+.01;r+=1.86)n.box(s,ha-.03,r,.14,.03,1.2,16774102);for(let s of[-1,1])n.box(0,ha-.03,s*11.2,.3,.03,.3,16774102);return n.build()}function fa(i,t,e,n,s,r=.47,o=!0){let a=new Lt(s).multiplyScalar(.78).getHex();if(i.box(t,et+.4,e+n*.02,r,.13,.47,s).box(t,et+.29,e,r-.04,.1,.42,3356730).box(t,et+.8,e-n*.25,r,.74,.1,s,0,-n*.13).box(t,et+1.2,e-n*.29,r*.72,.16,.09,a,0,-n*.13).box(t,et+1.22,e-n*.245,r*.66,.13,.01,15525850,0,-n*.13).box(t,et+.12,e-n*.05,.08,.24,.3,5593435),o)for(let l of[-1,1])i.box(t+l*(r/2+.005),et+.64,e+n*.02,.035,.04,.34,2500907)}function nf(i,t,e,n,s,r=.6,o=[8006180,2903920,3626298,3354670,9071162,5922662]){let a=t*1.1;for(let l of[-.16,-.05,.06,.17])i.rod([a+l,3.06,e],[a+l,3.06,n],.01,Ie,5);for(let l=e;l<=n+.01;l+=(n-e)/Math.max(1,Math.round((n-e)/1.86)))i.box(a,3.05,l,.46,.03,.025,8225669);for(let l=e+.35;l<n-.3;l+=.62)if(s()<r){let c=.17+s()*.08,h=o[s()*o.length|0];i.box(a,3.07+c/2,l,.32,c,.38+s()*.16,h,(s()-.5)*.2),i.box(a-t*.165,3.07+c*.6,l,.015,.02,.12,1381653)}}var sf=[15251606,14460547,15779494,13209450,14921868,11039053],rf=[2759700,4861984,7031340,11569744,1446415,10131088,8010268],of=[3099243,9187119,4153157,13222836,4472892,12024372,6965874,2783878,14276303,8007498,5529706],af=[2371658,2829102,4997688,3820131,7038038];var _n=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},_g=new Ln(1,12,9),yg=new Ln(1,7,5),Me=(i,t,e,n,s,r,o,a,l,c)=>i.geo(c?yg:_g,l,new yt().makeScale(r,o,a).setPosition(e,n,s).premultiply(t)),an=(i,t,e,n,s,r,o,a=8)=>{let l=new H(...e),c=new H(...n),h=c.clone().sub(l),u=h.length();i.geo(new Ue(r,s,u,a,1),o,new yt().compose(l.add(c).multiplyScalar(.5),new Ne().setFromUnitVectors(new H(0,1,0),h.normalize()),new H(1,1,1)).premultiply(t))},Je=(i,t,e,n,s,r,o,a,l,c=0)=>i.geo(new Pe(r,o,a),l,new yt().makeRotationX(c).setPosition(e,n,s).premultiply(t));function da(i,t,e,n,s){an(i,t,[0,e-.13,n+.01],[0,e-.02,n],.052,.048,s.plet),Me(i,t,0,e+.075,n-.005,.078,.108,.094,s.plet),Me(i,t,0,e+.065,n-.1,.013,.021,.017,s.plet,1);for(let r of[-1,1])Me(i,t,r*.03,e+.09,n-.09,.012,.0085,.008,16052714,1),Me(i,t,r*.03,e+.09,n-.0965,.0055,.0062,.004,2759956,1),Je(i,t,r*.031,e+.108,n-.092,.027,.005,.008,s.vlasy),Me(i,t,r*.078,e+.075,n+.005,.011,.026,.016,s.plet,1);if(Je(i,t,0,e+.024,n-.089,.036,.007,.008,s.zena?11552063:10246730),s.ciapka&&(i.geo(new Ue(.118,.092,.06,18),s.ciapka,new yt().makeRotationX(.06).setPosition(0,e+.165,n).premultiply(t)),an(i,t,[0,e+.128,n],[0,e+.145,n],.094,.094,11017244,18),Je(i,t,0,e+.125,n-.115,.13,.008,.07,1184274,.25),Me(i,t,0,e+.165,n-.1,.016,.018,.008,14266954,1)),!s.plesaty&&(Me(i,t,0,e+.115,n+.016,.086,s.ciapka?.06:.088,.094,s.vlasy),s.zena)){Me(i,t,0,e+.02,n+.052,.082,.13,.055,s.vlasy);for(let r of[-1,1])Me(i,t,r*.074,e+.03,n+.02,.022,.1,.045,s.vlasy,1)}if(s.okuliare)for(let r of[-1,1])i.geo(new Ns(.019,.0028,5,14),1447446,new yt().makeTranslation(r*.031,e+.09,n-.103).premultiply(t));if(s.sluch)for(let r of[-1,1])Me(i,t,r*.088,e+.075,n+.005,.02,.036,.032,1776413,1)}var Gl=i=>{let t=i()<.5;return{zena:t,plet:sf[i()*sf.length|0],vlasy:rf[i()*rf.length|0],hore:of[i()*of.length|0],dole:af[i()*af.length|0],topanky:i()<.6?1841689:13815752,plesaty:!t&&i()<.14,okuliare:i()<.25,sluch:i()<.15,m:.93+i()*.13}},qs=class{constructor(t){this.b=new Bt,this.pa=[],this.r=_n(t),this.n=0}fix(t,e){for(;this.pa.length*3<this.b.p.length*4;)this.pa.push(t.x,t.y,t.z,e)}sedi(t,e,n,s,r){let{b:o,r:a}=this,l=Gl(a),c=l.m,h=new yt().makeRotationY(s+(a()-.5)*.12).scale(new H(c,c,c)).setPosition(t,e+.47*(1-c),n),u=.05+a()*.06;r=r||["nic","mobil","kniha","nic","mobil","notes","kava"][a()*7|0],this.n++,Me(o,h,0,.56,.08,.175,.115,.16,l.dole),Me(o,h,0,.77,.1+u*.4,.165,.27,.115,l.hore),Me(o,h,0,.95,.1+u,.195,.1,.1,l.hore),!l.zena&&a()<.4&&Je(o,h,0,.9,0+u,.07,.2,.02,15328990,.12);for(let m of[-1,1]){let g=.075+a()*.06;an(o,h,[m*.085,.55,.03],[m*g*1.1,.55,-.4],.085,.062,l.dole,9),Me(o,h,m*g*1.1,.55,-.4,.063,.063,.063,l.dole,1),an(o,h,[m*g*1.1,.54,-.41],[m*g,.09,-.36],.058,.043,l.dole),Me(o,h,m*g,.045,-.41,.045,.045,.125,l.topanky,1)}if({nic:[[-.07,.65,-.17],[.07,.66,-.19]],mobil:[[-.09,.66,-.16],[.06,.8,-.26]],kniha:[[-.09,.76,-.27],[.09,.76,-.27]],notes:[[-.09,.68,-.3],[.09,.68,-.3]],kava:[[-.09,.65,-.16],[.12,.83,-.26]],je:[[-.13,.79,-.34],[.13,.82,-.32]]}[r].forEach((m,g)=>{let x=g?1:-1,p=[x*.235,.74,.03];Me(o,h,x*.185,.955,.1+u,.062,.062,.062,l.hore,1),an(o,h,[x*.19,.95,.1+u],p,.054,.045,l.hore),Me(o,h,...p,.046,.046,.046,l.hore,1),an(o,h,p,m,.043,.032,l.hore),Me(o,h,...m,.035,.028,.045,l.plet,1)}),r==="mobil"&&Je(o,h,.045,.85,-.28,.07,.14,.009,1052948,-.35),r==="kniha")for(let m of[-1,1])Je(o,h,m*.065,.8,-.3,.125,.19,.012,m>0?15789280:15131091,-.6);r==="notes"&&(Je(o,h,0,.64,-.32,.31,.015,.21,10132897),Je(o,h,0,.745,-.44,.31,.2,.01,2763824,-.25)),r==="kava"&&an(o,h,[.11,.8,-.3],[.11,.9,-.3],.028,.036,15921128,10),r==="je"&&(Je(o,h,.13,.82,-.4,.008,.008,.16,13225168),Je(o,h,-.13,.79,-.42,.01,.008,.16,13225168));let d=new H(0,1,.09+u).applyMatrix4(h);this.fix(d,0),da(o,new yt().makeRotationX(r==="nic"?0:-.22).setPosition(0,1.11,.08+u).premultiply(h),0,0,l),this.fix(d,1+a()*60)}lezi(t,e,n){let{b:s,r}=this,o=Gl(r),a=new yt().setPosition(t,e,n),l=[9187124,3099256,6975314,8022666][r()*4|0];Me(s,a,0,.05,0,.62,.12,.22,l),Me(s,a,.45,.04,0,.42,.09,.17,l),Me(s,a,.78,.07,.02,.09,.12,.13,l,1),an(s,a,[-.62,.06,0],[-.42,.06,0],.07,.15,o.hore,10);let c=r()<.5?1:-1;this.fix(new H,0),da(s,new yt().makeRotationZ(Math.PI/2).multiply(new yt().makeRotationY(c>0?Math.PI/2:.9*Math.PI)).setPosition(-.66,.1,0).premultiply(a),0,0,{...o,okuliare:!1,sluch:!1}),this.fix(new H,0),this.n++}stoji(t,e,n,s,r={}){let o={...Gl(this.r),...r},a=new yt().makeRotationY(s).setPosition(t,e,n),l=this.b;cf(l,a,o);for(let h of[-1,1])lf(l,new yt().makeTranslation(h*.09,.88,0).premultiply(a),o),hf(l,new yt().makeRotationX(.75).setPosition(h*.21,1.41,0).premultiply(a),o,h);let c=new H(0,1.5,0).applyMatrix4(a);this.fix(c,0),da(l,a,1.57,0,o),this.fix(c,1+this.r()*60),this.n++}build(){let t=this.b.build();return t.setAttribute("pa",new kt(this.pa,4)),t}};function cf(i,t,e){if(Me(i,t,0,.93,0,.165,.13,.115,e.dole),an(i,t,[0,.9,0],[0,1.4,0],.15,.165,e.hore,14),Me(i,t,0,1.4,0,.2,.1,.105,e.hore),e.uniforma){Je(i,t,0,1.3,-.145,.09,.22,.03,15789800,.05),Je(i,t,0,1.28,-.163,.035,.2,.012,11017244,.05);for(let n of[1,1.08,1.16])Me(i,t,.02,n,-.155,.011,.011,.008,14266954,1);Je(i,t,.1,1.31,-.13,.06,.018,.02,15328990),Je(i,t,-.24,.86,.02,.09,.2,.26,3810328),an(i,t,[-.22,.95,.02],[.15,1.46,0],.012,.012,3810328,5)}e.zastera&&Je(i,t,0,.9,-.15,.3,.55,.02,15921386)}function lf(i,t,e){an(i,t,[0,.02,0],[0,-.42,0],.088,.062,e.dole,9),an(i,t,[0,-.42,0],[0,-.82,.01],.062,.048,e.dole,9),Me(i,t,0,-.835,-.045,.047,.045,.13,e.topanky,1)}function hf(i,t,e,n,s){Me(i,t,0,0,0,.066,.066,.066,e.hore,1),an(i,t,[0,0,0],[n*.03,-.27,.01],.056,.046,e.hore),an(i,t,[n*.03,-.27,.01],[n*.02,-.5,s?-.12:-.05],.046,.034,e.hore),Me(i,t,n*.02,-.55,s?-.14:-.06,.034,.05,.036,e.plet,1),s&&Je(i,t,n*.01,-.58,-.2,.08,.02,.16,1908771)}function kr(i){let t={plet:14724746,vlasy:5916214,hore:1911626,dole:1712696,topanky:1118481,ciapka:1911626,uniforma:1},e=new re,n=()=>new yt,s=(l,c,h)=>{let u=new Bt;l(u);let f=u.build();f.setAttribute("pa",new kt(new Float32Array(u.p.length/3*4),4));let d=new mt(f,i);return d.position.set(c,h,0),e.add(d),d};s(l=>cf(l,n(),t),0,0);let r=s(l=>da(l,n(),0,0,t),0,1.57),o=[-1,1].map(l=>s(c=>lf(c,n(),t),l*.09,.88)),a=[-1,1].map(l=>s(c=>hf(c,n(),t,l,l>0),l*.215,1.41));return e.userData.hyb=(l,c,h)=>{let u=Math.sin(l)*.5*c;o[0].rotation.x=u,o[1].rotation.x=-u,a[0].rotation.x=-u*.8,a[1].rotation.x=.75+u*.25+(1-c)*.35,r.rotation.y=c>.5?0:Math.sin(h*.7)*.35,r.rotation.x=c>.5?0:-.15},e}var pa=Nn();function uf(i){let t=i?-.18:0,e=i?[-.92]:[-.54,-1.04],n=i?[.4,1]:[.54,1.04],s=i?.56:.47;return{zad:[[-.42,.42],[-.42,.42]],exterier:()=>Gs({L:pa,P:pa,pas:i&&[[.96,1.92,zn],[1.92,3.12,ci],[3.12,3.2,15252780],[3.2,3.34,zn]]}),svetla:()=>Xs([-.35,.35]),interier(){let r=_n(i?11:7),o=Ws({L:pa,P:pa,zad:[[-.42,.42],[-.42,.42]],koberec:i?[5906480,t]:3819090,zaves:i?8004144:3103352,steny:i?15327437:14867659}),a=[];for(let l=0;l<10;l++)for(let c of[-1,1]){for(let h of[-1,1])for(let u of c<0?e:n){let f=Le(l)-h*.62;fa(o,u,f,h,i?9054776:3104646,s),a.push({x:u,z:f,ry:h>0?Math.PI:0})}o.box(c*1.05,et+.72,Le(l),.56,.03,.4,i?8014378:13218956).box(c*1.28,et+.5,Le(l),.05,.42,.06,8225669),i&&o.rod([c*1.22,et+.735,Le(l)],[c*1.22,et+.9,Le(l)],.01,13214282,8).rod([c*1.22,et+.88,Le(l)],[c*1.22,et+.98,Le(l)],.05,16768922,14),r()<.45&&o.rod([c*1,et+.735,Le(l)+.08],[c*1,et+.93,Le(l)+.08],.032,r()<.5?7320792:9189924,10),r()<.3&&o.box(c*.95,et+.74,Le(l)-.06,.21,.012,.28,15657696,r())}for(let l of[-1,1])nf(o,l,-9.25,9.25,r);for(let l of[-1,1])for(let c of[-1,1])o.box(c*.88,2.35,l*9.33,.92,2.2,.04,14275263);return{b:o,S:a}},os:[[-11.9,0],[-9.6,0],[-9,t],[9,t],[9.6,0],[11.9,0]],chodba:[[t-.2,t+.2,-9.5,9.5],[-.24,.2,-10.8,-9.2],[-.24,.2,9.2,10.8]]}}var ff={id:"B",nazov:"Ve\u013Ekopriestorov\xFD voze\u0148 2. triedy",napis:["2","B  2. trieda"],obsad:.6,...uf(!1)},df={id:"AP",nazov:"Ve\u013Ekopriestorov\xFD voze\u0148 1. triedy",napis:["1","A  1. trieda"],obsad:.45,...uf(!0)};var $n=.6,Mg=[[.96,1.92,zn],[1.92,3.12,ci],[3.12,3.2,15252780],[3.2,3.34,zn]],pf=[[.96,1.7,2307676],[1.7,1.78,ci],[1.78,3.34,2307676]];function Or({druh:i="sed",n:t=10,farba:e=9190190,drevo:n=11108687,pas:s,seed:r=21,prva:o,zaves:a=10711084,kob:l=8010286}){let c=Nn(0,t-1),h=t<10?[...Nn(0,t-1),...Nn(t,9,.7,2.75,2.98)]:Nn(),u=Le(t-1)+ua/2,f=[[.74,1.2,-10.8,10.8]];for(let d=0;d<t;d++)f.push([.35,.8,Le(d)-.2,Le(d)+.2],[-1,.45,Le(d)-.17,Le(d)+.17]);return t<10&&f.push([-.35,1.2,u+.3,9.1]),{zad:[[.5,1.34],[.5,1.34]],exterier:()=>Gs({L:c,P:h,pas:s,batoz:t<10?u+2.6:0}),svetla:()=>Xs([-.4,.97]),interier(){let d=_n(r),m=Ws({L:c,P:h,zad:[[.5,1.34],[.5,1.34]],koberec:[l,.97],zaves:a,steny:15130572}),g=[],x=[];for(let p=0;p<=t;p++)m.box((-1.34+$n)/2,2.34,(p-5)*ua,$n+1.34,2.2,.05,n);for(let p=0;p<t;p++){let v=Le(p);if(i==="sed")for(let y of[-1,1]){for(let _ of[-1.06,-.5,.06]){let E=v-y*.6;fa(m,_,E,y,e,.53,!!o),g.push({x:_,z:E,ry:y>0?Math.PI:0})}m.box(-.5,et+1.55,v-y*.9,.42,.28,.02,4026255).box(-.5,et+1.55,v-y*.893,.38,.07,.02,5208642).box(-.4,3,v-y*.72,1.7,.03,.36,8225669);for(let _=0;_<3;_++)d()<.55&&m.box(-1.05+_*.55,3.12,v-y*.72,.42,.2,.3,[2903920,8006180,3354670,3626298][d()*4|0])}else for(let y of i==="lez"?[-1,1]:[1]){for(let _ of i==="lez"?[.42,1.08,1.72]:[.42,1.12,1.78]){let E=v-y*.6;m.box(-.37,et+_,E,1.86,.09,.6,i==="lez"?3104646:7031340).box(-.37,et+_+.075,E,1.82,.07,.56,15855592).box(-1.1,et+_+.15,E,.34,.09,.44,16777215),m.rod([-.9,et+_+.28,E+y*.3],[.1,et+_+.28,E+y*.3],.012,Ie,6),x.push([-.37,et+_+.11,E])}g.push({x:-.2,z:v-y*.55,ry:y>0?Math.PI:0});for(let _ of[-.1,.1])m.rod([.45+_*.6,et,v-y*.26],[.45+_*.6,et+1.75,v-y*.26],.012,Ie,6);for(let _=1;_<6;_++)m.rod([.39,et+_*.28,v-y*.26],[.51,et+_*.28,v-y*.26],.01,Ie,6)}i==="loz"&&m.box(-1.02,et+.42,v+.72,.6,.84,.36,9069112).box(-1.02,et+.86,v+.7,.64,.04,.42,16053488).rod([-1.02,et+.88,v+.68],[-1.02,et+.885,v+.68],.13,13226708,20).rod([-1.02,et+.9,v+.84],[-1.02,et+1.02,v+.84],.014,Ie,8).box(-1.02,et+1.45,v+.885,.5,.7,.02,10466493).box(-.15,et+.95,v+.76,.7,1.9,.26,9069112).box(.05,et+1,v+.62,.02,.14,.02,Ie),i!=="loz"&&(m.box(-1.16,et+.72,v,.32,.03,.36,o?8014378:13215083),d()<.6&&m.rod([-1.15,et+.735,v],[-1.15,et+.92,v],.03,7320792,10));for(let y of[-1,1]){let _=v+y*.62;if(i==="loz")m.box($n,2.34,_,.045,2.2,.58,n);else{m.box($n,1.72,_,.045,.94,.58,n).box($n,3.3,_,.045,.3,.58,n);for(let E of[-.28,.28])m.box($n,2.67,_+E,.045,.98,.035,7032364)}}m.box($n,3.32,v,.05,.28,.7,n).box($n+.03,3.33,v,.012,.13,.16,15921126),m.rod([$n+.03,2.2,v+.33],[$n+.03,2.5,v+.33],.012,Ie)}return t<10&&bg(m,u,d),m.rod([1.27,2,-9.2],[1.27,2,u],.017,Ie,8),{b:m,S:g,lezia:x}},os:[[-11.9,0],[-10.9,.1],[-10.5,.96],[10.5,.96],[10.9,.1],[11.9,0]],chodba:f}}function bg(i,t,e){let n=(s,r,o)=>i.geo(new Ns(.33,.018,6,24),1513498,new yt().makeRotationY(Math.PI/2).setPosition(s,r,o));for(let s=0;s<5;s++){let r=-1.12+s*.13,o=t+1+s*.1,a=[12854813,2382246,3115594,14725662,14606046][s];n(r,et+.36,o),n(r,et+.36,o+1.05);let l=[r,et+.36,o],c=[r,et+.36,o+1.05],h=[r,et+.85,o+.35],u=[r,et+.85,o+.85],f=[r,et+.36,o+.45];i.rod(l,f,.012,a,6).rod(l,h,.012,a,6).rod(f,h,.016,a,6).rod(h,u,.016,a,6).rod(f,u,.016,a,6).rod(u,c,.014,a,6).box(r,et+.93,o+.32,.08,.05,.22,1381653).rod([r-.05,et+.98,o+.83],[r+.05,et+.98,o+.83],.012,2236962,6).rod(u,[r,et+.98,o+.83],.012,a,6)}i.box(-.86,et+1.2,t+1.6,.9,.05,.05,Ie);for(let s=0;s<16;s++){let r=.24+e()*.3;i.box(-1+s%3*.42,et+.02+r/2+(s>8?.5:0),t+3.4+(s%9/3|0)*.62,.36,r,.5,[10715471,12096090,8006180,2903920,3354670,9071162][e()*6|0],(e()-.5)*.2)}i.box(-.98,et+.74,t+5.9,.66,.04,1.1,9069112).box(-.98,et+.37,t+5.42,.6,.72,.04,9069112).box(-.98,et+.37,t+6.38,.6,.72,.04,9069112).box(-1,et+.77,t+5.8,.3,.02,.22,15789280);for(let s=t+.6;s<t+6.4;s+=1.2)i.box(-1.3,et+1,s,.05,1.9,.06,9278356)}var mf={id:"BC",nazov:"Kup\xE9ov\xFD voze\u0148 2. triedy",napis:["2","B  kup\xE9"],obsad:.55,...Or({})},xf={id:"A",nazov:"Kup\xE9ov\xFD voze\u0148 1. triedy",napis:["1","A  1. trieda, kup\xE9"],obsad:.4,...Or({farba:8004152,drevo:8213555,pas:Mg,seed:33,prva:!0,zaves:8004144,kob:5906480})},gf={id:"BDS",nazov:"Slu\u017Eobn\xFD voze\u0148 s bato\u017Einov\xFDm oddielom",napis:["2","BDs  bicykle a bato\u017Eina"],obsad:.5,...Or({n:6,seed:45,farba:3107418,zaves:3107418})},vf={id:"LE",nazov:"Le\u017Eadlov\xFD voze\u0148",napis:["2","Bc  le\u017Eadlov\xFD voze\u0148"],obsad:0,lozka:.6,...Or({druh:"lez",pas:pf,seed:57,zaves:3099256,kob:3359836})},_f={id:"WL",nazov:"L\xF4\u017Ekov\xFD voze\u0148",napis:["","WLAB  l\xF4\u017Ekov\xFD voze\u0148"],obsad:0,lozka:.55,...Or({druh:"loz",drevo:10119998,pas:pf,seed:69,zaves:5913182,kob:3814224})};var yf=[...Nn(0,6),...Nn(7,9,.8,2.5,2.98)],Mf=Nn(),ma=9067059,bf={id:"WR",nazov:"Re\u0161taura\u010Dn\xFD voze\u0148",napis:["","RE\u0160TAURA\u010CN\xDD VOZE\u0147"],obsad:.62,jedia:!0,zad:[[-.42,.66],[.5,1.34]],exterier:()=>Gs({L:yf,P:Mf,pas:[[.96,1.5,zn],[1.5,1.58,ci],[1.58,3.2,zn],[3.2,3.34,ci]]}),svetla:()=>Xs([-.1],-8.4,2.8),interier(){let i=Ws({L:yf,P:Mf,zad:[[-.42,.66],[.5,1.34]],koberec:[7216935,.22],zaves:11570492,steny:15326400,spodok:ma}),t=[],e=(n,s,r)=>{i.box(n,et+.45,s,.42,.07,.42,9187124).box(n,et+.78,s-r*.21,.4,.44,.045,ma,0,-r*.1).box(n,et+.8,s-r*.185,.3,.32,.03,9187124,0,-r*.1);for(let o of[-1,1])for(let a of[-1,1])i.rod([n+o*.17,et,s+a*.17],[n+o*.17,et+.43,s+a*.17],.016,4861723,6);t.push({x:n,z:s,ry:r>0?Math.PI:0})};for(let n=0;n<6;n++){let s=Le(n);for(let[r,o,a]of[[-.83,.98,[-1.07,-.58]],[1.03,.56,[1.02]]]){i.box(r,et+.73,s,o,.035,.74,16184298).box(r,et+.62,s-.375,o,.22,.012,15460058).box(r,et+.62,s+.375,o,.22,.012,15460058).box(r<0?r+o/2:r-o/2,et+.62,s,.012,.22,.75,15130834).rod([r,et,s],[r,et+.7,s],.04,4861723,10);let l=r<0?-1.2:1.2;i.rod([l,et+.75,s],[l,et+.92,s],.012,13214282,8).rod([l,et+.9,s],[l,et+1.02,s],.06,16768922,14).rod([l*.92,et+.75,s+.13],[l*.92,et+.85,s+.13],.025,15789798,10),i.box(l*.92,et+.88,s+.13,.05,.05,.05,12857914);for(let c of a)for(let h of[-1,1])e(c,s-h*.62,h),i.rod([c,et+.75,s-h*.2],[c,et+.765,s-h*.2],.115,16777215,20).rod([c,et+.765,s-h*.2],[c,et+.785,s-h*.2],.075,[11563052,6983482,13214282,10238498][(n*3+c*10+h+40|0)%4],12).rod([c+h*.15,et+.75,s-h*.05],[c+h*.15,et+.88,s-h*.05],.03,n%2?14263610:11128800,10)}}i.box(-.42,et+.53,3.95,1.82,1.06,.5,ma).box(-.42,et+1.08,3.93,1.9,.05,.6,2827040).box(-.42,et+.25,3.68,1.8,.03,.03,13214282);for(let n=0;n<6;n++)i.box(-1.2+n*.3,et+.6,3.695,.24,.7,.012,10250813);i.rod([-.75,et+1.1,3.95],[-.75,et+1.42,3.95],.035,14201946,12).rod([-.87,et+1.42,3.95],[-.63,et+1.42,3.95],.035,14201946,12);for(let n of[-.84,-.75,-.66])i.rod([n,et+1.42,3.92],[n,et+1.55,3.92],.014,1907997,8);i.box(.1,et+1.24,4,.36,.28,.32,10331045).box(.1,et+1.2,3.83,.2,.1,.05,2500907);for(let n=0;n<5;n++)i.rod([-.45+n*.09,et+1.1,3.8],[-.45+n*.09,et+1.21,3.8],.032,15266034,10);i.box(-.37,2.34,5.35,1.94,2.2,.06,14272932);for(let n of[2.35,2.7,3.05]){i.box(-.6,n,5.2,1.3,.03,.24,ma);for(let s=0;s<13;s++)i.rod([-1.2+s*.1,n+.015,5.2],[-1.2+s*.1,n+.2,5.2],.03,[3107642,8010268,14271098,9184304,10470608][(s*7+(n*10|0))%5],8).rod([-1.2+s*.1,n+.2,5.2],[-1.2+s*.1,n+.27,5.2],.011,2763306,6)}i.box(.33,2.3,5.31,.6,2,.03,10331045).box(.33,2.8,5.29,.24,.3,.02,2765366),i.box(.6,2.34,7.35,.05,2.2,4,14272932),i.box(.57,2.3,7.3,.03,2,.7,10331045);for(let n of[6.2,8.4])i.box(.635,2.6,n,.02,.5,.8,4026255).box(.64,2.5,n,.02,.16,.74,5208642);i.box(-1.05,et+.45,7.3,.55,.9,3.6,11844283).box(-1.05,et+.92,7.3,.6,.04,3.6,9278356);for(let n of[6.2,6.7])i.rod([-1,et+.95,n],[-1,et+1.12,n],.13,7172724,16);return i.rod([1.27,2,3],[1.27,2,9.2],.017,Ie,8),{b:i,S:t,stoja:[[-.35,4.6,0,{hore:15921386,dole:2236966,zastera:1,zena:!0,vlasy:4861984}],[-.35,7,Math.PI/2,{hore:16184816,dole:5593436,zastera:1,zena:!1,vlasy:2759700}]]}},os:[[-11.9,0],[-10.6,0],[-9.3,.22],[2.4,.22],[3.2,.96],[10.5,.96],[10.9,.1],[11.9,0]],chodba:[[-.15,.48,-10.8,3.4],[0,1.2,2.2,3.45],[.74,1.2,2.4,10.8]]};var Wl=(i,t=64,e=64)=>{let n=document.createElement("canvas");n.width=t,n.height=e,i(n.getContext("2d"),t,e);let s=new Re(n);return s.colorSpace=de,s},Br=Wl(i=>{let t=i.createRadialGradient(32,32,1,32,32,31);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.14)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),Sf=Wl((i,t,e)=>{for(let n=0;n<e;n++){let s=1-n/e,r=(.16+.34*s)*t,o=i.createLinearGradient(t/2-r,0,t/2+r,0),a=Math.pow(1-s,1.4)*.8;o.addColorStop(0,"rgba(255,240,210,0)"),o.addColorStop(.5,`rgba(255,240,210,${a})`),o.addColorStop(1,"rgba(255,240,210,0)"),i.fillStyle=o,i.fillRect(0,n,t,1)}},64,128),Sg=Wl((i,t,e)=>{for(let n=0;n<9;n++){let s=(n+.5)*t/9;for(let r=0;r<e;r++){let o=r/e;i.fillStyle=`rgba(255,214,150,${.75*(1-o)**1.6})`,i.fillRect(s-t/26*(1+o*.7),r,t/13*(1+o*.7),1)}}},256,64),Pi=i=>({transparent:!0,depthWrite:!1,blending:Uo,fog:!1,...i}),z2=new Er(Pi({map:Br,color:16773327})),N2=new Er(Pi({map:Br,color:16722456})),F2=new ye(Pi({map:Sf,side:Te})),Eg=new ye(Pi({map:Sg,side:Te,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),wg=(()=>{let i=[],t=[],e=[];for(let s of[-1,1]){let r=i.length/3;i.push(s*1.5,-.12,-11,s*1.5,-.12,11,s*5.6,-.5,11,s*5.6,-.5,-11),t.push(0,1,1,1,1,0,0,0),e.push(r,r+1,r+2,r,r+2,r+3)}let n=new pe;return n.setAttribute("position",new kt(i,3)),n.setAttribute("uv",new kt(t,2)),n.setIndex(e),n})(),Ef=()=>{let i=new mt(wg,Eg);return i.renderOrder=2,i};var k2=new H;function wf(i,t){let e=new Ae(4.6,17).rotateX(-Math.PI/2).translate(0,.09,-8.8),n=new gn(e,new ye(Pi({map:Sf,opacity:.5,side:Te,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),t);n.count=0,n.frustumCulled=!1,n.renderOrder=2;let s=new pe,r=new Float32Array(t*12),o=new Float32Array(t*12);s.setAttribute("position",new Xe(r,3)),s.setAttribute("color",new Xe(o,3)),s.setDrawRange(0,0);let a=new zs({map:Br,size:1.7,vertexColors:!0,...Pi({})});a.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,4.0);
#include <logdepthbuf_vertex>`)};let l=new Tr(s,a);l.frustumCulled=!1,i.add(n,l);let c=0,h=0;return{zac(u,f){c=h=0;for(let d of[n,l])d.position.set(u,0,f)},auto(u,f,d,m,g,x,p,v,y){if(c>=t)return;n.setMatrixAt(c++,u);let _=(v*g+y*x)/(Math.hypot(v,y)||1),E=_>0,w=E?1:-1,T=Math.min(1,Math.abs(_)*1.6);for(let A of[-.66,.66])r.set([f+g*p*w-x*A,d+(E?.66:.8),m+x*p*w+g*A],h*3),o.set(E?[T,T*.92,T*.74]:[T*.75,T*.08,T*.04],h*3),h++},hotovo(){n.count=c,n.instanceMatrix.needsUpdate=!0,s.setDrawRange(0,h),s.attributes.position.needsUpdate=s.attributes.color.needsUpdate=!0}}}var Tf=new zs({map:Br,color:16763267,size:6,...Pi({})});Tf.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,7.0);
#include <logdepthbuf_vertex>`)};var Tg=new ye(Pi({map:Br,color:16758629,opacity:.42,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));function Af(i){let t=new re,e=new Float32Array(i.length*3),n=[],s=[],r=[],o=9;i.forEach(([h,u,f,d],m)=>{e.set([h,u,f],m*3);let g=n.length/3;Array.isArray(d[0])?n.push(...d[0],...d[1],...d[2],...d[3]):n.push(h-o,d[0]+.14,f-o,h+o,d[1]+.14,f-o,h+o,d[2]+.14,f+o,h-o,d[3]+.14,f+o),s.push(0,0,1,0,1,1,0,1),r.push(g,g+2,g+1,g,g+3,g+2)});let a=new pe;a.setAttribute("position",new Xe(e,3));let l=new pe;l.setAttribute("position",new kt(n,3)),l.setAttribute("uv",new kt(s,2)),l.setIndex(r);let c=new mt(l,Tg);return c.renderOrder=1,t.add(new Tr(a,Tf),c),t}var Hr=[{l:4.2},{l:4.7},{l:5.6},{l:8.5},{l:11.8}],ga=[15330028,12172738,2764081,6120555,10231583,2047866,3104575,13218426,8006172,4157338],ns=16777215,yn=1054235,Ag=855310,Fn=1776670;function va(i,t,e,n=.32){for(let s of[-1,1])for(let r of e)i.rod([s*(t-.2),n,r],[s*(t+.005),n,r],n,Ag,14),i.rod([s*(t+.005),n,r],[s*(t+.012),n,r],n*.6,9343636,10)}function Xl(i,t,e,n,s=0){let r=t.length;for(let a=0;a<r;a++){let[l,c]=t[a],[h,u]=t[(a+1)%r],f=d=>e-s*Math.max(0,d-.9);i.quad([-f(c),c,l],[-f(u),u,h],[f(u),u,h],[f(c),c,l],n)}let o=[t.reduce((a,l)=>a+l[0],0)/r,t.reduce((a,l)=>a+l[1],0)/r];for(let a of[-1,1])for(let l=0;l<r;l++){let[c,h]=t[l],[u,f]=t[(l+1)%r],d=p=>a*(e-s*Math.max(0,p-.9)),m=[d(h),h,c],g=[d(f),f,u],x=[d(o[1]),o[1],o[0]];a>0?i.tri(x,m,g,n):i.tri(x,g,m,n)}}function xa(i){let t=new Bt,e=i?2.35:2.1,n=.88,s=i?e-.12:e-.35;Xl(t,[[-e,.32],[-e,.68],[-e+.12,.8],[-.98,.98],[e-.06,1],[e,.75],[e,.32]],n,ns),Xl(t,[[-1,.95],[-.32,1.42],[s-.55,1.46],[s,.98]],n-.03,ns,.24);let r=(o,a,l)=>[l*(n-.02-.24*Math.max(0,a-.9)),a,o];for(let o of[-1,1]){let a=[r(-.86,1.01,o),r(s-.14,1.01,o),r(s-.6,1.38,o),r(-.32,1.38,o)];o>0?t.quad(a[1],a[0],a[3],a[2],yn):t.quad(...a,yn),t.box(o*(n-.05),1.18,.32,.06,.4,.06,ns),t.box(o*(n+.06),1.03,-.72,.14,.1,.08,Fn)}t.quad([.74,1.01,-.95],[-.74,1.01,-.95],[-.68,1.385,-.4],[.68,1.385,-.4],yn),t.quad([-.72,1.03,s+0],[.72,1.03,s+0],[.66,1.4,s-.52],[-.66,1.4,s-.52],yn),t.box(0,.36,-e,1.7,.16,.08,Fn).box(0,.36,e,1.7,.16,.08,Fn).box(0,.56,-e-.005,.8,.12,.03,Fn).box(0,.5,e+.01,.5,.11,.02,ns);for(let o of[-1,1])t.box(o*.66,.66,-e+0,.32,.13,.06,16053486).box(o*.7,.78,e-.02,.24,.16,.06,11541524);return va(t,n,[-1.32,1.3]),t.build()}function Rg(){let i=new Bt,t=.98;Xl(i,[[-2.8,.4],[-2.8,.95],[-2.2,1.25],[-1.55,2.2],[2.75,2.25],[2.8,.4]],t,ns),i.quad([.86,1.32,-2.17],[-.86,1.32,-2.17],[-.84,2.08,-1.65],[.84,2.08,-1.65],yn);for(let e of[-1,1])i.box(e*.985,1.68,-1.05,.02,.56,.8,yn).box(e*1.08,1.45,-1.75,.16,.3,.1,Fn).box(e*.75,.86,-2.79,.3,.2,.06,16053486).box(e*.88,1.15,2.8,.14,.5,.04,11541524);return i.box(0,.45,-2.8,1.9,.25,.1,Fn).box(0,.45,2.8,1.9,.2,.1,Fn),va(i,t,[-1.85,1.75],.35),i.build()}function Cg(){let i=new Bt;i.box(0,2.15,.95,2.45,2.5,6.3,15263972).box(0,.85,.6,.9,.2,7,Fn).box(0,1.75,-3.35,2.3,2.1,1.7,ns).box(0,2.15,-4.21,2.05,.85,.04,yn).box(0,.75,-4.2,2.3,.35,.12,Fn);for(let t of[-1,1])i.box(t*1.16,2.1,-3.55,.02,.7,.8,yn).box(t*1.3,2.1,-4.1,.2,.5,.12,Fn).box(t*.85,.98,-4.23,.35,.18,.05,16053486).box(t*1,.9,4.12,.3,.16,.05,11541524);return va(i,1.2,[-3.2,1.9,2.95],.48),i.build()}function Pg(){let i=new Bt,t=1.27;i.box(0,1.75,0,2.54,2.75,11.8,ns).box(0,.45,0,2.5,.2,11.7,Fn).box(0,1.95,-5.905,2.3,1.5,.03,yn).box(0,2.1,5.905,2.1,1.1,.03,yn).box(0,2.92,-5.91,1.5,.24,.03,14191134);for(let e of[-1,1]){for(let n=0;n<7;n++)i.box(e*1.275,2.1,-4.6+n*1.55,.02,1.05,1.4,yn);i.box(e*1,.85,-5.91,.35,.2,.04,16053486).box(e*1.1,1,5.91,.2,.4,.04,11541524)}for(let e of[-4.9,.6])i.box(1.28,1.6,e,.025,2.1,1.1,yn);return va(i,t,[-3.3,2.7],.48),i.build()}var Ys=class{constructor(t,e,n=!0){this.scene=t,this.max=e,this.mat=new fe({vertexColors:!0,roughness:.35,metalness:.25}),this.m=[xa(!1),xa(!0),Rg(),Cg(),Pg()].map(o=>{let a=new gn(o,this.mat,e);return a.count=0,a.frustumCulled=!1,a.castShadow=n,a.receiveShadow=!0,a.setColorAt(0,new Lt(1,1,1)),t.add(a),a});let s=new Bt;for(let o of[-1,1])s.box(o*.66,.66,0,.3,.14,.02,16774095);let r=new Bt;for(let o of[-1,1])r.box(o*.7,.8,0,.24,.14,.02,16720400);this.lm=[s,r].map(o=>{let a=new gn(o.build(),new ye({vertexColors:!0,fog:!1}),e*2);return a.count=0,a.frustumCulled=!1,t.add(a),a}),this.sv=wf(t,e),this._m=new yt,this._q=new Ne,this._e=new He(0,0,0,"YXZ"),this._p=new H,this._1=new H(1,1,1),this._c=new Lt}draw(t,e,n,s,r){this.sv.zac(e,n);let o=this.m.map(()=>0),a=new H,l=0;for(let c of t){if(o[c.k]>=this.max)continue;let h=o[c.k]++,u=this.m[c.k];if(this._q.setFromEuler(this._e.set(c.p||0,c.a,0)),this._m.compose(this._p.set(c.x-e,c.y,c.z-n),this._q,this._1),u.setMatrixAt(h,this._m),u.setColorAt(h,this._c.setHex(c.c)),s&&!c.off&&l<this.max*2){let f=Hr[c.k].l/2+.03,d=-Math.sin(c.a),m=-Math.cos(c.a),g=r?r.x-c.x:1,x=r?r.z-c.z:1;g*g+x*x<14e5&&(this._m.compose(a.set(c.x-e+d*f,c.y,c.z-n+m*f),this._q,this._1),this.sv.auto(this._m,c.x-e,c.y+(c.k>1?.2:0),c.z-n,d,m,f+.05,g,x));for(let[p,v]of[[0,1],[1,-1]])this._m.compose(a.set(c.x-e+d*f*v,c.y+(c.k>1?.2:0),c.z-n+m*f*v),this._q,this._1),this.lm[p].setMatrixAt(l,this._m);l++}}this.sv.hotovo(),this.m.forEach((c,h)=>{c.count=o[h],c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0}),this.lm.forEach(c=>{c.count=l,c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0})}clear(){this.sv.zac(0,0),this.sv.hotovo();for(let t of[...this.m,...this.lm])t.count=0}};var cn=2369578,ql=7224105,Pf=4153162,Ig=12172731,Jn=9278356;function Zs(i,t,e=2.7){let n=new Bt,s=i/2-.62;n.box(0,1.05,0,.5,.34,2*s,cn).box(0,1.13,0,e,.1,2*s,cn);for(let r of[-1,1]){n.box(r*(e/2-.06),1.08,0,.12,.26,2*s,t);for(let o of[-1,1])n.rod([r*.875,1.05,o*s],[r*.875,1.05,o*(i/2-.07)],.09,cn,12).rod([r*.875,1.05,o*(i/2-.07)],[r*.875,1.05,o*(i/2-.01)],.23,3883075,16),n.box(r*(e/2-.12),.62,o*(s-.35),.3,.03,.36,cn).box(r*(e/2-.02),.8,o*(s-.35),.03,.4,.03,cn)}for(let r of[-1,1])n.box(0,1.05,r*s,e,.36,.1,t),n.rod([0,1,r*s],[0,.95,r*(i/2+.05)],.05,cn,8).rod([0,1,r*(i/2)],[0,.6,r*(i/2-.02)],.035,cn,8),n.rod([.4,.98,r*s],[.36,.6,r*(i/2-.1)],.028,cn,6);return n.box(.7,.75,.8,.5,.3,.7,3356730).rod([-.5,.72,-.9],[-.5,.72,.5],.17,4870227,12),n}function Lg(i,t,e,n,s,r,o){let l=Math.round(e/.55),c=[],h=new Lt(r);for(let u=0;u<=l;u++){c.push([]);for(let f=0;f<=9;f++){let d=Math.abs(f/9*2-1),m=Math.abs(u/l*2-1);c[u].push(n+s*(1-d*d)*(1-m**6)*(.72+.28*Math.sin(u*.9)**2)+(o()-.5)*.16)}}for(let u=0;u<l;u++)for(let f=0;f<9;f++){let d=_=>-t/2+t*_/9,m=_=>-e/2+e*_/l,g=[d(f),c[u][f],m(u)],x=[d(f+1),c[u][f+1],m(u)],p=[d(f+1),c[u+1][f+1],m(u+1)],v=[d(f),c[u+1][f],m(u+1)],y=_=>h.clone().multiplyScalar(_).getHex();i.tri(g,v,p,y(.75+o()*.5)),i.tri(g,p,x,y(.75+o()*.5))}}function Rf(i,t,e,n,s){let r=_n(i*100|0),o=Zs(i,t),a=i-1.3,l=1.18,c=l+e;o.box(0,l,0,2.7,.06,a,3811874);for(let h of[-1,1]){o.box(h*1.4,(l+c)/2,0,.05,e,a,t).box(h*1.43,c,0,.12,.1,a+.06,t);for(let u=0;u<=9;u++)o.box(h*1.45,(l+c)/2,-a/2+a*u/9,.09,e,.09,t);for(let u of[-.22,.22])for(let f of[.25,.6])o.box(h*1.46,l+e*f,u*a,.05,.05,a*.21,2895664)}for(let h of[-1,1]){o.box(0,(l+c)/2,h*a/2,2.84,e,.05,t).box(0,c,h*a/2,2.9,.1,.1,t);for(let u of[-.9,-.3,.3,.9])o.box(u,(l+c)/2,h*(a/2+.05),.08,e,.07,t)}return Lg(o,2.74,a-.06,c-.3,s,n,r),o}function Cf(i,t){let n=Zs(14.5,cn,2.5),s=11.6,r=2.72,o=1.42,a=(l,c)=>new yt().makeScale(o,o,.42).setPosition(0,r,l*c);n.geo(new Ue(o,o,s,40,1,!0),i,new yt().makeRotationX(Math.PI/2).setPosition(0,r,0));for(let l of[-1,1])n.geo(new Ln(1,32,16),i,a(s/2,l));n.geo(new Ue(o+.012,o+.012,.5,40,1,!0),t,new yt().makeRotationX(Math.PI/2).setPosition(0,r,0));for(let l of[-4.4,-2.1,2.1,4.4])n.geo(new Ue(o+.02,o+.02,.07,40,1,!0),Jn,new yt().makeRotationX(Math.PI/2).setPosition(0,r,l));for(let l of[-4.4,4.4])for(let c of[-1,1])n.box(c*.85,1.42,l,.5,.5,.5,cn,0).box(c*.62,1.3,l,.9,.24,.4,cn);n.rod([0,r+o-.1,0],[0,r+o+.2,0],.34,i,22).rod([0,r+o+.2,0],[0,r+o+.25,0],.38,Jn,22),n.box(0,r+o+.03,1.4,.7,.03,1.9,Jn).box(0,r+o+.03,-1.4,.7,.03,1.9,Jn);for(let l of[-1,1]){n.rod([l*.35,r+o+.5,-2.3],[l*.35,r+o+.5,2.3],.018,Jn,6);for(let c of[-2.3,.9,-.9,2.3])n.rod([l*.35,r+o,c],[l*.35,r+o+.5,c],.016,Jn,6)}for(let l of[-1,1]){for(let c of[-.2,.2])n.rod([l*1.52,1.2,l*.6+c],[l*.45,r+o+.1,l*.6+c],.018,Jn,6);for(let c=0;c<9;c++){let h=c/9;n.rod([l*(1.52-1.07*h),1.2+(r+o-1.1)*h,l*.6-.2],[l*(1.52-1.07*h),1.2+(r+o-1.1)*h,l*.6+.2],.013,Jn,6)}n.box(l*1.43,r,2.9,.02,.42,.42,15233820).box(l*1.443,r,2.9,.01,.03,.4,1118481)}return n.rod([0,.95,0],[0,1.3,0],.12,Jn,12).rod([-1.2,.95,0],[1.2,.95,0],.07,Jn,10),n}function Dg(){let t=ql,e=Zs(16.5,t),n=16.5-1.3,s=1.18,r=3.42;e.box(0,(s+r)/2,0,2.78,r-s,n,t);let o=10;for(let a=0;a<o;a++){let l=u=>{let f=u/o*Math.PI;return[Math.cos(f)*1.44,r+Math.sin(f)*.62]},c=l(a),h=l(a+1);e.quad([c[0],c[1],n/2+.05],[c[0],c[1],-n/2-.05],[h[0],h[1],-n/2-.05],[h[0],h[1],n/2+.05],11120043);for(let u of[-1,1]){let f=[[0,r,u*n/2],[c[0],c[1],u*(n/2+.03)],[h[0],h[1],u*(n/2+.03)]];e.tri(...u>0?f:[f[0],f[2],f[1]],t)}}for(let a of[-1,1]){for(let l=-n/2+.1;l<n/2;l+=.3)Math.abs(l)>1.85&&e.box(a*1.4,(s+r)/2,l,.05,r-s-.12,.13,t);for(let l of[-1,1]){e.box(a*1.44,2.3,l*.92,.07,2.1,1.8,Ig);for(let c=-3;c<=3;c++)e.box(a*1.48,2.3,l*.92+c*.25,.02,2,.04,10330528);e.box(a*1.42,3.05,l*5.2,.05,.4,.9,3811874);for(let c=0;c<5;c++)e.box(a*1.45,2.9+c*.075,l*5.2,.03,.03,.86,8014392)}e.box(a*1.48,3.38,0,.06,.06,7.4,cn).box(a*1.48,1.22,0,.06,.06,7.4,cn).rod([a*1.52,1.9,0],[a*1.52,2.8,0],.025,cn,8)}for(let a of[-1,1])for(let l of[-.95,-.35,.35,.95])e.box(l,2.3,a*(n/2+.03),.09,2.2,.06,5910304);return e}function Ug(){let t=Zs(19.74,Pf,2.5),e=_n(77),n=[2056090,11743263,3111498,14256670,9080722,8006234],s=e()*6|0;for(let r of[-6.15,0,6.15]){let o=n[s=(s+1+(e()*4|0))%6],a=1.2+1.3,l=new Lt(o).multiplyScalar(.72).getHex();t.box(0,a,r,2.34,2.5,6,o);for(let c of[-1,1]){for(let h=0;h<20;h++)t.box(c*1.19,a,r-2.8+h*.295,.05,2.28,.15,o);for(let h of[-1.24,1.24])t.box(c*1.2,a+h,r,.09,.13,6.06,l);for(let h of[-1,1])t.box(c*1.18,a,r+h*3,.12,2.6,.12,l);t.box(c*1.222,a+.7,r+1.6,.012,.36,1.7,15921386);for(let h of[.3,.75])t.rod([c*h,a-1.15,r+3.04],[c*h,a+1.15,r+3.04],.02,13225423,6)}for(let c=0;c<8;c++)t.box(-1+c*.29,a,r-3.01,.15,2.3,.04,o);t.box(0,a,r+3.02,.03,2.4,.03,l)}return t}function zg(){let t=Zs(19.9,ql),e=_n(31),n=[7031344,8017464,6045737,8675391];t.box(0,1.2,0,2.7,.06,19.9-1.3,4864556);for(let s of[-4.6,4.6]){for(let a of[-1,1])for(let l of[-3.4,-1.2,1.2,3.4])t.box(a*1.36,2.2,s+l,.09,2.1,.12,3883075);let r=1.42,o=7;for(let a=0;a<6;a++){for(let l=0;l<o;l++){let c=(l-(o-1)/2)*.37+(e()-.5)*.04,h=.165+e()*.035,u=4.05+e()*.25,f=n[e()*4|0],d=(e()-.5)*.2;t.rod([c,r,s-u+d],[c,r,s+u+d],h,f,9);for(let m of[-1,1])t.rod([c,r,s+m*u+d],[c,r,s+m*(u+.012)+d],h*.93,14268552,9)}r+=.325,o=a%2?7:6}}return t}function Ng(){let t=Zs(20.4,10133666,2.7),e=_n(91),n=20.4-1.3,s=xa(!1),r=s.attributes.position,o=s.attributes.normal,a=s.attributes.color,l=[[.75,.08,.06],[.1,.22,.5],[.82,.82,.8],[.06,.06,.07],[.35,.38,.4],[.1,.36,.2]];t.box(0,1.2,0,2.7,.05,n,5593435).box(0,2.98,0,2.7,.06,n,10133666);for(let c of[-1,1]){for(let h=0;h<=6;h++)t.box(c*1.36,2.2,-n/2+n*h/6,.09,2.1,.12,10133666);for(let h of[2.98,3.4])t.box(c*1.38,h,0,.05,.1,n,10133666)}for(let c of[1.225,3.01])for(let h=0;h<4;h++){let u=-n/2+n*(h+.5)/4,f=l[e()*6|0];for(let d=0;d<r.count;d++){t.p.push(r.getX(d),r.getY(d)+c,r.getZ(d)+u),t.n.push(o.getX(d),o.getY(d),o.getZ(d));let m=a.getX(d)>.5&&Math.abs(a.getX(d)-a.getZ(d))<.05;t.c.push(...m?f:[a.getX(d),a.getY(d),a.getZ(d)])}}return t}var Ii=(i,t,e,n,s,r,o)=>({id:i,nazov:t,napis:["",e],nakl:!0,obsad:0,roz:{len:n,bogie:s,wheel:.46,mass:r,brake:r*.85},exterier:()=>({telo:o().build()})}),Yl={EAS:Ii("EAS","Vysokostenn\xFD voze\u0148 s uhl\xEDm","Eas",14.04,4.5,78e3,()=>Rf(14.04,ql,1.95,1842206,.5)),FAL:Ii("FAL","V\xFDsypn\xFD voze\u0148 so \u0161trkom","Falls",12.54,3.8,8e4,()=>Rf(12.54,Pf,1.5,10130828,.75)),ZAS:Ii("ZAS","Cisterna","Zas",14.5,4.7,76e3,()=>Cf(13225163,2382246)),ZAE:Ii("ZAE","Cisterna, \u010Dierna","Zaes",14.5,4.7,78e3,()=>Cf(2500907,15233820)),GAG:Ii("GAG","Kryt\xFD voze\u0148","Gags",16.5,5.5,6e4,Dg),SGS:Ii("SGS","Plo\u0161inov\xFD voze\u0148 s kontajnermi","Sgnss",19.74,7.1,74e3,Ug),RES:Ii("RES","Plo\u0161inov\xFD voze\u0148 s drevom","Roos",19.9,7.45,72e3,zg),LAA:Ii("LAA","Voze\u0148 na aut\xE1","Laaers",20.4,7.3,38e3,Ng)};var dn={B:ff,BC:mf,BDS:gf,WR:bf,AP:df,A:xf,LE:vf,WL:_f,...Yl},Zl={B:"velkopriestorovy.js",AP:"velkopriestorovy.js",BC:"kupe.js",A:"kupe.js",BDS:"kupe.js",LE:"kupe.js",WL:"kupe.js",WR:"restauracny.js",...Object.fromEntries(Object.keys(Yl).map(i=>[i,"nakladne.js"]))},If=[{id:"osobny",nazov:"Osobn\xFD vlak, 8 voz\u0148ov",voz:["B","B","BC","BC","BDS","WR","AP","A"]},{id:"dlhy",nazov:"Dlh\xFD r\xFDchlik, 12 voz\u0148ov",voz:["B","B","B","B","BC","BC","BC","BDS","WR","AP","AP","A"]},{id:"ic",nazov:"IC \u0160ari\u0161, 8 voz\u0148ov",voz:["B","B","B","BC","BDS","WR","AP","A"]},{id:"nocny",nazov:"No\u010Dn\xFD r\xFDchlik, 8 voz\u0148ov",voz:["B","BC","BDS","LE","LE","WL","WL","LAA"]},{id:"nakladny",nazov:"N\xE1kladn\xFD vlak, 16 voz\u0148ov",voz:["EAS","EAS","EAS","FAL","FAL","ZAS","ZAE","ZAS","GAG","GAG","SGS","SGS","RES","RES","LAA","LAA"]},{id:"uhlie",nazov:"Uho\u013En\xFD vlak, 18 voz\u0148ov",voz:Array(18).fill("EAS")},{id:"kontajnery",nazov:"Kontajnerov\xFD vlak, 14 voz\u0148ov",voz:Array(14).fill("SGS")},{id:"cisterny",nazov:"Cisternov\xFD vlak, 14 voz\u0148ov",voz:["ZAE","ZAE","ZAS","ZAS","ZAE","ZAE","ZAS","ZAE","ZAE","ZAS","ZAS","ZAE","ZAE","ZAE"]},{id:"kratky",nazov:"Kr\xE1tky vlak, 2 vozne",voz:["B","BC"]},{id:"sam",nazov:"Len ru\u0161e\u0148",voz:[]}];var Vr=new Lt,Fg=i=>"#"+i.toString(16).padStart(6,"0"),$l=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i),Lf=i=>parseInt(i.slice(1),16),_a=i=>[i>>16,i>>8&255,i&255],kg=i=>{let[t,e,n]=_a(Lf(i));return(t*.299+e*.587+n*.114)/255},Og=(i,t,e)=>{let n=Math.max(..._a(e))/Math.max(1,..._a(t)),[s,r,o]=_a(i).map(a=>Math.min(255,Math.round(a*n)));return s<<16|r<<8|o};function Bg(i){if(i.userData.skup)return i.userData.skup;let t=i.attributes.color.array,e=new Map;for(let n=0;n<t.length;n+=3){let s=Vr.setRGB(t[n],t[n+1],t[n+2]).getHex(),r=e.get(s);r||e.set(s,r=[]),r.push(n)}return i.userData.skup=e}function Jl(i,t){let e=i.attributes.color,n=e.array,s=Bg(i),r=i.userData.zmenene||new Set,o=new Set;for(let a of new Set([...r,...t.keys()])){let l=s.get(a);if(!l)continue;let c=t.has(a)?t.get(a):a;c!==a&&o.add(a),Vr.setHex(c);for(let h of l)n[h]=Vr.r,n[h+1]=Vr.g,n[h+2]=Vr.b}(r.size||o.size)&&(e.needsUpdate=!0),i.userData.zmenene=o}function Hg(i,t){let e={};for(let n of i.farby||[])e[n.id]=[t,i.zakladFarby].map(s=>s&&s[n.id]).find($l)||Fg(n.diely[0]);return e}function Df(i,t,e){let n=Hg(t,e),s=new Map;for(let r of t.farby||[])for(let o of r.diely){let a=Lf(n[r.id]);s.set(o,a===r.diely[0]?o:Og(a,r.diely[0],o))}for(let r of[i.body,...i.bogies])r.traverse(o=>{o.isMesh&&o.geometry.attributes.color&&!o.material.isMeshBasicMaterial&&Jl(o.geometry,s)});for(let[r,o]of i.napisy||[])r.material.color.set(kg(n[o])>.55?"#26221c":"#f0e6cc");return n}var Ma={uLit:{value:.2},uCas:{value:0}},Js=new Oe({vertexColors:!0});Js.onBeforeCompile=i=>{Object.assign(i.uniforms,Ma),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLit;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0,0.93,0.8) * uLit;`)};Js.customProgramCacheKey=()=>"vagon";var $s=new Oe({vertexColors:!0});$s.onBeforeCompile=i=>{Js.onBeforeCompile(i),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 pa; uniform float uCas;
mat2 otoc(){float f=sin(uCas*0.23+pa.w*1.7)+sin(uCas*0.11+pa.w*3.1);float a=pa.w<0.5?0.0:0.42*smoothstep(0.35,1.1,abs(f))*sign(f);return mat2(cos(a),-sin(a),sin(a),cos(a));}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal.xz=otoc()*objectNormal.xz;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.xz=pa.xz+otoc()*(transformed.xz-pa.xz);`)};$s.customProgramCacheKey=()=>"ludia";var Uf=new fe({vertexColors:!0,roughness:.4,metalness:.08}),zf=new fe({color:2110266,transparent:!0,opacity:.3,roughness:.05,metalness:.6,depthWrite:!1}),Vg=new fe({vertexColors:!0,roughness:.08,metalness:.5}),Nf=new ye({vertexColors:!0}),Ff={},Gg=i=>Ff[i]||(Ff[i]=ef(i)),Wg=new Oe({color:10467519,transparent:!0,opacity:.16,depthWrite:!1,side:Te}),Xg=new Ae(1,1.02),ya={};function qg(i){if(ya[i])return ya[i];let t=dn[i],e=t.exterier();if(t.nove&&t.nove.size&&Jl(e.telo,t.nove),t.nakl)return ya[i]={m:t,telo:e.telo,S:[],stoja:[],lezia:[],napis:kf(t)};let n=t.interier();return ya[i]={m:t,telo:e.telo,sklo:e.sklo,vn:n.b.build(),sv:t.svetla(),S:n.S,stoja:n.stoja||[],lezia:n.lezia||[],napis:kf(t)}}function kf(i){let t=[],e=(r,o,a)=>{let l=document.createElement("canvas");l.height=64;let c=l.getContext("2d");c.font="700 52px Arial",l.width=Math.ceil(c.measureText(r).width)+12,c=l.getContext("2d"),c.font="700 52px Arial",c.fillStyle=a,c.textBaseline="middle",c.fillText(r,6,34);let h=new Re(l);return h.colorSpace=de,h.anisotropy=8,[new Ae(o*l.width/64,o),new fe({map:h,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2})]},n=i.napis[0]?e(i.napis[0],.3,"#b3151b"):null,s=e(i.napis[1],i.jedia?.24:.16,"#f0e6cc");for(let r of[-1,1]){if(n)for(let o of[-1,1])t.push([n,r,2.55,o*10.5]);t.push([s,r,i.nakl?1.08:i.jedia?1.78:1.35,i.nakl?-i.roz.len*.24:0])}return t}var Of={},ba=class{constructor(t,e){this.scene=t,this.net=e,this.voz=[],this.P=[],this.H=this.T=null,this.L=0,this.car=0,this.det=!0;let n=this.sc=new rn;this.hemi=new Ai(16777215,10129796,1),this.sun=new Ri(16777215,1),this.koren=new re,n.add(this.hemi,this.sun,this.koren),this.spr=[kr($s),kr($s)],this.con={car:1,z:-6,x:0,dir:1,pauza:0,krok:0,w:1,ry:0}}set(t,e){for(let s of this.voz)this.scene.remove(s.G,...s.B),s.hum&&!this.spolu&&s.hum.dispose();this.loko=e;let n=e.len/2;this.voz=t.map((s,r)=>{let o=qg(s),a=o.m.roz||vn;if(o.m.nakl){let w=new re,T=new mt(o.telo,Uf);T.castShadow=T.receiveShadow=!0,w.add(T);for(let[[b,R],D,I,z]of o.napis){let W=new mt(b,R);W.position.set(D*1.362,I,z),W.rotation.y=D*Math.PI/2,w.add(W)}let A=[Fr(),Fr()],M={t:o,z:a,G:w,B:A,dv:[],seats:[],n:0,D:n+a.len/2,vnut:[]};return this.scene.add(w,...A),n+=a.len,M}let l=new re,c=this.spolu&&Of[s],h,u,f;if(c)({L:h,seats:u,hum:f}=c);else{let w=_n(100+r*17);h=new qs(50+r*31),u=o.S.map(T=>({...T,plne:w()<o.m.obsad}));for(let T of u)T.plne&&h.sedi(T.x,et,T.z,T.ry,o.m.jedia?w()<.7?"je":"kava":null);for(let[T,A,M]of o.lezia)w()<o.m.lozka&&h.lezi(T,A,M);for(let[T,A,M,b]of o.stoja)h.stoji(T,et,A,M,b);f=h.build(),this.spolu&&(Of[s]={L:{n:h.n},seats:u,hum:f})}let d=new mt(o.telo,Uf),m=new mt(o.sklo,zf),g=new mt(o.vn,Js),x=new mt(f,$s),p=new mt(o.sv,Nf);d.castShadow=d.receiveShadow=g.castShadow=g.receiveShadow=x.receiveShadow=!0,m.renderOrder=3,l.add(d,m,g,x,p,Ef());for(let[[w,T],A,M,b]of o.napis){let R=new mt(w,T);R.position.set(A*1.418,M,b),R.rotation.y=A*Math.PI/2,l.add(R)}let v=[Fr(),Fr()];this.scene.add(l,...v);let y=new re,_=[];y.add(new mt(o.vn,Js),new mt(f,$s),new mt(o.sv,Nf));for(let w of[-1,1]){let[T,A]=o.m.zad[w<0?0:1];for(let[M,b,R,D,I]of[[0,.84,w*11.935,.8,1],[(T+A)/2,+(A-T).toFixed(2),w*10.6,-Math.min(A-T-.05,.86),0]]){let z=new re,W=new mt(Xg,Wg);W.scale.x=b-.24,W.position.y=et+1.35,W.renderOrder=4,z.add(new mt(Gg(b),Js),W),z.position.set(M,0,R),y.add(z),_.push({k:z,x:M,z:R,posun:D,prechod:I,o:0,chce:0})}}let E={t:o,z:a,G:l,B:v,I:y,dv:_,hum:f,seats:u,n:h.n,D:n+vn.len/2,vnut:[g,x,p],sklo:m};return n+=vn.len,E}),this.len=n+e.len/2,this.L=2*e.bogie,this.voz.length&&(this.L=e.bogie+this.voz[this.voz.length-1].D+this.voz[this.voz.length-1].z.bogie),this.mass=this.voz.reduce((s,r)=>s+r.z.mass,e.mass),this.brake=this.voz.reduce((s,r)=>s+r.z.brake,e.brake),this.spocitaj(),this.car=0,Object.assign(this.con,{car:1,z:-6,dir:1,pauza:0}),this.detail(this.det)}spocitaj(){let t=0;for(;this.voz[t]&&!this.voz[t].t.m.nakl;)t++;this.osob=t}detail(t){this.det=t;for(let e of this.voz)e.sklo&&(e.sklo.material=t?zf:Vg)}get ludi(){return this.voz.reduce((t,e)=>t+e.n,0)}place(t,e){this.H={...t},this.T={...t},this.P=[{e:t.e,d:t.d}];let n=this.L;e||(n-=this.vpred(n/2)),n-=this.vzad(n),n>.01&&this.vpred(n)}zPolohy(t){this.P=t.P.map(([n,s])=>({e:n,d:s})),this.H={e:t.e,s:Math.min(t.s,this.net.edges[t.e].len),d:t.d};let e=this.P.length-1;for(;e>=0&&(this.P[e].e!==t.e||this.P[e].d!==t.d);)e--;e<0?this.P=[{e:t.e,d:t.d}]:this.P.length=e+1,this.T=this.at(this.L)}blizko(t){let e=t.position;for(let n of this.voz){let s=this.det&&Math.hypot(n.G.position.x-e.x,n.G.position.y-e.y,n.G.position.z-e.z)<190;for(let r of n.vnut)r.visible=s}}vpred(t,e){return Math.abs(this.net.move(this.H,t,e,n=>this.P.push({e:n.e,d:n.d})))}vzad(t,e){return Math.abs(this.net.move(this.T,-t,e,n=>this.P.unshift({e:n.e,d:n.d})))}move(t,e){let n=t>0?this.vpred(t,e):this.vzad(-t,e),s=this.P;if(t>0)for(this.T=this.at(this.L);s.length>1&&s[0]!==this.T.p;)s.shift();else for(this.H=this.od(this.L);s.length>1&&s[s.length-1]!==this.H.p;)s.pop();return n}at(t){let e=this.P,n=e.length-1,s=this.H.s;for(;;){let r=e[n],o=this.net.edges[r.e],a=r.d>0?s:o.len-s;if(t<=a||!n)return{e:r.e,d:r.d,s:Math.max(0,Math.min(o.len,s-r.d*t)),p:r};t-=a,n--;let l=e[n],c=this.net.edges[l.e];s=l.d>0?c.len:0}}od(t){let e=this.P,n=0,s=this.T.s;for(;;){let r=e[n],o=this.net.edges[r.e],a=r.d>0?o.len-s:s;if(t<=a||n===e.length-1)return{e:r.e,d:r.d,s:Math.max(0,Math.min(o.len,s+r.d*t)),p:r};t-=a,n++;let l=e[n];s=l.d>0?0:this.net.edges[l.e].len}}obeh(){this.ids=null;let t=s=>({e:s.e,s:s.s,d:-s.d}),e=this.H;this.H=t(this.T),this.T=t(e),this.P=this.P.reverse().map(s=>({e:s.e,d:-s.d})),this.voz.reverse();{let s=this.loko.len/2;for(let r of this.voz)r.D=s+r.z.len/2,s+=r.z.len}this.spocitaj();let n=this.voz.length;this.car&&(this.car=this.voz.length+1-this.car),this.con.car=n+1-this.con.car,(this.con.car>this.osob||this.con.car<1)&&Object.assign(this.con,{car:1,z:-6})}celo(t){return t>0||!this.voz.length?{l:t>0?this.H:this.T,over:this.loko.len/2-this.loko.bogie}:{l:this.T,over:this.voz[this.voz.length-1].z.len/2-this.voz[this.voz.length-1].z.bogie}}pose(t,e,n){let s={},r={},o=Math.min(1,Math.abs(n)/30);this.sklon=0;for(let[a,l]of this.voz.entries()){let c=[this.at(this.loko.bogie+l.D-l.z.bogie),this.at(this.loko.bogie+l.D+l.z.bogie)];[s,r].forEach((f,d)=>{let m=c[d];this.net.at(m.e,m.s,f),f.y=this.net.y(m.e,m.s),l.B[d].position.set(f.x,f.y,f.z),l.B[d].rotation.order="YXZ"});let h=Math.atan2(s.y-r.y,2*l.z.bogie),u=l.G;l.lim=this.net.limit(c[1].e,c[1].s),this.sklon+=h,l.B.forEach((f,d)=>{let m=d?r:s,g=c[d].d;f.rotation.set(h,Math.atan2(-m.tx*g,-m.tz*g),0);for(let x of f.userData.wheels)x.rotation.x=-e*this.loko.wheel/vn.wheel}),u.position.set((s.x+r.x)/2,(s.y+r.y)/2+Math.sin(t*.7+a)*.005*o,(s.z+r.z)/2),u.rotation.order="YXZ",u.rotation.set(h,Math.atan2(-(s.x-r.x),-(s.z-r.z)),Math.sin(t*.27+a*1.3)*.0035*o)}}priprav(t,e){this.osob&&(this.vstup(1),t.compile(this.sc,e),this.vstup(0))}update(t,e,n,s){if(Ma.uCas.value+=t,Ma.uLit.value=.26+n*.42,!this.osob){for(let d of this.spr)d.parent&&d.parent.remove(d);return}let r=this.con,o=(d,m)=>{let g=d.t.m.os,x=1;for(;x<g.length-1&&g[x][0]<m;)x++;let p=Math.max(0,Math.min(1,(m-g[x-1][0])/(g[x][0]-g[x-1][0])));return g[x-1][1]+(g[x][1]-g[x-1][1])*p},a=this.voz[r.car-1];if(s&&s.car===r.car&&Math.hypot(s.x-r.x,s.z-r.z)<1.15)r.w+=(0-r.w)*Math.min(1,t*8),r.cil=Math.atan2(-(s.x-r.x),-(s.z-r.z));else if(r.pauza>0)r.pauza-=t,r.w+=(0-r.w)*Math.min(1,t*6),r.cil=r.str;else{r.w+=(1-r.w)*Math.min(1,t*6),r.z+=r.dir*.75*t,r.krok+=t*5.4,r.cil=r.dir>0?Math.PI:0;let d=o(a,r.z);if(r.cil+=Math.atan2((d-r.x)*-1,.6)*r.dir*-.4,r.x+=(d-r.x)*Math.min(1,t*5),Math.abs(r.z)<9&&Math.random()<t*.16&&(r.pauza=3+Math.random()*5,r.str=Math.random()<.5&&r.x<.6?-Math.PI/2:Math.PI/2),Math.abs(r.z)>(r.dir<0&&r.car===1||r.dir>0&&r.car===this.osob?11.3:12.25)){let m=r.car+r.dir;m<1||m>this.osob?(r.dir*=-1,r.z=Math.sign(r.z)*11.25,r.pauza=4,r.str=r.dir>0?Math.PI:0):(r.car=m,r.z=-r.dir*12.24,a=this.voz[m-1],r.x=0)}}let c=r.cil-r.ry;for(;c>Math.PI;)c-=6.283185;for(;c<-Math.PI;)c+=6.283185;r.ry+=c*Math.min(1,t*7);let[h,u]=this.spr;for(let d of[h,u])d.position.set(r.x,et,r.z),d.rotation.y=r.ry,d.userData.hyb(r.krok,r.w,Ma.uCas.value);h.parent!==a.G&&a.G.add(h),this.car&&Math.abs(this.car-r.car)<2?u.parent!==a.I&&a.I.add(u):u.parent&&u.parent.remove(u),this.dvere(t,s);let[f]=[e.position];for(let d of this.voz){let m=this.det&&Math.hypot(d.G.position.x-f.x,d.G.position.y-f.y,d.G.position.z-f.z)<190;for(let g of d.vnut)g.visible=m}h.visible=a.vnut[0].visible}vstup(t){if(this.car=t,this.koren.clear(),t){for(let e of[t-1,t,t-2])if(this.voz[e]&&this.voz[e].I){let n=this.voz[e].I;n.position.set(0,0,0),n.quaternion.identity(),this.koren.add(n)}}}susedia(){let t=this.voz[this.car-1].G,e=t.quaternion.clone().invert();for(let n of[this.car-2,this.car]){let s=this.voz[n];!s||!s.I||(s.I.position.copy(s.G.position).sub(t.position).applyQuaternion(e),s.I.quaternion.copy(e).multiply(s.G.quaternion))}}dvere(t,e){let n=this.con;this.voz.slice(0,this.osob).forEach((s,r)=>{let o=r+1,a=e?e.z-(o-e.car)*vn.len:1e9,l=n.z-(o-n.car)*vn.len;if(!(e&&Math.abs(o-e.car)>1&&Math.abs(o-n.car)>1))for(let c of s.dv){let h=c.prechod&&(c.z<0&&o===1&&!e||c.z>0&&o===this.osob),u=Math.abs(a-c.z),f=Math.abs(l-c.z),d=!h&&(u<(c.chce?1.7:1.35)||f<(c.chce?1.3:1))?1:0;if(d!==c.chce&&(c.chce=d,e&&u<9&&this.zvuk&&this.zvuk(d,(c.prechod?1:.8)/(1+u*.35))),c.o!==d){c.o=Math.max(0,Math.min(1,c.o+(d?2.1:-1.5)*t));let m=c.o*c.o*(3-2*c.o);c.k.position.x=c.x+c.posun*m}}})}can(t,e){let n=this.voz[this.car-1],s=Math.abs(e);for(let r of n.dv)if(Math.abs(e-r.z)<.2&&r.o<.6)return!1;return s>=10.65&&s<=11.6&&Math.abs(t)<1.1||s>=11.4&&s<=12.6&&Math.abs(t)<.3||n.t.m.chodba.some(r=>t>=r[0]&&t<=r[1]&&e>=r[2]&&e<=r[3])}volne(t,e){let n=null;for(let s of this.voz[this.car-1].seats)if(!s.plne){let r=Math.hypot(s.x-t,s.z-e);r<1.05&&(!n||r<n.d)&&(n={...s,d:r})}return n}svetlo(t,e,n){this.susedia();let s=t.night;this.hemi.color.copy(t.hemi.color),this.hemi.intensity=(.25+t.hemi.intensity*.95)*(1-e*.75),this.sun.color.copy(t.sun.color),this.sun.intensity=t.sun.intensity*.2*(1-e)*(1-s),this.sun.position.copy(t.dir).applyAxisAngle(De.DEFAULT_UP,-n).multiplyScalar(5)}};var Gr=class i{constructor(t,e,n){this.idx=t,this.base=e,this.ver=n||"",this.cell=40,this.stations=t.st.map(s=>({name:s[0],lon:s[1],lat:s[2],halt:!!s[3],x:0,z:0,on:[]})),this.clear()}clear(){this.edges=[],this.list=[],this.links=new Map,this.state=new Map,this.onEdge=new Map,this.grid=new Map,this.cells=new Map;for(let t of this.stations)t.on=[]}setOrigin(t){this.clear();let e=t.lat/1e7,n=Math.PI/180;this.raw={lat:e,lon:t.lon/1e7,kx:111412.88*Math.cos(e*n)-93.5*Math.cos(3*e*n),ky:111132.95-559.85*Math.cos(2*e*n),h0:0};for(let s of this.stations)s.x=this.X(s.lon),s.z=this.Z(s.lat);this.gen=(this.gen||0)+1}X(t){return(t/1e7-this.raw.lon)*this.raw.kx}Z(t){return-(t/1e7-this.raw.lat)*this.raw.ky}pts(t){let e=[],n=0,s=0;for(let r=0;r<t.length;r+=2)n+=t[r],s+=t[r+1],e.push([this.X(n),this.Z(s)]);return e}load(t,e,n,s){let r=this.gen,o=[];for(let[a,l,c]of this.idx.c)if(!(Math.max(Math.abs(this.X(l)-t),Math.abs(this.Z(c)-e))>n+this.idx.cs/2)){if(!this.cells.has(a)){let u={ok:0};this.cells.set(a,u),u.p=fetch(this.base+a+".json"+this.ver).then(f=>{if(!f.ok)throw new Error("HTTP "+f.status);return f.json()}).then(f=>{r===this.gen&&(u.ok=1,s(this.add(f),f))}).catch(()=>{r===this.gen&&(u.ok=-1,setTimeout(()=>{r===this.gen&&this.cells.delete(a)},5e3))})}this.cells.get(a).ok||o.push(this.cells.get(a).p)}return Promise.all(o)}add(t){let e=[];return t.e.forEach((n,s)=>{let r=t.g+s,o=this.pts(n.p),a=o.length,l=new Float64Array(a),c=new Float64Array(a),h=new Float64Array(a);for(let v=0;v<a;v++)l[v]=o[v][0],c[v]=o[v][1],v&&(h[v]=h[v-1]+Math.hypot(l[v]-l[v-1],c[v]-c[v-1]));let u=new Float64Array(a),f=Math.PI/180;for(let v=1;v<a;v++){let y=this.raw.lat-(c[v]+c[v-1])/2/this.raw.ky;u[v]=u[v-1]+Math.hypot((l[v]-l[v-1])*(111412.88*Math.cos(y*f)-93.5*Math.cos(3*y*f))/this.raw.kx,c[v]-c[v-1])}let d=h[a-1],m=v=>v/1e5*d,g=0,x=Float32Array.from(n.h,v=>(g+=v)/100);this.raw.h0||(this.raw.h0=Math.round(x[0]));for(let v=0;v<x.length;v++)x[v]-=this.raw.h0;let p={i:r,x:l,z:c,s:h,c:u,n:a,h:x,len:d,br:(n.br||[]).map(v=>v.map(m)),tu:(n.tu||[]).map(v=>v.map(m)),v:n.v.map(([v,y])=>[m(v),y]),main:n.m||0,el:!!n.el};if(this.edges[r]=p,this.list.push(p),e.push(p),n.a&&this.links.set(r*2,n.a),n.b&&this.links.set(r*2+1,n.b),n.st){let v=[];for(let[y,_]of n.st)v.push({st:y,s:m(_)}),this.stations[y].on.push({e:r,s:m(_)});this.onEdge.set(r,v)}for(let v=1;v<a;v++){let y=Math.ceil((h[v]-h[v-1])/20),_=null;for(let E=0;E<=y;E++){let w=Math.floor((l[v-1]+(l[v]-l[v-1])*E/y)/this.cell)+","+Math.floor((c[v-1]+(c[v]-c[v-1])*E/y)/this.cell);w!==_&&(_=w,this.grid.has(w)||this.grid.set(w,[]),this.grid.get(w).push([r,v,l[v-1],c[v-1],l[v],c[v]]))}}}),e}around(t,e,n){let s=Math.ceil(n/this.cell),r=Math.floor(t/this.cell),o=Math.floor(e/this.cell),a=[];for(let l=r-s;l<=r+s;l++)for(let c=o-s;c<=o+s;c++){let h=this.grid.get(l+","+c);if(h)for(let u of h)a.push(u)}return a}static segDist(t,e,n){let s=t[4]-t[2],r=t[5]-t[3],o=s*s+r*r||1e-9,a=((e-t[2])*s+(n-t[3])*r)/o;return a=a<0?0:a>1?1:a,Math.hypot(t[2]+s*a-e,t[3]+r*a-n)}zc(t,e){let n=this.edges[t],s=n.c;if(e<=0)return 0;if(e>=s[n.n-1])return n.len;let r=1,o=n.n-1;for(;r<o;){let a=r+o>>1;s[a]<e?r=a+1:o=a}return n.s[r-1]+(n.s[r]-n.s[r-1])*(e-s[r-1])/(s[r]-s[r-1]||1)}near(t,e,n,s=-1){let r=n;for(let o of this.around(t,e,n))if(o[0]!==s){let a=i.segDist(o,t,e);a<r&&(r=a)}return r}at(t,e,n={}){let s=this.edges[t],r=1,o=s.n-1;for(;r<o;){let c=r+o>>1;s.s[c]<e?r=c+1:o=c}let a=s.s[r]-s.s[r-1]||1e-9,l=(e-s.s[r-1])/a;return n.tx=(s.x[r]-s.x[r-1])/a,n.tz=(s.z[r]-s.z[r-1])/a,n.x=s.x[r-1]+(s.x[r]-s.x[r-1])*l,n.z=s.z[r-1]+(s.z[r]-s.z[r-1])*l,n}y(t,e){let n=this.edges[t],s=n.h.length-1,r=Math.max(0,Math.min(s-1e-6,e/n.len*s)),o=Math.floor(r);return n.h[o]+(n.h[o+1]-n.h[o])*(r-o)}yNear(t,e,n=60){let s=n,r=null;for(let o of this.around(t,e,n)){let a=i.segDist(o,t,e);if(a<s){s=a;let l=this.edges[o[0]],c=o[4]-o[2],h=o[5]-o[3],u=c*c+h*h||1e-9,f=Math.max(0,Math.min(1,((t-o[2])*c+(e-o[3])*h)/u));r=this.y(o[0],l.s[o[1]-1]+Math.sqrt(u)*f)}}return r}limit(t,e){let n=this.edges[t].v,s=n[0][1];for(let r of n)r[0]<=e&&(s=r[1]);return s}next(t){let e=this.links.get(t);if(!e)return-1;let n=e[Math.min(this.state.get(t)||0,e.length-1)];return this.edges[n>>1]?n:-2}move(t,e,n,s){let r=Math.abs(e),o=Math.sign(e);for(;r>0;){let a=t.d*o,l=this.edges[t.e],c=a>0?l.len-t.s:t.s;if(r<=c){t.s+=a*r,r=0;break}r-=c;let h=t.e*2+(a>0?1:0),u=this.next(h);if(u<0){t.s=a>0?l.len:0;break}let f=this.links.get(u);if(f){let m=f.indexOf(h);m>=0&&this.state.set(u,m)}n&&n(f&&f.length>1||this.links.get(h).length>1),t.e=u>>1;let d=u&1;t.s=d?this.edges[t.e].len:0,t.d=(d?-1:1)*o,s&&s(t)}return o*(Math.abs(e)-r)}ahead(t,e,n){let s=[],r=t.e,o=t.s,a=t.d*e,l=0;for(;l<n&&s.length<200;){let c=this.edges[r],h=a>0?c.len-o:o,u=r*2+(a>0?1:0),f=this.links.get(u)||null;s.push({e:r,from:o,sign:a,d0:l,len:h,key:u,opts:f}),l+=h;let d=this.next(u);if(d<0){s.open=d===-2;break}r=d>>1,a=d&1?-1:1,o=d&1?this.edges[r].len:0}return s}leftRight(t){let e=this.links.get(t),n=t>>1,s=t&1,r=this.edges[n],o=this.at(n,s?r.len:0),a=s?1:-1,l=o.tx*a,c=o.tz*a;return e.filter(h=>this.edges[h>>1]).map(h=>{let u=e.indexOf(h),f=this.edges[h>>1],d=Math.min(30,f.len),m=this.at(h>>1,h&1?f.len-d:d);return{i:u,a:Math.atan2(l*(m.z-o.z)-c*(m.x-o.x),l*(m.x-o.x)+c*(m.z-o.z))}}).sort((h,u)=>h.a-u.a)}};var Yg=["lavicka","lampast","tabula","pristresok","strecha"],Zg=["zastavka","stlp","kontajner"],av=["dom","stanica","stoziar","znacka","lampa","strom",...Yg,...Zg],Bf={kolaje:1,trakcia:2,navestidla:3,stanice:4,domy:5,stromy:6,upravy:7};function kn(i,t){this.x=i,this.y=t}kn.prototype={clone(){return new kn(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:kn};kn.convert=function(i){if(i instanceof kn)return i;if(Array.isArray(i))return new kn(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new kn(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var Kl=class{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=s[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],s,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),s&&n.push(s),s=[new kn(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),s&&s.push(new kn(a,l));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,s=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){let u=t.readVarint();if(n=u&7,s=u>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let s=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(f){return[(f.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(f.y+o)*2/s)*Math.PI))-90]}function c(f){return f.map(l)}let h;if(this.type===1){let f=[];for(let m of a)f.push(m[0]);let d=c(f);h=f.length===1?{type:"Point",coordinates:d[0]}:{type:"MultiPoint",coordinates:d}}else if(this.type===2){let f=a.map(c);h=f.length===1?{type:"LineString",coordinates:f[0]}:{type:"MultiLineString",coordinates:f}}else if(this.type===3){let f=$g(a),d=[];for(let m of f)d.push(m.map(c));h=d.length===1?{type:"Polygon",coordinates:d[0]}:{type:"MultiPolygon",coordinates:d}}else throw new Error("unknown feature type");let u={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(u.id=this.id),u}};Kl.types=["Unknown","Point","LineString","Polygon"];function $g(i){let t=i.length;if(t<=1)return[i];let e=[],n,s;for(let r=0;r<t;r++){let o=Jg(i[r]);o!==0&&(s===void 0&&(s=o<0),s===o<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function Jg(i){let t=0;for(let e=0,n=i.length,s=n-1,r,o;e<n;s=e++)r=i[e],o=i[s],t+=(o.x-r.x)*(r.y+o.y);return t}var fv=typeof TextDecoder>"u"?null:new TextDecoder("utf-8");var Kg={leto:[["#b39a50",1.9,"#bfa353"],["#c0a75c",2,"#c9ad5c"],["#4f6a2b",2.7,"#557a2a",.75],["#a8a057",1.6,"#b0a558"],["#5a7a30",1.1,"#5f8a2e"],["#b49c62",.42,"#bfa566",.25,"balik"],["#a8922c",1.6,"#d6ae1e",.75],["#54682f",.9,"#4f7a2c",.75],["#7a6146",0]],jar:[["#4f8430",.9,"#4f9a2c",.25],["#5c9038",.75,"#5fa534",.25],["#765d43",0],["#c6b01f",1.8,"#e0c61c",.5],["#806749",0],["#568a32",.9,"#58963a"],["#7a6245",.4,"#5fa03a",.75],["#649540",.7,"#68a83c",.25],["#6b5540",0]],jesen:[["#a58f5b",.42,"#b59a5c",.25,"balik"],["#654f39",0],["#5a4634",0],["#94793f",2.5,"#a5864a",.75],["#6a6b3a",.32,"#5f9036",.25],["#5f7a38",.4,"#5a9434",.25],["#64783a",.8,"#6d8238"],["#705840",0],["#ab9560",.4,"#b89e62",.25]],zima:[["#58452f",0],["#64503a",0],["#5a6a38",.34,"#4f7a30",.25],["#4f6434",.36,"#4a7430",.25],["#948055",.4,"#a88f58",.25],["#87734a",.36,"#9c8450",.25],["#6f6a42",.45,"#7c7444"],["#523f2d",0],["#7d6845",.4,"#8f7748",.75]]},jg=Kg.leto;var jl={uSn:{value:new te(9999,0)},uAlt:{value:0},uRok:{value:new H(0,0,0)},uMok:{value:0},uKraj:{value:0}},Ql=`
uniform vec2 uSn; uniform float uAlt,uMok;
float snehN(float n,float y){ float c=uSn.y*smoothstep(uSn.x-110.0,uSn.x+140.0,y+uAlt+(n-0.5)*170.0), t=mix(0.86,-0.12,c); return smoothstep(t,t+0.2,n)*step(0.01,c); }
float sneh(vec3 w,float ny){ return snehN(mtN(w.xz*0.013)*0.4+mtN(w.xz*0.09)*0.3+mtN(w.xz*0.8)*0.3,w.y)*smoothstep(0.3,0.7,ny); }
const vec3 SNF=vec3(0.76,0.81,0.88);`;function Ks(i,t,e,n){let s=i.onBeforeCompile;return i.customProgramCacheKey=()=>"sneh-"+t,i.onBeforeCompile=(r,o)=>{s&&s.call(i,r,o),Object.assign(r.uniforms,jl),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 sw=vec4(transformed,1.0);
#ifdef USE_INSTANCING
sw=instanceMatrix*sw;
#endif
vSw=(modelMatrix*sw).xyz; vSy=inverseTransformDirection(transformedNormal,viewMatrix).y; }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`+n+Ql).replace("#include <alphatest_fragment>",`diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vSw,vSy)*${e.toFixed(2)});
#include <alphatest_fragment>`)},i}var On=-.6;function is(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Wr=(i,t)=>(Math.imul(i,73856093)^Math.imul(t,19349663))>>>0,Qs=`
uniform vec3 uRok; uniform float uKraj;
float mtH(vec2 p){ p=fract(p*vec2(0.1031,0.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float mtN(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mtH(i),mtH(i+vec2(1,0)),f.x),mix(mtH(i+vec2(0,1)),mtH(i+vec2(1,1)),f.x),f.y); }
vec3 meadow(vec2 p){
  float a=mtN(p*0.011)*0.6+mtN(p*0.037+17.0)*0.4, b=mtN(p*0.16+5.0)*0.6+mtN(p*0.55)*0.4;
  vec3 c=mix(vec3(0.075,0.135,0.022),vec3(0.155,0.205,0.045),smoothstep(0.25,0.75,a));
  c=mix(c,vec3(0.21,0.205,0.07),smoothstep(0.62,0.9,a*0.55+b*0.5)*0.55);
  float g=dot(c,vec3(0.3,0.6,0.1)); c=mix(c,vec3(1.10,0.93,0.50)*g,uRok.x*0.8); c=mix(c,vec3(1.30,1.02,0.38)*g,uRok.y*0.5); c=mix(c,vec3(0.62,1.28,0.30)*g*1.1,uRok.z*0.55);
  c=mix(c,vec3(1.24,1.02,0.55)*dot(c,vec3(0.3,0.6,0.1)),uKraj*0.42*(1.0-uRok.x)*(1.0-uRok.z*0.7)*(0.6+0.8*a));
  return c*(0.78+0.44*b);
}`;function Qg(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Re(s);return n&&(r.colorSpace=de),r.anisotropy=8,r}function js(i,t){let e=is(i==="needle"||i==="mak"?11:23);return Qg(256,256,(n,s)=>{if(n.clearRect(0,0,s,s),i==="needle"||i==="mak"){let r=i==="needle"?[52,84,44]:t==="zima"?null:t==="jesen"?[186,138,38]:t==="jar"?[116,158,62]:[92,128,58],o=(a,l,c,h,u)=>{let f=a+Math.cos(c)*h,d=l+Math.sin(c)*h;if(n.strokeStyle=r?"#4a3a28":"#7a6650",n.lineWidth=(r?2.5:4.5)-u,n.beginPath(),n.moveTo(a,l),n.lineTo(f,d),n.stroke(),r)for(let m=0;m<h/1.6;m++){let g=m/(h/1.6),x=a+(f-a)*g,p=l+(d-l)*g,v=.7+e()*.5;n.strokeStyle=`rgb(${r[0]*v|0},${r[1]*v|0},${r[2]*v|0})`,n.lineWidth=1.8;for(let y of[-1,1]){let _=c+y*(.7+e()*.4),E=9+e()*7;n.beginPath(),n.moveTo(x,p),n.lineTo(x+Math.cos(_)*E,p+Math.sin(_)*E),n.stroke()}}if(u<1)for(let m=1;m<9;m++)for(let g of[-1,1])o(a+(f-a)*m/9,l+(d-l)*m/9,c+g*.85,h*.42*(1.1-m/9),u+1)};o(6,s/2,0,s-24,0)}else if(i==="tuft")for(let r=0;r<34;r++){let o=e()*6.28,a=Math.sqrt(e())*s*.3,l=s/2+Math.cos(o)*a,c=s/2+Math.sin(o)*a,h=.62+e()*.55;for(let u=0;u<46;u++){let f=e()*6.28,d=s*(.09+e()*.09);n.strokeStyle=`rgb(${66*h*(.85+e()*.3)|0},${100*h|0},${52*h|0})`,n.lineWidth=2,n.beginPath(),n.moveTo(l,c),n.lineTo(l+Math.cos(f)*d,c+Math.sin(f)*d),n.stroke()}}else if(t==="zima"){let r=(o,a,l,c,h)=>{let u=o+Math.cos(l)*c,f=a+Math.sin(l)*c,d=.8+e()*.4;if(n.strokeStyle=`rgb(${122*d|0},${108*d|0},${94*d|0})`,n.lineWidth=h,n.beginPath(),n.moveTo(o,a),n.lineTo(u,f),n.stroke(),c>16)for(let m=0;m<3;m++){let g=.35+e()*.65;r(o+(u-o)*g,a+(f-a)*g,l+(e()-.5)*1.9,c*(.45+e()*.25),Math.max(1.8,h*.66))}};for(let o=0;o<5;o++)r(s/2,s/2,o/5*6.28+e()*.5,s*(.27+e()*.1),4)}else{let r=t==="jesen"?[[196,120,34],[176,86,28],[206,158,50],[140,110,42]]:t==="jar"?[[108,150,52],[122,164,62]]:[[88,122,46]];for(let o=0;o<(t==="jesen"?170:230);o++){let a=e()*6.28,l=Math.sqrt(e())*s*.43,c=s/2+Math.cos(a)*l,h=s/2+Math.sin(a)*l,u=.65+e()*.6,f=8+e()*8;n.save(),n.translate(c,h),n.rotate(e()*6.28);let d=r[e()*r.length|0];n.fillStyle=`rgb(${d[0]*u|0},${d[1]*u|0},${d[2]*u|0})`,n.beginPath(),n.ellipse(0,0,f,f*.55,0,0,6.3),n.fill(),n.strokeStyle="rgba(210,230,150,.25)",n.beginPath(),n.moveTo(-f,0),n.lineTo(f,0),n.stroke(),n.restore()}}})}var tr=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}quad(t,e,n,s,r){let o=this.p.length/3;for(let[a,l]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let c=t.clone().addScaledVector(e,a).addScaledVector(n,l);this.p.push(c.x,c.y,c.z);let h=typeof s=="function"?s(c):s;this.n.push(h.x,h.y,h.z),this.uv.push(a/2+.5,l/2+.5),this.c.push(r[0],r[1],r[2])}this.i.push(o,o+1,o+2,o,o+2,o+3)}geo(){let t=new pe;return t.setAttribute("position",new kt(this.p,3)),t.setAttribute("normal",new kt(this.n,3)),t.setAttribute("uv",new kt(this.uv,2)),t.setAttribute("color",new kt(this.c,3)),t.setIndex(this.i),t}},oe=(i,t,e)=>new H(i,t,e);function Xr(i,t={}){let e=is(i),n=t.H||15,s=new tr;for(let r=1.2;r<n-.2;r+=(.42+(n-r)*.018)*(t.st||1)){let o=1-r/n,a=.35+(t.w||3.3)*Math.pow(o,t.e||.85),l=Math.max(4,Math.round(5+o*5)),c=e()*6.28;for(let h=0;h<l;h++){let u=c+(h+e()*.5)/l*6.28,f=a*(.8+e()*.35),d=-.28-o*.22+e()*.12,m=oe(Math.cos(u)*Math.cos(d),Math.sin(d),Math.sin(u)*Math.cos(d)),g=oe(-Math.sin(u),(e()-.5)*.5,Math.cos(u)).normalize(),x=.75+e()*.3,p=oe(Math.cos(u)*.75,.75,Math.sin(u)*.75).normalize(),v=.8+.5*(1-o)*e();s.quad(m.clone().multiplyScalar(f/2).add(oe(0,r,0)),m.multiplyScalar(f/2),g.multiplyScalar(f*.36*x),p,[v,v,v])}}return s.quad(oe(0,n-.5,0),oe(0,.8,0),oe(.3,0,0),oe(0,1,0),[1,1,1]),s.quad(oe(0,n-.5,0),oe(0,.8,0),oe(0,0,.3),oe(0,1,0),[1,1,1]),{leaf:s.geo(),trunk:new Ue(.03,.24,n,7).translate(0,n/2,0),tex:t.tex||"needle",H:n,W:8,bark:t.bark}}function li(i,t,e,n={}){let s=is(i),r=new tr,o=[],a=(n.t||[1,1,1]).map(d=>d*1.3),[l,c]=n.y||[.42,.36];for(let d=0;d<(n.n||9);d++){let m=s()*6.28,g=d?e*.27*(.5+s()*.7):0;o.push([oe(Math.cos(m)*g,t*(l+s()*c),Math.sin(m)*g),e*(.2+s()*.1)*(n.b||1)])}let h=oe(0,t*.56,0),u=n;if(n.vis)for(let d=0;d<90;d++){let m=s()*6.28,g=e*(.28+s()*.2),x=oe(Math.cos(m)*g,t*(.2+s()*.4),Math.sin(m)*g),p=.7+s()*.35;r.quad(x,oe(-Math.sin(m)*.45,0,Math.cos(m)*.45),oe(Math.cos(m)*.12,1.25,Math.sin(m)*.12),oe(Math.cos(m),.5,Math.sin(m)).normalize(),[p*a[0],p*a[1],p*a[2]])}for(let[d,m]of o)for(let g=0;g<(u.f||44);g++){let x=oe(s()-.5,s()-.42,s()-.5).normalize(),p=d.clone().addScaledVector(x,m*(.72+s()*.35)),v=.62+s()*.5,y=oe(s()-.5,s()-.5,s()-.5).cross(x).normalize(),_=x.clone().cross(y).normalize().addScaledVector(x,(s()-.5)*.9).normalize(),E=.62+.55*Math.min(1,p.distanceTo(h)/(e*.46));r.quad(p,y.multiplyScalar(v),_.multiplyScalar(v),p.clone().sub(h).normalize().lerp(x,.4).add(oe(0,.25,0)).normalize(),[E*(.92+s()*.16)*a[0],E*a[1],E*.9*a[2]])}let f=u.k||1;return{leaf:r.geo(),trunk:new Ue(.13*f,.3*f,t*.6,7).translate(0,t*.3,0),tex:"leaf",H:t*1.02,W:e*1.15,bark:u.bark}}function t2(i){let t=is(i),e=16,n=new tr,s=[],r=new Bt,o=a=>oe(Math.sin(a*.35)*.12,a,Math.cos(a*.29)*.1-.1);for(let a=0;a<9;a++){let l=o(e*a*.1),c=o(e*(a+1)*.1),h=c.clone().sub(l),u=h.length();r.geo(new Ue(.25-(a+1)*.019,.25-a*.019,u,8,1,!0),16777215,new yt().compose(l.add(c).multiplyScalar(.5),new Ne().setFromUnitVectors(oe(0,1,0),h.normalize()),oe(1,1,1)))}for(let a=0;a<11;a++){let l=a/10,c=a*2.4+t()*.7,h=e*(.55+l*.37),u=a===10?0:2.15*Math.sqrt(1-l*.72)*(.75+t()*.3),f=oe(Math.cos(c)*u,h+.5,Math.sin(c)*u),d=1.45-l*.35+t()*.2;s.push([f,d]);let m=o(h-.55);u&&r.rod([m.x,m.y,m.z],[f.x*.85,f.y-.2,f.z*.85],.05,16777215,5)}for(let[a,l]of s)for(let c=0;c<40;c++){let h=t()*6.28,u=t()*1.35-.35,f=Math.sqrt(Math.max(0,1-Math.min(1,u)**2)),d=oe(Math.cos(h)*f,Math.min(1,u),Math.sin(h)*f),m=a.clone().add(oe(d.x*l,d.y*l*.52,d.z*l).multiplyScalar(.62+t()*.4)),g=.4+t()*.2,x=oe(t()-.5,t()-.5,t()-.5).cross(d).normalize(),p=d.clone().cross(x).normalize().addScaledVector(d,(t()-.5)*1.1).normalize(),v=.6+.42*(d.y*.5+.5)+t()*.12;n.quad(m,x.multiplyScalar(g),p.multiplyScalar(g),d.clone().add(oe(0,.55,0)).normalize(),[v*.98,v,v*1.02])}return{leaf:n.geo(),trunk:r.build(),tex:"tuft",H:e*1.01,W:7.4,bark:9066040}}var e2=i=>{let t=li(i,11.5,5.4);return t.trunk=new Ue(.07,.17,8.4,7).translate(0,4.2,0),t.bark=13223611,t};function n2(i){let t=is(i),e=new tr;for(let n=0;n<150;n++){let s=t()*6.28,r=Math.sqrt(t())*2.4,o=.25+(1-(r/2.6)**2)*1.5*(.5+t()*.5),a=oe(Math.cos(s)*r*.4,1,Math.sin(s)*r*.4).normalize(),l=oe(t()-.5,t()-.5,t()-.5).cross(a).normalize(),c=a.clone().cross(l).addScaledVector(a,.6+t()*.5).normalize(),h=.55+o*.28+t()*.12;e.quad(oe(Math.cos(s)*r,o,Math.sin(s)*r),l.multiplyScalar(.5),c.multiplyScalar(.5),a,[h*.95,h,h*.9])}return{leaf:e.geo(),trunk:new Ue(.05,.1,.8,5).translate(0,.4,0),tex:"tuft",H:2.3,W:5.6}}var Hf=[2,3,4,6,8,9,10,11,15].map(i=>"dr=="+i+".0").join("||"),Gf="float prel(vec2 p){ return fract(52.9829189*fract(dot(floor(p),vec2(0.06711056,0.00583715)))); }",i2="smoothstep(uNr-46.0,uNr-8.0,distance(";function Vf(i,t,e){let n=i.onBeforeCompile,s=i.customProgramCacheKey;return i.customProgramCacheKey=()=>"prel-"+e+(e==="kmen"?"":s.call(i)),i.onBeforeCompile=(r,o)=>{n&&n.call(i,r,o),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uNr; uniform vec3 uAt; varying float vFd;`).replace("#include <project_vertex>",`#include <project_vertex>
vFd=0.0;
#ifdef USE_INSTANCING
vFd=${i2}(modelMatrix*vec4(instanceMatrix[3].xyz,1.0)).xz,uAt.xz));
#endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vFd; `+Gf).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd>0.0&&prel(gl_FragCoord.xy)<vFd) discard;`)},i}var Sa=class{constructor(t,e){this.scene=e,this.nearR=110,this.CAP=1500,this.last=null,this.u={uNr:{value:110},uAt:{value:new H(1e9,0,0)},uHole:{value:0}};let n={needle:js("needle"),leaf:js("leaf"),tuft:js("tuft"),mak:js("mak")},s=r=>Vf(new Oe({color:r||5062451}),this.u,"kmen");this.types=[Xr(1),Xr(2),li(5,11,8.5),li(8,8,7),li(9,2.2,2.8),t2(3),e2(12),Xr(21),li(31,21,4.6,{n:15,y:[.12,.78],b:1.25,f:26,t:[.95,1.02,.95]}),li(33,16,13,{n:13,b:.95,f:46,t:[.86,.92,.85],k:1.7}),li(35,9.5,9,{n:8,y:[.5,.3],f:34,vis:1,t:[1.12,1.12,1.1],k:1.5}),li(37,12.5,7.6,{n:8,y:[.5,.36],b:.85,f:30,t:[1.18,1.12,.85],bark:6181186}),Xr(39,{H:16,st:1.5,w:2.9,e:.7,tex:"mak",bark:7033152}),n2(41),Xr(43,{H:18,w:2.7,e:.55,bark:7828330}),li(45,4.6,4.8,{n:6,y:[.5,.26],f:30,t:[1.05,1.08,.95],k:.6})].map(r=>{let o=new Oe({map:n[r.tex],alphaTest:.42,side:Te,vertexColors:!0});o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",Jt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},Ks(o,"list"+(r.tex==="leaf"?1:2),r.tex==="leaf"||r.tex==="mak"?.55:.8,Qs),Vf(o,this.u,"list");let a=(l,c)=>{let h=new gn(l,c,this.CAP);return h.count=0,h.frustumCulled=!1,h.castShadow=h.receiveShadow=!0,e.add(h),h};return{...r,map:n[r.tex],leafM:a(r.leaf,o),trunkM:a(r.trunk,s(r.bark))}}),this.renderer=t,this.atlas(t)}rok(t){if(this.obd===t)return;this.obd=t;let e={leaf:js("leaf",t),mak:js("mak",t)};for(let n of this.types)e[n.tex]&&(n.map=e[n.tex],n.leafM.material.map=n.map);this.kresliAtlas(),this.last=null}atlas(t){let s=this.types.length,r=new Rn(192*s,512,{type:ts,generateMipmaps:!0,minFilter:si,samples:4}),o=new Lt;this.kresliAtlas=()=>{let d=t.getClearAlpha();t.getClearColor(o),t.setRenderTarget(r),t.setClearColor(2898968,0),t.clear(),this.types.forEach((m,g)=>{let x=new rn,p=new Us(-m.W/2,m.W/2,m.H,0,.1,60);p.position.set(0,0,30),x.add(new mt(m.leaf,new ye({map:m.map,alphaTest:.35,side:Te,vertexColors:!0})),new mt(m.trunk,new ye({color:m.bark||5062451}))),r.viewport.set(g*192+6,0,180,512),r.scissor.set(g*192,0,192,512),r.scissorTest=!0,t.setRenderTarget(r),t.render(x,p)}),r.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(o,d)},this.kresliAtlas();let a=[],l=[],c=[],h=[];for(let[d,m]of[[1,0],[0,1]]){let g=a.length/3;for(let[x,p]of[[-1,0],[1,0],[1,1],[-1,1]]){a.push(d*x/2,p,m*x/2);let v=oe(d*x*.6,.35+p*.6,m*x*.6).normalize();l.push(v.x,v.y,v.z),c.push(x/2+.5,p)}h.push(g,g+1,g+2,g,g+2,g+3)}this.quad={p:new kt(a,3),n:new kt(l,3),uv:new kt(c,2),ix:h};let u=this.impM=new Oe({map:r.texture,alphaTest:.3,side:Te}),f=this.types.map(d=>`vec2(${d.W.toFixed(2)},${d.H.toFixed(2)})`).join(",");u.onBeforeCompile=d=>{Object.assign(d.uniforms,this.u,jl),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
${Qs}${Ql}
attribute vec4 ia; attribute vec3 ib; uniform float uNr; uniform vec3 uAt; varying float vT; varying float vSk; varying float vFd; varying float vLi; const vec2 WH[${s}]=vec2[${s}](${f});`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((ib.x+0.03125+uv.x*0.9375)/${s}.0,uv.y); vT=ib.z;`).replace("#include <beginnormal_vertex>","float cr=cos(ib.y),sr=sin(ib.y); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);").replace("#include <begin_vertex>","vec2 wh=WH[int(ib.x+0.5)]*ia.w; vec3 transformed=vec3(position.x*wh.x,position.y*wh.y,position.z*wh.x); transformed.xz=vec2(transformed.x*cr-transformed.z*sr,transformed.x*sr+transformed.z*cr); vec3 wb=(modelMatrix*vec4(ia.xyz,1.0)).xyz; float nd=distance(wb.xz,uAt.xz); if(nd<uNr-46.0) transformed*=0.0; vFd=uNr>50.0?smoothstep(uNr-46.0,uNr-8.0,nd):1.0; transformed+=ia.xyz; { float dr=floor(ib.x+0.5); vLi=("+Hf+")?1.0:0.0; vSk=sneh(wb,1.0)*(("+Hf+")?0.34:0.52)*(0.45+0.55*position.y); }"),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying float vT; varying float vSk; varying float vFd; varying float vLi; `+Gf).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd<1.0&&prel(gl_FragCoord.xy)>=vFd) discard;`).replace("#include <map_fragment>",`#include <map_fragment>
float lm=dot(diffuseColor.rgb,vec3(0.33)); diffuseColor.rgb*=vT*mix(0.92,0.6,vLi); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.76,0.81,0.88),vSk*(0.55+0.45*smoothstep(0.02,0.12,lm)));`).replace("#include <normal_fragment_begin>",Jt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}between(t,e,n){let s=new Set,r=200,o=n[0]-t.x,a=n[1]-t.y,l=n[2]-t.z,c=o*o+l*l||1e-9,h=7;for(let u=Math.floor((Math.min(t.x,n[0])-h)/r);u<=Math.floor((Math.max(t.x,n[0])+h)/r);u++)for(let f=Math.floor((Math.min(t.z,n[2])-h)/r);f<=Math.floor((Math.max(t.z,n[2])+h)/r);f++){let d=e.ch.get(u+","+f);if(!(!d||!d.trees))for(let m of d.trees){let g=this.types[m[3]],x=g.W*m[4]*.5+1,p=((m[0]-t.x)*o+(m[2]-t.z)*l)/c;p=p<0?0:p>1?1:p,Math.hypot(t.x+o*p-m[0],t.z+l*p-m[2])<x&&t.y+a*p<m[1]+g.H*m[4]+.5&&s.add(m)}}return s}impostors(t,e,n,s){let r=new Float32Array(t.length*4),o=new Float32Array(t.length*3),a=new Pn,l=1e9,c=-1e9;t.forEach((u,f)=>{r.set([u[0]-e,u[1],u[2]-n,u[4]],f*4),o.set([u[3],u[5],u[6]],f*3),l=Math.min(l,u[1]),c=Math.max(c,u[1]+20)});let h=new ea;return h.setAttribute("position",this.quad.p),h.setAttribute("normal",this.quad.n),h.setAttribute("uv",this.quad.uv),h.setIndex(this.quad.ix),h.setAttribute("ia",new Ji(r,4)),h.setAttribute("ib",new Ji(o,3)),h.instanceCount=t.length,a.center.set(100,(l+c)/2,100),a.radius=150+(c-l)/2,h.boundingSphere=a,s&&(a.radius=9e3,a.center.set(0,0,0),this.farM||(this.farM=this.impM.clone(),this.farM.onBeforeCompile=u=>{this.impM.onBeforeCompile(u),u.uniforms.uNr=this.u.uHole},this.farM.customProgramCacheKey=()=>"far")),new mt(h,s?this.farM:this.impM)}update(t,e,n){let s=n?this.between(t,e,n):null,r=s?s.size+":"+[...s].reduce((p,v)=>p+v[0]*7+v[2],0).toFixed(1):"";if(this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=this.nearR,this.last&&this.last.key===r&&Math.hypot(t.x-this.last.x,t.z-this.last.z)<8)return;this.last={x:t.x,z:t.z,key:r};let o=this.nearR,a=200,l=new yt,c=new Ne,h=oe(0,1,0),u=oe(0,0,0),f=oe(1,1,1),d=new Lt,m=this.types.map(()=>0),g=Math.floor(t.x/a)*a,x=Math.floor(t.z/a)*a;for(let p=Math.floor((t.x-o)/a);p<=Math.floor((t.x+o)/a);p++)for(let v=Math.floor((t.z-o)/a);v<=Math.floor((t.z+o)/a);v++){let y=e.ch.get(p+","+v);if(!(!y||!y.trees))for(let _ of y.trees){if(s&&s.has(_)||Math.hypot(_[0]-t.x,_[2]-t.z)>=o||m[_[3]]>=this.CAP)continue;let E=this.types[_[3]],w=m[_[3]]++;c.setFromAxisAngle(h,_[5]),u.set(_[0]-g,_[1],_[2]-x),f.setScalar(_[4]),l.compose(u,c,f),d.setScalar(_[6]),E.leafM.setMatrixAt(w,l),E.leafM.setColorAt(w,d),E.trunkM.setMatrixAt(w,l)}}this.types.forEach((p,v)=>{for(let y of[p.leafM,p.trunkM])y.count=m[v],y.visible=m[v]>0,y.position.set(g,0,x),y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0)}),this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=o}};var nh="0123456789/-,.abcdefABCDEFGHIJKL",Li=8,th=null;function Wf(){if(th)return th;let i=document.createElement("canvas"),t=64,e=96;i.width=t*Li,i.height=e*4;let n=i.getContext("2d");n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.font="700 88px Arial, sans-serif",[...nh].forEach((r,o)=>n.fillText(r,(o%Li+.5)*t,(Math.floor(o/Li)+.55)*e,t-6));let s=new Re(i);return s.anisotropy=8,th=new Oe({alphaMap:s,alphaTest:.4,vertexColors:!0})}var Ea=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}text(t,e,n,s,r,o=9){t=[...String(t)].filter(u=>nh.includes(u));let a=s*.6;a*t.length>o&&(s*=o/(a*t.length),a=o/t.length);let l=-n[1],c=n[0],h=new Lt(r);t.forEach((u,f)=>{let d=nh.indexOf(u),m=(f-t.length/2)*a,g=m+a,x=d%Li/Li,p=1-Math.floor(d/Li)/4,v=[[m,-s/2,x,p-.25],[g,-s/2,x+1/Li,p-.25],[g,s/2,x+1/Li,p],[m,s/2,x,p]];for(let y of[0,1,2,0,2,3]){let[_,E,w,T]=v[y];this.p.push(e[0]+n[0]*_,e[1]+E,e[2]+n[1]*_),this.n.push(l,0,c),this.c.push(h.r,h.g,h.b),this.u.push(w,T)}})}get empty(){return!this.p.length}build(){let t=new pe;for(let[e,n,s]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])t.setAttribute(e,new kt(n,s));return t}},er=15856108,hi=1447962,eh=9278102,s2=12854813,r2=15909376;function o2(i,t,e,n,s,r=2.45){for(let o of[1,-1]){let a=t-s*r*o,l=e+n*r*o;if(i.net.near(a,l,5)<r-.2)continue;let c=i.blocked(a,l,4);if(!(c&&c(a,l,.2)))return[a,l]}return null}function Xf(i,t,e,n,s,r){let o=e.t==="km",a=o2(n,e.x,e.z,e.fx,e.fz,e.t==="s"?2.75:2.45);if(!a||n.obj&&n.obj("znacka",a[0],a[1],e.y-.6,.6,3.2,{zt:e.t,v:e.v}))return;let l=a[0]-s,c=a[1]-r,h=e.y,u=[-e.fz,e.fx],f=Math.atan2(-e.fx,-e.fz),d=(p,v,y)=>[l+u[0]*p-e.fx*(y+.05),h+v,c+u[1]*p-e.fz*(y+.05)],m=(p,v=.035,y=eh)=>i.rod([l,h+On-.2,c],[l,h+p,c],v,y,6),g=(p,v,y,_)=>o?i.box(l,h+p,c,v,y,.075,_,f):i.box(...d(0,p,0),v,y,.03,_,f),x=(p,v,y,_,E)=>t.text(p,d(0,v,.025),u,y,_,E);if(o){let p=Math.floor(e.v/1e3),v=Math.round(e.v%1e3/100),y=v===0;m(y?1:.75);let _=y?1.15:.9,E=Math.max(.3,String(p).length*.15+.08);g(_,E,.52,er);for(let w of[1,-1]){let T=.042*w,A=[u[0]*w,u[1]*w],M=[l-e.fx*T,0,c-e.fz*T];t.text(p,[M[0],h+_+.12,M[2]],A,.24,hi,E-.05),t.text(v,[M[0],h+_-.13,M[2]],A,.2,hi)}return}if(e.t==="v"){m(2.35),g(2.1,.5,.62,hi),i.box(...d(0,2.1,.006),.44,.56,.03,er,f),x(e.v,2.1,.36,hi,.4);return}if(e.t==="w"){m(1.95);let p=(v,y,_)=>i.tri(d(-v,2.1+v*.62,y),d(0,2.1-v*1,y),d(v,2.1+v*.62,y),_);p(.52,.03,hi),p(.44,.036,r2),i.tri(d(.52,2.42,0),d(0,1.58,0),d(-.52,2.42,0),eh),t.text(e.v,d(0,2.17,.045),u,.26,hi,.46);return}if(e.t==="k"){for(let p=0;p<6;p++)i.rod([l,h+On+p*.42,c],[l,h+On+(p+1)*.42,c],.075,p%2?er:s2,8);return}if(e.t==="z"){m(1.75),g(1.75,1.5,.46,hi),i.box(...d(0,1.75,.006),1.44,.4,.03,er,f);for(let p of[-.42,0,.42]){let v=(y,_)=>d(p+y,1.75+_,.026);i.quad(v(-.17,-.2),v(-.03,-.2),v(.17,.2),v(.03,.2),hi)}return}if(e.t==="s"){m(1.5,.05,er);let p=Math.max(-.5,Math.min(.5,e.v/24));for(let v of[1,-1]){let y=p*v,_=.62,E=Math.cos(y)*_,w=Math.sin(y)*_,T=.055*v,A=(M,b)=>[l+u[0]*M*v-e.fx*T,h+1.35+b,c+u[1]*M*v-e.fz*T];i.quad(A(0,-.13),A(E,w-.13),A(E,w+.13),A(0,.13),er),i.quad(A(0,.13),A(E,w+.13),A(E,w-.13),A(0,-.13),eh),t.text(Math.abs(e.v),[l+u[0]*.3*v-e.fx*(T+.012*v),h+1.35+w*.48,c+u[1]*.3*v-e.fz*(T+.012*v)],[u[0]*v,u[1]*v],.19,hi)}}}function qf(i,t,e,n,s){let r=e.rows.length,{mx:o,mz:a,Y:l,W:c,a:h}=s,u=[-h[1],h[0]],f=Math.atan2(-h[1],h[0]),d=(m,g,x)=>[o+h[0]*m+u[0]*g,l+x,a+h[1]*m+u[1]*g];if(e.n&&n%6===2){let g=Math.max(.5,e.n.length*.26+.16);i.box(...d(0,0,3),g,.52,.07,1196175,f);for(let x of[1,-1])t.text(e.n,d(0,.045*x,3),[-h[0]*x,-h[1]*x],.36,16777215,g-.1)}if(e.k===1&&n===Math.floor(r/2)&&c>1.9&&s.je("pristresok",2.1,2.8)){let g=Math.min(1.5,c-1),x=s.vol*(c/2-g/2-.12);for(let p of[-1.9,1.9])for(let v of[-g/2,g/2])i.rod(d(x+v,p,0),d(x+v,p,2.35),.04,5991024);i.box(...d(x,0,2.42),g+.35,.08,4.2,4082256,f).box(...d(x+(s.vol||1)*g/2,0,1.25),.03,1.8,3.8,10466491,f).box(...d(x+(s.vol||1)*(g/2-.3),0,.45),.4,.05,3,9067052,f);for(let p of[-1.9,1.9])i.box(...d(x,p,1.25),g,1.8,.03,10466491,f)}if(e.k===2&&n>r*.25&&n<r*.75&&c>2&&s.je("strecha",s.L/2,4.2)){let m=c-.5;i.box(...d(0,0,3.75),m,.12,s.L+.05,7173240,f).box(...d(0,0,3.62),.24,.16,s.L+.05,5002072,f);for(let g of[-1,1])i.box(...d(g*m/2,0,3.7),.05,.3,s.L+.05,5002072,f);n%2&&i.rod(d(0,0,0),d(0,0,3.7),.1,5002072,8)}}var wa=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},je=200,a2=new H(0,1,0);function ih(i,t,e){return i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; float qH(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float qN(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(qH(i),qH(i+vec3(1,0,0)),f.x),mix(qH(i+vec3(0,1,0)),qH(i+vec3(1,1,0)),f.x),f.y),mix(mix(qH(i+vec3(0,0,1)),qH(i+vec3(1,0,1)),f.x),mix(qH(i+vec3(0,1,1)),qH(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 qp=mod(vQ,vec3(2000.0)); diffuseColor.rgb*=${(1-e).toFixed(2)}+${(2*e).toFixed(2)}*(qN(qp*${t.toFixed(1)})*0.55+qN(qp*${(t*5.3).toFixed(1)})*0.45);`)},i}function c2(){let i=is(5),t=512,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d");n.fillStyle="#3d3935",n.fillRect(0,0,t,t);for(let r=0;r<5200;r++){let o=i()*t,a=i()*t,l=4+i()*6,c=5+(i()*3|0),h=i()*6.28,u=92+i()*88,f=i()*16,d=[];for(let m=0;m<c;m++){let g=h+m/c*6.28,x=l*(.7+i()*.45);d.push([Math.cos(g)*x,Math.sin(g)*x*.85])}for(let m of[0,-t,t])for(let g of[0,-t,t]){let x=o+m,p=a+g;if(x<-12||x>t+12||p<-12||p>t+12)continue;let v=(y,_,E)=>{n.beginPath(),d.forEach((w,T)=>T?n.lineTo(x+w[0]*E+y,p+w[1]*E+_):n.moveTo(x+w[0]*E+y,p+w[1]*E+_)),n.closePath(),n.fill()};n.fillStyle="rgba(18,16,14,.75)",v(1.6,2,1.08),n.fillStyle=`rgb(${u+f|0},${u+f*.45|0},${u-5|0})`,v(0,0,1),n.fillStyle="rgba(255,250,240,.16)",v(-.8,-1,.6)}}let s=new Re(e);return s.wrapS=s.wrapT=Yn,s.anisotropy=12,s.colorSpace=de,s}function sh(i,t={}){let e=t.w||1024,n=t.h||192,s=document.createElement("canvas");s.width=e,s.height=n;let r=s.getContext("2d");r.fillStyle=t.bg||"#12408f",r.fillRect(0,0,e,n),t.frame!==!1&&(r.strokeStyle=t.fg||"#fff",r.lineWidth=n*.035,r.strokeRect(n*.06,n*.06,e-n*.12,n-n*.12)),r.fillStyle=t.fg||"#fff",r.textAlign="center",r.textBaseline="middle";let o=n*.56;do r.font=`700 ${o}px Arial, sans-serif`,o-=3;while(r.measureText(i).width>e*.9);r.fillText(i,e/2,n*.53);let a=new Re(s);return a.colorSpace=de,a.anisotropy=8,new fe({map:a,roughness:.5})}var qr=class{constructor(t,e){this.scene=t,this.net=e,this.loaded=new Map,this.range=1700,this.lamps=[],this.m={ballast:new Oe({map:c2()}),top:new fe({color:12172480,metalness:.95,roughness:.28}),side:ih(new fe({color:5978664,metalness:.2,roughness:.85}),1.5,.25),sleeper:ih(new Oe({color:16777215}),2.5,.28),stat:ih(new fe({vertexColors:!0,roughness:.82,metalness:.05}),.9,.13),glow:new ye({vertexColors:!0,fog:!1}),wire:new wr({color:2762790}),mast:new fe({vertexColors:!0,roughness:.6,metalness:.35})},Ks(this.m.ballast,"lozko",.62,Qs),Ks(this.m.sleeper,"podval",.5,Qs),Ks(this.m.stat,"stanica",.92,Qs),this.sleeperG=new Pe(2.5,.2,.27),this.sleeperG.translate(0,-.27,0),this.mastG=this.mast(),this.reset()}mast(){let t=new Bt,e=9212566,n=7024418;return t.box(.09,3.4,0,.03,8,.24,e).box(-.09,3.4,0,.03,8,.24,e).box(0,3.4,0,.18,8,.03,e).box(0,-.45,0,.7,.5,.7,10131344),t.rod([-.1,6.95,0],[-3.05,6.95,0],.028,e).rod([-.1,5.95,0],[-3.05,6.92,0],.024,e).rod([-1.55,6.42,0],[-2.7,5.78,0],.018,e).rod([-2.7,5.78,0],[-3.1,5.53,0],.014,e),t.rod([-.2,6.95,0],[-.55,6.95,0],.075,n,8).rod([-.2,5.98,0],[-.5,6.08,0],.075,n,8),t.build()}reset(){for(let t of this.loaded.values())this.dispose(t);this.loaded.clear(),this.pieces=new Map,this.platforms=[],this.buildings=[],this.crossings=[],this.lamps=[],this.wait=[],this.navest=new Map}obj(t,e,n,s,r,o,a){let l=this.up?this.up.naj(t,e,n):null;return this.ED&&!l&&this.ED.push({d:t,x:e,z:n,y:s,r,h:o,...a}),!!l}dispose(t){this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry!==this.sleeperG&&e.geometry!==this.mastG&&e.geometry!==this.signG&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose()})}put(t,e,n,s){let r=Math.floor(t/je)+","+Math.floor(e/je);this.pieces.has(r)||this.pieces.set(r,{runs:[],plats:[],blds:[],sigs:[],stops:[],decks:[],tubes:[],cross:[],zn:[]}),this.pieces.get(r)[n].push(s);let o=this.loaded.get(r);o&&(this.dispose(o),this.loaded.delete(r))}add(t,e){let n=this.net,s=(o,a,l,c)=>this.put(o,a,l,c),r=t.map(o=>{let a=[];for(let u=0;u<o.n;u++){if(u){let f=o.s[u]-o.s[u-1],d=Math.ceil(f/25),m=[];for(let g=1;g<d;g++)m.push(g/d);for(let g of[...o.br,...o.tu])for(let x of g){let p=(x-o.s[u-1])/f;p>.001&&p<.999&&m.push(p)}m.sort((g,x)=>g-x);for(let g of m)a.push([o.x[u-1]+(o.x[u]-o.x[u-1])*g,o.z[u-1]+(o.z[u]-o.z[u-1])*g,o.s[u-1]+f*g])}a.push([o.x[u],o.z[u],o.s[u]])}let l=(u,f)=>u.some(d=>f>=d[0]-.05&&f<=d[1]+.05);a.forEach((u,f)=>{let d=a[Math.max(0,f-1)],m=a[Math.min(a.length-1,f+1)],g=Math.hypot(m[0]-d[0],m[1]-d[1])||1;u.push((m[0]-d[0])/g,(m[1]-d[1])/g,n.y(o.i,u[2]),l(o.tu,u[2])?2:l(o.br,u[2])?1:0)});for(let[u,f]of[[o.br,"decks"],[o.tu,"tubes"]])for(let d of u)for(let m=d[0],g=Math.max(1,Math.ceil((d[1]-d[0])/180)),x=0;x<g;x++){let p=m+(d[1]-m)*x/g,v=m+(d[1]-m)*(x+1)/g,y=n.at(o.i,(p+v)/2);s(y.x,y.z,f,{e:o.i,a:p,b:v,p0:x===0,p1:x===g-1,L:d[1]-d[0]})}let c=null,h=null;for(let u=1;u<a.length;u++){let f=(a[u][0]+a[u-1][0])/2,d=(a[u][1]+a[u-1][1])/2,m=Math.floor(f/je)+","+Math.floor(d/je);m!==h&&(h=m,c={e:o.i,pts:[a[u-1]]},s(f,d,"runs",c)),c.pts.push(a[u])}for(let u of[0,1])if(!n.links.has(o.i*2+u)){let f=n.at(o.i,u?o.len:0),d=u?1:-1;s(f.x,f.z,"stops",{y:n.y(o.i,u?o.len:0),x:f.x,z:f.z,fx:f.tx*d,fz:f.tz*d})}return a});for(let o of e.sg){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l);{let h=this.navest.get(o[0]);h||this.navest.set(o[0],h=[]),h.push({s:l,dir:o[2],kind:o[3],dwarf:o[4],ref:o[5],x:c.x,z:c.z,y:n.y(o[0],l),fx:c.tx*o[2],fz:c.tz*o[2]})}s(c.x,c.z,"sigs",{y:n.y(o[0],l),x:c.x,z:c.z,fx:c.tx*o[2],fz:c.tz*o[2],kind:o[3],dwarf:o[4],ref:o[5]})}for(let o of e.x){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l),h={e:o[0],s:l,x:c.x,z:c.z,y:n.y(o[0],l),u:[o[2],o[3]],w:o[4],track:o[5],bar:o[6]};this.crossings.push(h),s(c.x,c.z,"cross",h)}for(let[o,a,l,c,h]of e.zn||[]){let u=n.zc(o,a/1e5*n.edges[o].c[n.edges[o].n-1]),f=n.at(o,u);s(f.x,f.z,"zn",{t:c,v:h,x:f.x,z:f.z,y:n.y(o,u),fx:f.tx*l,fz:f.tz*l})}for(let[o,a,l]of e.km||[]){let c=n.edges[o];for(let h=l>0?(100-a%100)%100:a%100;h<c.c[c.n-1];h+=100){let u=Math.round((a+l*h)/100)*100,f=n.zc(o,h),d=n.at(o,f);u>=0&&s(d.x,d.z,"zn",{t:"km",v:u,x:d.x,z:d.z,y:n.y(o,f),fx:d.tx,fz:d.tz})}}for(let o of e.pl)this.wait.push(["p",o]);for(let o of e.b)this.wait.push(["b",o]);return this.wait=this.wait.filter(([o,a])=>{let l=n.pts(a.p),c=n.yNear(l[0][0],l[0][1],o==="p"?20:90);if(c===null)return!0;if(o==="p"){let h=[];for(let f=0;f<l.length;f+=2)h.push([...l[f],...l[f+1],n.yNear((l[f][0]+l[f+1][0])/2,(l[f][1]+l[f+1][1])/2,20)??c]);let u={st:a.s,rows:h,n:a.n,k:a.k};this.platforms.push(u);for(let f=1;f<h.length;f++){let d=h[f-1],m=h[f];f%6===2&&this.lamps.push([(d[0]+d[2])/2,(d[1]+d[3])/2,d[4]]),s((d[0]+m[2])/2,(d[1]+m[3])/2,"plats",{p:u,i:f})}}else{let h=l.reduce((f,d)=>[f[0]+d[0]/l.length,f[1]+d[1]/l.length],[0,0]),u={st:a.s,l:a.l,pts:l,c:h,r:Math.max(...l.map(f=>Math.hypot(f[0]-h[0],f[1]-h[1]))),y:n.yNear(h[0],h[1],90)??c};u.nad=this.podBudovou(l),this.buildings.push(u),s(h[0],h[1],"blds",u)}return!1}),r}podBudovou(t,e){let n=t.map(u=>u[0]),s=t.map(u=>u[1]),r=this.net,o=r.cell,a=Math.min(...n),l=Math.max(...n),c=Math.min(...s),h=Math.max(...s);for(let u=Math.floor(a/o);u<=Math.floor(l/o);u++)for(let f=Math.floor(c/o);f<=Math.floor(h/o);f++)for(let[d,,m,g,x,p]of r.grid.get(u+","+f)||[]){let v=Math.ceil(Math.hypot(x-m,p-g)/3)||1;for(let y=0;y<=v;y++)if(wa(t,m+(x-m)*y/v,g+(p-g)*y/v)){let _=r.edges[d];if(_.tu.length){let E=1e9,w=0;for(let T=0;T<_.n;T++){let A=Math.hypot(_.x[T]-m,_.z[T]-g);A<E&&(E=A,w=_.s[T])}if(_.tu.some(T=>w>=T[0]-5&&w<=T[1]+5))continue}if(!e||_.main||!wa(t,_.x[0],_.z[0])&&!wa(t,_.x[_.n-1],_.z[_.n-1]))return!0}}return!1}blocked(t,e,n){let s=this.platforms.filter(o=>o.rows.some(a=>Math.hypot(a[0]-t,a[1]-e)<n+12)),r=this.buildings.filter(o=>Math.hypot(o.c[0]-t,o.c[1]-e)<o.r+n+10);return!s.length&&!r.length?null:(o,a,l=.4)=>{for(let c of r)if(Math.hypot(c.c[0]-o,c.c[1]-a)<c.r+l)return!0;for(let c of s)for(let h=1;h<c.rows.length;h++){let u=c.rows[h-1],f=c.rows[h],d=(u[0]+u[2])/2,m=(u[1]+u[3])/2,g=(f[0]+f[2])/2,x=(f[1]+f[3])/2,p=g-d,v=x-m,y=p*p+v*v,_=Math.max(0,Math.min(1,((o-d)*p+(a-m)*v)/y));if(Math.hypot(d+p*_-o,m+v*_-a)<Math.hypot(u[0]-u[2],u[1]-u[3])/2+l)return!0}return!1}}sweep(t,e,n,s,r){let o=[],a=[],l=[],c=[];for(let u of t)for(let[f,d,m,g]of e){let x=Math.hypot(m-f,g-d),p=-(g-d)/x,v=(m-f)/x,y=o.length/3;u.pts.forEach((_,E)=>{let w=-_[4],T=_[3];for(let[A,M]of[[f,d],[m,g]])o.push(_[0]-n+w*A,M+_[5],_[1]-s+T*A),a.push(w*p,v,T*p),r&&l.push((_[0]-n+w*A)/2.5,(_[1]-s+T*A)/2.5);if(E){let A=y+E*2;c.push(A-2,A-1,A,A-1,A+1,A)}})}let h=new pe;return h.setAttribute("position",new kt(o,3)),h.setAttribute("normal",new kt(a,3)),r&&h.setAttribute("uv",new kt(l,2)),h.setIndex(c),h}build(t){let e={},n=m=>{let g=this.vrstvy?m:"vse";return e[g]||(e[g]={b:new Bt,glow:new Bt,glowN:new Bt,T:new Ea,LA:[],v:m})},s=this.pieces.get(t),[r,o]=t.split(",").map(Number),a=r*je,l=o*je,c=new re;c.position.set(a,0,l);let h=(m,g,x,p=!0)=>{let v=new mt(m,g);return v.castShadow=x,v.receiveShadow=p,c.add(v),v},u=(m,g)=>{let x=n(m),p=c.children.length;if(this.T=x.T,this.LA=x.LA,g(x.b,x.glow,x.glowN),this.vrstvy)for(let v=p;v<c.children.length;v++)c.children[v].traverse(y=>y.layers.set(Bf[m]))};this.ED=this.vrstvy?c.userData.ed=[]:null,s.runs.length&&u("kolaje",()=>{h(this.sweep(s.runs,[[-3.1,On-.05,-1.95,-.2],[-1.95,-.2,1.95,-.2],[1.95,-.2,3.1,On-.05]],a,l,!0),this.m.ballast,!1);let m=.7535,g=[],x=[];for(let M of[-m,m])g.push([M-.036,0,M+.036,0]),x.push([M-.036,-.045,M-.036,0],[M-.012,-.15,M-.012,-.045],[M-.072,-.17,M-.012,-.145],[M+.036,0,M+.036,-.045],[M+.012,-.045,M+.012,-.15],[M+.012,-.145,M+.072,-.17]);h(this.sweep(s.runs,g,a,l),this.m.top,!1),h(this.sweep(s.runs,x,a,l),this.m.side,!1);let p=[],v=new Ne,y=new yt,_=new H(1,1,1),E=new H;for(let M of s.runs){let b=this.net.edges[M.e];for(let R=1;R<M.pts.length;R++){let D=M.pts[R-1],I=M.pts[R],z=I[2]-D[2],W=Math.atan2(I[0]-D[0],I[1]-D[1]);for(let X=Math.ceil(D[2]/.61)*.61;X<I[2];X+=.61){let Y=(X-D[2])/z;p.push([D[0]+(I[0]-D[0])*Y-a,D[5]+(I[5]-D[5])*Y-.002*(M.e%6),D[1]+(I[1]-D[1])*Y-l,W,b.main,Math.atan2(D[5]-I[5],z)])}}}let w=new gn(this.sleeperG,this.m.sleeper,p.length),T=new Lt(9276035),A=new He(0,0,0,"YXZ");p.forEach((M,b)=>{v.setFromEuler(A.set(M[5],M[3],0)),y.compose(E.set(M[0],M[1],M[2]),v,_),w.setMatrixAt(b,y),w.setColorAt(b,T)}),w.receiveShadow=!0,w.computeBoundingSphere(),c.add(w),c.userData.sleepers=w}),s.runs.length&&u("trakcia",()=>this.catenary(s.runs,c,a,l));let f=this.SL||[];this.SL=null,u("kolaje",m=>{for(let g of s.decks)this.deck(m,g,a,l);for(let g of s.tubes)this.tube(c,g,a,l);for(let g of s.cross)this.crossing(m,g,a,l)}),u("stanice",(m,g,x)=>{for(let p of s.plats)this.platform(m,x,c,p,a,l)});let d=(m,g,x)=>u(m,(p,v,y)=>{let _=[p,v,y].map(w=>w.p.length),E=c.children.length;x(p,v,y),[p,v,y].forEach((w,T)=>{for(let A=_[T]+1;A<w.p.length;A+=3)w.p[A]+=g});for(let w=E;w<c.children.length;w++)c.children[w].position.y+=g});for(let m of s.blds)this.obj("stanica",m.c[0],m.c[1],m.y+(m.nad?7.3:-1),m.r,m.l*3.5+2,{pts:m.pts,st:m.st})||d("stanice",m.y,(g,x,p)=>this.building(g,p,c,m,a,l));for(let m of s.sigs)this.obj("navestidlo",m.x-m.fz*2.36,m.z+m.fx*2.36,m.y,.7,m.dwarf?1:5.6,{kind:m.kind,ref:m.ref}),d("navestidla",m.y,(g,x)=>this.signal(g,x,m,a,l));for(let m of s.stops)this.obj("zarazadlo",m.x,m.z,m.y-.5,1.6,2);for(let[m,g]of[[s.decks,"most"],[s.tubes,"tunel"]])for(let x of m){let p=this.net.at(x.e,(x.a+x.b)/2);this.obj(g,p.x,p.z,this.net.y(x.e,(x.a+x.b)/2)-1.8,2.6,g==="most"?1.6:8,{dl:x.L})}for(let m of s.stops)d("kolaje",m.y,g=>this.buffer(g,m,a,l));u("trakcia",(m,g,x)=>{for(let[p,v,y,_,E,w,T]of f)m.rod([p,v+w-.35,y],[p+_*T,v+w,y+E*T],.035,7041654,5).box(p+_*T,v+w,y+E*T,.7,.1,.28,3817540,Math.atan2(-E,_)),x.box(p+_*T,v+w-.07,y+E*T,.55,.04,.2,16769710,Math.atan2(-E,_))}),u("navestidla",m=>{for(let g of s.zn)Xf(m,this.T,g,this,a,l)}),c.userData.lamps=[];for(let m of Object.values(e))u(m.v,()=>{if(m.LA.length&&c.add(Af(m.LA.map(g=>[g[0],g[1],g[2],g[4]||[0,0,0,0].fill(g[3]-.14)]))),m.T.empty||h(m.T.build(),Wf(),!1),m.b.empty||h(m.b.build(),this.m.stat,!0),m.glow.empty||h(m.glow.build(),this.m.glow,!1,!1),!m.glowN.empty){let g=h(m.glowN.build(),this.m.glow,!1,!1);g.visible=this.night>.4,c.userData.lamps.push(g)}});return this.ED=null,c}lampaStoziar(t,e,n,s,r,o,a){let l=Wr(Math.round(t),Math.round(e))%100,c=1e9,h=1;for(let x of this.net.stations){let p=Math.hypot(x.x-t,x.z-e);p<c&&(c=p,h=x.halt)}let u=this.crossings.some(x=>Math.hypot(x.x-t,x.z-e)<45);if(l>=(c<(h?130:700)?62:u?80:7))return;let f=7.4,d=1.5,m=t-o,g=e-a;(this.SL||(this.SL=[])).push([m,n,g,s,r,f,d]),this.LA.push([m+s*d,n+f-.12,g+r*d,n-.17])}catenary(t,e,n,s){let r=[],o=[],a=this.net,l=54;for(let c of t){let h=a.edges[c.e];if(!h.el)continue;let u=h.c[h.n-1],f=Math.max(1,Math.round(u/l)),d=u/f,m=h.len/f,g=y=>a.zc(c.e,y*d),x=c.pts[0][2],p=c.pts[c.pts.length-1][2],v=y=>{let _=a.at(c.e,g(y)),E=y===0||y===f?0:y%2?.2:-.2;return{x:_.x,z:_.z,rx:-_.tz,rz:_.tx,zz:E,y:a.y(c.e,g(y))}};for(let y=0;y<f;y++){let _=g(y+.5);if(_<x||_>=p)continue;let E=v(y),w=v(y+1),T=(R,D)=>{let I=g(y+R),z=a.at(c.e,I),W=E.zz+(w.zz-E.zz)*R;return[z.x-z.tz*W-n,D+a.y(c.e,I),z.z+z.tx*W-s]},A=8,M=T(0,5.52),b=T(0,6.95);for(let R=1;R<=A;R++){let D=R/A,I=T(D,5.52),z=6.95-1*4*D*(1-D),W=T(D,m<25?6.95:z);o.push(...M,...I,...b,...W),R<A&&m>=25&&o.push(...I,...W),M=I,b=W}if(y>0||m>40)for(let R of c.e%2?[1,-1]:[-1,1]){let D=E.x+E.rx*3.15*R,I=E.z+E.rz*3.15*R;if(h.tu.some(W=>g(y)>W[0]-1&&g(y)<W[1]+1)||a.near(D,I,6)<2.45)continue;let z=this.blocked(D,I,4);if(!(z&&z(D,I,-.3))){if(this.obj("stoziar",D,I,E.y-.6,.7,8.2))break;r.push([D-n,I-s,Math.atan2(-E.rz*R,E.rx*R),E.y]),this.lampaStoziar(D,I,E.y,-E.rx*R,-E.rz*R,n,s);break}}}}if(o.length){let c=new pe;c.setAttribute("position",new kt(o,3));let h=new Ko(c,this.m.wire);e.add(h),e.userData.wire=h}if(r.length){let c=new gn(this.mastG,this.m.mast,r.length),h=new yt,u=new Ne;r.forEach((f,d)=>{u.setFromAxisAngle(a2,f[2]),h.compose(new H(f[0],f[3],f[1]),u,new H(1,1,1)),c.setMatrixAt(d,h)}),c.castShadow=c.receiveShadow=!0,c.computeBoundingSphere(),e.add(c)}}tube(t,e,n,s){let r=this.net,o=e.b-e.a,a=Math.max(1,Math.ceil(o/12)),l=[],c=r.at(e.e,(e.a+e.b)/2),h=p=>r.near(c.x-c.tz*p*4.4,c.z+c.tx*p*4.4,3,e.e)<2.4,u=[[0,6.7],[1.4,6.5],[2.5,5.8],[3.1,4.4],[3.3,2.2],[3.3,-.62]],f=[[0,6.7],[2.5,6.7]],d=new Bt,m=[...h(-1)?f:u].reverse().map(([p,v])=>[-p,v]).concat((h(1)?f:u).slice(1));for(let p=0;p<=a;p++){let v=e.a+o*p/a,y=r.at(e.e,v);l.push({x:y.x-n,z:y.z-s,y:r.y(e.e,v),rx:-y.tz,rz:y.tx,tx:y.tx,tz:y.tz})}let g=(p,v,y,_=0)=>[p.x+p.rx*v+p.tx*_,p.y+y,p.z+p.rz*v+p.tz*_];for(let p=1;p<=a;p++){let v=l[p-1],y=l[p];for(let _=1;_<m.length;_++)d.quad(g(v,...m[_-1]),g(v,...m[_]),g(y,...m[_]),g(y,...m[_-1]),p%2?2828583:3157547);d.quad(g(v,-3.3,-.62),g(y,-3.3,-.62),g(y,3.3,-.62),g(v,3.3,-.62),2499359)}for(let[p,v,y]of[[l[0],e.p0,-.4],[l[a],e.p1,.4]])if(v)for(let _=1;_<m.length;_++){let E=b=>{let R=b[1]>5?1.9:1.2;return[b[0]*(1+1.3/Math.max(3.3,Math.abs(b[0])+.01)*(Math.abs(b[0])>1?1:.4)),b[1]>0?b[1]+(b[1]>4?R:0):b[1]-1]},w=m[_-1],T=m[_],A=E(w),M=E(T);d.quad(g(p,...w,y),g(p,...T,y),g(p,...M,y),g(p,...A,y),10130308),d.quad(g(p,...A,y),g(p,...M,y),g(p,...M,-y*3),g(p,...A,-y*3),9077880),d.quad(g(p,...w,y),g(p,...T,y),g(p,...T,0),g(p,...w,0),6972762)}let x=new mt(d.build(),this.m.tube||(this.m.tube=new Oe({vertexColors:!0,side:Te})));x.castShadow=!0,t.add(x)}deck(t,e,n,s){let r=e.b-e.a,o=Math.max(1,Math.ceil(r/8)),a=this.net,l=2.5,c=[];for(let m=0;m<=o;m++){let g=e.a+r*m/o,x=a.at(e.e,g);c.push({x:x.x-n,z:x.z-s,y:a.y(e.e,g),rx:-x.tz,rz:x.tx})}let h=(m,g,x)=>[m.x+m.rx*g,m.y+x,m.z+m.rz*g],u=9407362,f=5925468,d=r>14?-1.75:-1.25;for(let m=1;m<=o;m++){let g=c[m-1],x=c[m];t.quad(h(g,-l,-.5),h(g,l,-.5),h(x,l,-.5),h(x,-l,-.5),u),t.quad(h(g,l,d),h(g,-l,d),h(x,-l,d),h(x,l,d),u),t.quad(h(g,-l,d),h(g,-l,-.1),h(x,-l,-.1),h(x,-l,d),u),t.quad(h(g,l,-.1),h(g,l,d),h(x,l,d),h(x,l,-.1),u);for(let p of[-l,l])if(!(a.near(g.x+n+g.rx*p*1.7,g.z+s+g.rz*p*1.7,4,e.e)<2.6)){t.rod(h(g,p,-.1),h(g,p,1),.03,f,5);for(let y of[.5,1])t.rod(h(g,p,y),h(x,p,y),.024,f,5)}}for(let[m,g]of[[c[0],e.p0],[c[o],e.p1]])g&&t.box(m.x,m.y-3.4,m.z,5.4,5.6,1.2,10130826,Math.atan2(-m.rz,m.rx));if(r>34){let m=Math.round(r/24);for(let g=1;g<m;g++){let x=c[Math.round(o*g/m)];t.box(x.x,x.y-11,x.z,3.6,19,1.5,10130826,Math.atan2(-x.rz,x.rx))}}}crossing(t,e,n,s){let r=this.net.at(e.e,e.s),o=e.y,a=r.x-n,l=r.z-s,c=e.u,h=[-c[1],c[0]],u=e.w/2+.4,f=e.track?8023382:5921371,d=(v,y,_)=>[a+c[0]*v+h[0]*y,o+_,l+c[1]*v+h[1]*y],m=Math.max(.45,Math.abs(r.tx*h[0]+r.tz*h[1])),g=1.9/m,x=7.5/m,p=[[-x,-.62],[-g,-.012],[g,-.012],[x,-.62]];for(let v=1;v<4;v++){let[y,_]=p[v-1],[E,w]=p[v];t.quad(d(y,u,_),d(E,u,w),d(E,-u,w),d(y,-u,_),f);for(let T of[-1,1]){let A=[d(y,u*T,_),d(E,u*T,w),d(E,u*T,w-.6),d(y,u*T,_-.6)];T>0&&A.reverse(),t.quad(...A,7235934)}}if(!e.track){for(let v of[-1,1]){let[y,,_]=d(-v*(5.2/m),(u+.9)*v,0),E=Math.atan2(c[0]*v,c[1]*v);if(!(this.net.near(y+n,_+s,4)<2.6)){t.rod([y,o-.7,_],[y,o+2.4,_],.05,14211282);for(let w of[.6,-.6])t.geo(new Pe(1.15,.14,.03),15921386,new yt().makeRotationFromEuler(new He(0,E,w,"YXZ")).setPosition(y,o+2.35,_));e.sk=m}}e.sk=m}}platform(t,e,n,{p:s,i:r},o,a){let l=z=>[z[2],z[3],z[0],z[1],z[4]],c=l(s.rows[r-1]),h=l(s.rows[r]),u=.38+c[4],f=.38+h[4],d=[c[0]-o,c[1]-a],m=[c[2]-o,c[3]-a],g=[h[0]-o,h[1]-a],x=[h[2]-o,h[3]-a],p=(z,W,X)=>[z[0]+(W[0]-z[0])*X,z[1]+(W[1]-z[1])*X],v=(z,W)=>[z[0],W,z[1]],y=Math.hypot(m[0]-d[0],m[1]-d[1]),_=[[0,.16,12104874],[.16,.3,15329247],[.3,y-.3,7828590],[y-.3,y-.16,15329247],[y-.16,y,12104874]];for(let[z,W,X]of _)W>z&&t.quad(v(p(d,m,z/y),u),v(p(g,x,z/y),f),v(p(g,x,W/y),f),v(p(d,m,W/y),u),X);let E=On-.1+Math.min(c[4],h[4]),w=10262413;t.quad(v(d,E),v(g,E),v(g,f),v(d,u),w),t.quad(v(m,u),v(x,f),v(x,E),v(m,E),w),r===1&&t.quad(v(d,u),v(m,u),v(m,E),v(d,E),w),r===s.rows.length-1&&t.quad(v(x,f),v(g,f),v(g,E),v(x,E),w);let T=(d[0]+m[0])/2,A=(d[1]+m[1])/2,M=(m[0]-d[0])/y,b=(m[1]-d[1])/y,R=Math.atan2(-b,M),D=s.rows.length,I=(z,W,X,Y)=>!this.obj(z,T+o,A+a,u-.1,W,X,{st:s.st,...Y});if(qf(t,this.T,s,r,{je:I,net:this.net,mx:T,mz:A,Y:u,W:y,a:[M,b],L:Math.hypot(g[0]-d[0],g[1]-d[1]),vol:this.net.near(c[0],c[1],4)<2.2?this.net.near(c[2],c[3],4)<2.2?0:1:-1}),r%3===2&&I("lampast",.5,5)){let z=[T,A],W=(Y,Z,ut)=>[z[0]+M*Y-b*Z,ut,z[1]+b*Y+M*Z],X=y/2-.05;this.LA.push([T,5.1+c[4],A,0,[W(-X,-10,u+.03),W(X,-10,u+.03),W(X,10,u+.03),W(-X,10,u+.03)]],[T,5.1+c[4],A,c[4]-.17]),t.rod([T,u,A],[T,5.2+c[4],A],.055,5002072).box(T,5.22+c[4],A,Math.min(1.9,y),.07,.12,5002072,R);for(let Y of[-1,1])e.box(T+M*Y*.7,5.17+c[4],A+b*Y*.7,.42,.04,.2,16773320,R)}if(r%6===4&&y>1.6&&I("lavicka",.95,.8)){t.box(T,u+.45,A,.42,.05,1.7,9067052,R);for(let z of[-.65,.65])t.box(T-b*z,u+.22,A+M*z,.36,.44,.06,3817283,R)}if((r===Math.max(1,Math.floor(D*.2))||r===Math.floor(D*.75))&&I("tabula",1.6,3)){let z=this.net.stations[s.st].name,W=(this.signM||(this.signM={}))[z]||(this.signM[z]=sh(z)),X=3.1,Y=-b,Z=M;for(let ut of[-1.3,1.3])t.rod([T+Y*ut,u,A+Z*ut],[T+Y*ut,2.95+c[4],A+Z*ut],.04,5002072);for(let ut of[0,Math.PI]){let gt=new mt(this.signG||(this.signG=new Ae(3.1,.58)),W);gt.position.set(T+(ut?-M:M)*.045,2.6+c[4],A+(ut?-b:b)*.045),gt.rotation.y=Math.atan2(M,b)+ut,n.add(gt)}t.box(T,2.6+c[4],A,.07,.62,X+.06,864108,R)}}nadTratou(t,e,n,s,r,o){let a=s.pts.map(A=>[A[0]-r,A[1]-o]);a.length>3&&Math.hypot(a[0][0]-a[a.length-1][0],a[0][1]-a[a.length-1][1])<.1&&a.pop();let l=0;a.forEach((A,M)=>{let b=a[(M+1)%a.length];l+=A[0]*b[1]-b[0]*A[1]}),l<0&&(a=a.reverse());let c=Math.max(1,s.l-1),h=7.35,u=h+1+c*3.6,f=13617336,d=5593434,m=9408394,g=a.map(A=>new te(A[0],A[1])),x=0,p=null;for(let[A,M,b]of Pr.triangulateShape(g,[])){let R=(z,W)=>[a[z][0],W,a[z][1]],D=(a[M][0]-a[A][0])*(a[b][1]-a[A][1])-(a[b][0]-a[A][0])*(a[M][1]-a[A][1]),I=D>0?[A,M,b]:[A,b,M];t.tri(R(I[0],h),R(I[1],h),R(I[2],h),m),t.tri(R(I[0],u),R(I[2],u),R(I[1],u),8224898)}a.forEach((A,M)=>{let b=a[(M+1)%a.length],R=Math.hypot(b[0]-A[0],b[1]-A[1]);if(R<.2)return;let D=(b[0]-A[0])/R,I=(b[1]-A[1])/R,z=I,W=-D,X=Math.atan2(-I,D),Y=(Z,ut,gt)=>[A[0]+D*Z+z*gt,ut,A[1]+I*Z+W*gt];t.quad(Y(R,h,0),Y(0,h,0),Y(0,u+.6,0),Y(R,u+.6,0),f),t.box(...Y(R/2,h+.35,.1),R+.2,.9,.24,d,X).box(...Y(R/2,u+.5,0),R+.3,.3,.4,14999764,X);for(let Z=0;Z<c;Z++){let ut=h+2.7+Z*3.6,gt=Math.max(1,Math.floor(R/2.4));if(R<1.6)break;t.box(...Y(R/2,ut,.02),R-.5,2.2,.1,15328988,X);for(let lt=0;lt<gt;lt++){let Rt=(lt+.5)*R/gt;t.box(...Y(Rt,ut,.06),R/gt-.24,2,.06,2503742,X),Wr(lt*5+Z,M*11)%5<3&&e.box(...Y(Rt,ut,.08),R/gt-.28,1.95,.04,16769188,X)}}R>x&&(x=R,p=[Y,R,X,D,I])});let[,,,v,y]=p,_=[0,0];for(let A of a)_[0]+=A[0]/a.length,_[1]+=A[1]/a.length;let E=(A,M)=>this.net.near(A+r,M+o,8);for(let A=-14;A<=14;A++)for(let M=-14;M<=14;M++){let b=null;for(let R of[0,.8,-.8,1.6,-1.6,2.4,-2.4]){let D=_[0]+v*A*9-y*(M*7+R),I=_[1]+y*A*9+v*(M*7+R);if(!wa(a,D,I))continue;let z=E(D,I);z>2.35&&(!b||z>b[2])&&(b=[D,I,z])}b&&(t.box(b[0],h/2-.4,b[1],.55,h+.8,.55,10724252,Math.atan2(-y,v)),e.box(b[0]+v*4.5,h-.06,b[1]+y*4.5,1.3,.08,.22,16773327,Math.atan2(-y,v)))}let w=this.net.stations[s.st].name,T=sh(w,{bg:"#0d2f6c",fg:"#ffffff",w:1024,h:100,frame:!1});for(let[A,M]of a.entries()){let b=a[(A+1)%a.length],R=Math.hypot(b[0]-M[0],b[1]-M[1]);if(R<14)continue;let D=(b[1]-M[1])/R,I=-(b[0]-M[0])/R,z=Math.min(12,R*.6),W=new mt(new Ae(z,z*.1),T);W.position.set((M[0]+b[0])/2+D*.26,h+.4,(M[1]+b[1])/2+I*.26),W.scale.y=.75,W.rotation.y=Math.atan2(D,I),n.add(W)}}building(t,e,n,s,r,o){if(s.nad)return this.nadTratou(t,e,n,s,r,o);let a=s.pts.map(lt=>[lt[0]-r,lt[1]-o]),l=0;a.forEach((lt,Rt)=>{let Dt=a[(Rt+1)%a.length];l+=lt[0]*Dt[1]-Dt[0]*lt[1]}),l<0&&(a=a.reverse());let c=Math.max(1,s.l),h=c*3.5+.5,u=On-.1,f=14204806,d=9275002,m=0,g=1,x=0;a.forEach((lt,Rt)=>{let Dt=a[(Rt+1)%a.length],$=Math.hypot(Dt[0]-lt[0],Dt[1]-lt[1]),ft=(Dt[0]-lt[0])/$,Tt=(Dt[1]-lt[1])/$,Mt=Tt,Vt=-ft,Ht=Math.atan2(-Tt,ft);$>m&&(m=$,g=ft,x=Tt);let zt=(Yt,le,G)=>[lt[0]+ft*Yt+Mt*G,le,lt[1]+Tt*Yt+Vt*G];t.quad(zt($,.5,0),zt(0,.5,0),zt(0,h,0),zt($,h,0),f),t.quad(zt($,u,.08),zt(0,u,.08),zt(0,.5,.08),zt($,.5,.08),d),t.quad(zt($,.5,.08),zt(0,.5,.08),zt(0,.5,0),zt($,.5,0),d),t.box(...zt($/2,h-.12,.08),$+.16,.24,.16,15722191,Ht);let ce=Math.floor($/2.9);for(let Yt=0;Yt<c;Yt++)for(let le=0;le<ce;le++){let G=(le+.5)*$/ce,me=2+Yt*3.5,$t=Yt===0&&ce>2&&le===ce>>1,Kt=$t?2.5:1.65,Pt=$t?1.15:me;t.box(...zt(G,Pt,.03),1.32,Kt+.22,.1,$t?5913122:15854816,Ht);let xe=!$t&&Wr(le*7+Yt,Rt*13)%3===0;t.box(...zt(G,Pt+($t?.35:0),.07),$t?.8:1.08,$t?Kt*.55:Kt,.06,2042419,Ht),$t||t.box(...zt(G,Pt,.1),.06,Kt,.05,15854816,Ht),xe&&e.box(...zt(G,Pt,.085),1.06,Kt-.03,.04,16766346,Ht)}});let p=1e9,v=-1e9,y=1e9,_=-1e9;for(let lt of a){let Rt=lt[0]*g+lt[1]*x,Dt=-lt[0]*x+lt[1]*g;p=Math.min(p,Rt),v=Math.max(v,Rt),y=Math.min(y,Dt),_=Math.max(_,Dt)}let E=.6;p-=E,v+=E,y-=E,_+=E;let w=(_-y)/2,T=w*.62,A=Math.min((v-p)/2-.1,w),M=(lt,Rt,Dt)=>[lt*g-Rt*x,Dt,lt*x+Rt*g],b=(y+_)/2,R=h-.02,D=8141608,I=M(p+A,b,R+T),z=M(v-A,b,R+T),W=M(p,y,R),X=M(v,y,R),Y=M(v,_,R),Z=M(p,_,R);if(w>11){for(let[lt,Rt,Dt]of Pr.triangulateShape(a.map($=>new te($[0],$[1])),[])){let $=(a[Rt][0]-a[lt][0])*(a[Dt][1]-a[lt][1])-(a[Dt][0]-a[lt][0])*(a[Rt][1]-a[lt][1]),ft=Tt=>[a[Tt][0],h,a[Tt][1]];t.tri(ft(lt),$>0?ft(Dt):ft(Rt),$>0?ft(Rt):ft(Dt),8224898)}a.forEach((lt,Rt)=>{let Dt=a[(Rt+1)%a.length],$=Math.hypot(Dt[0]-lt[0],Dt[1]-lt[1]);$>.2&&t.box((lt[0]+Dt[0])/2,h+.3,(lt[1]+Dt[1])/2,$+.3,.7,.35,14998726,Math.atan2(lt[1]-Dt[1],Dt[0]-lt[0]))})}else t.quad(X,W,I,z,D),t.quad(Z,Y,z,I,D),t.tri(W,Z,I,D),t.tri(Y,X,z,D),t.quad(W,X,Y,Z,12168076);w<=11&&t.box(...M((p+v)/2+1.5,b+.8,R+T),.7,1.7,.7,9062968,Math.atan2(-x,g));let ut=this.net.stations[s.st].name,gt=sh(ut,{bg:"#f4efe2",fg:"#1b1b1b"});for(let[lt,Rt]of[[y+E,0],[_-E,Math.PI]]){let Dt=new mt(new Ae(Math.min(6,m*.6),Math.min(6,m*.6)*.1875),gt),$=M((p+v)/2,lt+(Rt?.2:-.2),c>1?3.75:h-.65);Dt.position.set(...$),Dt.rotation.y=Math.atan2(-x,g)+(Rt?0:Math.PI),n.add(Dt)}}signal(t,e,n,s,r){let o=-n.fz,a=n.fx,l=Math.atan2(-n.fx,-n.fz),c=n.x-s+o*2.36,h=n.z-r+a*2.36,u=2764080,f=(g,x,p=0)=>[c-n.fx*x+o*p,g,h-n.fz*x+a*p];if(n.dwarf||n.kind==="s"){let g=n.dwarf?.1:3.2;t.box(c,g/2-.4,h,.14,g+.6,.14,10133668,l).box(c,g+.25,h,.3,.55,.2,1382170,l),e.box(...f(g+.12,.11),.13,.13,.02,3108095,l);return}t.rod([c,On,h],[c,4.3,h],.075,15263972,8).box(c,On+.15,h,.5,.5,.5,10131344);for(let g=0;g<3;g++)t.rod([c,.6+g*1.2,h],[c,1.2+g*1.2,h],.079,n.kind==="m"?12854813:3093559,8);let d=n.kind==="d"?2:4,m=.28*d+.2;t.box(c,4.3+m/2,h,.42,m,.22,1382170,l);for(let g=0;g<d;g++){let x=4.3+m-.24-g*.28;t.box(...f(x+.09,.19),.2,.02,.16,1382170,l),g===1?e.box(...f(x,.12),.15,.15,.02,4063098,l):t.box(...f(x,.115),.15,.15,.02,3159098,l)}}buffer(t,e,n,s){let r=e.x-n,o=e.z-s,a=Math.atan2(-e.fx,-e.fz),l=-e.fz,c=e.fx;for(let h of[-.75,.75])t.box(r+l*h,.45,o+c*h,.16,1.2,.2,3882819,a).rod([r+l*h,.95,o+c*h],[r+l*h+e.fx*1.4,-.1,o+c*h+e.fz*1.4],.06,3882819);t.box(r,1.05,o,2.4,.34,.22,12854813,a);for(let h of[-.6,.6])t.box(r+l*h-e.fx*.01,1.05,o+c*h-e.fz*.01,.4,.345,.225,15921902,a)}setNight(t){this.night=t;for(let e of this.loaded.values())for(let n of e.userData.lamps||[])n.visible=t>.4}update(t,e=1){let n=Math.ceil(this.range/je),s=Math.floor(t.x/je),r=Math.floor(t.z/je),o=[];for(let l=-n;l<=n;l++)for(let c=-n;c<=n;c++){let h=s+l+","+(r+c),u=Math.hypot((s+l+.5)*je-t.x,(r+c+.5)*je-t.z);u<this.range&&this.pieces.has(h)&&!this.loaded.has(h)&&o.push([u,h])}let a=new Set;for(let l of this.way||[]){if(l[2]>(this.ah||0))break;let c=Math.floor(l[0]/je)+","+Math.floor(l[1]/je);a.has(c)||(a.add(c),this.pieces.has(c)&&!this.loaded.has(c)&&!o.some(h=>h[1]===c)&&o.push([l[2],c]))}o.sort((l,c)=>l[0]-c[0]);for(let[,l]of o.slice(0,e)){let c=this.build(l);this.loaded.set(l,c),this.scene.add(c)}for(let[l,c]of this.loaded){let h=Math.hypot(c.position.x+je/2-t.x,c.position.z+je/2-t.z);c.userData.sleepers&&(c.userData.sleepers.visible=h<900),c.userData.wire&&(c.userData.wire.visible=h<1500),h>this.range+250&&!a.has(l)&&(this.dispose(c),this.loaded.delete(l))}return o.length}};var Yf={motorway:[31,2.6,2.6],trunk:[25,2.2,2],primary:[21,1.8,1.7],secondary:[19,1.7,1.2],tertiary:[15,1.6,.9],minor:[10.5,1.4,.32],service:[6,1,.1]},Yr=1e3,l2=[0,900,1800],Ta=class{constructor(t,e,n,s,r){Object.assign(this,{scene:t,net:e,world:n,land:s,snd:r}),this.fl=new Ys(t,230),this.max=90,this.reset();let o=new Bt;for(let l=0;l<8;l++)o.box(-.3-l*.55-.27,0,0,.55,.11,.05,l%2?16052972:12854813);o.box(.35,0,0,.6,.22,.12,3027509),this.armG=o.build();let a=new Bt;a.box(0,.45,0,.36,1.5,.36,12172477).box(0,1.24,0,.44,.08,.44,5593435),this.postG=a.build(),this.lampG=new jo(.11,16),this.red=new ye({color:16720914,fog:!1}),this.off=new ye({color:2755850})}reset(){this.cars=[],this.lines=[],this.keys="";for(let t of this.groups||[])this.scene.remove(t.G);this.groups=[],this.gn=-1,this.t=0,this.fl&&this.fl.clear()}roads(t){this.C=this.spots(t);let e=this.land.t,n=[...e.v.values()].filter(l=>l.z===14&&l.ok===1),s=n.map(l=>l.x+"/"+l.y).sort().join()+"|"+this.world.crossings.length;if(s===this.keys&&Math.hypot(t.x-this.lx,t.z-this.lz)<250)return;this.keys=s,this.lx=t.x,this.lz=t.z;let r=new Map(this.lines.map(l=>[l.g,l])),o=[];for(let l of n)for(let c of l.data.transportation||[])if(!(c.t!==2||!Yf[c.c]||c.b==="tunnel"||!this.C.some(h=>!(c.x1<h[0]-Yr||c.x0>h[0]+Yr||c.z1<h[1]-Yr||c.z0>h[1]+Yr))))for(let h of c.r){let u=r.get(h);if(!u){let f=h.length/2,d=[0];for(let m=1;m<f;m++)d.push(d[m-1]+Math.hypot(h[2*m]-h[2*m-2],h[2*m+1]-h[2*m-1]));if(d[f-1]<12)continue;u={g:h,n:f,s:d,len:d[f-1],c:c.c,k:Yf[c.c],f:c,id:o.length}}u.x=[],o.push(u)}this.lines=o;for(let l of this.cars)o.includes(l.l)||(l.dead=!0);for(let l of this.groups)for(let c of o){let h=9,u=0;for(let f=1;f<c.n;f++){let d=c.g[2*f-2],m=c.g[2*f-1],g=c.g[2*f]-d,x=c.g[2*f+1]-m,p=Math.max(0,Math.min(1,((l.x-d)*g+(l.z-m)*x)/(g*g+x*x||1e-9))),v=Math.hypot(d+g*p-l.x,m+x*p-l.z);v<h&&(h=v,u=c.s[f-1]+(c.s[f]-c.s[f-1])*p)}h<7&&c.x.push({G:l,s:u})}this.W=[];let a=0;for(let l of o){let c=1e9;for(let h of this.way||[]){if(h[2]>2700)break;for(let u=0;u<l.n;u+=Math.max(1,l.n>>3))c=Math.min(c,Math.hypot(l.g[2*u]-h[0],l.g[2*u+1]-h[1]))}a+=l.len*l.k[2]*(c<350?2.6:1),this.W.push(a)}this.want=Math.min(this.max,Math.round(a/260))}spots(t){let e=[[t.x,t.z]];for(let n of l2)if(n){let s=(this.way||[]).find(r=>r[2]===n);s&&e.push(s)}return e}inside(t,e,n=1){return this.C.some(s=>Math.hypot(t-s[0],e-s[1])<Yr*n)}pt(t,e,n={}){let s=1;for(;s<t.n-1&&t.s[s]<e;)s++;let r=t.s[s]-t.s[s-1]||1e-9,o=(e-t.s[s-1])/r,a=t.g[2*s-2],l=t.g[2*s-1];return n.tx=(t.g[2*s]-a)/r,n.tz=(t.g[2*s+1]-l)/r,n.x=a+n.tx*r*o,n.z=l+n.tz*r*o,n}spawn(t,e,n,s,r){let o=Math.random(),a=e.k[0]>14?o<.42?0:o<.78?1:o<.88?2:o<.97?3:4:o<.5?0:o<.9?1:2,l={l:e,s:n,d:s,k:a,v:r??e.k[0]*.8,f:.85+Math.random()*.3,c:a===3?ga[Math.random()*6|0]:a===4?[15330028,2056090,12728860][Math.random()*3|0]:ga[Math.random()*ga.length|0],a:null};return this.cars.push(l),l}fill(t,e){for(let n=0;n<24&&this.cars.length<this.want;n++){let s=Math.random()*this.W[this.W.length-1],r=this.lines[this.W.findIndex(h=>h>=s)];if(!r)return;let o=Math.random()*r.len,a=Math.random()<.5?1:-1,l=this.pt(r,o),c=Math.hypot(l.x-t.x,l.z-t.z);!this.inside(l.x,l.z)||!e&&c<750||this.cars.some(h=>h.l===r&&h.d===a&&Math.abs(h.s-o)<16)||r.x.some(h=>Math.abs(h.s-o)<18)||this.spawn(t,r,o,a)}}crossings(){if(this.gn===this.world.crossings.length)return;this.gn=this.world.crossings.length;for(let n of this.groups)this.scene.remove(n.G);this.groups=[];let t=this.world.crossings.filter(n=>!n.track),e=new Set;for(let n of t){if(e.has(n))continue;let s=[n];e.add(n);for(let h=0;h<s.length;h++)for(let u of t)!e.has(u)&&Math.hypot(u.x-s[h].x,u.z-s[h].z)<14&&(e.add(u),s.push(u));let r=n.u,o=s.reduce((h,u)=>h+u.x,0)/s.length,a=s.reduce((h,u)=>h+u.z,0)/s.length,l=s.reduce((h,u)=>h+u.y,0)/s.length,c=s.map(h=>(h.x-o)*r[0]+(h.z-a)*r[1]);this.groups.push({m:s,u:r,x:o,z:a,y:l,a:Math.min(...c),b:Math.max(...c),w:n.w,bar:s.some(h=>h.bar),k:0,closed:!1,sk:Math.max(.45,Math.min(...s.map(h=>{let u=this.net.at(h.e,h.s);return Math.abs(-u.tx*r[1]+u.tz*r[0])})))})}this.keys=""}gear(t){let e=t.G=new re;e.position.set(t.x,t.y,t.z),t.arms=[],t.lamps=[];let n=[-t.u[1],t.u[0]],s=this.world.m.stat;for(let r of[-1,1]){let o=(r<0?t.a:t.b)+r*5.4/t.sk,a=t.w/2+.75,l=t.u[0]*o+n[0]*a*-r,c=t.u[1]*o+n[1]*a*-r,h=Math.atan2(t.u[0]*r,t.u[1]*r);if(this.net.near(t.x+l,t.z+c,4)<2.4)continue;if(t.bar){let f=new mt(this.postG,s);f.position.set(l,-.35,c),f.rotation.y=h,f.castShadow=!0;let d=new mt(this.armG,s),m=new re;m.position.set(l+t.u[0]*r*.24,.78,c+t.u[1]*r*.24),m.rotation.y=h+Math.PI,d.castShadow=!0,m.add(d),m.scale.setScalar(1),d.scale.x=Math.min(1.35,(t.w/2+.5)/4.4+.25),t.arms.push([d,1]),e.add(f,m)}for(let f of[-.16,.16]){let d=new mt(this.lampG,this.off);d.position.set(l+t.u[0]*r*.26+n[0]*f+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.26+n[1]*f+(t.bar?n[1]*-r*.7:0)),d.rotation.y=h,t.lamps.push(d),e.add(d)}let u=new Bt;u.rod([l+(t.bar?n[0]*-r*.7:0),-.7,c+(t.bar?n[1]*-r*.7:0)],[l+(t.bar?n[0]*-r*.7:0),2.4,c+(t.bar?n[1]*-r*.7:0)],.05,14211282).box(l+t.u[0]*r*.2+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.2+(t.bar?n[1]*-r*.7:0),.68,.4,.08,1513755,h),e.add(new mt(u.build(),s))}this.scene.add(e)}guard(t,e,n){let s=new Map;for(let c of t.path){if(c.d0>1600)break;s.set(c.e,c)}let r=new Set([t.front.e,t.rear.e]),o=Math.abs(t.v),a=!1,l=t.ext&&t.ext.length?t.veh.concat(...t.ext.map(c=>c.veh)):t.veh;for(let c of this.groups){let h=Math.hypot(c.x-e.x,c.z-e.z);if(h>2200){c.G&&(this.scene.remove(c.G),c.G=null),c.closed=!1,c.k=0;continue}c.G||this.gear(c);let u=1e9,f=!1;for(let v of c.m){let y=s.get(v.e);if(y){let _=y.d0+(v.s-y.from)*y.sign;_>-2&&(u=Math.min(u,_))}}for(let v of t.ext||[])for(let y of c.m){let _=v.path.get(y.e);if(_&&v.v>.6){let E=_.d0+(y.s-_.from)*_.sign;E>-2&&E<Math.max(120,v.v*34)&&(f=!0)}}let m=l.some(v=>Math.hypot(v[0]-c.x,v[1]-c.z)<v[2]+(c.b-c.a))||f||u<1e8&&(o>.6?u<Math.max(120,o*34):u<(c.closed?260:45));m&&!c.closed?(c.closed=!0,(c.bar||o>.6)&&this.queue(c,e)):!m&&c.closed&&(c.closed=!1),c.k+=Math.max(-n/5,Math.min(n/7,(c.closed?1:0)-c.k));let g=c.k*c.k*(3-2*c.k);for(let[v]of c.arms)v.rotation.z=-(1-g)*1.45;let x=c.closed||c.k>.05,p=Math.floor(this.t*1.9)%2;c.lamps.forEach((v,y)=>{v.material=x&&y%2===p?this.red:this.off}),x&&h<60&&(a=Math.max(a||0,(1-h/60)**1.5))}a&&(this.bt=(this.bt||0)+n)>.52&&(this.bt=0,this.snd.bell(a*.5))}queue(t,e){if(!(Math.hypot(t.x-e.x,t.z-e.z)<200)){for(let n of this.lines)for(let s of n.x)if(s.G===t)for(let r of[1,-1]){let o=n.k[2]>.5?1+(Math.random()*4|0):Math.random()<.5?1:0;for(let a=0;a<o&&this.cars.length<220;a++){let l=(r>0?-t.a:t.b)+7.4/t.sk+2.2+a*7.4,c=s.s-r*(Math.abs(l)+0);c>2&&c<n.len-2&&!this.cars.some(h=>h.l===n&&h.d===r&&Math.abs(h.s-c)<6.6)&&this.spawn(e,n,c,r,0)}}}}hop(t){let e=t.l,n=this.pt(e,t.d>0?e.len:0),s=n.tx*t.d,r=n.tz*t.d,o=null;for(let a of this.lines){if(a===e&&e.len<60)continue;let l=a.f;if(!(n.x<l.x0-6||n.x>l.x1+6||n.z<l.z0-6||n.z>l.z1+6))for(let c=1;c<a.n;c++){let h=a.g[2*c-2],u=a.g[2*c-1],f=a.g[2*c]-h,d=a.g[2*c+1]-u,m=Math.hypot(f,d)||1e-9,g=Math.max(0,Math.min(1,((n.x-h)*f+(n.z-u)*d)/(m*m))),x=Math.hypot(h+f*g-n.x,u+d*g-n.z);if(x>5)continue;let p=a.s[c-1]+m*g;for(let v of[1,-1]){if(a===e&&Math.abs(p-(t.d>0?e.len:0))<8||(v>0?p>a.len-6:p<6))continue;let y=(f/m*s+d/m*r)*v;if(y<-.5)continue;let _=y+Math.random()*.9+a.k[2]*.15-x*.1;(!o||_>o.sc)&&(o={sc:_,q:a,s:p,d:v})}}}return o?(t.l=o.q,t.s=o.s,t.d=o.d,t.turn=1,!0):!1}ground(t,e){let n=t.l.f,s;if(n.dk&&n.dk.g===t.l.g?s=n.dk.y0+(n.dk.y1-n.dk.y0)*t.s/t.l.len+n.dk.up:s=this.land.y(e.x,e.z,null),s===null)return null;for(let r of t.l.x){let o=t.s-r.s;if(Math.abs(o)>26)continue;let a=-1e9;for(let l of r.G.m){let c=Math.abs((e.x-l.x)*r.G.u[0]+(e.z-l.z)*r.G.u[1]),h=l.sk||1,u=1.9/h,f=7.5/h;c<f&&(a=Math.max(a,l.y-(c<u?.012:.012+(c-u)/(f-u)*.6)))}a>s&&(s=a)}return s+.02}update(t,e,n,s){if(this.t+=n,this.crossings(),this.roads(t),this.guard(e,t,n),!this.lines.length){this.fl.clear();return}this.fill(t,!this.cars.length);let r=new Map;for(let c of this.cars){let h=c.l.id*2+(c.d>0?1:0);r.has(h)||r.set(h,[]),r.get(h).push(c)}let o={},a={};for(let c of r.values())c.sort((h,u)=>(u.s-h.s)*h.d);for(let c of r.values())for(let h=0;h<c.length;h++){let u=c[h],f=u.l,d=1e9,m=0;if(h){let v=c[h-1];d=(v.s-u.s)*u.d-(Hr[v.k].l+Hr[u.k].l)/2,m=v.v}for(let v of f.x)if(v.G.closed){let y=u.d*1>0?-v.G.a:v.G.b,_=(v.s-u.s)*u.d-Math.abs(y)-6.9/v.G.sk-Hr[u.k].l/2;_>-3&&_<d&&(d=Math.max(0,_),m=0)}let g=f.k[0]*u.f*(u.turn>0?.45:1),x=2+u.v*1.2+u.v*(u.v-m)/4.5,p=1.7*(1-(u.v/g)**4-(d<200?(Math.max(2,x)/Math.max(.3,d))**2:0));u.v=Math.max(0,u.v+Math.max(-7,p)*n),u.turn>0&&(u.turn-=n*.6),u.s+=u.v*u.d*n,(u.s>f.len||u.s<0)&&(this.hop(u)||(u.dead=!0))}let l=[];for(let c of this.cars){if(c.dead)continue;if(this.pt(c.l,Math.max(0,Math.min(c.l.len,c.s)),o),!this.inside(o.x,o.z,1.15)){c.dead=!0;continue}let h=c.l.k[1],u=o.tx*c.d,f=o.tz*c.d,d=o.x-f*h,m=o.z+u*h,g=Math.atan2(-u,-f),x=this.ground(c,o);if(x===null)continue;c.a===null&&(c.a=g,c.x=d,c.z=m,c.y=x);let p=g-c.a;for(;p>Math.PI;)p-=6.283185;for(;p<-Math.PI;)p+=6.283185;let v=1-Math.exp(-n*(2+c.v*.5));c.a+=p*v;let y=Math.hypot(d-c.x,m-c.z)>14?1:1-Math.exp(-n*7);c.x+=(d-c.x)*y+u*c.v*n*(1-y),c.z+=(m-c.z)*y+f*c.v*n*(1-y);let _=x-c.y;c.p=(c.p||0)*.9+.1*(c.v>1&&n>0?Math.max(-.15,Math.min(.15,Math.atan2(_*y,c.v*n||1))):0),c.y+=_*y,l.push(c)}this.cars=this.cars.filter(c=>!c.dead),this.fl.draw(l,Math.round(t.x/200)*200,Math.round(t.z/200)*200,s>.4,t)}};var rh=new Map,h2=[["power","V\xFDkon","kW",1e3],["force","\u0164a\u017En\xE1 sila","kN",1e3],["mass","Hmotnos\u0165","t",1e3],["vmax","Najvy\u0161\u0161ia r\xFDchlos\u0165","km/h",1]],u2=i=>dn[i]||Nr.find(t=>"R"+t.id===i);function f2(i,t={}){let e=u2(i);if(!e)return;rh.has(i)||rh.set(i,{nazov:e.nazov,popis:e.popis,spec:{...e.spec}});let n=rh.get(i);if(e.nazov=t.nazov||n.nazov,e.spec){e.popis=t.popis||n.popis;for(let[s]of h2)e.spec[s]=t.spec&&+t.spec[s]||n.spec[s];e.zakladFarby=t.farby||null}else e.nove=new Map(Object.entries(t.farby||{}).filter(([s,r])=>/^[0-9a-f]{6}$/.test(s)&&$l(r)).map(([s,r])=>[parseInt(s,16),parseInt(r.slice(1),16)]));e.udrzba=!!t.udrzba}function Zf(i){for(let[t,e]of Object.entries(i||{}))f2(t,e)}var fi=document.getElementById("mytn-modely"),Ge=i=>fi.querySelector(`[data-k="${i}"]`),ss=window.MYTN_ADMIN||{},Fi=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Di=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.innerHTML=e),n};Zf(ss.modely);var nr=[...Nr.map(i=>({id:"R"+i.id,druh:"Ru\u0161ne",nazov:i.nazov,r:i})),...Object.values(dn).map(i=>({id:i.id,druh:i.nakl?"N\xE1kladn\xE9 vozne":"Osobn\xE9 vozne",nazov:i.nazov,v:i}))],Jf=new Oe({vertexColors:!0}),Kf={stations:[{name:"Stanica"}],near:()=>9,at:()=>({x:0,z:0,tx:0,tz:1})},$f=null,hh=()=>$f||($f=new qr(new rn,Kf)),Ra=i=>()=>{let t=hh(),e=new Bt,n=new Bt,s=new re;return i(t,e,n,s),e.empty||s.add(new mt(e.build(),t.m.stat)),n.empty||s.add(new mt(n.build(),t.m.glow)),s},Hn=(i,t,e,n,s,r)=>nr.push({id:i,druh:t,nazov:e,subor:n,f:s,popis:r}),Zr="Liptovsk\xE1 Tepl\xE1",Ni=null;async function jf(i){Ni=Ni||await fetch(ss.track+"index.json"+ss.trackVer).then(h=>h.json());let t=ch(!0),e=new Gr(Ni,ss.track,ss.trackVer),n=new qr(t,e),s=e.stations.find(h=>h.name===i);if(!s)return null;e.setOrigin(s),await e.load(0,0,900,(h,u)=>n.add(h,u)),n.range=420;for(let h=0;h<60&&n.update({x:0,y:0,z:0},4);h++);let r=e.around(0,0,200),o=new Set(r.map(h=>h[0])).size,a=0,l=Ni.st.findIndex(h=>h[0]===i);for(let h of n.buildings||[])h.st===l&&a++;let c=e.yNear(0,0,80)||0;return t.zem.position.y=c-.86,{s:t,vn:null,dl:70,cy:c+4,ud:[["N\xE1zov",i],["Druh",s.halt?"zast\xE1vka":"stanica"],["Poloha",(s.lat/1e7).toFixed(5)+", "+(s.lon/1e7).toFixed(5)],["\xDAseky ko\u013Eaj\xED do 200 m",o],["N\xE1stupi\u0161tia",new Set((n.platforms||[]).filter(h=>h.st===l)).size],["Trojuholn\xEDky",ui(t).toLocaleString("sk")],["S\xFAbor","assets/siet (sie\u0165) a src/world.js"]]}}Hn("ST","Stanice","Stanica Liptovsk\xE1 Tepl\xE1","",null,"ko\u013Eaje, n\xE1stupi\u0161tia, budova; d\xE1 sa vybra\u0165 ka\u017Ed\xE1 zo SR");Hn("BUD","Stanice","Stani\u010Dn\xE1 budova","src/world.js",Ra((i,t,e,n)=>i.building(t,e,n,{pts:[[-9,-5],[9,-5],[9,5],[-9,5]],l:2,st:0},0,0)));Hn("NAS","Stanice","N\xE1stupi\u0161te s lampou, lavi\u010Dkou a tabu\u013Eou","src/world.js",Ra((i,t,e,n)=>{let s=[];for(let r=0;r<9;r++)s.push([-1.6,r*6-24,1.6,r*6-24,0]);for(let r=1;r<9;r++)i.platform(t,e,n,{p:{rows:s,st:0},i:r},0,0)}));Hn("STO","Tra\u0165","Trak\u010Dn\xFD sto\u017Eiar","src/world.js",()=>{let i=hh(),t=new re,e=i.mastG||i.mast();return t.add(e.isObject3D?e.clone():new mt(e,i.m.stat)),t});for(let[i,t]of[["m","Hlavn\xE9 n\xE1vestidlo"],["d","Predzves\u0165"],["s","Zria\u010Fovacie n\xE1vestidlo"]])Hn("N"+i.toUpperCase(),"Tra\u0165",t,"src/world.js",Ra((e,n,s)=>e.signal(n,s,{x:-2.36,z:0,fx:0,fz:1,kind:i},0,0)));Hn("ZAR","Tra\u0165","Zar\xE1\u017Eadlo","src/world.js",Ra((i,t)=>i.buffer(t,{x:0,z:0,fx:0,fz:1},0,0)));Hn("ZAV","Tra\u0165","Priecestie so z\xE1vorami","src/premavka.js",()=>{let i=new re,t=hh(),e=new Ta(new rn,Kf,t,null,{bell(){}}),n={u:[1,0],x:0,z:0,y:0,a:0,b:0,w:6,bar:!0,sk:1,m:[]};e.gear(n),i.add(n.G),n.lamps.forEach((r,o)=>{r.material=o%2?e.red:e.off});let s=new Bt;return s.box(0,-.06,0,16,.08,6,5921371),i.add(new mt(s.build(),t.m.stat)),i});var oh=null;["Osobn\xE9 auto","Kombi","Dod\xE1vka","N\xE1kladn\xE9 auto","Autobus"].forEach((i,t)=>Hn("A"+t,"Cestn\xE9 vozidl\xE1",i,"src/auta.js",()=>(oh=oh||new Ys(new rn,1),new mt(oh.m[t].geometry,new fe({vertexColors:!0,roughness:.35,metalness:.25,color:[12728874,3108277,15790318,3897930,14256670][t]})))));var ah=null;["Smrek","Smrek, druh\xFD tvar","Listnat\xFD strom, vysok\xFD","Listnat\xFD strom","Ker","Borovica","Breza","Smrek, tret\xED tvar","Topo\u013E","Dub","V\u0155ba","Ag\xE1t","Smrekovec","Kosodrevina","Jed\u013Ea","Ovocn\xFD strom"].forEach((i,t)=>Hn("S"+t,"Stromy",i,"src/nature.js",()=>{ah=ah||new Sa(Bn,new rn);let e=ah.types[t],n=new re;return n.add(new mt(e.leaf,e.leafM.material),new mt(e.trunk,e.trunkM.material)),n}));Hn("L1","\u013Dudia","Cestuj\xFAci","src/modely/vagony/ludia.js",()=>{let i=new qs(12);for(let t=0;t<6;t++)i.stoji((t-2.5)*.75,0,0,0);return new mt(i.build(),Jf)});Hn("L2","\u013Dudia","Sprievodca","src/modely/vagony/ludia.js",()=>{let i=kr(Jf);return i.userData.hyb(0,0,0),i});function ch(i){let t=new rn;t.background=new Lt(13622242);let e=new Ai(16777215,9278863,2),n=new Ri(16777215,2.4);n.position.set(-14,20,-10),t.add(e,n);let s=new mt(new Ae(200,200),new Oe({color:11450548}));if(s.rotation.x=-Math.PI/2,s.position.y=-.18,t.add(s),t.zem=s,!i)for(let r of[-.75,.75]){let o=new mt(new Pe(.07,.16,60),new fe({color:8223350,metalness:.6,roughness:.4}));o.position.set(r,-.08,0),t.add(o)}return t}var ui=i=>{let t=0;return i.traverse(e=>{e.isMesh&&(t+=(e.geometry.index?e.geometry.index.count:e.geometry.attributes.position.count)/3)}),Math.round(t)};function uh(i){if(i.hotovo)return i.hotovo;if(i.f){let a=ch(!0),l=i.f(),c=new Cn().setFromObject(l),h=c.getSize(new H),u=c.getCenter(new H);return l.position.x-=u.x,l.position.z-=u.z,l.position.y-=c.min.y+.18,a.add(l),i.hotovo={s:a,vn:null,dl:Math.max(1.2,h.y*1.3,Math.max(h.x,h.z)*.85),cy:h.y/2,ud:[["Rozmery (\u0161 \xD7 v \xD7 d)",[h.x,h.y,h.z].map(f=>f.toFixed(1).replace(".",",")).join(" \xD7 ")+" m"],["Trojuholn\xEDky",ui(l).toLocaleString("sk")],["S\xFAbor",i.subor]]}}let t=ch(),e,n,s,r,o;if(i.r){let a=i.r.exterier(),l=i.r.spec,c=i.r.interier();Df(a,i.r),a.bogies.forEach((h,u)=>{h.position.set(0,0,(u?1:-1)*l.bogie),t.add(h)}),t.add(a.body),a.lamps.forEach((h,u)=>{h.white.visible=!u,h.red.visible=!!u}),s=l.len,e=c.scene,c.hemi.intensity=2,c.sun.position.set(-3,5,-4),c.lamp.forEach(h=>{h.intensity=1.2}),c.panel({time:"12:00",dir:"VPRED",st:"Liptovsk\xE1 Tepl\xE1",kv:3,i1:0,v:0,kn:0,pipe:5,cyl:0,power:0,brake:0,lim:120},0),o=h=>[Math.abs(h)<5.4?.95:0,3.32,h],n=[-6.2,6.2],r=[["D\u013A\u017Eka",l.len.toFixed(2).replace(".",",")+" m"],["Hmotnos\u0165",(l.mass/1e3).toFixed(1).replace(".",",")+" t"],["V\xFDkon",(l.power/1e3).toLocaleString("sk")+" kW"],["\u0164a\u017En\xE1 sila",l.force/1e3+" kN"],["Najvy\u0161\u0161ia r\xFDchlos\u0165",l.vmax+" km/h"],["Trojuholn\xEDky",(ui(a.body)+ui(a.bogies[0])*2+ui(e)).toLocaleString("sk")],["S\xFAbor","src/modely/rusne/rad"+i.r.id+".js"]]}else{let a=new ba(t,null);a.set([i.v.id],{len:0,bogie:0,mass:0,brake:0});let l=a.voz[0],c=l.z;if(l.B.forEach((u,f)=>u.position.set(0,0,(f?1:-1)*c.bogie)),i.v.nakl)return i.hotovo={s:t,vn:null,dl:c.len,ud:[["Ozna\u010Denie",i.v.id+" ("+i.v.napis[1]+")"],["D\u013A\u017Eka",c.len.toFixed(2).replace(".",",")+" m"],["Hmotnos\u0165 s n\xE1kladom",c.mass/1e3+" t"],["Trojuholn\xEDky",(ui(l.G)+ui(l.B[0])*2).toLocaleString("sk")],["S\xFAbor","src/modely/vagony/"+Zl[i.v.id]]]};a.vstup(1),a.hemi.intensity=1.7,a.sun.position.set(-3,6,-3),e=a.sc,s=vn.len;let h=i.v.os;o=u=>{let f=1;for(;f<h.length-1&&h[f][0]<u;)f++;let d=Math.max(0,Math.min(1,(u-h[f-1][0])/(h[f][0]-h[f-1][0])));return[h[f-1][1]+(h[f][1]-h[f-1][1])*d,2.9,u]},n=[-11.3,11.3],r=[["Ozna\u010Denie",i.v.id],["D\u013A\u017Eka","24,50 m"],["Hmotnos\u0165",vn.mass/1e3+" t"],[l.t.lezia.length?"L\xF4\u017Eka":"Miesta na sedenie",l.t.lezia.length||l.seats.length],["\u013Dudia vo vozni",l.n],["Trojuholn\xEDky",(ui(l.G)+ui(l.B[0])*2).toLocaleString("sk")],["S\xFAbor","src/modely/vagony/"+Zl[i.v.id]]]}return i.hotovo={s:t,vn:e,os:o,miesta:n,dl:s,ud:r}}var Bn,Ui=Ge("platno"),pn=new We(32,2,.05,300),Ee={m:null,rez:"vonku",a:.75,b:.16,d:1,ya:0,yb:0};function d2(){let i=Ui.clientWidth,t=Math.round(i/2);Bn.setPixelRatio(Math.min(2,devicePixelRatio)),Bn.setSize(i,t,!1),pn.aspect=i/t}function Qf(i,t,e,n){let s=i.dl*1.62*n;pn.fov=32;let r=i.cy??2;pn.position.set(-Math.sin(t)*Math.cos(e)*s,r+.4+Math.max(-.3,Math.sin(e)*s),-Math.cos(t)*Math.cos(e)*s),pn.lookAt(0,r,0),pn.updateProjectionMatrix()}function zi(){if(!Ee.m)return;let i=uh(Ee.m);if(d2(),fi.querySelector('[data-r="vnutri"]').disabled=Ge("miesto").disabled=!i.vn,Ee.rez==="vonku"||!i.vn)Qf(i,Ee.a,Ee.b,Ee.d),Bn.render(i.s,pn);else{let t=+Ge("miesto").value/100,e=i.os(i.miesta[0]+(i.miesta[1]-i.miesta[0])*t);pn.fov=66,pn.position.set(e[0],e[1],e[2]),pn.rotation.set(Ee.yb,Math.PI+Ee.ya,0,"YXZ"),pn.updateProjectionMatrix(),i.vn.background=new Lt(12178402),Bn.render(i.vn,pn)}}async function lh(i){let t=Ge("stanica");if(t.hidden=i.id!=="ST",i.id==="ST"&&!i.hotovo){if(Ge("nazov").textContent="Na\u010D\xEDtavam stanicu "+Zr+"\u2026",i.hotovo=await jf(Zr),!i.hotovo)return;i.nazov="Stanica "+Zr,p2()}Ee.m=i,(i.f||i.id==="ST")&&(Ee.rez="vonku",fi.querySelectorAll("[data-r]").forEach(e=>e.classList.toggle("button-primary",e.dataset.r==="vonku"))),Ee.ya=Ee.m.r?Math.PI:0,Ee.yb=0,Ge("miesto").value=i.r?0:14,Ge("nazov").textContent=i.nazov,Ge("udaje").innerHTML=uh(i).ud.map(([e,n])=>`<tr><th scope="row">${Fi(e)}</th><td>${Fi(n)}</td></tr>`).join(""),fi.querySelectorAll(".mm-karta").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.id===i.id))),zi()}function p2(){let i=Ge("stlist");if(!(i.children.length||!Ni))for(let t of Ni.st){let e=document.createElement("option");e.value=t[0],i.append(e)}}Ge("stvyber").onchange=async i=>{let t=nr.find(e=>e.id==="ST");!Ni||!Ni.st.some(e=>e[0]===i.target.value)||(Zr=i.target.value,t.hotovo=null,await lh(t))};var $r={};async function m2(){let i=Ge("zoznam");i.innerHTML="";let t="";for(let e of nr){e.druh!==t&&(t=e.druh,i.append(Di("h2","",`${t} (${nr.filter(s=>s.druh===t).length})`)));let n=Di("button","mm-karta",`<img alt=""><span><strong>${Fi(e.nazov)}</strong><small>${Fi(e.r?e.r.popis:e.v?"ozna\u010Denie "+e.id:e.popis||e.subor)}</small></span>`);n.type="button",n.dataset.id=e.id,n.setAttribute("aria-pressed","false"),n.onclick=()=>lh(e),i.append(n)}for(let e of nr){if(e.id==="ST"&&(e.hotovo=await jf(Zr).catch(()=>null)),e.id==="ST"&&!e.hotovo)continue;let n=uh(e);Bn.setPixelRatio(1),Bn.setSize(396,174,!1),pn.aspect=396/174,Qf(n,e.r?.75:.95,e.id==="ST"?.35:.12,e.v?.84:.95),Bn.render(n.s,pn),$r[e.id]=Ui.toDataURL("image/jpeg",.86),i.querySelector(`[data-id="${e.id}"] img`).src=$r[e.id],fi.querySelectorAll(`.mm-voz img[data-v="${e.id}"]`).forEach(s=>{s.src=$r[e.id]}),e===nr[0]?lh(e):zi(),await new Promise(s=>setTimeout(s,15))}}var Aa=JSON.parse(JSON.stringify(ss.supravy||If));function Jr(){let i=Ge("editor");i.innerHTML="",Aa.forEach((t,e)=>{let n=Di("div","mm-sup"),s=Di("div","mm-hlava",`<label>N\xE1zov <input type="text" maxlength="60" value="${Fi(t.nazov)}"></label><label>Prida\u0165 voze\u0148 <select>${Object.values(dn).map(a=>`<option value="${a.id}">${Fi(a.nazov)}</option>`).join("")}</select></label><button type="button" class="button" data-p>Prida\u0165</button><span data-i></span><button type="button" class="button-link-delete" data-z>Odstr\xE1ni\u0165 s\xFApravu</button>`),r=Di("div","mm-vlak");s.querySelector("input").oninput=a=>{t.nazov=a.target.value},s.querySelector("[data-p]").onclick=()=>{t.voz.length<(ss.max||15)&&(t.voz.push(s.querySelector("select").value),Jr())},s.querySelector("[data-z]").onclick=()=>{Aa.splice(e,1),Jr()},s.querySelector("[data-i]").textContent=t.voz.length?`${t.voz.length} voz\u0148ov, ${Math.round(t.voz.reduce((a,l)=>a+(dn[l]&&dn[l].roz||vn).len,16.74))} m, ${Math.round(t.voz.reduce((a,l)=>a+(dn[l]&&dn[l].roz||vn).mass/1e3,89.6))} t`:"len ru\u0161e\u0148";let o=(a,l,c)=>{let h=Di("div","mm-voz",`<img alt="" data-v="${a}"${$r[a]?` src="${$r[a]}"`:""}><b>${Fi(l)}</b>`);if(c!==void 0){let u=Di("div");for(let[f,d,m]of[["\u25C4","Posun\xFA\u0165 dopredu",()=>{c&&([t.voz[c-1],t.voz[c]]=[t.voz[c],t.voz[c-1]])}],["\u2715","Odobra\u0165",()=>t.voz.splice(c,1)],["\u25BA","Posun\xFA\u0165 dozadu",()=>{c<t.voz.length-1&&([t.voz[c+1],t.voz[c]]=[t.voz[c],t.voz[c+1]])}]]){let g=Di("button","",f);g.type="button",g.title=d,g.setAttribute("aria-label",d),g.onclick=()=>{m(),Jr()},u.append(g)}h.append(u)}return h};r.append(o("R"+Nr[0].id,"Ru\u0161e\u0148 350")),t.voz.forEach((a,l)=>r.append(o(a,dn[a]?dn[a].nazov:a,l))),n.append(s,r),i.append(n)})}Ge("nova").onclick=()=>{Aa.push({id:"",nazov:"Nov\xE1 s\xFAprava",voz:["B"]}),Jr(),Ge("editor").lastChild.scrollIntoView({behavior:"smooth",block:"center"})};Ge("form").addEventListener("submit",()=>{Ge("supravy").value=JSON.stringify(Aa)});Jr();try{Bn=new Zo({canvas:Ui,antialias:!0,preserveDrawingBuffer:!0}),Bn.toneMapping=Cl,Bn.toneMappingExposure=1;let i=null;Ui.addEventListener("pointerdown",t=>{Ui.setPointerCapture(t.pointerId),i=[t.clientX,t.clientY]}),Ui.addEventListener("pointerup",()=>{i=null}),Ui.addEventListener("pointermove",t=>{if(!i)return;let e=t.clientX-i[0],n=t.clientY-i[1];i=[t.clientX,t.clientY],Ee.rez==="vonku"?(Ee.a+=e*.008,Ee.b=Math.max(-.02,Math.min(1.3,Ee.b+n*.006))):(Ee.ya+=e*.005,Ee.yb=Math.max(-1.1,Math.min(1.1,Ee.yb+n*.004))),zi()}),Ui.addEventListener("wheel",t=>{Ee.rez==="vonku"&&(t.preventDefault(),Ee.d=Math.max(.25,Math.min(1.8,Ee.d*(t.deltaY>0?1.1:.91))),zi())},{passive:!1}),fi.querySelectorAll("[data-r]").forEach(t=>{t.onclick=()=>{Ee.rez=t.dataset.r,fi.querySelectorAll("[data-r]").forEach(e=>e.classList.toggle("button-primary",e===t)),zi()}}),fi.querySelector('[data-r="vonku"]').classList.add("button-primary"),Ge("miesto").oninput=()=>{Ee.rez!=="vnutri"?fi.querySelector('[data-r="vnutri"]').click():zi()},addEventListener("resize",zi),m2().then(()=>zi())}catch(i){Ge("zoznam").innerHTML="<p>Prehliada\u010D nem\xE1 zapnut\xFA 3D grafiku, n\xE1h\u013Eady modelov sa nedaj\xFA uk\xE1za\u0165. "+Fi(i.message)+"</p>"}})();
