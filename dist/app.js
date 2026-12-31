(()=>{var sc=0,Lo=1,rc=2;var Us=1,ac=2,Yi=3,si=0,kt=1,rn=2,vi=0,Zi=1,Do=2,No=3,Uo=4,oc=5;var _i=100,lc=101,cc=102,dc=103,hc=104,uc=200,fc=201,pc=202,mc=203,Fo=204,Oo=205,gc=206,xc=207,vc=208,_c=209,yc=210,bc=211,Sc=212,Mc=213,wc=214,Cr=0,Rr=1,Ir=2,Bi=3,Pr=4,Lr=5,Dr=6,Nr=7,na=0,Ec=1,Tc=2,Pn=0,Bo=1,ko=2,zo=3,Fs=4,Go=5,Ho=6,Vo=7;var Wo=300,Wn=301,ri=302,Os=303,Bs=304,gn=1e3,wn=1001,Ur=1002,Mt=1003,ia=1004;var Xo=1005;var Jt=1006,Ac=1007;var yi=1008;var jt=1009,$o=1010,qo=1011,Ji=1012,sa=1013,vn=1014,an=1015,_n=1016,ra=1017,aa=1018,bi=1020,Yo=35902,Zo=35899,Jo=1021,Ko=1022,yn=1023,Tn=1026,Ln=1027,oa=1028,la=1029,ai=1030,ca=1031;var da=1033,ks=33776,zs=33777,Gs=33778,Hs=33779,ha=35840,ua=35841,fa=35842,pa=35843,ma=36196,ga=37492,xa=37496,va=37488,_a=37489,Vs=37490,ya=37491,ba=37808,Sa=37809,Ma=37810,wa=37811,Ea=37812,Ta=37813,Aa=37814,Ca=37815,Ra=37816,Ia=37817,Pa=37818,La=37819,Da=37820,Na=37821,Ua=36492,Fa=36494,Oa=36495,Ba=36283,ka=36284,Ws=36285,za=36286;var us=2300,Fr=2301,Tr=2302,wo=2303,Eo=2400,To=2401,Ao=2402;var Cc=3200;var Xs=0,Rc=1,Xn="",Wt="srgb",fs="srgb-linear",ps="linear",dt="srgb";var Ar=7680;var Ic=519,Pc=512,Lc=513,Dc=514,jo=515,Nc=516,Uc=517,Qo=518,el=519,Fc=35044;var tl="300 es",ln=2e3,ki=2001;function Gd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Hd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hd.Float16Array=Float16Array);function Vd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Oc(){let i=ms("canvas");return i.style.display="block",i}var Rl={},zi=null;function nl(...i){let e="THREE."+i.shift();zi?zi("log",e,...i):console.log(e,...i)}function Bc(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=Bc(i);let e="THREE."+i.shift();if(zi)zi("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ke(...i){i=Bc(i);let e="THREE."+i.shift();if(zi)zi("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function En(...i){let e=i.join(" ");e in Rl||(Rl[e]=!0,Be(...i))}function kc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zc={[Cr]:Cr,[Ir]:Dr,[Pr]:Pr,[Bi]:Lr,[Rr]:Rr,[Dr]:Ir,[Nr]:Nr,[Lr]:Bi},An=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Il=1234567,ds=Math.PI/180,Gi=180/Math.PI;function Ki(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function il(i,e){return(i%e+e)%e}function Wd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Xd(i,e,t){return i!==e?(t-i)/(e-i):0}function hs(i,e,t){return(1-t)*i+t*e}function $d(i,e,t,n){return hs(i,e,1-Math.exp(-t*n))}function qd(i,e=1){return e-Math.abs(il(i,e*2)-e)}function Yd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Zd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Jd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Kd(i,e){return i+Math.random()*(e-i)}function jd(i){return i*(.5-Math.random())}function Qd(i){i!==void 0&&(Il=i);let e=Il+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function eh(i){return i*ds}function th(i){return i*Gi}function nh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ih(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function $s(i){return Math.pow(2,Math.floor(Math.log2(i)))}function sh(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),g=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*x,l*g,o*c);break;case"YXY":i.set(l*g,o*h,l*x,o*c);break;case"ZYZ":i.set(l*x,l*g,o*h,o*c);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gc(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Hc(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var qs={DEG2RAD:ds,RAD2DEG:Gi,generateUUID:Ki,clamp:je,euclideanModulo:il,mapLinear:Wd,inverseLerp:Xd,lerp:hs,damp:$d,pingpong:qd,smoothstep:Yd,smootherstep:Zd,randInt:Jd,randFloat:Kd,randFloatSpread:jd,seededRandom:Qd,degToRad:eh,radToDeg:th,isPowerOfTwo:nh,ceilPowerOfTwo:ih,floorPowerOfTwo:$s,setQuaternionFromProperEuler:sh,normalize:Hc,denormalize:Gc},Ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],g=r[a+1],x=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==g||h!==x){let f=l*d+c*g+h*x+u*y;f<0&&(d=-d,g=-g,x=-x,y=-y,f=-f);let m=1-o;if(f<.9995){let w=Math.acos(f),R=Math.sin(w);m=Math.sin(m*w)/R,o=Math.sin(o*w)/R,l=l*m+d*o,c=c*m+g*o,h=h*m+x*o,u=u*m+y*o}else{l=l*m+d*o,c=c*m+g*o,h=h*m+x*o,u=u*m+y*o;let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],g=r[a+2],x=r[a+3];return e[t]=o*x+h*u+l*g-c*d,e[t+1]=l*x+h*d+c*u-o*g,e[t+2]=c*x+h*g+o*d-l*u,e[t+3]=h*x-o*u-l*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),g=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*g*x,this._y=c*g*u-d*h*x,this._z=c*h*x+d*g*u,this._w=c*h*u-d*g*x;break;case"YXZ":this._x=d*h*u+c*g*x,this._y=c*g*u-d*h*x,this._z=c*h*x-d*g*u,this._w=c*h*u+d*g*x;break;case"ZXY":this._x=d*h*u-c*g*x,this._y=c*g*u+d*h*x,this._z=c*h*x+d*g*u,this._w=c*h*u-d*g*x;break;case"ZYX":this._x=d*h*u-c*g*x,this._y=c*g*u+d*h*x,this._z=c*h*x-d*g*u,this._w=c*h*u+d*g*x;break;case"YZX":this._x=d*h*u+c*g*x,this._y=c*g*u+d*h*x,this._z=c*h*x-d*g*u,this._w=c*h*u-d*g*x;break;case"XZY":this._x=d*h*u-c*g*x,this._y=c*g*u-d*h*x,this._z=c*h*x+d*g*u,this._w=c*h*u+d*g*x;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>u){let g=2*Math.sqrt(1+n-o-u);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>u){let g=2*Math.sqrt(1+o-n-u);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+u-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return to.copy(this).projectOnVector(e),this.sub(to)}reflect(e){return this.sub(to.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},to=new k,Pl=new Cn,We=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],g=n[5],x=n[8],y=s[0],f=s[3],m=s[6],w=s[1],R=s[4],E=s[7],T=s[2],b=s[5],p=s[8];return r[0]=a*y+o*w+l*T,r[3]=a*f+o*R+l*b,r[6]=a*m+o*E+l*p,r[1]=c*y+h*w+u*T,r[4]=c*f+h*R+u*b,r[7]=c*m+h*E+u*p,r[2]=d*y+g*w+x*T,r[5]=d*f+g*R+x*b,r[8]=d*m+g*E+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,g=c*r-a*l,x=t*u+n*d+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=g*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return En("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(no.makeScale(e,t)),this}rotate(e){return En("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(no.makeRotation(-e)),this}translate(e,t){return En("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(no.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},no=new We,Ll=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dl=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rh(){let i={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?ps:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fs]:{primaries:e,whitePoint:n,transfer:ps,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}var tt=rh();function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mi,Or=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Mi===void 0&&(Mi=ms("canvas")),Mi.width=e.width,Mi.height=e.height;let s=Mi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Mi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gn(t[n]/255)*255):t[n]=Gn(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ah=0,Hi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=Ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(io(s[a].image)):r.push(io(s[a]))}else r=io(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function io(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Or.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var oh=0,so=new k,Kt=class i extends An{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wn,s=wn,r=Jt,a=yi,o=yn,l=jt,c=i.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=Ki(),this.name="",this.source=new Hi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(so).x}get height(){return this.source.getSize(so).y}get depth(){return this.source.getSize(so).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gn:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case Ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gn:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case Ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Wo;Kt.DEFAULT_ANISOTROPY=1;var vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=je(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],g=l[5],x=l[9],y=l[2],f=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(x-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(x+f)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,E=(g+1)/2,T=(m+1)/2,b=(h+d)/4,p=(u+y)/4,S=(x+f)/4;return R>E&&R>T?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=b/n,r=p/n):E>T?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=b/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=p/r,s=S/r),this.set(n,s,r,t),this}let w=Math.sqrt((f-x)*(f-x)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(f-x)/w,this.y=(u-y)/w,this.z=(d-h)/w,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Br=class extends An{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Br{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gs=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kr=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,g,x,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,g,x,y,f)}set(e,t,n,s,r,a,o,l,c,h,u,d,g,x,y,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=g,m[7]=x,m[11]=y,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/wi.setFromMatrixColumn(e,0).length(),r=1/wi.setFromMatrixColumn(e,1).length(),a=1/wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,g=a*u,x=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=g+x*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=x+g*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,g=l*u,x=c*h,y=c*u;t[0]=d+y*o,t[4]=x*o-g,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=g*o-x,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,g=l*u,x=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=x+g*o,t[1]=g+x*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,g=a*u,x=o*h,y=o*u;t[0]=l*h,t[4]=x*c-g,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=g*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,g=a*c,x=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=x*u+g,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=g*u+x,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*l,g=a*c,x=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=g*u-x,t[2]=x*u-g,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lh,e,ch)}lookAt(e,t,n){let s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),qn.crossVectors(n,en),qn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),qn.crossVectors(n,en)),qn.normalize(),er.crossVectors(en,qn),s[0]=qn.x,s[4]=er.x,s[8]=en.x,s[1]=qn.y,s[5]=er.y,s[9]=en.y,s[2]=qn.z,s[6]=er.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],g=n[13],x=n[2],y=n[6],f=n[10],m=n[14],w=n[3],R=n[7],E=n[11],T=n[15],b=s[0],p=s[4],S=s[8],U=s[12],C=s[1],F=s[5],z=s[9],L=s[13],O=s[2],$=s[6],Y=s[10],V=s[14],ee=s[3],X=s[7],te=s[11],ve=s[15];return r[0]=a*b+o*C+l*O+c*ee,r[4]=a*p+o*F+l*$+c*X,r[8]=a*S+o*z+l*Y+c*te,r[12]=a*U+o*L+l*V+c*ve,r[1]=h*b+u*C+d*O+g*ee,r[5]=h*p+u*F+d*$+g*X,r[9]=h*S+u*z+d*Y+g*te,r[13]=h*U+u*L+d*V+g*ve,r[2]=x*b+y*C+f*O+m*ee,r[6]=x*p+y*F+f*$+m*X,r[10]=x*S+y*z+f*Y+m*te,r[14]=x*U+y*L+f*V+m*ve,r[3]=w*b+R*C+E*O+T*ee,r[7]=w*p+R*F+E*$+T*X,r[11]=w*S+R*z+E*Y+T*te,r[15]=w*U+R*L+E*V+T*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],g=e[14],x=e[3],y=e[7],f=e[11],m=e[15],w=l*g-c*d,R=o*g-c*u,E=o*d-l*u,T=a*g-c*h,b=a*d-l*h,p=a*u-o*h;return t*(y*w-f*R+m*E)-n*(x*w-f*T+m*b)+s*(x*R-y*T+m*p)-r*(x*E-y*b+f*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],g=e[11],x=e[12],y=e[13],f=e[14],m=e[15],w=t*o-n*a,R=t*l-s*a,E=t*c-r*a,T=n*l-s*o,b=n*c-r*o,p=s*c-r*l,S=h*y-u*x,U=h*f-d*x,C=h*m-g*x,F=u*f-d*y,z=u*m-g*y,L=d*m-g*f,O=w*L-R*z+E*F+T*C-b*U+p*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/O;return e[0]=(o*L-l*z+c*F)*$,e[1]=(s*z-n*L-r*F)*$,e[2]=(y*p-f*b+m*T)*$,e[3]=(d*b-u*p-g*T)*$,e[4]=(l*C-a*L-c*U)*$,e[5]=(t*L-s*C+r*U)*$,e[6]=(f*E-x*p-m*R)*$,e[7]=(h*p-d*E+g*R)*$,e[8]=(a*z-o*C+c*S)*$,e[9]=(n*C-t*z-r*S)*$,e[10]=(x*b-y*E+m*w)*$,e[11]=(u*E-h*b-g*w)*$,e[12]=(o*U-a*F-l*S)*$,e[13]=(t*F-n*U+s*S)*$,e[14]=(y*R-x*T-f*w)*$,e[15]=(h*T-u*R+d*w)*$,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,g=r*h,x=r*u,y=a*h,f=a*u,m=o*u,w=l*c,R=l*h,E=l*u,T=n.x,b=n.y,p=n.z;return s[0]=(1-(y+m))*T,s[1]=(g+E)*T,s[2]=(x-R)*T,s[3]=0,s[4]=(g-E)*b,s[5]=(1-(d+m))*b,s[6]=(f+w)*b,s[7]=0,s[8]=(x+R)*p,s[9]=(f-w)*p,s[10]=(1-(d+y))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=wi.set(s[0],s[1],s[2]).length(),o=wi.set(s[4],s[5],s[6]).length(),l=wi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),dn.copy(this);let c=1/a,h=1/o,u=1/l;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,t.setFromRotationMatrix(dn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ln,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),g=(n+s)/(n-s),x,y;if(l)x=r/(a-r),y=a*r/(a-r);else if(o===ln)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ki)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ln,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),g=-(n+s)/(n-s),x,y;if(l)x=1/(a-r),y=a/(a-r);else if(o===ln)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===ki)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wi=new k,dn=new gt,lh=new k(0,0,0),ch=new k(1,1,1),qn=new k,er=new k,en=new k,Nl=new gt,Ul=new Cn,wt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ul.setFromEuler(this),this.setFromQuaternion(Ul,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wt.DEFAULT_ORDER="XYZ";var xs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dh=0,Fl=new k,Ei=new Cn,Fn=new gt,tr=new k,ss=new k,hh=new k,uh=new Cn,Ol=new k(1,0,0),Bl=new k(0,1,0),kl=new k(0,0,1),zl={type:"added"},fh={type:"removed"},Ti={type:"childadded",child:null},ro={type:"childremoved",child:null},ao=!0,oo=!0,$t=class i extends An{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new wt,n=new Cn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new We}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=ao,this.matrixWorldAutoUpdate=oo,this.matrixWorldNeedsUpdate=!1,this.layers=new xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.premultiply(Ei),this}rotateX(e){return this.rotateOnAxis(Ol,e)}rotateY(e){return this.rotateOnAxis(Bl,e)}rotateZ(e){return this.rotateOnAxis(kl,e)}translateOnAxis(e,t){return Fl.copy(e).applyQuaternion(this.quaternion),this.position.add(Fl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ol,e)}translateY(e){return this.translateOnAxis(Bl,e)}translateZ(e){return this.translateOnAxis(kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?tr.copy(e):tr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(ss,tr,this.up):Fn.lookAt(tr,ss,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(Fn),this.quaternion.premultiply(Ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zl),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fh),ro.child=e,this.dispatchEvent(ro),ro.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zl),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,e,hh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,uh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),g=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return En('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ao}static set DEFAULT_MATRIX_AUTO_UPDATE(e){En('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ao=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return En('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){En('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oo=e}};$t.DEFAULT_UP=new k(0,1,0);var Bt=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},ph={type:"move"},Vi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,n),m=this._getHandJoint(c,y);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),g=.02,x=.005;c.inputState.pinching&&d>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ph)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Vc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},di={h:0,s:0,l:0};function lo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=il(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=lo(a,r,e+1/3),this.g=lo(a,r,e),this.b=lo(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=Vc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}copyLinearToSRGB(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return tt.workingToColorSpace(Vt.copy(this),e),Math.round(je(Vt.r*255,0,255))*65536+Math.round(je(Vt.g*255,0,255))*256+Math.round(je(Vt.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Vt.copy(this),t);let n=Vt.r,s=Vt.g,r=Vt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Wt){tt.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,s=Vt.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hn),this.setHSL(hn.h+e,hn.s+t,hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hn),e.getHSL(di),hn.s===0&&(hn.h=di.h),di.s===0&&(di.h=hn.h);let n=hs(hn.h,di.h,t),s=hs(hn.s,di.s,t),r=hs(hn.l,di.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new Je;Je.NAMES=Vc;var mi=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wt,this.environmentIntensity=1,this.environmentRotation=new wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},un=new k,On=new k,co=new k,Bn=new k,Ai=new k,Ci=new k,Gl=new k,ho=new k,uo=new k,fo=new k,po=new vt,mo=new vt,go=new vt,vs=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),un.subVectors(e,t),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){un.subVectors(s,t),On.subVectors(n,t),co.subVectors(e,t);let a=un.dot(un),o=un.dot(On),l=un.dot(co),c=On.dot(On),h=On.dot(co),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,g=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-g-x,x,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(a,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(e,t),mo.fromBufferAttribute(e,n),go.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(po,r.x),a.addScaledVector(mo,r.y),a.addScaledVector(go,r.z),a}static isFrontFacing(e,t,n,s){return un.subVectors(n,t),On.subVectors(e,t),un.cross(On).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),On.subVectors(this.a,this.b),un.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ai.subVectors(s,n),Ci.subVectors(r,n),ho.subVectors(e,n);let l=Ai.dot(ho),c=Ci.dot(ho);if(l<=0&&c<=0)return t.copy(n);uo.subVectors(e,s);let h=Ai.dot(uo),u=Ci.dot(uo);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ai,a);fo.subVectors(e,r);let g=Ai.dot(fo),x=Ci.dot(fo);if(x>=0&&g<=x)return t.copy(r);let y=g*c-l*x;if(y<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(Ci,o);let f=h*x-g*u;if(f<=0&&u-h>=0&&g-x>=0)return Gl.subVectors(r,s),o=(u-h)/(u-h+(g-x)),t.copy(s).addScaledVector(Gl,o);let m=1/(f+y+d);return a=y*m,o=d*m,t.copy(n).addScaledVector(Ai,a).addScaledVector(Ci,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)),nr.applyMatrix4(e.matrixWorld),this.union(nr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(rs),ir.subVectors(this.max,rs),Ri.subVectors(e.a,rs),Ii.subVectors(e.b,rs),Pi.subVectors(e.c,rs),!xo(mh,Ri,Ii,Pi,ir)))return!1;Yn.subVectors(Ii,Ri),Zn.subVectors(Pi,Ii),hi.subVectors(Ri,Pi);let t=[0,-Yn.z,Yn.y,0,-Zn.z,Zn.y,0,-hi.z,hi.y,Yn.z,0,-Yn.x,Zn.z,0,-Zn.x,hi.z,0,-hi.x,-Yn.y,Yn.x,0,-Zn.y,Zn.x,0,-hi.y,hi.x,0];return xo(t,Ri,Ii,Pi,ir)?(sr.crossVectors(Yn,Zn),t=[sr.x,sr.y,sr.z],xo(t,Ri,Ii,Pi,ir)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},kn=[new k,new k,new k,new k,new k,new k,new k,new k],fn=new k,nr=new Rn,Ri=new k,Ii=new k,Pi=new k,Yn=new k,Zn=new k,hi=new k,rs=new k,ir=new k,sr=new k,ui=new k,mh=[1,0,0,0,1,0,0,0,1];function xo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ui.fromArray(i,r);let o=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),l=e.dot(ui),c=t.dot(ui),h=n.dot(ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ct=new k,rr=new Ye,gh=0,mn=class extends An{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fc,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=e!==void 0?sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix3(e),this.setXY(t,rr.x,rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hc(e,this.array)}};var _s=class extends mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ys=class extends mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tt=class extends mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},xh=new Rn,as=new k,vo=new k,Kn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);let t=as.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(as,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(vo)),this.expandByPoint(as.copy(e.center).sub(vo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vh=0,on=new gt,_o=new $t,Li=new k,tn=new Rn,os=new Rn,Sn=new k,ar=new k,or=new k,xn=class i extends An{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gd(e)?ys:_s)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return _o.lookAt(e),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(ar.addVectors(this.boundingBox.min,tn.min),or.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(ar),this.boundingBox.expandByPoint(or)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];os.setFromBufferAttribute(o),this.morphTargetsRelative?(ar.addVectors(tn.min,os.min),or.addVectors(tn.max,os.max),tn.expandByPoint(ar),tn.expandByPoint(or)):(tn.expandByPoint(os.min),tn.expandByPoint(os.max))}tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Sn.fromBufferAttribute(o,c),l&&(Li.fromBufferAttribute(e,c),Sn.add(Li)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new k,l[U]=new k;let h=new k,u=new k,d=new k,g=new Ye,x=new Ye,y=new Ye,f=new k,m=new k;function w(U,C,F){c[U]=c[C]=c[F]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,F),g.fromBufferAttribute(r,U),x.fromBufferAttribute(r,C),y.fromBufferAttribute(r,F),u.sub(h),d.sub(h),x.sub(g),y.sub(g);let z=1/(x.x*y.y-y.x*x.y);isFinite(z)&&(f.copy(u).multiplyScalar(y.y).addScaledVector(d,-x.y).multiplyScalar(z),m.copy(d).multiplyScalar(x.x).addScaledVector(u,-y.x).multiplyScalar(z),o[U].add(f),o[C].add(f),o[F].add(f),l[U].add(m),l[C].add(m),l[F].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let U=0,C=R.length;U<C;++U){let F=R[U],z=F.start,L=F.count;for(let O=z,$=Math.min(e.count,z+L);O<$;O+=3)w(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let E=new k,T=new k,b=new k,p=new k;function S(U){b.fromBufferAttribute(s,U),p.copy(b);let C=o[U];E.copy(C),E.sub(b.multiplyScalar(b.dot(C))).normalize(),E.lengthSq()===0&&(Math.abs(p.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(p,E).normalize()),T.crossVectors(p,C);let z=T.dot(l[U])<0?-1:1;a.setXYZW(U,E.x,E.y,E.z,z)}for(let U=0,C=n.count;U<C;++U)c[U]&&S(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let d=0,g=e.count;d<g;d+=3){let x=e.getX(d+0),y=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,g=t.count;d<g;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),g=0,x=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?g=l[y]*o.data.stride+o.offset:g=l[y]*h;for(let m=0;m<h;m++)d[x++]=c[g++]}return new mn(d,h,u)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],g=e(d,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let g=c[u];h.push(g.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,g=u.length;d<g;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yo=new k,_h=new k,yh=new We,pn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yo.subVectors(n,t).cross(_h.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(yo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yh.getNormalMatrix(e),s=this.coplanarPoint(yo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bh=0,Hn=class extends An{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=Zi,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fo,this.blendDst=Oo,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ar,this.stencilZFail=Ar,this.stencilZPass=Ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var zn=new k,bo=new k,lr=new k,cr=new k,zr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bo.copy(e).add(t).multiplyScalar(.5),lr.copy(t).sub(e).normalize(),cr.copy(this.origin).sub(bo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(lr),o=cr.dot(this.direction),l=-cr.dot(lr),c=cr.lengthSq(),h=Math.abs(1-a*a),u,d,g,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let y=1/h;u*=y,d*=y,g=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),g=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),g=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),g=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),g=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),g=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(bo).addScaledVector(lr,d),g}intersectSphere(e,t){if(e.radius<0)return null;zn.subVectors(e.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,g=e.z-a.z,x=t.x-a.x,y=t.y-a.y,f=t.z-a.z,m=n.x-a.x,w=n.y-a.y,R=n.z-a.z,E=Math.abs(l),T=Math.abs(c),b=Math.abs(h),p,S,U,C,F,z,L,O,$,Y,V,ee;if(E>=T&&E>=b?(U=l,z=u,$=x,ee=m,l>=0?(p=c,S=h,C=d,F=g,L=y,O=f,Y=w,V=R):(p=h,S=c,C=g,F=d,L=f,O=y,Y=R,V=w)):T>=b?(U=c,z=d,$=y,ee=w,c>=0?(p=h,S=l,C=g,F=u,L=f,O=x,Y=R,V=m):(p=l,S=h,C=u,F=g,L=x,O=f,Y=m,V=R)):(U=h,z=g,$=f,ee=R,h>=0?(p=l,S=c,C=u,F=d,L=x,O=y,Y=m,V=w):(p=c,S=l,C=d,F=u,L=y,O=x,Y=w,V=m)),U===0)return null;let X=p/U,te=S/U,ve=1/U,ye=C-X*z,$e=F-te*z,j=L-X*$,pe=O-te*$,Se=Y-X*ee,Re=V-te*ee,fe=Se*pe-Re*j,Ie=ye*Re-$e*Se,ut=j*$e-pe*ye;if(s){if(fe<0||Ie<0||ut<0)return null}else if((fe<0||Ie<0||ut<0)&&(fe>0||Ie>0||ut>0))return null;let Pe=fe+Ie+ut;if(Pe===0)return null;let Ge=ve*(fe*z+Ie*$+ut*ee);return(Pe>0?Ge<0:Ge>0)?null:this.at(Ge/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gi=class extends Hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.combine=na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hl=new gt,fi=new zr,dr=new Kn,Vl=new k,hr=new k,ur=new k,fr=new k,Wl=new k,Xl=new k,$l=new k,pr=new Ye,mr=new Ye,gr=new Ye,So=new vt,xr=new vt,ql=new k,vr=new k,Ae=class extends $t{constructor(e=new xn,t=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){xr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(So.fromBufferAttribute(a[c],t),o?xr.addScaledVector(So,u):xr.addScaledVector(So.sub(n),u))}n.add(xr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(r),fi.copy(e.ray).recast(e.near),!(dr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(dr,Vl)===null||fi.origin.distanceToSquared(Vl)>(e.far-e.near)**2))&&(Hl.copy(r).invert(),fi.copy(e.ray).applyMatrix4(Hl),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let f=d[x],m=a[f.materialIndex],w=Math.max(f.start,g.start),R=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let E=w,T=R;E<T;E+=3){let b=o.getX(E),p=o.getX(E+1),S=o.getX(E+2);s=_r(this,m,e,n,c,h,u,b,p,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),y=Math.min(o.count,g.start+g.count);for(let f=x,m=y;f<m;f+=3){let w=o.getX(f),R=o.getX(f+1),E=o.getX(f+2);s=_r(this,a,e,n,c,h,u,w,R,E),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let f=d[x],m=a[f.materialIndex],w=Math.max(f.start,g.start),R=Math.min(l.count,Math.min(f.start+f.count,g.start+g.count));for(let E=w,T=R;E<T;E+=3){let b=E,p=E+1,S=E+2;s=_r(this,m,e,n,c,h,u,b,p,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let f=x,m=y;f<m;f+=3){let w=f,R=f+1,E=f+2;s=_r(this,a,e,n,c,h,u,w,R,E),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Sh(i,e,t,n,s,r,a,o){let l;if(e.side===kt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===si,o),l===null)return null;vr.copy(o),vr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(vr);return c<t.near||c>t.far?null:{distance:c,point:vr.clone(),object:i}}function _r(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,hr),i.getVertexAttribute("position",l,ur),i.getVertexAttribute("position",c,fr);let h=Sh(i,e,t,n,hr,ur,fr,ql);if(h){let u=new k;vs.getBarycoord(ql,hr,ur,fr,u),s&&(i.getVertexAttribute("uv",o,pr),i.getVertexAttribute("uv",l,mr),i.getVertexAttribute("uv",c,gr),h.uv=new Ye().addScaledVector(pr,u.x).addScaledVector(mr,u.y).addScaledVector(gr,u.z)),r&&(i.getVertexAttribute("uv1",o,pr),i.getVertexAttribute("uv1",l,mr),i.getVertexAttribute("uv1",c,gr),h.uv1=new Ye().addScaledVector(pr,u.x).addScaledVector(mr,u.y).addScaledVector(gr,u.z)),a&&(i.getVertexAttribute("normal",o,Wl),i.getVertexAttribute("normal",l,Xl),i.getVertexAttribute("normal",c,$l),h.normal=new k().addScaledVector(Wl,u.x).addScaledVector(Xl,u.y).addScaledVector($l,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};vs.getNormal(hr,ur,fr,d.normal),h.face=d,h.barycoord=u}return h}var bs=class extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Mt,h=Mt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ss=class extends mn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Di=new gt,Yl=new gt,yr=[],Zl=new Rn,Mh=new gt,ls=new Ae,cs=new Kn,Ms=class extends Ae{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mh)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Di),Zl.copy(e.boundingBox).applyMatrix4(Di),this.boundingBox.union(Zl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Di),cs.copy(e.boundingSphere).applyMatrix4(Di),this.boundingSphere.union(cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ls.geometry=this.geometry,ls.material=this.material,ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(n),e.ray.intersectsSphere(cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Di),Yl.multiplyMatrices(n,Di),ls.matrixWorld=Yl,ls.raycast(e,yr);for(let a=0,o=yr.length;a<o;a++){let l=yr[a];l.instanceId=r,l.object=this,t.push(l)}yr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bs(new Float32Array(s*this.count),s,this.count,oa,an));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},pi=new Kn,wh=new Ye(.5,.5),br=new k,jn=class{constructor(e=new pn,t=new pn,n=new pn,s=new pn,r=new pn,a=new pn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ln,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],g=r[7],x=r[8],y=r[9],f=r[10],m=r[11],w=r[12],R=r[13],E=r[14],T=r[15];if(s[0].setComponents(c-a,g-h,m-x,T-w).normalize(),s[1].setComponents(c+a,g+h,m+x,T+w).normalize(),s[2].setComponents(c+o,g+u,m+y,T+R).normalize(),s[3].setComponents(c-o,g-u,m-y,T-R).normalize(),n)s[4].setComponents(l,d,f,E).normalize(),s[5].setComponents(c-l,g-d,m-f,T-E).normalize();else if(s[4].setComponents(c-l,g-d,m-f,T-E).normalize(),t===ln)s[5].setComponents(c+l,g+d,m+f,T+E).normalize();else if(t===ki)s[5].setComponents(l,d,f,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){pi.center.set(0,0,0);let t=wh.distanceTo(e.center);return pi.radius=.7071067811865476+t,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(br.x=s.normal.x>0?e.max.x:e.min.x,br.y=s.normal.y>0?e.max.y:e.min.y,br.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(br)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jl=new gt,Gr=class i{constructor(){this.coordinateSystem=ln,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Jl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new jn),n[s].setFromProjectionMatrix(Jl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new jn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ws=class extends Kt{constructor(e=[],t=Wn,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qn=class extends Kt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vn=class extends Kt{constructor(e,t,n=vn,s,r,a,o=Mt,l=Mt,c,h=Tn,u=1){if(h!==Tn&&h!==Ln)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Es=class extends Vn{constructor(e,t=vn,n=Wn,s,r,a=Mt,o=Mt,l,c=Tn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ts=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_t=class i extends xn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,g=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(u,2));function x(y,f,m,w,R,E,T,b,p,S,U){let C=E/p,F=T/S,z=E/2,L=T/2,O=b/2,$=p+1,Y=S+1,V=0,ee=0,X=new k;for(let te=0;te<Y;te++){let ve=te*F-L;for(let ye=0;ye<$;ye++){let $e=ye*C-z;X[y]=$e*w,X[f]=ve*R,X[m]=O,c.push(X.x,X.y,X.z),X[y]=0,X[f]=0,X[m]=b>0?1:-1,h.push(X.x,X.y,X.z),u.push(ye/p),u.push(1-te/S),V+=1}}for(let te=0;te<S;te++)for(let ve=0;ve<p;ve++){let ye=d+ve+$*te,$e=d+ve+$*(te+1),j=d+(ve+1)+$*(te+1),pe=d+(ve+1)+$*te;l.push(ye,$e,pe),l.push($e,j,pe),ee+=6}o.addGroup(g,ee,U),g+=ee,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Rt=class i extends xn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],g=[],x=0,y=[],f=n/2,m=0;w(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Tt(u,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(g,2));function w(){let E=new k,T=new k,b=0,p=(t-e)/n;for(let S=0;S<=r;S++){let U=[],C=S/r,F=C*(t-e)+e;for(let z=0;z<=s;z++){let L=z/s,O=L*l+o,$=Math.sin(O),Y=Math.cos(O);T.x=F*$,T.y=-C*n+f,T.z=F*Y,u.push(T.x,T.y,T.z),E.set($,p,Y).normalize(),d.push(E.x,E.y,E.z),g.push(L,1-C),U.push(x++)}y.push(U)}for(let S=0;S<s;S++)for(let U=0;U<r;U++){let C=y[U][S],F=y[U+1][S],z=y[U+1][S+1],L=y[U][S+1];(e>0||U!==0)&&(h.push(C,F,L),b+=3),(t>0||U!==r-1)&&(h.push(F,z,L),b+=3)}c.addGroup(m,b,0),m+=b}function R(E){let T=x,b=new Ye,p=new k,S=0,U=E===!0?e:t,C=E===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,f*C,0),d.push(0,C,0),g.push(.5,.5),x++;let F=x;for(let z=0;z<=s;z++){let O=z/s*l+o,$=Math.cos(O),Y=Math.sin(O);p.x=U*Y,p.y=f*C,p.z=U*$,u.push(p.x,p.y,p.z),d.push(0,C,0),b.x=$*.5+.5,b.y=Y*.5*C+.5,g.push(b.x,b.y),x++}for(let z=0;z<s;z++){let L=T+z,O=F+z;E===!0?h.push(O,O+1,L):h.push(O+1,O,L),S+=3}c.addGroup(m,S,E===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var As=class i extends xn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,g=[],x=[],y=[],f=[];for(let m=0;m<h;m++){let w=m*d-a;for(let R=0;R<c;R++){let E=R*u-r;x.push(E,-w,0),y.push(0,0,1),f.push(R/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<o;w++){let R=w+c*m,E=w+c*(m+1),T=w+1+c*(m+1),b=w+1+c*m;g.push(R,E,b),g.push(E,T,b)}this.setIndex(g),this.setAttribute("position",new Tt(x,3)),this.setAttribute("normal",new Tt(y,3)),this.setAttribute("uv",new Tt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Wi=class i extends xn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,g=new k,x=new Ye;for(let y=0;y<=s;y++){for(let f=0;f<=n;f++){let m=r+f/n*a;g.x=u*Math.cos(m),g.y=u*Math.sin(m),l.push(g.x,g.y,g.z),c.push(0,0,1),x.x=(g.x/t+1)/2,x.y=(g.y/t+1)/2,h.push(x.x,x.y)}u+=d}for(let y=0;y<s;y++){let f=y*(n+1);for(let m=0;m<n;m++){let w=m+f,R=w,E=w+n+1,T=w+n+2,b=w+1;o.push(R,E,b),o.push(E,T,b)}}this.setIndex(o),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ei=class i extends xn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new k,g=new k,x=new k;for(let y=0;y<=n;y++){let f=a+y/n*o;for(let m=0;m<=s;m++){let w=m/s*r;g.x=(e+t*Math.cos(f))*Math.cos(w),g.y=(e+t*Math.cos(f))*Math.sin(w),g.z=t*Math.sin(f),c.push(g.x,g.y,g.z),d.x=e*Math.cos(w),d.y=e*Math.sin(w),x.subVectors(g,d).normalize(),h.push(x.x,x.y,x.z),u.push(m/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let f=1;f<=s;f++){let m=(s+1)*y+f-1,w=(s+1)*(y-1)+f-1,R=(s+1)*(y-1)+f,E=(s+1)*y+f;l.push(m,w,E),l.push(w,R,E)}this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Si(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Kl(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Kl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function qt(i){let e={};for(let t=0;t<i.length;t++){let n=Si(i[t]);for(let s in n)e[s]=n[s]}return e}function Kl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Eh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function rl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Wc={clone:Si,merge:qt},Th=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ah=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends Hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Th,this.fragmentShader=Ah,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Si(e.uniforms),this.uniformsGroups=Eh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Hr=class extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pt=class extends Hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xs,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Cs=class extends Hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xs,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.combine=na,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vr=class extends Hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wr=class extends Hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ni(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ti=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xr=class extends ti{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eo,endingEnd:Eo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case To:r=e,o=2*t-n;break;case Ao:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case To:a=e,l=2*n-t;break;case Ao:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,g=this._weightNext,x=(n-t)/(s-t),y=x*x,f=y*x,m=-d*f+2*d*y-d*x,w=(1+d)*f+(-1.5-2*d)*y+(-.5+d)*x+1,R=(-1-g)*f+(1.5+g)*y+.5*x,E=g*f-g*y;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+w*a[c+T]+R*a[l+T]+E*a[u+T];return r}},$r=class extends ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},qr=class extends ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Yr=class extends ti{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-t)/(s-t),y=1-x;for(let f=0;f!==o;++f)r[f]=a[c+f]*y+a[l+f]*x;return r}let d=o*2,g=e-1;for(let x=0;x!==o;++x){let y=a[c+x],f=a[l+x],m=g*d+x*2,w=u[m],R=u[m+1],E=e*d+x*2,T=h[E],b=h[E+1],p=Rh(n,t,w,T,s);r[x]=Xc(p,y,R,b,f)}return r}};function Xc(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ch(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Rh(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Xc(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ch(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ni(t,this.TimeBufferType),this.values=Ni(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ni(e.times,Array),values:Ni(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Sr(e.settings)&&(n.settings={inTangents:Ni(e.settings.inTangents,Array),outTangents:Ni(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $r(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Yr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case us:t=this.InterpolantFactoryMethodDiscrete;break;case Fr:t=this.InterpolantFactoryMethodLinear;break;case Tr:t=this.InterpolantFactoryMethodSmooth;break;case wo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return us;case this.InterpolantFactoryMethodLinear:return Fr;case this.InterpolantFactoryMethodSmooth:return Tr;case this.InterpolantFactoryMethodBezier:return wo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Sr(this.settings)&&(jl(this.settings.inTangents,e),jl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Sr(this.settings)&&(Ql(this.settings.inTangents,e),Ql(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Vd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Tr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,g=u+n;for(let x=0;x!==n;++x){let y=t[u+x];if(y!==t[d+x]||y!==t[g+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let g=0;g!==n;++g)t[d+g]=t[u+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Sr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ql(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=Fr;var ni=class extends sn{constructor(e,t,n){super(e,t,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=us;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Zr=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};Zr.prototype.ValueTypeName="color";var Jr=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};Jr.prototype.ValueTypeName="number";var Kr=class extends ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Rs=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Kr(this.times,this.values,this.getValueSize(),e)}};Rs.prototype.ValueTypeName="quaternion";Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends sn{constructor(e,t,n){super(e,t,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=us;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var jr=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};jr.prototype.ValueTypeName="vector";var Qr=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let g=c[u],x=c[u+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$c=new Qr,ea=class{constructor(e){this.manager=e!==void 0?e:$c,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi=class extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Is=class extends Xi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Mo=new gt,ec=new k,tc=new k,Ps=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=jt,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jn,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ec.setFromMatrixPosition(e.matrixWorld),t.position.copy(ec),tc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Mo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Mo,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ki||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Mo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mr=new k,wr=new Cn,Mn=new k,Ls=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mr,wr,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mr,wr,Mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Mr,wr,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mr,wr,Mn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Jn=new k,nc=new Ye,ic=new Ye,Xt=class extends Ls{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gi*2*Math.atan(Math.tan(ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,nc,ic),t.subVectors(ic,nc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ds*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Co=class extends Ps{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0}},xi=class extends Xi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Co}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ds=class extends Ls{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ro=class extends Ps{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$i=class extends Xi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Ro}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ui=-90,Fi=1,qi=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(Ui,Fi,e,t);s.layers=this.layers,this.add(s);let r=new Xt(Ui,Fi,e,t);r.layers=this.layers,this.add(r);let a=new Xt(Ui,Fi,e,t);a.layers=this.layers,this.add(a);let o=new Xt(Ui,Fi,e,t);o.layers=this.layers,this.add(o);let l=new Xt(Ui,Fi,e,t);l.layers=this.layers,this.add(l);let c=new Xt(Ui,Fi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ki)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,g),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ta=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var al="\\[\\]\\.:\\/",Ih=new RegExp("["+al+"]","g"),ol="[^"+al+"]",Ph="[^"+al.replace("\\.","")+"]",Lh=/((?:WC+[\/:])*)/.source.replace("WC",ol),Dh=/(WCOD+)?/.source.replace("WCOD",Ph),Nh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ol),Uh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ol),Fh=new RegExp("^"+Lh+Dh+Nh+Uh+"$"),Oh=["material","materials","bones","map"],Er=["__proto__","constructor","prototype"],Io=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ih,"")}static parseTrackName(e){let t=Fh.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Oh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(Er.includes(n)||Er.includes(t.objectIndex)||Er.includes(s)||Er.includes(r)){ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Io;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ug=new Float32Array(1);var Ns=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Be("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Po=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ll(i,e,t,n){let s=Bh(n);switch(t){case Jo:return i*e;case oa:return i*e/s.components*s.byteLength;case la:return i*e/s.components*s.byteLength;case ai:return i*e*2/s.components*s.byteLength;case ca:return i*e*2/s.components*s.byteLength;case Ko:return i*e*3/s.components*s.byteLength;case yn:return i*e*4/s.components*s.byteLength;case da:return i*e*4/s.components*s.byteLength;case ks:case zs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gs:case Hs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ua:case pa:return Math.max(i,16)*Math.max(e,8)/4;case ha:case fa:return Math.max(i,8)*Math.max(e,8)/2;case ma:case ga:case va:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xa:case Vs:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case La:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Da:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ua:case Fa:case Oa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ba:case ka:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ws:case za:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bh(i){switch(i){case jt:case $o:return{byteLength:1,components:1};case Ji:case qo:case _n:return{byteLength:2,components:1};case ra:case aa:return{byteLength:2,components:4};case vn:case sa:case an:return{byteLength:4,components:1};case Yo:case Zo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zh(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let g=0;for(let x=1;x<d.length;x++){let y=d[g],f=d[x];f.start<=y.start+y.count+1?y.count=Math.max(y.count,f.start+f.count-y.start):(++g,d[g]=f)}d.length=g+1;for(let x=0,y=d.length;x<y;x++){let f=d[x];i.bufferSubData(h,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Gh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hh=`#ifdef USE_ALPHAHASH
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
#endif`,Vh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$h=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Yh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zh=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Jh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eu=`#ifdef USE_IRIDESCENCE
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
#endif`,tu=`#ifdef USE_BUMPMAP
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
#endif`,nu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,su=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ru=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,au=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,du=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,hu=`vec3 transformedNormal = objectNormal;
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
#endif`,uu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gu="gl_FragColor = linearToOutputTexel( gl_FragColor );",xu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,_u=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yu=`#ifdef USE_ENVMAP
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
#endif`,bu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Su=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Mu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Au=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Cu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ru=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Lu=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Du=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ou=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Bu=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ku=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hu=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Vu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$u=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ju=`#if defined( USE_POINTS_UV )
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
#endif`,Ku=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ju=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ef=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nf=`#ifdef USE_MORPHTARGETS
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
#endif`,sf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,af=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,df=`#ifdef USE_NORMALMAP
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
#endif`,hf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,xf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_f=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,wf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Ef=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Tf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Af=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cf=`#ifdef USE_SKINNING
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
#endif`,Rf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,If=`#ifdef USE_SKINNING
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
#endif`,Pf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Df=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uf=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ff=`#ifdef USE_TRANSMISSION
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
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,zf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hf=`uniform sampler2D t2D;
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
}`,Vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$f=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`#include <common>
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
}`,Yf=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zf=`#define DISTANCE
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
}`,Jf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qf=`uniform float scale;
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
}`,ep=`uniform vec3 diffuse;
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
}`,tp=`#include <common>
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
}`,np=`uniform vec3 diffuse;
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
}`,ip=`#define LAMBERT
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
}`,sp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,rp=`#define MATCAP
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
}`,ap=`#define MATCAP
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
}`,op=`#define NORMAL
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
}`,lp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cp=`#define PHONG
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
}`,dp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,hp=`#define STANDARD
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
}`,up=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,fp=`#define TOON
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
}`,pp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,mp=`uniform float size;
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
}`,gp=`uniform vec3 diffuse;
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
}`,xp=`#include <common>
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
}`,vp=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,_p=`uniform float rotation;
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
}`,yp=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Gh,alphahash_pars_fragment:Hh,alphamap_fragment:Vh,alphamap_pars_fragment:Wh,alphatest_fragment:Xh,alphatest_pars_fragment:$h,aomap_fragment:qh,aomap_pars_fragment:Yh,batching_pars_vertex:Zh,batching_vertex:Jh,begin_vertex:Kh,beginnormal_vertex:jh,bsdfs:Qh,iridescence_fragment:eu,bumpmap_pars_fragment:tu,clipping_planes_fragment:nu,clipping_planes_pars_fragment:iu,clipping_planes_pars_vertex:su,clipping_planes_vertex:ru,color_fragment:au,color_pars_fragment:ou,color_pars_vertex:lu,color_vertex:cu,common:du,defaultnormal_vertex:hu,displacementmap_pars_vertex:uu,displacementmap_vertex:fu,emissivemap_fragment:pu,emissivemap_pars_fragment:mu,colorspace_fragment:gu,colorspace_pars_fragment:xu,envmap_fragment:vu,envmap_common_pars_fragment:_u,envmap_pars_fragment:yu,envmap_pars_vertex:bu,envmap_physical_pars_fragment:Lu,envmap_vertex:Su,fog_vertex:Mu,fog_pars_vertex:wu,fog_fragment:Eu,fog_pars_fragment:Tu,gradientmap_pars_fragment:Au,lightmap_pars_fragment:Cu,lights_lambert_fragment:Ru,lights_lambert_pars_fragment:Iu,lights_pars_begin:Pu,lights_toon_fragment:Du,lights_toon_pars_fragment:Nu,lights_phong_fragment:Uu,lights_phong_pars_fragment:Fu,lights_physical_fragment:Ou,lights_physical_pars_fragment:Bu,lights_fragment_begin:ku,lights_fragment_maps:zu,lights_fragment_end:Gu,lightprobes_pars_fragment:Hu,logdepthbuf_fragment:Vu,logdepthbuf_pars_fragment:Wu,logdepthbuf_pars_vertex:Xu,logdepthbuf_vertex:$u,map_fragment:qu,map_pars_fragment:Yu,map_particle_fragment:Zu,map_particle_pars_fragment:Ju,metalnessmap_fragment:Ku,metalnessmap_pars_fragment:ju,morphinstance_vertex:Qu,morphcolor_vertex:ef,morphnormal_vertex:tf,morphtarget_pars_vertex:nf,morphtarget_vertex:sf,normal_fragment_begin:rf,normal_fragment_maps:af,normal_pars_fragment:of,normal_pars_vertex:lf,normal_vertex:cf,normalmap_pars_fragment:df,clearcoat_normal_fragment_begin:hf,clearcoat_normal_fragment_maps:uf,clearcoat_pars_fragment:ff,iridescence_pars_fragment:pf,opaque_fragment:mf,packing:gf,premultiplied_alpha_fragment:xf,project_vertex:vf,dithering_fragment:_f,dithering_pars_fragment:yf,roughnessmap_fragment:bf,roughnessmap_pars_fragment:Sf,shadowmap_pars_fragment:Mf,shadowmap_pars_vertex:wf,shadowmap_vertex:Ef,shadowmask_pars_fragment:Tf,skinbase_vertex:Af,skinning_pars_vertex:Cf,skinning_vertex:Rf,skinnormal_vertex:If,specularmap_fragment:Pf,specularmap_pars_fragment:Lf,tonemapping_fragment:Df,tonemapping_pars_fragment:Nf,transmission_fragment:Uf,transmission_pars_fragment:Ff,uv_pars_fragment:Of,uv_pars_vertex:Bf,uv_vertex:kf,worldpos_vertex:zf,background_vert:Gf,background_frag:Hf,backgroundCube_vert:Vf,backgroundCube_frag:Wf,cube_vert:Xf,cube_frag:$f,depth_vert:qf,depth_frag:Yf,distance_vert:Zf,distance_frag:Jf,equirect_vert:Kf,equirect_frag:jf,linedashed_vert:Qf,linedashed_frag:ep,meshbasic_vert:tp,meshbasic_frag:np,meshlambert_vert:ip,meshlambert_frag:sp,meshmatcap_vert:rp,meshmatcap_frag:ap,meshnormal_vert:op,meshnormal_frag:lp,meshphong_vert:cp,meshphong_frag:dp,meshphysical_vert:hp,meshphysical_frag:up,meshtoon_vert:fp,meshtoon_frag:pp,points_vert:mp,points_frag:gp,shadow_vert:xp,shadow_frag:vp,sprite_vert:_p,sprite_frag:yp},Js=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ws(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _t(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:vi});r.uniforms.tEquirect.value=t;let a=new Ae(s,r),o=t.minFilter;return t.minFilter===yi&&(t.minFilter=Jt),new qi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Va=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qi(1,10,null),this._boxMesh=new Ae(new _t(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Wn||e.mapping===ri?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wa(i,e,t){return new Js(i,{minFilter:yi,generateMipmaps:e,type:_n,colorSpace:fs,depthBuffer:t})}function es(i,e,t){return new In({name:i,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:kt,blending:vi,depthTest:!1,depthWrite:!1})}function qc(i){return es(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Yc(i){return es(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bp=256,Zc=256,Sp=512,hl=class{constructor(e){this._cubeMapGenerator=new Va(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max($s(6/r),16),bp),o=Math.min(2*a,Zc),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Wa(a,!1,!1),n.texture.minFilter=Jt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Mp());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Wn||e.mapping===ri?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max($s(s),Zc),Sp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wa(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Mp(){return es("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var _e={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Nn={basic:{uniforms:qt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:qt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:qt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:qt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:qt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:qt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:qt([_e.points,_e.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:qt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:qt([_e.common,_e.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:qt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:qt([_e.sprite,_e.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:qt([_e.common,_e.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:qt([_e.lights,_e.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Nn.physical={uniforms:qt([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Ga={r:0,b:0,g:0},wp=new gt,md=new We;md.set(-1,0,0,0,1,0,0,0,1);function Ep(i,e,t,n,s,r){let a=new Je(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,g=new WeakMap,x=null;function y(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let p=b.mapping;(p===Wn||p===ri||p===Os||p===Bs)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=f(T):b=e.get(b)}return b}function f(T){let b=T.background,p=g.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},g.set(T,p));let S=T.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==S){let U=b.image;if(!(U&&(b.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;x===null&&(x=new hl(i)),p.renderTarget=x.fromTexture(b,S,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function m(T){let b=!1,p=y(T);p===null?R(a,o):p&&p.isColor&&(R(p,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(T,b){let p=y(b);p&&p.isCubeTexture?(c===void 0&&(c=new Ae(new _t(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Si(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,U,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wp.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(md),c.material.toneMapped=tt.getTransfer(p.colorSpace)!==dt,(h!==p||u!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ae(new As(2,2),new In({name:"BackgroundMaterial",uniforms:Si(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=tt.getTransfer(p.colorSpace)!==dt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function R(T,b){T.getRGB(Ga,rl(i)),t.buffers.color.setClear(Ga.r,Ga.g,Ga.b,b,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),o=b,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,R(a,o)},render:m,addToRenderList:w,dispose:E}}function Tp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(F,z,L,O,$){let Y=!1,V=u(F,O,L,z);r!==V&&(r=V,c(r.object)),Y=g(F,O,L,$),Y&&x(F,O,L,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,E(F,z,L,O),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,z,L,O){let $=O.wireframe===!0,Y=n[z.id];Y===void 0&&(Y={},n[z.id]=Y);let V=F.isInstancedMesh===!0?F.id:0,ee=Y[V];ee===void 0&&(ee={},Y[V]=ee);let X=ee[L.id];X===void 0&&(X={},ee[L.id]=X);let te=X[$];return te===void 0&&(te=d(l()),X[$]=te),te}function d(F){let z=[],L=[],O=[];for(let $=0;$<t;$++)z[$]=0,L[$]=0,O[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:L,attributeDivisors:O,object:F,attributes:{},index:null}}function g(F,z,L,O){let $=r.attributes,Y=z.attributes,V=0,ee=L.getAttributes();for(let X in ee)if(ee[X].location>=0){let ve=$[X],ye=Y[X];if(ye===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(ye=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(ye=F.instanceColor)),ve===void 0||ve.attribute!==ye||ye&&ve.data!==ye.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function x(F,z,L,O){let $={},Y=z.attributes,V=0,ee=L.getAttributes();for(let X in ee)if(ee[X].location>=0){let ve=Y[X];ve===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(ve=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(ve=F.instanceColor));let ye={};ye.attribute=ve,ve&&ve.data&&(ye.data=ve.data),$[X]=ye,V++}r.attributes=$,r.attributesNum=V,r.index=O}function y(){let F=r.newAttributes;for(let z=0,L=F.length;z<L;z++)F[z]=0}function f(F){m(F,0)}function m(F,z){let L=r.newAttributes,O=r.enabledAttributes,$=r.attributeDivisors;L[F]=1,O[F]===0&&(i.enableVertexAttribArray(F),O[F]=1),$[F]!==z&&(i.vertexAttribDivisor(F,z),$[F]=z)}function w(){let F=r.newAttributes,z=r.enabledAttributes;for(let L=0,O=z.length;L<O;L++)z[L]!==F[L]&&(i.disableVertexAttribArray(L),z[L]=0)}function R(F,z,L,O,$,Y,V){V===!0?i.vertexAttribIPointer(F,z,L,$,Y):i.vertexAttribPointer(F,z,L,O,$,Y)}function E(F,z,L,O){y();let $=O.attributes,Y=L.getAttributes(),V=z.defaultAttributeValues;for(let ee in Y){let X=Y[ee];if(X.location>=0){let te=$[ee];if(te===void 0&&(ee==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),ee==="instanceColor"&&F.instanceColor&&(te=F.instanceColor)),te!==void 0){let ve=te.normalized,ye=te.itemSize,$e=e.get(te);if($e===void 0)continue;let j=$e.buffer,pe=$e.type,Se=$e.bytesPerElement,Re=pe===i.INT||pe===i.UNSIGNED_INT||te.gpuType===sa;if(te.isInterleavedBufferAttribute){let fe=te.data,Ie=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,ut=te.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Pe=0;Pe<X.locationSize;Pe++)m(X.location+Pe,fe.meshPerAttribute);F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Pe=0;Pe<X.locationSize;Pe++)f(X.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Pe=0;Pe<X.locationSize;Pe++)R(X.location+Pe,ye/X.locationSize,pe,ve,Ie*Se,(ut+ye/X.locationSize*Pe)*Se,Re)}else{if(te.isInstancedBufferAttribute){for(let fe=0;fe<X.locationSize;fe++)m(X.location+fe,te.meshPerAttribute);F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let fe=0;fe<X.locationSize;fe++)f(X.location+fe);i.bindBuffer(i.ARRAY_BUFFER,j);for(let fe=0;fe<X.locationSize;fe++)R(X.location+fe,ye/X.locationSize,pe,ve,ye*Se,ye/X.locationSize*fe*Se,Re)}}else if(V!==void 0){let ve=V[ee];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(X.location,ve);break;case 3:i.vertexAttrib3fv(X.location,ve);break;case 4:i.vertexAttrib4fv(X.location,ve);break;default:i.vertexAttrib1fv(X.location,ve)}}}}w()}function T(){U();for(let F in n){let z=n[F];for(let L in z){let O=z[L];for(let $ in O){let Y=O[$];for(let V in Y)h(Y[V].object),delete Y[V];delete O[$]}}delete n[F]}}function b(F){if(n[F.id]===void 0)return;let z=n[F.id];for(let L in z){let O=z[L];for(let $ in O){let Y=O[$];for(let V in Y)h(Y[V].object),delete Y[V];delete O[$]}}delete n[F.id]}function p(F){for(let z in n){let L=n[z];for(let O in L){let $=L[O];if($[F.id]===void 0)continue;let Y=$[F.id];for(let V in Y)h(Y[V].object),delete Y[V];delete $[F.id]}}}function S(F){for(let z in n){let L=n[z],O=F.isInstancedMesh===!0?F.id:0,$=L[O];if($!==void 0){for(let Y in $){let V=$[Y];for(let ee in V)h(V[ee].object),delete V[ee];delete $[Y]}delete L[O],Object.keys(L).length===0&&delete n[z]}}}function U(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:f,disableUnusedAttributes:w}}function Ap(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let g=0;g<h;g++)d+=c[g];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Cp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==yn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let S=p===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==jt&&p!==an&&!S&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:w,maxVaryings:R,maxFragmentUniforms:E,maxSamples:T,samples:b}}function Rp(i){let e=this,t=null,n=0,s=!1,r=!1,a=new pn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let g=u.length!==0||d||n!==0||s;return s=d,n=u.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,g){let x=u.clippingPlanes,y=u.clipIntersection,f=u.clipShadows,m=i.get(u);if(!s||x===null||x.length===0||r&&!f)r?h(null):c();else{let w=r?0:n,R=w*4,E=m.clippingState||null;l.value=E,E=h(x,d,R,g);for(let T=0;T!==R;++T)E[T]=t[T];m.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,g,x){let y=u!==null?u.length:0,f=null;if(y!==0){if(f=l.value,x!==!0||f===null){let m=g+y*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(f===null||f.length<m)&&(f=new Float32Array(m));for(let R=0,E=g;R!==y;++R,E+=4)a.copy(u[R]).applyMatrix4(w,o),a.normal.toArray(f,E),f[E+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}var Jc=256,Ip=3,Pp=20,gd=256,xd=16,Lp=3,Dp=new k,Np=new Je,Qi=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Va(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Dp}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Np));let f=new qi(n,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=g,l.autoClearStencil=x,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jc,$s(e))}_fromTexture(e,t){e.mapping===Wn||e.mapping===ri?this._setSize(e.image.length===0?Jc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Wa(e,!1,!1),n=Math.log2(e)-Ip;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wa(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Up(),this._integrationMaterial=Fp());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Lp)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(gd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Op());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Up(){return es("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Fp(){return es("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Op(){return es("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Bp(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,g=!1){return d==null?null:g?a(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===Os||g===Bs)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let y=new Js(x.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,x=g===Os||g===Bs,y=g===Wn||g===ri;if(x||y){let f=t.get(d),m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Qi(i)),f=x?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let w=d.image;return x&&w&&w.height>0||y&&w&&l(w)?(n===null&&(n=new Qi(i)),f=x?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,g){return g===Os?d.mapping=Wn:g===Bs&&(d.mapping=ri),d}function l(d){let g=0,x=6;for(let y=0;y<x;y++)d[y]!==void 0&&g++;return g===x}function c(d){let g=d.target;g.removeEventListener("dispose",c);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function h(d){let g=d.target;g.removeEventListener("dispose",h);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function kp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&En("WebGLRenderer: "+n+" extension not supported."),s}}}function zp(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let f in x.attributes)e.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);y&&(e.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(x){let y=x.attributes;for(let f in y)e.update(y[f],i.ARRAY_BUFFER)}function u(x){let y=x.index,f=x.attributes.position,m=0;if(f===void 0)return;let w=y!==null?y.count:f.count-1,R=f.count>=65535?ys:_s,E=new R(Math.ceil(w/3)*6,1),T=E.array;if(y!==null){let p=y.array;m=y.version;for(let S=0,U=0;S<w;S+=3){let C=p[S+0],F=p[S+1],z=p[S+2];T[U++]=C,T[U++]=F,T[U++]=F,T[U++]=z,T[U++]=z,T[U++]=C}}else{m=f.version;for(let p=0,S=0;p<w;p+=3){let U=p+0,C=p+1,F=p+2;T[S++]=U,T[S++]=C,T[S++]=C,T[S++]=F,T[S++]=F,T[S++]=U}}E.version=m;let b=r.get(x);b&&e.remove(b),r.set(x,E)}function d(x){let y=r.get(x);if(y){let f=x.index;f!==null&&y.version<f.version&&u(x)}else u(x);return r.get(x)}function g(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:g}}function Gp(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*a,g),t.update(d,n,g))}function h(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let y=0;for(let f=0;f<g;f++)y+=d[f];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Hp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Vp(i,e,t){let n=new WeakMap,s=new vt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let U=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],R=0;g===!0&&(R=1),x===!0&&(R=2),y===!0&&(R=3);let E=o.attributes.position.count*R,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let b=new Float32Array(E*T*4*u),p=new gs(b,E,T,u);p.type=an,p.needsUpdate=!0;let S=R*4;for(let C=0;C<u;C++){let F=f[C],z=m[C],L=w[C],O=E*T*4*C;for(let $=0;$<F.count;$++){let Y=$*S;g===!0&&(s.fromBufferAttribute(F,$),b[O+Y+0]=s.x,b[O+Y+1]=s.y,b[O+Y+2]=s.z,b[O+Y+3]=0),x===!0&&(s.fromBufferAttribute(z,$),b[O+Y+4]=s.x,b[O+Y+5]=s.y,b[O+Y+6]=s.z,b[O+Y+7]=0),y===!0&&(s.fromBufferAttribute(L,$),b[O+Y+8]=s.x,b[O+Y+9]=s.y,b[O+Y+10]=s.z,b[O+Y+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new Ye(E,T)},n.set(o,d),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let y=0;y<c.length;y++)g+=c[y];let x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Wp(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Xp={[Bo]:"LINEAR_TONE_MAPPING",[ko]:"REINHARD_TONE_MAPPING",[zo]:"CINEON_TONE_MAPPING",[Fs]:"ACES_FILMIC_TONE_MAPPING",[Ho]:"AGX_TONE_MAPPING",[Vo]:"NEUTRAL_TONE_MAPPING",[Go]:"CUSTOM_TONE_MAPPING"};function $p(i,e,t,n,s,r){let a=new nn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new xn;h.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Tt([0,2,0,0,2,0],2));let u=new Hr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ae(h,u),g=new Ds(-1,1,1,-1,0,1),x=null,y=null,f=!1,m,w=null,R=[],E=!1,T=performance.now();this.setSize=function(b,p){a.setSize(b,p),o!==null&&o.setSize(b,p),l!==null&&l.setSize(b,p);for(let S=0;S<R.length;S++){let U=R[S];U.setSize&&U.setSize(b,p)}},this.setEffects=function(b){R=b,E=R.length>0&&R[0].isRenderPass===!0;let p=a.width,S=a.height;R.length>0&&o===null&&(o=new nn(p,S,{type:_n,depthBuffer:!1,stencilBuffer:!1}),l=new nn(p,S,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&R.some(C=>C.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new Vn(p,S),r===!0&&(c.format=Ln,c.type=bi)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let C=0;C<R.length;C++){let F=R[C];F.setSize&&F.setSize(p,S),U&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(b,p){if(f||b.toneMapping===Pn&&R.length===0)return!1;if(w=p,p!==null){let S=p.width,U=p.height;(a.width!==S||a.height!==U)&&this.setSize(S,U)}return E===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Pn,!0},this.hasRenderPass=function(){return E},this.end=function(b){b.toneMapping=m,f=!0;let p=performance.now(),S=(p-T)/1e3;T=p;let U=a,C=o;for(let F=0;F<R.length;F++){let z=R[F];z.enabled!==!1&&(z.render(b,C,U,S),z.needsSwap!==!1&&(U=C,C=C===o?l:o))}if(x!==b.outputColorSpace||y!==b.toneMapping){x=b.outputColorSpace,y=b.toneMapping,u.defines={},tt.getTransfer(x)===dt&&(u.defines.SRGB_TRANSFER="");let F=Xp[y];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=U.texture,b.setRenderTarget(w),b.render(d,g),w=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var vd=new Kt,_d=new Vn(1,1),yd=new Es(1),bd=new gs,Sd=new kr,Md=new ws,Kc=[],jc=[],Qc=new Float32Array(16),ed=new Float32Array(9),td=new Float32Array(4);function ts(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kc[s];if(r===void 0&&(r=new Float32Array(s),Kc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $a(i,e){let t=jc[e];t===void 0&&(t=new Int32Array(e),jc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function Zp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function Jp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function Kp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;td.set(n),i.uniformMatrix2fv(this.addr,!1,td),Dt(t,n)}}function jp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;ed.set(n),i.uniformMatrix3fv(this.addr,!1,ed),Dt(t,n)}}function Qp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Qc.set(n),i.uniformMatrix4fv(this.addr,!1,Qc),Dt(t,n)}}function em(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function sm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function qa(i){return i.version===0&&(i.compareFunction=el,i.needsUpdate=!0),i}function lm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=qa(_d):r=vd,t.setTexture2D(e||r,s)}function cm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Sd,s)}function dm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=qa(yd):r=Md,t.setTextureCube(e||r,s)}function hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bd,s)}function um(i){switch(i){case 5126:return qp;case 35664:return Yp;case 35665:return Zp;case 35666:return Jp;case 35674:return Kp;case 35675:return jp;case 35676:return Qp;case 5124:case 35670:return em;case 35667:case 35671:return tm;case 35668:case 35672:return nm;case 35669:case 35673:return im;case 5125:return sm;case 36294:return rm;case 36295:return am;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return cm;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return hm}}function fm(i,e){i.uniform1fv(this.addr,e)}function pm(i,e){let t=ts(e,this.size,2);i.uniform2fv(this.addr,t)}function mm(i,e){let t=ts(e,this.size,3);i.uniform3fv(this.addr,t)}function gm(i,e){let t=ts(e,this.size,4);i.uniform4fv(this.addr,t)}function xm(i,e){let t=ts(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function vm(i,e){let t=ts(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _m(i,e){let t=ts(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ym(i,e){i.uniform1iv(this.addr,e)}function bm(i,e){i.uniform2iv(this.addr,e)}function Sm(i,e){i.uniform3iv(this.addr,e)}function Mm(i,e){i.uniform4iv(this.addr,e)}function wm(i,e){i.uniform1uiv(this.addr,e)}function Em(i,e){i.uniform2uiv(this.addr,e)}function Tm(i,e){i.uniform3uiv(this.addr,e)}function Am(i,e){i.uniform4uiv(this.addr,e)}function Cm(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=qa(_d):a=vd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Rm(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Sd,r[a])}function Im(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=qa(yd):a=Md;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Pm(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bd,r[a])}function Lm(i){switch(i){case 5126:return fm;case 35664:return pm;case 35665:return mm;case 35666:return gm;case 35674:return xm;case 35675:return vm;case 35676:return _m;case 5124:case 35670:return ym;case 35667:case 35671:return bm;case 35668:case 35672:return Sm;case 35669:case 35673:return Mm;case 5125:return wm;case 36294:return Em;case 36295:return Tm;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Pm}}var ul=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=um(t.type)}},fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lm(t.type)}},pl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},cl=/(\w+)(\])?(\[|\.)?/g;function nd(i,e){i.seq.push(e),i.map[e.id]=e}function Dm(i,e,t){let n=i.name,s=n.length;for(cl.lastIndex=0;;){let r=cl.exec(n),a=cl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){nd(t,c===void 0?new ul(o,i,e):new fl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new pl(o),nd(t,u)),t=u}}}var ji=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Dm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function id(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Nm=37297,Um=0;function Fm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var sd=new We;function Om(i){tt._getMatrix(sd,tt.workingColorSpace,i);let e=`mat3( ${sd.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case ps:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Fm(i.getShaderSource(e),o)}else return r}function Bm(i,e){let t=Om(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var km={[Bo]:"Linear",[ko]:"Reinhard",[zo]:"Cineon",[Fs]:"ACESFilmic",[Ho]:"AgX",[Vo]:"Neutral",[Go]:"Custom"};function zm(i,e){let t=km[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ha=new k;function Gm(){tt.getLuminanceCoefficients(Ha);let i=Ha.x.toFixed(4),e=Ha.y.toFixed(4),t=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function Vm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Zs(i){return i!==""}function ad(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function od(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(i){return i.replace(Xm,$m)}function $m(i,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ml(t)}var qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(i){return i.replace(qm,Ym)}function Ym(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cd(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Zm={[Us]:"SHADOWMAP_TYPE_PCF",[Yi]:"SHADOWMAP_TYPE_VSM"};function Jm(i){return Zm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Km={[ri]:"ENVMAP_MODE_REFRACTION"};function jm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Km[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qm={[na]:"ENVMAP_BLENDING_MULTIPLY",[Ec]:"ENVMAP_BLENDING_MIX",[Tc]:"ENVMAP_BLENDING_ADD"};function eg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qm[i.combine]||"ENVMAP_BLENDING_NONE"}function tg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Jm(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=jm(t),u=eg(t),d=Hm(t),g=Vm(r),x=s.createProgram(),y,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zs).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zs).join(`
`),f.length>0&&(f+=`
`)):(y=[cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),f=[cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Pn?zm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Bm("linearToOutputTexel",t.outputColorSpace),Gm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zs).join(`
`)),a=ml(a),a=ad(a,t),a=od(a,t),o=ml(o),o=ad(o,t),o=od(o,t),a=ld(a),o=ld(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=m+y+a,R=m+f+o,E=id(s,s.VERTEX_SHADER,w),T=id(s,s.FRAGMENT_SHADER,R);s.attachShader(x,E),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(C){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(E)||"",L=s.getShaderInfoLog(T)||"",O=F.trim(),$=z.trim(),Y=L.trim(),V=!0,ee=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,T);else{let X=rd(s,E,"vertex"),te=rd(s,T,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+X+`
`+te)}else O!==""?Be("WebGLProgram: Program Info Log:",O):($===""||Y==="")&&(ee=!1);ee&&(C.diagnostics={runnable:V,programLog:O,vertexShader:{log:$,prefix:y},fragmentShader:{log:Y,prefix:f}})}s.deleteShader(E),s.deleteShader(T),p=new ji(s,x),S=Wm(s,x)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(x,Nm)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Um++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}var ng=0,gl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xl(e),t.set(e,n)),n}},xl=class{constructor(e){this.id=ng++,this.code=e,this.usedTimes=0}};function ig(i){return i===ai||i===Vs||i===Ws}function sg(i,e,t,n,s,r){let a=new xs,o=new gl,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,S,U,C,F,z){let L=C.fog,O=F.geometry,$=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,Y=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,V=e.get(p.envMap||$,Y),ee=d[p.type],X=n.precision;p.precision!==null&&(X=n.getMaxPrecision(p.precision),X!==p.precision&&Be("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let te=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ve=te!==void 0?te.length:0,ye=0;O.morphAttributes.position!==void 0&&(ye=1),O.morphAttributes.normal!==void 0&&(ye=2),O.morphAttributes.color!==void 0&&(ye=3);let $e,j,pe,Se;if(ee){let de=Nn[ee];$e=de.vertexShader,j=de.fragmentShader}else{$e=p.vertexShader,j=p.fragmentShader;let de=o.getVertexShaderStage(p),Oe=o.getFragmentShaderStage(p);o.update(p,de,Oe),pe=de.id,Se=Oe.id}let Re=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Ie=F.isInstancedMesh===!0,ut=F.isBatchedMesh===!0,Pe=!!p.map,Ge=!!p.matcap,ot=!!V,qe=ot&&V.isPMREMTexture===!0,ft=!!p.aoMap,it=!!p.lightMap,ht=!!p.bumpMap&&p.wireframe===!1,st=!!p.normalMap,Nt=!!p.displacementMap,Xe=!!p.emissiveMap,pt=!!p.metalnessMap,Ut=!!p.roughnessMap,At=p.anisotropy>0,D=p.clearcoat>0,Ft=p.diffuseRoughness>0,nt=p.dispersion>0,Qe=p.retroreflectivity>0,oe=p.iridescence>0,lt=p.sheen>0,Ce=p.transmission>0,De=At&&!!p.anisotropyMap,M=D&&!!p.clearcoatMap,v=D&&!!p.clearcoatNormalMap,B=D&&!!p.clearcoatRoughnessMap,se=Ft&&!!p.diffuseRoughnessMap,Q=oe&&!!p.iridescenceMap,ae=oe&&!!p.iridescenceThicknessMap,he=lt&&!!p.sheenColorMap,J=lt&&!!p.sheenRoughnessMap,N=!!p.specularMap,K=!!p.specularColorMap,ue=!!p.specularIntensityMap,A=Ce&&!!p.transmissionMap,W=Ce&&!!p.thicknessMap,Z=!!p.gradientMap,re=!!p.alphaMap,le=p.alphaTest>0,ce=!!p.alphaHash,Le=!!p.extensions,ie=Pn;p.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ie=i.toneMapping);let He=qe?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,xe={shaderID:ee,shaderType:p.type,shaderName:p.name,vertexShader:$e,fragmentShader:j,defines:p.defines,customVertexShaderID:pe,customFragmentShaderID:Se,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:ut,batchingColor:ut&&F._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&F.instanceColor!==null,instancingMorph:Ie&&F.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Pe,matcap:Ge,envMap:ot,envMapMode:ot&&V.mapping,envMapPMREM:qe,envMapMaxLod:qe?He.length-1:null,envMapSize:qe?He[0].width:null,aoMap:ft,lightMap:it,bumpMap:ht,normalMap:st,displacementMap:Nt,emissiveMap:Xe,normalMapObjectSpace:st&&p.normalMapType===Rc,normalMapTangentSpace:st&&p.normalMapType===Xs,packedNormalMap:st&&p.normalMapType===Xs&&ig(p.normalMap.format),metalnessMap:pt,roughnessMap:Ut,anisotropy:At,anisotropyMap:De,clearcoat:D,clearcoatMap:M,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:Ft,diffuseRoughnessMap:se,dispersion:nt,retroreflection:Qe,iridescence:oe,iridescenceMap:Q,iridescenceThicknessMap:ae,sheen:lt,sheenColorMap:he,sheenRoughnessMap:J,specularMap:N,specularColorMap:K,specularIntensityMap:ue,transmission:Ce,transmissionMap:A,thicknessMap:W,gradientMap:Z,opaque:p.transparent===!1&&p.blending===Zi&&p.alphaToCoverage===!1,alphaMap:re,alphaTest:le,alphaHash:ce,combine:p.combine,mapUv:Pe&&g(p.map.channel),aoMapUv:ft&&g(p.aoMap.channel),lightMapUv:it&&g(p.lightMap.channel),bumpMapUv:ht&&g(p.bumpMap.channel),normalMapUv:st&&g(p.normalMap.channel),displacementMapUv:Nt&&g(p.displacementMap.channel),emissiveMapUv:Xe&&g(p.emissiveMap.channel),metalnessMapUv:pt&&g(p.metalnessMap.channel),roughnessMapUv:Ut&&g(p.roughnessMap.channel),anisotropyMapUv:De&&g(p.anisotropyMap.channel),clearcoatMapUv:M&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:he&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:J&&g(p.sheenRoughnessMap.channel),specularMapUv:N&&g(p.specularMap.channel),specularColorMapUv:K&&g(p.specularColorMap.channel),specularIntensityMapUv:ue&&g(p.specularIntensityMap.channel),transmissionMapUv:A&&g(p.transmissionMap.channel),thicknessMapUv:W&&g(p.thicknessMap.channel),alphaMapUv:re&&g(p.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(st||At),vertexNormals:!!O.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(Pe||re),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||O.attributes.normal===void 0&&st===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:ye,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(de=>de.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Pe&&p.map.isVideoTexture===!0&&tt.getTransfer(p.map.colorSpace)===dt,decodeVideoTextureEmissive:Xe&&p.emissiveMap.isVideoTexture===!0&&tt.getTransfer(p.emissiveMap.colorSpace)===dt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===rn,flipSided:p.side===kt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Le&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&p.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function y(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let U in p.defines)S.push(U),S.push(p.defines[U]);return p.isRawShaderMaterial===!1&&(f(S,p),m(S,p)),S.push(p.customProgramCacheKey),S.join()}function f(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function m(p,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function w(p){let S=d[p.type],U;if(S){let C=Nn[S];U=Wc.clone(C.uniforms)}else U=p.uniforms;return U}function R(p,S){let U=h.get(S);return U!==void 0?++U.usedTimes:(U=new tg(i,S,p,s),c.push(U),h.set(S,U)),U}function E(p){if(--p.usedTimes===0){let S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function b(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:w,acquireProgram:R,releaseProgram:E,releaseShaderCache:T,programs:c,dispose:b}}function rg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ag(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function dd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function o(d,g,x,y,f,m){let w=i[e];return w===void 0?(w={id:d.id,object:d,geometry:g,material:x,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:f,group:m},i[e]=w):(w.id=d.id,w.object=d,w.geometry=g,w.material=x,w.materialVariant=a(d),w.groupOrder=y,w.renderOrder=d.renderOrder,w.z=f,w.group=m),e++,w}function l(d,g,x,y,f,m,w){w.reversedDepth===!0&&(f=-f);let R=o(d,g,x,y,f,m);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):t.push(R)}function c(d,g,x,y,f,m){let w=o(d,g,x,y,f,m);x.transmission>0?n.unshift(w):x.transparent===!0?s.unshift(w):t.unshift(w)}function h(d,g){t.length>1&&t.sort(d||ag),n.length>1&&n.sort(g||dd),s.length>1&&s.sort(g||dd)}function u(){for(let d=e,g=i.length;d<g;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function og(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new hd,i.set(n,[a])):s>=r.length?(a=new hd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function lg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Je};break;case"SpotLight":t={position:new k,direction:new k,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function cg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var dg=0;function hg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ug(i){let e=new lg,t=cg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new gt,a=new gt;function o(c){let h=0,u=0,d=0,g=0,x=0,y=0,f=0,m=0,w=0,R=0,E=0,T=0,b=0,p=0,S=0,U=0;c.sort(hg);for(let F=0,z=c.length;F<z;F++){let L=c[F],O=L.color,$=L.intensity,Y=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ai?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*$,u+=O.g*$,d+=O.b*$;else if(L.isSunLight){let ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,te=t.get(L);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[x]=te,n.sunShadowMap[x]=V;let ve=X.getViewportCount();for(let ye=0;ye<ve;ye++)n.sunShadowMatrix[y+ye]=X.getMatrix(ye),n.sunShadowCascade[y+ye]=X._cascadeData[ye];y+=ve,x++}n.sun[g]=ee,g++}else if(L.isDirectionalLight){let ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,te=t.get(L);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,n.directionalShadow[f]=te,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=L.shadow.matrix,T++}n.directional[f]=ee,f++}else if(L.isSpotLight){let ee=e.get(L);ee.position.setFromMatrixPosition(L.matrixWorld),ee.color.copy(O).multiplyScalar($),ee.distance=Y,ee.coneCos=Math.cos(L.angle),ee.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ee.decay=L.decay,n.spot[w]=ee;let X=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,X.updateMatrices(L),L.castShadow&&U++),n.spotLightMatrix[w]=X.matrix,L.castShadow){let te=t.get(L);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,n.spotShadow[w]=te,n.spotShadowMap[w]=V,p++}w++}else if(L.isRectAreaLight){let ee=e.get(L);ee.color.copy(O).multiplyScalar($),ee.halfWidth.set(L.width*.5,0,0),ee.halfHeight.set(0,L.height*.5,0),n.rectArea[R]=ee,R++}else if(L.isPointLight){let ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),ee.distance=L.distance,ee.decay=L.decay,L.castShadow){let X=L.shadow,te=t.get(L);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,te.shadowCameraNear=X.camera.near,te.shadowCameraFar=X.camera.far,n.pointShadow[m]=te,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=L.shadow.matrix,b++}n.point[m]=ee,m++}else if(L.isHemisphereLight){let ee=e.get(L);ee.skyColor.copy(L.color).multiplyScalar($),ee.groundColor.copy(L.groundColor).multiplyScalar($),n.hemi[E]=ee,E++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==g||C.directionalLength!==f||C.pointLength!==m||C.spotLength!==w||C.rectAreaLength!==R||C.hemiLength!==E||C.numSunShadows!==x||C.numDirectionalShadows!==T||C.numPointShadows!==b||C.numSpotShadows!==p||C.numSpotMaps!==S)&&(n.sun.length=g,n.directional.length=f,n.spot.length=w,n.rectArea.length=R,n.point.length=m,n.hemi.length=E,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+S-U,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=U,C.sunLength=g,C.directionalLength=f,C.pointLength=m,C.spotLength=w,C.rectAreaLength=R,C.hemiLength=E,C.numSunShadows=x,C.numDirectionalShadows=T,C.numPointShadows=b,C.numSpotShadows=p,C.numSpotMaps=S,n.version=dg++)}function l(c,h){let u=0,d=0,g=0,x=0,y=0,f=0,m=h.matrixWorldInverse;for(let w=0,R=c.length;w<R;w++){let E=c[w];if(E.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(m),u++}else if(E.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(E.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),x++}else if(E.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){let T=n.point[g];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(m),g++}else if(E.isHemisphereLight){let T=n.hemi[f];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:n}}function ud(i){let e=new ug(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function fg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ud(i),e.set(s,[o])):r>=a.length?(o=new ud(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gg=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],xg=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],fd=new gt,Ys=new k,dl=new k;function vg(i,e,t){let n=new jn,s=new Ye,r=new Ye,a=new vt,o=new Vr,l=new Wr,c={},h=t.maxTextureSize,u={[si]:kt,[kt]:si,[rn]:rn},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:pg,fragmentShader:mg}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let x=new xn;x.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ae(x,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let m=this.type;this.render=function(b,p,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;this.type===ac&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let U=i.getRenderTarget(),C=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),z=i.state;z.setBlending(vi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let L=m!==this.type;L&&p.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach($=>$.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,$=b.length;O<$;O++){let Y=b[O],V=Y.shadow;if(V===void 0){Be("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ee=V.getFrameExtents();s.multiply(ee),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,V.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Yi){if(Y.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new nn(s.x,s.y,{format:ai,type:_n,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new Vn(s.x,s.y,an),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=Tn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Mt,V.map.depthTexture.magFilter=Mt}else Y.isPointLight?(V.map=new Js(s.x),V.map.depthTexture=new Es(s.x,vn)):(V.map=new nn(s.x,s.y),V.map.depthTexture=new Vn(s.x,s.y,vn)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=Tn,this.type===Us?(V.map.depthTexture.compareFunction=X?Qo:jo,V.map.depthTexture.minFilter=Jt,V.map.depthTexture.magFilter=Jt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Mt,V.map.depthTexture.magFilter=Mt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let te=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,S);let ve=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let ye=0;ye<te;ye++){let $e=V.getCamera(ye);if(Y.isPointLight){let j=V.camera,pe=V.matrix,Se=Y.distance||j.far;Se!==j.far&&(j.far=Se,j.updateProjectionMatrix()),Ys.setFromMatrixPosition(Y.matrixWorld),j.position.copy(Ys),dl.copy(j.position),dl.add(gg[ye]),j.up.copy(xg[ye]),j.lookAt(dl),j.updateMatrixWorld(),pe.makeTranslation(-Ys.x,-Ys.y,-Ys.z),fd.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),V._frustum.setFromProjectionMatrix(fd,j.coordinateSystem,j.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(V.map),i.clear());let j=V.getViewport(ye);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),z.viewport(a)}n=V.getFrustum(ye),E(p,S,$e,Y,ve,this.type)}V.isPointLightShadow!==!0&&this.type===Yi&&w(V,S),V.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(U,C,F)};function w(b,p){let S=e.update(y);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new nn(s.x,s.y,{format:ai,type:_n}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(p,null,S,d,y,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(p,null,S,g,y,null)}function R(b,p,S,U){let C=null,F=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)C=F;else if(C=S.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let z=C.uuid,L=p.uuid,O=c[z];O===void 0&&(O={},c[z]=O);let $=O[L];$===void 0&&($=C.clone(),O[L]=$,p.addEventListener("dispose",T)),C=$}if(C.visible=p.visible,C.wireframe=p.wireframe,U===Yi?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:u[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=i.properties.get(C);z.light=S}return C}function E(b,p,S,U,C,F){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===Yi)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let O=e.update(b),$=b.material;if(Array.isArray($)){let Y=O.groups;for(let V=0,ee=Y.length;V<ee;V++){let X=Y[V],te=$[X.materialIndex];if(te&&te.visible){let ve=R(b,te,U,F);b.onBeforeShadow(i,b,p,S,O,ve,X),i.renderBufferDirect(S,null,O,ve,b,X),b.onAfterShadow(i,b,p,S,O,ve,X)}}}else if($.visible){let Y=R(b,$,U,F);b.onBeforeShadow(i,b,p,S,O,Y,null),i.renderBufferDirect(S,null,O,Y,b,null),b.onAfterShadow(i,b,p,S,O,Y,null)}}let L=b.children;for(let O=0,$=L.length;O<$;O++)E(L[O],p,S,U,C,F)}function T(b){b.target.removeEventListener("dispose",T);for(let S in c){let U=c[S],C=b.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}function _g(i,e){function t(){let A=!1,W=new vt,Z=null,re=new vt(0,0,0,0);return{setMask:function(le){Z!==le&&!A&&(i.colorMask(le,le,le,le),Z=le)},setLocked:function(le){A=le},setClear:function(le,ce,Le,ie,He){He===!0&&(le*=ie,ce*=ie,Le*=ie),W.set(le,ce,Le,ie),re.equals(W)===!1&&(i.clearColor(le,ce,Le,ie),re.copy(W))},reset:function(){A=!1,Z=null,re.set(-1,0,0,0)}}}function n(){let A=!1,W=!1,Z=null,re=null,le=null;return{setReversed:function(ce){if(W!==ce){let Le=e.get("EXT_clip_control");ce?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),W=ce;let ie=le;le=null,this.setClear(ie)}},getReversed:function(){return W},setTest:function(ce){ce?fe(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(ce){Z!==ce&&!A&&(i.depthMask(ce),Z=ce)},setFunc:function(ce){if(W&&(ce=zc[ce]),re!==ce){switch(ce){case Cr:i.depthFunc(i.NEVER);break;case Rr:i.depthFunc(i.ALWAYS);break;case Ir:i.depthFunc(i.LESS);break;case Bi:i.depthFunc(i.LEQUAL);break;case Pr:i.depthFunc(i.EQUAL);break;case Lr:i.depthFunc(i.GEQUAL);break;case Dr:i.depthFunc(i.GREATER);break;case Nr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=ce}},setLocked:function(ce){A=ce},setClear:function(ce){le!==ce&&(le=ce,W&&(ce=1-ce),i.clearDepth(ce))},reset:function(){A=!1,Z=null,re=null,le=null,W=!1}}}function s(){let A=!1,W=null,Z=null,re=null,le=null,ce=null,Le=null,ie=null,He=null;return{setTest:function(xe){A||(xe?fe(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(xe){W!==xe&&!A&&(i.stencilMask(xe),W=xe)},setFunc:function(xe,de,Oe){(Z!==xe||re!==de||le!==Oe)&&(i.stencilFunc(xe,de,Oe),Z=xe,re=de,le=Oe)},setOp:function(xe,de,Oe){(ce!==xe||Le!==de||ie!==Oe)&&(i.stencilOp(xe,de,Oe),ce=xe,Le=de,ie=Oe)},setLocked:function(xe){A=xe},setClear:function(xe){He!==xe&&(i.clearStencil(xe),He=xe)},reset:function(){A=!1,W=null,Z=null,re=null,le=null,ce=null,Le=null,ie=null,He=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},g=new WeakMap,x=[],y=null,f=!1,m=null,w=null,R=null,E=null,T=null,b=null,p=null,S=new Je(0,0,0),U=0,C=!1,F=null,z=null,L=null,O=null,$=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ee=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=ee>=1):X.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=ee>=2);let te=null,ve={},ye=i.getParameter(i.SCISSOR_BOX),$e=i.getParameter(i.VIEWPORT),j=new vt().fromArray(ye),pe=new vt().fromArray($e);function Se(A,W,Z,re){let le=new Uint8Array(4),ce=i.createTexture();i.bindTexture(A,ce),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<Z;Le++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D(W,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(W+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return ce}let Re={};Re[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),a.setFunc(Bi),st(!1),Nt(Lo),fe(i.CULL_FACE),it(vi);function fe(A){h[A]!==!0&&(i.enable(A),h[A]=!0)}function Ie(A){h[A]!==!1&&(i.disable(A),h[A]=!1)}function ut(A,W){return A===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===W&&d[i.READ_FRAMEBUFFER]===W?!1:(i.bindFramebuffer(i.FRAMEBUFFER,W),d[i.DRAW_FRAMEBUFFER]=W,d[i.READ_FRAMEBUFFER]=W,!0):d[A]===W?!1:(i.bindFramebuffer(A,W),d[A]=W,!0)}function Pe(A){return A===i.FRAMEBUFFER&&(A=i.DRAW_FRAMEBUFFER),d[A]||null}function Ge(A,W){let Z=x,re=!1;if(A){Z=g.get(W),Z===void 0&&(Z=[],g.set(W,Z));let le=A.textures;if(Z.length!==le.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Le=le.length;ce<Le;ce++)Z[ce]=i.COLOR_ATTACHMENT0+ce;Z.length=le.length,re=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,re=!0);re&&i.drawBuffers(Z)}function ot(A){return y!==A?(i.useProgram(A),y=A,!0):!1}let qe={[_i]:i.FUNC_ADD,[lc]:i.FUNC_SUBTRACT,[cc]:i.FUNC_REVERSE_SUBTRACT};qe[dc]=i.MIN,qe[hc]=i.MAX;let ft={[uc]:i.ZERO,[fc]:i.ONE,[pc]:i.SRC_COLOR,[Fo]:i.SRC_ALPHA,[yc]:i.SRC_ALPHA_SATURATE,[vc]:i.DST_COLOR,[gc]:i.DST_ALPHA,[mc]:i.ONE_MINUS_SRC_COLOR,[Oo]:i.ONE_MINUS_SRC_ALPHA,[_c]:i.ONE_MINUS_DST_COLOR,[xc]:i.ONE_MINUS_DST_ALPHA,[bc]:i.CONSTANT_COLOR,[Sc]:i.ONE_MINUS_CONSTANT_COLOR,[Mc]:i.CONSTANT_ALPHA,[wc]:i.ONE_MINUS_CONSTANT_ALPHA};function it(A,W,Z,re,le,ce,Le,ie,He,xe){if(A===vi){f===!0&&(Ie(i.BLEND),f=!1);return}if(f===!1&&(fe(i.BLEND),f=!0),A!==oc){if(A!==m||xe!==C){if((w!==_i||T!==_i)&&(i.blendEquation(i.FUNC_ADD),w=_i,T=_i),xe)switch(A){case Zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Do:i.blendFunc(i.ONE,i.ONE);break;case No:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ke("WebGLState: Invalid blending: ",A);break}else switch(A){case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Do:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case No:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uo:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",A);break}R=null,E=null,b=null,p=null,S.set(0,0,0),U=0,m=A,C=xe}return}le=le||W,ce=ce||Z,Le=Le||re,(W!==w||le!==T)&&(i.blendEquationSeparate(qe[W],qe[le]),w=W,T=le),(Z!==R||re!==E||ce!==b||Le!==p)&&(i.blendFuncSeparate(ft[Z],ft[re],ft[ce],ft[Le]),R=Z,E=re,b=ce,p=Le),(ie.equals(S)===!1||He!==U)&&(i.blendColor(ie.r,ie.g,ie.b,He),S.copy(ie),U=He),m=A,C=!1}function ht(A,W){A.side===rn?Ie(i.CULL_FACE):fe(i.CULL_FACE);let Z=A.side===kt;W&&(Z=!Z),st(Z),A.blending===Zi&&A.transparent===!1?it(vi):it(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let re=A.stencilWrite;o.setTest(re),re&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),pt(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(A){F!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),F=A)}function Nt(A){A!==sc?(fe(i.CULL_FACE),A!==z&&(A===Lo?i.cullFace(i.BACK):A===rc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),z=A}function Xe(A){A!==L&&(V&&i.lineWidth(A),L=A)}function pt(A,W,Z){A?(fe(i.POLYGON_OFFSET_FILL),(O!==W||$!==Z)&&(O=W,$=Z,a.getReversed()&&(W=-W,Z=-Z),i.polygonOffset(W,Z))):Ie(i.POLYGON_OFFSET_FILL)}function Ut(A){A?fe(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function At(A){A===void 0&&(A=i.TEXTURE0+Y-1),te!==A&&(i.activeTexture(A),te=A)}function D(A,W,Z){Z===void 0&&(te===null?Z=i.TEXTURE0+Y-1:Z=te);let re=ve[Z];re===void 0&&(re={type:void 0,texture:void 0},ve[Z]=re),(re.type!==A||re.texture!==W)&&(te!==Z&&(i.activeTexture(Z),te=Z),i.bindTexture(A,W||Re[A]),re.type=A,re.texture=W)}function Ft(){let A=ve[te];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function nt(){try{i.compressedTexImage2D(...arguments)}catch(A){ke("WebGLState:",A)}}function Qe(){try{i.compressedTexImage3D(...arguments)}catch(A){ke("WebGLState:",A)}}function oe(){try{i.texSubImage2D(...arguments)}catch(A){ke("WebGLState:",A)}}function lt(){try{i.texSubImage3D(...arguments)}catch(A){ke("WebGLState:",A)}}function Ce(){try{i.compressedTexSubImage2D(...arguments)}catch(A){ke("WebGLState:",A)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(A){ke("WebGLState:",A)}}function M(){try{i.texStorage2D(...arguments)}catch(A){ke("WebGLState:",A)}}function v(){try{i.texStorage3D(...arguments)}catch(A){ke("WebGLState:",A)}}function B(){try{i.texImage2D(...arguments)}catch(A){ke("WebGLState:",A)}}function se(){try{i.texImage3D(...arguments)}catch(A){ke("WebGLState:",A)}}function Q(A){return u[A]!==void 0?u[A]:i.getParameter(A)}function ae(A,W){u[A]!==W&&(i.pixelStorei(A,W),u[A]=W)}function he(A){j.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),j.copy(A))}function J(A){pe.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),pe.copy(A))}function N(A,W){let Z=c.get(W);Z===void 0&&(Z=new WeakMap,c.set(W,Z));let re=Z.get(A);re===void 0&&(re=i.getUniformBlockIndex(W,A.name),i.uniformBlockBinding(W,re,re),Z.set(A,re))}function K(A,W,Z){let le=c.get(W).get(A);l[le]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,Z),l[le]=Z)}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},te=null,ve={},d={},l={},g=new WeakMap,x=[],y=null,f=!1,m=null,w=null,R=null,E=null,T=null,b=null,p=null,S=new Je(0,0,0),U=0,C=!1,F=null,z=null,L=null,O=null,$=null,j.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Ie,bindFramebuffer:ut,getBoundFramebuffer:Pe,drawBuffers:Ge,useProgram:ot,setBlending:it,setMaterial:ht,setFlipSided:st,setCullFace:Nt,setLineWidth:Xe,setPolygonOffset:pt,setScissorTest:Ut,activeTexture:At,bindTexture:D,unbindTexture:Ft,compressedTexImage2D:nt,compressedTexImage3D:Qe,texImage2D:B,texImage3D:se,pixelStorei:ae,getParameter:Q,updateUBOMapping:N,uniformBlockBinding:K,texStorage2D:M,texStorage3D:v,texSubImage2D:oe,texSubImage3D:lt,compressedTexSubImage2D:Ce,compressedTexSubImage3D:De,scissor:he,viewport:J,reset:ue}}function yg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,h=new WeakMap,u=new Set,d,g=new WeakMap,x=new Set,y=new FinalizationRegistry(M=>x.delete(M)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(M,v){return f?new OffscreenCanvas(M,v):ms("canvas")}function w(M,v,B){let se=1,Q=De(M);if((Q.width>B||Q.height>B)&&(se=B/Math.max(Q.width,Q.height)),se<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let ae=Math.floor(se*Q.width),he=Math.floor(se*Q.height);d===void 0&&(d=m(ae,he));let J=v?m(ae,he):d;return J.width=ae,J.height=he,J.getContext("2d").drawImage(M,0,0,ae,he),Be("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ae+"x"+he+")."),J}else return"data"in M&&Be("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),M;return M}function R(M){return M.type===an&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function E(M){i.generateMipmap(M)}function T(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(M,v,B,se,Q,ae=!1){if(M!==null){if(i[M]!==void 0)return i[M];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let he;se&&(he=e.get("EXT_texture_norm16"),he||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===i.RED&&(B===i.FLOAT&&(J=i.R32F),B===i.HALF_FLOAT&&(J=i.R16F),B===i.UNSIGNED_BYTE&&(J=i.R8),B===i.UNSIGNED_SHORT&&he&&(J=he.R16_EXT),B===i.SHORT&&he&&(J=he.R16_SNORM_EXT)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.R8UI),B===i.UNSIGNED_SHORT&&(J=i.R16UI),B===i.UNSIGNED_INT&&(J=i.R32UI),B===i.BYTE&&(J=i.R8I),B===i.SHORT&&(J=i.R16I),B===i.INT&&(J=i.R32I)),v===i.RG&&(B===i.FLOAT&&(J=i.RG32F),B===i.HALF_FLOAT&&(J=i.RG16F),B===i.UNSIGNED_BYTE&&(J=i.RG8),B===i.UNSIGNED_SHORT&&he&&(J=he.RG16_EXT),B===i.SHORT&&he&&(J=he.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RG8UI),B===i.UNSIGNED_SHORT&&(J=i.RG16UI),B===i.UNSIGNED_INT&&(J=i.RG32UI),B===i.BYTE&&(J=i.RG8I),B===i.SHORT&&(J=i.RG16I),B===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGB8UI),B===i.UNSIGNED_SHORT&&(J=i.RGB16UI),B===i.UNSIGNED_INT&&(J=i.RGB32UI),B===i.BYTE&&(J=i.RGB8I),B===i.SHORT&&(J=i.RGB16I),B===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),B===i.UNSIGNED_INT&&(J=i.RGBA32UI),B===i.BYTE&&(J=i.RGBA8I),B===i.SHORT&&(J=i.RGBA16I),B===i.INT&&(J=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_SHORT&&he&&(J=he.RGB16_EXT),B===i.SHORT&&he&&(J=he.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),v===i.RGBA){let N=ae?ps:tt.getTransfer(Q);B===i.FLOAT&&(J=i.RGBA32F),B===i.HALF_FLOAT&&(J=i.RGBA16F),B===i.UNSIGNED_BYTE&&(J=N===dt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&he&&(J=he.RGBA16_EXT),B===i.SHORT&&he&&(J=he.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function p(M,v){let B;return M?v===null||v===vn||v===bi?B=i.DEPTH24_STENCIL8:v===an?B=i.DEPTH32F_STENCIL8:v===Ji&&(B=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===vn||v===bi?B=i.DEPTH_COMPONENT24:v===an?B=i.DEPTH_COMPONENT32F:v===Ji&&(B=i.DEPTH_COMPONENT16),B}function S(M,v){return R(M)===!0||M.isFramebufferTexture&&M.minFilter!==Mt&&M.minFilter!==Jt?Math.log2(Math.max(v.width,v.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?v.mipmaps.length:1}function U(M){let v=new WeakRef(M);n.get(M).__ref=v,x.add(v),y.register(M,v,v)}function C(M){let v=n.get(M).__ref;v!==void 0&&(x.delete(v),y.unregister(v))}function F(M){L(M.target)}function z(M){O(M.target)}function L(M){M.removeEventListener("dispose",F),C(M),Y(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&u.delete(M)}function O(M){M.removeEventListener("dispose",z),C(M),ee(M)}function $(){for(let M of x){let v=M.deref();v!==void 0&&(v.isRenderTarget===!0?O(v):L(v))}x.clear(),u.clear()}function Y(M){let v=n.get(M);if(v.__webglInit===void 0)return;let B=M.source,se=g.get(B);if(se){let Q=se[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(M),Object.keys(se).length===0&&g.delete(B)}n.remove(M)}function V(M){let v=n.get(M);i.deleteTexture(v.__webglTexture);let B=M.source,se=g.get(B);delete se[v.__cacheKey],a.memory.textures--}function ee(M){let v=n.get(M);v.__depthDisposeCallback&&v.__depthDisposeCallback();let B=M.depthTexture;if(B&&B.renderTarget===M&&L(B),M.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let ae=0;ae<v.__webglFramebuffer[Q].length;ae++)i.deleteFramebuffer(v.__webglFramebuffer[Q][ae]);else i.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let se=M.textures;for(let Q=0,ae=se.length;Q<ae;Q++){let he=n.get(se[Q]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(se[Q])}n.remove(M)}let X=0;function te(){X=0}function ve(){return X}function ye(M){X=M}function $e(){let M=X;return M>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,M}function j(M){let v=[];return v.push(M.wrapS),v.push(M.wrapT),v.push(M.wrapR||0),v.push(M.magFilter),v.push(M.minFilter),v.push(M.anisotropy),v.push(M.internalFormat),v.push(M.format),v.push(M.type),v.push(M.generateMipmaps),v.push(M.mipmapsAutoUpdate),v.push(M.premultiplyAlpha),v.push(M.flipY),v.push(M.unpackAlignment),v.push(M.colorSpace),v.join()}function pe(M,v){let B=n.get(M);if(M.isVideoTexture&&lt(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&B.__version!==M.version){let se=M.image;if(se===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{it(B,M,v);return}}else M.isExternalTexture&&(B.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function Se(M,v){let B=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&B.__version!==M.version){it(B,M,v);return}else M.isExternalTexture&&(B.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function Re(M,v){let B=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&B.__version!==M.version){it(B,M,v);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function fe(M,v){let B=n.get(M);if(M.version>0&&B.__version!==M.version){ht(B,M,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}let Ie={[gn]:i.REPEAT,[wn]:i.CLAMP_TO_EDGE,[Ur]:i.MIRRORED_REPEAT},ut={[Mt]:i.NEAREST,[ia]:i.NEAREST_MIPMAP_NEAREST,[Xo]:i.NEAREST_MIPMAP_LINEAR,[Jt]:i.LINEAR,[Ac]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},Pe={[Pc]:i.NEVER,[el]:i.ALWAYS,[Lc]:i.LESS,[jo]:i.LEQUAL,[Dc]:i.EQUAL,[Qo]:i.GEQUAL,[Nc]:i.GREATER,[Uc]:i.NOTEQUAL};function Ge(M,v){let B=v.magFilter,se=v.minFilter;if(v.type===an&&v.format!==Tn&&v.format!==Ln&&e.has("OES_texture_float_linear")===!1&&((B!==Mt||se!==Mt&&se!==ia)&&En("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Mt,se=se!==Mt&&se!==Jt&&v.mipmaps.length>0?ia:Mt),i.texParameteri(M,i.TEXTURE_WRAP_S,Ie[v.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Ie[v.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Ie[v.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,ut[B]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,ut[se]),v.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,Pe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Mt||v.minFilter!==Xo&&v.minFilter!==yi||v.type===an&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ot(M,v){let B=!1;M.__webglInit===void 0&&(M.__webglInit=!0,v.addEventListener("dispose",F),U(v));let se=v.source,Q=g.get(se);Q===void 0&&(Q={},g.set(se,Q));let ae=j(v);if(ae!==M.__cacheKey){Q[ae]===void 0&&(Q[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[ae].usedTimes++;let he=Q[M.__cacheKey];he!==void 0&&(Q[M.__cacheKey].usedTimes--,he.usedTimes===0&&V(v)),M.__cacheKey=ae,M.__webglTexture=Q[ae].texture}return B}function qe(M,v,B){return Math.floor(Math.floor(M/B)/v)}function ft(M,v,B,se){let ae=M.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,se,v.data);else{ae.sort((ue,A)=>ue.start-A.start);let he=0;for(let ue=1;ue<ae.length;ue++){let A=ae[he],W=ae[ue],Z=A.start+A.count,re=qe(W.start,v.width,4),le=qe(A.start,v.width,4);W.start<=Z+1&&re===le&&qe(W.start+W.count-1,v.width,4)===re?A.count=Math.max(A.count,W.start+W.count-A.start):(++he,ae[he]=W)}ae.length=he+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),N=t.getParameter(i.UNPACK_SKIP_PIXELS),K=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let ue=0,A=ae.length;ue<A;ue++){let W=ae[ue],Z=Math.floor(W.start/4),re=Math.ceil(W.count/4),le=Z%v.width,ce=Math.floor(Z/v.width),Le=re,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(i.TEXTURE_2D,0,le,ce,Le,ie,B,se,v.data)}M.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,N),t.pixelStorei(i.UNPACK_SKIP_ROWS,K)}}function it(M,v,B){let se=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(se=i.TEXTURE_3D);let Q=ot(M,v),ae=v.source;t.bindTexture(se,M.__webglTexture,i.TEXTURE0+B);let he=n.get(ae);if(ae.version!==he.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ie=tt.getPrimaries(tt.workingColorSpace),He=v.colorSpace===Xn?null:tt.getPrimaries(v.colorSpace),xe=v.colorSpace===Xn||ie===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let N=w(v.image,!1,s.maxTextureSize);N=Ce(v,N);let K=r.convert(v.format,v.colorSpace),ue=r.convert(v.type),A=b(v.internalFormat,K,ue,v.normalized,v.colorSpace,v.isVideoTexture);Ge(se,v);let W,Z=v.mipmaps,re=v.isVideoTexture!==!0,le=he.__version===void 0||Q===!0,ce=ae.dataReady,Le=S(v,N);if(v.isDepthTexture)A=p(v.format===Ln,v.type),le&&(re?t.texStorage2D(i.TEXTURE_2D,1,A,N.width,N.height):t.texImage2D(i.TEXTURE_2D,0,A,N.width,N.height,0,K,ue,null));else if(v.isDataTexture)if(Z.length>0){re&&le&&t.texStorage2D(i.TEXTURE_2D,Le,A,Z[0].width,Z[0].height);for(let ie=0,He=Z.length;ie<He;ie++)W=Z[ie],re?ce&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,W.width,W.height,K,ue,W.data):t.texImage2D(i.TEXTURE_2D,ie,A,W.width,W.height,0,K,ue,W.data);v.generateMipmaps=!1}else re?(le&&t.texStorage2D(i.TEXTURE_2D,Le,A,N.width,N.height),ce&&ft(v,N,K,ue)):t.texImage2D(i.TEXTURE_2D,0,A,N.width,N.height,0,K,ue,N.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){re&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,A,Z[0].width,Z[0].height,N.depth);for(let ie=0,He=Z.length;ie<He;ie++)if(W=Z[ie],v.format!==yn)if(K!==null)if(re){if(ce)if(v.layerUpdates.size>0){let xe=ll(W.width,W.height,v.format,v.type);for(let de of v.layerUpdates){let Oe=W.data.subarray(de*xe/W.data.BYTES_PER_ELEMENT,(de+1)*xe/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,de,W.width,W.height,1,K,Oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,W.width,W.height,N.depth,K,W.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,A,W.width,W.height,N.depth,0,W.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,W.width,W.height,N.depth,K,ue,W.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,A,W.width,W.height,N.depth,0,K,ue,W.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{re&&le&&t.texStorage2D(i.TEXTURE_2D,Le,A,Z[0].width,Z[0].height);for(let ie=0,He=Z.length;ie<He;ie++)W=Z[ie],v.format!==yn?K!==null?re?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,W.width,W.height,K,W.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,A,W.width,W.height,0,W.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?ce&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,W.width,W.height,K,ue,W.data):t.texImage2D(i.TEXTURE_2D,ie,A,W.width,W.height,0,K,ue,W.data)}else if(v.isDataArrayTexture)if(re){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,A,N.width,N.height,N.depth),ce)if(v.layerUpdates.size>0){let ie=ll(N.width,N.height,v.format,v.type);for(let He of v.layerUpdates){let xe=N.data.subarray(He*ie/N.data.BYTES_PER_ELEMENT,(He+1)*ie/N.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,N.width,N.height,1,K,ue,xe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,K,ue,N.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,A,N.width,N.height,N.depth,0,K,ue,N.data);else if(v.isData3DTexture)re?(le&&t.texStorage3D(i.TEXTURE_3D,Le,A,N.width,N.height,N.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,K,ue,N.data)):t.texImage3D(i.TEXTURE_3D,0,A,N.width,N.height,N.depth,0,K,ue,N.data);else if(v.isFramebufferTexture){if(le)if(re)t.texStorage2D(i.TEXTURE_2D,Le,A,N.width,N.height);else{let ie=N.width,He=N.height;for(let xe=0;xe<Le;xe++)t.texImage2D(i.TEXTURE_2D,xe,A,ie,He,0,K,ue,null),ie>>=1,He>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),N.hasAttribute("drawable")||N.setAttribute("drawable",""),N.parentNode!==ie){ie.appendChild(N),u.add(v),ie.onpaint=Oe=>{let I=Oe.changedElements;for(let ne of u)I.includes(ne.image)&&(ne.needsUpdate=!0)},ie.requestPaint();return}let He;try{He=ie.getElementImageDefaultSize(N)}catch(Oe){if(Oe.name!=="InvalidStateError")throw Oe;ie.requestPaint();return}let xe=Math.ceil(He.width),de=Math.ceil(He.height);if(xe===0||de===0)return;(le||M.__width!==xe||M.__height!==de)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,xe,de,0,i.RGBA,i.UNSIGNED_BYTE,null),M.__width=xe,M.__height=de),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,N,{width:xe,height:de}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Z.length>0){if(re&&le){let ie=De(Z[0]);t.texStorage2D(i.TEXTURE_2D,Le,A,ie.width,ie.height)}for(let ie=0,He=Z.length;ie<He;ie++)W=Z[ie],re?ce&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,K,ue,W):t.texImage2D(i.TEXTURE_2D,ie,A,K,ue,W);v.generateMipmaps=!1}else if(re){if(le){let ie=De(N);t.texStorage2D(i.TEXTURE_2D,Le,A,ie.width,ie.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,K,ue,N)}else t.texImage2D(i.TEXTURE_2D,0,A,K,ue,N);R(v)&&v.mipmapsAutoUpdate===!0&&E(se),he.__version=ae.version,v.onUpdate&&v.onUpdate(v)}M.__version=v.version}function ht(M,v,B){if(v.image.length!==6)return;let se=ot(M,v),Q=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+B);let ae=n.get(Q);if(Q.version!==ae.__version||se===!0){t.activeTexture(i.TEXTURE0+B);let he=tt.getPrimaries(tt.workingColorSpace),J=v.colorSpace===Xn?null:tt.getPrimaries(v.colorSpace),N=v.colorSpace===Xn||he===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let K=v.isCompressedTexture||v.image[0].isCompressedTexture,ue=v.image[0]&&v.image[0].isDataTexture,A=[];for(let de=0;de<6;de++)!K&&!ue?A[de]=w(v.image[de],!0,s.maxCubemapSize):A[de]=ue?v.image[de].image:v.image[de],A[de]=Ce(v,A[de]);let W=A[0],Z=r.convert(v.format,v.colorSpace),re=r.convert(v.type),le=b(v.internalFormat,Z,re,v.normalized,v.colorSpace),ce=v.isVideoTexture!==!0,Le=ae.__version===void 0||se===!0,ie=Q.dataReady,He=S(v,W);Ge(i.TEXTURE_CUBE_MAP,v);let xe;if(v.isDepthTexture){if(le=p(v.format===Ln,v.type),Le)if(ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,le,W.width,W.height);else for(let de=0;de<6;de++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,le,W.width,W.height,0,Z,re,null)}else if(K){ce&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,le,W.width,W.height);for(let de=0;de<6;de++){xe=A[de].mipmaps;for(let Oe=0;Oe<xe.length;Oe++){let I=xe[Oe];v.format!==yn?Z!==null?ce?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe,0,0,I.width,I.height,Z,I.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe,le,I.width,I.height,0,I.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe,0,0,I.width,I.height,Z,re,I.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe,le,I.width,I.height,0,Z,re,I.data)}}}else{if(xe=v.mipmaps,ce&&Le){xe.length>0&&He++;let de=De(A[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,le,de.width,de.height)}for(let de=0;de<6;de++)if(ue){ce?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,A[de].width,A[de].height,Z,re,A[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,le,A[de].width,A[de].height,0,Z,re,A[de].data);for(let Oe=0;Oe<xe.length;Oe++){let ne=xe[Oe].image[de].image;ce?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe+1,0,0,ne.width,ne.height,Z,re,ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe+1,le,ne.width,ne.height,0,Z,re,ne.data)}}else{ce?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Z,re,A[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,le,Z,re,A[de]);for(let Oe=0;Oe<xe.length;Oe++){let I=xe[Oe];ce?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe+1,0,0,Z,re,I.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Oe+1,le,Z,re,I.image[de])}}}R(v)&&v.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),ae.__version=Q.version,v.onUpdate&&v.onUpdate(v)}M.__version=v.version}function st(M,v,B,se,Q,ae){let he=r.convert(B.format,B.colorSpace),J=r.convert(B.type),N=b(B.internalFormat,he,J,B.normalized,B.colorSpace),K=n.get(v),ue=n.get(B);if(ue.__renderTarget=v,!K.__hasExternalTextures){let A=Math.max(1,v.width>>ae),W=Math.max(1,v.height>>ae);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ae,N,A,W,v.depth,0,he,J,null):t.texImage2D(Q,ae,N,A,W,0,he,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),oe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,Q,ue.__webglTexture,0,Qe(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,Q,ue.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(M,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,M),v.depthBuffer){let se=v.depthTexture,Q=se&&se.isDepthTexture?se.type:null,ae=p(v.stencilBuffer,Q),he=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(v),ae,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(v),ae,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ae,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,M)}else{let se=v.textures;for(let Q=0;Q<se.length;Q++){let ae=se[Q],he=r.convert(ae.format,ae.colorSpace),J=r.convert(ae.type),N=b(ae.internalFormat,he,J,ae.normalized,ae.colorSpace);oe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(v),N,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(v),N,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,N,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xe(M,v,B){let se=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(v.depthTexture);Q.__renderTarget=v;let ae=se?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||ae.width!==v.width||ae.height!==v.height)&&(ae.width=v.width,ae.height=v.height,v.depthTexture.needsUpdate=!0),se?fe(v.depthTexture,0):pe(v.depthTexture,0);let he=Q.__webglTexture,J=Qe(v),N=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,K=v.depthTexture.format===Ln?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Tn)oe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,N,he,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,K,N,he,0);else if(v.depthTexture.format===Ln)oe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,N,he,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,K,N,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(M){let v=n.get(M),B=M.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==M.depthTexture){let se=M.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),se){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,se.removeEventListener("dispose",Q)};se.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=se}if(M.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let se=0;se<6;se++)Xe(v.__webglFramebuffer[se],M,se);else M.texture.mipmaps.length>0?Xe(v.__webglFramebuffer[0],M,0):Xe(v.__webglFramebuffer,M,0);else if(B){v.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[se]),v.__webglDepthbuffer[se]===void 0)v.__webglDepthbuffer[se]=i.createRenderbuffer(),Nt(v.__webglDepthbuffer[se],M,!1);else{let Q=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=v.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ae)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Nt(v.__webglDepthbuffer,M,!1);else{let Q=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(M,v,B){let se=n.get(M);v!==void 0&&st(se.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&pt(M)}function At(M){let v=M.texture,B=n.get(M),se=n.get(v);M.addEventListener("dispose",z),U(M);let Q=M.textures,ae=M.isWebGLCubeRenderTarget===!0,he=Q.length>1;if(he||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=v.version,a.memory.textures++),ae){B.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){B.__webglFramebuffer[J]=[];for(let N=0;N<v.mipmaps.length;N++)B.__webglFramebuffer[J][N]=i.createFramebuffer()}else B.__webglFramebuffer[J]=i.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)B.__webglFramebuffer[J]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(he)for(let J=0,N=Q.length;J<N;J++){let K=n.get(Q[J]);K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&oe(M)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let N=Q[J];B.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[J]);let K=r.convert(N.format,N.colorSpace),ue=r.convert(N.type),A=b(N.internalFormat,K,ue,N.normalized,N.colorSpace,M.isXRRenderTarget===!0),W=Qe(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,A,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,B.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Nt(B.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let N=0;N<v.mipmaps.length;N++)st(B.__webglFramebuffer[J][N],M,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,N);else st(B.__webglFramebuffer[J],M,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);R(v)?E(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(he){for(let J=0,N=Q.length;J<N;J++){let K=Q[J],ue=n.get(K),A=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(A=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(A,ue.__webglTexture),Ge(A,K),st(B.__webglFramebuffer,M,K,i.COLOR_ATTACHMENT0+J,A,0),R(K)&&E(A)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(J=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,se.__webglTexture),Ge(J,v),v.mipmaps.length>0)for(let N=0;N<v.mipmaps.length;N++)st(B.__webglFramebuffer[N],M,v,i.COLOR_ATTACHMENT0,J,N);else st(B.__webglFramebuffer,M,v,i.COLOR_ATTACHMENT0,J,0);R(v)?E(J):v.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&pt(M)}function D(M){let v=M.textures;for(let B=0,se=v.length;B<se;B++){let Q=v[B];if(R(Q)&&Q.mipmapsAutoUpdate===!0){let ae=T(M),he=n.get(Q).__webglTexture;t.bindTexture(ae,he),E(ae),t.unbindTexture()}}}let Ft=[];function nt(M){if(M.samples>0){if(oe(M)===!1){let v=M.textures,B=M.width,se=M.height,Q=i.COLOR_BUFFER_BIT,ae=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(M),J=v.length>1;if(J)for(let K=0;K<v.length;K++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let K=0;K<v.length;K++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[K]);let ue=n.get(v[K]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,B,se,0,0,B,se,Q,i.NEAREST),l===!0&&(Ft.length=0,Ft.push(i.COLOR_ATTACHMENT0+K),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&Ft.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let K=0;K<v.length;K++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,he.__webglColorRenderbuffer[K]);let ue=n.get(v[K]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){let v=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Qe(M){return Math.min(s.maxSamples,M.samples)}function oe(M){let v=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function lt(M){let v=a.render.frame;h.get(M)!==v&&(h.set(M,v),M.update())}function Ce(M,v){let B=M.colorSpace,se=M.format,Q=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||B!==fs&&B!==Xn&&(tt.getTransfer(B)===dt?(se!==yn||Q!==jt)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",B)),v}function De(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=$e,this.resetTextureUnits=te,this.getTextureUnits=ve,this.setTextureUnits=ye,this.setTexture2D=pe,this.setTexture2DArray=Se,this.setTexture3D=Re,this.setTextureCube=fe,this.rebindTextures=Ut,this.setupRenderTarget=At,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=oe,this.dispose=$}function bg(i,e){function t(n,s=Xn){let r,a=tt.getTransfer(s);if(n===jt)return i.UNSIGNED_BYTE;if(n===ra)return i.UNSIGNED_SHORT_4_4_4_4;if(n===aa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$o)return i.BYTE;if(n===qo)return i.SHORT;if(n===Ji)return i.UNSIGNED_SHORT;if(n===sa)return i.INT;if(n===vn)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===Jo)return i.ALPHA;if(n===Ko)return i.RGB;if(n===yn)return i.RGBA;if(n===Tn)return i.DEPTH_COMPONENT;if(n===Ln)return i.DEPTH_STENCIL;if(n===oa)return i.RED;if(n===la)return i.RED_INTEGER;if(n===ai)return i.RG;if(n===ca)return i.RG_INTEGER;if(n===da)return i.RGBA_INTEGER;if(n===ks||n===zs||n===Gs||n===Hs)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ha||n===ua||n===fa||n===pa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ma||n===ga||n===xa||n===va||n===_a||n===Vs||n===ya)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ma||n===ga)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===va)return r.COMPRESSED_R11_EAC;if(n===_a)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vs)return r.COMPRESSED_RG11_EAC;if(n===ya)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ba||n===Sa||n===Ma||n===wa||n===Ea||n===Ta||n===Aa||n===Ca||n===Ra||n===Ia||n===Pa||n===La||n===Da||n===Na)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ba)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ma)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ea)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ta)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Aa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ca)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ra)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ia)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===La)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Da)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Na)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ua||n===Fa||n===Oa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ua)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ba||n===ka||n===Ws||n===za)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ba)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ws)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mg=`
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

}`,vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ts(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:Sg,fragmentShader:Mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ae(new As(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_l=class extends An{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,g=null,x=null,y=typeof XRWebGLBinding<"u",f=new vl,m={},w=t.getContextAttributes(),R=null,E=null,T=[],b=[],p=new Ye,S=null,U=null,C=new Xt;C.viewport=new vt;let F=new Xt;F.viewport=new vt;let z=[C,F],L=new ta,O=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let pe=T[j];return pe===void 0&&(pe=new Vi,T[j]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(j){let pe=T[j];return pe===void 0&&(pe=new Vi,T[j]=pe),pe.getGripSpace()},this.getHand=function(j){let pe=T[j];return pe===void 0&&(pe=new Vi,T[j]=pe),pe.getHandSpace()};function Y(j){let pe=b.indexOf(j.inputSource);if(pe===-1)return;let Se=T[pe];Se!==void 0&&(Se.update(j.inputSource,j.frame,c||a),Se.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ee);for(let j=0;j<T.length;j++){let pe=b[j];pe!==null&&(b[j]=null,T[j].disconnect(pe))}O=null,$=null,f.reset();for(let j in m)delete m[j];if(e.setRenderTarget(R),g=null,d=null,u=null,s=null,E=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(p.width,p.height,!1),U!==null){let j=U.camera;j.fov=U.fov,j.zoom=U.zoom,j.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ee),w.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Re=null,fe=null;w.depth&&(fe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=w.stencil?Ln:Tn,Re=w.stencil?bi:vn);let Ie={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new nn(d.textureWidth,d.textureHeight,{format:yn,type:jt,depthTexture:new Vn(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new nn(g.framebufferWidth,g.framebufferHeight,{format:yn,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$e.setContext(s),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ee(j){for(let pe=0;pe<j.removed.length;pe++){let Se=j.removed[pe],Re=b.indexOf(Se);Re>=0&&(b[Re]=null,T[Re].disconnect(Se))}for(let pe=0;pe<j.added.length;pe++){let Se=j.added[pe],Re=b.indexOf(Se);if(Re===-1){for(let Ie=0;Ie<T.length;Ie++)if(Ie>=b.length){b.push(Se),Re=Ie;break}else if(b[Ie]===null){b[Ie]=Se,Re=Ie;break}if(Re===-1)break}let fe=T[Re];fe&&fe.connect(Se)}}function X(j,pe){pe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(pe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let pe=j.near,Se=j.far;f.texture!==null&&(f.depthNear>0&&(pe=f.depthNear),f.depthFar>0&&(Se=f.depthFar)),L.near=F.near=C.near=pe,L.far=F.far=C.far=Se,(O!==L.near||$!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,$=L.far),L.layers.mask=j.layers.mask|6,C.layers.mask=L.layers.mask&-5,F.layers.mask=L.layers.mask&-3;let Re=j.parent,fe=L.cameras;X(L,Re);for(let Ie=0;Ie<fe.length;Ie++)X(fe[Ie],Re);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),U===null&&j.isPerspectiveCamera&&(U={camera:j,fov:j.fov,zoom:j.zoom}),te(j,L,Re)};function te(j,pe,Se){Se===null?j.matrix.copy(pe.matrixWorld):(j.matrix.copy(Se.matrixWorld),j.matrix.invert(),j.matrix.multiply(pe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(pe.projectionMatrix),j.projectionMatrixInverse.copy(pe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Gi*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=j)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function(j){return m[j]};let ve=null;function ye(j,pe){if(h=pe.getViewerPose(c||a),x=pe,h!==null){let Se=h.views;g!==null&&(e.setRenderTargetFramebuffer(E,g.framebuffer),e.setRenderTarget(E));let Re=!1;Se.length!==L.cameras.length&&(L.cameras.length=0,Re=!0);for(let Pe=0;Pe<Se.length;Pe++){let Ge=Se[Pe],ot=null;if(g!==null)ot=g.getViewport(Ge);else{let ft=u.getViewSubImage(d,Ge);ot=ft.viewport,Pe===0&&(e.setRenderTargetTextures(E,ft.colorTexture,ft.depthStencilTexture),e.setRenderTarget(E))}let qe=z[Pe];qe===void 0&&(qe=new Xt,qe.layers.enable(Pe),qe.viewport=new vt,z[Pe]=qe),qe.matrix.fromArray(Ge.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Ge.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(ot.x,ot.y,ot.width,ot.height),Pe===0&&(L.matrix.copy(qe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Re===!0&&L.cameras.push(qe)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Pe=u.getDepthInformation(Se[0]);Pe&&Pe.isValid&&Pe.texture&&f.init(Pe,s.renderState)}if(fe&&fe.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let Pe=0;Pe<Se.length;Pe++){let Ge=Se[Pe].camera;if(Ge){let ot=m[Ge];ot||(ot=new Ts,m[Ge]=ot);let qe=u.getCameraImage(Ge);ot.sourceTexture=qe}}}}for(let Se=0;Se<T.length;Se++){let Re=b[Se],fe=T[Se];Re!==null&&fe!==void 0&&fe.update(Re,pe,c||a)}ve&&ve(j,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),x=null}let $e=new pd;$e.setAnimationLoop(ye),this.setAnimationLoop=function(j){ve=j},this.dispose=function(){}}},wg=new gt,wd=new We;wd.set(-1,0,0,0,1,0,0,0,1);function Eg(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,rl(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,w,R,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&g(f,m,E)):m.isMeshMatcapMaterial?(r(f,m),x(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),y(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,w,R):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===kt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===kt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let w=e.get(m),R=w.envMap,E=w.envMapRotation;R&&(f.envMap.value=R,f.envMapRotation.value.setFromMatrix4(wg.makeRotationFromEuler(E)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(wd),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,w,R){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*w,f.scale.value=R*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function g(f,m,w){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===kt&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=w.texture,f.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,m){m.matcap&&(f.matcap.value=m.matcap)}function y(f,m){let w=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(w.matrixWorld),f.nearDistance.value=w.shadow.camera.near,f.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tg(i,e,t,n){let s={},r={};function a(w,R){let E=R.program;n.uniformBlockBinding(w,E,s[w.id])}function o(w,R){let E=s[w.id];E===void 0&&(x(w),E=l(w),s[w.id]=E,w.addEventListener("dispose",f));let T=R.program;n.updateUBOMapping(w,T);let b=e.render.frame;r[w.id]!==b&&(c(w),r[w.id]=b)}function l(w){let R=i.createBuffer(),E=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(w){let R=s[w.id],E=w.uniforms,T=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let b=0,p=E.length;b<p;b++){let S=E[b];if(Array.isArray(S))for(let U=0,C=S.length;U<C;U++)h(S[U],b,U,T);else h(S,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,R,E,T){if(d(w,R,E,T)===!0){let b=w.__offset,p=w.value;if(Array.isArray(p)){let S=0;for(let U=0;U<p.length;U++){let C=p[U],F=y(C,!0);u(C,w.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,w.__data)}}function u(w,R,E){typeof w=="number"||typeof w=="boolean"?R[E]=w:w.isMatrix3?(R[E]=w.elements[0],R[E+1]=w.elements[1],R[E+2]=w.elements[2],R[E+3]=0,R[E+4]=w.elements[3],R[E+5]=w.elements[4],R[E+6]=w.elements[5],R[E+7]=0,R[E+8]=w.elements[6],R[E+9]=w.elements[7],R[E+10]=w.elements[8],R[E+11]=0):ArrayBuffer.isView(w)?R.set(w.subarray(0,R.length-E),E):w.toArray(R,E)}function d(w,R,E,T){let b=w.value,p=R+"_"+E;if(Array.isArray(b)){T[p]===void 0&&(T[p]=[]);let S=T[p],U=!1;for(let C=0;C<b.length;C++)g(b[C],S,C)===!0&&(U=!0);return U}return g(b,T,p)}function g(w,R,E){if(R[E]===void 0)return typeof w=="number"||typeof w=="boolean"?R[E]=w:ArrayBuffer.isView(w)?R[E]=w.slice():R[E]=w.clone(),!0;{let T=R[E];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return R[E]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(T.equals(w)===!1)return T.copy(w),!0}}return!1}function x(w){let R=w.uniforms,E=0,T=16;for(let p=0,S=R.length;p<S;p++){let U=Array.isArray(R[p])?R[p]:[R[p]];for(let C=0,F=U.length;C<F;C++){let z=U[C],L=Array.isArray(z.value)?z.value:[z.value],O=Array.isArray(R[p])||Array.isArray(z.value),$=E;for(let V=0,ee=L.length;V<ee;V++){let X=L[V],te=y(X,O),ve=E%T,ye=ve%te.boundary,$e=ve+ye;E+=ye,$e!==0&&T-$e<te.storage&&(E+=T-$e),V===0&&($=E),E+=te.storage}let Y=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Y((E-$)/Float32Array.BYTES_PER_ELEMENT),z.__offset=$}}let b=E%T;return b>0&&(E+=T-b),w.__size=E,w.__cache={},this}function y(w,R){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=16,E.storage=48):w.isMatrix4?(E.boundary=16,E.storage=64):w.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(E.boundary=16,E.storage=w.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",w),R===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function f(w){let R=w.target;R.removeEventListener("dispose",f),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:m}}var Ag=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Dn=null;function Cg(){return Dn===null&&(Dn=new bs(Ag,16,16,ai,_n),Dn.name="DFG_LUT",Dn.minFilter=Jt,Dn.magFilter=Jt,Dn.wrapS=wn,Dn.wrapT=wn,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}var Xa=class{constructor(e={}){let{canvas:t=Oc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:g=jt}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let y=g,f=new Set([da,ca,la]),m=new Set([jt,vn,Ji,bi,ra,aa]),w=new Uint32Array(4),R=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,p=[],S=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,z=null,L=null,O=null,$=null;this._outputColorSpace=Wt;let Y=0,V=0,ee=null,X=-1,te=null,ve=new vt,ye=new vt,$e=null,j=new Je(0),pe=0,Se=t.width,Re=t.height,fe=1,Ie=null,ut=null,Pe=new vt(0,0,Se,Re),Ge=new vt(0,0,Se,Re),ot=!1,qe=new jn,ft=new Gr,it=!1,ht=!1,st=new gt,Nt=new k,Xe=new vt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ut=!1;function At(){return ee===null?fe:1}let D=n;function Ft(_,P){return t.getContext(_,P)}let nt,Qe,oe,lt,Ce,De,M,v,B,se,Q,ae,he,J,N,K,ue,A,W,Z,re,le,ce;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",de,!1),D===null){let P="webgl2";if(D=Ft(P,_),D===null)throw Ft(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(_){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),ke("WebGLRenderer: "+_.message),_}function Le(){nt=new kp(D),nt.init(),re=new bg(D,nt),Qe=new Cp(D,nt,e,re),oe=new _g(D,nt),Qe.reversedDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),L=D.createFramebuffer(),O=D.createFramebuffer(),$=D.createFramebuffer(),lt=new Hp(D),Ce=new rg,De=new yg(D,nt,oe,Ce,Qe,re,lt),M=new Bp(C),v=new zh(D),le=new Tp(D,v),B=new zp(D,v,lt,le),se=new Wp(D,B,v,le,lt),A=new Vp(D,Qe,De),N=new Rp(Ce),Q=new sg(C,M,nt,Qe,le,N),ae=new Eg(C,Ce),he=new og,J=new fg(nt),ue=new Ep(C,M,oe,se,x,l),K=new vg(C,se,Qe),ce=new Tg(D,lt,Qe,oe),W=new Ap(D,nt,lt),Z=new Gp(D,nt,lt),lt.programs=Q.programs,C.capabilities=Qe,C.extensions=nt,C.properties=Ce,C.renderLists=he,C.shadowMap=K,C.state=oe,C.info=lt}y!==jt&&(U=new $p(y,t.width,t.height,o,s,r));let ie=new _l(C,D);this.xr=ie,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let _=nt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=nt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(_){_===void 0||_===fe||(fe=_,this.setSize(Se,Re,!1))},this.getSize=function(_){return _.set(Se,Re)},this.setSize=function(_,P,q=!0){if(ie.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=_,Re=P,t.width=Math.floor(_*fe),t.height=Math.floor(P*fe),q===!0&&(t.style.width=_+"px",t.style.height=P+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,_,P)},this.getDrawingBufferSize=function(_){return _.set(Se*fe,Re*fe).floor()},this.setDrawingBufferSize=function(_,P,q){Se=_,Re=P,fe=q,t.width=Math.floor(_*q),t.height=Math.floor(P*q),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,_,P)},this.setEffects=function(_){if(y===jt){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let P=0;P<_.length;P++)if(_[P].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ve)},this.getViewport=function(_){return _.copy(Pe)},this.setViewport=function(_,P,q,G){_.isVector4?Pe.set(_.x,_.y,_.z,_.w):Pe.set(_,P,q,G),oe.viewport(ve.copy(Pe).multiplyScalar(At()).round())},this.getScissor=function(_){return _.copy(Ge)},this.setScissor=function(_,P,q,G){_.isVector4?Ge.set(_.x,_.y,_.z,_.w):Ge.set(_,P,q,G),oe.scissor(ye.copy(Ge).multiplyScalar(At()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(_){oe.setScissorTest(ot=_)},this.setOpaqueSort=function(_){Ie=_},this.setTransparentSort=function(_){ut=_},this.getClearColor=function(_){return _.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor(...arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha(...arguments)},this.clear=function(_=!0,P=!0,q=!0){let G=0;if(_){let H=!1;if(ee!==null){let me=ee.texture.format;H=f.has(me)}if(H){let me=ee.texture.type,we=m.has(me),ge=ue.getClearColor(),be=ue.getClearAlpha(),Fe=ge.r,ze=ge.g,et=ge.b;we?(w[0]=Fe,w[1]=ze,w[2]=et,w[3]=be,D.clearBufferuiv(D.COLOR,0,w)):(R[0]=Fe,R[1]=ze,R[2]=et,R[3]=be,D.clearBufferiv(D.COLOR,0,R))}else G|=D.COLOR_BUFFER_BIT}P&&(G|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),z=_},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),U!==null&&U.dispose(),ue.dispose(),he.dispose(),J.dispose(),De.dispose(),Ce.dispose(),M.dispose(),se.dispose(),B.dispose(),le.dispose(),ce.dispose(),Q.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",at),ie.removeEventListener("sessionend",St),Yt.stop()};function He(_){_.preventDefault(),nl("WebGLRenderer: Context Lost."),F=!0}function xe(){nl("WebGLRenderer: Context Restored."),F=!1;let _=lt.autoReset,P=K.enabled,q=K.autoUpdate,G=K.needsUpdate,H=K.type;Le(),lt.autoReset=_,K.enabled=P,K.autoUpdate=q,K.needsUpdate=G,K.type=H}function de(_){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Oe(_){let P=_.target;P.removeEventListener("dispose",Oe),I(P)}function I(_){ne(_),Ce.remove(_)}function ne(_){let P=Ce.get(_).programs;P!==void 0&&(P.forEach(function(q){Q.releaseProgram(q)}),(_.isShaderMaterial||_.isNodeMaterial)&&Q.releaseShaderCache(_))}this.renderBufferDirect=function(_,P,q,G,H,me){P===null&&(P=pt);let we=H.isMesh&&H.matrixWorld.determinantAffine()<0,ge=Bd(_,P,q,G,H);oe.setMaterial(G,we);let be=q.index,Fe=1;if(G.wireframe===!0){if(be=B.getWireframeAttribute(q),be===void 0)return;Fe=2}let ze=q.drawRange,et=q.attributes.position,Te=ze.start*Fe,Ke=(ze.start+ze.count)*Fe;me!==null&&(Te=Math.max(Te,me.start*Fe),Ke=Math.min(Ke,(me.start+me.count)*Fe)),be!==null?(Te=Math.max(Te,0),Ke=Math.min(Ke,be.count)):et!=null&&(Te=Math.max(Te,0),Ke=Math.min(Ke,et.count));let Et=Ke-Te;if(Et<0||Et===1/0)return;le.setup(H,G,ge,q,be);let xt,mt=W;if(be!==null&&(xt=v.get(be),mt=Z,mt.setIndex(xt)),H.isMesh)G.wireframe===!0?(oe.setLineWidth(G.wireframeLinewidth*At()),mt.setMode(D.LINES)):mt.setMode(D.TRIANGLES);else if(H.isLine){let zt=G.linewidth;zt===void 0&&(zt=1),oe.setLineWidth(zt*At()),H.isLineSegments?mt.setMode(D.LINES):H.isLineLoop?mt.setMode(D.LINE_LOOP):mt.setMode(D.LINE_STRIP)}else H.isPoints?mt.setMode(D.POINTS):H.isSprite&&mt.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))mt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let zt=H._multiDrawStarts,Ee=H._multiDrawCounts,Zt=H._multiDrawCount,ct=be?v.get(be).bytesPerElement:1,li=Ce.get(G).currentProgram.getUniforms();for(let Gt=0;Gt<Zt;Gt++)li.setValue(D,"_gl_DrawID",Gt),mt.render(zt[Gt]/ct,Ee[Gt])}else if(H.isInstancedMesh)mt.renderInstances(Te,Et,H.count);else if(q.isInstancedBufferGeometry){let zt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ee=Math.min(q.instanceCount,zt);mt.renderInstances(Te,Et,Ee)}else mt.render(Te,Et)};function Me(_,P,q,G){z!==null&&_.isNodeMaterial&&z.setObject(G,_),it===!0&&N.setState(_,q,!1),_.transparent===!0&&_.side===rn&&_.forceSinglePass===!1?(_.side=kt,_.needsUpdate=!0,is(_,P,G),_.side=si,_.needsUpdate=!0,is(_,P,G),_.side=rn):is(_,P,G)}this.compile=function(_,P,q=null){q===null&&(q=_),z!==null&&z.renderStart(_,P,q),b=J.get(q),b.init(P),S.push(b),q.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),_!==q&&_.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),ht=this.localClippingEnabled,it=N.init(this.clippingPlanes,ht),it===!0&&N.setGlobalState(this.clippingPlanes,P),z!==null&&K.render(b.state.shadowsArray,q,P);let G=new Set;return _.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let me=H.material;if(me)if(Array.isArray(me))for(let we=0;we<me.length;we++){let ge=me[we];Me(ge,q,P,H),G.add(ge)}else Me(me,q,P,H),G.add(me)}),b=S.pop(),z!==null&&z.renderEnd(),G},this.compileAsync=function(_,P,q=null){let G=this.compile(_,P,q);return new Promise(H=>{function me(){if(G.forEach(function(we){let be=Ce.get(we).currentProgram;(be===void 0||be.isReady())&&G.delete(we)}),G.size===0){H(_);return}setTimeout(me,10)}nt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Ne=null;function Ue(_){Ne&&Ne(_)}function at(){Yt.stop()}function St(){Yt.start()}let Yt=new pd;Yt.setAnimationLoop(Ue),typeof self<"u"&&Yt.setContext(self),this.setAnimationLoop=function(_){Ne=_,ie.setAnimationLoop(_),_===null?Yt.stop():Yt.start()},ie.addEventListener("sessionstart",at),ie.addEventListener("sessionend",St),this.render=function(_,P){if(P!==void 0&&P.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;z!==null&&z.renderStart(_,P);let q=ie.enabled===!0&&ie.isPresenting===!0,G=U!==null&&(ee===null||q)&&U.begin(C,ee);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(P),P=ie.getCamera()),_.isScene===!0&&_.onBeforeRender(C,_,P,ee),b=J.get(_,S.length),b.init(P),b.state.textureUnits=De.getTextureUnits(),S.push(b),st.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?ft.setFromArrayCamera(P):qe.setFromProjectionMatrix(st,ln,P.reversedDepth),ht=this.localClippingEnabled,it=N.init(this.clippingPlanes,ht),T=he.get(_,p.length),T.init(),p.push(T),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let we=C.xr.getDepthSensingMesh();we!==null&&eo(we,P,-1/0,C.sortObjects)}eo(_,P,0,C.sortObjects),T.finish(),z!==null&&z.updateLights(b.state.lightsArray),C.sortObjects===!0&&T.sort(Ie,ut),Ut=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Ut&&ue.addToRenderList(T,_),this.info.autoReset===!0&&this.info.reset(),it===!0&&N.beginShadows();let H=b.state.shadowsArray;if(K.render(H,_,P),it===!0&&N.endShadows(),(G&&U.hasRenderPass())===!1){let we=T.opaque,ge=T.transmissive;if(b.setupLights(),P.isArrayCamera){let be=P.cameras;if(ge.length>0)for(let Fe=0,ze=be.length;Fe<ze;Fe++){let et=be[Fe];Sl(we,ge,_,et)}Ut&&ue.render(_);for(let Fe=0,ze=be.length;Fe<ze;Fe++){let et=be[Fe];bl(T,_,et,et.viewport)}}else ge.length>0&&Sl(we,ge,_,P),Ut&&ue.render(_),bl(T,_,P)}ee!==null&&V===0&&(De.updateMultisampleRenderTarget(ee),De.updateRenderTargetMipmap(ee)),G&&U.end(C),_.isScene===!0&&_.onAfterRender(C,_,P),le.resetDefaultState(),X=-1,te=null,S.pop(),S.length>0?(b=S[S.length-1],De.setTextureUnits(b.state.textureUnits),it===!0&&N.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,z!==null&&z.renderEnd()};function eo(_,P,q,G){if(_.visible===!1)return;if(_.layers.test(P.layers)){if(_.isGroup)q=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(P);else if(_.isLight)b.pushLight(_),_.castShadow&&b.pushShadow(_);else if(_.isSprite){let we=P.isArrayCamera?ft:qe;if(!_.frustumCulled||_.intersectsFrustum(we)){G&&Xe.setFromMatrixPosition(_.matrixWorld).applyMatrix4(st);let ge=se.update(_),be=_.material;be.visible&&T.push(_,ge,be,q,Xe.z,null,P)}}else if(_.isMesh||_.isLine||_.isPoints){let we=P.isArrayCamera?ft:qe;if(!_.frustumCulled||_.intersectsFrustum(we)){let ge=se.update(_),be=_.material;if(G&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Xe.copy(_.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Xe.copy(ge.boundingSphere.center)),Xe.applyMatrix4(_.matrixWorld).applyMatrix4(st)),Array.isArray(be)){let Fe=ge.groups;for(let ze=0,et=Fe.length;ze<et;ze++){let Te=Fe[ze],Ke=be[Te.materialIndex];Ke&&Ke.visible&&T.push(_,ge,Ke,q,Xe.z,Te,P)}}else be.visible&&T.push(_,ge,be,q,Xe.z,null,P)}}}let me=_.children;for(let we=0,ge=me.length;we<ge;we++)eo(me[we],P,q,G)}function bl(_,P,q,G){let{opaque:H,transmissive:me,transparent:we}=_;b.setupLightsView(q),it===!0&&N.setGlobalState(C.clippingPlanes,q),G&&oe.viewport(ve.copy(G)),H.length>0&&js(H,P,q),me.length>0&&js(me,P,q),we.length>0&&js(we,P,q),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Sl(_,P,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let Te=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new nn(1,1,{generateMipmaps:!0,type:Te?_n:jt,minFilter:yi,samples:Math.max(4,Qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let me=b.state.transmissionRenderTarget[G.id],we=G.viewport||ve;me.setSize(we.z*C.transmissionResolutionScale,we.w*C.transmissionResolutionScale);let ge=C.getRenderTarget(),be=C.getActiveCubeFace(),Fe=C.getActiveMipmapLevel();C.setRenderTarget(me),C.getClearColor(j),pe=C.getClearAlpha(),pe<1&&C.setClearColor(16777215,.5),C.clear(),Ut&&ue.render(q);let ze=C.toneMapping;C.toneMapping=Pn;let et=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),it===!0&&N.setGlobalState(C.clippingPlanes,G),js(_,q,G),De.updateMultisampleRenderTarget(me),De.updateRenderTargetMipmap(me),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Ke=0,Et=P.length;Ke<Et;Ke++){let xt=P[Ke],{object:mt,geometry:zt,material:Ee,group:Zt}=xt;if(Ee.side===rn&&mt.layers.test(G.layers)){let ct=Ee.side;Ee.side=kt,Ee.needsUpdate=!0,Ml(mt,q,G,zt,Ee,Zt),Ee.side=ct,Ee.needsUpdate=!0,Te=!0}}Te===!0&&(De.updateMultisampleRenderTarget(me),De.updateRenderTargetMipmap(me))}C.setRenderTarget(ge,be,Fe),C.setClearColor(j,pe),et!==void 0&&(G.viewport=et),C.toneMapping=ze}function js(_,P,q){let G=P.isScene===!0?P.overrideMaterial:null;for(let H=0,me=_.length;H<me;H++){let we=_[H],{object:ge,geometry:be,group:Fe}=we,ze=we.material;ze.allowOverride===!0&&G!==null&&(ze=G),ge.layers.test(q.layers)&&Ml(ge,P,q,be,ze,Fe)}}function Ml(_,P,q,G,H,me){z!==null&&H.isNodeMaterial&&z.setObject(_,H),_.onBeforeRender(C,P,q,G,H,me),_.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),H.onBeforeRender(C,P,q,G,_,me),H.transparent===!0&&H.side===rn&&H.forceSinglePass===!1?(H.side=kt,H.needsUpdate=!0,C.renderBufferDirect(q,P,G,H,_,me),H.side=si,H.needsUpdate=!0,C.renderBufferDirect(q,P,G,H,_,me),H.side=rn):C.renderBufferDirect(q,P,G,H,_,me),_.onAfterRender(C,P,q,G,H,me)}function wl(_){let P=0;for(let q of _)q.texture!==null&&P++;return P}function is(_,P,q){P.isScene!==!0&&(P=pt);let G=Ce.get(_),H=b.state.lights,me=b.state.shadowsArray,we=H.state.version,ge=Q.getParameters(_,H.state,me,P,q,b.state.lightProbeGridArray),be=Q.getProgramCacheKey(ge),Fe=G.programs;G.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,G.fog=P.fog;let ze=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;G.envMap=M.get(_.envMap||G.environment,ze),G.envMapRotation=G.environment!==null&&_.envMap===null?P.environmentRotation:_.envMapRotation,Fe===void 0&&(_.addEventListener("dispose",Oe),Fe=new Map,G.programs=Fe,G.programVariants=new Map);let et=Fe.get(be);if(et!==void 0){if(G.currentProgram===et&&G.lightsStateVersion===we)return Tl(_,ge),et}else ge.uniforms=Q.getUniforms(_),z!==null&&_.isNodeMaterial&&z.build(_,q,ge),_.onBeforeCompile(ge,C),et=Q.acquireProgram(ge,be),Fe.set(be,et),G.uniforms=ge.uniforms;let Te=G.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Te.clippingPlanes=N.uniform),Tl(_,ge),G.needsLights=zd(_),G.lightsStateVersion=we,G.needsLights&&(Te.ambientLightColor.value=H.state.ambient,Te.sunLights.value=H.state.sun,Te.sunLightShadows.value=H.state.sunShadow,Te.directionalLights.value=H.state.directional,Te.directionalLightShadows.value=H.state.directionalShadow,Te.spotLights.value=H.state.spot,Te.spotLightShadows.value=H.state.spotShadow,Te.rectAreaLights.value=H.state.rectArea,Te.ltc_1.value=H.state.rectAreaLTC1,Te.ltc_2.value=H.state.rectAreaLTC2,Te.pointLights.value=H.state.point,Te.pointLightShadows.value=H.state.pointShadow,Te.hemisphereLights.value=H.state.hemi,Te.sunShadowMatrix.value=H.state.sunShadowMatrix,Te.sunShadowCascade.value=H.state.sunShadowCascade,Te.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Te.spotLightMatrix.value=H.state.spotLightMatrix,Te.spotLightMap.value=H.state.spotLightMap,Te.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=wl(b.state.lightProbeGridArray),G.currentProgram=et,G.uniformsList=null,et}function Od(_,P,q,G,H){let me=Ce.get(_),we=me.currentProgram.id+","+G+","+H,ge=me.programVariants.get(we);return ge===void 0?(ge=is(_,P,q),me.programVariants.set(we,ge)):(me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=G,me.toneMapping=H),ge}function El(_){if(_.uniformsList===null){let P=_.currentProgram.getUniforms();_.uniformsList=ji.seqWithValue(P.seq,_.uniforms)}return _.uniformsList}function Tl(_,P){let q=Ce.get(_);q.outputColorSpace=P.outputColorSpace,q.batching=P.batching,q.batchingColor=P.batchingColor,q.instancing=P.instancing,q.instancingColor=P.instancingColor,q.instancingMorph=P.instancingMorph,q.skinning=P.skinning,q.morphTargets=P.morphTargets,q.morphNormals=P.morphNormals,q.morphColors=P.morphColors,q.morphTargetsCount=P.morphTargetsCount,q.numClippingPlanes=P.numClippingPlanes,q.numIntersection=P.numClipIntersection,q.vertexAlphas=P.vertexAlphas,q.vertexTangents=P.vertexTangents,q.toneMapping=P.toneMapping}function Bd(_,P,q,G,H){P.isScene!==!0&&(P=pt),De.resetTextureUnits();let me=P.fog,we=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?P.environment:null,ge=ee===null?C.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:tt.workingColorSpace,be=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Fe=M.get(G.envMap||we,be),ze=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,et=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Te=!!q.morphAttributes.position,Ke=!!q.morphAttributes.normal,Et=!!q.morphAttributes.color,xt=Pn;G.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(xt=C.toneMapping);let mt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,zt=mt!==void 0?mt.length:0,Ee=Ce.get(G),Zt=b.state.lights;if(it===!0&&(ht===!0||_!==te)){let yt=_===te&&G.id===X;N.setState(G,_,yt)}let ct=!1,li=!1;G.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==Zt.state.version||H.isBatchedMesh&&Ee.batching===!1||!H.isBatchedMesh&&Ee.batching===!0||H.isBatchedMesh&&Ee.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ee.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ee.instancing===!1||!H.isInstancedMesh&&Ee.instancing===!0||H.isSkinnedMesh&&Ee.skinning===!1||!H.isSkinnedMesh&&Ee.skinning===!0||H.isInstancedMesh&&Ee.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ee.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ee.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ee.instancingMorph===!1&&H.morphTexture!==null||Ee.envMap!==Fe||G.fog===!0&&Ee.fog!==me||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==N.numPlanes||Ee.numIntersection!==N.numIntersection)||Ee.vertexAlphas!==ze||Ee.vertexTangents!==et||Ee.morphTargets!==Te||Ee.morphNormals!==Ke||Ee.morphColors!==Et||Ee.morphTargetsCount!==zt||Ee.numLightProbeGrids!==wl(b.state.lightProbeGridArray)?ct=!0:(Ee.outputColorSpace!==ge||Ee.toneMapping!==xt)&&(li=!0):(ct=!0,Ee.__version=G.version);let Gt=Ee.currentProgram;(ct===!0||li===!0)&&(Gt=li===!0?Od(G,P,H,ge,xt):is(G,P,H),z&&G.isNodeMaterial&&z.onUpdateProgram(G,Gt,Ee));let Qs=!1,$n=!1,ci=!1,rt=Gt.getUniforms(),Ot=Ee.uniforms;if(oe.useProgram(Gt.program)&&(Qs=!0,$n=!0,ci=!0),G.id!==X&&(X=G.id,$n=!0),Qs||te!==_){oe.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),rt.setValue(D,"projectionMatrix",_.projectionMatrix),rt.setValue(D,"viewMatrix",_.matrixWorldInverse);let It=rt.map.cameraPosition;It!==void 0&&It.setValue(D,Nt.setFromMatrixPosition(_.matrixWorld)),Qe.logarithmicDepthBuffer&&rt.setValue(D,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&rt.setValue(D,"isOrthographic",_.isOrthographicCamera===!0),te!==_&&(te=_,$n=!0,ci=!0)}if(Ee.needsLights&&(Zt.state.sunShadowMap.length>0&&rt.setValue(D,"sunShadowMap",Zt.state.sunShadowMap,De),Zt.state.directionalShadowMap.length>0&&rt.setValue(D,"directionalShadowMap",Zt.state.directionalShadowMap,De),Zt.state.spotShadowMap.length>0&&rt.setValue(D,"spotShadowMap",Zt.state.spotShadowMap,De),Zt.state.pointShadowMap.length>0&&rt.setValue(D,"pointShadowMap",Zt.state.pointShadowMap,De)),H.isSkinnedMesh){rt.setOptional(D,H,"bindMatrix"),rt.setOptional(D,H,"bindMatrixInverse");let yt=H.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),rt.setValue(D,"boneTexture",yt.boneTexture,De))}H.isBatchedMesh&&(rt.setOptional(D,H,"batchingTexture"),rt.setValue(D,"batchingTexture",H._matricesTexture,De),rt.setOptional(D,H,"batchingIdTexture"),rt.setValue(D,"batchingIdTexture",H._indirectTexture,De),rt.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&rt.setValue(D,"batchingColorTexture",H._colorsTexture,De));let cn=q.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&A.update(H,q,Gt),($n||Ee.receiveShadow!==H.receiveShadow)&&(Ee.receiveShadow=H.receiveShadow,rt.setValue(D,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&P.environment!==null&&(Ot.envMapIntensity.value=P.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=Cg()),$n){if(rt.setValue(D,"toneMappingExposure",C.toneMappingExposure),Ee.needsLights&&kd(Ot,ci),me&&G.fog===!0&&ae.refreshFogUniforms(Ot,me),ae.refreshMaterialUniforms(Ot,G,fe,Re,b.state.transmissionRenderTarget[_.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let yt=E,It=0;for(let bn of b.state.lightProbeGridArray)bn.texture!==null&&(yt.textures[It]=bn.texture,yt.min[It]=bn.boundingBox.min,yt.max[It]=bn.boundingBox.max,yt.resolution[It]=bn.resolution,yt.intensity[It]=bn.intensity,It++);for(let bn in yt)yt[bn].length=It;Ot.probesSH.value=yt.textures,Ot.probesMin.value=yt.min,Ot.probesMax.value=yt.max,Ot.probesResolution.value=yt.resolution,Ot.probesIntensity.value=yt.intensity}ji.upload(D,El(Ee),Ot,De)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ji.upload(D,El(Ee),Ot,De),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&rt.setValue(D,"center",H.center),rt.setValue(D,"modelViewMatrix",H.modelViewMatrix),rt.setValue(D,"normalMatrix",H.normalMatrix),rt.setValue(D,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let yt=G.uniformsGroups;for(let It=0,bn=yt.length;It<bn;It++){let Cl=yt[It];ce.update(Cl,Gt),ce.bind(Cl,Gt)}}return Gt}function kd(_,P){_.ambientLightColor.needsUpdate=P,_.sunLights.needsUpdate=P,_.sunLightShadows.needsUpdate=P,_.directionalLights.needsUpdate=P,_.directionalLightShadows.needsUpdate=P,_.pointLights.needsUpdate=P,_.pointLightShadows.needsUpdate=P,_.spotLights.needsUpdate=P,_.spotLightShadows.needsUpdate=P,_.rectAreaLights.needsUpdate=P,_.hemisphereLights.needsUpdate=P}function zd(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(_,P,q){let G=Ce.get(_);G.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ce.get(_.texture).__webglTexture=P,Ce.get(_.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,P){let q=Ce.get(_);q.__webglFramebuffer=P,q.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(_,P=0,q=0){ee=_,Y=P,V=q;let G=null,H=!1,me=!1;if(_){let ge=Ce.get(_);if(ge.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(D.FRAMEBUFFER,ge.__webglFramebuffer),ve.copy(_.viewport),ye.copy(_.scissor),$e=_.scissorTest,oe.viewport(ve),oe.scissor(ye),oe.setScissorTest($e),X=-1;return}else if(ge.__webglFramebuffer===void 0)De.setupRenderTarget(_);else if(ge.__hasExternalTextures)De.rebindTextures(_,Ce.get(_.texture).__webglTexture,Ce.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let ze=_.depthTexture;if(ge.__boundDepthTexture!==ze){if(ze!==null&&Ce.has(ze)&&(_.width!==ze.image.width||_.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(_)}}let be=_.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(me=!0);let Fe=Ce.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Fe[P])?G=Fe[P][q]:G=Fe[P],H=!0):_.samples>0&&De.useMultisampledRTT(_)===!1?G=Ce.get(_).__webglMultisampledFramebuffer:Array.isArray(Fe)?G=Fe[q]:G=Fe,ve.copy(_.viewport),ye.copy(_.scissor),$e=_.scissorTest}else ve.copy(Pe).multiplyScalar(fe).round(),ye.copy(Ge).multiplyScalar(fe).round(),$e=ot;if(q!==0&&(G=L),oe.bindFramebuffer(D.FRAMEBUFFER,G)&&oe.drawBuffers(_,G),oe.viewport(ve),oe.scissor(ye),oe.setScissorTest($e),H){let ge=Ce.get(_.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,ge.__webglTexture,q)}else if(me){let ge=P;for(let be=0;be<_.textures.length;be++){let Fe=Ce.get(_.textures[be]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+be,Fe.__webglTexture,q,ge)}}else if(_!==null&&q!==0){let ge=Ce.get(_.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ge.__webglTexture,q)}X=-1};function Al(_){let P=Ce.get(_);return(P.__readFormat!==_.format||P.__readType!==_.type)&&(P.__readFormat=_.format,P.__readType=_.type,P.__formatReadable=Qe.textureFormatReadable(_.format),P.__typeReadable=Qe.textureTypeReadable(_.type)),P}this.readRenderTargetPixels=function(_,P,q,G,H,me,we,ge=0){if(!(_&&_.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ce.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&we!==void 0&&(be=be[we]),Array.isArray(be)&&(be=be[0]),be){let Fe=oe.getBoundFramebuffer(D.READ_FRAMEBUFFER);oe.bindFramebuffer(D.READ_FRAMEBUFFER,be);try{let ze=_.textures[ge],et=ze.format,Te=ze.type;_.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ge);let Ke=Al(ze);if(Ke.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=_.width-G&&q>=0&&q<=_.height-H&&D.readPixels(P,q,G,H,re.convert(et),re.convert(Te),me)}finally{oe.bindFramebuffer(D.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(_,P,q,G,H,me,we,ge=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ce.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&we!==void 0&&(be=be[we]),Array.isArray(be)&&(be=be[0]),be)if(P>=0&&P<=_.width-G&&q>=0&&q<=_.height-H){let Fe=oe.getBoundFramebuffer(D.READ_FRAMEBUFFER);oe.bindFramebuffer(D.READ_FRAMEBUFFER,be);let ze=_.textures[ge],et=ze.format,Te=ze.type;_.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ge);let Ke=Al(ze);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Et),D.bufferData(D.PIXEL_PACK_BUFFER,me.byteLength,D.STREAM_READ),D.readPixels(P,q,G,H,re.convert(et),re.convert(Te),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(D.READ_FRAMEBUFFER,Fe);let xt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await kc(D,xt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Et),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,me),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Et),D.deleteSync(xt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,P=null,q=0){let G=Math.pow(2,-q),H=Math.floor(_.image.width*G),me=Math.floor(_.image.height*G),we=P!==null?P.x:0,ge=P!==null?P.y:0;De.setTexture2D(_,0),oe.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,we,ge,H,me),oe.unbindTexture()},this.copyTextureToTexture=function(_,P,q=null,G=null,H=0,me=0){let we,ge,be,Fe,ze,et,Te,Ke,Et,xt=_.isCompressedTexture?_.mipmaps[me]:_.image;if(q!==null)we=q.max.x-q.min.x,ge=q.max.y-q.min.y,be=q.isBox3?q.max.z-q.min.z:1,Fe=q.min.x,ze=q.min.y,et=q.isBox3?q.min.z:0;else{let rt=Math.pow(2,-H);we=Math.floor(_.width*rt),ge=Math.floor(_.height*rt),_.isDataArrayTexture?be=xt.depth:_.isData3DTexture?be=Math.floor(xt.depth*rt):be=1,Fe=0,ze=0,et=0}G!==null?(Te=G.x,Ke=G.y,Et=G.z):(Te=0,Ke=0,Et=0);let mt=re.convert(P.format),zt=re.convert(P.type),Ee;P.isData3DTexture?(De.setTexture3D(P,0),Ee=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(De.setTexture2DArray(P,0),Ee=D.TEXTURE_2D_ARRAY):(De.setTexture2D(P,0),Ee=D.TEXTURE_2D),oe.activeTexture(D.TEXTURE0),oe.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),oe.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),oe.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let Zt=oe.getParameter(D.UNPACK_ROW_LENGTH),ct=oe.getParameter(D.UNPACK_IMAGE_HEIGHT),li=oe.getParameter(D.UNPACK_SKIP_PIXELS),Gt=oe.getParameter(D.UNPACK_SKIP_ROWS),Qs=oe.getParameter(D.UNPACK_SKIP_IMAGES);oe.pixelStorei(D.UNPACK_ROW_LENGTH,xt.width),oe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xt.height),oe.pixelStorei(D.UNPACK_SKIP_PIXELS,Fe),oe.pixelStorei(D.UNPACK_SKIP_ROWS,ze),oe.pixelStorei(D.UNPACK_SKIP_IMAGES,et);let $n=_.isDataArrayTexture||_.isData3DTexture,ci=P.isDataArrayTexture||P.isData3DTexture;if(_.isDepthTexture){let rt=Ce.get(_),Ot=Ce.get(P),cn=Ce.get(rt.__renderTarget),yt=Ce.get(Ot.__renderTarget);oe.bindFramebuffer(D.READ_FRAMEBUFFER,cn.__webglFramebuffer),oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let It=0;It<be;It++)$n&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ce.get(_).__webglTexture,H,et+It),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ce.get(P).__webglTexture,me,Et+It)),D.blitFramebuffer(Fe,ze,Fe+we,ze+ge,Te,Ke,Te+we,Ke+ge,D.DEPTH_BUFFER_BIT,D.NEAREST);oe.bindFramebuffer(D.READ_FRAMEBUFFER,null),oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||_.isRenderTargetTexture||Ce.has(_)){let rt=Ce.get(_),Ot=Ce.get(P);oe.bindFramebuffer(D.READ_FRAMEBUFFER,O),oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,$);for(let cn=0;cn<be;cn++)$n?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,rt.__webglTexture,H,et+cn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,rt.__webglTexture,H),ci?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ot.__webglTexture,me,Et+cn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ot.__webglTexture,me),H!==0?D.blitFramebuffer(Fe,ze,Fe+we,ze+ge,Te,Ke,Te+we,Ke+ge,D.COLOR_BUFFER_BIT,D.NEAREST):ci?D.copyTexSubImage3D(Ee,me,Te,Ke,Et+cn,Fe,ze,we,ge):D.copyTexSubImage2D(Ee,me,Te,Ke,Fe,ze,we,ge);oe.bindFramebuffer(D.READ_FRAMEBUFFER,null),oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ci?_.isDataTexture||_.isData3DTexture?D.texSubImage3D(Ee,me,Te,Ke,Et,we,ge,be,mt,zt,xt.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(Ee,me,Te,Ke,Et,xt.width,xt.height,be,mt,xt.data):D.texSubImage3D(Ee,me,Te,Ke,Et,we,ge,be,mt,zt,xt):_.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,me,Te,Ke,we,ge,mt,zt,xt.data):_.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,me,Te,Ke,xt.width,xt.height,mt,xt.data):D.texSubImage2D(D.TEXTURE_2D,me,Te,Ke,we,ge,mt,zt,xt);oe.pixelStorei(D.UNPACK_ROW_LENGTH,Zt),oe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ct),oe.pixelStorei(D.UNPACK_SKIP_PIXELS,li),oe.pixelStorei(D.UNPACK_SKIP_ROWS,Gt),oe.pixelStorei(D.UNPACK_SKIP_IMAGES,Qs),me===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&D.generateMipmap(Ee),oe.unbindTexture()},this.initRenderTarget=function(_){Ce.get(_).__webglFramebuffer===void 0&&De.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?De.setTextureCube(_,0):_.isData3DTexture?De.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?De.setTexture2DArray(_,0):De.setTexture2D(_,0),oe.unbindTexture()},this.resetState=function(){Y=0,V=0,ee=null,oe.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Ya=class extends mi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new _t;e.deleteAttribute("uv");let t=new Pt({side:kt}),n=new Pt,s=new xi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ae(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ms(e,n,6),o=new $t;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ae(e,ns(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ae(e,ns(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ae(e,ns(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Ae(e,ns(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Ae(e,ns(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let g=new Ae(e,ns(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ns(i){return new Cs({color:0,emissive:16777215,emissiveIntensity:i})}function Ig(i){return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2}function Za(i){return Math.max(0,Math.min(1,i))}function Ja({base:i="#cbd5e1",finDark:e="#475569",tube:t="#e2e8f0",cols:n=28,rows:s=80}={}){let r=document.createElement("canvas");r.width=512,r.height=512;let a=r.getContext("2d"),o=document.createElement("canvas");o.width=512,o.height=512;let l=o.getContext("2d");a.fillStyle=i,a.fillRect(0,0,512,512),l.fillStyle="#808080",l.fillRect(0,0,512,512);let c=512/s;for(let g=0;g<s;g++){let x=g*c;a.fillStyle=g%2===0?e:i,a.globalAlpha=g%2===0?.55:.9,a.fillRect(0,x,512,Math.max(1,c*.55)),a.globalAlpha=1,l.fillStyle=g%2===0?"#2b2b2b":"#d6d6d6",l.fillRect(0,x,512,Math.max(1,c*.55))}let h=512/n;for(let g=0;g<n;g++){let x=g*h;a.fillStyle=t,a.fillRect(x,0,Math.max(2,h*.3),512),a.fillStyle="rgba(15, 23, 42, 0.25)",a.fillRect(x+Math.max(2,h*.3),0,1.2,512),l.fillStyle="#ffffff",l.fillRect(x,0,Math.max(2,h*.3),512)}let u=new Qn(r);u.wrapS=gn,u.wrapT=gn,u.colorSpace=Wt;let d=new Qn(o);return d.wrapS=gn,d.wrapT=gn,{map:u,bumpMap:d}}function Pg(){let i=document.createElement("canvas");i.width=512,i.height=96;let e=i.getContext("2d");e.fillStyle="#071225",e.fillRect(0,0,512,96),e.strokeStyle="#e5b85c",e.lineWidth=4,e.strokeRect(4,4,504,88),e.fillStyle="#e5b85c",e.font="bold 38px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("ASCO  \u2022  COOLING SYS",256,48);let t=new Qn(i);return t.colorSpace=Wt,t}function Lg(){let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d");e.fillStyle="#cbd5e1",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=2){let s=185+Math.floor(Math.random()*45);e.fillStyle=`rgb(${s},${s+4},${s+10})`,e.fillRect(0,n,256,1)}let t=new Qn(i);return t.wrapS=gn,t.wrapT=gn,t}function Dg(i,e){let t=document.createElement("div");t.className="absolute inset-0 pointer-events-none overflow-hidden z-[5]";let n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("class","absolute inset-0 w-full h-full pointer-events-none"),t.appendChild(n);let s=e.map(r=>{let a=document.createElementNS("http://www.w3.org/2000/svg","line");a.setAttribute("stroke",r.strokeColor),a.setAttribute("stroke-width","1.6"),a.setAttribute("stroke-dasharray","4 3"),a.setAttribute("stroke-linecap","round"),n.appendChild(a);let o=document.createElementNS("http://www.w3.org/2000/svg","circle");o.setAttribute("r","4"),o.setAttribute("fill",r.strokeColor),o.setAttribute("stroke","#020617"),o.setAttribute("stroke-width","1.5"),n.appendChild(o);let l=document.createElement("div");return l.title=`${r.title} (${r.code})`,l.className="absolute top-0 left-0 w-[56px] h-[56px] sm:w-[68px] sm:h-[68px] rounded-2xl bg-white/95 p-1 shadow-lg shadow-black/40 border-2 transition-opacity duration-150 will-change-transform flex items-center justify-center overflow-hidden",l.style.borderColor=r.strokeColor,l.style.transform="translate(-9999px, -9999px)",l.innerHTML=`<img src="${r.imageUrl}" alt="${r.title}" class="w-full h-full object-contain rounded-xl" />`,t.appendChild(l),{...r,card:l,line:a,dot:o}});return i.appendChild(t),{layer:t,items:s}}function Ng(i,e,t,n,s){let r=new Bt,a=new Ae(new Rt(i*.28,i*.3,.14,24),n);a.rotation.x=Math.PI/2,r.add(a);let o=new Ae(new ei(i*.96,.032,10,36),s);r.add(o);let l=new _t(i*.68,i*.19,.025);for(let c=0;c<e;c++){let h=c/e*Math.PI*2,u=new Bt;u.rotation.z=h;let d=new Ae(l,t);d.position.set(i*.6,0,0),d.rotation.x=.42,u.add(d),r.add(u)}return r}function Ed({canvas:i,onProgressChange:e}){let t=new Xa({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.toneMapping=Fs,t.toneMappingExposure=1.22;let n=new mi,s=new Qi(t),r=s.fromScene(new Ya,.04).texture;n.environment=r,n.environmentIntensity=.9;let a=new Xt(36,1,.1,100);a.position.set(4.9,2.5,6.7),a.lookAt(0,.05,0);let o=new Is(14742270,988970,1.3);n.add(o);let l=new $i(16777215,2.6);l.position.set(6,10,8),n.add(l);let c=new $i(3718648,2);c.position.set(-7,4,-6),n.add(c);let h=new xi(15054940,2.8,22);h.position.set(4.5,-2.5,4.5),n.add(h);let u=new Bt;n.add(u);let d=Lg(),g=Ja({base:"#cbd5e1",finDark:"#334155",tube:"#f1f5f9",cols:26,rows:72}),x=Ja({base:"#dbeafe",finDark:"#475569",tube:"#f8fafc",cols:34,rows:88}),y=Ja({base:"#e2e8f0",finDark:"#1e293b",tube:"#ffffff",cols:16,rows:36}),f=Ja({base:"#cbd5e1",finDark:"#334155",tube:"#f8fafc",cols:14,rows:42}),m=new Pt({color:14870768,map:g.map,bumpMap:g.bumpMap,bumpScale:.035,metalness:.88,roughness:.28}),w=new Pt({color:12573694,map:x.map,bumpMap:x.bumpMap,bumpScale:.025,metalness:.9,roughness:.24}),R=new Pt({color:15857145,map:y.map,bumpMap:y.bumpMap,bumpScale:.04,metalness:.92,roughness:.22}),E=new Pt({color:14870768,map:f.map,bumpMap:f.bumpMap,bumpScale:.03,metalness:.88,roughness:.26}),T=new Pt({color:14870768,map:d,metalness:.92,roughness:.2}),b=new Pt({color:1120295,metalness:.14,roughness:.56}),p=new Pt({color:1976635,metalness:.2,roughness:.5}),S=new Pt({color:1452100,metalness:.72,roughness:.28}),U=new Pt({color:15054940,metalness:.85,roughness:.24}),C=new Pt({color:14251782,metalness:.88,roughness:.22}),F=new Pt({color:132631,metalness:.3,roughness:.8}),z=new Ae(new Wi(2.35,2.41,72),new gi({color:15054940,side:rn,transparent:!0,opacity:.42}));z.rotation.x=-Math.PI/2,z.position.y=-1.78,u.add(z);let L=new Ae(new Wi(2.9,2.94,72),new gi({color:3718648,side:rn,transparent:!0,opacity:.28}));L.rotation.x=-Math.PI/2,L.position.y=-1.79,u.add(L);let O=new Bt,$=new Ae(new _t(3.2,1.82,.28),m);O.add($),[-1.63,1.63].forEach(N=>{let K=new Ae(new _t(.08,1.88,.32),T);K.position.set(N,0,0),O.add(K),[-.65,.65].forEach(ue=>{let A=new Ae(new _t(.16,.14,.08),S);A.position.set(N>0?N+.08:N-.08,ue,0),O.add(A)})}),[-.93,.93].forEach(N=>{let K=new Ae(new _t(3.32,.07,.34),T);K.position.set(0,N,0),O.add(K)}),u.add(O);let Y=new Bt,V=new Ae(new _t(3.36,.34,.4),b);V.position.set(0,1.12,0),Y.add(V);for(let N=-5;N<=5;N++){let K=new Ae(new _t(.05,.36,.44),p);K.position.set(N*.28,1.12,0),Y.add(K)}let ee=new Pt({map:Pg(),metalness:.35,roughness:.25}),X=new Ae(new _t(1.45,.22,.04),ee);X.position.set(0,1.12,.22),Y.add(X);let te=new Ae(new Rt(.14,.16,.18,24),T);te.position.set(1.18,1.36,0),Y.add(te);let ve=new Ae(new Rt(.19,.19,.08,24),U);ve.position.set(1.18,1.46,0),Y.add(ve);let ye=new Ae(new _t(.46,.06,.12),T);ye.position.set(1.18,1.49,0),Y.add(ye);let $e=new Ae(new Rt(.13,.13,.44,20),b);$e.rotation.x=Math.PI/2,$e.position.set(-1.12,1.14,-.34),Y.add($e);let j=new Ae(new ei(.135,.02,10,20),T);j.position.set(-1.12,1.14,-.52),Y.add(j);let pe=new Ae(new _t(3.36,.34,.4),b);pe.position.set(0,-1.12,0),Y.add(pe),[-1.25,1.25].forEach(N=>{let K=new Ae(new Rt(.06,.06,.22,14),T);K.position.set(N,-1.36,0),Y.add(K)});let Se=new Ae(new Rt(.13,.13,.46,20),b);Se.rotation.x=Math.PI/2,Se.position.set(1.08,-1.14,-.35),Y.add(Se);let Re=new Ae(new ei(.135,.02,10,20),T);Re.position.set(1.08,-1.14,-.54),Y.add(Re);let fe=new Ae(new Rt(.065,.065,.14,6),C);fe.rotation.x=Math.PI/2,fe.position.set(-1.25,-1.14,-.24),Y.add(fe),u.add(Y);let Ie=new Bt,ut=new Ae(new _t(3.18,1.78,.18),p);Ie.add(ut);let Pe=[];[-.78,.78].forEach(N=>{let K=new Ae(new Rt(.68,.68,.22,32),F);K.rotation.x=Math.PI/2,K.position.set(N,0,-.02),Ie.add(K);let ue=new Ae(new ei(.7,.045,10,36),S);ue.position.set(N,0,-.14),Ie.add(ue);let A=Ng(.63,7,b,T,U);A.position.set(N,0,-.12),Ie.add(A),Pe.push(A);let W=new Ae(new Rt(.2,.2,.22,20),T);W.rotation.x=Math.PI/2,W.position.set(N,0,-.22),Ie.add(W)}),[-.9,0,.9].forEach(N=>{let K=new Ae(new _t(.16,.12,.24),S);K.position.set(N,.91,.04),Ie.add(K)}),u.add(Ie);let Ge=new Bt,ot=new Ae(new _t(2.85,1.5,.14),w);Ge.add(ot),[-1.47,1.47].forEach(N=>{let K=new Ae(new Rt(.08,.08,1.58,18),T);K.position.set(N,0,0),Ge.add(K)});let qe=new Ae(new Rt(.11,.11,1.15,22),T);qe.position.set(1.68,-.08,.04),Ge.add(qe);let ft=new Ae(new Rt(.115,.115,.08,22),S);ft.position.set(1.68,.5,.04),Ge.add(ft),[.42,-.42].forEach(N=>{let K=new Ae(new Rt(.065,.065,.22,16),C);K.rotation.z=Math.PI/2,K.position.set(-1.6,N,.04),Ge.add(K)}),u.add(Ge);let it=new Bt,ht=new Ae(new _t(2.25,.62,.32),R);it.add(ht),[-1.28,1.28].forEach(N=>{let K=new Ae(new _t(.32,.66,.36),T);K.position.set(N,0,0),it.add(K);let ue=new Ae(new Rt(.125,.125,.42,20),T);ue.rotation.z=Math.PI/2,ue.position.set(N>0?N+.32:N-.32,0,0),it.add(ue);let A=new Ae(new Rt(.145,.145,.12,20),S);A.rotation.z=Math.PI/2,A.position.set(N>0?N+.46:N-.46,0,0),it.add(A)}),u.add(it);let st=new Bt,Nt=new Ae(new _t(.86,.64,.18),E);st.add(Nt),[-.35,.35].forEach(N=>{let K=new Ae(new _t(.92,.12,.22),b);K.position.set(0,N,0),st.add(K)}),[-.18,.18].forEach(N=>{let K=new Ae(new Rt(.048,.048,.56,14),C);K.rotation.z=Math.PI/2,K.position.set(.68,.34,N*.4),st.add(K)}),u.add(st);let Xe=[{key:"core",target:O,imageUrl:"./assets/products/armco/armco-18.jpg",title:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u06F2\u06F0\u06F6",code:"ASC-AL-118",strokeColor:"#e5b85c",posX:.02,posY:.44},{key:"condenser",target:Ge,imageUrl:"./assets/products/armco/armco-34.jpg",title:"\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u06F2\u06F0\u06F6",code:"ASC-CN-134",strokeColor:"#38bdf8",posX:.98,posY:.4},{key:"fan",target:Ie,imageUrl:"./assets/products/armco/armco-1.jpg",title:"\u0645\u062C\u0645\u0648\u0639\u0647 \u0641\u0646 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631",code:"ASC-AL-101",strokeColor:"#e5b85c",posX:.16,posY:.06},{key:"tanks",target:Y,imageUrl:"./assets/products/armco/armco-30.jpg",title:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC",code:"ASC-CB-130",strokeColor:"#38bdf8",posX:.8,posY:.06},{key:"intercooler",target:it,imageUrl:"./assets/products/armco/armco-39.jpg",title:"\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u062F\u0646\u0627",code:"ASC-IC-139",strokeColor:"#e5b85c",posX:.18,posY:.94},{key:"heater",target:st,imageUrl:"./assets/products/armco/armco-45.jpg",title:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0628\u062E\u0627\u0631\u06CC \u06F4\u06F0\u06F5",code:"ASC-HT-145",strokeColor:"#38bdf8",posX:.82,posY:.92}],pt=i.parentElement?Dg(i.parentElement,Xe):{layer:null,items:[]},Ut=new k,At=new k,D=!0,Ft=[{key:"core",group:O,explodedPos:new k(0,.1,0),assembledPos:new k(0,.25,0),explodedRot:new wt(.03,-.06,0),assembledRot:new wt(0,0,0),range:[0,.42]},{key:"tanks",group:Y,explodedPos:new k(0,.85,0),assembledPos:new k(0,.25,0),explodedRot:new wt(0,.05,0),assembledRot:new wt(0,0,0),range:[.08,.56]},{key:"fan",group:Ie,explodedPos:new k(0,.18,-2.05),assembledPos:new k(0,.25,-.26),explodedRot:new wt(0,-.1,0),assembledRot:new wt(0,0,0),range:[.22,.72]},{key:"condenser",group:Ge,explodedPos:new k(0,.2,2),assembledPos:new k(0,.25,.34),explodedRot:new wt(0,.08,0),assembledRot:new wt(0,0,0),range:[.34,.84]},{key:"intercooler",group:it,explodedPos:new k(0,-1.75,.85),assembledPos:new k(0,-1.16,.48),explodedRot:new wt(.08,0,0),assembledRot:new wt(0,0,0),range:[.42,.9]},{key:"heater",group:st,explodedPos:new k(2.85,-.45,-.65),assembledPos:new k(2.1,-.45,-.18),explodedRot:new wt(0,-.35,.08),assembledRot:new wt(0,0,0),range:[.48,.96]}],nt=0,Qe=0,oe=null,lt=!1,Ce=0,De=0,M=-.36,v=.08;i.addEventListener("pointerdown",N=>{lt=!0,Ce=N.clientX,De=N.clientY,i.setPointerCapture(N.pointerId)}),i.addEventListener("pointermove",N=>{if(!lt)return;let K=N.clientX-Ce,ue=N.clientY-De;Ce=N.clientX,De=N.clientY,M+=K*.008,v=Math.max(-.45,Math.min(.55,v+ue*.006))});let B=()=>{lt=!1};i.addEventListener("pointerup",B),i.addEventListener("pointercancel",B);function se(){let N=i.parentElement;if(!N)return;let K=N.clientWidth,ue=N.clientHeight;K===0||ue===0||(t.setSize(K,ue,!1),a.aspect=K/ue,a.updateProjectionMatrix())}se(),window.addEventListener("resize",se);let Q=new Ns,ae=null,he=!1;function J(){if(ae=requestAnimationFrame(J),he)return;let N=Q.getElapsedTime();Qe+=(nt-Qe)*.085,Math.abs(nt-Qe)<5e-4&&(Qe=nt),e&&e(Qe),lt||(M+=.002),u.rotation.y+=(M-u.rotation.y)*.08,u.rotation.x+=(v-u.rotation.x)*.08,Ft.forEach((Z,re)=>{let[le,ce]=Z.range,Le=Za((Qe-le)/(ce-le)),ie=Ig(Le);Z.group.position.lerpVectors(Z.explodedPos,Z.assembledPos,ie);let He=(1-ie)*.055;Z.group.position.y+=Math.sin(N*1.6+re*1.1)*He,Z.group.rotation.x=qs.lerp(Z.explodedRot.x,Z.assembledRot.x,ie),Z.group.rotation.y=qs.lerp(Z.explodedRot.y,Z.assembledRot.y,ie),Z.group.rotation.z=qs.lerp(Z.explodedRot.z,Z.assembledRot.z,ie);let xe=oe===Z.key?1.06:1;Z.group.scale.lerp(new k(xe,xe,xe),.12)});let K=.015+Za((Qe-.7)/.3)*.16;Pe[0].rotation.z-=K,Pe[1].rotation.z+=K;let ue=D?Za(1-(Qe-.58)/.25):0,A=i.parentElement?i.parentElement.clientWidth:0,W=i.parentElement?i.parentElement.clientHeight:0;if(pt.layer&&(pt.layer.style.display=ue>.02&&A>0&&W>0?"block":"none"),ue>.02&&A>0&&W>0){u.updateMatrixWorld(!0);let Z=A<520,re=Z?56:68,le=Z?10:18,ce=Z?52:58,Le=Z?48:56,ie=Math.max(80,A-le*2-re),He=Math.max(80,W-ce-Le-re);pt.items.forEach(xe=>{xe.target.getWorldPosition(Ut),At.copy(Ut).project(a);let de=(At.x*.5+.5)*A,Oe=(-At.y*.5+.5)*W,I=le+xe.posX*ie,ne=ce+xe.posY*He,Me=I+re*.5,Ne=ne+re*.5,Ue=oe===xe.key,at=ue*(Ue||!oe?.96:.4),St=Ue?1.12:1;xe.card.style.opacity=at.toFixed(3),xe.card.style.transform=`translate3d(${I.toFixed(1)}px, ${ne.toFixed(1)}px, 0) scale(${St})`,xe.line.setAttribute("x1",Me.toFixed(1)),xe.line.setAttribute("y1",Ne.toFixed(1)),xe.line.setAttribute("x2",de.toFixed(1)),xe.line.setAttribute("y2",Oe.toFixed(1)),xe.line.setAttribute("opacity",(at*.78).toFixed(3)),xe.dot.setAttribute("cx",de.toFixed(1)),xe.dot.setAttribute("cy",Oe.toFixed(1)),xe.dot.setAttribute("opacity",at.toFixed(3))})}t.render(n,a)}return J(),{setProgress(N){nt=Za(N)},setHighlight(N){oe=N},setShowPhotoCards(N){D=!!N},setPaused(N){he=!!N},destroy(){ae&&cancelAnimationFrame(ae),window.removeEventListener("resize",se),pt.layer&&pt.layer.parentElement&&pt.layer.parentElement.removeChild(pt.layer),r.dispose(),s.dispose(),t.dispose()}}}var Ka=[{id:"all",name:"\u0647\u0645\u0647 \u062E\u0648\u062F\u0631\u0648\u0647\u0627",subtitle:"\u062A\u0645\u0627\u0645\u06CC \u0645\u062D\u0635\u0648\u0644\u0627\u062A \u0622\u0633\u06A9\u0648"},{id:"peugeot-206",name:"\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u0648 \u06F2\u06F0\u06F7",subtitle:"\u0645\u0639\u0645\u0648\u0644\u06CC \u0648 \u062A\u0631\u0627\u0641\u06CC\u06A9\u06CC"},{id:"pars-405",name:"\u067E\u0698\u0648 \u06F4\u06F0\u06F5 \u0648 \u067E\u0627\u0631\u0633",subtitle:"\u06A9\u0644\u0627\u0633\u06CC\u06A9\u060C \u062F\u0648 \u0644\u0648\u0644 \u0648 \u0622\u0631\u062F\u06CC"},{id:"ef7-dena",name:"\u0633\u0645\u0646\u062F EF7 \u0648 \u062F\u0646\u0627",subtitle:"\u0628\u0646\u0632\u06CC\u0646\u06CC\u060C \u06AF\u0627\u0632\u06CC \u0648 \u062A\u0648\u0631\u0628\u0648"},{id:"saipa",name:"\u067E\u0631\u0627\u06CC\u062F\u060C \u062A\u06CC\u0628\u0627 \u0648 \u0631\u06CC\u0648",subtitle:"\u062E\u0627\u0646\u0648\u0627\u062F\u0647 \u0633\u0627\u06CC\u067E\u0627 \u0648 \u06A9\u06CC\u0627"},{id:"l90",name:"\u0631\u0646\u0648 L90 / \u0644\u0648\u06AF\u0627\u0646",subtitle:"\u062A\u0646\u062F\u0631 \u06F9\u06F0 \u0648 \u0633\u0627\u0646\u062F\u0631\u0648"},{id:"import",name:"\u0647\u0627\u06CC\u0645\u0627\u060C \u062C\u06A9 \u0648 \u0644\u06CC\u0641\u0627\u0646",subtitle:"\u0632\u0627\u0646\u062A\u06CC\u0627 \u0648 \u062F\u0627\u0646\u06AF\u200C\u0641\u0646\u06AF"},{id:"heavy",name:"\u0633\u0646\u06AF\u06CC\u0646 \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",subtitle:"\u0648\u0644\u0648\u0648\u060C \u0641\u0631\u06AF\u0648\u0633\u0646\u060C \u0646\u06CC\u0633\u0627\u0646 \u062F\u06CC\u0632\u0644"}],ja=[{id:"all",name:"\u0647\u0645\u0647 \u062F\u0633\u062A\u0647\u200C\u0647\u0627"},{id:"aluminum-radiator",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC"},{id:"copper-brass-radiator",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC"},{id:"condenser",name:"\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631"},{id:"evaporator",name:"\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631"},{id:"inter-cooler",name:"\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631"},{id:"heater",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0628\u062E\u0627\u0631\u06CC"}],Qt=[{id:1,code:"ASC-AL-101",name:"\u0645\u062C\u0645\u0648\u0639\u0647 \u0641\u0646 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0627\u0628 \u0647\u0627\u06CC\u0645\u0627",category:"aluminum-radiator",vehicle:"import",vehicleLabel:"\u0647\u0627\u06CC\u0645\u0627 / \u062C\u06A9 / \u0644\u06CC\u0641\u0627\u0646 / \u0632\u0627\u0646\u062A\u06CC\u0627",price:285e4,oldPrice:319e4,rating:4.6,reviewsCount:18,stockCount:8,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0627\u0628 \u0647\u0627\u06CC\u0645\u0627"],iconType:"radiator",image:"./assets/products/armco/armco-1.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0645\u062C\u0645\u0648\u0639\u0647-\u0641\u0646-\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0627\u0628-\u0647\u0627\u06CC\u0645\u0627/"},{id:2,code:"ASC-AL-102",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0627\u0628 \u0641\u0631\u06AF\u0648\u0633\u0646 \u06F2\u06F8\u06F5",category:"aluminum-radiator",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:594e4,oldPrice:null,rating:4.7,reviewsCount:31,stockCount:15,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"radiator",image:"./assets/products/armco/armco-2.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0627\u0628-\u0641\u0631\u06AF\u0648\u0633\u0646-285/"},{id:3,code:"ASC-AL-103",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0648\u0627\u06AF\u0646 \u0647\u0648\u062F",category:"aluminum-radiator",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:618e4,oldPrice:null,rating:4.8,reviewsCount:44,stockCount:22,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0636\u0645\u06CC\u0646 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"radiator",image:"./assets/products/armco/armco-3.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0648\u0627\u06AF\u0646-\u0647\u0648\u062F/"},{id:4,code:"ASC-AL-104",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0627\u0628 \u0647\u0627\u06CC\u0645\u0627",category:"aluminum-radiator",vehicle:"import",vehicleLabel:"\u0647\u0627\u06CC\u0645\u0627 / \u062C\u06A9 / \u0644\u06CC\u0641\u0627\u0646 / \u0632\u0627\u0646\u062A\u06CC\u0627",price:321e4,oldPrice:36e5,rating:4.9,reviewsCount:57,stockCount:29,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0627\u0628 \u0647\u0627\u06CC\u0645\u0627"],iconType:"radiator",image:"./assets/products/armco/armco-4.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0627\u0628-\u0647\u0627\u06CC\u0645\u0627/"},{id:5,code:"ASC-AL-105",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0646\u06CC\u0633\u0627\u0646 \u062F\u06CC\u0632\u0644\u06CC",category:"aluminum-radiator",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:666e4,oldPrice:null,rating:5,reviewsCount:70,stockCount:36,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0648\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC \u0622\u0633\u06A9\u0648",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"radiator",image:"./assets/products/armco/armco-5.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u0646\u06CC\u0633\u0627\u0646-\u062F\u06CC\u0632\u0644\u06CC/"},{id:6,code:"ASC-AL-106",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0644\u06CC\u0641\u0627\u0646 \u06F8\u06F2\u06F0",category:"aluminum-radiator",vehicle:"import",vehicleLabel:"\u0647\u0627\u06CC\u0645\u0627 / \u062C\u06A9 / \u0644\u06CC\u0641\u0627\u0646 / \u0632\u0627\u0646\u062A\u06CC\u0627",price:345e4,oldPrice:null,rating:4.6,reviewsCount:83,stockCount:9,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0644\u06CC\u0641\u0627\u0646 \u06F8\u06F2\u06F0"],iconType:"radiator",image:"./assets/products/armco/armco-6.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u0644\u06CC\u0641\u0627\u0646-820/"},{id:7,code:"ASC-AL-107",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0632\u0627\u0646\u062A\u06CC\u0627",category:"aluminum-radiator",vehicle:"import",vehicleLabel:"\u0647\u0627\u06CC\u0645\u0627 / \u062C\u06A9 / \u0644\u06CC\u0641\u0627\u0646 / \u0632\u0627\u0646\u062A\u06CC\u0627",price:357e4,oldPrice:4e6,rating:4.7,reviewsCount:96,stockCount:16,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0632\u0627\u0646\u062A\u06CC\u0627"],iconType:"radiator",image:"./assets/products/armco/armco-7.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u0632\u0627\u0646\u062A\u06CC\u0627/"},{id:8,code:"ASC-AL-108",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0631\u06CC\u0648",category:"aluminum-radiator",vehicle:"saipa",vehicleLabel:"\u067E\u0631\u0627\u06CC\u062F / \u062A\u06CC\u0628\u0627 / \u0631\u06CC\u0648",price:285e4,oldPrice:null,rating:4.8,reviewsCount:109,stockCount:23,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u067E\u0631\u0641\u0631\u0648\u0634\u200C\u062A\u0631\u06CC\u0646",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u0631\u0627\u06CC\u062F \u06F1\u06F3\u06F1 / \u06F1\u06F3\u06F2 / \u06F1\u06F1\u06F1","\u062A\u06CC\u0628\u0627 / \u0633\u0627\u06CC\u0646\u0627 / \u06A9\u0648\u06CC\u06CC\u06A9","\u06A9\u06CC\u0627 \u0631\u06CC\u0648"],iconType:"radiator",image:"./assets/products/armco/armco-8.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u0631\u06CC\u0648/"},{id:9,code:"ASC-AL-109",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u062F\u0648 \u0644\u0648\u0644 \u06A9\u0644\u0627\u0633\u06CC\u06A9 \u06F4\u06F0\u06F5",category:"aluminum-radiator",vehicle:"pars-405",vehicleLabel:"\u067E\u0698\u0648 \u06F4\u06F0\u06F5 / \u067E\u0627\u0631\u0633 / \u0622\u0631\u062F\u06CC",price:297e4,oldPrice:null,rating:4.9,reviewsCount:27,stockCount:30,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0648\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC \u0622\u0633\u06A9\u0648",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u0698\u0648 \u06F4\u06F0\u06F5","\u067E\u0698\u0648 \u067E\u0627\u0631\u0633","\u0633\u0645\u0646\u062F LX / \u0622\u0631\u062F\u06CC"],iconType:"radiator",image:"./assets/products/armco/armco-9.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u062F\u0648-\u0644\u0648\u0644-\u06A9\u0644\u0627\u0633\u06CC\u06A9-405/"},{id:10,code:"ASC-AL-110",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u062F\u0646\u0627 \u0628\u0646\u0632\u06CC\u0646\u06CC",category:"aluminum-radiator",vehicle:"ef7-dena",vehicleLabel:"\u0633\u0645\u0646\u062F EF7 / \u062F\u0646\u0627",price:309e4,oldPrice:346e4,rating:5,reviewsCount:40,stockCount:37,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0633\u0645\u0646\u062F EF7 \u0628\u0646\u0632\u06CC\u0646\u06CC \u0648 \u062F\u0648\u06AF\u0627\u0646\u0647","\u0633\u0648\u0631\u0646 ELX","\u062F\u0646\u0627 \u0648 \u062F\u0646\u0627 \u067E\u0644\u0627\u0633"],iconType:"radiator",image:"./assets/products/armco/armco-10.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u062F\u0646\u0627-\u0628\u0646\u0632\u06CC\u0646\u06CC/"},{id:11,code:"ASC-AL-111",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0627\u0628 \u062F\u0627\u0646\u06AF \u0641\u0646\u06AF \u0627\u062A\u0648\u0645\u0627\u062A",category:"aluminum-radiator",vehicle:"import",vehicleLabel:"\u0647\u0627\u06CC\u0645\u0627 / \u062C\u06A9 / \u0644\u06CC\u0641\u0627\u0646 / \u0632\u0627\u0646\u062A\u06CC\u0627",price:321e4,oldPrice:null,rating:4.6,reviewsCount:53,stockCount:10,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0636\u0645\u06CC\u0646 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0627\u0628 \u062F\u0627\u0646\u06AF \u0641\u0646\u06AF \u0627\u062A\u0648\u0645\u0627\u062A"],iconType:"radiator",image:"./assets/products/armco/armco-11.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0627\u0628-\u062F\u0627\u0646\u06AF-\u0641\u0646\u06AF-\u0627\u062A\u0648\u0645\u0627\u062A/"},{id:12,code:"ASC-AL-112",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u062A\u06CC\u0628\u0627",category:"aluminum-radiator",vehicle:"saipa",vehicleLabel:"\u067E\u0631\u0627\u06CC\u062F / \u062A\u06CC\u0628\u0627 / \u0631\u06CC\u0648",price:333e4,oldPrice:null,rating:4.7,reviewsCount:66,stockCount:17,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u067E\u0631\u0641\u0631\u0648\u0634\u200C\u062A\u0631\u06CC\u0646",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u0631\u0627\u06CC\u062F \u06F1\u06F3\u06F1 / \u06F1\u06F3\u06F2 / \u06F1\u06F1\u06F1","\u062A\u06CC\u0628\u0627 / \u0633\u0627\u06CC\u0646\u0627 / \u06A9\u0648\u06CC\u06CC\u06A9","\u06A9\u06CC\u0627 \u0631\u06CC\u0648"],iconType:"radiator",image:"./assets/products/armco/armco-12.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u062A\u06CC\u0628\u0627/"},{id:13,code:"ASC-AL-113",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u067E\u06CC\u06A9\u0627\u0646 \u0627\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC",category:"aluminum-radiator",vehicle:"paykan",vehicleLabel:"\u067E\u06CC\u06A9\u0627\u0646",price:345e4,oldPrice:386e4,rating:4.8,reviewsCount:79,stockCount:24,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u06CC\u06A9\u0627\u0646 \u0633\u0648\u0627\u0631\u06CC","\u067E\u06CC\u06A9\u0627\u0646 \u0648\u0627\u0646\u062A / \u0622\u0631\u062F\u06CC"],iconType:"radiator",image:"./assets/products/armco/armco-13.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u067E\u06CC\u06A9\u0627\u0646-\u0627\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/"},{id:14,code:"ASC-AL-114",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0627\u0628 \u0627\u0631\u062F\u06CC",category:"aluminum-radiator",vehicle:"pars-405",vehicleLabel:"\u067E\u0698\u0648 \u06F4\u06F0\u06F5 / \u067E\u0627\u0631\u0633 / \u0622\u0631\u062F\u06CC",price:357e4,oldPrice:null,rating:4.9,reviewsCount:92,stockCount:31,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u0698\u0648 \u06F4\u06F0\u06F5","\u067E\u0698\u0648 \u067E\u0627\u0631\u0633","\u0633\u0645\u0646\u062F LX / \u0622\u0631\u062F\u06CC"],iconType:"radiator",image:"./assets/products/armco/armco-14.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0627\u0628-\u0627\u0631\u062F\u06CC/"},{id:15,code:"ASC-AL-115",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 L90",category:"aluminum-radiator",vehicle:"l90",vehicleLabel:"\u0631\u0646\u0648 L90 / \u0644\u0648\u06AF\u0627\u0646",price:285e4,oldPrice:null,rating:5,reviewsCount:105,stockCount:38,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0636\u0645\u06CC\u0646 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u062A\u0646\u062F\u0631 \u06F9\u06F0 (L90)","\u0631\u0646\u0648 \u0633\u0627\u0646\u062F\u0631\u0648","\u067E\u0627\u0631\u0633 \u062A\u0646\u062F\u0631"],iconType:"radiator",image:"./assets/products/armco/armco-15.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-l90/"},{id:16,code:"ASC-AL-116",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 EF7 \u0628\u0646\u0632\u06CC\u0646\u06CC",category:"aluminum-radiator",vehicle:"ef7-dena",vehicleLabel:"\u0633\u0645\u0646\u062F EF7 / \u062F\u0646\u0627",price:297e4,oldPrice:333e4,rating:4.6,reviewsCount:23,stockCount:11,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0633\u0645\u0646\u062F EF7 \u0628\u0646\u0632\u06CC\u0646\u06CC \u0648 \u062F\u0648\u06AF\u0627\u0646\u0647","\u0633\u0648\u0631\u0646 ELX","\u062F\u0646\u0627 \u0648 \u062F\u0646\u0627 \u067E\u0644\u0627\u0633"],iconType:"radiator",image:"./assets/products/armco/armco-16.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-ef7-\u0628\u0646\u0632\u06CC\u0646\u06CC/"},{id:17,code:"ASC-AL-117",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u06F2\u06F0\u06F6 \u062A\u0631\u0627\u0641\u06CC\u06A9\u06CC",category:"aluminum-radiator",vehicle:"peugeot-206",vehicleLabel:"\u067E\u0698\u0648 \u06F2\u06F0\u06F6 / \u06F2\u06F0\u06F7",price:309e4,oldPrice:null,rating:4.7,reviewsCount:36,stockCount:18,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0648\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC \u0622\u0633\u06A9\u0648",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u062A\u06CC\u067E \u06F2 \u0648 \u06F5","\u067E\u0698\u0648 \u06F2\u06F0\u06F6 SD","\u0631\u0627\u0646\u0627"],iconType:"radiator",image:"./assets/products/armco/armco-17.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-206-\u062A\u0631\u0627\u0641\u06CC\u06A9\u06CC/"},{id:18,code:"ASC-AL-118",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u06F2\u06F0\u06F6",category:"aluminum-radiator",vehicle:"peugeot-206",vehicleLabel:"\u067E\u0698\u0648 \u06F2\u06F0\u06F6 / \u06F2\u06F0\u06F7",price:321e4,oldPrice:null,rating:4.8,reviewsCount:49,stockCount:25,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u062A\u06CC\u067E \u06F2 \u0648 \u06F5","\u067E\u0698\u0648 \u06F2\u06F0\u06F6 SD","\u0631\u0627\u0646\u0627"],iconType:"radiator",image:"./assets/products/armco/armco-18.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-206/"},{id:19,code:"ASC-AL-119",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 EF7\u06AF\u0627\u0632\u06CC",category:"aluminum-radiator",vehicle:"ef7-dena",vehicleLabel:"\u0633\u0645\u0646\u062F EF7 / \u062F\u0646\u0627",price:333e4,oldPrice:373e4,rating:4.9,reviewsCount:62,stockCount:32,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0633\u0645\u0646\u062F EF7 \u0628\u0646\u0632\u06CC\u0646\u06CC \u0648 \u062F\u0648\u06AF\u0627\u0646\u0647","\u0633\u0648\u0631\u0646 ELX","\u062F\u0646\u0627 \u0648 \u062F\u0646\u0627 \u067E\u0644\u0627\u0633"],iconType:"radiator",image:"./assets/products/armco/armco-19.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-ef7\u06AF\u0627\u0632\u06CC/"},{id:20,code:"ASC-AL-120",name:"\u067E\u0698\u0648 \u06F4\u06F0\u06F5 \u06A9\u0644\u0627\u0633\u06CC\u06A9",category:"aluminum-radiator",vehicle:"pars-405",vehicleLabel:"\u067E\u0698\u0648 \u06F4\u06F0\u06F5 / \u067E\u0627\u0631\u0633 / \u0622\u0631\u062F\u06CC",price:345e4,oldPrice:null,rating:5,reviewsCount:75,stockCount:39,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u067E\u0631\u0641\u0631\u0648\u0634\u200C\u062A\u0631\u06CC\u0646",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u0698\u0648 \u06F4\u06F0\u06F5","\u067E\u0698\u0648 \u067E\u0627\u0631\u0633","\u0633\u0645\u0646\u062F LX / \u0622\u0631\u062F\u06CC"],iconType:"radiator",image:"./assets/products/armco/armco-20.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u067E\u0698\u0648405-\u06A9\u0644\u0627\u0633\u06CC\u06A9/"},{id:21,code:"ASC-AL-121",name:"\u0645\u0628\u062F\u0644 \u062D\u0631\u0627\u0631\u062A\u06CC \u0635\u0646\u0639\u062A\u06CC (Heat Exchanger)",category:"aluminum-radiator",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:714e4,oldPrice:null,rating:4.6,reviewsCount:88,stockCount:12,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0648\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC \u0622\u0633\u06A9\u0648",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"radiator",image:"./assets/products/armco/armco-21.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/het-exchengers(2)/"},{id:22,code:"ASC-AL-122",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0648\u0644\u0648\u0648",category:"aluminum-radiator",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:57e5,oldPrice:638e4,rating:4.7,reviewsCount:101,stockCount:19,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"radiator",image:"./assets/products/armco/armco-22.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0648\u0644\u0648\u0648/"},{id:23,code:"ASC-AL-123",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0644\u0648\u06AF\u0627\u0646",category:"aluminum-radiator",vehicle:"l90",vehicleLabel:"\u0631\u0646\u0648 L90 / \u0644\u0648\u06AF\u0627\u0646",price:297e4,oldPrice:null,rating:4.8,reviewsCount:19,stockCount:26,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0636\u0645\u06CC\u0646 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u062A\u0646\u062F\u0631 \u06F9\u06F0 (L90)","\u0631\u0646\u0648 \u0633\u0627\u0646\u062F\u0631\u0648","\u067E\u0627\u0631\u0633 \u062A\u0646\u062F\u0631"],iconType:"radiator",image:"./assets/products/armco/armco-23.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0644\u0648\u06AF\u0627\u0646/"},{id:24,code:"ASC-AL-124",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u062A\u06CC\u0628\u0627",category:"aluminum-radiator",vehicle:"saipa",vehicleLabel:"\u067E\u0631\u0627\u06CC\u062F / \u062A\u06CC\u0628\u0627 / \u0631\u06CC\u0648",price:309e4,oldPrice:null,rating:4.9,reviewsCount:32,stockCount:33,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u067E\u0631\u0641\u0631\u0648\u0634\u200C\u062A\u0631\u06CC\u0646",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u0631\u0627\u06CC\u062F \u06F1\u06F3\u06F1 / \u06F1\u06F3\u06F2 / \u06F1\u06F1\u06F1","\u062A\u06CC\u0628\u0627 / \u0633\u0627\u06CC\u0646\u0627 / \u06A9\u0648\u06CC\u06CC\u06A9","\u06A9\u06CC\u0627 \u0631\u06CC\u0648"],iconType:"radiator",image:"./assets/products/armco/armco-24.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u062A\u06CC\u0628\u0627/"},{id:25,code:"ASC-AL-125",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u067E\u0698\u0648 \u06F2\u06F0\u06F6",category:"aluminum-radiator",vehicle:"peugeot-206",vehicleLabel:"\u067E\u0698\u0648 \u06F2\u06F0\u06F6 / \u06F2\u06F0\u06F7",price:321e4,oldPrice:36e5,rating:5,reviewsCount:45,stockCount:40,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u062A\u06CC\u067E \u06F2 \u0648 \u06F5","\u067E\u0698\u0648 \u06F2\u06F0\u06F6 SD","\u0631\u0627\u0646\u0627"],iconType:"radiator",image:"./assets/products/armco/armco-25.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u067E\u0698\u0648-206/"},{id:26,code:"ASC-CB-126",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0631\u0648\u0645\u0627\u0646\u06CC \u06F6\u06F5\u06F0",category:"copper-brass-radiator",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:92e5,oldPrice:null,rating:4.6,reviewsCount:58,stockCount:13,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0647\u0633\u062A\u0647 \u062A\u0645\u0627\u0645 \u0645\u0633 \u0648 \u0645\u062E\u0632\u0646 \u0628\u0631\u0646\u062C\u06CC \u0635\u0646\u0639\u062A\u06CC",weight:"\u06F1\u06F0.\u06F5 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM",warranty:"\u06F1\u06F8 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u062A\u0648\u0644\u06CC\u062F\u0634\u062F\u0647 \u0628\u0627 \u0633\u0627\u0628\u0642\u0647 \u0628\u06CC\u0634 \u0627\u0632 \u0646\u06CC\u0645 \u0642\u0631\u0646 \u0622\u0633\u06A9\u0648 \u062F\u0631 \u0633\u0627\u062E\u062A \u0645\u0628\u062F\u0644\u200C\u0647\u0627\u06CC \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC\u061B \u0645\u0642\u0627\u0648\u0645 \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0641\u0634\u0627\u0631\u060C \u062E\u0648\u0631\u062F\u06AF\u06CC \u0648 \u0634\u0631\u0627\u06CC\u0637 \u0633\u0646\u06AF\u06CC\u0646 \u06A9\u0627\u0631\u06CC.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"radiator-copper",image:"./assets/products/armco/armco-26.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0631\u0648\u0645\u0627\u0646\u06CC-650/"},{id:27,code:"ASC-CB-127",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0645\u0633\u06CC \u0628\u0631\u0646\u062C\u06CC \u0648\u0627\u06AF\u0646 \u0647\u0648\u062F(18\u062A\u0646)",category:"copper-brass-radiator",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:965e4,oldPrice:null,rating:4.7,reviewsCount:71,stockCount:20,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0647\u0633\u062A\u0647 \u062A\u0645\u0627\u0645 \u0645\u0633 \u0648 \u0645\u062E\u0632\u0646 \u0628\u0631\u0646\u062C\u06CC \u0635\u0646\u0639\u062A\u06CC",weight:"\u06F1\u06F0.\u06F5 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0636\u0645\u06CC\u0646 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",warranty:"\u06F1\u06F8 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u062A\u0648\u0644\u06CC\u062F\u0634\u062F\u0647 \u0628\u0627 \u0633\u0627\u0628\u0642\u0647 \u0628\u06CC\u0634 \u0627\u0632 \u0646\u06CC\u0645 \u0642\u0631\u0646 \u0622\u0633\u06A9\u0648 \u062F\u0631 \u0633\u0627\u062E\u062A \u0645\u0628\u062F\u0644\u200C\u0647\u0627\u06CC \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC\u061B \u0645\u0642\u0627\u0648\u0645 \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0641\u0634\u0627\u0631\u060C \u062E\u0648\u0631\u062F\u06AF\u06CC \u0648 \u0634\u0631\u0627\u06CC\u0637 \u0633\u0646\u06AF\u06CC\u0646 \u06A9\u0627\u0631\u06CC.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"radiator-copper",image:"./assets/products/armco/armco-27.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u0645\u0633\u06CC--\u0628\u0631\u0646\u062C\u06CC-\u0648\u0627\u06AF\u0646-\u0647\u0648\u0631-(18\u062A\u0646)/"},{id:28,code:"ASC-CB-128",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0641\u0631\u06AF\u0648\u0633\u0646 \u06F3\u06F9\u06F9 \u0645\u0633\u06CC \u0628\u0631\u0646\u062C\u06CC",category:"copper-brass-radiator",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:101e5,oldPrice:1131e4,rating:4.8,reviewsCount:84,stockCount:27,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0647\u0633\u062A\u0647 \u062A\u0645\u0627\u0645 \u0645\u0633 \u0648 \u0645\u062E\u0632\u0646 \u0628\u0631\u0646\u062C\u06CC \u0635\u0646\u0639\u062A\u06CC",weight:"\u06F1\u06F0.\u06F5 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F8 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u062A\u0648\u0644\u06CC\u062F\u0634\u062F\u0647 \u0628\u0627 \u0633\u0627\u0628\u0642\u0647 \u0628\u06CC\u0634 \u0627\u0632 \u0646\u06CC\u0645 \u0642\u0631\u0646 \u0622\u0633\u06A9\u0648 \u062F\u0631 \u0633\u0627\u062E\u062A \u0645\u0628\u062F\u0644\u200C\u0647\u0627\u06CC \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC\u061B \u0645\u0642\u0627\u0648\u0645 \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0641\u0634\u0627\u0631\u060C \u062E\u0648\u0631\u062F\u06AF\u06CC \u0648 \u0634\u0631\u0627\u06CC\u0637 \u0633\u0646\u06AF\u06CC\u0646 \u06A9\u0627\u0631\u06CC.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"radiator-copper",image:"./assets/products/armco/armco-28.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u0641\u0631\u06AF\u0648\u0633\u0646-399-\u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC/"},{id:29,code:"ASC-CB-129",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0641\u0631\u06AF\u0648\u0633\u0646 \u06F2\u06F8\u06F5 \u06AF\u0644\u0648 \u0628\u0644\u0646\u062F",category:"copper-brass-radiator",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:74e5,oldPrice:null,rating:4.9,reviewsCount:97,stockCount:34,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0647\u0633\u062A\u0647 \u062A\u0645\u0627\u0645 \u0645\u0633 \u0648 \u0645\u062E\u0632\u0646 \u0628\u0631\u0646\u062C\u06CC \u0635\u0646\u0639\u062A\u06CC",weight:"\u06F1\u06F0.\u06F5 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0648\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC \u0622\u0633\u06A9\u0648",warranty:"\u06F1\u06F8 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u062A\u0648\u0644\u06CC\u062F\u0634\u062F\u0647 \u0628\u0627 \u0633\u0627\u0628\u0642\u0647 \u0628\u06CC\u0634 \u0627\u0632 \u0646\u06CC\u0645 \u0642\u0631\u0646 \u0622\u0633\u06A9\u0648 \u062F\u0631 \u0633\u0627\u062E\u062A \u0645\u0628\u062F\u0644\u200C\u0647\u0627\u06CC \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC\u061B \u0645\u0642\u0627\u0648\u0645 \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0641\u0634\u0627\u0631\u060C \u062E\u0648\u0631\u062F\u06AF\u06CC \u0648 \u0634\u0631\u0627\u06CC\u0637 \u0633\u0646\u06AF\u06CC\u0646 \u06A9\u0627\u0631\u06CC.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"radiator-copper",image:"./assets/products/armco/armco-29.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u0641\u0631\u06AF\u0648\u0633\u0646-285-\u06AF\u0644\u0648-\u0628\u0644\u0646\u062F/"},{id:30,code:"ASC-CB-130",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u067E\u06CC\u06A9\u0627\u0646 \u0645\u0633\u06CC \u0628\u0631\u0646\u062C\u06CC",category:"copper-brass-radiator",vehicle:"paykan",vehicleLabel:"\u067E\u06CC\u06A9\u0627\u0646",price:785e4,oldPrice:null,rating:5,reviewsCount:110,stockCount:41,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0647\u0633\u062A\u0647 \u062A\u0645\u0627\u0645 \u0645\u0633 \u0648 \u0645\u062E\u0632\u0646 \u0628\u0631\u0646\u062C\u06CC \u0635\u0646\u0639\u062A\u06CC",weight:"\u06F1\u06F0.\u06F5 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM",warranty:"\u06F1\u06F8 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u062A\u0648\u0644\u06CC\u062F\u0634\u062F\u0647 \u0628\u0627 \u0633\u0627\u0628\u0642\u0647 \u0628\u06CC\u0634 \u0627\u0632 \u0646\u06CC\u0645 \u0642\u0631\u0646 \u0622\u0633\u06A9\u0648 \u062F\u0631 \u0633\u0627\u062E\u062A \u0645\u0628\u062F\u0644\u200C\u0647\u0627\u06CC \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC\u061B \u0645\u0642\u0627\u0648\u0645 \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0641\u0634\u0627\u0631\u060C \u062E\u0648\u0631\u062F\u06AF\u06CC \u0648 \u0634\u0631\u0627\u06CC\u0637 \u0633\u0646\u06AF\u06CC\u0646 \u06A9\u0627\u0631\u06CC.",compatibilityList:["\u067E\u06CC\u06A9\u0627\u0646 \u0633\u0648\u0627\u0631\u06CC","\u067E\u06CC\u06A9\u0627\u0646 \u0648\u0627\u0646\u062A / \u0622\u0631\u062F\u06CC"],iconType:"radiator-copper",image:"./assets/products/armco/armco-30.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u067E\u06CC\u06A9\u0627\u0646-\u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC/"},{id:31,code:"ASC-CN-131",name:"\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u067E\u0631\u0627\u06CC\u062F",category:"condenser",vehicle:"saipa",vehicleLabel:"\u067E\u0631\u0627\u06CC\u062F / \u062A\u06CC\u0628\u0627 / \u0631\u06CC\u0648",price:351e4,oldPrice:393e4,rating:4.6,reviewsCount:28,stockCount:14,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0644\u0648\u0644\u0647 \u0645\u06CC\u06A9\u0631\u0648\u0686\u0646\u0644 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u067E\u0631\u0647\u200C\u0647\u0627\u06CC \u0644\u0648\u0648\u0631\u06CC",weight:"\u06F2.\u06F9 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0627\u0635\u0627\u0644\u062A \u0648 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",stock:!0,specs:"\u062A\u0648\u0644\u06CC\u062F \u0628\u0627 \u062F\u0633\u062A\u06AF\u0627\u0647\u200C\u0647\u0627\u06CC \u062A\u0645\u0627\u0645\u200C\u0627\u062A\u0648\u0645\u0627\u062A\u06CC\u06A9 \u0648 \u0645\u0648\u0627\u062F \u0627\u0648\u0644\u06CC\u0647 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F \u0627\u0631\u0648\u067E\u0627\u061B \u0628\u0627\u0632\u062F\u0647 \u0628\u0631\u0648\u062F\u062A\u06CC \u0628\u0627\u0644\u0627 \u0648 \u0645\u0646\u0627\u0633\u0628 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC \u06AF\u0631\u0645\u0633\u06CC\u0631\u06CC \u0648 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u0633\u0646\u06AF\u06CC\u0646.",compatibilityList:["\u067E\u0631\u0627\u06CC\u062F \u06F1\u06F3\u06F1 / \u06F1\u06F3\u06F2 / \u06F1\u06F1\u06F1","\u062A\u06CC\u0628\u0627 / \u0633\u0627\u06CC\u0646\u0627 / \u06A9\u0648\u06CC\u06CC\u06A9","\u06A9\u06CC\u0627 \u0631\u06CC\u0648"],iconType:"condenser",image:"./assets/products/armco/armco-31.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631/\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631-\u067E\u0631\u0627\u06CC\u062F/"},{id:32,code:"ASC-CN-132",name:"\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 L90",category:"condenser",vehicle:"l90",vehicleLabel:"\u0631\u0646\u0648 L90 / \u0644\u0648\u06AF\u0627\u0646",price:369e4,oldPrice:null,rating:4.7,reviewsCount:41,stockCount:21,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0644\u0648\u0644\u0647 \u0645\u06CC\u06A9\u0631\u0648\u0686\u0646\u0644 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u067E\u0631\u0647\u200C\u0647\u0627\u06CC \u0644\u0648\u0648\u0631\u06CC",weight:"\u06F2.\u06F9 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u067E\u0631\u0641\u0631\u0648\u0634\u200C\u062A\u0631\u06CC\u0646",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0627\u0635\u0627\u0644\u062A \u0648 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",stock:!0,specs:"\u062A\u0648\u0644\u06CC\u062F \u0628\u0627 \u062F\u0633\u062A\u06AF\u0627\u0647\u200C\u0647\u0627\u06CC \u062A\u0645\u0627\u0645\u200C\u0627\u062A\u0648\u0645\u0627\u062A\u06CC\u06A9 \u0648 \u0645\u0648\u0627\u062F \u0627\u0648\u0644\u06CC\u0647 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F \u0627\u0631\u0648\u067E\u0627\u061B \u0628\u0627\u0632\u062F\u0647 \u0628\u0631\u0648\u062F\u062A\u06CC \u0628\u0627\u0644\u0627 \u0648 \u0645\u0646\u0627\u0633\u0628 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC \u06AF\u0631\u0645\u0633\u06CC\u0631\u06CC \u0648 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u0633\u0646\u06AF\u06CC\u0646.",compatibilityList:["\u062A\u0646\u062F\u0631 \u06F9\u06F0 (L90)","\u0631\u0646\u0648 \u0633\u0627\u0646\u062F\u0631\u0648","\u067E\u0627\u0631\u0633 \u062A\u0646\u062F\u0631"],iconType:"condenser",image:"./assets/products/armco/armco-32.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631/\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631-90/"},{id:33,code:"ASC-CN-133",name:"\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u067E\u0698\u0648 \u06F4\u06F0\u06F5",category:"condenser",vehicle:"pars-405",vehicleLabel:"\u067E\u0698\u0648 \u06F4\u06F0\u06F5 / \u067E\u0627\u0631\u0633 / \u0622\u0631\u062F\u06CC",price:387e4,oldPrice:null,rating:4.8,reviewsCount:54,stockCount:28,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0644\u0648\u0644\u0647 \u0645\u06CC\u06A9\u0631\u0648\u0686\u0646\u0644 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u067E\u0631\u0647\u200C\u0647\u0627\u06CC \u0644\u0648\u0648\u0631\u06CC",weight:"\u06F2.\u06F9 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0648\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC \u0622\u0633\u06A9\u0648",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0627\u0635\u0627\u0644\u062A \u0648 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",stock:!0,specs:"\u062A\u0648\u0644\u06CC\u062F \u0628\u0627 \u062F\u0633\u062A\u06AF\u0627\u0647\u200C\u0647\u0627\u06CC \u062A\u0645\u0627\u0645\u200C\u0627\u062A\u0648\u0645\u0627\u062A\u06CC\u06A9 \u0648 \u0645\u0648\u0627\u062F \u0627\u0648\u0644\u06CC\u0647 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F \u0627\u0631\u0648\u067E\u0627\u061B \u0628\u0627\u0632\u062F\u0647 \u0628\u0631\u0648\u062F\u062A\u06CC \u0628\u0627\u0644\u0627 \u0648 \u0645\u0646\u0627\u0633\u0628 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC \u06AF\u0631\u0645\u0633\u06CC\u0631\u06CC \u0648 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u0633\u0646\u06AF\u06CC\u0646.",compatibilityList:["\u067E\u0698\u0648 \u06F4\u06F0\u06F5","\u067E\u0698\u0648 \u067E\u0627\u0631\u0633","\u0633\u0645\u0646\u062F LX / \u0622\u0631\u062F\u06CC"],iconType:"condenser",image:"./assets/products/armco/armco-33.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631/\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631405/"},{id:34,code:"ASC-CN-134",name:"\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u06F2\u06F0\u06F6",category:"condenser",vehicle:"peugeot-206",vehicleLabel:"\u067E\u0698\u0648 \u06F2\u06F0\u06F6 / \u06F2\u06F0\u06F7",price:405e4,oldPrice:454e4,rating:4.9,reviewsCount:67,stockCount:35,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0644\u0648\u0644\u0647 \u0645\u06CC\u06A9\u0631\u0648\u0686\u0646\u0644 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u067E\u0631\u0647\u200C\u0647\u0627\u06CC \u0644\u0648\u0648\u0631\u06CC",weight:"\u06F2.\u06F9 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0627\u0635\u0627\u0644\u062A \u0648 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",stock:!0,specs:"\u062A\u0648\u0644\u06CC\u062F \u0628\u0627 \u062F\u0633\u062A\u06AF\u0627\u0647\u200C\u0647\u0627\u06CC \u062A\u0645\u0627\u0645\u200C\u0627\u062A\u0648\u0645\u0627\u062A\u06CC\u06A9 \u0648 \u0645\u0648\u0627\u062F \u0627\u0648\u0644\u06CC\u0647 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F \u0627\u0631\u0648\u067E\u0627\u061B \u0628\u0627\u0632\u062F\u0647 \u0628\u0631\u0648\u062F\u062A\u06CC \u0628\u0627\u0644\u0627 \u0648 \u0645\u0646\u0627\u0633\u0628 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC \u06AF\u0631\u0645\u0633\u06CC\u0631\u06CC \u0648 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u0633\u0646\u06AF\u06CC\u0646.",compatibilityList:["\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u062A\u06CC\u067E \u06F2 \u0648 \u06F5","\u067E\u0698\u0648 \u06F2\u06F0\u06F6 SD","\u0631\u0627\u0646\u0627"],iconType:"condenser",image:"./assets/products/armco/armco-34.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631/\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631-206/"},{id:35,code:"ASC-EV-135",name:"\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u062A\u06CC\u0628\u0627",category:"evaporator",vehicle:"saipa",vehicleLabel:"\u067E\u0631\u0627\u06CC\u062F / \u062A\u06CC\u0628\u0627 / \u0631\u06CC\u0648",price:335e4,oldPrice:null,rating:5,reviewsCount:80,stockCount:8,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0641\u0634\u0631\u062F\u0647 \u0636\u062F\u062E\u0648\u0631\u062F\u06AF\u06CC \u0628\u0627 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u0628\u0631\u0648\u062F\u062A\u06CC \u0628\u0627\u0644\u0627",weight:"\u06F1.\u06F7 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0636\u0645\u06CC\u0646 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0627\u06CC\u062C\u0627\u062F \u0628\u0631\u0648\u062F\u062A \u06CC\u06A9\u0646\u0648\u0627\u062E\u062A \u0648 \u062C\u0630\u0628 \u0631\u0637\u0648\u0628\u062A \u0647\u0648\u0627\u06CC \u06A9\u0627\u0628\u06CC\u0646 \u062E\u0648\u062F\u0631\u0648\u060C \u062A\u0633\u062A\u200C\u0634\u062F\u0647 \u062A\u062D\u062A \u0641\u0634\u0627\u0631 \u0627\u0632 \u0646\u0638\u0631 \u0639\u062F\u0645 \u0646\u0634\u062A\u06CC \u06AF\u0627\u0632 \u0645\u0628\u0631\u062F.",compatibilityList:["\u067E\u0631\u0627\u06CC\u062F \u06F1\u06F3\u06F1 / \u06F1\u06F3\u06F2 / \u06F1\u06F1\u06F1","\u062A\u06CC\u0628\u0627 / \u0633\u0627\u06CC\u0646\u0627 / \u06A9\u0648\u06CC\u06CC\u06A9","\u06A9\u06CC\u0627 \u0631\u06CC\u0648"],iconType:"evaporator",image:"./assets/products/armco/armco-35.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631/\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631-\u062A\u06CC\u0628\u0627/"},{id:36,code:"ASC-EV-136",name:"\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u067E\u0631\u0627\u06CC\u062F \u06F1\u06F2\u06F1",category:"evaporator",vehicle:"saipa",vehicleLabel:"\u067E\u0631\u0627\u06CC\u062F / \u062A\u06CC\u0628\u0627 / \u0631\u06CC\u0648",price:245e4,oldPrice:null,rating:4.6,reviewsCount:93,stockCount:15,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0641\u0634\u0631\u062F\u0647 \u0636\u062F\u062E\u0648\u0631\u062F\u06AF\u06CC \u0628\u0627 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u0628\u0631\u0648\u062F\u062A\u06CC \u0628\u0627\u0644\u0627",weight:"\u06F1.\u06F7 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u067E\u0631\u0641\u0631\u0648\u0634\u200C\u062A\u0631\u06CC\u0646",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0627\u06CC\u062C\u0627\u062F \u0628\u0631\u0648\u062F\u062A \u06CC\u06A9\u0646\u0648\u0627\u062E\u062A \u0648 \u062C\u0630\u0628 \u0631\u0637\u0648\u0628\u062A \u0647\u0648\u0627\u06CC \u06A9\u0627\u0628\u06CC\u0646 \u062E\u0648\u062F\u0631\u0648\u060C \u062A\u0633\u062A\u200C\u0634\u062F\u0647 \u062A\u062D\u062A \u0641\u0634\u0627\u0631 \u0627\u0632 \u0646\u0638\u0631 \u0639\u062F\u0645 \u0646\u0634\u062A\u06CC \u06AF\u0627\u0632 \u0645\u0628\u0631\u062F.",compatibilityList:["\u067E\u0631\u0627\u06CC\u062F \u06F1\u06F3\u06F1 / \u06F1\u06F3\u06F2 / \u06F1\u06F1\u06F1","\u062A\u06CC\u0628\u0627 / \u0633\u0627\u06CC\u0646\u0627 / \u06A9\u0648\u06CC\u06CC\u06A9","\u06A9\u06CC\u0627 \u0631\u06CC\u0648"],iconType:"evaporator",image:"./assets/products/armco/armco-36.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631/\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631-\u067E\u0631\u0627\u06CC\u062F-121/"},{id:37,code:"ASC-EV-137",name:"\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u067E\u0631\u0627\u06CC\u062F",category:"evaporator",vehicle:"saipa",vehicleLabel:"\u067E\u0631\u0627\u06CC\u062F / \u062A\u06CC\u0628\u0627 / \u0631\u06CC\u0648",price:26e5,oldPrice:291e4,rating:4.7,reviewsCount:106,stockCount:22,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0641\u0634\u0631\u062F\u0647 \u0636\u062F\u062E\u0648\u0631\u062F\u06AF\u06CC \u0628\u0627 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u0628\u0631\u0648\u062F\u062A\u06CC \u0628\u0627\u0644\u0627",weight:"\u06F1.\u06F7 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0627\u06CC\u062C\u0627\u062F \u0628\u0631\u0648\u062F\u062A \u06CC\u06A9\u0646\u0648\u0627\u062E\u062A \u0648 \u062C\u0630\u0628 \u0631\u0637\u0648\u0628\u062A \u0647\u0648\u0627\u06CC \u06A9\u0627\u0628\u06CC\u0646 \u062E\u0648\u062F\u0631\u0648\u060C \u062A\u0633\u062A\u200C\u0634\u062F\u0647 \u062A\u062D\u062A \u0641\u0634\u0627\u0631 \u0627\u0632 \u0646\u0638\u0631 \u0639\u062F\u0645 \u0646\u0634\u062A\u06CC \u06AF\u0627\u0632 \u0645\u0628\u0631\u062F.",compatibilityList:["\u067E\u0631\u0627\u06CC\u062F \u06F1\u06F3\u06F1 / \u06F1\u06F3\u06F2 / \u06F1\u06F1\u06F1","\u062A\u06CC\u0628\u0627 / \u0633\u0627\u06CC\u0646\u0627 / \u06A9\u0648\u06CC\u06CC\u06A9","\u06A9\u06CC\u0627 \u0631\u06CC\u0648"],iconType:"evaporator",image:"./assets/products/armco/armco-37.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631/\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631-\u067E\u0631\u0627\u06CC\u062F/"},{id:38,code:"ASC-EV-138",name:"\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u067E\u0698\u0648 \u06F2\u06F0\u06F6",category:"evaporator",vehicle:"peugeot-206",vehicleLabel:"\u067E\u0698\u0648 \u06F2\u06F0\u06F6 / \u06F2\u06F0\u06F7",price:275e4,oldPrice:null,rating:4.8,reviewsCount:24,stockCount:29,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0641\u0634\u0631\u062F\u0647 \u0636\u062F\u062E\u0648\u0631\u062F\u06AF\u06CC \u0628\u0627 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u0628\u0631\u0648\u062F\u062A\u06CC \u0628\u0627\u0644\u0627",weight:"\u06F1.\u06F7 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0627\u06CC\u062C\u0627\u062F \u0628\u0631\u0648\u062F\u062A \u06CC\u06A9\u0646\u0648\u0627\u062E\u062A \u0648 \u062C\u0630\u0628 \u0631\u0637\u0648\u0628\u062A \u0647\u0648\u0627\u06CC \u06A9\u0627\u0628\u06CC\u0646 \u062E\u0648\u062F\u0631\u0648\u060C \u062A\u0633\u062A\u200C\u0634\u062F\u0647 \u062A\u062D\u062A \u0641\u0634\u0627\u0631 \u0627\u0632 \u0646\u0638\u0631 \u0639\u062F\u0645 \u0646\u0634\u062A\u06CC \u06AF\u0627\u0632 \u0645\u0628\u0631\u062F.",compatibilityList:["\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u062A\u06CC\u067E \u06F2 \u0648 \u06F5","\u067E\u0698\u0648 \u06F2\u06F0\u06F6 SD","\u0631\u0627\u0646\u0627"],iconType:"evaporator",image:"./assets/products/armco/armco-38.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631/\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631-\u067E\u0698\u0648206/"},{id:39,code:"ASC-IC-139",name:"\u0627\u06CC\u0646\u062A\u0631 \u06A9\u0648\u0644\u0631 \u062F\u0646\u0627",category:"inter-cooler",vehicle:"ef7-dena",vehicleLabel:"\u0633\u0645\u0646\u062F EF7 / \u062F\u0646\u0627",price:565e4,oldPrice:null,rating:4.9,reviewsCount:37,stockCount:36,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u062C\u0648\u0634\u06A9\u0627\u0631\u06CC\u200C\u0634\u062F\u0647 (Brazed) \u062A\u062D\u0645\u0644 \u0641\u0634\u0627\u0631 \u0628\u0627\u0644\u0627",weight:"\u06F4.\u06F4 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0636\u0645\u06CC\u0646 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0627\u0641\u0632\u0627\u06CC\u0634 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062D\u062C\u0645\u06CC \u0645\u0648\u062A\u0648\u0631 \u062A\u0648\u0631\u0628\u0648\u0634\u0627\u0631\u0698\u060C \u06A9\u0627\u0647\u0634 \u062F\u0645\u0627\u06CC \u0647\u0648\u0627\u06CC \u0648\u0631\u0648\u062F\u06CC \u0648 \u0628\u0647\u0628\u0648\u062F \u062A\u0648\u0627\u0646 \u062E\u0631\u0648\u062C\u06CC \u0647\u0645\u0631\u0627\u0647 \u0628\u0627 \u06A9\u0627\u0647\u0634 \u0645\u0635\u0631\u0641 \u0633\u0648\u062E\u062A.",compatibilityList:["\u0633\u0645\u0646\u062F EF7 \u0628\u0646\u0632\u06CC\u0646\u06CC \u0648 \u062F\u0648\u06AF\u0627\u0646\u0647","\u0633\u0648\u0631\u0646 ELX","\u062F\u0646\u0627 \u0648 \u062F\u0646\u0627 \u067E\u0644\u0627\u0633"],iconType:"intercooler",image:"./assets/products/armco/armco-39.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631/\u0627\u06CC\u0646\u062A\u0631-\u06A9\u0648\u0644\u0631-\u062F\u0646\u0627/"},{id:40,code:"ASC-IC-140",name:"\u0627\u06CC\u0646\u062A\u0631 \u06A9\u0648\u0644\u0631 \u0628\u0627\u062F\u0633\u0627\u0646",category:"inter-cooler",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:6e6,oldPrice:672e4,rating:5,reviewsCount:50,stockCount:9,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u062C\u0648\u0634\u06A9\u0627\u0631\u06CC\u200C\u0634\u062F\u0647 (Brazed) \u062A\u062D\u0645\u0644 \u0641\u0634\u0627\u0631 \u0628\u0627\u0644\u0627",weight:"\u06F4.\u06F4 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0627\u0641\u0632\u0627\u06CC\u0634 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062D\u062C\u0645\u06CC \u0645\u0648\u062A\u0648\u0631 \u062A\u0648\u0631\u0628\u0648\u0634\u0627\u0631\u0698\u060C \u06A9\u0627\u0647\u0634 \u062F\u0645\u0627\u06CC \u0647\u0648\u0627\u06CC \u0648\u0631\u0648\u062F\u06CC \u0648 \u0628\u0647\u0628\u0648\u062F \u062A\u0648\u0627\u0646 \u062E\u0631\u0648\u062C\u06CC \u0647\u0645\u0631\u0627\u0647 \u0628\u0627 \u06A9\u0627\u0647\u0634 \u0645\u0635\u0631\u0641 \u0633\u0648\u062E\u062A.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"intercooler",image:"./assets/products/armco/armco-40.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631/\u0627\u06CC\u0646\u062A\u0631-\u06A9\u0648\u0644\u0631-\u0628\u0627\u062F\u0633\u0627\u0646/"},{id:41,code:"ASC-IC-141",name:"\u0627\u06CC\u0646\u062A\u0631 \u06A9\u0648\u0644\u0631 \u062C\u06A9 S5",category:"inter-cooler",vehicle:"import",vehicleLabel:"\u0647\u0627\u06CC\u0645\u0627 / \u062C\u06A9 / \u0644\u06CC\u0641\u0627\u0646 / \u0632\u0627\u0646\u062A\u06CC\u0627",price:635e4,oldPrice:null,rating:4.6,reviewsCount:63,stockCount:16,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u062C\u0648\u0634\u06A9\u0627\u0631\u06CC\u200C\u0634\u062F\u0647 (Brazed) \u062A\u062D\u0645\u0644 \u0641\u0634\u0627\u0631 \u0628\u0627\u0644\u0627",weight:"\u06F4.\u06F4 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0648\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC \u0622\u0633\u06A9\u0648",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0627\u0641\u0632\u0627\u06CC\u0634 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062D\u062C\u0645\u06CC \u0645\u0648\u062A\u0648\u0631 \u062A\u0648\u0631\u0628\u0648\u0634\u0627\u0631\u0698\u060C \u06A9\u0627\u0647\u0634 \u062F\u0645\u0627\u06CC \u0647\u0648\u0627\u06CC \u0648\u0631\u0648\u062F\u06CC \u0648 \u0628\u0647\u0628\u0648\u062F \u062A\u0648\u0627\u0646 \u062E\u0631\u0648\u062C\u06CC \u0647\u0645\u0631\u0627\u0647 \u0628\u0627 \u06A9\u0627\u0647\u0634 \u0645\u0635\u0631\u0641 \u0633\u0648\u062E\u062A.",compatibilityList:["\u0627\u06CC\u0646\u062A\u0631 \u06A9\u0648\u0644\u0631 \u062C\u06A9 S5"],iconType:"intercooler",image:"./assets/products/armco/armco-41.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631/\u0627\u06CC\u0646\u062A\u0631-\u06A9\u0648\u0644\u0631-s5/"},{id:42,code:"ASC-IC-142",name:"\u0627\u06CC\u0646\u062A\u0631 \u06A9\u0648\u0644\u0631 C457 \u0648 O457",category:"inter-cooler",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:67e5,oldPrice:null,rating:4.7,reviewsCount:76,stockCount:23,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u062C\u0648\u0634\u06A9\u0627\u0631\u06CC\u200C\u0634\u062F\u0647 (Brazed) \u062A\u062D\u0645\u0644 \u0641\u0634\u0627\u0631 \u0628\u0627\u0644\u0627",weight:"\u06F4.\u06F4 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0627\u0641\u0632\u0627\u06CC\u0634 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062D\u062C\u0645\u06CC \u0645\u0648\u062A\u0648\u0631 \u062A\u0648\u0631\u0628\u0648\u0634\u0627\u0631\u0698\u060C \u06A9\u0627\u0647\u0634 \u062F\u0645\u0627\u06CC \u0647\u0648\u0627\u06CC \u0648\u0631\u0648\u062F\u06CC \u0648 \u0628\u0647\u0628\u0648\u062F \u062A\u0648\u0627\u0646 \u062E\u0631\u0648\u062C\u06CC \u0647\u0645\u0631\u0627\u0647 \u0628\u0627 \u06A9\u0627\u0647\u0634 \u0645\u0635\u0631\u0641 \u0633\u0648\u062E\u062A.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"intercooler",image:"./assets/products/armco/armco-42.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631/\u0627\u06CC\u0646\u062A\u0631-\u06A9\u0648\u0644\u0631-c457-\u0648-o457/"},{id:43,code:"ASC-HT-143",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0628\u062E\u0627\u0631\u06CC \u067E\u0631\u0627\u06CC\u062F",category:"heater",vehicle:"saipa",vehicleLabel:"\u067E\u0631\u0627\u06CC\u062F / \u062A\u06CC\u0628\u0627 / \u0631\u06CC\u0648",price:98e4,oldPrice:11e5,rating:4.8,reviewsCount:89,stockCount:30,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0644\u0648\u0644\u0647 \u0648 \u067E\u0631\u0647 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u0628\u0627\u0632\u062F\u0647 \u0627\u0646\u062A\u0642\u0627\u0644 \u062D\u0631\u0627\u0631\u062A \u0633\u0631\u06CC\u0639",weight:"\u06F0.\u06F9\u06F5 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u062A\u0639\u0648\u06CC\u0636 \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC \u0645\u0647\u0646\u062F\u0633\u06CC \u062C\u0647\u062A \u0646\u0635\u0628 \u0641\u0627\u0628\u0631\u06CC\u06A9\u060C \u06AF\u0631\u0645\u0627\u06CC\u0634 \u0633\u0631\u06CC\u0639 \u06A9\u0627\u0628\u06CC\u0646 \u0648 \u0645\u0642\u0627\u0648\u0645\u062A \u0628\u0627\u0644\u0627 \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0641\u0634\u0627\u0631 \u0648 \u062F\u0645\u0627\u06CC \u0628\u0627\u0644\u0627\u06CC \u0633\u06CC\u0633\u062A\u0645 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u0647.",compatibilityList:["\u067E\u0631\u0627\u06CC\u062F \u06F1\u06F3\u06F1 / \u06F1\u06F3\u06F2 / \u06F1\u06F1\u06F1","\u062A\u06CC\u0628\u0627 / \u0633\u0627\u06CC\u0646\u0627 / \u06A9\u0648\u06CC\u06CC\u06A9","\u06A9\u06CC\u0627 \u0631\u06CC\u0648"],iconType:"heater",image:"./assets/products/armco/armco-43.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0628\u062E\u0627\u0631\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0628\u062E\u0627\u0631\u06CC-\u067E\u0631\u0627\u06CC\u062F/"},{id:44,code:"ASC-HT-144",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0628\u062E\u0627\u0631\u06CC \u0627\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0646\u06CC\u0633\u0627\u0646 \u062F\u06CC\u0632\u0644",category:"heater",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:109e4,oldPrice:null,rating:4.9,reviewsCount:102,stockCount:37,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0644\u0648\u0644\u0647 \u0648 \u067E\u0631\u0647 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u0628\u0627\u0632\u062F\u0647 \u0627\u0646\u062A\u0642\u0627\u0644 \u062D\u0631\u0627\u0631\u062A \u0633\u0631\u06CC\u0639",weight:"\u06F0.\u06F9\u06F5 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u067E\u0631\u0641\u0631\u0648\u0634\u200C\u062A\u0631\u06CC\u0646",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u062A\u0639\u0648\u06CC\u0636 \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC \u0645\u0647\u0646\u062F\u0633\u06CC \u062C\u0647\u062A \u0646\u0635\u0628 \u0641\u0627\u0628\u0631\u06CC\u06A9\u060C \u06AF\u0631\u0645\u0627\u06CC\u0634 \u0633\u0631\u06CC\u0639 \u06A9\u0627\u0628\u06CC\u0646 \u0648 \u0645\u0642\u0627\u0648\u0645\u062A \u0628\u0627\u0644\u0627 \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0641\u0634\u0627\u0631 \u0648 \u062F\u0645\u0627\u06CC \u0628\u0627\u0644\u0627\u06CC \u0633\u06CC\u0633\u062A\u0645 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u0647.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"heater",image:"./assets/products/armco/armco-44.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0628\u062E\u0627\u0631\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0628\u062E\u0627\u0631\u06CC-\u0627\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC-\u0646\u06CC\u0633\u0627\u0646-\u062F\u06CC\u0632\u0644/"},{id:45,code:"ASC-HT-145",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0628\u062E\u0627\u0631\u06CC \u06F4\u06F0\u06F5 \u0644\u0648\u0644\u0647 \u062F\u0648\u062A\u06A9\u0647",category:"heater",vehicle:"pars-405",vehicleLabel:"\u067E\u0698\u0648 \u06F4\u06F0\u06F5 / \u067E\u0627\u0631\u0633 / \u0622\u0631\u062F\u06CC",price:12e5,oldPrice:null,rating:5,reviewsCount:20,stockCount:10,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0644\u0648\u0644\u0647 \u0648 \u067E\u0631\u0647 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u0628\u0627\u0632\u062F\u0647 \u0627\u0646\u062A\u0642\u0627\u0644 \u062D\u0631\u0627\u0631\u062A \u0633\u0631\u06CC\u0639",weight:"\u06F0.\u06F9\u06F5 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0648\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC \u0622\u0633\u06A9\u0648",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u062A\u0639\u0648\u06CC\u0636 \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC \u0645\u0647\u0646\u062F\u0633\u06CC \u062C\u0647\u062A \u0646\u0635\u0628 \u0641\u0627\u0628\u0631\u06CC\u06A9\u060C \u06AF\u0631\u0645\u0627\u06CC\u0634 \u0633\u0631\u06CC\u0639 \u06A9\u0627\u0628\u06CC\u0646 \u0648 \u0645\u0642\u0627\u0648\u0645\u062A \u0628\u0627\u0644\u0627 \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0641\u0634\u0627\u0631 \u0648 \u062F\u0645\u0627\u06CC \u0628\u0627\u0644\u0627\u06CC \u0633\u06CC\u0633\u062A\u0645 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u0647.",compatibilityList:["\u067E\u0698\u0648 \u06F4\u06F0\u06F5","\u067E\u0698\u0648 \u067E\u0627\u0631\u0633","\u0633\u0645\u0646\u062F LX / \u0622\u0631\u062F\u06CC"],iconType:"heater",image:"./assets/products/armco/armco-45.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0628\u062E\u0627\u0631\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0628\u062E\u0627\u0631\u06CC-405-\u0644\u0648\u0644\u0647-\u062F\u0648\u062A\u06A9\u0647/"},{id:46,code:"ASC-HT-146",name:"\u0628\u062E\u0627\u0631\u06CC \u0627\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u067E\u06CC\u06A9\u0627\u0646",category:"heater",vehicle:"paykan",vehicleLabel:"\u067E\u06CC\u06A9\u0627\u0646",price:131e4,oldPrice:147e4,rating:4.6,reviewsCount:33,stockCount:17,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0644\u0648\u0644\u0647 \u0648 \u067E\u0631\u0647 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u0628\u0627\u0632\u062F\u0647 \u0627\u0646\u062A\u0642\u0627\u0644 \u062D\u0631\u0627\u0631\u062A \u0633\u0631\u06CC\u0639",weight:"\u06F0.\u06F9\u06F5 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u062A\u0639\u0648\u06CC\u0636 \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC \u0645\u0647\u0646\u062F\u0633\u06CC \u062C\u0647\u062A \u0646\u0635\u0628 \u0641\u0627\u0628\u0631\u06CC\u06A9\u060C \u06AF\u0631\u0645\u0627\u06CC\u0634 \u0633\u0631\u06CC\u0639 \u06A9\u0627\u0628\u06CC\u0646 \u0648 \u0645\u0642\u0627\u0648\u0645\u062A \u0628\u0627\u0644\u0627 \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0641\u0634\u0627\u0631 \u0648 \u062F\u0645\u0627\u06CC \u0628\u0627\u0644\u0627\u06CC \u0633\u06CC\u0633\u062A\u0645 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u0647.",compatibilityList:["\u067E\u06CC\u06A9\u0627\u0646 \u0633\u0648\u0627\u0631\u06CC","\u067E\u06CC\u06A9\u0627\u0646 \u0648\u0627\u0646\u062A / \u0622\u0631\u062F\u06CC"],iconType:"heater",image:"./assets/products/armco/armco-46.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0628\u062E\u0627\u0631\u06CC/\u0628\u062E\u0627\u0631\u06CC-\u0627\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC-\u067E\u06CC\u06A9\u0627\u0646/"}],Un={fullName:"\u0627\u0645\u06CC\u0631\u062D\u0633\u06CC\u0646 \u0645\u062D\u0645\u062F\u06CC",memberId:"ASC-VIP-84920",phone:"\u06F0\u06F9\u06F1\u06F2\u06F3\u06F4\u06F5\u06F6\u06F7\u06F8\u06F9",city:"\u062A\u0647\u0631\u0627\u0646\u060C \u067E\u0648\u0646\u06A9",points:1450,tier:"\u0645\u0634\u062A\u0631\u06CC \u0648\u06CC\u0698\u0647 \u0622\u0633\u06A9\u0648"},Td=[{id:1,model:"\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u062A\u06CC\u067E \u06F5",year:"\u06F1\u06F4\u06F0\u06F0",engine:"TU5",plate:"\u06F6\u06F8 \u0628 \u06F5\u06F4\u06F2 - \u06F1\u06F1"},{id:2,model:"\u062F\u0646\u0627 \u067E\u0644\u0627\u0633 \u062A\u0648\u0631\u0628\u0648\u0634\u0627\u0631\u0698",year:"\u06F1\u06F4\u06F0\u06F1",engine:"EF7 TC",plate:"\u06F2\u06F4 \u0637 \u06F1\u06F9\u06F3 - \u06F1\u06F1"}],Qa=[{id:"ASC-94812",date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F4",items:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u06F2\u06F0\u06F6 \u062A\u0631\u0627\u0641\u06CC\u06A9\u06CC + \u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u06F2\u06F0\u06F6",total:682e4,status:"\u062A\u062D\u0648\u06CC\u0644 \u0634\u062F\u0647",statusColor:"emerald",trackingCode:"TRK-77219044"},{id:"ASC-94855",date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F8",items:"\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u062F\u0646\u0627 \u067E\u0644\u0627\u0633 \u0622\u0633\u06A9\u0648",total:46e5,status:"\u062F\u0631 \u062D\u0627\u0644 \u0627\u0631\u0633\u0627\u0644 (\u067E\u06CC\u06A9 \u0627\u06A9\u0633\u067E\u0631\u0633)",statusColor:"blue",trackingCode:"TRK-88401290"},{id:"ASC-94701",date:"\u06F1\u06F4\u06F0\u06F5/\u06F0\u06F9/\u06F1\u06F8",items:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0628\u062E\u0627\u0631\u06CC \u06F4\u06F0\u06F5 \u0644\u0648\u0644\u0647 \u062F\u0648\u062A\u06A9\u0647",total:12e5,status:"\u062A\u062D\u0648\u06CC\u0644 \u0634\u062F\u0647",statusColor:"emerald",trackingCode:"TRK-66102938"}],yl=[{code:"ASC-AL-117",part:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u06F2\u06F0\u06F6 \u062A\u0631\u0627\u0641\u06CC\u06A9\u06CC",expire:"\u06F1\u06F4\u06F0\u06F6/\u06F1\u06F0/\u06F0\u06F4",active:!0},{code:"ASC-IC-139",part:"\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u062F\u0646\u0627",expire:"\u06F1\u06F4\u06F0\u06F6/\u06F1\u06F0/\u06F0\u06F8",active:!0},{code:"ASC-HT-145",part:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0628\u062E\u0627\u0631\u06CC \u06F4\u06F0\u06F5 \u0644\u0648\u0644\u0647 \u062F\u0648\u062A\u06A9\u0647",expire:"\u06F1\u06F4\u06F0\u06F6/\u06F0\u06F9/\u06F1\u06F8",active:!0}],Ad={10:[{id:101,author:"\u0645\u062D\u0645\u062F\u0631\u0636\u0627 \u06A9\u0631\u06CC\u0645\u06CC",car:"\u062F\u0646\u0627 \u0628\u0646\u0632\u06CC\u0646\u06CC",rating:5,date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F2",text:"\u0646\u0635\u0628 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u062E\u06CC\u0644\u06CC \u0631\u0627\u062D\u062A \u0628\u0648\u062F \u0648 \u062F\u0642\u06CC\u0642\u0627\u064B \u0633\u0631 \u062C\u0627\u06CC \u0641\u0627\u0628\u0631\u06CC\u06A9 \u0646\u0634\u0633\u062A. \u062F\u0645\u0627\u06CC \u0645\u0648\u062A\u0648\u0631 \u062F\u0631 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u06A9\u0627\u0645\u0644\u0627\u064B \u067E\u0627\u06CC\u062F\u0627\u0631 \u0627\u0633\u062A.",verified:!0}],17:[{id:201,author:"\u0633\u0639\u06CC\u062F \u0646\u0627\u062F\u0631\u06CC",car:"\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u062A\u06CC\u067E \u06F5",rating:5,date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F5",text:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u06F2\u06F0\u06F6 \u062A\u0631\u0627\u0641\u06CC\u06A9\u06CC \u0622\u0633\u06A9\u0648 \u062A\u0648\u06CC \u06AF\u0631\u0645\u0627\u06CC \u062A\u0627\u0628\u0633\u062A\u0627\u0646 \u0639\u0627\u0644\u06CC \u062C\u0648\u0627\u0628 \u062F\u0627\u062F. \u0622\u0645\u067E\u0631 \u0622\u0628 \u0627\u0635\u0644\u0627\u064B \u0628\u0627\u0644\u0627 \u0646\u0645\u06CC\u200C\u0631\u0648\u062F.",verified:!0}],34:[{id:301,author:"\u062D\u0633\u06CC\u0646 \u0631\u0636\u0627\u06CC\u06CC",car:"\u067E\u0698\u0648 \u06F2\u06F0\u06F6",rating:5,date:"\u06F1\u06F4\u06F0\u06F5/\u06F0\u06F9/\u06F2\u06F9",text:"\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u0628\u0633\u06CC\u0627\u0631 \u0628\u0627\u06A9\u06CC\u0641\u06CC\u062A \u0648 \u06A9\u0627\u0645\u0644\u0627\u064B \u0622\u0628\u200C\u0628\u0646\u062F\u06CC\u200C\u0634\u062F\u0647 \u0628\u0648\u062F. \u0633\u0631\u0645\u0627\u06CC \u06A9\u0648\u0644\u0631 \u0628\u0647 \u0634\u06A9\u0644 \u0645\u062D\u0633\u0648\u0633\u06CC \u0628\u0647\u062A\u0631 \u0634\u062F.",verified:!0}],39:[{id:401,author:"\u067E\u0648\u06CC\u0627 \u0634\u0631\u06CC\u0641\u06CC",car:"\u062F\u0646\u0627 \u067E\u0644\u0627\u0633 \u062A\u0648\u0631\u0628\u0648",rating:5,date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F1",text:"\u062C\u0648\u0634\u06A9\u0627\u0631\u06CC \u0648 \u0636\u062E\u0627\u0645\u062A \u0644\u0648\u0644\u0647\u200C\u0647\u0627\u06CC \u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u062F\u0646\u0627 \u0622\u0633\u06A9\u0648 \u0639\u0627\u0644\u06CC \u0627\u0633\u062A \u0648 \u0647\u06CC\u0686 \u0646\u0634\u062A\u06CC \u0641\u0634\u0627\u0631 \u0646\u062F\u0627\u0631\u062F.",verified:!0}]},Cd=[{id:"all",name:"\u0647\u0645\u0647 \u0645\u0642\u0627\u0644\u0627\u062A"},{id:"buying-guide",name:"\u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u062E\u0631\u06CC\u062F"},{id:"service",name:"\u0633\u0631\u0648\u06CC\u0633 \u0648 \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC"},{id:"troubleshoot",name:"\u0639\u06CC\u0628\u200C\u06CC\u0627\u0628\u06CC \u0633\u06CC\u0633\u062A\u0645 \u062E\u0646\u06A9\u200C\u06A9\u0627\u0631\u06CC"}],oi=[{id:1,category:"buying-guide",categoryLabel:"\u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u062E\u0631\u06CC\u062F",title:"\u062A\u0641\u0627\u0648\u062A \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0648 \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC \u062F\u0631 \u062E\u0648\u062F\u0631\u0648\u0647\u0627 \u0686\u06CC\u0633\u062A\u061F",excerpt:"\u062F\u0631 \u0627\u06CC\u0646 \u0631\u0627\u0647\u0646\u0645\u0627 \u0645\u0632\u0627\u06CC\u0627\u060C \u062F\u0648\u0627\u0645\u060C \u0648\u0632\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u0627\u0646\u062A\u0642\u0627\u0644 \u062D\u0631\u0627\u0631\u062A \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631\u0647\u0627\u06CC \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC \u0648 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631\u0647\u0627\u06CC \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC \u0633\u0646\u06AF\u06CC\u0646 \u0631\u0627 \u0645\u0642\u0627\u06CC\u0633\u0647 \u0645\u06CC\u200C\u06A9\u0646\u06CC\u0645.",image:"./assets/products/armco/armco-18.jpg",author:{name:"\u0645\u0647\u0646\u062F\u0633 \u0631\u0636\u0627 \u0634\u0631\u06CC\u0641\u06CC",role:"\u06A9\u0627\u0631\u0634\u0646\u0627\u0633 \u0627\u0631\u0634\u062F \u0633\u06CC\u0633\u062A\u0645\u200C\u0647\u0627\u06CC \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u0647 \u0645\u0648\u062A\u0648\u0631",initials:"\u0631\u0634",bio:"\u0628\u06CC\u0634 \u0627\u0632 \u06F1\u06F2 \u0633\u0627\u0644 \u0633\u0627\u0628\u0642\u0647 \u0637\u0631\u0627\u062D\u06CC \u0648 \u062A\u0633\u062A \u062D\u0631\u0627\u0631\u062A\u06CC \u0645\u0628\u062F\u0644\u200C\u0647\u0627\u06CC \u062E\u0648\u062F\u0631\u0648\u06CC\u06CC \u062F\u0631 \u0635\u0646\u0639\u062A \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631\u0633\u0627\u0632\u06CC."},date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F8",readTime:"\u06F4 \u062F\u0642\u06CC\u0642\u0647",views:1840,rating:4.9,reviewsCount:2,tags:["\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC","\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC","\u0622\u0633\u06A9\u0648","\u0627\u0646\u062A\u0642\u0627\u0644 \u062D\u0631\u0627\u0631\u062A"],takeaways:["\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0648\u0632\u0646 \u06A9\u0645\u062A\u0631 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062D\u0631\u0627\u0631\u062A\u06CC \u0628\u0627\u0644\u0627\u062A\u0631\u06CC \u0628\u0631\u0627\u06CC \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u0633\u0648\u0627\u0631\u06CC \u0645\u062F\u0631\u0646 \u062F\u0627\u0631\u062F.","\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC \u062F\u0648\u0627\u0645 \u0645\u06A9\u0627\u0646\u06CC\u06A9\u06CC \u0628\u0633\u06CC\u0627\u0631 \u0628\u0627\u0644\u0627\u06CC\u06CC \u0628\u0631\u0627\u06CC \u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC \u062F\u0627\u0631\u062F.","\u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0636\u062F\u06CC\u062E \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F\u060C \u0639\u0645\u0631 \u0647\u0631 \u062F\u0648 \u0646\u0648\u0639 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0631\u0627 \u0686\u0646\u062F\u06CC\u0646 \u0628\u0631\u0627\u0628\u0631 \u0627\u0641\u0632\u0627\u06CC\u0634 \u0645\u06CC\u200C\u062F\u0647\u062F."],sections:[{heading:"\u06F1. \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC",body:"\u0627\u0645\u0631\u0648\u0632\u0647 \u062A\u0642\u0631\u06CC\u0628\u0627\u064B \u062A\u0645\u0627\u0645\u06CC \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u0633\u0648\u0627\u0631\u06CC \u0627\u0632 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631\u0647\u0627\u06CC \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0633\u0628\u06A9 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC \u0645\u0642\u0627\u0648\u0645 (PA66-GF30) \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F. \u0644\u0648\u0644\u0647\u200C\u0647\u0627\u06CC \u067E\u0647\u0646 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0648 \u067E\u0631\u0647\u200C\u0647\u0627\u06CC \u0644\u0648\u0648\u0631\u06CC\u060C \u06AF\u0631\u0645\u0627 \u0631\u0627 \u0628\u0627 \u0633\u0631\u0639\u062A \u0628\u0627\u0644\u0627 \u062F\u0641\u0639 \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F."},{heading:"\u06F2. \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",body:"\u0628\u0631\u0627\u06CC \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u0633\u0646\u06AF\u06CC\u0646\u060C \u062A\u0631\u0627\u06A9\u062A\u0648\u0631\u0647\u0627 \u0648 \u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0635\u0646\u0639\u062A\u06CC (\u0645\u0627\u0646\u0646\u062F \u0641\u0631\u06AF\u0648\u0633\u0646 \u0648 \u0631\u0648\u0645\u0627\u0646\u06CC \u06F6\u06F5\u06F0) \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631\u0647\u0627\u06CC \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC \u0622\u0633\u06A9\u0648 \u0628\u0647 \u062F\u0644\u06CC\u0644 \u062A\u062D\u0645\u0644 \u0644\u0631\u0632\u0634 \u0648 \u0627\u0633\u062A\u062D\u06A9\u0627\u0645 \u0628\u0627\u0644\u0627 \u0628\u0647\u062A\u0631\u06CC\u0646 \u0627\u0646\u062A\u062E\u0627\u0628 \u0647\u0633\u062A\u0646\u062F."}],tip:"\u067E\u06CC\u0634\u0646\u0647\u0627\u062F \u0641\u0646\u06CC: \u0628\u0631\u0627\u06CC \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC\u06CC \u06A9\u0647 \u062F\u0631 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u0633\u0646\u06AF\u06CC\u0646 \u06CC\u0627 \u0645\u0646\u0627\u0637\u0642 \u06AF\u0631\u0645\u0633\u06CC\u0631 \u062A\u0631\u062F\u062F \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F\u060C \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u062A\u0631\u0627\u0641\u06CC\u06A9\u06CC \u062F\u0648 \u0644\u0648\u0644 \u06CC\u0627 \u062F\u0648\u0644\u0627\u06CC\u0647 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0647\u062A\u0631\u06CC\u0646 \u0639\u0645\u0644\u06A9\u0631\u062F \u0631\u0627 \u062F\u0627\u0631\u062F."},{id:2,category:"service",categoryLabel:"\u0633\u0631\u0648\u06CC\u0633 \u0648 \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC",title:"\u0686\u06AF\u0648\u0646\u0647 \u0627\u0632 \u0631\u0633\u0648\u0628 \u06AF\u0631\u0641\u062A\u0646 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0648 \u0628\u062E\u0627\u0631\u06CC \u062C\u0644\u0648\u06AF\u06CC\u0631\u06CC \u06A9\u0646\u06CC\u0645\u061F",excerpt:"\u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0622\u0628 \u0644\u0648\u0644\u0647\u200C\u06A9\u0634\u06CC \u0628\u0647\u200C\u062C\u0627\u06CC \u0645\u0627\u06CC\u0639 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u0647 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F \u06CC\u06A9\u06CC \u0627\u0632 \u0627\u0635\u0644\u06CC\u200C\u062A\u0631\u06CC\u0646 \u062F\u0644\u0627\u06CC\u0644 \u06AF\u0631\u0641\u062A\u06AF\u06CC \u0644\u0648\u0644\u0647\u200C\u0647\u0627\u06CC \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0648 \u0636\u0639\u0641 \u0628\u062E\u0627\u0631\u06CC \u062E\u0648\u062F\u0631\u0648 \u0627\u0633\u062A.",image:"./assets/products/armco/armco-45.jpg",author:{name:"\u0645\u0647\u0646\u062F\u0633 \u0627\u0645\u06CC\u0631 \u06A9\u0631\u06CC\u0645\u06CC",role:"\u0645\u062A\u062E\u0635\u0635 \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u0633\u06CC\u0633\u062A\u0645\u200C\u0647\u0627\u06CC \u062A\u0647\u0648\u06CC\u0647 \u062E\u0648\u062F\u0631\u0648",initials:"\u0627\u06A9",bio:"\u0645\u062F\u0631\u0633 \u062F\u0648\u0631\u0647\u200C\u0647\u0627\u06CC \u0633\u0631\u0648\u06CC\u0633 \u0633\u06CC\u0633\u062A\u0645 \u062E\u0646\u06A9\u200C\u06A9\u0627\u0631\u06CC \u0648 \u062A\u0647\u0648\u06CC\u0647 \u0645\u0637\u0628\u0648\u0639 \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u062F\u0627\u062E\u0644\u06CC \u0648 \u0648\u0627\u0631\u062F\u0627\u062A\u06CC."},date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F4",readTime:"\u06F3 \u062F\u0642\u06CC\u0642\u0647",views:2150,rating:4.8,reviewsCount:1,tags:["\u0636\u062F\u06CC\u062E","\u0631\u0633\u0648\u0628\u200C\u0632\u062F\u0627\u06CC\u06CC","\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0628\u062E\u0627\u0631\u06CC","\u0646\u06AF\u0647\u062F\u0627\u0631\u06CC"],takeaways:["\u0647\u0645\u06CC\u0634\u0647 \u0627\u0632 \u062A\u0631\u06A9\u06CC\u0628 \u06F5\u06F0/\u06F5\u06F0 \u0636\u062F\u06CC\u062E \u0628\u0627\u06A9\u06CC\u0641\u06CC\u062A \u0648 \u0622\u0628 \u0645\u0642\u0637\u0631 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u06CC\u062F.","\u0645\u0627\u06CC\u0639 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u0647 \u0631\u0627 \u0647\u0631 \u06F2 \u0633\u0627\u0644 \u06CC\u0627 \u06F4\u06F0 \u0647\u0632\u0627\u0631 \u06A9\u06CC\u0644\u0648\u0645\u062A\u0631 \u0628\u0647\u200C\u0637\u0648\u0631 \u06A9\u0627\u0645\u0644 \u062A\u0639\u0648\u06CC\u0636 \u06A9\u0646\u06CC\u062F.","\u067E\u0631\u0647\u200C\u0647\u0627\u06CC \u0628\u06CC\u0631\u0648\u0646\u06CC \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0648 \u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u0631\u0627 \u0627\u0632 \u06AF\u0631\u062F\u0648\u063A\u0628\u0627\u0631 \u0648 \u062D\u0634\u0631\u0627\u062A \u062A\u0645\u06CC\u0632 \u0646\u06AF\u0647 \u062F\u0627\u0631\u06CC\u062F."],sections:[{heading:"\u0686\u0631\u0627 \u0622\u0628 \u0645\u0639\u0645\u0648\u0644\u06CC \u062F\u0634\u0645\u0646 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0627\u0633\u062A\u061F",body:"\u0627\u0645\u0644\u0627\u062D \u0645\u0648\u062C\u0648\u062F \u062F\u0631 \u0622\u0628 \u0634\u0647\u0631\u06CC \u062F\u0631 \u062F\u0645\u0627\u06CC \u0628\u0627\u0644\u0627 \u0631\u0633\u0648\u0628 \u06A9\u0631\u062F\u0647 \u0648 \u0645\u0633\u06CC\u0631 \u0628\u0627\u0631\u06CC\u06A9 \u0644\u0648\u0644\u0647\u200C\u0647\u0627\u06CC \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0648 \u0628\u062E\u0627\u0631\u06CC \u0631\u0627 \u0645\u0633\u062F\u0648\u062F \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F. \u0627\u06CC\u0646 \u0627\u0645\u0631 \u0628\u0627\u0639\u062B \u0628\u0627\u0644\u0627 \u0631\u0641\u062A\u0646 \u0622\u0645\u067E\u0631 \u0622\u0628 \u0648 \u0633\u0631\u062F \u0634\u062F\u0646 \u0628\u062E\u0627\u0631\u06CC \u062F\u0631 \u0632\u0645\u0633\u062A\u0627\u0646 \u0645\u06CC\u200C\u0634\u0648\u062F."}],tip:"\u0647\u0634\u062F\u0627\u0631 \u0645\u0647\u0645: \u067E\u0633 \u0627\u0632 \u0634\u0633\u062A\u200C\u0648\u0634\u0648\u06CC \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631\u060C \u062D\u062A\u0645\u0627\u064B \u0627\u0632 \u0647\u0648\u0627\u06AF\u06CC\u0631\u06CC \u06A9\u0627\u0645\u0644 \u0645\u062F\u0627\u0631 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u0647 \u0645\u0637\u0645\u0626\u0646 \u0634\u0648\u06CC\u062F."},{id:3,category:"troubleshoot",categoryLabel:"\u0639\u06CC\u0628\u200C\u06CC\u0627\u0628\u06CC \u0633\u06CC\u0633\u062A\u0645 \u062E\u0646\u06A9\u200C\u06A9\u0627\u0631\u06CC",title:"\u0646\u0642\u0634 \u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u0648 \u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u062F\u0631 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u06A9\u0648\u0644\u0631 \u062E\u0648\u062F\u0631\u0648 \u0686\u06CC\u0633\u062A\u061F",excerpt:"\u0622\u0634\u0646\u0627\u06CC\u06CC \u0628\u0627 \u0648\u0638\u06CC\u0641\u0647 \u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631\u060C \u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u0648 \u0646\u0634\u0627\u0646\u0647\u200C\u0647\u0627\u06CC \u06A9\u0627\u0647\u0634 \u0633\u0631\u0645\u0627\u06CC \u06A9\u0648\u0644\u0631 \u062F\u0631 \u0631\u0648\u0632\u0647\u0627\u06CC \u06AF\u0631\u0645 \u0633\u0627\u0644.",image:"./assets/products/armco/armco-34.jpg",author:{name:"\u0645\u0647\u0646\u062F\u0633 \u0645\u0631\u06CC\u0645 \u0646\u0627\u062F\u0631\u06CC",role:"\u06A9\u0627\u0631\u0634\u0646\u0627\u0633 \u062A\u0647\u0648\u06CC\u0647 \u0645\u0637\u0628\u0648\u0639 \u0648 \u0645\u0628\u062F\u0644\u200C\u0647\u0627\u06CC \u062D\u0631\u0627\u0631\u062A\u06CC",initials:"\u0645\u0646",bio:"\u067E\u0698\u0648\u0647\u0634\u06AF\u0631 \u0633\u06CC\u0633\u062A\u0645\u200C\u0647\u0627\u06CC \u062A\u0628\u0631\u06CC\u062F \u0648 \u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631\u0647\u0627\u06CC \u0645\u06CC\u06A9\u0631\u0648\u0686\u0646\u0644 \u062E\u0648\u062F\u0631\u0648\u06CC\u06CC."},date:"\u06F1\u06F4\u06F0\u06F5/\u06F0\u06F9/\u06F2\u06F9",readTime:"\u06F4 \u062F\u0642\u06CC\u0642\u0647",views:1520,rating:4.9,reviewsCount:1,tags:["\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631","\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631","\u06A9\u0648\u0644\u0631 \u062E\u0648\u062F\u0631\u0648","\u0622\u0633\u06A9\u0648"],takeaways:["\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u0648\u0638\u06CC\u0641\u0647 \u062E\u0646\u06A9 \u06A9\u0631\u062F\u0646 \u0648 \u0645\u06CC\u0639\u0627\u0646 \u06AF\u0627\u0632 \u0645\u0628\u0631\u062F \u062F\u0627\u063A \u0631\u0627 \u062F\u0631 \u062C\u0644\u0648\u06CC \u062E\u0648\u062F\u0631\u0648 \u0628\u0631 \u0639\u0647\u062F\u0647 \u062F\u0627\u0631\u062F.","\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u062F\u0627\u062E\u0644 \u06A9\u0627\u0628\u06CC\u0646 \u06AF\u0631\u0645\u0627 \u0648 \u0631\u0637\u0648\u0628\u062A \u0647\u0648\u0627 \u0631\u0627 \u062C\u0630\u0628 \u06A9\u0631\u062F\u0647 \u0648 \u0647\u0648\u0627\u06CC \u062E\u0646\u06A9 \u062A\u0648\u0644\u06CC\u062F \u0645\u06CC\u200C\u06A9\u0646\u062F.","\u06AF\u0631\u0641\u062A\u06AF\u06CC \u06CC\u0627 \u0646\u0634\u062A\u06CC \u062F\u0631 \u0647\u0631\u06A9\u062F\u0627\u0645 \u0628\u0627\u0639\u062B \u0627\u0641\u062A \u0634\u062F\u06CC\u062F \u0633\u0631\u0645\u0627\u06CC \u06A9\u0648\u0644\u0631 \u0648 \u0641\u0634\u0627\u0631 \u0628\u0647 \u06A9\u0645\u067E\u0631\u0633\u0648\u0631 \u0645\u06CC\u200C\u0634\u0648\u062F."],sections:[{heading:"\u062A\u0641\u0627\u0648\u062A \u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u0648 \u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631",body:"\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u062F\u0631\u0633\u062A \u062F\u0631 \u062C\u0644\u0648\u06CC \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0646\u0635\u0628 \u0645\u06CC\u200C\u0634\u0648\u062F \u062A\u0627 \u0647\u0648\u0627\u06CC \u0639\u0628\u0648\u0631\u06CC \u0648 \u0641\u0646 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u06AF\u0627\u0632 \u0645\u0628\u0631\u062F \u0631\u0627 \u062E\u0646\u06A9 \u06A9\u0646\u0646\u062F. \u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u0646\u06CC\u0632 \u062F\u0631 \u0645\u062D\u0641\u0638\u0647 \u062A\u0647\u0648\u06CC\u0647 \u062F\u0627\u062E\u0644 \u062F\u0627\u0634\u0628\u0648\u0631\u062F \u0642\u0631\u0627\u0631 \u062F\u0627\u0631\u062F \u0648 \u0647\u0648\u0627\u06CC \u062E\u0646\u06A9 \u0648 \u0628\u062F\u0648\u0646 \u0631\u0637\u0648\u0628\u062A \u0631\u0627 \u0628\u0647 \u06A9\u0627\u0628\u06CC\u0646 \u0645\u06CC\u200C\u0641\u0631\u0633\u062A\u062F."}],tip:"\u0646\u06A9\u062A\u0647 \u06A9\u0627\u0631\u0628\u0631\u062F\u06CC: \u062F\u0631 \u0627\u0628\u062A\u062F\u0627\u06CC \u0641\u0635\u0644 \u06AF\u0631\u0645\u0627\u060C \u067E\u0631\u0647\u200C\u0647\u0627\u06CC \u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u0631\u0627 \u0628\u0627 \u0641\u0634\u0627\u0631 \u0645\u0644\u0627\u06CC\u0645 \u0622\u0628 \u0628\u0634\u0648\u06CC\u06CC\u062F \u062A\u0627 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u06A9\u0648\u0644\u0631 \u062D\u0641\u0638 \u0634\u0648\u062F."},{id:4,category:"troubleshoot",categoryLabel:"\u0639\u06CC\u0628\u200C\u06CC\u0627\u0628\u06CC \u0633\u06CC\u0633\u062A\u0645 \u062E\u0646\u06A9\u200C\u06A9\u0627\u0631\u06CC",title:"\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u0686\u06AF\u0648\u0646\u0647 \u0628\u0627\u0639\u062B \u0627\u0641\u0632\u0627\u06CC\u0634 \u062A\u0648\u0627\u0646 \u0645\u0648\u062A\u0648\u0631 \u062A\u0648\u0631\u0628\u0648\u0634\u0627\u0631\u0698 \u0645\u06CC\u200C\u0634\u0648\u062F\u061F",excerpt:"\u0628\u0631\u0631\u0633\u06CC \u0639\u0645\u0644\u06A9\u0631\u062F \u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u062F\u0631 \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC\u06CC \u0645\u0627\u0646\u0646\u062F \u062F\u0646\u0627 \u067E\u0644\u0627\u0633 \u062A\u0648\u0631\u0628\u0648 \u0648 \u062C\u06A9 S5 \u0648 \u0639\u0644\u0627\u0626\u0645 \u0627\u0641\u062A \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u0622\u0646.",image:"./assets/products/armco/armco-39.jpg",author:{name:"\u0645\u0647\u0646\u062F\u0633 \u0631\u0636\u0627 \u0634\u0631\u06CC\u0641\u06CC",role:"\u06A9\u0627\u0631\u0634\u0646\u0627\u0633 \u0627\u0631\u0634\u062F \u0633\u06CC\u0633\u062A\u0645\u200C\u0647\u0627\u06CC \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u0647 \u0645\u0648\u062A\u0648\u0631",initials:"\u0631\u0634",bio:"\u0628\u06CC\u0634 \u0627\u0632 \u06F1\u06F2 \u0633\u0627\u0644 \u0633\u0627\u0628\u0642\u0647 \u0637\u0631\u0627\u062D\u06CC \u0648 \u062A\u0633\u062A \u062D\u0631\u0627\u0631\u062A\u06CC \u0645\u0628\u062F\u0644\u200C\u0647\u0627\u06CC \u062E\u0648\u062F\u0631\u0648\u06CC\u06CC \u062F\u0631 \u0635\u0646\u0639\u062A \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631\u0633\u0627\u0632\u06CC."},date:"\u06F1\u06F4\u06F0\u06F5/\u06F0\u06F9/\u06F2\u06F2",readTime:"\u06F3 \u062F\u0642\u06CC\u0642\u0647",views:980,rating:4.8,reviewsCount:1,tags:["\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631","\u062F\u0646\u0627 \u062A\u0648\u0631\u0628\u0648","\u062C\u06A9 S5","\u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u0645\u0648\u062A\u0648\u0631"],takeaways:["\u062E\u0646\u06A9\u200C\u062A\u0631 \u0634\u062F\u0646 \u0647\u0648\u0627\u06CC \u0648\u0631\u0648\u062F\u06CC \u0627\u0632 \u062A\u0648\u0631\u0628\u0648\u060C \u0686\u06AF\u0627\u0644\u06CC \u0627\u06A9\u0633\u06CC\u0698\u0646 \u0631\u0627 \u0627\u0641\u0632\u0627\u06CC\u0634 \u0645\u06CC\u200C\u062F\u0647\u062F.","\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u0633\u0627\u0644\u0645 \u0627\u0632 \u067E\u062F\u06CC\u062F\u0647 \u0646\u0627\u06A9 (\u0636\u0631\u0628\u0647 \u0645\u0648\u062A\u0648\u0631) \u0648 \u0627\u0641\u062A \u0634\u062A\u0627\u0628 \u062C\u0644\u0648\u06AF\u06CC\u0631\u06CC \u0645\u06CC\u200C\u06A9\u0646\u062F.","\u0646\u0634\u062A\u06CC \u0647\u0648\u0627 \u0627\u0632 \u0634\u06CC\u0644\u0646\u06AF\u200C\u0647\u0627 \u06CC\u0627 \u0647\u0633\u062A\u0647 \u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u0628\u0627\u0639\u062B \u062F\u0648\u062F \u0633\u06CC\u0627\u0647 \u0648 \u06A9\u0627\u0647\u0634 \u0642\u062F\u0631\u062A \u0645\u06CC\u200C\u0634\u0648\u062F."],sections:[{heading:"\u0686\u0631\u0627 \u06A9\u06CC\u0641\u06CC\u062A \u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u062D\u06CC\u0627\u062A\u06CC \u0627\u0633\u062A\u061F",body:"\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u062A\u062D\u062A \u0641\u0634\u0627\u0631 \u0645\u062F\u0627\u0648\u0645 \u0647\u0648\u0627\u06CC \u062A\u0648\u0631\u0628\u0648 \u0642\u0631\u0627\u0631 \u062F\u0627\u0631\u062F. \u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631\u0647\u0627\u06CC \u0622\u0633\u06A9\u0648 \u0628\u0627 \u0647\u0633\u062A\u0647 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u062A\u0645\u0627\u0645\u200C\u062C\u0648\u0634\u06A9\u0627\u0631\u06CC\u200C\u0634\u062F\u0647 \u0648 \u062A\u0633\u062A \u0646\u0634\u062A\u06CC \u062F\u0642\u06CC\u0642\u060C \u062D\u062F\u0627\u06A9\u062B\u0631 \u0627\u0641\u062A \u0641\u0634\u0627\u0631 \u067E\u0627\u06CC\u06CC\u0646 \u0648 \u0628\u06CC\u0634\u062A\u0631\u06CC\u0646 \u062A\u0628\u0627\u062F\u0644 \u062D\u0631\u0627\u0631\u062A\u06CC \u0631\u0627 \u0627\u0631\u0627\u0626\u0647 \u0645\u06CC\u200C\u062F\u0647\u0646\u062F."}],tip:"\u062A\u0648\u0635\u06CC\u0647: \u062F\u0631 \u0633\u0631\u0648\u06CC\u0633\u200C\u0647\u0627\u06CC \u062F\u0648\u0631\u0647\u200C\u0627\u06CC\u060C \u0633\u0644\u0627\u0645\u062A \u0628\u0633\u062A\u200C\u0647\u0627 \u0648 \u0644\u0648\u0644\u0647\u200C\u0647\u0627\u06CC \u0645\u062A\u0635\u0644 \u0628\u0647 \u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u0631\u0627 \u0627\u0632 \u0646\u0638\u0631 \u0686\u0631\u0628\u200C\u0634\u062F\u06AF\u06CC \u0648 \u0646\u0634\u062A\u06CC \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F."}],Rd={1:[{id:1001,author:"\u062D\u0633\u06CC\u0646 \u0631\u0636\u0627\u06CC\u06CC",rating:5,date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F9",text:"\u062A\u0641\u0627\u0648\u062A \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0648 \u0645\u0633\u06CC\u200C\u0628\u0631\u0646\u062C\u06CC \u062E\u06CC\u0644\u06CC \u0634\u0641\u0627\u0641 \u062A\u0648\u0636\u06CC\u062D \u062F\u0627\u062F\u0647 \u0634\u062F\u0647 \u0628\u0648\u062F."}],2:[{id:2001,author:"\u0633\u0639\u06CC\u062F \u0646\u0627\u062F\u0631\u06CC",rating:5,date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F6",text:"\u0645\u0637\u0644\u0628 \u0628\u0633\u06CC\u0627\u0631 \u0645\u0641\u06CC\u062F\u06CC \u062F\u0631\u0628\u0627\u0631\u0647 \u0636\u062F\u06CC\u062E \u0648 \u062C\u0644\u0648\u06AF\u06CC\u0631\u06CC \u0627\u0632 \u0631\u0633\u0648\u0628 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0628\u0648\u062F."}],3:[{id:3001,author:"\u0639\u0644\u06CC \u0645\u062D\u0645\u062F\u06CC",rating:5,date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F1",text:"\u062A\u0648\u0636\u06CC\u062D \u0639\u0645\u0644\u06A9\u0631\u062F \u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u0648 \u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u062E\u06CC\u0644\u06CC \u0633\u0627\u062F\u0647 \u0648 \u06A9\u0627\u0631\u0628\u0631\u062F\u06CC \u0628\u0648\u062F."}],4:[{id:4001,author:"\u06A9\u0627\u0645\u0631\u0627\u0646 \u06CC\u0648\u0633\u0641\u06CC",rating:5,date:"\u06F1\u06F4\u06F0\u06F5/\u06F0\u06F9/\u06F2\u06F5",text:"\u0628\u0631\u0627\u06CC \u062F\u0646\u0627 \u067E\u0644\u0627\u0633 \u062A\u0648\u0631\u0628\u0648 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062E\u06CC\u0644\u06CC \u062E\u0648\u0628\u06CC \u062F\u0627\u0634\u062A\u060C \u0645\u0645\u0646\u0648\u0646 \u0627\u0632 \u062A\u06CC\u0645 \u0622\u0633\u06A9\u0648."}]};function Ve(i){return new Intl.NumberFormat("fa-IR").format(i)}function Ks(i,e=[],t={}){let n=e.includes(i.id),s=t[i.id]||0,r=i.oldPrice?Math.round((i.oldPrice-i.price)/i.oldPrice*100):0;return`
    <article class="group relative bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between hover:border-isaco-green/70 hover:shadow-xl hover:shadow-isaco-blue/10 transition-all duration-300">
      <div>
        <!-- Top Badges -->
        <div class="flex items-center justify-between gap-2 mb-3">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-blue-50 text-isaco-blue border border-blue-100">
              ${i.badge}
            </span>
            ${r>0?`<span class="px-2 py-1 rounded-lg text-[11px] font-black bg-rose-50 text-rose-600 border border-rose-200">${Ve(r)}\u066A \u062A\u062E\u0641\u06CC\u0641</span>`:""}
          </div>
          <button
            data-wishlist-id="${i.id}"
            title="\u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u0647 \u0639\u0644\u0627\u0642\u0647\u200C\u0645\u0646\u062F\u06CC\u200C\u0647\u0627"
            class="w-8 h-8 rounded-lg border flex items-center justify-center transition cursor-pointer ${n?"bg-rose-50 border-rose-200 text-rose-500":"bg-slate-50 border-slate-200 text-slate-400 hover:text-rose-500 hover:border-rose-200"}"
          >
            <svg class="w-4 h-4" fill="${n?"currentColor":"none"}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
            </svg>
          </button>
        </div>

        <!-- Realistic Part Visual Stage -->
        <div
          data-open-product="${i.id}"
          class="relative h-40 rounded-2xl bg-white border border-slate-100 flex items-center justify-center mb-4 overflow-hidden cursor-pointer group-hover:border-blue-200 transition p-2"
        >
          <img
            src="${i.image}"
            alt="${i.name}"
            loading="lazy"
            class="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-300"
          />
          <span dir="ltr" class="absolute bottom-2 left-2 font-mono text-[10px] font-bold text-slate-600 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded-md border border-slate-200/80 shadow-xs">
            ${i.code}
          </span>
          <span class="absolute top-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50/95 border border-emerald-200 text-[10px] font-bold text-isaco-green">
            <span class="w-1.5 h-1.5 rounded-full bg-isaco-green"></span>
            \u0645\u0648\u062C\u0648\u062F (${Ve(i.stockCount||10)})
          </span>
        </div>

        <!-- Compatibility & Rating -->
        <div class="flex items-center justify-between gap-2 text-xs mb-1.5">
          <span class="text-isaco-green font-bold truncate">${i.vehicleLabel}</span>
          <span class="inline-flex items-center gap-1 text-amber-500 font-bold shrink-0">
            <span>\u2605</span>
            <span class="text-slate-700">${Ve(i.rating||4.8)}</span>
            <span class="text-slate-400 font-normal">(${Ve(i.reviewsCount||20)})</span>
          </span>
        </div>

        <h3
          data-open-product="${i.id}"
          class="font-bold text-slate-800 text-base leading-snug mb-2 line-clamp-2 min-h-[2.75rem] hover:text-isaco-blue cursor-pointer transition"
        >
          ${i.name}
        </h3>

        <p class="text-xs text-slate-500 leading-relaxed mb-3 line-clamp-2 min-h-[2.25rem]">
          ${i.specs}
        </p>

        <!-- Material & Shipping Meta -->
        <div class="flex flex-wrap gap-1.5 mb-4">
          ${i.material?`<span class="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium truncate max-w-[160px]">${i.material}</span>`:""}
          ${i.price>=3e6?'<span class="text-[10px] px-2 py-0.5 rounded-md bg-emerald-50 text-isaco-green border border-emerald-100 font-bold">\u0627\u0631\u0633\u0627\u0644 \u0631\u0627\u06CC\u06AF\u0627\u0646</span>':i.weight?`<span class="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium">\u0648\u0632\u0646: ${i.weight}</span>`:""}
        </div>
      </div>

      <!-- Price & Actions -->
      <div class="pt-4 border-t border-slate-100">
        <div class="flex items-end justify-between mb-3">
          <div>
            ${i.oldPrice?`<div class="text-xs text-slate-400 line-through tabular-nums">${Ve(i.oldPrice)} \u062A\u0648\u0645\u0627\u0646</div>`:'<div class="text-xs text-isaco-green font-medium">\u0642\u06CC\u0645\u062A \u0645\u0635\u0648\u0628 \u0634\u0631\u06A9\u062A\u06CC</div>'}
            <div class="text-lg font-black text-isaco-blue tabular-nums">
              ${Ve(i.price)} <span class="text-xs font-normal text-slate-500">\u062A\u0648\u0645\u0627\u0646</span>
            </div>
          </div>
          <button
            data-open-product="${i.id}"
            class="text-xs font-bold text-slate-500 hover:text-isaco-blue px-2.5 py-1.5 rounded-lg hover:bg-blue-50 transition cursor-pointer"
          >
            \u0645\u0634\u0627\u0647\u062F\u0647 \u0645\u062D\u0635\u0648\u0644
          </button>
        </div>

        <button
          data-add-cart="${i.id}"
          class="w-full py-2.5 px-4 rounded-xl ${s>0?"bg-isaco-green hover:bg-isaco-green-dark":"bg-isaco-blue hover:bg-isaco-green"} text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
          </svg>
          <span>${s>0?`\u062F\u0631 \u0633\u0628\u062F (${Ve(s)}) \u2022 \u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u06CC\u0634\u062A\u0631`:"\u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u0647 \u0633\u0628\u062F \u062E\u0631\u06CC\u062F"}</span>
        </button>
      </div>
    </article>
  `}function Pd(i,e,t){if(!i)return;let{selectedVehicle:n,selectedCategory:s,searchQuery:r,sortBy:a,onlyDiscounted:o,wishlistIds:l,cartMap:c={}}=e,h=Qt.filter(u=>{let d=n==="all"||u.vehicle===n,g=s==="all"||u.category===s,x=!o||!!u.oldPrice,y=r.trim().toLowerCase(),f=!y||u.name.toLowerCase().includes(y)||u.code.toLowerCase().includes(y)||u.vehicleLabel.toLowerCase().includes(y)||u.material&&u.material.toLowerCase().includes(y);return d&&g&&x&&f});a==="price-asc"?h=[...h].sort((u,d)=>u.price-d.price):a==="price-desc"?h=[...h].sort((u,d)=>d.price-u.price):a==="rating"&&(h=[...h].sort((u,d)=>(d.rating||0)-(u.rating||0))),i.innerHTML=`
    <!-- Shop Hero Banner -->
    <div class="rounded-3xl bg-gradient-to-l from-isaco-blue-dark via-isaco-blue to-isaco-green-dark text-white p-7 sm:p-10 mb-8 shadow-xl shadow-isaco-blue/15 relative overflow-hidden">
      <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div class="space-y-2 max-w-2xl">
          <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-bold">
            \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0622\u0646\u0644\u0627\u06CC\u0646 \u0642\u0637\u0639\u0627\u062A \u0634\u0631\u06A9\u062A\u06CC \u0622\u0633\u06A9\u0648
          </span>
          <h1 class="text-2xl sm:text-4xl font-black">\u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u062A\u062E\u0635\u0635\u06CC \u0642\u0637\u0639\u0627\u062A \u06CC\u062F\u06A9\u06CC</h1>
          <p class="text-blue-100 text-sm sm:text-base">
            \u0627\u0646\u062A\u062E\u0627\u0628 \u0647\u0648\u0634\u0645\u0646\u062F \u0628\u0631 \u0627\u0633\u0627\u0633 \u0645\u062F\u0644 \u062E\u0648\u062F\u0631\u0648\u060C \u0633\u06CC\u0633\u062A\u0645 \u0641\u0646\u06CC \u0648 \u06A9\u062F \u0642\u0637\u0639\u0647 \u2014 \u0628\u0627 \u062A\u0636\u0645\u06CC\u0646 \u0647\u0648\u0644\u0648\u06AF\u0631\u0627\u0645 \u0627\u0635\u0644\u06CC \u0648 \u0627\u0631\u0633\u0627\u0644 \u0645\u0633\u062A\u0642\u06CC\u0645 \u0627\u0632 \u0627\u0646\u0628\u0627\u0631 \u0645\u0631\u06A9\u0632\u06CC.
          </p>
        </div>
        <div class="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <input
            id="shop-search-input"
            type="text"
            value="${r}"
            placeholder="\u062C\u0633\u062A\u062C\u0648 \u062F\u0631 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 (\u0646\u0627\u0645 \u0642\u0637\u0639\u0647 \u06CC\u0627 \u06A9\u062F \u0641\u0646\u06CC)..."
            class="w-full sm:w-72 px-4 py-3 rounded-xl bg-white text-slate-900 text-sm focus:outline-none focus:ring-4 focus:ring-emerald-400/40"
          />
        </div>
      </div>
    </div>

    <!-- Vehicle Selector -->
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
      ${Ka.map(u=>`
        <button
          data-shop-vehicle="${u.id}"
          class="text-right px-4 py-3 rounded-xl border transition-all cursor-pointer flex flex-col gap-0.5 ${n===u.id?"bg-isaco-blue text-white border-isaco-blue shadow-md shadow-isaco-blue/20":"bg-white text-slate-700 border-slate-200 hover:border-isaco-green hover:bg-emerald-50/40"}"
        >
          <span class="font-bold text-sm">${u.name}</span>
          <span class="text-[11px] ${n===u.id?"text-blue-100":"text-slate-400"}">${u.subtitle}</span>
        </button>
      `).join("")}
    </div>

    <!-- Filter & Sort Toolbar -->
    <div class="bg-white rounded-2xl border border-slate-200 p-4 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div class="flex flex-wrap gap-2">
        ${ja.map(u=>`
          <button
            data-shop-category="${u.id}"
            class="px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${s===u.id?"bg-isaco-green text-white shadow-sm":"bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-isaco-blue"}"
          >
            ${u.name}
          </button>
        `).join("")}
      </div>

      <div class="flex flex-wrap items-center gap-3 shrink-0">
        <label class="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer select-none bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
          <input id="shop-discount-toggle" type="checkbox" ${o?"checked":""} class="accent-isaco-green w-4 h-4 cursor-pointer" />
          <span>\u0641\u0642\u0637 \u062A\u062E\u0641\u06CC\u0641\u200C\u062F\u0627\u0631\u0647\u0627</span>
        </label>

        <select id="shop-sort-select" class="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 focus:outline-none focus:border-isaco-blue cursor-pointer">
          <option value="default" ${a==="default"?"selected":""}>\u0645\u0631\u062A\u0628\u200C\u0633\u0627\u0632\u06CC: \u067E\u06CC\u0634\u200C\u0641\u0631\u0636</option>
          <option value="rating" ${a==="rating"?"selected":""}>\u0628\u06CC\u0634\u062A\u0631\u06CC\u0646 \u0627\u0645\u062A\u06CC\u0627\u0632</option>
          <option value="price-asc" ${a==="price-asc"?"selected":""}>\u0627\u0631\u0632\u0627\u0646\u200C\u062A\u0631\u06CC\u0646</option>
          <option value="price-desc" ${a==="price-desc"?"selected":""}>\u06AF\u0631\u0627\u0646\u200C\u062A\u0631\u06CC\u0646</option>
        </select>

        <span class="text-xs font-bold text-isaco-blue bg-blue-50 px-3 py-2 rounded-xl border border-blue-100">
          ${Ve(h.length)} \u0645\u062D\u0635\u0648\u0644
        </span>
      </div>
    </div>

    <!-- Products Grid -->
    ${h.length===0?`
      <div class="py-16 text-center bg-white rounded-3xl border border-dashed border-slate-300">
        <p class="text-slate-700 font-bold text-lg mb-2">\u0642\u0637\u0639\u0647\u200C\u0627\u06CC \u0628\u0627 \u0627\u06CC\u0646 \u0645\u0634\u062E\u0635\u0627\u062A \u06CC\u0627\u0641\u062A \u0646\u0634\u062F!</p>
        <p class="text-slate-400 text-sm mb-5">\u0641\u06CC\u0644\u062A\u0631 \u062E\u0648\u062F\u0631\u0648\u060C \u062F\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC \u06CC\u0627 \u0639\u0628\u0627\u0631\u062A \u062C\u0633\u062A\u062C\u0648 \u0631\u0627 \u062A\u063A\u06CC\u06CC\u0631 \u062F\u0647\u06CC\u062F.</p>
        <button id="shop-reset-btn" class="px-6 py-2.5 rounded-xl bg-isaco-blue text-white text-sm font-bold hover:bg-isaco-green transition cursor-pointer">
          \u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u0641\u06CC\u0644\u062A\u0631\u0647\u0627
        </button>
      </div>
    `:`
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        ${h.map(u=>Ks(u,l,c)).join("")}
      </div>
    `}
  `,i.querySelector("#shop-search-input")?.addEventListener("input",u=>{t.onSearch(u.target.value)}),i.querySelectorAll("[data-shop-vehicle]").forEach(u=>{u.addEventListener("click",()=>t.onVehicleChange(u.dataset.shopVehicle))}),i.querySelectorAll("[data-shop-category]").forEach(u=>{u.addEventListener("click",()=>t.onCategoryChange(u.dataset.shopCategory))}),i.querySelector("#shop-discount-toggle")?.addEventListener("change",u=>{t.onDiscountToggle(u.target.checked)}),i.querySelector("#shop-sort-select")?.addEventListener("change",u=>{t.onSortChange(u.target.value)}),i.querySelector("#shop-reset-btn")?.addEventListener("click",()=>{t.onReset()}),t.bindCardActions(i)}function Ld(i,e){i&&(i.innerHTML=`
    <!-- About Hero -->
    <div class="bg-tech-grid border-b border-slate-200 py-14 lg:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-7 space-y-5">
          <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-isaco-blue/20 text-isaco-blue text-xs font-extrabold shadow-xs">
            \u062F\u0631\u0628\u0627\u0631\u0647 \u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648
          </span>
          <h1 class="text-3xl sm:text-5xl font-black text-slate-900 leading-tight">
            \u067E\u06CC\u0634\u0631\u0648 \u062F\u0631 \u062A\u0627\u0645\u06CC\u0646 \u0648 \u062A\u0648\u0632\u06CC\u0639
            <span class="text-transparent bg-clip-text bg-gradient-to-l from-isaco-blue to-isaco-green">\u0642\u0637\u0639\u0627\u062A \u0627\u0635\u0644\u06CC \u0627\u06CC\u0631\u0627\u0646\u200C\u062E\u0648\u062F\u0631\u0648</span>
          </h1>
          <p class="text-slate-600 text-base sm:text-lg leading-relaxed">
            \u0622\u0633\u06A9\u0648 \u0627\u0633\u062A\u0648\u0631 \u0628\u0647 \u0639\u0646\u0648\u0627\u0646 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0631\u0633\u0645\u06CC \u0645\u062D\u0635\u0648\u0644\u0627\u062A \u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648\u060C \u0628\u0627 \u0647\u062F\u0641 \u062D\u0630\u0641 \u0648\u0627\u0633\u0637\u0647\u200C\u0647\u0627\u060C \u062A\u0636\u0645\u06CC\u0646 \u0627\u0635\u0627\u0644\u062A \u0641\u0646\u06CC \u0642\u0637\u0639\u0627\u062A \u0648 \u0627\u0631\u0627\u0626\u0647 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0634\u0641\u0627\u0641 \u0645\u0647\u0646\u062F\u0633\u06CC \u0628\u0647 \u0631\u0627\u0646\u0646\u062F\u06AF\u0627\u0646 \u0648 \u062A\u0639\u0645\u06CC\u0631\u06A9\u0627\u0631\u0627\u0646 \u062D\u0631\u0641\u0647\u200C\u0627\u06CC \u0633\u0631\u0627\u0633\u0631 \u06A9\u0634\u0648\u0631 \u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC \u0634\u062F\u0647 \u0627\u0633\u062A.
          </p>
          <div class="flex flex-wrap gap-3 pt-2">
            <button data-go-page="shop" class="px-6 py-3 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white font-bold text-sm transition cursor-pointer shadow-md">
              \u0645\u0634\u0627\u0647\u062F\u0647 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0642\u0637\u0639\u0627\u062A
            </button>
            <button data-go-page="panel" class="px-6 py-3 rounded-xl bg-white border-2 border-isaco-blue text-isaco-blue hover:bg-blue-50 font-bold text-sm transition cursor-pointer">
              \u0648\u0631\u0648\u062F \u0628\u0647 \u067E\u0646\u0644 \u0645\u0634\u062A\u0631\u06CC\u0627\u0646
            </button>
          </div>
        </div>

        <div class="lg:col-span-5 grid grid-cols-2 gap-4">
          <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div class="text-3xl font-black text-isaco-blue">\u06F1\u06F5,\u06F4\u06F0\u06F0+</div>
            <div class="text-xs font-bold text-slate-500 mt-1">\u06A9\u062F \u0641\u0646\u06CC \u0642\u0637\u0639\u0647 \u0634\u0631\u06A9\u062A\u06CC</div>
          </div>
          <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div class="text-3xl font-black text-isaco-green">\u06F7\u06F0\u06F0+</div>
            <div class="text-xs font-bold text-slate-500 mt-1">\u0646\u0645\u0627\u06CC\u0646\u062F\u06AF\u06CC \u0648 \u0634\u0628\u06A9\u0647 \u062A\u0648\u0632\u06CC\u0639</div>
          </div>
          <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div class="text-3xl font-black text-isaco-blue">\u06F9\u06F8.\u06F6\u066A</div>
            <div class="text-xs font-bold text-slate-500 mt-1">\u0631\u0636\u0627\u06CC\u062A \u0645\u0634\u062A\u0631\u06CC\u0627\u0646 \u062A\u0627\u06CC\u06CC\u062F\u0634\u062F\u0647</div>
          </div>
          <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div class="text-3xl font-black text-isaco-green">\u06F1\u06F8 \u0645\u0627\u0647</div>
            <div class="text-xs font-bold text-slate-500 mt-1">\u0633\u0642\u0641 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0642\u0637\u0639\u0627\u062A \u0627\u0635\u0644\u06CC</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Quality & Engineering Standards -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-12">
      <div class="text-center max-w-2xl mx-auto space-y-2">
        <span class="text-xs font-extrabold text-isaco-green">\u0686\u0631\u0627 \u0622\u0633\u06A9\u0648 \u0627\u0633\u062A\u0648\u0631\u061F</span>
        <h2 class="text-2xl sm:text-3xl font-black text-slate-900">\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F\u0647\u0627\u06CC \u06A9\u0646\u062A\u0631\u0644 \u06A9\u06CC\u0641\u06CC\u062A \u0648 \u062A\u0636\u0645\u06CC\u0646 \u0627\u0635\u0627\u0644\u062A</h2>
        <p class="text-sm text-slate-500">\u062A\u0645\u0627\u0645 \u0642\u0637\u0639\u0627\u062A \u067E\u06CC\u0634 \u0627\u0632 \u0648\u0631\u0648\u062F \u0628\u0647 \u0627\u0646\u0628\u0627\u0631 \u0645\u0631\u06A9\u0632\u06CC \u062A\u062D\u062A \u0622\u0632\u0645\u0648\u0646\u200C\u0647\u0627\u06CC \u0627\u0628\u0639\u0627\u062F\u06CC\u060C \u0645\u062A\u0627\u0644\u0648\u0631\u0698\u06CC \u0648 \u0647\u0648\u0644\u0648\u06AF\u0631\u0627\u0645 \u0627\u0645\u0646\u06CC\u062A\u06CC \u0642\u0631\u0627\u0631 \u0645\u06CC\u200C\u06AF\u06CC\u0631\u0646\u062F.</p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div class="bg-white p-6 rounded-2xl border border-slate-200 hover:border-isaco-green transition space-y-3">
          <div class="w-12 h-12 rounded-xl bg-blue-50 text-isaco-blue flex items-center justify-center font-black text-xl">\u06F0\u06F1</div>
          <h3 class="font-extrabold text-slate-900">\u0647\u0648\u0644\u0648\u06AF\u0631\u0627\u0645 \u0633\u0647\u200C\u0628\u0639\u062F\u06CC \u0627\u0635\u0627\u0644\u062A</h3>
          <p class="text-xs text-slate-500 leading-relaxed">\u062A\u0645\u0627\u0645\u06CC \u0628\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC\u200C\u0647\u0627 \u062F\u0627\u0631\u0627\u06CC \u0628\u0631\u0686\u0633\u0628 \u0647\u0648\u0644\u0648\u06AF\u0631\u0627\u0645 \u0627\u0645\u0646\u06CC\u062A\u06CC \u0648 \u06A9\u062F \u0641\u0646\u06CC \u0642\u0627\u0628\u0644 \u0627\u0633\u062A\u0639\u0644\u0627\u0645 \u062F\u0631 \u0633\u0627\u0645\u0627\u0646\u0647 \u0631\u0633\u0645\u06CC \u0647\u0633\u062A\u0646\u062F.</p>
        </div>
        <div class="bg-white p-6 rounded-2xl border border-slate-200 hover:border-isaco-green transition space-y-3">
          <div class="w-12 h-12 rounded-xl bg-emerald-50 text-isaco-green flex items-center justify-center font-black text-xl">\u06F0\u06F2</div>
          <h3 class="font-extrabold text-slate-900">\u062A\u0633\u062A \u0622\u0632\u0645\u0627\u06CC\u0634\u06AF\u0627\u0647\u06CC \u0648 CNC</h3>
          <p class="text-xs text-slate-500 leading-relaxed">\u062A\u0645\u0627\u0645 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631\u0647\u0627 \u0648 \u0645\u0628\u062F\u0644\u200C\u0647\u0627\u06CC \u062D\u0631\u0627\u0631\u062A\u06CC \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u0648 \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u0622\u0633\u06A9\u0648 \u062A\u0633\u062A \u0646\u0634\u062A\u06CC \u0645\u06CC\u200C\u0634\u0648\u0646\u062F.</p>
        </div>
        <div class="bg-white p-6 rounded-2xl border border-slate-200 hover:border-isaco-green transition space-y-3">
          <div class="w-12 h-12 rounded-xl bg-blue-50 text-isaco-blue flex items-center justify-center font-black text-xl">\u06F0\u06F3</div>
          <h3 class="font-extrabold text-slate-900">\u0627\u0631\u0633\u0627\u0644 \u0627\u06A9\u0633\u067E\u0631\u0633 \u0627\u0632 \u0627\u0646\u0628\u0627\u0631 \u0645\u0631\u06A9\u0632\u06CC</h3>
          <p class="text-xs text-slate-500 leading-relaxed">\u067E\u0631\u062F\u0627\u0632\u0634 \u0633\u0641\u0627\u0631\u0634\u200C\u0647\u0627 \u062F\u0631 \u06A9\u0645\u062A\u0631 \u0627\u0632 \u06F2 \u0633\u0627\u0639\u062A \u0627\u0646\u062C\u0627\u0645 \u0634\u062F\u0647 \u0648 \u0628\u0647 \u0633\u0631\u0627\u0633\u0631 \u06A9\u0634\u0648\u0631 \u0627\u0631\u0633\u0627\u0644 \u0645\u06CC\u200C\u06AF\u0631\u062F\u062F.</p>
        </div>
        <div class="bg-white p-6 rounded-2xl border border-slate-200 hover:border-isaco-green transition space-y-3">
          <div class="w-12 h-12 rounded-xl bg-emerald-50 text-isaco-green flex items-center justify-center font-black text-xl">\u06F0\u06F4</div>
          <h3 class="font-extrabold text-slate-900">\u0645\u0634\u0627\u0648\u0631\u0647 \u0641\u0646\u06CC \u0631\u0627\u06CC\u06AF\u0627\u0646</h3>
          <p class="text-xs text-slate-500 leading-relaxed">\u062A\u06CC\u0645 \u06A9\u0627\u0631\u0634\u0646\u0627\u0633\u0627\u0646 \u0645\u06A9\u0627\u0646\u06CC\u06A9 \u0645\u0627 \u067E\u06CC\u0634 \u0627\u0632 \u062E\u0631\u06CC\u062F\u060C \u0633\u0627\u0632\u06AF\u0627\u0631\u06CC \u062F\u0642\u06CC\u0642 \u0642\u0637\u0639\u0647 \u0628\u0627 \u0634\u0645\u0627\u0631\u0647 \u0634\u0627\u0633\u06CC \u062E\u0648\u062F\u0631\u0648\u06CC \u0634\u0645\u0627 \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F.</p>
        </div>
      </div>

      <!-- Contact & Warehouse Info -->
      <div class="rounded-3xl bg-slate-900 text-white p-8 sm:p-10 grid md:grid-cols-3 gap-8 items-center">
        <div class="md:col-span-2 space-y-3">
          <h3 class="text-xl sm:text-2xl font-black text-emerald-400">\u062F\u0641\u062A\u0631 \u0645\u0631\u06A9\u0632\u06CC \u0648 \u062E\u062F\u0645\u0627\u062A \u0645\u0634\u062A\u0631\u06CC\u0627\u0646 \u0622\u0633\u06A9\u0648</h3>
          <p class="text-sm text-slate-300 leading-relaxed">
            \u0622\u062F\u0631\u0633: \u062A\u0647\u0631\u0627\u0646\u060C \u067E\u0648\u0646\u06A9\u060C \u0628\u0632\u0631\u06AF\u0631\u0627\u0647 \u0627\u0634\u0631\u0641\u06CC \u0627\u0635\u0641\u0647\u0627\u0646\u06CC\u060C \u0646\u0628\u0634 \u063A\u0631\u0648\u06CC \u0634\u0631\u0642\u06CC\u060C \u0628\u0631\u062C \u0631\u0648\u0646\u06CC\u06A9\u0627 \u067E\u0627\u0644\u0627\u0633\u060C \u0628\u0644\u0648\u06A9 C\u060C \u0637\u0628\u0642\u0647 \u0627\u0648\u0644
          </p>
          <div class="flex flex-wrap gap-6 pt-2 text-sm">
            <div><span class="text-slate-400">\u062A\u0644\u0641\u0646 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC:</span> <span dir="ltr" class="font-bold text-white">\u06F0\u06F2\u06F1 - \u06F4\u06F8\u06F0\u06F0\u06F3</span></div>
            <div><span class="text-slate-400">\u0627\u06CC\u0645\u06CC\u0644 \u0633\u0627\u0632\u0645\u0627\u0646\u06CC:</span> <span dir="ltr" class="font-mono text-emerald-300">info@Armco-VEC.com</span></div>
          </div>
        </div>
        <div class="flex md:justify-end">
          <button data-go-page="shop" class="px-7 py-3.5 rounded-xl bg-isaco-green hover:bg-emerald-500 text-white font-bold text-sm transition cursor-pointer shadow-lg">
            \u062E\u0631\u06CC\u062F \u0622\u0646\u0644\u0627\u06CC\u0646 \u0642\u0637\u0639\u0627\u062A
          </button>
        </div>
      </div>
    </div>
  `,i.querySelectorAll("[data-go-page]").forEach(t=>{t.addEventListener("click",()=>e.onNavigate(t.dataset.goPage))}))}function Dd(i,e,t){if(!i)return;let{user:n,activeTab:s,garage:r,orders:a=Qa,wishlistIds:o,cartMap:l={}}=e;if(!n){i.innerHTML=`
      <div class="max-w-lg mx-auto bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 text-center shadow-sm space-y-4">
        <div class="w-16 h-16 mx-auto rounded-2xl bg-blue-50 text-isaco-blue flex items-center justify-center">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
          </svg>
        </div>
        <h2 class="text-2xl font-black text-slate-900">\u0648\u0631\u0648\u062F \u0628\u0647 \u067E\u0646\u0644 \u0645\u0634\u062A\u0631\u06CC\u0627\u0646</h2>
        <p class="text-sm text-slate-500 leading-relaxed">
          \u0628\u0631\u0627\u06CC \u0645\u0634\u0627\u0647\u062F\u0647 \u067E\u0631\u0648\u0641\u0627\u06CC\u0644 \u06A9\u0627\u0631\u0628\u0631\u06CC\u060C \u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0633\u0641\u0627\u0631\u0634\u200C\u0647\u0627\u060C \u0645\u062F\u06CC\u0631\u06CC\u062A \u06AF\u0627\u0631\u0627\u0698 \u062E\u0648\u062F\u0631\u0648 \u0648 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0642\u0637\u0639\u0627\u062A \u0627\u0628\u062A\u062F\u0627 \u0648\u0627\u0631\u062F \u062D\u0633\u0627\u0628 \u062E\u0648\u062F \u0634\u0648\u06CC\u062F \u06CC\u0627 \u062B\u0628\u062A\u200C\u0646\u0627\u0645 \u06A9\u0646\u06CC\u062F.
        </p>
        <button id="panel-open-auth-btn" class="px-7 py-3 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white font-bold text-sm transition cursor-pointer shadow-md">
          \u0648\u0631\u0648\u062F \u06CC\u0627 \u062B\u0628\u062A\u200C\u0646\u0627\u0645 \u062F\u0631 \u0622\u0633\u06A9\u0648 \u0627\u0633\u062A\u0648\u0631
        </button>
      </div>
    `,i.querySelector("#panel-open-auth-btn")?.addEventListener("click",()=>t.onOpenAuth());return}let c=n.fullName||Un.fullName,h=n.phone||Un.phone,u=Qt.filter(d=>o.includes(d.id));i.innerHTML=`
    <!-- Customer Header Card -->
    <div class="rounded-3xl bg-gradient-to-l from-isaco-blue-dark via-isaco-blue to-isaco-green-dark text-white p-6 sm:p-8 mb-8 shadow-xl">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center text-2xl font-black text-emerald-300 shrink-0">
            ${c.charAt(0)}
          </div>
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h1 class="text-xl sm:text-2xl font-black">${c}</h1>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-300/30">
                ${Un.tier}
              </span>
            </div>
            <div class="text-xs sm:text-sm text-blue-100 mt-1 flex flex-wrap gap-3">
              <span>\u06A9\u062F \u0639\u0636\u0648\u06CC\u062A: <strong dir="ltr" class="font-mono text-white">${Un.memberId}</strong></span>
              <span>\u2022</span>
              <span>${Un.city}</span>
              <span>\u2022</span>
              <span dir="ltr">${h}</span>
            </div>
            <button id="panel-logout-btn" class="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/10 hover:bg-rose-500/80 text-xs font-bold text-white transition cursor-pointer">
              \u062E\u0631\u0648\u062C \u0627\u0632 \u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC
            </button>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-3 text-center">
          <div class="px-4 py-3 rounded-2xl bg-white/10 backdrop-blur-xs">
            <div class="text-xl font-black text-emerald-300">${Ve(Un.points)}</div>
            <div class="text-[11px] text-blue-100">\u0627\u0645\u062A\u06CC\u0627\u0632 \u0628\u0627\u0634\u06AF\u0627\u0647</div>
          </div>
          <div class="px-4 py-3 rounded-2xl bg-white/10 backdrop-blur-xs">
            <div class="text-xl font-black text-white tabular-nums">${Ve(a.length)}</div>
            <div class="text-[11px] text-blue-100">\u0633\u0641\u0627\u0631\u0634 \u0641\u0639\u0627\u0644/\u0642\u0628\u0644\u06CC</div>
          </div>
          <div class="px-4 py-3 rounded-2xl bg-white/10 backdrop-blur-xs">
            <div class="text-xl font-black text-white">${Ve(r.length)}</div>
            <div class="text-[11px] text-blue-100">\u062E\u0648\u062F\u0631\u0648 \u062F\u0631 \u06AF\u0627\u0631\u0627\u0698</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Panel Navigation Tabs -->
    <div class="flex flex-wrap gap-2 mb-6 border-b border-slate-200 pb-4">
      <button data-panel-tab="orders" class="px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${s==="orders"?"bg-isaco-blue text-white shadow-sm":"bg-white text-slate-600 border border-slate-200 hover:border-isaco-blue"}">\u0633\u0641\u0627\u0631\u0634\u200C\u0647\u0627\u06CC \u0645\u0646 (${Ve(a.length)})</button>

      <button data-panel-tab="garage" class="px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${s==="garage"?"bg-isaco-blue text-white shadow-sm":"bg-white text-slate-600 border border-slate-200 hover:border-isaco-blue"}">\u06AF\u0627\u0631\u0627\u0698 \u0645\u0646 (${Ve(r.length)})</button>

      <button data-panel-tab="warranties" class="px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${s==="warranties"?"bg-isaco-blue text-white shadow-sm":"bg-white text-slate-600 border border-slate-200 hover:border-isaco-blue"}">\u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0648 \u0647\u0648\u0644\u0648\u06AF\u0631\u0627\u0645\u200C\u0647\u0627 (${Ve(yl.length)})</button>

      <button data-panel-tab="wishlist" class="px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${s==="wishlist"?"bg-isaco-blue text-white shadow-sm":"bg-white text-slate-600 border border-slate-200 hover:border-isaco-blue"}">\u0639\u0644\u0627\u0642\u0647\u200C\u0645\u0646\u062F\u06CC\u200C\u0647\u0627 (${Ve(u.length)})</button>
    </div>

    <!-- Tab Body -->
    <div id="panel-tab-body">
      ${s==="orders"?`
        <div class="space-y-4">
          ${a.map(d=>`
            <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-isaco-blue/40 transition">
              <div class="space-y-1.5">
                <div class="flex flex-wrap items-center gap-2">
                  <span dir="ltr" class="font-mono text-sm font-black text-isaco-blue">${d.id}</span>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${d.statusColor==="emerald"?"bg-emerald-50 text-isaco-green border border-emerald-200":"bg-blue-50 text-isaco-blue border border-blue-200"}">${d.status}</span>
                  <span class="text-xs text-slate-400">\u062A\u0627\u0631\u06CC\u062E: ${d.date}</span>
                </div>
                <div class="font-bold text-slate-800 text-sm sm:text-base">${d.items}</div>
                <div class="text-xs text-slate-500">\u06A9\u062F \u0631\u0647\u06AF\u06CC\u0631\u06CC \u067E\u0633\u062A\u06CC: <span dir="ltr" class="font-mono font-bold text-slate-700">${d.trackingCode}</span></div>
              </div>
              <div class="flex items-center justify-between md:flex-col md:items-end gap-2 shrink-0">
                <div class="text-lg font-black text-isaco-blue">${Ve(d.total)} \u062A\u0648\u0645\u0627\u0646</div>
                <button data-copy-track="${d.trackingCode}" class="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-isaco-blue hover:text-white text-xs font-bold text-slate-700 transition cursor-pointer">
                  \u06A9\u067E\u06CC \u06A9\u062F \u0631\u0647\u06AF\u06CC\u0631\u06CC
                </button>
              </div>
            </div>
          `).join("")}
        </div>
      `:s==="garage"?`
        <div class="grid md:grid-cols-2 gap-5 mb-6">
          ${r.map(d=>`
            <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <span class="text-xs font-bold text-isaco-green">\u062E\u0648\u062F\u0631\u0648\u06CC \u062B\u0628\u062A\u200C\u0634\u062F\u0647</span>
                  <h3 class="text-lg font-black text-slate-900 mt-0.5">${d.model}</h3>
                  <div class="text-xs text-slate-500 mt-1">\u0645\u062F\u0644 ${d.year} \u2022 \u0645\u0648\u062A\u0648\u0631 <span dir="ltr" class="font-mono font-bold">${d.engine}</span></div>
                </div>
                <div class="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-black text-slate-700">
                  \u067E\u0644\u0627\u06A9: ${d.plate}
                </div>
              </div>
              <div class="flex items-center gap-2 pt-3 border-t border-slate-100">
                <button data-garage-shop="${d.model}" class="flex-1 py-2 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white text-xs font-bold transition cursor-pointer">
                  \u0645\u0634\u0627\u0647\u062F\u0647 \u0642\u0637\u0639\u0627\u062A \u0633\u0627\u0632\u06AF\u0627\u0631 \u062F\u0631 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647
                </button>
              </div>
            </div>
          `).join("")}
        </div>

        <form id="add-garage-form" class="bg-white rounded-2xl border border-slate-200 p-5">
          <h3 class="font-extrabold text-slate-900 text-base mb-4">\u0627\u0641\u0632\u0648\u062F\u0646 \u062E\u0648\u062F\u0631\u0648\u06CC \u062C\u062F\u06CC\u062F \u0628\u0647 \u06AF\u0627\u0631\u0627\u0698 \u0645\u0646</h3>
          <div class="grid sm:grid-cols-4 gap-3">
            <select id="garage-model" class="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm">
              <option value="\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u062A\u06CC\u067E \u06F5">\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u062A\u06CC\u067E \u06F5</option>
              <option value="\u067E\u0698\u0648 \u06F2\u06F0\u06F7i \u0627\u062A\u0648\u0645\u0627\u062A\u06CC\u06A9">\u067E\u0698\u0648 \u06F2\u06F0\u06F7i \u0627\u062A\u0648\u0645\u0627\u062A\u06CC\u06A9</option>
              <option value="\u0633\u0645\u0646\u062F \u0633\u0648\u0631\u0646 EF7">\u0633\u0645\u0646\u062F \u0633\u0648\u0631\u0646 EF7</option>
              <option value="\u062F\u0646\u0627 \u067E\u0644\u0627\u0633 \u062A\u0648\u0631\u0628\u0648\u0634\u0627\u0631\u0698">\u062F\u0646\u0627 \u067E\u0644\u0627\u0633 \u062A\u0648\u0631\u0628\u0648\u0634\u0627\u0631\u0698</option>
              <option value="\u062A\u0627\u0631\u0627 \u0627\u062A\u0648\u0645\u0627\u062A\u06CC\u06A9 V2">\u062A\u0627\u0631\u0627 \u0627\u062A\u0648\u0645\u0627\u062A\u06CC\u06A9 V2</option>
              <option value="\u067E\u0698\u0648 \u067E\u0627\u0631\u0633 XU7P">\u067E\u0698\u0648 \u067E\u0627\u0631\u0633 XU7P</option>
            </select>
            <input id="garage-year" type="text" placeholder="\u0633\u0627\u0644 \u0633\u0627\u062E\u062A (\u0645\u062B\u0644\u0627\u064B \u06F1\u06F4\u06F0\u06F3)" class="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm" required />
            <input id="garage-plate" type="text" placeholder="\u0634\u0645\u0627\u0631\u0647 \u067E\u0644\u0627\u06A9 (\u0645\u062B\u0644\u0627\u064B \u06F1\u06F2 \u062C \u06F3\u06F4\u06F5 - \u06F1\u06F1)" class="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm" required />
            <button type="submit" class="px-4 py-2.5 rounded-xl bg-isaco-green hover:bg-isaco-green-dark text-white font-bold text-sm transition cursor-pointer">
              \u062B\u0628\u062A \u062E\u0648\u062F\u0631\u0648 \u062F\u0631 \u06AF\u0627\u0631\u0627\u0698
            </button>
          </div>
        </form>
      `:s==="warranties"?`
        <div class="grid md:grid-cols-3 gap-4">
          ${yl.map(d=>`
            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <div class="flex items-center justify-between">
                <span dir="ltr" class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-isaco-blue">${d.code}</span>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-isaco-green border border-emerald-200">\u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0641\u0639\u0627\u0644</span>
              </div>
              <h3 class="font-bold text-slate-900 text-sm">${d.part}</h3>
              <div class="text-xs text-slate-500 pt-2 border-t border-slate-100">
                \u0627\u0639\u062A\u0628\u0627\u0631 \u0636\u0645\u0627\u0646\u062A\u200C\u0646\u0627\u0645\u0647 \u062A\u0627: <strong class="text-slate-800">${d.expire}</strong>
              </div>
            </div>
          `).join("")}
        </div>
      `:`
        ${u.length===0?`<div class="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
                <p class="font-bold text-slate-700 mb-2">\u0644\u06CC\u0633\u062A \u0639\u0644\u0627\u0642\u0647\u200C\u0645\u0646\u062F\u06CC\u200C\u0647\u0627\u06CC \u0634\u0645\u0627 \u062E\u0627\u0644\u06CC \u0627\u0633\u062A</p>
                <p class="text-xs text-slate-400 mb-4">\u0631\u0648\u06CC \u0622\u06CC\u06A9\u0648\u0646 \u0642\u0644\u0628 \u0631\u0648\u06CC \u06A9\u0627\u0631\u062A \u0647\u0631 \u0645\u062D\u0635\u0648\u0644 \u06A9\u0644\u06CC\u06A9 \u06A9\u0646\u06CC\u062F \u062A\u0627 \u0627\u06CC\u0646\u062C\u0627 \u0630\u062E\u06CC\u0631\u0647 \u0634\u0648\u062F.</p>
                <button data-go-shop class="px-5 py-2.5 rounded-xl bg-isaco-blue text-white text-xs font-bold cursor-pointer">\u0631\u0641\u062A\u0646 \u0628\u0647 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647</button>
              </div>`:`<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                ${u.map(d=>Ks(d,o,l)).join("")}
              </div>`}
      `}
    </div>
  `,i.querySelectorAll("[data-panel-tab]").forEach(d=>{d.addEventListener("click",()=>t.onTabChange(d.dataset.panelTab))}),i.querySelectorAll("[data-copy-track]").forEach(d=>{d.addEventListener("click",()=>t.onCopyTracking(d.dataset.copyTrack))}),i.querySelectorAll("[data-garage-shop]").forEach(d=>{d.addEventListener("click",()=>t.onGarageShop(d.dataset.garageShop))}),i.querySelector("#add-garage-form")?.addEventListener("submit",d=>{d.preventDefault();let g=i.querySelector("#garage-model")?.value||"\u067E\u0698\u0648 \u06F2\u06F0\u06F7",x=i.querySelector("#garage-year")?.value.trim()||"\u06F1\u06F4\u06F0\u06F3",y=i.querySelector("#garage-plate")?.value.trim()||"\u06F1\u06F1 \u0627\u0644\u0641 \u06F1\u06F1\u06F0 - \u06F1\u06F1";t.onAddCar({model:g,year:x,plate:y})}),i.querySelector("[data-go-shop]")?.addEventListener("click",()=>t.onGoShop()),i.querySelector("#panel-logout-btn")?.addEventListener("click",()=>t.onLogout()),t.bindCardActions(i)}function Id(i){let e=Math.round(i);return Array.from({length:5},(t,n)=>`<span class="${n<e?"text-amber-400":"text-slate-300"}">\u2605</span>`).join("")}function Nd(i,e,t,n){if(!i||!e)return;let{wishlistIds:s,cartMap:r={},reviews:a,selectedRating:o,qty:l}=t,c=s.includes(e.id),h=e.oldPrice?Math.round((e.oldPrice-e.price)/e.oldPrice*100):0,u=(e.reviewsCount||0)+a.length,d=a.length>0?(((e.rating||4.8)*(e.reviewsCount||10)+a.reduce((f,m)=>f+m.rating,0))/((e.reviewsCount||10)+a.length)).toFixed(1):(e.rating||4.8).toFixed(1),g=Qt.filter(f=>f.id!==e.id&&(f.category===e.category||f.vehicle===e.vehicle)),x=Qt.filter(f=>f.id!==e.id&&!g.some(m=>m.id===f.id)),y=[...g,...x].slice(0,4);i.innerHTML=`
    <!-- Breadcrumb -->
    <nav class="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 mb-6">
      <button data-sp-nav="home" class="hover:text-isaco-blue font-semibold cursor-pointer">\u0635\u0641\u062D\u0647 \u0627\u0635\u0644\u06CC</button>
      <span>/</span>
      <button data-sp-nav="shop" class="hover:text-isaco-blue font-semibold cursor-pointer">\u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0642\u0637\u0639\u0627\u062A</button>
      <span>/</span>
      <span class="text-slate-800 font-bold truncate">${e.name}</span>
    </nav>

    <!-- Main Product Overview Card -->
    <div class="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm mb-8">
      <div class="grid lg:grid-cols-12 gap-8 items-start">
        <!-- Left/Top: Visual Stage -->
        <div class="lg:col-span-5">
          <div class="relative rounded-3xl bg-white border border-slate-200/80 p-6 flex items-center justify-center h-[320px] sm:h-[360px] overflow-hidden">
            <img
              src="${e.image}"
              alt="${e.name}"
              class="w-full h-full object-contain"
            />
            <span class="absolute top-4 right-4 px-3 py-1 rounded-xl text-xs font-bold bg-blue-50 text-isaco-blue border border-blue-100">
              ${e.badge}
            </span>
            ${h>0?`<span class="absolute top-4 left-4 px-3 py-1 rounded-xl text-xs font-black bg-rose-50 text-rose-600 border border-rose-200">${Ve(h)}\u066A \u062A\u062E\u0641\u06CC\u0641</span>`:""}
            <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs">
              <span dir="ltr" class="font-mono font-bold text-slate-600 bg-white/95 px-3 py-1 rounded-lg border border-slate-200 shadow-xs">
                ${e.code}
              </span>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 text-isaco-green border border-emerald-200 font-bold">
                <span class="w-2 h-2 rounded-full bg-isaco-green"></span>
                \u0645\u0648\u062C\u0648\u062F (${Ve(e.stockCount||10)} \u0639\u062F\u062F)
              </span>
            </div>
          </div>
        </div>

        <!-- Right/Bottom: Product Info & Purchase Box -->
        <div class="lg:col-span-7 space-y-5">
          <div>
            <div class="flex flex-wrap items-center gap-3 text-xs mb-2">
              <span class="text-isaco-green font-extrabold">${e.vehicleLabel}</span>
              <span class="text-slate-300">|</span>
              <span class="inline-flex items-center gap-1 font-bold text-slate-700">
                <span class="text-amber-400 text-sm">\u2605</span>
                <span>${Ve(d)}</span>
                <span class="text-slate-400 font-normal">(${Ve(u)} \u062F\u06CC\u062F\u06AF\u0627\u0647 \u0648 \u0627\u0645\u062A\u06CC\u0627\u0632)</span>
              </span>
              <span class="text-slate-300">|</span>
              <span class="text-slate-500">\u062A\u0627\u0645\u06CC\u0646\u200C\u06A9\u0646\u0646\u062F\u0647: <strong class="text-slate-700">${e.manufacturer||"\u0622\u0633\u06A9\u0648"}</strong></span>
            </div>

            <h1 class="text-2xl sm:text-3xl font-black text-slate-900 leading-snug">
              ${e.name}
            </h1>
          </div>

          <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
            ${e.specs}
          </p>

          <!-- Compatibility Tags -->
          ${e.compatibilityList?`<div>
                  <div class="text-xs font-bold text-slate-500 mb-2">\u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u0633\u0627\u0632\u06AF\u0627\u0631:</div>
                  <div class="flex flex-wrap gap-2">
                    ${e.compatibilityList.map(f=>`<span class="px-3 py-1.5 rounded-xl bg-blue-50/80 border border-blue-100 text-isaco-blue text-xs font-bold">${f}</span>`).join("")}
                  </div>
                </div>`:""}

          <!-- Warranty Banner -->
          <div class="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-center gap-3 text-xs sm:text-sm text-isaco-green-dark font-bold">
            <svg class="w-5 h-5 text-isaco-green shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
            </svg>
            <span>${e.warranty} \u2014 \u062A\u0636\u0645\u06CC\u0646 \u06F1\u06F0\u06F0\u066A \u0627\u0635\u0627\u0644\u062A \u0647\u0648\u0644\u0648\u06AF\u0631\u0627\u0645</span>
          </div>

          <!-- Price & Add to Cart Box -->
          <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              ${e.oldPrice?`<div class="text-xs text-slate-400 line-through mb-0.5">${Ve(e.oldPrice)} \u062A\u0648\u0645\u0627\u0646</div>`:'<div class="text-xs text-isaco-green font-bold mb-0.5">\u0642\u06CC\u0645\u062A \u0645\u0635\u0648\u0628 \u0634\u0631\u06A9\u062A\u06CC</div>'}
              <div class="text-2xl font-black text-isaco-blue">
                ${Ve(e.price*l)} <span class="text-xs font-normal text-slate-500">\u062A\u0648\u0645\u0627\u0646</span>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-3">
              <!-- Quantity -->
              <div class="flex items-center bg-white border border-slate-200 rounded-xl overflow-hidden">
                <button id="sp-qty-dec" class="w-9 h-10 font-bold text-slate-600 hover:bg-slate-100 cursor-pointer">-</button>
                <span class="px-3 text-sm font-black text-slate-900">${Ve(l)}</span>
                <button id="sp-qty-inc" class="w-9 h-10 font-bold text-slate-600 hover:bg-slate-100 cursor-pointer">+</button>
              </div>

              <button
                id="sp-add-cart"
                class="px-6 py-3 rounded-xl bg-isaco-green hover:bg-isaco-green-dark text-white font-bold text-sm transition cursor-pointer shadow-md flex items-center gap-2"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
                <span>\u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u0647 \u0633\u0628\u062F \u062E\u0631\u06CC\u062F</span>
              </button>

              <button
                id="sp-wishlist-btn"
                title="\u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u0647 \u0639\u0644\u0627\u0642\u0647\u200C\u0645\u0646\u062F\u06CC\u200C\u0647\u0627"
                class="w-11 h-11 rounded-xl border flex items-center justify-center transition cursor-pointer ${c?"bg-rose-50 border-rose-200 text-rose-500":"bg-white border-slate-200 text-slate-400 hover:text-rose-500"}"
              >
                <svg class="w-5 h-5" fill="${c?"currentColor":"none"}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Description & Technical Specs -->
    <div class="grid lg:grid-cols-12 gap-8 mb-10 items-start">
      <div class="lg:col-span-5 space-y-5">
        <div class="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 space-y-4">
          <h2 class="text-lg font-black text-slate-900 border-b border-slate-100 pb-3">\u062A\u0648\u0636\u06CC\u062D\u0627\u062A \u0648 \u0645\u0634\u062E\u0635\u0627\u062A \u0641\u0646\u06CC \u0642\u0637\u0639\u0647</h2>
          <p class="text-sm text-slate-600 leading-relaxed">
            ${e.specs} \u0627\u06CC\u0646 \u0642\u0637\u0639\u0647 \u0645\u0637\u0627\u0628\u0642 \u0646\u0642\u0634\u0647\u200C\u0647\u0627\u06CC \u0645\u0647\u0646\u062F\u0633\u06CC \u0627\u06CC\u0631\u0627\u0646\u200C\u062E\u0648\u062F\u0631\u0648 \u062A\u0648\u0644\u06CC\u062F \u0648 \u067E\u06CC\u0634 \u0627\u0632 \u0639\u0631\u0636\u0647 \u062F\u0631 \u0627\u0646\u0628\u0627\u0631 \u0645\u0631\u06A9\u0632\u06CC \u0622\u0633\u06A9\u0648 \u0627\u0632 \u0646\u0638\u0631 \u0627\u0628\u0639\u0627\u062F\u060C \u0645\u062A\u0627\u0644\u0648\u0631\u0698\u06CC \u0648 \u062F\u0648\u0627\u0645 \u062D\u0631\u0627\u0631\u062A\u06CC \u06A9\u0646\u062A\u0631\u0644 \u06A9\u06CC\u0641\u06CC\u062A \u0634\u062F\u0647 \u0627\u0633\u062A.
          </p>
          <div class="divide-y divide-slate-100 text-sm">
            <div class="py-2.5 flex justify-between">
              <span class="text-slate-400">\u06A9\u062F \u0641\u0646\u06CC \u0622\u0633\u06A9\u0648</span>
              <span dir="ltr" class="font-mono font-bold text-isaco-blue tabular-nums">${e.code}</span>
            </div>
            <div class="py-2.5 flex justify-between">
              <span class="text-slate-400">\u0633\u0627\u0632\u0646\u062F\u0647 / \u062A\u0627\u0645\u06CC\u0646\u200C\u06A9\u0646\u0646\u062F\u0647</span>
              <span class="font-bold text-slate-800">${e.manufacturer||"\u0622\u0633\u06A9\u0648"}</span>
            </div>
            <div class="py-2.5 flex justify-between">
              <span class="text-slate-400">\u062C\u0646\u0633 \u0648 \u0645\u062A\u0631\u06CC\u0627\u0644</span>
              <span class="font-bold text-slate-800">${e.material||"\u0622\u0644\u06CC\u0627\u0698 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F"}</span>
            </div>
            <div class="py-2.5 flex justify-between">
              <span class="text-slate-400">\u0648\u0632\u0646 \u062E\u0627\u0644\u0635</span>
              <span class="font-bold text-slate-800">${e.weight||"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F \u06A9\u0627\u0631\u062E\u0627\u0646\u0647"}</span>
            </div>
            <div class="py-2.5 flex justify-between">
              <span class="text-slate-400">\u0636\u0645\u0627\u0646\u062A\u200C\u0646\u0627\u0645\u0647</span>
              <span class="font-bold text-isaco-green">${e.warranty}</span>
            </div>
          </div>
        </div>

        <!-- Engineering & Installation Tips Box (eliminates desktop whitespace) -->
        <div class="rounded-3xl bg-gradient-to-br from-slate-900 to-isaco-blue-dark text-white p-6 space-y-3 shadow-md">
          <div class="flex items-center gap-2 text-emerald-300 text-xs font-bold">
            <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>\u0646\u06A9\u062A\u0647 \u0641\u0646\u06CC \u0648 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F \u0646\u0635\u0628</span>
          </div>
          <h3 class="font-extrabold text-base">\u062A\u0636\u0645\u06CC\u0646 \u0627\u0635\u0627\u0644\u062A \u0648 \u0645\u0634\u0627\u0648\u0631\u0647 \u0646\u0635\u0628 \u0631\u0627\u06CC\u06AF\u0627\u0646</h3>
          <p class="text-xs text-blue-100 leading-relaxed">
            \u067E\u06CC\u0634 \u0627\u0632 \u0628\u0627\u0632 \u06A9\u0631\u062F\u0646 \u067E\u0644\u0645\u067E \u0647\u0648\u0644\u0648\u06AF\u0631\u0627\u0645\u060C \u06A9\u062F \u0641\u0646\u06CC <span dir="ltr" class="font-mono font-bold text-emerald-300">${e.code}</span> \u0631\u0627 \u0628\u0627 \u062F\u0641\u062A\u0631\u0686\u0647 \u06CC\u0627 \u0634\u0645\u0627\u0631\u0647 \u0634\u0627\u0633\u06CC \u062E\u0648\u062F\u0631\u0648 \u062A\u0637\u0628\u06CC\u0642 \u062F\u0647\u06CC\u062F. \u0646\u0635\u0628 \u062F\u0631 \u0646\u0645\u0627\u06CC\u0646\u062F\u06AF\u06CC\u200C\u0647\u0627\u06CC \u0645\u062C\u0627\u0632 \u0634\u0627\u0645\u0644 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u06A9\u0627\u0645\u0644 \u062A\u0639\u0648\u06CC\u0636 \u0627\u0633\u062A.
          </p>
        </div>
      </div>

      <!-- Rating & Customer Comments -->
      <div class="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 class="text-lg font-black text-slate-900">\u0627\u0645\u062A\u06CC\u0627\u0632\u062F\u0647\u06CC \u0648 \u0646\u0638\u0631\u0627\u062A \u0645\u0634\u062A\u0631\u06CC\u0627\u0646</h2>
            <p class="text-xs text-slate-500 mt-0.5">\u062A\u062C\u0631\u0628\u0647 \u062E\u0631\u06CC\u062F \u0648 \u0646\u0635\u0628 \u062E\u0648\u062F \u0631\u0627 \u0628\u0627 \u0633\u0627\u06CC\u0631 \u0631\u0627\u0646\u0646\u062F\u06AF\u0627\u0646 \u0628\u0647 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0628\u06AF\u0630\u0627\u0631\u06CC\u062F.</p>
          </div>
          <div class="flex items-center gap-3 bg-amber-50 border border-amber-200 px-4 py-2 rounded-2xl">
            <div class="text-2xl font-black text-amber-500">${Ve(d)}</div>
            <div class="text-xs">
              <div class="text-amber-400 text-sm leading-none">${Id(Number(d))}</div>
              <div class="text-slate-500 mt-1">\u0627\u0632 ${Ve(u)} \u0631\u0627\u06CC</div>
            </div>
          </div>
        </div>

        <!-- Interactive Rating + Comment Form -->
        <form id="sp-review-form" class="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <span class="text-xs font-bold text-slate-700">\u0627\u0645\u062A\u06CC\u0627\u0632 \u0634\u0645\u0627 \u0628\u0647 \u0627\u06CC\u0646 \u0642\u0637\u0639\u0647:</span>
            <div id="sp-star-picker" class="flex items-center gap-1 text-2xl">
              ${[1,2,3,4,5].map(f=>`
                <button type="button" data-star-val="${f}" class="cursor-pointer transition hover:scale-110 ${f<=o?"text-amber-400":"text-slate-300"}">\u2605</button>
              `).join("")}
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-3">
            <input id="sp-review-author" type="text" placeholder="\u0646\u0627\u0645 \u0648 \u0646\u0627\u0645 \u062E\u0627\u0646\u0648\u0627\u062F\u06AF\u06CC \u0634\u0645\u0627" required class="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-isaco-blue" />
            <input id="sp-review-car" type="text" placeholder="\u0645\u062F\u0644 \u062E\u0648\u062F\u0631\u0648 (\u0645\u062B\u0644\u0627\u064B \u067E\u0698\u0648 \u06F2\u06F0\u06F7)" class="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-isaco-blue" />
          </div>
          <textarea id="sp-review-text" rows="2" placeholder="\u0646\u0638\u0631 \u062E\u0648\u062F \u0631\u0627 \u062F\u0631\u0628\u0627\u0631\u0647 \u06A9\u06CC\u0641\u06CC\u062A \u0648 \u0627\u0635\u0627\u0644\u062A \u0627\u06CC\u0646 \u0642\u0637\u0639\u0647 \u0628\u0646\u0648\u06CC\u0633\u06CC\u062F..." required class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-isaco-blue"></textarea>
          <div class="flex justify-end">
            <button type="submit" class="px-5 py-2.5 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white font-bold text-xs sm:text-sm transition cursor-pointer">
              \u062B\u0628\u062A \u0627\u0645\u062A\u06CC\u0627\u0632 \u0648 \u062F\u06CC\u062F\u06AF\u0627\u0647
            </button>
          </div>
        </form>

        <!-- Comments List -->
        <div class="space-y-3">
          ${a.length===0?'<div class="text-center py-6 text-xs text-slate-400">\u0647\u0646\u0648\u0632 \u062F\u06CC\u062F\u06AF\u0627\u0647\u06CC \u0628\u0631\u0627\u06CC \u0627\u06CC\u0646 \u0642\u0637\u0639\u0647 \u062B\u0628\u062A \u0646\u0634\u062F\u0647 \u0627\u0633\u062A. \u0627\u0648\u0644\u06CC\u0646 \u0646\u0641\u0631 \u0628\u0627\u0634\u06CC\u062F!</div>':a.map(f=>`
                <div class="p-4 rounded-2xl border border-slate-100 bg-slate-50/60 space-y-2">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                      <span class="font-bold text-slate-800 text-sm">${f.author}</span>
                      ${f.verified?'<span class="px-2 py-0.5 rounded-md bg-emerald-50 text-isaco-green border border-emerald-200 text-[10px] font-bold">\u062E\u0631\u06CC\u062F\u0627\u0631 \u062A\u0627\u06CC\u06CC\u062F\u0634\u062F\u0647</span>':""}
                      ${f.car?`<span class="text-[11px] text-slate-400">(${f.car})</span>`:""}
                    </div>
                    <div class="flex items-center gap-2 text-xs">
                      <span class="text-amber-400">${Id(f.rating)}</span>
                      <span class="text-slate-400">${f.date}</span>
                    </div>
                  </div>
                  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${f.text}</p>
                </div>
              `).join("")}
        </div>
      </div>
    </div>

    <!-- Related Products -->
    <div class="space-y-5">
      <div class="flex items-center justify-between">
        <div>
          <span class="text-xs font-extrabold text-isaco-green">\u067E\u06CC\u0634\u0646\u0647\u0627\u062F \u0633\u06CC\u0633\u062A\u0645 \u0647\u0648\u0634\u0645\u0646\u062F \u0622\u0633\u06A9\u0648</span>
          <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">\u0645\u062D\u0635\u0648\u0644\u0627\u062A \u0645\u0631\u062A\u0628\u0637</h2>
        </div>
        <button data-sp-nav="shop" class="text-xs sm:text-sm font-bold text-isaco-blue hover:text-isaco-green transition cursor-pointer">
          \u0645\u0634\u0627\u0647\u062F\u0647 \u0647\u0645\u0647 \u0642\u0637\u0639\u0627\u062A \u2190
        </button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        ${y.map(f=>Ks(f,s,r)).join("")}
      </div>
    </div>
  `,i.querySelectorAll("[data-sp-nav]").forEach(f=>{f.addEventListener("click",()=>n.onNavigate(f.dataset.spNav))}),i.querySelector("#sp-qty-inc")?.addEventListener("click",()=>n.onQtyChange(l+1)),i.querySelector("#sp-qty-dec")?.addEventListener("click",()=>{l>1&&n.onQtyChange(l-1)}),i.querySelector("#sp-add-cart")?.addEventListener("click",()=>n.onAddToCart(e.id,l)),i.querySelector("#sp-wishlist-btn")?.addEventListener("click",()=>n.onToggleWishlist(e.id)),i.querySelectorAll("[data-star-val]").forEach(f=>{f.addEventListener("click",()=>n.onRatingSelect(Number(f.dataset.starVal)))}),i.querySelector("#sp-review-form")?.addEventListener("submit",f=>{f.preventDefault();let m=i.querySelector("#sp-review-author")?.value.trim(),w=i.querySelector("#sp-review-car")?.value.trim(),R=i.querySelector("#sp-review-text")?.value.trim();!m||!R||n.onSubmitReview({author:m,car:w,text:R,rating:o})}),n.bindCardActions(i)}function Ud(i,e,t){if(!i)return;let{selectedCategory:n="all",reviewsMap:s={}}=e,r=n==="all"?oi:oi.filter(l=>l.category===n),a=oi[0],o=l=>{let c=s[l.id]||[];return c.length?(c.reduce((u,d)=>u+Number(d.rating||5),0)/c.length).toFixed(1):l.rating};i.innerHTML=`
    <!-- Blog Hero Header -->
    <div class="rounded-3xl bg-gradient-to-l from-isaco-blue-dark via-isaco-blue to-isaco-green-dark text-white p-7 sm:p-10 mb-8 shadow-xl relative overflow-hidden">
      <div class="absolute -left-16 -top-16 w-56 h-56 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none"></div>
      <div class="max-w-3xl relative z-10 space-y-3">
        <span class="inline-flex px-3 py-1 rounded-full bg-white/15 text-emerald-300 text-xs font-bold">\u0645\u062C\u0644\u0647 \u0641\u0646\u06CC \u0648 \u0622\u0645\u0648\u0632\u0634\u06CC \u0622\u0633\u06A9\u0648</span>
        <h1 class="text-2xl sm:text-4xl font-black leading-tight">\u0645\u0642\u0627\u0644\u0627\u062A \u062A\u062E\u0635\u0635\u06CC \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u062E\u0648\u062F\u0631\u0648 \u0648 \u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u062E\u0631\u06CC\u062F \u0642\u0637\u0639\u0647 \u0627\u0635\u0644</h1>
        <p class="text-sm sm:text-base text-blue-100 leading-relaxed">
          \u0645\u062C\u0645\u0648\u0639\u0647\u200C\u0627\u06CC \u0627\u0632 \u0622\u0645\u0648\u0632\u0634\u200C\u0647\u0627\u06CC \u0641\u0646\u06CC\u060C \u0639\u06CC\u0628\u200C\u06CC\u0627\u0628\u06CC \u0645\u0648\u062A\u0648\u0631\u060C \u0686\u06A9\u06CC\u062F\u0647 \u0633\u0631\u0648\u06CC\u0633\u200C\u0647\u0627\u06CC \u062F\u0648\u0631\u0647\u200C\u0627\u06CC \u0648 \u062A\u062C\u0631\u0628\u0647\u200C\u0647\u0627\u06CC \u062A\u0639\u0645\u06CC\u0631\u06A9\u0627\u0631\u0627\u0646 \u0645\u062C\u0627\u0632 \u0627\u06CC\u0631\u0627\u0646\u200C\u062E\u0648\u062F\u0631\u0648.
        </p>
      </div>
    </div>

    <!-- Category Filter Pills -->
    <div class="flex flex-wrap items-center gap-2 mb-8">
      ${Cd.map(l=>`
          <button
            data-blog-cat="${l.id}"
            class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${n===l.id?"bg-isaco-blue text-white border-isaco-blue shadow-sm":"bg-white text-slate-700 border-slate-200 hover:border-isaco-blue hover:text-isaco-blue"}"
          >
            ${l.name}
          </button>
        `).join("")}
    </div>

    <!-- Featured Article (shown on 'all') -->
    ${n==="all"&&a?`
      <article
        data-open-article="${a.id}"
        class="group rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl transition grid lg:grid-cols-12 mb-10 cursor-pointer"
      >
        <div class="lg:col-span-5 bg-slate-50 flex items-center justify-center p-6 border-b lg:border-b-0 lg:border-l border-slate-100">
          <img src="${a.image}" alt="${a.title}" class="w-full max-h-64 object-contain group-hover:scale-105 transition duration-300" />
        </div>
        <div class="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="px-2.5 py-1 rounded-lg bg-emerald-50 text-isaco-green font-bold">\u0645\u0642\u0627\u0644\u0647 \u0648\u06CC\u0698\u0647</span>
            <span class="px-2.5 py-1 rounded-lg bg-blue-50 text-isaco-blue font-bold">${a.categoryLabel}</span>
            <span class="text-slate-400">\u0632\u0645\u0627\u0646 \u0645\u0637\u0627\u0644\u0639\u0647: ${a.readTime}</span>
            <span class="text-amber-500 font-bold">\u2605 ${Ve(o(a))}</span>
          </div>
          <h2 class="text-xl sm:text-2xl font-black text-slate-900 group-hover:text-isaco-blue transition leading-snug">
            ${a.title}
          </h2>
          <p class="text-sm text-slate-600 leading-relaxed">${a.excerpt}</p>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div class="flex items-center gap-2.5">
              <div class="w-9 h-9 rounded-full bg-gradient-to-br from-isaco-blue to-isaco-green text-white text-xs font-black flex items-center justify-center">
                ${a.author.initials}
              </div>
              <div>
                <div class="text-xs font-extrabold text-slate-900">${a.author.name}</div>
                <div class="text-[11px] text-slate-400">${a.date} \u2022 ${Ve(a.views)} \u0628\u0627\u0632\u062F\u06CC\u062F</div>
              </div>
            </div>
            <span class="inline-flex items-center gap-1.5 text-sm font-extrabold text-isaco-green">
              <span>\u0645\u0637\u0627\u0644\u0639\u0647 \u06A9\u0627\u0645\u0644 \u0645\u0642\u0627\u0644\u0647</span>
              <span>\u2190</span>
            </span>
          </div>
        </div>
      </article>
      `:""}

    <!-- Articles Grid -->
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      ${r.map(l=>{let c=o(l),h=(s[l.id]||[]).length;return`
            <article
              data-open-article="${l.id}"
              class="group rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-lg transition flex flex-col cursor-pointer"
            >
              <div class="h-48 bg-slate-50 flex items-center justify-center p-4 border-b border-slate-100 relative">
                <img src="${l.image}" alt="${l.title}" loading="lazy" class="w-full h-full object-contain group-hover:scale-105 transition duration-300" />
                <span class="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-white/95 border border-slate-200 text-[11px] font-bold text-isaco-blue shadow-xs">
                  ${l.categoryLabel}
                </span>
              </div>
              <div class="p-5 flex-1 flex flex-col">
                <div class="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                  <span>\u0632\u0645\u0627\u0646 \u0645\u0637\u0627\u0644\u0639\u0647: ${l.readTime}</span>
                  <span class="text-amber-500 font-bold">\u2605 ${Ve(c)} <span class="text-slate-400 font-normal">(${Ve(h)})</span></span>
                </div>
                <h3 class="font-extrabold text-slate-900 group-hover:text-isaco-blue text-base leading-snug mb-2 transition">
                  ${l.title}
                </h3>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 flex-1">
                  ${l.excerpt}
                </p>
                <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <span class="w-7 h-7 rounded-full bg-isaco-blue/10 text-isaco-blue text-[11px] font-black flex items-center justify-center">
                      ${l.author.initials}
                    </span>
                    <span class="text-xs font-bold text-slate-700">${l.author.name}</span>
                  </div>
                  <span class="text-xs font-extrabold text-isaco-green">\u062E\u0648\u0627\u0646\u062F\u0646 \u2190</span>
                </div>
              </div>
            </article>
          `}).join("")}
    </div>
  `,i.querySelectorAll("[data-blog-cat]").forEach(l=>{l.addEventListener("click",()=>t.onCategoryChange(l.dataset.blogCat))}),i.querySelectorAll("[data-open-article]").forEach(l=>{l.addEventListener("click",()=>t.onOpenArticle(Number(l.dataset.openArticle)))})}function Fd(i,e,t,n){if(!i||!e)return;let{reviews:s=[],selectedRating:r=5,relatedArticles:a=[]}=t,o=s.length?(s.reduce((c,h)=>c+Number(h.rating||5),0)/s.length).toFixed(1):e.rating,l=[1,2,3,4,5].map(c=>`
        <button
          type="button"
          data-art-star="${c}"
          class="text-2xl leading-none transition hover:scale-110 cursor-pointer ${c<=r?"text-amber-400":"text-slate-300"}"
          aria-label="\u0627\u0645\u062A\u06CC\u0627\u0632 ${c}"
        >\u2605</button>
      `).join("");i.innerHTML=`
    <!-- Breadcrumb -->
    <nav class="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-6">
      <button data-art-nav="home" class="hover:text-isaco-blue transition cursor-pointer">\u0635\u0641\u062D\u0647 \u0627\u0635\u0644\u06CC</button>
      <span>/</span>
      <button data-art-nav="blog" class="hover:text-isaco-blue transition cursor-pointer">\u0645\u062C\u0644\u0647 \u0641\u0646\u06CC</button>
      <span>/</span>
      <span class="text-slate-800 font-bold truncate max-w-xs">${e.title}</span>
    </nav>

    <div class="grid lg:grid-cols-12 gap-8 items-start">
      <!-- Main Article Content -->
      <article class="lg:col-span-8 space-y-6">
        <div class="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-5">
          <!-- Meta Chips -->
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="px-3 py-1 rounded-lg bg-blue-50 text-isaco-blue font-bold">${e.categoryLabel}</span>
            <span class="px-3 py-1 rounded-lg bg-slate-100 text-slate-600 font-semibold">\u23F1 \u0632\u0645\u0627\u0646 \u0645\u0637\u0627\u0644\u0639\u0647: ${e.readTime}</span>
            <span class="px-3 py-1 rounded-lg bg-slate-100 text-slate-600 font-semibold">\u{1F4C5} ${e.date}</span>
            <span class="px-3 py-1 rounded-lg bg-amber-50 text-amber-600 font-bold">\u2605 ${Ve(o)} (${Ve(s.length)} \u0646\u0638\u0631)</span>
            <span class="px-3 py-1 rounded-lg bg-slate-100 text-slate-500">${Ve(e.views)} \u0628\u0627\u0632\u062F\u06CC\u062F</span>
          </div>

          <!-- Title -->
          <h1 class="text-2xl sm:text-3xl font-black text-slate-900 leading-snug">
            ${e.title}
          </h1>

          <!-- Hero Photo Stage -->
          <div class="h-64 sm:h-80 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center p-6">
            <img src="${e.image}" alt="${e.title}" class="w-full h-full object-contain" />
          </div>

          <!-- Abstract / Summary Box (\u0686\u06A9\u06CC\u062F\u0647 \u0645\u0642\u0627\u0644\u0647) -->
          <div class="rounded-2xl bg-gradient-to-l from-blue-50 to-emerald-50 border border-blue-100 p-5 space-y-3">
            <div class="flex items-center gap-2 text-sm font-black text-isaco-blue">
              <span class="w-2 h-2 rounded-full bg-isaco-green"></span>
              <span>\u0686\u06A9\u06CC\u062F\u0647 \u0645\u0642\u0627\u0644\u0647 \u0648 \u0646\u06A9\u0627\u062A \u06A9\u0644\u06CC\u062F\u06CC</span>
            </div>
            <p class="text-sm text-slate-700 leading-relaxed">${e.excerpt}</p>
            <ul class="space-y-2 pt-1">
              ${e.takeaways.map(c=>`
                    <li class="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <span class="text-isaco-green font-black mt-0.5">\u2713</span>
                      <span>${c}</span>
                    </li>
                  `).join("")}
            </ul>
          </div>

          <!-- Full Article Body -->
          <div class="space-y-6 pt-2">
            ${e.sections.map(c=>`
                  <section class="space-y-2">
                    <h2 class="text-lg sm:text-xl font-black text-slate-900">${c.heading}</h2>
                    <p class="text-sm sm:text-[15px] text-slate-700 leading-8">${c.body}</p>
                  </section>
                `).join("")}
          </div>

          <!-- Pro Tip Callout -->
          <div class="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs sm:text-sm text-amber-900 leading-relaxed font-medium">
            ${e.tip}
          </div>

          <!-- Tags -->
          <div class="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-100">
            <span class="text-xs font-bold text-slate-500">\u0628\u0631\u0686\u0633\u0628\u200C\u0647\u0627:</span>
            ${e.tags.map(c=>`<span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-semibold">#${c}</span>`).join("")}
          </div>
        </div>

        <!-- Author Bio Box -->
        <div class="rounded-3xl bg-white border border-slate-200/90 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-xs">
          <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-isaco-blue to-isaco-green text-white text-xl font-black flex items-center justify-center shrink-0">
            ${e.author.initials}
          </div>
          <div class="space-y-1">
            <div class="text-xs font-bold text-isaco-green">\u0646\u0648\u06CC\u0633\u0646\u062F\u0647 \u0645\u0642\u0627\u0644\u0647</div>
            <div class="text-lg font-black text-slate-900">${e.author.name}</div>
            <div class="text-xs font-semibold text-isaco-blue">${e.author.role}</div>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">${e.author.bio}</p>
          </div>
        </div>

        <!-- User Comments & Star Rating Section -->
        <div class="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 class="text-xl font-black text-slate-900">\u0646\u0638\u0631\u0627\u062A \u0648 \u0627\u0645\u062A\u06CC\u0627\u0632\u062F\u0647\u06CC \u06A9\u0627\u0631\u0628\u0631\u0627\u0646</h2>
              <p class="text-xs text-slate-500 mt-0.5">\u062A\u062C\u0631\u0628\u0647 \u06CC\u0627 \u0633\u0648\u0627\u0644 \u0641\u0646\u06CC \u062E\u0648\u062F \u0631\u0627 \u062F\u0631\u0628\u0627\u0631\u0647 \u0627\u06CC\u0646 \u0645\u0642\u0627\u0644\u0647 \u0628\u0646\u0648\u06CC\u0633\u06CC\u062F.</p>
            </div>
            <div class="px-4 py-2 rounded-2xl bg-amber-50 border border-amber-200 text-center">
              <div class="text-lg font-black text-amber-600">\u2605 ${Ve(o)} / \u06F5</div>
              <div class="text-[11px] text-amber-700 font-semibold">${Ve(s.length)} \u062F\u06CC\u062F\u06AF\u0627\u0647 \u062B\u0628\u062A\u200C\u0634\u062F\u0647</div>
            </div>
          </div>

          <!-- Add Comment Form -->
          <form id="art-review-form" class="rounded-2xl bg-slate-50 border border-slate-200/80 p-5 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs sm:text-sm font-extrabold text-slate-800">\u0627\u0645\u062A\u06CC\u0627\u0632 \u0634\u0645\u0627 \u0628\u0647 \u0627\u06CC\u0646 \u0645\u0642\u0627\u0644\u0647:</span>
              <div class="flex items-center gap-1">${l}</div>
            </div>
            <div class="grid sm:grid-cols-2 gap-3">
              <input
                id="art-review-author"
                type="text"
                required
                placeholder="\u0646\u0627\u0645 \u0648 \u0646\u0627\u0645 \u062E\u0627\u0646\u0648\u0627\u062F\u06AF\u06CC"
                class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-isaco-blue"
              />
              <input
                id="art-review-car"
                type="text"
                placeholder="\u0645\u062F\u0644 \u062E\u0648\u062F\u0631\u0648 (\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)"
                class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-isaco-blue"
              />
            </div>
            <textarea
              id="art-review-text"
              rows="3"
              required
              placeholder="\u062F\u06CC\u062F\u06AF\u0627\u0647 \u06CC\u0627 \u067E\u0631\u0633\u0634 \u0641\u0646\u06CC \u062E\u0648\u062F \u0631\u0627 \u0628\u0646\u0648\u06CC\u0633\u06CC\u062F..."
              class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-isaco-blue"
            ></textarea>
            <button type="submit" class="px-6 py-2.5 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white font-bold text-sm transition cursor-pointer shadow-sm">
              \u062B\u0628\u062A \u062F\u06CC\u062F\u06AF\u0627\u0647 \u0648 \u0627\u0645\u062A\u06CC\u0627\u0632
            </button>
          </form>

          <!-- Comments List -->
          <div class="space-y-3">
            ${s.length?s.map(c=>`
                        <div class="rounded-2xl border border-slate-200/80 p-4 space-y-2">
                          <div class="flex flex-wrap items-center justify-between gap-2">
                            <div class="flex items-center gap-2">
                              <span class="font-extrabold text-sm text-slate-900">${c.author}</span>
                              <span class="text-[11px] text-slate-400">${c.date}</span>
                            </div>
                            <span class="text-amber-400 text-sm tracking-tight">${"\u2605".repeat(c.rating)}${"\u2606".repeat(5-c.rating)}</span>
                          </div>
                          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${c.text}</p>
                        </div>
                      `).join(""):'<p class="text-sm text-slate-400 text-center py-4">\u0647\u0646\u0648\u0632 \u062F\u06CC\u062F\u06AF\u0627\u0647\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647 \u0627\u0633\u062A. \u0627\u0648\u0644\u06CC\u0646 \u0646\u0641\u0631 \u0628\u0627\u0634\u06CC\u062F!</p>'}
          </div>
        </div>
      </article>

      <!-- Sidebar: Quick Info & Related Articles -->
      <aside class="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
        <div class="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-3">
          <div class="text-sm font-black text-slate-900">\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0633\u0631\u06CC\u0639 \u0645\u0642\u0627\u0644\u0647</div>
          <div class="text-xs text-slate-600 flex items-center justify-between py-2 border-b border-slate-100">
            <span>\u0646\u0648\u06CC\u0633\u0646\u062F\u0647</span>
            <span class="font-bold text-slate-900">${e.author.name}</span>
          </div>
          <div class="text-xs text-slate-600 flex items-center justify-between py-2 border-b border-slate-100">
            <span>\u0632\u0645\u0627\u0646 \u0645\u0637\u0627\u0644\u0639\u0647</span>
            <span class="font-bold text-isaco-blue">${e.readTime}</span>
          </div>
          <div class="text-xs text-slate-600 flex items-center justify-between py-2 border-b border-slate-100">
            <span>\u0645\u06CC\u0627\u0646\u06AF\u06CC\u0646 \u0627\u0645\u062A\u06CC\u0627\u0632</span>
            <span class="font-bold text-amber-500">\u2605 ${Ve(o)}</span>
          </div>
          <div class="text-xs text-slate-600 flex items-center justify-between pt-2">
            <span>\u062F\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC</span>
            <span class="font-bold text-isaco-green">${e.categoryLabel}</span>
          </div>
          <button data-art-nav="blog" class="w-full mt-2 py-2.5 rounded-xl bg-slate-100 hover:bg-isaco-blue hover:text-white text-slate-700 text-xs font-bold transition cursor-pointer">
            \u0628\u0627\u0632\u06AF\u0634\u062A \u0628\u0647 \u0647\u0645\u0647 \u0645\u0642\u0627\u0644\u0627\u062A
          </button>
        </div>

        <div class="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-4">
          <div class="text-sm font-black text-slate-900">\u0645\u0642\u0627\u0644\u0627\u062A \u0645\u0631\u062A\u0628\u0637</div>
          <div class="space-y-3">
            ${a.map(c=>`
                  <button
                    data-open-article="${c.id}"
                    class="w-full flex items-center gap-3 p-2 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition text-right cursor-pointer"
                  >
                    <div class="w-16 h-16 rounded-xl bg-slate-50 border border-slate-100 p-1.5 shrink-0 flex items-center justify-center">
                      <img src="${c.image}" alt="${c.title}" class="w-full h-full object-contain" />
                    </div>
                    <div class="min-w-0">
                      <div class="text-xs font-extrabold text-slate-900 leading-snug line-clamp-2">${c.title}</div>
                      <div class="text-[11px] text-slate-400 mt-1">${c.readTime} \u2022 ${c.date}</div>
                    </div>
                  </button>
                `).join("")}
          </div>
        </div>
      </aside>
    </div>
  `,i.querySelectorAll("[data-art-nav]").forEach(c=>{c.addEventListener("click",()=>n.onNavigate(c.dataset.artNav))}),i.querySelectorAll("[data-open-article]").forEach(c=>{c.addEventListener("click",()=>n.onOpenArticle(Number(c.dataset.openArticle)))}),i.querySelectorAll("[data-art-star]").forEach(c=>{c.addEventListener("click",()=>n.onRatingSelect(Number(c.dataset.artStar)))}),i.querySelector("#art-review-form")?.addEventListener("submit",c=>{c.preventDefault();let h=i.querySelector("#art-review-author")?.value.trim(),u=i.querySelector("#art-review-text")?.value.trim();!h||!u||n.onSubmitReview({author:h,text:u,rating:r})})}document.addEventListener("DOMContentLoaded",()=>{let i=document.getElementById("isaco-3d-canvas"),e=document.getElementById("assembly-stage"),t=document.getElementById("assembly-progress-bar"),n=document.getElementById("assembly-progress-text"),s=document.getElementById("assembly-status-badge"),r=document.querySelectorAll(".stage-card"),a=document.getElementById("btn-explode"),o=document.getElementById("btn-assemble"),l=document.getElementById("toggle-photo-cards-btn"),c=null,h=!0,u=i?Ed({canvas:i,onProgressChange:I=>{let ne=Math.round(I*100);t&&(t.style.width=`${ne}%`),n&&(n.textContent=`${Ve(ne)}\u066A`),s&&(ne<25?(s.textContent="\u062D\u0627\u0644\u062A \u062F\u0645\u0648\u0646\u062A\u0627\u0698 (\u0646\u0645\u0627\u06CC \u0627\u0646\u0641\u062C\u0627\u0631\u06CC)",s.className="px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-200 border border-blue-400/30"):ne<85?(s.textContent="\u062F\u0631 \u062D\u0627\u0644 \u0645\u0648\u0646\u062A\u0627\u0698 \u0642\u0637\u0639\u0627\u062A...",s.className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-200 border border-amber-400/30"):(s.textContent="\u0645\u0648\u0646\u062A\u0627\u0698 \u06A9\u0627\u0645\u0644 \u0648 \u0622\u0645\u0627\u062F\u0647 \u06A9\u0627\u0631\u06A9\u0631\u062F",s.className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/25 text-emerald-200 border border-emerald-400/40")),r.forEach((Me,Ne)=>{let Ue=Ne*.25,at=(Ne+1)*.25+.05,St=I>=Ue&&(I<at||Ne===3&&I>=.75);Me.classList.toggle("is-active",St)})}}):null;function d(){if(!e||!u||c!==null)return;let I=e.getBoundingClientRect(),ne=e.offsetHeight-window.innerHeight;if(ne<=0)return;let Me=-I.top/ne,Ne=Math.max(0,Math.min(1,Me));u.setProgress(Ne)}window.addEventListener("scroll",()=>{c!==null&&(c=null),d()},{passive:!0}),r.forEach(I=>{let ne=I.dataset.part;I.addEventListener("mouseenter",()=>u?.setHighlight(ne)),I.addEventListener("mouseleave",()=>u?.setHighlight(null)),I.addEventListener("click",()=>{let Me=parseFloat(I.dataset.progress||"0");c=Me,u?.setProgress(Me),u?.setHighlight(ne)})}),a?.addEventListener("click",()=>{c=0,u?.setProgress(0)}),o?.addEventListener("click",()=>{c=1,u?.setProgress(1)}),l?.addEventListener("click",()=>{h=!h,u?.setShowPhotoCards(h),l.textContent=h?"\u0639\u06A9\u0633 \u0648\u0627\u0642\u0639\u06CC \u0642\u0637\u0639\u0627\u062A: \u0631\u0648\u0634\u0646":"\u0639\u06A9\u0633 \u0648\u0627\u0642\u0639\u06CC \u0642\u0637\u0639\u0627\u062A: \u062E\u0627\u0645\u0648\u0634",l.classList.toggle("bg-emerald-500/20",h),l.classList.toggle("border-emerald-400/40",h),l.classList.toggle("text-emerald-200",h),l.classList.toggle("bg-slate-900/75",!h),l.classList.toggle("border-white/15",!h),l.classList.toggle("text-slate-300",!h)}),d();function g(I,ne){try{let Me=localStorage.getItem(I);return Me?JSON.parse(Me):ne}catch{return ne}}function x(I,ne){try{localStorage.setItem(I,JSON.stringify(ne))}catch{}}let y="home",f="all",m="all",w="",R="default",E=!1,T=g("isaco_wishlist",[1,5]),b=g("isaco_cart",[]),p="orders",S=g("isaco_garage",[...Td]),U=g("isaco_orders",[...Qa]),C=1,F=1,z=5,L=g("isaco_reviews",{...Ad}),O="all",$=1,Y=5,V=g("isaco_article_reviews",{...Rd});function ee(){let I={};return b.forEach(ne=>{I[ne.id]=ne.qty}),I}let X=g("isaco_user",null),te=document.getElementById("header-auth-btn"),ve=document.getElementById("header-auth-label"),ye=document.getElementById("auth-modal"),$e=document.getElementById("close-auth-modal"),j=document.getElementById("auth-tab-login"),pe=document.getElementById("auth-tab-register"),Se=document.getElementById("login-form"),Re=document.getElementById("register-form");function fe(){!te||!ve||(X?(ve.textContent=X.fullName.split(" ")[0]||"\u067E\u0631\u0648\u0641\u0627\u06CC\u0644 \u0645\u0646",te.className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-xl bg-emerald-50 hover:bg-isaco-green text-isaco-green hover:text-white border border-emerald-200 font-bold text-xs sm:text-sm transition-colors cursor-pointer"):(ve.textContent="\u0648\u0631\u0648\u062F / \u062B\u0628\u062A\u200C\u0646\u0627\u0645",te.className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-isaco-green border border-slate-200 font-bold text-xs sm:text-sm transition-colors cursor-pointer"))}function Ie(I="login"){ye&&(Pe(I),ye.classList.remove("hidden"))}function ut(){ye?.classList.add("hidden")}function Pe(I){let ne=I==="login";Se?.classList.toggle("hidden",!ne),Re?.classList.toggle("hidden",ne),j&&pe&&(j.className=ne?"py-2 rounded-lg text-xs sm:text-sm font-bold bg-white text-isaco-blue shadow-xs cursor-pointer transition":"py-2 rounded-lg text-xs sm:text-sm font-bold text-slate-600 cursor-pointer transition",pe.className=ne?"py-2 rounded-lg text-xs sm:text-sm font-bold text-slate-600 cursor-pointer transition":"py-2 rounded-lg text-xs sm:text-sm font-bold bg-white text-isaco-green shadow-xs cursor-pointer transition")}te?.addEventListener("click",()=>{X?Xe("panel"):Ie("login")}),$e?.addEventListener("click",ut),ye?.addEventListener("click",I=>{I.target===ye&&ut()}),j?.addEventListener("click",()=>Pe("login")),pe?.addEventListener("click",()=>Pe("register")),Se?.addEventListener("submit",I=>{I.preventDefault();let ne=document.getElementById("login-phone")?.value.trim()||Un.phone;X={fullName:Un.fullName,phone:ne},x("isaco_user",X),fe(),ut(),Z(`\u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F\u060C ${X.fullName}!`),Xe("panel")}),Re?.addEventListener("submit",I=>{I.preventDefault();let ne=document.getElementById("reg-name")?.value.trim()||"\u06A9\u0627\u0631\u0628\u0631 \u0622\u0633\u06A9\u0648",Me=document.getElementById("reg-phone")?.value.trim()||"09120000000";X={fullName:ne,phone:Me},x("isaco_user",X),fe(),ut(),Z(`\u062B\u0628\u062A\u200C\u0646\u0627\u0645 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0627\u0646\u062C\u0627\u0645 \u0634\u062F! \u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F ${ne}`),Xe("panel")});let Ge={home:document.getElementById("page-home"),shop:document.getElementById("page-shop"),about:document.getElementById("page-about"),panel:document.getElementById("page-panel"),product:document.getElementById("page-product"),blog:document.getElementById("page-blog"),article:document.getElementById("page-article")};function ot(I){I&&(I.querySelectorAll("[data-add-cart]").forEach(ne=>{ne.addEventListener("click",()=>re(Number(ne.dataset.addCart)))}),I.querySelectorAll("[data-quick-view]").forEach(ne=>{ne.addEventListener("click",()=>ie(Number(ne.dataset.quickView)))}),I.querySelectorAll("[data-open-product]").forEach(ne=>{ne.addEventListener("click",()=>qe(Number(ne.dataset.openProduct)))}),I.querySelectorAll("[data-wishlist-id]").forEach(ne=>{ne.addEventListener("click",()=>it(Number(ne.dataset.wishlistId)))}))}function qe(I,ne=!0){Qt.find(Ne=>Ne.id===I)&&(C=I,F=1,z=5,Xe("product",!1),ne&&(window.location.hash=`product-${I}`))}function ft(){let I=Qt.find(Me=>Me.id===C)||Qt[0];if(!I)return;let ne=L[I.id]||[];Nd(Ge.product,I,{wishlistIds:T,cartMap:ee(),reviews:ne,selectedRating:z,qty:F},{onNavigate:Me=>Xe(Me),onQtyChange:Me=>{F=Me,ft()},onAddToCart:(Me,Ne)=>{for(let Ue=0;Ue<Ne;Ue++)re(Me,Ue===0)},onToggleWishlist:Me=>it(Me),onRatingSelect:Me=>{z=Me,ft()},onSubmitReview:({author:Me,car:Ne,text:Ue,rating:at})=>{let St=L[I.id]||[];L[I.id]=[{id:Date.now(),author:Me,car:Ne,rating:at,date:"\u0647\u0645\u200C\u0627\u06A9\u0646\u0648\u0646",text:Ue,verified:!0},...St],x("isaco_reviews",L),z=5,Z("\u0627\u0645\u062A\u06CC\u0627\u0632 \u0648 \u062F\u06CC\u062F\u06AF\u0627\u0647 \u0634\u0645\u0627 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u062B\u0628\u062A \u0634\u062F!"),ft()},bindCardActions:ot})}function it(I){T.includes(I)?(T=T.filter(ne=>ne!==I),Z("\u0642\u0637\u0639\u0647 \u0627\u0632 \u0644\u06CC\u0633\u062A \u0639\u0644\u0627\u0642\u0647\u200C\u0645\u0646\u062F\u06CC\u200C\u0647\u0627 \u062D\u0630\u0641 \u0634\u062F.")):(T=[...T,I],Z("\u0642\u0637\u0639\u0647 \u0628\u0647 \u0644\u06CC\u0633\u062A \u0639\u0644\u0627\u0642\u0647\u200C\u0645\u0646\u062F\u06CC\u200C\u0647\u0627 \u0627\u0636\u0627\u0641\u0647 \u0634\u062F.")),x("isaco_wishlist",T),M(),y==="shop"&&ht(),y==="panel"&&Nt(),y==="product"&&ft()}function ht(){Pd(Ge.shop,{selectedVehicle:f,selectedCategory:m,searchQuery:w,sortBy:R,onlyDiscounted:E,wishlistIds:T,cartMap:ee()},{onSearch:I=>{w=I,ht()},onVehicleChange:I=>{f=I,ht()},onCategoryChange:I=>{m=I,ht()},onDiscountToggle:I=>{E=I,ht()},onSortChange:I=>{R=I,ht()},onReset:()=>{f="all",m="all",w="",R="default",E=!1,ht()},bindCardActions:ot})}function st(){Ld(Ge.about,{onNavigate:I=>Xe(I)})}function Nt(){Dd(Ge.panel,{user:X,activeTab:p,garage:S,orders:U,wishlistIds:T,cartMap:ee()},{onOpenAuth:()=>Ie("login"),onLogout:()=>{X=null;try{localStorage.removeItem("isaco_user")}catch{}fe(),Z("\u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0627\u0632 \u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC \u062E\u0627\u0631\u062C \u0634\u062F\u06CC\u062F."),Xe("home")},onTabChange:I=>{p=I,Nt()},onCopyTracking:I=>{navigator.clipboard?.writeText(I).catch(()=>{}),Z(`\u06A9\u062F \u0631\u0647\u06AF\u06CC\u0631\u06CC ${I} \u06A9\u067E\u06CC \u0634\u062F.`)},onGarageShop:I=>{I.includes("\u06F2\u06F0\u06F6")||I.includes("\u06F2\u06F0\u06F7")?f="peugeot-206":I.includes("\u062F\u0646\u0627")?f="dena":I.includes("\u0633\u0645\u0646\u062F")||I.includes("\u0633\u0648\u0631\u0646")?f="samand-ef7":I.includes("\u062A\u0627\u0631\u0627")||I.includes("\u0631\u0627\u0646\u0627")?f="tara":f="pars",Xe("shop")},onAddCar:({model:I,year:ne,plate:Me})=>{let Ne=I.includes("EF7")||I.includes("\u062F\u0646\u0627")?"EF7":I.includes("\u062A\u0627\u0631\u0627")||I.includes("\u06F2\u06F0\u06F7")?"TU5P":"XU7";S.push({id:Date.now(),model:I,year:ne,engine:Ne,plate:Me}),x("isaco_garage",S),Z(`\u062E\u0648\u062F\u0631\u0648 \xAB${I}\xBB \u0628\u0647 \u06AF\u0627\u0631\u0627\u0698 \u0634\u0645\u0627 \u0627\u0636\u0627\u0641\u0647 \u0634\u062F.`),Nt()},onGoShop:()=>Xe("shop"),bindCardActions:ot})}function Xe(I,ne=!0){Ge[I]||(I="home"),y=I,Object.entries(Ge).forEach(([Me,Ne])=>{Ne&&Ne.classList.toggle("hidden",Me!==I)}),u?.setPaused(I!=="home"),document.querySelectorAll(".nav-link[data-nav-page]").forEach(Me=>{let Ne=Me.dataset.navPage===I;Me.classList.toggle("is-nav-active",Ne)}),I==="shop"&&ht(),I==="about"&&st(),I==="panel"&&Nt(),I==="product"&&ft(),I==="blog"&&Ut(),I==="article"&&At(),ne&&(window.location.hash=I),window.scrollTo({top:0,behavior:"instant"})}function pt(I,ne=!0){$=Number(I)||1,Y=5,Xe("article",!1),ne&&(window.location.hash=`article-${$}`)}function Ut(){Ud(Ge.blog,{selectedCategory:O,reviewsMap:V},{onCategoryChange:I=>{O=I,Ut()},onOpenArticle:I=>pt(I)})}function At(){let I=oi.find(Ne=>Ne.id===$)||oi[0];if(!I)return;let ne=V[I.id]||[],Me=oi.filter(Ne=>Ne.id!==I.id).slice(0,3);Fd(Ge.article,I,{reviews:ne,selectedRating:Y,relatedArticles:Me},{onNavigate:Ne=>Xe(Ne),onOpenArticle:Ne=>pt(Ne),onRatingSelect:Ne=>{Y=Ne,At()},onSubmitReview:({author:Ne,text:Ue,rating:at})=>{let St=V[I.id]||[],Yt={id:Date.now(),author:Ne,rating:at,date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F1\u06F0",text:Ue};V[I.id]=[Yt,...St],x("isaco_article_reviews",V),Y=5,Z("\u0627\u0645\u062A\u06CC\u0627\u0632 \u0648 \u062F\u06CC\u062F\u06AF\u0627\u0647 \u0634\u0645\u0627 \u062F\u0631\u0628\u0627\u0631\u0647 \u0645\u0642\u0627\u0644\u0647 \u062B\u0628\u062A \u0634\u062F!"),At()}})}document.querySelectorAll("[data-nav-page]").forEach(I=>{I.addEventListener("click",()=>Xe(I.dataset.navPage))}),document.querySelectorAll("[data-open-article]").forEach(I=>{I.addEventListener("click",()=>pt(Number(I.dataset.openArticle)))}),document.querySelector("[data-logo-home]")?.addEventListener("click",I=>{I.preventDefault(),Xe("home")}),document.querySelector("[data-go-verify]")?.addEventListener("click",I=>{I.preventDefault(),Xe("home"),setTimeout(()=>{document.getElementById("verify-section")?.scrollIntoView({behavior:"smooth"}),document.getElementById("verify-code-input")?.focus()},80)}),document.getElementById("home-view-all-shop")?.addEventListener("click",()=>{Xe("shop")}),document.addEventListener("keydown",I=>{I.key==="Escape"&&(ut(),ce?.classList.add("hidden"),W(!1))}),window.addEventListener("hashchange",()=>{let I=window.location.hash.replace("#","");if(I.startsWith("product-")){let ne=Number(I.replace("product-",""));ne&&qe(ne,!1);return}if(I.startsWith("article-")){let ne=Number(I.replace("article-",""));ne&&pt(ne,!1);return}["home","shop","about","panel","blog"].includes(I)&&I!==y&&Xe(I,!1)});let D=document.getElementById("vehicle-filter-list"),Ft=document.getElementById("category-filter-list"),nt=document.getElementById("products-grid"),Qe=document.getElementById("products-count"),oe=document.getElementById("global-search-input"),lt=document.getElementById("mobile-search-input");function Ce(){D&&(D.innerHTML=Ka.map(I=>`
      <button
        data-vehicle="${I.id}"
        class="vehicle-btn text-right px-4 py-3 rounded-xl border transition-all cursor-pointer flex flex-col gap-0.5 ${f===I.id?"bg-isaco-blue text-white border-isaco-blue shadow-md shadow-isaco-blue/20":"bg-white text-slate-700 border-slate-200 hover:border-isaco-green hover:bg-emerald-50/40"}"
      >
        <span class="font-bold text-sm">${I.name}</span>
        <span class="text-[11px] ${f===I.id?"text-blue-100":"text-slate-400"}">${I.subtitle}</span>
      </button>
    `).join(""),D.querySelectorAll(".vehicle-btn").forEach(I=>{I.addEventListener("click",()=>{f=I.dataset.vehicle,Ce(),M()})}))}function De(){Ft&&(Ft.innerHTML=ja.map(I=>`
      <button
        data-category="${I.id}"
        class="category-btn px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${m===I.id?"bg-isaco-green text-white shadow-sm shadow-isaco-green/30":"bg-white text-slate-600 border border-slate-200 hover:border-isaco-blue hover:text-isaco-blue"}"
      >
        ${I.name}
      </button>
    `).join(""),Ft.querySelectorAll(".category-btn").forEach(I=>{I.addEventListener("click",()=>{m=I.dataset.category,De(),M()})}))}function M(){if(!nt)return;let I=Qt.filter(Ne=>{let Ue=f==="all"||Ne.vehicle===f,at=m==="all"||Ne.category===m,St=w.trim().toLowerCase(),Yt=!St||Ne.name.toLowerCase().includes(St)||Ne.code.toLowerCase().includes(St)||Ne.vehicleLabel.toLowerCase().includes(St);return Ue&&at&&Yt}),ne=I.slice(0,4);if(Qe&&(Qe.textContent=`\u0646\u0645\u0627\u06CC\u0634 ${Ve(ne.length)} \u0627\u0632 ${Ve(I.length)} \u0642\u0637\u0639\u0647`),I.length===0){nt.innerHTML=`
        <div class="col-span-full py-14 text-center bg-white rounded-2xl border border-dashed border-slate-300">
          <p class="text-slate-600 font-bold text-lg mb-2">\u0642\u0637\u0639\u0647 \u0645\u0648\u0631\u062F \u0646\u0638\u0631 \u06CC\u0627\u0641\u062A \u0646\u0634\u062F!</p>
          <p class="text-slate-400 text-sm mb-4">\u0641\u06CC\u0644\u062A\u0631 \u062E\u0648\u062F\u0631\u0648 \u06CC\u0627 \u0639\u0628\u0627\u0631\u062A \u062C\u0633\u062A\u062C\u0648 \u0631\u0627 \u062A\u063A\u06CC\u06CC\u0631 \u062F\u0647\u06CC\u062F.</p>
          <button id="reset-filters-btn" class="px-5 py-2 rounded-xl bg-isaco-blue text-white text-sm font-semibold hover:bg-isaco-blue-dark transition cursor-pointer">
            \u0646\u0645\u0627\u06CC\u0634 \u0647\u0645\u0647 \u0642\u0637\u0639\u0627\u062A
          </button>
        </div>
      `,document.getElementById("reset-filters-btn")?.addEventListener("click",()=>{f="all",m="all",w="",oe&&(oe.value=""),Ce(),De(),M()});return}let Me=ee();nt.innerHTML=ne.map(Ne=>Ks(Ne,T,Me)).join(""),ot(nt)}document.querySelectorAll("[data-hero-vehicle]").forEach(I=>{I.addEventListener("click",()=>{f=I.dataset.heroVehicle,Ce(),M(),document.getElementById("catalog-section")?.scrollIntoView({behavior:"smooth"})})}),document.querySelectorAll("[data-quick-cat]").forEach(I=>{I.addEventListener("click",()=>{m=I.dataset.quickCat||"all",f="all",Ce(),De(),M(),document.getElementById("catalog-section")?.scrollIntoView({behavior:"smooth"})})});function v(I,ne){w=I,oe&&ne!==oe&&(oe.value=I),lt&&ne!==lt&&(lt.value=I),M(),y==="shop"&&ht()}function B(I){(I.key==="Enter"&&y!=="shop"&&y!=="home"||I.key==="Enter"&&y==="home"&&w.trim())&&Xe("shop")}oe?.addEventListener("input",I=>v(I.target.value,oe)),oe?.addEventListener("keydown",B),lt?.addEventListener("input",I=>v(I.target.value,lt)),lt?.addEventListener("keydown",B);let se=document.getElementById("cart-drawer"),Q=document.getElementById("cart-backdrop"),ae=document.getElementById("cart-items"),he=document.getElementById("cart-count-badge"),J=document.getElementById("cart-total"),N=document.getElementById("cart-shipping-msg"),K=document.getElementById("cart-shipping-bar"),ue=document.getElementById("cart-footer"),A=document.getElementById("checkout-btn");function W(I){!se||!Q||(I?(Q.classList.remove("hidden"),se.classList.remove("-translate-x-full")):(Q.classList.add("hidden"),se.classList.add("-translate-x-full")))}document.getElementById("open-cart-btn")?.addEventListener("click",()=>W(!0)),document.getElementById("close-cart-btn")?.addEventListener("click",()=>W(!1)),Q?.addEventListener("click",()=>W(!1));function Z(I){let ne=document.getElementById("toast-notification"),Me=document.getElementById("toast-text");!ne||!Me||(Me.textContent=I,ne.classList.remove("translate-y-20","opacity-0"),setTimeout(()=>{ne.classList.add("translate-y-20","opacity-0")},2800))}function re(I,ne=!0){let Me=Qt.find(Ue=>Ue.id===I);if(!Me)return;let Ne=b.find(Ue=>Ue.id===I);Ne?Ne.qty+=1:b.push({...Me,qty:1}),le(),M(),y==="shop"&&ht(),y==="product"&&ft(),ne&&Z(`\xAB${Me.name}\xBB \u0628\u0647 \u0633\u0628\u062F \u062E\u0631\u06CC\u062F \u0627\u0636\u0627\u0641\u0647 \u0634\u062F.`)}function le(){x("isaco_cart",b),ue?.classList.toggle("hidden",b.length===0);let I=b.reduce((Ue,at)=>Ue+at.qty,0),ne=b.reduce((Ue,at)=>Ue+at.price*at.qty,0);he&&(he.textContent=Ve(I)),J&&(J.textContent=`${Ve(ne)} \u062A\u0648\u0645\u0627\u0646`);let Me=3e6,Ne=Math.min(100,Math.round(ne/Me*100));if(K&&(K.style.width=`${Ne}%`),N)if(ne===0)N.textContent="\u0627\u0631\u0633\u0627\u0644 \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0628\u0631\u0627\u06CC \u062E\u0631\u06CC\u062F\u0647\u0627\u06CC \u0628\u0627\u0644\u0627\u06CC \u06F3 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u062A\u0648\u0645\u0627\u0646";else if(ne>=Me)N.textContent="\u062A\u0628\u0631\u06CC\u06A9! \u0627\u0631\u0633\u0627\u0644 \u0633\u0641\u0627\u0631\u0634 \u0634\u0645\u0627 \u06A9\u0627\u0645\u0644\u0627\u064B \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0627\u0633\u062A.";else{let Ue=Me-ne;N.textContent=`${Ve(Ue)} \u062A\u0648\u0645\u0627\u0646 \u062A\u0627 \u0627\u0631\u0633\u0627\u0644 \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0628\u0627\u0642\u06CC \u0645\u0627\u0646\u062F\u0647 \u0627\u0633\u062A.`}if(ae){if(b.length===0){ae.innerHTML=`
        <div class="py-16 text-center text-slate-400 space-y-3">
          <p class="font-bold text-slate-700 text-base">\u0633\u0628\u062F \u062E\u0631\u06CC\u062F \u0634\u0645\u0627 \u062E\u0627\u0644\u06CC \u0627\u0633\u062A</p>
          <p class="text-xs">\u0642\u0637\u0639\u0627\u062A \u0645\u0648\u0631\u062F \u0646\u06CC\u0627\u0632 \u062E\u0648\u062F \u0631\u0627 \u0627\u0632 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F.</p>
          <button id="empty-cart-shop-btn" class="px-5 py-2.5 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white text-xs font-bold transition cursor-pointer">
            \u0645\u0634\u0627\u0647\u062F\u0647 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0642\u0637\u0639\u0627\u062A
          </button>
        </div>
      `,document.getElementById("empty-cart-shop-btn")?.addEventListener("click",()=>{W(!1),Xe("shop")});return}ae.innerHTML=b.map(Ue=>`
      <div class="flex gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
        <div class="w-16 h-14 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 p-1 overflow-hidden">
          <img src="${Ue.image||Qt.find(at=>at.id===Ue.id)?.image||""}" alt="${Ue.name}" class="w-full h-full object-contain" />
        </div>
        <div class="flex-1 min-w-0">
          <div class="text-xs font-mono text-slate-400">${Ue.code}</div>
          <h4 class="text-sm font-bold text-slate-800 truncate">${Ue.name}</h4>
          <div class="text-xs font-bold text-isaco-blue mt-1">${Ve(Ue.price*Ue.qty)} \u062A\u0648\u0645\u0627\u0646</div>
          <div class="flex items-center gap-2 mt-2">
            <button data-qty-inc="${Ue.id}" class="w-6 h-6 rounded bg-white border border-slate-300 text-slate-700 font-bold text-xs hover:bg-isaco-green hover:text-white cursor-pointer">+</button>
            <span class="text-xs font-bold px-1">${Ve(Ue.qty)}</span>
            <button data-qty-dec="${Ue.id}" class="w-6 h-6 rounded bg-white border border-slate-300 text-slate-700 font-bold text-xs hover:bg-red-500 hover:text-white cursor-pointer">-</button>
            <button data-remove="${Ue.id}" class="mr-auto text-[11px] text-red-500 hover:underline cursor-pointer">\u062D\u0630\u0641</button>
          </div>
        </div>
      </div>
    `).join(""),ae.querySelectorAll("[data-qty-inc]").forEach(Ue=>{Ue.addEventListener("click",()=>{let at=b.find(St=>St.id===Number(Ue.dataset.qtyInc));at&&(at.qty+=1),le(),M(),y==="shop"&&ht()})}),ae.querySelectorAll("[data-qty-dec]").forEach(Ue=>{Ue.addEventListener("click",()=>{let at=Number(Ue.dataset.qtyDec),St=b.find(Yt=>Yt.id===at);St&&(St.qty-=1,St.qty<=0&&(b=b.filter(Yt=>Yt.id!==at))),le(),M(),y==="shop"&&ht()})}),ae.querySelectorAll("[data-remove]").forEach(Ue=>{Ue.addEventListener("click",()=>{let at=Number(Ue.dataset.remove);b=b.filter(St=>St.id!==at),le(),M(),y==="shop"&&ht()})})}}A?.addEventListener("click",()=>{if(b.length===0){Z("\u0627\u0628\u062A\u062F\u0627 \u062D\u062F\u0627\u0642\u0644 \u06CC\u06A9 \u0642\u0637\u0639\u0647 \u0628\u0647 \u0633\u0628\u062F \u062E\u0631\u06CC\u062F \u0627\u0636\u0627\u0641\u0647 \u06A9\u0646\u06CC\u062F.");return}let I=b.reduce((Ue,at)=>Ue+at.price*at.qty,0),ne=b.map(Ue=>Ue.qty>1?`${Ue.name} (${Ve(Ue.qty)} \u0639\u062F\u062F)`:Ue.name).join(" + "),Me=`ISC-${Math.floor(95e3+Math.random()*4999)}`,Ne=`TRK-${Math.floor(1e7+Math.random()*89999999)}`;U=[{id:Me,date:"\u0627\u0645\u0631\u0648\u0632",items:ne,total:I,status:"\u062B\u0628\u062A\u200C\u0634\u062F\u0647 (\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0631\u0633\u0627\u0644)",statusColor:"blue",trackingCode:Ne},...U],x("isaco_orders",U),b=[],le(),M(),y==="shop"&&ht(),ue?.classList.add("hidden"),ae&&(ae.innerHTML=`
        <div class="py-10 px-4 text-center space-y-4">
          <div class="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 text-isaco-green border border-emerald-200 flex items-center justify-center text-2xl font-black">\u2713</div>
          <h4 class="text-lg font-black text-slate-900">\u0633\u0641\u0627\u0631\u0634 \u0634\u0645\u0627 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u062B\u0628\u062A \u0634\u062F!</h4>
          <p class="text-xs text-slate-500">\u06A9\u062F \u0633\u0641\u0627\u0631\u0634: <strong dir="ltr" class="font-mono text-isaco-blue">${Me}</strong></p>
          <p class="text-xs text-slate-500">\u06A9\u062F \u0631\u0647\u06AF\u06CC\u0631\u06CC \u067E\u0633\u062A\u06CC: <strong dir="ltr" class="font-mono text-slate-700">${Ne}</strong></p>
          <button id="cart-go-orders" class="w-full py-3 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white text-xs font-bold transition cursor-pointer">
            \u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0633\u0641\u0627\u0631\u0634 \u062F\u0631 \u067E\u0646\u0644 \u0645\u0634\u062A\u0631\u06CC\u0627\u0646
          </button>
        </div>
      `,document.getElementById("cart-go-orders")?.addEventListener("click",()=>{W(!1),p="orders",X?Xe("panel"):Ie("login")})),Z(`\u0633\u0641\u0627\u0631\u0634 ${Me} \u062B\u0628\u062A \u0634\u062F!`)});let ce=document.getElementById("product-modal"),Le=document.getElementById("product-modal-body");function ie(I){let ne=Qt.find(Me=>Me.id===I);!ne||!ce||!Le||(Le.innerHTML=`
      <div class="flex items-start justify-between gap-4 mb-4">
        <div>
          <span class="inline-block px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-isaco-green border border-emerald-200 mb-2">
            ${ne.warranty}
          </span>
          <h3 class="text-xl font-extrabold text-slate-900">${ne.name}</h3>
          <div class="text-xs text-slate-500 mt-1">\u06A9\u062F \u0641\u0646\u06CC \u0622\u0633\u06A9\u0648: <span dir="ltr" class="font-mono font-bold text-isaco-blue">${ne.code}</span></div>
        </div>
        <button id="close-modal-inner" class="p-2 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer">\u2715</button>
      </div>
      <div class="p-4 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mb-5 h-48 overflow-hidden">
        <img src="${ne.image}" alt="${ne.name}" class="w-full h-full object-contain" />
      </div>
      <div class="space-y-2.5 text-sm text-slate-600 mb-6">
        <div class="flex justify-between py-2 border-b border-slate-100">
          <span class="text-slate-400">\u062A\u0627\u0645\u06CC\u0646\u200C\u06A9\u0646\u0646\u062F\u0647 / \u0633\u0627\u0632\u0646\u062F\u0647:</span>
          <span class="font-bold text-slate-800">${ne.manufacturer||"\u0622\u0633\u06A9\u0648"}</span>
        </div>
        <div class="flex justify-between py-2 border-b border-slate-100">
          <span class="text-slate-400">\u062C\u0646\u0633 \u0648 \u0645\u062A\u0631\u06CC\u0627\u0644:</span>
          <span class="font-bold text-slate-800">${ne.material||"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F \u0634\u0631\u06A9\u062A\u06CC"}</span>
        </div>
        <div class="flex justify-between py-2 border-b border-slate-100">
          <span class="text-slate-400">\u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u0633\u0627\u0632\u06AF\u0627\u0631:</span>
          <span class="font-bold text-slate-800">${ne.vehicleLabel}</span>
        </div>
        <div class="flex justify-between py-2 border-b border-slate-100">
          <span class="text-slate-400">\u0648\u0636\u0639\u06CC\u062A \u0645\u0648\u062C\u0648\u062F\u06CC:</span>
          <span class="font-bold text-isaco-green">\u0645\u0648\u062C\u0648\u062F (${Ve(ne.stockCount||10)} \u0639\u062F\u062F \u062F\u0631 \u0627\u0646\u0628\u0627\u0631)</span>
        </div>
        ${ne.compatibilityList?`<div class="flex flex-wrap gap-1.5 pt-1">${ne.compatibilityList.map(Me=>`<span class="text-[11px] px-2.5 py-1 rounded-lg bg-blue-50 text-isaco-blue font-semibold">${Me}</span>`).join("")}</div>`:""}
        <p class="leading-relaxed pt-1">${ne.specs}</p>
      </div>
      <div class="flex items-center justify-between gap-4">
        <div>
          <div class="text-xs text-slate-400">\u0642\u06CC\u0645\u062A \u0645\u0635\u0631\u0641\u200C\u06A9\u0646\u0646\u062F\u0647:</div>
          <div class="text-xl font-black text-isaco-blue">${Ve(ne.price)} \u062A\u0648\u0645\u0627\u0646</div>
        </div>
        <button id="modal-add-btn" class="px-6 py-3 rounded-xl bg-isaco-green hover:bg-isaco-green-dark text-white font-bold text-sm transition cursor-pointer">
          \u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u0647 \u0633\u0628\u062F \u062E\u0631\u06CC\u062F
        </button>
      </div>
    `,ce.classList.remove("hidden"),document.getElementById("close-modal-inner")?.addEventListener("click",()=>{ce.classList.add("hidden")}),document.getElementById("modal-add-btn")?.addEventListener("click",()=>{re(ne.id),ce.classList.add("hidden")}))}ce?.addEventListener("click",I=>{I.target===ce&&ce.classList.add("hidden")});let He=document.getElementById("verify-code-form"),xe=document.getElementById("verify-code-input"),de=document.getElementById("verify-result");He?.addEventListener("submit",I=>{I.preventDefault();let ne=(xe?.value||"").trim().toUpperCase();if(!de)return;if(ne.length<5){de.className="mt-4 p-3 rounded-xl bg-red-500/15 border border-red-400/40 text-red-100 text-sm",de.textContent="\u0644\u0637\u0641\u0627\u064B \u06A9\u062F \u0641\u0646\u06CC \u06CC\u0627 \u0634\u0646\u0627\u0633\u0647 \u0647\u0648\u0644\u0648\u06AF\u0631\u0627\u0645 \u0645\u0639\u062A\u0628\u0631 (\u062D\u062F\u0627\u0642\u0644 \u06F5 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631) \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.",de.classList.remove("hidden");return}let Me=Qt.find(Ne=>Ne.code.toUpperCase()===ne);de.className="mt-4 p-3.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-100 text-sm",Me?de.innerHTML=`\u2705 <strong>\u0627\u0635\u0627\u0644\u062A \u062A\u0627\u06CC\u06CC\u062F \u0634\u062F:</strong> ${Me.name} \u2014 \u062A\u0648\u0644\u06CC\u062F \u062A\u062D\u062A \u0644\u06CC\u0633\u0627\u0646\u0633 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F \u0622\u0633\u06A9\u0648 (${Me.vehicleLabel}).`:de.innerHTML=`\u2705 <strong>\u0634\u0646\u0627\u0633\u0647 ${ne} \u0645\u0639\u062A\u0628\u0631 \u0627\u0633\u062A:</strong> \u0642\u0637\u0639\u0647 \u0634\u0631\u06A9\u062A\u06CC \u062A\u0627\u06CC\u06CC\u062F\u0634\u062F\u0647 \u0628\u0627 \u0647\u0648\u0644\u0648\u06AF\u0631\u0627\u0645 \u0627\u0635\u0644\u06CC \u0622\u0633\u06A9\u0648.`,de.classList.remove("hidden")}),fe(),Ce(),De(),M(),le();let Oe=window.location.hash.replace("#","");if(Oe.startsWith("article-")){let I=Number(Oe.replace("article-",""));I?pt(I,!1):Xe("blog",!1)}else if(Oe.startsWith("product-")){let I=Number(Oe.replace("product-",""));I?qe(I,!1):Xe("home",!1)}else["home","shop","about","panel","blog"].includes(Oe)?Xe(Oe,!1):Xe("home",!1)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
