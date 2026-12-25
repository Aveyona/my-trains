(()=>{var fc="170";var Mf=0,Qc=1,bf=2;var du=1,dc=2,ai=3,Ii=0,nn=1,Ue=2,Ci=0,As=1,po=2,th=3,eh=4,Sf=5,Ki=100,Ef=101,wf=102,Tf=103,Af=104,Rf=200,Cf=201,Pf=202,If=203,qa=204,Ya=205,Lf=206,Df=207,Uf=208,Nf=209,zf=210,Ff=211,kf=212,Of=213,Bf=214,Za=0,$a=1,ja=2,Is=3,Ja=4,Ka=5,Qa=6,tl=7,pc=0,Hf=1,Vf=2,Pi=0,Gf=1,Wf=2,Xf=3,mc=4,qf=5,Yf=6,Zf=7;var pu=300,Ls=301,Ds=302,el=303,nl=304,zo=306,fi=1e3,li=1001,il=1002,Sn=1003,$f=1004;var Dr=1005;var Yn=1006,pa=1007;var ci=1008;var di=1009,mu=1010,gu=1011,mr=1012,gc=1013,es=1014,Zn=1015,as=1016,xc=1017,vc=1018,Us=1020,xu=35902,vu=1021,yu=1022,Fn=1023,_u=1024,Mu=1025,Rs=1026,Ns=1027,yc=1028,_c=1029,bu=1030,Mc=1031;var bc=1033,lo=33776,co=33777,ho=33778,uo=33779,sl=35840,rl=35841,ol=35842,al=35843,ll=36196,cl=37492,hl=37496,ul=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,xl=37814,vl=37815,yl=37816,_l=37817,Ml=37818,bl=37819,Sl=37820,El=37821,fo=36492,wl=36494,Tl=36495,Su=36283,Al=36284,Rl=36285,Cl=36286;var mo=2300,Pl=2301,ma=2302,nh=2400,ih=2401,sh=2402;var jf=3200,Jf=3201;var Sc=0,Kf=1,Ri="",_e="srgb",Vs="srgb-linear",Fo="linear",ge="srgb";var hs=7680;var rh=519,Qf=512,td=513,ed=514,Eu=515,nd=516,id=517,sd=518,rd=519,oh=35044;var ah="300 es",hi=2e3,go=2001,Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ga=Math.PI/180,Il=180/Math.PI;function Sr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function mn(i,t,e){return Math.max(t,Math.min(e,i))}function od(i,t){return(i%t+t)%t}function xa(i,t,e){return(1-e)*i+e*t}function sr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Qt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(mn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],x=n[5],d=n[8],g=s[0],m=s[3],f=s[6],v=s[1],y=s[4],_=s[7],A=s[2],M=s[5],E=s[8];return r[0]=o*g+a*v+l*A,r[3]=o*m+a*y+l*M,r[6]=o*f+a*_+l*E,r[1]=c*g+h*v+u*A,r[4]=c*m+h*y+u*M,r[7]=c*f+h*_+u*E,r[2]=p*g+x*v+d*A,r[5]=p*m+x*y+d*M,r[8]=p*f+x*_+d*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,x=c*r-o*l,d=e*u+n*p+s*x;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=p*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=x*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(va.makeScale(t,e)),this}rotate(t){return this.premultiply(va.makeRotation(-t)),this}translate(t,e){return this.premultiply(va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},va=new ne;function wu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ad(){let i=xo("canvas");return i.style.display="block",i}var lh={};function fr(i){i in lh||(lh[i]=!0,console.warn(i))}function ld(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function cd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function hd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var pe={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(i.r=ui(i.r),i.g=ui(i.g),i.b=ui(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(i.r=Cs(i.r),i.g=Cs(i.g),i.b=Cs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ri?Fo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ch=[.64,.33,.3,.6,.15,.06],hh=[.2126,.7152,.0722],uh=[.3127,.329],fh=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dh=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pe.define({[Vs]:{primaries:ch,whitePoint:uh,transfer:Fo,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:hh,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:ch,whitePoint:uh,transfer:ge,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:hh,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}});var us,Ll=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{us===void 0&&(us=xo("canvas")),us.width=t.width,us.height=t.height;let n=us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ud=0,vo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Sr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ya(s[o].image)):r.push(ya(s[o]))}else r=ya(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ya(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ll.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fd=0,gn=class i extends Li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=li,s=li,r=Yn,o=ci,a=Fn,l=di,c=i.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Sr(),this.name="",this.source=new vo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fi:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fi:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=pu;gn.DEFAULT_ANISOTROPY=1;var Me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],x=l[5],d=l[9],g=l[2],m=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-g)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+g)<.1&&Math.abs(d+m)<.1&&Math.abs(c+x+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(x+1)/2,A=(f+1)/2,M=(h+p)/4,E=(u+g)/4,w=(d+m)/4;return y>_&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=E/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=E/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-d)*(m-d)+(u-g)*(u-g)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(m-d)/v,this.y=(u-g)/v,this.z=(p-h)/v,this.w=Math.acos((c+x+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dl=class extends Li{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new vo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Dl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yo=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ul=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ge=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[o+0],x=r[o+1],d=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=x,t[e+2]=d,t[e+3]=g;return}if(u!==g||l!==p||c!==x||h!==d){let m=1-a,f=l*p+c*x+h*d+u*g,v=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let A=Math.sqrt(y),M=Math.atan2(A,f*v);m=Math.sin(m*M)/A,a=Math.sin(a*M)/A}let _=a*v;if(l=l*m+p*_,c=c*m+x*_,h=h*m+d*_,u=u*m+g*_,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],p=r[o+1],x=r[o+2],d=r[o+3];return t[e]=a*d+h*u+l*x-c*p,t[e+1]=l*d+h*p+c*u-a*x,t[e+2]=c*d+h*x+a*p-l*u,t[e+3]=h*d-a*u-l*p-c*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),p=l(n/2),x=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*x*d,this._y=c*x*u-p*h*d,this._z=c*h*d+p*x*u,this._w=c*h*u-p*x*d;break;case"YXZ":this._x=p*h*u+c*x*d,this._y=c*x*u-p*h*d,this._z=c*h*d-p*x*u,this._w=c*h*u+p*x*d;break;case"ZXY":this._x=p*h*u-c*x*d,this._y=c*x*u+p*h*d,this._z=c*h*d+p*x*u,this._w=c*h*u-p*x*d;break;case"ZYX":this._x=p*h*u-c*x*d,this._y=c*x*u+p*h*d,this._z=c*h*d-p*x*u,this._w=c*h*u+p*x*d;break;case"YZX":this._x=p*h*u+c*x*d,this._y=c*x*u+p*h*d,this._z=c*h*d-p*x*u,this._w=c*h*u-p*x*d;break;case"XZY":this._x=p*h*u-c*x*d,this._y=c*x*u-p*h*d,this._z=c*h*d+p*x*u,this._w=c*h*u+p*x*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(h-l)*x,this._y=(r-c)*x,this._z=(o-s)*x}else if(n>a&&n>u){let x=2*Math.sqrt(1+n-a-u);this._w=(h-l)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+c)/x}else if(a>u){let x=2*Math.sqrt(1+a-n-u);this._w=(r-c)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(l+h)/x}else{let x=2*Math.sqrt(1+u-n-a);this._w=(o-s)/x,this._x=(r+c)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(mn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let x=1-e;return this._w=x*o+e*this._w,this._x=x*n+e*this._x,this._y=x*s+e*this._y,this._z=x*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ph.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ph.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _a.copy(this).projectOnVector(t),this.sub(_a)}reflect(t){return this.sub(_a.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(mn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_a=new Y,ph=new Ge,pi=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),Nr.subVectors(this.max,rr),fs.subVectors(t.a,rr),ds.subVectors(t.b,rr),ps.subVectors(t.c,rr),bi.subVectors(ds,fs),Si.subVectors(ps,ds),Xi.subVectors(fs,ps);let e=[0,-bi.z,bi.y,0,-Si.z,Si.y,0,-Xi.z,Xi.y,bi.z,0,-bi.x,Si.z,0,-Si.x,Xi.z,0,-Xi.x,-bi.y,bi.x,0,-Si.y,Si.x,0,-Xi.y,Xi.x,0];return!Ma(e,fs,ds,ps,Nr)||(e=[1,0,0,0,1,0,0,0,1],!Ma(e,fs,ds,ps,Nr))?!1:(zr.crossVectors(bi,Si),e=[zr.x,zr.y,zr.z],Ma(e,fs,ds,ps,Nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ni=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Dn=new Y,Ur=new pi,fs=new Y,ds=new Y,ps=new Y,bi=new Y,Si=new Y,Xi=new Y,rr=new Y,Nr=new Y,zr=new Y,qi=new Y;function Ma(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qi.fromArray(i,r);let a=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=t.dot(qi),c=e.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var dd=new pi,or=new Y,ba=new Y,Tn=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(ba)),this.expandByPoint(or.copy(t.center).sub(ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new Y,Sa=new Y,Fr=new Y,Ei=new Y,Ea=new Y,kr=new Y,wa=new Y,zs=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sa.copy(t).add(e).multiplyScalar(.5),Fr.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub(Sa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Fr),a=Ei.dot(this.direction),l=-Ei.dot(Fr),c=Ei.lengthSq(),h=Math.abs(1-o*o),u,p,x,d;if(h>0)if(u=o*l-a,p=o*a-l,d=r*h,u>=0)if(p>=-d)if(p<=d){let g=1/h;u*=g,p*=g,x=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),x=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),x=-u*u+p*(p+2*l)+c;else p<=-d?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),x=-u*u+p*(p+2*l)+c):p<=d?(u=0,p=Math.min(Math.max(-r,-l),r),x=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),x=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),x=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sa).addScaledVector(Fr,p),x}intersectSphere(t,e){ii.subVectors(t.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,s,r){Ea.subVectors(e,t),kr.subVectors(n,t),wa.crossVectors(Ea,kr);let o=this.direction.dot(wa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,t);let l=a*this.direction.dot(kr.crossVectors(Ei,kr));if(l<0)return null;let c=a*this.direction.dot(Ea.cross(Ei));if(c<0||l+c>o)return null;let h=-a*Ei.dot(wa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,p,x,d,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,p,x,d,g,m)}set(t,e,n,s,r,o,a,l,c,h,u,p,x,d,g,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=x,f[7]=d,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),o=1/ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,x=o*u,d=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=x+d*c,e[5]=p-g*c,e[9]=-a*l,e[2]=g-p*c,e[6]=d+x*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,x=l*u,d=c*h,g=c*u;e[0]=p+g*a,e[4]=d*a-x,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=x*a-d,e[6]=g+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,x=l*u,d=c*h,g=c*u;e[0]=p-g*a,e[4]=-o*u,e[8]=d+x*a,e[1]=x+d*a,e[5]=o*h,e[9]=g-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,x=o*u,d=a*h,g=a*u;e[0]=l*h,e[4]=d*c-x,e[8]=p*c+g,e[1]=l*u,e[5]=g*c+p,e[9]=x*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,x=o*c,d=a*l,g=a*c;e[0]=l*h,e[4]=g-p*u,e[8]=d*u+x,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=x*u+d,e[10]=p-g*u}else if(t.order==="XZY"){let p=o*l,x=o*c,d=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+g,e[5]=o*h,e[9]=x*u-d,e[2]=d*u-x,e[6]=a*h,e[10]=g*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pd,t,md)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),wi.crossVectors(n,Mn),wi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),wi.crossVectors(n,Mn)),wi.normalize(),Or.crossVectors(Mn,wi),s[0]=wi.x,s[4]=Or.x,s[8]=Mn.x,s[1]=wi.y,s[5]=Or.y,s[9]=Mn.y,s[2]=wi.z,s[6]=Or.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],x=n[13],d=n[2],g=n[6],m=n[10],f=n[14],v=n[3],y=n[7],_=n[11],A=n[15],M=s[0],E=s[4],w=s[8],S=s[12],b=s[1],R=s[5],F=s[9],D=s[13],T=s[2],P=s[6],C=s[10],L=s[14],I=s[3],k=s[7],W=s[11],X=s[15];return r[0]=o*M+a*b+l*T+c*I,r[4]=o*E+a*R+l*P+c*k,r[8]=o*w+a*F+l*C+c*W,r[12]=o*S+a*D+l*L+c*X,r[1]=h*M+u*b+p*T+x*I,r[5]=h*E+u*R+p*P+x*k,r[9]=h*w+u*F+p*C+x*W,r[13]=h*S+u*D+p*L+x*X,r[2]=d*M+g*b+m*T+f*I,r[6]=d*E+g*R+m*P+f*k,r[10]=d*w+g*F+m*C+f*W,r[14]=d*S+g*D+m*L+f*X,r[3]=v*M+y*b+_*T+A*I,r[7]=v*E+y*R+_*P+A*k,r[11]=v*w+y*F+_*C+A*W,r[15]=v*S+y*D+_*L+A*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],x=t[14],d=t[3],g=t[7],m=t[11],f=t[15];return d*(+r*l*u-s*c*u-r*a*p+n*c*p+s*a*x-n*l*x)+g*(+e*l*x-e*c*p+r*o*p-s*o*x+s*c*h-r*l*h)+m*(+e*c*u-e*a*x-r*o*u+n*o*x+r*a*h-n*c*h)+f*(-s*a*h-e*l*u+e*a*p+s*o*u-n*o*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],x=t[11],d=t[12],g=t[13],m=t[14],f=t[15],v=u*m*c-g*p*c+g*l*x-a*m*x-u*l*f+a*p*f,y=d*p*c-h*m*c-d*l*x+o*m*x+h*l*f-o*p*f,_=h*g*c-d*u*c+d*a*x-o*g*x-h*a*f+o*u*f,A=d*u*l-h*g*l-d*a*p+o*g*p+h*a*m-o*u*m,M=e*v+n*y+s*_+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return t[0]=v*E,t[1]=(g*p*r-u*m*r-g*s*x+n*m*x+u*s*f-n*p*f)*E,t[2]=(a*m*r-g*l*r+g*s*c-n*m*c-a*s*f+n*l*f)*E,t[3]=(u*l*r-a*p*r-u*s*c+n*p*c+a*s*x-n*l*x)*E,t[4]=y*E,t[5]=(h*m*r-d*p*r+d*s*x-e*m*x-h*s*f+e*p*f)*E,t[6]=(d*l*r-o*m*r-d*s*c+e*m*c+o*s*f-e*l*f)*E,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*x+e*l*x)*E,t[8]=_*E,t[9]=(d*u*r-h*g*r-d*n*x+e*g*x+h*n*f-e*u*f)*E,t[10]=(o*g*r-d*a*r+d*n*c-e*g*c-o*n*f+e*a*f)*E,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*x-e*a*x)*E,t[12]=A*E,t[13]=(h*g*s-d*u*s+d*n*p-e*g*p-h*n*m+e*u*m)*E,t[14]=(d*a*s-o*g*s-d*n*l+e*g*l+o*n*m-e*a*m)*E,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*p+e*a*p)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,x=r*h,d=r*u,g=o*h,m=o*u,f=a*u,v=l*c,y=l*h,_=l*u,A=n.x,M=n.y,E=n.z;return s[0]=(1-(g+f))*A,s[1]=(x+_)*A,s[2]=(d-y)*A,s[3]=0,s[4]=(x-_)*M,s[5]=(1-(p+f))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(d+y)*E,s[9]=(m-v)*E,s[10]=(1-(p+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ms.set(s[0],s[1],s[2]).length(),o=ms.set(s[4],s[5],s[6]).length(),a=ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Un.copy(this);let c=1/r,h=1/o,u=1/a;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,e.setFromRotationMatrix(Un),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=hi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),x,d;if(a===hi)x=-(o+r)/(o-r),d=-2*o*r/(o-r);else if(a===go)x=-o/(o-r),d=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=d,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hi){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),p=(e+t)*c,x=(n+s)*h,d,g;if(a===hi)d=(o+r)*u,g=-2*u;else if(a===go)d=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-x,l[2]=0,l[6]=0,l[10]=g,l[14]=-d,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ms=new Y,Un=new oe,pd=new Y(0,0,0),md=new Y(1,1,1),wi=new Y,Or=new Y,Mn=new Y,mh=new oe,gh=new Ge,We=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(mn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,x),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,x));break;case"XZY":this._z=Math.asin(-mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gh.setFromEuler(this),this.setFromQuaternion(gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};We.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gd=0,xh=new Y,gs=new Ge,si=new oe,Br=new Y,ar=new Y,xd=new Y,vd=new Ge,vh=new Y(1,0,0),yh=new Y(0,1,0),_h=new Y(0,0,1),Mh={type:"added"},yd={type:"removed"},xs={type:"childadded",child:null},Ta={type:"childremoved",child:null},$e=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new We,n=new Ge,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new ne}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(vh,t)}rotateY(t){return this.rotateOnAxis(yh,t)}rotateZ(t){return this.rotateOnAxis(_h,t)}translateOnAxis(t,e){return xh.copy(t).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vh,t)}translateY(t){return this.translateOnAxis(yh,t)}translateZ(t){return this.translateOnAxis(_h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Br.copy(t):Br.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(ar,Br,this.up):si.lookAt(Br,ar,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(si),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mh),xs.child=t,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yd),Ta.child=t,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mh),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),x=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),x.length>0&&(n.animations=x),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};$e.DEFAULT_UP=new Y(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new Y,ri=new Y,Aa=new Y,oi=new Y,vs=new Y,ys=new Y,bh=new Y,Ra=new Y,Ca=new Y,Pa=new Y,Ia=new Me,La=new Me,Da=new Me,Qi=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Nn.subVectors(s,e),ri.subVectors(n,e),Aa.subVectors(t,e);let o=Nn.dot(Nn),a=Nn.dot(ri),l=Nn.dot(Aa),c=ri.dot(ri),h=ri.dot(Aa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,x=(c*l-a*h)*p,d=(o*h-a*l)*p;return r.set(1-x-d,d,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ia.setScalar(0),La.setScalar(0),Da.setScalar(0),Ia.fromBufferAttribute(t,e),La.fromBufferAttribute(t,n),Da.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ia,r.x),o.addScaledVector(La,r.y),o.addScaledVector(Da,r.z),o}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),ri.subVectors(t,e),Nn.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Nn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;vs.subVectors(s,n),ys.subVectors(r,n),Ra.subVectors(t,n);let l=vs.dot(Ra),c=ys.dot(Ra);if(l<=0&&c<=0)return e.copy(n);Ca.subVectors(t,s);let h=vs.dot(Ca),u=ys.dot(Ca);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(vs,o);Pa.subVectors(t,r);let x=vs.dot(Pa),d=ys.dot(Pa);if(d>=0&&x<=d)return e.copy(r);let g=x*c-l*d;if(g<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(ys,a);let m=h*d-x*u;if(m<=0&&u-h>=0&&x-d>=0)return bh.subVectors(r,s),a=(u-h)/(u-h+(x-d)),e.copy(s).addScaledVector(bh,a);let f=1/(m+g+p);return o=g*f,a=p*f,e.copy(n).addScaledVector(vs,o).addScaledVector(ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function Ua(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=od(t,1),e=mn(e,0,1),n=mn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ua(o,r,t+1/3),this.g=Ua(o,r,t),this.b=Ua(o,r,t-1/3)}return pe.toWorkingColorSpace(this,s),this}setStyle(t,e=_e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let n=Tu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return pe.fromWorkingColorSpace(en.copy(this),t),Math.round(mn(en.r*255,0,255))*65536+Math.round(mn(en.g*255,0,255))*256+Math.round(mn(en.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=_e){pe.fromWorkingColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(Hr);let n=xa(Ti.h,Hr.h,e),s=xa(Ti.s,Hr.s,e),r=xa(Ti.l,Hr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Ft;Ft.NAMES=Tu;var _d=0,On=class extends Li{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Sr(),this.name="",this.blending=As,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qa,this.blendDst=Ya,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ya&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xe=class extends On{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new Y,Vr=new Qt,Ne=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=oh,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vr.fromBufferAttribute(this,e),Vr.applyMatrix3(t),this.setXY(e,Vr.x,Vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=sr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=sr(e,this.array)),e}setX(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=sr(e,this.array)),e}setY(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=sr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=sr(e,this.array)),e}setW(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),s=pn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),s=pn(s,this.array),r=pn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oh&&(t.usage=this.usage),t}};var _o=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Mo=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var It=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},Md=0,wn=new oe,Na=new $e,_s=new Y,bn=new pi,lr=new pi,Ve=new Y,re=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wu(t)?Mo:_o)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return Na.lookAt(t),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new It(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(bn.min,lr.min),bn.expandByPoint(Ve),Ve.addVectors(bn.max,lr.max),bn.expandByPoint(Ve)):(bn.expandByPoint(lr.min),bn.expandByPoint(lr.max))}bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ve.fromBufferAttribute(a,c),l&&(_s.fromBufferAttribute(t,c),Ve.add(_s)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new Y,l[w]=new Y;let c=new Y,h=new Y,u=new Y,p=new Qt,x=new Qt,d=new Qt,g=new Y,m=new Y;function f(w,S,b){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),p.fromBufferAttribute(r,w),x.fromBufferAttribute(r,S),d.fromBufferAttribute(r,b),h.sub(c),u.sub(c),x.sub(p),d.sub(p);let R=1/(x.x*d.y-d.x*x.y);isFinite(R)&&(g.copy(h).multiplyScalar(d.y).addScaledVector(u,-x.y).multiplyScalar(R),m.copy(u).multiplyScalar(x.x).addScaledVector(h,-d.x).multiplyScalar(R),a[w].add(g),a[S].add(g),a[b].add(g),l[w].add(m),l[S].add(m),l[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let w=0,S=v.length;w<S;++w){let b=v[w],R=b.start,F=b.count;for(let D=R,T=R+F;D<T;D+=3)f(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new Y,_=new Y,A=new Y,M=new Y;function E(w){A.fromBufferAttribute(s,w),M.copy(A);let S=a[w];y.copy(S),y.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(M,S);let R=_.dot(l[w])<0?-1:1;o.setXYZW(w,y.x,y.y,y.z,R)}for(let w=0,S=v.length;w<S;++w){let b=v[w],R=b.start,F=b.count;for(let D=R,T=R+F;D<T;D+=3)E(t.getX(D+0)),E(t.getX(D+1)),E(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,x=n.count;p<x;p++)n.setXYZ(p,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,h=new Y,u=new Y;if(t)for(let p=0,x=t.count;p<x;p+=3){let d=t.getX(p+0),g=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,x=e.count;p<x;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),x=0,d=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?x=l[g]*a.data.stride+a.offset:x=l[g]*h;for(let f=0;f<h;f++)p[d++]=c[x++]}return new Ne(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],x=t(p,n);l.push(x)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let x=c[u];h.push(x.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,x=u.length;p<x;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sh=new oe,Yi=new zs,Gr=new Tn,Eh=new Y,Wr=new Y,Xr=new Y,qr=new Y,za=new Y,Yr=new Y,wh=new Y,Zr=new Y,se=class extends $e{constructor(t=new re,e=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(za.fromBufferAttribute(u,t),o?Yr.addScaledVector(za,h):Yr.addScaledVector(za.sub(e),h))}e.add(Yr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(Gr.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Gr,Eh)===null||Yi.origin.distanceToSquared(Eh)>(t.far-t.near)**2))&&(Sh.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(Sh),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,x=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,g=p.length;d<g;d++){let m=p[d],f=o[m.materialIndex],v=Math.max(m.start,x.start),y=Math.min(a.count,Math.min(m.start+m.count,x.start+x.count));for(let _=v,A=y;_<A;_+=3){let M=a.getX(_),E=a.getX(_+1),w=a.getX(_+2);s=$r(this,f,t,n,c,h,u,M,E,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,x.start),g=Math.min(a.count,x.start+x.count);for(let m=d,f=g;m<f;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=$r(this,o,t,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,g=p.length;d<g;d++){let m=p[d],f=o[m.materialIndex],v=Math.max(m.start,x.start),y=Math.min(l.count,Math.min(m.start+m.count,x.start+x.count));for(let _=v,A=y;_<A;_+=3){let M=_,E=_+1,w=_+2;s=$r(this,f,t,n,c,h,u,M,E,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,x.start),g=Math.min(l.count,x.start+x.count);for(let m=d,f=g;m<f;m+=3){let v=m,y=m+1,_=m+2;s=$r(this,o,t,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function bd(i,t,e,n,s,r,o,a){let l;if(t.side===nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ii,a),l===null)return null;Zr.copy(a),Zr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Zr);return c<e.near||c>e.far?null:{distance:c,point:Zr.clone(),object:i}}function $r(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Wr),i.getVertexPosition(l,Xr),i.getVertexPosition(c,qr);let h=bd(i,t,e,n,Wr,Xr,qr,wh);if(h){let u=new Y;Qi.getBarycoord(wh,Wr,Xr,qr,u),s&&(h.uv=Qi.getInterpolatedAttribute(s,a,l,c,u,new Qt)),r&&(h.uv1=Qi.getInterpolatedAttribute(r,a,l,c,u,new Qt)),o&&(h.normal=Qi.getInterpolatedAttribute(o,a,l,c,u,new Y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new Y,materialIndex:0};Qi.getNormal(Wr,Xr,qr,p.normal),h.face=p,h.barycoord=u}return h}var $n=class i extends re{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,x=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(u,2));function d(g,m,f,v,y,_,A,M,E,w,S){let b=_/E,R=A/w,F=_/2,D=A/2,T=M/2,P=E+1,C=w+1,L=0,I=0,k=new Y;for(let W=0;W<C;W++){let X=W*R-D;for(let K=0;K<P;K++){let Q=K*b-F;k[g]=Q*v,k[m]=X*y,k[f]=T,c.push(k.x,k.y,k.z),k[g]=0,k[m]=0,k[f]=M>0?1:-1,h.push(k.x,k.y,k.z),u.push(K/E),u.push(1-W/w),L+=1}}for(let W=0;W<w;W++)for(let X=0;X<E;X++){let K=p+X+P*W,Q=p+X+P*(W+1),B=p+(X+1)+P*(W+1),V=p+(X+1)+P*W;l.push(K,Q,V),l.push(Q,B,V),I+=6}a.addGroup(x,I,S),x+=I,p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let s in n)t[s]=n[s]}return t}function Sd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Au(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Ed={clone:Fs,merge:an},wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends On{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=Sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},bo=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=hi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ai=new Y,Th=new Qt,Ah=new Qt,ln=class extends bo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Il*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,Th,Ah),e.subVectors(Ah,Th)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ga*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ms=-90,bs=1,Nl=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Ms,bs,t,e);s.layers=this.layers,this.add(s);let r=new ln(Ms,bs,t,e);r.layers=this.layers,this.add(r);let o=new ln(Ms,bs,t,e);o.layers=this.layers,this.add(o);let a=new ln(Ms,bs,t,e);a.layers=this.layers,this.add(a);let l=new ln(Ms,bs,t,e);l.layers=this.layers,this.add(l);let c=new ln(Ms,bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,p,x),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},So=class extends gn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ls,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zl=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new So(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Ci});r.uniforms.tEquirect.value=e;let o=new se(s,r),a=e.minFilter;return e.minFilter===ci&&(e.minFilter=Yn),new Nl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Fa=new Y,Ad=new Y,Rd=new ne,zn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fa.subVectors(n,e).cross(Ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Fa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rd.getNormalMatrix(t),s=this.coplanarPoint(Fa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new Tn,jr=new Y,xr=class{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],p=s[7],x=s[8],d=s[9],g=s[10],m=s[11],f=s[12],v=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,p-c,m-x,_-f).normalize(),n[1].setComponents(l+r,p+c,m+x,_+f).normalize(),n[2].setComponents(l+o,p+h,m+d,_+v).normalize(),n[3].setComponents(l-o,p-h,m-d,_-v).normalize(),n[4].setComponents(l-a,p-u,m-g,_-y).normalize(),e===hi)n[5].setComponents(l+a,p+u,m+g,_+y).normalize();else if(e===go)n[5].setComponents(a,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(jr.x=s.normal.x>0?t.max.x:t.min.x,jr.y=s.normal.y>0?t.max.y:t.min.y,jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ru(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cd(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let x;if(c instanceof Float32Array)x=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=i.SHORT;else if(c instanceof Uint32Array)x=i.UNSIGNED_INT;else if(c instanceof Int32Array)x=i.INT;else if(c instanceof Int8Array)x=i.BYTE;else if(c instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((x,d)=>x.start-d.start);let p=0;for(let x=1;x<u.length;x++){let d=u[p],g=u[x];g.start<=d.start+d.count+1?d.count=Math.max(d.count,g.start+g.count-d.start):(++p,u[p]=g)}u.length=p+1;for(let x=0,d=u.length;x<d;x++){let g=u[x];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Rn=class i extends re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,p=e/l,x=[],d=[],g=[],m=[];for(let f=0;f<h;f++){let v=f*p-o;for(let y=0;y<c;y++){let _=y*u-r;d.push(_,-v,0),g.push(0,0,1),m.push(y/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){let y=v+c*f,_=v+c*(f+1),A=v+1+c*(f+1),M=v+1+c*f;x.push(y,_,M),x.push(_,A,M)}this.setIndex(x),this.setAttribute("position",new It(d,3)),this.setAttribute("normal",new It(g,3)),this.setAttribute("uv",new It(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Pd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Id=`#ifdef USE_ALPHAHASH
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
#endif`,Ld=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zd=`#ifdef USE_AOMAP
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
#endif`,Fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kd=`#ifdef USE_BATCHING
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
#endif`,Od=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gd=`#ifdef USE_IRIDESCENCE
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
#endif`,Wd=`#ifdef USE_BUMPMAP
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
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qd=`#define PI 3.141592653589793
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
} // validated`,tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ep=`vec3 transformedNormal = objectNormal;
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
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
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
}`,vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mp=`uniform bool receiveShadow;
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
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ap=`PhysicalMaterial material;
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
#endif`,Rp=`struct PhysicalMaterial {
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
}`,Cp=`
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Op=`#if defined( USE_POINTS_UV )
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
#endif`,Bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`#ifdef USE_MORPHTARGETS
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
#endif`,qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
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
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p0=`float getShadowMask() {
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
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`#include <common>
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
}`,z0=`#if DEPTH_PACKING == 3200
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
}`,F0=`#define DISTANCE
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
}`,k0=`#define DISTANCE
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`uniform float scale;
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
}`,V0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#define LAMBERT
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
}`,q0=`#define LAMBERT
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
}`,Y0=`#define MATCAP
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
}`,Z0=`#define MATCAP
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
}`,$0=`#define NORMAL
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
}`,j0=`#define NORMAL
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
}`,J0=`#define PHONG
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
}`,K0=`#define PHONG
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
}`,Q0=`#define STANDARD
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
}`,tm=`#define STANDARD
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
}`,em=`#define TOON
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
}`,nm=`#define TOON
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
}`,im=`uniform float size;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,om=`uniform vec3 color;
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
}`,am=`uniform float rotation;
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
}`,lm=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Pd,alphahash_pars_fragment:Id,alphamap_fragment:Ld,alphamap_pars_fragment:Dd,alphatest_fragment:Ud,alphatest_pars_fragment:Nd,aomap_fragment:zd,aomap_pars_fragment:Fd,batching_pars_vertex:kd,batching_vertex:Od,begin_vertex:Bd,beginnormal_vertex:Hd,bsdfs:Vd,iridescence_fragment:Gd,bumpmap_pars_fragment:Wd,clipping_planes_fragment:Xd,clipping_planes_pars_fragment:qd,clipping_planes_pars_vertex:Yd,clipping_planes_vertex:Zd,color_fragment:$d,color_pars_fragment:jd,color_pars_vertex:Jd,color_vertex:Kd,common:Qd,cube_uv_reflection_fragment:tp,defaultnormal_vertex:ep,displacementmap_pars_vertex:np,displacementmap_vertex:ip,emissivemap_fragment:sp,emissivemap_pars_fragment:rp,colorspace_fragment:op,colorspace_pars_fragment:ap,envmap_fragment:lp,envmap_common_pars_fragment:cp,envmap_pars_fragment:hp,envmap_pars_vertex:up,envmap_physical_pars_fragment:bp,envmap_vertex:fp,fog_vertex:dp,fog_pars_vertex:pp,fog_fragment:mp,fog_pars_fragment:gp,gradientmap_pars_fragment:xp,lightmap_pars_fragment:vp,lights_lambert_fragment:yp,lights_lambert_pars_fragment:_p,lights_pars_begin:Mp,lights_toon_fragment:Sp,lights_toon_pars_fragment:Ep,lights_phong_fragment:wp,lights_phong_pars_fragment:Tp,lights_physical_fragment:Ap,lights_physical_pars_fragment:Rp,lights_fragment_begin:Cp,lights_fragment_maps:Pp,lights_fragment_end:Ip,logdepthbuf_fragment:Lp,logdepthbuf_pars_fragment:Dp,logdepthbuf_pars_vertex:Up,logdepthbuf_vertex:Np,map_fragment:zp,map_pars_fragment:Fp,map_particle_fragment:kp,map_particle_pars_fragment:Op,metalnessmap_fragment:Bp,metalnessmap_pars_fragment:Hp,morphinstance_vertex:Vp,morphcolor_vertex:Gp,morphnormal_vertex:Wp,morphtarget_pars_vertex:Xp,morphtarget_vertex:qp,normal_fragment_begin:Yp,normal_fragment_maps:Zp,normal_pars_fragment:$p,normal_pars_vertex:jp,normal_vertex:Jp,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:t0,clearcoat_pars_fragment:e0,iridescence_pars_fragment:n0,opaque_fragment:i0,packing:s0,premultiplied_alpha_fragment:r0,project_vertex:o0,dithering_fragment:a0,dithering_pars_fragment:l0,roughnessmap_fragment:c0,roughnessmap_pars_fragment:h0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:f0,shadowmap_vertex:d0,shadowmask_pars_fragment:p0,skinbase_vertex:m0,skinning_pars_vertex:g0,skinning_vertex:x0,skinnormal_vertex:v0,specularmap_fragment:y0,specularmap_pars_fragment:_0,tonemapping_fragment:M0,tonemapping_pars_fragment:b0,transmission_fragment:S0,transmission_pars_fragment:E0,uv_pars_fragment:w0,uv_pars_vertex:T0,uv_vertex:A0,worldpos_vertex:R0,background_vert:C0,background_frag:P0,backgroundCube_vert:I0,backgroundCube_frag:L0,cube_vert:D0,cube_frag:U0,depth_vert:N0,depth_frag:z0,distanceRGBA_vert:F0,distanceRGBA_frag:k0,equirect_vert:O0,equirect_frag:B0,linedashed_vert:H0,linedashed_frag:V0,meshbasic_vert:G0,meshbasic_frag:W0,meshlambert_vert:X0,meshlambert_frag:q0,meshmatcap_vert:Y0,meshmatcap_frag:Z0,meshnormal_vert:$0,meshnormal_frag:j0,meshphong_vert:J0,meshphong_frag:K0,meshphysical_vert:Q0,meshphysical_frag:tm,meshtoon_vert:em,meshtoon_frag:nm,points_vert:im,points_frag:sm,shadow_vert:rm,shadow_frag:om,sprite_vert:am,sprite_frag:lm},bt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},qn={basic:{uniforms:an([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:an([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:an([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:an([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:an([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:an([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:an([bt.points,bt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:an([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:an([bt.common,bt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:an([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:an([bt.sprite,bt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:an([bt.common,bt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:an([bt.lights,bt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};qn.physical={uniforms:an([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Jr={r:0,b:0,g:0},$i=new We,cm=new oe;function hm(i,t,e,n,s,r,o){let a=new Ft(0),l=r===!0?0:1,c,h,u=null,p=0,x=null;function d(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function g(v){let y=!1,_=d(v);_===null?f(a,l):_&&_.isColor&&(f(_,1),y=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let _=d(y);_&&(_.isCubeTexture||_.mapping===zo)?(h===void 0&&(h=new se(new $n(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Fs(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),$i.copy(y.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cm.makeRotationFromEuler($i)),h.material.toneMapped=pe.getTransfer(_.colorSpace)!==ge,(u!==_||p!==_.version||x!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,p=_.version,x=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new se(new Rn(2,2),new An({name:"BackgroundMaterial",uniforms:Fs(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=pe.getTransfer(_.colorSpace)!==ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||p!==_.version||x!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,p=_.version,x=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,y){v.getRGB(Jr,Au(i)),n.buffers.color.setClear(Jr.r,Jr.g,Jr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(a,l)},render:g,addToRenderList:m}}function um(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(b,R,F,D,T){let P=!1,C=u(D,F,R);r!==C&&(r=C,c(r.object)),P=x(b,D,F,T),P&&d(b,D,F,T),T!==null&&t.update(T,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,_(b,R,F,D),T!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(T).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,R,F){let D=F.wireframe===!0,T=n[b.id];T===void 0&&(T={},n[b.id]=T);let P=T[R.id];P===void 0&&(P={},T[R.id]=P);let C=P[D];return C===void 0&&(C=p(l()),P[D]=C),C}function p(b){let R=[],F=[],D=[];for(let T=0;T<e;T++)R[T]=0,F[T]=0,D[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:D,object:b,attributes:{},index:null}}function x(b,R,F,D){let T=r.attributes,P=R.attributes,C=0,L=F.getAttributes();for(let I in L)if(L[I].location>=0){let W=T[I],X=P[I];if(X===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),W===void 0||W.attribute!==X||X&&W.data!==X.data)return!0;C++}return r.attributesNum!==C||r.index!==D}function d(b,R,F,D){let T={},P=R.attributes,C=0,L=F.getAttributes();for(let I in L)if(L[I].location>=0){let W=P[I];W===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(W=b.instanceColor));let X={};X.attribute=W,W&&W.data&&(X.data=W.data),T[I]=X,C++}r.attributes=T,r.attributesNum=C,r.index=D}function g(){let b=r.newAttributes;for(let R=0,F=b.length;R<F;R++)b[R]=0}function m(b){f(b,0)}function f(b,R){let F=r.newAttributes,D=r.enabledAttributes,T=r.attributeDivisors;F[b]=1,D[b]===0&&(i.enableVertexAttribArray(b),D[b]=1),T[b]!==R&&(i.vertexAttribDivisor(b,R),T[b]=R)}function v(){let b=r.newAttributes,R=r.enabledAttributes;for(let F=0,D=R.length;F<D;F++)R[F]!==b[F]&&(i.disableVertexAttribArray(F),R[F]=0)}function y(b,R,F,D,T,P,C){C===!0?i.vertexAttribIPointer(b,R,F,T,P):i.vertexAttribPointer(b,R,F,D,T,P)}function _(b,R,F,D){g();let T=D.attributes,P=F.getAttributes(),C=R.defaultAttributeValues;for(let L in P){let I=P[L];if(I.location>=0){let k=T[L];if(k===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(k=b.instanceColor)),k!==void 0){let W=k.normalized,X=k.itemSize,K=t.get(k);if(K===void 0)continue;let Q=K.buffer,B=K.type,V=K.bytesPerElement,J=B===i.INT||B===i.UNSIGNED_INT||k.gpuType===gc;if(k.isInterleavedBufferAttribute){let nt=k.data,lt=nt.stride,mt=k.offset;if(nt.isInstancedInterleavedBuffer){for(let ut=0;ut<I.locationSize;ut++)f(I.location+ut,nt.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ut=0;ut<I.locationSize;ut++)m(I.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ut=0;ut<I.locationSize;ut++)y(I.location+ut,X/I.locationSize,B,W,lt*V,(mt+X/I.locationSize*ut)*V,J)}else{if(k.isInstancedBufferAttribute){for(let nt=0;nt<I.locationSize;nt++)f(I.location+nt,k.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let nt=0;nt<I.locationSize;nt++)m(I.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let nt=0;nt<I.locationSize;nt++)y(I.location+nt,X/I.locationSize,B,W,X*V,X/I.locationSize*nt*V,J)}}else if(C!==void 0){let W=C[L];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(I.location,W);break;case 3:i.vertexAttrib3fv(I.location,W);break;case 4:i.vertexAttrib4fv(I.location,W);break;default:i.vertexAttrib1fv(I.location,W)}}}}v()}function A(){w();for(let b in n){let R=n[b];for(let F in R){let D=R[F];for(let T in D)h(D[T].object),delete D[T];delete R[F]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let F in R){let D=R[F];for(let T in D)h(D[T].object),delete D[T];delete R[F]}delete n[b.id]}function E(b){for(let R in n){let F=n[R];if(F[b.id]===void 0)continue;let D=F[b.id];for(let T in D)h(D[T].object),delete D[T];delete F[b.id]}}function w(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function fm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let x=0;for(let d=0;d<u;d++)x+=h[d];e.update(x,n,1)}function l(c,h,u,p){if(u===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let d=0;d<c.length;d++)o(c[d],h[d],p[d]);else{x.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g]*p[g];e.update(d,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function dm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Fn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let w=E===as&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==di&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Zn&&!w)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=d>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:x,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:A,maxSamples:M}}function pm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new zn,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let x=u.length!==0||p||n!==0||s;return s=p,n=u.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,x){let d=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,y=v*4,_=f.clippingState||null;l.value=_,_=h(d,p,y,x);for(let A=0;A!==y;++A)_[A]=e[A];f.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,x,d){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,d!==!0||m===null){let f=x+g*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,_=x;y!==g;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function mm(i){let t=new WeakMap;function e(o,a){return a===el?o.mapping=Ls:a===nl&&(o.mapping=Ds),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===el||a===nl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new zl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ks=class extends bo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ws=4,Rh=[.125,.215,.35,.446,.526,.582],ts=20,ka=new ks,Ch=new Ft,Oa=null,Ba=0,Ha=0,Va=!1,Ji=(1+Math.sqrt(5))/2,Ss=1/Ji,Ph=[new Y(-Ji,Ss,0),new Y(Ji,Ss,0),new Y(-Ss,0,Ji),new Y(Ss,0,Ji),new Y(0,Ji,-Ss),new Y(0,Ji,Ss),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],Os=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oa,Ba,Ha),this._renderer.xr.enabled=Va,t.scissorTest=!1,Kr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:as,format:Fn,colorSpace:Vs,depthBuffer:!1},s=Ih(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ih(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gm(r)),this._blurMaterial=xm(r,t,e)}return s}_compileMaterial(t){let e=new se(this._lodPlanes[0],t);this._renderer.compile(e,ka)}_sceneToCubeUV(t,e,n,s){let a=new ln(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Ch),h.toneMapping=Pi,h.autoClear=!1;let x=new Xe({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),d=new se(new $n,x),g=!1,m=t.background;m?m.isColor&&(x.color.copy(m),t.background=null,g=!0):(x.color.copy(Ch),g=!0);for(let f=0;f<6;f++){let v=f%3;v===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):v===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let y=this._cubeSize;Kr(s,v*y,f>2?y:0,y,y),h.setRenderTarget(s),g&&h.render(d,a),h.render(t,a)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ls||t.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Kr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ka)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ph[(s-r-1)%Ph.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new se(this._lodPlanes[s],c),p=c.uniforms,x=this._sizeLods[n]-1,d=isFinite(r)?Math.PI/(2*x):2*Math.PI/(2*ts-1),g=r/d,m=isFinite(r)?1+Math.floor(h*g):ts;m>ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ts}`);let f=[],v=0;for(let E=0;E<ts;++E){let w=E/g,S=Math.exp(-w*w/2);f.push(S),E===0?v+=S:E<m&&(v+=2*S)}for(let E=0;E<f.length;E++)f[E]=f[E]/v;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:y}=this;p.dTheta.value=d,p.mipInt.value=y-n;let _=this._sizeLods[s],A=3*_*(s>y-ws?s-y+ws:0),M=4*(this._cubeSize-_);Kr(e,A,M,3*_,2*_),l.setRenderTarget(e),l.render(u,ka)}};function gm(i){let t=[],e=[],n=[],s=i,r=i-ws+1+Rh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ws?l=Rh[o-i+ws-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],x=6,d=6,g=3,m=2,f=1,v=new Float32Array(g*d*x),y=new Float32Array(m*d*x),_=new Float32Array(f*d*x);for(let M=0;M<x;M++){let E=M%3*2/3-1,w=M>2?0:-1,S=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];v.set(S,g*d*M),y.set(p,m*d*M);let b=[M,M,M,M,M,M];_.set(b,f*d*M)}let A=new re;A.setAttribute("position",new Ne(v,g)),A.setAttribute("uv",new Ne(y,m)),A.setAttribute("faceIndex",new Ne(_,f)),t.push(A),s>ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ih(i,t,e){let n=new kn(i,t,e);return n.texture.mapping=zo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Kr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function xm(i,t,e){let n=new Float32Array(ts),s=new Y(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Lh(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Dh(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Ec(){return`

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
	`}function vm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===el||l===nl,h=l===Ls||l===Ds;if(c||h){let u=t.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Os(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let x=a.image;return c&&x&&x.height>0||h&&x&&s(x)?(e===null&&(e=new Os(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ym(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function _m(i,t,e,n){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let d in p.attributes)t.remove(p.attributes[d]);for(let d in p.morphAttributes){let g=p.morphAttributes[d];for(let m=0,f=g.length;m<f;m++)t.remove(g[m])}p.removeEventListener("dispose",o),delete s[p.id];let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let d in p)t.update(p[d],i.ARRAY_BUFFER);let x=u.morphAttributes;for(let d in x){let g=x[d];for(let m=0,f=g.length;m<f;m++)t.update(g[m],i.ARRAY_BUFFER)}}function c(u){let p=[],x=u.index,d=u.attributes.position,g=0;if(x!==null){let v=x.array;g=x.version;for(let y=0,_=v.length;y<_;y+=3){let A=v[y+0],M=v[y+1],E=v[y+2];p.push(A,M,M,E,E,A)}}else if(d!==void 0){let v=d.array;g=d.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let A=y+0,M=y+1,E=y+2;p.push(A,M,M,E,E,A)}}else return;let m=new(wu(p)?Mo:_o)(p,1);m.version=g;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let p=r.get(u);if(p){let x=u.index;x!==null&&p.version<x.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Mm(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,x){i.drawElements(n,x,r,p*o),e.update(x,n,1)}function c(p,x,d){d!==0&&(i.drawElementsInstanced(n,x,r,p*o,d),e.update(x,n,d))}function h(p,x,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,r,p,0,d);let m=0;for(let f=0;f<d;f++)m+=x[f];e.update(m,n,1)}function u(p,x,d,g){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)c(p[f]/o,x[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(n,x,0,r,p,0,g,0,d);let f=0;for(let v=0;v<d;v++)f+=x[v]*g[v];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function bm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sm(i,t,e){let n=new WeakMap,s=new Me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let x=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;x===!0&&(y=1),d===!0&&(y=2),g===!0&&(y=3);let _=a.attributes.position.count*y,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*A*4*u),E=new yo(M,_,A,u);E.type=Zn,E.needsUpdate=!0;let w=y*4;for(let b=0;b<u;b++){let R=m[b],F=f[b],D=v[b],T=_*A*4*b;for(let P=0;P<R.count;P++){let C=P*w;x===!0&&(s.fromBufferAttribute(R,P),M[T+C+0]=s.x,M[T+C+1]=s.y,M[T+C+2]=s.z,M[T+C+3]=0),d===!0&&(s.fromBufferAttribute(F,P),M[T+C+4]=s.x,M[T+C+5]=s.y,M[T+C+6]=s.z,M[T+C+7]=0),g===!0&&(s.fromBufferAttribute(D,P),M[T+C+8]=s.x,M[T+C+9]=s.y,M[T+C+10]=s.z,M[T+C+11]=D.itemSize===4?s.w:1)}}p={count:u,texture:E,size:new Qt(_,A)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let x=0;for(let g=0;g<c.length;g++)x+=c[g];let d=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Em(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Eo=class extends gn{constructor(t,e,n,s,r,o,a,l,c,h=Rs){if(h!==Rs&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Rs&&(n=es),n===void 0&&h===Ns&&(n=Us),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Cu=new gn,Uh=new Eo(1,1),Pu=new yo,Iu=new Ul,Lu=new So,Nh=[],zh=[],Fh=new Float32Array(16),kh=new Float32Array(9),Oh=new Float32Array(4);function Gs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Nh[s];if(r===void 0&&(r=new Float32Array(s),Nh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ko(i,t){let e=zh[t];e===void 0&&(e=new Int32Array(t),zh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function wm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function Cm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Oh.set(n),i.uniformMatrix2fv(this.addr,!1,Oh),Be(e,n)}}function Pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;kh.set(n),i.uniformMatrix3fv(this.addr,!1,kh),Be(e,n)}}function Im(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Fh.set(n),i.uniformMatrix4fv(this.addr,!1,Fh),Be(e,n)}}function Lm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function Bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uh.compareFunction=Eu,r=Uh):r=Cu,e.setTexture2D(t||r,s)}function Hm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Iu,s)}function Vm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Lu,s)}function Gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pu,s)}function Wm(i){switch(i){case 5126:return wm;case 35664:return Tm;case 35665:return Am;case 35666:return Rm;case 35674:return Cm;case 35675:return Pm;case 35676:return Im;case 5124:case 35670:return Lm;case 35667:case 35671:return Dm;case 35668:case 35672:return Um;case 35669:case 35673:return Nm;case 5125:return zm;case 36294:return Fm;case 36295:return km;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Vm;case 36289:case 36303:case 36311:case 36292:return Gm}}function Xm(i,t){i.uniform1fv(this.addr,t)}function qm(i,t){let e=Gs(t,this.size,2);i.uniform2fv(this.addr,e)}function Ym(i,t){let e=Gs(t,this.size,3);i.uniform3fv(this.addr,e)}function Zm(i,t){let e=Gs(t,this.size,4);i.uniform4fv(this.addr,e)}function $m(i,t){let e=Gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jm(i,t){let e=Gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jm(i,t){let e=Gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Km(i,t){i.uniform1iv(this.addr,t)}function Qm(i,t){i.uniform2iv(this.addr,t)}function tg(i,t){i.uniform3iv(this.addr,t)}function eg(i,t){i.uniform4iv(this.addr,t)}function ng(i,t){i.uniform1uiv(this.addr,t)}function ig(i,t){i.uniform2uiv(this.addr,t)}function sg(i,t){i.uniform3uiv(this.addr,t)}function rg(i,t){i.uniform4uiv(this.addr,t)}function og(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Cu,r[o])}function ag(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Iu,r[o])}function lg(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Lu,r[o])}function cg(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pu,r[o])}function hg(i){switch(i){case 5126:return Xm;case 35664:return qm;case 35665:return Ym;case 35666:return Zm;case 35674:return $m;case 35675:return jm;case 35676:return Jm;case 5124:case 35670:return Km;case 35667:case 35671:return Qm;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}var Fl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wm(e.type)}},kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hg(e.type)}},Ol=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ga=/(\w+)(\])?(\[|\.)?/g;function Bh(i,t){i.seq.push(t),i.map[t.id]=t}function ug(i,t,e){let n=i.name,s=n.length;for(Ga.lastIndex=0;;){let r=Ga.exec(n),o=Ga.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Bh(e,c===void 0?new Fl(a,i,t):new kl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ol(a),Bh(e,u)),e=u}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ug(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Hh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var fg=37297,dg=0;function pg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Vh=new ne;function mg(i){pe._getMatrix(Vh,pe.workingColorSpace,i);let t=`mat3( ${Vh.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Fo:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+pg(i.getShaderSource(t),o)}else return s}function gg(i,t){let e=mg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function xg(i,t){let e;switch(t){case Gf:e="Linear";break;case Wf:e="Reinhard";break;case Xf:e="Cineon";break;case mc:e="ACESFilmic";break;case Yf:e="AgX";break;case Zf:e="Neutral";break;case qf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qr=new Y;function vg(){pe.getLuminanceCoefficients(Qr);let i=Qr.x.toFixed(4),t=Qr.y.toFixed(4),e=Qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function _g(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Mg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function dr(i){return i!==""}function Wh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(i){return i.replace(bg,Eg)}var Sg=new Map;function Eg(i,t){let e=Kt[t];if(e===void 0){let n=Sg.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Bl(e)}var wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(i){return i.replace(wg,Tg)}function Tg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ag(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===du?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===dc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function Rg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ls:case Ds:t="ENVMAP_TYPE_CUBE";break;case zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Cg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ds:t="ENVMAP_MODE_REFRACTION";break}return t}function Pg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pc:t="ENVMAP_BLENDING_MULTIPLY";break;case Hf:t="ENVMAP_BLENDING_MIX";break;case Vf:t="ENVMAP_BLENDING_ADD";break}return t}function Ig(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Lg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ag(e),c=Rg(e),h=Cg(e),u=Pg(e),p=Ig(e),x=yg(e),d=_g(r),g=s.createProgram(),m,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(dr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(dr).join(`
`),f.length>0&&(f+=`
`)):(m=[Yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),f=[Yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Pi?xg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,gg("linearToOutputTexel",e.outputColorSpace),vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dr).join(`
`)),o=Bl(o),o=Wh(o,e),o=Xh(o,e),a=Bl(a),a=Wh(a,e),a=Xh(a,e),o=qh(o),a=qh(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=v+m+o,_=v+f+a,A=Hh(s,s.VERTEX_SHADER,y),M=Hh(s,s.FRAGMENT_SHADER,_);s.attachShader(g,A),s.attachShader(g,M),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g).trim(),D=s.getShaderInfoLog(A).trim(),T=s.getShaderInfoLog(M).trim(),P=!0,C=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,M);else{let L=Gh(s,A,"vertex"),I=Gh(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+L+`
`+I)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(D===""||T==="")&&(C=!1);C&&(R.diagnostics={runnable:P,programLog:F,vertexShader:{log:D,prefix:m},fragmentShader:{log:T,prefix:f}})}s.deleteShader(A),s.deleteShader(M),w=new Ps(s,g),S=Mg(s,g)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,fg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=M,this}var Dg=0,Hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vl(t),e.set(t,n)),n}},Vl=class{constructor(t){this.id=Dg++,this.code=t,this.usedTimes=0}};function Ug(i,t,e,n,s,r,o){let a=new gr,l=new Hl,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,x=s.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,R,F,D){let T=F.fog,P=D.geometry,C=S.isMeshStandardMaterial?F.environment:null,L=(S.isMeshStandardMaterial?e:t).get(S.envMap||C),I=L&&L.mapping===zo?L.image.height:null,k=d[S.type];S.precision!==null&&(x=s.getMaxPrecision(S.precision),x!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",x,"instead."));let W=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,X=W!==void 0?W.length:0,K=0;P.morphAttributes.position!==void 0&&(K=1),P.morphAttributes.normal!==void 0&&(K=2),P.morphAttributes.color!==void 0&&(K=3);let Q,B,V,J;if(k){let ce=qn[k];Q=ce.vertexShader,B=ce.fragmentShader}else Q=S.vertexShader,B=S.fragmentShader,l.update(S),V=l.getVertexShaderID(S),J=l.getFragmentShaderID(S);let nt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),mt=D.isInstancedMesh===!0,ut=D.isBatchedMesh===!0,Rt=!!S.map,Ct=!!S.matcap,Zt=!!L,q=!!S.aoMap,ue=!!S.lightMap,Ht=!!S.bumpMap,Gt=!!S.normalMap,Dt=!!S.displacementMap,le=!!S.emissiveMap,Ut=!!S.metalnessMap,O=!!S.roughnessMap,U=S.anisotropy>0,et=S.clearcoat>0,ht=S.dispersion>0,dt=S.iridescence>0,ct=S.sheen>0,Ot=S.transmission>0,St=U&&!!S.anisotropyMap,Tt=et&&!!S.clearcoatMap,ae=et&&!!S.clearcoatNormalMap,vt=et&&!!S.clearcoatRoughnessMap,Pt=dt&&!!S.iridescenceMap,Wt=dt&&!!S.iridescenceThicknessMap,Xt=ct&&!!S.sheenColorMap,gt=ct&&!!S.sheenRoughnessMap,$t=!!S.specularMap,Bt=!!S.specularColorMap,me=!!S.specularIntensityMap,Z=Ot&&!!S.transmissionMap,Et=Ot&&!!S.thicknessMap,at=!!S.gradientMap,ft=!!S.alphaMap,At=S.alphaTest>0,_t=!!S.alphaHash,jt=!!S.extensions,ye=Pi;S.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ye=i.toneMapping);let Te={shaderID:k,shaderType:S.type,shaderName:S.name,vertexShader:Q,fragmentShader:B,defines:S.defines,customVertexShaderID:V,customFragmentShaderID:J,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:x,batching:ut,batchingColor:ut&&D._colorsTexture!==null,instancing:mt,instancingColor:mt&&D.instanceColor!==null,instancingMorph:mt&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Vs,alphaToCoverage:!!S.alphaToCoverage,map:Rt,matcap:Ct,envMap:Zt,envMapMode:Zt&&L.mapping,envMapCubeUVHeight:I,aoMap:q,lightMap:ue,bumpMap:Ht,normalMap:Gt,displacementMap:p&&Dt,emissiveMap:le,normalMapObjectSpace:Gt&&S.normalMapType===Kf,normalMapTangentSpace:Gt&&S.normalMapType===Sc,metalnessMap:Ut,roughnessMap:O,anisotropy:U,anisotropyMap:St,clearcoat:et,clearcoatMap:Tt,clearcoatNormalMap:ae,clearcoatRoughnessMap:vt,dispersion:ht,iridescence:dt,iridescenceMap:Pt,iridescenceThicknessMap:Wt,sheen:ct,sheenColorMap:Xt,sheenRoughnessMap:gt,specularMap:$t,specularColorMap:Bt,specularIntensityMap:me,transmission:Ot,transmissionMap:Z,thicknessMap:Et,gradientMap:at,opaque:S.transparent===!1&&S.blending===As&&S.alphaToCoverage===!1,alphaMap:ft,alphaTest:At,alphaHash:_t,combine:S.combine,mapUv:Rt&&g(S.map.channel),aoMapUv:q&&g(S.aoMap.channel),lightMapUv:ue&&g(S.lightMap.channel),bumpMapUv:Ht&&g(S.bumpMap.channel),normalMapUv:Gt&&g(S.normalMap.channel),displacementMapUv:Dt&&g(S.displacementMap.channel),emissiveMapUv:le&&g(S.emissiveMap.channel),metalnessMapUv:Ut&&g(S.metalnessMap.channel),roughnessMapUv:O&&g(S.roughnessMap.channel),anisotropyMapUv:St&&g(S.anisotropyMap.channel),clearcoatMapUv:Tt&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:ae&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:gt&&g(S.sheenRoughnessMap.channel),specularMapUv:$t&&g(S.specularMap.channel),specularColorMapUv:Bt&&g(S.specularColorMap.channel),specularIntensityMapUv:me&&g(S.specularIntensityMap.channel),transmissionMapUv:Z&&g(S.transmissionMap.channel),thicknessMapUv:Et&&g(S.thicknessMap.channel),alphaMapUv:ft&&g(S.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Gt||U),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Rt||ft),fog:!!T,useFog:S.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:lt,skinning:D.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:K,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:Rt&&S.map.isVideoTexture===!0&&pe.getTransfer(S.map.colorSpace)===ge,decodeVideoTextureEmissive:le&&S.emissiveMap.isVideoTexture===!0&&pe.getTransfer(S.emissiveMap.colorSpace)===ge,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ue,flipSided:S.side===nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:jt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&S.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function f(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)b.push(R),b.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(v(b,S),y(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let b=d[S.type],R;if(b){let F=qn[b];R=Ed.clone(F.uniforms)}else R=S.uniforms;return R}function A(S,b){let R;for(let F=0,D=h.length;F<D;F++){let T=h[F];if(T.cacheKey===b){R=T,++R.usedTimes;break}}return R===void 0&&(R=new Lg(i,b,S,r),h.push(R)),R}function M(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:A,releaseProgram:M,releaseShaderCache:E,programs:h,dispose:w}}function Ng(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function zg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $h(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,p,x,d,g,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:p,material:x,groupOrder:d,renderOrder:u.renderOrder,z:g,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=x,f.groupOrder=d,f.renderOrder=u.renderOrder,f.z=g,f.group=m),t++,f}function a(u,p,x,d,g,m){let f=o(u,p,x,d,g,m);x.transmission>0?n.push(f):x.transparent===!0?s.push(f):e.push(f)}function l(u,p,x,d,g,m){let f=o(u,p,x,d,g,m);x.transmission>0?n.unshift(f):x.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,p){e.length>1&&e.sort(u||zg),n.length>1&&n.sort(p||Zh),s.length>1&&s.sort(p||Zh)}function h(){for(let u=t,p=i.length;u<p;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Fg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new $h,i.set(n,[o])):s>=r.length?(o=new $h,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function kg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Y,color:new Ft};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function Og(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Bg=0;function Hg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Vg(i){let t=new kg,e=Og(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Y);let s=new Y,r=new oe,o=new oe;function a(c){let h=0,u=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let x=0,d=0,g=0,m=0,f=0,v=0,y=0,_=0,A=0,M=0,E=0;c.sort(Hg);for(let S=0,b=c.length;S<b;S++){let R=c[S],F=R.color,D=R.intensity,T=R.distance,P=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=F.r*D,u+=F.g*D,p+=F.b*D;else if(R.isLightProbe){for(let C=0;C<9;C++)n.probe[C].addScaledVector(R.sh.coefficients[C],D);E++}else if(R.isDirectionalLight){let C=t.get(R);if(C.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let L=R.shadow,I=e.get(R);I.shadowIntensity=L.intensity,I.shadowBias=L.bias,I.shadowNormalBias=L.normalBias,I.shadowRadius=L.radius,I.shadowMapSize=L.mapSize,n.directionalShadow[x]=I,n.directionalShadowMap[x]=P,n.directionalShadowMatrix[x]=R.shadow.matrix,v++}n.directional[x]=C,x++}else if(R.isSpotLight){let C=t.get(R);C.position.setFromMatrixPosition(R.matrixWorld),C.color.copy(F).multiplyScalar(D),C.distance=T,C.coneCos=Math.cos(R.angle),C.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),C.decay=R.decay,n.spot[g]=C;let L=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,L.updateMatrices(R),R.castShadow&&M++),n.spotLightMatrix[g]=L.matrix,R.castShadow){let I=e.get(R);I.shadowIntensity=L.intensity,I.shadowBias=L.bias,I.shadowNormalBias=L.normalBias,I.shadowRadius=L.radius,I.shadowMapSize=L.mapSize,n.spotShadow[g]=I,n.spotShadowMap[g]=P,_++}g++}else if(R.isRectAreaLight){let C=t.get(R);C.color.copy(F).multiplyScalar(D),C.halfWidth.set(R.width*.5,0,0),C.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=C,m++}else if(R.isPointLight){let C=t.get(R);if(C.color.copy(R.color).multiplyScalar(R.intensity),C.distance=R.distance,C.decay=R.decay,R.castShadow){let L=R.shadow,I=e.get(R);I.shadowIntensity=L.intensity,I.shadowBias=L.bias,I.shadowNormalBias=L.normalBias,I.shadowRadius=L.radius,I.shadowMapSize=L.mapSize,I.shadowCameraNear=L.camera.near,I.shadowCameraFar=L.camera.far,n.pointShadow[d]=I,n.pointShadowMap[d]=P,n.pointShadowMatrix[d]=R.shadow.matrix,y++}n.point[d]=C,d++}else if(R.isHemisphereLight){let C=t.get(R);C.skyColor.copy(R.color).multiplyScalar(D),C.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[f]=C,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let w=n.hash;(w.directionalLength!==x||w.pointLength!==d||w.spotLength!==g||w.rectAreaLength!==m||w.hemiLength!==f||w.numDirectionalShadows!==v||w.numPointShadows!==y||w.numSpotShadows!==_||w.numSpotMaps!==A||w.numLightProbes!==E)&&(n.directional.length=x,n.spot.length=g,n.rectArea.length=m,n.point.length=d,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+A-M,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=E,w.directionalLength=x,w.pointLength=d,w.spotLength=g,w.rectAreaLength=m,w.hemiLength=f,w.numDirectionalShadows=v,w.numPointShadows=y,w.numSpotShadows=_,w.numSpotMaps=A,w.numLightProbes=E,n.version=Bg++)}function l(c,h){let u=0,p=0,x=0,d=0,g=0,m=h.matrixWorldInverse;for(let f=0,v=c.length;f<v;f++){let y=c[f];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[x];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),x++}else if(y.isRectAreaLight){let _=n.rectArea[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),d++}else if(y.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function jh(i){let t=new Vg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Gg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new jh(i),t.set(s,[a])):r>=o.length?(a=new jh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gl=class extends On{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wl=class extends On{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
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
}`;function qg(i,t,e){let n=new xr,s=new Qt,r=new Qt,o=new Me,a=new Gl({depthPacking:Jf}),l=new Wl,c={},h=e.maxTextureSize,u={[Ii]:nn,[nn]:Ii,[Ue]:Ue},p=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let d=new re;d.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new se(d,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=du;let f=this.type;this.render=function(M,E,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ci),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=f!==ai&&this.type===ai,T=f===ai&&this.type!==ai;for(let P=0,C=M.length;P<C;P++){let L=M[P],I=L.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let k=I.getFrameExtents();if(s.multiply(k),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,I.mapSize.y=r.y)),I.map===null||D===!0||T===!0){let X=this.type!==ai?{minFilter:Sn,magFilter:Sn}:{};I.map!==null&&I.map.dispose(),I.map=new kn(s.x,s.y,X),I.map.texture.name=L.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();let W=I.getViewportCount();for(let X=0;X<W;X++){let K=I.getViewport(X);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),F.viewport(o),I.updateMatrices(L,X),n=I.getFrustum(),_(E,w,I.camera,L,this.type)}I.isPointLightShadow!==!0&&this.type===ai&&v(I,w),I.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,R)};function v(M,E){let w=t.update(g);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,x.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new kn(s.x,s.y)),p.uniforms.shadow_pass.value=M.map.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(E,null,w,p,g,null),x.uniforms.shadow_pass.value=M.mapPass.texture,x.uniforms.resolution.value=M.mapSize,x.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(E,null,w,x,g,null)}function y(M,E,w,S){let b=null,R=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)b=R;else if(b=w.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let F=b.uuid,D=E.uuid,T=c[F];T===void 0&&(T={},c[F]=T);let P=T[D];P===void 0&&(P=b.clone(),T[D]=P,E.addEventListener("dispose",A)),b=P}if(b.visible=E.visible,b.wireframe=E.wireframe,S===ai?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=i.properties.get(b);F.light=w}return b}function _(M,E,w,S,b){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===ai)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let D=t.update(M),T=M.material;if(Array.isArray(T)){let P=D.groups;for(let C=0,L=P.length;C<L;C++){let I=P[C],k=T[I.materialIndex];if(k&&k.visible){let W=y(M,k,S,b);M.onBeforeShadow(i,M,E,w,D,W,I),i.renderBufferDirect(w,null,D,W,M,I),M.onAfterShadow(i,M,E,w,D,W,I)}}}else if(T.visible){let P=y(M,T,S,b);M.onBeforeShadow(i,M,E,w,D,P,null),i.renderBufferDirect(w,null,D,P,M,null),M.onAfterShadow(i,M,E,w,D,P,null)}}let F=M.children;for(let D=0,T=F.length;D<T;D++)_(F[D],E,w,S,b)}function A(M){M.target.removeEventListener("dispose",A);for(let w in c){let S=c[w],b=M.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var Yg={[Za]:$a,[ja]:Qa,[Ja]:tl,[Is]:Ka,[$a]:Za,[Qa]:ja,[tl]:Ja,[Ka]:Is};function Zg(i,t){function e(){let Z=!1,Et=new Me,at=null,ft=new Me(0,0,0,0);return{setMask:function(At){at!==At&&!Z&&(i.colorMask(At,At,At,At),at=At)},setLocked:function(At){Z=At},setClear:function(At,_t,jt,ye,Te){Te===!0&&(At*=ye,_t*=ye,jt*=ye),Et.set(At,_t,jt,ye),ft.equals(Et)===!1&&(i.clearColor(At,_t,jt,ye),ft.copy(Et))},reset:function(){Z=!1,at=null,ft.set(-1,0,0,0)}}}function n(){let Z=!1,Et=!1,at=null,ft=null,At=null;return{setReversed:function(_t){if(Et!==_t){let jt=t.get("EXT_clip_control");Et?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);let ye=At;At=null,this.setClear(ye)}Et=_t},getReversed:function(){return Et},setTest:function(_t){_t?nt(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(_t){at!==_t&&!Z&&(i.depthMask(_t),at=_t)},setFunc:function(_t){if(Et&&(_t=Yg[_t]),ft!==_t){switch(_t){case Za:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case ja:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Ja:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case Qa:i.depthFunc(i.GREATER);break;case tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=_t}},setLocked:function(_t){Z=_t},setClear:function(_t){At!==_t&&(Et&&(_t=1-_t),i.clearDepth(_t),At=_t)},reset:function(){Z=!1,at=null,ft=null,At=null,Et=!1}}}function s(){let Z=!1,Et=null,at=null,ft=null,At=null,_t=null,jt=null,ye=null,Te=null;return{setTest:function(ce){Z||(ce?nt(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(ce){Et!==ce&&!Z&&(i.stencilMask(ce),Et=ce)},setFunc:function(ce,fn,Ke){(at!==ce||ft!==fn||At!==Ke)&&(i.stencilFunc(ce,fn,Ke),at=ce,ft=fn,At=Ke)},setOp:function(ce,fn,Ke){(_t!==ce||jt!==fn||ye!==Ke)&&(i.stencilOp(ce,fn,Ke),_t=ce,jt=fn,ye=Ke)},setLocked:function(ce){Z=ce},setClear:function(ce){Te!==ce&&(i.clearStencil(ce),Te=ce)},reset:function(){Z=!1,Et=null,at=null,ft=null,At=null,_t=null,jt=null,ye=null,Te=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,x=[],d=null,g=!1,m=null,f=null,v=null,y=null,_=null,A=null,M=null,E=new Ft(0,0,0),w=0,S=!1,b=null,R=null,F=null,D=null,T=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,L=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(I)[1]),C=L>=1):I.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),C=L>=2);let k=null,W={},X=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),Q=new Me().fromArray(X),B=new Me().fromArray(K);function V(Z,Et,at,ft){let At=new Uint8Array(4),_t=i.createTexture();i.bindTexture(Z,_t),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<at;jt++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(Et+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return _t}let J={};J[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(Is),Ht(!1),Gt(Qc),nt(i.CULL_FACE),q(Ci);function nt(Z){h[Z]!==!0&&(i.enable(Z),h[Z]=!0)}function lt(Z){h[Z]!==!1&&(i.disable(Z),h[Z]=!1)}function mt(Z,Et){return u[Z]!==Et?(i.bindFramebuffer(Z,Et),u[Z]=Et,Z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Et),Z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function ut(Z,Et){let at=x,ft=!1;if(Z){at=p.get(Et),at===void 0&&(at=[],p.set(Et,at));let At=Z.textures;if(at.length!==At.length||at[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,jt=At.length;_t<jt;_t++)at[_t]=i.COLOR_ATTACHMENT0+_t;at.length=At.length,ft=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ft=!0);ft&&i.drawBuffers(at)}function Rt(Z){return d!==Z?(i.useProgram(Z),d=Z,!0):!1}let Ct={[Ki]:i.FUNC_ADD,[Ef]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};Ct[Tf]=i.MIN,Ct[Af]=i.MAX;let Zt={[Rf]:i.ZERO,[Cf]:i.ONE,[Pf]:i.SRC_COLOR,[qa]:i.SRC_ALPHA,[zf]:i.SRC_ALPHA_SATURATE,[Uf]:i.DST_COLOR,[Lf]:i.DST_ALPHA,[If]:i.ONE_MINUS_SRC_COLOR,[Ya]:i.ONE_MINUS_SRC_ALPHA,[Nf]:i.ONE_MINUS_DST_COLOR,[Df]:i.ONE_MINUS_DST_ALPHA,[Ff]:i.CONSTANT_COLOR,[kf]:i.ONE_MINUS_CONSTANT_COLOR,[Of]:i.CONSTANT_ALPHA,[Bf]:i.ONE_MINUS_CONSTANT_ALPHA};function q(Z,Et,at,ft,At,_t,jt,ye,Te,ce){if(Z===Ci){g===!0&&(lt(i.BLEND),g=!1);return}if(g===!1&&(nt(i.BLEND),g=!0),Z!==Sf){if(Z!==m||ce!==S){if((f!==Ki||_!==Ki)&&(i.blendEquation(i.FUNC_ADD),f=Ki,_=Ki),ce)switch(Z){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case po:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case po:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}v=null,y=null,A=null,M=null,E.set(0,0,0),w=0,m=Z,S=ce}return}At=At||Et,_t=_t||at,jt=jt||ft,(Et!==f||At!==_)&&(i.blendEquationSeparate(Ct[Et],Ct[At]),f=Et,_=At),(at!==v||ft!==y||_t!==A||jt!==M)&&(i.blendFuncSeparate(Zt[at],Zt[ft],Zt[_t],Zt[jt]),v=at,y=ft,A=_t,M=jt),(ye.equals(E)===!1||Te!==w)&&(i.blendColor(ye.r,ye.g,ye.b,Te),E.copy(ye),w=Te),m=Z,S=!1}function ue(Z,Et){Z.side===Ue?lt(i.CULL_FACE):nt(i.CULL_FACE);let at=Z.side===nn;Et&&(at=!at),Ht(at),Z.blending===As&&Z.transparent===!1?q(Ci):q(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let ft=Z.stencilWrite;a.setTest(ft),ft&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),le(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(Z){b!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),b=Z)}function Gt(Z){Z!==Mf?(nt(i.CULL_FACE),Z!==R&&(Z===Qc?i.cullFace(i.BACK):Z===bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),R=Z}function Dt(Z){Z!==F&&(C&&i.lineWidth(Z),F=Z)}function le(Z,Et,at){Z?(nt(i.POLYGON_OFFSET_FILL),(D!==Et||T!==at)&&(i.polygonOffset(Et,at),D=Et,T=at)):lt(i.POLYGON_OFFSET_FILL)}function Ut(Z){Z?nt(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function O(Z){Z===void 0&&(Z=i.TEXTURE0+P-1),k!==Z&&(i.activeTexture(Z),k=Z)}function U(Z,Et,at){at===void 0&&(k===null?at=i.TEXTURE0+P-1:at=k);let ft=W[at];ft===void 0&&(ft={type:void 0,texture:void 0},W[at]=ft),(ft.type!==Z||ft.texture!==Et)&&(k!==at&&(i.activeTexture(at),k=at),i.bindTexture(Z,Et||J[Z]),ft.type=Z,ft.texture=Et)}function et(){let Z=W[k];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function ht(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ct(){try{i.texSubImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ot(){try{i.texSubImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ae(){try{i.texStorage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function vt(){try{i.texStorage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Wt(){try{i.texImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Xt(Z){Q.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),Q.copy(Z))}function gt(Z){B.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),B.copy(Z))}function $t(Z,Et){let at=c.get(Et);at===void 0&&(at=new WeakMap,c.set(Et,at));let ft=at.get(Z);ft===void 0&&(ft=i.getUniformBlockIndex(Et,Z.name),at.set(Z,ft))}function Bt(Z,Et){let ft=c.get(Et).get(Z);l.get(Et)!==ft&&(i.uniformBlockBinding(Et,ft,Z.__bindingPointIndex),l.set(Et,ft))}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},k=null,W={},u={},p=new WeakMap,x=[],d=null,g=!1,m=null,f=null,v=null,y=null,_=null,A=null,M=null,E=new Ft(0,0,0),w=0,S=!1,b=null,R=null,F=null,D=null,T=null,Q.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:lt,bindFramebuffer:mt,drawBuffers:ut,useProgram:Rt,setBlending:q,setMaterial:ue,setFlipSided:Ht,setCullFace:Gt,setLineWidth:Dt,setPolygonOffset:le,setScissorTest:Ut,activeTexture:O,bindTexture:U,unbindTexture:et,compressedTexImage2D:ht,compressedTexImage3D:dt,texImage2D:Pt,texImage3D:Wt,updateUBOMapping:$t,uniformBlockBinding:Bt,texStorage2D:ae,texStorage3D:vt,texSubImage2D:ct,texSubImage3D:Ot,compressedTexSubImage2D:St,compressedTexSubImage3D:Tt,scissor:Xt,viewport:gt,reset:me}}function Jh(i,t,e,n){let s=$g(n);switch(e){case vu:return i*t;case _u:return i*t;case Mu:return i*t*2;case yc:return i*t/s.components*s.byteLength;case _c:return i*t/s.components*s.byteLength;case bu:return i*t*2/s.components*s.byteLength;case Mc:return i*t*2/s.components*s.byteLength;case yu:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case bc:return i*t*4/s.components*s.byteLength;case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:case al:return Math.max(i,16)*Math.max(t,8)/4;case sl:case ol:return Math.max(i,8)*Math.max(t,8)/2;case ll:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fo:case wl:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Su:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $g(i){switch(i){case di:case mu:return{byteLength:1,components:1};case mr:case gu:case as:return{byteLength:2,components:1};case xc:case vc:return{byteLength:2,components:4};case es:case gc:case Zn:return{byteLength:4,components:1};case xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function jg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,h=new WeakMap,u,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(O,U){return x?new OffscreenCanvas(O,U):xo("canvas")}function g(O,U,et){let ht=1,dt=Ut(O);if((dt.width>et||dt.height>et)&&(ht=et/Math.max(dt.width,dt.height)),ht<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let ct=Math.floor(ht*dt.width),Ot=Math.floor(ht*dt.height);u===void 0&&(u=d(ct,Ot));let St=U?d(ct,Ot):u;return St.width=ct,St.height=Ot,St.getContext("2d").drawImage(O,0,0,ct,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+ct+"x"+Ot+")."),St}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),O;return O}function m(O){return O.generateMipmaps}function f(O){i.generateMipmap(O)}function v(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(O,U,et,ht,dt=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ct=U;if(U===i.RED&&(et===i.FLOAT&&(ct=i.R32F),et===i.HALF_FLOAT&&(ct=i.R16F),et===i.UNSIGNED_BYTE&&(ct=i.R8)),U===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(ct=i.R8UI),et===i.UNSIGNED_SHORT&&(ct=i.R16UI),et===i.UNSIGNED_INT&&(ct=i.R32UI),et===i.BYTE&&(ct=i.R8I),et===i.SHORT&&(ct=i.R16I),et===i.INT&&(ct=i.R32I)),U===i.RG&&(et===i.FLOAT&&(ct=i.RG32F),et===i.HALF_FLOAT&&(ct=i.RG16F),et===i.UNSIGNED_BYTE&&(ct=i.RG8)),U===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(ct=i.RG8UI),et===i.UNSIGNED_SHORT&&(ct=i.RG16UI),et===i.UNSIGNED_INT&&(ct=i.RG32UI),et===i.BYTE&&(ct=i.RG8I),et===i.SHORT&&(ct=i.RG16I),et===i.INT&&(ct=i.RG32I)),U===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),et===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),et===i.UNSIGNED_INT&&(ct=i.RGB32UI),et===i.BYTE&&(ct=i.RGB8I),et===i.SHORT&&(ct=i.RGB16I),et===i.INT&&(ct=i.RGB32I)),U===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),et===i.UNSIGNED_INT&&(ct=i.RGBA32UI),et===i.BYTE&&(ct=i.RGBA8I),et===i.SHORT&&(ct=i.RGBA16I),et===i.INT&&(ct=i.RGBA32I)),U===i.RGB&&et===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),U===i.RGBA){let Ot=dt?Fo:pe.getTransfer(ht);et===i.FLOAT&&(ct=i.RGBA32F),et===i.HALF_FLOAT&&(ct=i.RGBA16F),et===i.UNSIGNED_BYTE&&(ct=Ot===ge?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function _(O,U){let et;return O?U===null||U===es||U===Us?et=i.DEPTH24_STENCIL8:U===Zn?et=i.DEPTH32F_STENCIL8:U===mr&&(et=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===es||U===Us?et=i.DEPTH_COMPONENT24:U===Zn?et=i.DEPTH_COMPONENT32F:U===mr&&(et=i.DEPTH_COMPONENT16),et}function A(O,U){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==Sn&&O.minFilter!==Yn?Math.log2(Math.max(U.width,U.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?U.mipmaps.length:1}function M(O){let U=O.target;U.removeEventListener("dispose",M),w(U),U.isVideoTexture&&h.delete(U)}function E(O){let U=O.target;U.removeEventListener("dispose",E),b(U)}function w(O){let U=n.get(O);if(U.__webglInit===void 0)return;let et=O.source,ht=p.get(et);if(ht){let dt=ht[U.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&S(O),Object.keys(ht).length===0&&p.delete(et)}n.remove(O)}function S(O){let U=n.get(O);i.deleteTexture(U.__webglTexture);let et=O.source,ht=p.get(et);delete ht[U.__cacheKey],o.memory.textures--}function b(O){let U=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(U.__webglFramebuffer[ht]))for(let dt=0;dt<U.__webglFramebuffer[ht].length;dt++)i.deleteFramebuffer(U.__webglFramebuffer[ht][dt]);else i.deleteFramebuffer(U.__webglFramebuffer[ht]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[ht])}else{if(Array.isArray(U.__webglFramebuffer))for(let ht=0;ht<U.__webglFramebuffer.length;ht++)i.deleteFramebuffer(U.__webglFramebuffer[ht]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let ht=0;ht<U.__webglColorRenderbuffer.length;ht++)U.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[ht]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let et=O.textures;for(let ht=0,dt=et.length;ht<dt;ht++){let ct=n.get(et[ht]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),o.memory.textures--),n.remove(et[ht])}n.remove(O)}let R=0;function F(){R=0}function D(){let O=R;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),R+=1,O}function T(O){let U=[];return U.push(O.wrapS),U.push(O.wrapT),U.push(O.wrapR||0),U.push(O.magFilter),U.push(O.minFilter),U.push(O.anisotropy),U.push(O.internalFormat),U.push(O.format),U.push(O.type),U.push(O.generateMipmaps),U.push(O.premultiplyAlpha),U.push(O.flipY),U.push(O.unpackAlignment),U.push(O.colorSpace),U.join()}function P(O,U){let et=n.get(O);if(O.isVideoTexture&&Dt(O),O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){let ht=O.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(et,O,U);return}}e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+U)}function C(O,U){let et=n.get(O);if(O.version>0&&et.__version!==O.version){B(et,O,U);return}e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+U)}function L(O,U){let et=n.get(O);if(O.version>0&&et.__version!==O.version){B(et,O,U);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+U)}function I(O,U){let et=n.get(O);if(O.version>0&&et.__version!==O.version){V(et,O,U);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+U)}let k={[fi]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[il]:i.MIRRORED_REPEAT},W={[Sn]:i.NEAREST,[$f]:i.NEAREST_MIPMAP_NEAREST,[Dr]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[pa]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},X={[Qf]:i.NEVER,[rd]:i.ALWAYS,[td]:i.LESS,[Eu]:i.LEQUAL,[ed]:i.EQUAL,[sd]:i.GEQUAL,[nd]:i.GREATER,[id]:i.NOTEQUAL};function K(O,U){if(U.type===Zn&&t.has("OES_texture_float_linear")===!1&&(U.magFilter===Yn||U.magFilter===pa||U.magFilter===Dr||U.magFilter===ci||U.minFilter===Yn||U.minFilter===pa||U.minFilter===Dr||U.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,k[U.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,k[U.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,k[U.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,W[U.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,W[U.minFilter]),U.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,X[U.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===Sn||U.minFilter!==Dr&&U.minFilter!==ci||U.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||n.get(U).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy}}}function Q(O,U){let et=!1;O.__webglInit===void 0&&(O.__webglInit=!0,U.addEventListener("dispose",M));let ht=U.source,dt=p.get(ht);dt===void 0&&(dt={},p.set(ht,dt));let ct=T(U);if(ct!==O.__cacheKey){dt[ct]===void 0&&(dt[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,et=!0),dt[ct].usedTimes++;let Ot=dt[O.__cacheKey];Ot!==void 0&&(dt[O.__cacheKey].usedTimes--,Ot.usedTimes===0&&S(U)),O.__cacheKey=ct,O.__webglTexture=dt[ct].texture}return et}function B(O,U,et){let ht=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(ht=i.TEXTURE_3D);let dt=Q(O,U),ct=U.source;e.bindTexture(ht,O.__webglTexture,i.TEXTURE0+et);let Ot=n.get(ct);if(ct.version!==Ot.__version||dt===!0){e.activeTexture(i.TEXTURE0+et);let St=pe.getPrimaries(pe.workingColorSpace),Tt=U.colorSpace===Ri?null:pe.getPrimaries(U.colorSpace),ae=U.colorSpace===Ri||St===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let vt=g(U.image,!1,s.maxTextureSize);vt=le(U,vt);let Pt=r.convert(U.format,U.colorSpace),Wt=r.convert(U.type),Xt=y(U.internalFormat,Pt,Wt,U.colorSpace,U.isVideoTexture);K(ht,U);let gt,$t=U.mipmaps,Bt=U.isVideoTexture!==!0,me=Ot.__version===void 0||dt===!0,Z=ct.dataReady,Et=A(U,vt);if(U.isDepthTexture)Xt=_(U.format===Ns,U.type),me&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Xt,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,Xt,vt.width,vt.height,0,Pt,Wt,null));else if(U.isDataTexture)if($t.length>0){Bt&&me&&e.texStorage2D(i.TEXTURE_2D,Et,Xt,$t[0].width,$t[0].height);for(let at=0,ft=$t.length;at<ft;at++)gt=$t[at],Bt?Z&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,gt.width,gt.height,Pt,Wt,gt.data):e.texImage2D(i.TEXTURE_2D,at,Xt,gt.width,gt.height,0,Pt,Wt,gt.data);U.generateMipmaps=!1}else Bt?(me&&e.texStorage2D(i.TEXTURE_2D,Et,Xt,vt.width,vt.height),Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt.width,vt.height,Pt,Wt,vt.data)):e.texImage2D(i.TEXTURE_2D,0,Xt,vt.width,vt.height,0,Pt,Wt,vt.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){Bt&&me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Xt,$t[0].width,$t[0].height,vt.depth);for(let at=0,ft=$t.length;at<ft;at++)if(gt=$t[at],U.format!==Fn)if(Pt!==null)if(Bt){if(Z)if(U.layerUpdates.size>0){let At=Jh(gt.width,gt.height,U.format,U.type);for(let _t of U.layerUpdates){let jt=gt.data.subarray(_t*At/gt.data.BYTES_PER_ELEMENT,(_t+1)*At/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,_t,gt.width,gt.height,1,Pt,jt)}U.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,gt.width,gt.height,vt.depth,Pt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,Xt,gt.width,gt.height,vt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?Z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,gt.width,gt.height,vt.depth,Pt,Wt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,Xt,gt.width,gt.height,vt.depth,0,Pt,Wt,gt.data)}else{Bt&&me&&e.texStorage2D(i.TEXTURE_2D,Et,Xt,$t[0].width,$t[0].height);for(let at=0,ft=$t.length;at<ft;at++)gt=$t[at],U.format!==Fn?Pt!==null?Bt?Z&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,gt.width,gt.height,Pt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,Xt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?Z&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,gt.width,gt.height,Pt,Wt,gt.data):e.texImage2D(i.TEXTURE_2D,at,Xt,gt.width,gt.height,0,Pt,Wt,gt.data)}else if(U.isDataArrayTexture)if(Bt){if(me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Xt,vt.width,vt.height,vt.depth),Z)if(U.layerUpdates.size>0){let at=Jh(vt.width,vt.height,U.format,U.type);for(let ft of U.layerUpdates){let At=vt.data.subarray(ft*at/vt.data.BYTES_PER_ELEMENT,(ft+1)*at/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,vt.width,vt.height,1,Pt,Wt,At)}U.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Pt,Wt,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,vt.width,vt.height,vt.depth,0,Pt,Wt,vt.data);else if(U.isData3DTexture)Bt?(me&&e.texStorage3D(i.TEXTURE_3D,Et,Xt,vt.width,vt.height,vt.depth),Z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Pt,Wt,vt.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,vt.width,vt.height,vt.depth,0,Pt,Wt,vt.data);else if(U.isFramebufferTexture){if(me)if(Bt)e.texStorage2D(i.TEXTURE_2D,Et,Xt,vt.width,vt.height);else{let at=vt.width,ft=vt.height;for(let At=0;At<Et;At++)e.texImage2D(i.TEXTURE_2D,At,Xt,at,ft,0,Pt,Wt,null),at>>=1,ft>>=1}}else if($t.length>0){if(Bt&&me){let at=Ut($t[0]);e.texStorage2D(i.TEXTURE_2D,Et,Xt,at.width,at.height)}for(let at=0,ft=$t.length;at<ft;at++)gt=$t[at],Bt?Z&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Pt,Wt,gt):e.texImage2D(i.TEXTURE_2D,at,Xt,Pt,Wt,gt);U.generateMipmaps=!1}else if(Bt){if(me){let at=Ut(vt);e.texStorage2D(i.TEXTURE_2D,Et,Xt,at.width,at.height)}Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Wt,vt)}else e.texImage2D(i.TEXTURE_2D,0,Xt,Pt,Wt,vt);m(U)&&f(ht),Ot.__version=ct.version,U.onUpdate&&U.onUpdate(U)}O.__version=U.version}function V(O,U,et){if(U.image.length!==6)return;let ht=Q(O,U),dt=U.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+et);let ct=n.get(dt);if(dt.version!==ct.__version||ht===!0){e.activeTexture(i.TEXTURE0+et);let Ot=pe.getPrimaries(pe.workingColorSpace),St=U.colorSpace===Ri?null:pe.getPrimaries(U.colorSpace),Tt=U.colorSpace===Ri||Ot===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let ae=U.isCompressedTexture||U.image[0].isCompressedTexture,vt=U.image[0]&&U.image[0].isDataTexture,Pt=[];for(let ft=0;ft<6;ft++)!ae&&!vt?Pt[ft]=g(U.image[ft],!0,s.maxCubemapSize):Pt[ft]=vt?U.image[ft].image:U.image[ft],Pt[ft]=le(U,Pt[ft]);let Wt=Pt[0],Xt=r.convert(U.format,U.colorSpace),gt=r.convert(U.type),$t=y(U.internalFormat,Xt,gt,U.colorSpace),Bt=U.isVideoTexture!==!0,me=ct.__version===void 0||ht===!0,Z=dt.dataReady,Et=A(U,Wt);K(i.TEXTURE_CUBE_MAP,U);let at;if(ae){Bt&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,$t,Wt.width,Wt.height);for(let ft=0;ft<6;ft++){at=Pt[ft].mipmaps;for(let At=0;At<at.length;At++){let _t=at[At];U.format!==Fn?Xt!==null?Bt?Z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At,0,0,_t.width,_t.height,Xt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At,$t,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At,0,0,_t.width,_t.height,Xt,gt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At,$t,_t.width,_t.height,0,Xt,gt,_t.data)}}}else{if(at=U.mipmaps,Bt&&me){at.length>0&&Et++;let ft=Ut(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,$t,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(vt){Bt?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Pt[ft].width,Pt[ft].height,Xt,gt,Pt[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,$t,Pt[ft].width,Pt[ft].height,0,Xt,gt,Pt[ft].data);for(let At=0;At<at.length;At++){let jt=at[At].image[ft].image;Bt?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At+1,0,0,jt.width,jt.height,Xt,gt,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At+1,$t,jt.width,jt.height,0,Xt,gt,jt.data)}}else{Bt?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Xt,gt,Pt[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,$t,Xt,gt,Pt[ft]);for(let At=0;At<at.length;At++){let _t=at[At];Bt?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At+1,0,0,Xt,gt,_t.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At+1,$t,Xt,gt,_t.image[ft])}}}m(U)&&f(i.TEXTURE_CUBE_MAP),ct.__version=dt.version,U.onUpdate&&U.onUpdate(U)}O.__version=U.version}function J(O,U,et,ht,dt,ct){let Ot=r.convert(et.format,et.colorSpace),St=r.convert(et.type),Tt=y(et.internalFormat,Ot,St,et.colorSpace),ae=n.get(U),vt=n.get(et);if(vt.__renderTarget=U,!ae.__hasExternalTextures){let Pt=Math.max(1,U.width>>ct),Wt=Math.max(1,U.height>>ct);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,ct,Tt,Pt,Wt,U.depth,0,Ot,St,null):e.texImage2D(dt,ct,Tt,Pt,Wt,0,Ot,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),Gt(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,dt,vt.__webglTexture,0,Ht(U)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,dt,vt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(O,U,et){if(i.bindRenderbuffer(i.RENDERBUFFER,O),U.depthBuffer){let ht=U.depthTexture,dt=ht&&ht.isDepthTexture?ht.type:null,ct=_(U.stencilBuffer,dt),Ot=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=Ht(U);Gt(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,ct,U.width,U.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,ct,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,ct,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,O)}else{let ht=U.textures;for(let dt=0;dt<ht.length;dt++){let ct=ht[dt],Ot=r.convert(ct.format,ct.colorSpace),St=r.convert(ct.type),Tt=y(ct.internalFormat,Ot,St,ct.colorSpace),ae=Ht(U);et&&Gt(U)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,Tt,U.width,U.height):Gt(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,Tt,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(O,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(U.depthTexture);ht.__renderTarget=U,(!ht.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),P(U.depthTexture,0);let dt=ht.__webglTexture,ct=Ht(U);if(U.depthTexture.format===Rs)Gt(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(U.depthTexture.format===Ns)Gt(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function mt(O){let U=n.get(O),et=O.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==O.depthTexture){let ht=O.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),ht){let dt=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,ht.removeEventListener("dispose",dt)};ht.addEventListener("dispose",dt),U.__depthDisposeCallback=dt}U.__boundDepthTexture=ht}if(O.depthTexture&&!U.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");lt(U.__webglFramebuffer,O)}else if(et){U.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[ht]),U.__webglDepthbuffer[ht]===void 0)U.__webglDepthbuffer[ht]=i.createRenderbuffer(),nt(U.__webglDepthbuffer[ht],O,!1);else{let dt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=U.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=i.createRenderbuffer(),nt(U.__webglDepthbuffer,O,!1);else{let ht=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=U.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(O,U,et){let ht=n.get(O);U!==void 0&&J(ht.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&mt(O)}function Rt(O){let U=O.texture,et=n.get(O),ht=n.get(U);O.addEventListener("dispose",E);let dt=O.textures,ct=O.isWebGLCubeRenderTarget===!0,Ot=dt.length>1;if(Ot||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=U.version,o.memory.textures++),ct){et.__webglFramebuffer=[];for(let St=0;St<6;St++)if(U.mipmaps&&U.mipmaps.length>0){et.__webglFramebuffer[St]=[];for(let Tt=0;Tt<U.mipmaps.length;Tt++)et.__webglFramebuffer[St][Tt]=i.createFramebuffer()}else et.__webglFramebuffer[St]=i.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){et.__webglFramebuffer=[];for(let St=0;St<U.mipmaps.length;St++)et.__webglFramebuffer[St]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let St=0,Tt=dt.length;St<Tt;St++){let ae=n.get(dt[St]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&Gt(O)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let St=0;St<dt.length;St++){let Tt=dt[St];et.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[St]);let ae=r.convert(Tt.format,Tt.colorSpace),vt=r.convert(Tt.type),Pt=y(Tt.internalFormat,ae,vt,Tt.colorSpace,O.isXRRenderTarget===!0),Wt=Ht(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Pt,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,et.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(et.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),K(i.TEXTURE_CUBE_MAP,U);for(let St=0;St<6;St++)if(U.mipmaps&&U.mipmaps.length>0)for(let Tt=0;Tt<U.mipmaps.length;Tt++)J(et.__webglFramebuffer[St][Tt],O,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Tt);else J(et.__webglFramebuffer[St],O,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);m(U)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let St=0,Tt=dt.length;St<Tt;St++){let ae=dt[St],vt=n.get(ae);e.bindTexture(i.TEXTURE_2D,vt.__webglTexture),K(i.TEXTURE_2D,ae),J(et.__webglFramebuffer,O,ae,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),m(ae)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(St=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,ht.__webglTexture),K(St,U),U.mipmaps&&U.mipmaps.length>0)for(let Tt=0;Tt<U.mipmaps.length;Tt++)J(et.__webglFramebuffer[Tt],O,U,i.COLOR_ATTACHMENT0,St,Tt);else J(et.__webglFramebuffer,O,U,i.COLOR_ATTACHMENT0,St,0);m(U)&&f(St),e.unbindTexture()}O.depthBuffer&&mt(O)}function Ct(O){let U=O.textures;for(let et=0,ht=U.length;et<ht;et++){let dt=U[et];if(m(dt)){let ct=v(O),Ot=n.get(dt).__webglTexture;e.bindTexture(ct,Ot),f(ct),e.unbindTexture()}}}let Zt=[],q=[];function ue(O){if(O.samples>0){if(Gt(O)===!1){let U=O.textures,et=O.width,ht=O.height,dt=i.COLOR_BUFFER_BIT,ct=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(O),St=U.length>1;if(St)for(let Tt=0;Tt<U.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Tt=0;Tt<U.length;Tt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Tt]);let ae=n.get(U[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,et,ht,0,0,et,ht,dt,i.NEAREST),l===!0&&(Zt.length=0,q.length=0,Zt.push(i.COLOR_ATTACHMENT0+Tt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Zt.push(ct),q.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Tt=0;Tt<U.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Tt]);let ae=n.get(U[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,ae,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let U=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[U])}}}function Ht(O){return Math.min(s.maxSamples,O.samples)}function Gt(O){let U=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function Dt(O){let U=o.render.frame;h.get(O)!==U&&(h.set(O,U),O.update())}function le(O,U){let et=O.colorSpace,ht=O.format,dt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||et!==Vs&&et!==Ri&&(pe.getTransfer(et)===ge?(ht!==Fn||dt!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),U}function Ut(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=F,this.setTexture2D=P,this.setTexture2DArray=C,this.setTexture3D=L,this.setTextureCube=I,this.rebindTextures=ut,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=Gt}function Jg(i,t){function e(n,s=Ri){let r,o=pe.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===xc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mu)return i.BYTE;if(n===gu)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===gc)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===as)return i.HALF_FLOAT;if(n===vu)return i.ALPHA;if(n===yu)return i.RGB;if(n===Fn)return i.RGBA;if(n===_u)return i.LUMINANCE;if(n===Mu)return i.LUMINANCE_ALPHA;if(n===Rs)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===yc)return i.RED;if(n===_c)return i.RED_INTEGER;if(n===bu)return i.RG;if(n===Mc)return i.RG_INTEGER;if(n===bc)return i.RGBA_INTEGER;if(n===lo||n===co||n===ho||n===uo)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===cl)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===yl||n===_l||n===Ml||n===bl||n===Sl||n===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fo||n===wl||n===Tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fo)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Su||n===Al||n===Rl||n===Cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Xl=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},cn=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kg={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),f=this._getHandJoint(c,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),x=.02,d=.005;c.inputState.pinching&&p>x+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=x-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tx=`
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

}`,ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new gn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new An({vertexShader:Qg,fragmentShader:tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yl=class extends Li{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,x=null,d=null,g=new ql,m=e.getContextAttributes(),f=null,v=null,y=[],_=[],A=new Qt,M=null,E=new ln;E.viewport=new Me;let w=new ln;w.viewport=new Me;let S=[E,w],b=new Xl,R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let V=y[B];return V===void 0&&(V=new pr,y[B]=V),V.getTargetRaySpace()},this.getControllerGrip=function(B){let V=y[B];return V===void 0&&(V=new pr,y[B]=V),V.getGripSpace()},this.getHand=function(B){let V=y[B];return V===void 0&&(V=new pr,y[B]=V),V.getHandSpace()};function D(B){let V=_.indexOf(B.inputSource);if(V===-1)return;let J=y[V];J!==void 0&&(J.update(B.inputSource,B.frame,c||o),J.dispatchEvent({type:B.type,data:B.inputSource}))}function T(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",P);for(let B=0;B<y.length;B++){let V=_[B];V!==null&&(_[B]=null,y[B].disconnect(V))}R=null,F=null,g.reset(),t.setRenderTarget(f),x=null,p=null,u=null,s=null,v=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",T),s.addEventListener("inputsourceschange",P),m.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let V={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),v=new kn(x.framebufferWidth,x.framebufferHeight,{format:Fn,type:di,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let V=null,J=null,nt=null;m.depth&&(nt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=m.stencil?Ns:Rs,J=m.stencil?Us:es);let lt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(lt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new kn(p.textureWidth,p.textureHeight,{format:Fn,type:di,depthTexture:new Eo(p.textureWidth,p.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function P(B){for(let V=0;V<B.removed.length;V++){let J=B.removed[V],nt=_.indexOf(J);nt>=0&&(_[nt]=null,y[nt].disconnect(J))}for(let V=0;V<B.added.length;V++){let J=B.added[V],nt=_.indexOf(J);if(nt===-1){for(let mt=0;mt<y.length;mt++)if(mt>=_.length){_.push(J),nt=mt;break}else if(_[mt]===null){_[mt]=J,nt=mt;break}if(nt===-1)break}let lt=y[nt];lt&&lt.connect(J)}}let C=new Y,L=new Y;function I(B,V,J){C.setFromMatrixPosition(V.matrixWorld),L.setFromMatrixPosition(J.matrixWorld);let nt=C.distanceTo(L),lt=V.projectionMatrix.elements,mt=J.projectionMatrix.elements,ut=lt[14]/(lt[10]-1),Rt=lt[14]/(lt[10]+1),Ct=(lt[9]+1)/lt[5],Zt=(lt[9]-1)/lt[5],q=(lt[8]-1)/lt[0],ue=(mt[8]+1)/mt[0],Ht=ut*q,Gt=ut*ue,Dt=nt/(-q+ue),le=Dt*-q;if(V.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(le),B.translateZ(Dt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),lt[10]===-1)B.projectionMatrix.copy(V.projectionMatrix),B.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let Ut=ut+Dt,O=Rt+Dt,U=Ht-le,et=Gt+(nt-le),ht=Ct*Rt/O*Ut,dt=Zt*Rt/O*Ut;B.projectionMatrix.makePerspective(U,et,ht,dt,Ut,O),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function k(B,V){V===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(V.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let V=B.near,J=B.far;g.texture!==null&&(g.depthNear>0&&(V=g.depthNear),g.depthFar>0&&(J=g.depthFar)),b.near=w.near=E.near=V,b.far=w.far=E.far=J,(R!==b.near||F!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,F=b.far),E.layers.mask=B.layers.mask|2,w.layers.mask=B.layers.mask|4,b.layers.mask=E.layers.mask|w.layers.mask;let nt=B.parent,lt=b.cameras;k(b,nt);for(let mt=0;mt<lt.length;mt++)k(lt[mt],nt);lt.length===2?I(b,E,w):b.projectionMatrix.copy(E.projectionMatrix),W(B,b,nt)};function W(B,V,J){J===null?B.matrix.copy(V.matrixWorld):(B.matrix.copy(J.matrixWorld),B.matrix.invert(),B.matrix.multiply(V.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(V.projectionMatrix),B.projectionMatrixInverse.copy(V.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Il*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&x===null))return l},this.setFoveation=function(B){l=B,p!==null&&(p.fixedFoveation=B),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let X=null;function K(B,V){if(h=V.getViewerPose(c||o),d=V,h!==null){let J=h.views;x!==null&&(t.setRenderTargetFramebuffer(v,x.framebuffer),t.setRenderTarget(v));let nt=!1;J.length!==b.cameras.length&&(b.cameras.length=0,nt=!0);for(let mt=0;mt<J.length;mt++){let ut=J[mt],Rt=null;if(x!==null)Rt=x.getViewport(ut);else{let Zt=u.getViewSubImage(p,ut);Rt=Zt.viewport,mt===0&&(t.setRenderTargetTextures(v,Zt.colorTexture,p.ignoreDepthValues?void 0:Zt.depthStencilTexture),t.setRenderTarget(v))}let Ct=S[mt];Ct===void 0&&(Ct=new ln,Ct.layers.enable(mt),Ct.viewport=new Me,S[mt]=Ct),Ct.matrix.fromArray(ut.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(ut.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),mt===0&&(b.matrix.copy(Ct.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),nt===!0&&b.cameras.push(Ct)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")){let mt=u.getDepthInformation(J[0]);mt&&mt.isValid&&mt.texture&&g.init(t,mt,s.renderState)}}for(let J=0;J<y.length;J++){let nt=_[J],lt=y[J];nt!==null&&lt!==void 0&&lt.update(nt,V,c||o)}X&&X(B,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),d=null}let Q=new Ru;Q.setAnimationLoop(K),this.setAnimationLoop=function(B){X=B},this.dispose=function(){}}},ji=new We,ex=new oe;function nx(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Au(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,v,y,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&x(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),d(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,v,y):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===nn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===nn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=t.get(f),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,ji.copy(_),ji.x*=-1,ji.y*=-1,ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),m.envMapRotation.value.setFromMatrix4(ex.makeRotationFromEuler(ji)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,v,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=y*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function x(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===nn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ix(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(d(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let A=y.program;n.updateUBOMapping(v,A);let M=t.render.frame;r[v.id]!==M&&(p(v),r[v.id]=M)}function h(v){let y=u();v.__bindingPointIndex=y;let _=i.createBuffer(),A=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let y=s[v.id],_=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,E=_.length;M<E;M++){let w=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,b=w.length;S<b;S++){let R=w[S];if(x(R,M,S,A)===!0){let F=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],T=0;for(let P=0;P<D.length;P++){let C=D[P],L=g(C);typeof C=="number"||typeof C=="boolean"?(R.__data[0]=C,i.bufferSubData(i.UNIFORM_BUFFER,F+T,R.__data)):C.isMatrix3?(R.__data[0]=C.elements[0],R.__data[1]=C.elements[1],R.__data[2]=C.elements[2],R.__data[3]=0,R.__data[4]=C.elements[3],R.__data[5]=C.elements[4],R.__data[6]=C.elements[5],R.__data[7]=0,R.__data[8]=C.elements[6],R.__data[9]=C.elements[7],R.__data[10]=C.elements[8],R.__data[11]=0):(C.toArray(R.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(v,y,_,A){let M=v.value,E=y+"_"+_;if(A[E]===void 0)return typeof M=="number"||typeof M=="boolean"?A[E]=M:A[E]=M.clone(),!0;{let w=A[E];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return A[E]=M,!0}else if(w.equals(M)===!1)return w.copy(M),!0}return!1}function d(v){let y=v.uniforms,_=0,A=16;for(let E=0,w=y.length;E<w;E++){let S=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,R=S.length;b<R;b++){let F=S[b],D=Array.isArray(F.value)?F.value:[F.value];for(let T=0,P=D.length;T<P;T++){let C=D[T],L=g(C),I=_%A,k=I%L.boundary,W=I+k;_+=k,W!==0&&A-W<L.storage&&(_+=A-W),F.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=L.storage}}}let M=_%A;return M>0&&(_+=A-M),v.__size=_,v.__cache={},this}function g(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var wo=class{constructor(t={}){let{canvas:e=ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let d=new Uint32Array(4),g=new Int32Array(4),m=null,f=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_e,this.toneMapping=Pi,this.toneMappingExposure=1;let _=this,A=!1,M=0,E=0,w=null,S=-1,b=null,R=new Me,F=new Me,D=null,T=new Ft(0),P=0,C=e.width,L=e.height,I=1,k=null,W=null,X=new Me(0,0,C,L),K=new Me(0,0,C,L),Q=!1,B=new xr,V=!1,J=!1,nt=new oe,lt=new oe,mt=new Y,ut=new Me,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function Zt(){return w===null?I:1}let q=n;function ue(z,j){return e.getContext(z,j)}try{let z={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fc}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",_t,!1),q===null){let j="webgl2";if(q=ue(j,z),q===null)throw ue(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let Ht,Gt,Dt,le,Ut,O,U,et,ht,dt,ct,Ot,St,Tt,ae,vt,Pt,Wt,Xt,gt,$t,Bt,me,Z;function Et(){Ht=new ym(q),Ht.init(),Bt=new Jg(q,Ht),Gt=new dm(q,Ht,t,Bt),Dt=new Zg(q,Ht),Gt.reverseDepthBuffer&&p&&Dt.buffers.depth.setReversed(!0),le=new bm(q),Ut=new Ng,O=new jg(q,Ht,Dt,Ut,Gt,Bt,le),U=new mm(_),et=new vm(_),ht=new Cd(q),me=new um(q,ht),dt=new _m(q,ht,le,me),ct=new Em(q,dt,ht,le),Xt=new Sm(q,Gt,O),vt=new pm(Ut),Ot=new Ug(_,U,et,Ht,Gt,me,vt),St=new nx(_,Ut),Tt=new Fg,ae=new Gg(Ht),Wt=new hm(_,U,et,Dt,ct,x,l),Pt=new qg(_,ct,Gt),Z=new ix(q,le,Gt,Dt),gt=new fm(q,Ht,le),$t=new Mm(q,Ht,le),le.programs=Ot.programs,_.capabilities=Gt,_.extensions=Ht,_.properties=Ut,_.renderLists=Tt,_.shadowMap=Pt,_.state=Dt,_.info=le}Et();let at=new Yl(_,q);this.xr=at,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let z=Ht.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Ht.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(z){z!==void 0&&(I=z,this.setSize(C,L,!1))},this.getSize=function(z){return z.set(C,L)},this.setSize=function(z,j,ot=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=z,L=j,e.width=Math.floor(z*I),e.height=Math.floor(j*I),ot===!0&&(e.style.width=z+"px",e.style.height=j+"px"),this.setViewport(0,0,z,j)},this.getDrawingBufferSize=function(z){return z.set(C*I,L*I).floor()},this.setDrawingBufferSize=function(z,j,ot){C=z,L=j,I=ot,e.width=Math.floor(z*ot),e.height=Math.floor(j*ot),this.setViewport(0,0,z,j)},this.getCurrentViewport=function(z){return z.copy(R)},this.getViewport=function(z){return z.copy(X)},this.setViewport=function(z,j,ot,st){z.isVector4?X.set(z.x,z.y,z.z,z.w):X.set(z,j,ot,st),Dt.viewport(R.copy(X).multiplyScalar(I).round())},this.getScissor=function(z){return z.copy(K)},this.setScissor=function(z,j,ot,st){z.isVector4?K.set(z.x,z.y,z.z,z.w):K.set(z,j,ot,st),Dt.scissor(F.copy(K).multiplyScalar(I).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(z){Dt.setScissorTest(Q=z)},this.setOpaqueSort=function(z){k=z},this.setTransparentSort=function(z){W=z},this.getClearColor=function(z){return z.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(z=!0,j=!0,ot=!0){let st=0;if(z){let $=!1;if(w!==null){let xt=w.texture.format;$=xt===bc||xt===Mc||xt===_c}if($){let xt=w.texture.type,Mt=xt===di||xt===es||xt===mr||xt===Us||xt===xc||xt===vc,Nt=Wt.getClearColor(),kt=Wt.getClearAlpha(),Yt=Nt.r,Jt=Nt.g,zt=Nt.b;Mt?(d[0]=Yt,d[1]=Jt,d[2]=zt,d[3]=kt,q.clearBufferuiv(q.COLOR,0,d)):(g[0]=Yt,g[1]=Jt,g[2]=zt,g[3]=kt,q.clearBufferiv(q.COLOR,0,g))}else st|=q.COLOR_BUFFER_BIT}j&&(st|=q.DEPTH_BUFFER_BIT),ot&&(st|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Tt.dispose(),ae.dispose(),Ut.dispose(),U.dispose(),et.dispose(),ct.dispose(),me.dispose(),Z.dispose(),Ot.dispose(),at.dispose(),at.removeEventListener("sessionstart",Vi),at.removeEventListener("sessionend",Ks),Xn.stop()};function ft(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let z=le.autoReset,j=Pt.enabled,ot=Pt.autoUpdate,st=Pt.needsUpdate,$=Pt.type;Et(),le.autoReset=z,Pt.enabled=j,Pt.autoUpdate=ot,Pt.needsUpdate=st,Pt.type=$}function _t(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function jt(z){let j=z.target;j.removeEventListener("dispose",jt),ye(j)}function ye(z){Te(z),Ut.remove(z)}function Te(z){let j=Ut.get(z).programs;j!==void 0&&(j.forEach(function(ot){Ot.releaseProgram(ot)}),z.isShaderMaterial&&Ot.releaseShaderCache(z))}this.renderBufferDirect=function(z,j,ot,st,$,xt){j===null&&(j=Rt);let Mt=$.isMesh&&$.matrixWorld.determinant()<0,Nt=fa(z,j,ot,st,$);Dt.setMaterial(st,Mt);let kt=ot.index,Yt=1;if(st.wireframe===!0){if(kt=dt.getWireframeAttribute(ot),kt===void 0)return;Yt=2}let Jt=ot.drawRange,zt=ot.attributes.position,fe=Jt.start*Yt,te=(Jt.start+Jt.count)*Yt;xt!==null&&(fe=Math.max(fe,xt.start*Yt),te=Math.min(te,(xt.start+xt.count)*Yt)),kt!==null?(fe=Math.max(fe,0),te=Math.min(te,kt.count)):zt!=null&&(fe=Math.max(fe,0),te=Math.min(te,zt.count));let xe=te-fe;if(xe<0||xe===1/0)return;me.setup($,st,Nt,ot,kt);let Re,ie=gt;if(kt!==null&&(Re=ht.get(kt),ie=$t,ie.setIndex(Re)),$.isMesh)st.wireframe===!0?(Dt.setLineWidth(st.wireframeLinewidth*Zt()),ie.setMode(q.LINES)):ie.setMode(q.TRIANGLES);else if($.isLine){let Vt=st.linewidth;Vt===void 0&&(Vt=1),Dt.setLineWidth(Vt*Zt()),$.isLineSegments?ie.setMode(q.LINES):$.isLineLoop?ie.setMode(q.LINE_LOOP):ie.setMode(q.LINE_STRIP)}else $.isPoints?ie.setMode(q.POINTS):$.isSprite&&ie.setMode(q.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)ie.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))ie.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Vt=$._multiDrawStarts,rn=$._multiDrawCounts,de=$._multiDrawCount,dn=kt?ht.get(kt).bytesPerElement:1,Qn=Ut.get(st).currentProgram.getUniforms();for(let Ze=0;Ze<de;Ze++)Qn.setValue(q,"_gl_DrawID",Ze),ie.render(Vt[Ze]/dn,rn[Ze])}else if($.isInstancedMesh)ie.renderInstances(fe,xe,$.count);else if(ot.isInstancedBufferGeometry){let Vt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,rn=Math.min(ot.instanceCount,Vt);ie.renderInstances(fe,xe,rn)}else ie.render(fe,xe)};function ce(z,j,ot){z.transparent===!0&&z.side===Ue&&z.forceSinglePass===!1?(z.side=nn,z.needsUpdate=!0,Gi(z,j,ot),z.side=Ii,z.needsUpdate=!0,Gi(z,j,ot),z.side=Ue):Gi(z,j,ot)}this.compile=function(z,j,ot=null){ot===null&&(ot=z),f=ae.get(ot),f.init(j),y.push(f),ot.traverseVisible(function($){$.isLight&&$.layers.test(j.layers)&&(f.pushLight($),$.castShadow&&f.pushShadow($))}),z!==ot&&z.traverseVisible(function($){$.isLight&&$.layers.test(j.layers)&&(f.pushLight($),$.castShadow&&f.pushShadow($))}),f.setupLights();let st=new Set;return z.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let xt=$.material;if(xt)if(Array.isArray(xt))for(let Mt=0;Mt<xt.length;Mt++){let Nt=xt[Mt];ce(Nt,ot,$),st.add(Nt)}else ce(xt,ot,$),st.add(xt)}),y.pop(),f=null,st},this.compileAsync=function(z,j,ot=null){let st=this.compile(z,j,ot);return new Promise($=>{function xt(){if(st.forEach(function(Mt){Ut.get(Mt).currentProgram.isReady()&&st.delete(Mt)}),st.size===0){$(z);return}setTimeout(xt,10)}Ht.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let fn=null;function Ke(z){fn&&fn(z)}function Vi(){Xn.stop()}function Ks(){Xn.start()}let Xn=new Ru;Xn.setAnimationLoop(Ke),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(z){fn=z,at.setAnimationLoop(z),z===null?Xn.stop():Xn.start()},at.addEventListener("sessionstart",Vi),at.addEventListener("sessionend",Ks),this.render=function(z,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(j),j=at.getCamera()),z.isScene===!0&&z.onBeforeRender(_,z,j,w),f=ae.get(z,y.length),f.init(j),y.push(f),lt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),B.setFromProjectionMatrix(lt),J=this.localClippingEnabled,V=vt.init(this.clippingPlanes,J),m=Tt.get(z,v.length),m.init(),v.push(m),at.enabled===!0&&at.isPresenting===!0){let xt=_.xr.getDepthSensingMesh();xt!==null&&Qs(xt,j,-1/0,_.sortObjects)}Qs(z,j,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(k,W),Ct=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Ct&&Wt.addToRenderList(m,z),this.info.render.frame++,V===!0&&vt.beginShadows();let ot=f.state.shadowsArray;Pt.render(ot,z,j),V===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=m.opaque,$=m.transmissive;if(f.setupLights(),j.isArrayCamera){let xt=j.cameras;if($.length>0)for(let Mt=0,Nt=xt.length;Mt<Nt;Mt++){let kt=xt[Mt];er(st,$,z,kt)}Ct&&Wt.render(z);for(let Mt=0,Nt=xt.length;Mt<Nt;Mt++){let kt=xt[Mt];tr(m,z,kt,kt.viewport)}}else $.length>0&&er(st,$,z,j),Ct&&Wt.render(z),tr(m,z,j);w!==null&&(O.updateMultisampleRenderTarget(w),O.updateRenderTargetMipmap(w)),z.isScene===!0&&z.onAfterRender(_,z,j),me.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(f=y[y.length-1],V===!0&&vt.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Qs(z,j,ot,st){if(z.visible===!1)return;if(z.layers.test(j.layers)){if(z.isGroup)ot=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(j);else if(z.isLight)f.pushLight(z),z.castShadow&&f.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||B.intersectsSprite(z)){st&&ut.setFromMatrixPosition(z.matrixWorld).applyMatrix4(lt);let Mt=ct.update(z),Nt=z.material;Nt.visible&&m.push(z,Mt,Nt,ot,ut.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||B.intersectsObject(z))){let Mt=ct.update(z),Nt=z.material;if(st&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),ut.copy(z.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),ut.copy(Mt.boundingSphere.center)),ut.applyMatrix4(z.matrixWorld).applyMatrix4(lt)),Array.isArray(Nt)){let kt=Mt.groups;for(let Yt=0,Jt=kt.length;Yt<Jt;Yt++){let zt=kt[Yt],fe=Nt[zt.materialIndex];fe&&fe.visible&&m.push(z,Mt,fe,ot,ut.z,zt)}}else Nt.visible&&m.push(z,Mt,Nt,ot,ut.z,null)}}let xt=z.children;for(let Mt=0,Nt=xt.length;Mt<Nt;Mt++)Qs(xt[Mt],j,ot,st)}function tr(z,j,ot,st){let $=z.opaque,xt=z.transmissive,Mt=z.transparent;f.setupLightsView(ot),V===!0&&vt.setGlobalState(_.clippingPlanes,ot),st&&Dt.viewport(R.copy(st)),$.length>0&&cs($,j,ot),xt.length>0&&cs(xt,j,ot),Mt.length>0&&cs(Mt,j,ot),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function er(z,j,ot,st){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[st.id]===void 0&&(f.state.transmissionRenderTarget[st.id]=new kn(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?as:di,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let xt=f.state.transmissionRenderTarget[st.id],Mt=st.viewport||R;xt.setSize(Mt.z,Mt.w);let Nt=_.getRenderTarget();_.setRenderTarget(xt),_.getClearColor(T),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear(),Ct&&Wt.render(ot);let kt=_.toneMapping;_.toneMapping=Pi;let Yt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),f.setupLightsView(st),V===!0&&vt.setGlobalState(_.clippingPlanes,st),cs(z,ot,st),O.updateMultisampleRenderTarget(xt),O.updateRenderTargetMipmap(xt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let zt=0,fe=j.length;zt<fe;zt++){let te=j[zt],xe=te.object,Re=te.geometry,ie=te.material,Vt=te.group;if(ie.side===Ue&&xe.layers.test(st.layers)){let rn=ie.side;ie.side=nn,ie.needsUpdate=!0,nr(xe,ot,st,Re,ie,Vt),ie.side=rn,ie.needsUpdate=!0,Jt=!0}}Jt===!0&&(O.updateMultisampleRenderTarget(xt),O.updateRenderTargetMipmap(xt))}_.setRenderTarget(Nt),_.setClearColor(T,P),Yt!==void 0&&(st.viewport=Yt),_.toneMapping=kt}function cs(z,j,ot){let st=j.isScene===!0?j.overrideMaterial:null;for(let $=0,xt=z.length;$<xt;$++){let Mt=z[$],Nt=Mt.object,kt=Mt.geometry,Yt=st===null?Mt.material:st,Jt=Mt.group;Nt.layers.test(ot.layers)&&nr(Nt,j,ot,kt,Yt,Jt)}}function nr(z,j,ot,st,$,xt){z.onBeforeRender(_,j,ot,st,$,xt),z.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),$.onBeforeRender(_,j,ot,st,z,xt),$.transparent===!0&&$.side===Ue&&$.forceSinglePass===!1?($.side=nn,$.needsUpdate=!0,_.renderBufferDirect(ot,j,st,$,z,xt),$.side=Ii,$.needsUpdate=!0,_.renderBufferDirect(ot,j,st,$,z,xt),$.side=Ue):_.renderBufferDirect(ot,j,st,$,z,xt),z.onAfterRender(_,j,ot,st,$,xt)}function Gi(z,j,ot){j.isScene!==!0&&(j=Rt);let st=Ut.get(z),$=f.state.lights,xt=f.state.shadowsArray,Mt=$.state.version,Nt=Ot.getParameters(z,$.state,xt,j,ot),kt=Ot.getProgramCacheKey(Nt),Yt=st.programs;st.environment=z.isMeshStandardMaterial?j.environment:null,st.fog=j.fog,st.envMap=(z.isMeshStandardMaterial?et:U).get(z.envMap||st.environment),st.envMapRotation=st.environment!==null&&z.envMap===null?j.environmentRotation:z.envMapRotation,Yt===void 0&&(z.addEventListener("dispose",jt),Yt=new Map,st.programs=Yt);let Jt=Yt.get(kt);if(Jt!==void 0){if(st.currentProgram===Jt&&st.lightsStateVersion===Mt)return ir(z,Nt),Jt}else Nt.uniforms=Ot.getUniforms(z),z.onBeforeCompile(Nt,_),Jt=Ot.acquireProgram(Nt,kt),Yt.set(kt,Jt),st.uniforms=Nt.uniforms;let zt=st.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(zt.clippingPlanes=vt.uniform),ir(z,Nt),st.needsLights=da(z),st.lightsStateVersion=Mt,st.needsLights&&(zt.ambientLightColor.value=$.state.ambient,zt.lightProbe.value=$.state.probe,zt.directionalLights.value=$.state.directional,zt.directionalLightShadows.value=$.state.directionalShadow,zt.spotLights.value=$.state.spot,zt.spotLightShadows.value=$.state.spotShadow,zt.rectAreaLights.value=$.state.rectArea,zt.ltc_1.value=$.state.rectAreaLTC1,zt.ltc_2.value=$.state.rectAreaLTC2,zt.pointLights.value=$.state.point,zt.pointLightShadows.value=$.state.pointShadow,zt.hemisphereLights.value=$.state.hemi,zt.directionalShadowMap.value=$.state.directionalShadowMap,zt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,zt.spotShadowMap.value=$.state.spotShadowMap,zt.spotLightMatrix.value=$.state.spotLightMatrix,zt.spotLightMap.value=$.state.spotLightMap,zt.pointShadowMap.value=$.state.pointShadowMap,zt.pointShadowMatrix.value=$.state.pointShadowMatrix),st.currentProgram=Jt,st.uniformsList=null,Jt}function Wi(z){if(z.uniformsList===null){let j=z.currentProgram.getUniforms();z.uniformsList=Ps.seqWithValue(j.seq,z.uniforms)}return z.uniformsList}function ir(z,j){let ot=Ut.get(z);ot.outputColorSpace=j.outputColorSpace,ot.batching=j.batching,ot.batchingColor=j.batchingColor,ot.instancing=j.instancing,ot.instancingColor=j.instancingColor,ot.instancingMorph=j.instancingMorph,ot.skinning=j.skinning,ot.morphTargets=j.morphTargets,ot.morphNormals=j.morphNormals,ot.morphColors=j.morphColors,ot.morphTargetsCount=j.morphTargetsCount,ot.numClippingPlanes=j.numClippingPlanes,ot.numIntersection=j.numClipIntersection,ot.vertexAlphas=j.vertexAlphas,ot.vertexTangents=j.vertexTangents,ot.toneMapping=j.toneMapping}function fa(z,j,ot,st,$){j.isScene!==!0&&(j=Rt),O.resetTextureUnits();let xt=j.fog,Mt=st.isMeshStandardMaterial?j.environment:null,Nt=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Vs,kt=(st.isMeshStandardMaterial?et:U).get(st.envMap||Mt),Yt=st.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Jt=!!ot.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),zt=!!ot.morphAttributes.position,fe=!!ot.morphAttributes.normal,te=!!ot.morphAttributes.color,xe=Pi;st.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(xe=_.toneMapping);let Re=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ie=Re!==void 0?Re.length:0,Vt=Ut.get(st),rn=f.state.lights;if(V===!0&&(J===!0||z!==b)){let on=z===b&&st.id===S;vt.setState(st,z,on)}let de=!1;st.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==rn.state.version||Vt.outputColorSpace!==Nt||$.isBatchedMesh&&Vt.batching===!1||!$.isBatchedMesh&&Vt.batching===!0||$.isBatchedMesh&&Vt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Vt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Vt.instancing===!1||!$.isInstancedMesh&&Vt.instancing===!0||$.isSkinnedMesh&&Vt.skinning===!1||!$.isSkinnedMesh&&Vt.skinning===!0||$.isInstancedMesh&&Vt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Vt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Vt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Vt.instancingMorph===!1&&$.morphTexture!==null||Vt.envMap!==kt||st.fog===!0&&Vt.fog!==xt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==vt.numPlanes||Vt.numIntersection!==vt.numIntersection)||Vt.vertexAlphas!==Yt||Vt.vertexTangents!==Jt||Vt.morphTargets!==zt||Vt.morphNormals!==fe||Vt.morphColors!==te||Vt.toneMapping!==xe||Vt.morphTargetsCount!==ie)&&(de=!0):(de=!0,Vt.__version=st.version);let dn=Vt.currentProgram;de===!0&&(dn=Gi(st,j,$));let Qn=!1,Ze=!1,ti=!1,ve=dn.getUniforms(),_n=Vt.uniforms;if(Dt.useProgram(dn.program)&&(Qn=!0,Ze=!0,ti=!0),st.id!==S&&(S=st.id,Ze=!0),Qn||b!==z){Dt.buffers.depth.getReversed()?(nt.copy(z.projectionMatrix),cd(nt),hd(nt),ve.setValue(q,"projectionMatrix",nt)):ve.setValue(q,"projectionMatrix",z.projectionMatrix),ve.setValue(q,"viewMatrix",z.matrixWorldInverse);let Ie=ve.map.cameraPosition;Ie!==void 0&&Ie.setValue(q,mt.setFromMatrixPosition(z.matrixWorld)),Gt.logarithmicDepthBuffer&&ve.setValue(q,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&ve.setValue(q,"isOrthographic",z.isOrthographicCamera===!0),b!==z&&(b=z,Ze=!0,ti=!0)}if($.isSkinnedMesh){ve.setOptional(q,$,"bindMatrix"),ve.setOptional(q,$,"bindMatrixInverse");let on=$.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),ve.setValue(q,"boneTexture",on.boneTexture,O))}$.isBatchedMesh&&(ve.setOptional(q,$,"batchingTexture"),ve.setValue(q,"batchingTexture",$._matricesTexture,O),ve.setOptional(q,$,"batchingIdTexture"),ve.setValue(q,"batchingIdTexture",$._indirectTexture,O),ve.setOptional(q,$,"batchingColorTexture"),$._colorsTexture!==null&&ve.setValue(q,"batchingColorTexture",$._colorsTexture,O));let Mi=ot.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&Xt.update($,ot,dn),(Ze||Vt.receiveShadow!==$.receiveShadow)&&(Vt.receiveShadow=$.receiveShadow,ve.setValue(q,"receiveShadow",$.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(_n.envMap.value=kt,_n.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&j.environment!==null&&(_n.envMapIntensity.value=j.environmentIntensity),Ze&&(ve.setValue(q,"toneMappingExposure",_.toneMappingExposure),Vt.needsLights&&Ye(_n,ti),xt&&st.fog===!0&&St.refreshFogUniforms(_n,xt),St.refreshMaterialUniforms(_n,st,I,L,f.state.transmissionRenderTarget[z.id]),Ps.upload(q,Wi(Vt),_n,O)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Ps.upload(q,Wi(Vt),_n,O),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&ve.setValue(q,"center",$.center),ve.setValue(q,"modelViewMatrix",$.modelViewMatrix),ve.setValue(q,"normalMatrix",$.normalMatrix),ve.setValue(q,"modelMatrix",$.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let on=st.uniformsGroups;for(let Ie=0,Ln=on.length;Ie<Ln;Ie++){let N=on[Ie];Z.update(N,dn),Z.bind(N,dn)}}return dn}function Ye(z,j){z.ambientLightColor.needsUpdate=j,z.lightProbe.needsUpdate=j,z.directionalLights.needsUpdate=j,z.directionalLightShadows.needsUpdate=j,z.pointLights.needsUpdate=j,z.pointLightShadows.needsUpdate=j,z.spotLights.needsUpdate=j,z.spotLightShadows.needsUpdate=j,z.rectAreaLights.needsUpdate=j,z.hemisphereLights.needsUpdate=j}function da(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(z,j,ot){Ut.get(z.texture).__webglTexture=j,Ut.get(z.depthTexture).__webglTexture=ot;let st=Ut.get(z);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=ot===void 0,st.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(z,j){let ot=Ut.get(z);ot.__webglFramebuffer=j,ot.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(z,j=0,ot=0){w=z,M=j,E=ot;let st=!0,$=null,xt=!1,Mt=!1;if(z){let kt=Ut.get(z);if(kt.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(q.FRAMEBUFFER,null),st=!1;else if(kt.__webglFramebuffer===void 0)O.setupRenderTarget(z);else if(kt.__hasExternalTextures)O.rebindTextures(z,Ut.get(z.texture).__webglTexture,Ut.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let zt=z.depthTexture;if(kt.__boundDepthTexture!==zt){if(zt!==null&&Ut.has(zt)&&(z.width!==zt.image.width||z.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(z)}}let Yt=z.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Mt=!0);let Jt=Ut.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(Jt[j])?$=Jt[j][ot]:$=Jt[j],xt=!0):z.samples>0&&O.useMultisampledRTT(z)===!1?$=Ut.get(z).__webglMultisampledFramebuffer:Array.isArray(Jt)?$=Jt[ot]:$=Jt,R.copy(z.viewport),F.copy(z.scissor),D=z.scissorTest}else R.copy(X).multiplyScalar(I).floor(),F.copy(K).multiplyScalar(I).floor(),D=Q;if(Dt.bindFramebuffer(q.FRAMEBUFFER,$)&&st&&Dt.drawBuffers(z,$),Dt.viewport(R),Dt.scissor(F),Dt.setScissorTest(D),xt){let kt=Ut.get(z.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+j,kt.__webglTexture,ot)}else if(Mt){let kt=Ut.get(z.texture),Yt=j||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,kt.__webglTexture,ot||0,Yt)}S=-1},this.readRenderTargetPixels=function(z,j,ot,st,$,xt,Mt){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Ut.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Mt!==void 0&&(Nt=Nt[Mt]),Nt){Dt.bindFramebuffer(q.FRAMEBUFFER,Nt);try{let kt=z.texture,Yt=kt.format,Jt=kt.type;if(!Gt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=z.width-st&&ot>=0&&ot<=z.height-$&&q.readPixels(j,ot,st,$,Bt.convert(Yt),Bt.convert(Jt),xt)}finally{let kt=w!==null?Ut.get(w).__webglFramebuffer:null;Dt.bindFramebuffer(q.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(z,j,ot,st,$,xt,Mt){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Ut.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Mt!==void 0&&(Nt=Nt[Mt]),Nt){let kt=z.texture,Yt=kt.format,Jt=kt.type;if(!Gt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=z.width-st&&ot>=0&&ot<=z.height-$){Dt.bindFramebuffer(q.FRAMEBUFFER,Nt);let zt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,zt),q.bufferData(q.PIXEL_PACK_BUFFER,xt.byteLength,q.STREAM_READ),q.readPixels(j,ot,st,$,Bt.convert(Yt),Bt.convert(Jt),0);let fe=w!==null?Ut.get(w).__webglFramebuffer:null;Dt.bindFramebuffer(q.FRAMEBUFFER,fe);let te=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await ld(q,te,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,zt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,xt),q.deleteBuffer(zt),q.deleteSync(te),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(z,j=null,ot=0){z.isTexture!==!0&&(fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,z=arguments[1]);let st=Math.pow(2,-ot),$=Math.floor(z.image.width*st),xt=Math.floor(z.image.height*st),Mt=j!==null?j.x:0,Nt=j!==null?j.y:0;O.setTexture2D(z,0),q.copyTexSubImage2D(q.TEXTURE_2D,ot,0,0,Mt,Nt,$,xt),Dt.unbindTexture()},this.copyTextureToTexture=function(z,j,ot=null,st=null,$=0){z.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,z=arguments[1],j=arguments[2],$=arguments[3]||0,ot=null);let xt,Mt,Nt,kt,Yt,Jt,zt,fe,te,xe=z.isCompressedTexture?z.mipmaps[$]:z.image;ot!==null?(xt=ot.max.x-ot.min.x,Mt=ot.max.y-ot.min.y,Nt=ot.isBox3?ot.max.z-ot.min.z:1,kt=ot.min.x,Yt=ot.min.y,Jt=ot.isBox3?ot.min.z:0):(xt=xe.width,Mt=xe.height,Nt=xe.depth||1,kt=0,Yt=0,Jt=0),st!==null?(zt=st.x,fe=st.y,te=st.z):(zt=0,fe=0,te=0);let Re=Bt.convert(j.format),ie=Bt.convert(j.type),Vt;j.isData3DTexture?(O.setTexture3D(j,0),Vt=q.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(O.setTexture2DArray(j,0),Vt=q.TEXTURE_2D_ARRAY):(O.setTexture2D(j,0),Vt=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,j.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,j.unpackAlignment);let rn=q.getParameter(q.UNPACK_ROW_LENGTH),de=q.getParameter(q.UNPACK_IMAGE_HEIGHT),dn=q.getParameter(q.UNPACK_SKIP_PIXELS),Qn=q.getParameter(q.UNPACK_SKIP_ROWS),Ze=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,xe.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,xe.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,kt),q.pixelStorei(q.UNPACK_SKIP_ROWS,Yt),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Jt);let ti=z.isDataArrayTexture||z.isData3DTexture,ve=j.isDataArrayTexture||j.isData3DTexture;if(z.isRenderTargetTexture||z.isDepthTexture){let _n=Ut.get(z),Mi=Ut.get(j),on=Ut.get(_n.__renderTarget),Ie=Ut.get(Mi.__renderTarget);Dt.bindFramebuffer(q.READ_FRAMEBUFFER,on.__webglFramebuffer),Dt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ln=0;Ln<Nt;Ln++)ti&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ut.get(z).__webglTexture,$,Jt+Ln),z.isDepthTexture?(ve&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ut.get(j).__webglTexture,$,te+Ln),q.blitFramebuffer(kt,Yt,xt,Mt,zt,fe,xt,Mt,q.DEPTH_BUFFER_BIT,q.NEAREST)):ve?q.copyTexSubImage3D(Vt,$,zt,fe,te+Ln,kt,Yt,xt,Mt):q.copyTexSubImage2D(Vt,$,zt,fe,te+Ln,kt,Yt,xt,Mt);Dt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ve?z.isDataTexture||z.isData3DTexture?q.texSubImage3D(Vt,$,zt,fe,te,xt,Mt,Nt,Re,ie,xe.data):j.isCompressedArrayTexture?q.compressedTexSubImage3D(Vt,$,zt,fe,te,xt,Mt,Nt,Re,xe.data):q.texSubImage3D(Vt,$,zt,fe,te,xt,Mt,Nt,Re,ie,xe):z.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,$,zt,fe,xt,Mt,Re,ie,xe.data):z.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,$,zt,fe,xe.width,xe.height,Re,xe.data):q.texSubImage2D(q.TEXTURE_2D,$,zt,fe,xt,Mt,Re,ie,xe);q.pixelStorei(q.UNPACK_ROW_LENGTH,rn),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,de),q.pixelStorei(q.UNPACK_SKIP_PIXELS,dn),q.pixelStorei(q.UNPACK_SKIP_ROWS,Qn),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Ze),$===0&&j.generateMipmaps&&q.generateMipmap(Vt),Dt.unbindTexture()},this.copyTextureToTexture3D=function(z,j,ot=null,st=null,$=0){return z.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,st=arguments[1]||null,z=arguments[2],j=arguments[3],$=arguments[4]||0),fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(z,j,ot,st,$)},this.initRenderTarget=function(z){Ut.get(z).__webglFramebuffer===void 0&&O.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?O.setTextureCube(z,0):z.isData3DTexture?O.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?O.setTexture2DArray(z,0):O.setTexture2D(z,0),Dt.unbindTexture()},this.resetState=function(){M=0,E=0,w=null,Dt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}},To=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Di=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new We,this.environmentIntensity=1,this.environmentRotation=new We,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var vr=class extends On{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}};var Zl=class extends gn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Sn,h=Sn,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Es=new oe,Kh=new oe,to=[],Qh=new pi,sx=new oe,cr=new se,hr=new Tn,Cn=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new En(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),Qh.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(Qh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),hr.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),Kh.multiplyMatrices(n,Es),cr.matrixWorld=Kh,cr.raycast(t,to);for(let o=0,a=to.length;o<a;o++){let l=to[o];l.instanceId=r,l.object=this,e.push(l)}to.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new En(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zl(new Float32Array(s*this.count),s,this.count,yc,Zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var mi=class extends On{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ao=new Y,Ro=new Y,tu=new oe,ur=new zs,eo=new Tn,Wa=new Y,eu=new Y,$l=class extends $e{constructor(t=new re,e=new mi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ao.fromBufferAttribute(e,s-1),Ro.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ao.distanceTo(Ro);t.setAttribute("lineDistance",new It(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,t.ray.intersectsSphere(eo)===!1)return;tu.copy(s).invert(),ur.copy(t.ray).applyMatrix4(tu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let x=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=x,m=d-1;g<m;g+=c){let f=h.getX(g),v=h.getX(g+1),y=no(this,t,ur,l,f,v);y&&e.push(y)}if(this.isLineLoop){let g=h.getX(d-1),m=h.getX(x),f=no(this,t,ur,l,g,m);f&&e.push(f)}}else{let x=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let g=x,m=d-1;g<m;g+=c){let f=no(this,t,ur,l,g,g+1);f&&e.push(f)}if(this.isLineLoop){let g=no(this,t,ur,l,d-1,x);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function no(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(Ao.fromBufferAttribute(o,s),Ro.fromBufferAttribute(o,r),e.distanceSqToSegment(Ao,Ro,Wa,eu)>n)return;Wa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Wa);if(!(l<t.near||l>t.far))return{distance:l,point:eu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var nu=new Y,iu=new Y,Ui=class extends $l{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)nu.fromBufferAttribute(e,s),iu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nu.distanceTo(iu);t.setAttribute("lineDistance",new It(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Bs=class extends On{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},su=new oe,jl=new zs,io=new Tn,so=new Y,yr=class extends $e{constructor(t=new re,e=new Bs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(s),io.radius+=r,t.ray.intersectsSphere(io)===!1)return;su.copy(s).invert(),jl.copy(t.ray).applyMatrix4(su);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),x=Math.min(c.count,o.start+o.count);for(let d=p,g=x;d<g;d++){let m=c.getX(d);so.fromBufferAttribute(u,m),ru(so,m,l,s,t,e,this)}}else{let p=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let d=p,g=x;d<g;d++)so.fromBufferAttribute(u,d),ru(so,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ru(i,t,e,n,s,r,o){let a=jl.distanceSqToPoint(i);if(a<e){let l=new Y;jl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var qe=class extends gn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Co=class i extends re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new Y,h=new Qt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let x=n+u/e*s;c.x=t*Math.cos(x),c.y=t*Math.sin(x),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new It(o,3)),this.setAttribute("normal",new It(a,3)),this.setAttribute("uv",new It(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},jn=class i extends re{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],x=[],d=0,g=[],m=n/2,f=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new It(u,3)),this.setAttribute("normal",new It(p,3)),this.setAttribute("uv",new It(x,2));function v(){let _=new Y,A=new Y,M=0,E=(e-t)/n;for(let w=0;w<=r;w++){let S=[],b=w/r,R=b*(e-t)+t;for(let F=0;F<=s;F++){let D=F/s,T=D*l+a,P=Math.sin(T),C=Math.cos(T);A.x=R*P,A.y=-b*n+m,A.z=R*C,u.push(A.x,A.y,A.z),_.set(P,E,C).normalize(),p.push(_.x,_.y,_.z),x.push(D,1-b),S.push(d++)}g.push(S)}for(let w=0;w<s;w++)for(let S=0;S<r;S++){let b=g[S][w],R=g[S+1][w],F=g[S+1][w+1],D=g[S][w+1];(t>0||S!==0)&&(h.push(b,R,D),M+=3),(e>0||S!==r-1)&&(h.push(R,F,D),M+=3)}c.addGroup(f,M,0),f+=M}function y(_){let A=d,M=new Qt,E=new Y,w=0,S=_===!0?t:e,b=_===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*b,0),p.push(0,b,0),x.push(.5,.5),d++;let R=d;for(let F=0;F<=s;F++){let T=F/s*l+a,P=Math.cos(T),C=Math.sin(T);E.x=S*C,E.y=m*b,E.z=S*P,u.push(E.x,E.y,E.z),p.push(0,b,0),M.x=P*.5+.5,M.y=C*.5*b+.5,x.push(M.x,M.y),d++}for(let F=0;F<s;F++){let D=A+F,T=R+F;_===!0?h.push(T,T+1,D):h.push(T+1,T,D),w+=3}c.addGroup(f,w,_===!0?1:2),f+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rx={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Du(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,p,x;if(n&&(r=hx(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let d=e;d<s;d+=e)u=i[d],p=i[d+1],u<a&&(a=u),p<l&&(l=p),u>c&&(c=u),p>h&&(h=p);x=Math.max(c-a,h-l),x=x!==0?32767/x:0}return _r(r,o,e,a,l,x,0),o}};function Du(i,t,e,n,s){let r,o;if(s===Mx(i,t,e,n)>0)for(r=t;r<e;r+=n)o=ou(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=ou(r,i[r],i[r+1],o);return o&&Oo(o,o.next)&&(br(o),o=o.next),o}function ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Oo(e,e.next)||Ee(e.prev,e,e.next)===0)){if(br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _r(i,t,e,n,s,r,o){if(!i)return;!o&&r&&mx(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?ax(i,n,s,r):ox(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),br(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=lx(ns(i),t,e),_r(i,t,e,n,s,r,2)):o===2&&cx(i,t,e,n,s,r):_r(ns(i),t,e,n,s,r,1);break}}}function ox(i){let t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,p=s>r?s>o?s:o:r>o?r:o,x=a>l?a>c?a:c:l>c?l:c,d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=p&&d.y>=u&&d.y<=x&&Ts(s,a,r,l,o,c,d.x,d.y)&&Ee(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function ax(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ee(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,p=o.y,x=a<l?a<c?a:c:l<c?l:c,d=h<u?h<p?h:p:u<p?u:p,g=a>l?a>c?a:c:l>c?l:c,m=h>u?h>p?h:p:u>p?u:p,f=Jl(x,d,t,e,n),v=Jl(g,m,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=f&&_&&_.z<=v;){if(y.x>=x&&y.x<=g&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&Ts(a,h,l,u,c,p,y.x,y.y)&&Ee(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=x&&_.x<=g&&_.y>=d&&_.y<=m&&_!==s&&_!==o&&Ts(a,h,l,u,c,p,_.x,_.y)&&Ee(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=f;){if(y.x>=x&&y.x<=g&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&Ts(a,h,l,u,c,p,y.x,y.y)&&Ee(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=x&&_.x<=g&&_.y>=d&&_.y<=m&&_!==s&&_!==o&&Ts(a,h,l,u,c,p,_.x,_.y)&&Ee(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function lx(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Oo(s,r)&&Uu(s,n,n.next,r)&&Mr(s,r)&&Mr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),br(n),br(n.next),n=i=r),n=n.next}while(n!==i);return ns(n)}function cx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vx(o,a)){let l=Nu(o,a);o=ns(o,o.next),l=ns(l,l.next),_r(o,t,e,n,s,r,0),_r(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function hx(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Du(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(xx(c));for(s.sort(ux),r=0;r<s.length;r++)e=fx(s[r],e);return e}function ux(i,t){return i.x-t.x}function fx(i,t){let e=dx(i,t);if(!e)return t;let n=Nu(e,i);return ns(n,n.next),ns(e,e.next)}function dx(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ts(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Mr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&px(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function px(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function mx(i,t,e,n){let s=i;do s.z===0&&(s.z=Jl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gx(s)}function gx(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Jl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function xx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ts(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function vx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!yx(i,t)&&(Mr(i,t)&&Mr(t,i)&&_x(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||Oo(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Oo(i,t){return i.x===t.x&&i.y===t.y}function Uu(i,t,e,n){let s=oo(Ee(i,t,e)),r=oo(Ee(i,t,n)),o=oo(Ee(e,n,i)),a=oo(Ee(e,n,t));return!!(s!==r&&o!==a||s===0&&ro(i,e,t)||r===0&&ro(i,n,t)||o===0&&ro(e,i,n)||a===0&&ro(e,t,n))}function ro(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function oo(i){return i>0?1:i<0?-1:0}function yx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Uu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Mr(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function _x(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Nu(i,t){let e=new Kl(i.i,i.x,i.y),n=new Kl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ou(i,t,e,n){let s=new Kl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Mx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var is=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];au(t),lu(n,t);let o=t.length;e.forEach(au);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,lu(n,e[l]);let a=rx.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function au(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function lu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Po=class i extends re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new Y,p=new Y,x=[],d=[],g=[],m=[];for(let f=0;f<=n;f++){let v=[],y=f/n,_=0;f===0&&o===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let M=A/e;u.x=-t*Math.cos(s+M*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+M*r)*Math.sin(o+y*a),d.push(u.x,u.y,u.z),p.copy(u).normalize(),g.push(p.x,p.y,p.z),m.push(M+_,1-y),v.push(c++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){let y=h[f][v+1],_=h[f][v],A=h[f+1][v],M=h[f+1][v+1];(f!==0||o>0)&&x.push(y,_,M),(f!==n-1||l<Math.PI)&&x.push(_,A,M)}this.setIndex(x),this.setAttribute("position",new It(d,3)),this.setAttribute("normal",new It(g,3)),this.setAttribute("uv",new It(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Jn=class extends On{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sc,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ze=class extends On{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sc,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ao(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ql=class extends Hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ih:r=t,a=2*e-n;break;case sh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:o=t,l=2*n-e;break;case sh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,x=this._weightNext,d=(n-e)/(s-e),g=d*d,m=g*d,f=-p*m+2*p*g-p*d,v=(1+p)*m+(-1.5-2*p)*g+(-.5+p)*d+1,y=(-1-x)*m+(1.5+x)*g+.5*d,_=x*m-x*g;for(let A=0;A!==a;++A)r[A]=f*o[h+A]+v*o[c+A]+y*o[l+A]+_*o[u+A];return r}},tc=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},ec=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ao(e,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ao(t.times,Array),values:ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ql(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case mo:e=this.InterpolantFactoryMethodDiscrete;break;case Pl:e=this.InterpolantFactoryMethodLinear;break;case ma:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return Pl;case this.InterpolantFactoryMethodSmooth:return ma}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&bx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ma,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,p=u-n,x=u+n;for(let d=0;d!==n;++d){let g=e[u+d];if(g!==e[p+d]||g!==e[x+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let x=0;x!==n;++x)e[p+x]=e[u+x]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Pl;var ss=class extends Bn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=mo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends Bn{};nc.prototype.ValueTypeName="color";var ic=class extends Bn{};ic.prototype.ValueTypeName="number";var sc=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ge.slerpFlat(r,0,o,c-a,o,c,l);return r}},Io=class extends Bn{InterpolantFactoryMethodLinear(t){return new sc(this.times,this.values,this.getValueSize(),t)}};Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Bn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=mo;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends Bn{};rc.prototype.ValueTypeName="vector";var oc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let x=c[u],d=c[u+1];if(x.global&&(x.lastIndex=0),x.test(h))return d}return null}}},Sx=new oc,ac=class{constructor(t){this.manager=t!==void 0?t:Sx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lo=class extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Do=class extends Lo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Xa=new oe,cu=new Y,hu=new Y,lc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(cu),hu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hu),e.updateMatrixWorld(),Xa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var cc=class extends lc{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Uo=class extends Lo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new cc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var os=class extends re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var wc="\\[\\]\\.:\\/",Ex=new RegExp("["+wc+"]","g"),Tc="[^"+wc+"]",wx="[^"+wc.replace("\\.","")+"]",Tx=/((?:WC+[\/:])*)/.source.replace("WC",Tc),Ax=/(WCOD+)?/.source.replace("WCOD",wx),Rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tc),Cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tc),Px=new RegExp("^"+Tx+Ax+Rx+Cx+"$"),Ix=["material","materials","bones","map"],hc=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ex,"")}static parseTrackName(t){let e=Px.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=hc;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zv=new Float32Array(1);var uu=new oe,No=class{constructor(t,e,n=0,s=1/0){this.ray=new zs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return uu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uu),this}intersectObject(t,e=!0,n=[]){return uc(t,this,n,e),n.sort(fu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)uc(t[s],this,n,e);return n.sort(fu),n}};function fu(i,t){return i.distance-t.distance}function uc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)uc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fc);var Ni=class i{constructor(t,e,n){this.idx=t,this.base=e,this.ver=n||"",this.cell=40,this.stations=t.st.map(s=>({name:s[0],lon:s[1],lat:s[2],halt:!!s[3],x:0,z:0,on:[]})),this.clear()}clear(){this.edges=[],this.list=[],this.links=new Map,this.state=new Map,this.onEdge=new Map,this.grid=new Map,this.cells=new Map;for(let t of this.stations)t.on=[]}setOrigin(t){this.clear();let e=t.lat/1e7,n=Math.PI/180;this.raw={lat:e,lon:t.lon/1e7,kx:111412.88*Math.cos(e*n)-93.5*Math.cos(3*e*n),ky:111132.95-559.85*Math.cos(2*e*n),h0:0};for(let s of this.stations)s.x=this.X(s.lon),s.z=this.Z(s.lat);this.gen=(this.gen||0)+1}X(t){return(t/1e7-this.raw.lon)*this.raw.kx}Z(t){return-(t/1e7-this.raw.lat)*this.raw.ky}pts(t){let e=[],n=0,s=0;for(let r=0;r<t.length;r+=2)n+=t[r],s+=t[r+1],e.push([this.X(n),this.Z(s)]);return e}load(t,e,n,s){let r=this.gen,o=[];for(let[a,l,c]of this.idx.c)if(!(Math.max(Math.abs(this.X(l)-t),Math.abs(this.Z(c)-e))>n+this.idx.cs/2)){if(!this.cells.has(a)){let u={ok:0};this.cells.set(a,u),u.p=fetch(this.base+a+".json"+this.ver).then(p=>{if(!p.ok)throw new Error("HTTP "+p.status);return p.json()}).then(p=>{r===this.gen&&(u.ok=1,s(this.add(p),p))}).catch(()=>{r===this.gen&&(u.ok=-1,setTimeout(()=>{r===this.gen&&this.cells.delete(a)},5e3))})}this.cells.get(a).ok||o.push(this.cells.get(a).p)}return Promise.all(o)}add(t){let e=[];return t.e.forEach((n,s)=>{let r=t.g+s,o=this.pts(n.p),a=o.length,l=new Float64Array(a),c=new Float64Array(a),h=new Float64Array(a);for(let v=0;v<a;v++)l[v]=o[v][0],c[v]=o[v][1],v&&(h[v]=h[v-1]+Math.hypot(l[v]-l[v-1],c[v]-c[v-1]));let u=new Float64Array(a),p=Math.PI/180;for(let v=1;v<a;v++){let y=this.raw.lat-(c[v]+c[v-1])/2/this.raw.ky;u[v]=u[v-1]+Math.hypot((l[v]-l[v-1])*(111412.88*Math.cos(y*p)-93.5*Math.cos(3*y*p))/this.raw.kx,c[v]-c[v-1])}let x=h[a-1],d=v=>v/1e5*x,g=0,m=Float32Array.from(n.h,v=>(g+=v)/100);this.raw.h0||(this.raw.h0=Math.round(m[0]));for(let v=0;v<m.length;v++)m[v]-=this.raw.h0;let f={i:r,x:l,z:c,s:h,c:u,n:a,h:m,len:x,br:(n.br||[]).map(v=>v.map(d)),tu:(n.tu||[]).map(v=>v.map(d)),v:n.v.map(([v,y])=>[d(v),y]),main:n.m||0,el:!!n.el};if(this.edges[r]=f,this.list.push(f),e.push(f),n.a&&this.links.set(r*2,n.a),n.b&&this.links.set(r*2+1,n.b),n.st){let v=[];for(let[y,_]of n.st)v.push({st:y,s:d(_)}),this.stations[y].on.push({e:r,s:d(_)});this.onEdge.set(r,v)}for(let v=1;v<a;v++){let y=Math.ceil((h[v]-h[v-1])/20),_=null;for(let A=0;A<=y;A++){let M=Math.floor((l[v-1]+(l[v]-l[v-1])*A/y)/this.cell)+","+Math.floor((c[v-1]+(c[v]-c[v-1])*A/y)/this.cell);M!==_&&(_=M,this.grid.has(M)||this.grid.set(M,[]),this.grid.get(M).push([r,v,l[v-1],c[v-1],l[v],c[v]]))}}}),e}around(t,e,n){let s=Math.ceil(n/this.cell),r=Math.floor(t/this.cell),o=Math.floor(e/this.cell),a=[];for(let l=r-s;l<=r+s;l++)for(let c=o-s;c<=o+s;c++){let h=this.grid.get(l+","+c);if(h)for(let u of h)a.push(u)}return a}static segDist(t,e,n){let s=t[4]-t[2],r=t[5]-t[3],o=s*s+r*r||1e-9,a=((e-t[2])*s+(n-t[3])*r)/o;return a=a<0?0:a>1?1:a,Math.hypot(t[2]+s*a-e,t[3]+r*a-n)}zc(t,e){let n=this.edges[t],s=n.c;if(e<=0)return 0;if(e>=s[n.n-1])return n.len;let r=1,o=n.n-1;for(;r<o;){let a=r+o>>1;s[a]<e?r=a+1:o=a}return n.s[r-1]+(n.s[r]-n.s[r-1])*(e-s[r-1])/(s[r]-s[r-1]||1)}near(t,e,n,s=-1){let r=n;for(let o of this.around(t,e,n))if(o[0]!==s){let a=i.segDist(o,t,e);a<r&&(r=a)}return r}at(t,e,n={}){let s=this.edges[t],r=1,o=s.n-1;for(;r<o;){let c=r+o>>1;s.s[c]<e?r=c+1:o=c}let a=s.s[r]-s.s[r-1]||1e-9,l=(e-s.s[r-1])/a;return n.tx=(s.x[r]-s.x[r-1])/a,n.tz=(s.z[r]-s.z[r-1])/a,n.x=s.x[r-1]+(s.x[r]-s.x[r-1])*l,n.z=s.z[r-1]+(s.z[r]-s.z[r-1])*l,n}y(t,e){let n=this.edges[t],s=n.h.length-1,r=Math.max(0,Math.min(s-1e-6,e/n.len*s)),o=Math.floor(r);return n.h[o]+(n.h[o+1]-n.h[o])*(r-o)}yNear(t,e,n=60){let s=n,r=null;for(let o of this.around(t,e,n)){let a=i.segDist(o,t,e);if(a<s){s=a;let l=this.edges[o[0]],c=o[4]-o[2],h=o[5]-o[3],u=c*c+h*h||1e-9,p=Math.max(0,Math.min(1,((t-o[2])*c+(e-o[3])*h)/u));r=this.y(o[0],l.s[o[1]-1]+Math.sqrt(u)*p)}}return r}limit(t,e){let n=this.edges[t].v,s=n[0][1];for(let r of n)r[0]<=e&&(s=r[1]);return s}next(t){let e=this.links.get(t);if(!e)return-1;let n=e[Math.min(this.state.get(t)||0,e.length-1)];return this.edges[n>>1]?n:-2}move(t,e,n,s){let r=Math.abs(e),o=Math.sign(e);for(;r>0;){let a=t.d*o,l=this.edges[t.e],c=a>0?l.len-t.s:t.s;if(r<=c){t.s+=a*r,r=0;break}r-=c;let h=t.e*2+(a>0?1:0),u=this.next(h);if(u<0){t.s=a>0?l.len:0;break}let p=this.links.get(u);if(p){let d=p.indexOf(h);d>=0&&this.state.set(u,d)}n&&n(p&&p.length>1||this.links.get(h).length>1),t.e=u>>1;let x=u&1;t.s=x?this.edges[t.e].len:0,t.d=(x?-1:1)*o,s&&s(t)}return o*(Math.abs(e)-r)}ahead(t,e,n){let s=[],r=t.e,o=t.s,a=t.d*e,l=0;for(;l<n&&s.length<200;){let c=this.edges[r],h=a>0?c.len-o:o,u=r*2+(a>0?1:0),p=this.links.get(u)||null;s.push({e:r,from:o,sign:a,d0:l,len:h,key:u,opts:p}),l+=h;let x=this.next(u);if(x<0){s.open=x===-2;break}r=x>>1,a=x&1?-1:1,o=x&1?this.edges[r].len:0}return s}leftRight(t){let e=this.links.get(t),n=t>>1,s=t&1,r=this.edges[n],o=this.at(n,s?r.len:0),a=s?1:-1,l=o.tx*a,c=o.tz*a;return e.filter(h=>this.edges[h>>1]).map(h=>{let u=e.indexOf(h),p=this.edges[h>>1],x=Math.min(30,p.len),d=this.at(h>>1,h&1?p.len-x:x);return{i:u,a:Math.atan2(l*(d.z-o.z)-c*(d.x-o.x),l*(d.x-o.x)+c*(d.z-o.z))}}).sort((h,u)=>h.a-u.a)}};var Ce=i=>new Ft(i),Bo=[[-14,Ce("#04070f"),Ce("#0b1220"),Ce("#5b6fa8"),.42,.3],[-5,Ce("#122146"),Ce("#4a4a66"),Ce("#6f7fb5"),.45,.42],[1,Ce("#2c4f8c"),Ce("#e79a62"),Ce("#ff9a55"),1.7,.8],[10,Ce("#2f6bb5"),Ce("#dcc9a8"),Ce("#ffd09a"),2.8,1],[28,Ce("#2767b8"),Ce("#bcd3e6"),Ce("#fff0d8"),3.4,1.05],[65,Ce("#1f5fb4"),Ce("#b5d0e8"),Ce("#fffaf0"),3.8,1.15]],Ho=class{constructor(t,e){this.scene=e,this.renderer=t,this.u={zen:{value:Ce("#2767b8")},hor:{value:Ce("#bcd3e6")},sunC:{value:Ce("#fff")},sun:{value:new Y(0,1,0)},t:{value:0},night:{value:0},cloud:{value:.5},sivo:{value:0}},this.den=172,this.obl=.5,this.sivo=0,this.vis=4e4,this.biela=0;let n=new An({uniforms:this.u,side:nn,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 zen,hor,sunC,sun; uniform float t,night,cloud,sivo;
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
      }`});this.dome=new se(new Po(1,48,24),n),this.dome.frustumCulled=!1,this.dome.renderOrder=-1e3,e.add(this.dome),e.fog=new To(12375014,5e-5),this.sun=new Uo(16777215,3),this.sun.castShadow=!0,this.hemi=new Do(16777215,5925429,1),e.add(this.sun,this.sun.target,this.hemi);let s=this.sun.shadow;s.camera.near=1,s.camera.far=700,s.bias=-4e-4,s.normalBias=.05,this.pmrem=new Os(t),this.envScene=new Di,this.envDome=new se(this.dome.geometry,n),this.envDome.frustumCulled=!1,this.envScene.add(this.envDome);let r=new se(new Co(50,24).rotateX(-Math.PI/2),new Xe({color:4872746}));r.position.y=-2,this.envGround=r,this.envScene.add(r),this.dir=new Y}shadow(t,e){let n=this.sun.shadow,s=n.camera;this.half=e,n.mapSize.set(t,t),s.left=s.bottom=-e,s.right=s.top=e,s.updateProjectionMatrix(),n.map&&(n.map.dispose(),n.map=null),this.tiene=t>0,this.sun.castShadow=this.tiene&&this.sivo<.8}setHour(t){this.hour=t;let e=49.1*Math.PI/180,n=-23.44*Math.cos((this.den+10)/365*6.2832)*Math.PI/180,s=(t-(this.den>88&&this.den<299?12.72:11.72))*15*Math.PI/180,r=Math.sin(e)*Math.sin(n)+Math.cos(e)*Math.cos(n)*Math.cos(s),o=Math.asin(r),a=Math.atan2(Math.sin(s),Math.cos(s)*Math.sin(e)-Math.tan(n)*Math.cos(e)),l=o*180/Math.PI,c=1;for(;c<Bo.length-1&&Bo[c][0]<l;)c++;let h=Bo[c-1],u=Bo[c],p=Math.min(1,Math.max(0,(l-h[0])/(u[0]-h[0])));this.u.zen.value.lerpColors(h[1],u[1],p),this.u.hor.value.lerpColors(h[2],u[2],p),this.u.sunC.value.lerpColors(h[3],u[3],p);let x=this.sivo,d=(f,v)=>{let y=(f.r*.3+f.g*.59+f.b*.11)*v;f.r+=(y*.95-f.r)*x,f.g+=(y*.99-f.g)*x,f.b+=(y*1.06-f.b)*x};d(this.u.hor.value,.78),d(this.u.zen.value,1.55),this.u.sivo.value=x,this.u.cloud.value=this.obl;let g=Math.max(0,1-this.vis/5e3);this.u.zen.value.lerp(this.u.hor.value,g),this.scene.fog.density=Math.max(5e-5,1.73/this.vis);let m=l<-4?.7:Math.max(o,.035);this.dir.set(-Math.sin(a)*Math.cos(m),Math.sin(m),Math.cos(a)*Math.cos(m)).normalize(),this.u.sun.value.copy(this.dir),this.night=this.u.night.value=Math.min(1,Math.max(0,(2-l)/8)),this.sun.color.copy(this.u.sunC.value),this.sun.intensity=(h[4]+(u[4]-h[4])*p)*(1-.92*x),this.sun.castShadow=this.tiene&&x<.8,this.hemi.color.lerpColors(this.u.zen.value,this.u.hor.value,.6).lerp(this._n||(this._n=new Ft(4279142)),this.night*.55),this.hemi.intensity=(h[5]+(u[5]-h[5])*p)*1.25*(1+.8*x+Math.max(0,1-Math.abs(l-13)/20)*.75+this.night*(1.5+this.biela*1.4)),this.hemi.groundColor.setHex(5925429).lerp(this._w||(this._w=new Ft(11187396)),this.biela),this.scene.fog.color.copy(this.u.hor.value).lerp(this.u.zen.value,.22),this.envGround.material.color.setHex(4872746).lerp(this._w,this.biela*.8).multiplyScalar(.12+.88*(1-this.night)),this.env&&this.env.dispose(),this.env=this.pmrem.fromScene(this.envScene,0,.1,100),this.scene.environment=this.env.texture,this.scene.environmentIntensity=.45}update(t,e){this.u.t.value+=e;let n=this.half*2/this.sun.shadow.mapSize.x*8,s=t.getWorldDirection(this._f||(this._f=new Y)).setY(0).normalize(),r=Math.round((t.position.x+s.x*this.half*.7)/n)*n,o=Math.round((t.position.z+s.z*this.half*.7)/n)*n;this.sun.target.position.set(r,Math.round(t.position.y-2),o),this.sun.position.copy(this.dir).multiplyScalar(350).add(this.sun.target.position)}};var Kn={dom:"Dom",stanica:"Stani\u010Dn\xE1 budova",stoziar:"Trak\u010Dn\xFD sto\u017Eiar",znacka:"Zna\u010Dka pri trati",lampa:"Pouli\u010Dn\xE1 lampa",strom:"Strom",lavicka:"Lavi\u010Dka",lampast:"Lampa na n\xE1stupi\u0161ti",tabula:"Tabu\u013Ea s n\xE1zvom stanice",pristresok:"Pr\xEDstre\u0161ok",strecha:"Strecha n\xE1stupi\u0161\u0165a",zastavka:"Autobusov\xE1 zast\xE1vka",stlp:"Elektrick\xFD st\u013Ap",kontajner:"Kontajnery",most:"\u017Delezni\u010Dn\xFD most",cmost:"Cestn\xFD most",tunel:"Tunel",zarazadlo:"Zar\xE1\u017Eadlo",auto:"Zaparkovan\xE9 auto",balik:"Bal\xEDk slamy",nastupiste:"N\xE1stupi\u0161te",navestidlo:"N\xE1vestidlo",priecestie:"Priecestie",kolaj:"Ko\u013Eaj"},zu=["lavicka","lampast","tabula","pristresok","strecha"],Fu=["zastavka","stlp","kontajner"],Ac=["dom","stanica","stoziar","znacka","lampa","strom",...zu,...Fu],xn={kolaje:1,trakcia:2,navestidla:3,stanice:4,domy:5,stromy:6,upravy:7},Ws=5e3,Vo=20,Rc=i=>Math.floor(i[0]/1e7*Vo)+"_"+Math.floor(i[1]/1e7*Vo),Er=class{constructor(t,e,n){this.net=t,this.zoz=e||{},this.url=n||"",this.stv=new Map,this.nastav([])}nastav(t){this.U=new Map,this.g=new Map;for(let e of t)this.pridaj(e)}bunky(t){let e=Math.max(2,t.r||0),n=e/72e3*1e7,s=e/111e3*1e7,r=[];for(let o=Math.floor((t.p[0]-n)/Ws);o<=Math.floor((t.p[0]+n)/Ws);o++)for(let a=Math.floor((t.p[1]-s)/Ws);a<=Math.floor((t.p[1]+s)/Ws);a++)r.push(o+","+a);return r}pridaj(t){this.odober(t.k),this.U.set(t.k,t);for(let e of this.bunky(t))this.g.has(e)||this.g.set(e,[]),this.g.get(e).push(t)}odober(t){let e=this.U.get(t);if(!e)return null;this.U.delete(t);for(let n of this.bunky(e)){let s=(this.g.get(n)||[]).filter(r=>r.k!==t);s.length?this.g.set(n,s):this.g.delete(n)}return e}gps(t,e){let n=this.net.raw;return[Math.round((n.lon+t/n.kx)*1e7),Math.round((n.lat-e/n.ky)*1e7)]}naj(t,e,n){if(!this.g.size)return null;let[s,r]=this.gps(e,n),o=this.g.get(Math.floor(s/Ws)+","+Math.floor(r/Ws));if(!o)return null;let a=this.net.raw;for(let l of o)if(l.t==="skry"&&l.d===t&&Math.hypot((l.p[0]-s)/1e7*a.kx,(l.p[1]-r)/1e7*a.ky)<=(l.r||1.6))return l;return null}skr(t,e,n){return!!this.naj(t,e,n)}load(t,e,n,s){let r=[];for(let o in this.zoz){if(this.stv.has(o))continue;let[a,l]=o.split("_").map(Number),c=this.net.X((a+.5)/Vo*1e7),h=this.net.Z((l+.5)/Vo*1e7);Math.max(Math.abs(c-t),Math.abs(h-e))>n+3e3||(this.stv.set(o,1),r.push(fetch(this.url+o+"?v="+this.zoz[o]).then(u=>{if(!u.ok)throw new Error(u.status);return u.json()}).then(u=>{for(let p of u)this.pridaj(p);s&&s(u)}).catch(()=>{setTimeout(()=>this.stv.delete(o),8e3)})))}return Promise.all(r)}};function Cc(i,t,e,n=1e9,s=0,r=0){for(let o of e){let a=i.net.X(o.p[0]),l=i.net.Z(o.p[1]);Math.hypot(a-s,l-r)<n&&Lx(i,t,a,l,(o.r||1)+(zu.includes(o.d)?30:6))}t.okolie&&e.some(o=>Fu.includes(o.d))&&t.okolie.obnov()}function Lx(i,t,e,n,s=2){for(let o=Math.floor((e-s)/200);o<=Math.floor((e+s)/200);o++)for(let a=Math.floor((n-s)/200);a<=Math.floor((n+s)/200);a++){let l=o+","+a,c=i.loaded.get(l);c&&(i.dispose(c),i.loaded.delete(l));let h=t.ch.get(l);h&&(t.drop(h),t.ch.delete(l))}t.trees.last=null}var zi=new Ft,Pe=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r){if(!r){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];r=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];let l=Math.hypot(...r)||1;r=[r[0]/l,r[1]/l,r[2]/l]}zi.set(s);for(let o of[t,e,n])this.p.push(o[0],o[1],o[2]),this.n.push(r[0],r[1],r[2]),this.c.push(zi.r,zi.g,zi.b)}quad(t,e,n,s,r){this.tri(t,e,n,r),this.tri(t,n,s,r)}geo(t,e,n){let s=t.index?t.toNonIndexed():t;n&&(s=(s===t?t.clone():s).applyMatrix4(n));let r=s.attributes.position,o=s.attributes.normal;zi.set(e);for(let a=0;a<r.count;a++)this.p.push(r.getX(a),r.getY(a),r.getZ(a)),this.n.push(o.getX(a),o.getY(a),o.getZ(a)),this.c.push(zi.r,zi.g,zi.b);return this}box(t,e,n,s,r,o,a,l=0,c=0){return this.geo(new $n(s,r,o),a,new oe().makeRotationFromEuler(new We(c,l,0,"YXZ")).setPosition(t,e,n))}rod(t,e,n,s,r=6){let o=new Y(...t),a=new Y(...e),l=a.clone().sub(o),c=l.length();return this.geo(new jn(n,n,c,r),s,new oe().compose(o.add(a).multiplyScalar(.5),new Ge().setFromUnitVectors(new Y(0,1,0),l.normalize()),new Y(1,1,1)))}get empty(){return!this.p.length}build(){let t=new re;return t.setAttribute("position",new It(this.p,3)),t.setAttribute("normal",new It(this.n,3)),t.setAttribute("color",new It(this.c,3)),t}};var Ic=(i,t=64,e=64)=>{let n=document.createElement("canvas");n.width=t,n.height=e,i(n.getContext("2d"),t,e);let s=new qe(n);return s.colorSpace=_e,s},wr=Ic(i=>{let t=i.createRadialGradient(32,32,1,32,32,31);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.14)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),ku=Ic((i,t,e)=>{for(let n=0;n<e;n++){let s=1-n/e,r=(.16+.34*s)*t,o=i.createLinearGradient(t/2-r,0,t/2+r,0),a=Math.pow(1-s,1.4)*.8;o.addColorStop(0,"rgba(255,240,210,0)"),o.addColorStop(.5,`rgba(255,240,210,${a})`),o.addColorStop(1,"rgba(255,240,210,0)"),i.fillStyle=o,i.fillRect(0,n,t,1)}},64,128),Dx=Ic((i,t,e)=>{for(let n=0;n<9;n++){let s=(n+.5)*t/9;for(let r=0;r<e;r++){let o=r/e;i.fillStyle=`rgba(255,214,150,${.75*(1-o)**1.6})`,i.fillRect(s-t/26*(1+o*.7),r,t/13*(1+o*.7),1)}}},256,64),Fi=i=>({transparent:!0,depthWrite:!1,blending:po,fog:!1,...i}),Vv=new vr(Fi({map:wr,color:16773327})),Gv=new vr(Fi({map:wr,color:16722456})),Wv=new Xe(Fi({map:ku,side:Ue})),Xv=new Xe(Fi({map:Dx,side:Ue,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),qv=(()=>{let i=[],t=[],e=[];for(let s of[-1,1]){let r=i.length/3;i.push(s*1.5,-.12,-11,s*1.5,-.12,11,s*5.6,-.5,11,s*5.6,-.5,-11),t.push(0,1,1,1,1,0,0,0),e.push(r,r+1,r+2,r,r+2,r+3)}let n=new re;return n.setAttribute("position",new It(i,3)),n.setAttribute("uv",new It(t,2)),n.setIndex(e),n})();var Yv=new Y;function Ou(i,t){let e=new Rn(4.6,17).rotateX(-Math.PI/2).translate(0,.09,-8.8),n=new Cn(e,new Xe(Fi({map:ku,opacity:.5,side:Ue,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),t);n.count=0,n.frustumCulled=!1,n.renderOrder=2;let s=new re,r=new Float32Array(t*12),o=new Float32Array(t*12);s.setAttribute("position",new Ne(r,3)),s.setAttribute("color",new Ne(o,3)),s.setDrawRange(0,0);let a=new Bs({map:wr,size:1.7,vertexColors:!0,...Fi({})});a.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,4.0);
#include <logdepthbuf_vertex>`)};let l=new yr(s,a);l.frustumCulled=!1,i.add(n,l);let c=0,h=0;return{zac(u,p){c=h=0;for(let x of[n,l])x.position.set(u,0,p)},auto(u,p,x,d,g,m,f,v,y){if(c>=t)return;n.setMatrixAt(c++,u);let _=(v*g+y*m)/(Math.hypot(v,y)||1),A=_>0,M=A?1:-1,E=Math.min(1,Math.abs(_)*1.6);for(let w of[-.66,.66])r.set([p+g*f*M-m*w,x+(A?.66:.8),d+m*f*M+g*w],h*3),o.set(A?[E,E*.92,E*.74]:[E*.75,E*.08,E*.04],h*3),h++},hotovo(){n.count=c,n.instanceMatrix.needsUpdate=!0,s.setDrawRange(0,h),s.attributes.position.needsUpdate=s.attributes.color.needsUpdate=!0}}}var Go=new Bs({map:wr,color:16763267,size:6,...Fi({})});Go.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,7.0);
#include <logdepthbuf_vertex>`)};var Pc=new Xe(Fi({map:wr,color:16758629,opacity:.42,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));function Wo(i){let t=new cn,e=new Float32Array(i.length*3),n=[],s=[],r=[],o=9;i.forEach(([h,u,p,x],d)=>{e.set([h,u,p],d*3);let g=n.length/3;Array.isArray(x[0])?n.push(...x[0],...x[1],...x[2],...x[3]):n.push(h-o,x[0]+.14,p-o,h+o,x[1]+.14,p-o,h+o,x[2]+.14,p+o,h-o,x[3]+.14,p+o),s.push(0,0,1,0,1,1,0,1),r.push(g,g+2,g+1,g,g+3,g+2)});let a=new re;a.setAttribute("position",new Ne(e,3));let l=new re;l.setAttribute("position",new It(n,3)),l.setAttribute("uv",new It(s,2)),l.setIndex(r);let c=new se(l,Pc);return c.renderOrder=1,t.add(new yr(a,Go),c),t}function Bu(i){let t=i>.35;Go.visible=Pc.visible=t,Go.opacity=Math.min(1,i*1.1),Pc.opacity=i*.95}var Hu=i=>i<4.5?.05:i<7.5?.05+(i-4.5)/3*.35:i<15?.16:i<18?.16+(i-15)/3*.44:i<21.5?.6:.6-(i-21.5)/2.5*.52;function Hn(i,t){this.x=i,this.y=t}Hn.prototype={clone(){return new Hn(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Hn};Hn.convert=function(i){if(i instanceof Hn)return i;if(Array.isArray(i))return new Hn(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new Hn(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var Xo=class{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=s[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],s,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),s&&n.push(s),s=[new Hn(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),s&&s.push(new Hn(a,l));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,s=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){let u=t.readVarint();if(n=u&7,s=u>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let s=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(p){return[(p.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(p.y+o)*2/s)*Math.PI))-90]}function c(p){return p.map(l)}let h;if(this.type===1){let p=[];for(let d of a)p.push(d[0]);let x=c(p);h=p.length===1?{type:"Point",coordinates:x[0]}:{type:"MultiPoint",coordinates:x}}else if(this.type===2){let p=a.map(c);h=p.length===1?{type:"LineString",coordinates:p[0]}:{type:"MultiLineString",coordinates:p}}else if(this.type===3){let p=Ux(a),x=[];for(let d of p)x.push(d.map(c));h=x.length===1?{type:"Polygon",coordinates:x[0]}:{type:"MultiPolygon",coordinates:x}}else throw new Error("unknown feature type");let u={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(u.id=this.id),u}};Xo.types=["Unknown","Point","LineString","Polygon"];function Ux(i){let t=i.length;if(t<=1)return[i];let e=[],n,s;for(let r=0;r<t;r++){let o=Nx(i[r]);o!==0&&(s===void 0&&(s=o<0),s===o<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function Nx(i){let t=0;for(let e=0,n=i.length,s=n-1,r,o;e<n;s=e++)r=i[e],o=i[s],t+=(o.x-r.x)*(r.y+o.y);return t}var Lc=class{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){let n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push(zx(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new Xo(this._pbf,e,this.extent,this._keys,this._values)}};function zx(i){let t=null,e=i.readVarint()+i.pos;for(;i.pos<e;){let n=i.readVarint();t=n===10?i.readString():n===21?i.readFloat():n===25?i.readDouble():n===32?i.readVarint64():n===40?i.readVarint():n===48?i.readSVarint():n===56?i.readBoolean():(i.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}var qo=class{constructor(t,e=t.length){let n=Object.create(null);for(;t.pos<e;){let s=t.readVarint();if(s===26){let r=new Lc(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(s)}this.layers=n}};var Vu=23283064365386963e-26,Fx=12,Gu=typeof TextDecoder>"u"?null:new TextDecoder("utf-8"),Dc=0,Yo=1,Tr=2,Zo=5,Ar=class{constructor(t=new Uint8Array(16)){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer),this.pos=0,this.type=0,this.length=this.buf.length}readFields(t,e,n=this.length){for(;this.pos<n;){let s=this.readVarint(),r=s>>3,o=this.pos;this.type=s&7,t(r,e,this),this.pos===o&&this.skip(s)}return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,n,s;return s=e[this.pos++],n=s&127,s<128||(s=e[this.pos++],n|=(s&127)<<7,s<128)||(s=e[this.pos++],n|=(s&127)<<14,s<128)||(s=e[this.pos++],n|=(s&127)<<21,s<128)?n:(s=e[this.pos],n|=(s&15)<<28,kx(n,t,this))}readVarint64(){return this.readVarint(!0)}readSVarint(){let t=this.readVarint();return t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=Fx&&Gu?Gu.decode(this.buf.subarray(e,t)):Jx(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let n=this.readPackedEnd();for(;this.pos<n;)t.push(this.readVarint(e));return t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===Tr?this.readVarint()+this.pos:this.pos+1}skip(t){let e=t&7;if(e===Dc)for(;this.buf[this.pos++]>127;);else if(e===Tr)this.pos=this.readVarint()+this.pos;else if(e===Zo)this.pos+=4;else if(e===Yo)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}writeTag(t,e){this.writeVarint(t<<3|e)}realloc(t){let e=this.length||16;for(;e<this.pos+t;)e*=2;if(e!==this.length){let n=new Uint8Array(e);n.set(this.buf),this.buf=n,this.dataView=new DataView(n.buffer),this.length=e}}finish(){return this.length=this.pos,this.pos=0,this.buf.subarray(0,this.length)}writeFixed32(t){this.realloc(4),this.dataView.setInt32(this.pos,t,!0),this.pos+=4}writeSFixed32(t){this.realloc(4),this.dataView.setInt32(this.pos,t,!0),this.pos+=4}writeFixed64(t){this.realloc(8),this.dataView.setInt32(this.pos,t&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(t*Vu),!0),this.pos+=8}writeSFixed64(t){this.realloc(8),this.dataView.setInt32(this.pos,t&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(t*Vu),!0),this.pos+=8}writeVarint(t){if(t=+t||0,t>268435455||t<0){Ox(t,this);return}this.realloc(4),this.buf[this.pos++]=t&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=(t>>>=7)&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=(t>>>=7)&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=t>>>7&127)))}writeSVarint(t){this.writeVarint(t<0?-t*2-1:t*2)}writeBoolean(t){this.writeVarint(+t)}writeString(t){t=String(t),this.realloc(t.length*4),this.pos++;let e=this.pos;this.pos=Kx(this.buf,t,this.pos);let n=this.pos-e;n>=128&&Wu(e,n,this),this.pos=e-1,this.writeVarint(n),this.pos+=n}writeFloat(t){this.realloc(4),this.dataView.setFloat32(this.pos,t,!0),this.pos+=4}writeDouble(t){this.realloc(8),this.dataView.setFloat64(this.pos,t,!0),this.pos+=8}writeBytes(t){let e=t.length;this.writeVarint(e),this.realloc(e);for(let n=0;n<e;n++)this.buf[this.pos++]=t[n]}writeRawMessage(t,e){this.pos++;let n=this.pos;t(e,this);let s=this.pos-n;s>=128&&Wu(n,s,this),this.pos=n-1,this.writeVarint(s),this.pos+=s}writeMessage(t,e,n){this.writeTag(t,Tr),this.writeRawMessage(e,n)}writePackedVarint(t,e){e.length&&this.writeMessage(t,Vx,e)}writePackedSVarint(t,e){e.length&&this.writeMessage(t,Gx,e)}writePackedBoolean(t,e){e.length&&this.writeMessage(t,qx,e)}writePackedFloat(t,e){e.length&&this.writeMessage(t,Wx,e)}writePackedDouble(t,e){e.length&&this.writeMessage(t,Xx,e)}writePackedFixed32(t,e){e.length&&this.writeMessage(t,Yx,e)}writePackedSFixed32(t,e){e.length&&this.writeMessage(t,Zx,e)}writePackedFixed64(t,e){e.length&&this.writeMessage(t,$x,e)}writePackedSFixed64(t,e){e.length&&this.writeMessage(t,jx,e)}writeBytesField(t,e){this.writeTag(t,Tr),this.writeBytes(e)}writeFixed32Field(t,e){this.writeTag(t,Zo),this.writeFixed32(e)}writeSFixed32Field(t,e){this.writeTag(t,Zo),this.writeSFixed32(e)}writeFixed64Field(t,e){this.writeTag(t,Yo),this.writeFixed64(e)}writeSFixed64Field(t,e){this.writeTag(t,Yo),this.writeSFixed64(e)}writeVarintField(t,e){this.writeTag(t,Dc),this.writeVarint(e)}writeSVarintField(t,e){this.writeTag(t,Dc),this.writeSVarint(e)}writeStringField(t,e){this.writeTag(t,Tr),this.writeString(e)}writeFloatField(t,e){this.writeTag(t,Zo),this.writeFloat(e)}writeDoubleField(t,e){this.writeTag(t,Yo),this.writeDouble(e)}writeBooleanField(t,e){this.writeVarintField(t,+e)}};function kx(i,t,e){let n=e.buf,s,r;if(r=n[e.pos++],s=(r&112)>>4,r<128||(r=n[e.pos++],s|=(r&127)<<3,r<128)||(r=n[e.pos++],s|=(r&127)<<10,r<128)||(r=n[e.pos++],s|=(r&127)<<17,r<128)||(r=n[e.pos++],s|=(r&127)<<24,r<128)||(r=n[e.pos++],s|=(r&1)<<31,r<128))return Xs(i,s,t);throw new Error("Expected varint not more than 10 bytes")}function Xs(i,t,e){return e?t*4294967296+(i>>>0):(t>>>0)*4294967296+(i>>>0)}function Ox(i,t){let e,n;if(i>=0?(e=i%4294967296|0,n=i/4294967296|0):(e=~(-i%4294967296),n=~(-i/4294967296),e^4294967295?e=e+1|0:(e=0,n=n+1|0)),i>=18446744073709552e3||i<-18446744073709552e3)throw new Error("Given varint doesn't fit into 10 bytes");t.realloc(10),Bx(e,n,t),Hx(n,t)}function Bx(i,t,e){e.buf[e.pos++]=i&127|128,i>>>=7,e.buf[e.pos++]=i&127|128,i>>>=7,e.buf[e.pos++]=i&127|128,i>>>=7,e.buf[e.pos++]=i&127|128,i>>>=7,e.buf[e.pos]=i&127}function Hx(i,t){let e=(i&7)<<4;t.buf[t.pos++]|=e|((i>>>=3)?128:0),i&&(t.buf[t.pos++]=i&127|((i>>>=7)?128:0),i&&(t.buf[t.pos++]=i&127|((i>>>=7)?128:0),i&&(t.buf[t.pos++]=i&127|((i>>>=7)?128:0),i&&(t.buf[t.pos++]=i&127|((i>>>=7)?128:0),i&&(t.buf[t.pos++]=i&127)))))}function Wu(i,t,e){let n=t<=16383?1:t<=2097151?2:t<=268435455?3:Math.floor(Math.log(t)/(Math.LN2*7));e.realloc(n);for(let s=e.pos-1;s>=i;s--)e.buf[s+n]=e.buf[s]}function Vx(i,t){for(let e=0;e<i.length;e++)t.writeVarint(i[e])}function Gx(i,t){for(let e=0;e<i.length;e++)t.writeSVarint(i[e])}function Wx(i,t){for(let e=0;e<i.length;e++)t.writeFloat(i[e])}function Xx(i,t){for(let e=0;e<i.length;e++)t.writeDouble(i[e])}function qx(i,t){for(let e=0;e<i.length;e++)t.writeBoolean(i[e])}function Yx(i,t){for(let e=0;e<i.length;e++)t.writeFixed32(i[e])}function Zx(i,t){for(let e=0;e<i.length;e++)t.writeSFixed32(i[e])}function $x(i,t){for(let e=0;e<i.length;e++)t.writeFixed64(i[e])}function jx(i,t){for(let e=0;e<i.length;e++)t.writeSFixed64(i[e])}function Jx(i,t,e){let n="",s=t;for(;s<e;){let r=i[s],o=null,a=r>239?4:r>223?3:r>191?2:1;if(s+a>e)break;let l,c,h;a===1?r<128&&(o=r):a===2?(l=i[s+1],(l&192)===128&&(o=(r&31)<<6|l&63,o<=127&&(o=null))):a===3?(l=i[s+1],c=i[s+2],(l&192)===128&&(c&192)===128&&(o=(r&15)<<12|(l&63)<<6|c&63,(o<=2047||o>=55296&&o<=57343)&&(o=null))):a===4&&(l=i[s+1],c=i[s+2],h=i[s+3],(l&192)===128&&(c&192)===128&&(h&192)===128&&(o=(r&15)<<18|(l&63)<<12|(c&63)<<6|h&63,(o<=65535||o>=1114112)&&(o=null))),o===null?(o=65533,a=1):o>65535&&(o-=65536,n+=String.fromCharCode(o>>>10&1023|55296),o=56320|o&1023),n+=String.fromCharCode(o),s+=a}return n}function Kx(i,t,e){for(let n=0,s,r;n<t.length;n++){if(s=t.charCodeAt(n),s>55295&&s<57344)if(r)if(s<56320){i[e++]=239,i[e++]=191,i[e++]=189,r=s;continue}else s=r-55296<<10|s-56320|65536,r=null;else{s>56319||n+1===t.length?(i[e++]=239,i[e++]=191,i[e++]=189):r=s;continue}else r&&(i[e++]=239,i[e++]=191,i[e++]=189,r=null);s<128?i[e++]=s:(s<2048?i[e++]=s>>6|192:(s<65536?i[e++]=s>>12|224:(i[e++]=s>>18|240,i[e++]=s>>12&63|128),i[e++]=s>>6&63|128),i[e++]=s&63|128)}return e}var Qx="https://tiles.openfreemap.org/planet",tv="https://tiles.mapterhorn.com",ev={landcover:1,landuse:1,water:1,waterway:1,transportation:1,building:1,poi:1},$o=class{constructor(t){this.lat0=t.lat,this.lon0=t.lon,this.kx=t.kx,this.ky=t.ky,this.h0=t.h0,this.v=new Map,this.d=new Map,this.bytes=0,this.fail=0,this.tpl=fetch(Qx).then(e=>e.json()).then(e=>e.tiles[0]).catch(()=>null)}tx(t,e){return(this.lon0+t/this.kx+180)/360*2**e}ty(t,e){let n=(this.lat0-t/this.ky)*Math.PI/180;return(1-Math.asinh(Math.tan(n))/Math.PI)/2*2**e}mx(t,e){return(t/2**e*360-180-this.lon0)*this.kx}mz(t,e){return-(Math.atan(Math.sinh(Math.PI*(1-2*t/2**e)))*180/Math.PI-this.lat0)*this.ky}get(t,e,n,s,r){let o=n+"/"+s+"/"+r,a=t.get(o);if(!a){a={ok:0,x:s,y:r,z:n,at:performance.now()},t.set(o,a);let l=c=>this[e](n,s,r).then(h=>{a.data=h,a.ok=1}).catch(h=>{if(c<2&&!/404/.test(h.message))return new Promise(u=>setTimeout(u,1500*(c+1))).then(()=>l(c+1));a.ok=-1,this.fail++});a.p=l(0)}return a}vec(t,e,n){return this.get(this.v,"loadVec",t,e,n)}dem(t,e,n){return this.get(this.d,"loadDem",t,e,n)}async loadDem(t,e,n){let s=await fetch(`${tv}/${t}/${e}/${n}.webp`);if(!s.ok&&t===14){let p=this.dem(12,e>>2,n>>2);if(await p.p,p.ok!==1)throw new Error("404");let x=p.data.h,d=(e&3)*128,g=(n&3)*128;return{up:1,at:(m,f)=>{let v=Math.min(510.99,d+m/4),y=Math.min(510.99,g+f/4),_=Math.floor(v),A=Math.floor(y),M=v-_,E=y-A,w=A*512+_;return(x[w]*(1-M)+x[w+1]*M)*(1-E)+(x[w+512]*(1-M)+x[w+513]*M)*E}}}if(!s.ok)throw new Error("HTTP "+s.status);let r=await s.blob();this.bytes+=r.size;let o=await createImageBitmap(r,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),a=o.width,l=document.createElement("canvas");l.width=l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(o,0,0),o.close();let h=c.getImageData(0,0,a,a).data,u=new Float32Array(a*a);for(let p=0;p<u.length;p++)u[p]=h[p*4]*256+h[p*4+1]+h[p*4+2]/256-32768-this.h0;if(t===14)for(let p=0;p<2;p++){let x=new Float32Array(a),d=p?a:1,g=p?1:a;for(let m=0;m<a;m++){for(let f=0;f<a;f++)x[f]=u[m*g+f*d];for(let f=0;f<a;f++){let v=y=>x[y<0?0:y>=a?a-1:y];u[m*g+f*d]=(v(f-3)+v(f-2)*2+v(f-1)*3+x[f]*4+v(f+1)*3+v(f+2)*2+v(f+3))/16}}}return{n:a,h:u}}async loadVec(t,e,n){let s=await this.tpl;if(!s)throw new Error("404 mapa");let r=await fetch(s.replace("{z}",t).replace("{x}",e).replace("{y}",n));if(!r.ok)throw new Error("HTTP "+r.status);let o=await r.arrayBuffer();this.bytes+=o.byteLength;let a=new qo(new Ar(o)),l={};for(let c of Object.keys(a.layers)){if(!ev[c])continue;let h=a.layers[c],u=l[c]=[],p=h.extent;for(let x=0;x<h.length;x++){let d=h.feature(x),g=d.properties;if(!(c==="poi"&&g.class!=="place_of_worship"))for(let m of nv(d.loadGeometry(),d.type)){let f=1e9,v=-1e9,y=1e9,_=-1e9,A=m.map(M=>{let E=new Float32Array(M.length*2);return M.forEach((w,S)=>{let b=this.mx(e+w.x/p,t),R=this.mz(n+w.y/p,t);E[2*S]=b,E[2*S+1]=R,b<f&&(f=b),b>v&&(v=b),R<y&&(y=R),R>_&&(_=R)}),E});u.push({t:d.type,c:g.class||"",s:g.subclass||"",b:g.brunnel||"",h:g.render_height||0,r:A,x0:f,x1:v,z0:y,z1:_})}}await new Promise(x=>setTimeout(x))}return l}prune(t,e,n){for(let s of[this.v,this.d])for(let[r,o]of s)o.z===14&&o.ok&&Math.max(Math.abs(o.x+.5-this.tx(t,14)),Math.abs(o.y+.5-this.ty(e,14)))>n&&s.delete(r)}};function nv(i,t){if(t!==3)return i.map(n=>[n]);let e=[];for(let n of i){let s=0;for(let r=0;r<n.length-1;r++)s+=n[r].x*n[r+1].y-n[r+1].x*n[r].y;s>0||!e.length?e.push([n]):e[e.length-1].push(n)}return e}function gi(i){if(i.path)return i.path;let t=i.path=new Path2D;for(let e of i.r){t.moveTo(e[0],e[1]);for(let n=2;n<e.length;n+=2)t.lineTo(e[n],e[n+1]);i.t===3&&t.closePath()}return t}var Nc={leto:[["#b39a50",1.9,"#bfa353"],["#c0a75c",2,"#c9ad5c"],["#4f6a2b",2.7,"#557a2a",.75],["#a8a057",1.6,"#b0a558"],["#5a7a30",1.1,"#5f8a2e"],["#b49c62",.42,"#bfa566",.25,"balik"],["#a8922c",1.6,"#d6ae1e",.75],["#54682f",.9,"#4f7a2c",.75],["#7a6146",0]],jar:[["#4f8430",.9,"#4f9a2c",.25],["#5c9038",.75,"#5fa534",.25],["#765d43",0],["#c6b01f",1.8,"#e0c61c",.5],["#806749",0],["#568a32",.9,"#58963a"],["#7a6245",.4,"#5fa03a",.75],["#649540",.7,"#68a83c",.25],["#6b5540",0]],jesen:[["#a58f5b",.42,"#b59a5c",.25,"balik"],["#654f39",0],["#5a4634",0],["#94793f",2.5,"#a5864a",.75],["#6a6b3a",.32,"#5f9036",.25],["#5f7a38",.4,"#5a9434",.25],["#64783a",.8,"#6d8238"],["#705840",0],["#ab9560",.4,"#b89e62",.25]],zima:[["#58452f",0],["#64503a",0],["#5a6a38",.34,"#4f7a30",.25],["#4f6434",.36,"#4a7430",.25],["#948055",.4,"#a88f58",.25],["#87734a",.36,"#9c8450",.25],["#6f6a42",.45,"#7c7444"],["#523f2d",0],["#7d6845",.4,"#8f7748",.75]]},ki=Nc.leto,qu=()=>"juh",Yu=i=>{qu=i},iv=[0,1,4,-1,4,5,-1,7,-1,8,-1,0,5,-1],sv=[0,1,2,3,2,5,6,7,8,2,6,0],Zu=i=>{ki=Nc[i]||Nc.leto},Uc={residential:"#6d7b40",industrial:"#85827a",commercial:"#8a877e",retail:"#8a877e",quarry:"#a39a88",cemetery:"#62774a",school:"#788347",hospital:"#788347",kindergarten:"#788347",pitch:"#4c8a37",stadium:"#4c8a37",playground:"#8a8a55",railway:"#7d7566",bus_station:"#6a6a6a",dam:"#8e8c84",track:"#a5613f",military:"#6b7a45",parking:"#5a5b5d",parking_strk:"#918a7c"},we={motorway:11,trunk:9,primary:8,secondary:7,tertiary:6.5,minor:5.4,service:4,track:2.8,path:1.6,chodnik:1.9},Xu={motorway:"#5a5b5e",trunk:"#5c5d60",primary:"#5e5f61",secondary:"#626263",tertiary:"#666665",minor:"#6d6c69",service:"#787570",track:"#84745a",path:"#93876e",chodnik:"#8d8b86"};function $u(i,t,e,n,s,r,o,a,l){let c=e/r,h=m=>{m.setTransform(1,0,0,1,0,0),m.globalAlpha=1};h(i),h(t),i.fillStyle="#5d7a2f",i.fillRect(0,0,e,e),t.fillStyle="#ff0000",t.fillRect(0,0,e,e),i.setTransform(c,0,0,c,-n*c,-s*c),t.setTransform(c,0,0,c,-n*c,-s*c),i.lineCap=t.lineCap="round",i.lineJoin=t.lineJoin="round";let u=(m,f)=>{for(let v of o)for(let y of v[m]||[])y.x1>n-8&&y.x0<n+r+8&&y.z1>s-8&&y.z0<s+r+8&&f(y)},p=(m,f,v)=>{let y=gi(m);i.fillStyle=f,i.fill(y,"evenodd"),v&&(t.fillStyle=v,t.fill(y,"evenodd"))};u("landuse",m=>{m.t===3&&Uc[m.c]&&p(m,Uc[m.c],m.c==="residential"||m.c==="cemetery"||m.c==="school"?"#d00000":"#000000")});let x=m=>u("landcover",f=>{f.t!==3||(f.c==="wood"?2:f.c==="farmland"?0:1)!==m||(f.c==="wood"?p(f,"#3b4423","#0000ff"):f.c==="farmland"?kc(i,t,f,n,s,r,l):f.c==="rock"||f.c==="sand"?p(f,"#94907f","#000000"):f.c==="wetland"?p(f,"#5b6b35","#c80000"):p(f,"#5d7a2f","#ff0000"))});x(0),x(1),x(2),u("landuse",m=>{m.t===3&&(m.c==="pitch"||m.c==="quarry"||m.c==="parking"||m.c==="parking_strk")&&p(m,Uc[m.c],"#000000")});let d=(m,f,v,y,_)=>{let A=gi(m);_&&i.setLineDash(_),i.strokeStyle=v,i.lineWidth=f,i.stroke(A),i.setLineDash([]),y&&(t.strokeStyle=y,t.lineWidth=f,t.stroke(A))};u("waterway",m=>{if(m.t!==2||m.b==="tunnel")return;let f=m.c==="river"?9:m.c==="canal"?5:m.c==="stream"?2.4:1.4;d(m,f+3,"#56682f","#000000"),d(m,f,"#2f4a4a","#00ff00")}),u("water",m=>{m.t===3&&m.b!=="tunnel"&&p(m,"#2f4a4a","#00ff00")});for(let[m]of a){i.strokeStyle="#7c745f",t.strokeStyle="#000000",i.lineWidth=t.lineWidth=9;for(let f of[i,t])f.beginPath(),f.moveTo(m[0],m[1]),f.lineTo(m[2],m[3]),f.stroke()}let g=[];u("transportation",m=>{m.t===2&&we[m.c]&&!m.b&&g.push(m)}),g.sort((m,f)=>we[m.c]-we[f.c]);for(let m of g){let f=we[m.c];f<2&&!l||d(m,f+(f>3?2:1),f>3?"#80795f":"#6f7440","#000000")}for(let m of g){let f=we[m.c];d(m,f,Xu[m.c],"#000000"),l&&m.c==="track"&&d(m,.7,"#6d7a3a"),l&&f>=6.5&&(d(m,f-.5,"#c9c8c0"),d(m,f-.9,Xu[m.c]),d(m,.16,"#d8d7cf",null,f>9?[6,12]:[3,6]))}u("building",m=>{if(m.t===3){let f=gi(m);i.strokeStyle="#7f7a68",i.lineWidth=1.6,i.stroke(f),i.fillStyle="#6b675c",i.fill(f),t.fillStyle=t.strokeStyle="#000000",t.lineWidth=2.4,t.stroke(f),t.fill(f)}})}function zc(i){if(i.an!==void 0)return i.an;let t=i.r[0],e=0,n=0;for(let s=2;s<t.length;s+=2){let r=t[s]-t[s-2],o=t[s+1]-t[s-1],a=r*r+o*o;a>e&&(e=a,n=Math.atan2(o,r))}return i.an=Math.round(n/.2618)*.2618}function Fc(i,t,e,n){let s=(i.mi=i.mi||qu(i.r[0][0],i.r[0][1]))==="juh"?sv:iv,r=zc(i),o=Math.cos(r),a=Math.sin(r),l=430,c=88,h=[],u=1e9,p=-1e9,x=1e9,d=-1e9;for(let[g,m]of[[t,e],[t+n,e],[t,e+n],[t+n,e+n]]){let f=g*o+m*a,v=-g*a+m*o;u=Math.min(u,f),p=Math.max(p,f),x=Math.min(x,v),d=Math.max(d,v)}for(let g=Math.floor(x/c);g*c<d;g++){let m=Se(g,7)%300;for(let f=Math.floor((u-m)/l);f*l+m<p;f++){let v=Se(f,g);h.push({x:f*l+m,z:g*c,h:v,id:s[v%s.length],L:l,W:c,ca:o,sa:a,u0:u,u1:p,v0:x,v1:d})}}return h}function kc(i,t,e,n,s,r,o){let a=Fc(e,n,s,r),l=gi(e);if(!a.length)return;let{ca:c,sa:h}=a[0];t.fillStyle="#000000",t.fill(l,"evenodd"),i.save(),i.clip(l,"evenodd"),t.save(),t.clip(l,"evenodd"),i.transform(c,h,-h,c,0,0),t.transform(c,h,-h,c,0,0);for(let{x:u,z:p,h:x,id:d,L:g,W:m,u0:f,u1:v,v0:y,v1:_}of a){if(d<0){i.fillStyle="#5d7a2f",i.fillRect(u,p,g+.3,m+.3),t.fillStyle="#ff0000",t.fillRect(u,p,g+.3,m+.3);continue}let A=ki[d],M=Math.max(u,f),E=Math.min(u+g,v),w=Math.max(p,y-2),S=Math.min(p+m,_+2);i.fillStyle=A[0],i.fillRect(u,p,g+.3,m+.3),A[1]&&(t.fillStyle=`rgb(${64+d*8},0,0)`,t.fillRect(u+1,p+1.6,g-2,m-1.6));let b=()=>{i.fillStyle="#5d7a2f",i.fillRect(M,p,E-M,1.6),i.fillRect(u,w,1,S-w),t.fillStyle="#ff0000",t.fillRect(M,p,E-M,1.6),t.fillRect(u,w,1,S-w)};if(E<=M)continue;if(!o){b();continue}for(let L=0;L<16;L++){let I=Se(x%9973+L*31,L*17+5),k=u+I%g,W=p+(I>>>9)%m,X=9+(I>>>16)%26;if(!(k+X*2<M||k-X*2>E)){i.fillStyle=I&1?"rgba(30,22,8,.075)":"rgba(255,240,190,.07)";for(let K of[1,.72,.45])i.beginPath(),i.ellipse(k,W,X*2*K,X*.8*K,0,0,6.3),i.fill()}}let R=A[1]===0||A[3]===.75,F=R?.9:.6,D=u+9,T=u+g-9,P=Math.max(M,D),C=Math.min(E,T);i.fillStyle=A[1]===0?"rgba(24,16,8,.34)":R?"rgba(48,36,16,.36)":"rgba(40,34,14,.15)";for(let L=p+1.6;L<p+m;L+=F)L>w&&L<S&&i.fillRect(P,L,Math.max(0,C-P),F*.45);if(A[1]===0){i.fillStyle="rgba(190,160,120,.13)";for(let L=p+2.05;L<p+m;L+=F)L>w&&L<S&&i.fillRect(P,L,Math.max(0,C-P),F*.3);i.fillStyle="rgba(20,14,8,.18)";for(let L=p+1.6;L<p+m;L+=9)L>w-1&&L<S&&i.fillRect(P,L,Math.max(0,C-P),.7)}i.fillStyle="rgba(36,28,12,.22)";for(let[L,I]of[[u,D],[T,u+g]])for(let k=Math.max(L,M-1);k<Math.min(I,E);k+=F)i.fillRect(k,w,F*.45,S-w);if(A[1]){i.fillStyle="rgba(70,54,28,.5)";for(let L=p+13;L<p+m;L+=24)for(let I of[0,1.9])i.fillRect(P,L+I,Math.max(0,C-P),.5)}b()}i.restore(),t.restore()}var qs={uSn:{value:new Qt(9999,0)},uAlt:{value:0},uRok:{value:new Y(0,0,0)},uMok:{value:0},uKraj:{value:0}},xi=`
uniform vec2 uSn; uniform float uAlt,uMok;
float snehN(float n,float y){ float c=uSn.y*smoothstep(uSn.x-110.0,uSn.x+140.0,y+uAlt+(n-0.5)*170.0), t=mix(0.86,-0.12,c); return smoothstep(t,t+0.2,n)*step(0.01,c); }
float sneh(vec3 w,float ny){ return snehN(mtN(w.xz*0.013)*0.4+mtN(w.xz*0.09)*0.3+mtN(w.xz*0.8)*0.3,w.y)*smoothstep(0.3,0.7,ny); }
const vec3 SNF=vec3(0.76,0.81,0.88);`;function Oi(i,t,e,n){let s=i.onBeforeCompile;return i.customProgramCacheKey=()=>"sneh-"+t,i.onBeforeCompile=(r,o)=>{s&&s.call(i,r,o),Object.assign(r.uniforms,qs),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 sw=vec4(transformed,1.0);
#ifdef USE_INSTANCING
sw=instanceMatrix*sw;
#endif
vSw=(modelMatrix*sw).xyz; vSy=inverseTransformDirection(transformedNormal,viewMatrix).y; }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`+n+xi).replace("#include <alphatest_fragment>",`diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vSw,vSy)*${e.toFixed(2)});
#include <alphatest_fragment>`)},i}var hn=-.6;function vn(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Se=(i,t)=>(Math.imul(i,73856093)^Math.imul(t,19349663))>>>0,yn=`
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
}`;function Ku(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new qe(s);return n&&(r.colorSpace=_e),r.anisotropy=8,r}function Qu(){let i=vn(7),t=Ku(512,512,(e,n)=>{e.fillStyle="#b4b4b4",e.fillRect(0,0,n,n);for(let s=0;s<16e3;s++){let r=i()*n,o=i()*n,a=4+i()*12,l=i()*6.28,c=90+i()*165|0;e.strokeStyle=`rgba(${c},${c},${c*.9|0},.55)`,e.lineWidth=.8+i();for(let h of[0,-n,n])for(let u of[0,-n,n])r+h<-14||r+h>n+14||o+u<-14||o+u>n+14||(e.beginPath(),e.moveTo(r+h,o+u),e.lineTo(r+h+Math.cos(l)*a,o+u+Math.sin(l)*a),e.stroke())}},!1);return t.wrapS=t.wrapT=fi,t}var jo=class{constructor(t,e,n,s){this.scene=t,this.net=e,this.blocked=n,this.land=s,this.T=24,this.tiles=new Map,this.pool=[],this.density=4,this.R=3;let r=[],o=[],a=vn(3);for(let l=0;l<7;l++){let c=a()*6.28,h=a()*.2,u=Math.cos(c)*h,p=Math.sin(c)*h,x=a()*6.28,d=.012+a()*.012,g=.55+a()*.45,m=.1+a()*.16,f=Math.cos(x)*d,v=Math.sin(x)*d,y=-Math.sin(x)*m,_=Math.cos(x)*m,A=[[u-f,0,p-v],[u+f,0,p+v],[u-f*.8+y*.3,.55*g,p-v*.8+_*.3],[u+f*.8+y*.3,.55*g,p+v*.8+_*.3],[u+y,g,p+_]];for(let M of[0,1,2,2,1,3,2,3,4])r.push(...A[M]),o.push(A[M][1])}this.base={pos:new It(r,3),nor:new It(r.map((l,c)=>c%3===1?1:0),3)},this.u={uT:{value:0},uR:{value:60}},this.rok(),Object.assign(this.u,qs),this.mat=new ze({side:Ue}),this.mat.onBeforeCompile=l=>{Object.assign(l.uniforms,this.u),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 inst; attribute float ih; attribute vec3 ic; uniform float uT,uR; varying vec3 vG;`+yn+xi).replace("#include <begin_vertex>",`float ca=cos(inst.z),sa=sin(inst.z); vec3 transformed=vec3(position.x*ca-position.z*sa,position.y,position.x*sa+position.z*ca);
          vec2 wb=(modelMatrix*vec4(inst.x,0.0,inst.y,1.0)).xz; float dd=distance(wb,cameraPosition.xz);
          float sk=sneh(vec3(wb.x,ih,wb.y),1.0), sc=inst.w*(1.0-smoothstep(uR*0.62,uR,dd))*(1.0-0.5*sk)*(ic.x<0.0?1.0-0.35*uRok.x:1.0); transformed*=vec3(1.0,0.34,1.0)*sc;
          float wi=sin(uT*1.7+wb.x*0.35+wb.y*0.21)*0.5+sin(uT*3.9+wb.x*1.3)*0.2; transformed.xz+=vec2(wi,wi*0.6)*position.y*position.y*0.12*sc;
          transformed.xz+=inst.xy; transformed.y+=ih; float fl=mtH(floor(wb*7.0)); vG=ic.x<0.0?meadow(wb)*(0.55+1.15*position.y):ic*(0.5+0.75*position.y); if(uRok.x+uRok.y<0.5&&ic.x<0.0&&position.y>0.72&&fl>0.955&&mtN(wb*0.05)>0.48) vG=fl>0.985?vec3(0.75,0.74,0.7):fl>0.968?vec3(0.72,0.55,0.05):vec3(0.42,0.2,0.5); vG=mix(vG,SNF,sk*0.45);`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.0,1.0,0.0);"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;`).replace("#include <color_fragment>","diffuseColor.rgb=vG;").replace("#include <normal_fragment_begin>",Kt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}rok(){let t=new Ft;this.crops=ki.map(([e,n,s])=>n?[...t.set(s||e).toArray().map(r=>r*1.12),n]:null)}clear(){for(let t of this.tiles.values())this.scene.remove(t),t.geometry.dispose();this.tiles.clear()}set(t,e){this.clear(),this.density=t,this.R=e,this.u.uR.value=e*this.T}build(t,e){let n=this.T,s=vn(Se(t,e)),r=Math.round(n*n*this.density),o=new Float32Array(r*4),a=new Float32Array(r),l=new Float32Array(r*3),c=0,h=0,u=t*n,p=e*n,x=this.net.around(u+n/2,p+n/2,n).filter(_=>Ni.segDist(_,u+n/2,p+n/2)<n*.75+4),d=this.blocked(u+n/2,p+n/2,n),g=this.land.riadky(u+n/2,p+n/2),m=Math.cos(g||0),f=Math.sin(g||0);for(let _=0;_<r;_++){let A=s()*n,M=s()*n,E=s()*6.28,w=.6+s()*.8,S=!0;if(g!==null){let F=this.land.at(u+A,p+M),D=F&&F[1]>=60&&F[1]<140?Math.round((F[1]-64)/8):-1,T=D>=0&&ki[D]&&ki[D][3];if(T){let P=u+A,C=p+M,L=P*m+C*f,I=Math.round((-P*f+C*m)/T)*T+(s()-.5)*T*.22;A=L*m-I*f-u,M=L*f+I*m-p}}for(let F of x)if(Ni.segDist(F,u+A,p+M)<3){S=!1;break}S&&d&&(S=!d(u+A,p+M));let b=S?this.land.at(u+A,p+M):null,R=b&&b[1]>=60&&b[1]<140?this.crops[Math.round((b[1]-64)/8)]:null;if(b&&(b[1]>150||R)){let F=c/4;a[F]=b[0],h=b[0],R?(l[3*F]=R[0],l[3*F+1]=R[1],l[3*F+2]=R[2]):l[3*F]=-1,o[c++]=A,o[c++]=M,o[c++]=E,o[c++]=R?w*R[3]:w}}let v=new os;v.setAttribute("position",this.base.pos),v.setAttribute("normal",this.base.nor),v.setAttribute("inst",new En(o.subarray(0,c),4)),v.setAttribute("ic",new En(l.subarray(0,c/4*3),3)),v.setAttribute("ih",new En(a.subarray(0,c/4),1)),v.instanceCount=c/4,v.boundingSphere=new Tn(new Y(n/2,h,n/2),n*1.1);let y=new se(v,this.mat);return y.position.set(u,-.03,p),y.receiveShadow=!0,y.visible=c>0,y}update(t,e){if(this.u.uT.value+=e,!this.density)return;let n=Math.floor(t.x/this.T),s=Math.floor(t.z/this.T),r=0;if(t.y-this.land.y(t.x,t.z,t.y)>40){for(let o of this.tiles.values())o.visible=!1;return}for(let o=0;o<=this.R&&r<2;o++)for(let a=-o;a<=o&&r<2;a++)for(let l=-o;l<=o&&r<2;l++){if(Math.max(Math.abs(a),Math.abs(l))!==o)continue;let c=n+a+","+(s+l);if(!this.tiles.has(c)&&this.land.at((n+a+.5)*this.T,(s+l+.5)*this.T)){let h=this.build(n+a,s+l);this.tiles.set(c,h),this.scene.add(h),r++}}for(let[o,a]of this.tiles){let[l,c]=o.split(",").map(Number);Math.max(Math.abs(l-n),Math.abs(c-s))>this.R+1&&(this.scene.remove(a),a.geometry.dispose(),this.tiles.delete(o))}}};function Ys(i,t){let e=vn(i==="needle"||i==="mak"?11:23);return Ku(256,256,(n,s)=>{if(n.clearRect(0,0,s,s),i==="needle"||i==="mak"){let r=i==="needle"?[52,84,44]:t==="zima"?null:t==="jesen"?[186,138,38]:t==="jar"?[116,158,62]:[92,128,58],o=(a,l,c,h,u)=>{let p=a+Math.cos(c)*h,x=l+Math.sin(c)*h;if(n.strokeStyle=r?"#4a3a28":"#7a6650",n.lineWidth=(r?2.5:4.5)-u,n.beginPath(),n.moveTo(a,l),n.lineTo(p,x),n.stroke(),r)for(let d=0;d<h/1.6;d++){let g=d/(h/1.6),m=a+(p-a)*g,f=l+(x-l)*g,v=.7+e()*.5;n.strokeStyle=`rgb(${r[0]*v|0},${r[1]*v|0},${r[2]*v|0})`,n.lineWidth=1.8;for(let y of[-1,1]){let _=c+y*(.7+e()*.4),A=9+e()*7;n.beginPath(),n.moveTo(m,f),n.lineTo(m+Math.cos(_)*A,f+Math.sin(_)*A),n.stroke()}}if(u<1)for(let d=1;d<9;d++)for(let g of[-1,1])o(a+(p-a)*d/9,l+(x-l)*d/9,c+g*.85,h*.42*(1.1-d/9),u+1)};o(6,s/2,0,s-24,0)}else if(i==="tuft")for(let r=0;r<34;r++){let o=e()*6.28,a=Math.sqrt(e())*s*.3,l=s/2+Math.cos(o)*a,c=s/2+Math.sin(o)*a,h=.62+e()*.55;for(let u=0;u<46;u++){let p=e()*6.28,x=s*(.09+e()*.09);n.strokeStyle=`rgb(${66*h*(.85+e()*.3)|0},${100*h|0},${52*h|0})`,n.lineWidth=2,n.beginPath(),n.moveTo(l,c),n.lineTo(l+Math.cos(p)*x,c+Math.sin(p)*x),n.stroke()}}else if(t==="zima"){let r=(o,a,l,c,h)=>{let u=o+Math.cos(l)*c,p=a+Math.sin(l)*c,x=.8+e()*.4;if(n.strokeStyle=`rgb(${122*x|0},${108*x|0},${94*x|0})`,n.lineWidth=h,n.beginPath(),n.moveTo(o,a),n.lineTo(u,p),n.stroke(),c>16)for(let d=0;d<3;d++){let g=.35+e()*.65;r(o+(u-o)*g,a+(p-a)*g,l+(e()-.5)*1.9,c*(.45+e()*.25),Math.max(1.8,h*.66))}};for(let o=0;o<5;o++)r(s/2,s/2,o/5*6.28+e()*.5,s*(.27+e()*.1),4)}else{let r=t==="jesen"?[[196,120,34],[176,86,28],[206,158,50],[140,110,42]]:t==="jar"?[[108,150,52],[122,164,62]]:[[88,122,46]];for(let o=0;o<(t==="jesen"?170:230);o++){let a=e()*6.28,l=Math.sqrt(e())*s*.43,c=s/2+Math.cos(a)*l,h=s/2+Math.sin(a)*l,u=.65+e()*.6,p=8+e()*8;n.save(),n.translate(c,h),n.rotate(e()*6.28);let x=r[e()*r.length|0];n.fillStyle=`rgb(${x[0]*u|0},${x[1]*u|0},${x[2]*u|0})`,n.beginPath(),n.ellipse(0,0,p,p*.55,0,0,6.3),n.fill(),n.strokeStyle="rgba(210,230,150,.25)",n.beginPath(),n.moveTo(-p,0),n.lineTo(p,0),n.stroke(),n.restore()}}})}var Zs=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}quad(t,e,n,s,r){let o=this.p.length/3;for(let[a,l]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let c=t.clone().addScaledVector(e,a).addScaledVector(n,l);this.p.push(c.x,c.y,c.z);let h=typeof s=="function"?s(c):s;this.n.push(h.x,h.y,h.z),this.uv.push(a/2+.5,l/2+.5),this.c.push(r[0],r[1],r[2])}this.i.push(o,o+1,o+2,o,o+2,o+3)}geo(){let t=new re;return t.setAttribute("position",new It(this.p,3)),t.setAttribute("normal",new It(this.n,3)),t.setAttribute("uv",new It(this.uv,2)),t.setAttribute("color",new It(this.c,3)),t.setIndex(this.i),t}},he=(i,t,e)=>new Y(i,t,e);function Rr(i,t={}){let e=vn(i),n=t.H||15,s=new Zs;for(let r=1.2;r<n-.2;r+=(.42+(n-r)*.018)*(t.st||1)){let o=1-r/n,a=.35+(t.w||3.3)*Math.pow(o,t.e||.85),l=Math.max(4,Math.round(5+o*5)),c=e()*6.28;for(let h=0;h<l;h++){let u=c+(h+e()*.5)/l*6.28,p=a*(.8+e()*.35),x=-.28-o*.22+e()*.12,d=he(Math.cos(u)*Math.cos(x),Math.sin(x),Math.sin(u)*Math.cos(x)),g=he(-Math.sin(u),(e()-.5)*.5,Math.cos(u)).normalize(),m=.75+e()*.3,f=he(Math.cos(u)*.75,.75,Math.sin(u)*.75).normalize(),v=.8+.5*(1-o)*e();s.quad(d.clone().multiplyScalar(p/2).add(he(0,r,0)),d.multiplyScalar(p/2),g.multiplyScalar(p*.36*m),f,[v,v,v])}}return s.quad(he(0,n-.5,0),he(0,.8,0),he(.3,0,0),he(0,1,0),[1,1,1]),s.quad(he(0,n-.5,0),he(0,.8,0),he(0,0,.3),he(0,1,0),[1,1,1]),{leaf:s.geo(),trunk:new jn(.03,.24,n,7).translate(0,n/2,0),tex:t.tex||"needle",H:n,W:8,bark:t.bark}}function vi(i,t,e,n={}){let s=vn(i),r=new Zs,o=[],a=(n.t||[1,1,1]).map(x=>x*1.3),[l,c]=n.y||[.42,.36];for(let x=0;x<(n.n||9);x++){let d=s()*6.28,g=x?e*.27*(.5+s()*.7):0;o.push([he(Math.cos(d)*g,t*(l+s()*c),Math.sin(d)*g),e*(.2+s()*.1)*(n.b||1)])}let h=he(0,t*.56,0),u=n;if(n.vis)for(let x=0;x<90;x++){let d=s()*6.28,g=e*(.28+s()*.2),m=he(Math.cos(d)*g,t*(.2+s()*.4),Math.sin(d)*g),f=.7+s()*.35;r.quad(m,he(-Math.sin(d)*.45,0,Math.cos(d)*.45),he(Math.cos(d)*.12,1.25,Math.sin(d)*.12),he(Math.cos(d),.5,Math.sin(d)).normalize(),[f*a[0],f*a[1],f*a[2]])}for(let[x,d]of o)for(let g=0;g<(u.f||44);g++){let m=he(s()-.5,s()-.42,s()-.5).normalize(),f=x.clone().addScaledVector(m,d*(.72+s()*.35)),v=.62+s()*.5,y=he(s()-.5,s()-.5,s()-.5).cross(m).normalize(),_=m.clone().cross(y).normalize().addScaledVector(m,(s()-.5)*.9).normalize(),A=.62+.55*Math.min(1,f.distanceTo(h)/(e*.46));r.quad(f,y.multiplyScalar(v),_.multiplyScalar(v),f.clone().sub(h).normalize().lerp(m,.4).add(he(0,.25,0)).normalize(),[A*(.92+s()*.16)*a[0],A*a[1],A*.9*a[2]])}let p=u.k||1;return{leaf:r.geo(),trunk:new jn(.13*p,.3*p,t*.6,7).translate(0,t*.3,0),tex:"leaf",H:t*1.02,W:e*1.15,bark:u.bark}}function rv(i){let t=vn(i),e=16,n=new Zs,s=[],r=new Pe,o=a=>he(Math.sin(a*.35)*.12,a,Math.cos(a*.29)*.1-.1);for(let a=0;a<9;a++){let l=o(e*a*.1),c=o(e*(a+1)*.1),h=c.clone().sub(l),u=h.length();r.geo(new jn(.25-(a+1)*.019,.25-a*.019,u,8,1,!0),16777215,new oe().compose(l.add(c).multiplyScalar(.5),new Ge().setFromUnitVectors(he(0,1,0),h.normalize()),he(1,1,1)))}for(let a=0;a<11;a++){let l=a/10,c=a*2.4+t()*.7,h=e*(.55+l*.37),u=a===10?0:2.15*Math.sqrt(1-l*.72)*(.75+t()*.3),p=he(Math.cos(c)*u,h+.5,Math.sin(c)*u),x=1.45-l*.35+t()*.2;s.push([p,x]);let d=o(h-.55);u&&r.rod([d.x,d.y,d.z],[p.x*.85,p.y-.2,p.z*.85],.05,16777215,5)}for(let[a,l]of s)for(let c=0;c<40;c++){let h=t()*6.28,u=t()*1.35-.35,p=Math.sqrt(Math.max(0,1-Math.min(1,u)**2)),x=he(Math.cos(h)*p,Math.min(1,u),Math.sin(h)*p),d=a.clone().add(he(x.x*l,x.y*l*.52,x.z*l).multiplyScalar(.62+t()*.4)),g=.4+t()*.2,m=he(t()-.5,t()-.5,t()-.5).cross(x).normalize(),f=x.clone().cross(m).normalize().addScaledVector(x,(t()-.5)*1.1).normalize(),v=.6+.42*(x.y*.5+.5)+t()*.12;n.quad(d,m.multiplyScalar(g),f.multiplyScalar(g),x.clone().add(he(0,.55,0)).normalize(),[v*.98,v,v*1.02])}return{leaf:n.geo(),trunk:r.build(),tex:"tuft",H:e*1.01,W:7.4,bark:9066040}}var ov=i=>{let t=vi(i,11.5,5.4);return t.trunk=new jn(.07,.17,8.4,7).translate(0,4.2,0),t.bark=13223611,t};function av(i){let t=vn(i),e=new Zs;for(let n=0;n<150;n++){let s=t()*6.28,r=Math.sqrt(t())*2.4,o=.25+(1-(r/2.6)**2)*1.5*(.5+t()*.5),a=he(Math.cos(s)*r*.4,1,Math.sin(s)*r*.4).normalize(),l=he(t()-.5,t()-.5,t()-.5).cross(a).normalize(),c=a.clone().cross(l).addScaledVector(a,.6+t()*.5).normalize(),h=.55+o*.28+t()*.12;e.quad(he(Math.cos(s)*r,o,Math.sin(s)*r),l.multiplyScalar(.5),c.multiplyScalar(.5),a,[h*.95,h,h*.9])}return{leaf:e.geo(),trunk:new jn(.05,.1,.8,5).translate(0,.4,0),tex:"tuft",H:2.3,W:5.6}}var ju=[2,3,4,6,8,9,10,11,15].map(i=>"dr=="+i+".0").join("||"),tf="float prel(vec2 p){ return fract(52.9829189*fract(dot(floor(p),vec2(0.06711056,0.00583715)))); }",lv="smoothstep(uNr-46.0,uNr-8.0,distance(";function Ju(i,t,e){let n=i.onBeforeCompile,s=i.customProgramCacheKey;return i.customProgramCacheKey=()=>"prel-"+e+(e==="kmen"?"":s.call(i)),i.onBeforeCompile=(r,o)=>{n&&n.call(i,r,o),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uNr; uniform vec3 uAt; varying float vFd;`).replace("#include <project_vertex>",`#include <project_vertex>
vFd=0.0;
#ifdef USE_INSTANCING
vFd=${lv}(modelMatrix*vec4(instanceMatrix[3].xyz,1.0)).xz,uAt.xz));
#endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vFd; `+tf).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd>0.0&&prel(gl_FragCoord.xy)<vFd) discard;`)},i}var Jo=class{constructor(t,e){this.scene=e,this.nearR=110,this.CAP=1500,this.last=null,this.u={uNr:{value:110},uAt:{value:new Y(1e9,0,0)},uHole:{value:0}};let n={needle:Ys("needle"),leaf:Ys("leaf"),tuft:Ys("tuft"),mak:Ys("mak")},s=r=>Ju(new ze({color:r||5062451}),this.u,"kmen");this.types=[Rr(1),Rr(2),vi(5,11,8.5),vi(8,8,7),vi(9,2.2,2.8),rv(3),ov(12),Rr(21),vi(31,21,4.6,{n:15,y:[.12,.78],b:1.25,f:26,t:[.95,1.02,.95]}),vi(33,16,13,{n:13,b:.95,f:46,t:[.86,.92,.85],k:1.7}),vi(35,9.5,9,{n:8,y:[.5,.3],f:34,vis:1,t:[1.12,1.12,1.1],k:1.5}),vi(37,12.5,7.6,{n:8,y:[.5,.36],b:.85,f:30,t:[1.18,1.12,.85],bark:6181186}),Rr(39,{H:16,st:1.5,w:2.9,e:.7,tex:"mak",bark:7033152}),av(41),Rr(43,{H:18,w:2.7,e:.55,bark:7828330}),vi(45,4.6,4.8,{n:6,y:[.5,.26],f:30,t:[1.05,1.08,.95],k:.6})].map(r=>{let o=new ze({map:n[r.tex],alphaTest:.42,side:Ue,vertexColors:!0});o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",Kt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},Oi(o,"list"+(r.tex==="leaf"?1:2),r.tex==="leaf"||r.tex==="mak"?.55:.8,yn),Ju(o,this.u,"list");let a=(l,c)=>{let h=new Cn(l,c,this.CAP);return h.count=0,h.frustumCulled=!1,h.castShadow=h.receiveShadow=!0,e.add(h),h};return{...r,map:n[r.tex],leafM:a(r.leaf,o),trunkM:a(r.trunk,s(r.bark))}}),this.renderer=t,this.atlas(t)}rok(t){if(this.obd===t)return;this.obd=t;let e={leaf:Ys("leaf",t),mak:Ys("mak",t)};for(let n of this.types)e[n.tex]&&(n.map=e[n.tex],n.leafM.material.map=n.map);this.kresliAtlas(),this.last=null}atlas(t){let s=this.types.length,r=new kn(192*s,512,{type:as,generateMipmaps:!0,minFilter:ci,samples:4}),o=new Ft;this.kresliAtlas=()=>{let x=t.getClearAlpha();t.getClearColor(o),t.setRenderTarget(r),t.setClearColor(2898968,0),t.clear(),this.types.forEach((d,g)=>{let m=new Di,f=new ks(-d.W/2,d.W/2,d.H,0,.1,60);f.position.set(0,0,30),m.add(new se(d.leaf,new Xe({map:d.map,alphaTest:.35,side:Ue,vertexColors:!0})),new se(d.trunk,new Xe({color:d.bark||5062451}))),r.viewport.set(g*192+6,0,180,512),r.scissor.set(g*192,0,192,512),r.scissorTest=!0,t.setRenderTarget(r),t.render(m,f)}),r.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(o,x)},this.kresliAtlas();let a=[],l=[],c=[],h=[];for(let[x,d]of[[1,0],[0,1]]){let g=a.length/3;for(let[m,f]of[[-1,0],[1,0],[1,1],[-1,1]]){a.push(x*m/2,f,d*m/2);let v=he(x*m*.6,.35+f*.6,d*m*.6).normalize();l.push(v.x,v.y,v.z),c.push(m/2+.5,f)}h.push(g,g+1,g+2,g,g+2,g+3)}this.quad={p:new It(a,3),n:new It(l,3),uv:new It(c,2),ix:h};let u=this.impM=new ze({map:r.texture,alphaTest:.3,side:Ue}),p=this.types.map(x=>`vec2(${x.W.toFixed(2)},${x.H.toFixed(2)})`).join(",");u.onBeforeCompile=x=>{Object.assign(x.uniforms,this.u,qs),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
${yn}${xi}
attribute vec4 ia; attribute vec3 ib; uniform float uNr; uniform vec3 uAt; varying float vT; varying float vSk; varying float vFd; varying float vLi; const vec2 WH[${s}]=vec2[${s}](${p});`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((ib.x+0.03125+uv.x*0.9375)/${s}.0,uv.y); vT=ib.z;`).replace("#include <beginnormal_vertex>","float cr=cos(ib.y),sr=sin(ib.y); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);").replace("#include <begin_vertex>","vec2 wh=WH[int(ib.x+0.5)]*ia.w; vec3 transformed=vec3(position.x*wh.x,position.y*wh.y,position.z*wh.x); transformed.xz=vec2(transformed.x*cr-transformed.z*sr,transformed.x*sr+transformed.z*cr); vec3 wb=(modelMatrix*vec4(ia.xyz,1.0)).xyz; float nd=distance(wb.xz,uAt.xz); if(nd<uNr-46.0) transformed*=0.0; vFd=uNr>50.0?smoothstep(uNr-46.0,uNr-8.0,nd):1.0; transformed+=ia.xyz; { float dr=floor(ib.x+0.5); vLi=("+ju+")?1.0:0.0; vSk=sneh(wb,1.0)*(("+ju+")?0.34:0.52)*(0.45+0.55*position.y); }"),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying float vT; varying float vSk; varying float vFd; varying float vLi; `+tf).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd<1.0&&prel(gl_FragCoord.xy)>=vFd) discard;`).replace("#include <map_fragment>",`#include <map_fragment>
float lm=dot(diffuseColor.rgb,vec3(0.33)); diffuseColor.rgb*=vT*mix(0.92,0.6,vLi); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.76,0.81,0.88),vSk*(0.55+0.45*smoothstep(0.02,0.12,lm)));`).replace("#include <normal_fragment_begin>",Kt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}between(t,e,n){let s=new Set,r=200,o=n[0]-t.x,a=n[1]-t.y,l=n[2]-t.z,c=o*o+l*l||1e-9,h=7;for(let u=Math.floor((Math.min(t.x,n[0])-h)/r);u<=Math.floor((Math.max(t.x,n[0])+h)/r);u++)for(let p=Math.floor((Math.min(t.z,n[2])-h)/r);p<=Math.floor((Math.max(t.z,n[2])+h)/r);p++){let x=e.ch.get(u+","+p);if(!(!x||!x.trees))for(let d of x.trees){let g=this.types[d[3]],m=g.W*d[4]*.5+1,f=((d[0]-t.x)*o+(d[2]-t.z)*l)/c;f=f<0?0:f>1?1:f,Math.hypot(t.x+o*f-d[0],t.z+l*f-d[2])<m&&t.y+a*f<d[1]+g.H*d[4]+.5&&s.add(d)}}return s}impostors(t,e,n,s){let r=new Float32Array(t.length*4),o=new Float32Array(t.length*3),a=new Tn,l=1e9,c=-1e9;t.forEach((u,p)=>{r.set([u[0]-e,u[1],u[2]-n,u[4]],p*4),o.set([u[3],u[5],u[6]],p*3),l=Math.min(l,u[1]),c=Math.max(c,u[1]+20)});let h=new os;return h.setAttribute("position",this.quad.p),h.setAttribute("normal",this.quad.n),h.setAttribute("uv",this.quad.uv),h.setIndex(this.quad.ix),h.setAttribute("ia",new En(r,4)),h.setAttribute("ib",new En(o,3)),h.instanceCount=t.length,a.center.set(100,(l+c)/2,100),a.radius=150+(c-l)/2,h.boundingSphere=a,s&&(a.radius=9e3,a.center.set(0,0,0),this.farM||(this.farM=this.impM.clone(),this.farM.onBeforeCompile=u=>{this.impM.onBeforeCompile(u),u.uniforms.uNr=this.u.uHole},this.farM.customProgramCacheKey=()=>"far")),new se(h,s?this.farM:this.impM)}update(t,e,n){let s=n?this.between(t,e,n):null,r=s?s.size+":"+[...s].reduce((f,v)=>f+v[0]*7+v[2],0).toFixed(1):"";if(this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=this.nearR,this.last&&this.last.key===r&&Math.hypot(t.x-this.last.x,t.z-this.last.z)<8)return;this.last={x:t.x,z:t.z,key:r};let o=this.nearR,a=200,l=new oe,c=new Ge,h=he(0,1,0),u=he(0,0,0),p=he(1,1,1),x=new Ft,d=this.types.map(()=>0),g=Math.floor(t.x/a)*a,m=Math.floor(t.z/a)*a;for(let f=Math.floor((t.x-o)/a);f<=Math.floor((t.x+o)/a);f++)for(let v=Math.floor((t.z-o)/a);v<=Math.floor((t.z+o)/a);v++){let y=e.ch.get(f+","+v);if(!(!y||!y.trees))for(let _ of y.trees){if(s&&s.has(_)||Math.hypot(_[0]-t.x,_[2]-t.z)>=o||d[_[3]]>=this.CAP)continue;let A=this.types[_[3]],M=d[_[3]]++;c.setFromAxisAngle(h,_[5]),u.set(_[0]-g,_[1],_[2]-m),p.setScalar(_[4]),l.compose(u,c,p),x.setScalar(_[6]),A.leafM.setMatrixAt(M,l),A.leafM.setColorAt(M,x),A.trunkM.setMatrixAt(M,l)}}this.types.forEach((f,v)=>{for(let y of[f.leafM,f.trunkM])y.count=d[v],y.visible=d[v]>0,y.position.set(g,0,m),y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0)}),this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=o}};var Hc="0123456789/-,.abcdefABCDEFGHIJKL",Bi=8,Oc=null;function ef(){if(Oc)return Oc;let i=document.createElement("canvas"),t=64,e=96;i.width=t*Bi,i.height=e*4;let n=i.getContext("2d");n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.font="700 88px Arial, sans-serif",[...Hc].forEach((r,o)=>n.fillText(r,(o%Bi+.5)*t,(Math.floor(o/Bi)+.55)*e,t-6));let s=new qe(i);return s.anisotropy=8,Oc=new ze({alphaMap:s,alphaTest:.4,vertexColors:!0})}var Ko=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}text(t,e,n,s,r,o=9){t=[...String(t)].filter(u=>Hc.includes(u));let a=s*.6;a*t.length>o&&(s*=o/(a*t.length),a=o/t.length);let l=-n[1],c=n[0],h=new Ft(r);t.forEach((u,p)=>{let x=Hc.indexOf(u),d=(p-t.length/2)*a,g=d+a,m=x%Bi/Bi,f=1-Math.floor(x/Bi)/4,v=[[d,-s/2,m,f-.25],[g,-s/2,m+1/Bi,f-.25],[g,s/2,m+1/Bi,f],[d,s/2,m,f]];for(let y of[0,1,2,0,2,3]){let[_,A,M,E]=v[y];this.p.push(e[0]+n[0]*_,e[1]+A,e[2]+n[1]*_),this.n.push(l,0,c),this.c.push(h.r,h.g,h.b),this.u.push(M,E)}})}get empty(){return!this.p.length}build(){let t=new re;for(let[e,n,s]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])t.setAttribute(e,new It(n,s));return t}},$s=15856108,yi=1447962,Bc=9278102,cv=12854813,hv=15909376;function uv(i,t,e,n,s,r=2.45){for(let o of[1,-1]){let a=t-s*r*o,l=e+n*r*o;if(i.net.near(a,l,5)<r-.2)continue;let c=i.blocked(a,l,4);if(!(c&&c(a,l,.2)))return[a,l]}return null}function nf(i,t,e,n,s,r){let o=e.t==="km",a=uv(n,e.x,e.z,e.fx,e.fz,e.t==="s"?2.75:2.45);if(!a||n.obj&&n.obj("znacka",a[0],a[1],e.y-.6,.6,3.2,{zt:e.t,v:e.v}))return;let l=a[0]-s,c=a[1]-r,h=e.y,u=[-e.fz,e.fx],p=Math.atan2(-e.fx,-e.fz),x=(f,v,y)=>[l+u[0]*f-e.fx*(y+.05),h+v,c+u[1]*f-e.fz*(y+.05)],d=(f,v=.035,y=Bc)=>i.rod([l,h+hn-.2,c],[l,h+f,c],v,y,6),g=(f,v,y,_)=>o?i.box(l,h+f,c,v,y,.075,_,p):i.box(...x(0,f,0),v,y,.03,_,p),m=(f,v,y,_,A)=>t.text(f,x(0,v,.025),u,y,_,A);if(o){let f=Math.floor(e.v/1e3),v=Math.round(e.v%1e3/100),y=v===0;d(y?1:.75);let _=y?1.15:.9,A=Math.max(.3,String(f).length*.15+.08);g(_,A,.52,$s);for(let M of[1,-1]){let E=.042*M,w=[u[0]*M,u[1]*M],S=[l-e.fx*E,0,c-e.fz*E];t.text(f,[S[0],h+_+.12,S[2]],w,.24,yi,A-.05),t.text(v,[S[0],h+_-.13,S[2]],w,.2,yi)}return}if(e.t==="v"){d(2.35),g(2.1,.5,.62,yi),i.box(...x(0,2.1,.006),.44,.56,.03,$s,p),m(e.v,2.1,.36,yi,.4);return}if(e.t==="w"){d(1.95);let f=(v,y,_)=>i.tri(x(-v,2.1+v*.62,y),x(0,2.1-v*1,y),x(v,2.1+v*.62,y),_);f(.52,.03,yi),f(.44,.036,hv),i.tri(x(.52,2.42,0),x(0,1.58,0),x(-.52,2.42,0),Bc),t.text(e.v,x(0,2.17,.045),u,.26,yi,.46);return}if(e.t==="k"){for(let f=0;f<6;f++)i.rod([l,h+hn+f*.42,c],[l,h+hn+(f+1)*.42,c],.075,f%2?$s:cv,8);return}if(e.t==="z"){d(1.75),g(1.75,1.5,.46,yi),i.box(...x(0,1.75,.006),1.44,.4,.03,$s,p);for(let f of[-.42,0,.42]){let v=(y,_)=>x(f+y,1.75+_,.026);i.quad(v(-.17,-.2),v(-.03,-.2),v(.17,.2),v(.03,.2),yi)}return}if(e.t==="s"){d(1.5,.05,$s);let f=Math.max(-.5,Math.min(.5,e.v/24));for(let v of[1,-1]){let y=f*v,_=.62,A=Math.cos(y)*_,M=Math.sin(y)*_,E=.055*v,w=(S,b)=>[l+u[0]*S*v-e.fx*E,h+1.35+b,c+u[1]*S*v-e.fz*E];i.quad(w(0,-.13),w(A,M-.13),w(A,M+.13),w(0,.13),$s),i.quad(w(0,.13),w(A,M+.13),w(A,M-.13),w(0,-.13),Bc),t.text(Math.abs(e.v),[l+u[0]*.3*v-e.fx*(E+.012*v),h+1.35+M*.48,c+u[1]*.3*v-e.fz*(E+.012*v)],[u[0]*v,u[1]*v],.19,yi)}}}function sf(i,t,e,n,s){let r=e.rows.length,{mx:o,mz:a,Y:l,W:c,a:h}=s,u=[-h[1],h[0]],p=Math.atan2(-h[1],h[0]),x=(d,g,m)=>[o+h[0]*d+u[0]*g,l+m,a+h[1]*d+u[1]*g];if(e.n&&n%6===2){let g=Math.max(.5,e.n.length*.26+.16);i.box(...x(0,0,3),g,.52,.07,1196175,p);for(let m of[1,-1])t.text(e.n,x(0,.045*m,3),[-h[0]*m,-h[1]*m],.36,16777215,g-.1)}if(e.k===1&&n===Math.floor(r/2)&&c>1.9&&s.je("pristresok",2.1,2.8)){let g=Math.min(1.5,c-1),m=s.vol*(c/2-g/2-.12);for(let f of[-1.9,1.9])for(let v of[-g/2,g/2])i.rod(x(m+v,f,0),x(m+v,f,2.35),.04,5991024);i.box(...x(m,0,2.42),g+.35,.08,4.2,4082256,p).box(...x(m+(s.vol||1)*g/2,0,1.25),.03,1.8,3.8,10466491,p).box(...x(m+(s.vol||1)*(g/2-.3),0,.45),.4,.05,3,9067052,p);for(let f of[-1.9,1.9])i.box(...x(m,f,1.25),g,1.8,.03,10466491,p)}if(e.k===2&&n>r*.25&&n<r*.75&&c>2&&s.je("strecha",s.L/2,4.2)){let d=c-.5;i.box(...x(0,0,3.75),d,.12,s.L+.05,7173240,p).box(...x(0,0,3.62),.24,.16,s.L+.05,5002072,p);for(let g of[-1,1])i.box(...x(g*d/2,0,3.7),.05,.3,s.L+.05,5002072,p);n%2&&i.rod(x(0,0,0),x(0,0,3.7),.1,5002072,8)}}var js=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},un=200,fv=new Y(0,1,0);function Vc(i,t,e){return i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; float qH(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float qN(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(qH(i),qH(i+vec3(1,0,0)),f.x),mix(qH(i+vec3(0,1,0)),qH(i+vec3(1,1,0)),f.x),f.y),mix(mix(qH(i+vec3(0,0,1)),qH(i+vec3(1,0,1)),f.x),mix(qH(i+vec3(0,1,1)),qH(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 qp=mod(vQ,vec3(2000.0)); diffuseColor.rgb*=${(1-e).toFixed(2)}+${(2*e).toFixed(2)}*(qN(qp*${t.toFixed(1)})*0.55+qN(qp*${(t*5.3).toFixed(1)})*0.45);`)},i}function dv(){let i=vn(5),t=512,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d");n.fillStyle="#3d3935",n.fillRect(0,0,t,t);for(let r=0;r<5200;r++){let o=i()*t,a=i()*t,l=4+i()*6,c=5+(i()*3|0),h=i()*6.28,u=92+i()*88,p=i()*16,x=[];for(let d=0;d<c;d++){let g=h+d/c*6.28,m=l*(.7+i()*.45);x.push([Math.cos(g)*m,Math.sin(g)*m*.85])}for(let d of[0,-t,t])for(let g of[0,-t,t]){let m=o+d,f=a+g;if(m<-12||m>t+12||f<-12||f>t+12)continue;let v=(y,_,A)=>{n.beginPath(),x.forEach((M,E)=>E?n.lineTo(m+M[0]*A+y,f+M[1]*A+_):n.moveTo(m+M[0]*A+y,f+M[1]*A+_)),n.closePath(),n.fill()};n.fillStyle="rgba(18,16,14,.75)",v(1.6,2,1.08),n.fillStyle=`rgb(${u+p|0},${u+p*.45|0},${u-5|0})`,v(0,0,1),n.fillStyle="rgba(255,250,240,.16)",v(-.8,-1,.6)}}let s=new qe(e);return s.wrapS=s.wrapT=fi,s.anisotropy=12,s.colorSpace=_e,s}function Cr(i,t={}){let e=t.w||1024,n=t.h||192,s=document.createElement("canvas");s.width=e,s.height=n;let r=s.getContext("2d");r.fillStyle=t.bg||"#12408f",r.fillRect(0,0,e,n),t.frame!==!1&&(r.strokeStyle=t.fg||"#fff",r.lineWidth=n*.035,r.strokeRect(n*.06,n*.06,e-n*.12,n-n*.12)),r.fillStyle=t.fg||"#fff",r.textAlign="center",r.textBaseline="middle";let o=n*.56;do r.font=`700 ${o}px Arial, sans-serif`,o-=3;while(r.measureText(i).width>e*.9);r.fillText(i,e/2,n*.53);let a=new qe(s);return a.colorSpace=_e,a.anisotropy=8,new Jn({map:a,roughness:.5})}var Qo=class{constructor(t,e){this.scene=t,this.net=e,this.loaded=new Map,this.range=1700,this.lamps=[],this.m={ballast:new ze({map:dv()}),top:new Jn({color:12172480,metalness:.95,roughness:.28}),side:Vc(new Jn({color:5978664,metalness:.2,roughness:.85}),1.5,.25),sleeper:Vc(new ze({color:16777215}),2.5,.28),stat:Vc(new Jn({vertexColors:!0,roughness:.82,metalness:.05}),.9,.13),glow:new Xe({vertexColors:!0,fog:!1}),wire:new mi({color:2762790}),mast:new Jn({vertexColors:!0,roughness:.6,metalness:.35})},Oi(this.m.ballast,"lozko",.62,yn),Oi(this.m.sleeper,"podval",.5,yn),Oi(this.m.stat,"stanica",.92,yn),this.sleeperG=new $n(2.5,.2,.27),this.sleeperG.translate(0,-.27,0),this.mastG=this.mast(),this.reset()}mast(){let t=new Pe,e=9212566,n=7024418;return t.box(.09,3.4,0,.03,8,.24,e).box(-.09,3.4,0,.03,8,.24,e).box(0,3.4,0,.18,8,.03,e).box(0,-.45,0,.7,.5,.7,10131344),t.rod([-.1,6.95,0],[-3.05,6.95,0],.028,e).rod([-.1,5.95,0],[-3.05,6.92,0],.024,e).rod([-1.55,6.42,0],[-2.7,5.78,0],.018,e).rod([-2.7,5.78,0],[-3.1,5.53,0],.014,e),t.rod([-.2,6.95,0],[-.55,6.95,0],.075,n,8).rod([-.2,5.98,0],[-.5,6.08,0],.075,n,8),t.build()}reset(){for(let t of this.loaded.values())this.dispose(t);this.loaded.clear(),this.pieces=new Map,this.platforms=[],this.buildings=[],this.crossings=[],this.lamps=[],this.wait=[],this.navest=new Map}obj(t,e,n,s,r,o,a){let l=this.up?this.up.naj(t,e,n):null;return this.ED&&!l&&this.ED.push({d:t,x:e,z:n,y:s,r,h:o,...a}),!!l}dispose(t){this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry!==this.sleeperG&&e.geometry!==this.mastG&&e.geometry!==this.signG&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose()})}put(t,e,n,s){let r=Math.floor(t/un)+","+Math.floor(e/un);this.pieces.has(r)||this.pieces.set(r,{runs:[],plats:[],blds:[],sigs:[],stops:[],decks:[],tubes:[],cross:[],zn:[]}),this.pieces.get(r)[n].push(s);let o=this.loaded.get(r);o&&(this.dispose(o),this.loaded.delete(r))}add(t,e){let n=this.net,s=(o,a,l,c)=>this.put(o,a,l,c),r=t.map(o=>{let a=[];for(let u=0;u<o.n;u++){if(u){let p=o.s[u]-o.s[u-1],x=Math.ceil(p/25),d=[];for(let g=1;g<x;g++)d.push(g/x);for(let g of[...o.br,...o.tu])for(let m of g){let f=(m-o.s[u-1])/p;f>.001&&f<.999&&d.push(f)}d.sort((g,m)=>g-m);for(let g of d)a.push([o.x[u-1]+(o.x[u]-o.x[u-1])*g,o.z[u-1]+(o.z[u]-o.z[u-1])*g,o.s[u-1]+p*g])}a.push([o.x[u],o.z[u],o.s[u]])}let l=(u,p)=>u.some(x=>p>=x[0]-.05&&p<=x[1]+.05);a.forEach((u,p)=>{let x=a[Math.max(0,p-1)],d=a[Math.min(a.length-1,p+1)],g=Math.hypot(d[0]-x[0],d[1]-x[1])||1;u.push((d[0]-x[0])/g,(d[1]-x[1])/g,n.y(o.i,u[2]),l(o.tu,u[2])?2:l(o.br,u[2])?1:0)});for(let[u,p]of[[o.br,"decks"],[o.tu,"tubes"]])for(let x of u)for(let d=x[0],g=Math.max(1,Math.ceil((x[1]-x[0])/180)),m=0;m<g;m++){let f=d+(x[1]-d)*m/g,v=d+(x[1]-d)*(m+1)/g,y=n.at(o.i,(f+v)/2);s(y.x,y.z,p,{e:o.i,a:f,b:v,p0:m===0,p1:m===g-1,L:x[1]-x[0]})}let c=null,h=null;for(let u=1;u<a.length;u++){let p=(a[u][0]+a[u-1][0])/2,x=(a[u][1]+a[u-1][1])/2,d=Math.floor(p/un)+","+Math.floor(x/un);d!==h&&(h=d,c={e:o.i,pts:[a[u-1]]},s(p,x,"runs",c)),c.pts.push(a[u])}for(let u of[0,1])if(!n.links.has(o.i*2+u)){let p=n.at(o.i,u?o.len:0),x=u?1:-1;s(p.x,p.z,"stops",{y:n.y(o.i,u?o.len:0),x:p.x,z:p.z,fx:p.tx*x,fz:p.tz*x})}return a});for(let o of e.sg){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l);{let h=this.navest.get(o[0]);h||this.navest.set(o[0],h=[]),h.push({s:l,dir:o[2],kind:o[3],dwarf:o[4],ref:o[5],x:c.x,z:c.z,y:n.y(o[0],l),fx:c.tx*o[2],fz:c.tz*o[2]})}s(c.x,c.z,"sigs",{y:n.y(o[0],l),x:c.x,z:c.z,fx:c.tx*o[2],fz:c.tz*o[2],kind:o[3],dwarf:o[4],ref:o[5]})}for(let o of e.x){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l),h={e:o[0],s:l,x:c.x,z:c.z,y:n.y(o[0],l),u:[o[2],o[3]],w:o[4],track:o[5],bar:o[6]};this.crossings.push(h),s(c.x,c.z,"cross",h)}for(let[o,a,l,c,h]of e.zn||[]){let u=n.zc(o,a/1e5*n.edges[o].c[n.edges[o].n-1]),p=n.at(o,u);s(p.x,p.z,"zn",{t:c,v:h,x:p.x,z:p.z,y:n.y(o,u),fx:p.tx*l,fz:p.tz*l})}for(let[o,a,l]of e.km||[]){let c=n.edges[o];for(let h=l>0?(100-a%100)%100:a%100;h<c.c[c.n-1];h+=100){let u=Math.round((a+l*h)/100)*100,p=n.zc(o,h),x=n.at(o,p);u>=0&&s(x.x,x.z,"zn",{t:"km",v:u,x:x.x,z:x.z,y:n.y(o,p),fx:x.tx,fz:x.tz})}}for(let o of e.pl)this.wait.push(["p",o]);for(let o of e.b)this.wait.push(["b",o]);return this.wait=this.wait.filter(([o,a])=>{let l=n.pts(a.p),c=n.yNear(l[0][0],l[0][1],o==="p"?20:90);if(c===null)return!0;if(o==="p"){let h=[];for(let p=0;p<l.length;p+=2)h.push([...l[p],...l[p+1],n.yNear((l[p][0]+l[p+1][0])/2,(l[p][1]+l[p+1][1])/2,20)??c]);let u={st:a.s,rows:h,n:a.n,k:a.k};this.platforms.push(u);for(let p=1;p<h.length;p++){let x=h[p-1],d=h[p];p%6===2&&this.lamps.push([(x[0]+x[2])/2,(x[1]+x[3])/2,x[4]]),s((x[0]+d[2])/2,(x[1]+d[3])/2,"plats",{p:u,i:p})}}else{let h=l.reduce((p,x)=>[p[0]+x[0]/l.length,p[1]+x[1]/l.length],[0,0]),u={st:a.s,l:a.l,pts:l,c:h,r:Math.max(...l.map(p=>Math.hypot(p[0]-h[0],p[1]-h[1]))),y:n.yNear(h[0],h[1],90)??c};u.nad=this.podBudovou(l),this.buildings.push(u),s(h[0],h[1],"blds",u)}return!1}),r}podBudovou(t,e){let n=t.map(u=>u[0]),s=t.map(u=>u[1]),r=this.net,o=r.cell,a=Math.min(...n),l=Math.max(...n),c=Math.min(...s),h=Math.max(...s);for(let u=Math.floor(a/o);u<=Math.floor(l/o);u++)for(let p=Math.floor(c/o);p<=Math.floor(h/o);p++)for(let[x,,d,g,m,f]of r.grid.get(u+","+p)||[]){let v=Math.ceil(Math.hypot(m-d,f-g)/3)||1;for(let y=0;y<=v;y++)if(js(t,d+(m-d)*y/v,g+(f-g)*y/v)){let _=r.edges[x];if(_.tu.length){let A=1e9,M=0;for(let E=0;E<_.n;E++){let w=Math.hypot(_.x[E]-d,_.z[E]-g);w<A&&(A=w,M=_.s[E])}if(_.tu.some(E=>M>=E[0]-5&&M<=E[1]+5))continue}if(!e||_.main||!js(t,_.x[0],_.z[0])&&!js(t,_.x[_.n-1],_.z[_.n-1]))return!0}}return!1}blocked(t,e,n){let s=this.platforms.filter(o=>o.rows.some(a=>Math.hypot(a[0]-t,a[1]-e)<n+12)),r=this.buildings.filter(o=>Math.hypot(o.c[0]-t,o.c[1]-e)<o.r+n+10);return!s.length&&!r.length?null:(o,a,l=.4)=>{for(let c of r)if(Math.hypot(c.c[0]-o,c.c[1]-a)<c.r+l)return!0;for(let c of s)for(let h=1;h<c.rows.length;h++){let u=c.rows[h-1],p=c.rows[h],x=(u[0]+u[2])/2,d=(u[1]+u[3])/2,g=(p[0]+p[2])/2,m=(p[1]+p[3])/2,f=g-x,v=m-d,y=f*f+v*v,_=Math.max(0,Math.min(1,((o-x)*f+(a-d)*v)/y));if(Math.hypot(x+f*_-o,d+v*_-a)<Math.hypot(u[0]-u[2],u[1]-u[3])/2+l)return!0}return!1}}sweep(t,e,n,s,r){let o=[],a=[],l=[],c=[];for(let u of t)for(let[p,x,d,g]of e){let m=Math.hypot(d-p,g-x),f=-(g-x)/m,v=(d-p)/m,y=o.length/3;u.pts.forEach((_,A)=>{let M=-_[4],E=_[3];for(let[w,S]of[[p,x],[d,g]])o.push(_[0]-n+M*w,S+_[5],_[1]-s+E*w),a.push(M*f,v,E*f),r&&l.push((_[0]-n+M*w)/2.5,(_[1]-s+E*w)/2.5);if(A){let w=y+A*2;c.push(w-2,w-1,w,w-1,w+1,w)}})}let h=new re;return h.setAttribute("position",new It(o,3)),h.setAttribute("normal",new It(a,3)),r&&h.setAttribute("uv",new It(l,2)),h.setIndex(c),h}build(t){let e={},n=d=>{let g=this.vrstvy?d:"vse";return e[g]||(e[g]={b:new Pe,glow:new Pe,glowN:new Pe,T:new Ko,LA:[],v:d})},s=this.pieces.get(t),[r,o]=t.split(",").map(Number),a=r*un,l=o*un,c=new cn;c.position.set(a,0,l);let h=(d,g,m,f=!0)=>{let v=new se(d,g);return v.castShadow=m,v.receiveShadow=f,c.add(v),v},u=(d,g)=>{let m=n(d),f=c.children.length;if(this.T=m.T,this.LA=m.LA,g(m.b,m.glow,m.glowN),this.vrstvy)for(let v=f;v<c.children.length;v++)c.children[v].traverse(y=>y.layers.set(xn[d]))};this.ED=this.vrstvy?c.userData.ed=[]:null,s.runs.length&&u("kolaje",()=>{h(this.sweep(s.runs,[[-3.1,hn-.05,-1.95,-.2],[-1.95,-.2,1.95,-.2],[1.95,-.2,3.1,hn-.05]],a,l,!0),this.m.ballast,!1);let d=.7535,g=[],m=[];for(let S of[-d,d])g.push([S-.036,0,S+.036,0]),m.push([S-.036,-.045,S-.036,0],[S-.012,-.15,S-.012,-.045],[S-.072,-.17,S-.012,-.145],[S+.036,0,S+.036,-.045],[S+.012,-.045,S+.012,-.15],[S+.012,-.145,S+.072,-.17]);h(this.sweep(s.runs,g,a,l),this.m.top,!1),h(this.sweep(s.runs,m,a,l),this.m.side,!1);let f=[],v=new Ge,y=new oe,_=new Y(1,1,1),A=new Y;for(let S of s.runs){let b=this.net.edges[S.e];for(let R=1;R<S.pts.length;R++){let F=S.pts[R-1],D=S.pts[R],T=D[2]-F[2],P=Math.atan2(D[0]-F[0],D[1]-F[1]);for(let C=Math.ceil(F[2]/.61)*.61;C<D[2];C+=.61){let L=(C-F[2])/T;f.push([F[0]+(D[0]-F[0])*L-a,F[5]+(D[5]-F[5])*L-.002*(S.e%6),F[1]+(D[1]-F[1])*L-l,P,b.main,Math.atan2(F[5]-D[5],T)])}}}let M=new Cn(this.sleeperG,this.m.sleeper,f.length),E=new Ft(9276035),w=new We(0,0,0,"YXZ");f.forEach((S,b)=>{v.setFromEuler(w.set(S[5],S[3],0)),y.compose(A.set(S[0],S[1],S[2]),v,_),M.setMatrixAt(b,y),M.setColorAt(b,E)}),M.receiveShadow=!0,M.computeBoundingSphere(),c.add(M),c.userData.sleepers=M}),s.runs.length&&u("trakcia",()=>this.catenary(s.runs,c,a,l));let p=this.SL||[];this.SL=null,u("kolaje",d=>{for(let g of s.decks)this.deck(d,g,a,l);for(let g of s.tubes)this.tube(c,g,a,l);for(let g of s.cross)this.crossing(d,g,a,l)}),u("stanice",(d,g,m)=>{for(let f of s.plats)this.platform(d,m,c,f,a,l)});let x=(d,g,m)=>u(d,(f,v,y)=>{let _=[f,v,y].map(M=>M.p.length),A=c.children.length;m(f,v,y),[f,v,y].forEach((M,E)=>{for(let w=_[E]+1;w<M.p.length;w+=3)M.p[w]+=g});for(let M=A;M<c.children.length;M++)c.children[M].position.y+=g});for(let d of s.blds)this.obj("stanica",d.c[0],d.c[1],d.y+(d.nad?7.3:-1),d.r,d.l*3.5+2,{pts:d.pts,st:d.st})||x("stanice",d.y,(g,m,f)=>this.building(g,f,c,d,a,l));for(let d of s.sigs)this.obj("navestidlo",d.x-d.fz*2.36,d.z+d.fx*2.36,d.y,.7,d.dwarf?1:5.6,{kind:d.kind,ref:d.ref}),x("navestidla",d.y,(g,m)=>this.signal(g,m,d,a,l));for(let d of s.stops)this.obj("zarazadlo",d.x,d.z,d.y-.5,1.6,2);for(let[d,g]of[[s.decks,"most"],[s.tubes,"tunel"]])for(let m of d){let f=this.net.at(m.e,(m.a+m.b)/2);this.obj(g,f.x,f.z,this.net.y(m.e,(m.a+m.b)/2)-1.8,2.6,g==="most"?1.6:8,{dl:m.L})}for(let d of s.stops)x("kolaje",d.y,g=>this.buffer(g,d,a,l));u("trakcia",(d,g,m)=>{for(let[f,v,y,_,A,M,E]of p)d.rod([f,v+M-.35,y],[f+_*E,v+M,y+A*E],.035,7041654,5).box(f+_*E,v+M,y+A*E,.7,.1,.28,3817540,Math.atan2(-A,_)),m.box(f+_*E,v+M-.07,y+A*E,.55,.04,.2,16769710,Math.atan2(-A,_))}),u("navestidla",d=>{for(let g of s.zn)nf(d,this.T,g,this,a,l)}),c.userData.lamps=[];for(let d of Object.values(e))u(d.v,()=>{if(d.LA.length&&c.add(Wo(d.LA.map(g=>[g[0],g[1],g[2],g[4]||[0,0,0,0].fill(g[3]-.14)]))),d.T.empty||h(d.T.build(),ef(),!1),d.b.empty||h(d.b.build(),this.m.stat,!0),d.glow.empty||h(d.glow.build(),this.m.glow,!1,!1),!d.glowN.empty){let g=h(d.glowN.build(),this.m.glow,!1,!1);g.visible=this.night>.4,c.userData.lamps.push(g)}});return this.ED=null,c}lampaStoziar(t,e,n,s,r,o,a){let l=Se(Math.round(t),Math.round(e))%100,c=1e9,h=1;for(let m of this.net.stations){let f=Math.hypot(m.x-t,m.z-e);f<c&&(c=f,h=m.halt)}let u=this.crossings.some(m=>Math.hypot(m.x-t,m.z-e)<45);if(l>=(c<(h?130:700)?62:u?80:7))return;let p=7.4,x=1.5,d=t-o,g=e-a;(this.SL||(this.SL=[])).push([d,n,g,s,r,p,x]),this.LA.push([d+s*x,n+p-.12,g+r*x,n-.17])}catenary(t,e,n,s){let r=[],o=[],a=this.net,l=54;for(let c of t){let h=a.edges[c.e];if(!h.el)continue;let u=h.c[h.n-1],p=Math.max(1,Math.round(u/l)),x=u/p,d=h.len/p,g=y=>a.zc(c.e,y*x),m=c.pts[0][2],f=c.pts[c.pts.length-1][2],v=y=>{let _=a.at(c.e,g(y)),A=y===0||y===p?0:y%2?.2:-.2;return{x:_.x,z:_.z,rx:-_.tz,rz:_.tx,zz:A,y:a.y(c.e,g(y))}};for(let y=0;y<p;y++){let _=g(y+.5);if(_<m||_>=f)continue;let A=v(y),M=v(y+1),E=(R,F)=>{let D=g(y+R),T=a.at(c.e,D),P=A.zz+(M.zz-A.zz)*R;return[T.x-T.tz*P-n,F+a.y(c.e,D),T.z+T.tx*P-s]},w=8,S=E(0,5.52),b=E(0,6.95);for(let R=1;R<=w;R++){let F=R/w,D=E(F,5.52),T=6.95-1*4*F*(1-F),P=E(F,d<25?6.95:T);o.push(...S,...D,...b,...P),R<w&&d>=25&&o.push(...D,...P),S=D,b=P}if(y>0||d>40)for(let R of c.e%2?[1,-1]:[-1,1]){let F=A.x+A.rx*3.15*R,D=A.z+A.rz*3.15*R;if(h.tu.some(P=>g(y)>P[0]-1&&g(y)<P[1]+1)||a.near(F,D,6)<2.45)continue;let T=this.blocked(F,D,4);if(!(T&&T(F,D,-.3))){if(this.obj("stoziar",F,D,A.y-.6,.7,8.2))break;r.push([F-n,D-s,Math.atan2(-A.rz*R,A.rx*R),A.y]),this.lampaStoziar(F,D,A.y,-A.rx*R,-A.rz*R,n,s);break}}}}if(o.length){let c=new re;c.setAttribute("position",new It(o,3));let h=new Ui(c,this.m.wire);e.add(h),e.userData.wire=h}if(r.length){let c=new Cn(this.mastG,this.m.mast,r.length),h=new oe,u=new Ge;r.forEach((p,x)=>{u.setFromAxisAngle(fv,p[2]),h.compose(new Y(p[0],p[3],p[1]),u,new Y(1,1,1)),c.setMatrixAt(x,h)}),c.castShadow=c.receiveShadow=!0,c.computeBoundingSphere(),e.add(c)}}tube(t,e,n,s){let r=this.net,o=e.b-e.a,a=Math.max(1,Math.ceil(o/12)),l=[],c=r.at(e.e,(e.a+e.b)/2),h=f=>r.near(c.x-c.tz*f*4.4,c.z+c.tx*f*4.4,3,e.e)<2.4,u=[[0,6.7],[1.4,6.5],[2.5,5.8],[3.1,4.4],[3.3,2.2],[3.3,-.62]],p=[[0,6.7],[2.5,6.7]],x=new Pe,d=[...h(-1)?p:u].reverse().map(([f,v])=>[-f,v]).concat((h(1)?p:u).slice(1));for(let f=0;f<=a;f++){let v=e.a+o*f/a,y=r.at(e.e,v);l.push({x:y.x-n,z:y.z-s,y:r.y(e.e,v),rx:-y.tz,rz:y.tx,tx:y.tx,tz:y.tz})}let g=(f,v,y,_=0)=>[f.x+f.rx*v+f.tx*_,f.y+y,f.z+f.rz*v+f.tz*_];for(let f=1;f<=a;f++){let v=l[f-1],y=l[f];for(let _=1;_<d.length;_++)x.quad(g(v,...d[_-1]),g(v,...d[_]),g(y,...d[_]),g(y,...d[_-1]),f%2?2828583:3157547);x.quad(g(v,-3.3,-.62),g(y,-3.3,-.62),g(y,3.3,-.62),g(v,3.3,-.62),2499359)}for(let[f,v,y]of[[l[0],e.p0,-.4],[l[a],e.p1,.4]])if(v)for(let _=1;_<d.length;_++){let A=b=>{let R=b[1]>5?1.9:1.2;return[b[0]*(1+1.3/Math.max(3.3,Math.abs(b[0])+.01)*(Math.abs(b[0])>1?1:.4)),b[1]>0?b[1]+(b[1]>4?R:0):b[1]-1]},M=d[_-1],E=d[_],w=A(M),S=A(E);x.quad(g(f,...M,y),g(f,...E,y),g(f,...S,y),g(f,...w,y),10130308),x.quad(g(f,...w,y),g(f,...S,y),g(f,...S,-y*3),g(f,...w,-y*3),9077880),x.quad(g(f,...M,y),g(f,...E,y),g(f,...E,0),g(f,...M,0),6972762)}let m=new se(x.build(),this.m.tube||(this.m.tube=new ze({vertexColors:!0,side:Ue})));m.castShadow=!0,t.add(m)}deck(t,e,n,s){let r=e.b-e.a,o=Math.max(1,Math.ceil(r/8)),a=this.net,l=2.5,c=[];for(let d=0;d<=o;d++){let g=e.a+r*d/o,m=a.at(e.e,g);c.push({x:m.x-n,z:m.z-s,y:a.y(e.e,g),rx:-m.tz,rz:m.tx})}let h=(d,g,m)=>[d.x+d.rx*g,d.y+m,d.z+d.rz*g],u=9407362,p=5925468,x=r>14?-1.75:-1.25;for(let d=1;d<=o;d++){let g=c[d-1],m=c[d];t.quad(h(g,-l,-.5),h(g,l,-.5),h(m,l,-.5),h(m,-l,-.5),u),t.quad(h(g,l,x),h(g,-l,x),h(m,-l,x),h(m,l,x),u),t.quad(h(g,-l,x),h(g,-l,-.1),h(m,-l,-.1),h(m,-l,x),u),t.quad(h(g,l,-.1),h(g,l,x),h(m,l,x),h(m,l,-.1),u);for(let f of[-l,l])if(!(a.near(g.x+n+g.rx*f*1.7,g.z+s+g.rz*f*1.7,4,e.e)<2.6)){t.rod(h(g,f,-.1),h(g,f,1),.03,p,5);for(let y of[.5,1])t.rod(h(g,f,y),h(m,f,y),.024,p,5)}}for(let[d,g]of[[c[0],e.p0],[c[o],e.p1]])g&&t.box(d.x,d.y-3.4,d.z,5.4,5.6,1.2,10130826,Math.atan2(-d.rz,d.rx));if(r>34){let d=Math.round(r/24);for(let g=1;g<d;g++){let m=c[Math.round(o*g/d)];t.box(m.x,m.y-11,m.z,3.6,19,1.5,10130826,Math.atan2(-m.rz,m.rx))}}}crossing(t,e,n,s){let r=this.net.at(e.e,e.s),o=e.y,a=r.x-n,l=r.z-s,c=e.u,h=[-c[1],c[0]],u=e.w/2+.4,p=e.track?8023382:5921371,x=(v,y,_)=>[a+c[0]*v+h[0]*y,o+_,l+c[1]*v+h[1]*y],d=Math.max(.45,Math.abs(r.tx*h[0]+r.tz*h[1])),g=1.9/d,m=7.5/d,f=[[-m,-.62],[-g,-.012],[g,-.012],[m,-.62]];for(let v=1;v<4;v++){let[y,_]=f[v-1],[A,M]=f[v];t.quad(x(y,u,_),x(A,u,M),x(A,-u,M),x(y,-u,_),p);for(let E of[-1,1]){let w=[x(y,u*E,_),x(A,u*E,M),x(A,u*E,M-.6),x(y,u*E,_-.6)];E>0&&w.reverse(),t.quad(...w,7235934)}}if(!e.track){for(let v of[-1,1]){let[y,,_]=x(-v*(5.2/d),(u+.9)*v,0),A=Math.atan2(c[0]*v,c[1]*v);if(!(this.net.near(y+n,_+s,4)<2.6)){t.rod([y,o-.7,_],[y,o+2.4,_],.05,14211282);for(let M of[.6,-.6])t.geo(new $n(1.15,.14,.03),15921386,new oe().makeRotationFromEuler(new We(0,A,M,"YXZ")).setPosition(y,o+2.35,_));e.sk=d}}e.sk=d}}platform(t,e,n,{p:s,i:r},o,a){let l=T=>[T[2],T[3],T[0],T[1],T[4]],c=l(s.rows[r-1]),h=l(s.rows[r]),u=.38+c[4],p=.38+h[4],x=[c[0]-o,c[1]-a],d=[c[2]-o,c[3]-a],g=[h[0]-o,h[1]-a],m=[h[2]-o,h[3]-a],f=(T,P,C)=>[T[0]+(P[0]-T[0])*C,T[1]+(P[1]-T[1])*C],v=(T,P)=>[T[0],P,T[1]],y=Math.hypot(d[0]-x[0],d[1]-x[1]),_=[[0,.16,12104874],[.16,.3,15329247],[.3,y-.3,7828590],[y-.3,y-.16,15329247],[y-.16,y,12104874]];for(let[T,P,C]of _)P>T&&t.quad(v(f(x,d,T/y),u),v(f(g,m,T/y),p),v(f(g,m,P/y),p),v(f(x,d,P/y),u),C);let A=hn-.1+Math.min(c[4],h[4]),M=10262413;t.quad(v(x,A),v(g,A),v(g,p),v(x,u),M),t.quad(v(d,u),v(m,p),v(m,A),v(d,A),M),r===1&&t.quad(v(x,u),v(d,u),v(d,A),v(x,A),M),r===s.rows.length-1&&t.quad(v(m,p),v(g,p),v(g,A),v(m,A),M);let E=(x[0]+d[0])/2,w=(x[1]+d[1])/2,S=(d[0]-x[0])/y,b=(d[1]-x[1])/y,R=Math.atan2(-b,S),F=s.rows.length,D=(T,P,C,L)=>!this.obj(T,E+o,w+a,u-.1,P,C,{st:s.st,...L});if(sf(t,this.T,s,r,{je:D,net:this.net,mx:E,mz:w,Y:u,W:y,a:[S,b],L:Math.hypot(g[0]-x[0],g[1]-x[1]),vol:this.net.near(c[0],c[1],4)<2.2?this.net.near(c[2],c[3],4)<2.2?0:1:-1}),r%3===2&&D("lampast",.5,5)){let T=[E,w],P=(L,I,k)=>[T[0]+S*L-b*I,k,T[1]+b*L+S*I],C=y/2-.05;this.LA.push([E,5.1+c[4],w,0,[P(-C,-10,u+.03),P(C,-10,u+.03),P(C,10,u+.03),P(-C,10,u+.03)]],[E,5.1+c[4],w,c[4]-.17]),t.rod([E,u,w],[E,5.2+c[4],w],.055,5002072).box(E,5.22+c[4],w,Math.min(1.9,y),.07,.12,5002072,R);for(let L of[-1,1])e.box(E+S*L*.7,5.17+c[4],w+b*L*.7,.42,.04,.2,16773320,R)}if(r%6===4&&y>1.6&&D("lavicka",.95,.8)){t.box(E,u+.45,w,.42,.05,1.7,9067052,R);for(let T of[-.65,.65])t.box(E-b*T,u+.22,w+S*T,.36,.44,.06,3817283,R)}if((r===Math.max(1,Math.floor(F*.2))||r===Math.floor(F*.75))&&D("tabula",1.6,3)){let T=this.net.stations[s.st].name,P=(this.signM||(this.signM={}))[T]||(this.signM[T]=Cr(T)),C=3.1,L=-b,I=S;for(let k of[-1.3,1.3])t.rod([E+L*k,u,w+I*k],[E+L*k,2.95+c[4],w+I*k],.04,5002072);for(let k of[0,Math.PI]){let W=new se(this.signG||(this.signG=new Rn(3.1,.58)),P);W.position.set(E+(k?-S:S)*.045,2.6+c[4],w+(k?-b:b)*.045),W.rotation.y=Math.atan2(S,b)+k,n.add(W)}t.box(E,2.6+c[4],w,.07,.62,C+.06,864108,R)}}nadTratou(t,e,n,s,r,o){let a=s.pts.map(w=>[w[0]-r,w[1]-o]);a.length>3&&Math.hypot(a[0][0]-a[a.length-1][0],a[0][1]-a[a.length-1][1])<.1&&a.pop();let l=0;a.forEach((w,S)=>{let b=a[(S+1)%a.length];l+=w[0]*b[1]-b[0]*w[1]}),l<0&&(a=a.reverse());let c=Math.max(1,s.l-1),h=7.35,u=h+1+c*3.6,p=13617336,x=5593434,d=9408394,g=a.map(w=>new Qt(w[0],w[1])),m=0,f=null;for(let[w,S,b]of is.triangulateShape(g,[])){let R=(T,P)=>[a[T][0],P,a[T][1]],F=(a[S][0]-a[w][0])*(a[b][1]-a[w][1])-(a[b][0]-a[w][0])*(a[S][1]-a[w][1]),D=F>0?[w,S,b]:[w,b,S];t.tri(R(D[0],h),R(D[1],h),R(D[2],h),d),t.tri(R(D[0],u),R(D[2],u),R(D[1],u),8224898)}a.forEach((w,S)=>{let b=a[(S+1)%a.length],R=Math.hypot(b[0]-w[0],b[1]-w[1]);if(R<.2)return;let F=(b[0]-w[0])/R,D=(b[1]-w[1])/R,T=D,P=-F,C=Math.atan2(-D,F),L=(I,k,W)=>[w[0]+F*I+T*W,k,w[1]+D*I+P*W];t.quad(L(R,h,0),L(0,h,0),L(0,u+.6,0),L(R,u+.6,0),p),t.box(...L(R/2,h+.35,.1),R+.2,.9,.24,x,C).box(...L(R/2,u+.5,0),R+.3,.3,.4,14999764,C);for(let I=0;I<c;I++){let k=h+2.7+I*3.6,W=Math.max(1,Math.floor(R/2.4));if(R<1.6)break;t.box(...L(R/2,k,.02),R-.5,2.2,.1,15328988,C);for(let X=0;X<W;X++){let K=(X+.5)*R/W;t.box(...L(K,k,.06),R/W-.24,2,.06,2503742,C),Se(X*5+I,S*11)%5<3&&e.box(...L(K,k,.08),R/W-.28,1.95,.04,16769188,C)}}R>m&&(m=R,f=[L,R,C,F,D])});let[,,,v,y]=f,_=[0,0];for(let w of a)_[0]+=w[0]/a.length,_[1]+=w[1]/a.length;let A=(w,S)=>this.net.near(w+r,S+o,8);for(let w=-14;w<=14;w++)for(let S=-14;S<=14;S++){let b=null;for(let R of[0,.8,-.8,1.6,-1.6,2.4,-2.4]){let F=_[0]+v*w*9-y*(S*7+R),D=_[1]+y*w*9+v*(S*7+R);if(!js(a,F,D))continue;let T=A(F,D);T>2.35&&(!b||T>b[2])&&(b=[F,D,T])}b&&(t.box(b[0],h/2-.4,b[1],.55,h+.8,.55,10724252,Math.atan2(-y,v)),e.box(b[0]+v*4.5,h-.06,b[1]+y*4.5,1.3,.08,.22,16773327,Math.atan2(-y,v)))}let M=this.net.stations[s.st].name,E=Cr(M,{bg:"#0d2f6c",fg:"#ffffff",w:1024,h:100,frame:!1});for(let[w,S]of a.entries()){let b=a[(w+1)%a.length],R=Math.hypot(b[0]-S[0],b[1]-S[1]);if(R<14)continue;let F=(b[1]-S[1])/R,D=-(b[0]-S[0])/R,T=Math.min(12,R*.6),P=new se(new Rn(T,T*.1),E);P.position.set((S[0]+b[0])/2+F*.26,h+.4,(S[1]+b[1])/2+D*.26),P.scale.y=.75,P.rotation.y=Math.atan2(F,D),n.add(P)}}building(t,e,n,s,r,o){if(s.nad)return this.nadTratou(t,e,n,s,r,o);let a=s.pts.map(X=>[X[0]-r,X[1]-o]),l=0;a.forEach((X,K)=>{let Q=a[(K+1)%a.length];l+=X[0]*Q[1]-Q[0]*X[1]}),l<0&&(a=a.reverse());let c=Math.max(1,s.l),h=c*3.5+.5,u=hn-.1,p=14204806,x=9275002,d=0,g=1,m=0;a.forEach((X,K)=>{let Q=a[(K+1)%a.length],B=Math.hypot(Q[0]-X[0],Q[1]-X[1]),V=(Q[0]-X[0])/B,J=(Q[1]-X[1])/B,nt=J,lt=-V,mt=Math.atan2(-J,V);B>d&&(d=B,g=V,m=J);let ut=(Ct,Zt,q)=>[X[0]+V*Ct+nt*q,Zt,X[1]+J*Ct+lt*q];t.quad(ut(B,.5,0),ut(0,.5,0),ut(0,h,0),ut(B,h,0),p),t.quad(ut(B,u,.08),ut(0,u,.08),ut(0,.5,.08),ut(B,.5,.08),x),t.quad(ut(B,.5,.08),ut(0,.5,.08),ut(0,.5,0),ut(B,.5,0),x),t.box(...ut(B/2,h-.12,.08),B+.16,.24,.16,15722191,mt);let Rt=Math.floor(B/2.9);for(let Ct=0;Ct<c;Ct++)for(let Zt=0;Zt<Rt;Zt++){let q=(Zt+.5)*B/Rt,ue=2+Ct*3.5,Ht=Ct===0&&Rt>2&&Zt===Rt>>1,Gt=Ht?2.5:1.65,Dt=Ht?1.15:ue;t.box(...ut(q,Dt,.03),1.32,Gt+.22,.1,Ht?5913122:15854816,mt);let le=!Ht&&Se(Zt*7+Ct,K*13)%3===0;t.box(...ut(q,Dt+(Ht?.35:0),.07),Ht?.8:1.08,Ht?Gt*.55:Gt,.06,2042419,mt),Ht||t.box(...ut(q,Dt,.1),.06,Gt,.05,15854816,mt),le&&e.box(...ut(q,Dt,.085),1.06,Gt-.03,.04,16766346,mt)}});let f=1e9,v=-1e9,y=1e9,_=-1e9;for(let X of a){let K=X[0]*g+X[1]*m,Q=-X[0]*m+X[1]*g;f=Math.min(f,K),v=Math.max(v,K),y=Math.min(y,Q),_=Math.max(_,Q)}let A=.6;f-=A,v+=A,y-=A,_+=A;let M=(_-y)/2,E=M*.62,w=Math.min((v-f)/2-.1,M),S=(X,K,Q)=>[X*g-K*m,Q,X*m+K*g],b=(y+_)/2,R=h-.02,F=8141608,D=S(f+w,b,R+E),T=S(v-w,b,R+E),P=S(f,y,R),C=S(v,y,R),L=S(v,_,R),I=S(f,_,R);if(M>11){for(let[X,K,Q]of is.triangulateShape(a.map(B=>new Qt(B[0],B[1])),[])){let B=(a[K][0]-a[X][0])*(a[Q][1]-a[X][1])-(a[Q][0]-a[X][0])*(a[K][1]-a[X][1]),V=J=>[a[J][0],h,a[J][1]];t.tri(V(X),B>0?V(Q):V(K),B>0?V(K):V(Q),8224898)}a.forEach((X,K)=>{let Q=a[(K+1)%a.length],B=Math.hypot(Q[0]-X[0],Q[1]-X[1]);B>.2&&t.box((X[0]+Q[0])/2,h+.3,(X[1]+Q[1])/2,B+.3,.7,.35,14998726,Math.atan2(X[1]-Q[1],Q[0]-X[0]))})}else t.quad(C,P,D,T,F),t.quad(I,L,T,D,F),t.tri(P,I,D,F),t.tri(L,C,T,F),t.quad(P,C,L,I,12168076);M<=11&&t.box(...S((f+v)/2+1.5,b+.8,R+E),.7,1.7,.7,9062968,Math.atan2(-m,g));let k=this.net.stations[s.st].name,W=Cr(k,{bg:"#f4efe2",fg:"#1b1b1b"});for(let[X,K]of[[y+A,0],[_-A,Math.PI]]){let Q=new se(new Rn(Math.min(6,d*.6),Math.min(6,d*.6)*.1875),W),B=S((f+v)/2,X+(K?.2:-.2),c>1?3.75:h-.65);Q.position.set(...B),Q.rotation.y=Math.atan2(-m,g)+(K?0:Math.PI),n.add(Q)}}signal(t,e,n,s,r){let o=-n.fz,a=n.fx,l=Math.atan2(-n.fx,-n.fz),c=n.x-s+o*2.36,h=n.z-r+a*2.36,u=2764080,p=(g,m,f=0)=>[c-n.fx*m+o*f,g,h-n.fz*m+a*f];if(n.dwarf||n.kind==="s"){let g=n.dwarf?.1:3.2;t.box(c,g/2-.4,h,.14,g+.6,.14,10133668,l).box(c,g+.25,h,.3,.55,.2,1382170,l),e.box(...p(g+.12,.11),.13,.13,.02,3108095,l);return}t.rod([c,hn,h],[c,4.3,h],.075,15263972,8).box(c,hn+.15,h,.5,.5,.5,10131344);for(let g=0;g<3;g++)t.rod([c,.6+g*1.2,h],[c,1.2+g*1.2,h],.079,n.kind==="m"?12854813:3093559,8);let x=n.kind==="d"?2:4,d=.28*x+.2;t.box(c,4.3+d/2,h,.42,d,.22,1382170,l);for(let g=0;g<x;g++){let m=4.3+d-.24-g*.28;t.box(...p(m+.09,.19),.2,.02,.16,1382170,l),g===1?e.box(...p(m,.12),.15,.15,.02,4063098,l):t.box(...p(m,.115),.15,.15,.02,3159098,l)}}buffer(t,e,n,s){let r=e.x-n,o=e.z-s,a=Math.atan2(-e.fx,-e.fz),l=-e.fz,c=e.fx;for(let h of[-.75,.75])t.box(r+l*h,.45,o+c*h,.16,1.2,.2,3882819,a).rod([r+l*h,.95,o+c*h],[r+l*h+e.fx*1.4,-.1,o+c*h+e.fz*1.4],.06,3882819);t.box(r,1.05,o,2.4,.34,.22,12854813,a);for(let h of[-.6,.6])t.box(r+l*h-e.fx*.01,1.05,o+c*h-e.fz*.01,.4,.345,.225,15921902,a)}setNight(t){this.night=t;for(let e of this.loaded.values())for(let n of e.userData.lamps||[])n.visible=t>.4}update(t,e=1){let n=Math.ceil(this.range/un),s=Math.floor(t.x/un),r=Math.floor(t.z/un),o=[];for(let l=-n;l<=n;l++)for(let c=-n;c<=n;c++){let h=s+l+","+(r+c),u=Math.hypot((s+l+.5)*un-t.x,(r+c+.5)*un-t.z);u<this.range&&this.pieces.has(h)&&!this.loaded.has(h)&&o.push([u,h])}let a=new Set;for(let l of this.way||[]){if(l[2]>(this.ah||0))break;let c=Math.floor(l[0]/un)+","+Math.floor(l[1]/un);a.has(c)||(a.add(c),this.pieces.has(c)&&!this.loaded.has(c)&&!o.some(h=>h[1]===c)&&o.push([l[2],c]))}o.sort((l,c)=>l[0]-c[0]);for(let[,l]of o.slice(0,e)){let c=this.build(l);this.loaded.set(l,c),this.scene.add(c)}for(let[l,c]of this.loaded){let h=Math.hypot(c.position.x+un/2-t.x,c.position.z+un/2-t.z);c.userData.sleepers&&(c.userData.sleepers.visible=h<900),c.userData.wire&&(c.userData.wire.visible=h<1500),h>this.range+250&&!a.has(l)&&(this.dispose(c),this.loaded.delete(l))}return o.length}};var _i={podunaj:{l:[9,11,8,2,9,11,10,3],i:[5],p:.03,m:[8,11,8,15,3],v:[10,10,8,4],o:[15,15,3,2,8]},zahorie:{l:[9,11,6,9,2],i:[5,5,5,5,5,0],p:.72,m:[11,5,9,15],v:[10,8,4],o:[15,15,3,5]},juh:{l:[9,9,11,2,3,9],i:[5,5,14],p:.08,m:[11,15,9,3],v:[10,4,2,8],o:[15,15,3,2]},stred:{l:[9,9,9,2,3,6],i:[0,14,5,7,14,1],p:.32,m:[15,2,3,6],v:[10,4,2],o:[15,3,2,0]},spis:{l:[6,2,3,9],i:[5,12,0,5,7,12,1],p:.78,m:[6,3,5,15],v:[10,4,6],o:[15,3,12,0]},sever:{l:[6,2,3,9,6],i:[0,1,7,14,0,12,5,7],p:.72,m:[6,3,2,0],v:[10,4,6],o:[15,3,6,0]},hory:{l:[6,9,3],i:[0,1,7,0,14,12,7],p:.95,m:[0,6,12],v:[4,4,6],o:[0,12,6]},tatry:{l:[13],i:[13,13,13,12,13],p:1,m:[13],v:[13],o:[13]}};function rf(i,t,e,n=0){let s=e+n*70,r=t+n*.05,o=i-n*.03;return s>1520?_i.tatry:s>950?_i.hory:r<17.35&&o>48.2&&s<270?_i.zahorie:s<175&&(o<48.4&&r<19.3||r>21.3&&s<135)?_i.podunaj:s<340&&(o<48.75||r>20.9)?_i.juh:o>48.84&&r>20.05&&r<20.95&&s>430?_i.spis:o>48.93&&s>400||s>720?_i.sever:s<300?_i.juh:_i.stred}var of=(i,t)=>i<48.62||t<17.9&&i<48.85||t>21.2&&i<48.95?"juh":"sever";var ta=90,ea=14,pv={motorway:"#5a5b5e",trunk:"#5c5d60",primary:"#5e5f61",secondary:"#626263",tertiary:"#666665",minor:"#6d6c69",service:"#787570",track:"#84745a",path:"#93876e"},Pr=12170666,na=10328462,af=8815226,ia=8358540,mv=11120819,Gc=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Wc=new Map;function gv(i){if(Wc.has(i))return Wc.get(i);let t=we[i],e=t+2*lf(i),n=512/e,s=512,r=t>9?18:9,o=document.createElement("canvas");o.width=512,o.height=s;let a=o.getContext("2d"),l=pv[i]||"#6d6c69";if(a.fillStyle=l,a.fillRect(0,0,512,s),t>=6.5){a.fillStyle="#c9c8c0";for(let p of[-1,1])a.fillRect(256+p*(t/2-.35)*n-.1*n,0,.2*n,s);a.fillStyle="#d8d7cf",a.fillRect(256-.08*n,0,.16*n,s*(t>9?6/18:3/9))}let c=a.getImageData(0,0,512,s);for(let p=0;p<c.data.length;p+=4){let x=(Math.random()-.5)*11;for(let d=0;d<3;d++)c.data[p+d]+=x}a.putImageData(c,0,0);let h=new qe(o);h.wrapT=fi,h.colorSpace=_e,h.anisotropy=8;let u=Oi(new ze({map:h}),"mostovka",.4,yn);return u.userData.P=r,Wc.set(i,u),u}var lf=i=>we[i]>=6.5?.9:we[i]>=4?.45:.15,sa=class{constructor(t){this.land=t,this.c=new Map}reset(){this.c.clear()}z(t){t=t.filter(d=>d.ok===1);let e=t.map(d=>d.x+"/"+d.y).sort().join(),n=this.c.get(e);if(n)return n;let s=[],r=this.land.t,o=[];for(let d of t)for(let g of d.data.transportation||[])g.t===2&&g.b==="bridge"&&we[g.c]&&o.push(g);if(o.length)for(let d of t){let g=r.mx(d.x,ea),m=r.mx(d.x+1,ea),f=r.mz(d.y,ea),v=r.mz(d.y+1,ea);for(let y of d.data.transportation||[]){if(y.t!==2||y.b==="tunnel"||!we[y.c])continue;let _=y.b==="bridge";if(!(!_&&!o.some(A=>y.x1>A.x0-110&&y.x0<A.x1+110&&y.z1>A.z0-110&&y.z0<A.z1+110)))for(let A of y.r){let M=[],E=()=>{M.length>1&&s.push({P:M,c:y.c,m:_}),M=[]};for(let w=2;w<A.length;w+=2){let S=A[w-2],b=A[w-1],R=A[w]-S,F=A[w+1]-b,D=0,T=1;for(let[P,C]of[[-R,S-g],[R,m-S],[-F,b-f],[F,v-b]])if(P===0)C<0&&(D=2);else{let L=C/P;P<0?D=Math.max(D,L):T=Math.min(T,L)}if(D>=T){E();continue}(D>0||!M.length)&&(E(),M.push([S+R*D,b+F*D])),M.push([S+R*T,b+F*T]),T<1&&E()}E()}}}let a=new Map,l=(d,g)=>Math.round(d/2)+","+Math.round(g/2);s.forEach(d=>{d.P=d.P.filter((g,m)=>!m||Math.hypot(g[0]-d.P[m-1][0],g[1]-d.P[m-1][1])>.05)});for(let d of s)if(d.P.length>1)for(let g of[0,1]){let m=g?d.P[d.P.length-1]:d.P[0],f=l(...m);a.has(f)||a.set(f,[]),a.get(f).push([d,g,m])}let c=d=>{let g=[],m=Math.round(d[0]/2),f=Math.round(d[1]/2);for(let v=-1;v<2;v++)for(let y=-1;y<2;y++)for(let _ of a.get(m+v+","+(f+y))||[])Math.hypot(_[2][0]-d[0],_[2][1]-d[1])<1.1&&g.push(_);return g},h=d=>{let g=d[d.length-1],m=d.length-2;for(;m>0&&Math.hypot(g[0]-d[m][0],g[1]-d[m][1])<4;)m--;let f=Math.hypot(g[0]-d[m][0],g[1]-d[m][1])||1;return[(g[0]-d[m][0])/f,(g[1]-d[m][1])/f]},u=(d,g)=>g?[...d.P].reverse():d.P,p=(d,g,m)=>{let[f,v]=h(d),y=null,_=.55;for(let[A,M]of c(d[d.length-1])){if(m.has(A))continue;let E=u(A,M),w=h([...E.slice(0,3)].reverse()),S=-(w[0]*f+w[1]*v)-(A.c===g?0:.2);S>_&&(_=S,y=[A,E])}return y};n=[];let x=new Set;for(let d of s){if(!d.m||x.has(d)||d.P.length<2)continue;x.add(d);let g=d.P;for(let v=0;v<2;v++){for(let y;(y=p(g,d.c,x))&&y[0].m&&y[0].c===d.c;)x.add(y[0]),g=g.concat(y[1].slice(1));g=[...g].reverse()}let m=v=>{let y=new Set(x),_=[v[v.length-1]],A=0,M=v;for(;A<ta;){let E=p(M,d.c,y);if(!E)break;if(E[0].m){A/=2;break}y.add(E[0]),M=E[1];for(let w=1;w<M.length&&A<ta;w++){let S=M[w-1],b=M[w],R=Math.hypot(b[0]-S[0],b[1]-S[1]);_.push(b),A+=R}}return{P:_,D:Math.min(ta,A)}},f=this.novy(g,m([...g].reverse()),m(g),d.c);f&&n.push(f)}for(let d of n){d.pod=[];for(let g of s)if(!(g.m||we[g.c]<2.5))for(let m=1;m<g.P.length;m++){let f=g.P[m-1],v=g.P[m];if(!(Math.max(f[0],v[0])<d.x0||Math.min(f[0],v[0])>d.x1||Math.max(f[1],v[1])<d.z0||Math.min(f[1],v[1])>d.z1))for(let y=1;y<d.B.length;y++){let _=d.B[y-1],A=d.B[y],M=(v[0]-f[0])*(A[1]-_[1])-(v[1]-f[1])*(A[0]-_[0]);if(Math.abs(M)<1e-6)continue;let E=((_[0]-f[0])*(A[1]-_[1])-(_[1]-f[1])*(A[0]-_[0]))/M,w=((_[0]-f[0])*(v[1]-f[1])-(_[1]-f[1])*(v[0]-f[0]))/M,S=_[2]+(A[2]-_[2])*w;E<0||E>1||w<0||w>1||S<1.5||S>d.L-1.5||d.pod.push({x:f[0]+(v[0]-f[0])*E,z:f[1]+(v[1]-f[1])*E,s:S,w:we[g.c],P:g.P})}}}return this.c.size>60&&this.c.delete(this.c.keys().next().value),this.c.set(e,n),n}novy(t,e,n,s){let r=(x,d,g,m)=>{let f=[],v=0;for(let y=1;y<x.length;y++){let _=x[y-1],A=x[y],M=Math.hypot(A[0]-_[0],A[1]-_[1]),E=Math.ceil(M/5)||1;for(let w=1;w<=E;w++){let S=v+M*w/E;if(S>m+.01)return f;f.push([_[0]+(A[0]-_[0])*w/E,_[1]+(A[1]-_[1])*w/E,d+g*S])}v+=M}return f},o=[[t[0][0],t[0][1],0],...r(t,0,1,1e9)],a=o[o.length-1][2];if(a<3)return null;let l=r(e.P,0,-1,e.D).reverse(),c=r(n.P,a,1,n.D),h=[...l,...o,...c],u=h.map(x=>x[0]),p=h.map(x=>x[1]);return{c:s,w:we[s],L:a,La:e.D,Lb:n.D,B:o,V:h,na:l.length,nb:c.length,th:a<15?.9:a<45?1.25:1.7,x0:Math.min(...u)-32,x1:Math.max(...u)+32,z0:Math.min(...p)-32,z1:Math.max(...p)+32}}ter(t,e){let n=this.land.demGrid(t,e,1,2)[0],s=this.land.segs(t-30,e-30,t+30,e+30);return s.length?this.land.conform(t,e,n,s):n}profil(t){let e=this.land.segs(t.x0,t.z0,t.x1,t.z1);if(t.k===e.length)return t;t.k=e.length;let{V:n,L:s,na:r,w:o,th:a}=t,l=n.map(v=>this.ter(v[0],v[1])),c=(v,y)=>{let _=n.map((R,F)=>[y(R[2]),l[F]]).filter(R=>R[0]>=-.01),A=_.reduce((R,F)=>Math.abs(F[0])<Math.abs(R[0])?F:R)[1],M=_.filter(R=>R[0]>11&&R[0]<45);if(M.length<4){let R=_.reduce((F,D)=>Math.max(F,D[1]),A);return{e:v>8?R:A,g:0}}let E=M.length,w=M.reduce((R,F)=>R+F[0],0)/E,S=M.reduce((R,F)=>R+F[1],0)/E,b=M.reduce((R,F)=>R+(F[0]-w)*(F[1]-S),0)/M.reduce((R,F)=>R+(F[0]-w)**2,0);return b=Math.max(-.06,Math.min(.06,b)),{e:Math.max(S-b*w,A-.4),g:b}},h=c(t.La,v=>-v),u=c(t.Lb,v=>v-s),p=s>100?100/s:1,x=-h.g*p*s,d=u.g*p*s,g=v=>{let y=v/s,_=y*y,A=_*y;return(2*A-3*_+1)*h.e+(A-2*_+y)*x+(3*_-2*A)*u.e+(A-_)*d},m=0;for(let v of t.B)for(let y of e){if(y[6])continue;let _=y[2]-y[0],A=y[3]-y[1],M=Math.max(0,Math.min(1,((v[0]-y[0])*_+(v[1]-y[1])*A)/(_*_+A*A||1e-9)));if(Math.hypot(y[0]+_*M-v[0],y[1]+A*M-v[1])>o/2+3)continue;let E=y[4]+(y[5]-y[4])*M+6.3+a-g(v[2]);E<9&&(m=Math.max(m,E))}t.rez=[];for(let v of t.pod){let y=(v.w>=4?4.3:3.2)+a,_=this.ter(v.x,v.z),A=_+y-g(v.s)-m;A>2.2&&(m+=Math.min(5,A-2.2)),v.H=y,v.t=_}for(let v of t.pod){let y=g(v.s)+m-v.H;v.t>y+.05&&v.t<y+4&&t.rez.push({...v,y})}t.up=m;let f=(v,y,_,A)=>{let M=m*(1-Gc(0,Math.max(y,1),v));if(y<8)return _.e+m*(1-Math.min(1,v/Math.max(4,y)));let E=Gc(8,Math.min(34,y),v);return(_.e+_.g*v)*(1-E)+A*E+M};return t.Y=n.map((v,y)=>v[2]<0?f(-v[2],t.La,h,l[y]):v[2]>s?f(v[2]-s,t.Lb,u,l[y]):g(v[2])+m),t}okolo(t,e,n,s,r){return this.z(t).filter(o=>o.x1>e&&o.x0<s&&o.z1>n&&o.z0<r).map(o=>this.profil(o))}teren(t,e,n,s){let r=n;for(let o of s){if(t<o.x0||t>o.x1||e<o.z0||e>o.z1)continue;let{V:a,Y:l,L:c,w:h}=o,u=h/2+1.5,p=-1e9,x=1e9,d=1e9,g=0,m=1e9,f=!1;for(let v=1;v<a.length;v++){let y=a[v-1],_=a[v],A=_[0]-y[0],M=_[1]-y[1],E=A*A+M*M||1e-9,w=((t-y[0])*A+(e-y[1])*M)/E,S=y[2]>=-.01&&_[2]<=c+.01,b=w<0?0:w>1?1:w,R=Math.hypot(y[0]+A*b-t,y[1]+M*b-e);if(R>26)continue;let F=l[v-1]+(l[v]-l[v-1])*b,D=y[2]+(_[2]-y[2])*b;if(S){R<h/2+2.2&&w>=0&&w<=1&&(m=Math.min(m,F-.02-Math.min(o.th+.5,Math.max(0,Math.min(D,c-D)-Math.min(2.6,c*.2))*1.1)));continue}if(h<4)continue;let T=v<a.length-1&&Math.abs(_[2])<.01&&w>1,P=Math.abs(y[2]-c)<.01&&w<0;if(v===1&&w<0||v===a.length-1&&w>1)continue;let L;if(T||P){let X=(T?w-1:-w)*Math.sqrt(E),K=Math.sqrt(Math.max(0,R*R-X*X));L=Math.max(0,K-u)/1.6+Math.max(0,X-Math.min(2.6,c*.2))*1.1}else L=Math.max(0,R-u)/1.6;L<=0&&(f=!0);let I=D<0?-D:D-c,k=D<0?o.La:o.Lb,W=3*Gc(k-24,k,I);F-L-W>p&&(p=F-L-W),F+L+W<x&&(x=F+L+W),R<d&&(d=R,g=F)}if(f)return Math.max(p,Math.min(x,r));p>x?n=d<u+1?g:(p+x)/2:n=n<p?p:n>x?x:n,m<n&&(n=m);for(let v of o.rez){let y=1e9,_=0;if(Math.hypot(v.x-t,v.z-e)>60)continue;for(let M=1;M<v.P.length;M++){let E=v.P[M-1],w=v.P[M],S=w[0]-E[0],b=w[1]-E[1],R=Math.max(0,Math.min(1,((t-E[0])*S+(e-E[1])*b)/(S*S+b*b||1e-9))),F=E[0]+S*R,D=E[1]+b*R,T=Math.hypot(F-t,D-e);T<y&&(y=T,_=Math.hypot(F-v.x,D-v.z))}let A=v.y+Math.max(0,_-h/2-4)*.09+Math.max(0,y-v.w/2-1.4)*.95;A<n&&(n=A)}}return n}bod(t,e,n){let s=1e9,r=0,o=0,{V:a,Y:l}=t;for(let c=1;c<a.length;c++){let h=a[c-1],u=a[c],p=u[0]-h[0],x=u[1]-h[1],d=Math.max(0,Math.min(1,((e-h[0])*p+(n-h[1])*x)/(p*p+x*x||1e-9))),g=Math.hypot(h[0]+p*d-e,h[1]+x*d-n);g<s&&(s=g,r=l[c-1]+(l[c]-l[c-1])*d,o=h[2]+(u[2]-h[2])*d)}return[s,r,o]}vyska(t,e,n){let s=t.mo;if(!s||e<s.x0||e>s.x1||n<s.z0||n>s.z1){s=null;for(let a of this.c.values())for(let l of a)!s&&l.Y&&e>l.x0&&e<l.x1&&n>l.z0&&n<l.z1&&this.bod(l,e,n)[0]<1.5&&(s=l);t.mo=s}if(!s)return null;let[r,o]=this.bod(s,e,n);return r<4?o+.05:null}naMoste(t,e,n){return t.some(s=>e>s.x0&&e<s.x1&&n>s.z0&&n<s.z1&&this.bod(s,e,n)[0]<s.w/2+4.5)}kresli(t,e,n,s,r){let o=new Pe,a=new Map,l=this.land.net;for(let h of e){let{V:u,Y:p,L:x,w:d,c:g,th:m}=h,f=d/2+lf(g),v=f+(d>=4?.55:.2),y=d>=8,_=d<4,A=_&&h.up>.8?Math.min(ta,h.up*7):0,M=[];if(u.forEach((L,I)=>{let k=L[2]<0?-L[2]:L[2]>x?L[2]-x:0;if(k>.01&&k>A)return;let W=p[I];_&&k>.01&&(W=Math.max(this.ter(L[0],L[1])+.05,p[L[2]<0?h.na:u.length-1-h.nb]-k/7));let X=u[Math.max(0,I-1)],K=u[Math.min(u.length-1,I+1)],Q=Math.hypot(K[0]-X[0],K[1]-X[1])||1;M.push({x:L[0],z:L[1],y:W,s:L[2],tx:(K[0]-X[0])/Q,tz:(K[1]-X[1])/Q})}),M.length<2)continue;if(!A)for(let[L,I]of[[0,-1],[M.length-1,1]]){let k=M[L],W=M[L-I],X=(k.y-W.y)/(Math.abs(k.s-W.s)||1),K=1.1,Q={...k,x:k.x+k.tx*I*K,z:k.z+k.tz*I*K,y:k.y+Math.max(-.08,Math.min(.08,X))*K-.03,s:k.s+I*K};I<0?M.unshift(Q):M.push(Q)}let E=(L,I,k)=>[L.x-L.tz*I-n,L.y+k,L.z+L.tx*I-s],w=(L,I,k,W,X,K,Q)=>{let B=(V,J,nt)=>[V[0]+X*J*k,V[1]+nt*W,V[2]+K*J*k];o.quad(B(L,1,-1),B(I,1,-1),B(I,1,1),B(L,1,1),Q),o.quad(B(I,-1,-1),B(L,-1,-1),B(L,-1,1),B(I,-1,1),Q),o.quad(B(L,1,1),B(I,1,1),B(I,-1,1),B(L,-1,1),Q)},S=[[f,0],[f,.17],[v,.17],[v,-.42],[v-.28,-.42],[v-(_?.25:1.15),-(_?.5:.62)],[v-(_?.3:1.35),-(_?.55:m)]],b=[Pr,Pr,Pr,af,na,na],R=0,F=(L,I,k,W)=>{let X=-L.tz*k,K=L.tx*k,Q=Math.hypot(I.x-L.x,I.z-L.z),B=_?1.6:2.4;if(Q<.2)return;let V=(v-.16)*k,J=(nt,lt,mt)=>{let ut=E(L,lt,mt),Rt=E(I,lt,mt);return[ut[0]+(Rt[0]-ut[0])*nt,ut[1]+(Rt[1]-ut[1])*nt,ut[2]+(Rt[2]-ut[2])*nt]};if(W){for(let[lt,mt,ut]of[[1.22,.035,.035],[.78,.018,.02],[.42,.018,.02]])w(E(L,V,lt),E(I,V,lt),ut,mt,X,K,ia);let nt=Math.max(1,Math.round(Q/B));for(let lt=0;lt<nt;lt++){let mt=J((lt+.5)/nt,V,.7);o.box(mt[0],mt[1],mt[2],.06,1.05,.06,ia,Math.atan2(-L.tz,L.tx))}}if(y){let nt=(f-.18)*k;w(E(L,nt,.68),E(I,nt,.68),.045,.15,X,K,mv);let lt=Math.max(1,Math.round(Q/3));for(let mt=0;mt<lt;mt++){let ut=J((mt+.5)/lt,nt+.1*k,.36);o.box(ut[0],ut[1],ut[2],.1,.74,.07,ia,Math.atan2(-L.tz,L.tx))}}};for(let L=1;L<M.length;L++){let I=M[L-1],k=M[L],W=(I.x+k.x)/2,X=(I.z+k.z)/2,K=Math.hypot(k.x-I.x,k.z-I.z);if(R+=K,!r(W,X))continue;let Q=gv(g),B=a.get(g);B||a.set(g,B={p:[],n:[],u:[],m:Q});for(let[J,nt,lt]of[[I,-f,0],[I,f,0],[k,f,1],[I,-f,0],[k,f,1],[k,-f,1]])B.p.push(...E(J,nt,.045)),B.n.push(0,1,0),B.u.push(nt<0?0:1,(R-K+K*lt)/Q.userData.P);for(let J of[-1,1])for(let nt=1;nt<S.length;nt++){let[lt,mt]=S[nt-1],[ut,Rt]=S[nt],Ct=[E(I,lt*J,mt),E(k,lt*J,mt),E(k,ut*J,Rt),E(I,ut*J,Rt)];J>0&&Ct.reverse(),o.quad(...Ct,b[nt-1])}let V=S[S.length-1];o.quad(E(I,-V[0],V[1]),E(I,V[0],V[1]),E(k,V[0],V[1]),E(k,-V[0],V[1]),af);for(let J of[-1,1])F(I,k,J,!0)}if(y)for(let L=1;L<u.length;L++){let I=W=>{let X=u[Math.max(0,W-1)],K=u[Math.min(u.length-1,W+1)],Q=Math.hypot(K[0]-X[0],K[1]-X[1])||1;return{x:u[W][0],z:u[W][1],y:p[W],tx:(K[0]-X[0])/Q,tz:(K[1]-X[1])/Q}},k=(u[L-1][2]+u[L][2])/2;if((k<0&&k>-26||k>x&&k<x+26)&&r((u[L-1][0]+u[L][0])/2,(u[L-1][1]+u[L][1])/2))for(let W of[-1,1])F(I(L-1),I(L),W,!1)}let D=L=>{let I=1;for(;I<M.length-1&&M[I].s<L;)I++;let k=M[I-1],W=M[I],X=(L-k.s)/(W.s-k.s||1);return{x:k.x+(W.x-k.x)*X,z:k.z+(W.z-k.z)*X,y:k.y+(W.y-k.y)*X,tx:W.tx,tz:W.tz}};if(!A)for(let[L,I]of[[0,-1],[x,1]]){let k=D(L);if(!r(k.x,k.z))continue;let W=Math.atan2(-k.tz,k.tx),X=Math.max(1.5,Math.min(9,k.y-this.ter(k.x,k.z)+6)),K=1,Q=[k.x+k.tx*I*.35-n,k.z+k.tz*I*.35-s];if(o.box(Q[0],k.y-.4-X/2,Q[1],K,X,2*v-.1,na,W),!_)for(let B of[-1,1]){let V=Math.min(5,1.8+X*.4),J=(v-.2)*B,nt=k.x+k.tx*I*(V/2+.6)-k.tz*J-n,lt=k.z+k.tz*I*(V/2+.6)+k.tx*J-s;o.box(nt,k.y-1.35,lt,V,3,.38,Pr,W)}}let T=A?M[0].s:0,P=A?M[M.length-1].s-T:x,C=P>24?Math.round(P/(x>150?34:19)):0;for(let L=1;L<C;L++){let I=null;for(let V of[0,2,-2,4,-4,6,-6,8,-8]){let J=D(T+P*L/C+V);if(!(l&&l.near(J.x,J.z,v+5)<(v>4?v*.55:1)+2.9||h.pod.some(nt=>Math.hypot(nt.x-J.x,nt.z-J.z)<nt.w/2+2.2))){I=J;break}}if(!I||!r(I.x,I.z))continue;let k=Math.atan2(-I.tz,I.tx),W=I.y-(_?.55:m),X=this.ter(I.x,I.z)-1.5;if(W-X<2)continue;if(_){o.rod([I.x-n,X,I.z-s],[I.x-n,W,I.z-s],.2,ia,8);continue}let Q=v-1.35;o.box(I.x-n,W-.45,I.z-s,1.3,.9,2*Q+.4,Pr,k);let B=v>4.2?v>6.8?[-.62,0,.62]:[-.55,.55]:[0];for(let V of B){let J=I.x-I.tz*V*Q-n,nt=I.z+I.tx*V*Q-s;o.rod([J,X,nt],[J,W-.8,nt],B.length>1?.5:.65,na,14)}}}let c=(h,u)=>{let p=new se(h,u);p.castShadow=p.receiveShadow=!0,p.userData.most=1,t.add(p)};o.empty||c(o.build(),this.land.deckM);for(let h of a.values()){let u=new re;u.setAttribute("position",new It(h.p,3)),u.setAttribute("normal",new It(h.n,3)),u.setAttribute("uv",new It(h.u,2)),c(u,h.m)}}};var wt=200,cf=4.7,Js=30,Vn=14,ra=150,Fe={uSun:{value:new Y(0,1,0)},uSunC:{value:new Ft},uZen:{value:new Ft},uHor:{value:new Ft},uT:{value:0},uNight:{value:0},uSvit:{value:.4},uHole:{value:0},uOsmK:{value:1},uCam:{value:new Y},uDet:{value:null},...qs,uFa:{value:null},uFb:{value:null},uFc:{value:new Qt}},pf="float cshade(vec2 p){ vec2 q=p*0.00085+vec2(uT*0.006,uT*0.0025); return mix(1.0,0.70,smoothstep(0.50,0.68,mtN(q)*0.65+mtN(q*2.7+7.0)*0.35)*(1.0-uNight)); }",mf=`
vec3 waterCol(vec3 wp, vec3 vd){ vec2 q=wp.xz; float t=uT; vec2 n=vec2(mtN(q*0.9+t*0.7)-0.5,mtN(q*0.9+31.0-t*0.6)-0.5)*0.10+vec2(mtN(q*0.13+t*0.2)-0.5,mtN(q*0.13+9.0)-0.5)*0.08;
  vec3 N=normalize(vec3(n.x,1.0,n.y)), R=reflect(vd,N); float f=0.03+0.97*pow(1.0-max(dot(-vd,N),0.0),5.0);
  vec3 sk=mix(uHor,uZen,pow(clamp(R.y,0.0,1.0),0.6)); vec3 c=mix(vec3(0.018,0.045,0.045)*(1.0-uNight*0.9),sk,clamp(f,0.0,0.85));
  return c+uSunC*pow(max(dot(R,uSun),0.0),260.0)*6.0*(1.0-uNight); }`,Xc="uniform vec3 uSun,uSunC,uZen,uHor,uCam; uniform float uT,uNight,uHole,uSvit; uniform sampler2D uDet;",xv=new Me(1e7,1e7,1e7,1e7);function vv(i,t,e,n){let s=new ze({map:i}),r=[],o=[];for(let a=0;a<8;a++){let l=e[a];r.push(l?new Me(l[0],l[1],l[2],l[3]):xv),o.push(l?Math.min(l[4],l[5]):1e6)}return s.userData.mask={value:t},s.onBeforeCompile=a=>{n&&(a.uniforms.uOsm={value:n}),Object.assign(a.uniforms,Fe,{uMask:s.userData.mask,uTa:{value:r},uTh:{value:o}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying float vNy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.0)).xyz; vNy=normal.y;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying float vNy; uniform sampler2D uMask; uniform vec4 uTa[8]; uniform float uTh[8];`+(n?" uniform sampler2D uOsm; uniform float uOsmK;":"")+Xc+yn+xi+mf+pf+" float gWater;").replace("#include <map_fragment>",`if(uTh[0]<1e5) for(int i=0;i<8;i++){ if(uTh[i]>1e5) break; vec2 a=uTa[i].xy,d=uTa[i].zw-a; float k=clamp(dot(vW.xz-a,d)/dot(d,d),-0.12,1.12); if(distance(a+d*k,vW.xz)<3.3 && vW.y>uTh[i]-1.2 && vW.y<uTh[i]+7.2) discard; }
        vec4 mk=texture2D(uMask,vMapUv); vec3 cc=texture2D(map,vMapUv).rgb; float gd=length(vViewPosition);
        float g1=texture2D(uDet,vW.xz/2.5).r, g2=texture2D(uDet,vW.zx/11.0).r, det=mix(g1*g2*2.1,1.0,smoothstep(40.0,500.0,gd)*0.75);
        float mr=smoothstep(0.6,0.9,mk.r), hard=(1.0-mr)*(1.0-mk.b); vec3 md=meadow(vW.xz); cc*=0.86+0.28*mtN(vW.xz*0.07);
        vec3 c0=texture2D(map,vMapUv).rgb; float ces=hard*(1.0-smoothstep(0.012,0.035,max(c0.r,max(c0.g,c0.b))-min(c0.r,min(c0.g,c0.b)))), pole=step(0.2,mk.r)*(1.0-step(0.56,mk.r));
        diffuseColor.rgb=mix(cc*mix(det,mix(0.9+0.2*g1,1.0,0.3),hard*0.75),mix(cc,md,0.82)*det,mr)*(1.0-0.28*uMok*hard);
        float sk=sneh(vW,vNy)*mix(1.0,0.22+0.3*smoothstep(0.45,0.7,g2),ces); sk*=mix(1.0,mix(0.62,1.0,smoothstep(0.55,1.15,det)),smoothstep(120.0,20.0,gd)*(0.35+0.65*pole));
        diffuseColor.rgb=mix(diffuseColor.rgb,SNF*(0.93+0.09*g2),sk)*cshade(vW.xz); gWater=smoothstep(0.45,0.6,mk.g);`+(n?" { vec4 os=texture2D(uOsm,vMapUv); float ok=uOsmK*os.a; diffuseColor.rgb=mix(diffuseColor.rgb,os.rgb,ok); gWater*=1.0-ok; }":"")).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,waterCol(vW,normalize(vW-cameraPosition)),gWater);
#include <opaque_fragment>`)},s}function yv(){let i=new ze;return i.onBeforeCompile=t=>{Object.assign(t.uniforms,Fe),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.0)).xyz; vN2=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vN2; uniform sampler2D uFa,uFb; uniform vec2 uFc;`+Xc+yn+xi+mf+pf+" float gW;").replace("#include <color_fragment>",`float dc=distance(vW.xz,uCam.xz); if(dc<uHole) discard; vec2 q=vW.xz-uFc; float al=vW.y+uAlt;
        vec2 ua=q/18000.0+0.5, ub=q/72000.0+0.5; ua.y=1.0-ua.y; ub.y=1.0-ub.y; float e=max(abs(q.x),abs(q.y)); vec3 fc=mix(texture2D(uFa,ua).rgb,texture2D(uFb,ub).rgb,smoothstep(8200.0,8900.0,e));
        gW=smoothstep(0.35,0.6,fc.b-max(fc.r,fc.g)); fc=mix(fc,vec3(0.03,0.06,0.06),gW);
        float n1=mtN(vW.xz*0.004),n2=mtN(vW.xz*0.017),n3=mtN(vW.xz*0.06),n4=mtN(vW.xz*0.19); float nn=n1*0.45+n2*0.3+n3*0.25, wd=1.0-smoothstep(0.035,0.07,fc.g); 
        fc*=mix(0.80+0.40*nn,0.55+0.95*mix(n4,n3,smoothstep(3000.0,9000.0,dc)),wd);
        { float g=dot(fc,vec3(0.3,0.6,0.1)), li=wd*smoothstep(0.42,0.6,n2*0.6+n3*0.4); fc=mix(fc,vec3(1.06,0.94,0.66)*g,uRok.x*(1.0-gW)*mix(0.45,li*0.8,wd)); fc=mix(fc,vec3(2.3,1.15,0.3)*g,uRok.y*li*0.8); fc=mix(fc,vec3(0.7,1.25,0.36)*g,uRok.z*(1.0-wd)*(1.0-gW)*0.35); }
        fc=mix(fc,vec3(0.14,0.155,0.055)*(0.7+0.6*nn),smoothstep(1480.0,1640.0,al+nn*160.0)*(1.0-gW)); float st=smoothstep(0.80,0.62,vN2.y);
        fc=mix(fc,vec3(0.23,0.225,0.21)*(0.55+0.9*n3),max(st*smoothstep(900.0,1500.0,al),smoothstep(1850.0,2150.0,al+nn*200.0))); fc=mix(fc,vec3(0.72,0.75,0.8),smoothstep(0.62,0.8,n2*0.5+n3*0.5)*smoothstep(2050.0,2350.0,al)*0.8); fc=mix(fc,SNF*(0.9+0.16*n3),snehN(nn*0.6+n4*0.4,vW.y)*mix(1.0,0.42+0.2*n4,wd)*mix(1.0,0.7,st)*(1.0-gW)); diffuseColor.rgb=fc*cshade(vW.xz);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,waterCol(vW,normalize(vW-cameraPosition)),gW);
#include <opaque_fragment>`)},i}function _v(){let i=[],t=[],e=[],n=(c,h,u,p,x)=>{let d=[h[0]-c[0],h[1]-c[1],h[2]-c[2]],g=[p[0]-c[0],p[1]-c[1],p[2]-c[2]],m=[d[1]*g[2]-d[2]*g[1],d[2]*g[0]-d[0]*g[2],d[0]*g[1]-d[1]*g[0]],f=Math.hypot(...m)||1;for(let v of[c,h,u,c,u,p])i.push(...v),t.push(m[0]/f,m[1]/f,m[2]/f),e.push(x)};n([-5.5,0,4.2],[5.5,0,4.2],[5.5,4.6,4.2],[-5.5,4.6,4.2],0),n([5.5,0,-4.2],[-5.5,0,-4.2],[-5.5,4.6,-4.2],[5.5,4.6,-4.2],0),n([5.5,0,4.2],[5.5,0,-4.2],[5.5,4.6,-4.2],[5.5,4.6,4.2],0),n([-5.5,0,-4.2],[-5.5,0,4.2],[-5.5,4.6,4.2],[-5.5,4.6,-4.2],0),n([-5.5,4.6,4.2],[5.5,4.6,4.2],[5.5,7.6,0],[-5.5,7.6,0],1),n([5.5,4.6,-4.2],[-5.5,4.6,-4.2],[-5.5,7.6,0],[5.5,7.6,0],1),n([5.5,4.6,4.2],[5.5,4.6,-4.2],[5.5,7.6,0],[5.5,7.6,0],0),n([-5.5,4.6,-4.2],[-5.5,4.6,4.2],[-5.5,7.6,0],[-5.5,7.6,0],0);let l=new ze;return l.onBeforeCompile=c=>{Object.assign(c.uniforms,Fe),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ia; attribute vec4 ib; attribute float ro; uniform float uHole,uNight,uSvit; uniform vec3 uCam; varying vec3 vC; varying float vL;`+yn+xi).replace("#include <beginnormal_vertex>","float cr=cos(ia.w),sr=sin(ia.w); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);").replace("#include <begin_vertex>","vec3 w0=(modelMatrix*vec4(ia.xyz,1.0)).xyz; vec3 t=position*vec3(ib.w,1.0,ib.w); vec3 transformed=vec3(t.x*cr-t.z*sr,t.y,t.x*sr+t.z*cr)+ia.xyz; if(distance(w0.xz,uCam.xz)<uHole) transformed=ia.xyz; vC=ro>0.5?vec3(0.25,0.08,0.05)*(0.7+ib.x*0.6):vec3(0.62,0.57,0.47)*(0.75+ib.y*0.4); if(ro>0.5) vC=mix(vC,SNF,sneh(w0,1.0)*0.9); vL=ro<0.5?step(1.0-uSvit*1.2,fract(ib.x*17.3+ib.y*5.7+normal.x*0.37+normal.z*0.21))*step(0.4,uNight):0.0;"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC; varying float vL;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;").replace("#include <opaque_fragment>",`outgoingLight+=vec3(1.0,0.62,0.28)*0.42*vL;
#include <opaque_fragment>`)},{p:new It(i,3),n:new It(t,3),c:new It(e,1),m:l}}function Mv(){let i=new ze({vertexColors:!0});return i.onBeforeCompile=t=>{Object.assign(t.uniforms,Fe),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 wuv; varying vec3 vU; varying vec4 vWs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=wuv; vWs=vec4((modelMatrix*vec4(position,1.0)).xyz,normal.y);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vU; varying vec4 vWs;`+Xc+yn+xi+" float gLit; vec3 gCol=vec3(1.0,0.66,0.3);").replace("#include <color_fragment>",`#include <color_fragment>
        gLit=0.0; diffuseColor.rgb*=0.9+0.2*mtN(vU.xy*vec2(1.3,2.1)+vU.z);
        if(vU.z>0.5){ vec2 c=vec2(vU.x/2.9,(vU.y-0.35)/2.95), f=fract(c), id=floor(c); float fw=length(vViewPosition);
          if(id.y>=0.0){ float a=step(abs(f.x-0.5),0.21)*step(abs(f.y-0.5),0.24), b=step(abs(f.x-0.5),0.17)*step(abs(f.y-0.5),0.205); b*=1.0-step(abs(f.x-0.5),0.012)*step(fw,60.0);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.72),a); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.035,0.05,0.062),b); float hl=mtH(id+vU.z*7.3); gLit=b*step(1.0-uSvit,hl)*step(0.4,uNight); float fr=fract(hl*57.0); gCol=fr<0.62?vec3(1.0,0.66,0.3):fr<0.88?vec3(1.0,0.83,0.58):vec3(0.45,0.62,1.0)*(0.7+0.3*mtH(vec2(floor(uT*3.0),hl))); gCol*=0.6+0.7*fract(hl*131.0); gCol*=0.75+0.5*f.y; }
          diffuseColor.rgb*=mix(0.62,1.0,smoothstep(0.0,0.35,vU.y)); }
        else diffuseColor.rgb*=0.9+0.2*step(0.5,fract(vU.y*2.6));
        diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vWs.xyz,vWs.w)*0.95);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,gCol*0.95,gLit);
#include <opaque_fragment>`)},i}var oa=class{constructor(t,e,n,s){this.scene=t,this.net=e,this.world=n,this.ch=new Map,this.range=1400,this.dens=1,Fe.uDet.value=s,this.wall=Mv(),this.deckM=n.m.stat,this.seg=new Map,this.coarse=[],this.miss=999,this.cc=document.createElement("canvas"),this.cm=document.createElement("canvas"),this.jobs=0,this.farInit(),this.fh=_v(),this.extra=null,this.over=[],this.full=!1,this.mosty=new sa(this)}origin(t){this.reset(),this.mosty.reset(),this.t=new $o(t),Yu((e,n)=>of(t.lat-n/t.ky,t.lon+e/t.kx)),this.seg=new Map,this.coarse=[],Fe.uAlt.value=t.h0,this.far.visible=!1;for(let e of[this.farT,this.farH])e&&(e.visible=!1);this.fC=this.fJob=null,this.miss=999}add(t){for(let e of t)for(let n=1;n<e.length;n++){let s=e[n-1],r=e[n],o=[s[0],s[1],r[0],r[1],s[5],r[5],s[6]&&s[6]===r[6]?s[6]:0],a=Math.floor((s[0]+r[0])/2/50)+","+Math.floor((s[1]+r[1])/2/50);this.seg.has(a)||this.seg.set(a,[]),this.seg.get(a).push(o),n%12===1&&this.coarse.push([s[0],s[1],s[5]])}}segs(t,e,n,s){let r=[],o=a=>Math.floor(a/50);for(let a=o(t)-1;a<=o(n)+1;a++)for(let l=o(e)-1;l<=o(s)+1;l++){let c=this.seg.get(a+","+l);c&&r.push(...c)}return r}conform(t,e,n,s,r){let o=-1e9,a=1e9,l=1e9,c=0;for(let h=0;h<s.length;h++){let u=s[h];if(u[6]===2)continue;let p=u[2]-u[0],x=u[3]-u[1],d=((t-u[0])*p+(e-u[1])*x)/(p*p+x*x||1e-9);d=d<0?0:d>1?1:d;let g=u[0]+p*d-t,m=u[1]+x*d-e,f=g*g+m*m;if(f>Js*Js)continue;let v=Math.sqrt(f),y=u[4]+(u[5]-u[4])*d+hn,_=Math.max(0,v-cf)/1.6;if(u[6]){v<5&&y-1.3<a&&(a=y-1.3);continue}y-_>o&&(o=y-_),y+_<a&&(a=y+_),v<l&&(l=v,c=y)}if(r)for(let h of r){let u=Math.max(0,Math.hypot(t-h.c[0],e-h.c[1])-h.r-1.5),p=h.y+hn;u<12&&(o=Math.max(o,p-u/1.6),a=Math.min(a,p+u/1.6))}return o>a?l<cf+1.5?c:(o+a)/2:n<o?o:n>a?a:n}demGrid(t,e,n,s){let r=this.t,o=new Float32Array(s*s),a=512,l=r.tx(t,Vn)*a-.5,c=r.tx(t+n*(s-1),Vn)*a-.5,h=r.ty(e,Vn)*a-.5,u=r.ty(e+n*(s-1),Vn)*a-.5,p=null,x=null,d=(g,m)=>{let f=Math.floor(g/a),v=Math.floor(m/a),y=f*65536+v;if(y!==p){p=y;let M=r.d.get(Vn+"/"+f+"/"+v);x=M&&M.ok===1?M.data:null}if(!x)return NaN;let _=g-f*a,A=m-v*a;return x.up?x.at(_,A):x.h[A*a+_]};for(let g=0;g<s;g++){let m=h+(u-h)*g/(s-1),f=Math.floor(m),v=m-f;for(let y=0;y<s;y++){let _=l+(c-l)*y/(s-1),A=Math.floor(_),M=_-A,E=(d(A,f)*(1-M)+d(A+1,f)*M)*(1-v)+(d(A,f+1)*(1-M)+d(A+1,f+1)*M)*v;if(E!==E){let w=t+n*y,S=e+n*g,b=1e18;E=0;for(let R of this.coarse){let F=(R[0]-w)**2+(R[1]-S)**2;F<b&&(b=F,E=R[2]+hn)}}o[g*s+y]=E}}return o}need(t,e){let n=this.t,s=Math.floor(n.tx(t*wt-ra,Vn)),r=Math.floor(n.tx(t*wt+wt+ra,Vn)),o=Math.floor(n.ty(e*wt-ra,Vn)),a=Math.floor(n.ty(e*wt+wt+ra,Vn)),l=[];for(let c=s;c<=r;c++)for(let h=o;h<=a;h++)l.push([n.vec(Vn,c,h),n.dem(Vn,c,h)]);return l}build(t,e,n){let s=this.need(t,e);if(s.some(([V,J])=>!V.ok||!J.ok))return null;let r=t*wt,o=e*wt,a=s.filter(([V])=>V.ok===1).map(([V])=>V.data).concat(this.extra?[this.extra]:[]),l=this.segs(r-Js,o-Js,r+wt+Js,o+wt+Js),c=t+","+e,h=this.ch.get(c),u=this.world.buildings.filter(V=>Math.abs(V.c[0]-r-wt/2)<wt/2+V.r+15&&Math.abs(V.c[1]-o-wt/2)<wt/2+V.r+15),p=this.bezCiest?[]:this.mosty.okolo(s.map(([V])=>V),r,o,r+wt,o+wt),x=new cn;x.position.set(r,0,o);let d=(l.length||p.length)&&n<2?n?5:2.5:n===2?20:n||!this.full?10:5,g=wt/d+1,m=g+2,f=this.demGrid(r-d,o-d,d,m);if(d<6){let V=f.slice();for(let J=1;J<m-1;J++)for(let nt=1;nt<m-1;nt++){let lt=J*m+nt;V[lt]=(f[lt]*4+(f[lt-1]+f[lt+1]+f[lt-m]+f[lt+m])*2+f[lt-m-1]+f[lt-m+1]+f[lt+m-1]+f[lt+m+1])/16}f=V}if(p.length)for(let V=0;V<m;V++)for(let J=0;J<m;J++)f[V*m+J]=this.mosty.teren(r+(J-1)*d,o+(V-1)*d,f[V*m+J],p);if(l.length||u.length)for(let V=0;V<m;V++)for(let J=0;J<m;J++)f[V*m+J]=this.conform(r+(J-1)*d,o+(V-1)*d,f[V*m+J],l,u);let v=[],y=[],_=[],A=[],M=1e9,E=-1e9,w=(V,J,nt)=>{let lt=(J+1)*m+V+1,mt=f[lt],ut=f[lt-1]-f[lt+1],Rt=f[lt-m]-f[lt+m],Ct=Math.hypot(ut,2*d,Rt);v.push(V*d,mt-nt,J*d),y.push(ut/Ct,2*d/Ct,Rt/Ct),_.push(V*d/wt,1-J*d/wt),mt<M&&(M=mt),mt>E&&(E=mt)};for(let V=0;V<g;V++)for(let J=0;J<g;J++)w(J,V,0);for(let V=0;V<g-1;V++)for(let J=0;J<g-1;J++){let nt=V*g+J,lt=nt+1,mt=nt+g,ut=mt+1;J+V&1?A.push(nt,mt,lt,lt,mt,ut):A.push(nt,mt,ut,nt,ut,lt)}let S=n?9:4,b=V=>{let J=v.length/3;for(let nt=0;nt<g;nt++){let[lt,mt]=V(nt);if(w(lt,mt,0),w(lt,mt,S),nt){let ut=J+2*nt;A.push(ut-2,ut-1,ut,ut,ut-1,ut+1,ut-2,ut,ut-1,ut,ut+1,ut-1)}}};b(V=>[V,0]),b(V=>[V,g-1]),b(V=>[0,V]),b(V=>[g-1,V]);let R=new re;R.setAttribute("position",new It(v,3)),R.setAttribute("normal",new It(y,3)),R.setAttribute("uv",new It(_,2)),R.setIndex(A);let F=(this.full?[1024,512,256]:[512,256,128])[n],D=V=>{let J=document.createElement("canvas");return J.width=J.height=V,J},T=D(F),P=D(F>>1),C=T.getContext("2d"),L=P.getContext("2d",{willReadFrequently:!0}),I=l.filter(V=>!V[6]).map(V=>[V]);L.setTransform(1,0,0,1,0,0),$u(C,bv(L,.5),F,r,o,wt,this.bezCiest?a.map(V=>({...V,transportation:[]})):a,I,n===0);let k=L.getImageData(0,0,F>>1,F>>1).data,W=(V,J)=>{let nt=new qe(V);return J&&(nt.colorSpace=_e),nt.anisotropy=8,nt.wrapS=nt.wrapT=li,nt},X=this.osm?this.osm(t,e,n):null,K=vv(W(T,!0),W(P,!1),this.mouths(l),X),Q=new se(R,K);Q.receiveShadow=!0,x.add(Q);let B={G:x,osm:X,cx:t,cz:e,lod:n,g:f,m,st:d,mk:k,ms:F>>1,mat:K,geo:R,mn:M,mx:E,trees:null,hs:[],po:a.flatMap(V=>(V.landcover||[]).filter(J=>J.t===3&&J.c==="farmland"&&J.x1>r&&J.x0<r+wt&&J.z1>o&&J.z0<o+wt).map(J=>({x0:J.x0,x1:J.x1,z0:J.z0,z1:J.z1,r:J.r[0],an:zc(J),f:J})))};return h?(B.trees=h.trees,B.imp=h.imp,B.bld=h.bld,B.hs=h.hs,B.lp=h.lp,B.bal=h.bal,B.mo=h.mo,h.imp&&x.add(h.imp),h.bld&&x.add(h.bld),this.drop(h,!0)):this.objects(B,a,l,u,p),this.ch.set(c,B),this.scene.add(x),B}drop(t,e){this.scene.remove(t.G),t.geo.dispose(),t.mat.map.dispose(),t.mat.userData.mask.value.dispose(),t.mat.dispose(),t.osm&&t.osm.dispose(),e||(t.imp&&t.imp.geometry.dispose(),t.bld&&t.bld.traverse(n=>{n.geometry&&n.geometry.dispose()}))}at(t,e){let n=Math.floor(t/wt),s=Math.floor(e/wt),r=this.ch.get(n+","+s);if(!r)return null;let o=(t-n*wt)/r.st+1,a=(e-s*wt)/r.st+1,l=Math.floor(o),c=Math.floor(a),h=o-l,u=a-c,p=r.g,x=r.m,d=c*x+l,g=(p[d]*(1-h)+p[d+1]*h)*(1-u)+(p[d+x]*(1-h)+p[d+x+1]*h)*u,m=r.ms,f=(Math.min(m-1,Math.floor((e-s*wt)/wt*m))*m+Math.min(m-1,Math.floor((t-n*wt)/wt*m)))*4;return[g,r.mk[f],r.mk[f+1],r.mk[f+2]]}riadky(t,e){let n=this.ch.get(Math.floor(t/wt)+","+Math.floor(e/wt));if(!n||!n.po)return null;let s=1e9,r=null;for(let o of n.po){if(t<o.x0-15||t>o.x1+15||e<o.z0-15||e>o.z1+15)continue;let a=o.r,l=!1;for(let h=0;h<a.length-2;h+=2)a[h+1]>e!=a[h+3]>e&&t<(a[h+2]-a[h])*(e-a[h+1])/(a[h+3]-a[h+1])+a[h]&&(l=!l);if(l)return o.an;let c=Math.hypot((o.x0+o.x1)/2-t,(o.z0+o.z1)/2-e);c<s&&(s=c,r=o.an)}return r}kraj(t,e,n){let s=this.t;return rf(s.lat0-e/s.ky,s.lon0+t/s.kx,n+s.h0,Math.sin(t*.0017+1.1)*.6+Math.cos(e*.0021+t*6e-4)*.4)}y(t,e,n=0){let s=this.at(t,e);return s?s[0]:n}objects(t,e,n,s,r=[]){let{cx:o,cz:a}=t,l=o*wt,c=a*wt,h=vn(Se(o,a)+5),u=o+","+a;this.ch.set(u,t);let p=(D,T)=>D>=l&&D<l+wt&&T>=c&&T<c+wt,x=[],d=(D,T,P)=>{for(let C of n){if(C[6]===2)continue;let L=C[2]-C[0],I=C[3]-C[1],k=((D-C[0])*L+(T-C[1])*I)/(L*L+I*I||1e-9);if(k=k<0?0:k>1?1:k,Math.hypot(C[0]+L*k-D,C[1]+I*k-T)<P)return!0}for(let C of s)if(Math.hypot(C.c[0]-D,C.c[1]-T)<C.r+5)return!0;return!1},g=(D,T,P,C,L)=>{if(!p(D,T))return;let I=this.at(D,T);if(I[2]>90||L&&I[1]<90||d(D,T,P===4?7.5:10))return;let k=h()*6.28,W=.78+h()*.4;this.up&&this.up.skr("strom",D,T)||r.length&&this.mosty.naMoste(r,D,T)||x.push([D,I[0]-.12,T,P,C,k,W])},m=7.4/Math.sqrt(this.dens),f=this.world.blocked(l+wt/2,c+wt/2,wt*.75);for(let D=0;D<wt/m;D++)for(let T=0;T<wt/m;T++){let P=l+(T+.1+h()*.8)*m,C=c+(D+.1+h()*.8)*m;if(!p(P,C)){h();continue}let L=this.at(P,C);if(L[3]<150)continue;let I=this.kraj(P,C,L[0]),k=(Math.sin(P*.006+1.3)+Math.cos(C*.0075))*.29+.5<I.p,W=this.at(P+(h()-.5)*14,C+(h()-.5)*14);W&&W[3]<100&&h()<.5?g(P,C,4,.7+h()*.8):g(P,C,h()<(k?.6+.4*I.p:.3*I.p)?I.i[h()*I.i.length|0]:I.l[h()*I.l.length|0],(k?.85:.8)+h()*.65)}if(h()<.45){let D=l+h()*wt,T=c+h()*wt,P=1+Math.floor(h()*h()*8),C=this.kraj(D,T,this.y(Math.min(l+wt-.1,D),Math.min(c+wt-.1,T))),L=C.m[h()*C.m.length|0];for(let I=0;I<P*2;I++){let k=h()*6.28,W=h()*(4+P*2.4);g(D+Math.cos(k)*W,T+Math.sin(k)*W,I<P?h()<.6?L:C.m[h()*C.m.length|0]:C.p===1?13:4,.6+h()*.6,!0)}}let v=[],y=this.kraj(l+100,c+100,this.y(l+100,c+100)),_=y.m[Se(o>>2,a>>2)%y.m.length];for(let D of t.po)for(let T of Fc(D.f,l,c,wt)){let P=(C,L)=>[C*T.ca-L*T.sa,C*T.sa+L*T.ca];for(let C=T.x+5;C<T.x+T.L;C+=9){let L=Se(Math.round(C),Math.round(T.z));if(L%100<(T.h%4?9:34)){let[I,k]=P(C,T.z+.6);p(I,k)&&this.at(I,k)[1]>60&&g(I,k,L%11?4:y.m[L%y.m.length],L%11?.5+L%70/100:.6+L%50/100)}}if(T.id>=0&&ki[T.id][4]==="balik")for(let C=T.x+20;C<T.x+T.L-15;C+=34)for(let L=T.z+14;L<T.z+T.W-10;L+=26){let I=Se(Math.round(C)+3,Math.round(L));if(I%10>5)continue;let[k,W]=P(C+I%12,L+(I>>4)%9);p(k,W)&&Math.abs(this.at(k,W)[1]-64-T.id*8)<3&&!d(k,W,9)&&v.push([k,this.at(k,W)[0],W,I%314/100])}}let A=new Set;for(let D of e)for(let T of D.waterway||[])if(!(T.t!==2||T.b==="tunnel"||T.c==="drain"||T.x1<l||T.x0>l+wt||T.z1<c||T.z0>c+wt))for(let P of T.r)for(let C=2;C<P.length;C+=2){let L=P[C]-P[C-2],I=P[C+1]-P[C-1],k=Math.hypot(L,I);for(let W=0;W<k;W+=7)for(let X of[-1,1]){let K=Se(Math.round(P[C-2]+W),Math.round(P[C-1])*X),Q=P[C-2]+L*W/k-I/k*X*(3.5+K%5+(T.c==="river"?14:0)),B=P[C-1]+I*W/k+L/k*X*(3.5+K%5+(T.c==="river"?14:0));K%10<6&&g(Q,B,K%3?4:y.v[(K>>>3)%y.v.length],.6+K%60/100)}}for(let D of e)for(let T of D.transportation||[]){if(T.t!==2||T.b||!(we[T.c]>=5&&we[T.c]<=8)||T.x1<l||T.x0>l+wt||T.z1<c||T.z0>c+wt||Se(Math.round(T.r[0][0]/400),Math.round(T.r[0][1]/400))%5>1)continue;let P=we[T.c]/2+3.2;for(let C of T.r){let L=4;for(let I=2;I<C.length;I+=2){let k=C[I]-C[I-2],W=C[I+1]-C[I-1],X=Math.hypot(k,W)||1;for(;L<X;L+=_===8?9:14)for(let K of[-1,1]){let Q=C[I-2]+k*L/X-W/X*P*K,B=C[I-1]+W*L/X+k/X*P*K,V=Se(Math.round(Q),Math.round(B));V%8&&p(Q,B)&&this.at(Q,B)[3]<100&&g(Q,B,_,.7+V%35/100,!0)}L-=X}}}let M={p:[],n:[],c:[],u:[]},E=[];for(let D of e)for(let T of D.poi||[])E.push([T.r[0][0],T.r[0][1]]);for(let D of e)for(let T of D.building||[]){if(T.t!==3||T.x1<l||T.x0>l+wt||T.z1<c||T.z0>c+wt)continue;let P=T.r[0],C=P.length/2-1;if(C<3)continue;let L=0,I=0;for(let Q=0;Q<C;Q++)L+=P[2*Q]/C,I+=P[2*Q+1]/C;if(!p(L,I))continue;let k=Math.round(L)+","+Math.round(I);if(A.has(k)||(A.add(k),this.world.buildings.some(Q=>Math.hypot(Q.c[0]-L,Q.c[1]-I)<Q.r+3)||d(L,I,5)||f&&f(L,I,1)))continue;{let Q=[];for(let B=0;B<C;B++)Q.push([P[2*B],P[2*B+1]]);if(this.world.podBudovou(Q,!0))continue}if(this.up&&this.up.skr("dom",L,I))continue;let W=this.over.find(Q=>Math.hypot(Q.x-L,Q.z-I)<5),X=wv(M,P,C,W&&W.h?W.h:T.h||5,L,I,l,c,(Q,B)=>this.at(Math.min(l+wt-.01,Math.max(l,Q)),Math.min(c+wt-.01,Math.max(c,B)))[0],y,E.some(Q=>Q[0]>T.x0-3&&Q[0]<T.x1+3&&Q[1]>T.z0-3&&Q[1]<T.z1+3),W&&W.farba);X&&t.hs.push({g:P,n:C,ax:L,az:I,top:X,x0:T.x0,x1:T.x1,z0:T.z0,z1:T.z1});let K=Se(Math.round(L),Math.round(I));if(K%3===0&&x.length<4e3){let Q=K%628/100,B=11+K%7;g(L+Math.cos(Q)*B,I+Math.sin(Q)*B,K%5?y.o[(K>>>3)%y.o.length]:4,.5+K%40/100)}}t.bal=v;for(let[D,T,P,C]of v){let L=Math.cos(C),I=Math.sin(C),k=.72,W=.62,X=12,K=(B,V)=>{let J=B/X*6.2832,nt=Math.cos(J)*k;return[D-l+nt*L-V*W*I,T+k-.05+Math.sin(J)*k,P-c+nt*I+V*W*L]},Q=(B,V,J,nt,lt)=>{for(let mt of[B,V,J])M.p.push(...mt),M.n.push(...nt),M.c.push(...lt),M.u.push(0,.1,0)};for(let B=0;B<X;B++){let V=(B+.5)/X*6.2832,J=[Math.cos(V)*L,Math.sin(V),Math.cos(V)*I],nt=K(B,-1),lt=K(B+1,-1),mt=K(B+1,1),ut=K(B,1);Q(nt,mt,lt,J,[.5,.39,.17]),Q(nt,ut,mt,J,[.5,.39,.17]);for(let Rt of[-1,1]){let Ct=[D-l-Rt*W*I,T+k-.05,P-c+Rt*W*L],Zt=K(B,Rt),q=K(B+1,Rt);Rt>0?Q(Ct,Zt,q,[-I,0,L],[.42,.32,.14]):Q(Ct,q,Zt,[I,0,-L],[.42,.32,.14])}}}let w=[];for(let D of e)for(let T of D.transportation||[])if(!(T.t!==2||T.b||!(we[T.c]>=4&&we[T.c]<=8)||T.x1<l||T.x0>l+wt||T.z1<c||T.z0>c+wt))for(let P of T.r){let C=Se(Math.round(P[0]),Math.round(P[1]))%30;for(let L=2;L<P.length;L+=2){let I=P[L]-P[L-2],k=P[L+1]-P[L-1],W=Math.hypot(I,k)||1;for(;C<W&&w.length<36;C+=38){let X=we[T.c]/2+1.3,K=P[L-2]+I*C/W-k/W*X,Q=P[L-1]+k*C/W+I/W*X;!p(K,Q)||d(K,Q,6)||w.some(B=>Math.hypot(B[0]-K,B[2]-Q)<24)||!t.hs.some(B=>K>B.x0-34&&K<B.x1+34&&Q>B.z0-34&&Q<B.z1+34)||t.hs.some(B=>K>B.x0-.6&&K<B.x1+.6&&Q>B.z0-.6&&Q<B.z1+.6)||w.push([K,this.at(K,Q)[0],Q,k/W,-I/W])}C-=W}}let S=(D,T)=>this.at(Math.min(l+wt-.01,Math.max(l,D)),Math.min(c+wt-.01,Math.max(c,T)))[0],b=this.up?w.filter(D=>!this.up.skr("lampa",D[0],D[2])):w,R=(t.lp=b).map(([D,T,P,C,L])=>{let I=(K,Q,B,V,J,nt,lt)=>{let mt=Math.abs(J-Q)>1;for(let[ut,Rt]of mt?[[lt,0],[0,lt],[-lt,0],[0,-lt]]:[[0,1],[0,-1]]){let Ct=mt?[Math.sign(ut),0,Math.sign(Rt)]:[0,Rt,0],Zt=mt?[[K+ut-Rt,Q,B+Rt+ut],[K+ut+Rt,Q,B+Rt-ut],[V+ut+Rt,J,nt+Rt-ut],[V+ut-Rt,J,nt+Rt+ut]]:[[K-L*lt,Q+Rt*lt,B+C*lt],[K+L*lt,Q+Rt*lt,B-C*lt],[V+L*lt,J+Rt*lt,nt-C*lt],[V-L*lt,J+Rt*lt,nt+C*lt]];for(let q of[0,1,2,0,2,3,2,1,0,3,2,0]){let ue=Zt[q];M.p.push(ue[0]-l,ue[1],ue[2]-c),M.n.push(...Ct),M.c.push(.2,.21,.22),M.u.push(0,.1,0)}}};I(D,T-.3,P,D,T+6,P,.055),I(D,T+6,P,D+C*1.3,T+6.15,P+L*1.3,.09);let k=D+C*1.3,W=P+L*1.3,X=9;return[k-l,T+6.02,W-c,[S(k-X,W-X),S(k+X,W-X),S(k+X,W+X),S(k-X,W+X)]]}),F=new cn;if(R.length&&F.add(Wo(R)),M.p.length){let D=new re;D.setAttribute("position",new It(M.p,3)),D.setAttribute("normal",new It(M.n,3)),D.setAttribute("color",new It(M.c,3)),D.setAttribute("wuv",new It(M.u,3));let T=new se(D,this.wall);T.castShadow=T.receiveShadow=!0,F.add(T)}r.length&&this.mosty.kresli(F,r,l,c,p),t.mo=r.filter(D=>{let T=D.B[D.B.length>>1];return p(T[0],T[1])}),F.children.length&&(t.bld=F,t.G.add(F)),t.trees=x,x.length&&(t.imp=this.trees.impostors(x,l,c),t.G.add(t.imp)),this.vrstvy&&(t.imp&&t.imp.layers.set(xn.stromy),t.bld&&t.bld.traverse(D=>D.layers.set(D.userData.most?0:xn.domy)))}mouths(t){let e=t.filter(a=>a[6]===2);if(!e.length)return e;let n=t.filter(a=>a[6]!==2),s=(a,l)=>n.some(c=>Math.hypot(c[0]-a,c[1]-l)<.5||Math.hypot(c[2]-a,c[3]-l)<.5),r=[];for(let a of e)s(a[0],a[1])&&r.push([a[0],a[1]]),s(a[2],a[3])&&r.push([a[2],a[3]]);let o=a=>Math.min(1e9,...r.map(l=>Math.hypot((a[0]+a[2])/2-l[0],(a[1]+a[3])/2-l[1])));return e.filter(a=>o(a)<130).sort((a,l)=>o(a)-o(l)).slice(0,8)}hit(t,e,n,s,r,o,a=1.3){let l=Math.min(t,s)-a,c=Math.max(t,s)+a,h=Math.min(n,o)-a,u=Math.max(n,o)+a,p=[];for(let g=Math.floor(l/wt);g<=Math.floor(c/wt);g++)for(let m=Math.floor(h/wt);m<=Math.floor(u/wt);m++){let f=this.ch.get(g+","+m);if(f)for(let v of f.hs)v.x1>l&&v.x0<c&&v.z1>h&&v.z0<u&&p.push(v)}for(let g of this.world.buildings)g.c[0]+g.r>l&&g.c[0]-g.r<c&&g.c[1]+g.r>h&&g.c[1]-g.r<u&&p.push(g.box||(g.box={g:g.pts.flat().concat(g.pts[0]),n:g.pts.length,top:g.y+Math.max(1,g.l)*3.5+5.5}));if(!p.length)return!1;let x=Math.hypot(s-t,r-e,o-n),d=Math.ceil(x/.8);for(let g=0;g<=d;g++){let m=g/d,f=t+(s-t)*m,v=e+(r-e)*m,y=n+(o-n)*m;for(let _ of p){if(v>_.top+.8)continue;let A=!1,M=!1,E=_.g;for(let w=0;w<_.n;w++){let S=E[2*w],b=E[2*w+1],R=E[2*w+2],F=E[2*w+3];b>y!=F>y&&f<(R-S)*(y-b)/(F-b)+S&&(A=!A);let D=R-S,T=F-b,P=Math.max(0,Math.min(1,((f-S)*D+(y-b)*T)/(D*D+T*T||1e-9)));Math.hypot(S+D*P-f,b+T*P-y)<a&&(M=!0)}if(A||M)return!0}}return!1}farInit(){let t=this.fN=401,e=new re,n=[];this.fU=new Float32Array(t);for(let s=0;s<t;s++){let r=s/(t-1)*2-1;this.fU[s]=Math.sign(r)*(7e3*Math.abs(r)+29e3*r*r)}e.setAttribute("position",new Ne(new Float32Array(t*t*3),3)),e.setAttribute("normal",new Ne(new Float32Array(t*t*3),3));for(let s=0;s<t-1;s++)for(let r=0;r<t-1;r++){let o=s*t+r;n.push(o,o+t,o+1,o+1,o+t,o+t+1)}e.setIndex(n),this.far=new se(e,yv()),this.far.frustumCulled=!1,this.far.visible=!1,this.scene.add(this.far),this.fC=null,this.fJob=null}farUpdate(t,e){if(this.fJob){let c=performance.now();for(;performance.now()-c<(this.fast?40:3);)if(this.fJob.next().done){this.fJob=null;break}return}let n=Math.round(t/1500)*1500,s=Math.round(e/1500)*1500;if(this.fC&&this.fC[0]===n&&this.fC[1]===s&&!this.fRe)return;let r=this.t,o=[],a=[],l=!1;for(let[c,h,u,p]of[[10,36e3,o,"dem"],[12,9e3,o,"dem"],[12,9e3,a,"vec"],[9,36e3,a,"vec"]])for(let x=Math.floor(r.tx(n-h,c));x<=Math.floor(r.tx(n+h,c));x++)for(let d=Math.floor(r.ty(s-h,c));d<=Math.floor(r.ty(s+h,c));d++){let g=r[p](c,x,d);u.push(g),g.ok||(l=!0)}l||(this.fC=[n,s],this.fRe=!1,this.fJob=this.farBuild(n,s,a))}*farBuild(t,e,n){let s=this.fN,r=this.fU,o=this.t,a={};for(let[M,E,w]of[[9,36e3,1024],[12,9e3,2048]]){let S=document.createElement("canvas");S.width=S.height=w;let b=S.getContext("2d",{willReadFrequently:!0}),R=w/(2*E),F={fill(){},save(){},restore(){},clip(){},transform(){},fillRect(){}};b.fillStyle="#5a7030",b.fillRect(0,0,w,w),b.setTransform(R,0,0,R,(E-t)*R,(E-e)*R);let D=C=>n.filter(L=>L.ok===1&&L.z===M).flatMap(L=>L.data[C]||[]),T=(C,L)=>{b.fillStyle=L,b.fill(gi(C),"evenodd")},P=0;for(let C of D("landuse"))C.t===3&&(C.c==="residential"?T(C,"#76784f"):(C.c==="industrial"||C.c==="quarry"||C.c==="commercial")&&T(C,"#98948a"));yield;for(let C of D("landcover"))C.t===3&&C.c==="farmland"&&(M===12?kc(b,F,C,Math.max(t-E,C.x0),Math.max(e-E,C.z0),Math.min(2*E,Math.max(C.x1-C.x0,C.z1-C.z0)),!1):T(C,["#8a8a42","#96904c","#6f7f36"][Math.abs(Math.round(C.x0))%3]),++P%40===0&&(yield));yield;for(let C of D("landcover"))C.t===3&&(C.c==="wood"?T(C,"#2a3a1c"):C.c==="rock"&&T(C,"#8b877c"));if(yield,M===12){b.lineCap="round";for(let C of D("transportation"))C.t===2&&we[C.c]>=5&&C.b!=="tunnel"&&(b.strokeStyle="#77756e",b.lineWidth=Math.max(9,we[C.c]),b.stroke(gi(C)));for(let C of D("waterway"))C.t===2&&C.c==="river"&&(b.strokeStyle="#0000ff",b.lineWidth=12,b.stroke(gi(C)))}for(let C of D("water"))C.t===3&&T(C,"#0000ff");yield,a[M]={c:S,d:b.getImageData(0,0,w,w).data,R:E,S:w},yield}let l=(M,E,w)=>{let S=Math.min(M.S-1,Math.max(0,Math.floor((E-t+M.R)/(2*M.R)*M.S)));return(Math.min(M.S-1,Math.max(0,Math.floor((w-e+M.R)/(2*M.R)*M.S)))*M.S+S)*4},c=new Float32Array(s*s),h=new Float64Array(s),u=new Float64Array(s);for(let M=0;M<s;M++)h[M]=o.tx(t+r[M],10)*512-.5,u[M]=o.tx(t+r[M],12)*512-.5;let p=(M,E,w)=>{let S=Math.floor(E),b=Math.floor(w),R=E-S,F=w-b,D=(T,P)=>{let C=o.d.get(M+"/"+(T>>9)+"/"+(P>>9));return C&&C.ok===1?C.data.h[(P&511)*512+(T&511)]:NaN};return(D(S,b)*(1-R)+D(S+1,b)*R)*(1-F)+(D(S,b+1)*(1-R)+D(S+1,b+1)*R)*F};for(let M=0;M<s;M++){let E=e+r[M],w=o.ty(E,10)*512-.5,S=o.ty(E,12)*512-.5;for(let b=0;b<s;b++){let R=Math.abs(r[b])<8800&&Math.abs(r[M])<8800,F=R?p(12,u[b],S):p(10,h[b],w);F!==F&&(F=p(10,h[b],w)),F!==F&&(F=0);let D=R?a[12]:a[9],T=l(D,t+r[b],E);D.d[T]===42&&D.d[T+1]===58&&(F+=9+Se(b+t,M+e)%5),c[M*s+b]=F}M%6===5&&(yield)}let x=this.far.geometry,d=x.attributes.position.array.slice(),g=x.attributes.normal.array.slice();for(let M=0;M<s;M++){for(let E=0;E<s;E++){let w=M*s+E,S=Math.max(0,E-1),b=Math.min(s-1,E+1),R=Math.max(0,M-1),F=Math.min(s-1,M+1),D=(c[M*s+S]-c[M*s+b])/(r[b]-r[S]),T=(c[R*s+E]-c[F*s+E])/(r[F]-r[R]),P=Math.hypot(D,1,T),C=Math.hypot(r[E],r[M]);d[3*w]=r[E],d[3*w+1]=c[w]-2-C*C/12742e3,d[3*w+2]=r[M],g[3*w]=D/P,g[3*w+1]=1/P,g[3*w+2]=T/P}M%40===39&&(yield)}let m=[],f=(M,E)=>{let w=C=>{let L=Math.abs(C),I=(-7e3+Math.sqrt(7e3*7e3+4*29e3*L))/58e3;return(Math.sign(C)*I+1)/2*(s-1)},S=w(M),b=w(E),R=Math.min(s-2,Math.floor(S)),F=Math.min(s-2,Math.floor(b)),D=S-R,T=b-F,P=F*s+R;return(c[P]*(1-D)+c[P+1]*D)*(1-T)+(c[P+s]*(1-D)+c[P+s+1]*D)*T},v=this.full?7500:5500,y=this.full?34:40,_=[];if(this.dens>.6)for(let M=-Math.floor(v/y)*y;M<v;M+=y){for(let E=-Math.floor(v/y)*y;E<v;E+=y){let w=Se(Math.round((t+E)/y),Math.round((e+M)/y)),S=E+w%y,b=M+(w>>>8)%y,R=l(a[12],t+S,e+b),F=a[12].d,D=S*S+b*b;if(D>v*v)continue;if(F[R]===118&&F[R+1]===120){(w>>>6)%10<7&&_.push([S,f(S,b)-2.6-D/12742e3,b,(w>>>3)%628/100,(w>>>9)%100/100,(w>>>13)%100/100,.8+(w>>>17)%60/100]);continue}if(F[R]!==42||F[R+1]!==58||D>25e6&&w%2)continue;let T=f(S,b)-13-(S*S+b*b)/12742e3;m.push([t+S,T,e+b,(P=>(Math.sin((t+S)*.006+1.3)+Math.cos((e+b)*.0075))*.29+.5<P.p?P.i[(w>>>4)%P.i.length]:P.l[(w>>>4)%P.l.length])(this.kraj(t+S,e+b,T+13)),1.25+(w>>>12)%60/100,w%628/100,.7+(w>>>16)%30/100])}Math.round(M/y)%20===0&&(yield)}this.farT&&(this.scene.remove(this.farT),this.farT.geometry.dispose()),this.farT=this.trees.impostors(m,t,e,!0),this.farT.position.set(t,0,e),this.scene.add(this.farT),this.vrstvy&&this.farT.layers.set(xn.stromy),this.farH&&(this.scene.remove(this.farH),this.farH.geometry.dispose());{let M=new os,E=new Float32Array(_.length*4),w=new Float32Array(_.length*4);_.forEach((S,b)=>{E.set(S.slice(0,4),b*4),w.set([S[4],S[5],0,S[6]],b*4)}),M.setAttribute("position",this.fh.p),M.setAttribute("normal",this.fh.n),M.setAttribute("ro",this.fh.c),M.setAttribute("ia",new En(E,4)),M.setAttribute("ib",new En(w,4)),M.instanceCount=_.length,this.farH=new se(M,this.fh.m),this.farH.frustumCulled=!1,this.farH.position.set(t,0,e),this.scene.add(this.farH)}let A=M=>{let E=new qe(M);return E.colorSpace=_e,E.anisotropy=8,E};for(let[M,E]of[[Fe.uFa,12],[Fe.uFb,9]])M.value&&M.value.dispose(),M.value=A(a[E].c);Fe.uFc.value.set(t,e),x.attributes.position.array.set(d),x.attributes.normal.array.set(g);for(let M of["position","normal"])x.attributes[M].needsUpdate=!0;this.far.position.set(t,0,e),this.far.visible=!0}lodOf(t,e){let n=this.full?[340,1e3]:[420,900],s=60;return e===0&&t<n[0]+s||t<n[0]?0:e===1&&t<n[1]+s||t<n[1]?1:2}eff(t,e,n){let s=n;for(let r of this.way||[]){if(r[2]>(this.ah||0))break;let o=Math.hypot(t-r[0],e-r[1]);o<420&&(s=Math.min(s,o+Math.max(0,r[2]-(this.full?850:500))))}return s}update(t,e,n,s){Fe.uT.value+=s,Fe.uSun.value.copy(n.dir),Fe.uSunC.value.copy(n.u.sunC.value),Fe.uZen.value.copy(n.u.zen.value),Fe.uHor.value.copy(n.u.hor.value),Fe.uNight.value=n.night,Fe.uSvit.value=Hu(n.hour??12),Bu(n.night),Fe.uCam.value.copy(t);let r=Math.ceil(this.range/wt)+1,o=Math.floor(e.x/wt),a=Math.floor(e.z/wt),l=[],c=this.range-40,h=0;for(let g=-r;g<=r;g++)for(let m=-r;m<=r;m++){let f=(o+g+.5)*wt,v=(a+m+.5)*wt,y=Math.hypot(f-e.x,v-e.z);if(y>this.range+100)continue;let _=this.ch.get(o+g+","+(a+m)),A=this.eff(f,v,y),M=this.lodOf(A,_?_.lod:-1);_?(_.G.visible=!0,_.lod!==M&&l.push([A+(M>_.lod?12e3:A<900?700:2500),o+g,a+m,M])):(h++,c=Math.min(c,Math.max(0,y-145)),l.push([A,o+g,a+m,M]))}let u=new Set;for(let g of this.way||[]){if(g[2]>this.ah){g[2]%900===0&&(this.t.vec(14,Math.floor(this.t.tx(g[0],14)),Math.floor(this.t.ty(g[1],14))),this.t.dem(14,Math.floor(this.t.tx(g[0],14)),Math.floor(this.t.ty(g[1],14))));continue}for(let m=-2;m<=2;m++)for(let f=-2;f<=2;f++){let v=Math.floor(g[0]/wt)+m,y=Math.floor(g[1]/wt)+f,_=v+","+y;if(u.has(_))continue;let A=Math.hypot((v+.5)*wt-e.x,(y+.5)*wt-e.z);if(A<=this.range+100)continue;u.add(_);let M=this.ch.get(_);M?M.G.visible=!1:l.push([A+1500,v,y,2])}}l.sort((g,m)=>g[0]-m[0]);let p=performance.now(),x=this.fast?60:5,d=0;for(let[,g,m,f]of l)if(this.build(g,m,f)&&d++,performance.now()-p>x)break;this.miss=h,Fe.uHole.value=Math.max(0,c),this.trees.u.uHole.value=Fe.uHole.value;for(let[g,m]of this.ch)Math.hypot((m.cx+.5)*wt-e.x,(m.cz+.5)*wt-e.z)>this.range+350&&!u.has(g)&&(this.drop(m),this.ch.delete(g));this.farUpdate(e.x,e.z),(this.pr=(this.pr||0)+s)>10&&(this.pr=0,this.t.prune(e.x,e.z,4.6)),d&&(this.trees.last=null)}osmKrytie(t){Fe.uOsmK.value=t}reset(){for(let t of this.ch.values())this.drop(t);this.ch.clear()}ready(t){return this.miss===0||this.miss<12}};function bv(i,t){let e=i.setTransform.bind(i),n=i.fillRect.bind(i),s=!0;return new Proxy(i,{get(r,o){if(o==="setTransform")return(l,c,h,u,p,x)=>{s=l===1&&p===0,e(l*t,c*t,h*t,u*t,p*t,x*t)};let a=r[o];return typeof a=="function"?a.bind(r):a},set(r,o,a){return r[o]=a,!0}})}var hf=[[.33,.1,.05],[.3,.085,.045],[.26,.09,.05],[.36,.13,.07],[.17,.1,.07]],Sv=[[.1,.095,.09],[.13,.05,.035],[.07,.085,.075],[.16,.12,.09],[.24,.075,.045],[.09,.075,.065]],uf=[[.7,.66,.54],[.74,.7,.62],[.68,.56,.34],[.62,.55,.4],[.72,.62,.44],[.56,.6,.5]],ff=[[.62,.55,.4],[.66,.62,.54],[.55,.47,.33],[.6,.44,.32],[.5,.53,.44],[.68,.66,.6],[.58,.5,.42],[.45,.36,.28]],Ev=[[.24,.075,.045],[.19,.06,.04],[.1,.095,.09],[.16,.09,.06],[.28,.1,.055]];function wv(i,t,e,n,s,r,o,a,l,c,h,u){let p=Se(Math.round(s*2),Math.round(r*2)),x=1+p%97,d=u||(c.p>.7&&c.m[0]!==11&&p%6===0?[.24,.13,.07]:c.m[0]===11||c.p<.1?uf[p%uf.length]:ff[p%ff.length]),g=c.p>.7&&c.m[0]!==11,m=g?Sv:c.p<.1||c.m[0]===11?hf:Ev,f=m[(p>>>4)%m.length],v=0,y=1e9,_=-1e9,A=0,M=1,E=0;for(let P=0;P<e;P++){let C=t[2*P],L=t[2*P+1],I=t[2*P+2],k=t[2*P+3],W=Math.hypot(I-C,k-L),X=l(C,L);v+=C*k-I*L,y=Math.min(y,X),_=Math.max(_,X),W>A&&(A=W,M=(I-C)/W,E=(k-L)/W)}let w=v>0?1:-1;if(v=Math.abs(v)/2,v<8)return 0;let S=v<420&&n<=9&&e<=14,b=v<28?2.4:n<=5.01?S?3.3+p%3*1.3:4.5+p%3:S?n-1.5:n,R=y-.6,F=Math.max(_,y+.3)+b,D=(P,C,L,I,k,W,X)=>{let K=[C[0]-P[0],C[1]-P[1],C[2]-P[2]],Q=[L[0]-P[0],L[1]-P[1],L[2]-P[2]],B=[K[1]*Q[2]-K[2]*Q[1],K[2]*Q[0]-K[0]*Q[2],K[0]*Q[1]-K[1]*Q[0]],V=Math.hypot(...B)||1;for(let[J,nt]of[[P,k],[C,W],[L,X]])i.p.push(J[0]-o,J[1],J[2]-a),i.n.push(B[0]/V,B[1]/V,B[2]/V),i.c.push(...I),i.u.push(...nt)};for(let P=0;P<e;P++){let C=[t[2*P],t[2*P+1]],L=[t[2*P+2],t[2*P+3]];w>0&&([C,L]=[L,C]);let I=Math.hypot(L[0]-C[0],L[1]-C[1]),k=Math.max(1,Math.round(I/2.9))*2.9,W=R-_,X=v<28||I<2.2?0:x,K=[[C[0],R,C[1]],[L[0],R,L[1]],[L[0],F,L[1]],[C[0],F,C[1]]],Q=[[0,W,X],[k,W,X],[k,b,X],[0,b,X]];D(K[0],K[1],K[2],d,Q[0],Q[1],Q[2]),D(K[0],K[2],K[3],d,Q[0],Q[2],Q[3])}let T=[0,0,0];if(S){let P=1e9,C=-1e9,L=1e9,I=-1e9;for(let ue=0;ue<e;ue++){let Ht=t[2*ue]*M+t[2*ue+1]*E,Gt=-t[2*ue]*E+t[2*ue+1]*M;P=Math.min(P,Ht),C=Math.max(C,Ht),L=Math.min(L,Gt),I=Math.max(I,Gt)}I-L>C-P&&([M,E]=[-E,M],[P,C,L,I]=[L,I,-C,-P]);let k=v<28?.25:.5,W=(I-L)/2*((g?.86:m===hf?.55:.62)+p%4*.09),X=(L+I)/2,K=(I-L)/2+k,Q=k*W/((I-L)/2),B=(ue,Ht,Gt)=>[ue*M-Ht*E,Gt,ue*E+Ht*M],V=p%5===0?Math.min(K,(C-P)/2):0,J=B(P-(V?-V:k),X,F+W),nt=B(C+(V?-V:k),X,F+W),lt=B(P-k,X-K,F-Q),mt=B(C+k,X-K,F-Q),ut=B(P-k,X+K,F-Q),Rt=B(C+k,X+K,F-Q),Ct=[0,0,0],Zt=[0,K,0];D(mt,lt,J,f,Ct,Ct,Zt),D(mt,J,nt,f,Ct,Zt,Zt),D(ut,Rt,nt,f,Ct,Ct,Zt),D(ut,nt,J,f,Ct,Zt,Zt);let q=[.3,.27,.22];if(D(lt,mt,nt,q,T,T,T),D(lt,nt,J,q,T,T,T),D(Rt,ut,J,q,T,T,T),D(Rt,J,nt,q,T,T,T),V)D(lt,ut,J,f,Ct,Ct,Zt),D(Rt,mt,nt,f,Ct,Ct,Zt);else{let ue=B(P,X-K+k,F),Ht=B(P,X+K-k,F),Gt=B(P,X,F+W-.02),Dt=B(C,X-K+k,F),le=B(C,X+K-k,F),Ut=B(C,X,F+W-.02);D(ue,Ht,Gt,d,T,T,T),D(le,Dt,Ut,d,T,T,T)}if(v>60){let[ue,,Ht]=B((P+C)/2+1.2,X+K*.35,0),Gt=F+W*.5;df(D,ue,Ht,.32,Gt,F+W+.7,[.3,.13,.09])}}else{let P=[];for(let L=0;L<e;L++)P.push(new Qt(t[2*L],t[2*L+1]));let C=v>1500?[.3,.31,.32]:[.24,.235,.225];for(let L of is.triangulateShape(P,[])){let I=L.map(W=>[P[W].x,F-.02,P[W].y]);(I[1][0]-I[0][0])*(I[2][2]-I[0][2])-(I[1][2]-I[0][2])*(I[2][0]-I[0][0])>0?D(I[0],I[2],I[1],C,T,T,T):D(I[0],I[1],I[2],C,T,T,T)}}if(h&&v>60){let[P,C]=[s+M*A*.42,r+E*A*.42],L=F+13;df(D,P,C,2.4,R,L,[.68,.65,.56]);let I=2.8;for(let[k,W,X,K]of[[-I,-I,I,-I],[I,-I,I,I],[I,I,-I,I],[-I,I,-I,-I]])D([P+X,L,C+K],[P+k,L,C+W],[P,L+11,C],[.12,.17,.13],T,T,T)}return S?F+3.2:F}function df(i,t,e,n,s,r,o){let a=[0,0,0];for(let[c,h,u,p]of[[-n,-n,n,-n],[n,-n,n,n],[n,n,-n,n],[-n,n,-n,-n]]){let x=[t+u,s,e+p],d=[t+c,s,e+h],g=[t+c,r,e+h],m=[t+u,r,e+p];i(x,d,g,o,a,a,a),i(x,g,m,o,a,a,a)}let l=(c,h)=>[t+c*n,r,e+h*n];i(l(-1,-1),l(-1,1),l(1,1),o,a,a,a),i(l(-1,-1),l(1,1),l(1,-1),o,a,a,a)}var Tv=[{l:4.2},{l:4.7},{l:5.6},{l:8.5},{l:11.8}],Yc=[15330028,12172738,2764081,6120555,10231583,2047866,3104575,13218426,8006172,4157338],ls=16777215,In=1054235,Av=855310,Gn=1776670;function la(i,t,e,n=.32){for(let s of[-1,1])for(let r of e)i.rod([s*(t-.2),n,r],[s*(t+.005),n,r],n,Av,14),i.rod([s*(t+.005),n,r],[s*(t+.012),n,r],n*.6,9343636,10)}function qc(i,t,e,n,s=0){let r=t.length;for(let a=0;a<r;a++){let[l,c]=t[a],[h,u]=t[(a+1)%r],p=x=>e-s*Math.max(0,x-.9);i.quad([-p(c),c,l],[-p(u),u,h],[p(u),u,h],[p(c),c,l],n)}let o=[t.reduce((a,l)=>a+l[0],0)/r,t.reduce((a,l)=>a+l[1],0)/r];for(let a of[-1,1])for(let l=0;l<r;l++){let[c,h]=t[l],[u,p]=t[(l+1)%r],x=f=>a*(e-s*Math.max(0,f-.9)),d=[x(h),h,c],g=[x(p),p,u],m=[x(o[1]),o[1],o[0]];a>0?i.tri(m,d,g,n):i.tri(m,g,d,n)}}function gf(i){let t=new Pe,e=i?2.35:2.1,n=.88,s=i?e-.12:e-.35;qc(t,[[-e,.32],[-e,.68],[-e+.12,.8],[-.98,.98],[e-.06,1],[e,.75],[e,.32]],n,ls),qc(t,[[-1,.95],[-.32,1.42],[s-.55,1.46],[s,.98]],n-.03,ls,.24);let r=(o,a,l)=>[l*(n-.02-.24*Math.max(0,a-.9)),a,o];for(let o of[-1,1]){let a=[r(-.86,1.01,o),r(s-.14,1.01,o),r(s-.6,1.38,o),r(-.32,1.38,o)];o>0?t.quad(a[1],a[0],a[3],a[2],In):t.quad(...a,In),t.box(o*(n-.05),1.18,.32,.06,.4,.06,ls),t.box(o*(n+.06),1.03,-.72,.14,.1,.08,Gn)}t.quad([.74,1.01,-.95],[-.74,1.01,-.95],[-.68,1.385,-.4],[.68,1.385,-.4],In),t.quad([-.72,1.03,s+0],[.72,1.03,s+0],[.66,1.4,s-.52],[-.66,1.4,s-.52],In),t.box(0,.36,-e,1.7,.16,.08,Gn).box(0,.36,e,1.7,.16,.08,Gn).box(0,.56,-e-.005,.8,.12,.03,Gn).box(0,.5,e+.01,.5,.11,.02,ls);for(let o of[-1,1])t.box(o*.66,.66,-e+0,.32,.13,.06,16053486).box(o*.7,.78,e-.02,.24,.16,.06,11541524);return la(t,n,[-1.32,1.3]),t.build()}function Rv(){let i=new Pe,t=.98;qc(i,[[-2.8,.4],[-2.8,.95],[-2.2,1.25],[-1.55,2.2],[2.75,2.25],[2.8,.4]],t,ls),i.quad([.86,1.32,-2.17],[-.86,1.32,-2.17],[-.84,2.08,-1.65],[.84,2.08,-1.65],In);for(let e of[-1,1])i.box(e*.985,1.68,-1.05,.02,.56,.8,In).box(e*1.08,1.45,-1.75,.16,.3,.1,Gn).box(e*.75,.86,-2.79,.3,.2,.06,16053486).box(e*.88,1.15,2.8,.14,.5,.04,11541524);return i.box(0,.45,-2.8,1.9,.25,.1,Gn).box(0,.45,2.8,1.9,.2,.1,Gn),la(i,t,[-1.85,1.75],.35),i.build()}function Cv(){let i=new Pe;i.box(0,2.15,.95,2.45,2.5,6.3,15263972).box(0,.85,.6,.9,.2,7,Gn).box(0,1.75,-3.35,2.3,2.1,1.7,ls).box(0,2.15,-4.21,2.05,.85,.04,In).box(0,.75,-4.2,2.3,.35,.12,Gn);for(let t of[-1,1])i.box(t*1.16,2.1,-3.55,.02,.7,.8,In).box(t*1.3,2.1,-4.1,.2,.5,.12,Gn).box(t*.85,.98,-4.23,.35,.18,.05,16053486).box(t*1,.9,4.12,.3,.16,.05,11541524);return la(i,1.2,[-3.2,1.9,2.95],.48),i.build()}function Pv(){let i=new Pe,t=1.27;i.box(0,1.75,0,2.54,2.75,11.8,ls).box(0,.45,0,2.5,.2,11.7,Gn).box(0,1.95,-5.905,2.3,1.5,.03,In).box(0,2.1,5.905,2.1,1.1,.03,In).box(0,2.92,-5.91,1.5,.24,.03,14191134);for(let e of[-1,1]){for(let n=0;n<7;n++)i.box(e*1.275,2.1,-4.6+n*1.55,.02,1.05,1.4,In);i.box(e*1,.85,-5.91,.35,.2,.04,16053486).box(e*1.1,1,5.91,.2,.4,.04,11541524)}for(let e of[-4.9,.6])i.box(1.28,1.6,e,.025,2.1,1.1,In);return la(i,t,[-3.3,2.7],.48),i.build()}var aa=class{constructor(t,e,n=!0){this.scene=t,this.max=e,this.mat=new Jn({vertexColors:!0,roughness:.35,metalness:.25}),this.m=[gf(!1),gf(!0),Rv(),Cv(),Pv()].map(o=>{let a=new Cn(o,this.mat,e);return a.count=0,a.frustumCulled=!1,a.castShadow=n,a.receiveShadow=!0,a.setColorAt(0,new Ft(1,1,1)),t.add(a),a});let s=new Pe;for(let o of[-1,1])s.box(o*.66,.66,0,.3,.14,.02,16774095);let r=new Pe;for(let o of[-1,1])r.box(o*.7,.8,0,.24,.14,.02,16720400);this.lm=[s,r].map(o=>{let a=new Cn(o.build(),new Xe({vertexColors:!0,fog:!1}),e*2);return a.count=0,a.frustumCulled=!1,t.add(a),a}),this.sv=Ou(t,e),this._m=new oe,this._q=new Ge,this._e=new We(0,0,0,"YXZ"),this._p=new Y,this._1=new Y(1,1,1),this._c=new Ft}draw(t,e,n,s,r){this.sv.zac(e,n);let o=this.m.map(()=>0),a=new Y,l=0;for(let c of t){if(o[c.k]>=this.max)continue;let h=o[c.k]++,u=this.m[c.k];if(this._q.setFromEuler(this._e.set(c.p||0,c.a,0)),this._m.compose(this._p.set(c.x-e,c.y,c.z-n),this._q,this._1),u.setMatrixAt(h,this._m),u.setColorAt(h,this._c.setHex(c.c)),s&&!c.off&&l<this.max*2){let p=Tv[c.k].l/2+.03,x=-Math.sin(c.a),d=-Math.cos(c.a),g=r?r.x-c.x:1,m=r?r.z-c.z:1;g*g+m*m<14e5&&(this._m.compose(a.set(c.x-e+x*p,c.y,c.z-n+d*p),this._q,this._1),this.sv.auto(this._m,c.x-e,c.y+(c.k>1?.2:0),c.z-n,x,d,p+.05,g,m));for(let[f,v]of[[0,1],[1,-1]])this._m.compose(a.set(c.x-e+x*p*v,c.y+(c.k>1?.2:0),c.z-n+d*p*v),this._q,this._1),this.lm[f].setMatrixAt(l,this._m);l++}}this.sv.hotovo(),this.m.forEach((c,h)=>{c.count=o[h],c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0}),this.lm.forEach(c=>{c.count=l,c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0})}clear(){this.sv.zac(0,0),this.sv.hotovo();for(let t of[...this.m,...this.lm])t.count=0}};var Iv={green:[.36,.47,.3],yellow:[.66,.56,.3],white:[.72,.71,.67],red:[.5,.2,.15],blue:[.3,.4,.55],brown:[.4,.3,.2],grey:[.5,.5,.49],gray:[.5,.5,.49],orange:[.68,.42,.22],pink:[.68,.5,.47],beige:[.66,.6,.48]},ca=class{constructor(t,e,n){Object.assign(this,{scene:t,net:e,land:n}),this.d=new Map,n.okolie=this,this.fl=new aa(t,60)}reset(){for(let t of this.d.values())t.G&&this.scene.remove(t.G);this.d.clear(),this.fl.clear(),this.land.extra=null,this.land.over=[]}near(t,e,n,s){let r=[];for(let o in t){if(this.d.has(o))continue;let a=this.net.stations.find(h=>h.name===o);if(!a||Math.hypot(a.x-e,a.z-n)>s)continue;let l={},c=this.net.gen;this.d.set(o,l),r.push(fetch(t[o]).then(h=>{if(!h.ok)throw new Error(h.status);return h.json()}).then(h=>{c===this.net.gen&&this.d.get(o)===l&&(l.d=h,this.prep(l,h))}).catch(()=>{l.bad=!0}))}return Promise.all(r)}obnov(){for(let t of this.d.values())t.G&&(this.scene.remove(t.G),t.G.traverse(e=>e.geometry&&e.geometry.dispose()),t.G=null,t.vr=0)}xy(t){return[this.net.X(t[0]),this.net.Z(t[1])]}prep(t,e){let n=this.land.extra||(this.land.extra={landuse:[],transportation:[]}),s=(r,o,a)=>{let l=new Float32Array(r.length*2),c=1e9,h=-1e9,u=1e9,p=-1e9;return r.forEach((x,d)=>{l[2*d]=x[0],l[2*d+1]=x[1],c=Math.min(c,x[0]),h=Math.max(h,x[0]),u=Math.min(u,x[1]),p=Math.max(p,x[1])}),{t:o,c:a,s:"",b:"",h:0,r:[l],x0:c,x1:h,z0:u,z1:p}};for(let r of e.parkoviska||[])n.landuse.push(s(r.p.map(o=>this.xy(o)),3,r.povrch==="strk"?"parking_strk":"parking"));for(let r of e.chodniky||[])n.transportation.push(s(r.p.map(o=>this.xy(o)),2,"chodnik"));for(let r of e.budovy||[]){let[o,a]=this.xy(r.p);this.land.over.push({x:o,z:a,farba:Iv[r.farba],h:r.poschodia?r.poschodia*3:0})}}build(t){let e=t.d,n=this.net.stations.find(d=>d.name===e.nazov),s=t.G=new cn,r=new Pe,o=n.x,a=n.z,l=(d,g)=>this.land.y(d,g,0),c=[],h=d=>{let[g,m]=this.xy(d);return[g,l(g,m),m]};s.position.set(o,0,a),t.cars=[],t.ed=[];let u=(d,g,m,f,v,y)=>{let _=this.land.up&&this.land.up.skr(d,g,f);return _||t.ed.push({d,x:g,y:m-.2,z:f,r:v,h:y}),!_};for(let d of e.parkoviska||[]){let g=d.p.map(w=>this.xy(w)),m=g.length-1,f=0,v=[1,0],y=g[0];for(let w=0;w<m;w++){let S=g[w+1][0]-g[w][0],b=g[w+1][1]-g[w][1],R=Math.hypot(S,b);R>f&&(f=R,v=[S/R,b/R],y=g[w])}let _=[-v[1],v[0]],A=(w,S)=>{let b=!1;for(let R=0;R<m;R++){let[F,D]=g[R],[T,P]=g[R+1];D>S!=P>S&&w<(T-F)*(S-D)/(P-D)+F&&(b=!b)}return b},M=vn(Se(Math.round(g[0][0]),Math.round(g[0][1]))),E=0;for(let w of[1,-1])for(let S=3;S<60;S+=E++%2?11:5.6){let b=!1;for(let R=1.6;R<f-1;R+=2.75){let F=y[0]+v[0]*R+_[0]*S*w,D=y[1]+v[1]*R+_[1]*S*w,T=(P,C)=>A(F+v[0]*P+_[0]*C,D+v[1]*P+_[1]*C);if(T(1,2.3)&&T(-1,2.3)&&T(1,-2.3)&&T(-1,-2.3)){if(b=!0,d.povrch!=="strk")for(let P of[-1.37,1.37]){let C=[F+v[0]*P,D+v[1]*P],L=[_[0]*2.4,_[1]*2.4],I=[v[0]*.06,v[1]*.06],k=(X,K)=>{let Q=C[0]+L[0]*X+I[0]*K,B=C[1]+L[1]*X+I[1]*K;return[Q-o,l(Q,B)+.03,B-a]},W=[k(-1,-1),k(1,-1),k(1,1),k(-1,1)];r.quad(...W,14211282),r.quad(...W.reverse(),14211282)}if(M()<.62&&t.cars.length<55){let P=M();t.cars.push({k:P<.5?0:P<.9?1:2,x:F+(M()-.5)*.3,z:D+(M()-.5)*.5,y:l(F,D)+.02,a:Math.atan2(-_[0],-_[1])+(M()<.75?0:Math.PI)+(M()-.5)*.05,c:Yc[M()*Yc.length|0],off:!0})}}}if(!b&&S>14)break}}for(let d of e.zastavky||[]){let[g,m,f]=h(d.p);if(!u("zastavka",g,m,f,1.6,2.9))continue;let v=g-o,y=f-a;r.rod([v,m-.2,y],[v,m+2.7,y],.04,9409944).box(v,m+2.45,y,.5,.5,.04,15254044).box(v,m+1.5,y+.03,.42,.6,.03,15921900),r.box(v+1.9,m+.45,y,1.6,.06,.4,9067052).box(v+1.3,m+.2,y,.08,.5,.36,3817283).box(v+2.5,m+.2,y,.08,.5,.36,3817283)}let p=(e.stlpy||[]).map(d=>{let g=h(d.p);return u("stlp",g[0],g[1],g[2],.6,9.7)&&(r.rod([g[0]-o,g[1]-.5,g[2]-a],[g[0]-o,g[1]+9.5,g[2]-a],.13,9275259,8).box(g[0]-o,g[1]+9.1,g[2]-a,1.7,.1,.1,7040880),d.trafo&&r.box(g[0]-o,g[1]+6.4,g[2]-a,1,1.1,.8,8225670)),g});for(let d of e.vedenia||[]){let g=d.map(m=>this.xy(m));for(let m=1;m<g.length;m++)for(let f of[-.7,0,.7]){let v=g[m-1],y=g[m],_=l(v[0],v[1])+9.2,A=l(y[0],y[1])+9.2;if(Math.hypot(v[0]-o,v[1]-a)>900)continue;let M=null;for(let E=0;E<=8;E++){let w=E/8,S=[v[0]+(y[0]-v[0])*w+f-o,_+(A-_)*w-4*.9*w*(1-w),v[1]+(y[1]-v[1])*w-a];M&&c.push(...M,...S),M=S}}}for(let d of e.kontajnery||[]){let[g,m,f]=h(d);u("kontajner",g,m,f,2.2,1.6)&&[3111482,2843304,14200862].forEach((v,y)=>r.box(g-o+y*1.35,m+.65,f-a,1.15,1.3,1,v).box(g-o+y*1.35,m+1.34,f-a,1.2,.1,1.05,2829872))}for(let d of e.prechody||[]){let[g,m]=this.xy(d),f=this.net.yNear(g,m,6);if(f===null)continue;let v=this.net.around(g,m,6).sort((_,A)=>this.net.constructor.segDist(_,g,m)-this.net.constructor.segDist(A,g,m))[0],y=Math.atan2(v[4]-v[2],v[5]-v[3]);r.box(g-o,f-.09,m-a,1.36,.16,2.2,9407621,y);for(let _ of[-1.2,1.2])r.box(g-o+Math.cos(y)*_,f-.09,m-a-Math.sin(y)*_,.8,.16,2.2,9407621,y)}for(let d of e.budovy||[])if(d.n){let[g,m]=this.xy(d.p),f=null,v=12;for(let M of this.land.ch.values())for(let E of M.hs){let w=Math.hypot((E.x0+E.x1)/2-g,(E.z0+E.z1)/2-m);w<v&&(v=w,f=E)}if(!f)continue;let y=null;for(let M=0;M<f.n;M++){let E=[f.g[2*M],f.g[2*M+1]],w=[f.g[2*M+2],f.g[2*M+3]],S=Math.hypot(w[0]-E[0],w[1]-E[1]);if(S<5)continue;let b=(E[0]+w[0])/2,R=(E[1]+w[1])/2,F=(w[1]-E[1])/S,D=-(w[0]-E[0])/S;(b-(f.x0+f.x1)/2)*F+(R-(f.z0+f.z1)/2)*D<0&&(F=-F,D=-D);let T=this.land.at(b+F*6,R+D*6),P=S*.1+(T&&T[1]+T[2]+T[3]<200?5:0)+(Math.hypot(b-o,R-a)<Math.hypot(g-o,m-a)?1:0);(!y||P>y.sc)&&(y={sc:P,mx:b,mz:R,nx:F,nz:D,l:S})}if(!y)continue;let _=Math.min(y.l*.7,1.4+d.n.length*.17,6),A=new se(new Rn(_,_*.15+.25),Cr(d.n,{bg:"#f2efe4",fg:"#22301f",h:Math.round(1024*(_*.15+.25)/_)}));A.position.set(y.mx+y.nx*.14-o,l(y.mx+y.nx,y.mz+y.nz)+2.95,y.mz+y.nz*.14-a),A.rotation.y=Math.atan2(y.nx,y.nz),s.add(A)}let x=new se(r.build(),this.land.deckM);if(x.castShadow=x.receiveShadow=!0,s.add(x),c.length){let d=new re;d.setAttribute("position",new It(c,3)),s.add(new Ui(d,new mi({color:2763304})))}for(let d of t.cars)t.ed.push({d:"auto",x:d.x,y:d.y,z:d.z,r:1.6,h:1.6});this.scene.add(s),this.fl.draw(t.cars,o,a,!1)}update(t){for(let[e,n]of this.d){if(!n.d)continue;let s=this.net.stations.find(o=>o.name===e),r=Math.hypot(s.x-t.x,s.z-t.z);!n.G&&r<2100&&[[0,0],[150,0],[-150,0],[0,150],[0,-150]].every(([o,a])=>this.land.at(s.x+o,s.z+a))?this.build(n):n.G&&(n.G.visible=r<2300)}}};var Je=window.MYTN_CONFIG||{},Ae=!!Je.spravca,xf=Je.mapa||{},sn=document.getElementById("mytn-editor"),Wn={get(i,t){try{let e=JSON.parse(localStorage.getItem("mytned_"+i));return e===null?t:e}catch{return t}},set(i,t){try{localStorage.setItem("mytned_"+i,JSON.stringify(t))}catch{}}},je=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),vf=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Hi=(i,t=1)=>i.toFixed(t).replace(".",","),Ir=(i,t,e,n)=>i+" "+(i===1?t:i>1&&i<5?e:n);async function Lr(i,t){let e=await fetch(Je.api+(i?"/"+i:""),t?{method:"POST",headers:{"Content-Type":"application/json","X-WP-Nonce":Je.nonce},body:JSON.stringify(t)}:{headers:{"X-WP-Nonce":Je.nonce},cache:"no-store"}),n=await e.json().catch(()=>({}));if(!e.ok){let s=new Error(e.status===403?"Prihl\xE1senie vypr\u0161alo. Obnov str\xE1nku a prihl\xE1s sa.":n.message||"Server neodpoved\xE1 ("+e.status+").");throw s.kod=e.status,s}return n}var ha=[["osm","Mapa OSM",null],["kolaje","Ko\u013Eaje a priecestia",["kolaj","priecestie","most","cmost","tunel","zarazadlo"]],["trakcia","Trak\u010Dn\xE9 vedenie",["stoziar"]],["navestidla","N\xE1vestidl\xE1 a zna\u010Dky",["navestidlo","znacka"]],["stanice","Stanice a n\xE1stupi\u0161tia",["stanica","nastupiste","lavicka","lampast","tabula","pristresok","strecha","zastavka","stlp","kontajner","auto"]],["domy","Domy a lampy",["dom","lampa"]],["cesty","Cesty",null],["stromy","Stromy a tr\xE1va",["strom","balik"]],["upravy","Moje \xFApravy",null]].filter(i=>Ae||i[0]!=="upravy"),Zc={km:"Kilometrovn\xEDk",v:"R\xFDchlostn\xEDk",w:"Predzves\u0165 r\xFDchlosti",k:"V\xFDstra\u017En\xFD kol\xEDk",z:"Tabu\u013Eka pred zast\xE1vkou",s:"Sklonovn\xEDk"},ua={m:"Hlavn\xE9 n\xE1vestidlo",d:"Predzves\u0165",s:"Zria\u010Fovacie n\xE1vestidlo"},$c=["Smrek","Smrek vysok\xFD","Listnat\xFD strom","Listnat\xFD strom \u0161irok\xFD","Ker","Borovica","Breza","Smrek \u0161t\xEDhly","Topo\u013E","Dub alebo buk","V\u0155ba","Ag\xE1t","Smrekovec","Kosodrevina","Jed\u013Ea","Ovocn\xFD strom"],Lv=[["Stanica a n\xE1stupi\u0161tia",["stanica","nastupiste","lavicka","lampast","tabula","pristresok","strecha","zastavka","stlp","kontajner","auto"]],["Tra\u0165",["stoziar","priecestie","most","cmost","tunel","zarazadlo"]],["N\xE1vestidl\xE1",Object.keys(ua).map(i=>"navestidlo:"+i)],["Zna\u010Dky pri trati",Object.keys(Zc).map(i=>"znacka:"+i)],["Obec a krajina",["dom","lampa","balik"]],["Stromy a kry",$c.map((i,t)=>"strom:"+t)]],Dv=i=>i.d==="strom"?"strom:"+i.druh:i.d==="znacka"?"znacka:"+i.zt:i.d==="navestidlo"?"navestidlo:"+i.kind:i.d,Uv=i=>{let[t,e]=i.split(":");return t==="strom"&&e!==void 0?$c[e]||Kn.strom:t==="znacka"&&e!==void 0?Zc[e]||Kn.znacka:t==="navestidlo"&&e!==void 0?ua[e]||Kn.navestidlo:Kn[t]},yf=i=>i?new Date(i*1e3).toLocaleString("sk-SK",{day:"numeric",month:"numeric",year:"numeric",hour:"2-digit",minute:"2-digit"}):"",_f=i=>i<950?Math.round(i/10)*10+" m":Hi(i/1e3)+" km";sn.innerHTML='<div class="e-load"><b>Map editor</b><span>Na\u010D\xEDtavam mapu\u2026</span></div>';Promise.all([fetch(Je.track+"index.json"+(Je.trackVer||"")).then(i=>{if(!i.ok)throw new Error("ko\u013Eaje sa nena\u010D\xEDtali ("+i.status+")");return i.json()}),Ae?Lr(""):{stv:{}}]).then(([i,t])=>Nv(i,t)).catch(i=>{sn.innerHTML='<div class="e-load"><b>Map editor</b><span>Editor sa nepodarilo spusti\u0165: '+je(i.message)+"</span></div>"});function Nv(i,t){sn.innerHTML=`<canvas class="e-cv"></canvas>
  <header class="e-top"><b>${Ae?"Map editor":"Mapa krajiny"}</b><div class="e-hl"><input type="search" placeholder="Stanica alebo s\xFAradnice" aria-label="H\u013Eada\u0165 stanicu" autocomplete="off"><div class="e-na" hidden></div></div>
    <span class="e-stav" role="status"></span>${Ae?'<button data-a="spat" title="Krok sp\xE4\u0165 (Ctrl+Z)">Sp\xE4\u0165</button><button data-a="znova" title="Znova (Ctrl+Y)">Znova</button><button data-a="historia">Hist\xF3ria</button>':""}<button data-a="pomoc" title="F1">Pomoc</button>${Ae?'<button class="hl" data-a="zverejni">Zverejni\u0165</button>':`<a class="e-hra hl" href="${je(Je.hraUrl)}">Do hry</a>`}</header>
  <aside class="e-vr"><h2>Vrstvy</h2><ul></ul><label class="e-op">Krytie mapy OSM<input type="range" min="10" max="100" step="5"></label><h2>Poh\u013Ead</h2><div class="e-po"><button data-a="zhora" title="T">Zhora</button><button data-a="sever" title="N">Na sever</button></div><label class="e-op">Hodina <output></output><input type="range" min="0" max="23.5" step="0.5" data-h></label></aside>
  <aside class="e-ob" aria-label="Zoznam stan\xEDc a objektov"></aside><div class="e-dole"><span data-k="pol"></span><span>\xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">prispievatelia OpenStreetMap</a>, Mapterhorn</span></div><div class="e-toast" role="status"></div><dialog class="e-dlg"></dialog>`;let e=N=>sn.querySelector(N),n=e(".e-cv"),s=e(".e-ob"),r=e(".e-dlg"),o=0,a=(N,H)=>{let G=e(".e-toast");G.textContent=N,G.className="e-toast on"+(H?" zle":""),clearTimeout(o),o=setTimeout(()=>{G.className="e-toast"},H?7e3:3500)},l;try{l=new wo({canvas:n,antialias:!0,powerPreference:"high-performance"})}catch{sn.innerHTML='<div class="e-load"><b>Map editor</b><span>Prehliada\u010D nem\xE1 zapnut\xFA 3D grafiku (WebGL).</span></div>';return}l.toneMapping=mc,l.toneMappingExposure=.92,l.shadowMap.enabled=!0,l.shadowMap.type=dc;let c=new Di,h=new ln(50,1,.5,6e4),u=new Ni(i,Je.track,Je.trackVer),p=new Ho(l,c),x=new Qo(c,u),d=new oa(c,u,x,Qu()),g=d.trees=new Jo(l,c),m=new jo(c,u,x.blocked.bind(x),d),f=new ca(c,u,d),v=x.up=d.up=Ae?new Er(u):new Er(u,xf.stv,xf.url);x.vrstvy=d.vrstvy=!0,d.full=!0,d.dens=1.25,d.range=1300,x.range=1500,g.nearR=160,m.set(6,2),p.shadow(4096,110),p.tiene=!0,p.den=172,Zu("leto"),g.rok("leto"),m.rok();for(let N of g.types)N.leafM.layers.set(xn.stromy),N.trunkM.layers.set(xn.stromy);let y=Object.assign(Object.fromEntries(ha.map(([N])=>[N,{on:N!=="osm",zam:!1}])),Wn.get("vrstvy",{})),_=Wn.get("hodina",12),A=Wn.get("osm",85),M=()=>{p.setHour(_),x.setNight(p.night),e(".e-vr output").textContent=Math.floor(_)+":"+(_%1?"30":"00")},E=new Map,w=(N,H,G)=>{let tt=N+"/"+H+"/"+G,it=E.get(tt);return it||(it=new Promise(pt=>{let rt=new Image;rt.crossOrigin="anonymous",rt.referrerPolicy="strict-origin-when-cross-origin",rt.onload=()=>pt(rt),rt.onerror=()=>{pt(null),E.delete(tt)},rt.src=`https://tile.openstreetmap.org/${tt}.png`}),E.set(tt,it),E.size>500&&E.delete(E.keys().next().value)),it},S=N=>(u.raw.lon+N/u.raw.kx+180)/360,b=N=>(1-Math.asinh(Math.tan((u.raw.lat-N/u.raw.ky)*Math.PI/180))/Math.PI)/2;d.osm=(N,H,G)=>{let it=G?256:512,pt=document.createElement("canvas");pt.width=pt.height=it;let rt=new qe(pt);if(rt.colorSpace=_e,rt.anisotropy=8,!y.osm.on)return rt.prazdna=!0,rt;let yt=pt.getContext("2d"),Lt=G?17:18,qt=2**Lt,ee=S(N*200)*qt,Le=S(N*200+200)*qt,ke=b(H*200)*qt,He=b(H*200+200)*qt;for(let Qe=Math.floor(ee);Qe<=Math.floor(Le);Qe++)for(let ei=Math.floor(ke);ei<=Math.floor(He);ei++)w(Lt,Qe,ei).then(jc=>{if(!jc)return;let Jc=it/(Le-ee),Kc=it/(He-ke);yt.drawImage(jc,(Qe-ee)*Jc,(ei-ke)*Kc,Jc+.5,Kc+.5),rt.needsUpdate=!0});return rt};let R=()=>{d.reset(),g.last=null},F=()=>{h.layers.enableAll();for(let[N]of ha)xn[N]&&!y[N].on&&h.layers.disable(xn[N]);d.osmKrytie(y.osm.on?A/100:0)},D=()=>{e(".e-vr ul").innerHTML=ha.map(([N,H,G])=>`<li><label><input type="checkbox" data-v="${N}" ${y[N].on?"checked":""}>${H}</label>${G?`<button data-z="${N}" aria-pressed="${y[N].zam}" title="Zamknut\xE1 vrstva sa ned\xE1 vybra\u0165">${y[N].zam?"Zamknut\xE9":"Zamkn\xFA\u0165"}</button>`:""}</li>`).join(""),e(".e-op").hidden=!y.osm.on};e(".e-vr").addEventListener("change",N=>{let H=N.target.dataset.v;H&&(y[H].on=N.target.checked,Wn.set("vrstvy",y),d.bezCiest=!y.cesty.on,(H==="osm"||H==="cesty")&&R(),F(),D(),gt&&!T(gt.d)&&at(null))}),e(".e-vr").addEventListener("input",N=>{N.target.type==="range"&&("h"in N.target.dataset?(_=+N.target.value,Wn.set("hodina",_),M()):(A=+N.target.value,Wn.set("osm",A),F()))}),e(".e-vr ul").addEventListener("click",N=>{let H=N.target.closest("[data-z]");if(!H)return;let G=y[H.dataset.z];G.zam=!G.zam,Wn.set("vrstvy",y),D(),gt&&!T(gt.d)&&at(null)});let T=N=>{let H=ha.find(G=>G[2]&&G[2].includes(N));return!!H&&y[H[0]].on&&!y[H[0]].zam},P=new Y,C={d:260,yaw:.5,pitch:.75},L=!1,I=0,k=(N,H)=>{let G=d.at(N,H);return G?G[0]:u.yNear(N,H,400)??P.y};function W(){let N=k(P.x,P.z);P.y+=(N-P.y)*.2;let H=Math.cos(C.pitch),G=h.position;G.set(P.x+Math.sin(C.yaw)*H*C.d,P.y+Math.sin(C.pitch)*C.d,P.z+Math.cos(C.yaw)*H*C.d);let tt=k(G.x,G.z)+1.6;G.y<tt&&(G.y=tt),h.near=Math.max(.3,C.d/400),h.updateProjectionMatrix(),h.lookAt(P),h.updateMatrixWorld()}let X=(N,H)=>d.add(x.add(N,H));async function K(N,H,G){let tt=++I,it=null,pt=1e9;for(let rt of u.stations){let yt=Math.hypot((rt.lon/1e7-N)*73,(rt.lat/1e7-H)*111);yt<pt&&(pt=yt,it=rt)}if(at(null),G&&(C.d=G),!u.raw||Math.hypot(u.X(N*1e7),u.Z(H*1e7))>3e4){L=!1,sn.classList.add("cakaj"),u.setOrigin(it),x.reset(),m.clear(),f.reset();let rt=!0,yt=u.X(N*1e7),Lt=u.Z(H*1e7),qt=(ee,Le)=>{rt&&(rt=!1,d.origin(u.raw)),X(ee,Le)};if(await Promise.race([St(yt,Lt,4500),new Promise(ee=>setTimeout(ee,3e3))]),await Promise.all([u.load(yt,Lt,4500,qt),Promise.race([f.near(Je.okolia||{},yt,Lt,9e3),new Promise(ee=>setTimeout(ee,3e3))])]),tt!==I)return;if(sn.classList.remove("cakaj"),rt){a("Ko\u013Eaje v okol\xED sa nena\u010D\xEDtali, sk\xFAs to znova.",!0);return}Q.x=yt,Q.z=Lt,L=!0,_t.clear(),Dt()}P.set(u.X(N*1e7),0,u.Z(H*1e7)),P.y=k(P.x,P.z),g.last=null}let Q={x:1e9,z:0},B=new No,V=new Qt,J=(N,H,G,tt=14)=>Array.from({length:tt},(it,pt)=>[N+Math.cos(pt/tt*6.2832)*G,H+Math.sin(pt/tt*6.2832)*G]);function nt(N,H){let G=N.origin.x,tt=N.origin.z,it=Math.hypot(N.direction.x,N.direction.z)||1e-6,pt=N.direction.x/it,rt=N.direction.z/it;return lt((Lt,qt,ee)=>{let Le=(Lt-G)*pt+(qt-tt)*rt;return Le>-ee&&Le<H*it+ee&&Math.abs((Lt-G)*rt-(qt-tt)*pt)<ee},T)}function lt(N,H){let G=[];for(let tt of x.loaded.values())for(let it of tt.userData.ed||[])H(it.d)&&N(it.x,it.z,it.r+.6)&&G.push(it);if(H("nastupiste"))for(let tt of x.platforms)for(let it=1;it<tt.rows.length;it++){let pt=tt.rows[it-1],rt=tt.rows[it],yt=(pt[0]+pt[2]+rt[0]+rt[2])/4,Lt=(pt[1]+pt[3]+rt[1]+rt[3])/4,qt=Math.hypot(pt[0]-yt,pt[1]-Lt)+1;N(yt,Lt,qt)&&G.push({d:"nastupiste",x:yt,z:Lt,y:pt[4]-.6,r:qt,h:1.1,pts:[[pt[0],pt[1]],[rt[0],rt[1]],[rt[2],rt[3]],[pt[2],pt[3]]],st:tt.st,pl:tt})}if(H("priecestie"))for(let tt of x.crossings)N(tt.x,tt.z,5)&&G.push({d:"priecestie",x:tt.x,z:tt.z,y:tt.y-.6,r:4,h:.9});for(let tt of f.d.values())for(let it of tt.G?tt.ed||[]:[])H(it.d)&&N(it.x,it.z,it.r)&&G.push(it);for(let tt of d.ch.values()){let it=(tt.cx+.5)*200,pt=(tt.cz+.5)*200;if(N(it,pt,150)){if(H("dom"))for(let rt of tt.hs){let yt=Math.hypot(rt.x1-rt.x0,rt.z1-rt.z0)/2;if(!(rt.ax===void 0||!N((rt.x0+rt.x1)/2,(rt.z0+rt.z1)/2,yt))){if(!rt.ed){let Lt=d.y(rt.ax,rt.az),qt=[];for(let ee=0;ee<rt.n;ee++)qt.push([rt.g[2*ee],rt.g[2*ee+1]]);rt.ed={d:"dom",x:rt.ax,z:rt.az,y:Lt-.5,r:yt,h:Math.max(3,rt.top-Lt+.5),pts:qt}}G.push(rt.ed)}}if(H("lampa"))for(let rt of tt.lp||[])N(rt[0],rt[2],.8)&&G.push({d:"lampa",x:rt[0],z:rt[2],y:rt[1],r:.5,h:6.4});if(H("cmost"))for(let rt of tt.mo||[]){let yt=rt.B.length>>1,Lt=rt.B[yt],qt=Math.min(40,rt.L/2);N(Lt[0],Lt[1],qt)&&G.push({d:"cmost",x:Lt[0],z:Lt[1],y:rt.Y[rt.na+yt]-1.5,r:Math.max(4,Math.min(qt,12)),h:2.8,dl:rt.L})}if(H("balik"))for(let rt of tt.bal||[])N(rt[0],rt[2],1)&&G.push({d:"balik",x:rt[0],z:rt[2],y:rt[1]-.1,r:.9,h:1.6});if(H("strom"))for(let rt of tt.trees||[]){let yt=g.types[rt[3]],Lt=Math.max(.5,yt.W*rt[4]*.32);N(rt[0],rt[2],Lt)&&G.push({d:"strom",x:rt[0],z:rt[2],y:rt[1],r:Lt,h:yt.H*rt[4],druh:rt[3]})}}}return G}function mt(N,H,G){let tt=new Set;return lt((it,pt)=>Math.hypot(it-N,pt-H)<G,it=>it!=="kolaj").filter(it=>!it.pl||!tt.has(it.pl)&&tt.add(it.pl)).map(it=>({q:it,m:Math.hypot(it.x-N,it.z-H)})).sort((it,pt)=>it.m-pt.m)}function ut(N){let H=.5,G=new Y,tt=0;for(let it=0;it<900&&H<6e3;it++){N.at(H,G);let pt=d.at(G.x,G.z),rt=G.y-(pt?pt[0]:P.y);if(rt<=0){let yt=tt,Lt=H;for(let qt=0;qt<12;qt++){let ee=(yt+Lt)/2;N.at(ee,G),G.y-(d.at(G.x,G.z)?.[0]??P.y)>0?yt=ee:Lt=ee}return N.at(Lt,G),G.t=Lt,G}tt=H,H+=Math.max(.4,rt*.45)}return null}function Rt(N){let H=n.getBoundingClientRect();return V.set((N.clientX-H.left)/H.width*2-1,1-(N.clientY-H.top)/H.height*2),B.setFromCamera(V,h),B.ray}function Ct(N){let H=Rt(N),G=ut(H),tt=G?G.t+1.5:1500,it=new Y,pt=null,rt=tt;for(let yt of nt(H,tt)){let Lt=(yt.x-H.origin.x)*H.direction.x+(yt.z-H.origin.z)*H.direction.z,qt=H.direction.x**2+H.direction.z**2,ee=0,Le=rt;if(qt>1e-5){let Qe=yt.r/Math.sqrt(qt)+.5;ee=Math.max(0,Lt/qt-Qe),Le=Math.min(rt,Lt/qt+Qe)}let ke=(yt.y-H.origin.y)/H.direction.y,He=(yt.y+yt.h-H.origin.y)/H.direction.y;Number.isFinite(ke)&&Number.isFinite(He)&&(ee=Math.max(ee,Math.min(ke,He)),Le=Math.min(Le,Math.max(ke,He)));for(let Qe=ee;Qe<=Le;Qe+=.2)if(H.at(Qe,it),yt.pts?js(yt.pts,it.x,it.z):Math.hypot(it.x-yt.x,it.z-yt.z)<yt.r){pt=yt,rt=Qe;break}}if(!pt&&G&&T("kolaj")){let yt=null,Lt=1.7;for(let qt of u.around(G.x,G.z,4)){let ee=Ni.segDist(qt,G.x,G.z);ee<Lt&&(Lt=ee,yt=qt)}if(yt){let qt=u.edges[yt[0]],ee=Math.hypot(yt[4]-yt[2],yt[5]-yt[3])||1,Le=((G.x-yt[2])*(yt[4]-yt[2])+(G.z-yt[3])*(yt[5]-yt[3]))/ee,ke=qt.s[yt[1]-1]+Math.max(0,Math.min(ee,Le)),He=u.at(yt[0],ke);pt={d:"kolaj",x:He.x,z:He.z,y:u.y(yt[0],ke)-.4,r:1.6,h:.5,e:yt[0],s:ke}}}return pt}let Zt=(N,H)=>{let G=new Ui(new re,new mi({color:N,depthTest:!1,transparent:!0,fog:!1}));return G.renderOrder=H,G.frustumCulled=!1,c.add(G),G},q=Zt(16752704,20),ue=Zt(16777215,19),Ht=Zt(16734792,18);Ht.layers.set(xn.upravy),Ht.visible=Ae;function Gt(N,H){let G=[];if(H){let it=H.pts||J(H.x,H.z,H.r),pt=H.h;it.forEach((rt,yt)=>{let Lt=it[(yt+1)%it.length];G.push(rt[0],H.y,rt[1],Lt[0],H.y,Lt[1],rt[0],H.y+pt,rt[1],Lt[0],H.y+pt,Lt[1]),(H.pts||yt%4===0)&&G.push(rt[0],H.y,rt[1],rt[0],H.y+pt,rt[1])})}let tt=N.geometry;N.geometry=new re().setAttribute("position",new It(G,3)),tt.dispose(),N.visible=!!H}function Dt(){let N=[];for(let G of v.U.values()){let tt=u.X(G.p[0]),it=u.Z(G.p[1]);if(Math.hypot(tt-P.x,it-P.z)>2500)continue;let pt=k(tt,it)+.3,rt=G.d==="strom"?Math.max(1,G.r):1.2;if(G.d==="strom"){let yt=J(tt,it,rt,24);yt.forEach((Lt,qt)=>{let ee=yt[(qt+1)%24];N.push(Lt[0],k(...Lt)+.3,Lt[1],ee[0],k(...ee)+.3,ee[1])})}N.push(tt-rt*.7,pt,it-rt*.7,tt+rt*.7,pt,it+rt*.7,tt-rt*.7,pt,it+rt*.7,tt+rt*.7,pt,it-rt*.7,tt,pt,it,tt,pt+3.5,it)}let H=Ht.geometry;Ht.geometry=new re().setAttribute("position",new It(N,3)),H.dispose()}let le={},Ut=new Set,O=new Set,U=[],et=0,ht=!1,dt=0,ct="",Ot=N=>{let H=[];for(let G in le)delete le[G];O.clear();for(let G in N.stv)le[G]=N.stv[G].rev,N.stv[G].z||O.add(G),H.push(...N.stv[G].u);v.nastav(H)},St=(N,H,G)=>Ae?null:v.load(N,H,1e9,tt=>{_t.clear(),Cc(x,d,tt)});function Tt(){if(!Ae){e(".e-stav").textContent="Len na prezeranie";return}let N=e(".e-stav"),H=v.U.size;N.className="e-stav"+(ct?" zle":""),N.textContent=ct||(Ut.size||ht?"Uklad\xE1m koncept\u2026":O.size?"Koncept ulo\u017Een\xFD, hr\xE1\u010Di ho e\u0161te nevidia":H?"V\u0161etko zverejnen\xE9":"Zatia\u013E bez \xFAprav"),e("[data-a=spat]").disabled=!et,e("[data-a=znova]").disabled=et>=U.length,e("[data-a=zverejni]").disabled=!O.size||!!Ut.size||ht}function ae(N,H){for(let G of H)v.odober(G.k);for(let G of N)v.pridaj(G);for(let G of[...N,...H]){let tt=Rc(G.p);Ut.add(tt),O.add(tt)}Cc(x,d,[...N,...H]),Dt(),clearTimeout(dt),dt=setTimeout(Xt,900),Tt(),gt||Ye(!0)}function vt(N,H=[]){U=U.slice(0,et),U.push([N,H]),et++,U.length>300&&(U.shift(),et--),ae(N,H)}let Pt=()=>{if(!Ae||!et)return;let[N,H]=U[--et];at(null),ae(H,N)},Wt=()=>{if(et>=U.length)return;let[N,H]=U[et++];at(null),ae(N,H)};async function Xt(){if(!(!Ae||ht)){ht=!0,clearTimeout(dt);try{for(;Ut.size;){let N=Ut.values().next().value;Ut.delete(N),Tt();try{let H=await Lr("uloz",{s:N,rev:le[N]||0,u:[...v.U.values()].filter(G=>Rc(G.p)===N)});le[N]=H.rev,ct=""}catch(H){throw Ut.add(N),H}}}catch(N){ct="Neulo\u017Een\xE9: "+N.message,N.kod!==409&&N.kod!==403&&(dt=setTimeout(Xt,6e3))}ht=!1,Tt()}}addEventListener("beforeunload",N=>{(Ut.size||ht)&&(N.preventDefault(),N.returnValue="")});let gt=null,$t=Wn.get("tab","stanice"),Bt=-1,me=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),Z=N=>N.d==="stanica"?"Stani\u010Dn\xE1 budova "+u.stations[N.st].name:N.d==="strom"?$c[N.druh]||Kn.strom:N.d==="nastupiste"?"N\xE1stupi\u0161te "+u.stations[N.st].name:N.d==="znacka"?Zc[N.zt]||Kn.znacka:N.d==="navestidlo"?(N.ref&&!/^\d+$/.test(N.ref)?ua[N.kind]+" "+N.ref:ua[N.kind])||Kn.navestidlo:Kn[N.d];function Et(N){let H=[];if(N.d==="kolaj"){let it=u.edges[N.e];H.push(["R\xFDchlos\u0165",u.limit(N.e,N.s)+" km/h"],["Tra\u0165",it.main?"hlavn\xE1 ko\u013Eaj":"stani\u010Dn\xE1 alebo ved\u013Eaj\u0161ia"],["Elektrifikovan\xE1",it.el?"\xE1no":"nie"])}N.d==="znacka"&&N.v!==void 0&&N.v!==null&&H.push(["Hodnota",N.zt==="km"?Hi(N.v/1e3,1)+" km":N.zt==="s"?N.v+" \u2030":N.zt==="v"||N.zt==="w"?N.v*(N.v<20?10:1)+" km/h":N.v]),N.dl&&H.push(["D\u013A\u017Eka",Math.round(N.dl)+" m"]),["dom","stanica","strom"].includes(N.d)&&H.push(["V\xFD\u0161ka",Hi(N.h)+" m"]);let G=v.gps(N.x,N.z);H.push(["Poloha",Hi(G[1]/1e7,5)+" ; "+Hi(G[0]/1e7,5)],["P\xF4vod","vytvorila hra pod\u013Ea mapy"]);let tt=Xn(N.x,N.z);return tt>=0&&H.push(["Patr\xED k stanici",u.stations[tt].name]),H}function at(N){let H=gt;if(gt=N,Gt(q,N),!N){H&&Ye(!0);return}ye="",sn.classList.remove("zbal");let G=Ae&&Ac.includes(N.d);s.innerHTML=`<button class="e-sp" data-b="spat">Sp\xE4\u0165 na zoznam</button><h2>${je(Z(N))}</h2><dl>${Et(N).map(([tt,it])=>`<div><dt>${tt}</dt><dd>${je(it)}</dd></div>`).join("")}</dl>${G&&N.d==="strom"?'<label class="e-op">Vy\u010Disti\u0165 okolie <output>len tento strom</output><input type="range" min="0" max="60" step="1" value="0" data-r></label>':""}<div class="e-tl">${G?'<button class="hl" data-b="skry">Skry\u0165</button>':""}<button data-b="kam">Uk\xE1za\u0165 zbl\xEDzka</button></div>${G||!Ae?"":"<p>Tento objekt m\xE1 v hre funkciu. Upravova\u0165 sa bude da\u0165 v \u010Fal\u0161\xEDch etap\xE1ch editora.</p>"}`}function ft(){if(!Ae||!gt||!Ac.includes(gt.d))return;let N=s.querySelector("[data-r]"),H={k:me(),t:"skry",d:gt.d,p:v.gps(gt.x,gt.z),c:Math.floor(Date.now()/1e3)};{let tt=Xn(gt.x,gt.z);tt>=0&&(H.st=u.stations[tt].name)}gt.d==="strom"&&(H.r=N&&+N.value?+N.value:1.2);let G=Z(gt);at(null),vt([H]),a(G+(H.r>2?" a stromy okolo s\xFA skryt\xE9.":" je skryt\xE9.")+" Ctrl+Z to vr\xE1ti.")}let At=N=>N.halt?180:350,_t=new Map,jt=new Set,ye="",Te=25,ce=!1,fn=new Map,Ke=45;function Vi(N){let H=u.stations[N],G=x.platforms.filter(Lt=>Lt.st===N),tt=x.buildings.filter(Lt=>Lt.st===N),it=u.gen+":"+G.length+":"+tt.length,pt=fn.get(N);if(pt&&pt.k===it)return pt;let rt=[];for(let Lt of G)Lt.rows.forEach((qt,ee)=>{let Le=(qt[0]+qt[2])/2,ke=(qt[1]+qt[3])/2;if(ee){let He=rt[rt.length-1],Qe=Math.floor(Math.hypot(Le-He[0],ke-He[1])/15);for(let ei=1;ei<=Qe;ei++)rt.push([He[0]+(Le-He[0])*ei/(Qe+1),He[1]+(ke-He[1])*ei/(Qe+1)])}rt.push([Le,ke])});for(let Lt of tt)rt.push(Lt.c,...Lt.pts);rt.length||rt.push([H.x,H.z]);let yt={k:it,pts:rt,R:Math.max(...rt.map(Lt=>Math.hypot(Lt[0]-H.x,Lt[1]-H.z)))+Ke};return fn.set(N,yt),yt}let Ks=(N,H,G)=>{let tt=1e9;for(let it of Vi(N).pts)tt=Math.min(tt,Math.hypot(it[0]-H,it[1]-G));return tt};function Xn(N,H){let G=-1,tt=Ke;return u.stations.forEach((it,pt)=>{if(Math.abs(it.x-N)>1200||Math.abs(it.z-H)>1200)return;let rt=Ks(pt,N,H);rt<tt&&(tt=rt,G=pt)}),G}function Qs(N){let H=-1,G=1e9;return N.st&&u.stations.forEach((tt,it)=>{if(tt.name!==N.st)return;let pt=Math.hypot(tt.lon-N.p[0],tt.lat-N.p[1]);pt<G&&(G=pt,H=it)}),H}function tr(){let N=new Map;for(let H of v.U.values()){let G=_t.get(H.k);if(G===void 0&&_t.set(H.k,G=Qs(H)),G<0)continue;let tt=N.get(G)||{n:0,c:0,U:[]};tt.n++,tt.c=Math.max(tt.c,H.c||0),tt.U.push(H),N.set(G,tt)}return N}let er=N=>N?`<small class="zm">${Ir(N.n,"zmenen\xFD objekt","zmenen\xE9 objekty","zmenen\xFDch objektov")}${N.c?", "+yf(N.c):""}</small>`:"<small>bez zmien</small>",cs=N=>"Skryt\xE9: "+Kn[N.d]+(N.r>2?" do "+Math.round(N.r)+" m":""),nr=({u:N,m:H})=>`<li><button data-ist="${N.k}">${je(cs(N))}<small>${N.c?yf(N.c)+", ":""}${_f(H)} odtia\u013Eto</small></button>${Ae?`<button data-obn="${N.k}">Obnovi\u0165</button>`:""}</li>`,Gi=N=>({u:N,m:Math.hypot(u.X(N.p[0])-P.x,u.Z(N.p[1])-P.z)}),Wi=[];function ir(N,H){let G=new Map;for(let tt of N){let it=Dv(tt.q);G.has(it)||G.set(it,[]),G.get(it).push(tt)}return Lv.map(([tt,it])=>{let pt=it.filter(rt=>H||G.has(rt));return pt.length?`<h3>${tt}</h3><ul class="e-dr">${pt.map(rt=>{let yt=G.get(rt)||[],Lt=jt.has(rt)&&yt.length;return`<li><button data-dr="${rt}" aria-expanded="${!!Lt}" ${yt.length?"":"disabled"}><span>${je(Uv(rt))}</span><b>${yt.length}</b></button>${Lt?`<ul>${yt.slice(0,40).map(qt=>(Wi.push(qt.q),`<li><button data-q="${Wi.length-1}">${je(Z(qt.q))}<small>${Math.round(qt.m)} m</small></button></li>`)).join("")}${yt.length>40?`<li><p>a \u010Fal\u0161\xEDch ${yt.length-40}, klikni na ne v krajine</p></li>`:""}</ul>`:""}</li>`}).join("")}</ul>`:""}).join("")}function fa(){Wi=[];let N=tr();if($t==="stanice"&&Bt>=0){let G=u.stations[Bt],tt=N.get(Bt),it=mt(G.x,G.z,Vi(Bt).R).filter(({q:pt})=>pt.st===Bt||Ks(Bt,pt.x,pt.z)<Ke);return`<button class="e-sp" data-st="-1">Sp\xE4\u0165 na stanice</button><h2>${je(G.name)}</h2><p>${G.halt?"Zast\xE1vka":"Stanica"}, ${Ir(it.length,"objekt","objekty","objektov")}. Patr\xED k nej budova, n\xE1stupi\u0161tia a v\u0161etko do ${Ke} m od nich.</p>${er(tt)}${tt?`<h3>Zmenen\xE9 v editore</h3><ul class="e-uz">${tt.U.sort((pt,rt)=>(rt.c||0)-(pt.c||0)).slice(0,60).map(pt=>nr(Gi(pt))).join("")}</ul>${Ae&&tt.n>1?'<button class="e-siroke" data-b="obnovst">Obnovi\u0165 cel\xFA stanicu</button>':""}`:""}${ir(it,!1)}`}if($t==="stanice"){let G=Wn.get("lenzm",!1),tt=u.stations.map((it,pt)=>({s:it,i:pt,m:Math.hypot(it.x-P.x,it.z-P.z),z:N.get(pt)})).filter(it=>!G||it.z).sort((it,pt)=>it.m-pt.m);return`<label class="e-fi"><input type="checkbox" data-len ${G?"checked":""}>Len zmenen\xE9</label>${tt.length?`<ul class="e-st">${tt.slice(0,Te).map(({s:it,i:pt,m:rt,z:yt})=>`<li><button data-st="${pt}" ${rt<At(it)?'aria-current="true"':""}><span>${je(it.name)}</span><i>${_f(rt)}</i>${er(yt)}</button></li>`).join("")}</ul>${tt.length>Te?`<button class="e-siroke" data-b="viac">\u010Eal\u0161ie stanice (${tt.length-Te})</button>`:""}`:"<p>Zatia\u013E nie je zmenen\xE1 \u017Eiadna stanica.</p>"}`}if($t==="objekty")return`<p>V\u0161etko, z \u010Doho hra sklad\xE1 krajinu. \u010C\xEDslo je po\u010Det do 500 m od stredu poh\u013Eadu.</p>${ir(mt(P.x,P.z,500),!0)}<p>Ter\xE9n, lesy, polia, voda a cesty sa kreslia ako plochy pod\u013Ea mapy.</p>`;let H=[...v.U.values()].map(Gi).sort((G,tt)=>G.m-tt.m);return H.length?`<p>${Ir(H.length,"\xFAprava","\xFApravy","\xFAprav")}, najbli\u017E\u0161ie hore.</p><ul class="e-uz">${H.slice(0,200).map(nr).join("")}</ul>`:"<p>Zatia\u013E si ni\u010D neupravil. Klikni v krajine na dom, strom, sto\u017Eiar alebo lavi\u010Dku.</p>"}function Ye(N){if(!u.raw||gt||ce)return;!Ae&&$t==="upravy"&&($t="stanice");let H=`<div class="e-ta" role="tablist">${[["stanice","Stanice"],["objekty","Objekty"],["upravy","\xDApravy"]].filter(([tt])=>Ae||tt!=="upravy").map(([tt,it])=>`<button role="tab" data-tab="${tt}" aria-selected="${tt===$t}">${it}</button>`).join("")}<button data-b="zbal" title="Zbali\u0165 alebo rozbali\u0165 zoznam" aria-label="Zbali\u0165 alebo rozbali\u0165 zoznam">${sn.classList.contains("zbal")?"+":"\u2212"}</button></div>${fa()}`;if(ot(),H===ye)return;let G=s.scrollTop;ye=H,s.innerHTML=H,s.scrollTop=N==="hore"?0:G}let da=()=>{Ae&&($t="upravy",sn.classList.remove("zbal"),gt&&at(null),Ye("hore"))},z=Zt(16761418,17),j="";function ot(){let N=$t==="stanice"&&Bt>=0&&u.stations[Bt],H=[],G=N?Bt+":"+Vi(Bt).k+":"+(d.miss>0):"";if(G===j)return;if(j=G,N){let it=Vi(Bt).pts,pt=(rt,yt)=>it.some((Lt,qt)=>qt!==yt&&Math.hypot(Lt[0]-rt[0],Lt[1]-rt[1])<Ke-.01);it.forEach((rt,yt)=>{let Lt=J(rt[0],rt[1],Ke,120).map(qt=>[qt,pt(qt,yt)]);Lt.forEach(([qt,ee],Le)=>{let[ke,He]=Lt[(Le+1)%120];(!ee||!He)&&H.push(qt[0],k(...qt)+.8,qt[1],ke[0],k(...ke)+.8,ke[1])})})}let tt=z.geometry;z.geometry=new re().setAttribute("position",new It(H,3)),tt.dispose(),z.visible=!!N}s.addEventListener("pointerdown",()=>{ce=!0}),addEventListener("pointerup",()=>{setTimeout(()=>{ce=!1},60)}),addEventListener("pointercancel",()=>{ce=!1}),s.addEventListener("change",N=>{"len"in N.target.dataset&&(Wn.set("lenzm",N.target.checked),ce=!1,Ye("hore"))}),s.addEventListener("input",N=>{if(!("r"in N.target.dataset))return;let H=+N.target.value;s.querySelector("output").textContent=H?"do "+H+" m":"len tento strom",Gt(q,H?{...gt,r:H,h:.6,y:gt.y+.2}:gt)}),s.addEventListener("click",N=>{let H=N.target.closest("button");if(!H)return;ce=!1;let G=H.dataset;if(G.b==="skry")ft();else if(G.b==="kam")st();else if(G.b==="spat")at(null);else if(G.b==="zbal")sn.classList.toggle("zbal"),Ye();else if(G.b==="viac")Te+=50,Ye();else if(G.b==="obnovst"){let tt=tr().get(Bt);tt&&(vt([],tt.U),a("Stanica je ako z mapy. Ctrl+Z to vr\xE1ti."))}else if(G.tab)$t=G.tab,Bt=-1,Te=25,Wn.set("tab",$t),sn.classList.remove("zbal"),Ye("hore");else if(G.st){Bt=+G.st,jt.clear();let tt=u.stations[Bt];tt&&K(tt.lon/1e7,tt.lat/1e7,tt.halt?200:300).then(()=>Ye("hore")),Ye("hore")}else if(G.dr)jt.delete(G.dr)||jt.add(G.dr),Ye();else if(G.q){let tt=Wi[+G.q];tt&&(at(tt),st())}else if(G.obn){let tt=v.U.get(G.obn);tt&&vt([],[tt])}else if(G.ist){let tt=v.U.get(G.ist);tt&&K(tt.p[0]/1e7,tt.p[1]/1e7,Math.max(60,(tt.r||1)*4)).then(()=>{Dt(),Ye()})}});let st=()=>{gt&&(P.x=gt.x,P.z=gt.z,C.d=Math.max(18,gt.r*3.4,gt.h*2.6),C.pitch=Math.min(C.pitch,.6))},$=new Map,xt=0,Mt=0,Nt=0,kt=0,Yt=new Y,Jt=new zn(new Y(0,1,0)),zt=new Y;n.addEventListener("contextmenu",N=>N.preventDefault()),n.addEventListener("pointerdown",N=>{if(document.activeElement?.blur?.(),n.setPointerCapture(N.pointerId),$.set(N.pointerId,[N.clientX,N.clientY]),$.size===1){Mt=0,Nt=N.button;let H=ut(Rt(N));Yt.copy(H||P)}xt=0,Gt(ue,null)}),n.addEventListener("pointermove",N=>{let H=$.get(N.pointerId);if(!H){if(N.pointerType==="mouse"&&performance.now()-kt>70){kt=performance.now();let it=L?Ct(N):null;Gt(ue,it&&it!==gt?it:null),n.style.cursor=it?"pointer":"grab"}return}let G=N.clientX-H[0],tt=N.clientY-H[1];if($.set(N.pointerId,[N.clientX,N.clientY]),Mt+=Math.abs(G)+Math.abs(tt),$.size===2){let[it,pt]=[...$.values()],rt=Math.hypot(it[0]-pt[0],it[1]-pt[1]);xt&&(C.d=Math.max(6,Math.min(4e3,C.d*xt/rt))),xt=rt;return}if(!(Mt<5))if(Nt===0&&!N.altKey){if(Jt.constant=-Yt.y,Rt(N).intersectPlane(Jt,zt)){let it=Yt.x-zt.x,pt=Yt.z-zt.z,rt=Math.hypot(it,pt),yt=Math.min(1,C.d*.6/(rt||1));P.x+=it*yt,P.z+=pt*yt,W()}}else C.yaw-=G*.005,C.pitch=Math.max(.03,Math.min(1.56,C.pitch+tt*.005))});let fe=N=>{$.delete(N.pointerId)&&(xt=0,N.type==="pointerup"&&Mt<5&&Nt===0&&L&&at(Ct(N)))};n.addEventListener("pointerup",fe),n.addEventListener("pointercancel",fe),n.addEventListener("wheel",N=>{N.preventDefault();let H=N.deltaY>0?1.16:.86,G=Math.max(6,Math.min(4e3,C.d*H)),tt=ut(Rt(N));if(tt&&G!==C.d){let it=1-G/C.d;P.x+=(tt.x-P.x)*it,P.z+=(tt.z-P.z)*it}C.d=G},{passive:!1});let te=new Set;addEventListener("keyup",N=>te.delete(N.code)),addEventListener("blur",()=>te.clear()),addEventListener("keydown",N=>{if(N.code==="F1")return N.preventDefault(),de.pomoc();if(!(/^(INPUT|TEXTAREA|SELECT)$/.test(N.target.tagName)&&N.target.type!=="range"&&N.target.type!=="checkbox")&&!r.open){if(N.ctrlKey||N.metaKey){let H=N.key.toLowerCase();H==="z"?(N.preventDefault(),N.shiftKey?Wt():Pt()):H==="y"?(N.preventDefault(),Wt()):H==="s"&&(N.preventDefault(),Xt());return}N.code==="Delete"||N.code==="Backspace"?(N.preventDefault(),ft()):N.code==="Escape"?gt?at(null):Bt>=0&&(Bt=-1,Ye("hore")):N.code==="KeyF"?st():N.code==="KeyT"?de.zhora():N.code==="KeyN"?de.sever():N.code==="KeyU"?da():te.add(N.code)}});function xe(N){let H=C.d*.9*N*(te.has("ShiftLeft")||te.has("ShiftRight")?3:1),G=Math.sin(C.yaw),tt=Math.cos(C.yaw),it=(te.has("KeyW")||te.has("ArrowUp")?1:0)-(te.has("KeyS")||te.has("ArrowDown")?1:0),pt=(te.has("KeyD")||te.has("ArrowRight")?1:0)-(te.has("KeyA")||te.has("ArrowLeft")?1:0);P.x+=(-G*it+tt*pt)*H,P.z+=(-tt*it-G*pt)*H,C.yaw+=((te.has("KeyQ")?1:0)-(te.has("KeyE")?1:0))*N*1.4}let Re=e(".e-hl input"),ie=e(".e-na"),Vt=()=>{let N=Re.value.trim(),H=N.match(/^(-?\d+[.,]\d+)\s*[;, ]\s*(-?\d+[.,]\d+)$/);if(H){ie.innerHTML=`<button data-g="${H[2].replace(",",".")},${H[1].replace(",",".")}">Prejs\u0165 na ${je(N)}</button>`,ie.hidden=!1;return}let G=vf(N),tt=G?u.stations.map((it,pt)=>[it,pt,vf(it.name).indexOf(G)]).filter(it=>it[2]>=0).sort((it,pt)=>it[2]-pt[2]||it[0].halt-pt[0].halt||it[0].name.localeCompare(pt[0].name,"sk")).slice(0,9):[];ie.innerHTML=tt.map(([it,pt])=>`<button data-s="${pt}">${je(it.name)}<small>${it.halt?"zast\xE1vka":"stanica"}</small></button>`).join("")||(G?"<p>Tak\xFA stanicu nepozn\xE1m.</p>":""),ie.hidden=!G};Re.addEventListener("input",Vt),Re.addEventListener("keydown",N=>{N.key==="Enter"&&ie.querySelector("button")?.click(),N.key==="Escape"&&(ie.hidden=!0,Re.blur())}),addEventListener("pointerdown",N=>{N.target.closest(".e-hl")||(ie.hidden=!0)}),ie.addEventListener("click",N=>{let H=N.target.closest("button");if(H){if(ie.hidden=!0,H.dataset.g){let[G,tt]=H.dataset.g.split(",").map(Number);if(G<16.5||G>23||tt<47.5||tt>49.8)return a("Tieto s\xFAradnice s\xFA mimo Slovenska.",!0);K(G,tt,200)}else{let G=u.stations[+H.dataset.s];Re.value=G.name,$t="stanice",Bt=u.stations.indexOf(G),K(G.lon/1e7,G.lat/1e7,260).then(()=>Ye("hore"))}Re.blur()}});let rn=N=>{r.innerHTML=N,r.open||r.showModal()};r.addEventListener("click",N=>{(N.target===r||N.target.closest("[data-zavri]"))&&r.close()});let de={spat:Pt,znova:Wt,zhora(){C.pitch=C.pitch>1.4?.75:1.56},sever(){C.yaw=0},pomoc(){rn(`<h2>Pomoc</h2><dl class="e-kl">${[["\u013Dav\xE9 tla\u010Didlo a \u0165ahanie","pos\xFAva mapu"],["Prav\xE9 tla\u010Didlo a \u0165ahanie","ot\xE1\u010Da poh\u013Ead"],["Koliesko","pribli\u017Euje k miestu pod kurzorom"],["Klik","vyberie objekt"],["W A S D, \u0161\xEDpky","let nad krajinou, so Shiftom r\xFDchlej\u0161ie"],["Q / E","ot\xE1\u010Danie poh\u013Eadu"],["T / N","poh\u013Ead zhora / na sever"],["F","uk\xE1\u017Ee vybran\xFD objekt zbl\xEDzka"],["Delete","skryje vybran\xFD objekt"],["U","zoznam mojich \xFAprav"],["Prav\xFD panel","stanice v okol\xED poh\u013Eadu, objekty krajiny a tvoje \xFApravy"],["Ctrl+Z / Ctrl+Y","krok sp\xE4\u0165 / znova"],["Esc","zru\u0161\xED v\xFDber"]].filter(([N])=>Ae||!/^(Delete|U|Ctrl.*)$/.test(N)).map(([N,H])=>`<div><dt>${N}</dt><dd>${H}</dd></div>`).join("")}</dl><p>${Ae?"Zmeny sa samy ukladaj\xFA do konceptu. Hr\xE1\u010Di ich uvidia a\u017E po stla\u010Den\xED Zverejni\u0165.":"Mapu si m\xF4\u017Ee\u0161 prezera\u0165 a prep\xEDna\u0165 vrstvy. Upravova\u0165 ju m\xF4\u017Ee len spr\xE1vca."}</p><div class="e-tl"><button data-zavri class="hl">Zavrie\u0165</button><a href="${je(Je.hraUrl)}" target="_blank" rel="noopener">Otvori\u0165 hru</a>${Ae?`<a href="${je(Je.adminUrl)}">Administr\xE1cia</a>`:Je.loginUrl?`<a href="${je(Je.loginUrl)}">Prihl\xE1si\u0165 sa</a>`:""}</div>`)},zverejni(){let N=v.U.size;rn(`<h2>Zverejni\u0165 \xFApravy?</h2><p>Hr\xE1\u010Di po obnoven\xED str\xE1nky uvidia mapu ${N?"s \xFApravami ("+Ir(N,"\xFAprava","\xFApravy","\xFAprav")+")":"bez \xFAprav"}. Predo\u0161l\xE1 verzia ostane v hist\xF3rii.</p><label>Pozn\xE1mka<input type="text" maxlength="200" placeholder="napr\xEDklad: Liptovsk\xE1 Tepl\xE1, okolie stanice"></label><div class="e-tl"><button class="hl" data-ok>Zverejni\u0165</button><button data-zavri>Zru\u0161i\u0165</button></div>`),r.querySelector("[data-ok]").onclick=async H=>{H.target.disabled=!0;try{if(await Xt(),ct)throw new Error(ct);let G=r.querySelector("input").value;await Lr("zverejni",{poznamka:G}),O.clear(),r.close(),a("Zverejnen\xE9. Hr\xE1\u010Di to uvidia po obnoven\xED str\xE1nky.")}catch(G){a(G.message,!0),H.target.disabled=!1}Tt()}},async historia(){rn("<h2>Hist\xF3ria</h2><p>Na\u010D\xEDtavam\u2026</p>");try{let N=await Lr("historia");rn(`<h2>Hist\xF3ria zverejnen\xED</h2>${N.length?`<p>Star\u0161ia verzia sa vr\xE1ti do konceptu. Hr\xE1\u010Dom sa zmen\xED, a\u017E ke\u010F ju zverejn\xED\u0161.</p><ul class="e-uz">${N.map((H,G)=>`<li><span><b>${je(H.kedy)}</b> ${Ir(H.pocet,"\xFAprava","\xFApravy","\xFAprav")}${G?"":", zverejnen\xE1 teraz"}<small>${je([H.poznamka,H.kto].filter(Boolean).join(" \xB7 "))}</small></span><button data-v="${H.id}">Vr\xE1ti\u0165</button></li>`).join("")}</ul>`:"<p>E\u0161te si ni\u010D nezverejnil.</p>"}<div class="e-tl"><button data-zavri>Zavrie\u0165</button></div>`),r.querySelectorAll("[data-v]").forEach(H=>{H.onclick=async()=>{if(!H.dataset.ist){H.dataset.ist=1,H.textContent="Naozaj vr\xE1ti\u0165?";return}H.disabled=!0;try{await Xt(),Ot(await Lr("vrat",{id:+H.dataset.v})),_t.clear(),d.okolie.obnov(),U=[],et=0,at(null);for(let G of[...x.loaded.keys()])x.dispose(x.loaded.get(G)),x.loaded.delete(G);R(),Dt(),Tt(),r.close(),a("Verzia je v koncepte. Skontroluj ju a zverejni.")}catch(G){a(G.message,!0),H.disabled=!1}}})}catch(N){rn(`<h2>Hist\xF3ria</h2><p>${je(N.message)}</p><div class="e-tl"><button data-zavri>Zavrie\u0165</button></div>`)}}};sn.addEventListener("click",N=>{let H=N.target.closest("[data-a]");H&&(de[H.dataset.a](),H.blur())});let dn=()=>{let N=sn.clientWidth,H=sn.clientHeight;l.setPixelRatio(Math.min(2,devicePixelRatio)),l.setSize(N,H,!1),h.aspect=N/H};addEventListener("resize",dn),dn();let Qn=0,Ze=0,ti=0,ve=e("[data-k=pol]");function _n(N){if(L){xe(N),W(),d.fast=d.miss>30,x.update(P,d.fast?4:1),d.update(h.position,P,p,N),g.update(h.position,d,null),m.update(h.position,N),f.update(P);for(let H of f.d.values())H.G&&!H.vr&&(H.vr=1,H.G.traverse(G=>G.layers.set(xn.stanice)));for(let H of m.tiles.values())H.layers.set(xn.stromy);if(p.u.t.value+=N,Ze+=N,Ze>.7){Ze=0,Math.hypot(P.x-Q.x,P.z-Q.z)>700&&(Q.x=P.x,Q.z=P.z,u.load(P.x,P.z,6e3,X),St(P.x,P.z,6e3),f.near(Je.okolia||{},P.x,P.z,6e3),Dt()),!gt&&!sn.classList.contains("zbal")&&Ye();let H=v.gps(P.x,P.z),G=null,tt=1e9;for(let it of u.stations){let pt=Math.hypot(it.x-P.x,it.z-P.z);pt<tt&&(tt=pt,G=it)}ve.textContent=`${Hi(H[1]/1e7,5)} ; ${Hi(H[0]/1e7,5)} \xB7 ${Math.round(P.y+u.raw.h0)} m n. m. \xB7 ${G.name} ${tt<950?Math.round(tt)+" m":Hi(tt/1e3)+" km"}`}if(ti+=N,ti>2){ti=0;let H=v.gps(P.x,P.z),G=`#${(H[1]/1e7).toFixed(5)},${(H[0]/1e7).toFixed(5)},${Math.round(C.d)},${C.yaw.toFixed(2)},${C.pitch.toFixed(2)}`;G!==location.hash&&history.replaceState(null,"",G)}}}let Mi=()=>{W(),p.update(h,0),l.render(c,h)};function on(N){requestAnimationFrame(on);let H=Math.min(.1,(N-Qn)/1e3||0);Qn=N,!Je.test&&(_n(H),L&&Mi())}e(".e-op input").value=A,e("[data-h]").value=_,d.bezCiest=!y.cesty.on,Ot(t),D(),F(),M(),Tt(),requestAnimationFrame(on);let Ie=location.hash.slice(1).split(",").map(Number),Ln=u.stations.find(N=>N.name==="Liptovsk\xE1 Tepl\xE1")||u.stations[0];Ie.length===5&&Ie.every(Number.isFinite)&&Ie[0]>47.5&&Ie[0]<49.8&&Ie[1]>16.5&&Ie[1]<23?(C.yaw=Ie[3],C.pitch=Math.max(.03,Math.min(1.56,Ie[4])),K(Ie[1],Ie[0],Math.max(6,Math.min(4e3,Ie[2])))):K(Ln.lon/1e7,Ln.lat/1e7,260),window.MYTNED={net:u,world:x,land:d,trees:g,upr:v,T:P,P:C,V:y,cam:h,prejdi:K,krok:_n,kresli:Mi,pod:Ct,vyber:at,skry:ft,spat:Pt,znova:Wt,uloz:Xt,sky:p,okolo:mt,panel:Ye,get vyb(){return gt},get ready(){return L},rev:le,spinave:Ut}}})();
