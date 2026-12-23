(()=>{var jf=Object.defineProperty;var Qf=(i,t)=>{for(var e in t)jf(i,e,{get:t[e],enumerable:!0})};var Kh=0,cc=1,$h=2;var ps=1,jh=2,Ys=3,xi=0,on=1,ze=2,ms=0,Zs=1,ji=2,hc=3,uc=4,pa=5;var gs=100,Qh=101,tu=102,eu=103,nu=104,iu=200,ma=201,su=202,ru=203,fc=204,Fr=205,ou=206,au=207,lu=208,cu=209,hu=210,uu=211,fu=212,du=213,pu=214,Uo=0,Oo=1,Bo=2,Bs=3,zo=4,ko=5,Vo=6,Go=7,dc=0,mu=1,gu=2,Xn=0,pc=1,mc=2,gc=3,xc=4,vc=5,_c=6,yc=7;var Mc=300,Ni=301,Qi=302,Ur=303,Or=304,us=1e3,fi=1001,Ho=1002,Ze=1003,ga=1004;var Sc=1005;var qe=1006,xu=1007;var Cn=1008;var gn=1009,bc=1010,wc=1011,Js=1012,xa=1013,zn=1014,kn=1015,tn=1016,va=1017,_a=1018,xs=1020,Tc=35902,Ac=35899,Ec=1021,Rc=1022,Pn=1023,pi=1026,vi=1027,Ks=1028,ya=1029,_i=1030,Ma=1031;var Sa=1033,Br=33776,zr=33777,kr=33778,Vr=33779,ba=35840,wa=35841,Ta=35842,Aa=35843,Ea=36196,Ra=37492,Ca=37496,Pa=37488,Ia=37489,Gr=37490,La=37491,Da=37808,Na=37809,Fa=37810,Ua=37811,Oa=37812,Ba=37813,za=37814,ka=37815,Va=37816,Ga=37817,Ha=37818,Wa=37819,Xa=37820,qa=37821,Ya=36492,Za=36494,Ja=36495,Ka=36283,$a=36284,Hr=36285,ja=36286;var mr=2300,Wo=2301,No=2302,ec=2303,nc=2400,ic=2401,sc=2402;var vu=3200,Cc=3201;var Qa=0,_u=1,Fi="",Tn="srgb",gr="srgb-linear",xr="linear",Pe="srgb";var Fo=7680;var yu=519,Mu=512,Su=513,bu=514,Pc=515,wu=516,Tu=517,Ic=518,Lc=519,Au=35044,tl=35048;var Dc="300 es",Hn=2e3,zs=2001;function td(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ed={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ed.Float16Array=Float16Array);function nd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eu(){let i=vr("canvas");return i.style.display="block",i}var yh={},ks=null;function Nc(...i){let t="THREE."+i.shift();ks?ks("log",t,...i):console.log(t,...i)}function Ru(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=Ru(i);let t="THREE."+i.shift();if(ks)ks("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=Ru(i);let t="THREE."+i.shift();if(ks)ks("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function di(...i){let t=i.join(" ");t in yh||(yh[t]=!0,oe(...i))}function Cu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Pu={[Uo]:Uo,[Bo]:Vo,[zo]:zo,[Bs]:ko,[Oo]:Oo,[Vo]:Bo,[Go]:Go,[ko]:Bs},mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Il=Math.PI/180,Xo=180/Math.PI;function Wr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function id(i,t){return(i%t+t)%t}function Ll(i,t,e){return(1-e)*i+e*t}function el(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function rd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var kc=class kc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kc.prototype.isVector2=!0;var ee=kc,Ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(f!==v||a!==u||c!==p||h!==g){let d=a*u+c*p+h*g+f*v;d<0&&(u=-u,p=-p,g=-g,v=-v,d=-d);let m=1-l;if(d<.9995){let y=Math.acos(d),b=Math.sin(y);m=Math.sin(m*y)/b,l=Math.sin(l*y)/b,a=a*m+u*l,c=c*m+p*l,h=h*m+g*l,f=f*m+v*l}else{a=a*m+u*l,c=c*m+p*l,h=h*m+g*l,f=f*m+v*l;let y=1/Math.sqrt(a*a+c*c+h*h+f*f);a*=y,c*=y,h*=y,f*=y}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return t[e]=l*g+h*f+a*p-c*u,t[e+1]=a*g+h*u+c*f-l*p,t[e+2]=c*g+h*p+l*u-a*f,t[e+3]=h*g-l*f-a*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),f=l(r/2),u=a(n/2),p=a(s/2),g=a(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],f=e[10],u=n+l+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-a)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>l&&n>f){let p=2*Math.sqrt(1+n-l-f);this._w=(h-a)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(l>f){let p=2*Math.sqrt(1+l-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(a+h)/p}else{let p=2*Math.sqrt(1+f-n-l);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(a+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vc=class Vc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),h=2*(l*e-r*s),f=2*(r*n-o*e);return this.x=e+a*c+o*f-l*h,this.y=n+a*h+l*c-r*f,this.z=s+a*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dl.copy(this).projectOnVector(t),this.sub(Dl)}reflect(t){return this.sub(Dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vc.prototype.isVector3=!0;var W=Vc,Dl=new W,Mh=new Ye,Gc=class Gc{constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],v=s[0],d=s[3],m=s[6],y=s[1],b=s[4],_=s[7],w=s[2],S=s[5],x=s[8];return r[0]=o*v+l*y+a*w,r[3]=o*d+l*b+a*S,r[6]=o*m+l*_+a*x,r[1]=c*v+h*y+f*w,r[4]=c*d+h*b+f*S,r[7]=c*m+h*_+f*x,r[2]=u*v+p*y+g*w,r[5]=u*d+p*b+g*S,r[8]=u*m+p*_+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],f=h*o-l*c,u=l*a-h*r,p=c*r-o*a,g=e*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(l*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*a)*v,t[5]=(s*r-l*e)*v,t[6]=p*v,t[7]=(n*a-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nl.makeScale(t,e)),this}rotate(t){return di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nl.makeRotation(-t)),this}translate(t,e){return di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gc.prototype.isMatrix3=!0;var ce=Gc,Nl=new ce,Sh=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function od(){let i={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gr]:{primaries:t,whitePoint:n,transfer:xr,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}var ye=od();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bs,qo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bs===void 0&&(bs=vr("canvas")),bs.width=t.width,bs.height=t.height;let s=bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ad=0,Vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Fl(s[o].image)):r.push(Fl(s[o]))}else r=Fl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var ld=0,Ul=new W,En=class i extends mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fi,s=fi,r=qe,o=Cn,l=Pn,a=gn,c=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Wr(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ul).x}get height(){return this.source.getSize(Ul).y}get depth(){return this.source.getSize(Ul).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Mc;En.DEFAULT_ANISOTROPY=1;var Hc=class Hc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],f=a[8],u=a[1],p=a[5],g=a[9],v=a[2],d=a[6],m=a[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(p+1)/2,w=(m+1)/2,S=(h+u)/4,x=(f+v)/4,M=(g+d)/4;return b>_&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=x/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((d-g)*(d-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(d-g)/y,this.y=(f-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hc.prototype.isVector4=!0;var Fe=Hc,Yo=class extends mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends Yo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_r=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var da=class da{constructor(t,e,n,s,r,o,l,a,c,h,f,u,p,g,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,h,f,u,p,g,v,d)}set(t,e,n,s,r,o,l,a,c,h,f,u,p,g,v,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=l,m[13]=a,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=g,m[11]=v,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new da().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),o=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,g=l*h,v=l*f;e[0]=a*h,e[4]=-a*f,e[8]=c,e[1]=p+g*c,e[5]=u-v*c,e[9]=-l*a,e[2]=v-u*c,e[6]=g+p*c,e[10]=o*a}else if(t.order==="YXZ"){let u=a*h,p=a*f,g=c*h,v=c*f;e[0]=u+v*l,e[4]=g*l-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-l,e[2]=p*l-g,e[6]=v+u*l,e[10]=o*a}else if(t.order==="ZXY"){let u=a*h,p=a*f,g=c*h,v=c*f;e[0]=u-v*l,e[4]=-o*f,e[8]=g+p*l,e[1]=p+g*l,e[5]=o*h,e[9]=v-u*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let u=o*h,p=o*f,g=l*h,v=l*f;e[0]=a*h,e[4]=g*c-p,e[8]=u*c+v,e[1]=a*f,e[5]=v*c+u,e[9]=p*c-g,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let u=o*a,p=o*c,g=l*a,v=l*c;e[0]=a*h,e[4]=v-u*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*f+g,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*a,p=o*c,g=l*a,v=l*c;e[0]=a*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=l*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cd,t,hd)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Gi.crossVectors(n,Fn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Gi.crossVectors(n,Fn)),Gi.normalize(),ro.crossVectors(Fn,Gi),s[0]=Gi.x,s[4]=ro.x,s[8]=Fn.x,s[1]=Gi.y,s[5]=ro.y,s[9]=Fn.y,s[2]=Gi.z,s[6]=ro.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],v=n[6],d=n[10],m=n[14],y=n[3],b=n[7],_=n[11],w=n[15],S=s[0],x=s[4],M=s[8],R=s[12],T=s[1],A=s[5],O=s[9],C=s[13],F=s[2],k=s[6],J=s[10],$=s[14],U=s[3],D=s[7],L=s[11],G=s[15];return r[0]=o*S+l*T+a*F+c*U,r[4]=o*x+l*A+a*k+c*D,r[8]=o*M+l*O+a*J+c*L,r[12]=o*R+l*C+a*$+c*G,r[1]=h*S+f*T+u*F+p*U,r[5]=h*x+f*A+u*k+p*D,r[9]=h*M+f*O+u*J+p*L,r[13]=h*R+f*C+u*$+p*G,r[2]=g*S+v*T+d*F+m*U,r[6]=g*x+v*A+d*k+m*D,r[10]=g*M+v*O+d*J+m*L,r[14]=g*R+v*C+d*$+m*G,r[3]=y*S+b*T+_*F+w*U,r[7]=y*x+b*A+_*k+w*D,r[11]=y*M+b*O+_*J+w*L,r[15]=y*R+b*C+_*$+w*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],v=t[7],d=t[11],m=t[15],y=a*p-c*u,b=l*p-c*f,_=l*u-a*f,w=o*p-c*h,S=o*u-a*h,x=o*f-l*h;return e*(v*y-d*b+m*_)-n*(g*y-d*w+m*S)+s*(g*b-v*w+m*x)-r*(g*_-v*S+d*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],v=t[13],d=t[14],m=t[15],y=e*l-n*o,b=e*a-s*o,_=e*c-r*o,w=n*a-s*l,S=n*c-r*l,x=s*c-r*a,M=h*v-f*g,R=h*d-u*g,T=h*m-p*g,A=f*d-u*v,O=f*m-p*v,C=u*m-p*d,F=y*C-b*O+_*A+w*T-S*R+x*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/F;return t[0]=(l*C-a*O+c*A)*k,t[1]=(s*O-n*C-r*A)*k,t[2]=(v*x-d*S+m*w)*k,t[3]=(u*S-f*x-p*w)*k,t[4]=(a*T-o*C-c*R)*k,t[5]=(e*C-s*T+r*R)*k,t[6]=(d*_-g*x-m*b)*k,t[7]=(h*x-u*_+p*b)*k,t[8]=(o*O-l*T+c*M)*k,t[9]=(n*T-e*O-r*M)*k,t[10]=(g*S-v*_+m*y)*k,t[11]=(f*_-h*S-p*y)*k,t[12]=(l*R-o*A-a*M)*k,t[13]=(e*A-n*R+s*M)*k,t[14]=(v*b-g*w-d*y)*k,t[15]=(h*w-f*b+u*y)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,f=l+l,u=r*c,p=r*h,g=r*f,v=o*h,d=o*f,m=l*f,y=a*c,b=a*h,_=a*f,w=n.x,S=n.y,x=n.z;return s[0]=(1-(v+m))*w,s[1]=(p+_)*w,s[2]=(g-b)*w,s[3]=0,s[4]=(p-_)*S,s[5]=(1-(u+m))*S,s[6]=(d+y)*S,s[7]=0,s[8]=(g+b)*x,s[9]=(d-y)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ws.set(s[0],s[1],s[2]).length(),l=ws.set(s[4],s[5],s[6]).length(),a=ws.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zn.copy(this);let c=1/o,h=1/l,f=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=f,Zn.elements[9]*=f,Zn.elements[10]*=f,e.setFromRotationMatrix(Zn),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=Hn,a=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,v;if(a)g=r/(o-r),v=o*r/(o-r);else if(l===Hn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(l===zs)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=Hn,a=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,v;if(a)g=1/(o-r),v=o/(o-r);else if(l===Hn)g=-2/(o-r),v=-(o+r)/(o-r);else if(l===zs)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};da.prototype.isMatrix4=!0;var Ht=da,ws=new W,Zn=new Ht,cd=new W(0,0,0),hd=new W(1,1,1),Gi=new W,ro=new W,Fn=new W,wh=new Ht,Th=new Ye,Rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-_e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Th.setFromEuler(this),this.setFromQuaternion(Th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ud=0,Ah=new W,Ts=new Ye,wi=new Ht,oo=new W,cr=new W,fd=new W,dd=new Ye,Eh=new W(1,0,0),Rh=new W(0,1,0),Ch=new W(0,0,1),Ph={type:"added"},pd={type:"removed"},As={type:"childadded",child:null},Ol={type:"childremoved",child:null},Bl=!0,zl=!0,Ln=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Rn,n=new Ye,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new ce}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=Bl,this.matrixWorldAutoUpdate=zl,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(Eh,t)}rotateY(t){return this.rotateOnAxis(Rh,t)}rotateZ(t){return this.rotateOnAxis(Ch,t)}translateOnAxis(t,e){return Ah.copy(t).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eh,t)}translateY(t){return this.translateOnAxis(Rh,t)}translateZ(t){return this.translateOnAxis(Ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oo.copy(t):oo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(cr,oo,this.up):wi.lookAt(oo,cr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(wi),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ph),As.child=t,this.dispatchEvent(As),As.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pd),Ol.child=t,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ph),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,fd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,dd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let f=a[c];r(t.shapes,f)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl=t}};Ln.DEFAULT_UP=new W(0,1,0);var Je=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},md={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let d=e.getJointPose(v,n),m=this._getHandJoint(c,v);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(md)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},os={h:0,s:0,l:0};function kl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=id(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=kl(o,r,t+1/3),this.g=kl(o,r,t),this.b=kl(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let n=Iu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return ye.workingToColorSpace(_n.copy(this),t),Math.round(_e(_n.r*255,0,255))*65536+Math.round(_e(_n.g*255,0,255))*256+Math.round(_e(_n.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(_n.copy(this),e);let n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let f=o-l;switch(c=h<=.5?f/(o+l):f/(2-o-l),o){case n:a=(s-r)/f+(s<r?6:0);break;case s:a=(r-n)/f+2;break;case r:a=(n-s)/f+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=Tn){ye.workingToColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,s=_n.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(os),Jn.s===0&&(Jn.h=os.h),os.s===0&&(os.h=Jn.h);let n=Ll(Jn.h,os.h,e),s=Ll(Jn.s,os.s,e),r=Ll(Jn.l,os.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new he;he.NAMES=Iu;var Ii=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new W,Ti=new W,Vl=new W,Ai=new W,Es=new W,Rs=new W,Ih=new W,Gl=new W,Hl=new W,Wl=new W,Xl=new Fe,ql=new Fe,Yl=new Fe,Mr=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),Ti.subVectors(n,e),Vl.subVectors(t,e);let o=Kn.dot(Kn),l=Kn.dot(Ti),a=Kn.dot(Vl),c=Ti.dot(Ti),h=Ti.dot(Vl),f=o*c-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*a-l*h)*u,g=(o*h-l*a)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,Ai)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Ai.x),a.addScaledVector(o,Ai.y),a.addScaledVector(l,Ai.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return Xl.setScalar(0),ql.setScalar(0),Yl.setScalar(0),Xl.fromBufferAttribute(t,e),ql.fromBufferAttribute(t,n),Yl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xl,r.x),o.addScaledVector(ql,r.y),o.addScaledVector(Yl,r.z),o}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),Ti.subVectors(t,e),Kn.cross(Ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Kn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;Es.subVectors(s,n),Rs.subVectors(r,n),Gl.subVectors(t,n);let a=Es.dot(Gl),c=Rs.dot(Gl);if(a<=0&&c<=0)return e.copy(n);Hl.subVectors(t,s);let h=Es.dot(Hl),f=Rs.dot(Hl);if(h>=0&&f<=h)return e.copy(s);let u=a*f-h*c;if(u<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(n).addScaledVector(Es,o);Wl.subVectors(t,r);let p=Es.dot(Wl),g=Rs.dot(Wl);if(g>=0&&p<=g)return e.copy(r);let v=p*c-a*g;if(v<=0&&c>=0&&g<=0)return l=c/(c-g),e.copy(n).addScaledVector(Rs,l);let d=h*g-p*f;if(d<=0&&f-h>=0&&p-g>=0)return Ih.subVectors(r,s),l=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(Ih,l);let m=1/(d+v+u);return o=v*m,l=u*m,e.copy(n).addScaledVector(Es,o).addScaledVector(Rs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(t.matrixWorld),this.union(ao)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hr),lo.subVectors(this.max,hr),Cs.subVectors(t.a,hr),Ps.subVectors(t.b,hr),Is.subVectors(t.c,hr),!Zl(gd,Cs,Ps,Is,lo)))return!1;Hi.subVectors(Ps,Cs),Wi.subVectors(Is,Ps),as.subVectors(Cs,Is);let e=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-as.z,as.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,as.z,0,-as.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-as.y,as.x,0];return Zl(e,Cs,Ps,Is,lo)?(co.crossVectors(Hi,Wi),e=[co.x,co.y,co.z],Zl(e,Cs,Ps,Is,lo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ei=[new W,new W,new W,new W,new W,new W,new W,new W],$n=new W,ao=new gi,Cs=new W,Ps=new W,Is=new W,Hi=new W,Wi=new W,as=new W,hr=new W,lo=new W,co=new W,ls=new W,gd=[1,0,0,0,1,0,0,0,1];function Zl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ls.fromArray(i,r);let l=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),a=t.dot(ls),c=e.dot(ls),h=n.dot(ls);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var Qe=new W,ho=new ee,xd=0,An=class extends mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Au,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=t!==void 0?Fc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ho.fromBufferAttribute(this,e),ho.applyMatrix3(t),this.setXY(e,ho.x,ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rd(t,this.array)}};var Sr=class extends An{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var br=class extends An{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends An{constructor(t,e,n){super(new Float32Array(t),e,n)}},vd=new gi,ur=new W,Jl=new W,Li=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(Jl)),this.expandByPoint(ur.copy(t.center).sub(Jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_d=0,Gn=new Ht,Kl=new Ln,Ls=new W,Un=new gi,fr=new gi,hi=new W,uo=new W,fo=new W,Me=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(td(t)?br:Sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Kl.lookAt(t),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(uo.addVectors(this.boundingBox.min,Un.min),fo.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(uo),this.boundingBox.expandByPoint(fo)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];fr.setFromBufferAttribute(l),this.morphTargetsRelative?(uo.addVectors(Un.min,fr.min),fo.addVectors(Un.max,fr.max),Un.expandByPoint(uo),Un.expandByPoint(fo)):(Un.expandByPoint(fr.min),Un.expandByPoint(fr.max))}Un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)hi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hi));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)hi.fromBufferAttribute(l,c),a&&(Ls.fromBufferAttribute(t,c),hi.add(Ls)),s=Math.max(s,n.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new An(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)l[R]=new W,a[R]=new W;let h=new W,f=new W,u=new W,p=new ee,g=new ee,v=new ee,d=new W,m=new W;function y(R,T,A){c[R]=c[T]=c[A]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,A),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,T),v.fromBufferAttribute(r,A),f.sub(h),u.sub(h),g.sub(p),v.sub(p);let O=1/(g.x*v.y-v.x*g.y);isFinite(O)&&(d.copy(f).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(O),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(O),l[R].add(d),l[T].add(d),l[A].add(d),a[R].add(m),a[T].add(m),a[A].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,T=b.length;R<T;++R){let A=b[R],O=A.start,C=A.count;for(let F=O,k=Math.min(t.count,O+C);F<k;F+=3)y(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let _=new W,w=new W,S=new W,x=new W;function M(R){S.fromBufferAttribute(s,R),x.copy(S);let T=l[R];_.copy(T),_.sub(S.multiplyScalar(S.dot(T))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),w.crossVectors(x,T);let O=w.dot(a[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,O)}for(let R=0,T=n.count;R<T;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,o=new W,l=new W,a=new W,c=new W,h=new W,f=new W;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),v=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,d),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(n,g),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),l.add(h),a.add(h),c.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(a.length*h),p=0,g=0;for(let v=0,d=a.length;v<d;v++){l.isInterleavedBufferAttribute?p=a[v]*l.data.stride+l.offset:p=a[v]*h;for(let m=0;m<h;m++)u[g++]=c[p++]}return new An(u,h,f)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);a.push(p)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $l=new W,yd=new W,Md=new ce,On=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$l.subVectors(n,e).cross(yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta($l),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Md.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sd=0,Di=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Wr(),this.name="",this.type="Material",this.blending=Zs,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=Fr,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new On().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ri=new W,jl=new W,po=new W,mo=new W,wr=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){jl.copy(t).add(e).multiplyScalar(.5),po.copy(e).sub(t).normalize(),mo.copy(this.origin).sub(jl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(po),l=mo.dot(this.direction),a=-mo.dot(po),c=mo.lengthSq(),h=Math.abs(1-o*o),f,u,p,g;if(h>0)if(f=o*a-l,u=o*l-a,g=r*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,p=f*(f+o*u+2*l)+u*(o*f+u+2*a)+c}else u=r,f=Math.max(0,-(o*u+l)),p=-f*f+u*(u+2*a)+c;else u=-r,f=Math.max(0,-(o*u+l)),p=-f*f+u*(u+2*a)+c;else u<=-g?(f=Math.max(0,-(-o*r+l)),u=f>0?-r:Math.min(Math.max(-r,-a),r),p=-f*f+u*(u+2*a)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-a),r),p=u*(u+2*a)+c):(f=Math.max(0,-(o*r+l)),u=f>0?r:Math.min(Math.max(-r,-a),r),p=-f*f+u*(u+2*a)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+l)),p=-f*f+u*(u+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(jl).addScaledVector(po,u),p}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(l=(t.min.z-u.z)*f,a=(t.max.z-u.z)*f):(l=(t.max.z-u.z)*f,a=(t.min.z-u.z)*f),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,g=e.x-o.x,v=e.y-o.y,d=e.z-o.z,m=n.x-o.x,y=n.y-o.y,b=n.z-o.z,_=Math.abs(a),w=Math.abs(c),S=Math.abs(h),x,M,R,T,A,O,C,F,k,J,$,U;if(_>=w&&_>=S?(R=a,O=f,k=g,U=m,a>=0?(x=c,M=h,T=u,A=p,C=v,F=d,J=y,$=b):(x=h,M=c,T=p,A=u,C=d,F=v,J=b,$=y)):w>=S?(R=c,O=u,k=v,U=y,c>=0?(x=h,M=a,T=p,A=f,C=d,F=g,J=b,$=m):(x=a,M=h,T=f,A=p,C=g,F=d,J=m,$=b)):(R=h,O=p,k=d,U=b,h>=0?(x=a,M=c,T=f,A=u,C=g,F=v,J=m,$=y):(x=c,M=a,T=u,A=f,C=v,F=g,J=y,$=m)),R===0)return null;let D=x/R,L=M/R,G=1/R,Z=T-D*O,rt=A-L*O,E=C-D*k,X=F-L*k,q=J-D*U,j=$-L*U,tt=q*X-j*E,dt=Z*j-rt*q,yt=E*rt-X*Z;if(s){if(tt<0||dt<0||yt<0)return null}else if((tt<0||dt<0||yt<0)&&(tt>0||dt>0||yt>0))return null;let At=tt+dt+yt;if(At===0)return null;let Wt=G*(tt*O+dt*k+yt*U);return(At>0?Wt<0:Wt>0)?null:this.at(Wt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qi=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lh=new Ht,cs=new wr,go=new Li,Dh=new W,xo=new W,vo=new W,_o=new W,Nh=new W,Fh=new W,Uh=new W,yo=new ee,Mo=new ee,So=new ee,Ql=new Fe,bo=new Fe,Oh=new W,wo=new W,Se=class extends Ln{constructor(t=new Me,e=new qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){bo.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=a[c];f!==0&&(Ql.fromBufferAttribute(o[c],e),l?bo.addScaledVector(Ql,f):bo.addScaledVector(Ql.sub(n),f))}n.add(bo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(go.containsPoint(cs.origin)===!1&&(cs.intersectSphere(go,Dh)===null||cs.origin.distanceToSquared(Dh)>(t.far-t.near)**2))&&(Lh.copy(r).invert(),cs.copy(t.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let d=u[g],m=o[d.materialIndex],y=Math.max(d.start,p.start),b=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let _=y,w=b;_<w;_+=3){let S=l.getX(_),x=l.getX(_+1),M=l.getX(_+2);s=To(this,m,t,n,c,h,f,S,x,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let d=g,m=v;d<m;d+=3){let y=l.getX(d),b=l.getX(d+1),_=l.getX(d+2);s=To(this,o,t,n,c,h,f,y,b,_),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let d=u[g],m=o[d.materialIndex],y=Math.max(d.start,p.start),b=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let _=y,w=b;_<w;_+=3){let S=_,x=_+1,M=_+2;s=To(this,m,t,n,c,h,f,S,x,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let d=g,m=v;d<m;d+=3){let y=d,b=d+1,_=d+2;s=To(this,o,t,n,c,h,f,y,b,_),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function bd(i,t,e,n,s,r,o,l){let a;if(t.side===on?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===xi,l),a===null)return null;wo.copy(l),wo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wo);return c<e.near||c>e.far?null:{distance:c,point:wo.clone(),object:i}}function To(i,t,e,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,xo),i.getVertexAttribute("position",a,vo),i.getVertexAttribute("position",c,_o);let h=bd(i,t,e,n,xo,vo,_o,Oh);if(h){let f=new W;Mr.getBarycoord(Oh,xo,vo,_o,f),s&&(i.getVertexAttribute("uv",l,yo),i.getVertexAttribute("uv",a,Mo),i.getVertexAttribute("uv",c,So),h.uv=new ee().addScaledVector(yo,f.x).addScaledVector(Mo,f.y).addScaledVector(So,f.z)),r&&(i.getVertexAttribute("uv1",l,yo),i.getVertexAttribute("uv1",a,Mo),i.getVertexAttribute("uv1",c,So),h.uv1=new ee().addScaledVector(yo,f.x).addScaledVector(Mo,f.y).addScaledVector(So,f.z)),o&&(i.getVertexAttribute("normal",l,Nh),i.getVertexAttribute("normal",a,Fh),i.getVertexAttribute("normal",c,Uh),h.normal=new W().addScaledVector(Nh,f.x).addScaledVector(Fh,f.y).addScaledVector(Uh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:a,c,normal:new W,materialIndex:0};Mr.getNormal(xo,vo,_o,u.normal),h.face=u,h.barycoord=f}return h}var jn=class extends En{constructor(t=null,e=1,n=1,s,r,o,l,a,c=Ze,h=Ze,f,u){super(null,o,l,a,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $e=class extends An{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ds=new Ht,Bh=new Ht,Ao=[],zh=new gi,wd=new Ht,dr=new Se,pr=new Li,Ke=class extends Se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $e(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),zh.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(zh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),pr.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),t.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),Bh.multiplyMatrices(n,Ds),dr.matrixWorld=Bh,dr.raycast(t,Ao);for(let o=0,l=Ao.length;o<l;o++){let a=Ao[o];a.instanceId=r,a.object=this,e.push(a)}Ao.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $e(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jn(new Float32Array(s*this.count),s,this.count,Ks,kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hs=new Li,Td=new ee(.5,.5),Eo=new W,Yi=class{constructor(t=new On,e=new On,n=new On,s=new On,r=new On,o=new On){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],v=r[9],d=r[10],m=r[11],y=r[12],b=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-o,p-h,m-g,w-y).normalize(),s[1].setComponents(c+o,p+h,m+g,w+y).normalize(),s[2].setComponents(c+l,p+f,m+v,w+b).normalize(),s[3].setComponents(c-l,p-f,m-v,w-b).normalize(),n)s[4].setComponents(a,u,d,_).normalize(),s[5].setComponents(c-a,p-u,m-d,w-_).normalize();else if(s[4].setComponents(c-a,p-u,m-d,w-_).normalize(),e===Hn)s[5].setComponents(c+a,p+u,m+d,w+_).normalize();else if(e===zs)s[5].setComponents(a,u,d,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=Td.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Eo.x=s.normal.x>0?t.max.x:t.min.x,Eo.y=s.normal.y>0?t.max.y:t.min.y,Eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kh=new Ht,Jo=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];kh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yi),n[s].setFromProjectionMatrix(kh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Yi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ko=class extends Di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vh=new Ht,rc=new wr,Ro=new Li,Co=new W,Tr=class extends Ln{constructor(t=new Me,e=new Ko){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;Vh.copy(s).invert(),rc.copy(t.ray).applyMatrix4(Vh);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=u,v=p;g<v;g++){let d=c.getX(g);Co.fromBufferAttribute(f,d),Gh(Co,d,a,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=u,v=p;g<v;g++)Co.fromBufferAttribute(f,g),Gh(Co,g,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Gh(i,t,e,n,s,r,o){let l=rc.distanceSqToPoint(i);if(l<e){let a=new W;rc.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ar=class extends En{constructor(t=[],e=Ni,n,s,r,o,l,a,c,h){super(t,e,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Er=class extends En{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends En{constructor(t,e,n=zn,s,r,o,l=Ze,a=Ze,c,h=pi,f=1){if(h!==pi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Rr=class extends Qn{constructor(t,e=zn,n=Ni,s,r,o=Ze,l=Ze,a,c=pi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,a,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Cr=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mn=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(f,2));function g(v,d,m,y,b,_,w,S,x,M,R){let T=_/x,A=w/M,O=_/2,C=w/2,F=S/2,k=x+1,J=M+1,$=0,U=0,D=new W;for(let L=0;L<J;L++){let G=L*A-C;for(let Z=0;Z<k;Z++){let rt=Z*T-O;D[v]=rt*y,D[d]=G*b,D[m]=F,c.push(D.x,D.y,D.z),D[v]=0,D[d]=0,D[m]=S>0?1:-1,h.push(D.x,D.y,D.z),f.push(Z/x),f.push(1-L/M),$+=1}}for(let L=0;L<M;L++)for(let G=0;G<x;G++){let Z=u+G+k*L,rt=u+G+k*(L+1),E=u+(G+1)+k*(L+1),X=u+(G+1)+k*L;a.push(Z,rt,X),a.push(rt,E,X),U+=6}l.addGroup(p,U,R),p+=U,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var yn=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,v=[],d=n/2,m=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(p,2));function y(){let _=new W,w=new W,S=0,x=(e-t)/n;for(let M=0;M<=r;M++){let R=[],T=M/r,A=T*(e-t)+t;for(let O=0;O<=s;O++){let C=O/s,F=C*a+l,k=Math.sin(F),J=Math.cos(F);w.x=A*k,w.y=-T*n+d,w.z=A*J,f.push(w.x,w.y,w.z),_.set(k,x,J).normalize(),u.push(_.x,_.y,_.z),p.push(C,1-T),R.push(g++)}v.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){let T=v[R][M],A=v[R+1][M],O=v[R+1][M+1],C=v[R][M+1];(t>0||R!==0)&&(h.push(T,A,C),S+=3),(e>0||R!==r-1)&&(h.push(A,O,C),S+=3)}c.addGroup(m,S,0),m+=S}function b(_){let w=g,S=new ee,x=new W,M=0,R=_===!0?t:e,T=_===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,d*T,0),u.push(0,T,0),p.push(.5,.5),g++;let A=g;for(let O=0;O<=s;O++){let F=O/s*a+l,k=Math.cos(F),J=Math.sin(F);x.x=R*J,x.y=d*T,x.z=R*k,f.push(x.x,x.y,x.z),u.push(0,T,0),S.x=k*.5+.5,S.y=J*.5*T+.5,p.push(S.x,S.y),g++}for(let O=0;O<s;O++){let C=w+O,F=A+O;_===!0?h.push(F,F+1,C):h.push(F+1,F,C),M+=3}c.addGroup(m,M,_===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $o=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let b=new W,_=new W,w=new W;for(let S=0;S<e.length;S+=3)p(e[S+0],b),p(e[S+1],_),p(e[S+2],w),a(b,_,w,y)}function a(y,b,_,w){let S=w+1,x=[];for(let M=0;M<=S;M++){x[M]=[];let R=y.clone().lerp(_,M/S),T=b.clone().lerp(_,M/S),A=S-M;for(let O=0;O<=A;O++)O===0&&M===S?x[M][O]=R:x[M][O]=R.clone().lerp(T,O/A)}for(let M=0;M<S;M++)for(let R=0;R<2*(S-M)-1;R++){let T=Math.floor(R/2);R%2===0?(u(x[M][T+1]),u(x[M+1][T]),u(x[M][T])):(u(x[M][T+1]),u(x[M+1][T+1]),u(x[M+1][T]))}}function c(y){let b=new W;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let y=new W;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let _=d(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;o.push(_,1-w)}g(),f()}function f(){for(let y=0;y<o.length;y+=6){let b=o[y+0],_=o[y+2],w=o[y+4],S=Math.max(b,_,w),x=Math.min(b,_,w);S>.9&&x<.1&&(b<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function p(y,b){let _=y*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function g(){let y=new W,b=new W,_=new W,w=new W,S=new ee,x=new ee,M=new ee;for(let R=0,T=0;R<r.length;R+=9,T+=6){y.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),S.set(o[T+0],o[T+1]),x.set(o[T+2],o[T+3]),M.set(o[T+4],o[T+5]),w.copy(y).add(b).add(_).divideScalar(3);let A=d(w);v(S,T+0,y,A),v(x,T+2,b,A),v(M,T+4,_,A)}}function v(y,b,_,w){w<0&&y.x===1&&(o[b]=y.x-1),_.x===0&&_.z===0&&(o[b]=w/2/Math.PI+.5)}function d(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Hs=class i extends $o{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ti=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,f=t/l,u=e/a,p=[],g=[],v=[],d=[];for(let m=0;m<h;m++){let y=m*u-o;for(let b=0;b<c;b++){let _=b*f-r;g.push(_,-y,0),v.push(0,0,1),d.push(b/l),d.push(1-m/a)}}for(let m=0;m<a;m++)for(let y=0;y<l;y++){let b=y+c*m,_=y+c*(m+1),w=y+1+c*(m+1),S=y+1+c*m;p.push(b,_,S),p.push(_,w,S)}this.setIndex(p),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Pr=class i extends Me{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let l=[],a=[],c=[],h=[],f=t,u=(e-t)/s,p=new W,g=new ee;for(let v=0;v<=s;v++){for(let d=0;d<=n;d++){let m=r+d/n*o;p.x=f*Math.cos(m),p.y=f*Math.sin(m),a.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let v=0;v<s;v++){let d=v*(n+1);for(let m=0;m<n;m++){let y=m+d,b=y,_=y+n+1,w=y+n+2,S=y+1;l.push(b,_,S),l.push(_,w,S)}}this.setIndex(l),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Wn=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],f=new W,u=new W,p=[],g=[],v=[],d=[];for(let m=0;m<=n;m++){let y=[],b=m/n,_=o+b*l,w=t*Math.cos(_),S=Math.sqrt(t*t-w*w),x=0;m===0&&o===0?x=.5/e:m===n&&a===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let R=M/e,T=s+R*r;f.x=-S*Math.cos(T),f.y=w,f.z=S*Math.sin(T),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),d.push(R+x,1-b),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let b=h[m][y+1],_=h[m][y],w=h[m+1][y],S=h[m+1][y+1];(m!==0||o>0)&&p.push(b,_,S),(m!==n-1||a<Math.PI)&&p.push(_,w,S)}this.setIndex(p),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ws=class i extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],h=[],f=[],u=new W,p=new W,g=new W;for(let v=0;v<=n;v++){let d=o+v/n*l;for(let m=0;m<=s;m++){let y=m/s*r;p.x=(t+e*Math.cos(d))*Math.cos(y),p.y=(t+e*Math.cos(d))*Math.sin(y),p.z=e*Math.sin(d),c.push(p.x,p.y,p.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),g.subVectors(p,u).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let d=1;d<=s;d++){let m=(s+1)*v+d-1,y=(s+1)*(v-1)+d-1,b=(s+1)*(v-1)+d,_=(s+1)*v+d;a.push(m,y,_),a.push(y,b,_)}this.setIndex(a),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Hh(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Hh(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Mn(i){let t={};for(let e=0;e<i.length;e++){let n=vs(i[e]);for(let s in n)t[s]=n[s]}return t}function Hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ad(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Lu={clone:vs,merge:Mn},Ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ed,this.fragmentShader=Rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=Ad(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new he().setHex(s.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},jo=class extends ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ir=class extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Xs=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qo=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ns(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ta=class extends Zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case ic:r=t,l=2*e-n;break;case sc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case ic:o=t,a=2*n-e;break;case sc:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),v=g*g,d=v*g,m=-u*d+2*u*v-u*g,y=(1+u)*d+(-1.5-2*u)*v+(-.5+u)*g+1,b=(-1-p)*d+(1.5+p)*v+.5*g,_=p*d-p*v;for(let w=0;w!==l;++w)r[w]=m*o[h+w]+y*o[c+w]+b*o[a+w]+_*o[f+w];return r}},ea=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==l;++u)r[u]=o[c+u]*f+o[a+u]*h;return r}},na=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ia=class extends Zi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),v=1-g;for(let d=0;d!==l;++d)r[d]=o[c+d]*v+o[a+d]*g;return r}let u=l*2,p=t-1;for(let g=0;g!==l;++g){let v=o[c+g],d=o[a+g],m=p*u+g*2,y=f[m],b=f[m+1],_=t*u+g*2,w=h[_],S=h[_+1],x=Pd(n,e,y,w,s);r[g]=Du(x,v,b,S,d)}return r}};function Du(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Cd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Pd(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=Du(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=Cd(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var Bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Po(t.settings)&&(n.settings={inTangents:Ns(t.settings.inTangents,Array),outTangents:Ns(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ia(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mr:e=this.InterpolantFactoryMethodDiscrete;break;case Wo:e=this.InterpolantFactoryMethodLinear;break;case No:e=this.InterpolantFactoryMethodSmooth;break;case ec:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return No;case this.InterpolantFactoryMethodBezier:return ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Po(this.settings)&&(Wh(this.settings.inTangents,t),Wh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Po(this.settings)&&(Xh(this.settings.inTangents,t),Xh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){re("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){re("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&nd(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===No,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let f=l*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[u+g]||v!==e[p+g]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let f=l*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Xh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Wo;var Ji=class extends Bn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=mr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};sa.prototype.ValueTypeName="color";var ra=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};ra.prototype.ValueTypeName="number";var oa=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Ye.slerpFlat(r,0,o,c-l,o,c,a);return r}},Lr=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new oa(this.times,this.values,this.getValueSize(),t)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Bn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=mr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};aa.prototype.ValueTypeName="vector";var la=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nu=new la,ca=class{constructor(t){this.manager=t!==void 0?t:Nu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ca.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha=class extends Ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var tc=new Ht,qh=new W,Yh=new W,ua=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),Yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(tc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===zs||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Io=new W,Lo=new Ye,ui=new W,Dr=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Io,Lo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Lo,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Io,Lo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Lo,ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Xi=new W,Zh=new ee,Jh=new ee,pn=class extends Dr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,Zh,Jh),e.subVectors(Jh,Zh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Il*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var fs=class extends Dr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},oc=class extends ua{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nr=class extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new oc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var $i=class extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Fs=-90,Us=1,qs=class extends Ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Fs,Us,t,e);s.layers=this.layers,this.add(s);let r=new pn(Fs,Us,t,e);r.layers=this.layers,this.add(r);let o=new pn(Fs,Us,t,e);o.layers=this.layers,this.add(o);let l=new pn(Fs,Us,t,e);l.layers=this.layers,this.add(l);let a=new pn(Fs,Us,t,e);a.layers=this.layers,this.add(a);let c=new pn(Fs,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},fa=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Oc="\\[\\]\\.:\\/",Id=new RegExp("["+Oc+"]","g"),Bc="[^"+Oc+"]",Ld="[^"+Oc.replace("\\.","")+"]",Dd=/((?:WC+[\/:])*)/.source.replace("WC",Bc),Nd=/(WCOD+)?/.source.replace("WCOD",Ld),Fd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),Ud=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),Od=new RegExp("^"+Dd+Nd+Fd+Ud+"$"),Bd=["material","materials","bones","map"],Do=["__proto__","constructor","prototype"],ac=class{constructor(t,e,n){let s=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Id,"")}static parseTrackName(t){let e=Od.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Do.includes(n)||Do.includes(e.objectIndex)||Do.includes(s)||Do.includes(r)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=ac;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tv=new Float32Array(1);var Wc=class Wc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Wc.prototype.isMatrix2=!0;var lc=Wc;var Ci=zd();function zd(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let a=0;a<256;++a){let c=a-127;c<-27?(n[a]=0,n[a|256]=32768,s[a]=24,s[a|256]=24):c<-14?(n[a]=1024>>-c-14,n[a|256]=1024>>-c-14|32768,s[a]=-c-1,s[a|256]=-c-1):c<=15?(n[a]=c+15<<10,n[a|256]=c+15<<10|32768,s[a]=13,s[a|256]=13):c<128?(n[a]=31744,n[a|256]=64512,s[a]=24,s[a|256]=24):(n[a]=31744,n[a|256]=64512,s[a]=13,s[a|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let a=1;a<1024;++a){let c=a<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[a]=c|h}for(let a=1024;a<2048;++a)r[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(l[a]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:l}}function kd(i){Math.abs(i)>65504&&oe("DataUtils.toHalfFloat(): Value out of range."),i=_e(i,-65504,65504),Ci.floatView[0]=i;let t=Ci.uint32View[0],e=t>>23&511;return Ci.baseTable[e]+((t&8388607)>>Ci.shiftTable[e])}function Vd(i){let t=i>>10;return Ci.uint32View[0]=Ci.mantissaTable[Ci.offsetTable[t]+(i&1023)]+Ci.exponentTable[t],Ci.floatView[0]}var ds=class{static toHalfFloat(t){return kd(t)}static fromHalfFloat(t){return Vd(t)}};function zc(i,t,e,n){let s=Gd(n);switch(e){case Ec:return i*t;case Ks:return i*t/s.components*s.byteLength;case ya:return i*t/s.components*s.byteLength;case _i:return i*t*2/s.components*s.byteLength;case Ma:return i*t*2/s.components*s.byteLength;case Rc:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case Sa:return i*t*4/s.components*s.byteLength;case Br:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kr:case Vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:case Aa:return Math.max(i,16)*Math.max(t,8)/4;case ba:case Ta:return Math.max(i,8)*Math.max(t,8)/2;case Ea:case Ra:case Pa:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Gr:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Na:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ya:case Za:case Ja:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ka:case $a:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Hr:case ja:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gd(i){switch(i){case gn:case bc:return{byteLength:1,components:1};case Js:case wc:case tn:return{byteLength:2,components:1};case va:case _a:return{byteLength:2,components:4};case zn:case xa:case kn:return{byteLength:4,components:1};case Tc:case Ac:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wd(i){let t=new WeakMap;function e(a,c){let h=a.array,f=a.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),a.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,a),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let v=u[p],d=u[g];d.start<=v.start+v.count+1?v.count=Math.max(v.count,d.start+d.count-v.start):(++p,u[p]=d)}u.length=p+1;for(let g=0,v=u.length;g<v;g++){let d=u[g];i.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:r,remove:o,update:l}}var Xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$d=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qd=`#ifdef USE_BATCHING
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
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sp=`#ifdef USE_IRIDESCENCE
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
#endif`,rp=`#ifdef USE_BUMPMAP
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pp=`#define PI 3.141592653589793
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
} // validated`,mp=`vec3 transformedNormal = objectNormal;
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
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ip=`#ifdef USE_GRADIENTMAP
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
}`,Lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Up=`#ifdef USE_ANISOTROPY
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
#endif`,Op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vp=`PhysicalMaterial material;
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
#endif`,Gp=`uniform sampler2D dfgLUT;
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
}`,Hp=`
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tm=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sm=`#if defined( USE_MORPHCOLORS )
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
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cm=`float getShadowMask() {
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
}`,Pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform float backgroundBlurriness;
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,jm=`#define DISTANCE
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
}`,Qm=`#define DISTANCE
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`uniform float scale;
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,o0=`#define LAMBERT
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
}`,a0=`#define LAMBERT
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
}`,l0=`#define MATCAP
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
}`,c0=`#define MATCAP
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
}`,h0=`#define NORMAL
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
}`,u0=`#define NORMAL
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
}`,f0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,p0=`#define STANDARD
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
}`,m0=`#define STANDARD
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
}`,g0=`#define TOON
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
}`,x0=`#define TOON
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
}`,v0=`uniform float size;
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
}`,_0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,M0=`uniform vec3 color;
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
}`,S0=`uniform float rotation;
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
}`,b0=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:Xd,alphahash_pars_fragment:qd,alphamap_fragment:Yd,alphamap_pars_fragment:Zd,alphatest_fragment:Jd,alphatest_pars_fragment:Kd,aomap_fragment:$d,aomap_pars_fragment:jd,batching_pars_vertex:Qd,batching_vertex:tp,begin_vertex:ep,beginnormal_vertex:np,bsdfs:ip,iridescence_fragment:sp,bumpmap_pars_fragment:rp,clipping_planes_fragment:op,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:lp,clipping_planes_vertex:cp,color_fragment:hp,color_pars_fragment:up,color_pars_vertex:fp,color_vertex:dp,common:pp,defaultnormal_vertex:mp,displacementmap_pars_vertex:gp,displacementmap_vertex:xp,emissivemap_fragment:vp,emissivemap_pars_fragment:_p,colorspace_fragment:yp,colorspace_pars_fragment:Mp,envmap_fragment:Sp,envmap_common_pars_fragment:bp,envmap_pars_fragment:wp,envmap_pars_vertex:Tp,envmap_physical_pars_fragment:Up,envmap_vertex:Ap,fog_vertex:Ep,fog_pars_vertex:Rp,fog_fragment:Cp,fog_pars_fragment:Pp,gradientmap_pars_fragment:Ip,lightmap_pars_fragment:Lp,lights_lambert_fragment:Dp,lights_lambert_pars_fragment:Np,lights_pars_begin:Fp,lights_toon_fragment:Op,lights_toon_pars_fragment:Bp,lights_phong_fragment:zp,lights_phong_pars_fragment:kp,lights_physical_fragment:Vp,lights_physical_pars_fragment:Gp,lights_fragment_begin:Hp,lights_fragment_maps:Wp,lights_fragment_end:Xp,lightprobes_pars_fragment:qp,logdepthbuf_fragment:Yp,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:Jp,logdepthbuf_vertex:Kp,map_fragment:$p,map_pars_fragment:jp,map_particle_fragment:Qp,map_particle_pars_fragment:tm,metalnessmap_fragment:em,metalnessmap_pars_fragment:nm,morphinstance_vertex:im,morphcolor_vertex:sm,morphnormal_vertex:rm,morphtarget_pars_vertex:om,morphtarget_vertex:am,normal_fragment_begin:lm,normal_fragment_maps:cm,normal_pars_fragment:hm,normal_pars_vertex:um,normal_vertex:fm,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:mm,clearcoat_pars_fragment:gm,iridescence_pars_fragment:xm,opaque_fragment:vm,packing:_m,premultiplied_alpha_fragment:ym,project_vertex:Mm,dithering_fragment:Sm,dithering_pars_fragment:bm,roughnessmap_fragment:wm,roughnessmap_pars_fragment:Tm,shadowmap_pars_fragment:Am,shadowmap_pars_vertex:Em,shadowmap_vertex:Rm,shadowmask_pars_fragment:Cm,skinbase_vertex:Pm,skinning_pars_vertex:Im,skinning_vertex:Lm,skinnormal_vertex:Dm,specularmap_fragment:Nm,specularmap_pars_fragment:Fm,tonemapping_fragment:Um,tonemapping_pars_fragment:Om,transmission_fragment:Bm,transmission_pars_fragment:zm,uv_pars_fragment:km,uv_pars_vertex:Vm,uv_vertex:Gm,worldpos_vertex:Hm,background_vert:Wm,background_frag:Xm,backgroundCube_vert:qm,backgroundCube_frag:Ym,cube_vert:Zm,cube_frag:Jm,depth_vert:Km,depth_frag:$m,distance_vert:jm,distance_frag:Qm,equirect_vert:t0,equirect_frag:e0,linedashed_vert:n0,linedashed_frag:i0,meshbasic_vert:s0,meshbasic_frag:r0,meshlambert_vert:o0,meshlambert_frag:a0,meshmatcap_vert:l0,meshmatcap_frag:c0,meshnormal_vert:h0,meshnormal_frag:u0,meshphong_vert:f0,meshphong_frag:d0,meshphysical_vert:p0,meshphysical_frag:m0,meshtoon_vert:g0,meshtoon_frag:x0,points_vert:v0,points_frag:_0,shadow_vert:y0,shadow_frag:M0,sprite_vert:S0,sprite_frag:b0},Yr=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ar(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mn(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:ms});r.uniforms.tEquirect.value=e;let o=new Se(s,r),l=e.minFilter;return e.minFilter===Cn&&(e.minFilter=qe),new qs(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},sl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qs(1,10,null),this._boxMesh=new Se(new mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ni||t.mapping===Qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rl(i,t,e){return new Yr(i,{minFilter:Cn,generateMipmaps:t,type:tn,colorSpace:gr,depthBuffer:e})}function Qs(i,t,e){return new ke({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:on,blending:ms,depthTest:!1,depthWrite:!1})}function Fu(i){return Qs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uu(i){return Qs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var w0=256,Ou=256,T0=512,Yc=class{constructor(t){this._cubeMapGenerator=new sl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(el(6/r),16),w0),l=Math.min(2*o,Ou),a=2/l,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=rl(o,!1,!1),n.texture.minFilter=qe);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=A0());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/l),u.sourceSize.value=l,u.radius.value=o>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ni||t.mapping===Qi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(el(s),Ou),T0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function A0(){return Qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Bt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Mi={basic:{uniforms:Mn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Mn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Mn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Mn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Mn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new he(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Mn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Mn([Bt.points,Bt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Mn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Mn([Bt.common,Bt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Mn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Mn([Bt.sprite,Bt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:Mn([Bt.common,Bt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:Mn([Bt.lights,Bt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Mi.physical={uniforms:Mn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var nl={r:0,b:0,g:0},E0=new Ht,sf=new ce;sf.set(-1,0,0,0,1,0,0,0,1);function R0(i,t,e,n,s,r){let o=new he(0),l=s===!0?0:1,a,c,h=null,f=0,u=null,p=new WeakMap,g=null;function v(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Ni||x===Qi||x===Ur||x===Or)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=d(w):S=t.get(S)}return S}function d(w){let S=w.background,x=p.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(w,x));let M=w.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==M){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new Yc(i)),x.renderTarget=g.fromTexture(S,M,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function m(w){let S=!1,x=v(w);x===null?b(o,l):x&&x.isColor&&(b(x,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new Se(new mn(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:vs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E0.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sf),c.material.toneMapped=ye.getTransfer(x.colorSpace)!==Pe,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(a===void 0&&(a=new Se(new ti(2,2),new ke({name:"BackgroundMaterial",uniforms:vs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=x,a.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,a.material.toneMapped=ye.getTransfer(x.colorSpace)!==Pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),a.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(a.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),a.layers.enableAll(),w.unshift(a,a.geometry,a.material,0,0,null))}function b(w,S){w.getRGB(nl,Uc(i)),e.buffers.color.setClear(nl.r,nl.g,nl.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),l=S,b(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,b(o,l)},render:m,addToRenderList:y,dispose:_}}function C0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function l(A,O,C,F,k){let J=!1,$=f(A,F,C,O);r!==$&&(r=$,c(r.object)),J=p(A,F,C,k),J&&g(A,F,C,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,_(A,O,C,F),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function a(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function f(A,O,C,F){let k=F.wireframe===!0,J=n[O.id];J===void 0&&(J={},n[O.id]=J);let $=A.isInstancedMesh===!0?A.id:0,U=J[$];U===void 0&&(U={},J[$]=U);let D=U[C.id];D===void 0&&(D={},U[C.id]=D);let L=D[k];return L===void 0&&(L=u(a()),D[k]=L),L}function u(A){let O=[],C=[],F=[];for(let k=0;k<e;k++)O[k]=0,C[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:C,attributeDivisors:F,object:A,attributes:{},index:null}}function p(A,O,C,F){let k=r.attributes,J=O.attributes,$=0,U=C.getAttributes();for(let D in U)if(U[D].location>=0){let G=k[D],Z=J[D];if(Z===void 0&&(D==="instanceMatrix"&&A.instanceMatrix&&(Z=A.instanceMatrix),D==="instanceColor"&&A.instanceColor&&(Z=A.instanceColor)),G===void 0||G.attribute!==Z||Z&&G.data!==Z.data)return!0;$++}return r.attributesNum!==$||r.index!==F}function g(A,O,C,F){let k={},J=O.attributes,$=0,U=C.getAttributes();for(let D in U)if(U[D].location>=0){let G=J[D];G===void 0&&(D==="instanceMatrix"&&A.instanceMatrix&&(G=A.instanceMatrix),D==="instanceColor"&&A.instanceColor&&(G=A.instanceColor));let Z={};Z.attribute=G,G&&G.data&&(Z.data=G.data),k[D]=Z,$++}r.attributes=k,r.attributesNum=$,r.index=F}function v(){let A=r.newAttributes;for(let O=0,C=A.length;O<C;O++)A[O]=0}function d(A){m(A,0)}function m(A,O){let C=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;C[A]=1,F[A]===0&&(i.enableVertexAttribArray(A),F[A]=1),k[A]!==O&&(i.vertexAttribDivisor(A,O),k[A]=O)}function y(){let A=r.newAttributes,O=r.enabledAttributes;for(let C=0,F=O.length;C<F;C++)O[C]!==A[C]&&(i.disableVertexAttribArray(C),O[C]=0)}function b(A,O,C,F,k,J,$){$===!0?i.vertexAttribIPointer(A,O,C,k,J):i.vertexAttribPointer(A,O,C,F,k,J)}function _(A,O,C,F){v();let k=F.attributes,J=C.getAttributes(),$=O.defaultAttributeValues;for(let U in J){let D=J[U];if(D.location>=0){let L=k[U];if(L===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(L=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(L=A.instanceColor)),L!==void 0){let G=L.normalized,Z=L.itemSize,rt=t.get(L);if(rt===void 0)continue;let E=rt.buffer,X=rt.type,q=rt.bytesPerElement,j=X===i.INT||X===i.UNSIGNED_INT||L.gpuType===xa;if(L.isInterleavedBufferAttribute){let tt=L.data,dt=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,yt=L.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let At=0;At<D.locationSize;At++)m(D.location+At,tt.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let At=0;At<D.locationSize;At++)d(D.location+At);i.bindBuffer(i.ARRAY_BUFFER,E);for(let At=0;At<D.locationSize;At++)b(D.location+At,Z/D.locationSize,X,G,dt*q,(yt+Z/D.locationSize*At)*q,j)}else{if(L.isInstancedBufferAttribute){for(let tt=0;tt<D.locationSize;tt++)m(D.location+tt,L.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let tt=0;tt<D.locationSize;tt++)d(D.location+tt);i.bindBuffer(i.ARRAY_BUFFER,E);for(let tt=0;tt<D.locationSize;tt++)b(D.location+tt,Z/D.locationSize,X,G,Z*q,Z/D.locationSize*tt*q,j)}}else if($!==void 0){let G=$[U];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(D.location,G);break;case 3:i.vertexAttrib3fv(D.location,G);break;case 4:i.vertexAttrib4fv(D.location,G);break;default:i.vertexAttrib1fv(D.location,G)}}}}y()}function w(){R();for(let A in n){let O=n[A];for(let C in O){let F=O[C];for(let k in F){let J=F[k];for(let $ in J)h(J[$].object),delete J[$];delete F[k]}}delete n[A]}}function S(A){if(n[A.id]===void 0)return;let O=n[A.id];for(let C in O){let F=O[C];for(let k in F){let J=F[k];for(let $ in J)h(J[$].object),delete J[$];delete F[k]}}delete n[A.id]}function x(A){for(let O in n){let C=n[O];for(let F in C){let k=C[F];if(k[A.id]===void 0)continue;let J=k[A.id];for(let $ in J)h(J[$].object),delete J[$];delete k[A.id]}}}function M(A){for(let O in n){let C=n[O],F=A.isInstancedMesh===!0?A.id:0,k=C[F];if(k!==void 0){for(let J in k){let $=k[J];for(let U in $)h($[U].object),delete $[U];delete k[J]}delete C[F],Object.keys(C).length===0&&delete n[O]}}}function R(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:R,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:d,disableUnusedAttributes:y}}function P0(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),e.update(c,n,h))}function l(a,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function I0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Pn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let M=x===tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==gn&&x!==kn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,maxSamples:w,samples:S}}function L0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new On,l=new ce,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,v=f.clipIntersection,d=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let y=r?0:n,b=y*4,_=m.clippingState||null;a.value=_,_=h(g,u,b,p);for(let w=0;w!==b;++w)_[w]=e[w];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){let v=f!==null?f.length:0,d=null;if(v!==0){if(d=a.value,g!==!0||d===null){let m=p+v*4,y=u.matrixWorldInverse;l.getNormalMatrix(y),(d===null||d.length<m)&&(d=new Float32Array(m));for(let b=0,_=p;b!==v;++b,_+=4)o.copy(f[b]).applyMatrix4(y,l),o.normal.toArray(d,_),d[_+3]=o.constant}a.value=d,a.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}var Bu=256,D0=3,N0=20,rf=256,of=16,F0=3,U0=new W,O0=new he,js=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=U0}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=a.autoClear,u=a.autoClearColor,p=a.autoClearDepth,g=a.autoClearStencil,v=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,v===null&&(t.background=a.getClearColor(O0));let d=new qs(n,s,h);return d.position.copy(l),d.update(a,t),a.autoClear=f,a.autoClearColor=u,a.autoClearDepth=p,a.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bu,el(t))}_fromTexture(t,e){t.mapping===Ni||t.mapping===Qi?this._setSize(t.image.length===0?Bu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=rl(t,!1,!1),n=Math.log2(t)-D0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=B0(),this._integrationMaterial=z0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/of);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-F0)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(rf*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=k0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function B0(){return Qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rf}u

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
	`)}function z0(){return Qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:of}},`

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
	`)}function k0(){return Qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N0}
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
	`)}function V0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ur||p===Or)if(t.has(u)){let g=t.get(u).texture;return l(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new Yr(g.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),l(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Ur||p===Or,v=p===Ni||p===Qi;if(g||v){let d=e.get(u),m=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new js(i)),d=g?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let y=u.image;return g&&y&&y.height>0||v&&y&&a(y)?(n===null&&(n=new js(i)),d=g?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function l(u,p){return p===Ur?u.mapping=Ni:p===Or&&(u.mapping=Qi),u}function a(u){let p=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function G0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&di("WebGLRenderer: "+n+" extension not supported."),s}}}function H0(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function l(g){a(g.target)}function a(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",l),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let d in v)t.update(v[d],i.ARRAY_BUFFER)}function f(g){let v=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let y=v!==null?v.count:d.count-1,b=d.count>=65535?br:Sr,_=new b(Math.ceil(y/3)*6,1),w=_.array;if(v!==null){let x=v.array;m=v.version;for(let M=0,R=0;M<y;M+=3){let T=x[M+0],A=x[M+1],O=x[M+2];w[R++]=T,w[R++]=A,w[R++]=A,w[R++]=O,w[R++]=O,w[R++]=T}}else{m=d.version;for(let x=0,M=0;x<y;x+=3){let R=x+0,T=x+1,A=x+2;w[M++]=R,w[M++]=T,w[M++]=T,w[M++]=A,w[M++]=A,w[M++]=R}}_.version=m;let S=r.get(g);S&&t.remove(S),r.set(g,_)}function u(g){let v=r.get(g);if(v){let d=g.index;d!==null&&v.version<d.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let v=s[g].deref();v!==void 0&&a(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function W0(i,t,e){let n;function s(f){n=f}let r,o;function l(f){r=f.type,o=f.bytesPerElement}function a(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let v=0;for(let d=0;d<p;d++)v+=u[d];e.update(v,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function X0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:re("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function q0(i,t,e){let n=new WeakMap,s=new Fe;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==f){let R=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let _=l.attributes.position.count*b,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*w*4*f),x=new _r(S,_,w,f);x.type=kn,x.needsUpdate=!0;let M=b*4;for(let T=0;T<f;T++){let A=d[T],O=m[T],C=y[T],F=_*w*4*T;for(let k=0;k<A.count;k++){let J=k*M;p===!0&&(s.fromBufferAttribute(A,k),S[F+J+0]=s.x,S[F+J+1]=s.y,S[F+J+2]=s.z,S[F+J+3]=0),g===!0&&(s.fromBufferAttribute(O,k),S[F+J+4]=s.x,S[F+J+5]=s.y,S[F+J+6]=s.z,S[F+J+7]=0),v===!0&&(s.fromBufferAttribute(C,k),S[F+J+8]=s.x,S[F+J+9]=s.y,S[F+J+10]=s.z,S[F+J+11]=C.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new ee(_,w)},n.set(l,u),l.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=l.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",g),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Y0(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var Z0={[pc]:"LINEAR_TONE_MAPPING",[mc]:"REINHARD_TONE_MAPPING",[gc]:"CINEON_TONE_MAPPING",[xc]:"ACES_FILMIC_TONE_MAPPING",[_c]:"AGX_TONE_MAPPING",[yc]:"NEUTRAL_TONE_MAPPING",[vc]:"CUSTOM_TONE_MAPPING"};function J0(i,t,e,n,s,r){let o=new rn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new Me;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let f=new jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Se(h,f),p=new fs(-1,1,1,-1,0,1),g=null,v=null,d=!1,m,y=null,b=[],_=!1,w=performance.now();this.setSize=function(S,x){o.setSize(S,x),l!==null&&l.setSize(S,x),a!==null&&a.setSize(S,x);for(let M=0;M<b.length;M++){let R=b[M];R.setSize&&R.setSize(S,x)}},this.setEffects=function(S){b=S,_=b.length>0&&b[0].isRenderPass===!0;let x=o.width,M=o.height;b.length>0&&l===null&&(l=new rn(x,M,{type:tn,depthBuffer:!1,stencilBuffer:!1}),a=new rn(x,M,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&b.some(T=>T.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Qn(x,M),r===!0&&(c.format=vi,c.type=xs)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let T=0;T<b.length;T++){let A=b[T];A.setSize&&A.setSize(x,M),R&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(S,x){if(d||S.toneMapping===Xn&&b.length===0)return!1;if(y=x,x!==null){let M=x.width,R=x.height;(o.width!==M||o.height!==R)&&this.setSize(M,R)}return _===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=Xn,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=m,d=!0;let x=performance.now(),M=(x-w)/1e3;w=x;let R=o,T=l;for(let A=0;A<b.length;A++){let O=b[A];O.enabled!==!1&&(O.render(S,T,R,M),O.needsSwap!==!1&&(R=T,T=T===l?a:l))}if(g!==S.outputColorSpace||v!==S.toneMapping){g=S.outputColorSpace,v=S.toneMapping,f.defines={},ye.getTransfer(g)===Pe&&(f.defines.SRGB_TRANSFER="");let A=Z0[v];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(y),S.render(u,p),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var af=new En,lf=new Qn(1,1),cf=new Rr(1),hf=new _r,uf=new Zo,ff=new Ar,zu=[],ku=[],Vu=new Float32Array(16),Gu=new Float32Array(9),Hu=new Float32Array(4);function tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zu[s];if(r===void 0&&(r=new Float32Array(s),zu[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function al(i,t){let e=ku[t];e===void 0&&(e=new Int32Array(t),ku[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function K0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Hu.set(n),i.uniformMatrix2fv(this.addr,!1,Hu),sn(e,n)}}function eg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Gu.set(n),i.uniformMatrix3fv(this.addr,!1,Gu),sn(e,n)}}function ng(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Vu.set(n),i.uniformMatrix4fv(this.addr,!1,Vu),sn(e,n)}}function ig(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function ag(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function ll(i){return i.version===0&&(i.compareFunction=Lc,i.needsUpdate=!0),i}function ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ll(lf):r=af,e.setTexture2D(t||r,s)}function fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uf,s)}function dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ll(cf):r=ff,e.setTextureCube(t||r,s)}function pg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hf,s)}function mg(i){switch(i){case 5126:return K0;case 35664:return $0;case 35665:return j0;case 35666:return Q0;case 35674:return tg;case 35675:return eg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return og;case 5125:return ag;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return pg}}function gg(i,t){i.uniform1fv(this.addr,t)}function xg(i,t){let e=tr(t,this.size,2);i.uniform2fv(this.addr,e)}function vg(i,t){let e=tr(t,this.size,3);i.uniform3fv(this.addr,e)}function _g(i,t){let e=tr(t,this.size,4);i.uniform4fv(this.addr,e)}function yg(i,t){let e=tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Mg(i,t){let e=tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sg(i,t){let e=tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bg(i,t){i.uniform1iv(this.addr,t)}function wg(i,t){i.uniform2iv(this.addr,t)}function Tg(i,t){i.uniform3iv(this.addr,t)}function Ag(i,t){i.uniform4iv(this.addr,t)}function Eg(i,t){i.uniform1uiv(this.addr,t)}function Rg(i,t){i.uniform2uiv(this.addr,t)}function Cg(i,t){i.uniform3uiv(this.addr,t)}function Pg(i,t){i.uniform4uiv(this.addr,t)}function Ig(i,t,e){let n=this.cache,s=t.length,r=al(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ll(lf):o=af;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function Lg(i,t,e){let n=this.cache,s=t.length,r=al(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||uf,r[o])}function Dg(i,t,e){let n=this.cache,s=t.length,r=al(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ll(cf):o=ff;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function Ng(i,t,e){let n=this.cache,s=t.length,r=al(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hf,r[o])}function Fg(i){switch(i){case 5126:return gg;case 35664:return xg;case 35665:return vg;case 35666:return _g;case 35674:return yg;case 35675:return Mg;case 35676:return Sg;case 5124:case 35670:return bg;case 35667:case 35671:return wg;case 35668:case 35672:return Tg;case 35669:case 35673:return Ag;case 5125:return Eg;case 36294:return Rg;case 36295:return Cg;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ng}}var Zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mg(e.type)}},Jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fg(e.type)}},Kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Xc=/(\w+)(\])?(\[|\.)?/g;function Wu(i,t){i.seq.push(t),i.map[t.id]=t}function Ug(i,t,e){let n=i.name,s=n.length;for(Xc.lastIndex=0;;){let r=Xc.exec(n),o=Xc.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Wu(e,c===void 0?new Zc(l,i,t):new Jc(l,i,t));break}else{let f=e.map[l];f===void 0&&(f=new Kc(l),Wu(e,f)),e=f}}}var $s=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);Ug(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Xu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Og=37297,Bg=0;function zg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var qu=new ce;function kg(i){ye._getMatrix(qu,ye.workingColorSpace,i);let t=`mat3( ${qu.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case xr:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+zg(i.getShaderSource(t),l)}else return r}function Vg(i,t){let e=kg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Gg={[pc]:"Linear",[mc]:"Reinhard",[gc]:"Cineon",[xc]:"ACESFilmic",[_c]:"AgX",[yc]:"Neutral",[vc]:"Custom"};function Hg(i,t){let e=Gg[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var il=new W;function Wg(){ye.getLuminanceCoefficients(il);let i=il.x.toFixed(4),t=il.y.toFixed(4),e=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function qg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function qr(i){return i!==""}function Zu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ju(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(i){return i.replace(Zg,Jg)}function Jg(i,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $c(e)}var Kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ku(i){return i.replace(Kg,$g)}function $g(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $u(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var jg={[ps]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function Qg(i){return jg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tx={[Qi]:"ENVMAP_MODE_REFRACTION"};function ex(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":tx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nx={[dc]:"ENVMAP_BLENDING_MULTIPLY",[mu]:"ENVMAP_BLENDING_MIX",[gu]:"ENVMAP_BLENDING_ADD"};function ix(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":nx[i.combine]||"ENVMAP_BLENDING_NONE"}function sx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=Qg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ex(e),f=ix(e),u=Xg(e),p=qg(r),g=s.createProgram(),v,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(qr).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(qr).join(`
`),d.length>0&&(d+=`
`)):(v=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),d=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?xe.tonemapping_pars_fragment:"",e.toneMapping!==Xn?Hg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,Vg("linearToOutputTexel",e.outputColorSpace),Wg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qr).join(`
`)),o=$c(o),o=Zu(o,e),o=Ju(o,e),l=$c(l),l=Zu(l,e),l=Ju(l,e),o=Ku(o),l=Ku(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",e.glslVersion===Dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=m+v+o,b=m+d+l,_=Xu(s,s.VERTEX_SHADER,y),w=Xu(s,s.FRAGMENT_SHADER,b);s.attachShader(g,_),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(T){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(_)||"",C=s.getShaderInfoLog(w)||"",F=A.trim(),k=O.trim(),J=C.trim(),$=!0,U=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,w);else{let D=Yu(s,_,"vertex"),L=Yu(s,w,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+D+`
`+L)}else F!==""?oe("WebGLProgram: Program Info Log:",F):(k===""||J==="")&&(U=!1);U&&(T.diagnostics={runnable:$,programLog:F,vertexShader:{log:k,prefix:v},fragmentShader:{log:J,prefix:d}})}s.deleteShader(_),s.deleteShader(w),x=new $s(s,g),M=Yg(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,Og)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=w,this}var rx=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qc(t),e.set(t,n)),n}},Qc=class{constructor(t){this.id=rx++,this.code=t,this.usedTimes=0}};function ox(i){return i===_i||i===Gr||i===Hr}function ax(i,t,e,n,s,r){let o=new yr,l=new jc,a=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return a.add(x),x===0?"uv":`uv${x}`}function g(x,M,R,T,A,O){let C=T.fog,F=A.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=t.get(x.envMap||k,J),U=u[x.type],D=n.precision;x.precision!==null&&(D=n.getMaxPrecision(x.precision),D!==x.precision&&oe("WebGLProgram.getParameters:",x.precision,"not supported, using",D,"instead."));let L=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,G=L!==void 0?L.length:0,Z=0;F.morphAttributes.position!==void 0&&(Z=1),F.morphAttributes.normal!==void 0&&(Z=2),F.morphAttributes.color!==void 0&&(Z=3);let rt,E,X,q;if(U){let Nt=Mi[U];rt=Nt.vertexShader,E=Nt.fragmentShader}else{rt=x.vertexShader,E=x.fragmentShader;let Nt=l.getVertexShaderStage(x),zt=l.getFragmentShaderStage(x);l.update(x,Nt,zt),X=Nt.id,q=zt.id}let j=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),dt=A.isInstancedMesh===!0,yt=A.isBatchedMesh===!0,At=!!x.map,Wt=!!x.matcap,Xt=!!$,qt=Xt&&$.isPMREMTexture===!0,pe=!!x.aoMap,Et=!!x.lightMap,Mt=!!x.bumpMap&&x.wireframe===!1,Ot=!!x.normalMap,ne=!!x.displacementMap,Ue=!!x.emissiveMap,Ve=!!x.metalnessMap,je=!!x.roughnessMap,De=x.anisotropy>0,K=x.clearcoat>0,un=x.diffuseRoughness>0,Ce=x.dispersion>0,ut=x.retroreflectivity>0,Lt=x.iridescence>0,jt=x.sheen>0,Q=x.transmission>0,Vt=De&&!!x.anisotropyMap,B=K&&!!x.clearcoatMap,P=K&&!!x.clearcoatNormalMap,et=K&&!!x.clearcoatRoughnessMap,mt=un&&!!x.diffuseRoughnessMap,ft=Lt&&!!x.iridescenceMap,Rt=Lt&&!!x.iridescenceThicknessMap,wt=jt&&!!x.sheenColorMap,ot=jt&&!!x.sheenRoughnessMap,ct=!!x.specularMap,Ct=!!x.specularColorMap,Gt=!!x.specularIntensityMap,H=Q&&!!x.transmissionMap,at=Q&&!!x.thicknessMap,vt=!!x.gradientMap,Tt=!!x.alphaMap,It=x.alphaTest>0,Dt=!!x.alphaHash,ie=!!x.extensions,gt=Xn;x.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(gt=i.toneMapping);let de=qt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Jt={shaderID:U,shaderType:x.type,shaderName:x.name,vertexShader:rt,fragmentShader:E,defines:x.defines,customVertexShaderID:X,customFragmentShaderID:q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:D,batching:yt,batchingColor:yt&&A._colorsTexture!==null,instancing:dt,instancingColor:dt&&A.instanceColor!==null,instancingMorph:dt&&A.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:At,matcap:Wt,envMap:Xt,envMapMode:Xt&&$.mapping,envMapPMREM:qt,envMapMaxLod:qt?de.length-1:null,envMapSize:qt?de[0].width:null,aoMap:pe,lightMap:Et,bumpMap:Mt,normalMap:Ot,displacementMap:ne,emissiveMap:Ue,normalMapObjectSpace:Ot&&x.normalMapType===_u,normalMapTangentSpace:Ot&&x.normalMapType===Qa,packedNormalMap:Ot&&x.normalMapType===Qa&&ox(x.normalMap.format),metalnessMap:Ve,roughnessMap:je,anisotropy:De,anisotropyMap:Vt,clearcoat:K,clearcoatMap:B,clearcoatNormalMap:P,clearcoatRoughnessMap:et,diffuseRoughness:un,diffuseRoughnessMap:mt,dispersion:Ce,retroreflection:ut,iridescence:Lt,iridescenceMap:ft,iridescenceThicknessMap:Rt,sheen:jt,sheenColorMap:wt,sheenRoughnessMap:ot,specularMap:ct,specularColorMap:Ct,specularIntensityMap:Gt,transmission:Q,transmissionMap:H,thicknessMap:at,gradientMap:vt,opaque:x.transparent===!1&&x.blending===Zs&&x.alphaToCoverage===!1,alphaMap:Tt,alphaTest:It,alphaHash:Dt,combine:x.combine,mapUv:At&&p(x.map.channel),aoMapUv:pe&&p(x.aoMap.channel),lightMapUv:Et&&p(x.lightMap.channel),bumpMapUv:Mt&&p(x.bumpMap.channel),normalMapUv:Ot&&p(x.normalMap.channel),displacementMapUv:ne&&p(x.displacementMap.channel),emissiveMapUv:Ue&&p(x.emissiveMap.channel),metalnessMapUv:Ve&&p(x.metalnessMap.channel),roughnessMapUv:je&&p(x.roughnessMap.channel),anisotropyMapUv:Vt&&p(x.anisotropyMap.channel),clearcoatMapUv:B&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:P&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ot&&p(x.sheenRoughnessMap.channel),specularMapUv:ct&&p(x.specularMap.channel),specularColorMapUv:Ct&&p(x.specularColorMap.channel),specularIntensityMapUv:Gt&&p(x.specularIntensityMap.channel),transmissionMapUv:H&&p(x.transmissionMap.channel),thicknessMapUv:at&&p(x.thicknessMap.channel),alphaMapUv:Tt&&p(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ot||De),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!F.attributes.uv&&(At||Tt),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Ot===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:tt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:Z,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:At&&x.map.isVideoTexture===!0&&ye.getTransfer(x.map.colorSpace)===Pe,decodeVideoTextureEmissive:Ue&&x.emissiveMap.isVideoTexture===!0&&ye.getTransfer(x.emissiveMap.colorSpace)===Pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ze,flipSided:x.side===on,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||yt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Jt.vertexUv1s=a.has(1),Jt.vertexUv2s=a.has(2),Jt.vertexUv3s=a.has(3),a.clear(),Jt}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)M.push(R),M.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(d(M,x),m(M,x)),M.push(x.customProgramCacheKey),M.join()}function d(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let M=u[x.type],R;if(M){let T=Mi[M];R=Lu.clone(T.uniforms)}else R=x.uniforms;return R}function b(x,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new sx(i,M,x,s),c.push(R),h.set(M,R)),R}function _(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){l.remove(x)}function S(){l.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:b,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:S}}function lx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function cx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ju(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,g,v,d,m){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:p,material:g,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:d,group:m},i[t]=y):(y.id=u.id,y.object=u,y.geometry=p,y.material=g,y.materialVariant=o(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=d,y.group=m),t++,y}function a(u,p,g,v,d,m,y){y.reversedDepth===!0&&(d=-d);let b=l(u,p,g,v,d,m);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):e.push(b)}function c(u,p,g,v,d,m){let y=l(u,p,g,v,d,m);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,p){e.length>1&&e.sort(u||cx),n.length>1&&n.sort(p||ju),s.length>1&&s.sort(p||ju)}function f(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:f,sort:h}}function hx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Qu,i.set(n,[o])):s>=r.length?(o=new Qu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new he};break;case"SpotLight":e={position:new W,direction:new W,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function fx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dx=0;function px(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mx(i){let t=new ux,e=fx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new Ht,o=new Ht;function l(c){let h=0,f=0,u=0,p=0,g=0,v=0,d=0,m=0,y=0,b=0,_=0,w=0,S=0,x=0,M=0,R=0;c.sort(px);for(let A=0,O=c.length;A<O;A++){let C=c[A],F=C.color,k=C.intensity,J=C.distance,$=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===_i?$=C.shadow.map.texture:$=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=F.r*k,f+=F.g*k,u+=F.b*k;else if(C.isSunLight){let U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let D=C.shadow,L=e.get(C);L.shadowIntensity=D.intensity,L.shadowBias=D.bias,L.shadowNormalBias=D.normalBias,L.shadowRadius=D.radius,L.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[g]=L,n.sunShadowMap[g]=$;let G=D.getViewportCount();for(let Z=0;Z<G;Z++)n.sunShadowMatrix[v+Z]=D.getMatrix(Z),n.sunShadowCascade[v+Z]=D._cascadeData[Z];v+=G,g++}n.sun[p]=U,p++}else if(C.isDirectionalLight){let U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let D=C.shadow,L=e.get(C);L.shadowIntensity=D.intensity,L.shadowBias=D.bias,L.shadowNormalBias=D.normalBias,L.shadowRadius=D.radius,L.shadowMapSize=D.mapSize,n.directionalShadow[d]=L,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=C.shadow.matrix,w++}n.directional[d]=U,d++}else if(C.isSpotLight){let U=t.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(F).multiplyScalar(k),U.distance=J,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,n.spot[y]=U;let D=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,D.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[y]=D.matrix,C.castShadow){let L=e.get(C);L.shadowIntensity=D.intensity,L.shadowBias=D.bias,L.shadowNormalBias=D.normalBias,L.shadowRadius=D.radius,L.shadowMapSize=D.mapSize,n.spotShadow[y]=L,n.spotShadowMap[y]=$,x++}y++}else if(C.isRectAreaLight){let U=t.get(C);U.color.copy(F).multiplyScalar(k),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),n.rectArea[b]=U,b++}else if(C.isPointLight){let U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let D=C.shadow,L=e.get(C);L.shadowIntensity=D.intensity,L.shadowBias=D.bias,L.shadowNormalBias=D.normalBias,L.shadowRadius=D.radius,L.shadowMapSize=D.mapSize,L.shadowCameraNear=D.camera.near,L.shadowCameraFar=D.camera.far,n.pointShadow[m]=L,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=C.shadow.matrix,S++}n.point[m]=U,m++}else if(C.isHemisphereLight){let U=t.get(C);U.skyColor.copy(C.color).multiplyScalar(k),U.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[_]=U,_++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.sunLength!==p||T.directionalLength!==d||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==b||T.hemiLength!==_||T.numSunShadows!==g||T.numDirectionalShadows!==w||T.numPointShadows!==S||T.numSpotShadows!==x||T.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=d,n.spot.length=y,n.rectArea.length=b,n.point.length=m,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,T.sunLength=p,T.directionalLength=d,T.pointLength=m,T.spotLength=y,T.rectAreaLength=b,T.hemiLength=_,T.numSunShadows=g,T.numDirectionalShadows=w,T.numPointShadows=S,T.numSpotShadows=x,T.numSpotMaps=M,n.version=dx++)}function a(c,h){let f=0,u=0,p=0,g=0,v=0,d=0,m=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let _=c[y];if(_.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),f++}else if(_.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(_.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let w=n.hemi[d];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),d++}}}return{setup:l,setupView:a,state:n}}function tf(i){let t=new mx(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){n.push(f)}function a(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function gx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new tf(i),t.set(s,[l])):r>=o.length?(l=new tf(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vx=`uniform sampler2D shadow_pass;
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
}`,_x=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],yx=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],ef=new Ht,Xr=new W,qc=new W;function Mx(i,t,e){let n=new Yi,s=new ee,r=new ee,o=new Fe,l=new Xs,a=new Qo,c={},h=e.maxTextureSize,f={[xi]:on,[on]:xi,[ze]:ze},u=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:xx,fragmentShader:vx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Me;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Se(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ps;let m=this.type;this.render=function(S,x,M){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===jh&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ps);let R=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ms),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let C=m!==this.type;C&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(k=>k.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,k=S.length;F<k;F++){let J=S[F],$=J.shadow;if($===void 0){oe("WebGLShadowMap:",J,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let U=$.getFrameExtents();s.multiply(U),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,$.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=D,$.map===null||C===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Ys){if(J.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new rn(s.x,s.y,{format:_i,type:tn,minFilter:qe,magFilter:qe,generateMipmaps:!1}),$.map.texture.name=J.name+".shadowMap",$.map.depthTexture=new Qn(s.x,s.y,kn),$.map.depthTexture.name=J.name+".shadowMapDepth",$.map.depthTexture.format=pi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ze,$.map.depthTexture.magFilter=Ze}else J.isPointLight?($.map=new Yr(s.x),$.map.depthTexture=new Rr(s.x,zn)):($.map=new rn(s.x,s.y),$.map.depthTexture=new Qn(s.x,s.y,zn)),$.map.depthTexture.name=J.name+".shadowMap",$.map.depthTexture.format=pi,this.type===ps?($.map.depthTexture.compareFunction=D?Ic:Pc,$.map.depthTexture.minFilter=qe,$.map.depthTexture.magFilter=qe):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ze,$.map.depthTexture.magFilter=Ze);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let L=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();J.isPointLight!==!0&&$.updateMatrices(J,M);let G=($.camera.layers.mask&4294967294)!==0?$.camera.layers:M.layers;for(let Z=0;Z<L;Z++){let rt=$.getCamera(Z);if(J.isPointLight){let E=$.camera,X=$.matrix,q=J.distance||E.far;q!==E.far&&(E.far=q,E.updateProjectionMatrix()),Xr.setFromMatrixPosition(J.matrixWorld),E.position.copy(Xr),qc.copy(E.position),qc.add(_x[Z]),E.up.copy(yx[Z]),E.lookAt(qc),E.updateMatrixWorld(),X.makeTranslation(-Xr.x,-Xr.y,-Xr.z),ef.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),$._frustum.setFromProjectionMatrix(ef,E.coordinateSystem,E.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Z),i.clear();else{Z===0&&(i.setRenderTarget($.map),i.clear());let E=$.getViewport(Z);o.set(r.x*E.x,r.y*E.y,r.x*E.z,r.y*E.w),O.viewport(o)}n=$.getFrustum(Z),_(x,M,rt,J,G,this.type)}$.isPointLightShadow!==!0&&this.type===Ys&&y($,M),$.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(R,T,A)};function y(S,x){let M=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new rn(s.x,s.y,{format:_i,type:tn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,M,u,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,M,p,v,null)}function b(S,x,M,R){let T=null,A=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)T=A;else if(T=M.isPointLight===!0?a:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=T.uuid,C=x.uuid,F=c[O];F===void 0&&(F={},c[O]=F);let k=F[C];k===void 0&&(k=T.clone(),F[C]=k,x.addEventListener("dispose",w)),T=k}if(T.visible=x.visible,T.wireframe=x.wireframe,R===Ys?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:f[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let O=i.properties.get(T);O.light=M}return T}function _(S,x,M,R,T,A){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===Ys)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let F=t.update(S),k=S.material;if(Array.isArray(k)){let J=F.groups;for(let $=0,U=J.length;$<U;$++){let D=J[$],L=k[D.materialIndex];if(L&&L.visible){let G=b(S,L,R,A);S.onBeforeShadow(i,S,x,M,F,G,D),i.renderBufferDirect(M,null,F,G,S,D),S.onAfterShadow(i,S,x,M,F,G,D)}}}else if(k.visible){let J=b(S,k,R,A);S.onBeforeShadow(i,S,x,M,F,J,null),i.renderBufferDirect(M,null,F,J,S,null),S.onAfterShadow(i,S,x,M,F,J,null)}}let C=S.children;for(let F=0,k=C.length;F<k;F++)_(C[F],x,M,R,T,A)}function w(S){S.target.removeEventListener("dispose",w);for(let M in c){let R=c[M],T=S.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function Sx(i,t){function e(){let H=!1,at=new Fe,vt=null,Tt=new Fe(0,0,0,0);return{setMask:function(It){vt!==It&&!H&&(i.colorMask(It,It,It,It),vt=It)},setLocked:function(It){H=It},setClear:function(It,Dt,ie,gt,de){de===!0&&(It*=gt,Dt*=gt,ie*=gt),at.set(It,Dt,ie,gt),Tt.equals(at)===!1&&(i.clearColor(It,Dt,ie,gt),Tt.copy(at))},reset:function(){H=!1,vt=null,Tt.set(-1,0,0,0)}}}function n(){let H=!1,at=!1,vt=null,Tt=null,It=null;return{setReversed:function(Dt){if(at!==Dt){let ie=t.get("EXT_clip_control");Dt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),at=Dt;let gt=It;It=null,this.setClear(gt)}},getReversed:function(){return at},setTest:function(Dt){Dt?tt(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Dt){vt!==Dt&&!H&&(i.depthMask(Dt),vt=Dt)},setFunc:function(Dt){if(at&&(Dt=Pu[Dt]),Tt!==Dt){switch(Dt){case Uo:i.depthFunc(i.NEVER);break;case Oo:i.depthFunc(i.ALWAYS);break;case Bo:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case zo:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case Vo:i.depthFunc(i.GREATER);break;case Go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=Dt}},setLocked:function(Dt){H=Dt},setClear:function(Dt){It!==Dt&&(It=Dt,at&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){H=!1,vt=null,Tt=null,It=null,at=!1}}}function s(){let H=!1,at=null,vt=null,Tt=null,It=null,Dt=null,ie=null,gt=null,de=null;return{setTest:function(Jt){H||(Jt?tt(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(Jt){at!==Jt&&!H&&(i.stencilMask(Jt),at=Jt)},setFunc:function(Jt,Nt,zt){(vt!==Jt||Tt!==Nt||It!==zt)&&(i.stencilFunc(Jt,Nt,zt),vt=Jt,Tt=Nt,It=zt)},setOp:function(Jt,Nt,zt){(Dt!==Jt||ie!==Nt||gt!==zt)&&(i.stencilOp(Jt,Nt,zt),Dt=Jt,ie=Nt,gt=zt)},setLocked:function(Jt){H=Jt},setClear:function(Jt){de!==Jt&&(i.clearStencil(Jt),de=Jt)},reset:function(){H=!1,at=null,vt=null,Tt=null,It=null,Dt=null,ie=null,gt=null,de=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,h={},f={},u={},p=new WeakMap,g=[],v=null,d=!1,m=null,y=null,b=null,_=null,w=null,S=null,x=null,M=new he(0,0,0),R=0,T=!1,A=null,O=null,C=null,F=null,k=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,U=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(D)[1]),$=U>=1):D.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),$=U>=2);let L=null,G={},Z=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),E=new Fe().fromArray(Z),X=new Fe().fromArray(rt);function q(H,at,vt,Tt){let It=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(H,Dt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<vt;ie++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(at+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Dt}let j={};j[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),tt(i.DEPTH_TEST),o.setFunc(Bs),Ot(!1),ne(cc),tt(i.CULL_FACE),Et(ms);function tt(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function dt(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function yt(H,at){return H===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===at&&u[i.READ_FRAMEBUFFER]===at?!1:(i.bindFramebuffer(i.FRAMEBUFFER,at),u[i.DRAW_FRAMEBUFFER]=at,u[i.READ_FRAMEBUFFER]=at,!0):u[H]===at?!1:(i.bindFramebuffer(H,at),u[H]=at,!0)}function At(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),u[H]||null}function Wt(H,at){let vt=g,Tt=!1;if(H){vt=p.get(at),vt===void 0&&(vt=[],p.set(at,vt));let It=H.textures;if(vt.length!==It.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,ie=It.length;Dt<ie;Dt++)vt[Dt]=i.COLOR_ATTACHMENT0+Dt;vt.length=It.length,Tt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(vt)}function Xt(H){return v!==H?(i.useProgram(H),v=H,!0):!1}let qt={[gs]:i.FUNC_ADD,[Qh]:i.FUNC_SUBTRACT,[tu]:i.FUNC_REVERSE_SUBTRACT};qt[eu]=i.MIN,qt[nu]=i.MAX;let pe={[iu]:i.ZERO,[ma]:i.ONE,[su]:i.SRC_COLOR,[fc]:i.SRC_ALPHA,[hu]:i.SRC_ALPHA_SATURATE,[lu]:i.DST_COLOR,[ou]:i.DST_ALPHA,[ru]:i.ONE_MINUS_SRC_COLOR,[Fr]:i.ONE_MINUS_SRC_ALPHA,[cu]:i.ONE_MINUS_DST_COLOR,[au]:i.ONE_MINUS_DST_ALPHA,[uu]:i.CONSTANT_COLOR,[fu]:i.ONE_MINUS_CONSTANT_COLOR,[du]:i.CONSTANT_ALPHA,[pu]:i.ONE_MINUS_CONSTANT_ALPHA};function Et(H,at,vt,Tt,It,Dt,ie,gt,de,Jt){if(H===ms){d===!0&&(dt(i.BLEND),d=!1);return}if(d===!1&&(tt(i.BLEND),d=!0),H!==pa){if(H!==m||Jt!==T){if((y!==gs||w!==gs)&&(i.blendEquation(i.FUNC_ADD),y=gs,w=gs),Jt)switch(H){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFunc(i.ONE,i.ONE);break;case hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",H);break}else switch(H){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hc:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uc:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",H);break}b=null,_=null,S=null,x=null,M.set(0,0,0),R=0,m=H,T=Jt}return}It=It||at,Dt=Dt||vt,ie=ie||Tt,(at!==y||It!==w)&&(i.blendEquationSeparate(qt[at],qt[It]),y=at,w=It),(vt!==b||Tt!==_||Dt!==S||ie!==x)&&(i.blendFuncSeparate(pe[vt],pe[Tt],pe[Dt],pe[ie]),b=vt,_=Tt,S=Dt,x=ie),(gt.equals(M)===!1||de!==R)&&(i.blendColor(gt.r,gt.g,gt.b,de),M.copy(gt),R=de),m=H,T=!1}function Mt(H,at){H.side===ze?dt(i.CULL_FACE):tt(i.CULL_FACE);let vt=H.side===on;at&&(vt=!vt),Ot(vt),H.blending===Zs&&H.transparent===!1?Et(ms):Et(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Tt=H.stencilWrite;l.setTest(Tt),Tt&&(l.setMask(H.stencilWriteMask),l.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),l.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ve(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(H){A!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),A=H)}function ne(H){H!==Kh?(tt(i.CULL_FACE),H!==O&&(H===cc?i.cullFace(i.BACK):H===$h?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),O=H}function Ue(H){H!==C&&($&&i.lineWidth(H),C=H)}function Ve(H,at,vt){H?(tt(i.POLYGON_OFFSET_FILL),(F!==at||k!==vt)&&(F=at,k=vt,o.getReversed()&&(at=-at,vt=-vt),i.polygonOffset(at,vt))):dt(i.POLYGON_OFFSET_FILL)}function je(H){H?tt(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function De(H){H===void 0&&(H=i.TEXTURE0+J-1),L!==H&&(i.activeTexture(H),L=H)}function K(H,at,vt){vt===void 0&&(L===null?vt=i.TEXTURE0+J-1:vt=L);let Tt=G[vt];Tt===void 0&&(Tt={type:void 0,texture:void 0},G[vt]=Tt),(Tt.type!==H||Tt.texture!==at)&&(L!==vt&&(i.activeTexture(vt),L=vt),i.bindTexture(H,at||j[H]),Tt.type=H,Tt.texture=at)}function un(){let H=G[L];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Ce(){try{i.compressedTexImage2D(...arguments)}catch(H){re("WebGLState:",H)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(H){re("WebGLState:",H)}}function Lt(){try{i.texSubImage2D(...arguments)}catch(H){re("WebGLState:",H)}}function jt(){try{i.texSubImage3D(...arguments)}catch(H){re("WebGLState:",H)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(H){re("WebGLState:",H)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){re("WebGLState:",H)}}function B(){try{i.texStorage2D(...arguments)}catch(H){re("WebGLState:",H)}}function P(){try{i.texStorage3D(...arguments)}catch(H){re("WebGLState:",H)}}function et(){try{i.texImage2D(...arguments)}catch(H){re("WebGLState:",H)}}function mt(){try{i.texImage3D(...arguments)}catch(H){re("WebGLState:",H)}}function ft(H){return f[H]!==void 0?f[H]:i.getParameter(H)}function Rt(H,at){f[H]!==at&&(i.pixelStorei(H,at),f[H]=at)}function wt(H){E.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),E.copy(H))}function ot(H){X.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),X.copy(H))}function ct(H,at){let vt=c.get(at);vt===void 0&&(vt=new WeakMap,c.set(at,vt));let Tt=vt.get(H);Tt===void 0&&(Tt=i.getUniformBlockIndex(at,H.name),i.uniformBlockBinding(at,Tt,Tt),vt.set(H,Tt))}function Ct(H,at,vt){let It=c.get(at).get(H);a[It]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,vt),a[It]=vt)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},L=null,G={},u={},a={},p=new WeakMap,g=[],v=null,d=!1,m=null,y=null,b=null,_=null,w=null,S=null,x=null,M=new he(0,0,0),R=0,T=!1,A=null,O=null,C=null,F=null,k=null,E.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:tt,disable:dt,bindFramebuffer:yt,getBoundFramebuffer:At,drawBuffers:Wt,useProgram:Xt,setBlending:Et,setMaterial:Mt,setFlipSided:Ot,setCullFace:ne,setLineWidth:Ue,setPolygonOffset:Ve,setScissorTest:je,activeTexture:De,bindTexture:K,unbindTexture:un,compressedTexImage2D:Ce,compressedTexImage3D:ut,texImage2D:et,texImage3D:mt,pixelStorei:Rt,getParameter:ft,updateUBOMapping:ct,uniformBlockBinding:Ct,texStorage2D:B,texStorage3D:P,texSubImage2D:Lt,texSubImage3D:jt,compressedTexSubImage2D:Q,compressedTexSubImage3D:Vt,scissor:wt,viewport:ot,reset:Gt}}function bx(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,v=new FinalizationRegistry(B=>g.delete(B)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,P){return d?new OffscreenCanvas(B,P):vr("canvas")}function y(B,P,et){let mt=1,ft=Vt(B);if((ft.width>et||ft.height>et)&&(mt=et/Math.max(ft.width,ft.height)),mt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Rt=Math.floor(mt*ft.width),wt=Math.floor(mt*ft.height);u===void 0&&(u=m(Rt,wt));let ot=P?m(Rt,wt):u;return ot.width=Rt,ot.height=wt,ot.getContext("2d").drawImage(B,0,0,Rt,wt),oe("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Rt+"x"+wt+")."),ot}else return"data"in B&&oe("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),B;return B}function b(B){return B.type===kn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function _(B){i.generateMipmap(B)}function w(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(B,P,et,mt,ft,Rt=!1){if(B!==null){if(i[B]!==void 0)return i[B];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let wt;mt&&(wt=t.get("EXT_texture_norm16"),wt||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=P;if(P===i.RED&&(et===i.FLOAT&&(ot=i.R32F),et===i.HALF_FLOAT&&(ot=i.R16F),et===i.UNSIGNED_BYTE&&(ot=i.R8),et===i.UNSIGNED_SHORT&&wt&&(ot=wt.R16_EXT),et===i.SHORT&&wt&&(ot=wt.R16_SNORM_EXT)),P===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(ot=i.R8UI),et===i.UNSIGNED_SHORT&&(ot=i.R16UI),et===i.UNSIGNED_INT&&(ot=i.R32UI),et===i.BYTE&&(ot=i.R8I),et===i.SHORT&&(ot=i.R16I),et===i.INT&&(ot=i.R32I)),P===i.RG&&(et===i.FLOAT&&(ot=i.RG32F),et===i.HALF_FLOAT&&(ot=i.RG16F),et===i.UNSIGNED_BYTE&&(ot=i.RG8),et===i.UNSIGNED_SHORT&&wt&&(ot=wt.RG16_EXT),et===i.SHORT&&wt&&(ot=wt.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(ot=i.RG8UI),et===i.UNSIGNED_SHORT&&(ot=i.RG16UI),et===i.UNSIGNED_INT&&(ot=i.RG32UI),et===i.BYTE&&(ot=i.RG8I),et===i.SHORT&&(ot=i.RG16I),et===i.INT&&(ot=i.RG32I)),P===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),et===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),et===i.UNSIGNED_INT&&(ot=i.RGB32UI),et===i.BYTE&&(ot=i.RGB8I),et===i.SHORT&&(ot=i.RGB16I),et===i.INT&&(ot=i.RGB32I)),P===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),et===i.UNSIGNED_INT&&(ot=i.RGBA32UI),et===i.BYTE&&(ot=i.RGBA8I),et===i.SHORT&&(ot=i.RGBA16I),et===i.INT&&(ot=i.RGBA32I)),P===i.RGB&&(et===i.UNSIGNED_SHORT&&wt&&(ot=wt.RGB16_EXT),et===i.SHORT&&wt&&(ot=wt.RGB16_SNORM_EXT),et===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),et===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),P===i.RGBA){let ct=Rt?xr:ye.getTransfer(ft);et===i.FLOAT&&(ot=i.RGBA32F),et===i.HALF_FLOAT&&(ot=i.RGBA16F),et===i.UNSIGNED_BYTE&&(ot=ct===Pe?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT&&wt&&(ot=wt.RGBA16_EXT),et===i.SHORT&&wt&&(ot=wt.RGBA16_SNORM_EXT),et===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function x(B,P){let et;return B?P===null||P===zn||P===xs?et=i.DEPTH24_STENCIL8:P===kn?et=i.DEPTH32F_STENCIL8:P===Js&&(et=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===zn||P===xs?et=i.DEPTH_COMPONENT24:P===kn?et=i.DEPTH_COMPONENT32F:P===Js&&(et=i.DEPTH_COMPONENT16),et}function M(B,P){return b(B)===!0||B.isFramebufferTexture&&B.minFilter!==Ze&&B.minFilter!==qe?Math.log2(Math.max(P.width,P.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?P.mipmaps.length:1}function R(B){let P=new WeakRef(B);n.get(B).__ref=P,g.add(P),v.register(B,P,P)}function T(B){let P=n.get(B).__ref;P!==void 0&&(g.delete(P),v.unregister(P))}function A(B){C(B.target)}function O(B){F(B.target)}function C(B){B.removeEventListener("dispose",A),T(B),J(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&f.delete(B)}function F(B){B.removeEventListener("dispose",O),T(B),U(B)}function k(){for(let B of g){let P=B.deref();P!==void 0&&(P.isRenderTarget===!0?F(P):C(P))}g.clear(),f.clear()}function J(B){let P=n.get(B);if(P.__webglInit===void 0)return;let et=B.source,mt=p.get(et);if(mt){let ft=mt[P.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&$(B),Object.keys(mt).length===0&&p.delete(et)}n.remove(B)}function $(B){let P=n.get(B);i.deleteTexture(P.__webglTexture);let et=B.source,mt=p.get(et);delete mt[P.__cacheKey],o.memory.textures--}function U(B){let P=n.get(B);P.__depthDisposeCallback&&P.__depthDisposeCallback();let et=B.depthTexture;if(et&&et.renderTarget===B&&C(et),B.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(P.__webglFramebuffer[ft]))for(let Rt=0;Rt<P.__webglFramebuffer[ft].length;Rt++)i.deleteFramebuffer(P.__webglFramebuffer[ft][Rt]);else i.deleteFramebuffer(P.__webglFramebuffer[ft]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[ft])}else{if(Array.isArray(P.__webglFramebuffer))for(let ft=0;ft<P.__webglFramebuffer.length;ft++)i.deleteFramebuffer(P.__webglFramebuffer[ft]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ft=0;ft<P.__webglColorRenderbuffer.length;ft++)P.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[ft]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let mt=B.textures;for(let ft=0,Rt=mt.length;ft<Rt;ft++){let wt=n.get(mt[ft]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(mt[ft])}n.remove(B)}let D=0;function L(){D=0}function G(){return D}function Z(B){D=B}function rt(){let B=D;return B>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,B}function E(B){let P=[];return P.push(B.wrapS),P.push(B.wrapT),P.push(B.wrapR||0),P.push(B.magFilter),P.push(B.minFilter),P.push(B.anisotropy),P.push(B.internalFormat),P.push(B.format),P.push(B.type),P.push(B.generateMipmaps),P.push(B.mipmapsAutoUpdate),P.push(B.premultiplyAlpha),P.push(B.flipY),P.push(B.unpackAlignment),P.push(B.colorSpace),P.join()}function X(B,P){let et=n.get(B);if(B.isVideoTexture&&jt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&et.__version!==B.version){let mt=B.image;if(mt===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(et,B,P);return}}else B.isExternalTexture&&(et.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+P)}function q(B,P){let et=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&et.__version!==B.version){Et(et,B,P);return}else B.isExternalTexture&&(et.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+P)}function j(B,P){let et=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&et.__version!==B.version){Et(et,B,P);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+P)}function tt(B,P){let et=n.get(B);if(B.version>0&&et.__version!==B.version){Mt(et,B,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+P)}let dt={[us]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},yt={[Ze]:i.NEAREST,[ga]:i.NEAREST_MIPMAP_NEAREST,[Sc]:i.NEAREST_MIPMAP_LINEAR,[qe]:i.LINEAR,[xu]:i.LINEAR_MIPMAP_NEAREST,[Cn]:i.LINEAR_MIPMAP_LINEAR},At={[Mu]:i.NEVER,[Lc]:i.ALWAYS,[Su]:i.LESS,[Pc]:i.LEQUAL,[bu]:i.EQUAL,[Ic]:i.GEQUAL,[wu]:i.GREATER,[Tu]:i.NOTEQUAL};function Wt(B,P){let et=P.magFilter,mt=P.minFilter;if(P.type===kn&&P.format!==pi&&P.format!==vi&&t.has("OES_texture_float_linear")===!1&&((et!==Ze||mt!==Ze&&mt!==ga)&&di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),et=Ze,mt=mt!==Ze&&mt!==qe&&P.mipmaps.length>0?ga:Ze),i.texParameteri(B,i.TEXTURE_WRAP_S,dt[P.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,dt[P.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,dt[P.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,yt[et]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,yt[mt]),P.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,At[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Ze||P.minFilter!==Sc&&P.minFilter!==Cn||P.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Xt(B,P){let et=!1;B.__webglInit===void 0&&(B.__webglInit=!0,P.addEventListener("dispose",A),R(P));let mt=P.source,ft=p.get(mt);ft===void 0&&(ft={},p.set(mt,ft));let Rt=E(P);if(Rt!==B.__cacheKey){ft[Rt]===void 0&&(ft[Rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,et=!0),ft[Rt].usedTimes++;let wt=ft[B.__cacheKey];wt!==void 0&&(ft[B.__cacheKey].usedTimes--,wt.usedTimes===0&&$(P)),B.__cacheKey=Rt,B.__webglTexture=ft[Rt].texture}return et}function qt(B,P,et){return Math.floor(Math.floor(B/et)/P)}function pe(B,P,et,mt){let Rt=B.updateRanges;if(Rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,et,mt,P.data);else{Rt.sort((Gt,H)=>Gt.start-H.start);let wt=0;for(let Gt=1;Gt<Rt.length;Gt++){let H=Rt[wt],at=Rt[Gt],vt=H.start+H.count,Tt=qt(at.start,P.width,4),It=qt(H.start,P.width,4);at.start<=vt+1&&Tt===It&&qt(at.start+at.count-1,P.width,4)===Tt?H.count=Math.max(H.count,at.start+at.count-H.start):(++wt,Rt[wt]=at)}Rt.length=wt+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let Gt=0,H=Rt.length;Gt<H;Gt++){let at=Rt[Gt],vt=Math.floor(at.start/4),Tt=Math.ceil(at.count/4),It=vt%P.width,Dt=Math.floor(vt/P.width),ie=Tt,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,It,Dt,ie,gt,et,mt,P.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function Et(B,P,et){let mt=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(mt=i.TEXTURE_3D);let ft=Xt(B,P),Rt=P.source;e.bindTexture(mt,B.__webglTexture,i.TEXTURE0+et);let wt=n.get(Rt);if(Rt.version!==wt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+et),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let gt=ye.getPrimaries(ye.workingColorSpace),de=P.colorSpace===Fi?null:ye.getPrimaries(P.colorSpace),Jt=P.colorSpace===Fi||gt===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let ct=y(P.image,!1,s.maxTextureSize);ct=Q(P,ct);let Ct=r.convert(P.format,P.colorSpace),Gt=r.convert(P.type),H=S(P.internalFormat,Ct,Gt,P.normalized,P.colorSpace,P.isVideoTexture);Wt(mt,P);let at,vt=P.mipmaps,Tt=P.isVideoTexture!==!0,It=wt.__version===void 0||ft===!0,Dt=Rt.dataReady,ie=M(P,ct);if(P.isDepthTexture)H=x(P.format===vi,P.type),It&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,H,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,H,ct.width,ct.height,0,Ct,Gt,null));else if(P.isDataTexture)if(vt.length>0){Tt&&It&&e.texStorage2D(i.TEXTURE_2D,ie,H,vt[0].width,vt[0].height);for(let gt=0,de=vt.length;gt<de;gt++)at=vt[gt],Tt?Dt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,at.width,at.height,Ct,Gt,at.data):e.texImage2D(i.TEXTURE_2D,gt,H,at.width,at.height,0,Ct,Gt,at.data);P.generateMipmaps=!1}else Tt?(It&&e.texStorage2D(i.TEXTURE_2D,ie,H,ct.width,ct.height),Dt&&pe(P,ct,Ct,Gt)):e.texImage2D(i.TEXTURE_2D,0,H,ct.width,ct.height,0,Ct,Gt,ct.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Tt&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,H,vt[0].width,vt[0].height,ct.depth);for(let gt=0,de=vt.length;gt<de;gt++)if(at=vt[gt],P.format!==Pn)if(Ct!==null)if(Tt){if(Dt)if(P.layerUpdates.size>0){let Jt=zc(at.width,at.height,P.format,P.type);for(let Nt of P.layerUpdates){let zt=at.data.subarray(Nt*Jt/at.data.BYTES_PER_ELEMENT,(Nt+1)*Jt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Nt,at.width,at.height,1,Ct,zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,at.width,at.height,ct.depth,Ct,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,H,at.width,at.height,ct.depth,0,at.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,at.width,at.height,ct.depth,Ct,Gt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,H,at.width,at.height,ct.depth,0,Ct,Gt,at.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{Tt&&It&&e.texStorage2D(i.TEXTURE_2D,ie,H,vt[0].width,vt[0].height);for(let gt=0,de=vt.length;gt<de;gt++)at=vt[gt],P.format!==Pn?Ct!==null?Tt?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,at.width,at.height,Ct,at.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,H,at.width,at.height,0,at.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Dt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,at.width,at.height,Ct,Gt,at.data):e.texImage2D(i.TEXTURE_2D,gt,H,at.width,at.height,0,Ct,Gt,at.data)}else if(P.isDataArrayTexture)if(Tt){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,H,ct.width,ct.height,ct.depth),Dt)if(P.layerUpdates.size>0){let gt=zc(ct.width,ct.height,P.format,P.type);for(let de of P.layerUpdates){let Jt=ct.data.subarray(de*gt/ct.data.BYTES_PER_ELEMENT,(de+1)*gt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,ct.width,ct.height,1,Ct,Gt,Jt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Ct,Gt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,H,ct.width,ct.height,ct.depth,0,Ct,Gt,ct.data);else if(P.isData3DTexture)Tt?(It&&e.texStorage3D(i.TEXTURE_3D,ie,H,ct.width,ct.height,ct.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Ct,Gt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,H,ct.width,ct.height,ct.depth,0,Ct,Gt,ct.data);else if(P.isFramebufferTexture){if(It)if(Tt)e.texStorage2D(i.TEXTURE_2D,ie,H,ct.width,ct.height);else{let gt=ct.width,de=ct.height;for(let Jt=0;Jt<ie;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,H,gt,de,0,Ct,Gt,null),gt>>=1,de>>=1}}else if(P.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let gt=i.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==gt){gt.appendChild(ct),f.add(P),gt.onpaint=zt=>{let Ge=zt.changedElements;for(let Nn of f)Ge.includes(Nn.image)&&(Nn.needsUpdate=!0)},gt.requestPaint();return}let de;try{de=gt.getElementImageDefaultSize(ct)}catch(zt){if(zt.name!=="InvalidStateError")throw zt;gt.requestPaint();return}let Jt=Math.ceil(de.width),Nt=Math.ceil(de.height);if(Jt===0||Nt===0)return;(It||B.__width!==Jt||B.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Jt,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),B.__width=Jt,B.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:Jt,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(Tt&&It){let gt=Vt(vt[0]);e.texStorage2D(i.TEXTURE_2D,ie,H,gt.width,gt.height)}for(let gt=0,de=vt.length;gt<de;gt++)at=vt[gt],Tt?Dt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Ct,Gt,at):e.texImage2D(i.TEXTURE_2D,gt,H,Ct,Gt,at);P.generateMipmaps=!1}else if(Tt){if(It){let gt=Vt(ct);e.texStorage2D(i.TEXTURE_2D,ie,H,gt.width,gt.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Gt,ct)}else e.texImage2D(i.TEXTURE_2D,0,H,Ct,Gt,ct);b(P)&&P.mipmapsAutoUpdate===!0&&_(mt),wt.__version=Rt.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function Mt(B,P,et){if(P.image.length!==6)return;let mt=Xt(B,P),ft=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+et);let Rt=n.get(ft);if(ft.version!==Rt.__version||mt===!0){e.activeTexture(i.TEXTURE0+et);let wt=ye.getPrimaries(ye.workingColorSpace),ot=P.colorSpace===Fi?null:ye.getPrimaries(P.colorSpace),ct=P.colorSpace===Fi||wt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Ct=P.isCompressedTexture||P.image[0].isCompressedTexture,Gt=P.image[0]&&P.image[0].isDataTexture,H=[];for(let Nt=0;Nt<6;Nt++)!Ct&&!Gt?H[Nt]=y(P.image[Nt],!0,s.maxCubemapSize):H[Nt]=Gt?P.image[Nt].image:P.image[Nt],H[Nt]=Q(P,H[Nt]);let at=H[0],vt=r.convert(P.format,P.colorSpace),Tt=r.convert(P.type),It=S(P.internalFormat,vt,Tt,P.normalized,P.colorSpace),Dt=P.isVideoTexture!==!0,ie=Rt.__version===void 0||mt===!0,gt=ft.dataReady,de=M(P,at);Wt(i.TEXTURE_CUBE_MAP,P);let Jt;if(P.isDepthTexture){if(It=x(P.format===vi,P.type),ie)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,at.width,at.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,at.width,at.height,0,vt,Tt,null)}else if(Ct){Dt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,de,It,at.width,at.height);for(let Nt=0;Nt<6;Nt++){Jt=H[Nt].mipmaps;for(let zt=0;zt<Jt.length;zt++){let Ge=Jt[zt];P.format!==Pn?vt!==null?Dt?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,zt,0,0,Ge.width,Ge.height,vt,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,zt,It,Ge.width,Ge.height,0,Ge.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,zt,0,0,Ge.width,Ge.height,vt,Tt,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,zt,It,Ge.width,Ge.height,0,vt,Tt,Ge.data)}}}else{if(Jt=P.mipmaps,Dt&&ie){Jt.length>0&&de++;let Nt=Vt(H[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,de,It,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(Gt){Dt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,H[Nt].width,H[Nt].height,vt,Tt,H[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,H[Nt].width,H[Nt].height,0,vt,Tt,H[Nt].data);for(let zt=0;zt<Jt.length;zt++){let Nn=Jt[zt].image[Nt].image;Dt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,zt+1,0,0,Nn.width,Nn.height,vt,Tt,Nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,zt+1,It,Nn.width,Nn.height,0,vt,Tt,Nn.data)}}else{Dt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,vt,Tt,H[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,vt,Tt,H[Nt]);for(let zt=0;zt<Jt.length;zt++){let Ge=Jt[zt];Dt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,zt+1,0,0,vt,Tt,Ge.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,zt+1,It,vt,Tt,Ge.image[Nt])}}}b(P)&&P.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Rt.__version=ft.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function Ot(B,P,et,mt,ft,Rt){let wt=r.convert(et.format,et.colorSpace),ot=r.convert(et.type),ct=S(et.internalFormat,wt,ot,et.normalized,et.colorSpace),Ct=n.get(P),Gt=n.get(et);if(Gt.__renderTarget=P,!Ct.__hasExternalTextures){let H=Math.max(1,P.width>>Rt),at=Math.max(1,P.height>>Rt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,Rt,ct,H,at,P.depth,0,wt,ot,null):e.texImage2D(ft,Rt,ct,H,at,0,wt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),Lt(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ft,Gt.__webglTexture,0,ut(P)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,ft,Gt.__webglTexture,Rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(B,P,et){if(i.bindRenderbuffer(i.RENDERBUFFER,B),P.depthBuffer){let mt=P.depthTexture,ft=mt&&mt.isDepthTexture?mt.type:null,Rt=x(P.stencilBuffer,ft),wt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Lt(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(P),Rt,P.width,P.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(P),Rt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,B)}else{let mt=P.textures;for(let ft=0;ft<mt.length;ft++){let Rt=mt[ft],wt=r.convert(Rt.format,Rt.colorSpace),ot=r.convert(Rt.type),ct=S(Rt.internalFormat,wt,ot,Rt.normalized,Rt.colorSpace);Lt(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(P),ct,P.width,P.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(P),ct,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ct,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(B,P,et){let mt=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(P.depthTexture);ft.__renderTarget=P;let Rt=mt?P.depthTexture.image[0]:P.depthTexture.image;(!ft.__webglTexture||Rt.width!==P.width||Rt.height!==P.height)&&(Rt.width=P.width,Rt.height=P.height,P.depthTexture.needsUpdate=!0),mt?tt(P.depthTexture,0):X(P.depthTexture,0);let wt=ft.__webglTexture,ot=ut(P),ct=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+et:i.TEXTURE_2D,Ct=P.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===pi)Lt(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ct,wt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ct,wt,0);else if(P.depthTexture.format===vi)Lt(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ct,wt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ct,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(B){let P=n.get(B),et=B.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==B.depthTexture){let mt=B.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),mt){let ft=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,mt.removeEventListener("dispose",ft)};mt.addEventListener("dispose",ft),P.__depthDisposeCallback=ft}P.__boundDepthTexture=mt}if(B.depthTexture&&!P.__autoAllocateDepthBuffer)if(et)for(let mt=0;mt<6;mt++)Ue(P.__webglFramebuffer[mt],B,mt);else B.texture.mipmaps.length>0?Ue(P.__webglFramebuffer[0],B,0):Ue(P.__webglFramebuffer,B,0);else if(et){P.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[mt]),P.__webglDepthbuffer[mt]===void 0)P.__webglDepthbuffer[mt]=i.createRenderbuffer(),ne(P.__webglDepthbuffer[mt],B,!1);else{let ft=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=P.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Rt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),ne(P.__webglDepthbuffer,B,!1);else{let ft=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function je(B,P,et){let mt=n.get(B);P!==void 0&&Ot(mt.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&Ve(B)}function De(B){let P=B.texture,et=n.get(B),mt=n.get(P);B.addEventListener("dispose",O),R(B);let ft=B.textures,Rt=B.isWebGLCubeRenderTarget===!0,wt=ft.length>1;if(wt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=P.version,o.memory.textures++),Rt){et.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(P.mipmaps.length>0){et.__webglFramebuffer[ot]=[];for(let ct=0;ct<P.mipmaps.length;ct++)et.__webglFramebuffer[ot][ct]=i.createFramebuffer()}else et.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(P.mipmaps.length>0){et.__webglFramebuffer=[];for(let ot=0;ot<P.mipmaps.length;ot++)et.__webglFramebuffer[ot]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ot=0,ct=ft.length;ot<ct;ot++){let Ct=n.get(ft[ot]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&Lt(B)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let ot=0;ot<ft.length;ot++){let ct=ft[ot];et.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[ot]);let Ct=r.convert(ct.format,ct.colorSpace),Gt=r.convert(ct.type),H=S(ct.internalFormat,Ct,Gt,ct.normalized,ct.colorSpace,B.isXRRenderTarget===!0),at=ut(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,H,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,et.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(et.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,P);for(let ot=0;ot<6;ot++)if(P.mipmaps.length>0)for(let ct=0;ct<P.mipmaps.length;ct++)Ot(et.__webglFramebuffer[ot][ct],B,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ct);else Ot(et.__webglFramebuffer[ot],B,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);b(P)?_(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let ot=0,ct=ft.length;ot<ct;ot++){let Ct=ft[ot],Gt=n.get(Ct),H=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(H=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,Gt.__webglTexture),Wt(H,Ct),Ot(et.__webglFramebuffer,B,Ct,i.COLOR_ATTACHMENT0+ot,H,0),b(Ct)&&_(H)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ot=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,mt.__webglTexture),Wt(ot,P),P.mipmaps.length>0)for(let ct=0;ct<P.mipmaps.length;ct++)Ot(et.__webglFramebuffer[ct],B,P,i.COLOR_ATTACHMENT0,ot,ct);else Ot(et.__webglFramebuffer,B,P,i.COLOR_ATTACHMENT0,ot,0);b(P)?_(ot):P.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&Ve(B)}function K(B){let P=B.textures;for(let et=0,mt=P.length;et<mt;et++){let ft=P[et];if(b(ft)&&ft.mipmapsAutoUpdate===!0){let Rt=w(B),wt=n.get(ft).__webglTexture;e.bindTexture(Rt,wt),_(Rt),e.unbindTexture()}}}let un=[];function Ce(B){if(B.samples>0){if(Lt(B)===!1){let P=B.textures,et=B.width,mt=B.height,ft=i.COLOR_BUFFER_BIT,Rt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(B),ot=P.length>1;if(ot)for(let Ct=0;Ct<P.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ct=0;Ct<P.length;Ct++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Ct]);let Gt=n.get(P[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,et,mt,0,0,et,mt,ft,i.NEAREST),a===!0&&(un.length=0,un.push(i.COLOR_ATTACHMENT0+Ct),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&un.push(Rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,un))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Ct=0;Ct<P.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Ct]);let Gt=n.get(P[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&a){let P=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function ut(B){return Math.min(s.maxSamples,B.samples)}function Lt(B){let P=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function jt(B){let P=o.render.frame;h.get(B)!==P&&(h.set(B,P),B.update())}function Q(B,P){let et=B.colorSpace,mt=B.format,ft=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||et!==gr&&et!==Fi&&(ye.getTransfer(et)===Pe?(mt!==Pn||ft!==gn)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",et)),P}function Vt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=rt,this.resetTextureUnits=L,this.getTextureUnits=G,this.setTextureUnits=Z,this.setTexture2D=X,this.setTexture2DArray=q,this.setTexture3D=j,this.setTextureCube=tt,this.rebindTextures=je,this.setupRenderTarget=De,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=Lt,this.dispose=k}function wx(i,t){function e(n,s=Fi){let r,o=ye.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ac)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bc)return i.BYTE;if(n===wc)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===xa)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===Rc)return i.RGB;if(n===Pn)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===Ks)return i.RED;if(n===ya)return i.RED_INTEGER;if(n===_i)return i.RG;if(n===Ma)return i.RG_INTEGER;if(n===Sa)return i.RGBA_INTEGER;if(n===Br||n===zr||n===kr||n===Vr)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ba||n===wa||n===Ta||n===Aa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ea||n===Ra||n===Ca||n===Pa||n===Ia||n===Gr||n===La)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ea||n===Ra)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ca)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pa)return r.COMPRESSED_R11_EAC;if(n===Ia)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Gr)return r.COMPRESSED_RG11_EAC;if(n===La)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Da||n===Na||n===Fa||n===Ua||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Da)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Na)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fa)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ua)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===za)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ka)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Va)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ga)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ha)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Za||n===Ja)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ka||n===$a||n===Hr||n===ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ka)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ax=`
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

}`,th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Cr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ke({vertexShader:Tx,fragmentShader:Ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eh=class extends mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,f=null,u=null,p=null,g=null,v=typeof XRWebGLBinding<"u",d=new th,m={},y=e.getContextAttributes(),b=null,_=null,w=[],S=[],x=new ee,M=null,R=null,T=new pn;T.viewport=new Fe;let A=new pn;A.viewport=new Fe;let O=[T,A],C=new fa,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let X=w[E];return X===void 0&&(X=new Gs,w[E]=X),X.getTargetRaySpace()},this.getControllerGrip=function(E){let X=w[E];return X===void 0&&(X=new Gs,w[E]=X),X.getGripSpace()},this.getHand=function(E){let X=w[E];return X===void 0&&(X=new Gs,w[E]=X),X.getHandSpace()};function J(E){let X=S.indexOf(E.inputSource);if(X===-1)return;let q=w[X];q!==void 0&&(q.update(E.inputSource,E.frame,c||o),q.dispatchEvent({type:E.type,data:E.inputSource}))}function $(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",U);for(let E=0;E<w.length;E++){let X=S[E];X!==null&&(S[E]=null,w[E].disconnect(X))}F=null,k=null,d.reset();for(let E in m)delete m[E];if(t.setRenderTarget(b),p=null,u=null,f=null,s=null,_=null,rt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),R!==null){let E=R.camera;E.fov=R.fov,E.zoom=R.zoom,E.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){r=E,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){l=E,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(E){c=E},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(E){if(s=E,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",$),s.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,j=null,tt=null;y.depth&&(tt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=y.stencil?vi:pi,j=y.stencil?xs:zn);let dt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new rn(u.textureWidth,u.textureHeight,{format:Pn,type:gn,depthTexture:new Qn(u.textureWidth,u.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let q={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new rn(p.framebufferWidth,p.framebufferHeight,{format:Pn,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function U(E){for(let X=0;X<E.removed.length;X++){let q=E.removed[X],j=S.indexOf(q);j>=0&&(S[j]=null,w[j].disconnect(q))}for(let X=0;X<E.added.length;X++){let q=E.added[X],j=S.indexOf(q);if(j===-1){for(let dt=0;dt<w.length;dt++)if(dt>=S.length){S.push(q),j=dt;break}else if(S[dt]===null){S[dt]=q,j=dt;break}if(j===-1)break}let tt=w[j];tt&&tt.connect(q)}}function D(E,X){X===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(X.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(s===null)return;let X=E.near,q=E.far;d.texture!==null&&(d.depthNear>0&&(X=d.depthNear),d.depthFar>0&&(q=d.depthFar)),C.near=A.near=T.near=X,C.far=A.far=T.far=q,(F!==C.near||k!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),F=C.near,k=C.far),C.layers.mask=E.layers.mask|6,T.layers.mask=C.layers.mask&-5,A.layers.mask=C.layers.mask&-3;let j=E.parent,tt=C.cameras;D(C,j);for(let dt=0;dt<tt.length;dt++)D(tt[dt],j);C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&E.isPerspectiveCamera&&(R={camera:E,fov:E.fov,zoom:E.zoom}),L(E,C,j)};function L(E,X,q){q===null?E.matrix.copy(X.matrixWorld):(E.matrix.copy(q.matrixWorld),E.matrix.invert(),E.matrix.multiply(X.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(X.projectionMatrix),E.projectionMatrixInverse.copy(X.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=Xo*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&p===null))return a},this.setFoveation=function(E){a=E,u!==null&&(u.fixedFoveation=E),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=E)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(C)},this.getCameraTexture=function(E){return m[E]};let G=null;function Z(E,X){if(h=X.getViewerPose(c||o),g=X,h!==null){let q=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let j=!1;q.length!==C.cameras.length&&(C.cameras.length=0,j=!0);for(let At=0;At<q.length;At++){let Wt=q[At],Xt=null;if(p!==null)Xt=p.getViewport(Wt);else{let pe=f.getViewSubImage(u,Wt);Xt=pe.viewport,At===0&&(t.setRenderTargetTextures(_,pe.colorTexture,pe.depthStencilTexture),t.setRenderTarget(_))}let qt=O[At];qt===void 0&&(qt=new pn,qt.layers.enable(At),qt.viewport=new Fe,O[At]=qt),qt.matrix.fromArray(Wt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Wt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),At===0&&(C.matrix.copy(qt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),j===!0&&C.cameras.push(qt)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let At=f.getDepthInformation(q[0]);At&&At.isValid&&At.texture&&d.init(At,s.renderState)}if(tt&&tt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let At=0;At<q.length;At++){let Wt=q[At].camera;if(Wt){let Xt=m[Wt];Xt||(Xt=new Cr,m[Wt]=Xt);let qt=f.getCameraImage(Wt);Xt.sourceTexture=qt}}}}for(let q=0;q<w.length;q++){let j=S[q],tt=w[q];j!==null&&tt!==void 0&&tt.update(j,X,c||o)}G&&G(E,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),g=null}let rt=new nf;rt.setAnimationLoop(Z),this.setAnimationLoop=function(E){G=E},this.dispose=function(){}}},Ex=new Ht,df=new ce;df.set(-1,0,0,0,1,0,0,0,1);function Rx(i,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,Uc(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,y,b,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),f(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),u(d,m),m.isMeshPhysicalMaterial&&p(d,m,_)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),v(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&l(d,m)):m.isPointsMaterial?a(d,m,y,b):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===on&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===on&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let y=t.get(m),b=y.envMap,_=y.envMapRotation;b&&(d.envMap.value=b,d.envMapRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(df),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function l(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function a(d,m,y,b){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*y,d.scale.value=b*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function u(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,y){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function v(d,m){let y=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cx(i,t,e,n){let s={},r={};function o(y,b){let _=b.program;n.uniformBlockBinding(y,_,s[y.id])}function l(y,b){let _=s[y.id];_===void 0&&(g(y),_=a(y),s[y.id]=_,y.addEventListener("dispose",d));let w=b.program;n.updateUBOMapping(y,w);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function a(y){let b=i.createBuffer(),_=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],_=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,x=_.length;S<x;S++){let M=_[S];if(Array.isArray(M))for(let R=0,T=M.length;R<T;R++)h(M[R],S,R,w);else h(M,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,b,_,w){if(u(y,b,_,w)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let R=0;R<x.length;R++){let T=x[R],A=v(T,!0);f(T,y.__data,M),M+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function f(y,b,_){typeof y=="number"||typeof y=="boolean"?b[_]=y:y.isMatrix3?(b[_]=y.elements[0],b[_+1]=y.elements[1],b[_+2]=y.elements[2],b[_+3]=0,b[_+4]=y.elements[3],b[_+5]=y.elements[4],b[_+6]=y.elements[5],b[_+7]=0,b[_+8]=y.elements[6],b[_+9]=y.elements[7],b[_+10]=y.elements[8],b[_+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-_),_):y.toArray(b,_)}function u(y,b,_,w){let S=y.value,x=b+"_"+_;if(Array.isArray(S)){w[x]===void 0&&(w[x]=[]);let M=w[x],R=!1;for(let T=0;T<S.length;T++)p(S[T],M,T)===!0&&(R=!0);return R}return p(S,w,x)}function p(y,b,_){if(b[_]===void 0)return typeof y=="number"||typeof y=="boolean"?b[_]=y:ArrayBuffer.isView(y)?b[_]=y.slice():b[_]=y.clone(),!0;{let w=b[_];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return b[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function g(y){let b=y.uniforms,_=0,w=16;for(let x=0,M=b.length;x<M;x++){let R=Array.isArray(b[x])?b[x]:[b[x]];for(let T=0,A=R.length;T<A;T++){let O=R[T],C=Array.isArray(O.value)?O.value:[O.value],F=Array.isArray(b[x])||Array.isArray(O.value),k=_;for(let $=0,U=C.length;$<U;$++){let D=C[$],L=v(D,F),G=_%w,Z=G%L.boundary,rt=G+Z;_+=Z,rt!==0&&w-rt<L.storage&&(_+=w-rt),$===0&&(k=_),_+=L.storage}let J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((_-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}let S=_%w;return S>0&&(_+=w-S),y.__size=_,y.__cache={},this}function v(y,b){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function d(y){let b=y.target;b.removeEventListener("dispose",d),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:l,dispose:m}}var Px=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function Ix(){return yi===null&&(yi=new jn(Px,16,16,_i,tn),yi.name="DFG_LUT",yi.minFilter=qe,yi.magFilter=qe,yi.wrapS=fi,yi.wrapT=fi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var ol=class{constructor(t={}){let{canvas:e=Eu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=gn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=p,d=new Set([Sa,Ma,ya]),m=new Set([gn,zn,Js,xs,va,_a]),y=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,x=[],M=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,O=null,C=null,F=null,k=null;this._outputColorSpace=Tn;let J=0,$=0,U=null,D=-1,L=null,G=new Fe,Z=new Fe,rt=null,E=new he(0),X=0,q=e.width,j=e.height,tt=1,dt=null,yt=null,At=new Fe(0,0,q,j),Wt=new Fe(0,0,q,j),Xt=!1,qt=new Yi,pe=new Jo,Et=!1,Mt=!1,Ot=new Ht,ne=new W,Ue=new Fe,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function De(){return U===null?tt:1}let K=n;function un(I,Y){return e.getContext(I,Y)}let Ce,ut,Lt,jt,Q,Vt,B,P,et,mt,ft,Rt,wt,ot,ct,Ct,Gt,H,at,vt,Tt,It,Dt;try{let I={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),K===null){let Y="webgl2";if(K=un(Y,I),K===null)throw un(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(I){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),re("WebGLRenderer: "+I.message),I}function ie(){Ce=new G0(K),Ce.init(),Tt=new wx(K,Ce),ut=new I0(K,Ce,t,Tt),Lt=new Sx(K,Ce),ut.reversedDepthBuffer&&u&&Lt.buffers.depth.setReversed(!0),C=K.createFramebuffer(),F=K.createFramebuffer(),k=K.createFramebuffer(),jt=new X0(K),Q=new lx,Vt=new bx(K,Ce,Lt,Q,ut,Tt,jt),B=new V0(T),P=new Wd(K),It=new C0(K,P),et=new H0(K,P,jt,It),mt=new Y0(K,et,P,It,jt),H=new q0(K,ut,Vt),ct=new L0(Q),ft=new ax(T,B,Ce,ut,It,ct),Rt=new Rx(T,Q),wt=new hx,ot=new gx(Ce),Gt=new R0(T,B,Lt,mt,g,a),Ct=new Mx(T,mt,ut),Dt=new Cx(K,jt,ut,Lt),at=new P0(K,Ce,jt),vt=new W0(K,Ce,jt),jt.programs=ft.programs,T.capabilities=ut,T.extensions=Ce,T.properties=Q,T.renderLists=wt,T.shadowMap=Ct,T.state=Lt,T.info=jt}v!==gn&&(R=new J0(v,e.width,e.height,l,s,r));let gt=new eh(T,K);this.xr=gt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let I=Ce.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ce.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(I){I===void 0||I===tt||(tt=I,this.setSize(q,j,!1))},this.getSize=function(I){return I.set(q,j)},this.setSize=function(I,Y,N=!0){if(gt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}q=I,j=Y,e.width=Math.floor(I*tt),e.height=Math.floor(Y*tt),N===!0&&(e.style.width=I+"px",e.style.height=Y+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(q*tt,j*tt).floor()},this.setDrawingBufferSize=function(I,Y,N){q=I,j=Y,tt=N,e.width=Math.floor(I*N),e.height=Math.floor(Y*N),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,I,Y)},this.setEffects=function(I){if(v===gn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Y=0;Y<I.length;Y++)if(I[Y].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(G)},this.getViewport=function(I){return I.copy(At)},this.setViewport=function(I,Y,N,z){I.isVector4?At.set(I.x,I.y,I.z,I.w):At.set(I,Y,N,z),Lt.viewport(G.copy(At).multiplyScalar(De()).round())},this.getScissor=function(I){return I.copy(Wt)},this.setScissor=function(I,Y,N,z){I.isVector4?Wt.set(I.x,I.y,I.z,I.w):Wt.set(I,Y,N,z),Lt.scissor(Z.copy(Wt).multiplyScalar(De()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(I){Lt.setScissorTest(Xt=I)},this.setOpaqueSort=function(I){dt=I},this.setTransparentSort=function(I){yt=I},this.getClearColor=function(I){return I.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(I=!0,Y=!0,N=!0){let z=0;if(I){let V=!1;if(U!==null){let nt=U.texture.format;V=d.has(nt)}if(V){let nt=U.texture.type,it=m.has(nt),st=Gt.getClearColor(),ht=Gt.getClearAlpha(),St=st.r,_t=st.g,Ft=st.b;it?(y[0]=St,y[1]=_t,y[2]=Ft,y[3]=ht,K.clearBufferuiv(K.COLOR,0,y)):(b[0]=St,b[1]=_t,b[2]=Ft,b[3]=ht,K.clearBufferiv(K.COLOR,0,b))}else z|=K.COLOR_BUFFER_BIT}Y&&(z|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),N&&(z|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&K.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),O=I},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),R!==null&&R.dispose(),Gt.dispose(),wt.dispose(),ot.dispose(),Vt.dispose(),Q.dispose(),B.dispose(),mt.dispose(),et.dispose(),It.dispose(),Dt.dispose(),ft.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",so),gt.removeEventListener("sessionend",zi),oi.stop()};function de(I){I.preventDefault(),Nc("WebGLRenderer: Context Lost."),A=!0}function Jt(){Nc("WebGLRenderer: Context Restored."),A=!1;let I=jt.autoReset,Y=Ct.enabled,N=Ct.autoUpdate,z=Ct.needsUpdate,V=Ct.type;ie(),jt.autoReset=I,Ct.enabled=Y,Ct.autoUpdate=N,Ct.needsUpdate=z,Ct.type=V}function Nt(I){re("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function zt(I){let Y=I.target;Y.removeEventListener("dispose",zt),Ge(Y)}function Ge(I){Nn(I),Q.remove(I)}function Nn(I){let Y=Q.get(I).programs;Y!==void 0&&(Y.forEach(function(N){ft.releaseProgram(N)}),(I.isShaderMaterial||I.isNodeMaterial)&&ft.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,N,z,V,nt){Y===null&&(Y=Ve);let it=V.isMesh&&V.matrixWorld.determinantAffine()<0,st=Cl(I,Y,N,z,V);Lt.setMaterial(z,it);let ht=N.index,St=1;if(z.wireframe===!0){if(ht=et.getWireframeAttribute(N),ht===void 0)return;St=2}let _t=N.drawRange,Ft=N.attributes.position,pt=_t.start*St,Ut=(_t.start+_t.count)*St;nt!==null&&(pt=Math.max(pt,nt.start*St),Ut=Math.min(Ut,(nt.start+nt.count)*St)),ht!==null?(pt=Math.max(pt,0),Ut=Math.min(Ut,ht.count)):Ft!=null&&(pt=Math.max(pt,0),Ut=Math.min(Ut,Ft.count));let se=Ut-pt;if(se<0||se===1/0)return;It.setup(V,z,st,N,ht);let te,Qt=at;if(ht!==null&&(te=P.get(ht),Qt=vt,Qt.setIndex(te)),V.isMesh)z.wireframe===!0?(Lt.setLineWidth(z.wireframeLinewidth*De()),Qt.setMode(K.LINES)):Qt.setMode(K.TRIANGLES);else if(V.isLine){let Re=z.linewidth;Re===void 0&&(Re=1),Lt.setLineWidth(Re*De()),V.isLineSegments?Qt.setMode(K.LINES):V.isLineLoop?Qt.setMode(K.LINE_LOOP):Qt.setMode(K.LINE_STRIP)}else V.isPoints?Qt.setMode(K.POINTS):V.isSprite&&Qt.setMode(K.TRIANGLES);if(V.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))Qt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Re=V._multiDrawStarts,Pt=V._multiDrawCounts,Oe=V._multiDrawCount,bt=ht?P.get(ht).bytesPerElement:1,me=Q.get(z).currentProgram.getUniforms();for(let fe=0;fe<Oe;fe++)me.setValue(K,"_gl_DrawID",fe),Qt.render(Re[fe]/bt,Pt[fe])}else if(V.isInstancedMesh)Qt.renderInstances(pt,se,V.count);else if(N.isInstancedBufferGeometry){let Re=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Pt=Math.min(N.instanceCount,Re);Qt.renderInstances(pt,se,Pt)}else Qt.render(pt,se)};function fn(I,Y,N,z){O!==null&&I.isNodeMaterial&&O.setObject(z,I),Et===!0&&ct.setState(I,N,!1),I.transparent===!0&&I.side===ze&&I.forceSinglePass===!1?(I.side=on,I.needsUpdate=!0,li(I,Y,z),I.side=xi,I.needsUpdate=!0,li(I,Y,z),I.side=ze):li(I,Y,z)}this.compile=function(I,Y,N=null){N===null&&(N=I),O!==null&&O.renderStart(I,Y,N),S=ot.get(N),S.init(Y),M.push(S),N.traverseVisible(function(V){V.isLight&&V.layers.test(Y.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),I!==N&&I.traverseVisible(function(V){V.isLight&&V.layers.test(Y.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Mt=this.localClippingEnabled,Et=ct.init(this.clippingPlanes,Mt),Et===!0&&ct.setGlobalState(this.clippingPlanes,Y),O!==null&&Ct.render(S.state.shadowsArray,N,Y);let z=new Set;return I.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let nt=V.material;if(nt)if(Array.isArray(nt))for(let it=0;it<nt.length;it++){let st=nt[it];fn(st,N,Y,V),z.add(st)}else fn(nt,N,Y,V),z.add(nt)}),S=M.pop(),O!==null&&O.renderEnd(),z},this.compileAsync=function(I,Y,N=null){let z=this.compile(I,Y,N);return new Promise(V=>{function nt(){if(z.forEach(function(it){let ht=Q.get(it).currentProgram;(ht===void 0||ht.isReady())&&z.delete(it)}),z.size===0){V(I);return}setTimeout(nt,10)}Ce.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let nr=null;function El(I){nr&&nr(I)}function so(){oi.stop()}function zi(){oi.start()}let oi=new nf;oi.setAnimationLoop(El),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(I){nr=I,gt.setAnimationLoop(I),I===null?oi.stop():oi.start()},gt.addEventListener("sessionstart",so),gt.addEventListener("sessionend",zi),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;O!==null&&O.renderStart(I,Y);let N=gt.enabled===!0&&gt.isPresenting===!0,z=R!==null&&(U===null||N)&&R.begin(T,U);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(Y),Y=gt.getCamera()),I.isScene===!0&&I.onBeforeRender(T,I,Y,U),S=ot.get(I,M.length),S.init(Y),S.state.textureUnits=Vt.getTextureUnits(),M.push(S),Ot.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?pe.setFromArrayCamera(Y):qt.setFromProjectionMatrix(Ot,Hn,Y.reversedDepth),Mt=this.localClippingEnabled,Et=ct.init(this.clippingPlanes,Mt),w=wt.get(I,x.length),w.init(),x.push(w),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let it=T.xr.getDepthSensingMesh();it!==null&&ir(it,Y,-1/0,T.sortObjects)}ir(I,Y,0,T.sortObjects),w.finish(),O!==null&&O.updateLights(S.state.lightsArray),T.sortObjects===!0&&w.sort(dt,yt),je=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,je&&Gt.addToRenderList(w,I),this.info.autoReset===!0&&this.info.reset(),Et===!0&&ct.beginShadows();let V=S.state.shadowsArray;if(Ct.render(V,I,Y),Et===!0&&ct.endShadows(),(z&&R.hasRenderPass())===!1){let it=w.opaque,st=w.transmissive;if(S.setupLights(),Y.isArrayCamera){let ht=Y.cameras;if(st.length>0)for(let St=0,_t=ht.length;St<_t;St++){let Ft=ht[St];_s(it,st,I,Ft)}je&&Gt.render(I);for(let St=0,_t=ht.length;St<_t;St++){let Ft=ht[St];ai(w,I,Ft,Ft.viewport)}}else st.length>0&&_s(it,st,I,Y),je&&Gt.render(I),ai(w,I,Y)}U!==null&&$===0&&(Vt.updateMultisampleRenderTarget(U),Vt.updateRenderTargetMipmap(U)),z&&R.end(T),I.isScene===!0&&I.onAfterRender(T,I,Y),It.resetDefaultState(),D=-1,L=null,M.pop(),M.length>0?(S=M[M.length-1],Vt.setTextureUnits(S.state.textureUnits),Et===!0&&ct.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,O!==null&&O.renderEnd()};function ir(I,Y,N,z){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)N=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)S.pushLight(I),I.castShadow&&S.pushShadow(I);else if(I.isSprite){let it=Y.isArrayCamera?pe:qt;if(!I.frustumCulled||I.intersectsFrustum(it)){z&&Ue.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ot);let st=mt.update(I),ht=I.material;ht.visible&&w.push(I,st,ht,N,Ue.z,null,Y)}}else if(I.isMesh||I.isLine||I.isPoints){let it=Y.isArrayCamera?pe:qt;if(!I.frustumCulled||I.intersectsFrustum(it)){let st=mt.update(I),ht=I.material;if(z&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ue.copy(I.boundingSphere.center)):(st.boundingSphere===null&&st.computeBoundingSphere(),Ue.copy(st.boundingSphere.center)),Ue.applyMatrix4(I.matrixWorld).applyMatrix4(Ot)),Array.isArray(ht)){let St=st.groups;for(let _t=0,Ft=St.length;_t<Ft;_t++){let pt=St[_t],Ut=ht[pt.materialIndex];Ut&&Ut.visible&&w.push(I,st,Ut,N,Ue.z,pt,Y)}}else ht.visible&&w.push(I,st,ht,N,Ue.z,null,Y)}}}let nt=I.children;for(let it=0,st=nt.length;it<st;it++)ir(nt[it],Y,N,z)}function ai(I,Y,N,z){let{opaque:V,transmissive:nt,transparent:it}=I;S.setupLightsView(N),Et===!0&&ct.setGlobalState(T.clippingPlanes,N),z&&Lt.viewport(G.copy(z)),V.length>0&&sr(V,Y,N),nt.length>0&&sr(nt,Y,N),it.length>0&&sr(it,Y,N),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function _s(I,Y,N,z){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let pt=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new rn(1,1,{generateMipmaps:!0,type:pt?tn:gn,minFilter:Cn,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let nt=S.state.transmissionRenderTarget[z.id],it=z.viewport||G;nt.setSize(it.z*T.transmissionResolutionScale,it.w*T.transmissionResolutionScale);let st=T.getRenderTarget(),ht=T.getActiveCubeFace(),St=T.getActiveMipmapLevel();T.setRenderTarget(nt),T.getClearColor(E),X=T.getClearAlpha(),X<1&&T.setClearColor(16777215,.5),T.clear(),je&&Gt.render(N);let _t=T.toneMapping;T.toneMapping=Xn;let Ft=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),Et===!0&&ct.setGlobalState(T.clippingPlanes,z),sr(I,N,z),Vt.updateMultisampleRenderTarget(nt),Vt.updateRenderTargetMipmap(nt),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let Ut=0,se=Y.length;Ut<se;Ut++){let te=Y[Ut],{object:Qt,geometry:Re,material:Pt,group:Oe}=te;if(Pt.side===ze&&Qt.layers.test(z.layers)){let bt=Pt.side;Pt.side=on,Pt.needsUpdate=!0,rr(Qt,N,z,Re,Pt,Oe),Pt.side=bt,Pt.needsUpdate=!0,pt=!0}}pt===!0&&(Vt.updateMultisampleRenderTarget(nt),Vt.updateRenderTargetMipmap(nt))}T.setRenderTarget(st,ht,St),T.setClearColor(E,X),Ft!==void 0&&(z.viewport=Ft),T.toneMapping=_t}function sr(I,Y,N){let z=Y.isScene===!0?Y.overrideMaterial:null;for(let V=0,nt=I.length;V<nt;V++){let it=I[V],{object:st,geometry:ht,group:St}=it,_t=it.material;_t.allowOverride===!0&&z!==null&&(_t=z),st.layers.test(N.layers)&&rr(st,Y,N,ht,_t,St)}}function rr(I,Y,N,z,V,nt){O!==null&&V.isNodeMaterial&&O.setObject(I,V),I.onBeforeRender(T,Y,N,z,V,nt),I.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),V.onBeforeRender(T,Y,N,z,I,nt),V.transparent===!0&&V.side===ze&&V.forceSinglePass===!1?(V.side=on,V.needsUpdate=!0,T.renderBufferDirect(N,Y,z,V,I,nt),V.side=xi,V.needsUpdate=!0,T.renderBufferDirect(N,Y,z,V,I,nt),V.side=ze):T.renderBufferDirect(N,Y,z,V,I,nt),I.onAfterRender(T,Y,N,z,V,nt)}function ys(I){let Y=0;for(let N of I)N.texture!==null&&Y++;return Y}function li(I,Y,N){Y.isScene!==!0&&(Y=Ve);let z=Q.get(I),V=S.state.lights,nt=S.state.shadowsArray,it=V.state.version,st=ft.getParameters(I,V.state,nt,Y,N,S.state.lightProbeGridArray),ht=ft.getProgramCacheKey(st),St=z.programs;z.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Y.environment:null,z.fog=Y.fog;let _t=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;z.envMap=B.get(I.envMap||z.environment,_t),z.envMapRotation=z.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,St===void 0&&(I.addEventListener("dispose",zt),St=new Map,z.programs=St,z.programVariants=new Map);let Ft=St.get(ht);if(Ft!==void 0){if(z.currentProgram===Ft&&z.lightsStateVersion===it)return rs(I,st),Ft}else st.uniforms=ft.getUniforms(I),O!==null&&I.isNodeMaterial&&O.build(I,N,st),I.onBeforeCompile(st,T),Ft=ft.acquireProgram(st,ht),St.set(ht,Ft),z.uniforms=st.uniforms;let pt=z.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(pt.clippingPlanes=ct.uniform),rs(I,st),z.needsLights=ci(I),z.lightsStateVersion=it,z.needsLights&&(pt.ambientLightColor.value=V.state.ambient,pt.sunLights.value=V.state.sun,pt.sunLightShadows.value=V.state.sunShadow,pt.directionalLights.value=V.state.directional,pt.directionalLightShadows.value=V.state.directionalShadow,pt.spotLights.value=V.state.spot,pt.spotLightShadows.value=V.state.spotShadow,pt.rectAreaLights.value=V.state.rectArea,pt.ltc_1.value=V.state.rectAreaLTC1,pt.ltc_2.value=V.state.rectAreaLTC2,pt.pointLights.value=V.state.point,pt.pointLightShadows.value=V.state.pointShadow,pt.hemisphereLights.value=V.state.hemi,pt.sunShadowMatrix.value=V.state.sunShadowMatrix,pt.sunShadowCascade.value=V.state.sunShadowCascade,pt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,pt.spotLightMatrix.value=V.state.spotLightMatrix,pt.spotLightMap.value=V.state.spotLightMap,pt.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=ys(S.state.lightProbeGridArray),z.currentProgram=Ft,z.uniformsList=null,Ft}function Rl(I,Y,N,z,V){let nt=Q.get(I),it=nt.currentProgram.id+","+z+","+V,st=nt.programVariants.get(it);return st===void 0?(st=li(I,Y,N),nt.programVariants.set(it,st)):(nt.currentProgram=st,nt.uniformsList=null,nt.outputColorSpace=z,nt.toneMapping=V),st}function ki(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=$s.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function rs(I,Y){let N=Q.get(I);N.outputColorSpace=Y.outputColorSpace,N.batching=Y.batching,N.batchingColor=Y.batchingColor,N.instancing=Y.instancing,N.instancingColor=Y.instancingColor,N.instancingMorph=Y.instancingMorph,N.skinning=Y.skinning,N.morphTargets=Y.morphTargets,N.morphNormals=Y.morphNormals,N.morphColors=Y.morphColors,N.morphTargetsCount=Y.morphTargetsCount,N.numClippingPlanes=Y.numClippingPlanes,N.numIntersection=Y.numClipIntersection,N.vertexAlphas=Y.vertexAlphas,N.vertexTangents=Y.vertexTangents,N.toneMapping=Y.toneMapping}function Cl(I,Y,N,z,V){Y.isScene!==!0&&(Y=Ve),Vt.resetTextureUnits();let nt=Y.fog,it=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?Y.environment:null,st=U===null?T.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ye.workingColorSpace,ht=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,St=B.get(z.envMap||it,ht),_t=z.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Ft=!!N.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),pt=!!N.morphAttributes.position,Ut=!!N.morphAttributes.normal,se=!!N.morphAttributes.color,te=Xn;z.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(te=T.toneMapping);let Qt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Re=Qt!==void 0?Qt.length:0,Pt=Q.get(z),Oe=S.state.lights;if(Et===!0&&(Mt===!0||I!==L)){let we=I===L&&z.id===D;ct.setState(z,I,we)}let bt=!1,me=!1;z.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==Oe.state.version||V.isBatchedMesh&&Pt.batching===!1||!V.isBatchedMesh&&Pt.batching===!0||V.isBatchedMesh&&Pt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Pt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Pt.instancing===!1||!V.isInstancedMesh&&Pt.instancing===!0||V.isSkinnedMesh&&Pt.skinning===!1||!V.isSkinnedMesh&&Pt.skinning===!0||V.isInstancedMesh&&Pt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pt.instancingMorph===!1&&V.morphTexture!==null||Pt.envMap!==St||z.fog===!0&&Pt.fog!==nt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==ct.numPlanes||Pt.numIntersection!==ct.numIntersection)||Pt.vertexAlphas!==_t||Pt.vertexTangents!==Ft||Pt.morphTargets!==pt||Pt.morphNormals!==Ut||Pt.morphColors!==se||Pt.morphTargetsCount!==Re||Pt.numLightProbeGrids!==ys(S.state.lightProbeGridArray)?bt=!0:(Pt.outputColorSpace!==st||Pt.toneMapping!==te)&&(me=!0):(bt=!0,Pt.__version=z.version);let fe=Pt.currentProgram;(bt===!0||me===!0)&&(fe=me===!0?Rl(z,Y,V,st,te):li(z,Y,V),O&&z.isNodeMaterial&&O.onUpdateProgram(z,fe,Pt));let Ne=!1,ve=!1,be=!1,le=fe.getUniforms(),Te=Pt.uniforms;if(Lt.useProgram(fe.program)&&(Ne=!0,ve=!0,be=!0),z.id!==D&&(D=z.id,ve=!0),Ne||L!==I){Lt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),le.setValue(K,"projectionMatrix",I.projectionMatrix),le.setValue(K,"viewMatrix",I.matrixWorldInverse);let Be=le.map.cameraPosition;Be!==void 0&&Be.setValue(K,ne.setFromMatrixPosition(I.matrixWorld)),ut.logarithmicDepthBuffer&&le.setValue(K,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&le.setValue(K,"isOrthographic",I.isOrthographicCamera===!0),L!==I&&(L=I,ve=!0,be=!0)}if(Pt.needsLights&&(Oe.state.sunShadowMap.length>0&&le.setValue(K,"sunShadowMap",Oe.state.sunShadowMap,Vt),Oe.state.directionalShadowMap.length>0&&le.setValue(K,"directionalShadowMap",Oe.state.directionalShadowMap,Vt),Oe.state.spotShadowMap.length>0&&le.setValue(K,"spotShadowMap",Oe.state.spotShadowMap,Vt),Oe.state.pointShadowMap.length>0&&le.setValue(K,"pointShadowMap",Oe.state.pointShadowMap,Vt)),V.isSkinnedMesh){le.setOptional(K,V,"bindMatrix"),le.setOptional(K,V,"bindMatrixInverse");let we=V.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),le.setValue(K,"boneTexture",we.boneTexture,Vt))}V.isBatchedMesh&&(le.setOptional(K,V,"batchingTexture"),le.setValue(K,"batchingTexture",V._matricesTexture,Vt),le.setOptional(K,V,"batchingIdTexture"),le.setValue(K,"batchingIdTexture",V._indirectTexture,Vt),le.setOptional(K,V,"batchingColorTexture"),V._colorsTexture!==null&&le.setValue(K,"batchingColorTexture",V._colorsTexture,Vt));let en=N.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&H.update(V,N,fe),(ve||Pt.receiveShadow!==V.receiveShadow)&&(Pt.receiveShadow=V.receiveShadow,le.setValue(K,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&Y.environment!==null&&(Te.envMapIntensity.value=Y.environmentIntensity),Te.dfgLUT!==void 0&&(Te.dfgLUT.value=Ix()),ve){if(le.setValue(K,"toneMappingExposure",T.toneMappingExposure),Pt.needsLights&&Ms(Te,be),nt&&z.fog===!0&&Rt.refreshFogUniforms(Te,nt),Rt.refreshMaterialUniforms(Te,z,tt,j,S.state.transmissionRenderTarget[I.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let we=_,Be=0;for(let dn of S.state.lightProbeGridArray)dn.texture!==null&&(we.textures[Be]=dn.texture,we.min[Be]=dn.boundingBox.min,we.max[Be]=dn.boundingBox.max,we.resolution[Be]=dn.resolution,we.intensity[Be]=dn.intensity,Be++);for(let dn in we)we[dn].length=Be;Te.probesSH.value=we.textures,Te.probesMin.value=we.min,Te.probesMax.value=we.max,Te.probesResolution.value=we.resolution,Te.probesIntensity.value=we.intensity}$s.upload(K,ki(Pt),Te,Vt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&($s.upload(K,ki(Pt),Te,Vt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&le.setValue(K,"center",V.center),le.setValue(K,"modelViewMatrix",V.modelViewMatrix),le.setValue(K,"normalMatrix",V.normalMatrix),le.setValue(K,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let we=z.uniformsGroups;for(let Be=0,dn=we.length;Be<dn;Be++){let Vi=we[Be];Dt.update(Vi,fe),Dt.bind(Vi,fe)}}return fe}function Ms(I,Y){I.ambientLightColor.needsUpdate=Y,I.sunLights.needsUpdate=Y,I.sunLightShadows.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function ci(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(I,Y,N){let z=Q.get(I);z.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Q.get(I.texture).__webglTexture=Y,Q.get(I.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:N,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Y){let N=Q.get(I);N.__webglFramebuffer=Y,N.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(I,Y=0,N=0){U=I,J=Y,$=N;let z=null,V=!1,nt=!1;if(I){let st=Q.get(I);if(st.__useDefaultFramebuffer!==void 0){Lt.bindFramebuffer(K.FRAMEBUFFER,st.__webglFramebuffer),G.copy(I.viewport),Z.copy(I.scissor),rt=I.scissorTest,Lt.viewport(G),Lt.scissor(Z),Lt.setScissorTest(rt),D=-1;return}else if(st.__webglFramebuffer===void 0)Vt.setupRenderTarget(I);else if(st.__hasExternalTextures)Vt.rebindTextures(I,Q.get(I.texture).__webglTexture,Q.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let _t=I.depthTexture;if(st.__boundDepthTexture!==_t){if(_t!==null&&Q.has(_t)&&(I.width!==_t.image.width||I.height!==_t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(I)}}let ht=I.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(nt=!0);let St=Q.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(St[Y])?z=St[Y][N]:z=St[Y],V=!0):I.samples>0&&Vt.useMultisampledRTT(I)===!1?z=Q.get(I).__webglMultisampledFramebuffer:Array.isArray(St)?z=St[N]:z=St,G.copy(I.viewport),Z.copy(I.scissor),rt=I.scissorTest}else G.copy(At).multiplyScalar(tt).round(),Z.copy(Wt).multiplyScalar(tt).round(),rt=Xt;if(N!==0&&(z=C),Lt.bindFramebuffer(K.FRAMEBUFFER,z)&&Lt.drawBuffers(I,z),Lt.viewport(G),Lt.scissor(Z),Lt.setScissorTest(rt),V){let st=Q.get(I.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+Y,st.__webglTexture,N)}else if(nt){let st=Y;for(let ht=0;ht<I.textures.length;ht++){let St=Q.get(I.textures[ht]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+ht,St.__webglTexture,N,st)}}else if(I!==null&&N!==0){let st=Q.get(I.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,st.__webglTexture,N)}D=-1};function or(I){let Y=Q.get(I);return(Y.__readFormat!==I.format||Y.__readType!==I.type)&&(Y.__readFormat=I.format,Y.__readType=I.type,Y.__formatReadable=ut.textureFormatReadable(I.format),Y.__typeReadable=ut.textureTypeReadable(I.type)),Y}this.readRenderTargetPixels=function(I,Y,N,z,V,nt,it,st=0){if(!(I&&I.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ht=Q.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&it!==void 0&&(ht=ht[it]),Array.isArray(ht)&&(ht=ht[0]),ht){let St=Lt.getBoundFramebuffer(K.READ_FRAMEBUFFER);Lt.bindFramebuffer(K.READ_FRAMEBUFFER,ht);try{let _t=I.textures[st],Ft=_t.format,pt=_t.type;I.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+st);let Ut=or(_t);if(Ut.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-z&&N>=0&&N<=I.height-V&&K.readPixels(Y,N,z,V,Tt.convert(Ft),Tt.convert(pt),nt)}finally{Lt.bindFramebuffer(K.READ_FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(I,Y,N,z,V,nt,it,st=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ht=Q.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&it!==void 0&&(ht=ht[it]),Array.isArray(ht)&&(ht=ht[0]),ht)if(Y>=0&&Y<=I.width-z&&N>=0&&N<=I.height-V){let St=Lt.getBoundFramebuffer(K.READ_FRAMEBUFFER);Lt.bindFramebuffer(K.READ_FRAMEBUFFER,ht);let _t=I.textures[st],Ft=_t.format,pt=_t.type;I.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+st);let Ut=or(_t);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,se),K.bufferData(K.PIXEL_PACK_BUFFER,nt.byteLength,K.STREAM_READ),K.readPixels(Y,N,z,V,Tt.convert(Ft),Tt.convert(pt),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),Lt.bindFramebuffer(K.READ_FRAMEBUFFER,St);let te=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Cu(K,te,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,se),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,nt),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(se),K.deleteSync(te),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Y=null,N=0){let z=Math.pow(2,-N),V=Math.floor(I.image.width*z),nt=Math.floor(I.image.height*z),it=Y!==null?Y.x:0,st=Y!==null?Y.y:0;Vt.setTexture2D(I,0),Lt.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,N,0,0,it,st,V,nt),Lt.unbindTexture()},this.copyTextureToTexture=function(I,Y,N=null,z=null,V=0,nt=0){let it,st,ht,St,_t,Ft,pt,Ut,se,te=I.isCompressedTexture?I.mipmaps[nt]:I.image;if(N!==null)it=N.max.x-N.min.x,st=N.max.y-N.min.y,ht=N.isBox3?N.max.z-N.min.z:1,St=N.min.x,_t=N.min.y,Ft=N.isBox3?N.min.z:0;else{let le=Math.pow(2,-V);it=Math.floor(I.width*le),st=Math.floor(I.height*le),I.isDataArrayTexture?ht=te.depth:I.isData3DTexture?ht=Math.floor(te.depth*le):ht=1,St=0,_t=0,Ft=0}z!==null?(pt=z.x,Ut=z.y,se=z.z):(pt=0,Ut=0,se=0);let Qt=Tt.convert(Y.format),Re=Tt.convert(Y.type),Pt;Y.isData3DTexture?(Vt.setTexture3D(Y,0),Pt=K.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Vt.setTexture2DArray(Y,0),Pt=K.TEXTURE_2D_ARRAY):(Vt.setTexture2D(Y,0),Pt=K.TEXTURE_2D),Lt.activeTexture(K.TEXTURE0),Lt.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,Y.flipY),Lt.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Lt.pixelStorei(K.UNPACK_ALIGNMENT,Y.unpackAlignment);let Oe=Lt.getParameter(K.UNPACK_ROW_LENGTH),bt=Lt.getParameter(K.UNPACK_IMAGE_HEIGHT),me=Lt.getParameter(K.UNPACK_SKIP_PIXELS),fe=Lt.getParameter(K.UNPACK_SKIP_ROWS),Ne=Lt.getParameter(K.UNPACK_SKIP_IMAGES);Lt.pixelStorei(K.UNPACK_ROW_LENGTH,te.width),Lt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,te.height),Lt.pixelStorei(K.UNPACK_SKIP_PIXELS,St),Lt.pixelStorei(K.UNPACK_SKIP_ROWS,_t),Lt.pixelStorei(K.UNPACK_SKIP_IMAGES,Ft);let ve=I.isDataArrayTexture||I.isData3DTexture,be=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){let le=Q.get(I),Te=Q.get(Y),en=Q.get(le.__renderTarget),we=Q.get(Te.__renderTarget);Lt.bindFramebuffer(K.READ_FRAMEBUFFER,en.__webglFramebuffer),Lt.bindFramebuffer(K.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Be=0;Be<ht;Be++)ve&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Q.get(I).__webglTexture,V,Ft+Be),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Q.get(Y).__webglTexture,nt,se+Be)),K.blitFramebuffer(St,_t,St+it,_t+st,pt,Ut,pt+it,Ut+st,K.DEPTH_BUFFER_BIT,K.NEAREST);Lt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(V!==0||I.isRenderTargetTexture||Q.has(I)){let le=Q.get(I),Te=Q.get(Y);Lt.bindFramebuffer(K.READ_FRAMEBUFFER,F),Lt.bindFramebuffer(K.DRAW_FRAMEBUFFER,k);for(let en=0;en<ht;en++)ve?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,le.__webglTexture,V,Ft+en):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,le.__webglTexture,V),be?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Te.__webglTexture,nt,se+en):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Te.__webglTexture,nt),V!==0?K.blitFramebuffer(St,_t,St+it,_t+st,pt,Ut,pt+it,Ut+st,K.COLOR_BUFFER_BIT,K.NEAREST):be?K.copyTexSubImage3D(Pt,nt,pt,Ut,se+en,St,_t,it,st):K.copyTexSubImage2D(Pt,nt,pt,Ut,St,_t,it,st);Lt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else be?I.isDataTexture||I.isData3DTexture?K.texSubImage3D(Pt,nt,pt,Ut,se,it,st,ht,Qt,Re,te.data):Y.isCompressedArrayTexture?K.compressedTexSubImage3D(Pt,nt,pt,Ut,se,te.width,te.height,ht,Qt,te.data):K.texSubImage3D(Pt,nt,pt,Ut,se,it,st,ht,Qt,Re,te):I.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,nt,pt,Ut,it,st,Qt,Re,te.data):I.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,nt,pt,Ut,te.width,te.height,Qt,te.data):K.texSubImage2D(K.TEXTURE_2D,nt,pt,Ut,it,st,Qt,Re,te);Lt.pixelStorei(K.UNPACK_ROW_LENGTH,Oe),Lt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,bt),Lt.pixelStorei(K.UNPACK_SKIP_PIXELS,me),Lt.pixelStorei(K.UNPACK_SKIP_ROWS,fe),Lt.pixelStorei(K.UNPACK_SKIP_IMAGES,Ne),nt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&K.generateMipmap(Pt),Lt.unbindTexture()},this.initRenderTarget=function(I){Q.get(I).__webglFramebuffer===void 0&&Vt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Vt.setTextureCube(I,0):I.isData3DTexture?Vt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Vt.setTexture2DArray(I,0):Vt.setTexture2D(I,0),Lt.unbindTexture()},this.resetState=function(){J=0,$=0,U=null,Lt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var Kt=(i,t,e)=>i<t?t:i>e?e:i,ue=(i,t,e)=>i+(t-i)*e,He=(i,t,e)=>(e=Kt((e-i)/(t-i),0,1),e*e*(3-2*e)),We=i=>()=>(i=i*16807%2147483647)/2147483647;var Ui=new Uint8Array(512);{let i=We(1337),t=[...Array(256).keys()];for(let e=255;e>0;e--){let n=i()*(e+1)|0;[t[e],t[n]]=[t[n],t[e]]}for(let e=0;e<512;e++)Ui[e]=t[e&255]}var Zr=new Float32Array(256),Jr=new Float32Array(256);for(let i=0;i<256;i++)Zr[i]=Math.cos(i*2.399963),Jr[i]=Math.sin(i*2.399963);function Vn(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=e&255,l=n&255,a=s*s*s*(s*(s*6-15)+10),c=r*r*r*(r*(r*6-15)+10),h=Ui[Ui[o]+l],f=Ui[Ui[o+1]+l],u=Ui[Ui[o]+l+1],p=Ui[Ui[o+1]+l+1],g=Zr[h]*s+Jr[h]*r,v=Zr[f]*(s-1)+Jr[f]*r,d=Zr[u]*s+Jr[u]*(r-1),m=Zr[p]*(s-1)+Jr[p]*(r-1),y=g+a*(v-g),b=d+a*(m-d);return(y+c*(b-y))*1.5}function ei(i,t,e){let n=0,s=.5;for(let r=0;r<e;r++)n+=s*Vn(i,t),i=i*2.03+17.1,t=t*2.03+9.7,s*=.5;return n}function cl(i,t,e){let n=0,s=.5,r=1,o=0;for(let l=0;l<e;l++){let a=1-Math.abs(Vn(i,t));a*=a,a*=r,r=Kt(a*1.6,0,1),n+=a*s,o+=s,i=i*2.07+31.4,t=t*2.07+11.2,s*=.5}return n/o}function ts(i,t=4){let e=i.match(/[MLCZ]|-?\d*\.?\d+(?:e-?\d+)?/gi)||[],n=[],s=0,r=null,o="",l=0,a=0,c=()=>+e[s++];for(;s<e.length;)if(/[MLCZ]/i.test(e[s])&&(o=e[s++].toUpperCase()),o=="M")l=c(),a=c(),r={p:[[l,a]],closed:!1},n.push(r),o="L";else if(o=="L")l=c(),a=c(),r.p.push([l,a]);else if(o=="C"){let h=c(),f=c(),u=c(),p=c(),g=c(),v=c(),d=Math.hypot(h-l,f-a)+Math.hypot(u-h,p-f)+Math.hypot(g-u,v-p),m=Math.max(2,Math.ceil(d/t));for(let y=1;y<=m;y++){let b=y/m,_=1-b;r.p.push([_*_*_*l+3*_*_*b*h+3*_*b*b*u+b*b*b*g,_*_*_*a+3*_*_*b*f+3*_*b*b*p+b*b*b*v])}l=g,a=v}else o=="Z"?(r.p.push([...r.p[0]]),r.closed=!0,[l,a]=r.p[0],o=""):s++;return n}function Lx(i){let t=[],e=null;for(let n of i){let s=n.p[0];if(e){let r=e[e.length-1],o=e[e.length-2]||r,l=n.p[1]||s,a=Math.atan2(r[1]-o[1],r[0]-o[0]),c=Math.atan2(l[1]-s[1],l[0]-s[0]),h=Math.abs(Math.atan2(Math.sin(a-c),Math.cos(a-c)));if(Math.hypot(r[0]-s[0],r[1]-s[1])<.6&&h<1){e.push(...n.p.slice(1));continue}}e=n.p.slice(),t.push(e)}return t.filter(n=>n.length>1)}function ni(i,t){let e=[0];for(let l=1;l<i.length;l++)e.push(e[l-1]+Math.hypot(i[l][0]-i[l-1][0],i[l][1]-i[l-1][1]));let n=e[e.length-1],s=Math.max(1,Math.round(n/t)),r=[],o=0;for(let l=0;l<=s;l++){let a=n*l/s;for(;o<e.length-2&&e[o+1]<a;)o++;let c=(a-e[o])/(e[o+1]-e[o]||1);r.push([i[o][0]+(i[o+1][0]-i[o][0])*c,i[o][1]+(i[o+1][1]-i[o][1])*c])}return r}var qn=(i,t)=>[Math.round((i-90)/.43-1880),Math.round((t-32)/.43-800)];var es=i=>{let t=i.map(n=>qn(...n)),e="M"+t[0];for(let n=0;n<t.length-1;n++){let s=t[n-1]||t[n],r=t[n],o=t[n+1],l=t[n+2]||o;e+=`C${[r[0]+(o[0]-s[0])/6,r[1]+(o[1]-s[1])/6]} ${[o[0]-(l[0]-r[0])/6,o[1]-(l[1]-r[1])/6]} ${o}`}return e},ih=[["fast","Grand Coast Highway",[[400,342],[408,480],[480,505],[620,510],[790,505],[802,395],[812,343]]],["mountain","Serpent Pass touge",[[455,342],[490,400],[465,440],[525,455],[545,415],[590,440],[610,490]]],["secondary","Canyon Run",[[610,490],[680,470],[700,420],[770,430],[802,395]]],["main","Festival Drag Strip",[[140,385],[215,416],[300,400]]],["mountain","East Hills Drift Descent",[[1180,300],[1130,350],[1175,390],[1130,420],[1190,470],[1230,488]]],["main","Coast Road East",[[980,342],[1040,300],[1095,205],[1160,175],[1245,185]]],["secondary","Lighthouse Lap",[[665,620],[590,590],[570,615],[610,650],[665,620]]],["secondary","Southport Docks Loop",[[1090,665],[1040,640],[960,650],[945,675],[1040,690],[1090,665]]],["bridge","Southport Link",[[1035,590],[1030,625],[1040,640]]]],hl=[["Snowcap Summit Climb",[[455,360],[430,320],[475,300],[440,255],[500,240],[520,275],[575,255],[560,225]]],["Glacier Hairpins",[[600,385],[625,355],[590,345],[640,320],[610,305],[665,285],[720,300],[750,345]]],["Northwood Ridge Trail",[[850,200],[800,160],[830,135],[775,115],[800,70],[860,55],[930,65],[1010,90],[1040,150],[975,195]]],["East Hills Sky Climb",[[1100,385],[1140,355],[1105,325],[1150,290],[1120,250],[1175,235],[1145,195],[1200,160],[1250,185]]],["Savanna Gravel Loop",[[140,300],[200,265],[270,275],[305,325]]]],Kr=[[150,345],[232,292],[340,312],[440,272],[565,292],[690,282],[775,212],[905,205],[1060,190],[1180,215],[1262,300],[1230,440],[1222,560],[1125,668],[1e3,682],[850,645],[615,628],[545,500],[440,480],[315,425],[190,412],[150,345]],ul=[[150,345,"Amberveld"],[440,272,"Snowcap"],[905,205,"Northwood"],[1262,300,"East Hills"],[1222,560,"Akari"],[1e3,682,"Southport"],[615,628,"Lighthouse"],[315,425,"Pine Valley"]],$r=[[215,400,"F","#ff2e88","Harbor Festival","Main stage and drag strip: the hub for seasonal events."],[545,455,"D","#57f2b0","Serpent Pass Drift Zone","Chain the hairpins for a drift score."],[1150,405,"D","#57f2b0","East Hills Drift Descent","Downhill switchbacks on the east side."],[640,505,"S","#ffd23f","Coast Highway Speed Trap","Longest flat run on the map."],[1005,325,"S","#ffd23f","Expressway Speed Camera","Flat out from Old Town."],[235,345,"J","#35d0d8","Savanna Big Jump","Stunt ramp over the dunes."],[955,420,"G","#ff8a1f","Harbor Garage","Repair, paint and tune."],[470,345,"\u26FD","#ffffff","Pine Hollow Fuel","Refuel before the climb."],[1285,165,"P","#c64bff","Summit Photo Spot","Sunset view over the whole island."],[615,620,"T","#ff5a3c","Lighthouse Time Trial","One clean lap round the isle."],[1e3,665,"H","#ff5a3c","Docks Heist","Container yards by the water."]],Dx={"roads-town":["city",10.5],"roads-pass":["mountain",9],"roads-hollow":["rural",8],"roads-northwood":["rural",8],"roads-village":["village",6],"roads-kingsway":["city",11.5],"roads-akari":["city",11],"roads-bridges":["bridge",10.5],"roads-amberveld":["rural",9]},pf={main:12,mountain:8.5,tunnel:8.5,secondary:8,fast:14,bridge:10},nh={city:0,rural:1,secondary:1,mountain:2,tunnel:2,fast:3,main:3,bridge:4,village:5,trail:6};function mf(i){let t=[];return i.querySelectorAll("#roads path").forEach(e=>{let[n,s]=Dx[e.id];Lx(ts(e.getAttribute("d"))).forEach(r=>t.push({name:e.id,cls:nh[n],kind:n,w:s,set:"old",pts:r}))}),i.querySelectorAll("#new-roads path[class^=new]").forEach(e=>{let n=e.getAttribute("class").slice(4),s=(e.querySelector("title")||{textContent:""}).textContent;ts(e.getAttribute("d")).forEach(r=>t.push({name:s,cls:nh[n],kind:n,w:pf[n],set:"new",pts:r.p}))}),ih.forEach(([e,n,s])=>t.push({name:n,cls:nh[e],kind:e,w:pf[e],set:"new",pts:ts(es(s))[0].p})),hl.forEach(([e,n])=>t.push({name:e,cls:6,kind:"trail",w:3.4,set:"cycle",pts:ts(es(n))[0].p})),t}var fh={};Qf(fh,{C:()=>kt,F:()=>lt,G:()=>ae,H:()=>cn,N:()=>Ae,NX:()=>xt,NZ:()=>ge,SH:()=>ii,SW:()=>an,SX:()=>rh,SZ:()=>Qr,X0:()=>Ie,Z0:()=>Le,at:()=>ln,bil:()=>Ee,blur:()=>Oi,cellKey:()=>xf,erode:()=>lh,finish:()=>hh,graph:()=>ch,hashNodes:()=>fl,masks:()=>oh,onLand:()=>Fx,railDist:()=>dl,shadowSweep:()=>uh,shape:()=>ah});var kt=2.5,xt=1281,ge=769,Ie=-2050,Le=-980,rh=(xt-1)*kt,Qr=(ge-1)*kt,Ae=xt*ge,lt={},ln=(i,t)=>Kt(Math.round((t-Le)/kt),0,ge-1)*xt+Kt(Math.round((i-Ie)/kt),0,xt-1);function Ee(i,t,e){let n=Kt((t-Ie)/kt,0,xt-1.001),s=Kt((e-Le)/kt,0,ge-1.001),r=n|0,o=s|0;n-=r,s-=o;let l=o*xt+r;return(i[l]*(1-n)+i[l+1]*n)*(1-s)+(i[l+xt]*(1-n)+i[l+xt+1]*n)*s}var cn=(i,t)=>Ee(lt.h,i,t);function sh(i,t){let n=new Float32Array(Ae),s=Math.max(xt,ge),r=new Float32Array(s),o=new Float32Array(s),l=new Int32Array(s),a=new Float32Array(s+1);for(let h=0;h<Ae;h++)n[h]=i[h]>127==t?0:1e9;let c=h=>{let f=0;l[0]=0,a[0]=-1e9,a[1]=1e9;for(let u=1;u<h;u++){let p;do{let g=l[f];p=(r[u]+u*u-(r[g]+g*g))/(2*u-2*g)}while(p<=a[f]&&--f>-1);f++,l[f]=u,a[f]=p,a[f+1]=1e9}f=0;for(let u=0;u<h;u++){for(;a[f+1]<u;)f++;let p=l[f];o[u]=(u-p)*(u-p)+r[p]}};for(let h=0;h<xt;h++){for(let f=0;f<ge;f++)r[f]=n[f*xt+h];c(ge);for(let f=0;f<ge;f++)n[f*xt+h]=o[f]}for(let h=0;h<ge;h++){let f=h*xt;for(let u=0;u<xt;u++)r[u]=n[f+u];c(xt);for(let u=0;u<xt;u++)n[f+u]=Math.sqrt(o[u])*kt}return n}function Oi(i,t,e=3){let n=Float32Array.from(i),s=new Float32Array(Ae);for(let r=0;r<e;r++){for(let o=0;o<ge;o++){let l=o*xt,a=0;for(let c=-t;c<=t;c++)a+=n[l+Kt(c,0,xt-1)];for(let c=0;c<xt;c++)s[l+c]=a/(2*t+1),a+=n[l+Math.min(xt-1,c+t+1)]-n[l+Math.max(0,c-t)]}for(let o=0;o<xt;o++){let l=0;for(let a=-t;a<=t;a++)l+=s[Kt(a,0,ge-1)*xt+o];for(let a=0;a<ge;a++)n[a*xt+o]=l/(2*t+1),l+=s[Math.min(ge-1,a+t+1)*xt+o]-s[Math.max(0,a-t)*xt+o]}}return n}function oh(i){let t=document.createElement("canvas");t.width=xt,t.height=ge;let e=t.getContext("2d",{willReadFrequently:!0}),n=l=>{e.setTransform(1,0,0,1,0,0),e.fillStyle="#000",e.fillRect(0,0,xt,ge),e.setTransform(1/kt,0,0,1/kt,-Ie/kt+.5,-Le/kt+.5),e.fillStyle=e.strokeStyle="#fff",l();let a=e.getImageData(0,0,xt,ge).data,c=new Uint8Array(Ae);for(let h=0;h<Ae;h++)c[h]=a[h*4];return c},s=l=>[...i.querySelectorAll("#land path")].filter(a=>a.getAttribute("fill")==l&&!a.closest("clipPath")).map(a=>new Path2D(a.getAttribute("d"))),r=l=>n(()=>s(l).forEach(a=>e.fill(a))),o=new Path2D(i.querySelector("#village-river").getAttribute("d"));lt.land=n(()=>{s("#6f9a57").concat(s("#a9a698")).forEach(l=>e.fill(l)),e.strokeStyle="#000",e.lineWidth=13,e.stroke(o)}),lt.sand=r("#dcb568"),lt.snow=r("#e9eef0"),lt.city=r("#a9a698"),lt.vill=r("#b9cf72")}function ah(){let i=sh(lt.land,!1),t=sh(lt.land,!0),e=lt.sd=new Float32Array(Ae);for(let c=0;c<Ae;c++)e[c]=i[c]>0?i[c]-kt/2:-(t[c]-kt/2);lt.sd=Oi(e,1,2);let n=lt.cityD=sh(lt.city,!0),s=Oi(lt.snow,14),r=Oi(lt.snow,40),o=Oi(lt.sand,8),l=Oi(lt.vill,5),a=lt.h=new Float32Array(Ae);lt.sandB=o,lt.snowB=s,lt.villB=l;for(let c=0;c<ge;c++)for(let h=0;h<xt;h++){let f=c*xt+h,u=Ie+h*kt,p=Le+c*kt,g=lt.sd[f];if(g<=0){let O=-g;a[f]=-Math.min(O*.14,5)-Math.min(Math.max(0,O-20)*.12,26)-.05;continue}let v=u+ei(u/170,p/170,3)*70,d=p+ei(u/170+40,p/170,3)*70,m=He(.04,.8,s[f]/255),y=He(.02,.7,r[f]/255),b=o[f]/255,_=l[f]/255,w=m+y>.01?cl(v/235,d/235,6):0,S=6+(ei(v/210,d/210,5)+.42)*34*(1-_)+y*(26+46*w)+m*(34+185*w*w);S=ue(S,6+(ei(u/170,p/170,4)+.35)*10+Math.max(0,Vn(u/90+7,p/90)-.42)*62,b),S=ue(S,6.5+ei(u/60,p/60,3)*3,_);let x=1-He(4,70,n[f]);S=ue(S,4,x);let M=He(-.12,.22,Vn(u/190+3,p/190-8))*(1-b)*(1-_),R=ue(58,14,M),T=ue(g*.075,S,He(0,R,g)),A=Math.min(4,g*1.7);a[f]=ue(T,A,1-He(0,14,n[f]))}}function lh(i){let t=lt.h,e=We(4242),n=[];for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++){let a=2.6-Math.hypot(l,o);a>0&&n.push([o*xt+l,a])}let s=n.reduce((o,l)=>o+l[1],0);n.forEach(o=>o[1]/=s);let r=[];for(let o=0;o<Ae;o+=3)t[o]>14&&lt.sd[o]>12&&lt.cityD[o]>30&&r.push(o);if(r.length)for(let o=0;o<i;o++){let l=r[e()*r.length|0],a=l%xt+e(),c=(l/xt|0)+e(),h=0,f=0,u=1,p=1,g=0;for(let v=0;v<34;v++){let d=a|0,m=c|0;if(d<3||m<3||d>xt-5||m>ge-5)break;let y=a-d,b=c-m,_=m*xt+d,w=t[_],S=t[_+1],x=t[_+xt],M=t[_+xt+1],R=(S-w)*(1-b)+(M-x)*b,T=(x-w)*(1-y)+(M-S)*y,A=w*(1-y)*(1-b)+S*y*(1-b)+x*(1-y)*b+M*y*b;h=h*.08-R*.92,f=f*.08-T*.92;let O=Math.hypot(h,f);if(O<1e-5||(h/=O,f/=O,a+=h,c+=f,a<3||c<3||a>xt-5||c>ge-5))break;let C=Nx(t,a,c),F=C-A;if(C<3)break;let k=Math.max(-F*u*p*1.6,.04);if(g>k||F>0){let J=F>0?Math.min(F,g):(g-k)*.3;g-=J,t[_]+=J*(1-y)*(1-b),t[_+1]+=J*y*(1-b),t[_+xt]+=J*(1-y)*b,t[_+xt+1]+=J*y*b}else{let J=Math.min((k-g)*.32,-F);for(let[$,U]of n)t[_+$]-=J*U;g+=J}u=Math.sqrt(Math.max(0,u*u-F*3)),p*=.985}}}var Nx=(i,t,e)=>{let n=t|0,s=e|0;t-=n,e-=s;let r=s*xt+n;return(i[r]*(1-t)+i[r+1]*t)*(1-e)+(i[r+xt]*(1-t)+i[r+xt+1]*t)*e},ae={x:[],z:[],y:[],adj:[],road:[],wet:[]},xf=(i,t,e)=>Math.floor(i/e)*100003+Math.floor(t/e);function fl(i,t){let e=new Map;for(let n=0;n<ae.x.length;n++){if(t&&!t(n))continue;let s=xf(ae.x[n],ae.z[n],i),r=e.get(s);r?r.push(n):e.set(s,[n])}return(n,s,r)=>{let o=Math.floor(n/i),l=Math.floor(s/i);for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){let h=e.get((o+a)*100003+l+c);if(h)for(let f of h)r(f)}}}function ch(i){let e=i.map(A=>ni(A.pts,4));i.forEach((A,O)=>{if(A.set!="old")for(let C of[0,1]){let F=e[O],k=C?F[F.length-1]:F[0],J=A.set=="cycle"?40:380,$=null,U=C?F[F.length-4]:F[3],D=U&&Math.hypot(k[0]-U[0],k[1]-U[1])||1,L=U?(k[0]-U[0])/D:0,G=U?(k[1]-U[1])/D:0;if(e.forEach((Z,rt)=>{if(rt!=O&&i[rt].set!="cycle")for(let E of Z){let X=E[0]-k[0],q=E[1]-k[1],j=Math.hypot(X,q),tt=j<34?j:j*(1.5-.5*(X*L+q*G)/j)+30;tt<J&&(J=tt,$=E)}}),$){let Z=Math.hypot($[0]-k[0],$[1]-k[1]);if(Z>3){let rt=[];if(Z<=34)rt.push([...$]);else{let E=Z*.45,X=[k[0]+L*E,k[1]+G*E],q=Math.ceil(Z/8);for(let j=1;j<=q;j++){let tt=j/q,dt=1-tt;rt.push([dt*dt*k[0]+2*dt*tt*X[0]+tt*tt*$[0],dt*dt*k[1]+2*dt*tt*X[1]+tt*tt*$[1]])}(lt.links||(lt.links=[])).push([k,...rt])}for(let E of rt)C?A.pts.push(E):A.pts.unshift(E)}}}}),i.forEach((A,O)=>{A.p=ni(A.pts,4),A.i0=ae.x.length,A.p.forEach((C,F)=>{let k=ae.x.length;if(ae.x.push(C[0]),ae.z.push(C[1]),ae.road.push(O),ae.adj.push([]),F){let J=Math.hypot(C[0]-A.p[F-1][0],C[1]-A.p[F-1][1]);ae.adj[k].push([k-1,J]),ae.adj[k-1].push([k,J])}}),A.i1=ae.x.length});let n=fl(8),s=ae.x.length;for(let A=0;A<s;A++)n(ae.x[A],ae.z[A],O=>{if(O<=A||ae.road[A]==ae.road[O]&&O-A<10)return;let C=Math.hypot(ae.x[A]-ae.x[O],ae.z[A]-ae.z[O]);C<5.2&&(ae.adj[A].push([O,C]),ae.adj[O].push([A,C]))});let r=Oi(lt.h,4,2),o=new Float32Array(s),l=new Uint8Array(s),a=new Float32Array(s);for(let A=0;A<s;A++){let O=ae.x[A],C=ae.z[A],F=Ee(lt.sd,O,C);ae.wet[A]=F<1?1:0,o[A]=F>0?Math.max(3.2,Ee(r,O,C)):4.6+Math.min(6,-F*.06),lt.city[ln(O,C)]>127&&F>3&&(o[A]=4,l[A]=1);let k=i[ae.road[A]];a[A]=[.05,.1,.135,.075,.07,.07,.2][k.cls]}let c=(A,O)=>{for(let C=0;C<70;C++){let F=0,k=J=>{for(let[$,U]of ae.adj[J]){let D=(a[J]+a[$])*.5*U,L=A[$]+O*D;(O>0?L<A[J]-.001:L>A[J]+.001)&&(A[J]=L,F=1)}};for(let J=0;J<s;J++)k(J);for(let J=s-1;J>=0;J--)k(J);if(!F)break}return A},h=c(o.slice(),1),f=c(o.slice(),-1),u=new Float32Array(s);for(let A=0;A<s;A++)u[A]=h[A]*.6+f[A]*.4;let p=new Float32Array(s).fill(1e4),g=new Float32Array(s).fill(-1e4);for(let A=0;A<s;A++)l[A]&&(p[A]=g[A]=4);c(p,1),c(g,-1);for(let A=0;A<24;A++)for(let O=0;O<s;O++){let C=0,F=ae.adj[O];for(let[k]of F)C+=u[k];u[O]=Kt(u[O]*.4+C/F.length*.6,g[O],p[O])}ae.y=u,ae.n=s;let v=lt.rf=new Float32Array(Ae),d=lt.rd=new Float32Array(Ae).fill(99),m=lt.rw=new Uint8Array(Ae);i.forEach(A=>{let O=A.w/2+4.5;for(let C=A.i0;C<A.i1-1;C++)for(let F=0;F<2;F++){let k=F/2,J=ue(ae.x[C],ae.x[C+1],k),$=ue(ae.z[C],ae.z[C+1],k),U=ue(u[C],u[C+1],k),D=Math.ceil((J-O-Ie)/kt),L=(J+O-Ie)/kt,G=Math.ceil(($-O-Le)/kt),Z=($+O-Le)/kt;for(let rt=G;rt<=Z;rt++)for(let E=D;E<=L;E++){if(E<0||rt<0||E>=xt||rt>=ge)continue;let X=Math.hypot(Ie+E*kt-J,Le+rt*kt-$)-A.w/2,q=rt*xt+E;X<d[q]&&X<4.5&&(d[q]=X,v[q]=U,m[q]=ae.wet[C]?2:1)}}});for(let A=0;A<3;A++){let O=v.slice();for(let C=xt+1;C<Ae-xt-1;C++)if(d[C]<9){let F=0,k=0;for(let J of[0,1,-1,xt,-xt,xt+1,xt-1,-xt+1,-xt-1])d[C+J]<9&&(F+=O[C+J],k++);v[C]=F/k}}let y=lt.h,b=new Float32Array(Ae).fill(1e5),_=new Float32Array(Ae).fill(-1e5);for(let A=0;A<Ae;A++)d[A]<2.6&&m[A]==1&&lt.sd[A]>1&&(b[A]=_[A]=v[A]);let w=1.05*kt,S=.72*kt,x=Math.SQRT2,M=(A,O,C)=>{b[O]+w*C<b[A]&&(b[A]=b[O]+w*C),_[O]-S*C>_[A]&&(_[A]=_[O]-S*C)};for(let A=0;A<2;A++){for(let O=1;O<ge-1;O++)for(let C=1;C<xt-1;C++){let F=O*xt+C;M(F,F-1,1),M(F,F-xt,1),M(F,F-xt-1,x),M(F,F-xt+1,x)}for(let O=ge-2;O>0;O--)for(let C=xt-2;C>0;C--){let F=O*xt+C;M(F,F+1,1),M(F,F+xt,1),M(F,F+xt+1,x),M(F,F+xt-1,x)}}let R=new Uint8Array(Ae);for(let A=0;A<Ae;A++){if(lt.sd[A]<=1.5)continue;let O=y[A];y[A]=_[A]>b[A]?(_[A]+b[A])/2:Kt(O,_[A],b[A]),Math.abs(y[A]-O)>.3&&(R[A]=1)}let T=y.slice();for(let A=xt+1;A<Ae-xt-1;A++)R[A]&&d[A]>1&&(y[A]=(T[A]*2+T[A-1]+T[A+1]+T[A-xt]+T[A+xt])/6);for(let A=0;A<Ae;A++)m[A]==1&&d[A]<1.6&&lt.sd[A]>1&&(y[A]=v[A]-.35);lt.cut=R}function dl(i,t){let e=lt.rl||(lt.rl=new Float32Array(Ae).fill(99));for(let[n,s]of i)for(let o=Math.ceil((s-24-Le)/kt);o<=(s+24-Le)/kt;o++)for(let l=Math.ceil((n-24-Ie)/kt);l<=(n+24-Ie)/kt;l++){if(l<0||o<0||l>=xt||o>=ge)continue;let a=Math.hypot(Ie+l*kt-n,Le+o*kt-s)-t/2,c=o*xt+l;a<e[c]&&(e[c]=a)}}function hh(){let i=lt.h,t=Oi(i,4,2),e=Oi(i,22,2);lt.ao=new Float32Array(Ae),lt.forest=new Float32Array(Ae),lt.slope=new Float32Array(Ae),lt.nx=new Float32Array(Ae),lt.nz=new Float32Array(Ae);for(let n=1;n<ge-1;n++)for(let s=1;s<xt-1;s++){let r=n*xt+s,o=Ie+s*kt,l=Le+n*kt,a=(i[r+1]-i[r-1])/(2*kt),c=(i[r+xt]-i[r-xt])/(2*kt),h=1/Math.sqrt(1+a*a+c*c);lt.nx[r]=-a*h,lt.nz[r]=-c*h,lt.slope[r]=Math.hypot(a,c),lt.ao[r]=Kt(1-Math.max(0,t[r]-i[r])*.075-Math.max(0,e[r]-i[r])*.013,.35,1);let f=lt.sandB[r]/255,u=lt.villB[r]/255,p=He(-.3,.12,ei(o/120,l/120,3))*.95;p*=1-He(.75,1.25,lt.slope[r]),p*=1-He(105,150,i[r]+Vn(o/40,l/40)*24),p*=He(2.2,6,i[r])*He(5,16,lt.cityD[r])*(1-f*.93)*(1-u*.88),lt.forest[r]=p}lt.edge=lt.rd.slice()}function Fx(i,t){return Ee(lt.sd,i,t)>0}var an=320,ii=192,ns=new Float32Array(an*ii),jr=new Float32Array(an*ii),gf=!1;function uh(i,t,e){if(!gf){for(let f=0;f<ii;f++)for(let u=0;u<an;u++)jr[f*an+u]=lt.h[Math.min(ge-1,f*4+2)*xt+Math.min(xt-1,u*4+2)];gf=!0}let n=Math.hypot(i,e)||1e-4,s=i/n,r=e/n,o=Math.max(Math.abs(s),Math.abs(r)),l=s/o,a=r/o,c=kt*4/o*Math.max(t,.02)/n,h=Math.abs(l)>=Math.abs(a);if(ns.fill(-60),h){let f=Math.sign(l);for(let u=1;u<an;u++){let p=f>0?an-1-u:u;for(let g=0;g<ii;g++){let v=Kt(g+a,0,ii-1.001),d=v|0,m=v-d,y=p+f,b=d*an+y,_=jr[b]*(1-m)+jr[b+an]*m,w=ns[b]*(1-m)+ns[b+an]*m;ns[g*an+p]=Math.max(_,w)-c}}}else{let f=Math.sign(a);for(let u=1;u<ii;u++){let p=f>0?ii-1-u:u;for(let g=0;g<an;g++){let v=Kt(g+l,0,an-1.001),d=v|0,m=v-d,y=p+f,b=y*an+d,_=jr[b]*(1-m)+jr[b+1]*m,w=ns[b]*(1-m)+ns[b+1]*m;ns[p*an+g]=Math.max(_,w)-c}}}return ns}var er=(i,t,e)=>new W(i,t,e),$t={uTime:{value:0},uSun:{value:er(0,1,0)},uKey:{value:er(0,1,0)},uNight:{value:0},uZen:{value:er()},uHor:{value:er()},uGlow:{value:er()},uSunC:{value:er()},uFogA:{value:6e-5},uFogB:{value:.012},uCloud:{value:.45},uWet:{value:0},uMap:{value:0},uNoise:{value:null},uWave:{value:null},uHgt:{value:null},uNrm:{value:null},uBio:{value:null},uSh:{value:null},uLit:{value:null},uLitI:{value:0},uRace:{value:0},uTurf:{value:1}};function _f(){let t=ds.toHalfFloat,e=new Uint16Array(512*512*4),n=new Float32Array(512*512),s=(a,c,h,f)=>{let u=c/512,p=h/512;return a(u*f,p*f)*(1-u)*(1-p)+a((u-1)*f,p*f)*u*(1-p)+a(u*f,(p-1)*f)*(1-u)*p+a((u-1)*f,(p-1)*f)*u*p};for(let a=0;a<512;a++)for(let c=0;c<512;c++){let h=(a*512+c)*4;e[h]=t(Kt(s((f,u)=>ei(f+3,u+3,4),c,a,7)*1.4+.5,0,1)),e[h+1]=t(Kt(s((f,u)=>ei(f+50,u+9,4),c,a,42)*1.3+.5,0,1)),e[h+2]=t(Kt(s((f,u)=>cl(f+20,u+70,4),c,a,12),0,1)),e[h+3]=t(Math.random()),n[a*512+c]=s((f,u)=>ei(f+90,u+33,5)+.35*Math.abs(Vn(f*1.7,u*1.7)),c,a,11)}let r=new jn(e,512,512,Pn,tn);r.wrapS=r.wrapT=us,r.magFilter=qe,r.minFilter=Cn,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,$t.uNoise.value=r;let o=new Uint8Array(512*512*4);for(let a=0;a<512;a++)for(let c=0;c<512;c++){let h=n[a*512+(c+1)%512]-n[a*512+(c+512-1)%512],f=n[(a+1)%512*512+c]-n[(a+512-1)%512*512+c],u=(a*512+c)*4;o[u]=Kt(128-h*900,0,255),o[u+1]=Kt(128-f*900,0,255),o[u+2]=Kt((n[a*512+c]+.4)*200,0,255),o[u+3]=255}let l=new jn(o,512,512);l.wrapS=l.wrapT=us,l.magFilter=qe,l.minFilter=Cn,l.generateMipmaps=!0,l.anisotropy=8,l.needsUpdate=!0,$t.uWave.value=l}var pl=(i,t,e,n,s)=>{let r=new jn(i,t,e,n,s);return r.magFilter=qe,r.minFilter=qe,r.needsUpdate=!0,r};function yf(){let i=new Uint16Array(Ae*2),t=new Uint8Array(Ae*4),e=new Uint8Array(Ae*4),n=ds.toHalfFloat;for(let r=0;r<Ae;r++)i[r*2]=n(lt.h[r]),i[r*2+1]=n(lt.forest[r]),t[r*4]=128+lt.nx[r]*127,t[r*4+1]=128+lt.nz[r]*127,t[r*4+2]=lt.ao[r]*255,t[r*4+3]=Kt(lt.edge[r]*20+20,0,255),e[r*4]=lt.sandB[r],e[r*4+1]=lt.snowB[r],e[r*4+2]=Kt(255-lt.cityD[r]*28,0,255),e[r*4+3]=lt.villB[r];$t.uHgt.value=pl(i,xt,ge,_i,tn);let s=pl(t,xt,ge,Pn,gn);s.generateMipmaps=!0,s.minFilter=Cn,s.anisotropy=8,$t.uNrm.value=s,$t.uBio.value=pl(e,xt,ge,Pn,gn),$t.uSh.value=pl(new Uint16Array(an*ii),an,ii,Ks,tn)}function Mf(i){let t=uh(i.x,i.y,i.z),e=$t.uSh.value,n=e.image.data;for(let s=0;s<t.length;s++)n[s]=ds.toHalfFloat(t[s]);e.needsUpdate=!0}var In=`
#ifndef HP
#define HP
varying vec3 vWP;
uniform float uTime,uNight,uFogA,uFogB,uCloud,uWet,uMap,uLitI,uRace,uTurf;uniform vec3 uSun,uKey,uZen,uHor,uGlow,uSunC;
uniform sampler2D uNoise,uWave,uHgt,uNrm,uBio,uSh,uLit;
const vec2 HO=vec2(${Ie.toFixed(1)},${Le.toFixed(1)}),HS=vec2(${rh.toFixed(1)},${Qr.toFixed(1)}),HC=vec2(${xt}.,${ge}.);
vec2 huv(vec2 p){return((p-HO)/HS*(HC-1.)+.5)/HC;}
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 hpSky(vec3 d){float y=max(d.y,0.),mu=max(dot(d,uSun),0.);vec3 c=mix(uHor,uZen,1.-pow(1.-y,2.6));
 float band=exp(-y*5.);c+=uGlow*(pow(mu,5.)*.55*band+pow(mu,28.)*.6+pow(mu,220.)*1.2);return c;}
float hpClouds(vec2 p){p+=uTime*vec2(5.,2.);float n=texture2D(uNoise,p/5200.).r*.62+texture2D(uNoise,p/1500.+.37).r*.38;return smoothstep(1.-uCloud*.72,1.12-uCloud*.5,n*1.18);}
vec3 hpFog(vec3 c,vec3 p){vec3 r=p-cameraPosition;float d=length(r);r/=d;float b=uFogB,dy=r.y*d,k=abs(dy*b)>1e-3?(1.-exp(-b*dy))/(b*dy):1.;
 float o=uFogA*d*(exp(-b*max(cameraPosition.y,0.))*k*6.+.35);float f=1.-exp(-o);float mu=max(dot(r,uSun),0.);
 vec3 fc=mix(uHor,uZen,.18)*.92+uGlow*(pow(mu,6.)*.45);return mix(c,fc,clamp(f,0.,.97));}
float hpVis(vec3 p){float s=texture2D(uSh,(p.xz-HO)/HS).r;float v=smoothstep(s-2.,s+5.,p.y);vec2 c=p.xz+uKey.xz/max(uKey.y,.18)*500.;return v*(1.-hpClouds(c)*.62*(1.-uNight));}
vec3 hpLamp(vec3 p,float g){vec2 u=huv(p.xz);vec3 l=texture2D(uLit,vec2(u.x,u.y)).rgb;return l*l*uLitI*g;}
#endif
`,Ux=`vec4 hpw=vec4(transformed,1.);
#ifdef USE_INSTANCING
hpw=instanceMatrix*hpw;
#endif
hpw=modelMatrix*hpw;vWP=hpw.xyz;
#include <project_vertex>`,vf=null,Ox=()=>vf||(vf=`float hpSv=hpVis(vWP);
`+xe.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color*=hpSv;")),Bx=0;function zx(i,t={}){let e="hp"+Bx++;return i.fog=!1,i.onBeforeCompile=n=>{Object.assign(n.uniforms,$t,t.u||{}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+(t.needU?In:`varying vec3 vWP;
`)+(t.vPars||"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(t.vNrm||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t.vert||"")).replace("#include <project_vertex>",Ux+`
`+(t.vPost||""));let s=n.fragmentShader.replace("#include <common>",`#include <common>
`+In+(t.fPars||""));s=s.replace("#include <color_fragment>",`#include <color_fragment>
`+(t.col||"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(t.rough||"")).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+(t.metal||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(t.nrm||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(t.emi||"")).replace("#include <lights_fragment_begin>",Ox()).replace("#include <aomap_fragment>",`#include <aomap_fragment>
`+(t.ao||"")).replace("#include <fog_fragment>",(t.end||"")+"gl_FragColor.rgb=hpFog(gl_FragColor.rgb,vWP);"),n.fragmentShader=s},i.customProgramCacheKey=()=>e,i}var Sn=(i,t)=>zx(new Ir(i),t);var si=64,kx=(xt-1)/si,Vx=(ge-1)/si,dh={};function Gx(i){if(dh[i])return dh[i];let t=i+1,e=[];for(let r=0;r<i;r++)for(let o=0;o<i;o++){let l=r*t+o;o+r&1?e.push(l,l+t,l+1,l+1,l+t,l+t+1):e.push(l,l+t,l+t+1,l,l+t+1,l+1)}let n=[];for(let r=0;r<t;r++)n.push(r);for(let r=1;r<t;r++)n.push(r*t+i);for(let r=i-1;r>=0;r--)n.push(i*t+r);for(let r=i-1;r>=0;r--)n.push(r*t);let s=t*t;for(let r=0;r<n.length-1;r++)e.push(n[r],n[r+1],s+r,n[r+1],s+r+1,s+r);return dh[i]={ix:new An(new Uint32Array(e),1),rim:n}}function Sf(i){let t=Sn({roughness:1,metalness:0},{fPars:`
vec3 gN;float gR,gAO,gSn;
vec4 tri(sampler2D t,vec3 p,vec3 n){vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;return texture2D(t,p.zy)*w.x+texture2D(t,p.xz)*w.y+texture2D(t,p.xy)*w.z;}
vec3 lin(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}
void ground(out vec3 col){vec2 p=vWP.xz,u=huv(p);vec4 nt=texture2D(uNrm,u),bio=texture2D(uBio,u);vec2 hf=texture2D(uHgt,u).rg;
 vec3 n;n.xz=(nt.xy*255.-128.)/127.;n.y=sqrt(max(.02,1.-dot(n.xz,n.xz)));n=normalize(n);
 float dist=length(vWP-cameraPosition),near=1.-smoothstep(60.,420.,dist),mid=1.-smoothstep(400.,1800.,dist);
 vec4 a=texture2D(uNoise,p/310.),b=texture2D(uNoise,p/47.+.3),c=texture2D(uNoise,p/6.3),r=tri(uNoise,vWP/38.,n),r2=tri(uNoise,vWP/9.,n);
 float edge=(nt.a*255.-20.)/20.,sl=1.-n.y,h=vWP.y;
 // meadow and forest floor
 vec3 g=mix(lin(74.,98.,40.),lin(118.,128.,58.),smoothstep(.3,.72,a.r));g=mix(g,lin(150.,138.,78.),smoothstep(.56,.8,a.g*.45+b.r*.6)*.55);g*=.72+.56*mix(.5,b.g,mid);g*=mix(1.,.62+.76*c.g,near);
 g=mix(g,lin(52.,60.,31.)*(.7+.6*b.r),clamp(hf.g*1.15,0.,1.)*.8);
 // savanna
 float S=smoothstep(.25,.75,bio.r+(b.r-.5)*.3);vec3 sv=mix(lin(196.,150.,84.),lin(168.,112.,58.),smoothstep(.35,.7,a.r));sv=mix(sv,lin(138.,128.,62.),smoothstep(.5,.72,b.r)*.6);sv*=.78+.44*mix(.5,b.g,mid);sv*=mix(1.,.75+.5*c.g,near);g=mix(g,sv,S);
 // village fields, laid out as strips
 float V=smoothstep(.55,.95,bio.a);if(V>0.){vec2 q=mat2(.94,-.34,.34,.94)*p,ce=floor(q/vec2(27.,19.)),f=fract(q/vec2(27.,19.));float k=h1(ce);vec3 fc=k<.3?lin(178.,164.,72.):k<.55?lin(96.,132.,48.):k<.8?lin(122.,150.,62.):lin(132.,96.,58.);
  float row=sin((k>.5?q.x:q.y)*4.2);fc*=.86+.2*row*mid+.2*(b.g-.5);float bd=min(min(f.x,1.-f.x)*27.,min(f.y,1.-f.y)*19.);fc=mix(lin(70.,92.,38.),fc,smoothstep(.6,1.3,bd));g=mix(g,fc,V*.85*smoothstep(.15,.0,sl));}
 // rock
 float strata=sin(h*.55+r.r*9.)*.5+.5;vec3 rk=mix(lin(98.,92.,86.),lin(142.,132.,120.),r.r);rk=mix(rk,lin(120.,104.,86.),strata*.45);rk*=.55+.8*r.b;rk*=mix(1.,.6+.8*r2.g,near);rk=mix(rk,lin(176.,112.,70.)*(.6+.8*r.r)*(.8+.35*strata),S);
 float rw=smoothstep(.13,.27,sl+(b.r-.5)*.12+(a.b-.5)*.05);
 col=mix(g,rk,rw);gR=mix(.94,.82,rw);
 // dirt shoulders beside roads
 float dw=(1.-smoothstep(.6,3.4,edge+(c.r-.5)*3.))*(1.-smoothstep(.75,.95,bio.b));col=mix(col,mix(lin(134.,114.,88.),lin(106.,94.,80.),c.r)*(.75+.5*c.g),dw*.75*(1.-V*.3));
 // snow
 float sn=smoothstep(82.,138.,h+(a.r-.5)*46.+(b.r-.5)*26.+bio.g*34.)*smoothstep(.62,.3,sl+(r.r-.5)*.25)*(1.-S)*step(.01,bio.g+.2);sn=max(sn,smoothstep(.45,.8,bio.g+(b.r-.5)*.4)*smoothstep(40.,75.,h)*smoothstep(.5,.24,sl));gSn=sn;
 col=mix(col,vec3(.80,.86,.93)*(.92+.12*b.g),sn);gR=mix(gR,.55,sn);
 // beach and sea bed
 float be=(1.-smoothstep(1.1,2.9,h+(b.r-.5)*2.2))*(1.-rw)*smoothstep(-7.,-1.,h+3.);vec3 sd=mix(lin(222.,200.,154.),lin(196.,168.,122.),b.r)*(.9+.2*c.g);col=mix(col,sd,max(be,smoothstep(1.,-1.,h)));float wt=smoothstep(1.1,.1,h+(b.r-.5)*.5);col*=mix(1.,.55,wt);gR=mix(gR,.35,wt);
 // pavement
 float ct=smoothstep(.5,.85,bio.b)*smoothstep(2.4,3.6,h);vec2 pv=abs(fract(p/2.4)-.5);float jt=smoothstep(.47,.495,max(pv.x,pv.y))*near;vec3 pc=mix(lin(124.,122.,118.),lin(150.,146.,138.),b.r)*(.82+.3*a.g)*(1.-jt*.35);col=mix(col,pc,ct);gR=mix(gR,.86,ct);
 // surface relief
 vec2 w1=texture2D(uWave,p/21.).xy-.502,w2=texture2D(uWave,p/4.7).xy-.502;float amt=mix(.35,1.5,rw)*(1.-ct)*(1.-sn*.6);n=normalize(n+vec3(w1.x,0.,w1.y)*amt*mid*1.3+vec3(w2.x,0.,w2.y)*amt*near*1.2);
 gN=n;gAO=nt.b*mix(1.,.72,clamp(hf.g,0.,1.)*.8);col*=mix(1.,.45,uWet*(1.-sn)*.7);gR=mix(gR,gR*.55,uWet*(1.-sn));
}`,col:"vec3 gc;ground(gc);diffuseColor.rgb=gc;",rough:"roughnessFactor=gR;",nrm:"normal=normalize((viewMatrix*vec4(gN,0.)).xyz);nonPerturbedNormal=normal;".replace("nonPerturbedNormal=normal;",""),emi:"totalEmissiveRadiance+=hpLamp(vWP,1.)*(diffuseColor.rgb+.02);",ao:"reflectedLight.indirectDiffuse*=gAO;reflectedLight.directDiffuse*=mix(1.,gAO,.4);"}),e=new Je,n=[];for(let l=0;l<Vx;l++)for(let a=0;a<kx;a++){let c=-99;for(let u=0;u<=si;u+=2)for(let p=0;p<=si;p+=2)c=Math.max(c,lt.h[(l*si+u)*xt+a*si+p]);if(c<-9)continue;let h=new Se(new Me,t);h.receiveShadow=!0,h.castShadow=!0;let f={m:h,lod:-1,tx:a,tz:l,g:{},cx:Ie+(a+.5)*si*kt,cz:Le+(l+.5)*si*kt};h.frustumCulled=!0,e.add(h),n.push(f)}let s=(l,a)=>{let c=1<<a,h=si/c,{ix:f,rim:u}=Gx(h),p=h+1,g=new Float32Array((p*p+u.length)*3),v=new Float32Array(g.length),d=0;for(let y=0;y<=h;y++)for(let b=0;b<=h;b++){let _=l.tx*si+b*c,w=l.tz*si+y*c,S=w*xt+_;g[d]=Ie+_*kt,g[d+1]=lt.h[S],g[d+2]=Le+w*kt,v[d+1]=1,d+=3}for(let y of u)g[d]=g[y*3],g[d+1]=g[y*3+1]-4-6*a,g[d+2]=g[y*3+2],v[d+1]=1,d+=3;let m=new Me;return m.setAttribute("position",new An(g,3)),m.setAttribute("normal",new An(v,3)),m.setIndex(f),m.computeBoundingSphere(),m},r=1;return{grp:e,upd:l=>{for(let a of n){let c=Math.hypot(l.x-a.cx,l.y,l.z-a.cz)*r,h=c<800?0:c<2100?1:2;h!=a.lod&&(a.lod=h,a.m.geometry=a.g[h]||(a.g[h]=s(a,h)))}},setBias:l=>{r=l,n.forEach(a=>a.lod=-1)},mat:t}}var ml=[[-.35,[.006,.011,.03],[.016,.026,.055],[0,0,0],[.3,.42,.78],.75,2.1],[-.12,[.02,.034,.095],[.085,.075,.13],[.16,.05,.05],[.22,.3,.55],.9,1.75],[-.02,[.06,.09,.21],[.42,.23,.2],[.85,.28,.1],[.9,.36,.18],1,1.3],[.07,[.11,.19,.4],[.72,.46,.33],[1.15,.5,.17],[3.4,1.65,.7],1.05,1.02],[.22,[.12,.26,.56],[.7,.62,.55],[.7,.42,.18],[4.9,3.25,1.95],1,.9],[.5,[.1,.27,.64],[.56,.7,.84],[.34,.3,.22],[5.4,4.6,3.7],1,.82],[1,[.08,.24,.62],[.52,.7,.88],[.28,.27,.22],[5.6,5,4.3],1,.8]],ph=`
float hpStar(vec3 d){vec2 q=vec2(atan(d.z,d.x)*170.,d.y*300.);vec2 c=floor(q);float r=h1(c);vec2 f=fract(q)-.5;return step(.972,r)*smoothstep(.30,.0,length(f))*(.15+1.3*pow(h1(c+7.),4.))*smoothstep(.02,.3,d.y);}
vec4 skyClouds(vec3 d,vec3 base){if(d.y<.015)return vec4(base,0.);vec2 p=d.xz/(d.y+.10)*620.;vec2 t=uTime*vec2(3.,1.2);
 float n=texture2D(uNoise,(p+t)/3300.).r*.56+texture2D(uNoise,(p+t*1.6)/1150.+.3).r*.29+texture2D(uNoise,(p+t*2.)/430.).r*.15;
 float s=texture2D(uNoise,(p+t+uKey.xz*170.)/3300.).r*.62+texture2D(uNoise,(p+t*1.6+uKey.xz*170.)/1150.+.3).r*.38;
 float a=smoothstep(.98-uCloud*.72,1.22-uCloud*.6,n*1.35);float lit=clamp(.55+(n-s)*2.6,0.,1.);float mu=max(dot(d,uKey),0.);
 vec3 c=mix(uHor*.62+uZen*.35,uHor*.75+uSunC*.17,lit)+uGlow*pow(mu,7.)*(.35+.9*(1.-a));return vec4(mix(base,c,a*smoothstep(.015,.16,d.y)*.94),a);}`;function bf(i){let t=new ke({uniforms:$t,side:on,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 D;void main(){D=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position*50.,1.);gl_Position.z=gl_Position.w;}",fragmentShader:In.replace("varying vec3 vWP;","varying vec3 D;").replace(/float hpVis[\s\S]*?\n(?=vec3 hpLamp)/,"").replace(/vWP/g,"D")+ph+`void main(){vec3 d=normalize(D);vec3 c=hpSky(d);if(d.y<0.)c=mix(c,uHor*.5,smoothstep(0.,-.25,d.y));
 if(uNight>.01){vec3 m=normalize(vec3(-.35,.52,-.62));float k=dot(d,m);c+=uNight*(hpStar(d)*vec3(.85,.92,1.)*1.1+smoothstep(.99955,.9997,k)*vec3(2.2,2.3,2.4)*(.7+.5*texture2D(uNoise,d.xy*9.).r)+pow(max(k,0.),380.)*vec3(.10,.13,.2));}
 vec4 s=skyClouds(d,c);c=s.rgb;c+=uSunC*smoothstep(.99972,.99986,dot(d,uSun))*7.*(1.-s.a)*step(-.02,d.y);gl_FragColor=vec4(c,1.);}`}),e=new Se(new Wn(1,48,32),t);e.frustumCulled=!1,e.renderOrder=-100;let n=new ke({uniforms:$t,side:on,vertexShader:"varying vec3 D;void main(){D=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:t.fragmentShader.replace("c+=uSunC*smoothstep(.99972,.99986,dot(d,uSun))*7.*(1.-s.a)*step(-.02,d.y);","").replace("if(d.y<0.)c=mix(c,uHor*.5,smoothstep(0.,-.25,d.y));","").replace("gl_FragColor=vec4(c,1.);","if(d.y<0.)c=mix(uHor*.55,uHor*vec3(.24,.25,.22),smoothstep(0.,-.3,d.y));gl_FragColor=vec4(c,1.);")}),s=new Ii;s.add(new Se(new Wn(10,32,24),n));let r=new js(i),o=null,l=new Nr(16777215,1),a={dome:e,sun:l,exposure:1,amb:1,el:0},c=(h,f,u,p)=>p.set(ue(h[0],f[0],u),ue(h[1],f[1],u),ue(h[2],f[2],u));return a.set=(h,f)=>{let u=(h-6)/12*Math.PI,p=Math.sin(u)*.86-.015,g=$t.uSun.value.set(Math.cos(u),p,Math.sin(u)*.42+.16).normalize(),v=0;for(;v<ml.length-2&&g.y>ml[v+1][0];)v++;let d=ml[v],m=ml[v+1],y=Kt((g.y-d[0])/(m[0]-d[0]),0,1);c(d[1],m[1],y,$t.uZen.value),c(d[2],m[2],y,$t.uHor.value),c(d[3],m[3],y,$t.uGlow.value),c(d[4],m[4],y,$t.uSunC.value),a.amb=ue(d[5],m[5],y),a.exposure=ue(d[6],m[6],y);let b=Kt((.1-g.y)/.17,0,1);if($t.uNight.value=b,$t.uLitI.value=b*2.3,f.gloom){let w=f.gloom,S=$t.uHor.value,x=(S.x+S.y+S.z)/3;for(let M of[$t.uZen.value,$t.uHor.value]){let R=(M.x*.3+M.y*.5+M.z*.2)*.4+x*.28;M.lerp(new W(R*.86,R*.96,R*1.08),w)}$t.uGlow.value.multiplyScalar(1-w*.85),$t.uSunC.value.multiplyScalar(1-w*.86)}$t.uCloud.value=f.cloud,$t.uFogA.value=f.fog,$t.uFogB.value=f.fogB,$t.uWet.value=f.wet;let _=$t.uKey.value;g.y>-.015?_.copy(g).setY(Math.max(g.y,.035)).normalize():_.set(-.35,.52,-.62).normalize(),l.color.setRGB($t.uSunC.value.x,$t.uSunC.value.y,$t.uSunC.value.z),a.el=g.y,Mf(_)},a.env=h=>{let f=o;o=r.fromScene(s,0,.1,100),h.environment=o.texture,h.environmentIntensity=a.amb*1.12,f&&f.dispose()},a}function wf(){let i={uRef:{value:null},uRefM:{value:new Ht},uRefOn:{value:0}},t=new ke({uniforms:{...$t,...i},transparent:!0,depthWrite:!0,vertexShader:In+"uniform mat4 uRefM;varying vec4 vR;void main(){vec4 w=modelMatrix*vec4(position,1.);vWP=w.xyz;vR=uRefM*w;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:In+ph+`uniform sampler2D uRef;uniform float uRefOn;varying vec4 vR;
 vec2 wv(vec2 p,float s,vec2 v){return texture2D(uWave,(p+v*uTime)/s).xy-.502;}
 void main(){vec2 p=vWP.xz;vec3 V=cameraPosition-vWP;float dist=length(V);V/=dist;vec2 u=huv(p);vec2 q=abs((p-HO)/HS-.5);float out_=smoothstep(.44,.5,max(q.x,q.y));float hgt=mix(texture2D(uHgt,u).r,-32.,out_);float dep=max(-hgt,0.);
  float chop=mix(1.,1.9,uWet);mat2 r1=mat2(.80,.60,-.60,.80),r2=mat2(.36,-.933,.933,.36);float fz=1.-smoothstep(900.,3800.,dist)*.72;vec2 g=(wv(r1*p,413.,vec2(4.,2.5))*r1*.95+wv(r2*p,167.,vec2(-3.2,3.))*r2*.9)*fz;float f1=1.-smoothstep(200.,1500.,dist),f2=1.-smoothstep(50.,420.,dist);g+=wv(p,43.,vec2(2.2,-1.6))*.95*f1+wv(p.yx,13.,vec2(-1.2,1.))*.8*f2+wv(p,4.1,vec2(.7,.6))*.55*f2;g*=chop;
  float calm=smoothstep(0.,9.,dep)*.75+.25;vec3 n=normalize(vec3(g.x*.62*calm,1.,g.y*.62*calm));
  float nv=max(dot(n,V),.02);float F=.02+.98*pow(1.-nv,5.);F=min(F,.86);
  float day=dot(uHor+uZen,vec3(.33));float vis=hpVis(vWP);vec3 lum=uHor*.75+uZen*.5+uSunC*.115*vis*max(uKey.y,.12)*1.6;
  vec3 deep=vec3(.006,.050,.082),mid=vec3(.012,.155,.185),sh=vec3(.075,.42,.40);float mac=texture2D(uNoise,p/2100.).r;
  vec3 c=mix(sh,mid,smoothstep(.4,5.,dep));c=mix(c,deep,smoothstep(3.5,21.,dep+mac*4.-2.));c*=lum*1.15;
  // light through the crests
  float crest=texture2D(uWave,(r1*p+vec2(4.,2.5)*uTime)/413.).z;c+=mid*uSunC*.05*smoothstep(.5,.95,crest)*vis;
  vec3 R=reflect(-V,n);R.y=abs(R.y);R=normalize(R+vec3(0.,.03,0.));vec3 r=skyClouds(R,hpSky(R)).rgb;
  if(uRefOn>.5){vec2 ru=vR.xy/vR.w+n.xz*vec2(.055,.09)*mix(.22,1.,f1);vec4 rr=texture2D(uRef,clamp(ru,.002,.998));r=mix(r,rr.rgb,rr.a*(1.-smoothstep(900.,2600.,dist)));}
  c=mix(c,r,F);
  vec3 Hh=normalize(V+uKey);float nh=max(dot(n,Hh),0.);float gl=pow(nh,900.)*9.+pow(nh,160.)*.55;c+=uSunC*gl*vis*mix(1.,.10,uNight)*.8;
  // city light spilled on the harbour
  vec3 lg=texture2D(uLit,huv(p+n.xz*60.)).rgb;c+=lg*lg*uLitI*.35;
  // surf and whitecaps
  float ns=texture2D(uNoise,p/19.+g*.05+uTime*.006).g,nb=texture2D(uNoise,p/83.).r;float ph=dep*1.9+nb*3.-uTime*.55;float surf=smoothstep(.55,.98,sin(ph*2.2)*.5+.5)*smoothstep(2.3,.2,dep)*smoothstep(.40,.72,ns)*.8;surf=max(surf,smoothstep(.62,.08,dep)*smoothstep(.25,.5,ns));
  float wc=smoothstep(.80-uWet*.18,.97-uWet*.1,crest*.75+ns*.35)*smoothstep(4.,12.,dep)*.55*f1;float fo=clamp(surf*.85+wc,0.,1.)*(1.-out_);
  vec3 fc=(uHor*.8+uZen*.45+uSunC*.2*vis*max(uKey.y,.2))*.95;c=mix(c,fc,fo);
  float a=1.-exp(-dep*.62);a=clamp(max(max(a,F*.9),fo),0.,1.);a=mix(a,1.,out_);a*=smoothstep(.0,.12,dep+.02);
  c=hpFog(c,vWP);gl_FragColor=vec4(c,a);}`}),e=new Pr(.01,1,64,8);e.rotateX(-Math.PI/2);let n=e.attributes.position;for(let r=0;r<n.count;r++){let o=Math.hypot(n.getX(r),n.getZ(r)),l=o>0?Math.pow(o,4)/o:0;n.setX(r,n.getX(r)*l*26e3),n.setZ(r,n.getZ(r)*l*26e3),n.setY(r,0)}let s=new Se(e,t);return s.frustumCulled=!1,s.renderOrder=5,{mesh:s,u:i}}var gl=class{constructor(){this.rt=new rn(8,8,{type:tn,samples:0}),this.cam=new pn,this.pl=new On,this.n=new W(0,1,0)}render(t,e,n,s,r,o){let l=this.cam;(this.rt.width!=s[0]||this.rt.height!=s[1])&&this.rt.setSize(s[0],s[1]);let a=n.position,c=new W;n.getWorldDirection(c);let h=new W(0,1,0).applyQuaternion(n.quaternion);l.position.set(a.x,-a.y,a.z),l.up.set(h.x,-h.y,h.z),l.lookAt(a.x+c.x,-a.y-c.y,a.z+c.z),l.near=n.near,l.far=n.far,l.updateMatrixWorld(),l.projectionMatrix.copy(n.projectionMatrix);let f=o.uRefM.value;f.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),f.multiply(l.projectionMatrix).multiply(l.matrixWorldInverse),this.pl.setFromNormalAndCoplanarPoint(this.n,new W(0,.05,0)).applyMatrix4(l.matrixWorldInverse);let u=new Fe(this.pl.normal.x,this.pl.normal.y,this.pl.normal.z,this.pl.constant),p=l.projectionMatrix.elements,g=new Fe((Math.sign(u.x)+p[8])/p[0],(Math.sign(u.y)+p[9])/p[5],-1,(1+p[10])/p[14]);u.multiplyScalar(2/u.dot(g)),p[2]=u.x,p[6]=u.y,p[10]=u.z+1,p[14]=u.w,l.projectionMatrixInverse.copy(l.projectionMatrix).invert();let v=r.map(y=>y.visible);r.forEach(y=>y.visible=!1);let d=t.shadowMap.autoUpdate,m=t.shadowMap.needsUpdate;t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!1,t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(),t.render(e,l),r.forEach((y,b)=>y.visible=v[b]),t.shadowMap.autoUpdate=d,t.shadowMap.needsUpdate=m,o.uRef.value=this.rt.texture}};var Hx="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";function Tf(i){let t=new fs(-1,1,1,-1,0,1),e=new Se(new ti(2,2)),n=new Ii;n.add(e),e.frustumCulled=!1;let s=(_,w)=>new ke({uniforms:w,vertexShader:Hx,fragmentShader:_,depthTest:!1,depthWrite:!1}),r=(_,w)=>new rn(_,w,{type:tn,depthBuffer:!1,minFilter:qe,magFilter:qe}),o=(_,w)=>{e.material=_,i.setRenderTarget(w),i.render(n,t)},l={main:null,ao:!0,bloom:!0,rays:!0},a=[],c,h,f,u=0,p=0,g=s(`varying vec2 v;uniform sampler2D t;uniform vec2 px;uniform float first;vec3 s(vec2 o){vec3 c=min(texture2D(t,v+o*px).rgb,vec3(40.));if(first>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.95,2.4,l)*.9+.1*smoothstep(.6,1.4,l);c/=1.+max(c.r,max(c.g,c.b))*.06;}return c;}
 void main(){vec3 c=s(vec2(0.))*.25+(s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)))*.125+(s(vec2(2.,0.))+s(vec2(-2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625;gl_FragColor=vec4(c,1.);}`,{t:{value:null},px:{value:new ee},first:{value:0}}),v=s("varying vec2 v;uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=(texture2D(t,v+px*vec2(1.,0.)).rgb+texture2D(t,v-px*vec2(1.,0.)).rgb+texture2D(t,v+px*vec2(0.,1.)).rgb+texture2D(t,v-px*vec2(0.,1.)).rgb)*2.;c+=texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+px*vec2(1.,-1.)).rgb+texture2D(t,v+px*vec2(-1.,1.)).rgb;gl_FragColor=vec4(texture2D(b,v).rgb+c/16.*k,1.);}",{t:{value:null},b:{value:null},px:{value:new ee},k:{value:.85}}),d=s(`varying vec2 v;uniform sampler2D d;uniform mat4 ip;uniform vec2 px;uniform float R,fh;
 vec3 P(vec2 u){float z=texture2D(d,u).r;vec4 c=ip*vec4(u*2.-1.,z*2.-1.,1.);return c.xyz/c.w;}
 float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
 void main(){float z=texture2D(d,v).r;if(z>.99999){gl_FragColor=vec4(1.,1.,0.,1.);return;}vec3 p=P(v);vec3 a=P(v+vec2(px.x,0.))-p,a2=p-P(v-vec2(px.x,0.)),b=P(v+vec2(0.,px.y))-p,b2=p-P(v-vec2(0.,px.y));a=abs(a.z)<abs(a2.z)?a:a2;b=abs(b.z)<abs(b2.z)?b:b2;vec3 n=normalize(cross(a,b));
 float rad=clamp(R*fh/-p.z,3.*px.y,.16),o=0.,an=h(gl_FragCoord.xy)*6.283;float w=max(R,-p.z*.012);for(int i=0;i<12;i++){float f=(float(i)+.5)/12.,t=an+float(i)*2.399963;vec2 u=v+vec2(cos(t)*px.x/px.y,sin(t))*rad*f;vec3 s=P(u)-p;float l=length(s);o+=max(0.,dot(s/l,n)-.12)*smoothstep(w*2.2,w*.4,l);}
 gl_FragColor=vec4(clamp(1.-o/12.*2.3,0.,1.),1.,-p.z,1.);}`,{d:{value:null},ip:{value:new Ht},px:{value:new ee},R:{value:2.5},fh:{value:1}}),m=s("varying vec2 v;uniform sampler2D t;uniform vec2 px;void main(){vec4 c=texture2D(t,v);float s=c.r,w=1.;for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){if(i==0&&j==0)continue;vec4 e=texture2D(t,v+vec2(float(i),float(j))*px);float k=exp(-abs(e.b-c.b)/(c.b*.03+.05));s+=e.r*k;w+=k;}gl_FragColor=vec4(s/w,1.,c.b,1.);}",{t:{value:null},px:{value:new ee}}),y=s("varying vec2 v;uniform sampler2D t,d;uniform vec2 s;uniform float k;float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}void main(){vec2 dl=(s-v)/26.*.85;vec2 u=v+dl*h(gl_FragCoord.xy);vec3 c=vec3(0.);float w=1.;for(int i=0;i<26;i++){float z=texture2D(d,u).r;if(z>.99999)c+=min(texture2D(t,u).rgb,vec3(5.))*w*smoothstep(.75,.0,distance(u,s));w*=.955;u+=dl;}gl_FragColor=vec4(c/26.*k,1.);}",{t:{value:null},d:{value:null},s:{value:new ee},k:{value:0}}),b=s(`varying vec2 v;uniform sampler2D t,b,a,r;uniform float ex,ao,bl,ry,tm,vg,rain;uniform vec3 lift,gain;uniform vec2 px;
 vec3 hill(vec3 c){c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 x=c*(c+.0245786)-.000090537,y=c*(.983729*c+.4329510)+.238081;c=x/y;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
 void main(){vec2 q=v-.5;float e=dot(q,q);vec2 ca=q*e*.0045;vec3 c=vec3(texture2D(t,v+ca).r,texture2D(t,v).g,texture2D(t,v-ca).b);c=min(c,vec3(60.));
 // light sharpening keeps distant roads and roofs crisp
 vec3 nb=(texture2D(t,v+vec2(px.x,0.)).rgb+texture2D(t,v-vec2(px.x,0.)).rgb+texture2D(t,v+vec2(0.,px.y)).rgb+texture2D(t,v-vec2(0.,px.y)).rgb)*.25;c=max(vec3(0.),c+clamp(c-nb,-.12,.12)*.42);
 if(ao>.5){vec4 o=texture2D(a,v);c*=mix(1.,o.r,.85*(1.-smoothstep(600.,2600.,o.b)));}
 if(bl>.5)c+=texture2D(b,v).rgb*.085;if(ry>.5)c+=texture2D(r,v).rgb;
 c*=ex*1.62;c=hill(c);c=pow(c,vec3(1./2.2));
 float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.13);c=c+lift*(1.-l)*(1.-l)*.5;c*=mix(vec3(1.),gain,l);c=mix(c,c*c*(3.-2.*c),.22);c*=1.-vg*smoothstep(.12,.62,e);
 float n=fract(sin(dot(gl_FragCoord.xy+fract(tm)*61.,vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.014;gl_FragColor=vec4(c,1.);}`,{t:{value:null},b:{value:null},a:{value:null},r:{value:null},ex:{value:1},ao:{value:1},bl:{value:1},ry:{value:0},tm:{value:0},vg:{value:.36},rain:{value:0},lift:{value:new W(-.01,0,.028)},gain:{value:new W(1.03,1,.955)},px:{value:new ee}});return l.size=(_,w,S)=>{if(l.main&&u==_&&p==w&&l.main.samples==S)return;u=_,p=w,[l.main,c,h,f,...a].forEach(T=>T&&T.dispose());let x=new Qn(_,w,zn);l.main=new rn(_,w,{type:tn,samples:S,depthTexture:x}),a=[];let M=_,R=w;for(let T=0;T<6;T++)M=Math.max(2,M>>1),R=Math.max(2,R>>1),a.push(r(M,R));a.push(...a.slice(0,5).map(T=>r(T.width,T.height))),c=r(_>>1,w>>1),h=r(_>>1,w>>1),f=r(_>>2,w>>2)},l.render=(_,w)=>{let S=l.main.texture,x=l.main.depthTexture,M=b.uniforms;if(l.bloom){let T=l.main;for(let A=0;A<6;A++)g.uniforms.t.value=T.texture,g.uniforms.px.value.set(1/T.width,1/T.height),g.uniforms.first.value=A?0:1,o(g,a[A]),T=a[A];for(let A=4;A>=0;A--)v.uniforms.t.value=T.texture,v.uniforms.b.value=a[A].texture,v.uniforms.px.value.set(1/T.width,1/T.height),o(v,a[6+A]),T=a[6+A];M.b.value=T.texture}if(l.ao){let T=d.uniforms;T.d.value=x,T.ip.value.copy(_.projectionMatrixInverse),T.px.value.set(2/u,2/p),T.fh.value=_.projectionMatrix.elements[5]*.5,T.R.value=w.aoR,o(d,c),m.uniforms.t.value=c.texture,m.uniforms.px.value.set(2/u,2/p),o(m,h),M.a.value=h.texture}let R=l.rays&&w.ray>0;if(R){let T=y.uniforms;T.t.value=S,T.d.value=x,T.s.value.copy(w.sun),T.k.value=w.ray,o(y,f),M.r.value=f.texture}M.t.value=S,M.ex.value=w.ex,M.ao.value=l.ao?1:0,M.bl.value=l.bloom?1:0,M.ry.value=R?1:0,M.tm.value=w.t,M.px.value.set(1/u,1/p),o(b,null)},l}var xl=new he,ri=i=>(xl.set(i),[xl.r,xl.g,xl.b]),xn=class{constructor(){this.p=[],this.n=[],this.c=[],this.s=[],this.m=new Ht}geo(t,e,n,s=.8,r=0,o=0){let l=t.index?t.toNonIndexed():t,a=l.attributes.position,c=l.attributes.normal,h=new W,f=new ce().getNormalMatrix(e),u=ri(n),p=e.determinant()<0;for(let g=0;g<a.count;g++){let v=p?g-g%3+(2-g%3):g;h.fromBufferAttribute(a,v).applyMatrix4(e),this.p.push(h.x,h.y,h.z),h.fromBufferAttribute(c,v).applyMatrix3(f).normalize(),this.n.push(h.x,h.y,h.z),this.c.push(...u),this.s.push(s,r,o)}return this}box(t,e,n,s,r,o,l,a=0,c,h,f){return this.geo(Wx,Ef(t,e,n,s,r,o,a),l,c,h,f)}cyl(t,e,n,s,r,o,l,a=10,c,h,f){let u=r/s+"_"+a;return this.geo(Af[u]||(Af[u]=new yn(r/s,1,1,a).translate(0,.5,0)),Ef(t,e,n,s,o,s),l,c,h,f)}beam(t,e,n,s,r,o,l,a){let c=new W(e[0]-t[0],e[1]-t[1],e[2]-t[2]),h=c.length(),f=new Ye().setFromRotationMatrix(new Ht().lookAt(new W,c.clone().negate(),Math.abs(c.y/h)>.99?new W(1,0,0):new W(0,1,0)));return this.geo(Xx,new Ht().compose(new W((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),f,new W(n,s,h)),r,o,l,a)}tri(t,e,n,s,r=.8,o=0,l=0){let a=new W(e[0]-t[0],e[1]-t[1],e[2]-t[2]),c=new W(n[0]-t[0],n[1]-t[1],n[2]-t[2]),h=a.cross(c).normalize(),f=ri(s);for(let u of[t,e,n])this.p.push(...u),this.n.push(h.x,h.y,h.z),this.c.push(...f),this.s.push(r,o,l);return this}quad(t,e,n,s,r,o,l,a){return this.tri(t,e,n,r,o,l,a).tri(t,n,s,r,o,l,a)}mesh(t=!0,e=to()){let n=this.geometry(),s=new Se(n,e);return s.castShadow=t,s.receiveShadow=!0,s}geometry(){let t=new Me;return t.setAttribute("position",new Yt(this.p,3)),t.setAttribute("normal",new Yt(this.n,3)),t.setAttribute("color",new Yt(this.c,3)),t.setAttribute("aS",new Yt(this.s,3)),t}},Wx=new mn(1,1,1).translate(0,.5,0),Xx=new mn(1,1,1),Af={},Ef=(i,t,e,n=1,s=1,r=1,o=0)=>new Ht().compose(new W(i,t,e),new Ye().setFromAxisAngle(new W(0,1,0),-o),new W(n,s,r)),Rf=null,mh=(i={},t={})=>Sn({vertexColors:!0,...i},{vPars:"attribute vec3 aS;varying vec3 vS;"+(t.vPars||""),vert:"vS=aS;"+(t.vert||""),vNrm:t.vNrm,vPost:t.vPost,needU:t.needU,u:t.u,fPars:"varying vec3 vS;"+(t.fPars||""),col:(t.pre||"")+(t.clean?"":"diffuseColor.rgb*=.84+.32*texture2D(uNoise,vWP.xz/7.+vWP.y*.13).g;")+(t.col||""),rough:"roughnessFactor=mix(vS.x,vS.x*.4,uWet*.8);"+(t.rough||""),metal:"metalnessFactor=vS.y;"+(t.metal||""),emi:"totalEmissiveRadiance+=diffuseColor.rgb*vS.z*mix(.15,1.,uNight)+hpLamp(vWP,.6)*diffuseColor.rgb;"+(t.emi||"")}),to=()=>Rf||(Rf=mh({side:ze}));var vl=(i,t)=>{let e=(i-Ie)/kt,n=(t-Le)/kt,s=e|0,r=n|0;e-=s,n-=r;let o=0,l=0;for(let[a,c,h]of[[0,0,(1-e)*(1-n)],[1,0,e*(1-n)],[0,1,(1-e)*n],[1,1,e*n]]){let f=(r+c)*xt+s+a;lt.rd[f]<9&&(o+=lt.rf[f]*h,l+=h)}return l>1e-4?o/l:null},hn=(i,t)=>{let e=Ee(lt.rd,i,t)<1.2?vl(i,t):null;return e!==null?e+.02:cn(i,t)},qx=()=>Sn({roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4},{needU:!0,vPars:"attribute vec4 aR;attribute vec3 aJ;varying vec4 vR;varying vec3 vJ;",vert:"vR=aR;vJ=aJ;float cd=distance(cameraPosition,transformed);transformed.y+=.06+aJ.z*.012+max(0.,cd-120.)*.0011;",fPars:`varying vec4 vR;varying vec3 vJ;float ln(float x,float c,float w,float aa){return 1.-smoothstep(w*.5,w*.5+aa,abs(x-c));}
 void road(out vec3 col,out float ro){float a=vR.x,s=vR.y,hw=vR.z,cl=vR.w,j=vJ.x,urban=vJ.y;float d=distance(cameraPosition,vWP),nr=1.-smoothstep(40.,260.,d);
 vec4 n=texture2D(uNoise,vWP.xz/23.),f=texture2D(uNoise,vWP.xz/2.9);float aa=fwidth(a)+.01,as=fwidth(s)+.01;
 if(cl>5.5){col=mix(vec3(.30,.22,.14),vec3(.40,.31,.21),n.r)*(.7+.6*mix(.5,f.g,nr));col*=1.-.25*ln(abs(a),.7,.5,aa+.2);ro=.95;col=mix(col,vec3(.72,.86,.16),uMap*.55);return;}
 float base=cl>2.5&&cl<4.5?.052:.066;col=vec3(base*1.0,base*1.02,base*1.06)*(.72+.56*n.r)*(1.+(f.a-.5)*.5*nr)*(.9+.3*mix(.5,f.g,nr));
 float lane=cl==3.?hw*.5:hw*.5;float wh=ln(abs(abs(a)-lane),.85,.55,.35);col*=1.-.16*wh;float cr=smoothstep(.60,.64,f.b)*nr*smoothstep(.5,.7,n.g);col*=1.-.35*cr;ro=mix(.88,.8,wh);
 if(cl>4.5){col=mix(vec3(.30,.235,.16),vec3(.36,.30,.22),n.r)*(.8+.4*mix(.5,f.g,nr));ro=.95;}
 float mk=smoothstep(6.6,7.3,j);vec3 wht=vec3(.72,.71,.66),yel=vec3(.86,.50,.05);float wear=.72+.28*smoothstep(.3,.6,f.g);
 if(cl<4.5){float edge=ln(abs(a),hw-.55,.16,aa)*mk;float dash=smoothstep(.5+as/12.,.5-as/12.,abs(fract(s/12.)-.5)*2.);
  float cen,lan=0.;vec3 cc=yel;if(cl==3.){cen=max(ln(a,.17,.13,aa),ln(a,-.17,.13,aa));lan=ln(abs(a),hw*.5,.13,aa)*dash;}else if(cl==2.){cen=max(ln(a,.15,.12,aa),ln(a,-.15,.12,aa)*step(.45,fract(s/90.)));}else if(cl==0.){cen=ln(a,0.,.16,aa)*dash;cc=wht;edge*=.0;lan=ln(abs(a),hw-2.3,.1,aa)*step(.5,fract(s/6.));}else{cen=ln(a,0.,.15,aa)*dash;cc=cl==4.?wht:yel;}
  col=mix(col,wht,edge*wear*.9);col=mix(col,wht,lan*wear*mk*.85);col=mix(col,cc,cen*wear*mk*.9);
  if(urban>.5&&j<7.){float jj=j;float z=smoothstep(.25,.35,abs(fract(a/1.15)-.5))*step(3.,jj)*step(jj,6.2)*step(abs(a),hw-.7);col=mix(col,wht,z*wear*.85*(1.-smoothstep(120.,420.,d)));}}
 // map legibility from high up
 vec3 mc=cl==3.?vec3(.95,.42,.08):cl==2.?vec3(.16,.62,.40):cl==4.?vec3(.85,.80,.66):cl>4.5?vec3(.62,.48,.30):vec3(.60,.58,.51);col=mix(col,mc,uMap*(cl==0.?.42:.62));
 float pud=smoothstep(.52,.66,n.r)*uWet;col*=mix(1.,.5,uWet);ro=mix(ro,mix(.32,.04,pud),uWet);}`,col:"vec3 rc;float rr;road(rc,rr);diffuseColor.rgb=rc;",rough:"roughnessFactor=rr;",emi:"totalEmissiveRadiance+=hpLamp(vWP,1.)*(diffuseColor.rgb+.015)+diffuseColor.rgb*uMap*uNight*.35;"});function Cf(i){let t=qx(),e={old:new Je,new:new Je,cycle:new Je},n=fl(16),s=[],r=new xn,o=[],l={old:[],new:[],cycle:[]};i.forEach((a,c)=>{let h=ni(a.pts,3),f=a.w/2,u=h.length,p=[],g=[],v=[],d=[],m=[],y=R=>{let T=h[Math.max(0,R-1)],A=h[Math.min(u-1,R+1)],O=Math.hypot(A[0]-T[0],A[1]-T[1])||1;return[(A[0]-T[0])/O,(A[1]-T[1])/O]};a.line=[];let b=0;for(let R=0;R<u;R++){let[T,A]=h[R],[O,C]=y(R);R&&(b+=Math.hypot(T-h[R-1][0],A-h[R-1][1]));let F=99,k=99;n(T,A,D=>{let L=i[ae.road[D]];if(ae.road[D]==c||L.cls==6)return;let G=ae.adj[D].find(q=>ae.road[q[0]]==ae.road[D]);if(!G)return;let Z=ae.x[G[0]]-ae.x[D],rt=ae.z[G[0]]-ae.z[D],E=Math.hypot(Z,rt)||1;if(Math.abs((Z*O+rt*C)/E)>.86)return;let X=Math.hypot(ae.x[D]-T,ae.z[D]-A);X<k&&(k=X,F=X-L.w/2)});let J=k>90?20:Math.max(0,Math.min(20,F)),$=vl(T,A)??cn(T,A),U=Ee(lt.sd,T,A)<1.5;a.line.push([T,$,A,O,C,U,k]);for(let D=-1;D<=1;D++){let L=D*f,G=T-C*L,Z=A+O*L;p.push(G,vl(G,Z)??$,Z),g.push(L,b,f,a.cls),v.push(J,a.cls==0?1:0,a.cls==6?0:6-a.cls+c%3*.3)}if(R){let D=R*3;for(let L of[0,1])d.push(D-3+L,D-2+L,D+L,D-2+L,D+1+L,D+L)}}let _=new Me;_.setAttribute("position",new Yt(p,3)),_.setAttribute("normal",new Yt(p.map((R,T)=>T%3==1?1:0),3)),_.setAttribute("aR",new Yt(g,4)),_.setAttribute("aJ",new Yt(v,3)),_.setIndex(d);let w=new Se(_,t);w.receiveShadow=!0,w.renderOrder=1,w.userData.name=a.name,e[a.set].add(w),a.len=b;let S=a.line,x=(R,T)=>[S[R][0]-S[R][4]*T,S[R][2]+S[R][3]*T],M=R=>S[R]&&S[R][5];if(a.cls!=6)for(let R=0;R<u-1;R++){let T=S[R],A=S[R+1];if(M(R)||M(R+1)){for(let $ of[-1,1]){let U=$*(f+.45),D=x(R,U),L=x(R+1,U),G=x(R,$*f),Z=x(R+1,$*f),rt=.95,E=-1.5,X=T[6]>f+9&&A[6]>f+9,q=a.cls==5?"#7a5a3c":"#a7a49b",j=[D[0],T[1]+(X?rt:0),D[1]],tt=[L[0],A[1]+(X?rt:0),L[1]],dt=[L[0],A[1]+E,L[1]],yt=[D[0],T[1]+E,D[1]],At=[G[0],T[1]-.05,G[1]],Wt=[Z[0],A[1]-.05,Z[1]],Xt=[G[0],T[1]+(X?rt:0),G[1]],qt=[Z[0],A[1]+(X?rt:0),Z[1]];$>0?(r.quad(j,tt,dt,yt,q,.85),X&&r.quad(Xt,At,Wt,qt,q,.85).quad(j,Xt,qt,tt,q,.85)):(r.quad(j,yt,dt,tt,q,.85),X&&r.quad(Xt,qt,Wt,At,q,.85).quad(j,tt,qt,Xt,q,.85))}let C=x(R,-f-.45),F=x(R+1,-f-.45),k=x(R,f+.45),J=x(R+1,f+.45);r.quad([C[0],T[1]-1.5,C[1]],[k[0],T[1]-1.5,k[1]],[J[0],A[1]-1.5,J[1]],[F[0],A[1]-1.5,F[1]],"#6f6d68",.95)}else if((a.cls==2||a.cls==3||a.cls==1)&&R%1==0&&T[6]>f+8&&A[6]>f+8)for(let C of[-1,1]){let F=x(R,C*(f+7)),k=x(R+1,C*(f+7));if(cn(F[0],F[1])<T[1]-2.4&&cn(k[0],k[1])<A[1]-2.2){let J=C*(f+.7),$=x(R,J),U=x(R+1,J);if(Ee(lt.rd,$[0],$[1])<.3||Ee(lt.rd,U[0],U[1])<.3)continue;r.beam([$[0],T[1]+.72,$[1]],[U[0],A[1]+.72,U[1]],.09,.34,"#b9bec2",.38,.85),R%2==0&&r.box($[0],T[1]-.5,$[1],.13,1.25,.13,"#8a8f93",0,.5,.6)}}}for(let R=0;R<u;R++){if(!M(R))continue;let T=R;for(;T<u&&M(T);)T++;let A=(T-R)*3;a.cls!=6&&o.push({r:a,i:R,j:T,len:A}),R=T}if(a.cls!=6&&a.cls!=5){let R=a.cls==0?26:a.cls==3||a.cls==4?36:58,T=R*.4,A=0,O=1;for(let C=1;C<u-1;C++){if(A+=3,A<T)continue;let F=S[C];if(F[6]<f+7)continue;T+=R,O=-O;let k=x(C,O*(f+(F[5]?.2:1.3)));!F[5]&&Ee(lt.rd,k[0],k[1])<.4||s.push([k[0],F[5]?F[1]+.9:Math.max(cn(k[0],k[1]),F[1]-.4),k[1],Math.atan2(F[3]*-O,F[4]*O),a.cls,F[0],F[2]])}}});for(let{r:a,i:c,j:h,len:f}of o){let u=a.line,p=a.w/2,g=f>150&&(a.kind=="fast"||a.kind=="bridge"||a.name=="roads-bridges")&&f<900,v=11,d=b=>{let _=u[b],w=cn(_[0],_[2]);if(w>_[1]-2)return;let S=Math.atan2(_[4],_[3]);if(a.cls==5){for(let x of[-.8,.8])r.box(_[0]-_[4]*p*x,w-1,_[2]+_[3]*p*x,.6,_[1]-w-.4,.6,"#6b4d33",S);return}r.box(_[0],_[1]-2.9,_[2],2.2,1.5,a.w+.6,"#96938b",S,.9);for(let x of[-.55,.55])r.cyl(_[0]-_[4]*p*x,w-2,_[2]+_[3]*p*x,1.15,1.05,_[1]-w-.8,"#8d8a83",12,.9);r.box(_[0],-.9,_[2],4.2,1.9,a.w*.95,"#7d7a74",S,.95)};if(a.name.includes("Skyway"))continue;let m=c+Math.round((h-c)*.24),y=c+Math.round((h-c)*.76);for(let b=c+3;b<h-1;b+=v)(!g||Math.abs(b-m)>5&&Math.abs(b-y)>5&&(b<m||b>y||f>520))&&d(b);if(g){let b=a.kind=="fast"?"#e8e4da":"#c4472b",_=Kt(f*.13,26,52),w=[m,y].map(x=>{let M=u[x],R=Math.atan2(M[4],M[3]),T=cn(M[0],M[2]);for(let A of[-1,1]){let O=M[0]-M[4]*(p+1.5)*A,C=M[2]+M[3]*(p+1.5)*A;r.box(O,T-2,C,2.6,M[1]-T+2,2.4,"#8d8a83",R,.9),r.box(O,M[1]-2,C,2,_+2,1.7,b,R,.5,.1),r.box(O,M[1]+_,C,2.7,1.2,2.3,b,R,.5,.1),r.box(O,M[1]+_+1.2,C,.5,1.4,.5,"#ff3020",R,.5,0,5)}for(let A of[.36,.68,.97])r.box(M[0],M[1]+_*A,M[2],1.3,1.9,a.w+3,b,R,.5,.1);return r.box(M[0],M[1]-3,M[2],2.4,1.8,a.w+4,b,R,.5,.1),r.box(M[0],-1,M[2],8,2.4,a.w+7,"#7d7a74",R,.95),x}),S=x=>{let M=u[Kt(x,0,u.length-1)][1];if(x<w[0]){let T=(x-c)/(w[0]-c);return M+1.2+_*T*T}if(x>w[1]){let T=(h-x)/(h-w[1]);return M+1.2+_*T*T}let R=(x-w[0])/(w[1]-w[0])*2-1;return M+2.2+(_-2.2)*R*R};for(let x of[-1,1]){let M=R=>{let T=u[Kt(R,0,u.length-1)];return[T[0]-T[4]*(p+1.2)*x,S(R),T[2]+T[3]*(p+1.2)*x]};for(let R=c;R<h-1;R+=2){if(r.beam(M(R),M(Math.min(h-1,R+2)),.42,.42,b,.5,.2),R%4==0){let T=M(R),A=u[R][1];T[1]-A>1.6&&r.beam([T[0],A+.5,T[2]],T,.12,.12,"#d9d5ca",.5,.4)}s.push([...M(R),0,9])}}}}return{groups:e,lamps:s,struct:r.mesh(),mat:t}}function _l(i,t){let e=ni(i,4),n=e.length,s=t.closed,r=new Float32Array(n),o=t.w/2,l=new xn;for(let p=0;p<n;p++){let[g,v]=e[p];r[p]=Math.max(cn(g,v),0)}if(s){let p=r.slice();for(let g=0;g<n;g++){let v=0;for(let d=-6;d<=6;d++)v=Math.max(v,p[(g+d+n)%n]);r[g]=v}}for(let p=0;p<n;p++)r[p]+=t.h;let a=t.win,c=r;for(let p=0;p<3;p++){let g=new Float32Array(n);for(let v=0;v<n;v++){let d=0;for(let m=-a;m<=a;m++)d+=c[s?(v+m+n*4)%n:Kt(v+m,0,n-1)];g[v]=d/(2*a+1)}c=g}if(s)for(let p=0;p<3;p++)for(let g=0;g<n;g++){let[v,d]=e[g];if(Ee(lt.rd,v,d)>4)continue;let m=vl(v,d);if(m===null)continue;let y=m+7.6-c[g];if(!(y<=0||y>17))for(let b=-34;b<=34;b++)c[(g+b+n)%n]+=y*Math.cos(b/34*1.5708)**2}if(s)for(let p=0;p<2;p++){let g=c.slice();for(let v=0;v<n;v++){let d=0;for(let m=-5;m<=5;m++)d+=g[(v+m+n)%n];c[v]=d/11}}let h=e.map((p,g)=>{let v=e[s?(g+1)%(n-1):Math.min(n-1,g+1)],d=e[s?(g-1+n-1)%(n-1):Math.max(0,g-1)],m=Math.hypot(v[0]-d[0],v[1]-d[1])||1;return[p[0],Math.max(c[g],t.min||0),p[1],(v[0]-d[0])/m,(v[1]-d[1])/m]});s&&(h[n-1]=h[0]);let f=(p,g,v)=>[p[0]-p[4]*g,p[1]+v,p[2]+p[3]*g],u=[];for(let p=0;p<n-1;p++){let g=h[p],v=h[p+1],d=cn(g[0],g[2]),m=d>g[1]+5,y=t.col||"#b5b1a6";if(l.quad(f(g,o,.35),f(v,o,.35),f(v,o,-1.3),f(g,o,-1.3),y,.85).quad(f(g,-o,.35),f(g,-o,-1.3),f(v,-o,-1.3),f(v,-o,.35),y,.85).quad(f(g,-o,-1.3),f(g,o,-1.3),f(v,o,-1.3),f(v,-o,-1.3),"#77746d",.95).quad(f(g,-o,0),f(v,-o,0),f(v,o,0),f(g,o,0),t.deck||"#5c5952",.95),t.rails)for(let _ of t.rails)l.beam(f(g,_,.22),f(v,_,.22),.16,.2,"#c9ced2",.25,.95);if(t.neon)for(let _ of[-1,1])l.beam(f(g,_*o,.5),f(v,_*o,.5),.22,.22,t.neon,.4,0,7);if(p%8==0&&!m){let _=Math.min(d,g[1]-1);if(g[1]-_>2){let w=Math.atan2(g[4],g[3]);if(t.steel){for(let S of[-1,1])l.box(g[0]-g[4]*(o+.6)*S,_-1,g[2]+g[3]*(o+.6)*S,.7,g[1]-_,.7,t.steel,w,.6,.4);l.box(g[0],g[1]-2.4,g[2],.8,1.1,t.w+2,t.steel,w,.6,.4)}else l.cyl(g[0],_-2,g[2],1.35,1.15,g[1]-_,"#a39f95",14,.9),l.box(g[0],g[1]-2.5,g[2],2,1.3,t.w*.86,"#a39f95",w,.9)}}let b=cn(v[0],v[2])>v[1]+5;if(m!=b){let _=m?v:g;u.push(_)}}for(let p of u){let g=Math.atan2(p[4],p[3]);for(let v of[-1,1])l.box(p[0]-p[4]*(o+1.6)*v,p[1]-6,p[2]+p[3]*(o+1.6)*v,7,14,2.6,"#8f8a7f",g,.95);l.box(p[0],p[1]+7,p[2],7.4,3,t.w+6.4,"#8f8a7f",g,.95),l.box(p[0],p[1],p[2],.6,7,t.w+1,"#0a0a0b",g,1)}return{tr:h,mesh:l.mesh(),step:4,n}}var yl=class{constructor(){this.b=[],this.r=[],this.occ=lt.occ=new Uint8Array(xt*ge),this.R=We(9001)}box(t,e,n,s,r,o,l,a=0,c=0,h=this.R()){return this.b.push([t,e,n,s,r,o,c,l,a,h]),this}roof(t,e,n,s,r,o,l,a=0,c=0){return this.r.push([t,e,n,s,r,o,a,l,c,this.R()]),this}mark(t,e,n,s,r=0){let o=Math.cos(r),l=Math.sin(r);for(let a=-n/2;a<=n/2+.1;a+=kt*.9)for(let c=-s/2;c<=s/2+.1;c+=kt*.9)this.occ[ln(t+a*o-c*l,e+a*l+c*o)]=1}free(t,e,n,s,r=0,o=2.2){let l=Math.cos(r),a=Math.sin(r);for(let c of[-.5,0,.5])for(let h of[-.5,0,.5]){let f=t+c*n*l-h*s*a,u=e+c*n*a+h*s*l;if(Ee(lt.rd,f,u)<o||Ee(lt.rl,f,u)<3||Ee(lt.sd,f,u)<3||lt.occ[ln(f,u)])return!1}return!0}build(){let t=(r,o,l,a)=>{let c=r.length,h=new Ke(o,l,c),f=new Ye,u=new W(0,1,0),p=new Ht,g=new Float32Array(c*3),v=new Float32Array(c*3),d=new Float32Array(c*2);return r.forEach((m,y)=>{f.setFromAxisAngle(u,-m[6]),p.compose(new W(m[0],m[1],m[2]),f,new W(m[3],m[4],m[5])),h.setMatrixAt(y,p),g.set([m[3],m[4],m[5]],y*3),v.set(ri(m[7]),y*3),d.set([m[8],m[9]],y*2)}),o.setAttribute("aSz",new $e(g,3)),o.setAttribute("aC",new $e(v,3)),o.setAttribute("aT",new $e(d,2)),h.castShadow=h.receiveShadow=!0,h.computeBoundingSphere(),h.frustumCulled=!1,h},e=new mn(1,1,1).translate(0,.5,0),n=new Me;{let r=[],o=[],l=(v,d,m)=>{let y=new W().subVectors(d,v),b=new W().subVectors(m,v).cross(y).negate().normalize();for(let _ of[v,d,m])r.push(_.x,_.y,_.z),o.push(b.x,b.y,b.z)},a=(v,d,m)=>new W(v,d,m),c=a(-.5,0,-.5),h=a(.5,0,-.5),f=a(.5,0,.5),u=a(-.5,0,.5),p=a(-.5,1,0),g=a(.5,1,0);l(u,f,g),l(u,g,p),l(h,c,p),l(h,p,g),l(c,u,p),l(f,h,g),n.setAttribute("position",new Yt(r,3)),n.setAttribute("normal",new Yt(o,3))}let s=new Je;return s.add(t(this.b,e,Zx())),this.r.length&&s.add(t(this.r,n,Yx(),1)),s}},Pf="attribute vec3 aSz,aC;attribute vec2 aT;varying vec3 vO,vNo,vVo;flat varying vec3 vK,vSz;flat varying vec2 vT;",If="vO=position*aSz;vK=aC;vSz=aSz;vT=aT;vNo=normal;{mat3 im=mat3(instanceMatrix);vec3 cp=cameraPosition-(instanceMatrix*vec4(position,1.)).xyz;vVo=vec3(dot(cp,normalize(im[0])),dot(cp,normalize(im[1])),dot(cp,normalize(im[2])));}",Yx=()=>Sn({roughness:.8,side:ze},{vPars:Pf,vert:If+"transformed.x*=1.;if(aT.x>.5&&position.y>.5)transformed.x*=max(0.,1.-aSz.z/aSz.x*.95);",fPars:"varying vec3 vO,vNo;flat varying vec3 vK,vSz;flat varying vec2 vT;",col:"{float nr=1.-smoothstep(60.,260.,distance(vWP,cameraPosition));vec3 c=vK*(.8+.4*texture2D(uNoise,vWP.xz/8.).r);if(abs(vNo.x)<.5){float run=abs(vO.z)*1.25;float r=fract(run/.42),t=fract(vO.x/.34+floor(run/.42)*.5);c*=mix(1.,(.62+.45*r)*(.86+.2*sin(t*6.283)),nr);c*=.88+.24*h1(floor(vec2(vO.x/.34,run/.42)));}else c=vK*.0+vec3(.55,.5,.42)*.8;float sn=smoothstep(26.,60.,vWP.y)*step(vWP.x,-600.)*step(abs(vNo.x),.5);c=mix(c,vec3(.82,.87,.93),sn*.92);diffuseColor.rgb=c;}",emi:"totalEmissiveRadiance+=hpLamp(vWP,.35)*diffuseColor.rgb;"}),Zx=()=>Sn({roughness:.8,metalness:0},{vPars:Pf,vert:If,fPars:`varying vec3 vO,vNo,vVo;flat varying vec3 vK,vSz;flat varying vec2 vT;vec3 fEm;float fR,fM;vec3 fN;
 float bx(vec2 f,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,f)*(1.-smoothstep(b-w,b+w,f));return q.x*q.y;}
 vec3 pal(float h){vec3 a=h<.2?vec3(1.,.10,.32):h<.38?vec3(.08,.75,1.):h<.55?vec3(1.,.55,.08):h<.7?vec3(.60,.18,1.):h<.85?vec3(.15,1.,.55):vec3(1.,.92,.8);return a;}
 vec3 room(vec2 cell,vec2 f,vec3 vd,vec2 sz,float id,float lit){// parallax interior behind the glass
  vec3 p=vec3(f*sz,0.);vec3 d=vd;float dep=3.6;vec3 t=vec3(d.x>0.?(sz.x-p.x)/d.x:-p.x/min(d.x,-1e-3),d.y>0.?(sz.y-p.y)/d.y:-p.y/min(d.y,-1e-3),dep/max(d.z,1e-3));float k=min(t.x,min(t.y,t.z));vec3 q=p+d*k;
  vec3 wall=mix(vec3(.55,.47,.38),vec3(.42,.46,.50),h1(cell+id));vec3 c=wall;if(k==t.y)c=d.y>0.?wall*1.25:wall*.45;else if(k==t.z){c=wall*.9;c*=.6+.5*step(.3,abs(fract(q.x*.7+h1(cell)*3.)-.5)+step(1.6,q.y));}
  float fall=1.-.55*q.z/dep;return c*fall;}
 void fac(inout vec3 col){fEm=vec3(0.);fR=.86;fM=0.;fN=vec3(0.);float st=vT.x,sd=vT.y*97.;float dist=distance(vWP,cameraPosition);vec4 n=texture2D(uNoise,vWP.xz/31.+vWP.y*.021),nf=texture2D(uNoise,(vWP.xz+vWP.y*vec2(.7,1.3))/5.);
  col=vK*(.86+.28*n.r);float nr=1.-smoothstep(90.,300.,dist);
  if(vNo.y>.5){vec2 e=vSz.xz*.5-abs(vO.xz);float ed=min(e.x,e.y);vec3 rf=mix(vec3(.17,.17,.175),vec3(.29,.27,.25),fract(sd*.37))*(.7+.6*n.r)*(.85+.3*nf.g);if(st>.5&&st<8.)col=mix(col*.8,rf,smoothstep(.35,.5,ed));if(st==7.)col=vK*(.8+.2*step(.5,fract(vO.x/1.1)))*(.8+.3*n.r);fR=.92;col*=mix(1.,.55,uWet);fR=mix(fR,.25,uWet);return;}
  if(vNo.y<-.5)return;bool sx=abs(vNo.x)>.5;float u=(sx?vO.z*sign(vNo.x)*-1.:vO.x*sign(vNo.z)),W=sx?vSz.z:vSz.x,v=vO.y;u+=W*.5;float base=smoothstep(0.,7.,v);
  // sheen of grime toward the street
  col*=mix(.74,1.,base);
  if(st<.5)return;
  if(st>8.5){vec2 q=vec2(u/W,v/vSz.y);float t=uTime*.25+sd;vec3 a=pal(fract(floor(t)*.37+sd)),b=pal(fract(floor(t)*.37+.41+sd));float w=smoothstep(.4,.6,texture2D(uNoise,q*vec2(.5,.3)+t*.04+floor(t)*.3).r);vec3 c=mix(a,b,w);c*=.55+.45*step(.12,fract(q.y*7.+t))*(.7+.5*sin(q.x*9.+t*3.));vec2 px=abs(fract(vec2(u,v)*2.5)-.5);c*=mix(1.,1.3-1.6*max(px.x,px.y)*max(px.x,px.y)*4.*.5,nr);float fr=step(.02,q.x)*step(q.x,.98)*step(.03,q.y)*step(q.y,.97);col=vec3(.02);fEm=c*fr*mix(.55,1.35,uNight);fR=.35;return;}
  if(st>7.5){vec2 q=vec2(u,v);float cw=min(W*.8,2.4);vec2 g=vec2((u-W*.5)/cw+.5,v/cw);float gl=0.;vec2 c=floor(g),f=fract(g);float k=h1(c+sd);if(g.x>0.&&g.x<1.&&v<vSz.y-.4){vec2 m=floor(f*6.);float on=step(.42,h1(m+c*7.+sd))*step(.5,m.x)*step(m.x,4.5)*step(.5,m.y)*step(m.y,4.5);float bar=step(.5,h1(vec2(m.y,sd+c.y)))*step(.5,m.x)*step(m.x,4.5)*step(.5,m.y)*step(m.y,4.5);gl=max(on,bar*.9);gl=mix(.42,gl,smoothstep(420.,120.,dist));}
   vec3 hc=pal(fract(sd*.713));bool inv=fract(sd*.31)>.6;float fl=.88+.12*step(.03,fract(sin(floor(uTime*9.)+sd)*43.7));col=inv?hc*.55:vec3(.035);fEm=(inv?hc*(1.-gl*.93):hc*gl)*mix(.4,1.7*fl,uNight);vec2 e=min(vec2(u,v),vSz.y>0.?vec2(W-u,vSz.y-v):vec2(1.));fEm+=hc*(1.-smoothstep(.06,.14,min(e.x,e.y)))*mix(.2,1.5,uNight);fR=.4;return;}
  float fh=3.5,ww=2.6;vec2 a=vec2(.24,.28),b=vec2(.76,.84);float shop=st==1.||st==3.||st==5.||st==4.?1.:0.;
  if(st==2.){fh=3.9;ww=1.6;a=vec2(.05,.10);b=vec2(.95,.97);}else if(st==3.){fh=3.7;ww=1.9;a=vec2(.03,.34);b=vec2(.97,.86);}else if(st==4.){fh=3.6;ww=2.1;a=vec2(.27,.22);b=vec2(.73,.82);}else if(st==5.){fh=3.1;ww=3.1;a=vec2(.10,.30);b=vec2(.90,.88);}else if(st==6.){fh=3.;ww=3.4;a=vec2(.36,.34);b=vec2(.62,.78);shop=0.;}else if(st==7.){fh=9.;ww=7.;a=vec2(.12,.68);b=vec2(.88,.82);shop=0.;col*=.86+.16*smoothstep(-.2,.2,sin(u*9.))*nr;}
  float nx=max(1.,floor(W/ww)),ny=max(1.,floor((vSz.y-.6)/fh));vec2 cz=vec2(W/nx,(vSz.y-.5)/ny),g=vec2(u,v)/cz,ce=floor(g),f=fract(g);if(v>vSz.y-.5){col*=.9;return;}
  vec2 w=fwidth(g)*.75+.003;float far=smoothstep(.22,.62,max(w.x,w.y));bool gf=shop>.5&&ce.y<.5&&vSz.y>6.&&vWP.y<14.;if(gf){a=vec2(.05,.06);b=vec2(.95,.74);}
  if(st==1.&&fract(sd*.17)>.6)a.y=.12;
  float win=bx(f,a,b,w);float area=(b.x-a.x)*(b.y-a.y);win=mix(win,area,far);vec2 id=ce+(sx?vec2(31.,7.):vec2(0.,53.))*sign(vNo.x+vNo.z+.001)+floor(sd*13.);
  // masonry courses, brick, mullions, sills
  if(st==4.||(st==1.&&fract(sd*.53)>.45)){vec2 bk=vec2(u/.5,v/.17);bk.x+=.5*mod(floor(bk.y),2.);vec2 bf=abs(fract(bk)-.5);float mo=max(smoothstep(.44,.49,bf.x),smoothstep(.36,.46,bf.y));float bn=1.-smoothstep(14.,55.,dist);col*=mix(1.,mix(.82+.36*h1(floor(bk)),1.25,mo*.5),bn);}
  if(st==1.||st==4.){float sill=bx(f,vec2(a.x-.05,a.y-.07),vec2(b.x+.05,a.y),w)*(1.-far);col=mix(col,vK*1.35+.05,sill*.8);float co=smoothstep(.95,.97,f.y)*step(.5,fract(ce.y*.5))*(1.-far);col*=1.-.18*co;}
  if(st==5.){float bal=step(f.y,.27)*(1.-far);col=mix(col,vec3(.62,.62,.60)*(.8+.2*step(.5,fract(u*5.))),bal*.8);float shd=smoothstep(.27,.42,f.y)*.0;col*=1.-.35*bx(f,vec2(0.,.88),vec2(1.,1.),w)*(1.-far);}
  if(gf){vec3 aw=pal(fract(h1(vec2(floor(u/(cz.x*2.)),sd))*7.));float awn=bx(f,vec2(0.,.76),vec2(1.,.95),w);col=mix(col,aw*.30+.05,awn);fEm+=aw*awn*uNight*.5;}
  // glass
  float r=h1(id),on=step(st==2.||st==3.?.62:.60,fract(r*7.13+floor(uTime*.02+r*9.)*.31))*step(.06,uNight);if(gf)on=1.;if(st==6.)on=step(.35,r);if(st==7.)on=step(.6,r);
  vec3 warm=r<.5?vec3(1.,.66,.32):r<.8?vec3(1.,.82,.56):vec3(.74,.86,1.);if(st==2.||st==3.)warm=mix(warm,vec3(.86,.92,1.),.45);
  vec3 vd=sx?vec3(vVo.z*sign(vNo.x)*-1.,vVo.y,abs(vVo.x)):vec3(vVo.x*sign(vNo.z),vVo.y,abs(vVo.z));vd=normalize(vec3(-vd.x,-vd.y,vd.z));
  vec3 inr=vec3(.10,.095,.09);float pr=1.-smoothstep(50.,130.,dist);if(pr>0.)inr=mix(inr,room(id,f,vd,cz,sd,on),pr);
  float cur=step(.55,h1(id+3.))*step(f.x,a.x+(b.x-a.x)*(.2+.4*h1(id+5.)))*pr;inr=mix(inr,vec3(.5,.45,.38),cur*.8);
  vec3 tint=st==2.?mix(vec3(.030,.050,.062),vec3(.05,.07,.07),fract(sd*.77)):vec3(.028,.034,.04);
  if(st==2.||st==3.){float mu=1.-smoothstep(.03,.05+w.x,min(f.x,1.-f.x));mu*=1.-far;tint=mix(tint,vK*.4,mu*.6);}else if(!gf){float mu=max(1.-smoothstep(.015,.02+w.x,abs(f.x-.5)),1.-smoothstep(.015,.02+w.y,abs(f.y-(a.y+(b.y-a.y)*.55))))*(1.-far)*(1.-smoothstep(40.,120.,dist));tint=mix(tint,vec3(.6),mu*.8);}
  if(gf){vec2 sh=vec2(f.x*cz.x,f.y*cz.y);float it=step(.34,h1(floor(vec2(sh.x/.55,sh.y/.62))+id*3.))*step(.12,fract(sh.x/.55))*step(.18,fract(sh.y/.62))*step(sh.y,2.1);vec3 ic=pal(h1(floor(vec2(sh.x/.55,sh.y/.62))+id));ic=mix(vec3(dot(ic,vec3(.33))),ic,.30)*.42+.06;inr=mix(inr*.7,ic,it*.55*pr*step(.45,h1(id+floor(sh.y/.62)*3.)));tint=vec3(.02,.022,.024);}
  vec3 gc=tint+inr*(gf?.26:.10)*pr;float edgeAO=1.-.45*(1.-bx(f,a+vec2(.05,.0),b-vec2(.05,.10),w*2.+.02))*(1.-far);col=mix(col,gc*edgeAO,win);
  float lit=on*uNight;float ln=mix(lit,uNight*.30,far*.85);vec3 le=warm*(pr>0.?mix(vec3(.62),inr*1.15,pr):vec3(.62))*(.45+.9*fract(r*31.));fEm+=le*win*ln*(gf?.80:.60);if(gf)fEm+=warm*inr*win*(1.-uNight)*.35*pr;
  fR=mix(.86,st==2.?.06:.12,win);fM=win*(st==2.?.82:gf?.10:.42);if(st==2.)col=mix(col,mix(vec3(.30,.40,.46),vec3(.46,.50,.50),fract(sd*.77))*(.75+.4*h1(id+4.)),win*.85);else if(!gf)col=mix(col,vec3(.17,.20,.23),win*.55);if(st==2.)fN=(vec3(h1(id+1.),h1(id+2.),h1(id+9.))-.5)*.035*win*(1.-far);col=mix(col,col*.62,uWet*.5*(1.-win));
 }`,col:"vec3 fc;fac(fc);diffuseColor.rgb=fc;",rough:"roughnessFactor=fR;",metal:"metalnessFactor=fM;",nrm:"normal=normalize(normal+fN);",emi:"totalEmissiveRadiance+=fEm+hpLamp(vWP,(1.-smoothstep(4.,24.,vWP.y))*.5)*(diffuseColor.rgb+.02);",ao:"float bAO=vNo.y>.5?1.:mix(.55,1.,smoothstep(0.,16.,vO.y+max(0.,vWP.y-vO.y-6.)));reflectedLight.indirectDiffuse*=bAO;"}),Si=(i,t)=>t[i()*t.length|0];function Lf(i,t,e){let n=i.R,s=i,r=[],o=(_,w,S)=>{let x=[];for(let M=0;M<_.length-1;M++)for(let R=0;R<w.length-1;R++)x.push([_[M]+S,w[R]+S,_[M+1]-S,w[R+1]-S,M,R]);return x},l=(_,w,S,x,M,R=0)=>{let T=1+n()*3|0;for(let A=0;A<T;A++){let O=1.4+n()*2.2;s.box(_+(n()-.5)*(x-O*1.6),w,S+(n()-.5)*(M-O*1.6),O,1+n()*1.6,O*(.7+n()*.6),Si(n,["#8b8f92","#a5a59f","#6e7274"]),0,R)}},a=(_,w,S)=>{for(let[x,M]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.box(_+x*1.1,w,S+M*1.1,.18,2.6,.18,"#4c4137",0,.8);t.cyl(_,w+2.6,S,1.7,1.6,3.2,"#7a5638",14,.9),t.cyl(_,w+5.8,S,1.8,.1,1.3,"#5b4433",14,.8)},c=(_,w,S=[])=>{let x=_[2]-_[0],M=_[3]-_[1];if(x>M?x>w*2&&(x>w*3||n()<.8):M>w*2&&(M>w*3||n()<.8)){let R=.38+n()*.24;if(x>M){let T=_[0]+x*R;c([_[0],_[1],T,_[3]],w,S),c([T,_[1],_[2],_[3]],w,S)}else{let T=_[1]+M*R;c([_[0],_[1],_[2],T],w,S),c([_[0],T,_[2],_[3]],w,S)}}else S.push(_);return S},h=(_,w,S=.35)=>{let x=_[2]-_[0]-S,M=_[3]-_[1]-S,R=(_[0]+_[2])/2,T=(_[1]+_[3])/2;return x<4||M<4||!s.free(R,T,x,M,0,1.2)?!1:(s.mark(R,T,x,M),w(R,T,x,M),!0)},f=4.2,u=[-222,-198,-148,-95,-42,18,73,128,184,240],p=[-300,-246,-193,-137,-96,-55,-13,24],g=0,v=["#b98d6b","#c9a27c","#d9c3a0","#9a5a45","#a86a50","#e0d2b8","#94867a","#c4b29a","#80503f","#cfae86","#a9b0a8"];return o(u,p,7.6).forEach(([_,w,S,x,M,R])=>{if(S-_<8||x-w<8)return;if(r.push([_-1.6,w-1.6,S+1.6,x+1.6]),M==4&&R==3){r[r.length-1].park=1;return}let T=Math.hypot((_+S)/2-60,(w+x)/2+165)<120;c([_,w,S,x],T?14:9.5).forEach(A=>h(A,(O,C,F,k)=>{let J=n(),$=Si(n,v);if(T&&g<20&&F>11&&k>11&&J<.42){g++;let L=46+n()*62,G=n()<.55;s.box(O,f,C,F,7+n()*5,k,G?"#8f9498":"#b4a48e",G?3:1);let Z=.78;G?(s.box(O,f,C,F*Z,L,k*Z,Si(n,["#9fb2bd","#8fa6b4","#b9c1c4"]),2),s.box(O,f+L,C,F*Z*.55,5,k*Z*.55,"#7f878c",3)):(s.box(O,f,C,F*Z,L*.62,k*Z,$,1),s.box(O,f+L*.62,C,F*Z*.76,L*.26,k*Z*.76,$,1),s.box(O,f+L*.88,C,F*Z*.5,L*.12,k*Z*.5,$,1),s.roof(O,f+L,C,F*Z*.54,8,k*Z*.54,"#4f7f74",0,1)),e.mast.push([O,f+L+(G?5:8),C,6+n()*9]);return}let U=2+(n()*n()*6|0)+(T?2:0),D=U*3.5+.7;if(s.box(O,f,C,F,D,k,$,n()<.85?1:3),n()<.5&&U<5&&F<20&&k<20){let L=F>=k;s.roof(O,f+D-.02,C,(L?F:k)+.7,2.2+n()*2,(L?k:F)+.7,Si(n,["#9c4a34","#8a3f2e","#6b5d57","#a65a3c","#5c6468"]),L?0:Math.PI/2,n()<.35?1:0),n()<.6&&t.box(O+F*.25,f+D,C+k*.2,.9,3.6,.9,"#8a5a47",0,.9)}else s.box(O,f+D,C,F+.5,.55,k+.5,"#cfc6b6",0),s.box(O,f+D+.02,C,F-.7,.56,k-.7,"#5b5a58",0),l(O,f+D+.4,C,F,k)}))}),o([172,188,254,320,386,452,470],[266,284,330,376,422,468,500],8).forEach(([_,w,S,x,M,R])=>{if(S-_<6||x-w<6)return;if(r.push([_-1.8,w-1.8,S+1.8,x+1.8]),M==2&&R==2){r[r.length-1].park=1;return}let T=M==3&&R==2,A=(M==1||M==4)&&R==4;c([_,w,S,x],A?7.5:T?18:14).forEach(O=>h(O,(C,F,k,J)=>{if(A){let G=11+n()*4;s.box(C,f,F,k,G,J,Si(n,["#7b4334","#8d5140","#6e3a2e","#94634a"]),4),s.box(C,f+G,F,k+.6,.7,J+.6,"#5c3a2e",0),t.box(C,f,F+J/2+.9,1.6,1.2,1.8,"#a58d78",0,.9);return}let $=1-Math.hypot((C-320)/190,(F-376)/130),U=n(),D=24+Math.max(0,$)*92+n()*n()*70;T&&(D=40+n()*30);let L=Si(n,["#cbb99b","#bfae96","#d8cbb2","#a99c8a","#c7a883","#b39b80"]);if(U<.5||T){let G=f,Z=k,rt=J,E=D,X=0;for(;E>5&&X<5;){let q=X==0?D*(.34+n()*.16):Math.max(6,E*(.38+n()*.2));s.box(C,G,F,Z,q,rt,L,1,0,.21+X*0),s.box(C,G+q-.5,F,Z+.7,.9,rt+.7,"#e0d5c0",0),G+=q,E-=q,Z*=.76,rt*=.76,X++}D>85?(s.roof(C,G,F,Z*1.25,D*.09,rt*1.25,"#3f7568",0,1),t.cyl(C,G+D*.06,F,.5,.08,D*.2,"#c9b46a",8,.35,.9),e.mast.push([C,G+D*.26,F,.5])):n()<.7&&a(C+(n()-.5)*Z*.5,G,F+(n()-.5)*rt*.4)}else if(U<.82){s.box(C,f,F,k,9,J,"#73787c",3);let G=.84;s.box(C,f+9,F,k*G,D,J*G,Si(n,["#8ea6b5","#7e98a8","#a7b7bd","#6f8794"]),2),s.box(C,f+9+D,F,k*G*.7,4,J*G*.7,"#60686d",0),D>70&&e.mast.push([C,f+13+D,F,14])}else s.box(C,f,F,k,D*.6,J,Si(n,["#8f5c49","#9a6a53","#7c5243"]),1),s.box(C,f+D*.6,F,k+.6,.8,J+.6,"#d4c5ab",0),a(C+(n()-.5)*k*.4,f+D*.6+.8,F+(n()-.5)*J*.4),l(C,f+D*.6+.8,F,k,J);if(T){let G=F>(w+x)/2?1:-1,Z=Math.min(k*.8,14);s.box(C,f+7,F+G*(J/2+.25),Z,9+n()*9,.5,"#111",9);let rt=C>(_+S)/2?1:-1;s.box(C+rt*(k/2+.25),f+6,F,.5,12+n()*12,Math.min(J*.8,12),"#111",9)}}))}),o([572,595,690,785,860,886],[284,330,395,468,496],7.4).forEach(([_,w,S,x,M,R])=>{if(S-_<6||x-w<6)return;r.push([_-1.6,w-1.6,S+1.6,x+1.6]);let T=M==1&&R==1;c([_,w,S,x],9).forEach(O=>{let C=(O[0]+O[2])/2,F=(O[1]+O[3])/2;T&&C<645&&F>355||M==3&&R==1&&C>800&&F<372||h(O,(k,J,$,U)=>{let D=Math.max(0,1-Math.hypot((k-690)/150,(J-395)/110)),L=13+n()*n()*38+D*72*n(),G=n(),Z=Si(n,["#d9d8d2","#c5c8c9","#b7a999","#8d949a","#e4dfd4","#9f8f86","#6d757c"]);L>52&&G<.6?(s.box(k,f,J,$,L,U,Si(n,["#7f95a3","#90a4ae","#5f7480"]),2),s.box(k,f+L,J,$*.6,3.5,U*.6,"#5d6468",0),e.mast.push([k,f+L+3.5,J,8])):(s.box(k,f,J,$,L,U,Z,G<.72?5:3),l(k,f+L,J,$,U),n()<.3&&(t.box(k-2,f+L,J,.2,5,.2,"#555"),t.box(k+2,f+L,J,.2,5,.2,"#555"),s.box(k,f+L+1.6,J,Math.min($*.9,9),4,.4,"#111",n()<.5?9:8)));let rt=[[1,0,S-O[2]],[-1,0,O[0]-_],[0,1,x-O[3]],[0,-1,O[1]-w]];for(let[E,X,q]of rt){if(q>.5)continue;let j=1+(n()*3|0);for(let tt=0;tt<j;tt++){let dt=Math.min(L*.7,5+n()*11),yt=(n()-.5)*((E?U:$)-1.5),At=f+4.5+n()*Math.max(0,L-dt-6);E?s.box(k+E*($/2+.8),At,J+yt,1.5,dt,.35,"#111",8):s.box(k+yt,At,J+X*(U/2+.8),.35,dt,1.5,"#111",8),e.glow.push([k+E*($/2+1.6)+(E?0:yt),J+X*(U/2+1.6)+(E?yt:0),n()])}n()<.4&&(E?s.box(k+E*($/2+.2),f+4,J,.35,2.4,U*.8,"#111",8):s.box(k,f+4,J+X*(U/2+.2),$*.8,2.4,.35,"#111",8))}},.7)})}),r}function Jx(){let t=document.createElement("canvas");t.width=256*4,t.height=256;let e=t.getContext("2d"),n=We(77),s=(h,f,u)=>`hsl(${h},${f}%,${u}%)`;e.lineCap="round";let r=(h,f,u,p,g,v)=>{e.strokeStyle=v,e.lineWidth=g,e.beginPath(),e.moveTo(h,f),e.lineTo(u,p),e.stroke()};for(let h=0;h<9;h++){let u=-Math.PI/2+(h-4)*.27,p=h==4?225:200-Math.abs(h-4)*16;for(let g=.06;g<1;g+=.021){let v=128+Math.cos(u)*p*g,d=236+Math.sin(u)*p*g,m=30*(1-g*.72);for(let y of[-1,1]){let b=u+y*(.75+n()*.35);r(v,d,v+Math.cos(b)*m,d+Math.sin(b)*m,2.4,s(100+n()*34,26+n()*16,34+n()*26))}}r(128,236,128+Math.cos(u)*p,236+Math.sin(u)*p,3,"#5b4a35")}for(let h=0;h<330;h++){let f=Math.sqrt(n())*108,u=n()*6.283,p=384+Math.cos(u)*f,g=128+Math.sin(u)*f;e.save(),e.translate(p,g),e.rotate(n()*6.28),e.fillStyle=s(76+n()*34,30+n()*20,34+n()*34),e.beginPath(),e.ellipse(0,0,13+n()*6,6+n()*3,0,0,7),e.fill(),e.restore()}for(let h=.02;h<1;h+=.013){let f=520+h*240,u=128,p=(20+90*Math.sin(Math.min(1,h*1.15+.12)*Math.PI*.92))*1;for(let g of[-1,1])r(f,u,f+p*.42,u+g*p,3.4,s(84+n()*20,34+n()*16,38+n()*24))}r(256*2+4,128,256*2+246,128,5,"#a89a5c");for(let h=0;h<420;h++){let f=896+(n()+n()-1)*116,u=128+(n()+n()-1)*60;e.fillStyle=s(66+n()*26,30+n()*18,34+n()*28),e.beginPath(),e.ellipse(f,u,8+n()*4,4+n()*2,n()*6,0,7),e.fill()}let o=e.getImageData(0,0,256*4,256),l=o.data,a=[[86,112,62],[112,134,64],[122,140,70],[118,124,64]];for(let h=0;h<l.length;h+=4)if(l[h+3]<8){let f=a[h/4%1024/256|0];l[h]=f[0],l[h+1]=f[1],l[h+2]=f[2]}let c=new jn(new Uint8Array(l.buffer.slice(0)),256*4,256);return c.colorSpace=Tn,c.flipY=!1,c.generateMipmaps=!0,c.minFilter=Cn,c.magFilter=qe,c.anisotropy=4,c.needsUpdate=!0,c}var bi=class{constructor(){this.p=[],this.n=[],this.u=[],this.k=[]}v(t,e,n,s){this.p.push(...t),this.n.push(...e),this.u.push(...n),this.k.push(...s)}card(t,e,n,s,r,o){let l=(f,u)=>[t[0]+e[0]*f+n[0]*u,t[1]+e[1]*f+n[1]*u,t[2]+e[2]*f+n[2]*u],a=f=>{let u=[f[0]-r[0],(f[1]-r[1])*.8+.35,f[2]-r[2]],p=Math.hypot(...u)||1;return u.map(g=>g/p)},c=[l(-1,0),l(1,0),l(1,1),l(-1,1)],h=[[0,1],[1,1],[1,0],[0,0]].map(([f,u])=>[(s+.01+f*.98)/4,u*.98+.01]);for(let f of[0,1,2,0,2,3])this.v(c[f],a(c[f]),h[f],[1,o,1])}tube(t,e,n,s,r,o){let l=new W(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),a=new W(1,0,.01).cross(l).normalize(),c=l.clone().cross(a),h=(f,u,p)=>{let g=p/r*6.2832,v=Math.cos(g),d=Math.sin(g);return[[f[0]+(a.x*v+c.x*d)*u,f[1]+(a.y*v+c.y*d)*u,f[2]+(a.z*v+c.z*d)*u],[a.x*v+c.x*d,a.y*v+c.y*d,a.z*v+c.z*d]]};for(let f=0;f<r;f++){let u=[h(t,n,f),h(t,n,f+1),h(e,s,f+1),h(e,s,f)];for(let p of[0,2,1,0,3,2])this.v(u[p][0],u[p][1],[-1,-1],[0,o,0])}}cone(t,e,n,s,r,o=0,l=0,a=0){let c=We(31+s+(t*7|0)),h=[];for(let f=0;f<s;f++)h.push(e*(1+(c()-.5)*o));for(let f=0;f<s;f++){let u=g=>{let v=g/s*6.2832,d=h[g%s];return[l+Math.cos(v)*d,t,a+Math.sin(v)*d]},p=g=>{let v=g/s*6.2832;return[Math.cos(v)*.8,.6,Math.sin(v)*.8]};this.v(u(f+1),p(f+1),[-1,-1],[1,r*.62,0]),this.v(u(f),p(f),[-1,-1],[1,r*.62,0]),this.v([l,t+n,a],p(f+.5),[-1,-1],[1,r*1.12,0])}}blob(t,e,n,s,r,o){let l=new Hs(1,s),a=l.attributes.position;for(let c=0;c<a.count;c++){let h=a.getX(c),f=a.getY(c),u=a.getZ(c),p=1+Vn(h*2.3+t[0],f*2.3+u*1.9)*o;this.v([t[0]+h*e*p,t[1]+f*n*p,t[2]+u*e*p],[h,f*.8+.2,u],[-1,-1],[1,r*(.72+.38*f),0])}}geo(){let t=new Me;return t.setAttribute("position",new Yt(this.p,3)),t.setAttribute("normal",new Yt(this.n,3)),t.setAttribute("uv",new Yt(this.u,2)),t.setAttribute("aK",new Yt(this.k,3)),t}},Kx=[()=>{let i=new bi,t=We(5);i.tube([0,-.5,0],[0,9.6,0],.26,.05,6,.8);for(let e=0;e<12;e++){let n=1.15+e*.76,s=2.75*(1-e/13)*(.9+t()*.2),r=e<8?7:5;for(let o=0;o<r;o++){let l=(o+e*.5+t()*.4)/r*6.283,a=Math.cos(l),c=Math.sin(l),h=s*.62+.12;i.card([a*.05,n+.5,c*.05],[-c*h,0,a*h],[a*s,-s*(.34+t()*.14)+.05,c*s],0,[0,n-.9,0],.66+e*.032)}}for(let e=0;e<6;e++){let n=e/6*3.1416,s=Math.cos(n),r=Math.sin(n);i.card([0,1.6,0],[s*1.25,0,r*1.25],[0,8,0],0,[0,3,0],.6)}return i.cone(1.9,.62,7,6,.42),i.card([0,8.6,0],[.5,0,0],[0,2,0],0,[0,7,0],1.05),i.card([0,8.6,0],[0,0,.5],[0,2,0],0,[0,7,0],1.05),i.geo()},()=>{let i=new bi,t=We(9);i.tube([0,-.5,0],[.1,3.4,0],.28,.17,6,.9),i.tube([.1,2.9,0],[1.2,4.8,.5],.13,.05,4,.9),i.tube([.1,2.9,0],[-1,4.9,-.6],.13,.05,4,.9);for(let e=0;e<34;e++){let n=1-(e+.5)/34*1.72,s=Math.sqrt(Math.max(0,1-n*n)),r=e*2.39996,o=[Math.cos(r)*s*2.25,5.1+n*1.95,Math.sin(r)*s*2.25],l=1.15+t()*.35,a=t()*6.283,c=[Math.cos(a)*l,(t()-.5)*.9,Math.sin(a)*l],h=[(t()-.5)*1.3,l*1.55,(t()-.5)*1.3];i.card([o[0]-h[0]/2,o[1]-h[1]/2,o[2]-h[2]/2],c,h,1,[0,4.7,0],.72+.34*(n*.5+.5))}return i.blob([0,5,0],1.75,1.45,1,.86,.2),i.geo()},()=>{let i=new bi,t=We(3),e=[[0,-.5,0],[.25,2.2,0],[.7,4.6,.1],[1.35,7,.2]];for(let s=0;s<3;s++)i.tube(e[s],e[s+1],.22-.035*s,.185-.035*s,6,1.15);let n=e[3];for(let s=0;s<13;s++){let r=s/13*6.283+t()*.3,o=Math.cos(r),l=Math.sin(r),a=.55-s%3*.42,c=1.75,h=[n[0]+o*c,n[1]+a,n[2]+l*c],f=.62,u=(p,g,v,d,m)=>{let y=[-l*m,0,o*m],b=(S,x)=>[p[0]+y[0]*S+g[0]*x,p[1]+g[1]*x,p[2]+y[2]*S+g[2]*x],_=[b(-1,0),b(1,0),b(1,1),b(-1,1)],w=[[v,0],[v,1],[d,1],[d,0]].map(([S,x])=>[(2+.01+S*.98)/4,x*.98+.01]);for(let S of[0,1,2,0,2,3])i.v(_[S],[o*.3,.9,l*.3],w[S],[1,.95,1])};u(n,[o*c,a,l*c],0,.55,1),u(h,[o*1.35,-.95-s%3*.4,l*1.35],.55,1,1)}return i.geo()},()=>{let i=new bi,t=We(12);i.tube([0,-.4,0],[.2,2.4,0],.26,.17,6,.85);for(let e of[0,1.6,3.1,4.6])i.tube([.2,2.3,0],[Math.cos(e)*1.9,4.3,Math.sin(e)*1.9],.12,.05,4,.85);for(let e=0;e<20;e++){let n=Math.sqrt((e+.5)/20)*2.9,s=e*2.39996,r=[Math.cos(s)*n,4.55+(t()-.5)*.5+.35*(1-n/2.9),Math.sin(s)*n],o=t()*6.283,l=1.5;i.card([r[0]-Math.cos(o+1.57)*l*.6,r[1]-.25,r[2]-Math.sin(o+1.57)*l*.6],[Math.cos(o)*l,0,Math.sin(o)*l],[Math.cos(o+1.57)*l*1.2,.5,Math.sin(o+1.57)*l*1.2],3,[0,3.2,0],.95)}return i.geo()}],$x=[()=>{let i=new bi;return i.cone(1,2.45,3.9,7,.7,.42),i.cone(3.1,1.95,3.7,6,.84,.42),i.cone(5.3,1.35,4.9,5,1,.38),i.geo()},()=>{let i=new bi;return i.blob([0,4.9,0],2.7,2.3,0,.92,.5),i.geo()},()=>{let i=new bi;i.tube([0,0,0],[1.35,7,.2],.2,.12,3,1.1);for(let t=0;t<6;t++){let e=t/6*6.283,n=Math.cos(e),s=Math.sin(e),r=[n*.3,.9,s*.3];i.v([1.35,7.1,.2],r,[-1,-1],[1,1,0]),i.v([1.35+n*2.6-s*.6,6.5,.2+s*2.6+n*.6],r,[-1,-1],[1,.9,0]),i.v([1.35+n*2.6+s*.6,6.5,.2+s*2.6-n*.6],r,[-1,-1],[1,.9,0])}return i.geo()},()=>{let i=new bi;return i.tube([0,0,0],[.2,4,0],.25,.15,3,.85),i.blob([0,4.6,0],2.9,.75,0,.95,.4),i.geo()}],Df=[["#5e7a45","#4c6b3d","#6c8450","#587a55"],["#74904c","#668343","#7d8f50","#5c7a40","#8f8a4c"],["#8fa35a","#7e9650"],["#a59a5a","#8f8a4c","#b5a262"]];function Ff(i){let t=We(2024),e=[[],[],[],[]],n=i.treeStep,s=[];for(let r=Le+8;r<Le+(ge-1)*kt;r+=n)for(let o=Ie+8;o<Ie+(xt-1)*kt;o+=n){let l=o+(t()-.5)*n*1.3,a=r+(t()-.5)*n*1.3,c=ln(l,a);if(lt.sd[c]<2.5||lt.occ[c])continue;let h=Ee(lt.rd,l,a);if(h<2.6||Ee(lt.rl,l,a)<4.5||lt.city[c]>127)continue;let f=lt.forest[c],u=lt.sandB[c]/255,p=cn(l,a),g;if(t()<He(2.7,14,h)*.6+.4&&t()<f*i.treeFill)g=u>.5?3:lt.villB[c]>60?t()<.35?2:1:p>42||Vn(l/95+5,a/95)*.9+(l<-300?.22:-.12)>0?0:1;else if(u>.5&&t()<.035)g=3;else if(p<4.6&&p>1.6&&lt.sd[c]<30&&t()<(a>-60?.22:.05)&&lt.slope[c]<.35)g=2;else continue;e[g].push([l,p-.15,a,(g==0?.75+t()*.85:.7+t()*.7)*(p>100?.75:1),t()*6.283,t()])}return e}var Nf=(i,t,e)=>Sn({roughness:.95,side:t?ze:xi},{vPars:"attribute vec3 aK;varying vec3 vK;varying vec2 vU;",needU:!0,vert:"vK=aK;vU=uv;{vec3 ip=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float w=sin(uTime*1.3+ip.x*.06+ip.z*.05)*.6+sin(uTime*2.9+ip.x*.3+position.y)*.25;transformed.xz+=vec2(.05,.03)*w*position.y*position.y*.09*(1.+uWet*2.);if(aK.z>.5)transformed.y+=sin(uTime*3.1+position.x*2.+ip.z)*.035;}",fPars:"varying vec3 vK;varying vec2 vU;uniform sampler2D uLeaf;",u:{uLeaf:{value:i}},col:"{vec3 c=diffuseColor.rgb;if(vK.z>.5){vec4 l=texture2D(uLeaf,vU);float d=distance(vWP,cameraPosition);if(l.a<mix(.42,.2,smoothstep(20.,160.,d)))discard;float ll=dot(l.rgb,vec3(.3,.6,.1));c*=mix(vec3(ll),l.rgb,.12)*3.3;}else if(vK.x<.5)c=vec3(.13,.095,.065)*(.7+.6*texture2D(uNoise,vWP.xy/1.7).g);else c*=.52*(.8+.4*texture2D(uNoise,vWP.xz/3.).g);c*=vK.y*vK.y*1.05;float sn=smoothstep(88.,132.,vWP.y+18.*texture2D(uBio,huv(vWP.xz)).g)*smoothstep(.15,.6,normalize(vNormal).y*.5+.5);diffuseColor.rgb=mix(c,vec3(.80,.86,.92),sn*.75*step(.5,vK.x));}",nrm:t?"normal=normalize(vNormal);":"",emi:"{vec3 vv=normalize(cameraPosition-vWP);float tr=pow(max(dot(-vv,uKey),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*uSunC*(.04+.15*tr)*step(.5,vK.x)*hpVis(vWP)*vK.y+hpLamp(vWP,.35)*diffuseColor.rgb;}",ao:"reflectedLight.indirectDiffuse*=vK.y*.9;"}),Ml=class{constructor(t,e){this.L=t,this.tex=Jx(),this.g=new Je,this.q=e;let n=Nf(this.tex,!0),s=Nf(this.tex,!1),r=new Xs({depthPacking:Cc,alphaTest:.4,map:null,side:ze});r.onBeforeCompile=o=>{o.uniforms.uLeaf={value:this.tex},o.vertexShader=`attribute vec3 aK;varying vec3 vK;varying vec2 vU2;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vK=aK;vU2=uv;`),o.fragmentShader=`varying vec3 vK;varying vec2 vU2;uniform sampler2D uLeaf;
`+o.fragmentShader.replace("#include <map_fragment>","if(vK.z>.5&&texture2D(uLeaf,vU2).a<.35)discard;")},this.set=t.map((o,l)=>{let a=o.length,c=new Float32Array(a*16),h=new Float32Array(a*3),f=new Ht,u=new Ye,p=new W(0,1,0),g=We(88+l);o.forEach((y,b)=>{u.setFromAxisAngle(p,y[4]),f.compose(new W(y[0],y[1],y[2]),u,new W(y[3],y[3]*(.88+y[5]*.28),y[3])).toArray(c,b*16);let _=ri(Df[l][y[5]*Df[l].length|0]),w=.82+g()*.36;h.set(_.map(S=>S*w),b*3)});let v=(y,b,_)=>{let w=new Ke(y,b,_);return w.instanceColor=new $e(new Float32Array(_*3),3),w.instanceMatrix.setUsage(tl),w.instanceColor.setUsage(tl),w.frustumCulled=!1,w.receiveShadow=!0,w.castShadow=!0,w.count=0,this.g.add(w),w},d=v(Kx[l](),n,Math.min(a,u.nearMax||2600)),m=v($x[l](),s,Math.max(1,a));return d.customDepthMaterial=r,{n:a,M:c,K:h,N:d,Fm:m,l:o}}),this.last=new W(1e9,0,0),this.dir=new W}update(t,e){let n=t.position,s=new W;if(t.getWorldDirection(s),!e&&n.distanceTo(this.last)<Math.max(3,n.y*.02)&&s.dot(this.dir)>.9985)return;this.last.copy(n),this.dir.copy(s);let r=this.q.nearR*this.q.nearR,o=this.q.farR*this.q.farR,l=Math.cos(Math.min(1.5,Math.atan(Math.tan(t.fov*Math.PI/360)*Math.hypot(1,t.aspect))+.12));for(let a of this.set){let c=0,h=0,f=a.N.instanceMatrix.count,u=a.M,p=a.N.instanceMatrix.array,g=a.Fm.instanceMatrix.array,v=a.N.instanceColor.array,d=a.Fm.instanceColor.array;for(let m=0;m<a.n;m++){let y=m*16,b=u[y+12]-n.x,_=u[y+13]+4-n.y,w=u[y+14]-n.z,S=b*b+_*_+w*w;if(S>o||S>14400&&b*s.x+_*s.y+w*s.z<l*Math.sqrt(S)-30)continue;let x=S<r&&c<f,M=x?p:g,R=x?v:d,T=x?c++:h++;for(let A=0;A<16;A++)M[T*16+A]=u[y+A];R[T*3]=a.K[m*3],R[T*3+1]=a.K[m*3+1],R[T*3+2]=a.K[m*3+2]}a.N.count=c,a.Fm.count=h;for(let[m,y]of[[a.N,c],[a.Fm,h]])m.visible=y>0,m.instanceMatrix.clearUpdateRanges(),m.instanceMatrix.addUpdateRange(0,y*16),m.instanceColor.clearUpdateRanges(),m.instanceColor.addUpdateRange(0,y*3),m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=!0}}};function Uf(){let i=We(555),t=[];for(let l=0;l<6e4&&t.length<2600;l++){let a=Ie+i()*3200,c=Le+i()*1920,h=ln(a,c);if(lt.sd[h]<1||lt.occ[h]||lt.cityD[h]<8||Ee(lt.rd,a,c)<2.5)continue;let f=lt.slope[h],u=lt.h[h];i()<He(.35,.9,f)*.7+(lt.sd[h]<7?.1:0)+.012&&t.push([a,u,c,.5+i()*i()*3.4*(f>.4?1.2:.7),i()*6.28,i()])}let gs=[2,1,0].map(z=>{let e=new Hs(1,z),n=e.attributes.position;for(let l=0;l<n.count;l++){let a=n.getX(l),c=n.getY(l),h=n.getZ(l),f=1+Vn(a*1.4+3,c*1.4+h)*.55+Vn(a*3.7,h*3.7+c)*.2;n.setXYZ(l,a*f,c*f*.72,h*f)}return e.computeVertexNormals(),e}),s=new Ke(gs[0],Sn({roughness:.92},{col:"diffuseColor.rgb*=(.5+.95*texture2D(uNoise,vWP.xz/6.+vWP.y*.2).r)*(.75+.5*texture2D(uNoise,vWP.xy/2.3).g);float sq=smoothstep(95.,135.,vWP.y)*smoothstep(.2,.7,(inverseTransformDirection(normalize(vNormal),viewMatrix)).y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.86,.92),sq);",ao:"reflectedLight.indirectDiffuse*=.8;"}),t.length),r=new Ht,o=new he;return t.forEach((l,a)=>{r.compose(new W(l[0],l[1]-l[3]*.42,l[2]),new Ye().setFromEuler(new Rn(l[5]*.6,l[4],l[5]*.4)),new W(l[3],l[3]*(.7+l[5]*.6),l[3]*(.8+l[5]*.5))),s.setMatrixAt(a,r),o.set(lt.sandB[ln(l[0],l[2])]>120?"#a86f48":["#8b857b","#7c776f","#948b7d"][l[5]*3|0]),s.setColorAt(a,o)}),new HpLod([{m:s,c:s.instanceColor.array}],gs,s.material,q=>[50+40*q.lv,240+120*q.lv,[900,1600,4e3,9e3][q.lv]]).grp}function Of(i,t){let e=new $i,n=[],s=[],r=[];for(let f=0;f<5;f++){let u=f*1.257,p=Math.cos(u),g=Math.sin(u),v=[p*.16,g*.16],d=.045,m=[p*.17,g*.17],y=.55+.2*(f%3);n.push(v[0]-g*d,0,v[1]+p*d,v[0]+g*d,0,v[1]-p*d,v[0]+m[0],y,v[1]+m[1]);for(let b=0;b<3;b++)s.push(p*.25,1,g*.25),r.push(b==2?1:0)}e.setAttribute("position",new Yt(n,3)),e.setAttribute("normal",new Yt(s,3)),e.setAttribute("aT",new Yt(r,1));let o=new Float32Array(i*3),l=We(99);for(let f=0;f<i*3;f++)o[f]=l();e.setAttribute("aO",new $e(o,3)),e.instanceCount=i;let a={uG:{value:new W},uGR:{value:t}},c=Sn({roughness:.95,side:ze},{needU:!0,u:a,vPars:"attribute vec3 aO;attribute float aT;uniform vec3 uG;uniform float uGR;varying float vT;varying vec3 vC;",vert:`{vec2 w=mod(aO.xy*uGR-uG.xz,uGR)-uGR*.5+uG.xz;vec2 q=huv(w);vec2 hf=texture2D(uHgt,q).rg;vec4 nt=texture2D(uNrm,q),bi=texture2D(uBio,q);float ed=(nt.a*255.-20.)/20.;vec2 nn=(nt.xy*255.-128.)/127.;float sl=dot(nn,nn);float far=length(w-uG.xz)/(uGR*.5);float n=texture2D(uNoise,w/47.+.3).r;
  float ok=step(1.6,ed)*step(1.9,hf.r)*step(sl,.24)*step(bi.b,.5)*step(hf.r+bi.g*34.,88.)*step(aO.z,.55+n*.7-bi.r*.45);float s=(.55+aO.z*.8)*ok*(1.-smoothstep(.72,1.,far));float a=aO.z*40.;mat2 r=mat2(cos(a),-sin(a),sin(a),cos(a));transformed.xz=r*transformed.xz;transformed*=s;transformed.xz+=vec2(.8,.4)*sin(uTime*1.7+w.x*.35+w.y*.2)*.12*aT*s;transformed+=vec3(w.x,hf.r-.04,w.y);if(ok<.5)transformed.y=-50.;vT=aT;vec3 gc=mix(vec3(.075,.12,.024),vec3(.20,.22,.045),smoothstep(.3,.7,n+aO.z*.25-.1));vC=mix(gc,vec3(.42,.29,.09),bi.r);}`,vNrm:"objectNormal=normalize(objectNormal);",fPars:"varying float vT;varying vec3 vC;",col:"diffuseColor.rgb=vC*(.45+.95*vT);",nrm:"normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);",emi:"{vec3 vv=normalize(cameraPosition-vWP);totalEmissiveRadiance+=diffuseColor.rgb*uSunC*(.03+.22*pow(max(dot(-vv,uKey),0.),3.))*vT*hpVis(vWP);}"}),h=new Se(e,c);return h.frustumCulled=!1,h.receiveShadow=!0,{mesh:h,u:a}}function Bf(i,t,e,n){let s=We(31337),r=(U,D)=>cn(U,D),o=(U,D,L,G,Z,rt,E,X,q=6,j=2.4)=>{if(!i.free(U,D,L,G,rt,2))return!1;i.mark(U,D,L+3,G+3,rt);let tt=Math.min(r(U-L/2,D-G/2),r(U+L/2,D+G/2),r(U-L/2,D+G/2),r(U+L/2,D-G/2)),dt=Math.max(r(U,D),tt);return dt-tt>4?!1:(i.box(U,tt-1.5,D,L+.5,dt-tt+1.6,G+.5,"#8b8376",0,rt),i.box(U,dt+.05,D,L,Z,G,E,q,rt),i.roof(U,dt+Z,D,L+1.1,j,G+1.1,X,rt,0),dt)},l=(U,D,L,G)=>{for(let Z of n.roads)if(Z.name.includes(U)){let rt=0;for(let E=6;E<Z.line.length-6;E+=D){let X=Z.line[E],q=rt++&1?1:-1,j=Z.w/2+L;G(X[0]-X[4]*j*q,X[2]+X[3]*j*q,Math.atan2(X[4],X[3])+(s()-.5)*.12,q)}}},a=["#6b4a30","#7b5738","#5a4030","#8a6a48"],c=["#4a3b33","#5b4a40","#3f4a4e","#6b3a2c"];l("roads-hollow",5,9,(U,D,L)=>{let G=8+s()*4,Z=o(U,D,G,7+s()*2,3.2+s()*2.6,L,a[s()*4|0],c[s()*4|0],6,4.2);Z&&t.box(U+G*.25,Z+3,D,1,5.4,1,"#8d857a",L,.95)});for(let U=0;U<70;U++){let D=-1100+s()*200,L=-150+s()*130,G=r(D,L);lt.slope[ln(D,L)]<.3&&o(D,L,7+s()*4,6+s()*3,3.2+s()*2.4,s()*3.1,a[s()*4|0],c[s()*4|0],6,4)}{let L=r(-1066,-142);i.box(-1066,L-1,-142,26,8,13,"#7a5b3e",7,.1),i.roof(-1066,L+7,-142,28,4,15,"#5b5148",.1);for(let G=0;G<14;G++)for(let Z=0;Z<4-G%3;Z++)t.beam([-1048+G*1.1,r(-1046,-138)+.5+Z*.8,-145],[-1048+G*1.1,r(-1046,-138)+.5+Z*.8,-137],.75,.75,"#8a6238",.95)}{let U=[-1e3,-78],D=[-905,150],L=9,G=[];for(let j=0;j<=L;j++){let tt=j/L,dt=ue(U[0],D[0],tt),yt=ue(U[1],D[1],tt);G.push([dt,r(dt,yt)+9.5,yt])}let Z=Math.atan2(D[1]-U[1],D[0]-U[0]);G.forEach((j,tt)=>{t.cyl(j[0],j[1]-11,j[2],.42,.3,11,"#4f5a60",8,.5,.5),t.box(j[0],j[1]-.2,j[2],.4,.35,6,"#4f5a60",Z,.5,.5)});let rt=(j,tt)=>{let dt=G[j],yt=G[j+1];return[ue(dt[0],yt[0],tt),ue(dt[1],yt[1],tt)-Math.sin(tt*Math.PI)*1.6,ue(dt[2],yt[2],tt)]},E=-Math.sin(Z)*2.7,X=Math.cos(Z)*2.7;for(let j of[-1,1])for(let tt=0;tt<L;tt++)for(let dt=0;dt<5;dt++){let yt=rt(tt,dt/5),At=rt(tt,(dt+1)/5);t.beam([yt[0]+E*j,yt[1],yt[2]+X*j],[At[0]+E*j,At[1],At[2]+X*j],.07,.07,"#22282b",.5,.5),dt%2==0&&(t.box(yt[0]+E*j,yt[1]-2.4,yt[2]+X*j,.08,2.4,.08,"#333",Z),t.box(yt[0]+E*j,yt[1]-2.8,yt[2]+X*j,.55,.12,2.1,"#d7482b",Z,.5),t.box(yt[0]+E*j-.3*Math.cos(Z),yt[1]-2.7,yt[2]+X*j-.3*Math.sin(Z),.1,.9,2.1,"#d7482b",Z,.5))}o(U[0]-3,U[1]-9,11,8,5,Z,"#7b5738","#4a3b33",7,3);let q=r(D[0]+6,D[1]+8);i.box(D[0]+6,q-2,D[1]+8,12,7,9,"#8a6a48",6,Z),i.roof(D[0]+6,q+5,D[1]+8,14,3.6,11,"#3f4a4e",Z)}let h=["#e6d3b0","#d9b48a","#e9e1cf","#cfa27a","#c9d6d2","#e2c0a4"],f=["#b5653f","#a5573a","#bf7a4c","#96523a"];l("roads-village",4,7.5,(U,D,L)=>{o(U,D,6.5+s()*3.5,6+s()*2.4,3.2+s()*3.4,L,h[s()*6|0],f[s()*4|0],6,1.7)});for(let U=0;U<90;U++){let D=s()*6.28,L=30+s()*85;o(-42+Math.cos(D)*L,288+Math.sin(D)*L*.9,6+s()*4,6+s()*2,3+s()*3,s()*3.1,h[s()*6|0],f[s()*4|0],6,1.6)}{let L=r(-42,386)-.6,G="#c68f5d",Z=21;for(let[Et,Mt,Ot,ne]of[[0,-Z,2*Z,2.6],[0,Z,2*Z,2.6],[-Z,0,2.6,2*Z],[Z,0,2.6,2*Z]]){t.box(-42+Et,L,386+Mt,Ot,8.4,ne,G,0,.95);let Ue=Math.round(Math.max(Ot,ne)/2.2);for(let Ve=0;Ve<Ue;Ve++)t.box(-42+Et+(Ot>ne?(Ve+.5)/Ue*Ot-Ot/2:0),L+8.4,386+Mt+(ne>Ot?(Ve+.5)/Ue*ne-ne/2:0),Ot>ne?1.2:2.6,1.2,ne>Ot?1.2:2.6,G,0,.95)}for(let Et of[-Z,Z])for(let Mt of[-Z,Z]){t.cyl(-42+Et,L,386+Mt,4.4,3.9,12,G,16,.95);for(let Ot=0;Ot<8;Ot++){let ne=Ot/8*6.283;t.cyl(-42+Et+Math.cos(ne)*3.2,L+12,386+Mt+Math.sin(ne)*3.2,.24,.24,2.6,"#e3cba0",6,.9)}t.geo(new Wn(4,18,10,0,6.3,0,1.57),new Ht().makeTranslation(-42+Et,L+14.5,386+Mt),"#eadcbc",.75),t.cyl(-42+Et,L+18.3,386+Mt,.22,.02,1.8,"#d8a83e",8,.3,.9)}i.box(-42,L+.6,386,17,9,13,"#d8a874",6);for(let Et=0;Et<5;Et++)t.geo(new Wn(Et==0?4.4:2,20,12,0,6.3,0,1.57),new Ht().makeTranslation(-42+[0,-6,6,-6,6][Et],L+9.6,386+[0,-4.4,-4.4,4.4,4.4][Et]),"#f0e6cf",.6);t.cyl(-42,L+14,386,.25,.02,2.4,"#d8a83e",8,.3,.9),i.mark(-42,386,52,52);let rt=-108,E=300,X=r(rt,E);for(let Et=0;Et<7;Et++){let Mt=26-Et*3.1;for(let[Ot,ne,Ue,Ve]of[[0,-Mt/2,Mt,1.6],[0,Mt/2,Mt,1.6],[-Mt/2,0,1.6,Mt],[Mt/2,0,1.6,Mt]])t.box(rt+Ot,X-1,E+ne,Ue,1+(6-Et)*.62+.4,Ve,Et%2?"#c99a68":"#b98a58",0,.95)}t.box(rt,X+.05,E,5.4,.4,5.4,"#1f5a5e",0,.08),i.mark(rt,E,30,30);let q=22,j=262,tt=r(q,j)+17.5,dt=new xn;for(let Et of[-1.3,1.3]){for(let Mt=0;Mt<32;Mt++){let Ot=Mt/32*6.2832,ne=(Mt+1)/32*6.2832;dt.beam([Math.cos(Ot)*15,Math.sin(Ot)*15,Et],[Math.cos(ne)*15,Math.sin(ne)*15,Et],.28,.28,Mt%2?"#e8b13a":"#d7482b",.4,.2,1.6)}for(let Mt=0;Mt<16;Mt++){let Ot=Mt/16*6.2832;dt.beam([0,0,Et],[Math.cos(Ot)*15,Math.sin(Ot)*15,Et],.13,.13,"#f3eee2",.4,.3,.5)}}dt.geo(new yn(1.1,1.1,3.6,16).rotateX(Math.PI/2),new Ht,"#d7482b",.4,.2);let yt=dt.mesh();yt.position.set(q,tt,j),yt.rotation.y=.5;let At=new xn,Wt=["#d7482b","#e8b13a","#2f8f9d","#7a4fa3"];for(let Et=0;Et<16;Et++);for(let Et of[-2.6,2.6])for(let Mt of[-7,7]){let Ot=Math.cos(.5),ne=Math.sin(.5);t.beam([q+Mt*Ot+Et*ne,tt-18,j-Mt*ne+Et*Ot],[q+Et*ne,tt,j+Et*Ot],.5,.5,"#f3eee2",.5,.3)}let Xt=new Ke(new yn(1,.8,1.7,8),Sn({roughness:.5}),16),qt=new he;for(let Et=0;Et<16;Et++)Xt.setColorAt(Et,qt.set(Wt[Et%4]));Xt.castShadow=!0,Xt.frustumCulled=!1;let pe=new Ht;n.add(Et=>{yt.rotation.z=Et*.12;for(let Mt=0;Mt<16;Mt++){let Ot=Et*.12+Mt/16*6.2832,ne=Math.cos(Ot)*15;pe.makeTranslation(q+ne*Math.cos(.5),tt+Math.sin(Ot)*15-1.4,j-ne*Math.sin(.5)),Xt.setMatrixAt(Mt,pe)}Xt.instanceMatrix.needsUpdate=!0}),n.scene.add(yt,Xt),i.mark(q,j,34,18);for(let Et=0;Et<14;Et++){let Mt=Et/14*6.28,Ot=2+Math.cos(Mt)*22,ne=282+Math.sin(Mt)*13;i.free(Ot,ne,5,5,0,2)&&u(Ot,ne,4.6,Wt[Et%4])}for(let Et=0;Et<1;Et++){let ne=r(-44,302);n.big.push([-44,ne,302])}}function u(U,D,L,G,Z=2.4){let rt=r(U,D);for(let q of[-1,1])for(let j of[-1,1])t.cyl(U+q*L*.45,rt,D+j*L*.45,.08,.08,Z,"#ddd",5);let E=[U,rt+Z+L*.42,D],X=[[U-L/2,rt+Z,D-L/2],[U+L/2,rt+Z,D-L/2],[U+L/2,rt+Z,D+L/2],[U-L/2,rt+Z,D+L/2]];for(let q=0;q<4;q++)t.tri(X[(q+1)%4],X[q],E,q%2?G:"#f4eee0",.9,0,.35)}l("roads-amberveld",14,14,(U,D,L)=>{if(s()<.55){let G=r(U,D);if(!i.free(U,D,8,8,0,2.5))return;i.mark(U,D,11,11),t.cyl(U,G-.6,D,3.4,3.3,3.4,"#cda77a",14,.95),t.cyl(U,G+2.7,D,4.7,.2,3.5,"#a88a52",14,1)}});let p=(U,D,L,G)=>{let Z=r(U,D);t.cyl(U,Z-3,D,5.6*L,5.2*L,4.2,"#cfc8b8",20,.9);for(let E=0;E<6;E++)t.cyl(U,Z+1.2+E*4.2*L,D,(3.1-E*.24)*L,(2.86-E*.24)*L,4.2*L,E%2?G:"#f3efe6",22,.6);let rt=Z+1.2+25.2*L;t.cyl(U,rt,D,2.7*L,2.7*L,.5,"#3a3f42",20,.5,.5),t.cyl(U,rt+.5,D,1.25*L,1.25*L,2.4*L,"#fff1c2",14,.2,0,3.4),t.cyl(U,rt+.5+2.4*L,D,1.8*L,.1,1.7*L,G,16,.5),o(U+13,D+6,10,7,4,.3,"#efe9dc",G=="#c23b2c"?"#9c4a34":"#3c5a73",6,2.6),n.beams.push([U,rt+1.7*L,D]),i.mark(U,D,14,14)};p(-1826,-60,1.15,"#c23b2c"),p(-770,548,1.05,"#2f5f86");{let[U,D]=[-1590,64],L=r(U,D),G=-34;t.box(U,L-1,D,26,2.4,15,"#22262b",0,.7);for(let X of[-12,12])for(let q of[-6.5,6.5])t.box(U+X,L,D+q,.9,14,.9,"#2e343a",0,.4,.7);t.box(U,L+14,D,28,1.1,16,"#2e343a",0,.4,.7),i.box(U,L+2.5,D+6.8,20,9.5,.5,"#111",9);for(let X of[-12.8,12.8])i.box(U+X,L+2,D-6.9,2,9.4,.5,"#111",8);for(let X=0;X<9;X++)t.box(U-12+X*3,L+13.4,D-7,.7,.6,.7,["#ff2e88","#35d0d8","#ffd23f"][X%3],0,.3,0,9);for(let X=0;X<30;X++){let q=U-48+s()*96,j=D-20-s()*34;i.free(q,j,5,5,0,2.5)&&(i.mark(q,j,5,5),u(q,j,4+s()*2.4,["#ff5a3c","#35a7b0","#e8b13a","#8f4fb3"][s()*4|0]))}n.search.push([U-13,L+14,D],[U+13,L+14,D],[U,L+14,D+6]);for(let X=0;X<9;X++){let q=U-150+s()*360,j=D-250+s()*230,tt=58+s()*70,dt=.85+s()*.5,yt=new xn,At=[["#e0452f","#f4e9cf"],["#2f8f9d","#f2c14e"],["#7a4fa3","#f08a4b"],["#e8b13a","#d7482b"],["#3c6fb0","#f4e9cf"]][X%5],Wt=new Wn(9,24,18),Xt=Wt.attributes.position;for(let Mt=0;Mt<Xt.count;Mt++){let Ot=Xt.getY(Mt);if(Ot<0){let ne=1-Math.pow(-Ot/9,1.6)*.72;Xt.setXYZ(Mt,Xt.getX(Mt)*ne,Ot*1.32,Xt.getZ(Mt)*ne)}}Wt.computeVertexNormals();let qt=Wt.toNonIndexed(),pe=qt.attributes.position;for(let Mt=0;Mt<pe.count;Mt+=3){let Ot=pe.getX(Mt)+pe.getX(Mt+1)+pe.getX(Mt+2),ne=pe.getZ(Mt)+pe.getZ(Mt+1)+pe.getZ(Mt+2),Ue=Math.floor((Math.atan2(ne,Ot)/6.2832+1)*12)%2,Ve=Math.abs(pe.getY(Mt))<1.6,je=ri(Ve?At[1]:At[Ue]);for(let De=0;De<3;De++)yt.p.push(pe.getX(Mt+De),pe.getY(Mt+De),pe.getZ(Mt+De)),yt.n.push(qt.attributes.normal.getX(Mt+De),qt.attributes.normal.getY(Mt+De),qt.attributes.normal.getZ(Mt+De)),yt.c.push(...je),yt.s.push(.7,0,.55)}yt.box(0,-17.5,0,2.4,1.9,2.4,"#7a5636",0,.95);for(let Mt of[-1,1])for(let Ot of[-1,1])yt.beam([Mt*1.1,-15.6,Ot*1.1],[Mt*2,-11.6,Ot*2],.07,.07,"#333");let Et=yt.mesh();Et.scale.setScalar(dt),Et.position.set(q,tt,j),n.scene.add(Et),n.add(Mt=>{Et.position.x=q+Math.sin(Mt*.03+X)*18,Et.position.y=tt+Math.sin(Mt*.16+X*2)*3,Et.rotation.y=Mt*.02+X})}let[Z,rt]=qn(235,345),E=r(Z+10,rt-14);t.beam([Z+4,E-.6,rt-14],[Z+22,E+4.4,rt-14],8,.5,"#e8b13a",.7);for(let X of[10,16,21])t.box(Z+X,E-1,rt-14,.5,1+X*.24,7,"#51565a")}for(let[U,D,L]of[[600,-420,1],[665,-468,1.1],[540,-440,.95],[735,-500,1.05],[470,-480,1],[395,-545,.95]]){let G=r(U,D);if(lt.sd[ln(U,D)]<8)continue;t.cyl(U,G-3,D,2*L,1.05*L,47*L,"#eceeec",16,.45),t.box(U,G+43.5*L,D+1,2.4*L,2.4*L,6*L,"#eceeec",0,.45),t.box(U,G+46*L,D+2,.4,.5,.4,"#f22",0,.5,0,6);let Z=new xn;Z.geo(new Wn(1.5*L,12,10),new Ht,"#eceeec",.45);for(let q=0;q<3;q++){let j=q*2.0944,tt=new Ht().makeRotationZ(j).multiply(new Ht().makeTranslation(0,12*L,0)).multiply(new Ht().makeScale(1,1,1)),dt=new yn(.18*L,.95*L,24*L,6);dt.scale(1,1,.28),Z.geo(dt,tt,"#f4f5f3",.4)}let rt=Z.mesh();rt.position.set(U,G+44.7*L,D-2.8*L);let E=.9+s()*.3,X=s()*6;n.scene.add(rt),n.add(q=>rt.rotation.z=q*E+X),i.mark(U,D,8,8)}{let U=870,D=-470,L=-1;for(let G=-520;G<-430;G+=4)for(let Z=790;Z<920;Z+=4)cn(Z,G)>L&&Ee(lt.rd,Z,G)>6&&(L=cn(Z,G),U=Z,D=G);m(U,L-1,D,34,2.4,["#d7482b","#eee"]),t.box(U+8,L-3,D,7,6,6,"#c9c4b8",0,.9)}for(let U of["East Hills Mountain Loop","East Hills Valley","Coast Road East","Summit service"])l(U,13,11,(D,L,G)=>{s()<.7&&lt.slope[ln(D,L)]<.42&&o(D,L,10+s()*6,7+s()*4,4+s()*4,G,["#efe7d8","#dccbb0","#c9d0d0","#e6d9c4"][s()*4|0],["#8a4a36","#4f565b","#6b5a4a"][s()*3|0],s()<.4?3:6,2.2)});for(let U of["roads-northwood","Ranger Valley"])l(U,15,11,(D,L,G)=>{s()<.6&&lt.slope[ln(D,L)]<.4&&o(D,L,9+s()*3,7,3.6+s()*2,G,a[s()*4|0],c[s()*4|0],6,3.8)});for(let U of["Lighthouse Lap"])l(U,8,10,(D,L,G)=>o(D,L,8+s()*4,7,3.5+s()*3,G,["#f0ebdf","#dfe7e8","#f1dfc6"][s()*3|0],["#3c5a73","#b5653f","#5c6468"][s()*3|0],6,2.2));l("Southport Docks Loop",11,17,(U,D,L)=>{let G=24+s()*14,Z=15+s()*6;if(i.free(U,D,G,Z,L,2)){i.mark(U,D,G+3,Z+3,L);let rt=r(U,D);i.box(U,rt-3,D,G,11+s()*3,Z,["#8b9aa0","#b06a4a","#a9a79c","#5f7f8c"][s()*4|0],7,L)}});let g=[],v=["#b8432f","#2f6f8f","#d08a2e","#3f7d56","#8a8f92","#6a3f6b","#c9c2b0"];for(let U=0;U<460;U++){let D=205+s()*260,L=570+s()*150,G=.12;if(!i.free(D,L,13,3.4,G,2.4))continue;i.mark(D,L,12.6,2.4,G);let Z=r(D,L);if(lt.slope[ln(D,L)]>.28)continue;let rt=1+s()*4|0;for(let E=0;E<rt;E++)g.push([D,Z+.02+E*2.62,L,G,v[s()*7|0]])}let d=(U,D,L)=>{let G=Math.max(3,r(U,D)),Z=Math.cos(L),rt=Math.sin(L),E=(tt,dt,yt)=>[U+tt*Z-yt*rt,G+dt,D+tt*rt+yt*Z],X="#e2a52b";for(let tt of[-9,9])for(let dt of[-7,7])t.beam(E(tt,-6,dt),E(tt,30,dt),1.3,1.3,X,.55,.2);for(let tt of[-7,7])t.beam(E(-9,12,tt),E(9,12,tt),1,1.3,X,.55,.2).beam(E(-24,31,tt*.4),E(44,31,tt*.4),1.2,1.7,X,.55,.2);for(let tt of[-9,9])t.beam(E(tt,30,-7),E(tt,30,7),1.2,1.3,X,.55,.2);t.beam(E(-9,30,0),E(-3,46,0),1.1,1.1,X,.55,.2),t.beam(E(-3,46,0),E(42,32,0),.35,.35,"#777",.5,.5),t.beam(E(-3,46,0),E(-23,32,0),.35,.35,"#777",.5,.5),t.beam(E(26,30,0),E(26,16,0),.2,.2,"#333"),t.box(...E(26,13,0),12,2.4,2.4,"#2f6f8f",L,.6);let q=E(8,27,3);t.box(q[0],q[1],q[2],3,2.6,3,"#e8e4da",L,.4);let j=E(-3,46.5,0);t.box(...j,.7,.7,.7,"#f22",0,.5,0,6)};{let U=[];for(let D=230;D<440;D+=1){let L=520;for(;L<620&&Ee(lt.sd,D,L)<4;)L+=1;U.push([D,L])}for(let D of[20,75,130]){let L=U[D];L&&L[1]<615&&d(L[0],L[1]+6,-1.5708)}}m(824,4.1,350,118,17,["#d9402a","#f1ede4"],!0),i.mark(824,350,34,34);{for(let G of[-3.6,3.6])t.cyl(618+G,4.3,371,.42,.36,6.4,"#d9402a",12,.5);t.box(618,4.3+5.9,371,11,.8,1,"#d9402a",0,.5),t.box(618,4.3+4.4,371,8.6,.55,.6,"#d9402a",0,.5),t.box(618,4.3+6.7,371,12,.5,1.4,"#2b2b2e",0,.6),t.box(618,4.3-.1,385,16,1.2,12,"#9b958a"),i.box(618,4.3+1.1,385,11,4.4,8,"#b5442f",6),i.roof(618,4.3+5.5,385,16,4.6,13,"#3c4a4c"),n.big.push([600,4.3,372],[634,4.3,394],[604,4.3,396],[634,4.3,370])}function m(U,D,L,G,Z,rt,E){let X=j=>E?Z*Math.pow(1-j,1.9)+1.1:ue(Z,.5,j),q=E?17:9;for(let j=0;j<q;j++){let tt=Math.pow(j/q,.86),dt=Math.pow((j+1)/q,.86),yt=X(tt),At=X(dt),Wt=D+G*tt,Xt=D+G*dt,qt=rt[(j/(E?2:1)|0)%2],pe=E?ue(1.25,.4,tt):.22;for(let[Et,Mt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){t.beam([U+Et*yt/2,Wt,L+Mt*yt/2],[U+Et*At/2,Xt,L+Mt*At/2],pe,pe,qt,.5,.15,E?.12:0);let[Ot,ne]=[-Mt,Et];t.beam([U+Et*yt/2,Wt,L+Mt*yt/2],[U+Ot*At/2,Xt,L+ne*At/2],pe*.5,pe*.5,qt,.5,.15,E?.12:0),t.beam([U+Ot*yt/2,Wt,L+ne*yt/2],[U+Et*At/2,Xt,L+Mt*At/2],pe*.5,pe*.5,qt,.5,.15,E?.12:0),t.beam([U+Et*At/2,Xt,L+Mt*At/2],[U+Ot*At/2,Xt,L+ne*At/2],pe*.6,pe*.6,qt,.5,.15,E?.12:0)}}if(E){for(let[j,tt,dt]of[[.34,1.9,1.6],[.66,2.2,1.6]]){let yt=X(j)*tt;t.box(U,D+G*j,L,yt,3.6,yt,"#f1ede4",0,.4),t.box(U,D+G*j+1,L,yt+.3,1.3,yt+.3,"#ffd9a0",0,.2,0,dt*2)}t.box(U,D,L,15,6,15,"#d8d4c8",0,.8)}t.cyl(U,D+G,L,.35,.06,G*.16,"#eee",6,.4,.5),e.mast.push([U,D+G*1.16,L,.3])}{t.box(-108,2.1,68,9,.5,64,"#8a6a48",0,.95);for(let D=0;D<9;D++)for(let L of[-3.8,3.8])t.cyl(-108+L,-8,40+D*7.4,.34,.34,10.2,"#5b4532",8,.95);for(let D of[-4.4,4.4])t.beam([-108+D,3.6,38],[-108+D,3.6,99],.12,.12,"#cfc6b4");i.box(-108,2.6,93,8,4.4,9,"#e4dccb",6),i.roof(-108,7,93,10,3,11,"#3c5a73",Math.PI/2);for(let[D,L,G,Z]of[[205,8,5,1],[-20,62,0,1]])for(let rt=0;rt<G;rt++)t.box(D+rt*0+18,1.1,L+rt*11,34,.4,2.4,"#a88f70",0,.95)}let y=(U,D,L,G,Z)=>{let rt=new xn,E=9,X=j=>D/2*(j<.55?1:Math.sqrt(Math.max(0,1-Math.pow((j-.55)/.45,2.1)))),q=(j,tt,dt)=>{let yt=j/E;return[(yt-.5)*U,dt+(yt>.6?(yt-.6)*L*.8:0),tt*X(yt)*(dt>L*.5?1:.72)]};for(let j=0;j<E;j++)for(let tt of[-1,1])rt.quad(q(j,tt,-.6),q(j+1,tt,-.6),q(j+1,tt,L),q(j,tt,L),G,.4,.1),rt.quad(q(j,0,L),q(j+1,0,L),q(j+1,tt,L),q(j,tt,L),Z,.8);return rt.quad([-U/2,-.6,-D*.36],[-U/2,-.6,D*.36],[-U/2,L,D/2],[-U/2,L,-D/2],G,.5),rt},b=y(13,3.8,1.5,"#f4f3ee","#b98f5e");b.box(-.8,1.5,0,5.4,1.3,2.8,"#f4f3ee",0,.3),b.box(-.6,1.9,0,5.6,.55,2.9,"#1b2a33",0,.1),b.box(-1.4,2.8,0,3,.18,2.8,"#f4f3ee",0,.3);let _=y(10.5,3,1.2,"#e9eef0","#a97b4c");_.cyl(.6,1.2,0,.1,.06,13,"#d9d9d9",8,.4,.7),_.tri([.4,2.4,0],[-4.6,2.4,.7],[.5,13.6,0],"#fbf8ee",.9,0,.1).tri([.9,2,0],[5,1.8,.4],[.7,12.6,0],"#f0e3c4",.9,0,.1);let w=y(46,12,4.6,"#23506b","#c9c4b8");w.box(-3,4.6,0,31,3.2,9.6,"#f2efe6",0,.5),w.box(-3,5.7,0,31.2,1,9.8,"#ffe2ad",0,.2,0,1.7),w.box(-4,7.8,0,25,2.8,8.4,"#f2efe6",0,.5),w.box(-4,8.7,0,25.2,.9,8.6,"#ffe2ad",0,.2,0,1.7),w.box(6,10.6,0,6,2.6,7,"#f2efe6",0,.5),w.cyl(-8,10.6,0,1.7,1.5,4.4,"#d7482b",14,.5);let S=y(132,22,9,"#7c2b22","#6b6a66");S.box(-52,9,0,12,17,19,"#efece2",0,.6),S.box(-46,22,0,2.5,2.4,20,"#ffe2ad",0,.2,0,1.4),S.cyl(-60,9,0,2.4,2,19,"#23506b",14,.5);for(let U=0;U<8;U++)for(let D=0;D<7;D++){let L=2+s()*4|0;for(let G=0;G<L;G++)S.box(-38+U*12.6,9.1+G*2.62,-9+D*2.9,12,2.55,2.5,v[s()*7|0],0,.7)}let x=[],M=(U,D)=>{let L=new Ke(U.geometry(),to(),D.length);L.castShadow=!0,L.frustumCulled=!1,n.scene.add(L),x.push({m:L,list:D})},R=(U,D)=>Ee(lt.sd,U,D)<-9,T=[];for(let U=0;U<260&&T.length<46;U++){let[D,L,G]=[[222,10,34],[-690,650,60],[-505,585,40],[20,100,60],[545,250,40]][U%5],Z=D+(s()-.5)*G*2,rt=L+(s()-.5)*G*2;Ee(lt.sd,Z,rt)<-6&&Ee(lt.sd,Z,rt)>-40&&Ee(lt.rd,Z,rt)>7&&!T.some(E=>Math.hypot(E.x-Z,E.z-rt)<9)&&T.push({x:Z,z:rt,a:s()*6.28,v:0})}M(b,T.filter((U,D)=>D%2));let A=T.filter((U,D)=>!(D%2)),O=(U,D,L,G,Z,rt)=>({cx:U,cz:D,rx:L,rz:G,v:Z,ph:rt});M(_,[...A,O(-820,380,150,40,.012,0),O(80,820,260,60,.008,2),O(1080,-100,60,240,.01,1),O(-500,760,260,60,.009,4),O(-1500,320,250,60,.008,3),O(-620,-560,130,60,.011,2),O(300,-900,380,70,.007,1),O(-200,560,120,40,.013,5)]),M(w,[O(-180,480,170,55,-.02,.8),O(-1050,480,300,90,.012,3)]),M(S,[{x:352,z:530.5+8,a:0,v:0,fix:1},{x:1090,z:330,a:1.9,v:0},{x:-1250,z:-560,a:.4,v:0}]);let C=new Ht,F=new Rn,k=new Ye,J=new W(1,1,1),$=U=>{for(let{m:D,list:L}of x)L.forEach((G,Z)=>{let rt=G.x,E=G.z,X=G.a;if(G.rx){let q=G.ph+U*G.v;rt=G.cx+Math.cos(q)*G.rx,E=G.cz+Math.sin(q)*G.rz,X=Math.atan2(Math.cos(q)*G.rz*G.v,-Math.sin(q)*G.rx*G.v)}F.set(Math.sin(U*.9+Z*2)*.03,-X,Math.sin(U*.7+Z)*.018),C.compose(new W(rt,Math.sin(U*.8+Z*1.7)*.12,E),k.setFromEuler(F),J),D.setMatrixAt(Z,C)}),D.instanceMatrix.needsUpdate=!0};n.add($);{let U=new Ke(new mn(12.1,2.55,2.44).translate(0,1.3,0),Sn({roughness:.7},{col:"diffuseColor.rgb*=(.82+.3*texture2D(uNoise,vWP.xy/5.).r)*(.8+.25*step(.5,fract((vWP.x+vWP.z*.2)*2.2)));",emi:"totalEmissiveRadiance+=hpLamp(vWP,.5)*diffuseColor.rgb;"}),g.length),D=new he;g.forEach((L,G)=>{C.compose(new W(L[0],L[1],L[2]),k.setFromAxisAngle(new W(0,1,0),-L[3]),J),U.setMatrixAt(G,C),U.setColorAt(G,D.set(L[4]))}),U.castShadow=U.receiveShadow=!0,U.frustumCulled=!1,n.scene.add(U)}}function eo(i,q=0){let t=new xn,e="#ffffff",n="#070b0e",s="#0c0e10",r=i?1:0,o=(y,b)=>{for(let _=0;_<y.length-1;_++)if(b<=y[_+1][0]){let w=y[Math.max(0,_-1)],S=y[_],x=y[_+1],M=y[Math.min(y.length-1,_+2)],R=x[0]-S[0]||1,T=Kt((b-S[0])/R,0,1),A=_?(x[1]-w[1])/(x[0]-w[0])*R:x[1]-S[1],O=_<y.length-2?(M[1]-S[1])/(M[0]-S[0])*R:x[1]-S[1],C=T*T,F=C*T;return(2*F-3*C+1)*S[1]+(F-2*C+T)*A+(-2*F+3*C)*x[1]+(F-C)*O}return y[y.length-1][1]},l=r?-2.24:-2.18,a=r?2.26:2.2,c=r?[[-2.24,.86],[-2.05,.97],[-1.5,.98],[-.6,.9],[.6,.86],[1.3,.8],[1.9,.66],[2.26,.5]]:[[-2.18,.92],[-2,1.02],[-1.4,1.04],[0,.98],[.9,.96],[1.6,.88],[2.05,.74],[2.2,.6]],h=r?[[-2.24,.8],[-1.9,.95],[-1.3,1],[-.3,.93],[.6,.93],[1.35,.97],[1.9,.9],[2.26,.66]]:[[-2.18,.78],[-1.9,.88],[-1.2,.92],[0,.91],[1.2,.91],[1.8,.86],[2.2,.66]],f=r?[[-2.24,.36],[-1.95,.25],[1.9,.2],[2.26,.28]]:[[-2.18,.44],[-1.9,.28],[1.9,.26],[2.2,.36]],u=(y,b,_,w)=>{let S=[],x=[];for(let C=0;C<=y;C++)for(let F=0;F<=b;F++)S.push(..._(C/y,F/b));for(let C=0;C<y;C++)for(let F=0;F<b;F++){let k=C*(b+1)+F;x.push(k,k+b+1,k+1,k+1,k+b+1,k+b+2)}let M=new Me;M.setAttribute("position",new Yt(S,3)),M.setIndex(x),M.computeVertexNormals();let R=M.toNonIndexed(),T=w,A=R.attributes.position,O=R.attributes.normal;for(let C=0;C<A.count;C+=3)for(let F=0;F<3;F++){let k=T(A.getX(C+F),A.getY(C+F),A.getZ(C+F));t.p.push(A.getX(C+F),A.getY(C+F),A.getZ(C+F)),t.n.push(O.getX(C+F),O.getY(C+F),O.getZ(C+F)),t.c.push(...k),t.s.push(.24,.35,0)}},p=[-1.36,1.4],g=.36;u(q?q>1?8:16:56,q?q>1?6:12:28,(y,b)=>{let _=ue(l,a,y),w=o(c,_),S=o(h,_),x=o(f,_),M=b*Math.PI,R=Math.cos(M),T=Math.sin(M),A=.42,O=.3,C=-S*Math.sign(R)*Math.pow(Math.abs(R),A),F=x+(w-x)*Math.pow(T,O),k=(F-x)/(w-x);C*=1-.1*Math.pow(1-k,3)-.07*Math.pow(k,6)+.018*Math.exp(-Math.pow((k-.62)*7,2)),F+=.035*T*T;for(let J of p)Math.hypot(_-J,F-.36)<.47&&Math.abs(C)>.55&&(C-=Math.sign(C)*.05*0);return[_,F,C]},()=>[1,1,1]);for(let[y,b]of[[l,-1],[a,1]]){let _=o(c,y),w=o(h,y),S=o(f,y),x=q?q>1?6:12:28,M=[];for(let R=0;R<=x;R++){let T=R/x*Math.PI,A=Math.cos(T),O=Math.sin(T),C=-w*Math.sign(A)*Math.pow(Math.abs(A),.42),F=S+(_-S)*Math.pow(O,.3),k=(F-S)/(_-S);C*=1-.1*Math.pow(1-k,3)-.07*Math.pow(k,6)+.018*Math.exp(-Math.pow((k-.62)*7,2)),M.push([y,F+.035*O*O,C])}for(let R=0;R<x;R++)for(let T of[[y+b*.03,(_+S)/2,0],M[R],M[R+1]])t.p.push(...T),t.n.push(b,0,0),t.c.push(.013,.014,.016),t.s.push(.6,0,0)}let v=r?[[-1.72,.92],[-1.1,1.12],[-.45,1.24],[.05,1.23],[.5,1.06],[.98,.82]]:[[-1.72,1],[-1.25,1.3],[-.7,1.45],[0,1.46],[.5,1.28],[1.05,.94]],d=v[0][0],m=v[v.length-1][0];u(q?q>1?6:10:30,q?q>1?5:10:22,(y,b)=>{let _=ue(d,m,y),w=o(v,_),S=o(h,_)*(r?.86:.9)*Math.pow(Math.max(.02,1-Math.pow(Math.abs(y*2-1),7)),.25),x=o(c,_)-.06,M=b*Math.PI,R=Math.cos(M),T=Math.sin(M),A=Math.pow(T,.42);return[_,x+Math.max(0,w-x)*A,-S*Math.sign(R)*Math.pow(Math.abs(R),.55)*(1-.24*A)]},(y,b)=>{let _=o(v,y),w=o(c,y);return[(b-w)/Math.max(.05,_-w),9,0]});for(let y of p)for(let b of[-1,1]){let _=b*(o(h,y)-.145);if(q){t.geo(new yn(g,g,.27,q>1?6:12).rotateX(Math.PI/2),Bi(y,g,_),"#0b0b0c",.92),q<2&&t.geo(new yn(.24,.24,.02,8).rotateX(Math.PI/2),Bi(y,g,_+b*.137),"#8d9296",.4,.8);continue}t.geo(new yn(g,g,.27,28).rotateX(Math.PI/2),Bi(y,g,_),"#0b0b0c",.92),t.geo(new Ws(g-.035,.045,8,28),Bi(y,g,_+b*.125),"#0b0b0c",.92),t.geo(new yn(.245,.245,.02,24).rotateX(Math.PI/2),Bi(y,g,_+b*.137),"#1b1e21",.5,.6);for(let w=0;w<5;w++){let S=w/5*6.283;t.geo(new mn(.23,.052,.03),new Ht().makeTranslation(y,g,_+b*.152).multiply(new Ht().makeRotationZ(S)).multiply(Bi(.125,0,0)),"#c9ced2",.22,.95)}t.geo(new Ws(.238,.017,6,28),Bi(y,g,_+b*.148),"#c9ced2",.22,.95)}for(let y of[-1,1]){let b=a-.2,_=o(h,b);t.geo(new mn(.3,.055,.34),new Ht().makeTranslation(b,o(c,b)-.035,y*(_-.3)).multiply(new Ht().makeRotationZ(-.42)).multiply(new Ht().makeRotationY(y*.45)),"#fff4d6",.08,.1,6);let w=l-.03;t.geo(new mn(.05,.06,.44),Bi(w,r?.8:.84,y*(o(h,w)-.34)),"#ff1a10",.2,0,3.4);if(q)continue;let S=r?.52:.62;t.geo(new Wn(.09,10,8).scale(1,.72,1.25),Bi(S,o(c,S)+.1,y*(o(h,S)+.06)),e,.25,.3),t.beam([S,o(c,S)+.03,y*(o(h,S)-.1)],[S,o(c,S)+.09,y*(o(h,S)+.02)],.03,.03,s)}if(t.box(l-.04,.5,0,.03,.11,.46,"#d9d6c8",0,.5,0,.3),r){t.box(l-.035,.785,0,.03,.03,.9,"#ff1a10",0,.2,0,2.4),t.geo(new mn(.26,.028,1.62),Bi(l+.14,1.1,0),s,.3,.3);for(let y of[-.55,.55])t.box(l+.18,.93,y,.1,.17,.025,s),t.geo(new yn(.055,.055,.12,12).rotateZ(Math.PI/2),Bi(l+0,.37,y*.6),"#aeb4b8",.25,.95);t.box(a-.12,.17,0,.3,.03,1.55,s,0,.5)}return t.geometry()}var Bi=(i,t,e)=>new Ht().makeTranslation(i,t,e),Sl=()=>mh({side:ze,envMapIntensity:1.3},{clean:1,vPars:"attribute vec3 aPaint;varying vec3 vPt,vL;",vert:"vPt=aPaint;vL=position;",fPars:"varying vec3 vPt,vL;float pR,pM;",pre:`{pR=-1.;vec3 k=vec3(.012,.013,.015);float aw=fwidth(vL.x)+fwidth(vL.y)+.002;if(diffuseColor.g>5.){float r=diffuseColor.r;float roof=smoothstep(.86-aw*3.,.86+aw*3.,r)*smoothstep(-1.05-aw,-1.05+aw,vL.x)*(1.-smoothstep(.14-aw,.14+aw,vL.x));float pil=(1.-smoothstep(.03,.03+aw,abs(vL.x+.42)))*step(.40,abs(vL.z));vec3 g=vec3(.010,.015,.019);diffuseColor.rgb=mix(mix(g,k*1.6,pil),vPt,roof);pR=mix(mix(.04,.4,pil),.22,roof);pM=mix(.3,.35,roof);}
 else if(min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b))>.97){float d=min(length(vL.xy-vec2(-1.36,.36)),length(vL.xy-vec2(1.4,.36)));float bk=(1.-smoothstep(.425-aw,.425+aw,d))*step(.45,abs(vL.z));bk=max(bk,1.-smoothstep(.335-aw,.335+aw,vL.y));bk=max(bk,smoothstep(2.08-aw,2.08+aw,vL.x)*(1.-smoothstep(.49-aw,.49+aw,vL.y))*(1.-smoothstep(.52,.54,abs(vL.z))));bk=max(bk,(1.-smoothstep(-2.13-aw,-2.13+aw,vL.x))*(1.-smoothstep(.62-aw,.62+aw,vL.y)));bk=max(bk,1.-smoothstep(-2.262,-2.258,vL.x));float seam=(1.-smoothstep(.004,.006+aw,abs(vL.x-.46)))+(1.-smoothstep(.004,.006+aw,abs(vL.x+.52+vL.y*.12)));seam*=step(.5,abs(vL.z))*step(.36,vL.y);diffuseColor.rgb=mix(vPt*(1.-.6*clamp(seam,0.,1.)),k,bk);pR=mix(.22,.7,bk);pM=mix(.35,0.,bk);}}`,rough:"if(pR>=0.)roughnessFactor=pR;",metal:"if(pR>=0.)metalnessFactor=pM;"});var bl=["#c9ced3","#e9e9e4","#16181b","#5b6168","#8e1f1c","#1f3f73","#2c6e63","#d9a52b","#7b8794","#b4532a"],zf=new W(0,1,0),no=(i,t,e,n,s,r,o)=>{let l=new W(s,r,o).normalize(),a=new W().crossVectors(l,zf).normalize(),c=new W().crossVectors(a,l);return i.makeBasis(l,c,a).setPosition(t,e,n)},gh=()=>new ke({uniforms:$t,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:ji,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-8,vertexShader:In+`varying vec2 u;void main(){u=uv;vec4 w=vec4(position,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
w=modelMatrix*w;vWP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:In+"varying vec2 u;void main(){float a=exp(-pow(abs(abs(u.y-.5)-.09*u.x-.05)*(6.-3.4*u.x),2.)*2.2)*smoothstep(0.,.06,u.x)*pow(1.-u.x,1.6);gl_FragColor=vec4(vec3(1.,.90,.70)*a*.40*uNight,0.);}"});function xh(i=22,t=9){let e=new ti(i,t);return e.rotateX(-Math.PI/2),e.translate(i/2+2.1,.1,0),e}var hpLods=[],HpLod=class{
/* Draws many copies of one thing. geos: most detailed first. src: InstancedMesh that only holds the positions. */
constructor(srcs,geos,mat,far,paint){this.far=far,this.grp=new Je,this.src=srcs.filter(s=>s.m.count);let n=this.src.reduce((a,s)=>a+s.m.count,0);this.L=geos.map(g=>{let c=new $e(new Float32Array(n*3),3),m;paint&&g.setAttribute("aPaint",c),m=new Ke(g,mat,Math.max(1,n)),paint||(m.instanceColor=c),m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,m.count=0,this.grp.add(m);return{m,c,k:0}}),this.dir=new W,hpLods.push(this)}
upd(t,q){let e=t.position,d=t.getWorldDirection(this.dir),r=this.far(q),n=Math.cos(Math.min(1.5,Math.atan(Math.tan(t.fov*Math.PI/360)*Math.hypot(1,t.aspect))+.12));for(let l of this.L)l.k=0;for(let{m,c}of this.src){let a=m.instanceMatrix.array;for(let i=0;i<m.count;i++){let o=i*16,x=a[o+12]-e.x,y=a[o+13]-e.y,z=a[o+14]-e.z,s=Math.sqrt(x*x+y*y+z*z);if(s>r[2]||s>45&&x*d.x+y*d.y+z*d.z<n*s-25)continue;let l=this.L[s<r[0]?0:s<r[1]?1:2],k=l.k++,b=l.m.instanceMatrix.array;for(let j=0;j<16;j++)b[k*16+j]=a[o+j];let p=l.c.array;p[k*3]=c[i*3],p[k*3+1]=c[i*3+1],p[k*3+2]=c[i*3+2]}}for(let l of this.L){l.m.count=l.k,l.m.visible=l.k>0;for(let[a,w]of[[l.m.instanceMatrix,16],[l.c,3]])a.clearUpdateRanges(),a.addUpdateRange(0,l.k*w),a.needsUpdate=!0}}};
function kf(i,t,e,n=[]){let s=We(4711),r=i.filter(v=>v.cls<=4&&v.len>130),o=r.reduce((v,d)=>v+d.len*(d.cls==0?2.2:1),0),l=[];for(let v of r){let d=Math.max(2,Math.round(e*v.len*(v.cls==0?2.2:1)/o));v.v=[8,14,13,23,16][v.cls]*(.9+s()*.2);for(let m=0;m<d;m++)l.push({r:v,s:(m+s()*.5)/d*v.len,d:m%2?1:-1})}let a=eo(!1),c=new Float32Array(l.length*3),hs=[];l.forEach((v,d)=>c.set(ri(bl[s()*bl.length|0]),d*3)),a.setAttribute("aPaint",new $e(c,3));let h=new Ke(a,Sl(),l.length),f=new Ke(xh(),gh(),l.length);h.castShadow=!0,h.frustumCulled=f.frustumCulled=!1,f.renderOrder=6,t.add(f),hs.push({m:h,c});let u=new Ht;{let d=new Float32Array(n.length*3),m=new Ke(a,h.material,n.length);n.forEach((y,b)=>{d.set(ri(bl[s()*bl.length|0]),b*3),no(u,y[0],y[1]+.02,y[2],Math.cos(y[3]),0,Math.sin(y[3])),m.setMatrixAt(b,u)}),hs.push({m,c:d})}let lo=new HpLod(hs,[a,eo(!1,1),eo(!1,2)],h.material,q=>[22+18*q.lv,110+60*q.lv,[450,800,1500,2600][q.lv]],!0);t.add(lo.grp);let p=(v,d)=>{let m=v.line,y=Kt(d/v.len*(m.length-1),0,m.length-1.001),b=y|0,_=y-b,w=m[b],S=m[b+1];return[ue(w[0],S[0],_),ue(w[1],S[1],_),ue(w[2],S[2],_),ue(w[3],S[3],_),(S[1]-w[1])/3,ue(w[4],S[4],_)]};return{upd:(v,d,m)=>{l.forEach((y,b)=>{let _=1;if(m&&y.x){let x=m.x-y.x[0],M=m.z-y.x[1];x*x+M*M<260&&x*y.x[2]+M*y.x[3]>0&&Math.abs(x*y.x[3]-M*y.x[2])<2.4&&(_=0)}y.k=(y.k??1)+(_-(y.k??1))*Math.min(1,v*4),y.s+=y.d*y.r.v*y.k*v,y.s>y.r.len&&(y.s=y.r.len,y.d=-1),y.s<0&&(y.s=0,y.d=1);let w=p(y.r,y.s),S=y.r.w*(y.r.cls==3?.31:.24)*y.d;no(u,w[0]-w[5]*S,w[1]+.09+d*.0011,w[2]+w[3]*S,w[3]*y.d,w[4]*y.d,w[5]*y.d),y.x=[w[0]-w[5]*S,w[2]+w[3]*S,w[3]*y.d,w[5]*y.d,w[1]],h.setMatrixAt(b,u),f.setMatrixAt(b,u)}),h.instanceMatrix.needsUpdate=!0,f.visible=$t.uNight.value>.03,f.visible&&(f.instanceMatrix.needsUpdate=!0)},cars:l,n:l.length,g:[lo.grp,f]}}function wl(i,t,e){let n=r=>{let o=new xn,l=t,a=2.9;o.box(0,.55,0,l,.5,a*.86,"#2a2e31",0,.7);let c=14;for(let h=0;h<c;h++){let f=(h/c-.5)*l,u=((h+1)/c-.5)*l,p=b=>r?Math.max(.22,Math.min(1,Math.pow(Math.max(0,(l/2-b)/(l*.24)),.5))):1,g=p(f),v=p(u),d=b=>[[a/2*Math.sqrt(b),.95],[a/2*Math.sqrt(b),2*b+.2],[a/2*Math.sqrt(b)*.99,3*b+.1],[a/2*Math.sqrt(b)*.8,3.75*b],[0,3.98*b]],m=d(g),y=d(v);for(let b of[-1,1])for(let _=0;_<4;_++){let w=_==1&&(!r||u<l*.26)&&h%7!=3,S=[[f,m[_][1],m[_][0]*b],[u,y[_][1],y[_][0]*b],[u,y[_+1][1],y[_+1][0]*b],[f,m[_+1][1],m[_+1][0]*b]],x=w?"#ffdf9e":r&&_==2&&f>l*.2?"#0b1013":_==0?e[0]:e[1];o.quad(...S,x,w?.12:.32,w?0:.35,w?1.5:0)}}for(let h of[-l*.32,l*.32])o.box(h,-0,0,3,.6,a*.7,"#1b1d1f",0,.8);if(r)for(let h of[-1,1])o.box(l/2-.25,1.05,h*.62,.4,.25,.4,"#fff4d6",0,.1,0,8);return o.mesh()},s=[];for(let r=0;r<i;r++){let o=n(r==0||r==i-1);o.matrixAutoUpdate=!1,o.frustumCulled=!1,s.push(o)}return s}function Tl(i,t,e,n,s){let r=i.tr,o=r.length-1,l=(()=>{let p=0;for(let g=0;g<o;g++)p+=Math.hypot(r[g+1][0]-r[g][0],r[g+1][2]-r[g][2]);return p/o})(),a=o*l,c=a*.62,h=1,f=p=>{let g=p/l;s?g=(g%o+o)%o:g=Kt(g,0,o-.001);let v=g|0,d=g-v,m=r[v],y=r[v+1];return[ue(m[0],y[0],d),ue(m[1],y[1],d),ue(m[2],y[2],d)]},u={at:f,L:a,s:()=>c,pos:[0,0,0],dir:[1,0,0],upd(p,g=0){if(c+=n*h*p,s)c=(c+a)%a;else{let d=t.length*e/2+2;c>a-d&&(c=a-d,h=-1),c<d&&(c=d,h=1)}let v=(t.length-1)/2;t.forEach((d,m)=>{let y=c+(v-m)*e,b=f(y-e*.32),_=f(y+e*.32),w=m==t.length-1&&m?-1:1,S=_[0]-b[0],x=_[1]-b[1],M=_[2]-b[2],R=Math.hypot(S,M)||1;no(d.matrix,(b[0]+_[0])/2-M/R*g,(b[1]+_[1])/2+.3,(b[2]+_[2])/2+S/R*g,S*w,x*w,M*w),d.matrixWorldNeedsUpdate=!0,m==0&&(u.pos=[(b[0]+_[0])/2,(b[1]+_[1])/2,(b[2]+_[2])/2],u.dir=[S/R,x/R,M/R])})}};return u}function Vf(i,t,e,n){let s=new xn;s.cyl(0,0,0,.13,.08,7.4,"#3d454a",7,.5,.6),s.beam([0,7.3,0],[1.9,7.7,0],.1,.1,"#3d454a",.5,.6),s.box(1.8,7.55,0,.85,.14,.34,"#30373b",0,.5,.5),s.box(1.8,7.49,0,.66,.07,.26,"#ffd9a0",0,.2,0,7);let r=i.filter(d=>d[4]!=9),o=new Ke(s.geometry(),to(),r.length),l=new Ht,a=new Ye,c=new W(1,1,1),h=[],f=[],u=[];r.forEach((d,m)=>{let y=d[5]-d[0],b=d[6]-d[2],_=Math.atan2(b,y);l.compose(new W(d[0],d[1],d[2]),a.setFromAxisAngle(zf,-_),c),o.setMatrixAt(m,l),h.push(d[0]+Math.cos(_)*1.8,d[1]+7.4,d[2]+Math.sin(_)*1.8),f.push(1,.72,.4),u.push(d[4]==0?4.2:5)}),o.castShadow=!0,o.frustumCulled=!1,n.add(o);for(let d of i)d[4]==9&&(h.push(d[0],d[1]+.4,d[2]),f.push(1,.86,.62),u.push(2.4));for(let d of t.mast)h.push(d[0],d[1]+(d[3]>1?0:.6),d[2]),f.push(1,.1,.06),u.push(-7);for(let d of e.beams)h.push(...d),f.push(1,.92,.7),u.push(26);let p=new Me;p.setAttribute("position",new Yt(h,3)),p.setAttribute("aK",new Yt(f,3)),p.setAttribute("aZ",new Yt(u,1));let g={uPx:{value:900}},v=new Tr(p,new ke({uniforms:{...$t,...g},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:ji,vertexShader:"attribute vec3 aK;attribute float aZ;varying vec3 k;uniform float uNight,uTime,uPx;void main(){vec4 v=modelViewMatrix*vec4(position,1.);float r=abs(aZ);float b=aZ<0.?.25+.75*step(.5,fract(uTime*.5+position.x*.013)):1.;gl_Position=projectionMatrix*v;float s=r*uPx/-v.z;k=aK*uNight*b*min(1.,s/2.2);gl_PointSize=clamp(s,1.8,220.);}",fragmentShader:"varying vec3 k;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(0.,1.-d),2.6)+smoothstep(.22,.0,d)*.9;gl_FragColor=vec4(k*a*.7,0.);}"}));return v.frustumCulled=!1,v.renderOrder=8,n.add(v),{posts:o,glow:v,u:g,pts:h,spots:r.map((d,m)=>[h[m*3],h[m*3+2]])}}function Gf(i,t,e){let o=document.createElement("canvas");o.width=2e3,o.height=1200;let l=o.getContext("2d");l.fillStyle="#000",l.fillRect(0,0,2e3,1200),l.globalCompositeOperation="lighter";let a=(f,u,p,g,v=.6)=>{let d=(f+2050)/1.6,m=(u+980)/1.6,y=p/1.6,b=l.createRadialGradient(d,m,0,d,m,y);b.addColorStop(0,`rgba(${g},${v})`),b.addColorStop(.35,`rgba(${g},${v*.46})`),b.addColorStop(1,`rgba(${g},0)`),l.fillStyle=b,l.fillRect(d-y,m-y,y*2,y*2)};for(let[f,u]of i)a(f,u,17,"255,176,96");let c=["255,40,96","40,190,255","255,140,30","150,60,255","50,255,150"];for(let[f,u,p]of t.glow)a(f,u,10,c[p*5|0],.24);for(let[f,u,p,g]of e)a(f,u,p,g,.34);let h=new Er(o);h.flipY=!1,h.generateMipmaps=!0,h.minFilter=Cn,h.anisotropy=4,$t.uLit.value=h}function Hf(){let i=We(63),t=[],e=[],n=(l,a,c,h)=>{let f=9+i()*7|0;for(let u=0;u<f;u++){let p=i()*6.28,g=Math.sqrt(i());t.push(l+Math.cos(p)*g*h*1.5,a+i()*h*.34*(1-g),c+Math.sin(p)*g*h*.8),e.push(h*(.55+i()*.6)*(1.15-g*.5),i(),i()*.34*(1-g))}};for(let l=0;l<34;l++){let a=l/34*6.283+i()*.12,c=1.2+i()*.6;n(-450+Math.cos(a)*2250*c,300+i()*170,-30+Math.sin(a)*1500*c,150+i()*190)}for(let[l,a]of[[-1500,-900],[-330,-820],[480,-820],[1250,-250],[1180,420],[-2050,760]])n(l,330+i()*80,a,95+i()*70);let s=new $i,r=new ti(2,2);s.setIndex(r.index),s.setAttribute("position",r.attributes.position),s.setAttribute("aP",new $e(new Float32Array(t),3)),s.setAttribute("aQ",new $e(new Float32Array(e),3)),s.instanceCount=t.length/3;let o=new Se(s,new ke({uniforms:$t,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:pa,blendSrc:ma,blendDst:Fr,vertexShader:In+"attribute vec3 aP,aQ;varying vec2 q;varying vec3 k;varying float f;void main(){vec3 c=aP;c.x=mod(c.x+uTime*3.+4600.,8200.)-4600.;vec4 v=viewMatrix*vec4(c,1.);float d=-v.z;q=position.xy;k=vec3(aQ.y,aQ.z,0.);v.xy+=position.xy*aQ.x*vec2(1.15,.72);f=smoothstep(260.,1100.,d)*(1.-smoothstep(3300.,4100.,abs(c.x+500.)));vWP=c+vec3(0.,position.y*aQ.x*.6,0.);gl_Position=projectionMatrix*v;}",fragmentShader:In+"varying vec2 q;varying vec3 k;varying float f;void main(){float r=length(q);if(r>1.||f<.01)discard;vec2 u=q*.23+k.x*7.;float n=texture2D(uNoise,u+uTime*.0015).r*.65+texture2D(uNoise,u*2.7).r*.35;float a=smoothstep(1.,.12,r+(.5-n)*1.5);a*=a;vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);float lt=dot(normalize(rt*q.x+up*q.y+vec3(0.,.4,0.)),uKey)*.5+.5;lt=lt*.75+k.y*.8+(n-.5)*.5;vec3 c=mix(uHor*.55+uZen*.45,uHor*.6+uSunC*.215,clamp(lt,0.,1.));c=hpFog(c,vWP);a*=f*.52*(.35+uCloud);gl_FragColor=vec4(c*a,a);}"}));return o.frustumCulled=!1,o.renderOrder=20,o}function Wf(){let t=new $i;t.setAttribute("position",new Yt([-.017,0,0,.017,0,0,.017,1,0,-.017,0,0,.017,1,0,-.017,1,0],3));let e=new Float32Array(5200*3),n=We(5);for(let r=0;r<5200*3;r++)e[r]=n();t.setAttribute("aO",new $e(e,3)),t.instanceCount=5200;let s=new Se(t,new ke({uniforms:$t,transparent:!0,depthWrite:!1,side:ze,vertexShader:In+"attribute vec3 aO;varying float a;void main(){vec3 B=vec3(70.,42.,70.);vec3 p=aO*B;p.y-=uTime*(26.+aO.x*8.);p.x+=uTime*3.;p=mod(p-cameraPosition,B)-B*.5+cameraPosition;vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vWP=p+rt*position.x+vec3(.10,1.,0.)*position.y*1.1;a=(1.-position.y)*.5+.2;gl_Position=projectionMatrix*viewMatrix*vec4(vWP,1.);}",fragmentShader:In+"varying float a;void main(){gl_FragColor=vec4(uHor*1.25+.03,a*.62);}"}));return s.frustumCulled=!1,s.renderOrder=30,s.visible=!1,s}function Xf(i,t){let e=new yn(.6,15,1,20,1,!0).translate(0,-.5,0),n=(s,r,o,l,a,c)=>{let h=new Se(e,new ke({uniforms:$t,transparent:!0,depthWrite:!1,side:ze,premultipliedAlpha:!0,blending:ji,vertexShader:"varying float t;varying vec3 n,v;void main(){t=-position.y;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float uNight;varying float t;varying vec3 n,v;void main(){float e=pow(abs(dot(normalize(n),normalize(v))),1.6);gl_FragColor=vec4(vec3(1.,.93,.78)*e*pow(1.-t,1.7)*.36*uNight,0.);}"}));return h.position.set(s,r,o),h.scale.set(a,l,a),h.renderOrder=9,h.frustumCulled=!1,t.add(h),i.add(f=>{h.visible=$t.uNight.value>.05,c(h,f)}),h};i.beams.forEach((s,r)=>{for(let o of[0,Math.PI])n(s[0],s[1],s[2],300,1.15,(l,a)=>l.rotation.set(0,-a*.5-r-o,Math.PI/2+.02,"YXZ"))}),i.search.forEach((s,r)=>n(s[0],s[1],s[2],260,.8,(o,l)=>o.rotation.set(Math.PI+Math.sin(l*.5+r*2)*.45,0,Math.sin(l*.37+r)*.5)))}function qf(i,t){let e=new Me;e.setAttribute("position",new Yt([.5,0,0,-.4,0,.12,0,0,1.5,.5,0,0,0,0,-1.5,-.4,0,-.12],3)),e.setAttribute("normal",new Yt([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));let n=70,s=new Ke(e,new qi({color:14212316,side:ze}),n);s.material.onBeforeCompile=f=>{Object.assign(f.uniforms,$t),f.vertexShader=`uniform float uTime;
`+f.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;transformed.y+=abs(position.z)*sin(uTime*7.+float(gl_InstanceID)*1.7)*.42;")},s.frustumCulled=!1;let r=new Ht,o=new Ye,l=new Rn,a=new W(1,1,1),c=We(8),h=[...Array(n)].map((f,u)=>({c:[[-108,80],[120,70],[-770,560],[352,560],[-1826,-40]][u%5],r:18+c()*60,h:16+c()*34,p:c()*6.28,v:.16+c()*.14}));t.add(f=>{h.forEach((u,p)=>{let g=f*u.v+u.p;r.compose(new W(u.c[0]+Math.cos(g)*u.r,u.h+Math.sin(f*.4+p)*3,u.c[1]+Math.sin(g)*u.r*.8),o.setFromEuler(l.set(.25,-g-Math.PI/2,0,"YXZ")),a),s.setMatrixAt(p,r)}),s.instanceMatrix.needsUpdate=!0}),i.add(s)}function Yf(){let i=document.createElement("canvas");i.width=xt,i.height=ge;let t=i.getContext("2d"),e=t.createImageData(xt,ge),n=e.data,s=(l,a,c)=>[ue(l[0],a[0],c),ue(l[1],a[1],c),ue(l[2],a[2],c)];for(let l=0;l<ge;l++)for(let a=0;a<xt;a++){let c=l*xt+a,h=lt.h[c],f=Ie+a*kt,u=Le+l*kt,p;if(h<=0){let g=Kt(-h/24,0,1),v=Math.pow(g,.55);p=s([92,178,176],[17,62,88],v);let d=Math.min(1,Math.abs(-h*.42%1-.5)*7);h<-2&&(p=p.map(m=>m*(.965+.035*d)))}else{let g=lt.sandB[c]/255,v=lt.villB[c]/255,d=1-He(0,9,lt.cityD[c]);p=s([124,148,84],[72,98,58],lt.forest[c]*.9),p=s(p,[156,150,104],He(30,75,h)*.55),p=s(p,[150,143,134],He(.5,.9,lt.slope[c])*.8+He(70,110,h)*.35),p=s(p,[240,244,248],He(88,135,h+lt.snowB[c]*.12)*(1-g)),p=s(p,[214,176,112],g*.9),p=s(p,[178,184,96],v*.8),p=s(p,[186,181,168],d),p=s([232,214,172],p,He(.8,3,h));let m=lt.nx[c],y=lt.nz[c],b=Math.sqrt(Math.max(.02,1-m*m-y*y)),_=Kt((-m*.62-y*.55+b*.56)/.56,.25,1.5),w=d>.5?1:ue(.38,1.06,Kt(_,0,1.15));p=p.map(S=>S*w*(.82+.18*lt.ao[c]))}n[c*4]=p[0],n[c*4+1]=p[1],n[c*4+2]=p[2],n[c*4+3]=255}t.putImageData(e,0,0);let r=document.createElement("canvas");r.width=xt*2,r.height=ge*2;let o=r.getContext("2d");return o.imageSmoothingQuality="high",o.drawImage(i,0,0,r.width,r.height),r}function Zf(i,t,e,n){let s=i.getContext("2d"),r=i.width/(xt*kt);s.save(),s.setTransform(r,0,0,r,(-Ie+kt/2)*r,(-Le+kt/2)*r),s.lineCap=s.lineJoin="round",s.fillStyle="rgba(74,72,70,.62)";for(let a=0;a<ge;a++)for(let c=0;c<xt;c++)n[a*xt+c]&&lt.cityD[a*xt+c]<3&&s.fillRect(Ie+c*kt-kt/2,Le+a*kt-kt/2,kt,kt);let o=(a,c,h)=>{s.strokeStyle=h,s.lineWidth=c,s.beginPath(),a.forEach((f,u)=>u?s.lineTo(f[0],f[1]):s.moveTo(f[0],f[1])),s.stroke()},l=t.slice().sort((a,c)=>(a.cls==3)-(c.cls==3)||(c.cls==6)-(a.cls==6));for(let a of l)o(a.p,a.w+4,"rgba(26,34,38,.85)");for(let a of l)o(a.p,a.cls==6?3:a.w,a.cls==3?"#ff9a3c":a.cls==6?"#d9e27a":a.cls==2?"#d5efd0":"#fbf7ea");o(e,5,"#c23327"),s.setLineDash([3,7]),o(e,2.6,"#ffffff"),s.restore()}var Zt=i=>document.getElementById(i),jx="http://www.w3.org/2000/svg",Yn=(i,t,e)=>{let n=document.createElementNS(jx,i);for(let s in t)n.setAttribute(s,t[s]);return e&&e.appendChild(n),n},bn=i=>i.replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t]),Jf=i=>{let t=Math.round(i*60)%1440;return String(t/60|0).padStart(2,"0")+":"+String(t%60).padStart(2,"0")};function Kf(){let i,t,e,n=[],s=[],r=null,o=0,l=0,a={};a.load=(v,d)=>{Zt("bar").style.transform=`scaleX(${v})`,d&&(Zt("stage").textContent=d)},a.fail=()=>{Zt("stage").textContent="This browser has no WebGL, so the 3D world cannot start. Turn on hardware acceleration, or open the file in Chrome or Edge.",Zt("load").classList.add("failed")},a.ready=()=>{Zt("load").classList.add("gone"),setTimeout(()=>Zt("load").remove(),1200)},a.info=(v,d,m)=>{Zt("card").hidden=!1,Zt("card-t").textContent=v,Zt("card-d").innerHTML=d||"",Zt("card-a").hidden=!m};let c=()=>{Zt("card").hidden=!0,r=null};a.toast=(v,d)=>{let m=Zt("toast");m.innerHTML=`<b>${bn(v)}</b> ${bn(d)}`,m.classList.add("on"),clearTimeout(o),o=setTimeout(()=>m.classList.remove("on"),2800)},a.region=(v,d)=>{let m=Zt("region");m.innerHTML=`<b>${bn(v)}</b>${d?`<span>${bn(d)}</span>`:""}`,m.classList.add("on"),clearTimeout(l),l=setTimeout(()=>m.classList.remove("on"),3600),Zt("where").textContent=v},a.where=v=>{Zt("where").textContent!=v&&(Zt("where").textContent=v)},a.speed=(v,d,m,y)=>{Zt("kmh").textContent=Math.round(v),Zt("surf").textContent=d,Zt("disc").textContent=`${m} of ${y} found`,Zt("dial").style.strokeDashoffset=251*(1-Kt(v/270,0,1))},a.time=v=>{Zt("clock").textContent=Jf(v),Zt("t-range").value=v,Zt("t-out").textContent=Jf(v)},a.quality=(v,d)=>{document.querySelectorAll("[data-q]").forEach(m=>m.setAttribute("aria-pressed",m.dataset.q==v)),Zt("q-out").textContent=v=="auto"?`Auto (${d})`:""},a.found=v=>{n.forEach(d=>{d.poi!=null&&d.d.classList.toggle("found",v.has(d.poi))})},a.mode=v=>{document.querySelectorAll("[data-m]").forEach(d=>d.setAttribute("aria-pressed",d.dataset.m==v)),Zt("game").dataset.mode=v,Zt("speed").hidden=!(v=="free"||v=="auto"),Zt("hint").textContent={map:"Drag to move, right-drag to rotate, scroll to zoom. Click a road to set a route.",free:"WASD or arrows to drive, space for handbrake, M for the map.",auto:"Following your route. Press any drive key to take over.",train:"Riding the Harbor Grand Line. M for the map.",tour:"Cinematic tour. M for the map."}[v],Zt("where").textContent={map:"Whole world",train:"Harbor Grand Line",tour:"Cinematic tour"}[v]||Zt("where").textContent},a.route=v=>{s=v,e&&e.setAttribute("d",v.length?"M"+v.map(d=>d[0].toFixed(1)+" "+d[1].toFixed(1)).join("L"):"")};let h;a.atlas=(v,d,m)=>{t=d,["land","roads-edge"].forEach(R=>Zt(R).remove&&(Zt(R).style.display="none"));let y=Yn("image",{x:Ie-kt/2,y:Le-kt/2,width:xt*kt,height:Qr+kt,preserveAspectRatio:"none"});y.setAttribute("href",v.toDataURL("image/jpeg",.86)),m.insertBefore(y,m.firstChild);let b=Zt("new-roads");ih.forEach(([R,T,A])=>{Yn("title",{},Yn("path",{class:"new-"+R,d:es(A)},b)).textContent=T}),(lt.links||[]).forEach(R=>Yn("path",{class:"new-secondary",d:"M"+R.map(T=>T[0].toFixed(1)+" "+T[1].toFixed(1)).join("L")},b)),[...b.querySelectorAll("path")].forEach(R=>{b.insertBefore(Yn("path",{d:R.getAttribute("d"),class:"casing"}),b.firstChild)}),document.querySelectorAll("#labels .gap").forEach(R=>R.remove());let w=new Set;document.querySelectorAll("#labels text").forEach(R=>{let T=R.textContent;/LOOP$|Highland scenic|Skyline Summit|Tokyo style|New York style/.test(T)&&!/^EAST HILLS MOUNTAIN/.test(T)&&R.remove()});let S=Yn("g",{id:"cycling2"}),x=Yn("g",{id:"grand2"});Zt("labels").before(S,x),hl.forEach(([R,T])=>{Yn("path",{d:es(T),class:"trail"},S)});let M=es(Kr)+"Z";Yn("path",{d:M,class:"g0"},x),Yn("path",{d:M,class:"g1"},x),e=Yn("path",{id:"route2"}),Zt("labels").before(e),h=Yn("path",{d:"M22 0L-15 -15L-7 0L-15 15Z",class:"me2"},m)},a.flat=v=>{i.svg.classList.toggle("far",i.st.dist>1250),h.setAttribute("transform",`translate(${v.x} ${v.z}) rotate(${v.ang*180/Math.PI}) scale(${Math.max(.5,i.st.dist/1100)})`)};let f=Zt("radar"),u=f.getContext("2d");a.radar=(v,d,m,y)=>{if(!t)return;let b=f.width,_=b/2,w=d.mode=="free"||d.mode=="auto",S=d.mode=="train",x=w?v.x:S?y[0]:d.tx,M=w?v.z:S?y[2]:d.tz,R=w?v.ang+Math.PI/2:d.mode=="map"?d.yaw+Math.PI/2:0,T=w||S?430:Kt(d.dist*.9,500,2100),A=b/T,O=t.width/(xt*kt);u.setTransform(1,0,0,1,0,0),u.fillStyle="#113e58",u.fillRect(0,0,b,b),u.translate(_,_),u.rotate(-R),u.scale(A,A),u.translate(-x,-M),u.drawImage(t,Ie-kt/2,Le-kt/2,xt*kt,t.height/O),m.length>1&&(u.strokeStyle="#b76bff",u.lineWidth=5/A*1.6,u.lineJoin="round",u.beginPath(),m.forEach((C,F)=>F?u.lineTo(C[0],C[1]):u.moveTo(C[0],C[1])),u.stroke());for(let C of n)C.poi==null||C.hide||Math.abs(C.x-x)<T*.7&&Math.abs(C.z-M)<T*.7&&(u.fillStyle=C.col,u.beginPath(),u.arc(C.x,C.z,4.5/A*1.3,0,7),u.fill(),u.strokeStyle="#0b1d28",u.lineWidth=2/A,u.stroke());u.save(),u.translate(v.x,v.z),u.rotate(v.ang),u.scale(1/A*1.5,1/A*1.5),u.beginPath(),u.moveTo(10,0),u.lineTo(-7,-7),u.lineTo(-3,0),u.lineTo(-7,7),u.closePath(),u.fillStyle="#fff",u.fill(),u.strokeStyle="#e8452c",u.lineWidth=2.4,u.stroke(),u.restore(),Zt("north").style.transform=`rotate(${-R}rad)`};let p=new W,g=0;return a.tags=(v,d,m)=>{if(g++%2&&d.mode=="map"&&d.dist>900)return;let y=innerWidth,b=innerHeight,_=d.mode!="map",w=d.dist,S=[],x=y<820?96:70;for(let M of n){let R=!M.hide;if(R){p.set(M.x,M.y,M.z);let T=p.distanceTo(v.position);M.kind=="reg"?R=_?!1:w>650||!1:M.kind=="you"?R=!_&&w>300:M.kind=="poi"?R=_?T<520:w<3100:M.kind=="mis"?R=_?T<300:w<1250:R=_?T<420:w<1150,d.mode=="tour"&&(R=M.kind=="reg"&&T<900&&T>150),R&&(p.project(v),R=p.z<1&&Math.abs(p.x)<1.02&&Math.abs(p.y)<1.02)}if(R){let T=(p.x+1)/2*y,A=(1-p.y)/2*b,O=M.w||(M.w=M.d.offsetWidth||60),C=M.hh||(M.hh=M.d.offsetHeight||24),F=[T-O/2-3,A-C/2-2,T+O/2+3,A+C/2+2];M.kind!="you"&&(S.some(k=>F[0]<k[2]&&F[2]>k[0]&&F[1]<k[3]&&F[3]>k[1])||A<x&&T<360||A>b-215&&T<220)?R=!1:(S.push(F),M.d.style.transform=`translate(${T.toFixed(1)}px,${A.toFixed(1)}px) translate(-50%,-50%)`)}M.on!==R&&(M.on=R,M.d.classList.toggle("on",R),M.d.tabIndex=R?0:-1)}},a.bind=v=>{i=v;let d=v.st,m=v.goal,y=Zt("tags"),b={};document.querySelectorAll("main table").forEach(E=>{!E.querySelector("th")||E.querySelector("th").textContent!="Given by"||E.querySelectorAll("tbody tr").forEach(X=>{let q=[...X.cells].map(j=>j.textContent);b[q[1]]={pay:q[3],time:q[4],d:q[5]}})});let _=(E,X,q,j,tt,dt,yt,At)=>{let Wt=document.createElement(yt?"button":"span");Wt.className="tag "+dt,Wt.innerHTML=tt,yt&&(Wt.onclick=qt=>{qt.stopPropagation(),yt()}),y.appendChild(Wt);let Xt={kind:E,x:X,z:q,y:Math.max(0,v.surfY(X,q))+j,d:Wt,...At};return n.push(Xt),Xt},w=_("you",0,0,16,"<i></i>You","you"),S=(E,X,q,j)=>{r=[E,X];let tt=v.setRoute(E,X);a.info(q,`${j}${tt?`<p class="len">${(tt/1e3).toFixed(1)} km from you</p>`:'<p class="len">No connected road there. Pick a spot closer to a road.</p>'}`,tt>0)};v.REG.forEach(E=>{["Verdant Pass","Otter Lake","Pine Hollow"].includes(E[0])?_("sm",E[2],E[3],14,bn(E[0]),"sm",null,{lay:"labels"}):_("reg",E[2],E[3],E[0]=="Kingsway"?120:E[0]=="Akari"?150:E[0]=="Old Town"?110:E[0].startsWith("Snow")?210:E[0]=="East Hills"?170:60,`<b>${bn(E[0])}</b>${E[1]?`<span>${bn(E[1])}</span>`:""}`,"reg",()=>{v.fly(E[2],E[3],E[4]*2.4,.5)},{lay:"labels"})}),[["Harbor Gate Bridge",252,120],["Kabutar Setu",-42,100],["Harbor Skyway",60,56],["Causeway",-1240,-95],["Coastal Expressway",520,-190],["Eagle's Staircase",760,-200],["Skyline Summit",870,-500],["Glacier Ridge Road",-790,-368],["Highland Ridge Highway",-420,-400],["Ranger Valley Road",-240,-640],["Granite Peak Tunnel",857,-455],["Old Quarry Tunnel",-788,-355]].forEach(([E,X,q])=>_("sm",X,q,18,bn(E),"sm",null,{lay:"labels"})),$r.forEach((E,X)=>{let[q,j]=qn(E[0],E[1]);_("poi",q,j,15,`<em>${E[2]}</em>`,"poi",()=>{S(q,j,E[4],`<p>${bn(E[5])}</p>`)},{poi:X,col:E[3],lay:"poi"}).d.style.setProperty("--c",E[3]),n[n.length-1].d.setAttribute("aria-label",E[4]),n[n.length-1].d.title=E[4]}),ul.forEach(E=>{let[X,q]=qn(E[0],E[1]);_("st",X,q,26,bn(E[2]+" Station"),"stn",()=>{r=null,a.info(E[2]+" Station","<p>Stop on the Harbor Grand Line. Choose Train below to ride it.</p>")},{lay:"trains"})}),hl.forEach(([E,X])=>{let[q,j]=qn(...X[X.length>>1]);_("st",q,j,12,bn(E),"cyc",()=>S(q,j,E,"<p>Mountain cycling road.</p>"),{lay:"cycling"})}),v.svg.querySelectorAll("#missions>g").forEach(E=>{let[,X,q]=E.getAttribute("transform").match(/translate\(([-\d.]+)[ ,]([-\d.]+)/).map(Number),j=E.querySelector("title").textContent,tt=E.querySelector("circle").getAttribute("fill"),[dt,yt]=j.split(": "),At=yt.split(", "),Wt=_("mis",X,q,9,`<em>${E.querySelector("text").textContent}</em>`,"mis",()=>S(X,q,At.length>1?dt:At[0],(At.length>1?"":`<p class="who">${bn(dt)}</p>`)+At.map(Xt=>{let qt=b[Xt]||{};return`<div class="ms">${At.length>1?`<h3>${bn(Xt)}</h3>`:""}<p>${bn(qt.d||"")}</p><p class="pay">${bn(qt.pay||"")}${qt.time?`<span>${bn(qt.time)} limit</span>`:""}</p></div>`}).join("")),{lay:"missions",col:tt});Wt.d.style.setProperty("--c",tt),Wt.d.setAttribute("aria-label",j),Wt.d.title=j,E.style.cursor="pointer",E.onclick=()=>Wt.d.click()}),setInterval(()=>{w.x=v.P.x,w.z=v.P.z,w.y=v.P.y+Math.max(6,d.dist*.02),Zt("fps")},120),Zt("card-x").onclick=()=>{c(),v.clearRoute()};let x=()=>{if(v.route.length<2)return;c();let E=v.route;v.P.x=E[0][0],v.P.z=E[0][1],v.P.ang=Math.atan2(E[1][1]-E[0][1],E[1][0]-E[0][0]),v.P.v=0,v.setMode("auto")};Zt("card-go").onclick=x,Zt("card-warp").onclick=()=>{if(!r)return;let E=r;c(),v.clearRoute(),v.place(E[0],E[1]),v.setMode("free")},document.querySelectorAll("[data-m]").forEach(E=>E.onclick=()=>{E.blur();let X=E.dataset.m;if(!d.view3d&&X!="map"&&T(!0),X=="auto"){if(v.route.length<2){a.toast("No route yet","Click a road or a marker first.");return}x();return}if(X=="map"&&d.mode=="map"){v.whole();return}c(),v.setMode(X)});let M=E=>{let X=Zt("panel"),q=!X.hidden&&X.dataset.p==E;X.hidden=q,X.dataset.p=E,document.querySelectorAll("[data-s]").forEach(j=>j.hidden=j.dataset.s!=E),document.querySelectorAll("[data-p-open]").forEach(j=>j.setAttribute("aria-expanded",!q&&j.dataset.pOpen==E))};document.querySelectorAll("[data-p-open]").forEach(E=>E.onclick=()=>M(E.dataset.pOpen)),Zt("t-range").oninput=E=>{d.play=!1,Zt("t-play").setAttribute("aria-pressed",!1),v.setHour(+E.target.value),a.time(d.hour)},document.querySelectorAll("[data-h]").forEach(E=>E.onclick=()=>{v.setHour(+E.dataset.h),a.time(d.hour)}),Zt("t-play").onclick=E=>{d.play=!d.play,E.currentTarget.setAttribute("aria-pressed",d.play)},document.querySelectorAll("[data-w]").forEach(E=>E.onclick=()=>{v.setWx(E.dataset.w),document.querySelectorAll("[data-w]").forEach(X=>X.setAttribute("aria-pressed",X==E)),Zt("wx").textContent=E.textContent}),document.querySelectorAll("[data-q]").forEach(E=>E.onclick=()=>v.setQ(E.dataset.q));let R={missions:"missions",races:"races",turfs:"turfs",labels:"labels",newroads:"new-roads",trains:"grand2",cycling:"cycling2"};document.querySelectorAll("[data-l]").forEach(E=>{let X=()=>{let q=E.dataset.l,j=E.checked;v.setLayer(q,j),n.forEach(tt=>{tt.lay==q&&(tt.hide=!j)}),R[q]&&Zt(R[q])&&(Zt(R[q]).style.display=j?"":"none")};E.onchange=X,X()});let T=E=>{v.setView(E),Zt("v2").textContent=E?"Paper map":"3D world",y.style.display=E?"":"none",!E&&d.mode!="map"&&v.setMode("map"),Zt("game").classList.toggle("flat",!E)};Zt("v2").onclick=()=>T(!d.view3d),Zt("zi").onclick=()=>{m.dist*=.62,v.clampG()},Zt("zo").onclick=()=>{m.dist*=1.6,v.clampG()},Zt("rl").onclick=()=>{m.yaw-=Math.PI/4},Zt("tl").onclick=()=>{m.pitch=m.pitch>1.15?.32:m.pitch>.5?1.42:.72,v.clampG()};let A=E=>{Zt("game").classList.toggle("clean",E)};Zt("hide").onclick=()=>{A(!0),a.toast("Interface hidden","Press H or tap to bring it back.")},Zt("guide").onclick=()=>document.querySelector("main").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});let O=Zt("gl"),C=new Map,F,k,J,$,U=E=>{if(Zt("game").classList.contains("clean")){A(!1);return}C.set(E.pointerId,E),E.currentTarget.setPointerCapture(E.pointerId),F=[E.clientX,E.clientY],k=C.size>1,J=E.button==2||E.button==1||E.ctrlKey||E.shiftKey},D=E=>{if(d.view3d)return v.ray(E.clientX,E.clientY);let X=v.svg.getScreenCTM(),q=new DOMPoint(E.clientX,E.clientY).matrixTransform(X.inverse());return[q.x,q.y]},L=E=>{let X=C.get(E.pointerId);if(!X||(C.set(E.pointerId,E),Math.hypot(E.clientX-F[0],E.clientY-F[1])>6&&(k=!0),!k))return;let q=E.clientX-X.clientX,j=E.clientY-X.clientY;if(d.mode!="map"){d.mode!="tour"&&(v.cs.orb=(v.cs.orb||0)+q*.006);return}if(C.size==2){let tt=[...C.values()].find(Wt=>Wt!==E),dt=Wt=>Math.hypot(Wt.clientX-tt.clientX,Wt.clientY-tt.clientY),yt=Wt=>Math.atan2(Wt.clientY-tt.clientY,Wt.clientX-tt.clientX),At=yt(E)-yt(X);m.dist*=dt(X)/(dt(E)||1),m.yaw-=Math.atan2(Math.sin(At),Math.cos(At)),m.pitch+=j*.0025,v.clampG()}else if(J)m.yaw+=q*.0055,m.pitch+=j*.0045,v.clampG();else{let tt=d.dist*(d.view3d?.78:1.55)/(d.view3d?innerHeight:innerWidth),dt=Math.cos(d.view3d?d.yaw:-Math.PI/2),yt=Math.sin(d.view3d?d.yaw:-Math.PI/2),At=d.view3d?1/Math.max(.35,Math.sin(d.pitch)):1;m.tx+=(dt*j*At+yt*q)*tt,m.tz+=(yt*j*At-dt*q)*tt,d.tx=m.tx,d.tz=m.tz,v.clampG()}},G=E=>{if(!C.delete(E.pointerId)||k||d.mode!="map"||E.button>0)return;let X=D(E);X&&S(X[0],X[1],v.regionAt(X[0],X[1]),"<p>Waypoint on the nearest road.</p>")};for(let E of[O,v.svg])E.addEventListener("pointerdown",U),E.addEventListener("pointermove",L),E.addEventListener("pointerup",G),E.addEventListener("pointercancel",X=>C.delete(X.pointerId)),E.addEventListener("contextmenu",X=>X.preventDefault()),E.addEventListener("wheel",X=>{if(X.preventDefault(),d.mode!="map")return;let q=Math.exp(Kt(X.deltaY,-120,120)*.0021),j=D(X),tt=m.dist;m.dist*=q,v.clampG();let dt=m.dist/tt;j&&(m.tx=j[0]-(j[0]-m.tx)*dt,m.tz=j[1]-(j[1]-m.tz)*dt,v.clampG())},{passive:!1});let Z={w:"arrowup",a:"arrowleft",s:"arrowdown",d:"arrowright"},rt=(E,X)=>{if(E.target.matches&&E.target.matches("input"))return;let q=E.key.toLowerCase();if(q=Z[q]||q,!(E.ctrlKey||E.metaKey||E.altKey)){if(q.startsWith("arrow")||q==" "&&d.mode!="map"){if(q==" "&&E.target.tagName=="BUTTON"||document.querySelector("main").getBoundingClientRect().top<innerHeight*.6)return;E.preventDefault(),v.keys[q]=X,X&&(v.cs.orb=0),X&&d.mode=="auto"&&(v.clearRoute(),v.setMode("free"));return}!X||E.repeat||(q=="m"&&v.setMode("map"),q=="f"&&v.setMode("free"),q=="h"&&A(!Zt("game").classList.contains("clean")),q=="q"&&(m.yaw-=.4),q=="e"&&(m.yaw+=.4),q=="escape"&&(Zt("panel").hidden=!0,c()))}};addEventListener("keydown",E=>rt(E,!0)),addEventListener("keyup",E=>rt(E,!1)),addEventListener("blur",()=>{for(let E in v.keys)v.keys[E]=!1}),document.querySelectorAll("#pad button").forEach(E=>{let X=E.dataset.k;E.onpointerdown=q=>{E.setPointerCapture(q.pointerId),v.keys[X]=!0,d.mode=="auto"&&(v.clearRoute(),v.setMode("free"))},E.onpointerup=E.onpointercancel=()=>v.keys[X]=!1,E.oncontextmenu=q=>q.preventDefault()}),addEventListener("resize",()=>{n.forEach(E=>E.w=0),d.mode=="map"&&d.dist>1700&&v.whole()}),document.fonts&&document.fonts.ready.then(()=>n.forEach(E=>E.w=0)),a.mode("map"),a.time(d.hour)},a}var{F:is,G:wn,H:ss}=fh,io=i=>document.getElementById(i),vh={low:{lv:0,pr:.8,ms:0,sh:1024,frac:.38,nearR:70,farR:2600,ao:0,ray:0,mir:0,gr:0,bias:2,cl:0},medium:{lv:1,pr:1,ms:2,sh:2048,frac:.65,nearR:95,farR:4500,ao:0,ray:1,mir:0,gr:7e3,bias:1.35,cl:1},high:{lv:2,pr:1.25,ms:4,sh:3072,frac:1,nearR:170,farR:9e3,ao:1,ray:1,mir:.5,gr:18e3,bias:1,cl:1},ultra:{lv:3,pr:2,ms:4,sh:4096,frac:1,nearR:300,farR:9e3,ao:1,ray:1,mir:.75,gr:4e4,bias:.6,cl:1}},Al={clear:{cloud:.42,fog:4e-5,fogB:.01,wet:0,gloom:0},rain:{cloud:1.05,fog:2e-4,fogB:.004,wet:1,gloom:.8},mist:{cloud:.62,fog:36e-5,fogB:.019,wet:.15,gloom:.34}},_h=[["Amberveld","Savanna island",-1590,-110,270],["Snowcap Highlands","",-760,-250,260],["Pine Hollow","Mountain village",-1010,-95,130],["Verdant Pass","",-560,-60,190],["Otter Lake","",-572,14,50],["Northwood","Forest valley",35,-560,230],["Old Town","",-10,-120,230],["East Hills","",700,-260,330],["Kabutarpur","Village island",-42,290,140],["Kingsway","",320,384,170],["Akari","",729,392,175],["Lighthouse Isle","",-655,545,130],["Southport","Docks",325,660,230]];async function $f(){let i=io("map"),t=Kf(),e=performance.now();window.HPT=[];let n=async(N,z)=>{let V=performance.now();HPT.push(Math.round(V-e)+" before "+z),e=V,t.load(N,z),await new Promise(nt=>setTimeout(nt,20))},s;try{s=new ol({canvas:io("gl"),antialias:!1,powerPreference:"high-performance",stencil:!1})}catch{t.fail();return}s.toneMapping=Xn,s.shadowMap.enabled=!0,s.shadowMap.type=ps,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.info.autoReset=!1;let r=matchMedia("(pointer:coarse)").matches,o=new URLSearchParams(location.hash.slice(1)),l={};try{l=JSON.parse(localStorage.getItem("harborpoint")||"{}")}catch{}let a=o.get("q")||l.q||"auto",c=a=="auto",h=(()=>{try{let N=s.getContext(),z=N.getExtension("WEBGL_debug_renderer_info");return N.getParameter(z?z.UNMASKED_RENDERER_WEBGL:N.RENDERER)||""}catch{return""}})(),f=/swiftshader|llvmpipe|basic render|software/i.test(h)||r&&(navigator.deviceMemory||8)<=4?"low":r||/intel.*\b(u?hd|gma)\b/i.test(h)?"medium":"high",u=c?f:a,p={...vh[u]};await n(.04,"Reading the map");let g=mf(i);oh(i),await n(.12,"Raising the mountains"),ah(),await n(.28,"Weathering the rock"),lh(11e4),await n(.42,"Cutting the roads"),ch(g);let v=ts(es(Kr),6)[0].p.concat([qn(...Kr[0])]);dl(ni(v,8),7);let d=[[196,422],[888,422]],m=[[-158,56],[158,56]];dl(ni(d,8),7),hh(),await n(.52,"Painting the land"),_f(),yf();let y=new Ii,b=new pn(42,1,1,3e4),_={...Al.clear},w=new Je,S=new Je,x=new Je,M=new Je;y.add(w,S,x,M);let R=Sf(p);y.add(R.grp);let T=bf(s);y.add(T.dome,T.sun,T.sun.target);let A=wf();y.add(A.mesh);let O=new gl,C=Tf(s);await n(.6,"Paving and building bridges");let F=Cf(g);y.add(F.groups.old,F.groups.new,F.groups.cycle,F.struct);let k=_l(v,{closed:!0,w:6.2,h:9.5,win:16,min:9,rails:[-.75,.75]}),J=_l(d,{w:7.4,h:8.2,win:12,min:12.4,rails:[-2.5,-1,1,2.5],steel:"#4c6a63",col:"#5d7f77"}),$=_l(m,{w:12,h:10,win:10,min:11.5,col:"#d7d9d6",deck:"#2c3036",neon:"#35d0d8"});S.add(k.mesh),y.add(J.mesh,$.mesh),await n(.68,"Raising the city");let U={list:[],add(N){this.list.push(N)},scene:w,roads:g,beams:[],search:[],big:[]},D={mast:[],glow:[]},L=new yl,G=new xn,Z=Lf(L,G,D),rt=[],E=[],X=[];for(let N of Z)if(N.park){rt.push(N),G.box((N[0]+N[2])/2,3.6,(N[1]+N[3])/2,N[2]-N[0],.62,N[3]-N[1],"#50683a",0,.95);let z=(N[0]+N[2])/2,V=(N[1]+N[3])/2;G.box(z,3.7,V,N[2]-N[0],.56,3,"#b9a98a",0,.95),G.box(z,3.7,V,3,.56,N[3]-N[1],"#b9a98a",0,.95),G.cyl(z,3.9,V,4.4,4.4,.8,"#c9c0ac",28,.8),G.cyl(z,4.5,V,3.9,3.9,.25,"#2f7f86",28,.06),G.cyl(z,4.2,V,.5,.4,2.2,"#c9c0ac",12,.8)}else G.box((N[0]+N[2])/2,3.5,(N[1]+N[3])/2,N[2]-N[0],.7,N[3]-N[1],"#a29f97",0,.9);for(let N of["kingsway-island","akari-island"]){let z=ts(io(N).getAttribute("d"))[0].p;for(let V=0;V<z.length-1;V++){let nt=z[V],it=z[V+1];G.quad([nt[0],4.35,nt[1]],[it[0],4.35,it[1]],[it[0],-9,it[1]],[nt[0],-9,nt[1]],"#8f8b82",.9),G.beam([nt[0],4.4,nt[1]],[it[0],4.4,it[1]],.8,.5,"#bdb8ab",.9)}}await n(.76,"Opening the villages and docks"),Bf(L,G,D,U);for(let N of Z)if(!N.park)for(let z=N[1]+3.2;z<N[3]-2.4;z+=6)for(let V=N[0]+3;V<N[2]-2;V+=5.6){if(!L.free(V,z,3.4,5.4,0,1.4))continue;let nt=L.R();nt<.42?E.push([V,4.2,z,Math.PI/2*(L.R()<.5?1:-1)]):nt<.72?X.push([V,4.2,z,.5+L.R()*.35,L.R()*6,L.R()]):nt<.86&&(G.box(V,4.1,z,3.6,.42,4.6,"#4c6236",0,.95),X.push([V,4.4,z,.42+L.R()*.25,1,L.R()])),L.mark(V,z,3.4,5)}ul.forEach(([N,z,V])=>{let nt=qn(N,z),it=0,st=1e9;k.tr.forEach((_t,Ft)=>{let pt=Math.hypot(_t[0]-nt[0],_t[2]-nt[1]);pt<st&&(st=pt,it=Ft)});let ht=k.tr[it],St=Math.atan2(ht[4],ht[3]);for(let _t of[-1,1]){let Ft=ht[0]-ht[4]*5*_t,pt=ht[2]+ht[3]*5*_t;G.box(Ft,ht[1]+.1,pt,52,1,3.4,"#cfcabd",St,.85),G.box(Ft,ht[1]+4.6,pt,46,.25,4.4,_t>0?"#c23327":"#e9e4d6",St,.5);for(let Ut of[-20,-7,7,20])G.box(Ft+ht[3]*Ut,ht[1]+1,pt+ht[4]*Ut,.25,3.7,.25,"#5b6468",St,.5,.5);G.box(Ft,ht[1]+4.45,pt,44,.1,.4,"#ffe9bf",St,.2,0,4),ss(Ft,pt)<ht[1]-2&&G.box(Ft,ss(Ft,pt)-2,pt,3,ht[1]-ss(Ft,pt)+2,2.4,"#a39f95",St,.9)}});let q=L.build();w.add(q,G.mesh()),await n(.84,"Planting the forests");let j=Ff({treeStep:8.6,treeFill:.95});{let N=We(17);for(let z of rt)for(let V=0;V<34;V++){let nt=ue(z[0]+2,z[2]-2,N()),it=ue(z[1]+2,z[3]-2,N());Math.abs(nt-(z[0]+z[2])/2)>3&&Math.abs(it-(z[1]+z[3])/2)>3&&Math.hypot(nt-(z[0]+z[2])/2,it-(z[1]+z[3])/2)>7&&j[1].push([nt,4.2,it,.55+N()*.4,N()*6,N()])}for(let z of g)if(z.cls==0)for(let V=4;V<z.line.length-3;V+=5){let nt=z.line[V];if(!(nt[6]<16||nt[5]))for(let it of[-1,1]){let st=z.w/2+1.6,ht=nt[0]-nt[4]*st*it,St=nt[2]+nt[3]*st*it;N()<.62&&!is.occ[ln(ht,St)]&&Ee(is.rd,ht,St)>.4&&Ee(is.rl,ht,St)>1&&j[1].push([ht,4.1,St,.62+N()*.26,N()*6,N()])}}j[1].push(...X);for(let[z,V,nt]of U.big)j[1].push([z,V,nt,1.9,1,.2]);j.forEach(z=>{for(let V=z.length-1;V>0;V--){let nt=N()*(V+1)|0;[z[V],z[nt]]=[z[nt],z[V]]}})}let tt=new Ml(j,{...p,nearMax:3200});tt.set.forEach(N=>N.full=N.n),w.add(tt.g,Uf()),await n(.9,"Switching on the lights");let dt=kf(g,y,300,E),yt=Vf(F.lamps,D,U,y);Gf(yt.spots,D,[[320,353,40,"255,90,170"],[353,344,34,"80,170,255"],[690,395,46,"190,90,255"],[824,350,60,"255,120,70"],[-1590,50,80,"255,60,140"],[-1560,60,60,"60,190,255"],[2,280,42,"255,180,80"],[-42,386,46,"255,180,90"],[-960,-90,60,"255,190,110"],[-108,70,26,"255,190,110"],[352,540,60,"255,200,130"],...L.b.filter(N=>N[8]==9).map(N=>[N[0],N[2],22,"120,150,255"])]);let At=Tl(k,wl(5,17,["#b3322a","#ece8dd"]),18,34,!0),Wt=wl(5,17,["#b3322a","#ece8dd"]),Xt=Tl(k,Wt,18,34,!0),qt=wl(4,15,["#2f6f8f","#dfe3e4"]),pe=Tl(J,qt,16,17,!1);S.add(...Wt),y.add(...qt),Xf(U,y),qf(y,U);let Et=Hf(),Mt=Wf(),Ot=Of(4e4,150);y.add(Et,Mt,Ot.mesh);let ne=(N,z,V,nt,it)=>{let st=ni(N,5),ht=[],St=[];st.forEach((pt,Ut)=>{let se=st[Math.min(st.length-1,Ut+1)],te=st[Math.max(0,Ut-1)],Qt=Math.hypot(se[0]-te[0],se[1]-te[1])||1,Re=-(se[1]-te[1])/Qt*z/2,Pt=(se[0]-te[0])/Qt*z/2,Oe=Math.max(hn(pt[0],pt[1]),.4)+nt;if(ht.push(pt[0]+Re,Oe,pt[1]+Pt,pt[0]-Re,Oe,pt[1]-Pt),Ut){let bt=Ut*2;St.push(bt-2,bt-1,bt,bt-1,bt+1,bt)}});let _t=new Me;_t.setAttribute("position",new Yt(ht,3)),_t.setIndex(St);let Ft=new Se(_t,new qi({color:V,transparent:!0,opacity:.62,side:ze,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-9}));return Ft.renderOrder=4,Ft};i.querySelectorAll("#races path").forEach(N=>x.add(ne(ts(N.getAttribute("d"))[0].p,3.4,new he(.55,.16,1.5),1.4))),x.visible=!1,i.querySelectorAll("#turfs circle").forEach(N=>{let z=+N.getAttribute("cx"),V=+N.getAttribute("cy"),nt=new yn(32,32,7,64,1,!0).translate(0,3.5,0),it=new Se(nt,new ke({transparent:!0,depthWrite:!1,side:ze,vertexShader:"varying float y;void main(){y=position.y/7.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float y;void main(){gl_FragColor=vec4(vec3(1.7,.12,.10),pow(clamp(1.-y,0.,1.),2.2)*.6);}"}));it.position.set(z,ss(z,V)+.3,V),it.renderOrder=7,M.add(it)});let Ue=eo(!0),Ve=new he("#e2381f");Ue.setAttribute("aPaint",new $e(new Float32Array([Ve.r,Ve.g,Ve.b]),3));let je=new Ke(Ue,Sl(),1),De=new Ke(xh(34,12),gh(),1);je.castShadow=!0,je.frustumCulled=De.frustumCulled=!1,De.renderOrder=6,y.add(je,De);let K=new Se(new Me,new ke({uniforms:{...$t,uW:{value:1}},transparent:!0,depthWrite:!1,side:ze,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-12,vertexShader:"attribute vec3 aN;attribute float aS;uniform float uW;varying vec2 q;void main(){vec3 p=position+aN*uW;p.y+=.35+max(0.,distance(cameraPosition,p)-120.)*.0016;q=vec2(aS,length(aN)*sign(aN.x+aN.z*1.0001));vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;}",fragmentShader:"uniform float uTime,uW;varying vec2 q;void main(){float c=fract(q.x/(9.*uW)-uTime*.9);gl_FragColor=vec4(mix(vec3(.42,.12,1.25),vec3(1.15,.62,2.3),smoothstep(.35,.0,c)),.88);}"}));K.frustumCulled=!1,K.renderOrder=3,K.visible=!1,y.add(K),await n(.95,"Finishing the atlas");let un=Yf(),Ce=document.createElement("canvas");Ce.width=un.width,Ce.height=un.height,Ce.getContext("2d").drawImage(un,0,0),Zf(Ce,g,v,is.occ),t.atlas(un,Ce,i);let ut={mode:"map",hour:+(o.get("t")||16.4),wx:"clear",play:!1,view3d:!0,tx:-420,tz:-20,ty:8,dist:2350,yaw:-Math.PI/2,pitch:.62,paused:!1,t:0},Lt={...ut},jt={tx:ut.tx,tz:ut.tz,dist:ut.dist,yaw:ut.yaw,pitch:ut.pitch},Q={x:0,z:0,y:0,ang:0,v:0,lat:0,vy:0,pitch:0,roll:0,steer:0,air:!1},Vt=[],B=0,P=0,et=-1,mt=0,ft=0,Rt=0,wt=1,ot=!0,ct=()=>{T.set(ut.hour,_),ot=!0,et=et<0?0:Math.min(et,.25)};T.set(ut.hour,_),T.env(y),et=1e9;let Ct=()=>{p={...vh[u]},R.setBias(p.bias),T.sun.castShadow=!0,T.sun.shadow.mapSize.set(p.sh,p.sh),T.sun.shadow.map&&(T.sun.shadow.map.dispose(),T.sun.shadow.map=null),C.ao=!!p.ao,C.rays=!!p.ray,tt.q={...tt.q,...p},tt.set.forEach(N=>N.n=Math.round(N.full*p.frac)),tt.last.set(1e9,0,0),Et.visible=!!p.cl,Ot.mesh.geometry.instanceCount=p.gr,ft=0,ot=!0,t.quality(c?"auto":u,u)},Gt=()=>{let N=innerWidth,z=innerHeight,V=Math.min(devicePixelRatio||1,p.pr)*wt,nt=Math.max(2,Math.round(N*V)),it=Math.max(2,Math.round(z*V));nt==ft&&it==Rt||(ft=nt,Rt=it,s.setPixelRatio(1),s.setSize(nt,it,!1),C.size(nt,it,p.ms),b.aspect=N/z,yt.u.uPx.value=it)},H=(N,z,V)=>{let nt=1e9,it=-1;for(let st=0;st<wn.n;st++){if(!V&&g[wn.road[st]].cls==6)continue;let ht=(wn.x[st]-N)**2+(wn.z[st]-z)**2;ht<nt&&(nt=ht,it=st)}return[it,Math.sqrt(nt)]};function at(N,z){let V=new Float64Array(wn.n).fill(1e9),nt=new Int32Array(wn.n).fill(-1),it=[],st=(_t,Ft)=>{let pt=it.length;for(it.push([_t,Ft]);pt;){let Ut=pt-1>>1;if(it[Ut][0]<=it[pt][0])break;[it[Ut],it[pt]]=[it[pt],it[Ut]],pt=Ut}},ht=()=>{let _t=it[0],Ft=it.pop();if(it.length){it[0]=Ft;let pt=0;for(;;){let Ut=2*pt+1;if(Ut>=it.length||(Ut+1<it.length&&it[Ut+1][0]<it[Ut][0]&&Ut++,it[Ut][0]>=it[pt][0]))break;[it[Ut],it[pt]]=[it[pt],it[Ut]],pt=Ut}}return _t};for(V[N]=0,st(0,N);it.length;){let[_t,Ft]=ht();if(!(_t>V[Ft])){if(Ft==z)break;for(let[pt,Ut]of wn.adj[Ft]){let se=g[wn.road[pt]].cls,te=_t+Ut*(se==6?3:se==3?.85:1)+.01;te<V[pt]&&(V[pt]=te,nt[pt]=Ft,st(te,pt))}}}if(V[z]>=1e9)return null;let St=[z];for(;St[0]!=N;)St.unshift(nt[St[0]]);return St}function vt(N,z){let[V]=H(Q.x,Q.z),[nt]=H(N,z,!0),it=at(V,nt);if(!it||it.length<2)return It(),0;let st=it.map(ht=>[wn.x[ht],wn.z[ht]]);for(let ht=0;ht<2;ht++)st=st.map((St,_t)=>_t&&_t<st.length-1?[(st[_t-1][0]+St[0]*2+st[_t+1][0])/4,(st[_t-1][1]+St[1]*2+st[_t+1][1])/4]:St);return Vt=ni(st,4),B=(Vt.length-1)*4,P=0,Tt(),t.route(Vt),B}function Tt(){if(Vt.length<2){K.visible=!1;return}let N=[],z=[],V=[],nt=[];Vt.forEach((ht,St)=>{let _t=Vt[Math.min(Vt.length-1,St+1)],Ft=Vt[Math.max(0,St-1)],pt=Math.hypot(_t[0]-Ft[0],_t[1]-Ft[1])||1,Ut=-(_t[1]-Ft[1])/pt,se=(_t[0]-Ft[0])/pt,te=hn(ht[0],ht[1]);for(let Qt of[-1.3,1.3])N.push(ht[0],te,ht[1]),z.push(Ut*Qt,0,se*Qt),V.push(St*4);if(St){let Qt=St*2;nt.push(Qt-2,Qt-1,Qt,Qt-1,Qt+1,Qt)}}),K.geometry.dispose();let st=K.geometry=new Me;st.setAttribute("position",new Yt(N,3)),st.setAttribute("aN",new Yt(z,3)),st.setAttribute("aS",new Yt(V,1)),st.setIndex(nt),K.visible=!0}let It=()=>{Vt=[],B=0,K.visible=!1,t.route([])},Dt=(N,z)=>{let[V]=H(N,z);Q.x=wn.x[V],Q.z=wn.z[V];let nt=wn.adj[V][0][0];Q.ang=Math.atan2(wn.z[nt]-Q.z,wn.x[nt]-Q.x),Q.y=hn(Q.x,Q.z),Q.v=Q.lat=Q.vy=0};Dt(...qn(880,343));let ie=(N,z)=>{let V=new W(N/innerWidth*2-1,1-z/innerHeight*2,.5).unproject(b).sub(b.position).normalize(),nt=b.position,it=0,st=0;for(let ht=0;ht<260;ht++){let St=nt.x+V.x*it,_t=nt.y+V.y*it,Ft=nt.z+V.z*it,pt=Math.max(0,hn(St,Ft));if(_t<pt){let Ut=st,se=it;for(let te=0;te<12;te++){let Qt=(Ut+se)/2;nt.y+V.y*Qt<Math.max(0,hn(nt.x+V.x*Qt,nt.z+V.z*Qt))?se=Qt:Ut=Qt}return[nt.x+V.x*se,nt.z+V.z*se]}if(st=it,it+=Math.max(1.5,(_t-pt)*.35),it>9e3)break}return null},gt=()=>{jt.dist=Kt(jt.dist,45,4200),jt.pitch=Kt(jt.pitch,.12,1.5),jt.tx=Kt(jt.tx,-2100,1200),jt.tz=Kt(jt.tz,-1e3,950)},de=()=>{let N=innerWidth/innerHeight;Object.assign(jt,N<.8?{tx:-330,tz:-10,dist:Kt(1760/N,2300,4100),yaw:0,pitch:1.12}:{tx:-400,tz:-30,dist:Kt(2380*1.78/Math.min(N,1.95),1700,4200),yaw:-Math.PI/2,pitch:.66})},Jt=(N,z,V=420,nt=.55)=>{jt.tx=N,jt.tz=z,jt.dist=V,jt.pitch=nt,gt()},Nt=N=>{let z=ut.mode;if(ut.mode=N,t.mode(N),N=="map"&&z!="map"){let V=new W;b.getWorldDirection(V),ut.yaw=Math.atan2(V.z,V.x),ut.pitch=Kt(Math.asin(-V.y),.2,1.4),jt.yaw=ut.yaw,ut.tx=jt.tx=z=="train"?Xt.pos[0]:Q.x,ut.tz=jt.tz=z=="train"?Xt.pos[2]:Q.z,ut.dist=60,jt.dist=520,jt.pitch=.6,b.fov=60}(N=="free"||N=="auto")&&(zt.init=!1),N=="train"&&(zt.init=!1),N=="tour"&&(Ge.t=0),ot=!0},zt={x:0,y:0,z:0,lx:0,ly:0,lz:0,init:!1},Ge={t:0,k:[[-1650,60,130,-1500,-60,20],[-1400,-330,150,-1e3,-100,60],[-1010,40,95,-700,-190,120],[-420,120,120,-200,-120,40],[-60,170,46,30,-150,45],[200,-40,60,330,370,40],[470,560,64,700,390,40],[960,420,110,740,330,50],[900,-40,190,700,-330,120],[420,-690,170,60,-520,50],[-300,-560,190,-120,-160,30],[-480,520,130,-42,300,20]]},Nn=(N,z,V,nt,it)=>.5*(2*z+(V-N)*it+(2*N-5*z+4*V-nt)*it*it+(3*z-N-3*V+nt)*it*it*it),fn={},nr=(N,z)=>is.occ[ln(N,z)]&&ss(N,z)>0;function El(N){let z=Ee(is.rd,Q.x,Q.z)<.6,V=fn[" "],nt=z?72:24,it=fn.arrowup?1:0,st=fn.arrowdown?1:0,ht=Q.air?0:1;it&&(Q.v+=(z?19:11)*(1-Math.max(0,Q.v)/nt*.86)*N*ht),st&&(Q.v-=(Q.v>0?34:9)*N*ht),!it&&!st&&(Q.v-=Math.sign(Q.v)*Math.min(Math.abs(Q.v),(z?3.2:9)*N)),V&&(Q.v-=Math.sign(Q.v)*Math.min(Math.abs(Q.v),11*N)),Q.v=Kt(Q.v,-12,nt),!z&&Q.v>nt&&(Q.v-=20*N);let St=(fn.arrowright?1:0)-(fn.arrowleft?1:0);Q.steer+=(St-Q.steer)*Math.min(1,N*7);let _t=Math.abs(Q.v),Ft=Q.steer*Math.min(1,_t/7)*(1.95-.95*Math.min(1,_t/60))*Math.sign(Q.v||1)*(V?1.35:1)*ht;Q.ang+=Ft*N,Q.lat+=-Ft*Q.v*N*(V?.95:.34),Q.lat-=Q.lat*Math.min(1,N*(V?1.5:z?6.5:3.4));let pt=Math.cos(Q.ang),Ut=Math.sin(Q.ang),se=Q.x+(pt*Q.v-Ut*Q.lat)*N,te=Q.z+(Ut*Q.v+pt*Q.lat)*N,Qt=[se+pt*2.3*Math.sign(Q.v||1),te+Ut*2.3*Math.sign(Q.v||1)],Re=hn(se,te),Pt=null;for(let bt of dt.cars)if(bt.x&&Math.abs(bt.x[0]-se)<4&&Math.abs(bt.x[1]-te)<4&&Math.abs(bt.x[4]-Q.y)<2.5){let me=se-bt.x[0],fe=te-bt.x[1],Ne=me*bt.x[2]+fe*bt.x[3],ve=me*bt.x[3]-fe*bt.x[2];Math.abs(Ne)<4.1&&Math.abs(ve)<1.85&&(Pt=[me,fe])}if(Pt){let bt=Math.hypot(...Pt)||1;Q.x+=Pt[0]/bt*.12,Q.z+=Pt[1]/bt*.12,Q.v*=-.18,Q.lat*=.4}else nr(...Qt)||Re-Q.y>2.2?(Q.v*=-.25,Q.lat=0):Re<-.35&&Q.y<1.2?(Q.v*=-.2,Q.lat=0,t.toast("Water ahead","Stay on the bridges and causeways.")):(Q.x=se,Q.z=te);let Oe=Math.max(-.3,hn(Q.x,Q.z));if(Q.vy-=17*N,Q.y+=Q.vy*N,Q.y<=Oe){let bt=(Oe-(Q.py??Oe))/Math.max(N,.004);Q.vy=Kt(bt,-6,9),Q.y=Oe,Q.air=!1}else Q.air=Q.y>Oe+.25;Q.py=Oe}let so=()=>{let N=Math.cos(Q.ang),z=Math.sin(Q.ang),V=hn(Q.x+N*1.4,Q.z+z*1.4),nt=hn(Q.x-N*1.4,Q.z-z*1.4),it=hn(Q.x+z*.8,Q.z-N*.8),st=hn(Q.x-z*.8,Q.z+N*.8);Q.air||(Q.pitch+=((V-nt)/2.8-Q.pitch)*.25,Q.roll+=((st-it)/1.6-Q.roll)*.25)},zi=new Ht,oi=new Ht,ir=N=>{so(),no(zi,Q.x,Q.y+.07,Q.z,Math.cos(Q.ang),Q.pitch,Math.sin(Q.ang)),oi.makeRotationX(Kt(Q.roll,-.5,.5)*1+Q.steer*Math.min(1,Math.abs(Q.v)/30)*.045),zi.multiply(oi);let z=ut.mode=="map"?Math.max(1,ut.dist/260):1;zi.scale(new W(z,z,z)),je.setMatrixAt(0,zi),je.instanceMatrix.needsUpdate=!0,De.setMatrixAt(0,zi),De.instanceMatrix.needsUpdate=!0,De.visible=ut.mode!="map"&&$t.uNight.value>.03},ai=new Set(l.found||[]),_s="",sr=0,rr=()=>{try{localStorage.setItem("harborpoint",JSON.stringify({q:c?"auto":u,found:[...ai]}))}catch{}},ys=(N,z)=>{let V=1e9,nt="Open water";for(let it of _h){let st=Math.hypot(it[2]-N,it[3]-z)/it[4];st<V&&(V=st,nt=it[0])}return V<1.25?nt:"Harbor waters"};function li(N){let z=ut.t+=N;$t.uTime.value=z,ut.play&&(ut.hour=(ut.hour+N*.12)%24,ct(),t.time(ut.hour));let V=Al[ut.wx],nt=!1;for(let bt in V){let me=V[bt]-_[bt];Math.abs(me)>Math.abs(V[bt])*.004+1e-7&&(_[bt]+=me*Math.min(1,N*1.6),nt=!0)}nt&&ct(),Mt.visible=_.wet>.4&&_.cloud>.8,et<1e8&&(et-=N,et<=0&&(T.env(y),et=1e9));for(let bt of U.list)bt(z);Xt.upd(N),pe.upd(N,1.75);let it=Math.max(0,b.position.y-120);if(dt.upd(N,it,ut.mode=="free"||ut.mode=="auto"?Q:null),ut.mode=="free"&&El(N),ut.mode=="auto"&&Vt.length>1){let bt=Math.min(Vt.length-1,P/4),me=bt|0,fe=Vt[me],Ne=Vt[Math.min(Vt.length-1,me+1)],ve=Vt[Math.min(Vt.length-1,me+7)],be=Vt[Math.min(Vt.length-1,me+13)],le=Math.atan2(Ne[1]-fe[1],Ne[0]-fe[0]),Te=Math.atan2(be[1]-ve[1],be[0]-ve[0]),en=Math.abs(Math.atan2(Math.sin(Te-le),Math.cos(Te-le))),we=Math.min(Kt(58-en*48,13,58),Math.max(5,(B-P)*.55));Q.v+=(we-Q.v)*Math.min(1,N*(we<Q.v?2.6:.75)),P+=Q.v*N;let Be=bt-me,dn=ue(fe[0],Ne[0],Be),Vi=ue(fe[1],Ne[1],Be),ar=2.1,lr=Math.atan2(ve[1]-Vi,ve[0]-dn),Ss=Math.atan2(Math.sin(lr-Q.ang),Math.cos(lr-Q.ang));Q.ang+=Ss*Math.min(1,N*5),Q.steer+=(Kt(Ss*2,-1,1)-Q.steer)*Math.min(1,N*5),Q.x=dn-Math.sin(le)*ar,Q.z=Vi+Math.cos(le)*ar,Q.y=hn(Q.x,Q.z),P>=B-3&&(Q.v=0,It(),t.toast("You have arrived",_s),Nt("free"))}if(ir(),ut.mode=="free"||ut.mode=="auto"){let bt=ys(Q.x,Q.z);bt!=_s&&(_s=bt,t.region(bt,_h.find(me=>me[0]==bt)?.[1]||"")),t.speed(Math.abs(Q.v)*3.6,Ee(is.rd,Q.x,Q.z)<.6?"On road":"Off road",ai.size,$r.length),$r.forEach((me,fe)=>{let[Ne,ve]=qn(me[0],me[1]);!ai.has(fe)&&Math.hypot(Ne-Q.x,ve-Q.z)<60&&(ai.add(fe),rr(),t.toast("Discovered",me[4]),t.found(ai))})}let st=b,ht=ut.mode,St=1,_t,Ft,pt,Ut=0,se;if(ht=="map"){if(fn.arrowup||fn.arrowdown||fn.arrowleft||fn.arrowright){let le=jt.dist*.75*N,Te=Math.cos(ut.yaw),en=Math.sin(ut.yaw),we=(fn.arrowup?1:0)-(fn.arrowdown?1:0),Be=(fn.arrowright?1:0)-(fn.arrowleft?1:0);jt.tx+=(Te*we-en*Be)*le,jt.tz+=(en*we+Te*Be)*le,gt()}let bt=1-Math.exp(-N*7),me=1-Math.exp(-N*5);ut.tx+=(jt.tx-ut.tx)*bt,ut.tz+=(jt.tz-ut.tz)*bt,ut.dist*=Math.pow(jt.dist/ut.dist,me),ut.yaw+=(jt.yaw-ut.yaw)*bt,ut.pitch+=(jt.pitch-ut.pitch)*bt;let fe=Math.max(0,hn(ut.tx,ut.tz));ut.ty+=(fe-ut.ty)*bt;let Ne=Math.cos(ut.pitch),ve=Math.sin(ut.pitch);st.position.set(ut.tx-Math.cos(ut.yaw)*Ne*ut.dist,ut.ty+ve*ut.dist,ut.tz-Math.sin(ut.yaw)*Ne*ut.dist);let be=Math.max(0,ss(st.position.x,st.position.z))+7;st.position.y<be&&(st.position.y=be),st.up.set(Math.cos(ut.yaw)*ve,Ne,Math.sin(ut.yaw)*ve),st.lookAt(ut.tx,ut.ty,ut.tz),se=42,St=Kt(ut.dist*.03,1,40),_t=Kt(ut.dist*.82,130,1750),Ft=ut.tx+Math.cos(ut.yaw)*ut.dist*.12,pt=ut.tz+Math.sin(ut.yaw)*ut.dist*.12,Ut=ut.ty}else if(ht=="tour"){Ge.t+=N/7.5;let bt=Ge.k,me=bt.length,fe=Math.floor(Ge.t)%me,Ne=Ge.t%1,ve=Te=>bt[(fe+Te+me)%me],be=[0,1,2,3,4,5].map(Te=>Nn(ve(-1)[Te],ve(0)[Te],ve(1)[Te],ve(2)[Te],Ne)),le=Math.max(be[1]*0+be[2],Math.max(0,ss(be[0],be[1]))+32);st.up.set(0,1,0),zt.y=zt.init?zt.y+(le-zt.y)*Math.min(1,N*1.6):le,zt.init=!0,st.position.set(be[0],zt.y,be[1]),st.lookAt(be[3],be[5],be[4]),se=54,St=1.5,_t=620,Ft=ue(be[0],be[3],.55),pt=ue(be[1],be[4],.55)}else{let bt=ht=="train",me,fe,Ne,ve,be;bt?([me,fe,Ne]=Xt.pos,ve=Math.atan2(Xt.dir[2],Xt.dir[0]),be=34):(me=Q.x,fe=Q.y,Ne=Q.z,ve=Q.ang-Q.lat*.018,be=Math.abs(Q.v));let le=bt?30:7.4+be*.028,Te=bt?11.5:2.55,en=zt.orb||0,we=me-Math.cos(ve+en)*le,Be=Ne-Math.sin(ve+en)*le,dn=fe+Te;dn=Math.max(dn,hn(we,Be)+1.1);let Vi=zt.init?1-Math.exp(-N*(bt?3:9)):1;zt.x+=(we-zt.x)*Vi,zt.z+=(Be-zt.z)*Vi,zt.y+=(dn-zt.y)*(zt.init?1-Math.exp(-N*6):1);let ar=zt.x-me,lr=zt.z-Ne,Ss=Math.hypot(ar,lr)||1,Pl=le*1.16;Ss>Pl&&(zt.x=me+ar/Ss*Pl,zt.z=Ne+lr/Ss*Pl),zt.y=Math.max(zt.y,hn(zt.x,zt.z)+.9),zt.init=!0,st.up.set(0,1,0),st.position.set(zt.x,zt.y,zt.z),st.lookAt(me+Math.cos(ve)*(bt?26:5),fe+(bt?4.5:1.25),Ne+Math.sin(ve)*(bt?26:5)),se=(bt?56:58)+be*.2,St=.35,_t=bt?330:210,Ft=me+Math.cos(ve)*_t*.55,pt=Ne+Math.sin(ve)*_t*.55,Ut=fe}b.aspect<1&&(se*=1.18),st.fov+=(se-st.fov)*(1-Math.exp(-N*4)),st.fov||(st.fov=se),st.near=St,st.far=3e4,st.updateProjectionMatrix(),st.updateMatrixWorld(),$t.uMap.value=ht=="map"?He(700,1900,ut.dist)*.9:0;let te=$t.uKey.value,Qt=_t*2/p.sh,Re=T.sun,Pt=Re.shadow.camera,Oe=Math.abs(_t-(Pt.R||0))>_t*.02||Math.hypot(Ft-(Pt.X||0),pt-(Pt.Z||0))>_t*.02;if(Oe){Pt.R=_t,Pt.X=Ft,Pt.Z=pt,Pt.left=Pt.bottom=-_t,Pt.right=Pt.top=_t,Pt.near=1,Pt.far=_t*4+900,Pt.updateProjectionMatrix();let bt=new W().crossVectors(Rl,te).normalize(),me=new W().crossVectors(te,bt),fe=new W(Ft,Ut,pt),Ne=Math.round(fe.dot(bt)/Qt)*Qt,ve=Math.round(fe.dot(me)/Qt)*Qt,be=fe.dot(te);fe.set(0,0,0).addScaledVector(bt,Ne).addScaledVector(me,ve).addScaledVector(te,be),Re.target.position.copy(fe),Re.position.copy(fe).addScaledVector(te,_t*2+450),Re.target.updateMatrixWorld(),Re.updateMatrixWorld(),Re.shadow.normalBias=Kt(Qt*1.3,.04,1.4),Re.shadow.bias=-25e-5,Re.shadow.radius=2}mt-=N,(Oe||ot||mt<=0||ht!="map"&&_t<340)&&(s.shadowMap.needsUpdate=!0,mt=ht=="map"?.12:0,ot=!1),R.upd(st.position),tt.update(st),hpLods.forEach(q=>q.upd(st,p)),Ot.u.uG.value.copy(ht=="map"?new W(ut.tx,0,ut.tz):st.position.clone().add(st.getWorldDirection(new W).multiplyScalar(52))),Ot.mesh.visible=p.gr>0&&(ht!="map"||ut.dist<150),K.material.uniforms.uW.value=ht=="map"?Math.max(1.1,ut.dist/190):1,yt.posts.visible=st.position.y<700}let Rl=new W(0,1,0),ki=new W;function rs(){Gt();let N=p.mir&&b.position.y<620;A.u.uRefOn.value=N?1:0,s.info.reset(),N&&O.render(s,y,b,[Math.round(ft*p.mir*.8),Math.round(Rt*p.mir*.8)],[A.mesh,T.dome,Et,Mt,Ot.mesh,K,x,M,De,...dt.g],A.u),s.setRenderTarget(C.main),s.setClearColor(0,1),s.clear(),s.render(y,b),ki.copy(b.position).addScaledVector($t.uSun.value,1e3).project(b);let z=new W;b.getWorldDirection(z);let V=z.dot($t.uSun.value),nt=V>0?He(0,.45,V)*(1-He(1.2,1.9,Math.max(Math.abs(ki.x),Math.abs(ki.y))))*(1-$t.uNight.value)*(1-_.gloom)*.6:0;C.render(b,{ex:T.exposure*(1+.2*$t.uMap.value),t:ut.t,aoR:ut.mode=="map"?Kt(ut.dist*.012,2.5,14):1.5,ray:nt,sun:new ee(ki.x*.5+.5,ki.y*.5+.5)}),t.tags(b,ut,Q)}let Cl=()=>{let N=ut.dist*1.55*Math.max(1,.9),z=innerWidth/innerHeight;i.setAttribute("viewBox",[ut.tx-N/2,ut.tz-N/z/2,N,N/z].join(" ")),t.flat(Q)},Ms=0,ci=[],or=!0;new IntersectionObserver(N=>{or=N[0].isIntersecting}).observe(io("game"));function I(N){requestAnimationFrame(I);let z=Math.min(.05,(N-Ms)/1e3),V=N-Ms;if(Ms=N,!(ut.paused||!or||document.hidden)&&(li(z),ut.view3d?rs():Cl(),t.radar(Q,ut,Vt,Xt.pos),ut.mode=="map"&&(N/400|0)!=((N-V)/400|0)&&t.where(ut.dist>1500?"Whole world":ys(ut.tx,ut.tz)),V<3e3&&ut.view3d&&(ci.push(V),ci.length>=50||ci.length>=5&&ci.reduce((nt,it)=>nt+it)>4e3))){ci.sort((it,st)=>it-st);let nt=ci[ci.length>>1];if(ci=[],nt>25&&nt<80&&wt>.7)wt=Math.max(.7,wt-.12);else if(nt>30&&c&&u!="low"){let it=["ultra","high","medium","low"];u=it[it.indexOf(u)+1],wt=1,Ct()}else nt<13&&wt<1&&(wt=Math.min(1,wt+.06))}}let Y={st:ut,goal:jt,P:Q,U:$t,Q:vh,REG:_h,cam:b,G:wn,F:is,H:ss,surfY:hn,svg:i,keys:fn,cs:zt,scene:y,renderer:s,trees:tt,L:R,S:T,wx:_,WX:Al,layers:{scenery:w,trains:S,races:x,turfs:M,newroads:F.groups.new,cycling:F.groups.cycle},setMode:Nt,setRoute:vt,clearRoute:It,fly:Jt,whole:de,clampG:gt,ray:ie,place:Dt,step:(N=0)=>{li(N),rs(),t.radar(Q,ut,Vt,Xt.pos)},update:li,draw:rs,size:Gt,get lvl(){return u},get route(){return Vt},get found(){return ai},setHour:N=>{ut.hour=N,ct()},setWx:N=>{ut.wx=N},snapWx(){Object.assign(_,Al[ut.wx]),ct(),T.env(y),et=1e9},setQ:N=>{c=N=="auto",u=c?f:N,wt=1,Ct(),rr()},setView:N=>{ut.view3d=N,i.style.display=N?"none":"block",io("gl").style.visibility=N?"":"hidden",ft=0},setLayer(N,z){this.layers[N]&&(this.layers[N].visible=z),ot=!0},snap(){Object.assign(ut,{tx:jt.tx,tz:jt.tz,dist:jt.dist,yaw:jt.yaw,pitch:jt.pitch}),ut.ty=Math.max(0,hn(jt.tx,jt.tz))},regionAt:ys};window.HP=Y,Ct(),de(),Y.snap(),t.bind(Y),t.found(ai),o.get("hold")&&(ut.paused=!0),await n(.99,"Rolling out"),li(0),rs(),t.load(1),t.ready(),requestAnimationFrame(N=>{Ms=N,I(N)})}$f().catch(i=>{console.error(i);let t=document.getElementById("stage");t&&(t.textContent="The world could not start: "+i.message)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
