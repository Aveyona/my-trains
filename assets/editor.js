(()=>{var Pl="170";var cd=0,Th=1,ld=2;var Bu=1,Il=2,fi=3,Fi=0,on=1,Ne=2,Ui=0,Is=1,Io=2,Ah=3,Rh=4,hd=5,es=100,ud=101,fd=102,dd=103,pd=104,md=200,gd=201,xd=202,vd=203,uc=204,fc=205,yd=206,_d=207,Md=208,bd=209,Sd=210,Ed=211,wd=212,Td=213,Ad=214,dc=0,pc=1,mc=2,Us=3,gc=4,xc=5,vc=6,yc=7,Ll=0,Rd=1,Cd=2,Ni=0,Pd=1,Id=2,Ld=3,Dl=4,Dd=5,zd=6,Ud=7;var Hu=300,Ns=301,Fs=302,_c=303,Mc=304,Jo=306,Xn=1e3,di=1001,bc=1002,Pn=1003,Nd=1004;var jr=1005;var ei=1006,Da=1007;var pi=1008;var xi=1009,Vu=1010,Gu=1011,Tr=1012,zl=1013,ss=1014,ni=1015,ls=1016,Ul=1017,Nl=1018,ks=1020,Wu=35902,Xu=1021,qu=1022,Wn=1023,Yu=1024,Zu=1025,Ls=1026,Os=1027,Fl=1028,kl=1029,$u=1030,Ol=1031;var Bl=1033,To=33776,Ao=33777,Ro=33778,Co=33779,Sc=35840,Ec=35841,wc=35842,Tc=35843,Ac=36196,Rc=37492,Cc=37496,Pc=37808,Ic=37809,Lc=37810,Dc=37811,zc=37812,Uc=37813,Nc=37814,Fc=37815,kc=37816,Oc=37817,Bc=37818,Hc=37819,Vc=37820,Gc=37821,Po=36492,Wc=36494,Xc=36495,ju=36283,qc=36284,Yc=36285,Zc=36286;var Lo=2300,$c=2301,za=2302,Ch=2400,Ph=2401,Ih=2402;var Fd=3200,Hl=3201;var Vl=0,kd=1,zi="",Me="srgb",Zs="srgb-linear",Ko="linear",_e="srgb";var ps=7680;var Lh=519,Od=512,Bd=513,Hd=514,Ju=515,Vd=516,Gd=517,Wd=518,Xd=519,Dh=35044,Ku=35048;var zh="300 es",mi=2e3,Do=2001,ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ua=Math.PI/180,jc=180/Math.PI;function Ur(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[s&255]+sn[s>>8&255]+sn[s>>16&255]+sn[s>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Sn(s,t,e){return Math.max(t,Math.min(e,s))}function qd(s,t){return(s%t+t)%t}function Na(s,t,e){return(1-e)*s+e*t}function mr(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function bn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ie=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],x=n[5],f=n[8],g=i[0],m=i[3],d=i[6],v=i[1],y=i[4],_=i[7],T=i[2],M=i[5],E=i[8];return r[0]=o*g+a*v+l*T,r[3]=o*m+a*y+l*M,r[6]=o*d+a*_+l*E,r[1]=c*g+h*v+u*T,r[4]=c*m+h*y+u*M,r[7]=c*d+h*_+u*E,r[2]=p*g+x*v+f*T,r[5]=p*m+x*y+f*M,r[8]=p*d+x*_+f*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,x=c*r-o*l,f=e*u+n*p+i*x;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return t[0]=u*g,t[1]=(i*c-h*n)*g,t[2]=(a*n-i*o)*g,t[3]=p*g,t[4]=(h*e-i*l)*g,t[5]=(i*r-a*e)*g,t[6]=x*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fa.makeScale(t,e)),this}rotate(t){return this.premultiply(Fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fa=new ne;function Qu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function zo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Yd(){let s=zo("canvas");return s.style.display="block",s}var Uh={};function Sr(s){s in Uh||(Uh[s]=!0,console.warn(s))}function Zd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function $d(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jd(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var me={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Ko:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function gi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ds(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Nh=[.64,.33,.3,.6,.15,.06],Fh=[.2126,.7152,.0722],kh=[.3127,.329],Oh=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);me.define({[Zs]:{primaries:Nh,whitePoint:kh,transfer:Ko,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:Fh,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:Nh,whitePoint:kh,transfer:_e,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:Fh,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}});var ms,Jc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ms===void 0&&(ms=zo("canvas")),ms.width=t.width,ms.height=t.height;let n=ms.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ms}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jd=0,Uo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ur(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ka(i[o].image)):r.push(ka(i[o]))}else r=ka(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ka(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Jc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kd=0,En=class s extends ki{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=di,i=di,r=ei,o=pi,a=Wn,l=xi,c=s.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Ur(),this.name="",this.source=new Uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xn:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xn:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Hu;En.DEFAULT_ANISOTROPY=1;var Se=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],x=l[5],f=l[9],g=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+x+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(x+1)/2,T=(d+1)/2,M=(h+p)/4,E=(u+g)/4,w=(f+m)/4;return y>_&&y>T?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=M/n,r=E/n):_>T?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=M/i,r=w/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=E/r,i=w/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(u-g)/v,this.z=(p-h)/v,this.w=Math.acos((c+x+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kc=class extends ki{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new En(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Uo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Kc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},No=class extends En{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qc=class extends En{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ke=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],p=r[o+0],x=r[o+1],f=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=x,t[e+2]=f,t[e+3]=g;return}if(u!==g||l!==p||c!==x||h!==f){let m=1-a,d=l*p+c*x+h*f+u*g,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let T=Math.sqrt(y),M=Math.atan2(T,d*v);m=Math.sin(m*M)/T,a=Math.sin(a*M)/T}let _=a*v;if(l=l*m+p*_,c=c*m+x*_,h=h*m+f*_,u=u*m+g*_,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],p=r[o+1],x=r[o+2],f=r[o+3];return t[e]=a*f+h*u+l*x-c*p,t[e+1]=l*f+h*p+c*u-a*x,t[e+2]=c*f+h*x+a*p-l*u,t[e+3]=h*f-a*u-l*p-c*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),p=l(n/2),x=l(i/2),f=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*x*f,this._y=c*x*u-p*h*f,this._z=c*h*f+p*x*u,this._w=c*h*u-p*x*f;break;case"YXZ":this._x=p*h*u+c*x*f,this._y=c*x*u-p*h*f,this._z=c*h*f-p*x*u,this._w=c*h*u+p*x*f;break;case"ZXY":this._x=p*h*u-c*x*f,this._y=c*x*u+p*h*f,this._z=c*h*f+p*x*u,this._w=c*h*u-p*x*f;break;case"ZYX":this._x=p*h*u-c*x*f,this._y=c*x*u+p*h*f,this._z=c*h*f-p*x*u,this._w=c*h*u+p*x*f;break;case"YZX":this._x=p*h*u+c*x*f,this._y=c*x*u+p*h*f,this._z=c*h*f-p*x*u,this._w=c*h*u-p*x*f;break;case"XZY":this._x=p*h*u-c*x*f,this._y=c*x*u-p*h*f,this._z=c*h*f+p*x*u,this._w=c*h*u+p*x*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(h-l)*x,this._y=(r-c)*x,this._z=(o-i)*x}else if(n>a&&n>u){let x=2*Math.sqrt(1+n-a-u);this._w=(h-l)/x,this._x=.25*x,this._y=(i+o)/x,this._z=(r+c)/x}else if(a>u){let x=2*Math.sqrt(1+a-n-u);this._w=(r-c)/x,this._x=(i+o)/x,this._y=.25*x,this._z=(l+h)/x}else{let x=2*Math.sqrt(1+u-n-a);this._w=(o-i)/x,this._x=(r+c)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Sn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let x=1-e;return this._w=x*o+e*this._w,this._x=x*n+e*this._x,this._y=x*i+e*this._y,this._z=x*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=i*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oa.copy(this).projectOnVector(t),this.sub(Oa)}reflect(t){return this.sub(Oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oa=new X,Hh=new ke,vi=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(t.matrixWorld),this.union(Jr)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gr),Kr.subVectors(this.max,gr),gs.subVectors(t.a,gr),xs.subVectors(t.b,gr),vs.subVectors(t.c,gr),Ri.subVectors(xs,gs),Ci.subVectors(vs,xs),Zi.subVectors(gs,vs);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Zi.z,Zi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Zi.z,0,-Zi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Zi.y,Zi.x,0];return!Ba(e,gs,xs,vs,Kr)||(e=[1,0,0,0,1,0,0,0,1],!Ba(e,gs,xs,vs,Kr))?!1:(Qr.crossVectors(Ri,Ci),e=[Qr.x,Qr.y,Qr.z],Ba(e,gs,xs,vs,Kr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ai=[new X,new X,new X,new X,new X,new X,new X,new X],Bn=new X,Jr=new vi,gs=new X,xs=new X,vs=new X,Ri=new X,Ci=new X,Zi=new X,gr=new X,Kr=new X,Qr=new X,$i=new X;function Ba(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){$i.fromArray(s,r);let a=i.x*Math.abs($i.x)+i.y*Math.abs($i.y)+i.z*Math.abs($i.z),l=t.dot($i),c=e.dot($i),h=n.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qd=new vi,xr=new X,Ha=new X,Dn=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(xr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ha.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(Ha)),this.expandByPoint(xr.copy(t.center).sub(Ha))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new X,Va=new X,to=new X,Pi=new X,Ga=new X,eo=new X,Wa=new X,Bs=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Va.copy(t).add(e).multiplyScalar(.5),to.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(Va);let r=t.distanceTo(e)*.5,o=-this.direction.dot(to),a=Pi.dot(this.direction),l=-Pi.dot(to),c=Pi.lengthSq(),h=Math.abs(1-o*o),u,p,x,f;if(h>0)if(u=o*l-a,p=o*a-l,f=r*h,u>=0)if(p>=-f)if(p<=f){let g=1/h;u*=g,p*=g,x=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),x=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),x=-u*u+p*(p+2*l)+c;else p<=-f?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),x=-u*u+p*(p+2*l)+c):p<=f?(u=0,p=Math.min(Math.max(-r,-l),r),x=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),x=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),x=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Va).addScaledVector(to,p),x}intersectSphere(t,e){ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),i=ci.dot(ci)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,i,r){Ga.subVectors(e,t),eo.subVectors(n,t),Wa.crossVectors(Ga,eo);let o=this.direction.dot(Wa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,t);let l=a*this.direction.dot(eo.crossVectors(Pi,eo));if(l<0)return null;let c=a*this.direction.dot(Ga.cross(Pi));if(c<0||l+c>o)return null;let h=-a*Pi.dot(Wa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,p,x,f,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,p,x,f,g,m)}set(t,e,n,i,r,o,a,l,c,h,u,p,x,f,g,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=x,d[7]=f,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),o=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,x=o*u,f=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=x+f*c,e[5]=p-g*c,e[9]=-a*l,e[2]=g-p*c,e[6]=f+x*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,x=l*u,f=c*h,g=c*u;e[0]=p+g*a,e[4]=f*a-x,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=x*a-f,e[6]=g+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,x=l*u,f=c*h,g=c*u;e[0]=p-g*a,e[4]=-o*u,e[8]=f+x*a,e[1]=x+f*a,e[5]=o*h,e[9]=g-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,x=o*u,f=a*h,g=a*u;e[0]=l*h,e[4]=f*c-x,e[8]=p*c+g,e[1]=l*u,e[5]=g*c+p,e[9]=x*c-f,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,x=o*c,f=a*l,g=a*c;e[0]=l*h,e[4]=g-p*u,e[8]=f*u+x,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=x*u+f,e[10]=p-g*u}else if(t.order==="XZY"){let p=o*l,x=o*c,f=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+g,e[5]=o*h,e[9]=x*u-f,e[2]=f*u-x,e[6]=a*h,e[10]=g*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,n){let i=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ii.crossVectors(n,Rn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ii.crossVectors(n,Rn)),Ii.normalize(),no.crossVectors(Rn,Ii),i[0]=Ii.x,i[4]=no.x,i[8]=Rn.x,i[1]=Ii.y,i[5]=no.y,i[9]=Rn.y,i[2]=Ii.z,i[6]=no.z,i[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],x=n[13],f=n[2],g=n[6],m=n[10],d=n[14],v=n[3],y=n[7],_=n[11],T=n[15],M=i[0],E=i[4],w=i[8],S=i[12],b=i[1],C=i[5],U=i[9],I=i[13],R=i[2],F=i[6],P=i[10],L=i[14],A=i[3],k=i[7],G=i[11],W=i[15];return r[0]=o*M+a*b+l*R+c*A,r[4]=o*E+a*C+l*F+c*k,r[8]=o*w+a*U+l*P+c*G,r[12]=o*S+a*I+l*L+c*W,r[1]=h*M+u*b+p*R+x*A,r[5]=h*E+u*C+p*F+x*k,r[9]=h*w+u*U+p*P+x*G,r[13]=h*S+u*I+p*L+x*W,r[2]=f*M+g*b+m*R+d*A,r[6]=f*E+g*C+m*F+d*k,r[10]=f*w+g*U+m*P+d*G,r[14]=f*S+g*I+m*L+d*W,r[3]=v*M+y*b+_*R+T*A,r[7]=v*E+y*C+_*F+T*k,r[11]=v*w+y*U+_*P+T*G,r[15]=v*S+y*I+_*L+T*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],x=t[14],f=t[3],g=t[7],m=t[11],d=t[15];return f*(+r*l*u-i*c*u-r*a*p+n*c*p+i*a*x-n*l*x)+g*(+e*l*x-e*c*p+r*o*p-i*o*x+i*c*h-r*l*h)+m*(+e*c*u-e*a*x-r*o*u+n*o*x+r*a*h-n*c*h)+d*(-i*a*h-e*l*u+e*a*p+i*o*u-n*o*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],x=t[11],f=t[12],g=t[13],m=t[14],d=t[15],v=u*m*c-g*p*c+g*l*x-a*m*x-u*l*d+a*p*d,y=f*p*c-h*m*c-f*l*x+o*m*x+h*l*d-o*p*d,_=h*g*c-f*u*c+f*a*x-o*g*x-h*a*d+o*u*d,T=f*u*l-h*g*l-f*a*p+o*g*p+h*a*m-o*u*m,M=e*v+n*y+i*_+r*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return t[0]=v*E,t[1]=(g*p*r-u*m*r-g*i*x+n*m*x+u*i*d-n*p*d)*E,t[2]=(a*m*r-g*l*r+g*i*c-n*m*c-a*i*d+n*l*d)*E,t[3]=(u*l*r-a*p*r-u*i*c+n*p*c+a*i*x-n*l*x)*E,t[4]=y*E,t[5]=(h*m*r-f*p*r+f*i*x-e*m*x-h*i*d+e*p*d)*E,t[6]=(f*l*r-o*m*r-f*i*c+e*m*c+o*i*d-e*l*d)*E,t[7]=(o*p*r-h*l*r+h*i*c-e*p*c-o*i*x+e*l*x)*E,t[8]=_*E,t[9]=(f*u*r-h*g*r-f*n*x+e*g*x+h*n*d-e*u*d)*E,t[10]=(o*g*r-f*a*r+f*n*c-e*g*c-o*n*d+e*a*d)*E,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*x-e*a*x)*E,t[12]=T*E,t[13]=(h*g*i-f*u*i+f*n*p-e*g*p-h*n*m+e*u*m)*E,t[14]=(f*a*i-o*g*i-f*n*l+e*g*l+o*n*m-e*a*m)*E,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*p+e*a*p)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,x=r*h,f=r*u,g=o*h,m=o*u,d=a*u,v=l*c,y=l*h,_=l*u,T=n.x,M=n.y,E=n.z;return i[0]=(1-(g+d))*T,i[1]=(x+_)*T,i[2]=(f-y)*T,i[3]=0,i[4]=(x-_)*M,i[5]=(1-(p+d))*M,i[6]=(m+v)*M,i[7]=0,i[8]=(f+y)*E,i[9]=(m-v)*E,i[10]=(1-(p+g))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ys.set(i[0],i[1],i[2]).length(),o=ys.set(i[4],i[5],i[6]).length(),a=ys.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Hn.copy(this);let c=1/r,h=1/o,u=1/a;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=mi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),p=(n+i)/(n-i),x,f;if(a===mi)x=-(o+r)/(o-r),f=-2*o*r/(o-r);else if(a===Do)x=-o/(o-r),f=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=mi){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),p=(e+t)*c,x=(n+i)*h,f,g;if(a===mi)f=(o+r)*u,g=-2*u;else if(a===Do)f=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-x,l[2]=0,l[6]=0,l[10]=g,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ys=new X,Hn=new te,tp=new X(0,0,0),ep=new X(1,1,1),Ii=new X,no=new X,Rn=new X,Vh=new te,Gh=new ke,Ye=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],x=i[10];switch(e){case"XYZ":this._y=Math.asin(Sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Sn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,x),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,x));break;case"XZY":this._z=Math.asin(-Sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ye.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},np=0,Wh=new X,_s=new ke,li=new te,io=new X,vr=new X,ip=new X,sp=new ke,Xh=new X(1,0,0),qh=new X(0,1,0),Yh=new X(0,0,1),Zh={type:"added"},rp={type:"removed"},Ms={type:"childadded",child:null},Xa={type:"childremoved",child:null},$e=class s extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new X,e=new Ye,n=new ke,i=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new ne}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(Xh,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xh,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?io.copy(t):io.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(vr,io,this.up):li.lookAt(io,vr,this.up),this.quaternion.setFromRotationMatrix(li),i&&(li.extractRotation(i.matrixWorld),_s.setFromRotationMatrix(li),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp),Xa.child=t,this.dispatchEvent(Xa),Xa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),x=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),x.length>0&&(n.animations=x),f.length>0&&(n.nodes=f)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};$e.DEFAULT_UP=new X(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new X,hi=new X,qa=new X,ui=new X,bs=new X,Ss=new X,$h=new X,Ya=new X,Za=new X,$a=new X,ja=new Se,Ja=new Se,Ka=new Se,ns=class s{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Vn.subVectors(t,e),i.cross(Vn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Vn.subVectors(i,e),hi.subVectors(n,e),qa.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(hi),l=Vn.dot(qa),c=hi.dot(hi),h=hi.dot(qa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,x=(c*l-a*h)*p,f=(o*h-a*l)*p;return r.set(1-x-f,f,x)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return ja.setScalar(0),Ja.setScalar(0),Ka.setScalar(0),ja.fromBufferAttribute(t,e),Ja.fromBufferAttribute(t,n),Ka.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ja,r.x),o.addScaledVector(Ja,r.y),o.addScaledVector(Ka,r.z),o}static isFrontFacing(t,e,n,i){return Vn.subVectors(n,e),hi.subVectors(t,e),Vn.cross(hi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Vn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;bs.subVectors(i,n),Ss.subVectors(r,n),Ya.subVectors(t,n);let l=bs.dot(Ya),c=Ss.dot(Ya);if(l<=0&&c<=0)return e.copy(n);Za.subVectors(t,i);let h=bs.dot(Za),u=Ss.dot(Za);if(h>=0&&u<=h)return e.copy(i);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(bs,o);$a.subVectors(t,r);let x=bs.dot($a),f=Ss.dot($a);if(f>=0&&x<=f)return e.copy(r);let g=x*c-l*f;if(g<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(Ss,a);let m=h*f-x*u;if(m<=0&&u-h>=0&&x-f>=0)return $h.subVectors(r,i),a=(u-h)/(u-h+(x-f)),e.copy(i).addScaledVector($h,a);let d=1/(m+g+p);return o=g*d,a=p*d,e.copy(n).addScaledVector(bs,o).addScaledVector(Ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},so={h:0,s:0,l:0};function Qa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=me.workingColorSpace){if(t=qd(t,1),e=Sn(e,0,1),n=Sn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Qa(o,r,t+1/3),this.g=Qa(o,r,t),this.b=Qa(o,r,t-1/3)}return me.toWorkingColorSpace(this,i),this}setStyle(t,e=Me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){let n=tf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return me.fromWorkingColorSpace(rn.copy(this),t),Math.round(Sn(rn.r*255,0,255))*65536+Math.round(Sn(rn.g*255,0,255))*256+Math.round(Sn(rn.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(rn.copy(this),e);let n=rn.r,i=rn.g,r=rn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Me){me.fromWorkingColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,i=rn.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(so);let n=Na(Li.h,so.h,e),i=Na(Li.s,so.s,e),r=Na(Li.l,so.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new zt;zt.NAMES=tf;var op=0,Yn=class extends ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Ur(),this.name="",this.blending=Is,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=fc,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==Fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==uc&&(n.blendSrc=this.blendSrc),this.blendDst!==fc&&(n.blendDst=this.blendDst),this.blendEquation!==es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Le=class extends Yn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new X,ro=new ie,Fe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dh,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ro.fromBufferAttribute(this,e),ro.applyMatrix3(t),this.setXY(e,ro.x,ro.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=bn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mr(e,this.array)),e}setX(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mr(e,this.array)),e}setY(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mr(e,this.array)),e}setW(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array),i=bn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array),i=bn(i,this.array),r=bn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dh&&(t.usage=this.usage),t}};var Fo=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ko=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Et=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},ap=0,Ln=new te,tc=new $e,Es=new X,Cn=new vi,yr=new vi,qe=new X,se=class s extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qu(t)?ko:Fo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return tc.lookAt(t),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Et(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(Cn.min,yr.min),Cn.expandByPoint(qe),qe.addVectors(Cn.max,yr.max),Cn.expandByPoint(qe)):(Cn.expandByPoint(yr.min),Cn.expandByPoint(yr.max))}Cn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qe.fromBufferAttribute(a,c),l&&(Es.fromBufferAttribute(t,c),qe.add(Es)),i=Math.max(i,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new X,l[w]=new X;let c=new X,h=new X,u=new X,p=new ie,x=new ie,f=new ie,g=new X,m=new X;function d(w,S,b){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),p.fromBufferAttribute(r,w),x.fromBufferAttribute(r,S),f.fromBufferAttribute(r,b),h.sub(c),u.sub(c),x.sub(p),f.sub(p);let C=1/(x.x*f.y-f.x*x.y);isFinite(C)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(u,-x.y).multiplyScalar(C),m.copy(u).multiplyScalar(x.x).addScaledVector(h,-f.x).multiplyScalar(C),a[w].add(g),a[S].add(g),a[b].add(g),l[w].add(m),l[S].add(m),l[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let w=0,S=v.length;w<S;++w){let b=v[w],C=b.start,U=b.count;for(let I=C,R=C+U;I<R;I+=3)d(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new X,_=new X,T=new X,M=new X;function E(w){T.fromBufferAttribute(i,w),M.copy(T);let S=a[w];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(M,S);let C=_.dot(l[w])<0?-1:1;o.setXYZW(w,y.x,y.y,y.z,C)}for(let w=0,S=v.length;w<S;++w){let b=v[w],C=b.start,U=b.count;for(let I=C,R=C+U;I<R;I+=3)E(t.getX(I+0)),E(t.getX(I+1)),E(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,x=n.count;p<x;p++)n.setXYZ(p,0,0,0);let i=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,u=new X;if(t)for(let p=0,x=t.count;p<x;p+=3){let f=t.getX(p+0),g=t.getX(p+1),m=t.getX(p+2);i.fromBufferAttribute(e,f),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,x=e.count;p<x;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),x=0,f=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?x=l[g]*a.data.stride+a.offset:x=l[g]*h;for(let d=0;d<h;d++)p[f++]=c[x++]}return new Fe(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],x=t(p,n);l.push(x)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let x=c[u];h.push(x.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,x=u.length;p<x;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jh=new te,ji=new Bs,oo=new Dn,Jh=new X,ao=new X,co=new X,lo=new X,ec=new X,ho=new X,Kh=new X,uo=new X,Gt=class extends $e{constructor(t=new se,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){ho.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ec.fromBufferAttribute(u,t),o?ho.addScaledVector(ec,h):ho.addScaledVector(ec.sub(e),h))}e.add(ho)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(oo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(oo,Jh)===null||ji.origin.distanceToSquared(Jh)>(t.far-t.near)**2))&&(jh.copy(r).invert(),ji.copy(t.ray).applyMatrix4(jh),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,x=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,g=p.length;f<g;f++){let m=p[f],d=o[m.materialIndex],v=Math.max(m.start,x.start),y=Math.min(a.count,Math.min(m.start+m.count,x.start+x.count));for(let _=v,T=y;_<T;_+=3){let M=a.getX(_),E=a.getX(_+1),w=a.getX(_+2);i=fo(this,d,t,n,c,h,u,M,E,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,x.start),g=Math.min(a.count,x.start+x.count);for(let m=f,d=g;m<d;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);i=fo(this,o,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,g=p.length;f<g;f++){let m=p[f],d=o[m.materialIndex],v=Math.max(m.start,x.start),y=Math.min(l.count,Math.min(m.start+m.count,x.start+x.count));for(let _=v,T=y;_<T;_+=3){let M=_,E=_+1,w=_+2;i=fo(this,d,t,n,c,h,u,M,E,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,x.start),g=Math.min(l.count,x.start+x.count);for(let m=f,d=g;m<d;m+=3){let v=m,y=m+1,_=m+2;i=fo(this,o,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function cp(s,t,e,n,i,r,o,a){let l;if(t.side===on?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Fi,a),l===null)return null;uo.copy(a),uo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(uo);return c<e.near||c>e.far?null:{distance:c,point:uo.clone(),object:s}}function fo(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,ao),s.getVertexPosition(l,co),s.getVertexPosition(c,lo);let h=cp(s,t,e,n,ao,co,lo,Kh);if(h){let u=new X;ns.getBarycoord(Kh,ao,co,lo,u),i&&(h.uv=ns.getInterpolatedAttribute(i,a,l,c,u,new ie)),r&&(h.uv1=ns.getInterpolatedAttribute(r,a,l,c,u,new ie)),o&&(h.normal=ns.getInterpolatedAttribute(o,a,l,c,u,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new X,materialIndex:0};ns.getNormal(ao,co,lo,p.normal),h.face=p,h.barycoord=u}return h}var pn=class s extends se{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,x=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,i,o,2),f("x","z","y",1,-1,t,n,-e,i,o,3),f("x","y","z",1,-1,t,e,n,i,r,4),f("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(u,2));function f(g,m,d,v,y,_,T,M,E,w,S){let b=_/E,C=T/w,U=_/2,I=T/2,R=M/2,F=E+1,P=w+1,L=0,A=0,k=new X;for(let G=0;G<P;G++){let W=G*C-I;for(let K=0;K<F;K++){let tt=K*b-U;k[g]=tt*v,k[m]=W*y,k[d]=R,c.push(k.x,k.y,k.z),k[g]=0,k[m]=0,k[d]=M>0?1:-1,h.push(k.x,k.y,k.z),u.push(K/E),u.push(1-G/w),L+=1}}for(let G=0;G<w;G++)for(let W=0;W<E;W++){let K=p+W+F*G,tt=p+W+F*(G+1),B=p+(W+1)+F*(G+1),Q=p+(W+1)+F*G;l.push(K,tt,Q),l.push(tt,B,Q),A+=6}a.addGroup(x,A,S),x+=A,p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Hs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function fn(s){let t={};for(let e=0;e<s.length;e++){let n=Hs(s[e]);for(let i in n)t[i]=n[i]}return t}function lp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ef(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var hp={clone:Hs,merge:fn},up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends Yn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Oo=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Di=new X,Qh=new ie,tu=new ie,dn=class extends Oo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jc*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,Qh,tu),e.subVectors(tu,Qh)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ua*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ws=-90,Ts=1,tl=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new dn(ws,Ts,t,e);i.layers=this.layers,this.add(i);let r=new dn(ws,Ts,t,e);r.layers=this.layers,this.add(r);let o=new dn(ws,Ts,t,e);o.layers=this.layers,this.add(o);let a=new dn(ws,Ts,t,e);a.layers=this.layers,this.add(a);let l=new dn(ws,Ts,t,e);l.layers=this.layers,this.add(l);let c=new dn(ws,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,p,x),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Bo=class extends En{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ns,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},el=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Bo(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ei}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pn(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Ui});r.uniforms.tEquirect.value=e;let o=new Gt(i,r),a=e.minFilter;return e.minFilter===pi&&(e.minFilter=ei),new tl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},nc=new X,dp=new X,pp=new ne,Gn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=nc.subVectors(n,e).cross(dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(nc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pp.getNormalMatrix(t),i=this.coplanarPoint(nc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new Dn,po=new X,Rr=class{constructor(t=new Gn,e=new Gn,n=new Gn,i=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],p=i[7],x=i[8],f=i[9],g=i[10],m=i[11],d=i[12],v=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-r,p-c,m-x,_-d).normalize(),n[1].setComponents(l+r,p+c,m+x,_+d).normalize(),n[2].setComponents(l+o,p+h,m+f,_+v).normalize(),n[3].setComponents(l-o,p-h,m-f,_-v).normalize(),n[4].setComponents(l-a,p-u,m-g,_-y).normalize(),e===mi)n[5].setComponents(l+a,p+u,m+g,_+y).normalize();else if(e===Do)n[5].setComponents(a,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(po.x=i.normal.x>0?t.max.x:t.min.x,po.y=i.normal.y>0?t.max.y:t.min.y,po.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function mp(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,c,h),a.onUploadCallback();let x;if(c instanceof Float32Array)x=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?x=s.HALF_FLOAT:x=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=s.SHORT;else if(c instanceof Uint32Array)x=s.UNSIGNED_INT;else if(c instanceof Int32Array)x=s.INT;else if(c instanceof Int8Array)x=s.BYTE;else if(c instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((x,f)=>x.start-f.start);let p=0;for(let x=1;x<u.length;x++){let f=u[p],g=u[x];g.start<=f.start+f.count+1?f.count=Math.max(f.count,g.start+g.count-f.start):(++p,u[p]=g)}u.length=p+1;for(let x=0,f=u.length;x<f;x++){let g=u[x];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var an=class s extends se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,p=e/l,x=[],f=[],g=[],m=[];for(let d=0;d<h;d++){let v=d*p-o;for(let y=0;y<c;y++){let _=y*u-r;f.push(_,-v,0),g.push(0,0,1),m.push(y/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){let y=v+c*d,_=v+c*(d+1),T=v+1+c*(d+1),M=v+1+c*d;x.push(y,_,M),x.push(_,T,M)}this.setIndex(x),this.setAttribute("position",new Et(f,3)),this.setAttribute("normal",new Et(g,3)),this.setAttribute("uv",new Et(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},gp=`#ifdef USE_ALPHAHASH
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
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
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
}`,s0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a0=`uniform bool receiveShadow;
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
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d0=`PhysicalMaterial material;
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
#endif`,p0=`struct PhysicalMaterial {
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
}`,m0=`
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w0=`#if defined( USE_POINTS_UV )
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
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tm=`float getShadowMask() {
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
}`,em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gm=`uniform sampler2D t2D;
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`#include <common>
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
}`,bm=`#if DEPTH_PACKING == 3200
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
}`,Sm=`#define DISTANCE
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
}`,Em=`#define DISTANCE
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`uniform float scale;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Cm=`#include <common>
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Im=`#define LAMBERT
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
}`,Lm=`#define LAMBERT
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
}`,Dm=`#define MATCAP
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
}`,zm=`#define MATCAP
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
}`,Um=`#define NORMAL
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
}`,Nm=`#define NORMAL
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
}`,Fm=`#define PHONG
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
}`,km=`#define PHONG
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
}`,Om=`#define STANDARD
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
}`,Bm=`#define STANDARD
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
}`,Hm=`#define TOON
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
}`,Vm=`#define TOON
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
}`,Gm=`uniform float size;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,qm=`uniform vec3 color;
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
}`,Ym=`uniform float rotation;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:gp,alphahash_pars_fragment:xp,alphamap_fragment:vp,alphamap_pars_fragment:yp,alphatest_fragment:_p,alphatest_pars_fragment:Mp,aomap_fragment:bp,aomap_pars_fragment:Sp,batching_pars_vertex:Ep,batching_vertex:wp,begin_vertex:Tp,beginnormal_vertex:Ap,bsdfs:Rp,iridescence_fragment:Cp,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:zp,color_fragment:Up,color_pars_fragment:Np,color_pars_vertex:Fp,color_vertex:kp,common:Op,cube_uv_reflection_fragment:Bp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:Vp,displacementmap_vertex:Gp,emissivemap_fragment:Wp,emissivemap_pars_fragment:Xp,colorspace_fragment:qp,colorspace_pars_fragment:Yp,envmap_fragment:Zp,envmap_common_pars_fragment:$p,envmap_pars_fragment:jp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:c0,envmap_vertex:Kp,fog_vertex:Qp,fog_pars_vertex:t0,fog_fragment:e0,fog_pars_fragment:n0,gradientmap_pars_fragment:i0,lightmap_pars_fragment:s0,lights_lambert_fragment:r0,lights_lambert_pars_fragment:o0,lights_pars_begin:a0,lights_toon_fragment:l0,lights_toon_pars_fragment:h0,lights_phong_fragment:u0,lights_phong_pars_fragment:f0,lights_physical_fragment:d0,lights_physical_pars_fragment:p0,lights_fragment_begin:m0,lights_fragment_maps:g0,lights_fragment_end:x0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:M0,map_fragment:b0,map_pars_fragment:S0,map_particle_fragment:E0,map_particle_pars_fragment:w0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:A0,morphinstance_vertex:R0,morphcolor_vertex:C0,morphnormal_vertex:P0,morphtarget_pars_vertex:I0,morphtarget_vertex:L0,normal_fragment_begin:D0,normal_fragment_maps:z0,normal_pars_fragment:U0,normal_pars_vertex:N0,normal_vertex:F0,normalmap_pars_fragment:k0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:H0,iridescence_pars_fragment:V0,opaque_fragment:G0,packing:W0,premultiplied_alpha_fragment:X0,project_vertex:q0,dithering_fragment:Y0,dithering_pars_fragment:Z0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:j0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:K0,shadowmap_vertex:Q0,shadowmask_pars_fragment:tm,skinbase_vertex:em,skinning_pars_vertex:nm,skinning_vertex:im,skinnormal_vertex:sm,specularmap_fragment:rm,specularmap_pars_fragment:om,tonemapping_fragment:am,tonemapping_pars_fragment:cm,transmission_fragment:lm,transmission_pars_fragment:hm,uv_pars_fragment:um,uv_pars_vertex:fm,uv_vertex:dm,worldpos_vertex:pm,background_vert:mm,background_frag:gm,backgroundCube_vert:xm,backgroundCube_frag:vm,cube_vert:ym,cube_frag:_m,depth_vert:Mm,depth_frag:bm,distanceRGBA_vert:Sm,distanceRGBA_frag:Em,equirect_vert:wm,equirect_frag:Tm,linedashed_vert:Am,linedashed_frag:Rm,meshbasic_vert:Cm,meshbasic_frag:Pm,meshlambert_vert:Im,meshlambert_frag:Lm,meshmatcap_vert:Dm,meshmatcap_frag:zm,meshnormal_vert:Um,meshnormal_frag:Nm,meshphong_vert:Fm,meshphong_frag:km,meshphysical_vert:Om,meshphysical_frag:Bm,meshtoon_vert:Hm,meshtoon_frag:Vm,points_vert:Gm,points_frag:Wm,shadow_vert:Xm,shadow_frag:qm,sprite_vert:Ym,sprite_frag:Zm},wt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},ti={basic:{uniforms:fn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:fn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:fn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:fn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:fn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:fn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:fn([wt.points,wt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:fn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:fn([wt.common,wt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:fn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:fn([wt.sprite,wt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:fn([wt.common,wt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:fn([wt.lights,wt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};ti.physical={uniforms:fn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var mo={r:0,b:0,g:0},Ki=new Ye,$m=new te;function jm(s,t,e,n,i,r,o){let a=new zt(0),l=r===!0?0:1,c,h,u=null,p=0,x=null;function f(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function g(v){let y=!1,_=f(v);_===null?d(a,l):_&&_.isColor&&(d(_,1),y=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,y){let _=f(y);_&&(_.isCubeTexture||_.mapping===Jo)?(h===void 0&&(h=new Gt(new pn(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Hs(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ki.copy(y.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($m.makeRotationFromEuler(Ki)),h.material.toneMapped=me.getTransfer(_.colorSpace)!==_e,(u!==_||p!==_.version||x!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,p=_.version,x=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Gt(new an(2,2),new zn({name:"BackgroundMaterial",uniforms:Hs(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=me.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||p!==_.version||x!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,p=_.version,x=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,y){v.getRGB(mo,ef(s)),n.buffers.color.setClear(mo.r,mo.g,mo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(a,l)},render:g,addToRenderList:m}}function Jm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,o=!1;function a(b,C,U,I,R){let F=!1,P=u(I,U,C);r!==P&&(r=P,c(r.object)),F=x(b,I,U,R),F&&f(b,I,U,R),R!==null&&t.update(R,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(b,C,U,I),R!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,C,U){let I=U.wireframe===!0,R=n[b.id];R===void 0&&(R={},n[b.id]=R);let F=R[C.id];F===void 0&&(F={},R[C.id]=F);let P=F[I];return P===void 0&&(P=p(l()),F[I]=P),P}function p(b){let C=[],U=[],I=[];for(let R=0;R<e;R++)C[R]=0,U[R]=0,I[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:I,object:b,attributes:{},index:null}}function x(b,C,U,I){let R=r.attributes,F=C.attributes,P=0,L=U.getAttributes();for(let A in L)if(L[A].location>=0){let G=R[A],W=F[A];if(W===void 0&&(A==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),A==="instanceColor"&&b.instanceColor&&(W=b.instanceColor)),G===void 0||G.attribute!==W||W&&G.data!==W.data)return!0;P++}return r.attributesNum!==P||r.index!==I}function f(b,C,U,I){let R={},F=C.attributes,P=0,L=U.getAttributes();for(let A in L)if(L[A].location>=0){let G=F[A];G===void 0&&(A==="instanceMatrix"&&b.instanceMatrix&&(G=b.instanceMatrix),A==="instanceColor"&&b.instanceColor&&(G=b.instanceColor));let W={};W.attribute=G,G&&G.data&&(W.data=G.data),R[A]=W,P++}r.attributes=R,r.attributesNum=P,r.index=I}function g(){let b=r.newAttributes;for(let C=0,U=b.length;C<U;C++)b[C]=0}function m(b){d(b,0)}function d(b,C){let U=r.newAttributes,I=r.enabledAttributes,R=r.attributeDivisors;U[b]=1,I[b]===0&&(s.enableVertexAttribArray(b),I[b]=1),R[b]!==C&&(s.vertexAttribDivisor(b,C),R[b]=C)}function v(){let b=r.newAttributes,C=r.enabledAttributes;for(let U=0,I=C.length;U<I;U++)C[U]!==b[U]&&(s.disableVertexAttribArray(U),C[U]=0)}function y(b,C,U,I,R,F,P){P===!0?s.vertexAttribIPointer(b,C,U,R,F):s.vertexAttribPointer(b,C,U,I,R,F)}function _(b,C,U,I){g();let R=I.attributes,F=U.getAttributes(),P=C.defaultAttributeValues;for(let L in F){let A=F[L];if(A.location>=0){let k=R[L];if(k===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(k=b.instanceColor)),k!==void 0){let G=k.normalized,W=k.itemSize,K=t.get(k);if(K===void 0)continue;let tt=K.buffer,B=K.type,Q=K.bytesPerElement,Y=B===s.INT||B===s.UNSIGNED_INT||k.gpuType===zl;if(k.isInterleavedBufferAttribute){let j=k.data,lt=j.stride,dt=k.offset;if(j.isInstancedInterleavedBuffer){for(let pt=0;pt<A.locationSize;pt++)d(A.location+pt,j.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pt=0;pt<A.locationSize;pt++)m(A.location+pt);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let pt=0;pt<A.locationSize;pt++)y(A.location+pt,W/A.locationSize,B,G,lt*Q,(dt+W/A.locationSize*pt)*Q,Y)}else{if(k.isInstancedBufferAttribute){for(let j=0;j<A.locationSize;j++)d(A.location+j,k.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let j=0;j<A.locationSize;j++)m(A.location+j);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let j=0;j<A.locationSize;j++)y(A.location+j,W/A.locationSize,B,G,W*Q,W/A.locationSize*j*Q,Y)}}else if(P!==void 0){let G=P[L];if(G!==void 0)switch(G.length){case 2:s.vertexAttrib2fv(A.location,G);break;case 3:s.vertexAttrib3fv(A.location,G);break;case 4:s.vertexAttrib4fv(A.location,G);break;default:s.vertexAttrib1fv(A.location,G)}}}}v()}function T(){w();for(let b in n){let C=n[b];for(let U in C){let I=C[U];for(let R in I)h(I[R].object),delete I[R];delete C[U]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let U in C){let I=C[U];for(let R in I)h(I[R].object),delete I[R];delete C[U]}delete n[b.id]}function E(b){for(let C in n){let U=n[C];if(U[b.id]===void 0)continue;let I=U[b.id];for(let R in I)h(I[R].object),delete I[R];delete U[b.id]}}function w(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:w,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function Km(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let x=0;for(let f=0;f<u;f++)x+=h[f];e.update(x,n,1)}function l(c,h,u,p){if(u===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let f=0;f<c.length;f++)o(c[f],h[f],p[f]);else{x.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g]*p[g];e.update(f,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Qm(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Wn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let w=E===ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==xi&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ni&&!w)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),x=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=f>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:x,maxVertexTextures:f,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:T,maxSamples:M}}function tg(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Gn,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let x=u.length!==0||p||n!==0||i;return i=p,n=u.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,x){let f=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,d=s.get(u);if(!i||f===null||f.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,y=v*4,_=d.clippingState||null;l.value=_,_=h(f,p,y,x);for(let T=0;T!==y;++T)_[T]=e[T];d.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,x,f){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,f!==!0||m===null){let d=x+g*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,_=x;y!==g;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function eg(s){let t=new WeakMap;function e(o,a){return a===_c?o.mapping=Ns:a===Mc&&(o.mapping=Fs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_c||a===Mc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new el(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Vs=class extends Oo{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Cs=4,eu=[.125,.215,.35,.446,.526,.582],is=20,ic=new Vs,nu=new zt,sc=null,rc=0,oc=0,ac=!1,ts=(1+Math.sqrt(5))/2,As=1/ts,iu=[new X(-ts,As,0),new X(ts,As,0),new X(-As,0,ts),new X(As,0,ts),new X(0,ts,-As),new X(0,ts,As),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Gs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){sc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sc,rc,oc),this._renderer.xr.enabled=ac,t.scissorTest=!1,go(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ns||t.mapping===Fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:ls,format:Wn,colorSpace:Zs,depthBuffer:!1},i=su(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=su(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ng(r)),this._blurMaterial=ig(r,t,e)}return i}_compileMaterial(t){let e=new Gt(this._lodPlanes[0],t);this._renderer.compile(e,ic)}_sceneToCubeUV(t,e,n,i){let a=new dn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(nu),h.toneMapping=Ni,h.autoClear=!1;let x=new Le({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),f=new Gt(new pn,x),g=!1,m=t.background;m?m.isColor&&(x.color.copy(m),t.background=null,g=!0):(x.color.copy(nu),g=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):v===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let y=this._cubeSize;go(i,v*y,d>2?y:0,y,y),h.setRenderTarget(i),g&&h.render(f,a),h.render(t,a)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ns||t.mapping===Fs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ru());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;go(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ic)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=iu[(i-r-1)%iu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Gt(this._lodPlanes[i],c),p=c.uniforms,x=this._sizeLods[n]-1,f=isFinite(r)?Math.PI/(2*x):2*Math.PI/(2*is-1),g=r/f,m=isFinite(r)?1+Math.floor(h*g):is;m>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${is}`);let d=[],v=0;for(let E=0;E<is;++E){let w=E/g,S=Math.exp(-w*w/2);d.push(S),E===0?v+=S:E<m&&(v+=2*S)}for(let E=0;E<d.length;E++)d[E]=d[E]/v;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:y}=this;p.dTheta.value=f,p.mipInt.value=y-n;let _=this._sizeLods[i],T=3*_*(i>y-Cs?i-y+Cs:0),M=4*(this._cubeSize-_);go(e,T,M,3*_,2*_),l.setRenderTarget(e),l.render(u,ic)}};function ng(s){let t=[],e=[],n=[],i=s,r=s-Cs+1+eu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Cs?l=eu[o-s+Cs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],x=6,f=6,g=3,m=2,d=1,v=new Float32Array(g*f*x),y=new Float32Array(m*f*x),_=new Float32Array(d*f*x);for(let M=0;M<x;M++){let E=M%3*2/3-1,w=M>2?0:-1,S=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];v.set(S,g*f*M),y.set(p,m*f*M);let b=[M,M,M,M,M,M];_.set(b,d*f*M)}let T=new se;T.setAttribute("position",new Fe(v,g)),T.setAttribute("uv",new Fe(y,m)),T.setAttribute("faceIndex",new Fe(_,d)),t.push(T),i>Cs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function su(s,t,e){let n=new qn(s,t,e);return n.texture.mapping=Jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function go(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function ig(s,t,e){let n=new Float32Array(is),i=new X(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function ru(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function ou(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Gl(){return`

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
	`}function sg(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===_c||l===Mc,h=l===Ns||l===Fs;if(c||h){let u=t.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Gs(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let x=a.image;return c&&x&&x.height>0||h&&x&&i(x)?(e===null&&(e=new Gs(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function og(s,t,e,n){let i={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let f in p.attributes)t.remove(p.attributes[f]);for(let f in p.morphAttributes){let g=p.morphAttributes[f];for(let m=0,d=g.length;m<d;m++)t.remove(g[m])}p.removeEventListener("dispose",o),delete i[p.id];let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return i[p.id]===!0||(p.addEventListener("dispose",o),i[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let f in p)t.update(p[f],s.ARRAY_BUFFER);let x=u.morphAttributes;for(let f in x){let g=x[f];for(let m=0,d=g.length;m<d;m++)t.update(g[m],s.ARRAY_BUFFER)}}function c(u){let p=[],x=u.index,f=u.attributes.position,g=0;if(x!==null){let v=x.array;g=x.version;for(let y=0,_=v.length;y<_;y+=3){let T=v[y+0],M=v[y+1],E=v[y+2];p.push(T,M,M,E,E,T)}}else if(f!==void 0){let v=f.array;g=f.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let T=y+0,M=y+1,E=y+2;p.push(T,M,M,E,E,T)}}else return;let m=new(Qu(p)?ko:Fo)(p,1);m.version=g;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let p=r.get(u);if(p){let x=u.index;x!==null&&p.version<x.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ag(s,t,e){let n;function i(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,x){s.drawElements(n,x,r,p*o),e.update(x,n,1)}function c(p,x,f){f!==0&&(s.drawElementsInstanced(n,x,r,p*o,f),e.update(x,n,f))}function h(p,x,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,r,p,0,f);let m=0;for(let d=0;d<f;d++)m+=x[d];e.update(m,n,1)}function u(p,x,f,g){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/o,x[d],g[d]);else{m.multiDrawElementsInstancedWEBGL(n,x,0,r,p,0,g,0,f);let d=0;for(let v=0;v<f;v++)d+=x[v]*g[v];e.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function lg(s,t,e){let n=new WeakMap,i=new Se;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let x=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;x===!0&&(y=1),f===!0&&(y=2),g===!0&&(y=3);let _=a.attributes.position.count*y,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*T*4*u),E=new No(M,_,T,u);E.type=ni,E.needsUpdate=!0;let w=y*4;for(let b=0;b<u;b++){let C=m[b],U=d[b],I=v[b],R=_*T*4*b;for(let F=0;F<C.count;F++){let P=F*w;x===!0&&(i.fromBufferAttribute(C,F),M[R+P+0]=i.x,M[R+P+1]=i.y,M[R+P+2]=i.z,M[R+P+3]=0),f===!0&&(i.fromBufferAttribute(U,F),M[R+P+4]=i.x,M[R+P+5]=i.y,M[R+P+6]=i.z,M[R+P+7]=0),g===!0&&(i.fromBufferAttribute(I,F),M[R+P+8]=i.x,M[R+P+9]=i.y,M[R+P+10]=i.z,M[R+P+11]=I.itemSize===4?i.w:1)}}p={count:u,texture:E,size:new ie(_,T)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let x=0;for(let g=0;g<c.length;g++)x+=c[g];let f=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function hg(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;i.get(p)!==c&&(p.update(),i.set(p,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Ho=class extends En{constructor(t,e,n,i,r,o,a,l,c,h=Ls){if(h!==Ls&&h!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ls&&(n=ss),n===void 0&&h===Os&&(n=ks),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Pn,this.minFilter=l!==void 0?l:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},sf=new En,au=new Ho(1,1),rf=new No,of=new Qc,af=new Bo,cu=[],lu=[],hu=new Float32Array(16),uu=new Float32Array(9),fu=new Float32Array(4);function $s(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=cu[i];if(r===void 0&&(r=new Float32Array(i),cu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ve(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ge(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Qo(s,t){let e=lu[t];e===void 0&&(e=new Int32Array(t),lu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ug(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2fv(this.addr,t),Ge(e,t)}}function dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;s.uniform3fv(this.addr,t),Ge(e,t)}}function pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4fv(this.addr,t),Ge(e,t)}}function mg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;fu.set(n),s.uniformMatrix2fv(this.addr,!1,fu),Ge(e,n)}}function gg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;uu.set(n),s.uniformMatrix3fv(this.addr,!1,uu),Ge(e,n)}}function xg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;hu.set(n),s.uniformMatrix4fv(this.addr,!1,hu),Ge(e,n)}}function vg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function yg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2iv(this.addr,t),Ge(e,t)}}function _g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3iv(this.addr,t),Ge(e,t)}}function Mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4iv(this.addr,t),Ge(e,t)}}function bg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2uiv(this.addr,t),Ge(e,t)}}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3uiv(this.addr,t),Ge(e,t)}}function wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4uiv(this.addr,t),Ge(e,t)}}function Tg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(au.compareFunction=Ju,r=au):r=sf,e.setTexture2D(t||r,i)}function Ag(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||of,i)}function Rg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||af,i)}function Cg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||rf,i)}function Pg(s){switch(s){case 5126:return ug;case 35664:return fg;case 35665:return dg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return vg;case 35667:case 35671:return yg;case 35668:case 35672:return _g;case 35669:case 35673:return Mg;case 5125:return bg;case 36294:return Sg;case 36295:return Eg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}function Ig(s,t){s.uniform1fv(this.addr,t)}function Lg(s,t){let e=$s(t,this.size,2);s.uniform2fv(this.addr,e)}function Dg(s,t){let e=$s(t,this.size,3);s.uniform3fv(this.addr,e)}function zg(s,t){let e=$s(t,this.size,4);s.uniform4fv(this.addr,e)}function Ug(s,t){let e=$s(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ng(s,t){let e=$s(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Fg(s,t){let e=$s(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function kg(s,t){s.uniform1iv(this.addr,t)}function Og(s,t){s.uniform2iv(this.addr,t)}function Bg(s,t){s.uniform3iv(this.addr,t)}function Hg(s,t){s.uniform4iv(this.addr,t)}function Vg(s,t){s.uniform1uiv(this.addr,t)}function Gg(s,t){s.uniform2uiv(this.addr,t)}function Wg(s,t){s.uniform3uiv(this.addr,t)}function Xg(s,t){s.uniform4uiv(this.addr,t)}function qg(s,t,e){let n=this.cache,i=t.length,r=Qo(e,i);Ve(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||sf,r[o])}function Yg(s,t,e){let n=this.cache,i=t.length,r=Qo(e,i);Ve(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||of,r[o])}function Zg(s,t,e){let n=this.cache,i=t.length,r=Qo(e,i);Ve(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||af,r[o])}function $g(s,t,e){let n=this.cache,i=t.length,r=Qo(e,i);Ve(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||rf,r[o])}function jg(s){switch(s){case 5126:return Ig;case 35664:return Lg;case 35665:return Dg;case 35666:return zg;case 35674:return Ug;case 35675:return Ng;case 35676:return Fg;case 5124:case 35670:return kg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return Hg;case 5125:return Vg;case 36294:return Gg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return $g}}var nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}},il=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jg(e.type)}},sl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},cc=/(\w+)(\])?(\[|\.)?/g;function du(s,t){s.seq.push(t),s.map[t.id]=t}function Jg(s,t,e){let n=s.name,i=n.length;for(cc.lastIndex=0;;){let r=cc.exec(n),o=cc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){du(e,c===void 0?new nl(a,s,t):new il(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new sl(a),du(e,u)),e=u}}}var zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Jg(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function pu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Kg=37297,Qg=0;function tx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var mu=new ne;function ex(s){me._getMatrix(mu,me.workingColorSpace,s);let t=`mat3( ${mu.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(s)){case Ko:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function gu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+tx(s.getShaderSource(t),o)}else return i}function nx(s,t){let e=ex(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ix(s,t){let e;switch(t){case Pd:e="Linear";break;case Id:e="Reinhard";break;case Ld:e="Cineon";break;case Dl:e="ACESFilmic";break;case zd:e="AgX";break;case Ud:e="Neutral";break;case Dd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xo=new X;function sx(){me.getLuminanceCoefficients(xo);let s=xo.x.toFixed(4),t=xo.y.toFixed(4),e=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function ox(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ax(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Er(s){return s!==""}function xu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(s){return s.replace(cx,hx)}var lx=new Map;function hx(s,t){let e=ee[t];if(e===void 0){let n=lx.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rl(e)}var ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(s){return s.replace(ux,fx)}function fx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function _u(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function dx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Bu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Il?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function px(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ns:case Fs:t="ENVMAP_TYPE_CUBE";break;case Jo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mx(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Fs:t="ENVMAP_MODE_REFRACTION";break}return t}function gx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ll:t="ENVMAP_BLENDING_MULTIPLY";break;case Rd:t="ENVMAP_BLENDING_MIX";break;case Cd:t="ENVMAP_BLENDING_ADD";break}return t}function xx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function vx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=dx(e),c=px(e),h=mx(e),u=gx(e),p=xx(e),x=rx(e),f=ox(r),g=i.createProgram(),m,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Er).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Er).join(`
`),d.length>0&&(d+=`
`)):(m=[_u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),d=[_u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?ee.tonemapping_pars_fragment:"",e.toneMapping!==Ni?ix("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,nx("linearToOutputTexel",e.outputColorSpace),sx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Er).join(`
`)),o=rl(o),o=xu(o,e),o=vu(o,e),a=rl(a),a=xu(a,e),a=vu(a,e),o=yu(o),a=yu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=v+m+o,_=v+d+a,T=pu(i,i.VERTEX_SHADER,y),M=pu(i,i.FRAGMENT_SHADER,_);i.attachShader(g,T),i.attachShader(g,M),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(C){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(g).trim(),I=i.getShaderInfoLog(T).trim(),R=i.getShaderInfoLog(M).trim(),F=!0,P=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,T,M);else{let L=gu(i,T,"vertex"),A=gu(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+L+`
`+A)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(I===""||R==="")&&(P=!1);P&&(C.diagnostics={runnable:F,programLog:U,vertexShader:{log:I,prefix:m},fragmentShader:{log:R,prefix:d}})}i.deleteShader(T),i.deleteShader(M),w=new zs(i,g),S=ax(i,g)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(g,Kg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=M,this}var yx=0,ol=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new al(t),e.set(t,n)),n}},al=class{constructor(t){this.id=yx++,this.code=t,this.usedTimes=0}};function _x(s,t,e,n,i,r,o){let a=new Ar,l=new ol,c=new Set,h=[],u=i.logarithmicDepthBuffer,p=i.vertexTextures,x=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,C,U,I){let R=U.fog,F=I.geometry,P=S.isMeshStandardMaterial?U.environment:null,L=(S.isMeshStandardMaterial?e:t).get(S.envMap||P),A=L&&L.mapping===Jo?L.image.height:null,k=f[S.type];S.precision!==null&&(x=i.getMaxPrecision(S.precision),x!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",x,"instead."));let G=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,W=G!==void 0?G.length:0,K=0;F.morphAttributes.position!==void 0&&(K=1),F.morphAttributes.normal!==void 0&&(K=2),F.morphAttributes.color!==void 0&&(K=3);let tt,B,Q,Y;if(k){let pe=ti[k];tt=pe.vertexShader,B=pe.fragmentShader}else tt=S.vertexShader,B=S.fragmentShader,l.update(S),Q=l.getVertexShaderID(S),Y=l.getFragmentShaderID(S);let j=s.getRenderTarget(),lt=s.state.buffers.depth.getReversed(),dt=I.isInstancedMesh===!0,pt=I.isBatchedMesh===!0,yt=!!S.map,Pt=!!S.matcap,qt=!!L,q=!!S.aoMap,he=!!S.lightMap,Ot=!!S.bumpMap,Wt=!!S.normalMap,kt=!!S.displacementMap,de=!!S.emissiveMap,Ht=!!S.metalnessMap,O=!!S.roughnessMap,D=S.anisotropy>0,nt=S.clearcoat>0,ht=S.dispersion>0,ft=S.iridescence>0,ct=S.sheen>0,Nt=S.transmission>0,St=D&&!!S.anisotropyMap,At=nt&&!!S.clearcoatMap,ue=nt&&!!S.clearcoatNormalMap,xt=nt&&!!S.clearcoatRoughnessMap,Ct=ft&&!!S.iridescenceMap,Xt=ft&&!!S.iridescenceThicknessMap,Zt=ct&&!!S.sheenColorMap,It=ct&&!!S.sheenRoughnessMap,ce=!!S.specularMap,jt=!!S.specularColorMap,Vt=!!S.specularIntensityMap,Z=Nt&&!!S.transmissionMap,gt=Nt&&!!S.thicknessMap,at=!!S.gradientMap,ut=!!S.alphaMap,Rt=S.alphaTest>0,_t=!!S.alphaHash,Kt=!!S.extensions,Ee=Ni;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ee=s.toneMapping);let Ce={shaderID:k,shaderType:S.type,shaderName:S.name,vertexShader:tt,fragmentShader:B,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:x,batching:pt,batchingColor:pt&&I._colorsTexture!==null,instancing:dt,instancingColor:dt&&I.instanceColor!==null,instancingMorph:dt&&I.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:j===null?s.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Zs,alphaToCoverage:!!S.alphaToCoverage,map:yt,matcap:Pt,envMap:qt,envMapMode:qt&&L.mapping,envMapCubeUVHeight:A,aoMap:q,lightMap:he,bumpMap:Ot,normalMap:Wt,displacementMap:p&&kt,emissiveMap:de,normalMapObjectSpace:Wt&&S.normalMapType===kd,normalMapTangentSpace:Wt&&S.normalMapType===Vl,metalnessMap:Ht,roughnessMap:O,anisotropy:D,anisotropyMap:St,clearcoat:nt,clearcoatMap:At,clearcoatNormalMap:ue,clearcoatRoughnessMap:xt,dispersion:ht,iridescence:ft,iridescenceMap:Ct,iridescenceThicknessMap:Xt,sheen:ct,sheenColorMap:Zt,sheenRoughnessMap:It,specularMap:ce,specularColorMap:jt,specularIntensityMap:Vt,transmission:Nt,transmissionMap:Z,thicknessMap:gt,gradientMap:at,opaque:S.transparent===!1&&S.blending===Is&&S.alphaToCoverage===!1,alphaMap:ut,alphaTest:Rt,alphaHash:_t,combine:S.combine,mapUv:yt&&g(S.map.channel),aoMapUv:q&&g(S.aoMap.channel),lightMapUv:he&&g(S.lightMap.channel),bumpMapUv:Ot&&g(S.bumpMap.channel),normalMapUv:Wt&&g(S.normalMap.channel),displacementMapUv:kt&&g(S.displacementMap.channel),emissiveMapUv:de&&g(S.emissiveMap.channel),metalnessMapUv:Ht&&g(S.metalnessMap.channel),roughnessMapUv:O&&g(S.roughnessMap.channel),anisotropyMapUv:St&&g(S.anisotropyMap.channel),clearcoatMapUv:At&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:ue&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:It&&g(S.sheenRoughnessMap.channel),specularMapUv:ce&&g(S.specularMap.channel),specularColorMapUv:jt&&g(S.specularColorMap.channel),specularIntensityMapUv:Vt&&g(S.specularIntensityMap.channel),transmissionMapUv:Z&&g(S.transmissionMap.channel),thicknessMapUv:gt&&g(S.thicknessMap.channel),alphaMapUv:ut&&g(S.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Wt||D),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(yt||ut),fog:!!R,useFog:S.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:lt,skinning:I.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:K,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ee,decodeVideoTexture:yt&&S.map.isVideoTexture===!0&&me.getTransfer(S.map.colorSpace)===_e,decodeVideoTextureEmissive:de&&S.emissiveMap.isVideoTexture===!0&&me.getTransfer(S.emissiveMap.colorSpace)===_e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ne,flipSided:S.side===on,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Kt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&S.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function d(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)b.push(C),b.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(v(b,S),y(b,S),b.push(s.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let b=f[S.type],C;if(b){let U=ti[b];C=hp.clone(U.uniforms)}else C=S.uniforms;return C}function T(S,b){let C;for(let U=0,I=h.length;U<I;U++){let R=h[U];if(R.cacheKey===b){C=R,++C.usedTimes;break}}return C===void 0&&(C=new vx(s,b,S,r),h.push(C)),C}function M(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:T,releaseProgram:M,releaseShaderCache:E,programs:h,dispose:w}}function Mx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function bx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Mu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function bu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,p,x,f,g,m){let d=s[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:x,groupOrder:f,renderOrder:u.renderOrder,z:g,group:m},s[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=x,d.groupOrder=f,d.renderOrder=u.renderOrder,d.z=g,d.group=m),t++,d}function a(u,p,x,f,g,m){let d=o(u,p,x,f,g,m);x.transmission>0?n.push(d):x.transparent===!0?i.push(d):e.push(d)}function l(u,p,x,f,g,m){let d=o(u,p,x,f,g,m);x.transmission>0?n.unshift(d):x.transparent===!0?i.unshift(d):e.unshift(d)}function c(u,p){e.length>1&&e.sort(u||bx),n.length>1&&n.sort(p||Mu),i.length>1&&i.sort(p||Mu)}function h(){for(let u=t,p=s.length;u<p;u++){let x=s[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Sx(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new bu,s.set(n,[o])):i>=r.length?(o=new bu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ex(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new zt};break;case"SpotLight":e={position:new X,direction:new X,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new X,halfWidth:new X,halfHeight:new X};break}return s[t.id]=e,e}}}function wx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Tx=0;function Ax(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Rx(s){let t=new Ex,e=wx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let i=new X,r=new te,o=new te;function a(c){let h=0,u=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let x=0,f=0,g=0,m=0,d=0,v=0,y=0,_=0,T=0,M=0,E=0;c.sort(Ax);for(let S=0,b=c.length;S<b;S++){let C=c[S],U=C.color,I=C.intensity,R=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*I,u+=U.g*I,p+=U.b*I;else if(C.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(C.sh.coefficients[P],I);E++}else if(C.isDirectionalLight){let P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let L=C.shadow,A=e.get(C);A.shadowIntensity=L.intensity,A.shadowBias=L.bias,A.shadowNormalBias=L.normalBias,A.shadowRadius=L.radius,A.shadowMapSize=L.mapSize,n.directionalShadow[x]=A,n.directionalShadowMap[x]=F,n.directionalShadowMatrix[x]=C.shadow.matrix,v++}n.directional[x]=P,x++}else if(C.isSpotLight){let P=t.get(C);P.position.setFromMatrixPosition(C.matrixWorld),P.color.copy(U).multiplyScalar(I),P.distance=R,P.coneCos=Math.cos(C.angle),P.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),P.decay=C.decay,n.spot[g]=P;let L=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,L.updateMatrices(C),C.castShadow&&M++),n.spotLightMatrix[g]=L.matrix,C.castShadow){let A=e.get(C);A.shadowIntensity=L.intensity,A.shadowBias=L.bias,A.shadowNormalBias=L.normalBias,A.shadowRadius=L.radius,A.shadowMapSize=L.mapSize,n.spotShadow[g]=A,n.spotShadowMap[g]=F,_++}g++}else if(C.isRectAreaLight){let P=t.get(C);P.color.copy(U).multiplyScalar(I),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=P,m++}else if(C.isPointLight){let P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),P.distance=C.distance,P.decay=C.decay,C.castShadow){let L=C.shadow,A=e.get(C);A.shadowIntensity=L.intensity,A.shadowBias=L.bias,A.shadowNormalBias=L.normalBias,A.shadowRadius=L.radius,A.shadowMapSize=L.mapSize,A.shadowCameraNear=L.camera.near,A.shadowCameraFar=L.camera.far,n.pointShadow[f]=A,n.pointShadowMap[f]=F,n.pointShadowMatrix[f]=C.shadow.matrix,y++}n.point[f]=P,f++}else if(C.isHemisphereLight){let P=t.get(C);P.skyColor.copy(C.color).multiplyScalar(I),P.groundColor.copy(C.groundColor).multiplyScalar(I),n.hemi[d]=P,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let w=n.hash;(w.directionalLength!==x||w.pointLength!==f||w.spotLength!==g||w.rectAreaLength!==m||w.hemiLength!==d||w.numDirectionalShadows!==v||w.numPointShadows!==y||w.numSpotShadows!==_||w.numSpotMaps!==T||w.numLightProbes!==E)&&(n.directional.length=x,n.spot.length=g,n.rectArea.length=m,n.point.length=f,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+T-M,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=E,w.directionalLength=x,w.pointLength=f,w.spotLength=g,w.rectAreaLength=m,w.hemiLength=d,w.numDirectionalShadows=v,w.numPointShadows=y,w.numSpotShadows=_,w.numSpotMaps=T,w.numLightProbes=E,n.version=Tx++)}function l(c,h){let u=0,p=0,x=0,f=0,g=0,m=h.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){let y=c[d];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[x];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),x++}else if(y.isRectAreaLight){let _=n.rectArea[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),f++}else if(y.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Su(s){let t=new Rx(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Cx(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Su(s),t.set(i,[a])):r>=o.length?(a=new Su(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Cr=class extends Yn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends Yn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Px=`void main() {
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
}`;function Lx(s,t,e){let n=new Rr,i=new ie,r=new ie,o=new Se,a=new Cr({depthPacking:Hl}),l=new cl,c={},h=e.maxTextureSize,u={[Fi]:on,[on]:Fi,[Ne]:Ne},p=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Px,fragmentShader:Ix}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let f=new se;f.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Gt(f,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bu;let d=this.type;this.render=function(M,E,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let S=s.getRenderTarget(),b=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Ui),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=d!==fi&&this.type===fi,R=d===fi&&this.type!==fi;for(let F=0,P=M.length;F<P;F++){let L=M[F],A=L.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;i.copy(A.mapSize);let k=A.getFrameExtents();if(i.multiply(k),r.copy(A.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/k.x),i.x=r.x*k.x,A.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/k.y),i.y=r.y*k.y,A.mapSize.y=r.y)),A.map===null||I===!0||R===!0){let W=this.type!==fi?{minFilter:Pn,magFilter:Pn}:{};A.map!==null&&A.map.dispose(),A.map=new qn(i.x,i.y,W),A.map.texture.name=L.name+".shadowMap",A.camera.updateProjectionMatrix()}s.setRenderTarget(A.map),s.clear();let G=A.getViewportCount();for(let W=0;W<G;W++){let K=A.getViewport(W);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),U.viewport(o),A.updateMatrices(L,W),n=A.getFrustum(),_(E,w,A.camera,L,this.type)}A.isPointLightShadow!==!0&&this.type===fi&&v(A,w),A.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(S,b,C)};function v(M,E){let w=t.update(g);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,x.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new qn(i.x,i.y)),p.uniforms.shadow_pass.value=M.map.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(E,null,w,p,g,null),x.uniforms.shadow_pass.value=M.mapPass.texture,x.uniforms.resolution.value=M.mapSize,x.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(E,null,w,x,g,null)}function y(M,E,w,S){let b=null,C=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)b=C;else if(b=w.isPointLight===!0?l:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let U=b.uuid,I=E.uuid,R=c[U];R===void 0&&(R={},c[U]=R);let F=R[I];F===void 0&&(F=b.clone(),R[I]=F,E.addEventListener("dispose",T)),b=F}if(b.visible=E.visible,b.wireframe=E.wireframe,S===fi?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=s.properties.get(b);U.light=w}return b}function _(M,E,w,S,b){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===fi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let I=t.update(M),R=M.material;if(Array.isArray(R)){let F=I.groups;for(let P=0,L=F.length;P<L;P++){let A=F[P],k=R[A.materialIndex];if(k&&k.visible){let G=y(M,k,S,b);M.onBeforeShadow(s,M,E,w,I,G,A),s.renderBufferDirect(w,null,I,G,M,A),M.onAfterShadow(s,M,E,w,I,G,A)}}}else if(R.visible){let F=y(M,R,S,b);M.onBeforeShadow(s,M,E,w,I,F,null),s.renderBufferDirect(w,null,I,F,M,null),M.onAfterShadow(s,M,E,w,I,F,null)}}let U=M.children;for(let I=0,R=U.length;I<R;I++)_(U[I],E,w,S,b)}function T(M){M.target.removeEventListener("dispose",T);for(let w in c){let S=c[w],b=M.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var Dx={[dc]:pc,[mc]:vc,[gc]:yc,[Us]:xc,[pc]:dc,[vc]:mc,[yc]:gc,[xc]:Us};function zx(s,t){function e(){let Z=!1,gt=new Se,at=null,ut=new Se(0,0,0,0);return{setMask:function(Rt){at!==Rt&&!Z&&(s.colorMask(Rt,Rt,Rt,Rt),at=Rt)},setLocked:function(Rt){Z=Rt},setClear:function(Rt,_t,Kt,Ee,Ce){Ce===!0&&(Rt*=Ee,_t*=Ee,Kt*=Ee),gt.set(Rt,_t,Kt,Ee),ut.equals(gt)===!1&&(s.clearColor(Rt,_t,Kt,Ee),ut.copy(gt))},reset:function(){Z=!1,at=null,ut.set(-1,0,0,0)}}}function n(){let Z=!1,gt=!1,at=null,ut=null,Rt=null;return{setReversed:function(_t){if(gt!==_t){let Kt=t.get("EXT_clip_control");gt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT);let Ee=Rt;Rt=null,this.setClear(Ee)}gt=_t},getReversed:function(){return gt},setTest:function(_t){_t?j(s.DEPTH_TEST):lt(s.DEPTH_TEST)},setMask:function(_t){at!==_t&&!Z&&(s.depthMask(_t),at=_t)},setFunc:function(_t){if(gt&&(_t=Dx[_t]),ut!==_t){switch(_t){case dc:s.depthFunc(s.NEVER);break;case pc:s.depthFunc(s.ALWAYS);break;case mc:s.depthFunc(s.LESS);break;case Us:s.depthFunc(s.LEQUAL);break;case gc:s.depthFunc(s.EQUAL);break;case xc:s.depthFunc(s.GEQUAL);break;case vc:s.depthFunc(s.GREATER);break;case yc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ut=_t}},setLocked:function(_t){Z=_t},setClear:function(_t){Rt!==_t&&(gt&&(_t=1-_t),s.clearDepth(_t),Rt=_t)},reset:function(){Z=!1,at=null,ut=null,Rt=null,gt=!1}}}function i(){let Z=!1,gt=null,at=null,ut=null,Rt=null,_t=null,Kt=null,Ee=null,Ce=null;return{setTest:function(pe){Z||(pe?j(s.STENCIL_TEST):lt(s.STENCIL_TEST))},setMask:function(pe){gt!==pe&&!Z&&(s.stencilMask(pe),gt=pe)},setFunc:function(pe,hn,un){(at!==pe||ut!==hn||Rt!==un)&&(s.stencilFunc(pe,hn,un),at=pe,ut=hn,Rt=un)},setOp:function(pe,hn,un){(_t!==pe||Kt!==hn||Ee!==un)&&(s.stencilOp(pe,hn,un),_t=pe,Kt=hn,Ee=un)},setLocked:function(pe){Z=pe},setClear:function(pe){Ce!==pe&&(s.clearStencil(pe),Ce=pe)},reset:function(){Z=!1,gt=null,at=null,ut=null,Rt=null,_t=null,Kt=null,Ee=null,Ce=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,x=[],f=null,g=!1,m=null,d=null,v=null,y=null,_=null,T=null,M=null,E=new zt(0,0,0),w=0,S=!1,b=null,C=null,U=null,I=null,R=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,L=0,A=s.getParameter(s.VERSION);A.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(A)[1]),P=L>=1):A.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),P=L>=2);let k=null,G={},W=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),tt=new Se().fromArray(W),B=new Se().fromArray(K);function Q(Z,gt,at,ut){let Rt=new Uint8Array(4),_t=s.createTexture();s.bindTexture(Z,_t),s.texParameteri(Z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Kt=0;Kt<at;Kt++)Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?s.texImage3D(gt,0,s.RGBA,1,1,ut,0,s.RGBA,s.UNSIGNED_BYTE,Rt):s.texImage2D(gt+Kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Rt);return _t}let Y={};Y[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(s.DEPTH_TEST),o.setFunc(Us),Ot(!1),Wt(Th),j(s.CULL_FACE),q(Ui);function j(Z){h[Z]!==!0&&(s.enable(Z),h[Z]=!0)}function lt(Z){h[Z]!==!1&&(s.disable(Z),h[Z]=!1)}function dt(Z,gt){return u[Z]!==gt?(s.bindFramebuffer(Z,gt),u[Z]=gt,Z===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=gt),Z===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=gt),!0):!1}function pt(Z,gt){let at=x,ut=!1;if(Z){at=p.get(gt),at===void 0&&(at=[],p.set(gt,at));let Rt=Z.textures;if(at.length!==Rt.length||at[0]!==s.COLOR_ATTACHMENT0){for(let _t=0,Kt=Rt.length;_t<Kt;_t++)at[_t]=s.COLOR_ATTACHMENT0+_t;at.length=Rt.length,ut=!0}}else at[0]!==s.BACK&&(at[0]=s.BACK,ut=!0);ut&&s.drawBuffers(at)}function yt(Z){return f!==Z?(s.useProgram(Z),f=Z,!0):!1}let Pt={[es]:s.FUNC_ADD,[ud]:s.FUNC_SUBTRACT,[fd]:s.FUNC_REVERSE_SUBTRACT};Pt[dd]=s.MIN,Pt[pd]=s.MAX;let qt={[md]:s.ZERO,[gd]:s.ONE,[xd]:s.SRC_COLOR,[uc]:s.SRC_ALPHA,[Sd]:s.SRC_ALPHA_SATURATE,[Md]:s.DST_COLOR,[yd]:s.DST_ALPHA,[vd]:s.ONE_MINUS_SRC_COLOR,[fc]:s.ONE_MINUS_SRC_ALPHA,[bd]:s.ONE_MINUS_DST_COLOR,[_d]:s.ONE_MINUS_DST_ALPHA,[Ed]:s.CONSTANT_COLOR,[wd]:s.ONE_MINUS_CONSTANT_COLOR,[Td]:s.CONSTANT_ALPHA,[Ad]:s.ONE_MINUS_CONSTANT_ALPHA};function q(Z,gt,at,ut,Rt,_t,Kt,Ee,Ce,pe){if(Z===Ui){g===!0&&(lt(s.BLEND),g=!1);return}if(g===!1&&(j(s.BLEND),g=!0),Z!==hd){if(Z!==m||pe!==S){if((d!==es||_!==es)&&(s.blendEquation(s.FUNC_ADD),d=es,_=es),pe)switch(Z){case Is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Io:s.blendFunc(s.ONE,s.ONE);break;case Ah:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case Is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Io:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ah:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}v=null,y=null,T=null,M=null,E.set(0,0,0),w=0,m=Z,S=pe}return}Rt=Rt||gt,_t=_t||at,Kt=Kt||ut,(gt!==d||Rt!==_)&&(s.blendEquationSeparate(Pt[gt],Pt[Rt]),d=gt,_=Rt),(at!==v||ut!==y||_t!==T||Kt!==M)&&(s.blendFuncSeparate(qt[at],qt[ut],qt[_t],qt[Kt]),v=at,y=ut,T=_t,M=Kt),(Ee.equals(E)===!1||Ce!==w)&&(s.blendColor(Ee.r,Ee.g,Ee.b,Ce),E.copy(Ee),w=Ce),m=Z,S=!1}function he(Z,gt){Z.side===Ne?lt(s.CULL_FACE):j(s.CULL_FACE);let at=Z.side===on;gt&&(at=!at),Ot(at),Z.blending===Is&&Z.transparent===!1?q(Ui):q(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let ut=Z.stencilWrite;a.setTest(ut),ut&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),de(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?j(s.SAMPLE_ALPHA_TO_COVERAGE):lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(Z){b!==Z&&(Z?s.frontFace(s.CW):s.frontFace(s.CCW),b=Z)}function Wt(Z){Z!==cd?(j(s.CULL_FACE),Z!==C&&(Z===Th?s.cullFace(s.BACK):Z===ld?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):lt(s.CULL_FACE),C=Z}function kt(Z){Z!==U&&(P&&s.lineWidth(Z),U=Z)}function de(Z,gt,at){Z?(j(s.POLYGON_OFFSET_FILL),(I!==gt||R!==at)&&(s.polygonOffset(gt,at),I=gt,R=at)):lt(s.POLYGON_OFFSET_FILL)}function Ht(Z){Z?j(s.SCISSOR_TEST):lt(s.SCISSOR_TEST)}function O(Z){Z===void 0&&(Z=s.TEXTURE0+F-1),k!==Z&&(s.activeTexture(Z),k=Z)}function D(Z,gt,at){at===void 0&&(k===null?at=s.TEXTURE0+F-1:at=k);let ut=G[at];ut===void 0&&(ut={type:void 0,texture:void 0},G[at]=ut),(ut.type!==Z||ut.texture!==gt)&&(k!==at&&(s.activeTexture(at),k=at),s.bindTexture(Z,gt||Y[Z]),ut.type=Z,ut.texture=gt)}function nt(){let Z=G[k];Z!==void 0&&Z.type!==void 0&&(s.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function ht(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ft(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ct(){try{s.texSubImage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Nt(){try{s.texSubImage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function St(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function At(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ue(){try{s.texStorage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function xt(){try{s.texStorage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ct(){try{s.texImage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Xt(){try{s.texImage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Zt(Z){tt.equals(Z)===!1&&(s.scissor(Z.x,Z.y,Z.z,Z.w),tt.copy(Z))}function It(Z){B.equals(Z)===!1&&(s.viewport(Z.x,Z.y,Z.z,Z.w),B.copy(Z))}function ce(Z,gt){let at=c.get(gt);at===void 0&&(at=new WeakMap,c.set(gt,at));let ut=at.get(Z);ut===void 0&&(ut=s.getUniformBlockIndex(gt,Z.name),at.set(Z,ut))}function jt(Z,gt){let ut=c.get(gt).get(Z);l.get(gt)!==ut&&(s.uniformBlockBinding(gt,ut,Z.__bindingPointIndex),l.set(gt,ut))}function Vt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},k=null,G={},u={},p=new WeakMap,x=[],f=null,g=!1,m=null,d=null,v=null,y=null,_=null,T=null,M=null,E=new zt(0,0,0),w=0,S=!1,b=null,C=null,U=null,I=null,R=null,tt.set(0,0,s.canvas.width,s.canvas.height),B.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:lt,bindFramebuffer:dt,drawBuffers:pt,useProgram:yt,setBlending:q,setMaterial:he,setFlipSided:Ot,setCullFace:Wt,setLineWidth:kt,setPolygonOffset:de,setScissorTest:Ht,activeTexture:O,bindTexture:D,unbindTexture:nt,compressedTexImage2D:ht,compressedTexImage3D:ft,texImage2D:Ct,texImage3D:Xt,updateUBOMapping:ce,uniformBlockBinding:jt,texStorage2D:ue,texStorage3D:xt,texSubImage2D:ct,texSubImage3D:Nt,compressedTexSubImage2D:St,compressedTexSubImage3D:At,scissor:Zt,viewport:It,reset:Vt}}function Eu(s,t,e,n){let i=Ux(n);switch(e){case Xu:return s*t;case Yu:return s*t;case Zu:return s*t*2;case Fl:return s*t/i.components*i.byteLength;case kl:return s*t/i.components*i.byteLength;case $u:return s*t*2/i.components*i.byteLength;case Ol:return s*t*2/i.components*i.byteLength;case qu:return s*t*3/i.components*i.byteLength;case Wn:return s*t*4/i.components*i.byteLength;case Bl:return s*t*4/i.components*i.byteLength;case To:case Ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ro:case Co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ec:case Tc:return Math.max(s,16)*Math.max(t,8)/4;case Sc:case wc:return Math.max(s,8)*Math.max(t,8)/2;case Ac:case Rc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Cc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case zc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case kc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Po:case Wc:case Xc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ju:case qc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Yc:case Zc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ux(s){switch(s){case xi:case Vu:return{byteLength:1,components:1};case Tr:case Gu:case ls:return{byteLength:2,components:1};case Ul:case Nl:return{byteLength:2,components:4};case ss:case zl:case ni:return{byteLength:4,components:1};case Wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Nx(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,u,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(O,D){return x?new OffscreenCanvas(O,D):zo("canvas")}function g(O,D,nt){let ht=1,ft=Ht(O);if((ft.width>nt||ft.height>nt)&&(ht=nt/Math.max(ft.width,ft.height)),ht<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let ct=Math.floor(ht*ft.width),Nt=Math.floor(ht*ft.height);u===void 0&&(u=f(ct,Nt));let St=D?f(ct,Nt):u;return St.width=ct,St.height=Nt,St.getContext("2d").drawImage(O,0,0,ct,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ct+"x"+Nt+")."),St}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),O;return O}function m(O){return O.generateMipmaps}function d(O){s.generateMipmap(O)}function v(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(O,D,nt,ht,ft=!1){if(O!==null){if(s[O]!==void 0)return s[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ct=D;if(D===s.RED&&(nt===s.FLOAT&&(ct=s.R32F),nt===s.HALF_FLOAT&&(ct=s.R16F),nt===s.UNSIGNED_BYTE&&(ct=s.R8)),D===s.RED_INTEGER&&(nt===s.UNSIGNED_BYTE&&(ct=s.R8UI),nt===s.UNSIGNED_SHORT&&(ct=s.R16UI),nt===s.UNSIGNED_INT&&(ct=s.R32UI),nt===s.BYTE&&(ct=s.R8I),nt===s.SHORT&&(ct=s.R16I),nt===s.INT&&(ct=s.R32I)),D===s.RG&&(nt===s.FLOAT&&(ct=s.RG32F),nt===s.HALF_FLOAT&&(ct=s.RG16F),nt===s.UNSIGNED_BYTE&&(ct=s.RG8)),D===s.RG_INTEGER&&(nt===s.UNSIGNED_BYTE&&(ct=s.RG8UI),nt===s.UNSIGNED_SHORT&&(ct=s.RG16UI),nt===s.UNSIGNED_INT&&(ct=s.RG32UI),nt===s.BYTE&&(ct=s.RG8I),nt===s.SHORT&&(ct=s.RG16I),nt===s.INT&&(ct=s.RG32I)),D===s.RGB_INTEGER&&(nt===s.UNSIGNED_BYTE&&(ct=s.RGB8UI),nt===s.UNSIGNED_SHORT&&(ct=s.RGB16UI),nt===s.UNSIGNED_INT&&(ct=s.RGB32UI),nt===s.BYTE&&(ct=s.RGB8I),nt===s.SHORT&&(ct=s.RGB16I),nt===s.INT&&(ct=s.RGB32I)),D===s.RGBA_INTEGER&&(nt===s.UNSIGNED_BYTE&&(ct=s.RGBA8UI),nt===s.UNSIGNED_SHORT&&(ct=s.RGBA16UI),nt===s.UNSIGNED_INT&&(ct=s.RGBA32UI),nt===s.BYTE&&(ct=s.RGBA8I),nt===s.SHORT&&(ct=s.RGBA16I),nt===s.INT&&(ct=s.RGBA32I)),D===s.RGB&&nt===s.UNSIGNED_INT_5_9_9_9_REV&&(ct=s.RGB9_E5),D===s.RGBA){let Nt=ft?Ko:me.getTransfer(ht);nt===s.FLOAT&&(ct=s.RGBA32F),nt===s.HALF_FLOAT&&(ct=s.RGBA16F),nt===s.UNSIGNED_BYTE&&(ct=Nt===_e?s.SRGB8_ALPHA8:s.RGBA8),nt===s.UNSIGNED_SHORT_4_4_4_4&&(ct=s.RGBA4),nt===s.UNSIGNED_SHORT_5_5_5_1&&(ct=s.RGB5_A1)}return(ct===s.R16F||ct===s.R32F||ct===s.RG16F||ct===s.RG32F||ct===s.RGBA16F||ct===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function _(O,D){let nt;return O?D===null||D===ss||D===ks?nt=s.DEPTH24_STENCIL8:D===ni?nt=s.DEPTH32F_STENCIL8:D===Tr&&(nt=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===ss||D===ks?nt=s.DEPTH_COMPONENT24:D===ni?nt=s.DEPTH_COMPONENT32F:D===Tr&&(nt=s.DEPTH_COMPONENT16),nt}function T(O,D){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==Pn&&O.minFilter!==ei?Math.log2(Math.max(D.width,D.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?D.mipmaps.length:1}function M(O){let D=O.target;D.removeEventListener("dispose",M),w(D),D.isVideoTexture&&h.delete(D)}function E(O){let D=O.target;D.removeEventListener("dispose",E),b(D)}function w(O){let D=n.get(O);if(D.__webglInit===void 0)return;let nt=O.source,ht=p.get(nt);if(ht){let ft=ht[D.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&S(O),Object.keys(ht).length===0&&p.delete(nt)}n.remove(O)}function S(O){let D=n.get(O);s.deleteTexture(D.__webglTexture);let nt=O.source,ht=p.get(nt);delete ht[D.__cacheKey],o.memory.textures--}function b(O){let D=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(D.__webglFramebuffer[ht]))for(let ft=0;ft<D.__webglFramebuffer[ht].length;ft++)s.deleteFramebuffer(D.__webglFramebuffer[ht][ft]);else s.deleteFramebuffer(D.__webglFramebuffer[ht]);D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer[ht])}else{if(Array.isArray(D.__webglFramebuffer))for(let ht=0;ht<D.__webglFramebuffer.length;ht++)s.deleteFramebuffer(D.__webglFramebuffer[ht]);else s.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&s.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let ht=0;ht<D.__webglColorRenderbuffer.length;ht++)D.__webglColorRenderbuffer[ht]&&s.deleteRenderbuffer(D.__webglColorRenderbuffer[ht]);D.__webglDepthRenderbuffer&&s.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let nt=O.textures;for(let ht=0,ft=nt.length;ht<ft;ht++){let ct=n.get(nt[ht]);ct.__webglTexture&&(s.deleteTexture(ct.__webglTexture),o.memory.textures--),n.remove(nt[ht])}n.remove(O)}let C=0;function U(){C=0}function I(){let O=C;return O>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+i.maxTextures),C+=1,O}function R(O){let D=[];return D.push(O.wrapS),D.push(O.wrapT),D.push(O.wrapR||0),D.push(O.magFilter),D.push(O.minFilter),D.push(O.anisotropy),D.push(O.internalFormat),D.push(O.format),D.push(O.type),D.push(O.generateMipmaps),D.push(O.premultiplyAlpha),D.push(O.flipY),D.push(O.unpackAlignment),D.push(O.colorSpace),D.join()}function F(O,D){let nt=n.get(O);if(O.isVideoTexture&&kt(O),O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){let ht=O.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(nt,O,D);return}}e.bindTexture(s.TEXTURE_2D,nt.__webglTexture,s.TEXTURE0+D)}function P(O,D){let nt=n.get(O);if(O.version>0&&nt.__version!==O.version){B(nt,O,D);return}e.bindTexture(s.TEXTURE_2D_ARRAY,nt.__webglTexture,s.TEXTURE0+D)}function L(O,D){let nt=n.get(O);if(O.version>0&&nt.__version!==O.version){B(nt,O,D);return}e.bindTexture(s.TEXTURE_3D,nt.__webglTexture,s.TEXTURE0+D)}function A(O,D){let nt=n.get(O);if(O.version>0&&nt.__version!==O.version){Q(nt,O,D);return}e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture,s.TEXTURE0+D)}let k={[Xn]:s.REPEAT,[di]:s.CLAMP_TO_EDGE,[bc]:s.MIRRORED_REPEAT},G={[Pn]:s.NEAREST,[Nd]:s.NEAREST_MIPMAP_NEAREST,[jr]:s.NEAREST_MIPMAP_LINEAR,[ei]:s.LINEAR,[Da]:s.LINEAR_MIPMAP_NEAREST,[pi]:s.LINEAR_MIPMAP_LINEAR},W={[Od]:s.NEVER,[Xd]:s.ALWAYS,[Bd]:s.LESS,[Ju]:s.LEQUAL,[Hd]:s.EQUAL,[Wd]:s.GEQUAL,[Vd]:s.GREATER,[Gd]:s.NOTEQUAL};function K(O,D){if(D.type===ni&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===ei||D.magFilter===Da||D.magFilter===jr||D.magFilter===pi||D.minFilter===ei||D.minFilter===Da||D.minFilter===jr||D.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(O,s.TEXTURE_WRAP_S,k[D.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,k[D.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,k[D.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,G[D.magFilter]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,G[D.minFilter]),D.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,W[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Pn||D.minFilter!==jr&&D.minFilter!==pi||D.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(O,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,i.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function tt(O,D){let nt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,D.addEventListener("dispose",M));let ht=D.source,ft=p.get(ht);ft===void 0&&(ft={},p.set(ht,ft));let ct=R(D);if(ct!==O.__cacheKey){ft[ct]===void 0&&(ft[ct]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),ft[ct].usedTimes++;let Nt=ft[O.__cacheKey];Nt!==void 0&&(ft[O.__cacheKey].usedTimes--,Nt.usedTimes===0&&S(D)),O.__cacheKey=ct,O.__webglTexture=ft[ct].texture}return nt}function B(O,D,nt){let ht=s.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ht=s.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ht=s.TEXTURE_3D);let ft=tt(O,D),ct=D.source;e.bindTexture(ht,O.__webglTexture,s.TEXTURE0+nt);let Nt=n.get(ct);if(ct.version!==Nt.__version||ft===!0){e.activeTexture(s.TEXTURE0+nt);let St=me.getPrimaries(me.workingColorSpace),At=D.colorSpace===zi?null:me.getPrimaries(D.colorSpace),ue=D.colorSpace===zi||St===At?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let xt=g(D.image,!1,i.maxTextureSize);xt=de(D,xt);let Ct=r.convert(D.format,D.colorSpace),Xt=r.convert(D.type),Zt=y(D.internalFormat,Ct,Xt,D.colorSpace,D.isVideoTexture);K(ht,D);let It,ce=D.mipmaps,jt=D.isVideoTexture!==!0,Vt=Nt.__version===void 0||ft===!0,Z=ct.dataReady,gt=T(D,xt);if(D.isDepthTexture)Zt=_(D.format===Os,D.type),Vt&&(jt?e.texStorage2D(s.TEXTURE_2D,1,Zt,xt.width,xt.height):e.texImage2D(s.TEXTURE_2D,0,Zt,xt.width,xt.height,0,Ct,Xt,null));else if(D.isDataTexture)if(ce.length>0){jt&&Vt&&e.texStorage2D(s.TEXTURE_2D,gt,Zt,ce[0].width,ce[0].height);for(let at=0,ut=ce.length;at<ut;at++)It=ce[at],jt?Z&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,It.width,It.height,Ct,Xt,It.data):e.texImage2D(s.TEXTURE_2D,at,Zt,It.width,It.height,0,Ct,Xt,It.data);D.generateMipmaps=!1}else jt?(Vt&&e.texStorage2D(s.TEXTURE_2D,gt,Zt,xt.width,xt.height),Z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt.width,xt.height,Ct,Xt,xt.data)):e.texImage2D(s.TEXTURE_2D,0,Zt,xt.width,xt.height,0,Ct,Xt,xt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){jt&&Vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,Zt,ce[0].width,ce[0].height,xt.depth);for(let at=0,ut=ce.length;at<ut;at++)if(It=ce[at],D.format!==Wn)if(Ct!==null)if(jt){if(Z)if(D.layerUpdates.size>0){let Rt=Eu(It.width,It.height,D.format,D.type);for(let _t of D.layerUpdates){let Kt=It.data.subarray(_t*Rt/It.data.BYTES_PER_ELEMENT,(_t+1)*Rt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,_t,It.width,It.height,1,Ct,Kt)}D.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,It.width,It.height,xt.depth,Ct,It.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,Zt,It.width,It.height,xt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?Z&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,It.width,It.height,xt.depth,Ct,Xt,It.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,Zt,It.width,It.height,xt.depth,0,Ct,Xt,It.data)}else{jt&&Vt&&e.texStorage2D(s.TEXTURE_2D,gt,Zt,ce[0].width,ce[0].height);for(let at=0,ut=ce.length;at<ut;at++)It=ce[at],D.format!==Wn?Ct!==null?jt?Z&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,It.width,It.height,Ct,It.data):e.compressedTexImage2D(s.TEXTURE_2D,at,Zt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?Z&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,It.width,It.height,Ct,Xt,It.data):e.texImage2D(s.TEXTURE_2D,at,Zt,It.width,It.height,0,Ct,Xt,It.data)}else if(D.isDataArrayTexture)if(jt){if(Vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,Zt,xt.width,xt.height,xt.depth),Z)if(D.layerUpdates.size>0){let at=Eu(xt.width,xt.height,D.format,D.type);for(let ut of D.layerUpdates){let Rt=xt.data.subarray(ut*at/xt.data.BYTES_PER_ELEMENT,(ut+1)*at/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ut,xt.width,xt.height,1,Ct,Xt,Rt)}D.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Ct,Xt,xt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Zt,xt.width,xt.height,xt.depth,0,Ct,Xt,xt.data);else if(D.isData3DTexture)jt?(Vt&&e.texStorage3D(s.TEXTURE_3D,gt,Zt,xt.width,xt.height,xt.depth),Z&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Ct,Xt,xt.data)):e.texImage3D(s.TEXTURE_3D,0,Zt,xt.width,xt.height,xt.depth,0,Ct,Xt,xt.data);else if(D.isFramebufferTexture){if(Vt)if(jt)e.texStorage2D(s.TEXTURE_2D,gt,Zt,xt.width,xt.height);else{let at=xt.width,ut=xt.height;for(let Rt=0;Rt<gt;Rt++)e.texImage2D(s.TEXTURE_2D,Rt,Zt,at,ut,0,Ct,Xt,null),at>>=1,ut>>=1}}else if(ce.length>0){if(jt&&Vt){let at=Ht(ce[0]);e.texStorage2D(s.TEXTURE_2D,gt,Zt,at.width,at.height)}for(let at=0,ut=ce.length;at<ut;at++)It=ce[at],jt?Z&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,Ct,Xt,It):e.texImage2D(s.TEXTURE_2D,at,Zt,Ct,Xt,It);D.generateMipmaps=!1}else if(jt){if(Vt){let at=Ht(xt);e.texStorage2D(s.TEXTURE_2D,gt,Zt,at.width,at.height)}Z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ct,Xt,xt)}else e.texImage2D(s.TEXTURE_2D,0,Zt,Ct,Xt,xt);m(D)&&d(ht),Nt.__version=ct.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function Q(O,D,nt){if(D.image.length!==6)return;let ht=tt(O,D),ft=D.source;e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+nt);let ct=n.get(ft);if(ft.version!==ct.__version||ht===!0){e.activeTexture(s.TEXTURE0+nt);let Nt=me.getPrimaries(me.workingColorSpace),St=D.colorSpace===zi?null:me.getPrimaries(D.colorSpace),At=D.colorSpace===zi||Nt===St?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let ue=D.isCompressedTexture||D.image[0].isCompressedTexture,xt=D.image[0]&&D.image[0].isDataTexture,Ct=[];for(let ut=0;ut<6;ut++)!ue&&!xt?Ct[ut]=g(D.image[ut],!0,i.maxCubemapSize):Ct[ut]=xt?D.image[ut].image:D.image[ut],Ct[ut]=de(D,Ct[ut]);let Xt=Ct[0],Zt=r.convert(D.format,D.colorSpace),It=r.convert(D.type),ce=y(D.internalFormat,Zt,It,D.colorSpace),jt=D.isVideoTexture!==!0,Vt=ct.__version===void 0||ht===!0,Z=ft.dataReady,gt=T(D,Xt);K(s.TEXTURE_CUBE_MAP,D);let at;if(ue){jt&&Vt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,ce,Xt.width,Xt.height);for(let ut=0;ut<6;ut++){at=Ct[ut].mipmaps;for(let Rt=0;Rt<at.length;Rt++){let _t=at[Rt];D.format!==Wn?Zt!==null?jt?Z&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,0,0,_t.width,_t.height,Zt,_t.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,ce,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,0,0,_t.width,_t.height,Zt,It,_t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt,ce,_t.width,_t.height,0,Zt,It,_t.data)}}}else{if(at=D.mipmaps,jt&&Vt){at.length>0&&gt++;let ut=Ht(Ct[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,ce,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){jt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Ct[ut].width,Ct[ut].height,Zt,It,Ct[ut].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ce,Ct[ut].width,Ct[ut].height,0,Zt,It,Ct[ut].data);for(let Rt=0;Rt<at.length;Rt++){let Kt=at[Rt].image[ut].image;jt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,0,0,Kt.width,Kt.height,Zt,It,Kt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,ce,Kt.width,Kt.height,0,Zt,It,Kt.data)}}else{jt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Zt,It,Ct[ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ce,Zt,It,Ct[ut]);for(let Rt=0;Rt<at.length;Rt++){let _t=at[Rt];jt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,0,0,Zt,It,_t.image[ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt+1,ce,Zt,It,_t.image[ut])}}}m(D)&&d(s.TEXTURE_CUBE_MAP),ct.__version=ft.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function Y(O,D,nt,ht,ft,ct){let Nt=r.convert(nt.format,nt.colorSpace),St=r.convert(nt.type),At=y(nt.internalFormat,Nt,St,nt.colorSpace),ue=n.get(D),xt=n.get(nt);if(xt.__renderTarget=D,!ue.__hasExternalTextures){let Ct=Math.max(1,D.width>>ct),Xt=Math.max(1,D.height>>ct);ft===s.TEXTURE_3D||ft===s.TEXTURE_2D_ARRAY?e.texImage3D(ft,ct,At,Ct,Xt,D.depth,0,Nt,St,null):e.texImage2D(ft,ct,At,Ct,Xt,0,Nt,St,null)}e.bindFramebuffer(s.FRAMEBUFFER,O),Wt(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,ft,xt.__webglTexture,0,Ot(D)):(ft===s.TEXTURE_2D||ft>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ht,ft,xt.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function j(O,D,nt){if(s.bindRenderbuffer(s.RENDERBUFFER,O),D.depthBuffer){let ht=D.depthTexture,ft=ht&&ht.isDepthTexture?ht.type:null,ct=_(D.stencilBuffer,ft),Nt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=Ot(D);Wt(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St,ct,D.width,D.height):nt?s.renderbufferStorageMultisample(s.RENDERBUFFER,St,ct,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,ct,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Nt,s.RENDERBUFFER,O)}else{let ht=D.textures;for(let ft=0;ft<ht.length;ft++){let ct=ht[ft],Nt=r.convert(ct.format,ct.colorSpace),St=r.convert(ct.type),At=y(ct.internalFormat,Nt,St,ct.colorSpace),ue=Ot(D);nt&&Wt(D)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,At,D.width,D.height):Wt(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue,At,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,At,D.width,D.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function lt(O,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,O),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(D.depthTexture);ht.__renderTarget=D,(!ht.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),F(D.depthTexture,0);let ft=ht.__webglTexture,ct=Ot(D);if(D.depthTexture.format===Ls)Wt(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ft,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ft,0);else if(D.depthTexture.format===Os)Wt(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ft,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function dt(O){let D=n.get(O),nt=O.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==O.depthTexture){let ht=O.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),ht){let ft=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,ht.removeEventListener("dispose",ft)};ht.addEventListener("dispose",ft),D.__depthDisposeCallback=ft}D.__boundDepthTexture=ht}if(O.depthTexture&&!D.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");lt(D.__webglFramebuffer,O)}else if(nt){D.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer[ht]),D.__webglDepthbuffer[ht]===void 0)D.__webglDepthbuffer[ht]=s.createRenderbuffer(),j(D.__webglDepthbuffer[ht],O,!1);else{let ft=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=D.__webglDepthbuffer[ht];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=s.createRenderbuffer(),j(D.__webglDepthbuffer,O,!1);else{let ht=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=D.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,ft)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function pt(O,D,nt){let ht=n.get(O);D!==void 0&&Y(ht.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),nt!==void 0&&dt(O)}function yt(O){let D=O.texture,nt=n.get(O),ht=n.get(D);O.addEventListener("dispose",E);let ft=O.textures,ct=O.isWebGLCubeRenderTarget===!0,Nt=ft.length>1;if(Nt||(ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture()),ht.__version=D.version,o.memory.textures++),ct){nt.__webglFramebuffer=[];for(let St=0;St<6;St++)if(D.mipmaps&&D.mipmaps.length>0){nt.__webglFramebuffer[St]=[];for(let At=0;At<D.mipmaps.length;At++)nt.__webglFramebuffer[St][At]=s.createFramebuffer()}else nt.__webglFramebuffer[St]=s.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){nt.__webglFramebuffer=[];for(let St=0;St<D.mipmaps.length;St++)nt.__webglFramebuffer[St]=s.createFramebuffer()}else nt.__webglFramebuffer=s.createFramebuffer();if(Nt)for(let St=0,At=ft.length;St<At;St++){let ue=n.get(ft[St]);ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture(),o.memory.textures++)}if(O.samples>0&&Wt(O)===!1){nt.__webglMultisampledFramebuffer=s.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let St=0;St<ft.length;St++){let At=ft[St];nt.__webglColorRenderbuffer[St]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,nt.__webglColorRenderbuffer[St]);let ue=r.convert(At.format,At.colorSpace),xt=r.convert(At.type),Ct=y(At.internalFormat,ue,xt,At.colorSpace,O.isXRRenderTarget===!0),Xt=Ot(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,Ct,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,nt.__webglColorRenderbuffer[St])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&(nt.__webglDepthRenderbuffer=s.createRenderbuffer(),j(nt.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,ht.__webglTexture),K(s.TEXTURE_CUBE_MAP,D);for(let St=0;St<6;St++)if(D.mipmaps&&D.mipmaps.length>0)for(let At=0;At<D.mipmaps.length;At++)Y(nt.__webglFramebuffer[St][At],O,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+St,At);else Y(nt.__webglFramebuffer[St],O,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);m(D)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let St=0,At=ft.length;St<At;St++){let ue=ft[St],xt=n.get(ue);e.bindTexture(s.TEXTURE_2D,xt.__webglTexture),K(s.TEXTURE_2D,ue),Y(nt.__webglFramebuffer,O,ue,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,0),m(ue)&&d(s.TEXTURE_2D)}e.unbindTexture()}else{let St=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(St=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(St,ht.__webglTexture),K(St,D),D.mipmaps&&D.mipmaps.length>0)for(let At=0;At<D.mipmaps.length;At++)Y(nt.__webglFramebuffer[At],O,D,s.COLOR_ATTACHMENT0,St,At);else Y(nt.__webglFramebuffer,O,D,s.COLOR_ATTACHMENT0,St,0);m(D)&&d(St),e.unbindTexture()}O.depthBuffer&&dt(O)}function Pt(O){let D=O.textures;for(let nt=0,ht=D.length;nt<ht;nt++){let ft=D[nt];if(m(ft)){let ct=v(O),Nt=n.get(ft).__webglTexture;e.bindTexture(ct,Nt),d(ct),e.unbindTexture()}}}let qt=[],q=[];function he(O){if(O.samples>0){if(Wt(O)===!1){let D=O.textures,nt=O.width,ht=O.height,ft=s.COLOR_BUFFER_BIT,ct=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Nt=n.get(O),St=D.length>1;if(St)for(let At=0;At<D.length;At++)e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let At=0;At<D.length;At++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ft|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ft|=s.STENCIL_BUFFER_BIT)),St){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Nt.__webglColorRenderbuffer[At]);let ue=n.get(D[At]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ue,0)}s.blitFramebuffer(0,0,nt,ht,0,0,nt,ht,ft,s.NEAREST),l===!0&&(qt.length=0,q.length=0,qt.push(s.COLOR_ATTACHMENT0+At),O.depthBuffer&&O.resolveDepthBuffer===!1&&(qt.push(ct),q.push(ct),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,q)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),St)for(let At=0;At<D.length;At++){e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,Nt.__webglColorRenderbuffer[At]);let ue=n.get(D[At]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,ue,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let D=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[D])}}}function Ot(O){return Math.min(i.maxSamples,O.samples)}function Wt(O){let D=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function kt(O){let D=o.render.frame;h.get(O)!==D&&(h.set(O,D),O.update())}function de(O,D){let nt=O.colorSpace,ht=O.format,ft=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||nt!==Zs&&nt!==zi&&(me.getTransfer(nt)===_e?(ht!==Wn||ft!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),D}function Ht(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=P,this.setTexture3D=L,this.setTextureCube=A,this.rebindTextures=pt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=Wt}function Fx(s,t){function e(n,i=zi){let r,o=me.getTransfer(i);if(n===xi)return s.UNSIGNED_BYTE;if(n===Ul)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Vu)return s.BYTE;if(n===Gu)return s.SHORT;if(n===Tr)return s.UNSIGNED_SHORT;if(n===zl)return s.INT;if(n===ss)return s.UNSIGNED_INT;if(n===ni)return s.FLOAT;if(n===ls)return s.HALF_FLOAT;if(n===Xu)return s.ALPHA;if(n===qu)return s.RGB;if(n===Wn)return s.RGBA;if(n===Yu)return s.LUMINANCE;if(n===Zu)return s.LUMINANCE_ALPHA;if(n===Ls)return s.DEPTH_COMPONENT;if(n===Os)return s.DEPTH_STENCIL;if(n===Fl)return s.RED;if(n===kl)return s.RED_INTEGER;if(n===$u)return s.RG;if(n===Ol)return s.RG_INTEGER;if(n===Bl)return s.RGBA_INTEGER;if(n===To||n===Ao||n===Ro||n===Co)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===To)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===To)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sc||n===Ec||n===wc||n===Tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ac||n===Rc||n===Cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ac||n===Rc)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pc||n===Ic||n===Lc||n===Dc||n===zc||n===Uc||n===Nc||n===Fc||n===kc||n===Oc||n===Bc||n===Hc||n===Vc||n===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Po||n===Wc||n===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Po)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ju||n===qc||n===Yc||n===Zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Po)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var ll=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ie=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},kx={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),d=this._getHandJoint(c,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),x=.02,f=.005;c.inputState.pinching&&p>x+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=x-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ox=`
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

}`,hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new En,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new zn({vertexShader:Ox,fragmentShader:Bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ul=class extends ki{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,x=null,f=null,g=new hl,m=e.getContextAttributes(),d=null,v=null,y=[],_=[],T=new ie,M=null,E=new dn;E.viewport=new Se;let w=new dn;w.viewport=new Se;let S=[E,w],b=new ll,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Q=y[B];return Q===void 0&&(Q=new wr,y[B]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(B){let Q=y[B];return Q===void 0&&(Q=new wr,y[B]=Q),Q.getGripSpace()},this.getHand=function(B){let Q=y[B];return Q===void 0&&(Q=new wr,y[B]=Q),Q.getHandSpace()};function I(B){let Q=_.indexOf(B.inputSource);if(Q===-1)return;let Y=y[Q];Y!==void 0&&(Y.update(B.inputSource,B.frame,c||o),Y.dispatchEvent({type:B.type,data:B.inputSource}))}function R(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",R),i.removeEventListener("inputsourceschange",F);for(let B=0;B<y.length;B++){let Q=_[B];Q!==null&&(_[B]=null,y[B].disconnect(Q))}C=null,U=null,g.reset(),t.setRenderTarget(d),x=null,p=null,u=null,i=null,v=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(d=t.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",R),i.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(T),i.renderState.layers===void 0){let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(i,e,Q),i.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),v=new qn(x.framebufferWidth,x.framebufferHeight,{format:Wn,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,Y=null,j=null;m.depth&&(j=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?Os:Ls,Y=m.stencil?ks:ss);let lt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};u=new XRWebGLBinding(i,e),p=u.createProjectionLayer(lt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new qn(p.textureWidth,p.textureHeight,{format:Wn,type:xi,depthTexture:new Ho(p.textureWidth,p.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),tt.setContext(i),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(B){for(let Q=0;Q<B.removed.length;Q++){let Y=B.removed[Q],j=_.indexOf(Y);j>=0&&(_[j]=null,y[j].disconnect(Y))}for(let Q=0;Q<B.added.length;Q++){let Y=B.added[Q],j=_.indexOf(Y);if(j===-1){for(let dt=0;dt<y.length;dt++)if(dt>=_.length){_.push(Y),j=dt;break}else if(_[dt]===null){_[dt]=Y,j=dt;break}if(j===-1)break}let lt=y[j];lt&&lt.connect(Y)}}let P=new X,L=new X;function A(B,Q,Y){P.setFromMatrixPosition(Q.matrixWorld),L.setFromMatrixPosition(Y.matrixWorld);let j=P.distanceTo(L),lt=Q.projectionMatrix.elements,dt=Y.projectionMatrix.elements,pt=lt[14]/(lt[10]-1),yt=lt[14]/(lt[10]+1),Pt=(lt[9]+1)/lt[5],qt=(lt[9]-1)/lt[5],q=(lt[8]-1)/lt[0],he=(dt[8]+1)/dt[0],Ot=pt*q,Wt=pt*he,kt=j/(-q+he),de=kt*-q;if(Q.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(de),B.translateZ(kt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),lt[10]===-1)B.projectionMatrix.copy(Q.projectionMatrix),B.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Ht=pt+kt,O=yt+kt,D=Ot-de,nt=Wt+(j-de),ht=Pt*yt/O*Ht,ft=qt*yt/O*Ht;B.projectionMatrix.makePerspective(D,nt,ht,ft,Ht,O),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function k(B,Q){Q===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Q.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let Q=B.near,Y=B.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(Y=g.depthFar)),b.near=w.near=E.near=Q,b.far=w.far=E.far=Y,(C!==b.near||U!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,U=b.far),E.layers.mask=B.layers.mask|2,w.layers.mask=B.layers.mask|4,b.layers.mask=E.layers.mask|w.layers.mask;let j=B.parent,lt=b.cameras;k(b,j);for(let dt=0;dt<lt.length;dt++)k(lt[dt],j);lt.length===2?A(b,E,w):b.projectionMatrix.copy(E.projectionMatrix),G(B,b,j)};function G(B,Q,Y){Y===null?B.matrix.copy(Q.matrixWorld):(B.matrix.copy(Y.matrixWorld),B.matrix.invert(),B.matrix.multiply(Q.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Q.projectionMatrix),B.projectionMatrixInverse.copy(Q.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=jc*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&x===null))return l},this.setFoveation=function(B){l=B,p!==null&&(p.fixedFoveation=B),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let W=null;function K(B,Q){if(h=Q.getViewerPose(c||o),f=Q,h!==null){let Y=h.views;x!==null&&(t.setRenderTargetFramebuffer(v,x.framebuffer),t.setRenderTarget(v));let j=!1;Y.length!==b.cameras.length&&(b.cameras.length=0,j=!0);for(let dt=0;dt<Y.length;dt++){let pt=Y[dt],yt=null;if(x!==null)yt=x.getViewport(pt);else{let qt=u.getViewSubImage(p,pt);yt=qt.viewport,dt===0&&(t.setRenderTargetTextures(v,qt.colorTexture,p.ignoreDepthValues?void 0:qt.depthStencilTexture),t.setRenderTarget(v))}let Pt=S[dt];Pt===void 0&&(Pt=new dn,Pt.layers.enable(dt),Pt.viewport=new Se,S[dt]=Pt),Pt.matrix.fromArray(pt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(pt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(yt.x,yt.y,yt.width,yt.height),dt===0&&(b.matrix.copy(Pt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),j===!0&&b.cameras.push(Pt)}let lt=i.enabledFeatures;if(lt&&lt.includes("depth-sensing")){let dt=u.getDepthInformation(Y[0]);dt&&dt.isValid&&dt.texture&&g.init(t,dt,i.renderState)}}for(let Y=0;Y<y.length;Y++){let j=_[Y],lt=y[Y];j!==null&&lt!==void 0&&lt.update(j,Q,c||o)}W&&W(B,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),f=null}let tt=new nf;tt.setAnimationLoop(K),this.setAnimationLoop=function(B){W=B},this.dispose=function(){}}},Qi=new Ye,Hx=new te;function Vx(s,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,ef(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,v,y,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&x(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),f(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),g(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,v,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===on&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===on&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=t.get(d),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,Qi.copy(_),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(Qi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function x(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===on&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){let v=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Gx(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=i[v.id];_===void 0&&(f(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(v,T);let M=t.render.frame;r[v.id]!==M&&(p(v),r[v.id]=M)}function h(v){let y=u();v.__bindingPointIndex=y;let _=s.createBuffer(),T=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,T,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let y=i[v.id],_=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let M=0,E=_.length;M<E;M++){let w=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,b=w.length;S<b;S++){let C=w[S];if(x(C,M,S,T)===!0){let U=C.__offset,I=Array.isArray(C.value)?C.value:[C.value],R=0;for(let F=0;F<I.length;F++){let P=I[F],L=g(P);typeof P=="number"||typeof P=="boolean"?(C.__data[0]=P,s.bufferSubData(s.UNIFORM_BUFFER,U+R,C.__data)):P.isMatrix3?(C.__data[0]=P.elements[0],C.__data[1]=P.elements[1],C.__data[2]=P.elements[2],C.__data[3]=0,C.__data[4]=P.elements[3],C.__data[5]=P.elements[4],C.__data[6]=P.elements[5],C.__data[7]=0,C.__data[8]=P.elements[6],C.__data[9]=P.elements[7],C.__data[10]=P.elements[8],C.__data[11]=0):(P.toArray(C.__data,R),R+=L.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function x(v,y,_,T){let M=v.value,E=y+"_"+_;if(T[E]===void 0)return typeof M=="number"||typeof M=="boolean"?T[E]=M:T[E]=M.clone(),!0;{let w=T[E];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return T[E]=M,!0}else if(w.equals(M)===!1)return w.copy(M),!0}return!1}function f(v){let y=v.uniforms,_=0,T=16;for(let E=0,w=y.length;E<w;E++){let S=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,C=S.length;b<C;b++){let U=S[b],I=Array.isArray(U.value)?U.value:[U.value];for(let R=0,F=I.length;R<F;R++){let P=I[R],L=g(P),A=_%T,k=A%L.boundary,G=A+k;_+=k,G!==0&&T-G<L.storage&&(_+=T-G),U.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=L.storage}}}let M=_%T;return M>0&&(_+=T-M),v.__size=_,v.__cache={},this}function g(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function d(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:d}}var Vo=class{constructor(t={}){let{canvas:e=Yd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let f=new Uint32Array(4),g=new Int32Array(4),m=null,d=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Me,this.toneMapping=Ni,this.toneMappingExposure=1;let _=this,T=!1,M=0,E=0,w=null,S=-1,b=null,C=new Se,U=new Se,I=null,R=new zt(0),F=0,P=e.width,L=e.height,A=1,k=null,G=null,W=new Se(0,0,P,L),K=new Se(0,0,P,L),tt=!1,B=new Rr,Q=!1,Y=!1,j=new te,lt=new te,dt=new X,pt=new Se,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function qt(){return w===null?A:1}let q=n;function he(N,$){return e.getContext(N,$)}try{let N={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pl}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),q===null){let $="webgl2";if(q=he($,N),q===null)throw he($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Ot,Wt,kt,de,Ht,O,D,nt,ht,ft,ct,Nt,St,At,ue,xt,Ct,Xt,Zt,It,ce,jt,Vt,Z;function gt(){Ot=new rg(q),Ot.init(),jt=new Fx(q,Ot),Wt=new Qm(q,Ot,t,jt),kt=new zx(q,Ot),Wt.reverseDepthBuffer&&p&&kt.buffers.depth.setReversed(!0),de=new cg(q),Ht=new Mx,O=new Nx(q,Ot,kt,Ht,Wt,jt,de),D=new eg(_),nt=new sg(_),ht=new mp(q),Vt=new Jm(q,ht),ft=new og(q,ht,de,Vt),ct=new hg(q,ft,ht,de),Zt=new lg(q,Wt,O),xt=new tg(Ht),Nt=new _x(_,D,nt,Ot,Wt,Vt,xt),St=new Vx(_,Ht),At=new Sx,ue=new Cx(Ot),Xt=new jm(_,D,nt,kt,ct,x,l),Ct=new Lx(_,ct,Wt),Z=new Gx(q,de,Wt,kt),It=new Km(q,Ot,de),ce=new ag(q,Ot,de),de.programs=Nt.programs,_.capabilities=Wt,_.extensions=Ot,_.properties=Ht,_.renderLists=At,_.shadowMap=Ct,_.state=kt,_.info=de}gt();let at=new ul(_,q);this.xr=at,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let N=Ot.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Ot.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(N){N!==void 0&&(A=N,this.setSize(P,L,!1))},this.getSize=function(N){return N.set(P,L)},this.setSize=function(N,$,ot=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=N,L=$,e.width=Math.floor(N*A),e.height=Math.floor($*A),ot===!0&&(e.style.width=N+"px",e.style.height=$+"px"),this.setViewport(0,0,N,$)},this.getDrawingBufferSize=function(N){return N.set(P*A,L*A).floor()},this.setDrawingBufferSize=function(N,$,ot){P=N,L=$,A=ot,e.width=Math.floor(N*ot),e.height=Math.floor($*ot),this.setViewport(0,0,N,$)},this.getCurrentViewport=function(N){return N.copy(C)},this.getViewport=function(N){return N.copy(W)},this.setViewport=function(N,$,ot,st){N.isVector4?W.set(N.x,N.y,N.z,N.w):W.set(N,$,ot,st),kt.viewport(C.copy(W).multiplyScalar(A).round())},this.getScissor=function(N){return N.copy(K)},this.setScissor=function(N,$,ot,st){N.isVector4?K.set(N.x,N.y,N.z,N.w):K.set(N,$,ot,st),kt.scissor(U.copy(K).multiplyScalar(A).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(N){kt.setScissorTest(tt=N)},this.setOpaqueSort=function(N){k=N},this.setTransparentSort=function(N){G=N},this.getClearColor=function(N){return N.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(N=!0,$=!0,ot=!0){let st=0;if(N){let J=!1;if(w!==null){let vt=w.texture.format;J=vt===Bl||vt===Ol||vt===kl}if(J){let vt=w.texture.type,Tt=vt===xi||vt===ss||vt===Tr||vt===ks||vt===Ul||vt===Nl,Lt=Xt.getClearColor(),Ut=Xt.getClearAlpha(),$t=Lt.r,Qt=Lt.g,Ft=Lt.b;Tt?(f[0]=$t,f[1]=Qt,f[2]=Ft,f[3]=Ut,q.clearBufferuiv(q.COLOR,0,f)):(g[0]=$t,g[1]=Qt,g[2]=Ft,g[3]=Ut,q.clearBufferiv(q.COLOR,0,g))}else st|=q.COLOR_BUFFER_BIT}$&&(st|=q.DEPTH_BUFFER_BIT),ot&&(st|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),At.dispose(),ue.dispose(),Ht.dispose(),D.dispose(),nt.dispose(),ct.dispose(),Vt.dispose(),Z.dispose(),Nt.dispose(),at.dispose(),at.removeEventListener("sessionstart",si),at.removeEventListener("sessionend",lr),yn.stop()};function ut(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let N=de.autoReset,$=Ct.enabled,ot=Ct.autoUpdate,st=Ct.needsUpdate,J=Ct.type;gt(),de.autoReset=N,Ct.enabled=$,Ct.autoUpdate=ot,Ct.needsUpdate=st,Ct.type=J}function _t(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Kt(N){let $=N.target;$.removeEventListener("dispose",Kt),Ee($)}function Ee(N){Ce(N),Ht.remove(N)}function Ce(N){let $=Ht.get(N).programs;$!==void 0&&($.forEach(function(ot){Nt.releaseProgram(ot)}),N.isShaderMaterial&&Nt.releaseShaderCache(N))}this.renderBufferDirect=function(N,$,ot,st,J,vt){$===null&&($=yt);let Tt=J.isMesh&&J.matrixWorld.determinant()<0,Lt=Zr(N,$,ot,st,J);kt.setMaterial(st,Tt);let Ut=ot.index,$t=1;if(st.wireframe===!0){if(Ut=ft.getWireframeAttribute(ot),Ut===void 0)return;$t=2}let Qt=ot.drawRange,Ft=ot.attributes.position,le=Qt.start*$t,xe=(Qt.start+Qt.count)*$t;vt!==null&&(le=Math.max(le,vt.start*$t),xe=Math.min(xe,(vt.start+vt.count)*$t)),Ut!==null?(le=Math.max(le,0),xe=Math.min(xe,Ut.count)):Ft!=null&&(le=Math.max(le,0),xe=Math.min(xe,Ft.count));let ve=xe-le;if(ve<0||ve===1/0)return;Vt.setup(J,st,Lt,ot,Ut);let Ze,Jt=It;if(Ut!==null&&(Ze=ht.get(Ut),Jt=ce,Jt.setIndex(Ze)),J.isMesh)st.wireframe===!0?(kt.setLineWidth(st.wireframeLinewidth*qt()),Jt.setMode(q.LINES)):Jt.setMode(q.TRIANGLES);else if(J.isLine){let Bt=st.linewidth;Bt===void 0&&(Bt=1),kt.setLineWidth(Bt*qt()),J.isLineSegments?Jt.setMode(q.LINES):J.isLineLoop?Jt.setMode(q.LINE_LOOP):Jt.setMode(q.LINE_STRIP)}else J.isPoints?Jt.setMode(q.POINTS):J.isSprite&&Jt.setMode(q.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Jt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))Jt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Bt=J._multiDrawStarts,en=J._multiDrawCounts,ae=J._multiDrawCount,An=Ut?ht.get(Ut).bytesPerElement:1,In=Ht.get(st).currentProgram.getUniforms();for(let We=0;We<ae;We++)In.setValue(q,"_gl_DrawID",We),Jt.render(Bt[We]/An,en[We])}else if(J.isInstancedMesh)Jt.renderInstances(le,ve,J.count);else if(ot.isInstancedBufferGeometry){let Bt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,en=Math.min(ot.instanceCount,Bt);Jt.renderInstances(le,ve,en)}else Jt.render(le,ve)};function pe(N,$,ot){N.transparent===!0&&N.side===Ne&&N.forceSinglePass===!1?(N.side=on,N.needsUpdate=!0,Yi(N,$,ot),N.side=Fi,N.needsUpdate=!0,Yi(N,$,ot),N.side=Ne):Yi(N,$,ot)}this.compile=function(N,$,ot=null){ot===null&&(ot=N),d=ue.get(ot),d.init($),y.push(d),ot.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),N!==ot&&N.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),d.setupLights();let st=new Set;return N.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let vt=J.material;if(vt)if(Array.isArray(vt))for(let Tt=0;Tt<vt.length;Tt++){let Lt=vt[Tt];pe(Lt,ot,J),st.add(Lt)}else pe(vt,ot,J),st.add(vt)}),y.pop(),d=null,st},this.compileAsync=function(N,$,ot=null){let st=this.compile(N,$,ot);return new Promise(J=>{function vt(){if(st.forEach(function(Tt){Ht.get(Tt).currentProgram.isReady()&&st.delete(Tt)}),st.size===0){J(N);return}setTimeout(vt,10)}Ot.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let hn=null;function un(N){hn&&hn(N)}function si(){yn.stop()}function lr(){yn.start()}let yn=new nf;yn.setAnimationLoop(un),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(N){hn=N,at.setAnimationLoop(N),N===null?yn.stop():yn.start()},at.addEventListener("sessionstart",si),at.addEventListener("sessionend",lr),this.render=function(N,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera($),$=at.getCamera()),N.isScene===!0&&N.onBeforeRender(_,N,$,w),d=ue.get(N,y.length),d.init($),y.push(d),lt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B.setFromProjectionMatrix(lt),Y=this.localClippingEnabled,Q=xt.init(this.clippingPlanes,Y),m=At.get(N,v.length),m.init(),v.push(m),at.enabled===!0&&at.isPresenting===!0){let vt=_.xr.getDepthSensingMesh();vt!==null&&Ti(vt,$,-1/0,_.sortObjects)}Ti(N,$,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(k,G),Pt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Pt&&Xt.addToRenderList(m,N),this.info.render.frame++,Q===!0&&xt.beginShadows();let ot=d.state.shadowsArray;Ct.render(ot,N,$),Q===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=m.opaque,J=m.transmissive;if(d.setupLights(),$.isArrayCamera){let vt=$.cameras;if(J.length>0)for(let Tt=0,Lt=vt.length;Tt<Lt;Tt++){let Ut=vt[Tt];ur(st,J,N,Ut)}Pt&&Xt.render(N);for(let Tt=0,Lt=vt.length;Tt<Lt;Tt++){let Ut=vt[Tt];hr(m,N,Ut,Ut.viewport)}}else J.length>0&&ur(st,J,N,$),Pt&&Xt.render(N),hr(m,N,$);w!==null&&(O.updateMultisampleRenderTarget(w),O.updateRenderTargetMipmap(w)),N.isScene===!0&&N.onAfterRender(_,N,$),Vt.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(d=y[y.length-1],Q===!0&&xt.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Ti(N,$,ot,st){if(N.visible===!1)return;if(N.layers.test($.layers)){if(N.isGroup)ot=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update($);else if(N.isLight)d.pushLight(N),N.castShadow&&d.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||B.intersectsSprite(N)){st&&pt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(lt);let Tt=ct.update(N),Lt=N.material;Lt.visible&&m.push(N,Tt,Lt,ot,pt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||B.intersectsObject(N))){let Tt=ct.update(N),Lt=N.material;if(st&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),pt.copy(N.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),pt.copy(Tt.boundingSphere.center)),pt.applyMatrix4(N.matrixWorld).applyMatrix4(lt)),Array.isArray(Lt)){let Ut=Tt.groups;for(let $t=0,Qt=Ut.length;$t<Qt;$t++){let Ft=Ut[$t],le=Lt[Ft.materialIndex];le&&le.visible&&m.push(N,Tt,le,ot,pt.z,Ft)}}else Lt.visible&&m.push(N,Tt,Lt,ot,pt.z,null)}}let vt=N.children;for(let Tt=0,Lt=vt.length;Tt<Lt;Tt++)Ti(vt[Tt],$,ot,st)}function hr(N,$,ot,st){let J=N.opaque,vt=N.transmissive,Tt=N.transparent;d.setupLightsView(ot),Q===!0&&xt.setGlobalState(_.clippingPlanes,ot),st&&kt.viewport(C.copy(st)),J.length>0&&fs(J,$,ot),vt.length>0&&fs(vt,$,ot),Tt.length>0&&fs(Tt,$,ot),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function ur(N,$,ot,st){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[st.id]===void 0&&(d.state.transmissionRenderTarget[st.id]=new qn(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?ls:xi,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let vt=d.state.transmissionRenderTarget[st.id],Tt=st.viewport||C;vt.setSize(Tt.z,Tt.w);let Lt=_.getRenderTarget();_.setRenderTarget(vt),_.getClearColor(R),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),Pt&&Xt.render(ot);let Ut=_.toneMapping;_.toneMapping=Ni;let $t=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),d.setupLightsView(st),Q===!0&&xt.setGlobalState(_.clippingPlanes,st),fs(N,ot,st),O.updateMultisampleRenderTarget(vt),O.updateRenderTargetMipmap(vt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Ft=0,le=$.length;Ft<le;Ft++){let xe=$[Ft],ve=xe.object,Ze=xe.geometry,Jt=xe.material,Bt=xe.group;if(Jt.side===Ne&&ve.layers.test(st.layers)){let en=Jt.side;Jt.side=on,Jt.needsUpdate=!0,fr(ve,ot,st,Ze,Jt,Bt),Jt.side=en,Jt.needsUpdate=!0,Qt=!0}}Qt===!0&&(O.updateMultisampleRenderTarget(vt),O.updateRenderTargetMipmap(vt))}_.setRenderTarget(Lt),_.setClearColor(R,F),$t!==void 0&&(st.viewport=$t),_.toneMapping=Ut}function fs(N,$,ot){let st=$.isScene===!0?$.overrideMaterial:null;for(let J=0,vt=N.length;J<vt;J++){let Tt=N[J],Lt=Tt.object,Ut=Tt.geometry,$t=st===null?Tt.material:st,Qt=Tt.group;Lt.layers.test(ot.layers)&&fr(Lt,$,ot,Ut,$t,Qt)}}function fr(N,$,ot,st,J,vt){N.onBeforeRender(_,$,ot,st,J,vt),N.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),J.onBeforeRender(_,$,ot,st,N,vt),J.transparent===!0&&J.side===Ne&&J.forceSinglePass===!1?(J.side=on,J.needsUpdate=!0,_.renderBufferDirect(ot,$,st,J,N,vt),J.side=Fi,J.needsUpdate=!0,_.renderBufferDirect(ot,$,st,J,N,vt),J.side=Ne):_.renderBufferDirect(ot,$,st,J,N,vt),N.onAfterRender(_,$,ot,st,J,vt)}function Yi(N,$,ot){$.isScene!==!0&&($=yt);let st=Ht.get(N),J=d.state.lights,vt=d.state.shadowsArray,Tt=J.state.version,Lt=Nt.getParameters(N,J.state,vt,$,ot),Ut=Nt.getProgramCacheKey(Lt),$t=st.programs;st.environment=N.isMeshStandardMaterial?$.environment:null,st.fog=$.fog,st.envMap=(N.isMeshStandardMaterial?nt:D).get(N.envMap||st.environment),st.envMapRotation=st.environment!==null&&N.envMap===null?$.environmentRotation:N.envMapRotation,$t===void 0&&(N.addEventListener("dispose",Kt),$t=new Map,st.programs=$t);let Qt=$t.get(Ut);if(Qt!==void 0){if(st.currentProgram===Qt&&st.lightsStateVersion===Tt)return dr(N,Lt),Qt}else Lt.uniforms=Nt.getUniforms(N),N.onBeforeCompile(Lt,_),Qt=Nt.acquireProgram(Lt,Ut),$t.set(Ut,Qt),st.uniforms=Lt.uniforms;let Ft=st.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ft.clippingPlanes=xt.uniform),dr(N,Lt),st.needsLights=$r(N),st.lightsStateVersion=Tt,st.needsLights&&(Ft.ambientLightColor.value=J.state.ambient,Ft.lightProbe.value=J.state.probe,Ft.directionalLights.value=J.state.directional,Ft.directionalLightShadows.value=J.state.directionalShadow,Ft.spotLights.value=J.state.spot,Ft.spotLightShadows.value=J.state.spotShadow,Ft.rectAreaLights.value=J.state.rectArea,Ft.ltc_1.value=J.state.rectAreaLTC1,Ft.ltc_2.value=J.state.rectAreaLTC2,Ft.pointLights.value=J.state.point,Ft.pointLightShadows.value=J.state.pointShadow,Ft.hemisphereLights.value=J.state.hemi,Ft.directionalShadowMap.value=J.state.directionalShadowMap,Ft.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ft.spotShadowMap.value=J.state.spotShadowMap,Ft.spotLightMatrix.value=J.state.spotLightMatrix,Ft.spotLightMap.value=J.state.spotLightMap,Ft.pointShadowMap.value=J.state.pointShadowMap,Ft.pointShadowMatrix.value=J.state.pointShadowMatrix),st.currentProgram=Qt,st.uniformsList=null,Qt}function Yr(N){if(N.uniformsList===null){let $=N.currentProgram.getUniforms();N.uniformsList=zs.seqWithValue($.seq,N.uniforms)}return N.uniformsList}function dr(N,$){let ot=Ht.get(N);ot.outputColorSpace=$.outputColorSpace,ot.batching=$.batching,ot.batchingColor=$.batchingColor,ot.instancing=$.instancing,ot.instancingColor=$.instancingColor,ot.instancingMorph=$.instancingMorph,ot.skinning=$.skinning,ot.morphTargets=$.morphTargets,ot.morphNormals=$.morphNormals,ot.morphColors=$.morphColors,ot.morphTargetsCount=$.morphTargetsCount,ot.numClippingPlanes=$.numClippingPlanes,ot.numIntersection=$.numClipIntersection,ot.vertexAlphas=$.vertexAlphas,ot.vertexTangents=$.vertexTangents,ot.toneMapping=$.toneMapping}function Zr(N,$,ot,st,J){$.isScene!==!0&&($=yt),O.resetTextureUnits();let vt=$.fog,Tt=st.isMeshStandardMaterial?$.environment:null,Lt=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Zs,Ut=(st.isMeshStandardMaterial?nt:D).get(st.envMap||Tt),$t=st.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Qt=!!ot.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Ft=!!ot.morphAttributes.position,le=!!ot.morphAttributes.normal,xe=!!ot.morphAttributes.color,ve=Ni;st.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ve=_.toneMapping);let Ze=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Jt=Ze!==void 0?Ze.length:0,Bt=Ht.get(st),en=d.state.lights;if(Q===!0&&(Y===!0||N!==b)){let Mn=N===b&&st.id===S;xt.setState(st,N,Mn)}let ae=!1;st.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==en.state.version||Bt.outputColorSpace!==Lt||J.isBatchedMesh&&Bt.batching===!1||!J.isBatchedMesh&&Bt.batching===!0||J.isBatchedMesh&&Bt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Bt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Bt.instancing===!1||!J.isInstancedMesh&&Bt.instancing===!0||J.isSkinnedMesh&&Bt.skinning===!1||!J.isSkinnedMesh&&Bt.skinning===!0||J.isInstancedMesh&&Bt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Bt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Bt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Bt.instancingMorph===!1&&J.morphTexture!==null||Bt.envMap!==Ut||st.fog===!0&&Bt.fog!==vt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==xt.numPlanes||Bt.numIntersection!==xt.numIntersection)||Bt.vertexAlphas!==$t||Bt.vertexTangents!==Qt||Bt.morphTargets!==Ft||Bt.morphNormals!==le||Bt.morphColors!==xe||Bt.toneMapping!==ve||Bt.morphTargetsCount!==Jt)&&(ae=!0):(ae=!0,Bt.__version=st.version);let An=Bt.currentProgram;ae===!0&&(An=Yi(st,$,J));let In=!1,We=!1,Ai=!1,ye=An.getUniforms(),_n=Bt.uniforms;if(kt.useProgram(An.program)&&(In=!0,We=!0,Ai=!0),st.id!==S&&(S=st.id,We=!0),In||b!==N){kt.buffers.depth.getReversed()?(j.copy(N.projectionMatrix),$d(j),jd(j),ye.setValue(q,"projectionMatrix",j)):ye.setValue(q,"projectionMatrix",N.projectionMatrix),ye.setValue(q,"viewMatrix",N.matrixWorldInverse);let Fn=ye.map.cameraPosition;Fn!==void 0&&Fn.setValue(q,dt.setFromMatrixPosition(N.matrixWorld)),Wt.logarithmicDepthBuffer&&ye.setValue(q,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&ye.setValue(q,"isOrthographic",N.isOrthographicCamera===!0),b!==N&&(b=N,We=!0,Ai=!0)}if(J.isSkinnedMesh){ye.setOptional(q,J,"bindMatrix"),ye.setOptional(q,J,"bindMatrixInverse");let Mn=J.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),ye.setValue(q,"boneTexture",Mn.boneTexture,O))}J.isBatchedMesh&&(ye.setOptional(q,J,"batchingTexture"),ye.setValue(q,"batchingTexture",J._matricesTexture,O),ye.setOptional(q,J,"batchingIdTexture"),ye.setValue(q,"batchingIdTexture",J._indirectTexture,O),ye.setOptional(q,J,"batchingColorTexture"),J._colorsTexture!==null&&ye.setValue(q,"batchingColorTexture",J._colorsTexture,O));let ri=ot.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&Zt.update(J,ot,An),(We||Bt.receiveShadow!==J.receiveShadow)&&(Bt.receiveShadow=J.receiveShadow,ye.setValue(q,"receiveShadow",J.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(_n.envMap.value=Ut,_n.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&$.environment!==null&&(_n.envMapIntensity.value=$.environmentIntensity),We&&(ye.setValue(q,"toneMappingExposure",_.toneMappingExposure),Bt.needsLights&&ds(_n,Ai),vt&&st.fog===!0&&St.refreshFogUniforms(_n,vt),St.refreshMaterialUniforms(_n,st,A,L,d.state.transmissionRenderTarget[N.id]),zs.upload(q,Yr(Bt),_n,O)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(zs.upload(q,Yr(Bt),_n,O),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&ye.setValue(q,"center",J.center),ye.setValue(q,"modelViewMatrix",J.modelViewMatrix),ye.setValue(q,"normalMatrix",J.normalMatrix),ye.setValue(q,"modelMatrix",J.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let Mn=st.uniformsGroups;for(let Fn=0,kn=Mn.length;Fn<kn;Fn++){let pr=Mn[Fn];Z.update(pr,An),Z.bind(pr,An)}}return An}function ds(N,$){N.ambientLightColor.needsUpdate=$,N.lightProbe.needsUpdate=$,N.directionalLights.needsUpdate=$,N.directionalLightShadows.needsUpdate=$,N.pointLights.needsUpdate=$,N.pointLightShadows.needsUpdate=$,N.spotLights.needsUpdate=$,N.spotLightShadows.needsUpdate=$,N.rectAreaLights.needsUpdate=$,N.hemisphereLights.needsUpdate=$}function $r(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(N,$,ot){Ht.get(N.texture).__webglTexture=$,Ht.get(N.depthTexture).__webglTexture=ot;let st=Ht.get(N);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=ot===void 0,st.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,$){let ot=Ht.get(N);ot.__webglFramebuffer=$,ot.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(N,$=0,ot=0){w=N,M=$,E=ot;let st=!0,J=null,vt=!1,Tt=!1;if(N){let Ut=Ht.get(N);if(Ut.__useDefaultFramebuffer!==void 0)kt.bindFramebuffer(q.FRAMEBUFFER,null),st=!1;else if(Ut.__webglFramebuffer===void 0)O.setupRenderTarget(N);else if(Ut.__hasExternalTextures)O.rebindTextures(N,Ht.get(N.texture).__webglTexture,Ht.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Ft=N.depthTexture;if(Ut.__boundDepthTexture!==Ft){if(Ft!==null&&Ht.has(Ft)&&(N.width!==Ft.image.width||N.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(N)}}let $t=N.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Tt=!0);let Qt=Ht.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Qt[$])?J=Qt[$][ot]:J=Qt[$],vt=!0):N.samples>0&&O.useMultisampledRTT(N)===!1?J=Ht.get(N).__webglMultisampledFramebuffer:Array.isArray(Qt)?J=Qt[ot]:J=Qt,C.copy(N.viewport),U.copy(N.scissor),I=N.scissorTest}else C.copy(W).multiplyScalar(A).floor(),U.copy(K).multiplyScalar(A).floor(),I=tt;if(kt.bindFramebuffer(q.FRAMEBUFFER,J)&&st&&kt.drawBuffers(N,J),kt.viewport(C),kt.scissor(U),kt.setScissorTest(I),vt){let Ut=Ht.get(N.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ut.__webglTexture,ot)}else if(Tt){let Ut=Ht.get(N.texture),$t=$||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ut.__webglTexture,ot||0,$t)}S=-1},this.readRenderTargetPixels=function(N,$,ot,st,J,vt,Tt){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Ht.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){kt.bindFramebuffer(q.FRAMEBUFFER,Lt);try{let Ut=N.texture,$t=Ut.format,Qt=Ut.type;if(!Wt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=N.width-st&&ot>=0&&ot<=N.height-J&&q.readPixels($,ot,st,J,jt.convert($t),jt.convert(Qt),vt)}finally{let Ut=w!==null?Ht.get(w).__webglFramebuffer:null;kt.bindFramebuffer(q.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(N,$,ot,st,J,vt,Tt){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Ht.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){let Ut=N.texture,$t=Ut.format,Qt=Ut.type;if(!Wt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=N.width-st&&ot>=0&&ot<=N.height-J){kt.bindFramebuffer(q.FRAMEBUFFER,Lt);let Ft=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ft),q.bufferData(q.PIXEL_PACK_BUFFER,vt.byteLength,q.STREAM_READ),q.readPixels($,ot,st,J,jt.convert($t),jt.convert(Qt),0);let le=w!==null?Ht.get(w).__webglFramebuffer:null;kt.bindFramebuffer(q.FRAMEBUFFER,le);let xe=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Zd(q,xe,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ft),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,vt),q.deleteBuffer(Ft),q.deleteSync(xe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,$=null,ot=0){N.isTexture!==!0&&(Sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,N=arguments[1]);let st=Math.pow(2,-ot),J=Math.floor(N.image.width*st),vt=Math.floor(N.image.height*st),Tt=$!==null?$.x:0,Lt=$!==null?$.y:0;O.setTexture2D(N,0),q.copyTexSubImage2D(q.TEXTURE_2D,ot,0,0,Tt,Lt,J,vt),kt.unbindTexture()},this.copyTextureToTexture=function(N,$,ot=null,st=null,J=0){N.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,N=arguments[1],$=arguments[2],J=arguments[3]||0,ot=null);let vt,Tt,Lt,Ut,$t,Qt,Ft,le,xe,ve=N.isCompressedTexture?N.mipmaps[J]:N.image;ot!==null?(vt=ot.max.x-ot.min.x,Tt=ot.max.y-ot.min.y,Lt=ot.isBox3?ot.max.z-ot.min.z:1,Ut=ot.min.x,$t=ot.min.y,Qt=ot.isBox3?ot.min.z:0):(vt=ve.width,Tt=ve.height,Lt=ve.depth||1,Ut=0,$t=0,Qt=0),st!==null?(Ft=st.x,le=st.y,xe=st.z):(Ft=0,le=0,xe=0);let Ze=jt.convert($.format),Jt=jt.convert($.type),Bt;$.isData3DTexture?(O.setTexture3D($,0),Bt=q.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(O.setTexture2DArray($,0),Bt=q.TEXTURE_2D_ARRAY):(O.setTexture2D($,0),Bt=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,$.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,$.unpackAlignment);let en=q.getParameter(q.UNPACK_ROW_LENGTH),ae=q.getParameter(q.UNPACK_IMAGE_HEIGHT),An=q.getParameter(q.UNPACK_SKIP_PIXELS),In=q.getParameter(q.UNPACK_SKIP_ROWS),We=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,ve.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ve.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ut),q.pixelStorei(q.UNPACK_SKIP_ROWS,$t),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Qt);let Ai=N.isDataArrayTexture||N.isData3DTexture,ye=$.isDataArrayTexture||$.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){let _n=Ht.get(N),ri=Ht.get($),Mn=Ht.get(_n.__renderTarget),Fn=Ht.get(ri.__renderTarget);kt.bindFramebuffer(q.READ_FRAMEBUFFER,Mn.__webglFramebuffer),kt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let kn=0;kn<Lt;kn++)Ai&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ht.get(N).__webglTexture,J,Qt+kn),N.isDepthTexture?(ye&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ht.get($).__webglTexture,J,xe+kn),q.blitFramebuffer(Ut,$t,vt,Tt,Ft,le,vt,Tt,q.DEPTH_BUFFER_BIT,q.NEAREST)):ye?q.copyTexSubImage3D(Bt,J,Ft,le,xe+kn,Ut,$t,vt,Tt):q.copyTexSubImage2D(Bt,J,Ft,le,xe+kn,Ut,$t,vt,Tt);kt.bindFramebuffer(q.READ_FRAMEBUFFER,null),kt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ye?N.isDataTexture||N.isData3DTexture?q.texSubImage3D(Bt,J,Ft,le,xe,vt,Tt,Lt,Ze,Jt,ve.data):$.isCompressedArrayTexture?q.compressedTexSubImage3D(Bt,J,Ft,le,xe,vt,Tt,Lt,Ze,ve.data):q.texSubImage3D(Bt,J,Ft,le,xe,vt,Tt,Lt,Ze,Jt,ve):N.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,J,Ft,le,vt,Tt,Ze,Jt,ve.data):N.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,J,Ft,le,ve.width,ve.height,Ze,ve.data):q.texSubImage2D(q.TEXTURE_2D,J,Ft,le,vt,Tt,Ze,Jt,ve);q.pixelStorei(q.UNPACK_ROW_LENGTH,en),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ae),q.pixelStorei(q.UNPACK_SKIP_PIXELS,An),q.pixelStorei(q.UNPACK_SKIP_ROWS,In),q.pixelStorei(q.UNPACK_SKIP_IMAGES,We),J===0&&$.generateMipmaps&&q.generateMipmap(Bt),kt.unbindTexture()},this.copyTextureToTexture3D=function(N,$,ot=null,st=null,J=0){return N.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,st=arguments[1]||null,N=arguments[2],$=arguments[3],J=arguments[4]||0),Sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,$,ot,st,J)},this.initRenderTarget=function(N){Ht.get(N).__webglFramebuffer===void 0&&O.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?O.setTextureCube(N,0):N.isData3DTexture?O.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?O.setTexture2DArray(N,0):O.setTexture2D(N,0),kt.unbindTexture()},this.resetState=function(){M=0,E=0,w=null,kt.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}},Go=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Oi=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ye,this.environmentIntensity=1,this.environmentRotation=new Ye,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Pr=class extends Yn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}};var fl=class extends En{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Pn,h=Pn,u,p){super(null,o,a,l,c,h,i,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class extends Fe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rs=new te,wu=new te,vo=[],Tu=new vi,Wx=new te,_r=new Gt,Mr=new Dn,wn=class extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),Tu.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(Tu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),Mr.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),t.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Rs),wu.multiplyMatrices(n,Rs),_r.matrixWorld=wu,_r.raycast(t,vo);for(let o=0,a=vo.length;o<a;o++){let l=vo[o];l.instanceId=r,l.object=this,e.push(l)}vo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new fl(new Float32Array(i*this.count),i,this.count,Fl,ni));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var yi=class extends Yn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wo=new X,Xo=new X,Au=new te,br=new Bs,yo=new Dn,lc=new X,Ru=new X,dl=class extends $e{constructor(t=new se,e=new yi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Wo.fromBufferAttribute(e,i-1),Xo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Wo.distanceTo(Xo);t.setAttribute("lineDistance",new Et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(i),yo.radius+=r,t.ray.intersectsSphere(yo)===!1)return;Au.copy(i).invert(),br.copy(t.ray).applyMatrix4(Au);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let x=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=x,m=f-1;g<m;g+=c){let d=h.getX(g),v=h.getX(g+1),y=_o(this,t,br,l,d,v);y&&e.push(y)}if(this.isLineLoop){let g=h.getX(f-1),m=h.getX(x),d=_o(this,t,br,l,g,m);d&&e.push(d)}}else{let x=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let g=x,m=f-1;g<m;g+=c){let d=_o(this,t,br,l,g,g+1);d&&e.push(d)}if(this.isLineLoop){let g=_o(this,t,br,l,f-1,x);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _o(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(Wo.fromBufferAttribute(o,i),Xo.fromBufferAttribute(o,r),e.distanceSqToSegment(Wo,Xo,lc,Ru)>n)return;lc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(lc);if(!(l<t.near||l>t.far))return{distance:l,point:Ru.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Cu=new X,Pu=new X,Bi=class extends dl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Cu.fromBufferAttribute(e,i),Pu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Cu.distanceTo(Pu);t.setAttribute("lineDistance",new Et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ws=class extends Yn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Iu=new te,pl=new Bs,Mo=new Dn,bo=new X,Ir=class extends $e{constructor(t=new se,e=new Ws){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(i),Mo.radius+=r,t.ray.intersectsSphere(Mo)===!1)return;Iu.copy(i).invert(),pl.copy(t.ray).applyMatrix4(Iu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),x=Math.min(c.count,o.start+o.count);for(let f=p,g=x;f<g;f++){let m=c.getX(f);bo.fromBufferAttribute(u,m),Lu(bo,m,l,i,t,e,this)}}else{let p=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let f=p,g=x;f<g;f++)bo.fromBufferAttribute(u,f),Lu(bo,f,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lu(s,t,e,n,i,r,o){let a=pl.distanceSqToPoint(s);if(a<e){let l=new X;pl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Oe=class extends En{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xs=class s extends se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new X,h=new ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let x=n+u/e*i;c.x=t*Math.cos(x),c.y=t*Math.sin(x),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Et(o,3)),this.setAttribute("normal",new Et(a,3)),this.setAttribute("uv",new Et(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Un=class s extends se{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],p=[],x=[],f=0,g=[],m=n/2,d=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(p,3)),this.setAttribute("uv",new Et(x,2));function v(){let _=new X,T=new X,M=0,E=(e-t)/n;for(let w=0;w<=r;w++){let S=[],b=w/r,C=b*(e-t)+t;for(let U=0;U<=i;U++){let I=U/i,R=I*l+a,F=Math.sin(R),P=Math.cos(R);T.x=C*F,T.y=-b*n+m,T.z=C*P,u.push(T.x,T.y,T.z),_.set(F,E,P).normalize(),p.push(_.x,_.y,_.z),x.push(I,1-b),S.push(f++)}g.push(S)}for(let w=0;w<i;w++)for(let S=0;S<r;S++){let b=g[S][w],C=g[S+1][w],U=g[S+1][w+1],I=g[S][w+1];(t>0||S!==0)&&(h.push(b,C,I),M+=3),(e>0||S!==r-1)&&(h.push(C,U,I),M+=3)}c.addGroup(d,M,0),d+=M}function y(_){let T=f,M=new ie,E=new X,w=0,S=_===!0?t:e,b=_===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,m*b,0),p.push(0,b,0),x.push(.5,.5),f++;let C=f;for(let U=0;U<=i;U++){let R=U/i*l+a,F=Math.cos(R),P=Math.sin(R);E.x=S*P,E.y=m*b,E.z=S*F,u.push(E.x,E.y,E.z),p.push(0,b,0),M.x=F*.5+.5,M.y=P*.5*b+.5,x.push(M.x,M.y),f++}for(let U=0;U<i;U++){let I=T+U,R=C+U;_===!0?h.push(R,R+1,I):h.push(R+1,R,I),w+=3}c.addGroup(d,w,_===!0?1:2),d+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xx={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=cf(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,p,x;if(n&&(r=jx(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let f=e;f<i;f+=e)u=s[f],p=s[f+1],u<a&&(a=u),p<l&&(l=p),u>c&&(c=u),p>h&&(h=p);x=Math.max(c-a,h-l),x=x!==0?32767/x:0}return Lr(r,o,e,a,l,x,0),o}};function cf(s,t,e,n,i){let r,o;if(i===a1(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Du(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Du(r,s[r],s[r+1],o);return o&&ta(o,o.next)&&(zr(o),o=o.next),o}function rs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ta(e,e.next)||Te(e.prev,e,e.next)===0)){if(zr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Lr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&e1(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Yx(s,n,i,r):qx(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),zr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Zx(rs(s),t,e),Lr(s,t,e,n,i,r,2)):o===2&&$x(s,t,e,n,i,r):Lr(rs(s),t,e,n,i,r,1);break}}}function qx(s){let t=s.prev,e=s,n=s.next;if(Te(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,p=i>r?i>o?i:o:r>o?r:o,x=a>l?a>c?a:c:l>c?l:c,f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=p&&f.y>=u&&f.y<=x&&Ps(i,a,r,l,o,c,f.x,f.y)&&Te(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Yx(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Te(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,p=o.y,x=a<l?a<c?a:c:l<c?l:c,f=h<u?h<p?h:p:u<p?u:p,g=a>l?a>c?a:c:l>c?l:c,m=h>u?h>p?h:p:u>p?u:p,d=ml(x,f,t,e,n),v=ml(g,m,t,e,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=d&&_&&_.z<=v;){if(y.x>=x&&y.x<=g&&y.y>=f&&y.y<=m&&y!==i&&y!==o&&Ps(a,h,l,u,c,p,y.x,y.y)&&Te(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=x&&_.x<=g&&_.y>=f&&_.y<=m&&_!==i&&_!==o&&Ps(a,h,l,u,c,p,_.x,_.y)&&Te(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=x&&y.x<=g&&y.y>=f&&y.y<=m&&y!==i&&y!==o&&Ps(a,h,l,u,c,p,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=x&&_.x<=g&&_.y>=f&&_.y<=m&&_!==i&&_!==o&&Ps(a,h,l,u,c,p,_.x,_.y)&&Te(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Zx(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!ta(i,r)&&lf(i,n,n.next,r)&&Dr(i,r)&&Dr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),zr(n),zr(n.next),n=s=r),n=n.next}while(n!==s);return rs(n)}function $x(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&s1(o,a)){let l=hf(o,a);o=rs(o,o.next),l=rs(l,l.next),Lr(o,t,e,n,i,r,0),Lr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function jx(s,t,e,n){let i=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=cf(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(i1(c));for(i.sort(Jx),r=0;r<i.length;r++)e=Kx(i[r],e);return e}function Jx(s,t){return s.x-t.x}function Kx(s,t){let e=Qx(s,t);if(!e)return t;let n=hf(e,s);return rs(n,n.next),rs(e,e.next)}function Qx(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,i=e.x<e.next.x?e:e.next,p===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Ps(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Dr(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&t1(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function t1(s,t){return Te(s.prev,s,t.prev)<0&&Te(t.next,s,s.next)<0}function e1(s,t,e,n){let i=s;do i.z===0&&(i.z=ml(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,n1(i)}function n1(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function ml(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function i1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ps(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function s1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!r1(s,t)&&(Dr(s,t)&&Dr(t,s)&&o1(s,t)&&(Te(s.prev,s,t.prev)||Te(s,t.prev,t))||ta(s,t)&&Te(s.prev,s,s.next)>0&&Te(t.prev,t,t.next)>0)}function Te(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ta(s,t){return s.x===t.x&&s.y===t.y}function lf(s,t,e,n){let i=Eo(Te(s,t,e)),r=Eo(Te(s,t,n)),o=Eo(Te(e,n,s)),a=Eo(Te(e,n,t));return!!(i!==r&&o!==a||i===0&&So(s,e,t)||r===0&&So(s,n,t)||o===0&&So(e,s,n)||a===0&&So(e,t,n))}function So(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Eo(s){return s>0?1:s<0?-1:0}function r1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&lf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Dr(s,t){return Te(s.prev,s,s.next)<0?Te(s,t,s.next)>=0&&Te(s,s.prev,t)>=0:Te(s,t,s.prev)<0||Te(s,s.next,t)<0}function o1(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function hf(s,t){let e=new gl(s.i,s.x,s.y),n=new gl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Du(s,t,e,n){let i=new gl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function zr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function gl(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function a1(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var os=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];zu(t),Uu(n,t);let o=t.length;e.forEach(zu);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Uu(n,e[l]);let a=Xx.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function zu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Uu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var qs=class s extends se{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new X,p=new X,x=[],f=[],g=[],m=[];for(let d=0;d<=n;d++){let v=[],y=d/n,_=0;d===0&&o===0?_=.5/e:d===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let M=T/e;u.x=-t*Math.cos(i+M*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+M*r)*Math.sin(o+y*a),f.push(u.x,u.y,u.z),p.copy(u).normalize(),g.push(p.x,p.y,p.z),m.push(M+_,1-y),v.push(c++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let y=h[d][v+1],_=h[d][v],T=h[d+1][v],M=h[d+1][v+1];(d!==0||o>0)&&x.push(y,_,M),(d!==n-1||l<Math.PI)&&x.push(_,T,M)}this.setIndex(x),this.setAttribute("position",new Et(f,3)),this.setAttribute("normal",new Et(g,3)),this.setAttribute("uv",new Et(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gn=class extends Yn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ae=class extends Yn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function wo(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function c1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Ys=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xl=class extends Ys{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ph:r=t,a=2*e-n;break;case Ih:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ph:o=t,l=2*n-e;break;case Ih:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,x=this._weightNext,f=(n-e)/(i-e),g=f*f,m=g*f,d=-p*m+2*p*g-p*f,v=(1+p)*m+(-1.5-2*p)*g+(-.5+p)*f+1,y=(-1-x)*m+(1.5+x)*g+.5*f,_=x*m-x*g;for(let T=0;T!==a;++T)r[T]=d*o[h+T]+v*o[c+T]+y*o[l+T]+_*o[u+T];return r}},vl=class extends Ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},yl=class extends Ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Zn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wo(e,this.TimeBufferType),this.values=wo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wo(t.times,Array),values:wo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Lo:e=this.InterpolantFactoryMethodDiscrete;break;case $c:e=this.InterpolantFactoryMethodLinear;break;case za:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return $c;case this.InterpolantFactoryMethodSmooth:return za}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&c1(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===za,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,p=u-n,x=u+n;for(let f=0;f!==n;++f){let g=e[u+f];if(g!==e[p+f]||g!==e[x+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let x=0;x!==n;++x)e[p+x]=e[u+x]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=$c;var as=class extends Zn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Lo;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Zn{};_l.prototype.ValueTypeName="color";var Ml=class extends Zn{};Ml.prototype.ValueTypeName="number";var bl=class extends Ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)ke.slerpFlat(r,0,o,c-a,o,c,l);return r}},qo=class extends Zn{InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Zn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Lo;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Zn{};Sl.prototype.ValueTypeName="vector";var El=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let x=c[u],f=c[u+1];if(x.global&&(x.lastIndex=0),x.test(h))return f}return null}}},l1=new El,wl=class{constructor(t){this.manager=t!==void 0?t:l1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yo=class extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Zo=class extends Yo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},hc=new te,Nu=new X,Fu=new X,Tl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Nu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nu),Fu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fu),e.updateMatrixWorld(),hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Al=class extends Tl{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$o=class extends Yo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Al}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var _i=class extends se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Wl="\\[\\]\\.:\\/",h1=new RegExp("["+Wl+"]","g"),Xl="[^"+Wl+"]",u1="[^"+Wl.replace("\\.","")+"]",f1=/((?:WC+[\/:])*)/.source.replace("WC",Xl),d1=/(WCOD+)?/.source.replace("WCOD",u1),p1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xl),m1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xl),g1=new RegExp("^"+f1+d1+p1+m1+"$"),x1=["material","materials","bones","map"],Rl=class{constructor(t,e,n){let i=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(h1,"")}static parseTrackName(t){let e=g1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);x1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Rl;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zv=new Float32Array(1);var ku=new te,jo=class{constructor(t,e,n=0,i=1/0){this.ray=new Bs(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ku.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ku),this}intersectObject(t,e=!0,n=[]){return Cl(t,this,n,e),n.sort(Ou),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Cl(t[i],this,n,e);return n.sort(Ou),n}};function Ou(s,t){return s.distance-t.distance}function Cl(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Cl(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pl);var Hi=class s{constructor(t,e,n){this.idx=t,this.base=e,this.ver=n||"",this.cell=40,this.stations=t.st.map(i=>({name:i[0],lon:i[1],lat:i[2],halt:!!i[3],x:0,z:0,on:[]})),this.clear()}clear(){this.edges=[],this.list=[],this.links=new Map,this.state=new Map,this.onEdge=new Map,this.grid=new Map,this.cells=new Map;for(let t of this.stations)t.on=[]}setOrigin(t){this.clear();let e=t.lat/1e7,n=Math.PI/180;this.raw={lat:e,lon:t.lon/1e7,kx:111412.88*Math.cos(e*n)-93.5*Math.cos(3*e*n),ky:111132.95-559.85*Math.cos(2*e*n),h0:0};for(let i of this.stations)i.x=this.X(i.lon),i.z=this.Z(i.lat);this.gen=(this.gen||0)+1}X(t){return(t/1e7-this.raw.lon)*this.raw.kx}Z(t){return-(t/1e7-this.raw.lat)*this.raw.ky}pts(t){let e=[],n=0,i=0;for(let r=0;r<t.length;r+=2)n+=t[r],i+=t[r+1],e.push([this.X(n),this.Z(i)]);return e}load(t,e,n,i){let r=this.gen,o=[];for(let[a,l,c]of this.idx.c)if(!(Math.max(Math.abs(this.X(l)-t),Math.abs(this.Z(c)-e))>n+this.idx.cs/2)){if(!this.cells.has(a)){let u={ok:0};this.cells.set(a,u),u.p=fetch(this.base+a+".json"+this.ver).then(p=>{if(!p.ok)throw new Error("HTTP "+p.status);return p.json()}).then(p=>{r===this.gen&&(u.ok=1,i(this.add(p),p))}).catch(()=>{r===this.gen&&(u.ok=-1,setTimeout(()=>{r===this.gen&&this.cells.delete(a)},5e3))})}this.cells.get(a).ok||o.push(this.cells.get(a).p)}return Promise.all(o)}add(t){let e=[];return t.e.forEach((n,i)=>{let r=t.g+i,o=this.pts(n.p),a=o.length,l=new Float64Array(a),c=new Float64Array(a),h=new Float64Array(a);for(let v=0;v<a;v++)l[v]=o[v][0],c[v]=o[v][1],v&&(h[v]=h[v-1]+Math.hypot(l[v]-l[v-1],c[v]-c[v-1]));let u=new Float64Array(a),p=Math.PI/180;for(let v=1;v<a;v++){let y=this.raw.lat-(c[v]+c[v-1])/2/this.raw.ky;u[v]=u[v-1]+Math.hypot((l[v]-l[v-1])*(111412.88*Math.cos(y*p)-93.5*Math.cos(3*y*p))/this.raw.kx,c[v]-c[v-1])}let x=h[a-1],f=v=>v/1e5*x,g=0,m=Float32Array.from(n.h,v=>(g+=v)/100);this.raw.h0||(this.raw.h0=Math.round(m[0]));for(let v=0;v<m.length;v++)m[v]-=this.raw.h0;let d={i:r,x:l,z:c,s:h,c:u,n:a,h:m,len:x,br:(n.br||[]).map(v=>v.map(f)),tu:(n.tu||[]).map(v=>v.map(f)),v:n.v.map(([v,y])=>[f(v),y]),main:n.m||0,el:!!n.el};if(this.edges[r]=d,this.list.push(d),e.push(d),n.a&&this.links.set(r*2,n.a),n.b&&this.links.set(r*2+1,n.b),n.st){let v=[];for(let[y,_]of n.st)v.push({st:y,s:f(_)}),this.stations[y].on.push({e:r,s:f(_)});this.onEdge.set(r,v)}for(let v=1;v<a;v++){let y=Math.ceil((h[v]-h[v-1])/20),_=null;for(let T=0;T<=y;T++){let M=Math.floor((l[v-1]+(l[v]-l[v-1])*T/y)/this.cell)+","+Math.floor((c[v-1]+(c[v]-c[v-1])*T/y)/this.cell);M!==_&&(_=M,this.grid.has(M)||this.grid.set(M,[]),this.grid.get(M).push([r,v,l[v-1],c[v-1],l[v],c[v]]))}}}),e}around(t,e,n){let i=Math.ceil(n/this.cell),r=Math.floor(t/this.cell),o=Math.floor(e/this.cell),a=[];for(let l=r-i;l<=r+i;l++)for(let c=o-i;c<=o+i;c++){let h=this.grid.get(l+","+c);if(h)for(let u of h)a.push(u)}return a}static segDist(t,e,n){let i=t[4]-t[2],r=t[5]-t[3],o=i*i+r*r||1e-9,a=((e-t[2])*i+(n-t[3])*r)/o;return a=a<0?0:a>1?1:a,Math.hypot(t[2]+i*a-e,t[3]+r*a-n)}zc(t,e){let n=this.edges[t],i=n.c;if(e<=0)return 0;if(e>=i[n.n-1])return n.len;let r=1,o=n.n-1;for(;r<o;){let a=r+o>>1;i[a]<e?r=a+1:o=a}return n.s[r-1]+(n.s[r]-n.s[r-1])*(e-i[r-1])/(i[r]-i[r-1]||1)}near(t,e,n,i=-1){let r=n;for(let o of this.around(t,e,n))if(o[0]!==i){let a=s.segDist(o,t,e);a<r&&(r=a)}return r}at(t,e,n={}){let i=this.edges[t],r=1,o=i.n-1;for(;r<o;){let c=r+o>>1;i.s[c]<e?r=c+1:o=c}let a=i.s[r]-i.s[r-1]||1e-9,l=(e-i.s[r-1])/a;return n.tx=(i.x[r]-i.x[r-1])/a,n.tz=(i.z[r]-i.z[r-1])/a,n.x=i.x[r-1]+(i.x[r]-i.x[r-1])*l,n.z=i.z[r-1]+(i.z[r]-i.z[r-1])*l,n}y(t,e){let n=this.edges[t],i=n.h.length-1,r=Math.max(0,Math.min(i-1e-6,e/n.len*i)),o=Math.floor(r);return n.h[o]+(n.h[o+1]-n.h[o])*(r-o)}yNear(t,e,n=60){let i=n,r=null;for(let o of this.around(t,e,n)){let a=s.segDist(o,t,e);if(a<i){i=a;let l=this.edges[o[0]],c=o[4]-o[2],h=o[5]-o[3],u=c*c+h*h||1e-9,p=Math.max(0,Math.min(1,((t-o[2])*c+(e-o[3])*h)/u));r=this.y(o[0],l.s[o[1]-1]+Math.sqrt(u)*p)}}return r}limit(t,e){let n=this.edges[t].v,i=n[0][1];for(let r of n)r[0]<=e&&(i=r[1]);return i}next(t){let e=this.links.get(t);if(!e)return-1;let n=e[Math.min(this.state.get(t)||0,e.length-1)];return this.edges[n>>1]?n:-2}move(t,e,n,i){let r=Math.abs(e),o=Math.sign(e);for(;r>0;){let a=t.d*o,l=this.edges[t.e],c=a>0?l.len-t.s:t.s;if(r<=c){t.s+=a*r,r=0;break}r-=c;let h=t.e*2+(a>0?1:0),u=this.next(h);if(u<0){t.s=a>0?l.len:0;break}let p=this.links.get(u);if(p){let f=p.indexOf(h);f>=0&&this.state.set(u,f)}n&&n(p&&p.length>1||this.links.get(h).length>1),t.e=u>>1;let x=u&1;t.s=x?this.edges[t.e].len:0,t.d=(x?-1:1)*o,i&&i(t)}return o*(Math.abs(e)-r)}ahead(t,e,n){let i=[],r=t.e,o=t.s,a=t.d*e,l=0;for(;l<n&&i.length<200;){let c=this.edges[r],h=a>0?c.len-o:o,u=r*2+(a>0?1:0),p=this.links.get(u)||null;i.push({e:r,from:o,sign:a,d0:l,len:h,key:u,opts:p}),l+=h;let x=this.next(u);if(x<0){i.open=x===-2;break}r=x>>1,a=x&1?-1:1,o=x&1?this.edges[r].len:0}return i}leftRight(t){let e=this.links.get(t),n=t>>1,i=t&1,r=this.edges[n],o=this.at(n,i?r.len:0),a=i?1:-1,l=o.tx*a,c=o.tz*a;return e.filter(h=>this.edges[h>>1]).map(h=>{let u=e.indexOf(h),p=this.edges[h>>1],x=Math.min(30,p.len),f=this.at(h>>1,h&1?p.len-x:x);return{i:u,a:Math.atan2(l*(f.z-o.z)-c*(f.x-o.x),l*(f.x-o.x)+c*(f.z-o.z))}}).sort((h,u)=>h.a-u.a)}};var De=s=>new zt(s),ea=[[-14,De("#04070f"),De("#0b1220"),De("#5b6fa8"),.42,.3],[-5,De("#122146"),De("#4a4a66"),De("#6f7fb5"),.45,.42],[1,De("#2c4f8c"),De("#e79a62"),De("#ff9a55"),1.7,.8],[10,De("#2f6bb5"),De("#dcc9a8"),De("#ffd09a"),2.8,1],[28,De("#2767b8"),De("#bcd3e6"),De("#fff0d8"),3.4,1.05],[65,De("#1f5fb4"),De("#b5d0e8"),De("#fffaf0"),3.8,1.15]],na=class{constructor(t,e){this.scene=e,this.renderer=t,this.u={zen:{value:De("#2767b8")},hor:{value:De("#bcd3e6")},sunC:{value:De("#fff")},sun:{value:new X(0,1,0)},t:{value:0},night:{value:0},cloud:{value:.5},sivo:{value:0}},this.den=172,this.obl=.5,this.sivo=0,this.vis=4e4,this.biela=0;let n=new zn({uniforms:this.u,side:on,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 zen,hor,sunC,sun; uniform float t,night,cloud,sivo;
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
      }`});this.dome=new Gt(new qs(1,48,24),n),this.dome.frustumCulled=!1,this.dome.renderOrder=-1e3,e.add(this.dome),e.fog=new Go(12375014,5e-5),this.sun=new $o(16777215,3),this.sun.castShadow=!0,this.hemi=new Zo(16777215,5925429,1),e.add(this.sun,this.sun.target,this.hemi);let i=this.sun.shadow;i.camera.near=1,i.camera.far=700,i.bias=-4e-4,i.normalBias=.05,this.pmrem=new Gs(t),this.envScene=new Oi,this.envDome=new Gt(this.dome.geometry,n),this.envDome.frustumCulled=!1,this.envScene.add(this.envDome);let r=new Gt(new Xs(50,24).rotateX(-Math.PI/2),new Le({color:4872746}));r.position.y=-2,this.envGround=r,this.envScene.add(r),this.dir=new X}shadow(t,e){let n=this.sun.shadow,i=n.camera;this.half=e,n.mapSize.set(t,t),i.left=i.bottom=-e,i.right=i.top=e,i.updateProjectionMatrix(),n.map&&(n.map.dispose(),n.map=null),this.tiene=t>0,this.sun.castShadow=this.tiene&&this.sivo<.8}setHour(t){this.hour=t;let e=49.1*Math.PI/180,n=-23.44*Math.cos((this.den+10)/365*6.2832)*Math.PI/180,i=(t-(this.den>88&&this.den<299?12.72:11.72))*15*Math.PI/180,r=Math.sin(e)*Math.sin(n)+Math.cos(e)*Math.cos(n)*Math.cos(i),o=Math.asin(r),a=Math.atan2(Math.sin(i),Math.cos(i)*Math.sin(e)-Math.tan(n)*Math.cos(e)),l=o*180/Math.PI,c=1;for(;c<ea.length-1&&ea[c][0]<l;)c++;let h=ea[c-1],u=ea[c],p=Math.min(1,Math.max(0,(l-h[0])/(u[0]-h[0])));this.u.zen.value.lerpColors(h[1],u[1],p),this.u.hor.value.lerpColors(h[2],u[2],p),this.u.sunC.value.lerpColors(h[3],u[3],p);let x=this.sivo,f=(d,v)=>{let y=(d.r*.3+d.g*.59+d.b*.11)*v;d.r+=(y*.95-d.r)*x,d.g+=(y*.99-d.g)*x,d.b+=(y*1.06-d.b)*x};f(this.u.hor.value,.78),f(this.u.zen.value,1.55),this.u.sivo.value=x,this.u.cloud.value=this.obl;let g=Math.max(0,1-this.vis/5e3);this.u.zen.value.lerp(this.u.hor.value,g),this.scene.fog.density=Math.max(5e-5,1.73/this.vis);let m=l<-4?.7:Math.max(o,.035);this.dir.set(-Math.sin(a)*Math.cos(m),Math.sin(m),Math.cos(a)*Math.cos(m)).normalize(),this.u.sun.value.copy(this.dir),this.night=this.u.night.value=Math.min(1,Math.max(0,(2-l)/8)),this.sun.color.copy(this.u.sunC.value),this.sun.intensity=(h[4]+(u[4]-h[4])*p)*(1-.92*x),this.sun.castShadow=this.tiene&&x<.8,this.hemi.color.lerpColors(this.u.zen.value,this.u.hor.value,.6).lerp(this._n||(this._n=new zt(4279142)),this.night*.55),this.hemi.intensity=(h[5]+(u[5]-h[5])*p)*1.25*(1+.8*x+Math.max(0,1-Math.abs(l-13)/20)*.75+this.night*(1.5+this.biela*1.4)),this.hemi.groundColor.setHex(5925429).lerp(this._w||(this._w=new zt(11187396)),this.biela),this.scene.fog.color.copy(this.u.hor.value).lerp(this.u.zen.value,.22),this.envGround.material.color.setHex(4872746).lerp(this._w,this.biela*.8).multiplyScalar(.12+.88*(1-this.night)),this.env&&this.env.dispose(),this.env=this.pmrem.fromScene(this.envScene,0,.1,100),this.scene.environment=this.env.texture,this.scene.environmentIntensity=.45}update(t,e){this.u.t.value+=e;let n=this.half*2/this.sun.shadow.mapSize.x*8,i=t.getWorldDirection(this._f||(this._f=new X)).setY(0).normalize(),r=Math.round((t.position.x+i.x*this.half*.7)/n)*n,o=Math.round((t.position.z+i.z*this.half*.7)/n)*n;this.sun.target.position.set(r,Math.round(t.position.y-2),o),this.sun.position.copy(this.dir).multiplyScalar(350).add(this.sun.target.position)}};var ii={dom:"Dom",stanica:"Stani\u010Dn\xE1 budova",stoziar:"Trak\u010Dn\xFD sto\u017Eiar",znacka:"Zna\u010Dka pri trati",lampa:"Pouli\u010Dn\xE1 lampa",strom:"Strom",lavicka:"Lavi\u010Dka",lampast:"Lampa na n\xE1stupi\u0161ti",tabula:"Tabu\u013Ea s n\xE1zvom stanice",pristresok:"Pr\xEDstre\u0161ok",strecha:"Strecha n\xE1stupi\u0161\u0165a",zastavka:"Autobusov\xE1 zast\xE1vka",stlp:"Elektrick\xFD st\u013Ap",kontajner:"Kontajnery",most:"\u017Delezni\u010Dn\xFD most",cmost:"Cestn\xFD most",tunel:"Tunel",zarazadlo:"Zar\xE1\u017Eadlo",auto:"Zaparkovan\xE9 auto",balik:"Bal\xEDk slamy",nastupiste:"N\xE1stupi\u0161te",navestidlo:"N\xE1vestidlo",priecestie:"Priecestie",kolaj:"Ko\u013Eaj"},uf=["lavicka","lampast","tabula","pristresok","strecha"],ff=["zastavka","stlp","kontajner"],ql=["dom","stanica","stoziar","znacka","lampa","strom",...uf,...ff],Tn={kolaje:1,trakcia:2,navestidla:3,stanice:4,domy:5,stromy:6,upravy:7},js=5e3,ia=20,Yl=s=>Math.floor(s[0]/1e7*ia)+"_"+Math.floor(s[1]/1e7*ia),Nr=class{constructor(t,e,n){this.net=t,this.zoz=e||{},this.url=n||"",this.stv=new Map,this.nastav([])}nastav(t){this.U=new Map,this.g=new Map;for(let e of t)this.pridaj(e)}bunky(t){let e=Math.max(2,t.r||0),n=e/72e3*1e7,i=e/111e3*1e7,r=[];for(let o=Math.floor((t.p[0]-n)/js);o<=Math.floor((t.p[0]+n)/js);o++)for(let a=Math.floor((t.p[1]-i)/js);a<=Math.floor((t.p[1]+i)/js);a++)r.push(o+","+a);return r}pridaj(t){this.odober(t.k),this.U.set(t.k,t);for(let e of this.bunky(t))this.g.has(e)||this.g.set(e,[]),this.g.get(e).push(t)}odober(t){let e=this.U.get(t);if(!e)return null;this.U.delete(t);for(let n of this.bunky(e)){let i=(this.g.get(n)||[]).filter(r=>r.k!==t);i.length?this.g.set(n,i):this.g.delete(n)}return e}gps(t,e){let n=this.net.raw;return[Math.round((n.lon+t/n.kx)*1e7),Math.round((n.lat-e/n.ky)*1e7)]}naj(t,e,n){if(!this.g.size)return null;let[i,r]=this.gps(e,n),o=this.g.get(Math.floor(i/js)+","+Math.floor(r/js));if(!o)return null;let a=this.net.raw;for(let l of o)if(l.t==="skry"&&l.d===t&&Math.hypot((l.p[0]-i)/1e7*a.kx,(l.p[1]-r)/1e7*a.ky)<=(l.r||1.6))return l;return null}skr(t,e,n){return!!this.naj(t,e,n)}load(t,e,n,i){let r=[];for(let o in this.zoz){if(this.stv.has(o))continue;let[a,l]=o.split("_").map(Number),c=this.net.X((a+.5)/ia*1e7),h=this.net.Z((l+.5)/ia*1e7);Math.max(Math.abs(c-t),Math.abs(h-e))>n+3e3||(this.stv.set(o,1),r.push(fetch(this.url+o+"?v="+this.zoz[o]).then(u=>{if(!u.ok)throw new Error(u.status);return u.json()}).then(u=>{for(let p of u)this.pridaj(p);i&&i(u)}).catch(()=>{setTimeout(()=>this.stv.delete(o),8e3)})))}return Promise.all(r)}};function Zl(s,t,e,n=1e9,i=0,r=0){for(let o of e){let a=s.net.X(o.p[0]),l=s.net.Z(o.p[1]);Math.hypot(a-i,l-r)<n&&v1(s,t,a,l,(o.r||1)+(uf.includes(o.d)?30:6))}t.okolie&&e.some(o=>ff.includes(o.d))&&t.okolie.obnov()}function v1(s,t,e,n,i=2){for(let o=Math.floor((e-i)/200);o<=Math.floor((e+i)/200);o++)for(let a=Math.floor((n-i)/200);a<=Math.floor((n+i)/200);a++){let l=o+","+a,c=s.loaded.get(l);c&&(s.dispose(c),s.loaded.delete(l));let h=t.ch.get(l);h&&(t.drop(h),t.ch.delete(l))}t.trees.last=null}var Vi=new zt,ge=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,i,r){if(!r){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];r=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];let l=Math.hypot(...r)||1;r=[r[0]/l,r[1]/l,r[2]/l]}Vi.set(i);for(let o of[t,e,n])this.p.push(o[0],o[1],o[2]),this.n.push(r[0],r[1],r[2]),this.c.push(Vi.r,Vi.g,Vi.b)}quad(t,e,n,i,r){this.tri(t,e,n,r),this.tri(t,n,i,r)}geo(t,e,n){let i=t.index?t.toNonIndexed():t;n&&(i=(i===t?t.clone():i).applyMatrix4(n));let r=i.attributes.position,o=i.attributes.normal;Vi.set(e);for(let a=0;a<r.count;a++)this.p.push(r.getX(a),r.getY(a),r.getZ(a)),this.n.push(o.getX(a),o.getY(a),o.getZ(a)),this.c.push(Vi.r,Vi.g,Vi.b);return this}box(t,e,n,i,r,o,a,l=0,c=0){return this.geo(new pn(i,r,o),a,new te().makeRotationFromEuler(new Ye(c,l,0,"YXZ")).setPosition(t,e,n))}rod(t,e,n,i,r=6){let o=new X(...t),a=new X(...e),l=a.clone().sub(o),c=l.length();return this.geo(new Un(n,n,c,r),i,new te().compose(o.add(a).multiplyScalar(.5),new ke().setFromUnitVectors(new X(0,1,0),l.normalize()),new X(1,1,1)))}get empty(){return!this.p.length}build(){let t=new se;return t.setAttribute("position",new Et(this.p,3)),t.setAttribute("normal",new Et(this.n,3)),t.setAttribute("color",new Et(this.c,3)),t}};var jl=(s,t=64,e=64)=>{let n=document.createElement("canvas");n.width=t,n.height=e,s(n.getContext("2d"),t,e);let i=new Oe(n);return i.colorSpace=Me,i},Fr=jl(s=>{let t=s.createRadialGradient(32,32,1,32,32,31);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.14)"),t.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=t,s.fillRect(0,0,64,64)}),df=jl((s,t,e)=>{for(let n=0;n<e;n++){let i=1-n/e,r=(.16+.34*i)*t,o=s.createLinearGradient(t/2-r,0,t/2+r,0),a=Math.pow(1-i,1.4)*.8;o.addColorStop(0,"rgba(255,240,210,0)"),o.addColorStop(.5,`rgba(255,240,210,${a})`),o.addColorStop(1,"rgba(255,240,210,0)"),s.fillStyle=o,s.fillRect(0,n,t,1)}},64,128),y1=jl((s,t,e)=>{for(let n=0;n<9;n++){let i=(n+.5)*t/9;for(let r=0;r<e;r++){let o=r/e;s.fillStyle=`rgba(255,214,150,${.75*(1-o)**1.6})`,s.fillRect(i-t/26*(1+o*.7),r,t/13*(1+o*.7),1)}}},256,64),Gi=s=>({transparent:!0,depthWrite:!1,blending:Io,fog:!1,...s}),Bv=new Pr(Gi({map:Fr,color:16773327})),Hv=new Pr(Gi({map:Fr,color:16722456})),Vv=new Le(Gi({map:df,side:Ne})),Gv=new Le(Gi({map:y1,side:Ne,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),Wv=(()=>{let s=[],t=[],e=[];for(let i of[-1,1]){let r=s.length/3;s.push(i*1.5,-.12,-11,i*1.5,-.12,11,i*5.6,-.5,11,i*5.6,-.5,-11),t.push(0,1,1,1,1,0,0,0),e.push(r,r+1,r+2,r,r+2,r+3)}let n=new se;return n.setAttribute("position",new Et(s,3)),n.setAttribute("uv",new Et(t,2)),n.setIndex(e),n})();var Xv=new X;function pf(s,t){let e=new an(4.6,17).rotateX(-Math.PI/2).translate(0,.09,-8.8),n=new wn(e,new Le(Gi({map:df,opacity:.5,side:Ne,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),t);n.count=0,n.frustumCulled=!1,n.renderOrder=2;let i=new se,r=new Float32Array(t*12),o=new Float32Array(t*12);i.setAttribute("position",new Fe(r,3)),i.setAttribute("color",new Fe(o,3)),i.setDrawRange(0,0);let a=new Ws({map:Fr,size:1.7,vertexColors:!0,...Gi({})});a.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,4.0);
#include <logdepthbuf_vertex>`)};let l=new Ir(i,a);l.frustumCulled=!1,s.add(n,l);let c=0,h=0;return{zac(u,p){c=h=0;for(let x of[n,l])x.position.set(u,0,p)},auto(u,p,x,f,g,m,d,v,y){if(c>=t)return;n.setMatrixAt(c++,u);let _=(v*g+y*m)/(Math.hypot(v,y)||1),T=_>0,M=T?1:-1,E=Math.min(1,Math.abs(_)*1.6);for(let w of[-.66,.66])r.set([p+g*d*M-m*w,x+(T?.66:.8),f+m*d*M+g*w],h*3),o.set(T?[E,E*.92,E*.74]:[E*.75,E*.08,E*.04],h*3),h++},hotovo(){n.count=c,n.instanceMatrix.needsUpdate=!0,i.setDrawRange(0,h),i.attributes.position.needsUpdate=i.attributes.color.needsUpdate=!0}}}var sa=new Ws({map:Fr,color:16763267,size:6,...Gi({})});sa.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,7.0);
#include <logdepthbuf_vertex>`)};var $l=new Le(Gi({map:Fr,color:16758629,opacity:.42,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));function ra(s){let t=new Ie,e=new Float32Array(s.length*3),n=[],i=[],r=[],o=9;s.forEach(([h,u,p,x],f)=>{e.set([h,u,p],f*3);let g=n.length/3;Array.isArray(x[0])?n.push(...x[0],...x[1],...x[2],...x[3]):n.push(h-o,x[0]+.14,p-o,h+o,x[1]+.14,p-o,h+o,x[2]+.14,p+o,h-o,x[3]+.14,p+o),i.push(0,0,1,0,1,1,0,1),r.push(g,g+2,g+1,g,g+3,g+2)});let a=new se;a.setAttribute("position",new Fe(e,3));let l=new se;l.setAttribute("position",new Et(n,3)),l.setAttribute("uv",new Et(i,2)),l.setIndex(r);let c=new Gt(l,$l);return c.renderOrder=1,t.add(new Ir(a,sa),c),t}function mf(s){let t=s>.35;sa.visible=$l.visible=t,sa.opacity=Math.min(1,s*1.1),$l.opacity=s*.95}var gf=s=>s<4.5?.05:s<7.5?.05+(s-4.5)/3*.35:s<15?.16:s<18?.16+(s-15)/3*.44:s<21.5?.6:.6-(s-21.5)/2.5*.52;function $n(s,t){this.x=s,this.y=t}$n.prototype={clone(){return new $n(this.x,this.y)},add(s){return this.clone()._add(s)},sub(s){return this.clone()._sub(s)},multByPoint(s){return this.clone()._multByPoint(s)},divByPoint(s){return this.clone()._divByPoint(s)},mult(s){return this.clone()._mult(s)},div(s){return this.clone()._div(s)},rotate(s){return this.clone()._rotate(s)},rotateAround(s,t){return this.clone()._rotateAround(s,t)},matMult(s){return this.clone()._matMult(s)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(s){return this.x===s.x&&this.y===s.y},dist(s){return Math.sqrt(this.distSqr(s))},distSqr(s){let t=s.x-this.x,e=s.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(s){return Math.atan2(this.y-s.y,this.x-s.x)},angleWith(s){return this.angleWithSep(s.x,s.y)},angleWithSep(s,t){return Math.atan2(this.x*t-this.y*s,this.x*s+this.y*t)},_matMult(s){let t=s[0]*this.x+s[1]*this.y,e=s[2]*this.x+s[3]*this.y;return this.x=t,this.y=e,this},_add(s){return this.x+=s.x,this.y+=s.y,this},_sub(s){return this.x-=s.x,this.y-=s.y,this},_mult(s){return this.x*=s,this.y*=s,this},_div(s){return this.x/=s,this.y/=s,this},_multByPoint(s){return this.x*=s.x,this.y*=s.y,this},_divByPoint(s){return this.x/=s.x,this.y/=s.y,this},_unit(){return this._div(this.mag()),this},_perp(){let s=this.y;return this.y=this.x,this.x=-s,this},_rotate(s){let t=Math.cos(s),e=Math.sin(s),n=t*this.x-e*this.y,i=e*this.x+t*this.y;return this.x=n,this.y=i,this},_rotateAround(s,t){let e=Math.cos(s),n=Math.sin(s),i=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=i,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:$n};$n.convert=function(s){if(s instanceof $n)return s;if(Array.isArray(s))return new $n(+s[0],+s[1]);if(s.x!==void 0&&s.y!==void 0)return new $n(+s.x,+s.y);throw new Error("Expected [x, y] or {x, y} point format")};var oa=class{constructor(t,e,n,i,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=i,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=i[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],i,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),i&&n.push(i),i=[new $n(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),i&&i.push(new $n(a,l));else if(r===7)i&&i.push(i[0].clone());else throw new Error(`unknown command ${r}`)}return i&&n.push(i),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,i=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(i<=0){let u=t.readVarint();if(n=u&7,i=u>>3,i===0)continue}if(i--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let i=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(p){return[(p.x+r)*360/i-180,360/Math.PI*Math.atan(Math.exp((1-(p.y+o)*2/i)*Math.PI))-90]}function c(p){return p.map(l)}let h;if(this.type===1){let p=[];for(let f of a)p.push(f[0]);let x=c(p);h=p.length===1?{type:"Point",coordinates:x[0]}:{type:"MultiPoint",coordinates:x}}else if(this.type===2){let p=a.map(c);h=p.length===1?{type:"LineString",coordinates:p[0]}:{type:"MultiLineString",coordinates:p}}else if(this.type===3){let p=_1(a),x=[];for(let f of p)x.push(f.map(c));h=x.length===1?{type:"Polygon",coordinates:x[0]}:{type:"MultiPolygon",coordinates:x}}else throw new Error("unknown feature type");let u={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(u.id=this.id),u}};oa.types=["Unknown","Point","LineString","Polygon"];function _1(s){let t=s.length;if(t<=1)return[s];let e=[],n,i;for(let r=0;r<t;r++){let o=M1(s[r]);o!==0&&(i===void 0&&(i=o<0),i===o<0?(n&&e.push(n),n=[s[r]]):n&&n.push(s[r]))}return n&&e.push(n),e}function M1(s){let t=0;for(let e=0,n=s.length,i=n-1,r,o;e<n;i=e++)r=s[e],o=s[i],t+=(o.x-r.x)*(r.y+o.y);return t}var Jl=class{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){let n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push(b1(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new oa(this._pbf,e,this.extent,this._keys,this._values)}};function b1(s){let t=null,e=s.readVarint()+s.pos;for(;s.pos<e;){let n=s.readVarint();t=n===10?s.readString():n===21?s.readFloat():n===25?s.readDouble():n===32?s.readVarint64():n===40?s.readVarint():n===48?s.readSVarint():n===56?s.readBoolean():(s.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}var aa=class{constructor(t,e=t.length){let n=Object.create(null);for(;t.pos<e;){let i=t.readVarint();if(i===26){let r=new Jl(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(i)}this.layers=n}};var xf=23283064365386963e-26,S1=12,vf=typeof TextDecoder>"u"?null:new TextDecoder("utf-8"),Kl=0,ca=1,kr=2,la=5,Or=class{constructor(t=new Uint8Array(16)){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer),this.pos=0,this.type=0,this.length=this.buf.length}readFields(t,e,n=this.length){for(;this.pos<n;){let i=this.readVarint(),r=i>>3,o=this.pos;this.type=i&7,t(r,e,this),this.pos===o&&this.skip(i)}return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,n,i;return i=e[this.pos++],n=i&127,i<128||(i=e[this.pos++],n|=(i&127)<<7,i<128)||(i=e[this.pos++],n|=(i&127)<<14,i<128)||(i=e[this.pos++],n|=(i&127)<<21,i<128)?n:(i=e[this.pos],n|=(i&15)<<28,E1(n,t,this))}readVarint64(){return this.readVarint(!0)}readSVarint(){let t=this.readVarint();return t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=S1&&vf?vf.decode(this.buf.subarray(e,t)):F1(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let n=this.readPackedEnd();for(;this.pos<n;)t.push(this.readVarint(e));return t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===kr?this.readVarint()+this.pos:this.pos+1}skip(t){let e=t&7;if(e===Kl)for(;this.buf[this.pos++]>127;);else if(e===kr)this.pos=this.readVarint()+this.pos;else if(e===la)this.pos+=4;else if(e===ca)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}writeTag(t,e){this.writeVarint(t<<3|e)}realloc(t){let e=this.length||16;for(;e<this.pos+t;)e*=2;if(e!==this.length){let n=new Uint8Array(e);n.set(this.buf),this.buf=n,this.dataView=new DataView(n.buffer),this.length=e}}finish(){return this.length=this.pos,this.pos=0,this.buf.subarray(0,this.length)}writeFixed32(t){this.realloc(4),this.dataView.setInt32(this.pos,t,!0),this.pos+=4}writeSFixed32(t){this.realloc(4),this.dataView.setInt32(this.pos,t,!0),this.pos+=4}writeFixed64(t){this.realloc(8),this.dataView.setInt32(this.pos,t&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(t*xf),!0),this.pos+=8}writeSFixed64(t){this.realloc(8),this.dataView.setInt32(this.pos,t&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(t*xf),!0),this.pos+=8}writeVarint(t){if(t=+t||0,t>268435455||t<0){w1(t,this);return}this.realloc(4),this.buf[this.pos++]=t&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=(t>>>=7)&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=(t>>>=7)&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=t>>>7&127)))}writeSVarint(t){this.writeVarint(t<0?-t*2-1:t*2)}writeBoolean(t){this.writeVarint(+t)}writeString(t){t=String(t),this.realloc(t.length*4),this.pos++;let e=this.pos;this.pos=k1(this.buf,t,this.pos);let n=this.pos-e;n>=128&&yf(e,n,this),this.pos=e-1,this.writeVarint(n),this.pos+=n}writeFloat(t){this.realloc(4),this.dataView.setFloat32(this.pos,t,!0),this.pos+=4}writeDouble(t){this.realloc(8),this.dataView.setFloat64(this.pos,t,!0),this.pos+=8}writeBytes(t){let e=t.length;this.writeVarint(e),this.realloc(e);for(let n=0;n<e;n++)this.buf[this.pos++]=t[n]}writeRawMessage(t,e){this.pos++;let n=this.pos;t(e,this);let i=this.pos-n;i>=128&&yf(n,i,this),this.pos=n-1,this.writeVarint(i),this.pos+=i}writeMessage(t,e,n){this.writeTag(t,kr),this.writeRawMessage(e,n)}writePackedVarint(t,e){e.length&&this.writeMessage(t,R1,e)}writePackedSVarint(t,e){e.length&&this.writeMessage(t,C1,e)}writePackedBoolean(t,e){e.length&&this.writeMessage(t,L1,e)}writePackedFloat(t,e){e.length&&this.writeMessage(t,P1,e)}writePackedDouble(t,e){e.length&&this.writeMessage(t,I1,e)}writePackedFixed32(t,e){e.length&&this.writeMessage(t,D1,e)}writePackedSFixed32(t,e){e.length&&this.writeMessage(t,z1,e)}writePackedFixed64(t,e){e.length&&this.writeMessage(t,U1,e)}writePackedSFixed64(t,e){e.length&&this.writeMessage(t,N1,e)}writeBytesField(t,e){this.writeTag(t,kr),this.writeBytes(e)}writeFixed32Field(t,e){this.writeTag(t,la),this.writeFixed32(e)}writeSFixed32Field(t,e){this.writeTag(t,la),this.writeSFixed32(e)}writeFixed64Field(t,e){this.writeTag(t,ca),this.writeFixed64(e)}writeSFixed64Field(t,e){this.writeTag(t,ca),this.writeSFixed64(e)}writeVarintField(t,e){this.writeTag(t,Kl),this.writeVarint(e)}writeSVarintField(t,e){this.writeTag(t,Kl),this.writeSVarint(e)}writeStringField(t,e){this.writeTag(t,kr),this.writeString(e)}writeFloatField(t,e){this.writeTag(t,la),this.writeFloat(e)}writeDoubleField(t,e){this.writeTag(t,ca),this.writeDouble(e)}writeBooleanField(t,e){this.writeVarintField(t,+e)}};function E1(s,t,e){let n=e.buf,i,r;if(r=n[e.pos++],i=(r&112)>>4,r<128||(r=n[e.pos++],i|=(r&127)<<3,r<128)||(r=n[e.pos++],i|=(r&127)<<10,r<128)||(r=n[e.pos++],i|=(r&127)<<17,r<128)||(r=n[e.pos++],i|=(r&127)<<24,r<128)||(r=n[e.pos++],i|=(r&1)<<31,r<128))return Js(s,i,t);throw new Error("Expected varint not more than 10 bytes")}function Js(s,t,e){return e?t*4294967296+(s>>>0):(t>>>0)*4294967296+(s>>>0)}function w1(s,t){let e,n;if(s>=0?(e=s%4294967296|0,n=s/4294967296|0):(e=~(-s%4294967296),n=~(-s/4294967296),e^4294967295?e=e+1|0:(e=0,n=n+1|0)),s>=18446744073709552e3||s<-18446744073709552e3)throw new Error("Given varint doesn't fit into 10 bytes");t.realloc(10),T1(e,n,t),A1(n,t)}function T1(s,t,e){e.buf[e.pos++]=s&127|128,s>>>=7,e.buf[e.pos++]=s&127|128,s>>>=7,e.buf[e.pos++]=s&127|128,s>>>=7,e.buf[e.pos++]=s&127|128,s>>>=7,e.buf[e.pos]=s&127}function A1(s,t){let e=(s&7)<<4;t.buf[t.pos++]|=e|((s>>>=3)?128:0),s&&(t.buf[t.pos++]=s&127|((s>>>=7)?128:0),s&&(t.buf[t.pos++]=s&127|((s>>>=7)?128:0),s&&(t.buf[t.pos++]=s&127|((s>>>=7)?128:0),s&&(t.buf[t.pos++]=s&127|((s>>>=7)?128:0),s&&(t.buf[t.pos++]=s&127)))))}function yf(s,t,e){let n=t<=16383?1:t<=2097151?2:t<=268435455?3:Math.floor(Math.log(t)/(Math.LN2*7));e.realloc(n);for(let i=e.pos-1;i>=s;i--)e.buf[i+n]=e.buf[i]}function R1(s,t){for(let e=0;e<s.length;e++)t.writeVarint(s[e])}function C1(s,t){for(let e=0;e<s.length;e++)t.writeSVarint(s[e])}function P1(s,t){for(let e=0;e<s.length;e++)t.writeFloat(s[e])}function I1(s,t){for(let e=0;e<s.length;e++)t.writeDouble(s[e])}function L1(s,t){for(let e=0;e<s.length;e++)t.writeBoolean(s[e])}function D1(s,t){for(let e=0;e<s.length;e++)t.writeFixed32(s[e])}function z1(s,t){for(let e=0;e<s.length;e++)t.writeSFixed32(s[e])}function U1(s,t){for(let e=0;e<s.length;e++)t.writeFixed64(s[e])}function N1(s,t){for(let e=0;e<s.length;e++)t.writeSFixed64(s[e])}function F1(s,t,e){let n="",i=t;for(;i<e;){let r=s[i],o=null,a=r>239?4:r>223?3:r>191?2:1;if(i+a>e)break;let l,c,h;a===1?r<128&&(o=r):a===2?(l=s[i+1],(l&192)===128&&(o=(r&31)<<6|l&63,o<=127&&(o=null))):a===3?(l=s[i+1],c=s[i+2],(l&192)===128&&(c&192)===128&&(o=(r&15)<<12|(l&63)<<6|c&63,(o<=2047||o>=55296&&o<=57343)&&(o=null))):a===4&&(l=s[i+1],c=s[i+2],h=s[i+3],(l&192)===128&&(c&192)===128&&(h&192)===128&&(o=(r&15)<<18|(l&63)<<12|(c&63)<<6|h&63,(o<=65535||o>=1114112)&&(o=null))),o===null?(o=65533,a=1):o>65535&&(o-=65536,n+=String.fromCharCode(o>>>10&1023|55296),o=56320|o&1023),n+=String.fromCharCode(o),i+=a}return n}function k1(s,t,e){for(let n=0,i,r;n<t.length;n++){if(i=t.charCodeAt(n),i>55295&&i<57344)if(r)if(i<56320){s[e++]=239,s[e++]=191,s[e++]=189,r=i;continue}else i=r-55296<<10|i-56320|65536,r=null;else{i>56319||n+1===t.length?(s[e++]=239,s[e++]=191,s[e++]=189):r=i;continue}else r&&(s[e++]=239,s[e++]=191,s[e++]=189,r=null);i<128?s[e++]=i:(i<2048?s[e++]=i>>6|192:(i<65536?s[e++]=i>>12|224:(s[e++]=i>>18|240,s[e++]=i>>12&63|128),s[e++]=i>>6&63|128),s[e++]=i&63|128)}return e}var O1="https://tiles.openfreemap.org/planet",B1="https://tiles.mapterhorn.com",H1={landcover:1,landuse:1,water:1,waterway:1,transportation:1,building:1,poi:1},ha=class{constructor(t){this.lat0=t.lat,this.lon0=t.lon,this.kx=t.kx,this.ky=t.ky,this.h0=t.h0,this.v=new Map,this.d=new Map,this.bytes=0,this.fail=0,this.tpl=fetch(O1).then(e=>e.json()).then(e=>e.tiles[0]).catch(()=>null)}tx(t,e){return(this.lon0+t/this.kx+180)/360*2**e}ty(t,e){let n=(this.lat0-t/this.ky)*Math.PI/180;return(1-Math.asinh(Math.tan(n))/Math.PI)/2*2**e}mx(t,e){return(t/2**e*360-180-this.lon0)*this.kx}mz(t,e){return-(Math.atan(Math.sinh(Math.PI*(1-2*t/2**e)))*180/Math.PI-this.lat0)*this.ky}get(t,e,n,i,r){let o=n+"/"+i+"/"+r,a=t.get(o);if(!a){a={ok:0,x:i,y:r,z:n,at:performance.now()},t.set(o,a);let l=c=>this[e](n,i,r).then(h=>{a.data=h,a.ok=1}).catch(h=>{if(c<2&&!/404/.test(h.message))return new Promise(u=>setTimeout(u,1500*(c+1))).then(()=>l(c+1));a.ok=-1,this.fail++});a.p=l(0)}return a}vec(t,e,n){return this.get(this.v,"loadVec",t,e,n)}dem(t,e,n){return this.get(this.d,"loadDem",t,e,n)}async loadDem(t,e,n){let i=await fetch(`${B1}/${t}/${e}/${n}.webp`);if(!i.ok&&t===14){let p=this.dem(12,e>>2,n>>2);if(await p.p,p.ok!==1)throw new Error("404");let x=p.data.h,f=(e&3)*128,g=(n&3)*128;return{up:1,at:(m,d)=>{let v=Math.min(510.99,f+m/4),y=Math.min(510.99,g+d/4),_=Math.floor(v),T=Math.floor(y),M=v-_,E=y-T,w=T*512+_;return(x[w]*(1-M)+x[w+1]*M)*(1-E)+(x[w+512]*(1-M)+x[w+513]*M)*E}}}if(!i.ok)throw new Error("HTTP "+i.status);let r=await i.blob();this.bytes+=r.size;let o=await createImageBitmap(r,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),a=o.width,l=document.createElement("canvas");l.width=l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(o,0,0),o.close();let h=c.getImageData(0,0,a,a).data,u=new Float32Array(a*a);for(let p=0;p<u.length;p++)u[p]=h[p*4]*256+h[p*4+1]+h[p*4+2]/256-32768-this.h0;if(t===14)for(let p=0;p<2;p++){let x=new Float32Array(a),f=p?a:1,g=p?1:a;for(let m=0;m<a;m++){for(let d=0;d<a;d++)x[d]=u[m*g+d*f];for(let d=0;d<a;d++){let v=y=>x[y<0?0:y>=a?a-1:y];u[m*g+d*f]=(v(d-3)+v(d-2)*2+v(d-1)*3+x[d]*4+v(d+1)*3+v(d+2)*2+v(d+3))/16}}}return{n:a,h:u}}async loadVec(t,e,n){let i=await this.tpl;if(!i)throw new Error("404 mapa");let r=await fetch(i.replace("{z}",t).replace("{x}",e).replace("{y}",n));if(!r.ok)throw new Error("HTTP "+r.status);let o=await r.arrayBuffer();this.bytes+=o.byteLength;let a=new aa(new Or(o)),l={};for(let c of Object.keys(a.layers)){if(!H1[c])continue;let h=a.layers[c],u=l[c]=[],p=h.extent;for(let x=0;x<h.length;x++){let f=h.feature(x),g=f.properties;if(!(c==="poi"&&g.class!=="place_of_worship"))for(let m of V1(f.loadGeometry(),f.type)){let d=1e9,v=-1e9,y=1e9,_=-1e9,T=m.map(M=>{let E=new Float32Array(M.length*2);return M.forEach((w,S)=>{let b=this.mx(e+w.x/p,t),C=this.mz(n+w.y/p,t);E[2*S]=b,E[2*S+1]=C,b<d&&(d=b),b>v&&(v=b),C<y&&(y=C),C>_&&(_=C)}),E});u.push({t:f.type,c:g.class||"",s:g.subclass||"",b:g.brunnel||"",h:g.render_height||0,o:Math.sign(g.oneway||0),r:T,x0:d,x1:v,z0:y,z1:_})}}await new Promise(x=>setTimeout(x))}return l}prune(t,e,n){for(let i of[this.v,this.d])for(let[r,o]of i)o.z===14&&o.ok&&Math.max(Math.abs(o.x+.5-this.tx(t,14)),Math.abs(o.y+.5-this.ty(e,14)))>n&&i.delete(r)}};function V1(s,t){if(t!==3)return s.map(n=>[n]);let e=[];for(let n of s){let i=0;for(let r=0;r<n.length-1;r++)i+=n[r].x*n[r+1].y-n[r+1].x*n[r].y;i>0||!e.length?e.push([n]):e[e.length-1].push(n)}return e}function Mi(s){if(s.path)return s.path;let t=s.path=new Path2D;for(let e of s.r){t.moveTo(e[0],e[1]);for(let n=2;n<e.length;n+=2)t.lineTo(e[n],e[n+1]);s.t===3&&t.closePath()}return t}var th={leto:[["#b39a50",1.9,"#bfa353"],["#c0a75c",2,"#c9ad5c"],["#4f6a2b",2.7,"#557a2a",.75],["#a8a057",1.6,"#b0a558"],["#5a7a30",1.1,"#5f8a2e"],["#b49c62",.42,"#bfa566",.25,"balik"],["#a8922c",1.6,"#d6ae1e",.75],["#54682f",.9,"#4f7a2c",.75],["#7a6146",0]],jar:[["#4f8430",.9,"#4f9a2c",.25],["#5c9038",.75,"#5fa534",.25],["#765d43",0],["#c6b01f",1.8,"#e0c61c",.5],["#806749",0],["#568a32",.9,"#58963a"],["#7a6245",.4,"#5fa03a",.75],["#649540",.7,"#68a83c",.25],["#6b5540",0]],jesen:[["#a58f5b",.42,"#b59a5c",.25,"balik"],["#654f39",0],["#5a4634",0],["#94793f",2.5,"#a5864a",.75],["#6a6b3a",.32,"#5f9036",.25],["#5f7a38",.4,"#5a9434",.25],["#64783a",.8,"#6d8238"],["#705840",0],["#ab9560",.4,"#b89e62",.25]],zima:[["#58452f",0],["#64503a",0],["#5a6a38",.34,"#4f7a30",.25],["#4f6434",.36,"#4a7430",.25],["#948055",.4,"#a88f58",.25],["#87734a",.36,"#9c8450",.25],["#6f6a42",.45,"#7c7444"],["#523f2d",0],["#7d6845",.4,"#8f7748",.75]]},Wi=th.leto,Mf=()=>"juh",bf=s=>{Mf=s},G1=[0,1,4,-1,4,5,-1,7,-1,8,-1,0,5,-1],W1=[0,1,2,3,2,5,6,7,8,2,6,0],Sf=s=>{Wi=th[s]||th.leto},Ql={residential:"#6d7b40",industrial:"#85827a",commercial:"#8a877e",retail:"#8a877e",quarry:"#a39a88",cemetery:"#62774a",school:"#788347",hospital:"#788347",kindergarten:"#788347",pitch:"#4c8a37",stadium:"#4c8a37",playground:"#8a8a55",railway:"#7d7566",bus_station:"#6a6a6a",dam:"#8e8c84",track:"#a5613f",military:"#6b7a45",parking:"#5a5b5d",parking_strk:"#918a7c"},Re={motorway:11,trunk:9,primary:8,secondary:7,tertiary:6.5,minor:5.4,service:4,track:2.8,path:1.6,chodnik:1.9},_f={motorway:"#5a5b5e",trunk:"#5c5d60",primary:"#5e5f61",secondary:"#626263",tertiary:"#666665",minor:"#6d6c69",service:"#787570",track:"#84745a",path:"#93876e",chodnik:"#8d8b86"};function Ef(s,t,e,n,i,r,o,a,l){let c=e/r,h=m=>{m.setTransform(1,0,0,1,0,0),m.globalAlpha=1};h(s),h(t),s.fillStyle="#5d7a2f",s.fillRect(0,0,e,e),t.fillStyle="#ff0000",t.fillRect(0,0,e,e),s.setTransform(c,0,0,c,-n*c,-i*c),t.setTransform(c,0,0,c,-n*c,-i*c),s.lineCap=t.lineCap="round",s.lineJoin=t.lineJoin="round";let u=(m,d)=>{for(let v of o)for(let y of v[m]||[])y.x1>n-8&&y.x0<n+r+8&&y.z1>i-8&&y.z0<i+r+8&&d(y)},p=(m,d,v)=>{let y=Mi(m);s.fillStyle=d,s.fill(y,"evenodd"),v&&(t.fillStyle=v,t.fill(y,"evenodd"))};u("landuse",m=>{m.t===3&&Ql[m.c]&&p(m,Ql[m.c],m.c==="residential"||m.c==="cemetery"||m.c==="school"?"#d00000":"#000000")});let x=m=>u("landcover",d=>{d.t!==3||(d.c==="wood"?2:d.c==="farmland"?0:1)!==m||(d.c==="wood"?p(d,"#3b4423","#0000ff"):d.c==="farmland"?ih(s,t,d,n,i,r,l):d.c==="rock"||d.c==="sand"?p(d,"#94907f","#000000"):d.c==="wetland"?p(d,"#5b6b35","#c80000"):p(d,"#5d7a2f","#ff0000"))});x(0),x(1),x(2),u("landuse",m=>{m.t===3&&(m.c==="pitch"||m.c==="quarry"||m.c==="parking"||m.c==="parking_strk")&&p(m,Ql[m.c],"#000000")});let f=(m,d,v,y,_)=>{let T=Mi(m);_&&s.setLineDash(_),s.strokeStyle=v,s.lineWidth=d,s.stroke(T),s.setLineDash([]),y&&(t.strokeStyle=y,t.lineWidth=d,t.stroke(T))};u("waterway",m=>{if(m.t!==2||m.b==="tunnel")return;let d=m.c==="river"?9:m.c==="canal"?5:m.c==="stream"?2.4:1.4;f(m,d+3,"#56682f","#000000"),f(m,d,"#2f4a4a","#00ff00")}),u("water",m=>{m.t===3&&m.b!=="tunnel"&&p(m,"#2f4a4a","#00ff00")});for(let[m]of a){s.strokeStyle="#7c745f",t.strokeStyle="#000000",s.lineWidth=t.lineWidth=9;for(let d of[s,t])d.beginPath(),d.moveTo(m[0],m[1]),d.lineTo(m[2],m[3]),d.stroke()}let g=[];u("transportation",m=>{m.t===2&&Re[m.c]&&!m.b&&g.push(m)}),g.sort((m,d)=>Re[m.c]-Re[d.c]);for(let m of g){let d=Re[m.c];d<2&&!l||f(m,d+(d>3?2:1),d>3?"#80795f":"#6f7440","#000000")}for(let m of g){let d=Re[m.c];f(m,d,_f[m.c],"#000000"),l&&m.c==="track"&&f(m,.7,"#6d7a3a"),l&&d>=6.5&&(f(m,d-.5,"#c9c8c0"),f(m,d-.9,_f[m.c]),f(m,.16,"#d8d7cf",null,d>9?[6,12]:[3,6]))}u("building",m=>{if(m.t===3){let d=Mi(m);s.strokeStyle="#7f7a68",s.lineWidth=1.6,s.stroke(d),s.fillStyle="#6b675c",s.fill(d),t.fillStyle=t.strokeStyle="#000000",t.lineWidth=2.4,t.stroke(d),t.fill(d)}})}function eh(s){if(s.an!==void 0)return s.an;let t=s.r[0],e=0,n=0;for(let i=2;i<t.length;i+=2){let r=t[i]-t[i-2],o=t[i+1]-t[i-1],a=r*r+o*o;a>e&&(e=a,n=Math.atan2(o,r))}return s.an=Math.round(n/.2618)*.2618}function nh(s,t,e,n){let i=(s.mi=s.mi||Mf(s.r[0][0],s.r[0][1]))==="juh"?W1:G1,r=eh(s),o=Math.cos(r),a=Math.sin(r),l=430,c=88,h=[],u=1e9,p=-1e9,x=1e9,f=-1e9;for(let[g,m]of[[t,e],[t+n,e],[t,e+n],[t+n,e+n]]){let d=g*o+m*a,v=-g*a+m*o;u=Math.min(u,d),p=Math.max(p,d),x=Math.min(x,v),f=Math.max(f,v)}for(let g=Math.floor(x/c);g*c<f;g++){let m=be(g,7)%300;for(let d=Math.floor((u-m)/l);d*l+m<p;d++){let v=be(d,g);h.push({x:d*l+m,z:g*c,h:v,id:i[v%i.length],L:l,W:c,ca:o,sa:a,u0:u,u1:p,v0:x,v1:f})}}return h}function ih(s,t,e,n,i,r,o){let a=nh(e,n,i,r),l=Mi(e);if(!a.length)return;let{ca:c,sa:h}=a[0];t.fillStyle="#000000",t.fill(l,"evenodd"),s.save(),s.clip(l,"evenodd"),t.save(),t.clip(l,"evenodd"),s.transform(c,h,-h,c,0,0),t.transform(c,h,-h,c,0,0);for(let{x:u,z:p,h:x,id:f,L:g,W:m,u0:d,u1:v,v0:y,v1:_}of a){if(f<0){s.fillStyle="#5d7a2f",s.fillRect(u,p,g+.3,m+.3),t.fillStyle="#ff0000",t.fillRect(u,p,g+.3,m+.3);continue}let T=Wi[f],M=Math.max(u,d),E=Math.min(u+g,v),w=Math.max(p,y-2),S=Math.min(p+m,_+2);s.fillStyle=T[0],s.fillRect(u,p,g+.3,m+.3),T[1]&&(t.fillStyle=`rgb(${64+f*8},0,0)`,t.fillRect(u+1,p+1.6,g-2,m-1.6));let b=()=>{s.fillStyle="#5d7a2f",s.fillRect(M,p,E-M,1.6),s.fillRect(u,w,1,S-w),t.fillStyle="#ff0000",t.fillRect(M,p,E-M,1.6),t.fillRect(u,w,1,S-w)};if(E<=M)continue;if(!o){b();continue}for(let L=0;L<16;L++){let A=be(x%9973+L*31,L*17+5),k=u+A%g,G=p+(A>>>9)%m,W=9+(A>>>16)%26;if(!(k+W*2<M||k-W*2>E)){s.fillStyle=A&1?"rgba(30,22,8,.075)":"rgba(255,240,190,.07)";for(let K of[1,.72,.45])s.beginPath(),s.ellipse(k,G,W*2*K,W*.8*K,0,0,6.3),s.fill()}}let C=T[1]===0||T[3]===.75,U=C?.9:.6,I=u+9,R=u+g-9,F=Math.max(M,I),P=Math.min(E,R);s.fillStyle=T[1]===0?"rgba(24,16,8,.34)":C?"rgba(48,36,16,.36)":"rgba(40,34,14,.15)";for(let L=p+1.6;L<p+m;L+=U)L>w&&L<S&&s.fillRect(F,L,Math.max(0,P-F),U*.45);if(T[1]===0){s.fillStyle="rgba(190,160,120,.13)";for(let L=p+2.05;L<p+m;L+=U)L>w&&L<S&&s.fillRect(F,L,Math.max(0,P-F),U*.3);s.fillStyle="rgba(20,14,8,.18)";for(let L=p+1.6;L<p+m;L+=9)L>w-1&&L<S&&s.fillRect(F,L,Math.max(0,P-F),.7)}s.fillStyle="rgba(36,28,12,.22)";for(let[L,A]of[[u,I],[R,u+g]])for(let k=Math.max(L,M-1);k<Math.min(A,E);k+=U)s.fillRect(k,w,U*.45,S-w);if(T[1]){s.fillStyle="rgba(70,54,28,.5)";for(let L=p+13;L<p+m;L+=24)for(let A of[0,1.9])s.fillRect(F,L+A,Math.max(0,P-F),.5)}b()}s.restore(),t.restore()}var Ks={uSn:{value:new ie(9999,0)},uAlt:{value:0},uRok:{value:new X(0,0,0)},uMok:{value:0},uKraj:{value:0}},bi=`
uniform vec2 uSn; uniform float uAlt,uMok;
float snehN(float n,float y){ float c=uSn.y*smoothstep(uSn.x-110.0,uSn.x+140.0,y+uAlt+(n-0.5)*170.0), t=mix(0.86,-0.12,c); return smoothstep(t,t+0.2,n)*step(0.01,c); }
float sneh(vec3 w,float ny){ return snehN(mtN(w.xz*0.013)*0.4+mtN(w.xz*0.09)*0.3+mtN(w.xz*0.8)*0.3,w.y)*smoothstep(0.3,0.7,ny); }
const vec3 SNF=vec3(0.76,0.81,0.88);`;function jn(s,t,e,n){let i=s.onBeforeCompile;return s.customProgramCacheKey=()=>"sneh-"+t,s.onBeforeCompile=(r,o)=>{i&&i.call(s,r,o),Object.assign(r.uniforms,Ks),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 sw=vec4(transformed,1.0);
#ifdef USE_INSTANCING
sw=instanceMatrix*sw;
#endif
vSw=(modelMatrix*sw).xyz; vSy=inverseTransformDirection(transformedNormal,viewMatrix).y; }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`+n+bi).replace("#include <alphatest_fragment>",`diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vSw,vSy)*${e.toFixed(2)});
#include <alphatest_fragment>`)},s}var xn=-.6;function Je(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var be=(s,t)=>(Math.imul(s,73856093)^Math.imul(t,19349663))>>>0,Ke=`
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
}`;function Af(s,t,e,n=!0){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new Oe(i);return n&&(r.colorSpace=Me),r.anisotropy=8,r}function Rf(){let s=Je(7),t=Af(512,512,(e,n)=>{e.fillStyle="#b4b4b4",e.fillRect(0,0,n,n);for(let i=0;i<16e3;i++){let r=s()*n,o=s()*n,a=4+s()*12,l=s()*6.28,c=90+s()*165|0;e.strokeStyle=`rgba(${c},${c},${c*.9|0},.55)`,e.lineWidth=.8+s();for(let h of[0,-n,n])for(let u of[0,-n,n])r+h<-14||r+h>n+14||o+u<-14||o+u>n+14||(e.beginPath(),e.moveTo(r+h,o+u),e.lineTo(r+h+Math.cos(l)*a,o+u+Math.sin(l)*a),e.stroke())}},!1);return t.wrapS=t.wrapT=Xn,t}var ua=class{constructor(t,e,n,i){this.scene=t,this.net=e,this.blocked=n,this.land=i,this.T=24,this.tiles=new Map,this.pool=[],this.density=4,this.R=3;let r=[],o=[],a=Je(3);for(let l=0;l<7;l++){let c=a()*6.28,h=a()*.2,u=Math.cos(c)*h,p=Math.sin(c)*h,x=a()*6.28,f=.012+a()*.012,g=.55+a()*.45,m=.1+a()*.16,d=Math.cos(x)*f,v=Math.sin(x)*f,y=-Math.sin(x)*m,_=Math.cos(x)*m,T=[[u-d,0,p-v],[u+d,0,p+v],[u-d*.8+y*.3,.55*g,p-v*.8+_*.3],[u+d*.8+y*.3,.55*g,p+v*.8+_*.3],[u+y,g,p+_]];for(let M of[0,1,2,2,1,3,2,3,4])r.push(...T[M]),o.push(T[M][1])}this.base={pos:new Et(r,3),nor:new Et(r.map((l,c)=>c%3===1?1:0),3)},this.u={uT:{value:0},uR:{value:60}},this.rok(),Object.assign(this.u,Ks),this.mat=new Ae({side:Ne}),this.mat.onBeforeCompile=l=>{Object.assign(l.uniforms,this.u),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 inst; attribute float ih; attribute vec3 ic; uniform float uT,uR; varying vec3 vG;`+Ke+bi).replace("#include <begin_vertex>",`float ca=cos(inst.z),sa=sin(inst.z); vec3 transformed=vec3(position.x*ca-position.z*sa,position.y,position.x*sa+position.z*ca);
          vec2 wb=(modelMatrix*vec4(inst.x,0.0,inst.y,1.0)).xz; float dd=distance(wb,cameraPosition.xz);
          float sk=sneh(vec3(wb.x,ih,wb.y),1.0), sc=inst.w*(1.0-smoothstep(uR*0.62,uR,dd))*(1.0-0.5*sk)*(ic.x<0.0?1.0-0.35*uRok.x:1.0); transformed*=vec3(1.0,0.34,1.0)*sc;
          float wi=sin(uT*1.7+wb.x*0.35+wb.y*0.21)*0.5+sin(uT*3.9+wb.x*1.3)*0.2; transformed.xz+=vec2(wi,wi*0.6)*position.y*position.y*0.12*sc;
          transformed.xz+=inst.xy; transformed.y+=ih; float fl=mtH(floor(wb*7.0)); vG=ic.x<0.0?meadow(wb)*(0.55+1.15*position.y):ic*(0.5+0.75*position.y); if(uRok.x+uRok.y<0.5&&ic.x<0.0&&position.y>0.72&&fl>0.955&&mtN(wb*0.05)>0.48) vG=fl>0.985?vec3(0.75,0.74,0.7):fl>0.968?vec3(0.72,0.55,0.05):vec3(0.42,0.2,0.5); vG=mix(vG,SNF,sk*0.45);`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.0,1.0,0.0);"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;`).replace("#include <color_fragment>","diffuseColor.rgb=vG;").replace("#include <normal_fragment_begin>",ee.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}rok(){let t=new zt;this.crops=Wi.map(([e,n,i])=>n?[...t.set(i||e).toArray().map(r=>r*1.12),n]:null)}clear(){for(let t of this.tiles.values())this.scene.remove(t),t.geometry.dispose();this.tiles.clear()}set(t,e){this.clear(),this.density=t,this.R=e,this.u.uR.value=e*this.T}build(t,e){let n=this.T,i=Je(be(t,e)),r=Math.round(n*n*this.density),o=new Float32Array(r*4),a=new Float32Array(r),l=new Float32Array(r*3),c=0,h=0,u=t*n,p=e*n,x=this.net.around(u+n/2,p+n/2,n).filter(_=>Hi.segDist(_,u+n/2,p+n/2)<n*.75+4),f=this.blocked(u+n/2,p+n/2,n),g=this.land.riadky(u+n/2,p+n/2),m=Math.cos(g||0),d=Math.sin(g||0);for(let _=0;_<r;_++){let T=i()*n,M=i()*n,E=i()*6.28,w=.6+i()*.8,S=!0;if(g!==null){let U=this.land.at(u+T,p+M),I=U&&U[1]>=60&&U[1]<140?Math.round((U[1]-64)/8):-1,R=I>=0&&Wi[I]&&Wi[I][3];if(R){let F=u+T,P=p+M,L=F*m+P*d,A=Math.round((-F*d+P*m)/R)*R+(i()-.5)*R*.22;T=L*m-A*d-u,M=L*d+A*m-p}}for(let U of x)if(Hi.segDist(U,u+T,p+M)<3){S=!1;break}S&&f&&(S=!f(u+T,p+M));let b=S?this.land.at(u+T,p+M):null,C=b&&b[1]>=60&&b[1]<140?this.crops[Math.round((b[1]-64)/8)]:null;if(b&&(b[1]>150||C)){let U=c/4;a[U]=b[0],h=b[0],C?(l[3*U]=C[0],l[3*U+1]=C[1],l[3*U+2]=C[2]):l[3*U]=-1,o[c++]=T,o[c++]=M,o[c++]=E,o[c++]=C?w*C[3]:w}}let v=new _i;v.setAttribute("position",this.base.pos),v.setAttribute("normal",this.base.nor),v.setAttribute("inst",new mn(o.subarray(0,c),4)),v.setAttribute("ic",new mn(l.subarray(0,c/4*3),3)),v.setAttribute("ih",new mn(a.subarray(0,c/4),1)),v.instanceCount=c/4,v.boundingSphere=new Dn(new X(n/2,h,n/2),n*1.1);let y=new Gt(v,this.mat);return y.position.set(u,-.03,p),y.receiveShadow=!0,y.visible=c>0,y}update(t,e){if(this.u.uT.value+=e,!this.density)return;let n=Math.floor(t.x/this.T),i=Math.floor(t.z/this.T),r=0;if(t.y-this.land.y(t.x,t.z,t.y)>40){for(let o of this.tiles.values())o.visible=!1;return}for(let o=0;o<=this.R&&r<2;o++)for(let a=-o;a<=o&&r<2;a++)for(let l=-o;l<=o&&r<2;l++){if(Math.max(Math.abs(a),Math.abs(l))!==o)continue;let c=n+a+","+(i+l);if(!this.tiles.has(c)&&this.land.at((n+a+.5)*this.T,(i+l+.5)*this.T)){let h=this.build(n+a,i+l);this.tiles.set(c,h),this.scene.add(h),r++}}for(let[o,a]of this.tiles){let[l,c]=o.split(",").map(Number);Math.max(Math.abs(l-n),Math.abs(c-i))>this.R+1&&(this.scene.remove(a),a.geometry.dispose(),this.tiles.delete(o))}}};function Qs(s,t){let e=Je(s==="needle"||s==="mak"?11:23);return Af(256,256,(n,i)=>{if(n.clearRect(0,0,i,i),s==="needle"||s==="mak"){let r=s==="needle"?[52,84,44]:t==="zima"?null:t==="jesen"?[186,138,38]:t==="jar"?[116,158,62]:[92,128,58],o=(a,l,c,h,u)=>{let p=a+Math.cos(c)*h,x=l+Math.sin(c)*h;if(n.strokeStyle=r?"#4a3a28":"#7a6650",n.lineWidth=(r?2.5:4.5)-u,n.beginPath(),n.moveTo(a,l),n.lineTo(p,x),n.stroke(),r)for(let f=0;f<h/1.6;f++){let g=f/(h/1.6),m=a+(p-a)*g,d=l+(x-l)*g,v=.7+e()*.5;n.strokeStyle=`rgb(${r[0]*v|0},${r[1]*v|0},${r[2]*v|0})`,n.lineWidth=1.8;for(let y of[-1,1]){let _=c+y*(.7+e()*.4),T=9+e()*7;n.beginPath(),n.moveTo(m,d),n.lineTo(m+Math.cos(_)*T,d+Math.sin(_)*T),n.stroke()}}if(u<1)for(let f=1;f<9;f++)for(let g of[-1,1])o(a+(p-a)*f/9,l+(x-l)*f/9,c+g*.85,h*.42*(1.1-f/9),u+1)};o(6,i/2,0,i-24,0)}else if(s==="tuft")for(let r=0;r<34;r++){let o=e()*6.28,a=Math.sqrt(e())*i*.3,l=i/2+Math.cos(o)*a,c=i/2+Math.sin(o)*a,h=.62+e()*.55;for(let u=0;u<46;u++){let p=e()*6.28,x=i*(.09+e()*.09);n.strokeStyle=`rgb(${66*h*(.85+e()*.3)|0},${100*h|0},${52*h|0})`,n.lineWidth=2,n.beginPath(),n.moveTo(l,c),n.lineTo(l+Math.cos(p)*x,c+Math.sin(p)*x),n.stroke()}}else if(t==="zima"){let r=(o,a,l,c,h)=>{let u=o+Math.cos(l)*c,p=a+Math.sin(l)*c,x=.8+e()*.4;if(n.strokeStyle=`rgb(${122*x|0},${108*x|0},${94*x|0})`,n.lineWidth=h,n.beginPath(),n.moveTo(o,a),n.lineTo(u,p),n.stroke(),c>16)for(let f=0;f<3;f++){let g=.35+e()*.65;r(o+(u-o)*g,a+(p-a)*g,l+(e()-.5)*1.9,c*(.45+e()*.25),Math.max(1.8,h*.66))}};for(let o=0;o<5;o++)r(i/2,i/2,o/5*6.28+e()*.5,i*(.27+e()*.1),4)}else{let r=t==="jesen"?[[196,120,34],[176,86,28],[206,158,50],[140,110,42]]:t==="jar"?[[108,150,52],[122,164,62]]:[[88,122,46]];for(let o=0;o<(t==="jesen"?170:230);o++){let a=e()*6.28,l=Math.sqrt(e())*i*.43,c=i/2+Math.cos(a)*l,h=i/2+Math.sin(a)*l,u=.65+e()*.6,p=8+e()*8;n.save(),n.translate(c,h),n.rotate(e()*6.28);let x=r[e()*r.length|0];n.fillStyle=`rgb(${x[0]*u|0},${x[1]*u|0},${x[2]*u|0})`,n.beginPath(),n.ellipse(0,0,p,p*.55,0,0,6.3),n.fill(),n.strokeStyle="rgba(210,230,150,.25)",n.beginPath(),n.moveTo(-p,0),n.lineTo(p,0),n.stroke(),n.restore()}}})}var tr=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}quad(t,e,n,i,r){let o=this.p.length/3;for(let[a,l]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let c=t.clone().addScaledVector(e,a).addScaledVector(n,l);this.p.push(c.x,c.y,c.z);let h=typeof i=="function"?i(c):i;this.n.push(h.x,h.y,h.z),this.uv.push(a/2+.5,l/2+.5),this.c.push(r[0],r[1],r[2])}this.i.push(o,o+1,o+2,o,o+2,o+3)}geo(){let t=new se;return t.setAttribute("position",new Et(this.p,3)),t.setAttribute("normal",new Et(this.n,3)),t.setAttribute("uv",new Et(this.uv,2)),t.setAttribute("color",new Et(this.c,3)),t.setIndex(this.i),t}},fe=(s,t,e)=>new X(s,t,e);function Br(s,t={}){let e=Je(s),n=t.H||15,i=new tr;for(let r=1.2;r<n-.2;r+=(.42+(n-r)*.018)*(t.st||1)){let o=1-r/n,a=.35+(t.w||3.3)*Math.pow(o,t.e||.85),l=Math.max(4,Math.round(5+o*5)),c=e()*6.28;for(let h=0;h<l;h++){let u=c+(h+e()*.5)/l*6.28,p=a*(.8+e()*.35),x=-.28-o*.22+e()*.12,f=fe(Math.cos(u)*Math.cos(x),Math.sin(x),Math.sin(u)*Math.cos(x)),g=fe(-Math.sin(u),(e()-.5)*.5,Math.cos(u)).normalize(),m=.75+e()*.3,d=fe(Math.cos(u)*.75,.75,Math.sin(u)*.75).normalize(),v=.8+.5*(1-o)*e();i.quad(f.clone().multiplyScalar(p/2).add(fe(0,r,0)),f.multiplyScalar(p/2),g.multiplyScalar(p*.36*m),d,[v,v,v])}}return i.quad(fe(0,n-.5,0),fe(0,.8,0),fe(.3,0,0),fe(0,1,0),[1,1,1]),i.quad(fe(0,n-.5,0),fe(0,.8,0),fe(0,0,.3),fe(0,1,0),[1,1,1]),{leaf:i.geo(),trunk:new Un(.03,.24,n,7).translate(0,n/2,0),tex:t.tex||"needle",H:n,W:8,bark:t.bark}}function Si(s,t,e,n={}){let i=Je(s),r=new tr,o=[],a=(n.t||[1,1,1]).map(x=>x*1.3),[l,c]=n.y||[.42,.36];for(let x=0;x<(n.n||9);x++){let f=i()*6.28,g=x?e*.27*(.5+i()*.7):0;o.push([fe(Math.cos(f)*g,t*(l+i()*c),Math.sin(f)*g),e*(.2+i()*.1)*(n.b||1)])}let h=fe(0,t*.56,0),u=n;if(n.vis)for(let x=0;x<90;x++){let f=i()*6.28,g=e*(.28+i()*.2),m=fe(Math.cos(f)*g,t*(.2+i()*.4),Math.sin(f)*g),d=.7+i()*.35;r.quad(m,fe(-Math.sin(f)*.45,0,Math.cos(f)*.45),fe(Math.cos(f)*.12,1.25,Math.sin(f)*.12),fe(Math.cos(f),.5,Math.sin(f)).normalize(),[d*a[0],d*a[1],d*a[2]])}for(let[x,f]of o)for(let g=0;g<(u.f||44);g++){let m=fe(i()-.5,i()-.42,i()-.5).normalize(),d=x.clone().addScaledVector(m,f*(.72+i()*.35)),v=.62+i()*.5,y=fe(i()-.5,i()-.5,i()-.5).cross(m).normalize(),_=m.clone().cross(y).normalize().addScaledVector(m,(i()-.5)*.9).normalize(),T=.62+.55*Math.min(1,d.distanceTo(h)/(e*.46));r.quad(d,y.multiplyScalar(v),_.multiplyScalar(v),d.clone().sub(h).normalize().lerp(m,.4).add(fe(0,.25,0)).normalize(),[T*(.92+i()*.16)*a[0],T*a[1],T*.9*a[2]])}let p=u.k||1;return{leaf:r.geo(),trunk:new Un(.13*p,.3*p,t*.6,7).translate(0,t*.3,0),tex:"leaf",H:t*1.02,W:e*1.15,bark:u.bark}}function X1(s){let t=Je(s),e=16,n=new tr,i=[],r=new ge,o=a=>fe(Math.sin(a*.35)*.12,a,Math.cos(a*.29)*.1-.1);for(let a=0;a<9;a++){let l=o(e*a*.1),c=o(e*(a+1)*.1),h=c.clone().sub(l),u=h.length();r.geo(new Un(.25-(a+1)*.019,.25-a*.019,u,8,1,!0),16777215,new te().compose(l.add(c).multiplyScalar(.5),new ke().setFromUnitVectors(fe(0,1,0),h.normalize()),fe(1,1,1)))}for(let a=0;a<11;a++){let l=a/10,c=a*2.4+t()*.7,h=e*(.55+l*.37),u=a===10?0:2.15*Math.sqrt(1-l*.72)*(.75+t()*.3),p=fe(Math.cos(c)*u,h+.5,Math.sin(c)*u),x=1.45-l*.35+t()*.2;i.push([p,x]);let f=o(h-.55);u&&r.rod([f.x,f.y,f.z],[p.x*.85,p.y-.2,p.z*.85],.05,16777215,5)}for(let[a,l]of i)for(let c=0;c<40;c++){let h=t()*6.28,u=t()*1.35-.35,p=Math.sqrt(Math.max(0,1-Math.min(1,u)**2)),x=fe(Math.cos(h)*p,Math.min(1,u),Math.sin(h)*p),f=a.clone().add(fe(x.x*l,x.y*l*.52,x.z*l).multiplyScalar(.62+t()*.4)),g=.4+t()*.2,m=fe(t()-.5,t()-.5,t()-.5).cross(x).normalize(),d=x.clone().cross(m).normalize().addScaledVector(x,(t()-.5)*1.1).normalize(),v=.6+.42*(x.y*.5+.5)+t()*.12;n.quad(f,m.multiplyScalar(g),d.multiplyScalar(g),x.clone().add(fe(0,.55,0)).normalize(),[v*.98,v,v*1.02])}return{leaf:n.geo(),trunk:r.build(),tex:"tuft",H:e*1.01,W:7.4,bark:9066040}}var q1=s=>{let t=Si(s,11.5,5.4);return t.trunk=new Un(.07,.17,8.4,7).translate(0,4.2,0),t.bark=13223611,t};function Y1(s){let t=Je(s),e=new tr;for(let n=0;n<150;n++){let i=t()*6.28,r=Math.sqrt(t())*2.4,o=.25+(1-(r/2.6)**2)*1.5*(.5+t()*.5),a=fe(Math.cos(i)*r*.4,1,Math.sin(i)*r*.4).normalize(),l=fe(t()-.5,t()-.5,t()-.5).cross(a).normalize(),c=a.clone().cross(l).addScaledVector(a,.6+t()*.5).normalize(),h=.55+o*.28+t()*.12;e.quad(fe(Math.cos(i)*r,o,Math.sin(i)*r),l.multiplyScalar(.5),c.multiplyScalar(.5),a,[h*.95,h,h*.9])}return{leaf:e.geo(),trunk:new Un(.05,.1,.8,5).translate(0,.4,0),tex:"tuft",H:2.3,W:5.6}}var wf=[2,3,4,6,8,9,10,11,15].map(s=>"dr=="+s+".0").join("||"),Cf="float prel(vec2 p){ return fract(52.9829189*fract(dot(floor(p),vec2(0.06711056,0.00583715)))); }",Z1="smoothstep(uNr-46.0,uNr-8.0,distance(";function Tf(s,t,e){let n=s.onBeforeCompile,i=s.customProgramCacheKey;return s.customProgramCacheKey=()=>"prel-"+e+(e==="kmen"?"":i.call(s)),s.onBeforeCompile=(r,o)=>{n&&n.call(s,r,o),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uNr; uniform vec3 uAt; varying float vFd;`).replace("#include <project_vertex>",`#include <project_vertex>
vFd=0.0;
#ifdef USE_INSTANCING
vFd=${Z1}(modelMatrix*vec4(instanceMatrix[3].xyz,1.0)).xz,uAt.xz));
#endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vFd; `+Cf).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd>0.0&&prel(gl_FragCoord.xy)<vFd) discard;`)},s}var fa=class{constructor(t,e){this.scene=e,this.nearR=110,this.CAP=1500,this.last=null,this.u={uNr:{value:110},uAt:{value:new X(1e9,0,0)},uHole:{value:0}};let n={needle:Qs("needle"),leaf:Qs("leaf"),tuft:Qs("tuft"),mak:Qs("mak")},i=r=>Tf(new Ae({color:r||5062451}),this.u,"kmen");this.types=[Br(1),Br(2),Si(5,11,8.5),Si(8,8,7),Si(9,2.2,2.8),X1(3),q1(12),Br(21),Si(31,21,4.6,{n:15,y:[.12,.78],b:1.25,f:26,t:[.95,1.02,.95]}),Si(33,16,13,{n:13,b:.95,f:46,t:[.86,.92,.85],k:1.7}),Si(35,9.5,9,{n:8,y:[.5,.3],f:34,vis:1,t:[1.12,1.12,1.1],k:1.5}),Si(37,12.5,7.6,{n:8,y:[.5,.36],b:.85,f:30,t:[1.18,1.12,.85],bark:6181186}),Br(39,{H:16,st:1.5,w:2.9,e:.7,tex:"mak",bark:7033152}),Y1(41),Br(43,{H:18,w:2.7,e:.55,bark:7828330}),Si(45,4.6,4.8,{n:6,y:[.5,.26],f:30,t:[1.05,1.08,.95],k:.6})].map(r=>{let o=new Ae({map:n[r.tex],alphaTest:.42,side:Ne,vertexColors:!0});o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",ee.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},jn(o,"list"+(r.tex==="leaf"?1:2),r.tex==="leaf"||r.tex==="mak"?.55:.8,Ke),Tf(o,this.u,"list");let a=(l,c)=>{let h=new wn(l,c,this.CAP);return h.count=0,h.frustumCulled=!1,h.castShadow=h.receiveShadow=!0,e.add(h),h};return{...r,map:n[r.tex],leafM:a(r.leaf,o),trunkM:a(r.trunk,i(r.bark))}}),this.renderer=t,this.atlas(t)}rok(t){if(this.obd===t)return;this.obd=t;let e={leaf:Qs("leaf",t),mak:Qs("mak",t)};for(let n of this.types)e[n.tex]&&(n.map=e[n.tex],n.leafM.material.map=n.map);this.kresliAtlas(),this.last=null}atlas(t){let i=this.types.length,r=new qn(192*i,512,{type:ls,generateMipmaps:!0,minFilter:pi,samples:4}),o=new zt;this.kresliAtlas=()=>{let x=t.getClearAlpha();t.getClearColor(o),t.setRenderTarget(r),t.setClearColor(2898968,0),t.clear(),this.types.forEach((f,g)=>{let m=new Oi,d=new Vs(-f.W/2,f.W/2,f.H,0,.1,60);d.position.set(0,0,30),m.add(new Gt(f.leaf,new Le({map:f.map,alphaTest:.35,side:Ne,vertexColors:!0})),new Gt(f.trunk,new Le({color:f.bark||5062451}))),r.viewport.set(g*192+6,0,180,512),r.scissor.set(g*192,0,192,512),r.scissorTest=!0,t.setRenderTarget(r),t.render(m,d)}),r.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(o,x)},this.kresliAtlas();let a=[],l=[],c=[],h=[];for(let[x,f]of[[1,0],[0,1]]){let g=a.length/3;for(let[m,d]of[[-1,0],[1,0],[1,1],[-1,1]]){a.push(x*m/2,d,f*m/2);let v=fe(x*m*.6,.35+d*.6,f*m*.6).normalize();l.push(v.x,v.y,v.z),c.push(m/2+.5,d)}h.push(g,g+1,g+2,g,g+2,g+3)}this.quad={p:new Et(a,3),n:new Et(l,3),uv:new Et(c,2),ix:h};let u=this.impM=new Ae({map:r.texture,alphaTest:.3,side:Ne}),p=this.types.map(x=>`vec2(${x.W.toFixed(2)},${x.H.toFixed(2)})`).join(",");u.onBeforeCompile=x=>{Object.assign(x.uniforms,this.u,Ks),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
${Ke}${bi}
attribute vec4 ia; attribute vec3 ib; uniform float uNr; uniform vec3 uAt; varying float vT; varying float vSk; varying float vFd; varying float vLi; const vec2 WH[${i}]=vec2[${i}](${p});`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((ib.x+0.03125+uv.x*0.9375)/${i}.0,uv.y); vT=ib.z;`).replace("#include <beginnormal_vertex>","float cr=cos(ib.y),sr=sin(ib.y); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);").replace("#include <begin_vertex>","vec2 wh=WH[int(ib.x+0.5)]*ia.w; vec3 transformed=vec3(position.x*wh.x,position.y*wh.y,position.z*wh.x); transformed.xz=vec2(transformed.x*cr-transformed.z*sr,transformed.x*sr+transformed.z*cr); vec3 wb=(modelMatrix*vec4(ia.xyz,1.0)).xyz; float nd=distance(wb.xz,uAt.xz); if(nd<uNr-46.0) transformed*=0.0; vFd=uNr>50.0?smoothstep(uNr-46.0,uNr-8.0,nd):1.0; transformed+=ia.xyz; { float dr=floor(ib.x+0.5); vLi=("+wf+")?1.0:0.0; vSk=sneh(wb,1.0)*(("+wf+")?0.34:0.52)*(0.45+0.55*position.y); }"),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying float vT; varying float vSk; varying float vFd; varying float vLi; `+Cf).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd<1.0&&prel(gl_FragCoord.xy)>=vFd) discard;`).replace("#include <map_fragment>",`#include <map_fragment>
float lm=dot(diffuseColor.rgb,vec3(0.33)); diffuseColor.rgb*=vT*mix(0.92,0.6,vLi); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.76,0.81,0.88),vSk*(0.55+0.45*smoothstep(0.02,0.12,lm)));`).replace("#include <normal_fragment_begin>",ee.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}between(t,e,n){let i=new Set,r=200,o=n[0]-t.x,a=n[1]-t.y,l=n[2]-t.z,c=o*o+l*l||1e-9,h=7;for(let u=Math.floor((Math.min(t.x,n[0])-h)/r);u<=Math.floor((Math.max(t.x,n[0])+h)/r);u++)for(let p=Math.floor((Math.min(t.z,n[2])-h)/r);p<=Math.floor((Math.max(t.z,n[2])+h)/r);p++){let x=e.ch.get(u+","+p);if(!(!x||!x.trees))for(let f of x.trees){let g=this.types[f[3]],m=g.W*f[4]*.5+1,d=((f[0]-t.x)*o+(f[2]-t.z)*l)/c;d=d<0?0:d>1?1:d,Math.hypot(t.x+o*d-f[0],t.z+l*d-f[2])<m&&t.y+a*d<f[1]+g.H*f[4]+.5&&i.add(f)}}return i}impostors(t,e,n,i){let r=new Float32Array(t.length*4),o=new Float32Array(t.length*3),a=new Dn,l=1e9,c=-1e9;t.forEach((u,p)=>{r.set([u[0]-e,u[1],u[2]-n,u[4]],p*4),o.set([u[3],u[5],u[6]],p*3),l=Math.min(l,u[1]),c=Math.max(c,u[1]+20)});let h=new _i;return h.setAttribute("position",this.quad.p),h.setAttribute("normal",this.quad.n),h.setAttribute("uv",this.quad.uv),h.setIndex(this.quad.ix),h.setAttribute("ia",new mn(r,4)),h.setAttribute("ib",new mn(o,3)),h.instanceCount=t.length,a.center.set(100,(l+c)/2,100),a.radius=150+(c-l)/2,h.boundingSphere=a,i&&(a.radius=9e3,a.center.set(0,0,0),this.farM||(this.farM=this.impM.clone(),this.farM.onBeforeCompile=u=>{this.impM.onBeforeCompile(u),u.uniforms.uNr=this.u.uHole},this.farM.customProgramCacheKey=()=>"far")),new Gt(h,i?this.farM:this.impM)}update(t,e,n){let i=n?this.between(t,e,n):null,r=i?i.size+":"+[...i].reduce((d,v)=>d+v[0]*7+v[2],0).toFixed(1):"";if(this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=this.nearR,this.last&&this.last.key===r&&Math.hypot(t.x-this.last.x,t.z-this.last.z)<8)return;this.last={x:t.x,z:t.z,key:r};let o=this.nearR,a=200,l=new te,c=new ke,h=fe(0,1,0),u=fe(0,0,0),p=fe(1,1,1),x=new zt,f=this.types.map(()=>0),g=Math.floor(t.x/a)*a,m=Math.floor(t.z/a)*a;for(let d=Math.floor((t.x-o)/a);d<=Math.floor((t.x+o)/a);d++)for(let v=Math.floor((t.z-o)/a);v<=Math.floor((t.z+o)/a);v++){let y=e.ch.get(d+","+v);if(!(!y||!y.trees))for(let _ of y.trees){if(i&&i.has(_)||Math.hypot(_[0]-t.x,_[2]-t.z)>=o||f[_[3]]>=this.CAP)continue;let T=this.types[_[3]],M=f[_[3]]++;c.setFromAxisAngle(h,_[5]),u.set(_[0]-g,_[1],_[2]-m),p.setScalar(_[4]),l.compose(u,c,p),x.setScalar(_[6]),T.leafM.setMatrixAt(M,l),T.leafM.setColorAt(M,x),T.trunkM.setMatrixAt(M,l)}}this.types.forEach((d,v)=>{for(let y of[d.leafM,d.trunkM])y.count=f[v],y.visible=f[v]>0,y.position.set(g,0,m),y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0)}),this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=o}};var oh="0123456789/-,.abcdefABCDEFGHIJKL",Xi=8,sh=null;function Pf(){if(sh)return sh;let s=document.createElement("canvas"),t=64,e=96;s.width=t*Xi,s.height=e*4;let n=s.getContext("2d");n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.font="700 88px Arial, sans-serif",[...oh].forEach((r,o)=>n.fillText(r,(o%Xi+.5)*t,(Math.floor(o/Xi)+.55)*e,t-6));let i=new Oe(s);return i.anisotropy=8,sh=new Ae({alphaMap:i,alphaTest:.4,vertexColors:!0})}var da=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}text(t,e,n,i,r,o=9){t=[...String(t)].filter(u=>oh.includes(u));let a=i*.6;a*t.length>o&&(i*=o/(a*t.length),a=o/t.length);let l=-n[1],c=n[0],h=new zt(r);t.forEach((u,p)=>{let x=oh.indexOf(u),f=(p-t.length/2)*a,g=f+a,m=x%Xi/Xi,d=1-Math.floor(x/Xi)/4,v=[[f,-i/2,m,d-.25],[g,-i/2,m+1/Xi,d-.25],[g,i/2,m+1/Xi,d],[f,i/2,m,d]];for(let y of[0,1,2,0,2,3]){let[_,T,M,E]=v[y];this.p.push(e[0]+n[0]*_,e[1]+T,e[2]+n[1]*_),this.n.push(l,0,c),this.c.push(h.r,h.g,h.b),this.u.push(M,E)}})}get empty(){return!this.p.length}build(){let t=new se;for(let[e,n,i]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])t.setAttribute(e,new Et(n,i));return t}},er=15856108,Ei=1447962,rh=9278102,$1=12854813,j1=15909376;function J1(s,t,e,n,i,r=2.45){for(let o of[1,-1]){let a=t-i*r*o,l=e+n*r*o;if(s.net.near(a,l,5)<r-.2)continue;let c=s.blocked(a,l,4);if(!(c&&c(a,l,.2)))return[a,l]}return null}function If(s,t,e,n,i,r){let o=e.t==="km",a=J1(n,e.x,e.z,e.fx,e.fz,e.t==="s"?2.75:2.45);if(!a||n.obj&&n.obj("znacka",a[0],a[1],e.y-.6,.6,3.2,{zt:e.t,v:e.v}))return;let l=a[0]-i,c=a[1]-r,h=e.y,u=[-e.fz,e.fx],p=Math.atan2(-e.fx,-e.fz),x=(d,v,y)=>[l+u[0]*d-e.fx*(y+.05),h+v,c+u[1]*d-e.fz*(y+.05)],f=(d,v=.035,y=rh)=>s.rod([l,h+xn-.2,c],[l,h+d,c],v,y,6),g=(d,v,y,_)=>o?s.box(l,h+d,c,v,y,.075,_,p):s.box(...x(0,d,0),v,y,.03,_,p),m=(d,v,y,_,T)=>t.text(d,x(0,v,.025),u,y,_,T);if(o){let d=Math.floor(e.v/1e3),v=Math.round(e.v%1e3/100),y=v===0;f(y?1:.75);let _=y?1.15:.9,T=Math.max(.3,String(d).length*.15+.08);g(_,T,.52,er);for(let M of[1,-1]){let E=.042*M,w=[u[0]*M,u[1]*M],S=[l-e.fx*E,0,c-e.fz*E];t.text(d,[S[0],h+_+.12,S[2]],w,.24,Ei,T-.05),t.text(v,[S[0],h+_-.13,S[2]],w,.2,Ei)}return}if(e.t==="v"){f(2.35),g(2.1,.5,.62,Ei),s.box(...x(0,2.1,.006),.44,.56,.03,er,p),m(e.v,2.1,.36,Ei,.4);return}if(e.t==="w"){f(1.95);let d=(v,y,_)=>s.tri(x(-v,2.1+v*.62,y),x(0,2.1-v*1,y),x(v,2.1+v*.62,y),_);d(.52,.03,Ei),d(.44,.036,j1),s.tri(x(.52,2.42,0),x(0,1.58,0),x(-.52,2.42,0),rh),t.text(e.v,x(0,2.17,.045),u,.26,Ei,.46);return}if(e.t==="k"){for(let d=0;d<6;d++)s.rod([l,h+xn+d*.42,c],[l,h+xn+(d+1)*.42,c],.075,d%2?er:$1,8);return}if(e.t==="z"){f(1.75),g(1.75,1.5,.46,Ei),s.box(...x(0,1.75,.006),1.44,.4,.03,er,p);for(let d of[-.42,0,.42]){let v=(y,_)=>x(d+y,1.75+_,.026);s.quad(v(-.17,-.2),v(-.03,-.2),v(.17,.2),v(.03,.2),Ei)}return}if(e.t==="s"){f(1.5,.05,er);let d=Math.max(-.5,Math.min(.5,e.v/24));for(let v of[1,-1]){let y=d*v,_=.62,T=Math.cos(y)*_,M=Math.sin(y)*_,E=.055*v,w=(S,b)=>[l+u[0]*S*v-e.fx*E,h+1.35+b,c+u[1]*S*v-e.fz*E];s.quad(w(0,-.13),w(T,M-.13),w(T,M+.13),w(0,.13),er),s.quad(w(0,.13),w(T,M+.13),w(T,M-.13),w(0,-.13),rh),t.text(Math.abs(e.v),[l+u[0]*.3*v-e.fx*(E+.012*v),h+1.35+M*.48,c+u[1]*.3*v-e.fz*(E+.012*v)],[u[0]*v,u[1]*v],.19,Ei)}}}function Lf(s,t,e,n,i){let r=e.rows.length,{mx:o,mz:a,Y:l,W:c,a:h}=i,u=[-h[1],h[0]],p=Math.atan2(-h[1],h[0]),x=(f,g,m)=>[o+h[0]*f+u[0]*g,l+m,a+h[1]*f+u[1]*g];if(e.n&&n%6===2){let g=Math.max(.5,e.n.length*.26+.16);s.box(...x(0,0,3),g,.52,.07,1196175,p);for(let m of[1,-1])t.text(e.n,x(0,.045*m,3),[-h[0]*m,-h[1]*m],.36,16777215,g-.1)}if(e.k===1&&n===Math.floor(r/2)&&c>1.9&&i.je("pristresok",2.1,2.8)){let g=Math.min(1.5,c-1),m=i.vol*(c/2-g/2-.12);for(let d of[-1.9,1.9])for(let v of[-g/2,g/2])s.rod(x(m+v,d,0),x(m+v,d,2.35),.04,5991024);s.box(...x(m,0,2.42),g+.35,.08,4.2,4082256,p).box(...x(m+(i.vol||1)*g/2,0,1.25),.03,1.8,3.8,10466491,p).box(...x(m+(i.vol||1)*(g/2-.3),0,.45),.4,.05,3,9067052,p);for(let d of[-1.9,1.9])s.box(...x(m,d,1.25),g,1.8,.03,10466491,p)}if(e.k===2&&n>r*.25&&n<r*.75&&c>2&&i.je("strecha",i.L/2,4.2)){let f=c-.5;s.box(...x(0,0,3.75),f,.12,i.L+.05,7173240,p).box(...x(0,0,3.62),.24,.16,i.L+.05,5002072,p);for(let g of[-1,1])s.box(...x(g*f/2,0,3.7),.05,.3,i.L+.05,5002072,p);n%2&&s.rod(x(0,0,0),x(0,0,3.7),.1,5002072,8)}}var ch=(s,t,e)=>{let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let i=new Oe(n);return i.wrapS=i.wrapT=Xn,i.colorSpace=Me,i.anisotropy=8,i},K1=()=>ch(256,256,(s,t)=>{let e=Je(17);s.fillStyle="#e6e2da",s.fillRect(0,0,t,t);for(let n=0;n<5200;n++){let i=176+e()*79|0;s.fillStyle=`rgba(${i},${i-6},${i-16},.75)`;let r=e()*t,o=e()*t,a=1.2+e()*2.6;s.fillRect(r,o,a,a),s.fillStyle="rgba(60,50,40,.22)",s.fillRect(r,o+a,a,1)}}),Q1=()=>ch(256,256,(s,t)=>{let e=Je(23);s.fillStyle="#9c8f83",s.fillRect(0,0,t,t);for(let n=0;n<8;n++)for(let i=-1;i<4;i++){let r=.8+e()*.35;s.fillStyle=`rgb(${172*r|0},${84*r|0},${56*r|0})`,s.fillRect(i*64+(n%2?32:0)+2,n*32+2,60,28)}}),nr=null,Df=()=>{if(nr)return nr;let s=(t,e)=>new gn({map:t,vertexColors:!0,roughness:e});return nr={omietka:s(K1(),.95),tehla:s(Q1(),.9)},jn(nr.omietka,"st-omietka",.92,Ke),jn(nr.tehla,"st-tehla",.92,Ke),nr},Hr=class extends ge{constructor(t){super(),this.m=t,this.u=[]}kvader(t,e,n,i,r,o,a=16777215){let l=e-t,c=i-n,h=o-r,u=new pn(l,c,h),p=u.attributes.uv,x=[[h,c,r,n],[h,c,r,n],[l,h,t,r],[l,h,t,r],[l,c,t,n],[l,c,t,n]];for(let g=0;g<24;g++){let m=x[g>>2];p.setXY(g,(p.getX(g)*m[0]+m[2])/this.m,(p.getY(g)*m[1]+m[3])/this.m)}let f=u.toNonIndexed();return this.u.push(...f.attributes.uv.array),this.geo(f,a,new te().setPosition((t+e)/2,(n+i)/2,(r+o)/2))}build(){let t=super.build();return t.setAttribute("uv",new Et(this.u,2)),t}},ah=new Map;function zf(s,t,e,n,i,r,o,a){ah.has(a)||ah.set(a,new gn({map:ch(e,Math.round(e*t/s),a),transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));let l=new Gt(new an(s,t),ah.get(a));return l.position.set(i,r,o),l.rotation.y=n,l.receiveShadow=!0,l}var oe=.34,cn=oe+3.3,lh=14600364,pa=13350813,ma=10328204,ir=9383723,ga=4869195,Uf=11840408,Nf=6249818;function tv(s,t,e){let n=(()=>{let i=7;return()=>(i=i*16807%2147483647)/2147483647})();s.lineJoin="round",s.textAlign="center",s.textBaseline="middle";for(let i=0;i<26;i++){s.fillStyle=["#6b2d78","#8fb53a","#6b2d78","#c04a97"][i%4];let r=t*(.08+.84*i/25),o=e*(.24+Math.sin(i*.9)*.05);s.beginPath(),s.arc(r,o,e*(.05+n()*.06),0,7),s.fill()}[..."VLAKY"].forEach((i,r)=>{s.save(),s.translate(t*(.14+r*.18),e*(.56+(r%2?.03:-.03))),s.rotate((n()-.5)*.22),s.font=`900 ${e*.62}px Arial Black, Arial, sans-serif`;for(let[a,l]of[["#5e2769",.17],["#17191c",.1]])s.strokeStyle=a,s.lineWidth=e*l,s.strokeText(i,0,0);let o=s.createLinearGradient(0,-e*.3,0,e*.3);o.addColorStop(0,"#a9dcf2"),o.addColorStop(1,"#3f86bd"),s.fillStyle=o,s.fillText(i,0,0),s.strokeStyle="rgba(255,255,255,.75)",s.lineWidth=e*.012,s.strokeText(i,-e*.012,-e*.012),s.restore()})}function ev(s,t){let e=new Ie,n=new ge,i=new Hr(1.1),r=new Hr(.62),o=[],a=.42,l=(f,g,m,d,v=cn,y=lh)=>{r.kvader(f-.03,g+.03,-.7,oe+a,m-.03,d+.03),i.kvader(f,g,oe+a,v,m,d,y)};l(0,4.7,-.35,4.6),l(-17.6,0,-1.7,4.6),l(-22.6,-17.6,-3.4,4.6),l(-37.2,-22.6,-1.8,4.6),l(-40.2,-27.4,3.3,9.5,cn-.45,pa),n.box(-6.35,oe-.55,-3.05,22.5,1.1,2.72,5983559).box(2.4,oe-.55,-1.02,4.99,1.1,1.4,5983559),n.box(-14,oe-.62,-4.9,53,1.16,1,Nf).box(-30,oe-.62,-3.1,14.8,1.16,2.7,Nf);let c=(f,g,m=.52)=>{r.kvader(f-m/2-.05,f+m/2+.05,oe-.1,oe+.46,g-m/2-.05,g+m/2+.05),i.kvader(f-m/2,f+m/2,oe+.46,oe+2.66,g-m/2,g+m/2,lh)};for(let f of[4.42,-1.7,-7.8,-13.9])c(f,-4.1);c(4.42,-1.55),i.kvader(-17.6,4.7,oe+2.66,cn,-4.36,-3.84,pa),i.kvader(4.16,4.7,oe+2.66,cn,-3.84,-.35,lh);for(let f of[-1.7,-7.8,-13.9])i.kvader(f-.2,f+.2,oe+2.8,cn,-3.84,-1.7,pa);r.kvader(-.42,.05,oe,oe+1.75,-1.76,-1.3),n.box(-6.5,cn-.03,-2.2,22.2,.05,4.2,9078397);let h=(f,g,m,d,v=cn)=>{let y=(f+g)/2,_=(m+d)/2,T=g-f,M=d-m;n.box(y,v+.08,_,T-.1,.16,M-.1,ma).box(y,v+.2,_,T,.13,M,ir).box(y,v+.33,_,T+.1,.14,M+.1,10237490).box(y,v+.42,_,T-.1,.06,M-.1,ga)};h(-18,5.45,-4.95,5.35),h(-23.4,-17,-4.952,5.352),h(-37.9,-22.8,-2.5,5.348),h(-40.9,-26.7,2.7,10.15,cn-.45);let u=cn+.62;for(let f=-37;f<5;f+=3)n.rod([f,cn+.4,.4],[f,u,.4],.012,ga,4),f<3&&n.rod([f,u,.4],[f+3,u,.4],.008,ga,4);for(let[f,g]of[[-12,2.4],[-25,1.6]])i.kvader(f-.35,f+.35,cn+.4,cn+1.35,g-.3,g+.3,pa),n.box(f,cn+1.4,g,.86,.1,.76,ma);n.box(4.71,oe+.45+1.03,.68,.05,2.06,1.12,Uf).box(5,oe+2.72,.6,.86,.12,1.95,ma).box(5.02,oe+2.81,.6,.92,.05,2.02,ir);{let f=oe+2.84,g=oe+3.06,m=[4.72,g,-.35],d=[4.72,g,1.5],v=[5.44,f,1.6],y=[5.44,f,-.4];n.quad(m,d,v,y,ir),n.tri(d,[4.72,f,1.6],v,ir),n.tri(m,y,[4.72,f,-.4],ir)}for(let f=0;f<3;f++)n.box(4.72+(1.05-f*.32)/2,oe+.075+f*.15,.68,1.05-f*.32,.15,1.42-f*.05,f%2?9143930:ma);for(let f of[-.08,1.44]){let g=(m,d)=>[4.76+m*1,oe+.45*(1-m)+d,f];n.rod(g(0,1),g(1,.92),.02,10504255).rod(g(0,.12),g(1,.1),.015,10504255);for(let m=0;m<=8;m++)n.rod(g(m/8,0),g(m/8,1-m*.01),m%8?.009:.02,10504255,4)}e.add(zf(2.75,1.45,1024,Math.PI/2,4.712,oe+1.15,3.02,tv));for(let[f,g]of[[4.62,-4.42],[-18.2,4.7],[-8.5,4.7]])n.rod([f,oe,g],[f,cn,g],.045,4013888,8);let p=(f,g,m,d=1.2,v=1.15,y=oe+1.95,_=0)=>{n.box(f,y,g+m*.02,d+.14,v+.14,.07,14275782).box(f,y,g+m*.045,d,v,.05,_?Uf:2239539).box(f,y-v/2-.1,g+m*.07,d+.24,.05,.16,ir),_||n.box(f,y,g+m*.07,.05,v,.03,14275782).box(f,y+v*.18,g+m*.07,d,.04,.03,14275782)},x=(f,g,m,d=7027244)=>n.box(f,oe+1.04,g+m*.02,1.12,2.12,.08,14275782).box(f,oe+1.02,g+m*.05,.96,2.02,.06,d).box(f+.36,oe+1.02,g+m*.1,.04,.16,.05,12172480);p(-3.4,-1.7,-1),x(-5.9,-1.7,-1),p(-8.6,-1.7,-1,1.2,1.15,oe+1.95,1),p(-11.2,-1.7,-1),x(-15.2,-1.7,-1,5595226),p(-20.1,-3.4,-1,2.6,1.3);for(let f of[-25,-28.4,-31.8,-35.2])p(f,-1.8,-1);for(let f of[-3,-7,-11,-15])p(f,4.6,1);x(-20.4,4.6,1),p(-24.6,4.6,1);for(let f of[-30.5,-34,-37.5])p(f,9.5,1,1,.9,oe+1.85);n.box(-27.37,oe+1.9,6.6,.05,.9,.45,12174536),r.kvader(-2.4,-.42,oe,oe+1.2,-1.77,-1.68);for(let f of[-10,-12.9]){n.box(f,oe+.46,-2.1,1.7,.05,.42,3092787).box(f,oe+.78,-1.86,1.7,.36,.05,3092787);for(let g of[-.7,.7])n.box(f+g,oe+.23,-2.08,.06,.46,.4,2303270)}n.box(2.9,oe+.46,-.78,1.7,.05,.42,3092787).box(2.9,oe+.78,-.5,1.7,.36,.05,3092787);for(let f of[-.7,.7])n.box(2.9+f,oe+.23,-.74,.06,.46,.4,2303270);{let f=new Gt(new an(3.4,.5),t(s,{h:150}));f.position.set(-4.75,cn-.32,-4.375),f.rotation.y=Math.PI,e.add(f)}for(let f of[1.4,-4.7,-10.8])o.push([f,cn-.09,-2.9,1.2,.18]);o.push([5,oe+2.63,.6,.25,.25]);{n.box(-29,.38+1.1,-18.2-.75,6,2.1,.06,3875874).box(-29,.38+2.24,-18.2,6.3,.08,1.8,5909030).box(-29,.38+.45,-18.2-.5,5.4,.06,.38,7162412);for(let v of[-3,3])n.box(-29+v,.38+1.1,-18.2,.06,2.1,1.5,3875874);for(let v of[-3,0,3])n.rod([-29+v,.38,-18.2+.72],[-29+v,.38+2.2,-18.2+.72],.035,ga)}return{G:e,b:n,o:i,t:r,svetla:o}}var Ff={nazov:"Liptovsk\xE9 Vlachy",p:[194747001,490877774],os:[17.3,-3.5],podlazia:1,zem:.28,casti:[[-17.6,4.7,-4.4,4.6],[-22.6,-17.6,-3.4,4.6],[-37.2,-22.6,-1.8,4.6],[-40.2,-27.4,3.3,9.5]],obrys:[[4.7,-4.4],[4.7,4.6],[-27.4,4.6],[-27.4,9.5],[-40.2,9.5],[-40.2,3.3],[-37.2,3.3],[-37.2,-1.8],[-22.6,-1.8],[-22.6,-3.4],[-17.6,-3.4],[-17.6,-4.4]],plocha:[-42,26,-4.9,11.5],postav:ev};var hh={"Liptovsk\xE9 Vlachy":Ff};var sr=(s,t,e)=>{let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++)s[i][1]>e!=s[r][1]>e&&t<(s[r][0]-s[i][0])*(e-s[i][1])/(s[r][1]-s[i][1])+s[i][0]&&(n=!n);return n},or=(s,t,e)=>{if(!s.ob)return Math.hypot(s.c[0]-t,s.c[1]-e)-s.r;let[n,i,r,o,a,l,c,h]=s.ob,u=t-n,p=e-i,x=u*r+p*o,f=p*r-u*o;return Math.hypot(Math.max(a-x,0,x-l),Math.max(c-f,0,f-h))},vn=200,nv=new X(0,1,0);function uh(s,t,e){return s.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; float qH(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float qN(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(qH(i),qH(i+vec3(1,0,0)),f.x),mix(qH(i+vec3(0,1,0)),qH(i+vec3(1,1,0)),f.x),f.y),mix(mix(qH(i+vec3(0,0,1)),qH(i+vec3(1,0,1)),f.x),mix(qH(i+vec3(0,1,1)),qH(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 qp=mod(vQ,vec3(2000.0)); diffuseColor.rgb*=${(1-e).toFixed(2)}+${(2*e).toFixed(2)}*(qN(qp*${t.toFixed(1)})*0.55+qN(qp*${(t*5.3).toFixed(1)})*0.45);`)},s}function iv(){let s=Je(5),t=512,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d");n.fillStyle="#3d3935",n.fillRect(0,0,t,t);for(let r=0;r<5200;r++){let o=s()*t,a=s()*t,l=4+s()*6,c=5+(s()*3|0),h=s()*6.28,u=92+s()*88,p=s()*16,x=[];for(let f=0;f<c;f++){let g=h+f/c*6.28,m=l*(.7+s()*.45);x.push([Math.cos(g)*m,Math.sin(g)*m*.85])}for(let f of[0,-t,t])for(let g of[0,-t,t]){let m=o+f,d=a+g;if(m<-12||m>t+12||d<-12||d>t+12)continue;let v=(y,_,T)=>{n.beginPath(),x.forEach((M,E)=>E?n.lineTo(m+M[0]*T+y,d+M[1]*T+_):n.moveTo(m+M[0]*T+y,d+M[1]*T+_)),n.closePath(),n.fill()};n.fillStyle="rgba(18,16,14,.75)",v(1.6,2,1.08),n.fillStyle=`rgb(${u+p|0},${u+p*.45|0},${u-5|0})`,v(0,0,1),n.fillStyle="rgba(255,250,240,.16)",v(-.8,-1,.6)}}let i=new Oe(e);return i.wrapS=i.wrapT=Xn,i.anisotropy=12,i.colorSpace=Me,i}function rr(s,t={}){let e=t.w||1024,n=t.h||192,i=document.createElement("canvas");i.width=e,i.height=n;let r=i.getContext("2d");r.fillStyle=t.bg||"#12408f",r.fillRect(0,0,e,n),t.frame!==!1&&(r.strokeStyle=t.fg||"#fff",r.lineWidth=n*.035,r.strokeRect(n*.06,n*.06,e-n*.12,n-n*.12)),r.fillStyle=t.fg||"#fff",r.textAlign="center",r.textBaseline="middle";let o=n*.56;do r.font=`700 ${o}px Arial, sans-serif`,o-=3;while(r.measureText(s).width>e*.9);r.fillText(s,e/2,n*.53);let a=new Oe(i);return a.colorSpace=Me,a.anisotropy=8,new gn({map:a,roughness:.5})}var xa=class{constructor(t,e){this.scene=t,this.net=e,this.loaded=new Map,this.range=1700,this.lamps=[],this.m={ballast:new Ae({map:iv()}),top:new gn({color:12172480,metalness:.95,roughness:.28}),side:uh(new gn({color:5978664,metalness:.2,roughness:.85}),1.5,.25),sleeper:uh(new Ae({color:16777215}),2.5,.28),stat:uh(new gn({vertexColors:!0,roughness:.82,metalness:.05}),.9,.13),glow:new Le({vertexColors:!0,fog:!1}),wire:new yi({color:2762790}),mast:new gn({vertexColors:!0,roughness:.6,metalness:.35})},jn(this.m.ballast,"lozko",.62,Ke),jn(this.m.sleeper,"podval",.5,Ke),jn(this.m.stat,"stanica",.92,Ke),this.sleeperG=new pn(2.5,.2,.27),this.sleeperG.translate(0,-.27,0),this.mastG=this.mast(),this.reset()}mast(){let t=new ge,e=9212566,n=7024418;return t.box(.09,3.4,0,.03,8,.24,e).box(-.09,3.4,0,.03,8,.24,e).box(0,3.4,0,.18,8,.03,e).box(0,-.45,0,.7,.5,.7,10131344),t.rod([-.1,6.95,0],[-3.05,6.95,0],.028,e).rod([-.1,5.95,0],[-3.05,6.92,0],.024,e).rod([-1.55,6.42,0],[-2.7,5.78,0],.018,e).rod([-2.7,5.78,0],[-3.1,5.53,0],.014,e),t.rod([-.2,6.95,0],[-.55,6.95,0],.075,n,8).rod([-.2,5.98,0],[-.5,6.08,0],.075,n,8),t.build()}reset(){for(let t of this.loaded.values())this.dispose(t);this.loaded.clear(),this.pieces=new Map,this.platforms=[],this.buildings=[],this.crossings=[],this.lamps=[],this.wait=[],this.navest=new Map,this.predl=new Set,this.plochy=[]}obj(t,e,n,i,r,o,a){let l=this.up?this.up.naj(t,e,n):null;return this.ED&&!l&&this.ED.push({d:t,x:e,z:n,y:i,r,h:o,...a}),!!l}dispose(t){this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry!==this.sleeperG&&e.geometry!==this.mastG&&e.geometry!==this.signG&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose()})}put(t,e,n,i){let r=Math.floor(t/vn)+","+Math.floor(e/vn);this.pieces.has(r)||this.pieces.set(r,{runs:[],plats:[],blds:[],sigs:[],stops:[],decks:[],tubes:[],cross:[],zn:[]}),this.pieces.get(r)[n].push(i);let o=this.loaded.get(r);o&&(this.dispose(o),this.loaded.delete(r))}add(t,e){let n=this.net,i=(o,a,l,c)=>this.put(o,a,l,c),r=t.map(o=>{let a=[];for(let u=0;u<o.n;u++){if(u){let p=o.s[u]-o.s[u-1],x=Math.ceil(p/25),f=[];for(let g=1;g<x;g++)f.push(g/x);for(let g of[...o.br,...o.tu])for(let m of g){let d=(m-o.s[u-1])/p;d>.001&&d<.999&&f.push(d)}f.sort((g,m)=>g-m);for(let g of f)a.push([o.x[u-1]+(o.x[u]-o.x[u-1])*g,o.z[u-1]+(o.z[u]-o.z[u-1])*g,o.s[u-1]+p*g])}a.push([o.x[u],o.z[u],o.s[u]])}let l=(u,p)=>u.some(x=>p>=x[0]-.05&&p<=x[1]+.05);a.forEach((u,p)=>{let x=a[Math.max(0,p-1)],f=a[Math.min(a.length-1,p+1)],g=Math.hypot(f[0]-x[0],f[1]-x[1])||1;u.push((f[0]-x[0])/g,(f[1]-x[1])/g,n.y(o.i,u[2]),l(o.tu,u[2])?2:l(o.br,u[2])?1:0)});for(let[u,p]of[[o.br,"decks"],[o.tu,"tubes"]])for(let x of u)for(let f=x[0],g=Math.max(1,Math.ceil((x[1]-x[0])/180)),m=0;m<g;m++){let d=f+(x[1]-f)*m/g,v=f+(x[1]-f)*(m+1)/g,y=n.at(o.i,(d+v)/2);i(y.x,y.z,p,{e:o.i,a:d,b:v,p0:m===0,p1:m===g-1,L:x[1]-x[0]})}let c=null,h=null;for(let u=1;u<a.length;u++){let p=(a[u][0]+a[u-1][0])/2,x=(a[u][1]+a[u-1][1])/2,f=Math.floor(p/vn)+","+Math.floor(x/vn);f!==h&&(h=f,c={e:o.i,pts:[a[u-1]]},i(p,x,"runs",c)),c.pts.push(a[u])}for(let u of[0,1])if(!n.links.has(o.i*2+u)){let p=n.at(o.i,u?o.len:0),x=u?1:-1;i(p.x,p.z,"stops",{y:n.y(o.i,u?o.len:0),x:p.x,z:p.z,fx:p.tx*x,fz:p.tz*x})}return a});for(let o of e.sg){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l);{let h=this.navest.get(o[0]);h||this.navest.set(o[0],h=[]),h.push({s:l,dir:o[2],kind:o[3],dwarf:o[4],ref:o[5],x:c.x,z:c.z,y:n.y(o[0],l),fx:c.tx*o[2],fz:c.tz*o[2]})}i(c.x,c.z,"sigs",{y:n.y(o[0],l),x:c.x,z:c.z,fx:c.tx*o[2],fz:c.tz*o[2],kind:o[3],dwarf:o[4],ref:o[5]})}for(let o of e.x){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l),h={e:o[0],s:l,x:c.x,z:c.z,y:n.y(o[0],l),u:[o[2],o[3]],w:o[4],track:o[5],bar:o[6]};this.crossings.push(h),i(c.x,c.z,"cross",h)}for(let[o,a,l,c,h]of e.zn||[]){let u=n.zc(o,a/1e5*n.edges[o].c[n.edges[o].n-1]),p=n.at(o,u);i(p.x,p.z,"zn",{t:c,v:h,x:p.x,z:p.z,y:n.y(o,u),fx:p.tx*l,fz:p.tz*l})}for(let[o,a,l]of e.km||[]){let c=n.edges[o];for(let h=l>0?(100-a%100)%100:a%100;h<c.c[c.n-1];h+=100){let u=Math.round((a+l*h)/100)*100,p=n.zc(o,h),x=n.at(o,p);u>=0&&i(x.x,x.z,"zn",{t:"km",v:u,x:x.x,z:x.z,y:n.y(o,p),fx:x.tx,fz:x.tz})}}for(let o of e.pl)this.wait.push(["p",o]);for(let o of e.b)hh[n.stations[o.s].name]||this.wait.push(["b",o]);return this.predlohy(),this.wait=this.wait.filter(([o,a])=>{let l=n.pts(a.p),c=n.yNear(l[0][0],l[0][1],o==="p"?20:90);if(c===null)return!0;if(o==="p"){let h=[];for(let p=0;p<l.length;p+=2)h.push([...l[p],...l[p+1],n.yNear((l[p][0]+l[p+1][0])/2,(l[p][1]+l[p+1][1])/2,20)??c]);let u={st:a.s,rows:h,n:a.n,k:a.k};this.platforms.push(u);for(let p=1;p<h.length;p++){let x=h[p-1],f=h[p];p%6===2&&this.lamps.push([(x[0]+x[2])/2,(x[1]+x[3])/2,x[4]]),i((x[0]+f[2])/2,(x[1]+f[3])/2,"plats",{p:u,i:p})}}else{let h=l.reduce((p,x)=>[p[0]+x[0]/l.length,p[1]+x[1]/l.length],[0,0]),u={st:a.s,l:a.l,pts:l,c:h,r:Math.max(...l.map(p=>Math.hypot(p[0]-h[0],p[1]-h[1]))),y:n.yNear(h[0],h[1],90)??c};u.nad=this.podBudovou(l),this.buildings.push(u),i(h[0],h[1],"blds",u)}return!1}),r}predlohy(){let t=this.net;for(let e of Object.values(hh)){if(this.predl.has(e))continue;let n=t.stations.findIndex(g=>g.name===e.nazov);if(n<0||!t.stations[n].on.length)continue;let i=t.X(e.p[0]),r=t.Z(e.p[1]),o=t.yNear(i,r,40);if(o===null)continue;this.predl.add(e);let a=Math.hypot(...e.os),l=e.os[0]/a,c=e.os[1]/a,h=(g,m)=>[i+g*l-m*c,r+g*c+m*l],u=e.obrys.map(g=>h(...g)),p=([g,m,d,v])=>h((g+m)/2,(d+v)/2),x=g=>[i,r,l,c,...g];for(let g of e.casti){let[m,d,v,y]=g;this.buildings.push({st:n,l:e.podlazia,pts:[[m,v],[d,v],[d,y],[m,y]].map(_=>h(..._)),c:p(g),r:Math.hypot(d-m,y-v)/2,y:o,ob:x(g)})}this.plochy.push({c:p(e.plocha),r:Math.hypot(e.plocha[1]-e.plocha[0],e.plocha[3]-e.plocha[2])/2,y:o+e.zem,ob:x(e.plocha)});let f=p(e.casti[0]);this.put(f[0],f[1],"blds",{st:n,l:e.podlazia,pts:u,c:f,r:Math.max(...u.map(g=>Math.hypot(g[0]-f[0],g[1]-f[1]))),y:o,m:e,x:i,z:r,ux:l,uz:c})}}predloha(t,e,n,i,r){let o=Df(),{G:a,b:l,o:c,t:h,svetla:u}=n.m.postav(this.net.stations[n.st].name,rr);for(let[p,x]of[[l,this.m.stat],[c,o.omietka],[h,o.tehla]]){let f=new Gt(p.build(),x);f.castShadow=f.receiveShadow=!0,a.add(f)}a.position.set(n.x-i,0,n.z-r),a.rotation.y=Math.atan2(-n.uz,n.ux),e.add(a);for(let[p,x,f,g,m]of u)t.box(n.x-i+p*n.ux-f*n.uz,x,n.z-r+p*n.uz+f*n.ux,g,.05,m,16772548,a.rotation.y)}podBudovou(t,e){let n=t.map(u=>u[0]),i=t.map(u=>u[1]),r=this.net,o=r.cell,a=Math.min(...n),l=Math.max(...n),c=Math.min(...i),h=Math.max(...i);for(let u=Math.floor(a/o);u<=Math.floor(l/o);u++)for(let p=Math.floor(c/o);p<=Math.floor(h/o);p++)for(let[x,,f,g,m,d]of r.grid.get(u+","+p)||[]){let v=Math.ceil(Math.hypot(m-f,d-g)/3)||1;for(let y=0;y<=v;y++)if(sr(t,f+(m-f)*y/v,g+(d-g)*y/v)){let _=r.edges[x];if(_.tu.length){let T=1e9,M=0;for(let E=0;E<_.n;E++){let w=Math.hypot(_.x[E]-f,_.z[E]-g);w<T&&(T=w,M=_.s[E])}if(_.tu.some(E=>M>=E[0]-5&&M<=E[1]+5))continue}if(!e||_.main||!sr(t,_.x[0],_.z[0])&&!sr(t,_.x[_.n-1],_.z[_.n-1]))return!0}}return!1}blocked(t,e,n){let i=this.platforms.filter(o=>o.rows.some(a=>Math.hypot(a[0]-t,a[1]-e)<n+12)),r=this.buildings.filter(o=>Math.hypot(o.c[0]-t,o.c[1]-e)<o.r+n+10);return!i.length&&!r.length?null:(o,a,l=.4)=>{for(let c of r)if(or(c,o,a)<l)return!0;for(let c of i)for(let h=1;h<c.rows.length;h++){let u=c.rows[h-1],p=c.rows[h],x=(u[0]+u[2])/2,f=(u[1]+u[3])/2,g=(p[0]+p[2])/2,m=(p[1]+p[3])/2,d=g-x,v=m-f,y=d*d+v*v,_=Math.max(0,Math.min(1,((o-x)*d+(a-f)*v)/y));if(Math.hypot(x+d*_-o,f+v*_-a)<Math.hypot(u[0]-u[2],u[1]-u[3])/2+l)return!0}return!1}}sweep(t,e,n,i,r){let o=[],a=[],l=[],c=[];for(let u of t)for(let[p,x,f,g]of e){let m=Math.hypot(f-p,g-x),d=-(g-x)/m,v=(f-p)/m,y=o.length/3;u.pts.forEach((_,T)=>{let M=-_[4],E=_[3];for(let[w,S]of[[p,x],[f,g]])o.push(_[0]-n+M*w,S+_[5],_[1]-i+E*w),a.push(M*d,v,E*d),r&&l.push((_[0]-n+M*w)/2.5,(_[1]-i+E*w)/2.5);if(T){let w=y+T*2;c.push(w-2,w-1,w,w-1,w+1,w)}})}let h=new se;return h.setAttribute("position",new Et(o,3)),h.setAttribute("normal",new Et(a,3)),r&&h.setAttribute("uv",new Et(l,2)),h.setIndex(c),h}build(t){let e={},n=f=>{let g=this.vrstvy?f:"vse";return e[g]||(e[g]={b:new ge,glow:new ge,glowN:new ge,T:new da,LA:[],v:f})},i=this.pieces.get(t),[r,o]=t.split(",").map(Number),a=r*vn,l=o*vn,c=new Ie;c.position.set(a,0,l);let h=(f,g,m,d=!0)=>{let v=new Gt(f,g);return v.castShadow=m,v.receiveShadow=d,c.add(v),v},u=(f,g)=>{let m=n(f),d=c.children.length;if(this.T=m.T,this.LA=m.LA,g(m.b,m.glow,m.glowN),this.vrstvy)for(let v=d;v<c.children.length;v++)c.children[v].traverse(y=>y.layers.set(Tn[f]))};this.ED=this.vrstvy?c.userData.ed=[]:null,i.runs.length&&u("kolaje",()=>{h(this.sweep(i.runs,[[-3.1,xn-.05,-1.95,-.2],[-1.95,-.2,1.95,-.2],[1.95,-.2,3.1,xn-.05]],a,l,!0),this.m.ballast,!1);let f=.7535,g=[],m=[];for(let S of[-f,f])g.push([S-.036,0,S+.036,0]),m.push([S-.036,-.045,S-.036,0],[S-.012,-.15,S-.012,-.045],[S-.072,-.17,S-.012,-.145],[S+.036,0,S+.036,-.045],[S+.012,-.045,S+.012,-.15],[S+.012,-.145,S+.072,-.17]);h(this.sweep(i.runs,g,a,l),this.m.top,!1),h(this.sweep(i.runs,m,a,l),this.m.side,!1);let d=[],v=new ke,y=new te,_=new X(1,1,1),T=new X;for(let S of i.runs){let b=this.net.edges[S.e];for(let C=1;C<S.pts.length;C++){let U=S.pts[C-1],I=S.pts[C],R=I[2]-U[2],F=Math.atan2(I[0]-U[0],I[1]-U[1]);for(let P=Math.ceil(U[2]/.61)*.61;P<I[2];P+=.61){let L=(P-U[2])/R;d.push([U[0]+(I[0]-U[0])*L-a,U[5]+(I[5]-U[5])*L-.002*(S.e%6),U[1]+(I[1]-U[1])*L-l,F,b.main,Math.atan2(U[5]-I[5],R)])}}}let M=new wn(this.sleeperG,this.m.sleeper,d.length),E=new zt(9276035),w=new Ye(0,0,0,"YXZ");d.forEach((S,b)=>{v.setFromEuler(w.set(S[5],S[3],0)),y.compose(T.set(S[0],S[1],S[2]),v,_),M.setMatrixAt(b,y),M.setColorAt(b,E)}),M.receiveShadow=!0,M.computeBoundingSphere(),c.add(M),c.userData.sleepers=M}),i.runs.length&&u("trakcia",()=>this.catenary(i.runs,c,a,l));let p=this.SL||[];this.SL=null,u("kolaje",f=>{for(let g of i.decks)this.deck(f,g,a,l);for(let g of i.tubes)this.tube(c,g,a,l);for(let g of i.cross)this.crossing(f,g,a,l)}),u("stanice",(f,g,m)=>{for(let d of i.plats)this.platform(f,m,c,d,a,l)});let x=(f,g,m)=>u(f,(d,v,y)=>{let _=[d,v,y].map(M=>M.p.length),T=c.children.length;m(d,v,y),[d,v,y].forEach((M,E)=>{for(let w=_[E]+1;w<M.p.length;w+=3)M.p[w]+=g});for(let M=T;M<c.children.length;M++)c.children[M].position.y+=g});for(let f of i.blds)this.obj("stanica",f.c[0],f.c[1],f.y+(f.nad?7.3:-1),f.r,f.l*3.5+2,{pts:f.pts,st:f.st})||x("stanice",f.y,(g,m,d)=>this.building(g,d,c,f,a,l));for(let f of i.sigs)this.obj("navestidlo",f.x-f.fz*2.36,f.z+f.fx*2.36,f.y,.7,f.dwarf?1:5.6,{kind:f.kind,ref:f.ref}),x("navestidla",f.y,(g,m)=>this.signal(g,m,f,a,l));for(let f of i.stops)this.obj("zarazadlo",f.x,f.z,f.y-.5,1.6,2);for(let[f,g]of[[i.decks,"most"],[i.tubes,"tunel"]])for(let m of f){let d=this.net.at(m.e,(m.a+m.b)/2);this.obj(g,d.x,d.z,this.net.y(m.e,(m.a+m.b)/2)-1.8,2.6,g==="most"?1.6:8,{dl:m.L})}for(let f of i.stops)x("kolaje",f.y,g=>this.buffer(g,f,a,l));u("trakcia",(f,g,m)=>{for(let[d,v,y,_,T,M,E]of p)f.rod([d,v+M-.35,y],[d+_*E,v+M,y+T*E],.035,7041654,5).box(d+_*E,v+M,y+T*E,.7,.1,.28,3817540,Math.atan2(-T,_)),m.box(d+_*E,v+M-.07,y+T*E,.55,.04,.2,16769710,Math.atan2(-T,_))}),u("navestidla",f=>{for(let g of i.zn)If(f,this.T,g,this,a,l)}),c.userData.lamps=[];for(let f of Object.values(e))u(f.v,()=>{if(f.LA.length&&c.add(ra(f.LA.map(g=>[g[0],g[1],g[2],g[4]||[0,0,0,0].fill(g[3]-.14)]))),f.T.empty||h(f.T.build(),Pf(),!1),f.b.empty||h(f.b.build(),this.m.stat,!0),f.glow.empty||h(f.glow.build(),this.m.glow,!1,!1),!f.glowN.empty){let g=h(f.glowN.build(),this.m.glow,!1,!1);g.visible=this.night>.4,c.userData.lamps.push(g)}});return this.ED=null,c}lampaStoziar(t,e,n,i,r,o,a){let l=be(Math.round(t),Math.round(e))%100,c=1e9,h=1;for(let m of this.net.stations){let d=Math.hypot(m.x-t,m.z-e);d<c&&(c=d,h=m.halt)}let u=this.crossings.some(m=>Math.hypot(m.x-t,m.z-e)<45);if(l>=(c<(h?130:700)?62:u?80:7))return;let p=7.4,x=1.5,f=t-o,g=e-a;(this.SL||(this.SL=[])).push([f,n,g,i,r,p,x]),this.LA.push([f+i*x,n+p-.12,g+r*x,n-.17])}catenary(t,e,n,i){let r=[],o=[],a=this.net,l=54;for(let c of t){let h=a.edges[c.e];if(!h.el)continue;let u=h.c[h.n-1],p=Math.max(1,Math.round(u/l)),x=u/p,f=h.len/p,g=y=>a.zc(c.e,y*x),m=c.pts[0][2],d=c.pts[c.pts.length-1][2],v=y=>{let _=a.at(c.e,g(y)),T=y===0||y===p?0:y%2?.2:-.2;return{x:_.x,z:_.z,rx:-_.tz,rz:_.tx,zz:T,y:a.y(c.e,g(y))}};for(let y=0;y<p;y++){let _=g(y+.5);if(_<m||_>=d)continue;let T=v(y),M=v(y+1),E=(C,U)=>{let I=g(y+C),R=a.at(c.e,I),F=T.zz+(M.zz-T.zz)*C;return[R.x-R.tz*F-n,U+a.y(c.e,I),R.z+R.tx*F-i]},w=8,S=E(0,5.52),b=E(0,6.95);for(let C=1;C<=w;C++){let U=C/w,I=E(U,5.52),R=6.95-1*4*U*(1-U),F=E(U,f<25?6.95:R);o.push(...S,...I,...b,...F),C<w&&f>=25&&o.push(...I,...F),S=I,b=F}if(y>0||f>40)for(let C of c.e%2?[1,-1]:[-1,1]){let U=T.x+T.rx*3.15*C,I=T.z+T.rz*3.15*C;if(h.tu.some(F=>g(y)>F[0]-1&&g(y)<F[1]+1)||a.near(U,I,6)<2.45)continue;let R=this.blocked(U,I,4);if(!(R&&R(U,I,-.3))){if(this.obj("stoziar",U,I,T.y-.6,.7,8.2))break;r.push([U-n,I-i,Math.atan2(-T.rz*C,T.rx*C),T.y]),this.lampaStoziar(U,I,T.y,-T.rx*C,-T.rz*C,n,i);break}}}}if(o.length){let c=new se;c.setAttribute("position",new Et(o,3));let h=new Bi(c,this.m.wire);e.add(h),e.userData.wire=h}if(r.length){let c=new wn(this.mastG,this.m.mast,r.length),h=new te,u=new ke;r.forEach((p,x)=>{u.setFromAxisAngle(nv,p[2]),h.compose(new X(p[0],p[3],p[1]),u,new X(1,1,1)),c.setMatrixAt(x,h)}),c.castShadow=c.receiveShadow=!0,c.computeBoundingSphere(),e.add(c)}}tube(t,e,n,i){let r=this.net,o=e.b-e.a,a=Math.max(1,Math.ceil(o/12)),l=[],c=r.at(e.e,(e.a+e.b)/2),h=d=>r.near(c.x-c.tz*d*4.4,c.z+c.tx*d*4.4,3,e.e)<2.4,u=[[0,6.7],[1.4,6.5],[2.5,5.8],[3.1,4.4],[3.3,2.2],[3.3,-.62]],p=[[0,6.7],[2.5,6.7]],x=new ge,f=[...h(-1)?p:u].reverse().map(([d,v])=>[-d,v]).concat((h(1)?p:u).slice(1));for(let d=0;d<=a;d++){let v=e.a+o*d/a,y=r.at(e.e,v);l.push({x:y.x-n,z:y.z-i,y:r.y(e.e,v),rx:-y.tz,rz:y.tx,tx:y.tx,tz:y.tz})}let g=(d,v,y,_=0)=>[d.x+d.rx*v+d.tx*_,d.y+y,d.z+d.rz*v+d.tz*_];for(let d=1;d<=a;d++){let v=l[d-1],y=l[d];for(let _=1;_<f.length;_++)x.quad(g(v,...f[_-1]),g(v,...f[_]),g(y,...f[_]),g(y,...f[_-1]),d%2?2828583:3157547);x.quad(g(v,-3.3,-.62),g(y,-3.3,-.62),g(y,3.3,-.62),g(v,3.3,-.62),2499359)}for(let[d,v,y]of[[l[0],e.p0,-.4],[l[a],e.p1,.4]])if(v)for(let _=1;_<f.length;_++){let T=b=>{let C=b[1]>5?1.9:1.2;return[b[0]*(1+1.3/Math.max(3.3,Math.abs(b[0])+.01)*(Math.abs(b[0])>1?1:.4)),b[1]>0?b[1]+(b[1]>4?C:0):b[1]-1]},M=f[_-1],E=f[_],w=T(M),S=T(E);x.quad(g(d,...M,y),g(d,...E,y),g(d,...S,y),g(d,...w,y),10130308),x.quad(g(d,...w,y),g(d,...S,y),g(d,...S,-y*3),g(d,...w,-y*3),9077880),x.quad(g(d,...M,y),g(d,...E,y),g(d,...E,0),g(d,...M,0),6972762)}let m=new Gt(x.build(),this.m.tube||(this.m.tube=new Ae({vertexColors:!0,side:Ne})));m.castShadow=!0,t.add(m)}deck(t,e,n,i){let r=e.b-e.a,o=Math.max(1,Math.ceil(r/8)),a=this.net,l=2.5,c=[];for(let f=0;f<=o;f++){let g=e.a+r*f/o,m=a.at(e.e,g);c.push({x:m.x-n,z:m.z-i,y:a.y(e.e,g),rx:-m.tz,rz:m.tx})}let h=(f,g,m)=>[f.x+f.rx*g,f.y+m,f.z+f.rz*g],u=9407362,p=5925468,x=r>14?-1.75:-1.25;for(let f=1;f<=o;f++){let g=c[f-1],m=c[f];t.quad(h(g,-l,-.5),h(g,l,-.5),h(m,l,-.5),h(m,-l,-.5),u),t.quad(h(g,l,x),h(g,-l,x),h(m,-l,x),h(m,l,x),u),t.quad(h(g,-l,x),h(g,-l,-.1),h(m,-l,-.1),h(m,-l,x),u),t.quad(h(g,l,-.1),h(g,l,x),h(m,l,x),h(m,l,-.1),u);for(let d of[-l,l])if(!(a.near(g.x+n+g.rx*d*1.7,g.z+i+g.rz*d*1.7,4,e.e)<2.6)){t.rod(h(g,d,-.1),h(g,d,1),.03,p,5);for(let y of[.5,1])t.rod(h(g,d,y),h(m,d,y),.024,p,5)}}for(let[f,g]of[[c[0],e.p0],[c[o],e.p1]])g&&t.box(f.x,f.y-3.4,f.z,5.4,5.6,1.2,10130826,Math.atan2(-f.rz,f.rx));if(r>34){let f=Math.round(r/24);for(let g=1;g<f;g++){let m=c[Math.round(o*g/f)];t.box(m.x,m.y-11,m.z,3.6,19,1.5,10130826,Math.atan2(-m.rz,m.rx))}}}crossing(t,e,n,i){let r=this.net.at(e.e,e.s),o=e.y,a=r.x-n,l=r.z-i,c=e.u,h=[-c[1],c[0]],u=e.w/2+.4,p=e.track?8023382:5921371,x=(v,y,_)=>[a+c[0]*v+h[0]*y,o+_,l+c[1]*v+h[1]*y],f=Math.max(.45,Math.abs(r.tx*h[0]+r.tz*h[1])),g=1.9/f,m=7.5/f,d=[[-m,-.62],[-g,-.012],[g,-.012],[m,-.62]];for(let v=1;v<4;v++){let[y,_]=d[v-1],[T,M]=d[v];t.quad(x(y,u,_),x(T,u,M),x(T,-u,M),x(y,-u,_),p);for(let E of[-1,1]){let w=[x(y,u*E,_),x(T,u*E,M),x(T,u*E,M-.6),x(y,u*E,_-.6)];E>0&&w.reverse(),t.quad(...w,7235934)}}if(!e.track){for(let v of[-1,1]){let[y,,_]=x(-v*(5.2/f),(u+.9)*v,0),T=Math.atan2(c[0]*v,c[1]*v);if(!(this.net.near(y+n,_+i,4)<2.6)){t.rod([y,o-.7,_],[y,o+2.4,_],.05,14211282);for(let M of[.6,-.6])t.geo(new pn(1.15,.14,.03),15921386,new te().makeRotationFromEuler(new Ye(0,T,M,"YXZ")).setPosition(y,o+2.35,_));e.sk=f}}e.sk=f}}platform(t,e,n,{p:i,i:r},o,a){let l=R=>[R[2],R[3],R[0],R[1],R[4]],c=l(i.rows[r-1]),h=l(i.rows[r]),u=.38+c[4],p=.38+h[4],x=[c[0]-o,c[1]-a],f=[c[2]-o,c[3]-a],g=[h[0]-o,h[1]-a],m=[h[2]-o,h[3]-a],d=(R,F,P)=>[R[0]+(F[0]-R[0])*P,R[1]+(F[1]-R[1])*P],v=(R,F)=>[R[0],F,R[1]],y=Math.hypot(f[0]-x[0],f[1]-x[1]),_=[[0,.16,12104874],[.16,.3,15329247],[.3,y-.3,7828590],[y-.3,y-.16,15329247],[y-.16,y,12104874]];for(let[R,F,P]of _)F>R&&t.quad(v(d(x,f,R/y),u),v(d(g,m,R/y),p),v(d(g,m,F/y),p),v(d(x,f,F/y),u),P);let T=xn-.1+Math.min(c[4],h[4]),M=10262413;t.quad(v(x,T),v(g,T),v(g,p),v(x,u),M),t.quad(v(f,u),v(m,p),v(m,T),v(f,T),M),r===1&&t.quad(v(x,u),v(f,u),v(f,T),v(x,T),M),r===i.rows.length-1&&t.quad(v(m,p),v(g,p),v(g,T),v(m,T),M);let E=(x[0]+f[0])/2,w=(x[1]+f[1])/2,S=(f[0]-x[0])/y,b=(f[1]-x[1])/y,C=Math.atan2(-b,S),U=i.rows.length,I=(R,F,P,L)=>!this.obj(R,E+o,w+a,u-.1,F,P,{st:i.st,...L});if(Lf(t,this.T,i,r,{je:I,net:this.net,mx:E,mz:w,Y:u,W:y,a:[S,b],L:Math.hypot(g[0]-x[0],g[1]-x[1]),vol:this.net.near(c[0],c[1],4)<2.2?this.net.near(c[2],c[3],4)<2.2?0:1:-1}),r%3===2&&I("lampast",.5,5)){let R=[E,w],F=(L,A,k)=>[R[0]+S*L-b*A,k,R[1]+b*L+S*A],P=y/2-.05;this.LA.push([E,5.1+c[4],w,0,[F(-P,-10,u+.03),F(P,-10,u+.03),F(P,10,u+.03),F(-P,10,u+.03)]],[E,5.1+c[4],w,c[4]-.17]),t.rod([E,u,w],[E,5.2+c[4],w],.055,5002072).box(E,5.22+c[4],w,Math.min(1.9,y),.07,.12,5002072,C);for(let L of[-1,1])e.box(E+S*L*.7,5.17+c[4],w+b*L*.7,.42,.04,.2,16773320,C)}if(r%6===4&&y>1.6&&I("lavicka",.95,.8)){t.box(E,u+.45,w,.42,.05,1.7,9067052,C);for(let R of[-.65,.65])t.box(E-b*R,u+.22,w+S*R,.36,.44,.06,3817283,C)}if((r===Math.max(1,Math.floor(U*.2))||r===Math.floor(U*.75))&&I("tabula",1.6,3)){let R=this.net.stations[i.st].name,F=(this.signM||(this.signM={}))[R]||(this.signM[R]=rr(R)),P=3.1,L=-b,A=S;for(let k of[-1.3,1.3])t.rod([E+L*k,u,w+A*k],[E+L*k,2.95+c[4],w+A*k],.04,5002072);for(let k of[0,Math.PI]){let G=new Gt(this.signG||(this.signG=new an(3.1,.58)),F);G.position.set(E+(k?-S:S)*.045,2.6+c[4],w+(k?-b:b)*.045),G.rotation.y=Math.atan2(S,b)+k,n.add(G)}t.box(E,2.6+c[4],w,.07,.62,P+.06,864108,C)}}nadTratou(t,e,n,i,r,o){let a=i.pts.map(w=>[w[0]-r,w[1]-o]);a.length>3&&Math.hypot(a[0][0]-a[a.length-1][0],a[0][1]-a[a.length-1][1])<.1&&a.pop();let l=0;a.forEach((w,S)=>{let b=a[(S+1)%a.length];l+=w[0]*b[1]-b[0]*w[1]}),l<0&&(a=a.reverse());let c=Math.max(1,i.l-1),h=7.35,u=h+1+c*3.6,p=13617336,x=5593434,f=9408394,g=a.map(w=>new ie(w[0],w[1])),m=0,d=null;for(let[w,S,b]of os.triangulateShape(g,[])){let C=(R,F)=>[a[R][0],F,a[R][1]],U=(a[S][0]-a[w][0])*(a[b][1]-a[w][1])-(a[b][0]-a[w][0])*(a[S][1]-a[w][1]),I=U>0?[w,S,b]:[w,b,S];t.tri(C(I[0],h),C(I[1],h),C(I[2],h),f),t.tri(C(I[0],u),C(I[2],u),C(I[1],u),8224898)}a.forEach((w,S)=>{let b=a[(S+1)%a.length],C=Math.hypot(b[0]-w[0],b[1]-w[1]);if(C<.2)return;let U=(b[0]-w[0])/C,I=(b[1]-w[1])/C,R=I,F=-U,P=Math.atan2(-I,U),L=(A,k,G)=>[w[0]+U*A+R*G,k,w[1]+I*A+F*G];t.quad(L(C,h,0),L(0,h,0),L(0,u+.6,0),L(C,u+.6,0),p),t.box(...L(C/2,h+.35,.1),C+.2,.9,.24,x,P).box(...L(C/2,u+.5,0),C+.3,.3,.4,14999764,P);for(let A=0;A<c;A++){let k=h+2.7+A*3.6,G=Math.max(1,Math.floor(C/2.4));if(C<1.6)break;t.box(...L(C/2,k,.02),C-.5,2.2,.1,15328988,P);for(let W=0;W<G;W++){let K=(W+.5)*C/G;t.box(...L(K,k,.06),C/G-.24,2,.06,2503742,P),be(W*5+A,S*11)%5<3&&e.box(...L(K,k,.08),C/G-.28,1.95,.04,16769188,P)}}C>m&&(m=C,d=[L,C,P,U,I])});let[,,,v,y]=d,_=[0,0];for(let w of a)_[0]+=w[0]/a.length,_[1]+=w[1]/a.length;let T=(w,S)=>this.net.near(w+r,S+o,8);for(let w=-14;w<=14;w++)for(let S=-14;S<=14;S++){let b=null;for(let C of[0,.8,-.8,1.6,-1.6,2.4,-2.4]){let U=_[0]+v*w*9-y*(S*7+C),I=_[1]+y*w*9+v*(S*7+C);if(!sr(a,U,I))continue;let R=T(U,I);R>2.35&&(!b||R>b[2])&&(b=[U,I,R])}b&&(t.box(b[0],h/2-.4,b[1],.55,h+.8,.55,10724252,Math.atan2(-y,v)),e.box(b[0]+v*4.5,h-.06,b[1]+y*4.5,1.3,.08,.22,16773327,Math.atan2(-y,v)))}let M=this.net.stations[i.st].name,E=rr(M,{bg:"#0d2f6c",fg:"#ffffff",w:1024,h:100,frame:!1});for(let[w,S]of a.entries()){let b=a[(w+1)%a.length],C=Math.hypot(b[0]-S[0],b[1]-S[1]);if(C<14)continue;let U=(b[1]-S[1])/C,I=-(b[0]-S[0])/C,R=Math.min(12,C*.6),F=new Gt(new an(R,R*.1),E);F.position.set((S[0]+b[0])/2+U*.26,h+.4,(S[1]+b[1])/2+I*.26),F.scale.y=.75,F.rotation.y=Math.atan2(U,I),n.add(F)}}building(t,e,n,i,r,o){if(i.m)return this.predloha(e,n,i,r,o);if(i.nad)return this.nadTratou(t,e,n,i,r,o);let a=i.pts.map(W=>[W[0]-r,W[1]-o]),l=0;a.forEach((W,K)=>{let tt=a[(K+1)%a.length];l+=W[0]*tt[1]-tt[0]*W[1]}),l<0&&(a=a.reverse());let c=Math.max(1,i.l),h=c*3.5+.5,u=xn-.1,p=14204806,x=9275002,f=0,g=1,m=0;a.forEach((W,K)=>{let tt=a[(K+1)%a.length],B=Math.hypot(tt[0]-W[0],tt[1]-W[1]),Q=(tt[0]-W[0])/B,Y=(tt[1]-W[1])/B,j=Y,lt=-Q,dt=Math.atan2(-Y,Q);B>f&&(f=B,g=Q,m=Y);let pt=(Pt,qt,q)=>[W[0]+Q*Pt+j*q,qt,W[1]+Y*Pt+lt*q];t.quad(pt(B,.5,0),pt(0,.5,0),pt(0,h,0),pt(B,h,0),p),t.quad(pt(B,u,.08),pt(0,u,.08),pt(0,.5,.08),pt(B,.5,.08),x),t.quad(pt(B,.5,.08),pt(0,.5,.08),pt(0,.5,0),pt(B,.5,0),x),t.box(...pt(B/2,h-.12,.08),B+.16,.24,.16,15722191,dt);let yt=Math.floor(B/2.9);for(let Pt=0;Pt<c;Pt++)for(let qt=0;qt<yt;qt++){let q=(qt+.5)*B/yt,he=2+Pt*3.5,Ot=Pt===0&&yt>2&&qt===yt>>1,Wt=Ot?2.5:1.65,kt=Ot?1.15:he;t.box(...pt(q,kt,.03),1.32,Wt+.22,.1,Ot?5913122:15854816,dt);let de=!Ot&&be(qt*7+Pt,K*13)%3===0;t.box(...pt(q,kt+(Ot?.35:0),.07),Ot?.8:1.08,Ot?Wt*.55:Wt,.06,2042419,dt),Ot||t.box(...pt(q,kt,.1),.06,Wt,.05,15854816,dt),de&&e.box(...pt(q,kt,.085),1.06,Wt-.03,.04,16766346,dt)}});let d=1e9,v=-1e9,y=1e9,_=-1e9;for(let W of a){let K=W[0]*g+W[1]*m,tt=-W[0]*m+W[1]*g;d=Math.min(d,K),v=Math.max(v,K),y=Math.min(y,tt),_=Math.max(_,tt)}let T=.6;d-=T,v+=T,y-=T,_+=T;let M=(_-y)/2,E=M*.62,w=Math.min((v-d)/2-.1,M),S=(W,K,tt)=>[W*g-K*m,tt,W*m+K*g],b=(y+_)/2,C=h-.02,U=8141608,I=S(d+w,b,C+E),R=S(v-w,b,C+E),F=S(d,y,C),P=S(v,y,C),L=S(v,_,C),A=S(d,_,C);if(M>11){for(let[W,K,tt]of os.triangulateShape(a.map(B=>new ie(B[0],B[1])),[])){let B=(a[K][0]-a[W][0])*(a[tt][1]-a[W][1])-(a[tt][0]-a[W][0])*(a[K][1]-a[W][1]),Q=Y=>[a[Y][0],h,a[Y][1]];t.tri(Q(W),B>0?Q(tt):Q(K),B>0?Q(K):Q(tt),8224898)}a.forEach((W,K)=>{let tt=a[(K+1)%a.length],B=Math.hypot(tt[0]-W[0],tt[1]-W[1]);B>.2&&t.box((W[0]+tt[0])/2,h+.3,(W[1]+tt[1])/2,B+.3,.7,.35,14998726,Math.atan2(W[1]-tt[1],tt[0]-W[0]))})}else t.quad(P,F,I,R,U),t.quad(A,L,R,I,U),t.tri(F,A,I,U),t.tri(L,P,R,U),t.quad(F,P,L,A,12168076);M<=11&&t.box(...S((d+v)/2+1.5,b+.8,C+E),.7,1.7,.7,9062968,Math.atan2(-m,g));let k=this.net.stations[i.st].name,G=rr(k,{bg:"#f4efe2",fg:"#1b1b1b"});for(let[W,K]of[[y+T,0],[_-T,Math.PI]]){let tt=new Gt(new an(Math.min(6,f*.6),Math.min(6,f*.6)*.1875),G),B=S((d+v)/2,W+(K?.2:-.2),c>1?3.75:h-.65);tt.position.set(...B),tt.rotation.y=Math.atan2(-m,g)+(K?0:Math.PI),n.add(tt)}}signal(t,e,n,i,r){let o=-n.fz,a=n.fx,l=Math.atan2(-n.fx,-n.fz),c=n.x-i+o*2.36,h=n.z-r+a*2.36,u=2764080,p=(g,m,d=0)=>[c-n.fx*m+o*d,g,h-n.fz*m+a*d];if(n.dwarf||n.kind==="s"){let g=n.dwarf?.1:3.2;t.box(c,g/2-.4,h,.14,g+.6,.14,10133668,l).box(c,g+.25,h,.3,.55,.2,1382170,l),e.box(...p(g+.12,.11),.13,.13,.02,3108095,l);return}t.rod([c,xn,h],[c,4.3,h],.075,15263972,8).box(c,xn+.15,h,.5,.5,.5,10131344);for(let g=0;g<3;g++)t.rod([c,.6+g*1.2,h],[c,1.2+g*1.2,h],.079,n.kind==="m"?12854813:3093559,8);let x=n.kind==="d"?2:4,f=.28*x+.2;t.box(c,4.3+f/2,h,.42,f,.22,1382170,l);for(let g=0;g<x;g++){let m=4.3+f-.24-g*.28;t.box(...p(m+.09,.19),.2,.02,.16,1382170,l),g===1?e.box(...p(m,.12),.15,.15,.02,4063098,l):t.box(...p(m,.115),.15,.15,.02,3159098,l)}}buffer(t,e,n,i){let r=e.x-n,o=e.z-i,a=Math.atan2(-e.fx,-e.fz),l=-e.fz,c=e.fx;for(let h of[-.75,.75])t.box(r+l*h,.45,o+c*h,.16,1.2,.2,3882819,a).rod([r+l*h,.95,o+c*h],[r+l*h+e.fx*1.4,-.1,o+c*h+e.fz*1.4],.06,3882819);t.box(r,1.05,o,2.4,.34,.22,12854813,a);for(let h of[-.6,.6])t.box(r+l*h-e.fx*.01,1.05,o+c*h-e.fz*.01,.4,.345,.225,15921902,a)}setNight(t){this.night=t;for(let e of this.loaded.values())for(let n of e.userData.lamps||[])n.visible=t>.4}update(t,e=1){let n=Math.ceil(this.range/vn),i=Math.floor(t.x/vn),r=Math.floor(t.z/vn),o=[];for(let l=-n;l<=n;l++)for(let c=-n;c<=n;c++){let h=i+l+","+(r+c),u=Math.hypot((i+l+.5)*vn-t.x,(r+c+.5)*vn-t.z);u<this.range&&this.pieces.has(h)&&!this.loaded.has(h)&&o.push([u,h])}let a=new Set;for(let l of this.way||[]){if(l[2]>(this.ah||0))break;let c=Math.floor(l[0]/vn)+","+Math.floor(l[1]/vn);a.has(c)||(a.add(c),this.pieces.has(c)&&!this.loaded.has(c)&&!o.some(h=>h[1]===c)&&o.push([l[2],c]))}o.sort((l,c)=>l[0]-c[0]);for(let[,l]of o.slice(0,e)){let c=this.build(l);this.loaded.set(l,c),this.scene.add(c)}for(let[l,c]of this.loaded){let h=Math.hypot(c.position.x+vn/2-t.x,c.position.z+vn/2-t.z);c.userData.sleepers&&(c.userData.sleepers.visible=h<900),c.userData.wire&&(c.userData.wire.visible=h<1500),h>this.range+250&&!a.has(l)&&(this.dispose(c),this.loaded.delete(l))}return o.length}};var wi={podunaj:{l:[9,11,8,2,9,11,10,3],i:[5],p:.03,m:[8,11,8,15,3],v:[10,10,8,4],o:[15,15,3,2,8]},zahorie:{l:[9,11,6,9,2],i:[5,5,5,5,5,0],p:.72,m:[11,5,9,15],v:[10,8,4],o:[15,15,3,5]},juh:{l:[9,9,11,2,3,9],i:[5,5,14],p:.08,m:[11,15,9,3],v:[10,4,2,8],o:[15,15,3,2]},stred:{l:[9,9,9,2,3,6],i:[0,14,5,7,14,1],p:.32,m:[15,2,3,6],v:[10,4,2],o:[15,3,2,0]},spis:{l:[6,2,3,9],i:[5,12,0,5,7,12,1],p:.78,m:[6,3,5,15],v:[10,4,6],o:[15,3,12,0]},sever:{l:[6,2,3,9,6],i:[0,1,7,14,0,12,5,7],p:.72,m:[6,3,2,0],v:[10,4,6],o:[15,3,6,0]},hory:{l:[6,9,3],i:[0,1,7,0,14,12,7],p:.95,m:[0,6,12],v:[4,4,6],o:[0,12,6]},tatry:{l:[13],i:[13,13,13,12,13],p:1,m:[13],v:[13],o:[13]}};function kf(s,t,e,n=0){let i=e+n*70,r=t+n*.05,o=s-n*.03;return i>1520?wi.tatry:i>950?wi.hory:r<17.35&&o>48.2&&i<270?wi.zahorie:i<175&&(o<48.4&&r<19.3||r>21.3&&i<135)?wi.podunaj:i<340&&(o<48.75||r>20.9)?wi.juh:o>48.84&&r>20.05&&r<20.95&&i>430?wi.spis:o>48.93&&i>400||i>720?wi.sever:i<300?wi.juh:wi.stred}var Of=(s,t)=>s<48.62||t<17.9&&s<48.85||t>21.2&&s<48.95?"juh":"sever";var va=90,ya=14,sv={motorway:"#5a5b5e",trunk:"#5c5d60",primary:"#5e5f61",secondary:"#626263",tertiary:"#666665",minor:"#6d6c69",service:"#787570",track:"#84745a",path:"#93876e"},Vr=12170666,_a=10328462,Bf=8815226,Ma=8358540,rv=11120819,fh=(s,t,e)=>{let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)},dh=new Map;function ov(s){if(dh.has(s))return dh.get(s);let t=Re[s],e=t+2*Hf(s),n=512/e,i=512,r=t>9?18:9,o=document.createElement("canvas");o.width=512,o.height=i;let a=o.getContext("2d"),l=sv[s]||"#6d6c69";if(a.fillStyle=l,a.fillRect(0,0,512,i),t>=6.5){a.fillStyle="#c9c8c0";for(let p of[-1,1])a.fillRect(256+p*(t/2-.35)*n-.1*n,0,.2*n,i);a.fillStyle="#d8d7cf",a.fillRect(256-.08*n,0,.16*n,i*(t>9?6/18:3/9))}let c=a.getImageData(0,0,512,i);for(let p=0;p<c.data.length;p+=4){let x=(Math.random()-.5)*11;for(let f=0;f<3;f++)c.data[p+f]+=x}a.putImageData(c,0,0);let h=new Oe(o);h.wrapT=Xn,h.colorSpace=Me,h.anisotropy=8;let u=jn(new Ae({map:h}),"mostovka",.4,Ke);return u.userData.P=r,dh.set(s,u),u}var Hf=s=>Re[s]>=6.5?.9:Re[s]>=4?.45:.15,ba=class{constructor(t){this.land=t,this.c=new Map}reset(){this.c.clear()}z(t){t=t.filter(f=>f.ok===1);let e=t.map(f=>f.x+"/"+f.y).sort().join(),n=this.c.get(e);if(n)return n;let i=[],r=this.land.t,o=[];for(let f of t)for(let g of f.data.transportation||[])g.t===2&&g.b==="bridge"&&Re[g.c]&&o.push(g);if(o.length)for(let f of t){let g=r.mx(f.x,ya),m=r.mx(f.x+1,ya),d=r.mz(f.y,ya),v=r.mz(f.y+1,ya);for(let y of f.data.transportation||[]){if(y.t!==2||y.b==="tunnel"||!Re[y.c])continue;let _=y.b==="bridge";if(!(!_&&!o.some(T=>y.x1>T.x0-110&&y.x0<T.x1+110&&y.z1>T.z0-110&&y.z0<T.z1+110)))for(let T of y.r){let M=[],E=()=>{M.length>1&&i.push({P:M,c:y.c,m:_}),M=[]};for(let w=2;w<T.length;w+=2){let S=T[w-2],b=T[w-1],C=T[w]-S,U=T[w+1]-b,I=0,R=1;for(let[F,P]of[[-C,S-g],[C,m-S],[-U,b-d],[U,v-b]])if(F===0)P<0&&(I=2);else{let L=P/F;F<0?I=Math.max(I,L):R=Math.min(R,L)}if(I>=R){E();continue}(I>0||!M.length)&&(E(),M.push([S+C*I,b+U*I])),M.push([S+C*R,b+U*R]),R<1&&E()}E()}}}let a=new Map,l=(f,g)=>Math.round(f/2)+","+Math.round(g/2);i.forEach(f=>{f.P=f.P.filter((g,m)=>!m||Math.hypot(g[0]-f.P[m-1][0],g[1]-f.P[m-1][1])>.05)});for(let f of i)if(f.P.length>1)for(let g of[0,1]){let m=g?f.P[f.P.length-1]:f.P[0],d=l(...m);a.has(d)||a.set(d,[]),a.get(d).push([f,g,m])}let c=f=>{let g=[],m=Math.round(f[0]/2),d=Math.round(f[1]/2);for(let v=-1;v<2;v++)for(let y=-1;y<2;y++)for(let _ of a.get(m+v+","+(d+y))||[])Math.hypot(_[2][0]-f[0],_[2][1]-f[1])<1.1&&g.push(_);return g},h=f=>{let g=f[f.length-1],m=f.length-2;for(;m>0&&Math.hypot(g[0]-f[m][0],g[1]-f[m][1])<4;)m--;let d=Math.hypot(g[0]-f[m][0],g[1]-f[m][1])||1;return[(g[0]-f[m][0])/d,(g[1]-f[m][1])/d]},u=(f,g)=>g?[...f.P].reverse():f.P,p=(f,g,m)=>{let[d,v]=h(f),y=null,_=.55;for(let[T,M]of c(f[f.length-1])){if(m.has(T))continue;let E=u(T,M),w=h([...E.slice(0,3)].reverse()),S=-(w[0]*d+w[1]*v)-(T.c===g?0:.2);S>_&&(_=S,y=[T,E])}return y};n=[];let x=new Set;for(let f of i){if(!f.m||x.has(f)||f.P.length<2)continue;x.add(f);let g=f.P;for(let v=0;v<2;v++){for(let y;(y=p(g,f.c,x))&&y[0].m&&y[0].c===f.c;)x.add(y[0]),g=g.concat(y[1].slice(1));g=[...g].reverse()}let m=v=>{let y=new Set(x),_=[v[v.length-1]],T=0,M=v;for(;T<va;){let E=p(M,f.c,y);if(!E)break;if(E[0].m){T/=2;break}y.add(E[0]),M=E[1];for(let w=1;w<M.length&&T<va;w++){let S=M[w-1],b=M[w],C=Math.hypot(b[0]-S[0],b[1]-S[1]);_.push(b),T+=C}}return{P:_,D:Math.min(va,T)}},d=this.novy(g,m([...g].reverse()),m(g),f.c);d&&n.push(d)}for(let f of n){f.pod=[];for(let g of i)if(!(g.m||Re[g.c]<2.5))for(let m=1;m<g.P.length;m++){let d=g.P[m-1],v=g.P[m];if(!(Math.max(d[0],v[0])<f.x0||Math.min(d[0],v[0])>f.x1||Math.max(d[1],v[1])<f.z0||Math.min(d[1],v[1])>f.z1))for(let y=1;y<f.B.length;y++){let _=f.B[y-1],T=f.B[y],M=(v[0]-d[0])*(T[1]-_[1])-(v[1]-d[1])*(T[0]-_[0]);if(Math.abs(M)<1e-6)continue;let E=((_[0]-d[0])*(T[1]-_[1])-(_[1]-d[1])*(T[0]-_[0]))/M,w=((_[0]-d[0])*(v[1]-d[1])-(_[1]-d[1])*(v[0]-d[0]))/M,S=_[2]+(T[2]-_[2])*w;E<0||E>1||w<0||w>1||S<1.5||S>f.L-1.5||f.pod.push({x:d[0]+(v[0]-d[0])*E,z:d[1]+(v[1]-d[1])*E,s:S,w:Re[g.c],P:g.P})}}}return this.c.size>60&&this.c.delete(this.c.keys().next().value),this.c.set(e,n),n}novy(t,e,n,i){let r=(x,f,g,m)=>{let d=[],v=0;for(let y=1;y<x.length;y++){let _=x[y-1],T=x[y],M=Math.hypot(T[0]-_[0],T[1]-_[1]),E=Math.ceil(M/5)||1;for(let w=1;w<=E;w++){let S=v+M*w/E;if(S>m+.01)return d;d.push([_[0]+(T[0]-_[0])*w/E,_[1]+(T[1]-_[1])*w/E,f+g*S])}v+=M}return d},o=[[t[0][0],t[0][1],0],...r(t,0,1,1e9)],a=o[o.length-1][2];if(a<3)return null;let l=r(e.P,0,-1,e.D).reverse(),c=r(n.P,a,1,n.D),h=[...l,...o,...c],u=h.map(x=>x[0]),p=h.map(x=>x[1]);return{c:i,w:Re[i],L:a,La:e.D,Lb:n.D,B:o,V:h,na:l.length,nb:c.length,th:a<15?.9:a<45?1.25:1.7,x0:Math.min(...u)-32,x1:Math.max(...u)+32,z0:Math.min(...p)-32,z1:Math.max(...p)+32}}ter(t,e){let n=this.land.demGrid(t,e,1,2)[0],i=this.land.segs(t-30,e-30,t+30,e+30);return i.length?this.land.conform(t,e,n,i):n}profil(t){let e=this.land.segs(t.x0,t.z0,t.x1,t.z1);if(t.k===e.length)return t;t.k=e.length;let{V:n,L:i,na:r,w:o,th:a}=t,l=n.map(v=>this.ter(v[0],v[1])),c=(v,y)=>{let _=n.map((C,U)=>[y(C[2]),l[U]]).filter(C=>C[0]>=-.01),T=_.reduce((C,U)=>Math.abs(U[0])<Math.abs(C[0])?U:C)[1],M=_.filter(C=>C[0]>11&&C[0]<45);if(M.length<4){let C=_.reduce((U,I)=>Math.max(U,I[1]),T);return{e:v>8?C:T,g:0}}let E=M.length,w=M.reduce((C,U)=>C+U[0],0)/E,S=M.reduce((C,U)=>C+U[1],0)/E,b=M.reduce((C,U)=>C+(U[0]-w)*(U[1]-S),0)/M.reduce((C,U)=>C+(U[0]-w)**2,0);return b=Math.max(-.06,Math.min(.06,b)),{e:Math.max(S-b*w,T-.4),g:b}},h=c(t.La,v=>-v),u=c(t.Lb,v=>v-i),p=i>100?100/i:1,x=-h.g*p*i,f=u.g*p*i,g=v=>{let y=v/i,_=y*y,T=_*y;return(2*T-3*_+1)*h.e+(T-2*_+y)*x+(3*_-2*T)*u.e+(T-_)*f},m=0;for(let v of t.B)for(let y of e){if(y[6])continue;let _=y[2]-y[0],T=y[3]-y[1],M=Math.max(0,Math.min(1,((v[0]-y[0])*_+(v[1]-y[1])*T)/(_*_+T*T||1e-9)));if(Math.hypot(y[0]+_*M-v[0],y[1]+T*M-v[1])>o/2+3)continue;let E=y[4]+(y[5]-y[4])*M+6.3+a-g(v[2]);E<9&&(m=Math.max(m,E))}t.rez=[];for(let v of t.pod){let y=(v.w>=4?4.3:3.2)+a,_=this.ter(v.x,v.z),T=_+y-g(v.s)-m;T>2.2&&(m+=Math.min(5,T-2.2)),v.H=y,v.t=_}for(let v of t.pod){let y=g(v.s)+m-v.H;v.t>y+.05&&v.t<y+4&&t.rez.push({...v,y})}t.up=m;let d=(v,y,_,T)=>{let M=m*(1-fh(0,Math.max(y,1),v));if(y<8)return _.e+m*(1-Math.min(1,v/Math.max(4,y)));let E=fh(8,Math.min(34,y),v);return(_.e+_.g*v)*(1-E)+T*E+M};return t.Y=n.map((v,y)=>v[2]<0?d(-v[2],t.La,h,l[y]):v[2]>i?d(v[2]-i,t.Lb,u,l[y]):g(v[2])+m),t}okolo(t,e,n,i,r){return this.z(t).filter(o=>o.x1>e&&o.x0<i&&o.z1>n&&o.z0<r).map(o=>this.profil(o))}teren(t,e,n,i){let r=n;for(let o of i){if(t<o.x0||t>o.x1||e<o.z0||e>o.z1)continue;let{V:a,Y:l,L:c,w:h}=o,u=h/2+1.5,p=-1e9,x=1e9,f=1e9,g=0,m=1e9,d=!1;for(let v=1;v<a.length;v++){let y=a[v-1],_=a[v],T=_[0]-y[0],M=_[1]-y[1],E=T*T+M*M||1e-9,w=((t-y[0])*T+(e-y[1])*M)/E,S=y[2]>=-.01&&_[2]<=c+.01,b=w<0?0:w>1?1:w,C=Math.hypot(y[0]+T*b-t,y[1]+M*b-e);if(C>26)continue;let U=l[v-1]+(l[v]-l[v-1])*b,I=y[2]+(_[2]-y[2])*b;if(S){C<h/2+2.2&&w>=0&&w<=1&&(m=Math.min(m,U-.02-Math.min(o.th+.5,Math.max(0,Math.min(I,c-I)-Math.min(2.6,c*.2))*1.1)));continue}if(h<4)continue;let R=v<a.length-1&&Math.abs(_[2])<.01&&w>1,F=Math.abs(y[2]-c)<.01&&w<0;if(v===1&&w<0||v===a.length-1&&w>1)continue;let L;if(R||F){let W=(R?w-1:-w)*Math.sqrt(E),K=Math.sqrt(Math.max(0,C*C-W*W));L=Math.max(0,K-u)/1.6+Math.max(0,W-Math.min(2.6,c*.2))*1.1}else L=Math.max(0,C-u)/1.6;L<=0&&(d=!0);let A=I<0?-I:I-c,k=I<0?o.La:o.Lb,G=3*fh(k-24,k,A);U-L-G>p&&(p=U-L-G),U+L+G<x&&(x=U+L+G),C<f&&(f=C,g=U)}if(d)return Math.max(p,Math.min(x,r));p>x?n=f<u+1?g:(p+x)/2:n=n<p?p:n>x?x:n,m<n&&(n=m);for(let v of o.rez){let y=1e9,_=0;if(Math.hypot(v.x-t,v.z-e)>60)continue;for(let M=1;M<v.P.length;M++){let E=v.P[M-1],w=v.P[M],S=w[0]-E[0],b=w[1]-E[1],C=Math.max(0,Math.min(1,((t-E[0])*S+(e-E[1])*b)/(S*S+b*b||1e-9))),U=E[0]+S*C,I=E[1]+b*C,R=Math.hypot(U-t,I-e);R<y&&(y=R,_=Math.hypot(U-v.x,I-v.z))}let T=v.y+Math.max(0,_-h/2-4)*.09+Math.max(0,y-v.w/2-1.4)*.95;T<n&&(n=T)}}return n}bod(t,e,n){let i=1e9,r=0,o=0,{V:a,Y:l}=t;for(let c=1;c<a.length;c++){let h=a[c-1],u=a[c],p=u[0]-h[0],x=u[1]-h[1],f=Math.max(0,Math.min(1,((e-h[0])*p+(n-h[1])*x)/(p*p+x*x||1e-9))),g=Math.hypot(h[0]+p*f-e,h[1]+x*f-n);g<i&&(i=g,r=l[c-1]+(l[c]-l[c-1])*f,o=h[2]+(u[2]-h[2])*f)}return[i,r,o]}vyska(t,e,n){let i=t.mo;if(!i||e<i.x0||e>i.x1||n<i.z0||n>i.z1){i=null;for(let a of this.c.values())for(let l of a)!i&&l.Y&&e>l.x0&&e<l.x1&&n>l.z0&&n<l.z1&&this.bod(l,e,n)[0]<1.5&&(i=l);t.mo=i}if(!i)return null;let[r,o]=this.bod(i,e,n);return r<4?o+.05:null}naMoste(t,e,n){return t.some(i=>e>i.x0&&e<i.x1&&n>i.z0&&n<i.z1&&this.bod(i,e,n)[0]<i.w/2+4.5)}kresli(t,e,n,i,r){let o=new ge,a=new Map,l=this.land.net;for(let h of e){let{V:u,Y:p,L:x,w:f,c:g,th:m}=h,d=f/2+Hf(g),v=d+(f>=4?.55:.2),y=f>=8,_=f<4,T=_&&h.up>.8?Math.min(va,h.up*7):0,M=[];if(u.forEach((L,A)=>{let k=L[2]<0?-L[2]:L[2]>x?L[2]-x:0;if(k>.01&&k>T)return;let G=p[A];_&&k>.01&&(G=Math.max(this.ter(L[0],L[1])+.05,p[L[2]<0?h.na:u.length-1-h.nb]-k/7));let W=u[Math.max(0,A-1)],K=u[Math.min(u.length-1,A+1)],tt=Math.hypot(K[0]-W[0],K[1]-W[1])||1;M.push({x:L[0],z:L[1],y:G,s:L[2],tx:(K[0]-W[0])/tt,tz:(K[1]-W[1])/tt})}),M.length<2)continue;if(!T)for(let[L,A]of[[0,-1],[M.length-1,1]]){let k=M[L],G=M[L-A],W=(k.y-G.y)/(Math.abs(k.s-G.s)||1),K=1.1,tt={...k,x:k.x+k.tx*A*K,z:k.z+k.tz*A*K,y:k.y+Math.max(-.08,Math.min(.08,W))*K-.03,s:k.s+A*K};A<0?M.unshift(tt):M.push(tt)}let E=(L,A,k)=>[L.x-L.tz*A-n,L.y+k,L.z+L.tx*A-i],w=(L,A,k,G,W,K,tt)=>{let B=(Q,Y,j)=>[Q[0]+W*Y*k,Q[1]+j*G,Q[2]+K*Y*k];o.quad(B(L,1,-1),B(A,1,-1),B(A,1,1),B(L,1,1),tt),o.quad(B(A,-1,-1),B(L,-1,-1),B(L,-1,1),B(A,-1,1),tt),o.quad(B(L,1,1),B(A,1,1),B(A,-1,1),B(L,-1,1),tt)},S=[[d,0],[d,.17],[v,.17],[v,-.42],[v-.28,-.42],[v-(_?.25:1.15),-(_?.5:.62)],[v-(_?.3:1.35),-(_?.55:m)]],b=[Vr,Vr,Vr,Bf,_a,_a],C=0,U=(L,A,k,G)=>{let W=-L.tz*k,K=L.tx*k,tt=Math.hypot(A.x-L.x,A.z-L.z),B=_?1.6:2.4;if(tt<.2)return;let Q=(v-.16)*k,Y=(j,lt,dt)=>{let pt=E(L,lt,dt),yt=E(A,lt,dt);return[pt[0]+(yt[0]-pt[0])*j,pt[1]+(yt[1]-pt[1])*j,pt[2]+(yt[2]-pt[2])*j]};if(G){for(let[lt,dt,pt]of[[1.22,.035,.035],[.78,.018,.02],[.42,.018,.02]])w(E(L,Q,lt),E(A,Q,lt),pt,dt,W,K,Ma);let j=Math.max(1,Math.round(tt/B));for(let lt=0;lt<j;lt++){let dt=Y((lt+.5)/j,Q,.7);o.box(dt[0],dt[1],dt[2],.06,1.05,.06,Ma,Math.atan2(-L.tz,L.tx))}}if(y){let j=(d-.18)*k;w(E(L,j,.68),E(A,j,.68),.045,.15,W,K,rv);let lt=Math.max(1,Math.round(tt/3));for(let dt=0;dt<lt;dt++){let pt=Y((dt+.5)/lt,j+.1*k,.36);o.box(pt[0],pt[1],pt[2],.1,.74,.07,Ma,Math.atan2(-L.tz,L.tx))}}};for(let L=1;L<M.length;L++){let A=M[L-1],k=M[L],G=(A.x+k.x)/2,W=(A.z+k.z)/2,K=Math.hypot(k.x-A.x,k.z-A.z);if(C+=K,!r(G,W))continue;let tt=ov(g),B=a.get(g);B||a.set(g,B={p:[],n:[],u:[],m:tt});for(let[Y,j,lt]of[[A,-d,0],[A,d,0],[k,d,1],[A,-d,0],[k,d,1],[k,-d,1]])B.p.push(...E(Y,j,.045)),B.n.push(0,1,0),B.u.push(j<0?0:1,(C-K+K*lt)/tt.userData.P);for(let Y of[-1,1])for(let j=1;j<S.length;j++){let[lt,dt]=S[j-1],[pt,yt]=S[j],Pt=[E(A,lt*Y,dt),E(k,lt*Y,dt),E(k,pt*Y,yt),E(A,pt*Y,yt)];Y>0&&Pt.reverse(),o.quad(...Pt,b[j-1])}let Q=S[S.length-1];o.quad(E(A,-Q[0],Q[1]),E(A,Q[0],Q[1]),E(k,Q[0],Q[1]),E(k,-Q[0],Q[1]),Bf);for(let Y of[-1,1])U(A,k,Y,!0)}if(y)for(let L=1;L<u.length;L++){let A=G=>{let W=u[Math.max(0,G-1)],K=u[Math.min(u.length-1,G+1)],tt=Math.hypot(K[0]-W[0],K[1]-W[1])||1;return{x:u[G][0],z:u[G][1],y:p[G],tx:(K[0]-W[0])/tt,tz:(K[1]-W[1])/tt}},k=(u[L-1][2]+u[L][2])/2;if((k<0&&k>-26||k>x&&k<x+26)&&r((u[L-1][0]+u[L][0])/2,(u[L-1][1]+u[L][1])/2))for(let G of[-1,1])U(A(L-1),A(L),G,!1)}let I=L=>{let A=1;for(;A<M.length-1&&M[A].s<L;)A++;let k=M[A-1],G=M[A],W=(L-k.s)/(G.s-k.s||1);return{x:k.x+(G.x-k.x)*W,z:k.z+(G.z-k.z)*W,y:k.y+(G.y-k.y)*W,tx:G.tx,tz:G.tz}};if(!T)for(let[L,A]of[[0,-1],[x,1]]){let k=I(L);if(!r(k.x,k.z))continue;let G=Math.atan2(-k.tz,k.tx),W=Math.max(1.5,Math.min(9,k.y-this.ter(k.x,k.z)+6)),K=1,tt=[k.x+k.tx*A*.35-n,k.z+k.tz*A*.35-i];if(o.box(tt[0],k.y-.4-W/2,tt[1],K,W,2*v-.1,_a,G),!_)for(let B of[-1,1]){let Q=Math.min(5,1.8+W*.4),Y=(v-.2)*B,j=k.x+k.tx*A*(Q/2+.6)-k.tz*Y-n,lt=k.z+k.tz*A*(Q/2+.6)+k.tx*Y-i;o.box(j,k.y-1.35,lt,Q,3,.38,Vr,G)}}let R=T?M[0].s:0,F=T?M[M.length-1].s-R:x,P=F>24?Math.round(F/(x>150?34:19)):0;for(let L=1;L<P;L++){let A=null;for(let Q of[0,2,-2,4,-4,6,-6,8,-8]){let Y=I(R+F*L/P+Q);if(!(l&&l.near(Y.x,Y.z,v+5)<(v>4?v*.55:1)+2.9||h.pod.some(j=>Math.hypot(j.x-Y.x,j.z-Y.z)<j.w/2+2.2))){A=Y;break}}if(!A||!r(A.x,A.z))continue;let k=Math.atan2(-A.tz,A.tx),G=A.y-(_?.55:m),W=this.ter(A.x,A.z)-1.5;if(G-W<2)continue;if(_){o.rod([A.x-n,W,A.z-i],[A.x-n,G,A.z-i],.2,Ma,8);continue}let tt=v-1.35;o.box(A.x-n,G-.45,A.z-i,1.3,.9,2*tt+.4,Vr,k);let B=v>4.2?v>6.8?[-.62,0,.62]:[-.55,.55]:[0];for(let Q of B){let Y=A.x-A.tz*Q*tt-n,j=A.z+A.tx*Q*tt-i;o.rod([Y,W,j],[Y,G-.8,j],B.length>1?.5:.65,_a,14)}}}let c=(h,u)=>{let p=new Gt(h,u);p.castShadow=p.receiveShadow=!0,p.userData.most=1,t.add(p)};o.empty||c(o.build(),this.land.deckM);for(let h of a.values()){let u=new se;u.setAttribute("position",new Et(h.p,3)),u.setAttribute("normal",new Et(h.n,3)),u.setAttribute("uv",new Et(h.u,2)),c(u,h.m)}}};var bt=200,ph=4.7,ar=30,Jn=14,Sa=150,Be={uSun:{value:new X(0,1,0)},uSunC:{value:new zt},uZen:{value:new zt},uHor:{value:new zt},uT:{value:0},uNight:{value:0},uSvit:{value:.4},uHole:{value:0},uOsmK:{value:1},uCam:{value:new X},uDet:{value:null},...Ks,uFa:{value:null},uFb:{value:null},uFc:{value:new ie}},qf="float cshade(vec2 p){ vec2 q=p*0.00085+vec2(uT*0.006,uT*0.0025); return mix(1.0,0.70,smoothstep(0.50,0.68,mtN(q)*0.65+mtN(q*2.7+7.0)*0.35)*(1.0-uNight)); }",Yf=`
vec3 waterCol(vec3 wp, vec3 vd){ vec2 q=wp.xz; float t=uT; vec2 n=vec2(mtN(q*0.9+t*0.7)-0.5,mtN(q*0.9+31.0-t*0.6)-0.5)*0.10+vec2(mtN(q*0.13+t*0.2)-0.5,mtN(q*0.13+9.0)-0.5)*0.08;
  vec3 N=normalize(vec3(n.x,1.0,n.y)), R=reflect(vd,N); float f=0.03+0.97*pow(1.0-max(dot(-vd,N),0.0),5.0);
  vec3 sk=mix(uHor,uZen,pow(clamp(R.y,0.0,1.0),0.6)); vec3 c=mix(vec3(0.018,0.045,0.045)*(1.0-uNight*0.9),sk,clamp(f,0.0,0.85));
  return c+uSunC*pow(max(dot(R,uSun),0.0),260.0)*6.0*(1.0-uNight); }`,mh="uniform vec3 uSun,uSunC,uZen,uHor,uCam; uniform float uT,uNight,uHole,uSvit; uniform sampler2D uDet;",av=new Se(1e7,1e7,1e7,1e7);function cv(s,t,e,n){let i=new Ae({map:s}),r=[],o=[];for(let a=0;a<8;a++){let l=e[a];r.push(l?new Se(l[0],l[1],l[2],l[3]):av),o.push(l?Math.min(l[4],l[5]):1e6)}return i.userData.mask={value:t},i.onBeforeCompile=a=>{n&&(a.uniforms.uOsm={value:n}),Object.assign(a.uniforms,Be,{uMask:i.userData.mask,uTa:{value:r},uTh:{value:o}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying float vNy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.0)).xyz; vNy=normal.y;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying float vNy; uniform sampler2D uMask; uniform vec4 uTa[8]; uniform float uTh[8];`+(n?" uniform sampler2D uOsm; uniform float uOsmK;":"")+mh+Ke+bi+Yf+qf+" float gWater;").replace("#include <map_fragment>",`if(uTh[0]<1e5) for(int i=0;i<8;i++){ if(uTh[i]>1e5) break; vec2 a=uTa[i].xy,d=uTa[i].zw-a; float k=clamp(dot(vW.xz-a,d)/dot(d,d),-0.12,1.12); if(distance(a+d*k,vW.xz)<3.3 && vW.y>uTh[i]-1.2 && vW.y<uTh[i]+7.2) discard; }
        vec4 mk=texture2D(uMask,vMapUv); vec3 cc=texture2D(map,vMapUv).rgb; float gd=length(vViewPosition);
        float g1=texture2D(uDet,vW.xz/2.5).r, g2=texture2D(uDet,vW.zx/11.0).r, det=mix(g1*g2*2.1,1.0,smoothstep(40.0,500.0,gd)*0.75);
        float mr=smoothstep(0.6,0.9,mk.r), hard=(1.0-mr)*(1.0-mk.b); vec3 md=meadow(vW.xz); cc*=0.86+0.28*mtN(vW.xz*0.07);
        vec3 c0=texture2D(map,vMapUv).rgb; float ces=hard*(1.0-smoothstep(0.012,0.035,max(c0.r,max(c0.g,c0.b))-min(c0.r,min(c0.g,c0.b)))), pole=step(0.2,mk.r)*(1.0-step(0.56,mk.r));
        diffuseColor.rgb=mix(cc*mix(det,mix(0.9+0.2*g1,1.0,0.3),hard*0.75),mix(cc,md,0.82)*det,mr)*(1.0-0.28*uMok*hard);
        float sk=sneh(vW,vNy)*mix(1.0,0.22+0.3*smoothstep(0.45,0.7,g2),ces); sk*=mix(1.0,mix(0.62,1.0,smoothstep(0.55,1.15,det)),smoothstep(120.0,20.0,gd)*(0.35+0.65*pole));
        diffuseColor.rgb=mix(diffuseColor.rgb,SNF*(0.93+0.09*g2),sk)*cshade(vW.xz); gWater=smoothstep(0.45,0.6,mk.g);`+(n?" { vec4 os=texture2D(uOsm,vMapUv); float ok=uOsmK*os.a; diffuseColor.rgb=mix(diffuseColor.rgb,os.rgb,ok); gWater*=1.0-ok; }":"")).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,waterCol(vW,normalize(vW-cameraPosition)),gWater);
#include <opaque_fragment>`)},i}function lv(){let s=new Ae;return s.onBeforeCompile=t=>{Object.assign(t.uniforms,Be),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.0)).xyz; vN2=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vN2; uniform sampler2D uFa,uFb; uniform vec2 uFc;`+mh+Ke+bi+Yf+qf+" float gW;").replace("#include <color_fragment>",`float dc=distance(vW.xz,uCam.xz); if(dc<uHole) discard; vec2 q=vW.xz-uFc; float al=vW.y+uAlt;
        vec2 ua=q/18000.0+0.5, ub=q/72000.0+0.5; ua.y=1.0-ua.y; ub.y=1.0-ub.y; float e=max(abs(q.x),abs(q.y)); vec3 fc=mix(texture2D(uFa,ua).rgb,texture2D(uFb,ub).rgb,smoothstep(8200.0,8900.0,e));
        gW=smoothstep(0.35,0.6,fc.b-max(fc.r,fc.g)); fc=mix(fc,vec3(0.03,0.06,0.06),gW);
        float n1=mtN(vW.xz*0.004),n2=mtN(vW.xz*0.017),n3=mtN(vW.xz*0.06),n4=mtN(vW.xz*0.19); float nn=n1*0.45+n2*0.3+n3*0.25, wd=1.0-smoothstep(0.035,0.07,fc.g); 
        fc*=mix(0.80+0.40*nn,0.55+0.95*mix(n4,n3,smoothstep(3000.0,9000.0,dc)),wd);
        { float g=dot(fc,vec3(0.3,0.6,0.1)), li=wd*smoothstep(0.42,0.6,n2*0.6+n3*0.4); fc=mix(fc,vec3(1.06,0.94,0.66)*g,uRok.x*(1.0-gW)*mix(0.45,li*0.8,wd)); fc=mix(fc,vec3(2.3,1.15,0.3)*g,uRok.y*li*0.8); fc=mix(fc,vec3(0.7,1.25,0.36)*g,uRok.z*(1.0-wd)*(1.0-gW)*0.35); }
        fc=mix(fc,vec3(0.14,0.155,0.055)*(0.7+0.6*nn),smoothstep(1480.0,1640.0,al+nn*160.0)*(1.0-gW)); float st=smoothstep(0.80,0.62,vN2.y);
        fc=mix(fc,vec3(0.23,0.225,0.21)*(0.55+0.9*n3),max(st*smoothstep(900.0,1500.0,al),smoothstep(1850.0,2150.0,al+nn*200.0))); fc=mix(fc,vec3(0.72,0.75,0.8),smoothstep(0.62,0.8,n2*0.5+n3*0.5)*smoothstep(2050.0,2350.0,al)*0.8); fc=mix(fc,SNF*(0.9+0.16*n3),snehN(nn*0.6+n4*0.4,vW.y)*mix(1.0,0.42+0.2*n4,wd)*mix(1.0,0.7,st)*(1.0-gW)); diffuseColor.rgb=fc*cshade(vW.xz);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,waterCol(vW,normalize(vW-cameraPosition)),gW);
#include <opaque_fragment>`)},s}function hv(){let s=[],t=[],e=[],n=(c,h,u,p,x)=>{let f=[h[0]-c[0],h[1]-c[1],h[2]-c[2]],g=[p[0]-c[0],p[1]-c[1],p[2]-c[2]],m=[f[1]*g[2]-f[2]*g[1],f[2]*g[0]-f[0]*g[2],f[0]*g[1]-f[1]*g[0]],d=Math.hypot(...m)||1;for(let v of[c,h,u,c,u,p])s.push(...v),t.push(m[0]/d,m[1]/d,m[2]/d),e.push(x)};n([-5.5,0,4.2],[5.5,0,4.2],[5.5,4.6,4.2],[-5.5,4.6,4.2],0),n([5.5,0,-4.2],[-5.5,0,-4.2],[-5.5,4.6,-4.2],[5.5,4.6,-4.2],0),n([5.5,0,4.2],[5.5,0,-4.2],[5.5,4.6,-4.2],[5.5,4.6,4.2],0),n([-5.5,0,-4.2],[-5.5,0,4.2],[-5.5,4.6,4.2],[-5.5,4.6,-4.2],0),n([-5.5,4.6,4.2],[5.5,4.6,4.2],[5.5,7.6,0],[-5.5,7.6,0],1),n([5.5,4.6,-4.2],[-5.5,4.6,-4.2],[-5.5,7.6,0],[5.5,7.6,0],1),n([5.5,4.6,4.2],[5.5,4.6,-4.2],[5.5,7.6,0],[5.5,7.6,0],0),n([-5.5,4.6,-4.2],[-5.5,4.6,4.2],[-5.5,7.6,0],[-5.5,7.6,0],0);let l=new Ae;return l.onBeforeCompile=c=>{Object.assign(c.uniforms,Be),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ia; attribute vec4 ib; attribute float ro; uniform float uHole,uNight,uSvit; uniform vec3 uCam; varying vec3 vC; varying float vL;`+Ke+bi).replace("#include <beginnormal_vertex>","float cr=cos(ia.w),sr=sin(ia.w); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);").replace("#include <begin_vertex>","vec3 w0=(modelMatrix*vec4(ia.xyz,1.0)).xyz; vec3 t=position*vec3(ib.w,1.0,ib.w); vec3 transformed=vec3(t.x*cr-t.z*sr,t.y,t.x*sr+t.z*cr)+ia.xyz; if(distance(w0.xz,uCam.xz)<uHole) transformed=ia.xyz; vC=ro>0.5?vec3(0.25,0.08,0.05)*(0.7+ib.x*0.6):vec3(0.62,0.57,0.47)*(0.75+ib.y*0.4); if(ro>0.5) vC=mix(vC,SNF,sneh(w0,1.0)*0.9); vL=ro<0.5?step(1.0-uSvit*1.2,fract(ib.x*17.3+ib.y*5.7+normal.x*0.37+normal.z*0.21))*step(0.4,uNight):0.0;"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC; varying float vL;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;").replace("#include <opaque_fragment>",`outgoingLight+=vec3(1.0,0.62,0.28)*0.42*vL;
#include <opaque_fragment>`)},{p:new Et(s,3),n:new Et(t,3),c:new Et(e,1),m:l}}function uv(){let s=new Ae({vertexColors:!0});return s.onBeforeCompile=t=>{Object.assign(t.uniforms,Be),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 wuv; varying vec3 vU; varying vec4 vWs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=wuv; vWs=vec4((modelMatrix*vec4(position,1.0)).xyz,normal.y);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vU; varying vec4 vWs;`+mh+Ke+bi+" float gLit; vec3 gCol=vec3(1.0,0.66,0.3);").replace("#include <color_fragment>",`#include <color_fragment>
        gLit=0.0; diffuseColor.rgb*=0.9+0.2*mtN(vU.xy*vec2(1.3,2.1)+vU.z);
        if(vU.z>0.5){ vec2 c=vec2(vU.x/2.9,(vU.y-0.35)/2.95), f=fract(c), id=floor(c); float fw=length(vViewPosition);
          if(id.y>=0.0){ float a=step(abs(f.x-0.5),0.21)*step(abs(f.y-0.5),0.24), b=step(abs(f.x-0.5),0.17)*step(abs(f.y-0.5),0.205); b*=1.0-step(abs(f.x-0.5),0.012)*step(fw,60.0);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.72),a); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.035,0.05,0.062),b); float hl=mtH(id+vU.z*7.3); gLit=b*step(1.0-uSvit,hl)*step(0.4,uNight); float fr=fract(hl*57.0); gCol=fr<0.62?vec3(1.0,0.66,0.3):fr<0.88?vec3(1.0,0.83,0.58):vec3(0.45,0.62,1.0)*(0.7+0.3*mtH(vec2(floor(uT*3.0),hl))); gCol*=0.6+0.7*fract(hl*131.0); gCol*=0.75+0.5*f.y; }
          diffuseColor.rgb*=mix(0.62,1.0,smoothstep(0.0,0.35,vU.y)); }
        else diffuseColor.rgb*=0.9+0.2*step(0.5,fract(vU.y*2.6));
        diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vWs.xyz,vWs.w)*0.95);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,gCol*0.95,gLit);
#include <opaque_fragment>`)},s}var Ea=class{constructor(t,e,n,i){this.scene=t,this.net=e,this.world=n,this.ch=new Map,this.range=1400,this.dens=1,Be.uDet.value=i,this.wall=uv(),this.deckM=n.m.stat,this.seg=new Map,this.coarse=[],this.miss=999,this.cc=document.createElement("canvas"),this.cm=document.createElement("canvas"),this.jobs=0,this.farInit(),this.fh=hv(),this.extra=null,this.over=[],this.full=!1,this.mosty=new ba(this)}origin(t){this.reset(),this.mosty.reset(),this.t=new ha(t),bf((e,n)=>Of(t.lat-n/t.ky,t.lon+e/t.kx)),this.seg=new Map,this.coarse=[],Be.uAlt.value=t.h0,this.far.visible=!1;for(let e of[this.farT,this.farH])e&&(e.visible=!1);this.fC=this.fJob=null,this.miss=999}add(t){for(let e of t)for(let n=1;n<e.length;n++){let i=e[n-1],r=e[n],o=[i[0],i[1],r[0],r[1],i[5],r[5],i[6]&&i[6]===r[6]?i[6]:0],a=Math.floor((i[0]+r[0])/2/50)+","+Math.floor((i[1]+r[1])/2/50);this.seg.has(a)||this.seg.set(a,[]),this.seg.get(a).push(o),n%12===1&&this.coarse.push([i[0],i[1],i[5]])}}segs(t,e,n,i){let r=[],o=a=>Math.floor(a/50);for(let a=o(t)-1;a<=o(n)+1;a++)for(let l=o(e)-1;l<=o(i)+1;l++){let c=this.seg.get(a+","+l);c&&r.push(...c)}return r}conform(t,e,n,i,r,o){let a=-1e9,l=1e9,c=1e9,h=0;for(let u=0;u<i.length;u++){let p=i[u];if(p[6]===2)continue;let x=p[2]-p[0],f=p[3]-p[1],g=((t-p[0])*x+(e-p[1])*f)/(x*x+f*f||1e-9);g=g<0?0:g>1?1:g;let m=p[0]+x*g-t,d=p[1]+f*g-e,v=m*m+d*d;if(v>ar*ar)continue;let y=Math.sqrt(v),_=p[4]+(p[5]-p[4])*g+xn,T=Math.max(0,y-ph)/1.6;if(p[6]){y<5&&_-1.3<l&&(l=_-1.3);continue}_-T>a&&(a=_-T),_+T<l&&(l=_+T),y<c&&(c=y,h=_)}if(r)for(let u of r){if(u.ob)continue;let p=Math.max(0,Math.hypot(t-u.c[0],e-u.c[1])-u.r-1.5),x=u.y+xn;p<12&&(a=Math.max(a,x-p/1.6),l=Math.min(l,x+p/1.6))}if(o&&c>ph-.4)for(let u of o){let p=or(u,t,e);if(p<.6)return u.y;p<12&&(a=Math.max(a,u.y-p/1.6),l=Math.max(a,Math.min(l,u.y+p/1.6)))}return a>l?c<ph+1.5?h:(a+l)/2:n<a?a:n>l?l:n}demGrid(t,e,n,i){let r=this.t,o=new Float32Array(i*i),a=512,l=r.tx(t,Jn)*a-.5,c=r.tx(t+n*(i-1),Jn)*a-.5,h=r.ty(e,Jn)*a-.5,u=r.ty(e+n*(i-1),Jn)*a-.5,p=null,x=null,f=(g,m)=>{let d=Math.floor(g/a),v=Math.floor(m/a),y=d*65536+v;if(y!==p){p=y;let M=r.d.get(Jn+"/"+d+"/"+v);x=M&&M.ok===1?M.data:null}if(!x)return NaN;let _=g-d*a,T=m-v*a;return x.up?x.at(_,T):x.h[T*a+_]};for(let g=0;g<i;g++){let m=h+(u-h)*g/(i-1),d=Math.floor(m),v=m-d;for(let y=0;y<i;y++){let _=l+(c-l)*y/(i-1),T=Math.floor(_),M=_-T,E=(f(T,d)*(1-M)+f(T+1,d)*M)*(1-v)+(f(T,d+1)*(1-M)+f(T+1,d+1)*M)*v;if(E!==E){let w=t+n*y,S=e+n*g,b=1e18;E=0;for(let C of this.coarse){let U=(C[0]-w)**2+(C[1]-S)**2;U<b&&(b=U,E=C[2]+xn)}}o[g*i+y]=E}}return o}need(t,e){let n=this.t,i=Math.floor(n.tx(t*bt-Sa,Jn)),r=Math.floor(n.tx(t*bt+bt+Sa,Jn)),o=Math.floor(n.ty(e*bt-Sa,Jn)),a=Math.floor(n.ty(e*bt+bt+Sa,Jn)),l=[];for(let c=i;c<=r;c++)for(let h=o;h<=a;h++)l.push([n.vec(Jn,c,h),n.dem(Jn,c,h)]);return l}build(t,e,n){let i=this.need(t,e);if(i.some(([Y,j])=>!Y.ok||!j.ok))return null;let r=t*bt,o=e*bt,a=i.filter(([Y])=>Y.ok===1).map(([Y])=>Y.data).concat(this.extra?[this.extra]:[]),l=this.segs(r-ar,o-ar,r+bt+ar,o+bt+ar),c=t+","+e,h=this.ch.get(c),u=this.world.buildings.filter(Y=>Math.abs(Y.c[0]-r-bt/2)<bt/2+Y.r+15&&Math.abs(Y.c[1]-o-bt/2)<bt/2+Y.r+15),p=this.bezCiest?[]:this.mosty.okolo(i.map(([Y])=>Y),r,o,r+bt,o+bt),x=new Ie;x.position.set(r,0,o);let f=(l.length||p.length)&&n<2?n?5:2.5:n===2?20:n||!this.full?10:5,g=bt/f+1,m=g+2,d=this.demGrid(r-f,o-f,f,m);if(f<6){let Y=d.slice();for(let j=1;j<m-1;j++)for(let lt=1;lt<m-1;lt++){let dt=j*m+lt;Y[dt]=(d[dt]*4+(d[dt-1]+d[dt+1]+d[dt-m]+d[dt+m])*2+d[dt-m-1]+d[dt-m+1]+d[dt+m-1]+d[dt+m+1])/16}d=Y}if(p.length)for(let Y=0;Y<m;Y++)for(let j=0;j<m;j++)d[Y*m+j]=this.mosty.teren(r+(j-1)*f,o+(Y-1)*f,d[Y*m+j],p);let v=this.world.plochy.filter(Y=>Math.abs(Y.c[0]-r-bt/2)<bt/2+Y.r+15&&Math.abs(Y.c[1]-o-bt/2)<bt/2+Y.r+15);if(l.length||u.length||v.length)for(let Y=0;Y<m;Y++)for(let j=0;j<m;j++)d[Y*m+j]=this.conform(r+(j-1)*f,o+(Y-1)*f,d[Y*m+j],l,u,v);let y=[],_=[],T=[],M=[],E=1e9,w=-1e9,S=(Y,j,lt)=>{let dt=(j+1)*m+Y+1,pt=d[dt],yt=d[dt-1]-d[dt+1],Pt=d[dt-m]-d[dt+m],qt=Math.hypot(yt,2*f,Pt);y.push(Y*f,pt-lt,j*f),_.push(yt/qt,2*f/qt,Pt/qt),T.push(Y*f/bt,1-j*f/bt),pt<E&&(E=pt),pt>w&&(w=pt)};for(let Y=0;Y<g;Y++)for(let j=0;j<g;j++)S(j,Y,0);for(let Y=0;Y<g-1;Y++)for(let j=0;j<g-1;j++){let lt=Y*g+j,dt=lt+1,pt=lt+g,yt=pt+1;j+Y&1?M.push(lt,pt,dt,dt,pt,yt):M.push(lt,pt,yt,lt,yt,dt)}let b=n?9:4,C=Y=>{let j=y.length/3;for(let lt=0;lt<g;lt++){let[dt,pt]=Y(lt);if(S(dt,pt,0),S(dt,pt,b),lt){let yt=j+2*lt;M.push(yt-2,yt-1,yt,yt,yt-1,yt+1,yt-2,yt,yt-1,yt,yt+1,yt-1)}}};C(Y=>[Y,0]),C(Y=>[Y,g-1]),C(Y=>[0,Y]),C(Y=>[g-1,Y]);let U=new se;U.setAttribute("position",new Et(y,3)),U.setAttribute("normal",new Et(_,3)),U.setAttribute("uv",new Et(T,2)),U.setIndex(M);let I=(this.full?[1024,512,256]:[512,256,128])[n],R=Y=>{let j=document.createElement("canvas");return j.width=j.height=Y,j},F=R(I),P=R(I>>1),L=F.getContext("2d"),A=P.getContext("2d",{willReadFrequently:!0}),k=l.filter(Y=>!Y[6]).map(Y=>[Y]);A.setTransform(1,0,0,1,0,0),Ef(L,fv(A,.5),I,r,o,bt,this.bezCiest?a.map(Y=>({...Y,transportation:[]})):a,k,n===0);let G=A.getImageData(0,0,I>>1,I>>1).data,W=(Y,j)=>{let lt=new Oe(Y);return j&&(lt.colorSpace=Me),lt.anisotropy=8,lt.wrapS=lt.wrapT=di,lt},K=this.osm?this.osm(t,e,n):null,tt=cv(W(F,!0),W(P,!1),this.mouths(l),K),B=new Gt(U,tt);B.receiveShadow=!0,x.add(B);let Q={G:x,osm:K,cx:t,cz:e,lod:n,g:d,m,st:f,mk:G,ms:I>>1,mat:tt,geo:U,mn:E,mx:w,trees:null,hs:[],po:a.flatMap(Y=>(Y.landcover||[]).filter(j=>j.t===3&&j.c==="farmland"&&j.x1>r&&j.x0<r+bt&&j.z1>o&&j.z0<o+bt).map(j=>({x0:j.x0,x1:j.x1,z0:j.z0,z1:j.z1,r:j.r[0],an:eh(j),f:j})))};return h?(Q.trees=h.trees,Q.imp=h.imp,Q.bld=h.bld,Q.hs=h.hs,Q.lp=h.lp,Q.bal=h.bal,Q.mo=h.mo,h.imp&&x.add(h.imp),h.bld&&x.add(h.bld),this.drop(h,!0)):this.objects(Q,a,l,u,p),this.ch.set(c,Q),this.scene.add(x),Q}drop(t,e){this.scene.remove(t.G),t.geo.dispose(),t.mat.map.dispose(),t.mat.userData.mask.value.dispose(),t.mat.dispose(),t.osm&&t.osm.dispose(),e||(t.imp&&t.imp.geometry.dispose(),t.bld&&t.bld.traverse(n=>{n.geometry&&n.geometry.dispose()}))}at(t,e){let n=Math.floor(t/bt),i=Math.floor(e/bt),r=this.ch.get(n+","+i);if(!r)return null;let o=(t-n*bt)/r.st+1,a=(e-i*bt)/r.st+1,l=Math.floor(o),c=Math.floor(a),h=o-l,u=a-c,p=r.g,x=r.m,f=c*x+l,g=(p[f]*(1-h)+p[f+1]*h)*(1-u)+(p[f+x]*(1-h)+p[f+x+1]*h)*u,m=r.ms,d=(Math.min(m-1,Math.floor((e-i*bt)/bt*m))*m+Math.min(m-1,Math.floor((t-n*bt)/bt*m)))*4;return[g,r.mk[d],r.mk[d+1],r.mk[d+2]]}riadky(t,e){let n=this.ch.get(Math.floor(t/bt)+","+Math.floor(e/bt));if(!n||!n.po)return null;let i=1e9,r=null;for(let o of n.po){if(t<o.x0-15||t>o.x1+15||e<o.z0-15||e>o.z1+15)continue;let a=o.r,l=!1;for(let h=0;h<a.length-2;h+=2)a[h+1]>e!=a[h+3]>e&&t<(a[h+2]-a[h])*(e-a[h+1])/(a[h+3]-a[h+1])+a[h]&&(l=!l);if(l)return o.an;let c=Math.hypot((o.x0+o.x1)/2-t,(o.z0+o.z1)/2-e);c<i&&(i=c,r=o.an)}return r}kraj(t,e,n){let i=this.t;return kf(i.lat0-e/i.ky,i.lon0+t/i.kx,n+i.h0,Math.sin(t*.0017+1.1)*.6+Math.cos(e*.0021+t*6e-4)*.4)}y(t,e,n=0){let i=this.at(t,e);return i?i[0]:n}objects(t,e,n,i,r=[]){let{cx:o,cz:a}=t,l=o*bt,c=a*bt,h=Je(be(o,a)+5),u=o+","+a;this.ch.set(u,t);let p=(I,R)=>I>=l&&I<l+bt&&R>=c&&R<c+bt,x=[],f=(I,R,F)=>{for(let P of n){if(P[6]===2)continue;let L=P[2]-P[0],A=P[3]-P[1],k=((I-P[0])*L+(R-P[1])*A)/(L*L+A*A||1e-9);if(k=k<0?0:k>1?1:k,Math.hypot(P[0]+L*k-I,P[1]+A*k-R)<F)return!0}for(let P of i)if(or(P,I,R)<5)return!0;for(let P of this.world.plochy)if(or(P,I,R)<2)return!0;return!1},g=(I,R,F,P,L)=>{if(!p(I,R))return;let A=this.at(I,R);if(A[2]>90||L&&A[1]<90||f(I,R,F===4?7.5:10))return;let k=h()*6.28,G=.78+h()*.4;this.up&&this.up.skr("strom",I,R)||r.length&&this.mosty.naMoste(r,I,R)||x.push([I,A[0]-.12,R,F,P,k,G])},m=7.4/Math.sqrt(this.dens),d=this.world.blocked(l+bt/2,c+bt/2,bt*.75);for(let I=0;I<bt/m;I++)for(let R=0;R<bt/m;R++){let F=l+(R+.1+h()*.8)*m,P=c+(I+.1+h()*.8)*m;if(!p(F,P)){h();continue}let L=this.at(F,P);if(L[3]<150)continue;let A=this.kraj(F,P,L[0]),k=(Math.sin(F*.006+1.3)+Math.cos(P*.0075))*.29+.5<A.p,G=this.at(F+(h()-.5)*14,P+(h()-.5)*14);G&&G[3]<100&&h()<.5?g(F,P,4,.7+h()*.8):g(F,P,h()<(k?.6+.4*A.p:.3*A.p)?A.i[h()*A.i.length|0]:A.l[h()*A.l.length|0],(k?.85:.8)+h()*.65)}if(h()<.45){let I=l+h()*bt,R=c+h()*bt,F=1+Math.floor(h()*h()*8),P=this.kraj(I,R,this.y(Math.min(l+bt-.1,I),Math.min(c+bt-.1,R))),L=P.m[h()*P.m.length|0];for(let A=0;A<F*2;A++){let k=h()*6.28,G=h()*(4+F*2.4);g(I+Math.cos(k)*G,R+Math.sin(k)*G,A<F?h()<.6?L:P.m[h()*P.m.length|0]:P.p===1?13:4,.6+h()*.6,!0)}}let v=[],y=this.kraj(l+100,c+100,this.y(l+100,c+100)),_=y.m[be(o>>2,a>>2)%y.m.length];for(let I of t.po)for(let R of nh(I.f,l,c,bt)){let F=(P,L)=>[P*R.ca-L*R.sa,P*R.sa+L*R.ca];for(let P=R.x+5;P<R.x+R.L;P+=9){let L=be(Math.round(P),Math.round(R.z));if(L%100<(R.h%4?9:34)){let[A,k]=F(P,R.z+.6);p(A,k)&&this.at(A,k)[1]>60&&g(A,k,L%11?4:y.m[L%y.m.length],L%11?.5+L%70/100:.6+L%50/100)}}if(R.id>=0&&Wi[R.id][4]==="balik")for(let P=R.x+20;P<R.x+R.L-15;P+=34)for(let L=R.z+14;L<R.z+R.W-10;L+=26){let A=be(Math.round(P)+3,Math.round(L));if(A%10>5)continue;let[k,G]=F(P+A%12,L+(A>>4)%9);p(k,G)&&Math.abs(this.at(k,G)[1]-64-R.id*8)<3&&!f(k,G,9)&&v.push([k,this.at(k,G)[0],G,A%314/100])}}let T=new Set;for(let I of e)for(let R of I.waterway||[])if(!(R.t!==2||R.b==="tunnel"||R.c==="drain"||R.x1<l||R.x0>l+bt||R.z1<c||R.z0>c+bt))for(let F of R.r)for(let P=2;P<F.length;P+=2){let L=F[P]-F[P-2],A=F[P+1]-F[P-1],k=Math.hypot(L,A);for(let G=0;G<k;G+=7)for(let W of[-1,1]){let K=be(Math.round(F[P-2]+G),Math.round(F[P-1])*W),tt=F[P-2]+L*G/k-A/k*W*(3.5+K%5+(R.c==="river"?14:0)),B=F[P-1]+A*G/k+L/k*W*(3.5+K%5+(R.c==="river"?14:0));K%10<6&&g(tt,B,K%3?4:y.v[(K>>>3)%y.v.length],.6+K%60/100)}}for(let I of e)for(let R of I.transportation||[]){if(R.t!==2||R.b||!(Re[R.c]>=5&&Re[R.c]<=8)||R.x1<l||R.x0>l+bt||R.z1<c||R.z0>c+bt||be(Math.round(R.r[0][0]/400),Math.round(R.r[0][1]/400))%5>1)continue;let F=Re[R.c]/2+3.2;for(let P of R.r){let L=4;for(let A=2;A<P.length;A+=2){let k=P[A]-P[A-2],G=P[A+1]-P[A-1],W=Math.hypot(k,G)||1;for(;L<W;L+=_===8?9:14)for(let K of[-1,1]){let tt=P[A-2]+k*L/W-G/W*F*K,B=P[A-1]+G*L/W+k/W*F*K,Q=be(Math.round(tt),Math.round(B));Q%8&&p(tt,B)&&this.at(tt,B)[3]<100&&g(tt,B,_,.7+Q%35/100,!0)}L-=W}}}let M={p:[],n:[],c:[],u:[]},E=[];for(let I of e)for(let R of I.poi||[])E.push([R.r[0][0],R.r[0][1]]);for(let I of e)for(let R of I.building||[]){if(R.t!==3||R.x1<l||R.x0>l+bt||R.z1<c||R.z0>c+bt)continue;let F=R.r[0],P=F.length/2-1;if(P<3)continue;let L=0,A=0;for(let tt=0;tt<P;tt++)L+=F[2*tt]/P,A+=F[2*tt+1]/P;if(!p(L,A))continue;let k=Math.round(L)+","+Math.round(A);if(T.has(k)||(T.add(k),this.world.buildings.some(tt=>or(tt,L,A)<3)||f(L,A,5)||d&&d(L,A,1)))continue;{let tt=[];for(let B=0;B<P;B++)tt.push([F[2*B],F[2*B+1]]);if(this.world.podBudovou(tt,!0))continue}if(this.up&&this.up.skr("dom",L,A))continue;let G=this.over.find(tt=>Math.hypot(tt.x-L,tt.z-A)<5),W=mv(M,F,P,G&&G.h?G.h:R.h||5,L,A,l,c,(tt,B)=>this.at(Math.min(l+bt-.01,Math.max(l,tt)),Math.min(c+bt-.01,Math.max(c,B)))[0],y,E.some(tt=>tt[0]>R.x0-3&&tt[0]<R.x1+3&&tt[1]>R.z0-3&&tt[1]<R.z1+3),G&&G.farba);W&&t.hs.push({g:F,n:P,ax:L,az:A,top:W,x0:R.x0,x1:R.x1,z0:R.z0,z1:R.z1});let K=be(Math.round(L),Math.round(A));if(K%3===0&&x.length<4e3){let tt=K%628/100,B=11+K%7;g(L+Math.cos(tt)*B,A+Math.sin(tt)*B,K%5?y.o[(K>>>3)%y.o.length]:4,.5+K%40/100)}}t.bal=v;for(let[I,R,F,P]of v){let L=Math.cos(P),A=Math.sin(P),k=.72,G=.62,W=12,K=(B,Q)=>{let Y=B/W*6.2832,j=Math.cos(Y)*k;return[I-l+j*L-Q*G*A,R+k-.05+Math.sin(Y)*k,F-c+j*A+Q*G*L]},tt=(B,Q,Y,j,lt)=>{for(let dt of[B,Q,Y])M.p.push(...dt),M.n.push(...j),M.c.push(...lt),M.u.push(0,.1,0)};for(let B=0;B<W;B++){let Q=(B+.5)/W*6.2832,Y=[Math.cos(Q)*L,Math.sin(Q),Math.cos(Q)*A],j=K(B,-1),lt=K(B+1,-1),dt=K(B+1,1),pt=K(B,1);tt(j,dt,lt,Y,[.5,.39,.17]),tt(j,pt,dt,Y,[.5,.39,.17]);for(let yt of[-1,1]){let Pt=[I-l-yt*G*A,R+k-.05,F-c+yt*G*L],qt=K(B,yt),q=K(B+1,yt);yt>0?tt(Pt,qt,q,[-A,0,L],[.42,.32,.14]):tt(Pt,q,qt,[A,0,-L],[.42,.32,.14])}}}let w=[];for(let I of e)for(let R of I.transportation||[])if(!(R.t!==2||R.b||!(Re[R.c]>=4&&Re[R.c]<=8)||R.x1<l||R.x0>l+bt||R.z1<c||R.z0>c+bt))for(let F of R.r){let P=be(Math.round(F[0]),Math.round(F[1]))%30;for(let L=2;L<F.length;L+=2){let A=F[L]-F[L-2],k=F[L+1]-F[L-1],G=Math.hypot(A,k)||1;for(;P<G&&w.length<36;P+=38){let W=Re[R.c]/2+1.3,K=F[L-2]+A*P/G-k/G*W,tt=F[L-1]+k*P/G+A/G*W;!p(K,tt)||f(K,tt,6)||w.some(B=>Math.hypot(B[0]-K,B[2]-tt)<24)||!t.hs.some(B=>K>B.x0-34&&K<B.x1+34&&tt>B.z0-34&&tt<B.z1+34)||t.hs.some(B=>K>B.x0-.6&&K<B.x1+.6&&tt>B.z0-.6&&tt<B.z1+.6)||w.push([K,this.at(K,tt)[0],tt,k/G,-A/G])}P-=G}}let S=(I,R)=>this.at(Math.min(l+bt-.01,Math.max(l,I)),Math.min(c+bt-.01,Math.max(c,R)))[0],b=this.up?w.filter(I=>!this.up.skr("lampa",I[0],I[2])):w,C=(t.lp=b).map(([I,R,F,P,L])=>{let A=(K,tt,B,Q,Y,j,lt)=>{let dt=Math.abs(Y-tt)>1;for(let[pt,yt]of dt?[[lt,0],[0,lt],[-lt,0],[0,-lt]]:[[0,1],[0,-1]]){let Pt=dt?[Math.sign(pt),0,Math.sign(yt)]:[0,yt,0],qt=dt?[[K+pt-yt,tt,B+yt+pt],[K+pt+yt,tt,B+yt-pt],[Q+pt+yt,Y,j+yt-pt],[Q+pt-yt,Y,j+yt+pt]]:[[K-L*lt,tt+yt*lt,B+P*lt],[K+L*lt,tt+yt*lt,B-P*lt],[Q+L*lt,Y+yt*lt,j-P*lt],[Q-L*lt,Y+yt*lt,j+P*lt]];for(let q of[0,1,2,0,2,3,2,1,0,3,2,0]){let he=qt[q];M.p.push(he[0]-l,he[1],he[2]-c),M.n.push(...Pt),M.c.push(.2,.21,.22),M.u.push(0,.1,0)}}};A(I,R-.3,F,I,R+6,F,.055),A(I,R+6,F,I+P*1.3,R+6.15,F+L*1.3,.09);let k=I+P*1.3,G=F+L*1.3,W=9;return[k-l,R+6.02,G-c,[S(k-W,G-W),S(k+W,G-W),S(k+W,G+W),S(k-W,G+W)]]}),U=new Ie;if(C.length&&U.add(ra(C)),M.p.length){let I=new se;I.setAttribute("position",new Et(M.p,3)),I.setAttribute("normal",new Et(M.n,3)),I.setAttribute("color",new Et(M.c,3)),I.setAttribute("wuv",new Et(M.u,3));let R=new Gt(I,this.wall);R.castShadow=R.receiveShadow=!0,U.add(R)}r.length&&this.mosty.kresli(U,r,l,c,p),t.mo=r.filter(I=>{let R=I.B[I.B.length>>1];return p(R[0],R[1])}),U.children.length&&(t.bld=U,t.G.add(U)),t.trees=x,x.length&&(t.imp=this.trees.impostors(x,l,c),t.G.add(t.imp)),this.vrstvy&&(t.imp&&t.imp.layers.set(Tn.stromy),t.bld&&t.bld.traverse(I=>I.layers.set(I.userData.most?0:Tn.domy)))}mouths(t){let e=t.filter(a=>a[6]===2);if(!e.length)return e;let n=t.filter(a=>a[6]!==2),i=(a,l)=>n.some(c=>Math.hypot(c[0]-a,c[1]-l)<.5||Math.hypot(c[2]-a,c[3]-l)<.5),r=[];for(let a of e)i(a[0],a[1])&&r.push([a[0],a[1]]),i(a[2],a[3])&&r.push([a[2],a[3]]);let o=a=>Math.min(1e9,...r.map(l=>Math.hypot((a[0]+a[2])/2-l[0],(a[1]+a[3])/2-l[1])));return e.filter(a=>o(a)<130).sort((a,l)=>o(a)-o(l)).slice(0,8)}hit(t,e,n,i,r,o,a=1.3){let l=Math.min(t,i)-a,c=Math.max(t,i)+a,h=Math.min(n,o)-a,u=Math.max(n,o)+a,p=[];for(let g=Math.floor(l/bt);g<=Math.floor(c/bt);g++)for(let m=Math.floor(h/bt);m<=Math.floor(u/bt);m++){let d=this.ch.get(g+","+m);if(d)for(let v of d.hs)v.x1>l&&v.x0<c&&v.z1>h&&v.z0<u&&p.push(v)}for(let g of this.world.buildings)g.c[0]+g.r>l&&g.c[0]-g.r<c&&g.c[1]+g.r>h&&g.c[1]-g.r<u&&p.push(g.box||(g.box={g:g.pts.flat().concat(g.pts[0]),n:g.pts.length,top:g.y+Math.max(1,g.l)*3.5+5.5}));if(!p.length)return!1;let x=Math.hypot(i-t,r-e,o-n),f=Math.ceil(x/.8);for(let g=0;g<=f;g++){let m=g/f,d=t+(i-t)*m,v=e+(r-e)*m,y=n+(o-n)*m;for(let _ of p){if(v>_.top+.8)continue;let T=!1,M=!1,E=_.g;for(let w=0;w<_.n;w++){let S=E[2*w],b=E[2*w+1],C=E[2*w+2],U=E[2*w+3];b>y!=U>y&&d<(C-S)*(y-b)/(U-b)+S&&(T=!T);let I=C-S,R=U-b,F=Math.max(0,Math.min(1,((d-S)*I+(y-b)*R)/(I*I+R*R||1e-9)));Math.hypot(S+I*F-d,b+R*F-y)<a&&(M=!0)}if(T||M)return!0}}return!1}farInit(){let t=this.fN=401,e=new se,n=[];this.fU=new Float32Array(t);for(let i=0;i<t;i++){let r=i/(t-1)*2-1;this.fU[i]=Math.sign(r)*(7e3*Math.abs(r)+29e3*r*r)}e.setAttribute("position",new Fe(new Float32Array(t*t*3),3)),e.setAttribute("normal",new Fe(new Float32Array(t*t*3),3));for(let i=0;i<t-1;i++)for(let r=0;r<t-1;r++){let o=i*t+r;n.push(o,o+t,o+1,o+1,o+t,o+t+1)}e.setIndex(n),this.far=new Gt(e,lv()),this.far.frustumCulled=!1,this.far.visible=!1,this.scene.add(this.far),this.fC=null,this.fJob=null}farUpdate(t,e){if(this.fJob){let c=performance.now();for(;performance.now()-c<(this.fast?40:3);)if(this.fJob.next().done){this.fJob=null;break}return}let n=Math.round(t/1500)*1500,i=Math.round(e/1500)*1500;if(this.fC&&this.fC[0]===n&&this.fC[1]===i&&!this.fRe)return;let r=this.t,o=[],a=[],l=!1;for(let[c,h,u,p]of[[10,36e3,o,"dem"],[12,9e3,o,"dem"],[12,9e3,a,"vec"],[9,36e3,a,"vec"]])for(let x=Math.floor(r.tx(n-h,c));x<=Math.floor(r.tx(n+h,c));x++)for(let f=Math.floor(r.ty(i-h,c));f<=Math.floor(r.ty(i+h,c));f++){let g=r[p](c,x,f);u.push(g),g.ok||(l=!0)}l||(this.fC=[n,i],this.fRe=!1,this.fJob=this.farBuild(n,i,a))}*farBuild(t,e,n){let i=this.fN,r=this.fU,o=this.t,a={};for(let[M,E,w]of[[9,36e3,1024],[12,9e3,2048]]){let S=document.createElement("canvas");S.width=S.height=w;let b=S.getContext("2d",{willReadFrequently:!0}),C=w/(2*E),U={fill(){},save(){},restore(){},clip(){},transform(){},fillRect(){}};b.fillStyle="#5a7030",b.fillRect(0,0,w,w),b.setTransform(C,0,0,C,(E-t)*C,(E-e)*C);let I=P=>n.filter(L=>L.ok===1&&L.z===M).flatMap(L=>L.data[P]||[]),R=(P,L)=>{b.fillStyle=L,b.fill(Mi(P),"evenodd")},F=0;for(let P of I("landuse"))P.t===3&&(P.c==="residential"?R(P,"#76784f"):(P.c==="industrial"||P.c==="quarry"||P.c==="commercial")&&R(P,"#98948a"));yield;for(let P of I("landcover"))P.t===3&&P.c==="farmland"&&(M===12?ih(b,U,P,Math.max(t-E,P.x0),Math.max(e-E,P.z0),Math.min(2*E,Math.max(P.x1-P.x0,P.z1-P.z0)),!1):R(P,["#8a8a42","#96904c","#6f7f36"][Math.abs(Math.round(P.x0))%3]),++F%40===0&&(yield));yield;for(let P of I("landcover"))P.t===3&&(P.c==="wood"?R(P,"#2a3a1c"):P.c==="rock"&&R(P,"#8b877c"));if(yield,M===12){b.lineCap="round";for(let P of I("transportation"))P.t===2&&Re[P.c]>=5&&P.b!=="tunnel"&&(b.strokeStyle="#77756e",b.lineWidth=Math.max(9,Re[P.c]),b.stroke(Mi(P)));for(let P of I("waterway"))P.t===2&&P.c==="river"&&(b.strokeStyle="#0000ff",b.lineWidth=12,b.stroke(Mi(P)))}for(let P of I("water"))P.t===3&&R(P,"#0000ff");yield,a[M]={c:S,d:b.getImageData(0,0,w,w).data,R:E,S:w},yield}let l=(M,E,w)=>{let S=Math.min(M.S-1,Math.max(0,Math.floor((E-t+M.R)/(2*M.R)*M.S)));return(Math.min(M.S-1,Math.max(0,Math.floor((w-e+M.R)/(2*M.R)*M.S)))*M.S+S)*4},c=new Float32Array(i*i),h=new Float64Array(i),u=new Float64Array(i);for(let M=0;M<i;M++)h[M]=o.tx(t+r[M],10)*512-.5,u[M]=o.tx(t+r[M],12)*512-.5;let p=(M,E,w)=>{let S=Math.floor(E),b=Math.floor(w),C=E-S,U=w-b,I=(R,F)=>{let P=o.d.get(M+"/"+(R>>9)+"/"+(F>>9));return P&&P.ok===1?P.data.h[(F&511)*512+(R&511)]:NaN};return(I(S,b)*(1-C)+I(S+1,b)*C)*(1-U)+(I(S,b+1)*(1-C)+I(S+1,b+1)*C)*U};for(let M=0;M<i;M++){let E=e+r[M],w=o.ty(E,10)*512-.5,S=o.ty(E,12)*512-.5;for(let b=0;b<i;b++){let C=Math.abs(r[b])<8800&&Math.abs(r[M])<8800,U=C?p(12,u[b],S):p(10,h[b],w);U!==U&&(U=p(10,h[b],w)),U!==U&&(U=0);let I=C?a[12]:a[9],R=l(I,t+r[b],E);I.d[R]===42&&I.d[R+1]===58&&(U+=9+be(b+t,M+e)%5),c[M*i+b]=U}M%6===5&&(yield)}let x=this.far.geometry,f=x.attributes.position.array.slice(),g=x.attributes.normal.array.slice();for(let M=0;M<i;M++){for(let E=0;E<i;E++){let w=M*i+E,S=Math.max(0,E-1),b=Math.min(i-1,E+1),C=Math.max(0,M-1),U=Math.min(i-1,M+1),I=(c[M*i+S]-c[M*i+b])/(r[b]-r[S]),R=(c[C*i+E]-c[U*i+E])/(r[U]-r[C]),F=Math.hypot(I,1,R),P=Math.hypot(r[E],r[M]);f[3*w]=r[E],f[3*w+1]=c[w]-2-P*P/12742e3,f[3*w+2]=r[M],g[3*w]=I/F,g[3*w+1]=1/F,g[3*w+2]=R/F}M%40===39&&(yield)}let m=[],d=(M,E)=>{let w=P=>{let L=Math.abs(P),A=(-7e3+Math.sqrt(7e3*7e3+4*29e3*L))/58e3;return(Math.sign(P)*A+1)/2*(i-1)},S=w(M),b=w(E),C=Math.min(i-2,Math.floor(S)),U=Math.min(i-2,Math.floor(b)),I=S-C,R=b-U,F=U*i+C;return(c[F]*(1-I)+c[F+1]*I)*(1-R)+(c[F+i]*(1-I)+c[F+i+1]*I)*R},v=this.full?7500:5500,y=this.full?34:40,_=[];if(this.dens>.6)for(let M=-Math.floor(v/y)*y;M<v;M+=y){for(let E=-Math.floor(v/y)*y;E<v;E+=y){let w=be(Math.round((t+E)/y),Math.round((e+M)/y)),S=E+w%y,b=M+(w>>>8)%y,C=l(a[12],t+S,e+b),U=a[12].d,I=S*S+b*b;if(I>v*v)continue;if(U[C]===118&&U[C+1]===120){(w>>>6)%10<7&&_.push([S,d(S,b)-2.6-I/12742e3,b,(w>>>3)%628/100,(w>>>9)%100/100,(w>>>13)%100/100,.8+(w>>>17)%60/100]);continue}if(U[C]!==42||U[C+1]!==58||I>25e6&&w%2)continue;let R=d(S,b)-13-(S*S+b*b)/12742e3;m.push([t+S,R,e+b,(F=>(Math.sin((t+S)*.006+1.3)+Math.cos((e+b)*.0075))*.29+.5<F.p?F.i[(w>>>4)%F.i.length]:F.l[(w>>>4)%F.l.length])(this.kraj(t+S,e+b,R+13)),1.25+(w>>>12)%60/100,w%628/100,.7+(w>>>16)%30/100])}Math.round(M/y)%20===0&&(yield)}this.farT&&(this.scene.remove(this.farT),this.farT.geometry.dispose()),this.farT=this.trees.impostors(m,t,e,!0),this.farT.position.set(t,0,e),this.scene.add(this.farT),this.vrstvy&&this.farT.layers.set(Tn.stromy),this.farH&&(this.scene.remove(this.farH),this.farH.geometry.dispose());{let M=new _i,E=new Float32Array(_.length*4),w=new Float32Array(_.length*4);_.forEach((S,b)=>{E.set(S.slice(0,4),b*4),w.set([S[4],S[5],0,S[6]],b*4)}),M.setAttribute("position",this.fh.p),M.setAttribute("normal",this.fh.n),M.setAttribute("ro",this.fh.c),M.setAttribute("ia",new mn(E,4)),M.setAttribute("ib",new mn(w,4)),M.instanceCount=_.length,this.farH=new Gt(M,this.fh.m),this.farH.frustumCulled=!1,this.farH.position.set(t,0,e),this.scene.add(this.farH)}let T=M=>{let E=new Oe(M);return E.colorSpace=Me,E.anisotropy=8,E};for(let[M,E]of[[Be.uFa,12],[Be.uFb,9]])M.value&&M.value.dispose(),M.value=T(a[E].c);Be.uFc.value.set(t,e),x.attributes.position.array.set(f),x.attributes.normal.array.set(g);for(let M of["position","normal"])x.attributes[M].needsUpdate=!0;this.far.position.set(t,0,e),this.far.visible=!0}lodOf(t,e){let n=this.full?[340,1e3]:[420,900],i=60;return e===0&&t<n[0]+i||t<n[0]?0:e===1&&t<n[1]+i||t<n[1]?1:2}eff(t,e,n){let i=n;for(let r of this.way||[]){if(r[2]>(this.ah||0))break;let o=Math.hypot(t-r[0],e-r[1]);o<420&&(i=Math.min(i,o+Math.max(0,r[2]-(this.full?850:500))))}return i}update(t,e,n,i){Be.uT.value+=i,Be.uSun.value.copy(n.dir),Be.uSunC.value.copy(n.u.sunC.value),Be.uZen.value.copy(n.u.zen.value),Be.uHor.value.copy(n.u.hor.value),Be.uNight.value=n.night,Be.uSvit.value=gf(n.hour??12),mf(n.night),Be.uCam.value.copy(t);let r=Math.ceil(this.range/bt)+1,o=Math.floor(e.x/bt),a=Math.floor(e.z/bt),l=[],c=this.range-40,h=0;for(let g=-r;g<=r;g++)for(let m=-r;m<=r;m++){let d=(o+g+.5)*bt,v=(a+m+.5)*bt,y=Math.hypot(d-e.x,v-e.z);if(y>this.range+100)continue;let _=this.ch.get(o+g+","+(a+m)),T=this.eff(d,v,y),M=this.lodOf(T,_?_.lod:-1);_?(_.G.visible=!0,_.lod!==M&&l.push([T+(M>_.lod?12e3:T<900?700:2500),o+g,a+m,M])):(h++,c=Math.min(c,Math.max(0,y-145)),l.push([T,o+g,a+m,M]))}let u=new Set;for(let g of this.way||[]){if(g[2]>this.ah){g[2]%900===0&&(this.t.vec(14,Math.floor(this.t.tx(g[0],14)),Math.floor(this.t.ty(g[1],14))),this.t.dem(14,Math.floor(this.t.tx(g[0],14)),Math.floor(this.t.ty(g[1],14))));continue}for(let m=-2;m<=2;m++)for(let d=-2;d<=2;d++){let v=Math.floor(g[0]/bt)+m,y=Math.floor(g[1]/bt)+d,_=v+","+y;if(u.has(_))continue;let T=Math.hypot((v+.5)*bt-e.x,(y+.5)*bt-e.z);if(T<=this.range+100)continue;u.add(_);let M=this.ch.get(_);M?M.G.visible=!1:l.push([T+1500,v,y,2])}}l.sort((g,m)=>g[0]-m[0]);let p=performance.now(),x=this.fast?60:5,f=0;for(let[,g,m,d]of l)if(this.build(g,m,d)&&f++,performance.now()-p>x)break;this.miss=h,Be.uHole.value=Math.max(0,c),this.trees.u.uHole.value=Be.uHole.value;for(let[g,m]of this.ch)Math.hypot((m.cx+.5)*bt-e.x,(m.cz+.5)*bt-e.z)>this.range+350&&!u.has(g)&&(this.drop(m),this.ch.delete(g));this.farUpdate(e.x,e.z),(this.pr=(this.pr||0)+i)>10&&(this.pr=0,this.t.prune(e.x,e.z,4.6)),f&&(this.trees.last=null)}osmKrytie(t){Be.uOsmK.value=t}reset(){for(let t of this.ch.values())this.drop(t);this.ch.clear()}ready(t){return this.miss===0||this.miss<12}};function fv(s,t){let e=s.setTransform.bind(s),n=s.fillRect.bind(s),i=!0;return new Proxy(s,{get(r,o){if(o==="setTransform")return(l,c,h,u,p,x)=>{i=l===1&&p===0,e(l*t,c*t,h*t,u*t,p*t,x*t)};let a=r[o];return typeof a=="function"?a.bind(r):a},set(r,o,a){return r[o]=a,!0}})}var Vf=[[.33,.1,.05],[.3,.085,.045],[.26,.09,.05],[.36,.13,.07],[.17,.1,.07]],dv=[[.1,.095,.09],[.13,.05,.035],[.07,.085,.075],[.16,.12,.09],[.24,.075,.045],[.09,.075,.065]],Gf=[[.7,.66,.54],[.74,.7,.62],[.68,.56,.34],[.62,.55,.4],[.72,.62,.44],[.56,.6,.5]],Wf=[[.62,.55,.4],[.66,.62,.54],[.55,.47,.33],[.6,.44,.32],[.5,.53,.44],[.68,.66,.6],[.58,.5,.42],[.45,.36,.28]],pv=[[.24,.075,.045],[.19,.06,.04],[.1,.095,.09],[.16,.09,.06],[.28,.1,.055]];function mv(s,t,e,n,i,r,o,a,l,c,h,u){let p=be(Math.round(i*2),Math.round(r*2)),x=1+p%97,f=u||(c.p>.7&&c.m[0]!==11&&p%6===0?[.24,.13,.07]:c.m[0]===11||c.p<.1?Gf[p%Gf.length]:Wf[p%Wf.length]),g=c.p>.7&&c.m[0]!==11,m=g?dv:c.p<.1||c.m[0]===11?Vf:pv,d=m[(p>>>4)%m.length],v=0,y=1e9,_=-1e9,T=0,M=1,E=0;for(let F=0;F<e;F++){let P=t[2*F],L=t[2*F+1],A=t[2*F+2],k=t[2*F+3],G=Math.hypot(A-P,k-L),W=l(P,L);v+=P*k-A*L,y=Math.min(y,W),_=Math.max(_,W),G>T&&(T=G,M=(A-P)/G,E=(k-L)/G)}let w=v>0?1:-1;if(v=Math.abs(v)/2,v<8)return 0;let S=v<420&&n<=9&&e<=14,b=v<28?2.4:n<=5.01?S?3.3+p%3*1.3:4.5+p%3:S?n-1.5:n,C=y-.6,U=Math.max(_,y+.3)+b,I=(F,P,L,A,k,G,W)=>{let K=[P[0]-F[0],P[1]-F[1],P[2]-F[2]],tt=[L[0]-F[0],L[1]-F[1],L[2]-F[2]],B=[K[1]*tt[2]-K[2]*tt[1],K[2]*tt[0]-K[0]*tt[2],K[0]*tt[1]-K[1]*tt[0]],Q=Math.hypot(...B)||1;for(let[Y,j]of[[F,k],[P,G],[L,W]])s.p.push(Y[0]-o,Y[1],Y[2]-a),s.n.push(B[0]/Q,B[1]/Q,B[2]/Q),s.c.push(...A),s.u.push(...j)};for(let F=0;F<e;F++){let P=[t[2*F],t[2*F+1]],L=[t[2*F+2],t[2*F+3]];w>0&&([P,L]=[L,P]);let A=Math.hypot(L[0]-P[0],L[1]-P[1]),k=Math.max(1,Math.round(A/2.9))*2.9,G=C-_,W=v<28||A<2.2?0:x,K=[[P[0],C,P[1]],[L[0],C,L[1]],[L[0],U,L[1]],[P[0],U,P[1]]],tt=[[0,G,W],[k,G,W],[k,b,W],[0,b,W]];I(K[0],K[1],K[2],f,tt[0],tt[1],tt[2]),I(K[0],K[2],K[3],f,tt[0],tt[2],tt[3])}let R=[0,0,0];if(S){let F=1e9,P=-1e9,L=1e9,A=-1e9;for(let he=0;he<e;he++){let Ot=t[2*he]*M+t[2*he+1]*E,Wt=-t[2*he]*E+t[2*he+1]*M;F=Math.min(F,Ot),P=Math.max(P,Ot),L=Math.min(L,Wt),A=Math.max(A,Wt)}A-L>P-F&&([M,E]=[-E,M],[F,P,L,A]=[L,A,-P,-F]);let k=v<28?.25:.5,G=(A-L)/2*((g?.86:m===Vf?.55:.62)+p%4*.09),W=(L+A)/2,K=(A-L)/2+k,tt=k*G/((A-L)/2),B=(he,Ot,Wt)=>[he*M-Ot*E,Wt,he*E+Ot*M],Q=p%5===0?Math.min(K,(P-F)/2):0,Y=B(F-(Q?-Q:k),W,U+G),j=B(P+(Q?-Q:k),W,U+G),lt=B(F-k,W-K,U-tt),dt=B(P+k,W-K,U-tt),pt=B(F-k,W+K,U-tt),yt=B(P+k,W+K,U-tt),Pt=[0,0,0],qt=[0,K,0];I(dt,lt,Y,d,Pt,Pt,qt),I(dt,Y,j,d,Pt,qt,qt),I(pt,yt,j,d,Pt,Pt,qt),I(pt,j,Y,d,Pt,qt,qt);let q=[.3,.27,.22];if(I(lt,dt,j,q,R,R,R),I(lt,j,Y,q,R,R,R),I(yt,pt,Y,q,R,R,R),I(yt,Y,j,q,R,R,R),Q)I(lt,pt,Y,d,Pt,Pt,qt),I(yt,dt,j,d,Pt,Pt,qt);else{let he=B(F,W-K+k,U),Ot=B(F,W+K-k,U),Wt=B(F,W,U+G-.02),kt=B(P,W-K+k,U),de=B(P,W+K-k,U),Ht=B(P,W,U+G-.02);I(he,Ot,Wt,f,R,R,R),I(de,kt,Ht,f,R,R,R)}if(v>60){let[he,,Ot]=B((F+P)/2+1.2,W+K*.35,0),Wt=U+G*.5;Xf(I,he,Ot,.32,Wt,U+G+.7,[.3,.13,.09])}}else{let F=[];for(let L=0;L<e;L++)F.push(new ie(t[2*L],t[2*L+1]));let P=v>1500?[.3,.31,.32]:[.24,.235,.225];for(let L of os.triangulateShape(F,[])){let A=L.map(G=>[F[G].x,U-.02,F[G].y]);(A[1][0]-A[0][0])*(A[2][2]-A[0][2])-(A[1][2]-A[0][2])*(A[2][0]-A[0][0])>0?I(A[0],A[2],A[1],P,R,R,R):I(A[0],A[1],A[2],P,R,R,R)}}if(h&&v>60){let[F,P]=[i+M*T*.42,r+E*T*.42],L=U+13;Xf(I,F,P,2.4,C,L,[.68,.65,.56]);let A=2.8;for(let[k,G,W,K]of[[-A,-A,A,-A],[A,-A,A,A],[A,A,-A,A],[-A,A,-A,-A]])I([F+W,L,P+K],[F+k,L,P+G],[F,L+11,P],[.12,.17,.13],R,R,R)}return S?U+3.2:U}function Xf(s,t,e,n,i,r,o){let a=[0,0,0];for(let[c,h,u,p]of[[-n,-n,n,-n],[n,-n,n,n],[n,n,-n,n],[-n,n,-n,-n]]){let x=[t+u,i,e+p],f=[t+c,i,e+h],g=[t+c,r,e+h],m=[t+u,r,e+p];s(x,f,g,o,a,a,a),s(x,g,m,o,a,a,a)}let l=(c,h)=>[t+c*n,r,e+h*n];s(l(-1,-1),l(-1,1),l(1,1),o,a,a,a),s(l(-1,-1),l(1,1),l(1,-1),o,a,a,a)}var Gr=[{l:4.2},{l:4.7},{l:5.6},{l:8.5},{l:11.8}],us=[15330028,12172738,2764081,6120555,10231583,2047866,3104575,13218426,8006172,4157338],hs=16777215,Nn=1054235,gv=855310,Kn=1776670;function wa(s,t,e,n=.32){for(let i of[-1,1])for(let r of e)s.rod([i*(t-.2),n,r],[i*(t+.005),n,r],n,gv,14),s.rod([i*(t+.005),n,r],[i*(t+.012),n,r],n*.6,9343636,10)}function gh(s,t,e,n,i=0){let r=t.length;for(let a=0;a<r;a++){let[l,c]=t[a],[h,u]=t[(a+1)%r],p=x=>e-i*Math.max(0,x-.9);s.quad([-p(c),c,l],[-p(u),u,h],[p(u),u,h],[p(c),c,l],n)}let o=[t.reduce((a,l)=>a+l[0],0)/r,t.reduce((a,l)=>a+l[1],0)/r];for(let a of[-1,1])for(let l=0;l<r;l++){let[c,h]=t[l],[u,p]=t[(l+1)%r],x=d=>a*(e-i*Math.max(0,d-.9)),f=[x(h),h,c],g=[x(p),p,u],m=[x(o[1]),o[1],o[0]];a>0?s.tri(m,f,g,n):s.tri(m,g,f,n)}}function Zf(s){let t=new ge,e=s?2.35:2.1,n=.88,i=s?e-.12:e-.35;gh(t,[[-e,.32],[-e,.68],[-e+.12,.8],[-.98,.98],[e-.06,1],[e,.75],[e,.32]],n,hs),gh(t,[[-1,.95],[-.32,1.42],[i-.55,1.46],[i,.98]],n-.03,hs,.24);let r=(o,a,l)=>[l*(n-.02-.24*Math.max(0,a-.9)),a,o];for(let o of[-1,1]){let a=[r(-.86,1.01,o),r(i-.14,1.01,o),r(i-.6,1.38,o),r(-.32,1.38,o)];o>0?t.quad(a[1],a[0],a[3],a[2],Nn):t.quad(...a,Nn),t.box(o*(n-.05),1.18,.32,.06,.4,.06,hs),t.box(o*(n+.06),1.03,-.72,.14,.1,.08,Kn)}t.quad([.74,1.01,-.95],[-.74,1.01,-.95],[-.68,1.385,-.4],[.68,1.385,-.4],Nn),t.quad([-.72,1.03,i+0],[.72,1.03,i+0],[.66,1.4,i-.52],[-.66,1.4,i-.52],Nn),t.box(0,.36,-e,1.7,.16,.08,Kn).box(0,.36,e,1.7,.16,.08,Kn).box(0,.56,-e-.005,.8,.12,.03,Kn).box(0,.5,e+.01,.5,.11,.02,hs);for(let o of[-1,1])t.box(o*.66,.66,-e+0,.32,.13,.06,16053486).box(o*.7,.78,e-.02,.24,.16,.06,11541524);return wa(t,n,[-1.32,1.3]),t.build()}function xv(){let s=new ge,t=.98;gh(s,[[-2.8,.4],[-2.8,.95],[-2.2,1.25],[-1.55,2.2],[2.75,2.25],[2.8,.4]],t,hs),s.quad([.86,1.32,-2.17],[-.86,1.32,-2.17],[-.84,2.08,-1.65],[.84,2.08,-1.65],Nn);for(let e of[-1,1])s.box(e*.985,1.68,-1.05,.02,.56,.8,Nn).box(e*1.08,1.45,-1.75,.16,.3,.1,Kn).box(e*.75,.86,-2.79,.3,.2,.06,16053486).box(e*.88,1.15,2.8,.14,.5,.04,11541524);return s.box(0,.45,-2.8,1.9,.25,.1,Kn).box(0,.45,2.8,1.9,.2,.1,Kn),wa(s,t,[-1.85,1.75],.35),s.build()}function vv(){let s=new ge;s.box(0,2.15,.95,2.45,2.5,6.3,15263972).box(0,.85,.6,.9,.2,7,Kn).box(0,1.75,-3.35,2.3,2.1,1.7,hs).box(0,2.15,-4.21,2.05,.85,.04,Nn).box(0,.75,-4.2,2.3,.35,.12,Kn);for(let t of[-1,1])s.box(t*1.16,2.1,-3.55,.02,.7,.8,Nn).box(t*1.3,2.1,-4.1,.2,.5,.12,Kn).box(t*.85,.98,-4.23,.35,.18,.05,16053486).box(t*1,.9,4.12,.3,.16,.05,11541524);return wa(s,1.2,[-3.2,1.9,2.95],.48),s.build()}function yv(){let s=new ge,t=1.27;s.box(0,1.75,0,2.54,2.75,11.8,hs).box(0,.45,0,2.5,.2,11.7,Kn).box(0,1.95,-5.905,2.3,1.5,.03,Nn).box(0,2.1,5.905,2.1,1.1,.03,Nn).box(0,2.92,-5.91,1.5,.24,.03,14191134);for(let e of[-1,1]){for(let n=0;n<7;n++)s.box(e*1.275,2.1,-4.6+n*1.55,.02,1.05,1.4,Nn);s.box(e*1,.85,-5.91,.35,.2,.04,16053486).box(e*1.1,1,5.91,.2,.4,.04,11541524)}for(let e of[-4.9,.6])s.box(1.28,1.6,e,.025,2.1,1.1,Nn);return wa(s,t,[-3.3,2.7],.48),s.build()}var cr=class{constructor(t,e,n=!0){this.scene=t,this.max=e,this.mat=new gn({vertexColors:!0,roughness:.35,metalness:.25}),this.m=[Zf(!1),Zf(!0),xv(),vv(),yv()].map(o=>{let a=new wn(o,this.mat,e);return a.count=0,a.frustumCulled=!1,a.castShadow=n,a.receiveShadow=!0,a.setColorAt(0,new zt(1,1,1)),t.add(a),a});let i=new ge;for(let o of[-1,1])i.box(o*.66,.66,0,.3,.14,.02,16774095);let r=new ge;for(let o of[-1,1])r.box(o*.7,.8,0,.24,.14,.02,16720400);this.lm=[i,r].map(o=>{let a=new wn(o.build(),new Le({vertexColors:!0,fog:!1}),e*2);return a.count=0,a.frustumCulled=!1,t.add(a),a}),this.sv=pf(t,e),this._m=new te,this._q=new ke,this._e=new Ye(0,0,0,"YXZ"),this._p=new X,this._1=new X(1,1,1),this._c=new zt}draw(t,e,n,i,r){this.sv.zac(e,n);let o=this.m.map(()=>0),a=new X,l=0;for(let c of t){if(o[c.k]>=this.max)continue;let h=o[c.k]++,u=this.m[c.k];if(this._q.setFromEuler(this._e.set(c.p||0,c.a,0)),this._m.compose(this._p.set(c.x-e,c.y,c.z-n),this._q,this._1),u.setMatrixAt(h,this._m),u.setColorAt(h,this._c.setHex(c.c)),i&&!c.off&&l<this.max*2){let p=Gr[c.k].l/2+.03,x=-Math.sin(c.a),f=-Math.cos(c.a),g=r?r.x-c.x:1,m=r?r.z-c.z:1;g*g+m*m<14e5&&(this._m.compose(a.set(c.x-e+x*p,c.y,c.z-n+f*p),this._q,this._1),this.sv.auto(this._m,c.x-e,c.y+(c.k>1?.2:0),c.z-n,x,f,p+.05,g,m));for(let[d,v]of[[0,1],[1,-1]])this._m.compose(a.set(c.x-e+x*p*v,c.y+(c.k>1?.2:0),c.z-n+f*p*v),this._q,this._1),this.lm[d].setMatrixAt(l,this._m);l++}}this.sv.hotovo(),this.m.forEach((c,h)=>{c.count=o[h],c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0}),this.lm.forEach(c=>{c.count=l,c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0})}clear(){this.sv.zac(0,0),this.sv.hotovo();for(let t of[...this.m,...this.lm])t.count=0}};var _v={green:[.36,.47,.3],yellow:[.66,.56,.3],white:[.72,.71,.67],red:[.5,.2,.15],blue:[.3,.4,.55],brown:[.4,.3,.2],grey:[.5,.5,.49],gray:[.5,.5,.49],orange:[.68,.42,.22],pink:[.68,.5,.47],beige:[.66,.6,.48]},Ta=class{constructor(t,e,n){Object.assign(this,{scene:t,net:e,land:n}),this.d=new Map,n.okolie=this,this.fl=new cr(t,60)}reset(){for(let t of this.d.values())t.G&&this.scene.remove(t.G);this.d.clear(),this.fl.clear(),this.land.extra=null,this.land.over=[]}near(t,e,n,i){let r=[];for(let o in t){if(this.d.has(o))continue;let a=this.net.stations.find(h=>h.name===o);if(!a||Math.hypot(a.x-e,a.z-n)>i)continue;let l={},c=this.net.gen;this.d.set(o,l),r.push(fetch(t[o]).then(h=>{if(!h.ok)throw new Error(h.status);return h.json()}).then(h=>{c===this.net.gen&&this.d.get(o)===l&&(l.d=h,this.prep(l,h))}).catch(()=>{l.bad=!0}))}return Promise.all(r)}obnov(){for(let t of this.d.values())t.G&&(this.scene.remove(t.G),t.G.traverse(e=>e.geometry&&e.geometry.dispose()),t.G=null,t.vr=0)}xy(t){return[this.net.X(t[0]),this.net.Z(t[1])]}prep(t,e){let n=this.land.extra||(this.land.extra={landuse:[],transportation:[]}),i=(r,o,a)=>{let l=new Float32Array(r.length*2),c=1e9,h=-1e9,u=1e9,p=-1e9;return r.forEach((x,f)=>{l[2*f]=x[0],l[2*f+1]=x[1],c=Math.min(c,x[0]),h=Math.max(h,x[0]),u=Math.min(u,x[1]),p=Math.max(p,x[1])}),{t:o,c:a,s:"",b:"",h:0,r:[l],x0:c,x1:h,z0:u,z1:p}};for(let r of e.parkoviska||[])n.landuse.push(i(r.p.map(o=>this.xy(o)),3,r.povrch==="strk"?"parking_strk":"parking"));for(let r of e.chodniky||[])n.transportation.push(i(r.p.map(o=>this.xy(o)),2,"chodnik"));for(let r of e.budovy||[]){let[o,a]=this.xy(r.p);this.land.over.push({x:o,z:a,farba:_v[r.farba],h:r.poschodia?r.poschodia*3:0})}}build(t){let e=t.d,n=this.net.stations.find(f=>f.name===e.nazov),i=t.G=new Ie,r=new ge,o=n.x,a=n.z,l=(f,g)=>this.land.y(f,g,0),c=[],h=f=>{let[g,m]=this.xy(f);return[g,l(g,m),m]};i.position.set(o,0,a),t.cars=[],t.ed=[];let u=(f,g,m,d,v,y)=>{let _=this.land.up&&this.land.up.skr(f,g,d);return _||t.ed.push({d:f,x:g,y:m-.2,z:d,r:v,h:y}),!_};for(let f of e.parkoviska||[]){let g=f.p.map(S=>this.xy(S)),m=g.length-1,d=0,v=[1,0],y=g[0];for(let S=0;S<m;S++){let b=g[S+1][0]-g[S][0],C=g[S+1][1]-g[S][1],U=Math.hypot(b,C);U>d&&(d=U,v=[b/U,C/U],y=g[S])}let _=[-v[1],v[0]],T=(S,b)=>{let C=!1;for(let U=0;U<m;U++){let[I,R]=g[U],[F,P]=g[U+1];R>b!=P>b&&S<(F-I)*(b-R)/(P-R)+I&&(C=!C)}return C},M=Je(be(Math.round(g[0][0]),Math.round(g[0][1]))),E=0,w=f.auta??55;for(let S of[1,-1])for(let b=3;b<60;b+=E++%2?11:5.6){let C=!1;for(let U=1.6;U<d-1;U+=2.75){let I=y[0]+v[0]*U+_[0]*b*S,R=y[1]+v[1]*U+_[1]*b*S,F=(P,L)=>T(I+v[0]*P+_[0]*L,R+v[1]*P+_[1]*L);if(F(1,2.3)&&F(-1,2.3)&&F(1,-2.3)&&F(-1,-2.3)){if(C=!0,f.povrch!=="strk"&&!f.bezCiar)for(let P of[-1.37,1.37]){let L=[I+v[0]*P,R+v[1]*P],A=[_[0]*2.4,_[1]*2.4],k=[v[0]*.06,v[1]*.06],G=(K,tt)=>{let B=L[0]+A[0]*K+k[0]*tt,Q=L[1]+A[1]*K+k[1]*tt;return[B-o,l(B,Q)+.03,Q-a]},W=[G(-1,-1),G(1,-1),G(1,1),G(-1,1)];r.quad(...W,14211282),r.quad(...W.reverse(),14211282)}if(M()<.62&&t.cars.length<55&&w-- >0){let P=M();t.cars.push({k:P<.5?0:P<.9?1:2,x:I+(M()-.5)*.3,z:R+(M()-.5)*.5,y:l(I,R)+.02,a:Math.atan2(-_[0],-_[1])+(M()<.75?0:Math.PI)+(M()-.5)*.05,c:us[M()*us.length|0],off:!0})}}}if(!C&&b>14)break}}for(let f of e.zastavky||[]){let[g,m,d]=h(f.p);if(!u("zastavka",g,m,d,1.6,2.9))continue;let v=g-o,y=d-a;r.rod([v,m-.2,y],[v,m+2.7,y],.04,9409944).box(v,m+2.45,y,.5,.5,.04,15254044).box(v,m+1.5,y+.03,.42,.6,.03,15921900),r.box(v+1.9,m+.45,y,1.6,.06,.4,9067052).box(v+1.3,m+.2,y,.08,.5,.36,3817283).box(v+2.5,m+.2,y,.08,.5,.36,3817283)}let p=(e.stlpy||[]).map(f=>{let g=h(f.p);return u("stlp",g[0],g[1],g[2],.6,9.7)&&(r.rod([g[0]-o,g[1]-.5,g[2]-a],[g[0]-o,g[1]+9.5,g[2]-a],.13,9275259,8).box(g[0]-o,g[1]+9.1,g[2]-a,1.7,.1,.1,7040880),f.trafo&&r.box(g[0]-o,g[1]+6.4,g[2]-a,1,1.1,.8,8225670)),g});for(let f of e.vedenia||[]){let g=f.map(m=>this.xy(m));for(let m=1;m<g.length;m++)for(let d of[-.7,0,.7]){let v=g[m-1],y=g[m],_=l(v[0],v[1])+9.2,T=l(y[0],y[1])+9.2;if(Math.hypot(v[0]-o,v[1]-a)>900)continue;let M=null;for(let E=0;E<=8;E++){let w=E/8,S=[v[0]+(y[0]-v[0])*w+d-o,_+(T-_)*w-4*.9*w*(1-w),v[1]+(y[1]-v[1])*w-a];M&&c.push(...M,...S),M=S}}}for(let f of e.kontajnery||[]){let[g,m,d]=h(f);u("kontajner",g,m,d,2.2,1.6)&&[3111482,2843304,14200862].forEach((v,y)=>r.box(g-o+y*1.35,m+.65,d-a,1.15,1.3,1,v).box(g-o+y*1.35,m+1.34,d-a,1.2,.1,1.05,2829872))}for(let f of e.prechody||[]){let[g,m]=this.xy(f),d=this.net.yNear(g,m,6);if(d===null)continue;let v=this.net.around(g,m,6).sort((_,T)=>this.net.constructor.segDist(_,g,m)-this.net.constructor.segDist(T,g,m))[0],y=Math.atan2(v[4]-v[2],v[5]-v[3]);r.box(g-o,d-.09,m-a,1.36,.16,2.2,9407621,y);for(let _ of[-1.2,1.2])r.box(g-o+Math.cos(y)*_,d-.09,m-a-Math.sin(y)*_,.8,.16,2.2,9407621,y)}for(let f of e.budovy||[])if(f.n){let[g,m]=this.xy(f.p),d=null,v=12;for(let M of this.land.ch.values())for(let E of M.hs){let w=Math.hypot((E.x0+E.x1)/2-g,(E.z0+E.z1)/2-m);w<v&&(v=w,d=E)}if(!d)continue;let y=null;for(let M=0;M<d.n;M++){let E=[d.g[2*M],d.g[2*M+1]],w=[d.g[2*M+2],d.g[2*M+3]],S=Math.hypot(w[0]-E[0],w[1]-E[1]);if(S<5)continue;let b=(E[0]+w[0])/2,C=(E[1]+w[1])/2,U=(w[1]-E[1])/S,I=-(w[0]-E[0])/S;(b-(d.x0+d.x1)/2)*U+(C-(d.z0+d.z1)/2)*I<0&&(U=-U,I=-I);let R=this.land.at(b+U*6,C+I*6),F=S*.1+(R&&R[1]+R[2]+R[3]<200?5:0)+(Math.hypot(b-o,C-a)<Math.hypot(g-o,m-a)?1:0);(!y||F>y.sc)&&(y={sc:F,mx:b,mz:C,nx:U,nz:I,l:S})}if(!y)continue;let _=Math.min(y.l*.7,1.4+f.n.length*.17,6),T=new Gt(new an(_,_*.15+.25),rr(f.n,{bg:"#f2efe4",fg:"#22301f",h:Math.round(1024*(_*.15+.25)/_)}));T.position.set(y.mx+y.nx*.14-o,l(y.mx+y.nx,y.mz+y.nz)+2.95,y.mz+y.nz*.14-a),T.rotation.y=Math.atan2(y.nx,y.nz),i.add(T)}let x=new Gt(r.build(),this.land.deckM);if(x.castShadow=x.receiveShadow=!0,i.add(x),c.length){let f=new se;f.setAttribute("position",new Et(c,3)),i.add(new Bi(f,new yi({color:2763304})))}for(let f of t.cars)t.ed.push({d:"auto",x:f.x,y:f.y,z:f.z,r:1.6,h:1.6});this.scene.add(i),this.fl.draw(t.cars,o,a,!1)}update(t){for(let[e,n]of this.d){if(!n.d)continue;let i=this.net.stations.find(o=>o.name===e),r=Math.hypot(i.x-t.x,i.z-t.z);!n.G&&r<2100&&[[0,0],[150,0],[-150,0],[0,150],[0,-150]].every(([o,a])=>this.land.at(i.x+o,i.z+a))?this.build(n):n.G&&(n.G.visible=r<2300)}}};var xh={motorway:[31,2.6,2.6],trunk:[25,2.2,2],primary:[21,1.8,1.7],secondary:[19,1.7,1.2],tertiary:[15,1.6,.9],minor:[10.5,1.4,.32],service:[6,1,.1]},Wr=1e3,Mv=[0,900,1800],Aa=class{constructor(t,e,n,i,r){Object.assign(this,{scene:t,net:e,world:n,land:i,snd:r}),this.fl=new cr(t,230),this.max=90,this.reset();let o=new ge;for(let l=0;l<8;l++)o.box(-.3-l*.55-.27,0,0,.55,.11,.05,l%2?16052972:12854813);o.box(.35,0,0,.6,.22,.12,3027509),this.armG=o.build();let a=new ge;a.box(0,.45,0,.36,1.5,.36,12172477).box(0,1.24,0,.44,.08,.44,5593435),this.postG=a.build(),this.lampG=new Xs(.11,16),this.red=new Le({color:16720914,fog:!1}),this.off=new Le({color:2755850})}reset(){this.cars=[],this.lines=[],this.keys="";for(let t of this.groups||[])this.scene.remove(t.G);this.groups=[],this.gn=-1,this.t=0,this.fl&&this.fl.clear()}roads(t){this.C=this.spots(t);let e=this.land.t,n=[...e.v.values()].filter(l=>l.z===14&&l.ok===1),i=n.map(l=>l.x+"/"+l.y).sort().join()+"|"+this.world.crossings.length;if(i===this.keys&&Math.hypot(t.x-this.lx,t.z-this.lz)<250)return;this.keys=i,this.lx=t.x,this.lz=t.z;let r=new Map(this.lines.map(l=>[l.g,l])),o=[];for(let l of n)for(let c of l.data.transportation||[])if(!(c.t!==2||!xh[c.c]||c.b==="tunnel"||!this.C.some(h=>!(c.x1<h[0]-Wr||c.x0>h[0]+Wr||c.z1<h[1]-Wr||c.z0>h[1]+Wr))))for(let h of c.r){let u=r.get(h);if(!u){let p=h.length/2,x=[0];for(let f=1;f<p;f++)x.push(x[f-1]+Math.hypot(h[2*f]-h[2*f-2],h[2*f+1]-h[2*f-1]));if(x[p-1]<12)continue;u={g:h,n:p,s:x,len:x[p-1],c:c.c,k:xh[c.c],f:c,id:o.length}}u.x=[],o.push(u)}this.lines=o;for(let l of this.cars)o.includes(l.l)||(l.dead=!0);for(let l of this.groups)for(let c of o){let h=9,u=0;for(let p=1;p<c.n;p++){let x=c.g[2*p-2],f=c.g[2*p-1],g=c.g[2*p]-x,m=c.g[2*p+1]-f,d=Math.max(0,Math.min(1,((l.x-x)*g+(l.z-f)*m)/(g*g+m*m||1e-9))),v=Math.hypot(x+g*d-l.x,f+m*d-l.z);v<h&&(h=v,u=c.s[p-1]+(c.s[p]-c.s[p-1])*d)}h<7&&c.x.push({G:l,s:u})}this.W=[];let a=0;for(let l of o){let c=1e9;for(let h of this.way||[]){if(h[2]>2700)break;for(let u=0;u<l.n;u+=Math.max(1,l.n>>3))c=Math.min(c,Math.hypot(l.g[2*u]-h[0],l.g[2*u+1]-h[1]))}a+=l.len*l.k[2]*(c<350?2.6:1),this.W.push(a)}this.want=Math.min(this.max,Math.round(a/260))}spots(t){let e=[[t.x,t.z]];for(let n of Mv)if(n){let i=(this.way||[]).find(r=>r[2]===n);i&&e.push(i)}return e}inside(t,e,n=1){return this.C.some(i=>Math.hypot(t-i[0],e-i[1])<Wr*n)}pt(t,e,n={}){let i=1;for(;i<t.n-1&&t.s[i]<e;)i++;let r=t.s[i]-t.s[i-1]||1e-9,o=(e-t.s[i-1])/r,a=t.g[2*i-2],l=t.g[2*i-1];return n.tx=(t.g[2*i]-a)/r,n.tz=(t.g[2*i+1]-l)/r,n.x=a+n.tx*r*o,n.z=l+n.tz*r*o,n}spawn(t,e,n,i,r){e.f.o&&(i=e.f.o);let o=Math.random(),a=e.k[0]>14?o<.42?0:o<.78?1:o<.88?2:o<.97?3:4:o<.5?0:o<.9?1:2,l={l:e,s:n,d:i,k:a,v:r??e.k[0]*.8,f:.85+Math.random()*.3,c:a===3?us[Math.random()*6|0]:a===4?[15330028,2056090,12728860][Math.random()*3|0]:us[Math.random()*us.length|0],a:null,lp:e.f.o&&xh[e.c][1]>2&&Math.random()<.3?-1:1};return this.cars.push(l),l}fill(t,e){for(let n=0;n<24&&this.cars.length<this.want;n++){let i=Math.random()*this.W[this.W.length-1],r=this.lines[this.W.findIndex(h=>h>=i)];if(!r)return;let o=Math.random()*r.len,a=r.f.o||(Math.random()<.5?1:-1),l=this.pt(r,o),c=Math.hypot(l.x-t.x,l.z-t.z);!this.inside(l.x,l.z)||!e&&c<750||this.cars.some(h=>h.l===r&&h.d===a&&Math.abs(h.s-o)<16)||r.x.some(h=>Math.abs(h.s-o)<18)||this.spawn(t,r,o,a)}}crossings(){if(this.gn===this.world.crossings.length)return;this.gn=this.world.crossings.length;for(let n of this.groups)this.scene.remove(n.G);this.groups=[];let t=this.world.crossings.filter(n=>!n.track),e=new Set;for(let n of t){if(e.has(n))continue;let i=[n];e.add(n);for(let h=0;h<i.length;h++)for(let u of t)!e.has(u)&&Math.hypot(u.x-i[h].x,u.z-i[h].z)<14&&(e.add(u),i.push(u));let r=n.u,o=i.reduce((h,u)=>h+u.x,0)/i.length,a=i.reduce((h,u)=>h+u.z,0)/i.length,l=i.reduce((h,u)=>h+u.y,0)/i.length,c=i.map(h=>(h.x-o)*r[0]+(h.z-a)*r[1]);this.groups.push({m:i,u:r,x:o,z:a,y:l,a:Math.min(...c),b:Math.max(...c),w:n.w,bar:i.some(h=>h.bar),k:0,closed:!1,sk:Math.max(.45,Math.min(...i.map(h=>{let u=this.net.at(h.e,h.s);return Math.abs(-u.tx*r[1]+u.tz*r[0])})))})}this.keys=""}gear(t){let e=t.G=new Ie;e.position.set(t.x,t.y,t.z),t.arms=[],t.lamps=[];let n=[-t.u[1],t.u[0]],i=this.world.m.stat;for(let r of[-1,1]){let o=(r<0?t.a:t.b)+r*5.4/t.sk,a=t.w/2+.75,l=t.u[0]*o+n[0]*a*-r,c=t.u[1]*o+n[1]*a*-r,h=Math.atan2(t.u[0]*r,t.u[1]*r);if(this.net.near(t.x+l,t.z+c,4)<2.4)continue;if(t.bar){let p=new Gt(this.postG,i);p.position.set(l,-.35,c),p.rotation.y=h,p.castShadow=!0;let x=new Gt(this.armG,i),f=new Ie;f.position.set(l+t.u[0]*r*.24,.78,c+t.u[1]*r*.24),f.rotation.y=h+Math.PI,x.castShadow=!0,f.add(x),f.scale.setScalar(1),x.scale.x=Math.min(1.35,(t.w/2+.5)/4.4+.25),t.arms.push([x,1]),e.add(p,f)}for(let p of[-.16,.16]){let x=new Gt(this.lampG,this.off);x.position.set(l+t.u[0]*r*.26+n[0]*p+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.26+n[1]*p+(t.bar?n[1]*-r*.7:0)),x.rotation.y=h,t.lamps.push(x),e.add(x)}let u=new ge;u.rod([l+(t.bar?n[0]*-r*.7:0),-.7,c+(t.bar?n[1]*-r*.7:0)],[l+(t.bar?n[0]*-r*.7:0),2.4,c+(t.bar?n[1]*-r*.7:0)],.05,14211282).box(l+t.u[0]*r*.2+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.2+(t.bar?n[1]*-r*.7:0),.68,.4,.08,1513755,h),e.add(new Gt(u.build(),i))}this.scene.add(e)}guard(t,e,n){let i=new Map;for(let c of t.path){if(c.d0>1600)break;i.set(c.e,c)}let r=new Set([t.front.e,t.rear.e]),o=Math.abs(t.v),a=!1,l=t.ext&&t.ext.length?t.veh.concat(...t.ext.map(c=>c.veh)):t.veh;for(let c of this.groups){let h=Math.hypot(c.x-e.x,c.z-e.z);if(h>2200){c.G&&(this.scene.remove(c.G),c.G=null),c.closed=!1,c.k=0;continue}c.G||this.gear(c);let u=1e9,p=!1;for(let v of c.m){let y=i.get(v.e);if(y){let _=y.d0+(v.s-y.from)*y.sign;_>-2&&(u=Math.min(u,_))}}for(let v of t.ext||[])for(let y of c.m){let _=v.path.get(y.e);if(_&&v.v>.6){let T=_.d0+(y.s-_.from)*_.sign;T>-2&&T<Math.max(120,v.v*34)&&(p=!0)}}let f=l.some(v=>Math.hypot(v[0]-c.x,v[1]-c.z)<v[2]+(c.b-c.a))||p||u<1e8&&(o>.6?u<Math.max(120,o*34):u<(c.closed?260:45));f&&!c.closed?(c.closed=!0,(c.bar||o>.6)&&this.queue(c,e)):!f&&c.closed&&(c.closed=!1),c.k+=Math.max(-n/5,Math.min(n/7,(c.closed?1:0)-c.k));let g=c.k*c.k*(3-2*c.k);for(let[v]of c.arms)v.rotation.z=-(1-g)*1.45;let m=c.closed||c.k>.05,d=Math.floor(this.t*1.9)%2;c.lamps.forEach((v,y)=>{v.material=m&&y%2===d?this.red:this.off}),m&&h<60&&(a=Math.max(a||0,(1-h/60)**1.5))}a&&(this.bt=(this.bt||0)+n)>.52&&(this.bt=0,this.snd.bell(a*.5))}queue(t,e){if(!(Math.hypot(t.x-e.x,t.z-e.z)<200)){for(let n of this.lines)for(let i of n.x)if(i.G===t)for(let r of n.f.o?[n.f.o]:[1,-1]){let o=n.k[2]>.5?1+(Math.random()*4|0):Math.random()<.5?1:0;for(let a=0;a<o&&this.cars.length<220;a++){let l=(r>0?-t.a:t.b)+7.4/t.sk+2.2+a*7.4,c=i.s-r*(Math.abs(l)+0);c>2&&c<n.len-2&&!this.cars.some(h=>h.l===n&&h.d===r&&Math.abs(h.s-c)<6.6)&&this.spawn(e,n,c,r,0)}}}}hop(t){let e=t.l,n=this.pt(e,t.d>0?e.len:0),i=n.tx*t.d,r=n.tz*t.d,o=null;for(let a of this.lines){if(a===e&&e.len<60)continue;let l=a.f;if(!(n.x<l.x0-6||n.x>l.x1+6||n.z<l.z0-6||n.z>l.z1+6))for(let c=1;c<a.n;c++){let h=a.g[2*c-2],u=a.g[2*c-1],p=a.g[2*c]-h,x=a.g[2*c+1]-u,f=Math.hypot(p,x)||1e-9,g=Math.max(0,Math.min(1,((n.x-h)*p+(n.z-u)*x)/(f*f))),m=Math.hypot(h+p*g-n.x,u+x*g-n.z);if(m>5)continue;let d=a.s[c-1]+f*g;for(let v of[1,-1]){if(a.f.o&&a.f.o!==v||a===e&&Math.abs(d-(t.d>0?e.len:0))<8||(v>0?d>a.len-6:d<6))continue;let y=(p/f*i+x/f*r)*v;if(y<-.5)continue;let _=y+Math.random()*.9+a.k[2]*.15-m*.1;(!o||_>o.sc)&&(o={sc:_,q:a,s:d,d:v})}}}return o?(t.l=o.q,t.s=o.s,t.d=o.d,t.turn=1,!0):!1}ground(t,e){let n=t.l.f,i;if(n.b==="bridge"&&(i=this.land.mosty.vyska(n,e.x,e.z)),i=i??this.land.y(e.x,e.z,null),i===null)return null;for(let r of t.l.x){let o=t.s-r.s;if(Math.abs(o)>26)continue;let a=-1e9;for(let l of r.G.m){let c=Math.abs((e.x-l.x)*r.G.u[0]+(e.z-l.z)*r.G.u[1]),h=l.sk||1,u=1.9/h,p=7.5/h;c<p&&(a=Math.max(a,l.y-(c<u?.012:.012+(c-u)/(p-u)*.6)))}a>i&&(i=a)}return i+.02}update(t,e,n,i){if(this.t+=n,this.crossings(),this.roads(t),this.guard(e,t,n),!this.lines.length){this.fl.clear();return}this.fill(t,!this.cars.length);let r=new Map;for(let c of this.cars){let h=c.l.id*2+(c.d>0?1:0);r.has(h)||r.set(h,[]),r.get(h).push(c)}let o={},a={};for(let c of r.values())c.sort((h,u)=>(u.s-h.s)*h.d);for(let c of r.values())for(let h=0;h<c.length;h++){let u=c[h],p=u.l,x=1e9,f=0;if(h){let v=c[h-1];x=(v.s-u.s)*u.d-(Gr[v.k].l+Gr[u.k].l)/2,f=v.v}for(let v of p.x)if(v.G.closed){let y=u.d*1>0?-v.G.a:v.G.b,_=(v.s-u.s)*u.d-Math.abs(y)-6.9/v.G.sk-Gr[u.k].l/2;_>-3&&_<x&&(x=Math.max(0,_),f=0)}let g=p.k[0]*u.f*(u.turn>0?.45:1),m=2+u.v*1.2+u.v*(u.v-f)/4.5,d=1.7*(1-(u.v/g)**4-(x<200?(Math.max(2,m)/Math.max(.3,x))**2:0));u.v=Math.max(0,u.v+Math.max(-7,d)*n),u.turn>0&&(u.turn-=n*.6),u.s+=u.v*u.d*n,(u.s>p.len||u.s<0)&&(this.hop(u)||(u.dead=!0))}let l=[];for(let c of this.cars){if(c.dead)continue;if(this.pt(c.l,Math.max(0,Math.min(c.l.len,c.s)),o),!this.inside(o.x,o.z,1.15)){c.dead=!0;continue}let h=c.l.f.o&&c.l.k[1]<2?0:c.l.k[1]*(c.l.f.o?c.lp:1),u=o.tx*c.d,p=o.tz*c.d,x=o.x-p*h,f=o.z+u*h,g=Math.atan2(-u,-p),m=this.ground(c,o);if(m===null)continue;c.a===null&&(c.a=g,c.x=x,c.z=f,c.y=m);let d=g-c.a;for(;d>Math.PI;)d-=6.283185;for(;d<-Math.PI;)d+=6.283185;let v=1-Math.exp(-n*(2+c.v*.5));c.a+=d*v;let y=Math.hypot(x-c.x,f-c.z)>14?1:1-Math.exp(-n*7);c.x+=(x-c.x)*y+u*c.v*n*(1-y),c.z+=(f-c.z)*y+p*c.v*n*(1-y);let _=m-c.y;c.p=(c.p||0)*.9+.1*(c.v>1&&n>0?Math.max(-.15,Math.min(.15,Math.atan2(_*y,c.v*n||1))):0),c.y+=_*y,l.push(c)}this.cars=this.cars.filter(c=>!c.dead),this.fl.draw(l,Math.round(t.x/200)*200,Math.round(t.z/200)*200,i>.4,t)}};var vh=1.25;var $f=11736347,Ra=15787724;var i_=[.75,.5].map(s=>new gn({vertexColors:!0,roughness:s,metalness:.25}));var jf=650,bv=1.3,Jf=1.41,yh=11.2,Sv=[15251606,14460547,15779494,13209450,14921868,11039053],Ev=[2759700,4861984,7031340,11569744,1446415,10131088,8010268],wv=[3099243,9187119,4153157,13222836,4472892,12024372,6965874,2783878,14276303,8007498,5529706,12886586],Tv=[2371658,2829102,4997688,3820131,7038038],Pa=s=>{let t=new zt(s);return[t.r,t.g,t.b]},Kf=Sv.map(Pa),Qf=Ev.map(Pa),td=wv.map(Pa),ed=Tv.map(Pa);function Av(){let s=[],t=[],e=[],n=new X,i=new X,r=(u,p,x,f)=>{u=u.index?u.toNonIndexed():u;let g=new ne().getNormalMatrix(p),m=u.attributes.position,d=u.attributes.normal;for(let v=0;v<m.count;v++)n.fromBufferAttribute(m,v).applyMatrix4(p),i.fromBufferAttribute(d,v).applyMatrix3(g).normalize(),s.push(n.x,n.y,n.z),t.push(i.x,i.y,i.z),e.push(x,f)},o=()=>new te,a=(u,p,x,f,g,m,d,v,y=8,_=6)=>r(new qs(1,y,_),o().makeScale(f,g,m).setPosition(u,p,x),d,v),l=(u,p,x,f,g,m,d=7)=>{let v=new X(...u),y=new X(...p),_=y.clone().sub(v),T=_.length();r(new Un(f,x,T,d,1,!0),o().compose(v.add(y).multiplyScalar(.5),new ke().setFromUnitVectors(new X(0,1,0),_.normalize()),new X(1,1,1)),g,m)},c=(u,p,x,f,g,m,d,v)=>r(new pn(f,g,m),o().setPosition(u,p,x),d,v);a(0,.93,0,.165,.13,.12,2,0),l([0,.9,0],[0,1.4,0],.155,.17,1,0,10),a(0,1.4,0,.205,.095,.11,1,0),l([0,1.42,0],[0,1.56,0],.052,.048,0,0,6),a(0,1.65,-.005,.08,.108,.095,0,0,10,8),a(0,1.64,-.1,.014,.02,.016,0,0,4,3),a(0,1.69,.018,.088,.088,.096,3,0),a(0,1.585,.055,.085,.14,.055,3,5);for(let u of[-1,1]){let p=u<0?1:2,x=u<0?3:4;l([u*.09,.9,0],[u*.09,.46,0],.09,.064,2,p),l([u*.09,.47,0],[u*.09,.06,.01],.064,.048,2,p),a(u*.09,.045,-.04,.048,.045,.13,4,p,6,4),a(u*.21,1.41,0,.066,.066,.066,1,x,6,4),l([u*.215,1.41,0],[u*.24,1.14,.01],.057,.047,1,x,6),l([u*.24,1.15,.01],[u*.235,.9,-.05],.047,.035,1,x,6),a(u*.235,.86,-.06,.035,.05,.037,0,x,5,4)}c(.36,.42,.16,.22,.56,.36,5,6),c(.36,.86,.3,.16,.34,.02,4,6),c(0,1.2,.2,.28,.42,.17,5,7);let h=new _i;return h.setAttribute("position",new Et(s,3)),h.setAttribute("normal",new Et(t,3)),h.setAttribute("ia",new Et(e,2)),h}var nd="attribute vec2 ia; attribute vec4 im; attribute vec4 iw; attribute vec3 c1,c2,c3,c0; varying vec3 vPo; vec3 kyv(vec3 p,float y,float a){ p.y-=y; float c=cos(a),s=sin(a); p=vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c); p.y+=y; return p; } vec3 otoc(vec3 p){ float c=cos(im.w),s=sin(im.w); return vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c); }",id="vec3 q=position; { float a=sin(iw.x)*0.52*iw.y, k=ia.y; if(k==1.0) q=kyv(q,0.88,a); else if(k==2.0) q=kyv(q,0.88,-a); else if(k==3.0) q=kyv(q,1.41,-a*0.85); else if(k==4.0) q=kyv(q,1.41,mod(iw.z,4.0)>=2.0?-0.35:a*0.85); if(k==5.0&&mod(iw.z,2.0)<1.0) q=vec3(0.0,1.6,0.0); if(k==6.0&&mod(iw.z,4.0)<2.0) q=vec3(0.0,0.9,0.0); if(k==7.0&&iw.z<4.0) q=vec3(0.0,1.2,0.0); q.y+=abs(sin(iw.x))*0.025*iw.y; q*=iw.w; } vec3 transformed=otoc(q)+im.xyz;";function Rv(){let s=new Ae;s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+nd).replace("#include <beginnormal_vertex>","vec3 objectNormal=otoc(normal);").replace("#include <begin_vertex>",id+" vPo=ia.x<0.5?c0:ia.x<1.5?c1:ia.x<2.5?c2:ia.x<3.5?c3:ia.x<4.5?vec3(0.02):c2*0.5+vec3(0.02,0.015,0.012);"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPo;`).replace("#include <color_fragment>","diffuseColor.rgb=vPo;")};let t=new Cr({depthPacking:Hl});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+nd).replace("#include <begin_vertex>",id+" vPo=vec3(0.0);")},[s,t]}function Cv(){let s=[],t=[],e=[],n=(r,o,a,l,c,h,u)=>{let p=new pn(l,c,h).toNonIndexed(),x=new zt(u);for(let f=0;f<p.attributes.position.count;f++)s.push(p.attributes.position.getX(f)+r,p.attributes.position.getY(f)+o,p.attributes.position.getZ(f)+a),t.push(p.attributes.normal.getX(f),p.attributes.normal.getY(f),p.attributes.normal.getZ(f)),e.push(x.r,x.g,x.b)};n(.012,1.02,0,.024,2.02,.8,2760985),n(.02,1.96,0,.03,.05,.5,16771512),n(.39,.5,.43,.76,.96,.04,$f),n(.39,1,.43,.76,.06,.045,Ra),n(.39,1.92,.43,.76,.16,.04,Ra);for(let r of[.06,.72])n(r,1.44,.43,.1,.84,.04,Ra);n(.39,1.44,.43,.56,.82,.015,2503739);let i=new se;return i.setAttribute("position",new Et(s,3)),i.setAttribute("normal",new Et(t,3)),i.setAttribute("color",new Et(e,3)),i}var Ca=class{constructor(t,e,n,i=180){Object.assign(this,{scene:t,world:e,net:n,max:i,L:[],st:new Map,vl:new Map,t:0,tS:0});let r=this.g=Av(),[o,a]=Rv();this.A={},this.N=220;for(let[h,u]of[["im",4],["iw",4],["c0",3],["c1",3],["c2",3],["c3",3]]){let p=this.A[h]=new mn(new Float32Array(this.N*u),u);p.setUsage(Ku),r.setAttribute(h,p)}r.instanceCount=0;let l=this.o=new Gt(r,o);l.customDepthMaterial=a,l.frustumCulled=!1,l.castShadow=!0,l.receiveShadow=!0,t.add(l);let c=this.dv=new wn(Cv(),new Ae({vertexColors:!0}),160);c.count=0,c.frustumCulled=!1,c.castShadow=!0,t.add(c),this.gen=-1}reset(){this.L=[],this.st.clear(),this.vl.clear(),this.g.instanceCount=0,this.dv.count=0}zap(t){this.on=t,this.o.visible=this.dv.visible=t,t||this.reset()}os(t){if(t.os)return t.os;let e=0,n=t.rows.map((i,r)=>{let o=(i[0]+i[2])/2,a=(i[1]+i[3])/2,l=Math.hypot(i[2]-i[0],i[3]-i[1])||1;if(r){let c=t.rows[r-1];e+=Math.hypot(o-(c[0]+c[2])/2,a-(c[1]+c[3])/2)}return{x:o,z:a,y:i[4]+.38,W:l,ax:(i[2]-i[0])/l,az:(i[3]-i[1])/l,s:e}});return t.os={O:n,L:e,W:n.reduce((i,r)=>i+r.W,0)/n.length}}miesto(t,e,n,i={}){let{O:r}=this.os(t),o=1;for(;o<r.length-1&&r[o].s<e;)o++;let a=r[o-1],l=r[o],c=(e-a.s)/(l.s-a.s||1),h=u=>a[u]+(l[u]-a[u])*c;return i.x=h("x")+h("ax")*n,i.z=h("z")+h("az")*n,i.y=h("y"),i}naPerone(t,e,n,i=.6){let{O:r}=this.os(t),o=null,a=1e9;for(let l=1;l<r.length;l++){let c=r[l-1],h=r[l],u=h.x-c.x,p=h.z-c.z,x=u*u+p*p||1,f=((e-c.x)*u+(n-c.z)*p)/x;if(f<-.05||f>1.05)continue;let g=c.x+u*f,m=c.z+p*f,d=Math.hypot(g-e,m-n);if(d<a){a=d;let v=c.W+(h.W-c.W)*f;d<v/2+i?o=[c.s+(h.s-c.s)*f,(e-g)*c.ax+(n-m)*c.az,v]:o=null}}return o}novy(t,e,n,i){let r=Math.random,o={p:t,u:e,o:n,stav:i,x:0,y:0,z:0,a:r()*6.28,v:0,f:r()*6,fl:(r()<.5?1:0)+(r()<.22?2:0)+(r()<.3?4:0),m:.93+r()*.13,r:bv*(.85+r()*.35),t:r()*9,k:0,c0:Kf[r()*Kf.length|0],c1:td[r()*td.length|0],c2:ed[r()*ed.length|0],c3:Qf[r()*Qf.length|0]};return this.L.push(o),this.miesto(t,e,n,o),o}cakaj(t){let{L:e,W:n}=this.os(t),i=Math.max(.15,n/2-.85),r=Math.random,o=(.45+r()*.55)*i*(r()<.5?-1:1),a=e*(.5+(r()+r()-1)*.42);return[Math.max(1.5,Math.min(e-1.5,a)),o]}stanice(t,e){let n=new Map;for(let o of this.world.platforms){let a=o.rows[o.rows.length>>1];o.rows.length<2||Math.hypot(a[0]-t.x,a[1]-t.z)>jf||this.os(o).W<1.2||this.os(o).L<12||(n.has(o.st)||n.set(o.st,[]),n.get(o.st).push(o))}let i=new Set([...n.values()].flat());this.L=this.L.filter(o=>i.has(o.p));let r=e<4.5||e>23?.2:e<6||e>20.5?.5:e>6.4&&e<8.5||e>14&&e<17.5?1.25:.85;for(let[o,a]of n){let l=this.net.stations[o],c=be(Math.round(l.lon/1e3),Math.round(l.lat/1e3)),h=Math.min(this.max*.55,Math.round((l.halt?6+c%9:10+a.length*6+c%14)*r)),u=!this.st.has(o),p=this.L.filter(x=>x.p.st===o&&(x.stav==="stoji"||x.stav==="prichod")).length;this.st.set(o,1);for(let x=p;x<(u?h:Math.min(h,p+2))&&this.L.length<this.max;x++){let f=a[Math.random()*a.length|0],[g,m]=this.cakaj(f);if(u)this.novy(f,g,m,"stoji");else{let d=this.os(f).L,v=this.novy(f,g<d/2?.3:d-.3,m*.6,"prichod");v.cu=g,v.co=m}}}for(let o of this.st.keys())n.has(o)||this.st.delete(o)}kBudove(t,e,n){let i=this.net.stations[t],r=this.world.buildings.filter(o=>o.st===t).sort((o,a)=>a.r-o.r)[0];return r?Math.hypot(r.c[0]-e,r.c[1]-n):Math.hypot(i.x-e,i.z-n)}dvere(t){let e=[],n=new X;for(let i of t.voz)if(!i.t.m.nakl){i.G.updateMatrixWorld(!0);for(let r of[-1,1])for(let o of[-1,1]){n.set(r*(Jf+.75),0,o*yh).applyMatrix4(i.G.matrixWorld);for(let a of this.world.platforms){let l=a.rows[a.rows.length>>1];if(Math.abs(l[0]-n.x)+Math.abs(l[1]-n.z)>this.os(a).L+60)continue;let c=this.naPerone(a,n.x,n.z,.9);if(!c||Math.abs(this.miesto(a,c[0],0).y-i.G.position.y)>1.2)continue;let h=Math.sign(c[1])||1,u=Math.max(0,c[2]/2-.45);e.push({w:i,s:r,e:o,p:a,u:c[0],o:Math.abs(c[1])>u?h*u:c[1],sg:h,rad:[],volne:0,von:0,tv:0,vsetci:0});break}}}return e}prah(t,e,n){let i=this._v||(this._v=new X),r=this.miesto(t.p,t.u,t.o,this._q||(this._q={}));i.set(t.s*.85,vh,t.e*yh).applyMatrix4(t.w.G.matrixWorld),n.x=r.x+(i.x-r.x)*e,n.z=r.z+(i.z-r.z)*e,n.y=r.y+(i.y-r.y)*Math.min(1,Math.max(0,e*1.5-.15))}vlaky(t,e,n){let i=new Set;for(let{id:r,v:o,V:a}of t){if(!a.voz.length||!a.osob&&a.osob!==void 0&&!a.voz.some(x=>!x.t.m.nakl))continue;let l=a.voz[a.voz.length>>1].G.position;if(Math.hypot(l.x-e.x,l.z-e.z)>jf+200)continue;if(o===void 0){let x=a.lp;o=x&&n>0?Math.hypot(l.x-x[0],l.z-x[1])/n:9,a.lp=[l.x,l.z],a.lv=o=(a.lv??o)*.85+o*.15}i.add(r);let c=this.vl.get(r);if(!(Math.abs(o)<.12)){c&&this.odchod(r,c);continue}if(c||this.vl.set(r,c={t:this.t,V:a,D:null}),c.D||this.t-c.t<1.2||(c.D=this.dvere(a),!c.D.length))continue;{let x=m=>{let d=new Set(c.D.filter(v=>v.s===m).map(v=>v.p));return d.size?this.L.filter(v=>d.has(v.p)).length+[...d].reduce((v,y)=>Math.max(v,this.os(y).W),0):-1},f=m=>{let d=c.D.find(y=>y.s===m);if(!d)return-1e6;let v=this.miesto(d.p,d.u,d.o,{});return x(m)-this.kBudove(d.p.st,v.x,v.z)*25},g=f(1)>=f(-1)?1:-1;c.D=c.D.filter(m=>m.s===g)}let u=new Set(c.D.map(x=>x.p)),p=this.net.stations[c.D[0].p.st].halt;for(let x of c.D)x.von=Math.random()<(p?.3:.6)?1+(Math.random()*(p?2:3.6)|0):0;for(let x of this.L)if(u.has(x.p)&&(x.stav==="stoji"||x.stav==="prichod")&&Math.random()<.88){let f=null,g=1e9;for(let m of c.D)if(m.p===x.p){let d=Math.abs(m.u-x.u)+m.rad.length*5;d<g&&(g=d,f=m)}f&&g<160&&(x.stav="kdveram",x.d=f,x.c=Math.random()*2.5,f.rad.push(x))}}for(let[r,o]of this.vl)i.has(r)||this.odchod(r,o)}hotovo(t){let e=this.vl.get(t);return!!e&&!!e.D&&!e.D.some(n=>n.von||n.rad.some(i=>Math.abs(i.u-n.u)<40))&&!this.L.some(n=>n.d&&e.D.includes(n.d)&&(n.stav==="dnu"||n.stav==="vystup"))}zatvor(t){let e=this.vl.get(t);e&&(this.odchod(t,e),e.D=[],this.vl.set(t,e))}odchod(t,e){this.vl.delete(t);for(let n of e.D||[])for(let i of n.rad)(i.stav==="kdveram"||i.stav==="rad")&&(i.stav="prichod",i.d=null,[i.cu,i.co]=this.cakaj(i.p));for(let n of this.L)(n.stav==="dnu"||n.stav==="vystup")&&(e.D||[]).includes(n.d)&&(n.k>.35?n.rip=1:(n.stav="prichod",n.d=null,[n.cu,n.co]=this.cakaj(n.p)))}chod(t,e,n,i){let r=e-t.u,o=this.os(t.p).W,a=Math.max(.1,o/2-.75),l=Math.abs(r)>2.2&&o>2.2?(n||t.o||1)>0?a:-a:n,c=l-t.o,h=Math.hypot(r,c);if(Math.abs(r)<.12&&Math.abs(n-t.o)<.12)return t.v=0,!0;let u=Math.min(t.r*i,h),p=h>.001?1/h:0,x=r*p,f=c*p;Math.abs(r)>2.2&&(f=Math.max(-.5,Math.min(.5,c)),x=Math.sign(r)*Math.sqrt(1-f*f));let g=t.x,m=t.z;return t.u+=x*u,t.o+=f*u,this.miesto(t.p,t.u,t.o,t),u>1e-5&&this.natoc(t,Math.atan2(-(t.x-g),-(t.z-m)),i*7),t.v=t.r,!1}natoc(t,e,n){let i=e-t.a;for(;i>Math.PI;)i-=6.283185;for(;i<-Math.PI;)i+=6.283185;t.a+=i*Math.min(1,n)}update(t,e,n,i=12){if(this.on!==!1){n=Math.min(n,.1),this.t+=n,this.gen!==this.net.gen&&(this.gen=this.net.gen,this.reset()),(this.tS-=n)<=0&&(this.tS=4,this.stanice(t,i)),this.vlaky(e||[],t,n);for(let r of this.vl.values())for(let o of r.D||[])if(r.L||(o.tv+=n),o.von&&this.t>o.volne&&this.L.length<this.N-5){o.von--,o.volne=this.t+1.3+Math.random()*.8;let a=this.novy(o.p,o.u,o.o,"vystup");a.d=o,a.k=1,this.prah(o,1,a)}for(let r of this.L){let o=r.x,a=r.z;if(r.v=0,r.stav==="stoji"){if((r.t-=n)<0)if(r.t=4+Math.random()*14,Math.random()<.3){let l=this.os(r.p).L;r.stav="prichod",r.cu=Math.max(1.5,Math.min(l-1.5,r.u+(Math.random()-.5)*12)),r.co=r.o}else r.ca=r.a+(Math.random()-.5)*2.4;r.ca!==void 0&&this.natoc(r,r.ca,n*2)}else if(r.stav==="prichod")this.chod(r,r.cu,r.co,n)&&(r.stav="stoji",r.t=3+Math.random()*10);else if(r.stav==="kdveram"||r.stav==="rad")if(r.c>0)r.c-=n;else{let l=r.d,c=l.rad.indexOf(r),h=.55+c*.62,u=(c%2?1:-1)*(c?.55:l.von?.8:0),p=this.os(r.p).W/2-.3,x=l.o-l.sg*h;this.chod(r,l.u+u,Math.max(-p,Math.min(p,x)),n)&&(r.stav="rad",this.prah(l,1,this._w||(this._w={})),this.natoc(r,Math.atan2(-(this._w.x-r.x),-(this._w.z-r.z)),n*5),c===0&&!l.von&&this.t>l.volne&&(r.stav="dnu",r.k=0,l.rad.shift(),l.volne=this.t+1.5,r.sx=r.x,r.sz=r.z))}else if(r.stav==="dnu"||r.stav==="vystup"){let l=r.stav==="dnu"?1:-1;if(r.k+=l*n*.62,r.rip&&(r.k=2),this.prah(r.d,Math.max(0,Math.min(1,r.k)),r),l>0&&r.k<.3){let c=1-r.k/.3;r.x+=(r.sx-r.x)*c,r.z+=(r.sz-r.z)*c}if(Math.hypot(r.x-o,r.z-a)>1e-4&&this.natoc(r,Math.atan2(-(r.x-o),-(r.z-a)),n*9),r.v=1,r.k>=1&&l>0&&(r.koniec=1),r.k<=0&&l<0){let{L:c}=this.os(r.p),h=this.net.stations[r.p.st],u=this.miesto(r.p,0,0,{}),p=this.miesto(r.p,c,0,{});r.stav="prec",r.u=r.d.u,r.o=r.d.o,r.cu=Math.hypot(u.x-h.x,u.z-h.z)<Math.hypot(p.x-h.x,p.z-h.z)?.2:c-.2,r.co=(Math.random()-.5)*this.os(r.p).W*.5,r.d=null}}else r.stav==="prec"&&this.chod(r,r.cu,r.co,n)&&(r.koniec=1);r.w=(r.w||0)+((r.v>0?1:0)-(r.w||0))*Math.min(1,n*8),r.f+=n*r.v*4.9}this.L=this.L.filter(r=>!r.koniec),this.kresli(t)}}kresli(t){let e=Math.round(t.x/200)*200,n=Math.round(t.z/200)*200,{im:i,iw:r,c0:o,c1:a,c2:l,c3:c}=this.A,h=0;for(let f of this.L){if(h>=this.N)break;i.setXYZW(h,f.x-e,f.y,f.z-n,f.a),r.setXYZW(h,f.f,f.w||0,f.fl,f.m),o.setXYZ(h,...f.c0),a.setXYZ(h,...f.c1),l.setXYZ(h,...f.c2),c.setXYZ(h,...f.c3),h++}this.g.instanceCount=h;for(let f of Object.values(this.A))f.needsUpdate=!0;this.o.position.set(e,0,n),this.o.visible=h>0&&this.on!==!1;let u=this._m||(this._m=new te),p=this._k||(this._k=new te),x=0;for(let f of this.vl.values())for(let g of f.D||[]){if(x>=160)break;let m=Math.min(1,g.tv*2.2);p.makeRotationY(g.s>0?0:Math.PI).scale(new X(Math.max(.05,m),1,1)).setPosition(g.s*Jf,vh-.06,g.e*yh),this.dv.setMatrixAt(x++,u.multiplyMatrices(g.w.G.matrixWorld,p))}this.dv.count=x,this.dv.instanceMatrix.needsUpdate=!0}};var tn=window.MYTN_CONFIG||{},Pe=!!tn.spravca,sd=tn.mapa||{},ln=document.getElementById("mytn-editor"),Qn={get(s,t){try{let e=JSON.parse(localStorage.getItem("mytned_"+s));return e===null?t:e}catch{return t}},set(s,t){try{localStorage.setItem("mytned_"+s,JSON.stringify(t))}catch{}}},Qe=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),rd=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),qi=(s,t=1)=>s.toFixed(t).replace(".",","),Xr=(s,t,e,n)=>s+" "+(s===1?t:s>1&&s<5?e:n);async function qr(s,t){let e=await fetch(tn.api+(s?"/"+s:""),t?{method:"POST",headers:{"Content-Type":"application/json","X-WP-Nonce":tn.nonce},body:JSON.stringify(t)}:{headers:{"X-WP-Nonce":tn.nonce},cache:"no-store"}),n=await e.json().catch(()=>({}));if(!e.ok){let i=new Error(e.status===403?"Prihl\xE1senie vypr\u0161alo. Obnov str\xE1nku a prihl\xE1s sa.":n.message||"Server neodpoved\xE1 ("+e.status+").");throw i.kod=e.status,i}return n}var Ia=[["osm","Mapa OSM",null],["kolaje","Ko\u013Eaje a priecestia",["kolaj","priecestie","most","cmost","tunel","zarazadlo"]],["trakcia","Trak\u010Dn\xE9 vedenie",["stoziar"]],["navestidla","N\xE1vestidl\xE1 a zna\u010Dky",["navestidlo","znacka"]],["stanice","Stanice a n\xE1stupi\u0161tia",["stanica","nastupiste","lavicka","lampast","tabula","pristresok","strecha","zastavka","stlp","kontajner","auto"]],["domy","Domy a lampy",["dom","lampa"]],["cesty","Cesty",null],["stromy","Stromy a tr\xE1va",["strom","balik"]],["premavka","Aut\xE1 a prem\xE1vka",null],["ludia","Cestuj\xFAci na n\xE1stupi\u0161tiach",null],["upravy","Moje \xFApravy",null]].filter(s=>Pe||s[0]!=="upravy"),_h={km:"Kilometrovn\xEDk",v:"R\xFDchlostn\xEDk",w:"Predzves\u0165 r\xFDchlosti",k:"V\xFDstra\u017En\xFD kol\xEDk",z:"Tabu\u013Eka pred zast\xE1vkou",s:"Sklonovn\xEDk"},La={m:"Hlavn\xE9 n\xE1vestidlo",d:"Predzves\u0165",s:"Zria\u010Fovacie n\xE1vestidlo"},Mh=["Smrek","Smrek vysok\xFD","Listnat\xFD strom","Listnat\xFD strom \u0161irok\xFD","Ker","Borovica","Breza","Smrek \u0161t\xEDhly","Topo\u013E","Dub alebo buk","V\u0155ba","Ag\xE1t","Smrekovec","Kosodrevina","Jed\u013Ea","Ovocn\xFD strom"],Pv=[["Stanica a n\xE1stupi\u0161tia",["stanica","nastupiste","lavicka","lampast","tabula","pristresok","strecha","zastavka","stlp","kontajner","auto"]],["Tra\u0165",["stoziar","priecestie","most","cmost","tunel","zarazadlo"]],["N\xE1vestidl\xE1",Object.keys(La).map(s=>"navestidlo:"+s)],["Zna\u010Dky pri trati",Object.keys(_h).map(s=>"znacka:"+s)],["Obec a krajina",["dom","lampa","balik"]],["Stromy a kry",Mh.map((s,t)=>"strom:"+t)]],Iv=s=>s.d==="strom"?"strom:"+s.druh:s.d==="znacka"?"znacka:"+s.zt:s.d==="navestidlo"?"navestidlo:"+s.kind:s.d,Lv=s=>{let[t,e]=s.split(":");return t==="strom"&&e!==void 0?Mh[e]||ii.strom:t==="znacka"&&e!==void 0?_h[e]||ii.znacka:t==="navestidlo"&&e!==void 0?La[e]||ii.navestidlo:ii[t]},od=s=>s?new Date(s*1e3).toLocaleString("sk-SK",{day:"numeric",month:"numeric",year:"numeric",hour:"2-digit",minute:"2-digit"}):"",ad=s=>s<950?Math.round(s/10)*10+" m":qi(s/1e3)+" km";ln.innerHTML='<div class="e-load"><b>Map editor</b><span>Na\u010D\xEDtavam mapu\u2026</span></div>';Promise.all([fetch(tn.track+"index.json"+(tn.trackVer||"")).then(s=>{if(!s.ok)throw new Error("ko\u013Eaje sa nena\u010D\xEDtali ("+s.status+")");return s.json()}),Pe?qr(""):{stv:{}}]).then(([s,t])=>Dv(s,t)).catch(s=>{ln.innerHTML='<div class="e-load"><b>Map editor</b><span>Editor sa nepodarilo spusti\u0165: '+Qe(s.message)+"</span></div>"});function Dv(s,t){ln.innerHTML=`<canvas class="e-cv"></canvas>
  <header class="e-top"><b>${Pe?"Map editor":"Mapa krajiny"}</b><div class="e-hl"><input type="search" placeholder="Stanica alebo s\xFAradnice" aria-label="H\u013Eada\u0165 stanicu" autocomplete="off"><div class="e-na" hidden></div></div>
    <span class="e-stav" role="status"></span>${Pe?'<button data-a="spat" title="Krok sp\xE4\u0165 (Ctrl+Z)">Sp\xE4\u0165</button><button data-a="znova" title="Znova (Ctrl+Y)">Znova</button><button data-a="historia">Hist\xF3ria</button>':""}<button data-a="pomoc" title="F1">Pomoc</button>${Pe?'<button class="hl" data-a="zverejni">Zverejni\u0165</button>':`<a class="e-hra hl" href="${Qe(tn.hraUrl)}">Do hry</a>`}</header>
  <aside class="e-vr"><h2>Vrstvy</h2><ul></ul><label class="e-op">Krytie mapy OSM<input type="range" min="10" max="100" step="5"></label><h2>Poh\u013Ead</h2><div class="e-po"><button data-a="zhora" title="T">Zhora</button><button data-a="sever" title="N">Na sever</button></div><label class="e-op">Hodina <output></output><input type="range" min="0" max="23.5" step="0.5" data-h></label></aside>
  <aside class="e-ob" aria-label="Zoznam stan\xEDc a objektov"></aside><div class="e-dole"><span data-k="pol"></span><span>\xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">prispievatelia OpenStreetMap</a>, Mapterhorn</span></div><div class="e-toast" role="status"></div><dialog class="e-dlg"></dialog>`;let e=z=>ln.querySelector(z),n=e(".e-cv"),i=e(".e-ob"),r=e(".e-dlg"),o=0,a=(z,H)=>{let V=e(".e-toast");V.textContent=z,V.className="e-toast on"+(H?" zle":""),clearTimeout(o),o=setTimeout(()=>{V.className="e-toast"},H?7e3:3500)},l;try{l=new Vo({canvas:n,antialias:!0,powerPreference:"high-performance"})}catch{ln.innerHTML='<div class="e-load"><b>Map editor</b><span>Prehliada\u010D nem\xE1 zapnut\xFA 3D grafiku (WebGL).</span></div>';return}l.toneMapping=Dl,l.toneMappingExposure=.92,l.shadowMap.enabled=!0,l.shadowMap.type=Il;let c=new Oi,h=new dn(50,1,.5,6e4),u=new Hi(s,tn.track,tn.trackVer),p=new na(l,c),x=new xa(c,u),f=new Ea(c,u,x,Rf()),g=f.trees=new fa(l,c),m=new ua(c,u,x.blocked.bind(x),f),d=new Ta(c,u,f),v=new Aa(c,u,x,f,{bell(){}}),y=new Ca(c,x,u),_={front:{e:-1},rear:{e:-1},v:0,path:[],ext:[],veh:[]},T=x.up=f.up=Pe?new Nr(u):new Nr(u,sd.stv,sd.url);x.vrstvy=f.vrstvy=!0,f.full=!0,f.dens=1.25,f.range=1300,x.range=1500,g.nearR=160,m.set(6,2),p.shadow(4096,110),p.tiene=!0,p.den=172,Sf("leto"),g.rok("leto"),m.rok();for(let z of g.types)z.leafM.layers.set(Tn.stromy),z.trunkM.layers.set(Tn.stromy);let M=Object.assign(Object.fromEntries(Ia.map(([z])=>[z,{on:z!=="osm",zam:!1}])),Qn.get("vrstvy",{})),E=Qn.get("hodina",12),w=Qn.get("osm",85),S=()=>{p.setHour(E),x.setNight(p.night),e(".e-vr output").textContent=Math.floor(E)+":"+(E%1?"30":"00")},b=new Map,C=(z,H,V)=>{let et=z+"/"+H+"/"+V,it=b.get(et);return it||(it=new Promise(mt=>{let rt=new Image;rt.crossOrigin="anonymous",rt.referrerPolicy="strict-origin-when-cross-origin",rt.onload=()=>mt(rt),rt.onerror=()=>{mt(null),b.delete(et)},rt.src=`https://tile.openstreetmap.org/${et}.png`}),b.set(et,it),b.size>500&&b.delete(b.keys().next().value)),it},U=z=>(u.raw.lon+z/u.raw.kx+180)/360,I=z=>(1-Math.asinh(Math.tan((u.raw.lat-z/u.raw.ky)*Math.PI/180))/Math.PI)/2;f.osm=(z,H,V)=>{let it=V?256:512,mt=document.createElement("canvas");mt.width=mt.height=it;let rt=new Oe(mt);if(rt.colorSpace=Me,rt.anisotropy=8,!M.osm.on)return rt.prazdna=!0,rt;let Mt=mt.getContext("2d"),Dt=V?17:18,Yt=2**Dt,re=U(z*200)*Yt,ze=U(z*200+200)*Yt,He=I(H*200)*Yt,Xe=I(H*200+200)*Yt;for(let nn=Math.floor(re);nn<=Math.floor(ze);nn++)for(let oi=Math.floor(He);oi<=Math.floor(Xe);oi++)C(Dt,nn,oi).then(Sh=>{if(!Sh)return;let Eh=it/(ze-re),wh=it/(Xe-He);Mt.drawImage(Sh,(nn-re)*Eh,(oi-He)*wh,Eh+.5,wh+.5),rt.needsUpdate=!0});return rt};let R=()=>{f.reset(),g.last=null},F=()=>{h.layers.enableAll(),y.on!==M.ludia.on&&y.zap(M.ludia.on),M.premavka.on||v.reset();for(let[z]of Ia)Tn[z]&&!M[z].on&&h.layers.disable(Tn[z]);f.osmKrytie(M.osm.on?w/100:0)},P=()=>{e(".e-vr ul").innerHTML=Ia.map(([z,H,V])=>`<li><label><input type="checkbox" data-v="${z}" ${M[z].on?"checked":""}>${H}</label>${V?`<button data-z="${z}" aria-pressed="${M[z].zam}" title="Zamknut\xE1 vrstva sa ned\xE1 vybra\u0165">${M[z].zam?"Zamknut\xE9":"Zamkn\xFA\u0165"}</button>`:""}</li>`).join(""),e(".e-op").hidden=!M.osm.on};e(".e-vr").addEventListener("change",z=>{let H=z.target.dataset.v;H&&(M[H].on=z.target.checked,Qn.set("vrstvy",M),f.bezCiest=!M.cesty.on,(H==="osm"||H==="cesty")&&R(),F(),P(),Vt&&!L(Vt.d)&&_t(null))}),e(".e-vr").addEventListener("input",z=>{z.target.type==="range"&&("h"in z.target.dataset?(E=+z.target.value,Qn.set("hodina",E),S()):(w=+z.target.value,Qn.set("osm",w),F()))}),e(".e-vr ul").addEventListener("click",z=>{let H=z.target.closest("[data-z]");if(!H)return;let V=M[H.dataset.z];V.zam=!V.zam,Qn.set("vrstvy",M),P(),Vt&&!L(Vt.d)&&_t(null)});let L=z=>{let H=Ia.find(V=>V[2]&&V[2].includes(z));return!!H&&M[H[0]].on&&!M[H[0]].zam},A=new X,k={d:260,yaw:.5,pitch:.75},G=!1,W=0,K=(z,H)=>{let V=f.at(z,H);return V?V[0]:u.yNear(z,H,400)??A.y};function tt(){let z=K(A.x,A.z);A.y+=(z-A.y)*.2;let H=Math.cos(k.pitch),V=h.position;V.set(A.x+Math.sin(k.yaw)*H*k.d,A.y+Math.sin(k.pitch)*k.d,A.z+Math.cos(k.yaw)*H*k.d);let et=K(V.x,V.z)+1.6;V.y<et&&(V.y=et),h.near=Math.max(.3,k.d/400),h.updateProjectionMatrix(),h.lookAt(A),h.updateMatrixWorld()}let B=(z,H)=>f.add(x.add(z,H));async function Q(z,H,V){let et=++W,it=null,mt=1e9;for(let rt of u.stations){let Mt=Math.hypot((rt.lon/1e7-z)*73,(rt.lat/1e7-H)*111);Mt<mt&&(mt=Mt,it=rt)}if(_t(null),V&&(k.d=V),!u.raw||Math.hypot(u.X(z*1e7),u.Z(H*1e7))>3e4){G=!1,ln.classList.add("cakaj"),u.setOrigin(it),x.reset(),m.clear(),d.reset(),v.reset(),y.reset();let rt=!0,Mt=u.X(z*1e7),Dt=u.Z(H*1e7),Yt=(re,ze)=>{rt&&(rt=!1,f.origin(u.raw)),B(re,ze)};if(await Promise.race([xt(Mt,Dt,4500),new Promise(re=>setTimeout(re,3e3))]),await Promise.all([u.load(Mt,Dt,4500,Yt),Promise.race([d.near(tn.okolia||{},Mt,Dt,9e3),new Promise(re=>setTimeout(re,3e3))])]),et!==W)return;if(ln.classList.remove("cakaj"),rt){a("Ko\u013Eaje v okol\xED sa nena\u010D\xEDtali, sk\xFAs to znova.",!0);return}Y.x=Mt,Y.z=Dt,G=!0,Ce.clear(),O()}A.set(u.X(z*1e7),0,u.Z(H*1e7)),A.y=K(A.x,A.z),g.last=null}let Y={x:1e9,z:0},j=new jo,lt=new ie,dt=(z,H,V,et=14)=>Array.from({length:et},(it,mt)=>[z+Math.cos(mt/et*6.2832)*V,H+Math.sin(mt/et*6.2832)*V]);function pt(z,H){let V=z.origin.x,et=z.origin.z,it=Math.hypot(z.direction.x,z.direction.z)||1e-6,mt=z.direction.x/it,rt=z.direction.z/it;return yt((Dt,Yt,re)=>{let ze=(Dt-V)*mt+(Yt-et)*rt;return ze>-re&&ze<H*it+re&&Math.abs((Dt-V)*rt-(Yt-et)*mt)<re},L)}function yt(z,H){let V=[];for(let et of x.loaded.values())for(let it of et.userData.ed||[])H(it.d)&&z(it.x,it.z,it.r+.6)&&V.push(it);if(H("nastupiste"))for(let et of x.platforms)for(let it=1;it<et.rows.length;it++){let mt=et.rows[it-1],rt=et.rows[it],Mt=(mt[0]+mt[2]+rt[0]+rt[2])/4,Dt=(mt[1]+mt[3]+rt[1]+rt[3])/4,Yt=Math.hypot(mt[0]-Mt,mt[1]-Dt)+1;z(Mt,Dt,Yt)&&V.push({d:"nastupiste",x:Mt,z:Dt,y:mt[4]-.6,r:Yt,h:1.1,pts:[[mt[0],mt[1]],[rt[0],rt[1]],[rt[2],rt[3]],[mt[2],mt[3]]],st:et.st,pl:et})}if(H("priecestie"))for(let et of x.crossings)z(et.x,et.z,5)&&V.push({d:"priecestie",x:et.x,z:et.z,y:et.y-.6,r:4,h:.9});for(let et of d.d.values())for(let it of et.G?et.ed||[]:[])H(it.d)&&z(it.x,it.z,it.r)&&V.push(it);for(let et of f.ch.values()){let it=(et.cx+.5)*200,mt=(et.cz+.5)*200;if(z(it,mt,150)){if(H("dom"))for(let rt of et.hs){let Mt=Math.hypot(rt.x1-rt.x0,rt.z1-rt.z0)/2;if(!(rt.ax===void 0||!z((rt.x0+rt.x1)/2,(rt.z0+rt.z1)/2,Mt))){if(!rt.ed){let Dt=f.y(rt.ax,rt.az),Yt=[];for(let re=0;re<rt.n;re++)Yt.push([rt.g[2*re],rt.g[2*re+1]]);rt.ed={d:"dom",x:rt.ax,z:rt.az,y:Dt-.5,r:Mt,h:Math.max(3,rt.top-Dt+.5),pts:Yt}}V.push(rt.ed)}}if(H("lampa"))for(let rt of et.lp||[])z(rt[0],rt[2],.8)&&V.push({d:"lampa",x:rt[0],z:rt[2],y:rt[1],r:.5,h:6.4});if(H("cmost"))for(let rt of et.mo||[]){let Mt=rt.B.length>>1,Dt=rt.B[Mt],Yt=Math.min(40,rt.L/2);z(Dt[0],Dt[1],Yt)&&V.push({d:"cmost",x:Dt[0],z:Dt[1],y:rt.Y[rt.na+Mt]-1.5,r:Math.max(4,Math.min(Yt,12)),h:2.8,dl:rt.L})}if(H("balik"))for(let rt of et.bal||[])z(rt[0],rt[2],1)&&V.push({d:"balik",x:rt[0],z:rt[2],y:rt[1]-.1,r:.9,h:1.6});if(H("strom"))for(let rt of et.trees||[]){let Mt=g.types[rt[3]],Dt=Math.max(.5,Mt.W*rt[4]*.32);z(rt[0],rt[2],Dt)&&V.push({d:"strom",x:rt[0],z:rt[2],y:rt[1],r:Dt,h:Mt.H*rt[4],druh:rt[3]})}}}return V}function Pt(z,H,V){let et=new Set;return yt((it,mt)=>Math.hypot(it-z,mt-H)<V,it=>it!=="kolaj").filter(it=>!it.pl||!et.has(it.pl)&&et.add(it.pl)).map(it=>({q:it,m:Math.hypot(it.x-z,it.z-H)})).sort((it,mt)=>it.m-mt.m)}function qt(z){let H=.5,V=new X,et=0;for(let it=0;it<900&&H<6e3;it++){z.at(H,V);let mt=f.at(V.x,V.z),rt=V.y-(mt?mt[0]:A.y);if(rt<=0){let Mt=et,Dt=H;for(let Yt=0;Yt<12;Yt++){let re=(Mt+Dt)/2;z.at(re,V),V.y-(f.at(V.x,V.z)?.[0]??A.y)>0?Mt=re:Dt=re}return z.at(Dt,V),V.t=Dt,V}et=H,H+=Math.max(.4,rt*.45)}return null}function q(z){let H=n.getBoundingClientRect();return lt.set((z.clientX-H.left)/H.width*2-1,1-(z.clientY-H.top)/H.height*2),j.setFromCamera(lt,h),j.ray}function he(z){let H=q(z),V=qt(H),et=V?V.t+1.5:1500,it=new X,mt=null,rt=et;for(let Mt of pt(H,et)){let Dt=(Mt.x-H.origin.x)*H.direction.x+(Mt.z-H.origin.z)*H.direction.z,Yt=H.direction.x**2+H.direction.z**2,re=0,ze=rt;if(Yt>1e-5){let nn=Mt.r/Math.sqrt(Yt)+.5;re=Math.max(0,Dt/Yt-nn),ze=Math.min(rt,Dt/Yt+nn)}let He=(Mt.y-H.origin.y)/H.direction.y,Xe=(Mt.y+Mt.h-H.origin.y)/H.direction.y;Number.isFinite(He)&&Number.isFinite(Xe)&&(re=Math.max(re,Math.min(He,Xe)),ze=Math.min(ze,Math.max(He,Xe)));for(let nn=re;nn<=ze;nn+=.2)if(H.at(nn,it),Mt.pts?sr(Mt.pts,it.x,it.z):Math.hypot(it.x-Mt.x,it.z-Mt.z)<Mt.r){mt=Mt,rt=nn;break}}if(!mt&&V&&L("kolaj")){let Mt=null,Dt=1.7;for(let Yt of u.around(V.x,V.z,4)){let re=Hi.segDist(Yt,V.x,V.z);re<Dt&&(Dt=re,Mt=Yt)}if(Mt){let Yt=u.edges[Mt[0]],re=Math.hypot(Mt[4]-Mt[2],Mt[5]-Mt[3])||1,ze=((V.x-Mt[2])*(Mt[4]-Mt[2])+(V.z-Mt[3])*(Mt[5]-Mt[3]))/re,He=Yt.s[Mt[1]-1]+Math.max(0,Math.min(re,ze)),Xe=u.at(Mt[0],He);mt={d:"kolaj",x:Xe.x,z:Xe.z,y:u.y(Mt[0],He)-.4,r:1.6,h:.5,e:Mt[0],s:He}}}return mt}let Ot=(z,H)=>{let V=new Bi(new se,new yi({color:z,depthTest:!1,transparent:!0,fog:!1}));return V.renderOrder=H,V.frustumCulled=!1,c.add(V),V},Wt=Ot(16752704,20),kt=Ot(16777215,19),de=Ot(16734792,18);de.layers.set(Tn.upravy),de.visible=Pe;function Ht(z,H){let V=[];if(H){let it=H.pts||dt(H.x,H.z,H.r),mt=H.h;it.forEach((rt,Mt)=>{let Dt=it[(Mt+1)%it.length];V.push(rt[0],H.y,rt[1],Dt[0],H.y,Dt[1],rt[0],H.y+mt,rt[1],Dt[0],H.y+mt,Dt[1]),(H.pts||Mt%4===0)&&V.push(rt[0],H.y,rt[1],rt[0],H.y+mt,rt[1])})}let et=z.geometry;z.geometry=new se().setAttribute("position",new Et(V,3)),et.dispose(),z.visible=!!H}function O(){let z=[];for(let V of T.U.values()){let et=u.X(V.p[0]),it=u.Z(V.p[1]);if(Math.hypot(et-A.x,it-A.z)>2500)continue;let mt=K(et,it)+.3,rt=V.d==="strom"?Math.max(1,V.r):1.2;if(V.d==="strom"){let Mt=dt(et,it,rt,24);Mt.forEach((Dt,Yt)=>{let re=Mt[(Yt+1)%24];z.push(Dt[0],K(...Dt)+.3,Dt[1],re[0],K(...re)+.3,re[1])})}z.push(et-rt*.7,mt,it-rt*.7,et+rt*.7,mt,it+rt*.7,et-rt*.7,mt,it+rt*.7,et+rt*.7,mt,it-rt*.7,et,mt,it,et,mt+3.5,it)}let H=de.geometry;de.geometry=new se().setAttribute("position",new Et(z,3)),H.dispose()}let D={},nt=new Set,ht=new Set,ft=[],ct=0,Nt=!1,St=0,At="",ue=z=>{let H=[];for(let V in D)delete D[V];ht.clear();for(let V in z.stv)D[V]=z.stv[V].rev,z.stv[V].z||ht.add(V),H.push(...z.stv[V].u);T.nastav(H)},xt=(z,H,V)=>Pe?null:T.load(z,H,1e9,et=>{Ce.clear(),Zl(x,f,et)});function Ct(){if(!Pe){e(".e-stav").textContent="Len na prezeranie";return}let z=e(".e-stav"),H=T.U.size;z.className="e-stav"+(At?" zle":""),z.textContent=At||(nt.size||Nt?"Uklad\xE1m koncept\u2026":ht.size?"Koncept ulo\u017Een\xFD, hr\xE1\u010Di ho e\u0161te nevidia":H?"V\u0161etko zverejnen\xE9":"Zatia\u013E bez \xFAprav"),e("[data-a=spat]").disabled=!ct,e("[data-a=znova]").disabled=ct>=ft.length,e("[data-a=zverejni]").disabled=!ht.size||!!nt.size||Nt}function Xt(z,H){for(let V of H)T.odober(V.k);for(let V of z)T.pridaj(V);for(let V of[...z,...H]){let et=Yl(V.p);nt.add(et),ht.add(et)}Zl(x,f,[...z,...H]),O(),clearTimeout(St),St=setTimeout(jt,900),Ct(),Vt||$(!0)}function Zt(z,H=[]){ft=ft.slice(0,ct),ft.push([z,H]),ct++,ft.length>300&&(ft.shift(),ct--),Xt(z,H)}let It=()=>{if(!Pe||!ct)return;let[z,H]=ft[--ct];_t(null),Xt(H,z)},ce=()=>{if(ct>=ft.length)return;let[z,H]=ft[ct++];_t(null),Xt(z,H)};async function jt(){if(!(!Pe||Nt)){Nt=!0,clearTimeout(St);try{for(;nt.size;){let z=nt.values().next().value;nt.delete(z),Ct();try{let H=await qr("uloz",{s:z,rev:D[z]||0,u:[...T.U.values()].filter(V=>Yl(V.p)===z)});D[z]=H.rev,At=""}catch(H){throw nt.add(z),H}}}catch(z){At="Neulo\u017Een\xE9: "+z.message,z.kod!==409&&z.kod!==403&&(St=setTimeout(jt,6e3))}Nt=!1,Ct()}}addEventListener("beforeunload",z=>{(nt.size||Nt)&&(z.preventDefault(),z.returnValue="")});let Vt=null,Z=Qn.get("tab","stanice"),gt=-1,at=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),ut=z=>z.d==="stanica"?"Stani\u010Dn\xE1 budova "+u.stations[z.st].name:z.d==="strom"?Mh[z.druh]||ii.strom:z.d==="nastupiste"?"N\xE1stupi\u0161te "+u.stations[z.st].name:z.d==="znacka"?_h[z.zt]||ii.znacka:z.d==="navestidlo"?(z.ref&&!/^\d+$/.test(z.ref)?La[z.kind]+" "+z.ref:La[z.kind])||ii.navestidlo:ii[z.d];function Rt(z){let H=[];if(z.d==="kolaj"){let it=u.edges[z.e];H.push(["R\xFDchlos\u0165",u.limit(z.e,z.s)+" km/h"],["Tra\u0165",it.main?"hlavn\xE1 ko\u013Eaj":"stani\u010Dn\xE1 alebo ved\u013Eaj\u0161ia"],["Elektrifikovan\xE1",it.el?"\xE1no":"nie"])}z.d==="znacka"&&z.v!==void 0&&z.v!==null&&H.push(["Hodnota",z.zt==="km"?qi(z.v/1e3,1)+" km":z.zt==="s"?z.v+" \u2030":z.zt==="v"||z.zt==="w"?z.v*(z.v<20?10:1)+" km/h":z.v]),z.dl&&H.push(["D\u013A\u017Eka",Math.round(z.dl)+" m"]),["dom","stanica","strom"].includes(z.d)&&H.push(["V\xFD\u0161ka",qi(z.h)+" m"]);let V=T.gps(z.x,z.z);H.push(["Poloha",qi(V[1]/1e7,5)+" ; "+qi(V[0]/1e7,5)],["P\xF4vod","vytvorila hra pod\u013Ea mapy"]);let et=ur(z.x,z.z);return et>=0&&H.push(["Patr\xED k stanici",u.stations[et].name]),H}function _t(z){let H=Vt;if(Vt=z,Ht(Wt,z),!z){H&&$(!0);return}hn="",ln.classList.remove("zbal");let V=Pe&&ql.includes(z.d);i.innerHTML=`<button class="e-sp" data-b="spat">Sp\xE4\u0165 na zoznam</button><h2>${Qe(ut(z))}</h2><dl>${Rt(z).map(([et,it])=>`<div><dt>${et}</dt><dd>${Qe(it)}</dd></div>`).join("")}</dl>${V&&z.d==="strom"?'<label class="e-op">Vy\u010Disti\u0165 okolie <output>len tento strom</output><input type="range" min="0" max="60" step="1" value="0" data-r></label>':""}<div class="e-tl">${V?'<button class="hl" data-b="skry">Skry\u0165</button>':""}<button data-b="kam">Uk\xE1za\u0165 zbl\xEDzka</button></div>${V||!Pe?"":"<p>Tento objekt m\xE1 v hre funkciu. Upravova\u0165 sa bude da\u0165 v \u010Fal\u0161\xEDch etap\xE1ch editora.</p>"}`}function Kt(){if(!Pe||!Vt||!ql.includes(Vt.d))return;let z=i.querySelector("[data-r]"),H={k:at(),t:"skry",d:Vt.d,p:T.gps(Vt.x,Vt.z),c:Math.floor(Date.now()/1e3)};{let et=ur(Vt.x,Vt.z);et>=0&&(H.st=u.stations[et].name)}Vt.d==="strom"&&(H.r=z&&+z.value?+z.value:1.2);let V=ut(Vt);_t(null),Zt([H]),a(V+(H.r>2?" a stromy okolo s\xFA skryt\xE9.":" je skryt\xE9.")+" Ctrl+Z to vr\xE1ti.")}let Ee=z=>z.halt?180:350,Ce=new Map,pe=new Set,hn="",un=25,si=!1,lr=new Map,yn=45;function Ti(z){let H=u.stations[z],V=x.platforms.filter(Dt=>Dt.st===z),et=x.buildings.filter(Dt=>Dt.st===z),it=u.gen+":"+V.length+":"+et.length,mt=lr.get(z);if(mt&&mt.k===it)return mt;let rt=[];for(let Dt of V)Dt.rows.forEach((Yt,re)=>{let ze=(Yt[0]+Yt[2])/2,He=(Yt[1]+Yt[3])/2;if(re){let Xe=rt[rt.length-1],nn=Math.floor(Math.hypot(ze-Xe[0],He-Xe[1])/15);for(let oi=1;oi<=nn;oi++)rt.push([Xe[0]+(ze-Xe[0])*oi/(nn+1),Xe[1]+(He-Xe[1])*oi/(nn+1)])}rt.push([ze,He])});for(let Dt of et)rt.push(Dt.c,...Dt.pts);rt.length||rt.push([H.x,H.z]);let Mt={k:it,pts:rt,R:Math.max(...rt.map(Dt=>Math.hypot(Dt[0]-H.x,Dt[1]-H.z)))+yn};return lr.set(z,Mt),Mt}let hr=(z,H,V)=>{let et=1e9;for(let it of Ti(z).pts)et=Math.min(et,Math.hypot(it[0]-H,it[1]-V));return et};function ur(z,H){let V=-1,et=yn;return u.stations.forEach((it,mt)=>{if(Math.abs(it.x-z)>1200||Math.abs(it.z-H)>1200)return;let rt=hr(mt,z,H);rt<et&&(et=rt,V=mt)}),V}function fs(z){let H=-1,V=1e9;return z.st&&u.stations.forEach((et,it)=>{if(et.name!==z.st)return;let mt=Math.hypot(et.lon-z.p[0],et.lat-z.p[1]);mt<V&&(V=mt,H=it)}),H}function fr(){let z=new Map;for(let H of T.U.values()){let V=Ce.get(H.k);if(V===void 0&&Ce.set(H.k,V=fs(H)),V<0)continue;let et=z.get(V)||{n:0,c:0,U:[]};et.n++,et.c=Math.max(et.c,H.c||0),et.U.push(H),z.set(V,et)}return z}let Yi=z=>z?`<small class="zm">${Xr(z.n,"zmenen\xFD objekt","zmenen\xE9 objekty","zmenen\xFDch objektov")}${z.c?", "+od(z.c):""}</small>`:"<small>bez zmien</small>",Yr=z=>"Skryt\xE9: "+ii[z.d]+(z.r>2?" do "+Math.round(z.r)+" m":""),dr=({u:z,m:H})=>`<li><button data-ist="${z.k}">${Qe(Yr(z))}<small>${z.c?od(z.c)+", ":""}${ad(H)} odtia\u013Eto</small></button>${Pe?`<button data-obn="${z.k}">Obnovi\u0165</button>`:""}</li>`,Zr=z=>({u:z,m:Math.hypot(u.X(z.p[0])-A.x,u.Z(z.p[1])-A.z)}),ds=[];function $r(z,H){let V=new Map;for(let et of z){let it=Iv(et.q);V.has(it)||V.set(it,[]),V.get(it).push(et)}return Pv.map(([et,it])=>{let mt=it.filter(rt=>H||V.has(rt));return mt.length?`<h3>${et}</h3><ul class="e-dr">${mt.map(rt=>{let Mt=V.get(rt)||[],Dt=pe.has(rt)&&Mt.length;return`<li><button data-dr="${rt}" aria-expanded="${!!Dt}" ${Mt.length?"":"disabled"}><span>${Qe(Lv(rt))}</span><b>${Mt.length}</b></button>${Dt?`<ul>${Mt.slice(0,40).map(Yt=>(ds.push(Yt.q),`<li><button data-q="${ds.length-1}">${Qe(ut(Yt.q))}<small>${Math.round(Yt.m)} m</small></button></li>`)).join("")}${Mt.length>40?`<li><p>a \u010Fal\u0161\xEDch ${Mt.length-40}, klikni na ne v krajine</p></li>`:""}</ul>`:""}</li>`}).join("")}</ul>`:""}).join("")}function N(){ds=[];let z=fr();if(Z==="stanice"&&gt>=0){let V=u.stations[gt],et=z.get(gt),it=Pt(V.x,V.z,Ti(gt).R).filter(({q:mt})=>mt.st===gt||hr(gt,mt.x,mt.z)<yn);return`<button class="e-sp" data-st="-1">Sp\xE4\u0165 na stanice</button><h2>${Qe(V.name)}</h2><p>${V.halt?"Zast\xE1vka":"Stanica"}, ${Xr(it.length,"objekt","objekty","objektov")}. Patr\xED k nej budova, n\xE1stupi\u0161tia a v\u0161etko do ${yn} m od nich.</p>${Yi(et)}${et?`<h3>Zmenen\xE9 v editore</h3><ul class="e-uz">${et.U.sort((mt,rt)=>(rt.c||0)-(mt.c||0)).slice(0,60).map(mt=>dr(Zr(mt))).join("")}</ul>${Pe&&et.n>1?'<button class="e-siroke" data-b="obnovst">Obnovi\u0165 cel\xFA stanicu</button>':""}`:""}${$r(it,!1)}`}if(Z==="stanice"){let V=Qn.get("lenzm",!1),et=u.stations.map((it,mt)=>({s:it,i:mt,m:Math.hypot(it.x-A.x,it.z-A.z),z:z.get(mt)})).filter(it=>!V||it.z).sort((it,mt)=>it.m-mt.m);return`<label class="e-fi"><input type="checkbox" data-len ${V?"checked":""}>Len zmenen\xE9</label>${et.length?`<ul class="e-st">${et.slice(0,un).map(({s:it,i:mt,m:rt,z:Mt})=>`<li><button data-st="${mt}" ${rt<Ee(it)?'aria-current="true"':""}><span>${Qe(it.name)}</span><i>${ad(rt)}</i>${Yi(Mt)}</button></li>`).join("")}</ul>${et.length>un?`<button class="e-siroke" data-b="viac">\u010Eal\u0161ie stanice (${et.length-un})</button>`:""}`:"<p>Zatia\u013E nie je zmenen\xE1 \u017Eiadna stanica.</p>"}`}if(Z==="objekty")return`<p>V\u0161etko, z \u010Doho hra sklad\xE1 krajinu. \u010C\xEDslo je po\u010Det do 500 m od stredu poh\u013Eadu.</p>${$r(Pt(A.x,A.z,500),!0)}<p>Ter\xE9n, lesy, polia, voda a cesty sa kreslia ako plochy pod\u013Ea mapy.</p>`;let H=[...T.U.values()].map(Zr).sort((V,et)=>V.m-et.m);return H.length?`<p>${Xr(H.length,"\xFAprava","\xFApravy","\xFAprav")}, najbli\u017E\u0161ie hore.</p><ul class="e-uz">${H.slice(0,200).map(dr).join("")}</ul>`:"<p>Zatia\u013E si ni\u010D neupravil. Klikni v krajine na dom, strom, sto\u017Eiar alebo lavi\u010Dku.</p>"}function $(z){if(!u.raw||Vt||si)return;!Pe&&Z==="upravy"&&(Z="stanice");let H=`<div class="e-ta" role="tablist">${[["stanice","Stanice"],["objekty","Objekty"],["upravy","\xDApravy"]].filter(([et])=>Pe||et!=="upravy").map(([et,it])=>`<button role="tab" data-tab="${et}" aria-selected="${et===Z}">${it}</button>`).join("")}<button data-b="zbal" title="Zbali\u0165 alebo rozbali\u0165 zoznam" aria-label="Zbali\u0165 alebo rozbali\u0165 zoznam">${ln.classList.contains("zbal")?"+":"\u2212"}</button></div>${N()}`;if(vt(),H===hn)return;let V=i.scrollTop;hn=H,i.innerHTML=H,i.scrollTop=z==="hore"?0:V}let ot=()=>{Pe&&(Z="upravy",ln.classList.remove("zbal"),Vt&&_t(null),$("hore"))},st=Ot(16761418,17),J="";function vt(){let z=Z==="stanice"&&gt>=0&&u.stations[gt],H=[],V=z?gt+":"+Ti(gt).k+":"+(f.miss>0):"";if(V===J)return;if(J=V,z){let it=Ti(gt).pts,mt=(rt,Mt)=>it.some((Dt,Yt)=>Yt!==Mt&&Math.hypot(Dt[0]-rt[0],Dt[1]-rt[1])<yn-.01);it.forEach((rt,Mt)=>{let Dt=dt(rt[0],rt[1],yn,120).map(Yt=>[Yt,mt(Yt,Mt)]);Dt.forEach(([Yt,re],ze)=>{let[He,Xe]=Dt[(ze+1)%120];(!re||!Xe)&&H.push(Yt[0],K(...Yt)+.8,Yt[1],He[0],K(...He)+.8,He[1])})})}let et=st.geometry;st.geometry=new se().setAttribute("position",new Et(H,3)),et.dispose(),st.visible=!!z}i.addEventListener("pointerdown",()=>{si=!0}),addEventListener("pointerup",()=>{setTimeout(()=>{si=!1},60)}),addEventListener("pointercancel",()=>{si=!1}),i.addEventListener("change",z=>{"len"in z.target.dataset&&(Qn.set("lenzm",z.target.checked),si=!1,$("hore"))}),i.addEventListener("input",z=>{if(!("r"in z.target.dataset))return;let H=+z.target.value;i.querySelector("output").textContent=H?"do "+H+" m":"len tento strom",Ht(Wt,H?{...Vt,r:H,h:.6,y:Vt.y+.2}:Vt)}),i.addEventListener("click",z=>{let H=z.target.closest("button");if(!H)return;si=!1;let V=H.dataset;if(V.b==="skry")Kt();else if(V.b==="kam")Tt();else if(V.b==="spat")_t(null);else if(V.b==="zbal")ln.classList.toggle("zbal"),$();else if(V.b==="viac")un+=50,$();else if(V.b==="obnovst"){let et=fr().get(gt);et&&(Zt([],et.U),a("Stanica je ako z mapy. Ctrl+Z to vr\xE1ti."))}else if(V.tab)Z=V.tab,gt=-1,un=25,Qn.set("tab",Z),ln.classList.remove("zbal"),$("hore");else if(V.st){gt=+V.st,pe.clear();let et=u.stations[gt];et&&Q(et.lon/1e7,et.lat/1e7,et.halt?200:300).then(()=>$("hore")),$("hore")}else if(V.dr)pe.delete(V.dr)||pe.add(V.dr),$();else if(V.q){let et=ds[+V.q];et&&(_t(et),Tt())}else if(V.obn){let et=T.U.get(V.obn);et&&Zt([],[et])}else if(V.ist){let et=T.U.get(V.ist);et&&Q(et.p[0]/1e7,et.p[1]/1e7,Math.max(60,(et.r||1)*4)).then(()=>{O(),$()})}});let Tt=()=>{Vt&&(A.x=Vt.x,A.z=Vt.z,k.d=Math.max(18,Vt.r*3.4,Vt.h*2.6),k.pitch=Math.min(k.pitch,.6))},Lt=new Map,Ut=0,$t=0,Qt=0,Ft=0,le=new X,xe=new Gn(new X(0,1,0)),ve=new X;n.addEventListener("contextmenu",z=>z.preventDefault()),n.addEventListener("pointerdown",z=>{if(document.activeElement?.blur?.(),n.setPointerCapture(z.pointerId),Lt.set(z.pointerId,[z.clientX,z.clientY]),Lt.size===1){$t=0,Qt=z.button;let H=qt(q(z));le.copy(H||A)}Ut=0,Ht(kt,null)}),n.addEventListener("pointermove",z=>{let H=Lt.get(z.pointerId);if(!H){if(z.pointerType==="mouse"&&performance.now()-Ft>70){Ft=performance.now();let it=G?he(z):null;Ht(kt,it&&it!==Vt?it:null),n.style.cursor=it?"pointer":"grab"}return}let V=z.clientX-H[0],et=z.clientY-H[1];if(Lt.set(z.pointerId,[z.clientX,z.clientY]),$t+=Math.abs(V)+Math.abs(et),Lt.size===2){let[it,mt]=[...Lt.values()],rt=Math.hypot(it[0]-mt[0],it[1]-mt[1]);Ut&&(k.d=Math.max(6,Math.min(4e3,k.d*Ut/rt))),Ut=rt;return}if(!($t<5))if(Qt===0&&!z.altKey){if(xe.constant=-le.y,q(z).intersectPlane(xe,ve)){let it=le.x-ve.x,mt=le.z-ve.z,rt=Math.hypot(it,mt),Mt=Math.min(1,k.d*.6/(rt||1));A.x+=it*Mt,A.z+=mt*Mt,tt()}}else k.yaw-=V*.005,k.pitch=Math.max(.03,Math.min(1.56,k.pitch+et*.005))});let Ze=z=>{Lt.delete(z.pointerId)&&(Ut=0,z.type==="pointerup"&&$t<5&&Qt===0&&G&&_t(he(z)))};n.addEventListener("pointerup",Ze),n.addEventListener("pointercancel",Ze),n.addEventListener("wheel",z=>{z.preventDefault();let H=z.deltaY>0?1.16:.86,V=Math.max(6,Math.min(4e3,k.d*H)),et=qt(q(z));if(et&&V!==k.d){let it=1-V/k.d;A.x+=(et.x-A.x)*it,A.z+=(et.z-A.z)*it}k.d=V},{passive:!1});let Jt=new Set;addEventListener("keyup",z=>Jt.delete(z.code)),addEventListener("blur",()=>Jt.clear()),addEventListener("keydown",z=>{if(z.code==="F1")return z.preventDefault(),We.pomoc();if(!(/^(INPUT|TEXTAREA|SELECT)$/.test(z.target.tagName)&&z.target.type!=="range"&&z.target.type!=="checkbox")&&!r.open){if(z.ctrlKey||z.metaKey){let H=z.key.toLowerCase();H==="z"?(z.preventDefault(),z.shiftKey?ce():It()):H==="y"?(z.preventDefault(),ce()):H==="s"&&(z.preventDefault(),jt());return}z.code==="Delete"||z.code==="Backspace"?(z.preventDefault(),Kt()):z.code==="Escape"?Vt?_t(null):gt>=0&&(gt=-1,$("hore")):z.code==="KeyF"?Tt():z.code==="KeyT"?We.zhora():z.code==="KeyN"?We.sever():z.code==="KeyU"?ot():Jt.add(z.code)}});function Bt(z){let H=k.d*.9*z*(Jt.has("ShiftLeft")||Jt.has("ShiftRight")?3:1),V=Math.sin(k.yaw),et=Math.cos(k.yaw),it=(Jt.has("KeyW")||Jt.has("ArrowUp")?1:0)-(Jt.has("KeyS")||Jt.has("ArrowDown")?1:0),mt=(Jt.has("KeyD")||Jt.has("ArrowRight")?1:0)-(Jt.has("KeyA")||Jt.has("ArrowLeft")?1:0);A.x+=(-V*it+et*mt)*H,A.z+=(-et*it-V*mt)*H,k.yaw+=((Jt.has("KeyQ")?1:0)-(Jt.has("KeyE")?1:0))*z*1.4}let en=e(".e-hl input"),ae=e(".e-na"),An=()=>{let z=en.value.trim(),H=z.match(/^(-?\d+[.,]\d+)\s*[;, ]\s*(-?\d+[.,]\d+)$/);if(H){ae.innerHTML=`<button data-g="${H[2].replace(",",".")},${H[1].replace(",",".")}">Prejs\u0165 na ${Qe(z)}</button>`,ae.hidden=!1;return}let V=rd(z),et=V?u.stations.map((it,mt)=>[it,mt,rd(it.name).indexOf(V)]).filter(it=>it[2]>=0).sort((it,mt)=>it[2]-mt[2]||it[0].halt-mt[0].halt||it[0].name.localeCompare(mt[0].name,"sk")).slice(0,9):[];ae.innerHTML=et.map(([it,mt])=>`<button data-s="${mt}">${Qe(it.name)}<small>${it.halt?"zast\xE1vka":"stanica"}</small></button>`).join("")||(V?"<p>Tak\xFA stanicu nepozn\xE1m.</p>":""),ae.hidden=!V};en.addEventListener("input",An),en.addEventListener("keydown",z=>{z.key==="Enter"&&ae.querySelector("button")?.click(),z.key==="Escape"&&(ae.hidden=!0,en.blur())}),addEventListener("pointerdown",z=>{z.target.closest(".e-hl")||(ae.hidden=!0)}),ae.addEventListener("click",z=>{let H=z.target.closest("button");if(H){if(ae.hidden=!0,H.dataset.g){let[V,et]=H.dataset.g.split(",").map(Number);if(V<16.5||V>23||et<47.5||et>49.8)return a("Tieto s\xFAradnice s\xFA mimo Slovenska.",!0);Q(V,et,200)}else{let V=u.stations[+H.dataset.s];en.value=V.name,Z="stanice",gt=u.stations.indexOf(V),Q(V.lon/1e7,V.lat/1e7,260).then(()=>$("hore"))}en.blur()}});let In=z=>{r.innerHTML=z,r.open||r.showModal()};r.addEventListener("click",z=>{(z.target===r||z.target.closest("[data-zavri]"))&&r.close()});let We={spat:It,znova:ce,zhora(){k.pitch=k.pitch>1.4?.75:1.56},sever(){k.yaw=0},pomoc(){In(`<h2>Pomoc</h2><dl class="e-kl">${[["\u013Dav\xE9 tla\u010Didlo a \u0165ahanie","pos\xFAva mapu"],["Prav\xE9 tla\u010Didlo a \u0165ahanie","ot\xE1\u010Da poh\u013Ead"],["Koliesko","pribli\u017Euje k miestu pod kurzorom"],["Klik","vyberie objekt"],["W A S D, \u0161\xEDpky","let nad krajinou, so Shiftom r\xFDchlej\u0161ie"],["Q / E","ot\xE1\u010Danie poh\u013Eadu"],["T / N","poh\u013Ead zhora / na sever"],["F","uk\xE1\u017Ee vybran\xFD objekt zbl\xEDzka"],["Delete","skryje vybran\xFD objekt"],["U","zoznam mojich \xFAprav"],["Prav\xFD panel","stanice v okol\xED poh\u013Eadu, objekty krajiny a tvoje \xFApravy"],["Ctrl+Z / Ctrl+Y","krok sp\xE4\u0165 / znova"],["Esc","zru\u0161\xED v\xFDber"]].filter(([z])=>Pe||!/^(Delete|U|Ctrl.*)$/.test(z)).map(([z,H])=>`<div><dt>${z}</dt><dd>${H}</dd></div>`).join("")}</dl><p>${Pe?"Zmeny sa samy ukladaj\xFA do konceptu. Hr\xE1\u010Di ich uvidia a\u017E po stla\u010Den\xED Zverejni\u0165.":"Mapu si m\xF4\u017Ee\u0161 prezera\u0165 a prep\xEDna\u0165 vrstvy. Upravova\u0165 ju m\xF4\u017Ee len spr\xE1vca."}</p><div class="e-tl"><button data-zavri class="hl">Zavrie\u0165</button><a href="${Qe(tn.hraUrl)}" target="_blank" rel="noopener">Otvori\u0165 hru</a>${Pe?`<a href="${Qe(tn.adminUrl)}">Administr\xE1cia</a>`:tn.loginUrl?`<a href="${Qe(tn.loginUrl)}">Prihl\xE1si\u0165 sa</a>`:""}</div>`)},zverejni(){let z=T.U.size;In(`<h2>Zverejni\u0165 \xFApravy?</h2><p>Hr\xE1\u010Di po obnoven\xED str\xE1nky uvidia mapu ${z?"s \xFApravami ("+Xr(z,"\xFAprava","\xFApravy","\xFAprav")+")":"bez \xFAprav"}. Predo\u0161l\xE1 verzia ostane v hist\xF3rii.</p><label>Pozn\xE1mka<input type="text" maxlength="200" placeholder="napr\xEDklad: Liptovsk\xE1 Tepl\xE1, okolie stanice"></label><div class="e-tl"><button class="hl" data-ok>Zverejni\u0165</button><button data-zavri>Zru\u0161i\u0165</button></div>`),r.querySelector("[data-ok]").onclick=async H=>{H.target.disabled=!0;try{if(await jt(),At)throw new Error(At);let V=r.querySelector("input").value;await qr("zverejni",{poznamka:V}),ht.clear(),r.close(),a("Zverejnen\xE9. Hr\xE1\u010Di to uvidia po obnoven\xED str\xE1nky.")}catch(V){a(V.message,!0),H.target.disabled=!1}Ct()}},async historia(){In("<h2>Hist\xF3ria</h2><p>Na\u010D\xEDtavam\u2026</p>");try{let z=await qr("historia");In(`<h2>Hist\xF3ria zverejnen\xED</h2>${z.length?`<p>Star\u0161ia verzia sa vr\xE1ti do konceptu. Hr\xE1\u010Dom sa zmen\xED, a\u017E ke\u010F ju zverejn\xED\u0161.</p><ul class="e-uz">${z.map((H,V)=>`<li><span><b>${Qe(H.kedy)}</b> ${Xr(H.pocet,"\xFAprava","\xFApravy","\xFAprav")}${V?"":", zverejnen\xE1 teraz"}<small>${Qe([H.poznamka,H.kto].filter(Boolean).join(" \xB7 "))}</small></span><button data-v="${H.id}">Vr\xE1ti\u0165</button></li>`).join("")}</ul>`:"<p>E\u0161te si ni\u010D nezverejnil.</p>"}<div class="e-tl"><button data-zavri>Zavrie\u0165</button></div>`),r.querySelectorAll("[data-v]").forEach(H=>{H.onclick=async()=>{if(!H.dataset.ist){H.dataset.ist=1,H.textContent="Naozaj vr\xE1ti\u0165?";return}H.disabled=!0;try{await jt(),ue(await qr("vrat",{id:+H.dataset.v})),Ce.clear(),f.okolie.obnov(),ft=[],ct=0,_t(null);for(let V of[...x.loaded.keys()])x.dispose(x.loaded.get(V)),x.loaded.delete(V);R(),O(),Ct(),r.close(),a("Verzia je v koncepte. Skontroluj ju a zverejni.")}catch(V){a(V.message,!0),H.disabled=!1}}})}catch(z){In(`<h2>Hist\xF3ria</h2><p>${Qe(z.message)}</p><div class="e-tl"><button data-zavri>Zavrie\u0165</button></div>`)}}};ln.addEventListener("click",z=>{let H=z.target.closest("[data-a]");H&&(We[H.dataset.a](),H.blur())});let Ai=()=>{let z=ln.clientWidth,H=ln.clientHeight;l.setPixelRatio(Math.min(2,devicePixelRatio)),l.setSize(z,H,!1),h.aspect=z/H};addEventListener("resize",Ai),Ai();let ye=0,_n=0,ri=0,Mn=e("[data-k=pol]");function Fn(z){if(G){Bt(z),tt(),f.fast=f.miss>30,x.update(A,f.fast?4:1),f.update(h.position,A,p,z),g.update(h.position,f,null),m.update(h.position,z),d.update(A),M.premavka.on&&v.update(A,_,z,p.night),M.ludia.on&&y.update(A,null,z,E);for(let H of d.d.values())H.G&&!H.vr&&(H.vr=1,H.G.traverse(V=>V.layers.set(Tn.stanice)));for(let H of m.tiles.values())H.layers.set(Tn.stromy);if(p.u.t.value+=z,_n+=z,_n>.7){_n=0,Math.hypot(A.x-Y.x,A.z-Y.z)>700&&(Y.x=A.x,Y.z=A.z,u.load(A.x,A.z,6e3,B),xt(A.x,A.z,6e3),d.near(tn.okolia||{},A.x,A.z,6e3),O()),!Vt&&!ln.classList.contains("zbal")&&$();let H=T.gps(A.x,A.z),V=null,et=1e9;for(let it of u.stations){let mt=Math.hypot(it.x-A.x,it.z-A.z);mt<et&&(et=mt,V=it)}Mn.textContent=`${qi(H[1]/1e7,5)} ; ${qi(H[0]/1e7,5)} \xB7 ${Math.round(A.y+u.raw.h0)} m n. m. \xB7 ${V.name} ${et<950?Math.round(et)+" m":qi(et/1e3)+" km"}`}if(ri+=z,ri>2){ri=0;let H=T.gps(A.x,A.z),V=`#${(H[1]/1e7).toFixed(5)},${(H[0]/1e7).toFixed(5)},${Math.round(k.d)},${k.yaw.toFixed(2)},${k.pitch.toFixed(2)}`;V!==location.hash&&history.replaceState(null,"",V)}}}let kn=()=>{tt(),p.update(h,0),l.render(c,h)};function pr(z){requestAnimationFrame(pr);let H=Math.min(.1,(z-ye)/1e3||0);ye=z,!tn.test&&(Fn(H),G&&kn())}e(".e-op input").value=w,e("[data-h]").value=E,f.bezCiest=!M.cesty.on,ue(t),P(),F(),S(),Ct(),requestAnimationFrame(pr);let On=location.hash.slice(1).split(",").map(Number),bh=u.stations.find(z=>z.name==="Liptovsk\xE1 Tepl\xE1")||u.stations[0];On.length===5&&On.every(Number.isFinite)&&On[0]>47.5&&On[0]<49.8&&On[1]>16.5&&On[1]<23?(k.yaw=On[3],k.pitch=Math.max(.03,Math.min(1.56,On[4])),Q(On[1],On[0],Math.max(6,Math.min(4e3,On[2])))):Q(bh.lon/1e7,bh.lat/1e7,260),window.MYTNED={net:u,world:x,land:f,trees:g,upr:T,T:A,P:k,V:M,cam:h,prejdi:Q,krok:Fn,kresli:kn,pod:he,vyber:_t,skry:Kt,spat:It,znova:ce,uloz:jt,sky:p,okolo:Pt,panel:$,cars:v,ludia:y,get vyb(){return Vt},get ready(){return G},rev:D,spinave:nt}}})();
