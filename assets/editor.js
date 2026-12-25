(()=>{var rc="170";var hf=0,Wc=1,uf=2;var su=1,oc=2,ai=3,Pi=0,tn=1,Le=2,Ri=0,Ts=1,fo=2,Xc=3,qc=4,ff=5,ji=100,df=101,pf=102,mf=103,gf=104,xf=200,vf=201,yf=202,_f=203,Oa=204,Ba=205,Mf=206,bf=207,Sf=208,Ef=209,wf=210,Tf=211,Af=212,Rf=213,Cf=214,Ha=0,Va=1,Ga=2,Ps=3,Wa=4,Xa=5,qa=6,Ya=7,ac=0,Pf=1,If=2,Ci=0,Lf=1,Df=2,Uf=3,lc=4,Nf=5,Ff=6,zf=7;var ru=300,Is=301,Ls=302,Za=303,$a=304,No=306,Qi=1e3,li=1001,ja=1002,bn=1003,kf=1004;var Lr=1005;var Yn=1006,aa=1007;var ci=1008;var fi=1009,ou=1010,au=1011,mr=1012,cc=1013,ts=1014,Zn=1015,os=1016,hc=1017,uc=1018,Ds=1020,lu=35902,cu=1021,hu=1022,Fn=1023,uu=1024,fu=1025,As=1026,Us=1027,fc=1028,dc=1029,du=1030,pc=1031;var mc=1033,ao=33776,lo=33777,co=33778,ho=33779,Ja=35840,Ka=35841,Qa=35842,tl=35843,el=36196,nl=37492,il=37496,sl=37808,rl=37809,ol=37810,al=37811,ll=37812,cl=37813,hl=37814,ul=37815,fl=37816,dl=37817,pl=37818,ml=37819,gl=37820,xl=37821,uo=36492,vl=36494,yl=36495,pu=36283,_l=36284,Ml=36285,bl=36286;var po=2300,Sl=2301,la=2302,Yc=2400,Zc=2401,$c=2402;var Of=3200,Bf=3201;var gc=0,Hf=1,Ai="",be="srgb",Hs="srgb-linear",Fo="linear",ge="srgb";var cs=7680;var jc=519,Vf=512,Gf=513,Wf=514,mu=515,Xf=516,qf=517,Yf=518,Zf=519,Jc=35044;var Kc="300 es",hi=2e3,mo=2001,Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ca=Math.PI/180,El=180/Math.PI;function Sr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function mn(i,t,e){return Math.max(t,Math.min(e,i))}function $f(i,t){return(i%t+t)%t}function ha(i,t,e){return(1-e)*i+e*t}function sr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Qt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(mn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],g=n[8],x=s[0],p=s[3],f=s[6],v=s[1],y=s[4],_=s[7],L=s[2],S=s[5],A=s[8];return r[0]=o*x+a*v+l*L,r[3]=o*p+a*y+l*S,r[6]=o*f+a*_+l*A,r[1]=c*x+h*v+u*L,r[4]=c*p+h*y+u*S,r[7]=c*f+h*_+u*A,r[2]=d*x+m*v+g*L,r[5]=d*p+m*y+g*S,r[8]=d*f+m*_+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,m=c*r-o*l,g=e*u+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ua.makeScale(t,e)),this}rotate(t){return this.premultiply(ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ua=new ne;function gu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jf(){let i=go("canvas");return i.style.display="block",i}var Qc={};function fr(i){i in Qc||(Qc[i]=!0,console.warn(i))}function Jf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Kf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Qf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var de={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(i.r=ui(i.r),i.g=ui(i.g),i.b=ui(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(i.r=Rs(i.r),i.g=Rs(i.g),i.b=Rs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ai?Fo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var th=[.64,.33,.3,.6,.15,.06],eh=[.2126,.7152,.0722],nh=[.3127,.329],ih=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);de.define({[Hs]:{primaries:th,whitePoint:nh,transfer:Fo,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:eh,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:th,whitePoint:nh,transfer:ge,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:eh,outputColorSpaceConfig:{drawingBufferColorSpace:be}}});var hs,wl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{hs===void 0&&(hs=go("canvas")),hs.width=t.width,hs.height=t.height;let n=hs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=hs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=go("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},td=0,xo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Sr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fa(s[o].image)):r.push(fa(s[o]))}else r=fa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ed=0,gn=class i extends Ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=li,s=li,r=Yn,o=ci,a=Fn,l=fi,c=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Sr(),this.name="",this.source=new xo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=ru;gn.DEFAULT_ANISOTROPY=1;var _e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],x=l[2],p=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(m+1)/2,L=(f+1)/2,S=(h+d)/4,A=(u+x)/4,R=(g+p)/4;return y>_&&y>L?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=A/n):_>L?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=R/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=A/r,s=R/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends Ii{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new xo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends Tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},vo=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Al=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var He=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==m||h!==g){let p=1-a,f=l*d+c*m+h*g+u*x,v=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let L=Math.sqrt(y),S=Math.atan2(L,f*v);p=Math.sin(p*S)/L,a=Math.sin(a*S)/L}let _=a*v;if(l=l*p+d*_,c=c*p+m*_,h=h*p+g*_,u=u*p+x*_,p===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*m-c*d,t[e+1]=l*g+h*d+c*u-a*m,t[e+2]=c*g+h*m+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(mn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return da.copy(this).projectOnVector(t),this.sub(da)}reflect(t){return this.sub(da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(mn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},da=new W,rh=new He,di=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(t.matrixWorld),this.union(Dr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),Ur.subVectors(this.max,rr),us.subVectors(t.a,rr),fs.subVectors(t.b,rr),ds.subVectors(t.c,rr),Mi.subVectors(fs,us),bi.subVectors(ds,fs),Gi.subVectors(us,ds);let e=[0,-Mi.z,Mi.y,0,-bi.z,bi.y,0,-Gi.z,Gi.y,Mi.z,0,-Mi.x,bi.z,0,-bi.x,Gi.z,0,-Gi.x,-Mi.y,Mi.x,0,-bi.y,bi.x,0,-Gi.y,Gi.x,0];return!pa(e,us,fs,ds,Ur)||(e=[1,0,0,0,1,0,0,0,1],!pa(e,us,fs,ds,Ur))?!1:(Nr.crossVectors(Mi,bi),e=[Nr.x,Nr.y,Nr.z],pa(e,us,fs,ds,Ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ni=[new W,new W,new W,new W,new W,new W,new W,new W],Ln=new W,Dr=new di,us=new W,fs=new W,ds=new W,Mi=new W,bi=new W,Gi=new W,rr=new W,Ur=new W,Nr=new W,Wi=new W;function pa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wi.fromArray(i,r);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=t.dot(Wi),c=e.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nd=new di,or=new W,ma=new W,wn=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ma.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(ma)),this.expandByPoint(or.copy(t.center).sub(ma))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new W,ga=new W,Fr=new W,Si=new W,xa=new W,zr=new W,va=new W,Ns=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ga.copy(t).add(e).multiplyScalar(.5),Fr.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(ga);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Fr),a=Si.dot(this.direction),l=-Si.dot(Fr),c=Si.lengthSq(),h=Math.abs(1-o*o),u,d,m,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,m=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ga).addScaledVector(Fr,d),m}intersectSphere(t,e){ii.subVectors(t.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,s,r){xa.subVectors(e,t),zr.subVectors(n,t),va.crossVectors(xa,zr);let o=this.direction.dot(va),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,t);let l=a*this.direction.dot(zr.crossVectors(Si,zr));if(l<0)return null;let c=a*this.direction.dot(xa.cross(Si));if(c<0||l+c>o)return null;let h=-a*Si.dot(va);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,m,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,m,g,x,p)}set(t,e,n,s,r,o,a,l,c,h,u,d,m,g,x,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=g,f[11]=x,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),o=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,m=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,m=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,m=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,m=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-m,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(id,t,sd)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ei.crossVectors(n,_n),Ei.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ei.crossVectors(n,_n)),Ei.normalize(),kr.crossVectors(_n,Ei),s[0]=Ei.x,s[4]=kr.x,s[8]=_n.x,s[1]=Ei.y,s[5]=kr.y,s[9]=_n.y,s[2]=Ei.z,s[6]=kr.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],x=n[6],p=n[10],f=n[14],v=n[3],y=n[7],_=n[11],L=n[15],S=s[0],A=s[4],R=s[8],b=s[12],M=s[1],T=s[5],I=s[9],E=s[13],U=s[2],w=s[6],C=s[10],F=s[14],z=s[3],V=s[7],Q=s[11],Z=s[15];return r[0]=o*S+a*M+l*U+c*z,r[4]=o*A+a*T+l*w+c*V,r[8]=o*R+a*I+l*C+c*Q,r[12]=o*b+a*E+l*F+c*Z,r[1]=h*S+u*M+d*U+m*z,r[5]=h*A+u*T+d*w+m*V,r[9]=h*R+u*I+d*C+m*Q,r[13]=h*b+u*E+d*F+m*Z,r[2]=g*S+x*M+p*U+f*z,r[6]=g*A+x*T+p*w+f*V,r[10]=g*R+x*I+p*C+f*Q,r[14]=g*b+x*E+p*F+f*Z,r[3]=v*S+y*M+_*U+L*z,r[7]=v*A+y*T+_*w+L*V,r[11]=v*R+y*I+_*C+L*Q,r[15]=v*b+y*E+_*F+L*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],g=t[3],x=t[7],p=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*m-n*l*m)+x*(+e*l*m-e*c*d+r*o*d-s*o*m+s*c*h-r*l*h)+p*(+e*c*u-e*a*m-r*o*u+n*o*m+r*a*h-n*c*h)+f*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],g=t[12],x=t[13],p=t[14],f=t[15],v=u*p*c-x*d*c+x*l*m-a*p*m-u*l*f+a*d*f,y=g*d*c-h*p*c-g*l*m+o*p*m+h*l*f-o*d*f,_=h*x*c-g*u*c+g*a*m-o*x*m-h*a*f+o*u*f,L=g*u*l-h*x*l-g*a*d+o*x*d+h*a*p-o*u*p,S=e*v+n*y+s*_+r*L;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return t[0]=v*A,t[1]=(x*d*r-u*p*r-x*s*m+n*p*m+u*s*f-n*d*f)*A,t[2]=(a*p*r-x*l*r+x*s*c-n*p*c-a*s*f+n*l*f)*A,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*m-n*l*m)*A,t[4]=y*A,t[5]=(h*p*r-g*d*r+g*s*m-e*p*m-h*s*f+e*d*f)*A,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*f-e*l*f)*A,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*m+e*l*m)*A,t[8]=_*A,t[9]=(g*u*r-h*x*r-g*n*m+e*x*m+h*n*f-e*u*f)*A,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*f+e*a*f)*A,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*m-e*a*m)*A,t[12]=L*A,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*p+e*u*p)*A,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*p-e*a*p)*A,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,m=r*h,g=r*u,x=o*h,p=o*u,f=a*u,v=l*c,y=l*h,_=l*u,L=n.x,S=n.y,A=n.z;return s[0]=(1-(x+f))*L,s[1]=(m+_)*L,s[2]=(g-y)*L,s[3]=0,s[4]=(m-_)*S,s[5]=(1-(d+f))*S,s[6]=(p+v)*S,s[7]=0,s[8]=(g+y)*A,s[9]=(p-v)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ps.set(s[0],s[1],s[2]).length(),o=ps.set(s[4],s[5],s[6]).length(),a=ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Dn.copy(this);let c=1/r,h=1/o,u=1/a;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,e.setFromRotationMatrix(Dn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=hi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,g;if(a===hi)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===mo)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hi){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,m=(n+s)*h,g,x;if(a===hi)g=(o+r)*u,x=-2*u;else if(a===mo)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ps=new W,Dn=new re,id=new W(0,0,0),sd=new W(1,1,1),Ei=new W,kr=new W,_n=new W,oh=new re,ah=new He,Ve=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(mn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ah.setFromEuler(this),this.setFromQuaternion(ah,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ve.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rd=0,lh=new W,ms=new He,si=new re,Or=new W,ar=new W,od=new W,ad=new He,ch=new W(1,0,0),hh=new W(0,1,0),uh=new W(0,0,1),fh={type:"added"},ld={type:"removed"},gs={type:"childadded",child:null},ya={type:"childremoved",child:null},Ye=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Ve,n=new He,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new ne}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(ch,t)}rotateY(t){return this.rotateOnAxis(hh,t)}rotateZ(t){return this.rotateOnAxis(uh,t)}translateOnAxis(t,e){return lh.copy(t).applyQuaternion(this.quaternion),this.position.add(lh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ch,t)}translateY(t){return this.translateOnAxis(hh,t)}translateZ(t){return this.translateOnAxis(uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Or.copy(t):Or.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(ar,Or,this.up):si.lookAt(Or,ar,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(si),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fh),gs.child=t,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ld),ya.child=t,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fh),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,ad,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new W(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new W,ri=new W,_a=new W,oi=new W,xs=new W,vs=new W,dh=new W,Ma=new W,ba=new W,Sa=new W,Ea=new _e,wa=new _e,Ta=new _e,Ji=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Un.subVectors(t,e),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Un.subVectors(s,e),ri.subVectors(n,e),_a.subVectors(t,e);let o=Un.dot(Un),a=Un.dot(ri),l=Un.dot(_a),c=ri.dot(ri),h=ri.dot(_a),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ea.setScalar(0),wa.setScalar(0),Ta.setScalar(0),Ea.fromBufferAttribute(t,e),wa.fromBufferAttribute(t,n),Ta.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ea,r.x),o.addScaledVector(wa,r.y),o.addScaledVector(Ta,r.z),o}static isFrontFacing(t,e,n,s){return Un.subVectors(n,e),ri.subVectors(t,e),Un.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Un.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;xs.subVectors(s,n),vs.subVectors(r,n),Ma.subVectors(t,n);let l=xs.dot(Ma),c=vs.dot(Ma);if(l<=0&&c<=0)return e.copy(n);ba.subVectors(t,s);let h=xs.dot(ba),u=vs.dot(ba);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(xs,o);Sa.subVectors(t,r);let m=xs.dot(Sa),g=vs.dot(Sa);if(g>=0&&m<=g)return e.copy(r);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(vs,a);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return dh.subVectors(r,s),a=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(dh,a);let f=1/(p+x+d);return o=x*f,a=d*f,e.copy(n).addScaledVector(xs,o).addScaledVector(vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Br={h:0,s:0,l:0};function Aa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=$f(t,1),e=mn(e,0,1),n=mn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Aa(o,r,t+1/3),this.g=Aa(o,r,t),this.b=Aa(o,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){let n=xu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return de.fromWorkingColorSpace(Qe.copy(this),t),Math.round(mn(Qe.r*255,0,255))*65536+Math.round(mn(Qe.g*255,0,255))*256+Math.round(mn(Qe.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=be){de.fromWorkingColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(Br);let n=ha(wi.h,Br.h,e),s=ha(wi.s,Br.s,e),r=ha(wi.l,Br.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Nt;Nt.NAMES=xu;var cd=0,kn=class extends Ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Sr(),this.name="",this.blending=Ts,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=Ba,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ba&&(n.blendDst=this.blendDst),this.blendEquation!==ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ge=class extends kn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new W,Hr=new Qt,De=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jc,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hr.fromBufferAttribute(this,e),Hr.applyMatrix3(t),this.setXY(e,Hr.x,Hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=sr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=sr(e,this.array)),e}setX(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=sr(e,this.array)),e}setY(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=sr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=sr(e,this.array)),e}setW(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),s=pn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),s=pn(s,this.array),r=pn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jc&&(t.usage=this.usage),t}};var yo=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _o=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ct=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},hd=0,En=new re,Ra=new Ye,ys=new W,Mn=new di,lr=new di,Be=new W,oe=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gu(t)?_o:yo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return Ra.lookAt(t),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(Mn.min,lr.min),Mn.expandByPoint(Be),Be.addVectors(Mn.max,lr.max),Mn.expandByPoint(Be)):(Mn.expandByPoint(lr.min),Mn.expandByPoint(lr.max))}Mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Be.fromBufferAttribute(a,c),l&&(ys.fromBufferAttribute(t,c),Be.add(ys)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new W,l[R]=new W;let c=new W,h=new W,u=new W,d=new Qt,m=new Qt,g=new Qt,x=new W,p=new W;function f(R,b,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),m.sub(d),g.sub(d);let T=1/(m.x*g.y-g.x*m.y);isFinite(T)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(T),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(T),a[R].add(x),a[b].add(x),a[M].add(x),l[R].add(p),l[b].add(p),l[M].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,b=v.length;R<b;++R){let M=v[R],T=M.start,I=M.count;for(let E=T,U=T+I;E<U;E+=3)f(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let y=new W,_=new W,L=new W,S=new W;function A(R){L.fromBufferAttribute(s,R),S.copy(L);let b=a[R];y.copy(b),y.sub(L.multiplyScalar(L.dot(b))).normalize(),_.crossVectors(S,b);let T=_.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,T)}for(let R=0,b=v.length;R<b;++R){let M=v[R],T=M.start,I=M.count;for(let E=T,U=T+I;E<U;E+=3)A(t.getX(E+0)),A(t.getX(E+1)),A(t.getX(E+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,u=new W;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),m=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[m++]}return new De(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],m=t(d,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ph=new re,Xi=new Ns,Vr=new wn,mh=new W,Gr=new W,Wr=new W,Xr=new W,Ca=new W,qr=new W,gh=new W,Yr=new W,se=class extends Ye{constructor(t=new oe,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){qr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ca.fromBufferAttribute(u,t),o?qr.addScaledVector(Ca,h):qr.addScaledVector(Ca.sub(e),h))}e.add(qr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(Vr.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Vr,mh)===null||Xi.origin.distanceToSquared(mh)>(t.far-t.near)**2))&&(ph.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(ph),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],f=o[p.materialIndex],v=Math.max(p.start,m.start),y=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let _=v,L=y;_<L;_+=3){let S=a.getX(_),A=a.getX(_+1),R=a.getX(_+2);s=Zr(this,f,t,n,c,h,u,S,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let v=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);s=Zr(this,o,t,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],f=o[p.materialIndex],v=Math.max(p.start,m.start),y=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let _=v,L=y;_<L;_+=3){let S=_,A=_+1,R=_+2;s=Zr(this,f,t,n,c,h,u,S,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let v=p,y=p+1,_=p+2;s=Zr(this,o,t,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function ud(i,t,e,n,s,r,o,a){let l;if(t.side===tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Pi,a),l===null)return null;Yr.copy(a),Yr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Yr);return c<e.near||c>e.far?null:{distance:c,point:Yr.clone(),object:i}}function Zr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Gr),i.getVertexPosition(l,Wr),i.getVertexPosition(c,Xr);let h=ud(i,t,e,n,Gr,Wr,Xr,gh);if(h){let u=new W;Ji.getBarycoord(gh,Gr,Wr,Xr,u),s&&(h.uv=Ji.getInterpolatedAttribute(s,a,l,c,u,new Qt)),r&&(h.uv1=Ji.getInterpolatedAttribute(r,a,l,c,u,new Qt)),o&&(h.normal=Ji.getInterpolatedAttribute(o,a,l,c,u,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new W,materialIndex:0};Ji.getNormal(Gr,Wr,Xr,d.normal),h.face=d,h.barycoord=u}return h}var $n=class i extends oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(u,2));function g(x,p,f,v,y,_,L,S,A,R,b){let M=_/A,T=L/R,I=_/2,E=L/2,U=S/2,w=A+1,C=R+1,F=0,z=0,V=new W;for(let Q=0;Q<C;Q++){let Z=Q*T-E;for(let j=0;j<w;j++){let tt=j*M-I;V[x]=tt*v,V[p]=Z*y,V[f]=U,c.push(V.x,V.y,V.z),V[x]=0,V[p]=0,V[f]=S>0?1:-1,h.push(V.x,V.y,V.z),u.push(j/A),u.push(1-Q/R),F+=1}}for(let Q=0;Q<R;Q++)for(let Z=0;Z<A;Z++){let j=d+Z+w*Q,tt=d+Z+w*(Q+1),B=d+(Z+1)+w*(Q+1),$=d+(Z+1)+w*Q;l.push(j,tt,$),l.push(tt,B,$),z+=6}a.addGroup(m,z,b),m+=z,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let s in n)t[s]=n[s]}return t}function fd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var dd={clone:Fs,merge:an},pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends kn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=fd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Mo=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=hi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new W,xh=new Qt,vh=new Qt,ln=class extends Mo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=El*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return El*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,xh,vh),e.subVectors(vh,xh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ca*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_s=-90,Ms=1,Rl=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(_s,Ms,t,e);s.layers=this.layers,this.add(s);let r=new ln(_s,Ms,t,e);r.layers=this.layers,this.add(r);let o=new ln(_s,Ms,t,e);o.layers=this.layers,this.add(o);let a=new ln(_s,Ms,t,e);a.layers=this.layers,this.add(a);let l=new ln(_s,Ms,t,e);l.layers=this.layers,this.add(l);let c=new ln(_s,Ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},bo=class extends gn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Is,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cl=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new bo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Ri});r.uniforms.tEquirect.value=e;let o=new se(s,r),a=e.minFilter;return e.minFilter===ci&&(e.minFilter=Yn),new Rl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Pa=new W,gd=new W,xd=new ne,Nn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pa.subVectors(n,e).cross(gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Pa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xd.getNormalMatrix(t),s=this.coplanarPoint(Pa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new wn,$r=new W,xr=class{constructor(t=new Nn,e=new Nn,n=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],m=s[8],g=s[9],x=s[10],p=s[11],f=s[12],v=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,p-m,_-f).normalize(),n[1].setComponents(l+r,d+c,p+m,_+f).normalize(),n[2].setComponents(l+o,d+h,p+g,_+v).normalize(),n[3].setComponents(l-o,d-h,p-g,_-v).normalize(),n[4].setComponents(l-a,d-u,p-x,_-y).normalize(),e===hi)n[5].setComponents(l+a,d+u,p+x,_+y).normalize();else if(e===mo)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){return qi.center.set(0,0,0),qi.radius=.7071067811865476,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($r.x=s.normal.x>0?t.max.x:t.min.x,$r.y=s.normal.y>0?t.max.y:t.min.y,$r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vd(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){let g=u[d],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){let x=u[m];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var An=class i extends oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,m=[],g=[],x=[],p=[];for(let f=0;f<h;f++){let v=f*d-o;for(let y=0;y<c;y++){let _=y*u-r;g.push(_,-v,0),x.push(0,0,1),p.push(y/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){let y=v+c*f,_=v+c*(f+1),L=v+1+c*(f+1),S=v+1+c*f;m.push(y,_,S),m.push(_,L,S)}this.setIndex(m),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_d=`#ifdef USE_ALPHAHASH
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
#endif`,Md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wd=`#ifdef USE_AOMAP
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
#endif`,Td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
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
#endif`,Rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Id=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ld=`#ifdef USE_IRIDESCENCE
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
#endif`,Dd=`#ifdef USE_BUMPMAP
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vd=`#define PI 3.141592653589793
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
} // validated`,Gd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wd=`vec3 transformedNormal = objectNormal;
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
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$d="gl_FragColor = linearToOutputTexel( gl_FragColor );",jd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,op=`#ifdef USE_GRADIENTMAP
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
}`,ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hp=`uniform bool receiveShadow;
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
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gp=`PhysicalMaterial material;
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
#endif`,xp=`struct PhysicalMaterial {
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
}`,vp=`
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rp=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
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
#endif`,Vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i0=`float getShadowMask() {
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
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,o0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y0=`uniform sampler2D t2D;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`#include <common>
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
}`,w0=`#if DEPTH_PACKING == 3200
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
}`,T0=`#define DISTANCE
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
}`,A0=`#define DISTANCE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`uniform float scale;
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
}`,I0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,D0=`uniform vec3 diffuse;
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
}`,U0=`#define LAMBERT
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
}`,N0=`#define LAMBERT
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
}`,F0=`#define MATCAP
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
}`,z0=`#define MATCAP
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
}`,k0=`#define NORMAL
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
}`,O0=`#define NORMAL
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
}`,B0=`#define PHONG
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
}`,H0=`#define PHONG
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
}`,V0=`#define STANDARD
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
}`,G0=`#define STANDARD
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
}`,W0=`#define TOON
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
}`,X0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,$0=`uniform vec3 color;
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
}`,j0=`uniform float rotation;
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
}`,J0=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:yd,alphahash_pars_fragment:_d,alphamap_fragment:Md,alphamap_pars_fragment:bd,alphatest_fragment:Sd,alphatest_pars_fragment:Ed,aomap_fragment:wd,aomap_pars_fragment:Td,batching_pars_vertex:Ad,batching_vertex:Rd,begin_vertex:Cd,beginnormal_vertex:Pd,bsdfs:Id,iridescence_fragment:Ld,bumpmap_pars_fragment:Dd,clipping_planes_fragment:Ud,clipping_planes_pars_fragment:Nd,clipping_planes_pars_vertex:Fd,clipping_planes_vertex:zd,color_fragment:kd,color_pars_fragment:Od,color_pars_vertex:Bd,color_vertex:Hd,common:Vd,cube_uv_reflection_fragment:Gd,defaultnormal_vertex:Wd,displacementmap_pars_vertex:Xd,displacementmap_vertex:qd,emissivemap_fragment:Yd,emissivemap_pars_fragment:Zd,colorspace_fragment:$d,colorspace_pars_fragment:jd,envmap_fragment:Jd,envmap_common_pars_fragment:Kd,envmap_pars_fragment:Qd,envmap_pars_vertex:tp,envmap_physical_pars_fragment:up,envmap_vertex:ep,fog_vertex:np,fog_pars_vertex:ip,fog_fragment:sp,fog_pars_fragment:rp,gradientmap_pars_fragment:op,lightmap_pars_fragment:ap,lights_lambert_fragment:lp,lights_lambert_pars_fragment:cp,lights_pars_begin:hp,lights_toon_fragment:fp,lights_toon_pars_fragment:dp,lights_phong_fragment:pp,lights_phong_pars_fragment:mp,lights_physical_fragment:gp,lights_physical_pars_fragment:xp,lights_fragment_begin:vp,lights_fragment_maps:yp,lights_fragment_end:_p,logdepthbuf_fragment:Mp,logdepthbuf_pars_fragment:bp,logdepthbuf_pars_vertex:Sp,logdepthbuf_vertex:Ep,map_fragment:wp,map_pars_fragment:Tp,map_particle_fragment:Ap,map_particle_pars_fragment:Rp,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Pp,morphinstance_vertex:Ip,morphcolor_vertex:Lp,morphnormal_vertex:Dp,morphtarget_pars_vertex:Up,morphtarget_vertex:Np,normal_fragment_begin:Fp,normal_fragment_maps:zp,normal_pars_fragment:kp,normal_pars_vertex:Op,normal_vertex:Bp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:Vp,clearcoat_normal_fragment_maps:Gp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:Yp,premultiplied_alpha_fragment:Zp,project_vertex:$p,dithering_fragment:jp,dithering_pars_fragment:Jp,roughnessmap_fragment:Kp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:t0,shadowmap_pars_vertex:e0,shadowmap_vertex:n0,shadowmask_pars_fragment:i0,skinbase_vertex:s0,skinning_pars_vertex:r0,skinning_vertex:o0,skinnormal_vertex:a0,specularmap_fragment:l0,specularmap_pars_fragment:c0,tonemapping_fragment:h0,tonemapping_pars_fragment:u0,transmission_fragment:f0,transmission_pars_fragment:d0,uv_pars_fragment:p0,uv_pars_vertex:m0,uv_vertex:g0,worldpos_vertex:x0,background_vert:v0,background_frag:y0,backgroundCube_vert:_0,backgroundCube_frag:M0,cube_vert:b0,cube_frag:S0,depth_vert:E0,depth_frag:w0,distanceRGBA_vert:T0,distanceRGBA_frag:A0,equirect_vert:R0,equirect_frag:C0,linedashed_vert:P0,linedashed_frag:I0,meshbasic_vert:L0,meshbasic_frag:D0,meshlambert_vert:U0,meshlambert_frag:N0,meshmatcap_vert:F0,meshmatcap_frag:z0,meshnormal_vert:k0,meshnormal_frag:O0,meshphong_vert:B0,meshphong_frag:H0,meshphysical_vert:V0,meshphysical_frag:G0,meshtoon_vert:W0,meshtoon_frag:X0,points_vert:q0,points_frag:Y0,shadow_vert:Z0,shadow_frag:$0,sprite_vert:j0,sprite_frag:J0},bt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},qn={basic:{uniforms:an([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:an([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:an([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:an([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:an([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:an([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:an([bt.points,bt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:an([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:an([bt.common,bt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:an([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:an([bt.sprite,bt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:an([bt.common,bt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:an([bt.lights,bt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};qn.physical={uniforms:an([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var jr={r:0,b:0,g:0},Yi=new Ve,K0=new re;function Q0(i,t,e,n,s,r,o){let a=new Nt(0),l=r===!0?0:1,c,h,u=null,d=0,m=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,_=g(v);_===null?f(a,l):_&&_.isColor&&(f(_,1),y=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,y){let _=g(y);_&&(_.isCubeTexture||_.mapping===No)?(h===void 0&&(h=new se(new $n(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Fs(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Yi.copy(y.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(K0.makeRotationFromEuler(Yi)),h.material.toneMapped=de.getTransfer(_.colorSpace)!==ge,(u!==_||d!==_.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,m=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new se(new An(2,2),new Tn({name:"BackgroundMaterial",uniforms:Fs(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=de.getTransfer(_.colorSpace)!==ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,m=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,y){v.getRGB(jr,vu(i)),n.buffers.color.setClear(jr.r,jr.g,jr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(a,l)},render:x,addToRenderList:p}}function tm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,T,I,E,U){let w=!1,C=u(E,I,T);r!==C&&(r=C,c(r.object)),w=m(M,E,I,U),w&&g(M,E,I,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(w||o)&&(o=!1,_(M,T,I,E),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,T,I){let E=I.wireframe===!0,U=n[M.id];U===void 0&&(U={},n[M.id]=U);let w=U[T.id];w===void 0&&(w={},U[T.id]=w);let C=w[E];return C===void 0&&(C=d(l()),w[E]=C),C}function d(M){let T=[],I=[],E=[];for(let U=0;U<e;U++)T[U]=0,I[U]=0,E[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:I,attributeDivisors:E,object:M,attributes:{},index:null}}function m(M,T,I,E){let U=r.attributes,w=T.attributes,C=0,F=I.getAttributes();for(let z in F)if(F[z].location>=0){let Q=U[z],Z=w[z];if(Z===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Q===void 0||Q.attribute!==Z||Z&&Q.data!==Z.data)return!0;C++}return r.attributesNum!==C||r.index!==E}function g(M,T,I,E){let U={},w=T.attributes,C=0,F=I.getAttributes();for(let z in F)if(F[z].location>=0){let Q=w[z];Q===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor));let Z={};Z.attribute=Q,Q&&Q.data&&(Z.data=Q.data),U[z]=Z,C++}r.attributes=U,r.attributesNum=C,r.index=E}function x(){let M=r.newAttributes;for(let T=0,I=M.length;T<I;T++)M[T]=0}function p(M){f(M,0)}function f(M,T){let I=r.newAttributes,E=r.enabledAttributes,U=r.attributeDivisors;I[M]=1,E[M]===0&&(i.enableVertexAttribArray(M),E[M]=1),U[M]!==T&&(i.vertexAttribDivisor(M,T),U[M]=T)}function v(){let M=r.newAttributes,T=r.enabledAttributes;for(let I=0,E=T.length;I<E;I++)T[I]!==M[I]&&(i.disableVertexAttribArray(I),T[I]=0)}function y(M,T,I,E,U,w,C){C===!0?i.vertexAttribIPointer(M,T,I,U,w):i.vertexAttribPointer(M,T,I,E,U,w)}function _(M,T,I,E){x();let U=E.attributes,w=I.getAttributes(),C=T.defaultAttributeValues;for(let F in w){let z=w[F];if(z.location>=0){let V=U[F];if(V===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(V=M.instanceColor)),V!==void 0){let Q=V.normalized,Z=V.itemSize,j=t.get(V);if(j===void 0)continue;let tt=j.buffer,B=j.type,$=j.bytesPerElement,lt=B===i.INT||B===i.UNSIGNED_INT||V.gpuType===cc;if(V.isInterleavedBufferAttribute){let ot=V.data,vt=ot.stride,gt=V.offset;if(ot.isInstancedInterleavedBuffer){for(let xt=0;xt<z.locationSize;xt++)f(z.location+xt,ot.meshPerAttribute);M.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let xt=0;xt<z.locationSize;xt++)p(z.location+xt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let xt=0;xt<z.locationSize;xt++)y(z.location+xt,Z/z.locationSize,B,Q,vt*$,(gt+Z/z.locationSize*xt)*$,lt)}else{if(V.isInstancedBufferAttribute){for(let ot=0;ot<z.locationSize;ot++)f(z.location+ot,V.meshPerAttribute);M.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ot=0;ot<z.locationSize;ot++)p(z.location+ot);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let ot=0;ot<z.locationSize;ot++)y(z.location+ot,Z/z.locationSize,B,Q,Z*$,Z/z.locationSize*ot*$,lt)}}else if(C!==void 0){let Q=C[F];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(z.location,Q);break;case 3:i.vertexAttrib3fv(z.location,Q);break;case 4:i.vertexAttrib4fv(z.location,Q);break;default:i.vertexAttrib1fv(z.location,Q)}}}}v()}function L(){R();for(let M in n){let T=n[M];for(let I in T){let E=T[I];for(let U in E)h(E[U].object),delete E[U];delete T[I]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let T=n[M.id];for(let I in T){let E=T[I];for(let U in E)h(E[U].object),delete E[U];delete T[I]}delete n[M.id]}function A(M){for(let T in n){let I=n[T];if(I[M.id]===void 0)continue;let E=I[M.id];for(let U in E)h(E[U].object),delete E[U];delete I[M.id]}}function R(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function em(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];e.update(m,n,1)}function l(c,h,u,d){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function nm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Fn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===os&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==fi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Zn&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:L,maxSamples:S}}function im(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Nn,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,y=v*4,_=f.clippingState||null;l.value=_,_=h(g,d,y,m);for(let L=0;L!==y;++L)_[L]=e[L];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,m,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let f=m+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<f)&&(p=new Float32Array(f));for(let y=0,_=m;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function sm(i){let t=new WeakMap;function e(o,a){return a===Za?o.mapping=Is:a===$a&&(o.mapping=Ls),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Za||a===$a)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Cl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var zs=class extends Mo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Es=4,yh=[.125,.215,.35,.446,.526,.582],Ki=20,Ia=new zs,_h=new Nt,La=null,Da=0,Ua=0,Na=!1,$i=(1+Math.sqrt(5))/2,bs=1/$i,Mh=[new W(-$i,bs,0),new W($i,bs,0),new W(-bs,0,$i),new W(bs,0,$i),new W(0,$i,-bs),new W(0,$i,bs),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],ks=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){La=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),Ua=this._renderer.getActiveMipmapLevel(),Na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(La,Da,Ua),this._renderer.xr.enabled=Na,t.scissorTest=!1,Jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Is||t.mapping===Ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),La=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),Ua=this._renderer.getActiveMipmapLevel(),Na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:os,format:Fn,colorSpace:Hs,depthBuffer:!1},s=bh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rm(r)),this._blurMaterial=om(r,t,e)}return s}_compileMaterial(t){let e=new se(this._lodPlanes[0],t);this._renderer.compile(e,Ia)}_sceneToCubeUV(t,e,n,s){let a=new ln(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(_h),h.toneMapping=Ci,h.autoClear=!1;let m=new Ge({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new se(new $n,m),x=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,x=!0):(m.color.copy(_h),x=!0);for(let f=0;f<6;f++){let v=f%3;v===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):v===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let y=this._cubeSize;Jr(s,v*y,f>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Is||t.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Jr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ia)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mh[(s-r-1)%Mh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new se(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ki-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):Ki;p>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ki}`);let f=[],v=0;for(let A=0;A<Ki;++A){let R=A/x,b=Math.exp(-R*R/2);f.push(b),A===0?v+=b:A<p&&(v+=2*b)}for(let A=0;A<f.length;A++)f[A]=f[A]/v;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let _=this._sizeLods[s],L=3*_*(s>y-Es?s-y+Es:0),S=4*(this._cubeSize-_);Jr(e,L,S,3*_,2*_),l.setRenderTarget(e),l.render(u,Ia)}};function rm(i){let t=[],e=[],n=[],s=i,r=i-Es+1+yh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Es?l=yh[o-i+Es-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,x=3,p=2,f=1,v=new Float32Array(x*g*m),y=new Float32Array(p*g*m),_=new Float32Array(f*g*m);for(let S=0;S<m;S++){let A=S%3*2/3-1,R=S>2?0:-1,b=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];v.set(b,x*g*S),y.set(d,p*g*S);let M=[S,S,S,S,S,S];_.set(M,f*g*S)}let L=new oe;L.setAttribute("position",new De(v,x)),L.setAttribute("uv",new De(y,p)),L.setAttribute("faceIndex",new De(_,f)),t.push(L),s>Es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bh(i,t,e){let n=new zn(i,t,e);return n.texture.mapping=No,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function om(i,t,e){let n=new Float32Array(Ki),s=new W(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xc(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Sh(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xc(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Eh(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function xc(){return`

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
	`}function am(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Za||l===$a,h=l===Is||l===Ls;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ks(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new ks(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function lm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cm(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let p=0,f=x.length;p<f;p++)t.remove(x[p])}d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let x=m[g];for(let p=0,f=x.length;p<f;p++)t.update(x[p],i.ARRAY_BUFFER)}}function c(u){let d=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let v=m.array;x=m.version;for(let y=0,_=v.length;y<_;y+=3){let L=v[y+0],S=v[y+1],A=v[y+2];d.push(L,S,S,A,A,L)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let L=y+0,S=y+1,A=y+2;d.push(L,S,S,A,A,L)}}else return;let p=new(gu(d)?_o:yo)(d,1);p.version=x;let f=r.get(u);f&&t.remove(f),r.set(u,p)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function hm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,m){i.drawElements(n,m,r,d*o),e.update(m,n,1)}function c(d,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,d*o,g),e.update(m,n,g))}function h(d,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,g);let p=0;for(let f=0;f<g;f++)p+=m[f];e.update(p,n,1)}function u(d,m,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)c(d[f]/o,m[f],x[f]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,x,0,g);let f=0;for(let v=0;v<g;v++)f+=m[v]*x[v];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function um(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function fm(i,t,e){let n=new WeakMap,s=new _e;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;m===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,L=1;_>t.maxTextureSize&&(L=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*L*4*u),A=new vo(S,_,L,u);A.type=Zn,A.needsUpdate=!0;let R=y*4;for(let M=0;M<u;M++){let T=p[M],I=f[M],E=v[M],U=_*L*4*M;for(let w=0;w<T.count;w++){let C=w*R;m===!0&&(s.fromBufferAttribute(T,w),S[U+C+0]=s.x,S[U+C+1]=s.y,S[U+C+2]=s.z,S[U+C+3]=0),g===!0&&(s.fromBufferAttribute(I,w),S[U+C+4]=s.x,S[U+C+5]=s.y,S[U+C+6]=s.z,S[U+C+7]=0),x===!0&&(s.fromBufferAttribute(E,w),S[U+C+8]=s.x,S[U+C+9]=s.y,S[U+C+10]=s.z,S[U+C+11]=E.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new Qt(_,L)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function dm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var So=class extends gn{constructor(t,e,n,s,r,o,a,l,c,h=As){if(h!==As&&h!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===As&&(n=ts),n===void 0&&h===Us&&(n=Ds),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:bn,this.minFilter=l!==void 0?l:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},_u=new gn,wh=new So(1,1),Mu=new vo,bu=new Al,Su=new bo,Th=[],Ah=[],Rh=new Float32Array(16),Ch=new Float32Array(9),Ph=new Float32Array(4);function Vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Th[s];if(r===void 0&&(r=new Float32Array(s),Th[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zo(i,t){let e=Ah[t];e===void 0&&(e=new Int32Array(t),Ah[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function pm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function vm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Fe(e,n))return;Ph.set(n),i.uniformMatrix2fv(this.addr,!1,Ph),ze(e,n)}}function ym(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Fe(e,n))return;Ch.set(n),i.uniformMatrix3fv(this.addr,!1,Ch),ze(e,n)}}function _m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Fe(e,n))return;Rh.set(n),i.uniformMatrix4fv(this.addr,!1,Rh),ze(e,n)}}function Mm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function Em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function wm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function Cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wh.compareFunction=mu,r=wh):r=_u,e.setTexture2D(t||r,s)}function Pm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bu,s)}function Im(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Su,s)}function Lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Mu,s)}function Dm(i){switch(i){case 5126:return pm;case 35664:return mm;case 35665:return gm;case 35666:return xm;case 35674:return vm;case 35675:return ym;case 35676:return _m;case 5124:case 35670:return Mm;case 35667:case 35671:return bm;case 35668:case 35672:return Sm;case 35669:case 35673:return Em;case 5125:return wm;case 36294:return Tm;case 36295:return Am;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return Pm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Lm}}function Um(i,t){i.uniform1fv(this.addr,t)}function Nm(i,t){let e=Vs(t,this.size,2);i.uniform2fv(this.addr,e)}function Fm(i,t){let e=Vs(t,this.size,3);i.uniform3fv(this.addr,e)}function zm(i,t){let e=Vs(t,this.size,4);i.uniform4fv(this.addr,e)}function km(i,t){let e=Vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Om(i,t){let e=Vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bm(i,t){let e=Vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hm(i,t){i.uniform1iv(this.addr,t)}function Vm(i,t){i.uniform2iv(this.addr,t)}function Gm(i,t){i.uniform3iv(this.addr,t)}function Wm(i,t){i.uniform4iv(this.addr,t)}function Xm(i,t){i.uniform1uiv(this.addr,t)}function qm(i,t){i.uniform2uiv(this.addr,t)}function Ym(i,t){i.uniform3uiv(this.addr,t)}function Zm(i,t){i.uniform4uiv(this.addr,t)}function $m(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||_u,r[o])}function jm(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bu,r[o])}function Jm(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Su,r[o])}function Km(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Mu,r[o])}function Qm(i){switch(i){case 5126:return Um;case 35664:return Nm;case 35665:return Fm;case 35666:return zm;case 35674:return km;case 35675:return Om;case 35676:return Bm;case 5124:case 35670:return Hm;case 35667:case 35671:return Vm;case 35668:case 35672:return Gm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return qm;case 36295:return Ym;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Km}}var Pl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dm(e.type)}},Il=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qm(e.type)}},Ll=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Fa=/(\w+)(\])?(\[|\.)?/g;function Ih(i,t){i.seq.push(t),i.map[t.id]=t}function tg(i,t,e){let n=i.name,s=n.length;for(Fa.lastIndex=0;;){let r=Fa.exec(n),o=Fa.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ih(e,c===void 0?new Pl(a,i,t):new Il(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ll(a),Ih(e,u)),e=u}}}var Cs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);tg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Lh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var eg=37297,ng=0;function ig(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Dh=new ne;function sg(i){de._getMatrix(Dh,de.workingColorSpace,i);let t=`mat3( ${Dh.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Fo:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ig(i.getShaderSource(t),o)}else return s}function rg(i,t){let e=sg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function og(i,t){let e;switch(t){case Lf:e="Linear";break;case Df:e="Reinhard";break;case Uf:e="Cineon";break;case lc:e="ACESFilmic";break;case Ff:e="AgX";break;case zf:e="Neutral";break;case Nf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kr=new W;function ag(){de.getLuminanceCoefficients(Kr);let i=Kr.x.toFixed(4),t=Kr.y.toFixed(4),e=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function cg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function dr(i){return i!==""}function Nh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(i){return i.replace(ug,dg)}var fg=new Map;function dg(i,t){let e=Kt[t];if(e===void 0){let n=fg.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Dl(e)}var pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(i){return i.replace(pg,mg)}function mg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function gg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===su?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===oc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function xg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Is:case Ls:t="ENVMAP_TYPE_CUBE";break;case No:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ls:t="ENVMAP_MODE_REFRACTION";break}return t}function yg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ac:t="ENVMAP_BLENDING_MULTIPLY";break;case Pf:t="ENVMAP_BLENDING_MIX";break;case If:t="ENVMAP_BLENDING_ADD";break}return t}function _g(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Mg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=gg(e),c=xg(e),h=vg(e),u=yg(e),d=_g(e),m=lg(e),g=cg(r),x=s.createProgram(),p,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),f.length>0&&(f+=`
`)):(p=[kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),f=[kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Ci?og("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,rg("linearToOutputTexel",e.outputColorSpace),ag(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dr).join(`
`)),o=Dl(o),o=Nh(o,e),o=Fh(o,e),a=Dl(a),a=Nh(a,e),a=Fh(a,e),o=zh(o),a=zh(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=v+p+o,_=v+f+a,L=Lh(s,s.VERTEX_SHADER,y),S=Lh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,L),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x).trim(),E=s.getShaderInfoLog(L).trim(),U=s.getShaderInfoLog(S).trim(),w=!0,C=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(w=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,L,S);else{let F=Uh(s,L,"vertex"),z=Uh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+F+`
`+z)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(E===""||U==="")&&(C=!1);C&&(T.diagnostics={runnable:w,programLog:I,vertexShader:{log:E,prefix:p},fragmentShader:{log:U,prefix:f}})}s.deleteShader(L),s.deleteShader(S),R=new Cs(s,x),b=hg(s,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,eg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ng++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=S,this}var bg=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nl(t),e.set(t,n)),n}},Nl=class{constructor(t){this.id=bg++,this.code=t,this.usedTimes=0}};function Sg(i,t,e,n,s,r,o){let a=new gr,l=new Ul,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,M,T,I,E){let U=I.fog,w=E.geometry,C=b.isMeshStandardMaterial?I.environment:null,F=(b.isMeshStandardMaterial?e:t).get(b.envMap||C),z=F&&F.mapping===No?F.image.height:null,V=g[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let Q=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,Z=Q!==void 0?Q.length:0,j=0;w.morphAttributes.position!==void 0&&(j=1),w.morphAttributes.normal!==void 0&&(j=2),w.morphAttributes.color!==void 0&&(j=3);let tt,B,$,lt;if(V){let ce=qn[V];tt=ce.vertexShader,B=ce.fragmentShader}else tt=b.vertexShader,B=b.fragmentShader,l.update(b),$=l.getVertexShaderID(b),lt=l.getFragmentShaderID(b);let ot=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),gt=E.isInstancedMesh===!0,xt=E.isBatchedMesh===!0,Zt=!!b.map,Pt=!!b.matcap,qt=!!F,G=!!b.aoMap,pe=!!b.lightMap,Bt=!!b.bumpMap,Vt=!!b.normalMap,It=!!b.displacementMap,le=!!b.emissiveMap,Lt=!!b.metalnessMap,k=!!b.roughnessMap,P=b.anisotropy>0,J=b.clearcoat>0,ct=b.dispersion>0,ut=b.iridescence>0,at=b.sheen>0,kt=b.transmission>0,St=P&&!!b.anisotropyMap,wt=J&&!!b.clearcoatMap,ae=J&&!!b.clearcoatNormalMap,mt=J&&!!b.clearcoatRoughnessMap,Rt=ut&&!!b.iridescenceMap,Gt=ut&&!!b.iridescenceThicknessMap,Wt=at&&!!b.sheenColorMap,dt=at&&!!b.sheenRoughnessMap,$t=!!b.specularMap,Ot=!!b.specularColorMap,me=!!b.specularIntensityMap,X=kt&&!!b.transmissionMap,Et=kt&&!!b.thicknessMap,st=!!b.gradientMap,ht=!!b.alphaMap,Tt=b.alphaTest>0,_t=!!b.alphaHash,jt=!!b.extensions,ye=Ci;b.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ye=i.toneMapping);let we={shaderID:V,shaderType:b.type,shaderName:b.name,vertexShader:tt,fragmentShader:B,defines:b.defines,customVertexShaderID:$,customFragmentShaderID:lt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:xt,batchingColor:xt&&E._colorsTexture!==null,instancing:gt,instancingColor:gt&&E.instanceColor!==null,instancingMorph:gt&&E.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Hs,alphaToCoverage:!!b.alphaToCoverage,map:Zt,matcap:Pt,envMap:qt,envMapMode:qt&&F.mapping,envMapCubeUVHeight:z,aoMap:G,lightMap:pe,bumpMap:Bt,normalMap:Vt,displacementMap:d&&It,emissiveMap:le,normalMapObjectSpace:Vt&&b.normalMapType===Hf,normalMapTangentSpace:Vt&&b.normalMapType===gc,metalnessMap:Lt,roughnessMap:k,anisotropy:P,anisotropyMap:St,clearcoat:J,clearcoatMap:wt,clearcoatNormalMap:ae,clearcoatRoughnessMap:mt,dispersion:ct,iridescence:ut,iridescenceMap:Rt,iridescenceThicknessMap:Gt,sheen:at,sheenColorMap:Wt,sheenRoughnessMap:dt,specularMap:$t,specularColorMap:Ot,specularIntensityMap:me,transmission:kt,transmissionMap:X,thicknessMap:Et,gradientMap:st,opaque:b.transparent===!1&&b.blending===Ts&&b.alphaToCoverage===!1,alphaMap:ht,alphaTest:Tt,alphaHash:_t,combine:b.combine,mapUv:Zt&&x(b.map.channel),aoMapUv:G&&x(b.aoMap.channel),lightMapUv:pe&&x(b.lightMap.channel),bumpMapUv:Bt&&x(b.bumpMap.channel),normalMapUv:Vt&&x(b.normalMap.channel),displacementMapUv:It&&x(b.displacementMap.channel),emissiveMapUv:le&&x(b.emissiveMap.channel),metalnessMapUv:Lt&&x(b.metalnessMap.channel),roughnessMapUv:k&&x(b.roughnessMap.channel),anisotropyMapUv:St&&x(b.anisotropyMap.channel),clearcoatMapUv:wt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:dt&&x(b.sheenRoughnessMap.channel),specularMapUv:$t&&x(b.specularMap.channel),specularColorMapUv:Ot&&x(b.specularColorMap.channel),specularIntensityMapUv:me&&x(b.specularIntensityMap.channel),transmissionMapUv:X&&x(b.transmissionMap.channel),thicknessMapUv:Et&&x(b.thicknessMap.channel),alphaMapUv:ht&&x(b.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(Vt||P),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!w.attributes.uv&&(Zt||ht),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:vt,skinning:E.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:j,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:Zt&&b.map.isVideoTexture===!0&&de.getTransfer(b.map.colorSpace)===ge,decodeVideoTextureEmissive:le&&b.emissiveMap.isVideoTexture===!0&&de.getTransfer(b.emissiveMap.colorSpace)===ge,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Le,flipSided:b.side===tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:jt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&b.extensions.multiDraw===!0||xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function f(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let T in b.defines)M.push(T),M.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(v(M,b),y(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let M=g[b.type],T;if(M){let I=qn[M];T=dd.clone(I.uniforms)}else T=b.uniforms;return T}function L(b,M){let T;for(let I=0,E=h.length;I<E;I++){let U=h[I];if(U.cacheKey===M){T=U,++T.usedTimes;break}}return T===void 0&&(T=new Mg(i,M,b,r),h.push(T)),T}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:_,acquireProgram:L,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:R}}function Eg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Oh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,m,g,x,p){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=p),t++,f}function a(u,d,m,g,x,p){let f=o(u,d,m,g,x,p);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):e.push(f)}function l(u,d,m,g,x,p){let f=o(u,d,m,g,x,p);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||wg),n.length>1&&n.sort(d||Oh),s.length>1&&s.sort(d||Oh)}function h(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Tg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Bh,i.set(n,[o])):s>=r.length?(o=new Bh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ag(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Nt};break;case"SpotLight":e={position:new W,direction:new W,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Rg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Cg=0;function Pg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ig(i){let t=new Ag,e=Rg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let s=new W,r=new re,o=new re;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,g=0,x=0,p=0,f=0,v=0,y=0,_=0,L=0,S=0,A=0;c.sort(Pg);for(let b=0,M=c.length;b<M;b++){let T=c[b],I=T.color,E=T.intensity,U=T.distance,w=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=I.r*E,u+=I.g*E,d+=I.b*E;else if(T.isLightProbe){for(let C=0;C<9;C++)n.probe[C].addScaledVector(T.sh.coefficients[C],E);A++}else if(T.isDirectionalLight){let C=t.get(T);if(C.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let F=T.shadow,z=e.get(T);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=w,n.directionalShadowMatrix[m]=T.shadow.matrix,v++}n.directional[m]=C,m++}else if(T.isSpotLight){let C=t.get(T);C.position.setFromMatrixPosition(T.matrixWorld),C.color.copy(I).multiplyScalar(E),C.distance=U,C.coneCos=Math.cos(T.angle),C.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),C.decay=T.decay,n.spot[x]=C;let F=T.shadow;if(T.map&&(n.spotLightMap[L]=T.map,L++,F.updateMatrices(T),T.castShadow&&S++),n.spotLightMatrix[x]=F.matrix,T.castShadow){let z=e.get(T);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=w,_++}x++}else if(T.isRectAreaLight){let C=t.get(T);C.color.copy(I).multiplyScalar(E),C.halfWidth.set(T.width*.5,0,0),C.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=C,p++}else if(T.isPointLight){let C=t.get(T);if(C.color.copy(T.color).multiplyScalar(T.intensity),C.distance=T.distance,C.decay=T.decay,T.castShadow){let F=T.shadow,z=e.get(T);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,z.shadowCameraNear=F.camera.near,z.shadowCameraFar=F.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=w,n.pointShadowMatrix[g]=T.shadow.matrix,y++}n.point[g]=C,g++}else if(T.isHemisphereLight){let C=t.get(T);C.skyColor.copy(T.color).multiplyScalar(E),C.groundColor.copy(T.groundColor).multiplyScalar(E),n.hemi[f]=C,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==m||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==f||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==L||R.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+L-S,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,R.directionalLength=m,R.pointLength=g,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=f,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=L,R.numLightProbes=A,n.version=Cg++)}function l(c,h){let u=0,d=0,m=0,g=0,x=0,p=h.matrixWorldInverse;for(let f=0,v=c.length;f<v;f++){let y=c[f];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(y.isSpotLight){let _=n.spot[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function Hh(i){let t=new Ig(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Lg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Hh(i),t.set(s,[a])):r>=o.length?(a=new Hh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fl=class extends kn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zl=class extends kn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ug=`uniform sampler2D shadow_pass;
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
}`;function Ng(i,t,e){let n=new xr,s=new Qt,r=new Qt,o=new _e,a=new Fl({depthPacking:Bf}),l=new zl,c={},h=e.maxTextureSize,u={[Pi]:tn,[tn]:Pi,[Le]:Le},d=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:Dg,fragmentShader:Ug}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new oe;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new se(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=su;let f=this.type;this.render=function(S,A,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ri),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let E=f!==ai&&this.type===ai,U=f===ai&&this.type!==ai;for(let w=0,C=S.length;w<C;w++){let F=S[w],z=F.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let V=z.getFrameExtents();if(s.multiply(V),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,z.mapSize.y=r.y)),z.map===null||E===!0||U===!0){let Z=this.type!==ai?{minFilter:bn,magFilter:bn}:{};z.map!==null&&z.map.dispose(),z.map=new zn(s.x,s.y,Z),z.map.texture.name=F.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let Q=z.getViewportCount();for(let Z=0;Z<Q;Z++){let j=z.getViewport(Z);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),I.viewport(o),z.updateMatrices(F,Z),n=z.getFrustum(),_(A,R,z.camera,F,this.type)}z.isPointLightShadow!==!0&&this.type===ai&&v(z,R),z.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(b,M,T)};function v(S,A){let R=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new zn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,R,d,x,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,R,m,x,null)}function y(S,A,R,b){let M=null,T=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)M=T;else if(M=R.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let I=M.uuid,E=A.uuid,U=c[I];U===void 0&&(U={},c[I]=U);let w=U[E];w===void 0&&(w=M.clone(),U[E]=w,A.addEventListener("dispose",L)),M=w}if(M.visible=A.visible,M.wireframe=A.wireframe,b===ai?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=i.properties.get(M);I.light=R}return M}function _(S,A,R,b,M){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===ai)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let E=t.update(S),U=S.material;if(Array.isArray(U)){let w=E.groups;for(let C=0,F=w.length;C<F;C++){let z=w[C],V=U[z.materialIndex];if(V&&V.visible){let Q=y(S,V,b,M);S.onBeforeShadow(i,S,A,R,E,Q,z),i.renderBufferDirect(R,null,E,Q,S,z),S.onAfterShadow(i,S,A,R,E,Q,z)}}}else if(U.visible){let w=y(S,U,b,M);S.onBeforeShadow(i,S,A,R,E,w,null),i.renderBufferDirect(R,null,E,w,S,null),S.onAfterShadow(i,S,A,R,E,w,null)}}let I=S.children;for(let E=0,U=I.length;E<U;E++)_(I[E],A,R,b,M)}function L(S){S.target.removeEventListener("dispose",L);for(let R in c){let b=c[R],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Fg={[Ha]:Va,[Ga]:qa,[Wa]:Ya,[Ps]:Xa,[Va]:Ha,[qa]:Ga,[Ya]:Wa,[Xa]:Ps};function zg(i,t){function e(){let X=!1,Et=new _e,st=null,ht=new _e(0,0,0,0);return{setMask:function(Tt){st!==Tt&&!X&&(i.colorMask(Tt,Tt,Tt,Tt),st=Tt)},setLocked:function(Tt){X=Tt},setClear:function(Tt,_t,jt,ye,we){we===!0&&(Tt*=ye,_t*=ye,jt*=ye),Et.set(Tt,_t,jt,ye),ht.equals(Et)===!1&&(i.clearColor(Tt,_t,jt,ye),ht.copy(Et))},reset:function(){X=!1,st=null,ht.set(-1,0,0,0)}}}function n(){let X=!1,Et=!1,st=null,ht=null,Tt=null;return{setReversed:function(_t){if(Et!==_t){let jt=t.get("EXT_clip_control");Et?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);let ye=Tt;Tt=null,this.setClear(ye)}Et=_t},getReversed:function(){return Et},setTest:function(_t){_t?ot(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(_t){st!==_t&&!X&&(i.depthMask(_t),st=_t)},setFunc:function(_t){if(Et&&(_t=Fg[_t]),ht!==_t){switch(_t){case Ha:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Ga:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=_t}},setLocked:function(_t){X=_t},setClear:function(_t){Tt!==_t&&(Et&&(_t=1-_t),i.clearDepth(_t),Tt=_t)},reset:function(){X=!1,st=null,ht=null,Tt=null,Et=!1}}}function s(){let X=!1,Et=null,st=null,ht=null,Tt=null,_t=null,jt=null,ye=null,we=null;return{setTest:function(ce){X||(ce?ot(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(ce){Et!==ce&&!X&&(i.stencilMask(ce),Et=ce)},setFunc:function(ce,fn,je){(st!==ce||ht!==fn||Tt!==je)&&(i.stencilFunc(ce,fn,je),st=ce,ht=fn,Tt=je)},setOp:function(ce,fn,je){(_t!==ce||jt!==fn||ye!==je)&&(i.stencilOp(ce,fn,je),_t=ce,jt=fn,ye=je)},setLocked:function(ce){X=ce},setClear:function(ce){we!==ce&&(i.clearStencil(ce),we=ce)},reset:function(){X=!1,Et=null,st=null,ht=null,Tt=null,_t=null,jt=null,ye=null,we=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,m=[],g=null,x=!1,p=null,f=null,v=null,y=null,_=null,L=null,S=null,A=new Nt(0,0,0),R=0,b=!1,M=null,T=null,I=null,E=null,U=null,w=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,F=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),C=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),C=F>=2);let V=null,Q={},Z=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),tt=new _e().fromArray(Z),B=new _e().fromArray(j);function $(X,Et,st,ht){let Tt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(X,_t),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<st;jt++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(Et+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return _t}let lt={};lt[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),lt[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),lt[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(Ps),Bt(!1),Vt(Wc),ot(i.CULL_FACE),G(Ri);function ot(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function vt(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function gt(X,Et){return u[X]!==Et?(i.bindFramebuffer(X,Et),u[X]=Et,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Et),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function xt(X,Et){let st=m,ht=!1;if(X){st=d.get(Et),st===void 0&&(st=[],d.set(Et,st));let Tt=X.textures;if(st.length!==Tt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,jt=Tt.length;_t<jt;_t++)st[_t]=i.COLOR_ATTACHMENT0+_t;st.length=Tt.length,ht=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ht=!0);ht&&i.drawBuffers(st)}function Zt(X){return g!==X?(i.useProgram(X),g=X,!0):!1}let Pt={[ji]:i.FUNC_ADD,[df]:i.FUNC_SUBTRACT,[pf]:i.FUNC_REVERSE_SUBTRACT};Pt[mf]=i.MIN,Pt[gf]=i.MAX;let qt={[xf]:i.ZERO,[vf]:i.ONE,[yf]:i.SRC_COLOR,[Oa]:i.SRC_ALPHA,[wf]:i.SRC_ALPHA_SATURATE,[Sf]:i.DST_COLOR,[Mf]:i.DST_ALPHA,[_f]:i.ONE_MINUS_SRC_COLOR,[Ba]:i.ONE_MINUS_SRC_ALPHA,[Ef]:i.ONE_MINUS_DST_COLOR,[bf]:i.ONE_MINUS_DST_ALPHA,[Tf]:i.CONSTANT_COLOR,[Af]:i.ONE_MINUS_CONSTANT_COLOR,[Rf]:i.CONSTANT_ALPHA,[Cf]:i.ONE_MINUS_CONSTANT_ALPHA};function G(X,Et,st,ht,Tt,_t,jt,ye,we,ce){if(X===Ri){x===!0&&(vt(i.BLEND),x=!1);return}if(x===!1&&(ot(i.BLEND),x=!0),X!==ff){if(X!==p||ce!==b){if((f!==ji||_!==ji)&&(i.blendEquation(i.FUNC_ADD),f=ji,_=ji),ce)switch(X){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fo:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}v=null,y=null,L=null,S=null,A.set(0,0,0),R=0,p=X,b=ce}return}Tt=Tt||Et,_t=_t||st,jt=jt||ht,(Et!==f||Tt!==_)&&(i.blendEquationSeparate(Pt[Et],Pt[Tt]),f=Et,_=Tt),(st!==v||ht!==y||_t!==L||jt!==S)&&(i.blendFuncSeparate(qt[st],qt[ht],qt[_t],qt[jt]),v=st,y=ht,L=_t,S=jt),(ye.equals(A)===!1||we!==R)&&(i.blendColor(ye.r,ye.g,ye.b,we),A.copy(ye),R=we),p=X,b=!1}function pe(X,Et){X.side===Le?vt(i.CULL_FACE):ot(i.CULL_FACE);let st=X.side===tn;Et&&(st=!st),Bt(st),X.blending===Ts&&X.transparent===!1?G(Ri):G(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let ht=X.stencilWrite;a.setTest(ht),ht&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),le(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(X){M!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),M=X)}function Vt(X){X!==hf?(ot(i.CULL_FACE),X!==T&&(X===Wc?i.cullFace(i.BACK):X===uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),T=X}function It(X){X!==I&&(C&&i.lineWidth(X),I=X)}function le(X,Et,st){X?(ot(i.POLYGON_OFFSET_FILL),(E!==Et||U!==st)&&(i.polygonOffset(Et,st),E=Et,U=st)):vt(i.POLYGON_OFFSET_FILL)}function Lt(X){X?ot(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function k(X){X===void 0&&(X=i.TEXTURE0+w-1),V!==X&&(i.activeTexture(X),V=X)}function P(X,Et,st){st===void 0&&(V===null?st=i.TEXTURE0+w-1:st=V);let ht=Q[st];ht===void 0&&(ht={type:void 0,texture:void 0},Q[st]=ht),(ht.type!==X||ht.texture!==Et)&&(V!==st&&(i.activeTexture(st),V=st),i.bindTexture(X,Et||lt[X]),ht.type=X,ht.texture=Et)}function J(){let X=Q[V];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ut(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function at(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function kt(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ae(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Rt(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Wt(X){tt.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),tt.copy(X))}function dt(X){B.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),B.copy(X))}function $t(X,Et){let st=c.get(Et);st===void 0&&(st=new WeakMap,c.set(Et,st));let ht=st.get(X);ht===void 0&&(ht=i.getUniformBlockIndex(Et,X.name),st.set(X,ht))}function Ot(X,Et){let ht=c.get(Et).get(X);l.get(Et)!==ht&&(i.uniformBlockBinding(Et,ht,X.__bindingPointIndex),l.set(Et,ht))}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},V=null,Q={},u={},d=new WeakMap,m=[],g=null,x=!1,p=null,f=null,v=null,y=null,_=null,L=null,S=null,A=new Nt(0,0,0),R=0,b=!1,M=null,T=null,I=null,E=null,U=null,tt.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:vt,bindFramebuffer:gt,drawBuffers:xt,useProgram:Zt,setBlending:G,setMaterial:pe,setFlipSided:Bt,setCullFace:Vt,setLineWidth:It,setPolygonOffset:le,setScissorTest:Lt,activeTexture:k,bindTexture:P,unbindTexture:J,compressedTexImage2D:ct,compressedTexImage3D:ut,texImage2D:Rt,texImage3D:Gt,updateUBOMapping:$t,uniformBlockBinding:Ot,texStorage2D:ae,texStorage3D:mt,texSubImage2D:at,texSubImage3D:kt,compressedTexSubImage2D:St,compressedTexSubImage3D:wt,scissor:Wt,viewport:dt,reset:me}}function Vh(i,t,e,n){let s=kg(n);switch(e){case cu:return i*t;case uu:return i*t;case fu:return i*t*2;case fc:return i*t/s.components*s.byteLength;case dc:return i*t/s.components*s.byteLength;case du:return i*t*2/s.components*s.byteLength;case pc:return i*t*2/s.components*s.byteLength;case hu:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case mc:return i*t*4/s.components*s.byteLength;case ao:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:case tl:return Math.max(i,16)*Math.max(t,8)/4;case Ja:case Qa:return Math.max(i,8)*Math.max(t,8)/2;case el:case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case uo:case vl:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pu:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ml:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kg(i){switch(i){case fi:case ou:return{byteLength:1,components:1};case mr:case au:case os:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case ts:case cc:case Zn:return{byteLength:4,components:1};case lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Og(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,P){return m?new OffscreenCanvas(k,P):go("canvas")}function x(k,P,J){let ct=1,ut=Lt(k);if((ut.width>J||ut.height>J)&&(ct=J/Math.max(ut.width,ut.height)),ct<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let at=Math.floor(ct*ut.width),kt=Math.floor(ct*ut.height);u===void 0&&(u=g(at,kt));let St=P?g(at,kt):u;return St.width=at,St.height=kt,St.getContext("2d").drawImage(k,0,0,at,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+at+"x"+kt+")."),St}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),k;return k}function p(k){return k.generateMipmaps}function f(k){i.generateMipmap(k)}function v(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(k,P,J,ct,ut=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let at=P;if(P===i.RED&&(J===i.FLOAT&&(at=i.R32F),J===i.HALF_FLOAT&&(at=i.R16F),J===i.UNSIGNED_BYTE&&(at=i.R8)),P===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(at=i.R8UI),J===i.UNSIGNED_SHORT&&(at=i.R16UI),J===i.UNSIGNED_INT&&(at=i.R32UI),J===i.BYTE&&(at=i.R8I),J===i.SHORT&&(at=i.R16I),J===i.INT&&(at=i.R32I)),P===i.RG&&(J===i.FLOAT&&(at=i.RG32F),J===i.HALF_FLOAT&&(at=i.RG16F),J===i.UNSIGNED_BYTE&&(at=i.RG8)),P===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(at=i.RG8UI),J===i.UNSIGNED_SHORT&&(at=i.RG16UI),J===i.UNSIGNED_INT&&(at=i.RG32UI),J===i.BYTE&&(at=i.RG8I),J===i.SHORT&&(at=i.RG16I),J===i.INT&&(at=i.RG32I)),P===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(at=i.RGB8UI),J===i.UNSIGNED_SHORT&&(at=i.RGB16UI),J===i.UNSIGNED_INT&&(at=i.RGB32UI),J===i.BYTE&&(at=i.RGB8I),J===i.SHORT&&(at=i.RGB16I),J===i.INT&&(at=i.RGB32I)),P===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),J===i.UNSIGNED_INT&&(at=i.RGBA32UI),J===i.BYTE&&(at=i.RGBA8I),J===i.SHORT&&(at=i.RGBA16I),J===i.INT&&(at=i.RGBA32I)),P===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),P===i.RGBA){let kt=ut?Fo:de.getTransfer(ct);J===i.FLOAT&&(at=i.RGBA32F),J===i.HALF_FLOAT&&(at=i.RGBA16F),J===i.UNSIGNED_BYTE&&(at=kt===ge?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function _(k,P){let J;return k?P===null||P===ts||P===Ds?J=i.DEPTH24_STENCIL8:P===Zn?J=i.DEPTH32F_STENCIL8:P===mr&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ts||P===Ds?J=i.DEPTH_COMPONENT24:P===Zn?J=i.DEPTH_COMPONENT32F:P===mr&&(J=i.DEPTH_COMPONENT16),J}function L(k,P){return p(k)===!0||k.isFramebufferTexture&&k.minFilter!==bn&&k.minFilter!==Yn?Math.log2(Math.max(P.width,P.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?P.mipmaps.length:1}function S(k){let P=k.target;P.removeEventListener("dispose",S),R(P),P.isVideoTexture&&h.delete(P)}function A(k){let P=k.target;P.removeEventListener("dispose",A),M(P)}function R(k){let P=n.get(k);if(P.__webglInit===void 0)return;let J=k.source,ct=d.get(J);if(ct){let ut=ct[P.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&b(k),Object.keys(ct).length===0&&d.delete(J)}n.remove(k)}function b(k){let P=n.get(k);i.deleteTexture(P.__webglTexture);let J=k.source,ct=d.get(J);delete ct[P.__cacheKey],o.memory.textures--}function M(k){let P=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(P.__webglFramebuffer[ct]))for(let ut=0;ut<P.__webglFramebuffer[ct].length;ut++)i.deleteFramebuffer(P.__webglFramebuffer[ct][ut]);else i.deleteFramebuffer(P.__webglFramebuffer[ct]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[ct])}else{if(Array.isArray(P.__webglFramebuffer))for(let ct=0;ct<P.__webglFramebuffer.length;ct++)i.deleteFramebuffer(P.__webglFramebuffer[ct]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ct=0;ct<P.__webglColorRenderbuffer.length;ct++)P.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[ct]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let J=k.textures;for(let ct=0,ut=J.length;ct<ut;ct++){let at=n.get(J[ct]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(J[ct])}n.remove(k)}let T=0;function I(){T=0}function E(){let k=T;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),T+=1,k}function U(k){let P=[];return P.push(k.wrapS),P.push(k.wrapT),P.push(k.wrapR||0),P.push(k.magFilter),P.push(k.minFilter),P.push(k.anisotropy),P.push(k.internalFormat),P.push(k.format),P.push(k.type),P.push(k.generateMipmaps),P.push(k.premultiplyAlpha),P.push(k.flipY),P.push(k.unpackAlignment),P.push(k.colorSpace),P.join()}function w(k,P){let J=n.get(k);if(k.isVideoTexture&&It(k),k.isRenderTargetTexture===!1&&k.version>0&&J.__version!==k.version){let ct=k.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(J,k,P);return}}e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+P)}function C(k,P){let J=n.get(k);if(k.version>0&&J.__version!==k.version){B(J,k,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+P)}function F(k,P){let J=n.get(k);if(k.version>0&&J.__version!==k.version){B(J,k,P);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+P)}function z(k,P){let J=n.get(k);if(k.version>0&&J.__version!==k.version){$(J,k,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+P)}let V={[Qi]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},Q={[bn]:i.NEAREST,[kf]:i.NEAREST_MIPMAP_NEAREST,[Lr]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[aa]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},Z={[Vf]:i.NEVER,[Zf]:i.ALWAYS,[Gf]:i.LESS,[mu]:i.LEQUAL,[Wf]:i.EQUAL,[Yf]:i.GEQUAL,[Xf]:i.GREATER,[qf]:i.NOTEQUAL};function j(k,P){if(P.type===Zn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Yn||P.magFilter===aa||P.magFilter===Lr||P.magFilter===ci||P.minFilter===Yn||P.minFilter===aa||P.minFilter===Lr||P.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,V[P.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,V[P.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,V[P.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Q[P.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Q[P.minFilter]),P.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,Z[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===bn||P.minFilter!==Lr&&P.minFilter!==ci||P.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function tt(k,P){let J=!1;k.__webglInit===void 0&&(k.__webglInit=!0,P.addEventListener("dispose",S));let ct=P.source,ut=d.get(ct);ut===void 0&&(ut={},d.set(ct,ut));let at=U(P);if(at!==k.__cacheKey){ut[at]===void 0&&(ut[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ut[at].usedTimes++;let kt=ut[k.__cacheKey];kt!==void 0&&(ut[k.__cacheKey].usedTimes--,kt.usedTimes===0&&b(P)),k.__cacheKey=at,k.__webglTexture=ut[at].texture}return J}function B(k,P,J){let ct=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(ct=i.TEXTURE_3D);let ut=tt(k,P),at=P.source;e.bindTexture(ct,k.__webglTexture,i.TEXTURE0+J);let kt=n.get(at);if(at.version!==kt.__version||ut===!0){e.activeTexture(i.TEXTURE0+J);let St=de.getPrimaries(de.workingColorSpace),wt=P.colorSpace===Ai?null:de.getPrimaries(P.colorSpace),ae=P.colorSpace===Ai||St===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let mt=x(P.image,!1,s.maxTextureSize);mt=le(P,mt);let Rt=r.convert(P.format,P.colorSpace),Gt=r.convert(P.type),Wt=y(P.internalFormat,Rt,Gt,P.colorSpace,P.isVideoTexture);j(ct,P);let dt,$t=P.mipmaps,Ot=P.isVideoTexture!==!0,me=kt.__version===void 0||ut===!0,X=at.dataReady,Et=L(P,mt);if(P.isDepthTexture)Wt=_(P.format===Us,P.type),me&&(Ot?e.texStorage2D(i.TEXTURE_2D,1,Wt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,Wt,mt.width,mt.height,0,Rt,Gt,null));else if(P.isDataTexture)if($t.length>0){Ot&&me&&e.texStorage2D(i.TEXTURE_2D,Et,Wt,$t[0].width,$t[0].height);for(let st=0,ht=$t.length;st<ht;st++)dt=$t[st],Ot?X&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,dt.width,dt.height,Rt,Gt,dt.data):e.texImage2D(i.TEXTURE_2D,st,Wt,dt.width,dt.height,0,Rt,Gt,dt.data);P.generateMipmaps=!1}else Ot?(me&&e.texStorage2D(i.TEXTURE_2D,Et,Wt,mt.width,mt.height),X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt.width,mt.height,Rt,Gt,mt.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,mt.width,mt.height,0,Rt,Gt,mt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Ot&&me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Wt,$t[0].width,$t[0].height,mt.depth);for(let st=0,ht=$t.length;st<ht;st++)if(dt=$t[st],P.format!==Fn)if(Rt!==null)if(Ot){if(X)if(P.layerUpdates.size>0){let Tt=Vh(dt.width,dt.height,P.format,P.type);for(let _t of P.layerUpdates){let jt=dt.data.subarray(_t*Tt/dt.data.BYTES_PER_ELEMENT,(_t+1)*Tt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,_t,dt.width,dt.height,1,Rt,jt)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,mt.depth,Rt,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,Wt,dt.width,dt.height,mt.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?X&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,mt.depth,Rt,Gt,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,Wt,dt.width,dt.height,mt.depth,0,Rt,Gt,dt.data)}else{Ot&&me&&e.texStorage2D(i.TEXTURE_2D,Et,Wt,$t[0].width,$t[0].height);for(let st=0,ht=$t.length;st<ht;st++)dt=$t[st],P.format!==Fn?Rt!==null?Ot?X&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,dt.width,dt.height,Rt,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,st,Wt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?X&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,dt.width,dt.height,Rt,Gt,dt.data):e.texImage2D(i.TEXTURE_2D,st,Wt,dt.width,dt.height,0,Rt,Gt,dt.data)}else if(P.isDataArrayTexture)if(Ot){if(me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Wt,mt.width,mt.height,mt.depth),X)if(P.layerUpdates.size>0){let st=Vh(mt.width,mt.height,P.format,P.type);for(let ht of P.layerUpdates){let Tt=mt.data.subarray(ht*st/mt.data.BYTES_PER_ELEMENT,(ht+1)*st/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,mt.width,mt.height,1,Rt,Gt,Tt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Rt,Gt,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,mt.width,mt.height,mt.depth,0,Rt,Gt,mt.data);else if(P.isData3DTexture)Ot?(me&&e.texStorage3D(i.TEXTURE_3D,Et,Wt,mt.width,mt.height,mt.depth),X&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Rt,Gt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,mt.width,mt.height,mt.depth,0,Rt,Gt,mt.data);else if(P.isFramebufferTexture){if(me)if(Ot)e.texStorage2D(i.TEXTURE_2D,Et,Wt,mt.width,mt.height);else{let st=mt.width,ht=mt.height;for(let Tt=0;Tt<Et;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Wt,st,ht,0,Rt,Gt,null),st>>=1,ht>>=1}}else if($t.length>0){if(Ot&&me){let st=Lt($t[0]);e.texStorage2D(i.TEXTURE_2D,Et,Wt,st.width,st.height)}for(let st=0,ht=$t.length;st<ht;st++)dt=$t[st],Ot?X&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Rt,Gt,dt):e.texImage2D(i.TEXTURE_2D,st,Wt,Rt,Gt,dt);P.generateMipmaps=!1}else if(Ot){if(me){let st=Lt(mt);e.texStorage2D(i.TEXTURE_2D,Et,Wt,st.width,st.height)}X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Gt,mt)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Rt,Gt,mt);p(P)&&f(ct),kt.__version=at.version,P.onUpdate&&P.onUpdate(P)}k.__version=P.version}function $(k,P,J){if(P.image.length!==6)return;let ct=tt(k,P),ut=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+J);let at=n.get(ut);if(ut.version!==at.__version||ct===!0){e.activeTexture(i.TEXTURE0+J);let kt=de.getPrimaries(de.workingColorSpace),St=P.colorSpace===Ai?null:de.getPrimaries(P.colorSpace),wt=P.colorSpace===Ai||kt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let ae=P.isCompressedTexture||P.image[0].isCompressedTexture,mt=P.image[0]&&P.image[0].isDataTexture,Rt=[];for(let ht=0;ht<6;ht++)!ae&&!mt?Rt[ht]=x(P.image[ht],!0,s.maxCubemapSize):Rt[ht]=mt?P.image[ht].image:P.image[ht],Rt[ht]=le(P,Rt[ht]);let Gt=Rt[0],Wt=r.convert(P.format,P.colorSpace),dt=r.convert(P.type),$t=y(P.internalFormat,Wt,dt,P.colorSpace),Ot=P.isVideoTexture!==!0,me=at.__version===void 0||ct===!0,X=ut.dataReady,Et=L(P,Gt);j(i.TEXTURE_CUBE_MAP,P);let st;if(ae){Ot&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,$t,Gt.width,Gt.height);for(let ht=0;ht<6;ht++){st=Rt[ht].mipmaps;for(let Tt=0;Tt<st.length;Tt++){let _t=st[Tt];P.format!==Fn?Wt!==null?Ot?X&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt,0,0,_t.width,_t.height,Wt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt,$t,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt,0,0,_t.width,_t.height,Wt,dt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt,$t,_t.width,_t.height,0,Wt,dt,_t.data)}}}else{if(st=P.mipmaps,Ot&&me){st.length>0&&Et++;let ht=Lt(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,$t,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(mt){Ot?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Rt[ht].width,Rt[ht].height,Wt,dt,Rt[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,$t,Rt[ht].width,Rt[ht].height,0,Wt,dt,Rt[ht].data);for(let Tt=0;Tt<st.length;Tt++){let jt=st[Tt].image[ht].image;Ot?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt+1,0,0,jt.width,jt.height,Wt,dt,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt+1,$t,jt.width,jt.height,0,Wt,dt,jt.data)}}else{Ot?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Wt,dt,Rt[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,$t,Wt,dt,Rt[ht]);for(let Tt=0;Tt<st.length;Tt++){let _t=st[Tt];Ot?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt+1,0,0,Wt,dt,_t.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt+1,$t,Wt,dt,_t.image[ht])}}}p(P)&&f(i.TEXTURE_CUBE_MAP),at.__version=ut.version,P.onUpdate&&P.onUpdate(P)}k.__version=P.version}function lt(k,P,J,ct,ut,at){let kt=r.convert(J.format,J.colorSpace),St=r.convert(J.type),wt=y(J.internalFormat,kt,St,J.colorSpace),ae=n.get(P),mt=n.get(J);if(mt.__renderTarget=P,!ae.__hasExternalTextures){let Rt=Math.max(1,P.width>>at),Gt=Math.max(1,P.height>>at);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,at,wt,Rt,Gt,P.depth,0,kt,St,null):e.texImage2D(ut,at,wt,Rt,Gt,0,kt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),Vt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,ut,mt.__webglTexture,0,Bt(P)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,ut,mt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(k,P,J){if(i.bindRenderbuffer(i.RENDERBUFFER,k),P.depthBuffer){let ct=P.depthTexture,ut=ct&&ct.isDepthTexture?ct.type:null,at=_(P.stencilBuffer,ut),kt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=Bt(P);Vt(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,at,P.width,P.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,at,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,at,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,k)}else{let ct=P.textures;for(let ut=0;ut<ct.length;ut++){let at=ct[ut],kt=r.convert(at.format,at.colorSpace),St=r.convert(at.type),wt=y(at.internalFormat,kt,St,at.colorSpace),ae=Bt(P);J&&Vt(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,wt,P.width,P.height):Vt(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,wt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,wt,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(k,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ct=n.get(P.depthTexture);ct.__renderTarget=P,(!ct.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),w(P.depthTexture,0);let ut=ct.__webglTexture,at=Bt(P);if(P.depthTexture.format===As)Vt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(P.depthTexture.format===Us)Vt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function gt(k){let P=n.get(k),J=k.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==k.depthTexture){let ct=k.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),ct){let ut=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,ct.removeEventListener("dispose",ut)};ct.addEventListener("dispose",ut),P.__depthDisposeCallback=ut}P.__boundDepthTexture=ct}if(k.depthTexture&&!P.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");vt(P.__webglFramebuffer,k)}else if(J){P.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[ct]),P.__webglDepthbuffer[ct]===void 0)P.__webglDepthbuffer[ct]=i.createRenderbuffer(),ot(P.__webglDepthbuffer[ct],k,!1);else{let ut=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=P.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,at)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),ot(P.__webglDepthbuffer,k,!1);else{let ct=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(k,P,J){let ct=n.get(k);P!==void 0&&lt(ct.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&gt(k)}function Zt(k){let P=k.texture,J=n.get(k),ct=n.get(P);k.addEventListener("dispose",A);let ut=k.textures,at=k.isWebGLCubeRenderTarget===!0,kt=ut.length>1;if(kt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=P.version,o.memory.textures++),at){J.__webglFramebuffer=[];for(let St=0;St<6;St++)if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer[St]=[];for(let wt=0;wt<P.mipmaps.length;wt++)J.__webglFramebuffer[St][wt]=i.createFramebuffer()}else J.__webglFramebuffer[St]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer=[];for(let St=0;St<P.mipmaps.length;St++)J.__webglFramebuffer[St]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(kt)for(let St=0,wt=ut.length;St<wt;St++){let ae=n.get(ut[St]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&Vt(k)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let St=0;St<ut.length;St++){let wt=ut[St];J.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[St]);let ae=r.convert(wt.format,wt.colorSpace),mt=r.convert(wt.type),Rt=y(wt.internalFormat,ae,mt,wt.colorSpace,k.isXRRenderTarget===!0),Gt=Bt(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Rt,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,J.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(J.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),j(i.TEXTURE_CUBE_MAP,P);for(let St=0;St<6;St++)if(P.mipmaps&&P.mipmaps.length>0)for(let wt=0;wt<P.mipmaps.length;wt++)lt(J.__webglFramebuffer[St][wt],k,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,wt);else lt(J.__webglFramebuffer[St],k,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);p(P)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let St=0,wt=ut.length;St<wt;St++){let ae=ut[St],mt=n.get(ae);e.bindTexture(i.TEXTURE_2D,mt.__webglTexture),j(i.TEXTURE_2D,ae),lt(J.__webglFramebuffer,k,ae,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),p(ae)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(St=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,ct.__webglTexture),j(St,P),P.mipmaps&&P.mipmaps.length>0)for(let wt=0;wt<P.mipmaps.length;wt++)lt(J.__webglFramebuffer[wt],k,P,i.COLOR_ATTACHMENT0,St,wt);else lt(J.__webglFramebuffer,k,P,i.COLOR_ATTACHMENT0,St,0);p(P)&&f(St),e.unbindTexture()}k.depthBuffer&&gt(k)}function Pt(k){let P=k.textures;for(let J=0,ct=P.length;J<ct;J++){let ut=P[J];if(p(ut)){let at=v(k),kt=n.get(ut).__webglTexture;e.bindTexture(at,kt),f(at),e.unbindTexture()}}}let qt=[],G=[];function pe(k){if(k.samples>0){if(Vt(k)===!1){let P=k.textures,J=k.width,ct=k.height,ut=i.COLOR_BUFFER_BIT,at=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(k),St=P.length>1;if(St)for(let wt=0;wt<P.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let wt=0;wt<P.length;wt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[wt]);let ae=n.get(P[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,J,ct,0,0,J,ct,ut,i.NEAREST),l===!0&&(qt.length=0,G.length=0,qt.push(i.COLOR_ATTACHMENT0+wt),k.depthBuffer&&k.resolveDepthBuffer===!1&&(qt.push(at),G.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let wt=0;wt<P.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[wt]);let ae=n.get(P[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,ae,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let P=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Bt(k){return Math.min(s.maxSamples,k.samples)}function Vt(k){let P=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function It(k){let P=o.render.frame;h.get(k)!==P&&(h.set(k,P),k.update())}function le(k,P){let J=k.colorSpace,ct=k.format,ut=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||J!==Hs&&J!==Ai&&(de.getTransfer(J)===ge?(ct!==Fn||ut!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),P}function Lt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=I,this.setTexture2D=w,this.setTexture2DArray=C,this.setTexture3D=F,this.setTextureCube=z,this.rebindTextures=xt,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=Vt}function Bg(i,t){function e(n,s=Ai){let r,o=de.getTransfer(s);if(n===fi)return i.UNSIGNED_BYTE;if(n===hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return i.BYTE;if(n===au)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===cc)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===os)return i.HALF_FLOAT;if(n===cu)return i.ALPHA;if(n===hu)return i.RGB;if(n===Fn)return i.RGBA;if(n===uu)return i.LUMINANCE;if(n===fu)return i.LUMINANCE_ALPHA;if(n===As)return i.DEPTH_COMPONENT;if(n===Us)return i.DEPTH_STENCIL;if(n===fc)return i.RED;if(n===dc)return i.RED_INTEGER;if(n===du)return i.RG;if(n===pc)return i.RG_INTEGER;if(n===mc)return i.RGBA_INTEGER;if(n===ao||n===lo||n===co||n===ho)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ja||n===Ka||n===Qa||n===tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===nl)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===il)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ll)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ml)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uo||n===vl||n===yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===uo)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pu||n===_l||n===Ml||n===bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var kl=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},cn=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hg={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),f=this._getHandJoint(c,x);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gg=`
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

}`,Ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new gn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Tn({vertexShader:Vg,fragmentShader:Gg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bl=class extends Ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null,x=new Ol,p=e.getContextAttributes(),f=null,v=null,y=[],_=[],L=new Qt,S=null,A=new ln;A.viewport=new _e;let R=new ln;R.viewport=new _e;let b=[A,R],M=new kl,T=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let $=y[B];return $===void 0&&($=new pr,y[B]=$),$.getTargetRaySpace()},this.getControllerGrip=function(B){let $=y[B];return $===void 0&&($=new pr,y[B]=$),$.getGripSpace()},this.getHand=function(B){let $=y[B];return $===void 0&&($=new pr,y[B]=$),$.getHandSpace()};function E(B){let $=_.indexOf(B.inputSource);if($===-1)return;let lt=y[$];lt!==void 0&&(lt.update(B.inputSource,B.frame,c||o),lt.dispatchEvent({type:B.type,data:B.inputSource}))}function U(){s.removeEventListener("select",E),s.removeEventListener("selectstart",E),s.removeEventListener("selectend",E),s.removeEventListener("squeeze",E),s.removeEventListener("squeezestart",E),s.removeEventListener("squeezeend",E),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",w);for(let B=0;B<y.length;B++){let $=_[B];$!==null&&(_[B]=null,y[B].disconnect($))}T=null,I=null,x.reset(),t.setRenderTarget(f),m=null,d=null,u=null,s=null,v=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",E),s.addEventListener("selectstart",E),s.addEventListener("selectend",E),s.addEventListener("squeeze",E),s.addEventListener("squeezestart",E),s.addEventListener("squeezeend",E),s.addEventListener("end",U),s.addEventListener("inputsourceschange",w),p.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let $={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new zn(m.framebufferWidth,m.framebufferHeight,{format:Fn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let $=null,lt=null,ot=null;p.depth&&(ot=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=p.stencil?Us:As,lt=p.stencil?Ds:ts);let vt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new zn(d.textureWidth,d.textureHeight,{format:Fn,type:fi,depthTexture:new So(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function w(B){for(let $=0;$<B.removed.length;$++){let lt=B.removed[$],ot=_.indexOf(lt);ot>=0&&(_[ot]=null,y[ot].disconnect(lt))}for(let $=0;$<B.added.length;$++){let lt=B.added[$],ot=_.indexOf(lt);if(ot===-1){for(let gt=0;gt<y.length;gt++)if(gt>=_.length){_.push(lt),ot=gt;break}else if(_[gt]===null){_[gt]=lt,ot=gt;break}if(ot===-1)break}let vt=y[ot];vt&&vt.connect(lt)}}let C=new W,F=new W;function z(B,$,lt){C.setFromMatrixPosition($.matrixWorld),F.setFromMatrixPosition(lt.matrixWorld);let ot=C.distanceTo(F),vt=$.projectionMatrix.elements,gt=lt.projectionMatrix.elements,xt=vt[14]/(vt[10]-1),Zt=vt[14]/(vt[10]+1),Pt=(vt[9]+1)/vt[5],qt=(vt[9]-1)/vt[5],G=(vt[8]-1)/vt[0],pe=(gt[8]+1)/gt[0],Bt=xt*G,Vt=xt*pe,It=ot/(-G+pe),le=It*-G;if($.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(le),B.translateZ(It),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),vt[10]===-1)B.projectionMatrix.copy($.projectionMatrix),B.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Lt=xt+It,k=Zt+It,P=Bt-le,J=Vt+(ot-le),ct=Pt*Zt/k*Lt,ut=qt*Zt/k*Lt;B.projectionMatrix.makePerspective(P,J,ct,ut,Lt,k),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function V(B,$){$===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices($.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let $=B.near,lt=B.far;x.texture!==null&&(x.depthNear>0&&($=x.depthNear),x.depthFar>0&&(lt=x.depthFar)),M.near=R.near=A.near=$,M.far=R.far=A.far=lt,(T!==M.near||I!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,I=M.far),A.layers.mask=B.layers.mask|2,R.layers.mask=B.layers.mask|4,M.layers.mask=A.layers.mask|R.layers.mask;let ot=B.parent,vt=M.cameras;V(M,ot);for(let gt=0;gt<vt.length;gt++)V(vt[gt],ot);vt.length===2?z(M,A,R):M.projectionMatrix.copy(A.projectionMatrix),Q(B,M,ot)};function Q(B,$,lt){lt===null?B.matrix.copy($.matrixWorld):(B.matrix.copy(lt.matrixWorld),B.matrix.invert(),B.matrix.multiply($.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy($.projectionMatrix),B.projectionMatrixInverse.copy($.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=El*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Z=null;function j(B,$){if(h=$.getViewerPose(c||o),g=$,h!==null){let lt=h.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let ot=!1;lt.length!==M.cameras.length&&(M.cameras.length=0,ot=!0);for(let gt=0;gt<lt.length;gt++){let xt=lt[gt],Zt=null;if(m!==null)Zt=m.getViewport(xt);else{let qt=u.getViewSubImage(d,xt);Zt=qt.viewport,gt===0&&(t.setRenderTargetTextures(v,qt.colorTexture,d.ignoreDepthValues?void 0:qt.depthStencilTexture),t.setRenderTarget(v))}let Pt=b[gt];Pt===void 0&&(Pt=new ln,Pt.layers.enable(gt),Pt.viewport=new _e,b[gt]=Pt),Pt.matrix.fromArray(xt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(xt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),gt===0&&(M.matrix.copy(Pt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ot===!0&&M.cameras.push(Pt)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")){let gt=u.getDepthInformation(lt[0]);gt&&gt.isValid&&gt.texture&&x.init(t,gt,s.renderState)}}for(let lt=0;lt<y.length;lt++){let ot=_[lt],vt=y[lt];ot!==null&&vt!==void 0&&vt.update(ot,$,c||o)}Z&&Z(B,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let tt=new yu;tt.setAnimationLoop(j),this.setAnimationLoop=function(B){Z=B},this.dispose=function(){}}},Zi=new Ve,Wg=new re;function Xg(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,vu(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,v,y,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,_)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),x(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,v,y):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===tn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===tn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let v=t.get(f),y=v.envMap,_=v.envMapRotation;y&&(p.envMap.value=y,Zi.copy(_),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),p.envMapRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(Zi)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,v,y){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*v,p.scale.value=y*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,v){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===tn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function x(p,f){let v=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",p));let L=y.program;n.updateUBOMapping(v,L);let S=t.render.frame;r[v.id]!==S&&(d(v),r[v.id]=S)}function h(v){let y=u();v.__bindingPointIndex=y;let _=i.createBuffer(),L=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,L,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=s[v.id],_=v.uniforms,L=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,A=_.length;S<A;S++){let R=Array.isArray(_[S])?_[S]:[_[S]];for(let b=0,M=R.length;b<M;b++){let T=R[b];if(m(T,S,b,L)===!0){let I=T.__offset,E=Array.isArray(T.value)?T.value:[T.value],U=0;for(let w=0;w<E.length;w++){let C=E[w],F=x(C);typeof C=="number"||typeof C=="boolean"?(T.__data[0]=C,i.bufferSubData(i.UNIFORM_BUFFER,I+U,T.__data)):C.isMatrix3?(T.__data[0]=C.elements[0],T.__data[1]=C.elements[1],T.__data[2]=C.elements[2],T.__data[3]=0,T.__data[4]=C.elements[3],T.__data[5]=C.elements[4],T.__data[6]=C.elements[5],T.__data[7]=0,T.__data[8]=C.elements[6],T.__data[9]=C.elements[7],T.__data[10]=C.elements[8],T.__data[11]=0):(C.toArray(T.__data,U),U+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(v,y,_,L){let S=v.value,A=y+"_"+_;if(L[A]===void 0)return typeof S=="number"||typeof S=="boolean"?L[A]=S:L[A]=S.clone(),!0;{let R=L[A];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return L[A]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(v){let y=v.uniforms,_=0,L=16;for(let A=0,R=y.length;A<R;A++){let b=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,T=b.length;M<T;M++){let I=b[M],E=Array.isArray(I.value)?I.value:[I.value];for(let U=0,w=E.length;U<w;U++){let C=E[U],F=x(C),z=_%L,V=z%F.boundary,Q=z+V;_+=V,Q!==0&&L-Q<F.storage&&(_+=L-Q),I.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=F.storage}}}let S=_%L;return S>0&&(_+=L-S),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){let y=v.target;y.removeEventListener("dispose",p);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Eo=class{constructor(t={}){let{canvas:e=jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,f=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this.toneMapping=Ci,this.toneMappingExposure=1;let _=this,L=!1,S=0,A=0,R=null,b=-1,M=null,T=new _e,I=new _e,E=null,U=new Nt(0),w=0,C=e.width,F=e.height,z=1,V=null,Q=null,Z=new _e(0,0,C,F),j=new _e(0,0,C,F),tt=!1,B=new xr,$=!1,lt=!1,ot=new re,vt=new re,gt=new W,xt=new _e,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function qt(){return R===null?z:1}let G=n;function pe(N,Y){return e.getContext(N,Y)}try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rc}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),G===null){let Y="webgl2";if(G=pe(Y,N),G===null)throw pe(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Bt,Vt,It,le,Lt,k,P,J,ct,ut,at,kt,St,wt,ae,mt,Rt,Gt,Wt,dt,$t,Ot,me,X;function Et(){Bt=new lm(G),Bt.init(),Ot=new Bg(G,Bt),Vt=new nm(G,Bt,t,Ot),It=new zg(G,Bt),Vt.reverseDepthBuffer&&d&&It.buffers.depth.setReversed(!0),le=new um(G),Lt=new Eg,k=new Og(G,Bt,It,Lt,Vt,Ot,le),P=new sm(_),J=new am(_),ct=new vd(G),me=new tm(G,ct),ut=new cm(G,ct,le,me),at=new dm(G,ut,ct,le),Wt=new fm(G,Vt,k),mt=new im(Lt),kt=new Sg(_,P,J,Bt,Vt,me,mt),St=new Xg(_,Lt),wt=new Tg,ae=new Lg(Bt),Gt=new Q0(_,P,J,It,at,m,l),Rt=new Ng(_,at,Vt),X=new qg(G,le,Vt,It),dt=new em(G,Bt,le),$t=new hm(G,Bt,le),le.programs=kt.programs,_.capabilities=Vt,_.extensions=Bt,_.properties=Lt,_.renderLists=wt,_.shadowMap=Rt,_.state=It,_.info=le}Et();let st=new Bl(_,G);this.xr=st,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let N=Bt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Bt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(N){N!==void 0&&(z=N,this.setSize(C,F,!1))},this.getSize=function(N){return N.set(C,F)},this.setSize=function(N,Y,it=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=N,F=Y,e.width=Math.floor(N*z),e.height=Math.floor(Y*z),it===!0&&(e.style.width=N+"px",e.style.height=Y+"px"),this.setViewport(0,0,N,Y)},this.getDrawingBufferSize=function(N){return N.set(C*z,F*z).floor()},this.setDrawingBufferSize=function(N,Y,it){C=N,F=Y,z=it,e.width=Math.floor(N*it),e.height=Math.floor(Y*it),this.setViewport(0,0,N,Y)},this.getCurrentViewport=function(N){return N.copy(T)},this.getViewport=function(N){return N.copy(Z)},this.setViewport=function(N,Y,it,nt){N.isVector4?Z.set(N.x,N.y,N.z,N.w):Z.set(N,Y,it,nt),It.viewport(T.copy(Z).multiplyScalar(z).round())},this.getScissor=function(N){return N.copy(j)},this.setScissor=function(N,Y,it,nt){N.isVector4?j.set(N.x,N.y,N.z,N.w):j.set(N,Y,it,nt),It.scissor(I.copy(j).multiplyScalar(z).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(N){It.setScissorTest(tt=N)},this.setOpaqueSort=function(N){V=N},this.setTransparentSort=function(N){Q=N},this.getClearColor=function(N){return N.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(N=!0,Y=!0,it=!0){let nt=0;if(N){let q=!1;if(R!==null){let pt=R.texture.format;q=pt===mc||pt===pc||pt===dc}if(q){let pt=R.texture.type,Mt=pt===fi||pt===ts||pt===mr||pt===Ds||pt===hc||pt===uc,Dt=Gt.getClearColor(),Ft=Gt.getClearAlpha(),Xt=Dt.r,Jt=Dt.g,Ut=Dt.b;Mt?(g[0]=Xt,g[1]=Jt,g[2]=Ut,g[3]=Ft,G.clearBufferuiv(G.COLOR,0,g)):(x[0]=Xt,x[1]=Jt,x[2]=Ut,x[3]=Ft,G.clearBufferiv(G.COLOR,0,x))}else nt|=G.COLOR_BUFFER_BIT}Y&&(nt|=G.DEPTH_BUFFER_BIT),it&&(nt|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),wt.dispose(),ae.dispose(),Lt.dispose(),P.dispose(),J.dispose(),at.dispose(),me.dispose(),X.dispose(),kt.dispose(),st.dispose(),st.removeEventListener("sessionstart",Bi),st.removeEventListener("sessionend",Ks),Xn.stop()};function ht(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let N=le.autoReset,Y=Rt.enabled,it=Rt.autoUpdate,nt=Rt.needsUpdate,q=Rt.type;Et(),le.autoReset=N,Rt.enabled=Y,Rt.autoUpdate=it,Rt.needsUpdate=nt,Rt.type=q}function _t(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function jt(N){let Y=N.target;Y.removeEventListener("dispose",jt),ye(Y)}function ye(N){we(N),Lt.remove(N)}function we(N){let Y=Lt.get(N).programs;Y!==void 0&&(Y.forEach(function(it){kt.releaseProgram(it)}),N.isShaderMaterial&&kt.releaseShaderCache(N))}this.renderBufferDirect=function(N,Y,it,nt,q,pt){Y===null&&(Y=Zt);let Mt=q.isMesh&&q.matrixWorld.determinant()<0,Dt=ra(N,Y,it,nt,q);It.setMaterial(nt,Mt);let Ft=it.index,Xt=1;if(nt.wireframe===!0){if(Ft=ut.getWireframeAttribute(it),Ft===void 0)return;Xt=2}let Jt=it.drawRange,Ut=it.attributes.position,ue=Jt.start*Xt,te=(Jt.start+Jt.count)*Xt;pt!==null&&(ue=Math.max(ue,pt.start*Xt),te=Math.min(te,(pt.start+pt.count)*Xt)),Ft!==null?(ue=Math.max(ue,0),te=Math.min(te,Ft.count)):Ut!=null&&(ue=Math.max(ue,0),te=Math.min(te,Ut.count));let xe=te-ue;if(xe<0||xe===1/0)return;me.setup(q,nt,Dt,it,Ft);let Ae,ie=dt;if(Ft!==null&&(Ae=ct.get(Ft),ie=$t,ie.setIndex(Ae)),q.isMesh)nt.wireframe===!0?(It.setLineWidth(nt.wireframeLinewidth*qt()),ie.setMode(G.LINES)):ie.setMode(G.TRIANGLES);else if(q.isLine){let Ht=nt.linewidth;Ht===void 0&&(Ht=1),It.setLineWidth(Ht*qt()),q.isLineSegments?ie.setMode(G.LINES):q.isLineLoop?ie.setMode(G.LINE_LOOP):ie.setMode(G.LINE_STRIP)}else q.isPoints?ie.setMode(G.POINTS):q.isSprite&&ie.setMode(G.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ie.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))ie.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ht=q._multiDrawStarts,rn=q._multiDrawCounts,fe=q._multiDrawCount,dn=Ft?ct.get(Ft).bytesPerElement:1,Qn=Lt.get(nt).currentProgram.getUniforms();for(let qe=0;qe<fe;qe++)Qn.setValue(G,"_gl_DrawID",qe),ie.render(Ht[qe]/dn,rn[qe])}else if(q.isInstancedMesh)ie.renderInstances(ue,xe,q.count);else if(it.isInstancedBufferGeometry){let Ht=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,rn=Math.min(it.instanceCount,Ht);ie.renderInstances(ue,xe,rn)}else ie.render(ue,xe)};function ce(N,Y,it){N.transparent===!0&&N.side===Le&&N.forceSinglePass===!1?(N.side=tn,N.needsUpdate=!0,Hi(N,Y,it),N.side=Pi,N.needsUpdate=!0,Hi(N,Y,it),N.side=Le):Hi(N,Y,it)}this.compile=function(N,Y,it=null){it===null&&(it=N),f=ae.get(it),f.init(Y),y.push(f),it.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),N!==it&&N.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),f.setupLights();let nt=new Set;return N.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let pt=q.material;if(pt)if(Array.isArray(pt))for(let Mt=0;Mt<pt.length;Mt++){let Dt=pt[Mt];ce(Dt,it,q),nt.add(Dt)}else ce(pt,it,q),nt.add(pt)}),y.pop(),f=null,nt},this.compileAsync=function(N,Y,it=null){let nt=this.compile(N,Y,it);return new Promise(q=>{function pt(){if(nt.forEach(function(Mt){Lt.get(Mt).currentProgram.isReady()&&nt.delete(Mt)}),nt.size===0){q(N);return}setTimeout(pt,10)}Bt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let fn=null;function je(N){fn&&fn(N)}function Bi(){Xn.stop()}function Ks(){Xn.start()}let Xn=new yu;Xn.setAnimationLoop(je),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(N){fn=N,st.setAnimationLoop(N),N===null?Xn.stop():Xn.start()},st.addEventListener("sessionstart",Bi),st.addEventListener("sessionend",Ks),this.render=function(N,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(Y),Y=st.getCamera()),N.isScene===!0&&N.onBeforeRender(_,N,Y,R),f=ae.get(N,y.length),f.init(Y),y.push(f),vt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B.setFromProjectionMatrix(vt),lt=this.localClippingEnabled,$=mt.init(this.clippingPlanes,lt),p=wt.get(N,v.length),p.init(),v.push(p),st.enabled===!0&&st.isPresenting===!0){let pt=_.xr.getDepthSensingMesh();pt!==null&&Qs(pt,Y,-1/0,_.sortObjects)}Qs(N,Y,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(V,Q),Pt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Pt&&Gt.addToRenderList(p,N),this.info.render.frame++,$===!0&&mt.beginShadows();let it=f.state.shadowsArray;Rt.render(it,N,Y),$===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=p.opaque,q=p.transmissive;if(f.setupLights(),Y.isArrayCamera){let pt=Y.cameras;if(q.length>0)for(let Mt=0,Dt=pt.length;Mt<Dt;Mt++){let Ft=pt[Mt];er(nt,q,N,Ft)}Pt&&Gt.render(N);for(let Mt=0,Dt=pt.length;Mt<Dt;Mt++){let Ft=pt[Mt];tr(p,N,Ft,Ft.viewport)}}else q.length>0&&er(nt,q,N,Y),Pt&&Gt.render(N),tr(p,N,Y);R!==null&&(k.updateMultisampleRenderTarget(R),k.updateRenderTargetMipmap(R)),N.isScene===!0&&N.onAfterRender(_,N,Y),me.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(f=y[y.length-1],$===!0&&mt.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Qs(N,Y,it,nt){if(N.visible===!1)return;if(N.layers.test(Y.layers)){if(N.isGroup)it=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Y);else if(N.isLight)f.pushLight(N),N.castShadow&&f.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||B.intersectsSprite(N)){nt&&xt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(vt);let Mt=at.update(N),Dt=N.material;Dt.visible&&p.push(N,Mt,Dt,it,xt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||B.intersectsObject(N))){let Mt=at.update(N),Dt=N.material;if(nt&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),xt.copy(N.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),xt.copy(Mt.boundingSphere.center)),xt.applyMatrix4(N.matrixWorld).applyMatrix4(vt)),Array.isArray(Dt)){let Ft=Mt.groups;for(let Xt=0,Jt=Ft.length;Xt<Jt;Xt++){let Ut=Ft[Xt],ue=Dt[Ut.materialIndex];ue&&ue.visible&&p.push(N,Mt,ue,it,xt.z,Ut)}}else Dt.visible&&p.push(N,Mt,Dt,it,xt.z,null)}}let pt=N.children;for(let Mt=0,Dt=pt.length;Mt<Dt;Mt++)Qs(pt[Mt],Y,it,nt)}function tr(N,Y,it,nt){let q=N.opaque,pt=N.transmissive,Mt=N.transparent;f.setupLightsView(it),$===!0&&mt.setGlobalState(_.clippingPlanes,it),nt&&It.viewport(T.copy(nt)),q.length>0&&ls(q,Y,it),pt.length>0&&ls(pt,Y,it),Mt.length>0&&ls(Mt,Y,it),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function er(N,Y,it,nt){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[nt.id]===void 0&&(f.state.transmissionRenderTarget[nt.id]=new zn(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?os:fi,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));let pt=f.state.transmissionRenderTarget[nt.id],Mt=nt.viewport||T;pt.setSize(Mt.z,Mt.w);let Dt=_.getRenderTarget();_.setRenderTarget(pt),_.getClearColor(U),w=_.getClearAlpha(),w<1&&_.setClearColor(16777215,.5),_.clear(),Pt&&Gt.render(it);let Ft=_.toneMapping;_.toneMapping=Ci;let Xt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),f.setupLightsView(nt),$===!0&&mt.setGlobalState(_.clippingPlanes,nt),ls(N,it,nt),k.updateMultisampleRenderTarget(pt),k.updateRenderTargetMipmap(pt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Ut=0,ue=Y.length;Ut<ue;Ut++){let te=Y[Ut],xe=te.object,Ae=te.geometry,ie=te.material,Ht=te.group;if(ie.side===Le&&xe.layers.test(nt.layers)){let rn=ie.side;ie.side=tn,ie.needsUpdate=!0,nr(xe,it,nt,Ae,ie,Ht),ie.side=rn,ie.needsUpdate=!0,Jt=!0}}Jt===!0&&(k.updateMultisampleRenderTarget(pt),k.updateRenderTargetMipmap(pt))}_.setRenderTarget(Dt),_.setClearColor(U,w),Xt!==void 0&&(nt.viewport=Xt),_.toneMapping=Ft}function ls(N,Y,it){let nt=Y.isScene===!0?Y.overrideMaterial:null;for(let q=0,pt=N.length;q<pt;q++){let Mt=N[q],Dt=Mt.object,Ft=Mt.geometry,Xt=nt===null?Mt.material:nt,Jt=Mt.group;Dt.layers.test(it.layers)&&nr(Dt,Y,it,Ft,Xt,Jt)}}function nr(N,Y,it,nt,q,pt){N.onBeforeRender(_,Y,it,nt,q,pt),N.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),q.onBeforeRender(_,Y,it,nt,N,pt),q.transparent===!0&&q.side===Le&&q.forceSinglePass===!1?(q.side=tn,q.needsUpdate=!0,_.renderBufferDirect(it,Y,nt,q,N,pt),q.side=Pi,q.needsUpdate=!0,_.renderBufferDirect(it,Y,nt,q,N,pt),q.side=Le):_.renderBufferDirect(it,Y,nt,q,N,pt),N.onAfterRender(_,Y,it,nt,q,pt)}function Hi(N,Y,it){Y.isScene!==!0&&(Y=Zt);let nt=Lt.get(N),q=f.state.lights,pt=f.state.shadowsArray,Mt=q.state.version,Dt=kt.getParameters(N,q.state,pt,Y,it),Ft=kt.getProgramCacheKey(Dt),Xt=nt.programs;nt.environment=N.isMeshStandardMaterial?Y.environment:null,nt.fog=Y.fog,nt.envMap=(N.isMeshStandardMaterial?J:P).get(N.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&N.envMap===null?Y.environmentRotation:N.envMapRotation,Xt===void 0&&(N.addEventListener("dispose",jt),Xt=new Map,nt.programs=Xt);let Jt=Xt.get(Ft);if(Jt!==void 0){if(nt.currentProgram===Jt&&nt.lightsStateVersion===Mt)return ir(N,Dt),Jt}else Dt.uniforms=kt.getUniforms(N),N.onBeforeCompile(Dt,_),Jt=kt.acquireProgram(Dt,Ft),Xt.set(Ft,Jt),nt.uniforms=Dt.uniforms;let Ut=nt.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ut.clippingPlanes=mt.uniform),ir(N,Dt),nt.needsLights=oa(N),nt.lightsStateVersion=Mt,nt.needsLights&&(Ut.ambientLightColor.value=q.state.ambient,Ut.lightProbe.value=q.state.probe,Ut.directionalLights.value=q.state.directional,Ut.directionalLightShadows.value=q.state.directionalShadow,Ut.spotLights.value=q.state.spot,Ut.spotLightShadows.value=q.state.spotShadow,Ut.rectAreaLights.value=q.state.rectArea,Ut.ltc_1.value=q.state.rectAreaLTC1,Ut.ltc_2.value=q.state.rectAreaLTC2,Ut.pointLights.value=q.state.point,Ut.pointLightShadows.value=q.state.pointShadow,Ut.hemisphereLights.value=q.state.hemi,Ut.directionalShadowMap.value=q.state.directionalShadowMap,Ut.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ut.spotShadowMap.value=q.state.spotShadowMap,Ut.spotLightMatrix.value=q.state.spotLightMatrix,Ut.spotLightMap.value=q.state.spotLightMap,Ut.pointShadowMap.value=q.state.pointShadowMap,Ut.pointShadowMatrix.value=q.state.pointShadowMatrix),nt.currentProgram=Jt,nt.uniformsList=null,Jt}function Vi(N){if(N.uniformsList===null){let Y=N.currentProgram.getUniforms();N.uniformsList=Cs.seqWithValue(Y.seq,N.uniforms)}return N.uniformsList}function ir(N,Y){let it=Lt.get(N);it.outputColorSpace=Y.outputColorSpace,it.batching=Y.batching,it.batchingColor=Y.batchingColor,it.instancing=Y.instancing,it.instancingColor=Y.instancingColor,it.instancingMorph=Y.instancingMorph,it.skinning=Y.skinning,it.morphTargets=Y.morphTargets,it.morphNormals=Y.morphNormals,it.morphColors=Y.morphColors,it.morphTargetsCount=Y.morphTargetsCount,it.numClippingPlanes=Y.numClippingPlanes,it.numIntersection=Y.numClipIntersection,it.vertexAlphas=Y.vertexAlphas,it.vertexTangents=Y.vertexTangents,it.toneMapping=Y.toneMapping}function ra(N,Y,it,nt,q){Y.isScene!==!0&&(Y=Zt),k.resetTextureUnits();let pt=Y.fog,Mt=nt.isMeshStandardMaterial?Y.environment:null,Dt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Hs,Ft=(nt.isMeshStandardMaterial?J:P).get(nt.envMap||Mt),Xt=nt.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Jt=!!it.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Ut=!!it.morphAttributes.position,ue=!!it.morphAttributes.normal,te=!!it.morphAttributes.color,xe=Ci;nt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(xe=_.toneMapping);let Ae=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,ie=Ae!==void 0?Ae.length:0,Ht=Lt.get(nt),rn=f.state.lights;if($===!0&&(lt===!0||N!==M)){let on=N===M&&nt.id===b;mt.setState(nt,N,on)}let fe=!1;nt.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==rn.state.version||Ht.outputColorSpace!==Dt||q.isBatchedMesh&&Ht.batching===!1||!q.isBatchedMesh&&Ht.batching===!0||q.isBatchedMesh&&Ht.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ht.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ht.instancing===!1||!q.isInstancedMesh&&Ht.instancing===!0||q.isSkinnedMesh&&Ht.skinning===!1||!q.isSkinnedMesh&&Ht.skinning===!0||q.isInstancedMesh&&Ht.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ht.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ht.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ht.instancingMorph===!1&&q.morphTexture!==null||Ht.envMap!==Ft||nt.fog===!0&&Ht.fog!==pt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==mt.numPlanes||Ht.numIntersection!==mt.numIntersection)||Ht.vertexAlphas!==Xt||Ht.vertexTangents!==Jt||Ht.morphTargets!==Ut||Ht.morphNormals!==ue||Ht.morphColors!==te||Ht.toneMapping!==xe||Ht.morphTargetsCount!==ie)&&(fe=!0):(fe=!0,Ht.__version=nt.version);let dn=Ht.currentProgram;fe===!0&&(dn=Hi(nt,Y,q));let Qn=!1,qe=!1,ti=!1,ve=dn.getUniforms(),yn=Ht.uniforms;if(It.useProgram(dn.program)&&(Qn=!0,qe=!0,ti=!0),nt.id!==b&&(b=nt.id,qe=!0),Qn||M!==N){It.buffers.depth.getReversed()?(ot.copy(N.projectionMatrix),Kf(ot),Qf(ot),ve.setValue(G,"projectionMatrix",ot)):ve.setValue(G,"projectionMatrix",N.projectionMatrix),ve.setValue(G,"viewMatrix",N.matrixWorldInverse);let Ce=ve.map.cameraPosition;Ce!==void 0&&Ce.setValue(G,gt.setFromMatrixPosition(N.matrixWorld)),Vt.logarithmicDepthBuffer&&ve.setValue(G,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&ve.setValue(G,"isOrthographic",N.isOrthographicCamera===!0),M!==N&&(M=N,qe=!0,ti=!0)}if(q.isSkinnedMesh){ve.setOptional(G,q,"bindMatrix"),ve.setOptional(G,q,"bindMatrixInverse");let on=q.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),ve.setValue(G,"boneTexture",on.boneTexture,k))}q.isBatchedMesh&&(ve.setOptional(G,q,"batchingTexture"),ve.setValue(G,"batchingTexture",q._matricesTexture,k),ve.setOptional(G,q,"batchingIdTexture"),ve.setValue(G,"batchingIdTexture",q._indirectTexture,k),ve.setOptional(G,q,"batchingColorTexture"),q._colorsTexture!==null&&ve.setValue(G,"batchingColorTexture",q._colorsTexture,k));let _i=it.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&Wt.update(q,it,dn),(qe||Ht.receiveShadow!==q.receiveShadow)&&(Ht.receiveShadow=q.receiveShadow,ve.setValue(G,"receiveShadow",q.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(yn.envMap.value=Ft,yn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&Y.environment!==null&&(yn.envMapIntensity.value=Y.environmentIntensity),qe&&(ve.setValue(G,"toneMappingExposure",_.toneMappingExposure),Ht.needsLights&&Xe(yn,ti),pt&&nt.fog===!0&&St.refreshFogUniforms(yn,pt),St.refreshMaterialUniforms(yn,nt,z,F,f.state.transmissionRenderTarget[N.id]),Cs.upload(G,Vi(Ht),yn,k)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Cs.upload(G,Vi(Ht),yn,k),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&ve.setValue(G,"center",q.center),ve.setValue(G,"modelViewMatrix",q.modelViewMatrix),ve.setValue(G,"normalMatrix",q.normalMatrix),ve.setValue(G,"modelMatrix",q.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let on=nt.uniformsGroups;for(let Ce=0,In=on.length;Ce<In;Ce++){let D=on[Ce];X.update(D,dn),X.bind(D,dn)}}return dn}function Xe(N,Y){N.ambientLightColor.needsUpdate=Y,N.lightProbe.needsUpdate=Y,N.directionalLights.needsUpdate=Y,N.directionalLightShadows.needsUpdate=Y,N.pointLights.needsUpdate=Y,N.pointLightShadows.needsUpdate=Y,N.spotLights.needsUpdate=Y,N.spotLightShadows.needsUpdate=Y,N.rectAreaLights.needsUpdate=Y,N.hemisphereLights.needsUpdate=Y}function oa(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(N,Y,it){Lt.get(N.texture).__webglTexture=Y,Lt.get(N.depthTexture).__webglTexture=it;let nt=Lt.get(N);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=it===void 0,nt.__autoAllocateDepthBuffer||Bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,Y){let it=Lt.get(N);it.__webglFramebuffer=Y,it.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(N,Y=0,it=0){R=N,S=Y,A=it;let nt=!0,q=null,pt=!1,Mt=!1;if(N){let Ft=Lt.get(N);if(Ft.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(G.FRAMEBUFFER,null),nt=!1;else if(Ft.__webglFramebuffer===void 0)k.setupRenderTarget(N);else if(Ft.__hasExternalTextures)k.rebindTextures(N,Lt.get(N.texture).__webglTexture,Lt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Ut=N.depthTexture;if(Ft.__boundDepthTexture!==Ut){if(Ut!==null&&Lt.has(Ut)&&(N.width!==Ut.image.width||N.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(N)}}let Xt=N.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Mt=!0);let Jt=Lt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Jt[Y])?q=Jt[Y][it]:q=Jt[Y],pt=!0):N.samples>0&&k.useMultisampledRTT(N)===!1?q=Lt.get(N).__webglMultisampledFramebuffer:Array.isArray(Jt)?q=Jt[it]:q=Jt,T.copy(N.viewport),I.copy(N.scissor),E=N.scissorTest}else T.copy(Z).multiplyScalar(z).floor(),I.copy(j).multiplyScalar(z).floor(),E=tt;if(It.bindFramebuffer(G.FRAMEBUFFER,q)&&nt&&It.drawBuffers(N,q),It.viewport(T),It.scissor(I),It.setScissorTest(E),pt){let Ft=Lt.get(N.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ft.__webglTexture,it)}else if(Mt){let Ft=Lt.get(N.texture),Xt=Y||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ft.__webglTexture,it||0,Xt)}b=-1},this.readRenderTargetPixels=function(N,Y,it,nt,q,pt,Mt){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Lt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Mt!==void 0&&(Dt=Dt[Mt]),Dt){It.bindFramebuffer(G.FRAMEBUFFER,Dt);try{let Ft=N.texture,Xt=Ft.format,Jt=Ft.type;if(!Vt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=N.width-nt&&it>=0&&it<=N.height-q&&G.readPixels(Y,it,nt,q,Ot.convert(Xt),Ot.convert(Jt),pt)}finally{let Ft=R!==null?Lt.get(R).__webglFramebuffer:null;It.bindFramebuffer(G.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(N,Y,it,nt,q,pt,Mt){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Lt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Mt!==void 0&&(Dt=Dt[Mt]),Dt){let Ft=N.texture,Xt=Ft.format,Jt=Ft.type;if(!Vt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=N.width-nt&&it>=0&&it<=N.height-q){It.bindFramebuffer(G.FRAMEBUFFER,Dt);let Ut=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ut),G.bufferData(G.PIXEL_PACK_BUFFER,pt.byteLength,G.STREAM_READ),G.readPixels(Y,it,nt,q,Ot.convert(Xt),Ot.convert(Jt),0);let ue=R!==null?Lt.get(R).__webglFramebuffer:null;It.bindFramebuffer(G.FRAMEBUFFER,ue);let te=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Jf(G,te,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ut),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,pt),G.deleteBuffer(Ut),G.deleteSync(te),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,Y=null,it=0){N.isTexture!==!0&&(fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,N=arguments[1]);let nt=Math.pow(2,-it),q=Math.floor(N.image.width*nt),pt=Math.floor(N.image.height*nt),Mt=Y!==null?Y.x:0,Dt=Y!==null?Y.y:0;k.setTexture2D(N,0),G.copyTexSubImage2D(G.TEXTURE_2D,it,0,0,Mt,Dt,q,pt),It.unbindTexture()},this.copyTextureToTexture=function(N,Y,it=null,nt=null,q=0){N.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,N=arguments[1],Y=arguments[2],q=arguments[3]||0,it=null);let pt,Mt,Dt,Ft,Xt,Jt,Ut,ue,te,xe=N.isCompressedTexture?N.mipmaps[q]:N.image;it!==null?(pt=it.max.x-it.min.x,Mt=it.max.y-it.min.y,Dt=it.isBox3?it.max.z-it.min.z:1,Ft=it.min.x,Xt=it.min.y,Jt=it.isBox3?it.min.z:0):(pt=xe.width,Mt=xe.height,Dt=xe.depth||1,Ft=0,Xt=0,Jt=0),nt!==null?(Ut=nt.x,ue=nt.y,te=nt.z):(Ut=0,ue=0,te=0);let Ae=Ot.convert(Y.format),ie=Ot.convert(Y.type),Ht;Y.isData3DTexture?(k.setTexture3D(Y,0),Ht=G.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(k.setTexture2DArray(Y,0),Ht=G.TEXTURE_2D_ARRAY):(k.setTexture2D(Y,0),Ht=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Y.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Y.unpackAlignment);let rn=G.getParameter(G.UNPACK_ROW_LENGTH),fe=G.getParameter(G.UNPACK_IMAGE_HEIGHT),dn=G.getParameter(G.UNPACK_SKIP_PIXELS),Qn=G.getParameter(G.UNPACK_SKIP_ROWS),qe=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,xe.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,xe.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ft),G.pixelStorei(G.UNPACK_SKIP_ROWS,Xt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Jt);let ti=N.isDataArrayTexture||N.isData3DTexture,ve=Y.isDataArrayTexture||Y.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){let yn=Lt.get(N),_i=Lt.get(Y),on=Lt.get(yn.__renderTarget),Ce=Lt.get(_i.__renderTarget);It.bindFramebuffer(G.READ_FRAMEBUFFER,on.__webglFramebuffer),It.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let In=0;In<Dt;In++)ti&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Lt.get(N).__webglTexture,q,Jt+In),N.isDepthTexture?(ve&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Lt.get(Y).__webglTexture,q,te+In),G.blitFramebuffer(Ft,Xt,pt,Mt,Ut,ue,pt,Mt,G.DEPTH_BUFFER_BIT,G.NEAREST)):ve?G.copyTexSubImage3D(Ht,q,Ut,ue,te+In,Ft,Xt,pt,Mt):G.copyTexSubImage2D(Ht,q,Ut,ue,te+In,Ft,Xt,pt,Mt);It.bindFramebuffer(G.READ_FRAMEBUFFER,null),It.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ve?N.isDataTexture||N.isData3DTexture?G.texSubImage3D(Ht,q,Ut,ue,te,pt,Mt,Dt,Ae,ie,xe.data):Y.isCompressedArrayTexture?G.compressedTexSubImage3D(Ht,q,Ut,ue,te,pt,Mt,Dt,Ae,xe.data):G.texSubImage3D(Ht,q,Ut,ue,te,pt,Mt,Dt,Ae,ie,xe):N.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,q,Ut,ue,pt,Mt,Ae,ie,xe.data):N.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,q,Ut,ue,xe.width,xe.height,Ae,xe.data):G.texSubImage2D(G.TEXTURE_2D,q,Ut,ue,pt,Mt,Ae,ie,xe);G.pixelStorei(G.UNPACK_ROW_LENGTH,rn),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,fe),G.pixelStorei(G.UNPACK_SKIP_PIXELS,dn),G.pixelStorei(G.UNPACK_SKIP_ROWS,Qn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,qe),q===0&&Y.generateMipmaps&&G.generateMipmap(Ht),It.unbindTexture()},this.copyTextureToTexture3D=function(N,Y,it=null,nt=null,q=0){return N.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),it=arguments[0]||null,nt=arguments[1]||null,N=arguments[2],Y=arguments[3],q=arguments[4]||0),fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,Y,it,nt,q)},this.initRenderTarget=function(N){Lt.get(N).__webglFramebuffer===void 0&&k.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?k.setTextureCube(N,0):N.isData3DTexture?k.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?k.setTexture2DArray(N,0):k.setTexture2D(N,0),It.unbindTexture()},this.resetState=function(){S=0,A=0,R=null,It.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}},wo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Li=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentIntensity=1,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var vr=class extends kn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}};var Hl=class extends gn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=bn,h=bn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ss=new re,Gh=new re,Qr=[],Wh=new di,Yg=new re,cr=new se,hr=new wn,Rn=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),Wh.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(Wh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),hr.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ss),Gh.multiplyMatrices(n,Ss),cr.matrixWorld=Gh,cr.raycast(t,Qr);for(let o=0,a=Qr.length;o<a;o++){let l=Qr[o];l.instanceId=r,l.object=this,e.push(l)}Qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hl(new Float32Array(s*this.count),s,this.count,fc,Zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var pi=class extends kn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},To=new W,Ao=new W,Xh=new re,ur=new Ns,to=new wn,za=new W,qh=new W,Vl=class extends Ye{constructor(t=new oe,e=new pi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)To.fromBufferAttribute(e,s-1),Ao.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=To.distanceTo(Ao);t.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(s),to.radius+=r,t.ray.intersectsSphere(to)===!1)return;Xh.copy(s).invert(),ur.copy(t.ray).applyMatrix4(Xh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=m,p=g-1;x<p;x+=c){let f=h.getX(x),v=h.getX(x+1),y=eo(this,t,ur,l,f,v);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(m),f=eo(this,t,ur,l,x,p);f&&e.push(f)}}else{let m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=m,p=g-1;x<p;x+=c){let f=eo(this,t,ur,l,x,x+1);f&&e.push(f)}if(this.isLineLoop){let x=eo(this,t,ur,l,g-1,m);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function eo(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(To.fromBufferAttribute(o,s),Ao.fromBufferAttribute(o,r),e.distanceSqToSegment(To,Ao,za,qh)>n)return;za.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(za);if(!(l<t.near||l>t.far))return{distance:l,point:qh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Yh=new W,Zh=new W,Di=class extends Vl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Yh.fromBufferAttribute(e,s),Zh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yh.distanceTo(Zh);t.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Os=class extends kn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$h=new re,Gl=new Ns,no=new wn,io=new W,yr=class extends Ye{constructor(t=new oe,e=new Os){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),no.radius+=r,t.ray.intersectsSphere(no)===!1)return;$h.copy(s).invert(),Gl.copy(t.ray).applyMatrix4($h);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=d,x=m;g<x;g++){let p=c.getX(g);io.fromBufferAttribute(u,p),jh(io,p,l,s,t,e,this)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=d,x=m;g<x;g++)io.fromBufferAttribute(u,g),jh(io,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jh(i,t,e,n,s,r,o){let a=Gl.distanceSqToPoint(i);if(a<e){let l=new W;Gl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var en=class extends gn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ro=class i extends oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new W,h=new Qt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let m=n+u/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ct(o,3)),this.setAttribute("normal",new Ct(a,3)),this.setAttribute("uv",new Ct(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},jn=class i extends oe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],g=0,x=[],p=n/2,f=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(m,2));function v(){let _=new W,L=new W,S=0,A=(e-t)/n;for(let R=0;R<=r;R++){let b=[],M=R/r,T=M*(e-t)+t;for(let I=0;I<=s;I++){let E=I/s,U=E*l+a,w=Math.sin(U),C=Math.cos(U);L.x=T*w,L.y=-M*n+p,L.z=T*C,u.push(L.x,L.y,L.z),_.set(w,A,C).normalize(),d.push(_.x,_.y,_.z),m.push(E,1-M),b.push(g++)}x.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let M=x[b][R],T=x[b+1][R],I=x[b+1][R+1],E=x[b][R+1];(t>0||b!==0)&&(h.push(M,T,E),S+=3),(e>0||b!==r-1)&&(h.push(T,I,E),S+=3)}c.addGroup(f,S,0),f+=S}function y(_){let L=g,S=new Qt,A=new W,R=0,b=_===!0?t:e,M=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,p*M,0),d.push(0,M,0),m.push(.5,.5),g++;let T=g;for(let I=0;I<=s;I++){let U=I/s*l+a,w=Math.cos(U),C=Math.sin(U);A.x=b*C,A.y=p*M,A.z=b*w,u.push(A.x,A.y,A.z),d.push(0,M,0),S.x=w*.5+.5,S.y=C*.5*M+.5,m.push(S.x,S.y),g++}for(let I=0;I<s;I++){let E=L+I,U=T+I;_===!0?h.push(U,U+1,E):h.push(U+1,U,E),R+=3}c.addGroup(f,R,_===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Zg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Eu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,m;if(n&&(r=Qg(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);m=Math.max(c-a,h-l),m=m!==0?32767/m:0}return _r(r,o,e,a,l,m,0),o}};function Eu(i,t,e,n,s){let r,o;if(s===hx(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Jh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Jh(r,i[r],i[r+1],o);return o&&ko(o,o.next)&&(br(o),o=o.next),o}function es(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ko(e,e.next)||Ee(e.prev,e,e.next)===0)){if(br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _r(i,t,e,n,s,r,o){if(!i)return;!o&&r&&sx(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?jg(i,n,s,r):$g(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),br(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Jg(es(i),t,e),_r(i,t,e,n,s,r,2)):o===2&&Kg(i,t,e,n,s,r):_r(es(i),t,e,n,s,r,1);break}}}function $g(i){let t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=m&&ws(s,a,r,l,o,c,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ee(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,m=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,f=Wl(m,g,t,e,n),v=Wl(x,p,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=f&&_&&_.z<=v;){if(y.x>=m&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&ws(a,h,l,u,c,d,y.x,y.y)&&Ee(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=m&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&ws(a,h,l,u,c,d,_.x,_.y)&&Ee(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=f;){if(y.x>=m&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&ws(a,h,l,u,c,d,y.x,y.y)&&Ee(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=m&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&ws(a,h,l,u,c,d,_.x,_.y)&&Ee(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Jg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ko(s,r)&&wu(s,n,n.next,r)&&Mr(s,r)&&Mr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),br(n),br(n.next),n=i=r),n=n.next}while(n!==i);return es(n)}function Kg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ax(o,a)){let l=Tu(o,a);o=es(o,o.next),l=es(l,l.next),_r(o,t,e,n,s,r,0),_r(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Qg(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Eu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(ox(c));for(s.sort(tx),r=0;r<s.length;r++)e=ex(s[r],e);return e}function tx(i,t){return i.x-t.x}function ex(i,t){let e=nx(i,t);if(!e)return t;let n=Tu(e,i);return es(n,n.next),es(e,e.next)}function nx(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ws(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Mr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&ix(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function ix(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function sx(i,t,e,n){let s=i;do s.z===0&&(s.z=Wl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rx(s)}function rx(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Wl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ox(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ws(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ax(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!lx(i,t)&&(Mr(i,t)&&Mr(t,i)&&cx(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||ko(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ko(i,t){return i.x===t.x&&i.y===t.y}function wu(i,t,e,n){let s=ro(Ee(i,t,e)),r=ro(Ee(i,t,n)),o=ro(Ee(e,n,i)),a=ro(Ee(e,n,t));return!!(s!==r&&o!==a||s===0&&so(i,e,t)||r===0&&so(i,n,t)||o===0&&so(e,i,n)||a===0&&so(e,t,n))}function so(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ro(i){return i>0?1:i<0?-1:0}function lx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&wu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Mr(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function cx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Tu(i,t){let e=new Xl(i.i,i.x,i.y),n=new Xl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jh(i,t,e,n){let s=new Xl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function hx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ns=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Kh(t),Qh(n,t);let o=t.length;e.forEach(Kh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Qh(n,e[l]);let a=Zg.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Kh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Qh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Co=class i extends oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new W,d=new W,m=[],g=[],x=[],p=[];for(let f=0;f<=n;f++){let v=[],y=f/n,_=0;f===0&&o===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let L=0;L<=e;L++){let S=L/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(S+_,1-y),v.push(c++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){let y=h[f][v+1],_=h[f][v],L=h[f+1][v],S=h[f+1][v+1];(f!==0||o>0)&&m.push(y,_,S),(f!==n-1||l<Math.PI)&&m.push(_,L,S)}this.setIndex(m),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Jn=class extends kn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var We=class extends kn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function oo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ux(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Bs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ql=class extends Bs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zc:r=t,a=2*e-n;break;case $c:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zc:o=t,l=2*n-e;break;case $c:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,f=-d*p+2*d*x-d*g,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-m)*p+(1.5+m)*x+.5*g,_=m*p-m*x;for(let L=0;L!==a;++L)r[L]=f*o[h+L]+v*o[c+L]+y*o[l+L]+_*o[u+L];return r}},Yl=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Zl=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},On=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oo(e,this.TimeBufferType),this.values=oo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:oo(t.times,Array),values:oo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ql(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case po:e=this.InterpolantFactoryMethodDiscrete;break;case Sl:e=this.InterpolantFactoryMethodLinear;break;case la:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return Sl;case this.InterpolantFactoryMethodSmooth:return la}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ux(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===la,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,m=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[m+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let m=0;m!==n;++m)e[d+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Sl;var is=class extends On{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=po;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends On{};$l.prototype.ValueTypeName="color";var jl=class extends On{};jl.prototype.ValueTypeName="number";var Jl=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)He.slerpFlat(r,0,o,c-a,o,c,l);return r}},Po=class extends On{InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}};Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends On{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=po;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends On{};Kl.prototype.ValueTypeName="vector";var Ql=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},fx=new Ql,tc=class{constructor(t){this.manager=t!==void 0?t:fx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Io=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Lo=class extends Io{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ka=new re,tu=new W,eu=new W,ec=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;tu.setFromMatrixPosition(t.matrixWorld),e.position.copy(tu),eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eu),e.updateMatrixWorld(),ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var nc=class extends ec{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Do=class extends Io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new nc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var rs=class extends oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var vc="\\[\\]\\.:\\/",dx=new RegExp("["+vc+"]","g"),yc="[^"+vc+"]",px="[^"+vc.replace("\\.","")+"]",mx=/((?:WC+[\/:])*)/.source.replace("WC",yc),gx=/(WCOD+)?/.source.replace("WCOD",px),xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc),vx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc),yx=new RegExp("^"+mx+gx+xx+vx+"$"),_x=["material","materials","bones","map"],ic=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dx,"")}static parseTrackName(t){let e=yx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_x.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=ic;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bv=new Float32Array(1);var nu=new re,Uo=class{constructor(t,e,n=0,s=1/0){this.ray=new Ns(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return nu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nu),this}intersectObject(t,e=!0,n=[]){return sc(t,this,n,e),n.sort(iu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)sc(t[s],this,n,e);return n.sort(iu),n}};function iu(i,t){return i.distance-t.distance}function sc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)sc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rc);var Ui=class i{constructor(t,e,n){this.idx=t,this.base=e,this.ver=n||"",this.cell=40,this.stations=t.st.map(s=>({name:s[0],lon:s[1],lat:s[2],halt:!!s[3],x:0,z:0,on:[]})),this.clear()}clear(){this.edges=[],this.list=[],this.links=new Map,this.state=new Map,this.onEdge=new Map,this.grid=new Map,this.cells=new Map;for(let t of this.stations)t.on=[]}setOrigin(t){this.clear();let e=t.lat/1e7,n=Math.PI/180;this.raw={lat:e,lon:t.lon/1e7,kx:111412.88*Math.cos(e*n)-93.5*Math.cos(3*e*n),ky:111132.95-559.85*Math.cos(2*e*n),h0:0};for(let s of this.stations)s.x=this.X(s.lon),s.z=this.Z(s.lat);this.gen=(this.gen||0)+1}X(t){return(t/1e7-this.raw.lon)*this.raw.kx}Z(t){return-(t/1e7-this.raw.lat)*this.raw.ky}pts(t){let e=[],n=0,s=0;for(let r=0;r<t.length;r+=2)n+=t[r],s+=t[r+1],e.push([this.X(n),this.Z(s)]);return e}load(t,e,n,s){let r=this.gen,o=[];for(let[a,l,c]of this.idx.c)if(!(Math.max(Math.abs(this.X(l)-t),Math.abs(this.Z(c)-e))>n+this.idx.cs/2)){if(!this.cells.has(a)){let u={ok:0};this.cells.set(a,u),u.p=fetch(this.base+a+".json"+this.ver).then(d=>{if(!d.ok)throw new Error("HTTP "+d.status);return d.json()}).then(d=>{r===this.gen&&(u.ok=1,s(this.add(d),d))}).catch(()=>{r===this.gen&&(u.ok=-1,setTimeout(()=>{r===this.gen&&this.cells.delete(a)},5e3))})}this.cells.get(a).ok||o.push(this.cells.get(a).p)}return Promise.all(o)}add(t){let e=[];return t.e.forEach((n,s)=>{let r=t.g+s,o=this.pts(n.p),a=o.length,l=new Float64Array(a),c=new Float64Array(a),h=new Float64Array(a);for(let v=0;v<a;v++)l[v]=o[v][0],c[v]=o[v][1],v&&(h[v]=h[v-1]+Math.hypot(l[v]-l[v-1],c[v]-c[v-1]));let u=new Float64Array(a),d=Math.PI/180;for(let v=1;v<a;v++){let y=this.raw.lat-(c[v]+c[v-1])/2/this.raw.ky;u[v]=u[v-1]+Math.hypot((l[v]-l[v-1])*(111412.88*Math.cos(y*d)-93.5*Math.cos(3*y*d))/this.raw.kx,c[v]-c[v-1])}let m=h[a-1],g=v=>v/1e5*m,x=0,p=Float32Array.from(n.h,v=>(x+=v)/100);this.raw.h0||(this.raw.h0=Math.round(p[0]));for(let v=0;v<p.length;v++)p[v]-=this.raw.h0;let f={i:r,x:l,z:c,s:h,c:u,n:a,h:p,len:m,br:(n.br||[]).map(v=>v.map(g)),tu:(n.tu||[]).map(v=>v.map(g)),v:n.v.map(([v,y])=>[g(v),y]),main:n.m||0,el:!!n.el};if(this.edges[r]=f,this.list.push(f),e.push(f),n.a&&this.links.set(r*2,n.a),n.b&&this.links.set(r*2+1,n.b),n.st){let v=[];for(let[y,_]of n.st)v.push({st:y,s:g(_)}),this.stations[y].on.push({e:r,s:g(_)});this.onEdge.set(r,v)}for(let v=1;v<a;v++){let y=Math.ceil((h[v]-h[v-1])/20),_=null;for(let L=0;L<=y;L++){let S=Math.floor((l[v-1]+(l[v]-l[v-1])*L/y)/this.cell)+","+Math.floor((c[v-1]+(c[v]-c[v-1])*L/y)/this.cell);S!==_&&(_=S,this.grid.has(S)||this.grid.set(S,[]),this.grid.get(S).push([r,v,l[v-1],c[v-1],l[v],c[v]]))}}}),e}around(t,e,n){let s=Math.ceil(n/this.cell),r=Math.floor(t/this.cell),o=Math.floor(e/this.cell),a=[];for(let l=r-s;l<=r+s;l++)for(let c=o-s;c<=o+s;c++){let h=this.grid.get(l+","+c);if(h)for(let u of h)a.push(u)}return a}static segDist(t,e,n){let s=t[4]-t[2],r=t[5]-t[3],o=s*s+r*r||1e-9,a=((e-t[2])*s+(n-t[3])*r)/o;return a=a<0?0:a>1?1:a,Math.hypot(t[2]+s*a-e,t[3]+r*a-n)}zc(t,e){let n=this.edges[t],s=n.c;if(e<=0)return 0;if(e>=s[n.n-1])return n.len;let r=1,o=n.n-1;for(;r<o;){let a=r+o>>1;s[a]<e?r=a+1:o=a}return n.s[r-1]+(n.s[r]-n.s[r-1])*(e-s[r-1])/(s[r]-s[r-1]||1)}near(t,e,n,s=-1){let r=n;for(let o of this.around(t,e,n))if(o[0]!==s){let a=i.segDist(o,t,e);a<r&&(r=a)}return r}at(t,e,n={}){let s=this.edges[t],r=1,o=s.n-1;for(;r<o;){let c=r+o>>1;s.s[c]<e?r=c+1:o=c}let a=s.s[r]-s.s[r-1]||1e-9,l=(e-s.s[r-1])/a;return n.tx=(s.x[r]-s.x[r-1])/a,n.tz=(s.z[r]-s.z[r-1])/a,n.x=s.x[r-1]+(s.x[r]-s.x[r-1])*l,n.z=s.z[r-1]+(s.z[r]-s.z[r-1])*l,n}y(t,e){let n=this.edges[t],s=n.h.length-1,r=Math.max(0,Math.min(s-1e-6,e/n.len*s)),o=Math.floor(r);return n.h[o]+(n.h[o+1]-n.h[o])*(r-o)}yNear(t,e,n=60){let s=n,r=null;for(let o of this.around(t,e,n)){let a=i.segDist(o,t,e);if(a<s){s=a;let l=this.edges[o[0]],c=o[4]-o[2],h=o[5]-o[3],u=c*c+h*h||1e-9,d=Math.max(0,Math.min(1,((t-o[2])*c+(e-o[3])*h)/u));r=this.y(o[0],l.s[o[1]-1]+Math.sqrt(u)*d)}}return r}limit(t,e){let n=this.edges[t].v,s=n[0][1];for(let r of n)r[0]<=e&&(s=r[1]);return s}next(t){let e=this.links.get(t);if(!e)return-1;let n=e[Math.min(this.state.get(t)||0,e.length-1)];return this.edges[n>>1]?n:-2}move(t,e,n,s){let r=Math.abs(e),o=Math.sign(e);for(;r>0;){let a=t.d*o,l=this.edges[t.e],c=a>0?l.len-t.s:t.s;if(r<=c){t.s+=a*r,r=0;break}r-=c;let h=t.e*2+(a>0?1:0),u=this.next(h);if(u<0){t.s=a>0?l.len:0;break}let d=this.links.get(u);if(d){let g=d.indexOf(h);g>=0&&this.state.set(u,g)}n&&n(d&&d.length>1||this.links.get(h).length>1),t.e=u>>1;let m=u&1;t.s=m?this.edges[t.e].len:0,t.d=(m?-1:1)*o,s&&s(t)}return o*(Math.abs(e)-r)}ahead(t,e,n){let s=[],r=t.e,o=t.s,a=t.d*e,l=0;for(;l<n&&s.length<200;){let c=this.edges[r],h=a>0?c.len-o:o,u=r*2+(a>0?1:0),d=this.links.get(u)||null;s.push({e:r,from:o,sign:a,d0:l,len:h,key:u,opts:d}),l+=h;let m=this.next(u);if(m<0){s.open=m===-2;break}r=m>>1,a=m&1?-1:1,o=m&1?this.edges[r].len:0}return s}leftRight(t){let e=this.links.get(t),n=t>>1,s=t&1,r=this.edges[n],o=this.at(n,s?r.len:0),a=s?1:-1,l=o.tx*a,c=o.tz*a;return e.filter(h=>this.edges[h>>1]).map(h=>{let u=e.indexOf(h),d=this.edges[h>>1],m=Math.min(30,d.len),g=this.at(h>>1,h&1?d.len-m:m);return{i:u,a:Math.atan2(l*(g.z-o.z)-c*(g.x-o.x),l*(g.x-o.x)+c*(g.z-o.z))}}).sort((h,u)=>h.a-u.a)}};var Re=i=>new Nt(i),Oo=[[-14,Re("#04070f"),Re("#0b1220"),Re("#5b6fa8"),.42,.3],[-5,Re("#122146"),Re("#4a4a66"),Re("#6f7fb5"),.45,.42],[1,Re("#2c4f8c"),Re("#e79a62"),Re("#ff9a55"),1.7,.8],[10,Re("#2f6bb5"),Re("#dcc9a8"),Re("#ffd09a"),2.8,1],[28,Re("#2767b8"),Re("#bcd3e6"),Re("#fff0d8"),3.4,1.05],[65,Re("#1f5fb4"),Re("#b5d0e8"),Re("#fffaf0"),3.8,1.15]],Bo=class{constructor(t,e){this.scene=e,this.renderer=t,this.u={zen:{value:Re("#2767b8")},hor:{value:Re("#bcd3e6")},sunC:{value:Re("#fff")},sun:{value:new W(0,1,0)},t:{value:0},night:{value:0},cloud:{value:.5},sivo:{value:0}},this.den=172,this.obl=.5,this.sivo=0,this.vis=4e4,this.biela=0;let n=new Tn({uniforms:this.u,side:tn,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 zen,hor,sunC,sun; uniform float t,night,cloud,sivo;
      float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float a=0.5,s=0.0; for(int i=0;i<6;i++){ s+=a*n(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=0.5; } return s; }
      void main(){
        vec3 v=normalize(d); float y=max(v.y,0.0);
        vec3 c=mix(hor,zen,pow(smoothstep(0.0,0.75,y),0.55));
        float s=max(dot(v,sun),0.0);
        c+=sunC*(pow(s,8.0)*0.10+pow(s,64.0)*0.22)*(1.0-night*0.8);
        c+=sunC*smoothstep(0.99975,0.99990,s)*mix(14.0,2.0,night);
        if(v.y>0.015){
          vec2 q=v.xz/(v.y+0.12)*1.5+vec2(t*0.004,t*0.0015);
          float f=fbm(q+fbm(q*0.7)*0.6), k=smoothstep(1.0-cloud-0.06,1.0-cloud+0.26,f);
          float f2=fbm(q+sun.xz*0.12+fbm(q*0.7)*0.6);
          float lit=clamp(0.62+(f-f2)*mix(2.6,0.9,sivo),0.25,1.15);
          vec3 cc=mix(hor*0.62,mix(sunC,vec3(1.0),0.55)*1.12,lit)*mix(1.0,0.08,night);
          c=mix(c,cc,min(1.0,k+sivo)*smoothstep(0.015,mix(0.16,0.06,sivo),v.y)*mix(0.92,1.0,sivo));
        }
        if(night>0.3){ vec2 g=v.xz/(v.y+0.4)*220.0; float st=step(0.9975,h(floor(g)))*smoothstep(0.5,0.0,length(fract(g)-0.5)); c+=vec3(st)*night*(1.0-sivo)*smoothstep(0.05,0.3,v.y)*0.8; }
        gl_FragColor=vec4(c,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});this.dome=new se(new Co(1,48,24),n),this.dome.frustumCulled=!1,this.dome.renderOrder=-1e3,e.add(this.dome),e.fog=new wo(12375014,5e-5),this.sun=new Do(16777215,3),this.sun.castShadow=!0,this.hemi=new Lo(16777215,5925429,1),e.add(this.sun,this.sun.target,this.hemi);let s=this.sun.shadow;s.camera.near=1,s.camera.far=700,s.bias=-4e-4,s.normalBias=.05,this.pmrem=new ks(t),this.envScene=new Li,this.envDome=new se(this.dome.geometry,n),this.envDome.frustumCulled=!1,this.envScene.add(this.envDome);let r=new se(new Ro(50,24).rotateX(-Math.PI/2),new Ge({color:4872746}));r.position.y=-2,this.envGround=r,this.envScene.add(r),this.dir=new W}shadow(t,e){let n=this.sun.shadow,s=n.camera;this.half=e,n.mapSize.set(t,t),s.left=s.bottom=-e,s.right=s.top=e,s.updateProjectionMatrix(),n.map&&(n.map.dispose(),n.map=null),this.tiene=t>0,this.sun.castShadow=this.tiene&&this.sivo<.8}setHour(t){this.hour=t;let e=49.1*Math.PI/180,n=-23.44*Math.cos((this.den+10)/365*6.2832)*Math.PI/180,s=(t-(this.den>88&&this.den<299?12.72:11.72))*15*Math.PI/180,r=Math.sin(e)*Math.sin(n)+Math.cos(e)*Math.cos(n)*Math.cos(s),o=Math.asin(r),a=Math.atan2(Math.sin(s),Math.cos(s)*Math.sin(e)-Math.tan(n)*Math.cos(e)),l=o*180/Math.PI,c=1;for(;c<Oo.length-1&&Oo[c][0]<l;)c++;let h=Oo[c-1],u=Oo[c],d=Math.min(1,Math.max(0,(l-h[0])/(u[0]-h[0])));this.u.zen.value.lerpColors(h[1],u[1],d),this.u.hor.value.lerpColors(h[2],u[2],d),this.u.sunC.value.lerpColors(h[3],u[3],d);let m=this.sivo,g=(f,v)=>{let y=(f.r*.3+f.g*.59+f.b*.11)*v;f.r+=(y*.95-f.r)*m,f.g+=(y*.99-f.g)*m,f.b+=(y*1.06-f.b)*m};g(this.u.hor.value,.78),g(this.u.zen.value,1.55),this.u.sivo.value=m,this.u.cloud.value=this.obl;let x=Math.max(0,1-this.vis/5e3);this.u.zen.value.lerp(this.u.hor.value,x),this.scene.fog.density=Math.max(5e-5,1.73/this.vis);let p=l<-4?.7:Math.max(o,.035);this.dir.set(-Math.sin(a)*Math.cos(p),Math.sin(p),Math.cos(a)*Math.cos(p)).normalize(),this.u.sun.value.copy(this.dir),this.night=this.u.night.value=Math.min(1,Math.max(0,(2-l)/8)),this.sun.color.copy(this.u.sunC.value),this.sun.intensity=(h[4]+(u[4]-h[4])*d)*(1-.92*m),this.sun.castShadow=this.tiene&&m<.8,this.hemi.color.lerpColors(this.u.zen.value,this.u.hor.value,.6).lerp(this._n||(this._n=new Nt(4279142)),this.night*.55),this.hemi.intensity=(h[5]+(u[5]-h[5])*d)*1.25*(1+.8*m+Math.max(0,1-Math.abs(l-13)/20)*.75+this.night*(1.5+this.biela*1.4)),this.hemi.groundColor.setHex(5925429).lerp(this._w||(this._w=new Nt(11187396)),this.biela),this.scene.fog.color.copy(this.u.hor.value).lerp(this.u.zen.value,.22),this.envGround.material.color.setHex(4872746).lerp(this._w,this.biela*.8).multiplyScalar(.12+.88*(1-this.night)),this.env&&this.env.dispose(),this.env=this.pmrem.fromScene(this.envScene,0,.1,100),this.scene.environment=this.env.texture,this.scene.environmentIntensity=.45}update(t,e){this.u.t.value+=e;let n=this.half*2/this.sun.shadow.mapSize.x*8,s=t.getWorldDirection(this._f||(this._f=new W)).setY(0).normalize(),r=Math.round((t.position.x+s.x*this.half*.7)/n)*n,o=Math.round((t.position.z+s.z*this.half*.7)/n)*n;this.sun.target.position.set(r,Math.round(t.position.y-2),o),this.sun.position.copy(this.dir).multiplyScalar(350).add(this.sun.target.position)}};var Kn={dom:"Dom",stanica:"Stani\u010Dn\xE1 budova",stoziar:"Trak\u010Dn\xFD sto\u017Eiar",znacka:"Zna\u010Dka pri trati",lampa:"Pouli\u010Dn\xE1 lampa",strom:"Strom",lavicka:"Lavi\u010Dka",lampast:"Lampa na n\xE1stupi\u0161ti",tabula:"Tabu\u013Ea s n\xE1zvom stanice",pristresok:"Pr\xEDstre\u0161ok",strecha:"Strecha n\xE1stupi\u0161\u0165a",zastavka:"Autobusov\xE1 zast\xE1vka",stlp:"Elektrick\xFD st\u013Ap",kontajner:"Kontajnery",most:"\u017Delezni\u010Dn\xFD most",tunel:"Tunel",zarazadlo:"Zar\xE1\u017Eadlo",auto:"Zaparkovan\xE9 auto",balik:"Bal\xEDk slamy",nastupiste:"N\xE1stupi\u0161te",navestidlo:"N\xE1vestidlo",priecestie:"Priecestie",kolaj:"Ko\u013Eaj"},Au=["lavicka","lampast","tabula","pristresok","strecha"],Ru=["zastavka","stlp","kontajner"],_c=["dom","stanica","stoziar","znacka","lampa","strom",...Au,...Ru],xn={kolaje:1,trakcia:2,navestidla:3,stanice:4,domy:5,stromy:6,upravy:7},Gs=5e3,Ho=20,Mc=i=>Math.floor(i[0]/1e7*Ho)+"_"+Math.floor(i[1]/1e7*Ho),Er=class{constructor(t,e,n){this.net=t,this.zoz=e||{},this.url=n||"",this.stv=new Map,this.nastav([])}nastav(t){this.U=new Map,this.g=new Map;for(let e of t)this.pridaj(e)}bunky(t){let e=Math.max(2,t.r||0),n=e/72e3*1e7,s=e/111e3*1e7,r=[];for(let o=Math.floor((t.p[0]-n)/Gs);o<=Math.floor((t.p[0]+n)/Gs);o++)for(let a=Math.floor((t.p[1]-s)/Gs);a<=Math.floor((t.p[1]+s)/Gs);a++)r.push(o+","+a);return r}pridaj(t){this.odober(t.k),this.U.set(t.k,t);for(let e of this.bunky(t))this.g.has(e)||this.g.set(e,[]),this.g.get(e).push(t)}odober(t){let e=this.U.get(t);if(!e)return null;this.U.delete(t);for(let n of this.bunky(e)){let s=(this.g.get(n)||[]).filter(r=>r.k!==t);s.length?this.g.set(n,s):this.g.delete(n)}return e}gps(t,e){let n=this.net.raw;return[Math.round((n.lon+t/n.kx)*1e7),Math.round((n.lat-e/n.ky)*1e7)]}naj(t,e,n){if(!this.g.size)return null;let[s,r]=this.gps(e,n),o=this.g.get(Math.floor(s/Gs)+","+Math.floor(r/Gs));if(!o)return null;let a=this.net.raw;for(let l of o)if(l.t==="skry"&&l.d===t&&Math.hypot((l.p[0]-s)/1e7*a.kx,(l.p[1]-r)/1e7*a.ky)<=(l.r||1.6))return l;return null}skr(t,e,n){return!!this.naj(t,e,n)}load(t,e,n,s){let r=[];for(let o in this.zoz){if(this.stv.has(o))continue;let[a,l]=o.split("_").map(Number),c=this.net.X((a+.5)/Ho*1e7),h=this.net.Z((l+.5)/Ho*1e7);Math.max(Math.abs(c-t),Math.abs(h-e))>n+3e3||(this.stv.set(o,1),r.push(fetch(this.url+o+"?v="+this.zoz[o]).then(u=>{if(!u.ok)throw new Error(u.status);return u.json()}).then(u=>{for(let d of u)this.pridaj(d);s&&s(u)}).catch(()=>{setTimeout(()=>this.stv.delete(o),8e3)})))}return Promise.all(r)}};function bc(i,t,e,n=1e9,s=0,r=0){for(let o of e){let a=i.net.X(o.p[0]),l=i.net.Z(o.p[1]);Math.hypot(a-s,l-r)<n&&Mx(i,t,a,l,(o.r||1)+(Au.includes(o.d)?30:6))}t.okolie&&e.some(o=>Ru.includes(o.d))&&t.okolie.obnov()}function Mx(i,t,e,n,s=2){for(let o=Math.floor((e-s)/200);o<=Math.floor((e+s)/200);o++)for(let a=Math.floor((n-s)/200);a<=Math.floor((n+s)/200);a++){let l=o+","+a,c=i.loaded.get(l);c&&(i.dispose(c),i.loaded.delete(l));let h=t.ch.get(l);h&&(t.drop(h),t.ch.delete(l))}t.trees.last=null}var Ni=new Nt,ke=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r){if(!r){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];r=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];let l=Math.hypot(...r)||1;r=[r[0]/l,r[1]/l,r[2]/l]}Ni.set(s);for(let o of[t,e,n])this.p.push(o[0],o[1],o[2]),this.n.push(r[0],r[1],r[2]),this.c.push(Ni.r,Ni.g,Ni.b)}quad(t,e,n,s,r){this.tri(t,e,n,r),this.tri(t,n,s,r)}geo(t,e,n){let s=t.index?t.toNonIndexed():t;n&&(s=(s===t?t.clone():s).applyMatrix4(n));let r=s.attributes.position,o=s.attributes.normal;Ni.set(e);for(let a=0;a<r.count;a++)this.p.push(r.getX(a),r.getY(a),r.getZ(a)),this.n.push(o.getX(a),o.getY(a),o.getZ(a)),this.c.push(Ni.r,Ni.g,Ni.b);return this}box(t,e,n,s,r,o,a,l=0,c=0){return this.geo(new $n(s,r,o),a,new re().makeRotationFromEuler(new Ve(c,l,0,"YXZ")).setPosition(t,e,n))}rod(t,e,n,s,r=6){let o=new W(...t),a=new W(...e),l=a.clone().sub(o),c=l.length();return this.geo(new jn(n,n,c,r),s,new re().compose(o.add(a).multiplyScalar(.5),new He().setFromUnitVectors(new W(0,1,0),l.normalize()),new W(1,1,1)))}get empty(){return!this.p.length}build(){let t=new oe;return t.setAttribute("position",new Ct(this.p,3)),t.setAttribute("normal",new Ct(this.n,3)),t.setAttribute("color",new Ct(this.c,3)),t}};var Ec=(i,t=64,e=64)=>{let n=document.createElement("canvas");n.width=t,n.height=e,i(n.getContext("2d"),t,e);let s=new en(n);return s.colorSpace=be,s},wr=Ec(i=>{let t=i.createRadialGradient(32,32,1,32,32,31);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.14)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),Cu=Ec((i,t,e)=>{for(let n=0;n<e;n++){let s=1-n/e,r=(.16+.34*s)*t,o=i.createLinearGradient(t/2-r,0,t/2+r,0),a=Math.pow(1-s,1.4)*.8;o.addColorStop(0,"rgba(255,240,210,0)"),o.addColorStop(.5,`rgba(255,240,210,${a})`),o.addColorStop(1,"rgba(255,240,210,0)"),i.fillStyle=o,i.fillRect(0,n,t,1)}},64,128),bx=Ec((i,t,e)=>{for(let n=0;n<9;n++){let s=(n+.5)*t/9;for(let r=0;r<e;r++){let o=r/e;i.fillStyle=`rgba(255,214,150,${.75*(1-o)**1.6})`,i.fillRect(s-t/26*(1+o*.7),r,t/13*(1+o*.7),1)}}},256,64),Fi=i=>({transparent:!0,depthWrite:!1,blending:fo,fog:!1,...i}),Rv=new vr(Fi({map:wr,color:16773327})),Cv=new vr(Fi({map:wr,color:16722456})),Pv=new Ge(Fi({map:Cu,side:Le})),Iv=new Ge(Fi({map:bx,side:Le,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),Lv=(()=>{let i=[],t=[],e=[];for(let s of[-1,1]){let r=i.length/3;i.push(s*1.5,-.12,-11,s*1.5,-.12,11,s*5.6,-.5,11,s*5.6,-.5,-11),t.push(0,1,1,1,1,0,0,0),e.push(r,r+1,r+2,r,r+2,r+3)}let n=new oe;return n.setAttribute("position",new Ct(i,3)),n.setAttribute("uv",new Ct(t,2)),n.setIndex(e),n})();var Dv=new W;function Pu(i,t){let e=new An(4.6,17).rotateX(-Math.PI/2).translate(0,.09,-8.8),n=new Rn(e,new Ge(Fi({map:Cu,opacity:.5,side:Le,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),t);n.count=0,n.frustumCulled=!1,n.renderOrder=2;let s=new oe,r=new Float32Array(t*12),o=new Float32Array(t*12);s.setAttribute("position",new De(r,3)),s.setAttribute("color",new De(o,3)),s.setDrawRange(0,0);let a=new Os({map:wr,size:1.7,vertexColors:!0,...Fi({})});a.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,4.0);
#include <logdepthbuf_vertex>`)};let l=new yr(s,a);l.frustumCulled=!1,i.add(n,l);let c=0,h=0;return{zac(u,d){c=h=0;for(let m of[n,l])m.position.set(u,0,d)},auto(u,d,m,g,x,p,f,v,y){if(c>=t)return;n.setMatrixAt(c++,u);let _=(v*x+y*p)/(Math.hypot(v,y)||1),L=_>0,S=L?1:-1,A=Math.min(1,Math.abs(_)*1.6);for(let R of[-.66,.66])r.set([d+x*f*S-p*R,m+(L?.66:.8),g+p*f*S+x*R],h*3),o.set(L?[A,A*.92,A*.74]:[A*.75,A*.08,A*.04],h*3),h++},hotovo(){n.count=c,n.instanceMatrix.needsUpdate=!0,s.setDrawRange(0,h),s.attributes.position.needsUpdate=s.attributes.color.needsUpdate=!0}}}var Vo=new Os({map:wr,color:16763267,size:6,...Fi({})});Vo.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,7.0);
#include <logdepthbuf_vertex>`)};var Sc=new Ge(Fi({map:wr,color:16758629,opacity:.42,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));function Go(i){let t=new cn,e=new Float32Array(i.length*3),n=[],s=[],r=[],o=9;i.forEach(([h,u,d,m],g)=>{e.set([h,u,d],g*3);let x=n.length/3;Array.isArray(m[0])?n.push(...m[0],...m[1],...m[2],...m[3]):n.push(h-o,m[0]+.14,d-o,h+o,m[1]+.14,d-o,h+o,m[2]+.14,d+o,h-o,m[3]+.14,d+o),s.push(0,0,1,0,1,1,0,1),r.push(x,x+2,x+1,x,x+3,x+2)});let a=new oe;a.setAttribute("position",new De(e,3));let l=new oe;l.setAttribute("position",new Ct(n,3)),l.setAttribute("uv",new Ct(s,2)),l.setIndex(r);let c=new se(l,Sc);return c.renderOrder=1,t.add(new yr(a,Vo),c),t}function Iu(i){let t=i>.35;Vo.visible=Sc.visible=t,Vo.opacity=Math.min(1,i*1.1),Sc.opacity=i*.95}var Lu=i=>i<4.5?.05:i<7.5?.05+(i-4.5)/3*.35:i<15?.16:i<18?.16+(i-15)/3*.44:i<21.5?.6:.6-(i-21.5)/2.5*.52;function Hn(i,t){this.x=i,this.y=t}Hn.prototype={clone(){return new Hn(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Hn};Hn.convert=function(i){if(i instanceof Hn)return i;if(Array.isArray(i))return new Hn(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new Hn(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var Wo=class{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=s[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],s,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),s&&n.push(s),s=[new Hn(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),s&&s.push(new Hn(a,l));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,s=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){let u=t.readVarint();if(n=u&7,s=u>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let s=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(d){return[(d.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(d.y+o)*2/s)*Math.PI))-90]}function c(d){return d.map(l)}let h;if(this.type===1){let d=[];for(let g of a)d.push(g[0]);let m=c(d);h=d.length===1?{type:"Point",coordinates:m[0]}:{type:"MultiPoint",coordinates:m}}else if(this.type===2){let d=a.map(c);h=d.length===1?{type:"LineString",coordinates:d[0]}:{type:"MultiLineString",coordinates:d}}else if(this.type===3){let d=Sx(a),m=[];for(let g of d)m.push(g.map(c));h=m.length===1?{type:"Polygon",coordinates:m[0]}:{type:"MultiPolygon",coordinates:m}}else throw new Error("unknown feature type");let u={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(u.id=this.id),u}};Wo.types=["Unknown","Point","LineString","Polygon"];function Sx(i){let t=i.length;if(t<=1)return[i];let e=[],n,s;for(let r=0;r<t;r++){let o=Ex(i[r]);o!==0&&(s===void 0&&(s=o<0),s===o<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function Ex(i){let t=0;for(let e=0,n=i.length,s=n-1,r,o;e<n;s=e++)r=i[e],o=i[s],t+=(o.x-r.x)*(r.y+o.y);return t}var wc=class{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){let n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push(wx(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new Wo(this._pbf,e,this.extent,this._keys,this._values)}};function wx(i){let t=null,e=i.readVarint()+i.pos;for(;i.pos<e;){let n=i.readVarint();t=n===10?i.readString():n===21?i.readFloat():n===25?i.readDouble():n===32?i.readVarint64():n===40?i.readVarint():n===48?i.readSVarint():n===56?i.readBoolean():(i.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}var Xo=class{constructor(t,e=t.length){let n=Object.create(null);for(;t.pos<e;){let s=t.readVarint();if(s===26){let r=new wc(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(s)}this.layers=n}};var Du=23283064365386963e-26,Tx=12,Uu=typeof TextDecoder>"u"?null:new TextDecoder("utf-8"),Tc=0,qo=1,Tr=2,Yo=5,Ar=class{constructor(t=new Uint8Array(16)){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer),this.pos=0,this.type=0,this.length=this.buf.length}readFields(t,e,n=this.length){for(;this.pos<n;){let s=this.readVarint(),r=s>>3,o=this.pos;this.type=s&7,t(r,e,this),this.pos===o&&this.skip(s)}return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,n,s;return s=e[this.pos++],n=s&127,s<128||(s=e[this.pos++],n|=(s&127)<<7,s<128)||(s=e[this.pos++],n|=(s&127)<<14,s<128)||(s=e[this.pos++],n|=(s&127)<<21,s<128)?n:(s=e[this.pos],n|=(s&15)<<28,Ax(n,t,this))}readVarint64(){return this.readVarint(!0)}readSVarint(){let t=this.readVarint();return t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=Tx&&Uu?Uu.decode(this.buf.subarray(e,t)):Bx(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let n=this.readPackedEnd();for(;this.pos<n;)t.push(this.readVarint(e));return t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===Tr?this.readVarint()+this.pos:this.pos+1}skip(t){let e=t&7;if(e===Tc)for(;this.buf[this.pos++]>127;);else if(e===Tr)this.pos=this.readVarint()+this.pos;else if(e===Yo)this.pos+=4;else if(e===qo)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}writeTag(t,e){this.writeVarint(t<<3|e)}realloc(t){let e=this.length||16;for(;e<this.pos+t;)e*=2;if(e!==this.length){let n=new Uint8Array(e);n.set(this.buf),this.buf=n,this.dataView=new DataView(n.buffer),this.length=e}}finish(){return this.length=this.pos,this.pos=0,this.buf.subarray(0,this.length)}writeFixed32(t){this.realloc(4),this.dataView.setInt32(this.pos,t,!0),this.pos+=4}writeSFixed32(t){this.realloc(4),this.dataView.setInt32(this.pos,t,!0),this.pos+=4}writeFixed64(t){this.realloc(8),this.dataView.setInt32(this.pos,t&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(t*Du),!0),this.pos+=8}writeSFixed64(t){this.realloc(8),this.dataView.setInt32(this.pos,t&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(t*Du),!0),this.pos+=8}writeVarint(t){if(t=+t||0,t>268435455||t<0){Rx(t,this);return}this.realloc(4),this.buf[this.pos++]=t&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=(t>>>=7)&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=(t>>>=7)&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=t>>>7&127)))}writeSVarint(t){this.writeVarint(t<0?-t*2-1:t*2)}writeBoolean(t){this.writeVarint(+t)}writeString(t){t=String(t),this.realloc(t.length*4),this.pos++;let e=this.pos;this.pos=Hx(this.buf,t,this.pos);let n=this.pos-e;n>=128&&Nu(e,n,this),this.pos=e-1,this.writeVarint(n),this.pos+=n}writeFloat(t){this.realloc(4),this.dataView.setFloat32(this.pos,t,!0),this.pos+=4}writeDouble(t){this.realloc(8),this.dataView.setFloat64(this.pos,t,!0),this.pos+=8}writeBytes(t){let e=t.length;this.writeVarint(e),this.realloc(e);for(let n=0;n<e;n++)this.buf[this.pos++]=t[n]}writeRawMessage(t,e){this.pos++;let n=this.pos;t(e,this);let s=this.pos-n;s>=128&&Nu(n,s,this),this.pos=n-1,this.writeVarint(s),this.pos+=s}writeMessage(t,e,n){this.writeTag(t,Tr),this.writeRawMessage(e,n)}writePackedVarint(t,e){e.length&&this.writeMessage(t,Ix,e)}writePackedSVarint(t,e){e.length&&this.writeMessage(t,Lx,e)}writePackedBoolean(t,e){e.length&&this.writeMessage(t,Nx,e)}writePackedFloat(t,e){e.length&&this.writeMessage(t,Dx,e)}writePackedDouble(t,e){e.length&&this.writeMessage(t,Ux,e)}writePackedFixed32(t,e){e.length&&this.writeMessage(t,Fx,e)}writePackedSFixed32(t,e){e.length&&this.writeMessage(t,zx,e)}writePackedFixed64(t,e){e.length&&this.writeMessage(t,kx,e)}writePackedSFixed64(t,e){e.length&&this.writeMessage(t,Ox,e)}writeBytesField(t,e){this.writeTag(t,Tr),this.writeBytes(e)}writeFixed32Field(t,e){this.writeTag(t,Yo),this.writeFixed32(e)}writeSFixed32Field(t,e){this.writeTag(t,Yo),this.writeSFixed32(e)}writeFixed64Field(t,e){this.writeTag(t,qo),this.writeFixed64(e)}writeSFixed64Field(t,e){this.writeTag(t,qo),this.writeSFixed64(e)}writeVarintField(t,e){this.writeTag(t,Tc),this.writeVarint(e)}writeSVarintField(t,e){this.writeTag(t,Tc),this.writeSVarint(e)}writeStringField(t,e){this.writeTag(t,Tr),this.writeString(e)}writeFloatField(t,e){this.writeTag(t,Yo),this.writeFloat(e)}writeDoubleField(t,e){this.writeTag(t,qo),this.writeDouble(e)}writeBooleanField(t,e){this.writeVarintField(t,+e)}};function Ax(i,t,e){let n=e.buf,s,r;if(r=n[e.pos++],s=(r&112)>>4,r<128||(r=n[e.pos++],s|=(r&127)<<3,r<128)||(r=n[e.pos++],s|=(r&127)<<10,r<128)||(r=n[e.pos++],s|=(r&127)<<17,r<128)||(r=n[e.pos++],s|=(r&127)<<24,r<128)||(r=n[e.pos++],s|=(r&1)<<31,r<128))return Ws(i,s,t);throw new Error("Expected varint not more than 10 bytes")}function Ws(i,t,e){return e?t*4294967296+(i>>>0):(t>>>0)*4294967296+(i>>>0)}function Rx(i,t){let e,n;if(i>=0?(e=i%4294967296|0,n=i/4294967296|0):(e=~(-i%4294967296),n=~(-i/4294967296),e^4294967295?e=e+1|0:(e=0,n=n+1|0)),i>=18446744073709552e3||i<-18446744073709552e3)throw new Error("Given varint doesn't fit into 10 bytes");t.realloc(10),Cx(e,n,t),Px(n,t)}function Cx(i,t,e){e.buf[e.pos++]=i&127|128,i>>>=7,e.buf[e.pos++]=i&127|128,i>>>=7,e.buf[e.pos++]=i&127|128,i>>>=7,e.buf[e.pos++]=i&127|128,i>>>=7,e.buf[e.pos]=i&127}function Px(i,t){let e=(i&7)<<4;t.buf[t.pos++]|=e|((i>>>=3)?128:0),i&&(t.buf[t.pos++]=i&127|((i>>>=7)?128:0),i&&(t.buf[t.pos++]=i&127|((i>>>=7)?128:0),i&&(t.buf[t.pos++]=i&127|((i>>>=7)?128:0),i&&(t.buf[t.pos++]=i&127|((i>>>=7)?128:0),i&&(t.buf[t.pos++]=i&127)))))}function Nu(i,t,e){let n=t<=16383?1:t<=2097151?2:t<=268435455?3:Math.floor(Math.log(t)/(Math.LN2*7));e.realloc(n);for(let s=e.pos-1;s>=i;s--)e.buf[s+n]=e.buf[s]}function Ix(i,t){for(let e=0;e<i.length;e++)t.writeVarint(i[e])}function Lx(i,t){for(let e=0;e<i.length;e++)t.writeSVarint(i[e])}function Dx(i,t){for(let e=0;e<i.length;e++)t.writeFloat(i[e])}function Ux(i,t){for(let e=0;e<i.length;e++)t.writeDouble(i[e])}function Nx(i,t){for(let e=0;e<i.length;e++)t.writeBoolean(i[e])}function Fx(i,t){for(let e=0;e<i.length;e++)t.writeFixed32(i[e])}function zx(i,t){for(let e=0;e<i.length;e++)t.writeSFixed32(i[e])}function kx(i,t){for(let e=0;e<i.length;e++)t.writeFixed64(i[e])}function Ox(i,t){for(let e=0;e<i.length;e++)t.writeSFixed64(i[e])}function Bx(i,t,e){let n="",s=t;for(;s<e;){let r=i[s],o=null,a=r>239?4:r>223?3:r>191?2:1;if(s+a>e)break;let l,c,h;a===1?r<128&&(o=r):a===2?(l=i[s+1],(l&192)===128&&(o=(r&31)<<6|l&63,o<=127&&(o=null))):a===3?(l=i[s+1],c=i[s+2],(l&192)===128&&(c&192)===128&&(o=(r&15)<<12|(l&63)<<6|c&63,(o<=2047||o>=55296&&o<=57343)&&(o=null))):a===4&&(l=i[s+1],c=i[s+2],h=i[s+3],(l&192)===128&&(c&192)===128&&(h&192)===128&&(o=(r&15)<<18|(l&63)<<12|(c&63)<<6|h&63,(o<=65535||o>=1114112)&&(o=null))),o===null?(o=65533,a=1):o>65535&&(o-=65536,n+=String.fromCharCode(o>>>10&1023|55296),o=56320|o&1023),n+=String.fromCharCode(o),s+=a}return n}function Hx(i,t,e){for(let n=0,s,r;n<t.length;n++){if(s=t.charCodeAt(n),s>55295&&s<57344)if(r)if(s<56320){i[e++]=239,i[e++]=191,i[e++]=189,r=s;continue}else s=r-55296<<10|s-56320|65536,r=null;else{s>56319||n+1===t.length?(i[e++]=239,i[e++]=191,i[e++]=189):r=s;continue}else r&&(i[e++]=239,i[e++]=191,i[e++]=189,r=null);s<128?i[e++]=s:(s<2048?i[e++]=s>>6|192:(s<65536?i[e++]=s>>12|224:(i[e++]=s>>18|240,i[e++]=s>>12&63|128),i[e++]=s>>6&63|128),i[e++]=s&63|128)}return e}var Vx="https://tiles.openfreemap.org/planet",Gx="https://tiles.mapterhorn.com",Wx={landcover:1,landuse:1,water:1,waterway:1,transportation:1,building:1,poi:1},Zo=class{constructor(t){this.lat0=t.lat,this.lon0=t.lon,this.kx=t.kx,this.ky=t.ky,this.h0=t.h0,this.v=new Map,this.d=new Map,this.bytes=0,this.fail=0,this.tpl=fetch(Vx).then(e=>e.json()).then(e=>e.tiles[0]).catch(()=>null)}tx(t,e){return(this.lon0+t/this.kx+180)/360*2**e}ty(t,e){let n=(this.lat0-t/this.ky)*Math.PI/180;return(1-Math.asinh(Math.tan(n))/Math.PI)/2*2**e}mx(t,e){return(t/2**e*360-180-this.lon0)*this.kx}mz(t,e){return-(Math.atan(Math.sinh(Math.PI*(1-2*t/2**e)))*180/Math.PI-this.lat0)*this.ky}get(t,e,n,s,r){let o=n+"/"+s+"/"+r,a=t.get(o);if(!a){a={ok:0,x:s,y:r,z:n,at:performance.now()},t.set(o,a);let l=c=>this[e](n,s,r).then(h=>{a.data=h,a.ok=1}).catch(h=>{if(c<2&&!/404/.test(h.message))return new Promise(u=>setTimeout(u,1500*(c+1))).then(()=>l(c+1));a.ok=-1,this.fail++});a.p=l(0)}return a}vec(t,e,n){return this.get(this.v,"loadVec",t,e,n)}dem(t,e,n){return this.get(this.d,"loadDem",t,e,n)}async loadDem(t,e,n){let s=await fetch(`${Gx}/${t}/${e}/${n}.webp`);if(!s.ok&&t===14){let d=this.dem(12,e>>2,n>>2);if(await d.p,d.ok!==1)throw new Error("404");let m=d.data.h,g=(e&3)*128,x=(n&3)*128;return{up:1,at:(p,f)=>{let v=Math.min(510.99,g+p/4),y=Math.min(510.99,x+f/4),_=Math.floor(v),L=Math.floor(y),S=v-_,A=y-L,R=L*512+_;return(m[R]*(1-S)+m[R+1]*S)*(1-A)+(m[R+512]*(1-S)+m[R+513]*S)*A}}}if(!s.ok)throw new Error("HTTP "+s.status);let r=await s.blob();this.bytes+=r.size;let o=await createImageBitmap(r,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),a=o.width,l=document.createElement("canvas");l.width=l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(o,0,0),o.close();let h=c.getImageData(0,0,a,a).data,u=new Float32Array(a*a);for(let d=0;d<u.length;d++)u[d]=h[d*4]*256+h[d*4+1]+h[d*4+2]/256-32768-this.h0;if(t===14)for(let d=0;d<2;d++){let m=new Float32Array(a),g=d?a:1,x=d?1:a;for(let p=0;p<a;p++){for(let f=0;f<a;f++)m[f]=u[p*x+f*g];for(let f=0;f<a;f++){let v=y=>m[y<0?0:y>=a?a-1:y];u[p*x+f*g]=(v(f-3)+v(f-2)*2+v(f-1)*3+m[f]*4+v(f+1)*3+v(f+2)*2+v(f+3))/16}}}return{n:a,h:u}}async loadVec(t,e,n){let s=await this.tpl;if(!s)throw new Error("404 mapa");let r=await fetch(s.replace("{z}",t).replace("{x}",e).replace("{y}",n));if(!r.ok)throw new Error("HTTP "+r.status);let o=await r.arrayBuffer();this.bytes+=o.byteLength;let a=new Xo(new Ar(o)),l={};for(let c of Object.keys(a.layers)){if(!Wx[c])continue;let h=a.layers[c],u=l[c]=[],d=h.extent;for(let m=0;m<h.length;m++){let g=h.feature(m),x=g.properties;if(!(c==="poi"&&x.class!=="place_of_worship"))for(let p of Xx(g.loadGeometry(),g.type)){let f=1e9,v=-1e9,y=1e9,_=-1e9,L=p.map(S=>{let A=new Float32Array(S.length*2);return S.forEach((R,b)=>{let M=this.mx(e+R.x/d,t),T=this.mz(n+R.y/d,t);A[2*b]=M,A[2*b+1]=T,M<f&&(f=M),M>v&&(v=M),T<y&&(y=T),T>_&&(_=T)}),A});u.push({t:g.type,c:x.class||"",s:x.subclass||"",b:x.brunnel||"",h:x.render_height||0,r:L,x0:f,x1:v,z0:y,z1:_})}}await new Promise(m=>setTimeout(m))}return l}prune(t,e,n){for(let s of[this.v,this.d])for(let[r,o]of s)o.z===14&&o.ok&&Math.max(Math.abs(o.x+.5-this.tx(t,14)),Math.abs(o.y+.5-this.ty(e,14)))>n&&s.delete(r)}};function Xx(i,t){if(t!==3)return i.map(n=>[n]);let e=[];for(let n of i){let s=0;for(let r=0;r<n.length-1;r++)s+=n[r].x*n[r+1].y-n[r+1].x*n[r].y;s>0||!e.length?e.push([n]):e[e.length-1].push(n)}return e}function mi(i){if(i.path)return i.path;let t=i.path=new Path2D;for(let e of i.r){t.moveTo(e[0],e[1]);for(let n=2;n<e.length;n+=2)t.lineTo(e[n],e[n+1]);i.t===3&&t.closePath()}return t}var Rc={leto:[["#b39a50",1.9,"#bfa353"],["#c0a75c",2,"#c9ad5c"],["#4f6a2b",2.7,"#557a2a",.75],["#a8a057",1.6,"#b0a558"],["#5a7a30",1.1,"#5f8a2e"],["#b49c62",.42,"#bfa566",.25,"balik"],["#a8922c",1.6,"#d6ae1e",.75],["#54682f",.9,"#4f7a2c",.75],["#7a6146",0]],jar:[["#4f8430",.9,"#4f9a2c",.25],["#5c9038",.75,"#5fa534",.25],["#765d43",0],["#c6b01f",1.8,"#e0c61c",.5],["#806749",0],["#568a32",.9,"#58963a"],["#7a6245",.4,"#5fa03a",.75],["#649540",.7,"#68a83c",.25],["#6b5540",0]],jesen:[["#a58f5b",.42,"#b59a5c",.25,"balik"],["#654f39",0],["#5a4634",0],["#94793f",2.5,"#a5864a",.75],["#6a6b3a",.32,"#5f9036",.25],["#5f7a38",.4,"#5a9434",.25],["#64783a",.8,"#6d8238"],["#705840",0],["#ab9560",.4,"#b89e62",.25]],zima:[["#58452f",0],["#64503a",0],["#5a6a38",.34,"#4f7a30",.25],["#4f6434",.36,"#4a7430",.25],["#948055",.4,"#a88f58",.25],["#87734a",.36,"#9c8450",.25],["#6f6a42",.45,"#7c7444"],["#523f2d",0],["#7d6845",.4,"#8f7748",.75]]},zi=Rc.leto,zu=()=>"juh",ku=i=>{zu=i},qx=[0,1,4,-1,4,5,-1,7,-1,8,-1,0,5,-1],Yx=[0,1,2,3,2,5,6,7,8,2,6,0],Ou=i=>{zi=Rc[i]||Rc.leto},Ac={residential:"#6d7b40",industrial:"#85827a",commercial:"#8a877e",retail:"#8a877e",quarry:"#a39a88",cemetery:"#62774a",school:"#788347",hospital:"#788347",kindergarten:"#788347",pitch:"#4c8a37",stadium:"#4c8a37",playground:"#8a8a55",railway:"#7d7566",bus_station:"#6a6a6a",dam:"#8e8c84",track:"#a5613f",military:"#6b7a45",parking:"#5a5b5d",parking_strk:"#918a7c"},nn={motorway:11,trunk:9,primary:8,secondary:7,tertiary:6.5,minor:5.4,service:4,track:2.8,path:1.6,chodnik:1.9},Fu={motorway:"#5a5b5e",trunk:"#5c5d60",primary:"#5e5f61",secondary:"#626263",tertiary:"#666665",minor:"#6d6c69",service:"#787570",track:"#84745a",path:"#93876e",chodnik:"#8d8b86"};function Bu(i,t,e,n,s,r,o,a,l){let c=e/r,h=p=>{p.setTransform(1,0,0,1,0,0),p.globalAlpha=1};h(i),h(t),i.fillStyle="#5d7a2f",i.fillRect(0,0,e,e),t.fillStyle="#ff0000",t.fillRect(0,0,e,e),i.setTransform(c,0,0,c,-n*c,-s*c),t.setTransform(c,0,0,c,-n*c,-s*c),i.lineCap=t.lineCap="round",i.lineJoin=t.lineJoin="round";let u=(p,f)=>{for(let v of o)for(let y of v[p]||[])y.x1>n-8&&y.x0<n+r+8&&y.z1>s-8&&y.z0<s+r+8&&f(y)},d=(p,f,v)=>{let y=mi(p);i.fillStyle=f,i.fill(y,"evenodd"),v&&(t.fillStyle=v,t.fill(y,"evenodd"))};u("landuse",p=>{p.t===3&&Ac[p.c]&&d(p,Ac[p.c],p.c==="residential"||p.c==="cemetery"||p.c==="school"?"#d00000":"#000000")});let m=p=>u("landcover",f=>{f.t!==3||(f.c==="wood"?2:f.c==="farmland"?0:1)!==p||(f.c==="wood"?d(f,"#3b4423","#0000ff"):f.c==="farmland"?Ic(i,t,f,n,s,r,l):f.c==="rock"||f.c==="sand"?d(f,"#94907f","#000000"):f.c==="wetland"?d(f,"#5b6b35","#c80000"):d(f,"#5d7a2f","#ff0000"))});m(0),m(1),m(2),u("landuse",p=>{p.t===3&&(p.c==="pitch"||p.c==="quarry"||p.c==="parking"||p.c==="parking_strk")&&d(p,Ac[p.c],"#000000")});let g=(p,f,v,y,_)=>{let L=mi(p);_&&i.setLineDash(_),i.strokeStyle=v,i.lineWidth=f,i.stroke(L),i.setLineDash([]),y&&(t.strokeStyle=y,t.lineWidth=f,t.stroke(L))};u("waterway",p=>{if(p.t!==2||p.b==="tunnel")return;let f=p.c==="river"?9:p.c==="canal"?5:p.c==="stream"?2.4:1.4;g(p,f+3,"#56682f","#000000"),g(p,f,"#2f4a4a","#00ff00")}),u("water",p=>{p.t===3&&p.b!=="tunnel"&&d(p,"#2f4a4a","#00ff00")});for(let[p]of a){i.strokeStyle="#7c745f",t.strokeStyle="#000000",i.lineWidth=t.lineWidth=9;for(let f of[i,t])f.beginPath(),f.moveTo(p[0],p[1]),f.lineTo(p[2],p[3]),f.stroke()}let x=[];u("transportation",p=>{p.t===2&&nn[p.c]&&!p.b&&x.push(p)}),x.sort((p,f)=>nn[p.c]-nn[f.c]);for(let p of x){let f=nn[p.c];f<2&&!l||g(p,f+(f>3?2:1),f>3?"#80795f":"#6f7440","#000000")}for(let p of x){let f=nn[p.c];g(p,f,Fu[p.c],"#000000"),l&&p.c==="track"&&g(p,.7,"#6d7a3a"),l&&f>=6.5&&(g(p,f-.5,"#c9c8c0"),g(p,f-.9,Fu[p.c]),g(p,.16,"#d8d7cf",null,f>9?[6,12]:[3,6]))}u("building",p=>{if(p.t===3){let f=mi(p);i.strokeStyle="#7f7a68",i.lineWidth=1.6,i.stroke(f),i.fillStyle="#6b675c",i.fill(f),t.fillStyle=t.strokeStyle="#000000",t.lineWidth=2.4,t.stroke(f),t.fill(f)}})}function Cc(i){if(i.an!==void 0)return i.an;let t=i.r[0],e=0,n=0;for(let s=2;s<t.length;s+=2){let r=t[s]-t[s-2],o=t[s+1]-t[s-1],a=r*r+o*o;a>e&&(e=a,n=Math.atan2(o,r))}return i.an=Math.round(n/.2618)*.2618}function Pc(i,t,e,n){let s=(i.mi=i.mi||zu(i.r[0][0],i.r[0][1]))==="juh"?Yx:qx,r=Cc(i),o=Math.cos(r),a=Math.sin(r),l=430,c=88,h=[],u=1e9,d=-1e9,m=1e9,g=-1e9;for(let[x,p]of[[t,e],[t+n,e],[t,e+n],[t+n,e+n]]){let f=x*o+p*a,v=-x*a+p*o;u=Math.min(u,f),d=Math.max(d,f),m=Math.min(m,v),g=Math.max(g,v)}for(let x=Math.floor(m/c);x*c<g;x++){let p=Se(x,7)%300;for(let f=Math.floor((u-p)/l);f*l+p<d;f++){let v=Se(f,x);h.push({x:f*l+p,z:x*c,h:v,id:s[v%s.length],L:l,W:c,ca:o,sa:a,u0:u,u1:d,v0:m,v1:g})}}return h}function Ic(i,t,e,n,s,r,o){let a=Pc(e,n,s,r),l=mi(e);if(!a.length)return;let{ca:c,sa:h}=a[0];t.fillStyle="#000000",t.fill(l,"evenodd"),i.save(),i.clip(l,"evenodd"),t.save(),t.clip(l,"evenodd"),i.transform(c,h,-h,c,0,0),t.transform(c,h,-h,c,0,0);for(let{x:u,z:d,h:m,id:g,L:x,W:p,u0:f,u1:v,v0:y,v1:_}of a){if(g<0){i.fillStyle="#5d7a2f",i.fillRect(u,d,x+.3,p+.3),t.fillStyle="#ff0000",t.fillRect(u,d,x+.3,p+.3);continue}let L=zi[g],S=Math.max(u,f),A=Math.min(u+x,v),R=Math.max(d,y-2),b=Math.min(d+p,_+2);i.fillStyle=L[0],i.fillRect(u,d,x+.3,p+.3),L[1]&&(t.fillStyle=`rgb(${64+g*8},0,0)`,t.fillRect(u+1,d+1.6,x-2,p-1.6));let M=()=>{i.fillStyle="#5d7a2f",i.fillRect(S,d,A-S,1.6),i.fillRect(u,R,1,b-R),t.fillStyle="#ff0000",t.fillRect(S,d,A-S,1.6),t.fillRect(u,R,1,b-R)};if(A<=S)continue;if(!o){M();continue}for(let F=0;F<16;F++){let z=Se(m%9973+F*31,F*17+5),V=u+z%x,Q=d+(z>>>9)%p,Z=9+(z>>>16)%26;if(!(V+Z*2<S||V-Z*2>A)){i.fillStyle=z&1?"rgba(30,22,8,.075)":"rgba(255,240,190,.07)";for(let j of[1,.72,.45])i.beginPath(),i.ellipse(V,Q,Z*2*j,Z*.8*j,0,0,6.3),i.fill()}}let T=L[1]===0||L[3]===.75,I=T?.9:.6,E=u+9,U=u+x-9,w=Math.max(S,E),C=Math.min(A,U);i.fillStyle=L[1]===0?"rgba(24,16,8,.34)":T?"rgba(48,36,16,.36)":"rgba(40,34,14,.15)";for(let F=d+1.6;F<d+p;F+=I)F>R&&F<b&&i.fillRect(w,F,Math.max(0,C-w),I*.45);if(L[1]===0){i.fillStyle="rgba(190,160,120,.13)";for(let F=d+2.05;F<d+p;F+=I)F>R&&F<b&&i.fillRect(w,F,Math.max(0,C-w),I*.3);i.fillStyle="rgba(20,14,8,.18)";for(let F=d+1.6;F<d+p;F+=9)F>R-1&&F<b&&i.fillRect(w,F,Math.max(0,C-w),.7)}i.fillStyle="rgba(36,28,12,.22)";for(let[F,z]of[[u,E],[U,u+x]])for(let V=Math.max(F,S-1);V<Math.min(z,A);V+=I)i.fillRect(V,R,I*.45,b-R);if(L[1]){i.fillStyle="rgba(70,54,28,.5)";for(let F=d+13;F<d+p;F+=24)for(let z of[0,1.9])i.fillRect(w,F+z,Math.max(0,C-w),.5)}M()}i.restore(),t.restore()}var Xs={uSn:{value:new Qt(9999,0)},uAlt:{value:0},uRok:{value:new W(0,0,0)},uMok:{value:0},uKraj:{value:0}},gi=`
uniform vec2 uSn; uniform float uAlt,uMok;
float snehN(float n,float y){ float c=uSn.y*smoothstep(uSn.x-110.0,uSn.x+140.0,y+uAlt+(n-0.5)*170.0), t=mix(0.86,-0.12,c); return smoothstep(t,t+0.2,n)*step(0.01,c); }
float sneh(vec3 w,float ny){ return snehN(mtN(w.xz*0.013)*0.4+mtN(w.xz*0.09)*0.3+mtN(w.xz*0.8)*0.3,w.y)*smoothstep(0.3,0.7,ny); }
const vec3 SNF=vec3(0.76,0.81,0.88);`;function qs(i,t,e,n){let s=i.onBeforeCompile;return i.customProgramCacheKey=()=>"sneh-"+t,i.onBeforeCompile=(r,o)=>{s&&s.call(i,r,o),Object.assign(r.uniforms,Xs),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 sw=vec4(transformed,1.0);
#ifdef USE_INSTANCING
sw=instanceMatrix*sw;
#endif
vSw=(modelMatrix*sw).xyz; vSy=inverseTransformDirection(transformedNormal,viewMatrix).y; }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`+n+gi).replace("#include <alphatest_fragment>",`diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vSw,vSy)*${e.toFixed(2)});
#include <alphatest_fragment>`)},i}var hn=-.6;function vn(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Se=(i,t)=>(Math.imul(i,73856093)^Math.imul(t,19349663))>>>0,Cn=`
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
}`;function Gu(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new en(s);return n&&(r.colorSpace=be),r.anisotropy=8,r}function Wu(){let i=vn(7),t=Gu(512,512,(e,n)=>{e.fillStyle="#b4b4b4",e.fillRect(0,0,n,n);for(let s=0;s<16e3;s++){let r=i()*n,o=i()*n,a=4+i()*12,l=i()*6.28,c=90+i()*165|0;e.strokeStyle=`rgba(${c},${c},${c*.9|0},.55)`,e.lineWidth=.8+i();for(let h of[0,-n,n])for(let u of[0,-n,n])r+h<-14||r+h>n+14||o+u<-14||o+u>n+14||(e.beginPath(),e.moveTo(r+h,o+u),e.lineTo(r+h+Math.cos(l)*a,o+u+Math.sin(l)*a),e.stroke())}},!1);return t.wrapS=t.wrapT=Qi,t}var $o=class{constructor(t,e,n,s){this.scene=t,this.net=e,this.blocked=n,this.land=s,this.T=24,this.tiles=new Map,this.pool=[],this.density=4,this.R=3;let r=[],o=[],a=vn(3);for(let l=0;l<7;l++){let c=a()*6.28,h=a()*.2,u=Math.cos(c)*h,d=Math.sin(c)*h,m=a()*6.28,g=.012+a()*.012,x=.55+a()*.45,p=.1+a()*.16,f=Math.cos(m)*g,v=Math.sin(m)*g,y=-Math.sin(m)*p,_=Math.cos(m)*p,L=[[u-f,0,d-v],[u+f,0,d+v],[u-f*.8+y*.3,.55*x,d-v*.8+_*.3],[u+f*.8+y*.3,.55*x,d+v*.8+_*.3],[u+y,x,d+_]];for(let S of[0,1,2,2,1,3,2,3,4])r.push(...L[S]),o.push(L[S][1])}this.base={pos:new Ct(r,3),nor:new Ct(r.map((l,c)=>c%3===1?1:0),3)},this.u={uT:{value:0},uR:{value:60}},this.rok(),Object.assign(this.u,Xs),this.mat=new We({side:Le}),this.mat.onBeforeCompile=l=>{Object.assign(l.uniforms,this.u),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 inst; attribute float ih; attribute vec3 ic; uniform float uT,uR; varying vec3 vG;`+Cn+gi).replace("#include <begin_vertex>",`float ca=cos(inst.z),sa=sin(inst.z); vec3 transformed=vec3(position.x*ca-position.z*sa,position.y,position.x*sa+position.z*ca);
          vec2 wb=(modelMatrix*vec4(inst.x,0.0,inst.y,1.0)).xz; float dd=distance(wb,cameraPosition.xz);
          float sk=sneh(vec3(wb.x,ih,wb.y),1.0), sc=inst.w*(1.0-smoothstep(uR*0.62,uR,dd))*(1.0-0.5*sk)*(ic.x<0.0?1.0-0.35*uRok.x:1.0); transformed*=vec3(1.0,0.34,1.0)*sc;
          float wi=sin(uT*1.7+wb.x*0.35+wb.y*0.21)*0.5+sin(uT*3.9+wb.x*1.3)*0.2; transformed.xz+=vec2(wi,wi*0.6)*position.y*position.y*0.12*sc;
          transformed.xz+=inst.xy; transformed.y+=ih; float fl=mtH(floor(wb*7.0)); vG=ic.x<0.0?meadow(wb)*(0.55+1.15*position.y):ic*(0.5+0.75*position.y); if(uRok.x+uRok.y<0.5&&ic.x<0.0&&position.y>0.72&&fl>0.955&&mtN(wb*0.05)>0.48) vG=fl>0.985?vec3(0.75,0.74,0.7):fl>0.968?vec3(0.72,0.55,0.05):vec3(0.42,0.2,0.5); vG=mix(vG,SNF,sk*0.45);`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.0,1.0,0.0);"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;`).replace("#include <color_fragment>","diffuseColor.rgb=vG;").replace("#include <normal_fragment_begin>",Kt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}rok(){let t=new Nt;this.crops=zi.map(([e,n,s])=>n?[...t.set(s||e).toArray().map(r=>r*1.12),n]:null)}clear(){for(let t of this.tiles.values())this.scene.remove(t),t.geometry.dispose();this.tiles.clear()}set(t,e){this.clear(),this.density=t,this.R=e,this.u.uR.value=e*this.T}build(t,e){let n=this.T,s=vn(Se(t,e)),r=Math.round(n*n*this.density),o=new Float32Array(r*4),a=new Float32Array(r),l=new Float32Array(r*3),c=0,h=0,u=t*n,d=e*n,m=this.net.around(u+n/2,d+n/2,n).filter(_=>Ui.segDist(_,u+n/2,d+n/2)<n*.75+4),g=this.blocked(u+n/2,d+n/2,n),x=this.land.riadky(u+n/2,d+n/2),p=Math.cos(x||0),f=Math.sin(x||0);for(let _=0;_<r;_++){let L=s()*n,S=s()*n,A=s()*6.28,R=.6+s()*.8,b=!0;if(x!==null){let I=this.land.at(u+L,d+S),E=I&&I[1]>=60&&I[1]<140?Math.round((I[1]-64)/8):-1,U=E>=0&&zi[E]&&zi[E][3];if(U){let w=u+L,C=d+S,F=w*p+C*f,z=Math.round((-w*f+C*p)/U)*U+(s()-.5)*U*.22;L=F*p-z*f-u,S=F*f+z*p-d}}for(let I of m)if(Ui.segDist(I,u+L,d+S)<3){b=!1;break}b&&g&&(b=!g(u+L,d+S));let M=b?this.land.at(u+L,d+S):null,T=M&&M[1]>=60&&M[1]<140?this.crops[Math.round((M[1]-64)/8)]:null;if(M&&(M[1]>150||T)){let I=c/4;a[I]=M[0],h=M[0],T?(l[3*I]=T[0],l[3*I+1]=T[1],l[3*I+2]=T[2]):l[3*I]=-1,o[c++]=L,o[c++]=S,o[c++]=A,o[c++]=T?R*T[3]:R}}let v=new rs;v.setAttribute("position",this.base.pos),v.setAttribute("normal",this.base.nor),v.setAttribute("inst",new Sn(o.subarray(0,c),4)),v.setAttribute("ic",new Sn(l.subarray(0,c/4*3),3)),v.setAttribute("ih",new Sn(a.subarray(0,c/4),1)),v.instanceCount=c/4,v.boundingSphere=new wn(new W(n/2,h,n/2),n*1.1);let y=new se(v,this.mat);return y.position.set(u,-.03,d),y.receiveShadow=!0,y.visible=c>0,y}update(t,e){if(this.u.uT.value+=e,!this.density)return;let n=Math.floor(t.x/this.T),s=Math.floor(t.z/this.T),r=0;if(t.y-this.land.y(t.x,t.z,t.y)>40){for(let o of this.tiles.values())o.visible=!1;return}for(let o=0;o<=this.R&&r<2;o++)for(let a=-o;a<=o&&r<2;a++)for(let l=-o;l<=o&&r<2;l++){if(Math.max(Math.abs(a),Math.abs(l))!==o)continue;let c=n+a+","+(s+l);if(!this.tiles.has(c)&&this.land.at((n+a+.5)*this.T,(s+l+.5)*this.T)){let h=this.build(n+a,s+l);this.tiles.set(c,h),this.scene.add(h),r++}}for(let[o,a]of this.tiles){let[l,c]=o.split(",").map(Number);Math.max(Math.abs(l-n),Math.abs(c-s))>this.R+1&&(this.scene.remove(a),a.geometry.dispose(),this.tiles.delete(o))}}};function Ys(i,t){let e=vn(i==="needle"||i==="mak"?11:23);return Gu(256,256,(n,s)=>{if(n.clearRect(0,0,s,s),i==="needle"||i==="mak"){let r=i==="needle"?[52,84,44]:t==="zima"?null:t==="jesen"?[186,138,38]:t==="jar"?[116,158,62]:[92,128,58],o=(a,l,c,h,u)=>{let d=a+Math.cos(c)*h,m=l+Math.sin(c)*h;if(n.strokeStyle=r?"#4a3a28":"#7a6650",n.lineWidth=(r?2.5:4.5)-u,n.beginPath(),n.moveTo(a,l),n.lineTo(d,m),n.stroke(),r)for(let g=0;g<h/1.6;g++){let x=g/(h/1.6),p=a+(d-a)*x,f=l+(m-l)*x,v=.7+e()*.5;n.strokeStyle=`rgb(${r[0]*v|0},${r[1]*v|0},${r[2]*v|0})`,n.lineWidth=1.8;for(let y of[-1,1]){let _=c+y*(.7+e()*.4),L=9+e()*7;n.beginPath(),n.moveTo(p,f),n.lineTo(p+Math.cos(_)*L,f+Math.sin(_)*L),n.stroke()}}if(u<1)for(let g=1;g<9;g++)for(let x of[-1,1])o(a+(d-a)*g/9,l+(m-l)*g/9,c+x*.85,h*.42*(1.1-g/9),u+1)};o(6,s/2,0,s-24,0)}else if(i==="tuft")for(let r=0;r<34;r++){let o=e()*6.28,a=Math.sqrt(e())*s*.3,l=s/2+Math.cos(o)*a,c=s/2+Math.sin(o)*a,h=.62+e()*.55;for(let u=0;u<46;u++){let d=e()*6.28,m=s*(.09+e()*.09);n.strokeStyle=`rgb(${66*h*(.85+e()*.3)|0},${100*h|0},${52*h|0})`,n.lineWidth=2,n.beginPath(),n.moveTo(l,c),n.lineTo(l+Math.cos(d)*m,c+Math.sin(d)*m),n.stroke()}}else if(t==="zima"){let r=(o,a,l,c,h)=>{let u=o+Math.cos(l)*c,d=a+Math.sin(l)*c,m=.8+e()*.4;if(n.strokeStyle=`rgb(${122*m|0},${108*m|0},${94*m|0})`,n.lineWidth=h,n.beginPath(),n.moveTo(o,a),n.lineTo(u,d),n.stroke(),c>16)for(let g=0;g<3;g++){let x=.35+e()*.65;r(o+(u-o)*x,a+(d-a)*x,l+(e()-.5)*1.9,c*(.45+e()*.25),Math.max(1.8,h*.66))}};for(let o=0;o<5;o++)r(s/2,s/2,o/5*6.28+e()*.5,s*(.27+e()*.1),4)}else{let r=t==="jesen"?[[196,120,34],[176,86,28],[206,158,50],[140,110,42]]:t==="jar"?[[108,150,52],[122,164,62]]:[[88,122,46]];for(let o=0;o<(t==="jesen"?170:230);o++){let a=e()*6.28,l=Math.sqrt(e())*s*.43,c=s/2+Math.cos(a)*l,h=s/2+Math.sin(a)*l,u=.65+e()*.6,d=8+e()*8;n.save(),n.translate(c,h),n.rotate(e()*6.28);let m=r[e()*r.length|0];n.fillStyle=`rgb(${m[0]*u|0},${m[1]*u|0},${m[2]*u|0})`,n.beginPath(),n.ellipse(0,0,d,d*.55,0,0,6.3),n.fill(),n.strokeStyle="rgba(210,230,150,.25)",n.beginPath(),n.moveTo(-d,0),n.lineTo(d,0),n.stroke(),n.restore()}}})}var Zs=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}quad(t,e,n,s,r){let o=this.p.length/3;for(let[a,l]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let c=t.clone().addScaledVector(e,a).addScaledVector(n,l);this.p.push(c.x,c.y,c.z);let h=typeof s=="function"?s(c):s;this.n.push(h.x,h.y,h.z),this.uv.push(a/2+.5,l/2+.5),this.c.push(r[0],r[1],r[2])}this.i.push(o,o+1,o+2,o,o+2,o+3)}geo(){let t=new oe;return t.setAttribute("position",new Ct(this.p,3)),t.setAttribute("normal",new Ct(this.n,3)),t.setAttribute("uv",new Ct(this.uv,2)),t.setAttribute("color",new Ct(this.c,3)),t.setIndex(this.i),t}},he=(i,t,e)=>new W(i,t,e);function Rr(i,t={}){let e=vn(i),n=t.H||15,s=new Zs;for(let r=1.2;r<n-.2;r+=(.42+(n-r)*.018)*(t.st||1)){let o=1-r/n,a=.35+(t.w||3.3)*Math.pow(o,t.e||.85),l=Math.max(4,Math.round(5+o*5)),c=e()*6.28;for(let h=0;h<l;h++){let u=c+(h+e()*.5)/l*6.28,d=a*(.8+e()*.35),m=-.28-o*.22+e()*.12,g=he(Math.cos(u)*Math.cos(m),Math.sin(m),Math.sin(u)*Math.cos(m)),x=he(-Math.sin(u),(e()-.5)*.5,Math.cos(u)).normalize(),p=.75+e()*.3,f=he(Math.cos(u)*.75,.75,Math.sin(u)*.75).normalize(),v=.8+.5*(1-o)*e();s.quad(g.clone().multiplyScalar(d/2).add(he(0,r,0)),g.multiplyScalar(d/2),x.multiplyScalar(d*.36*p),f,[v,v,v])}}return s.quad(he(0,n-.5,0),he(0,.8,0),he(.3,0,0),he(0,1,0),[1,1,1]),s.quad(he(0,n-.5,0),he(0,.8,0),he(0,0,.3),he(0,1,0),[1,1,1]),{leaf:s.geo(),trunk:new jn(.03,.24,n,7).translate(0,n/2,0),tex:t.tex||"needle",H:n,W:8,bark:t.bark}}function xi(i,t,e,n={}){let s=vn(i),r=new Zs,o=[],a=(n.t||[1,1,1]).map(m=>m*1.3),[l,c]=n.y||[.42,.36];for(let m=0;m<(n.n||9);m++){let g=s()*6.28,x=m?e*.27*(.5+s()*.7):0;o.push([he(Math.cos(g)*x,t*(l+s()*c),Math.sin(g)*x),e*(.2+s()*.1)*(n.b||1)])}let h=he(0,t*.56,0),u=n;if(n.vis)for(let m=0;m<90;m++){let g=s()*6.28,x=e*(.28+s()*.2),p=he(Math.cos(g)*x,t*(.2+s()*.4),Math.sin(g)*x),f=.7+s()*.35;r.quad(p,he(-Math.sin(g)*.45,0,Math.cos(g)*.45),he(Math.cos(g)*.12,1.25,Math.sin(g)*.12),he(Math.cos(g),.5,Math.sin(g)).normalize(),[f*a[0],f*a[1],f*a[2]])}for(let[m,g]of o)for(let x=0;x<(u.f||44);x++){let p=he(s()-.5,s()-.42,s()-.5).normalize(),f=m.clone().addScaledVector(p,g*(.72+s()*.35)),v=.62+s()*.5,y=he(s()-.5,s()-.5,s()-.5).cross(p).normalize(),_=p.clone().cross(y).normalize().addScaledVector(p,(s()-.5)*.9).normalize(),L=.62+.55*Math.min(1,f.distanceTo(h)/(e*.46));r.quad(f,y.multiplyScalar(v),_.multiplyScalar(v),f.clone().sub(h).normalize().lerp(p,.4).add(he(0,.25,0)).normalize(),[L*(.92+s()*.16)*a[0],L*a[1],L*.9*a[2]])}let d=u.k||1;return{leaf:r.geo(),trunk:new jn(.13*d,.3*d,t*.6,7).translate(0,t*.3,0),tex:"leaf",H:t*1.02,W:e*1.15,bark:u.bark}}function Zx(i){let t=vn(i),e=16,n=new Zs,s=[],r=new ke,o=a=>he(Math.sin(a*.35)*.12,a,Math.cos(a*.29)*.1-.1);for(let a=0;a<9;a++){let l=o(e*a*.1),c=o(e*(a+1)*.1),h=c.clone().sub(l),u=h.length();r.geo(new jn(.25-(a+1)*.019,.25-a*.019,u,8,1,!0),16777215,new re().compose(l.add(c).multiplyScalar(.5),new He().setFromUnitVectors(he(0,1,0),h.normalize()),he(1,1,1)))}for(let a=0;a<11;a++){let l=a/10,c=a*2.4+t()*.7,h=e*(.55+l*.37),u=a===10?0:2.15*Math.sqrt(1-l*.72)*(.75+t()*.3),d=he(Math.cos(c)*u,h+.5,Math.sin(c)*u),m=1.45-l*.35+t()*.2;s.push([d,m]);let g=o(h-.55);u&&r.rod([g.x,g.y,g.z],[d.x*.85,d.y-.2,d.z*.85],.05,16777215,5)}for(let[a,l]of s)for(let c=0;c<40;c++){let h=t()*6.28,u=t()*1.35-.35,d=Math.sqrt(Math.max(0,1-Math.min(1,u)**2)),m=he(Math.cos(h)*d,Math.min(1,u),Math.sin(h)*d),g=a.clone().add(he(m.x*l,m.y*l*.52,m.z*l).multiplyScalar(.62+t()*.4)),x=.4+t()*.2,p=he(t()-.5,t()-.5,t()-.5).cross(m).normalize(),f=m.clone().cross(p).normalize().addScaledVector(m,(t()-.5)*1.1).normalize(),v=.6+.42*(m.y*.5+.5)+t()*.12;n.quad(g,p.multiplyScalar(x),f.multiplyScalar(x),m.clone().add(he(0,.55,0)).normalize(),[v*.98,v,v*1.02])}return{leaf:n.geo(),trunk:r.build(),tex:"tuft",H:e*1.01,W:7.4,bark:9066040}}var $x=i=>{let t=xi(i,11.5,5.4);return t.trunk=new jn(.07,.17,8.4,7).translate(0,4.2,0),t.bark=13223611,t};function jx(i){let t=vn(i),e=new Zs;for(let n=0;n<150;n++){let s=t()*6.28,r=Math.sqrt(t())*2.4,o=.25+(1-(r/2.6)**2)*1.5*(.5+t()*.5),a=he(Math.cos(s)*r*.4,1,Math.sin(s)*r*.4).normalize(),l=he(t()-.5,t()-.5,t()-.5).cross(a).normalize(),c=a.clone().cross(l).addScaledVector(a,.6+t()*.5).normalize(),h=.55+o*.28+t()*.12;e.quad(he(Math.cos(s)*r,o,Math.sin(s)*r),l.multiplyScalar(.5),c.multiplyScalar(.5),a,[h*.95,h,h*.9])}return{leaf:e.geo(),trunk:new jn(.05,.1,.8,5).translate(0,.4,0),tex:"tuft",H:2.3,W:5.6}}var Hu=[2,3,4,6,8,9,10,11,15].map(i=>"dr=="+i+".0").join("||"),Xu="float prel(vec2 p){ return fract(52.9829189*fract(dot(floor(p),vec2(0.06711056,0.00583715)))); }",Jx="smoothstep(uNr-46.0,uNr-8.0,distance(";function Vu(i,t,e){let n=i.onBeforeCompile,s=i.customProgramCacheKey;return i.customProgramCacheKey=()=>"prel-"+e+(e==="kmen"?"":s.call(i)),i.onBeforeCompile=(r,o)=>{n&&n.call(i,r,o),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uNr; uniform vec3 uAt; varying float vFd;`).replace("#include <project_vertex>",`#include <project_vertex>
vFd=0.0;
#ifdef USE_INSTANCING
vFd=${Jx}(modelMatrix*vec4(instanceMatrix[3].xyz,1.0)).xz,uAt.xz));
#endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vFd; `+Xu).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd>0.0&&prel(gl_FragCoord.xy)<vFd) discard;`)},i}var jo=class{constructor(t,e){this.scene=e,this.nearR=110,this.CAP=1500,this.last=null,this.u={uNr:{value:110},uAt:{value:new W(1e9,0,0)},uHole:{value:0}};let n={needle:Ys("needle"),leaf:Ys("leaf"),tuft:Ys("tuft"),mak:Ys("mak")},s=r=>Vu(new We({color:r||5062451}),this.u,"kmen");this.types=[Rr(1),Rr(2),xi(5,11,8.5),xi(8,8,7),xi(9,2.2,2.8),Zx(3),$x(12),Rr(21),xi(31,21,4.6,{n:15,y:[.12,.78],b:1.25,f:26,t:[.95,1.02,.95]}),xi(33,16,13,{n:13,b:.95,f:46,t:[.86,.92,.85],k:1.7}),xi(35,9.5,9,{n:8,y:[.5,.3],f:34,vis:1,t:[1.12,1.12,1.1],k:1.5}),xi(37,12.5,7.6,{n:8,y:[.5,.36],b:.85,f:30,t:[1.18,1.12,.85],bark:6181186}),Rr(39,{H:16,st:1.5,w:2.9,e:.7,tex:"mak",bark:7033152}),jx(41),Rr(43,{H:18,w:2.7,e:.55,bark:7828330}),xi(45,4.6,4.8,{n:6,y:[.5,.26],f:30,t:[1.05,1.08,.95],k:.6})].map(r=>{let o=new We({map:n[r.tex],alphaTest:.42,side:Le,vertexColors:!0});o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",Kt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},qs(o,"list"+(r.tex==="leaf"?1:2),r.tex==="leaf"||r.tex==="mak"?.55:.8,Cn),Vu(o,this.u,"list");let a=(l,c)=>{let h=new Rn(l,c,this.CAP);return h.count=0,h.frustumCulled=!1,h.castShadow=h.receiveShadow=!0,e.add(h),h};return{...r,map:n[r.tex],leafM:a(r.leaf,o),trunkM:a(r.trunk,s(r.bark))}}),this.renderer=t,this.atlas(t)}rok(t){if(this.obd===t)return;this.obd=t;let e={leaf:Ys("leaf",t),mak:Ys("mak",t)};for(let n of this.types)e[n.tex]&&(n.map=e[n.tex],n.leafM.material.map=n.map);this.kresliAtlas(),this.last=null}atlas(t){let s=this.types.length,r=new zn(192*s,512,{type:os,generateMipmaps:!0,minFilter:ci,samples:4}),o=new Nt;this.kresliAtlas=()=>{let m=t.getClearAlpha();t.getClearColor(o),t.setRenderTarget(r),t.setClearColor(2898968,0),t.clear(),this.types.forEach((g,x)=>{let p=new Li,f=new zs(-g.W/2,g.W/2,g.H,0,.1,60);f.position.set(0,0,30),p.add(new se(g.leaf,new Ge({map:g.map,alphaTest:.35,side:Le,vertexColors:!0})),new se(g.trunk,new Ge({color:g.bark||5062451}))),r.viewport.set(x*192+6,0,180,512),r.scissor.set(x*192,0,192,512),r.scissorTest=!0,t.setRenderTarget(r),t.render(p,f)}),r.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(o,m)},this.kresliAtlas();let a=[],l=[],c=[],h=[];for(let[m,g]of[[1,0],[0,1]]){let x=a.length/3;for(let[p,f]of[[-1,0],[1,0],[1,1],[-1,1]]){a.push(m*p/2,f,g*p/2);let v=he(m*p*.6,.35+f*.6,g*p*.6).normalize();l.push(v.x,v.y,v.z),c.push(p/2+.5,f)}h.push(x,x+1,x+2,x,x+2,x+3)}this.quad={p:new Ct(a,3),n:new Ct(l,3),uv:new Ct(c,2),ix:h};let u=this.impM=new We({map:r.texture,alphaTest:.3,side:Le}),d=this.types.map(m=>`vec2(${m.W.toFixed(2)},${m.H.toFixed(2)})`).join(",");u.onBeforeCompile=m=>{Object.assign(m.uniforms,this.u,Xs),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
${Cn}${gi}
attribute vec4 ia; attribute vec3 ib; uniform float uNr; uniform vec3 uAt; varying float vT; varying float vSk; varying float vFd; varying float vLi; const vec2 WH[${s}]=vec2[${s}](${d});`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((ib.x+0.03125+uv.x*0.9375)/${s}.0,uv.y); vT=ib.z;`).replace("#include <beginnormal_vertex>","float cr=cos(ib.y),sr=sin(ib.y); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);").replace("#include <begin_vertex>","vec2 wh=WH[int(ib.x+0.5)]*ia.w; vec3 transformed=vec3(position.x*wh.x,position.y*wh.y,position.z*wh.x); transformed.xz=vec2(transformed.x*cr-transformed.z*sr,transformed.x*sr+transformed.z*cr); vec3 wb=(modelMatrix*vec4(ia.xyz,1.0)).xyz; float nd=distance(wb.xz,uAt.xz); if(nd<uNr-46.0) transformed*=0.0; vFd=uNr>50.0?smoothstep(uNr-46.0,uNr-8.0,nd):1.0; transformed+=ia.xyz; { float dr=floor(ib.x+0.5); vLi=("+Hu+")?1.0:0.0; vSk=sneh(wb,1.0)*(("+Hu+")?0.34:0.52)*(0.45+0.55*position.y); }"),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying float vT; varying float vSk; varying float vFd; varying float vLi; `+Xu).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd<1.0&&prel(gl_FragCoord.xy)>=vFd) discard;`).replace("#include <map_fragment>",`#include <map_fragment>
float lm=dot(diffuseColor.rgb,vec3(0.33)); diffuseColor.rgb*=vT*mix(0.92,0.6,vLi); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.76,0.81,0.88),vSk*(0.55+0.45*smoothstep(0.02,0.12,lm)));`).replace("#include <normal_fragment_begin>",Kt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}between(t,e,n){let s=new Set,r=200,o=n[0]-t.x,a=n[1]-t.y,l=n[2]-t.z,c=o*o+l*l||1e-9,h=7;for(let u=Math.floor((Math.min(t.x,n[0])-h)/r);u<=Math.floor((Math.max(t.x,n[0])+h)/r);u++)for(let d=Math.floor((Math.min(t.z,n[2])-h)/r);d<=Math.floor((Math.max(t.z,n[2])+h)/r);d++){let m=e.ch.get(u+","+d);if(!(!m||!m.trees))for(let g of m.trees){let x=this.types[g[3]],p=x.W*g[4]*.5+1,f=((g[0]-t.x)*o+(g[2]-t.z)*l)/c;f=f<0?0:f>1?1:f,Math.hypot(t.x+o*f-g[0],t.z+l*f-g[2])<p&&t.y+a*f<g[1]+x.H*g[4]+.5&&s.add(g)}}return s}impostors(t,e,n,s){let r=new Float32Array(t.length*4),o=new Float32Array(t.length*3),a=new wn,l=1e9,c=-1e9;t.forEach((u,d)=>{r.set([u[0]-e,u[1],u[2]-n,u[4]],d*4),o.set([u[3],u[5],u[6]],d*3),l=Math.min(l,u[1]),c=Math.max(c,u[1]+20)});let h=new rs;return h.setAttribute("position",this.quad.p),h.setAttribute("normal",this.quad.n),h.setAttribute("uv",this.quad.uv),h.setIndex(this.quad.ix),h.setAttribute("ia",new Sn(r,4)),h.setAttribute("ib",new Sn(o,3)),h.instanceCount=t.length,a.center.set(100,(l+c)/2,100),a.radius=150+(c-l)/2,h.boundingSphere=a,s&&(a.radius=9e3,a.center.set(0,0,0),this.farM||(this.farM=this.impM.clone(),this.farM.onBeforeCompile=u=>{this.impM.onBeforeCompile(u),u.uniforms.uNr=this.u.uHole},this.farM.customProgramCacheKey=()=>"far")),new se(h,s?this.farM:this.impM)}update(t,e,n){let s=n?this.between(t,e,n):null,r=s?s.size+":"+[...s].reduce((f,v)=>f+v[0]*7+v[2],0).toFixed(1):"";if(this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=this.nearR,this.last&&this.last.key===r&&Math.hypot(t.x-this.last.x,t.z-this.last.z)<8)return;this.last={x:t.x,z:t.z,key:r};let o=this.nearR,a=200,l=new re,c=new He,h=he(0,1,0),u=he(0,0,0),d=he(1,1,1),m=new Nt,g=this.types.map(()=>0),x=Math.floor(t.x/a)*a,p=Math.floor(t.z/a)*a;for(let f=Math.floor((t.x-o)/a);f<=Math.floor((t.x+o)/a);f++)for(let v=Math.floor((t.z-o)/a);v<=Math.floor((t.z+o)/a);v++){let y=e.ch.get(f+","+v);if(!(!y||!y.trees))for(let _ of y.trees){if(s&&s.has(_)||Math.hypot(_[0]-t.x,_[2]-t.z)>=o||g[_[3]]>=this.CAP)continue;let L=this.types[_[3]],S=g[_[3]]++;c.setFromAxisAngle(h,_[5]),u.set(_[0]-x,_[1],_[2]-p),d.setScalar(_[4]),l.compose(u,c,d),m.setScalar(_[6]),L.leafM.setMatrixAt(S,l),L.leafM.setColorAt(S,m),L.trunkM.setMatrixAt(S,l)}}this.types.forEach((f,v)=>{for(let y of[f.leafM,f.trunkM])y.count=g[v],y.visible=g[v]>0,y.position.set(x,0,p),y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0)}),this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=o}};var Uc="0123456789/-,.abcdefABCDEFGHIJKL",ki=8,Lc=null;function qu(){if(Lc)return Lc;let i=document.createElement("canvas"),t=64,e=96;i.width=t*ki,i.height=e*4;let n=i.getContext("2d");n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.font="700 88px Arial, sans-serif",[...Uc].forEach((r,o)=>n.fillText(r,(o%ki+.5)*t,(Math.floor(o/ki)+.55)*e,t-6));let s=new en(i);return s.anisotropy=8,Lc=new We({alphaMap:s,alphaTest:.4,vertexColors:!0})}var Jo=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}text(t,e,n,s,r,o=9){t=[...String(t)].filter(u=>Uc.includes(u));let a=s*.6;a*t.length>o&&(s*=o/(a*t.length),a=o/t.length);let l=-n[1],c=n[0],h=new Nt(r);t.forEach((u,d)=>{let m=Uc.indexOf(u),g=(d-t.length/2)*a,x=g+a,p=m%ki/ki,f=1-Math.floor(m/ki)/4,v=[[g,-s/2,p,f-.25],[x,-s/2,p+1/ki,f-.25],[x,s/2,p+1/ki,f],[g,s/2,p,f]];for(let y of[0,1,2,0,2,3]){let[_,L,S,A]=v[y];this.p.push(e[0]+n[0]*_,e[1]+L,e[2]+n[1]*_),this.n.push(l,0,c),this.c.push(h.r,h.g,h.b),this.u.push(S,A)}})}get empty(){return!this.p.length}build(){let t=new oe;for(let[e,n,s]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])t.setAttribute(e,new Ct(n,s));return t}},$s=15856108,vi=1447962,Dc=9278102,Kx=12854813,Qx=15909376;function tv(i,t,e,n,s,r=2.45){for(let o of[1,-1]){let a=t-s*r*o,l=e+n*r*o;if(i.net.near(a,l,5)<r-.2)continue;let c=i.blocked(a,l,4);if(!(c&&c(a,l,.2)))return[a,l]}return null}function Yu(i,t,e,n,s,r){let o=e.t==="km",a=tv(n,e.x,e.z,e.fx,e.fz,e.t==="s"?2.75:2.45);if(!a||n.obj&&n.obj("znacka",a[0],a[1],e.y-.6,.6,3.2,{zt:e.t,v:e.v}))return;let l=a[0]-s,c=a[1]-r,h=e.y,u=[-e.fz,e.fx],d=Math.atan2(-e.fx,-e.fz),m=(f,v,y)=>[l+u[0]*f-e.fx*(y+.05),h+v,c+u[1]*f-e.fz*(y+.05)],g=(f,v=.035,y=Dc)=>i.rod([l,h+hn-.2,c],[l,h+f,c],v,y,6),x=(f,v,y,_)=>o?i.box(l,h+f,c,v,y,.075,_,d):i.box(...m(0,f,0),v,y,.03,_,d),p=(f,v,y,_,L)=>t.text(f,m(0,v,.025),u,y,_,L);if(o){let f=Math.floor(e.v/1e3),v=Math.round(e.v%1e3/100),y=v===0;g(y?1:.75);let _=y?1.15:.9,L=Math.max(.3,String(f).length*.15+.08);x(_,L,.52,$s);for(let S of[1,-1]){let A=.042*S,R=[u[0]*S,u[1]*S],b=[l-e.fx*A,0,c-e.fz*A];t.text(f,[b[0],h+_+.12,b[2]],R,.24,vi,L-.05),t.text(v,[b[0],h+_-.13,b[2]],R,.2,vi)}return}if(e.t==="v"){g(2.35),x(2.1,.5,.62,vi),i.box(...m(0,2.1,.006),.44,.56,.03,$s,d),p(e.v,2.1,.36,vi,.4);return}if(e.t==="w"){g(1.95);let f=(v,y,_)=>i.tri(m(-v,2.1+v*.62,y),m(0,2.1-v*1,y),m(v,2.1+v*.62,y),_);f(.52,.03,vi),f(.44,.036,Qx),i.tri(m(.52,2.42,0),m(0,1.58,0),m(-.52,2.42,0),Dc),t.text(e.v,m(0,2.17,.045),u,.26,vi,.46);return}if(e.t==="k"){for(let f=0;f<6;f++)i.rod([l,h+hn+f*.42,c],[l,h+hn+(f+1)*.42,c],.075,f%2?$s:Kx,8);return}if(e.t==="z"){g(1.75),x(1.75,1.5,.46,vi),i.box(...m(0,1.75,.006),1.44,.4,.03,$s,d);for(let f of[-.42,0,.42]){let v=(y,_)=>m(f+y,1.75+_,.026);i.quad(v(-.17,-.2),v(-.03,-.2),v(.17,.2),v(.03,.2),vi)}return}if(e.t==="s"){g(1.5,.05,$s);let f=Math.max(-.5,Math.min(.5,e.v/24));for(let v of[1,-1]){let y=f*v,_=.62,L=Math.cos(y)*_,S=Math.sin(y)*_,A=.055*v,R=(b,M)=>[l+u[0]*b*v-e.fx*A,h+1.35+M,c+u[1]*b*v-e.fz*A];i.quad(R(0,-.13),R(L,S-.13),R(L,S+.13),R(0,.13),$s),i.quad(R(0,.13),R(L,S+.13),R(L,S-.13),R(0,-.13),Dc),t.text(Math.abs(e.v),[l+u[0]*.3*v-e.fx*(A+.012*v),h+1.35+S*.48,c+u[1]*.3*v-e.fz*(A+.012*v)],[u[0]*v,u[1]*v],.19,vi)}}}function Zu(i,t,e,n,s){let r=e.rows.length,{mx:o,mz:a,Y:l,W:c,a:h}=s,u=[-h[1],h[0]],d=Math.atan2(-h[1],h[0]),m=(g,x,p)=>[o+h[0]*g+u[0]*x,l+p,a+h[1]*g+u[1]*x];if(e.n&&n%6===2){let x=Math.max(.5,e.n.length*.26+.16);i.box(...m(0,0,3),x,.52,.07,1196175,d);for(let p of[1,-1])t.text(e.n,m(0,.045*p,3),[-h[0]*p,-h[1]*p],.36,16777215,x-.1)}if(e.k===1&&n===Math.floor(r/2)&&c>1.9&&s.je("pristresok",2.1,2.8)){let x=Math.min(1.5,c-1),p=s.vol*(c/2-x/2-.12);for(let f of[-1.9,1.9])for(let v of[-x/2,x/2])i.rod(m(p+v,f,0),m(p+v,f,2.35),.04,5991024);i.box(...m(p,0,2.42),x+.35,.08,4.2,4082256,d).box(...m(p+(s.vol||1)*x/2,0,1.25),.03,1.8,3.8,10466491,d).box(...m(p+(s.vol||1)*(x/2-.3),0,.45),.4,.05,3,9067052,d);for(let f of[-1.9,1.9])i.box(...m(p,f,1.25),x,1.8,.03,10466491,d)}if(e.k===2&&n>r*.25&&n<r*.75&&c>2&&s.je("strecha",s.L/2,4.2)){let g=c-.5;i.box(...m(0,0,3.75),g,.12,s.L+.05,7173240,d).box(...m(0,0,3.62),.24,.16,s.L+.05,5002072,d);for(let x of[-1,1])i.box(...m(x*g/2,0,3.7),.05,.3,s.L+.05,5002072,d);n%2&&i.rod(m(0,0,0),m(0,0,3.7),.1,5002072,8)}}var js=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},un=200,ev=new W(0,1,0);function Nc(i,t,e){return i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; float qH(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float qN(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(qH(i),qH(i+vec3(1,0,0)),f.x),mix(qH(i+vec3(0,1,0)),qH(i+vec3(1,1,0)),f.x),f.y),mix(mix(qH(i+vec3(0,0,1)),qH(i+vec3(1,0,1)),f.x),mix(qH(i+vec3(0,1,1)),qH(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 qp=mod(vQ,vec3(2000.0)); diffuseColor.rgb*=${(1-e).toFixed(2)}+${(2*e).toFixed(2)}*(qN(qp*${t.toFixed(1)})*0.55+qN(qp*${(t*5.3).toFixed(1)})*0.45);`)},i}function nv(){let i=vn(5),t=512,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d");n.fillStyle="#3d3935",n.fillRect(0,0,t,t);for(let r=0;r<5200;r++){let o=i()*t,a=i()*t,l=4+i()*6,c=5+(i()*3|0),h=i()*6.28,u=92+i()*88,d=i()*16,m=[];for(let g=0;g<c;g++){let x=h+g/c*6.28,p=l*(.7+i()*.45);m.push([Math.cos(x)*p,Math.sin(x)*p*.85])}for(let g of[0,-t,t])for(let x of[0,-t,t]){let p=o+g,f=a+x;if(p<-12||p>t+12||f<-12||f>t+12)continue;let v=(y,_,L)=>{n.beginPath(),m.forEach((S,A)=>A?n.lineTo(p+S[0]*L+y,f+S[1]*L+_):n.moveTo(p+S[0]*L+y,f+S[1]*L+_)),n.closePath(),n.fill()};n.fillStyle="rgba(18,16,14,.75)",v(1.6,2,1.08),n.fillStyle=`rgb(${u+d|0},${u+d*.45|0},${u-5|0})`,v(0,0,1),n.fillStyle="rgba(255,250,240,.16)",v(-.8,-1,.6)}}let s=new en(e);return s.wrapS=s.wrapT=Qi,s.anisotropy=12,s.colorSpace=be,s}function Cr(i,t={}){let e=t.w||1024,n=t.h||192,s=document.createElement("canvas");s.width=e,s.height=n;let r=s.getContext("2d");r.fillStyle=t.bg||"#12408f",r.fillRect(0,0,e,n),t.frame!==!1&&(r.strokeStyle=t.fg||"#fff",r.lineWidth=n*.035,r.strokeRect(n*.06,n*.06,e-n*.12,n-n*.12)),r.fillStyle=t.fg||"#fff",r.textAlign="center",r.textBaseline="middle";let o=n*.56;do r.font=`700 ${o}px Arial, sans-serif`,o-=3;while(r.measureText(i).width>e*.9);r.fillText(i,e/2,n*.53);let a=new en(s);return a.colorSpace=be,a.anisotropy=8,new Jn({map:a,roughness:.5})}var Ko=class{constructor(t,e){this.scene=t,this.net=e,this.loaded=new Map,this.range=1700,this.lamps=[],this.m={ballast:new We({map:nv()}),top:new Jn({color:12172480,metalness:.95,roughness:.28}),side:Nc(new Jn({color:5978664,metalness:.2,roughness:.85}),1.5,.25),sleeper:Nc(new We({color:16777215}),2.5,.28),stat:Nc(new Jn({vertexColors:!0,roughness:.82,metalness:.05}),.9,.13),glow:new Ge({vertexColors:!0,fog:!1}),wire:new pi({color:2762790}),mast:new Jn({vertexColors:!0,roughness:.6,metalness:.35})},qs(this.m.ballast,"lozko",.62,Cn),qs(this.m.sleeper,"podval",.5,Cn),qs(this.m.stat,"stanica",.92,Cn),this.sleeperG=new $n(2.5,.2,.27),this.sleeperG.translate(0,-.27,0),this.mastG=this.mast(),this.reset()}mast(){let t=new ke,e=9212566,n=7024418;return t.box(.09,3.4,0,.03,8,.24,e).box(-.09,3.4,0,.03,8,.24,e).box(0,3.4,0,.18,8,.03,e).box(0,-.45,0,.7,.5,.7,10131344),t.rod([-.1,6.95,0],[-3.05,6.95,0],.028,e).rod([-.1,5.95,0],[-3.05,6.92,0],.024,e).rod([-1.55,6.42,0],[-2.7,5.78,0],.018,e).rod([-2.7,5.78,0],[-3.1,5.53,0],.014,e),t.rod([-.2,6.95,0],[-.55,6.95,0],.075,n,8).rod([-.2,5.98,0],[-.5,6.08,0],.075,n,8),t.build()}reset(){for(let t of this.loaded.values())this.dispose(t);this.loaded.clear(),this.pieces=new Map,this.platforms=[],this.buildings=[],this.crossings=[],this.lamps=[],this.wait=[],this.navest=new Map}obj(t,e,n,s,r,o,a){let l=this.up?this.up.naj(t,e,n):null;return this.ED&&!l&&this.ED.push({d:t,x:e,z:n,y:s,r,h:o,...a}),!!l}dispose(t){this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry!==this.sleeperG&&e.geometry!==this.mastG&&e.geometry!==this.signG&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose()})}put(t,e,n,s){let r=Math.floor(t/un)+","+Math.floor(e/un);this.pieces.has(r)||this.pieces.set(r,{runs:[],plats:[],blds:[],sigs:[],stops:[],decks:[],tubes:[],cross:[],zn:[]}),this.pieces.get(r)[n].push(s);let o=this.loaded.get(r);o&&(this.dispose(o),this.loaded.delete(r))}add(t,e){let n=this.net,s=(o,a,l,c)=>this.put(o,a,l,c),r=t.map(o=>{let a=[];for(let u=0;u<o.n;u++){if(u){let d=o.s[u]-o.s[u-1],m=Math.ceil(d/25),g=[];for(let x=1;x<m;x++)g.push(x/m);for(let x of[...o.br,...o.tu])for(let p of x){let f=(p-o.s[u-1])/d;f>.001&&f<.999&&g.push(f)}g.sort((x,p)=>x-p);for(let x of g)a.push([o.x[u-1]+(o.x[u]-o.x[u-1])*x,o.z[u-1]+(o.z[u]-o.z[u-1])*x,o.s[u-1]+d*x])}a.push([o.x[u],o.z[u],o.s[u]])}let l=(u,d)=>u.some(m=>d>=m[0]-.05&&d<=m[1]+.05);a.forEach((u,d)=>{let m=a[Math.max(0,d-1)],g=a[Math.min(a.length-1,d+1)],x=Math.hypot(g[0]-m[0],g[1]-m[1])||1;u.push((g[0]-m[0])/x,(g[1]-m[1])/x,n.y(o.i,u[2]),l(o.tu,u[2])?2:l(o.br,u[2])?1:0)});for(let[u,d]of[[o.br,"decks"],[o.tu,"tubes"]])for(let m of u)for(let g=m[0],x=Math.max(1,Math.ceil((m[1]-m[0])/180)),p=0;p<x;p++){let f=g+(m[1]-g)*p/x,v=g+(m[1]-g)*(p+1)/x,y=n.at(o.i,(f+v)/2);s(y.x,y.z,d,{e:o.i,a:f,b:v,p0:p===0,p1:p===x-1,L:m[1]-m[0]})}let c=null,h=null;for(let u=1;u<a.length;u++){let d=(a[u][0]+a[u-1][0])/2,m=(a[u][1]+a[u-1][1])/2,g=Math.floor(d/un)+","+Math.floor(m/un);g!==h&&(h=g,c={e:o.i,pts:[a[u-1]]},s(d,m,"runs",c)),c.pts.push(a[u])}for(let u of[0,1])if(!n.links.has(o.i*2+u)){let d=n.at(o.i,u?o.len:0),m=u?1:-1;s(d.x,d.z,"stops",{y:n.y(o.i,u?o.len:0),x:d.x,z:d.z,fx:d.tx*m,fz:d.tz*m})}return a});for(let o of e.sg){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l);{let h=this.navest.get(o[0]);h||this.navest.set(o[0],h=[]),h.push({s:l,dir:o[2],kind:o[3],dwarf:o[4],ref:o[5],x:c.x,z:c.z,y:n.y(o[0],l),fx:c.tx*o[2],fz:c.tz*o[2]})}s(c.x,c.z,"sigs",{y:n.y(o[0],l),x:c.x,z:c.z,fx:c.tx*o[2],fz:c.tz*o[2],kind:o[3],dwarf:o[4],ref:o[5]})}for(let o of e.x){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l),h={e:o[0],s:l,x:c.x,z:c.z,y:n.y(o[0],l),u:[o[2],o[3]],w:o[4],track:o[5],bar:o[6]};this.crossings.push(h),s(c.x,c.z,"cross",h)}for(let[o,a,l,c,h]of e.zn||[]){let u=n.zc(o,a/1e5*n.edges[o].c[n.edges[o].n-1]),d=n.at(o,u);s(d.x,d.z,"zn",{t:c,v:h,x:d.x,z:d.z,y:n.y(o,u),fx:d.tx*l,fz:d.tz*l})}for(let[o,a,l]of e.km||[]){let c=n.edges[o];for(let h=l>0?(100-a%100)%100:a%100;h<c.c[c.n-1];h+=100){let u=Math.round((a+l*h)/100)*100,d=n.zc(o,h),m=n.at(o,d);u>=0&&s(m.x,m.z,"zn",{t:"km",v:u,x:m.x,z:m.z,y:n.y(o,d),fx:m.tx,fz:m.tz})}}for(let o of e.pl)this.wait.push(["p",o]);for(let o of e.b)this.wait.push(["b",o]);return this.wait=this.wait.filter(([o,a])=>{let l=n.pts(a.p),c=n.yNear(l[0][0],l[0][1],o==="p"?20:90);if(c===null)return!0;if(o==="p"){let h=[];for(let d=0;d<l.length;d+=2)h.push([...l[d],...l[d+1],n.yNear((l[d][0]+l[d+1][0])/2,(l[d][1]+l[d+1][1])/2,20)??c]);let u={st:a.s,rows:h,n:a.n,k:a.k};this.platforms.push(u);for(let d=1;d<h.length;d++){let m=h[d-1],g=h[d];d%6===2&&this.lamps.push([(m[0]+m[2])/2,(m[1]+m[3])/2,m[4]]),s((m[0]+g[2])/2,(m[1]+g[3])/2,"plats",{p:u,i:d})}}else{let h=l.reduce((d,m)=>[d[0]+m[0]/l.length,d[1]+m[1]/l.length],[0,0]),u={st:a.s,l:a.l,pts:l,c:h,r:Math.max(...l.map(d=>Math.hypot(d[0]-h[0],d[1]-h[1]))),y:n.yNear(h[0],h[1],90)??c};u.nad=this.podBudovou(l),this.buildings.push(u),s(h[0],h[1],"blds",u)}return!1}),r}podBudovou(t,e){let n=t.map(u=>u[0]),s=t.map(u=>u[1]),r=this.net,o=r.cell,a=Math.min(...n),l=Math.max(...n),c=Math.min(...s),h=Math.max(...s);for(let u=Math.floor(a/o);u<=Math.floor(l/o);u++)for(let d=Math.floor(c/o);d<=Math.floor(h/o);d++)for(let[m,,g,x,p,f]of r.grid.get(u+","+d)||[]){let v=Math.ceil(Math.hypot(p-g,f-x)/3)||1;for(let y=0;y<=v;y++)if(js(t,g+(p-g)*y/v,x+(f-x)*y/v)){let _=r.edges[m];if(_.tu.length){let L=1e9,S=0;for(let A=0;A<_.n;A++){let R=Math.hypot(_.x[A]-g,_.z[A]-x);R<L&&(L=R,S=_.s[A])}if(_.tu.some(A=>S>=A[0]-5&&S<=A[1]+5))continue}if(!e||_.main||!js(t,_.x[0],_.z[0])&&!js(t,_.x[_.n-1],_.z[_.n-1]))return!0}}return!1}blocked(t,e,n){let s=this.platforms.filter(o=>o.rows.some(a=>Math.hypot(a[0]-t,a[1]-e)<n+12)),r=this.buildings.filter(o=>Math.hypot(o.c[0]-t,o.c[1]-e)<o.r+n+10);return!s.length&&!r.length?null:(o,a,l=.4)=>{for(let c of r)if(Math.hypot(c.c[0]-o,c.c[1]-a)<c.r+l)return!0;for(let c of s)for(let h=1;h<c.rows.length;h++){let u=c.rows[h-1],d=c.rows[h],m=(u[0]+u[2])/2,g=(u[1]+u[3])/2,x=(d[0]+d[2])/2,p=(d[1]+d[3])/2,f=x-m,v=p-g,y=f*f+v*v,_=Math.max(0,Math.min(1,((o-m)*f+(a-g)*v)/y));if(Math.hypot(m+f*_-o,g+v*_-a)<Math.hypot(u[0]-u[2],u[1]-u[3])/2+l)return!0}return!1}}sweep(t,e,n,s,r){let o=[],a=[],l=[],c=[];for(let u of t)for(let[d,m,g,x]of e){let p=Math.hypot(g-d,x-m),f=-(x-m)/p,v=(g-d)/p,y=o.length/3;u.pts.forEach((_,L)=>{let S=-_[4],A=_[3];for(let[R,b]of[[d,m],[g,x]])o.push(_[0]-n+S*R,b+_[5],_[1]-s+A*R),a.push(S*f,v,A*f),r&&l.push((_[0]-n+S*R)/2.5,(_[1]-s+A*R)/2.5);if(L){let R=y+L*2;c.push(R-2,R-1,R,R-1,R+1,R)}})}let h=new oe;return h.setAttribute("position",new Ct(o,3)),h.setAttribute("normal",new Ct(a,3)),r&&h.setAttribute("uv",new Ct(l,2)),h.setIndex(c),h}build(t){let e={},n=g=>{let x=this.vrstvy?g:"vse";return e[x]||(e[x]={b:new ke,glow:new ke,glowN:new ke,T:new Jo,LA:[],v:g})},s=this.pieces.get(t),[r,o]=t.split(",").map(Number),a=r*un,l=o*un,c=new cn;c.position.set(a,0,l);let h=(g,x,p,f=!0)=>{let v=new se(g,x);return v.castShadow=p,v.receiveShadow=f,c.add(v),v},u=(g,x)=>{let p=n(g),f=c.children.length;if(this.T=p.T,this.LA=p.LA,x(p.b,p.glow,p.glowN),this.vrstvy)for(let v=f;v<c.children.length;v++)c.children[v].traverse(y=>y.layers.set(xn[g]))};this.ED=this.vrstvy?c.userData.ed=[]:null,s.runs.length&&u("kolaje",()=>{h(this.sweep(s.runs,[[-3.1,hn-.05,-1.95,-.2],[-1.95,-.2,1.95,-.2],[1.95,-.2,3.1,hn-.05]],a,l,!0),this.m.ballast,!1);let g=.7535,x=[],p=[];for(let b of[-g,g])x.push([b-.036,0,b+.036,0]),p.push([b-.036,-.045,b-.036,0],[b-.012,-.15,b-.012,-.045],[b-.072,-.17,b-.012,-.145],[b+.036,0,b+.036,-.045],[b+.012,-.045,b+.012,-.15],[b+.012,-.145,b+.072,-.17]);h(this.sweep(s.runs,x,a,l),this.m.top,!1),h(this.sweep(s.runs,p,a,l),this.m.side,!1);let f=[],v=new He,y=new re,_=new W(1,1,1),L=new W;for(let b of s.runs){let M=this.net.edges[b.e];for(let T=1;T<b.pts.length;T++){let I=b.pts[T-1],E=b.pts[T],U=E[2]-I[2],w=Math.atan2(E[0]-I[0],E[1]-I[1]);for(let C=Math.ceil(I[2]/.61)*.61;C<E[2];C+=.61){let F=(C-I[2])/U;f.push([I[0]+(E[0]-I[0])*F-a,I[5]+(E[5]-I[5])*F-.002*(b.e%6),I[1]+(E[1]-I[1])*F-l,w,M.main,Math.atan2(I[5]-E[5],U)])}}}let S=new Rn(this.sleeperG,this.m.sleeper,f.length),A=new Nt(9276035),R=new Ve(0,0,0,"YXZ");f.forEach((b,M)=>{v.setFromEuler(R.set(b[5],b[3],0)),y.compose(L.set(b[0],b[1],b[2]),v,_),S.setMatrixAt(M,y),S.setColorAt(M,A)}),S.receiveShadow=!0,S.computeBoundingSphere(),c.add(S),c.userData.sleepers=S}),s.runs.length&&u("trakcia",()=>this.catenary(s.runs,c,a,l));let d=this.SL||[];this.SL=null,u("kolaje",g=>{for(let x of s.decks)this.deck(g,x,a,l);for(let x of s.tubes)this.tube(c,x,a,l);for(let x of s.cross)this.crossing(g,x,a,l)}),u("stanice",(g,x,p)=>{for(let f of s.plats)this.platform(g,p,c,f,a,l)});let m=(g,x,p)=>u(g,(f,v,y)=>{let _=[f,v,y].map(S=>S.p.length),L=c.children.length;p(f,v,y),[f,v,y].forEach((S,A)=>{for(let R=_[A]+1;R<S.p.length;R+=3)S.p[R]+=x});for(let S=L;S<c.children.length;S++)c.children[S].position.y+=x});for(let g of s.blds)this.obj("stanica",g.c[0],g.c[1],g.y+(g.nad?7.3:-1),g.r,g.l*3.5+2,{pts:g.pts,st:g.st})||m("stanice",g.y,(x,p,f)=>this.building(x,f,c,g,a,l));for(let g of s.sigs)this.obj("navestidlo",g.x-g.fz*2.36,g.z+g.fx*2.36,g.y,.7,g.dwarf?1:5.6,{kind:g.kind,ref:g.ref}),m("navestidla",g.y,(x,p)=>this.signal(x,p,g,a,l));for(let g of s.stops)this.obj("zarazadlo",g.x,g.z,g.y-.5,1.6,2);for(let[g,x]of[[s.decks,"most"],[s.tubes,"tunel"]])for(let p of g){let f=this.net.at(p.e,(p.a+p.b)/2);this.obj(x,f.x,f.z,this.net.y(p.e,(p.a+p.b)/2)-1.8,2.6,x==="most"?1.6:8,{dl:p.L})}for(let g of s.stops)m("kolaje",g.y,x=>this.buffer(x,g,a,l));u("trakcia",(g,x,p)=>{for(let[f,v,y,_,L,S,A]of d)g.rod([f,v+S-.35,y],[f+_*A,v+S,y+L*A],.035,7041654,5).box(f+_*A,v+S,y+L*A,.7,.1,.28,3817540,Math.atan2(-L,_)),p.box(f+_*A,v+S-.07,y+L*A,.55,.04,.2,16769710,Math.atan2(-L,_))}),u("navestidla",g=>{for(let x of s.zn)Yu(g,this.T,x,this,a,l)}),c.userData.lamps=[];for(let g of Object.values(e))u(g.v,()=>{if(g.LA.length&&c.add(Go(g.LA.map(x=>[x[0],x[1],x[2],x[4]||[0,0,0,0].fill(x[3]-.14)]))),g.T.empty||h(g.T.build(),qu(),!1),g.b.empty||h(g.b.build(),this.m.stat,!0),g.glow.empty||h(g.glow.build(),this.m.glow,!1,!1),!g.glowN.empty){let x=h(g.glowN.build(),this.m.glow,!1,!1);x.visible=this.night>.4,c.userData.lamps.push(x)}});return this.ED=null,c}lampaStoziar(t,e,n,s,r,o,a){let l=Se(Math.round(t),Math.round(e))%100,c=1e9,h=1;for(let p of this.net.stations){let f=Math.hypot(p.x-t,p.z-e);f<c&&(c=f,h=p.halt)}let u=this.crossings.some(p=>Math.hypot(p.x-t,p.z-e)<45);if(l>=(c<(h?130:700)?62:u?80:7))return;let d=7.4,m=1.5,g=t-o,x=e-a;(this.SL||(this.SL=[])).push([g,n,x,s,r,d,m]),this.LA.push([g+s*m,n+d-.12,x+r*m,n-.17])}catenary(t,e,n,s){let r=[],o=[],a=this.net,l=54;for(let c of t){let h=a.edges[c.e];if(!h.el)continue;let u=h.c[h.n-1],d=Math.max(1,Math.round(u/l)),m=u/d,g=h.len/d,x=y=>a.zc(c.e,y*m),p=c.pts[0][2],f=c.pts[c.pts.length-1][2],v=y=>{let _=a.at(c.e,x(y)),L=y===0||y===d?0:y%2?.2:-.2;return{x:_.x,z:_.z,rx:-_.tz,rz:_.tx,zz:L,y:a.y(c.e,x(y))}};for(let y=0;y<d;y++){let _=x(y+.5);if(_<p||_>=f)continue;let L=v(y),S=v(y+1),A=(T,I)=>{let E=x(y+T),U=a.at(c.e,E),w=L.zz+(S.zz-L.zz)*T;return[U.x-U.tz*w-n,I+a.y(c.e,E),U.z+U.tx*w-s]},R=8,b=A(0,5.52),M=A(0,6.95);for(let T=1;T<=R;T++){let I=T/R,E=A(I,5.52),U=6.95-1*4*I*(1-I),w=A(I,g<25?6.95:U);o.push(...b,...E,...M,...w),T<R&&g>=25&&o.push(...E,...w),b=E,M=w}if(y>0||g>40)for(let T of c.e%2?[1,-1]:[-1,1]){let I=L.x+L.rx*3.15*T,E=L.z+L.rz*3.15*T;if(h.tu.some(w=>x(y)>w[0]-1&&x(y)<w[1]+1)||a.near(I,E,6)<2.45)continue;let U=this.blocked(I,E,4);if(!(U&&U(I,E,-.3))){if(this.obj("stoziar",I,E,L.y-.6,.7,8.2))break;r.push([I-n,E-s,Math.atan2(-L.rz*T,L.rx*T),L.y]),this.lampaStoziar(I,E,L.y,-L.rx*T,-L.rz*T,n,s);break}}}}if(o.length){let c=new oe;c.setAttribute("position",new Ct(o,3));let h=new Di(c,this.m.wire);e.add(h),e.userData.wire=h}if(r.length){let c=new Rn(this.mastG,this.m.mast,r.length),h=new re,u=new He;r.forEach((d,m)=>{u.setFromAxisAngle(ev,d[2]),h.compose(new W(d[0],d[3],d[1]),u,new W(1,1,1)),c.setMatrixAt(m,h)}),c.castShadow=c.receiveShadow=!0,c.computeBoundingSphere(),e.add(c)}}tube(t,e,n,s){let r=this.net,o=e.b-e.a,a=Math.max(1,Math.ceil(o/12)),l=[],c=r.at(e.e,(e.a+e.b)/2),h=f=>r.near(c.x-c.tz*f*4.4,c.z+c.tx*f*4.4,3,e.e)<2.4,u=[[0,6.7],[1.4,6.5],[2.5,5.8],[3.1,4.4],[3.3,2.2],[3.3,-.62]],d=[[0,6.7],[2.5,6.7]],m=new ke,g=[...h(-1)?d:u].reverse().map(([f,v])=>[-f,v]).concat((h(1)?d:u).slice(1));for(let f=0;f<=a;f++){let v=e.a+o*f/a,y=r.at(e.e,v);l.push({x:y.x-n,z:y.z-s,y:r.y(e.e,v),rx:-y.tz,rz:y.tx,tx:y.tx,tz:y.tz})}let x=(f,v,y,_=0)=>[f.x+f.rx*v+f.tx*_,f.y+y,f.z+f.rz*v+f.tz*_];for(let f=1;f<=a;f++){let v=l[f-1],y=l[f];for(let _=1;_<g.length;_++)m.quad(x(v,...g[_-1]),x(v,...g[_]),x(y,...g[_]),x(y,...g[_-1]),f%2?2828583:3157547);m.quad(x(v,-3.3,-.62),x(y,-3.3,-.62),x(y,3.3,-.62),x(v,3.3,-.62),2499359)}for(let[f,v,y]of[[l[0],e.p0,-.4],[l[a],e.p1,.4]])if(v)for(let _=1;_<g.length;_++){let L=M=>{let T=M[1]>5?1.9:1.2;return[M[0]*(1+1.3/Math.max(3.3,Math.abs(M[0])+.01)*(Math.abs(M[0])>1?1:.4)),M[1]>0?M[1]+(M[1]>4?T:0):M[1]-1]},S=g[_-1],A=g[_],R=L(S),b=L(A);m.quad(x(f,...S,y),x(f,...A,y),x(f,...b,y),x(f,...R,y),10130308),m.quad(x(f,...R,y),x(f,...b,y),x(f,...b,-y*3),x(f,...R,-y*3),9077880),m.quad(x(f,...S,y),x(f,...A,y),x(f,...A,0),x(f,...S,0),6972762)}let p=new se(m.build(),this.m.tube||(this.m.tube=new We({vertexColors:!0,side:Le})));p.castShadow=!0,t.add(p)}deck(t,e,n,s){let r=e.b-e.a,o=Math.max(1,Math.ceil(r/8)),a=this.net,l=2.5,c=[];for(let g=0;g<=o;g++){let x=e.a+r*g/o,p=a.at(e.e,x);c.push({x:p.x-n,z:p.z-s,y:a.y(e.e,x),rx:-p.tz,rz:p.tx})}let h=(g,x,p)=>[g.x+g.rx*x,g.y+p,g.z+g.rz*x],u=9407362,d=5925468,m=r>14?-1.75:-1.25;for(let g=1;g<=o;g++){let x=c[g-1],p=c[g];t.quad(h(x,-l,-.5),h(x,l,-.5),h(p,l,-.5),h(p,-l,-.5),u),t.quad(h(x,l,m),h(x,-l,m),h(p,-l,m),h(p,l,m),u),t.quad(h(x,-l,m),h(x,-l,-.1),h(p,-l,-.1),h(p,-l,m),u),t.quad(h(x,l,-.1),h(x,l,m),h(p,l,m),h(p,l,-.1),u);for(let f of[-l,l])if(!(a.near(x.x+n+x.rx*f*1.7,x.z+s+x.rz*f*1.7,4,e.e)<2.6)){t.rod(h(x,f,-.1),h(x,f,1),.03,d,5);for(let y of[.5,1])t.rod(h(x,f,y),h(p,f,y),.024,d,5)}}for(let[g,x]of[[c[0],e.p0],[c[o],e.p1]])x&&t.box(g.x,g.y-3.4,g.z,5.4,5.6,1.2,10130826,Math.atan2(-g.rz,g.rx));if(r>34){let g=Math.round(r/24);for(let x=1;x<g;x++){let p=c[Math.round(o*x/g)];t.box(p.x,p.y-11,p.z,3.6,19,1.5,10130826,Math.atan2(-p.rz,p.rx))}}}crossing(t,e,n,s){let r=this.net.at(e.e,e.s),o=e.y,a=r.x-n,l=r.z-s,c=e.u,h=[-c[1],c[0]],u=e.w/2+.4,d=e.track?8023382:5921371,m=(v,y,_)=>[a+c[0]*v+h[0]*y,o+_,l+c[1]*v+h[1]*y],g=Math.max(.45,Math.abs(r.tx*h[0]+r.tz*h[1])),x=1.9/g,p=7.5/g,f=[[-p,-.62],[-x,-.012],[x,-.012],[p,-.62]];for(let v=1;v<4;v++){let[y,_]=f[v-1],[L,S]=f[v];t.quad(m(y,u,_),m(L,u,S),m(L,-u,S),m(y,-u,_),d);for(let A of[-1,1]){let R=[m(y,u*A,_),m(L,u*A,S),m(L,u*A,S-.6),m(y,u*A,_-.6)];A>0&&R.reverse(),t.quad(...R,7235934)}}if(!e.track){for(let v of[-1,1]){let[y,,_]=m(-v*(5.2/g),(u+.9)*v,0),L=Math.atan2(c[0]*v,c[1]*v);if(!(this.net.near(y+n,_+s,4)<2.6)){t.rod([y,o-.7,_],[y,o+2.4,_],.05,14211282);for(let S of[.6,-.6])t.geo(new $n(1.15,.14,.03),15921386,new re().makeRotationFromEuler(new Ve(0,L,S,"YXZ")).setPosition(y,o+2.35,_));e.sk=g}}e.sk=g}}platform(t,e,n,{p:s,i:r},o,a){let l=U=>[U[2],U[3],U[0],U[1],U[4]],c=l(s.rows[r-1]),h=l(s.rows[r]),u=.38+c[4],d=.38+h[4],m=[c[0]-o,c[1]-a],g=[c[2]-o,c[3]-a],x=[h[0]-o,h[1]-a],p=[h[2]-o,h[3]-a],f=(U,w,C)=>[U[0]+(w[0]-U[0])*C,U[1]+(w[1]-U[1])*C],v=(U,w)=>[U[0],w,U[1]],y=Math.hypot(g[0]-m[0],g[1]-m[1]),_=[[0,.16,12104874],[.16,.3,15329247],[.3,y-.3,7828590],[y-.3,y-.16,15329247],[y-.16,y,12104874]];for(let[U,w,C]of _)w>U&&t.quad(v(f(m,g,U/y),u),v(f(x,p,U/y),d),v(f(x,p,w/y),d),v(f(m,g,w/y),u),C);let L=hn-.1+Math.min(c[4],h[4]),S=10262413;t.quad(v(m,L),v(x,L),v(x,d),v(m,u),S),t.quad(v(g,u),v(p,d),v(p,L),v(g,L),S),r===1&&t.quad(v(m,u),v(g,u),v(g,L),v(m,L),S),r===s.rows.length-1&&t.quad(v(p,d),v(x,d),v(x,L),v(p,L),S);let A=(m[0]+g[0])/2,R=(m[1]+g[1])/2,b=(g[0]-m[0])/y,M=(g[1]-m[1])/y,T=Math.atan2(-M,b),I=s.rows.length,E=(U,w,C,F)=>!this.obj(U,A+o,R+a,u-.1,w,C,{st:s.st,...F});if(Zu(t,this.T,s,r,{je:E,net:this.net,mx:A,mz:R,Y:u,W:y,a:[b,M],L:Math.hypot(x[0]-m[0],x[1]-m[1]),vol:this.net.near(c[0],c[1],4)<2.2?this.net.near(c[2],c[3],4)<2.2?0:1:-1}),r%3===2&&E("lampast",.5,5)){let U=[A,R],w=(F,z,V)=>[U[0]+b*F-M*z,V,U[1]+M*F+b*z],C=y/2-.05;this.LA.push([A,5.1+c[4],R,0,[w(-C,-10,u+.03),w(C,-10,u+.03),w(C,10,u+.03),w(-C,10,u+.03)]],[A,5.1+c[4],R,c[4]-.17]),t.rod([A,u,R],[A,5.2+c[4],R],.055,5002072).box(A,5.22+c[4],R,Math.min(1.9,y),.07,.12,5002072,T);for(let F of[-1,1])e.box(A+b*F*.7,5.17+c[4],R+M*F*.7,.42,.04,.2,16773320,T)}if(r%6===4&&y>1.6&&E("lavicka",.95,.8)){t.box(A,u+.45,R,.42,.05,1.7,9067052,T);for(let U of[-.65,.65])t.box(A-M*U,u+.22,R+b*U,.36,.44,.06,3817283,T)}if((r===Math.max(1,Math.floor(I*.2))||r===Math.floor(I*.75))&&E("tabula",1.6,3)){let U=this.net.stations[s.st].name,w=(this.signM||(this.signM={}))[U]||(this.signM[U]=Cr(U)),C=3.1,F=-M,z=b;for(let V of[-1.3,1.3])t.rod([A+F*V,u,R+z*V],[A+F*V,2.95+c[4],R+z*V],.04,5002072);for(let V of[0,Math.PI]){let Q=new se(this.signG||(this.signG=new An(3.1,.58)),w);Q.position.set(A+(V?-b:b)*.045,2.6+c[4],R+(V?-M:M)*.045),Q.rotation.y=Math.atan2(b,M)+V,n.add(Q)}t.box(A,2.6+c[4],R,.07,.62,C+.06,864108,T)}}nadTratou(t,e,n,s,r,o){let a=s.pts.map(R=>[R[0]-r,R[1]-o]);a.length>3&&Math.hypot(a[0][0]-a[a.length-1][0],a[0][1]-a[a.length-1][1])<.1&&a.pop();let l=0;a.forEach((R,b)=>{let M=a[(b+1)%a.length];l+=R[0]*M[1]-M[0]*R[1]}),l<0&&(a=a.reverse());let c=Math.max(1,s.l-1),h=7.35,u=h+1+c*3.6,d=13617336,m=5593434,g=9408394,x=a.map(R=>new Qt(R[0],R[1])),p=0,f=null;for(let[R,b,M]of ns.triangulateShape(x,[])){let T=(U,w)=>[a[U][0],w,a[U][1]],I=(a[b][0]-a[R][0])*(a[M][1]-a[R][1])-(a[M][0]-a[R][0])*(a[b][1]-a[R][1]),E=I>0?[R,b,M]:[R,M,b];t.tri(T(E[0],h),T(E[1],h),T(E[2],h),g),t.tri(T(E[0],u),T(E[2],u),T(E[1],u),8224898)}a.forEach((R,b)=>{let M=a[(b+1)%a.length],T=Math.hypot(M[0]-R[0],M[1]-R[1]);if(T<.2)return;let I=(M[0]-R[0])/T,E=(M[1]-R[1])/T,U=E,w=-I,C=Math.atan2(-E,I),F=(z,V,Q)=>[R[0]+I*z+U*Q,V,R[1]+E*z+w*Q];t.quad(F(T,h,0),F(0,h,0),F(0,u+.6,0),F(T,u+.6,0),d),t.box(...F(T/2,h+.35,.1),T+.2,.9,.24,m,C).box(...F(T/2,u+.5,0),T+.3,.3,.4,14999764,C);for(let z=0;z<c;z++){let V=h+2.7+z*3.6,Q=Math.max(1,Math.floor(T/2.4));if(T<1.6)break;t.box(...F(T/2,V,.02),T-.5,2.2,.1,15328988,C);for(let Z=0;Z<Q;Z++){let j=(Z+.5)*T/Q;t.box(...F(j,V,.06),T/Q-.24,2,.06,2503742,C),Se(Z*5+z,b*11)%5<3&&e.box(...F(j,V,.08),T/Q-.28,1.95,.04,16769188,C)}}T>p&&(p=T,f=[F,T,C,I,E])});let[,,,v,y]=f,_=[0,0];for(let R of a)_[0]+=R[0]/a.length,_[1]+=R[1]/a.length;let L=(R,b)=>this.net.near(R+r,b+o,8);for(let R=-14;R<=14;R++)for(let b=-14;b<=14;b++){let M=null;for(let T of[0,.8,-.8,1.6,-1.6,2.4,-2.4]){let I=_[0]+v*R*9-y*(b*7+T),E=_[1]+y*R*9+v*(b*7+T);if(!js(a,I,E))continue;let U=L(I,E);U>2.35&&(!M||U>M[2])&&(M=[I,E,U])}M&&(t.box(M[0],h/2-.4,M[1],.55,h+.8,.55,10724252,Math.atan2(-y,v)),e.box(M[0]+v*4.5,h-.06,M[1]+y*4.5,1.3,.08,.22,16773327,Math.atan2(-y,v)))}let S=this.net.stations[s.st].name,A=Cr(S,{bg:"#0d2f6c",fg:"#ffffff",w:1024,h:100,frame:!1});for(let[R,b]of a.entries()){let M=a[(R+1)%a.length],T=Math.hypot(M[0]-b[0],M[1]-b[1]);if(T<14)continue;let I=(M[1]-b[1])/T,E=-(M[0]-b[0])/T,U=Math.min(12,T*.6),w=new se(new An(U,U*.1),A);w.position.set((b[0]+M[0])/2+I*.26,h+.4,(b[1]+M[1])/2+E*.26),w.scale.y=.75,w.rotation.y=Math.atan2(I,E),n.add(w)}}building(t,e,n,s,r,o){if(s.nad)return this.nadTratou(t,e,n,s,r,o);let a=s.pts.map(Z=>[Z[0]-r,Z[1]-o]),l=0;a.forEach((Z,j)=>{let tt=a[(j+1)%a.length];l+=Z[0]*tt[1]-tt[0]*Z[1]}),l<0&&(a=a.reverse());let c=Math.max(1,s.l),h=c*3.5+.5,u=hn-.1,d=14204806,m=9275002,g=0,x=1,p=0;a.forEach((Z,j)=>{let tt=a[(j+1)%a.length],B=Math.hypot(tt[0]-Z[0],tt[1]-Z[1]),$=(tt[0]-Z[0])/B,lt=(tt[1]-Z[1])/B,ot=lt,vt=-$,gt=Math.atan2(-lt,$);B>g&&(g=B,x=$,p=lt);let xt=(Pt,qt,G)=>[Z[0]+$*Pt+ot*G,qt,Z[1]+lt*Pt+vt*G];t.quad(xt(B,.5,0),xt(0,.5,0),xt(0,h,0),xt(B,h,0),d),t.quad(xt(B,u,.08),xt(0,u,.08),xt(0,.5,.08),xt(B,.5,.08),m),t.quad(xt(B,.5,.08),xt(0,.5,.08),xt(0,.5,0),xt(B,.5,0),m),t.box(...xt(B/2,h-.12,.08),B+.16,.24,.16,15722191,gt);let Zt=Math.floor(B/2.9);for(let Pt=0;Pt<c;Pt++)for(let qt=0;qt<Zt;qt++){let G=(qt+.5)*B/Zt,pe=2+Pt*3.5,Bt=Pt===0&&Zt>2&&qt===Zt>>1,Vt=Bt?2.5:1.65,It=Bt?1.15:pe;t.box(...xt(G,It,.03),1.32,Vt+.22,.1,Bt?5913122:15854816,gt);let le=!Bt&&Se(qt*7+Pt,j*13)%3===0;t.box(...xt(G,It+(Bt?.35:0),.07),Bt?.8:1.08,Bt?Vt*.55:Vt,.06,2042419,gt),Bt||t.box(...xt(G,It,.1),.06,Vt,.05,15854816,gt),le&&e.box(...xt(G,It,.085),1.06,Vt-.03,.04,16766346,gt)}});let f=1e9,v=-1e9,y=1e9,_=-1e9;for(let Z of a){let j=Z[0]*x+Z[1]*p,tt=-Z[0]*p+Z[1]*x;f=Math.min(f,j),v=Math.max(v,j),y=Math.min(y,tt),_=Math.max(_,tt)}let L=.6;f-=L,v+=L,y-=L,_+=L;let S=(_-y)/2,A=S*.62,R=Math.min((v-f)/2-.1,S),b=(Z,j,tt)=>[Z*x-j*p,tt,Z*p+j*x],M=(y+_)/2,T=h-.02,I=8141608,E=b(f+R,M,T+A),U=b(v-R,M,T+A),w=b(f,y,T),C=b(v,y,T),F=b(v,_,T),z=b(f,_,T);if(S>11){for(let[Z,j,tt]of ns.triangulateShape(a.map(B=>new Qt(B[0],B[1])),[])){let B=(a[j][0]-a[Z][0])*(a[tt][1]-a[Z][1])-(a[tt][0]-a[Z][0])*(a[j][1]-a[Z][1]),$=lt=>[a[lt][0],h,a[lt][1]];t.tri($(Z),B>0?$(tt):$(j),B>0?$(j):$(tt),8224898)}a.forEach((Z,j)=>{let tt=a[(j+1)%a.length],B=Math.hypot(tt[0]-Z[0],tt[1]-Z[1]);B>.2&&t.box((Z[0]+tt[0])/2,h+.3,(Z[1]+tt[1])/2,B+.3,.7,.35,14998726,Math.atan2(Z[1]-tt[1],tt[0]-Z[0]))})}else t.quad(C,w,E,U,I),t.quad(z,F,U,E,I),t.tri(w,z,E,I),t.tri(F,C,U,I),t.quad(w,C,F,z,12168076);S<=11&&t.box(...b((f+v)/2+1.5,M+.8,T+A),.7,1.7,.7,9062968,Math.atan2(-p,x));let V=this.net.stations[s.st].name,Q=Cr(V,{bg:"#f4efe2",fg:"#1b1b1b"});for(let[Z,j]of[[y+L,0],[_-L,Math.PI]]){let tt=new se(new An(Math.min(6,g*.6),Math.min(6,g*.6)*.1875),Q),B=b((f+v)/2,Z+(j?.2:-.2),c>1?3.75:h-.65);tt.position.set(...B),tt.rotation.y=Math.atan2(-p,x)+(j?0:Math.PI),n.add(tt)}}signal(t,e,n,s,r){let o=-n.fz,a=n.fx,l=Math.atan2(-n.fx,-n.fz),c=n.x-s+o*2.36,h=n.z-r+a*2.36,u=2764080,d=(x,p,f=0)=>[c-n.fx*p+o*f,x,h-n.fz*p+a*f];if(n.dwarf||n.kind==="s"){let x=n.dwarf?.1:3.2;t.box(c,x/2-.4,h,.14,x+.6,.14,10133668,l).box(c,x+.25,h,.3,.55,.2,1382170,l),e.box(...d(x+.12,.11),.13,.13,.02,3108095,l);return}t.rod([c,hn,h],[c,4.3,h],.075,15263972,8).box(c,hn+.15,h,.5,.5,.5,10131344);for(let x=0;x<3;x++)t.rod([c,.6+x*1.2,h],[c,1.2+x*1.2,h],.079,n.kind==="m"?12854813:3093559,8);let m=n.kind==="d"?2:4,g=.28*m+.2;t.box(c,4.3+g/2,h,.42,g,.22,1382170,l);for(let x=0;x<m;x++){let p=4.3+g-.24-x*.28;t.box(...d(p+.09,.19),.2,.02,.16,1382170,l),x===1?e.box(...d(p,.12),.15,.15,.02,4063098,l):t.box(...d(p,.115),.15,.15,.02,3159098,l)}}buffer(t,e,n,s){let r=e.x-n,o=e.z-s,a=Math.atan2(-e.fx,-e.fz),l=-e.fz,c=e.fx;for(let h of[-.75,.75])t.box(r+l*h,.45,o+c*h,.16,1.2,.2,3882819,a).rod([r+l*h,.95,o+c*h],[r+l*h+e.fx*1.4,-.1,o+c*h+e.fz*1.4],.06,3882819);t.box(r,1.05,o,2.4,.34,.22,12854813,a);for(let h of[-.6,.6])t.box(r+l*h-e.fx*.01,1.05,o+c*h-e.fz*.01,.4,.345,.225,15921902,a)}setNight(t){this.night=t;for(let e of this.loaded.values())for(let n of e.userData.lamps||[])n.visible=t>.4}update(t,e=1){let n=Math.ceil(this.range/un),s=Math.floor(t.x/un),r=Math.floor(t.z/un),o=[];for(let l=-n;l<=n;l++)for(let c=-n;c<=n;c++){let h=s+l+","+(r+c),u=Math.hypot((s+l+.5)*un-t.x,(r+c+.5)*un-t.z);u<this.range&&this.pieces.has(h)&&!this.loaded.has(h)&&o.push([u,h])}let a=new Set;for(let l of this.way||[]){if(l[2]>(this.ah||0))break;let c=Math.floor(l[0]/un)+","+Math.floor(l[1]/un);a.has(c)||(a.add(c),this.pieces.has(c)&&!this.loaded.has(c)&&!o.some(h=>h[1]===c)&&o.push([l[2],c]))}o.sort((l,c)=>l[0]-c[0]);for(let[,l]of o.slice(0,e)){let c=this.build(l);this.loaded.set(l,c),this.scene.add(c)}for(let[l,c]of this.loaded){let h=Math.hypot(c.position.x+un/2-t.x,c.position.z+un/2-t.z);c.userData.sleepers&&(c.userData.sleepers.visible=h<900),c.userData.wire&&(c.userData.wire.visible=h<1500),h>this.range+250&&!a.has(l)&&(this.dispose(c),this.loaded.delete(l))}return o.length}};var yi={podunaj:{l:[9,11,8,2,9,11,10,3],i:[5],p:.03,m:[8,11,8,15,3],v:[10,10,8,4],o:[15,15,3,2,8]},zahorie:{l:[9,11,6,9,2],i:[5,5,5,5,5,0],p:.72,m:[11,5,9,15],v:[10,8,4],o:[15,15,3,5]},juh:{l:[9,9,11,2,3,9],i:[5,5,14],p:.08,m:[11,15,9,3],v:[10,4,2,8],o:[15,15,3,2]},stred:{l:[9,9,9,2,3,6],i:[0,14,5,7,14,1],p:.32,m:[15,2,3,6],v:[10,4,2],o:[15,3,2,0]},spis:{l:[6,2,3,9],i:[5,12,0,5,7,12,1],p:.78,m:[6,3,5,15],v:[10,4,6],o:[15,3,12,0]},sever:{l:[6,2,3,9,6],i:[0,1,7,14,0,12,5,7],p:.72,m:[6,3,2,0],v:[10,4,6],o:[15,3,6,0]},hory:{l:[6,9,3],i:[0,1,7,0,14,12,7],p:.95,m:[0,6,12],v:[4,4,6],o:[0,12,6]},tatry:{l:[13],i:[13,13,13,12,13],p:1,m:[13],v:[13],o:[13]}};function $u(i,t,e,n=0){let s=e+n*70,r=t+n*.05,o=i-n*.03;return s>1520?yi.tatry:s>950?yi.hory:r<17.35&&o>48.2&&s<270?yi.zahorie:s<175&&(o<48.4&&r<19.3||r>21.3&&s<135)?yi.podunaj:s<340&&(o<48.75||r>20.9)?yi.juh:o>48.84&&r>20.05&&r<20.95&&s>430?yi.spis:o>48.93&&s>400||s>720?yi.sever:s<300?yi.juh:yi.stred}var ju=(i,t)=>i<48.62||t<17.9&&i<48.85||t>21.2&&i<48.95?"juh":"sever";var At=200,Ju=4.7,Js=30,Vn=14,Ue={uSun:{value:new W(0,1,0)},uSunC:{value:new Nt},uZen:{value:new Nt},uHor:{value:new Nt},uT:{value:0},uNight:{value:0},uSvit:{value:.4},uHole:{value:0},uOsmK:{value:1},uCam:{value:new W},uDet:{value:null},...Xs,uFa:{value:null},uFb:{value:null},uFc:{value:new Qt}},nf="float cshade(vec2 p){ vec2 q=p*0.00085+vec2(uT*0.006,uT*0.0025); return mix(1.0,0.70,smoothstep(0.50,0.68,mtN(q)*0.65+mtN(q*2.7+7.0)*0.35)*(1.0-uNight)); }",sf=`
vec3 waterCol(vec3 wp, vec3 vd){ vec2 q=wp.xz; float t=uT; vec2 n=vec2(mtN(q*0.9+t*0.7)-0.5,mtN(q*0.9+31.0-t*0.6)-0.5)*0.10+vec2(mtN(q*0.13+t*0.2)-0.5,mtN(q*0.13+9.0)-0.5)*0.08;
  vec3 N=normalize(vec3(n.x,1.0,n.y)), R=reflect(vd,N); float f=0.03+0.97*pow(1.0-max(dot(-vd,N),0.0),5.0);
  vec3 sk=mix(uHor,uZen,pow(clamp(R.y,0.0,1.0),0.6)); vec3 c=mix(vec3(0.018,0.045,0.045)*(1.0-uNight*0.9),sk,clamp(f,0.0,0.85));
  return c+uSunC*pow(max(dot(R,uSun),0.0),260.0)*6.0*(1.0-uNight); }`,Fc="uniform vec3 uSun,uSunC,uZen,uHor,uCam; uniform float uT,uNight,uHole,uSvit; uniform sampler2D uDet;",iv=new _e(1e7,1e7,1e7,1e7);function sv(i,t,e,n){let s=new We({map:i}),r=[],o=[];for(let a=0;a<8;a++){let l=e[a];r.push(l?new _e(l[0],l[1],l[2],l[3]):iv),o.push(l?Math.min(l[4],l[5]):1e6)}return s.userData.mask={value:t},s.onBeforeCompile=a=>{n&&(a.uniforms.uOsm={value:n}),Object.assign(a.uniforms,Ue,{uMask:s.userData.mask,uTa:{value:r},uTh:{value:o}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying float vNy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.0)).xyz; vNy=normal.y;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying float vNy; uniform sampler2D uMask; uniform vec4 uTa[8]; uniform float uTh[8];`+(n?" uniform sampler2D uOsm; uniform float uOsmK;":"")+Fc+Cn+gi+sf+nf+" float gWater;").replace("#include <map_fragment>",`if(uTh[0]<1e5) for(int i=0;i<8;i++){ if(uTh[i]>1e5) break; vec2 a=uTa[i].xy,d=uTa[i].zw-a; float k=clamp(dot(vW.xz-a,d)/dot(d,d),-0.12,1.12); if(distance(a+d*k,vW.xz)<3.3 && vW.y>uTh[i]-1.2 && vW.y<uTh[i]+7.2) discard; }
        vec4 mk=texture2D(uMask,vMapUv); vec3 cc=texture2D(map,vMapUv).rgb; float gd=length(vViewPosition);
        float g1=texture2D(uDet,vW.xz/2.5).r, g2=texture2D(uDet,vW.zx/11.0).r, det=mix(g1*g2*2.1,1.0,smoothstep(40.0,500.0,gd)*0.75);
        float mr=smoothstep(0.6,0.9,mk.r), hard=(1.0-mr)*(1.0-mk.b); vec3 md=meadow(vW.xz); cc*=0.86+0.28*mtN(vW.xz*0.07);
        vec3 c0=texture2D(map,vMapUv).rgb; float ces=hard*(1.0-smoothstep(0.012,0.035,max(c0.r,max(c0.g,c0.b))-min(c0.r,min(c0.g,c0.b)))), pole=step(0.2,mk.r)*(1.0-step(0.56,mk.r));
        diffuseColor.rgb=mix(cc*mix(det,mix(0.9+0.2*g1,1.0,0.3),hard*0.75),mix(cc,md,0.82)*det,mr)*(1.0-0.28*uMok*hard);
        float sk=sneh(vW,vNy)*mix(1.0,0.22+0.3*smoothstep(0.45,0.7,g2),ces); sk*=mix(1.0,mix(0.62,1.0,smoothstep(0.55,1.15,det)),smoothstep(120.0,20.0,gd)*(0.35+0.65*pole));
        diffuseColor.rgb=mix(diffuseColor.rgb,SNF*(0.93+0.09*g2),sk)*cshade(vW.xz); gWater=smoothstep(0.45,0.6,mk.g);`+(n?" { vec4 os=texture2D(uOsm,vMapUv); float ok=uOsmK*os.a; diffuseColor.rgb=mix(diffuseColor.rgb,os.rgb,ok); gWater*=1.0-ok; }":"")).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,waterCol(vW,normalize(vW-cameraPosition)),gWater);
#include <opaque_fragment>`)},s}function rv(){let i=new We;return i.onBeforeCompile=t=>{Object.assign(t.uniforms,Ue),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.0)).xyz; vN2=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vN2; uniform sampler2D uFa,uFb; uniform vec2 uFc;`+Fc+Cn+gi+sf+nf+" float gW;").replace("#include <color_fragment>",`float dc=distance(vW.xz,uCam.xz); if(dc<uHole) discard; vec2 q=vW.xz-uFc; float al=vW.y+uAlt;
        vec2 ua=q/18000.0+0.5, ub=q/72000.0+0.5; ua.y=1.0-ua.y; ub.y=1.0-ub.y; float e=max(abs(q.x),abs(q.y)); vec3 fc=mix(texture2D(uFa,ua).rgb,texture2D(uFb,ub).rgb,smoothstep(8200.0,8900.0,e));
        gW=smoothstep(0.35,0.6,fc.b-max(fc.r,fc.g)); fc=mix(fc,vec3(0.03,0.06,0.06),gW);
        float n1=mtN(vW.xz*0.004),n2=mtN(vW.xz*0.017),n3=mtN(vW.xz*0.06),n4=mtN(vW.xz*0.19); float nn=n1*0.45+n2*0.3+n3*0.25, wd=1.0-smoothstep(0.035,0.07,fc.g); 
        fc*=mix(0.80+0.40*nn,0.55+0.95*mix(n4,n3,smoothstep(3000.0,9000.0,dc)),wd);
        { float g=dot(fc,vec3(0.3,0.6,0.1)), li=wd*smoothstep(0.42,0.6,n2*0.6+n3*0.4); fc=mix(fc,vec3(1.06,0.94,0.66)*g,uRok.x*(1.0-gW)*mix(0.45,li*0.8,wd)); fc=mix(fc,vec3(2.3,1.15,0.3)*g,uRok.y*li*0.8); fc=mix(fc,vec3(0.7,1.25,0.36)*g,uRok.z*(1.0-wd)*(1.0-gW)*0.35); }
        fc=mix(fc,vec3(0.14,0.155,0.055)*(0.7+0.6*nn),smoothstep(1480.0,1640.0,al+nn*160.0)*(1.0-gW)); float st=smoothstep(0.80,0.62,vN2.y);
        fc=mix(fc,vec3(0.23,0.225,0.21)*(0.55+0.9*n3),max(st*smoothstep(900.0,1500.0,al),smoothstep(1850.0,2150.0,al+nn*200.0))); fc=mix(fc,vec3(0.72,0.75,0.8),smoothstep(0.62,0.8,n2*0.5+n3*0.5)*smoothstep(2050.0,2350.0,al)*0.8); fc=mix(fc,SNF*(0.9+0.16*n3),snehN(nn*0.6+n4*0.4,vW.y)*mix(1.0,0.42+0.2*n4,wd)*mix(1.0,0.7,st)*(1.0-gW)); diffuseColor.rgb=fc*cshade(vW.xz);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,waterCol(vW,normalize(vW-cameraPosition)),gW);
#include <opaque_fragment>`)},i}function ov(){let i=[],t=[],e=[],n=(c,h,u,d,m)=>{let g=[h[0]-c[0],h[1]-c[1],h[2]-c[2]],x=[d[0]-c[0],d[1]-c[1],d[2]-c[2]],p=[g[1]*x[2]-g[2]*x[1],g[2]*x[0]-g[0]*x[2],g[0]*x[1]-g[1]*x[0]],f=Math.hypot(...p)||1;for(let v of[c,h,u,c,u,d])i.push(...v),t.push(p[0]/f,p[1]/f,p[2]/f),e.push(m)};n([-5.5,0,4.2],[5.5,0,4.2],[5.5,4.6,4.2],[-5.5,4.6,4.2],0),n([5.5,0,-4.2],[-5.5,0,-4.2],[-5.5,4.6,-4.2],[5.5,4.6,-4.2],0),n([5.5,0,4.2],[5.5,0,-4.2],[5.5,4.6,-4.2],[5.5,4.6,4.2],0),n([-5.5,0,-4.2],[-5.5,0,4.2],[-5.5,4.6,4.2],[-5.5,4.6,-4.2],0),n([-5.5,4.6,4.2],[5.5,4.6,4.2],[5.5,7.6,0],[-5.5,7.6,0],1),n([5.5,4.6,-4.2],[-5.5,4.6,-4.2],[-5.5,7.6,0],[5.5,7.6,0],1),n([5.5,4.6,4.2],[5.5,4.6,-4.2],[5.5,7.6,0],[5.5,7.6,0],0),n([-5.5,4.6,-4.2],[-5.5,4.6,4.2],[-5.5,7.6,0],[-5.5,7.6,0],0);let l=new We;return l.onBeforeCompile=c=>{Object.assign(c.uniforms,Ue),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ia; attribute vec4 ib; attribute float ro; uniform float uHole,uNight,uSvit; uniform vec3 uCam; varying vec3 vC; varying float vL;`+Cn+gi).replace("#include <beginnormal_vertex>","float cr=cos(ia.w),sr=sin(ia.w); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);").replace("#include <begin_vertex>","vec3 w0=(modelMatrix*vec4(ia.xyz,1.0)).xyz; vec3 t=position*vec3(ib.w,1.0,ib.w); vec3 transformed=vec3(t.x*cr-t.z*sr,t.y,t.x*sr+t.z*cr)+ia.xyz; if(distance(w0.xz,uCam.xz)<uHole) transformed=ia.xyz; vC=ro>0.5?vec3(0.25,0.08,0.05)*(0.7+ib.x*0.6):vec3(0.62,0.57,0.47)*(0.75+ib.y*0.4); if(ro>0.5) vC=mix(vC,SNF,sneh(w0,1.0)*0.9); vL=ro<0.5?step(1.0-uSvit*1.2,fract(ib.x*17.3+ib.y*5.7+normal.x*0.37+normal.z*0.21))*step(0.4,uNight):0.0;"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC; varying float vL;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;").replace("#include <opaque_fragment>",`outgoingLight+=vec3(1.0,0.62,0.28)*0.42*vL;
#include <opaque_fragment>`)},{p:new Ct(i,3),n:new Ct(t,3),c:new Ct(e,1),m:l}}function av(){let i=new We({vertexColors:!0});return i.onBeforeCompile=t=>{Object.assign(t.uniforms,Ue),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 wuv; varying vec3 vU; varying vec4 vWs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=wuv; vWs=vec4((modelMatrix*vec4(position,1.0)).xyz,normal.y);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vU; varying vec4 vWs;`+Fc+Cn+gi+" float gLit; vec3 gCol=vec3(1.0,0.66,0.3);").replace("#include <color_fragment>",`#include <color_fragment>
        gLit=0.0; diffuseColor.rgb*=0.9+0.2*mtN(vU.xy*vec2(1.3,2.1)+vU.z);
        if(vU.z>0.5){ vec2 c=vec2(vU.x/2.9,(vU.y-0.35)/2.95), f=fract(c), id=floor(c); float fw=length(vViewPosition);
          if(id.y>=0.0){ float a=step(abs(f.x-0.5),0.21)*step(abs(f.y-0.5),0.24), b=step(abs(f.x-0.5),0.17)*step(abs(f.y-0.5),0.205); b*=1.0-step(abs(f.x-0.5),0.012)*step(fw,60.0);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.72),a); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.035,0.05,0.062),b); float hl=mtH(id+vU.z*7.3); gLit=b*step(1.0-uSvit,hl)*step(0.4,uNight); float fr=fract(hl*57.0); gCol=fr<0.62?vec3(1.0,0.66,0.3):fr<0.88?vec3(1.0,0.83,0.58):vec3(0.45,0.62,1.0)*(0.7+0.3*mtH(vec2(floor(uT*3.0),hl))); gCol*=0.6+0.7*fract(hl*131.0); gCol*=0.75+0.5*f.y; }
          diffuseColor.rgb*=mix(0.62,1.0,smoothstep(0.0,0.35,vU.y)); }
        else diffuseColor.rgb*=0.9+0.2*step(0.5,fract(vU.y*2.6));
        diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vWs.xyz,vWs.w)*0.95);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,gCol*0.95,gLit);
#include <opaque_fragment>`)},i}var Qo=class{constructor(t,e,n,s){this.scene=t,this.net=e,this.world=n,this.ch=new Map,this.range=1400,this.dens=1,Ue.uDet.value=s,this.wall=av(),this.deckM=n.m.stat,this.seg=new Map,this.coarse=[],this.miss=999,this.cc=document.createElement("canvas"),this.cm=document.createElement("canvas"),this.jobs=0,this.farInit(),this.fh=ov(),this.extra=null,this.over=[],this.full=!1}origin(t){this.reset(),this.t=new Zo(t),ku((e,n)=>ju(t.lat-n/t.ky,t.lon+e/t.kx)),this.seg=new Map,this.coarse=[],Ue.uAlt.value=t.h0,this.far.visible=!1;for(let e of[this.farT,this.farH])e&&(e.visible=!1);this.fC=this.fJob=null,this.miss=999}add(t){for(let e of t)for(let n=1;n<e.length;n++){let s=e[n-1],r=e[n],o=[s[0],s[1],r[0],r[1],s[5],r[5],s[6]&&s[6]===r[6]?s[6]:0],a=Math.floor((s[0]+r[0])/2/50)+","+Math.floor((s[1]+r[1])/2/50);this.seg.has(a)||this.seg.set(a,[]),this.seg.get(a).push(o),n%12===1&&this.coarse.push([s[0],s[1],s[5]])}}segs(t,e,n,s){let r=[],o=a=>Math.floor(a/50);for(let a=o(t)-1;a<=o(n)+1;a++)for(let l=o(e)-1;l<=o(s)+1;l++){let c=this.seg.get(a+","+l);c&&r.push(...c)}return r}conform(t,e,n,s,r){let o=-1e9,a=1e9,l=1e9,c=0;for(let h=0;h<s.length;h++){let u=s[h];if(u[6]===2)continue;let d=u[2]-u[0],m=u[3]-u[1],g=((t-u[0])*d+(e-u[1])*m)/(d*d+m*m||1e-9);g=g<0?0:g>1?1:g;let x=u[0]+d*g-t,p=u[1]+m*g-e,f=x*x+p*p;if(f>Js*Js)continue;let v=Math.sqrt(f),y=u[4]+(u[5]-u[4])*g+hn,_=Math.max(0,v-Ju)/1.6;if(u[6]){v<5&&y-1.3<a&&(a=y-1.3);continue}y-_>o&&(o=y-_),y+_<a&&(a=y+_),v<l&&(l=v,c=y)}if(r)for(let h of r){let u=Math.max(0,Math.hypot(t-h.c[0],e-h.c[1])-h.r-1.5),d=h.y+hn;u<12&&(o=Math.max(o,d-u/1.6),a=Math.min(a,d+u/1.6))}return o>a?l<Ju+1.5?c:(o+a)/2:n<o?o:n>a?a:n}demGrid(t,e,n,s){let r=this.t,o=new Float32Array(s*s),a=512,l=r.tx(t,Vn)*a-.5,c=r.tx(t+n*(s-1),Vn)*a-.5,h=r.ty(e,Vn)*a-.5,u=r.ty(e+n*(s-1),Vn)*a-.5,d=null,m=null,g=(x,p)=>{let f=Math.floor(x/a),v=Math.floor(p/a),y=f*65536+v;if(y!==d){d=y;let S=r.d.get(Vn+"/"+f+"/"+v);m=S&&S.ok===1?S.data:null}if(!m)return NaN;let _=x-f*a,L=p-v*a;return m.up?m.at(_,L):m.h[L*a+_]};for(let x=0;x<s;x++){let p=h+(u-h)*x/(s-1),f=Math.floor(p),v=p-f;for(let y=0;y<s;y++){let _=l+(c-l)*y/(s-1),L=Math.floor(_),S=_-L,A=(g(L,f)*(1-S)+g(L+1,f)*S)*(1-v)+(g(L,f+1)*(1-S)+g(L+1,f+1)*S)*v;if(A!==A){let R=t+n*y,b=e+n*x,M=1e18;A=0;for(let T of this.coarse){let I=(T[0]-R)**2+(T[1]-b)**2;I<M&&(M=I,A=T[2]+hn)}}o[x*s+y]=A}}return o}need(t,e){let n=this.t,s=Math.floor(n.tx(t*At-12,Vn)),r=Math.floor(n.tx(t*At+At+12,Vn)),o=Math.floor(n.ty(e*At-12,Vn)),a=Math.floor(n.ty(e*At+At+12,Vn)),l=[];for(let c=s;c<=r;c++)for(let h=o;h<=a;h++)l.push([n.vec(Vn,c,h),n.dem(Vn,c,h)]);return l}build(t,e,n){let s=this.need(t,e);if(s.some(([B,$])=>!B.ok||!$.ok))return null;let r=t*At,o=e*At,a=s.filter(([B])=>B.ok===1).map(([B])=>B.data).concat(this.extra?[this.extra]:[]),l=this.segs(r-Js,o-Js,r+At+Js,o+At+Js),c=t+","+e,h=this.ch.get(c),u=this.world.buildings.filter(B=>Math.abs(B.c[0]-r-At/2)<At/2+B.r+15&&Math.abs(B.c[1]-o-At/2)<At/2+B.r+15),d=new cn;d.position.set(r,0,o);let m=l.length&&n<2?n?5:2.5:n===2?20:n||!this.full?10:5,g=At/m+1,x=g+2,p=this.demGrid(r-m,o-m,m,x);if(m<6){let B=p.slice();for(let $=1;$<x-1;$++)for(let lt=1;lt<x-1;lt++){let ot=$*x+lt;B[ot]=(p[ot]*4+(p[ot-1]+p[ot+1]+p[ot-x]+p[ot+x])*2+p[ot-x-1]+p[ot-x+1]+p[ot+x-1]+p[ot+x+1])/16}p=B}if(l.length||u.length)for(let B=0;B<x;B++)for(let $=0;$<x;$++)p[B*x+$]=this.conform(r+($-1)*m,o+(B-1)*m,p[B*x+$],l,u);let f=[],v=[],y=[],_=[],L=1e9,S=-1e9,A=(B,$,lt)=>{let ot=($+1)*x+B+1,vt=p[ot],gt=p[ot-1]-p[ot+1],xt=p[ot-x]-p[ot+x],Zt=Math.hypot(gt,2*m,xt);f.push(B*m,vt-lt,$*m),v.push(gt/Zt,2*m/Zt,xt/Zt),y.push(B*m/At,1-$*m/At),vt<L&&(L=vt),vt>S&&(S=vt)};for(let B=0;B<g;B++)for(let $=0;$<g;$++)A($,B,0);for(let B=0;B<g-1;B++)for(let $=0;$<g-1;$++){let lt=B*g+$,ot=lt+1,vt=lt+g,gt=vt+1;$+B&1?_.push(lt,vt,ot,ot,vt,gt):_.push(lt,vt,gt,lt,gt,ot)}let R=n?9:4,b=B=>{let $=f.length/3;for(let lt=0;lt<g;lt++){let[ot,vt]=B(lt);if(A(ot,vt,0),A(ot,vt,R),lt){let gt=$+2*lt;_.push(gt-2,gt-1,gt,gt,gt-1,gt+1,gt-2,gt,gt-1,gt,gt+1,gt-1)}}};b(B=>[B,0]),b(B=>[B,g-1]),b(B=>[0,B]),b(B=>[g-1,B]);let M=new oe;M.setAttribute("position",new Ct(f,3)),M.setAttribute("normal",new Ct(v,3)),M.setAttribute("uv",new Ct(y,2)),M.setIndex(_);let T=(this.full?[1024,512,256]:[512,256,128])[n],I=B=>{let $=document.createElement("canvas");return $.width=$.height=B,$},E=I(T),U=I(T>>1),w=E.getContext("2d"),C=U.getContext("2d",{willReadFrequently:!0}),F=l.filter(B=>!B[6]).map(B=>[B]);C.setTransform(1,0,0,1,0,0),Bu(w,lv(C,.5),T,r,o,At,this.bezCiest?a.map(B=>({...B,transportation:[]})):a,F,n===0);let z=C.getImageData(0,0,T>>1,T>>1).data,V=(B,$)=>{let lt=new en(B);return $&&(lt.colorSpace=be),lt.anisotropy=8,lt.wrapS=lt.wrapT=li,lt},Q=this.osm?this.osm(t,e,n):null,Z=sv(V(E,!0),V(U,!1),this.mouths(l),Q),j=new se(M,Z);j.receiveShadow=!0,d.add(j);let tt={G:d,osm:Q,cx:t,cz:e,lod:n,g:p,m:x,st:m,mk:z,ms:T>>1,mat:Z,geo:M,mn:L,mx:S,trees:null,hs:[],po:a.flatMap(B=>(B.landcover||[]).filter($=>$.t===3&&$.c==="farmland"&&$.x1>r&&$.x0<r+At&&$.z1>o&&$.z0<o+At).map($=>({x0:$.x0,x1:$.x1,z0:$.z0,z1:$.z1,r:$.r[0],an:Cc($),f:$})))};return h?(tt.trees=h.trees,tt.imp=h.imp,tt.bld=h.bld,tt.hs=h.hs,tt.lp=h.lp,tt.bal=h.bal,h.imp&&d.add(h.imp),h.bld&&d.add(h.bld),this.drop(h,!0)):this.objects(tt,a,l,u),this.ch.set(c,tt),this.scene.add(d),tt}drop(t,e){this.scene.remove(t.G),t.geo.dispose(),t.mat.map.dispose(),t.mat.userData.mask.value.dispose(),t.mat.dispose(),t.osm&&t.osm.dispose(),e||(t.imp&&t.imp.geometry.dispose(),t.bld&&t.bld.traverse(n=>{n.geometry&&n.geometry.dispose()}))}at(t,e){let n=Math.floor(t/At),s=Math.floor(e/At),r=this.ch.get(n+","+s);if(!r)return null;let o=(t-n*At)/r.st+1,a=(e-s*At)/r.st+1,l=Math.floor(o),c=Math.floor(a),h=o-l,u=a-c,d=r.g,m=r.m,g=c*m+l,x=(d[g]*(1-h)+d[g+1]*h)*(1-u)+(d[g+m]*(1-h)+d[g+m+1]*h)*u,p=r.ms,f=(Math.min(p-1,Math.floor((e-s*At)/At*p))*p+Math.min(p-1,Math.floor((t-n*At)/At*p)))*4;return[x,r.mk[f],r.mk[f+1],r.mk[f+2]]}riadky(t,e){let n=this.ch.get(Math.floor(t/At)+","+Math.floor(e/At));if(!n||!n.po)return null;let s=1e9,r=null;for(let o of n.po){if(t<o.x0-15||t>o.x1+15||e<o.z0-15||e>o.z1+15)continue;let a=o.r,l=!1;for(let h=0;h<a.length-2;h+=2)a[h+1]>e!=a[h+3]>e&&t<(a[h+2]-a[h])*(e-a[h+1])/(a[h+3]-a[h+1])+a[h]&&(l=!l);if(l)return o.an;let c=Math.hypot((o.x0+o.x1)/2-t,(o.z0+o.z1)/2-e);c<s&&(s=c,r=o.an)}return r}kraj(t,e,n){let s=this.t;return $u(s.lat0-e/s.ky,s.lon0+t/s.kx,n+s.h0,Math.sin(t*.0017+1.1)*.6+Math.cos(e*.0021+t*6e-4)*.4)}y(t,e,n=0){let s=this.at(t,e);return s?s[0]:n}objects(t,e,n,s){let{cx:r,cz:o}=t,a=r*At,l=o*At,c=vn(Se(r,o)+5),h=r+","+o;this.ch.set(h,t);let u=(I,E)=>I>=a&&I<a+At&&E>=l&&E<l+At,d=[],m=(I,E,U)=>{for(let w of n){if(w[6]===2)continue;let C=w[2]-w[0],F=w[3]-w[1],z=((I-w[0])*C+(E-w[1])*F)/(C*C+F*F||1e-9);if(z=z<0?0:z>1?1:z,Math.hypot(w[0]+C*z-I,w[1]+F*z-E)<U)return!0}for(let w of s)if(Math.hypot(w.c[0]-I,w.c[1]-E)<w.r+5)return!0;return!1},g=(I,E,U,w,C)=>{if(!u(I,E))return;let F=this.at(I,E);if(F[2]>90||C&&F[1]<90||m(I,E,U===4?7.5:10))return;let z=c()*6.28,V=.78+c()*.4;this.up&&this.up.skr("strom",I,E)||d.push([I,F[0]-.12,E,U,w,z,V])},x=7.4/Math.sqrt(this.dens),p=this.world.blocked(a+At/2,l+At/2,At*.75);for(let I=0;I<At/x;I++)for(let E=0;E<At/x;E++){let U=a+(E+.1+c()*.8)*x,w=l+(I+.1+c()*.8)*x;if(!u(U,w)){c();continue}let C=this.at(U,w);if(C[3]<150)continue;let F=this.kraj(U,w,C[0]),z=(Math.sin(U*.006+1.3)+Math.cos(w*.0075))*.29+.5<F.p,V=this.at(U+(c()-.5)*14,w+(c()-.5)*14);V&&V[3]<100&&c()<.5?g(U,w,4,.7+c()*.8):g(U,w,c()<(z?.6+.4*F.p:.3*F.p)?F.i[c()*F.i.length|0]:F.l[c()*F.l.length|0],(z?.85:.8)+c()*.65)}if(c()<.45){let I=a+c()*At,E=l+c()*At,U=1+Math.floor(c()*c()*8),w=this.kraj(I,E,this.y(Math.min(a+At-.1,I),Math.min(l+At-.1,E))),C=w.m[c()*w.m.length|0];for(let F=0;F<U*2;F++){let z=c()*6.28,V=c()*(4+U*2.4);g(I+Math.cos(z)*V,E+Math.sin(z)*V,F<U?c()<.6?C:w.m[c()*w.m.length|0]:w.p===1?13:4,.6+c()*.6,!0)}}let f=[],v=this.kraj(a+100,l+100,this.y(a+100,l+100)),y=v.m[Se(r>>2,o>>2)%v.m.length];for(let I of t.po)for(let E of Pc(I.f,a,l,At)){let U=(w,C)=>[w*E.ca-C*E.sa,w*E.sa+C*E.ca];for(let w=E.x+5;w<E.x+E.L;w+=9){let C=Se(Math.round(w),Math.round(E.z));if(C%100<(E.h%4?9:34)){let[F,z]=U(w,E.z+.6);u(F,z)&&this.at(F,z)[1]>60&&g(F,z,C%11?4:v.m[C%v.m.length],C%11?.5+C%70/100:.6+C%50/100)}}if(E.id>=0&&zi[E.id][4]==="balik")for(let w=E.x+20;w<E.x+E.L-15;w+=34)for(let C=E.z+14;C<E.z+E.W-10;C+=26){let F=Se(Math.round(w)+3,Math.round(C));if(F%10>5)continue;let[z,V]=U(w+F%12,C+(F>>4)%9);u(z,V)&&Math.abs(this.at(z,V)[1]-64-E.id*8)<3&&!m(z,V,9)&&f.push([z,this.at(z,V)[0],V,F%314/100])}}let _=new Set;for(let I of e)for(let E of I.waterway||[])if(!(E.t!==2||E.b==="tunnel"||E.c==="drain"||E.x1<a||E.x0>a+At||E.z1<l||E.z0>l+At))for(let U of E.r)for(let w=2;w<U.length;w+=2){let C=U[w]-U[w-2],F=U[w+1]-U[w-1],z=Math.hypot(C,F);for(let V=0;V<z;V+=7)for(let Q of[-1,1]){let Z=Se(Math.round(U[w-2]+V),Math.round(U[w-1])*Q),j=U[w-2]+C*V/z-F/z*Q*(3.5+Z%5+(E.c==="river"?14:0)),tt=U[w-1]+F*V/z+C/z*Q*(3.5+Z%5+(E.c==="river"?14:0));Z%10<6&&g(j,tt,Z%3?4:v.v[(Z>>>3)%v.v.length],.6+Z%60/100)}}for(let I of e)for(let E of I.transportation||[]){if(E.t!==2||E.b||!(nn[E.c]>=5&&nn[E.c]<=8)||E.x1<a||E.x0>a+At||E.z1<l||E.z0>l+At||Se(Math.round(E.r[0][0]/400),Math.round(E.r[0][1]/400))%5>1)continue;let U=nn[E.c]/2+3.2;for(let w of E.r){let C=4;for(let F=2;F<w.length;F+=2){let z=w[F]-w[F-2],V=w[F+1]-w[F-1],Q=Math.hypot(z,V)||1;for(;C<Q;C+=y===8?9:14)for(let Z of[-1,1]){let j=w[F-2]+z*C/Q-V/Q*U*Z,tt=w[F-1]+V*C/Q+z/Q*U*Z,B=Se(Math.round(j),Math.round(tt));B%8&&u(j,tt)&&this.at(j,tt)[3]<100&&g(j,tt,y,.7+B%35/100,!0)}C-=Q}}}let L={p:[],n:[],c:[],u:[]},S=[];for(let I of e)for(let E of I.poi||[])S.push([E.r[0][0],E.r[0][1]]);for(let I of e)for(let E of I.building||[]){if(E.t!==3||E.x1<a||E.x0>a+At||E.z1<l||E.z0>l+At)continue;let U=E.r[0],w=U.length/2-1;if(w<3)continue;let C=0,F=0;for(let j=0;j<w;j++)C+=U[2*j]/w,F+=U[2*j+1]/w;if(!u(C,F))continue;let z=Math.round(C)+","+Math.round(F);if(_.has(z)||(_.add(z),this.world.buildings.some(j=>Math.hypot(j.c[0]-C,j.c[1]-F)<j.r+3)||m(C,F,5)||p&&p(C,F,1)))continue;{let j=[];for(let tt=0;tt<w;tt++)j.push([U[2*tt],U[2*tt+1]]);if(this.world.podBudovou(j,!0))continue}if(this.up&&this.up.skr("dom",C,F))continue;let V=this.over.find(j=>Math.hypot(j.x-C,j.z-F)<5),Q=uv(L,U,w,V&&V.h?V.h:E.h||5,C,F,a,l,(j,tt)=>this.at(Math.min(a+At-.01,Math.max(a,j)),Math.min(l+At-.01,Math.max(l,tt)))[0],v,S.some(j=>j[0]>E.x0-3&&j[0]<E.x1+3&&j[1]>E.z0-3&&j[1]<E.z1+3),V&&V.farba);Q&&t.hs.push({g:U,n:w,ax:C,az:F,top:Q,x0:E.x0,x1:E.x1,z0:E.z0,z1:E.z1});let Z=Se(Math.round(C),Math.round(F));if(Z%3===0&&d.length<4e3){let j=Z%628/100,tt=11+Z%7;g(C+Math.cos(j)*tt,F+Math.sin(j)*tt,Z%5?v.o[(Z>>>3)%v.o.length]:4,.5+Z%40/100)}}t.bal=f;for(let[I,E,U,w]of f){let C=Math.cos(w),F=Math.sin(w),z=.72,V=.62,Q=12,Z=(tt,B)=>{let $=tt/Q*6.2832,lt=Math.cos($)*z;return[I-a+lt*C-B*V*F,E+z-.05+Math.sin($)*z,U-l+lt*F+B*V*C]},j=(tt,B,$,lt,ot)=>{for(let vt of[tt,B,$])L.p.push(...vt),L.n.push(...lt),L.c.push(...ot),L.u.push(0,.1,0)};for(let tt=0;tt<Q;tt++){let B=(tt+.5)/Q*6.2832,$=[Math.cos(B)*C,Math.sin(B),Math.cos(B)*F],lt=Z(tt,-1),ot=Z(tt+1,-1),vt=Z(tt+1,1),gt=Z(tt,1);j(lt,vt,ot,$,[.5,.39,.17]),j(lt,gt,vt,$,[.5,.39,.17]);for(let xt of[-1,1]){let Zt=[I-a-xt*V*F,E+z-.05,U-l+xt*V*C],Pt=Z(tt,xt),qt=Z(tt+1,xt);xt>0?j(Zt,Pt,qt,[-F,0,C],[.42,.32,.14]):j(Zt,qt,Pt,[F,0,-C],[.42,.32,.14])}}}let A=[];for(let I of e)for(let E of I.transportation||[])if(!(E.t!==2||E.b||!(nn[E.c]>=4&&nn[E.c]<=8)||E.x1<a||E.x0>a+At||E.z1<l||E.z0>l+At))for(let U of E.r){let w=Se(Math.round(U[0]),Math.round(U[1]))%30;for(let C=2;C<U.length;C+=2){let F=U[C]-U[C-2],z=U[C+1]-U[C-1],V=Math.hypot(F,z)||1;for(;w<V&&A.length<36;w+=38){let Q=nn[E.c]/2+1.3,Z=U[C-2]+F*w/V-z/V*Q,j=U[C-1]+z*w/V+F/V*Q;!u(Z,j)||m(Z,j,6)||A.some(tt=>Math.hypot(tt[0]-Z,tt[2]-j)<24)||!t.hs.some(tt=>Z>tt.x0-34&&Z<tt.x1+34&&j>tt.z0-34&&j<tt.z1+34)||t.hs.some(tt=>Z>tt.x0-.6&&Z<tt.x1+.6&&j>tt.z0-.6&&j<tt.z1+.6)||A.push([Z,this.at(Z,j)[0],j,z/V,-F/V])}w-=V}}let R=(I,E)=>this.at(Math.min(a+At-.01,Math.max(a,I)),Math.min(l+At-.01,Math.max(l,E)))[0],b=this.up?A.filter(I=>!this.up.skr("lampa",I[0],I[2])):A,M=(t.lp=b).map(([I,E,U,w,C])=>{let F=(Z,j,tt,B,$,lt,ot)=>{let vt=Math.abs($-j)>1;for(let[gt,xt]of vt?[[ot,0],[0,ot],[-ot,0],[0,-ot]]:[[0,1],[0,-1]]){let Zt=vt?[Math.sign(gt),0,Math.sign(xt)]:[0,xt,0],Pt=vt?[[Z+gt-xt,j,tt+xt+gt],[Z+gt+xt,j,tt+xt-gt],[B+gt+xt,$,lt+xt-gt],[B+gt-xt,$,lt+xt+gt]]:[[Z-C*ot,j+xt*ot,tt+w*ot],[Z+C*ot,j+xt*ot,tt-w*ot],[B+C*ot,$+xt*ot,lt-w*ot],[B-C*ot,$+xt*ot,lt+w*ot]];for(let qt of[0,1,2,0,2,3,2,1,0,3,2,0]){let G=Pt[qt];L.p.push(G[0]-a,G[1],G[2]-l),L.n.push(...Zt),L.c.push(.2,.21,.22),L.u.push(0,.1,0)}}};F(I,E-.3,U,I,E+6,U,.055),F(I,E+6,U,I+w*1.3,E+6.15,U+C*1.3,.09);let z=I+w*1.3,V=U+C*1.3,Q=9;return[z-a,E+6.02,V-l,[R(z-Q,V-Q),R(z+Q,V-Q),R(z+Q,V+Q),R(z-Q,V+Q)]]}),T=new cn;if(M.length&&T.add(Go(M)),L.p.length){let I=new oe;I.setAttribute("position",new Ct(L.p,3)),I.setAttribute("normal",new Ct(L.n,3)),I.setAttribute("color",new Ct(L.c,3)),I.setAttribute("wuv",new Ct(L.u,3));let E=new se(I,this.wall);E.castShadow=E.receiveShadow=!0,T.add(E)}this.decks(T,e,a,l,u),T.children.length&&(t.bld=T,t.G.add(T)),t.trees=d,d.length&&(t.imp=this.trees.impostors(d,a,l),t.G.add(t.imp)),this.vrstvy&&(t.imp&&t.imp.layers.set(xn.stromy),t.bld&&t.bld.traverse(I=>I.layers.set(xn.domy)))}mouths(t){let e=t.filter(a=>a[6]===2);if(!e.length)return e;let n=t.filter(a=>a[6]!==2),s=(a,l)=>n.some(c=>Math.hypot(c[0]-a,c[1]-l)<.5||Math.hypot(c[2]-a,c[3]-l)<.5),r=[];for(let a of e)s(a[0],a[1])&&r.push([a[0],a[1]]),s(a[2],a[3])&&r.push([a[2],a[3]]);let o=a=>Math.min(1e9,...r.map(l=>Math.hypot((a[0]+a[2])/2-l[0],(a[1]+a[3])/2-l[1])));return e.filter(a=>o(a)<130).sort((a,l)=>o(a)-o(l)).slice(0,8)}hit(t,e,n,s,r,o,a=1.3){let l=Math.min(t,s)-a,c=Math.max(t,s)+a,h=Math.min(n,o)-a,u=Math.max(n,o)+a,d=[];for(let x=Math.floor(l/At);x<=Math.floor(c/At);x++)for(let p=Math.floor(h/At);p<=Math.floor(u/At);p++){let f=this.ch.get(x+","+p);if(f)for(let v of f.hs)v.x1>l&&v.x0<c&&v.z1>h&&v.z0<u&&d.push(v)}for(let x of this.world.buildings)x.c[0]+x.r>l&&x.c[0]-x.r<c&&x.c[1]+x.r>h&&x.c[1]-x.r<u&&d.push(x.box||(x.box={g:x.pts.flat().concat(x.pts[0]),n:x.pts.length,top:x.y+Math.max(1,x.l)*3.5+5.5}));if(!d.length)return!1;let m=Math.hypot(s-t,r-e,o-n),g=Math.ceil(m/.8);for(let x=0;x<=g;x++){let p=x/g,f=t+(s-t)*p,v=e+(r-e)*p,y=n+(o-n)*p;for(let _ of d){if(v>_.top+.8)continue;let L=!1,S=!1,A=_.g;for(let R=0;R<_.n;R++){let b=A[2*R],M=A[2*R+1],T=A[2*R+2],I=A[2*R+3];M>y!=I>y&&f<(T-b)*(y-M)/(I-M)+b&&(L=!L);let E=T-b,U=I-M,w=Math.max(0,Math.min(1,((f-b)*E+(y-M)*U)/(E*E+U*U||1e-9)));Math.hypot(b+E*w-f,M+U*w-y)<a&&(S=!0)}if(L||S)return!0}}return!1}decks(t,e,n,s,r){let o=[],a=[],l=[],c=(h,u,d,m,g)=>{let x=[u[0]-h[0],u[1]-h[1],u[2]-h[2]],p=[m[0]-h[0],m[1]-h[1],m[2]-h[2]],f=[x[1]*p[2]-x[2]*p[1],x[2]*p[0]-x[0]*p[2],x[0]*p[1]-x[1]*p[0]],v=Math.hypot(...f)||1;for(let y of[h,u,d,h,d,m])o.push(...y),a.push(f[0]/v,f[1]/v,f[2]/v),l.push(...g)};for(let h of e)for(let u of h.transportation||[])if(!(u.t!==2||u.b!=="bridge"||!nn[u.c]))for(let d of u.r){let m=d.length/2,g=(m>>1)*2;if(!r(d[g],d[g+1]))continue;let x=[0];for(let T=1;T<m;T++)x.push(x[T-1]+Math.hypot(d[2*T]-d[2*T-2],d[2*T+1]-d[2*T-1]));let p=x[m-1];if(p<3)continue;let f=(T,I)=>this.demGrid(T-1,I-1,2,2)[0],v=f(d[0],d[1]),y=f(d[2*m-2],d[2*m-1]),_=nn[u.c]/2+.8,L=[],S=0;for(let T=0;T<m;T++){let I=T?Math.ceil((x[T]-x[T-1])/12):1;for(let E=T?1:I;E<=I;E++){let U=T?E/I:1,w=T?T-1:0,C=d[2*w]+(d[2*T]-d[2*w])*U,F=d[2*w+1]+(d[2*T+1]-d[2*w+1])*U,z=x[w]+(x[T]-x[w])*U,V=v+(y-v)*z/p+.12;L.push([C,F,V]);for(let Q of this.segs(C-6,F-6,C+6,F+6))Math.hypot((Q[0]+Q[2])/2-C,(Q[1]+Q[3])/2-F)<14&&(S=Math.max(S,Math.max(Q[4],Q[5])+7.4-V))}}if(u.dk={g:d,y0:v+.12,y1:y+.12,up:Math.max(0,S)},S>9){u.dk.up=0;continue}let A=u.c==="path"?[.36,.33,.28]:[.115,.115,.12],R=[.42,.41,.385],b=L.map((T,I)=>{let E=L[Math.max(0,I-1)],U=L[Math.min(L.length-1,I+1)],w=Math.hypot(U[0]-E[0],U[1]-E[1])||1,C=-(U[1]-E[1])/w*_,F=(U[0]-E[0])/w*_,z=T[2]+Math.max(0,S);return[[T[0]-C-n,z,T[1]-F-s],[T[0]+C-n,z,T[1]+F-s]]}),M=(T,I)=>[T[0],T[1]+I,T[2]];for(let T=1;T<b.length;T++){let[I,E]=b[T-1],[U,w]=b[T];if(c(I,E,w,U,A),c(E,I,U,w,A),c(M(I,-1),M(U,-1),M(w,-1),M(E,-1),R),c(M(I,.9),M(U,.9),M(U,-1),M(I,-1),R),c(M(I,-1),M(U,-1),M(U,.9),M(I,.9),R),c(M(E,-1),M(w,-1),M(w,.9),M(E,.9),R),c(M(E,.9),M(w,.9),M(w,-1),M(E,-1),R),T%3===2&&p>40){let C=(I[0]+E[0])/2,F=(I[2]+E[2])/2,z=I[1]-1,V=-40;if(!this.net||this.net.near(C+n,F+s,5)>4.5)for(let[Q,Z,j,tt]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])c([C+Q,z,F+Z],[C+j,z,F+tt],[C+j,z+V,F+tt],[C+Q,z+V,F+Z],R)}}}if(o.length){let h=new oe;h.setAttribute("position",new Ct(o,3)),h.setAttribute("normal",new Ct(a,3)),h.setAttribute("color",new Ct(l,3));let u=new se(h,this.deckM);u.castShadow=u.receiveShadow=!0,t.add(u)}}farInit(){let t=this.fN=401,e=new oe,n=[];this.fU=new Float32Array(t);for(let s=0;s<t;s++){let r=s/(t-1)*2-1;this.fU[s]=Math.sign(r)*(7e3*Math.abs(r)+29e3*r*r)}e.setAttribute("position",new De(new Float32Array(t*t*3),3)),e.setAttribute("normal",new De(new Float32Array(t*t*3),3));for(let s=0;s<t-1;s++)for(let r=0;r<t-1;r++){let o=s*t+r;n.push(o,o+t,o+1,o+1,o+t,o+t+1)}e.setIndex(n),this.far=new se(e,rv()),this.far.frustumCulled=!1,this.far.visible=!1,this.scene.add(this.far),this.fC=null,this.fJob=null}farUpdate(t,e){if(this.fJob){let c=performance.now();for(;performance.now()-c<(this.fast?40:3);)if(this.fJob.next().done){this.fJob=null;break}return}let n=Math.round(t/1500)*1500,s=Math.round(e/1500)*1500;if(this.fC&&this.fC[0]===n&&this.fC[1]===s&&!this.fRe)return;let r=this.t,o=[],a=[],l=!1;for(let[c,h,u,d]of[[10,36e3,o,"dem"],[12,9e3,o,"dem"],[12,9e3,a,"vec"],[9,36e3,a,"vec"]])for(let m=Math.floor(r.tx(n-h,c));m<=Math.floor(r.tx(n+h,c));m++)for(let g=Math.floor(r.ty(s-h,c));g<=Math.floor(r.ty(s+h,c));g++){let x=r[d](c,m,g);u.push(x),x.ok||(l=!0)}l||(this.fC=[n,s],this.fRe=!1,this.fJob=this.farBuild(n,s,a))}*farBuild(t,e,n){let s=this.fN,r=this.fU,o=this.t,a={};for(let[S,A,R]of[[9,36e3,1024],[12,9e3,2048]]){let b=document.createElement("canvas");b.width=b.height=R;let M=b.getContext("2d",{willReadFrequently:!0}),T=R/(2*A),I={fill(){},save(){},restore(){},clip(){},transform(){},fillRect(){}};M.fillStyle="#5a7030",M.fillRect(0,0,R,R),M.setTransform(T,0,0,T,(A-t)*T,(A-e)*T);let E=C=>n.filter(F=>F.ok===1&&F.z===S).flatMap(F=>F.data[C]||[]),U=(C,F)=>{M.fillStyle=F,M.fill(mi(C),"evenodd")},w=0;for(let C of E("landuse"))C.t===3&&(C.c==="residential"?U(C,"#76784f"):(C.c==="industrial"||C.c==="quarry"||C.c==="commercial")&&U(C,"#98948a"));yield;for(let C of E("landcover"))C.t===3&&C.c==="farmland"&&(S===12?Ic(M,I,C,Math.max(t-A,C.x0),Math.max(e-A,C.z0),Math.min(2*A,Math.max(C.x1-C.x0,C.z1-C.z0)),!1):U(C,["#8a8a42","#96904c","#6f7f36"][Math.abs(Math.round(C.x0))%3]),++w%40===0&&(yield));yield;for(let C of E("landcover"))C.t===3&&(C.c==="wood"?U(C,"#2a3a1c"):C.c==="rock"&&U(C,"#8b877c"));if(yield,S===12){M.lineCap="round";for(let C of E("transportation"))C.t===2&&nn[C.c]>=5&&C.b!=="tunnel"&&(M.strokeStyle="#77756e",M.lineWidth=Math.max(9,nn[C.c]),M.stroke(mi(C)));for(let C of E("waterway"))C.t===2&&C.c==="river"&&(M.strokeStyle="#0000ff",M.lineWidth=12,M.stroke(mi(C)))}for(let C of E("water"))C.t===3&&U(C,"#0000ff");yield,a[S]={c:b,d:M.getImageData(0,0,R,R).data,R:A,S:R},yield}let l=(S,A,R)=>{let b=Math.min(S.S-1,Math.max(0,Math.floor((A-t+S.R)/(2*S.R)*S.S)));return(Math.min(S.S-1,Math.max(0,Math.floor((R-e+S.R)/(2*S.R)*S.S)))*S.S+b)*4},c=new Float32Array(s*s),h=new Float64Array(s),u=new Float64Array(s);for(let S=0;S<s;S++)h[S]=o.tx(t+r[S],10)*512-.5,u[S]=o.tx(t+r[S],12)*512-.5;let d=(S,A,R)=>{let b=Math.floor(A),M=Math.floor(R),T=A-b,I=R-M,E=(U,w)=>{let C=o.d.get(S+"/"+(U>>9)+"/"+(w>>9));return C&&C.ok===1?C.data.h[(w&511)*512+(U&511)]:NaN};return(E(b,M)*(1-T)+E(b+1,M)*T)*(1-I)+(E(b,M+1)*(1-T)+E(b+1,M+1)*T)*I};for(let S=0;S<s;S++){let A=e+r[S],R=o.ty(A,10)*512-.5,b=o.ty(A,12)*512-.5;for(let M=0;M<s;M++){let T=Math.abs(r[M])<8800&&Math.abs(r[S])<8800,I=T?d(12,u[M],b):d(10,h[M],R);I!==I&&(I=d(10,h[M],R)),I!==I&&(I=0);let E=T?a[12]:a[9],U=l(E,t+r[M],A);E.d[U]===42&&E.d[U+1]===58&&(I+=9+Se(M+t,S+e)%5),c[S*s+M]=I}S%6===5&&(yield)}let m=this.far.geometry,g=m.attributes.position.array.slice(),x=m.attributes.normal.array.slice();for(let S=0;S<s;S++){for(let A=0;A<s;A++){let R=S*s+A,b=Math.max(0,A-1),M=Math.min(s-1,A+1),T=Math.max(0,S-1),I=Math.min(s-1,S+1),E=(c[S*s+b]-c[S*s+M])/(r[M]-r[b]),U=(c[T*s+A]-c[I*s+A])/(r[I]-r[T]),w=Math.hypot(E,1,U),C=Math.hypot(r[A],r[S]);g[3*R]=r[A],g[3*R+1]=c[R]-2-C*C/12742e3,g[3*R+2]=r[S],x[3*R]=E/w,x[3*R+1]=1/w,x[3*R+2]=U/w}S%40===39&&(yield)}let p=[],f=(S,A)=>{let R=C=>{let F=Math.abs(C),z=(-7e3+Math.sqrt(7e3*7e3+4*29e3*F))/58e3;return(Math.sign(C)*z+1)/2*(s-1)},b=R(S),M=R(A),T=Math.min(s-2,Math.floor(b)),I=Math.min(s-2,Math.floor(M)),E=b-T,U=M-I,w=I*s+T;return(c[w]*(1-E)+c[w+1]*E)*(1-U)+(c[w+s]*(1-E)+c[w+s+1]*E)*U},v=this.full?7500:5500,y=this.full?34:40,_=[];if(this.dens>.6)for(let S=-Math.floor(v/y)*y;S<v;S+=y){for(let A=-Math.floor(v/y)*y;A<v;A+=y){let R=Se(Math.round((t+A)/y),Math.round((e+S)/y)),b=A+R%y,M=S+(R>>>8)%y,T=l(a[12],t+b,e+M),I=a[12].d,E=b*b+M*M;if(E>v*v)continue;if(I[T]===118&&I[T+1]===120){(R>>>6)%10<7&&_.push([b,f(b,M)-2.6-E/12742e3,M,(R>>>3)%628/100,(R>>>9)%100/100,(R>>>13)%100/100,.8+(R>>>17)%60/100]);continue}if(I[T]!==42||I[T+1]!==58||E>25e6&&R%2)continue;let U=f(b,M)-13-(b*b+M*M)/12742e3;p.push([t+b,U,e+M,(w=>(Math.sin((t+b)*.006+1.3)+Math.cos((e+M)*.0075))*.29+.5<w.p?w.i[(R>>>4)%w.i.length]:w.l[(R>>>4)%w.l.length])(this.kraj(t+b,e+M,U+13)),1.25+(R>>>12)%60/100,R%628/100,.7+(R>>>16)%30/100])}Math.round(S/y)%20===0&&(yield)}this.farT&&(this.scene.remove(this.farT),this.farT.geometry.dispose()),this.farT=this.trees.impostors(p,t,e,!0),this.farT.position.set(t,0,e),this.scene.add(this.farT),this.vrstvy&&this.farT.layers.set(xn.stromy),this.farH&&(this.scene.remove(this.farH),this.farH.geometry.dispose());{let S=new rs,A=new Float32Array(_.length*4),R=new Float32Array(_.length*4);_.forEach((b,M)=>{A.set(b.slice(0,4),M*4),R.set([b[4],b[5],0,b[6]],M*4)}),S.setAttribute("position",this.fh.p),S.setAttribute("normal",this.fh.n),S.setAttribute("ro",this.fh.c),S.setAttribute("ia",new Sn(A,4)),S.setAttribute("ib",new Sn(R,4)),S.instanceCount=_.length,this.farH=new se(S,this.fh.m),this.farH.frustumCulled=!1,this.farH.position.set(t,0,e),this.scene.add(this.farH)}let L=S=>{let A=new en(S);return A.colorSpace=be,A.anisotropy=8,A};for(let[S,A]of[[Ue.uFa,12],[Ue.uFb,9]])S.value&&S.value.dispose(),S.value=L(a[A].c);Ue.uFc.value.set(t,e),m.attributes.position.array.set(g),m.attributes.normal.array.set(x);for(let S of["position","normal"])m.attributes[S].needsUpdate=!0;this.far.position.set(t,0,e),this.far.visible=!0}lodOf(t,e){let n=this.full?[340,1e3]:[420,900],s=60;return e===0&&t<n[0]+s||t<n[0]?0:e===1&&t<n[1]+s||t<n[1]?1:2}eff(t,e,n){let s=n;for(let r of this.way||[]){if(r[2]>(this.ah||0))break;let o=Math.hypot(t-r[0],e-r[1]);o<420&&(s=Math.min(s,o+Math.max(0,r[2]-(this.full?850:500))))}return s}update(t,e,n,s){Ue.uT.value+=s,Ue.uSun.value.copy(n.dir),Ue.uSunC.value.copy(n.u.sunC.value),Ue.uZen.value.copy(n.u.zen.value),Ue.uHor.value.copy(n.u.hor.value),Ue.uNight.value=n.night,Ue.uSvit.value=Lu(n.hour??12),Iu(n.night),Ue.uCam.value.copy(t);let r=Math.ceil(this.range/At)+1,o=Math.floor(e.x/At),a=Math.floor(e.z/At),l=[],c=this.range-40,h=0;for(let x=-r;x<=r;x++)for(let p=-r;p<=r;p++){let f=(o+x+.5)*At,v=(a+p+.5)*At,y=Math.hypot(f-e.x,v-e.z);if(y>this.range+100)continue;let _=this.ch.get(o+x+","+(a+p)),L=this.eff(f,v,y),S=this.lodOf(L,_?_.lod:-1);_?(_.G.visible=!0,_.lod!==S&&l.push([L+(S>_.lod?12e3:L<900?700:2500),o+x,a+p,S])):(h++,c=Math.min(c,Math.max(0,y-145)),l.push([L,o+x,a+p,S]))}let u=new Set;for(let x of this.way||[]){if(x[2]>this.ah){x[2]%900===0&&(this.t.vec(14,Math.floor(this.t.tx(x[0],14)),Math.floor(this.t.ty(x[1],14))),this.t.dem(14,Math.floor(this.t.tx(x[0],14)),Math.floor(this.t.ty(x[1],14))));continue}for(let p=-2;p<=2;p++)for(let f=-2;f<=2;f++){let v=Math.floor(x[0]/At)+p,y=Math.floor(x[1]/At)+f,_=v+","+y;if(u.has(_))continue;let L=Math.hypot((v+.5)*At-e.x,(y+.5)*At-e.z);if(L<=this.range+100)continue;u.add(_);let S=this.ch.get(_);S?S.G.visible=!1:l.push([L+1500,v,y,2])}}l.sort((x,p)=>x[0]-p[0]);let d=performance.now(),m=this.fast?60:5,g=0;for(let[,x,p,f]of l)if(this.build(x,p,f)&&g++,performance.now()-d>m)break;this.miss=h,Ue.uHole.value=Math.max(0,c),this.trees.u.uHole.value=Ue.uHole.value;for(let[x,p]of this.ch)Math.hypot((p.cx+.5)*At-e.x,(p.cz+.5)*At-e.z)>this.range+350&&!u.has(x)&&(this.drop(p),this.ch.delete(x));this.farUpdate(e.x,e.z),(this.pr=(this.pr||0)+s)>10&&(this.pr=0,this.t.prune(e.x,e.z,4.6)),g&&(this.trees.last=null)}osmKrytie(t){Ue.uOsmK.value=t}reset(){for(let t of this.ch.values())this.drop(t);this.ch.clear()}ready(t){return this.miss===0||this.miss<12}};function lv(i,t){let e=i.setTransform.bind(i),n=i.fillRect.bind(i),s=!0;return new Proxy(i,{get(r,o){if(o==="setTransform")return(l,c,h,u,d,m)=>{s=l===1&&d===0,e(l*t,c*t,h*t,u*t,d*t,m*t)};let a=r[o];return typeof a=="function"?a.bind(r):a},set(r,o,a){return r[o]=a,!0}})}var Ku=[[.33,.1,.05],[.3,.085,.045],[.26,.09,.05],[.36,.13,.07],[.17,.1,.07]],cv=[[.1,.095,.09],[.13,.05,.035],[.07,.085,.075],[.16,.12,.09],[.24,.075,.045],[.09,.075,.065]],Qu=[[.7,.66,.54],[.74,.7,.62],[.68,.56,.34],[.62,.55,.4],[.72,.62,.44],[.56,.6,.5]],tf=[[.62,.55,.4],[.66,.62,.54],[.55,.47,.33],[.6,.44,.32],[.5,.53,.44],[.68,.66,.6],[.58,.5,.42],[.45,.36,.28]],hv=[[.24,.075,.045],[.19,.06,.04],[.1,.095,.09],[.16,.09,.06],[.28,.1,.055]];function uv(i,t,e,n,s,r,o,a,l,c,h,u){let d=Se(Math.round(s*2),Math.round(r*2)),m=1+d%97,g=u||(c.p>.7&&c.m[0]!==11&&d%6===0?[.24,.13,.07]:c.m[0]===11||c.p<.1?Qu[d%Qu.length]:tf[d%tf.length]),x=c.p>.7&&c.m[0]!==11,p=x?cv:c.p<.1||c.m[0]===11?Ku:hv,f=p[(d>>>4)%p.length],v=0,y=1e9,_=-1e9,L=0,S=1,A=0;for(let w=0;w<e;w++){let C=t[2*w],F=t[2*w+1],z=t[2*w+2],V=t[2*w+3],Q=Math.hypot(z-C,V-F),Z=l(C,F);v+=C*V-z*F,y=Math.min(y,Z),_=Math.max(_,Z),Q>L&&(L=Q,S=(z-C)/Q,A=(V-F)/Q)}let R=v>0?1:-1;if(v=Math.abs(v)/2,v<8)return 0;let b=v<420&&n<=9&&e<=14,M=v<28?2.4:n<=5.01?b?3.3+d%3*1.3:4.5+d%3:b?n-1.5:n,T=y-.6,I=Math.max(_,y+.3)+M,E=(w,C,F,z,V,Q,Z)=>{let j=[C[0]-w[0],C[1]-w[1],C[2]-w[2]],tt=[F[0]-w[0],F[1]-w[1],F[2]-w[2]],B=[j[1]*tt[2]-j[2]*tt[1],j[2]*tt[0]-j[0]*tt[2],j[0]*tt[1]-j[1]*tt[0]],$=Math.hypot(...B)||1;for(let[lt,ot]of[[w,V],[C,Q],[F,Z]])i.p.push(lt[0]-o,lt[1],lt[2]-a),i.n.push(B[0]/$,B[1]/$,B[2]/$),i.c.push(...z),i.u.push(...ot)};for(let w=0;w<e;w++){let C=[t[2*w],t[2*w+1]],F=[t[2*w+2],t[2*w+3]];R>0&&([C,F]=[F,C]);let z=Math.hypot(F[0]-C[0],F[1]-C[1]),V=Math.max(1,Math.round(z/2.9))*2.9,Q=T-_,Z=v<28||z<2.2?0:m,j=[[C[0],T,C[1]],[F[0],T,F[1]],[F[0],I,F[1]],[C[0],I,C[1]]],tt=[[0,Q,Z],[V,Q,Z],[V,M,Z],[0,M,Z]];E(j[0],j[1],j[2],g,tt[0],tt[1],tt[2]),E(j[0],j[2],j[3],g,tt[0],tt[2],tt[3])}let U=[0,0,0];if(b){let w=1e9,C=-1e9,F=1e9,z=-1e9;for(let pe=0;pe<e;pe++){let Bt=t[2*pe]*S+t[2*pe+1]*A,Vt=-t[2*pe]*A+t[2*pe+1]*S;w=Math.min(w,Bt),C=Math.max(C,Bt),F=Math.min(F,Vt),z=Math.max(z,Vt)}z-F>C-w&&([S,A]=[-A,S],[w,C,F,z]=[F,z,-C,-w]);let V=v<28?.25:.5,Q=(z-F)/2*((x?.86:p===Ku?.55:.62)+d%4*.09),Z=(F+z)/2,j=(z-F)/2+V,tt=V*Q/((z-F)/2),B=(pe,Bt,Vt)=>[pe*S-Bt*A,Vt,pe*A+Bt*S],$=d%5===0?Math.min(j,(C-w)/2):0,lt=B(w-($?-$:V),Z,I+Q),ot=B(C+($?-$:V),Z,I+Q),vt=B(w-V,Z-j,I-tt),gt=B(C+V,Z-j,I-tt),xt=B(w-V,Z+j,I-tt),Zt=B(C+V,Z+j,I-tt),Pt=[0,0,0],qt=[0,j,0];E(gt,vt,lt,f,Pt,Pt,qt),E(gt,lt,ot,f,Pt,qt,qt),E(xt,Zt,ot,f,Pt,Pt,qt),E(xt,ot,lt,f,Pt,qt,qt);let G=[.3,.27,.22];if(E(vt,gt,ot,G,U,U,U),E(vt,ot,lt,G,U,U,U),E(Zt,xt,lt,G,U,U,U),E(Zt,lt,ot,G,U,U,U),$)E(vt,xt,lt,f,Pt,Pt,qt),E(Zt,gt,ot,f,Pt,Pt,qt);else{let pe=B(w,Z-j+V,I),Bt=B(w,Z+j-V,I),Vt=B(w,Z,I+Q-.02),It=B(C,Z-j+V,I),le=B(C,Z+j-V,I),Lt=B(C,Z,I+Q-.02);E(pe,Bt,Vt,g,U,U,U),E(le,It,Lt,g,U,U,U)}if(v>60){let[pe,,Bt]=B((w+C)/2+1.2,Z+j*.35,0),Vt=I+Q*.5;ef(E,pe,Bt,.32,Vt,I+Q+.7,[.3,.13,.09])}}else{let w=[];for(let F=0;F<e;F++)w.push(new Qt(t[2*F],t[2*F+1]));let C=v>1500?[.3,.31,.32]:[.24,.235,.225];for(let F of ns.triangulateShape(w,[])){let z=F.map(Q=>[w[Q].x,I-.02,w[Q].y]);(z[1][0]-z[0][0])*(z[2][2]-z[0][2])-(z[1][2]-z[0][2])*(z[2][0]-z[0][0])>0?E(z[0],z[2],z[1],C,U,U,U):E(z[0],z[1],z[2],C,U,U,U)}}if(h&&v>60){let[w,C]=[s+S*L*.42,r+A*L*.42],F=I+13;ef(E,w,C,2.4,T,F,[.68,.65,.56]);let z=2.8;for(let[V,Q,Z,j]of[[-z,-z,z,-z],[z,-z,z,z],[z,z,-z,z],[-z,z,-z,-z]])E([w+Z,F,C+j],[w+V,F,C+Q],[w,F+11,C],[.12,.17,.13],U,U,U)}return b?I+3.2:I}function ef(i,t,e,n,s,r,o){let a=[0,0,0];for(let[c,h,u,d]of[[-n,-n,n,-n],[n,-n,n,n],[n,n,-n,n],[-n,n,-n,-n]]){let m=[t+u,s,e+d],g=[t+c,s,e+h],x=[t+c,r,e+h],p=[t+u,r,e+d];i(m,g,x,o,a,a,a),i(m,x,p,o,a,a,a)}let l=(c,h)=>[t+c*n,r,e+h*n];i(l(-1,-1),l(-1,1),l(1,1),o,a,a,a),i(l(-1,-1),l(1,1),l(1,-1),o,a,a,a)}var fv=[{l:4.2},{l:4.7},{l:5.6},{l:8.5},{l:11.8}],kc=[15330028,12172738,2764081,6120555,10231583,2047866,3104575,13218426,8006172,4157338],as=16777215,Pn=1054235,dv=855310,Gn=1776670;function ea(i,t,e,n=.32){for(let s of[-1,1])for(let r of e)i.rod([s*(t-.2),n,r],[s*(t+.005),n,r],n,dv,14),i.rod([s*(t+.005),n,r],[s*(t+.012),n,r],n*.6,9343636,10)}function zc(i,t,e,n,s=0){let r=t.length;for(let a=0;a<r;a++){let[l,c]=t[a],[h,u]=t[(a+1)%r],d=m=>e-s*Math.max(0,m-.9);i.quad([-d(c),c,l],[-d(u),u,h],[d(u),u,h],[d(c),c,l],n)}let o=[t.reduce((a,l)=>a+l[0],0)/r,t.reduce((a,l)=>a+l[1],0)/r];for(let a of[-1,1])for(let l=0;l<r;l++){let[c,h]=t[l],[u,d]=t[(l+1)%r],m=f=>a*(e-s*Math.max(0,f-.9)),g=[m(h),h,c],x=[m(d),d,u],p=[m(o[1]),o[1],o[0]];a>0?i.tri(p,g,x,n):i.tri(p,x,g,n)}}function rf(i){let t=new ke,e=i?2.35:2.1,n=.88,s=i?e-.12:e-.35;zc(t,[[-e,.32],[-e,.68],[-e+.12,.8],[-.98,.98],[e-.06,1],[e,.75],[e,.32]],n,as),zc(t,[[-1,.95],[-.32,1.42],[s-.55,1.46],[s,.98]],n-.03,as,.24);let r=(o,a,l)=>[l*(n-.02-.24*Math.max(0,a-.9)),a,o];for(let o of[-1,1]){let a=[r(-.86,1.01,o),r(s-.14,1.01,o),r(s-.6,1.38,o),r(-.32,1.38,o)];o>0?t.quad(a[1],a[0],a[3],a[2],Pn):t.quad(...a,Pn),t.box(o*(n-.05),1.18,.32,.06,.4,.06,as),t.box(o*(n+.06),1.03,-.72,.14,.1,.08,Gn)}t.quad([.74,1.01,-.95],[-.74,1.01,-.95],[-.68,1.385,-.4],[.68,1.385,-.4],Pn),t.quad([-.72,1.03,s+0],[.72,1.03,s+0],[.66,1.4,s-.52],[-.66,1.4,s-.52],Pn),t.box(0,.36,-e,1.7,.16,.08,Gn).box(0,.36,e,1.7,.16,.08,Gn).box(0,.56,-e-.005,.8,.12,.03,Gn).box(0,.5,e+.01,.5,.11,.02,as);for(let o of[-1,1])t.box(o*.66,.66,-e+0,.32,.13,.06,16053486).box(o*.7,.78,e-.02,.24,.16,.06,11541524);return ea(t,n,[-1.32,1.3]),t.build()}function pv(){let i=new ke,t=.98;zc(i,[[-2.8,.4],[-2.8,.95],[-2.2,1.25],[-1.55,2.2],[2.75,2.25],[2.8,.4]],t,as),i.quad([.86,1.32,-2.17],[-.86,1.32,-2.17],[-.84,2.08,-1.65],[.84,2.08,-1.65],Pn);for(let e of[-1,1])i.box(e*.985,1.68,-1.05,.02,.56,.8,Pn).box(e*1.08,1.45,-1.75,.16,.3,.1,Gn).box(e*.75,.86,-2.79,.3,.2,.06,16053486).box(e*.88,1.15,2.8,.14,.5,.04,11541524);return i.box(0,.45,-2.8,1.9,.25,.1,Gn).box(0,.45,2.8,1.9,.2,.1,Gn),ea(i,t,[-1.85,1.75],.35),i.build()}function mv(){let i=new ke;i.box(0,2.15,.95,2.45,2.5,6.3,15263972).box(0,.85,.6,.9,.2,7,Gn).box(0,1.75,-3.35,2.3,2.1,1.7,as).box(0,2.15,-4.21,2.05,.85,.04,Pn).box(0,.75,-4.2,2.3,.35,.12,Gn);for(let t of[-1,1])i.box(t*1.16,2.1,-3.55,.02,.7,.8,Pn).box(t*1.3,2.1,-4.1,.2,.5,.12,Gn).box(t*.85,.98,-4.23,.35,.18,.05,16053486).box(t*1,.9,4.12,.3,.16,.05,11541524);return ea(i,1.2,[-3.2,1.9,2.95],.48),i.build()}function gv(){let i=new ke,t=1.27;i.box(0,1.75,0,2.54,2.75,11.8,as).box(0,.45,0,2.5,.2,11.7,Gn).box(0,1.95,-5.905,2.3,1.5,.03,Pn).box(0,2.1,5.905,2.1,1.1,.03,Pn).box(0,2.92,-5.91,1.5,.24,.03,14191134);for(let e of[-1,1]){for(let n=0;n<7;n++)i.box(e*1.275,2.1,-4.6+n*1.55,.02,1.05,1.4,Pn);i.box(e*1,.85,-5.91,.35,.2,.04,16053486).box(e*1.1,1,5.91,.2,.4,.04,11541524)}for(let e of[-4.9,.6])i.box(1.28,1.6,e,.025,2.1,1.1,Pn);return ea(i,t,[-3.3,2.7],.48),i.build()}var ta=class{constructor(t,e,n=!0){this.scene=t,this.max=e,this.mat=new Jn({vertexColors:!0,roughness:.35,metalness:.25}),this.m=[rf(!1),rf(!0),pv(),mv(),gv()].map(o=>{let a=new Rn(o,this.mat,e);return a.count=0,a.frustumCulled=!1,a.castShadow=n,a.receiveShadow=!0,a.setColorAt(0,new Nt(1,1,1)),t.add(a),a});let s=new ke;for(let o of[-1,1])s.box(o*.66,.66,0,.3,.14,.02,16774095);let r=new ke;for(let o of[-1,1])r.box(o*.7,.8,0,.24,.14,.02,16720400);this.lm=[s,r].map(o=>{let a=new Rn(o.build(),new Ge({vertexColors:!0,fog:!1}),e*2);return a.count=0,a.frustumCulled=!1,t.add(a),a}),this.sv=Pu(t,e),this._m=new re,this._q=new He,this._e=new Ve(0,0,0,"YXZ"),this._p=new W,this._1=new W(1,1,1),this._c=new Nt}draw(t,e,n,s,r){this.sv.zac(e,n);let o=this.m.map(()=>0),a=new W,l=0;for(let c of t){if(o[c.k]>=this.max)continue;let h=o[c.k]++,u=this.m[c.k];if(this._q.setFromEuler(this._e.set(c.p||0,c.a,0)),this._m.compose(this._p.set(c.x-e,c.y,c.z-n),this._q,this._1),u.setMatrixAt(h,this._m),u.setColorAt(h,this._c.setHex(c.c)),s&&!c.off&&l<this.max*2){let d=fv[c.k].l/2+.03,m=-Math.sin(c.a),g=-Math.cos(c.a),x=r?r.x-c.x:1,p=r?r.z-c.z:1;x*x+p*p<14e5&&(this._m.compose(a.set(c.x-e+m*d,c.y,c.z-n+g*d),this._q,this._1),this.sv.auto(this._m,c.x-e,c.y+(c.k>1?.2:0),c.z-n,m,g,d+.05,x,p));for(let[f,v]of[[0,1],[1,-1]])this._m.compose(a.set(c.x-e+m*d*v,c.y+(c.k>1?.2:0),c.z-n+g*d*v),this._q,this._1),this.lm[f].setMatrixAt(l,this._m);l++}}this.sv.hotovo(),this.m.forEach((c,h)=>{c.count=o[h],c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0}),this.lm.forEach(c=>{c.count=l,c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0})}clear(){this.sv.zac(0,0),this.sv.hotovo();for(let t of[...this.m,...this.lm])t.count=0}};var xv={green:[.36,.47,.3],yellow:[.66,.56,.3],white:[.72,.71,.67],red:[.5,.2,.15],blue:[.3,.4,.55],brown:[.4,.3,.2],grey:[.5,.5,.49],gray:[.5,.5,.49],orange:[.68,.42,.22],pink:[.68,.5,.47],beige:[.66,.6,.48]},na=class{constructor(t,e,n){Object.assign(this,{scene:t,net:e,land:n}),this.d=new Map,n.okolie=this,this.fl=new ta(t,60)}reset(){for(let t of this.d.values())t.G&&this.scene.remove(t.G);this.d.clear(),this.fl.clear(),this.land.extra=null,this.land.over=[]}near(t,e,n,s){let r=[];for(let o in t){if(this.d.has(o))continue;let a=this.net.stations.find(h=>h.name===o);if(!a||Math.hypot(a.x-e,a.z-n)>s)continue;let l={},c=this.net.gen;this.d.set(o,l),r.push(fetch(t[o]).then(h=>{if(!h.ok)throw new Error(h.status);return h.json()}).then(h=>{c===this.net.gen&&this.d.get(o)===l&&(l.d=h,this.prep(l,h))}).catch(()=>{l.bad=!0}))}return Promise.all(r)}obnov(){for(let t of this.d.values())t.G&&(this.scene.remove(t.G),t.G.traverse(e=>e.geometry&&e.geometry.dispose()),t.G=null,t.vr=0)}xy(t){return[this.net.X(t[0]),this.net.Z(t[1])]}prep(t,e){let n=this.land.extra||(this.land.extra={landuse:[],transportation:[]}),s=(r,o,a)=>{let l=new Float32Array(r.length*2),c=1e9,h=-1e9,u=1e9,d=-1e9;return r.forEach((m,g)=>{l[2*g]=m[0],l[2*g+1]=m[1],c=Math.min(c,m[0]),h=Math.max(h,m[0]),u=Math.min(u,m[1]),d=Math.max(d,m[1])}),{t:o,c:a,s:"",b:"",h:0,r:[l],x0:c,x1:h,z0:u,z1:d}};for(let r of e.parkoviska||[])n.landuse.push(s(r.p.map(o=>this.xy(o)),3,r.povrch==="strk"?"parking_strk":"parking"));for(let r of e.chodniky||[])n.transportation.push(s(r.p.map(o=>this.xy(o)),2,"chodnik"));for(let r of e.budovy||[]){let[o,a]=this.xy(r.p);this.land.over.push({x:o,z:a,farba:xv[r.farba],h:r.poschodia?r.poschodia*3:0})}}build(t){let e=t.d,n=this.net.stations.find(g=>g.name===e.nazov),s=t.G=new cn,r=new ke,o=n.x,a=n.z,l=(g,x)=>this.land.y(g,x,0),c=[],h=g=>{let[x,p]=this.xy(g);return[x,l(x,p),p]};s.position.set(o,0,a),t.cars=[],t.ed=[];let u=(g,x,p,f,v,y)=>{let _=this.land.up&&this.land.up.skr(g,x,f);return _||t.ed.push({d:g,x,y:p-.2,z:f,r:v,h:y}),!_};for(let g of e.parkoviska||[]){let x=g.p.map(R=>this.xy(R)),p=x.length-1,f=0,v=[1,0],y=x[0];for(let R=0;R<p;R++){let b=x[R+1][0]-x[R][0],M=x[R+1][1]-x[R][1],T=Math.hypot(b,M);T>f&&(f=T,v=[b/T,M/T],y=x[R])}let _=[-v[1],v[0]],L=(R,b)=>{let M=!1;for(let T=0;T<p;T++){let[I,E]=x[T],[U,w]=x[T+1];E>b!=w>b&&R<(U-I)*(b-E)/(w-E)+I&&(M=!M)}return M},S=vn(Se(Math.round(x[0][0]),Math.round(x[0][1]))),A=0;for(let R of[1,-1])for(let b=3;b<60;b+=A++%2?11:5.6){let M=!1;for(let T=1.6;T<f-1;T+=2.75){let I=y[0]+v[0]*T+_[0]*b*R,E=y[1]+v[1]*T+_[1]*b*R,U=(w,C)=>L(I+v[0]*w+_[0]*C,E+v[1]*w+_[1]*C);if(U(1,2.3)&&U(-1,2.3)&&U(1,-2.3)&&U(-1,-2.3)){if(M=!0,g.povrch!=="strk")for(let w of[-1.37,1.37]){let C=[I+v[0]*w,E+v[1]*w],F=[_[0]*2.4,_[1]*2.4],z=[v[0]*.06,v[1]*.06],V=(Z,j)=>{let tt=C[0]+F[0]*Z+z[0]*j,B=C[1]+F[1]*Z+z[1]*j;return[tt-o,l(tt,B)+.03,B-a]},Q=[V(-1,-1),V(1,-1),V(1,1),V(-1,1)];r.quad(...Q,14211282),r.quad(...Q.reverse(),14211282)}if(S()<.62&&t.cars.length<55){let w=S();t.cars.push({k:w<.5?0:w<.9?1:2,x:I+(S()-.5)*.3,z:E+(S()-.5)*.5,y:l(I,E)+.02,a:Math.atan2(-_[0],-_[1])+(S()<.75?0:Math.PI)+(S()-.5)*.05,c:kc[S()*kc.length|0],off:!0})}}}if(!M&&b>14)break}}for(let g of e.zastavky||[]){let[x,p,f]=h(g.p);if(!u("zastavka",x,p,f,1.6,2.9))continue;let v=x-o,y=f-a;r.rod([v,p-.2,y],[v,p+2.7,y],.04,9409944).box(v,p+2.45,y,.5,.5,.04,15254044).box(v,p+1.5,y+.03,.42,.6,.03,15921900),r.box(v+1.9,p+.45,y,1.6,.06,.4,9067052).box(v+1.3,p+.2,y,.08,.5,.36,3817283).box(v+2.5,p+.2,y,.08,.5,.36,3817283)}let d=(e.stlpy||[]).map(g=>{let x=h(g.p);return u("stlp",x[0],x[1],x[2],.6,9.7)&&(r.rod([x[0]-o,x[1]-.5,x[2]-a],[x[0]-o,x[1]+9.5,x[2]-a],.13,9275259,8).box(x[0]-o,x[1]+9.1,x[2]-a,1.7,.1,.1,7040880),g.trafo&&r.box(x[0]-o,x[1]+6.4,x[2]-a,1,1.1,.8,8225670)),x});for(let g of e.vedenia||[]){let x=g.map(p=>this.xy(p));for(let p=1;p<x.length;p++)for(let f of[-.7,0,.7]){let v=x[p-1],y=x[p],_=l(v[0],v[1])+9.2,L=l(y[0],y[1])+9.2;if(Math.hypot(v[0]-o,v[1]-a)>900)continue;let S=null;for(let A=0;A<=8;A++){let R=A/8,b=[v[0]+(y[0]-v[0])*R+f-o,_+(L-_)*R-4*.9*R*(1-R),v[1]+(y[1]-v[1])*R-a];S&&c.push(...S,...b),S=b}}}for(let g of e.kontajnery||[]){let[x,p,f]=h(g);u("kontajner",x,p,f,2.2,1.6)&&[3111482,2843304,14200862].forEach((v,y)=>r.box(x-o+y*1.35,p+.65,f-a,1.15,1.3,1,v).box(x-o+y*1.35,p+1.34,f-a,1.2,.1,1.05,2829872))}for(let g of e.prechody||[]){let[x,p]=this.xy(g),f=this.net.yNear(x,p,6);if(f===null)continue;let v=this.net.around(x,p,6).sort((_,L)=>this.net.constructor.segDist(_,x,p)-this.net.constructor.segDist(L,x,p))[0],y=Math.atan2(v[4]-v[2],v[5]-v[3]);r.box(x-o,f-.09,p-a,1.36,.16,2.2,9407621,y);for(let _ of[-1.2,1.2])r.box(x-o+Math.cos(y)*_,f-.09,p-a-Math.sin(y)*_,.8,.16,2.2,9407621,y)}for(let g of e.budovy||[])if(g.n){let[x,p]=this.xy(g.p),f=null,v=12;for(let S of this.land.ch.values())for(let A of S.hs){let R=Math.hypot((A.x0+A.x1)/2-x,(A.z0+A.z1)/2-p);R<v&&(v=R,f=A)}if(!f)continue;let y=null;for(let S=0;S<f.n;S++){let A=[f.g[2*S],f.g[2*S+1]],R=[f.g[2*S+2],f.g[2*S+3]],b=Math.hypot(R[0]-A[0],R[1]-A[1]);if(b<5)continue;let M=(A[0]+R[0])/2,T=(A[1]+R[1])/2,I=(R[1]-A[1])/b,E=-(R[0]-A[0])/b;(M-(f.x0+f.x1)/2)*I+(T-(f.z0+f.z1)/2)*E<0&&(I=-I,E=-E);let U=this.land.at(M+I*6,T+E*6),w=b*.1+(U&&U[1]+U[2]+U[3]<200?5:0)+(Math.hypot(M-o,T-a)<Math.hypot(x-o,p-a)?1:0);(!y||w>y.sc)&&(y={sc:w,mx:M,mz:T,nx:I,nz:E,l:b})}if(!y)continue;let _=Math.min(y.l*.7,1.4+g.n.length*.17,6),L=new se(new An(_,_*.15+.25),Cr(g.n,{bg:"#f2efe4",fg:"#22301f",h:Math.round(1024*(_*.15+.25)/_)}));L.position.set(y.mx+y.nx*.14-o,l(y.mx+y.nx,y.mz+y.nz)+2.95,y.mz+y.nz*.14-a),L.rotation.y=Math.atan2(y.nx,y.nz),s.add(L)}let m=new se(r.build(),this.land.deckM);if(m.castShadow=m.receiveShadow=!0,s.add(m),c.length){let g=new oe;g.setAttribute("position",new Ct(c,3)),s.add(new Di(g,new pi({color:2763304})))}for(let g of t.cars)t.ed.push({d:"auto",x:g.x,y:g.y,z:g.z,r:1.6,h:1.6});this.scene.add(s),this.fl.draw(t.cars,o,a,!1)}update(t){for(let[e,n]of this.d){if(!n.d)continue;let s=this.net.stations.find(o=>o.name===e),r=Math.hypot(s.x-t.x,s.z-t.z);!n.G&&r<2100&&[[0,0],[150,0],[-150,0],[0,150],[0,-150]].every(([o,a])=>this.land.at(s.x+o,s.z+a))?this.build(n):n.G&&(n.G.visible=r<2300)}}};var $e=window.MYTN_CONFIG||{},Te=!!$e.spravca,of=$e.mapa||{},sn=document.getElementById("mytn-editor"),Wn={get(i,t){try{let e=JSON.parse(localStorage.getItem("mytned_"+i));return e===null?t:e}catch{return t}},set(i,t){try{localStorage.setItem("mytned_"+i,JSON.stringify(t))}catch{}}},Ze=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),af=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Oi=(i,t=1)=>i.toFixed(t).replace(".",","),Pr=(i,t,e,n)=>i+" "+(i===1?t:i>1&&i<5?e:n);async function Ir(i,t){let e=await fetch($e.api+(i?"/"+i:""),t?{method:"POST",headers:{"Content-Type":"application/json","X-WP-Nonce":$e.nonce},body:JSON.stringify(t)}:{headers:{"X-WP-Nonce":$e.nonce},cache:"no-store"}),n=await e.json().catch(()=>({}));if(!e.ok){let s=new Error(e.status===403?"Prihl\xE1senie vypr\u0161alo. Obnov str\xE1nku a prihl\xE1s sa.":n.message||"Server neodpoved\xE1 ("+e.status+").");throw s.kod=e.status,s}return n}var ia=[["osm","Mapa OSM",null],["kolaje","Ko\u013Eaje a priecestia",["kolaj","priecestie","most","tunel","zarazadlo"]],["trakcia","Trak\u010Dn\xE9 vedenie",["stoziar"]],["navestidla","N\xE1vestidl\xE1 a zna\u010Dky",["navestidlo","znacka"]],["stanice","Stanice a n\xE1stupi\u0161tia",["stanica","nastupiste","lavicka","lampast","tabula","pristresok","strecha","zastavka","stlp","kontajner","auto"]],["domy","Domy a lampy",["dom","lampa"]],["cesty","Cesty",null],["stromy","Stromy a tr\xE1va",["strom","balik"]],["upravy","Moje \xFApravy",null]].filter(i=>Te||i[0]!=="upravy"),Oc={km:"Kilometrovn\xEDk",v:"R\xFDchlostn\xEDk",w:"Predzves\u0165 r\xFDchlosti",k:"V\xFDstra\u017En\xFD kol\xEDk",z:"Tabu\u013Eka pred zast\xE1vkou",s:"Sklonovn\xEDk"},sa={m:"Hlavn\xE9 n\xE1vestidlo",d:"Predzves\u0165",s:"Zria\u010Fovacie n\xE1vestidlo"},Bc=["Smrek","Smrek vysok\xFD","Listnat\xFD strom","Listnat\xFD strom \u0161irok\xFD","Ker","Borovica","Breza","Smrek \u0161t\xEDhly","Topo\u013E","Dub alebo buk","V\u0155ba","Ag\xE1t","Smrekovec","Kosodrevina","Jed\u013Ea","Ovocn\xFD strom"],vv=[["Stanica a n\xE1stupi\u0161tia",["stanica","nastupiste","lavicka","lampast","tabula","pristresok","strecha","zastavka","stlp","kontajner","auto"]],["Tra\u0165",["stoziar","priecestie","most","tunel","zarazadlo"]],["N\xE1vestidl\xE1",Object.keys(sa).map(i=>"navestidlo:"+i)],["Zna\u010Dky pri trati",Object.keys(Oc).map(i=>"znacka:"+i)],["Obec a krajina",["dom","lampa","balik"]],["Stromy a kry",Bc.map((i,t)=>"strom:"+t)]],yv=i=>i.d==="strom"?"strom:"+i.druh:i.d==="znacka"?"znacka:"+i.zt:i.d==="navestidlo"?"navestidlo:"+i.kind:i.d,_v=i=>{let[t,e]=i.split(":");return t==="strom"&&e!==void 0?Bc[e]||Kn.strom:t==="znacka"&&e!==void 0?Oc[e]||Kn.znacka:t==="navestidlo"&&e!==void 0?sa[e]||Kn.navestidlo:Kn[t]},lf=i=>i?new Date(i*1e3).toLocaleString("sk-SK",{day:"numeric",month:"numeric",year:"numeric",hour:"2-digit",minute:"2-digit"}):"",cf=i=>i<950?Math.round(i/10)*10+" m":Oi(i/1e3)+" km";sn.innerHTML='<div class="e-load"><b>Map editor</b><span>Na\u010D\xEDtavam mapu\u2026</span></div>';Promise.all([fetch($e.track+"index.json"+($e.trackVer||"")).then(i=>{if(!i.ok)throw new Error("ko\u013Eaje sa nena\u010D\xEDtali ("+i.status+")");return i.json()}),Te?Ir(""):{stv:{}}]).then(([i,t])=>Mv(i,t)).catch(i=>{sn.innerHTML='<div class="e-load"><b>Map editor</b><span>Editor sa nepodarilo spusti\u0165: '+Ze(i.message)+"</span></div>"});function Mv(i,t){sn.innerHTML=`<canvas class="e-cv"></canvas>
  <header class="e-top"><b>${Te?"Map editor":"Mapa krajiny"}</b><div class="e-hl"><input type="search" placeholder="Stanica alebo s\xFAradnice" aria-label="H\u013Eada\u0165 stanicu" autocomplete="off"><div class="e-na" hidden></div></div>
    <span class="e-stav" role="status"></span>${Te?'<button data-a="spat" title="Krok sp\xE4\u0165 (Ctrl+Z)">Sp\xE4\u0165</button><button data-a="znova" title="Znova (Ctrl+Y)">Znova</button><button data-a="historia">Hist\xF3ria</button>':""}<button data-a="pomoc" title="F1">Pomoc</button>${Te?'<button class="hl" data-a="zverejni">Zverejni\u0165</button>':`<a class="e-hra hl" href="${Ze($e.hraUrl)}">Do hry</a>`}</header>
  <aside class="e-vr"><h2>Vrstvy</h2><ul></ul><label class="e-op">Krytie mapy OSM<input type="range" min="10" max="100" step="5"></label><h2>Poh\u013Ead</h2><div class="e-po"><button data-a="zhora" title="T">Zhora</button><button data-a="sever" title="N">Na sever</button></div><label class="e-op">Hodina <output></output><input type="range" min="0" max="23.5" step="0.5" data-h></label></aside>
  <aside class="e-ob" aria-label="Zoznam stan\xEDc a objektov"></aside><div class="e-dole"><span data-k="pol"></span><span>\xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">prispievatelia OpenStreetMap</a>, Mapterhorn</span></div><div class="e-toast" role="status"></div><dialog class="e-dlg"></dialog>`;let e=D=>sn.querySelector(D),n=e(".e-cv"),s=e(".e-ob"),r=e(".e-dlg"),o=0,a=(D,O)=>{let H=e(".e-toast");H.textContent=D,H.className="e-toast on"+(O?" zle":""),clearTimeout(o),o=setTimeout(()=>{H.className="e-toast"},O?7e3:3500)},l;try{l=new Eo({canvas:n,antialias:!0,powerPreference:"high-performance"})}catch{sn.innerHTML='<div class="e-load"><b>Map editor</b><span>Prehliada\u010D nem\xE1 zapnut\xFA 3D grafiku (WebGL).</span></div>';return}l.toneMapping=lc,l.toneMappingExposure=.92,l.shadowMap.enabled=!0,l.shadowMap.type=oc;let c=new Li,h=new ln(50,1,.5,6e4),u=new Ui(i,$e.track,$e.trackVer),d=new Bo(l,c),m=new Ko(c,u),g=new Qo(c,u,m,Wu()),x=g.trees=new jo(l,c),p=new $o(c,u,m.blocked.bind(m),g),f=new na(c,u,g),v=m.up=g.up=Te?new Er(u):new Er(u,of.stv,of.url);m.vrstvy=g.vrstvy=!0,g.full=!0,g.dens=1.25,g.range=1300,m.range=1500,x.nearR=160,p.set(6,2),d.shadow(4096,110),d.tiene=!0,d.den=172,Ou("leto"),x.rok("leto"),p.rok();for(let D of x.types)D.leafM.layers.set(xn.stromy),D.trunkM.layers.set(xn.stromy);let y=Object.assign(Object.fromEntries(ia.map(([D])=>[D,{on:D!=="osm",zam:!1}])),Wn.get("vrstvy",{})),_=Wn.get("hodina",12),L=Wn.get("osm",85),S=()=>{d.setHour(_),m.setNight(d.night),e(".e-vr output").textContent=Math.floor(_)+":"+(_%1?"30":"00")},A=new Map,R=(D,O,H)=>{let K=D+"/"+O+"/"+H,et=A.get(K);return et||(et=new Promise(ft=>{let rt=new Image;rt.crossOrigin="anonymous",rt.referrerPolicy="strict-origin-when-cross-origin",rt.onload=()=>ft(rt),rt.onerror=()=>{ft(null),A.delete(K)},rt.src=`https://tile.openstreetmap.org/${K}.png`}),A.set(K,et),A.size>500&&A.delete(A.keys().next().value)),et},b=D=>(u.raw.lon+D/u.raw.kx+180)/360,M=D=>(1-Math.asinh(Math.tan((u.raw.lat-D/u.raw.ky)*Math.PI/180))/Math.PI)/2;g.osm=(D,O,H)=>{let et=H?256:512,ft=document.createElement("canvas");ft.width=ft.height=et;let rt=new en(ft);if(rt.colorSpace=be,rt.anisotropy=8,!y.osm.on)return rt.prazdna=!0,rt;let yt=ft.getContext("2d"),zt=H?17:18,Yt=2**zt,ee=b(D*200)*Yt,Pe=b(D*200+200)*Yt,Ne=M(O*200)*Yt,Oe=M(O*200+200)*Yt;for(let Je=Math.floor(ee);Je<=Math.floor(Pe);Je++)for(let ei=Math.floor(Ne);ei<=Math.floor(Oe);ei++)R(zt,Je,ei).then(Hc=>{if(!Hc)return;let Vc=et/(Pe-ee),Gc=et/(Oe-Ne);yt.drawImage(Hc,(Je-ee)*Vc,(ei-Ne)*Gc,Vc+.5,Gc+.5),rt.needsUpdate=!0});return rt};let T=()=>{g.reset(),x.last=null},I=()=>{h.layers.enableAll();for(let[D]of ia)xn[D]&&!y[D].on&&h.layers.disable(xn[D]);g.osmKrytie(y.osm.on?L/100:0)},E=()=>{e(".e-vr ul").innerHTML=ia.map(([D,O,H])=>`<li><label><input type="checkbox" data-v="${D}" ${y[D].on?"checked":""}>${O}</label>${H?`<button data-z="${D}" aria-pressed="${y[D].zam}" title="Zamknut\xE1 vrstva sa ned\xE1 vybra\u0165">${y[D].zam?"Zamknut\xE9":"Zamkn\xFA\u0165"}</button>`:""}</li>`).join(""),e(".e-op").hidden=!y.osm.on};e(".e-vr").addEventListener("change",D=>{let O=D.target.dataset.v;O&&(y[O].on=D.target.checked,Wn.set("vrstvy",y),g.bezCiest=!y.cesty.on,(O==="osm"||O==="cesty")&&T(),I(),E(),dt&&!U(dt.d)&&st(null))}),e(".e-vr").addEventListener("input",D=>{D.target.type==="range"&&("h"in D.target.dataset?(_=+D.target.value,Wn.set("hodina",_),S()):(L=+D.target.value,Wn.set("osm",L),I()))}),e(".e-vr ul").addEventListener("click",D=>{let O=D.target.closest("[data-z]");if(!O)return;let H=y[O.dataset.z];H.zam=!H.zam,Wn.set("vrstvy",y),E(),dt&&!U(dt.d)&&st(null)});let U=D=>{let O=ia.find(H=>H[2]&&H[2].includes(D));return!!O&&y[O[0]].on&&!y[O[0]].zam},w=new W,C={d:260,yaw:.5,pitch:.75},F=!1,z=0,V=(D,O)=>{let H=g.at(D,O);return H?H[0]:u.yNear(D,O,400)??w.y};function Q(){let D=V(w.x,w.z);w.y+=(D-w.y)*.2;let O=Math.cos(C.pitch),H=h.position;H.set(w.x+Math.sin(C.yaw)*O*C.d,w.y+Math.sin(C.pitch)*C.d,w.z+Math.cos(C.yaw)*O*C.d);let K=V(H.x,H.z)+1.6;H.y<K&&(H.y=K),h.near=Math.max(.3,C.d/400),h.updateProjectionMatrix(),h.lookAt(w),h.updateMatrixWorld()}let Z=(D,O)=>g.add(m.add(D,O));async function j(D,O,H){let K=++z,et=null,ft=1e9;for(let rt of u.stations){let yt=Math.hypot((rt.lon/1e7-D)*73,(rt.lat/1e7-O)*111);yt<ft&&(ft=yt,et=rt)}if(st(null),H&&(C.d=H),!u.raw||Math.hypot(u.X(D*1e7),u.Z(O*1e7))>3e4){F=!1,sn.classList.add("cakaj"),u.setOrigin(et),m.reset(),p.clear(),f.reset();let rt=!0,yt=u.X(D*1e7),zt=u.Z(O*1e7),Yt=(ee,Pe)=>{rt&&(rt=!1,g.origin(u.raw)),Z(ee,Pe)};if(await Promise.race([St(yt,zt,4500),new Promise(ee=>setTimeout(ee,3e3))]),await Promise.all([u.load(yt,zt,4500,Yt),Promise.race([f.near($e.okolia||{},yt,zt,9e3),new Promise(ee=>setTimeout(ee,3e3))])]),K!==z)return;if(sn.classList.remove("cakaj"),rt){a("Ko\u013Eaje v okol\xED sa nena\u010D\xEDtali, sk\xFAs to znova.",!0);return}tt.x=yt,tt.z=zt,F=!0,_t.clear(),It()}w.set(u.X(D*1e7),0,u.Z(O*1e7)),w.y=V(w.x,w.z),x.last=null}let tt={x:1e9,z:0},B=new Uo,$=new Qt,lt=(D,O,H,K=14)=>Array.from({length:K},(et,ft)=>[D+Math.cos(ft/K*6.2832)*H,O+Math.sin(ft/K*6.2832)*H]);function ot(D,O){let H=D.origin.x,K=D.origin.z,et=Math.hypot(D.direction.x,D.direction.z)||1e-6,ft=D.direction.x/et,rt=D.direction.z/et;return vt((zt,Yt,ee)=>{let Pe=(zt-H)*ft+(Yt-K)*rt;return Pe>-ee&&Pe<O*et+ee&&Math.abs((zt-H)*rt-(Yt-K)*ft)<ee},U)}function vt(D,O){let H=[];for(let K of m.loaded.values())for(let et of K.userData.ed||[])O(et.d)&&D(et.x,et.z,et.r+.6)&&H.push(et);if(O("nastupiste"))for(let K of m.platforms)for(let et=1;et<K.rows.length;et++){let ft=K.rows[et-1],rt=K.rows[et],yt=(ft[0]+ft[2]+rt[0]+rt[2])/4,zt=(ft[1]+ft[3]+rt[1]+rt[3])/4,Yt=Math.hypot(ft[0]-yt,ft[1]-zt)+1;D(yt,zt,Yt)&&H.push({d:"nastupiste",x:yt,z:zt,y:ft[4]-.6,r:Yt,h:1.1,pts:[[ft[0],ft[1]],[rt[0],rt[1]],[rt[2],rt[3]],[ft[2],ft[3]]],st:K.st,pl:K})}if(O("priecestie"))for(let K of m.crossings)D(K.x,K.z,5)&&H.push({d:"priecestie",x:K.x,z:K.z,y:K.y-.6,r:4,h:.9});for(let K of f.d.values())for(let et of K.G?K.ed||[]:[])O(et.d)&&D(et.x,et.z,et.r)&&H.push(et);for(let K of g.ch.values()){let et=(K.cx+.5)*200,ft=(K.cz+.5)*200;if(D(et,ft,150)){if(O("dom"))for(let rt of K.hs){let yt=Math.hypot(rt.x1-rt.x0,rt.z1-rt.z0)/2;if(!(rt.ax===void 0||!D((rt.x0+rt.x1)/2,(rt.z0+rt.z1)/2,yt))){if(!rt.ed){let zt=g.y(rt.ax,rt.az),Yt=[];for(let ee=0;ee<rt.n;ee++)Yt.push([rt.g[2*ee],rt.g[2*ee+1]]);rt.ed={d:"dom",x:rt.ax,z:rt.az,y:zt-.5,r:yt,h:Math.max(3,rt.top-zt+.5),pts:Yt}}H.push(rt.ed)}}if(O("lampa"))for(let rt of K.lp||[])D(rt[0],rt[2],.8)&&H.push({d:"lampa",x:rt[0],z:rt[2],y:rt[1],r:.5,h:6.4});if(O("balik"))for(let rt of K.bal||[])D(rt[0],rt[2],1)&&H.push({d:"balik",x:rt[0],z:rt[2],y:rt[1]-.1,r:.9,h:1.6});if(O("strom"))for(let rt of K.trees||[]){let yt=x.types[rt[3]],zt=Math.max(.5,yt.W*rt[4]*.32);D(rt[0],rt[2],zt)&&H.push({d:"strom",x:rt[0],z:rt[2],y:rt[1],r:zt,h:yt.H*rt[4],druh:rt[3]})}}}return H}function gt(D,O,H){let K=new Set;return vt((et,ft)=>Math.hypot(et-D,ft-O)<H,et=>et!=="kolaj").filter(et=>!et.pl||!K.has(et.pl)&&K.add(et.pl)).map(et=>({q:et,m:Math.hypot(et.x-D,et.z-O)})).sort((et,ft)=>et.m-ft.m)}function xt(D){let O=.5,H=new W,K=0;for(let et=0;et<900&&O<6e3;et++){D.at(O,H);let ft=g.at(H.x,H.z),rt=H.y-(ft?ft[0]:w.y);if(rt<=0){let yt=K,zt=O;for(let Yt=0;Yt<12;Yt++){let ee=(yt+zt)/2;D.at(ee,H),H.y-(g.at(H.x,H.z)?.[0]??w.y)>0?yt=ee:zt=ee}return D.at(zt,H),H.t=zt,H}K=O,O+=Math.max(.4,rt*.45)}return null}function Zt(D){let O=n.getBoundingClientRect();return $.set((D.clientX-O.left)/O.width*2-1,1-(D.clientY-O.top)/O.height*2),B.setFromCamera($,h),B.ray}function Pt(D){let O=Zt(D),H=xt(O),K=H?H.t+1.5:1500,et=new W,ft=null,rt=K;for(let yt of ot(O,K)){let zt=(yt.x-O.origin.x)*O.direction.x+(yt.z-O.origin.z)*O.direction.z,Yt=O.direction.x**2+O.direction.z**2,ee=0,Pe=rt;if(Yt>1e-5){let Je=yt.r/Math.sqrt(Yt)+.5;ee=Math.max(0,zt/Yt-Je),Pe=Math.min(rt,zt/Yt+Je)}let Ne=(yt.y-O.origin.y)/O.direction.y,Oe=(yt.y+yt.h-O.origin.y)/O.direction.y;Number.isFinite(Ne)&&Number.isFinite(Oe)&&(ee=Math.max(ee,Math.min(Ne,Oe)),Pe=Math.min(Pe,Math.max(Ne,Oe)));for(let Je=ee;Je<=Pe;Je+=.2)if(O.at(Je,et),yt.pts?js(yt.pts,et.x,et.z):Math.hypot(et.x-yt.x,et.z-yt.z)<yt.r){ft=yt,rt=Je;break}}if(!ft&&H&&U("kolaj")){let yt=null,zt=1.7;for(let Yt of u.around(H.x,H.z,4)){let ee=Ui.segDist(Yt,H.x,H.z);ee<zt&&(zt=ee,yt=Yt)}if(yt){let Yt=u.edges[yt[0]],ee=Math.hypot(yt[4]-yt[2],yt[5]-yt[3])||1,Pe=((H.x-yt[2])*(yt[4]-yt[2])+(H.z-yt[3])*(yt[5]-yt[3]))/ee,Ne=Yt.s[yt[1]-1]+Math.max(0,Math.min(ee,Pe)),Oe=u.at(yt[0],Ne);ft={d:"kolaj",x:Oe.x,z:Oe.z,y:u.y(yt[0],Ne)-.4,r:1.6,h:.5,e:yt[0],s:Ne}}}return ft}let qt=(D,O)=>{let H=new Di(new oe,new pi({color:D,depthTest:!1,transparent:!0,fog:!1}));return H.renderOrder=O,H.frustumCulled=!1,c.add(H),H},G=qt(16752704,20),pe=qt(16777215,19),Bt=qt(16734792,18);Bt.layers.set(xn.upravy),Bt.visible=Te;function Vt(D,O){let H=[];if(O){let et=O.pts||lt(O.x,O.z,O.r),ft=O.h;et.forEach((rt,yt)=>{let zt=et[(yt+1)%et.length];H.push(rt[0],O.y,rt[1],zt[0],O.y,zt[1],rt[0],O.y+ft,rt[1],zt[0],O.y+ft,zt[1]),(O.pts||yt%4===0)&&H.push(rt[0],O.y,rt[1],rt[0],O.y+ft,rt[1])})}let K=D.geometry;D.geometry=new oe().setAttribute("position",new Ct(H,3)),K.dispose(),D.visible=!!O}function It(){let D=[];for(let H of v.U.values()){let K=u.X(H.p[0]),et=u.Z(H.p[1]);if(Math.hypot(K-w.x,et-w.z)>2500)continue;let ft=V(K,et)+.3,rt=H.d==="strom"?Math.max(1,H.r):1.2;if(H.d==="strom"){let yt=lt(K,et,rt,24);yt.forEach((zt,Yt)=>{let ee=yt[(Yt+1)%24];D.push(zt[0],V(...zt)+.3,zt[1],ee[0],V(...ee)+.3,ee[1])})}D.push(K-rt*.7,ft,et-rt*.7,K+rt*.7,ft,et+rt*.7,K-rt*.7,ft,et+rt*.7,K+rt*.7,ft,et-rt*.7,K,ft,et,K,ft+3.5,et)}let O=Bt.geometry;Bt.geometry=new oe().setAttribute("position",new Ct(D,3)),O.dispose()}let le={},Lt=new Set,k=new Set,P=[],J=0,ct=!1,ut=0,at="",kt=D=>{let O=[];for(let H in le)delete le[H];k.clear();for(let H in D.stv)le[H]=D.stv[H].rev,D.stv[H].z||k.add(H),O.push(...D.stv[H].u);v.nastav(O)},St=(D,O,H)=>Te?null:v.load(D,O,1e9,K=>{_t.clear(),bc(m,g,K)});function wt(){if(!Te){e(".e-stav").textContent="Len na prezeranie";return}let D=e(".e-stav"),O=v.U.size;D.className="e-stav"+(at?" zle":""),D.textContent=at||(Lt.size||ct?"Uklad\xE1m koncept\u2026":k.size?"Koncept ulo\u017Een\xFD, hr\xE1\u010Di ho e\u0161te nevidia":O?"V\u0161etko zverejnen\xE9":"Zatia\u013E bez \xFAprav"),e("[data-a=spat]").disabled=!J,e("[data-a=znova]").disabled=J>=P.length,e("[data-a=zverejni]").disabled=!k.size||!!Lt.size||ct}function ae(D,O){for(let H of O)v.odober(H.k);for(let H of D)v.pridaj(H);for(let H of[...D,...O]){let K=Mc(H.p);Lt.add(K),k.add(K)}bc(m,g,[...D,...O]),It(),clearTimeout(ut),ut=setTimeout(Wt,900),wt(),dt||Xe(!0)}function mt(D,O=[]){P=P.slice(0,J),P.push([D,O]),J++,P.length>300&&(P.shift(),J--),ae(D,O)}let Rt=()=>{if(!Te||!J)return;let[D,O]=P[--J];st(null),ae(O,D)},Gt=()=>{if(J>=P.length)return;let[D,O]=P[J++];st(null),ae(D,O)};async function Wt(){if(!(!Te||ct)){ct=!0,clearTimeout(ut);try{for(;Lt.size;){let D=Lt.values().next().value;Lt.delete(D),wt();try{let O=await Ir("uloz",{s:D,rev:le[D]||0,u:[...v.U.values()].filter(H=>Mc(H.p)===D)});le[D]=O.rev,at=""}catch(O){throw Lt.add(D),O}}}catch(D){at="Neulo\u017Een\xE9: "+D.message,D.kod!==409&&D.kod!==403&&(ut=setTimeout(Wt,6e3))}ct=!1,wt()}}addEventListener("beforeunload",D=>{(Lt.size||ct)&&(D.preventDefault(),D.returnValue="")});let dt=null,$t=Wn.get("tab","stanice"),Ot=-1,me=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),X=D=>D.d==="stanica"?"Stani\u010Dn\xE1 budova "+u.stations[D.st].name:D.d==="strom"?Bc[D.druh]||Kn.strom:D.d==="nastupiste"?"N\xE1stupi\u0161te "+u.stations[D.st].name:D.d==="znacka"?Oc[D.zt]||Kn.znacka:D.d==="navestidlo"?(D.ref&&!/^\d+$/.test(D.ref)?sa[D.kind]+" "+D.ref:sa[D.kind])||Kn.navestidlo:Kn[D.d];function Et(D){let O=[];if(D.d==="kolaj"){let et=u.edges[D.e];O.push(["R\xFDchlos\u0165",u.limit(D.e,D.s)+" km/h"],["Tra\u0165",et.main?"hlavn\xE1 ko\u013Eaj":"stani\u010Dn\xE1 alebo ved\u013Eaj\u0161ia"],["Elektrifikovan\xE1",et.el?"\xE1no":"nie"])}D.d==="znacka"&&D.v!==void 0&&D.v!==null&&O.push(["Hodnota",D.zt==="km"?Oi(D.v/1e3,1)+" km":D.zt==="s"?D.v+" \u2030":D.zt==="v"||D.zt==="w"?D.v*(D.v<20?10:1)+" km/h":D.v]),["dom","stanica","strom"].includes(D.d)&&O.push(["V\xFD\u0161ka",Oi(D.h)+" m"]);let H=v.gps(D.x,D.z);O.push(["Poloha",Oi(H[1]/1e7,5)+" ; "+Oi(H[0]/1e7,5)],["P\xF4vod","vytvorila hra pod\u013Ea mapy"]);let K=Xn(D.x,D.z);return K>=0&&O.push(["Patr\xED k stanici",u.stations[K].name]),O}function st(D){let O=dt;if(dt=D,Vt(G,D),!D){O&&Xe(!0);return}ye="",sn.classList.remove("zbal");let H=Te&&_c.includes(D.d);s.innerHTML=`<button class="e-sp" data-b="spat">Sp\xE4\u0165 na zoznam</button><h2>${Ze(X(D))}</h2><dl>${Et(D).map(([K,et])=>`<div><dt>${K}</dt><dd>${Ze(et)}</dd></div>`).join("")}</dl>${H&&D.d==="strom"?'<label class="e-op">Vy\u010Disti\u0165 okolie <output>len tento strom</output><input type="range" min="0" max="60" step="1" value="0" data-r></label>':""}<div class="e-tl">${H?'<button class="hl" data-b="skry">Skry\u0165</button>':""}<button data-b="kam">Uk\xE1za\u0165 zbl\xEDzka</button></div>${H||!Te?"":"<p>Tento objekt m\xE1 v hre funkciu. Upravova\u0165 sa bude da\u0165 v \u010Fal\u0161\xEDch etap\xE1ch editora.</p>"}`}function ht(){if(!Te||!dt||!_c.includes(dt.d))return;let D=s.querySelector("[data-r]"),O={k:me(),t:"skry",d:dt.d,p:v.gps(dt.x,dt.z),c:Math.floor(Date.now()/1e3)};{let K=Xn(dt.x,dt.z);K>=0&&(O.st=u.stations[K].name)}dt.d==="strom"&&(O.r=D&&+D.value?+D.value:1.2);let H=X(dt);st(null),mt([O]),a(H+(O.r>2?" a stromy okolo s\xFA skryt\xE9.":" je skryt\xE9.")+" Ctrl+Z to vr\xE1ti.")}let Tt=D=>D.halt?180:350,_t=new Map,jt=new Set,ye="",we=25,ce=!1,fn=new Map,je=45;function Bi(D){let O=u.stations[D],H=m.platforms.filter(zt=>zt.st===D),K=m.buildings.filter(zt=>zt.st===D),et=u.gen+":"+H.length+":"+K.length,ft=fn.get(D);if(ft&&ft.k===et)return ft;let rt=[];for(let zt of H)zt.rows.forEach((Yt,ee)=>{let Pe=(Yt[0]+Yt[2])/2,Ne=(Yt[1]+Yt[3])/2;if(ee){let Oe=rt[rt.length-1],Je=Math.floor(Math.hypot(Pe-Oe[0],Ne-Oe[1])/15);for(let ei=1;ei<=Je;ei++)rt.push([Oe[0]+(Pe-Oe[0])*ei/(Je+1),Oe[1]+(Ne-Oe[1])*ei/(Je+1)])}rt.push([Pe,Ne])});for(let zt of K)rt.push(zt.c,...zt.pts);rt.length||rt.push([O.x,O.z]);let yt={k:et,pts:rt,R:Math.max(...rt.map(zt=>Math.hypot(zt[0]-O.x,zt[1]-O.z)))+je};return fn.set(D,yt),yt}let Ks=(D,O,H)=>{let K=1e9;for(let et of Bi(D).pts)K=Math.min(K,Math.hypot(et[0]-O,et[1]-H));return K};function Xn(D,O){let H=-1,K=je;return u.stations.forEach((et,ft)=>{if(Math.abs(et.x-D)>1200||Math.abs(et.z-O)>1200)return;let rt=Ks(ft,D,O);rt<K&&(K=rt,H=ft)}),H}function Qs(D){let O=-1,H=1e9;return D.st&&u.stations.forEach((K,et)=>{if(K.name!==D.st)return;let ft=Math.hypot(K.lon-D.p[0],K.lat-D.p[1]);ft<H&&(H=ft,O=et)}),O}function tr(){let D=new Map;for(let O of v.U.values()){let H=_t.get(O.k);if(H===void 0&&_t.set(O.k,H=Qs(O)),H<0)continue;let K=D.get(H)||{n:0,c:0,U:[]};K.n++,K.c=Math.max(K.c,O.c||0),K.U.push(O),D.set(H,K)}return D}let er=D=>D?`<small class="zm">${Pr(D.n,"zmenen\xFD objekt","zmenen\xE9 objekty","zmenen\xFDch objektov")}${D.c?", "+lf(D.c):""}</small>`:"<small>bez zmien</small>",ls=D=>"Skryt\xE9: "+Kn[D.d]+(D.r>2?" do "+Math.round(D.r)+" m":""),nr=({u:D,m:O})=>`<li><button data-ist="${D.k}">${Ze(ls(D))}<small>${D.c?lf(D.c)+", ":""}${cf(O)} odtia\u013Eto</small></button>${Te?`<button data-obn="${D.k}">Obnovi\u0165</button>`:""}</li>`,Hi=D=>({u:D,m:Math.hypot(u.X(D.p[0])-w.x,u.Z(D.p[1])-w.z)}),Vi=[];function ir(D,O){let H=new Map;for(let K of D){let et=yv(K.q);H.has(et)||H.set(et,[]),H.get(et).push(K)}return vv.map(([K,et])=>{let ft=et.filter(rt=>O||H.has(rt));return ft.length?`<h3>${K}</h3><ul class="e-dr">${ft.map(rt=>{let yt=H.get(rt)||[],zt=jt.has(rt)&&yt.length;return`<li><button data-dr="${rt}" aria-expanded="${!!zt}" ${yt.length?"":"disabled"}><span>${Ze(_v(rt))}</span><b>${yt.length}</b></button>${zt?`<ul>${yt.slice(0,40).map(Yt=>(Vi.push(Yt.q),`<li><button data-q="${Vi.length-1}">${Ze(X(Yt.q))}<small>${Math.round(Yt.m)} m</small></button></li>`)).join("")}${yt.length>40?`<li><p>a \u010Fal\u0161\xEDch ${yt.length-40}, klikni na ne v krajine</p></li>`:""}</ul>`:""}</li>`}).join("")}</ul>`:""}).join("")}function ra(){Vi=[];let D=tr();if($t==="stanice"&&Ot>=0){let H=u.stations[Ot],K=D.get(Ot),et=gt(H.x,H.z,Bi(Ot).R).filter(({q:ft})=>ft.st===Ot||Ks(Ot,ft.x,ft.z)<je);return`<button class="e-sp" data-st="-1">Sp\xE4\u0165 na stanice</button><h2>${Ze(H.name)}</h2><p>${H.halt?"Zast\xE1vka":"Stanica"}, ${Pr(et.length,"objekt","objekty","objektov")}. Patr\xED k nej budova, n\xE1stupi\u0161tia a v\u0161etko do ${je} m od nich.</p>${er(K)}${K?`<h3>Zmenen\xE9 v editore</h3><ul class="e-uz">${K.U.sort((ft,rt)=>(rt.c||0)-(ft.c||0)).slice(0,60).map(ft=>nr(Hi(ft))).join("")}</ul>${Te&&K.n>1?'<button class="e-siroke" data-b="obnovst">Obnovi\u0165 cel\xFA stanicu</button>':""}`:""}${ir(et,!1)}`}if($t==="stanice"){let H=Wn.get("lenzm",!1),K=u.stations.map((et,ft)=>({s:et,i:ft,m:Math.hypot(et.x-w.x,et.z-w.z),z:D.get(ft)})).filter(et=>!H||et.z).sort((et,ft)=>et.m-ft.m);return`<label class="e-fi"><input type="checkbox" data-len ${H?"checked":""}>Len zmenen\xE9</label>${K.length?`<ul class="e-st">${K.slice(0,we).map(({s:et,i:ft,m:rt,z:yt})=>`<li><button data-st="${ft}" ${rt<Tt(et)?'aria-current="true"':""}><span>${Ze(et.name)}</span><i>${cf(rt)}</i>${er(yt)}</button></li>`).join("")}</ul>${K.length>we?`<button class="e-siroke" data-b="viac">\u010Eal\u0161ie stanice (${K.length-we})</button>`:""}`:"<p>Zatia\u013E nie je zmenen\xE1 \u017Eiadna stanica.</p>"}`}if($t==="objekty")return`<p>V\u0161etko, z \u010Doho hra sklad\xE1 krajinu. \u010C\xEDslo je po\u010Det do 500 m od stredu poh\u013Eadu.</p>${ir(gt(w.x,w.z,500),!0)}<p>Ter\xE9n, lesy, polia, voda a cesty sa kreslia ako plochy pod\u013Ea mapy.</p>`;let O=[...v.U.values()].map(Hi).sort((H,K)=>H.m-K.m);return O.length?`<p>${Pr(O.length,"\xFAprava","\xFApravy","\xFAprav")}, najbli\u017E\u0161ie hore.</p><ul class="e-uz">${O.slice(0,200).map(nr).join("")}</ul>`:"<p>Zatia\u013E si ni\u010D neupravil. Klikni v krajine na dom, strom, sto\u017Eiar alebo lavi\u010Dku.</p>"}function Xe(D){if(!u.raw||dt||ce)return;!Te&&$t==="upravy"&&($t="stanice");let O=`<div class="e-ta" role="tablist">${[["stanice","Stanice"],["objekty","Objekty"],["upravy","\xDApravy"]].filter(([K])=>Te||K!=="upravy").map(([K,et])=>`<button role="tab" data-tab="${K}" aria-selected="${K===$t}">${et}</button>`).join("")}<button data-b="zbal" title="Zbali\u0165 alebo rozbali\u0165 zoznam" aria-label="Zbali\u0165 alebo rozbali\u0165 zoznam">${sn.classList.contains("zbal")?"+":"\u2212"}</button></div>${ra()}`;if(it(),O===ye)return;let H=s.scrollTop;ye=O,s.innerHTML=O,s.scrollTop=D==="hore"?0:H}let oa=()=>{Te&&($t="upravy",sn.classList.remove("zbal"),dt&&st(null),Xe("hore"))},N=qt(16761418,17),Y="";function it(){let D=$t==="stanice"&&Ot>=0&&u.stations[Ot],O=[],H=D?Ot+":"+Bi(Ot).k+":"+(g.miss>0):"";if(H===Y)return;if(Y=H,D){let et=Bi(Ot).pts,ft=(rt,yt)=>et.some((zt,Yt)=>Yt!==yt&&Math.hypot(zt[0]-rt[0],zt[1]-rt[1])<je-.01);et.forEach((rt,yt)=>{let zt=lt(rt[0],rt[1],je,120).map(Yt=>[Yt,ft(Yt,yt)]);zt.forEach(([Yt,ee],Pe)=>{let[Ne,Oe]=zt[(Pe+1)%120];(!ee||!Oe)&&O.push(Yt[0],V(...Yt)+.8,Yt[1],Ne[0],V(...Ne)+.8,Ne[1])})})}let K=N.geometry;N.geometry=new oe().setAttribute("position",new Ct(O,3)),K.dispose(),N.visible=!!D}s.addEventListener("pointerdown",()=>{ce=!0}),addEventListener("pointerup",()=>{setTimeout(()=>{ce=!1},60)}),addEventListener("pointercancel",()=>{ce=!1}),s.addEventListener("change",D=>{"len"in D.target.dataset&&(Wn.set("lenzm",D.target.checked),ce=!1,Xe("hore"))}),s.addEventListener("input",D=>{if(!("r"in D.target.dataset))return;let O=+D.target.value;s.querySelector("output").textContent=O?"do "+O+" m":"len tento strom",Vt(G,O?{...dt,r:O,h:.6,y:dt.y+.2}:dt)}),s.addEventListener("click",D=>{let O=D.target.closest("button");if(!O)return;ce=!1;let H=O.dataset;if(H.b==="skry")ht();else if(H.b==="kam")nt();else if(H.b==="spat")st(null);else if(H.b==="zbal")sn.classList.toggle("zbal"),Xe();else if(H.b==="viac")we+=50,Xe();else if(H.b==="obnovst"){let K=tr().get(Ot);K&&(mt([],K.U),a("Stanica je ako z mapy. Ctrl+Z to vr\xE1ti."))}else if(H.tab)$t=H.tab,Ot=-1,we=25,Wn.set("tab",$t),sn.classList.remove("zbal"),Xe("hore");else if(H.st){Ot=+H.st,jt.clear();let K=u.stations[Ot];K&&j(K.lon/1e7,K.lat/1e7,K.halt?200:300).then(()=>Xe("hore")),Xe("hore")}else if(H.dr)jt.delete(H.dr)||jt.add(H.dr),Xe();else if(H.q){let K=Vi[+H.q];K&&(st(K),nt())}else if(H.obn){let K=v.U.get(H.obn);K&&mt([],[K])}else if(H.ist){let K=v.U.get(H.ist);K&&j(K.p[0]/1e7,K.p[1]/1e7,Math.max(60,(K.r||1)*4)).then(()=>{It(),Xe()})}});let nt=()=>{dt&&(w.x=dt.x,w.z=dt.z,C.d=Math.max(18,dt.r*3.4,dt.h*2.6),C.pitch=Math.min(C.pitch,.6))},q=new Map,pt=0,Mt=0,Dt=0,Ft=0,Xt=new W,Jt=new Nn(new W(0,1,0)),Ut=new W;n.addEventListener("contextmenu",D=>D.preventDefault()),n.addEventListener("pointerdown",D=>{if(document.activeElement?.blur?.(),n.setPointerCapture(D.pointerId),q.set(D.pointerId,[D.clientX,D.clientY]),q.size===1){Mt=0,Dt=D.button;let O=xt(Zt(D));Xt.copy(O||w)}pt=0,Vt(pe,null)}),n.addEventListener("pointermove",D=>{let O=q.get(D.pointerId);if(!O){if(D.pointerType==="mouse"&&performance.now()-Ft>70){Ft=performance.now();let et=F?Pt(D):null;Vt(pe,et&&et!==dt?et:null),n.style.cursor=et?"pointer":"grab"}return}let H=D.clientX-O[0],K=D.clientY-O[1];if(q.set(D.pointerId,[D.clientX,D.clientY]),Mt+=Math.abs(H)+Math.abs(K),q.size===2){let[et,ft]=[...q.values()],rt=Math.hypot(et[0]-ft[0],et[1]-ft[1]);pt&&(C.d=Math.max(6,Math.min(4e3,C.d*pt/rt))),pt=rt;return}if(!(Mt<5))if(Dt===0&&!D.altKey){if(Jt.constant=-Xt.y,Zt(D).intersectPlane(Jt,Ut)){let et=Xt.x-Ut.x,ft=Xt.z-Ut.z,rt=Math.hypot(et,ft),yt=Math.min(1,C.d*.6/(rt||1));w.x+=et*yt,w.z+=ft*yt,Q()}}else C.yaw-=H*.005,C.pitch=Math.max(.03,Math.min(1.56,C.pitch+K*.005))});let ue=D=>{q.delete(D.pointerId)&&(pt=0,D.type==="pointerup"&&Mt<5&&Dt===0&&F&&st(Pt(D)))};n.addEventListener("pointerup",ue),n.addEventListener("pointercancel",ue),n.addEventListener("wheel",D=>{D.preventDefault();let O=D.deltaY>0?1.16:.86,H=Math.max(6,Math.min(4e3,C.d*O)),K=xt(Zt(D));if(K&&H!==C.d){let et=1-H/C.d;w.x+=(K.x-w.x)*et,w.z+=(K.z-w.z)*et}C.d=H},{passive:!1});let te=new Set;addEventListener("keyup",D=>te.delete(D.code)),addEventListener("blur",()=>te.clear()),addEventListener("keydown",D=>{if(D.code==="F1")return D.preventDefault(),fe.pomoc();if(!(/^(INPUT|TEXTAREA|SELECT)$/.test(D.target.tagName)&&D.target.type!=="range"&&D.target.type!=="checkbox")&&!r.open){if(D.ctrlKey||D.metaKey){let O=D.key.toLowerCase();O==="z"?(D.preventDefault(),D.shiftKey?Gt():Rt()):O==="y"?(D.preventDefault(),Gt()):O==="s"&&(D.preventDefault(),Wt());return}D.code==="Delete"||D.code==="Backspace"?(D.preventDefault(),ht()):D.code==="Escape"?dt?st(null):Ot>=0&&(Ot=-1,Xe("hore")):D.code==="KeyF"?nt():D.code==="KeyT"?fe.zhora():D.code==="KeyN"?fe.sever():D.code==="KeyU"?oa():te.add(D.code)}});function xe(D){let O=C.d*.9*D*(te.has("ShiftLeft")||te.has("ShiftRight")?3:1),H=Math.sin(C.yaw),K=Math.cos(C.yaw),et=(te.has("KeyW")||te.has("ArrowUp")?1:0)-(te.has("KeyS")||te.has("ArrowDown")?1:0),ft=(te.has("KeyD")||te.has("ArrowRight")?1:0)-(te.has("KeyA")||te.has("ArrowLeft")?1:0);w.x+=(-H*et+K*ft)*O,w.z+=(-K*et-H*ft)*O,C.yaw+=((te.has("KeyQ")?1:0)-(te.has("KeyE")?1:0))*D*1.4}let Ae=e(".e-hl input"),ie=e(".e-na"),Ht=()=>{let D=Ae.value.trim(),O=D.match(/^(-?\d+[.,]\d+)\s*[;, ]\s*(-?\d+[.,]\d+)$/);if(O){ie.innerHTML=`<button data-g="${O[2].replace(",",".")},${O[1].replace(",",".")}">Prejs\u0165 na ${Ze(D)}</button>`,ie.hidden=!1;return}let H=af(D),K=H?u.stations.map((et,ft)=>[et,ft,af(et.name).indexOf(H)]).filter(et=>et[2]>=0).sort((et,ft)=>et[2]-ft[2]||et[0].halt-ft[0].halt||et[0].name.localeCompare(ft[0].name,"sk")).slice(0,9):[];ie.innerHTML=K.map(([et,ft])=>`<button data-s="${ft}">${Ze(et.name)}<small>${et.halt?"zast\xE1vka":"stanica"}</small></button>`).join("")||(H?"<p>Tak\xFA stanicu nepozn\xE1m.</p>":""),ie.hidden=!H};Ae.addEventListener("input",Ht),Ae.addEventListener("keydown",D=>{D.key==="Enter"&&ie.querySelector("button")?.click(),D.key==="Escape"&&(ie.hidden=!0,Ae.blur())}),addEventListener("pointerdown",D=>{D.target.closest(".e-hl")||(ie.hidden=!0)}),ie.addEventListener("click",D=>{let O=D.target.closest("button");if(O){if(ie.hidden=!0,O.dataset.g){let[H,K]=O.dataset.g.split(",").map(Number);if(H<16.5||H>23||K<47.5||K>49.8)return a("Tieto s\xFAradnice s\xFA mimo Slovenska.",!0);j(H,K,200)}else{let H=u.stations[+O.dataset.s];Ae.value=H.name,$t="stanice",Ot=u.stations.indexOf(H),j(H.lon/1e7,H.lat/1e7,260).then(()=>Xe("hore"))}Ae.blur()}});let rn=D=>{r.innerHTML=D,r.open||r.showModal()};r.addEventListener("click",D=>{(D.target===r||D.target.closest("[data-zavri]"))&&r.close()});let fe={spat:Rt,znova:Gt,zhora(){C.pitch=C.pitch>1.4?.75:1.56},sever(){C.yaw=0},pomoc(){rn(`<h2>Pomoc</h2><dl class="e-kl">${[["\u013Dav\xE9 tla\u010Didlo a \u0165ahanie","pos\xFAva mapu"],["Prav\xE9 tla\u010Didlo a \u0165ahanie","ot\xE1\u010Da poh\u013Ead"],["Koliesko","pribli\u017Euje k miestu pod kurzorom"],["Klik","vyberie objekt"],["W A S D, \u0161\xEDpky","let nad krajinou, so Shiftom r\xFDchlej\u0161ie"],["Q / E","ot\xE1\u010Danie poh\u013Eadu"],["T / N","poh\u013Ead zhora / na sever"],["F","uk\xE1\u017Ee vybran\xFD objekt zbl\xEDzka"],["Delete","skryje vybran\xFD objekt"],["U","zoznam mojich \xFAprav"],["Prav\xFD panel","stanice v okol\xED poh\u013Eadu, objekty krajiny a tvoje \xFApravy"],["Ctrl+Z / Ctrl+Y","krok sp\xE4\u0165 / znova"],["Esc","zru\u0161\xED v\xFDber"]].filter(([D])=>Te||!/^(Delete|U|Ctrl.*)$/.test(D)).map(([D,O])=>`<div><dt>${D}</dt><dd>${O}</dd></div>`).join("")}</dl><p>${Te?"Zmeny sa samy ukladaj\xFA do konceptu. Hr\xE1\u010Di ich uvidia a\u017E po stla\u010Den\xED Zverejni\u0165.":"Mapu si m\xF4\u017Ee\u0161 prezera\u0165 a prep\xEDna\u0165 vrstvy. Upravova\u0165 ju m\xF4\u017Ee len spr\xE1vca."}</p><div class="e-tl"><button data-zavri class="hl">Zavrie\u0165</button><a href="${Ze($e.hraUrl)}" target="_blank" rel="noopener">Otvori\u0165 hru</a>${Te?`<a href="${Ze($e.adminUrl)}">Administr\xE1cia</a>`:$e.loginUrl?`<a href="${Ze($e.loginUrl)}">Prihl\xE1si\u0165 sa</a>`:""}</div>`)},zverejni(){let D=v.U.size;rn(`<h2>Zverejni\u0165 \xFApravy?</h2><p>Hr\xE1\u010Di po obnoven\xED str\xE1nky uvidia mapu ${D?"s \xFApravami ("+Pr(D,"\xFAprava","\xFApravy","\xFAprav")+")":"bez \xFAprav"}. Predo\u0161l\xE1 verzia ostane v hist\xF3rii.</p><label>Pozn\xE1mka<input type="text" maxlength="200" placeholder="napr\xEDklad: Liptovsk\xE1 Tepl\xE1, okolie stanice"></label><div class="e-tl"><button class="hl" data-ok>Zverejni\u0165</button><button data-zavri>Zru\u0161i\u0165</button></div>`),r.querySelector("[data-ok]").onclick=async O=>{O.target.disabled=!0;try{if(await Wt(),at)throw new Error(at);let H=r.querySelector("input").value;await Ir("zverejni",{poznamka:H}),k.clear(),r.close(),a("Zverejnen\xE9. Hr\xE1\u010Di to uvidia po obnoven\xED str\xE1nky.")}catch(H){a(H.message,!0),O.target.disabled=!1}wt()}},async historia(){rn("<h2>Hist\xF3ria</h2><p>Na\u010D\xEDtavam\u2026</p>");try{let D=await Ir("historia");rn(`<h2>Hist\xF3ria zverejnen\xED</h2>${D.length?`<p>Star\u0161ia verzia sa vr\xE1ti do konceptu. Hr\xE1\u010Dom sa zmen\xED, a\u017E ke\u010F ju zverejn\xED\u0161.</p><ul class="e-uz">${D.map((O,H)=>`<li><span><b>${Ze(O.kedy)}</b> ${Pr(O.pocet,"\xFAprava","\xFApravy","\xFAprav")}${H?"":", zverejnen\xE1 teraz"}<small>${Ze([O.poznamka,O.kto].filter(Boolean).join(" \xB7 "))}</small></span><button data-v="${O.id}">Vr\xE1ti\u0165</button></li>`).join("")}</ul>`:"<p>E\u0161te si ni\u010D nezverejnil.</p>"}<div class="e-tl"><button data-zavri>Zavrie\u0165</button></div>`),r.querySelectorAll("[data-v]").forEach(O=>{O.onclick=async()=>{if(!O.dataset.ist){O.dataset.ist=1,O.textContent="Naozaj vr\xE1ti\u0165?";return}O.disabled=!0;try{await Wt(),kt(await Ir("vrat",{id:+O.dataset.v})),_t.clear(),g.okolie.obnov(),P=[],J=0,st(null);for(let H of[...m.loaded.keys()])m.dispose(m.loaded.get(H)),m.loaded.delete(H);T(),It(),wt(),r.close(),a("Verzia je v koncepte. Skontroluj ju a zverejni.")}catch(H){a(H.message,!0),O.disabled=!1}}})}catch(D){rn(`<h2>Hist\xF3ria</h2><p>${Ze(D.message)}</p><div class="e-tl"><button data-zavri>Zavrie\u0165</button></div>`)}}};sn.addEventListener("click",D=>{let O=D.target.closest("[data-a]");O&&(fe[O.dataset.a](),O.blur())});let dn=()=>{let D=sn.clientWidth,O=sn.clientHeight;l.setPixelRatio(Math.min(2,devicePixelRatio)),l.setSize(D,O,!1),h.aspect=D/O};addEventListener("resize",dn),dn();let Qn=0,qe=0,ti=0,ve=e("[data-k=pol]");function yn(D){if(F){xe(D),Q(),g.fast=g.miss>30,m.update(w,g.fast?4:1),g.update(h.position,w,d,D),x.update(h.position,g,null),p.update(h.position,D),f.update(w);for(let O of f.d.values())O.G&&!O.vr&&(O.vr=1,O.G.traverse(H=>H.layers.set(xn.stanice)));for(let O of p.tiles.values())O.layers.set(xn.stromy);if(d.u.t.value+=D,qe+=D,qe>.7){qe=0,Math.hypot(w.x-tt.x,w.z-tt.z)>700&&(tt.x=w.x,tt.z=w.z,u.load(w.x,w.z,6e3,Z),St(w.x,w.z,6e3),f.near($e.okolia||{},w.x,w.z,6e3),It()),!dt&&!sn.classList.contains("zbal")&&Xe();let O=v.gps(w.x,w.z),H=null,K=1e9;for(let et of u.stations){let ft=Math.hypot(et.x-w.x,et.z-w.z);ft<K&&(K=ft,H=et)}ve.textContent=`${Oi(O[1]/1e7,5)} ; ${Oi(O[0]/1e7,5)} \xB7 ${Math.round(w.y+u.raw.h0)} m n. m. \xB7 ${H.name} ${K<950?Math.round(K)+" m":Oi(K/1e3)+" km"}`}if(ti+=D,ti>2){ti=0;let O=v.gps(w.x,w.z),H=`#${(O[1]/1e7).toFixed(5)},${(O[0]/1e7).toFixed(5)},${Math.round(C.d)},${C.yaw.toFixed(2)},${C.pitch.toFixed(2)}`;H!==location.hash&&history.replaceState(null,"",H)}}}let _i=()=>{Q(),d.update(h,0),l.render(c,h)};function on(D){requestAnimationFrame(on);let O=Math.min(.1,(D-Qn)/1e3||0);Qn=D,!$e.test&&(yn(O),F&&_i())}e(".e-op input").value=L,e("[data-h]").value=_,g.bezCiest=!y.cesty.on,kt(t),E(),I(),S(),wt(),requestAnimationFrame(on);let Ce=location.hash.slice(1).split(",").map(Number),In=u.stations.find(D=>D.name==="Liptovsk\xE1 Tepl\xE1")||u.stations[0];Ce.length===5&&Ce.every(Number.isFinite)&&Ce[0]>47.5&&Ce[0]<49.8&&Ce[1]>16.5&&Ce[1]<23?(C.yaw=Ce[3],C.pitch=Math.max(.03,Math.min(1.56,Ce[4])),j(Ce[1],Ce[0],Math.max(6,Math.min(4e3,Ce[2])))):j(In.lon/1e7,In.lat/1e7,260),window.MYTNED={net:u,world:m,land:g,trees:x,upr:v,T:w,P:C,V:y,cam:h,prejdi:j,krok:yn,kresli:_i,pod:Pt,vyber:st,skry:ht,spat:Rt,znova:Gt,uloz:Wt,sky:d,okolo:gt,panel:Xe,get vyb(){return dt},get ready(){return F},rev:le,spinave:Lt}}})();
