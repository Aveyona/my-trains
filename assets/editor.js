(()=>{var Mh="170";var c0=0,Eu=1,l0=2;var Hf=1,bh=2,yi=3,Yi=0,pn=1,He=2,Xi=0,qs=1,Ko=2,wu=3,Tu=4,h0=5,ps=100,u0=101,f0=102,d0=103,p0=104,m0=200,g0=201,x0=202,v0=203,$c=204,jc=205,y0=206,_0=207,M0=208,b0=209,S0=210,E0=211,w0=212,T0=213,A0=214,Jc=0,Kc=1,Qc=2,js=3,tl=4,el=5,nl=6,il=7,Sh=0,R0=1,C0=2,qi=0,P0=1,I0=2,L0=3,Eh=4,D0=5,z0=6,k0=7;var Vf=300,Js=301,Ks=302,sl=303,rl=304,wa=306,Jn=1e3,_i=1001,ol=1002,Dn=1003,U0=1004;var xo=1005;var ci=1006,pc=1007;var Mi=1008;var Ei=1009,Gf=1010,Wf=1011,Wr=1012,wh=1013,xs=1014,li=1015,Ms=1016,Th=1017,Ah=1018,Qs=1020,Xf=35902,qf=1021,Yf=1022,jn=1023,Zf=1024,$f=1025,Ys=1026,tr=1027,Rh=1028,Ch=1029,jf=1030,Ph=1031;var Ih=1033,Yo=33776,Zo=33777,$o=33778,jo=33779,al=35840,cl=35841,ll=35842,hl=35843,ul=36196,fl=37492,dl=37496,pl=37808,ml=37809,gl=37810,xl=37811,vl=37812,yl=37813,_l=37814,Ml=37815,bl=37816,Sl=37817,El=37818,wl=37819,Tl=37820,Al=37821,Jo=36492,Rl=36494,Cl=36495,Jf=36283,Pl=36284,Il=36285,Ll=36286;var Qo=2300,Dl=2301,mc=2302,Au=2400,Ru=2401,Cu=2402;var N0=3200,Lh=3201;var Dh=0,F0=1,Wi="",be="srgb",lr="srgb-linear",Ta="linear",Me="srgb";var Cs=7680;var Pu=519,O0=512,B0=513,H0=514,Kf=515,V0=516,G0=517,W0=518,X0=519,Iu=35044,Qf=35048;var Lu="300 es",bi=2e3,ta=2001,Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gc=Math.PI/180,zl=180/Math.PI;function hr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[s&255]+un[s>>8&255]+un[s>>16&255]+un[s>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function dn(s,t,e){return Math.max(t,Math.min(e,s))}function q0(s,t){return(s%t+t)%t}function xc(s,t,e){return(1-e)*s+e*t}function Ir(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Tn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Rt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(dn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},re=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],m=n[5],p=n[8],x=i[0],g=i[3],d=i[6],v=i[1],y=i[4],_=i[7],w=i[2],M=i[5],T=i[8];return r[0]=o*x+a*v+l*w,r[3]=o*g+a*y+l*M,r[6]=o*d+a*_+l*T,r[1]=c*x+h*v+u*w,r[4]=c*g+h*y+u*M,r[7]=c*d+h*_+u*T,r[2]=f*x+m*v+p*w,r[5]=f*g+m*y+p*M,r[8]=f*d+m*_+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,m=c*r-o*l,p=e*u+n*f+i*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vc.makeScale(t,e)),this}rotate(t){return this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vc=new re;function td(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ea(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Y0(){let s=ea("canvas");return s.style.display="block",s}var Du={};function Or(s){s in Du||(Du[s]=!0,console.warn(s))}function Z0(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function $0(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function j0(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var me={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Me&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Me&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?Ta:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var zu=[.64,.33,.3,.6,.15,.06],ku=[.2126,.7152,.0722],Uu=[.3127,.329],Nu=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);me.define({[lr]:{primaries:zu,whitePoint:Uu,transfer:Ta,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:ku,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:zu,whitePoint:Uu,transfer:Me,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:ku,outputColorSpaceConfig:{drawingBufferColorSpace:be}}});var Ps,kl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ps===void 0&&(Ps=ea("canvas")),Ps.width=t.width,Ps.height=t.height;let n=Ps.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ps}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ea("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},J0=0,na=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=hr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(yc(i[o].image)):r.push(yc(i[o]))}else r=yc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function yc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?kl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var K0=0,An=class s extends Zi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=_i,i=_i,r=ci,o=Mi,a=jn,l=Ei,c=s.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=hr(),this.name="",this.source=new na(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jn:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jn:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Vf;An.DEFAULT_ANISOTROPY=1;var Ae=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],p=l[9],x=l[2],g=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(m+1)/2,w=(d+1)/2,M=(h+f)/4,T=(u+x)/4,E=(p+g)/4;return y>_&&y>w?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=M/n,r=T/n):_>w?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=M/i,r=E/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=T/r,i=E/r),this.set(n,i,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ul=class extends Zi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new An(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new na(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends Ul{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ia=class extends An{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nl=class extends An{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ze=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],m=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==f||c!==m||h!==p){let g=1-a,d=l*f+c*m+h*p+u*x,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let w=Math.sqrt(y),M=Math.atan2(w,d*v);g=Math.sin(g*M)/w,a=Math.sin(a*M)/w}let _=a*v;if(l=l*g+f*_,c=c*g+m*_,h=h*g+p*_,u=u*g+x*_,g===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],m=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*m-c*f,t[e+1]=l*p+h*f+c*u-a*m,t[e+2]=c*p+h*m+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),m=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*m*p,this._y=c*m*u-f*h*p,this._z=c*h*p+f*m*u,this._w=c*h*u-f*m*p;break;case"YXZ":this._x=f*h*u+c*m*p,this._y=c*m*u-f*h*p,this._z=c*h*p-f*m*u,this._w=c*h*u+f*m*p;break;case"ZXY":this._x=f*h*u-c*m*p,this._y=c*m*u+f*h*p,this._z=c*h*p+f*m*u,this._w=c*h*u-f*m*p;break;case"ZYX":this._x=f*h*u-c*m*p,this._y=c*m*u+f*h*p,this._z=c*h*p-f*m*u,this._w=c*h*u+f*m*p;break;case"YZX":this._x=f*h*u+c*m*p,this._y=c*m*u+f*h*p,this._z=c*h*p-f*m*u,this._w=c*h*u-f*m*p;break;case"XZY":this._x=f*h*u-c*m*p,this._y=c*m*u-f*h*p,this._z=c*h*p+f*m*u,this._w=c*h*u+f*m*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-i)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-c)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-i)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(dn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*i+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _c.copy(this).projectOnVector(t),this.sub(_c)}reflect(t){return this.sub(_c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(dn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_c=new V,Ou=new ze,wi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vo.copy(n.boundingBox)),vo.applyMatrix4(t.matrixWorld),this.union(vo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lr),yo.subVectors(this.max,Lr),Is.subVectors(t.a,Lr),Ls.subVectors(t.b,Lr),Ds.subVectors(t.c,Lr),Fi.subVectors(Ls,Is),Oi.subVectors(Ds,Ls),as.subVectors(Is,Ds);let e=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-as.z,as.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,as.z,0,-as.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-as.y,as.x,0];return!Mc(e,Is,Ls,Ds,yo)||(e=[1,0,0,0,1,0,0,0,1],!Mc(e,Is,Ls,Ds,yo))?!1:(_o.crossVectors(Fi,Oi),e=[_o.x,_o.y,_o.z],Mc(e,Is,Ls,Ds,yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},pi=[new V,new V,new V,new V,new V,new V,new V,new V],qn=new V,vo=new wi,Is=new V,Ls=new V,Ds=new V,Fi=new V,Oi=new V,as=new V,Lr=new V,yo=new V,_o=new V,cs=new V;function Mc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){cs.fromArray(s,r);let a=i.x*Math.abs(cs.x)+i.y*Math.abs(cs.y)+i.z*Math.abs(cs.z),l=t.dot(cs),c=e.dot(cs),h=n.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Q0=new wi,Dr=new V,bc=new V,Fn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Q0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);let e=Dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Dr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(bc)),this.expandByPoint(Dr.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},mi=new V,Sc=new V,Mo=new V,Bi=new V,Ec=new V,bo=new V,wc=new V,er=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Sc.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(Sc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Mo),a=Bi.dot(this.direction),l=-Bi.dot(Mo),c=Bi.lengthSq(),h=Math.abs(1-o*o),u,f,m,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,m=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Sc).addScaledVector(Mo,f),m}intersectSphere(t,e){mi.subVectors(t.center,this.origin);let n=mi.dot(this.direction),i=mi.dot(mi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,i,r){Ec.subVectors(e,t),bo.subVectors(n,t),wc.crossVectors(Ec,bo);let o=this.direction.dot(wc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,t);let l=a*this.direction.dot(bo.crossVectors(Bi,bo));if(l<0)return null;let c=a*this.direction.dot(Ec.cross(Bi));if(c<0||l+c>o)return null;let h=-a*Bi.dot(wc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,f,m,p,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,m,p,x,g)}set(t,e,n,i,r,o,a,l,c,h,u,f,m,p,x,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=p,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),o=1/zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,m=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+p*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=p+m*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,m=l*u,p=c*h,x=c*u;e[0]=f+x*a,e[4]=p*a-m,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,m=l*u,p=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+m*a,e[1]=m+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,m=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-m,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=m*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,m=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,m=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=m*u-p,e[2]=p*u-m,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,n){let i=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Hi.crossVectors(n,In),Hi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Hi.crossVectors(n,In)),Hi.normalize(),So.crossVectors(In,Hi),i[0]=Hi.x,i[4]=So.x,i[8]=In.x,i[1]=Hi.y,i[5]=So.y,i[9]=In.y,i[2]=Hi.z,i[6]=So.z,i[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],m=n[13],p=n[2],x=n[6],g=n[10],d=n[14],v=n[3],y=n[7],_=n[11],w=n[15],M=i[0],T=i[4],E=i[8],S=i[12],b=i[1],C=i[5],z=i[9],P=i[13],R=i[2],U=i[6],I=i[10],L=i[14],A=i[3],F=i[7],W=i[11],X=i[15];return r[0]=o*M+a*b+l*R+c*A,r[4]=o*T+a*C+l*U+c*F,r[8]=o*E+a*z+l*I+c*W,r[12]=o*S+a*P+l*L+c*X,r[1]=h*M+u*b+f*R+m*A,r[5]=h*T+u*C+f*U+m*F,r[9]=h*E+u*z+f*I+m*W,r[13]=h*S+u*P+f*L+m*X,r[2]=p*M+x*b+g*R+d*A,r[6]=p*T+x*C+g*U+d*F,r[10]=p*E+x*z+g*I+d*W,r[14]=p*S+x*P+g*L+d*X,r[3]=v*M+y*b+_*R+w*A,r[7]=v*T+y*C+_*U+w*F,r[11]=v*E+y*z+_*I+w*W,r[15]=v*S+y*P+_*L+w*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],m=t[14],p=t[3],x=t[7],g=t[11],d=t[15];return p*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*m-n*l*m)+x*(+e*l*m-e*c*f+r*o*f-i*o*m+i*c*h-r*l*h)+g*(+e*c*u-e*a*m-r*o*u+n*o*m+r*a*h-n*c*h)+d*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],m=t[11],p=t[12],x=t[13],g=t[14],d=t[15],v=u*g*c-x*f*c+x*l*m-a*g*m-u*l*d+a*f*d,y=p*f*c-h*g*c-p*l*m+o*g*m+h*l*d-o*f*d,_=h*x*c-p*u*c+p*a*m-o*x*m-h*a*d+o*u*d,w=p*u*l-h*x*l-p*a*f+o*x*f+h*a*g-o*u*g,M=e*v+n*y+i*_+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=v*T,t[1]=(x*f*r-u*g*r-x*i*m+n*g*m+u*i*d-n*f*d)*T,t[2]=(a*g*r-x*l*r+x*i*c-n*g*c-a*i*d+n*l*d)*T,t[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*m-n*l*m)*T,t[4]=y*T,t[5]=(h*g*r-p*f*r+p*i*m-e*g*m-h*i*d+e*f*d)*T,t[6]=(p*l*r-o*g*r-p*i*c+e*g*c+o*i*d-e*l*d)*T,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*m+e*l*m)*T,t[8]=_*T,t[9]=(p*u*r-h*x*r-p*n*m+e*x*m+h*n*d-e*u*d)*T,t[10]=(o*x*r-p*a*r+p*n*c-e*x*c-o*n*d+e*a*d)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*m-e*a*m)*T,t[12]=w*T,t[13]=(h*x*i-p*u*i+p*n*f-e*x*f-h*n*g+e*u*g)*T,t[14]=(p*a*i-o*x*i-p*n*l+e*x*l+o*n*g-e*a*g)*T,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,m=r*h,p=r*u,x=o*h,g=o*u,d=a*u,v=l*c,y=l*h,_=l*u,w=n.x,M=n.y,T=n.z;return i[0]=(1-(x+d))*w,i[1]=(m+_)*w,i[2]=(p-y)*w,i[3]=0,i[4]=(m-_)*M,i[5]=(1-(f+d))*M,i[6]=(g+v)*M,i[7]=0,i[8]=(p+y)*T,i[9]=(g-v)*T,i[10]=(1-(f+x))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=zs.set(i[0],i[1],i[2]).length(),o=zs.set(i[4],i[5],i[6]).length(),a=zs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Yn.copy(this);let c=1/r,h=1/o,u=1/a;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,e.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=bi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),m,p;if(a===bi)m=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===ta)m=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=bi){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*c,m=(n+i)*h,p,x;if(a===bi)p=(o+r)*u,x=-2*u;else if(a===ta)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zs=new V,Yn=new Qt,tp=new V(0,0,0),ep=new V(1,1,1),Hi=new V,So=new V,In=new V,Bu=new Qt,Hu=new ze,Ge=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ge.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},np=0,Vu=new V,ks=new ze,gi=new Qt,Eo=new V,zr=new V,ip=new V,sp=new ze,Gu=new V(1,0,0),Wu=new V(0,1,0),Xu=new V(0,0,1),qu={type:"added"},rp={type:"removed"},Us={type:"childadded",child:null},Tc={type:"childremoved",child:null},sn=class s extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new V,e=new Ge,n=new ze,i=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qt},normalMatrix:{value:new re}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(Gu,t)}rotateY(t){return this.rotateOnAxis(Wu,t)}rotateZ(t){return this.rotateOnAxis(Xu,t)}translateOnAxis(t,e){return Vu.copy(t).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gu,t)}translateY(t){return this.translateOnAxis(Wu,t)}translateZ(t){return this.translateOnAxis(Xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Eo.copy(t):Eo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(zr,Eo,this.up):gi.lookAt(Eo,zr,this.up),this.quaternion.setFromRotationMatrix(gi),i&&(gi.extractRotation(i.matrixWorld),ks.setFromRotationMatrix(gi),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qu),Us.child=t,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp),Tc.child=t,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qu),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};sn.DEFAULT_UP=new V(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new V,xi=new V,Ac=new V,vi=new V,Ns=new V,Fs=new V,Yu=new V,Rc=new V,Cc=new V,Pc=new V,Ic=new Ae,Lc=new Ae,Dc=new Ae,ms=class s{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Zn.subVectors(t,e),i.cross(Zn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Zn.subVectors(i,e),xi.subVectors(n,e),Ac.subVectors(t,e);let o=Zn.dot(Zn),a=Zn.dot(xi),l=Zn.dot(Ac),c=xi.dot(xi),h=xi.dot(Ac),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-m-p,p,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Ic.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Ic.fromBufferAttribute(t,e),Lc.fromBufferAttribute(t,n),Dc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ic,r.x),o.addScaledVector(Lc,r.y),o.addScaledVector(Dc,r.z),o}static isFrontFacing(t,e,n,i){return Zn.subVectors(n,e),xi.subVectors(t,e),Zn.cross(xi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Zn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Ns.subVectors(i,n),Fs.subVectors(r,n),Rc.subVectors(t,n);let l=Ns.dot(Rc),c=Fs.dot(Rc);if(l<=0&&c<=0)return e.copy(n);Cc.subVectors(t,i);let h=Ns.dot(Cc),u=Fs.dot(Cc);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ns,o);Pc.subVectors(t,r);let m=Ns.dot(Pc),p=Fs.dot(Pc);if(p>=0&&m<=p)return e.copy(r);let x=m*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Fs,a);let g=h*p-m*u;if(g<=0&&u-h>=0&&m-p>=0)return Yu.subVectors(r,i),a=(u-h)/(u-h+(m-p)),e.copy(i).addScaledVector(Yu,a);let d=1/(g+x+f);return o=x*d,a=f*d,e.copy(n).addScaledVector(Ns,o).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},wo={h:0,s:0,l:0};function zc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=me.workingColorSpace){if(t=q0(t,1),e=dn(e,0,1),n=dn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=zc(o,r,t+1/3),this.g=zc(o,r,t),this.b=zc(o,r,t-1/3)}return me.toWorkingColorSpace(this,i),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){let n=ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return me.fromWorkingColorSpace(fn.copy(this),t),Math.round(dn(fn.r*255,0,255))*65536+Math.round(dn(fn.g*255,0,255))*256+Math.round(dn(fn.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(fn.copy(this),e);let n=fn.r,i=fn.g,r=fn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=be){me.fromWorkingColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,i=fn.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(wo);let n=xc(Vi.h,wo.h,e),i=xc(Vi.s,wo.s,e),r=xc(Vi.l,wo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Ut;Ut.NAMES=ed;var op=0,Qn=class extends Zi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=hr(),this.name="",this.blending=qs,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=jc,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(n.blending=this.blending),this.side!==Yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$c&&(n.blendSrc=this.blendSrc),this.blendDst!==jc&&(n.blendDst=this.blendDst),this.blendEquation!==ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ue=class extends Qn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new V,To=new Rt,Ve=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Iu,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ir(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ir(e,this.array)),e}setX(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ir(e,this.array)),e}setY(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ir(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ir(e,this.array)),e}setW(t,e){return this.normalized&&(e=Tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array),i=Tn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Tn(e,this.array),n=Tn(n,this.array),i=Tn(i,this.array),r=Tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Iu&&(t.usage=this.usage),t}};var sa=class extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ra=class extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var St=class extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},ap=0,Nn=new Qt,kc=new sn,Os=new V,Ln=new wi,kr=new wi,Qe=new V,se=class s extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(td(t)?ra:sa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return kc.lookAt(t),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new St(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Ln.min,kr.min),Ln.expandByPoint(Qe),Qe.addVectors(Ln.max,kr.max),Ln.expandByPoint(Qe)):(Ln.expandByPoint(kr.min),Ln.expandByPoint(kr.max))}Ln.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qe.fromBufferAttribute(a,c),l&&(Os.fromBufferAttribute(t,c),Qe.add(Os)),i=Math.max(i,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new V,l[E]=new V;let c=new V,h=new V,u=new V,f=new Rt,m=new Rt,p=new Rt,x=new V,g=new V;function d(E,S,b){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,S),p.fromBufferAttribute(r,b),h.sub(c),u.sub(c),m.sub(f),p.sub(f);let C=1/(m.x*p.y-p.x*m.y);isFinite(C)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-m.y).multiplyScalar(C),g.copy(u).multiplyScalar(m.x).addScaledVector(h,-p.x).multiplyScalar(C),a[E].add(x),a[S].add(x),a[b].add(x),l[E].add(g),l[S].add(g),l[b].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let E=0,S=v.length;E<S;++E){let b=v[E],C=b.start,z=b.count;for(let P=C,R=C+z;P<R;P+=3)d(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new V,_=new V,w=new V,M=new V;function T(E){w.fromBufferAttribute(i,E),M.copy(w);let S=a[E];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),_.crossVectors(M,S);let C=_.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,C)}for(let E=0,S=v.length;E<S;++E){let b=v[E],C=b.start,z=b.count;for(let P=C,R=C+z;P<R;P+=3)T(t.getX(P+0)),T(t.getX(P+1)),T(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let i=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let f=0,m=t.count;f<m;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),m=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let d=0;d<h;d++)f[p++]=c[m++]}return new Ve(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zu=new Qt,ls=new er,Ao=new Fn,$u=new V,Ro=new V,Co=new V,Po=new V,Uc=new V,Io=new V,ju=new V,Lo=new V,qt=class extends sn{constructor(t=new se,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Uc.fromBufferAttribute(u,t),o?Io.addScaledVector(Uc,h):Io.addScaledVector(Uc.sub(e),h))}e.add(Io)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(Ao.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Ao,$u)===null||ls.origin.distanceToSquared($u)>(t.far-t.near)**2))&&(Zu.copy(r).invert(),ls.copy(t.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],d=o[g.materialIndex],v=Math.max(g.start,m.start),y=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let _=v,w=y;_<w;_+=3){let M=a.getX(_),T=a.getX(_+1),E=a.getX(_+2);i=Do(this,d,t,n,c,h,u,M,T,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let g=p,d=x;g<d;g+=3){let v=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);i=Do(this,o,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],d=o[g.materialIndex],v=Math.max(g.start,m.start),y=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let _=v,w=y;_<w;_+=3){let M=_,T=_+1,E=_+2;i=Do(this,d,t,n,c,h,u,M,T,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let g=p,d=x;g<d;g+=3){let v=g,y=g+1,_=g+2;i=Do(this,o,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function cp(s,t,e,n,i,r,o,a){let l;if(t.side===pn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Yi,a),l===null)return null;Lo.copy(a),Lo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Lo);return c<e.near||c>e.far?null:{distance:c,point:Lo.clone(),object:s}}function Do(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Ro),s.getVertexPosition(l,Co),s.getVertexPosition(c,Po);let h=cp(s,t,e,n,Ro,Co,Po,ju);if(h){let u=new V;ms.getBarycoord(ju,Ro,Co,Po,u),i&&(h.uv=ms.getInterpolatedAttribute(i,a,l,c,u,new Rt)),r&&(h.uv1=ms.getInterpolatedAttribute(r,a,l,c,u,new Rt)),o&&(h.normal=ms.getInterpolatedAttribute(o,a,l,c,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};ms.getNormal(Ro,Co,Po,f.normal),h.face=f,h.barycoord=u}return h}var Mn=class s extends se{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,m=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function p(x,g,d,v,y,_,w,M,T,E,S){let b=_/T,C=w/E,z=_/2,P=w/2,R=M/2,U=T+1,I=E+1,L=0,A=0,F=new V;for(let W=0;W<I;W++){let X=W*C-P;for(let K=0;K<U;K++){let et=K*b-z;F[x]=et*v,F[g]=X*y,F[d]=R,c.push(F.x,F.y,F.z),F[x]=0,F[g]=0,F[d]=M>0?1:-1,h.push(F.x,F.y,F.z),u.push(K/T),u.push(1-W/E),L+=1}}for(let W=0;W<E;W++)for(let X=0;X<T;X++){let K=f+X+U*W,et=f+X+U*(W+1),H=f+(X+1)+U*(W+1),Q=f+(X+1)+U*W;l.push(K,et,Q),l.push(et,H,Q),A+=6}a.addGroup(m,A,S),m+=A,f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function nr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function yn(s){let t={};for(let e=0;e<s.length;e++){let n=nr(s[e]);for(let i in n)t[i]=n[i]}return t}function lp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function nd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var hp={clone:nr,merge:yn},up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends Qn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},oa=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=bi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new V,Ju=new Rt,Ku=new Rt,_n=class extends oa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zl*2*Math.atan(Math.tan(gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Ju,Ku),e.subVectors(Ku,Ju)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bs=-90,Hs=1,Fl=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _n(Bs,Hs,t,e);i.layers=this.layers,this.add(i);let r=new _n(Bs,Hs,t,e);r.layers=this.layers,this.add(r);let o=new _n(Bs,Hs,t,e);o.layers=this.layers,this.add(o);let a=new _n(Bs,Hs,t,e);a.layers=this.layers,this.add(a);let l=new _n(Bs,Hs,t,e);l.layers=this.layers,this.add(l);let c=new _n(Bs,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===bi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},aa=class extends An{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Js,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ol=class extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new aa(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ci}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Mn(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Xi});r.uniforms.tEquirect.value=e;let o=new qt(i,r),a=e.minFilter;return e.minFilter===Mi&&(e.minFilter=ci),new Fl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Nc=new V,dp=new V,pp=new re,$n=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Nc.subVectors(n,e).cross(dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Nc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pp.getNormalMatrix(t),i=this.coplanarPoint(Nc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},hs=new Fn,zo=new V,qr=class{constructor(t=new $n,e=new $n,n=new $n,i=new $n,r=new $n,o=new $n){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bi){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],m=i[8],p=i[9],x=i[10],g=i[11],d=i[12],v=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-r,f-c,g-m,_-d).normalize(),n[1].setComponents(l+r,f+c,g+m,_+d).normalize(),n[2].setComponents(l+o,f+h,g+p,_+v).normalize(),n[3].setComponents(l-o,f-h,g-p,_-v).normalize(),n[4].setComponents(l-a,f-u,g-x,_-y).normalize(),e===bi)n[5].setComponents(l+a,f+u,g+x,_+y).normalize();else if(e===ta)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){return hs.center.set(0,0,0),hs.radius=.7071067811865476,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(zo.x=i.normal.x>0?t.max.x:t.min.x,zo.y=i.normal.y>0?t.max.y:t.min.y,zo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function id(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function mp(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=s.SHORT;else if(c instanceof Uint32Array)m=s.UNSIGNED_INT;else if(c instanceof Int32Array)m=s.INT;else if(c instanceof Int8Array)m=s.BYTE;else if(c instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((m,p)=>m.start-p.start);let f=0;for(let m=1;m<u.length;m++){let p=u[f],x=u[m];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let m=0,p=u.length;m<p;m++){let x=u[m];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var tn=class s extends se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,m=[],p=[],x=[],g=[];for(let d=0;d<h;d++){let v=d*f-o;for(let y=0;y<c;y++){let _=y*u-r;p.push(_,-v,0),x.push(0,0,1),g.push(y/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){let y=v+c*d,_=v+c*(d+1),w=v+1+c*(d+1),M=v+1+c*d;m.push(y,_,M),m.push(_,w,M)}this.setIndex(m),this.setAttribute("position",new St(p,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Op=`#define PI 3.141592653589793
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
} // validated`,Bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hp=`vec3 transformedNormal = objectNormal;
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
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,im=`#ifdef USE_GRADIENTMAP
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
}`,sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,am=`uniform bool receiveShadow;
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
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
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
#endif`,pm=`struct PhysicalMaterial {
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
}`,mm=`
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ym=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wm=`#if defined( USE_POINTS_UV )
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
#endif`,Tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t1=`float getShadowMask() {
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
}`,e1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,i1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s1=`#ifdef USE_SKINNING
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
#endif`,r1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l1=`#ifdef USE_TRANSMISSION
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
#endif`,h1=`#ifdef USE_TRANSMISSION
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g1=`uniform sampler2D t2D;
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`#include <common>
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
}`,b1=`#if DEPTH_PACKING == 3200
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
}`,S1=`#define DISTANCE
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
}`,E1=`#define DISTANCE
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`uniform float scale;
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
}`,R1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,P1=`uniform vec3 diffuse;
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
}`,I1=`#define LAMBERT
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
}`,L1=`#define LAMBERT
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
}`,D1=`#define MATCAP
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
}`,z1=`#define MATCAP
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
}`,k1=`#define NORMAL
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
}`,U1=`#define NORMAL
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
}`,N1=`#define PHONG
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
}`,F1=`#define PHONG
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
}`,O1=`#define STANDARD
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
}`,B1=`#define STANDARD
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
}`,H1=`#define TOON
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
}`,V1=`#define TOON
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
}`,G1=`uniform float size;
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#include <common>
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
}`,q1=`uniform vec3 color;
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
}`,Y1=`uniform float rotation;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:gp,alphahash_pars_fragment:xp,alphamap_fragment:vp,alphamap_pars_fragment:yp,alphatest_fragment:_p,alphatest_pars_fragment:Mp,aomap_fragment:bp,aomap_pars_fragment:Sp,batching_pars_vertex:Ep,batching_vertex:wp,begin_vertex:Tp,beginnormal_vertex:Ap,bsdfs:Rp,iridescence_fragment:Cp,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:zp,color_fragment:kp,color_pars_fragment:Up,color_pars_vertex:Np,color_vertex:Fp,common:Op,cube_uv_reflection_fragment:Bp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:Vp,displacementmap_vertex:Gp,emissivemap_fragment:Wp,emissivemap_pars_fragment:Xp,colorspace_fragment:qp,colorspace_pars_fragment:Yp,envmap_fragment:Zp,envmap_common_pars_fragment:$p,envmap_pars_fragment:jp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:cm,envmap_vertex:Kp,fog_vertex:Qp,fog_pars_vertex:tm,fog_fragment:em,fog_pars_fragment:nm,gradientmap_pars_fragment:im,lightmap_pars_fragment:sm,lights_lambert_fragment:rm,lights_lambert_pars_fragment:om,lights_pars_begin:am,lights_toon_fragment:lm,lights_toon_pars_fragment:hm,lights_phong_fragment:um,lights_phong_pars_fragment:fm,lights_physical_fragment:dm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:xm,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:ym,logdepthbuf_pars_vertex:_m,logdepthbuf_vertex:Mm,map_fragment:bm,map_pars_fragment:Sm,map_particle_fragment:Em,map_particle_pars_fragment:wm,metalnessmap_fragment:Tm,metalnessmap_pars_fragment:Am,morphinstance_vertex:Rm,morphcolor_vertex:Cm,morphnormal_vertex:Pm,morphtarget_pars_vertex:Im,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:zm,normal_pars_fragment:km,normal_pars_vertex:Um,normal_vertex:Nm,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Vm,opaque_fragment:Gm,packing:Wm,premultiplied_alpha_fragment:Xm,project_vertex:qm,dithering_fragment:Ym,dithering_pars_fragment:Zm,roughnessmap_fragment:$m,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Jm,shadowmap_pars_vertex:Km,shadowmap_vertex:Qm,shadowmask_pars_fragment:t1,skinbase_vertex:e1,skinning_pars_vertex:n1,skinning_vertex:i1,skinnormal_vertex:s1,specularmap_fragment:r1,specularmap_pars_fragment:o1,tonemapping_fragment:a1,tonemapping_pars_fragment:c1,transmission_fragment:l1,transmission_pars_fragment:h1,uv_pars_fragment:u1,uv_pars_vertex:f1,uv_vertex:d1,worldpos_vertex:p1,background_vert:m1,background_frag:g1,backgroundCube_vert:x1,backgroundCube_frag:v1,cube_vert:y1,cube_frag:_1,depth_vert:M1,depth_frag:b1,distanceRGBA_vert:S1,distanceRGBA_frag:E1,equirect_vert:w1,equirect_frag:T1,linedashed_vert:A1,linedashed_frag:R1,meshbasic_vert:C1,meshbasic_frag:P1,meshlambert_vert:I1,meshlambert_frag:L1,meshmatcap_vert:D1,meshmatcap_frag:z1,meshnormal_vert:k1,meshnormal_frag:U1,meshphong_vert:N1,meshphong_frag:F1,meshphysical_vert:O1,meshphysical_frag:B1,meshtoon_vert:H1,meshtoon_frag:V1,points_vert:G1,points_frag:W1,shadow_vert:X1,shadow_frag:q1,sprite_vert:Y1,sprite_frag:Z1},At={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},ai={basic:{uniforms:yn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:yn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ut(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:yn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:yn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:yn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Ut(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:yn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:yn([At.points,At.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:yn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:yn([At.common,At.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:yn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:yn([At.sprite,At.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:yn([At.common,At.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:yn([At.lights,At.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};ai.physical={uniforms:yn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var ko={r:0,b:0,g:0},us=new Ge,$1=new Qt;function j1(s,t,e,n,i,r,o){let a=new Ut(0),l=r===!0?0:1,c,h,u=null,f=0,m=null;function p(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,_=p(v);_===null?d(a,l):_&&_.isColor&&(d(_,1),y=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,y){let _=p(y);_&&(_.isCubeTexture||_.mapping===wa)?(h===void 0&&(h=new qt(new Mn(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:nr(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),us.copy(y.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($1.makeRotationFromEuler(us)),h.material.toneMapped=me.getTransfer(_.colorSpace)!==Me,(u!==_||f!==_.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,m=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new qt(new tn(2,2),new On({name:"BackgroundMaterial",uniforms:nr(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=me.getTransfer(_.colorSpace)!==Me,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,m=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,y){v.getRGB(ko,nd(s)),n.buffers.color.setClear(ko.r,ko.g,ko.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(a,l)},render:x,addToRenderList:g}}function J1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(b,C,z,P,R){let U=!1,I=u(P,z,C);r!==I&&(r=I,c(r.object)),U=m(b,P,z,R),U&&p(b,P,z,R),R!==null&&t.update(R,s.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,_(b,C,z,P),R!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,C,z){let P=z.wireframe===!0,R=n[b.id];R===void 0&&(R={},n[b.id]=R);let U=R[C.id];U===void 0&&(U={},R[C.id]=U);let I=U[P];return I===void 0&&(I=f(l()),U[P]=I),I}function f(b){let C=[],z=[],P=[];for(let R=0;R<e;R++)C[R]=0,z[R]=0,P[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:P,object:b,attributes:{},index:null}}function m(b,C,z,P){let R=r.attributes,U=C.attributes,I=0,L=z.getAttributes();for(let A in L)if(L[A].location>=0){let W=R[A],X=U[A];if(X===void 0&&(A==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),A==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),W===void 0||W.attribute!==X||X&&W.data!==X.data)return!0;I++}return r.attributesNum!==I||r.index!==P}function p(b,C,z,P){let R={},U=C.attributes,I=0,L=z.getAttributes();for(let A in L)if(L[A].location>=0){let W=U[A];W===void 0&&(A==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),A==="instanceColor"&&b.instanceColor&&(W=b.instanceColor));let X={};X.attribute=W,W&&W.data&&(X.data=W.data),R[A]=X,I++}r.attributes=R,r.attributesNum=I,r.index=P}function x(){let b=r.newAttributes;for(let C=0,z=b.length;C<z;C++)b[C]=0}function g(b){d(b,0)}function d(b,C){let z=r.newAttributes,P=r.enabledAttributes,R=r.attributeDivisors;z[b]=1,P[b]===0&&(s.enableVertexAttribArray(b),P[b]=1),R[b]!==C&&(s.vertexAttribDivisor(b,C),R[b]=C)}function v(){let b=r.newAttributes,C=r.enabledAttributes;for(let z=0,P=C.length;z<P;z++)C[z]!==b[z]&&(s.disableVertexAttribArray(z),C[z]=0)}function y(b,C,z,P,R,U,I){I===!0?s.vertexAttribIPointer(b,C,z,R,U):s.vertexAttribPointer(b,C,z,P,R,U)}function _(b,C,z,P){x();let R=P.attributes,U=z.getAttributes(),I=C.defaultAttributeValues;for(let L in U){let A=U[L];if(A.location>=0){let F=R[L];if(F===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(F=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(F=b.instanceColor)),F!==void 0){let W=F.normalized,X=F.itemSize,K=t.get(F);if(K===void 0)continue;let et=K.buffer,H=K.type,Q=K.bytesPerElement,Z=H===s.INT||H===s.UNSIGNED_INT||F.gpuType===wh;if(F.isInterleavedBufferAttribute){let $=F.data,ht=$.stride,pt=F.offset;if($.isInstancedInterleavedBuffer){for(let mt=0;mt<A.locationSize;mt++)d(A.location+mt,$.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let mt=0;mt<A.locationSize;mt++)g(A.location+mt);s.bindBuffer(s.ARRAY_BUFFER,et);for(let mt=0;mt<A.locationSize;mt++)y(A.location+mt,X/A.locationSize,H,W,ht*Q,(pt+X/A.locationSize*mt)*Q,Z)}else{if(F.isInstancedBufferAttribute){for(let $=0;$<A.locationSize;$++)d(A.location+$,F.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let $=0;$<A.locationSize;$++)g(A.location+$);s.bindBuffer(s.ARRAY_BUFFER,et);for(let $=0;$<A.locationSize;$++)y(A.location+$,X/A.locationSize,H,W,X*Q,X/A.locationSize*$*Q,Z)}}else if(I!==void 0){let W=I[L];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(A.location,W);break;case 3:s.vertexAttrib3fv(A.location,W);break;case 4:s.vertexAttrib4fv(A.location,W);break;default:s.vertexAttrib1fv(A.location,W)}}}}v()}function w(){E();for(let b in n){let C=n[b];for(let z in C){let P=C[z];for(let R in P)h(P[R].object),delete P[R];delete C[z]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let z in C){let P=C[z];for(let R in P)h(P[R].object),delete P[R];delete C[z]}delete n[b.id]}function T(b){for(let C in n){let z=n[C];if(z[b.id]===void 0)continue;let P=z[b.id];for(let R in P)h(P[R].object),delete P[R];delete z[b.id]}}function E(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function K1(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let p=0;p<u;p++)m+=h[p];e.update(m,n,1)}function l(c,h,u,f){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Q1(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==jn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===Ms&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Ei&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==li&&!E)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:w,maxSamples:M}}function tg(s){let t=this,e=null,n=0,i=!1,r=!1,o=new $n,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||i;return i=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,d=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,y=v*4,_=d.clippingState||null;l.value=_,_=h(p,f,y,m);for(let w=0;w!==y;++w)_[w]=e[w];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,m,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let d=m+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,_=m;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function eg(s){let t=new WeakMap;function e(o,a){return a===sl?o.mapping=Js:a===rl&&(o.mapping=Ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===sl||a===rl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ol(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ir=class extends oa{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ws=4,Qu=[.125,.215,.35,.446,.526,.582],gs=20,Fc=new ir,tf=new Ut,Oc=null,Bc=0,Hc=0,Vc=!1,ds=(1+Math.sqrt(5))/2,Vs=1/ds,ef=[new V(-ds,Vs,0),new V(ds,Vs,0),new V(-Vs,0,ds),new V(Vs,0,ds),new V(0,ds,-Vs),new V(0,ds,Vs),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],sr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Oc=this._renderer.getRenderTarget(),Bc=this._renderer.getActiveCubeFace(),Hc=this._renderer.getActiveMipmapLevel(),Vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oc,Bc,Hc),this._renderer.xr.enabled=Vc,t.scissorTest=!1,Uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Js||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oc=this._renderer.getRenderTarget(),Bc=this._renderer.getActiveCubeFace(),Hc=this._renderer.getActiveMipmapLevel(),Vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:Ms,format:jn,colorSpace:lr,depthBuffer:!1},i=nf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ng(r)),this._blurMaterial=ig(r,t,e)}return i}_compileMaterial(t){let e=new qt(this._lodPlanes[0],t);this._renderer.compile(e,Fc)}_sceneToCubeUV(t,e,n,i){let a=new _n(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(tf),h.toneMapping=qi,h.autoClear=!1;let m=new Ue({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),p=new qt(new Mn,m),x=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,x=!0):(m.color.copy(tf),x=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):v===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let y=this._cubeSize;Uo(i,v*y,d>2?y:0,y,y),h.setRenderTarget(i),x&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Js||t.mapping===Ks;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Uo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Fc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ef[(i-r-1)%ef.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new qt(this._lodPlanes[i],c),f=c.uniforms,m=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*gs-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):gs;g>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${gs}`);let d=[],v=0;for(let T=0;T<gs;++T){let E=T/x,S=Math.exp(-E*E/2);d.push(S),T===0?v+=S:T<g&&(v+=2*S)}for(let T=0;T<d.length;T++)d[T]=d[T]/v;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-n;let _=this._sizeLods[i],w=3*_*(i>y-Ws?i-y+Ws:0),M=4*(this._cubeSize-_);Uo(e,w,M,3*_,2*_),l.setRenderTarget(e),l.render(u,Fc)}};function ng(s){let t=[],e=[],n=[],i=s,r=s-Ws+1+Qu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Ws?l=Qu[o-s+Ws-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,p=6,x=3,g=2,d=1,v=new Float32Array(x*p*m),y=new Float32Array(g*p*m),_=new Float32Array(d*p*m);for(let M=0;M<m;M++){let T=M%3*2/3-1,E=M>2?0:-1,S=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];v.set(S,x*p*M),y.set(f,g*p*M);let b=[M,M,M,M,M,M];_.set(b,d*p*M)}let w=new se;w.setAttribute("position",new Ve(v,x)),w.setAttribute("uv",new Ve(y,g)),w.setAttribute("faceIndex",new Ve(_,d)),t.push(w),i>Ws&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nf(s,t,e){let n=new Kn(s,t,e);return n.texture.mapping=wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Uo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function ig(s,t,e){let n=new Float32Array(gs),i=new V(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:zh(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function sf(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zh(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function rf(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function zh(){return`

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
	`}function sg(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===sl||l===rl,h=l===Js||l===Ks;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new sr(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&i(m)?(e===null&&(e=new sr(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Or("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function og(s,t,e,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let x=f.morphAttributes[p];for(let g=0,d=x.length;g<d;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete i[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)t.update(f[p],s.ARRAY_BUFFER);let m=u.morphAttributes;for(let p in m){let x=m[p];for(let g=0,d=x.length;g<d;g++)t.update(x[g],s.ARRAY_BUFFER)}}function c(u){let f=[],m=u.index,p=u.attributes.position,x=0;if(m!==null){let v=m.array;x=m.version;for(let y=0,_=v.length;y<_;y+=3){let w=v[y+0],M=v[y+1],T=v[y+2];f.push(w,M,M,T,T,w)}}else if(p!==void 0){let v=p.array;x=p.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let w=y+0,M=y+1,T=y+2;f.push(w,M,M,T,T,w)}}else return;let g=new(td(f)?ra:sa)(f,1);g.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,g)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ag(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){s.drawElements(n,m,r,f*o),e.update(m,n,1)}function c(f,m,p){p!==0&&(s.drawElementsInstanced(n,m,r,f*o,p),e.update(m,n,p))}function h(f,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,p);let g=0;for(let d=0;d<p;d++)g+=m[d];e.update(g,n,1)}function u(f,m,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)c(f[d]/o,m[d],x[d]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,x,0,p);let d=0;for(let v=0;v<p;v++)d+=m[v]*x[v];e.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function lg(s,t,e){let n=new WeakMap,i=new Ae;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;m===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*w*4*u),T=new ia(M,_,w,u);T.type=li,T.needsUpdate=!0;let E=y*4;for(let b=0;b<u;b++){let C=g[b],z=d[b],P=v[b],R=_*w*4*b;for(let U=0;U<C.count;U++){let I=U*E;m===!0&&(i.fromBufferAttribute(C,U),M[R+I+0]=i.x,M[R+I+1]=i.y,M[R+I+2]=i.z,M[R+I+3]=0),p===!0&&(i.fromBufferAttribute(z,U),M[R+I+4]=i.x,M[R+I+5]=i.y,M[R+I+6]=i.z,M[R+I+7]=0),x===!0&&(i.fromBufferAttribute(P,U),M[R+I+8]=i.x,M[R+I+9]=i.y,M[R+I+10]=i.z,M[R+I+11]=P.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new Rt(_,w)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let p=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function hg(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ca=class extends An{constructor(t,e,n,i,r,o,a,l,c,h=Ys){if(h!==Ys&&h!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ys&&(n=xs),n===void 0&&h===tr&&(n=Qs),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Dn,this.minFilter=l!==void 0?l:Dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},sd=new An,of=new ca(1,1),rd=new ia,od=new Nl,ad=new aa,af=[],cf=[],lf=new Float32Array(16),hf=new Float32Array(9),uf=new Float32Array(4);function ur(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=af[i];if(r===void 0&&(r=new Float32Array(i),af[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ye(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Aa(s,t){let e=cf[t];e===void 0&&(e=new Int32Array(t),cf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ug(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2fv(this.addr,t),Ze(e,t)}}function dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;s.uniform3fv(this.addr,t),Ze(e,t)}}function pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4fv(this.addr,t),Ze(e,t)}}function mg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;uf.set(n),s.uniformMatrix2fv(this.addr,!1,uf),Ze(e,n)}}function gg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;hf.set(n),s.uniformMatrix3fv(this.addr,!1,hf),Ze(e,n)}}function xg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;lf.set(n),s.uniformMatrix4fv(this.addr,!1,lf),Ze(e,n)}}function vg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function yg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2iv(this.addr,t),Ze(e,t)}}function _g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3iv(this.addr,t),Ze(e,t)}}function Mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4iv(this.addr,t),Ze(e,t)}}function bg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2uiv(this.addr,t),Ze(e,t)}}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3uiv(this.addr,t),Ze(e,t)}}function wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4uiv(this.addr,t),Ze(e,t)}}function Tg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(of.compareFunction=Kf,r=of):r=sd,e.setTexture2D(t||r,i)}function Ag(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||od,i)}function Rg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ad,i)}function Cg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||rd,i)}function Pg(s){switch(s){case 5126:return ug;case 35664:return fg;case 35665:return dg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return vg;case 35667:case 35671:return yg;case 35668:case 35672:return _g;case 35669:case 35673:return Mg;case 5125:return bg;case 36294:return Sg;case 36295:return Eg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}function Ig(s,t){s.uniform1fv(this.addr,t)}function Lg(s,t){let e=ur(t,this.size,2);s.uniform2fv(this.addr,e)}function Dg(s,t){let e=ur(t,this.size,3);s.uniform3fv(this.addr,e)}function zg(s,t){let e=ur(t,this.size,4);s.uniform4fv(this.addr,e)}function kg(s,t){let e=ur(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ug(s,t){let e=ur(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ng(s,t){let e=ur(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Fg(s,t){s.uniform1iv(this.addr,t)}function Og(s,t){s.uniform2iv(this.addr,t)}function Bg(s,t){s.uniform3iv(this.addr,t)}function Hg(s,t){s.uniform4iv(this.addr,t)}function Vg(s,t){s.uniform1uiv(this.addr,t)}function Gg(s,t){s.uniform2uiv(this.addr,t)}function Wg(s,t){s.uniform3uiv(this.addr,t)}function Xg(s,t){s.uniform4uiv(this.addr,t)}function qg(s,t,e){let n=this.cache,i=t.length,r=Aa(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||sd,r[o])}function Yg(s,t,e){let n=this.cache,i=t.length,r=Aa(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||od,r[o])}function Zg(s,t,e){let n=this.cache,i=t.length,r=Aa(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||ad,r[o])}function $g(s,t,e){let n=this.cache,i=t.length,r=Aa(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||rd,r[o])}function jg(s){switch(s){case 5126:return Ig;case 35664:return Lg;case 35665:return Dg;case 35666:return zg;case 35674:return kg;case 35675:return Ug;case 35676:return Ng;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return Hg;case 5125:return Vg;case 36294:return Gg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return $g}}var Bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}},Hl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jg(e.type)}},Vl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Gc=/(\w+)(\])?(\[|\.)?/g;function ff(s,t){s.seq.push(t),s.map[t.id]=t}function Jg(s,t,e){let n=s.name,i=n.length;for(Gc.lastIndex=0;;){let r=Gc.exec(n),o=Gc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){ff(e,c===void 0?new Bl(a,s,t):new Hl(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Vl(a),ff(e,u)),e=u}}}var $s=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Jg(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function df(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Kg=37297,Qg=0;function tx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var pf=new re;function ex(s){me._getMatrix(pf,me.workingColorSpace,s);let t=`mat3( ${pf.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(s)){case Ta:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function mf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+tx(s.getShaderSource(t),o)}else return i}function nx(s,t){let e=ex(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ix(s,t){let e;switch(t){case P0:e="Linear";break;case I0:e="Reinhard";break;case L0:e="Cineon";break;case Eh:e="ACESFilmic";break;case z0:e="AgX";break;case k0:e="Neutral";break;case D0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var No=new V;function sx(){me.getLuminanceCoefficients(No);let s=No.x.toFixed(4),t=No.y.toFixed(4),e=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function ox(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ax(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Br(s){return s!==""}function gf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(s){return s.replace(cx,hx)}var lx=new Map;function hx(s,t){let e=ie[t];if(e===void 0){let n=lx.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Gl(e)}var ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(s){return s.replace(ux,fx)}function fx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function yf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function dx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Hf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===bh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function px(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Js:case Ks:t="ENVMAP_TYPE_CUBE";break;case wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mx(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ks:t="ENVMAP_MODE_REFRACTION";break}return t}function gx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Sh:t="ENVMAP_BLENDING_MULTIPLY";break;case R0:t="ENVMAP_BLENDING_MIX";break;case C0:t="ENVMAP_BLENDING_ADD";break}return t}function xx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function vx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=dx(e),c=px(e),h=mx(e),u=gx(e),f=xx(e),m=rx(e),p=ox(r),x=i.createProgram(),g,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Br).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Br).join(`
`),d.length>0&&(d+=`
`)):(g=[yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),d=[yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?ie.tonemapping_pars_fragment:"",e.toneMapping!==qi?ix("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,nx("linearToOutputTexel",e.outputColorSpace),sx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),o=Gl(o),o=gf(o,e),o=xf(o,e),a=Gl(a),a=gf(a,e),a=xf(a,e),o=vf(o),a=vf(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=v+g+o,_=v+d+a,w=df(i,i.VERTEX_SHADER,y),M=df(i,i.FRAGMENT_SHADER,_);i.attachShader(x,w),i.attachShader(x,M),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(C){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(x).trim(),P=i.getShaderInfoLog(w).trim(),R=i.getShaderInfoLog(M).trim(),U=!0,I=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,w,M);else{let L=mf(i,w,"vertex"),A=mf(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+L+`
`+A)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(P===""||R==="")&&(I=!1);I&&(C.diagnostics={runnable:U,programLog:z,vertexShader:{log:P,prefix:g},fragmentShader:{log:R,prefix:d}})}i.deleteShader(w),i.deleteShader(M),E=new $s(i,x),S=ax(i,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,Kg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=M,this}var yx=0,Wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xl(t),e.set(t,n)),n}},Xl=class{constructor(t){this.id=yx++,this.code=t,this.usedTimes=0}};function _x(s,t,e,n,i,r,o){let a=new Xr,l=new Wl,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,m=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,b,C,z,P){let R=z.fog,U=P.geometry,I=S.isMeshStandardMaterial?z.environment:null,L=(S.isMeshStandardMaterial?e:t).get(S.envMap||I),A=L&&L.mapping===wa?L.image.height:null,F=p[S.type];S.precision!==null&&(m=i.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let W=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,X=W!==void 0?W.length:0,K=0;U.morphAttributes.position!==void 0&&(K=1),U.morphAttributes.normal!==void 0&&(K=2),U.morphAttributes.color!==void 0&&(K=3);let et,H,Q,Z;if(F){let de=ai[F];et=de.vertexShader,H=de.fragmentShader}else et=S.vertexShader,H=S.fragmentShader,l.update(S),Q=l.getVertexShaderID(S),Z=l.getFragmentShaderID(S);let $=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),pt=P.isInstancedMesh===!0,mt=P.isBatchedMesh===!0,Mt=!!S.map,Dt=!!S.matcap,jt=!!L,Y=!!S.aoMap,ce=!!S.lightMap,Gt=!!S.bumpMap,Yt=!!S.normalMap,Ht=!!S.displacementMap,fe=!!S.emissiveMap,Xt=!!S.metalnessMap,O=!!S.roughnessMap,k=S.anisotropy>0,nt=S.clearcoat>0,ut=S.dispersion>0,dt=S.iridescence>0,lt=S.sheen>0,Nt=S.transmission>0,wt=k&&!!S.anisotropyMap,Pt=nt&&!!S.clearcoatMap,le=nt&&!!S.clearcoatNormalMap,vt=nt&&!!S.clearcoatRoughnessMap,Lt=dt&&!!S.iridescenceMap,Zt=dt&&!!S.iridescenceThicknessMap,Kt=lt&&!!S.sheenColorMap,zt=lt&&!!S.sheenRoughnessMap,ae=!!S.specularMap,te=!!S.specularColorMap,Wt=!!S.specularIntensityMap,q=Nt&&!!S.transmissionMap,xt=Nt&&!!S.thicknessMap,at=!!S.gradientMap,ft=!!S.alphaMap,It=S.alphaTest>0,_t=!!S.alphaHash,ne=!!S.extensions,Re=qi;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Re=s.toneMapping);let De={shaderID:F,shaderType:S.type,shaderName:S.name,vertexShader:et,fragmentShader:H,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:mt,batchingColor:mt&&P._colorsTexture!==null,instancing:pt,instancingColor:pt&&P.instanceColor!==null,instancingMorph:pt&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?s.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:lr,alphaToCoverage:!!S.alphaToCoverage,map:Mt,matcap:Dt,envMap:jt,envMapMode:jt&&L.mapping,envMapCubeUVHeight:A,aoMap:Y,lightMap:ce,bumpMap:Gt,normalMap:Yt,displacementMap:f&&Ht,emissiveMap:fe,normalMapObjectSpace:Yt&&S.normalMapType===F0,normalMapTangentSpace:Yt&&S.normalMapType===Dh,metalnessMap:Xt,roughnessMap:O,anisotropy:k,anisotropyMap:wt,clearcoat:nt,clearcoatMap:Pt,clearcoatNormalMap:le,clearcoatRoughnessMap:vt,dispersion:ut,iridescence:dt,iridescenceMap:Lt,iridescenceThicknessMap:Zt,sheen:lt,sheenColorMap:Kt,sheenRoughnessMap:zt,specularMap:ae,specularColorMap:te,specularIntensityMap:Wt,transmission:Nt,transmissionMap:q,thicknessMap:xt,gradientMap:at,opaque:S.transparent===!1&&S.blending===qs&&S.alphaToCoverage===!1,alphaMap:ft,alphaTest:It,alphaHash:_t,combine:S.combine,mapUv:Mt&&x(S.map.channel),aoMapUv:Y&&x(S.aoMap.channel),lightMapUv:ce&&x(S.lightMap.channel),bumpMapUv:Gt&&x(S.bumpMap.channel),normalMapUv:Yt&&x(S.normalMap.channel),displacementMapUv:Ht&&x(S.displacementMap.channel),emissiveMapUv:fe&&x(S.emissiveMap.channel),metalnessMapUv:Xt&&x(S.metalnessMap.channel),roughnessMapUv:O&&x(S.roughnessMap.channel),anisotropyMapUv:wt&&x(S.anisotropyMap.channel),clearcoatMapUv:Pt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:le&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:zt&&x(S.sheenRoughnessMap.channel),specularMapUv:ae&&x(S.specularMap.channel),specularColorMapUv:te&&x(S.specularColorMap.channel),specularIntensityMapUv:Wt&&x(S.specularIntensityMap.channel),transmissionMapUv:q&&x(S.transmissionMap.channel),thicknessMapUv:xt&&x(S.thicknessMap.channel),alphaMapUv:ft&&x(S.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Yt||k),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(Mt||ft),fog:!!R,useFog:S.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ht,skinning:P.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:K,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Re,decodeVideoTexture:Mt&&S.map.isVideoTexture===!0&&me.getTransfer(S.map.colorSpace)===Me,decodeVideoTextureEmissive:fe&&S.emissiveMap.isVideoTexture===!0&&me.getTransfer(S.emissiveMap.colorSpace)===Me,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===He,flipSided:S.side===pn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ne&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&S.extensions.multiDraw===!0||mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function d(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)b.push(C),b.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(v(b,S),y(b,S),b.push(s.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let b=p[S.type],C;if(b){let z=ai[b];C=hp.clone(z.uniforms)}else C=S.uniforms;return C}function w(S,b){let C;for(let z=0,P=h.length;z<P;z++){let R=h[z];if(R.cacheKey===b){C=R,++C.usedTimes;break}}return C===void 0&&(C=new vx(s,b,S,r),h.push(C)),C}function M(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:E}}function Mx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function bx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function _f(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Mf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,m,p,x,g){let d=s[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},s[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=p,d.renderOrder=u.renderOrder,d.z=x,d.group=g),t++,d}function a(u,f,m,p,x,g){let d=o(u,f,m,p,x,g);m.transmission>0?n.push(d):m.transparent===!0?i.push(d):e.push(d)}function l(u,f,m,p,x,g){let d=o(u,f,m,p,x,g);m.transmission>0?n.unshift(d):m.transparent===!0?i.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||bx),n.length>1&&n.sort(f||_f),i.length>1&&i.sort(f||_f)}function h(){for(let u=t,f=s.length;u<f;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Sx(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Mf,s.set(n,[o])):i>=r.length?(o=new Mf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ex(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new Ut};break;case"SpotLight":e={position:new V,direction:new V,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new V,halfWidth:new V,halfHeight:new V};break}return s[t.id]=e,e}}}function wx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Tx=0;function Ax(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Rx(s){let t=new Ex,e=wx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let i=new V,r=new Qt,o=new Qt;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,p=0,x=0,g=0,d=0,v=0,y=0,_=0,w=0,M=0,T=0;c.sort(Ax);for(let S=0,b=c.length;S<b;S++){let C=c[S],z=C.color,P=C.intensity,R=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=z.r*P,u+=z.g*P,f+=z.b*P;else if(C.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(C.sh.coefficients[I],P);T++}else if(C.isDirectionalLight){let I=t.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let L=C.shadow,A=e.get(C);A.shadowIntensity=L.intensity,A.shadowBias=L.bias,A.shadowNormalBias=L.normalBias,A.shadowRadius=L.radius,A.shadowMapSize=L.mapSize,n.directionalShadow[m]=A,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=C.shadow.matrix,v++}n.directional[m]=I,m++}else if(C.isSpotLight){let I=t.get(C);I.position.setFromMatrixPosition(C.matrixWorld),I.color.copy(z).multiplyScalar(P),I.distance=R,I.coneCos=Math.cos(C.angle),I.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),I.decay=C.decay,n.spot[x]=I;let L=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,L.updateMatrices(C),C.castShadow&&M++),n.spotLightMatrix[x]=L.matrix,C.castShadow){let A=e.get(C);A.shadowIntensity=L.intensity,A.shadowBias=L.bias,A.shadowNormalBias=L.normalBias,A.shadowRadius=L.radius,A.shadowMapSize=L.mapSize,n.spotShadow[x]=A,n.spotShadowMap[x]=U,_++}x++}else if(C.isRectAreaLight){let I=t.get(C);I.color.copy(z).multiplyScalar(P),I.halfWidth.set(C.width*.5,0,0),I.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=I,g++}else if(C.isPointLight){let I=t.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),I.distance=C.distance,I.decay=C.decay,C.castShadow){let L=C.shadow,A=e.get(C);A.shadowIntensity=L.intensity,A.shadowBias=L.bias,A.shadowNormalBias=L.normalBias,A.shadowRadius=L.radius,A.shadowMapSize=L.mapSize,A.shadowCameraNear=L.camera.near,A.shadowCameraFar=L.camera.far,n.pointShadow[p]=A,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=C.shadow.matrix,y++}n.point[p]=I,p++}else if(C.isHemisphereLight){let I=t.get(C);I.skyColor.copy(C.color).multiplyScalar(P),I.groundColor.copy(C.groundColor).multiplyScalar(P),n.hemi[d]=I,d++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==m||E.pointLength!==p||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==d||E.numDirectionalShadows!==v||E.numPointShadows!==y||E.numSpotShadows!==_||E.numSpotMaps!==w||E.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+w-M,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,E.directionalLength=m,E.pointLength=p,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=d,E.numDirectionalShadows=v,E.numPointShadows=y,E.numSpotShadows=_,E.numSpotMaps=w,E.numLightProbes=T,n.version=Tx++)}function l(c,h){let u=0,f=0,m=0,p=0,x=0,g=h.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){let y=c[d];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(y.isSpotLight){let _=n.spot[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function bf(s){let t=new Rx(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Cx(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new bf(s),t.set(i,[a])):r>=o.length?(a=new bf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Yr=class extends Qn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=N0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ql=class extends Qn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ix=`uniform sampler2D shadow_pass;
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
}`;function Lx(s,t,e){let n=new qr,i=new Rt,r=new Rt,o=new Ae,a=new Yr({depthPacking:Lh}),l=new ql,c={},h=e.maxTextureSize,u={[Yi]:pn,[pn]:Yi,[He]:He},f=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Px,fragmentShader:Ix}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let p=new se;p.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new qt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hf;let d=this.type;this.render=function(M,T,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let S=s.getRenderTarget(),b=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),z=s.state;z.setBlending(Xi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let P=d!==yi&&this.type===yi,R=d===yi&&this.type!==yi;for(let U=0,I=M.length;U<I;U++){let L=M[U],A=L.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;i.copy(A.mapSize);let F=A.getFrameExtents();if(i.multiply(F),r.copy(A.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/F.x),i.x=r.x*F.x,A.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/F.y),i.y=r.y*F.y,A.mapSize.y=r.y)),A.map===null||P===!0||R===!0){let X=this.type!==yi?{minFilter:Dn,magFilter:Dn}:{};A.map!==null&&A.map.dispose(),A.map=new Kn(i.x,i.y,X),A.map.texture.name=L.name+".shadowMap",A.camera.updateProjectionMatrix()}s.setRenderTarget(A.map),s.clear();let W=A.getViewportCount();for(let X=0;X<W;X++){let K=A.getViewport(X);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),z.viewport(o),A.updateMatrices(L,X),n=A.getFrustum(),_(T,E,A.camera,L,this.type)}A.isPointLightShadow!==!0&&this.type===yi&&v(A,E),A.needsUpdate=!1}d=this.type,g.needsUpdate=!1,s.setRenderTarget(S,b,C)};function v(M,T){let E=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Kn(i.x,i.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(T,null,E,f,x,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(T,null,E,m,x,null)}function y(M,T,E,S){let b=null,C=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)b=C;else if(b=E.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let z=b.uuid,P=T.uuid,R=c[z];R===void 0&&(R={},c[z]=R);let U=R[P];U===void 0&&(U=b.clone(),R[P]=U,T.addEventListener("dispose",w)),b=U}if(b.visible=T.visible,b.wireframe=T.wireframe,S===yi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let z=s.properties.get(b);z.light=E}return b}function _(M,T,E,S,b){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===yi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let P=t.update(M),R=M.material;if(Array.isArray(R)){let U=P.groups;for(let I=0,L=U.length;I<L;I++){let A=U[I],F=R[A.materialIndex];if(F&&F.visible){let W=y(M,F,S,b);M.onBeforeShadow(s,M,T,E,P,W,A),s.renderBufferDirect(E,null,P,W,M,A),M.onAfterShadow(s,M,T,E,P,W,A)}}}else if(R.visible){let U=y(M,R,S,b);M.onBeforeShadow(s,M,T,E,P,U,null),s.renderBufferDirect(E,null,P,U,M,null),M.onAfterShadow(s,M,T,E,P,U,null)}}let z=M.children;for(let P=0,R=z.length;P<R;P++)_(z[P],T,E,S,b)}function w(M){M.target.removeEventListener("dispose",w);for(let E in c){let S=c[E],b=M.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var Dx={[Jc]:Kc,[Qc]:nl,[tl]:il,[js]:el,[Kc]:Jc,[nl]:Qc,[il]:tl,[el]:js};function zx(s,t){function e(){let q=!1,xt=new Ae,at=null,ft=new Ae(0,0,0,0);return{setMask:function(It){at!==It&&!q&&(s.colorMask(It,It,It,It),at=It)},setLocked:function(It){q=It},setClear:function(It,_t,ne,Re,De){De===!0&&(It*=Re,_t*=Re,ne*=Re),xt.set(It,_t,ne,Re),ft.equals(xt)===!1&&(s.clearColor(It,_t,ne,Re),ft.copy(xt))},reset:function(){q=!1,at=null,ft.set(-1,0,0,0)}}}function n(){let q=!1,xt=!1,at=null,ft=null,It=null;return{setReversed:function(_t){if(xt!==_t){let ne=t.get("EXT_clip_control");xt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT);let Re=It;It=null,this.setClear(Re)}xt=_t},getReversed:function(){return xt},setTest:function(_t){_t?$(s.DEPTH_TEST):ht(s.DEPTH_TEST)},setMask:function(_t){at!==_t&&!q&&(s.depthMask(_t),at=_t)},setFunc:function(_t){if(xt&&(_t=Dx[_t]),ft!==_t){switch(_t){case Jc:s.depthFunc(s.NEVER);break;case Kc:s.depthFunc(s.ALWAYS);break;case Qc:s.depthFunc(s.LESS);break;case js:s.depthFunc(s.LEQUAL);break;case tl:s.depthFunc(s.EQUAL);break;case el:s.depthFunc(s.GEQUAL);break;case nl:s.depthFunc(s.GREATER);break;case il:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=_t}},setLocked:function(_t){q=_t},setClear:function(_t){It!==_t&&(xt&&(_t=1-_t),s.clearDepth(_t),It=_t)},reset:function(){q=!1,at=null,ft=null,It=null,xt=!1}}}function i(){let q=!1,xt=null,at=null,ft=null,It=null,_t=null,ne=null,Re=null,De=null;return{setTest:function(de){q||(de?$(s.STENCIL_TEST):ht(s.STENCIL_TEST))},setMask:function(de){xt!==de&&!q&&(s.stencilMask(de),xt=de)},setFunc:function(de,gn,xn){(at!==de||ft!==gn||It!==xn)&&(s.stencilFunc(de,gn,xn),at=de,ft=gn,It=xn)},setOp:function(de,gn,xn){(_t!==de||ne!==gn||Re!==xn)&&(s.stencilOp(de,gn,xn),_t=de,ne=gn,Re=xn)},setLocked:function(de){q=de},setClear:function(de){De!==de&&(s.clearStencil(de),De=de)},reset:function(){q=!1,xt=null,at=null,ft=null,It=null,_t=null,ne=null,Re=null,De=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,m=[],p=null,x=!1,g=null,d=null,v=null,y=null,_=null,w=null,M=null,T=new Ut(0,0,0),E=0,S=!1,b=null,C=null,z=null,P=null,R=null,U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,L=0,A=s.getParameter(s.VERSION);A.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(A)[1]),I=L>=1):A.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),I=L>=2);let F=null,W={},X=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),et=new Ae().fromArray(X),H=new Ae().fromArray(K);function Q(q,xt,at,ft){let It=new Uint8Array(4),_t=s.createTexture();s.bindTexture(q,_t),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ne=0;ne<at;ne++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(xt,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,It):s.texImage2D(xt+ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,It);return _t}let Z={};Z[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(s.DEPTH_TEST),o.setFunc(js),Gt(!1),Yt(Eu),$(s.CULL_FACE),Y(Xi);function $(q){h[q]!==!0&&(s.enable(q),h[q]=!0)}function ht(q){h[q]!==!1&&(s.disable(q),h[q]=!1)}function pt(q,xt){return u[q]!==xt?(s.bindFramebuffer(q,xt),u[q]=xt,q===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=xt),q===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=xt),!0):!1}function mt(q,xt){let at=m,ft=!1;if(q){at=f.get(xt),at===void 0&&(at=[],f.set(xt,at));let It=q.textures;if(at.length!==It.length||at[0]!==s.COLOR_ATTACHMENT0){for(let _t=0,ne=It.length;_t<ne;_t++)at[_t]=s.COLOR_ATTACHMENT0+_t;at.length=It.length,ft=!0}}else at[0]!==s.BACK&&(at[0]=s.BACK,ft=!0);ft&&s.drawBuffers(at)}function Mt(q){return p!==q?(s.useProgram(q),p=q,!0):!1}let Dt={[ps]:s.FUNC_ADD,[u0]:s.FUNC_SUBTRACT,[f0]:s.FUNC_REVERSE_SUBTRACT};Dt[d0]=s.MIN,Dt[p0]=s.MAX;let jt={[m0]:s.ZERO,[g0]:s.ONE,[x0]:s.SRC_COLOR,[$c]:s.SRC_ALPHA,[S0]:s.SRC_ALPHA_SATURATE,[M0]:s.DST_COLOR,[y0]:s.DST_ALPHA,[v0]:s.ONE_MINUS_SRC_COLOR,[jc]:s.ONE_MINUS_SRC_ALPHA,[b0]:s.ONE_MINUS_DST_COLOR,[_0]:s.ONE_MINUS_DST_ALPHA,[E0]:s.CONSTANT_COLOR,[w0]:s.ONE_MINUS_CONSTANT_COLOR,[T0]:s.CONSTANT_ALPHA,[A0]:s.ONE_MINUS_CONSTANT_ALPHA};function Y(q,xt,at,ft,It,_t,ne,Re,De,de){if(q===Xi){x===!0&&(ht(s.BLEND),x=!1);return}if(x===!1&&($(s.BLEND),x=!0),q!==h0){if(q!==g||de!==S){if((d!==ps||_!==ps)&&(s.blendEquation(s.FUNC_ADD),d=ps,_=ps),de)switch(q){case qs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ko:s.blendFunc(s.ONE,s.ONE);break;case wu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case qs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ko:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case wu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}v=null,y=null,w=null,M=null,T.set(0,0,0),E=0,g=q,S=de}return}It=It||xt,_t=_t||at,ne=ne||ft,(xt!==d||It!==_)&&(s.blendEquationSeparate(Dt[xt],Dt[It]),d=xt,_=It),(at!==v||ft!==y||_t!==w||ne!==M)&&(s.blendFuncSeparate(jt[at],jt[ft],jt[_t],jt[ne]),v=at,y=ft,w=_t,M=ne),(Re.equals(T)===!1||De!==E)&&(s.blendColor(Re.r,Re.g,Re.b,De),T.copy(Re),E=De),g=q,S=!1}function ce(q,xt){q.side===He?ht(s.CULL_FACE):$(s.CULL_FACE);let at=q.side===pn;xt&&(at=!at),Gt(at),q.blending===qs&&q.transparent===!1?Y(Xi):Y(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let ft=q.stencilWrite;a.setTest(ft),ft&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),fe(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?$(s.SAMPLE_ALPHA_TO_COVERAGE):ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(q){b!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),b=q)}function Yt(q){q!==c0?($(s.CULL_FACE),q!==C&&(q===Eu?s.cullFace(s.BACK):q===l0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ht(s.CULL_FACE),C=q}function Ht(q){q!==z&&(I&&s.lineWidth(q),z=q)}function fe(q,xt,at){q?($(s.POLYGON_OFFSET_FILL),(P!==xt||R!==at)&&(s.polygonOffset(xt,at),P=xt,R=at)):ht(s.POLYGON_OFFSET_FILL)}function Xt(q){q?$(s.SCISSOR_TEST):ht(s.SCISSOR_TEST)}function O(q){q===void 0&&(q=s.TEXTURE0+U-1),F!==q&&(s.activeTexture(q),F=q)}function k(q,xt,at){at===void 0&&(F===null?at=s.TEXTURE0+U-1:at=F);let ft=W[at];ft===void 0&&(ft={type:void 0,texture:void 0},W[at]=ft),(ft.type!==q||ft.texture!==xt)&&(F!==at&&(s.activeTexture(at),F=at),s.bindTexture(q,xt||Z[q]),ft.type=q,ft.texture=xt)}function nt(){let q=W[F];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ut(){try{s.compressedTexImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function dt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function lt(){try{s.texSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Nt(){try{s.texSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function wt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Pt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function le(){try{s.texStorage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function vt(){try{s.texStorage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Lt(){try{s.texImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Zt(){try{s.texImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Kt(q){et.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),et.copy(q))}function zt(q){H.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),H.copy(q))}function ae(q,xt){let at=c.get(xt);at===void 0&&(at=new WeakMap,c.set(xt,at));let ft=at.get(q);ft===void 0&&(ft=s.getUniformBlockIndex(xt,q.name),at.set(q,ft))}function te(q,xt){let ft=c.get(xt).get(q);l.get(xt)!==ft&&(s.uniformBlockBinding(xt,ft,q.__bindingPointIndex),l.set(xt,ft))}function Wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},F=null,W={},u={},f=new WeakMap,m=[],p=null,x=!1,g=null,d=null,v=null,y=null,_=null,w=null,M=null,T=new Ut(0,0,0),E=0,S=!1,b=null,C=null,z=null,P=null,R=null,et.set(0,0,s.canvas.width,s.canvas.height),H.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:ht,bindFramebuffer:pt,drawBuffers:mt,useProgram:Mt,setBlending:Y,setMaterial:ce,setFlipSided:Gt,setCullFace:Yt,setLineWidth:Ht,setPolygonOffset:fe,setScissorTest:Xt,activeTexture:O,bindTexture:k,unbindTexture:nt,compressedTexImage2D:ut,compressedTexImage3D:dt,texImage2D:Lt,texImage3D:Zt,updateUBOMapping:ae,uniformBlockBinding:te,texStorage2D:le,texStorage3D:vt,texSubImage2D:lt,texSubImage3D:Nt,compressedTexSubImage2D:wt,compressedTexSubImage3D:Pt,scissor:Kt,viewport:zt,reset:Wt}}function Sf(s,t,e,n){let i=kx(n);switch(e){case qf:return s*t;case Zf:return s*t;case $f:return s*t*2;case Rh:return s*t/i.components*i.byteLength;case Ch:return s*t/i.components*i.byteLength;case jf:return s*t*2/i.components*i.byteLength;case Ph:return s*t*2/i.components*i.byteLength;case Yf:return s*t*3/i.components*i.byteLength;case jn:return s*t*4/i.components*i.byteLength;case Ih:return s*t*4/i.components*i.byteLength;case Yo:case Zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $o:case jo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case cl:case hl:return Math.max(s,16)*Math.max(t,8)/4;case al:case ll:return Math.max(s,8)*Math.max(t,8)/2;case ul:case fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case vl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case El:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case wl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Al:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Jo:case Rl:case Cl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Jf:case Pl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Il:case Ll:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kx(s){switch(s){case Ei:case Gf:return{byteLength:1,components:1};case Wr:case Wf:case Ms:return{byteLength:2,components:1};case Th:case Ah:return{byteLength:2,components:4};case xs:case wh:case li:return{byteLength:4,components:1};case Xf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Ux(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(O,k){return m?new OffscreenCanvas(O,k):ea("canvas")}function x(O,k,nt){let ut=1,dt=Xt(O);if((dt.width>nt||dt.height>nt)&&(ut=nt/Math.max(dt.width,dt.height)),ut<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let lt=Math.floor(ut*dt.width),Nt=Math.floor(ut*dt.height);u===void 0&&(u=p(lt,Nt));let wt=k?p(lt,Nt):u;return wt.width=lt,wt.height=Nt,wt.getContext("2d").drawImage(O,0,0,lt,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+lt+"x"+Nt+")."),wt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),O;return O}function g(O){return O.generateMipmaps}function d(O){s.generateMipmap(O)}function v(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(O,k,nt,ut,dt=!1){if(O!==null){if(s[O]!==void 0)return s[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let lt=k;if(k===s.RED&&(nt===s.FLOAT&&(lt=s.R32F),nt===s.HALF_FLOAT&&(lt=s.R16F),nt===s.UNSIGNED_BYTE&&(lt=s.R8)),k===s.RED_INTEGER&&(nt===s.UNSIGNED_BYTE&&(lt=s.R8UI),nt===s.UNSIGNED_SHORT&&(lt=s.R16UI),nt===s.UNSIGNED_INT&&(lt=s.R32UI),nt===s.BYTE&&(lt=s.R8I),nt===s.SHORT&&(lt=s.R16I),nt===s.INT&&(lt=s.R32I)),k===s.RG&&(nt===s.FLOAT&&(lt=s.RG32F),nt===s.HALF_FLOAT&&(lt=s.RG16F),nt===s.UNSIGNED_BYTE&&(lt=s.RG8)),k===s.RG_INTEGER&&(nt===s.UNSIGNED_BYTE&&(lt=s.RG8UI),nt===s.UNSIGNED_SHORT&&(lt=s.RG16UI),nt===s.UNSIGNED_INT&&(lt=s.RG32UI),nt===s.BYTE&&(lt=s.RG8I),nt===s.SHORT&&(lt=s.RG16I),nt===s.INT&&(lt=s.RG32I)),k===s.RGB_INTEGER&&(nt===s.UNSIGNED_BYTE&&(lt=s.RGB8UI),nt===s.UNSIGNED_SHORT&&(lt=s.RGB16UI),nt===s.UNSIGNED_INT&&(lt=s.RGB32UI),nt===s.BYTE&&(lt=s.RGB8I),nt===s.SHORT&&(lt=s.RGB16I),nt===s.INT&&(lt=s.RGB32I)),k===s.RGBA_INTEGER&&(nt===s.UNSIGNED_BYTE&&(lt=s.RGBA8UI),nt===s.UNSIGNED_SHORT&&(lt=s.RGBA16UI),nt===s.UNSIGNED_INT&&(lt=s.RGBA32UI),nt===s.BYTE&&(lt=s.RGBA8I),nt===s.SHORT&&(lt=s.RGBA16I),nt===s.INT&&(lt=s.RGBA32I)),k===s.RGB&&nt===s.UNSIGNED_INT_5_9_9_9_REV&&(lt=s.RGB9_E5),k===s.RGBA){let Nt=dt?Ta:me.getTransfer(ut);nt===s.FLOAT&&(lt=s.RGBA32F),nt===s.HALF_FLOAT&&(lt=s.RGBA16F),nt===s.UNSIGNED_BYTE&&(lt=Nt===Me?s.SRGB8_ALPHA8:s.RGBA8),nt===s.UNSIGNED_SHORT_4_4_4_4&&(lt=s.RGBA4),nt===s.UNSIGNED_SHORT_5_5_5_1&&(lt=s.RGB5_A1)}return(lt===s.R16F||lt===s.R32F||lt===s.RG16F||lt===s.RG32F||lt===s.RGBA16F||lt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function _(O,k){let nt;return O?k===null||k===xs||k===Qs?nt=s.DEPTH24_STENCIL8:k===li?nt=s.DEPTH32F_STENCIL8:k===Wr&&(nt=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):k===null||k===xs||k===Qs?nt=s.DEPTH_COMPONENT24:k===li?nt=s.DEPTH_COMPONENT32F:k===Wr&&(nt=s.DEPTH_COMPONENT16),nt}function w(O,k){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==Dn&&O.minFilter!==ci?Math.log2(Math.max(k.width,k.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?k.mipmaps.length:1}function M(O){let k=O.target;k.removeEventListener("dispose",M),E(k),k.isVideoTexture&&h.delete(k)}function T(O){let k=O.target;k.removeEventListener("dispose",T),b(k)}function E(O){let k=n.get(O);if(k.__webglInit===void 0)return;let nt=O.source,ut=f.get(nt);if(ut){let dt=ut[k.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&S(O),Object.keys(ut).length===0&&f.delete(nt)}n.remove(O)}function S(O){let k=n.get(O);s.deleteTexture(k.__webglTexture);let nt=O.source,ut=f.get(nt);delete ut[k.__cacheKey],o.memory.textures--}function b(O){let k=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(k.__webglFramebuffer[ut]))for(let dt=0;dt<k.__webglFramebuffer[ut].length;dt++)s.deleteFramebuffer(k.__webglFramebuffer[ut][dt]);else s.deleteFramebuffer(k.__webglFramebuffer[ut]);k.__webglDepthbuffer&&s.deleteRenderbuffer(k.__webglDepthbuffer[ut])}else{if(Array.isArray(k.__webglFramebuffer))for(let ut=0;ut<k.__webglFramebuffer.length;ut++)s.deleteFramebuffer(k.__webglFramebuffer[ut]);else s.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&s.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&s.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let ut=0;ut<k.__webglColorRenderbuffer.length;ut++)k.__webglColorRenderbuffer[ut]&&s.deleteRenderbuffer(k.__webglColorRenderbuffer[ut]);k.__webglDepthRenderbuffer&&s.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let nt=O.textures;for(let ut=0,dt=nt.length;ut<dt;ut++){let lt=n.get(nt[ut]);lt.__webglTexture&&(s.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(nt[ut])}n.remove(O)}let C=0;function z(){C=0}function P(){let O=C;return O>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+i.maxTextures),C+=1,O}function R(O){let k=[];return k.push(O.wrapS),k.push(O.wrapT),k.push(O.wrapR||0),k.push(O.magFilter),k.push(O.minFilter),k.push(O.anisotropy),k.push(O.internalFormat),k.push(O.format),k.push(O.type),k.push(O.generateMipmaps),k.push(O.premultiplyAlpha),k.push(O.flipY),k.push(O.unpackAlignment),k.push(O.colorSpace),k.join()}function U(O,k){let nt=n.get(O);if(O.isVideoTexture&&Ht(O),O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){let ut=O.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(nt,O,k);return}}e.bindTexture(s.TEXTURE_2D,nt.__webglTexture,s.TEXTURE0+k)}function I(O,k){let nt=n.get(O);if(O.version>0&&nt.__version!==O.version){H(nt,O,k);return}e.bindTexture(s.TEXTURE_2D_ARRAY,nt.__webglTexture,s.TEXTURE0+k)}function L(O,k){let nt=n.get(O);if(O.version>0&&nt.__version!==O.version){H(nt,O,k);return}e.bindTexture(s.TEXTURE_3D,nt.__webglTexture,s.TEXTURE0+k)}function A(O,k){let nt=n.get(O);if(O.version>0&&nt.__version!==O.version){Q(nt,O,k);return}e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture,s.TEXTURE0+k)}let F={[Jn]:s.REPEAT,[_i]:s.CLAMP_TO_EDGE,[ol]:s.MIRRORED_REPEAT},W={[Dn]:s.NEAREST,[U0]:s.NEAREST_MIPMAP_NEAREST,[xo]:s.NEAREST_MIPMAP_LINEAR,[ci]:s.LINEAR,[pc]:s.LINEAR_MIPMAP_NEAREST,[Mi]:s.LINEAR_MIPMAP_LINEAR},X={[O0]:s.NEVER,[X0]:s.ALWAYS,[B0]:s.LESS,[Kf]:s.LEQUAL,[H0]:s.EQUAL,[W0]:s.GEQUAL,[V0]:s.GREATER,[G0]:s.NOTEQUAL};function K(O,k){if(k.type===li&&t.has("OES_texture_float_linear")===!1&&(k.magFilter===ci||k.magFilter===pc||k.magFilter===xo||k.magFilter===Mi||k.minFilter===ci||k.minFilter===pc||k.minFilter===xo||k.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(O,s.TEXTURE_WRAP_S,F[k.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,F[k.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,F[k.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,W[k.magFilter]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,W[k.minFilter]),k.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,X[k.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===Dn||k.minFilter!==xo&&k.minFilter!==Mi||k.type===li&&t.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||n.get(k).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(O,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,i.getMaxAnisotropy())),n.get(k).__currentAnisotropy=k.anisotropy}}}function et(O,k){let nt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,k.addEventListener("dispose",M));let ut=k.source,dt=f.get(ut);dt===void 0&&(dt={},f.set(ut,dt));let lt=R(k);if(lt!==O.__cacheKey){dt[lt]===void 0&&(dt[lt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),dt[lt].usedTimes++;let Nt=dt[O.__cacheKey];Nt!==void 0&&(dt[O.__cacheKey].usedTimes--,Nt.usedTimes===0&&S(k)),O.__cacheKey=lt,O.__webglTexture=dt[lt].texture}return nt}function H(O,k,nt){let ut=s.TEXTURE_2D;(k.isDataArrayTexture||k.isCompressedArrayTexture)&&(ut=s.TEXTURE_2D_ARRAY),k.isData3DTexture&&(ut=s.TEXTURE_3D);let dt=et(O,k),lt=k.source;e.bindTexture(ut,O.__webglTexture,s.TEXTURE0+nt);let Nt=n.get(lt);if(lt.version!==Nt.__version||dt===!0){e.activeTexture(s.TEXTURE0+nt);let wt=me.getPrimaries(me.workingColorSpace),Pt=k.colorSpace===Wi?null:me.getPrimaries(k.colorSpace),le=k.colorSpace===Wi||wt===Pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,k.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,k.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let vt=x(k.image,!1,i.maxTextureSize);vt=fe(k,vt);let Lt=r.convert(k.format,k.colorSpace),Zt=r.convert(k.type),Kt=y(k.internalFormat,Lt,Zt,k.colorSpace,k.isVideoTexture);K(ut,k);let zt,ae=k.mipmaps,te=k.isVideoTexture!==!0,Wt=Nt.__version===void 0||dt===!0,q=lt.dataReady,xt=w(k,vt);if(k.isDepthTexture)Kt=_(k.format===tr,k.type),Wt&&(te?e.texStorage2D(s.TEXTURE_2D,1,Kt,vt.width,vt.height):e.texImage2D(s.TEXTURE_2D,0,Kt,vt.width,vt.height,0,Lt,Zt,null));else if(k.isDataTexture)if(ae.length>0){te&&Wt&&e.texStorage2D(s.TEXTURE_2D,xt,Kt,ae[0].width,ae[0].height);for(let at=0,ft=ae.length;at<ft;at++)zt=ae[at],te?q&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,zt.width,zt.height,Lt,Zt,zt.data):e.texImage2D(s.TEXTURE_2D,at,Kt,zt.width,zt.height,0,Lt,Zt,zt.data);k.generateMipmaps=!1}else te?(Wt&&e.texStorage2D(s.TEXTURE_2D,xt,Kt,vt.width,vt.height),q&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt.width,vt.height,Lt,Zt,vt.data)):e.texImage2D(s.TEXTURE_2D,0,Kt,vt.width,vt.height,0,Lt,Zt,vt.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){te&&Wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,Kt,ae[0].width,ae[0].height,vt.depth);for(let at=0,ft=ae.length;at<ft;at++)if(zt=ae[at],k.format!==jn)if(Lt!==null)if(te){if(q)if(k.layerUpdates.size>0){let It=Sf(zt.width,zt.height,k.format,k.type);for(let _t of k.layerUpdates){let ne=zt.data.subarray(_t*It/zt.data.BYTES_PER_ELEMENT,(_t+1)*It/zt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,_t,zt.width,zt.height,1,Lt,ne)}k.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,zt.width,zt.height,vt.depth,Lt,zt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,Kt,zt.width,zt.height,vt.depth,0,zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?q&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,zt.width,zt.height,vt.depth,Lt,Zt,zt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,Kt,zt.width,zt.height,vt.depth,0,Lt,Zt,zt.data)}else{te&&Wt&&e.texStorage2D(s.TEXTURE_2D,xt,Kt,ae[0].width,ae[0].height);for(let at=0,ft=ae.length;at<ft;at++)zt=ae[at],k.format!==jn?Lt!==null?te?q&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,zt.width,zt.height,Lt,zt.data):e.compressedTexImage2D(s.TEXTURE_2D,at,Kt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?q&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,zt.width,zt.height,Lt,Zt,zt.data):e.texImage2D(s.TEXTURE_2D,at,Kt,zt.width,zt.height,0,Lt,Zt,zt.data)}else if(k.isDataArrayTexture)if(te){if(Wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,Kt,vt.width,vt.height,vt.depth),q)if(k.layerUpdates.size>0){let at=Sf(vt.width,vt.height,k.format,k.type);for(let ft of k.layerUpdates){let It=vt.data.subarray(ft*at/vt.data.BYTES_PER_ELEMENT,(ft+1)*at/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ft,vt.width,vt.height,1,Lt,Zt,It)}k.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Lt,Zt,vt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Kt,vt.width,vt.height,vt.depth,0,Lt,Zt,vt.data);else if(k.isData3DTexture)te?(Wt&&e.texStorage3D(s.TEXTURE_3D,xt,Kt,vt.width,vt.height,vt.depth),q&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Lt,Zt,vt.data)):e.texImage3D(s.TEXTURE_3D,0,Kt,vt.width,vt.height,vt.depth,0,Lt,Zt,vt.data);else if(k.isFramebufferTexture){if(Wt)if(te)e.texStorage2D(s.TEXTURE_2D,xt,Kt,vt.width,vt.height);else{let at=vt.width,ft=vt.height;for(let It=0;It<xt;It++)e.texImage2D(s.TEXTURE_2D,It,Kt,at,ft,0,Lt,Zt,null),at>>=1,ft>>=1}}else if(ae.length>0){if(te&&Wt){let at=Xt(ae[0]);e.texStorage2D(s.TEXTURE_2D,xt,Kt,at.width,at.height)}for(let at=0,ft=ae.length;at<ft;at++)zt=ae[at],te?q&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,Lt,Zt,zt):e.texImage2D(s.TEXTURE_2D,at,Kt,Lt,Zt,zt);k.generateMipmaps=!1}else if(te){if(Wt){let at=Xt(vt);e.texStorage2D(s.TEXTURE_2D,xt,Kt,at.width,at.height)}q&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Lt,Zt,vt)}else e.texImage2D(s.TEXTURE_2D,0,Kt,Lt,Zt,vt);g(k)&&d(ut),Nt.__version=lt.version,k.onUpdate&&k.onUpdate(k)}O.__version=k.version}function Q(O,k,nt){if(k.image.length!==6)return;let ut=et(O,k),dt=k.source;e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+nt);let lt=n.get(dt);if(dt.version!==lt.__version||ut===!0){e.activeTexture(s.TEXTURE0+nt);let Nt=me.getPrimaries(me.workingColorSpace),wt=k.colorSpace===Wi?null:me.getPrimaries(k.colorSpace),Pt=k.colorSpace===Wi||Nt===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,k.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,k.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let le=k.isCompressedTexture||k.image[0].isCompressedTexture,vt=k.image[0]&&k.image[0].isDataTexture,Lt=[];for(let ft=0;ft<6;ft++)!le&&!vt?Lt[ft]=x(k.image[ft],!0,i.maxCubemapSize):Lt[ft]=vt?k.image[ft].image:k.image[ft],Lt[ft]=fe(k,Lt[ft]);let Zt=Lt[0],Kt=r.convert(k.format,k.colorSpace),zt=r.convert(k.type),ae=y(k.internalFormat,Kt,zt,k.colorSpace),te=k.isVideoTexture!==!0,Wt=lt.__version===void 0||ut===!0,q=dt.dataReady,xt=w(k,Zt);K(s.TEXTURE_CUBE_MAP,k);let at;if(le){te&&Wt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,xt,ae,Zt.width,Zt.height);for(let ft=0;ft<6;ft++){at=Lt[ft].mipmaps;for(let It=0;It<at.length;It++){let _t=at[It];k.format!==jn?Kt!==null?te?q&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It,0,0,_t.width,_t.height,Kt,_t.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It,ae,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It,0,0,_t.width,_t.height,Kt,zt,_t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It,ae,_t.width,_t.height,0,Kt,zt,_t.data)}}}else{if(at=k.mipmaps,te&&Wt){at.length>0&&xt++;let ft=Xt(Lt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,xt,ae,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(vt){te?q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Lt[ft].width,Lt[ft].height,Kt,zt,Lt[ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ae,Lt[ft].width,Lt[ft].height,0,Kt,zt,Lt[ft].data);for(let It=0;It<at.length;It++){let ne=at[It].image[ft].image;te?q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It+1,0,0,ne.width,ne.height,Kt,zt,ne.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It+1,ae,ne.width,ne.height,0,Kt,zt,ne.data)}}else{te?q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Kt,zt,Lt[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ae,Kt,zt,Lt[ft]);for(let It=0;It<at.length;It++){let _t=at[It];te?q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It+1,0,0,Kt,zt,_t.image[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It+1,ae,Kt,zt,_t.image[ft])}}}g(k)&&d(s.TEXTURE_CUBE_MAP),lt.__version=dt.version,k.onUpdate&&k.onUpdate(k)}O.__version=k.version}function Z(O,k,nt,ut,dt,lt){let Nt=r.convert(nt.format,nt.colorSpace),wt=r.convert(nt.type),Pt=y(nt.internalFormat,Nt,wt,nt.colorSpace),le=n.get(k),vt=n.get(nt);if(vt.__renderTarget=k,!le.__hasExternalTextures){let Lt=Math.max(1,k.width>>lt),Zt=Math.max(1,k.height>>lt);dt===s.TEXTURE_3D||dt===s.TEXTURE_2D_ARRAY?e.texImage3D(dt,lt,Pt,Lt,Zt,k.depth,0,Nt,wt,null):e.texImage2D(dt,lt,Pt,Lt,Zt,0,Nt,wt,null)}e.bindFramebuffer(s.FRAMEBUFFER,O),Yt(k)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,dt,vt.__webglTexture,0,Gt(k)):(dt===s.TEXTURE_2D||dt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ut,dt,vt.__webglTexture,lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function $(O,k,nt){if(s.bindRenderbuffer(s.RENDERBUFFER,O),k.depthBuffer){let ut=k.depthTexture,dt=ut&&ut.isDepthTexture?ut.type:null,lt=_(k.stencilBuffer,dt),Nt=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=Gt(k);Yt(k)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt,lt,k.width,k.height):nt?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt,lt,k.width,k.height):s.renderbufferStorage(s.RENDERBUFFER,lt,k.width,k.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Nt,s.RENDERBUFFER,O)}else{let ut=k.textures;for(let dt=0;dt<ut.length;dt++){let lt=ut[dt],Nt=r.convert(lt.format,lt.colorSpace),wt=r.convert(lt.type),Pt=y(lt.internalFormat,Nt,wt,lt.colorSpace),le=Gt(k);nt&&Yt(k)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,le,Pt,k.width,k.height):Yt(k)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le,Pt,k.width,k.height):s.renderbufferStorage(s.RENDERBUFFER,Pt,k.width,k.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ht(O,k){if(k&&k.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,O),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ut=n.get(k.depthTexture);ut.__renderTarget=k,(!ut.__webglTexture||k.depthTexture.image.width!==k.width||k.depthTexture.image.height!==k.height)&&(k.depthTexture.image.width=k.width,k.depthTexture.image.height=k.height,k.depthTexture.needsUpdate=!0),U(k.depthTexture,0);let dt=ut.__webglTexture,lt=Gt(k);if(k.depthTexture.format===Ys)Yt(k)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,dt,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,dt,0);else if(k.depthTexture.format===tr)Yt(k)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,dt,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function pt(O){let k=n.get(O),nt=O.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==O.depthTexture){let ut=O.depthTexture;if(k.__depthDisposeCallback&&k.__depthDisposeCallback(),ut){let dt=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,ut.removeEventListener("dispose",dt)};ut.addEventListener("dispose",dt),k.__depthDisposeCallback=dt}k.__boundDepthTexture=ut}if(O.depthTexture&&!k.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");ht(k.__webglFramebuffer,O)}else if(nt){k.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(s.FRAMEBUFFER,k.__webglFramebuffer[ut]),k.__webglDepthbuffer[ut]===void 0)k.__webglDepthbuffer[ut]=s.createRenderbuffer(),$(k.__webglDepthbuffer[ut],O,!1);else{let dt=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=k.__webglDepthbuffer[ut];s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=s.createRenderbuffer(),$(k.__webglDepthbuffer,O,!1);else{let ut=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=k.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(O,k,nt){let ut=n.get(O);k!==void 0&&Z(ut.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),nt!==void 0&&pt(O)}function Mt(O){let k=O.texture,nt=n.get(O),ut=n.get(k);O.addEventListener("dispose",T);let dt=O.textures,lt=O.isWebGLCubeRenderTarget===!0,Nt=dt.length>1;if(Nt||(ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture()),ut.__version=k.version,o.memory.textures++),lt){nt.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(k.mipmaps&&k.mipmaps.length>0){nt.__webglFramebuffer[wt]=[];for(let Pt=0;Pt<k.mipmaps.length;Pt++)nt.__webglFramebuffer[wt][Pt]=s.createFramebuffer()}else nt.__webglFramebuffer[wt]=s.createFramebuffer()}else{if(k.mipmaps&&k.mipmaps.length>0){nt.__webglFramebuffer=[];for(let wt=0;wt<k.mipmaps.length;wt++)nt.__webglFramebuffer[wt]=s.createFramebuffer()}else nt.__webglFramebuffer=s.createFramebuffer();if(Nt)for(let wt=0,Pt=dt.length;wt<Pt;wt++){let le=n.get(dt[wt]);le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture(),o.memory.textures++)}if(O.samples>0&&Yt(O)===!1){nt.__webglMultisampledFramebuffer=s.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let wt=0;wt<dt.length;wt++){let Pt=dt[wt];nt.__webglColorRenderbuffer[wt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,nt.__webglColorRenderbuffer[wt]);let le=r.convert(Pt.format,Pt.colorSpace),vt=r.convert(Pt.type),Lt=y(Pt.internalFormat,le,vt,Pt.colorSpace,O.isXRRenderTarget===!0),Zt=Gt(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt,Lt,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,nt.__webglColorRenderbuffer[wt])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&(nt.__webglDepthRenderbuffer=s.createRenderbuffer(),$(nt.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(lt){e.bindTexture(s.TEXTURE_CUBE_MAP,ut.__webglTexture),K(s.TEXTURE_CUBE_MAP,k);for(let wt=0;wt<6;wt++)if(k.mipmaps&&k.mipmaps.length>0)for(let Pt=0;Pt<k.mipmaps.length;Pt++)Z(nt.__webglFramebuffer[wt][Pt],O,k,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Pt);else Z(nt.__webglFramebuffer[wt],O,k,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);g(k)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let wt=0,Pt=dt.length;wt<Pt;wt++){let le=dt[wt],vt=n.get(le);e.bindTexture(s.TEXTURE_2D,vt.__webglTexture),K(s.TEXTURE_2D,le),Z(nt.__webglFramebuffer,O,le,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,0),g(le)&&d(s.TEXTURE_2D)}e.unbindTexture()}else{let wt=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(wt=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(wt,ut.__webglTexture),K(wt,k),k.mipmaps&&k.mipmaps.length>0)for(let Pt=0;Pt<k.mipmaps.length;Pt++)Z(nt.__webglFramebuffer[Pt],O,k,s.COLOR_ATTACHMENT0,wt,Pt);else Z(nt.__webglFramebuffer,O,k,s.COLOR_ATTACHMENT0,wt,0);g(k)&&d(wt),e.unbindTexture()}O.depthBuffer&&pt(O)}function Dt(O){let k=O.textures;for(let nt=0,ut=k.length;nt<ut;nt++){let dt=k[nt];if(g(dt)){let lt=v(O),Nt=n.get(dt).__webglTexture;e.bindTexture(lt,Nt),d(lt),e.unbindTexture()}}}let jt=[],Y=[];function ce(O){if(O.samples>0){if(Yt(O)===!1){let k=O.textures,nt=O.width,ut=O.height,dt=s.COLOR_BUFFER_BIT,lt=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Nt=n.get(O),wt=k.length>1;if(wt)for(let Pt=0;Pt<k.length;Pt++)e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Pt=0;Pt<k.length;Pt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(dt|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(dt|=s.STENCIL_BUFFER_BIT)),wt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Nt.__webglColorRenderbuffer[Pt]);let le=n.get(k[Pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,le,0)}s.blitFramebuffer(0,0,nt,ut,0,0,nt,ut,dt,s.NEAREST),l===!0&&(jt.length=0,Y.length=0,jt.push(s.COLOR_ATTACHMENT0+Pt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(jt.push(lt),Y.push(lt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Y)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,jt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),wt)for(let Pt=0;Pt<k.length;Pt++){e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,Nt.__webglColorRenderbuffer[Pt]);let le=n.get(k[Pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,le,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let k=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[k])}}}function Gt(O){return Math.min(i.maxSamples,O.samples)}function Yt(O){let k=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function Ht(O){let k=o.render.frame;h.get(O)!==k&&(h.set(O,k),O.update())}function fe(O,k){let nt=O.colorSpace,ut=O.format,dt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||nt!==lr&&nt!==Wi&&(me.getTransfer(nt)===Me?(ut!==jn||dt!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),k}function Xt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=z,this.setTexture2D=U,this.setTexture2DArray=I,this.setTexture3D=L,this.setTextureCube=A,this.rebindTextures=mt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=Yt}function Nx(s,t){function e(n,i=Wi){let r,o=me.getTransfer(i);if(n===Ei)return s.UNSIGNED_BYTE;if(n===Th)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ah)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Xf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Gf)return s.BYTE;if(n===Wf)return s.SHORT;if(n===Wr)return s.UNSIGNED_SHORT;if(n===wh)return s.INT;if(n===xs)return s.UNSIGNED_INT;if(n===li)return s.FLOAT;if(n===Ms)return s.HALF_FLOAT;if(n===qf)return s.ALPHA;if(n===Yf)return s.RGB;if(n===jn)return s.RGBA;if(n===Zf)return s.LUMINANCE;if(n===$f)return s.LUMINANCE_ALPHA;if(n===Ys)return s.DEPTH_COMPONENT;if(n===tr)return s.DEPTH_STENCIL;if(n===Rh)return s.RED;if(n===Ch)return s.RED_INTEGER;if(n===jf)return s.RG;if(n===Ph)return s.RG_INTEGER;if(n===Ih)return s.RGBA_INTEGER;if(n===Yo||n===Zo||n===$o||n===jo)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===cl||n===ll||n===hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===fl||n===dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===fl)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pl||n===ml||n===gl||n===xl||n===vl||n===yl||n===_l||n===Ml||n===bl||n===Sl||n===El||n===wl||n===Tl||n===Al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Al)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jo||n===Rl||n===Cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jo)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jf||n===Pl||n===Il||n===Ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Yl=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ie=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fx={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),d=this._getHandJoint(c,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,p=.005;c.inputState.pinching&&f>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bx=`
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

}`,Zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new An,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new On({vertexShader:Ox,fragmentShader:Bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$l=class extends Zi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,p=null,x=new Zl,g=e.getContextAttributes(),d=null,v=null,y=[],_=[],w=new Rt,M=null,T=new _n;T.viewport=new Ae;let E=new _n;E.viewport=new Ae;let S=[T,E],b=new Yl,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Q=y[H];return Q===void 0&&(Q=new Hr,y[H]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(H){let Q=y[H];return Q===void 0&&(Q=new Hr,y[H]=Q),Q.getGripSpace()},this.getHand=function(H){let Q=y[H];return Q===void 0&&(Q=new Hr,y[H]=Q),Q.getHandSpace()};function P(H){let Q=_.indexOf(H.inputSource);if(Q===-1)return;let Z=y[Q];Z!==void 0&&(Z.update(H.inputSource,H.frame,c||o),Z.dispatchEvent({type:H.type,data:H.inputSource}))}function R(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",R),i.removeEventListener("inputsourceschange",U);for(let H=0;H<y.length;H++){let Q=_[H];Q!==null&&(_[H]=null,y[H].disconnect(Q))}C=null,z=null,x.reset(),t.setRenderTarget(d),m=null,f=null,u=null,i=null,v=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(d=t.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",R),i.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(w),i.renderState.layers===void 0){let Q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,e,Q),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Kn(m.framebufferWidth,m.framebufferHeight,{format:jn,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Q=null,Z=null,$=null;g.depth&&($=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=g.stencil?tr:Ys,Z=g.stencil?Qs:xs);let ht={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(ht),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Kn(f.textureWidth,f.textureHeight,{format:jn,type:Ei,depthTexture:new ca(f.textureWidth,f.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),et.setContext(i),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function U(H){for(let Q=0;Q<H.removed.length;Q++){let Z=H.removed[Q],$=_.indexOf(Z);$>=0&&(_[$]=null,y[$].disconnect(Z))}for(let Q=0;Q<H.added.length;Q++){let Z=H.added[Q],$=_.indexOf(Z);if($===-1){for(let pt=0;pt<y.length;pt++)if(pt>=_.length){_.push(Z),$=pt;break}else if(_[pt]===null){_[pt]=Z,$=pt;break}if($===-1)break}let ht=y[$];ht&&ht.connect(Z)}}let I=new V,L=new V;function A(H,Q,Z){I.setFromMatrixPosition(Q.matrixWorld),L.setFromMatrixPosition(Z.matrixWorld);let $=I.distanceTo(L),ht=Q.projectionMatrix.elements,pt=Z.projectionMatrix.elements,mt=ht[14]/(ht[10]-1),Mt=ht[14]/(ht[10]+1),Dt=(ht[9]+1)/ht[5],jt=(ht[9]-1)/ht[5],Y=(ht[8]-1)/ht[0],ce=(pt[8]+1)/pt[0],Gt=mt*Y,Yt=mt*ce,Ht=$/(-Y+ce),fe=Ht*-Y;if(Q.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(fe),H.translateZ(Ht),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),ht[10]===-1)H.projectionMatrix.copy(Q.projectionMatrix),H.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Xt=mt+Ht,O=Mt+Ht,k=Gt-fe,nt=Yt+($-fe),ut=Dt*Mt/O*Xt,dt=jt*Mt/O*Xt;H.projectionMatrix.makePerspective(k,nt,ut,dt,Xt,O),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function F(H,Q){Q===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Q.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let Q=H.near,Z=H.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(Z=x.depthFar)),b.near=E.near=T.near=Q,b.far=E.far=T.far=Z,(C!==b.near||z!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,z=b.far),T.layers.mask=H.layers.mask|2,E.layers.mask=H.layers.mask|4,b.layers.mask=T.layers.mask|E.layers.mask;let $=H.parent,ht=b.cameras;F(b,$);for(let pt=0;pt<ht.length;pt++)F(ht[pt],$);ht.length===2?A(b,T,E):b.projectionMatrix.copy(T.projectionMatrix),W(H,b,$)};function W(H,Q,Z){Z===null?H.matrix.copy(Q.matrixWorld):(H.matrix.copy(Z.matrixWorld),H.matrix.invert(),H.matrix.multiply(Q.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Q.projectionMatrix),H.projectionMatrixInverse.copy(Q.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=zl*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let X=null;function K(H,Q){if(h=Q.getViewerPose(c||o),p=Q,h!==null){let Z=h.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let $=!1;Z.length!==b.cameras.length&&(b.cameras.length=0,$=!0);for(let pt=0;pt<Z.length;pt++){let mt=Z[pt],Mt=null;if(m!==null)Mt=m.getViewport(mt);else{let jt=u.getViewSubImage(f,mt);Mt=jt.viewport,pt===0&&(t.setRenderTargetTextures(v,jt.colorTexture,f.ignoreDepthValues?void 0:jt.depthStencilTexture),t.setRenderTarget(v))}let Dt=S[pt];Dt===void 0&&(Dt=new _n,Dt.layers.enable(pt),Dt.viewport=new Ae,S[pt]=Dt),Dt.matrix.fromArray(mt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(mt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),pt===0&&(b.matrix.copy(Dt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),$===!0&&b.cameras.push(Dt)}let ht=i.enabledFeatures;if(ht&&ht.includes("depth-sensing")){let pt=u.getDepthInformation(Z[0]);pt&&pt.isValid&&pt.texture&&x.init(t,pt,i.renderState)}}for(let Z=0;Z<y.length;Z++){let $=_[Z],ht=y[Z];$!==null&&ht!==void 0&&ht.update($,Q,c||o)}X&&X(H,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}let et=new id;et.setAnimationLoop(K),this.setAnimationLoop=function(H){X=H},this.dispose=function(){}}},fs=new Ge,Hx=new Qt;function Vx(s,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,nd(s)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function i(g,d,v,y,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&m(g,d,_)):d.isMeshMatcapMaterial?(r(g,d),p(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),x(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,v,y):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===pn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===pn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let v=t.get(d),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,fs.copy(_),fs.x*=-1,fs.y*=-1,fs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),g.envMapRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(fs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,v,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*v,g.scale.value=y*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function m(g,d,v){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===pn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){let v=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Gx(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=i[v.id];_===void 0&&(p(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",g));let w=y.program;n.updateUBOMapping(v,w);let M=t.render.frame;r[v.id]!==M&&(f(v),r[v.id]=M)}function h(v){let y=u();v.__bindingPointIndex=y;let _=s.createBuffer(),w=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,w,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=i[v.id],_=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let M=0,T=_.length;M<T;M++){let E=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,b=E.length;S<b;S++){let C=E[S];if(m(C,M,S,w)===!0){let z=C.__offset,P=Array.isArray(C.value)?C.value:[C.value],R=0;for(let U=0;U<P.length;U++){let I=P[U],L=x(I);typeof I=="number"||typeof I=="boolean"?(C.__data[0]=I,s.bufferSubData(s.UNIFORM_BUFFER,z+R,C.__data)):I.isMatrix3?(C.__data[0]=I.elements[0],C.__data[1]=I.elements[1],C.__data[2]=I.elements[2],C.__data[3]=0,C.__data[4]=I.elements[3],C.__data[5]=I.elements[4],C.__data[6]=I.elements[5],C.__data[7]=0,C.__data[8]=I.elements[6],C.__data[9]=I.elements[7],C.__data[10]=I.elements[8],C.__data[11]=0):(I.toArray(C.__data,R),R+=L.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(v,y,_,w){let M=v.value,T=y+"_"+_;if(w[T]===void 0)return typeof M=="number"||typeof M=="boolean"?w[T]=M:w[T]=M.clone(),!0;{let E=w[T];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return w[T]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function p(v){let y=v.uniforms,_=0,w=16;for(let T=0,E=y.length;T<E;T++){let S=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,C=S.length;b<C;b++){let z=S[b],P=Array.isArray(z.value)?z.value:[z.value];for(let R=0,U=P.length;R<U;R++){let I=P[R],L=x(I),A=_%w,F=A%L.boundary,W=A+F;_+=F,W!==0&&w-W<L.storage&&(_+=w-W),z.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=L.storage}}}let M=_%w;return M>0&&(_+=w-M),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function d(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:d}}var la=class{constructor(t={}){let{canvas:e=Y0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,d=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this.toneMapping=qi,this.toneMappingExposure=1;let _=this,w=!1,M=0,T=0,E=null,S=-1,b=null,C=new Ae,z=new Ae,P=null,R=new Ut(0),U=0,I=e.width,L=e.height,A=1,F=null,W=null,X=new Ae(0,0,I,L),K=new Ae(0,0,I,L),et=!1,H=new qr,Q=!1,Z=!1,$=new Qt,ht=new Qt,pt=new V,mt=new Ae,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function jt(){return E===null?A:1}let Y=n;function ce(N,j){return e.getContext(N,j)}try{let N={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Mh}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",_t,!1),Y===null){let j="webgl2";if(Y=ce(j,N),Y===null)throw ce(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Gt,Yt,Ht,fe,Xt,O,k,nt,ut,dt,lt,Nt,wt,Pt,le,vt,Lt,Zt,Kt,zt,ae,te,Wt,q;function xt(){Gt=new rg(Y),Gt.init(),te=new Nx(Y,Gt),Yt=new Q1(Y,Gt,t,te),Ht=new zx(Y,Gt),Yt.reverseDepthBuffer&&f&&Ht.buffers.depth.setReversed(!0),fe=new cg(Y),Xt=new Mx,O=new Ux(Y,Gt,Ht,Xt,Yt,te,fe),k=new eg(_),nt=new sg(_),ut=new mp(Y),Wt=new J1(Y,ut),dt=new og(Y,ut,fe,Wt),lt=new hg(Y,dt,ut,fe),Kt=new lg(Y,Yt,O),vt=new tg(Xt),Nt=new _x(_,k,nt,Gt,Yt,Wt,vt),wt=new Vx(_,Xt),Pt=new Sx,le=new Cx(Gt),Zt=new j1(_,k,nt,Ht,lt,m,l),Lt=new Lx(_,lt,Yt),q=new Gx(Y,fe,Yt,Ht),zt=new K1(Y,Gt,fe),ae=new ag(Y,Gt,fe),fe.programs=Nt.programs,_.capabilities=Yt,_.extensions=Gt,_.properties=Xt,_.renderLists=Pt,_.shadowMap=Lt,_.state=Ht,_.info=fe}xt();let at=new $l(_,Y);this.xr=at,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let N=Gt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Gt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(N){N!==void 0&&(A=N,this.setSize(I,L,!1))},this.getSize=function(N){return N.set(I,L)},this.setSize=function(N,j,rt=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=N,L=j,e.width=Math.floor(N*A),e.height=Math.floor(j*A),rt===!0&&(e.style.width=N+"px",e.style.height=j+"px"),this.setViewport(0,0,N,j)},this.getDrawingBufferSize=function(N){return N.set(I*A,L*A).floor()},this.setDrawingBufferSize=function(N,j,rt){I=N,L=j,A=rt,e.width=Math.floor(N*rt),e.height=Math.floor(j*rt),this.setViewport(0,0,N,j)},this.getCurrentViewport=function(N){return N.copy(C)},this.getViewport=function(N){return N.copy(X)},this.setViewport=function(N,j,rt,it){N.isVector4?X.set(N.x,N.y,N.z,N.w):X.set(N,j,rt,it),Ht.viewport(C.copy(X).multiplyScalar(A).round())},this.getScissor=function(N){return N.copy(K)},this.setScissor=function(N,j,rt,it){N.isVector4?K.set(N.x,N.y,N.z,N.w):K.set(N,j,rt,it),Ht.scissor(z.copy(K).multiplyScalar(A).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(N){Ht.setScissorTest(et=N)},this.setOpaqueSort=function(N){F=N},this.setTransparentSort=function(N){W=N},this.getClearColor=function(N){return N.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor.apply(Zt,arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha.apply(Zt,arguments)},this.clear=function(N=!0,j=!0,rt=!0){let it=0;if(N){let J=!1;if(E!==null){let yt=E.texture.format;J=yt===Ih||yt===Ph||yt===Ch}if(J){let yt=E.texture.type,Ct=yt===Ei||yt===xs||yt===Wr||yt===Qs||yt===Th||yt===Ah,Bt=Zt.getClearColor(),Ot=Zt.getClearAlpha(),$t=Bt.r,ee=Bt.g,Ft=Bt.b;Ct?(p[0]=$t,p[1]=ee,p[2]=Ft,p[3]=Ot,Y.clearBufferuiv(Y.COLOR,0,p)):(x[0]=$t,x[1]=ee,x[2]=Ft,x[3]=Ot,Y.clearBufferiv(Y.COLOR,0,x))}else it|=Y.COLOR_BUFFER_BIT}j&&(it|=Y.DEPTH_BUFFER_BIT),rt&&(it|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Pt.dispose(),le.dispose(),Xt.dispose(),k.dispose(),nt.dispose(),lt.dispose(),Wt.dispose(),q.dispose(),Nt.dispose(),at.dispose(),at.removeEventListener("sessionstart",fi),at.removeEventListener("sessionend",wr),wn.stop()};function ft(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let N=fe.autoReset,j=Lt.enabled,rt=Lt.autoUpdate,it=Lt.needsUpdate,J=Lt.type;xt(),fe.autoReset=N,Lt.enabled=j,Lt.autoUpdate=rt,Lt.needsUpdate=it,Lt.type=J}function _t(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ne(N){let j=N.target;j.removeEventListener("dispose",ne),Re(j)}function Re(N){De(N),Xt.remove(N)}function De(N){let j=Xt.get(N).programs;j!==void 0&&(j.forEach(function(rt){Nt.releaseProgram(rt)}),N.isShaderMaterial&&Nt.releaseShaderCache(N))}this.renderBufferDirect=function(N,j,rt,it,J,yt){j===null&&(j=Mt);let Ct=J.isMesh&&J.matrixWorld.determinant()<0,Bt=mo(N,j,rt,it,J);Ht.setMaterial(it,Ct);let Ot=rt.index,$t=1;if(it.wireframe===!0){if(Ot=dt.getWireframeAttribute(rt),Ot===void 0)return;$t=2}let ee=rt.drawRange,Ft=rt.attributes.position,he=ee.start*$t,_e=(ee.start+ee.count)*$t;yt!==null&&(he=Math.max(he,yt.start*$t),_e=Math.min(_e,(yt.start+yt.count)*$t)),Ot!==null?(he=Math.max(he,0),_e=Math.min(_e,Ot.count)):Ft!=null&&(he=Math.max(he,0),_e=Math.min(_e,Ft.count));let ve=_e-he;if(ve<0||ve===1/0)return;Wt.setup(J,it,Bt,rt,Ot);let nn,pe=zt;if(Ot!==null&&(nn=ut.get(Ot),pe=ae,pe.setIndex(nn)),J.isMesh)it.wireframe===!0?(Ht.setLineWidth(it.wireframeLinewidth*jt()),pe.setMode(Y.LINES)):pe.setMode(Y.TRIANGLES);else if(J.isLine){let Vt=it.linewidth;Vt===void 0&&(Vt=1),Ht.setLineWidth(Vt*jt()),J.isLineSegments?pe.setMode(Y.LINES):J.isLineLoop?pe.setMode(Y.LINE_LOOP):pe.setMode(Y.LINE_STRIP)}else J.isPoints?pe.setMode(Y.POINTS):J.isSprite&&pe.setMode(Y.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)pe.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))pe.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Vt=J._multiDrawStarts,Te=J._multiDrawCounts,ge=J._multiDrawCount,Je=Ot?ut.get(Ot).bytesPerElement:1,cn=Xt.get(it).currentProgram.getUniforms();for(let vn=0;vn<ge;vn++)cn.setValue(Y,"_gl_DrawID",vn),pe.render(Vt[vn]/Je,Te[vn])}else if(J.isInstancedMesh)pe.renderInstances(he,ve,J.count);else if(rt.isInstancedBufferGeometry){let Vt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Te=Math.min(rt.instanceCount,Vt);pe.renderInstances(he,ve,Te)}else pe.render(he,ve)};function de(N,j,rt){N.transparent===!0&&N.side===He&&N.forceSinglePass===!1?(N.side=pn,N.needsUpdate=!0,os(N,j,rt),N.side=Yi,N.needsUpdate=!0,os(N,j,rt),N.side=He):os(N,j,rt)}this.compile=function(N,j,rt=null){rt===null&&(rt=N),d=le.get(rt),d.init(j),y.push(d),rt.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),N!==rt&&N.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),d.setupLights();let it=new Set;return N.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let yt=J.material;if(yt)if(Array.isArray(yt))for(let Ct=0;Ct<yt.length;Ct++){let Bt=yt[Ct];de(Bt,rt,J),it.add(Bt)}else de(yt,rt,J),it.add(yt)}),y.pop(),d=null,it},this.compileAsync=function(N,j,rt=null){let it=this.compile(N,j,rt);return new Promise(J=>{function yt(){if(it.forEach(function(Ct){Xt.get(Ct).currentProgram.isReady()&&it.delete(Ct)}),it.size===0){J(N);return}setTimeout(yt,10)}Gt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let gn=null;function xn(N){gn&&gn(N)}function fi(){wn.stop()}function wr(){wn.start()}let wn=new id;wn.setAnimationLoop(xn),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(N){gn=N,at.setAnimationLoop(N),N===null?wn.stop():wn.start()},at.addEventListener("sessionstart",fi),at.addEventListener("sessionend",wr),this.render=function(N,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(j),j=at.getCamera()),N.isScene===!0&&N.onBeforeRender(_,N,j,E),d=le.get(N,y.length),d.init(j),y.push(d),ht.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H.setFromProjectionMatrix(ht),Z=this.localClippingEnabled,Q=vt.init(this.clippingPlanes,Z),g=Pt.get(N,v.length),g.init(),v.push(g),at.enabled===!0&&at.isPresenting===!0){let yt=_.xr.getDepthSensingMesh();yt!==null&&Ui(yt,j,-1/0,_.sortObjects)}Ui(N,j,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(F,W),Dt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Dt&&Zt.addToRenderList(g,N),this.info.render.frame++,Q===!0&&vt.beginShadows();let rt=d.state.shadowsArray;Lt.render(rt,N,j),Q===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=g.opaque,J=g.transmissive;if(d.setupLights(),j.isArrayCamera){let yt=j.cameras;if(J.length>0)for(let Ct=0,Bt=yt.length;Ct<Bt;Ct++){let Ot=yt[Ct];Ar(it,J,N,Ot)}Dt&&Zt.render(N);for(let Ct=0,Bt=yt.length;Ct<Bt;Ct++){let Ot=yt[Ct];Tr(g,N,Ot,Ot.viewport)}}else J.length>0&&Ar(it,J,N,j),Dt&&Zt.render(N),Tr(g,N,j);E!==null&&(O.updateMultisampleRenderTarget(E),O.updateRenderTargetMipmap(E)),N.isScene===!0&&N.onAfterRender(_,N,j),Wt.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(d=y[y.length-1],Q===!0&&vt.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Ui(N,j,rt,it){if(N.visible===!1)return;if(N.layers.test(j.layers)){if(N.isGroup)rt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(j);else if(N.isLight)d.pushLight(N),N.castShadow&&d.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||H.intersectsSprite(N)){it&&mt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(ht);let Ct=lt.update(N),Bt=N.material;Bt.visible&&g.push(N,Ct,Bt,rt,mt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||H.intersectsObject(N))){let Ct=lt.update(N),Bt=N.material;if(it&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),mt.copy(N.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),mt.copy(Ct.boundingSphere.center)),mt.applyMatrix4(N.matrixWorld).applyMatrix4(ht)),Array.isArray(Bt)){let Ot=Ct.groups;for(let $t=0,ee=Ot.length;$t<ee;$t++){let Ft=Ot[$t],he=Bt[Ft.materialIndex];he&&he.visible&&g.push(N,Ct,he,rt,mt.z,Ft)}}else Bt.visible&&g.push(N,Ct,Bt,rt,mt.z,null)}}let yt=N.children;for(let Ct=0,Bt=yt.length;Ct<Bt;Ct++)Ui(yt[Ct],j,rt,it)}function Tr(N,j,rt,it){let J=N.opaque,yt=N.transmissive,Ct=N.transparent;d.setupLightsView(rt),Q===!0&&vt.setGlobalState(_.clippingPlanes,rt),it&&Ht.viewport(C.copy(it)),J.length>0&&As(J,j,rt),yt.length>0&&As(yt,j,rt),Ct.length>0&&As(Ct,j,rt),Ht.buffers.depth.setTest(!0),Ht.buffers.depth.setMask(!0),Ht.buffers.color.setMask(!0),Ht.setPolygonOffset(!1)}function Ar(N,j,rt,it){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[it.id]===void 0&&(d.state.transmissionRenderTarget[it.id]=new Kn(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Ms:Ei,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let yt=d.state.transmissionRenderTarget[it.id],Ct=it.viewport||C;yt.setSize(Ct.z,Ct.w);let Bt=_.getRenderTarget();_.setRenderTarget(yt),_.getClearColor(R),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear(),Dt&&Zt.render(rt);let Ot=_.toneMapping;_.toneMapping=qi;let $t=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),d.setupLightsView(it),Q===!0&&vt.setGlobalState(_.clippingPlanes,it),As(N,rt,it),O.updateMultisampleRenderTarget(yt),O.updateRenderTargetMipmap(yt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Ft=0,he=j.length;Ft<he;Ft++){let _e=j[Ft],ve=_e.object,nn=_e.geometry,pe=_e.material,Vt=_e.group;if(pe.side===He&&ve.layers.test(it.layers)){let Te=pe.side;pe.side=pn,pe.needsUpdate=!0,Rr(ve,rt,it,nn,pe,Vt),pe.side=Te,pe.needsUpdate=!0,ee=!0}}ee===!0&&(O.updateMultisampleRenderTarget(yt),O.updateRenderTargetMipmap(yt))}_.setRenderTarget(Bt),_.setClearColor(R,U),$t!==void 0&&(it.viewport=$t),_.toneMapping=Ot}function As(N,j,rt){let it=j.isScene===!0?j.overrideMaterial:null;for(let J=0,yt=N.length;J<yt;J++){let Ct=N[J],Bt=Ct.object,Ot=Ct.geometry,$t=it===null?Ct.material:it,ee=Ct.group;Bt.layers.test(rt.layers)&&Rr(Bt,j,rt,Ot,$t,ee)}}function Rr(N,j,rt,it,J,yt){N.onBeforeRender(_,j,rt,it,J,yt),N.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),J.onBeforeRender(_,j,rt,it,N,yt),J.transparent===!0&&J.side===He&&J.forceSinglePass===!1?(J.side=pn,J.needsUpdate=!0,_.renderBufferDirect(rt,j,it,J,N,yt),J.side=Yi,J.needsUpdate=!0,_.renderBufferDirect(rt,j,it,J,N,yt),J.side=He):_.renderBufferDirect(rt,j,it,J,N,yt),N.onAfterRender(_,j,rt,it,J,yt)}function os(N,j,rt){j.isScene!==!0&&(j=Mt);let it=Xt.get(N),J=d.state.lights,yt=d.state.shadowsArray,Ct=J.state.version,Bt=Nt.getParameters(N,J.state,yt,j,rt),Ot=Nt.getProgramCacheKey(Bt),$t=it.programs;it.environment=N.isMeshStandardMaterial?j.environment:null,it.fog=j.fog,it.envMap=(N.isMeshStandardMaterial?nt:k).get(N.envMap||it.environment),it.envMapRotation=it.environment!==null&&N.envMap===null?j.environmentRotation:N.envMapRotation,$t===void 0&&(N.addEventListener("dispose",ne),$t=new Map,it.programs=$t);let ee=$t.get(Ot);if(ee!==void 0){if(it.currentProgram===ee&&it.lightsStateVersion===Ct)return Cr(N,Bt),ee}else Bt.uniforms=Nt.getUniforms(N),N.onBeforeCompile(Bt,_),ee=Nt.acquireProgram(Bt,Ot),$t.set(Ot,ee),it.uniforms=Bt.uniforms;let Ft=it.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ft.clippingPlanes=vt.uniform),Cr(N,Bt),it.needsLights=go(N),it.lightsStateVersion=Ct,it.needsLights&&(Ft.ambientLightColor.value=J.state.ambient,Ft.lightProbe.value=J.state.probe,Ft.directionalLights.value=J.state.directional,Ft.directionalLightShadows.value=J.state.directionalShadow,Ft.spotLights.value=J.state.spot,Ft.spotLightShadows.value=J.state.spotShadow,Ft.rectAreaLights.value=J.state.rectArea,Ft.ltc_1.value=J.state.rectAreaLTC1,Ft.ltc_2.value=J.state.rectAreaLTC2,Ft.pointLights.value=J.state.point,Ft.pointLightShadows.value=J.state.pointShadow,Ft.hemisphereLights.value=J.state.hemi,Ft.directionalShadowMap.value=J.state.directionalShadowMap,Ft.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ft.spotShadowMap.value=J.state.spotShadowMap,Ft.spotLightMatrix.value=J.state.spotLightMatrix,Ft.spotLightMap.value=J.state.spotLightMap,Ft.pointShadowMap.value=J.state.pointShadowMap,Ft.pointShadowMatrix.value=J.state.pointShadowMatrix),it.currentProgram=ee,it.uniformsList=null,ee}function po(N){if(N.uniformsList===null){let j=N.currentProgram.getUniforms();N.uniformsList=$s.seqWithValue(j.seq,N.uniforms)}return N.uniformsList}function Cr(N,j){let rt=Xt.get(N);rt.outputColorSpace=j.outputColorSpace,rt.batching=j.batching,rt.batchingColor=j.batchingColor,rt.instancing=j.instancing,rt.instancingColor=j.instancingColor,rt.instancingMorph=j.instancingMorph,rt.skinning=j.skinning,rt.morphTargets=j.morphTargets,rt.morphNormals=j.morphNormals,rt.morphColors=j.morphColors,rt.morphTargetsCount=j.morphTargetsCount,rt.numClippingPlanes=j.numClippingPlanes,rt.numIntersection=j.numClipIntersection,rt.vertexAlphas=j.vertexAlphas,rt.vertexTangents=j.vertexTangents,rt.toneMapping=j.toneMapping}function mo(N,j,rt,it,J){j.isScene!==!0&&(j=Mt),O.resetTextureUnits();let yt=j.fog,Ct=it.isMeshStandardMaterial?j.environment:null,Bt=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:lr,Ot=(it.isMeshStandardMaterial?nt:k).get(it.envMap||Ct),$t=it.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ee=!!rt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Ft=!!rt.morphAttributes.position,he=!!rt.morphAttributes.normal,_e=!!rt.morphAttributes.color,ve=qi;it.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ve=_.toneMapping);let nn=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,pe=nn!==void 0?nn.length:0,Vt=Xt.get(it),Te=d.state.lights;if(Q===!0&&(Z===!0||N!==b)){let ln=N===b&&it.id===S;vt.setState(it,N,ln)}let ge=!1;it.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Te.state.version||Vt.outputColorSpace!==Bt||J.isBatchedMesh&&Vt.batching===!1||!J.isBatchedMesh&&Vt.batching===!0||J.isBatchedMesh&&Vt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Vt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Vt.instancing===!1||!J.isInstancedMesh&&Vt.instancing===!0||J.isSkinnedMesh&&Vt.skinning===!1||!J.isSkinnedMesh&&Vt.skinning===!0||J.isInstancedMesh&&Vt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Vt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Vt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Vt.instancingMorph===!1&&J.morphTexture!==null||Vt.envMap!==Ot||it.fog===!0&&Vt.fog!==yt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==vt.numPlanes||Vt.numIntersection!==vt.numIntersection)||Vt.vertexAlphas!==$t||Vt.vertexTangents!==ee||Vt.morphTargets!==Ft||Vt.morphNormals!==he||Vt.morphColors!==_e||Vt.toneMapping!==ve||Vt.morphTargetsCount!==pe)&&(ge=!0):(ge=!0,Vt.__version=it.version);let Je=Vt.currentProgram;ge===!0&&(Je=os(it,j,J));let cn=!1,vn=!1,Wn=!1,ye=Je.getUniforms(),Pn=Vt.uniforms;if(Ht.useProgram(Je.program)&&(cn=!0,vn=!0,Wn=!0),it.id!==S&&(S=it.id,vn=!0),cn||b!==N){Ht.buffers.depth.getReversed()?($.copy(N.projectionMatrix),$0($),j0($),ye.setValue(Y,"projectionMatrix",$)):ye.setValue(Y,"projectionMatrix",N.projectionMatrix),ye.setValue(Y,"viewMatrix",N.matrixWorldInverse);let Un=ye.map.cameraPosition;Un!==void 0&&Un.setValue(Y,pt.setFromMatrixPosition(N.matrixWorld)),Yt.logarithmicDepthBuffer&&ye.setValue(Y,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&ye.setValue(Y,"isOrthographic",N.isOrthographicCamera===!0),b!==N&&(b=N,vn=!0,Wn=!0)}if(J.isSkinnedMesh){ye.setOptional(Y,J,"bindMatrix"),ye.setOptional(Y,J,"bindMatrixInverse");let ln=J.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),ye.setValue(Y,"boneTexture",ln.boneTexture,O))}J.isBatchedMesh&&(ye.setOptional(Y,J,"batchingTexture"),ye.setValue(Y,"batchingTexture",J._matricesTexture,O),ye.setOptional(Y,J,"batchingIdTexture"),ye.setValue(Y,"batchingIdTexture",J._indirectTexture,O),ye.setOptional(Y,J,"batchingColorTexture"),J._colorsTexture!==null&&ye.setValue(Y,"batchingColorTexture",J._colorsTexture,O));let Ni=rt.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&Kt.update(J,rt,Je),(vn||Vt.receiveShadow!==J.receiveShadow)&&(Vt.receiveShadow=J.receiveShadow,ye.setValue(Y,"receiveShadow",J.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Pn.envMap.value=Ot,Pn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&j.environment!==null&&(Pn.envMapIntensity.value=j.environmentIntensity),vn&&(ye.setValue(Y,"toneMappingExposure",_.toneMappingExposure),Vt.needsLights&&Rs(Pn,Wn),yt&&it.fog===!0&&wt.refreshFogUniforms(Pn,yt),wt.refreshMaterialUniforms(Pn,it,A,L,d.state.transmissionRenderTarget[N.id]),$s.upload(Y,po(Vt),Pn,O)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&($s.upload(Y,po(Vt),Pn,O),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&ye.setValue(Y,"center",J.center),ye.setValue(Y,"modelViewMatrix",J.modelViewMatrix),ye.setValue(Y,"normalMatrix",J.normalMatrix),ye.setValue(Y,"modelMatrix",J.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let ln=it.uniformsGroups;for(let Un=0,oi=ln.length;Un<oi;Un++){let Pr=ln[Un];q.update(Pr,Je),q.bind(Pr,Je)}}return Je}function Rs(N,j){N.ambientLightColor.needsUpdate=j,N.lightProbe.needsUpdate=j,N.directionalLights.needsUpdate=j,N.directionalLightShadows.needsUpdate=j,N.pointLights.needsUpdate=j,N.pointLightShadows.needsUpdate=j,N.spotLights.needsUpdate=j,N.spotLightShadows.needsUpdate=j,N.rectAreaLights.needsUpdate=j,N.hemisphereLights.needsUpdate=j}function go(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(N,j,rt){Xt.get(N.texture).__webglTexture=j,Xt.get(N.depthTexture).__webglTexture=rt;let it=Xt.get(N);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=rt===void 0,it.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,j){let rt=Xt.get(N);rt.__webglFramebuffer=j,rt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(N,j=0,rt=0){E=N,M=j,T=rt;let it=!0,J=null,yt=!1,Ct=!1;if(N){let Ot=Xt.get(N);if(Ot.__useDefaultFramebuffer!==void 0)Ht.bindFramebuffer(Y.FRAMEBUFFER,null),it=!1;else if(Ot.__webglFramebuffer===void 0)O.setupRenderTarget(N);else if(Ot.__hasExternalTextures)O.rebindTextures(N,Xt.get(N.texture).__webglTexture,Xt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Ft=N.depthTexture;if(Ot.__boundDepthTexture!==Ft){if(Ft!==null&&Xt.has(Ft)&&(N.width!==Ft.image.width||N.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(N)}}let $t=N.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Ct=!0);let ee=Xt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ee[j])?J=ee[j][rt]:J=ee[j],yt=!0):N.samples>0&&O.useMultisampledRTT(N)===!1?J=Xt.get(N).__webglMultisampledFramebuffer:Array.isArray(ee)?J=ee[rt]:J=ee,C.copy(N.viewport),z.copy(N.scissor),P=N.scissorTest}else C.copy(X).multiplyScalar(A).floor(),z.copy(K).multiplyScalar(A).floor(),P=et;if(Ht.bindFramebuffer(Y.FRAMEBUFFER,J)&&it&&Ht.drawBuffers(N,J),Ht.viewport(C),Ht.scissor(z),Ht.setScissorTest(P),yt){let Ot=Xt.get(N.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ot.__webglTexture,rt)}else if(Ct){let Ot=Xt.get(N.texture),$t=j||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ot.__webglTexture,rt||0,$t)}S=-1},this.readRenderTargetPixels=function(N,j,rt,it,J,yt,Ct){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Xt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ct!==void 0&&(Bt=Bt[Ct]),Bt){Ht.bindFramebuffer(Y.FRAMEBUFFER,Bt);try{let Ot=N.texture,$t=Ot.format,ee=Ot.type;if(!Yt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=N.width-it&&rt>=0&&rt<=N.height-J&&Y.readPixels(j,rt,it,J,te.convert($t),te.convert(ee),yt)}finally{let Ot=E!==null?Xt.get(E).__webglFramebuffer:null;Ht.bindFramebuffer(Y.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(N,j,rt,it,J,yt,Ct){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Xt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ct!==void 0&&(Bt=Bt[Ct]),Bt){let Ot=N.texture,$t=Ot.format,ee=Ot.type;if(!Yt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=N.width-it&&rt>=0&&rt<=N.height-J){Ht.bindFramebuffer(Y.FRAMEBUFFER,Bt);let Ft=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ft),Y.bufferData(Y.PIXEL_PACK_BUFFER,yt.byteLength,Y.STREAM_READ),Y.readPixels(j,rt,it,J,te.convert($t),te.convert(ee),0);let he=E!==null?Xt.get(E).__webglFramebuffer:null;Ht.bindFramebuffer(Y.FRAMEBUFFER,he);let _e=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Z0(Y,_e,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ft),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,yt),Y.deleteBuffer(Ft),Y.deleteSync(_e),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,j=null,rt=0){N.isTexture!==!0&&(Or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,N=arguments[1]);let it=Math.pow(2,-rt),J=Math.floor(N.image.width*it),yt=Math.floor(N.image.height*it),Ct=j!==null?j.x:0,Bt=j!==null?j.y:0;O.setTexture2D(N,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,rt,0,0,Ct,Bt,J,yt),Ht.unbindTexture()},this.copyTextureToTexture=function(N,j,rt=null,it=null,J=0){N.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,N=arguments[1],j=arguments[2],J=arguments[3]||0,rt=null);let yt,Ct,Bt,Ot,$t,ee,Ft,he,_e,ve=N.isCompressedTexture?N.mipmaps[J]:N.image;rt!==null?(yt=rt.max.x-rt.min.x,Ct=rt.max.y-rt.min.y,Bt=rt.isBox3?rt.max.z-rt.min.z:1,Ot=rt.min.x,$t=rt.min.y,ee=rt.isBox3?rt.min.z:0):(yt=ve.width,Ct=ve.height,Bt=ve.depth||1,Ot=0,$t=0,ee=0),it!==null?(Ft=it.x,he=it.y,_e=it.z):(Ft=0,he=0,_e=0);let nn=te.convert(j.format),pe=te.convert(j.type),Vt;j.isData3DTexture?(O.setTexture3D(j,0),Vt=Y.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(O.setTexture2DArray(j,0),Vt=Y.TEXTURE_2D_ARRAY):(O.setTexture2D(j,0),Vt=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,j.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,j.unpackAlignment);let Te=Y.getParameter(Y.UNPACK_ROW_LENGTH),ge=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),Je=Y.getParameter(Y.UNPACK_SKIP_PIXELS),cn=Y.getParameter(Y.UNPACK_SKIP_ROWS),vn=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,ve.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ve.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ot),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,$t),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,ee);let Wn=N.isDataArrayTexture||N.isData3DTexture,ye=j.isDataArrayTexture||j.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){let Pn=Xt.get(N),Ni=Xt.get(j),ln=Xt.get(Pn.__renderTarget),Un=Xt.get(Ni.__renderTarget);Ht.bindFramebuffer(Y.READ_FRAMEBUFFER,ln.__webglFramebuffer),Ht.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Un.__webglFramebuffer);for(let oi=0;oi<Bt;oi++)Wn&&Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Xt.get(N).__webglTexture,J,ee+oi),N.isDepthTexture?(ye&&Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Xt.get(j).__webglTexture,J,_e+oi),Y.blitFramebuffer(Ot,$t,yt,Ct,Ft,he,yt,Ct,Y.DEPTH_BUFFER_BIT,Y.NEAREST)):ye?Y.copyTexSubImage3D(Vt,J,Ft,he,_e+oi,Ot,$t,yt,Ct):Y.copyTexSubImage2D(Vt,J,Ft,he,_e+oi,Ot,$t,yt,Ct);Ht.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else ye?N.isDataTexture||N.isData3DTexture?Y.texSubImage3D(Vt,J,Ft,he,_e,yt,Ct,Bt,nn,pe,ve.data):j.isCompressedArrayTexture?Y.compressedTexSubImage3D(Vt,J,Ft,he,_e,yt,Ct,Bt,nn,ve.data):Y.texSubImage3D(Vt,J,Ft,he,_e,yt,Ct,Bt,nn,pe,ve):N.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,J,Ft,he,yt,Ct,nn,pe,ve.data):N.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,J,Ft,he,ve.width,ve.height,nn,ve.data):Y.texSubImage2D(Y.TEXTURE_2D,J,Ft,he,yt,Ct,nn,pe,ve);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Te),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ge),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Je),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,cn),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,vn),J===0&&j.generateMipmaps&&Y.generateMipmap(Vt),Ht.unbindTexture()},this.copyTextureToTexture3D=function(N,j,rt=null,it=null,J=0){return N.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,it=arguments[1]||null,N=arguments[2],j=arguments[3],J=arguments[4]||0),Or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,j,rt,it,J)},this.initRenderTarget=function(N){Xt.get(N).__webglFramebuffer===void 0&&O.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?O.setTextureCube(N,0):N.isData3DTexture?O.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?O.setTexture2DArray(N,0):O.setTexture2D(N,0),Ht.unbindTexture()},this.resetState=function(){M=0,T=0,E=null,Ht.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}},ha=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $i=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ge,this.environmentIntensity=1,this.environmentRotation=new Ge,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Zr=class extends Qn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}};var jl=class extends An{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Dn,h=Dn,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class extends Ve{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new Qt,Ef=new Qt,Fo=[],wf=new wi,Wx=new Qt,Ur=new qt,Nr=new Fn,Rn=class extends qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),wf.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(wf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Nr.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),t.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Gs),Ef.multiplyMatrices(n,Gs),Ur.matrixWorld=Ef,Ur.raycast(t,Fo);for(let o=0,a=Fo.length;o<a;o++){let l=Fo[o];l.instanceId=r,l.object=this,e.push(l)}Fo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new jl(new Float32Array(i*this.count),i,this.count,Rh,li));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ti=class extends Qn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ua=new V,fa=new V,Tf=new Qt,Fr=new er,Oo=new Fn,Wc=new V,Af=new V,Jl=class extends sn{constructor(t=new se,e=new Ti){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ua.fromBufferAttribute(e,i-1),fa.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ua.distanceTo(fa);t.setAttribute("lineDistance",new St(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(i),Oo.radius+=r,t.ray.intersectsSphere(Oo)===!1)return;Tf.copy(i).invert(),Fr.copy(t.ray).applyMatrix4(Tf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=m,g=p-1;x<g;x+=c){let d=h.getX(x),v=h.getX(x+1),y=Bo(this,t,Fr,l,d,v);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(m),d=Bo(this,t,Fr,l,x,g);d&&e.push(d)}}else{let m=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=m,g=p-1;x<g;x+=c){let d=Bo(this,t,Fr,l,x,x+1);d&&e.push(d)}if(this.isLineLoop){let x=Bo(this,t,Fr,l,p-1,m);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bo(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(ua.fromBufferAttribute(o,i),fa.fromBufferAttribute(o,r),e.distanceSqToSegment(ua,fa,Wc,Af)>n)return;Wc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Wc);if(!(l<t.near||l>t.far))return{distance:l,point:Af.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Rf=new V,Cf=new V,ji=class extends Jl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Rf.fromBufferAttribute(e,i),Cf.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Rf.distanceTo(Cf);t.setAttribute("lineDistance",new St(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var rr=class extends Qn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pf=new Qt,Kl=new er,Ho=new Fn,Vo=new V,$r=class extends sn{constructor(t=new se,e=new rr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(i),Ho.radius+=r,t.ray.intersectsSphere(Ho)===!1)return;Pf.copy(i).invert(),Kl.copy(t.ray).applyMatrix4(Pf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let p=f,x=m;p<x;p++){let g=c.getX(p);Vo.fromBufferAttribute(u,g),If(Vo,g,l,i,t,e,this)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let p=f,x=m;p<x;p++)Vo.fromBufferAttribute(u,p),If(Vo,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function If(s,t,e,n,i,r,o){let a=Kl.distanceSqToPoint(s);if(a<e){let l=new V;Kl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var We=class extends An{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,m=(o-h)/f;return(i+m)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Rt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new V,i=[],r=[],o=[],a=new V,l=new Qt;for(let m=0;m<=t;m++){let p=m/t;i[m]=this.getTangentAt(p,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(dn(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,p))}o[m].crossVectors(i[m],r[m])}if(e===!0){let m=Math.acos(dn(r[0].dot(r[t]),-1,1));m/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],m*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},jr=class extends Bn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Rt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*u+this.aX,c=f*u+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ql=class extends jr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kh(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,m*=h,i(o,a,f,m)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Go=new V,Xc=new kh,qc=new kh,Yc=new kh,th=class extends Bn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new V){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Go.subVectors(i[0],i[1]).add(i[0]),c=Go);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Go.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Go),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(h),m);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Xc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),qc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),Yc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Xc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),qc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Yc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Xc.calc(l),qc.calc(l),Yc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new V().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lf(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Xx(s,t){let e=1-s;return e*e*t}function qx(s,t){return 2*(1-s)*s*t}function Yx(s,t){return s*s*t}function Vr(s,t,e,n){return Xx(s,t)+qx(s,e)+Yx(s,n)}function Zx(s,t){let e=1-s;return e*e*e*t}function $x(s,t){let e=1-s;return 3*e*e*s*t}function jx(s,t){return 3*(1-s)*s*s*t}function Jx(s,t){return s*s*s*t}function Gr(s,t,e,n,i){return Zx(s,t)+$x(s,e)+jx(s,n)+Jx(s,i)}var da=class extends Bn{constructor(t=new Rt,e=new Rt,n=new Rt,i=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Rt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(t,i.x,r.x,o.x,a.x),Gr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eh=class extends Bn{constructor(t=new V,e=new V,n=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new V){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(t,i.x,r.x,o.x,a.x),Gr(t,i.y,r.y,o.y,a.y),Gr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends Bn{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nh=class extends Bn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends Bn{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Vr(t,i.x,r.x,o.x),Vr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ih=class extends Bn{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Vr(t,i.x,r.x,o.x),Vr(t,i.y,r.y,o.y),Vr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Lf(a,l.x,c.x,h.x,u.x),Lf(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Rt().fromArray(i))}return this}},Df=Object.freeze({__proto__:null,ArcCurve:Ql,CatmullRomCurve3:th,CubicBezierCurve:da,CubicBezierCurve3:eh,EllipseCurve:jr,LineCurve:pa,LineCurve3:nh,QuadraticBezierCurve:ma,QuadraticBezierCurve3:ih,SplineCurve:ga}),sh=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Df[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Df[i.type]().fromJSON(i))}return this}},xa=class extends sh{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new pa(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ma(this.currentPoint.clone(),new Rt(t,e),new Rt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new da(this.currentPoint.clone(),new Rt(t,e),new Rt(n,i),new Rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ga(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new jr(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var or=class s extends se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new V,h=new Rt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let m=n+u/e*i;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(a,3)),this.setAttribute("uv",new St(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hn=class s extends se{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],m=[],p=0,x=[],g=n/2,d=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(m,2));function v(){let _=new V,w=new V,M=0,T=(e-t)/n;for(let E=0;E<=r;E++){let S=[],b=E/r,C=b*(e-t)+t;for(let z=0;z<=i;z++){let P=z/i,R=P*l+a,U=Math.sin(R),I=Math.cos(R);w.x=C*U,w.y=-b*n+g,w.z=C*I,u.push(w.x,w.y,w.z),_.set(U,T,I).normalize(),f.push(_.x,_.y,_.z),m.push(P,1-b),S.push(p++)}x.push(S)}for(let E=0;E<i;E++)for(let S=0;S<r;S++){let b=x[S][E],C=x[S+1][E],z=x[S+1][E+1],P=x[S][E+1];(t>0||S!==0)&&(h.push(b,C,P),M+=3),(e>0||S!==r-1)&&(h.push(C,z,P),M+=3)}c.addGroup(d,M,0),d+=M}function y(_){let w=p,M=new Rt,T=new V,E=0,S=_===!0?t:e,b=_===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,g*b,0),f.push(0,b,0),m.push(.5,.5),p++;let C=p;for(let z=0;z<=i;z++){let R=z/i*l+a,U=Math.cos(R),I=Math.sin(R);T.x=S*I,T.y=g*b,T.z=S*U,u.push(T.x,T.y,T.z),f.push(0,b,0),M.x=U*.5+.5,M.y=I*.5*b+.5,m.push(M.x,M.y),p++}for(let z=0;z<i;z++){let P=w+z,R=C+z;_===!0?h.push(R,R+1,P):h.push(R+1,R,P),E+=3}c.addGroup(d,E,_===!0?1:2),d+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rh=class s extends se{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(r.slice(),3)),this.setAttribute("uv",new St(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new V,_=new V,w=new V;for(let M=0;M<e.length;M+=3)m(e[M+0],y),m(e[M+1],_),m(e[M+2],w),l(y,_,w,v)}function l(v,y,_,w){let M=w+1,T=[];for(let E=0;E<=M;E++){T[E]=[];let S=v.clone().lerp(_,E/M),b=y.clone().lerp(_,E/M),C=M-E;for(let z=0;z<=C;z++)z===0&&E===M?T[E][z]=S:T[E][z]=S.clone().lerp(b,z/C)}for(let E=0;E<M;E++)for(let S=0;S<2*(M-E)-1;S++){let b=Math.floor(S/2);S%2===0?(f(T[E][b+1]),f(T[E+1][b]),f(T[E][b])):(f(T[E][b+1]),f(T[E+1][b+1]),f(T[E+1][b]))}}function c(v){let y=new V;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new V;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=g(v)/2/Math.PI+.5,w=d(v)/Math.PI+.5;o.push(_,1-w)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],w=o[v+4],M=Math.max(y,_,w),T=Math.min(y,_,w);M>.9&&T<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function m(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function p(){let v=new V,y=new V,_=new V,w=new V,M=new Rt,T=new Rt,E=new Rt;for(let S=0,b=0;S<r.length;S+=9,b+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),M.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),E.set(o[b+4],o[b+5]),w.copy(v).add(y).add(_).divideScalar(3);let C=g(w);x(M,b+0,v,C),x(T,b+2,y,C),x(E,b+4,_,C)}}function x(v,y,_,w){w<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Jr=class extends xa{constructor(t){super(t),this.uuid=hr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new xa().fromJSON(i))}return this}},Kx={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=cd(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,m;if(n&&(r=iv(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let p=e;p<i;p+=e)u=s[p],f=s[p+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);m=Math.max(c-a,h-l),m=m!==0?32767/m:0}return Kr(r,o,e,a,l,m,0),o}};function cd(s,t,e,n,i){let r,o;if(i===pv(s,t,e,n)>0)for(r=t;r<e;r+=n)o=zf(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=zf(r,s[r],s[r+1],o);return o&&Ra(o,o.next)&&(to(o),o=o.next),o}function vs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ra(e,e.next)||Pe(e.prev,e,e.next)===0)){if(to(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Kr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&cv(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?tv(s,n,i,r):Qx(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),to(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=ev(vs(s),t,e),Kr(s,t,e,n,i,r,2)):o===2&&nv(s,t,e,n,i,r):Kr(vs(s),t,e,n,i,r,1);break}}}function Qx(s){let t=s.prev,e=s,n=s.next;if(Pe(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=i>r?i>o?i:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=m&&Xs(i,a,r,l,o,c,p.x,p.y)&&Pe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function tv(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Pe(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,m=a<l?a<c?a:c:l<c?l:c,p=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,d=oh(m,p,t,e,n),v=oh(x,g,t,e,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=d&&_&&_.z<=v;){if(y.x>=m&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&Xs(a,h,l,u,c,f,y.x,y.y)&&Pe(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=m&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Xs(a,h,l,u,c,f,_.x,_.y)&&Pe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=m&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&Xs(a,h,l,u,c,f,y.x,y.y)&&Pe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=m&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Xs(a,h,l,u,c,f,_.x,_.y)&&Pe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ev(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Ra(i,r)&&ld(i,n,n.next,r)&&Qr(i,r)&&Qr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),to(n),to(n.next),n=s=r),n=n.next}while(n!==s);return vs(n)}function nv(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&uv(o,a)){let l=hd(o,a);o=vs(o,o.next),l=vs(l,l.next),Kr(o,t,e,n,i,r,0),Kr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function iv(s,t,e,n){let i=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=cd(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(hv(c));for(i.sort(sv),r=0;r<i.length;r++)e=rv(i[r],e);return e}function sv(s,t){return s.x-t.x}function rv(s,t){let e=ov(s,t);if(!e)return t;let n=hd(e,s);return vs(n,n.next),vs(e,e.next)}function ov(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Xs(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Qr(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&av(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function av(s,t){return Pe(s.prev,s,t.prev)<0&&Pe(t.next,s,s.next)<0}function cv(s,t,e,n){let i=s;do i.z===0&&(i.z=oh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,lv(i)}function lv(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function oh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function hv(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Xs(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function uv(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!fv(s,t)&&(Qr(s,t)&&Qr(t,s)&&dv(s,t)&&(Pe(s.prev,s,t.prev)||Pe(s,t.prev,t))||Ra(s,t)&&Pe(s.prev,s,s.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ra(s,t){return s.x===t.x&&s.y===t.y}function ld(s,t,e,n){let i=Xo(Pe(s,t,e)),r=Xo(Pe(s,t,n)),o=Xo(Pe(e,n,s)),a=Xo(Pe(e,n,t));return!!(i!==r&&o!==a||i===0&&Wo(s,e,t)||r===0&&Wo(s,n,t)||o===0&&Wo(e,s,n)||a===0&&Wo(e,t,n))}function Wo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Xo(s){return s>0?1:s<0?-1:0}function fv(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ld(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Qr(s,t){return Pe(s.prev,s,s.next)<0?Pe(s,t,s.next)>=0&&Pe(s,s.prev,t)>=0:Pe(s,t,s.prev)<0||Pe(s,s.next,t)<0}function dv(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function hd(s,t){let e=new ah(s.i,s.x,s.y),n=new ah(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zf(s,t,e,n){let i=new ah(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function to(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ah(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function pv(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var hi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];kf(t),Uf(n,t);let o=t.length;e.forEach(kf);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Uf(n,e[l]);let a=Kx.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function kf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Uf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var va=class s extends rh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var ya=class s extends se{constructor(t=new Jr([new Rt(0,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new St(i,3)),this.setAttribute("normal",new St(r,3)),this.setAttribute("uv",new St(o,2));function c(h){let u=i.length/3,f=h.extractPoints(e),m=f.shape,p=f.holes;hi.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,d=p.length;g<d;g++){let v=p[g];hi.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=hi.triangulateShape(m,p);for(let g=0,d=p.length;g<d;g++){let v=p[g];m=m.concat(v)}for(let g=0,d=m.length;g<d;g++){let v=m[g];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,d=x.length;g<d;g++){let v=x[g],y=v[0]+u,_=v[1]+u,w=v[2]+u;n.push(y,_,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return mv(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function mv(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var ar=class s extends se{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,f=new V,m=[],p=[],x=[],g=[];for(let d=0;d<=n;d++){let v=[],y=d/n,_=0;d===0&&o===0?_=.5/e:d===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let M=w/e;u.x=-t*Math.cos(i+M*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+M*r)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(M+_,1-y),v.push(c++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let y=h[d][v+1],_=h[d][v],w=h[d+1][v],M=h[d+1][v+1];(d!==0||o>0)&&m.push(y,_,M),(d!==n-1||l<Math.PI)&&m.push(_,w,M)}this.setIndex(m),this.setAttribute("position",new St(p,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $e=class extends Qn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Le=class extends Qn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function qo(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function gv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var cr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ch=class extends cr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ru:r=t,a=2*e-n;break;case Cu:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ru:o=t,l=2*n-e;break;case Cu:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,p=(n-e)/(i-e),x=p*p,g=x*p,d=-f*g+2*f*x-f*p,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,y=(-1-m)*g+(1.5+m)*x+.5*p,_=m*g-m*x;for(let w=0;w!==a;++w)r[w]=d*o[h+w]+v*o[c+w]+y*o[l+w]+_*o[u+w];return r}},lh=class extends cr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},hh=class extends cr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qo(e,this.TimeBufferType),this.values=qo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qo(t.times,Array),values:qo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ch(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qo:e=this.InterpolantFactoryMethodDiscrete;break;case Dl:e=this.InterpolantFactoryMethodLinear;break;case mc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return Dl;case this.InterpolantFactoryMethodSmooth:return mc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&gv(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===mc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,m=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[m+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let m=0;m!==n;++m)e[f+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Dl;var ys=class extends ti{constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Qo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends ti{};uh.prototype.ValueTypeName="color";var fh=class extends ti{};fh.prototype.ValueTypeName="number";var dh=class extends cr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)ze.slerpFlat(r,0,o,c-a,o,c,l);return r}},_a=class extends ti{InterpolantFactoryMethodLinear(t){return new dh(this.times,this.values,this.getValueSize(),t)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends ti{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Qo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var ph=class extends ti{};ph.prototype.ValueTypeName="vector";var mh=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let m=c[u],p=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return p}return null}}},xv=new mh,gh=class{constructor(t){this.manager=t!==void 0?t:xv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};gh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ma=class extends sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ba=class extends Ma{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Zc=new Qt,Nf=new V,Ff=new V,xh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Nf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nf),Ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ff),e.updateMatrixWorld(),Zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var vh=class extends xh{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sa=class extends Ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new vh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ai=class extends se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Uh="\\[\\]\\.:\\/",vv=new RegExp("["+Uh+"]","g"),Nh="[^"+Uh+"]",yv="[^"+Uh.replace("\\.","")+"]",_v=/((?:WC+[\/:])*)/.source.replace("WC",Nh),Mv=/(WCOD+)?/.source.replace("WCOD",yv),bv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),Sv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),Ev=new RegExp("^"+_v+Mv+bv+Sv+"$"),wv=["material","materials","bones","map"],yh=class{constructor(t,e,n){let i=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vv,"")}static parseTrackName(t){let e=Ev.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);wv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=yh;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i_=new Float32Array(1);var Of=new Qt,Ea=class{constructor(t,e,n=0,i=1/0){this.ray=new er(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Of.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Of),this}intersectObject(t,e=!0,n=[]){return _h(t,this,n,e),n.sort(Bf),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)_h(t[i],this,n,e);return n.sort(Bf),n}};function Bf(s,t){return s.distance-t.distance}function _h(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)_h(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mh);var Ji=class s{constructor(t,e,n){this.idx=t,this.base=e,this.ver=n||"",this.cell=40,this.stations=t.st.map(i=>({name:i[0],lon:i[1],lat:i[2],halt:!!i[3],x:0,z:0,on:[]})),this.clear()}clear(){this.edges=[],this.list=[],this.links=new Map,this.state=new Map,this.onEdge=new Map,this.grid=new Map,this.cells=new Map;for(let t of this.stations)t.on=[]}setOrigin(t){this.clear();let e=t.lat/1e7,n=Math.PI/180;this.raw={lat:e,lon:t.lon/1e7,kx:111412.88*Math.cos(e*n)-93.5*Math.cos(3*e*n),ky:111132.95-559.85*Math.cos(2*e*n),h0:0};for(let i of this.stations)i.x=this.X(i.lon),i.z=this.Z(i.lat);this.gen=(this.gen||0)+1}X(t){return(t/1e7-this.raw.lon)*this.raw.kx}Z(t){return-(t/1e7-this.raw.lat)*this.raw.ky}pts(t){let e=[],n=0,i=0;for(let r=0;r<t.length;r+=2)n+=t[r],i+=t[r+1],e.push([this.X(n),this.Z(i)]);return e}load(t,e,n,i){let r=this.gen,o=[];for(let[a,l,c]of this.idx.c)if(!(Math.max(Math.abs(this.X(l)-t),Math.abs(this.Z(c)-e))>n+this.idx.cs/2)){if(!this.cells.has(a)){let u={ok:0};this.cells.set(a,u),u.p=fetch(this.base+a+".json"+this.ver).then(f=>{if(!f.ok)throw new Error("HTTP "+f.status);return f.json()}).then(f=>{r===this.gen&&(u.ok=1,i(this.add(f),f))}).catch(()=>{r===this.gen&&(u.ok=-1,setTimeout(()=>{r===this.gen&&this.cells.delete(a)},5e3))})}this.cells.get(a).ok||o.push(this.cells.get(a).p)}return Promise.all(o)}add(t){let e=[];return t.e.forEach((n,i)=>{let r=t.g+i,o=this.pts(n.p),a=o.length,l=new Float64Array(a),c=new Float64Array(a),h=new Float64Array(a);for(let v=0;v<a;v++)l[v]=o[v][0],c[v]=o[v][1],v&&(h[v]=h[v-1]+Math.hypot(l[v]-l[v-1],c[v]-c[v-1]));let u=new Float64Array(a),f=Math.PI/180;for(let v=1;v<a;v++){let y=this.raw.lat-(c[v]+c[v-1])/2/this.raw.ky;u[v]=u[v-1]+Math.hypot((l[v]-l[v-1])*(111412.88*Math.cos(y*f)-93.5*Math.cos(3*y*f))/this.raw.kx,c[v]-c[v-1])}let m=h[a-1],p=v=>v/1e5*m,x=0,g=Float32Array.from(n.h,v=>(x+=v)/100);this.raw.h0||(this.raw.h0=Math.round(g[0]));for(let v=0;v<g.length;v++)g[v]-=this.raw.h0;let d={i:r,x:l,z:c,s:h,c:u,n:a,h:g,len:m,br:(n.br||[]).map(v=>v.map(p)),tu:(n.tu||[]).map(v=>v.map(p)),v:n.v.map(([v,y])=>[p(v),y]),main:n.m||0,el:!!n.el};if(this.edges[r]=d,this.list.push(d),e.push(d),n.a&&this.links.set(r*2,n.a),n.b&&this.links.set(r*2+1,n.b),n.st){let v=[];for(let[y,_]of n.st)v.push({st:y,s:p(_)}),this.stations[y].on.push({e:r,s:p(_)});this.onEdge.set(r,v)}for(let v=1;v<a;v++){let y=Math.ceil((h[v]-h[v-1])/20),_=null;for(let w=0;w<=y;w++){let M=Math.floor((l[v-1]+(l[v]-l[v-1])*w/y)/this.cell)+","+Math.floor((c[v-1]+(c[v]-c[v-1])*w/y)/this.cell);M!==_&&(_=M,this.grid.has(M)||this.grid.set(M,[]),this.grid.get(M).push([r,v,l[v-1],c[v-1],l[v],c[v]]))}}}),e}around(t,e,n){let i=Math.ceil(n/this.cell),r=Math.floor(t/this.cell),o=Math.floor(e/this.cell),a=[];for(let l=r-i;l<=r+i;l++)for(let c=o-i;c<=o+i;c++){let h=this.grid.get(l+","+c);if(h)for(let u of h)a.push(u)}return a}static segDist(t,e,n){let i=t[4]-t[2],r=t[5]-t[3],o=i*i+r*r||1e-9,a=((e-t[2])*i+(n-t[3])*r)/o;return a=a<0?0:a>1?1:a,Math.hypot(t[2]+i*a-e,t[3]+r*a-n)}zc(t,e){let n=this.edges[t],i=n.c;if(e<=0)return 0;if(e>=i[n.n-1])return n.len;let r=1,o=n.n-1;for(;r<o;){let a=r+o>>1;i[a]<e?r=a+1:o=a}return n.s[r-1]+(n.s[r]-n.s[r-1])*(e-i[r-1])/(i[r]-i[r-1]||1)}near(t,e,n,i=-1){let r=n;for(let o of this.around(t,e,n))if(o[0]!==i){let a=s.segDist(o,t,e);a<r&&(r=a)}return r}at(t,e,n={}){let i=this.edges[t],r=1,o=i.n-1;for(;r<o;){let c=r+o>>1;i.s[c]<e?r=c+1:o=c}let a=i.s[r]-i.s[r-1]||1e-9,l=(e-i.s[r-1])/a;return n.tx=(i.x[r]-i.x[r-1])/a,n.tz=(i.z[r]-i.z[r-1])/a,n.x=i.x[r-1]+(i.x[r]-i.x[r-1])*l,n.z=i.z[r-1]+(i.z[r]-i.z[r-1])*l,n}y(t,e){let n=this.edges[t],i=n.h.length-1,r=Math.max(0,Math.min(i-1e-6,e/n.len*i)),o=Math.floor(r);return n.h[o]+(n.h[o+1]-n.h[o])*(r-o)}yNear(t,e,n=60){let i=n,r=null;for(let o of this.around(t,e,n)){let a=s.segDist(o,t,e);if(a<i){i=a;let l=this.edges[o[0]],c=o[4]-o[2],h=o[5]-o[3],u=c*c+h*h||1e-9,f=Math.max(0,Math.min(1,((t-o[2])*c+(e-o[3])*h)/u));r=this.y(o[0],l.s[o[1]-1]+Math.sqrt(u)*f)}}return r}limit(t,e){let n=this.edges[t].v,i=n[0][1];for(let r of n)r[0]<=e&&(i=r[1]);return i}next(t){let e=this.links.get(t);if(!e)return-1;let n=e[Math.min(this.state.get(t)||0,e.length-1)];return this.edges[n>>1]?n:-2}move(t,e,n,i){let r=Math.abs(e),o=Math.sign(e);for(;r>0;){let a=t.d*o,l=this.edges[t.e],c=a>0?l.len-t.s:t.s;if(r<=c){t.s+=a*r,r=0;break}r-=c;let h=t.e*2+(a>0?1:0),u=this.next(h);if(u<0){t.s=a>0?l.len:0;break}let f=this.links.get(u);if(f){let p=f.indexOf(h);p>=0&&this.state.set(u,p)}n&&n(f&&f.length>1||this.links.get(h).length>1),t.e=u>>1;let m=u&1;t.s=m?this.edges[t.e].len:0,t.d=(m?-1:1)*o,i&&i(t)}return o*(Math.abs(e)-r)}ahead(t,e,n){let i=[],r=t.e,o=t.s,a=t.d*e,l=0;for(;l<n&&i.length<200;){let c=this.edges[r],h=a>0?c.len-o:o,u=r*2+(a>0?1:0),f=this.links.get(u)||null;i.push({e:r,from:o,sign:a,d0:l,len:h,key:u,opts:f}),l+=h;let m=this.next(u);if(m<0){i.open=m===-2;break}r=m>>1,a=m&1?-1:1,o=m&1?this.edges[r].len:0}return i}leftRight(t){let e=this.links.get(t),n=t>>1,i=t&1,r=this.edges[n],o=this.at(n,i?r.len:0),a=i?1:-1,l=o.tx*a,c=o.tz*a;return e.filter(h=>this.edges[h>>1]).map(h=>{let u=e.indexOf(h),f=this.edges[h>>1],m=Math.min(30,f.len),p=this.at(h>>1,h&1?f.len-m:m);return{i:u,a:Math.atan2(l*(p.z-o.z)-c*(p.x-o.x),l*(p.x-o.x)+c*(p.z-o.z))}}).sort((h,u)=>h.a-u.a)}};var Ne=s=>new Ut(s),Ca=[[-14,Ne("#04070f"),Ne("#0b1220"),Ne("#5b6fa8"),.42,.3],[-5,Ne("#122146"),Ne("#4a4a66"),Ne("#6f7fb5"),.45,.42],[1,Ne("#2c4f8c"),Ne("#e79a62"),Ne("#ff9a55"),1.7,.8],[10,Ne("#2f6bb5"),Ne("#dcc9a8"),Ne("#ffd09a"),2.8,1],[28,Ne("#2767b8"),Ne("#bcd3e6"),Ne("#fff0d8"),3.4,1.05],[65,Ne("#1f5fb4"),Ne("#b5d0e8"),Ne("#fffaf0"),3.8,1.15]],Pa=class{constructor(t,e){this.scene=e,this.renderer=t,this.u={zen:{value:Ne("#2767b8")},hor:{value:Ne("#bcd3e6")},sunC:{value:Ne("#fff")},sun:{value:new V(0,1,0)},t:{value:0},night:{value:0},cloud:{value:.5},sivo:{value:0}},this.den=172,this.obl=.5,this.sivo=0,this.vis=4e4,this.biela=0;let n=new On({uniforms:this.u,side:pn,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 zen,hor,sunC,sun; uniform float t,night,cloud,sivo;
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
      }`});this.dome=new qt(new ar(1,48,24),n),this.dome.frustumCulled=!1,this.dome.renderOrder=-1e3,e.add(this.dome),e.fog=new ha(12375014,5e-5),this.sun=new Sa(16777215,3),this.sun.castShadow=!0,this.hemi=new ba(16777215,5925429,1),e.add(this.sun,this.sun.target,this.hemi);let i=this.sun.shadow;i.camera.near=1,i.camera.far=700,i.bias=-4e-4,i.normalBias=.05,this.pmrem=new sr(t),this.envScene=new $i,this.envDome=new qt(this.dome.geometry,n),this.envDome.frustumCulled=!1,this.envScene.add(this.envDome);let r=new qt(new or(50,24).rotateX(-Math.PI/2),new Ue({color:4872746}));r.position.y=-2,this.envGround=r,this.envScene.add(r),this.dir=new V}shadow(t,e){let n=this.sun.shadow,i=n.camera;this.half=e,n.mapSize.set(t,t),i.left=i.bottom=-e,i.right=i.top=e,i.updateProjectionMatrix(),n.map&&(n.map.dispose(),n.map=null),this.tiene=t>0,this.sun.castShadow=this.tiene&&this.sivo<.8}setHour(t){this.hour=t;let e=49.1*Math.PI/180,n=-23.44*Math.cos((this.den+10)/365*6.2832)*Math.PI/180,i=(t-(this.den>88&&this.den<299?12.72:11.72))*15*Math.PI/180,r=Math.sin(e)*Math.sin(n)+Math.cos(e)*Math.cos(n)*Math.cos(i),o=Math.asin(r),a=Math.atan2(Math.sin(i),Math.cos(i)*Math.sin(e)-Math.tan(n)*Math.cos(e)),l=o*180/Math.PI,c=1;for(;c<Ca.length-1&&Ca[c][0]<l;)c++;let h=Ca[c-1],u=Ca[c],f=Math.min(1,Math.max(0,(l-h[0])/(u[0]-h[0])));this.u.zen.value.lerpColors(h[1],u[1],f),this.u.hor.value.lerpColors(h[2],u[2],f),this.u.sunC.value.lerpColors(h[3],u[3],f);let m=this.sivo,p=(d,v)=>{let y=(d.r*.3+d.g*.59+d.b*.11)*v;d.r+=(y*.95-d.r)*m,d.g+=(y*.99-d.g)*m,d.b+=(y*1.06-d.b)*m};p(this.u.hor.value,.78),p(this.u.zen.value,1.55),this.u.sivo.value=m,this.u.cloud.value=this.obl;let x=Math.max(0,1-this.vis/5e3);this.u.zen.value.lerp(this.u.hor.value,x),this.scene.fog.density=Math.max(5e-5,1.73/this.vis);let g=l<-4?.7:Math.max(o,.035);this.dir.set(-Math.sin(a)*Math.cos(g),Math.sin(g),Math.cos(a)*Math.cos(g)).normalize(),this.u.sun.value.copy(this.dir),this.night=this.u.night.value=Math.min(1,Math.max(0,(2-l)/8)),this.sun.color.copy(this.u.sunC.value),this.sun.intensity=(h[4]+(u[4]-h[4])*f)*(1-.92*m),this.sun.castShadow=this.tiene&&m<.8,this.hemi.color.lerpColors(this.u.zen.value,this.u.hor.value,.6).lerp(this._n||(this._n=new Ut(4279142)),this.night*.55),this.hemi.intensity=(h[5]+(u[5]-h[5])*f)*1.25*(1+.8*m+Math.max(0,1-Math.abs(l-13)/20)*.75+this.night*(1.5+this.biela*1.4)),this.hemi.groundColor.setHex(5925429).lerp(this._w||(this._w=new Ut(11187396)),this.biela),this.scene.fog.color.copy(this.u.hor.value).lerp(this.u.zen.value,.22),this.envGround.material.color.setHex(4872746).lerp(this._w,this.biela*.8).multiplyScalar(.12+.88*(1-this.night)),this.env&&this.env.dispose(),this.env=this.pmrem.fromScene(this.envScene,0,.1,100),this.scene.environment=this.env.texture,this.scene.environmentIntensity=.45}update(t,e){this.u.t.value+=e;let n=this.half*2/this.sun.shadow.mapSize.x*8,i=t.getWorldDirection(this._f||(this._f=new V)).setY(0).normalize(),r=Math.round((t.position.x+i.x*this.half*.7)/n)*n,o=Math.round((t.position.z+i.z*this.half*.7)/n)*n;this.sun.target.position.set(r,Math.round(t.position.y-2),o),this.sun.position.copy(this.dir).multiplyScalar(350).add(this.sun.target.position)}};var ui={dom:"Dom",stanica:"Stani\u010Dn\xE1 budova",stavba:"Stavba",stoziar:"Trak\u010Dn\xFD sto\u017Eiar",znacka:"Zna\u010Dka pri trati",lampa:"Pouli\u010Dn\xE1 lampa",strom:"Strom",lavicka:"Lavi\u010Dka",lampast:"Lampa na n\xE1stupi\u0161ti",tabula:"Tabu\u013Ea s n\xE1zvom stanice",pristresok:"Pr\xEDstre\u0161ok",strecha:"Strecha n\xE1stupi\u0161\u0165a",zastavka:"Autobusov\xE1 zast\xE1vka",stlp:"Elektrick\xFD st\u013Ap",kontajner:"Kontajnery",most:"\u017Delezni\u010Dn\xFD most",cmost:"Cestn\xFD most",tunel:"Tunel",zarazadlo:"Zar\xE1\u017Eadlo",auto:"Zaparkovan\xE9 auto",balik:"Bal\xEDk slamy",nastupiste:"N\xE1stupi\u0161te",navestidlo:"N\xE1vestidlo",priecestie:"Priecestie",kolaj:"Ko\u013Eaj"},ud=["lavicka","lampast","tabula","pristresok","strecha"],fd=["zastavka","stlp","kontajner"],Fh=["dom","stanica","stavba","stoziar","znacka","lampa","strom",...ud,...fd],Cn={kolaje:1,trakcia:2,navestidla:3,stanice:4,domy:5,stromy:6,upravy:7},fr=5e3,Ia=20,Oh=s=>Math.floor(s[0]/1e7*Ia)+"_"+Math.floor(s[1]/1e7*Ia),eo=class{constructor(t,e,n){this.net=t,this.zoz=e||{},this.url=n||"",this.stv=new Map,this.nastav([])}nastav(t){this.U=new Map,this.g=new Map;for(let e of t)this.pridaj(e)}bunky(t){let e=Math.max(2,t.r||0),n=e/72e3*1e7,i=e/111e3*1e7,r=[];for(let o=Math.floor((t.p[0]-n)/fr);o<=Math.floor((t.p[0]+n)/fr);o++)for(let a=Math.floor((t.p[1]-i)/fr);a<=Math.floor((t.p[1]+i)/fr);a++)r.push(o+","+a);return r}pridaj(t){this.odober(t.k),this.U.set(t.k,t);for(let e of this.bunky(t))this.g.has(e)||this.g.set(e,[]),this.g.get(e).push(t)}odober(t){let e=this.U.get(t);if(!e)return null;this.U.delete(t);for(let n of this.bunky(e)){let i=(this.g.get(n)||[]).filter(r=>r.k!==t);i.length?this.g.set(n,i):this.g.delete(n)}return e}gps(t,e){let n=this.net.raw;return[Math.round((n.lon+t/n.kx)*1e7),Math.round((n.lat-e/n.ky)*1e7)]}naj(t,e,n){if(!this.g.size)return null;let[i,r]=this.gps(e,n),o=this.g.get(Math.floor(i/fr)+","+Math.floor(r/fr));if(!o)return null;let a=this.net.raw;for(let l of o)if(l.t==="skry"&&l.d===t&&Math.hypot((l.p[0]-i)/1e7*a.kx,(l.p[1]-r)/1e7*a.ky)<=(l.r||1.6))return l;return null}skr(t,e,n){return!!this.naj(t,e,n)}load(t,e,n,i){let r=[];for(let o in this.zoz){if(this.stv.has(o))continue;let[a,l]=o.split("_").map(Number),c=this.net.X((a+.5)/Ia*1e7),h=this.net.Z((l+.5)/Ia*1e7);Math.max(Math.abs(c-t),Math.abs(h-e))>n+3e3||(this.stv.set(o,1),r.push(fetch(this.url+o+"?v="+this.zoz[o]).then(u=>{if(!u.ok)throw new Error(u.status);return u.json()}).then(u=>{for(let f of u)this.pridaj(f);i&&i(u)}).catch(()=>{setTimeout(()=>this.stv.delete(o),8e3)})))}return Promise.all(r)}};function Bh(s,t,e,n=1e9,i=0,r=0){for(let o of e){let a=s.net.X(o.p[0]),l=s.net.Z(o.p[1]);Math.hypot(a-i,l-r)<n&&Tv(s,t,a,l,(o.r||1)+(ud.includes(o.d)?30:6))}t.okolie&&e.some(o=>fd.includes(o.d))&&t.okolie.obnov()}function Tv(s,t,e,n,i=2){for(let o=Math.floor((e-i)/200);o<=Math.floor((e+i)/200);o++)for(let a=Math.floor((n-i)/200);a<=Math.floor((n+i)/200);a++){let l=o+","+a,c=s.loaded.get(l);c&&(s.dispose(c),s.loaded.delete(l));let h=t.ch.get(l);h&&(t.drop(h),t.ch.delete(l))}t.trees.last=null}var Ki=new Ut,xe=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,i,r){if(!r){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];r=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];let l=Math.hypot(...r)||1;r=[r[0]/l,r[1]/l,r[2]/l]}Ki.set(i);for(let o of[t,e,n])this.p.push(o[0],o[1],o[2]),this.n.push(r[0],r[1],r[2]),this.c.push(Ki.r,Ki.g,Ki.b)}quad(t,e,n,i,r){this.tri(t,e,n,r),this.tri(t,n,i,r)}geo(t,e,n){let i=t.index?t.toNonIndexed():t;n&&(i=(i===t?t.clone():i).applyMatrix4(n));let r=i.attributes.position,o=i.attributes.normal;Ki.set(e);for(let a=0;a<r.count;a++)this.p.push(r.getX(a),r.getY(a),r.getZ(a)),this.n.push(o.getX(a),o.getY(a),o.getZ(a)),this.c.push(Ki.r,Ki.g,Ki.b);return this}box(t,e,n,i,r,o,a,l=0,c=0){return this.geo(new Mn(i,r,o),a,new Qt().makeRotationFromEuler(new Ge(c,l,0,"YXZ")).setPosition(t,e,n))}rod(t,e,n,i,r=6){let o=new V(...t),a=new V(...e),l=a.clone().sub(o),c=l.length();return this.geo(new Hn(n,n,c,r),i,new Qt().compose(o.add(a).multiplyScalar(.5),new ze().setFromUnitVectors(new V(0,1,0),l.normalize()),new V(1,1,1)))}get empty(){return!this.p.length}build(){let t=new se;return t.setAttribute("position",new St(this.p,3)),t.setAttribute("normal",new St(this.n,3)),t.setAttribute("color",new St(this.c,3)),t}};var Vh=(s,t=64,e=64)=>{let n=document.createElement("canvas");n.width=t,n.height=e,s(n.getContext("2d"),t,e);let i=new We(n);return i.colorSpace=be,i},no=Vh(s=>{let t=s.createRadialGradient(32,32,1,32,32,31);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.14)"),t.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=t,s.fillRect(0,0,64,64)}),dd=Vh((s,t,e)=>{for(let n=0;n<e;n++){let i=1-n/e,r=(.16+.34*i)*t,o=s.createLinearGradient(t/2-r,0,t/2+r,0),a=Math.pow(1-i,1.4)*.8;o.addColorStop(0,"rgba(255,240,210,0)"),o.addColorStop(.5,`rgba(255,240,210,${a})`),o.addColorStop(1,"rgba(255,240,210,0)"),s.fillStyle=o,s.fillRect(0,n,t,1)}},64,128),Av=Vh((s,t,e)=>{for(let n=0;n<9;n++){let i=(n+.5)*t/9;for(let r=0;r<e;r++){let o=r/e;s.fillStyle=`rgba(255,214,150,${.75*(1-o)**1.6})`,s.fillRect(i-t/26*(1+o*.7),r,t/13*(1+o*.7),1)}}},256,64),Qi=s=>({transparent:!0,depthWrite:!1,blending:Ko,fog:!1,...s}),l_=new Zr(Qi({map:no,color:16773327})),h_=new Zr(Qi({map:no,color:16722456})),u_=new Ue(Qi({map:dd,side:He})),f_=new Ue(Qi({map:Av,side:He,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),d_=(()=>{let s=[],t=[],e=[];for(let i of[-1,1]){let r=s.length/3;s.push(i*1.5,-.12,-11,i*1.5,-.12,11,i*5.6,-.5,11,i*5.6,-.5,-11),t.push(0,1,1,1,1,0,0,0),e.push(r,r+1,r+2,r,r+2,r+3)}let n=new se;return n.setAttribute("position",new St(s,3)),n.setAttribute("uv",new St(t,2)),n.setIndex(e),n})();var p_=new V;function pd(s,t){let e=new tn(4.6,17).rotateX(-Math.PI/2).translate(0,.09,-8.8),n=new Rn(e,new Ue(Qi({map:dd,opacity:.5,side:He,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),t);n.count=0,n.frustumCulled=!1,n.renderOrder=2;let i=new se,r=new Float32Array(t*12),o=new Float32Array(t*12);i.setAttribute("position",new Ve(r,3)),i.setAttribute("color",new Ve(o,3)),i.setDrawRange(0,0);let a=new rr({map:no,size:1.7,vertexColors:!0,...Qi({})});a.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,4.0);
#include <logdepthbuf_vertex>`)};let l=new $r(i,a);l.frustumCulled=!1,s.add(n,l);let c=0,h=0;return{zac(u,f){c=h=0;for(let m of[n,l])m.position.set(u,0,f)},auto(u,f,m,p,x,g,d,v,y){if(c>=t)return;n.setMatrixAt(c++,u);let _=(v*x+y*g)/(Math.hypot(v,y)||1),w=_>0,M=w?1:-1,T=Math.min(1,Math.abs(_)*1.6);for(let E of[-.66,.66])r.set([f+x*d*M-g*E,m+(w?.66:.8),p+g*d*M+x*E],h*3),o.set(w?[T,T*.92,T*.74]:[T*.75,T*.08,T*.04],h*3),h++},hotovo(){n.count=c,n.instanceMatrix.needsUpdate=!0,i.setDrawRange(0,h),i.attributes.position.needsUpdate=i.attributes.color.needsUpdate=!0}}}var La=new rr({map:no,color:16763267,size:6,...Qi({})});La.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,7.0);
#include <logdepthbuf_vertex>`)};var Hh=new Ue(Qi({map:no,color:16758629,opacity:.42,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));function Da(s){let t=new Ie,e=new Float32Array(s.length*3),n=[],i=[],r=[],o=9;s.forEach(([h,u,f,m],p)=>{e.set([h,u,f],p*3);let x=n.length/3;Array.isArray(m[0])?n.push(...m[0],...m[1],...m[2],...m[3]):n.push(h-o,m[0]+.14,f-o,h+o,m[1]+.14,f-o,h+o,m[2]+.14,f+o,h-o,m[3]+.14,f+o),i.push(0,0,1,0,1,1,0,1),r.push(x,x+2,x+1,x,x+3,x+2)});let a=new se;a.setAttribute("position",new Ve(e,3));let l=new se;l.setAttribute("position",new St(n,3)),l.setAttribute("uv",new St(i,2)),l.setIndex(r);let c=new qt(l,Hh);return c.renderOrder=1,t.add(new $r(a,La),c),t}function md(s){let t=s>.35;La.visible=Hh.visible=t,La.opacity=Math.min(1,s*1.1),Hh.opacity=s*.95}var gd=s=>s<4.5?.05:s<7.5?.05+(s-4.5)/3*.35:s<15?.16:s<18?.16+(s-15)/3*.44:s<21.5?.6:.6-(s-21.5)/2.5*.52;function ei(s,t){this.x=s,this.y=t}ei.prototype={clone(){return new ei(this.x,this.y)},add(s){return this.clone()._add(s)},sub(s){return this.clone()._sub(s)},multByPoint(s){return this.clone()._multByPoint(s)},divByPoint(s){return this.clone()._divByPoint(s)},mult(s){return this.clone()._mult(s)},div(s){return this.clone()._div(s)},rotate(s){return this.clone()._rotate(s)},rotateAround(s,t){return this.clone()._rotateAround(s,t)},matMult(s){return this.clone()._matMult(s)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(s){return this.x===s.x&&this.y===s.y},dist(s){return Math.sqrt(this.distSqr(s))},distSqr(s){let t=s.x-this.x,e=s.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(s){return Math.atan2(this.y-s.y,this.x-s.x)},angleWith(s){return this.angleWithSep(s.x,s.y)},angleWithSep(s,t){return Math.atan2(this.x*t-this.y*s,this.x*s+this.y*t)},_matMult(s){let t=s[0]*this.x+s[1]*this.y,e=s[2]*this.x+s[3]*this.y;return this.x=t,this.y=e,this},_add(s){return this.x+=s.x,this.y+=s.y,this},_sub(s){return this.x-=s.x,this.y-=s.y,this},_mult(s){return this.x*=s,this.y*=s,this},_div(s){return this.x/=s,this.y/=s,this},_multByPoint(s){return this.x*=s.x,this.y*=s.y,this},_divByPoint(s){return this.x/=s.x,this.y/=s.y,this},_unit(){return this._div(this.mag()),this},_perp(){let s=this.y;return this.y=this.x,this.x=-s,this},_rotate(s){let t=Math.cos(s),e=Math.sin(s),n=t*this.x-e*this.y,i=e*this.x+t*this.y;return this.x=n,this.y=i,this},_rotateAround(s,t){let e=Math.cos(s),n=Math.sin(s),i=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=i,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:ei};ei.convert=function(s){if(s instanceof ei)return s;if(Array.isArray(s))return new ei(+s[0],+s[1]);if(s.x!==void 0&&s.y!==void 0)return new ei(+s.x,+s.y);throw new Error("Expected [x, y] or {x, y} point format")};var za=class{constructor(t,e,n,i,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=i,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=i[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],i,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),i&&n.push(i),i=[new ei(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),i&&i.push(new ei(a,l));else if(r===7)i&&i.push(i[0].clone());else throw new Error(`unknown command ${r}`)}return i&&n.push(i),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,i=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(i<=0){let u=t.readVarint();if(n=u&7,i=u>>3,i===0)continue}if(i--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let i=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(f){return[(f.x+r)*360/i-180,360/Math.PI*Math.atan(Math.exp((1-(f.y+o)*2/i)*Math.PI))-90]}function c(f){return f.map(l)}let h;if(this.type===1){let f=[];for(let p of a)f.push(p[0]);let m=c(f);h=f.length===1?{type:"Point",coordinates:m[0]}:{type:"MultiPoint",coordinates:m}}else if(this.type===2){let f=a.map(c);h=f.length===1?{type:"LineString",coordinates:f[0]}:{type:"MultiLineString",coordinates:f}}else if(this.type===3){let f=Rv(a),m=[];for(let p of f)m.push(p.map(c));h=m.length===1?{type:"Polygon",coordinates:m[0]}:{type:"MultiPolygon",coordinates:m}}else throw new Error("unknown feature type");let u={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(u.id=this.id),u}};za.types=["Unknown","Point","LineString","Polygon"];function Rv(s){let t=s.length;if(t<=1)return[s];let e=[],n,i;for(let r=0;r<t;r++){let o=Cv(s[r]);o!==0&&(i===void 0&&(i=o<0),i===o<0?(n&&e.push(n),n=[s[r]]):n&&n.push(s[r]))}return n&&e.push(n),e}function Cv(s){let t=0;for(let e=0,n=s.length,i=n-1,r,o;e<n;i=e++)r=s[e],o=s[i],t+=(o.x-r.x)*(r.y+o.y);return t}var Gh=class{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){let n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push(Pv(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new za(this._pbf,e,this.extent,this._keys,this._values)}};function Pv(s){let t=null,e=s.readVarint()+s.pos;for(;s.pos<e;){let n=s.readVarint();t=n===10?s.readString():n===21?s.readFloat():n===25?s.readDouble():n===32?s.readVarint64():n===40?s.readVarint():n===48?s.readSVarint():n===56?s.readBoolean():(s.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}var ka=class{constructor(t,e=t.length){let n=Object.create(null);for(;t.pos<e;){let i=t.readVarint();if(i===26){let r=new Gh(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(i)}this.layers=n}};var xd=23283064365386963e-26,Iv=12,vd=typeof TextDecoder>"u"?null:new TextDecoder("utf-8"),Wh=0,Ua=1,io=2,Na=5,so=class{constructor(t=new Uint8Array(16)){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer),this.pos=0,this.type=0,this.length=this.buf.length}readFields(t,e,n=this.length){for(;this.pos<n;){let i=this.readVarint(),r=i>>3,o=this.pos;this.type=i&7,t(r,e,this),this.pos===o&&this.skip(i)}return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,n,i;return i=e[this.pos++],n=i&127,i<128||(i=e[this.pos++],n|=(i&127)<<7,i<128)||(i=e[this.pos++],n|=(i&127)<<14,i<128)||(i=e[this.pos++],n|=(i&127)<<21,i<128)?n:(i=e[this.pos],n|=(i&15)<<28,Lv(n,t,this))}readVarint64(){return this.readVarint(!0)}readSVarint(){let t=this.readVarint();return t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=Iv&&vd?vd.decode(this.buf.subarray(e,t)):Xv(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let n=this.readPackedEnd();for(;this.pos<n;)t.push(this.readVarint(e));return t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===io?this.readVarint()+this.pos:this.pos+1}skip(t){let e=t&7;if(e===Wh)for(;this.buf[this.pos++]>127;);else if(e===io)this.pos=this.readVarint()+this.pos;else if(e===Na)this.pos+=4;else if(e===Ua)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}writeTag(t,e){this.writeVarint(t<<3|e)}realloc(t){let e=this.length||16;for(;e<this.pos+t;)e*=2;if(e!==this.length){let n=new Uint8Array(e);n.set(this.buf),this.buf=n,this.dataView=new DataView(n.buffer),this.length=e}}finish(){return this.length=this.pos,this.pos=0,this.buf.subarray(0,this.length)}writeFixed32(t){this.realloc(4),this.dataView.setInt32(this.pos,t,!0),this.pos+=4}writeSFixed32(t){this.realloc(4),this.dataView.setInt32(this.pos,t,!0),this.pos+=4}writeFixed64(t){this.realloc(8),this.dataView.setInt32(this.pos,t&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(t*xd),!0),this.pos+=8}writeSFixed64(t){this.realloc(8),this.dataView.setInt32(this.pos,t&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(t*xd),!0),this.pos+=8}writeVarint(t){if(t=+t||0,t>268435455||t<0){Dv(t,this);return}this.realloc(4),this.buf[this.pos++]=t&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=(t>>>=7)&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=(t>>>=7)&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=t>>>7&127)))}writeSVarint(t){this.writeVarint(t<0?-t*2-1:t*2)}writeBoolean(t){this.writeVarint(+t)}writeString(t){t=String(t),this.realloc(t.length*4),this.pos++;let e=this.pos;this.pos=qv(this.buf,t,this.pos);let n=this.pos-e;n>=128&&yd(e,n,this),this.pos=e-1,this.writeVarint(n),this.pos+=n}writeFloat(t){this.realloc(4),this.dataView.setFloat32(this.pos,t,!0),this.pos+=4}writeDouble(t){this.realloc(8),this.dataView.setFloat64(this.pos,t,!0),this.pos+=8}writeBytes(t){let e=t.length;this.writeVarint(e),this.realloc(e);for(let n=0;n<e;n++)this.buf[this.pos++]=t[n]}writeRawMessage(t,e){this.pos++;let n=this.pos;t(e,this);let i=this.pos-n;i>=128&&yd(n,i,this),this.pos=n-1,this.writeVarint(i),this.pos+=i}writeMessage(t,e,n){this.writeTag(t,io),this.writeRawMessage(e,n)}writePackedVarint(t,e){e.length&&this.writeMessage(t,Uv,e)}writePackedSVarint(t,e){e.length&&this.writeMessage(t,Nv,e)}writePackedBoolean(t,e){e.length&&this.writeMessage(t,Bv,e)}writePackedFloat(t,e){e.length&&this.writeMessage(t,Fv,e)}writePackedDouble(t,e){e.length&&this.writeMessage(t,Ov,e)}writePackedFixed32(t,e){e.length&&this.writeMessage(t,Hv,e)}writePackedSFixed32(t,e){e.length&&this.writeMessage(t,Vv,e)}writePackedFixed64(t,e){e.length&&this.writeMessage(t,Gv,e)}writePackedSFixed64(t,e){e.length&&this.writeMessage(t,Wv,e)}writeBytesField(t,e){this.writeTag(t,io),this.writeBytes(e)}writeFixed32Field(t,e){this.writeTag(t,Na),this.writeFixed32(e)}writeSFixed32Field(t,e){this.writeTag(t,Na),this.writeSFixed32(e)}writeFixed64Field(t,e){this.writeTag(t,Ua),this.writeFixed64(e)}writeSFixed64Field(t,e){this.writeTag(t,Ua),this.writeSFixed64(e)}writeVarintField(t,e){this.writeTag(t,Wh),this.writeVarint(e)}writeSVarintField(t,e){this.writeTag(t,Wh),this.writeSVarint(e)}writeStringField(t,e){this.writeTag(t,io),this.writeString(e)}writeFloatField(t,e){this.writeTag(t,Na),this.writeFloat(e)}writeDoubleField(t,e){this.writeTag(t,Ua),this.writeDouble(e)}writeBooleanField(t,e){this.writeVarintField(t,+e)}};function Lv(s,t,e){let n=e.buf,i,r;if(r=n[e.pos++],i=(r&112)>>4,r<128||(r=n[e.pos++],i|=(r&127)<<3,r<128)||(r=n[e.pos++],i|=(r&127)<<10,r<128)||(r=n[e.pos++],i|=(r&127)<<17,r<128)||(r=n[e.pos++],i|=(r&127)<<24,r<128)||(r=n[e.pos++],i|=(r&1)<<31,r<128))return dr(s,i,t);throw new Error("Expected varint not more than 10 bytes")}function dr(s,t,e){return e?t*4294967296+(s>>>0):(t>>>0)*4294967296+(s>>>0)}function Dv(s,t){let e,n;if(s>=0?(e=s%4294967296|0,n=s/4294967296|0):(e=~(-s%4294967296),n=~(-s/4294967296),e^4294967295?e=e+1|0:(e=0,n=n+1|0)),s>=18446744073709552e3||s<-18446744073709552e3)throw new Error("Given varint doesn't fit into 10 bytes");t.realloc(10),zv(e,n,t),kv(n,t)}function zv(s,t,e){e.buf[e.pos++]=s&127|128,s>>>=7,e.buf[e.pos++]=s&127|128,s>>>=7,e.buf[e.pos++]=s&127|128,s>>>=7,e.buf[e.pos++]=s&127|128,s>>>=7,e.buf[e.pos]=s&127}function kv(s,t){let e=(s&7)<<4;t.buf[t.pos++]|=e|((s>>>=3)?128:0),s&&(t.buf[t.pos++]=s&127|((s>>>=7)?128:0),s&&(t.buf[t.pos++]=s&127|((s>>>=7)?128:0),s&&(t.buf[t.pos++]=s&127|((s>>>=7)?128:0),s&&(t.buf[t.pos++]=s&127|((s>>>=7)?128:0),s&&(t.buf[t.pos++]=s&127)))))}function yd(s,t,e){let n=t<=16383?1:t<=2097151?2:t<=268435455?3:Math.floor(Math.log(t)/(Math.LN2*7));e.realloc(n);for(let i=e.pos-1;i>=s;i--)e.buf[i+n]=e.buf[i]}function Uv(s,t){for(let e=0;e<s.length;e++)t.writeVarint(s[e])}function Nv(s,t){for(let e=0;e<s.length;e++)t.writeSVarint(s[e])}function Fv(s,t){for(let e=0;e<s.length;e++)t.writeFloat(s[e])}function Ov(s,t){for(let e=0;e<s.length;e++)t.writeDouble(s[e])}function Bv(s,t){for(let e=0;e<s.length;e++)t.writeBoolean(s[e])}function Hv(s,t){for(let e=0;e<s.length;e++)t.writeFixed32(s[e])}function Vv(s,t){for(let e=0;e<s.length;e++)t.writeSFixed32(s[e])}function Gv(s,t){for(let e=0;e<s.length;e++)t.writeFixed64(s[e])}function Wv(s,t){for(let e=0;e<s.length;e++)t.writeSFixed64(s[e])}function Xv(s,t,e){let n="",i=t;for(;i<e;){let r=s[i],o=null,a=r>239?4:r>223?3:r>191?2:1;if(i+a>e)break;let l,c,h;a===1?r<128&&(o=r):a===2?(l=s[i+1],(l&192)===128&&(o=(r&31)<<6|l&63,o<=127&&(o=null))):a===3?(l=s[i+1],c=s[i+2],(l&192)===128&&(c&192)===128&&(o=(r&15)<<12|(l&63)<<6|c&63,(o<=2047||o>=55296&&o<=57343)&&(o=null))):a===4&&(l=s[i+1],c=s[i+2],h=s[i+3],(l&192)===128&&(c&192)===128&&(h&192)===128&&(o=(r&15)<<18|(l&63)<<12|(c&63)<<6|h&63,(o<=65535||o>=1114112)&&(o=null))),o===null?(o=65533,a=1):o>65535&&(o-=65536,n+=String.fromCharCode(o>>>10&1023|55296),o=56320|o&1023),n+=String.fromCharCode(o),i+=a}return n}function qv(s,t,e){for(let n=0,i,r;n<t.length;n++){if(i=t.charCodeAt(n),i>55295&&i<57344)if(r)if(i<56320){s[e++]=239,s[e++]=191,s[e++]=189,r=i;continue}else i=r-55296<<10|i-56320|65536,r=null;else{i>56319||n+1===t.length?(s[e++]=239,s[e++]=191,s[e++]=189):r=i;continue}else r&&(s[e++]=239,s[e++]=191,s[e++]=189,r=null);i<128?s[e++]=i:(i<2048?s[e++]=i>>6|192:(i<65536?s[e++]=i>>12|224:(s[e++]=i>>18|240,s[e++]=i>>12&63|128),s[e++]=i>>6&63|128),s[e++]=i&63|128)}return e}var Yv="https://tiles.openfreemap.org/planet",Zv="https://tiles.mapterhorn.com",$v={landcover:1,landuse:1,water:1,waterway:1,transportation:1,building:1,poi:1},Fa=class{constructor(t){this.lat0=t.lat,this.lon0=t.lon,this.kx=t.kx,this.ky=t.ky,this.h0=t.h0,this.v=new Map,this.d=new Map,this.bytes=0,this.fail=0,this.tpl=fetch(Yv).then(e=>e.json()).then(e=>e.tiles[0]).catch(()=>null)}tx(t,e){return(this.lon0+t/this.kx+180)/360*2**e}ty(t,e){let n=(this.lat0-t/this.ky)*Math.PI/180;return(1-Math.asinh(Math.tan(n))/Math.PI)/2*2**e}mx(t,e){return(t/2**e*360-180-this.lon0)*this.kx}mz(t,e){return-(Math.atan(Math.sinh(Math.PI*(1-2*t/2**e)))*180/Math.PI-this.lat0)*this.ky}get(t,e,n,i,r){let o=n+"/"+i+"/"+r,a=t.get(o);if(!a){a={ok:0,x:i,y:r,z:n,at:performance.now()},t.set(o,a);let l=c=>this[e](n,i,r).then(h=>{a.data=h,a.ok=1}).catch(h=>{if(c<2&&!/404/.test(h.message))return new Promise(u=>setTimeout(u,1500*(c+1))).then(()=>l(c+1));a.ok=-1,this.fail++});a.p=l(0)}return a}vec(t,e,n){return this.get(this.v,"loadVec",t,e,n)}dem(t,e,n){return this.get(this.d,"loadDem",t,e,n)}async loadDem(t,e,n){let i=await fetch(`${Zv}/${t}/${e}/${n}.webp`);if(!i.ok&&t===14){let f=this.dem(12,e>>2,n>>2);if(await f.p,f.ok!==1)throw new Error("404");let m=f.data.h,p=(e&3)*128,x=(n&3)*128;return{up:1,at:(g,d)=>{let v=Math.min(510.99,p+g/4),y=Math.min(510.99,x+d/4),_=Math.floor(v),w=Math.floor(y),M=v-_,T=y-w,E=w*512+_;return(m[E]*(1-M)+m[E+1]*M)*(1-T)+(m[E+512]*(1-M)+m[E+513]*M)*T}}}if(!i.ok)throw new Error("HTTP "+i.status);let r=await i.blob();this.bytes+=r.size;let o=await createImageBitmap(r,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),a=o.width,l=document.createElement("canvas");l.width=l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(o,0,0),o.close();let h=c.getImageData(0,0,a,a).data,u=new Float32Array(a*a);for(let f=0;f<u.length;f++)u[f]=h[f*4]*256+h[f*4+1]+h[f*4+2]/256-32768-this.h0;if(t===14)for(let f=0;f<2;f++){let m=new Float32Array(a),p=f?a:1,x=f?1:a;for(let g=0;g<a;g++){for(let d=0;d<a;d++)m[d]=u[g*x+d*p];for(let d=0;d<a;d++){let v=y=>m[y<0?0:y>=a?a-1:y];u[g*x+d*p]=(v(d-3)+v(d-2)*2+v(d-1)*3+m[d]*4+v(d+1)*3+v(d+2)*2+v(d+3))/16}}}return{n:a,h:u}}async loadVec(t,e,n){let i=await this.tpl;if(!i)throw new Error("404 mapa");let r=await fetch(i.replace("{z}",t).replace("{x}",e).replace("{y}",n));if(!r.ok)throw new Error("HTTP "+r.status);let o=await r.arrayBuffer();this.bytes+=o.byteLength;let a=new ka(new so(o)),l={};for(let c of Object.keys(a.layers)){if(!$v[c])continue;let h=a.layers[c],u=l[c]=[],f=h.extent;for(let m=0;m<h.length;m++){let p=h.feature(m),x=p.properties;if(!(c==="poi"&&x.class!=="place_of_worship"))for(let g of Kv(p.loadGeometry(),p.type)){let d=1e9,v=-1e9,y=1e9,_=-1e9,w=g.map(M=>{let T=new Float32Array(M.length*2);return M.forEach((E,S)=>{let b=this.mx(e+E.x/f,t),C=this.mz(n+E.y/f,t);T[2*S]=b,T[2*S+1]=C,b<d&&(d=b),b>v&&(v=b),C<y&&(y=C),C>_&&(_=C)}),T});u.push({t:p.type,c:x.class||"",s:x.subclass||"",b:x.brunnel||"",h:x.render_height||0,o:Math.sign(x.oneway||0),pe:x.class==="service"&&x.foot==="yes"&&x.bicycle==="yes"?1:0,za:x.access==="no"?1:0,r:w,x0:d,x1:v,z0:y,z1:_})}}c==="transportation"&&t===14&&Jv(u),await new Promise(m=>setTimeout(m))}return l}prune(t,e,n){for(let i of[this.v,this.d])for(let[r,o]of i)o.z===14&&o.ok&&Math.max(Math.abs(o.x+.5-this.tx(t,14)),Math.abs(o.y+.5-this.ty(e,14)))>n&&i.delete(r)}},jv={motorway:1,trunk:1,primary:1,secondary:1,tertiary:1,minor:1,service:1};function Jv(s){let t=new Map,e=(i,r)=>i+","+r,n=s.filter(i=>i.t===2);for(let i of n)for(let r of i.r){let o=r.length/2;for(let a=0;a<o;a++){let l=e(r[2*a],r[2*a+1]),c=a===0||a===o-1,h=t.get(l);h||t.set(l,h={n:0,kon:0,dva:0}),c&&(h.kon=1),jv[i.c]&&(h.n+=c?1:2,i.o||(h.dva=1))}}for(let i of n)for(let r=0;r<i.r.length;r++){let o=i.r[r],a=o.length/2,l=t.get(e(o[0],o[1])),c=t.get(e(o[2*a-2],o[2*a-1]));if(i.uz=[l.n>2,c.n>2],i.zuz=[!!i.o&&!!l.dva,!!i.o&&!!c.dva],a<3)continue;let h=[o[0],o[1]];for(let u=1;u<a-1;u++){let f=o[2*u],m=o[2*u+1],p=o[2*u-2]-f,x=o[2*u-1]-m,g=o[2*u+2]-f,d=o[2*u+3]-m,v=Math.hypot(p,x),y=Math.hypot(g,d),_=(p*g+x*d)/(v*y||1);if(t.get(e(f,m)).kon||_<-.9995||v<1||y<1){h.push(f,m);continue}let w=Math.min(v*.48,y*.48,16),M=[f+p/v*w,m+x/v*w],T=[f+g/y*w,m+d/y*w],E=_<-.985?3:6;for(let S=0;S<=E;S++){let b=S/E,C=1-b;h.push(C*C*M[0]+2*C*b*f+b*b*T[0],C*C*M[1]+2*C*b*m+b*b*T[1])}}h.push(o[2*a-2],o[2*a-1]),i.r[r]=Float32Array.from(h)}}function ro(s,t,e){let n=s.length/2,i=[0];for(let a=1;a<n;a++)i.push(i[a-1]+Math.hypot(s[2*a]-s[2*a-2],s[2*a+1]-s[2*a-1]));let r=i[n-1]-e,o=[];if(r-t<.05)return o;for(let a=1;a<n;a++){let l=i[a]-i[a-1]||1e-9,c=Math.max(t,i[a-1]),h=Math.min(r,i[a]);if(h<=c)continue;let u=f=>{let m=(f-i[a-1])/l;o.push(s[2*a-2]+(s[2*a]-s[2*a-2])*m,s[2*a-1]+(s[2*a+1]-s[2*a-1])*m)};o.length||u(c),u(h)}return o.L=i[n-1],o}function Kv(s,t){if(t!==3)return s.map(n=>[n]);let e=[];for(let n of s){let i=0;for(let r=0;r<n.length-1;r++)i+=n[r].x*n[r+1].y-n[r+1].x*n[r].y;i>0||!e.length?e.push([n]):e[e.length-1].push(n)}return e}function Ri(s){if(s.path)return s.path;let t=s.path=new Path2D;for(let e of s.r){t.moveTo(e[0],e[1]);for(let n=2;n<e.length;n+=2)t.lineTo(e[n],e[n+1]);s.t===3&&t.closePath()}return t}var qh={leto:[["#b39a50",1.9,"#bfa353"],["#c0a75c",2,"#c9ad5c"],["#4f6a2b",2.7,"#557a2a",.75],["#a8a057",1.6,"#b0a558"],["#5a7a30",1.1,"#5f8a2e"],["#b49c62",.42,"#bfa566",.25,"balik"],["#a8922c",1.6,"#d6ae1e",.75],["#54682f",.9,"#4f7a2c",.75],["#7a6146",0]],jar:[["#4f8430",.9,"#4f9a2c",.25],["#5c9038",.75,"#5fa534",.25],["#765d43",0],["#c6b01f",1.8,"#e0c61c",.5],["#806749",0],["#568a32",.9,"#58963a"],["#7a6245",.4,"#5fa03a",.75],["#649540",.7,"#68a83c",.25],["#6b5540",0]],jesen:[["#a58f5b",.42,"#b59a5c",.25,"balik"],["#654f39",0],["#5a4634",0],["#94793f",2.5,"#a5864a",.75],["#6a6b3a",.32,"#5f9036",.25],["#5f7a38",.4,"#5a9434",.25],["#64783a",.8,"#6d8238"],["#705840",0],["#ab9560",.4,"#b89e62",.25]],zima:[["#58452f",0],["#64503a",0],["#5a6a38",.34,"#4f7a30",.25],["#4f6434",.36,"#4a7430",.25],["#948055",.4,"#a88f58",.25],["#87734a",.36,"#9c8450",.25],["#6f6a42",.45,"#7c7444"],["#523f2d",0],["#7d6845",.4,"#8f7748",.75]]},ts=qh.leto,Md=()=>"juh",bd=s=>{Md=s},Qv=[0,1,4,-1,4,5,-1,7,-1,8,-1,0,5,-1],ty=[0,1,2,3,2,5,6,7,8,2,6,0],Sd=s=>{ts=qh[s]||qh.leto},Xh={residential:"#6d7b40",industrial:"#85827a",commercial:"#8a877e",retail:"#8a877e",quarry:"#a39a88",cemetery:"#62774a",school:"#788347",hospital:"#788347",kindergarten:"#788347",pitch:"#4c8a37",stadium:"#4c8a37",playground:"#8a8a55",railway:"#7d7566",bus_station:"#6a6a6a",dam:"#8e8c84",track:"#a5613f",military:"#6b7a45",parking:"#5a5b5d",parking_strk:"#918a7c"},we={motorway:11,trunk:9,primary:8,secondary:7,tertiary:6.5,minor:5.4,service:4,track:2.8,path:1.6,chodnik:1.9},Ci=s=>s.o&&we[s.c]>=5.4&&we[s.c]<=8?we[s.c]*.5+1.5:we[s.c];function ey(s){if(s.kl)return s.kl;let t=s.kl=[],e=we[s.c]-Ci(s);if(e<=0||!s.zuz)return t;let n=14;for(let i of s.r)for(let r of[0,1]){if(!s.zuz[r])continue;let o=ro(i,0,0).L||0,a=Math.min(21,o*.45),l=a/n;for(let c=0;c<n;c++){let h=c*l,u=o-h-l*1.3,f=r?ro(i,u,h):ro(i,h,u),m=1-(c+.5)/n;if(f.length<4)continue;let p=new Path2D;p.moveTo(f[0],f[1]);for(let x=2;x<f.length;x+=2)p.lineTo(f[x],f[x+1]);t.push([p,e*m*m*(3-2*m)])}}return t}function ny(s){if(s.sc)return s.sc;let t=s.sc=new Path2D;for(let e of s.r){let n=ro(e,s.uz&&s.uz[0]?7:0,s.uz&&s.uz[1]?7:0);for(let i=0;i<n.length;i+=2)i?t.lineTo(n[i],n[i+1]):t.moveTo(n[0],n[1])}return t}var _d={motorway:"#5a5b5e",trunk:"#5c5d60",primary:"#5e5f61",secondary:"#626263",tertiary:"#666665",minor:"#6d6c69",service:"#787570",track:"#84745a",path:"#93876e",chodnik:"#8d8b86"};function Ed(s,t,e,n,i,r,o,a,l){let c=e/r,h=d=>{d.setTransform(1,0,0,1,0,0),d.globalAlpha=1};h(s),h(t),s.fillStyle="#5d7a2f",s.fillRect(0,0,e,e),t.fillStyle="#ff0000",t.fillRect(0,0,e,e),s.setTransform(c,0,0,c,-n*c,-i*c),t.setTransform(c,0,0,c,-n*c,-i*c),s.lineCap=t.lineCap="round",s.lineJoin=t.lineJoin="round";let u=(d,v)=>{for(let y of o)for(let _ of y[d]||[])_.x1>n-8&&_.x0<n+r+8&&_.z1>i-8&&_.z0<i+r+8&&v(_)},f=(d,v,y)=>{let _=Ri(d);s.fillStyle=v,s.fill(_,"evenodd"),y&&(t.fillStyle=y,t.fill(_,"evenodd"))};u("landuse",d=>{d.t===3&&Xh[d.c]&&f(d,Xh[d.c],d.c==="residential"||d.c==="cemetery"||d.c==="school"?"#d00000":"#000000")});let m=d=>u("landcover",v=>{v.t!==3||(v.c==="wood"?2:v.c==="farmland"?0:1)!==d||(v.c==="wood"?f(v,"#3b4423","#0000ff"):v.c==="farmland"?$h(s,t,v,n,i,r,l):v.c==="rock"||v.c==="sand"?f(v,"#94907f","#000000"):v.c==="wetland"?f(v,"#5b6b35","#c80000"):f(v,"#5d7a2f","#ff0000"))});m(0),m(1),m(2),u("landuse",d=>{d.t===3&&(d.c==="pitch"||d.c==="quarry"||d.c==="parking"||d.c==="parking_strk")&&f(d,Xh[d.c],"#000000")});let p=(d,v,y,_,w)=>{let M=Ri(d);w&&s.setLineDash(w),s.strokeStyle=y,s.lineWidth=v,s.stroke(M),s.setLineDash([]),_&&(t.strokeStyle=_,t.lineWidth=v,t.stroke(M))};u("waterway",d=>{if(d.t!==2||d.b==="tunnel")return;let v=d.c==="river"?9:d.c==="canal"?5:d.c==="stream"?2.4:1.4;p(d,v+3,"#56682f","#000000"),p(d,v,"#2f4a4a","#00ff00")}),u("water",d=>{d.t===3&&d.b!=="tunnel"&&f(d,"#2f4a4a","#00ff00")});for(let[d]of a){s.strokeStyle="#7c745f",t.strokeStyle="#000000",s.lineWidth=t.lineWidth=9;for(let v of[s,t])v.beginPath(),v.moveTo(d[0],d[1]),v.lineTo(d[2],d[3]),v.stroke()}let x=[];u("transportation",d=>{d.t===2&&we[d.c]&&!d.b&&x.push(d)}),x.sort((d,v)=>we[d.c]-we[v.c]);let g=(d,v,y,_)=>{p(d,v,y,_);let w=ey(d);if(w.length){s.lineCap=t.lineCap="butt";for(let[M,T]of w)s.lineWidth=v+T,s.stroke(M),_&&(t.lineWidth=v+T,t.stroke(M));s.lineCap=t.lineCap="round"}};for(let d of x){let v=Ci(d);v<2&&!l||g(d,v+(v>3?2:1),v>3?"#80795f":"#6f7440","#000000")}for(let d of x)g(d,Ci(d),_d[d.c],"#000000");if(l){s.lineCap="butt";for(let d of x)we[d.c]>=6.5&&(g(d,Ci(d)-.5,"#c9c8c0"),s.lineCap="butt");s.lineCap="round"}for(let d of x){let v=we[d.c]>=6.5;g(d,Ci(d)-(v?.9:.5),_d[d.c]),l&&d.c==="track"&&p(d,.7,"#6d7a3a")}if(l){s.lineCap="butt",s.strokeStyle="#d8d7cf",s.lineWidth=.16;for(let d of x){let v=Ci(d);v<6.5||(s.setLineDash(v>9?[6,12]:[3,6]),s.stroke(ny(d)))}s.setLineDash([]),s.lineCap="round"}u("building",d=>{if(d.t===3){let v=Ri(d);s.strokeStyle="#7f7a68",s.lineWidth=1.6,s.stroke(v),s.fillStyle="#6b675c",s.fill(v),t.fillStyle=t.strokeStyle="#000000",t.lineWidth=2.4,t.stroke(v),t.fill(v)}})}function Yh(s){if(s.an!==void 0)return s.an;let t=s.r[0],e=0,n=0;for(let i=2;i<t.length;i+=2){let r=t[i]-t[i-2],o=t[i+1]-t[i-1],a=r*r+o*o;a>e&&(e=a,n=Math.atan2(o,r))}return s.an=Math.round(n/.2618)*.2618}function Zh(s,t,e,n){let i=(s.mi=s.mi||Md(s.r[0][0],s.r[0][1]))==="juh"?ty:Qv,r=Yh(s),o=Math.cos(r),a=Math.sin(r),l=430,c=88,h=[],u=1e9,f=-1e9,m=1e9,p=-1e9;for(let[x,g]of[[t,e],[t+n,e],[t,e+n],[t+n,e+n]]){let d=x*o+g*a,v=-x*a+g*o;u=Math.min(u,d),f=Math.max(f,d),m=Math.min(m,v),p=Math.max(p,v)}for(let x=Math.floor(m/c);x*c<p;x++){let g=Se(x,7)%300;for(let d=Math.floor((u-g)/l);d*l+g<f;d++){let v=Se(d,x);h.push({x:d*l+g,z:x*c,h:v,id:i[v%i.length],L:l,W:c,ca:o,sa:a,u0:u,u1:f,v0:m,v1:p})}}return h}function $h(s,t,e,n,i,r,o){let a=Zh(e,n,i,r),l=Ri(e);if(!a.length)return;let{ca:c,sa:h}=a[0];t.fillStyle="#000000",t.fill(l,"evenodd"),s.save(),s.clip(l,"evenodd"),t.save(),t.clip(l,"evenodd"),s.transform(c,h,-h,c,0,0),t.transform(c,h,-h,c,0,0);for(let{x:u,z:f,h:m,id:p,L:x,W:g,u0:d,u1:v,v0:y,v1:_}of a){if(p<0){s.fillStyle="#5d7a2f",s.fillRect(u,f,x+.3,g+.3),t.fillStyle="#ff0000",t.fillRect(u,f,x+.3,g+.3);continue}let w=ts[p],M=Math.max(u,d),T=Math.min(u+x,v),E=Math.max(f,y-2),S=Math.min(f+g,_+2);s.fillStyle=w[0],s.fillRect(u,f,x+.3,g+.3),w[1]&&(t.fillStyle=`rgb(${64+p*8},0,0)`,t.fillRect(u+1,f+1.6,x-2,g-1.6));let b=()=>{s.fillStyle="#5d7a2f",s.fillRect(M,f,T-M,1.6),s.fillRect(u,E,1,S-E),t.fillStyle="#ff0000",t.fillRect(M,f,T-M,1.6),t.fillRect(u,E,1,S-E)};if(T<=M)continue;if(!o){b();continue}for(let L=0;L<16;L++){let A=Se(m%9973+L*31,L*17+5),F=u+A%x,W=f+(A>>>9)%g,X=9+(A>>>16)%26;if(!(F+X*2<M||F-X*2>T)){s.fillStyle=A&1?"rgba(30,22,8,.075)":"rgba(255,240,190,.07)";for(let K of[1,.72,.45])s.beginPath(),s.ellipse(F,W,X*2*K,X*.8*K,0,0,6.3),s.fill()}}let C=w[1]===0||w[3]===.75,z=C?.9:.6,P=u+9,R=u+x-9,U=Math.max(M,P),I=Math.min(T,R);s.fillStyle=w[1]===0?"rgba(24,16,8,.34)":C?"rgba(48,36,16,.36)":"rgba(40,34,14,.15)";for(let L=f+1.6;L<f+g;L+=z)L>E&&L<S&&s.fillRect(U,L,Math.max(0,I-U),z*.45);if(w[1]===0){s.fillStyle="rgba(190,160,120,.13)";for(let L=f+2.05;L<f+g;L+=z)L>E&&L<S&&s.fillRect(U,L,Math.max(0,I-U),z*.3);s.fillStyle="rgba(20,14,8,.18)";for(let L=f+1.6;L<f+g;L+=9)L>E-1&&L<S&&s.fillRect(U,L,Math.max(0,I-U),.7)}s.fillStyle="rgba(36,28,12,.22)";for(let[L,A]of[[u,P],[R,u+x]])for(let F=Math.max(L,M-1);F<Math.min(A,T);F+=z)s.fillRect(F,E,z*.45,S-E);if(w[1]){s.fillStyle="rgba(70,54,28,.5)";for(let L=f+13;L<f+g;L+=24)for(let A of[0,1.9])s.fillRect(U,L+A,Math.max(0,I-U),.5)}b()}s.restore(),t.restore()}var pr={uSn:{value:new Rt(9999,0)},uAlt:{value:0},uRok:{value:new V(0,0,0)},uMok:{value:0},uKraj:{value:0}},Pi=`
uniform vec2 uSn; uniform float uAlt,uMok;
float snehN(float n,float y){ float c=uSn.y*smoothstep(uSn.x-110.0,uSn.x+140.0,y+uAlt+(n-0.5)*170.0), t=mix(0.86,-0.12,c); return smoothstep(t,t+0.2,n)*step(0.01,c); }
float sneh(vec3 w,float ny){ return snehN(mtN(w.xz*0.013)*0.4+mtN(w.xz*0.09)*0.3+mtN(w.xz*0.8)*0.3,w.y)*smoothstep(0.3,0.7,ny); }
const vec3 SNF=vec3(0.76,0.81,0.88);`;function zn(s,t,e,n){let i=s.onBeforeCompile;return s.customProgramCacheKey=()=>"sneh-"+t,s.onBeforeCompile=(r,o)=>{i&&i.call(s,r,o),Object.assign(r.uniforms,pr),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 sw=vec4(transformed,1.0);
#ifdef USE_INSTANCING
sw=instanceMatrix*sw;
#endif
vSw=(modelMatrix*sw).xyz; vSy=inverseTransformDirection(transformedNormal,viewMatrix).y; }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`+n+Pi).replace("#include <alphatest_fragment>",`diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vSw,vSy)*${e.toFixed(2)});
#include <alphatest_fragment>`)},s}var Sn=-.6;function rn(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Se=(s,t)=>(Math.imul(s,73856093)^Math.imul(t,19349663))>>>0,je=`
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
}`;function Ad(s,t,e,n=!0){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new We(i);return n&&(r.colorSpace=be),r.anisotropy=8,r}function Rd(){let s=rn(7),t=Ad(512,512,(e,n)=>{e.fillStyle="#b4b4b4",e.fillRect(0,0,n,n);for(let i=0;i<16e3;i++){let r=s()*n,o=s()*n,a=4+s()*12,l=s()*6.28,c=90+s()*165|0;e.strokeStyle=`rgba(${c},${c},${c*.9|0},.55)`,e.lineWidth=.8+s();for(let h of[0,-n,n])for(let u of[0,-n,n])r+h<-14||r+h>n+14||o+u<-14||o+u>n+14||(e.beginPath(),e.moveTo(r+h,o+u),e.lineTo(r+h+Math.cos(l)*a,o+u+Math.sin(l)*a),e.stroke())}},!1);return t.wrapS=t.wrapT=Jn,t}var Oa=class{constructor(t,e,n,i){this.scene=t,this.net=e,this.blocked=n,this.land=i,this.T=24,this.tiles=new Map,this.pool=[],this.density=4,this.R=3;let r=[],o=[],a=rn(3);for(let l=0;l<7;l++){let c=a()*6.28,h=a()*.2,u=Math.cos(c)*h,f=Math.sin(c)*h,m=a()*6.28,p=.012+a()*.012,x=.55+a()*.45,g=.1+a()*.16,d=Math.cos(m)*p,v=Math.sin(m)*p,y=-Math.sin(m)*g,_=Math.cos(m)*g,w=[[u-d,0,f-v],[u+d,0,f+v],[u-d*.8+y*.3,.55*x,f-v*.8+_*.3],[u+d*.8+y*.3,.55*x,f+v*.8+_*.3],[u+y,x,f+_]];for(let M of[0,1,2,2,1,3,2,3,4])r.push(...w[M]),o.push(w[M][1])}this.base={pos:new St(r,3),nor:new St(r.map((l,c)=>c%3===1?1:0),3)},this.u={uT:{value:0},uR:{value:60}},this.rok(),Object.assign(this.u,pr),this.mat=new Le({side:He}),this.mat.onBeforeCompile=l=>{Object.assign(l.uniforms,this.u),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 inst; attribute float ih; attribute vec3 ic; uniform float uT,uR; varying vec3 vG;`+je+Pi).replace("#include <begin_vertex>",`float ca=cos(inst.z),sa=sin(inst.z); vec3 transformed=vec3(position.x*ca-position.z*sa,position.y,position.x*sa+position.z*ca);
          vec2 wb=(modelMatrix*vec4(inst.x,0.0,inst.y,1.0)).xz; float dd=distance(wb,cameraPosition.xz);
          float sk=sneh(vec3(wb.x,ih,wb.y),1.0), sc=inst.w*(1.0-smoothstep(uR*0.62,uR,dd))*(1.0-0.5*sk)*(ic.x<0.0?1.0-0.35*uRok.x:1.0); transformed*=vec3(1.0,0.34,1.0)*sc;
          float wi=sin(uT*1.7+wb.x*0.35+wb.y*0.21)*0.5+sin(uT*3.9+wb.x*1.3)*0.2; transformed.xz+=vec2(wi,wi*0.6)*position.y*position.y*0.12*sc;
          transformed.xz+=inst.xy; transformed.y+=ih; float fl=mtH(floor(wb*7.0)); vG=ic.x<0.0?meadow(wb)*(0.55+1.15*position.y):ic*(0.5+0.75*position.y); if(uRok.x+uRok.y<0.5&&ic.x<0.0&&position.y>0.72&&fl>0.955&&mtN(wb*0.05)>0.48) vG=fl>0.985?vec3(0.75,0.74,0.7):fl>0.968?vec3(0.72,0.55,0.05):vec3(0.42,0.2,0.5); vG=mix(vG,SNF,sk*0.45);`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.0,1.0,0.0);"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;`).replace("#include <color_fragment>","diffuseColor.rgb=vG;").replace("#include <normal_fragment_begin>",ie.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}rok(){let t=new Ut;this.crops=ts.map(([e,n,i])=>n?[...t.set(i||e).toArray().map(r=>r*1.12),n]:null)}clear(){for(let t of this.tiles.values())this.scene.remove(t),t.geometry.dispose();this.tiles.clear()}set(t,e){this.clear(),this.density=t,this.R=e,this.u.uR.value=e*this.T}build(t,e){let n=this.T,i=rn(Se(t,e)),r=Math.round(n*n*this.density),o=new Float32Array(r*4),a=new Float32Array(r),l=new Float32Array(r*3),c=0,h=0,u=t*n,f=e*n,m=this.net.around(u+n/2,f+n/2,n).filter(_=>Ji.segDist(_,u+n/2,f+n/2)<n*.75+4),p=this.blocked(u+n/2,f+n/2,n),x=this.land.riadky(u+n/2,f+n/2),g=Math.cos(x||0),d=Math.sin(x||0);for(let _=0;_<r;_++){let w=i()*n,M=i()*n,T=i()*6.28,E=.6+i()*.8,S=!0;if(x!==null){let z=this.land.at(u+w,f+M),P=z&&z[1]>=60&&z[1]<140?Math.round((z[1]-64)/8):-1,R=P>=0&&ts[P]&&ts[P][3];if(R){let U=u+w,I=f+M,L=U*g+I*d,A=Math.round((-U*d+I*g)/R)*R+(i()-.5)*R*.22;w=L*g-A*d-u,M=L*d+A*g-f}}for(let z of m)if(Ji.segDist(z,u+w,f+M)<3){S=!1;break}S&&p&&(S=!p(u+w,f+M));let b=S?this.land.at(u+w,f+M):null,C=b&&b[1]>=60&&b[1]<140?this.crops[Math.round((b[1]-64)/8)]:null;if(b&&(b[1]>150||C)){let z=c/4;a[z]=b[0],h=b[0],C?(l[3*z]=C[0],l[3*z+1]=C[1],l[3*z+2]=C[2]):l[3*z]=-1,o[c++]=w,o[c++]=M,o[c++]=T,o[c++]=C?E*C[3]:E}}let v=new Ai;v.setAttribute("position",this.base.pos),v.setAttribute("normal",this.base.nor),v.setAttribute("inst",new bn(o.subarray(0,c),4)),v.setAttribute("ic",new bn(l.subarray(0,c/4*3),3)),v.setAttribute("ih",new bn(a.subarray(0,c/4),1)),v.instanceCount=c/4,v.boundingSphere=new Fn(new V(n/2,h,n/2),n*1.1);let y=new qt(v,this.mat);return y.position.set(u,-.03,f),y.receiveShadow=!0,y.visible=c>0,y}update(t,e){if(this.u.uT.value+=e,!this.density)return;let n=Math.floor(t.x/this.T),i=Math.floor(t.z/this.T),r=0;if(t.y-this.land.y(t.x,t.z,t.y)>40){for(let o of this.tiles.values())o.visible=!1;return}for(let o=0;o<=this.R&&r<2;o++)for(let a=-o;a<=o&&r<2;a++)for(let l=-o;l<=o&&r<2;l++){if(Math.max(Math.abs(a),Math.abs(l))!==o)continue;let c=n+a+","+(i+l);if(!this.tiles.has(c)&&this.land.at((n+a+.5)*this.T,(i+l+.5)*this.T)){let h=this.build(n+a,i+l);this.tiles.set(c,h),this.scene.add(h),r++}}for(let[o,a]of this.tiles){let[l,c]=o.split(",").map(Number);Math.max(Math.abs(l-n),Math.abs(c-i))>this.R+1&&(this.scene.remove(a),a.geometry.dispose(),this.tiles.delete(o))}}};function mr(s,t){let e=rn(s==="needle"||s==="mak"?11:23);return Ad(256,256,(n,i)=>{if(n.clearRect(0,0,i,i),s==="needle"||s==="mak"){let r=s==="needle"?[52,84,44]:t==="zima"?null:t==="jesen"?[186,138,38]:t==="jar"?[116,158,62]:[92,128,58],o=(a,l,c,h,u)=>{let f=a+Math.cos(c)*h,m=l+Math.sin(c)*h;if(n.strokeStyle=r?"#4a3a28":"#7a6650",n.lineWidth=(r?2.5:4.5)-u,n.beginPath(),n.moveTo(a,l),n.lineTo(f,m),n.stroke(),r)for(let p=0;p<h/1.6;p++){let x=p/(h/1.6),g=a+(f-a)*x,d=l+(m-l)*x,v=.7+e()*.5;n.strokeStyle=`rgb(${r[0]*v|0},${r[1]*v|0},${r[2]*v|0})`,n.lineWidth=1.8;for(let y of[-1,1]){let _=c+y*(.7+e()*.4),w=9+e()*7;n.beginPath(),n.moveTo(g,d),n.lineTo(g+Math.cos(_)*w,d+Math.sin(_)*w),n.stroke()}}if(u<1)for(let p=1;p<9;p++)for(let x of[-1,1])o(a+(f-a)*p/9,l+(m-l)*p/9,c+x*.85,h*.42*(1.1-p/9),u+1)};o(6,i/2,0,i-24,0)}else if(s==="tuft")for(let r=0;r<34;r++){let o=e()*6.28,a=Math.sqrt(e())*i*.3,l=i/2+Math.cos(o)*a,c=i/2+Math.sin(o)*a,h=.62+e()*.55;for(let u=0;u<46;u++){let f=e()*6.28,m=i*(.09+e()*.09);n.strokeStyle=`rgb(${66*h*(.85+e()*.3)|0},${100*h|0},${52*h|0})`,n.lineWidth=2,n.beginPath(),n.moveTo(l,c),n.lineTo(l+Math.cos(f)*m,c+Math.sin(f)*m),n.stroke()}}else if(t==="zima"){let r=(o,a,l,c,h)=>{let u=o+Math.cos(l)*c,f=a+Math.sin(l)*c,m=.8+e()*.4;if(n.strokeStyle=`rgb(${122*m|0},${108*m|0},${94*m|0})`,n.lineWidth=h,n.beginPath(),n.moveTo(o,a),n.lineTo(u,f),n.stroke(),c>16)for(let p=0;p<3;p++){let x=.35+e()*.65;r(o+(u-o)*x,a+(f-a)*x,l+(e()-.5)*1.9,c*(.45+e()*.25),Math.max(1.8,h*.66))}};for(let o=0;o<5;o++)r(i/2,i/2,o/5*6.28+e()*.5,i*(.27+e()*.1),4)}else{let r=t==="jesen"?[[196,120,34],[176,86,28],[206,158,50],[140,110,42]]:t==="jar"?[[108,150,52],[122,164,62]]:[[88,122,46]];for(let o=0;o<(t==="jesen"?170:230);o++){let a=e()*6.28,l=Math.sqrt(e())*i*.43,c=i/2+Math.cos(a)*l,h=i/2+Math.sin(a)*l,u=.65+e()*.6,f=8+e()*8;n.save(),n.translate(c,h),n.rotate(e()*6.28);let m=r[e()*r.length|0];n.fillStyle=`rgb(${m[0]*u|0},${m[1]*u|0},${m[2]*u|0})`,n.beginPath(),n.ellipse(0,0,f,f*.55,0,0,6.3),n.fill(),n.strokeStyle="rgba(210,230,150,.25)",n.beginPath(),n.moveTo(-f,0),n.lineTo(f,0),n.stroke(),n.restore()}}})}var gr=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}quad(t,e,n,i,r){let o=this.p.length/3;for(let[a,l]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let c=t.clone().addScaledVector(e,a).addScaledVector(n,l);this.p.push(c.x,c.y,c.z);let h=typeof i=="function"?i(c):i;this.n.push(h.x,h.y,h.z),this.uv.push(a/2+.5,l/2+.5),this.c.push(r[0],r[1],r[2])}this.i.push(o,o+1,o+2,o,o+2,o+3)}geo(){let t=new se;return t.setAttribute("position",new St(this.p,3)),t.setAttribute("normal",new St(this.n,3)),t.setAttribute("uv",new St(this.uv,2)),t.setAttribute("color",new St(this.c,3)),t.setIndex(this.i),t}},ue=(s,t,e)=>new V(s,t,e);function oo(s,t={}){let e=rn(s),n=t.H||15,i=new gr;for(let r=1.2;r<n-.2;r+=(.42+(n-r)*.018)*(t.st||1)){let o=1-r/n,a=.35+(t.w||3.3)*Math.pow(o,t.e||.85),l=Math.max(4,Math.round(5+o*5)),c=e()*6.28;for(let h=0;h<l;h++){let u=c+(h+e()*.5)/l*6.28,f=a*(.8+e()*.35),m=-.28-o*.22+e()*.12,p=ue(Math.cos(u)*Math.cos(m),Math.sin(m),Math.sin(u)*Math.cos(m)),x=ue(-Math.sin(u),(e()-.5)*.5,Math.cos(u)).normalize(),g=.75+e()*.3,d=ue(Math.cos(u)*.75,.75,Math.sin(u)*.75).normalize(),v=.8+.5*(1-o)*e();i.quad(p.clone().multiplyScalar(f/2).add(ue(0,r,0)),p.multiplyScalar(f/2),x.multiplyScalar(f*.36*g),d,[v,v,v])}}return i.quad(ue(0,n-.5,0),ue(0,.8,0),ue(.3,0,0),ue(0,1,0),[1,1,1]),i.quad(ue(0,n-.5,0),ue(0,.8,0),ue(0,0,.3),ue(0,1,0),[1,1,1]),{leaf:i.geo(),trunk:new Hn(.03,.24,n,7).translate(0,n/2,0),tex:t.tex||"needle",H:n,W:8,bark:t.bark}}function Ii(s,t,e,n={}){let i=rn(s),r=new gr,o=[],a=(n.t||[1,1,1]).map(m=>m*1.3),[l,c]=n.y||[.42,.36];for(let m=0;m<(n.n||9);m++){let p=i()*6.28,x=m?e*.27*(.5+i()*.7):0;o.push([ue(Math.cos(p)*x,t*(l+i()*c),Math.sin(p)*x),e*(.2+i()*.1)*(n.b||1)])}let h=ue(0,t*.56,0),u=n;if(n.vis)for(let m=0;m<90;m++){let p=i()*6.28,x=e*(.28+i()*.2),g=ue(Math.cos(p)*x,t*(.2+i()*.4),Math.sin(p)*x),d=.7+i()*.35;r.quad(g,ue(-Math.sin(p)*.45,0,Math.cos(p)*.45),ue(Math.cos(p)*.12,1.25,Math.sin(p)*.12),ue(Math.cos(p),.5,Math.sin(p)).normalize(),[d*a[0],d*a[1],d*a[2]])}for(let[m,p]of o)for(let x=0;x<(u.f||44);x++){let g=ue(i()-.5,i()-.42,i()-.5).normalize(),d=m.clone().addScaledVector(g,p*(.72+i()*.35)),v=.62+i()*.5,y=ue(i()-.5,i()-.5,i()-.5).cross(g).normalize(),_=g.clone().cross(y).normalize().addScaledVector(g,(i()-.5)*.9).normalize(),w=.62+.55*Math.min(1,d.distanceTo(h)/(e*.46));r.quad(d,y.multiplyScalar(v),_.multiplyScalar(v),d.clone().sub(h).normalize().lerp(g,.4).add(ue(0,.25,0)).normalize(),[w*(.92+i()*.16)*a[0],w*a[1],w*.9*a[2]])}let f=u.k||1;return{leaf:r.geo(),trunk:new Hn(.13*f,.3*f,t*.6,7).translate(0,t*.3,0),tex:"leaf",H:t*1.02,W:e*1.15,bark:u.bark}}function iy(s){let t=rn(s),e=16,n=new gr,i=[],r=new xe,o=a=>ue(Math.sin(a*.35)*.12,a,Math.cos(a*.29)*.1-.1);for(let a=0;a<9;a++){let l=o(e*a*.1),c=o(e*(a+1)*.1),h=c.clone().sub(l),u=h.length();r.geo(new Hn(.25-(a+1)*.019,.25-a*.019,u,8,1,!0),16777215,new Qt().compose(l.add(c).multiplyScalar(.5),new ze().setFromUnitVectors(ue(0,1,0),h.normalize()),ue(1,1,1)))}for(let a=0;a<11;a++){let l=a/10,c=a*2.4+t()*.7,h=e*(.55+l*.37),u=a===10?0:2.15*Math.sqrt(1-l*.72)*(.75+t()*.3),f=ue(Math.cos(c)*u,h+.5,Math.sin(c)*u),m=1.45-l*.35+t()*.2;i.push([f,m]);let p=o(h-.55);u&&r.rod([p.x,p.y,p.z],[f.x*.85,f.y-.2,f.z*.85],.05,16777215,5)}for(let[a,l]of i)for(let c=0;c<40;c++){let h=t()*6.28,u=t()*1.35-.35,f=Math.sqrt(Math.max(0,1-Math.min(1,u)**2)),m=ue(Math.cos(h)*f,Math.min(1,u),Math.sin(h)*f),p=a.clone().add(ue(m.x*l,m.y*l*.52,m.z*l).multiplyScalar(.62+t()*.4)),x=.4+t()*.2,g=ue(t()-.5,t()-.5,t()-.5).cross(m).normalize(),d=m.clone().cross(g).normalize().addScaledVector(m,(t()-.5)*1.1).normalize(),v=.6+.42*(m.y*.5+.5)+t()*.12;n.quad(p,g.multiplyScalar(x),d.multiplyScalar(x),m.clone().add(ue(0,.55,0)).normalize(),[v*.98,v,v*1.02])}return{leaf:n.geo(),trunk:r.build(),tex:"tuft",H:e*1.01,W:7.4,bark:9066040}}var sy=s=>{let t=Ii(s,11.5,5.4);return t.trunk=new Hn(.07,.17,8.4,7).translate(0,4.2,0),t.bark=13223611,t};function ry(s){let t=rn(s),e=new gr;for(let n=0;n<150;n++){let i=t()*6.28,r=Math.sqrt(t())*2.4,o=.25+(1-(r/2.6)**2)*1.5*(.5+t()*.5),a=ue(Math.cos(i)*r*.4,1,Math.sin(i)*r*.4).normalize(),l=ue(t()-.5,t()-.5,t()-.5).cross(a).normalize(),c=a.clone().cross(l).addScaledVector(a,.6+t()*.5).normalize(),h=.55+o*.28+t()*.12;e.quad(ue(Math.cos(i)*r,o,Math.sin(i)*r),l.multiplyScalar(.5),c.multiplyScalar(.5),a,[h*.95,h,h*.9])}return{leaf:e.geo(),trunk:new Hn(.05,.1,.8,5).translate(0,.4,0),tex:"tuft",H:2.3,W:5.6}}var wd=[2,3,4,6,8,9,10,11,15].map(s=>"dr=="+s+".0").join("||"),Cd="float prel(vec2 p){ return fract(52.9829189*fract(dot(floor(p),vec2(0.06711056,0.00583715)))); }",oy="smoothstep(uNr-46.0,uNr-8.0,distance(";function Td(s,t,e){let n=s.onBeforeCompile,i=s.customProgramCacheKey;return s.customProgramCacheKey=()=>"prel-"+e+(e==="kmen"?"":i.call(s)),s.onBeforeCompile=(r,o)=>{n&&n.call(s,r,o),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uNr; uniform vec3 uAt; varying float vFd;`).replace("#include <project_vertex>",`#include <project_vertex>
vFd=0.0;
#ifdef USE_INSTANCING
vFd=${oy}(modelMatrix*vec4(instanceMatrix[3].xyz,1.0)).xz,uAt.xz));
#endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vFd; `+Cd).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd>0.0&&prel(gl_FragCoord.xy)<vFd) discard;`)},s}var Ba=class{constructor(t,e){this.scene=e,this.nearR=110,this.CAP=1500,this.last=null,this.u={uNr:{value:110},uAt:{value:new V(1e9,0,0)},uHole:{value:0}};let n={needle:mr("needle"),leaf:mr("leaf"),tuft:mr("tuft"),mak:mr("mak")},i=r=>Td(new Le({color:r||5062451}),this.u,"kmen");this.types=[oo(1),oo(2),Ii(5,11,8.5),Ii(8,8,7),Ii(9,2.2,2.8),iy(3),sy(12),oo(21),Ii(31,21,4.6,{n:15,y:[.12,.78],b:1.25,f:26,t:[.95,1.02,.95]}),Ii(33,16,13,{n:13,b:.95,f:46,t:[.86,.92,.85],k:1.7}),Ii(35,9.5,9,{n:8,y:[.5,.3],f:34,vis:1,t:[1.12,1.12,1.1],k:1.5}),Ii(37,12.5,7.6,{n:8,y:[.5,.36],b:.85,f:30,t:[1.18,1.12,.85],bark:6181186}),oo(39,{H:16,st:1.5,w:2.9,e:.7,tex:"mak",bark:7033152}),ry(41),oo(43,{H:18,w:2.7,e:.55,bark:7828330}),Ii(45,4.6,4.8,{n:6,y:[.5,.26],f:30,t:[1.05,1.08,.95],k:.6})].map(r=>{let o=new Le({map:n[r.tex],alphaTest:.42,side:He,vertexColors:!0});o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",ie.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},zn(o,"list"+(r.tex==="leaf"?1:2),r.tex==="leaf"||r.tex==="mak"?.55:.8,je),Td(o,this.u,"list");let a=(l,c)=>{let h=new Rn(l,c,this.CAP);return h.count=0,h.frustumCulled=!1,h.castShadow=h.receiveShadow=!0,e.add(h),h};return{...r,map:n[r.tex],leafM:a(r.leaf,o),trunkM:a(r.trunk,i(r.bark))}}),this.renderer=t,this.atlas(t)}rok(t){if(this.obd===t)return;this.obd=t;let e={leaf:mr("leaf",t),mak:mr("mak",t)};for(let n of this.types)e[n.tex]&&(n.map=e[n.tex],n.leafM.material.map=n.map);this.kresliAtlas(),this.last=null}atlas(t){let i=this.types.length,r=new Kn(192*i,512,{type:Ms,generateMipmaps:!0,minFilter:Mi,samples:4}),o=new Ut;this.kresliAtlas=()=>{let m=t.getClearAlpha();t.getClearColor(o),t.setRenderTarget(r),t.setClearColor(2898968,0),t.clear(),this.types.forEach((p,x)=>{let g=new $i,d=new ir(-p.W/2,p.W/2,p.H,0,.1,60);d.position.set(0,0,30),g.add(new qt(p.leaf,new Ue({map:p.map,alphaTest:.35,side:He,vertexColors:!0})),new qt(p.trunk,new Ue({color:p.bark||5062451}))),r.viewport.set(x*192+6,0,180,512),r.scissor.set(x*192,0,192,512),r.scissorTest=!0,t.setRenderTarget(r),t.render(g,d)}),r.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(o,m)},this.kresliAtlas();let a=[],l=[],c=[],h=[];for(let[m,p]of[[1,0],[0,1]]){let x=a.length/3;for(let[g,d]of[[-1,0],[1,0],[1,1],[-1,1]]){a.push(m*g/2,d,p*g/2);let v=ue(m*g*.6,.35+d*.6,p*g*.6).normalize();l.push(v.x,v.y,v.z),c.push(g/2+.5,d)}h.push(x,x+1,x+2,x,x+2,x+3)}this.quad={p:new St(a,3),n:new St(l,3),uv:new St(c,2),ix:h};let u=this.impM=new Le({map:r.texture,alphaTest:.3,side:He}),f=this.types.map(m=>`vec2(${m.W.toFixed(2)},${m.H.toFixed(2)})`).join(",");u.onBeforeCompile=m=>{Object.assign(m.uniforms,this.u,pr),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
${je}${Pi}
attribute vec4 ia; attribute vec3 ib; uniform float uNr; uniform vec3 uAt; varying float vT; varying float vSk; varying float vFd; varying float vLi; const vec2 WH[${i}]=vec2[${i}](${f});`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((ib.x+0.03125+uv.x*0.9375)/${i}.0,uv.y); vT=ib.z;`).replace("#include <beginnormal_vertex>","float cr=cos(ib.y),sr=sin(ib.y); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);").replace("#include <begin_vertex>","vec2 wh=WH[int(ib.x+0.5)]*ia.w; vec3 transformed=vec3(position.x*wh.x,position.y*wh.y,position.z*wh.x); transformed.xz=vec2(transformed.x*cr-transformed.z*sr,transformed.x*sr+transformed.z*cr); vec3 wb=(modelMatrix*vec4(ia.xyz,1.0)).xyz; float nd=distance(wb.xz,uAt.xz); if(nd<uNr-46.0) transformed*=0.0; vFd=uNr>50.0?smoothstep(uNr-46.0,uNr-8.0,nd):1.0; transformed+=ia.xyz; { float dr=floor(ib.x+0.5); vLi=("+wd+")?1.0:0.0; vSk=sneh(wb,1.0)*(("+wd+")?0.34:0.52)*(0.45+0.55*position.y); }"),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying float vT; varying float vSk; varying float vFd; varying float vLi; `+Cd).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd<1.0&&prel(gl_FragCoord.xy)>=vFd) discard;`).replace("#include <map_fragment>",`#include <map_fragment>
float lm=dot(diffuseColor.rgb,vec3(0.33)); diffuseColor.rgb*=vT*mix(0.92,0.6,vLi); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.76,0.81,0.88),vSk*(0.55+0.45*smoothstep(0.02,0.12,lm)));`).replace("#include <normal_fragment_begin>",ie.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}between(t,e,n){let i=new Set,r=200,o=n[0]-t.x,a=n[1]-t.y,l=n[2]-t.z,c=o*o+l*l||1e-9,h=7;for(let u=Math.floor((Math.min(t.x,n[0])-h)/r);u<=Math.floor((Math.max(t.x,n[0])+h)/r);u++)for(let f=Math.floor((Math.min(t.z,n[2])-h)/r);f<=Math.floor((Math.max(t.z,n[2])+h)/r);f++){let m=e.ch.get(u+","+f);if(!(!m||!m.trees))for(let p of m.trees){let x=this.types[p[3]],g=x.W*p[4]*.5+1,d=((p[0]-t.x)*o+(p[2]-t.z)*l)/c;d=d<0?0:d>1?1:d,Math.hypot(t.x+o*d-p[0],t.z+l*d-p[2])<g&&t.y+a*d<p[1]+x.H*p[4]+.5&&i.add(p)}}return i}impostors(t,e,n,i){let r=new Float32Array(t.length*4),o=new Float32Array(t.length*3),a=new Fn,l=1e9,c=-1e9;t.forEach((u,f)=>{r.set([u[0]-e,u[1],u[2]-n,u[4]],f*4),o.set([u[3],u[5],u[6]],f*3),l=Math.min(l,u[1]),c=Math.max(c,u[1]+20)});let h=new Ai;return h.setAttribute("position",this.quad.p),h.setAttribute("normal",this.quad.n),h.setAttribute("uv",this.quad.uv),h.setIndex(this.quad.ix),h.setAttribute("ia",new bn(r,4)),h.setAttribute("ib",new bn(o,3)),h.instanceCount=t.length,a.center.set(100,(l+c)/2,100),a.radius=150+(c-l)/2,h.boundingSphere=a,i&&(a.radius=9e3,a.center.set(0,0,0),this.farM||(this.farM=this.impM.clone(),this.farM.onBeforeCompile=u=>{this.impM.onBeforeCompile(u),u.uniforms.uNr=this.u.uHole},this.farM.customProgramCacheKey=()=>"far")),new qt(h,i?this.farM:this.impM)}update(t,e,n){let i=n?this.between(t,e,n):null,r=i?i.size+":"+[...i].reduce((d,v)=>d+v[0]*7+v[2],0).toFixed(1):"";if(this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=this.nearR,this.last&&this.last.key===r&&Math.hypot(t.x-this.last.x,t.z-this.last.z)<8)return;this.last={x:t.x,z:t.z,key:r};let o=this.nearR,a=200,l=new Qt,c=new ze,h=ue(0,1,0),u=ue(0,0,0),f=ue(1,1,1),m=new Ut,p=this.types.map(()=>0),x=Math.floor(t.x/a)*a,g=Math.floor(t.z/a)*a;for(let d=Math.floor((t.x-o)/a);d<=Math.floor((t.x+o)/a);d++)for(let v=Math.floor((t.z-o)/a);v<=Math.floor((t.z+o)/a);v++){let y=e.ch.get(d+","+v);if(!(!y||!y.trees))for(let _ of y.trees){if(i&&i.has(_)||Math.hypot(_[0]-t.x,_[2]-t.z)>=o||p[_[3]]>=this.CAP)continue;let w=this.types[_[3]],M=p[_[3]]++;c.setFromAxisAngle(h,_[5]),u.set(_[0]-x,_[1],_[2]-g),f.setScalar(_[4]),l.compose(u,c,f),m.setScalar(_[6]),w.leafM.setMatrixAt(M,l),w.leafM.setColorAt(M,m),w.trunkM.setMatrixAt(M,l)}}this.types.forEach((d,v)=>{for(let y of[d.leafM,d.trunkM])y.count=p[v],y.visible=p[v]>0,y.position.set(x,0,g),y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0)}),this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=o}};var Kh="0123456789/-,.abcdefABCDEFGHIJKL",es=8,jh=null;function Pd(){if(jh)return jh;let s=document.createElement("canvas"),t=64,e=96;s.width=t*es,s.height=e*4;let n=s.getContext("2d");n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.font="700 88px Arial, sans-serif",[...Kh].forEach((r,o)=>n.fillText(r,(o%es+.5)*t,(Math.floor(o/es)+.55)*e,t-6));let i=new We(s);return i.anisotropy=8,jh=new Le({alphaMap:i,alphaTest:.4,vertexColors:!0})}var Ha=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}text(t,e,n,i,r,o=9){t=[...String(t)].filter(u=>Kh.includes(u));let a=i*.6;a*t.length>o&&(i*=o/(a*t.length),a=o/t.length);let l=-n[1],c=n[0],h=new Ut(r);t.forEach((u,f)=>{let m=Kh.indexOf(u),p=(f-t.length/2)*a,x=p+a,g=m%es/es,d=1-Math.floor(m/es)/4,v=[[p,-i/2,g,d-.25],[x,-i/2,g+1/es,d-.25],[x,i/2,g+1/es,d],[p,i/2,g,d]];for(let y of[0,1,2,0,2,3]){let[_,w,M,T]=v[y];this.p.push(e[0]+n[0]*_,e[1]+w,e[2]+n[1]*_),this.n.push(l,0,c),this.c.push(h.r,h.g,h.b),this.u.push(M,T)}})}get empty(){return!this.p.length}build(){let t=new se;for(let[e,n,i]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])t.setAttribute(e,new St(n,i));return t}},xr=15856108,Li=1447962,Jh=9278102,ay=12854813,cy=15909376;function ly(s,t,e,n,i,r=2.45){for(let o of[1,-1]){let a=t-i*r*o,l=e+n*r*o;if(s.net.near(a,l,5)<r-.2)continue;let c=s.blocked(a,l,4);if(!(c&&c(a,l,.2)))return[a,l]}return null}function Id(s,t,e,n,i,r){let o=e.t==="km",a=ly(n,e.x,e.z,e.fx,e.fz,e.t==="s"?2.75:2.45);if(!a||n.obj&&n.obj("znacka",a[0],a[1],e.y-.6,.6,3.2,{zt:e.t,v:e.v}))return;let l=a[0]-i,c=a[1]-r,h=e.y,u=[-e.fz,e.fx],f=Math.atan2(-e.fx,-e.fz),m=(d,v,y)=>[l+u[0]*d-e.fx*(y+.05),h+v,c+u[1]*d-e.fz*(y+.05)],p=(d,v=.035,y=Jh)=>s.rod([l,h+Sn-.2,c],[l,h+d,c],v,y,6),x=(d,v,y,_)=>o?s.box(l,h+d,c,v,y,.075,_,f):s.box(...m(0,d,0),v,y,.03,_,f),g=(d,v,y,_,w)=>t.text(d,m(0,v,.025),u,y,_,w);if(o){let d=Math.floor(e.v/1e3),v=Math.round(e.v%1e3/100),y=v===0;p(y?1:.75);let _=y?1.15:.9,w=Math.max(.3,String(d).length*.15+.08);x(_,w,.52,xr);for(let M of[1,-1]){let T=.042*M,E=[u[0]*M,u[1]*M],S=[l-e.fx*T,0,c-e.fz*T];t.text(d,[S[0],h+_+.12,S[2]],E,.24,Li,w-.05),t.text(v,[S[0],h+_-.13,S[2]],E,.2,Li)}return}if(e.t==="v"){p(2.35),x(2.1,.5,.62,Li),s.box(...m(0,2.1,.006),.44,.56,.03,xr,f),g(e.v,2.1,.36,Li,.4);return}if(e.t==="w"){p(1.95);let d=(v,y,_)=>s.tri(m(-v,2.1+v*.62,y),m(0,2.1-v*1,y),m(v,2.1+v*.62,y),_);d(.52,.03,Li),d(.44,.036,cy),s.tri(m(.52,2.42,0),m(0,1.58,0),m(-.52,2.42,0),Jh),t.text(e.v,m(0,2.17,.045),u,.26,Li,.46);return}if(e.t==="k"){for(let d=0;d<6;d++)s.rod([l,h+Sn+d*.42,c],[l,h+Sn+(d+1)*.42,c],.075,d%2?xr:ay,8);return}if(e.t==="z"){p(1.75),x(1.75,1.5,.46,Li),s.box(...m(0,1.75,.006),1.44,.4,.03,xr,f);for(let d of[-.42,0,.42]){let v=(y,_)=>m(d+y,1.75+_,.026);s.quad(v(-.17,-.2),v(-.03,-.2),v(.17,.2),v(.03,.2),Li)}return}if(e.t==="s"){p(1.5,.05,xr);let d=Math.max(-.5,Math.min(.5,e.v/24));for(let v of[1,-1]){let y=d*v,_=.62,w=Math.cos(y)*_,M=Math.sin(y)*_,T=.055*v,E=(S,b)=>[l+u[0]*S*v-e.fx*T,h+1.35+b,c+u[1]*S*v-e.fz*T];s.quad(E(0,-.13),E(w,M-.13),E(w,M+.13),E(0,.13),xr),s.quad(E(0,.13),E(w,M+.13),E(w,M-.13),E(0,-.13),Jh),t.text(Math.abs(e.v),[l+u[0]*.3*v-e.fx*(T+.012*v),h+1.35+M*.48,c+u[1]*.3*v-e.fz*(T+.012*v)],[u[0]*v,u[1]*v],.19,Li)}}}function Ld(s,t,e,n,i){let r=e.rows.length,{mx:o,mz:a,Y:l,W:c,a:h}=i,u=[-h[1],h[0]],f=Math.atan2(-h[1],h[0]),m=(p,x,g)=>[o+h[0]*p+u[0]*x,l+g,a+h[1]*p+u[1]*x];if(e.n&&n%6===2){let x=Math.max(.5,e.n.length*.26+.16);s.box(...m(0,0,3),x,.52,.07,1196175,f);for(let g of[1,-1])t.text(e.n,m(0,.045*g,3),[-h[0]*g,-h[1]*g],.36,16777215,x-.1)}if(e.k===1&&n===Math.floor(r/2)&&c>1.9&&i.je("pristresok",2.1,2.8)){let x=Math.min(1.5,c-1),g=i.vol*(c/2-x/2-.12);for(let d of[-1.9,1.9])for(let v of[-x/2,x/2])s.rod(m(g+v,d,0),m(g+v,d,2.35),.04,5991024);s.box(...m(g,0,2.42),x+.35,.08,4.2,4082256,f).box(...m(g+(i.vol||1)*x/2,0,1.25),.03,1.8,3.8,10466491,f).box(...m(g+(i.vol||1)*(x/2-.3),0,.45),.4,.05,3,9067052,f);for(let d of[-1.9,1.9])s.box(...m(g,d,1.25),x,1.8,.03,10466491,f)}if(e.k===2&&n>r*.25&&n<r*.75&&c>2&&i.je("strecha",i.L/2,4.2)){let p=c-.5;s.box(...m(0,0,3.75),p,.12,i.L+.05,7173240,f).box(...m(0,0,3.62),.24,.16,i.L+.05,5002072,f);for(let x of[-1,1])s.box(...m(x*p/2,0,3.7),.05,.3,i.L+.05,5002072,f);n%2&&s.rod(m(0,0,0),m(0,0,3.7),.1,5002072,8)}}var bs=(s,t,e)=>{let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let i=new We(n);return i.wrapS=i.wrapT=Jn,i.colorSpace=be,i.anisotropy=8,i},hy=()=>bs(256,256,(s,t)=>{let e=rn(17);s.fillStyle="#e6e2da",s.fillRect(0,0,t,t);for(let n=0;n<5200;n++){let i=176+e()*79|0;s.fillStyle=`rgba(${i},${i-6},${i-16},.75)`;let r=e()*t,o=e()*t,a=1.2+e()*2.6;s.fillRect(r,o,a,a),s.fillStyle="rgba(60,50,40,.22)",s.fillRect(r,o+a,a,1)}}),uy=()=>bs(256,256,(s,t)=>{let e=rn(23);s.fillStyle="#9c8f83",s.fillRect(0,0,t,t);for(let n=0;n<8;n++)for(let i=-1;i<4;i++){let r=.8+e()*.35;s.fillStyle=`rgb(${172*r|0},${84*r|0},${56*r|0})`,s.fillRect(i*64+(n%2?32:0)+2,n*32+2,60,28)}}),vr=null,Dd=()=>{if(vr)return vr;let s=(t,e)=>new $e({map:t,vertexColors:!0,roughness:e});return vr={omietka:s(hy(),.95),tehla:s(uy(),.9)},zn(vr.omietka,"st-omietka",.92,je),zn(vr.tehla,"st-tehla",.92,je),vr},ns=class extends xe{constructor(t){super(),this.m=t,this.u=[]}kvader(t,e,n,i,r,o,a=16777215){let l=e-t,c=i-n,h=o-r,u=new Mn(l,c,h),f=u.attributes.uv,m=[[h,c,r,n],[h,c,r,n],[l,h,t,r],[l,h,t,r],[l,c,t,n],[l,c,t,n]];for(let x=0;x<24;x++){let g=m[x>>2];f.setXY(x,(f.getX(x)*g[0]+g[2])/this.m,(f.getY(x)*g[1]+g[3])/this.m)}let p=u.toNonIndexed();return this.u.push(...p.attributes.uv.array),this.geo(p,a,new Qt().setPosition((t+e)/2,(n+i)/2,(r+o)/2))}build(){let t=super.build();return t.setAttribute("uv",new St(this.u,2)),t}},Qh=new Map;function zd(s,t,e,n,i,r,o,a){Qh.has(a)||Qh.set(a,new $e({map:bs(e,Math.round(e*t/s),a),transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));let l=new qt(new tn(s,t),Qh.get(a));return l.position.set(i,r,o),l.rotation.y=n,l.receiveShadow=!0,l}var fy={modra:["#a9dcf2","#3f86bd","#17191c","#5e2769"],ohen:["#ffe07a","#d8452a","#1c1412","#f3f0e6"],zelena:["#d4f07a","#3c8f3a","#10180f","#e9c93a"],chrom:["#f4f6f7","#8f989e","#14171a","#b3262a"],ruzova:["#ffc4e4","#c2368c","#1c0f1a","#54c0c4"]},kd=s=>()=>(s=s*16807%2147483647)/2147483647,is=(s,t="modra",e=7)=>(n,i,r)=>{let o=kd(e*7919+1),[a,l,c,h]=fy[t],u=[...s],f=u.length;n.lineJoin="round",n.textAlign="center",n.textBaseline="middle";for(let g=0;g<30;g++)n.fillStyle=[h,l,c,h][g%4],n.globalAlpha=.8,n.beginPath(),n.arc(i*(.06+.88*g/29),r*(.5+(g%2?.2:-.24)+(o()-.5)*.1),r*(.05+o()*.09),0,7),n.fill();n.globalAlpha=1;let m=Math.min(r*.68,i*1.18/f),p=u.map((g,d)=>[g,i*(.5+(d-(f-1)/2)*.86/f),r*(.53+(d%2?.035:-.035)),(o()-.5)*.24,.94+o()*.16]),x=g=>{for(let[d,v,y,_,w]of p)n.save(),n.translate(v,y),n.rotate(_),n.scale(w,w*1.12),n.font=`900 ${m}px "Arial Black", Arial, sans-serif`,g(d),n.restore()};x(g=>{n.strokeStyle=h,n.lineWidth=m*.3,n.strokeText(g,0,0)}),x(g=>{n.strokeStyle=n.fillStyle=c,n.lineWidth=m*.17;for(let d=0;d<5;d++)n.strokeText(g,m*.016*d,m*.016*d)}),x(g=>{let d=n.createLinearGradient(0,-m*.42,0,m*.42);d.addColorStop(0,a),d.addColorStop(.55,l),d.addColorStop(1,a),n.fillStyle=d,n.fillText(g,0,0),n.strokeStyle="rgba(255,255,255,.8)",n.lineWidth=m*.018,n.strokeText(g,-m*.018,-m*.018)});for(let g=0;g<7;g++){let d=i*(.1+o()*.8),v=r*.8;n.strokeStyle=c,n.lineWidth=m*.014,n.beginPath(),n.moveTo(d,v),n.lineTo(d,v+r*(.06+o()*.1)),n.stroke()}},yr=(s,t=3)=>(e,n,i)=>{let r=kd(s*104729+3),o=["Edo","VLK 87","\u0160ina","RUDO","\u0164uk","max","Ko\u013Eaj","ZETA","oko","BUM"];r(),e.lineCap=e.lineJoin="round",e.textAlign="center",e.textBaseline="middle";for(let a=0;a<t;a++){let l=o[r()*o.length|0],c=n/t,h=c*(a+.5),u=i*(.38+r()*.24),f=Math.min(i*.5,c*1.5/l.length);e.save(),e.translate(h,u),e.rotate(-.06-r()*.14),e.transform(1,0,-.22,1,0,0),e.font=`italic 700 ${f}px "Segoe Script", "Brush Script MT", "Comic Sans MS", cursive`,e.strokeStyle=e.fillStyle=["#16181a","#2447a0","#a3262c","#1c1d20","#1f6b3a"][r()*5|0],e.lineWidth=f*.07,e.fillText(l,0,0),e.strokeText(l,0,0);let m=c*.36;e.beginPath(),e.moveTo(-m,f*.52),e.quadraticCurveTo(0,f*.72,m,f*.44),e.lineTo(m*.5,f*.74),e.stroke(),e.lineWidth=f*.03;for(let p=0;p<3;p++){let x=(r()-.5)*m*1.6;e.beginPath(),e.moveTo(x,f*.3),e.lineTo(x,f*(.6+r()*.5)),e.stroke()}e.restore()}},Ud=(s,t,e)=>{s.fillStyle="#5a86cf";for(let[o,a,l]of[[.14,.22,.09],[.3,.12,.07],[.72,.1,.08],[.88,.25,.1],[.09,.5,.07]])for(let c=0;c<5;c++)s.beginPath(),s.arc(t*o+Math.cos(c*1.257)*e*l*.7,e*a+Math.sin(c*1.257)*e*l*.7,e*l*.6,0,7),s.fill();let n=t*.24,i=t*.52,r=t*.12;s.lineWidth=e*.035,s.strokeStyle="#e9d23e",s.fillStyle="#2f7d44",s.beginPath(),s.moveTo(n,e),s.lineTo(n,e*.4+r),s.quadraticCurveTo(n,e*.4,n+r,e*.4),s.lineTo(n+i-r,e*.4),s.quadraticCurveTo(n+i,e*.4,n+i,e*.4+r),s.lineTo(n+i,e),s.fill(),s.stroke();for(let o of[-1,1])s.fillStyle="#eef0ea",s.beginPath(),s.arc(t*.5+o*t*.11,e*.6,e*.085,0,7),s.fill(),s.fillStyle="#16181a",s.beginPath(),s.arc(t*.5+o*t*.1,e*.61,e*.04,0,7),s.fill();s.strokeStyle="#16181a",s.lineWidth=e*.025,s.beginPath(),s.arc(t*.5,e*.72,e*.13,.4,2.74),s.stroke()};var gt=.34,on=gt+3.3,Va=14600364,tu=13350813,Di=10328204,Ss=9383723,Es=4869195,Nd=11840408,Fd=7039591,kn=[-28,-6.2,62,19];function dy(s,t,e){let n=t/kn[2],i=(()=>{let o=91;return()=>(o=o*16807%2147483647)/2147483647})();s.fillStyle="#5f5e5c",s.fillRect(0,0,t,e);for(let o=0;o<6e4;o++){let a=62+i()*72|0;s.fillStyle=`rgba(${a},${a},${a-5},.4)`;let l=.8+i()*.9;s.fillRect(i()*t,i()*e,l,l)}s.scale(n,n),s.translate(-kn[0],-kn[1]);for(let o=0;o<95;o++){let a=kn[0]+i()*kn[2],l=kn[1]+i()*kn[3],c=.8+i()*3.4,h=s.createRadialGradient(a,l,0,a,l,c),u=i()<.6?"150,144,130":"50,50,50";h.addColorStop(0,`rgba(${u},.34)`),h.addColorStop(1,`rgba(${u},0)`),s.fillStyle=h,s.fillRect(a-c,l-c,2*c,2*c)}s.lineCap=s.lineJoin="round",s.strokeStyle="rgba(70,70,71,.75)",s.lineWidth=.65,s.beginPath(),s.moveTo(15.2,12),s.lineTo(14.6,3),s.lineTo(15.6,-6),s.stroke();let r=o=>{for(let[a,l]of[["rgba(48,46,42,.8)",.1],["rgba(104,116,52,.85)",.07]])s.strokeStyle=a,s.lineWidth=l,l<.1&&s.setLineDash([.9,.5,.3,.8]),s.beginPath(),o.forEach(([c,h],u)=>{if(!u)s.moveTo(c,h);else{let[f,m]=o[u-1];s.quadraticCurveTo((f+c)/2+(i()-.5)*.6,(m+h)/2+(i()-.5)*.6,c,h)}}),s.stroke(),s.setLineDash([])};r([[5,1.8],[10,1.4],[17,.6],[24,1.2],[33,.4]]),r([[8,-5.2],[14,-4.6],[23,-4.9],[33,-4.4]]),r([[20,.8],[21.5,5],[20.6,11]]),r([[27,1],[28.4,6],[31,9]]),r([[-26,8.1],[-15,7.8],[-4,8.3],[7,7.6]]),r([[9,11],[10,6.5],[9.4,1.5]]);for(let[o,a,l]of[[6.6,-1.4,2.1],[8,-.8,1.9],[7.1,.2,1.6]]){let c=s.createRadialGradient(o,a,l*.3,o,a,l);c.addColorStop(0,"rgba(150,145,133,.42)"),c.addColorStop(1,"rgba(150,145,133,0)"),s.fillStyle=c,s.fillRect(o-l,a-l,2*l,2*l)}for(let[o,a]of[[18.6,1.9],[12.4,.2]]){s.fillStyle="#55504a",s.beginPath(),s.arc(o,a,.42,0,7),s.fill(),s.fillStyle="#6d5a4b",s.beginPath(),s.arc(o,a,.34,0,7),s.fill(),s.strokeStyle="#453d36",s.lineWidth=.03;for(let l=-2;l<3;l++)s.beginPath(),s.moveTo(o-.26,a+l*.11),s.lineTo(o+.26,a+l*.11),s.stroke()}s.strokeStyle="rgba(214,212,204,.7)",s.lineWidth=.14,s.beginPath(),s.moveTo(11.2,1.2),s.lineTo(13,2.6),s.moveTo(11.3,2.7),s.lineTo(12.9,1.1),s.stroke()}var Ga=null,py=()=>(Ga||(Ga=new $e({map:bs(2048,Math.round(2048*kn[3]/kn[2]),dy),roughness:.95,polygonOffset:!0,polygonOffsetFactor:-1}),zn(Ga,"st-asfalt",.92,je)),Ga);function Wa(s,t,e,n,i,r=.55,o=.28,a=!1){let l=Math.round(i/(a?1.6:1.1)),c=a?12173251:4931384,h=(u,f,m)=>{let p=r+(o-r)*u/l;return[t+f*p,n+i*u/l,e+m*p]};for(let[u,f]of[[-1,-1],[1,-1],[1,1],[-1,1]]){s.rod(h(0,u,f),h(l,u,f),.045,c,4);for(let m=0;m<6&&!a;m++)s.rod(h(m*.35,u*1.02,f*1.02),h((m+1)*.35,u*1.02,f*1.02),.055,m%2?15252764:1776669,4)}for(let u=0;u<l;u++)for(let[f,m,p,x]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])u%2?s.rod(h(u,f,m),h(u+1,p,x),.02,c,3):s.rod(h(u,p,x),h(u+1,f,m),.02,c,3);if(a){for(let u of[.4,-2.6])for(let f=0;f<3;f++){let m=f*2.094+.5,p=t+Math.cos(m)*.75,x=e+Math.sin(m)*.75;s.box(p,n+i+u,x,.16,2.1,.32,15001318,-m)}for(let u of[-.7,-3.7])s.box(t,n+i+u,e,1.7,.06,1.7,10133925);s.rod([t,n+i,e],[t,n+i+3,e],.03,10133925,4);return}for(let u of[0,-1.6]){s.box(t,n+i+u,e,3.4,.14,.14,c);for(let f of[-1.5,0,1.5])s.rod([t+f,n+i+u,e],[t+f,n+i+u+.42,e],.06,7024418,6)}}var Ee={vlaky:is("VLAKY","modra",3),liptov:is("LIPTOV","zelena",5),gorila:is("GORILA","chrom",9),r350:is("350","ohen",4),trat:is("TRA\u0164","ruzova",6),rusen:is("RU\u0160E\u0147","ohen",8),vlachy:is("VLACHY","modra",12),p1:yr(3,1),p2:yr(8,3),p3:yr(15,2),p4:yr(21,3),p5:yr(33,1)};function Od(s,t,e,n,i,r=2.6){let l=(n-i)/3,c=5915704,h=r/2,u=t,f=n;for(let m=0;m<3;m++){let p=Math.round(l/.165),x=5.5/p,g=l/p;for(let E=0;E<p;E++)s.box(u+(E+.5)*x,f-(E+1)*g-.35+g/2,e,x,g+.7,r,E%2?10854550:9999242);let d=u+5.5,v=f-l;s.box(d+2/2,v-.45,e,2,.9,r,10328204);for(let E of[-1,1]){let S=e+E*(h+.09),b=(P,R)=>[u+5.5*P,f-l*P+R,S],C=[b(0,-1.1),b(1,-1.1),b(1,.28),b(0,.28)],z=C.map(([P,R,U])=>[P,R,U+E*.16]);E>0?(s.quad(...z,10196619),s.quad(...[...C].reverse(),10196619)):(s.quad(...[...z].reverse(),10196619),s.quad(...C,10196619)),s.quad(...E>0?[C[3],z[3],z[2],C[2]].reverse():[C[3],z[3],z[2],C[2]],11315100);for(let P of[.65,1.05])s.rod(b(0,P),b(1,P),.028,c,5).rod(b(1,P),[d+2,v+P,S],.028,c,5);for(let P of[0,.5,1])s.rod(b(P,-.2),b(P,2.55),.05,c,6);s.rod(b(-.12,2.55+l*0),b(1.12,2.55),.05,c,6)}for(let E of[0,.5,1])s.rod([u+5.5*E,f-l*E+2.5,e-h-.1],[u+5.5*E,f-l*E+2.5,e+h+.1],.045,c,5);let y=30,_=0,w=1,M=E=>f+2.72-(l-.42)*E,T=(E,S)=>[u-.35+(5.5+2+.55)*E,M(E)+(S%2?.055:0),e-h-.4+(r+.8)*S/y];for(let E=0;E<y;E++){let S=E%2?10261891:11577749;s.quad(T(_,E),T(_,E+1),T(w,E+1),T(w,E),S),s.quad(T(w,E),T(w,E+1),T(_,E+1),T(_,E),7301726)}for(let E=0;E<4;E++){let S=.08+E*.27,b=u-.35+(5.5+2+.55)*S;s.rod([b,M(S)+.1,e-h-.4],[b,M(S)+.1,e+h+.4],.035,6117196,4)}u=d+2,f=v}}function my(s,t){let e=new Ie,n=new xe,i=new ns(1.1),r=new ns(.62),o=[],a=.42,l=(g,d,v,y,_=on,w=Va)=>{r.kvader(g-.03,d+.03,-.7,gt+a,v-.03,y+.03),i.kvader(g,d,gt+a,_,v,y,w)};l(0,4.7,-.35,4.6),l(-17.6,0,-1.7,4.6),l(-22.6,-17.6,-3.4,4.6),l(-37.2,-22.6,-1.8,4.6),l(-40.2,-27.4,3.3,9.5,on+1,Va),n.box(-6.35,gt-.55,-3.05,22.5,1.1,2.72,5983559).box(2.4,gt-.55,-1.02,4.99,1.1,1.4,5983559),n.box(6,.3-.6,-5.05,92,1.2,2.3,Fd).box(-30,gt-.62,-3.1,14.8,1.16,2.7,Fd);let c=(g,d,v=.52)=>{r.kvader(g-v/2-.05,g+v/2+.05,gt-.1,gt+.46,d-v/2-.05,d+v/2+.05),i.kvader(g-v/2,g+v/2,gt+.46,gt+2.66,d-v/2,d+v/2,Va)};for(let g of[4.42,-1.7,-7.8,-13.9])c(g,-4.1);c(4.42,-1.55),i.kvader(-17.6,4.7,gt+2.66,on,-4.36,-3.84,tu),i.kvader(4.16,4.7,gt+2.66,on,-3.84,-.35,Va);for(let g of[-1.7,-7.8,-13.9])i.kvader(g-.2,g+.2,gt+2.8,on,-3.84,-1.7,tu);r.kvader(-.42,.05,gt,gt+1.75,-1.76,-1.3),n.box(-6.5,on-.03,-2.2,22.2,.05,4.2,9078397);let h=(g,d,v,y,_=on)=>{let w=(g+d)/2,M=(v+y)/2,T=d-g,E=y-v;n.box(w,_+.08,M,T-.1,.16,E-.1,Di).box(w,_+.2,M,T,.13,E,Ss).box(w,_+.33,M,T+.1,.14,E+.1,10237490).box(w,_+.42,M,T-.1,.06,E-.1,Es)};h(-18,5.45,-4.95,5.35),h(-23.4,-17,-4.952,5.352),h(-37.9,-22.8,-2.5,5.348),h(-40.9,-26.7,2.7,10.15,on+1);let u=on+.62;for(let g=-37;g<5;g+=3)n.rod([g,on+.4,.4],[g,u,.4],.012,Es,4),g<3&&n.rod([g,u,.4],[g+3,u,.4],.008,Es,4);for(let[g,d]of[[-12,2.4],[-25,1.6]])i.kvader(g-.35,g+.35,on+.4,on+1.35,d-.3,d+.3,tu),n.box(g,on+1.4,d,.86,.1,.76,Di);n.box(4.71,gt+.45+1.03,.68,.05,2.06,1.12,Nd).box(5,gt+2.72,.6,.86,.12,1.95,Di).box(5.02,gt+2.81,.6,.92,.05,2.02,Ss);{let g=gt+2.84,d=gt+3.06,v=[4.72,d,-.35],y=[4.72,d,1.5],_=[5.44,g,1.6],w=[5.44,g,-.4];n.quad(v,y,_,w,Ss),n.tri(y,[4.72,g,1.6],_,Ss),n.tri(v,w,[4.72,g,-.4],Ss)}for(let g=0;g<3;g++)n.box(4.72+(1.05-g*.32)/2,gt+.075+g*.15,.68,1.05-g*.32,.15,1.42-g*.05,g%2?9143930:Di);for(let g of[-.08,1.44]){let d=(v,y)=>[4.76+v*1,gt+.45*(1-v)+y,g];n.rod(d(0,1),d(1,.92),.02,10504255).rod(d(0,.12),d(1,.1),.015,10504255);for(let v=0;v<=8;v++)n.rod(d(v/8,0),d(v/8,1-v*.01),v%8?.009:.02,10504255,4)}for(let[g,d]of[[4.62,-4.42],[-18.2,4.7],[-8.5,4.7]])n.rod([g,gt,d],[g,on,d],.045,4013888,8);let f=(g,d,v,y=1.2,_=1.15,w=gt+1.95,M=0)=>{n.box(g,w,d+v*.02,y+.14,_+.14,.07,14275782).box(g,w,d+v*.045,y,_,.05,M?Nd:2239539).box(g,w-_/2-.1,d+v*.07,y+.24,.05,.16,Ss),M||n.box(g,w,d+v*.07,.05,_,.03,14275782).box(g,w+_*.18,d+v*.07,y,.04,.03,14275782)},m=(g,d,v,y=7027244)=>n.box(g,gt+1.04,d+v*.02,1.12,2.12,.08,14275782).box(g,gt+1.02,d+v*.05,.96,2.02,.06,y).box(g+.36,gt+1.02,d+v*.1,.04,.16,.05,12172480);f(-3.4,-1.7,-1),m(-5.9,-1.7,-1),f(-8.6,-1.7,-1,1.2,1.15,gt+1.95,1),f(-11.2,-1.7,-1),m(-15.2,-1.7,-1,5595226),f(-20.1,-3.4,-1,2.6,1.3);for(let g of[-25,-28.4,-31.8,-35.2])f(g,-1.8,-1);for(let g of[-3,-7,-11,-15])f(g,4.6,1);m(-20.4,4.6,1),f(-24.6,4.6,1);for(let g of[-30.5,-34,-37.5])f(g,9.5,1,1,.9,gt+1.85);n.box(-27.37,gt+3.1,7.6,.06,1.35,2.3,12174536);for(let g=0;g<4;g++)n.box(.8+g*1.05,gt+2.45,4.62,.26,.75,.06,2762790);n.rod([-27.3,gt,4.75],[-27.3,on+1,4.75],.05,Ss,6),r.kvader(-2.4,-.42,gt,gt+1.2,-1.77,-1.68);for(let g of[-10,-12.9]){n.box(g,gt+.46,-2.1,1.7,.05,.42,3092787).box(g,gt+.78,-1.86,1.7,.36,.05,3092787);for(let d of[-.7,.7])n.box(g+d,gt+.23,-2.08,.06,.46,.4,2303270)}n.box(2.9,gt+.46,-.78,1.7,.05,.42,3092787).box(2.9,gt+.78,-.5,1.7,.36,.05,3092787);for(let g of[-.7,.7])n.box(2.9+g,gt+.23,-.74,.06,.46,.4,2303270);{let g=new qt(new tn(3.4,.5),t(s,{h:150}));g.position.set(-4.75,on-.32,-4.375),g.rotation.y=Math.PI,e.add(g)}for(let g of[1.4,-4.7,-10.8])o.push([g,on-.09,-2.9,1.2,.18]);o.push([5,gt+2.63,.6,.25,.25]);{n.box(-29,.38+1.1,-18.2-.75,6,2.1,.06,3875874).box(-29,.38+2.24,-18.2,6.3,.08,1.8,5909030).box(-29,.38+.45,-18.2-.5,5.4,.06,.38,7162412);for(let _ of[-3,3])n.box(-29+_,.38+1.1,-18.2,.06,2.1,1.5,3875874);for(let _ of[-3,0,3])n.rod([-29+_,.38,-18.2+.72],[-29+_,.38+2.2,-18.2+.72],.035,Es)}{let g=[[4.75,-6.2],[33.2,-6.2],[33.2,-2],[32.6,5.5],[33.8,9.6],[31.5,12.2],[24,12],[15,12.4],[9,11.6],[4.6,10.1],[-8,9.7],[-18,9.9],[-27.3,9.5],[-27.3,6.5],[-14,6.3],[-2,6.6],[4,6.1],[5.1,4.8]],d=new ya(new Jr(g.map(([w,M])=>new Rt(w,-M)))).rotateX(-Math.PI/2),v=d.attributes.position,y=d.attributes.uv;for(let w=0;w<v.count;w++)y.setXY(w,(v.getX(w)-kn[0])/kn[2],1-(v.getZ(w)-kn[1])/kn[3]);let _=new qt(d,py());_.position.y=.32,_.receiveShadow=!0,e.add(_)}{let _=gt+6;i.kvader(33.4,43,-.7,_-.5,-1.7,4.1,13087901),i.kvader(33.4-.03,43+.03,-.7,gt+.6,-1.7-.05,4.1+.05,10326146),i.kvader(33.4-.12,33.4+.28,gt+.6,_+.75,-1.7-.12,4.1+.12,12758937),n.box(33.4+.08,_+.8,(-1.7+4.1)/2,.5,.1,4.1- -1.7+.34,Di),n.box((33.4+43)/2+.3,_-.4,(-1.7+4.1)/2,43-33.4+.5,.22,4.1- -1.7+1.5,Di).box((33.4+43)/2+.3,_-.26,(-1.7+4.1)/2,43-33.4+.4,.08,4.1- -1.7+1.4,Es),i.kvader(43,50,-.7,gt+4.6,-1.7+.15,4.1-.1,13483173),n.box(46.6,gt+4.7,1.25,7.4,.2,6.3,Di).box(46.6,gt+4.83,1.25,7.3,.07,6.2,Es);let w=(T,E,S,b)=>n.box(T,gt+3.5,E,S+(b?0:.16),.86,b?S+.16:.05,13815231).box(T+(b?.02:0),gt+3.5,E-(b?0:.02),b?.05:S,.7,b?S:.05,3423554).box(T+(b?.04:0),gt+3.5,E-(b?0:.04),b?.05:.06,.7,b?.06:.05,13815231);w(44.8,-1.7+.13,1.7),w(47.9,-1.7+.13,1.7),w(50.02,0,1.7,1),w(50.02,2.6,1.7,1),n.box(41.6,gt+1.5,-1.7-.02,1.7,3,.07,6252395).box(41.6,gt+1.5,-1.7-.06,.03,2.9,.03,4015175);let M=33.4-.13;n.box(M,gt+1.72,2.05,.06,3.44,2.7,9344927);for(let T of[-1,1]){n.box(M-.04,gt+1.7,2.05+T*.65,.05,3.3,1.24,11844806);for(let E of[.05,1.1,2.15,3.33])n.box(M-.075,gt+E,2.05+T*.65,.03,.09,1.24,10660790)}n.box(M-.08,gt+1.75,1.5,.02,.36,.26,13914154).box(M-.09,gt+1.82,1.44,.02,.18,.12,15921124).box(M-.1,gt+1.12,1.95,.05,.05,.16,3882818);for(let T=0;T<4;T++){let E=35.4+T*2.15;n.box(E,gt+2.3,4.1+.01,1.05,2.3,.05,7170656).box(E,gt+2.2,4.1+.03,.95,2.1,.04,10462604).box(E,gt+3.05,4.1+.05,.55,.5,.04,14869212).box(E,gt+3.05,4.1+.07,.42,.37,.03,3752522).box(E,gt+1.1,4.1+.09,1.2,.06,.18,Di);for(let S=1;S<8;S++)n.box(E,gt+1.15+S*.26,4.1+.052,.95,.015,.01,8357231)}n.rod([33.4+.35,gt,4.1+.14],[33.4+.35,_-.5,4.1+.14],.055,12170140,8);for(let T of[35.6,38.4])f(T,-1.7,-1,1.1,1.2,gt+3.2);for(let T of[36.5,38,39.5])n.rod([T,_-.25,.4],[T,_+.7,.4],.07,7024418,6).box(T,_+.75,.4,.5,.06,.3,Es)}for(let[g,d,v]of[[13.2,-5.1,-1],[15.5,-19.4,1],[-44,-4.6,-1]]){let y=d+v*(d<-10?5.6:4.8);n.rod([g,-.4,d],[g,8.3,d],.15,3813933,10);for(let _=0;_<12;_++)n.rod([g,.36+_*.17,d],[g,.53+_*.17,d],.158,_%2?1776669:15778586,10);n.rod([g,6.95,d],[g,6.95,y],.03,5982784).rod([g,5.9,d],[g,6.9,y],.025,5982784).rod([g,6.95,d],[g,6.95,d+v*.5],.075,7024418,8)}for(let[g,d]of[[11.6,-4.9],[29,-4.9],[21,11.6]]){let v=d<0?1:-1;n.box(g,gt,d,.5,.14,.5,Di).rod([g,gt,d],[g,gt+5.2,d],.055,10134182,8).rod([g,gt,d],[g,gt+1,d],.085,10134182,8).box(g,gt+5.22,d+v*.25,.26,.09,.75,6121067),o.push([g,gt+5.16,d+v*.3,.2,.5])}Wa(n,31.6,-4.6,.2,10.5),Wa(n,34.5,-22.6,-.6,11.4),Wa(n,40.5,-4.9,.2,9.4),Wa(n,30.7,26.3,-1,40,1.15,.42,!0);for(let g of[-1.5,0,1.5])for(let d of[0,-1.6]){let v=[31.6+g,11.1+d,-4.6],y=[34.5+g,11.2+d,-22.6],_=v;for(let w=1;w<=6;w++){let M=w/6,T=[v[0]+(y[0]-v[0])*M,v[1]+(y[1]-v[1])*M-2.4*M*(1-M),v[2]+(y[2]-v[2])*M];n.rod(_,T,.012,2236962,3),_=T}d||n.rod(v,[38+g,gt+6.75,.4],.012,2236962,3)}Od(n,54.6,-7.95,.74,-6.65),n.box(53.95,.3,-7.95,1.4,.86,2.9,10328204),Od(n,56.4,-21.9,.72,-6.6),n.box(54.6,.27,-20.4,3.7,.88,5.8,10328204);for(let[g,d]of[[[56.4,.7,-17.6],[56.4,.7,-20.5]],[[52.9,.7,-17.55],[56.4,.7,-17.55]],[[52.9,.7,-23.25],[56.4,.7,-23.25]]]){for(let v of[.55,1.05])n.rod([g[0],g[1]+v,g[2]],[d[0],d[1]+v,d[2]],.028,5915704,5);for(let v of[0,.5,1])n.rod([g[0]+(d[0]-g[0])*v,.6,g[2]+(d[2]-g[2])*v],[g[0]+(d[0]-g[0])*v,1.78,g[2]+(d[2]-g[2])*v],.035,5915704,5)}let p=Math.PI/2,x=(g,d,v,y,_,w,M)=>e.add(zd(g,d,g>2.4?1024:512,v,y,_,w,M));x(3.05,1.75,p,4.735,gt+1.28,3.02,Ee.vlaky),x(1.05,.8,p,4.742,gt+1.75,.68,Ee.p1),x(3.6,1.6,Math.PI,2,gt+1.5,-.385,Ee.rusen),x(3.1,1.2,Math.PI,-10,gt+.68,-1.79,Ee.liptov),x(2.3,1.1,Math.PI,-13.4,gt+1.3,-1.79,Ee.p3),x(3.4,1.15,Math.PI,-20.1,gt+.66,-3.44,Ee.gorila),x(3.4,1.2,Math.PI,-26.7,gt+.68,-1.84,Ee.r350),x(3,1.2,Math.PI,-33.5,gt+1,-1.84,Ee.p4),x(3,1.2,0,-5,gt+.68,4.64,Ee.trat),x(3.2,1.2,0,-13,gt+.68,4.64,Ee.rusen),x(2,1.1,0,-9,gt+.9,4.64,Ee.p2),x(3.6,1.6,p,-27.36,gt+1.15,7.1,Ee.vlachy),x(3.2,1.4,0,2.4,gt+1.05,4.64,Ee.p3);for(let[g,d]of[[4.42,Ee.p1],[-1.7,Ee.p5],[-7.8,Ee.p1],[-13.9,Ee.p5]])x(.48,.7,p,g+.265,gt+1.35,-4.1,d),x(.48,.7,Math.PI,g,gt+1.5,-4.365,d);return x(.48,.7,p,4.685,gt+1.4,-1.55,Ee.p5),x(1.9,1.35,-p,33.24,gt+.72,-.55,Ud),x(1.2,.8,-p,33.24,gt+1.95,-.75,Ee.p1),x(2.4,1.3,-p,33.19,gt+.95,2.05,Ee.p4),x(4.6,1.7,Math.PI,37.2,gt+1.35,-1.76,Ee.liptov),x(4.4,1.8,Math.PI,46.4,gt+1.4,-1.6,Ee.gorila),x(3.6,1.6,p,50.05,gt+1.3,1.6,Ee.rusen),x(1.4,.9,Math.PI,41.6,gt+1.5,-1.81,Ee.p1),x(2.8,1.5,0,-30.5,1.35,-18.91,Ee.trat),x(2.6,1.4,0,-27.6,1.35,-18.91,Ee.r350),x(3.4,1.5,Math.PI,-29,1.35,-18.99,Ee.gorila),{G:e,b:n,o:i,t:r,svetla:o}}var Bd={nazov:"Liptovsk\xE9 Vlachy",p:[194747001,490877774],os:[17.3,-3.5],podlazia:1,zem:.28,casti:[[-17.6,4.7,-4.4,4.6],[-22.6,-17.6,-3.4,4.6],[-37.2,-22.6,-1.8,4.6],[-40.2,-27.4,3.3,9.5],[33.3,50,-1.7,4.2]],obrys:[[4.7,-4.4],[4.7,4.6],[-27.4,4.6],[-27.4,9.5],[-40.2,9.5],[-40.2,3.3],[-37.2,3.3],[-37.2,-1.8],[-22.6,-1.8],[-22.6,-3.4],[-17.6,-3.4],[-17.6,-4.4]],plocha:[-42,53,-4.9,12.5],postav:my};var eu={"Liptovsk\xE9 Vlachy":Bd};var Vn=11774874,zi=10261636,Hd=8222570,nu=4408906,gy=14998723,Xa=2973608,ni=11875370,iu=2304817,xy=10465466,vy=2047817,Tt=-1.2,Vd=null,yy=()=>Vd||(Vd=new $e({roughness:.35,map:bs(256,512,(s,t,e)=>{let n=s.createLinearGradient(0,0,0,e);n.addColorStop(0,"#39443f"),n.addColorStop(.45,"#5d716d"),n.addColorStop(1,"#a9c0c0"),s.fillStyle=n,s.fillRect(0,0,t,e);let i=5,r=()=>(i=i*16807%2147483647)/2147483647;for(let o=0;o<420;o++){let a=r()*t,l=e*(.12+r()*.5);s.fillStyle=`rgba(${200+r()*55|0},${222+r()*33|0},${222+r()*33|0},${.1+r()*.35})`,s.fillRect(a,l,1+r()*2.5,e-l)}})}));function _y(){let s=new Ie,t=new xe,e=new ns(1.6),n=new ns(.62),i=[],r=(h,u,f,m,p,x,g)=>t.box((h+u)/2,(f+m)/2,(p+x)/2,u-h,m-f,x-p,g),o=(h,u=Xa)=>{for(let f=1;f<h.length;f++){let[m,p,x]=h[f-1],[g,d,v]=h[f],y=Math.hypot(g-m,v-x),_=Math.max(1,Math.round(y/1.8));for(let w of[.4,.75,1.1])t.rod([m,p+w,x],[g,d+w,v],w>1?.045:.03,u,5);for(let w=0;w<=_;w++){let M=w/_,T=m+(g-m)*M,E=p+(d-p)*M,S=x+(v-x)*M;t.rod([T,E,S],[T,E+1.1,S],.04,u,5)}}},a=[-13.5,-6.2,1.1,8.4],l=.95;r(-14.45,9.35,-20,Tt-1.1,-5.9,20.3,zi),r(-13,8,-18,-17.78,-10.8,-5.9,2442830);for(let h of a)r(h-l,h+l,-20,Tt-1.1,-10.3,-5.9,Vn),r(h-l-.18,h+l+.18,Tt-2.1,Tt-1.1,-10.5,-5.9,Vn),r(h-l-.02,h+l+.02,-20,-16.6,-10.36,-5.9,Hd);for(let h=1;h<4;h++){let u=a[h-1]+l,f=a[h]-l,m=(u+f)/2,p=f-u,x=new qt(new tn(p,12.5),yy());x.position.set(m,-13.4,-6),x.rotation.y=Math.PI,x.receiveShadow=!0,s.add(x),r(u,f,-7.2,-3.4,-6.4,-6.1,4871772);for(let g=0;g<4;g++)r(u,f,-6.9+g*1.1,-6.68+g*1.1,-6.6,-6.4,3687242);r(u,f,-7.3,-7,-6.7,-6,3687242);for(let g of[u+.12,f-.12])r(g-.12,g+.12,-20,Tt-1.1,-7,-6.4,3883847);r(u,f,Tt-1.9,Tt-1.1,-10.1,-9.3,zi)}r(-14.7,9.6,Tt-1.1,Tt-.3,-10.6,20.4,Vn),r(-14.9,9.8,Tt-.3,Tt,-10.8,20.5,10064767);for(let h=1;h<4;h++){let u=(a[h-1]+a[h])/2;r(u-2.5,u+2.5,Tt,Tt+.03,-8.6,-3.4,2896952);for(let f=0;f<6;f++)r(u-2.5,u+2.5,Tt+.03,Tt+.1,-8.4+f*.95,-8.22+f*.95,7309207);for(let f of[-2.55,2.55])r(u+f-.1,u+f+.1,Tt,Tt+.35,-8.7,-3.3,Xa)}for(let h=1;h<4;h++){let u=(a[h-1]+a[h])/2;r(u-2.7,u+2.7,Tt,Tt+1.5,2.2,8.4,9149606);for(let f=0;f<18;f++){let m=(p,x)=>[u+Math.cos(p/18*Math.PI)*2.7,Tt+1.5+Math.sin(p/18*Math.PI)*2.7,x];t.quad(m(f,8.4),m(f,2.2),m(f+1,2.2),m(f+1,8.4),xy),t.tri([u,Tt+1.5,2.2],m(f+1,2.2),m(f,2.2),8886692),t.tri([u,Tt+1.5,8.4],m(f,8.4),m(f+1,8.4),8886692)}for(let f=0;f<=5;f++)for(let m=0;m<14;m++){let p=m/14*Math.PI,x=(m+1)/14*Math.PI,g=2.4+f*1.16;t.rod([u+Math.cos(p)*2.74,Tt+1.5+Math.sin(p)*2.74,g],[u+Math.cos(x)*2.74,Tt+1.5+Math.sin(x)*2.74,g],.06,8229019,4)}t.rod([u,Tt+4.2,5.3],[u,Tt+4.9,5.3],.3,8229019,10),r(u-.5,u+.5,Tt,Tt+1.9,2.08,2.22,5072501)}for(let h of[-9.9,-2.6]){for(let u=0;u<8;u++)r(h-2.6,h+2.6,Tt+.35+u*.24,Tt+.48+u*.24,-10.2,-10.02,15790314);for(let u=0;u<=4;u++)t.rod([h-2.6+u*1.3,Tt,-10.05],[h-2.6+u*1.3,Tt+2.25,-10.05],.05,15000797,5)}r(3.2,7.4,Tt,Tt+1.1,-1.8,.8,6258588),r(-13,-10.6,Tt,Tt+1.7,11,14,8360605),r(-6,-2,Tt,Tt+.9,11.4,13.6,6258588),r(2,4.4,Tt,Tt+2.2,11,13.4,12174020),o([[-14.7,Tt,20.2],[-14.7,Tt,-10.6],[-12.7,Tt,-10.6]]),o([[.2,Tt,-10.6],[9.4,Tt,-10.6]]),o([[-14.7,Tt,10],[9.4,Tt,10]]),o([[-14.7,Tt,1.2],[-11,Tt,1.2]]),r(9.3,19.2,Tt-1.3,Tt-.3,-12.2,4.6,Vn),r(9.1,19.4,Tt-.3,Tt,-12.4,4.8,10064767);for(let[h,u]of[[18.6,-11.6],[18.6,-5.6],[13.6,-11.6]])r(h-.55,h+.55,-16,Tt-1.3,u-.55,u+.55,Vn);r(18.3,19.2,-16,Tt-1.3,-1.4,4.6,Vn),r(9.3,19.2,-16,Tt-1.3,3.8,4.6,zi),r(9.4,18.3,-12.6,-12.1,-12,4,7828330),r(11,13.4,-12.1,-9.2,3.6,3.8,5072501),r(9.36,9.5,-12.1,-8.6,-8,-4,iu),r(9.35,19.2,Tt-1.3,Tt,4.6,20.4,Vn);{let h=Tt-1.3,u=(m,p)=>[19.2,p,m],f=(m,p)=>[9.35,p,m];t.quad(u(4.6,h),u(20.4,h),u(20.4,-3.6),u(4.6,-13),zi),t.quad(u(4.6,-13),u(20.4,-3.6),u(20.4,h),u(4.6,h),zi),t.quad(f(4.6,-14),u(4.6,-14),u(4.6,h),f(4.6,h),Vn)}r(-17.3,-14.45,-14,Tt-.6,5.8,20.3,zi),o([[-17.1,Tt-.6,20.2],[-17.1,Tt-.6,6],[-14.9,Tt-.6,6]]),o([[19.1,Tt,20.2],[19.1,Tt,-12.1],[9.6,Tt,-12.1]]),o([[9.6,Tt,4],[9.6,Tt,14]]),r(-13.5,8.5,-6.3,-6.1,20.4,24.5,vy);for(let h of[-9.9,-2.6,4.7]){r(h-2.8,h+2.8,-12,Tt-1.1,20.3,20.42,1712162);for(let u=0;u<=18;u++)t.box(h-2.7+u*.3,-4.2,20.5,.05,6,.1,5923944)}for(let h of[13.4,19])r(-14,19,Tt,Tt+.12,h-.06,h+.06,7036242);{let u=Tt+.12,f=5.4;for(let m of[-2.4,2.4])for(let p of[13.4,19])t.box(14.2+m,u+.35,p,1.2,.5,.45,3813936),t.rod([14.2+m,u+.5,p],[14.2+m,u+f,p],.2,ni,8);for(let m of[2.6,f]){for(let p of[13.4,19])r(14.2-2.7,14.2+2.7,u+m-.22,u+m+.22,p-.18,p+.18,ni);for(let p of[-2.4,2.4])r(14.2+p-.18,14.2+p+.18,u+m-.22,u+m+.22,11.8,21.6,ni)}for(let m of[-2.4,2.4])t.rod([14.2+m,u+.5,13.4],[14.2+m,u+2.6,19],.08,ni,5).rod([14.2+m,u+2.6,19],[14.2+m,u+f,13.4],.08,ni,5);for(let m of[13.4,19])t.rod([14.2-2.4,u+2.6,m],[14.2+2.4,u+f,m],.08,ni,5).rod([14.2+2.4,u+2.6,m],[14.2-2.4,u+f,m],.08,ni,5);r(14.2-2.8,14.2+2.8,u+f+.22,u+f+.32,11.6,21.6,9382434),o([[14.2-2.8,u+f+.3,11.6],[14.2+2.8,u+f+.3,11.6],[14.2+2.8,u+f+.3,21.6],[14.2-2.8,u+f+.3,21.6],[14.2-2.8,u+f+.3,11.6]],ni),r(14.2-2.8,14.2+2.8,u+2.7,u+2.8,11.8,16,9382434),o([[14.2-2.8,u+2.8,11.8],[14.2+2.8,u+2.8,11.8]],ni),t.box(14.2-.6,u+f+1.1,15.4,2.4,1.5,2.2,ni).box(14.2+1.2,u+f+.9,18.8,1.4,1.1,1.6,13223096),t.rod([14.2-1.6,u+f+.9,18.8],[14.2+.2,u+f+.9,18.8],.42,8005666,12),t.box(14.2+1.8,u+3.9,12.6,1.7,2,1.6,ni).box(14.2+1.8,u+4.2,12.6,1.74,.9,1.3,iu),t.box(14.2,u+1.1,20.9,4.2,1.4,.5,8005666);for(let m of[-1.5,1.5])t.rod([14.2+m,u+f,20.9],[14.2+m,u+1.8,20.9],.03,2236962,4)}let c=(h,u=!0)=>{for(let f=1;f<h.length;f++){let[m,p,x]=h[f-1],[g,d,v]=h[f],y=Math.hypot(g-m,d-p),_=-(d-p)/y*.45,w=(g-m)/y*.45,M=[m-_,0,p-w],T=[g-_,0,d-w],E=[g+_,0,d+w],S=[m+_,0,p+w],b=(z,P)=>[z[0],P,z[2]],C=Math.max(1,Math.round(y/6));t.quad(b(T,-20),b(M,-20),b(M,x),b(T,v),zi),t.quad(b(S,-20),b(E,-20),b(E,v),b(S,x),zi),t.quad(b(M,x),b(S,x),b(E,v),b(T,v),10064767),t.quad(b(E,-20),b(T,-20),b(T,v),b(E,v),Vn),t.quad(b(M,-20),b(S,-20),b(S,x),b(M,x),Vn);for(let z=1;z<C;z++){let P=z/C,R=m+(g-m)*P,U=p+(d-p)*P;t.box(R,(x+(v-x)*P-20)/2,U,.12,x+(v-x)*P+19.8,.96,Hd,Math.atan2(-(d-p),g-m))}}u&&o(h.map(([f,m,p])=>[f,p,m]))};c([[-14.9,-10.2,-5.4],[-15.6,-20,-8.6],[-17,-40.9,-12.6],[-28,-51,-12.9]]),c([[11.2,-12.4,-10.6],[11,-26,-11.6],[10.6,-41.5,-12.6]]),r(9.6,11.6,-20,-12.6,-43.6,-41.4,Vn);for(let h=0;h<14;h++){let u=h/14;t.box(-28.6-u*1.5,-13.2-h*.34,-51.4-u*4.6,2,.2,.4,11182994,-.3)}for(let h of[-1,1])for(let u of[.6,1.1])t.rod([-28.6+h,-13+u,-51.4],[-30.1+h,-17.6+u,-56],.045,Xa,5);for(let h of[[[-15.1,-6,-10.2,-25,-10.6],[-15.6,-13,-11.6,-25,-12.2],[-16,-22,-12.7,-25.5,-13.2],[-17.2,-41.2,-13.1,-27,-14]],[[11.4,-8,-12.2,20,-12.6],[11.4,-14,-12,20,-12.7],[11.2,-26,-12.2,20,-13],[10.9,-41.6,-13,20,-14.6]]])for(let u=1;u<h.length;u++){let[f,m,p,x,g]=h[u-1],[d,v,y,_,w]=h[u],M=[[f,p,m],[d,y,v],[_,w,v],[x,g,m]];t.quad(...f<0?M:M.reverse(),3361039)}{let h=11,u=()=>(h=h*16807%2147483647)/2147483647,f=new va(1,0),m=new Qt,p=new ze,x=new V;for(let g=0;g<190;g++){let d=-53-u()*52,v=u(),y=g%5===0,_=.35+u()*.55,w=y?9.5+v*4:-19.5-v*5;y&&d>-56||(m.compose(x.set(w,-17.9+v*3.1,d),p.setFromEuler(new Ge(u()*6,u()*6,u()*6)),new V(_*(.8+u()*.7),_*.75,_*(.8+u()*.6))),t.geo(f,[10722704,9275516,11841183,8157294][u()*4|0],m))}}{let h=[27.5,-.7,19],u=[27.5,-11.6,.5];for(let f of[-1.1,1.1])t.quad([h[0]+f-.15,h[1]+.5,h[2]],[h[0]+f+.15,h[1]+.5,h[2]],[u[0]+f+.15,u[1]+.5,u[2]],[u[0]+f-.15,u[1]+.5,u[2]],10064767),r(h[0]+f-.15,h[0]+f+.15,-13,u[1]+.5,u[2],u[2]+.2,Vn);for(let f=0;f<46;f++){let m=f/46;t.box(27.5,h[1]+(u[1]-h[1])*m,h[2]+(u[2]-h[2])*m,2,.5,.42,f%2?9410720:8358032)}for(let f of[-1.1,1.1])for(let m of[1,1.5])t.rod([27.5+f,h[1]+m,h[2]],[27.5+f,u[1]+m,u[2]],.04,Xa,5)}e.kvader(30,48.6,-16,-5.7,-35.6,-21,gy),r(29.75,48.85,-5.7,-5.35,-35.85,-20.75,14209208),r(30.1,48.5,-5.35,-5.28,-35.5,-21.1,nu),r(38.5,41,-5.3,-4.9,-30,-28,7040366);for(let h of[32.4,35,37.6]){r(h-.6,h+.6,-10.6,-8,-35.72,-35.58,15921382);for(let u of[-.28,.28])r(h+u-.23,h+u+.23,-10.5,-8.1,-35.78,-35.6,iu)}r(39.4,48.4,-9.7,-9.55,-35.75,-35.6,13616813);for(let h of[41.4,45.4])for(let u of[-1.1,0,1.1])t.rod([h+u,-8.3,-35.6],[h+u,-8.1,-36.7],.09,7024418,6).rod([h+u,-8.1,-36.7],[h+u,-11.8,-36.5],.03,2763304,4),r(h+u-.12,h+u+.12,-9.9,-9.4,-36.7,-36.3,5917248);r(48.58,48.7,-12.4,-8.6,-33.5,-30,15789798),r(48.58,48.7,-12.4,-8.6,-28.5,-25,15789798),r(32,35,-12.4,-9,-21.05,-20.9,8358800),r(48.6,51,-13.6,-12.3,-36,-33.5,zi),t.rod([-31,-13,-8],[-31,9,-8],.17,14869730,10).box(-31,9.05,-8,.7,.18,.34,13685456),i.push([-31,8.95,-8,1.2,.4]),t.box(60,-11.4,-11,5,2.6,2.6,9144960,.1).box(60,-10.05,-11,5.4,.15,3,6184279,.1).box(53.5,-11.4,-9.5,3.2,2.5,2.5,2909104,.1),t.box(18,-11.8,-30,1.3,2,.3,5013416).rod([17.4,-13.4,-30],[17.4,-11,-30],.05,nu,5).rod([18.6,-13.4,-30],[18.6,-11,-30],.05,nu,5);for(let[h,u]of[[-13.9,-9.8],[8.8,9.4],[18.7,-11.7]])t.rod([h,Tt,u],[h,Tt+4.4,u],.05,10134182,8),t.box(h,Tt+4.45,u,.7,.1,.3,3817540),i.push([h,Tt+4.37,u,.55,.24]);return{G:s,b:t,o:e,t:n,svetla:i}}var su=[194472700,490969400],qa=[.62,-.785],My=72950,by=111200,ao=(s,t)=>{let e=Math.hypot(...qa),n=qa[0]/e,i=qa[1]/e;return[Math.round(su[0]+(s*n-t*i)/My*1e7),Math.round(su[1]-(s*i+t*n)/by*1e7)]},Gd={nazov:"Vodn\xE1 elektr\xE1re\u0148 Be\u0161e\u0148ov\xE1",druh:"vodn\xE1 elektr\xE1re\u0148",p:su,os:qa,podlazia:1,dosah:90,casti:[[-17.4,19.2,4.6,20.4],[-14.5,19.2,-12.2,4.6],[30,48.6,-35.6,-21],[21.2,30,-26.1,-19.7]],obrys:[[-17.4,20.4],[-17.4,5.9],[-14.7,5.9],[-14.7,-10.6],[9.2,-10.6],[9.2,-12.3],[19.3,-12.3],[19.3,20.4]],jamy:[[-12,7.4,-13,1,-17.9],[-18.6,13.4,-44,-10,-17.9]],okolie:()=>({travniky:[[[-150,-30],[-90,-70],[-13,-75],[30,-70],[75,-62],[130,-25],[130,21],[40,21],[-40,21],[-150,5],[-150,-30]],[[-150,30],[-40,31],[40,31],[130,38],[130,95],[-150,85],[-150,30]]].map(s=>s.map(t=>ao(...t))),voda:[[[-15.3,-8],[-15.6,-22],[-16.8,-42],[10.4,-42],[10.4,-12.6],[8,-8],[-15.3,-8]].map(s=>ao(...s))],parkoviska:[{povrch:"asfalt",auta:0,bezCiar:1,p:[[19.4,-12.4],[19.4,1],[30,-4],[62,-14],[100,-20],[100,-24],[60,-18.5],[49,-17],[30,-17.5],[24,-13],[19.4,-12.4]].map(s=>ao(...s))}],ploty:[[[29.5,-20],[27,-30],[15,-52],[15,-60],[52,-58],[55,-40],[52,-22]],[[21,21.2],[60,21],[110,17]]].map(s=>({p:s.map(t=>ao(...t))})),vysadba:[[-26,9,0,1.15],[-30.5,3,0,.62],[-39,-9,0,1.2],[-43,-14,0,1.05],[-41,-4,1,.8],[-34,-27,4,1],[-40,-31,4,1.4],[-47,-24,12,.95],[-52,-10,12,1.05],[-55,0,12,.9],[-58,-19,6,1],[-60,-8,12,1],[-50,-36,6,.9],[-57,-32,2,.9],[16,-66,4,1.4],[19,-69,4,1.1],[13.5,-71,6,.6],[62,-34,2,.6],[66,-38,4,1.4]].map(([s,t,e,n])=>({p:ao(s,t),t:e,s:n}))}),postav:_y};var ss=[Gd];var _r=(s,t,e)=>{let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++)s[i][1]>e!=s[r][1]>e&&t<(s[r][0]-s[i][0])*(e-s[i][1])/(s[r][1]-s[i][1])+s[i][0]&&(n=!n);return n},br=(s,t,e)=>{if(!s.ob)return Math.hypot(s.c[0]-t,s.c[1]-e)-s.r;let[n,i,r,o,a,l,c,h]=s.ob,u=t-n,f=e-i,m=u*r+f*o,p=f*r-u*o;return Math.hypot(Math.max(a-m,0,m-l),Math.max(c-p,0,p-h))},En=200,Sy=new V(0,1,0);function ru(s,t,e){return s.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; float qH(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float qN(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(qH(i),qH(i+vec3(1,0,0)),f.x),mix(qH(i+vec3(0,1,0)),qH(i+vec3(1,1,0)),f.x),f.y),mix(mix(qH(i+vec3(0,0,1)),qH(i+vec3(1,0,1)),f.x),mix(qH(i+vec3(0,1,1)),qH(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 qp=mod(vQ,vec3(2000.0)); diffuseColor.rgb*=${(1-e).toFixed(2)}+${(2*e).toFixed(2)}*(qN(qp*${t.toFixed(1)})*0.55+qN(qp*${(t*5.3).toFixed(1)})*0.45);`)},s}function Ey(){let s=rn(5),t=512,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d");n.fillStyle="#3d3935",n.fillRect(0,0,t,t);for(let r=0;r<5200;r++){let o=s()*t,a=s()*t,l=4+s()*6,c=5+(s()*3|0),h=s()*6.28,u=92+s()*88,f=s()*16,m=[];for(let p=0;p<c;p++){let x=h+p/c*6.28,g=l*(.7+s()*.45);m.push([Math.cos(x)*g,Math.sin(x)*g*.85])}for(let p of[0,-t,t])for(let x of[0,-t,t]){let g=o+p,d=a+x;if(g<-12||g>t+12||d<-12||d>t+12)continue;let v=(y,_,w)=>{n.beginPath(),m.forEach((M,T)=>T?n.lineTo(g+M[0]*w+y,d+M[1]*w+_):n.moveTo(g+M[0]*w+y,d+M[1]*w+_)),n.closePath(),n.fill()};n.fillStyle="rgba(18,16,14,.75)",v(1.6,2,1.08),n.fillStyle=`rgb(${u+f|0},${u+f*.45|0},${u-5|0})`,v(0,0,1),n.fillStyle="rgba(255,250,240,.16)",v(-.8,-1,.6)}}let i=new We(e);return i.wrapS=i.wrapT=Jn,i.anisotropy=12,i.colorSpace=be,i}function Mr(s,t={}){let e=t.w||1024,n=t.h||192,i=document.createElement("canvas");i.width=e,i.height=n;let r=i.getContext("2d");r.fillStyle=t.bg||"#12408f",r.fillRect(0,0,e,n),t.frame!==!1&&(r.strokeStyle=t.fg||"#fff",r.lineWidth=n*.035,r.strokeRect(n*.06,n*.06,e-n*.12,n-n*.12)),r.fillStyle=t.fg||"#fff",r.textAlign="center",r.textBaseline="middle";let o=n*.56;do r.font=`700 ${o}px Arial, sans-serif`,o-=3;while(r.measureText(s).width>e*.9);r.fillText(s,e/2,n*.53);let a=new We(i);return a.colorSpace=be,a.anisotropy=8,new $e({map:a,roughness:.5})}var Ya=class{constructor(t,e){this.scene=t,this.net=e,this.loaded=new Map,this.range=1700,this.lamps=[],this.m={ballast:new Le({map:Ey()}),top:new $e({color:12172480,metalness:.95,roughness:.28}),side:ru(new $e({color:5978664,metalness:.2,roughness:.85}),1.5,.25),sleeper:ru(new Le({color:16777215}),2.5,.28),stat:ru(new $e({vertexColors:!0,roughness:.82,metalness:.05}),.9,.13),glow:new Ue({vertexColors:!0,fog:!1}),wire:new Ti({color:2762790}),mast:new $e({vertexColors:!0,roughness:.6,metalness:.35})},zn(this.m.ballast,"lozko",.62,je),zn(this.m.sleeper,"podval",.5,je),zn(this.m.stat,"stanica",.92,je),this.sleeperG=new Mn(2.5,.2,.27),this.sleeperG.translate(0,-.27,0),this.mastG=this.mast(),this.reset()}mast(){let t=new xe,e=9212566,n=7024418;return t.box(.09,3.4,0,.03,8,.24,e).box(-.09,3.4,0,.03,8,.24,e).box(0,3.4,0,.18,8,.03,e).box(0,-.45,0,.7,.5,.7,10131344),t.rod([-.1,6.95,0],[-3.05,6.95,0],.028,e).rod([-.1,5.95,0],[-3.05,6.92,0],.024,e).rod([-1.55,6.42,0],[-2.7,5.78,0],.018,e).rod([-2.7,5.78,0],[-3.1,5.53,0],.014,e),t.rod([-.2,6.95,0],[-.55,6.95,0],.075,n,8).rod([-.2,5.98,0],[-.5,6.08,0],.075,n,8),t.build()}reset(){for(let t of this.loaded.values())this.dispose(t);this.loaded.clear(),this.pieces=new Map,this.platforms=[],this.buildings=[],this.crossings=[],this.lamps=[],this.wait=[],this.navest=new Map,this.predl=new Set,this.plochy=[]}obj(t,e,n,i,r,o,a){let l=this.up?this.up.naj(t,e,n):null;return this.ED&&!l&&this.ED.push({d:t,x:e,z:n,y:i,r,h:o,...a}),!!l}dispose(t){this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry!==this.sleeperG&&e.geometry!==this.mastG&&e.geometry!==this.signG&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose()})}put(t,e,n,i){let r=Math.floor(t/En)+","+Math.floor(e/En);this.pieces.has(r)||this.pieces.set(r,{runs:[],plats:[],blds:[],sigs:[],stops:[],decks:[],tubes:[],cross:[],zn:[]}),this.pieces.get(r)[n].push(i);let o=this.loaded.get(r);o&&(this.dispose(o),this.loaded.delete(r))}add(t,e){let n=this.net,i=(o,a,l,c)=>this.put(o,a,l,c),r=t.map(o=>{let a=[];for(let u=0;u<o.n;u++){if(u){let f=o.s[u]-o.s[u-1],m=Math.ceil(f/25),p=[];for(let x=1;x<m;x++)p.push(x/m);for(let x of[...o.br,...o.tu])for(let g of x){let d=(g-o.s[u-1])/f;d>.001&&d<.999&&p.push(d)}p.sort((x,g)=>x-g);for(let x of p)a.push([o.x[u-1]+(o.x[u]-o.x[u-1])*x,o.z[u-1]+(o.z[u]-o.z[u-1])*x,o.s[u-1]+f*x])}a.push([o.x[u],o.z[u],o.s[u]])}let l=(u,f)=>u.some(m=>f>=m[0]-.05&&f<=m[1]+.05);a.forEach((u,f)=>{let m=a[Math.max(0,f-1)],p=a[Math.min(a.length-1,f+1)],x=Math.hypot(p[0]-m[0],p[1]-m[1])||1;u.push((p[0]-m[0])/x,(p[1]-m[1])/x,n.y(o.i,u[2]),l(o.tu,u[2])?2:l(o.br,u[2])?1:0)});for(let[u,f]of[[o.br,"decks"],[o.tu,"tubes"]])for(let m of u)for(let p=m[0],x=Math.max(1,Math.ceil((m[1]-m[0])/180)),g=0;g<x;g++){let d=p+(m[1]-p)*g/x,v=p+(m[1]-p)*(g+1)/x,y=n.at(o.i,(d+v)/2);i(y.x,y.z,f,{e:o.i,a:d,b:v,p0:g===0,p1:g===x-1,L:m[1]-m[0]})}let c=null,h=null;for(let u=1;u<a.length;u++){let f=(a[u][0]+a[u-1][0])/2,m=(a[u][1]+a[u-1][1])/2,p=Math.floor(f/En)+","+Math.floor(m/En);p!==h&&(h=p,c={e:o.i,pts:[a[u-1]]},i(f,m,"runs",c)),c.pts.push(a[u])}for(let u of[0,1])if(!n.links.has(o.i*2+u)){let f=n.at(o.i,u?o.len:0),m=u?1:-1;i(f.x,f.z,"stops",{y:n.y(o.i,u?o.len:0),x:f.x,z:f.z,fx:f.tx*m,fz:f.tz*m})}return a});for(let o of e.sg){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l);{let h=this.navest.get(o[0]);h||this.navest.set(o[0],h=[]),h.push({s:l,dir:o[2],kind:o[3],dwarf:o[4],ref:o[5],x:c.x,z:c.z,y:n.y(o[0],l),fx:c.tx*o[2],fz:c.tz*o[2]})}i(c.x,c.z,"sigs",{y:n.y(o[0],l),x:c.x,z:c.z,fx:c.tx*o[2],fz:c.tz*o[2],kind:o[3],dwarf:o[4],ref:o[5]})}for(let o of e.x){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l),h={e:o[0],s:l,x:c.x,z:c.z,y:n.y(o[0],l),u:[o[2],o[3]],w:o[4],track:o[5],bar:o[6]};this.crossings.push(h),i(c.x,c.z,"cross",h)}for(let[o,a,l,c,h]of e.zn||[]){let u=n.zc(o,a/1e5*n.edges[o].c[n.edges[o].n-1]),f=n.at(o,u);i(f.x,f.z,"zn",{t:c,v:h,x:f.x,z:f.z,y:n.y(o,u),fx:f.tx*l,fz:f.tz*l})}for(let[o,a,l]of e.km||[]){let c=n.edges[o];for(let h=l>0?(100-a%100)%100:a%100;h<c.c[c.n-1];h+=100){let u=Math.round((a+l*h)/100)*100,f=n.zc(o,h),m=n.at(o,f);u>=0&&i(m.x,m.z,"zn",{t:"km",v:u,x:m.x,z:m.z,y:n.y(o,f),fx:m.tx,fz:m.tz})}}for(let o of e.pl)this.wait.push(["p",o]);for(let o of e.b)eu[n.stations[o.s].name]||this.wait.push(["b",o]);return this.predlohy(),this.wait=this.wait.filter(([o,a])=>{let l=n.pts(a.p),c=n.yNear(l[0][0],l[0][1],o==="p"?20:90);if(c===null)return!0;if(o==="p"){let h=[];for(let f=0;f<l.length;f+=2)h.push([...l[f],...l[f+1],n.yNear((l[f][0]+l[f+1][0])/2,(l[f][1]+l[f+1][1])/2,20)??c]);let u={st:a.s,rows:h,n:a.n,k:a.k};this.platforms.push(u);for(let f=1;f<h.length;f++){let m=h[f-1],p=h[f];f%6===2&&this.lamps.push([(m[0]+m[2])/2,(m[1]+m[3])/2,m[4]]),i((m[0]+p[2])/2,(m[1]+p[3])/2,"plats",{p:u,i:f})}}else{let h=l.reduce((f,m)=>[f[0]+m[0]/l.length,f[1]+m[1]/l.length],[0,0]),u={st:a.s,l:a.l,pts:l,c:h,r:Math.max(...l.map(f=>Math.hypot(f[0]-h[0],f[1]-h[1]))),y:n.yNear(h[0],h[1],90)??c};u.nad=this.podBudovou(l),this.buildings.push(u),i(h[0],h[1],"blds",u)}return!1}),r}predlohy(){let t=this.net;for(let e of[...Object.values(eu),...ss]){if(this.predl.has(e))continue;let n=e.druh?-1:t.stations.findIndex(x=>x.name===e.nazov);if(!e.druh&&(n<0||!t.stations[n].on.length))continue;let i=t.X(e.p[0]),r=t.Z(e.p[1]),o=t.yNear(i,r,e.dosah||40);if(o===null)continue;this.predl.add(e);let a=Math.hypot(...e.os),l=e.os[0]/a,c=e.os[1]/a,h=(x,g)=>[i+x*l-g*c,r+x*c+g*l],u=e.obrys.map(x=>h(...x)),f=([x,g,d,v])=>h((x+g)/2,(d+v)/2),m=x=>[i,r,l,c,...x];for(let x of e.casti){let[g,d,v,y]=x;this.buildings.push({st:n,l:e.podlazia,pts:[[g,v],[d,v],[d,y],[g,y]].map(_=>h(..._)),c:f(x),r:Math.hypot(d-g,y-v)/2,y:o,ob:m(x)})}for(let[x,g,d,v,y]of e.jamy||[])this.plochy.push({c:f([x,g,d,v]),r:Math.hypot(g-x,v-d)/2,y:o+y,ob:m([x,g,d,v]),jama:1});e.plocha&&this.plochy.push({c:f(e.plocha),r:Math.hypot(e.plocha[1]-e.plocha[0],e.plocha[3]-e.plocha[2])/2,y:o+e.zem,ob:m(e.plocha)});let p=f(e.casti[0]);this.put(p[0],p[1],"blds",{st:n,l:e.podlazia,pts:u,c:p,r:Math.max(...u.map(x=>Math.hypot(x[0]-p[0],x[1]-p[1]))),y:o,m:e,x:i,z:r,ux:l,uz:c})}}predloha(t,e,n,i,r){let o=Dd(),{G:a,b:l,o:c,t:h,svetla:u}=n.m.postav(n.m.nazov,Mr);for(let[f,m]of[[l,this.m.stat],[c,o.omietka],[h,o.tehla]]){let p=new qt(f.build(),m);p.castShadow=p.receiveShadow=!0,a.add(p)}a.position.set(n.x-i,0,n.z-r),a.rotation.y=Math.atan2(-n.uz,n.ux),e.add(a);for(let[f,m,p,x,g]of u)t.box(n.x-i+f*n.ux-p*n.uz,m,n.z-r+f*n.uz+p*n.ux,x,.05,g,16772548,a.rotation.y)}podBudovou(t,e){let n=t.map(u=>u[0]),i=t.map(u=>u[1]),r=this.net,o=r.cell,a=Math.min(...n),l=Math.max(...n),c=Math.min(...i),h=Math.max(...i);for(let u=Math.floor(a/o);u<=Math.floor(l/o);u++)for(let f=Math.floor(c/o);f<=Math.floor(h/o);f++)for(let[m,,p,x,g,d]of r.grid.get(u+","+f)||[]){let v=Math.ceil(Math.hypot(g-p,d-x)/3)||1;for(let y=0;y<=v;y++)if(_r(t,p+(g-p)*y/v,x+(d-x)*y/v)){let _=r.edges[m];if(_.tu.length){let w=1e9,M=0;for(let T=0;T<_.n;T++){let E=Math.hypot(_.x[T]-p,_.z[T]-x);E<w&&(w=E,M=_.s[T])}if(_.tu.some(T=>M>=T[0]-5&&M<=T[1]+5))continue}if(!e||_.main||!_r(t,_.x[0],_.z[0])&&!_r(t,_.x[_.n-1],_.z[_.n-1]))return!0}}return!1}blocked(t,e,n){let i=this.platforms.filter(o=>o.rows.some(a=>Math.hypot(a[0]-t,a[1]-e)<n+12)),r=this.buildings.filter(o=>Math.hypot(o.c[0]-t,o.c[1]-e)<o.r+n+10);return!i.length&&!r.length?null:(o,a,l=.4)=>{for(let c of r)if(br(c,o,a)<l)return!0;for(let c of i)for(let h=1;h<c.rows.length;h++){let u=c.rows[h-1],f=c.rows[h],m=(u[0]+u[2])/2,p=(u[1]+u[3])/2,x=(f[0]+f[2])/2,g=(f[1]+f[3])/2,d=x-m,v=g-p,y=d*d+v*v,_=Math.max(0,Math.min(1,((o-m)*d+(a-p)*v)/y));if(Math.hypot(m+d*_-o,p+v*_-a)<Math.hypot(u[0]-u[2],u[1]-u[3])/2+l)return!0}return!1}}sweep(t,e,n,i,r){let o=[],a=[],l=[],c=[];for(let u of t)for(let[f,m,p,x]of e){let g=Math.hypot(p-f,x-m),d=-(x-m)/g,v=(p-f)/g,y=o.length/3;u.pts.forEach((_,w)=>{let M=-_[4],T=_[3];for(let[E,S]of[[f,m],[p,x]])o.push(_[0]-n+M*E,S+_[5],_[1]-i+T*E),a.push(M*d,v,T*d),r&&l.push((_[0]-n+M*E)/2.5,(_[1]-i+T*E)/2.5);if(w){let E=y+w*2;c.push(E-2,E-1,E,E-1,E+1,E)}})}let h=new se;return h.setAttribute("position",new St(o,3)),h.setAttribute("normal",new St(a,3)),r&&h.setAttribute("uv",new St(l,2)),h.setIndex(c),h}build(t){let e={},n=p=>{let x=this.vrstvy?p:"vse";return e[x]||(e[x]={b:new xe,glow:new xe,glowN:new xe,T:new Ha,LA:[],v:p})},i=this.pieces.get(t),[r,o]=t.split(",").map(Number),a=r*En,l=o*En,c=new Ie;c.position.set(a,0,l);let h=(p,x,g,d=!0)=>{let v=new qt(p,x);return v.castShadow=g,v.receiveShadow=d,c.add(v),v},u=(p,x)=>{let g=n(p),d=c.children.length;if(this.T=g.T,this.LA=g.LA,x(g.b,g.glow,g.glowN),this.vrstvy)for(let v=d;v<c.children.length;v++)c.children[v].traverse(y=>y.layers.set(Cn[p]))};this.ED=this.vrstvy?c.userData.ed=[]:null,i.runs.length&&u("kolaje",()=>{h(this.sweep(i.runs,[[-3.1,Sn-.05,-1.95,-.2],[-1.95,-.2,1.95,-.2],[1.95,-.2,3.1,Sn-.05]],a,l,!0),this.m.ballast,!1);let p=.7535,x=[],g=[];for(let S of[-p,p])x.push([S-.036,0,S+.036,0]),g.push([S-.036,-.045,S-.036,0],[S-.012,-.15,S-.012,-.045],[S-.072,-.17,S-.012,-.145],[S+.036,0,S+.036,-.045],[S+.012,-.045,S+.012,-.15],[S+.012,-.145,S+.072,-.17]);h(this.sweep(i.runs,x,a,l),this.m.top,!1),h(this.sweep(i.runs,g,a,l),this.m.side,!1);let d=[],v=new ze,y=new Qt,_=new V(1,1,1),w=new V;for(let S of i.runs){let b=this.net.edges[S.e];for(let C=1;C<S.pts.length;C++){let z=S.pts[C-1],P=S.pts[C],R=P[2]-z[2],U=Math.atan2(P[0]-z[0],P[1]-z[1]);for(let I=Math.ceil(z[2]/.61)*.61;I<P[2];I+=.61){let L=(I-z[2])/R;d.push([z[0]+(P[0]-z[0])*L-a,z[5]+(P[5]-z[5])*L-.002*(S.e%6),z[1]+(P[1]-z[1])*L-l,U,b.main,Math.atan2(z[5]-P[5],R)])}}}let M=new Rn(this.sleeperG,this.m.sleeper,d.length),T=new Ut(9276035),E=new Ge(0,0,0,"YXZ");d.forEach((S,b)=>{v.setFromEuler(E.set(S[5],S[3],0)),y.compose(w.set(S[0],S[1],S[2]),v,_),M.setMatrixAt(b,y),M.setColorAt(b,T)}),M.receiveShadow=!0,M.computeBoundingSphere(),c.add(M),c.userData.sleepers=M}),i.runs.length&&u("trakcia",()=>this.catenary(i.runs,c,a,l));let f=this.SL||[];this.SL=null,u("kolaje",p=>{for(let x of i.decks)this.deck(p,x,a,l);for(let x of i.tubes)this.tube(c,x,a,l);for(let x of i.cross)this.crossing(p,x,a,l)}),u("stanice",(p,x,g)=>{for(let d of i.plats)this.platform(p,g,c,d,a,l)});let m=(p,x,g)=>u(p,(d,v,y)=>{let _=[d,v,y].map(M=>M.p.length),w=c.children.length;g(d,v,y),[d,v,y].forEach((M,T)=>{for(let E=_[T]+1;E<M.p.length;E+=3)M.p[E]+=x});for(let M=w;M<c.children.length;M++)c.children[M].position.y+=x});for(let p of i.blds)this.obj(p.st<0?"stavba":"stanica",p.c[0],p.c[1],p.y+(p.nad?7.3:-1),p.r,p.l*3.5+2,{pts:p.pts,st:p.st,meno:p.m&&p.m.nazov})||m("stanice",p.y,(x,g,d)=>this.building(x,d,c,p,a,l));for(let p of i.sigs)this.obj("navestidlo",p.x-p.fz*2.36,p.z+p.fx*2.36,p.y,.7,p.dwarf?1:5.6,{kind:p.kind,ref:p.ref}),m("navestidla",p.y,(x,g)=>this.signal(x,g,p,a,l));for(let p of i.stops)this.obj("zarazadlo",p.x,p.z,p.y-.5,1.6,2);for(let[p,x]of[[i.decks,"most"],[i.tubes,"tunel"]])for(let g of p){let d=this.net.at(g.e,(g.a+g.b)/2);this.obj(x,d.x,d.z,this.net.y(g.e,(g.a+g.b)/2)-1.8,2.6,x==="most"?1.6:8,{dl:g.L})}for(let p of i.stops)m("kolaje",p.y,x=>this.buffer(x,p,a,l));u("trakcia",(p,x,g)=>{for(let[d,v,y,_,w,M,T]of f)p.rod([d,v+M-.35,y],[d+_*T,v+M,y+w*T],.035,7041654,5).box(d+_*T,v+M,y+w*T,.7,.1,.28,3817540,Math.atan2(-w,_)),g.box(d+_*T,v+M-.07,y+w*T,.55,.04,.2,16769710,Math.atan2(-w,_))}),u("navestidla",p=>{for(let x of i.zn)Id(p,this.T,x,this,a,l)}),c.userData.lamps=[];for(let p of Object.values(e))u(p.v,()=>{if(p.LA.length&&c.add(Da(p.LA.map(x=>[x[0],x[1],x[2],x[4]||[0,0,0,0].fill(x[3]-.14)]))),p.T.empty||h(p.T.build(),Pd(),!1),p.b.empty||h(p.b.build(),this.m.stat,!0),p.glow.empty||h(p.glow.build(),this.m.glow,!1,!1),!p.glowN.empty){let x=h(p.glowN.build(),this.m.glow,!1,!1);x.visible=this.night>.4,c.userData.lamps.push(x)}});return this.ED=null,c}lampaStoziar(t,e,n,i,r,o,a){let l=Se(Math.round(t),Math.round(e))%100,c=1e9,h=1;for(let g of this.net.stations){let d=Math.hypot(g.x-t,g.z-e);d<c&&(c=d,h=g.halt)}let u=this.crossings.some(g=>Math.hypot(g.x-t,g.z-e)<45);if(l>=(c<(h?130:700)?62:u?80:7))return;let f=7.4,m=1.5,p=t-o,x=e-a;(this.SL||(this.SL=[])).push([p,n,x,i,r,f,m]),this.LA.push([p+i*m,n+f-.12,x+r*m,n-.17])}catenary(t,e,n,i){let r=[],o=[],a=this.net,l=54;for(let c of t){let h=a.edges[c.e];if(!h.el)continue;let u=h.c[h.n-1],f=Math.max(1,Math.round(u/l)),m=u/f,p=h.len/f,x=y=>a.zc(c.e,y*m),g=c.pts[0][2],d=c.pts[c.pts.length-1][2],v=y=>{let _=a.at(c.e,x(y)),w=y===0||y===f?0:y%2?.2:-.2;return{x:_.x,z:_.z,rx:-_.tz,rz:_.tx,zz:w,y:a.y(c.e,x(y))}};for(let y=0;y<f;y++){let _=x(y+.5);if(_<g||_>=d)continue;let w=v(y),M=v(y+1),T=(C,z)=>{let P=x(y+C),R=a.at(c.e,P),U=w.zz+(M.zz-w.zz)*C;return[R.x-R.tz*U-n,z+a.y(c.e,P),R.z+R.tx*U-i]},E=8,S=T(0,5.52),b=T(0,6.95);for(let C=1;C<=E;C++){let z=C/E,P=T(z,5.52),R=6.95-1*4*z*(1-z),U=T(z,p<25?6.95:R);o.push(...S,...P,...b,...U),C<E&&p>=25&&o.push(...P,...U),S=P,b=U}if(y>0||p>40)for(let C of c.e%2?[1,-1]:[-1,1]){let z=w.x+w.rx*3.15*C,P=w.z+w.rz*3.15*C;if(h.tu.some(U=>x(y)>U[0]-1&&x(y)<U[1]+1)||a.near(z,P,6)<2.45)continue;let R=this.blocked(z,P,4);if(!(R&&R(z,P,-.3))){if(this.obj("stoziar",z,P,w.y-.6,.7,8.2))break;r.push([z-n,P-i,Math.atan2(-w.rz*C,w.rx*C),w.y]),this.lampaStoziar(z,P,w.y,-w.rx*C,-w.rz*C,n,i);break}}}}if(o.length){let c=new se;c.setAttribute("position",new St(o,3));let h=new ji(c,this.m.wire);e.add(h),e.userData.wire=h}if(r.length){let c=new Rn(this.mastG,this.m.mast,r.length),h=new Qt,u=new ze;r.forEach((f,m)=>{u.setFromAxisAngle(Sy,f[2]),h.compose(new V(f[0],f[3],f[1]),u,new V(1,1,1)),c.setMatrixAt(m,h)}),c.castShadow=c.receiveShadow=!0,c.computeBoundingSphere(),e.add(c)}}tube(t,e,n,i){let r=this.net,o=e.b-e.a,a=Math.max(1,Math.ceil(o/12)),l=[],c=r.at(e.e,(e.a+e.b)/2),h=d=>r.near(c.x-c.tz*d*4.4,c.z+c.tx*d*4.4,3,e.e)<2.4,u=[[0,6.7],[1.4,6.5],[2.5,5.8],[3.1,4.4],[3.3,2.2],[3.3,-.62]],f=[[0,6.7],[2.5,6.7]],m=new xe,p=[...h(-1)?f:u].reverse().map(([d,v])=>[-d,v]).concat((h(1)?f:u).slice(1));for(let d=0;d<=a;d++){let v=e.a+o*d/a,y=r.at(e.e,v);l.push({x:y.x-n,z:y.z-i,y:r.y(e.e,v),rx:-y.tz,rz:y.tx,tx:y.tx,tz:y.tz})}let x=(d,v,y,_=0)=>[d.x+d.rx*v+d.tx*_,d.y+y,d.z+d.rz*v+d.tz*_];for(let d=1;d<=a;d++){let v=l[d-1],y=l[d];for(let _=1;_<p.length;_++)m.quad(x(v,...p[_-1]),x(v,...p[_]),x(y,...p[_]),x(y,...p[_-1]),d%2?2828583:3157547);m.quad(x(v,-3.3,-.62),x(y,-3.3,-.62),x(y,3.3,-.62),x(v,3.3,-.62),2499359)}for(let[d,v,y]of[[l[0],e.p0,-.4],[l[a],e.p1,.4]])if(v)for(let _=1;_<p.length;_++){let w=b=>{let C=b[1]>5?1.9:1.2;return[b[0]*(1+1.3/Math.max(3.3,Math.abs(b[0])+.01)*(Math.abs(b[0])>1?1:.4)),b[1]>0?b[1]+(b[1]>4?C:0):b[1]-1]},M=p[_-1],T=p[_],E=w(M),S=w(T);m.quad(x(d,...M,y),x(d,...T,y),x(d,...S,y),x(d,...E,y),10130308),m.quad(x(d,...E,y),x(d,...S,y),x(d,...S,-y*3),x(d,...E,-y*3),9077880),m.quad(x(d,...M,y),x(d,...T,y),x(d,...T,0),x(d,...M,0),6972762)}let g=new qt(m.build(),this.m.tube||(this.m.tube=new Le({vertexColors:!0,side:He})));g.castShadow=!0,t.add(g)}deck(t,e,n,i){let r=e.b-e.a,o=Math.max(1,Math.ceil(r/8)),a=this.net,l=2.5,c=[];for(let p=0;p<=o;p++){let x=e.a+r*p/o,g=a.at(e.e,x);c.push({x:g.x-n,z:g.z-i,y:a.y(e.e,x),rx:-g.tz,rz:g.tx})}let h=(p,x,g)=>[p.x+p.rx*x,p.y+g,p.z+p.rz*x],u=9407362,f=5925468,m=r>14?-1.75:-1.25;for(let p=1;p<=o;p++){let x=c[p-1],g=c[p];t.quad(h(x,-l,-.5),h(x,l,-.5),h(g,l,-.5),h(g,-l,-.5),u),t.quad(h(x,l,m),h(x,-l,m),h(g,-l,m),h(g,l,m),u),t.quad(h(x,-l,m),h(x,-l,-.1),h(g,-l,-.1),h(g,-l,m),u),t.quad(h(x,l,-.1),h(x,l,m),h(g,l,m),h(g,l,-.1),u);for(let d of[-l,l])if(!(a.near(x.x+n+x.rx*d*1.7,x.z+i+x.rz*d*1.7,4,e.e)<2.6)){t.rod(h(x,d,-.1),h(x,d,1),.03,f,5);for(let y of[.5,1])t.rod(h(x,d,y),h(g,d,y),.024,f,5)}}for(let[p,x]of[[c[0],e.p0],[c[o],e.p1]])x&&t.box(p.x,p.y-3.4,p.z,5.4,5.6,1.2,10130826,Math.atan2(-p.rz,p.rx));if(r>34){let p=Math.round(r/24);for(let x=1;x<p;x++){let g=c[Math.round(o*x/p)];t.box(g.x,g.y-11,g.z,3.6,19,1.5,10130826,Math.atan2(-g.rz,g.rx))}}}crossing(t,e,n,i){let r=this.net.at(e.e,e.s),o=e.y,a=r.x-n,l=r.z-i,c=e.u,h=[-c[1],c[0]],u=e.w/2+.4,f=e.track?8023382:5921371,m=(v,y,_)=>[a+c[0]*v+h[0]*y,o+_,l+c[1]*v+h[1]*y],p=Math.max(.45,Math.abs(r.tx*h[0]+r.tz*h[1])),x=1.9/p,g=7.5/p,d=[[-g,-.62],[-x,-.012],[x,-.012],[g,-.62]];for(let v=1;v<4;v++){let[y,_]=d[v-1],[w,M]=d[v];t.quad(m(y,u,_),m(w,u,M),m(w,-u,M),m(y,-u,_),f);for(let T of[-1,1]){let E=[m(y,u*T,_),m(w,u*T,M),m(w,u*T,M-.6),m(y,u*T,_-.6)];T>0&&E.reverse(),t.quad(...E,7235934)}}if(!e.track){for(let v of[-1,1]){let[y,,_]=m(-v*(5.2/p),(u+.9)*v,0),w=Math.atan2(c[0]*v,c[1]*v);if(!(this.net.near(y+n,_+i,4)<2.6)){t.rod([y,o-.7,_],[y,o+2.4,_],.05,14211282);for(let M of[.6,-.6])t.geo(new Mn(1.15,.14,.03),15921386,new Qt().makeRotationFromEuler(new Ge(0,w,M,"YXZ")).setPosition(y,o+2.35,_));e.sk=p}}e.sk=p}}platform(t,e,n,{p:i,i:r},o,a){let l=R=>[R[2],R[3],R[0],R[1],R[4]],c=l(i.rows[r-1]),h=l(i.rows[r]),u=.38+c[4],f=.38+h[4],m=[c[0]-o,c[1]-a],p=[c[2]-o,c[3]-a],x=[h[0]-o,h[1]-a],g=[h[2]-o,h[3]-a],d=(R,U,I)=>[R[0]+(U[0]-R[0])*I,R[1]+(U[1]-R[1])*I],v=(R,U)=>[R[0],U,R[1]],y=Math.hypot(p[0]-m[0],p[1]-m[1]),_=[[0,.16,12104874],[.16,.3,15329247],[.3,y-.3,7828590],[y-.3,y-.16,15329247],[y-.16,y,12104874]];for(let[R,U,I]of _)U>R&&t.quad(v(d(m,p,R/y),u),v(d(x,g,R/y),f),v(d(x,g,U/y),f),v(d(m,p,U/y),u),I);let w=Sn-.1+Math.min(c[4],h[4]),M=10262413;t.quad(v(m,w),v(x,w),v(x,f),v(m,u),M),t.quad(v(p,u),v(g,f),v(g,w),v(p,w),M),r===1&&t.quad(v(m,u),v(p,u),v(p,w),v(m,w),M),r===i.rows.length-1&&t.quad(v(g,f),v(x,f),v(x,w),v(g,w),M);let T=(m[0]+p[0])/2,E=(m[1]+p[1])/2,S=(p[0]-m[0])/y,b=(p[1]-m[1])/y,C=Math.atan2(-b,S),z=i.rows.length,P=(R,U,I,L)=>!this.obj(R,T+o,E+a,u-.1,U,I,{st:i.st,...L});if(Ld(t,this.T,i,r,{je:P,net:this.net,mx:T,mz:E,Y:u,W:y,a:[S,b],L:Math.hypot(x[0]-m[0],x[1]-m[1]),vol:this.net.near(c[0],c[1],4)<2.2?this.net.near(c[2],c[3],4)<2.2?0:1:-1}),r%3===2&&P("lampast",.5,5)){let R=[T,E],U=(L,A,F)=>[R[0]+S*L-b*A,F,R[1]+b*L+S*A],I=y/2-.05;this.LA.push([T,5.1+c[4],E,0,[U(-I,-10,u+.03),U(I,-10,u+.03),U(I,10,u+.03),U(-I,10,u+.03)]],[T,5.1+c[4],E,c[4]-.17]),t.rod([T,u,E],[T,5.2+c[4],E],.055,5002072).box(T,5.22+c[4],E,Math.min(1.9,y),.07,.12,5002072,C);for(let L of[-1,1])e.box(T+S*L*.7,5.17+c[4],E+b*L*.7,.42,.04,.2,16773320,C)}if(r%6===4&&y>1.6&&P("lavicka",.95,.8)){t.box(T,u+.45,E,.42,.05,1.7,9067052,C);for(let R of[-.65,.65])t.box(T-b*R,u+.22,E+S*R,.36,.44,.06,3817283,C)}if((r===Math.max(1,Math.floor(z*.2))||r===Math.floor(z*.75))&&P("tabula",1.6,3)){let R=this.net.stations[i.st].name,U=(this.signM||(this.signM={}))[R]||(this.signM[R]=Mr(R)),I=3.1,L=-b,A=S;for(let F of[-1.3,1.3])t.rod([T+L*F,u,E+A*F],[T+L*F,2.95+c[4],E+A*F],.04,5002072);for(let F of[0,Math.PI]){let W=new qt(this.signG||(this.signG=new tn(3.1,.58)),U);W.position.set(T+(F?-S:S)*.045,2.6+c[4],E+(F?-b:b)*.045),W.rotation.y=Math.atan2(S,b)+F,n.add(W)}t.box(T,2.6+c[4],E,.07,.62,I+.06,864108,C)}}nadTratou(t,e,n,i,r,o){let a=i.pts.map(E=>[E[0]-r,E[1]-o]);a.length>3&&Math.hypot(a[0][0]-a[a.length-1][0],a[0][1]-a[a.length-1][1])<.1&&a.pop();let l=0;a.forEach((E,S)=>{let b=a[(S+1)%a.length];l+=E[0]*b[1]-b[0]*E[1]}),l<0&&(a=a.reverse());let c=Math.max(1,i.l-1),h=7.35,u=h+1+c*3.6,f=13617336,m=5593434,p=9408394,x=a.map(E=>new Rt(E[0],E[1])),g=0,d=null;for(let[E,S,b]of hi.triangulateShape(x,[])){let C=(R,U)=>[a[R][0],U,a[R][1]],z=(a[S][0]-a[E][0])*(a[b][1]-a[E][1])-(a[b][0]-a[E][0])*(a[S][1]-a[E][1]),P=z>0?[E,S,b]:[E,b,S];t.tri(C(P[0],h),C(P[1],h),C(P[2],h),p),t.tri(C(P[0],u),C(P[2],u),C(P[1],u),8224898)}a.forEach((E,S)=>{let b=a[(S+1)%a.length],C=Math.hypot(b[0]-E[0],b[1]-E[1]);if(C<.2)return;let z=(b[0]-E[0])/C,P=(b[1]-E[1])/C,R=P,U=-z,I=Math.atan2(-P,z),L=(A,F,W)=>[E[0]+z*A+R*W,F,E[1]+P*A+U*W];t.quad(L(C,h,0),L(0,h,0),L(0,u+.6,0),L(C,u+.6,0),f),t.box(...L(C/2,h+.35,.1),C+.2,.9,.24,m,I).box(...L(C/2,u+.5,0),C+.3,.3,.4,14999764,I);for(let A=0;A<c;A++){let F=h+2.7+A*3.6,W=Math.max(1,Math.floor(C/2.4));if(C<1.6)break;t.box(...L(C/2,F,.02),C-.5,2.2,.1,15328988,I);for(let X=0;X<W;X++){let K=(X+.5)*C/W;t.box(...L(K,F,.06),C/W-.24,2,.06,2503742,I),Se(X*5+A,S*11)%5<3&&e.box(...L(K,F,.08),C/W-.28,1.95,.04,16769188,I)}}C>g&&(g=C,d=[L,C,I,z,P])});let[,,,v,y]=d,_=[0,0];for(let E of a)_[0]+=E[0]/a.length,_[1]+=E[1]/a.length;let w=(E,S)=>this.net.near(E+r,S+o,8);for(let E=-14;E<=14;E++)for(let S=-14;S<=14;S++){let b=null;for(let C of[0,.8,-.8,1.6,-1.6,2.4,-2.4]){let z=_[0]+v*E*9-y*(S*7+C),P=_[1]+y*E*9+v*(S*7+C);if(!_r(a,z,P))continue;let R=w(z,P);R>2.35&&(!b||R>b[2])&&(b=[z,P,R])}b&&(t.box(b[0],h/2-.4,b[1],.55,h+.8,.55,10724252,Math.atan2(-y,v)),e.box(b[0]+v*4.5,h-.06,b[1]+y*4.5,1.3,.08,.22,16773327,Math.atan2(-y,v)))}let M=this.net.stations[i.st].name,T=Mr(M,{bg:"#0d2f6c",fg:"#ffffff",w:1024,h:100,frame:!1});for(let[E,S]of a.entries()){let b=a[(E+1)%a.length],C=Math.hypot(b[0]-S[0],b[1]-S[1]);if(C<14)continue;let z=(b[1]-S[1])/C,P=-(b[0]-S[0])/C,R=Math.min(12,C*.6),U=new qt(new tn(R,R*.1),T);U.position.set((S[0]+b[0])/2+z*.26,h+.4,(S[1]+b[1])/2+P*.26),U.scale.y=.75,U.rotation.y=Math.atan2(z,P),n.add(U)}}building(t,e,n,i,r,o){if(i.m)return this.predloha(e,n,i,r,o);if(i.nad)return this.nadTratou(t,e,n,i,r,o);let a=i.pts.map(X=>[X[0]-r,X[1]-o]),l=0;a.forEach((X,K)=>{let et=a[(K+1)%a.length];l+=X[0]*et[1]-et[0]*X[1]}),l<0&&(a=a.reverse());let c=Math.max(1,i.l),h=c*3.5+.5,u=Sn-.1,f=14204806,m=9275002,p=0,x=1,g=0;a.forEach((X,K)=>{let et=a[(K+1)%a.length],H=Math.hypot(et[0]-X[0],et[1]-X[1]),Q=(et[0]-X[0])/H,Z=(et[1]-X[1])/H,$=Z,ht=-Q,pt=Math.atan2(-Z,Q);H>p&&(p=H,x=Q,g=Z);let mt=(Dt,jt,Y)=>[X[0]+Q*Dt+$*Y,jt,X[1]+Z*Dt+ht*Y];t.quad(mt(H,.5,0),mt(0,.5,0),mt(0,h,0),mt(H,h,0),f),t.quad(mt(H,u,.08),mt(0,u,.08),mt(0,.5,.08),mt(H,.5,.08),m),t.quad(mt(H,.5,.08),mt(0,.5,.08),mt(0,.5,0),mt(H,.5,0),m),t.box(...mt(H/2,h-.12,.08),H+.16,.24,.16,15722191,pt);let Mt=Math.floor(H/2.9);for(let Dt=0;Dt<c;Dt++)for(let jt=0;jt<Mt;jt++){let Y=(jt+.5)*H/Mt,ce=2+Dt*3.5,Gt=Dt===0&&Mt>2&&jt===Mt>>1,Yt=Gt?2.5:1.65,Ht=Gt?1.15:ce;t.box(...mt(Y,Ht,.03),1.32,Yt+.22,.1,Gt?5913122:15854816,pt);let fe=!Gt&&Se(jt*7+Dt,K*13)%3===0;t.box(...mt(Y,Ht+(Gt?.35:0),.07),Gt?.8:1.08,Gt?Yt*.55:Yt,.06,2042419,pt),Gt||t.box(...mt(Y,Ht,.1),.06,Yt,.05,15854816,pt),fe&&e.box(...mt(Y,Ht,.085),1.06,Yt-.03,.04,16766346,pt)}});let d=1e9,v=-1e9,y=1e9,_=-1e9;for(let X of a){let K=X[0]*x+X[1]*g,et=-X[0]*g+X[1]*x;d=Math.min(d,K),v=Math.max(v,K),y=Math.min(y,et),_=Math.max(_,et)}let w=.6;d-=w,v+=w,y-=w,_+=w;let M=(_-y)/2,T=M*.62,E=Math.min((v-d)/2-.1,M),S=(X,K,et)=>[X*x-K*g,et,X*g+K*x],b=(y+_)/2,C=h-.02,z=8141608,P=S(d+E,b,C+T),R=S(v-E,b,C+T),U=S(d,y,C),I=S(v,y,C),L=S(v,_,C),A=S(d,_,C);if(M>11){for(let[X,K,et]of hi.triangulateShape(a.map(H=>new Rt(H[0],H[1])),[])){let H=(a[K][0]-a[X][0])*(a[et][1]-a[X][1])-(a[et][0]-a[X][0])*(a[K][1]-a[X][1]),Q=Z=>[a[Z][0],h,a[Z][1]];t.tri(Q(X),H>0?Q(et):Q(K),H>0?Q(K):Q(et),8224898)}a.forEach((X,K)=>{let et=a[(K+1)%a.length],H=Math.hypot(et[0]-X[0],et[1]-X[1]);H>.2&&t.box((X[0]+et[0])/2,h+.3,(X[1]+et[1])/2,H+.3,.7,.35,14998726,Math.atan2(X[1]-et[1],et[0]-X[0]))})}else t.quad(I,U,P,R,z),t.quad(A,L,R,P,z),t.tri(U,A,P,z),t.tri(L,I,R,z),t.quad(U,I,L,A,12168076);M<=11&&t.box(...S((d+v)/2+1.5,b+.8,C+T),.7,1.7,.7,9062968,Math.atan2(-g,x));let F=this.net.stations[i.st].name,W=Mr(F,{bg:"#f4efe2",fg:"#1b1b1b"});for(let[X,K]of[[y+w,0],[_-w,Math.PI]]){let et=new qt(new tn(Math.min(6,p*.6),Math.min(6,p*.6)*.1875),W),H=S((d+v)/2,X+(K?.2:-.2),c>1?3.75:h-.65);et.position.set(...H),et.rotation.y=Math.atan2(-g,x)+(K?0:Math.PI),n.add(et)}}signal(t,e,n,i,r){let o=-n.fz,a=n.fx,l=Math.atan2(-n.fx,-n.fz),c=n.x-i+o*2.36,h=n.z-r+a*2.36,u=2764080,f=(x,g,d=0)=>[c-n.fx*g+o*d,x,h-n.fz*g+a*d];if(n.dwarf||n.kind==="s"){let x=n.dwarf?.1:3.2;t.box(c,x/2-.4,h,.14,x+.6,.14,10133668,l).box(c,x+.25,h,.3,.55,.2,1382170,l),e.box(...f(x+.12,.11),.13,.13,.02,3108095,l);return}t.rod([c,Sn,h],[c,4.3,h],.075,15263972,8).box(c,Sn+.15,h,.5,.5,.5,10131344);for(let x=0;x<3;x++)t.rod([c,.6+x*1.2,h],[c,1.2+x*1.2,h],.079,n.kind==="m"?12854813:3093559,8);let m=n.kind==="d"?2:4,p=.28*m+.2;t.box(c,4.3+p/2,h,.42,p,.22,1382170,l);for(let x=0;x<m;x++){let g=4.3+p-.24-x*.28;t.box(...f(g+.09,.19),.2,.02,.16,1382170,l),x===1?e.box(...f(g,.12),.15,.15,.02,4063098,l):t.box(...f(g,.115),.15,.15,.02,3159098,l)}}buffer(t,e,n,i){let r=e.x-n,o=e.z-i,a=Math.atan2(-e.fx,-e.fz),l=-e.fz,c=e.fx;for(let h of[-.75,.75])t.box(r+l*h,.45,o+c*h,.16,1.2,.2,3882819,a).rod([r+l*h,.95,o+c*h],[r+l*h+e.fx*1.4,-.1,o+c*h+e.fz*1.4],.06,3882819);t.box(r,1.05,o,2.4,.34,.22,12854813,a);for(let h of[-.6,.6])t.box(r+l*h-e.fx*.01,1.05,o+c*h-e.fz*.01,.4,.345,.225,15921902,a)}setNight(t){this.night=t;for(let e of this.loaded.values())for(let n of e.userData.lamps||[])n.visible=t>.4}update(t,e=1){let n=Math.ceil(this.range/En),i=Math.floor(t.x/En),r=Math.floor(t.z/En),o=[];for(let l=-n;l<=n;l++)for(let c=-n;c<=n;c++){let h=i+l+","+(r+c),u=Math.hypot((i+l+.5)*En-t.x,(r+c+.5)*En-t.z);u<this.range&&this.pieces.has(h)&&!this.loaded.has(h)&&o.push([u,h])}let a=new Set;for(let l of this.way||[]){if(l[2]>(this.ah||0))break;let c=Math.floor(l[0]/En)+","+Math.floor(l[1]/En);a.has(c)||(a.add(c),this.pieces.has(c)&&!this.loaded.has(c)&&!o.some(h=>h[1]===c)&&o.push([l[2],c]))}o.sort((l,c)=>l[0]-c[0]);for(let[,l]of o.slice(0,e)){let c=this.build(l);this.loaded.set(l,c),this.scene.add(c)}for(let[l,c]of this.loaded){let h=Math.hypot(c.position.x+En/2-t.x,c.position.z+En/2-t.z);c.userData.sleepers&&(c.userData.sleepers.visible=h<900),c.userData.wire&&(c.userData.wire.visible=h<1500),h>this.range+250&&!a.has(l)&&(this.dispose(c),this.loaded.delete(l))}return o.length}};var ki={podunaj:{l:[9,11,8,2,9,11,10,3],i:[5],p:.03,m:[8,11,8,15,3],v:[10,10,8,4],o:[15,15,3,2,8]},zahorie:{l:[9,11,6,9,2],i:[5,5,5,5,5,0],p:.72,m:[11,5,9,15],v:[10,8,4],o:[15,15,3,5]},juh:{l:[9,9,11,2,3,9],i:[5,5,14],p:.08,m:[11,15,9,3],v:[10,4,2,8],o:[15,15,3,2]},stred:{l:[9,9,9,2,3,6],i:[0,14,5,7,14,1],p:.32,m:[15,2,3,6],v:[10,4,2],o:[15,3,2,0]},spis:{l:[6,2,3,9],i:[5,12,0,5,7,12,1],p:.78,m:[6,3,5,15],v:[10,4,6],o:[15,3,12,0]},sever:{l:[6,2,3,9,6],i:[0,1,7,14,0,12,5,7],p:.72,m:[6,3,2,0],v:[10,4,6],o:[15,3,6,0]},hory:{l:[6,9,3],i:[0,1,7,0,14,12,7],p:.95,m:[0,6,12],v:[4,4,6],o:[0,12,6]},tatry:{l:[13],i:[13,13,13,12,13],p:1,m:[13],v:[13],o:[13]}};function Wd(s,t,e,n=0){let i=e+n*70,r=t+n*.05,o=s-n*.03;return i>1520?ki.tatry:i>950?ki.hory:r<17.35&&o>48.2&&i<270?ki.zahorie:i<175&&(o<48.4&&r<19.3||r>21.3&&i<135)?ki.podunaj:i<340&&(o<48.75||r>20.9)?ki.juh:o>48.84&&r>20.05&&r<20.95&&i>430?ki.spis:o>48.93&&i>400||i>720?ki.sever:i<300?ki.juh:ki.stred}var Xd=(s,t)=>s<48.62||t<17.9&&s<48.85||t>21.2&&s<48.95?"juh":"sever";var Za=90,$a=14,wy={motorway:"#5a5b5e",trunk:"#5c5d60",primary:"#5e5f61",secondary:"#626263",tertiary:"#666665",minor:"#6d6c69",service:"#787570",track:"#84745a",path:"#93876e"},co=12170666,ja=10328462,qd=8815226,Ja=8358540,Ty=11120819,ou=(s,t,e)=>{let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)},au=new Map;function Ay(s){if(au.has(s))return au.get(s);let t=we[s],e=t+2*Yd(s),n=512/e,i=512,r=t>9?18:9,o=document.createElement("canvas");o.width=512,o.height=i;let a=o.getContext("2d"),l=wy[s]||"#6d6c69";if(a.fillStyle=l,a.fillRect(0,0,512,i),t>=6.5){a.fillStyle="#c9c8c0";for(let f of[-1,1])a.fillRect(256+f*(t/2-.35)*n-.1*n,0,.2*n,i);a.fillStyle="#d8d7cf",a.fillRect(256-.08*n,0,.16*n,i*(t>9?6/18:3/9))}let c=a.getImageData(0,0,512,i);for(let f=0;f<c.data.length;f+=4){let m=(Math.random()-.5)*11;for(let p=0;p<3;p++)c.data[f+p]+=m}a.putImageData(c,0,0);let h=new We(o);h.wrapT=Jn,h.colorSpace=be,h.anisotropy=8;let u=zn(new Le({map:h}),"mostovka",.4,je);return u.userData.P=r,au.set(s,u),u}var Yd=s=>we[s]>=6.5?.9:we[s]>=4?.45:.15,Ka=class{constructor(t){this.land=t,this.c=new Map}reset(){this.c.clear()}z(t){t=t.filter(p=>p.ok===1);let e=t.map(p=>p.x+"/"+p.y).sort().join(),n=this.c.get(e);if(n)return n;let i=[],r=this.land.t,o=[];for(let p of t)for(let x of p.data.transportation||[])x.t===2&&x.b==="bridge"&&we[x.c]&&o.push(x);if(o.length)for(let p of t){let x=r.mx(p.x,$a),g=r.mx(p.x+1,$a),d=r.mz(p.y,$a),v=r.mz(p.y+1,$a);for(let y of p.data.transportation||[]){if(y.t!==2||y.b==="tunnel"||!we[y.c])continue;let _=y.b==="bridge";if(!(!_&&!o.some(w=>y.x1>w.x0-110&&y.x0<w.x1+110&&y.z1>w.z0-110&&y.z0<w.z1+110)))for(let w of y.r){let M=[],T=()=>{M.length>1&&i.push({P:M,c:y.c,m:_}),M=[]};for(let E=2;E<w.length;E+=2){let S=w[E-2],b=w[E-1],C=w[E]-S,z=w[E+1]-b,P=0,R=1;for(let[U,I]of[[-C,S-x],[C,g-S],[-z,b-d],[z,v-b]])if(U===0)I<0&&(P=2);else{let L=I/U;U<0?P=Math.max(P,L):R=Math.min(R,L)}if(P>=R){T();continue}(P>0||!M.length)&&(T(),M.push([S+C*P,b+z*P])),M.push([S+C*R,b+z*R]),R<1&&T()}T()}}}let a=new Map,l=(p,x)=>Math.round(p/2)+","+Math.round(x/2);i.forEach(p=>{p.P=p.P.filter((x,g)=>!g||Math.hypot(x[0]-p.P[g-1][0],x[1]-p.P[g-1][1])>.05)});for(let p of i)if(p.P.length>1)for(let x of[0,1]){let g=x?p.P[p.P.length-1]:p.P[0],d=l(...g);a.has(d)||a.set(d,[]),a.get(d).push([p,x,g])}let c=p=>{let x=[],g=Math.round(p[0]/2),d=Math.round(p[1]/2);for(let v=-1;v<2;v++)for(let y=-1;y<2;y++)for(let _ of a.get(g+v+","+(d+y))||[])Math.hypot(_[2][0]-p[0],_[2][1]-p[1])<1.1&&x.push(_);return x},h=p=>{let x=p[p.length-1],g=p.length-2;for(;g>0&&Math.hypot(x[0]-p[g][0],x[1]-p[g][1])<4;)g--;let d=Math.hypot(x[0]-p[g][0],x[1]-p[g][1])||1;return[(x[0]-p[g][0])/d,(x[1]-p[g][1])/d]},u=(p,x)=>x?[...p.P].reverse():p.P,f=(p,x,g)=>{let[d,v]=h(p),y=null,_=.55;for(let[w,M]of c(p[p.length-1])){if(g.has(w))continue;let T=u(w,M),E=h([...T.slice(0,3)].reverse()),S=-(E[0]*d+E[1]*v)-(w.c===x?0:.2);S>_&&(_=S,y=[w,T])}return y};n=[];let m=new Set;for(let p of i){if(!p.m||m.has(p)||p.P.length<2)continue;m.add(p);let x=p.P;for(let v=0;v<2;v++){for(let y;(y=f(x,p.c,m))&&y[0].m&&y[0].c===p.c;)m.add(y[0]),x=x.concat(y[1].slice(1));x=[...x].reverse()}let g=v=>{let y=new Set(m),_=[v[v.length-1]],w=0,M=v;for(;w<Za;){let T=f(M,p.c,y);if(!T)break;if(T[0].m){w/=2;break}y.add(T[0]),M=T[1];for(let E=1;E<M.length&&w<Za;E++){let S=M[E-1],b=M[E],C=Math.hypot(b[0]-S[0],b[1]-S[1]);_.push(b),w+=C}}return{P:_,D:Math.min(Za,w)}},d=this.novy(x,g([...x].reverse()),g(x),p.c);d&&n.push(d)}for(let p of n){p.pod=[];for(let x of i)if(!(x.m||we[x.c]<2.5))for(let g=1;g<x.P.length;g++){let d=x.P[g-1],v=x.P[g];if(!(Math.max(d[0],v[0])<p.x0||Math.min(d[0],v[0])>p.x1||Math.max(d[1],v[1])<p.z0||Math.min(d[1],v[1])>p.z1))for(let y=1;y<p.B.length;y++){let _=p.B[y-1],w=p.B[y],M=(v[0]-d[0])*(w[1]-_[1])-(v[1]-d[1])*(w[0]-_[0]);if(Math.abs(M)<1e-6)continue;let T=((_[0]-d[0])*(w[1]-_[1])-(_[1]-d[1])*(w[0]-_[0]))/M,E=((_[0]-d[0])*(v[1]-d[1])-(_[1]-d[1])*(v[0]-d[0]))/M,S=_[2]+(w[2]-_[2])*E;T<0||T>1||E<0||E>1||S<1.5||S>p.L-1.5||p.pod.push({x:d[0]+(v[0]-d[0])*T,z:d[1]+(v[1]-d[1])*T,s:S,w:we[x.c],P:x.P})}}}return this.c.size>60&&this.c.delete(this.c.keys().next().value),this.c.set(e,n),n}novy(t,e,n,i){let r=(m,p,x,g)=>{let d=[],v=0;for(let y=1;y<m.length;y++){let _=m[y-1],w=m[y],M=Math.hypot(w[0]-_[0],w[1]-_[1]),T=Math.ceil(M/5)||1;for(let E=1;E<=T;E++){let S=v+M*E/T;if(S>g+.01)return d;d.push([_[0]+(w[0]-_[0])*E/T,_[1]+(w[1]-_[1])*E/T,p+x*S])}v+=M}return d},o=[[t[0][0],t[0][1],0],...r(t,0,1,1e9)],a=o[o.length-1][2];if(a<3)return null;let l=r(e.P,0,-1,e.D).reverse(),c=r(n.P,a,1,n.D),h=[...l,...o,...c],u=h.map(m=>m[0]),f=h.map(m=>m[1]);return{c:i,w:we[i],L:a,La:e.D,Lb:n.D,B:o,V:h,na:l.length,nb:c.length,th:a<15?.9:a<45?1.25:1.7,x0:Math.min(...u)-32,x1:Math.max(...u)+32,z0:Math.min(...f)-32,z1:Math.max(...f)+32}}ter(t,e){let n=this.land.demGrid(t,e,1,2)[0],i=this.land.segs(t-30,e-30,t+30,e+30);return i.length?this.land.conform(t,e,n,i):n}profil(t){let e=this.land.segs(t.x0,t.z0,t.x1,t.z1);if(t.k===e.length)return t;t.k=e.length;let{V:n,L:i,na:r,w:o,th:a}=t,l=n.map(v=>this.ter(v[0],v[1])),c=(v,y)=>{let _=n.map((C,z)=>[y(C[2]),l[z]]).filter(C=>C[0]>=-.01),w=_.reduce((C,z)=>Math.abs(z[0])<Math.abs(C[0])?z:C)[1],M=_.filter(C=>C[0]>11&&C[0]<45);if(M.length<4){let C=_.reduce((z,P)=>Math.max(z,P[1]),w);return{e:v>8?C:w,g:0}}let T=M.length,E=M.reduce((C,z)=>C+z[0],0)/T,S=M.reduce((C,z)=>C+z[1],0)/T,b=M.reduce((C,z)=>C+(z[0]-E)*(z[1]-S),0)/M.reduce((C,z)=>C+(z[0]-E)**2,0);return b=Math.max(-.06,Math.min(.06,b)),{e:Math.max(S-b*E,w-.4),g:b}},h=c(t.La,v=>-v),u=c(t.Lb,v=>v-i),f=i>100?100/i:1,m=-h.g*f*i,p=u.g*f*i,x=v=>{let y=v/i,_=y*y,w=_*y;return(2*w-3*_+1)*h.e+(w-2*_+y)*m+(3*_-2*w)*u.e+(w-_)*p},g=0;for(let v of t.B)for(let y of e){if(y[6])continue;let _=y[2]-y[0],w=y[3]-y[1],M=Math.max(0,Math.min(1,((v[0]-y[0])*_+(v[1]-y[1])*w)/(_*_+w*w||1e-9)));if(Math.hypot(y[0]+_*M-v[0],y[1]+w*M-v[1])>o/2+3)continue;let T=y[4]+(y[5]-y[4])*M+6.3+a-x(v[2]);T<9&&(g=Math.max(g,T))}t.rez=[];for(let v of t.pod){let y=(v.w>=4?4.3:3.2)+a,_=this.ter(v.x,v.z),w=_+y-x(v.s)-g;w>2.2&&(g+=Math.min(5,w-2.2)),v.H=y,v.t=_}for(let v of t.pod){let y=x(v.s)+g-v.H;v.t>y+.05&&v.t<y+4&&t.rez.push({...v,y})}t.up=g;let d=(v,y,_,w)=>{let M=g*(1-ou(0,Math.max(y,1),v));if(y<8)return _.e+g*(1-Math.min(1,v/Math.max(4,y)));let T=ou(8,Math.min(34,y),v);return(_.e+_.g*v)*(1-T)+w*T+M};return t.Y=n.map((v,y)=>v[2]<0?d(-v[2],t.La,h,l[y]):v[2]>i?d(v[2]-i,t.Lb,u,l[y]):x(v[2])+g),t}okolo(t,e,n,i,r){return this.z(t).filter(o=>o.x1>e&&o.x0<i&&o.z1>n&&o.z0<r).map(o=>this.profil(o))}teren(t,e,n,i){let r=n;for(let o of i){if(t<o.x0||t>o.x1||e<o.z0||e>o.z1)continue;let{V:a,Y:l,L:c,w:h}=o,u=h/2+1.5,f=-1e9,m=1e9,p=1e9,x=0,g=1e9,d=!1;for(let v=1;v<a.length;v++){let y=a[v-1],_=a[v],w=_[0]-y[0],M=_[1]-y[1],T=w*w+M*M||1e-9,E=((t-y[0])*w+(e-y[1])*M)/T,S=y[2]>=-.01&&_[2]<=c+.01,b=E<0?0:E>1?1:E,C=Math.hypot(y[0]+w*b-t,y[1]+M*b-e);if(C>26)continue;let z=l[v-1]+(l[v]-l[v-1])*b,P=y[2]+(_[2]-y[2])*b;if(S){C<h/2+2.2&&E>=0&&E<=1&&(g=Math.min(g,z-.02-Math.min(o.th+.5,Math.max(0,Math.min(P,c-P)-Math.min(2.6,c*.2))*1.1)));continue}if(h<4)continue;let R=v<a.length-1&&Math.abs(_[2])<.01&&E>1,U=Math.abs(y[2]-c)<.01&&E<0;if(v===1&&E<0||v===a.length-1&&E>1)continue;let L;if(R||U){let X=(R?E-1:-E)*Math.sqrt(T),K=Math.sqrt(Math.max(0,C*C-X*X));L=Math.max(0,K-u)/1.6+Math.max(0,X-Math.min(2.6,c*.2))*1.1}else L=Math.max(0,C-u)/1.6;L<=0&&(d=!0);let A=P<0?-P:P-c,F=P<0?o.La:o.Lb,W=3*ou(F-24,F,A);z-L-W>f&&(f=z-L-W),z+L+W<m&&(m=z+L+W),C<p&&(p=C,x=z)}if(d)return Math.max(f,Math.min(m,r));f>m?n=p<u+1?x:(f+m)/2:n=n<f?f:n>m?m:n,g<n&&(n=g);for(let v of o.rez){let y=1e9,_=0;if(Math.hypot(v.x-t,v.z-e)>60)continue;for(let M=1;M<v.P.length;M++){let T=v.P[M-1],E=v.P[M],S=E[0]-T[0],b=E[1]-T[1],C=Math.max(0,Math.min(1,((t-T[0])*S+(e-T[1])*b)/(S*S+b*b||1e-9))),z=T[0]+S*C,P=T[1]+b*C,R=Math.hypot(z-t,P-e);R<y&&(y=R,_=Math.hypot(z-v.x,P-v.z))}let w=v.y+Math.max(0,_-h/2-4)*.09+Math.max(0,y-v.w/2-1.4)*.95;w<n&&(n=w)}}return n}bod(t,e,n){let i=1e9,r=0,o=0,{V:a,Y:l}=t;for(let c=1;c<a.length;c++){let h=a[c-1],u=a[c],f=u[0]-h[0],m=u[1]-h[1],p=Math.max(0,Math.min(1,((e-h[0])*f+(n-h[1])*m)/(f*f+m*m||1e-9))),x=Math.hypot(h[0]+f*p-e,h[1]+m*p-n);x<i&&(i=x,r=l[c-1]+(l[c]-l[c-1])*p,o=h[2]+(u[2]-h[2])*p)}return[i,r,o]}vyska(t,e,n){let i=t.mo;if(!i||e<i.x0||e>i.x1||n<i.z0||n>i.z1){i=null;for(let a of this.c.values())for(let l of a)!i&&l.Y&&e>l.x0&&e<l.x1&&n>l.z0&&n<l.z1&&this.bod(l,e,n)[0]<1.5&&(i=l);t.mo=i}if(!i)return null;let[r,o]=this.bod(i,e,n);return r<4?o+.05:null}naMoste(t,e,n){return t.some(i=>e>i.x0&&e<i.x1&&n>i.z0&&n<i.z1&&this.bod(i,e,n)[0]<i.w/2+4.5)}kresli(t,e,n,i,r){let o=new xe,a=new Map,l=this.land.net;for(let h of e){let{V:u,Y:f,L:m,w:p,c:x,th:g}=h,d=p/2+Yd(x),v=d+(p>=4?.55:.2),y=p>=8,_=p<4,w=_&&h.up>.8?Math.min(Za,h.up*7):0,M=[];if(u.forEach((L,A)=>{let F=L[2]<0?-L[2]:L[2]>m?L[2]-m:0;if(F>.01&&F>w)return;let W=f[A];_&&F>.01&&(W=Math.max(this.ter(L[0],L[1])+.05,f[L[2]<0?h.na:u.length-1-h.nb]-F/7));let X=u[Math.max(0,A-1)],K=u[Math.min(u.length-1,A+1)],et=Math.hypot(K[0]-X[0],K[1]-X[1])||1;M.push({x:L[0],z:L[1],y:W,s:L[2],tx:(K[0]-X[0])/et,tz:(K[1]-X[1])/et})}),M.length<2)continue;if(!w)for(let[L,A]of[[0,-1],[M.length-1,1]]){let F=M[L],W=M[L-A],X=(F.y-W.y)/(Math.abs(F.s-W.s)||1),K=1.1,et={...F,x:F.x+F.tx*A*K,z:F.z+F.tz*A*K,y:F.y+Math.max(-.08,Math.min(.08,X))*K-.03,s:F.s+A*K};A<0?M.unshift(et):M.push(et)}let T=(L,A,F)=>[L.x-L.tz*A-n,L.y+F,L.z+L.tx*A-i],E=(L,A,F,W,X,K,et)=>{let H=(Q,Z,$)=>[Q[0]+X*Z*F,Q[1]+$*W,Q[2]+K*Z*F];o.quad(H(L,1,-1),H(A,1,-1),H(A,1,1),H(L,1,1),et),o.quad(H(A,-1,-1),H(L,-1,-1),H(L,-1,1),H(A,-1,1),et),o.quad(H(L,1,1),H(A,1,1),H(A,-1,1),H(L,-1,1),et)},S=[[d,0],[d,.17],[v,.17],[v,-.42],[v-.28,-.42],[v-(_?.25:1.15),-(_?.5:.62)],[v-(_?.3:1.35),-(_?.55:g)]],b=[co,co,co,qd,ja,ja],C=0,z=(L,A,F,W)=>{let X=-L.tz*F,K=L.tx*F,et=Math.hypot(A.x-L.x,A.z-L.z),H=_?1.6:2.4;if(et<.2)return;let Q=(v-.16)*F,Z=($,ht,pt)=>{let mt=T(L,ht,pt),Mt=T(A,ht,pt);return[mt[0]+(Mt[0]-mt[0])*$,mt[1]+(Mt[1]-mt[1])*$,mt[2]+(Mt[2]-mt[2])*$]};if(W){for(let[ht,pt,mt]of[[1.22,.035,.035],[.78,.018,.02],[.42,.018,.02]])E(T(L,Q,ht),T(A,Q,ht),mt,pt,X,K,Ja);let $=Math.max(1,Math.round(et/H));for(let ht=0;ht<$;ht++){let pt=Z((ht+.5)/$,Q,.7);o.box(pt[0],pt[1],pt[2],.06,1.05,.06,Ja,Math.atan2(-L.tz,L.tx))}}if(y){let $=(d-.18)*F;E(T(L,$,.68),T(A,$,.68),.045,.15,X,K,Ty);let ht=Math.max(1,Math.round(et/3));for(let pt=0;pt<ht;pt++){let mt=Z((pt+.5)/ht,$+.1*F,.36);o.box(mt[0],mt[1],mt[2],.1,.74,.07,Ja,Math.atan2(-L.tz,L.tx))}}};for(let L=1;L<M.length;L++){let A=M[L-1],F=M[L],W=(A.x+F.x)/2,X=(A.z+F.z)/2,K=Math.hypot(F.x-A.x,F.z-A.z);if(C+=K,!r(W,X))continue;let et=Ay(x),H=a.get(x);H||a.set(x,H={p:[],n:[],u:[],m:et});for(let[Z,$,ht]of[[A,-d,0],[A,d,0],[F,d,1],[A,-d,0],[F,d,1],[F,-d,1]])H.p.push(...T(Z,$,.045)),H.n.push(0,1,0),H.u.push($<0?0:1,(C-K+K*ht)/et.userData.P);for(let Z of[-1,1])for(let $=1;$<S.length;$++){let[ht,pt]=S[$-1],[mt,Mt]=S[$],Dt=[T(A,ht*Z,pt),T(F,ht*Z,pt),T(F,mt*Z,Mt),T(A,mt*Z,Mt)];Z>0&&Dt.reverse(),o.quad(...Dt,b[$-1])}let Q=S[S.length-1];o.quad(T(A,-Q[0],Q[1]),T(A,Q[0],Q[1]),T(F,Q[0],Q[1]),T(F,-Q[0],Q[1]),qd);for(let Z of[-1,1])z(A,F,Z,!0)}if(y)for(let L=1;L<u.length;L++){let A=W=>{let X=u[Math.max(0,W-1)],K=u[Math.min(u.length-1,W+1)],et=Math.hypot(K[0]-X[0],K[1]-X[1])||1;return{x:u[W][0],z:u[W][1],y:f[W],tx:(K[0]-X[0])/et,tz:(K[1]-X[1])/et}},F=(u[L-1][2]+u[L][2])/2;if((F<0&&F>-26||F>m&&F<m+26)&&r((u[L-1][0]+u[L][0])/2,(u[L-1][1]+u[L][1])/2))for(let W of[-1,1])z(A(L-1),A(L),W,!1)}let P=L=>{let A=1;for(;A<M.length-1&&M[A].s<L;)A++;let F=M[A-1],W=M[A],X=(L-F.s)/(W.s-F.s||1);return{x:F.x+(W.x-F.x)*X,z:F.z+(W.z-F.z)*X,y:F.y+(W.y-F.y)*X,tx:W.tx,tz:W.tz}};if(!w)for(let[L,A]of[[0,-1],[m,1]]){let F=P(L);if(!r(F.x,F.z))continue;let W=Math.atan2(-F.tz,F.tx),X=Math.max(1.5,Math.min(9,F.y-this.ter(F.x,F.z)+6)),K=1,et=[F.x+F.tx*A*.35-n,F.z+F.tz*A*.35-i];if(o.box(et[0],F.y-.4-X/2,et[1],K,X,2*v-.1,ja,W),!_)for(let H of[-1,1]){let Q=Math.min(5,1.8+X*.4),Z=(v-.2)*H,$=F.x+F.tx*A*(Q/2+.6)-F.tz*Z-n,ht=F.z+F.tz*A*(Q/2+.6)+F.tx*Z-i;o.box($,F.y-1.35,ht,Q,3,.38,co,W)}}let R=w?M[0].s:0,U=w?M[M.length-1].s-R:m,I=U>24?Math.round(U/(m>150?34:19)):0;for(let L=1;L<I;L++){let A=null;for(let Q of[0,2,-2,4,-4,6,-6,8,-8]){let Z=P(R+U*L/I+Q);if(!(l&&l.near(Z.x,Z.z,v+5)<(v>4?v*.55:1)+2.9||h.pod.some($=>Math.hypot($.x-Z.x,$.z-Z.z)<$.w/2+2.2))){A=Z;break}}if(!A||!r(A.x,A.z))continue;let F=Math.atan2(-A.tz,A.tx),W=A.y-(_?.55:g),X=this.ter(A.x,A.z)-1.5;if(W-X<2)continue;if(_){o.rod([A.x-n,X,A.z-i],[A.x-n,W,A.z-i],.2,Ja,8);continue}let et=v-1.35;o.box(A.x-n,W-.45,A.z-i,1.3,.9,2*et+.4,co,F);let H=v>4.2?v>6.8?[-.62,0,.62]:[-.55,.55]:[0];for(let Q of H){let Z=A.x-A.tz*Q*et-n,$=A.z+A.tx*Q*et-i;o.rod([Z,X,$],[Z,W-.8,$],H.length>1?.5:.65,ja,14)}}}let c=(h,u)=>{let f=new qt(h,u);f.castShadow=f.receiveShadow=!0,f.userData.most=1,t.add(f)};o.empty||c(o.build(),this.land.deckM);for(let h of a.values()){let u=new se;u.setAttribute("position",new St(h.p,3)),u.setAttribute("normal",new St(h.n,3)),u.setAttribute("uv",new St(h.u,2)),c(u,h.m)}}};var Et=200,cu=4.7,Sr=30,ii=14,Qa=150,Xe={uSun:{value:new V(0,1,0)},uSunC:{value:new Ut},uZen:{value:new Ut},uHor:{value:new Ut},uT:{value:0},uNight:{value:0},uSvit:{value:.4},uHole:{value:0},uOsmK:{value:1},uCam:{value:new V},uDet:{value:null},...pr,uFa:{value:null},uFb:{value:null},uFc:{value:new Rt}},Kd="float cshade(vec2 p){ vec2 q=p*0.00085+vec2(uT*0.006,uT*0.0025); return mix(1.0,0.70,smoothstep(0.50,0.68,mtN(q)*0.65+mtN(q*2.7+7.0)*0.35)*(1.0-uNight)); }",Qd=`
vec3 waterCol(vec3 wp, vec3 vd){ vec2 q=wp.xz; float t=uT; vec2 n=vec2(mtN(q*0.9+t*0.7)-0.5,mtN(q*0.9+31.0-t*0.6)-0.5)*0.10+vec2(mtN(q*0.13+t*0.2)-0.5,mtN(q*0.13+9.0)-0.5)*0.08;
  vec3 N=normalize(vec3(n.x,1.0,n.y)), R=reflect(vd,N); float f=0.03+0.97*pow(1.0-max(dot(-vd,N),0.0),5.0);
  vec3 sk=mix(uHor,uZen,pow(clamp(R.y,0.0,1.0),0.6)); vec3 c=mix(vec3(0.018,0.045,0.045)*(1.0-uNight*0.9),sk,clamp(f,0.0,0.85));
  return c+uSunC*pow(max(dot(R,uSun),0.0),260.0)*6.0*(1.0-uNight); }`,lu="uniform vec3 uSun,uSunC,uZen,uHor,uCam; uniform float uT,uNight,uHole,uSvit; uniform sampler2D uDet;",Ry=new Ae(1e7,1e7,1e7,1e7);function Cy(s,t,e,n){let i=new Le({map:s}),r=[],o=[];for(let a=0;a<8;a++){let l=e[a];r.push(l?new Ae(l[0],l[1],l[2],l[3]):Ry),o.push(l?Math.min(l[4],l[5]):1e6)}return i.userData.mask={value:t},i.onBeforeCompile=a=>{n&&(a.uniforms.uOsm={value:n}),Object.assign(a.uniforms,Xe,{uMask:i.userData.mask,uTa:{value:r},uTh:{value:o}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying float vNy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.0)).xyz; vNy=normal.y;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying float vNy; uniform sampler2D uMask; uniform vec4 uTa[8]; uniform float uTh[8];`+(n?" uniform sampler2D uOsm; uniform float uOsmK;":"")+lu+je+Pi+Qd+Kd+" float gWater;").replace("#include <map_fragment>",`if(uTh[0]<1e5) for(int i=0;i<8;i++){ if(uTh[i]>1e5) break; vec2 a=uTa[i].xy,d=uTa[i].zw-a; float k=clamp(dot(vW.xz-a,d)/dot(d,d),-0.12,1.12); if(distance(a+d*k,vW.xz)<3.3 && vW.y>uTh[i]-1.2 && vW.y<uTh[i]+7.2) discard; }
        vec4 mk=texture2D(uMask,vMapUv); vec3 cc=texture2D(map,vMapUv).rgb; float gd=length(vViewPosition);
        float g1=texture2D(uDet,vW.xz/2.5).r, g2=texture2D(uDet,vW.zx/11.0).r, det=mix(g1*g2*2.1,1.0,smoothstep(40.0,500.0,gd)*0.75);
        float mr=smoothstep(0.6,0.9,mk.r), hard=(1.0-mr)*(1.0-mk.b); vec3 md=meadow(vW.xz); cc*=0.86+0.28*mtN(vW.xz*0.07);
        vec3 c0=texture2D(map,vMapUv).rgb; float ces=hard*(1.0-smoothstep(0.012,0.035,max(c0.r,max(c0.g,c0.b))-min(c0.r,min(c0.g,c0.b)))), pole=step(0.2,mk.r)*(1.0-step(0.56,mk.r));
        diffuseColor.rgb=mix(cc*mix(det,mix(0.9+0.2*g1,1.0,0.3),hard*0.75),mix(cc,md,0.82)*det,mr)*(1.0-0.28*uMok*hard);
        float sk=sneh(vW,vNy)*mix(1.0,0.22+0.3*smoothstep(0.45,0.7,g2),ces); sk*=mix(1.0,mix(0.62,1.0,smoothstep(0.55,1.15,det)),smoothstep(120.0,20.0,gd)*(0.35+0.65*pole));
        diffuseColor.rgb=mix(diffuseColor.rgb,SNF*(0.93+0.09*g2),sk)*cshade(vW.xz); gWater=smoothstep(0.45,0.6,mk.g);`+(n?" { vec4 os=texture2D(uOsm,vMapUv); float ok=uOsmK*os.a; diffuseColor.rgb=mix(diffuseColor.rgb,os.rgb,ok); gWater*=1.0-ok; }":"")).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,waterCol(vW,normalize(vW-cameraPosition)),gWater);
#include <opaque_fragment>`)},i}function Py(){let s=new Le;return s.onBeforeCompile=t=>{Object.assign(t.uniforms,Xe),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.0)).xyz; vN2=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vN2; uniform sampler2D uFa,uFb; uniform vec2 uFc;`+lu+je+Pi+Qd+Kd+" float gW;").replace("#include <color_fragment>",`float dc=distance(vW.xz,uCam.xz); if(dc<uHole) discard; vec2 q=vW.xz-uFc; float al=vW.y+uAlt;
        vec2 ua=q/18000.0+0.5, ub=q/72000.0+0.5; ua.y=1.0-ua.y; ub.y=1.0-ub.y; float e=max(abs(q.x),abs(q.y)); vec3 fc=mix(texture2D(uFa,ua).rgb,texture2D(uFb,ub).rgb,smoothstep(8200.0,8900.0,e));
        gW=smoothstep(0.35,0.6,fc.b-max(fc.r,fc.g)); fc=mix(fc,vec3(0.03,0.06,0.06),gW);
        float n1=mtN(vW.xz*0.004),n2=mtN(vW.xz*0.017),n3=mtN(vW.xz*0.06),n4=mtN(vW.xz*0.19); float nn=n1*0.45+n2*0.3+n3*0.25, wd=1.0-smoothstep(0.035,0.07,fc.g); 
        fc*=mix(0.80+0.40*nn,0.55+0.95*mix(n4,n3,smoothstep(3000.0,9000.0,dc)),wd);
        { float g=dot(fc,vec3(0.3,0.6,0.1)), li=wd*smoothstep(0.42,0.6,n2*0.6+n3*0.4); fc=mix(fc,vec3(1.06,0.94,0.66)*g,uRok.x*(1.0-gW)*mix(0.45,li*0.8,wd)); fc=mix(fc,vec3(2.3,1.15,0.3)*g,uRok.y*li*0.8); fc=mix(fc,vec3(0.7,1.25,0.36)*g,uRok.z*(1.0-wd)*(1.0-gW)*0.35); }
        fc=mix(fc,vec3(0.14,0.155,0.055)*(0.7+0.6*nn),smoothstep(1480.0,1640.0,al+nn*160.0)*(1.0-gW)); float st=smoothstep(0.80,0.62,vN2.y);
        fc=mix(fc,vec3(0.23,0.225,0.21)*(0.55+0.9*n3),max(st*smoothstep(900.0,1500.0,al),smoothstep(1850.0,2150.0,al+nn*200.0))); fc=mix(fc,vec3(0.72,0.75,0.8),smoothstep(0.62,0.8,n2*0.5+n3*0.5)*smoothstep(2050.0,2350.0,al)*0.8); fc=mix(fc,SNF*(0.9+0.16*n3),snehN(nn*0.6+n4*0.4,vW.y)*mix(1.0,0.42+0.2*n4,wd)*mix(1.0,0.7,st)*(1.0-gW)); diffuseColor.rgb=fc*cshade(vW.xz);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,waterCol(vW,normalize(vW-cameraPosition)),gW);
#include <opaque_fragment>`)},s}function Iy(){let s=[],t=[],e=[],n=(c,h,u,f,m)=>{let p=[h[0]-c[0],h[1]-c[1],h[2]-c[2]],x=[f[0]-c[0],f[1]-c[1],f[2]-c[2]],g=[p[1]*x[2]-p[2]*x[1],p[2]*x[0]-p[0]*x[2],p[0]*x[1]-p[1]*x[0]],d=Math.hypot(...g)||1;for(let v of[c,h,u,c,u,f])s.push(...v),t.push(g[0]/d,g[1]/d,g[2]/d),e.push(m)};n([-5.5,0,4.2],[5.5,0,4.2],[5.5,4.6,4.2],[-5.5,4.6,4.2],0),n([5.5,0,-4.2],[-5.5,0,-4.2],[-5.5,4.6,-4.2],[5.5,4.6,-4.2],0),n([5.5,0,4.2],[5.5,0,-4.2],[5.5,4.6,-4.2],[5.5,4.6,4.2],0),n([-5.5,0,-4.2],[-5.5,0,4.2],[-5.5,4.6,4.2],[-5.5,4.6,-4.2],0),n([-5.5,4.6,4.2],[5.5,4.6,4.2],[5.5,7.6,0],[-5.5,7.6,0],1),n([5.5,4.6,-4.2],[-5.5,4.6,-4.2],[-5.5,7.6,0],[5.5,7.6,0],1),n([5.5,4.6,4.2],[5.5,4.6,-4.2],[5.5,7.6,0],[5.5,7.6,0],0),n([-5.5,4.6,-4.2],[-5.5,4.6,4.2],[-5.5,7.6,0],[-5.5,7.6,0],0);let l=new Le;return l.onBeforeCompile=c=>{Object.assign(c.uniforms,Xe),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ia; attribute vec4 ib; attribute float ro; uniform float uHole,uNight,uSvit; uniform vec3 uCam; varying vec3 vC; varying float vL;`+je+Pi).replace("#include <beginnormal_vertex>","float cr=cos(ia.w),sr=sin(ia.w); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);").replace("#include <begin_vertex>","vec3 w0=(modelMatrix*vec4(ia.xyz,1.0)).xyz; vec3 t=position*vec3(ib.w,1.0,ib.w); vec3 transformed=vec3(t.x*cr-t.z*sr,t.y,t.x*sr+t.z*cr)+ia.xyz; if(distance(w0.xz,uCam.xz)<uHole) transformed=ia.xyz; vC=ro>0.5?vec3(0.25,0.08,0.05)*(0.7+ib.x*0.6):vec3(0.62,0.57,0.47)*(0.75+ib.y*0.4); if(ro>0.5) vC=mix(vC,SNF,sneh(w0,1.0)*0.9); vL=ro<0.5?step(1.0-uSvit*1.2,fract(ib.x*17.3+ib.y*5.7+normal.x*0.37+normal.z*0.21))*step(0.4,uNight):0.0;"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC; varying float vL;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;").replace("#include <opaque_fragment>",`outgoingLight+=vec3(1.0,0.62,0.28)*0.42*vL;
#include <opaque_fragment>`)},{p:new St(s,3),n:new St(t,3),c:new St(e,1),m:l}}function Ly(){let s=new Le({vertexColors:!0});return s.onBeforeCompile=t=>{Object.assign(t.uniforms,Xe),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 wuv; varying vec3 vU; varying vec4 vWs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=wuv; vWs=vec4((modelMatrix*vec4(position,1.0)).xyz,normal.y);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vU; varying vec4 vWs;`+lu+je+Pi+" float gLit; vec3 gCol=vec3(1.0,0.66,0.3);").replace("#include <color_fragment>",`#include <color_fragment>
        gLit=0.0; diffuseColor.rgb*=0.9+0.2*mtN(vU.xy*vec2(1.3,2.1)+vU.z);
        if(vU.z>0.5){ vec2 c=vec2(vU.x/2.9,(vU.y-0.35)/2.95), f=fract(c), id=floor(c); float fw=length(vViewPosition);
          if(id.y>=0.0){ float a=step(abs(f.x-0.5),0.21)*step(abs(f.y-0.5),0.24), b=step(abs(f.x-0.5),0.17)*step(abs(f.y-0.5),0.205); b*=1.0-step(abs(f.x-0.5),0.012)*step(fw,60.0);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.72),a); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.035,0.05,0.062),b); float hl=mtH(id+vU.z*7.3); gLit=b*step(1.0-uSvit,hl)*step(0.4,uNight); float fr=fract(hl*57.0); gCol=fr<0.62?vec3(1.0,0.66,0.3):fr<0.88?vec3(1.0,0.83,0.58):vec3(0.45,0.62,1.0)*(0.7+0.3*mtH(vec2(floor(uT*3.0),hl))); gCol*=0.6+0.7*fract(hl*131.0); gCol*=0.75+0.5*f.y; }
          diffuseColor.rgb*=mix(0.62,1.0,smoothstep(0.0,0.35,vU.y)); }
        else diffuseColor.rgb*=0.9+0.2*step(0.5,fract(vU.y*2.6));
        diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vWs.xyz,vWs.w)*0.95);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,gCol*0.95,gLit);
#include <opaque_fragment>`)},s}var tc=class{constructor(t,e,n,i){n.land=this,this.scene=t,this.net=e,this.world=n,this.ch=new Map,this.range=1400,this.dens=1,Xe.uDet.value=i,this.wall=Ly(),this.deckM=n.m.stat,this.seg=new Map,this.coarse=[],this.miss=999,this.cc=document.createElement("canvas"),this.cm=document.createElement("canvas"),this.jobs=0,this.farInit(),this.fh=Iy(),this.extra=null,this.over=[],this.full=!1,this.mosty=new Ka(this)}origin(t){this.reset(),this.mosty.reset(),this.t=new Fa(t),bd((e,n)=>Xd(t.lat-n/t.ky,t.lon+e/t.kx)),this.seg=new Map,this.coarse=[],Xe.uAlt.value=t.h0,this.far.visible=!1;for(let e of[this.farT,this.farH])e&&(e.visible=!1);this.fC=this.fJob=null,this.miss=999}add(t){for(let e of t)for(let n=1;n<e.length;n++){let i=e[n-1],r=e[n],o=[i[0],i[1],r[0],r[1],i[5],r[5],i[6]&&i[6]===r[6]?i[6]:0],a=Math.floor((i[0]+r[0])/2/50)+","+Math.floor((i[1]+r[1])/2/50);this.seg.has(a)||this.seg.set(a,[]),this.seg.get(a).push(o),n%12===1&&this.coarse.push([i[0],i[1],i[5]])}}segs(t,e,n,i){let r=[],o=a=>Math.floor(a/50);for(let a=o(t)-1;a<=o(n)+1;a++)for(let l=o(e)-1;l<=o(i)+1;l++){let c=this.seg.get(a+","+l);c&&r.push(...c)}return r}conform(t,e,n,i,r,o){let a=-1e9,l=1e9,c=1e9,h=0;for(let u=0;u<i.length;u++){let f=i[u];if(f[6]===2)continue;let m=f[2]-f[0],p=f[3]-f[1],x=((t-f[0])*m+(e-f[1])*p)/(m*m+p*p||1e-9);x=x<0?0:x>1?1:x;let g=f[0]+m*x-t,d=f[1]+p*x-e,v=g*g+d*d;if(v>Sr*Sr)continue;let y=Math.sqrt(v),_=f[4]+(f[5]-f[4])*x+Sn,w=Math.max(0,y-cu)/1.6;if(f[6]){y<5&&_-1.3<l&&(l=_-1.3);continue}_-w>a&&(a=_-w),_+w<l&&(l=_+w),y<c&&(c=y,h=_)}if(r)for(let u of r){if(u.ob)continue;let f=Math.max(0,Math.hypot(t-u.c[0],e-u.c[1])-u.r-1.5),m=u.y+Sn;f<12&&(a=Math.max(a,m-f/1.6),l=Math.min(l,m+f/1.6))}if(o&&c>cu-.4)for(let u of o){let f=br(u,t,e);if(u.jama){if(f<.6)return Math.min(n,u.y);continue}if(f<.6)return u.y;f<12&&(a=Math.max(a,u.y-f/1.6),l=Math.max(a,Math.min(l,u.y+f/1.6)))}return a>l?c<cu+1.5?h:(a+l)/2:n<a?a:n>l?l:n}demGrid(t,e,n,i){let r=this.t,o=new Float32Array(i*i),a=512,l=r.tx(t,ii)*a-.5,c=r.tx(t+n*(i-1),ii)*a-.5,h=r.ty(e,ii)*a-.5,u=r.ty(e+n*(i-1),ii)*a-.5,f=null,m=null,p=(x,g)=>{let d=Math.floor(x/a),v=Math.floor(g/a),y=d*65536+v;if(y!==f){f=y;let M=r.d.get(ii+"/"+d+"/"+v);m=M&&M.ok===1?M.data:null}if(!m)return NaN;let _=x-d*a,w=g-v*a;return m.up?m.at(_,w):m.h[w*a+_]};for(let x=0;x<i;x++){let g=h+(u-h)*x/(i-1),d=Math.floor(g),v=g-d;for(let y=0;y<i;y++){let _=l+(c-l)*y/(i-1),w=Math.floor(_),M=_-w,T=(p(w,d)*(1-M)+p(w+1,d)*M)*(1-v)+(p(w,d+1)*(1-M)+p(w+1,d+1)*M)*v;if(T!==T){let E=t+n*y,S=e+n*x,b=1e18;T=0;for(let C of this.coarse){let z=(C[0]-E)**2+(C[1]-S)**2;z<b&&(b=z,T=C[2]+Sn)}}o[x*i+y]=T}}return o}need(t,e){let n=this.t,i=Math.floor(n.tx(t*Et-Qa,ii)),r=Math.floor(n.tx(t*Et+Et+Qa,ii)),o=Math.floor(n.ty(e*Et-Qa,ii)),a=Math.floor(n.ty(e*Et+Et+Qa,ii)),l=[];for(let c=i;c<=r;c++)for(let h=o;h<=a;h++)l.push([n.vec(ii,c,h),n.dem(ii,c,h)]);return l}build(t,e,n){let i=this.need(t,e);if(i.some(([Z,$])=>!Z.ok||!$.ok))return null;let r=t*Et,o=e*Et,a=i.filter(([Z])=>Z.ok===1).map(([Z])=>Z.data).concat(this.extra?[this.extra]:[]),l=this.segs(r-Sr,o-Sr,r+Et+Sr,o+Et+Sr),c=t+","+e,h=this.ch.get(c),u=this.world.buildings.filter(Z=>Math.abs(Z.c[0]-r-Et/2)<Et/2+Z.r+15&&Math.abs(Z.c[1]-o-Et/2)<Et/2+Z.r+15),f=this.bezCiest?[]:this.mosty.okolo(i.map(([Z])=>Z),r,o,r+Et,o+Et),m=new Ie;m.position.set(r,0,o);let p=(l.length||f.length)&&n<2?n?5:2.5:n===2?20:n||!this.full?10:5,x=Et/p+1,g=x+2,d=this.demGrid(r-p,o-p,p,g);if(p<6){let Z=d.slice();for(let $=1;$<g-1;$++)for(let ht=1;ht<g-1;ht++){let pt=$*g+ht;Z[pt]=(d[pt]*4+(d[pt-1]+d[pt+1]+d[pt-g]+d[pt+g])*2+d[pt-g-1]+d[pt-g+1]+d[pt+g-1]+d[pt+g+1])/16}d=Z}if(f.length)for(let Z=0;Z<g;Z++)for(let $=0;$<g;$++)d[Z*g+$]=this.mosty.teren(r+($-1)*p,o+(Z-1)*p,d[Z*g+$],f);let v=this.world.plochy.filter(Z=>Math.abs(Z.c[0]-r-Et/2)<Et/2+Z.r+15&&Math.abs(Z.c[1]-o-Et/2)<Et/2+Z.r+15);if(l.length||u.length||v.length)for(let Z=0;Z<g;Z++)for(let $=0;$<g;$++)d[Z*g+$]=this.conform(r+($-1)*p,o+(Z-1)*p,d[Z*g+$],l,u,v);let y=[],_=[],w=[],M=[],T=1e9,E=-1e9,S=(Z,$,ht)=>{let pt=($+1)*g+Z+1,mt=d[pt],Mt=d[pt-1]-d[pt+1],Dt=d[pt-g]-d[pt+g],jt=Math.hypot(Mt,2*p,Dt);y.push(Z*p,mt-ht,$*p),_.push(Mt/jt,2*p/jt,Dt/jt),w.push(Z*p/Et,1-$*p/Et),mt<T&&(T=mt),mt>E&&(E=mt)};for(let Z=0;Z<x;Z++)for(let $=0;$<x;$++)S($,Z,0);for(let Z=0;Z<x-1;Z++)for(let $=0;$<x-1;$++){let ht=Z*x+$,pt=ht+1,mt=ht+x,Mt=mt+1;$+Z&1?M.push(ht,mt,pt,pt,mt,Mt):M.push(ht,mt,Mt,ht,Mt,pt)}let b=n?9:4,C=Z=>{let $=y.length/3;for(let ht=0;ht<x;ht++){let[pt,mt]=Z(ht);if(S(pt,mt,0),S(pt,mt,b),ht){let Mt=$+2*ht;M.push(Mt-2,Mt-1,Mt,Mt,Mt-1,Mt+1,Mt-2,Mt,Mt-1,Mt,Mt+1,Mt-1)}}};C(Z=>[Z,0]),C(Z=>[Z,x-1]),C(Z=>[0,Z]),C(Z=>[x-1,Z]);let z=new se;z.setAttribute("position",new St(y,3)),z.setAttribute("normal",new St(_,3)),z.setAttribute("uv",new St(w,2)),z.setIndex(M);let P=(this.full?[1024,512,256]:[512,256,128])[n],R=Z=>{let $=document.createElement("canvas");return $.width=$.height=Z,$},U=R(P),I=R(P>>1),L=U.getContext("2d"),A=I.getContext("2d",{willReadFrequently:!0}),F=l.filter(Z=>!Z[6]).map(Z=>[Z]);A.setTransform(1,0,0,1,0,0),Ed(L,Dy(A,.5),P,r,o,Et,this.bezCiest?a.map(Z=>({...Z,transportation:[]})):a,F,n===0);let W=A.getImageData(0,0,P>>1,P>>1).data,X=(Z,$)=>{let ht=new We(Z);return $&&(ht.colorSpace=be),ht.anisotropy=8,ht.wrapS=ht.wrapT=_i,ht},K=this.osm?this.osm(t,e,n):null,et=Cy(X(U,!0),X(I,!1),this.mouths(l),K),H=new qt(z,et);H.receiveShadow=!0,m.add(H);let Q={G:m,osm:K,cx:t,cz:e,lod:n,g:d,m:g,st:p,mk:W,ms:P>>1,mat:et,geo:z,mn:T,mx:E,trees:null,hs:[],po:a.flatMap(Z=>(Z.landcover||[]).filter($=>$.t===3&&$.c==="farmland"&&$.x1>r&&$.x0<r+Et&&$.z1>o&&$.z0<o+Et).map($=>({x0:$.x0,x1:$.x1,z0:$.z0,z1:$.z1,r:$.r[0],an:Yh($),f:$})))};return h?(Q.trees=h.trees,Q.imp=h.imp,Q.bld=h.bld,Q.hs=h.hs,Q.lp=h.lp,Q.bal=h.bal,Q.mo=h.mo,h.imp&&m.add(h.imp),h.bld&&m.add(h.bld),this.drop(h,!0)):this.objects(Q,a,l,u,f),this.ch.set(c,Q),this.scene.add(m),Q}drop(t,e){this.scene.remove(t.G),t.geo.dispose(),t.mat.map.dispose(),t.mat.userData.mask.value.dispose(),t.mat.dispose(),t.osm&&t.osm.dispose(),e||(t.imp&&t.imp.geometry.dispose(),t.bld&&t.bld.traverse(n=>{n.geometry&&n.geometry.dispose()}))}at(t,e){let n=Math.floor(t/Et),i=Math.floor(e/Et),r=this.ch.get(n+","+i);if(!r)return null;let o=(t-n*Et)/r.st+1,a=(e-i*Et)/r.st+1,l=Math.floor(o),c=Math.floor(a),h=o-l,u=a-c,f=r.g,m=r.m,p=c*m+l,x=(f[p]*(1-h)+f[p+1]*h)*(1-u)+(f[p+m]*(1-h)+f[p+m+1]*h)*u,g=r.ms,d=(Math.min(g-1,Math.floor((e-i*Et)/Et*g))*g+Math.min(g-1,Math.floor((t-n*Et)/Et*g)))*4;return[x,r.mk[d],r.mk[d+1],r.mk[d+2]]}riadky(t,e){let n=this.ch.get(Math.floor(t/Et)+","+Math.floor(e/Et));if(!n||!n.po)return null;let i=1e9,r=null;for(let o of n.po){if(t<o.x0-15||t>o.x1+15||e<o.z0-15||e>o.z1+15)continue;let a=o.r,l=!1;for(let h=0;h<a.length-2;h+=2)a[h+1]>e!=a[h+3]>e&&t<(a[h+2]-a[h])*(e-a[h+1])/(a[h+3]-a[h+1])+a[h]&&(l=!l);if(l)return o.an;let c=Math.hypot((o.x0+o.x1)/2-t,(o.z0+o.z1)/2-e);c<i&&(i=c,r=o.an)}return r}kraj(t,e,n){let i=this.t;return Wd(i.lat0-e/i.ky,i.lon0+t/i.kx,n+i.h0,Math.sin(t*.0017+1.1)*.6+Math.cos(e*.0021+t*6e-4)*.4)}y(t,e,n=0){let i=this.at(t,e);return i?i[0]:n}objects(t,e,n,i,r=[]){let{cx:o,cz:a}=t,l=o*Et,c=a*Et,h=rn(Se(o,a)+5),u=o+","+a;this.ch.set(u,t);let f=(P,R)=>P>=l&&P<l+Et&&R>=c&&R<c+Et,m=[],p=(P,R,U)=>{for(let I of n){if(I[6]===2)continue;let L=I[2]-I[0],A=I[3]-I[1],F=((P-I[0])*L+(R-I[1])*A)/(L*L+A*A||1e-9);if(F=F<0?0:F>1?1:F,Math.hypot(I[0]+L*F-P,I[1]+A*F-R)<U)return!0}for(let I of i)if(br(I,P,R)<5)return!0;for(let I of this.world.plochy)if(br(I,P,R)<2)return!0;return!1},x=(P,R,U,I,L)=>{if(!f(P,R))return;let A=this.at(P,R);if(A[2]>90||L&&A[1]<90||p(P,R,U===4?7.5:10))return;let F=h()*6.28,W=.78+h()*.4;this.up&&this.up.skr("strom",P,R)||r.length&&this.mosty.naMoste(r,P,R)||m.push([P,A[0]-.12,R,U,I,F,W])};for(let[P,R,U,I]of this.vysadba||[])if(f(P,R)&&!(this.up&&this.up.skr("strom",P,R))){let L=Se(Math.round(P*3),Math.round(R*3));m.push([P,this.at(P,R)[0]-.12,R,U,I,L%628/100,.78+L%40/100])}let g=7.4/Math.sqrt(this.dens),d=this.world.blocked(l+Et/2,c+Et/2,Et*.75);for(let P=0;P<Et/g;P++)for(let R=0;R<Et/g;R++){let U=l+(R+.1+h()*.8)*g,I=c+(P+.1+h()*.8)*g;if(!f(U,I)){h();continue}let L=this.at(U,I);if(L[3]<150)continue;let A=this.kraj(U,I,L[0]),F=(Math.sin(U*.006+1.3)+Math.cos(I*.0075))*.29+.5<A.p,W=this.at(U+(h()-.5)*14,I+(h()-.5)*14);W&&W[3]<100&&h()<.5?x(U,I,4,.7+h()*.8):x(U,I,h()<(F?.6+.4*A.p:.3*A.p)?A.i[h()*A.i.length|0]:A.l[h()*A.l.length|0],(F?.85:.8)+h()*.65)}if(h()<.45){let P=l+h()*Et,R=c+h()*Et,U=1+Math.floor(h()*h()*8),I=this.kraj(P,R,this.y(Math.min(l+Et-.1,P),Math.min(c+Et-.1,R))),L=I.m[h()*I.m.length|0];for(let A=0;A<U*2;A++){let F=h()*6.28,W=h()*(4+U*2.4);x(P+Math.cos(F)*W,R+Math.sin(F)*W,A<U?h()<.6?L:I.m[h()*I.m.length|0]:I.p===1?13:4,.6+h()*.6,!0)}}let v=[],y=this.kraj(l+100,c+100,this.y(l+100,c+100)),_=y.m[Se(o>>2,a>>2)%y.m.length];for(let P of t.po)for(let R of Zh(P.f,l,c,Et)){let U=(I,L)=>[I*R.ca-L*R.sa,I*R.sa+L*R.ca];for(let I=R.x+5;I<R.x+R.L;I+=9){let L=Se(Math.round(I),Math.round(R.z));if(L%100<(R.h%4?9:34)){let[A,F]=U(I,R.z+.6);f(A,F)&&this.at(A,F)[1]>60&&x(A,F,L%11?4:y.m[L%y.m.length],L%11?.5+L%70/100:.6+L%50/100)}}if(R.id>=0&&ts[R.id][4]==="balik")for(let I=R.x+20;I<R.x+R.L-15;I+=34)for(let L=R.z+14;L<R.z+R.W-10;L+=26){let A=Se(Math.round(I)+3,Math.round(L));if(A%10>5)continue;let[F,W]=U(I+A%12,L+(A>>4)%9);f(F,W)&&Math.abs(this.at(F,W)[1]-64-R.id*8)<3&&!p(F,W,9)&&v.push([F,this.at(F,W)[0],W,A%314/100])}}let w=new Set;for(let P of e)for(let R of P.waterway||[])if(!(R.t!==2||R.b==="tunnel"||R.c==="drain"||R.x1<l||R.x0>l+Et||R.z1<c||R.z0>c+Et))for(let U of R.r)for(let I=2;I<U.length;I+=2){let L=U[I]-U[I-2],A=U[I+1]-U[I-1],F=Math.hypot(L,A);for(let W=0;W<F;W+=7)for(let X of[-1,1]){let K=Se(Math.round(U[I-2]+W),Math.round(U[I-1])*X),et=U[I-2]+L*W/F-A/F*X*(3.5+K%5+(R.c==="river"?14:0)),H=U[I-1]+A*W/F+L/F*X*(3.5+K%5+(R.c==="river"?14:0));K%10<6&&x(et,H,K%3?4:y.v[(K>>>3)%y.v.length],.6+K%60/100)}}for(let P of e)for(let R of P.transportation||[]){if(R.t!==2||R.b||!(we[R.c]>=5&&we[R.c]<=8)||R.x1<l||R.x0>l+Et||R.z1<c||R.z0>c+Et||Se(Math.round(R.r[0][0]/400),Math.round(R.r[0][1]/400))%5>1)continue;let U=Ci(R)/2+4.4;for(let I of R.r){let L=4;for(let A=2;A<I.length;A+=2){let F=I[A]-I[A-2],W=I[A+1]-I[A-1],X=Math.hypot(F,W)||1;for(;L<X;L+=_===8?9:14)for(let K of[-1,1]){let et=I[A-2]+F*L/X-W/X*U*K,H=I[A-1]+W*L/X+F/X*U*K,Q=Se(Math.round(et),Math.round(H));Q%8&&f(et,H)&&this.at(et,H)[3]<100&&x(et,H,_,.7+Q%35/100,!0)}L-=X}}}let M={p:[],n:[],c:[],u:[]},T=[];for(let P of e)for(let R of P.poi||[])T.push([R.r[0][0],R.r[0][1]]);for(let P of e)for(let R of P.building||[]){if(R.t!==3||R.x1<l||R.x0>l+Et||R.z1<c||R.z0>c+Et)continue;let U=R.r[0],I=U.length/2-1;if(I<3)continue;let L=0,A=0;for(let et=0;et<I;et++)L+=U[2*et]/I,A+=U[2*et+1]/I;if(!f(L,A))continue;let F=Math.round(L)+","+Math.round(A);if(w.has(F)||(w.add(F),this.world.buildings.some(et=>br(et,L,A)<3)||p(L,A,5)||d&&d(L,A,1)))continue;{let et=[];for(let H=0;H<I;H++)et.push([U[2*H],U[2*H+1]]);if(this.world.podBudovou(et,!0))continue}if(this.up&&this.up.skr("dom",L,A))continue;let W=this.over.find(et=>Math.hypot(et.x-L,et.z-A)<5),X=Uy(M,U,I,W&&W.h?W.h:R.h||5,L,A,l,c,(et,H)=>this.at(Math.min(l+Et-.01,Math.max(l,et)),Math.min(c+Et-.01,Math.max(c,H)))[0],y,T.some(et=>et[0]>R.x0-3&&et[0]<R.x1+3&&et[1]>R.z0-3&&et[1]<R.z1+3),W&&W.farba);X&&t.hs.push({g:U,n:I,ax:L,az:A,top:X,x0:R.x0,x1:R.x1,z0:R.z0,z1:R.z1});let K=Se(Math.round(L),Math.round(A));if(K%3===0&&m.length<4e3){let et=K%628/100,H=11+K%7;x(L+Math.cos(et)*H,A+Math.sin(et)*H,K%5?y.o[(K>>>3)%y.o.length]:4,.5+K%40/100)}}t.bal=v;for(let[P,R,U,I]of v){let L=Math.cos(I),A=Math.sin(I),F=.72,W=.62,X=12,K=(H,Q)=>{let Z=H/X*6.2832,$=Math.cos(Z)*F;return[P-l+$*L-Q*W*A,R+F-.05+Math.sin(Z)*F,U-c+$*A+Q*W*L]},et=(H,Q,Z,$,ht)=>{for(let pt of[H,Q,Z])M.p.push(...pt),M.n.push(...$),M.c.push(...ht),M.u.push(0,.1,0)};for(let H=0;H<X;H++){let Q=(H+.5)/X*6.2832,Z=[Math.cos(Q)*L,Math.sin(Q),Math.cos(Q)*A],$=K(H,-1),ht=K(H+1,-1),pt=K(H+1,1),mt=K(H,1);et($,pt,ht,Z,[.5,.39,.17]),et($,mt,pt,Z,[.5,.39,.17]);for(let Mt of[-1,1]){let Dt=[P-l-Mt*W*A,R+F-.05,U-c+Mt*W*L],jt=K(H,Mt),Y=K(H+1,Mt);Mt>0?et(Dt,jt,Y,[-A,0,L],[.42,.32,.14]):et(Dt,Y,jt,[A,0,-L],[.42,.32,.14])}}}let E=[];for(let P of e)for(let R of P.transportation||[])if(!(R.t!==2||R.b||!(we[R.c]>=4&&we[R.c]<=8)||R.x1<l||R.x0>l+Et||R.z1<c||R.z0>c+Et))for(let U of R.r){let I=Se(Math.round(U[0]),Math.round(U[1]))%30;for(let L=2;L<U.length;L+=2){let A=U[L]-U[L-2],F=U[L+1]-U[L-1],W=Math.hypot(A,F)||1;for(;I<W&&E.length<36;I+=38){let X=Ci(R)/2+1.3,K=U[L-2]+A*I/W-F/W*X,et=U[L-1]+F*I/W+A/W*X;!f(K,et)||p(K,et,6)||E.some(H=>Math.hypot(H[0]-K,H[2]-et)<24)||!t.hs.some(H=>K>H.x0-34&&K<H.x1+34&&et>H.z0-34&&et<H.z1+34)||t.hs.some(H=>K>H.x0-.6&&K<H.x1+.6&&et>H.z0-.6&&et<H.z1+.6)||E.push([K,this.at(K,et)[0],et,F/W,-A/W])}I-=W}}let S=(P,R)=>this.at(Math.min(l+Et-.01,Math.max(l,P)),Math.min(c+Et-.01,Math.max(c,R)))[0],b=this.up?E.filter(P=>!this.up.skr("lampa",P[0],P[2])):E,C=(t.lp=b).map(([P,R,U,I,L])=>{let A=(K,et,H,Q,Z,$,ht)=>{let pt=Math.abs(Z-et)>1;for(let[mt,Mt]of pt?[[ht,0],[0,ht],[-ht,0],[0,-ht]]:[[0,1],[0,-1]]){let Dt=pt?[Math.sign(mt),0,Math.sign(Mt)]:[0,Mt,0],jt=pt?[[K+mt-Mt,et,H+Mt+mt],[K+mt+Mt,et,H+Mt-mt],[Q+mt+Mt,Z,$+Mt-mt],[Q+mt-Mt,Z,$+Mt+mt]]:[[K-L*ht,et+Mt*ht,H+I*ht],[K+L*ht,et+Mt*ht,H-I*ht],[Q+L*ht,Z+Mt*ht,$-I*ht],[Q-L*ht,Z+Mt*ht,$+I*ht]];for(let Y of[0,1,2,0,2,3,2,1,0,3,2,0]){let ce=jt[Y];M.p.push(ce[0]-l,ce[1],ce[2]-c),M.n.push(...Dt),M.c.push(.2,.21,.22),M.u.push(0,.1,0)}}};A(P,R-.3,U,P,R+6,U,.055),A(P,R+6,U,P+I*1.3,R+6.15,U+L*1.3,.09);let F=P+I*1.3,W=U+L*1.3,X=9;return[F-l,R+6.02,W-c,[S(F-X,W-X),S(F+X,W-X),S(F+X,W+X),S(F-X,W+X)]]}),z=new Ie;if(C.length&&z.add(Da(C)),M.p.length){let P=new se;P.setAttribute("position",new St(M.p,3)),P.setAttribute("normal",new St(M.n,3)),P.setAttribute("color",new St(M.c,3)),P.setAttribute("wuv",new St(M.u,3));let R=new qt(P,this.wall);R.castShadow=R.receiveShadow=!0,z.add(R)}r.length&&this.mosty.kresli(z,r,l,c,f),t.mo=r.filter(P=>{let R=P.B[P.B.length>>1];return f(R[0],R[1])}),z.children.length&&(t.bld=z,t.G.add(z)),t.trees=m,m.length&&(t.imp=this.trees.impostors(m,l,c),t.G.add(t.imp)),this.vrstvy&&(t.imp&&t.imp.layers.set(Cn.stromy),t.bld&&t.bld.traverse(P=>P.layers.set(P.userData.most?0:Cn.domy)))}mouths(t){let e=t.filter(a=>a[6]===2);if(!e.length)return e;let n=t.filter(a=>a[6]!==2),i=(a,l)=>n.some(c=>Math.hypot(c[0]-a,c[1]-l)<.5||Math.hypot(c[2]-a,c[3]-l)<.5),r=[];for(let a of e)i(a[0],a[1])&&r.push([a[0],a[1]]),i(a[2],a[3])&&r.push([a[2],a[3]]);let o=a=>Math.min(1e9,...r.map(l=>Math.hypot((a[0]+a[2])/2-l[0],(a[1]+a[3])/2-l[1])));return e.filter(a=>o(a)<130).sort((a,l)=>o(a)-o(l)).slice(0,8)}hit(t,e,n,i,r,o,a=1.3){let l=Math.min(t,i)-a,c=Math.max(t,i)+a,h=Math.min(n,o)-a,u=Math.max(n,o)+a,f=[];for(let x=Math.floor(l/Et);x<=Math.floor(c/Et);x++)for(let g=Math.floor(h/Et);g<=Math.floor(u/Et);g++){let d=this.ch.get(x+","+g);if(d)for(let v of d.hs)v.x1>l&&v.x0<c&&v.z1>h&&v.z0<u&&f.push(v)}for(let x of this.world.buildings)x.c[0]+x.r>l&&x.c[0]-x.r<c&&x.c[1]+x.r>h&&x.c[1]-x.r<u&&f.push(x.box||(x.box={g:x.pts.flat().concat(x.pts[0]),n:x.pts.length,top:x.y+Math.max(1,x.l)*3.5+5.5}));if(!f.length)return!1;let m=Math.hypot(i-t,r-e,o-n),p=Math.ceil(m/.8);for(let x=0;x<=p;x++){let g=x/p,d=t+(i-t)*g,v=e+(r-e)*g,y=n+(o-n)*g;for(let _ of f){if(v>_.top+.8)continue;let w=!1,M=!1,T=_.g;for(let E=0;E<_.n;E++){let S=T[2*E],b=T[2*E+1],C=T[2*E+2],z=T[2*E+3];b>y!=z>y&&d<(C-S)*(y-b)/(z-b)+S&&(w=!w);let P=C-S,R=z-b,U=Math.max(0,Math.min(1,((d-S)*P+(y-b)*R)/(P*P+R*R||1e-9)));Math.hypot(S+P*U-d,b+R*U-y)<a&&(M=!0)}if(w||M)return!0}}return!1}farInit(){let t=this.fN=401,e=new se,n=[];this.fU=new Float32Array(t);for(let i=0;i<t;i++){let r=i/(t-1)*2-1;this.fU[i]=Math.sign(r)*(7e3*Math.abs(r)+29e3*r*r)}e.setAttribute("position",new Ve(new Float32Array(t*t*3),3)),e.setAttribute("normal",new Ve(new Float32Array(t*t*3),3));for(let i=0;i<t-1;i++)for(let r=0;r<t-1;r++){let o=i*t+r;n.push(o,o+t,o+1,o+1,o+t,o+t+1)}e.setIndex(n),this.far=new qt(e,Py()),this.far.frustumCulled=!1,this.far.visible=!1,this.scene.add(this.far),this.fC=null,this.fJob=null}farUpdate(t,e){if(this.fJob){let c=performance.now();for(;performance.now()-c<(this.fast?40:3);)if(this.fJob.next().done){this.fJob=null;break}return}let n=Math.round(t/1500)*1500,i=Math.round(e/1500)*1500;if(this.fC&&this.fC[0]===n&&this.fC[1]===i&&!this.fRe)return;let r=this.t,o=[],a=[],l=!1;for(let[c,h,u,f]of[[10,36e3,o,"dem"],[12,9e3,o,"dem"],[12,9e3,a,"vec"],[9,36e3,a,"vec"]])for(let m=Math.floor(r.tx(n-h,c));m<=Math.floor(r.tx(n+h,c));m++)for(let p=Math.floor(r.ty(i-h,c));p<=Math.floor(r.ty(i+h,c));p++){let x=r[f](c,m,p);u.push(x),x.ok||(l=!0)}l||(this.fC=[n,i],this.fRe=!1,this.fJob=this.farBuild(n,i,a))}*farBuild(t,e,n){let i=this.fN,r=this.fU,o=this.t,a={};for(let[M,T,E]of[[9,36e3,1024],[12,9e3,2048]]){let S=document.createElement("canvas");S.width=S.height=E;let b=S.getContext("2d",{willReadFrequently:!0}),C=E/(2*T),z={fill(){},save(){},restore(){},clip(){},transform(){},fillRect(){}};b.fillStyle="#5a7030",b.fillRect(0,0,E,E),b.setTransform(C,0,0,C,(T-t)*C,(T-e)*C);let P=I=>n.filter(L=>L.ok===1&&L.z===M).flatMap(L=>L.data[I]||[]),R=(I,L)=>{b.fillStyle=L,b.fill(Ri(I),"evenodd")},U=0;for(let I of P("landuse"))I.t===3&&(I.c==="residential"?R(I,"#76784f"):(I.c==="industrial"||I.c==="quarry"||I.c==="commercial")&&R(I,"#98948a"));yield;for(let I of P("landcover"))I.t===3&&I.c==="farmland"&&(M===12?$h(b,z,I,Math.max(t-T,I.x0),Math.max(e-T,I.z0),Math.min(2*T,Math.max(I.x1-I.x0,I.z1-I.z0)),!1):R(I,["#8a8a42","#96904c","#6f7f36"][Math.abs(Math.round(I.x0))%3]),++U%40===0&&(yield));yield;for(let I of P("landcover"))I.t===3&&(I.c==="wood"?R(I,"#2a3a1c"):I.c==="rock"&&R(I,"#8b877c"));if(yield,M===12){b.lineCap="round";for(let I of P("transportation"))I.t===2&&we[I.c]>=5&&I.b!=="tunnel"&&(b.strokeStyle="#77756e",b.lineWidth=Math.max(9,we[I.c]),b.stroke(Ri(I)));for(let I of P("waterway"))I.t===2&&I.c==="river"&&(b.strokeStyle="#0000ff",b.lineWidth=12,b.stroke(Ri(I)))}for(let I of P("water"))I.t===3&&R(I,"#0000ff");yield,a[M]={c:S,d:b.getImageData(0,0,E,E).data,R:T,S:E},yield}let l=(M,T,E)=>{let S=Math.min(M.S-1,Math.max(0,Math.floor((T-t+M.R)/(2*M.R)*M.S)));return(Math.min(M.S-1,Math.max(0,Math.floor((E-e+M.R)/(2*M.R)*M.S)))*M.S+S)*4},c=new Float32Array(i*i),h=new Float64Array(i),u=new Float64Array(i);for(let M=0;M<i;M++)h[M]=o.tx(t+r[M],10)*512-.5,u[M]=o.tx(t+r[M],12)*512-.5;let f=(M,T,E)=>{let S=Math.floor(T),b=Math.floor(E),C=T-S,z=E-b,P=(R,U)=>{let I=o.d.get(M+"/"+(R>>9)+"/"+(U>>9));return I&&I.ok===1?I.data.h[(U&511)*512+(R&511)]:NaN};return(P(S,b)*(1-C)+P(S+1,b)*C)*(1-z)+(P(S,b+1)*(1-C)+P(S+1,b+1)*C)*z};for(let M=0;M<i;M++){let T=e+r[M],E=o.ty(T,10)*512-.5,S=o.ty(T,12)*512-.5;for(let b=0;b<i;b++){let C=Math.abs(r[b])<8800&&Math.abs(r[M])<8800,z=C?f(12,u[b],S):f(10,h[b],E);z!==z&&(z=f(10,h[b],E)),z!==z&&(z=0);let P=C?a[12]:a[9],R=l(P,t+r[b],T);P.d[R]===42&&P.d[R+1]===58&&(z+=9+Se(b+t,M+e)%5),c[M*i+b]=z}M%6===5&&(yield)}let m=this.far.geometry,p=m.attributes.position.array.slice(),x=m.attributes.normal.array.slice();for(let M=0;M<i;M++){for(let T=0;T<i;T++){let E=M*i+T,S=Math.max(0,T-1),b=Math.min(i-1,T+1),C=Math.max(0,M-1),z=Math.min(i-1,M+1),P=(c[M*i+S]-c[M*i+b])/(r[b]-r[S]),R=(c[C*i+T]-c[z*i+T])/(r[z]-r[C]),U=Math.hypot(P,1,R),I=Math.hypot(r[T],r[M]);p[3*E]=r[T],p[3*E+1]=c[E]-2-I*I/12742e3,p[3*E+2]=r[M],x[3*E]=P/U,x[3*E+1]=1/U,x[3*E+2]=R/U}M%40===39&&(yield)}let g=[],d=(M,T)=>{let E=I=>{let L=Math.abs(I),A=(-7e3+Math.sqrt(7e3*7e3+4*29e3*L))/58e3;return(Math.sign(I)*A+1)/2*(i-1)},S=E(M),b=E(T),C=Math.min(i-2,Math.floor(S)),z=Math.min(i-2,Math.floor(b)),P=S-C,R=b-z,U=z*i+C;return(c[U]*(1-P)+c[U+1]*P)*(1-R)+(c[U+i]*(1-P)+c[U+i+1]*P)*R},v=this.full?7500:5500,y=this.full?34:40,_=[];if(this.dens>.6)for(let M=-Math.floor(v/y)*y;M<v;M+=y){for(let T=-Math.floor(v/y)*y;T<v;T+=y){let E=Se(Math.round((t+T)/y),Math.round((e+M)/y)),S=T+E%y,b=M+(E>>>8)%y,C=l(a[12],t+S,e+b),z=a[12].d,P=S*S+b*b;if(P>v*v)continue;if(z[C]===118&&z[C+1]===120){(E>>>6)%10<7&&_.push([S,d(S,b)-2.6-P/12742e3,b,(E>>>3)%628/100,(E>>>9)%100/100,(E>>>13)%100/100,.8+(E>>>17)%60/100]);continue}if(z[C]!==42||z[C+1]!==58||P>25e6&&E%2)continue;let R=d(S,b)-13-(S*S+b*b)/12742e3;g.push([t+S,R,e+b,(U=>(Math.sin((t+S)*.006+1.3)+Math.cos((e+b)*.0075))*.29+.5<U.p?U.i[(E>>>4)%U.i.length]:U.l[(E>>>4)%U.l.length])(this.kraj(t+S,e+b,R+13)),1.25+(E>>>12)%60/100,E%628/100,.7+(E>>>16)%30/100])}Math.round(M/y)%20===0&&(yield)}this.farT&&(this.scene.remove(this.farT),this.farT.geometry.dispose()),this.farT=this.trees.impostors(g,t,e,!0),this.farT.position.set(t,0,e),this.scene.add(this.farT),this.vrstvy&&this.farT.layers.set(Cn.stromy),this.farH&&(this.scene.remove(this.farH),this.farH.geometry.dispose());{let M=new Ai,T=new Float32Array(_.length*4),E=new Float32Array(_.length*4);_.forEach((S,b)=>{T.set(S.slice(0,4),b*4),E.set([S[4],S[5],0,S[6]],b*4)}),M.setAttribute("position",this.fh.p),M.setAttribute("normal",this.fh.n),M.setAttribute("ro",this.fh.c),M.setAttribute("ia",new bn(T,4)),M.setAttribute("ib",new bn(E,4)),M.instanceCount=_.length,this.farH=new qt(M,this.fh.m),this.farH.frustumCulled=!1,this.farH.position.set(t,0,e),this.scene.add(this.farH)}let w=M=>{let T=new We(M);return T.colorSpace=be,T.anisotropy=8,T};for(let[M,T]of[[Xe.uFa,12],[Xe.uFb,9]])M.value&&M.value.dispose(),M.value=w(a[T].c);Xe.uFc.value.set(t,e),m.attributes.position.array.set(p),m.attributes.normal.array.set(x);for(let M of["position","normal"])m.attributes[M].needsUpdate=!0;this.far.position.set(t,0,e),this.far.visible=!0}lodOf(t,e){let n=this.full?[340,1e3]:[420,900],i=60;return e===0&&t<n[0]+i||t<n[0]?0:e===1&&t<n[1]+i||t<n[1]?1:2}eff(t,e,n){let i=n;for(let r of this.way||[]){if(r[2]>(this.ah||0))break;let o=Math.hypot(t-r[0],e-r[1]);o<420&&(i=Math.min(i,o+Math.max(0,r[2]-(this.full?850:500))))}return i}update(t,e,n,i){Xe.uT.value+=i,Xe.uSun.value.copy(n.dir),Xe.uSunC.value.copy(n.u.sunC.value),Xe.uZen.value.copy(n.u.zen.value),Xe.uHor.value.copy(n.u.hor.value),Xe.uNight.value=n.night,Xe.uSvit.value=gd(n.hour??12),md(n.night),Xe.uCam.value.copy(t);let r=Math.ceil(this.range/Et)+1,o=Math.floor(e.x/Et),a=Math.floor(e.z/Et),l=[],c=this.range-40,h=0;for(let x=-r;x<=r;x++)for(let g=-r;g<=r;g++){let d=(o+x+.5)*Et,v=(a+g+.5)*Et,y=Math.hypot(d-e.x,v-e.z);if(y>this.range+100)continue;let _=this.ch.get(o+x+","+(a+g)),w=this.eff(d,v,y),M=this.lodOf(w,_?_.lod:-1);_?(_.G.visible=!0,_.lod!==M&&l.push([w+(M>_.lod?12e3:w<900?700:2500),o+x,a+g,M])):(h++,c=Math.min(c,Math.max(0,y-145)),l.push([w,o+x,a+g,M]))}let u=new Set;for(let x of this.way||[]){if(x[2]>this.ah){x[2]%900===0&&(this.t.vec(14,Math.floor(this.t.tx(x[0],14)),Math.floor(this.t.ty(x[1],14))),this.t.dem(14,Math.floor(this.t.tx(x[0],14)),Math.floor(this.t.ty(x[1],14))));continue}for(let g=-2;g<=2;g++)for(let d=-2;d<=2;d++){let v=Math.floor(x[0]/Et)+g,y=Math.floor(x[1]/Et)+d,_=v+","+y;if(u.has(_))continue;let w=Math.hypot((v+.5)*Et-e.x,(y+.5)*Et-e.z);if(w<=this.range+100)continue;u.add(_);let M=this.ch.get(_);M?M.G.visible=!1:l.push([w+1500,v,y,2])}}l.sort((x,g)=>x[0]-g[0]);let f=performance.now(),m=this.fast?60:5,p=0;for(let[,x,g,d]of l)if(this.build(x,g,d)&&p++,performance.now()-f>m)break;this.miss=h,Xe.uHole.value=Math.max(0,c),this.trees.u.uHole.value=Xe.uHole.value;for(let[x,g]of this.ch)Math.hypot((g.cx+.5)*Et-e.x,(g.cz+.5)*Et-e.z)>this.range+350&&!u.has(x)&&(this.drop(g),this.ch.delete(x));this.farUpdate(e.x,e.z),(this.pr=(this.pr||0)+i)>10&&(this.pr=0,this.t.prune(e.x,e.z,4.6)),p&&(this.trees.last=null)}osmKrytie(t){Xe.uOsmK.value=t}reset(){for(let t of this.ch.values())this.drop(t);this.ch.clear()}ready(t){return this.miss===0||this.miss<12}};function Dy(s,t){let e=s.setTransform.bind(s),n=s.fillRect.bind(s),i=!0;return new Proxy(s,{get(r,o){if(o==="setTransform")return(l,c,h,u,f,m)=>{i=l===1&&f===0,e(l*t,c*t,h*t,u*t,f*t,m*t)};let a=r[o];return typeof a=="function"?a.bind(r):a},set(r,o,a){return r[o]=a,!0}})}var Zd=[[.33,.1,.05],[.3,.085,.045],[.26,.09,.05],[.36,.13,.07],[.17,.1,.07]],zy=[[.1,.095,.09],[.13,.05,.035],[.07,.085,.075],[.16,.12,.09],[.24,.075,.045],[.09,.075,.065]],$d=[[.7,.66,.54],[.74,.7,.62],[.68,.56,.34],[.62,.55,.4],[.72,.62,.44],[.56,.6,.5]],jd=[[.62,.55,.4],[.66,.62,.54],[.55,.47,.33],[.6,.44,.32],[.5,.53,.44],[.68,.66,.6],[.58,.5,.42],[.45,.36,.28]],ky=[[.24,.075,.045],[.19,.06,.04],[.1,.095,.09],[.16,.09,.06],[.28,.1,.055]];function Uy(s,t,e,n,i,r,o,a,l,c,h,u){let f=Se(Math.round(i*2),Math.round(r*2)),m=1+f%97,p=u||(c.p>.7&&c.m[0]!==11&&f%6===0?[.24,.13,.07]:c.m[0]===11||c.p<.1?$d[f%$d.length]:jd[f%jd.length]),x=c.p>.7&&c.m[0]!==11,g=x?zy:c.p<.1||c.m[0]===11?Zd:ky,d=g[(f>>>4)%g.length],v=0,y=1e9,_=-1e9,w=0,M=1,T=0;for(let U=0;U<e;U++){let I=t[2*U],L=t[2*U+1],A=t[2*U+2],F=t[2*U+3],W=Math.hypot(A-I,F-L),X=l(I,L);v+=I*F-A*L,y=Math.min(y,X),_=Math.max(_,X),W>w&&(w=W,M=(A-I)/W,T=(F-L)/W)}let E=v>0?1:-1;if(v=Math.abs(v)/2,v<8)return 0;let S=v<420&&n<=9&&e<=14,b=v<28?2.4:n<=5.01?S?3.3+f%3*1.3:4.5+f%3:S?n-1.5:n,C=y-.6,z=Math.max(_,y+.3)+b,P=(U,I,L,A,F,W,X)=>{let K=[I[0]-U[0],I[1]-U[1],I[2]-U[2]],et=[L[0]-U[0],L[1]-U[1],L[2]-U[2]],H=[K[1]*et[2]-K[2]*et[1],K[2]*et[0]-K[0]*et[2],K[0]*et[1]-K[1]*et[0]],Q=Math.hypot(...H)||1;for(let[Z,$]of[[U,F],[I,W],[L,X]])s.p.push(Z[0]-o,Z[1],Z[2]-a),s.n.push(H[0]/Q,H[1]/Q,H[2]/Q),s.c.push(...A),s.u.push(...$)};for(let U=0;U<e;U++){let I=[t[2*U],t[2*U+1]],L=[t[2*U+2],t[2*U+3]];E>0&&([I,L]=[L,I]);let A=Math.hypot(L[0]-I[0],L[1]-I[1]),F=Math.max(1,Math.round(A/2.9))*2.9,W=C-_,X=v<28||A<2.2?0:m,K=[[I[0],C,I[1]],[L[0],C,L[1]],[L[0],z,L[1]],[I[0],z,I[1]]],et=[[0,W,X],[F,W,X],[F,b,X],[0,b,X]];P(K[0],K[1],K[2],p,et[0],et[1],et[2]),P(K[0],K[2],K[3],p,et[0],et[2],et[3])}let R=[0,0,0];if(S){let U=1e9,I=-1e9,L=1e9,A=-1e9;for(let ce=0;ce<e;ce++){let Gt=t[2*ce]*M+t[2*ce+1]*T,Yt=-t[2*ce]*T+t[2*ce+1]*M;U=Math.min(U,Gt),I=Math.max(I,Gt),L=Math.min(L,Yt),A=Math.max(A,Yt)}A-L>I-U&&([M,T]=[-T,M],[U,I,L,A]=[L,A,-I,-U]);let F=v<28?.25:.5,W=(A-L)/2*((x?.86:g===Zd?.55:.62)+f%4*.09),X=(L+A)/2,K=(A-L)/2+F,et=F*W/((A-L)/2),H=(ce,Gt,Yt)=>[ce*M-Gt*T,Yt,ce*T+Gt*M],Q=f%5===0?Math.min(K,(I-U)/2):0,Z=H(U-(Q?-Q:F),X,z+W),$=H(I+(Q?-Q:F),X,z+W),ht=H(U-F,X-K,z-et),pt=H(I+F,X-K,z-et),mt=H(U-F,X+K,z-et),Mt=H(I+F,X+K,z-et),Dt=[0,0,0],jt=[0,K,0];P(pt,ht,Z,d,Dt,Dt,jt),P(pt,Z,$,d,Dt,jt,jt),P(mt,Mt,$,d,Dt,Dt,jt),P(mt,$,Z,d,Dt,jt,jt);let Y=[.3,.27,.22];if(P(ht,pt,$,Y,R,R,R),P(ht,$,Z,Y,R,R,R),P(Mt,mt,Z,Y,R,R,R),P(Mt,Z,$,Y,R,R,R),Q)P(ht,mt,Z,d,Dt,Dt,jt),P(Mt,pt,$,d,Dt,Dt,jt);else{let ce=H(U,X-K+F,z),Gt=H(U,X+K-F,z),Yt=H(U,X,z+W-.02),Ht=H(I,X-K+F,z),fe=H(I,X+K-F,z),Xt=H(I,X,z+W-.02);P(ce,Gt,Yt,p,R,R,R),P(fe,Ht,Xt,p,R,R,R)}if(v>60){let[ce,,Gt]=H((U+I)/2+1.2,X+K*.35,0),Yt=z+W*.5;Jd(P,ce,Gt,.32,Yt,z+W+.7,[.3,.13,.09])}}else{let U=[];for(let L=0;L<e;L++)U.push(new Rt(t[2*L],t[2*L+1]));let I=v>1500?[.3,.31,.32]:[.24,.235,.225];for(let L of hi.triangulateShape(U,[])){let A=L.map(W=>[U[W].x,z-.02,U[W].y]);(A[1][0]-A[0][0])*(A[2][2]-A[0][2])-(A[1][2]-A[0][2])*(A[2][0]-A[0][0])>0?P(A[0],A[2],A[1],I,R,R,R):P(A[0],A[1],A[2],I,R,R,R)}}if(h&&v>60){let[U,I]=[i+M*w*.42,r+T*w*.42],L=z+13;Jd(P,U,I,2.4,C,L,[.68,.65,.56]);let A=2.8;for(let[F,W,X,K]of[[-A,-A,A,-A],[A,-A,A,A],[A,A,-A,A],[-A,A,-A,-A]])P([U+X,L,I+K],[U+F,L,I+W],[U,L+11,I],[.12,.17,.13],R,R,R)}return S?z+3.2:z}function Jd(s,t,e,n,i,r,o){let a=[0,0,0];for(let[c,h,u,f]of[[-n,-n,n,-n],[n,-n,n,n],[n,n,-n,n],[-n,n,-n,-n]]){let m=[t+u,i,e+f],p=[t+c,i,e+h],x=[t+c,r,e+h],g=[t+u,r,e+f];s(m,p,x,o,a,a,a),s(m,x,g,o,a,a,a)}let l=(c,h)=>[t+c*n,r,e+h*n];s(l(-1,-1),l(-1,1),l(1,1),o,a,a,a),s(l(-1,-1),l(1,1),l(1,-1),o,a,a,a)}var lo=[{l:4.2},{l:4.7},{l:5.6},{l:8.5},{l:11.8}],Ts=[15330028,12172738,2764081,6120555,10231583,2047866,3104575,13218426,8006172,4157338],ws=16777215,Gn=1054235,Ny=855310,si=1776670;function ec(s,t,e,n=.32){for(let i of[-1,1])for(let r of e)s.rod([i*(t-.2),n,r],[i*(t+.005),n,r],n,Ny,14),s.rod([i*(t+.005),n,r],[i*(t+.012),n,r],n*.6,9343636,10)}function hu(s,t,e,n,i=0){let r=t.length;for(let a=0;a<r;a++){let[l,c]=t[a],[h,u]=t[(a+1)%r],f=m=>e-i*Math.max(0,m-.9);s.quad([-f(c),c,l],[-f(u),u,h],[f(u),u,h],[f(c),c,l],n)}let o=[t.reduce((a,l)=>a+l[0],0)/r,t.reduce((a,l)=>a+l[1],0)/r];for(let a of[-1,1])for(let l=0;l<r;l++){let[c,h]=t[l],[u,f]=t[(l+1)%r],m=d=>a*(e-i*Math.max(0,d-.9)),p=[m(h),h,c],x=[m(f),f,u],g=[m(o[1]),o[1],o[0]];a>0?s.tri(g,p,x,n):s.tri(g,x,p,n)}}function t0(s){let t=new xe,e=s?2.35:2.1,n=.88,i=s?e-.12:e-.35;hu(t,[[-e,.32],[-e,.68],[-e+.12,.8],[-.98,.98],[e-.06,1],[e,.75],[e,.32]],n,ws),hu(t,[[-1,.95],[-.32,1.42],[i-.55,1.46],[i,.98]],n-.03,ws,.24);let r=(o,a,l)=>[l*(n-.02-.24*Math.max(0,a-.9)),a,o];for(let o of[-1,1]){let a=[r(-.86,1.01,o),r(i-.14,1.01,o),r(i-.6,1.38,o),r(-.32,1.38,o)];o>0?t.quad(a[1],a[0],a[3],a[2],Gn):t.quad(...a,Gn),t.box(o*(n-.05),1.18,.32,.06,.4,.06,ws),t.box(o*(n+.06),1.03,-.72,.14,.1,.08,si)}t.quad([.74,1.01,-.95],[-.74,1.01,-.95],[-.68,1.385,-.4],[.68,1.385,-.4],Gn),t.quad([-.72,1.03,i+0],[.72,1.03,i+0],[.66,1.4,i-.52],[-.66,1.4,i-.52],Gn),t.box(0,.36,-e,1.7,.16,.08,si).box(0,.36,e,1.7,.16,.08,si).box(0,.56,-e-.005,.8,.12,.03,si).box(0,.5,e+.01,.5,.11,.02,ws);for(let o of[-1,1])t.box(o*.66,.66,-e+0,.32,.13,.06,16053486).box(o*.7,.78,e-.02,.24,.16,.06,11541524);return ec(t,n,[-1.32,1.3]),t.build()}function Fy(){let s=new xe,t=.98;hu(s,[[-2.8,.4],[-2.8,.95],[-2.2,1.25],[-1.55,2.2],[2.75,2.25],[2.8,.4]],t,ws),s.quad([.86,1.32,-2.17],[-.86,1.32,-2.17],[-.84,2.08,-1.65],[.84,2.08,-1.65],Gn);for(let e of[-1,1])s.box(e*.985,1.68,-1.05,.02,.56,.8,Gn).box(e*1.08,1.45,-1.75,.16,.3,.1,si).box(e*.75,.86,-2.79,.3,.2,.06,16053486).box(e*.88,1.15,2.8,.14,.5,.04,11541524);return s.box(0,.45,-2.8,1.9,.25,.1,si).box(0,.45,2.8,1.9,.2,.1,si),ec(s,t,[-1.85,1.75],.35),s.build()}function Oy(){let s=new xe;s.box(0,2.15,.95,2.45,2.5,6.3,15263972).box(0,.85,.6,.9,.2,7,si).box(0,1.75,-3.35,2.3,2.1,1.7,ws).box(0,2.15,-4.21,2.05,.85,.04,Gn).box(0,.75,-4.2,2.3,.35,.12,si);for(let t of[-1,1])s.box(t*1.16,2.1,-3.55,.02,.7,.8,Gn).box(t*1.3,2.1,-4.1,.2,.5,.12,si).box(t*.85,.98,-4.23,.35,.18,.05,16053486).box(t*1,.9,4.12,.3,.16,.05,11541524);return ec(s,1.2,[-3.2,1.9,2.95],.48),s.build()}function By(){let s=new xe,t=1.27;s.box(0,1.75,0,2.54,2.75,11.8,ws).box(0,.45,0,2.5,.2,11.7,si).box(0,1.95,-5.905,2.3,1.5,.03,Gn).box(0,2.1,5.905,2.1,1.1,.03,Gn).box(0,2.92,-5.91,1.5,.24,.03,14191134);for(let e of[-1,1]){for(let n=0;n<7;n++)s.box(e*1.275,2.1,-4.6+n*1.55,.02,1.05,1.4,Gn);s.box(e*1,.85,-5.91,.35,.2,.04,16053486).box(e*1.1,1,5.91,.2,.4,.04,11541524)}for(let e of[-4.9,.6])s.box(1.28,1.6,e,.025,2.1,1.1,Gn);return ec(s,t,[-3.3,2.7],.48),s.build()}var Er=class{constructor(t,e,n=!0){this.scene=t,this.max=e,this.mat=new $e({vertexColors:!0,roughness:.35,metalness:.25}),this.m=[t0(!1),t0(!0),Fy(),Oy(),By()].map(o=>{let a=new Rn(o,this.mat,e);return a.count=0,a.frustumCulled=!1,a.castShadow=n,a.receiveShadow=!0,a.setColorAt(0,new Ut(1,1,1)),t.add(a),a});let i=new xe;for(let o of[-1,1])i.box(o*.66,.66,0,.3,.14,.02,16774095);let r=new xe;for(let o of[-1,1])r.box(o*.7,.8,0,.24,.14,.02,16720400);this.lm=[i,r].map(o=>{let a=new Rn(o.build(),new Ue({vertexColors:!0,fog:!1}),e*2);return a.count=0,a.frustumCulled=!1,t.add(a),a}),this.sv=pd(t,e),this._m=new Qt,this._q=new ze,this._e=new Ge(0,0,0,"YXZ"),this._p=new V,this._1=new V(1,1,1),this._c=new Ut}draw(t,e,n,i,r){this.sv.zac(e,n);let o=this.m.map(()=>0),a=new V,l=0;for(let c of t){if(o[c.k]>=this.max)continue;let h=o[c.k]++,u=this.m[c.k];if(this._q.setFromEuler(this._e.set(c.p||0,c.a,0)),this._m.compose(this._p.set(c.x-e,c.y,c.z-n),this._q,this._1),u.setMatrixAt(h,this._m),u.setColorAt(h,this._c.setHex(c.c)),i&&!c.off&&l<this.max*2){let f=lo[c.k].l/2+.03,m=-Math.sin(c.a),p=-Math.cos(c.a),x=r?r.x-c.x:1,g=r?r.z-c.z:1;x*x+g*g<14e5&&(this._m.compose(a.set(c.x-e+m*f,c.y,c.z-n+p*f),this._q,this._1),this.sv.auto(this._m,c.x-e,c.y+(c.k>1?.2:0),c.z-n,m,p,f+.05,x,g));for(let[d,v]of[[0,1],[1,-1]])this._m.compose(a.set(c.x-e+m*f*v,c.y+(c.k>1?.2:0),c.z-n+p*f*v),this._q,this._1),this.lm[d].setMatrixAt(l,this._m);l++}}this.sv.hotovo(),this.m.forEach((c,h)=>{c.count=o[h],c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0}),this.lm.forEach(c=>{c.count=l,c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0})}clear(){this.sv.zac(0,0),this.sv.hotovo();for(let t of[...this.m,...this.lm])t.count=0}};var Hy={green:[.36,.47,.3],yellow:[.66,.56,.3],white:[.72,.71,.67],red:[.5,.2,.15],blue:[.3,.4,.55],brown:[.4,.3,.2],grey:[.5,.5,.49],gray:[.5,.5,.49],orange:[.68,.42,.22],pink:[.68,.5,.47],beige:[.66,.6,.48]},nc=class{constructor(t,e,n){Object.assign(this,{scene:t,net:e,land:n}),this.d=new Map,n.okolie=this,this.fl=new Er(t,60)}reset(){for(let t of this.d.values())t.G&&this.scene.remove(t.G);this.d.clear(),this.fl.clear(),this.land.extra=null,this.land.over=[],this.land.vysadba=[]}near(t,e,n,i){let r=[];for(let o in t){if(this.d.has(o))continue;let a=this.net.stations.find(h=>h.name===o);if(!a||Math.hypot(a.x-e,a.z-n)>i)continue;let l={},c=this.net.gen;this.d.set(o,l),r.push(fetch(t[o]).then(h=>{if(!h.ok)throw new Error(h.status);return h.json()}).then(h=>{c===this.net.gen&&this.d.get(o)===l&&(l.d=h,this.prep(l,h))}).catch(()=>{l.bad=!0}))}for(let o of ss)if(o.okolie&&!this.d.has(o.nazov)&&Math.hypot(this.net.X(o.p[0])-e,this.net.Z(o.p[1])-n)<i){let a={};this.d.set(o.nazov,a),a.d={nazov:o.nazov,...o.okolie()},a.s={x:this.net.X(o.p[0]),z:this.net.Z(o.p[1])},this.prep(a,a.d)}return Promise.all(r)}obnov(){for(let t of this.d.values())t.G&&(this.scene.remove(t.G),t.G.traverse(e=>e.geometry&&e.geometry.dispose()),t.G=null,t.vr=0)}xy(t){return[this.net.X(t[0]),this.net.Z(t[1])]}prep(t,e){let n=this.land.extra||(this.land.extra={landuse:[],landcover:[],water:[],transportation:[]}),i=(r,o,a)=>{let l=new Float32Array(r.length*2),c=1e9,h=-1e9,u=1e9,f=-1e9;return r.forEach((m,p)=>{l[2*p]=m[0],l[2*p+1]=m[1],c=Math.min(c,m[0]),h=Math.max(h,m[0]),u=Math.min(u,m[1]),f=Math.max(f,m[1])}),{t:o,c:a,s:"",b:"",h:0,r:[l],x0:c,x1:h,z0:u,z1:f}};for(let r of e.voda||[])n.water.push(i(r.map(o=>this.xy(o)),3,"river"));for(let r of e.travniky||[])n.landcover.push(i(r.map(o=>this.xy(o)),3,"grass"));for(let r of e.parkoviska||[])n.landuse.push(i(r.p.map(o=>this.xy(o)),3,r.povrch==="strk"?"parking_strk":"parking"));for(let r of e.chodniky||[])n.transportation.push(i(r.p.map(o=>this.xy(o)),2,"chodnik"));for(let r of e.vysadba||[]){let[o,a]=this.xy(r.p);this.land.vysadba.push([o,a,r.t,r.s])}for(let r of e.budovy||[]){let[o,a]=this.xy(r.p);this.land.over.push({x:o,z:a,farba:Hy[r.farba],h:r.poschodia?r.poschodia*3:0})}}build(t){let e=t.d,n=t.s||this.net.stations.find(p=>p.name===e.nazov),i=t.G=new Ie,r=new xe,o=n.x,a=n.z,l=(p,x)=>this.land.y(p,x,0),c=[],h=p=>{let[x,g]=this.xy(p);return[x,l(x,g),g]};i.position.set(o,0,a),t.cars=[],t.ed=[];let u=(p,x,g,d,v,y)=>{let _=this.land.up&&this.land.up.skr(p,x,d);return _||t.ed.push({d:p,x,y:g-.2,z:d,r:v,h:y}),!_};for(let p of e.parkoviska||[]){let x=p.p.map(S=>this.xy(S)),g=x.length-1,d=0,v=[1,0],y=x[0];for(let S=0;S<g;S++){let b=x[S+1][0]-x[S][0],C=x[S+1][1]-x[S][1],z=Math.hypot(b,C);z>d&&(d=z,v=[b/z,C/z],y=x[S])}let _=[-v[1],v[0]],w=(S,b)=>{let C=!1;for(let z=0;z<g;z++){let[P,R]=x[z],[U,I]=x[z+1];R>b!=I>b&&S<(U-P)*(b-R)/(I-R)+P&&(C=!C)}return C},M=rn(Se(Math.round(x[0][0]),Math.round(x[0][1]))),T=0,E=p.auta??55;for(let S of[1,-1])for(let b=3;b<60;b+=T++%2?11:5.6){let C=!1;for(let z=1.6;z<d-1;z+=2.75){let P=y[0]+v[0]*z+_[0]*b*S,R=y[1]+v[1]*z+_[1]*b*S,U=(I,L)=>w(P+v[0]*I+_[0]*L,R+v[1]*I+_[1]*L);if(U(1,2.3)&&U(-1,2.3)&&U(1,-2.3)&&U(-1,-2.3)){if(C=!0,p.povrch!=="strk"&&!p.bezCiar)for(let I of[-1.37,1.37]){let L=[P+v[0]*I,R+v[1]*I],A=[_[0]*2.4,_[1]*2.4],F=[v[0]*.06,v[1]*.06],W=(K,et)=>{let H=L[0]+A[0]*K+F[0]*et,Q=L[1]+A[1]*K+F[1]*et;return[H-o,l(H,Q)+.03,Q-a]},X=[W(-1,-1),W(1,-1),W(1,1),W(-1,1)];r.quad(...X,14211282),r.quad(...X.reverse(),14211282)}if(M()<.62&&t.cars.length<55&&E-- >0){let I=M();t.cars.push({k:I<.5?0:I<.9?1:2,x:P+(M()-.5)*.3,z:R+(M()-.5)*.5,y:l(P,R)+.02,a:Math.atan2(-_[0],-_[1])+(M()<.75?0:Math.PI)+(M()-.5)*.05,c:Ts[M()*Ts.length|0],off:!0})}}}if(!C&&b>14)break}}for(let p of e.auta||[]){let[x,g,d]=h(p.p),v=p.a*Math.PI/180;t.cars.push({k:p.k||0,x,z:d,y:g+.05,a:Math.atan2(-Math.sin(v),Math.cos(v)),c:p.c,off:!0})}for(let p of[...e.zvodidla||[],...(e.ploty||[]).map(x=>({...x,t:"plot"}))]){let x=p.p.map(y=>this.xy(y)),g=[],d=p.t==="plot"?3:p.t==="beton"?6:4,v=0;for(let y=1;y<x.length;y++){let[_,w]=x[y-1],M=x[y][0]-_,T=x[y][1]-w,E=Math.hypot(M,T);for(;v<E;v+=d){let S=_+M*v/E,b=w+T*v/E;g.push([S-o,l(S,b),b-a])}v-=E}for(let y=0;y<g.length;y++){let _=g[y],w=g[y+1],M=(U,I)=>[U[0],U[1]+I,U[2]];if(p.t==="plot"){if(r.rod(M(_,-.3),M(_,2),.03,8358533,5),w)for(let U of[.15,.6,1.05,1.5,1.95])r.rod(M(_,U),M(w,U),.008,9148049,3);continue}if(p.t!=="beton"&&r.box(_[0],_[1]+.25,_[2],.1,.9,.1,8357513),!w)continue;let T=w[0]-_[0],E=w[2]-_[2],S=Math.hypot(T,E)||1,b=-E/S,C=T/S,z=(U,I,L)=>[U[0]+b*L,U[1]+I,U[2]+C*L],P=p.t==="beton"?[[-.3,-.2],[-.3,.08],[-.14,.34],[-.1,.86],[.1,.86],[.14,.34],[.3,.08],[.3,-.2]]:[[-.09,.44],[-.15,.52],[-.09,.6],[-.15,.68],[-.09,.76],[.09,.76],[.15,.68],[.09,.6],[.15,.52],[.09,.44]],R=p.t==="beton"?12828337:11120820;for(let U=1;U<P.length;U++){let[I,L]=P[U-1],[A,F]=P[U];r.quad(z(_,L,I),z(_,F,A),z(w,F,A),z(w,L,I),R)}}}for(let p of e.zastavky||[]){let[x,g,d]=h(p.p);if(!u("zastavka",x,g,d,1.6,2.9))continue;let v=x-o,y=d-a;r.rod([v,g-.2,y],[v,g+2.7,y],.04,9409944).box(v,g+2.45,y,.5,.5,.04,15254044).box(v,g+1.5,y+.03,.42,.6,.03,15921900),r.box(v+1.9,g+.45,y,1.6,.06,.4,9067052).box(v+1.3,g+.2,y,.08,.5,.36,3817283).box(v+2.5,g+.2,y,.08,.5,.36,3817283)}let f=(e.stlpy||[]).map(p=>{let x=h(p.p);return u("stlp",x[0],x[1],x[2],.6,9.7)&&(r.rod([x[0]-o,x[1]-.5,x[2]-a],[x[0]-o,x[1]+9.5,x[2]-a],.13,9275259,8).box(x[0]-o,x[1]+9.1,x[2]-a,1.7,.1,.1,7040880),p.trafo&&r.box(x[0]-o,x[1]+6.4,x[2]-a,1,1.1,.8,8225670)),x});for(let p of e.vedenia||[]){let x=p.map(g=>this.xy(g));for(let g=1;g<x.length;g++)for(let d of[-.7,0,.7]){let v=x[g-1],y=x[g],_=l(v[0],v[1])+9.2,w=l(y[0],y[1])+9.2;if(Math.hypot(v[0]-o,v[1]-a)>900)continue;let M=null;for(let T=0;T<=8;T++){let E=T/8,S=[v[0]+(y[0]-v[0])*E+d-o,_+(w-_)*E-4*.9*E*(1-E),v[1]+(y[1]-v[1])*E-a];M&&c.push(...M,...S),M=S}}}for(let p of e.kontajnery||[]){let[x,g,d]=h(p);u("kontajner",x,g,d,2.2,1.6)&&[3111482,2843304,14200862].forEach((v,y)=>r.box(x-o+y*1.35,g+.65,d-a,1.15,1.3,1,v).box(x-o+y*1.35,g+1.34,d-a,1.2,.1,1.05,2829872))}for(let p of e.prechody||[]){let[x,g]=this.xy(p),d=this.net.yNear(x,g,6);if(d===null)continue;let v=this.net.around(x,g,6).sort((_,w)=>this.net.constructor.segDist(_,x,g)-this.net.constructor.segDist(w,x,g))[0],y=Math.atan2(v[4]-v[2],v[5]-v[3]);r.box(x-o,d-.09,g-a,1.36,.16,2.2,9407621,y);for(let _ of[-1.2,1.2])r.box(x-o+Math.cos(y)*_,d-.09,g-a-Math.sin(y)*_,.8,.16,2.2,9407621,y)}for(let p of e.budovy||[])if(p.n){let[x,g]=this.xy(p.p),d=null,v=12;for(let M of this.land.ch.values())for(let T of M.hs){let E=Math.hypot((T.x0+T.x1)/2-x,(T.z0+T.z1)/2-g);E<v&&(v=E,d=T)}if(!d)continue;let y=null;for(let M=0;M<d.n;M++){let T=[d.g[2*M],d.g[2*M+1]],E=[d.g[2*M+2],d.g[2*M+3]],S=Math.hypot(E[0]-T[0],E[1]-T[1]);if(S<5)continue;let b=(T[0]+E[0])/2,C=(T[1]+E[1])/2,z=(E[1]-T[1])/S,P=-(E[0]-T[0])/S;(b-(d.x0+d.x1)/2)*z+(C-(d.z0+d.z1)/2)*P<0&&(z=-z,P=-P);let R=this.land.at(b+z*6,C+P*6),U=S*.1+(R&&R[1]+R[2]+R[3]<200?5:0)+(Math.hypot(b-o,C-a)<Math.hypot(x-o,g-a)?1:0);(!y||U>y.sc)&&(y={sc:U,mx:b,mz:C,nx:z,nz:P,l:S})}if(!y)continue;let _=Math.min(y.l*.7,1.4+p.n.length*.17,6),w=new qt(new tn(_,_*.15+.25),Mr(p.n,{bg:"#f2efe4",fg:"#22301f",h:Math.round(1024*(_*.15+.25)/_)}));w.position.set(y.mx+y.nx*.14-o,l(y.mx+y.nx,y.mz+y.nz)+2.95,y.mz+y.nz*.14-a),w.rotation.y=Math.atan2(y.nx,y.nz),i.add(w)}let m=new qt(r.build(),this.land.deckM);if(m.castShadow=m.receiveShadow=!0,i.add(m),c.length){let p=new se;p.setAttribute("position",new St(c,3)),i.add(new ji(p,new Ti({color:2763304})))}for(let p of t.cars)t.ed.push({d:"auto",x:p.x,y:p.y,z:p.z,r:1.6,h:1.6});this.scene.add(i),this.fl.draw(t.cars,o,a,!1)}update(t){for(let[e,n]of this.d){if(!n.d)continue;let i=n.s||this.net.stations.find(o=>o.name===e),r=Math.hypot(i.x-t.x,i.z-t.z);!n.G&&r<2100&&[[0,0],[150,0],[-150,0],[0,150],[0,-150]].every(([o,a])=>this.land.at(i.x+o,i.z+a))?this.build(n):n.G&&(n.G.visible=r<2300)}}};var uu={motorway:[31,2.6,2.6],trunk:[25,2.2,2],primary:[21,1.8,1.7],secondary:[19,1.7,1.2],tertiary:[15,1.6,.9],minor:[10.5,1.4,.32],service:[6,1,.1]},ho=1e3,Vy=[0,900,1800],ic=class{constructor(t,e,n,i,r){Object.assign(this,{scene:t,net:e,world:n,land:i,snd:r}),this.fl=new Er(t,230),this.max=90,this.reset();let o=new xe;for(let l=0;l<8;l++)o.box(-.3-l*.55-.27,0,0,.55,.11,.05,l%2?16052972:12854813);o.box(.35,0,0,.6,.22,.12,3027509),this.armG=o.build();let a=new xe;a.box(0,.45,0,.36,1.5,.36,12172477).box(0,1.24,0,.44,.08,.44,5593435),this.postG=a.build(),this.lampG=new or(.11,16),this.red=new Ue({color:16720914,fog:!1}),this.off=new Ue({color:2755850})}reset(){this.cars=[],this.lines=[],this.keys="";for(let t of this.groups||[])this.scene.remove(t.G);this.groups=[],this.gn=-1,this.t=0,this.fl&&this.fl.clear()}roads(t){this.C=this.spots(t);let e=this.land.t,n=[...e.v.values()].filter(l=>l.z===14&&l.ok===1),i=n.map(l=>l.x+"/"+l.y).sort().join()+"|"+this.world.crossings.length;if(i===this.keys&&Math.hypot(t.x-this.lx,t.z-this.lz)<250)return;this.keys=i,this.lx=t.x,this.lz=t.z;let r=new Map(this.lines.map(l=>[l.g,l])),o=[];for(let l of n)for(let c of l.data.transportation||[])if(!(c.t!==2||!uu[c.c]||c.pe||c.za||c.b==="tunnel"||!this.C.some(h=>!(c.x1<h[0]-ho||c.x0>h[0]+ho||c.z1<h[1]-ho||c.z0>h[1]+ho))))for(let h of c.r){let u=r.get(h);if(!u){let f=h.length/2,m=[0];for(let p=1;p<f;p++)m.push(m[p-1]+Math.hypot(h[2*p]-h[2*p-2],h[2*p+1]-h[2*p-1]));if(m[f-1]<12)continue;u={g:h,n:f,s:m,len:m[f-1],c:c.c,k:uu[c.c],f:c,id:o.length}}u.x=[],o.push(u)}this.lines=o;for(let l of this.cars)o.includes(l.l)||(l.dead=!0);for(let l of this.groups)for(let c of o){let h=9,u=0;for(let f=1;f<c.n;f++){let m=c.g[2*f-2],p=c.g[2*f-1],x=c.g[2*f]-m,g=c.g[2*f+1]-p,d=Math.max(0,Math.min(1,((l.x-m)*x+(l.z-p)*g)/(x*x+g*g||1e-9))),v=Math.hypot(m+x*d-l.x,p+g*d-l.z);v<h&&(h=v,u=c.s[f-1]+(c.s[f]-c.s[f-1])*d)}h<7&&c.x.push({G:l,s:u})}this.W=[];let a=0;for(let l of o){let c=1e9;for(let h of this.way||[]){if(h[2]>2700)break;for(let u=0;u<l.n;u+=Math.max(1,l.n>>3))c=Math.min(c,Math.hypot(l.g[2*u]-h[0],l.g[2*u+1]-h[1]))}a+=l.len*l.k[2]*(c<350?2.6:1),this.W.push(a)}this.want=Math.min(this.max,Math.round(a/260))}spots(t){let e=[[t.x,t.z]];for(let n of Vy)if(n){let i=(this.way||[]).find(r=>r[2]===n);i&&e.push(i)}return e}inside(t,e,n=1){return this.C.some(i=>Math.hypot(t-i[0],e-i[1])<ho*n)}pt(t,e,n={}){let i=1;for(;i<t.n-1&&t.s[i]<e;)i++;let r=t.s[i]-t.s[i-1]||1e-9,o=(e-t.s[i-1])/r,a=t.g[2*i-2],l=t.g[2*i-1];return n.tx=(t.g[2*i]-a)/r,n.tz=(t.g[2*i+1]-l)/r,n.x=a+n.tx*r*o,n.z=l+n.tz*r*o,n}spawn(t,e,n,i,r){e.f.o&&(i=e.f.o);let o=Math.random(),a=e.k[0]>14?o<.42?0:o<.78?1:o<.88?2:o<.97?3:4:o<.5?0:o<.9?1:2,l={l:e,s:n,d:i,k:a,v:r??e.k[0]*.8,f:.85+Math.random()*.3,c:a===3?Ts[Math.random()*6|0]:a===4?[15330028,2056090,12728860][Math.random()*3|0]:Ts[Math.random()*Ts.length|0],a:null,lp:e.f.o&&uu[e.c][1]>2&&Math.random()<.3?-1:1};return this.cars.push(l),l}fill(t,e){for(let n=0;n<24&&this.cars.length<this.want;n++){let i=Math.random()*this.W[this.W.length-1],r=this.lines[this.W.findIndex(h=>h>=i)];if(!r)return;let o=Math.random()*r.len,a=r.f.o||(Math.random()<.5?1:-1),l=this.pt(r,o),c=Math.hypot(l.x-t.x,l.z-t.z);!this.inside(l.x,l.z)||!e&&c<750||this.cars.some(h=>h.l===r&&h.d===a&&Math.abs(h.s-o)<16)||r.x.some(h=>Math.abs(h.s-o)<18)||this.spawn(t,r,o,a)}}crossings(){if(this.gn===this.world.crossings.length)return;this.gn=this.world.crossings.length;for(let n of this.groups)this.scene.remove(n.G);this.groups=[];let t=this.world.crossings.filter(n=>!n.track),e=new Set;for(let n of t){if(e.has(n))continue;let i=[n];e.add(n);for(let h=0;h<i.length;h++)for(let u of t)!e.has(u)&&Math.hypot(u.x-i[h].x,u.z-i[h].z)<14&&(e.add(u),i.push(u));let r=n.u,o=i.reduce((h,u)=>h+u.x,0)/i.length,a=i.reduce((h,u)=>h+u.z,0)/i.length,l=i.reduce((h,u)=>h+u.y,0)/i.length,c=i.map(h=>(h.x-o)*r[0]+(h.z-a)*r[1]);this.groups.push({m:i,u:r,x:o,z:a,y:l,a:Math.min(...c),b:Math.max(...c),w:n.w,bar:i.some(h=>h.bar),k:0,closed:!1,sk:Math.max(.45,Math.min(...i.map(h=>{let u=this.net.at(h.e,h.s);return Math.abs(-u.tx*r[1]+u.tz*r[0])})))})}this.keys=""}gear(t){let e=t.G=new Ie;e.position.set(t.x,t.y,t.z),t.arms=[],t.lamps=[];let n=[-t.u[1],t.u[0]],i=this.world.m.stat;for(let r of[-1,1]){let o=(r<0?t.a:t.b)+r*5.4/t.sk,a=t.w/2+.75,l=t.u[0]*o+n[0]*a*-r,c=t.u[1]*o+n[1]*a*-r,h=Math.atan2(t.u[0]*r,t.u[1]*r);if(this.net.near(t.x+l,t.z+c,4)<2.4)continue;if(t.bar){let f=new qt(this.postG,i);f.position.set(l,-.35,c),f.rotation.y=h,f.castShadow=!0;let m=new qt(this.armG,i),p=new Ie;p.position.set(l+t.u[0]*r*.24,.78,c+t.u[1]*r*.24),p.rotation.y=h+Math.PI,m.castShadow=!0,p.add(m),p.scale.setScalar(1),m.scale.x=Math.min(1.35,(t.w/2+.5)/4.4+.25),t.arms.push([m,1]),e.add(f,p)}for(let f of[-.16,.16]){let m=new qt(this.lampG,this.off);m.position.set(l+t.u[0]*r*.26+n[0]*f+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.26+n[1]*f+(t.bar?n[1]*-r*.7:0)),m.rotation.y=h,t.lamps.push(m),e.add(m)}let u=new xe;u.rod([l+(t.bar?n[0]*-r*.7:0),-.7,c+(t.bar?n[1]*-r*.7:0)],[l+(t.bar?n[0]*-r*.7:0),2.4,c+(t.bar?n[1]*-r*.7:0)],.05,14211282).box(l+t.u[0]*r*.2+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.2+(t.bar?n[1]*-r*.7:0),.68,.4,.08,1513755,h),e.add(new qt(u.build(),i))}this.scene.add(e)}guard(t,e,n){let i=new Map;for(let c of t.path){if(c.d0>1600)break;i.set(c.e,c)}let r=new Set([t.front.e,t.rear.e]),o=Math.abs(t.v),a=!1,l=t.ext&&t.ext.length?t.veh.concat(...t.ext.map(c=>c.veh)):t.veh;for(let c of this.groups){let h=Math.hypot(c.x-e.x,c.z-e.z);if(h>2200){c.G&&(this.scene.remove(c.G),c.G=null),c.closed=!1,c.k=0;continue}c.G||this.gear(c);let u=1e9,f=!1;for(let v of c.m){let y=i.get(v.e);if(y){let _=y.d0+(v.s-y.from)*y.sign;_>-2&&(u=Math.min(u,_))}}for(let v of t.ext||[])for(let y of c.m){let _=v.path.get(y.e);if(_&&v.v>.6){let w=_.d0+(y.s-_.from)*_.sign;w>-2&&w<Math.max(120,v.v*34)&&(f=!0)}}let p=l.some(v=>Math.hypot(v[0]-c.x,v[1]-c.z)<v[2]+(c.b-c.a))||f||u<1e8&&(o>.6?u<Math.max(120,o*34):u<(c.closed?260:45));p&&!c.closed?(c.closed=!0,(c.bar||o>.6)&&this.queue(c,e)):!p&&c.closed&&(c.closed=!1),c.k+=Math.max(-n/5,Math.min(n/7,(c.closed?1:0)-c.k));let x=c.k*c.k*(3-2*c.k);for(let[v]of c.arms)v.rotation.z=-(1-x)*1.45;let g=c.closed||c.k>.05,d=Math.floor(this.t*1.9)%2;c.lamps.forEach((v,y)=>{v.material=g&&y%2===d?this.red:this.off}),g&&h<60&&(a=Math.max(a||0,(1-h/60)**1.5))}a&&(this.bt=(this.bt||0)+n)>.52&&(this.bt=0,this.snd.bell(a*.5))}queue(t,e){if(!(Math.hypot(t.x-e.x,t.z-e.z)<200)){for(let n of this.lines)for(let i of n.x)if(i.G===t)for(let r of n.f.o?[n.f.o]:[1,-1]){let o=n.k[2]>.5?1+(Math.random()*4|0):Math.random()<.5?1:0;for(let a=0;a<o&&this.cars.length<220;a++){let l=(r>0?-t.a:t.b)+7.4/t.sk+2.2+a*7.4,c=i.s-r*(Math.abs(l)+0);c>2&&c<n.len-2&&!this.cars.some(h=>h.l===n&&h.d===r&&Math.abs(h.s-c)<6.6)&&this.spawn(e,n,c,r,0)}}}}hop(t){let e=t.l,n=this.pt(e,t.d>0?e.len:0),i=n.tx*t.d,r=n.tz*t.d,o=null;for(let a of this.lines){if(a===e&&e.len<60)continue;let l=a.f;if(!(n.x<l.x0-6||n.x>l.x1+6||n.z<l.z0-6||n.z>l.z1+6))for(let c=1;c<a.n;c++){let h=a.g[2*c-2],u=a.g[2*c-1],f=a.g[2*c]-h,m=a.g[2*c+1]-u,p=Math.hypot(f,m)||1e-9,x=Math.max(0,Math.min(1,((n.x-h)*f+(n.z-u)*m)/(p*p))),g=Math.hypot(h+f*x-n.x,u+m*x-n.z);if(g>5)continue;let d=a.s[c-1]+p*x;for(let v of[1,-1]){if(a.f.o&&a.f.o!==v||a===e&&Math.abs(d-(t.d>0?e.len:0))<8||(v>0?d>a.len-6:d<6))continue;let y=(f/p*i+m/p*r)*v;if(y<-.5)continue;let _=y+Math.random()*.9+a.k[2]*.15-g*.1;(!o||_>o.sc)&&(o={sc:_,q:a,s:d,d:v})}}}return o?(t.l=o.q,t.s=o.s,t.d=o.d,t.turn=1,!0):!1}ground(t,e){let n=t.l.f,i;if(n.b==="bridge"&&(i=this.land.mosty.vyska(n,e.x,e.z)),i=i??this.land.y(e.x,e.z,null),i===null)return null;for(let r of t.l.x){let o=t.s-r.s;if(Math.abs(o)>26)continue;let a=-1e9;for(let l of r.G.m){let c=Math.abs((e.x-l.x)*r.G.u[0]+(e.z-l.z)*r.G.u[1]),h=l.sk||1,u=1.9/h,f=7.5/h;c<f&&(a=Math.max(a,l.y-(c<u?.012:.012+(c-u)/(f-u)*.6)))}a>i&&(i=a)}return i+.02}update(t,e,n,i){if(this.t+=n,this.crossings(),this.roads(t),this.guard(e,t,n),!this.lines.length){this.fl.clear();return}this.fill(t,!this.cars.length);let r=new Map;for(let c of this.cars){let h=c.l.id*2+(c.d>0?1:0);r.has(h)||r.set(h,[]),r.get(h).push(c)}let o={},a={};for(let c of r.values())c.sort((h,u)=>(u.s-h.s)*h.d);for(let c of r.values())for(let h=0;h<c.length;h++){let u=c[h],f=u.l,m=1e9,p=0;if(h){let v=c[h-1];m=(v.s-u.s)*u.d-(lo[v.k].l+lo[u.k].l)/2,p=v.v}for(let v of f.x)if(v.G.closed){let y=u.d*1>0?-v.G.a:v.G.b,_=(v.s-u.s)*u.d-Math.abs(y)-6.9/v.G.sk-lo[u.k].l/2;_>-3&&_<m&&(m=Math.max(0,_),p=0)}let x=f.k[0]*u.f*(u.turn>0?.45:1),g=2+u.v*1.2+u.v*(u.v-p)/4.5,d=1.7*(1-(u.v/x)**4-(m<200?(Math.max(2,g)/Math.max(.3,m))**2:0));u.v=Math.max(0,u.v+Math.max(-7,d)*n),u.turn>0&&(u.turn-=n*.6),u.s+=u.v*u.d*n,(u.s>f.len||u.s<0)&&(this.hop(u)||(u.dead=!0))}let l=[];for(let c of this.cars){if(c.dead)continue;if(this.pt(c.l,Math.max(0,Math.min(c.l.len,c.s)),o),!this.inside(o.x,o.z,1.15)){c.dead=!0;continue}let h=c.l.f.o&&c.l.k[1]<2?0:c.l.k[1]*(c.l.f.o?c.lp:1),u=o.tx*c.d,f=o.tz*c.d,m=o.x-f*h,p=o.z+u*h,x=Math.atan2(-u,-f),g=this.ground(c,o);if(g===null)continue;c.a===null&&(c.a=x,c.x=m,c.z=p,c.y=g);let d=x-c.a;for(;d>Math.PI;)d-=6.283185;for(;d<-Math.PI;)d+=6.283185;let v=1-Math.exp(-n*(2+c.v*.5));c.a+=d*v;let y=Math.hypot(m-c.x,p-c.z)>14?1:1-Math.exp(-n*7);c.x+=(m-c.x)*y+u*c.v*n*(1-y),c.z+=(p-c.z)*y+f*c.v*n*(1-y);let _=g-c.y;c.p=(c.p||0)*.9+.1*(c.v>1&&n>0?Math.max(-.15,Math.min(.15,Math.atan2(_*y,c.v*n||1))):0),c.y+=_*y,l.push(c)}this.cars=this.cars.filter(c=>!c.dead),this.fl.draw(l,Math.round(t.x/200)*200,Math.round(t.z/200)*200,i>.4,t)}};var Gy={footway:1,pedestrian:1,cycleway:1},Wy=s=>s.pe||s.c==="path"&&Gy[s.s]===1,sc=class{constructor(t,e,n){Object.assign(this,{world:t,net:e,vzhlad:n,L:[],lines:[],t:0})}reset(){this.L=[],this.lines=[],this.t=0}cesty(t){let e=this.world.land,n=[];if(!e||!e.t)return;let i=0;for(let r of e.t.v.values())if(r.z===14&&r.ok===1){for(let o of r.data.transportation||[])if(!(o.t!==2||!Wy(o)||o.b==="tunnel"||o.x1<t.x-520||o.x0>t.x+520||o.z1<t.z-520||o.z0>t.z+520))for(let a of o.r){if(!a.cs){let c=[0];for(let h=2;h<a.length;h+=2)c.push(c[c.length-1]+Math.hypot(a[h]-a[h-2],a[h+1]-a[h-1]));a.cs=c}let l=a.cs[a.cs.length-1];l<6||(i+=Math.min(l,1200),n.push({g:a,f:o,len:l,w:i}))}}this.lines=n,this.D=i,this.L=this.L.filter(r=>n.some(o=>o.g===r.l.g))}bod(t,e,n,i){let r=t.g.cs,o=t.g,a=1;for(;a<r.length-1&&r[a]<e;)a++;let l=r[a]-r[a-1]||1e-9,c=(e-r[a-1])/l,h=(o[2*a]-o[2*a-2])/l,u=(o[2*a+1]-o[2*a-1])/l;return i.x=o[2*a-2]+h*l*c-u*n,i.z=o[2*a-1]+u*l*c+h*n,i.tx=h,i.tz=u,i}vyska(t){let e=this.world.land,n=t.l.f.b==="bridge"?e.mosty.vyska(t.l.f,t.x,t.z):null;return n==null&&(n=e.y(t.x,t.z,null)),n}pridaj(t,e){let n=Math.random()*this.D,i=this.lines.find(f=>f.w>=n);if(!i)return;let r=Math.random()*i.len,o=Math.random()<.5?1:-1,a=i.f.pe?1.4:.5,l=o*(.25+Math.random()*.5)*a,c=this.bod(i,r,l,{}),h=Math.hypot(c.x-t.x,c.z-t.z);if(h>520||!e&&h<140)return;let u=1.05+Math.random()*.45;for(let f=0,m=Math.random()<.4?2:1;f<m;f++)this.L.push({...this.vzhlad(),l:i,s:r-f*.2,d:o,o:l+f*.62*(l>0?-1:1),r:u,v:1,w:1,f:Math.random()*6,a:null})}dalej(t){let e=this.bod(t.l,t.d>0?t.l.len:0,0,{}),n=null;for(let i of this.lines)if(i.g!==t.l.g)for(let r of[0,1]){let o=this.bod(i,r?i.len:0,0,{});Math.hypot(o.x-e.x,o.z-e.z)<2.5&&(!n||Math.random()<.5)&&(n=[i,r])}if(n){t.l=n[0],t.s=n[1]?t.l.len:0;let i=n[1]?-1:1;i!==t.d&&(t.o=-t.o),t.d=i}else t.d=-t.d,t.o=-t.o}update(t,e,n){if((this.t-=e)<=0){this.t=3;let i=!this.lines.length;this.cesty(t);let r=n<5.5||n>22?0:n<8||n>19.5?.45:1,o=Math.min(26,Math.round((this.D||0)/75*r));for(let a=0;a<(i?120:6)&&this.L.length<o;a++)this.pridaj(t,i)}for(let i of this.L){i.s+=i.d*i.r*e,(i.s>i.l.len||i.s<0)&&this.dalej(i),this.bod(i.l,Math.max(0,Math.min(i.l.len,i.s)),i.o,i);let r=this.vyska(i);i.skry=r===null,r!==null&&(i.y=r+.03);let o=Math.atan2(-i.tx*i.d,-i.tz*i.d);i.a===null&&(i.a=o);let a=o-i.a;for(;a>Math.PI;)a-=6.283185;for(;a<-Math.PI;)a+=6.283185;i.a+=a*Math.min(1,e*5),i.f+=e*i.r*4.9,Math.hypot(i.x-t.x,i.z-t.z)>520*1.3&&(i.koniec=1)}this.L=this.L.filter(i=>!i.koniec)}};var fu=1.25;var e0=11736347,rc=15787724;var F2=[.75,.5].map(s=>new $e({vertexColors:!0,roughness:s,metalness:.25}));var n0=650,Xy=1.3,i0=1.41,du=11.2,qy=[15251606,14460547,15779494,13209450,14921868,11039053],Yy=[2759700,4861984,7031340,11569744,1446415,10131088,8010268],Zy=[3099243,9187119,4153157,13222836,4472892,12024372,6965874,2783878,14276303,8007498,5529706,12886586],$y=[2371658,2829102,4997688,3820131,7038038],uc=s=>{let t=new Ut(s);return[t.r,t.g,t.b]},oc=qy.map(uc),ac=Yy.map(uc),cc=Zy.map(uc),lc=$y.map(uc);function jy(){let s=[],t=[],e=[],n=new V,i=new V,r=(u,f,m,p)=>{u=u.index?u.toNonIndexed():u;let x=new re().getNormalMatrix(f),g=u.attributes.position,d=u.attributes.normal;for(let v=0;v<g.count;v++)n.fromBufferAttribute(g,v).applyMatrix4(f),i.fromBufferAttribute(d,v).applyMatrix3(x).normalize(),s.push(n.x,n.y,n.z),t.push(i.x,i.y,i.z),e.push(m,p)},o=()=>new Qt,a=(u,f,m,p,x,g,d,v,y=8,_=6)=>r(new ar(1,y,_),o().makeScale(p,x,g).setPosition(u,f,m),d,v),l=(u,f,m,p,x,g,d=7)=>{let v=new V(...u),y=new V(...f),_=y.clone().sub(v),w=_.length();r(new Hn(p,m,w,d,1,!0),o().compose(v.add(y).multiplyScalar(.5),new ze().setFromUnitVectors(new V(0,1,0),_.normalize()),new V(1,1,1)),x,g)},c=(u,f,m,p,x,g,d,v)=>r(new Mn(p,x,g),o().setPosition(u,f,m),d,v);a(0,.93,0,.165,.13,.12,2,0),l([0,.9,0],[0,1.4,0],.155,.17,1,0,10),a(0,1.4,0,.205,.095,.11,1,0),l([0,1.42,0],[0,1.56,0],.052,.048,0,0,6),a(0,1.65,-.005,.08,.108,.095,0,0,10,8),a(0,1.64,-.1,.014,.02,.016,0,0,4,3),a(0,1.69,.018,.088,.088,.096,3,0),a(0,1.585,.055,.085,.14,.055,3,5);for(let u of[-1,1]){let f=u<0?1:2,m=u<0?3:4;l([u*.09,.9,0],[u*.09,.46,0],.09,.064,2,f),l([u*.09,.47,0],[u*.09,.06,.01],.064,.048,2,f),a(u*.09,.045,-.04,.048,.045,.13,4,f,6,4),a(u*.21,1.41,0,.066,.066,.066,1,m,6,4),l([u*.215,1.41,0],[u*.24,1.14,.01],.057,.047,1,m,6),l([u*.24,1.15,.01],[u*.235,.9,-.05],.047,.035,1,m,6),a(u*.235,.86,-.06,.035,.05,.037,0,m,5,4)}c(.36,.42,.16,.22,.56,.36,5,6),c(.36,.86,.3,.16,.34,.02,4,6),c(0,1.2,.2,.28,.42,.17,5,7);let h=new Ai;return h.setAttribute("position",new St(s,3)),h.setAttribute("normal",new St(t,3)),h.setAttribute("ia",new St(e,2)),h}var s0="attribute vec2 ia; attribute vec4 im; attribute vec4 iw; attribute vec3 c1,c2,c3,c0; varying vec3 vPo; vec3 kyv(vec3 p,float y,float a){ p.y-=y; float c=cos(a),s=sin(a); p=vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c); p.y+=y; return p; } vec3 otoc(vec3 p){ float c=cos(im.w),s=sin(im.w); return vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c); }",r0="vec3 q=position; { float a=sin(iw.x)*0.52*iw.y, k=ia.y; if(k==1.0) q=kyv(q,0.88,a); else if(k==2.0) q=kyv(q,0.88,-a); else if(k==3.0) q=kyv(q,1.41,-a*0.85); else if(k==4.0) q=kyv(q,1.41,mod(iw.z,4.0)>=2.0?-0.35:a*0.85); if(k==5.0&&mod(iw.z,2.0)<1.0) q=vec3(0.0,1.6,0.0); if(k==6.0&&mod(iw.z,4.0)<2.0) q=vec3(0.0,0.9,0.0); if(k==7.0&&iw.z<4.0) q=vec3(0.0,1.2,0.0); q.y+=abs(sin(iw.x))*0.025*iw.y; q*=iw.w; } vec3 transformed=otoc(q)+im.xyz;";function Jy(){let s=new Le;s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+s0).replace("#include <beginnormal_vertex>","vec3 objectNormal=otoc(normal);").replace("#include <begin_vertex>",r0+" vPo=ia.x<0.5?c0:ia.x<1.5?c1:ia.x<2.5?c2:ia.x<3.5?c3:ia.x<4.5?vec3(0.02):c2*0.5+vec3(0.02,0.015,0.012);"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPo;`).replace("#include <color_fragment>","diffuseColor.rgb=vPo;")};let t=new Yr({depthPacking:Lh});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+s0).replace("#include <begin_vertex>",r0+" vPo=vec3(0.0);")},[s,t]}function Ky(){let s=[],t=[],e=[],n=(r,o,a,l,c,h,u)=>{let f=new Mn(l,c,h).toNonIndexed(),m=new Ut(u);for(let p=0;p<f.attributes.position.count;p++)s.push(f.attributes.position.getX(p)+r,f.attributes.position.getY(p)+o,f.attributes.position.getZ(p)+a),t.push(f.attributes.normal.getX(p),f.attributes.normal.getY(p),f.attributes.normal.getZ(p)),e.push(m.r,m.g,m.b)};n(.012,1.02,0,.024,2.02,.8,2760985),n(.02,1.96,0,.03,.05,.5,16771512),n(.39,.5,.43,.76,.96,.04,e0),n(.39,1,.43,.76,.06,.045,rc),n(.39,1.92,.43,.76,.16,.04,rc);for(let r of[.06,.72])n(r,1.44,.43,.1,.84,.04,rc);n(.39,1.44,.43,.56,.82,.015,2503739);let i=new se;return i.setAttribute("position",new St(s,3)),i.setAttribute("normal",new St(t,3)),i.setAttribute("color",new St(e,3)),i}var hc=class{constructor(t,e,n,i=180){Object.assign(this,{scene:t,world:e,net:n,max:i,L:[],st:new Map,vl:new Map,t:0,tS:0});let r=this.g=jy(),[o,a]=Jy();this.A={},this.N=220;for(let[h,u]of[["im",4],["iw",4],["c0",3],["c1",3],["c2",3],["c3",3]]){let f=this.A[h]=new bn(new Float32Array(this.N*u),u);f.setUsage(Qf),r.setAttribute(h,f)}r.instanceCount=0;let l=this.o=new qt(r,o);l.customDepthMaterial=a,l.frustumCulled=!1,l.castShadow=!0,l.receiveShadow=!0,t.add(l);let c=this.dv=new Rn(Ky(),new Le({vertexColors:!0}),160);c.count=0,c.frustumCulled=!1,c.castShadow=!0,t.add(c),this.gen=-1,this.chodci=new sc(e,n,()=>this.vzhlad())}reset(){this.chodci.reset(),this.L=[],this.st.clear(),this.vl.clear(),this.g.instanceCount=0,this.dv.count=0}zap(t){this.on=t,this.o.visible=this.dv.visible=t,t||this.reset()}os(t){if(t.os)return t.os;let e=0,n=t.rows.map((i,r)=>{let o=(i[0]+i[2])/2,a=(i[1]+i[3])/2,l=Math.hypot(i[2]-i[0],i[3]-i[1])||1;if(r){let c=t.rows[r-1];e+=Math.hypot(o-(c[0]+c[2])/2,a-(c[1]+c[3])/2)}return{x:o,z:a,y:i[4]+.38,W:l,ax:(i[2]-i[0])/l,az:(i[3]-i[1])/l,s:e}});return t.os={O:n,L:e,W:n.reduce((i,r)=>i+r.W,0)/n.length}}miesto(t,e,n,i={}){let{O:r}=this.os(t),o=1;for(;o<r.length-1&&r[o].s<e;)o++;let a=r[o-1],l=r[o],c=(e-a.s)/(l.s-a.s||1),h=u=>a[u]+(l[u]-a[u])*c;return i.x=h("x")+h("ax")*n,i.z=h("z")+h("az")*n,i.y=h("y"),i}naPerone(t,e,n,i=.6){let{O:r}=this.os(t),o=null,a=1e9;for(let l=1;l<r.length;l++){let c=r[l-1],h=r[l],u=h.x-c.x,f=h.z-c.z,m=u*u+f*f||1,p=((e-c.x)*u+(n-c.z)*f)/m;if(p<-.05||p>1.05)continue;let x=c.x+u*p,g=c.z+f*p,d=Math.hypot(x-e,g-n);if(d<a){a=d;let v=c.W+(h.W-c.W)*p;d<v/2+i?o=[c.s+(h.s-c.s)*p,(e-x)*c.ax+(n-g)*c.az,v]:o=null}}return o}vzhlad(){let t=Math.random;return{fl:(t()<.5?1:0)+(t()<.18?4:0),m:.93+t()*.13,c0:oc[t()*oc.length|0],c1:cc[t()*cc.length|0],c2:lc[t()*lc.length|0],c3:ac[t()*ac.length|0]}}novy(t,e,n,i){let r=Math.random,o={p:t,u:e,o:n,stav:i,x:0,y:0,z:0,a:r()*6.28,v:0,f:r()*6,fl:(r()<.5?1:0)+(r()<.22?2:0)+(r()<.3?4:0),m:.93+r()*.13,r:Xy*(.85+r()*.35),t:r()*9,k:0,c0:oc[r()*oc.length|0],c1:cc[r()*cc.length|0],c2:lc[r()*lc.length|0],c3:ac[r()*ac.length|0]};return this.L.push(o),this.miesto(t,e,n,o),o}cakaj(t){let{L:e,W:n}=this.os(t),i=Math.max(.15,n/2-.85),r=Math.random,o=(.45+r()*.55)*i*(r()<.5?-1:1),a=e*(.5+(r()+r()-1)*.42);return[Math.max(1.5,Math.min(e-1.5,a)),o]}stanice(t,e){let n=new Map;for(let o of this.world.platforms){let a=o.rows[o.rows.length>>1];o.rows.length<2||Math.hypot(a[0]-t.x,a[1]-t.z)>n0||this.os(o).W<1.2||this.os(o).L<12||(n.has(o.st)||n.set(o.st,[]),n.get(o.st).push(o))}let i=new Set([...n.values()].flat());this.L=this.L.filter(o=>i.has(o.p));let r=e<4.5||e>23?.2:e<6||e>20.5?.5:e>6.4&&e<8.5||e>14&&e<17.5?1.25:.85;for(let[o,a]of n){let l=this.net.stations[o],c=Se(Math.round(l.lon/1e3),Math.round(l.lat/1e3)),h=Math.min(this.max*.55,Math.round((l.halt?6+c%9:10+a.length*6+c%14)*r)),u=!this.st.has(o),f=this.L.filter(m=>m.p.st===o&&(m.stav==="stoji"||m.stav==="prichod")).length;this.st.set(o,1);for(let m=f;m<(u?h:Math.min(h,f+2))&&this.L.length<this.max;m++){let p=a[Math.random()*a.length|0],[x,g]=this.cakaj(p);if(u)this.novy(p,x,g,"stoji");else{let d=this.os(p).L,v=this.novy(p,x<d/2?.3:d-.3,g*.6,"prichod");v.cu=x,v.co=g}}}for(let o of this.st.keys())n.has(o)||this.st.delete(o)}kBudove(t,e,n){let i=this.net.stations[t],r=this.world.buildings.filter(o=>o.st===t).sort((o,a)=>a.r-o.r)[0];return r?Math.hypot(r.c[0]-e,r.c[1]-n):Math.hypot(i.x-e,i.z-n)}dvere(t){let e=[],n=new V;for(let i of t.voz)if(!i.t.m.nakl){i.G.updateMatrixWorld(!0);for(let r of[-1,1])for(let o of[-1,1]){n.set(r*(i0+.75),0,o*du).applyMatrix4(i.G.matrixWorld);for(let a of this.world.platforms){let l=a.rows[a.rows.length>>1];if(Math.abs(l[0]-n.x)+Math.abs(l[1]-n.z)>this.os(a).L+60)continue;let c=this.naPerone(a,n.x,n.z,.9);if(!c||Math.abs(this.miesto(a,c[0],0).y-i.G.position.y)>1.2)continue;let h=Math.sign(c[1])||1,u=Math.max(0,c[2]/2-.45);e.push({w:i,s:r,e:o,p:a,u:c[0],o:Math.abs(c[1])>u?h*u:c[1],sg:h,rad:[],volne:0,von:0,tv:0,vsetci:0});break}}}return e}prah(t,e,n){let i=this._v||(this._v=new V),r=this.miesto(t.p,t.u,t.o,this._q||(this._q={}));i.set(t.s*.85,fu,t.e*du).applyMatrix4(t.w.G.matrixWorld),n.x=r.x+(i.x-r.x)*e,n.z=r.z+(i.z-r.z)*e,n.y=r.y+(i.y-r.y)*Math.min(1,Math.max(0,e*1.5-.15))}vlaky(t,e,n){let i=new Set;for(let{id:r,v:o,V:a}of t){if(!a.voz.length||!a.osob&&a.osob!==void 0&&!a.voz.some(m=>!m.t.m.nakl))continue;let l=a.voz[a.voz.length>>1].G.position;if(Math.hypot(l.x-e.x,l.z-e.z)>n0+200)continue;if(o===void 0){let m=a.lp;o=m&&n>0?Math.hypot(l.x-m[0],l.z-m[1])/n:9,a.lp=[l.x,l.z],a.lv=o=(a.lv??o)*.85+o*.15}i.add(r);let c=this.vl.get(r);if(!(Math.abs(o)<.12)){c&&this.odchod(r,c);continue}if(c||this.vl.set(r,c={t:this.t,V:a,D:null}),c.D||this.t-c.t<1.2||(c.D=this.dvere(a),!c.D.length))continue;{let m=g=>{let d=new Set(c.D.filter(v=>v.s===g).map(v=>v.p));return d.size?this.L.filter(v=>d.has(v.p)).length+[...d].reduce((v,y)=>Math.max(v,this.os(y).W),0):-1},p=g=>{let d=c.D.find(y=>y.s===g);if(!d)return-1e6;let v=this.miesto(d.p,d.u,d.o,{});return m(g)-this.kBudove(d.p.st,v.x,v.z)*25},x=p(1)>=p(-1)?1:-1;c.D=c.D.filter(g=>g.s===x)}let u=new Set(c.D.map(m=>m.p)),f=this.net.stations[c.D[0].p.st].halt;for(let m of c.D)m.von=Math.random()<(f?.3:.6)?1+(Math.random()*(f?2:3.6)|0):0;for(let m of this.L)if(u.has(m.p)&&(m.stav==="stoji"||m.stav==="prichod")&&Math.random()<.88){let p=null,x=1e9;for(let g of c.D)if(g.p===m.p){let d=Math.abs(g.u-m.u)+g.rad.length*5;d<x&&(x=d,p=g)}p&&x<160&&(m.stav="kdveram",m.d=p,m.c=Math.random()*2.5,p.rad.push(m))}}for(let[r,o]of this.vl)i.has(r)||this.odchod(r,o)}hotovo(t){let e=this.vl.get(t);return!!e&&!!e.D&&!e.D.some(n=>n.von||n.rad.some(i=>Math.abs(i.u-n.u)<40))&&!this.L.some(n=>n.d&&e.D.includes(n.d)&&(n.stav==="dnu"||n.stav==="vystup"))}zatvor(t){let e=this.vl.get(t);e&&(this.odchod(t,e),e.D=[],this.vl.set(t,e))}odchod(t,e){this.vl.delete(t);for(let n of e.D||[])for(let i of n.rad)(i.stav==="kdveram"||i.stav==="rad")&&(i.stav="prichod",i.d=null,[i.cu,i.co]=this.cakaj(i.p));for(let n of this.L)(n.stav==="dnu"||n.stav==="vystup")&&(e.D||[]).includes(n.d)&&(n.k>.35?n.rip=1:(n.stav="prichod",n.d=null,[n.cu,n.co]=this.cakaj(n.p)))}chod(t,e,n,i){let r=e-t.u,o=this.os(t.p).W,a=Math.max(.1,o/2-.75),l=Math.abs(r)>2.2&&o>2.2?(n||t.o||1)>0?a:-a:n,c=l-t.o,h=Math.hypot(r,c);if(Math.abs(r)<.12&&Math.abs(n-t.o)<.12)return t.v=0,!0;let u=Math.min(t.r*i,h),f=h>.001?1/h:0,m=r*f,p=c*f;Math.abs(r)>2.2&&(p=Math.max(-.5,Math.min(.5,c)),m=Math.sign(r)*Math.sqrt(1-p*p));let x=t.x,g=t.z;return t.u+=m*u,t.o+=p*u,this.miesto(t.p,t.u,t.o,t),u>1e-5&&this.natoc(t,Math.atan2(-(t.x-x),-(t.z-g)),i*7),t.v=t.r,!1}natoc(t,e,n){let i=e-t.a;for(;i>Math.PI;)i-=6.283185;for(;i<-Math.PI;)i+=6.283185;t.a+=i*Math.min(1,n)}update(t,e,n,i=12){if(this.on!==!1){n=Math.min(n,.1),this.t+=n,this.gen!==this.net.gen&&(this.gen=this.net.gen,this.reset()),(this.tS-=n)<=0&&(this.tS=4,this.stanice(t,i)),this.vlaky(e||[],t,n);for(let r of this.vl.values())for(let o of r.D||[])if(r.L||(o.tv+=n),o.von&&this.t>o.volne&&this.L.length<this.N-5){o.von--,o.volne=this.t+1.3+Math.random()*.8;let a=this.novy(o.p,o.u,o.o,"vystup");a.d=o,a.k=1,this.prah(o,1,a)}for(let r of this.L){let o=r.x,a=r.z;if(r.v=0,r.stav==="stoji"){if((r.t-=n)<0)if(r.t=4+Math.random()*14,Math.random()<.3){let l=this.os(r.p).L;r.stav="prichod",r.cu=Math.max(1.5,Math.min(l-1.5,r.u+(Math.random()-.5)*12)),r.co=r.o}else r.ca=r.a+(Math.random()-.5)*2.4;r.ca!==void 0&&this.natoc(r,r.ca,n*2)}else if(r.stav==="prichod")this.chod(r,r.cu,r.co,n)&&(r.stav="stoji",r.t=3+Math.random()*10);else if(r.stav==="kdveram"||r.stav==="rad")if(r.c>0)r.c-=n;else{let l=r.d,c=l.rad.indexOf(r),h=.55+c*.62,u=(c%2?1:-1)*(c?.55:l.von?.8:0),f=this.os(r.p).W/2-.3,m=l.o-l.sg*h;this.chod(r,l.u+u,Math.max(-f,Math.min(f,m)),n)&&(r.stav="rad",this.prah(l,1,this._w||(this._w={})),this.natoc(r,Math.atan2(-(this._w.x-r.x),-(this._w.z-r.z)),n*5),c===0&&!l.von&&this.t>l.volne&&(r.stav="dnu",r.k=0,l.rad.shift(),l.volne=this.t+1.5,r.sx=r.x,r.sz=r.z))}else if(r.stav==="dnu"||r.stav==="vystup"){let l=r.stav==="dnu"?1:-1;if(r.k+=l*n*.62,r.rip&&(r.k=2),this.prah(r.d,Math.max(0,Math.min(1,r.k)),r),l>0&&r.k<.3){let c=1-r.k/.3;r.x+=(r.sx-r.x)*c,r.z+=(r.sz-r.z)*c}if(Math.hypot(r.x-o,r.z-a)>1e-4&&this.natoc(r,Math.atan2(-(r.x-o),-(r.z-a)),n*9),r.v=1,r.k>=1&&l>0&&(r.koniec=1),r.k<=0&&l<0){let{L:c}=this.os(r.p),h=this.net.stations[r.p.st],u=this.miesto(r.p,0,0,{}),f=this.miesto(r.p,c,0,{});r.stav="prec",r.u=r.d.u,r.o=r.d.o,r.cu=Math.hypot(u.x-h.x,u.z-h.z)<Math.hypot(f.x-h.x,f.z-h.z)?.2:c-.2,r.co=(Math.random()-.5)*this.os(r.p).W*.5,r.d=null}}else r.stav==="prec"&&this.chod(r,r.cu,r.co,n)&&(r.koniec=1);r.w=(r.w||0)+((r.v>0?1:0)-(r.w||0))*Math.min(1,n*8),r.f+=n*r.v*4.9}this.L=this.L.filter(r=>!r.koniec),this.chodci.update(t,n,i),this.kresli(t)}}kresli(t){let e=Math.round(t.x/200)*200,n=Math.round(t.z/200)*200,{im:i,iw:r,c0:o,c1:a,c2:l,c3:c}=this.A,h=0;for(let p of this.chodci.L.length?this.L.concat(this.chodci.L):this.L){if(h>=this.N)break;p.skry||(i.setXYZW(h,p.x-e,p.y,p.z-n,p.a),r.setXYZW(h,p.f,p.w||0,p.fl,p.m),o.setXYZ(h,...p.c0),a.setXYZ(h,...p.c1),l.setXYZ(h,...p.c2),c.setXYZ(h,...p.c3),h++)}this.g.instanceCount=h;for(let p of Object.values(this.A))p.needsUpdate=!0;this.o.position.set(e,0,n),this.o.visible=h>0&&this.on!==!1;let u=this._m||(this._m=new Qt),f=this._k||(this._k=new Qt),m=0;for(let p of this.vl.values())for(let x of p.D||[]){if(m>=160)break;let g=Math.min(1,x.tv*2.2);f.makeRotationY(x.s>0?0:Math.PI).scale(new V(Math.max(.05,g),1,1)).setPosition(x.s*i0,fu-.06,x.e*du),this.dv.setMatrixAt(m++,u.multiplyMatrices(x.w.G.matrixWorld,f))}this.dv.count=m,this.dv.instanceMatrix.needsUpdate=!0}};var an=window.MYTN_CONFIG||{},ke=!!an.spravca,o0=an.mapa||{},mn=document.getElementById("mytn-editor"),ri={get(s,t){try{let e=JSON.parse(localStorage.getItem("mytned_"+s));return e===null?t:e}catch{return t}},set(s,t){try{localStorage.setItem("mytned_"+s,JSON.stringify(t))}catch{}}},Fe=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),pu=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),rs=(s,t=1)=>s.toFixed(t).replace(".",","),uo=(s,t,e,n)=>s+" "+(s===1?t:s>1&&s<5?e:n);async function fo(s,t){let e=await fetch(an.api+(s?"/"+s:""),t?{method:"POST",headers:{"Content-Type":"application/json","X-WP-Nonce":an.nonce},body:JSON.stringify(t)}:{headers:{"X-WP-Nonce":an.nonce},cache:"no-store"}),n=await e.json().catch(()=>({}));if(!e.ok){let i=new Error(e.status===403?"Prihl\xE1senie vypr\u0161alo. Obnov str\xE1nku a prihl\xE1s sa.":n.message||"Server neodpoved\xE1 ("+e.status+").");throw i.kod=e.status,i}return n}var fc=[["osm","Mapa OSM",null],["kolaje","Ko\u013Eaje a priecestia",["kolaj","priecestie","most","cmost","tunel","zarazadlo"]],["trakcia","Trak\u010Dn\xE9 vedenie",["stoziar"]],["navestidla","N\xE1vestidl\xE1 a zna\u010Dky",["navestidlo","znacka"]],["stanice","Stanice a stavby",["stanica","nastupiste","lavicka","lampast","tabula","pristresok","strecha","zastavka","stlp","kontajner","auto","stavba"]],["domy","Domy a lampy",["dom","lampa"]],["cesty","Cesty",null],["stromy","Stromy a tr\xE1va",["strom","balik"]],["premavka","Aut\xE1 a prem\xE1vka",null],["ludia","Cestuj\xFAci a chodci",null],["upravy","Moje \xFApravy",null]].filter(s=>ke||s[0]!=="upravy"),gu={km:"Kilometrovn\xEDk",v:"R\xFDchlostn\xEDk",w:"Predzves\u0165 r\xFDchlosti",k:"V\xFDstra\u017En\xFD kol\xEDk",z:"Tabu\u013Eka pred zast\xE1vkou",s:"Sklonovn\xEDk"},dc={m:"Hlavn\xE9 n\xE1vestidlo",d:"Predzves\u0165",s:"Zria\u010Fovacie n\xE1vestidlo"},xu=["Smrek","Smrek vysok\xFD","Listnat\xFD strom","Listnat\xFD strom \u0161irok\xFD","Ker","Borovica","Breza","Smrek \u0161t\xEDhly","Topo\u013E","Dub alebo buk","V\u0155ba","Ag\xE1t","Smrekovec","Kosodrevina","Jed\u013Ea","Ovocn\xFD strom"],Qy=[["Stanica a n\xE1stupi\u0161tia",["stanica","nastupiste","lavicka","lampast","tabula","pristresok","strecha","zastavka","stlp","kontajner","auto"]],["Tra\u0165",["stoziar","priecestie","most","cmost","tunel","zarazadlo"]],["N\xE1vestidl\xE1",Object.keys(dc).map(s=>"navestidlo:"+s)],["Zna\u010Dky pri trati",Object.keys(gu).map(s=>"znacka:"+s)],["Obec a krajina",["stavba","dom","lampa","balik"]],["Stromy a kry",xu.map((s,t)=>"strom:"+t)]],t_=s=>s.d==="strom"?"strom:"+s.druh:s.d==="znacka"?"znacka:"+s.zt:s.d==="navestidlo"?"navestidlo:"+s.kind:s.d,e_=s=>{let[t,e]=s.split(":");return t==="strom"&&e!==void 0?xu[e]||ui.strom:t==="znacka"&&e!==void 0?gu[e]||ui.znacka:t==="navestidlo"&&e!==void 0?dc[e]||ui.navestidlo:ui[t]},a0=s=>s?new Date(s*1e3).toLocaleString("sk-SK",{day:"numeric",month:"numeric",year:"numeric",hour:"2-digit",minute:"2-digit"}):"",mu=s=>s<950?Math.round(s/10)*10+" m":rs(s/1e3)+" km";mn.innerHTML='<div class="e-load"><b>Map editor</b><span>Na\u010D\xEDtavam mapu\u2026</span></div>';Promise.all([fetch(an.track+"index.json"+(an.trackVer||"")).then(s=>{if(!s.ok)throw new Error("ko\u013Eaje sa nena\u010D\xEDtali ("+s.status+")");return s.json()}),ke?fo(""):{stv:{}}]).then(([s,t])=>n_(s,t)).catch(s=>{mn.innerHTML='<div class="e-load"><b>Map editor</b><span>Editor sa nepodarilo spusti\u0165: '+Fe(s.message)+"</span></div>"});function n_(s,t){mn.innerHTML=`<canvas class="e-cv"></canvas>
  <header class="e-top"><b>${ke?"Map editor":"Mapa krajiny"}</b><div class="e-hl"><input type="search" placeholder="Stanica, stavba alebo s\xFAradnice" aria-label="H\u013Eada\u0165 stanicu" autocomplete="off"><div class="e-na" hidden></div></div>
    <span class="e-stav" role="status"></span>${ke?'<button data-a="spat" title="Krok sp\xE4\u0165 (Ctrl+Z)">Sp\xE4\u0165</button><button data-a="znova" title="Znova (Ctrl+Y)">Znova</button><button data-a="historia">Hist\xF3ria</button>':""}<button data-a="pomoc" title="F1">Pomoc</button>${ke?'<button class="hl" data-a="zverejni">Zverejni\u0165</button>':`<a class="e-hra hl" href="${Fe(an.hraUrl)}">Do hry</a>`}</header>
  <aside class="e-vr"><h2>Vrstvy</h2><ul></ul><label class="e-op">Krytie mapy OSM<input type="range" min="10" max="100" step="5"></label><h2>Poh\u013Ead</h2><div class="e-po"><button data-a="zhora" title="T">Zhora</button><button data-a="sever" title="N">Na sever</button></div><label class="e-op">Hodina <output></output><input type="range" min="0" max="23.5" step="0.5" data-h></label></aside>
  <aside class="e-ob" aria-label="Zoznam stan\xEDc a objektov"></aside><div class="e-dole"><span data-k="pol"></span><span>\xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">prispievatelia OpenStreetMap</a>, Mapterhorn</span></div><div class="e-toast" role="status"></div><dialog class="e-dlg"></dialog>`;let e=D=>mn.querySelector(D),n=e(".e-cv"),i=e(".e-ob"),r=e(".e-dlg"),o=0,a=(D,B)=>{let G=e(".e-toast");G.textContent=D,G.className="e-toast on"+(B?" zle":""),clearTimeout(o),o=setTimeout(()=>{G.className="e-toast"},B?7e3:3500)},l;try{l=new la({canvas:n,antialias:!0,powerPreference:"high-performance"})}catch{mn.innerHTML='<div class="e-load"><b>Map editor</b><span>Prehliada\u010D nem\xE1 zapnut\xFA 3D grafiku (WebGL).</span></div>';return}l.toneMapping=Eh,l.toneMappingExposure=.92,l.shadowMap.enabled=!0,l.shadowMap.type=bh;let c=new $i,h=new _n(50,1,.5,6e4),u=new Ji(s,an.track,an.trackVer),f=new Pa(l,c),m=new Ya(c,u),p=new tc(c,u,m,Rd()),x=p.trees=new Ba(l,c),g=new Oa(c,u,m.blocked.bind(m),p),d=new nc(c,u,p),v=new ic(c,u,m,p,{bell(){}}),y=new hc(c,m,u),_={front:{e:-1},rear:{e:-1},v:0,path:[],ext:[],veh:[]},w=m.up=p.up=ke?new eo(u):new eo(u,o0.stv,o0.url);m.vrstvy=p.vrstvy=!0,p.full=!0,p.dens=1.25,p.range=1300,m.range=1500,x.nearR=160,g.set(6,2),f.shadow(4096,110),f.tiene=!0,f.den=172,Sd("leto"),x.rok("leto"),g.rok();for(let D of x.types)D.leafM.layers.set(Cn.stromy),D.trunkM.layers.set(Cn.stromy);let M=Object.assign(Object.fromEntries(fc.map(([D])=>[D,{on:D!=="osm",zam:!1}])),ri.get("vrstvy",{})),T=ri.get("hodina",12),E=ri.get("osm",85),S=()=>{f.setHour(T),m.setNight(f.night),e(".e-vr output").textContent=Math.floor(T)+":"+(T%1?"30":"00")},b=new Map,C=(D,B,G)=>{let tt=D+"/"+B+"/"+G,ot=b.get(tt);return ot||(ot=new Promise(ct=>{let st=new Image;st.crossOrigin="anonymous",st.referrerPolicy="strict-origin-when-cross-origin",st.onload=()=>ct(st),st.onerror=()=>{ct(null),b.delete(tt)},st.src=`https://tile.openstreetmap.org/${tt}.png`}),b.set(tt,ot),b.size>500&&b.delete(b.keys().next().value)),ot},z=D=>(u.raw.lon+D/u.raw.kx+180)/360,P=D=>(1-Math.asinh(Math.tan((u.raw.lat-D/u.raw.ky)*Math.PI/180))/Math.PI)/2;p.osm=(D,B,G)=>{let ot=G?256:512,ct=document.createElement("canvas");ct.width=ct.height=ot;let st=new We(ct);if(st.colorSpace=be,st.anisotropy=8,!M.osm.on)return st.prazdna=!0,st;let bt=ct.getContext("2d"),kt=G?17:18,Jt=2**kt,oe=z(D*200)*Jt,Oe=z(D*200+200)*Jt,qe=P(B*200)*Jt,Ke=P(B*200+200)*Jt;for(let hn=Math.floor(oe);hn<=Math.floor(Oe);hn++)for(let di=Math.floor(qe);di<=Math.floor(Ke);di++)C(kt,hn,di).then(Mu=>{if(!Mu)return;let bu=ot/(Oe-oe),Su=ot/(Ke-qe);bt.drawImage(Mu,(hn-oe)*bu,(di-qe)*Su,bu+.5,Su+.5),st.needsUpdate=!0});return st};let R=()=>{p.reset(),x.last=null},U=()=>{h.layers.enableAll(),y.on!==M.ludia.on&&y.zap(M.ludia.on),M.premavka.on||v.reset();for(let[D]of fc)Cn[D]&&!M[D].on&&h.layers.disable(Cn[D]);p.osmKrytie(M.osm.on?E/100:0)},I=()=>{e(".e-vr ul").innerHTML=fc.map(([D,B,G])=>`<li><label><input type="checkbox" data-v="${D}" ${M[D].on?"checked":""}>${B}</label>${G?`<button data-z="${D}" aria-pressed="${M[D].zam}" title="Zamknut\xE1 vrstva sa ned\xE1 vybra\u0165">${M[D].zam?"Zamknut\xE9":"Zamkn\xFA\u0165"}</button>`:""}</li>`).join(""),e(".e-op").hidden=!M.osm.on};e(".e-vr").addEventListener("change",D=>{let B=D.target.dataset.v;B&&(M[B].on=D.target.checked,ri.set("vrstvy",M),p.bezCiest=!M.cesty.on,(B==="osm"||B==="cesty")&&R(),U(),I(),Wt&&!L(Wt.d)&&_t(null))}),e(".e-vr").addEventListener("input",D=>{D.target.type==="range"&&("h"in D.target.dataset?(T=+D.target.value,ri.set("hodina",T),S()):(E=+D.target.value,ri.set("osm",E),U()))}),e(".e-vr ul").addEventListener("click",D=>{let B=D.target.closest("[data-z]");if(!B)return;let G=M[B.dataset.z];G.zam=!G.zam,ri.set("vrstvy",M),I(),Wt&&!L(Wt.d)&&_t(null)});let L=D=>{let B=fc.find(G=>G[2]&&G[2].includes(D));return!!B&&M[B[0]].on&&!M[B[0]].zam},A=new V,F={d:260,yaw:.5,pitch:.75},W=!1,X=0,K=(D,B)=>{let G=p.at(D,B);return G?G[0]:u.yNear(D,B,400)??A.y};function et(){let D=K(A.x,A.z);A.y+=(D-A.y)*.2;let B=Math.cos(F.pitch),G=h.position;G.set(A.x+Math.sin(F.yaw)*B*F.d,A.y+Math.sin(F.pitch)*F.d,A.z+Math.cos(F.yaw)*B*F.d);let tt=K(G.x,G.z)+1.6;G.y<tt&&(G.y=tt),h.near=Math.max(.3,F.d/400),h.updateProjectionMatrix(),h.lookAt(A),h.updateMatrixWorld()}let H=(D,B)=>p.add(m.add(D,B));async function Q(D,B,G){let tt=++X,ot=null,ct=1e9;for(let st of u.stations){let bt=Math.hypot((st.lon/1e7-D)*73,(st.lat/1e7-B)*111);bt<ct&&(ct=bt,ot=st)}if(_t(null),G&&(F.d=G),!u.raw||Math.hypot(u.X(D*1e7),u.Z(B*1e7))>3e4){W=!1,mn.classList.add("cakaj"),u.setOrigin(ot),m.reset(),g.clear(),d.reset(),v.reset(),y.reset();let st=!0,bt=u.X(D*1e7),kt=u.Z(B*1e7),Jt=(oe,Oe)=>{st&&(st=!1,p.origin(u.raw)),H(oe,Oe)};if(await Promise.race([vt(bt,kt,4500),new Promise(oe=>setTimeout(oe,3e3))]),await Promise.all([u.load(bt,kt,4500,Jt),Promise.race([d.near(an.okolia||{},bt,kt,9e3),new Promise(oe=>setTimeout(oe,3e3))])]),tt!==X)return;if(mn.classList.remove("cakaj"),st){a("Ko\u013Eaje v okol\xED sa nena\u010D\xEDtali, sk\xFAs to znova.",!0);return}Z.x=bt,Z.z=kt,W=!0,De.clear(),O()}A.set(u.X(D*1e7),0,u.Z(B*1e7)),A.y=K(A.x,A.z),x.last=null}let Z={x:1e9,z:0},$=new Ea,ht=new Rt,pt=(D,B,G,tt=14)=>Array.from({length:tt},(ot,ct)=>[D+Math.cos(ct/tt*6.2832)*G,B+Math.sin(ct/tt*6.2832)*G]);function mt(D,B){let G=D.origin.x,tt=D.origin.z,ot=Math.hypot(D.direction.x,D.direction.z)||1e-6,ct=D.direction.x/ot,st=D.direction.z/ot;return Mt((kt,Jt,oe)=>{let Oe=(kt-G)*ct+(Jt-tt)*st;return Oe>-oe&&Oe<B*ot+oe&&Math.abs((kt-G)*st-(Jt-tt)*ct)<oe},L)}function Mt(D,B){let G=[];for(let tt of m.loaded.values())for(let ot of tt.userData.ed||[])B(ot.d)&&D(ot.x,ot.z,ot.r+.6)&&G.push(ot);if(B("nastupiste"))for(let tt of m.platforms)for(let ot=1;ot<tt.rows.length;ot++){let ct=tt.rows[ot-1],st=tt.rows[ot],bt=(ct[0]+ct[2]+st[0]+st[2])/4,kt=(ct[1]+ct[3]+st[1]+st[3])/4,Jt=Math.hypot(ct[0]-bt,ct[1]-kt)+1;D(bt,kt,Jt)&&G.push({d:"nastupiste",x:bt,z:kt,y:ct[4]-.6,r:Jt,h:1.1,pts:[[ct[0],ct[1]],[st[0],st[1]],[st[2],st[3]],[ct[2],ct[3]]],st:tt.st,pl:tt})}if(B("priecestie"))for(let tt of m.crossings)D(tt.x,tt.z,5)&&G.push({d:"priecestie",x:tt.x,z:tt.z,y:tt.y-.6,r:4,h:.9});for(let tt of d.d.values())for(let ot of tt.G?tt.ed||[]:[])B(ot.d)&&D(ot.x,ot.z,ot.r)&&G.push(ot);for(let tt of p.ch.values()){let ot=(tt.cx+.5)*200,ct=(tt.cz+.5)*200;if(D(ot,ct,150)){if(B("dom"))for(let st of tt.hs){let bt=Math.hypot(st.x1-st.x0,st.z1-st.z0)/2;if(!(st.ax===void 0||!D((st.x0+st.x1)/2,(st.z0+st.z1)/2,bt))){if(!st.ed){let kt=p.y(st.ax,st.az),Jt=[];for(let oe=0;oe<st.n;oe++)Jt.push([st.g[2*oe],st.g[2*oe+1]]);st.ed={d:"dom",x:st.ax,z:st.az,y:kt-.5,r:bt,h:Math.max(3,st.top-kt+.5),pts:Jt}}G.push(st.ed)}}if(B("lampa"))for(let st of tt.lp||[])D(st[0],st[2],.8)&&G.push({d:"lampa",x:st[0],z:st[2],y:st[1],r:.5,h:6.4});if(B("cmost"))for(let st of tt.mo||[]){let bt=st.B.length>>1,kt=st.B[bt],Jt=Math.min(40,st.L/2);D(kt[0],kt[1],Jt)&&G.push({d:"cmost",x:kt[0],z:kt[1],y:st.Y[st.na+bt]-1.5,r:Math.max(4,Math.min(Jt,12)),h:2.8,dl:st.L})}if(B("balik"))for(let st of tt.bal||[])D(st[0],st[2],1)&&G.push({d:"balik",x:st[0],z:st[2],y:st[1]-.1,r:.9,h:1.6});if(B("strom"))for(let st of tt.trees||[]){let bt=x.types[st[3]],kt=Math.max(.5,bt.W*st[4]*.32);D(st[0],st[2],kt)&&G.push({d:"strom",x:st[0],z:st[2],y:st[1],r:kt,h:bt.H*st[4],druh:st[3]})}}}return G}function Dt(D,B,G){let tt=new Set;return Mt((ot,ct)=>Math.hypot(ot-D,ct-B)<G,ot=>ot!=="kolaj").filter(ot=>!ot.pl||!tt.has(ot.pl)&&tt.add(ot.pl)).map(ot=>({q:ot,m:Math.hypot(ot.x-D,ot.z-B)})).sort((ot,ct)=>ot.m-ct.m)}function jt(D){let B=.5,G=new V,tt=0;for(let ot=0;ot<900&&B<6e3;ot++){D.at(B,G);let ct=p.at(G.x,G.z),st=G.y-(ct?ct[0]:A.y);if(st<=0){let bt=tt,kt=B;for(let Jt=0;Jt<12;Jt++){let oe=(bt+kt)/2;D.at(oe,G),G.y-(p.at(G.x,G.z)?.[0]??A.y)>0?bt=oe:kt=oe}return D.at(kt,G),G.t=kt,G}tt=B,B+=Math.max(.4,st*.45)}return null}function Y(D){let B=n.getBoundingClientRect();return ht.set((D.clientX-B.left)/B.width*2-1,1-(D.clientY-B.top)/B.height*2),$.setFromCamera(ht,h),$.ray}function ce(D){let B=Y(D),G=jt(B),tt=G?G.t+1.5:1500,ot=new V,ct=null,st=tt;for(let bt of mt(B,tt)){let kt=(bt.x-B.origin.x)*B.direction.x+(bt.z-B.origin.z)*B.direction.z,Jt=B.direction.x**2+B.direction.z**2,oe=0,Oe=st;if(Jt>1e-5){let hn=bt.r/Math.sqrt(Jt)+.5;oe=Math.max(0,kt/Jt-hn),Oe=Math.min(st,kt/Jt+hn)}let qe=(bt.y-B.origin.y)/B.direction.y,Ke=(bt.y+bt.h-B.origin.y)/B.direction.y;Number.isFinite(qe)&&Number.isFinite(Ke)&&(oe=Math.max(oe,Math.min(qe,Ke)),Oe=Math.min(Oe,Math.max(qe,Ke)));for(let hn=oe;hn<=Oe;hn+=.2)if(B.at(hn,ot),bt.pts?_r(bt.pts,ot.x,ot.z):Math.hypot(ot.x-bt.x,ot.z-bt.z)<bt.r){ct=bt,st=hn;break}}if(!ct&&G&&L("kolaj")){let bt=null,kt=1.7;for(let Jt of u.around(G.x,G.z,4)){let oe=Ji.segDist(Jt,G.x,G.z);oe<kt&&(kt=oe,bt=Jt)}if(bt){let Jt=u.edges[bt[0]],oe=Math.hypot(bt[4]-bt[2],bt[5]-bt[3])||1,Oe=((G.x-bt[2])*(bt[4]-bt[2])+(G.z-bt[3])*(bt[5]-bt[3]))/oe,qe=Jt.s[bt[1]-1]+Math.max(0,Math.min(oe,Oe)),Ke=u.at(bt[0],qe);ct={d:"kolaj",x:Ke.x,z:Ke.z,y:u.y(bt[0],qe)-.4,r:1.6,h:.5,e:bt[0],s:qe}}}return ct}let Gt=(D,B)=>{let G=new ji(new se,new Ti({color:D,depthTest:!1,transparent:!0,fog:!1}));return G.renderOrder=B,G.frustumCulled=!1,c.add(G),G},Yt=Gt(16752704,20),Ht=Gt(16777215,19),fe=Gt(16734792,18);fe.layers.set(Cn.upravy),fe.visible=ke;function Xt(D,B){let G=[];if(B){let ot=B.pts||pt(B.x,B.z,B.r),ct=B.h;ot.forEach((st,bt)=>{let kt=ot[(bt+1)%ot.length];G.push(st[0],B.y,st[1],kt[0],B.y,kt[1],st[0],B.y+ct,st[1],kt[0],B.y+ct,kt[1]),(B.pts||bt%4===0)&&G.push(st[0],B.y,st[1],st[0],B.y+ct,st[1])})}let tt=D.geometry;D.geometry=new se().setAttribute("position",new St(G,3)),tt.dispose(),D.visible=!!B}function O(){let D=[];for(let G of w.U.values()){let tt=u.X(G.p[0]),ot=u.Z(G.p[1]);if(Math.hypot(tt-A.x,ot-A.z)>2500)continue;let ct=K(tt,ot)+.3,st=G.d==="strom"?Math.max(1,G.r):1.2;if(G.d==="strom"){let bt=pt(tt,ot,st,24);bt.forEach((kt,Jt)=>{let oe=bt[(Jt+1)%24];D.push(kt[0],K(...kt)+.3,kt[1],oe[0],K(...oe)+.3,oe[1])})}D.push(tt-st*.7,ct,ot-st*.7,tt+st*.7,ct,ot+st*.7,tt-st*.7,ct,ot+st*.7,tt+st*.7,ct,ot-st*.7,tt,ct,ot,tt,ct+3.5,ot)}let B=fe.geometry;fe.geometry=new se().setAttribute("position",new St(D,3)),B.dispose()}let k={},nt=new Set,ut=new Set,dt=[],lt=0,Nt=!1,wt=0,Pt="",le=D=>{let B=[];for(let G in k)delete k[G];ut.clear();for(let G in D.stv)k[G]=D.stv[G].rev,D.stv[G].z||ut.add(G),B.push(...D.stv[G].u);w.nastav(B)},vt=(D,B,G)=>ke?null:w.load(D,B,1e9,tt=>{De.clear(),Bh(m,p,tt)});function Lt(){if(!ke){e(".e-stav").textContent="Len na prezeranie";return}let D=e(".e-stav"),B=w.U.size;D.className="e-stav"+(Pt?" zle":""),D.textContent=Pt||(nt.size||Nt?"Uklad\xE1m koncept\u2026":ut.size?"Koncept ulo\u017Een\xFD, hr\xE1\u010Di ho e\u0161te nevidia":B?"V\u0161etko zverejnen\xE9":"Zatia\u013E bez \xFAprav"),e("[data-a=spat]").disabled=!lt,e("[data-a=znova]").disabled=lt>=dt.length,e("[data-a=zverejni]").disabled=!ut.size||!!nt.size||Nt}function Zt(D,B){for(let G of B)w.odober(G.k);for(let G of D)w.pridaj(G);for(let G of[...D,...B]){let tt=Oh(G.p);nt.add(tt),ut.add(tt)}Bh(m,p,[...D,...B]),O(),clearTimeout(wt),wt=setTimeout(te,900),Lt(),Wt||it(!0)}function Kt(D,B=[]){dt=dt.slice(0,lt),dt.push([D,B]),lt++,dt.length>300&&(dt.shift(),lt--),Zt(D,B)}let zt=()=>{if(!ke||!lt)return;let[D,B]=dt[--lt];_t(null),Zt(B,D)},ae=()=>{if(lt>=dt.length)return;let[D,B]=dt[lt++];_t(null),Zt(D,B)};async function te(){if(!(!ke||Nt)){Nt=!0,clearTimeout(wt);try{for(;nt.size;){let D=nt.values().next().value;nt.delete(D),Lt();try{let B=await fo("uloz",{s:D,rev:k[D]||0,u:[...w.U.values()].filter(G=>Oh(G.p)===D)});k[D]=B.rev,Pt=""}catch(B){throw nt.add(D),B}}}catch(D){Pt="Neulo\u017Een\xE9: "+D.message,D.kod!==409&&D.kod!==403&&(wt=setTimeout(te,6e3))}Nt=!1,Lt()}}addEventListener("beforeunload",D=>{(nt.size||Nt)&&(D.preventDefault(),D.returnValue="")});let Wt=null,q=ri.get("tab","stanice"),xt=-1,at=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),ft=D=>D.d==="stavba"?D.meno:D.d==="stanica"?"Stani\u010Dn\xE1 budova "+u.stations[D.st].name:D.d==="strom"?xu[D.druh]||ui.strom:D.d==="nastupiste"?"N\xE1stupi\u0161te "+u.stations[D.st].name:D.d==="znacka"?gu[D.zt]||ui.znacka:D.d==="navestidlo"?(D.ref&&!/^\d+$/.test(D.ref)?dc[D.kind]+" "+D.ref:dc[D.kind])||ui.navestidlo:ui[D.d];function It(D){let B=[];if(D.d==="kolaj"){let ot=u.edges[D.e];B.push(["R\xFDchlos\u0165",u.limit(D.e,D.s)+" km/h"],["Tra\u0165",ot.main?"hlavn\xE1 ko\u013Eaj":"stani\u010Dn\xE1 alebo ved\u013Eaj\u0161ia"],["Elektrifikovan\xE1",ot.el?"\xE1no":"nie"])}D.d==="znacka"&&D.v!==void 0&&D.v!==null&&B.push(["Hodnota",D.zt==="km"?rs(D.v/1e3,1)+" km":D.zt==="s"?D.v+" \u2030":D.zt==="v"||D.zt==="w"?D.v*(D.v<20?10:1)+" km/h":D.v]),D.dl&&B.push(["D\u013A\u017Eka",Math.round(D.dl)+" m"]),["dom","stanica","stavba","strom"].includes(D.d)&&B.push(["V\xFD\u0161ka",rs(D.h)+" m"]);let G=w.gps(D.x,D.z);B.push(["Poloha",rs(G[1]/1e7,5)+" ; "+rs(G[0]/1e7,5)],["P\xF4vod",D.d==="stavba"||D.d==="stanica"&&D.meno?"presn\xFD model pod\u013Ea predlohy":"vytvorila hra pod\u013Ea mapy"]);let tt=Ar(D.x,D.z);return tt>=0&&B.push(["Patr\xED k stanici",u.stations[tt].name]),B}function _t(D){let B=Wt;if(Wt=D,Xt(Yt,D),!D){B&&it(!0);return}gn="",mn.classList.remove("zbal");let G=ke&&Fh.includes(D.d);i.innerHTML=`<button class="e-sp" data-b="spat">Sp\xE4\u0165 na zoznam</button><h2>${Fe(ft(D))}</h2><dl>${It(D).map(([tt,ot])=>`<div><dt>${tt}</dt><dd>${Fe(ot)}</dd></div>`).join("")}</dl>${G&&D.d==="strom"?'<label class="e-op">Vy\u010Disti\u0165 okolie <output>len tento strom</output><input type="range" min="0" max="60" step="1" value="0" data-r></label>':""}<div class="e-tl">${G?'<button class="hl" data-b="skry">Skry\u0165</button>':""}<button data-b="kam">Uk\xE1za\u0165 zbl\xEDzka</button></div>${G||!ke?"":"<p>Tento objekt m\xE1 v hre funkciu. Upravova\u0165 sa bude da\u0165 v \u010Fal\u0161\xEDch etap\xE1ch editora.</p>"}`}function ne(){if(!ke||!Wt||!Fh.includes(Wt.d))return;let D=i.querySelector("[data-r]"),B={k:at(),t:"skry",d:Wt.d,p:w.gps(Wt.x,Wt.z),c:Math.floor(Date.now()/1e3)};{let tt=Ar(Wt.x,Wt.z);tt>=0&&(B.st=u.stations[tt].name)}Wt.d==="strom"&&(B.r=D&&+D.value?+D.value:1.2);let G=ft(Wt);_t(null),Kt([B]),a(G+(B.r>2?" a stromy okolo s\xFA skryt\xE9.":" je skryt\xE9.")+" Ctrl+Z to vr\xE1ti.")}let Re=D=>D.halt?180:350,De=new Map,de=new Set,gn="",xn=25,fi=!1,wr=new Map,wn=45;function Ui(D){let B=u.stations[D],G=m.platforms.filter(kt=>kt.st===D),tt=m.buildings.filter(kt=>kt.st===D),ot=u.gen+":"+G.length+":"+tt.length,ct=wr.get(D);if(ct&&ct.k===ot)return ct;let st=[];for(let kt of G)kt.rows.forEach((Jt,oe)=>{let Oe=(Jt[0]+Jt[2])/2,qe=(Jt[1]+Jt[3])/2;if(oe){let Ke=st[st.length-1],hn=Math.floor(Math.hypot(Oe-Ke[0],qe-Ke[1])/15);for(let di=1;di<=hn;di++)st.push([Ke[0]+(Oe-Ke[0])*di/(hn+1),Ke[1]+(qe-Ke[1])*di/(hn+1)])}st.push([Oe,qe])});for(let kt of tt)st.push(kt.c,...kt.pts);st.length||st.push([B.x,B.z]);let bt={k:ot,pts:st,R:Math.max(...st.map(kt=>Math.hypot(kt[0]-B.x,kt[1]-B.z)))+wn};return wr.set(D,bt),bt}let Tr=(D,B,G)=>{let tt=1e9;for(let ot of Ui(D).pts)tt=Math.min(tt,Math.hypot(ot[0]-B,ot[1]-G));return tt};function Ar(D,B){let G=-1,tt=wn;return u.stations.forEach((ot,ct)=>{if(Math.abs(ot.x-D)>1200||Math.abs(ot.z-B)>1200)return;let st=Tr(ct,D,B);st<tt&&(tt=st,G=ct)}),G}function As(D){let B=-1,G=1e9;return D.st&&u.stations.forEach((tt,ot)=>{if(tt.name!==D.st)return;let ct=Math.hypot(tt.lon-D.p[0],tt.lat-D.p[1]);ct<G&&(G=ct,B=ot)}),B}function Rr(){let D=new Map;for(let B of w.U.values()){let G=De.get(B.k);if(G===void 0&&De.set(B.k,G=As(B)),G<0)continue;let tt=D.get(G)||{n:0,c:0,U:[]};tt.n++,tt.c=Math.max(tt.c,B.c||0),tt.U.push(B),D.set(G,tt)}return D}let os=D=>D?`<small class="zm">${uo(D.n,"zmenen\xFD objekt","zmenen\xE9 objekty","zmenen\xFDch objektov")}${D.c?", "+a0(D.c):""}</small>`:"<small>bez zmien</small>",po=D=>"Skryt\xE9: "+ui[D.d]+(D.r>2?" do "+Math.round(D.r)+" m":""),Cr=({u:D,m:B})=>`<li><button data-ist="${D.k}">${Fe(po(D))}<small>${D.c?a0(D.c)+", ":""}${mu(B)} odtia\u013Eto</small></button>${ke?`<button data-obn="${D.k}">Obnovi\u0165</button>`:""}</li>`,mo=D=>({u:D,m:Math.hypot(u.X(D.p[0])-A.x,u.Z(D.p[1])-A.z)}),Rs=[];function go(D,B){let G=new Map;for(let tt of D){let ot=t_(tt.q);G.has(ot)||G.set(ot,[]),G.get(ot).push(tt)}return Qy.map(([tt,ot])=>{let ct=ot.filter(st=>B||G.has(st));return ct.length?`<h3>${tt}</h3><ul class="e-dr">${ct.map(st=>{let bt=G.get(st)||[],kt=de.has(st)&&bt.length;return`<li><button data-dr="${st}" aria-expanded="${!!kt}" ${bt.length?"":"disabled"}><span>${Fe(e_(st))}</span><b>${bt.length}</b></button>${kt?`<ul>${bt.slice(0,40).map(Jt=>(Rs.push(Jt.q),`<li><button data-q="${Rs.length-1}">${Fe(ft(Jt.q))}<small>${Math.round(Jt.m)} m</small></button></li>`)).join("")}${bt.length>40?`<li><p>a \u010Fal\u0161\xEDch ${bt.length-40}, klikni na ne v krajine</p></li>`:""}</ul>`:""}</li>`}).join("")}</ul>`:""}).join("")}let N=()=>ss.map((D,B)=>{let G=u.X(D.p[0]),tt=u.Z(D.p[1]),ot=[...w.U.values()].find(ct=>ct.d==="stavba"&&Math.hypot(u.X(ct.p[0])-G,u.Z(ct.p[1])-tt)<60);return{m:D,i:B,u:ot,d:Math.hypot(G-A.x,tt-A.z)}}).sort((D,B)=>D.d-B.d);function j(D){let B=ss[D];Q(B.p[0]/1e7,B.p[1]/1e7,130).then(()=>{let G=0,tt=setInterval(()=>{if(++G>40||Wt)return clearInterval(tt);for(let ot of m.loaded.values())for(let ct of ot.userData.ed||[])if(ct.d==="stavba"&&ct.meno===B.nazov){clearInterval(tt),_t(ct);return}},250)})}function rt(){Rs=[];let D=Rr();if(q==="stavby")return`<p>Presn\xE9 modely mimo stan\xEDc. Kliknut\xEDm k stavbe prelet\xED\u0161 a vyberie\u0161 ju.</p><ul class="e-st">${N().map(({m:G,i:tt,u:ot,d:ct})=>`<li><button data-stavba="${tt}" ${ct<200?'aria-current="true"':""}><span>${Fe(G.nazov)}</span><i>${mu(ct)}</i><small${ot?' class="zm"':""}>${Fe(G.druh)}${ot?", skryt\xE1":""}</small></button></li>`).join("")}</ul>`;if(q==="stanice"&&xt>=0){let G=u.stations[xt],tt=D.get(xt),ot=Dt(G.x,G.z,Ui(xt).R).filter(({q:ct})=>ct.st===xt||Tr(xt,ct.x,ct.z)<wn);return`<button class="e-sp" data-st="-1">Sp\xE4\u0165 na stanice</button><h2>${Fe(G.name)}</h2><p>${G.halt?"Zast\xE1vka":"Stanica"}, ${uo(ot.length,"objekt","objekty","objektov")}. Patr\xED k nej budova, n\xE1stupi\u0161tia a v\u0161etko do ${wn} m od nich.</p>${os(tt)}${tt?`<h3>Zmenen\xE9 v editore</h3><ul class="e-uz">${tt.U.sort((ct,st)=>(st.c||0)-(ct.c||0)).slice(0,60).map(ct=>Cr(mo(ct))).join("")}</ul>${ke&&tt.n>1?'<button class="e-siroke" data-b="obnovst">Obnovi\u0165 cel\xFA stanicu</button>':""}`:""}${go(ot,!1)}`}if(q==="stanice"){let G=ri.get("lenzm",!1),tt=u.stations.map((ot,ct)=>({s:ot,i:ct,m:Math.hypot(ot.x-A.x,ot.z-A.z),z:D.get(ct)})).filter(ot=>!G||ot.z).sort((ot,ct)=>ot.m-ct.m);return`<label class="e-fi"><input type="checkbox" data-len ${G?"checked":""}>Len zmenen\xE9</label>${tt.length?`<ul class="e-st">${tt.slice(0,xn).map(({s:ot,i:ct,m:st,z:bt})=>`<li><button data-st="${ct}" ${st<Re(ot)?'aria-current="true"':""}><span>${Fe(ot.name)}</span><i>${mu(st)}</i>${os(bt)}</button></li>`).join("")}</ul>${tt.length>xn?`<button class="e-siroke" data-b="viac">\u010Eal\u0161ie stanice (${tt.length-xn})</button>`:""}`:"<p>Zatia\u013E nie je zmenen\xE1 \u017Eiadna stanica.</p>"}`}if(q==="objekty")return`<p>V\u0161etko, z \u010Doho hra sklad\xE1 krajinu. \u010C\xEDslo je po\u010Det do 500 m od stredu poh\u013Eadu.</p>${go(Dt(A.x,A.z,500),!0)}<p>Ter\xE9n, lesy, polia, voda a cesty sa kreslia ako plochy pod\u013Ea mapy.</p>`;let B=[...w.U.values()].map(mo).sort((G,tt)=>G.m-tt.m);return B.length?`<p>${uo(B.length,"\xFAprava","\xFApravy","\xFAprav")}, najbli\u017E\u0161ie hore.</p><ul class="e-uz">${B.slice(0,200).map(Cr).join("")}</ul>`:"<p>Zatia\u013E si ni\u010D neupravil. Klikni v krajine na dom, strom, sto\u017Eiar alebo lavi\u010Dku.</p>"}function it(D){if(!u.raw||Wt||fi)return;!ke&&q==="upravy"&&(q="stanice");let B=`<div class="e-ta" role="tablist">${[["stanice","Stanice"],["stavby","Stavby"],["objekty","Objekty"],["upravy","\xDApravy"]].filter(([tt])=>ke||tt!=="upravy").map(([tt,ot])=>`<button role="tab" data-tab="${tt}" aria-selected="${tt===q}">${ot}</button>`).join("")}<button data-b="zbal" title="Zbali\u0165 alebo rozbali\u0165 zoznam" aria-label="Zbali\u0165 alebo rozbali\u0165 zoznam">${mn.classList.contains("zbal")?"+":"\u2212"}</button></div>${rt()}`;if(Bt(),B===gn)return;let G=i.scrollTop;gn=B,i.innerHTML=B,i.scrollTop=D==="hore"?0:G}let J=()=>{ke&&(q="upravy",mn.classList.remove("zbal"),Wt&&_t(null),it("hore"))},yt=Gt(16761418,17),Ct="";function Bt(){let D=q==="stanice"&&xt>=0&&u.stations[xt],B=[],G=D?xt+":"+Ui(xt).k+":"+(p.miss>0):"";if(G===Ct)return;if(Ct=G,D){let ot=Ui(xt).pts,ct=(st,bt)=>ot.some((kt,Jt)=>Jt!==bt&&Math.hypot(kt[0]-st[0],kt[1]-st[1])<wn-.01);ot.forEach((st,bt)=>{let kt=pt(st[0],st[1],wn,120).map(Jt=>[Jt,ct(Jt,bt)]);kt.forEach(([Jt,oe],Oe)=>{let[qe,Ke]=kt[(Oe+1)%120];(!oe||!Ke)&&B.push(Jt[0],K(...Jt)+.8,Jt[1],qe[0],K(...qe)+.8,qe[1])})})}let tt=yt.geometry;yt.geometry=new se().setAttribute("position",new St(B,3)),tt.dispose(),yt.visible=!!D}i.addEventListener("pointerdown",()=>{fi=!0}),addEventListener("pointerup",()=>{setTimeout(()=>{fi=!1},60)}),addEventListener("pointercancel",()=>{fi=!1}),i.addEventListener("change",D=>{"len"in D.target.dataset&&(ri.set("lenzm",D.target.checked),fi=!1,it("hore"))}),i.addEventListener("input",D=>{if(!("r"in D.target.dataset))return;let B=+D.target.value;i.querySelector("output").textContent=B?"do "+B+" m":"len tento strom",Xt(Yt,B?{...Wt,r:B,h:.6,y:Wt.y+.2}:Wt)}),i.addEventListener("click",D=>{let B=D.target.closest("button");if(!B)return;fi=!1;let G=B.dataset;if(G.b==="skry")ne();else if(G.b==="kam")Ot();else if(G.b==="spat")_t(null);else if(G.b==="zbal")mn.classList.toggle("zbal"),it();else if(G.b==="viac")xn+=50,it();else if(G.b==="obnovst"){let tt=Rr().get(xt);tt&&(Kt([],tt.U),a("Stanica je ako z mapy. Ctrl+Z to vr\xE1ti."))}else if(G.tab)q=G.tab,xt=-1,xn=25,ri.set("tab",q),mn.classList.remove("zbal"),it("hore");else if(G.st){xt=+G.st,de.clear();let tt=u.stations[xt];tt&&Q(tt.lon/1e7,tt.lat/1e7,tt.halt?200:300).then(()=>it("hore")),it("hore")}else if(G.stavba)j(+G.stavba);else if(G.dr)de.delete(G.dr)||de.add(G.dr),it();else if(G.q){let tt=Rs[+G.q];tt&&(_t(tt),Ot())}else if(G.obn){let tt=w.U.get(G.obn);tt&&Kt([],[tt])}else if(G.ist){let tt=w.U.get(G.ist);tt&&Q(tt.p[0]/1e7,tt.p[1]/1e7,Math.max(60,(tt.r||1)*4)).then(()=>{O(),it()})}});let Ot=()=>{Wt&&(A.x=Wt.x,A.z=Wt.z,F.d=Math.max(18,Wt.r*3.4,Wt.h*2.6),F.pitch=Math.min(F.pitch,.6))},$t=new Map,ee=0,Ft=0,he=0,_e=0,ve=new V,nn=new $n(new V(0,1,0)),pe=new V;n.addEventListener("contextmenu",D=>D.preventDefault()),n.addEventListener("pointerdown",D=>{if(document.activeElement?.blur?.(),n.setPointerCapture(D.pointerId),$t.set(D.pointerId,[D.clientX,D.clientY]),$t.size===1){Ft=0,he=D.button;let B=jt(Y(D));ve.copy(B||A)}ee=0,Xt(Ht,null)}),n.addEventListener("pointermove",D=>{let B=$t.get(D.pointerId);if(!B){if(D.pointerType==="mouse"&&performance.now()-_e>70){_e=performance.now();let ot=W?ce(D):null;Xt(Ht,ot&&ot!==Wt?ot:null),n.style.cursor=ot?"pointer":"grab"}return}let G=D.clientX-B[0],tt=D.clientY-B[1];if($t.set(D.pointerId,[D.clientX,D.clientY]),Ft+=Math.abs(G)+Math.abs(tt),$t.size===2){let[ot,ct]=[...$t.values()],st=Math.hypot(ot[0]-ct[0],ot[1]-ct[1]);ee&&(F.d=Math.max(6,Math.min(4e3,F.d*ee/st))),ee=st;return}if(!(Ft<5))if(he===0&&!D.altKey){if(nn.constant=-ve.y,Y(D).intersectPlane(nn,pe)){let ot=ve.x-pe.x,ct=ve.z-pe.z,st=Math.hypot(ot,ct),bt=Math.min(1,F.d*.6/(st||1));A.x+=ot*bt,A.z+=ct*bt,et()}}else F.yaw-=G*.005,F.pitch=Math.max(.03,Math.min(1.56,F.pitch+tt*.005))});let Vt=D=>{$t.delete(D.pointerId)&&(ee=0,D.type==="pointerup"&&Ft<5&&he===0&&W&&_t(ce(D)))};n.addEventListener("pointerup",Vt),n.addEventListener("pointercancel",Vt),n.addEventListener("wheel",D=>{D.preventDefault();let B=D.deltaY>0?1.16:.86,G=Math.max(6,Math.min(4e3,F.d*B)),tt=jt(Y(D));if(tt&&G!==F.d){let ot=1-G/F.d;A.x+=(tt.x-A.x)*ot,A.z+=(tt.z-A.z)*ot}F.d=G},{passive:!1});let Te=new Set;addEventListener("keyup",D=>Te.delete(D.code)),addEventListener("blur",()=>Te.clear()),addEventListener("keydown",D=>{if(D.code==="F1")return D.preventDefault(),ye.pomoc();if(!(/^(INPUT|TEXTAREA|SELECT)$/.test(D.target.tagName)&&D.target.type!=="range"&&D.target.type!=="checkbox")&&!r.open){if(D.ctrlKey||D.metaKey){let B=D.key.toLowerCase();B==="z"?(D.preventDefault(),D.shiftKey?ae():zt()):B==="y"?(D.preventDefault(),ae()):B==="s"&&(D.preventDefault(),te());return}D.code==="Delete"||D.code==="Backspace"?(D.preventDefault(),ne()):D.code==="Escape"?Wt?_t(null):xt>=0&&(xt=-1,it("hore")):D.code==="KeyF"?Ot():D.code==="KeyT"?ye.zhora():D.code==="KeyN"?ye.sever():D.code==="KeyU"?J():Te.add(D.code)}});function ge(D){let B=F.d*.9*D*(Te.has("ShiftLeft")||Te.has("ShiftRight")?3:1),G=Math.sin(F.yaw),tt=Math.cos(F.yaw),ot=(Te.has("KeyW")||Te.has("ArrowUp")?1:0)-(Te.has("KeyS")||Te.has("ArrowDown")?1:0),ct=(Te.has("KeyD")||Te.has("ArrowRight")?1:0)-(Te.has("KeyA")||Te.has("ArrowLeft")?1:0);A.x+=(-G*ot+tt*ct)*B,A.z+=(-tt*ot-G*ct)*B,F.yaw+=((Te.has("KeyQ")?1:0)-(Te.has("KeyE")?1:0))*D*1.4}let Je=e(".e-hl input"),cn=e(".e-na"),vn=()=>{let D=Je.value.trim(),B=D.match(/^(-?\d+[.,]\d+)\s*[;, ]\s*(-?\d+[.,]\d+)$/);if(B){cn.innerHTML=`<button data-g="${B[2].replace(",",".")},${B[1].replace(",",".")}">Prejs\u0165 na ${Fe(D)}</button>`,cn.hidden=!1;return}let G=pu(D),tt=G?u.stations.map((ct,st)=>[ct,st,pu(ct.name).indexOf(G)]).filter(ct=>ct[2]>=0).sort((ct,st)=>ct[2]-st[2]||ct[0].halt-st[0].halt||ct[0].name.localeCompare(st[0].name,"sk")).slice(0,9):[],ot=G?ss.map((ct,st)=>[ct,st]).filter(([ct])=>pu(ct.nazov).includes(G)).slice(0,4):[];cn.innerHTML=ot.map(([ct,st])=>`<button data-stavba="${st}">${Fe(ct.nazov)}<small>${Fe(ct.druh)}</small></button>`).join("")+tt.map(([ct,st])=>`<button data-s="${st}">${Fe(ct.name)}<small>${ct.halt?"zast\xE1vka":"stanica"}</small></button>`).join("")||(G&&!ot.length?"<p>Tak\xFA stanicu ani stavbu nepozn\xE1m.</p>":""),cn.hidden=!G};Je.addEventListener("input",vn),Je.addEventListener("keydown",D=>{D.key==="Enter"&&cn.querySelector("button")?.click(),D.key==="Escape"&&(cn.hidden=!0,Je.blur())}),addEventListener("pointerdown",D=>{D.target.closest(".e-hl")||(cn.hidden=!0)}),cn.addEventListener("click",D=>{let B=D.target.closest("button");if(B){if(cn.hidden=!0,B.dataset.stavba)q="stavby",j(+B.dataset.stavba);else if(B.dataset.g){let[G,tt]=B.dataset.g.split(",").map(Number);if(G<16.5||G>23||tt<47.5||tt>49.8)return a("Tieto s\xFAradnice s\xFA mimo Slovenska.",!0);Q(G,tt,200)}else{let G=u.stations[+B.dataset.s];Je.value=G.name,q="stanice",xt=u.stations.indexOf(G),Q(G.lon/1e7,G.lat/1e7,260).then(()=>it("hore"))}Je.blur()}});let Wn=D=>{r.innerHTML=D,r.open||r.showModal()};r.addEventListener("click",D=>{(D.target===r||D.target.closest("[data-zavri]"))&&r.close()});let ye={spat:zt,znova:ae,zhora(){F.pitch=F.pitch>1.4?.75:1.56},sever(){F.yaw=0},pomoc(){Wn(`<h2>Pomoc</h2><dl class="e-kl">${[["\u013Dav\xE9 tla\u010Didlo a \u0165ahanie","pos\xFAva mapu"],["Prav\xE9 tla\u010Didlo a \u0165ahanie","ot\xE1\u010Da poh\u013Ead"],["Koliesko","pribli\u017Euje k miestu pod kurzorom"],["Klik","vyberie objekt"],["W A S D, \u0161\xEDpky","let nad krajinou, so Shiftom r\xFDchlej\u0161ie"],["Q / E","ot\xE1\u010Danie poh\u013Eadu"],["T / N","poh\u013Ead zhora / na sever"],["F","uk\xE1\u017Ee vybran\xFD objekt zbl\xEDzka"],["Delete","skryje vybran\xFD objekt"],["U","zoznam mojich \xFAprav"],["Prav\xFD panel","stanice v okol\xED poh\u013Eadu, objekty krajiny a tvoje \xFApravy"],["Ctrl+Z / Ctrl+Y","krok sp\xE4\u0165 / znova"],["Esc","zru\u0161\xED v\xFDber"]].filter(([D])=>ke||!/^(Delete|U|Ctrl.*)$/.test(D)).map(([D,B])=>`<div><dt>${D}</dt><dd>${B}</dd></div>`).join("")}</dl><p>${ke?"Zmeny sa samy ukladaj\xFA do konceptu. Hr\xE1\u010Di ich uvidia a\u017E po stla\u010Den\xED Zverejni\u0165.":"Mapu si m\xF4\u017Ee\u0161 prezera\u0165 a prep\xEDna\u0165 vrstvy. Upravova\u0165 ju m\xF4\u017Ee len spr\xE1vca."}</p><div class="e-tl"><button data-zavri class="hl">Zavrie\u0165</button><a href="${Fe(an.hraUrl)}" target="_blank" rel="noopener">Otvori\u0165 hru</a>${ke?`<a href="${Fe(an.adminUrl)}">Administr\xE1cia</a>`:an.loginUrl?`<a href="${Fe(an.loginUrl)}">Prihl\xE1si\u0165 sa</a>`:""}</div>`)},zverejni(){let D=w.U.size;Wn(`<h2>Zverejni\u0165 \xFApravy?</h2><p>Hr\xE1\u010Di po obnoven\xED str\xE1nky uvidia mapu ${D?"s \xFApravami ("+uo(D,"\xFAprava","\xFApravy","\xFAprav")+")":"bez \xFAprav"}. Predo\u0161l\xE1 verzia ostane v hist\xF3rii.</p><label>Pozn\xE1mka<input type="text" maxlength="200" placeholder="napr\xEDklad: Liptovsk\xE1 Tepl\xE1, okolie stanice"></label><div class="e-tl"><button class="hl" data-ok>Zverejni\u0165</button><button data-zavri>Zru\u0161i\u0165</button></div>`),r.querySelector("[data-ok]").onclick=async B=>{B.target.disabled=!0;try{if(await te(),Pt)throw new Error(Pt);let G=r.querySelector("input").value;await fo("zverejni",{poznamka:G}),ut.clear(),r.close(),a("Zverejnen\xE9. Hr\xE1\u010Di to uvidia po obnoven\xED str\xE1nky.")}catch(G){a(G.message,!0),B.target.disabled=!1}Lt()}},async historia(){Wn("<h2>Hist\xF3ria</h2><p>Na\u010D\xEDtavam\u2026</p>");try{let D=await fo("historia");Wn(`<h2>Hist\xF3ria zverejnen\xED</h2>${D.length?`<p>Star\u0161ia verzia sa vr\xE1ti do konceptu. Hr\xE1\u010Dom sa zmen\xED, a\u017E ke\u010F ju zverejn\xED\u0161.</p><ul class="e-uz">${D.map((B,G)=>`<li><span><b>${Fe(B.kedy)}</b> ${uo(B.pocet,"\xFAprava","\xFApravy","\xFAprav")}${G?"":", zverejnen\xE1 teraz"}<small>${Fe([B.poznamka,B.kto].filter(Boolean).join(" \xB7 "))}</small></span><button data-v="${B.id}">Vr\xE1ti\u0165</button></li>`).join("")}</ul>`:"<p>E\u0161te si ni\u010D nezverejnil.</p>"}<div class="e-tl"><button data-zavri>Zavrie\u0165</button></div>`),r.querySelectorAll("[data-v]").forEach(B=>{B.onclick=async()=>{if(!B.dataset.ist){B.dataset.ist=1,B.textContent="Naozaj vr\xE1ti\u0165?";return}B.disabled=!0;try{await te(),le(await fo("vrat",{id:+B.dataset.v})),De.clear(),p.okolie.obnov(),dt=[],lt=0,_t(null);for(let G of[...m.loaded.keys()])m.dispose(m.loaded.get(G)),m.loaded.delete(G);R(),O(),Lt(),r.close(),a("Verzia je v koncepte. Skontroluj ju a zverejni.")}catch(G){a(G.message,!0),B.disabled=!1}}})}catch(D){Wn(`<h2>Hist\xF3ria</h2><p>${Fe(D.message)}</p><div class="e-tl"><button data-zavri>Zavrie\u0165</button></div>`)}}};mn.addEventListener("click",D=>{let B=D.target.closest("[data-a]");B&&(ye[B.dataset.a](),B.blur())});let Pn=()=>{let D=mn.clientWidth,B=mn.clientHeight;l.setPixelRatio(Math.min(2,devicePixelRatio)),l.setSize(D,B,!1),h.aspect=D/B};addEventListener("resize",Pn),Pn();let Ni=0,ln=0,Un=0,oi=e("[data-k=pol]");function Pr(D){if(W){ge(D),et(),p.fast=p.miss>30,m.update(A,p.fast?4:1),p.update(h.position,A,f,D),x.update(h.position,p,null),g.update(h.position,D),d.update(A),M.premavka.on&&v.update(A,_,D,f.night),M.ludia.on&&y.update(A,null,D,T);for(let B of d.d.values())B.G&&!B.vr&&(B.vr=1,B.G.traverse(G=>G.layers.set(Cn.stanice)));for(let B of g.tiles.values())B.layers.set(Cn.stromy);if(f.u.t.value+=D,ln+=D,ln>.7){ln=0,Math.hypot(A.x-Z.x,A.z-Z.z)>700&&(Z.x=A.x,Z.z=A.z,u.load(A.x,A.z,6e3,H),vt(A.x,A.z,6e3),d.near(an.okolia||{},A.x,A.z,6e3),O()),!Wt&&!mn.classList.contains("zbal")&&it();let B=w.gps(A.x,A.z),G=null,tt=1e9;for(let ot of u.stations){let ct=Math.hypot(ot.x-A.x,ot.z-A.z);ct<tt&&(tt=ct,G=ot)}oi.textContent=`${rs(B[1]/1e7,5)} ; ${rs(B[0]/1e7,5)} \xB7 ${Math.round(A.y+u.raw.h0)} m n. m. \xB7 ${G.name} ${tt<950?Math.round(tt)+" m":rs(tt/1e3)+" km"}`}if(Un+=D,Un>2){Un=0;let B=w.gps(A.x,A.z),G=`#${(B[1]/1e7).toFixed(5)},${(B[0]/1e7).toFixed(5)},${Math.round(F.d)},${F.yaw.toFixed(2)},${F.pitch.toFixed(2)}`;G!==location.hash&&history.replaceState(null,"",G)}}}let vu=()=>{et(),f.update(h,0),l.render(c,h)};function yu(D){requestAnimationFrame(yu);let B=Math.min(.1,(D-Ni)/1e3||0);Ni=D,!an.test&&(Pr(B),W&&vu())}e(".e-op input").value=E,e("[data-h]").value=T,p.bezCiest=!M.cesty.on,le(t),I(),U(),S(),Lt(),requestAnimationFrame(yu);let Xn=location.hash.slice(1).split(",").map(Number),_u=u.stations.find(D=>D.name==="Liptovsk\xE1 Tepl\xE1")||u.stations[0];Xn.length===5&&Xn.every(Number.isFinite)&&Xn[0]>47.5&&Xn[0]<49.8&&Xn[1]>16.5&&Xn[1]<23?(F.yaw=Xn[3],F.pitch=Math.max(.03,Math.min(1.56,Xn[4])),Q(Xn[1],Xn[0],Math.max(6,Math.min(4e3,Xn[2])))):Q(_u.lon/1e7,_u.lat/1e7,260),window.MYTNED={net:u,world:m,land:p,trees:x,upr:w,T:A,P:F,V:M,cam:h,prejdi:Q,krok:Pr,kresli:vu,pod:ce,vyber:_t,skry:ne,spat:zt,znova:ae,uloz:te,sky:f,okolo:Dt,panel:it,cars:v,ludia:y,get vyb(){return Wt},get ready(){return W},rev:k,spinave:nt}}})();
