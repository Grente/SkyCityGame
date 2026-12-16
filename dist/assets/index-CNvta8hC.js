(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const du="180",q0=0,ju=1,$0=2,yf=1,Mf=2,Bi=3,Ms=0,Sn=1,Me=2,Gi=0,Dr=1,li=2,Zu=3,Ku=4,Y0=5,ks=100,j0=101,Z0=102,K0=103,J0=104,Q0=200,td=201,ed=202,nd=203,pl=204,ml=205,id=206,sd=207,rd=208,od=209,ad=210,cd=211,ld=212,ud=213,hd=214,gl=0,vl=1,_l=2,Br=3,xl=4,yl=5,Ml=6,Sl=7,pu=0,fd=1,dd=2,ys=0,pd=1,md=2,gd=3,vd=4,_d=5,xd=6,yd=7,Sf=300,kr=301,Hr=302,bl=303,El=304,vc=306,Vr=1e3,Gs=1001,wl=1002,Hn=1003,Md=1004,oa=1005,oi=1006,wc=1007,ms=1008,ui=1009,bf=1010,Ef=1011,Do=1012,mu=1013,Zs=1014,Si=1015,Qs=1016,gu=1017,vu=1018,Io=1020,wf=35902,Tf=35899,Af=1021,Cf=1022,ai=1023,Uo=1026,No=1027,_u=1028,xu=1029,Rf=1030,yu=1031,Mu=1033,Ka=33776,Ja=33777,Qa=33778,tc=33779,Tl=35840,Al=35841,Cl=35842,Rl=35843,Pl=36196,Ll=37492,Dl=37496,Il=37808,Ul=37809,Nl=37810,Fl=37811,zl=37812,Ol=37813,Bl=37814,kl=37815,Hl=37816,Vl=37817,Gl=37818,Wl=37819,Xl=37820,ql=37821,$l=36492,Yl=36494,jl=36495,Zl=36283,Kl=36284,Jl=36285,Ql=36286,Sd=3200,Pf=3201,Su=0,bd=1,fs="",An="srgb",Gr="srgb-linear",rc="linear",_e="srgb",nr=7680,Ju=519,Ed=512,wd=513,Td=514,Lf=515,Ad=516,Cd=517,Rd=518,Pd=519,tu=35044,Fo=35048,Qu="300 es",bi=2e3,oc=2001;class Yr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let th=1234567;const So=Math.PI/180,zo=180/Math.PI;function Wi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function bu(i,t){return(i%t+t)%t}function Ld(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Dd(i,t,e){return i!==t?(e-i)/(t-i):0}function bo(i,t,e){return(1-e)*i+e*t}function Id(i,t,e,n){return bo(i,t,1-Math.exp(-e*n))}function Ud(i,t=1){return t-Math.abs(bu(i,t*2)-t)}function Nd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function zd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Od(i,t){return i+Math.random()*(t-i)}function Bd(i){return i*(.5-Math.random())}function kd(i){i!==void 0&&(th=i);let t=th+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hd(i){return i*So}function Vd(i){return i*zo}function Gd(i){return(i&i-1)===0&&i!==0}function Wd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qd(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ri(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const De={DEG2RAD:So,RAD2DEG:zo,generateUUID:Wi,clamp:Kt,euclideanModulo:bu,mapLinear:Ld,inverseLerp:Dd,lerp:bo,damp:Id,pingpong:Ud,smoothstep:Nd,smootherstep:Fd,randInt:zd,randFloat:Od,randFloatSpread:Bd,seededRandom:kd,degToRad:Hd,radToDeg:Vd,isPowerOfTwo:Gd,ceilPowerOfTwo:Wd,floorPowerOfTwo:Xd,setQuaternionFromProperEuler:qd,normalize:ge,denormalize:ri};class _t{constructor(t=0,e=0){_t.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(h!==v||c!==f||l!==d||u!==p){let g=1-a;const m=c*f+l*d+u*p+h*v,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const b=Math.sqrt(y),S=Math.atan2(b,m*_);g=Math.sin(g*S)/b,a=Math.sin(a*S)/b}const x=a*_;if(c=c*g+f*x,l=l*g+d*x,u=u*g+p*x,h=h*g+v*x,g===1-a){const b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+u*h+c*d-l*f,t[e+1]=c*p+u*f+l*h-a*d,t[e+2]=l*p+u*d+a*f-c*h,t[e+3]=u*p-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tc.copy(this).projectOnVector(t),this.sub(Tc)}reflect(t){return this.sub(Tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tc=new U,eh=new tr;class Jt{constructor(t,e,n,s,r,o,a,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],_=s[1],y=s[4],x=s[7],b=s[2],S=s[5],A=s[8];return r[0]=o*v+a*_+c*b,r[3]=o*g+a*y+c*S,r[6]=o*m+a*x+c*A,r[1]=l*v+u*_+h*b,r[4]=l*g+u*y+h*S,r[7]=l*m+u*x+h*A,r[2]=f*v+d*_+p*b,r[5]=f*g+d*y+p*S,r[8]=f*m+d*x+p*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,p=e*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=h*v,t[1]=(s*l-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ac.makeScale(t,e)),this}rotate(t){return this.premultiply(Ac.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ac=new Jt;function Df(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $d(){const i=Oo("canvas");return i.style.display="block",i}const nh={};function Bo(i){i in nh||(nh[i]=!0,console.warn(i))}function Yd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const ih=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jd(){const i={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?rc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Bo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Bo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gr]:{primaries:t,whitePoint:n,transfer:rc,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),i}const fe=jd();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ir;class Zd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ir===void 0&&(ir=Oo("canvas")),ir.width=t.width,ir.height=t.height;const s=ir.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ir}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Oo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xi(e[n]/255)*255):e[n]=Xi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kd=0;class Eu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Wi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cc(s[o].image)):r.push(Cc(s[o]))}else r=Cc(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jd=0;const Rc=new U;class $e extends Yr{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=Gs,s=Gs,r=oi,o=ms,a=ai,c=ui,l=$e.DEFAULT_ANISOTROPY,u=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Wi(),this.name="",this.source=new Eu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rc).x}get height(){return this.source.getSize(Rc).y}get depth(){return this.source.getSize(Rc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vr:t.x=t.x-Math.floor(t.x);break;case Gs:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vr:t.y=t.y-Math.floor(t.y);break;case Gs:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Sf;$e.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,n=0,s=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,x=(d+1)/2,b=(m+1)/2,S=(u+f)/4,A=(h+v)/4,C=(p+g)/4;return y>x&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=A/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=C/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=A/r,s=C/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qd extends Yr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new $e(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Eu(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends Qd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class If extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class tp extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ci{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(io),ca.subVectors(this.max,io),sr.subVectors(t.a,io),rr.subVectors(t.b,io),or.subVectors(t.c,io),Qi.subVectors(rr,sr),ts.subVectors(or,rr),As.subVectors(sr,or);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-As.z,As.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,As.z,0,-As.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-As.y,As.x,0];return!Pc(e,sr,rr,or,ca)||(e=[1,0,0,0,1,0,0,0,1],!Pc(e,sr,rr,or,ca))?!1:(la.crossVectors(Qi,ts),e=[la.x,la.y,la.z],Pc(e,sr,rr,or,ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Di=[new U,new U,new U,new U,new U,new U,new U,new U],ni=new U,aa=new Ci,sr=new U,rr=new U,or=new U,Qi=new U,ts=new U,As=new U,io=new U,ca=new U,la=new U,Cs=new U;function Pc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Cs.fromArray(i,r);const a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),c=t.dot(Cs),l=e.dot(Cs),u=n.dot(Cs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const ep=new Ci,so=new U,Lc=new U;class ei{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ep.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;so.subVectors(t,this.center);const e=so.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(so,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(so.copy(t.center).add(Lc)),this.expandByPoint(so.copy(t.center).sub(Lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Ii=new U,Dc=new U,ua=new U,es=new U,Ic=new U,ha=new U,Uc=new U;class wu{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Dc.copy(t).add(e).multiplyScalar(.5),ua.copy(e).sub(t).normalize(),es.copy(this.origin).sub(Dc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ua),a=es.dot(this.direction),c=-es.dot(ua),l=es.lengthSq(),u=Math.abs(1-o*o);let h,f,d,p;if(u>0)if(h=o*c-a,f=o*a-c,p=r*u,h>=0)if(f>=-p)if(f<=p){const v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Dc).addScaledVector(ua,f),d}intersectSphere(t,e){Ii.subVectors(t.center,this.origin);const n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){Ic.subVectors(e,t),ha.subVectors(n,t),Uc.crossVectors(Ic,ha);let o=this.direction.dot(Uc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,t);const c=a*this.direction.dot(ha.crossVectors(es,ha));if(c<0)return null;const l=a*this.direction.dot(Ic.cross(es));if(l<0||c+l>o)return null;const u=-a*es.dot(Uc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,s,r,o,a,c,l,u,h,f,d,p,v,g){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,d,p,v,g)}set(t,e,n,s,r,o,a,c,l,u,h,f,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),o=1/ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,d=o*h,p=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+p*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,p=l*u,v=l*h;e[0]=f+v*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-p,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,p=l*u,v=l*h;e[0]=f-v*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*u,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,d=o*h,p=a*u,v=a*h;e[0]=c*u,e[4]=p*l-d,e[8]=f*l+v,e[1]=c*h,e[5]=v*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,p=a*c,v=a*l;e[0]=c*u,e[4]=v-f*h,e[8]=p*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+p,e[10]=f-v*h}else if(t.order==="XZY"){const f=o*c,d=o*l,p=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+v,e[5]=o*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(np,t,ip)}lookAt(t,e,n){const s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ns.crossVectors(n,Un),ns.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ns.crossVectors(n,Un)),ns.normalize(),fa.crossVectors(Un,ns),s[0]=ns.x,s[4]=fa.x,s[8]=Un.x,s[1]=ns.y,s[5]=fa.y,s[9]=Un.y,s[2]=ns.z,s[6]=fa.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],y=n[7],x=n[11],b=n[15],S=s[0],A=s[4],C=s[8],E=s[12],w=s[1],T=s[5],M=s[9],R=s[13],L=s[2],I=s[6],O=s[10],V=s[14],k=s[3],Y=s[7],B=s[11],G=s[15];return r[0]=o*S+a*w+c*L+l*k,r[4]=o*A+a*T+c*I+l*Y,r[8]=o*C+a*M+c*O+l*B,r[12]=o*E+a*R+c*V+l*G,r[1]=u*S+h*w+f*L+d*k,r[5]=u*A+h*T+f*I+d*Y,r[9]=u*C+h*M+f*O+d*B,r[13]=u*E+h*R+f*V+d*G,r[2]=p*S+v*w+g*L+m*k,r[6]=p*A+v*T+g*I+m*Y,r[10]=p*C+v*M+g*O+m*B,r[14]=p*E+v*R+g*V+m*G,r[3]=_*S+y*w+x*L+b*k,r[7]=_*A+y*T+x*I+b*Y,r[11]=_*C+y*M+x*O+b*B,r[15]=_*E+y*R+x*V+b*G,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+v*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+g*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+m*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],_=h*g*l-v*f*l+v*c*d-a*g*d-h*c*m+a*f*m,y=p*f*l-u*g*l-p*c*d+o*g*d+u*c*m-o*f*m,x=u*v*l-p*h*l+p*a*d-o*v*d-u*a*m+o*h*m,b=p*h*c-u*v*c-p*a*f+o*v*f+u*a*g-o*h*g,S=e*_+n*y+s*x+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/S;return t[0]=_*A,t[1]=(v*f*r-h*g*r-v*s*d+n*g*d+h*s*m-n*f*m)*A,t[2]=(a*g*r-v*c*r+v*s*l-n*g*l-a*s*m+n*c*m)*A,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*A,t[4]=y*A,t[5]=(u*g*r-p*f*r+p*s*d-e*g*d-u*s*m+e*f*m)*A,t[6]=(p*c*r-o*g*r-p*s*l+e*g*l+o*s*m-e*c*m)*A,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*A,t[8]=x*A,t[9]=(p*h*r-u*v*r-p*n*d+e*v*d+u*n*m-e*h*m)*A,t[10]=(o*v*r-p*a*r+p*n*l-e*v*l-o*n*m+e*a*m)*A,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*d-e*a*d)*A,t[12]=b*A,t[13]=(u*v*s-p*h*s+p*n*f-e*v*f-u*n*g+e*h*g)*A,t[14]=(p*a*s-o*v*s-p*n*c+e*v*c+o*n*g-e*a*g)*A,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,p=r*h,v=o*u,g=o*h,m=a*h,_=c*l,y=c*u,x=c*h,b=n.x,S=n.y,A=n.z;return s[0]=(1-(v+m))*b,s[1]=(d+x)*b,s[2]=(p-y)*b,s[3]=0,s[4]=(d-x)*S,s[5]=(1-(f+m))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(p+y)*A,s[9]=(g-_)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ar.set(s[0],s[1],s[2]).length();const o=ar.set(s[4],s[5],s[6]).length(),a=ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ii.copy(this);const l=1/r,u=1/o,h=1/a;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,e.setFromRotationMatrix(ii),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=bi,c=!1){const l=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let p,v;if(c)p=r/(o-r),v=o*r/(o-r);else if(a===bi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===oc)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=bi,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,v;if(c)p=1/(o-r),v=o/(o-r);else if(a===bi)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===oc)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ar=new U,ii=new ce,np=new U(0,0,0),ip=new U(1,1,1),ns=new U,fa=new U,Un=new U,rh=new ce,oh=new tr;class fi{constructor(t=0,e=0,n=0,s=fi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return oh.setFromEuler(this),this.setFromQuaternion(oh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fi.DEFAULT_ORDER="XYZ";class Uf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let sp=0;const ah=new U,cr=new tr,Ui=new ce,da=new U,ro=new U,rp=new U,op=new tr,ch=new U(1,0,0),lh=new U(0,1,0),uh=new U(0,0,1),hh={type:"added"},ap={type:"removed"},lr={type:"childadded",child:null},Nc={type:"childremoved",child:null};class le extends Yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=le.DEFAULT_UP.clone();const t=new U,e=new fi,n=new tr,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Jt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(ch,t)}rotateY(t){return this.rotateOnAxis(lh,t)}rotateZ(t){return this.rotateOnAxis(uh,t)}translateOnAxis(t,e){return ah.copy(t).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ch,t)}translateY(t){return this.translateOnAxis(lh,t)}translateZ(t){return this.translateOnAxis(uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?da.copy(t):da.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(ro,da,this.up):Ui.lookAt(da,ro,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(Ui),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hh),lr.child=t,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ap),Nc.child=t,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hh),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}le.DEFAULT_UP=new U(0,1,0);le.DEFAULT_MATRIX_AUTO_UPDATE=!0;le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const si=new U,Ni=new U,Fc=new U,Fi=new U,ur=new U,hr=new U,fh=new U,zc=new U,Oc=new U,Bc=new U,kc=new me,Hc=new me,Vc=new me;class Bn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),si.subVectors(t,e),s.cross(si);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){si.subVectors(s,e),Ni.subVectors(n,e),Fc.subVectors(t,e);const o=si.dot(si),a=si.dot(Ni),c=si.dot(Fc),l=Ni.dot(Ni),u=Ni.dot(Fc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,p=(o*u-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(o,Fi.y),c.addScaledVector(a,Fi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return kc.setScalar(0),Hc.setScalar(0),Vc.setScalar(0),kc.fromBufferAttribute(t,e),Hc.fromBufferAttribute(t,n),Vc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(kc,r.x),o.addScaledVector(Hc,r.y),o.addScaledVector(Vc,r.z),o}static isFrontFacing(t,e,n,s){return si.subVectors(n,e),Ni.subVectors(t,e),si.cross(Ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),si.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Bn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ur.subVectors(s,n),hr.subVectors(r,n),zc.subVectors(t,n);const c=ur.dot(zc),l=hr.dot(zc);if(c<=0&&l<=0)return e.copy(n);Oc.subVectors(t,s);const u=ur.dot(Oc),h=hr.dot(Oc);if(u>=0&&h<=u)return e.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(ur,o);Bc.subVectors(t,r);const d=ur.dot(Bc),p=hr.dot(Bc);if(p>=0&&d<=p)return e.copy(r);const v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(hr,a);const g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return fh.subVectors(r,s),a=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector(fh,a);const m=1/(g+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(ur,o).addScaledVector(hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},pa={h:0,s:0,l:0};function Gc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=bu(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Gc(o,r,t+1/3),this.g=Gc(o,r,t),this.b=Gc(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=An){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){const n=Nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return fe.workingToColorSpace(an.copy(this),t),Math.round(Kt(an.r*255,0,255))*65536+Math.round(Kt(an.g*255,0,255))*256+Math.round(Kt(an.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(an.copy(this),e);const n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=An){fe.workingToColorSpace(an.copy(this),t);const e=an.r,n=an.g,s=an.b;return t!==An?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(pa);const n=bo(is.h,pa.h,e),s=bo(is.s,pa.s,e),r=bo(is.l,pa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new ut;ut.NAMES=Nf;let cp=0;class Zi extends Yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=Dr,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pl,this.blendDst=ml,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Dr&&(n.blending=this.blending),this.side!==Ms&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pl&&(n.blendSrc=this.blendSrc),this.blendDst!==ml&&(n.blendDst=this.blendDst),this.blendEquation!==ks&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ju&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class We extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new U,ma=new _t;let lp=0;class Je{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tu,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tu&&(t.usage=this.usage),t}}class Ff extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class zf extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Rt extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}}let up=0;const Wn=new ce,Wc=new le,fr=new U,Nn=new Ci,oo=new Ci,Ze=new U;class re extends Yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Df(t)?zf:Ff)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return Wc.lookAt(t),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];oo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(Nn.min,oo.min),Nn.expandByPoint(Ze),Ze.addVectors(Nn.max,oo.max),Nn.expandByPoint(Ze)):(Nn.expandByPoint(oo.min),Nn.expandByPoint(oo.max))}Nn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ze.fromBufferAttribute(a,l),c&&(fr.fromBufferAttribute(t,l),Ze.add(fr)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new U,c[C]=new U;const l=new U,u=new U,h=new U,f=new _t,d=new _t,p=new _t,v=new U,g=new U;function m(C,E,w){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,w),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,w),u.sub(l),h.sub(l),d.sub(f),p.sub(f);const T=1/(d.x*p.y-p.x*d.y);isFinite(T)&&(v.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(T),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(T),a[C].add(v),a[E].add(v),a[w].add(v),c[C].add(g),c[E].add(g),c[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,E=_.length;C<E;++C){const w=_[C],T=w.start,M=w.count;for(let R=T,L=T+M;R<L;R+=3)m(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const y=new U,x=new U,b=new U,S=new U;function A(C){b.fromBufferAttribute(s,C),S.copy(b);const E=a[C];y.copy(E),y.sub(b.multiplyScalar(b.dot(E))).normalize(),x.crossVectors(S,E);const T=x.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,T)}for(let C=0,E=_.length;C<E;++C){const w=_[C],T=w.start,M=w.count;for(let R=T,L=T+M;R<L;R+=3)A(t.getX(R+0)),A(t.getX(R+1)),A(t.getX(R+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,u=new U,h=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,p=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let m=0;m<u;m++)f[p++]=l[d++]}return new Je(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new re,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dh=new ce,Rs=new wu,ga=new ei,ph=new U,va=new U,_a=new U,xa=new U,Xc=new U,ya=new U,mh=new U,Ma=new U;class Qt extends le{constructor(t=new re,e=new We){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ya.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(Xc.fromBufferAttribute(h,t),o?ya.addScaledVector(Xc,u):ya.addScaledVector(Xc.sub(e),u))}e.add(ya)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),Rs.copy(t.ray).recast(t.near),!(ga.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(ga,ph)===null||Rs.origin.distanceToSquared(ph)>(t.far-t.near)**2))&&(dh.copy(r).invert(),Rs.copy(t.ray).applyMatrix4(dh),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=_,b=y;x<b;x+=3){const S=a.getX(x),A=a.getX(x+1),C=a.getX(x+2);s=Sa(this,m,t,n,l,u,h,S,A,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const _=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);s=Sa(this,o,t,n,l,u,h,_,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let x=_,b=y;x<b;x+=3){const S=x,A=x+1,C=x+2;s=Sa(this,m,t,n,l,u,h,S,A,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const _=g,y=g+1,x=g+2;s=Sa(this,o,t,n,l,u,h,_,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function hp(i,t,e,n,s,r,o,a){let c;if(t.side===Sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ms,a),c===null)return null;Ma.copy(a),Ma.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ma);return l<e.near||l>e.far?null:{distance:l,point:Ma.clone(),object:i}}function Sa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,va),i.getVertexPosition(c,_a),i.getVertexPosition(l,xa);const u=hp(i,t,e,n,va,_a,xa,mh);if(u){const h=new U;Bn.getBarycoord(mh,va,_a,xa,h),s&&(u.uv=Bn.getInterpolatedAttribute(s,a,c,l,h,new _t)),r&&(u.uv1=Bn.getInterpolatedAttribute(r,a,c,l,h,new _t)),o&&(u.normal=Bn.getInterpolatedAttribute(o,a,c,l,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new U,materialIndex:0};Bn.getNormal(va,_a,xa,f.normal),u.face=f,u.barycoord=h}return u}class jr extends re{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(h,2));function p(v,g,m,_,y,x,b,S,A,C,E){const w=x/A,T=b/C,M=x/2,R=b/2,L=S/2,I=A+1,O=C+1;let V=0,k=0;const Y=new U;for(let B=0;B<O;B++){const G=B*T-R;for(let rt=0;rt<I;rt++){const Ot=rt*w-M;Y[v]=Ot*_,Y[g]=G*y,Y[m]=L,l.push(Y.x,Y.y,Y.z),Y[v]=0,Y[g]=0,Y[m]=S>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(rt/A),h.push(1-B/C),V+=1}}for(let B=0;B<C;B++)for(let G=0;G<A;G++){const rt=f+G+I*B,Ot=f+G+I*(B+1),Pt=f+(G+1)+I*(B+1),dt=f+(G+1)+I*B;c.push(rt,Ot,dt),c.push(Ot,Pt,dt),k+=6}a.addGroup(d,k,E),d+=k,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Wr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function vn(i){const t={};for(let e=0;e<i.length;e++){const n=Wr(i[e]);for(const s in n)t[s]=n[s]}return t}function fp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Of(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const Tu={clone:Wr,merge:vn};var dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Te extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wr(t.uniforms),this.uniformsGroups=fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Bf extends le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ss=new U,gh=new _t,vh=new _t;class _n extends Bf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,gh,vh),e.subVectors(vh,gh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(So*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const dr=-90,pr=1;class mp extends le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new _n(dr,pr,t,e);s.layers=this.layers,this.add(s);const r=new _n(dr,pr,t,e);r.layers=this.layers,this.add(r);const o=new _n(dr,pr,t,e);o.layers=this.layers,this.add(o);const a=new _n(dr,pr,t,e);a.layers=this.layers,this.add(a);const c=new _n(dr,pr,t,e);c.layers=this.layers,this.add(c);const l=new _n(dr,pr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===oc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class kf extends $e{constructor(t=[],e=kr,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class gp extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new kf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jr(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:Wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Gi});r.uniforms.tEquirect.value=e;const o=new Qt(s,r),a=e.minFilter;return e.minFilter===ms&&(e.minFilter=oi),new mp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class ze extends le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vp={type:"move"};class qc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Au{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ut(t),this.near=e,this.far=n}clone(){return new Au(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _p extends le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Hf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tu,this.updateRanges=[],this.version=0,this.uuid=Wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const dn=new U;class Xr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ri(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ri(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ri(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ri(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Xr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Cu extends Zi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let mr;const ao=new U,gr=new U,vr=new U,_r=new _t,co=new _t,Vf=new ce,ba=new U,lo=new U,Ea=new U,_h=new _t,$c=new _t,xh=new _t;class ac extends le{constructor(t=new Cu){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hf(e,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new Xr(n,3,0,!1)),mr.setAttribute("uv",new Xr(n,2,3,!1))}this.geometry=mr,this.material=t,this.center=new _t(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),Vf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-vr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;wa(ba.set(-.5,-.5,0),vr,o,gr,s,r),wa(lo.set(.5,-.5,0),vr,o,gr,s,r),wa(Ea.set(.5,.5,0),vr,o,gr,s,r),_h.set(0,0),$c.set(1,0),xh.set(1,1);let a=t.ray.intersectTriangle(ba,lo,Ea,!1,ao);if(a===null&&(wa(lo.set(-.5,.5,0),vr,o,gr,s,r),$c.set(0,1),a=t.ray.intersectTriangle(ba,Ea,lo,!1,ao),a===null))return;const c=t.ray.origin.distanceTo(ao);c<t.near||c>t.far||e.push({distance:c,point:ao.clone(),uv:Bn.getInterpolation(ao,ba,lo,Ea,_h,$c,xh,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function wa(i,t,e,n,s,r){_r.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(co.x=r*_r.x-s*_r.y,co.y=s*_r.x+r*_r.y):co.copy(_r),i.copy(t),i.x+=co.x,i.y+=co.y,i.applyMatrix4(Vf)}class Gf extends $e{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Hn,u=Hn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ko extends Je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const xr=new ce,yh=new ce,Ta=[],Mh=new Ci,xp=new ce,uo=new Qt,ho=new ei;class sn extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ko(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),Mh.copy(t.boundingBox).applyMatrix4(xr),this.boundingBox.union(Mh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),ho.copy(t.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(n),t.ray.intersectsSphere(ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),yh.multiplyMatrices(n,xr),uo.matrixWorld=yh,uo.raycast(t,Ta);for(let o=0,a=Ta.length;o<a;o++){const c=Ta[o];c.instanceId=r,c.object=this,e.push(c)}Ta.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ko(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gf(new Float32Array(s*this.count),s,this.count,_u,Si));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Yc=new U,yp=new U,Mp=new Jt;class vi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Yc.subVectors(n,e).cross(yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Yc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Mp.getNormalMatrix(t),s=this.coplanarPoint(Yc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ps=new ei,Sp=new _t(.5,.5),Aa=new U;class Ru{constructor(t=new vi,e=new vi,n=new vi,s=new vi,r=new vi,o=new vi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bi,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],y=r[13],x=r[14],b=r[15];if(s[0].setComponents(l-o,d-u,m-p,b-_).normalize(),s[1].setComponents(l+o,d+u,m+p,b+_).normalize(),s[2].setComponents(l+a,d+h,m+v,b+y).normalize(),s[3].setComponents(l-a,d-h,m-v,b-y).normalize(),n)s[4].setComponents(c,f,g,x).normalize(),s[5].setComponents(l-c,d-f,m-g,b-x).normalize();else if(s[4].setComponents(l-c,d-f,m-g,b-x).normalize(),e===bi)s[5].setComponents(l+c,d+f,m+g,b+x).normalize();else if(e===oc)s[5].setComponents(c,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);const e=Sp.distanceTo(t.center);return Ps.radius=.7071067811865476+e,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Aa.x=s.normal.x>0?t.max.x:t.min.x,Aa.y=s.normal.y>0?t.max.y:t.min.y,Aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class bp extends Zi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const cc=new U,lc=new U,Sh=new ce,fo=new wu,Ca=new ei,jc=new U,bh=new U;class Ep extends le{constructor(t=new re,e=new bp){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)cc.fromBufferAttribute(e,s-1),lc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=cc.distanceTo(lc);t.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;Sh.copy(s).invert(),fo.copy(t.ray).applyMatrix4(Sh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=d,g=p-1;v<g;v+=l){const m=u.getX(v),_=u.getX(v+1),y=Ra(this,t,fo,c,m,_,v);y&&e.push(y)}if(this.isLineLoop){const v=u.getX(p-1),g=u.getX(d),m=Ra(this,t,fo,c,v,g,p-1);m&&e.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,g=p-1;v<g;v+=l){const m=Ra(this,t,fo,c,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=Ra(this,t,fo,c,p-1,d,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ra(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(cc.fromBufferAttribute(a,s),lc.fromBufferAttribute(a,r),e.distanceSqToSegment(cc,lc,jc,bh)>n)return;jc.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(jc);if(!(l<t.near||l>t.far))return{distance:l,point:bh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}class Zo extends Zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Eh=new ce,eu=new wu,Pa=new ei,La=new U;class Yi extends le{constructor(t=new re,e=new Zo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,t.ray.intersectsSphere(Pa)===!1)return;Eh.copy(s).invert(),eu.copy(t.ray).applyMatrix4(Eh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,v=d;p<v;p++){const g=l.getX(p);La.fromBufferAttribute(h,g),wh(La,g,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,v=d;p<v;p++)La.fromBufferAttribute(h,p),wh(La,p,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function wh(i,t,e,n,s,r,o){const a=eu.distanceSqToPoint(i);if(a<e){const c=new U;eu.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Pu extends $e{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wf extends $e{constructor(t,e,n=Zs,s,r,o,a=Hn,c=Hn,l,u=Uo,h=1){if(u!==Uo&&u!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Eu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Xf extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class _c extends re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new U,u=new _t;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(a,3)),this.setAttribute("uv",new Rt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _c(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class bs extends re{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let p=0;const v=[],g=n/2;let m=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Rt(h,3)),this.setAttribute("normal",new Rt(f,3)),this.setAttribute("uv",new Rt(d,2));function _(){const x=new U,b=new U;let S=0;const A=(e-t)/n;for(let C=0;C<=r;C++){const E=[],w=C/r,T=w*(e-t)+t;for(let M=0;M<=s;M++){const R=M/s,L=R*c+a,I=Math.sin(L),O=Math.cos(L);b.x=T*I,b.y=-w*n+g,b.z=T*O,h.push(b.x,b.y,b.z),x.set(I,A,O).normalize(),f.push(x.x,x.y,x.z),d.push(R,1-w),E.push(p++)}v.push(E)}for(let C=0;C<s;C++)for(let E=0;E<r;E++){const w=v[E][C],T=v[E+1][C],M=v[E+1][C+1],R=v[E][C+1];(t>0||E!==0)&&(u.push(w,T,R),S+=3),(e>0||E!==r-1)&&(u.push(T,M,R),S+=3)}l.addGroup(m,S,0),m+=S}function y(x){const b=p,S=new _t,A=new U;let C=0;const E=x===!0?t:e,w=x===!0?1:-1;for(let M=1;M<=s;M++)h.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),p++;const T=p;for(let M=0;M<=s;M++){const L=M/s*c+a,I=Math.cos(L),O=Math.sin(L);A.x=E*O,A.y=g*w,A.z=E*I,h.push(A.x,A.y,A.z),f.push(0,w,0),S.x=I*.5+.5,S.y=O*.5*w+.5,d.push(S.x,S.y),p++}for(let M=0;M<s;M++){const R=b+M,L=T+M;x===!0?u.push(L,L+1,R):u.push(L+1,L,R),C+=3}l.addGroup(m,C,x===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class uc extends bs{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new uc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ko extends re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(r.slice(),3)),this.setAttribute("uv",new Rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const y=new U,x=new U,b=new U;for(let S=0;S<e.length;S+=3)d(e[S+0],y),d(e[S+1],x),d(e[S+2],b),c(y,x,b,_)}function c(_,y,x,b){const S=b+1,A=[];for(let C=0;C<=S;C++){A[C]=[];const E=_.clone().lerp(x,C/S),w=y.clone().lerp(x,C/S),T=S-C;for(let M=0;M<=T;M++)M===0&&C===S?A[C][M]=E:A[C][M]=E.clone().lerp(w,M/T)}for(let C=0;C<S;C++)for(let E=0;E<2*(S-C)-1;E++){const w=Math.floor(E/2);E%2===0?(f(A[C][w+1]),f(A[C+1][w]),f(A[C][w])):(f(A[C][w+1]),f(A[C+1][w+1]),f(A[C+1][w]))}}function l(_){const y=new U;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function u(){const _=new U;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const x=g(_)/2/Math.PI+.5,b=m(_)/Math.PI+.5;o.push(x,1-b)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){const y=o[_+0],x=o[_+2],b=o[_+4],S=Math.max(y,x,b),A=Math.min(y,x,b);S>.9&&A<.1&&(y<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){const x=_*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function p(){const _=new U,y=new U,x=new U,b=new U,S=new _t,A=new _t,C=new _t;for(let E=0,w=0;E<r.length;E+=9,w+=6){_.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),S.set(o[w+0],o[w+1]),A.set(o[w+2],o[w+3]),C.set(o[w+4],o[w+5]),b.copy(_).add(y).add(x).divideScalar(3);const T=g(b);v(S,w+0,_,T),v(A,w+2,y,T),v(C,w+4,x,T)}}function v(_,y,x,b){b<0&&_.x===1&&(o[y]=_.x-1),x.x===0&&x.z===0&&(o[y]=b/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ko(t.vertices,t.indices,t.radius,t.details)}}class Ki extends Ko{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ki(t.radius,t.detail)}}class Ji{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new _t:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,s=[],r=[],o=[],a=new U,c=new ce;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Kt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Kt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class qf extends Ji{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new _t){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class wp extends qf{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Lu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Da=new U,Zc=new Lu,Kc=new Lu,Jc=new Lu;class di extends Ji{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Da.subVectors(s[0],s[1]).add(s[0]),l=Da);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Da.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Da),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Zc.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,v,g),Kc.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,v,g),Jc.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(Zc.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Kc.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Jc.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Zc.calc(c),Kc.calc(c),Jc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Th(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Tp(i,t){const e=1-i;return e*e*t}function Ap(i,t){return 2*(1-i)*i*t}function Cp(i,t){return i*i*t}function Eo(i,t,e,n){return Tp(i,t)+Ap(i,e)+Cp(i,n)}function Rp(i,t){const e=1-i;return e*e*e*t}function Pp(i,t){const e=1-i;return 3*e*e*i*t}function Lp(i,t){return 3*(1-i)*i*i*t}function Dp(i,t){return i*i*i*t}function wo(i,t,e,n,s){return Rp(i,t)+Pp(i,e)+Lp(i,n)+Dp(i,s)}class Ip extends Ji{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wo(t,s.x,r.x,o.x,a.x),wo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Up extends Ji{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wo(t,s.x,r.x,o.x,a.x),wo(t,s.y,r.y,o.y,a.y),wo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Np extends Ji{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fp extends Ji{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zp extends Ji{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Eo(t,s.x,r.x,o.x),Eo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Du extends Ji{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Eo(t,s.x,r.x,o.x),Eo(t,s.y,r.y,o.y),Eo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Op extends Ji{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Th(a,c.x,l.x,u.x,h.x),Th(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new _t().fromArray(s))}return this}}var Bp=Object.freeze({__proto__:null,ArcCurve:wp,CatmullRomCurve3:di,CubicBezierCurve:Ip,CubicBezierCurve3:Up,EllipseCurve:qf,LineCurve:Np,LineCurve3:Fp,QuadraticBezierCurve:zp,QuadraticBezierCurve3:Du,SplineCurve:Op});class Iu extends Ko{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Iu(t.radius,t.detail)}}class Zr extends re{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Kt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/e,h=new U,f=new _t,d=new U,p=new U,v=new U;let g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=e;_++){const y=n+_*u*s,x=Math.sin(y),b=Math.cos(y);for(let S=0;S<=t.length-1;S++){h.x=t[S].x*x,h.y=t[S].y,h.z=t[S].x*b,o.push(h.x,h.y,h.z),f.x=_/e,f.y=S/(t.length-1),a.push(f.x,f.y);const A=c[3*S+0]*x,C=c[3*S+1],E=c[3*S+0]*b;l.push(A,C,E)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const x=y+_*t.length,b=x,S=x+t.length,A=x+t.length+1,C=x+1;r.push(b,S,C),r.push(A,C,S)}this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("uv",new Rt(a,2)),this.setAttribute("normal",new Rt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zr(t.points,t.segments,t.phiStart,t.phiLength)}}class Ri extends Ko{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ri(t.radius,t.detail)}}class hn extends re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],p=[],v=[],g=[];for(let m=0;m<u;m++){const _=m*f-o;for(let y=0;y<l;y++){const x=y*h-r;p.push(x,-_,0),v.push(0,0,1),g.push(y/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){const y=_+l*m,x=_+l*(m+1),b=_+1+l*(m+1),S=_+1+l*m;d.push(y,x,S),d.push(x,b,S)}this.setIndex(d),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(v,3)),this.setAttribute("uv",new Rt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ss extends re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new U,f=new U,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const _=[],y=m/n;let x=0;m===0&&o===0?x=.5/e:m===n&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){const S=b/e;h.x=-t*Math.cos(s+S*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+S*r)*Math.sin(o+y*a),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(S+x,1-y),_.push(l++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){const y=u[m][_+1],x=u[m][_],b=u[m+1][_],S=u[m+1][_+1];(m!==0||o>0)&&d.push(y,x,S),(m!==n-1||c<Math.PI)&&d.push(x,b,S)}this.setIndex(d),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(v,3)),this.setAttribute("uv",new Rt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ss(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Jo extends re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new U,h=new U,f=new U;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const v=p/s*r,g=d/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const v=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,_=(s+1)*d+p;o.push(v,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ji extends re{constructor(t=new Du(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,c=new U,l=new _t;let u=new U;const h=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Rt(h,3)),this.setAttribute("normal",new Rt(f,3)),this.setAttribute("uv",new Rt(d,2));function v(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),_(),m()}function g(y){u=t.getPointAt(y/e,u);const x=o.normals[y],b=o.binormals[y];for(let S=0;S<=s;S++){const A=S/s*Math.PI*2,C=Math.sin(A),E=-Math.cos(A);c.x=E*x.x+C*b.x,c.y=E*x.y+C*b.y,c.z=E*x.z+C*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){const b=(s+1)*(y-1)+(x-1),S=(s+1)*y+(x-1),A=(s+1)*y+x,C=(s+1)*(y-1)+x;p.push(b,S,C),p.push(S,A,C)}}function _(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)l.x=y/e,l.y=x/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ji(new Bp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ho extends Zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Su,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ue extends Zi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Su,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $f extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class kp extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Qc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Hp{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Vp=new Hp;class Uu{constructor(t){this.manager=t!==void 0?t:Vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Uu.DEFAULT_MATERIAL_NAME="__DEFAULT";const yr=new WeakMap;class Gp extends Uu{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Qc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=yr.get(o);h===void 0&&(h=[],yr.set(o,h)),h.push({onLoad:e,onError:s})}return o}const a=Oo("img");function c(){u(),e&&e(this);const h=yr.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}yr.delete(this),r.manager.itemEnd(t)}function l(h){u(),s&&s(h),Qc.remove(`image:${t}`);const f=yr.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(h)}yr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Qc.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class Wp extends Uu{constructor(t){super(t)}load(t,e,n,s){const r=new $e,o=new Gp(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Nu extends le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Xp extends Nu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const tl=new ce,Ah=new U,Ch=new U;class Yf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ru,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ah.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ah),Ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ch),e.updateMatrixWorld(),tl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Rh=new ce,po=new U,el=new U;class qp extends Yf{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),po.setFromMatrixPosition(t.matrixWorld),n.position.copy(po),el.copy(n.position),el.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(el),n.updateMatrixWorld(),s.makeTranslation(-po.x,-po.y,-po.z),Rh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rh,n.coordinateSystem,n.reversedDepth)}}class $p extends Nu{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Fu extends Bf{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Yp extends Yf{constructor(){super(new Fu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jf extends Nu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.target=new le,this.shadow=new Yp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class jp extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Zp{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Ph=new U,Ia=new U,Mr=new U,Sr=new U,nl=new U,Kp=new U,Jp=new U;class Zf{constructor(t=new U,e=new U){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Ph.subVectors(t,this.start),Ia.subVectors(this.end,this.start);const n=Ia.dot(Ia);let r=Ia.dot(Ph)/n;return e&&(r=Kt(r,0,1)),r}closestPointToPoint(t,e,n){const s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=Kp,n=Jp){const s=10000000000000001e-32;let r,o;const a=this.start,c=t.start,l=this.end,u=t.end;Mr.subVectors(l,a),Sr.subVectors(u,c),nl.subVectors(a,c);const h=Mr.dot(Mr),f=Sr.dot(Sr),d=Sr.dot(nl);if(h<=s&&f<=s)return e.copy(a),n.copy(c),e.sub(n),e.dot(e);if(h<=s)r=0,o=d/f,o=Kt(o,0,1);else{const p=Mr.dot(nl);if(f<=s)o=0,r=Kt(-p/h,0,1);else{const v=Mr.dot(Sr),g=h*f-v*v;g!==0?r=Kt((v*d-p*f)/g,0,1):r=0,o=(v*r+d)/f,o<0?(o=0,r=Kt(-p/h,0,1)):o>1&&(o=1,r=Kt((v-p)/h,0,1))}}return e.copy(a).add(Mr.multiplyScalar(r)),n.copy(c).add(Sr.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function Lh(i,t,e,n){const s=Qp(n);switch(e){case Af:return i*t;case _u:return i*t/s.components*s.byteLength;case xu:return i*t/s.components*s.byteLength;case Rf:return i*t*2/s.components*s.byteLength;case yu:return i*t*2/s.components*s.byteLength;case Cf:return i*t*3/s.components*s.byteLength;case ai:return i*t*4/s.components*s.byteLength;case Mu:return i*t*4/s.components*s.byteLength;case Ka:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qa:case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:case Rl:return Math.max(i,16)*Math.max(t,8)/4;case Tl:case Cl:return Math.max(i,8)*Math.max(t,8)/2;case Pl:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $l:case Yl:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zl:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qp(i){switch(i){case ui:case bf:return{byteLength:1,components:1};case Do:case Ef:case Qs:return{byteLength:2,components:1};case gu:case vu:return{byteLength:2,components:4};case Zs:case mu:case Si:return{byteLength:4,components:1};case wf:case Tf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:du}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=du);function Kf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function tm(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){const p=h[f],v=h[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){const v=h[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nm=`#ifdef USE_ALPHAHASH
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
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,am=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lm=`#ifdef USE_BATCHING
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pm=`#ifdef USE_IRIDESCENCE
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
#endif`,mm=`#ifdef USE_BUMPMAP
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Em=`#define PI 3.141592653589793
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
} // validated`,wm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tm=`vec3 transformedNormal = objectNormal;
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
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Im=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vm=`#ifdef USE_GRADIENTMAP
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
}`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qm=`uniform bool receiveShadow;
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
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jm=`PhysicalMaterial material;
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
#endif`,Qm=`struct PhysicalMaterial {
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
}`,t1=`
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
#endif`,e1=`#if defined( RE_IndirectDiffuse )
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
#endif`,n1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u1=`#if defined( USE_POINTS_UV )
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
#endif`,h1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,m1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g1=`#ifdef USE_MORPHTARGETS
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
#endif`,v1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b1=`#ifdef USE_NORMALMAP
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
#endif`,E1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B1=`float getShadowMask() {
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
}`,k1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H1=`#ifdef USE_SKINNING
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
#endif`,V1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G1=`#ifdef USE_SKINNING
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
#endif`,W1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y1=`#ifdef USE_TRANSMISSION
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
#endif`,j1=`#ifdef USE_TRANSMISSION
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eg=`uniform sampler2D t2D;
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`#include <common>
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
}`,ag=`#if DEPTH_PACKING == 3200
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
}`,cg=`#define DISTANCE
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
}`,lg=`#define DISTANCE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`uniform float scale;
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
}`,dg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#define LAMBERT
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
}`,vg=`#define LAMBERT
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
}`,_g=`#define MATCAP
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
}`,xg=`#define MATCAP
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
}`,yg=`#define NORMAL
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
}`,Mg=`#define NORMAL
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
}`,Sg=`#define PHONG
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
}`,bg=`#define PHONG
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
}`,Eg=`#define STANDARD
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
}`,wg=`#define STANDARD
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
}`,Tg=`#define TOON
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
}`,Ag=`#define TOON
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
}`,Cg=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Lg=`uniform vec3 color;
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
}`,Dg=`uniform float rotation;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:em,alphahash_pars_fragment:nm,alphamap_fragment:im,alphamap_pars_fragment:sm,alphatest_fragment:rm,alphatest_pars_fragment:om,aomap_fragment:am,aomap_pars_fragment:cm,batching_pars_vertex:lm,batching_vertex:um,begin_vertex:hm,beginnormal_vertex:fm,bsdfs:dm,iridescence_fragment:pm,bumpmap_pars_fragment:mm,clipping_planes_fragment:gm,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:xm,color_fragment:ym,color_pars_fragment:Mm,color_pars_vertex:Sm,color_vertex:bm,common:Em,cube_uv_reflection_fragment:wm,defaultnormal_vertex:Tm,displacementmap_pars_vertex:Am,displacementmap_vertex:Cm,emissivemap_fragment:Rm,emissivemap_pars_fragment:Pm,colorspace_fragment:Lm,colorspace_pars_fragment:Dm,envmap_fragment:Im,envmap_common_pars_fragment:Um,envmap_pars_fragment:Nm,envmap_pars_vertex:Fm,envmap_physical_pars_fragment:$m,envmap_vertex:zm,fog_vertex:Om,fog_pars_vertex:Bm,fog_fragment:km,fog_pars_fragment:Hm,gradientmap_pars_fragment:Vm,lightmap_pars_fragment:Gm,lights_lambert_fragment:Wm,lights_lambert_pars_fragment:Xm,lights_pars_begin:qm,lights_toon_fragment:Ym,lights_toon_pars_fragment:jm,lights_phong_fragment:Zm,lights_phong_pars_fragment:Km,lights_physical_fragment:Jm,lights_physical_pars_fragment:Qm,lights_fragment_begin:t1,lights_fragment_maps:e1,lights_fragment_end:n1,logdepthbuf_fragment:i1,logdepthbuf_pars_fragment:s1,logdepthbuf_pars_vertex:r1,logdepthbuf_vertex:o1,map_fragment:a1,map_pars_fragment:c1,map_particle_fragment:l1,map_particle_pars_fragment:u1,metalnessmap_fragment:h1,metalnessmap_pars_fragment:f1,morphinstance_vertex:d1,morphcolor_vertex:p1,morphnormal_vertex:m1,morphtarget_pars_vertex:g1,morphtarget_vertex:v1,normal_fragment_begin:_1,normal_fragment_maps:x1,normal_pars_fragment:y1,normal_pars_vertex:M1,normal_vertex:S1,normalmap_pars_fragment:b1,clearcoat_normal_fragment_begin:E1,clearcoat_normal_fragment_maps:w1,clearcoat_pars_fragment:T1,iridescence_pars_fragment:A1,opaque_fragment:C1,packing:R1,premultiplied_alpha_fragment:P1,project_vertex:L1,dithering_fragment:D1,dithering_pars_fragment:I1,roughnessmap_fragment:U1,roughnessmap_pars_fragment:N1,shadowmap_pars_fragment:F1,shadowmap_pars_vertex:z1,shadowmap_vertex:O1,shadowmask_pars_fragment:B1,skinbase_vertex:k1,skinning_pars_vertex:H1,skinning_vertex:V1,skinnormal_vertex:G1,specularmap_fragment:W1,specularmap_pars_fragment:X1,tonemapping_fragment:q1,tonemapping_pars_fragment:$1,transmission_fragment:Y1,transmission_pars_fragment:j1,uv_pars_fragment:Z1,uv_pars_vertex:K1,uv_vertex:J1,worldpos_vertex:Q1,background_vert:tg,background_frag:eg,backgroundCube_vert:ng,backgroundCube_frag:ig,cube_vert:sg,cube_frag:rg,depth_vert:og,depth_frag:ag,distanceRGBA_vert:cg,distanceRGBA_frag:lg,equirect_vert:ug,equirect_frag:hg,linedashed_vert:fg,linedashed_frag:dg,meshbasic_vert:pg,meshbasic_frag:mg,meshlambert_vert:gg,meshlambert_frag:vg,meshmatcap_vert:_g,meshmatcap_frag:xg,meshnormal_vert:yg,meshnormal_frag:Mg,meshphong_vert:Sg,meshphong_frag:bg,meshphysical_vert:Eg,meshphysical_frag:wg,meshtoon_vert:Tg,meshtoon_frag:Ag,points_vert:Cg,points_frag:Rg,shadow_vert:Pg,shadow_frag:Lg,sprite_vert:Dg,sprite_frag:Ig},St={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},_i={basic:{uniforms:vn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:vn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ut(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:vn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:vn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:vn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new ut(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:vn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:vn([St.points,St.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:vn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:vn([St.common,St.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:vn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:vn([St.sprite,St.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:vn([St.common,St.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:vn([St.lights,St.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};_i.physical={uniforms:vn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Ua={r:0,b:0,g:0},Ls=new fi,Ug=new ce;function Ng(i,t,e,n,s,r,o){const a=new ut(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function p(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const b=p(y);b===null?m(a,c):b&&b.isColor&&(m(b,1),x=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,x){const b=p(x);b&&(b.isCubeTexture||b.mapping===vc)?(u===void 0&&(u=new Qt(new jr(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:Wr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ls.copy(x.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(Ls)),u.material.toneMapped=fe.getTransfer(b.colorSpace)!==_e,(h!==b||f!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Qt(new hn(2,2),new Te({name:"BackgroundMaterial",uniforms:Wr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=fe.getTransfer(b.colorSpace)!==_e,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,x){y.getRGB(Ua,Of(i)),n.buffers.color.setClear(Ua.r,Ua.g,Ua.b,x,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:v,addToRenderList:g,dispose:_}}function Fg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(w,T,M,R,L){let I=!1;const O=h(R,M,T);r!==O&&(r=O,l(r.object)),I=d(w,R,M,L),I&&p(w,R,M,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,x(w,T,M,R),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,T,M){const R=M.wireframe===!0;let L=n[w.id];L===void 0&&(L={},n[w.id]=L);let I=L[T.id];I===void 0&&(I={},L[T.id]=I);let O=I[R];return O===void 0&&(O=f(c()),I[R]=O),O}function f(w){const T=[],M=[],R=[];for(let L=0;L<e;L++)T[L]=0,M[L]=0,R[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:M,attributeDivisors:R,object:w,attributes:{},index:null}}function d(w,T,M,R){const L=r.attributes,I=T.attributes;let O=0;const V=M.getAttributes();for(const k in V)if(V[k].location>=0){const B=L[k];let G=I[k];if(G===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(G=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(G=w.instanceColor)),B===void 0||B.attribute!==G||G&&B.data!==G.data)return!0;O++}return r.attributesNum!==O||r.index!==R}function p(w,T,M,R){const L={},I=T.attributes;let O=0;const V=M.getAttributes();for(const k in V)if(V[k].location>=0){let B=I[k];B===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(B=w.instanceColor));const G={};G.attribute=B,B&&B.data&&(G.data=B.data),L[k]=G,O++}r.attributes=L,r.attributesNum=O,r.index=R}function v(){const w=r.newAttributes;for(let T=0,M=w.length;T<M;T++)w[T]=0}function g(w){m(w,0)}function m(w,T){const M=r.newAttributes,R=r.enabledAttributes,L=r.attributeDivisors;M[w]=1,R[w]===0&&(i.enableVertexAttribArray(w),R[w]=1),L[w]!==T&&(i.vertexAttribDivisor(w,T),L[w]=T)}function _(){const w=r.newAttributes,T=r.enabledAttributes;for(let M=0,R=T.length;M<R;M++)T[M]!==w[M]&&(i.disableVertexAttribArray(M),T[M]=0)}function y(w,T,M,R,L,I,O){O===!0?i.vertexAttribIPointer(w,T,M,L,I):i.vertexAttribPointer(w,T,M,R,L,I)}function x(w,T,M,R){v();const L=R.attributes,I=M.getAttributes(),O=T.defaultAttributeValues;for(const V in I){const k=I[V];if(k.location>=0){let Y=L[V];if(Y===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(Y=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(Y=w.instanceColor)),Y!==void 0){const B=Y.normalized,G=Y.itemSize,rt=t.get(Y);if(rt===void 0)continue;const Ot=rt.buffer,Pt=rt.type,dt=rt.bytesPerElement,j=Pt===i.INT||Pt===i.UNSIGNED_INT||Y.gpuType===mu;if(Y.isInterleavedBufferAttribute){const et=Y.data,xt=et.stride,Ft=Y.offset;if(et.isInstancedInterleavedBuffer){for(let Lt=0;Lt<k.locationSize;Lt++)m(k.location+Lt,et.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Lt=0;Lt<k.locationSize;Lt++)g(k.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let Lt=0;Lt<k.locationSize;Lt++)y(k.location+Lt,G/k.locationSize,Pt,B,xt*dt,(Ft+G/k.locationSize*Lt)*dt,j)}else{if(Y.isInstancedBufferAttribute){for(let et=0;et<k.locationSize;et++)m(k.location+et,Y.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let et=0;et<k.locationSize;et++)g(k.location+et);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let et=0;et<k.locationSize;et++)y(k.location+et,G/k.locationSize,Pt,B,G*dt,G/k.locationSize*et*dt,j)}}else if(O!==void 0){const B=O[V];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(k.location,B);break;case 3:i.vertexAttrib3fv(k.location,B);break;case 4:i.vertexAttrib4fv(k.location,B);break;default:i.vertexAttrib1fv(k.location,B)}}}}_()}function b(){C();for(const w in n){const T=n[w];for(const M in T){const R=T[M];for(const L in R)u(R[L].object),delete R[L];delete T[M]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;const T=n[w.id];for(const M in T){const R=T[M];for(const L in R)u(R[L].object),delete R[L];delete T[M]}delete n[w.id]}function A(w){for(const T in n){const M=n[T];if(M[w.id]===void 0)continue;const R=M[w.id];for(const L in R)u(R[L].object),delete R[L];delete M[w.id]}}function C(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function zg(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let p=0;p<h;p++)d+=u[p];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],u[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let p=0;for(let v=0;v<h;v++)p+=u[v]*f[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Og(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==ai&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ui&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Si&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:b,maxSamples:S}}function Bg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new vi,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):l();else{const _=r?0:n,y=_*4;let x=m.clippingState||null;c.value=x,x=u(p,f,y,d);for(let b=0;b!==y;++b)x[b]=e[b];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,p){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,x=d;y!==v;++y,x+=4)o.copy(h[y]).applyMatrix4(_,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function kg(i){let t=new WeakMap;function e(o,a){return a===bl?o.mapping=kr:a===El&&(o.mapping=Hr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===bl||a===El)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new gp(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Pr=4,Dh=[.125,.215,.35,.446,.526,.582],Hs=20,il=new Fu,Ih=new ut;let sl=null,rl=0,ol=0,al=!1;const Bs=(1+Math.sqrt(5))/2,br=1/Bs,Uh=[new U(-Bs,br,0),new U(Bs,br,0),new U(-br,0,Bs),new U(br,0,Bs),new U(0,Bs,-br),new U(0,Bs,br),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Hg=new U;class Nh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Hg}=r;sl=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),ol=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sl,rl,ol),this._renderer.xr.enabled=al,t.scissorTest=!1,Na(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===kr||t.mapping===Hr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sl=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),ol=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:Qs,format:ai,colorSpace:Gr,depthBuffer:!1},s=Fh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vg(r)),this._blurMaterial=Gg(r,t,e)}return s}_compileMaterial(t){const e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,il)}_sceneToCubeUV(t,e,n,s,r){const c=new _n(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Ih),h.toneMapping=ys,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new We({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),g=new Qt(new jr,v);let m=!1;const _=t.background;_?_.isColor&&(v.color.copy(_),t.background=null,m=!0):(v.color.copy(Ih),m=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));const b=this._cubeSize;Na(s,x*b,y>2?b:0,b,b),h.setRenderTarget(s),m&&h.render(g,c),h.render(t,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===kr||t.mapping===Hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Na(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,il)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Uh[(s-r-1)%Uh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Qt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hs-1),v=r/p,g=isFinite(r)?1+Math.floor(u*v):Hs;g>Hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hs}`);const m=[];let _=0;for(let A=0;A<Hs;++A){const C=A/v,E=Math.exp(-C*C/2);m.push(E),A===0?_+=E:A<g&&(_+=2*E)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-n;const x=this._sizeLods[s],b=3*x*(s>y-Pr?s-y+Pr:0),S=4*(this._cubeSize-x);Na(e,b,S,3*x,2*x),c.setRenderTarget(e),c.render(h,il)}}function Vg(i){const t=[],e=[],n=[];let s=i;const r=i-Pr+1+Dh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Pr?c=Dh[o-i+Pr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,p=6,v=3,g=2,m=1,_=new Float32Array(v*p*d),y=new Float32Array(g*p*d),x=new Float32Array(m*p*d);for(let S=0;S<d;S++){const A=S%3*2/3-1,C=S>2?0:-1,E=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];_.set(E,v*p*S),y.set(f,g*p*S);const w=[S,S,S,S,S,S];x.set(w,m*p*S)}const b=new re;b.setAttribute("position",new Je(_,v)),b.setAttribute("uv",new Je(y,g)),b.setAttribute("faceIndex",new Je(x,m)),t.push(b),s>Pr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fh(i,t,e){const n=new hi(i,t,e);return n.texture.mapping=vc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Na(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Gg(i,t,e){const n=new Float32Array(Hs),s=new U(0,1,0);return new Te({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zu(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function zh(){return new Te({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zu(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Oh(){return new Te({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function zu(){return`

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
	`}function Wg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===bl||c===El,u=c===kr||c===Hr;if(l||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Nh(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Nh(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Xg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Bo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function qg(i,t,e,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,p=h.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let y=0,x=_.length;y<x;y+=3){const b=_[y+0],S=_[y+1],A=_[y+2];f.push(b,S,S,A,A,b)}}else if(p!==void 0){const _=p.array;v=p.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const b=y+0,S=y+1,A=y+2;f.push(b,S,S,A,A,b)}}else return;const g=new(Df(f)?zf:Ff)(f,1);g.version=v;const m=r.get(h);m&&t.remove(m),r.set(h,g)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function $g(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function u(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function h(f,d,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*v[_];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Yg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jg(i,t,e){const n=new WeakMap,s=new me;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var d=w;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;p===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let b=a.attributes.position.count*x,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const A=new Float32Array(b*S*4*h),C=new If(A,b,S,h);C.type=Si,C.needsUpdate=!0;const E=x*4;for(let T=0;T<h;T++){const M=m[T],R=_[T],L=y[T],I=b*S*4*T;for(let O=0;O<M.count;O++){const V=O*E;p===!0&&(s.fromBufferAttribute(M,O),A[I+V+0]=s.x,A[I+V+1]=s.y,A[I+V+2]=s.z,A[I+V+3]=0),v===!0&&(s.fromBufferAttribute(R,O),A[I+V+4]=s.x,A[I+V+5]=s.y,A[I+V+6]=s.z,A[I+V+7]=0),g===!0&&(s.fromBufferAttribute(L,O),A[I+V+8]=s.x,A[I+V+9]=s.y,A[I+V+10]=s.z,A[I+V+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:C,size:new _t(b,S)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const v=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Zg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Jf=new $e,Bh=new Wf(1,1),Qf=new If,t0=new tp,e0=new kf,kh=[],Hh=[],Vh=new Float32Array(16),Gh=new Float32Array(9),Wh=new Float32Array(4);function Kr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=kh[s];if(r===void 0&&(r=new Float32Array(s),kh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xc(i,t){let e=Hh[t];e===void 0&&(e=new Int32Array(t),Hh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function Qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function t2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function e2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;Wh.set(n),i.uniformMatrix2fv(this.addr,!1,Wh),je(e,n)}}function n2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;Gh.set(n),i.uniformMatrix3fv(this.addr,!1,Gh),je(e,n)}}function i2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;Vh.set(n),i.uniformMatrix4fv(this.addr,!1,Vh),je(e,n)}}function s2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function r2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function o2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function a2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function c2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function l2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function u2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function h2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function f2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bh.compareFunction=Lf,r=Bh):r=Jf,e.setTexture2D(t||r,s)}function d2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||t0,s)}function p2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||e0,s)}function m2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qf,s)}function g2(i){switch(i){case 5126:return Kg;case 35664:return Jg;case 35665:return Qg;case 35666:return t2;case 35674:return e2;case 35675:return n2;case 35676:return i2;case 5124:case 35670:return s2;case 35667:case 35671:return r2;case 35668:case 35672:return o2;case 35669:case 35673:return a2;case 5125:return c2;case 36294:return l2;case 36295:return u2;case 36296:return h2;case 35678:case 36198:case 36298:case 36306:case 35682:return f2;case 35679:case 36299:case 36307:return d2;case 35680:case 36300:case 36308:case 36293:return p2;case 36289:case 36303:case 36311:case 36292:return m2}}function v2(i,t){i.uniform1fv(this.addr,t)}function _2(i,t){const e=Kr(t,this.size,2);i.uniform2fv(this.addr,e)}function x2(i,t){const e=Kr(t,this.size,3);i.uniform3fv(this.addr,e)}function y2(i,t){const e=Kr(t,this.size,4);i.uniform4fv(this.addr,e)}function M2(i,t){const e=Kr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function S2(i,t){const e=Kr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b2(i,t){const e=Kr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function E2(i,t){i.uniform1iv(this.addr,t)}function w2(i,t){i.uniform2iv(this.addr,t)}function T2(i,t){i.uniform3iv(this.addr,t)}function A2(i,t){i.uniform4iv(this.addr,t)}function C2(i,t){i.uniform1uiv(this.addr,t)}function R2(i,t){i.uniform2uiv(this.addr,t)}function P2(i,t){i.uniform3uiv(this.addr,t)}function L2(i,t){i.uniform4uiv(this.addr,t)}function D2(i,t,e){const n=this.cache,s=t.length,r=xc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Jf,r[o])}function I2(i,t,e){const n=this.cache,s=t.length,r=xc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||t0,r[o])}function U2(i,t,e){const n=this.cache,s=t.length,r=xc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||e0,r[o])}function N2(i,t,e){const n=this.cache,s=t.length,r=xc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qf,r[o])}function F2(i){switch(i){case 5126:return v2;case 35664:return _2;case 35665:return x2;case 35666:return y2;case 35674:return M2;case 35675:return S2;case 35676:return b2;case 5124:case 35670:return E2;case 35667:case 35671:return w2;case 35668:case 35672:return T2;case 35669:case 35673:return A2;case 5125:return C2;case 36294:return R2;case 36295:return P2;case 36296:return L2;case 35678:case 36198:case 36298:case 36306:case 35682:return D2;case 35679:case 36299:case 36307:return I2;case 35680:case 36300:case 36308:case 36293:return U2;case 36289:case 36303:case 36311:case 36292:return N2}}class z2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=g2(e.type)}}class O2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F2(e.type)}}class B2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const cl=/(\w+)(\])?(\[|\.)?/g;function Xh(i,t){i.seq.push(t),i.map[t.id]=t}function k2(i,t,e){const n=i.name,s=n.length;for(cl.lastIndex=0;;){const r=cl.exec(n),o=cl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xh(e,l===void 0?new z2(a,i,t):new O2(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new B2(a),Xh(e,h)),e=h}}}class ec{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);k2(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function qh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const H2=37297;let V2=0;function G2(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const $h=new Jt;function W2(i){fe._getMatrix($h,fe.workingColorSpace,i);const t=`mat3( ${$h.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case rc:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+G2(i.getShaderSource(t),a)}else return r}function X2(i,t){const e=W2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function q2(i,t){let e;switch(t){case pd:e="Linear";break;case md:e="Reinhard";break;case gd:e="Cineon";break;case vd:e="ACESFilmic";break;case xd:e="AgX";break;case yd:e="Neutral";break;case _d:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fa=new U;function $2(){fe.getLuminanceCoefficients(Fa);const i=Fa.x.toFixed(4),t=Fa.y.toFixed(4),e=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function j2(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z2(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xo(i){return i!==""}function jh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const K2=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(i){return i.replace(K2,Q2)}const J2=new Map;function Q2(i,t){let e=te[t];if(e===void 0){const n=J2.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return nu(e)}const tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(i){return i.replace(tv,ev)}function ev(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function nv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function iv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case kr:case Hr:t="ENVMAP_TYPE_CUBE";break;case vc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Hr&&(t="ENVMAP_MODE_REFRACTION"),t}function rv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pu:t="ENVMAP_BLENDING_MULTIPLY";break;case fd:t="ENVMAP_BLENDING_MIX";break;case dd:t="ENVMAP_BLENDING_ADD";break}return t}function ov(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function av(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=nv(e),l=iv(e),u=sv(e),h=rv(e),f=ov(e),d=Y2(e),p=j2(r),v=s.createProgram();let g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xo).join(`
`),m.length>0&&(m+=`
`)):(g=[Jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),m=[Jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ys?"#define TONE_MAPPING":"",e.toneMapping!==ys?te.tonemapping_pars_fragment:"",e.toneMapping!==ys?q2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,X2("linearToOutputTexel",e.outputColorSpace),$2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xo).join(`
`)),o=nu(o),o=jh(o,e),o=Zh(o,e),a=nu(a),a=jh(a,e),a=Zh(a,e),o=Kh(o),a=Kh(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=_+g+o,x=_+m+a,b=qh(s,s.VERTEX_SHADER,y),S=qh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,b),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(T){if(i.debug.checkShaderErrors){const M=s.getProgramInfoLog(v)||"",R=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(S)||"",I=M.trim(),O=R.trim(),V=L.trim();let k=!0,Y=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,S);else{const B=Yh(s,b,"vertex"),G=Yh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+B+`
`+G)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(O===""||V==="")&&(Y=!1);Y&&(T.diagnostics={runnable:k,programLog:I,vertexShader:{log:O,prefix:g},fragmentShader:{log:V,prefix:m}})}s.deleteShader(b),s.deleteShader(S),C=new ec(s,v),E=Z2(s,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,H2)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=V2++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=S,this}let cv=0;class lv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new uv(t),e.set(t,n)),n}}class uv{constructor(t){this.id=cv++,this.code=t,this.usedTimes=0}}function hv(i,t,e,n,s,r,o){const a=new Uf,c=new lv,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,w,T,M,R){const L=M.fog,I=R.geometry,O=E.isMeshStandardMaterial?M.environment:null,V=(E.isMeshStandardMaterial?e:t).get(E.envMap||O),k=V&&V.mapping===vc?V.image.height:null,Y=p[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const B=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,G=B!==void 0?B.length:0;let rt=0;I.morphAttributes.position!==void 0&&(rt=1),I.morphAttributes.normal!==void 0&&(rt=2),I.morphAttributes.color!==void 0&&(rt=3);let Ot,Pt,dt,j;if(Y){const ue=_i[Y];Ot=ue.vertexShader,Pt=ue.fragmentShader}else Ot=E.vertexShader,Pt=E.fragmentShader,c.update(E),dt=c.getVertexShaderID(E),j=c.getFragmentShaderID(E);const et=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Ft=R.isInstancedMesh===!0,Lt=R.isBatchedMesh===!0,jt=!!E.map,oe=!!E.matcap,z=!!V,ie=!!E.aoMap,Vt=!!E.lightMap,Bt=!!E.bumpMap,at=!!E.normalMap,ae=!!E.displacementMap,yt=!!E.emissiveMap,kt=!!E.metalnessMap,Ee=!!E.roughnessMap,xe=E.anisotropy>0,N=E.clearcoat>0,P=E.dispersion>0,q=E.iridescence>0,J=E.sheen>0,ot=E.transmission>0,Q=xe&&!!E.anisotropyMap,Ct=N&&!!E.clearcoatMap,pt=N&&!!E.clearcoatNormalMap,It=N&&!!E.clearcoatRoughnessMap,zt=q&&!!E.iridescenceMap,ct=q&&!!E.iridescenceThicknessMap,Mt=J&&!!E.sheenColorMap,Ht=J&&!!E.sheenRoughnessMap,Ut=!!E.specularMap,gt=!!E.specularColorMap,qt=!!E.specularIntensityMap,H=ot&&!!E.transmissionMap,ht=ot&&!!E.thicknessMap,mt=!!E.gradientMap,wt=!!E.alphaMap,lt=E.alphaTest>0,it=!!E.alphaHash,Dt=!!E.extensions;let $t=ys;E.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&($t=i.toneMapping);const pe={shaderID:Y,shaderType:E.type,shaderName:E.name,vertexShader:Ot,fragmentShader:Pt,defines:E.defines,customVertexShaderID:dt,customFragmentShaderID:j,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Lt,batchingColor:Lt&&R._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&R.instanceColor!==null,instancingMorph:Ft&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Gr,alphaToCoverage:!!E.alphaToCoverage,map:jt,matcap:oe,envMap:z,envMapMode:z&&V.mapping,envMapCubeUVHeight:k,aoMap:ie,lightMap:Vt,bumpMap:Bt,normalMap:at,displacementMap:f&&ae,emissiveMap:yt,normalMapObjectSpace:at&&E.normalMapType===bd,normalMapTangentSpace:at&&E.normalMapType===Su,metalnessMap:kt,roughnessMap:Ee,anisotropy:xe,anisotropyMap:Q,clearcoat:N,clearcoatMap:Ct,clearcoatNormalMap:pt,clearcoatRoughnessMap:It,dispersion:P,iridescence:q,iridescenceMap:zt,iridescenceThicknessMap:ct,sheen:J,sheenColorMap:Mt,sheenRoughnessMap:Ht,specularMap:Ut,specularColorMap:gt,specularIntensityMap:qt,transmission:ot,transmissionMap:H,thicknessMap:ht,gradientMap:mt,opaque:E.transparent===!1&&E.blending===Dr&&E.alphaToCoverage===!1,alphaMap:wt,alphaTest:lt,alphaHash:it,combine:E.combine,mapUv:jt&&v(E.map.channel),aoMapUv:ie&&v(E.aoMap.channel),lightMapUv:Vt&&v(E.lightMap.channel),bumpMapUv:Bt&&v(E.bumpMap.channel),normalMapUv:at&&v(E.normalMap.channel),displacementMapUv:ae&&v(E.displacementMap.channel),emissiveMapUv:yt&&v(E.emissiveMap.channel),metalnessMapUv:kt&&v(E.metalnessMap.channel),roughnessMapUv:Ee&&v(E.roughnessMap.channel),anisotropyMapUv:Q&&v(E.anisotropyMap.channel),clearcoatMapUv:Ct&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:pt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&v(E.sheenRoughnessMap.channel),specularMapUv:Ut&&v(E.specularMap.channel),specularColorMapUv:gt&&v(E.specularColorMap.channel),specularIntensityMapUv:qt&&v(E.specularIntensityMap.channel),transmissionMapUv:H&&v(E.transmissionMap.channel),thicknessMapUv:ht&&v(E.thicknessMap.channel),alphaMapUv:wt&&v(E.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(at||xe),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(jt||wt),fog:!!L,useFog:E.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xt,skinning:R.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:rt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:$t,decodeVideoTexture:jt&&E.map.isVideoTexture===!0&&fe.getTransfer(E.map.colorSpace)===_e,decodeVideoTextureEmissive:yt&&E.emissiveMap.isVideoTexture===!0&&fe.getTransfer(E.emissiveMap.colorSpace)===_e,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Me,flipSided:E.side===Sn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Dt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&E.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function m(E){const w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(const T in E.defines)w.push(T),w.push(E.defines[T]);return E.isRawShaderMaterial===!1&&(_(w,E),y(w,E),w.push(i.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function _(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function y(E,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){const w=p[E.type];let T;if(w){const M=_i[w];T=Tu.clone(M.uniforms)}else T=E.uniforms;return T}function b(E,w){let T;for(let M=0,R=u.length;M<R;M++){const L=u[M];if(L.cacheKey===w){T=L,++T.usedTimes;break}}return T===void 0&&(T=new av(i,w,E,r),u.push(T)),T}function S(E){if(--E.usedTimes===0){const w=u.indexOf(E);u[w]=u[u.length-1],u.pop(),E.destroy()}}function A(E){c.remove(E)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:b,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:C}}function fv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tf(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,p,v,g){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:p,renderOrder:h.renderOrder,z:v,group:g},i[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=v,m.group=g),t++,m}function a(h,f,d,p,v,g){const m=o(h,f,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(h,f,d,p,v,g){const m=o(h,f,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,f){e.length>1&&e.sort(h||dv),n.length>1&&n.sort(f||Qh),s.length>1&&s.sort(f||Qh)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function pv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new tf,i.set(n,[o])):s>=r.length?(o=new tf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function mv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new ut};break;case"SpotLight":e={position:new U,direction:new U,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":e={color:new ut,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function gv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let vv=0;function _v(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xv(i){const t=new mv,e=gv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,r=new ce,o=new ce;function a(l){let u=0,h=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,_=0,y=0,x=0,b=0,S=0,A=0;l.sort(_v);for(let E=0,w=l.length;E<w;E++){const T=l[E],M=T.color,R=T.intensity,L=T.distance,I=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=M.r*R,h+=M.g*R,f+=M.b*R;else if(T.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(T.sh.coefficients[O],R);A++}else if(T.isDirectionalLight){const O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const V=T.shadow,k=e.get(T);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=I,n.directionalShadowMatrix[d]=T.shadow.matrix,_++}n.directional[d]=O,d++}else if(T.isSpotLight){const O=t.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(M).multiplyScalar(R),O.distance=L,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,n.spot[v]=O;const V=T.shadow;if(T.map&&(n.spotLightMap[b]=T.map,b++,V.updateMatrices(T),T.castShadow&&S++),n.spotLightMatrix[v]=V.matrix,T.castShadow){const k=e.get(T);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=I,x++}v++}else if(T.isRectAreaLight){const O=t.get(T);O.color.copy(M).multiplyScalar(R),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=O,g++}else if(T.isPointLight){const O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),O.distance=T.distance,O.decay=T.decay,T.castShadow){const V=T.shadow,k=e.get(T);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,k.shadowCameraNear=V.camera.near,k.shadowCameraFar=V.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=I,n.pointShadowMatrix[p]=T.shadow.matrix,y++}n.point[p]=O,p++}else if(T.isHemisphereLight){const O=t.get(T);O.skyColor.copy(T.color).multiplyScalar(R),O.groundColor.copy(T.groundColor).multiplyScalar(R),n.hemi[m]=O,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==b||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,C.directionalLength=d,C.pointLength=p,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=b,C.numLightProbes=A,n.version=vv++)}function c(l,u){let h=0,f=0,d=0,p=0,v=0;const g=u.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){const y=l[m];if(y.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),h++}else if(y.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(y.isRectAreaLight){const x=n.rectArea[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function ef(i){const t=new xv(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function yv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new ef(i),t.set(s,[a])):r>=o.length?(a=new ef(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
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
}`;function bv(i,t,e){let n=new Ru;const s=new _t,r=new _t,o=new me,a=new $f({depthPacking:Pf}),c=new kp,l={},u=e.maxTextureSize,h={[Ms]:Sn,[Sn]:Ms,[Me]:Me},f=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Mv,fragmentShader:Sv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new re;p.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Qt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yf;let m=this.type;this.render=function(S,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const E=i.getRenderTarget(),w=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),M=i.state;M.setBlending(Gi),M.buffers.depth.getReversed()===!0?M.buffers.color.setClear(0,0,0,0):M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);const R=m!==Bi&&this.type===Bi,L=m===Bi&&this.type!==Bi;for(let I=0,O=S.length;I<O;I++){const V=S[I],k=V.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const Y=k.getFrameExtents();if(s.multiply(Y),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y)),k.map===null||R===!0||L===!0){const G=this.type!==Bi?{minFilter:Hn,magFilter:Hn}:{};k.map!==null&&k.map.dispose(),k.map=new hi(s.x,s.y,G),k.map.texture.name=V.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const B=k.getViewportCount();for(let G=0;G<B;G++){const rt=k.getViewport(G);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),M.viewport(o),k.updateMatrices(V,G),n=k.getFrustum(),x(A,C,k.camera,V,this.type)}k.isPointLightShadow!==!0&&this.type===Bi&&_(k,C),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(E,w,T)};function _(S,A){const C=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new hi(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,C,d,v,null)}function y(S,A,C,E){let w=null;const T=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)w=T;else if(w=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const M=w.uuid,R=A.uuid;let L=l[M];L===void 0&&(L={},l[M]=L);let I=L[R];I===void 0&&(I=w.clone(),L[R]=I,A.addEventListener("dispose",b)),w=I}if(w.visible=A.visible,w.wireframe=A.wireframe,E===Bi?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:h[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const M=i.properties.get(w);M.light=C}return w}function x(S,A,C,E,w){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Bi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);const R=t.update(S),L=S.material;if(Array.isArray(L)){const I=R.groups;for(let O=0,V=I.length;O<V;O++){const k=I[O],Y=L[k.materialIndex];if(Y&&Y.visible){const B=y(S,Y,E,w);S.onBeforeShadow(i,S,A,C,R,B,k),i.renderBufferDirect(C,null,R,B,S,k),S.onAfterShadow(i,S,A,C,R,B,k)}}}else if(L.visible){const I=y(S,L,E,w);S.onBeforeShadow(i,S,A,C,R,I,null),i.renderBufferDirect(C,null,R,I,S,null),S.onAfterShadow(i,S,A,C,R,I,null)}}const M=S.children;for(let R=0,L=M.length;R<L;R++)x(M[R],A,C,E,w)}function b(S){S.target.removeEventListener("dispose",b);for(const C in l){const E=l[C],w=S.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}const Ev={[gl]:vl,[_l]:Ml,[xl]:Sl,[Br]:yl,[vl]:gl,[Ml]:_l,[Sl]:xl,[yl]:Br};function wv(i,t){function e(){let H=!1;const ht=new me;let mt=null;const wt=new me(0,0,0,0);return{setMask:function(lt){mt!==lt&&!H&&(i.colorMask(lt,lt,lt,lt),mt=lt)},setLocked:function(lt){H=lt},setClear:function(lt,it,Dt,$t,pe){pe===!0&&(lt*=$t,it*=$t,Dt*=$t),ht.set(lt,it,Dt,$t),wt.equals(ht)===!1&&(i.clearColor(lt,it,Dt,$t),wt.copy(ht))},reset:function(){H=!1,mt=null,wt.set(-1,0,0,0)}}}function n(){let H=!1,ht=!1,mt=null,wt=null,lt=null;return{setReversed:function(it){if(ht!==it){const Dt=t.get("EXT_clip_control");it?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),ht=it;const $t=lt;lt=null,this.setClear($t)}},getReversed:function(){return ht},setTest:function(it){it?et(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(it){mt!==it&&!H&&(i.depthMask(it),mt=it)},setFunc:function(it){if(ht&&(it=Ev[it]),wt!==it){switch(it){case gl:i.depthFunc(i.NEVER);break;case vl:i.depthFunc(i.ALWAYS);break;case _l:i.depthFunc(i.LESS);break;case Br:i.depthFunc(i.LEQUAL);break;case xl:i.depthFunc(i.EQUAL);break;case yl:i.depthFunc(i.GEQUAL);break;case Ml:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=it}},setLocked:function(it){H=it},setClear:function(it){lt!==it&&(ht&&(it=1-it),i.clearDepth(it),lt=it)},reset:function(){H=!1,mt=null,wt=null,lt=null,ht=!1}}}function s(){let H=!1,ht=null,mt=null,wt=null,lt=null,it=null,Dt=null,$t=null,pe=null;return{setTest:function(ue){H||(ue?et(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(ue){ht!==ue&&!H&&(i.stencilMask(ue),ht=ue)},setFunc:function(ue,Qe,Ln){(mt!==ue||wt!==Qe||lt!==Ln)&&(i.stencilFunc(ue,Qe,Ln),mt=ue,wt=Qe,lt=Ln)},setOp:function(ue,Qe,Ln){(it!==ue||Dt!==Qe||$t!==Ln)&&(i.stencilOp(ue,Qe,Ln),it=ue,Dt=Qe,$t=Ln)},setLocked:function(ue){H=ue},setClear:function(ue){pe!==ue&&(i.clearStencil(ue),pe=ue)},reset:function(){H=!1,ht=null,mt=null,wt=null,lt=null,it=null,Dt=null,$t=null,pe=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,_=null,y=null,x=null,b=null,S=null,A=new ut(0,0,0),C=0,E=!1,w=null,T=null,M=null,R=null,L=null;const I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,V=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=V>=1):k.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=V>=2);let Y=null,B={};const G=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),Ot=new me().fromArray(G),Pt=new me().fromArray(rt);function dt(H,ht,mt,wt){const lt=new Uint8Array(4),it=i.createTexture();i.bindTexture(H,it),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<mt;Dt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(ht+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return it}const j={};j[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(i.DEPTH_TEST),o.setFunc(Br),Bt(!1),at(ju),et(i.CULL_FACE),ie(Gi);function et(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function xt(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function Ft(H,ht){return h[H]!==ht?(i.bindFramebuffer(H,ht),h[H]=ht,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ht),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function Lt(H,ht){let mt=d,wt=!1;if(H){mt=f.get(ht),mt===void 0&&(mt=[],f.set(ht,mt));const lt=H.textures;if(mt.length!==lt.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let it=0,Dt=lt.length;it<Dt;it++)mt[it]=i.COLOR_ATTACHMENT0+it;mt.length=lt.length,wt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(mt)}function jt(H){return p!==H?(i.useProgram(H),p=H,!0):!1}const oe={[ks]:i.FUNC_ADD,[j0]:i.FUNC_SUBTRACT,[Z0]:i.FUNC_REVERSE_SUBTRACT};oe[K0]=i.MIN,oe[J0]=i.MAX;const z={[Q0]:i.ZERO,[td]:i.ONE,[ed]:i.SRC_COLOR,[pl]:i.SRC_ALPHA,[ad]:i.SRC_ALPHA_SATURATE,[rd]:i.DST_COLOR,[id]:i.DST_ALPHA,[nd]:i.ONE_MINUS_SRC_COLOR,[ml]:i.ONE_MINUS_SRC_ALPHA,[od]:i.ONE_MINUS_DST_COLOR,[sd]:i.ONE_MINUS_DST_ALPHA,[cd]:i.CONSTANT_COLOR,[ld]:i.ONE_MINUS_CONSTANT_COLOR,[ud]:i.CONSTANT_ALPHA,[hd]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(H,ht,mt,wt,lt,it,Dt,$t,pe,ue){if(H===Gi){v===!0&&(xt(i.BLEND),v=!1);return}if(v===!1&&(et(i.BLEND),v=!0),H!==Y0){if(H!==g||ue!==E){if((m!==ks||x!==ks)&&(i.blendEquation(i.FUNC_ADD),m=ks,x=ks),ue)switch(H){case Dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFunc(i.ONE,i.ONE);break;case Zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ku:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ku:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,y=null,b=null,S=null,A.set(0,0,0),C=0,g=H,E=ue}return}lt=lt||ht,it=it||mt,Dt=Dt||wt,(ht!==m||lt!==x)&&(i.blendEquationSeparate(oe[ht],oe[lt]),m=ht,x=lt),(mt!==_||wt!==y||it!==b||Dt!==S)&&(i.blendFuncSeparate(z[mt],z[wt],z[it],z[Dt]),_=mt,y=wt,b=it,S=Dt),($t.equals(A)===!1||pe!==C)&&(i.blendColor($t.r,$t.g,$t.b,pe),A.copy($t),C=pe),g=H,E=!1}function Vt(H,ht){H.side===Me?xt(i.CULL_FACE):et(i.CULL_FACE);let mt=H.side===Sn;ht&&(mt=!mt),Bt(mt),H.blending===Dr&&H.transparent===!1?ie(Gi):ie(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const wt=H.stencilWrite;a.setTest(wt),wt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),yt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(H){w!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),w=H)}function at(H){H!==q0?(et(i.CULL_FACE),H!==T&&(H===ju?i.cullFace(i.BACK):H===$0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),T=H}function ae(H){H!==M&&(O&&i.lineWidth(H),M=H)}function yt(H,ht,mt){H?(et(i.POLYGON_OFFSET_FILL),(R!==ht||L!==mt)&&(i.polygonOffset(ht,mt),R=ht,L=mt)):xt(i.POLYGON_OFFSET_FILL)}function kt(H){H?et(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function Ee(H){H===void 0&&(H=i.TEXTURE0+I-1),Y!==H&&(i.activeTexture(H),Y=H)}function xe(H,ht,mt){mt===void 0&&(Y===null?mt=i.TEXTURE0+I-1:mt=Y);let wt=B[mt];wt===void 0&&(wt={type:void 0,texture:void 0},B[mt]=wt),(wt.type!==H||wt.texture!==ht)&&(Y!==mt&&(i.activeTexture(mt),Y=mt),i.bindTexture(H,ht||j[H]),wt.type=H,wt.texture=ht)}function N(){const H=B[Y];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function P(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function J(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pt(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function It(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function zt(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(H){Ot.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Ot.copy(H))}function Ht(H){Pt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Pt.copy(H))}function Ut(H,ht){let mt=l.get(ht);mt===void 0&&(mt=new WeakMap,l.set(ht,mt));let wt=mt.get(H);wt===void 0&&(wt=i.getUniformBlockIndex(ht,H.name),mt.set(H,wt))}function gt(H,ht){const wt=l.get(ht).get(H);c.get(ht)!==wt&&(i.uniformBlockBinding(ht,wt,H.__bindingPointIndex),c.set(ht,wt))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Y=null,B={},h={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,_=null,y=null,x=null,b=null,S=null,A=new ut(0,0,0),C=0,E=!1,w=null,T=null,M=null,R=null,L=null,Ot.set(0,0,i.canvas.width,i.canvas.height),Pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:xt,bindFramebuffer:Ft,drawBuffers:Lt,useProgram:jt,setBlending:ie,setMaterial:Vt,setFlipSided:Bt,setCullFace:at,setLineWidth:ae,setPolygonOffset:yt,setScissorTest:kt,activeTexture:Ee,bindTexture:xe,unbindTexture:N,compressedTexImage2D:P,compressedTexImage3D:q,texImage2D:zt,texImage3D:ct,updateUBOMapping:Ut,uniformBlockBinding:gt,texStorage2D:pt,texStorage3D:It,texSubImage2D:J,texSubImage3D:ot,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ct,scissor:Mt,viewport:Ht,reset:qt}}function Tv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _t,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,P){return d?new OffscreenCanvas(N,P):Oo("canvas")}function v(N,P,q){let J=1;const ot=xe(N);if((ot.width>q||ot.height>q)&&(J=q/Math.max(ot.width,ot.height)),J<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const Q=Math.floor(J*ot.width),Ct=Math.floor(J*ot.height);h===void 0&&(h=p(Q,Ct));const pt=P?p(Q,Ct):h;return pt.width=Q,pt.height=Ct,pt.getContext("2d").drawImage(N,0,0,Q,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Q+"x"+Ct+")."),pt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),N;return N}function g(N){return N.generateMipmaps}function m(N){i.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(N,P,q,J,ot=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Q=P;if(P===i.RED&&(q===i.FLOAT&&(Q=i.R32F),q===i.HALF_FLOAT&&(Q=i.R16F),q===i.UNSIGNED_BYTE&&(Q=i.R8)),P===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.R8UI),q===i.UNSIGNED_SHORT&&(Q=i.R16UI),q===i.UNSIGNED_INT&&(Q=i.R32UI),q===i.BYTE&&(Q=i.R8I),q===i.SHORT&&(Q=i.R16I),q===i.INT&&(Q=i.R32I)),P===i.RG&&(q===i.FLOAT&&(Q=i.RG32F),q===i.HALF_FLOAT&&(Q=i.RG16F),q===i.UNSIGNED_BYTE&&(Q=i.RG8)),P===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RG8UI),q===i.UNSIGNED_SHORT&&(Q=i.RG16UI),q===i.UNSIGNED_INT&&(Q=i.RG32UI),q===i.BYTE&&(Q=i.RG8I),q===i.SHORT&&(Q=i.RG16I),q===i.INT&&(Q=i.RG32I)),P===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),q===i.UNSIGNED_INT&&(Q=i.RGB32UI),q===i.BYTE&&(Q=i.RGB8I),q===i.SHORT&&(Q=i.RGB16I),q===i.INT&&(Q=i.RGB32I)),P===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),q===i.UNSIGNED_INT&&(Q=i.RGBA32UI),q===i.BYTE&&(Q=i.RGBA8I),q===i.SHORT&&(Q=i.RGBA16I),q===i.INT&&(Q=i.RGBA32I)),P===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),P===i.RGBA){const Ct=ot?rc:fe.getTransfer(J);q===i.FLOAT&&(Q=i.RGBA32F),q===i.HALF_FLOAT&&(Q=i.RGBA16F),q===i.UNSIGNED_BYTE&&(Q=Ct===_e?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(N,P){let q;return N?P===null||P===Zs||P===Io?q=i.DEPTH24_STENCIL8:P===Si?q=i.DEPTH32F_STENCIL8:P===Do&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Zs||P===Io?q=i.DEPTH_COMPONENT24:P===Si?q=i.DEPTH_COMPONENT32F:P===Do&&(q=i.DEPTH_COMPONENT16),q}function b(N,P){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Hn&&N.minFilter!==oi?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function S(N){const P=N.target;P.removeEventListener("dispose",S),C(P),P.isVideoTexture&&u.delete(P)}function A(N){const P=N.target;P.removeEventListener("dispose",A),w(P)}function C(N){const P=n.get(N);if(P.__webglInit===void 0)return;const q=N.source,J=f.get(q);if(J){const ot=J[P.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&E(N),Object.keys(J).length===0&&f.delete(q)}n.remove(N)}function E(N){const P=n.get(N);i.deleteTexture(P.__webglTexture);const q=N.source,J=f.get(q);delete J[P.__cacheKey],o.memory.textures--}function w(N){const P=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(P.__webglFramebuffer[J]))for(let ot=0;ot<P.__webglFramebuffer[J].length;ot++)i.deleteFramebuffer(P.__webglFramebuffer[J][ot]);else i.deleteFramebuffer(P.__webglFramebuffer[J]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[J])}else{if(Array.isArray(P.__webglFramebuffer))for(let J=0;J<P.__webglFramebuffer.length;J++)i.deleteFramebuffer(P.__webglFramebuffer[J]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let J=0;J<P.__webglColorRenderbuffer.length;J++)P.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[J]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const q=N.textures;for(let J=0,ot=q.length;J<ot;J++){const Q=n.get(q[J]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(q[J])}n.remove(N)}let T=0;function M(){T=0}function R(){const N=T;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),T+=1,N}function L(N){const P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function I(N,P){const q=n.get(N);if(N.isVideoTexture&&kt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&q.__version!==N.version){const J=N.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(q,N,P);return}}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+P)}function O(N,P){const q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){j(q,N,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+P)}function V(N,P){const q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){j(q,N,P);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+P)}function k(N,P){const q=n.get(N);if(N.version>0&&q.__version!==N.version){et(q,N,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+P)}const Y={[Vr]:i.REPEAT,[Gs]:i.CLAMP_TO_EDGE,[wl]:i.MIRRORED_REPEAT},B={[Hn]:i.NEAREST,[Md]:i.NEAREST_MIPMAP_NEAREST,[oa]:i.NEAREST_MIPMAP_LINEAR,[oi]:i.LINEAR,[wc]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},G={[Ed]:i.NEVER,[Pd]:i.ALWAYS,[wd]:i.LESS,[Lf]:i.LEQUAL,[Td]:i.EQUAL,[Rd]:i.GEQUAL,[Ad]:i.GREATER,[Cd]:i.NOTEQUAL};function rt(N,P){if(P.type===Si&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===oi||P.magFilter===wc||P.magFilter===oa||P.magFilter===ms||P.minFilter===oi||P.minFilter===wc||P.minFilter===oa||P.minFilter===ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Y[P.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Y[P.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Y[P.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,B[P.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,B[P.minFilter]),P.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,G[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Hn||P.minFilter!==oa&&P.minFilter!==ms||P.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Ot(N,P){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",S));const J=P.source;let ot=f.get(J);ot===void 0&&(ot={},f.set(J,ot));const Q=L(P);if(Q!==N.__cacheKey){ot[Q]===void 0&&(ot[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ot[Q].usedTimes++;const Ct=ot[N.__cacheKey];Ct!==void 0&&(ot[N.__cacheKey].usedTimes--,Ct.usedTimes===0&&E(P)),N.__cacheKey=Q,N.__webglTexture=ot[Q].texture}return q}function Pt(N,P,q){return Math.floor(Math.floor(N/q)/P)}function dt(N,P,q,J){const Q=N.updateRanges;if(Q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,q,J,P.data);else{Q.sort((ct,Mt)=>ct.start-Mt.start);let Ct=0;for(let ct=1;ct<Q.length;ct++){const Mt=Q[Ct],Ht=Q[ct],Ut=Mt.start+Mt.count,gt=Pt(Ht.start,P.width,4),qt=Pt(Mt.start,P.width,4);Ht.start<=Ut+1&&gt===qt&&Pt(Ht.start+Ht.count-1,P.width,4)===gt?Mt.count=Math.max(Mt.count,Ht.start+Ht.count-Mt.start):(++Ct,Q[Ct]=Ht)}Q.length=Ct+1;const pt=i.getParameter(i.UNPACK_ROW_LENGTH),It=i.getParameter(i.UNPACK_SKIP_PIXELS),zt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let ct=0,Mt=Q.length;ct<Mt;ct++){const Ht=Q[ct],Ut=Math.floor(Ht.start/4),gt=Math.ceil(Ht.count/4),qt=Ut%P.width,H=Math.floor(Ut/P.width),ht=gt,mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),e.texSubImage2D(i.TEXTURE_2D,0,qt,H,ht,mt,q,J,P.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,It),i.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function j(N,P,q){let J=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(J=i.TEXTURE_3D);const ot=Ot(N,P),Q=P.source;e.bindTexture(J,N.__webglTexture,i.TEXTURE0+q);const Ct=n.get(Q);if(Q.version!==Ct.__version||ot===!0){e.activeTexture(i.TEXTURE0+q);const pt=fe.getPrimaries(fe.workingColorSpace),It=P.colorSpace===fs?null:fe.getPrimaries(P.colorSpace),zt=P.colorSpace===fs||pt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let ct=v(P.image,!1,s.maxTextureSize);ct=Ee(P,ct);const Mt=r.convert(P.format,P.colorSpace),Ht=r.convert(P.type);let Ut=y(P.internalFormat,Mt,Ht,P.colorSpace,P.isVideoTexture);rt(J,P);let gt;const qt=P.mipmaps,H=P.isVideoTexture!==!0,ht=Ct.__version===void 0||ot===!0,mt=Q.dataReady,wt=b(P,ct);if(P.isDepthTexture)Ut=x(P.format===No,P.type),ht&&(H?e.texStorage2D(i.TEXTURE_2D,1,Ut,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Ut,ct.width,ct.height,0,Mt,Ht,null));else if(P.isDataTexture)if(qt.length>0){H&&ht&&e.texStorage2D(i.TEXTURE_2D,wt,Ut,qt[0].width,qt[0].height);for(let lt=0,it=qt.length;lt<it;lt++)gt=qt[lt],H?mt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,gt.width,gt.height,Mt,Ht,gt.data):e.texImage2D(i.TEXTURE_2D,lt,Ut,gt.width,gt.height,0,Mt,Ht,gt.data);P.generateMipmaps=!1}else H?(ht&&e.texStorage2D(i.TEXTURE_2D,wt,Ut,ct.width,ct.height),mt&&dt(P,ct,Mt,Ht)):e.texImage2D(i.TEXTURE_2D,0,Ut,ct.width,ct.height,0,Mt,Ht,ct.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){H&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Ut,qt[0].width,qt[0].height,ct.depth);for(let lt=0,it=qt.length;lt<it;lt++)if(gt=qt[lt],P.format!==ai)if(Mt!==null)if(H){if(mt)if(P.layerUpdates.size>0){const Dt=Lh(gt.width,gt.height,P.format,P.type);for(const $t of P.layerUpdates){const pe=gt.data.subarray($t*Dt/gt.data.BYTES_PER_ELEMENT,($t+1)*Dt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,$t,gt.width,gt.height,1,Mt,pe)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,gt.width,gt.height,ct.depth,Mt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,Ut,gt.width,gt.height,ct.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,gt.width,gt.height,ct.depth,Mt,Ht,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,Ut,gt.width,gt.height,ct.depth,0,Mt,Ht,gt.data)}else{H&&ht&&e.texStorage2D(i.TEXTURE_2D,wt,Ut,qt[0].width,qt[0].height);for(let lt=0,it=qt.length;lt<it;lt++)gt=qt[lt],P.format!==ai?Mt!==null?H?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,gt.width,gt.height,Mt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,Ut,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?mt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,gt.width,gt.height,Mt,Ht,gt.data):e.texImage2D(i.TEXTURE_2D,lt,Ut,gt.width,gt.height,0,Mt,Ht,gt.data)}else if(P.isDataArrayTexture)if(H){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Ut,ct.width,ct.height,ct.depth),mt)if(P.layerUpdates.size>0){const lt=Lh(ct.width,ct.height,P.format,P.type);for(const it of P.layerUpdates){const Dt=ct.data.subarray(it*lt/ct.data.BYTES_PER_ELEMENT,(it+1)*lt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ct.width,ct.height,1,Mt,Ht,Dt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Mt,Ht,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,ct.width,ct.height,ct.depth,0,Mt,Ht,ct.data);else if(P.isData3DTexture)H?(ht&&e.texStorage3D(i.TEXTURE_3D,wt,Ut,ct.width,ct.height,ct.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Mt,Ht,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,ct.width,ct.height,ct.depth,0,Mt,Ht,ct.data);else if(P.isFramebufferTexture){if(ht)if(H)e.texStorage2D(i.TEXTURE_2D,wt,Ut,ct.width,ct.height);else{let lt=ct.width,it=ct.height;for(let Dt=0;Dt<wt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,Ut,lt,it,0,Mt,Ht,null),lt>>=1,it>>=1}}else if(qt.length>0){if(H&&ht){const lt=xe(qt[0]);e.texStorage2D(i.TEXTURE_2D,wt,Ut,lt.width,lt.height)}for(let lt=0,it=qt.length;lt<it;lt++)gt=qt[lt],H?mt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Mt,Ht,gt):e.texImage2D(i.TEXTURE_2D,lt,Ut,Mt,Ht,gt);P.generateMipmaps=!1}else if(H){if(ht){const lt=xe(ct);e.texStorage2D(i.TEXTURE_2D,wt,Ut,lt.width,lt.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Ht,ct)}else e.texImage2D(i.TEXTURE_2D,0,Ut,Mt,Ht,ct);g(P)&&m(J),Ct.__version=Q.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function et(N,P,q){if(P.image.length!==6)return;const J=Ot(N,P),ot=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+q);const Q=n.get(ot);if(ot.version!==Q.__version||J===!0){e.activeTexture(i.TEXTURE0+q);const Ct=fe.getPrimaries(fe.workingColorSpace),pt=P.colorSpace===fs?null:fe.getPrimaries(P.colorSpace),It=P.colorSpace===fs||Ct===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const zt=P.isCompressedTexture||P.image[0].isCompressedTexture,ct=P.image[0]&&P.image[0].isDataTexture,Mt=[];for(let it=0;it<6;it++)!zt&&!ct?Mt[it]=v(P.image[it],!0,s.maxCubemapSize):Mt[it]=ct?P.image[it].image:P.image[it],Mt[it]=Ee(P,Mt[it]);const Ht=Mt[0],Ut=r.convert(P.format,P.colorSpace),gt=r.convert(P.type),qt=y(P.internalFormat,Ut,gt,P.colorSpace),H=P.isVideoTexture!==!0,ht=Q.__version===void 0||J===!0,mt=ot.dataReady;let wt=b(P,Ht);rt(i.TEXTURE_CUBE_MAP,P);let lt;if(zt){H&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,qt,Ht.width,Ht.height);for(let it=0;it<6;it++){lt=Mt[it].mipmaps;for(let Dt=0;Dt<lt.length;Dt++){const $t=lt[Dt];P.format!==ai?Ut!==null?H?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt,0,0,$t.width,$t.height,Ut,$t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt,qt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt,0,0,$t.width,$t.height,Ut,gt,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt,qt,$t.width,$t.height,0,Ut,gt,$t.data)}}}else{if(lt=P.mipmaps,H&&ht){lt.length>0&&wt++;const it=xe(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,qt,it.width,it.height)}for(let it=0;it<6;it++)if(ct){H?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Mt[it].width,Mt[it].height,Ut,gt,Mt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,qt,Mt[it].width,Mt[it].height,0,Ut,gt,Mt[it].data);for(let Dt=0;Dt<lt.length;Dt++){const pe=lt[Dt].image[it].image;H?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt+1,0,0,pe.width,pe.height,Ut,gt,pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt+1,qt,pe.width,pe.height,0,Ut,gt,pe.data)}}else{H?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ut,gt,Mt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,qt,Ut,gt,Mt[it]);for(let Dt=0;Dt<lt.length;Dt++){const $t=lt[Dt];H?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt+1,0,0,Ut,gt,$t.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt+1,qt,Ut,gt,$t.image[it])}}}g(P)&&m(i.TEXTURE_CUBE_MAP),Q.__version=ot.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function xt(N,P,q,J,ot,Q){const Ct=r.convert(q.format,q.colorSpace),pt=r.convert(q.type),It=y(q.internalFormat,Ct,pt,q.colorSpace),zt=n.get(P),ct=n.get(q);if(ct.__renderTarget=P,!zt.__hasExternalTextures){const Mt=Math.max(1,P.width>>Q),Ht=Math.max(1,P.height>>Q);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,Q,It,Mt,Ht,P.depth,0,Ct,pt,null):e.texImage2D(ot,Q,It,Mt,Ht,0,Ct,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),yt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ot,ct.__webglTexture,0,ae(P)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ot,ct.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(N,P,q){if(i.bindRenderbuffer(i.RENDERBUFFER,N),P.depthBuffer){const J=P.depthTexture,ot=J&&J.isDepthTexture?J.type:null,Q=x(P.stencilBuffer,ot),Ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=ae(P);yt(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,Q,P.width,P.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,Q,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Q,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,N)}else{const J=P.textures;for(let ot=0;ot<J.length;ot++){const Q=J[ot],Ct=r.convert(Q.format,Q.colorSpace),pt=r.convert(Q.type),It=y(Q.internalFormat,Ct,pt,Q.colorSpace),zt=ae(P);q&&yt(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,It,P.width,P.height):yt(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,It,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,It,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(P.depthTexture);J.__renderTarget=P,(!J.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),I(P.depthTexture,0);const ot=J.__webglTexture,Q=ae(P);if(P.depthTexture.format===Uo)yt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(P.depthTexture.format===No)yt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function jt(N){const P=n.get(N),q=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){const J=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),J){const ot=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,J.removeEventListener("dispose",ot)};J.addEventListener("dispose",ot),P.__depthDisposeCallback=ot}P.__boundDepthTexture=J}if(N.depthTexture&&!P.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const J=N.texture.mipmaps;J&&J.length>0?Lt(P.__webglFramebuffer[0],N):Lt(P.__webglFramebuffer,N)}else if(q){P.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[J]),P.__webglDepthbuffer[J]===void 0)P.__webglDepthbuffer[J]=i.createRenderbuffer(),Ft(P.__webglDepthbuffer[J],N,!1);else{const ot=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=P.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,Q)}}else{const J=N.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),Ft(P.__webglDepthbuffer,N,!1);else{const ot=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,Q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(N,P,q){const J=n.get(N);P!==void 0&&xt(J.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&jt(N)}function z(N){const P=N.texture,q=n.get(N),J=n.get(P);N.addEventListener("dispose",A);const ot=N.textures,Q=N.isWebGLCubeRenderTarget===!0,Ct=ot.length>1;if(Ct||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=P.version,o.memory.textures++),Q){q.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(P.mipmaps&&P.mipmaps.length>0){q.__webglFramebuffer[pt]=[];for(let It=0;It<P.mipmaps.length;It++)q.__webglFramebuffer[pt][It]=i.createFramebuffer()}else q.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){q.__webglFramebuffer=[];for(let pt=0;pt<P.mipmaps.length;pt++)q.__webglFramebuffer[pt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let pt=0,It=ot.length;pt<It;pt++){const zt=n.get(ot[pt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&yt(N)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let pt=0;pt<ot.length;pt++){const It=ot[pt];q.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[pt]);const zt=r.convert(It.format,It.colorSpace),ct=r.convert(It.type),Mt=y(It.internalFormat,zt,ct,It.colorSpace,N.isXRRenderTarget===!0),Ht=ae(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,Mt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,q.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(q.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),rt(i.TEXTURE_CUBE_MAP,P);for(let pt=0;pt<6;pt++)if(P.mipmaps&&P.mipmaps.length>0)for(let It=0;It<P.mipmaps.length;It++)xt(q.__webglFramebuffer[pt][It],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It);else xt(q.__webglFramebuffer[pt],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(P)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let pt=0,It=ot.length;pt<It;pt++){const zt=ot[pt],ct=n.get(zt);let Mt=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Mt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,ct.__webglTexture),rt(Mt,zt),xt(q.__webglFramebuffer,N,zt,i.COLOR_ATTACHMENT0+pt,Mt,0),g(zt)&&m(Mt)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(pt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,J.__webglTexture),rt(pt,P),P.mipmaps&&P.mipmaps.length>0)for(let It=0;It<P.mipmaps.length;It++)xt(q.__webglFramebuffer[It],N,P,i.COLOR_ATTACHMENT0,pt,It);else xt(q.__webglFramebuffer,N,P,i.COLOR_ATTACHMENT0,pt,0);g(P)&&m(pt),e.unbindTexture()}N.depthBuffer&&jt(N)}function ie(N){const P=N.textures;for(let q=0,J=P.length;q<J;q++){const ot=P[q];if(g(ot)){const Q=_(N),Ct=n.get(ot).__webglTexture;e.bindTexture(Q,Ct),m(Q),e.unbindTexture()}}}const Vt=[],Bt=[];function at(N){if(N.samples>0){if(yt(N)===!1){const P=N.textures,q=N.width,J=N.height;let ot=i.COLOR_BUFFER_BIT;const Q=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(N),pt=P.length>1;if(pt)for(let zt=0;zt<P.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);const It=N.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let zt=0;zt<P.length;zt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[zt]);const ct=n.get(P[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ct,0)}i.blitFramebuffer(0,0,q,J,0,0,q,J,ot,i.NEAREST),c===!0&&(Vt.length=0,Bt.length=0,Vt.push(i.COLOR_ATTACHMENT0+zt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Vt.push(Q),Bt.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Bt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let zt=0;zt<P.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[zt]);const ct=n.get(P[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const P=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function ae(N){return Math.min(s.maxSamples,N.samples)}function yt(N){const P=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function kt(N){const P=o.render.frame;u.get(N)!==P&&(u.set(N,P),N.update())}function Ee(N,P){const q=N.colorSpace,J=N.format,ot=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==Gr&&q!==fs&&(fe.getTransfer(q)===_e?(J!==ai||ot!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),P}function xe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=M,this.setTexture2D=I,this.setTexture2DArray=O,this.setTexture3D=V,this.setTextureCube=k,this.rebindTextures=oe,this.setupRenderTarget=z,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=yt}function Av(i,t){function e(n,s=fs){let r;const o=fe.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===gu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bf)return i.BYTE;if(n===Ef)return i.SHORT;if(n===Do)return i.UNSIGNED_SHORT;if(n===mu)return i.INT;if(n===Zs)return i.UNSIGNED_INT;if(n===Si)return i.FLOAT;if(n===Qs)return i.HALF_FLOAT;if(n===Af)return i.ALPHA;if(n===Cf)return i.RGB;if(n===ai)return i.RGBA;if(n===Uo)return i.DEPTH_COMPONENT;if(n===No)return i.DEPTH_STENCIL;if(n===_u)return i.RED;if(n===xu)return i.RED_INTEGER;if(n===Rf)return i.RG;if(n===yu)return i.RG_INTEGER;if(n===Mu)return i.RGBA_INTEGER;if(n===Ka||n===Ja||n===Qa||n===tc)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===Al||n===Cl||n===Rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Ll)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Il||n===Ul||n===Nl||n===Fl||n===zl||n===Ol||n===Bl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Il)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Yl||n===jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zl||n===Kl||n===Jl||n===Ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Io?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rv=`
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

}`;class Pv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Xf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Te({vertexShader:Cv,fragmentShader:Rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lv extends Yr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",g=new Pv,m={},_=e.getContextAttributes();let y=null,x=null;const b=[],S=[],A=new _t;let C=null;const E=new _n;E.viewport=new me;const w=new _n;w.viewport=new me;const T=[E,w],M=new jp;let R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let et=b[j];return et===void 0&&(et=new qc,b[j]=et),et.getTargetRaySpace()},this.getControllerGrip=function(j){let et=b[j];return et===void 0&&(et=new qc,b[j]=et),et.getGripSpace()},this.getHand=function(j){let et=b[j];return et===void 0&&(et=new qc,b[j]=et),et.getHandSpace()};function I(j){const et=S.indexOf(j.inputSource);if(et===-1)return;const xt=b[et];xt!==void 0&&(xt.update(j.inputSource,j.frame,l||o),xt.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",V);for(let j=0;j<b.length;j++){const et=S[j];et!==null&&(S[j]=null,b[j].disconnect(et))}R=null,L=null,g.reset();for(const j in m)delete m[j];t.setRenderTarget(y),d=null,f=null,h=null,s=null,x=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",O),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Ft=null,Lt=null;_.depth&&(Lt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=_.stencil?No:Uo,Ft=_.stencil?Io:Zs);const jt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(jt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new hi(f.textureWidth,f.textureHeight,{format:ai,type:ui,depthTexture:new Wf(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const xt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new hi(d.framebufferWidth,d.framebufferHeight,{format:ai,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(j){for(let et=0;et<j.removed.length;et++){const xt=j.removed[et],Ft=S.indexOf(xt);Ft>=0&&(S[Ft]=null,b[Ft].disconnect(xt))}for(let et=0;et<j.added.length;et++){const xt=j.added[et];let Ft=S.indexOf(xt);if(Ft===-1){for(let jt=0;jt<b.length;jt++)if(jt>=S.length){S.push(xt),Ft=jt;break}else if(S[jt]===null){S[jt]=xt,Ft=jt;break}if(Ft===-1)break}const Lt=b[Ft];Lt&&Lt.connect(xt)}}const k=new U,Y=new U;function B(j,et,xt){k.setFromMatrixPosition(et.matrixWorld),Y.setFromMatrixPosition(xt.matrixWorld);const Ft=k.distanceTo(Y),Lt=et.projectionMatrix.elements,jt=xt.projectionMatrix.elements,oe=Lt[14]/(Lt[10]-1),z=Lt[14]/(Lt[10]+1),ie=(Lt[9]+1)/Lt[5],Vt=(Lt[9]-1)/Lt[5],Bt=(Lt[8]-1)/Lt[0],at=(jt[8]+1)/jt[0],ae=oe*Bt,yt=oe*at,kt=Ft/(-Bt+at),Ee=kt*-Bt;if(et.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ee),j.translateZ(kt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Lt[10]===-1)j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const xe=oe+kt,N=z+kt,P=ae-Ee,q=yt+(Ft-Ee),J=ie*z/N*xe,ot=Vt*z/N*xe;j.projectionMatrix.makePerspective(P,q,J,ot,xe,N),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function G(j,et){et===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(et.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let et=j.near,xt=j.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),M.near=w.near=E.near=et,M.far=w.far=E.far=xt,(R!==M.near||L!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,L=M.far),M.layers.mask=j.layers.mask|6,E.layers.mask=M.layers.mask&3,w.layers.mask=M.layers.mask&5;const Ft=j.parent,Lt=M.cameras;G(M,Ft);for(let jt=0;jt<Lt.length;jt++)G(Lt[jt],Ft);Lt.length===2?B(M,E,w):M.projectionMatrix.copy(E.projectionMatrix),rt(j,M,Ft)};function rt(j,et,xt){xt===null?j.matrix.copy(et.matrixWorld):(j.matrix.copy(xt.matrixWorld),j.matrix.invert(),j.matrix.multiply(et.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=zo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)},this.getCameraTexture=function(j){return m[j]};let Ot=null;function Pt(j,et){if(u=et.getViewerPose(l||o),p=et,u!==null){const xt=u.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Ft=!1;xt.length!==M.cameras.length&&(M.cameras.length=0,Ft=!0);for(let z=0;z<xt.length;z++){const ie=xt[z];let Vt=null;if(d!==null)Vt=d.getViewport(ie);else{const at=h.getViewSubImage(f,ie);Vt=at.viewport,z===0&&(t.setRenderTargetTextures(x,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(x))}let Bt=T[z];Bt===void 0&&(Bt=new _n,Bt.layers.enable(z),Bt.viewport=new me,T[z]=Bt),Bt.matrix.fromArray(ie.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(ie.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),z===0&&(M.matrix.copy(Bt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Ft===!0&&M.cameras.push(Bt)}const Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const z=h.getDepthInformation(xt[0]);z&&z.isValid&&z.texture&&g.init(z,s.renderState)}if(Lt&&Lt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let z=0;z<xt.length;z++){const ie=xt[z].camera;if(ie){let Vt=m[ie];Vt||(Vt=new Xf,m[ie]=Vt);const Bt=h.getCameraImage(ie);Vt.sourceTexture=Bt}}}}for(let xt=0;xt<b.length;xt++){const Ft=S[xt],Lt=b[xt];Ft!==null&&Lt!==void 0&&Lt.update(Ft,et,l||o)}Ot&&Ot(j,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),p=null}const dt=new Kf;dt.setAnimationLoop(Pt),this.setAnimationLoop=function(j){Ot=j},this.dispose=function(){}}}const Ds=new fi,Dv=new ce;function Iv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Of(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,_,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const _=t.get(m),y=_.envMap,x=_.envMapRotation;y&&(g.envMap.value=y,Ds.copy(x),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),g.envMapRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(Ds)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Uv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){const x=y.program;n.uniformBlockBinding(_,x)}function l(_,y){let x=s[_.id];x===void 0&&(p(_),x=u(_),s[_.id]=x,_.addEventListener("dispose",g));const b=y.program;n.updateUBOMapping(_,b);const S=t.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function u(_){const y=h();_.__bindingPointIndex=y;const x=i.createBuffer(),b=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=s[_.id],x=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,A=x.length;S<A;S++){const C=Array.isArray(x[S])?x[S]:[x[S]];for(let E=0,w=C.length;E<w;E++){const T=C[E];if(d(T,S,E,b)===!0){const M=T.__offset,R=Array.isArray(T.value)?T.value:[T.value];let L=0;for(let I=0;I<R.length;I++){const O=R[I],V=v(O);typeof O=="number"||typeof O=="boolean"?(T.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,M+L,T.__data)):O.isMatrix3?(T.__data[0]=O.elements[0],T.__data[1]=O.elements[1],T.__data[2]=O.elements[2],T.__data[3]=0,T.__data[4]=O.elements[3],T.__data[5]=O.elements[4],T.__data[6]=O.elements[5],T.__data[7]=0,T.__data[8]=O.elements[6],T.__data[9]=O.elements[7],T.__data[10]=O.elements[8],T.__data[11]=0):(O.toArray(T.__data,L),L+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,M,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,y,x,b){const S=_.value,A=y+"_"+x;if(b[A]===void 0)return typeof S=="number"||typeof S=="boolean"?b[A]=S:b[A]=S.clone(),!0;{const C=b[A];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return b[A]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function p(_){const y=_.uniforms;let x=0;const b=16;for(let A=0,C=y.length;A<C;A++){const E=Array.isArray(y[A])?y[A]:[y[A]];for(let w=0,T=E.length;w<T;w++){const M=E[w],R=Array.isArray(M.value)?M.value:[M.value];for(let L=0,I=R.length;L<I;L++){const O=R[L],V=v(O),k=x%b,Y=k%V.boundary,B=k+Y;x+=Y,B!==0&&b-B<V.storage&&(x+=b-B),M.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),M.__offset=x,x+=V.storage}}}const S=x%b;return S>0&&(x+=b-S),_.__size=x,_.__cache={},this}function v(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){const y=_.target;y.removeEventListener("dispose",g);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class Nv{constructor(t={}){const{canvas:e=$d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let b=!1;this._outputColorSpace=An;let S=0,A=0,C=null,E=-1,w=null;const T=new me,M=new me;let R=null;const L=new ut(0);let I=0,O=e.width,V=e.height,k=1,Y=null,B=null;const G=new me(0,0,O,V),rt=new me(0,0,O,V);let Ot=!1;const Pt=new Ru;let dt=!1,j=!1;const et=new ce,xt=new U,Ft=new me,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function oe(){return C===null?k:1}let z=n;function ie(D,W){return e.getContext(D,W)}try{const D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${du}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",lt,!1),z===null){const W="webgl2";if(z=ie(W,D),z===null)throw ie(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Vt,Bt,at,ae,yt,kt,Ee,xe,N,P,q,J,ot,Q,Ct,pt,It,zt,ct,Mt,Ht,Ut,gt,qt;function H(){Vt=new Xg(z),Vt.init(),Ut=new Av(z,Vt),Bt=new Og(z,Vt,t,Ut),at=new wv(z,Vt),Bt.reversedDepthBuffer&&f&&at.buffers.depth.setReversed(!0),ae=new Yg(z),yt=new fv,kt=new Tv(z,Vt,at,yt,Bt,Ut,ae),Ee=new kg(x),xe=new Wg(x),N=new tm(z),gt=new Fg(z,N),P=new qg(z,N,ae,gt),q=new Zg(z,P,N,ae),ct=new jg(z,Bt,kt),pt=new Bg(yt),J=new hv(x,Ee,xe,Vt,Bt,gt,pt),ot=new Iv(x,yt),Q=new pv,Ct=new yv(Vt),zt=new Ng(x,Ee,xe,at,q,d,c),It=new bv(x,q,Bt),qt=new Uv(z,ae,Bt,at),Mt=new zg(z,Vt,ae),Ht=new $g(z,Vt,ae),ae.programs=J.programs,x.capabilities=Bt,x.extensions=Vt,x.properties=yt,x.renderLists=Q,x.shadowMap=It,x.state=at,x.info=ae}H();const ht=new Lv(x,z);this.xr=ht,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const D=Vt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Vt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(D){D!==void 0&&(k=D,this.setSize(O,V,!1))},this.getSize=function(D){return D.set(O,V)},this.setSize=function(D,W,Z=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=D,V=W,e.width=Math.floor(D*k),e.height=Math.floor(W*k),Z===!0&&(e.style.width=D+"px",e.style.height=W+"px"),this.setViewport(0,0,D,W)},this.getDrawingBufferSize=function(D){return D.set(O*k,V*k).floor()},this.setDrawingBufferSize=function(D,W,Z){O=D,V=W,k=Z,e.width=Math.floor(D*Z),e.height=Math.floor(W*Z),this.setViewport(0,0,D,W)},this.getCurrentViewport=function(D){return D.copy(T)},this.getViewport=function(D){return D.copy(G)},this.setViewport=function(D,W,Z,K){D.isVector4?G.set(D.x,D.y,D.z,D.w):G.set(D,W,Z,K),at.viewport(T.copy(G).multiplyScalar(k).round())},this.getScissor=function(D){return D.copy(rt)},this.setScissor=function(D,W,Z,K){D.isVector4?rt.set(D.x,D.y,D.z,D.w):rt.set(D,W,Z,K),at.scissor(M.copy(rt).multiplyScalar(k).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(D){at.setScissorTest(Ot=D)},this.setOpaqueSort=function(D){Y=D},this.setTransparentSort=function(D){B=D},this.getClearColor=function(D){return D.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(D=!0,W=!0,Z=!0){let K=0;if(D){let X=!1;if(C!==null){const ft=C.texture.format;X=ft===Mu||ft===yu||ft===xu}if(X){const ft=C.texture.type,bt=ft===ui||ft===Zs||ft===Do||ft===Io||ft===gu||ft===vu,Nt=zt.getClearColor(),At=zt.getClearAlpha(),Xt=Nt.r,Yt=Nt.g,Gt=Nt.b;bt?(p[0]=Xt,p[1]=Yt,p[2]=Gt,p[3]=At,z.clearBufferuiv(z.COLOR,0,p)):(v[0]=Xt,v[1]=Yt,v[2]=Gt,v[3]=At,z.clearBufferiv(z.COLOR,0,v))}else K|=z.COLOR_BUFFER_BIT}W&&(K|=z.DEPTH_BUFFER_BIT),Z&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),zt.dispose(),Q.dispose(),Ct.dispose(),yt.dispose(),Ee.dispose(),xe.dispose(),q.dispose(),gt.dispose(),qt.dispose(),J.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Ln),ht.removeEventListener("sessionend",ea),Pi.stop()};function mt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const D=ae.autoReset,W=It.enabled,Z=It.autoUpdate,K=It.needsUpdate,X=It.type;H(),ae.autoReset=D,It.enabled=W,It.autoUpdate=Z,It.needsUpdate=K,It.type=X}function lt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function it(D){const W=D.target;W.removeEventListener("dispose",it),Dt(W)}function Dt(D){$t(D),yt.remove(D)}function $t(D){const W=yt.get(D).programs;W!==void 0&&(W.forEach(function(Z){J.releaseProgram(Z)}),D.isShaderMaterial&&J.releaseShaderCache(D))}this.renderBufferDirect=function(D,W,Z,K,X,ft){W===null&&(W=Lt);const bt=X.isMesh&&X.matrixWorld.determinant()<0,Nt=ia(D,W,Z,K,X);at.setMaterial(K,bt);let At=Z.index,Xt=1;if(K.wireframe===!0){if(At=P.getWireframeAttribute(Z),At===void 0)return;Xt=2}const Yt=Z.drawRange,Gt=Z.attributes.position;let se=Yt.start*Xt,ve=(Yt.start+Yt.count)*Xt;ft!==null&&(se=Math.max(se,ft.start*Xt),ve=Math.min(ve,(ft.start+ft.count)*Xt)),At!==null?(se=Math.max(se,0),ve=Math.min(ve,At.count)):Gt!=null&&(se=Math.max(se,0),ve=Math.min(ve,Gt.count));const Ne=ve-se;if(Ne<0||Ne===1/0)return;gt.setup(X,K,Nt,Z,At);let Se,ye=Mt;if(At!==null&&(Se=N.get(At),ye=Ht,ye.setIndex(Se)),X.isMesh)K.wireframe===!0?(at.setLineWidth(K.wireframeLinewidth*oe()),ye.setMode(z.LINES)):ye.setMode(z.TRIANGLES);else if(X.isLine){let Wt=K.linewidth;Wt===void 0&&(Wt=1),at.setLineWidth(Wt*oe()),X.isLineSegments?ye.setMode(z.LINES):X.isLineLoop?ye.setMode(z.LINE_LOOP):ye.setMode(z.LINE_STRIP)}else X.isPoints?ye.setMode(z.POINTS):X.isSprite&&ye.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Bo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))ye.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Wt=X._multiDrawStarts,Ae=X._multiDrawCounts,he=X._multiDrawCount,Dn=At?N.get(At).bytesPerElement:1,er=yt.get(K).currentProgram.getUniforms();for(let In=0;In<he;In++)er.setValue(z,"_gl_DrawID",In),ye.render(Wt[In]/Dn,Ae[In])}else if(X.isInstancedMesh)ye.renderInstances(se,Ne,X.count);else if(Z.isInstancedBufferGeometry){const Wt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ae=Math.min(Z.instanceCount,Wt);ye.renderInstances(se,Ne,Ae)}else ye.render(se,Ne)};function pe(D,W,Z){D.transparent===!0&&D.side===Me&&D.forceSinglePass===!1?(D.side=Sn,D.needsUpdate=!0,Zt(D,W,Z),D.side=Ms,D.needsUpdate=!0,Zt(D,W,Z),D.side=Me):Zt(D,W,Z)}this.compile=function(D,W,Z=null){Z===null&&(Z=D),m=Ct.get(Z),m.init(W),y.push(m),Z.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),D!==Z&&D.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();const K=new Set;return D.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ft=X.material;if(ft)if(Array.isArray(ft))for(let bt=0;bt<ft.length;bt++){const Nt=ft[bt];pe(Nt,Z,X),K.add(Nt)}else pe(ft,Z,X),K.add(ft)}),m=y.pop(),K},this.compileAsync=function(D,W,Z=null){const K=this.compile(D,W,Z);return new Promise(X=>{function ft(){if(K.forEach(function(bt){yt.get(bt).currentProgram.isReady()&&K.delete(bt)}),K.size===0){X(D);return}setTimeout(ft,10)}Vt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ue=null;function Qe(D){ue&&ue(D)}function Ln(){Pi.stop()}function ea(){Pi.start()}const Pi=new Kf;Pi.setAnimationLoop(Qe),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(D){ue=D,ht.setAnimationLoop(D),D===null?Pi.stop():Pi.start()},ht.addEventListener("sessionstart",Ln),ht.addEventListener("sessionend",ea),this.render=function(D,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(W),W=ht.getCamera()),D.isScene===!0&&D.onBeforeRender(x,D,W,C),m=Ct.get(D,y.length),m.init(W),y.push(m),et.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Pt.setFromProjectionMatrix(et,bi,W.reversedDepth),j=this.localClippingEnabled,dt=pt.init(this.clippingPlanes,j),g=Q.get(D,_.length),g.init(),_.push(g),ht.enabled===!0&&ht.isPresenting===!0){const ft=x.xr.getDepthSensingMesh();ft!==null&&to(ft,W,-1/0,x.sortObjects)}to(D,W,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(Y,B),jt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,jt&&zt.addToRenderList(g,D),this.info.render.frame++,dt===!0&&pt.beginShadows();const Z=m.state.shadowsArray;It.render(Z,D,W),dt===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=g.opaque,X=g.transmissive;if(m.setupLights(),W.isArrayCamera){const ft=W.cameras;if(X.length>0)for(let bt=0,Nt=ft.length;bt<Nt;bt++){const At=ft[bt];$(K,X,D,At)}jt&&zt.render(D);for(let bt=0,Nt=ft.length;bt<Nt;bt++){const At=ft[bt];na(g,D,At,At.viewport)}}else X.length>0&&$(K,X,D,W),jt&&zt.render(D),na(g,D,W);C!==null&&A===0&&(kt.updateMultisampleRenderTarget(C),kt.updateRenderTargetMipmap(C)),D.isScene===!0&&D.onAfterRender(x,D,W),gt.resetDefaultState(),E=-1,w=null,y.pop(),y.length>0?(m=y[y.length-1],dt===!0&&pt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function to(D,W,Z,K){if(D.visible===!1)return;if(D.layers.test(W.layers)){if(D.isGroup)Z=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(W);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Pt.intersectsSprite(D)){K&&Ft.setFromMatrixPosition(D.matrixWorld).applyMatrix4(et);const bt=q.update(D),Nt=D.material;Nt.visible&&g.push(D,bt,Nt,Z,Ft.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Pt.intersectsObject(D))){const bt=q.update(D),Nt=D.material;if(K&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ft.copy(D.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ft.copy(bt.boundingSphere.center)),Ft.applyMatrix4(D.matrixWorld).applyMatrix4(et)),Array.isArray(Nt)){const At=bt.groups;for(let Xt=0,Yt=At.length;Xt<Yt;Xt++){const Gt=At[Xt],se=Nt[Gt.materialIndex];se&&se.visible&&g.push(D,bt,se,Z,Ft.z,Gt)}}else Nt.visible&&g.push(D,bt,Nt,Z,Ft.z,null)}}const ft=D.children;for(let bt=0,Nt=ft.length;bt<Nt;bt++)to(ft[bt],W,Z,K)}function na(D,W,Z,K){const X=D.opaque,ft=D.transmissive,bt=D.transparent;m.setupLightsView(Z),dt===!0&&pt.setGlobalState(x.clippingPlanes,Z),K&&at.viewport(T.copy(K)),X.length>0&&nt(X,W,Z),ft.length>0&&nt(ft,W,Z),bt.length>0&&nt(bt,W,Z),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function $(D,W,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[K.id]===void 0&&(m.state.transmissionRenderTarget[K.id]=new hi(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?Qs:ui,minFilter:ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const ft=m.state.transmissionRenderTarget[K.id],bt=K.viewport||T;ft.setSize(bt.z*x.transmissionResolutionScale,bt.w*x.transmissionResolutionScale);const Nt=x.getRenderTarget(),At=x.getActiveCubeFace(),Xt=x.getActiveMipmapLevel();x.setRenderTarget(ft),x.getClearColor(L),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear(),jt&&zt.render(Z);const Yt=x.toneMapping;x.toneMapping=ys;const Gt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),m.setupLightsView(K),dt===!0&&pt.setGlobalState(x.clippingPlanes,K),nt(D,Z,K),kt.updateMultisampleRenderTarget(ft),kt.updateRenderTargetMipmap(ft),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let ve=0,Ne=W.length;ve<Ne;ve++){const Se=W[ve],ye=Se.object,Wt=Se.geometry,Ae=Se.material,he=Se.group;if(Ae.side===Me&&ye.layers.test(K.layers)){const Dn=Ae.side;Ae.side=Sn,Ae.needsUpdate=!0,Tt(ye,Z,K,Wt,Ae,he),Ae.side=Dn,Ae.needsUpdate=!0,se=!0}}se===!0&&(kt.updateMultisampleRenderTarget(ft),kt.updateRenderTargetMipmap(ft))}x.setRenderTarget(Nt,At,Xt),x.setClearColor(L,I),Gt!==void 0&&(K.viewport=Gt),x.toneMapping=Yt}function nt(D,W,Z){const K=W.isScene===!0?W.overrideMaterial:null;for(let X=0,ft=D.length;X<ft;X++){const bt=D[X],Nt=bt.object,At=bt.geometry,Xt=bt.group;let Yt=bt.material;Yt.allowOverride===!0&&K!==null&&(Yt=K),Nt.layers.test(Z.layers)&&Tt(Nt,W,Z,At,Yt,Xt)}}function Tt(D,W,Z,K,X,ft){D.onBeforeRender(x,W,Z,K,X,ft),D.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),X.onBeforeRender(x,W,Z,K,D,ft),X.transparent===!0&&X.side===Me&&X.forceSinglePass===!1?(X.side=Sn,X.needsUpdate=!0,x.renderBufferDirect(Z,W,K,X,D,ft),X.side=Ms,X.needsUpdate=!0,x.renderBufferDirect(Z,W,K,X,D,ft),X.side=Me):x.renderBufferDirect(Z,W,K,X,D,ft),D.onAfterRender(x,W,Z,K,X,ft)}function Zt(D,W,Z){W.isScene!==!0&&(W=Lt);const K=yt.get(D),X=m.state.lights,ft=m.state.shadowsArray,bt=X.state.version,Nt=J.getParameters(D,X.state,ft,W,Z),At=J.getProgramCacheKey(Nt);let Xt=K.programs;K.environment=D.isMeshStandardMaterial?W.environment:null,K.fog=W.fog,K.envMap=(D.isMeshStandardMaterial?xe:Ee).get(D.envMap||K.environment),K.envMapRotation=K.environment!==null&&D.envMap===null?W.environmentRotation:D.envMapRotation,Xt===void 0&&(D.addEventListener("dispose",it),Xt=new Map,K.programs=Xt);let Yt=Xt.get(At);if(Yt!==void 0){if(K.currentProgram===Yt&&K.lightsStateVersion===bt)return Li(D,Nt),Yt}else Nt.uniforms=J.getUniforms(D),D.onBeforeCompile(Nt,x),Yt=J.acquireProgram(Nt,At),Xt.set(At,Yt),K.uniforms=Nt.uniforms;const Gt=K.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Gt.clippingPlanes=pt.uniform),Li(D,Nt),K.needsLights=ra(D),K.lightsStateVersion=bt,K.needsLights&&(Gt.ambientLightColor.value=X.state.ambient,Gt.lightProbe.value=X.state.probe,Gt.directionalLights.value=X.state.directional,Gt.directionalLightShadows.value=X.state.directionalShadow,Gt.spotLights.value=X.state.spot,Gt.spotLightShadows.value=X.state.spotShadow,Gt.rectAreaLights.value=X.state.rectArea,Gt.ltc_1.value=X.state.rectAreaLTC1,Gt.ltc_2.value=X.state.rectAreaLTC2,Gt.pointLights.value=X.state.point,Gt.pointLightShadows.value=X.state.pointShadow,Gt.hemisphereLights.value=X.state.hemi,Gt.directionalShadowMap.value=X.state.directionalShadowMap,Gt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Gt.spotShadowMap.value=X.state.spotShadowMap,Gt.spotLightMatrix.value=X.state.spotLightMatrix,Gt.spotLightMap.value=X.state.spotLightMap,Gt.pointShadowMap.value=X.state.pointShadowMap,Gt.pointShadowMatrix.value=X.state.pointShadowMatrix),K.currentProgram=Yt,K.uniformsList=null,Yt}function ke(D){if(D.uniformsList===null){const W=D.currentProgram.getUniforms();D.uniformsList=ec.seqWithValue(W.seq,D.uniforms)}return D.uniformsList}function Li(D,W){const Z=yt.get(D);Z.outputColorSpace=W.outputColorSpace,Z.batching=W.batching,Z.batchingColor=W.batchingColor,Z.instancing=W.instancing,Z.instancingColor=W.instancingColor,Z.instancingMorph=W.instancingMorph,Z.skinning=W.skinning,Z.morphTargets=W.morphTargets,Z.morphNormals=W.morphNormals,Z.morphColors=W.morphColors,Z.morphTargetsCount=W.morphTargetsCount,Z.numClippingPlanes=W.numClippingPlanes,Z.numIntersection=W.numClipIntersection,Z.vertexAlphas=W.vertexAlphas,Z.vertexTangents=W.vertexTangents,Z.toneMapping=W.toneMapping}function ia(D,W,Z,K,X){W.isScene!==!0&&(W=Lt),kt.resetTextureUnits();const ft=W.fog,bt=K.isMeshStandardMaterial?W.environment:null,Nt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Gr,At=(K.isMeshStandardMaterial?xe:Ee).get(K.envMap||bt),Xt=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Yt=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Gt=!!Z.morphAttributes.position,se=!!Z.morphAttributes.normal,ve=!!Z.morphAttributes.color;let Ne=ys;K.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ne=x.toneMapping);const Se=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ye=Se!==void 0?Se.length:0,Wt=yt.get(K),Ae=m.state.lights;if(dt===!0&&(j===!0||D!==w)){const fn=D===w&&K.id===E;pt.setState(K,D,fn)}let he=!1;K.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Ae.state.version||Wt.outputColorSpace!==Nt||X.isBatchedMesh&&Wt.batching===!1||!X.isBatchedMesh&&Wt.batching===!0||X.isBatchedMesh&&Wt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Wt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Wt.instancing===!1||!X.isInstancedMesh&&Wt.instancing===!0||X.isSkinnedMesh&&Wt.skinning===!1||!X.isSkinnedMesh&&Wt.skinning===!0||X.isInstancedMesh&&Wt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Wt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Wt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Wt.instancingMorph===!1&&X.morphTexture!==null||Wt.envMap!==At||K.fog===!0&&Wt.fog!==ft||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==pt.numPlanes||Wt.numIntersection!==pt.numIntersection)||Wt.vertexAlphas!==Xt||Wt.vertexTangents!==Yt||Wt.morphTargets!==Gt||Wt.morphNormals!==se||Wt.morphColors!==ve||Wt.toneMapping!==Ne||Wt.morphTargetsCount!==ye)&&(he=!0):(he=!0,Wt.__version=K.version);let Dn=Wt.currentProgram;he===!0&&(Dn=Zt(K,W,X));let er=!1,In=!1,no=!1;const Ce=Dn.getUniforms(),Vn=Wt.uniforms;if(at.useProgram(Dn.program)&&(er=!0,In=!0,no=!0),K.id!==E&&(E=K.id,In=!0),er||w!==D){at.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ce.setValue(z,"projectionMatrix",D.projectionMatrix),Ce.setValue(z,"viewMatrix",D.matrixWorldInverse);const bn=Ce.map.cameraPosition;bn!==void 0&&bn.setValue(z,xt.setFromMatrixPosition(D.matrixWorld)),Bt.logarithmicDepthBuffer&&Ce.setValue(z,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ce.setValue(z,"isOrthographic",D.isOrthographicCamera===!0),w!==D&&(w=D,In=!0,no=!0)}if(X.isSkinnedMesh){Ce.setOptional(z,X,"bindMatrix"),Ce.setOptional(z,X,"bindMatrixInverse");const fn=X.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ce.setValue(z,"boneTexture",fn.boneTexture,kt))}X.isBatchedMesh&&(Ce.setOptional(z,X,"batchingTexture"),Ce.setValue(z,"batchingTexture",X._matricesTexture,kt),Ce.setOptional(z,X,"batchingIdTexture"),Ce.setValue(z,"batchingIdTexture",X._indirectTexture,kt),Ce.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&Ce.setValue(z,"batchingColorTexture",X._colorsTexture,kt));const Gn=Z.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&ct.update(X,Z,Dn),(In||Wt.receiveShadow!==X.receiveShadow)&&(Wt.receiveShadow=X.receiveShadow,Ce.setValue(z,"receiveShadow",X.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Vn.envMap.value=At,Vn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&W.environment!==null&&(Vn.envMapIntensity.value=W.environmentIntensity),In&&(Ce.setValue(z,"toneMappingExposure",x.toneMappingExposure),Wt.needsLights&&sa(Vn,no),ft&&K.fog===!0&&ot.refreshFogUniforms(Vn,ft),ot.refreshMaterialUniforms(Vn,K,k,V,m.state.transmissionRenderTarget[D.id]),ec.upload(z,ke(Wt),Vn,kt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ec.upload(z,ke(Wt),Vn,kt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ce.setValue(z,"center",X.center),Ce.setValue(z,"modelViewMatrix",X.modelViewMatrix),Ce.setValue(z,"normalMatrix",X.normalMatrix),Ce.setValue(z,"modelMatrix",X.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const fn=K.uniformsGroups;for(let bn=0,Ec=fn.length;bn<Ec;bn++){const Ts=fn[bn];qt.update(Ts,Dn),qt.bind(Ts,Dn)}}return Dn}function sa(D,W){D.ambientLightColor.needsUpdate=W,D.lightProbe.needsUpdate=W,D.directionalLights.needsUpdate=W,D.directionalLightShadows.needsUpdate=W,D.pointLights.needsUpdate=W,D.pointLightShadows.needsUpdate=W,D.spotLights.needsUpdate=W,D.spotLightShadows.needsUpdate=W,D.rectAreaLights.needsUpdate=W,D.hemisphereLights.needsUpdate=W}function ra(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(D,W,Z){const K=yt.get(D);K.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),yt.get(D.texture).__webglTexture=W,yt.get(D.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Z,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,W){const Z=yt.get(D);Z.__webglFramebuffer=W,Z.__useDefaultFramebuffer=W===void 0};const Es=z.createFramebuffer();this.setRenderTarget=function(D,W=0,Z=0){C=D,S=W,A=Z;let K=!0,X=null,ft=!1,bt=!1;if(D){const At=yt.get(D);if(At.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(z.FRAMEBUFFER,null),K=!1;else if(At.__webglFramebuffer===void 0)kt.setupRenderTarget(D);else if(At.__hasExternalTextures)kt.rebindTextures(D,yt.get(D.texture).__webglTexture,yt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Gt=D.depthTexture;if(At.__boundDepthTexture!==Gt){if(Gt!==null&&yt.has(Gt)&&(D.width!==Gt.image.width||D.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(D)}}const Xt=D.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(bt=!0);const Yt=yt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Yt[W])?X=Yt[W][Z]:X=Yt[W],ft=!0):D.samples>0&&kt.useMultisampledRTT(D)===!1?X=yt.get(D).__webglMultisampledFramebuffer:Array.isArray(Yt)?X=Yt[Z]:X=Yt,T.copy(D.viewport),M.copy(D.scissor),R=D.scissorTest}else T.copy(G).multiplyScalar(k).floor(),M.copy(rt).multiplyScalar(k).floor(),R=Ot;if(Z!==0&&(X=Es),at.bindFramebuffer(z.FRAMEBUFFER,X)&&K&&at.drawBuffers(D,X),at.viewport(T),at.scissor(M),at.setScissorTest(R),ft){const At=yt.get(D.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+W,At.__webglTexture,Z)}else if(bt){const At=W;for(let Xt=0;Xt<D.textures.length;Xt++){const Yt=yt.get(D.textures[Xt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Xt,Yt.__webglTexture,Z,At)}}else if(D!==null&&Z!==0){const At=yt.get(D.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,At.__webglTexture,Z)}E=-1},this.readRenderTargetPixels=function(D,W,Z,K,X,ft,bt,Nt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=yt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&bt!==void 0&&(At=At[bt]),At){at.bindFramebuffer(z.FRAMEBUFFER,At);try{const Xt=D.textures[Nt],Yt=Xt.format,Gt=Xt.type;if(!Bt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=D.width-K&&Z>=0&&Z<=D.height-X&&(D.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Nt),z.readPixels(W,Z,K,X,Ut.convert(Yt),Ut.convert(Gt),ft))}finally{const Xt=C!==null?yt.get(C).__webglFramebuffer:null;at.bindFramebuffer(z.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(D,W,Z,K,X,ft,bt,Nt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=yt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&bt!==void 0&&(At=At[bt]),At)if(W>=0&&W<=D.width-K&&Z>=0&&Z<=D.height-X){at.bindFramebuffer(z.FRAMEBUFFER,At);const Xt=D.textures[Nt],Yt=Xt.format,Gt=Xt.type;if(!Bt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const se=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,se),z.bufferData(z.PIXEL_PACK_BUFFER,ft.byteLength,z.STREAM_READ),D.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Nt),z.readPixels(W,Z,K,X,Ut.convert(Yt),Ut.convert(Gt),0);const ve=C!==null?yt.get(C).__webglFramebuffer:null;at.bindFramebuffer(z.FRAMEBUFFER,ve);const Ne=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Yd(z,Ne,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,se),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ft),z.deleteBuffer(se),z.deleteSync(Ne),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,W=null,Z=0){const K=Math.pow(2,-Z),X=Math.floor(D.image.width*K),ft=Math.floor(D.image.height*K),bt=W!==null?W.x:0,Nt=W!==null?W.y:0;kt.setTexture2D(D,0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,bt,Nt,X,ft),at.unbindTexture()};const ws=z.createFramebuffer(),eo=z.createFramebuffer();this.copyTextureToTexture=function(D,W,Z=null,K=null,X=0,ft=null){ft===null&&(X!==0?(Bo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=X,X=0):ft=0);let bt,Nt,At,Xt,Yt,Gt,se,ve,Ne;const Se=D.isCompressedTexture?D.mipmaps[ft]:D.image;if(Z!==null)bt=Z.max.x-Z.min.x,Nt=Z.max.y-Z.min.y,At=Z.isBox3?Z.max.z-Z.min.z:1,Xt=Z.min.x,Yt=Z.min.y,Gt=Z.isBox3?Z.min.z:0;else{const Gn=Math.pow(2,-X);bt=Math.floor(Se.width*Gn),Nt=Math.floor(Se.height*Gn),D.isDataArrayTexture?At=Se.depth:D.isData3DTexture?At=Math.floor(Se.depth*Gn):At=1,Xt=0,Yt=0,Gt=0}K!==null?(se=K.x,ve=K.y,Ne=K.z):(se=0,ve=0,Ne=0);const ye=Ut.convert(W.format),Wt=Ut.convert(W.type);let Ae;W.isData3DTexture?(kt.setTexture3D(W,0),Ae=z.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(kt.setTexture2DArray(W,0),Ae=z.TEXTURE_2D_ARRAY):(kt.setTexture2D(W,0),Ae=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment);const he=z.getParameter(z.UNPACK_ROW_LENGTH),Dn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),er=z.getParameter(z.UNPACK_SKIP_PIXELS),In=z.getParameter(z.UNPACK_SKIP_ROWS),no=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Se.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Se.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Xt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Yt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Gt);const Ce=D.isDataArrayTexture||D.isData3DTexture,Vn=W.isDataArrayTexture||W.isData3DTexture;if(D.isDepthTexture){const Gn=yt.get(D),fn=yt.get(W),bn=yt.get(Gn.__renderTarget),Ec=yt.get(fn.__renderTarget);at.bindFramebuffer(z.READ_FRAMEBUFFER,bn.__webglFramebuffer),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ec.__webglFramebuffer);for(let Ts=0;Ts<At;Ts++)Ce&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,yt.get(D).__webglTexture,X,Gt+Ts),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,yt.get(W).__webglTexture,ft,Ne+Ts)),z.blitFramebuffer(Xt,Yt,bt,Nt,se,ve,bt,Nt,z.DEPTH_BUFFER_BIT,z.NEAREST);at.bindFramebuffer(z.READ_FRAMEBUFFER,null),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||D.isRenderTargetTexture||yt.has(D)){const Gn=yt.get(D),fn=yt.get(W);at.bindFramebuffer(z.READ_FRAMEBUFFER,ws),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,eo);for(let bn=0;bn<At;bn++)Ce?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gn.__webglTexture,X,Gt+bn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Gn.__webglTexture,X),Vn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,fn.__webglTexture,ft,Ne+bn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fn.__webglTexture,ft),X!==0?z.blitFramebuffer(Xt,Yt,bt,Nt,se,ve,bt,Nt,z.COLOR_BUFFER_BIT,z.NEAREST):Vn?z.copyTexSubImage3D(Ae,ft,se,ve,Ne+bn,Xt,Yt,bt,Nt):z.copyTexSubImage2D(Ae,ft,se,ve,Xt,Yt,bt,Nt);at.bindFramebuffer(z.READ_FRAMEBUFFER,null),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Vn?D.isDataTexture||D.isData3DTexture?z.texSubImage3D(Ae,ft,se,ve,Ne,bt,Nt,At,ye,Wt,Se.data):W.isCompressedArrayTexture?z.compressedTexSubImage3D(Ae,ft,se,ve,Ne,bt,Nt,At,ye,Se.data):z.texSubImage3D(Ae,ft,se,ve,Ne,bt,Nt,At,ye,Wt,Se):D.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ft,se,ve,bt,Nt,ye,Wt,Se.data):D.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ft,se,ve,Se.width,Se.height,ye,Se.data):z.texSubImage2D(z.TEXTURE_2D,ft,se,ve,bt,Nt,ye,Wt,Se);z.pixelStorei(z.UNPACK_ROW_LENGTH,he),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Dn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,er),z.pixelStorei(z.UNPACK_SKIP_ROWS,In),z.pixelStorei(z.UNPACK_SKIP_IMAGES,no),ft===0&&W.generateMipmaps&&z.generateMipmap(Ae),at.unbindTexture()},this.initRenderTarget=function(D){yt.get(D).__webglFramebuffer===void 0&&kt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?kt.setTextureCube(D,0):D.isData3DTexture?kt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?kt.setTexture2DArray(D,0):kt.setTexture2D(D,0),at.unbindTexture()},this.resetState=function(){S=0,A=0,C=null,at.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const Xn=i=>Math.floor(i/12),nf=(i,t,e)=>i+1024*(t+1024*e),za=.6;class n0{grid=new Map;dynamic=[];point=new U;nearest=new U;register(t,e){const{min:n,max:s}=t.expandByScalar(za);for(let r=Xn(n.x);r<=Xn(s.x);r++)for(let o=Xn(n.y);o<=Xn(s.y);o++)for(let a=Xn(n.z);a<=Xn(s.z);a++){const c=nf(r,o,a),l=this.grid.get(c);l?l.push(e):this.grid.set(c,[e])}}blocked(t,e,n,s){const r=this.point.set(t,e,n);for(const a of this.dynamic)if(a(r,s))return!0;const o=Math.max(0,s-za);for(let a=Xn(t-o);a<=Xn(t+o);a++)for(let c=Xn(e-o);c<=Xn(e+o);c++)for(let l=Xn(n-o);l<=Xn(n+o);l++){const u=this.grid.get(nf(a,c,l));if(u){for(const h of u)if(h(r,s))return!0}}return!1}moving(t){this.dynamic.push(t)}segment(t,e,n){const s=new Zf(t.clone(),e.clone()),r=new Ci().setFromPoints([t,e]).expandByScalar(n);this.register(r,(o,a)=>(s.closestPointToPoint(o,!0,this.nearest),this.nearest.distanceToSquared(o)<(n+a)**2))}mesh(t,e,n=0,s=t.index?.count??t.attributes.position.count){const r=t.attributes.position,o=a=>{const c=new U().fromBufferAttribute(r,t.index?t.index.getX(a):a);return e&&c.applyMatrix4(e),c};for(let a=n;a<s;a+=3){const c=new Bn(o(a),o(a+1),o(a+2));if(c.getArea()<1e-7)continue;const l=new Ci().setFromPoints([c.a,c.b,c.c]);this.register(l,(u,h)=>h<=za&&!l.containsPoint(u)?!1:c.closestPointToPoint(u,this.nearest).distanceToSquared(u)<h*h)}}instances(t){const e=t.geometry,n=e.attributes.position,s=[],r=l=>new U().fromBufferAttribute(n,e.index?e.index.getX(l):l);for(let l=0;l<(e.index?.count??n.count);l+=3){const u=new vi().setFromCoplanarPoints(r(l),r(l+1),r(l+2));u.normal.lengthSq()<.5||s.some(h=>h.normal.dot(u.normal)>.99999&&Math.abs(h.constant-u.constant)<1e-4)||s.push(u)}const o=new ce,a=new Jt,c=new vi;e.computeBoundingBox();for(let l=0;l<t.count;l++){t.getMatrixAt(l,o);const u=e.boundingBox.clone().applyMatrix4(o);if(u.getSize(this.nearest).length()<.1)continue;const h=new Float32Array(s.length*4);a.getNormalMatrix(o);for(let f=0;f<s.length;f++)c.copy(s[f]).applyMatrix4(o,a),c.normal.toArray(h,f*4),h[f*4+3]=c.constant;this.register(u,(f,d)=>{if(d<=za&&!u.containsPoint(f))return!1;for(let p=0;p<h.length;p+=4)if(h[p]*f.x+h[p+1]*f.y+h[p+2]*f.z+h[p+3]>=d)return!1;return!0})}}}const yn=1.14,Qo=[{x:-115,z:103,rx:32,rz:34},{x:123,z:98,rx:32,rz:31},{x:46,z:140,rx:15,rz:17}],Ei=[{x:-130,z:86,r:9},{x:-100,z:119,r:10.5,arc:Math.PI/4},{x:-130,z:119,r:7,rz:10},{x:108,z:83,r:9.5,arc:-3*Math.PI/4},{x:138,z:111,r:8.5},{x:138,z:82,r:9,rz:6},{x:46,z:140,r:9.5,arc:-Math.PI/2}];function Vo(i,t,e){const n=Math.abs(t-i.x),s=Math.abs(e-i.z);return i.rz?Math.max(n-i.r,s-i.rz):Math.hypot(n,s)-i.r}function yc(i,t){if(t<42||t>172||i>180||i<-174||Math.abs(i)<15)return 1/0;let e=1/0;for(const n of Qo)e=Math.min(e,Math.max(Math.abs(i-n.x)-n.rx,Math.abs(t-n.z)-n.rz));return e}function Ou(i,t){let e=1/0;for(const n of Ei)e=Math.min(e,Vo(n,i,t));return e}function ne(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const{sin:F,cos:tt,hypot:nn,abs:Oe,atan2:Go,PI:vt,max:Bu,min:ku}=Math,rn=i=>Bu(0,ku(i,1)),Et=(i,t,e)=>{const n=rn((e-i)/(t-i));return n*n*(3-2*n)},qe=(i,t,e)=>i+(t-i)*e;function jn(i){return 217+10*F(3*i+.2)+6*tt(5*i)+5*F(8*i+4)+3*tt(15*i)+1.9*F(33*i)+1.2*tt(56*i)}const Fv=[{angle:1,width:15,head:[33,86],bend:-9},{angle:1.96,width:8,head:[-32,85],bend:13},{angle:-.35,width:6,head:[98,-45],bend:13}],qi=Fv.map(({angle:i,width:t,head:e,bend:n})=>{const s=tt(i)*jn(i),r=F(i)*jn(i),[o,a]=e,c=s-o,l=r-a,u=nn(c,l),h=c/u,f=l/u,d=p=>n*F(p*vt*2)*F(p*vt);return{x:s,z:r,width:t,len:u,ux:h,uz:f,angle:i,point:p=>[o+c*p-f*d(p),a+l*p+h*d(p)],distance:(p,v)=>{const g=((p-o)*h+(v-a)*f)/u;return g<0?nn(p-o,v-a):g>1.15?100:Oe((p-o)*-f+(v-a)*h-d(g))}}});function zv(i,t){const e=Go(t-76,i);return nn(i*.673,t-76)-35+F(e*5)*1.6+F(e*11)*.65}function i0(i,t){let e=zv(i,t);for(const n of qi)e=ku(e,n.distance(i,t)-n.width*.5);return e}function qr(i,t){const e=i0(i,t);return yc(i,t)<10?ku(e,Ou(i,t)):e}function sf(i,t,e=0){return qr(i,t)<e}function Ur(i,t){const e=Et(44,112,Oe(i))*Et(145,-90,t),n=Et(9,46,Oe(i))*Bu(Et(47,95,Oe(i)),Et(22,52,t),Et(-110,-153,t)),s=F(i*.116+t*.058)*1.8+tt(t*.17-i*.028)*1.6+tt(i*.068+t*.042)*3+F(i*.36)*tt(t*.3)*.52,r=4+n*(3.1+s+e*17),o=i0(i,t),a=qe(-2.9,Et(0,10,o)*r,Et(-6,0,o)),c=yc(i,t);if(c>=16||o<=1)return a;const l=c<0?qe(-1.65,yn,Et(-.85,1.25,Ou(i,t))):yn;return qe(a,l,Et(16,2.5,c)*Et(0,1.85,o))}function rf(i,t){return nn(i,t)>jn(Go(t,i))?-1e3:Ur(i,t)}const Ws=[[0,1],[-9,1.006],[-17,.998],[-21,.962],[-46,.951],[-54,.938],[-63,.875],[-81,.85],[-95,.766],[-113,.729],[-125,.62],[-151,.51],[-175,.35],[-190,.29],[-211,.13],[-219,0]];function Tr(i,t){let e=1;for(;e<Ws.length-1&&Ws[e][0]>t;)e++;const[n,s]=Ws[e-1],[r,o]=Ws[e],a=qe(s,o,rn((t-n)/(r-n))),c=Et(0,-110,t);return(jn(i)+c*(13*F(6*i+t*.024)+9*tt(13*i)+7*F(29*i+.012*t)+19*tt(i+.4)))*a}function Ov(i,t,e){const n=[],s=[],r=[],o=[],a=new n0;return{w:{scene:i,camera:t,night:0,quality:e,ground:rf,radius:jn,wet:sf,player:new U(0,4,178),waterTint:new ut,collider:a,blocked:(l,u,h,f)=>a.blocked(l,u,h,f),solid(l,u,h){if(u>=36||u<-219)return!1;const f=Go(h,l);return nn(l,h)<Tr(f,u)&&(u<-3||u<Ur(l,h))},floor:l=>n.push(l),height(l,u){let h=rf(l,u);for(const f of n)h=Bu(h,f(l,u)??-1e3);return h},clear(l,u,h=0){return nn(l,u)>jn(Go(u,l))-h||sf(l,u,h)||yc(l,u)<1+h||Oe(l)<5.6+h&&u>=-90&&u<189+h||nn(l,u+24)<28+h||nn(l-9,u-23)<5+h||nn(l+15,u-20)<6+h?!1:!o.some(f=>Oe(f.x-l)<f.halfX+h&&Oe(f.z-u)<f.halfZ+h&&(!f.r||nn(f.x-l,f.z-u)<f.r+h)&&(!f.bounds||f.bounds(l,u,h)))},obstacles:o,circle:(l,u,h,f,d)=>o.push({x:l,z:u,r:h,halfX:h,halfZ:h,bottom:f,top:d}),box:(l,u,h,f,d,p)=>o.push({x:l,z:u,r:0,halfX:h/2,halfZ:f/2,bottom:d,top:p}),volume:(l,u,h,f,d,p,v)=>o.push({x:l,z:u,r:0,halfX:h/2,halfZ:f/2,bottom:d,top:p,bounds:v}),interact:(l,u,h,f,d,p)=>r.push({x:l,y:u,z:h,range:f,label:d,action:p}),tick:l=>s.push(l)},ticks:s,points:r}}function Mc(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new re;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(const u in r){const h=of(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);const p=of(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function of(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new Je(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<e;p++){const v=u.getComponent(f,p);a.setComponent(f+h,p,v)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function af(i,t){i.onBeforeCompile=e=>{e.uniforms.windTime=t,e.vertexShader=`varying vec3 vLand;
`+e.vertexShader.replace("#include <project_vertex>",`
    vec4 land=vec4(transformed,1.);
    #ifdef USE_INSTANCING
    land=instanceMatrix*land;
    #endif
    vLand=(modelMatrix*land).xyz;
    #include <project_vertex>`),e.fragmentShader=`varying vec3 vLand;
    uniform float windTime;
    float hash(vec2 p){
      vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }
    float noise(vec2 p){
      vec2 a=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+1.),f.x),f.y);
    }
    `+e.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 p=vLand.xz+vLand.y*vec2(.47,.85);
    float patches=noise(p*.55)+noise(p*1.6)*.6+noise(p*5.1)*.35;
    float line=fract(vLand.y*.27+noise(p*.054)*1.45+patches*.1);
    float cut=1.-.2*smoothstep(.91,1.,line)*(1.-smoothstep(-12.,0.,vLand.y));
    float shade=noise(vLand.xz*.009+vec2(windTime*.018,0.));
    diffuseColor.rgb*=cut*(.78+.22*patches)*(.83+.21*smoothstep(.17,.67,shade));
    `)}}function Bv(i,t,e){const n=new re;return n.setAttribute("position",new Rt(i,3)),n.setAttribute("color",new Rt(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function kv(i){const t=ne(4801),e={value:0},n=new Ue({vertexColors:!0,side:Me});af(n,e);const s=[],r=[],o=[],a=384,c=114,l=new ut,u=new ut("#40926a"),h=["#817765","#817263","#6f6657","#4a4944","#75614f","#655947","#474037","#645347","#4c4440","#514940","#3a3740","#514743","#4b4242","#41383a","#37373b","#322e33"];for(let w=0;w<=c+Ws.length;w++)for(let T=0;T<a;T++){const M=T/a*2*vt,R=w-c-1,L=R>=0?Ws[R][0]:0,I=R<0?jn(M)*w/c:Tr(M,L),O=I*tt(M),V=I*F(M);let k=Ur(O,V);if(R<0){const Y=F(O*.074+V*.05)+tt(V*.13-O*.045)+F(O*.29-V*.22)*.38;l.set("#57974b").lerp(new ut("#b9ca59"),rn(.48+.2*Y+.16*t())).lerp(new ut("#b6a475"),Et(3,-.3,qr(O,V))).multiplyScalar(.86+.16*t()),l.lerp(u,Et(6,-2,yc(O,V))*.57)}else k=L+Et(0,-28,L)*(F(M*5+1)*4+F(M*11)*3+tt(M*31)*1.2+t()*.8),R===Ws.length-1&&(k=L),R===0&&(k=Math.min(-.15,Ur(O,V)-1)),l.set(h[R]).multiplyScalar(.8+.12*F(M*43)+.09*tt(M*57)+.25*t()),R<=1&&l.lerp(new ut(5272370),rn(F(M*22)+.3));if(s.push(O,k,V),r.push(l.r,l.g,l.b),w>0){const Y=w*a+T,B=w*a+(T+1)%a;o.push(Y-a,B-a,Y,Y,B-a,B)}}const f=new Qt(Bv(s,r,o),n);f.castShadow=f.receiveShadow=!0,i.scene.add(f),i.collider.mesh(f.geometry,void 0,c*a*6);const d=new Ki(1,0),p=new Ue;af(p,e);const v=new le;function g(w,T,M,R){const L=new sn(T,M,w);for(let I=0;I<w;I++){v.rotation.set(0,0,0);const O=R(I,v);v.updateMatrix(),L.setMatrixAt(I,v.matrix),L.setColorAt(I,O)}return L.receiveShadow=!0,L.castShadow=!0,i.scene.add(L),L}const m=[7692875,7365205,5721415,5984590,7762016,6117461],_=[];_.push(g(1040,d,p,(w,T)=>{const M=w*2.39996,R=-9-187*t(),L=(5+t()*13)*(1-.0025*Oe(R)),I=Tr(M,R)-L*.21;return T.position.set(I*tt(M),R,I*F(M)),T.rotation.set(t()*.35,-M,t()*.3-.16),T.scale.set(L*.83,Math.min(-R,1.1*L+t()*22),L*(.65+.56*t())),l.set(m[Math.floor(t()*6)]).multiplyScalar(.61+.32*t()+R*.001)}));const y=new bs(.93,.82,1,10,1);_.push(g(125,y,p,(w,T)=>{const M=w*vt*2/125,R=jn(M)-6,L=21+15*F(M*6)+t()*42;return T.position.set(R*tt(M),-L*.5-1.9,R*F(M)),T.rotation.set(0,-M,-.13),T.scale.set(9,L,6.1),l.set(10783591).multiplyScalar(.7+t()*.3)}));for(const w of _)w instanceof sn&&i.collider.instances(w);const x=g(1200,d,p,(w,T)=>{const M=w*2.39996,R=jn(M)-1,L=R*tt(M),I=R*F(M),O=qr(L,I)<2,V=O?.001:1+t()*6;return T.position.set(L,Ur(L,I)-V*.5,I),T.scale.set(V,t()*V*1.65+.01,1.5*V),I>190&&Oe(L)<16&&(T.position.y-=V*.83+1.2,T.scale.multiplyScalar(.44)),T.rotation.set(0,-M,.32),l.set([4945207,6523966,3690276,7638845][w%4])});i.collider.instances(x);const b=[];for(let w=0;w<220;w++){const T=w<78?-45-t()*67:0,M=w*2.39996,R=T?45+t()*93:9+t()*38,L=T?.5+t()*3:.14+t()*.59;if(w!==77&&w!==219&&qi.some(B=>nn(B.x-tt(M)*jn(M),B.z-F(M)*jn(M))<B.width))continue;const I=[];for(let B=0;B<=9;B++){const G=B/9,rt=T-R*G,Ot=M+.11*F(4*G+M)*G+.015*F(B*1.77),Pt=Math.max(Tr(Ot,rt)+6*F(G*vt)+2,Tr(Ot,T)-R*G*.43)+t()*4;I.push(new U(Pt*tt(Ot),rt,Pt*F(Ot)))}const O=new di(I),V=new ji(O,20,L,5,!1),k=O.getSpacedPoints(20);for(let B=0;B<20;B++){const G=L*(1-(B/20)**2);G>.17&&i.collider.segment(k[B],k[B+1],G)}const Y=V.getAttribute("position");for(let B=0;B<Y.count;B++){const G=new U().fromBufferAttribute(Y,B),rt=Math.floor(B/6)/20;G.lerp(O.getPointAt(rt),rt*rt),Y.setXYZ(B,G.x,G.y,G.z)}if(b.push(V),w===77||w===219){const B=new Qt(Mc(b),new Ue({color:w===77?5848617:4678442}));_.push(B),i.scene.add(B),b.length=0}}const S=g(42,d,p,(w,T)=>{const M=w*2.4,R=-84-t()*155,L=Tr(M,R)+36+95*t(),I=1+Math.pow(t(),2)*8;return T.position.set(L*tt(M),R,L*F(M)),T.rotation.set(M,M,0),T.scale.set(I,I*1.24,I*.9),l.set(5852742)});_.push(S);const A=new n0,C=new U,E=new ce;A.instances(S),i.collider.moving((w,T)=>w.y>-64||w.y<-260?!1:(C.copy(w).applyMatrix4(E),A.blocked(C.x,C.y,C.z,T))),i.tick(w=>{const{x:T,y:M,z:R}=i.camera.position,L=M<0||nn(T,R)>jn(Go(R,T))-24;for(const I of _)I.visible=L;e.value=w,S.position.y=F(w*.31)*2,S.rotation.y=.023*F(w*.25),S.updateMatrix(),E.copy(S.matrix).invert()})}function Hv(){const t=new Uint8Array(16384),e=ne(6381);for(const[s,r]of[11,43,151,699].entries()){const o=Array.from({length:r},e);for(let a=0;a<4096;a++){const c=(a+.5)*r/4096,l=Math.floor(c),u=c-l;t[a*4+s]=Math.round(255*qe(o[l],o[(l+1)%r],u*u*(3-2*u)))}}const n=new Gf(t,4096,1);return n.wrapS=Vr,n.magFilter=oi,n.minFilter=ms,n.generateMipmaps=!0,n.needsUpdate=!0,n}const Vv=`
  uniform sampler2D grain;
  uniform float aurora;
  vec4 stripe(float u){
    // atan wraps once at true north. Reject that full-turn jump when
    // choosing a mipmap, otherwise a vertical seam appears above the bridge.
    vec2 du=vec2(dFdx(u),dFdy(u));
    du-=round(du);
    return textureGrad(grain,vec2(u,.5),vec2(du.x,0.),vec2(du.y,0.));
  }
  vec3 curtain(float az,float elevation,float layer){
    float phase=time*(.13-.053*layer)+layer*3.77;
    float a=az+layer*2.91;
    float swell=sin(3.*a+phase+.64*sin(5.*a-phase));
    float bend=sin(8.*a-1.2*phase+1.14*swell);
    float u=a*.15915494+phase*.015+swell*.014+bend*.006;
    vec4 broad=stripe(u);
    float base=.102+layer*.207+(.052+layer*.065)*swell
      +(.024+layer*.037)*bend+(.072+layer*.095)*(broad.r-.5)
      +.037*(broad.g-.5);
    float dy=elevation-base;
    // A pinched, luminous lower lip opens up into long, wind-sheared rays.
    float v=u+dy*(.041*swell-.022)+.007*broad.g-.009*phase;
    vec4 rays=stripe(v);
    float filaments=.23+.35*rays.b+.49*rays.a*rays.a;
    float energy=(.36+.64*broad.r)*(.38+.62*rays.g)*(.55+.45*broad.b);
    float rise=max(0.,dy)/((.15+.23*layer)*(.57+.7*rays.r+.25*rays.b));
    float beam=smoothstep(-.026,.009,dy)*exp(-2.8*rise)*filaments;
    float halo=exp(-abs(dy)*12.)*(.17+.09*rays.b);
    float lip=exp(-abs(dy)*66.)*.28;
    vec3 teal=mix(vec3(.018,1.,.41),vec3(.02,.64,1.),.34+.32*bend+.22*layer);
    vec3 violet=vec3(.59,.14,1.);
    vec3 color=mix(teal,violet,smoothstep(.12,.81,rise+.19*layer));
    return energy*(color*(beam+halo)+teal*lip);
  }
`,Gv=[{top:4423614,mid:10473454,horizon:16768955,lit:16773332,dim:10398663,sun:16764810,sky:16769735,soil:10199485,power:2.9,fill:1.6,dir:[-1,.45,-.16],far:2620},{top:2387386,mid:3447770,horizon:12971002,lit:16777206,dim:8498137,sun:16773067,sky:16776436,soil:11255001,power:2.87,fill:1.38,dir:[-.84,.84,.54],far:3720},{top:3819915,mid:14449015,horizon:16760176,lit:16767897,dim:9920129,sun:16751953,sky:16763033,soil:11049674,power:3.55,fill:1.28,dir:[.97,.32,-.49],far:3100},{top:265252,mid:1188691,horizon:5009560,lit:7968707,dim:1977938,sun:9550591,sky:9812479,soil:5468078,power:.95,fill:.78,dir:[.44,.67,-.55],far:2090},{top:198681,mid:858169,horizon:2507628,lit:6855356,dim:1385030,sun:9626879,sky:9361910,soil:7958445,power:1.03,fill:.85,dir:[.44,.67,-.55],far:2110}],Wv=Gv.map(i=>({...i,dir:new U(...i.dir).normalize(),top:new ut(i.top),mid:new ut(i.mid),horizon:new ut(i.horizon),lit:new ut(i.lit),dim:new ut(i.dim),sun:new ut(i.sun),sky:new ut(i.sky),soil:new ut(i.soil)})),s0=new hn(1,1),r0=new WeakMap;function Xv(i,t){const e=ne(40),n=new jf,s=new Xp;n.castShadow=!0,n.shadow.normalBias=.15,n.shadow.bias=-28e-5,Object.assign(n.shadow.camera,{near:5,far:950,left:-255,right:255,bottom:-255,top:255}),n.shadow.camera.updateProjectionMatrix();const r=new Au(12971002,260,2350);i.scene.fog=r,i.scene.add(n,n.target,s);const o={topSky:{value:new ut},mid:{value:new ut},horizon:{value:r.color},night:{value:0},lit:{value:new ut},dim:{value:new ut},angle:{value:new U},time:{value:0}},a=new Qt(new Ss(4e3,32,20),new Te({uniforms:{...o,aurora:{value:0},grain:{value:Hv()}},side:Sn,depthWrite:!1,vertexShader:`varying vec3 ray;
    void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 ray;
    uniform vec3 topSky,mid,horizon,lit,dim,angle;
    uniform float time,night;
    ${Vv}
    float hash(vec2 p){
      vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
      v+=dot(v,v.yzx+33.33);
      return fract((v.x+v.y)*v.z);
    }
    float noise(vec2 p){
      vec2 u=fract(p); u=u*u*(3.-2.*u); p=floor(p);
      return mix(mix(hash(p),hash(p+vec2(1,0)),u.x),mix(hash(p+vec2(0,1)),hash(p+1.),u.x),u.y);
    }
    float fbm(vec2 p){
      float n=0.; float k=.54;
      for(int i=0;i<5;i++){n+=noise(p)*k; k*=.48; p=mat2(1.7,1.23,-1.23,1.7)*p;}
      return n;
    }
    void main(){
      vec3 d=normalize(ray);
      float h=max(0.,d.y);
      vec3 c=mix(horizon,mid,smoothstep(-.19,.125,d.y));
      c=mix(c,topSky,smoothstep(.04,.43,h));
      float align=max(0.,dot(d,angle));
      if(d.y>0.){
        vec2 uv=d.xz/(d.y+.08);
        float cloud=fbm(uv*vec2(1.55,4.)+time*.006);
        c=mix(c,lit,(.41-.35*aurora)*smoothstep(.49,.88,cloud)*smoothstep(0.,.22,h));
        vec2 angles=vec2(atan(d.x,d.z),asin(min(h,1.)));
        vec2 s=angles*85.;
        float star=smoothstep(.962,1.,hash(floor(s)))*(1.-smoothstep(.0,.12,length(fract(s)-.5)));
        c+=night*star*smoothstep(0.,.11,h)*(.74+.26*cos(s.x+time));
        if(aurora>.001){
          vec3 light=curtain(angles.x,angles.y,0.)+curtain(angles.x,angles.y,1.);
          c+=aurora*light*smoothstep(0.,.065,h)*(1.-smoothstep(.78,.99,h));
        }
      }else{
        vec2 uv=(cameraPosition.xz+d.xz*(cameraPosition.y+315.)/max(.001,-d.y))*.003+time*.009;
        float cloud=fbm(uv);
        vec3 sea=mix(dim,lit,smoothstep(.29,.71,cloud));
        c=mix(c,sea,smoothstep(.015,.36,-d.y));
      }
      c+=lit*((1.-.85*aurora)*(.17*pow(align,5.)+.48*pow(align,130.))+1.2*smoothstep(.9992,.99945,align));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}));a.renderOrder=100,a.frustumCulled=!1,i.scene.add(a);const c=new Wp,u=["/clouds/bank0.png","/clouds/bank1.png","/clouds/bank2.png","/clouds/bank3.png","/clouds/bank4.png"].map(S=>new Te({transparent:!0,depthWrite:!1,side:Me,forceSinglePass:!0,uniforms:{...o,bank:{value:c.load(S)}},vertexShader:`varying vec2 vUv;varying float distanceToCloud;
      void main(){
        vUv=uv;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        distanceToCloud=length(mv.xyz);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`varying vec2 vUv;varying float distanceToCloud;
      uniform vec3 lit,dim,horizon;
      uniform sampler2D bank;
      uniform float time;
      void main(){
        vec2 uv=vUv+.005*vec2(sin(vUv.y*23.+time*.16),cos(vUv.x*18.+time*.11));
        vec4 c=texture2D(bank,uv);
        float opacity=c.a*smoothstep(0.,55.,distanceToCloud);
        vec3 col=mix(dim,lit,smoothstep(.05,1.,c.r));
        col=mix(col,horizon,.7*smoothstep(630.,2520.,distanceToCloud));
        gl_FragColor=vec4(col,opacity);
        #include <colorspace_fragment>
      }`}));r0.set(i,u);const h=[];function f(S,A,C,E,w=0){const T=new Qt(s0,u[h.length%5]);T.position.set(S,A,C),T.scale.set(E,E*(.36+.19*e()),1),i.scene.add(T),h.push({mesh:T,x:S,y:A,speed:.5+e(),lod:w})}for(let S=0;S<46;S++){const A=S*2.4,C=1500+520*e();f(tt(A)*C,-225+e()*245,F(A)*C,480+e()*770,S%3===0?1:0)}for(let S=0;S<74;S++){const A=S*2.4,C=310+780*e();f(tt(A)*C,-309+e()*112,F(A)*C,360+e()*550,S%3)}for(let S=0;S<16;S++){const A=S*2.4,C=269+190*e();f(tt(A)*C,-178+e()*85,F(A)*C,90+e()*174,S%2)}f(-334,-69,192,342),f(345,-76,150,374),f(115,-183,179,227),f(-170,-139,151,161),f(-59,-126,332,252),f(280,-99,343,319),f(24,-176,274,233),f(-540,-66,-320,460),f(550,154,-420,590);const d=new sn(new Ki(1),new Ue({color:5665146}),110),p=new le;for(let S=0;S<110;S++){const A=Math.floor(S/11)*2.4,C=2490+175*tt(A*7),E=24+e()*64;p.position.set(tt(A)*C+e()*95,-122+42*F(A*4)-E*.74,F(A)*C+e()*74),p.scale.set(E*.7,E*1.53,E*.82),p.rotation.set(.13,A,.32),p.updateMatrix(),d.setMatrixAt(S,p.matrix)}i.scene.add(d);let v=1,g=-1,m=!0,_=!1,y=0;const x=a.material.uniforms.aurora;function b(S,A){const C=Wv[_?4:v],E=m?1:1-Math.exp(-A*(_?1.55:2));if(_?(y=m?4:Math.min(4,y+A),x.value=Et(.9,3.9,y)):x.value*=1-E,g!==i.quality){g=i.quality;const w=[1024,2048,4096][g];n.shadow.mapSize.set(w,w),n.shadow.map?.dispose(),n.shadow.map=null,t.shadowMap.needsUpdate=!0}i.night=qe(i.night,v===3?1:0,E),o.night.value=i.night,o.time.value=S,o.topSky.value.lerp(C.top,E),o.mid.value.lerp(C.mid,E),o.lit.value.lerp(C.lit,E),i.waterTint.copy(o.lit.value),o.dim.value.lerp(C.dim,E),o.angle.value.lerp(C.dir,E).normalize(),r.color.lerp(C.horizon,E),r.far=qe(r.far,C.far,E),n.position.copy(o.angle.value).multiplyScalar(500),n.color.lerp(C.sun,E),n.intensity=qe(n.intensity,C.power,E),s.color.lerp(C.sky,E),s.groundColor.lerp(C.soil,E),s.intensity=qe(s.intensity,C.fill,E),a.position.copy(i.camera.position);for(const{mesh:w,x:T,y:M,speed:R,lod:L}of h)w.visible=g>=L,w.visible&&(w.position.x=T+F(S*.012*R)*72,w.position.y=M+F(S*.032*R)*10,w.quaternion.copy(i.camera.quaternion));m=!1}return b(0,0),i.tick(b),(S,A=!1,C=!1)=>{v=S,m=A,_=S===3&&C,_||(y=0)}}function qv(i){const t=r0.get(i);if(!t)return;const{lit:e,dim:n,time:s,bank:r}=t[1].uniforms,o=new Te({uniforms:{lit:e,dim:n,time:s,bank:r,tracer:t[3].uniforms.bank},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec2 veil;
      varying vec2 vUv;
      varying vec2 drift;
      void main(){
        vec4 mv=modelViewMatrix*instanceMatrix*vec4(position,1.);
        vUv=uv;
        drift=vec2(veil.x*smoothstep(17.,83.,-mv.z),veil.y);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      uniform sampler2D bank,tracer;
      uniform vec3 lit,dim;
      uniform float time;
      varying vec2 drift,vUv;
      void main(){
        float a=drift.y+time*.15;
        vec2 p=vUv+vec2(.024*sin(a+vUv.y*5.),.076*cos(vUv.x*9.+a*.81)+.037*sin(vUv.x*19.-a));
        vec4 cloud=texture2D(bank,p);
        vec4 thread=texture2D(tracer,vec2(1.-p.x,p.y+.08*sin(a+p.x*8.)));
        float edge=sin(3.14159*vUv.x)*sin(3.14159*vUv.y);
        float opacity=drift.x*edge*(.68*cloud.a+.37*thread.a);
        gl_FragColor=vec4(mix(dim,lit,.46+.48*cloud.r),opacity);
        #include <colorspace_fragment>
      }`}),a=[[-63,237,175,66,121,.815,.45],[-19,213,143,41,99,.17,.36],[19,112,117,25,115,.055,.29],[46,48,154,31,129,.76,.25],[84,-72,194,47,158,.31,.3],[10,-218,151,39,103,.52,.34]],c=a.length*3,l=new ko(new Float32Array(c*2),2),u=s0.clone();u.setAttribute("veil",l.setUsage(Fo));const h=new sn(u,o,c);h.name="Island • low cloud ribbons",h.frustumCulled=!1,h.instanceMatrix.setUsage(Fo),i.scene.add(h);const f=new le;i.tick(d=>{let p=0;for(const[v,g,m,_,y,x,b]of a){const S=(d/y+x)%1,A=Math.min(1,S*8,(1-S)*8);for(let C=0;C<3;C++){const E=d*.079+x*37+C*4.7;f.position.set((S-.5)*730-C*m*.31,v+4*F(E)+C*_*.155,g+10*F(E*.47)+C*12),f.quaternion.copy(i.camera.quaternion),f.rotateZ(.093*F(E*.26)),f.scale.set(m*(1+.12*F(E)),_/(1+C*1.13),1),f.updateMatrix(),h.setMatrixAt(p,f.matrix),l.setXY(p++,b*A*(.81+.19*tt(E*.69))/(1+C*.38),x*32+C*3)}}l.needsUpdate=h.instanceMatrix.needsUpdate=!0})}const{abs:Cn,max:ln,min:xi,sin:$v,cos:iu,sqrt:o0,hypot:Yv,atan2:jv,PI:Zv}=Math;function a0(i,t,e,n,s,r,o,a,c){const l=$v(n),u=iu(n);i.volume(t,e,Cn(u)*s+Cn(l)*r,Cn(l)*s+Cn(u)*r,o,a,(h,f,d)=>{const p=(h-t)*u-(f-e)*l,v=(h-t)*l+(f-e)*u,g=ln(0,Cn(p)-s/2),m=ln(0,Cn(v)-r/2);if(!(g*g+m*m>d*d))return c(p,v,d)})}function Wo(i,t,e,n,s,r,o,a,c){if(!a&&!c)return i.box(t,n,s,o,e,e+r);const l=c/o;a0(i,t,n,a,s,o,e-Cn(c)/2,e+r+Cn(c)/2,(u,h,f)=>{if(!c)return[e,e+r];const d=o0(ln(0,f*f-ln(0,Cn(u)-s/2)**2));return[e+ln(-Cn(c)/2,h*l-d*Cn(l)),e+r+xi(Cn(c)/2,h*l+d*Cn(l))]})}function Kv(i,t,e,n,s,r,o){const a=o.reduce((l,u)=>l[1]>u[1]?l:u);function c(l,u){if(u<=l[0][0])return l[0][1];for(let h=1;h<l.length;h++){const[f,d]=l[h];if(u>f)continue;const[p,v]=l[h-1];return v+(d-v)*(u-p)/(f-p)}return l[l.length-1][1]}a0(i,t,e,n,2*o[o.length-1][0],s,xi(r[0][1],r[r.length-1][1]),a[1],(l,u,h)=>{const f=o0(ln(0,h*h-ln(0,Cn(u)-s/2)**2)),d=l-f,p=l+f;return[xi(c(r,d),c(r,p)),c(o,ln(d,xi(p,a[0])))]})}function Ge(i,t,e,n,s,r,o=0){const a=s.length,c=[[0,s[0][1]],...s,[0,s[a-1][1]]],l=ln(...s.map(d=>d[0]))*2,u=2*Zv/r,h=iu(u/2),f=s.map(d=>d[1]+n);i.volume(t,e,l,l,xi(...f),ln(...f),(d,p,v)=>{const g=d-t,m=p-e,_=Yv(g,m);if(_>l*.5+v)return;const y=jv(g,m)-o,x=_*iu(y-Math.round(y/u)*u),b=ln(0,(x-v)/h),S=(x+v)/h;let A=1/0,C=-1/0;for(let E=1;E<c.length;E++){const[w,T]=c[E-1],[M,R]=c[E];if(ln(w,M)<b||xi(w,M)>S)continue;if(w===M){A=xi(A,T,R),C=ln(C,T,R);continue}const L=(R-T)/(M-w),I=T+(ln(b,xi(w,M))-w)*L,O=T+(xi(S,ln(w,M))-w)*L;A=xi(A,I,O),C=ln(C,I,O)}if(A<=C)return[n+A,n+C]})}const Jv=Math.PI*2,cf=new U,mo=new U,Is=new U,Oa=new ut,Pe=(i,t)=>new ut(i).multiplyScalar(t),Be=(i,t,e,n)=>[i+Math.sin(n)*e,t+Math.cos(n)*e];function Qv(i){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d");for(let r=0;r<8;r++){const o=r%3?128:102.4,a=i()*o;for(let c=-1;c*o<512;c++){const l=Math.round(c*o+a),u=64*r,h=223+i()*30;if(e.fillStyle="rgb("+h+","+h+","+h+")",e.fillRect(l,u,Math.ceil(o)+1,64),e.fillStyle="rgba(80,65,60,.25)",e.fillRect(l,u,o+1,1),e.fillRect(l,u,1,64),e.fillStyle="#ffffff6b",e.fillRect(l,u+1,o,1),i()>.45)continue;e.strokeStyle="#5e524945",e.beginPath();let f=l+i()*o;e.moveTo(f,u);for(let d=1;d<7;d++)e.lineTo(f+=i()*10-4,u+d*5);e.stroke()}}for(let r=0;r<3e3;r++)e.fillStyle=r%4?"#6b635109":"#7a745419",e.fillRect(i()*512,i()*512,i()*6+1,i()**3*42+1);const n=e.getImageData(0,0,512,512);for(let r=0;r<n.data.length;r+=4){const o=i()*22-11;for(let a=0;a<3;a++)n.data[r+a]+=o}e.putImageData(n,0,0);const s=new Pu(t);return s.wrapS=s.wrapT=Vr,s.colorSpace=An,s.anisotropy=4,new Ue({map:s,vertexColors:!0,side:Me})}class Ti{constructor(t,e,n){this.material=t,this.random=e,this.onDetail=n}material;random;onDetail;foliage;positions=[];normals=[];colors=[];uvs=[];indices=[];face(t,e,n,s,r){const o=this.positions.length/3;Oa.set(t),cf.set(n[0]-e[0],n[1]-e[1],n[2]-e[2]),mo.set(s[0]-e[0],s[1]-e[1],s[2]-e[2]),Is.crossVectors(cf,mo).normalize();const a=Math.abs(Is.y)>.68;mo.set(Is.z,0,-Is.x).normalize();for(const[c,l,u]of r?[e,n,s,r]:[e,n,s])this.positions.push(c,l,u),this.colors.push(Oa.r,Oa.g,Oa.b),this.normals.push(Is.x,Is.y,Is.z),this.uvs.push((a?c:c*mo.x+u*mo.z)/12,(a?u:l)/12);this.indices.push(o,o+1,o+2),r&&this.indices.push(o,o+2,o+3)}axes(t,e,n,s){const r=Math.sin(s),o=Math.cos(s);return(a,c,l)=>[t+o*a+r*l,e+c,n-r*a+o*l]}block(t,e,n,s,r,o,a,c=0,l=0,u){u&&Wo(u,e,n,s,r,o,a,c,l);const h=this.axes(e,n,s,c),f=r/2,d=a/2,p=h(-f,l/2,d),v=h(f,l/2,d),g=h(f,-l/2,-d),m=h(-f,-l/2,-d),_=h(-f,o+l/2,d),y=h(f,o+l/2,d),x=h(f,o-l/2,-d),b=h(-f,o-l/2,-d);this.face(t,p,v,y,_),this.face(t,v,g,x,y),this.face(t,g,m,b,x),this.face(t,m,p,_,b),this.face(t,_,y,x,b),this.face(t,p,m,g,v)}drum(t,e,n,s,r,o,a=r,c=14,l=!0){const u=(h,f)=>{const[d,p]=Be(e,s,f?a:r,(h-.5)*Jv/c);return[d,n+f*o,p]};for(let h=0;h<c;h++){const f=u(h,0),d=u(h+1,0),p=u(h+1,1),v=u(h,1);this.face(t,f,d,p,v),l&&this.face(t,v,p,[e,n+o,s])}}arch(t,e,n,s,r,o,a,c,l,u=12,h=0,f,d){const p=this.axes(e,n,s,r),v=y=>Array.from({length:u+1},(x,b)=>{const S=(b/u-.5)*Math.PI,A=Math.sin(S)*(o+(h?0:y)),C=y&&h?h:Math.cos(S)*(a+y);return[A,n+C+(d?.(A)??0)]}),g=v(0),m=v(c);f&&Kv(f,e,s,r,l,g,m);const _=(y,x,b)=>{const[S,A]=(x?m:g)[y];return p(S,A-n,b*l*.5)};for(let y=0;y<u;y++){const x=Pe(t,.88+.24*this.random());for(const b of[-1,1])this.face(x,_(y,0,b),_(y+1,0,b),_(y+1,c,b),_(y,c,b));this.face(Pe(t,.72),_(y,0,-1),_(y+1,0,-1),_(y+1,0,1),_(y,0,1)),this.face(t,_(y,c,-1),_(y+1,c,-1),_(y+1,c,1),_(y,c,1))}}ivy(t,e,n,s,r,o){const a=this.axes(t,e,n,s);for(let c=0;c<r*1.5;c++){const l=(this.random()-.5)*r,u=(.15+this.random()**2)*o,h=.035+this.random()*.17,f=.09+this.random()*.22,d=Pe(6725448,.58+this.random()*.66);this.face(d,a(l-f,.19,h),a(l+f,.16,h),a(l+f*.15,-u,h+.12),a(l-f*.17,-u,h+.12));const p=this.foliage??=new Ti(this.material,this.random);for(let v=0;v<u;v+=.7){const g=this.random()>.5?1:-1,m=(.77+.25*Math.cos(35*v+l))*(1-.4*v/u),_=(y,x,b)=>a(l+y*g*m,-v+x*m,h+.12*v/u+b*m);p.face(Pe(d,1.09+.39*Math.cos(19*v)),_(0,.08,.02),_(.46,.26,.18),_(.76,-.41,.22),_(.18,-.33,.16)),p.face(Pe(d,.86),_(.18,-.33,.16),_(.76,-.41,.22),_(.6,-.64,.15)),p.face(Pe(d,1.13),_(0,-.16,.04),_(-.66,-.47,.29),_(-.46,-.99,.18),_(-.08,-.83,.14))}}}flush(t,e,n=!0){const s=new re;s.setAttribute("position",new Rt(this.positions,3)),s.setAttribute("normal",new Rt(this.normals,3)),s.setAttribute("color",new Rt(this.colors,3)),s.setAttribute("uv",new Rt(this.uvs,2)),s.setIndex(this.indices);const r=new Qt(s,this.material);if(r.name=e,r.castShadow=n,r.receiveShadow=!0,t.add(r),this.foliage){const o=this.foliage.flush(t,e+" · vine leaves",!1);this.onDetail?.(o),this.foliage=void 0}return this.positions=[],this.normals=[],this.colors=[],this.uvs=[],this.indices=[],r}}const kn=Math.PI*2,Ke=15841126,hc=16770495,Hi=3690073,$i=2061187;function Hu(i,t,e,n,s,r){const o=(a,c)=>{const[l,u]=Be(0,t,n+c,a*kn/80);return[l,e,u]};for(let a=0;a<80;a++)i.face(r,o(a,0),o(a+1,0),o(a+1,s),o(a,s))}function t_(i,t){const e=[[25.7,24.8],[22.8,26.3],[17.5,28.1],[10,29.28],[4.6,29.5]],n=e.slice().reverse().map(([r,o])=>[r-.18,o-.1]);Ge(i,0,-24,0,[[4.6,28.94],...n,[25.88,24.7],[25.88,30]],32,Math.PI/32);function s(r,o,a=0){const[c,l]=e[o],[u,h]=Be(0,-24,c,r);return[u,l+a,h]}for(let r=0;r<32;r++){const o=r*kn/32,a=o+kn/32;for(let c=1;c<e.length;c++)t.face(Pe(r%2?$i:Hi,.72+.15*c),s(o,c-1),s(o,c),s(a,c),s(a,c-1)),t.face(Ke,s(o-.007,c-1,-.04),s(o-.007,c,-.04),s(o+.007,c,-.04),s(o+.007,c-1,-.04))}for(const[r,o]of e)Hu(t,-24,o-.1,r-.18,.36,Ke);t.drum($i,0,29,-24,4.65,.43,4.65,32),t.drum(Ke,0,29,-24,4.75,.09,4.79,32),t.drum(hc,0,28.94,-24,3.95,.08,3.95,32)}function e_(i){for(const[e,n,s]of[[6,.73,Hi],[5.89,.13,Ke],[6.7,.13,Ke],[11,.15,$i],[13,.21,Hi],[18,.87,Hi],[18.2,.09,Ke],[18.68,.09,Ke],[22,.17,$i]])Hu(i,-24,4.218+(s===Ke?.006:0),e,n,s);for(let e=0;e<32;e++){const n=e*kn/32,s=i.axes(0,4.218+.004,-24,n),r=e%4===0?17:e%2===0?14.8:10;i.face($i,s(-.61,0,7.4),s(0,0,r),s(0,0,6.96)),i.face(Ke,s(.61,0,7.4),s(0,0,r),s(0,0,6.96));for(let o=0;o<5;o++){const[a,c]=Be(0,-24,19.1,n+o*kn/160);i.block(Hi,a,4.218,c,.069,o%2?.009:.012,o?.39:.83,n)}}}function n_(i,t){for(let e=0;e<16;e++){const n=e*kn/16,[s,r]=Be(0,-24,20.4,n),o=t.axes(s,4.2,r,n);if(e%8===0)continue;t.block(Hi,...o(0,.3,0),5.6,.29,1.27,n),t.block(hc,...o(0,.59,0),5.75,.11,1.35,n),Wo(i,s,4.2,r,5.75,.7,1.35,n,0);for(const u of[-1,1])t.block(Ke,...o(2.2*u,0,0),.4,.41,1.09,n);if(e%2===0)continue;const[a,c]=Be(0,-24,23.9,n+kn/32),l=t.axes(a,0,c,n+kn/32);t.block(Ke,...l(0,21.33,0),3.27,.18,.18,n+kn/32,0,i),Wo(i,...l(0,8,-.23),2.6,13.4,.52,n+kn/32,0);for(const u of[-1,1])t.face(u>0?$i:3049362,l(0,21.4,-.2),l(u*1.3,21.4,0),l(u*1.28,10,-.28),l(0,8,-.39)),t.face(Ke,l(u*1.18,21.4,-.11),l(u*1.27,21.4,-.11),l(u*1.25,10,-.34),l(u*1.16,10,-.34)),t.face(Ke,l(0,17.4,-.4),l(u*.78,14.8,-.4),l(0,11,-.5)),t.face($i,l(0,16.15,-.46),l(u*.44,14.8,-.46),l(0,12.7,-.52))}}function i_(i){const t=new ze,e=[],n=[],s=[[.01,-2.12],[.87,-.18],[.93,.43],[.61,1.29],[.01,2.07]],r=[1469658,4644604,4173043,12976127,6000122,8847103,2062010];function o(b,S){const[A,C]=s[S],[E,w]=Be(0,0,A,(b+.16*S)*kn/7);e.push(E,C,w);const T=Pe(r[(b+2*S)%7],.94);n.push(T.r,T.g,T.b)}for(let b=0;b<7;b++)for(let S=0;S<4;S++)o(b,S),o(b+1,S),o(b+1,S+1),o(b,S),o(b+1,S+1),o(b,S+1);const a=new re;a.setAttribute("position",new Rt(e,3)),a.setAttribute("color",new Rt(n,3)),a.computeVertexNormals();const c=new Qt(a,new Ho({vertexColors:!0,flatShading:!0,transparent:!0,roughness:.22,opacity:.67,emissive:1329567,emissiveIntensity:.74})),l=new Qt(new Ri(.63),new We({color:12648447}));l.scale.y=2.47,t.add(c,l);const u=new $p(5036543,115,24,1.78),h=new Qt(new _c(1.34,36),new We({color:4379903}));h.rotation.x=-Math.PI/2,h.position.set(0,5.794,-30),i.scene.add(t,u,h);const f=[2.42,2.73,3.03].map((b,S)=>{const A=new Qt(new Jo(b,S===1?.095:.052,6,72),new Ho({color:S===1?16763748:10936319,emissive:S===1?5845780:4162477,roughness:.61}));return A.position.set(0,8.68,-30),i.scene.add(A),A}),d=4;i.volume(0,-30,2*d,2*d,5.5,13.85,(b,S,A)=>{const C=Math.max(0,Math.hypot(b,S+30)-A);if(C>=d)return;const E=Math.sqrt(d*d-C*C);return[Math.max(5.5,8.51-E),9.85+E]});const p=new Float32Array(378),v=new re;v.setAttribute("position",new Je(p,3));const g=new Yi(v,new Zo({color:9173759,size:.078,blending:li,depthWrite:!1}));g.position.set(0,5.8,-30),v.boundingSphere=new ei(new U(0,4,0),9),i.scene.add(g);let m=0,_=0,y=0;const x=()=>(m=8,"风轮再度转动，穹顶深处传来悠长的回响。");return i.interact(0,6,-30,8,"唤醒风之心",x),i.tick((b,S)=>{if(i.camera.position.distanceToSquared(h.position)>170**2){t.visible=h.visible=g.visible=!1;for(const C of f)C.visible=!1;u.intensity=0;return}t.visible=h.visible=g.visible=!0,m=Math.max(0,m-S),_=De.damp(_,m>0?1:0,1.8,S),y+=S*(1+_*3);const A=8.68+.17*Math.sin(y*.85)+_;t.position.set(0,A,-30),t.rotation.y=y*.38,l.rotation.y=y,u.position.copy(t.position),u.intensity=161+41*Math.cos(y*1.35)+_*249,c.material.emissiveIntensity=.67+.3*Math.cos(y*1.35)+_*.4;for(const[C,E]of f.entries())E.visible=!0,E.position.y=A,E.rotation.set(.46+.52*Math.sin(y*.28+C*2.1),y*(.21+.05*C)+C*1.7,0),E.scale.setScalar(1+.28*_);for(let C=0;C<p.length/3;C++){const E=(C*.1149+y*(.04+C%15*.005))%1,w=C*12.135+y*.58,T=(.81+5*E*E+.73*Math.sin(C))*(1+.34*_);p[3*C]=T*Math.cos(w),p[3*C+1]=E*8.6,p[3*C+2]=T*Math.sin(w)}v.attributes.position.needsUpdate=!0}),x}function s_(i,t){t_(i,t),e_(t),n_(i,t),t.drum(Hi,0,4.2,-30,4.35,.17,4,40),t.drum(hc,0,4.37,-30,3.7,.16,3.44,40),t.drum(Ke,0,4.53,-30,3.11,.18,2.71,40),t.drum($i,0,4.71,-30,2.55,.77,2.18,20),t.drum(Ke,0,5.48,-30,2.24,.16,2.42,40),t.drum(Hi,0,5.64,-30,2.42,.14,2.5,40),Hu(t,-30,5.79,1.43,.12,Ke),i.floor((n,s)=>{const r=Math.hypot(n,s+30);return r<3.44?4.53:r<4.05?4.37:void 0}),Ge(i,0,-30,0,[[4.35,4.2],[4,4.37],[3.7,4.37],[3.44,4.53],[3.11,4.53],[2.71,4.71],[2.6,4.71],[2.6,4.81],[2.32,5.48],[2.42,5.64],[2.5,5.79]],40);for(let n=0;n<20;n++){const s=n*kn/20,[r,o]=Be(0,-30,2.39,s),a=t.axes(r,4.81,o,s);if(t.face(Ke,a(0,0,.21),a(.27,.28,.032),a(0,.59,-.068),a(-.27,.28,.032)),n%5!==2)continue;const[c,l]=Be(0,-30,3.32,s+kn/40);t.drum(Hi,c,4.37,l,.56,.43,.4,8),t.drum(hc,c,4.8,l,.39,1.54,.32,8),t.drum(Ke,c,6.34,l,.43,.14,.39,8),t.drum($i,c,6.48,l,.4,.64,.014,8),i.circle(c,l,.49,4.2,7.12)}const e=t.flush(i.scene,"Nautical vault · meridian floor and seats");return i.tick(()=>{e.visible=i.camera.position.distanceToSquared(e.geometry.boundingSphere?.center??e.position)<270**2}),i_(i)}const Vs=14265208,gs=16767652,Xs=11695439,su=7836995,yo=272,Vu=[{start:.09,end:.884,r:239,y:14,count:7,breaches:[2]},{start:1.115,end:1.859,r:233,y:5.5,count:7,breaches:[3,4,5,6]},{start:2.08,end:2.93,r:237,y:10,count:8,breaches:[2]}];function r_(i,t){for(const{start:e,end:n,r:s,y:r,count:o}of Vu){const a=(n-e)/o,c=Math.sin(a/2)*s;for(let l=0;l<=o;l++){const u=e+a*l,h=Math.PI/2-u,[f,d]=Be(0,0,s,h),p=-30-t.random()*22,v=t.axes(f,r,d,h),g=l===0||l===o,m=g||l%4===0,_=m?5.1:3.6;if(t.drum(Xs,f,p,d,.37*_,11,_,10,!1),t.drum(Vs,f,p+11,d,_,r-p-12.1,.92*_,12,!1),t.drum(gs,f,r-1.19,d,_+.35,1.33,_+.47,12),t.drum(Xs,f,r-22.5,d,_+.18,.91,_+.18,12,!1),t.block(Xs,...v(0,p-r+10,-23),5.1,5.3,45,h,0,i),t.block(Vs,...v(0,p*.5-r+1,-23),4.45,5.1,45,h,p+12,i),Ge(i,f,d,0,[[.37*_,p],[_,p+11]],10),Ge(i,f,d,0,[[_,p+11],[.92*_,r-1.19],[_+.35,r-1.19],[_+.47,r+.14]],12),i.circle(f,d,_+.18,r-22.5,r-21.59),m&&(t.drum(Vs,f,r,d,_*.91,4.5,_*.88),t.drum(gs,f,r+4.46,d,_*.92,.77,_*.96),i.circle(f,d,_*.96,r,r+5.23),g?(t.drum(4489076,f,r+5.23,d,_*.95,2.5,_*.61,12,!1),t.drum(5541495,f,r+7.73,d,_*.61,2.27,.82,12),t.drum(14921034,f,r+10,d,.82,2.17,.03,10),Ge(i,f,d,r,[[_*.95,5.23],[_*.61,7.73],[.82,10],[.03,12.17]],12)):(t.drum(su,f,r+5.2,d,_*.94,.5,_*.84),i.circle(f,d,_*.94,r+5.2,r+5.7)),t.ivy(...v(0,4.8,_*.91),h,_*1.15,13)),l===o)continue;const y=h-a/2,[x,b]=Be(0,0,s*Math.cos(a/2),y),S=t.axes(x,r,b,y),A=15+l%3*1.9,C=c-2.09;t.arch(Pe(Vs,.94+.13*t.random()),x,r-A-5,b,y,C,A,1.25,6.26,16,A+3,i),t.arch(gs,x,r-A-5,b,y,C,A,1.19,7.2,16,0,i),t.block(Xs,x,r-2.1,b,2*c,1.3,7.25,y,0,i),t.block(gs,x,r-.8,b,2*c,.8,7.47,y,0,i);for(const E of[-1,1])t.block(Vs,...S(0,0,E*3.43),c*2,.81,.64,y,0,i);t.block(5803907,...S(0,0,0),c*2,.21,6.2,y,0,i),l%4!==2&&(t.block(su,...S(0,.77,3.49),1.68*c,.34,.96,y,0,i),t.ivy(...S((t.random()-.5)*c,.91,4.01),y,c*.8,A*.83))}t.flush(i.scene,"Suspended aqueduct · "+e)}o_(i,new Ti(t.material,ne(8931),t.onDetail))}function o_(i,t){for(const{start:o,end:a,r:c,y:l,count:u,breaches:h}of Vu){const f=(a-o)/u,d=yo*Math.sin(f/2),p=yo-c,v=l-24,g=m=>m>=0&&m<u&&!h.includes(m);for(let m=0;m<=u;m++){const _=g(m-1),y=g(m);if(!_&&!y)continue;const x=Math.PI/2-o-m*f,[b,S]=Be(0,0,yo,x),A=t.axes(b,v,S,x),C=!_||!y,E=C||m%3===0,w=E?5.95:4.8,T=-25-t.random()*12,M=[[0,T],[w*.38,T],[w*.82,T+6],[w*.88,-15],[w,-14.4],[w,-13.2],[w*.93,-12.7],[w,-3],[w+.43,-2.5],[w+.43,.44]];E?M.push([w*.9,.5],[w*.89,3.4],[w*.93,3.55],[w*.93,4.1],[w*.79,6.2],[w*.56,7.85],[w*.19,9.1],[.12,9.26]):M.push([w*.81,.7],[w*.73,1.07]),Ge(i,b,S,v,M,12);for(let Y=1;Y<M.length;Y++){const[B,G]=M[Y-1],[rt,Ot]=M[Y],Pt=Y>=14?7831914:Y===5||Y===9||Y===13?14868415:Y<4?8223082:11710368;t.drum(Pe(Pt,.86+t.random()*.22),b,v+G,S,B,Ot-G,rt,12,Y===M.length-1)}if(t.block(8223082,...A(0,-5,-p/2),4.8,3.6,p,x,0,i),t.block(14868415,...A(0,-1.4,-p/2),5.05,.82,p,x,0,i),t.block(11710368,...A(0,-12,-p/2),3.3,3.2,p,x,-16,i),C){const Y=_?-1:1;for(let B=0;B<3;B++){const G=3.9-B*.95+t.random();t.block(B===2?14868415:11710368,...A(Y*(4.5+G/2),-5.9+B*1.96,-.31),G,1.98,8.8-B*.35,x,0,i)}t.ivy(...A(0,3.3,w*.92),x,4.1,18)}if(!y)continue;const R=x-f/2,[L,I]=Be(0,0,yo*Math.cos(f/2),R),O=t.axes(L,v,I,R),V=11.4+2.8*t.random(),k=d-3.75;t.arch(Pe(11710368,.87+.22*t.random()),L,v-6-V,I,R,k,V,1,8,10,V+3,i),t.arch(8223082,L,v-6-V,I,R,k,V,1.14,8.56,10,0,i),t.block(8223082,L,v-3,I,2*d,1.26,8.9,R,0,i),t.block(14868415,L,v-1.74,I,2*d,1.74,9.2,R,0,i),t.block(7707274,L,v,I,2*d,.12,4.7,R,0,i);for(const Y of[-1,1]){if(t.block(14868415,...O(0,0,Y*4.23),d*2,.8,.72,R,0,i),t.random()<.3)continue;const B=(t.random()-.5)*7,G=6+8*t.random();t.block(su,...O(B,.77,Y*4.23),G,.43,1.09,R,0,i),t.ivy(...O(B,.96,Y*4.7),Y<0?R+Math.PI:R,G*.64,10+t.random()*10)}}t.flush(i.scene,"Broken outer aqueduct · "+o)}}function a_(i,t){t.drum(Xs,-15,3.8,20,4.8,.44,4.6,36),t.drum(Vs,-15,4.24,20,4.38,.57,4.49,36,!1),t.drum(gs,-15,4.81,20,4.59,.25,4.55,36,!1),t.drum(gs,-15,5.06,20,4.55,0,4.03,36,!1),t.drum(Xs,-15,5.06,20,4.03,-.6,4.03,36,!1),t.drum(5290431,-15,4.52,20,4.04,.3,4.04,36),t.drum(Vs,-15,4.83,20,1.35,1.13,.68),t.drum(gs,-15,5.96,20,.68,.63,1.61),t.drum(5487561,-15,6.59,20,1.6,.06,1.61),t.drum(Xs,-15,6.65,20,.66,1.05,.29),t.drum(gs,-15,7.7,20,.37,.21,.42),Ge(i,-15,20,0,[[4.8,3.8],[4.6,4.24],[4.38,4.24],[4.49,4.81],[4.59,4.81],[4.55,5.06],[4.03,5.06],[4.03,4.82]],36),Ge(i,-15,20,0,[[1.35,4.82],[.68,5.96],[1.61,6.59],[1.61,6.65],[.66,6.65],[.29,7.7],[.42,7.91]],14),t.flush(i.scene,"Rain cistern");const s=new Float32Array(3*960),r=new re;r.setAttribute("position",new Je(s,3));const o=new Yi(r,new Zo({color:13630207,size:.105,transparent:!0,opacity:.71,depthWrite:!1}));r.boundingSphere=new ei(new U(0,3,0),6),o.position.set(-15,4,20),i.scene.add(o);let a=0;i.interact(-15,5,20,7.5,"轻触泉水",()=>(a=1,"水珠升入风中，落在铜制的莲瓣上。")),i.tick((c,l)=>{if(o.visible=i.camera.position.distanceToSquared(o.position)<200**2,!!o.visible){a=Math.max(0,a-l*.21);for(let u=0;u<960;u++){const h=(c*.86+u%80/80)%1,f=Math.floor(u/80)*Math.PI/6,d=.03+3.31*h+.031*Math.sin(u);s[u*3]=Math.sin(f)*d,s[u*3+1]=3.9-3.06*h+(8.5+9*a+.32*Math.cos(c*1.2+f))*h*(1-h)+.04*Math.sin(u*17),s[u*3+2]=Math.cos(f)*d}r.attributes.position.needsUpdate=!0}})}const $s=15127468,Nr=16777183,fc=13015903,Gu=7838587,Xo=Math.PI,c0=-1.82,l0=[[-.96,.43,Gu],[-.1,.73,fc],[.76,1.02,$s],[1.88,1.29,Nr]];function c_(i,t,e){const{x:n,z:s,r,rz:o}=e,a=o?4:48,c=(h,f,d)=>{if(o)return[n+(h===1||h===2?1:-1)*(r+f),d,s+(h===0||h===1?1:-1)*(o+f)];const p=h*2*Xo/a;return[n+Math.sin(p)*(r+f),d,s+Math.cos(p)*(r+f)]};let l=c0,u=-1.7;for(const[h,f,d]of l0){const p=l,v=u;for(let g=0;g<a;g++){const m=(g+1)%a,_=c(g,p,f),y=c(m,p,f);t.face(Pe(d,.75),c(m,p,v),c(g,p,v),_,y),t.face(Pe(d,.84+.16*t.random()),_,c(g,h,f),c(m,h,f),y),f>yn&&t.face($s,c(g,h,yn-.25),c(m,h,yn-.25),c(m,h,f),c(g,h,f))}i.volume(n,s,2*(r+h),2*((o??r)+h),v,f,(g,m,_)=>{const y=Vo(e,g,m);if(y>=p-_&&y<=h+_)return[v,f]}),l=h,u=f}}function Wu(i,t,e,n,s,r,o,a=!1){const c=a?[[1.45,-.36],[1.45,.31],[1.15,.57],[1,.94],[.9,r],[.74,r+.21]]:[[1.45,-.36],[1.45,.31],[1.15,.57],[1,.94],[.76,r-1.02],[.93,r-.86],[.92,r-.65],[1.34,r-.36],[1.38,r]],l=[$s,Nr,fc,$s,Nr,Gu,Nr,$s],u=c.map(([h,f])=>[h*o,f]);for(let h=1;h<u.length;h++){const[f,d]=u[h-1],[p,v]=u[h];t.drum(l[h-1],e,s+d,n,f,v-d,p,10,h===u.length-1)}Ge(i,e,n,s,u,10)}function l_(i,t,e){if(e.arc===void 0)return;const n=7,s=Xo/n,r=e.r+1.24,o=5.9,a=1.29;for(let c=0;c<=n;c++){const l=s*c-e.arc,[u,h]=Be(e.x,e.z,r,l);if(Wu(i,t,u,h,a,c===n?2.18:o,.47,c===n),c>=n-1)continue;const f=l+s/2,d=r*Math.sin(s/2),[p,v]=Be(e.x,e.z,r*Math.cos(s/2),f);t.arch($s,p,a+o,v,f,d-.38,1.55,.46,1.06,8,2.09,i),t.block(Nr,p,a+o+2.09,v,2*d+.37,.27,1.38,f,0,i),c%3===0&&(t.block(Gu,p,a+o+2.36,v,1.93*d,.16,1.24,f,0,i),t.ivy(p,a+o+2.46,v,f+Xo,d*1.52,3))}}function u_(i,t,e,n){Wu(i,t,e+4.55,n-6.12,yn,1.62,1.09,!0);const s=-.7;for(const[r,o,a,c]of[[-4,1.04,4.72,.06],[.33,.96,3.3,-.11],[3.71,.89,2.9,.12],[5.95,1.33,.75,.16]]){const[l,u]=Be(e,n,r,s),h=yn+o-.054,f=t.axes(l,h,u,s+c),d=a/2,p=(v,g)=>f(Math.cos(v*Xo/6)*o,Math.sin(v*Xo/6)*o,g);for(let v=0;v<12;v++)t.face(v%2?$s:Nr,p(v,-d),p(v+1,-d),p(v+1,d),p(v,d)),t.face(fc,p(v,d),p(v+1,d),f(0,0,d)),t.face(fc,p(v+1,-d),p(v,-d),f(0,0,-d));Wo(i,l,h-o,u,o*2,o*2,a,s+c,0)}}function h_(i,t){const e=ne(1704),n=new Ti(t.material,e,t.onDetail);for(const o of Ei)c_(i,n,o),l_(i,n,o);i.floor((o,a)=>{for(const c of Ei){if(Math.abs(o-c.x)>c.r+2||Math.abs(a-c.z)>(c.rz??c.r)+2)continue;const l=Vo(c,o,a);if(l>=c0){for(const[u,h]of l0)if(l<=u)return h}}});const s=ne(2718),r=(o,a,c,l)=>{const u=c>l,h=Math.max(c,l),f=Math.ceil(h/2.1),d=Math.min(c,l)/2,p=d<1,v=(g,m)=>u?[o+g,yn+.032,a+m]:[o+m,yn+.032,a+g];for(let g=0;g<f;g++){if(p&&s()<.135)continue;const m=(g/f-.5)*h,_=m+h/f,y=()=>s()**4*(p?.72:.38),x=Pe(p?14534545:16176024,.79+s()*.22);n.face(x,v(m+y(),d-y()),v(_-y(),d-y()),v(_-y(),-d+y()),v(m+y(),-d+y()))}};for(const{x:o,z:a,rx:c,rz:l}of Qo){const u=c-1.5,h=l-1.5;for(const f of[-1,1])r(o+f*u,a,1.44,2*h+1.44),r(o,a+f*h,2*u-1.44,1.44);if(!(c<20)){r(o,a,2*u-1.44,2.28);for(const f of[-1,1])r(o,a+f*(h+.42)/2,2.2,h-1.86);u_(i,n,o+(o<0?16:-15),a+(o<0?-16:14));for(let f=0;f<6;f++){if(o>0&&f===2)continue;const d=o-2.97,p=a+(f-2.5)*9.5,v=[18.3,16.9,2.1,15.2,1.19,12.8][f];Wu(i,n,d,p,yn,v,1.08,v<3),(f===1||f===3)&&n.ivy(d,yn+v,p+1.12,0,2.3,7.5)}}}n.flush(i.scene,"Garden porticoes and stepped cisterns"),f_(i,ne(1457))}function f_(i,t){const e=new Ki(1,0),{position:n,normal:s}=e.attributes,r=[];for(let u=0;u<n.count;u++){const h=.81+.35*n.getY(u);r.push(h,h,h*.9),s.setXYZ(u,n.getX(u),n.getY(u),n.getZ(u))}e.setAttribute("color",new Rt(r,3));const o=new sn(e,new Ue({vertexColors:!0}),2250),a=new le;let c=0;function l(u,h,f,d){d>4&&i.circle(u,h,.34,yn,yn+.64*d);for(let p=0;p<5;p++){const v=f*(p?.35+.35*t():.78);a.position.set(u+(p?.55*f*Math.sin(2.4*p):0),yn+(p?.32:.48)*d,h+(p?.55*f*Math.cos(2.4*p):0)),a.scale.set(v,d*(p?.39:.62),v),a.rotation.y=t()*6.28,a.updateMatrix(),o.setMatrixAt(c,a.matrix),o.setColorAt(c++,Pe(p?3703880:5410902,.72+.53*t()))}}for(const{x:u,z:h,rx:f,rz:d}of Qo){for(let p=0;p<132;p++){const v=(t()*2-1)*(f-4),g=(t()*2-1)*(d-4);if(f>20&&(Math.abs(v)<5.8||Math.abs(g)<3.6)||Ei.some(_=>Vo(_,u+v,h+g)<3.44))continue;const m=.71+t()*1.33;l(u+v,h+g,m,m*(.79+t()*.69))}if(f>20)for(const p of[-1,1])for(let v=0;v<4;v++){const g=u+3.14,m=h+p*(7.8+v*5.78);if(Ei.some(y=>Vo(y,g,m)<3.6))continue;const _=4.5+2.3*t();u<0&&p>0&&v===0?l(g,m,.87,1.12):l(g,m,1.27,_)}}o.count=c,o.castShadow=o.receiveShadow=!0,i.scene.add(o)}const u0=[{height:35,r:4.1,points:[[54,65],[78,64],[103,63],[128,60],[151,52],[175,41],[186,16],[190,-9],[188,-34],[179,-57]]},{height:58,r:3.8,points:[[34,18],[55,22],[77,20],[99,14],[118,4],[133,-11],[144,-31]]}];function d_(i,t){const e=ne(5389),n=new Ti(t.material,e,t.onDetail),s=9860177,r=15586197,o=8165452;for(const[a,{height:c,r:l,points:u}]of u0.entries()){const h=a?14270352:12098935;for(const f of[-1,1]){for(const[d,[p,v]]of u.entries()){const g=p*f,m=d===0||d===u.length-1,_=l*(m?1.28:1),y=Math.min(0,i.ground(g,v)-2),x=c+(m?5:1);n.drum(h,g,y,v,_*1.18,x-y,_*.89,12),i.circle(g,v,_*1.18,y,x);for(const[k,Y,B]of[[c-4,.99,s],[c-3,1.07,r],[x,1,s],[x+.62,1.04,r]])n.drum(B,g,k,v,_*Y,.66,_*Y,12),i.circle(g,v,_*Y,k,k+.66);if(n.drum(m?3370600:8951878,g,x+1.28,v,_*.93,m?3.8:2.15,_*.53,12),n.drum(m?12031312:9936977,g,x+(m?5.08:3.43),v,_*.53,1.8,.17,12),i.circle(g,v,_*.93,x+1.28,x+(m?6.88:5.23)),d===u.length-1)break;const[b,S]=u[d+1],A=(b-p)*f,C=S-v,E=Math.hypot(A,C),w=Math.atan2(-C*f,A*f),T=g+A/2,M=v+C/2,R=n.axes(T,0,M,w),L=E*.5-l*.59,I=Math.min(16,L*1.54),O=c-I-5.4,V=Pe(h,.91+e()*.15);n.arch(V,T,O,M,w,L,I,1.5,8,12,I+3.45,i),n.arch(s,T,O,M,w,L,I,.77,8.67,12,0,i),n.arch(r,T,O,M,w,L+.77,I+.77,.46,8.45,12,0,i);for(const k of[-1,1])n.block(V,...R(k*(E/2-l*.31),O,0),l*.64,I+3.5,8,w,0,i),n.block(s,...R(k*(L+.36),3,0),.75,O-3,8.7,w,0,i),n.block(r,...R(k*(L+.77),O-.5,0),1.78,.71,9.05,w,0,i);n.block(s,...R(0,c-2,0),E,.76,9.25,w,0,i),n.block(r,...R(0,c-1.24,0),E,1.25,10.3,w,0,i),n.block(o,...R(0,c,0),E,.41,9.82,w,0,i),n.block(14007436,...R(0,c+.4,0),E,.12,3.6,w,0,i);for(const k of[-1,1])n.block(r,...R(0,c+.28,k*4.75),E,.88,.71,w,0,i);n.block(14266468,...R(0,c-5.66,0),1.43,2.6,8.92,w,0,i),d%3!==2&&n.ivy(...R((e()-.5)*E*.59,c+1.29,5.19),w,4+e()*8,5+10*e())}n.flush(i.scene,"Hanging gardens "+a+" / "+f)}}}const Us=14393948,lf=16768912,zi=2650734,Ns=7685422,uf=3157301,Ar=4.15,dc=206,h0=213.55,p_=2.49,tn=i=>Ar+p_*Math.max(0,(i-dc)/(h0-dc));function m_(i){const t=ne(2675),e=new Ti(new Ue({vertexColors:!0,side:Me}),t);function n(h,f,d,p){const v=f-h,g=tn(f)-tn(h),m=(h+f)/2,_=.38;i.floor((x,b)=>b>=h&&b<=f&&Math.abs(x)<=d/2?tn(b):void 0),e.block(Ns,0,tn(m)-_,m,d,_-.097,v,0,g,i);const y=v/p;i.volume(0,m,d,v,tn(h)-.12,tn(f),(x,b,S)=>[Math.max(tn(h),tn(b-S))-.12,Math.min(tn(f),tn(b+S))]);for(let x=0;x<p;x++){const b=h+(x+.5)*y,S=tn(b),A=Pe(x%3?11958855:12945238,.81+.26*t());e.block(A,0,S-.107,b,d,.107,y-.019,0,(y-.019)*g/v);for(const C of[-1,1]){const E=C*(d/2-.39);e.drum(uf,E,S-.022,b,.039,.028,.032,6);const w=(.05+.29*t())*(d-1.88)*C,T=(t()-.5)*y*.58,M=(R,L)=>[w+R*C,tn(b+L)+.004,b+L];e.face(Pe(A,.72),M(0,T),M(.36,T+.017),M(.94,T),M(.42,T-.011))}}for(const x of[-1,1])e.block(uf,x*(d/2-.56),tn(m)-.73,m,.32,.36,v,0,g,i),e.block(zi,x*(d/2-.07),tn(m)-.21,m,.16,.268,v,0,g,i)}n(187,198,8,21),n(198,dc,10.8,15),n(dc,h0,2.83,17);for(const h of[-1,1])e.block(Ns,h*3.38,-2.45,204,.55,6.28,.58,0,0,i),e.block(Ns,h*3.38,.43,201.36,.38,.46,5.4,0,-5.22,i),e.block(Ns,h*.84,.16,206,.35,3.64,.38,0,0,i),e.block(Ns,h*.84,2.63,208.7,.32,.39,5.42,0,4.38,i);const s=new We({vertexColors:!0}),r=new Ti(s,t);function o(h,f,d){const p=tn(f),v=(g,m,_,y,x=m,b=e)=>{b.drum(y,h,p+g,f,m,_,x,12),i.circle(h,f,Math.max(m,x),p+g,p+g+_)};v(-.17,.25,.3,zi),v(.12,.174,1.25,Ns);for(const g of[.21,.88,1,1.12])v(g,.189,.079,g===.21?Us:15121529);if(v(1.32,.237,.125,Us),d){v(1.43,.143,.42,zi),v(1.82,.326,.161,Us,.251),v(1.976,.235,.524,16770210,.293,r);for(const g of[-1,1])for(const m of[-1,1])e.block(zi,h+.181*g,p+1.94,f+.181*m,.054,.62,.054,0,0,i);v(2.49,.397,.245,zi,.121),v(2.73,.096,.157,lf,.047)}else v(1.435,.196,.104,zi,.107)}function a(h,f,d){const p=v=>tn(f+v*(d-f))+1.084-.28*Math.sin(Math.PI*v);for(let v=0;v<8;v++){const g=p(v/8),m=p((v+1)/8);e.block(12750419,h,(g+m)/2-.053,f+(v+.5)*(d-f)/8,.108,.106,(d-f)/8,0,m-g,i)}}for(const h of[-1,1]){for(const[d,p]of[[3.64,[188.8,193,197.2]],[5,[198.5,202,205.5]],[1.31,[206.24,209.43,213.22]]])p.forEach((v,g)=>{o(d*h,v,v===193||v===205.5),g&&a(d*h,p[g-1],v)});const f=h*3.54;for(let d=0;d<(h>0?2:1);d++){const p=199.53+d*1.44;e.block(11100468,f,Ar,p,1.28,1.19,1.22,0,0,i);for(const v of[-1,1])e.block(zi,f+v*.416,Ar,p,.114,1.208,1.25,0,0,i),e.block(Ns,f,Ar+.54+v*.48,p,1.31,.15,1.257,0,0,i)}e.block(Us,h*.85,Ar-.016,205.815,1.12,.053,.281,0,0,i)}const c=213.22,l=tn(c)+.96;e.block(zi,0,l,c,2.62,.125,.116,0,0,i);for(const h of[-1.05,0,1.05])e.block(Us,h,l-.018,c,.19,.161,.153,0,0,i);const u=(h,f,d)=>[h*Math.sin(f),Ar+d,193+h*Math.cos(f)];for(let h=0;h<48;h++){const f=h*Math.PI/24,d=f+Math.PI/24;e.face(zi,u(0,f,.009),u(1.21,f,.009),u(1.21,d,.009)),e.face(Us,u(1.21,f,.009),u(1.31,f,.009),u(1.31,d,.009),u(1.21,d,.009))}for(let h=0;h<8;h++){const f=h*Math.PI/4,d=u(h%2?.66:1.1,f,.019);e.face(lf,u(0,f,.019),u(.27,f-.39,.019),d),e.face(Us,u(0,f,.019),d,u(.27,f+.39,.019))}e.flush(i.scene,"South quay • boarding ramp"),r.flush(i.scene,"South quay • navigation lamps",!1),i.tick(()=>s.color.setScalar(1+Et(0,1,i.night)*.37))}const Mn=15386519,Qn=10191721,Fe=16772544,Xu=3508612,Pn=15313999,g_=7116868,Rn=Math.PI,Ks=Rn*2;function Js(i,t,e,n,s,r,o=16,a){a&&Ge(a,e,n,s,r,o);for(let c=1;c<r.length;c++){const[l,u]=r[c-1],[h,f]=r[c];i.drum(t,e,s+u,n,l,f-u,h,o,c===r.length-1)}}function nc(i,t,e,n,s,r,o,a=!1){t.block(Qn,e,n-.3,s,r*3,.65,r*3,0,0,i),Js(t,Fe,e,s,n,[[1.46*r,.35],[1.45*r,.61],[1.12*r,.87],[r,1],[.8*r,o-1.1]],12,i),t.drum(Pn,e,n+.9,s,r*1.06,.17),i.circle(e,s,r*1.06,n+.9,n+1.07),a?(t.drum(Qn,e,n+o-1.11,s,.81*r,.4,.64*r),i.circle(e,s,.81*r,n+o-1.11,n+o-.71),t.ivy(e,n+o-.65,s+.68*r,0,r*1.4,o*.54)):(Js(t,Fe,e,s,n+o,[[.84*r,-1.12],[.84*r,-.8],[1.25*r,-.43],[1.29*r,-.18]],16,i),t.drum(Pn,e,n+o-.89,s,r*.92,.17),i.circle(e,s,r*.92,n+o-.89,n+o-.72),t.block(Mn,e,n+o-.19,s,2.56*r,.3,2.56*r,0,0,i))}function f0(i,t,e,n,s,r,o,a){const c=Pe(Xu,.68+.58*t.random()),l=[[1,0],[.95,.14],[.83,.39],[.66,.59],[.4,.78],[.16,.9],[.07,1]];Ge(i,e,s,n,l.map(([h,f])=>[r*h+.07,o*f]),a,Rn/a);const u=(h,f,d)=>{const[p,v]=l[f],[g,m]=Be(e,s,r*p+d,h);return[g,n+o*v,m]};for(let h=0;h<a;h++){const f=h*Ks/a,d=(h+1)*Ks/a,p=Pe(c,.88+t.random()*.21);for(let v=1;v<l.length;v++)t.face(Pe(p,.84+.06*v),u(f,v-1,0),u(d,v-1,0),u(d,v,0),u(f,v,0)),h%2===0&&t.face(Pn,u(f-.014,v-1,.07),u(f+.014,v-1,.07),u(f+.014,v,.07),u(f-.014,v,.07))}t.drum(Pn,e,n-.15,s,r*1.02,.42,r,a,!1),i.circle(e,s,r*1.02,n-.15,n+.27),Js(t,Pn,e,s,n+o,[[.1*r,-.07*o],[.1*r,.01*o],[.044*r,.045*o],[.044*r,.15*o],[.075*r,.18*o],[.045*r,.23*o],[.006*r,.48*o]],10,i)}function pc(i,t,e,n,s,r,o,a,c){const l=o*Math.cos(Rn/c),u=Math.min(a*.31,o*Math.sin(Rn/c)*.5),h=(l+.307)/Math.cos(Rn/c),f=(l+.197)/Math.cos(Rn/c);Ge(i,n,r,s,[[h,-.21],[h,.01],[f,.01],[f,a+.18]],c);for(let d=0;d<c;d++){const p=d*Ks/c,[v,g]=Be(n,r,l+.032,p),m=t.axes(v,s,g,p),_=a-u;e.face(1782330,m(-u,0,0),m(u,0,0),m(u,_,0),m(-u,_,0));for(let y=0;y<6;y++){const x=b=>m(u*Math.sin(b*Rn/6),_+u*Math.cos(b*Rn/6),0);e.face(1782330,m(0,_,0),x(y-3),x(y-2))}t.block(Fe,v,s-.21,g,u*2.7,.22,.55,p),t.arch(Fe,v,s+_,g,p,u,u,.18,.33,6);for(const y of[-1,1])t.block(Qn,...m(y*(u+.085),0,0),.17,_,.3,p);d%3===0&&t.block(Pn,v,s,g,.13,a,.17,p)}}function v_(i,t,e,n,s,r,o,a,c=!1){const l=i.ground(s,r),u=l+a,h=o>13?20:12,f=Pe(t.random()>.5?Mn:Fe,.89+.23*t.random());Js(t,f,s,r,l,[[o*1.12,-10],[o*1.1,.19*a],[o,.24*a],[o,.62*a],[.91*o,.69*a],[.91*o,a]],h,i),t.drum(Qn,s,l+a*.22,r,o*1.09,.68,o*1.06,h,!1),t.drum(Pn,s,l+a*.65,r,o*.99,.51,o*.99,h,!1),Ge(i,s,r,l+a*.22,[[o*1.09,0],[o*1.06,.68]],h),Ge(i,s,r,l+a*.65,[[o*.99,0],[o*.99,.51]],h),pc(i,e,n,s,l+a*.34,r,o,Math.min(10,a*.2),h),pc(i,e,n,s,l+a*.77,r,.91*o,Math.min(8,a*.15),h);for(let d=0;d<h;d+=2){const p=(d+.5)*Ks/h,[v,g]=Be(s,r,o*.99,p);t.drum(Mn,v,l-6,g,o*.14,6+a*.61,o*.094,8),t.drum(Fe,v,l+a*.61,g,o*.118,1,o*.075,8),Ge(i,v,g,l,[[o*.14,-6],[o*.094,a*.61],[o*.118,a*.61],[o*.075,a*.61+1]],8),t.random()<.6&&t.ivy(v,l+a*.62,g,p,o*.46,a*.3),c&&d%3&&t.block(Mn,v,u,g,o*.35,2+t.random()*5,o*.32,p,0,i)}t.drum(Qn,s,u-1.7,r,o*.92,.45,o*.96,h,!1),t.drum(Fe,s,u-1.25,r,o*.96,1.25,o*1.02,h),Ge(i,s,r,u,[[o*.92,-1.7],[o*.96,-1.25],[o*1.02,0]],h),c?(t.drum(g_,s,u,r,o,.52,.92*o,h),i.circle(s,r,o,u,u+.52),t.ivy(s,u+.5,r+o,0,o*.9,a*.41)):f0(i,t,s,u,r,o*.98,o*(.7+t.random()*.63),h)}function __(i,t,e){const r=26*Math.tan(Rn/16);t.drum(Qn,0,3.91,-24,28,.21,28,48),t.drum(Mn,0,4.12,-24,27,.08,27,48),i.circle(0,-24,28,3.91,4.12),i.circle(0,-24,27,4.12,4.2),i.floor((o,a)=>Math.hypot(o,a+24)<27?4.2:void 0);for(let o=0;o<16;o++){const a=o*Ks/16,[c,l]=Be(0,-24,26,a),u=t.axes(c,4,l,a),h=o%8===0,f=h?4.25:3.18,d=h?0:3.8;d&&(t.block(Mn,c,4,l,r*2,d,2.25,a,0,i),t.block(Fe,c,4+d-.27,l,r*2,.4,2.9,a,0,i));for(const g of[-1,1]){const m=(r+f)*.5*g;t.block(Fe,...u(m,d,0),r-f+.44,21-d,2.2,a,0,i),h&&t.block(Qn,...u(m,1,0),r-f+.47,1,2.34,a,0,i)}t.arch(Mn,c,18,l,a,f,5.8,1,2.2,14,7,i),t.arch(Fe,c,18,l,a,f,5.8,.58,3,14,0,i),t.arch(Pn,c,18,l,a,f+.23,6.03,.12,3.08,16,0,i),t.block(Fe,c,25,l,r*2+.45,1.2,3.6,a,0,i),t.block(Pn,c,26.2,l,r*2+.45,.39,3.81,a,0,i),t.block(Mn,c,26.59,l,r*2+.45,2.5,3.25,a,0,i);const[p,v]=Be(0,-24,27.63,a+Rn/16);nc(i,t,p,4,v,1.26,14),o%3!==0&&t.ivy(p,26.6,v,a+Rn/16,4.7,7+t.random()*7)}Js(t,Fe,0,-24,29,[[28.6,0],[28.6,.7],[26,1.1],[25.9,3],[23.3,5],[23.3,12],[22,13]],32,i),pc(i,t,e,0,34.8,-24,23.3,4.7,32),t.drum(Pn,0,41.2,-24,23.4,.63,23.45,32,!1),t.drum(Xu,0,41.83,-24,23.55,5,18.2,32,!1),t.drum(Fe,0,46.83,-24,18.55,15,18.55,24),pc(i,t,e,0,49,-24,18.55,10.5,24),t.drum(Qn,0,61,-24,18.91,.7,19.2,32,!1),t.drum(Fe,0,61.7,-24,19.2,1.5,19.9,32),Ge(i,0,-24,0,[[23.4,41.2],[23.55,41.83],[18.2,46.83]],32),Ge(i,0,-24,0,[[18.55,46.83],[18.55,61.83]],24),Ge(i,0,-24,0,[[18.91,61],[19.2,61.7],[19.9,63.2]],32),f0(i,t,0,63.2,-24,19.55,19,32),t.flush(i.scene,"Observatory · arcaded hall")}function x_(i,t){const e=s=>4.15+(s>35&&s<117?4.5*Math.sin((s-35)*Rn/82):0),n=(s,r,o)=>{const a=(r-s)/o;(r<=35||s>=117)&&i.box(0,(s+r)/2,8,r-s,2.6050000000000004,4.15);for(let c=0;c<o;c++){const l=s+a*(c+.5),u=e(l),h=e(l+a/2)-e(l-a/2),f=l>35&&l<117;t.block(Qn,0,u-(f?1:1.5)-.045,l,f?10.24:8,f?1:1.5,a+.005,0,h);const d=c%2?5:4,p=f?9:7.85;for(let v=0;v<d;v++){const g=(v-(d-1)/2)*p/d;t.block(Pe(Mn,.8+t.random()*.36),g,u-.18,l,p/d-.028,.18,a-.032,0,h)}if(f)for(const v of[-1,1])t.block(Qn,v*4.83,u-.18,l,.65,.47,a,0,h),t.block(Fe,v*4.83,u+.85,l,.52,.18,a,0,h),t.block(Mn,v*4.83,u+.22,l,.31,.68,.36)}};n(-89,-50,23),n(2.5,35,19),n(35,117,50),n(117,187,41),i.floor((s,r)=>Math.abs(s)<(r>=35&&r<=117?5.12:4)&&r>=-89&&r<=187?e(r):void 0),i.volume(0,76,10.24,82,3.1,8.65,(s,r,o)=>{const a=e(r);return[a-1.05-.18*o,a]});for(const s of[-1,1])i.volume(s*4.83,76,.65,82,3.97,9.68,(r,o,a)=>{const c=e(o);return[c-.18-.18*a,c+1.03+.18*a]});for(let s=0;s<=5;s++){const r=35+16.4*s;t.block(Qn,0,-4,r,10.52,e(r)+3.2,2.6,0,0,i);for(const c of[-1,1]){const l=c*4.84;t.drum(Mn,l,-4,r,1.7,e(r)+3.48,1,10),Ge(i,l,r,0,[[1.7,-4],[1,e(r)-.52]],10),Js(t,Fe,l,r,e(r),[[1.17,-.55],[1.17,-.21],[.58,.03],[.48,1.33],[.63,1.37],[.58,1.57],[.07,1.92]],8,i)}if(s===5)continue;const o=e(r+8.2),a=c=>e(r+8.2-c)-o;t.arch(Mn,0,-.19,r+8.2,Rn*.5,6.95,o-1.46,.67,9.7,18,o-.81,i,a),t.arch(Fe,0,-.19,r+8.2,Rn*.5,6.87,o-1.55,.59,10.18,18,0,i,a)}t.flush(i.scene,"Sun bridge and pilgrim path")}function y_(i,t){const s=i.ground(-6,153);Js(t,Mn,-6,153,s,[[1.09,-.2],[1.09,.23],[.8,.43],[.63,1.54],[.93,1.61],[.87,1.82]],8),t.drum(Pn,-6,s+1.5,153,.86,.13,.86,12);const r=t.axes(-6,s+2.88,153,.6);for(const o of[-1,1])for(let a=0;a<6;a++){const c=r(o*.26,-.92+a*.17,0),l=r(o*(1.31+a*.11),-.59+a*.29,.11),u=r(o*(1.51+a*.12),-.49+a*.31,.06),h=r(o*.25,-.58+a*.17,0),f=r(o*.93,-.58+a*.22,.23);t.face(Fe,c,f,h),t.face(Mn,c,l,u,f),t.face(Fe,f,u,h)}for(let o=0;o<40;o++){const a=(c,l,u)=>r(l*Math.cos(c*Ks/40),l*Math.sin(c*Ks/40),u);t.face(Qn,a(o,.92,-.22),a(o,.92,.22),a(o+1,.92,.22),a(o+1,.92,-.22));for(const c of[-1,1])t.face(Pn,a(o,.92,c*.22),a(o,.8,c*.235),a(o+1,.8,c*.235),a(o+1,.92,c*.22)),t.face(Xu,a(o,.8,c*.23),r(0,0,c*.23),a(o+1,.8,c*.23)),o%5===0&&(t.face(Pn,a(o-1.2,.29,c*.24),a(o,.72,c*.24),a(o+1.2,.29,c*.24)),t.face(Fe,a(o,.22,c*.24),r(0,0,c*.46),a(o+5,.22,c*.24)))}i.circle(-6,153,1.09,s,s+1.82),Wo(i,-6,s+1.84,153,4.22,2.1,.53,.6,0),i.circle(-6,153,.47,s+2.64,s+3.12),i.interact(-6,s+2,153,5,"端详日轮石像",()=>"八根金色指针，朝向同一片天空。")}function M_(i,t){for(const e of[-1,1]){const n=6.32*e;nc(i,t,n,4,145,1.47,11);for(let s=0;s<7;s++){const r=120+s*9;if(Math.abs(r-145)<4||s===5)continue;const o=e*(7.5+t.random()*1.7),a=4+t.random()*11;nc(i,t,o,4,r,1,a,s%3!==0)}for(let s=0;s<4;s++){const r=8+s*7;s===2||s===1&&e<0||nc(i,t,e*6,4,r,.78,8,s===3)}}t.arch(Mn,0,15,145,0,5.1,5.1,2.39,2.7,19,0,i),t.arch(Fe,0,15,145,0,5.06,5.06,.31,3.03,19,0,i),t.arch(Pn,0,15,145,0,5.97,5.97,.18,2.92,19,0,i),t.ivy(-5.2,20.2,146.6,0,2.73,6.6),t.ivy(6.2,18,146.54,0,2.52,4.9),t.ivy(-6.32,15,146.95,0,2.38,5.3),t.ivy(6.32,15,146.95,0,2.54,3.6),t.block(Fe,0,19.45,145,1.59,3.5,3.22,0,0,i),y_(i,t),i.interact(0,5,145,6,"读石门铭文",()=>"越过五道拱影，沿着风声寻到蓝色的心脏。"),t.flush(i.scene,"Gate of the winds")}function S_(i){const t=ne(23741),e=(l,u=68)=>{l.geometry.computeBoundingSphere();const h=l.geometry.boundingSphere;i.tick(()=>{const f=h.radius+u+i.quality*74;l.visible=i.camera.position.distanceToSquared(h.center)<f*f})},n=new Ti(Qv(t),t,e),s=new Ti(n.material,t),r=new Ue({vertexColors:!0,side:Me}),o=new Ti(r,t);x_(i,n),M_(i,n),__(i,n,o);const a=[[[-39,-15,13,47],[-35,-47,11,57],[-65,-38,14,38],[-84,-12,11,28],[-58,5,12,26]],[[38,-15,12,43],[35,-45,11,38],[60,-34,14,48],[59,0,9,35],[78,-8,10,25]],[[-92,-65,15,69],[-72,-79,9,46],[-115,-60,10,43],[-138,-32,13,29],[-132,-9,8,21]],[[89,-88,15,30],[120,-94,10,56],[135,-81,7,34],[146,-16,13,38],[164,4,8,22]],[[-67,43,8,38],[-85,39,9,19],[-107,35,12,34],[-126,37,7,41],[-145,28,7,23]],[[82,39,10,33],[126,30,11,31],[107,40,9,31],[99,32,7,42],[146,26,9,24]],[[-88,-127,12,42],[-58,-140,15,27],[42,-150,9,41],[66,-145,12,32],[78,-125,7,19]]];for(const[l,u]of a.entries()){for(const[f,d,p,v]of u)i.wet(f,d,p)||v_(i,n,s,o,f,d,p,v,v<25);n.flush(i.scene,"Wind towers "+l);const h=s.flush(i.scene,"Carved window surrounds "+l,!1);e(h,110)}o.flush(i.scene,"Celestial windows",!1);const c=s_(i,n);return h_(i,n),d_(i,n),r_(i,n),a_(i,n),m_(i),i.tick(()=>r.emissive.setHex(16759370).multiplyScalar(i.night*1.28)),c}class Sc extends Qt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new _n;const n=this,s=e.color!==void 0?new ut(e.color):new ut(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||Sc.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,u=new vi,h=new U,f=new U,d=new U,p=new ce,v=new U(0,0,-1),g=new me,m=new U,_=new U,y=new me,x=new ce,b=this.camera,S=new hi(r,o,{samples:l,type:Qs}),A=new Te({name:c.name!==void 0?c.name:"unspecified",uniforms:Tu.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=S.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=x,this.material=A,this.onBeforeRender=function(C,E,w){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(w.matrixWorld),p.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(p),m.subVectors(f,d),m.dot(h)>0===!0&&this.forceUpdate===!1)return;m.reflect(h).negate(),m.add(f),p.extractRotation(w.matrixWorld),v.set(0,0,-1),v.applyMatrix4(p),v.add(d),_.subVectors(f,v),_.reflect(h).negate(),_.add(f),b.position.copy(m),b.up.set(0,1,0),b.up.applyMatrix4(p),b.up.reflect(h),b.lookAt(_),b.far=w.far,b.updateMatrixWorld(),b.projectionMatrix.copy(w.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(b.projectionMatrix),x.multiply(b.matrixWorldInverse),x.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(b.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const M=b.projectionMatrix;y.x=(Math.sign(g.x)+M.elements[8])/M.elements[0],y.y=(Math.sign(g.y)+M.elements[9])/M.elements[5],y.z=-1,y.w=(1+M.elements[10])/M.elements[14],g.multiplyScalar(2/g.dot(y)),M.elements[2]=g.x,M.elements[6]=g.y,M.elements[10]=g.z+1-a,M.elements[14]=g.w,n.visible=!1;const R=C.getRenderTarget(),L=C.xr.enabled,I=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(S),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(E,b),C.xr.enabled=L,C.shadowMap.autoUpdate=I,C.setRenderTarget(R);const O=w.viewport;O!==void 0&&C.state.viewport(O),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}}Sc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function b_(i){const t=ne(9217),e={clock:{value:0},light:{value:i.waterTint}},n=new Te({uniforms:e,side:Me,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`varying vec2 coord;
    uniform float clock;
    void main(){
      coord=uv;
      vec3 p=position;
      p.x+=.25*sin(uv.y*34.+clock*2.)*uv.y;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,fragmentShader:`varying vec2 coord;
    uniform vec3 light;uniform float clock;
    float hash(vec2 p){ return fract(52.982*fract(dot(p,vec2(.06711056,.00583715)))); }
    float noise(vec2 p) {
      vec2 i=floor(p), f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
    void main(){
      float t=clock;
      float u=coord.x;
      float v=coord.y;
      vec2 p=vec2(u*27.+v*sin(v*15.+t),sqrt(v)*20.-t*2.25);
      float f=noise(p)*.55+.29*noise(2.3*p)+.16*noise(6.*p);
      float a=smoothstep(.04,.49,f-v*.27)*(1.-smoothstep(.38,1.,v))*smoothstep(0.,.15,min(u,1.-u));
      vec3 c=mix(vec3(.09,.48,.65),vec3(1.),smoothstep(.25,.85,f+v*.34));
      gl_FragColor=vec4(c*light,a*(.82-v*.35));
      #include <colorspace_fragment>
    }`}),s=[],r=[];for(const u of qi){for(let h=0;h<4;h++){const f=new hn(1,1,22,62),d=f.attributes.position;for(let p=0;p<d.count;p++){const v=f.attributes.uv.getX(p)-.5,g=f.attributes.uv.getY(p),m=2+g*(36+4*h)+h*.48-4*(1-Et(0,.19,g))+g*F(6*v+h),_=v*u.width*(1.02+g*.64+.023*F(58*g+h))+.34*F(15*v+h)+.22*h,y=.19-g*g*(220+18*h)+.12*tt(25*v+h);d.setXYZ(p,u.x+u.ux*m-u.uz*_,y,u.z+u.uz*m+u.ux*_)}s.push(f)}for(let h=0;h<620;h++)r.push(u.x,t(),u.z,u.ux,u.uz,(t()-.5)*u.width)}const o=new Qt(Mc(s),n);o.renderOrder=1,i.scene.add(o);const a=new re,c=new Hf(new Float32Array(r),6);a.setAttribute("position",new Xr(c,3,0)),a.setAttribute("direction",new Xr(c,3,3)),a.boundingSphere=new ei(new U(0,-95,0),324);const l=new Yi(a,new Te({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`uniform float clock;varying float haze;attribute vec3 direction;
    void main(){
      vec3 p=position;
      float f=fract(p.y+clock*.127);
      float d=f*f;
      float spread=direction.z*(1.32+2.8*d)+sin(p.y*381.)*6.*f;
      p.xz+=direction.xy*(2.+f*46.+8.*sin(p.y*173.))+vec2(-direction.y,direction.x)*spread;
      p.y=-205.*d;
      haze=smoothstep(.0,.5,d)*(1.-smoothstep(.52,1.,d));
      vec4 mv=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=clamp((500.+9000.*haze)/max(1.,-mv.z),1.,85.);
    }`,fragmentShader:`uniform vec3 light;varying float haze;
    void main(){
      gl_FragColor=vec4(vec3(.78,.94,1.)*light,(1.-smoothstep(0.,.5,length(gl_PointCoord-.5)))*(.18-.15*haze));
      #include <colorspace_fragment>
    }`}));i.scene.add(l),i.tick(u=>{e.clock.value=u,l.visible=i.quality!==0})}function E_(i){b_(i);const t=[new hn(118,82,80,60).translate(0,-76,0)],e=t[0].attributes.position.count;for(const{x:_,z:y,r:x,rz:b}of Ei)t.push(new hn(2*x,2*(b??x),16,16).translate(_,-y,0));const n=t.reduce((_,y)=>_+y.attributes.position.count,0);for(const _ of qi){const y=new hn(1,1,8,96),x=y.attributes.position;for(let b=0;b<x.count;b++){const S=y.attributes.uv.getX(b)-.5,A=y.attributes.uv.getY(b),[C,E]=_.point(A),w=S*(_.width+2);x.setXYZ(b,C-_.uz*w,-E-_.ux*w,0)}t.push(y)}const s=Mc(t),r=s.attributes.position,o=Array.from({length:r.count},(_,y)=>{const x=rn(-qr(r.getX(y),-r.getY(y))/7);return y>=e&&y<n?-.78-.22*x:x});s.setAttribute("depth",new Rt(o,1));const a=new Sc(s,{textureWidth:512,textureHeight:320,multisample:0,clipBias:.002,shader:{name:"Rain glass",uniforms:{tDiffuse:{value:null},color:{value:null},textureMatrix:{value:null},clock:{value:0},light:{value:new ut},useMap:{value:0},rings:{value:Array.from({length:4},()=>new U(0,0,-5))}},vertexShader:`attribute float depth;
      uniform mat4 textureMatrix; uniform float clock;
      varying vec4 vUv;varying vec3 world;varying float level;
      void main(){
        vec3 p=position;
        level=depth;
        p.z=.065+(sin(p.x*2.+p.y+clock*1.7)*.04+cos(p.y*1.2+clock)*.032)*(level<0.?.32:1.);
        vUv=textureMatrix*vec4(p,1.);
        world=(modelMatrix*vec4(p,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`uniform sampler2D tDiffuse;
      uniform vec3 rings[4];
      uniform float clock,useMap;uniform vec3 light;
      varying vec4 vUv;varying vec3 world;varying float level;
      void main(){
        vec2 p=world.xz;
        float wave=sin(p.x*2.51+p.y*4.+clock)+sin(p.x*.7-p.y*3.87-clock*1.17)+cos(p.y*7.+clock+sin(p.x+.5*clock));
        float wake=0.;
        for(int i=0;i<4;i++){
          float age=clock-rings[i].z;
          if(age<1.8){
            float d=length(p-rings[i].xy)-.16-1.69*age;
            wake+=exp(-abs(d)*4.)*cos(d*25.)*(1.-age/1.8);
          }
        }
        wave+=wake*3.;
        vec3 eye=normalize(cameraPosition-world);
        float fresnel=pow(1.-max(0.,eye.y),3.);
        bool sheltered=level<0.;
        float depth=abs(level);
        vec3 tint=sheltered?mix(vec3(.021,.29,.31),vec3(.009,.079,.16),smoothstep(.78,1.,depth)):
          mix(vec3(.25,.88,.71),vec3(.012,.30,.43),smoothstep(0.,.91,depth));
        vec3 reflection=vec3(.51,.81,1.)*light;
        if(useMap>.5)reflection=texture2D(tDiffuse,vUv.xy/vUv.w+vec2(.009,.015)*wave).rgb;
        vec3 c=mix(tint*light,reflection,(sheltered?.054:.15)+.64*fresnel);
        c+=light*((sheltered?.01:.045)*wave+.83*smoothstep(2.63,2.96,wave)+.22*(1.-smoothstep(.0,.08,depth))+.19*max(0.,wake));
        gl_FragColor=vec4(c,.68+.22*depth);
        #include <colorspace_fragment>
      }`}});a.rotation.x=-vt*.5;const c=a.material;c.transparent=!0,c.depthWrite=!1;const l=a.onBeforeRender.bind(a);let u=1e3;a.onBeforeRender=(..._)=>{c.uniforms.useMap.value&&u>1/(i.quality===2?24:10)&&(l(..._),u=0)},i.scene.add(a),i.volume(0,0,520,520,-3,.14,(_,y,x)=>{if(!(qr(_,y)>x+.18||i.ground(_,y)===-1e3))return[-3,.14]});const h=new U(0,0,76),f=c.uniforms.rings.value;let d=0;i.tick((_,y)=>{const x=i.player,b=f[d];x.y>=0&&x.y<.42&&_-b.z>.19&&Math.hypot(x.x-b.x,x.z-b.y)>.72&&i.wet(x.x,x.z)&&(d=(d+1)%f.length,f[d].set(x.x,x.z,_)),u+=y;const S=i.camera.position;c.uniforms.useMap.value=Number(i.quality>0&&(S.distanceTo(h)<94||Ei.some(A=>(S.x-A.x)**2+S.y**2+(S.z-A.z)**2<2500))),c.uniforms.clock.value=_,c.uniforms.light.value.copy(i.waterTint)});const p=ne(800),v=new le,g=new sn(new Ki(1),new Ue,235),m=new sn(new _c(1,13,.23,vt*1.86),new Ue({side:Me}),88+8*Ei.length);for(const _ of[g,m]){const y=_===g;for(let x=0;x<_.count;x++){if(!y&&x>=88){const w=Math.floor((x-88)/8),T=Ei[w],M=2.4*w+.78*p(),R=.48+.19*p();v.position.set(T.x+T.r*R*tt(M),.151+.002*(x%8),T.z+(T.rz??T.r)*R*F(M)),v.rotation.set(-vt/2,0,M*4),v.scale.setScalar(.18+.28*p()),v.updateMatrix(),_.setMatrixAt(x,v.matrix),_.setColorAt(x,new ut(8895573).multiplyScalar(.65+.69*p()));continue}const b=p()*vt*2,S=.79+p()*(y?.29:.116),A=52*S*tt(b),C=76+35*S*F(b),E=y?.24+p()*1.11:.12+p()*.32;v.position.set(A,y?i.ground(A,C)-E*.32:.154,C),v.rotation.set(y?p():-vt/2,0,b),v.scale.set(E,E*.81,E*.76),v.updateMatrix(),_.setMatrixAt(x,v.matrix),_.setColorAt(x,new ut(y?9009491:8302148).multiplyScalar(.5+.6*p()))}_.receiveShadow=!0,i.scene.add(_)}return i.collider.instances(g),i.interact(0,9,76,7,"俯瞰湖心",()=>"风推着涟漪，湖水沿三道溪流，从云间落下。"),()=>a.dispose()}const d0={text:"那一夜，希达从飞艇上坠落。黑暗里，一点蓝光托住了她。"},p0={text:"矿镇的少年巴鲁，接住了从天而降的女孩。"},m0={text:"那是父亲拍下的拉普达。巴鲁想亲眼看看，云上那座城。"},g0={text:"矿石回应着飞行石的光。可走出矿井，军队已经等在了那里。"},v0={text:"为了救回困在要塞的希达，巴鲁登上了朵拉的飞艇。"},_0={text:"机器人护住了希达。巴鲁救出了她，飞行石却落在了穆斯卡手中。"},x0={text:"风暴扯断了缆绳。穿过云墙，滑翔机落在一片柔软的草地上。"},y0={text:"园丁移开滑翔机，露出几朵小花。拉普达已经很久没有访客了。"},M0={text:"园丁递来一朵白花，领着他们走向树荫下的墓碑。"},S0={text:"白花刚刚放下，远处传来一声巨响。军队登岛，朵拉他们被俘了。"},b0={text:"巴鲁解开了绳索。此时，穆斯卡已经把希达带进了城的深处。"},E0={text:"希达抢回飞行石，交给巴鲁。两个人决定，一起念出最后的咒语。"},w0={text:"一道白光过后，城的下层崩塌了。大树的根须，护住了两个孩子。"},T0={text:"他们飞出树根，向朵拉挥手道别。大树托着庭园，越升越高。"},A0={opening:d0,gem:p0,photo:m0,ore:g0,ship:v0,signal:_0,storm:x0,glider:y0,keeper:M0,grave:S0,rescue:b0,heart:E0,roots:w0,farewell:T0},w_=Object.freeze(Object.defineProperty({__proto__:null,default:A0,farewell:T0,gem:p0,glider:y0,grave:S0,heart:E0,keeper:M0,opening:d0,ore:g0,photo:m0,rescue:b0,roots:w0,ship:v0,signal:_0,storm:x0},Symbol.toStringTag,{value:"Module"})),ru=["从天而降的少女","要塞与风暴","云上的庭园","最后的咒语"],qu=i=>"第"+"一二三四"[i]+"章";function wn(i,t,e,n=t,s=e-6){return{name:i,x:t,z:e,look:{x:n,z:s}}}const $r=wn("南岸栈桥",0,185.6,0,193),Ba=[wn("南庭花园",0,178),wn("日轮石门",0,149),wn("湖心长桥",0,80),wn("园丁庭院",1.7,26.5,9,23),wn("白石喷泉",-10,24,-15,20),wn("穹顶大厅",0,-23),wn("生命之树",0,-71,0,-90),wn("西庭水院",-115,103,-100,119),wn("东庭水院",123,98,108,83),$r];function Fn(i,t,e,n,s,r,o=0,a=3){return{id:i,title:t,guide:e,result:w_[i].text,x:n,z:s,radius:r,landing:wn(t,n+o,s+a,n,s)}}const ou=Fn("ship","登上朵拉的飞艇","回到石路，向南走到岛边的木栈桥",0,193,7.8,0,$r.z-193),Ys=[[Fn("gem","拾起飞行石","沿石路向北，寻找左侧的蓝光",-1.9,163,4.6,1,3.6),Fn("photo","查看巴鲁的旧照片","向西走，在花丛里寻找相框",-20,161,4.7,3.65,1.7),Fn("ore","点亮矿石","回到石路，去石门东边找矿石",16,151,4.7,-3,2.3)],[ou,Fn("signal","循光营救希达","向北穿过石门，触碰长桥左侧的蓝色光柱",-2.5,110,4.8,1.6,3.3),Fn("storm","穿过龙之巢","沿桥向北走穿三道风环，也可以飞过",0,96,3.2)],[Fn("glider","移开滑翔机","过桥左转，沿湖岸找滑翔机",-17,31,5,1.5,4),Fn("keeper","接过园丁的花","从喷泉南侧向东，去找园丁",9,23,7.6,-6,3),Fn("grave","在碑前献花","绕到喷泉西北侧，在碑前献花",-23,11.5,4.6,2,3.2)],[Fn("rescue","解开绳结","穿过柱廊，到大厅东侧解开绳结",17,11.5,4.6,-1.5,3.5),Fn("heart","夺回飞行石","向西回到正门，进大厅找蓝色晶体",0,-30,7.9,0,6.5),Fn("roots","一同念出咒语","绕开晶体基座，从北门走向大树",0,-76,6.8,0,4.4),Fn("farewell","让滑翔机起飞","回望大厅，在西侧草地找到滑翔机",-14,-58,5,0,-4)]],ic=[96,76,55],hs=Ys.flat(),hf="sky.journey.v1";class T_{index=0;wind=0;tracking=!1;constructor(){try{const t=JSON.parse(localStorage.getItem(hf)??"null");Number.isInteger(t?.index)&&t.index>=0&&t.index<=hs.length&&(this.index=t.index),hs[this.index]?.id==="storm"&&Number.isInteger(t.wind)&&t.wind>=0&&t.wind<ic.length&&(this.wind=t.wind)}catch{}}get done(){return this.index>=hs.length}get chapter(){return this.done?3:Ys.findIndex(t=>t.includes(hs[this.index]))}get part(){return this.done?Ys[3].length:Ys[this.chapter].indexOf(hs[this.index])+1}get current(){const t=hs[this.index];if(t?.id!=="storm")return t;const e=ic[this.wind];return{...t,z:e,landing:wn("第"+(this.wind+1)+"道风环",0,e+6,0,e)}}get target(){return this.tracking?this.current:void 0}get label(){return qu(this.chapter)+" · "+ru[this.chapter]}save(){try{localStorage.setItem(hf,JSON.stringify({index:this.index,wind:this.wind}))}catch{}}restart(){this.index=this.wind=0,this.tracking=!0,this.save()}complete(){const t=this.target;t&&(t.id==="storm"&&this.wind<ic.length-1?this.wind++:(this.index++,this.wind=0),this.save())}ready(t){const e=this.target;if(!e)return!1;const n=t.player,s=n.y-t.height(e.x,e.z);if(e.id==="storm")return Math.abs(n.x)<3.45&&Math.abs(n.z-e.z)<1.65&&s>=-.48&&s<4.7;if(e.id==="ship"){const r=n.z>206?1.42:n.z>198?5.4:4;return n.z>=e.z-e.radius&&n.z<=213.55&&Math.abs(n.x)<=r&&n.y>=3.7&&Math.abs(n.y-t.height(n.x,n.z))<3.9}return Math.hypot(e.x-n.x,e.z-n.z,s)<e.radius&&Math.abs(s)<3.9}}function au(i,t){if(i.y>15)return t;if(t.id==="photo"&&i.x>-6&&i.z>163)return{x:-3,z:161,via:"走向花丛"};if(t.id==="ore"){if(i.x<-2)return{x:0,z:161,via:"回石路"};if(i.x<4&&i.z>152)return{x:0,z:150,via:"走到门前"}}if(t.id==="ship"&&Math.abs(i.x)>2.7&&i.z<165)return{x:0,z:152,via:"回到石路"};if(t.id==="signal"&&i.z>139)return{x:0,z:134,via:"穿过石门"};if(t.id==="signal"&&i.x<-2&&i.z>115)return{x:0,z:124,via:"回桥头"};if(t.id==="glider"&&i.z>31.7&&i.x>-5)return{x:0,z:31,via:"走下长桥"};if(t.id==="keeper"&&i.x<-4)return i.x<-8&&i.z>27?{x:-10,z:26,via:"绕过喷泉"}:{x:0,z:26,via:"穿过石柱"};if(t.id==="grave"&&i.z>13&&i.x>-9)return{x:-4,z:11.5,via:"绕过喷泉"};if(t.id==="heart"&&i.x>2&&i.z>0)return{x:0,z:11.5,via:"回到正门"};if(t.z<-48&&i.z<=-37&&i.z>-52&&Math.abs(i.x)<16){if(i.z>-44)return{x:0,z:-47,via:"穿过北门"};if(Math.abs(i.x)>2.5)return{x:0,z:i.z,via:"回到门中央"}}if(t.z<-48&&i.z>-37&&i.z<4){const e=i.x<0?-7:7;return Math.abs(i.x)<5&&i.z>-30?{x:e,z:Math.max(-23,i.z-8),via:"绕过基座"}:{x:e,z:-39,via:"绕过基座"}}if(t.z>-25&&i.z<-33&&i.z>-61){const e=i.x<0?-7:7;return i.z<-44&&Math.abs(i.x)>2.5?{x:0,z:-49,via:"对准北门"}:i.z<-43?{x:0,z:-40,via:"穿过北门"}:Math.abs(i.x)<5?{x:e,z:Math.min(-37,i.z+8),via:"绕过基座"}:{x:e,z:-20,via:"绕过基座"}}return t}const C0=[{id:"bugle",x:-15,z:177,title:"矿镇的晨号",action:"吹响晨号",hint:"南庭花园起点向西，听听白鸽等候的晨曲。",message:"晨号越过矿镇的屋顶，巴鲁的白鸽迎着朝阳飞了起来。"},{id:"mine",x:-20,z:-66,title:"矿洞里的星河",action:"熄灭矿灯",hint:"沿生命之树西南侧的树根，找一盏小矿灯。",message:"矿灯熄灭时，岩壁也能像夜空一样。希达的飞行石曾唤醒整座矿洞。"},{id:"camera",x:-87,z:152,title:"父亲的底片",action:"架好老相机",hint:"西庭水院东南方，溪边的高地上架着一台老相机。",message:"云层散开，一座浮岛留在了底片上。巴鲁一直珍藏着父亲拍下的这张照片。"},{id:"stew",x:26,z:171,title:"飞艇上的晚餐",action:"打开炖锅",hint:"从南庭起点向东北，越过风车，寻找冒热气的锅。",message:"香气飘满了朵拉的飞艇，大家都挤到了希达掌勺的厨房门口。"},{id:"wind",x:88,z:71,title:"龙之巢的风向仪",action:"校准风向仪",hint:"东庭水院西北角，往长桥方向看，找到小小的双翼机。",message:"从两阵风之间穿过，滑翔机越过云墙，眼前终于出现了天空之城。"}],ff=[0,2,1,2],df=[1,0,2];class A_{constructor(t,e,n,s,r,o){this.id=t,this.title=e,this.x=n,this.y=s,this.z=r,this.collect=o}id;title;x;y;z;collect;stage=0;lights=[!1,!0,!1];focus=1;elapsed=0;feedback="";solved=!1;get pose(){return this.solved?0:this.id==="mine"?this.lights.filter(Boolean).length:this.id==="camera"?Math.min(3,this.focus):Math.min(3,this.stage+1)}get wind(){return .5-.48*Math.cos(this.elapsed*1.05)}get target(){return this.stage===0?.72:.29}get aligned(){return Math.abs(this.wind-this.target)<.145}get choices(){switch(this.id){case"bugle":return["低音","中音","高音"];case"stew":return["胡萝卜","土豆","香草"];case"mine":return["左晶石","中晶石","右晶石"];case"camera":return["拉近","按快门","推远"];case"wind":return["锁定风向"]}}get steps(){const t=this.choices;return this.id==="bugle"?ff.map(e=>t[e]):this.id==="stew"?df.map(e=>t[e]):[]}get hint(){switch(this.id){case"bugle":return"照着谱子吹四个音，唤醒屋顶的白鸽。";case"stew":return"按食谱依次下锅，最后用香草提味。";case"mine":return"点两侧会连带切换中间的光。让三颗晶石一起亮起。";case"camera":return this.focus===4?"画面清晰了，按下快门。":"调节镜头，等岛屿轮廓清晰后再按快门。";case"wind":return"指针进入绿色区域时锁定两次。"}}press(t){if(!(this.solved||!Number.isInteger(t)||t<0||t>=this.choices.length)){if(this.feedback="",this.id==="wind"){if(!this.aligned){this.feedback="风向还没对准，等指针进入绿色区域。";return}this.solved=++this.stage===2}else if(this.id==="mine")this.lights[t]=!this.lights[t],t!==1&&(this.lights[1]=!this.lights[1]),this.solved=this.lights.every(Boolean);else if(this.id==="camera")t===1?(this.solved=this.focus===4,this.solved||(this.feedback="焦点还差一点，再调一调镜头。")):this.focus=Math.max(0,Math.min(6,this.focus+(t===0?1:-1)));else{const e=this.id==="stew"?df:ff;t===e[this.stage]?this.solved=++this.stage===e.length:this.feedback=(this.id==="stew"?"下一样放":"下一个音是")+this.choices[e[this.stage]]+"。"}this.solved&&this.collect()}}}const de=U,js=2*vt,Re=(i,t,e)=>new de(tt(i)*t,e,F(i)*t);class To{pos=[];uv=[];colour=[];idx=[];get indexCount(){return this.idx.length}grow(t,e,n,s,r,o=1){const a=new di(t);a.arcLengthDivisions=r*2;const c=a.computeFrenetFrames(r,!1),l=this.pos.length/3,u=a.getLength(),h=Math.max(1,Math.ceil(e*.7));for(let f=0;f<=r;f++){const d=f/r,p=a.getPointAt(d),v=qe(e,n,d**.82)*(1+.07*F(13*d+t[0].z));for(let g=0;g<=s;g++){const m=g/s*js,_=tt(m*5-d*3)+.32*tt(m*11+d*5),y=c.normals[f].clone().multiplyScalar(tt(m)).addScaledVector(c.binormals[f],F(m)).multiplyScalar(v*(1+_*.095));y.y*=o,this.pos.push(p.x+y.x,p.y+y.y,p.z+y.z),this.uv.push(h*g/s,d*u/11);const x=rn(y.y/v*.75+.28*F(m*3+d*8)+.12),b=new ut(7886407).lerp(new ut(8229943),x).multiplyScalar(.85+_*.16);if(this.colour.push(b.r,b.g,b.b),f>0&&g>0){const S=l+f*(s+1)+g;this.idx.push(S-s-2,S-s-1,S,S-s-2,S,S-1)}}}}commit(t,e){const n=new re;n.setAttribute("position",new Rt(this.pos,3)),n.setAttribute("uv",new Rt(this.uv,2)),n.setAttribute("color",new Rt(this.colour,3)),n.setIndex(this.idx),n.computeVertexNormals();const s=new Qt(n,new Ue({map:e,vertexColors:!0,side:Me}));return s.castShadow=s.receiveShadow=!0,s.name="Grove • cambium",t.add(s),s}static bark(){const t=Jr(256,512,(e,n)=>{e.fillStyle="#dfd9cd",e.fillRect(0,0,256,512);for(let s=0;s<880;s++){const r=n()*256,o=n()*512,a=6+n()**2*230;e.strokeStyle=s%3?"rgba(43,32,27,.14)":"rgba(255,255,242,.27)",e.lineWidth=.42+n()**5*7;for(const c of[0,-512]){e.beginPath();for(let l=0;l<=a;l+=4){const u=o+l;e.lineTo(r+4*F(u*vt/64+r*.045)+1.3*tt(u*.174),u+c)}e.stroke()}}});return t.wrapS=t.wrapT=Vr,t}}function Jr(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),ne(5481));const s=new Pu(n);return s.colorSpace=An,s}function R0(){return Jr(384,384,(i,t)=>{for(let e=0;e<151;e++){const n=e*2.39996,s=(144+14*F(5*n)+11*tt(9*n)+5*F(13*n))*t()**.59,r=192+s*tt(n),o=192+s*F(n),a=179+t()*48-(o-192)*.17;for(let c=0;c<17;c++){const l=c/17,u=n+F(c*4)*1.12,h=3+5*t(),f=rn((a+45*(l-.5)+t()*17)/255)*255;i.fillStyle="rgb("+f+","+f+","+f+")",i.beginPath(),i.ellipse(r+(24*l+3)*tt(u),o+(24*l+3)*F(u),h,h*.61,u,0,js),i.fill()}}})}class cu{pos=[];colour=[];normals=[];uv=[];index=[];accents=[];rnd=ne(347);tuft(t,e,n,s,r,o=!1,a=this.rnd){const c=a()*js,l=new ut(o?1002073:1464147),u=o?new ut(2658921).lerp(new ut(2196604),a()):new ut(4362560).lerp(new ut(2919528),a()*.9),h=new ut(o?8573825:11521861),f=e*(s<10?2.42:s<=18?1.97:1.36);for(let d=0;d<s;d++){const p=c+d*2.4,v=(d+.5)*2/s-1,g=Math.sqrt(1-v*v),m=Re(p,g,v),_=m.clone().multiply(new de(e,n,e*.84)).multiplyScalar(.49+a()*.53).add(t),y=m.clone().multiplyScalar(.49);y.y+=.81,y.normalize();const x=Re(p+vt/2+a()-.5,1,a()*.65-.32).normalize(),b=new de().crossVectors(m,x).normalize();x.multiplyScalar((.36+a()*.24)*f),b.multiplyScalar((.28+a()*.2)*f);const S=rn(.45+v*.26+.17*a()+r),A=S<.52?l.clone().lerp(u,S/.52):u.clone().lerp(h,(S-.52)/.48),C=this.pos.length/3;for(const[w,T]of[[0,0],[1,0],[1,1],[0,1]]){const M=_.clone().addScaledVector(x,w*2-1).addScaledVector(b,T*2-1);this.pos.push(M.x,M.y,M.z),this.normals.push(y.x,y.y+(M.y-_.y)/f*.3,y.z),this.colour.push(A.r,A.g,A.b),this.uv.push(w,T)}(s>9&&d%3===1?this.accents:this.index).push(C,C+1,C+2,C,C+2,C+3)}}commit(t,e,n,s=!1,r){const o=new re;o.setAttribute("position",new Rt(this.pos,3)),o.setAttribute("color",new Rt(this.colour,3)),o.setAttribute("normal",new Rt(this.normals,3)),o.setAttribute("uv",new Rt(this.uv,2));const a=this.index.length,c=this.index.concat(this.accents);o.setIndex(c);const l=c.length;r&&!s&&r.tick(()=>{o.setDrawRange(0,r.quality===0||r.camera.position.length()>510?a:l)});const u={map:e,alphaTest:.34,side:Me},h=new Ue({...u,vertexColors:!0}),f=new Qt(o,h);f.name=s?"Grove • young leaves":"Grove • boughs",f.customDepthMaterial=new $f({...u,depthPacking:Pf});for(const d of[h,f.customDepthMaterial])d.onBeforeCompile=p=>{p.uniforms.uBreeze=n,p.vertexShader=`uniform float uBreeze;
`+p.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          float sway=sin(position.x*.21+position.z*.13+uBreeze*.92);
          transformed.x+=sway*(.068+position.y*.0014);
          transformed.y+=sin(position.y*.53+uBreeze*1.76+position.x*.2)*.044;
        `),p.fragmentShader=p.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);")};return f.receiveShadow=!0,f.castShadow=!s,t.add(f),f}}function P0(i,t,e,n,s){for(const r of i.obstacles??[])if(!(Math.abs(e.x-r.x)>r.halfX+2||Math.abs(e.z-r.z)>r.halfZ+2)&&(n=Math.min(n,e.y-r.top-3),n<6))return;t.grow([e,e.clone().add(new de(-.4,-n*.36,.32)),e.clone().add(new de(1,-n,.65))],s,.035,4,5)}function C_(i,t,e,n,s){const r=ne(3311),o=ne(593),a=new de(36,74,-70),c=new de(74,79,-48),l=new de(103,65,-12),u=new de(125,62,5),h=new de(151,55,24);e.grow([t,a,c,l,u,h],7.6,2.3,12,34,.86);function f(p,v){const g=new de(p.x,i.ground(p.x,p.z)-.65,p.z),m=g.clone().lerp(p,.49).add(new de(-1.1,0,1.4));e.grow([g,m,p],v,v*.58,10,12),i.collider?.segment(g,m,v*.82),i.collider?.segment(m,p,v*.61);for(let _=0;_<5;_++){const y=_*js/5,x=g.clone().add(Re(y,6+r()*4,0));x.y=i.ground(x.x,x.z)-.45;const b=g.clone().lerp(x,.44);b.y=i.ground(b.x,b.z)+1.3,e.grow([p,m.clone().add(Re(y+.5,v*.72,0)),g.clone().add(Re(y,v*.8,6)),b,x],.82,.18,5,12)}}f(l,3.5),f(h,2.8);const d=[[c,77,94,-26,22],[c,100,87,-37,23],[c,126,79,-45,21],[l,87,66,1,20],[l,96,81,20,19],[l,118,72,-12,23],[u,114,67,25,21],[u,122,62,45,19],[u,140,74,11,21],[h,143,58,38,17],[h,157,60,22,21],[h,169,52,12,15]];for(const[p,v,g,m,_]of d){const y=new de(v,g,m),x=p.clone().lerp(y,.55).add(new de(1,-3,1)),b=new di([p,x,y]);e.grow(b.points,3,.56,7,8);for(let S=0;S<4;S++){const A=S*2.4+v,C=y.clone().add(Re(A,S===0?0:_*.81,6*r()-3)),E=_*(S===0?.9:.64);S&&e.grow([x,y,C],1.16,.11,5,5);const w=(g-70)*.002+.09*r()-.08;n.tuft(C,E,E*.54,23,w,!0,o);for(let T=0;T<3;T++){const M=C.clone().add(Re(A+2.1*T,.91*E,E*(r()-.4)));n.tuft(M,.46*E,.31*E,11,w+.04,!0,o),s?.tuft(M,.22*E,.11*E,9,w+.06,!0,o)}}for(let S=0;S<4;S++){const A=b.getPoint(.58+.12*S);P0(i,e,A,10+18*r(),.24+.3*r())}}}function L0(i,t,e,n,s){const r=(d,p,v)=>Re(d,p,v+4).add(new de(0,0,-90)),o=[new de(0,-1,-90),new de(-1,14,-90),new de(3,33,-88),new de(-3,57,-87),new de(-1,81,-95),new de(7,106,-99),new de(3,132,-96),new de(14,160,-94)];e.grow(o,13,1.5,30,46),i.circle(0,-90,13,2,24);for(let d=1;d<o.length-1;d++){const p=o[d];i.circle(p.x,p.z,Math.max(3,14-2*d),p.y,o[d+1].y)}for(let d=0;d<19;d++){const p=d*2.39996,v=22+31*t(),g=F(p)>.24?Math.sign(tt(p))*.37:0,m=(b,S)=>{const A=r(p-g*b+F(b*8)*.09,b*v,0);return A.y=i.ground(A.x,A.z)+S,A},_=[r(p+.75,6,35+t()*24),r(p+.55,9,22),r(p,10,9)];if(Oe(tt(p))<.37&&F(p)>0)continue;_.push(m(.51,.45),m(.77,.95),m(1,-1)),e.grow(_,4+t(),.15,12,20,.8);const y=new di(_);for(let b=0;b<9;b++){const S=y.getPoint(.51+b*.052),A=2.25-b*.18;i.circle(S.x,S.z,A,S.y-A,S.y+A)}const x=m(.77,.95);e.grow([x,m(.89,.3).add(Re(p+1,3,0)),m(1,-1).add(Re(p+1,8,0))],.85,.03,6,7)}const a=(d,p,v)=>new de(1.41*tt(d)*p,v+4,-90+1.075*F(d)*p);function c(d){for(const[p,v,g]of[[-92,-65,121],[120,-94,110],[0,-24,102]])d.y+=Et(34,10,nn(d.x-p,d.z-v))*Math.max(0,g-d.y)}const l=ne(282);for(let d=0;d<19;d++){const p=d/18,v=2.4*d+.27,g=(1-.66*p*p)*(65+t()*25),m=84+75*p+t()*10-Math.max(0,tt(v))*4,_=o[2+Math.round(p*4)],y=a(v+.32,g*.35,qe(_.y-4,m,.52)),x=a(v-.06,g*.69,m-15),b=a(v,g,m);for(const A of[y,x,b])c(A);const S=new di([_,y,x,b]);if(e.grow(S.points,7-3*p,1.2,10,14),d<8)for(let A=0;A<6;A++){const C=S.getPoint(.46+.37*l());P0(i,e,C,15+l()*23,.31+.51*l())}for(let A=0;A<5;A++){const C=v+A*2.4,E=11+t()*15,w=b.clone().add(Re(C,E,-7+15*t())),T=w.clone().lerp(A%2?b:x,.5).add(Re(C+.6,2,-3));c(T),c(w),e.grow([A%2?b:x,T,w],2,.13,6,4);const M=16+t()*6.5,R=(p-.6)*.22+t()*.18-.09;n.tuft(w,M,M*.62,32,R,!0);for(let L=0;L<5;L++){const I=w.clone().add(Re(C+L*2.4,M*.98,M*(t()-.5)));n.tuft(I,M*.43,M*.26,11,R+.04,!0),s?.tuft(I.clone().add(Re(C+L*2.4,M*.42,M*.07)),M*.135,M*.12,9,R+.07,!0)}}}n.tuft(new de(8,162,-92),23,16,38,.13,!0);const u=new de(-89,112,-96),h=new de(-120,102,-78);e.grow([o[4],new de(-41,93,-93),u,h],5.3,1.24,9,16);const f=ne(647);for(let d=0;d<6;d++){const p=h.clone().add(Re(d*2.4,10+d,Math.sin(d*3.8)*7));e.grow([u,h,p],1.4,.09,5,7),n.tuft(p,15,10,26,-.09+d*.03,!0,f);for(let v=0;v<4;v++){const g=p.clone().add(Re(2*v+d,13,2+f()*5));n.tuft(g,6.5,4,12,.04,!0,f)}}i.collider&&C_(i,o[3],e,n,s)}function R_(i,t){const e=new To,n=new cu;L0({ground:()=>4,circle:()=>{}},ne(404),e,n);const s=new ze;s.position.set(0,-4,90),i.add(s),e.commit(s,To.bark()),n.commit(s,R0(),t)}function P_(i,t){const e=new To,n=new To,s=new cu,r=new cu,o=ne(404);L0(i,o,e,s,r);const a=e.indexCount;function c(v,g,m){if(!i.clear(v,g,m*.24))return;const _=new de(v,i.ground(v,g),g),y=o()*js,x=_.clone().add(Re(y,m*.07,m*.38)),b=_.clone().add(Re(y+1,m*.05,m*.86));e.grow([_.clone().add(new de(0,-.8,0)),x,b],m*.049,.08,5,3),i.circle(v,g,m*.045,_.y-1,_.y+m*.7),i.collider.segment(x,b,m*.025);const S=o()*.29-.17;for(let A=0;A<4;A++){const C=_.clone().add(Re(y+A*2.4,m*(A===3?.04:.22),m*(.49+.125*A)));n.grow([x,x.clone().lerp(C,.54).add(Re(y+A*2.4,m*.05,-.3)),C],m*.024,.07,4,2),m>12&&i.collider.segment(x,C,.018*m),s.tuft(C,m*(.19+o()*.09),m*.16,15,S+.06*A),r.tuft(C.clone().add(Re(y+A*2.4,m*.19,m*.06)),m*.113,m*.08,9,S+.1)}}c(-14,166,16),c(22,153,21),c(-26,122,17),c(18,177,11);for(let v=0;v<103;v++){const g=Re(o()*js,56+153*Math.sqrt(o()),0);if(!(g.z>0&&Oe(g.x)<33))for(let m=0;m<5;m++){const _=g.x+34*(o()-.5),y=g.z+34*(o()-.5);c(_,y,(.48+.72*o())*(y<60?22:14))}}for(let v=0;v<1340;v++){const g=Re(o()*js,214*Math.sqrt(o()),0),m=.7+o()**2*2.35;if(!i.clear(g.x,g.z,m*.48))continue;const _=o()*.31-.1,x=hs.some(b=>nn(b.x-g.x,b.z-g.z)<3.4+1.65*m||nn(b.landing.x-g.x,b.landing.z-g.z)<1.8+1.65*m)||C0.some(b=>nn(b.x-g.x,b.z+1.7-g.z)<2.9+1.65*m)?Math.min(.46,m):m;g.y=i.ground(g.x,g.z)+x*.17,s.tuft(g,x,x*.6,8,_)}const l=ne(897);for(const{x:v,z:g,rx:m,rz:_}of Qo)for(let y=0;y<(m>20?14:5);y++){const x=l()<.5?-1:1,b=y%2===0,S=(l()-.5)*1.72,A=b?m:_;for(let C=0;C<10;C++){const E=A*S+(l()-.5)*14,w=x*((b?_:m)-2-l()*6),T=b?E:w,M=b?w:E;if(Math.abs(E)>A||m>20&&Math.min(Oe(T),Oe(M))<5.1)continue;const R=1.2+l()**2*2.45;Ou(v+T,g+M)<R+.6||s.tuft(new de(v+T,yn+R*.38,g+M),R,R*.89,9,-.11+l()*.15,!1,l)}}const u=To.bark(),h=e.commit(i.scene,u);i.collider.mesh(h.geometry,void 0,0,a);const f=n.commit(i.scene,u);f.castShadow=!1;const d=R0();s.commit(i.scene,d,t,!1,i);const p=r.commit(i.scene,d,t,!0);i.tick(()=>{f.visible=i.camera.position.length()<420,p.visible=i.quality>0&&i.camera.position.length()<(i.quality===1?300:430)})}function L_(){return Jr(1024,512,(t,e)=>{function n(s,r,o,a,c,l){t.beginPath(),t.fillStyle=l,t.ellipse(s,r,o,a,c,0,2*vt),t.fill()}for(let s=0;s<8;s++){t.save(),t.translate(s%4*256+128,Math.floor(s/4)*256+252),t.beginPath(),t.rect(-125,-250,250,250),t.clip();for(let r=0;r<58;r++){const o=(e()-.5)*150,c=-(s<2?80+136*e():42+78*e())+Oe(o)*.53,l=o*.32+30*(e()-.5),u=t.createLinearGradient(o,0,o,c);u.addColorStop(0,s===1?"#567634":"#416631"),u.addColorStop(.78,["#85be4d","#9fc351","#a1d856","#79ba57"][r%4]),u.addColorStop(1,r%2?"#cadf6a":"#b9db7f"),t.fillStyle=u,t.beginPath(),t.moveTo(o,0),t.quadraticCurveTo(o+l*.25,c*.64,o+l,c),t.quadraticCurveTo(o+l*.25+6,c*.6,o+4+e()*6,0),t.fill()}if(s===7)for(let r=0;r<7;r++){t.save(),t.rotate(r*.34-1);const o=165+e()*80-Oe(r-3)*46;for(let a=0;a<14;a++){const c=a/14,l=-o*c;for(const u of[-1,1])n(u*10,l,23-14*c,4.8-1.9*c,u*-.56,["#3d7f43","#639739","#7eba39","#acd33e"][Math.floor(c*4)]);n(0,l,2,10,0,"#688c30")}t.restore()}else if(s>1)for(let r=0;r<(s===6?4:8);r++){const o=(e()-.5)*184,a=-118-e()*104,c=s===6?6+e()*3:3.2+e()*3.8;t.strokeStyle="#698d33",t.lineWidth=2.4,t.beginPath(),t.moveTo(o*.45,0),t.quadraticCurveTo(o*.6,a*.62,o,a),t.stroke(),n(o*.74-4,a*.65,12,4,1,"#9ac33f"),n(o*.71+9,a*.55,14,5,-.91,"#84bf3a"),t.save(),t.translate(o,a),t.rotate(e()-.5),t.scale(1,.46+.53*e());const l=["","","#fffdf0","#ffe25c","#a2bcff","#ffaea5","#fffdd7"];for(let u=0;u<9;u++){const h=u*2*vt/9;n(tt(h)*c,F(h)*c,c,c*.52,h,l[s])}n(0,0,c*.66,c*.66,0,s===3?"#c2712b":"#fbbc3c"),n(0,-c*.17,c*.42,c*.27,0,"#ffe560"),t.restore()}t.restore()}})}function D_(){const i=new re,t=[],e=[],n=[],s=[];for(let r=0;r<2;r++){const o=vt*r/2,a=tt(o)*.5,c=F(o)*.5;t.push(-a,0,-c,a,0,c,a+c*.27,1,c-a*.27,-a+c*.27,1,-c-a*.27),e.push(0,0,1,0,1,1,0,1);for(let u=0;u<4;u++)n.push(0,1,0);const l=4*r;s.push(l,l+1,l+2,l+2,l+3,l)}return i.setAttribute("position",new Rt(t,3)),i.setAttribute("normal",new Rt(n,3)),i.setAttribute("uv",new Rt(e,2)),i.setIndex(s),i}function I_(i,t){const e=ne(2207),n=new Ue({map:L_(),side:Me,alphaTest:.39});n.onBeforeCompile=u=>{u.uniforms.uBreeze=t,u.vertexShader=`uniform float uBreeze; attribute float species;
`+u.vertexShader.replace("#include <uv_vertex>",`
        #include <uv_vertex>
        vMapUv = (vMapUv+vec2(mod(species,4.),1.-floor(species*.25)))*vec2(.25,.5);
      `).replace("#include <project_vertex>",`
        vec4 plant = instanceMatrix * vec4(transformed,1.);
        float wind=sin(plant.z*.97+plant.x*.48+uBreeze*2.3);
        float gust=sin(plant.x*.73-plant.z*.33+uBreeze*1.17);
        plant.xz+=vec2(.05+.052*wind,.048*gust)*uv.y;
        vec4 mvPosition = modelViewMatrix * plant;
        gl_Position = projectionMatrix * mvPosition;
      `),u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);")};const s=new Map;function r(u,h,f,d){const p=Math.floor(u/42)*30+Math.floor(h/42);s.has(p)||s.set(p,[]),s.get(p).push({x:u,y:i.ground(u,h)-d*.145,z:h,id:f,size:d})}for(let u=0;u<9300;u++){const h=e()*2*vt,f=Math.sqrt(e())*217,d=tt(h)*f,p=F(h)*f;if(!i.clear(d,p,1.6))continue;const g=e()<.17?2+Math.floor(e()*5):e()<.88?Math.floor(e()*2):7;for(let m=0;m<7;m++){const _=m*2.4,y=e()*1.55;r(d+tt(_)*y,p+F(_)*y,m%4===0?1:g,.39+.64*e())}}for(const u of[-1,1])for(let h=0;h<1140;h++){const f=117+72*e(),d=u*(4.18+.22*F(f*1.5)+.3*tt(f*.23)+10*e()**1.55);if(!i.clear(u*Math.max(Oe(d),5.67),f))continue;const p=F(d*.61+f*.43)+F(d*.36-f*.21),v=e(),g=v<.25?6:v<.56?2:v<.78?3:v<.88?4:v<.95?5:7;for(let m=0;m<5;m++){const _=m===0?0:e()*1.34,y=(p>-.19||m===1)&&m%3!==0?g:m%2,x=.32+.49*e()+(y>=2?.25:0);r(d+u*_,f+e(),y,x*(.46+.54*Et(4,5.32,Oe(d)+_)))}}const o=new le,a=new ut,c=D_(),l=[];for(const u of s.values()){if(u.length<3)continue;const h=c.clone(),f=u.length,d=new sn(h,n,f),p=new Float32Array(f);d.name="Garden • field";for(let v=f-1;v>=0;v--){const g=Math.floor(e()*(v+1)),{x:m,y:_,z:y,id:x,size:b}=u[g];u[g]=u[v],o.position.set(m,_,y),o.rotation.y=e()*vt,o.scale.set(b*1.24,b,b*1.24),o.updateMatrix(),d.setMatrixAt(v,o.matrix),d.setColorAt(v,a.setRGB(1,.95+e()*.15,.79+e()*.29).multiplyScalar(.75+e()*.52)),p[v]=x}h.setAttribute("species",new ko(p,1)),d.receiveShadow=!0,d.computeBoundingSphere(),l.push({mesh:d,count:f,bounds:d.boundingSphere}),i.scene.add(d)}i.tick(()=>{const u=45+i.quality*17;for(const{mesh:h,count:f,bounds:d}of l){const p=d.distanceToPoint(i.camera.position);h.visible=p<u,h.visible&&(h.count=Math.round(f*(.41+.295*i.quality)*rn(Et(u,7,p))))}})}function U_(i){const t=new ze;t.name="Garden • wind lily",t.position.set(-5.67,i.ground(-5.67,169),169);const e=new Qt(new bs(.014,.031,1.25,7),new Ue({color:5538868}));e.position.y=.58,t.add(e);const n=new Ss(1,9,6),s=new Ue({color:10272092}),r=new Ue({color:12517119,emissive:2197958}),o=new le,a=new sn(n,s,8);t.add(a);for(let u=0;u<8;u++){const h=u*2.4;o.position.set(.13*tt(h),.18+u*.097,.13*F(h)),o.rotation.set(0,-h,.65,"YXZ"),o.scale.set(.2,.024,.074),o.updateMatrix(),a.setMatrixAt(u,o.matrix)}const c=new ze,l=new sn(n,r,12);c.add(l);for(let u=0;u<12;u++){const h=u*vt/6,f=u%2===0?.14:.108;o.position.set(f*tt(h),u%2===0?.04:.086,f*F(h)),o.rotation.set(0,-h,u%2===0?.28:.89,"YXZ"),o.scale.set(.16,.029,.068),o.updateMatrix(),l.setMatrixAt(u,o.matrix)}return c.add(new Qt(new Ss(.103,12,8),new We({color:16773012}))),c.position.y=1.19,t.add(c),i.scene.add(t),{group:t,petals:c,blue:r}}function N_(i){const t=ne(71),e=Jr(64,64,m=>{const _=m.createRadialGradient(32,32,0,32,32,32);_.addColorStop(0,"#fffff8"),_.addColorStop(.26,"#fffbd3dd"),_.addColorStop(.39,"#fffdb369"),_.addColorStop(1,"#fff5a500"),m.fillStyle=_,m.fillRect(0,0,64,64)}),n=960,s=new Float32Array(3*n),r=new re;r.setAttribute("position",new Je(s,3));const o=new Zo({map:e,transparent:!0,blending:li,depthWrite:!1,size:.2,color:16772512}),a=new Yi(r,o);a.frustumCulled=!1,i.scene.add(a);const c=Array.from({length:n},()=>new U(t(),t(),t())),l=new U(0,6,-76),{group:u,petals:h,blue:f}=U_(i),d=u.position.clone().add(new U(0,1.19,0)),p=new U;let v=10;function g(m){v=0,p.copy(m)}i.interact(l.x,l.y,l.z,7,"倾听生命之树",()=>(g(l),"树根深处传来潮声，仿佛整座岛都在呼吸。")),i.interact(d.x,d.y,d.z,6,"轻触风铃花",()=>(g(d),"花粉乘风而起，越过石桥，飘向北面的穹顶。")),i.tick((m,_)=>{v+=_;const y=p.z>0?Et(4,0,v):0;h.scale.set(1+y*.48,1-y*.43,1+y*.48),f.emissiveIntensity=.62+.28*F(m*1.83)+y,u.rotation.z=.046*F(m*1.57);const x=i.camera.position;if(u.visible=x.distanceTo(d)<80,a.visible=x.y<80&&x.y>-22&&x.length()<268||v<4,!a.visible)return;const b=(i.quality+1)*320;r.setDrawRange(0,b);const S=Et(44,7,x.distanceTo(l));o.opacity=.69+.22*S;for(let A=0;A<b;A++){const{x:C,y:E,z:w}=c[A],T=A*2.4;if(A%6===0){const M=rn(v/4),R=(1-(1-M)**4)*(1+C*3);s[3*A]=p.x+R*tt(T)+M*F(m),s[3*A+1]=p.y+v*(1+E)+.32*F(7*M),s[3*A+2]=p.z+R*F(T)-w*v*2,v>=4&&(s[3*A+1]=-1e3)}else A%3===0?(s[3*A]=C*48-24+F(1.11*m+T),s[3*A+1]=6+(E*19+m*.39)%19,s[3*A+2]=-61-w*51+tt(T+m*.47)):(s[3*A]=C*48+F(m*.75+T)+48*Math.round(x.x/48-C),s[3*A+1]=5.32+E*8+F(T+m*.59),s[3*A+2]=w*48+.7*tt(m*.41+T)+48*Math.round(x.z/48-w))}r.attributes.position.needsUpdate=!0})}function F_(i){const t=Jr(128,128,a=>{const c=a.createRadialGradient(64,64,0,64,64,64);c.addColorStop(0,"#fffde8"),c.addColorStop(.62,"#ffeebd79"),c.addColorStop(1,"#fff3bb00"),a.fillStyle=c,a.fillRect(0,0,128,128)}),e=new We({map:t,transparent:!0,depthWrite:!1,side:Me,blending:li}),n=new sn(new hn(1,1),e,16),s=ne(985),r=new le;for(let a=0;a<16;a++)r.position.set(-31+41*s(),27+s()*6,-79+s()*19),r.scale.set(1+8*s(),96,1),r.rotation.set(.47,0,.67,"XZY"),r.updateMatrix(),n.setMatrixAt(a,r.matrix);i.scene.add(n);const o=new U(0,9,-85);i.tick(a=>{const c=Et(117,64,i.camera.position.distanceTo(o))*(1-i.night);n.visible=c>.01&&i.quality>0,n.position.x=.54*F(a*.19),e.opacity=(.079+.016*F(a*.4))*c})}function z_(i){const t={value:0};i.tick(e=>t.value=e),P_(i,t),I_(i,t),N_(i),F_(i)}const{abs:Fs,hypot:rs,sin:zs,cos:pi,max:qn,min:os}=Math,{clamp:Er,damp:go}=De,cn=.36,En=1.89,ka=.39,en=1e-5,Ha=En-cn,D0=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]],O_=[...D0,[0,1,0],[0,-1,0]];class B_{constructor(t,e){this.w=t,this.camera=e,this.originalNear=e.near,this.reset()}w;camera;position=new U;flying=!1;firstPerson=!0;velocity=new U;yaw=0;pitch=.075;grounded=!0;jumpPressed=!1;jumpBuffer=0;boom=5.5;followHeight=4;originalNear;near=[];obstacleCount=0;lastQuery=new U(1/0,1/0,1/0);reset(){this.firstPerson=!0,this.place(0,this.w.height(0,178),178,0)}place(t,e,n,s){this.flying=this.jumpPressed=!1,this.jumpBuffer=0,this.grounded=!0,this.yaw=s,this.pitch=.075,this.boom=5.5,this.velocity.setScalar(0),this.followHeight=e,this.position.set(t,e,n),this.lastQuery.setScalar(1/0),this.update(0,new Set),this.w.player.copy(this.position),this.camera.updateMatrixWorld()}teleport(t,e,n,s){const r=this.w;if(!Number.isFinite(t)||!Number.isFinite(e)||r.ground(t,e)===-1e3)return!1;const o=36,a=r.obstacles.filter(l=>Fs(t-l.x)<=l.halfX+o+2&&Fs(e-l.z)<=l.halfZ+o+2),c=(l,u)=>{if(rs(l,u)+2*cn>r.radius(Math.atan2(u,l)))return!1;const h=r.height(l,u);if(h===-1e3)return!1;const f=h<0&&r.wet(l,u)?0:h,d=this.fit(l,u,f,ka,a);if(d===void 0||!D0.some(([v,,g])=>this.fit(l+v*cn*2,u+g*cn*2,d,ka,a)!==void 0))return!1;let p=0;return n!==void 0&&s!==void 0&&Number.isFinite(n)&&Number.isFinite(s)&&rs(n-l,s-u)>en&&(p=Math.atan2(n-l,u-s)),this.place(l,d,u,p),!0};if(c(t,e))return!0;for(let l=.5;l<=o;l+=l<4?.5:1){const u=4*Math.ceil(Math.PI*l/(l<=4?1:2));for(let h=0;h<u;h++){const f=2*Math.PI*h/u;if(c(t+zs(f)*l,e+pi(f)*l))return!0}}return!1}look(t,e){this.yaw+=t*.00275,this.pitch=Er(this.pitch-e*.00275,-1.38,1.45)}toggleCamera(){this.firstPerson=!this.firstPerson}toggleFlight(){this.flying=!this.flying,this.jumpBuffer=0,this.flying?(this.grounded=!1,this.velocity.y=qn(7.2,this.velocity.y)):this.velocity.y=os(0,this.velocity.y)}query(){const t=this.position;this.obstacleCount===this.w.obstacles.length&&this.lastQuery.distanceToSquared(t)<16||(this.obstacleCount=this.w.obstacles.length,this.near=this.w.obstacles.filter(e=>Fs(e.x-t.x)<e.halfX+20&&Fs(e.z-t.z)<e.halfZ+20),this.lastQuery.copy(t))}span(t,e,n,s){const r=Fs(t-n.x),o=Fs(e-n.z);if(!(r>n.halfX+s||o>n.halfZ+s)){if(n.bounds)return n.bounds(t,e,s);if(!(n.r?r*r+o*o>=(n.r+s)**2:qn(0,r-n.halfX)**2+qn(0,o-n.halfZ)**2>=s*s))return[n.bottom,n.top]}}shell(t,e,n,s){const r=this.w;return r.solid(t,e,n)||r.solid(t-s,e,n-s)||r.solid(t+s,e,n-s)||r.solid(t-s,e,n+s)||r.solid(t+s,e,n+s)}blocked(t,e,n){const s=this.w;if(s.solid(t,e+en,n)||this.shell(t,e+En,n,cn)||this.shell(t,e+Ha,n,cn))return!0;for(let r=0;r<4;r++)if(s.blocked(t,e+cn+r*(Ha-cn)/3,n,cn))return!0;return!1}contact(t,e,n,s){for(let r=0;r<8;r++){const o=(n+s)*.5;this.blocked(t,o,e)?s=o:n=o}return n}fit(t,e,n=this.position.y,s=this.grounded?ka:en,r=this.near){const o=this.w.height(t,e),a=o>=n+En-en,c=a?this.w.ground(t,e):o;if(!a&&c>n+s)return;let l=c<=n+s?qn(c,n):n,u=a?o:1/0;for(const f of r){if(f.bottom>=n+En+s||f.top<=l)continue;const d=this.span(t,e,f,cn);if(!d)continue;const[p,v]=d;if(p>=n+En-en)u=os(u,p);else{if(v>n+s)return;l=qn(l,v)}}const h=os(n+s,u-En);if(!(l>h+en)){if(this.blocked(t,l,e)){if(s<=en||h<=l||this.blocked(t,h,e))return;l=this.contact(t,e,h,l)}return l}}horizontal(t,e){const n=this.fit(t,e);return n===void 0?!1:(this.position.set(t,n,e),!0)}unstick(){const t=this.position;if(this.blocked(t.x,t.y,t.z))for(let e=.03;e<=.48;e*=2)for(const[n,s,r]of O_){const o=t.x+n*e,a=t.z+r*e,c=this.fit(o,a,t.y+s*e,0);if(c!==void 0){t.set(o,c,a);return}}}move(t){const e=this.position,n=this.velocity;if(!n.x&&!n.z)return;const s=e.x+n.x*t,r=e.z+n.z*t;if(!this.horizontal(s,r)){for(const o of this.near){if(o.bounds||o.bottom>=e.y+En||o.top<=e.y||!this.span(s,r,o,cn))continue;const a=o.r?o.x:Er(s,o.x-o.halfX,o.x+o.halfX),c=o.r?o.z:Er(r,o.z-o.halfZ,o.z+o.halfZ),l=s-a,u=r-c,h=rs(l,u);if(h<en||o.r+cn-h>rs(s-e.x,r-e.z)+en)continue;const f=(o.r+cn+en)/h;if(this.horizontal(a+l*f,c+u*f)){const d=os(0,(n.x*l+n.z*u)/(h*h));n.x-=d*l,n.z-=d*u;return}}for(const o of[.52,1.05,1.36]){const a=pi(o)**2,c=zs(o)*pi(o),l=e.x+t*n.x*a,u=e.z+t*n.z*a,h=t*n.z*c,f=-t*n.x*c,d=this.fit(l+h,u+f),p=this.fit(l-h,u-f);if(d===void 0&&p===void 0)continue;if(d!==void 0&&p!==void 0)break;const v=d===void 0?-1:1;n.set(n.x*a+v*n.z*c,n.y,n.z*a-v*n.x*c),e.set(l+v*h,d??p,u+v*f);return}s!==e.x&&!this.horizontal(s,e.z)&&(n.x=0),r!==e.z&&!this.horizontal(e.x,r)&&(n.z=0)}}vertical(t){const e=this.position,n=this.velocity;let s=Er(e.y+n.y*t,-350,440);const r=this.w.height(e.x,e.z);if(n.y>0){let o=r>=e.y+En-en?r:1/0;for(const a of this.near){if(a.top<e.y+En-en||a.bottom>=s+En)continue;const c=this.span(e.x,e.z,a,cn);c&&c[0]>=e.y+En-en&&(o=os(o,c[0]))}s+En>=o&&(s=qn(e.y,o-En),n.y=0),s>e.y&&this.blocked(e.x,s,e.z)&&(s=this.contact(e.x,e.z,e.y,s),n.y=0),this.grounded=!1}else{let o=r>e.y+en?this.w.ground(e.x,e.z):r;o>e.y+en&&(o=-1e3);for(const c of this.near){if(c.bottom>e.y+en||c.top<=o)continue;const l=this.span(e.x,e.z,c,cn);l&&l[1]<=e.y+en&&(o=qn(o,l[1]))}let a=s<=o+(this.grounded?ka:0);a&&(s=o),s<e.y&&this.blocked(e.x,s,e.z)&&(s=this.contact(e.x,e.z,e.y,s),a=!0),a?(n.y=0,this.grounded=!this.flying):(this.grounded=!1,!this.flying&&n.y<-10&&o<-500&&(this.flying=!0,n.y=-2))}(s===-350||s===440)&&(n.y=0),e.y=s}cameraBlocked(t,e,n,s){if(this.w.blocked(t,e,n,s)||this.shell(t,e-s,n,s)||this.shell(t,e+s,n,s))return!0;const r=this.w.height(t,n);if(Fs(r-e)<s)return!0;for(const o of this.near){if(e+s<o.bottom||e-s>o.top)continue;const a=this.span(t,n,o,s);if(a&&e+s>=a[0]&&e-s<=a[1])return!0}return!1}trackCamera(t){const e=this.position,n=this.camera;n.rotation.set(this.pitch,-this.yaw,0,"YXZ");const s=Math.tan(n.fov*Math.PI/360)/n.zoom,r=rs(1,s,s*n.aspect),o=os(this.originalNear,.32/r);n.near!==o&&(n.near=o,n.updateProjectionMatrix());const a=o*r+.012;if(this.followHeight=go(this.followHeight,e.y,this.grounded?17:38,t),this.followHeight=Er(this.followHeight,e.y-.19,e.y+.18),this.firstPerson){const p=Er(this.followHeight+1.61,e.y+Ha-cn+a,e.y+En-a);n.position.set(e.x,p,e.z);return}const c=this.pitch-.215,l=-zs(this.yaw)*pi(c),u=-zs(c),h=pi(this.yaw)*pi(c),f=this.followHeight+1.33;let d=this.flying?8.1:5.5;for(let p=0;p<=d+.12;p+=.12){const v=e.x+l*p,g=e.z+h*p,m=f+u*p;if(this.cameraBlocked(v,m,g,a+.012)){if(!p){this.boom=0,n.position.set(e.x,e.y+Ha,e.z);return}d=qn(0,p-.12);break}}this.boom=os(d,go(this.boom,d,8,t)),n.position.set(e.x+l*this.boom,f+u*this.boom,e.z+h*this.boom)}update(t,e){const n=os(t,.1),s=this.velocity,r=this.position,o=e.has("ShiftLeft")||e.has("ShiftRight"),a=this.flying?o?55:20:o?10:5,c=Number(e.has("KeyW"))-Number(e.has("KeyS")),l=Number(e.has("KeyD"))-Number(e.has("KeyA")),u=Number(e.has("Space"))-Number(e.has("KeyQ")),h=this.flying?this.pitch:0,f=pi(this.yaw)*l+zs(this.yaw)*c*pi(h),d=zs(this.yaw)*l-pi(this.yaw)*c*pi(h),p=this.flying?u+zs(h)*c:0,v=a/qn(1,rs(f,p,d)),g=this.flying?4.2:this.grounded?14:5;s.x=go(s.x,f*v,g,n),s.z=go(s.z,d*v,g,n),this.flying&&(s.y=go(s.y,p*v,3.7,n)),!this.flying&&e.has("Space")&&!this.jumpPressed&&(this.jumpBuffer=.1),this.jumpPressed=e.has("Space");const m=Math.ceil(qn(1,n*90,s.length()*n/.145)),_=n/m;this.query(),this.unstick();for(let y=0;y<m;y++){if(!this.flying&&this.grounded&&this.jumpBuffer>0&&(s.y=8.4,this.grounded=!1,this.jumpBuffer=0),this.jumpBuffer=qn(0,this.jumpBuffer-_),this.flying||(s.y=qn(-18,s.y-23*_)),this.move(_),rs(r.x,r.z)>1100){const x=1100/rs(r.x,r.z);r.x*=x,r.z*=x}this.vertical(_)}this.trackCamera(n)}}function ee(i,t=0,e=0,n=0){const s=new ze;return s.position.set(t,e,n),i.add(s),s}function I0(){const i=new hn(1.44,1.44,14,14).rotateX(-Math.PI/2),t=i.getAttribute("position"),e=[];for(let n=0;n<t.count;n++){const s=Math.hypot(t.getX(n),t.getZ(n))/.72;e.push(.052,.021,.046,Math.max(0,1-s*s)**3)}return i.setAttribute("color",new Rt(e,4)),new Qt(i,new We({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))}class ti{constructor(t,e=0){this.material=t,this.age=e}material;age;parts=[];shape(t,e,n,s,r,o=0,a=0,c=0){t.index&&(t=t.toNonIndexed()),t.deleteAttribute("uv"),t.rotateX(o).rotateY(a).rotateZ(c).translate(n,s,r);const l=t.getAttribute("position"),u=new ut(e),h=new Float32Array(l.count*3);for(let f=0;f<l.count;f++){const d=l.getX(f),p=l.getY(f),v=l.getZ(f),g=1-this.age*(.42+.14*Math.sin(27*p+38*d)*Math.cos(v*54)+.28*Math.sin(9*p+11*v)+.19*Math.sin(14*d-24*v));h[3*f]=u.r*g,h[3*f+1]=u.g*g,h[3*f+2]=u.b*g}t.setAttribute("color",new Je(h,3)),this.parts.push(t)}oval(t,e,n,s,r,o,a,c=0,l=0,u=0,h=12){this.shape(new Ss(1,h,8).scale(r,o,a),t,e,n,s,c,l,u)}turned(t,e,n,s,r,o=1,a=20){const c=r.map(([l,u])=>new _t(l,u));this.shape(new Zr(c,a).scale(1,1,o),t,e,n,s)}rod(t,e,n,s,r,o,a=r,c=0,l=0,u=0){this.shape(new bs(a,r,o,14),t,e,n,s,c,l,u)}ring(t,e,n,s,r,o,a=0,c=0,l=0){this.shape(new Jo(r,o,6,36),t,e,n,s,a,c,l)}bar(t,e,n,s,r,o,a,c=0,l=0,u=0){this.shape(new jr(r,o,a),t,e,n,s,c,l,u)}seal(t){const e=new Qt(Mc(this.parts),this.material);return this.parts.length=0,e.castShadow=e.receiveShadow=!0,t.add(e),e}}const{sin:Va,cos:ll,PI:k_}=Math,pn=U;class H_ extends ti{roll=ne(643890);constructor(){super(new Ue({vertexColors:!0,side:Me}),.15)}leaf(t,e,n,s){const r=t.clone().add(e),o=t.clone().lerp(r,.53);o.y+=n*.45;const a=new pn(-e.z,0,e.x).normalize().multiplyScalar(n),c=o.clone().sub(a),l=o.clone().add(a);o.y+=n*.46;const u=new re().setFromPoints([t,c,o,o,c,r,o,r,l,t,o,l]);u.computeVertexNormals(),this.shape(u,s,0,0,0)}vine(t,e,n,s,r){const o=[],a=s*.27;for(let c=0;c<=9;c++){const l=c/9,u=new pn(t+r*l+.036*Va(c),e-l*s,n+a*(1-Math.exp(-6*l)));o.push(u);const h=c%2?1:-1;this.leaf(u,new pn(h*(.048+this.roll()*.12),-.05-.14*this.roll(),.08),.037+.022*this.roll(),c%3===0?7640622:5800763)}this.shape(new ji(new di(o),12,.011,4),4740128,0,0,0)}cushion(t,e,n,s,r=16){const o=this.roll;for(let a=0;a<r;a++){const c=a*2.39996,l=Math.sqrt(o())*s,u=1-l/s,h=new pn(t+ll(c)*l,e+s*(.17*u-.055),n+Va(c)*l*.82),f=s*(.14+.41*o())*(.67+.47*u),d=[5268268,7704901,6389549,10201405,4481067][a%5];this.shape(new Ki(f).scale(1,.53,1),d,h.x,h.y,h.z),h.y+=f*.25;for(let p=0;p<4;p++){const v=.05+o()*.12;this.leaf(h,new pn(.11*ll(p*4+c),v,.11*Va(p*4+c)),.022+.024*o(),p%2?10074182:6394173)}}}bloom(t,e,n,s,r,o=8){const a=new pn(t,e,n),c=new tr().setFromAxisAngle(new pn(1,0,0),r);for(let l=0;l<o;l++){const u=l*2*k_/o,h=new pn(.62*s*ll(u),s*.095,.62*s*Va(u)).applyQuaternion(c).add(a),f=new Ss(1,6,4).scale(.52*s,.111*s,.245*s).rotateZ(.21).rotateY(-u).applyQuaternion(c);this.shape(f,l%2===0?16776698:16771797,h.x,h.y,h.z)}this.oval(16757787,t,e,n,.34*s,.235*s,.34*s,r)}posy(){const t=new pn(.06,.5,.16);this.shape(new ji(new Du(new pn(.01,-.15,-.21),new pn(.12,.14,.04),t),10,.017,6),6851122,0,0,0),this.leaf(new pn(.06,.15,.01),new pn(-.29,.12,.09),.085,7836985),this.leaf(new pn(.078,.21,.045),new pn(.23,.11,.035),.082,9878343),this.bloom(t.x,t.y,t.z,.235,1.17,11)}}const{cos:ul,sin:as,PI:mi}=Math,ls=9859147,$n=11635285,gi=7096367,zn=3747626,hl=15315552,cs=5404004,V_=2041904;function G_(){const i=new Ho({vertexColors:!0,metalness:.17,roughness:.82});return i.onBeforeCompile=t=>{t.vertexShader=`varying vec3 casting;
`+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      casting=position;`),t.fragmentShader=`
      varying vec3 casting;
      float grain(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float fleck(vec2 p){
        vec2 a=floor(p), b=fract(p); b=b*b*(3.-2.*b);
        return mix(mix(grain(a),grain(a+vec2(1.,0.)),b.x),mix(grain(a+vec2(0.,1.)),grain(a+1.),b.x),b.y);
      }
    `+t.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 p=casting.xy+casting.z*vec2(.67,-.48);
      float f=.50*fleck(p*4.)+.24*fleck(p*15.)+.17*fleck(p*61.)+.09*fleck(p*187.);
      float rain=fleck(p*vec2(59.,3.7));
      diffuseColor.rgb*=.62+.64*f+.09*rain+.16*grain(floor(234.*p));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.067,.148,.119),.64*smoothstep(.605,.77,f));
      diffuseColor.rgb*=.63+.37*smoothstep(.18,.29,f);
    `)},i}function Ga(i,t,e,n,s,r,o){const a=e.length-1;for(let c=0;c<a;c++){const l=t*s[c],u=t*s[c+1]-l,h=e[c],f=e[c+1]-h,d=r[c],p=r[c+1]-d,v=n[c],g=n[c+1],m=(_,y)=>{const x=new Zr(_.map(([S,A])=>new _t(A*(v+(g-v)*S),S*f)),22),b=x.getAttribute("position");for(let S=0;S<b.count;S++){const A=b.getY(S)/f;b.setXYZ(S,b.getX(S)+A*u,b.getY(S),b.getZ(S)*o+A*p)}x.computeVertexNormals(),i.shape(x,y,l,h,d)};m([[-.02,.85],[.005,.93],[.046,.992],[.22,1.01],[.85,1.012],[.953,1],[.99,.955],[1.012,.83],[1.03,0]],c%3===1?8873546:ls),m([[-.05,.82],[.024,.94],[.05,.98]],zn),m([[.051,.99],[.072,1.006],[.115,1]],c===0||c===a-1?$n:gi);for(const _ of[-1,1])i.oval(gi,l+u*.24+_*v*.92,h+.24*f,d+.24*p+v*.35,.035,.034,.035,0,0,0,6)}}function W_(i){const t=ee(i.scene,9,i.height(9,23),23);t.name="Garden keeper · Bronze & anemone",t.rotation.y=-1.13;const{x:e,y:n,z:s}=t.position,r=new ti(G_(),.19),o=new H_,a=new Ho({vertexColors:!0,emissive:16754488,emissiveIntensity:.8}),c=new ti(a),l=I0();l.position.set(0,.023,.07),l.scale.set(4.3,1,2.5),l.material.opacity=.44,t.add(l),i.circle(e,s,1.05,n,n+5.52);const u=ne(6711);for(const T of[-1,1]){const M=.51*T,R=.1*T,L=l.clone();L.position.set(M,.032,R+.08),L.scale.set(1.43,1,2.05),t.add(L),r.turned(zn,M,0,R+.09,[[.24,.012],[.323,.025],[.33,.1],[.27,.17]],1.58),r.turned(ls,M,0,R+.098,[[.33,.1],[.345,.15],[.336,.24],[.29,.31],[.22,.39],[0,.424]],1.54);for(let I=-1;I<=1;I++)r.oval($n,M+.153*I,.165,R+.416-.044*Math.abs(I),.115,.125,.225,0,I*.18,0,10);r.rod(zn,M,.4,R,.175,.26),Ga(r,T,[.4,.62,.94,1.19],[.198,.23,.294,.265],[.51,.53,.575,.54],[R,R*.87,.092+R*.46,.1+R*.45],1.11),r.oval(zn,T*.54,1.245,.09+R*.45,.228,.25,.25),r.rod(cs,T*.55,1.245,.09+R*.45,.163,.525,.163,0,0,mi/2),r.oval(gi,T*.54,1.25,.257+R*.45,.224,.222,.104),Ga(r,T,[1.31,1.65,1.975,2.205],[.265,.34,.337,.287],[.54,.53,.464,.413],[.096+R*.45,.054,0,-.03],1.08),r.oval(zn,.42*T,2.235,0,.237,.24,.241),o.cushion(M,.285,R+.217,.17,7);for(let I=0;I<14;I++){const O=u()*2*mi,V=.45+u()*1.56,k=M+V*ul(O),Y=R+V*as(O);o.cushion(k,.02,Y,.13+u()*.24,6),I%2&&o.bloom(k,.17,Y,.055+u()*.056,u()*.9)}}r.turned(gi,0,0,0,[[.05,2.08],[.49,2.152],[.63,2.234],[.65,2.33],[.47,2.51],[0,2.57]],.71),r.rod(zn,0,2.53,0,.33,.37,.38);for(let T=0;T<3;T++)r.rod(T===2?cs:$n,0,2.446+.095*T,0,.395+T*.038,.055);r.seal(t),o.seal(t);const h=ee(t,0,2.575,0),f=ee(h,0,1.993,.112);r.turned(ls,0,0,0,[[.05,-.01],[.49,.036],[.68,.15],[.866,.39],[.94,.63],[.955,.773],[.92,.833],[0,.833]],.785,44),r.turned(zn,0,0,0,[[.91,.77],[.956,.779],[.98,.87]],.8,44),r.turned($n,0,0,0,[[.953,.79],[.99,.835],[1.006,.887]],.799,44),r.turned(9991251,0,0,0,[[1,.867],[1.053,1.061],[1.059,1.19],[1.021,1.36],[.911,1.527],[.713,1.652],[.403,1.751],[.12,1.787],[.005,1.788]],.8,44);for(let T=0;T<22;T++){const M=T*mi/11;r.oval(gi,as(M)*1.01,.915,ul(M)*.81,.029,.029,.029,0,0,0,6)}for(const T of[-1,1])r.oval(cs,.71*T,.634,.498,.142,.37,.106,-.27,T*.625,-T*.34),r.oval($n,.71*T,.634,.542,.092,.264,.076,-.27,T*.625,-T*.34),r.oval(hl,T*.089,1.14,.86,.044,.119,.022,0,0,-T*.76),r.oval(hl,T*.07,1.258,.84,.03,.084,.018,0,0,-T*.66);r.rod(hl,0,1.18,.859,.013,.323,.013,-.12),r.oval(cs,0,1.364,.82,.047,.086,.027,.3),r.turned(zn,0,0,.068,[[.311,1.704],[.24,1.781],[.136,1.87],[.148,2.146],[0,2.16]],1);for(let T=0;T<3;T++)r.rod(T===2?cs:gi,0,1.79+T*.09,.075,.195-T*.018,.035);o.cushion(-.75,1.55,.098,.399),o.cushion(.66,1.6,-.2,.385),o.cushion(.103,1.718,-.37,.32),o.vine(-.665,1.556,.452,.66,.16),o.vine(.78,1.51,.38,.444,-.05),r.seal(h),o.seal(h),r.turned(gi,0,0,0,[[.01,-.025],[.278,.005],[.402,.102],[.438,.276],[.42,.531],[.19,.646],[0,.653]],.92,32),r.oval(V_,0,.308,.183,.444,.266,.347,0,0,0,36),r.turned(9467477,0,0,0,[[.48,.412],[.463,.535],[.382,.682],[.265,.738],[.135,.776],[0,.78]],1.136,36),r.turned($n,0,0,0,[[.43,.399],[.502,.411],[.493,.444],[.467,.459]],1.142,36),r.turned(ls,0,0,0,[[.245,-.015],[.392,.04],[.424,.123],[.367,.153]],1.218,32);for(const T of[-1,1])r.rod(zn,.421*T,.302,0,.16,.115,.163,0,0,mi/2),r.rod($n,.486*T,.302,0,.108,.037,.108,0,0,mi/2),r.rod(cs,.51*T,.302,0,.068,.014,.068,0,0,mi/2),c.oval(16770214,T*.149,.284,.51,.042,.085,.026,0,T*.3);o.cushion(.136,.74,-.007,.223),o.bloom(.21,.882,.1,.081,.98),o.bloom(.095,.9,.074,.067,.71),r.seal(f),o.seal(f),c.seal(f);const d=[-1,1].map(T=>{const M=ee(h,1.098*T,1.342,0),R=ee(M,.35*T,-1.427,.04),L=ee(R,-.015*T,-1.375,.046);r.oval(zn,0,0,0,.303,.297,.315),r.rod(gi,.08*T,0,0,.209,.552,.209,0,0,mi/2),r.oval(ls,.121*T,.078,0,.408,.355,.412),r.rod(cs,.475*T,.03,0,.166,.107,.134,0,0,mi/2),r.ring($n,.525*T,.033,0,.11,.019,0,mi/2),Ga(r,T,[-1.366,-1.006,-.61,-.158],[.297,.319,.303,.236],[.35,.319,.232,.1],[.04,.008,0,0],1.045),o.cushion(.14*T,.338,0,.36),o.cushion(.269*T,.265,.192,.215),o.vine(T*.28,.294,.277,.61,.094*T),T===1&&(o.vine(.14,.31,.301,.81,.12),o.bloom(.215,.558,.073,.091,.74)),r.seal(M),o.seal(M),r.oval(zn,0,0,0,.265,.269,.28),r.rod($n,0,0,0,.154,.596,.154,0,0,mi/2),Ga(r,T,[-1.325,-1.087,-.821,-.436,-.079],[.174,.22,.274,.326,.29],[-.015,.047,.083,.061,0],[.046,.032,.02,.016,0],1.07);for(let I=0;I<2;I++)r.rod(I?cs:$n,.027*T,-1.169+I*.054,.037,.217,.031);r.oval(zn,-.015*T,-1.361,.04,.16,.168,.16),r.seal(R),r.oval(ls,0,-.171,0,.26,.239,.14),r.oval(gi,0,-.19,.095,.17,.148,.063);for(let I=0;I<4;I++){const O=(I-1.5)*.119,V=.212-.039*Math.abs(O/.18);r.oval(zn,O,-.344,0,.062,.078,.064),r.rod($n,O,-.39-V*.42,.008,.059,V,.051,-.12),r.oval(gi,O,-.392-V,.024,.055,.066,.055),r.oval(ls,O,-.45-V,.063,.055,.118,.053,-.453)}return r.oval($n,-T*.245,-.209,.098,.075,.161,.075,-.41,0,-T*.77),r.oval(ls,-T*.298,-.328,.166,.063,.101,.076,-.42,0,T*.24),r.seal(L),{s:T,shoulder:M,elbow:R,palm:L}}),p=ee(d[0].palm,0,-.34,.16);o.posy(),o.seal(p);const v=d.flatMap(({shoulder:T,elbow:M,palm:R})=>[{a:T,b:M,tip:new U,r:.4},{a:M,b:R,tip:new U,r:.33},{a:R,b:R,tip:new U(0,-.65,.06),r:.31}]);v.push({a:p,b:p,tip:new U(.06,.5,.16),r:.245});const g=v.map(()=>new Zf),m=new U,_=new U;function y(){t.updateWorldMatrix(!0,!0);for(let T=0;T<g.length;T++){const M=v[T];g[T].start.setFromMatrixPosition(M.a.matrixWorld),g[T].end.copy(M.tip).applyMatrix4(M.b.matrixWorld)}}function x(T,M){if(Math.abs(T.x-e)>5+M||Math.abs(T.z-s)>5+M||Math.abs(T.y-n-2.6)>3+M)return!1;for(let R=0;R<g.length;R++)if(g[R].closestPointToPoint(T,!0,m),T.distanceToSquared(m)<(M+v[R].r)**2)return!0;return!1}y(),i.collider.moving(x);const b=[h,f,p,...d.flatMap(T=>[T.shoulder,T.elbow,T.palm])],S=b.map(T=>T.rotation.clone());let A=1/0,C=0,E=0;const w=()=>(A=0,"守望者俯下身，把一朵白花递到你面前。");return i.interact(e,n+2.45,s,10.2,"接过守望者的花",w),i.tick((T,M)=>{A+=M;const R=i.player.x-e,L=i.player.z-s,I=Et(20,5,Math.hypot(R,L,i.player.y-n)),O=Math.atan2(R,L)-t.rotation.y,V=De.clamp(Math.atan2(as(O),ul(O)),-.78,.78),k=Et(0,2.55,A)*(1-Et(7,10,A)),Y=E,B=C;E+=De.clamp(k-E,-.75*M,.75*M);for(let G=0;G<b.length;G++)S[G].copy(b[G].rotation);C=De.damp(C,I,1.85,M),f.rotation.y=De.damp(f.rotation.y,C*V+.038*as(T*.36),1.38,M),f.rotation.x=.118+.21*C+.154*E,f.rotation.z=-.095+.11*E+.03*as(T*.53),h.rotation.x=.048+.049*C+.091*E+.008*as(T*1.31),a.emissiveIntensity=.31+.78*C+1.24*E+.18*as(T*1.9);for(const{s:G,shoulder:rt,elbow:Ot,palm:Pt}of d){const dt=G<0?E:0;rt.rotation.set(-.038-.34*dt-.013*as(T+G),-.14*G*dt,G*(.126+.054*E)),Ot.rotation.set(-.142-1.334*dt,-G*.23*dt,-G*(.165+.28*dt),"ZYX"),Pt.rotation.x=-.15-.32*dt}if(p.rotation.x=E*1.75+.38,y(),Math.abs(R)<5&&Math.abs(L)<5){for(let G=0;G<4;G++)if(_.copy(i.player).y+=.36+.39*G,!!x(_,.36)){for(let rt=0;rt<b.length;rt++)b[rt].rotation.copy(S[rt]);E=Y,C=B,A-=M,y();break}}}),{offer:w,reset(){A=1/0,E=0}}}class X_{constructor(t,e){this.ctx=t,this.music=t.createGain(),this.music.gain.value=0,this.duck=t.createGain(),this.music.connect(this.duck).connect(e),this.start()}ctx;track;music;duck;cueUntil=0;level=0;loader=new AbortController;async start(){try{const t=await fetch("/music/sky-theme.mp3",{signal:this.loader.signal});if(!t.ok)throw new Error("Audio file unavailable");const e=await this.ctx.decodeAudioData(await t.arrayBuffer());if(this.loader.signal.aborted)return;const n=this.track=this.ctx.createBufferSource();n.buffer=e,n.loop=!0,n.connect(this.music),n.start(),this.music.gain.setTargetAtTime(this.level,this.ctx.currentTime,.19)}catch(t){this.loader.signal.aborted||console.warn("未能加载配乐，保留游戏音效。",t)}}setLevel(t){this.level=t,this.track&&this.music.gain.setTargetAtTime(t,this.ctx.currentTime,.042)}soften(t){const e=this.ctx.currentTime;this.cueUntil=Math.max(this.cueUntil,e+t);const n=this.duck.gain;n.cancelScheduledValues(e),n.setTargetAtTime(.32,e,.024),n.setTargetAtTime(1,this.cueUntil,.32)}dispose(){this.loader.abort(),this.track?.stop(),this.track?.disconnect(),this.music.disconnect(),this.duck.disconnect()}}const Oi=(i,t)=>Et(t,0,i);class q_{context;volume=.6;output;score;voices=new Map;noise;breeze;aloft=!1;lastMix=-1;lastX=NaN;lastZ=NaN;step=0;bird=2;bells=6;start(){if(!window.AudioContext)return;if(this.context){this.context.state==="suspended"&&this.context.resume();return}const t=this.context=new AudioContext,e=this.output=t.createGain();e.gain.value=this.volume,e.connect(t.destination),this.score=new X_(t,e);const n=this.noise=t.createBuffer(1,t.sampleRate*5,t.sampleRate),s=n.getChannelData(0);for(let o=0;o<s.length;o++)s[o]=2*Math.random()-1;const r=(o,a,c,l)=>{const u=t.createBufferSource();u.buffer=n,u.loop=!0,u.playbackRate.value=l;const h=t.createBiquadFilter();h.type="bandpass",h.frequency.value=a,h.Q.value=c;const f=t.createGain();if(f.gain.value=0,u.connect(h),o==="sky"){const d=t.createBiquadFilter(),p=t.createStereoPanner();d.type="lowpass",d.frequency.value=620,h.connect(d).connect(p).connect(f),this.breeze={pitch:h.frequency,pan:p.pan}}else h.connect(f);f.connect(e),u.start(0,Math.random()*3),this.voices.set(o,{source:u,gain:f})};r("air",180,.63,.71),r("gust",570,1.81,.62),r("sky",340,5.2,.84),r("water",830,.52,.84),r("brook",3400,.93,1.13),r("forest",5200,1.35,.83);for(const o of["resonance","clock"]){const a=t.createOscillator();a.type=o==="clock"?"triangle":"sine",a.frequency.value=o==="clock"?110.28:109.99;const c=t.createGain();c.gain.value=0,a.connect(c).connect(e),a.start(),this.voices.set(o,{source:a,gain:c})}t.state==="suspended"&&t.resume()}chime(t,e=!1){if(!this.context||!this.output)return;this.score?.soften(e?1.35:.85);const n=this.context.currentTime,s=[392,440,523.25,587.33][t];(e?[1,.75,1,1.5,2]:[1,1.5]).forEach((o,a)=>this.tone(n+a*.16,s*o,s*o,1.7,.064/(1+.5*a)))}playNote(t){if(!this.context||!this.output)return;const e=[392,493.88,587.33][t];if(!e)return;const n=this.context.currentTime;this.score?.soften(.5),this.tone(n,e,e,.94,.06),this.tone(n,2.01*e,2.01*e,.31,.012)}setMix(t){this.score?.setLevel(t)}focusSound(){this.score?.soften(.85)}setVolume(t){this.volume=Math.min(1,Math.max(0,t)),this.context&&this.output&&this.output.gain.setTargetAtTime(this.volume,this.context.currentTime,.043)}tone(t,e,n,s,r,o=0,a){if(r<33e-5)return;const c=this.context,l=c.createOscillator();l.frequency.setValueAtTime(e,t),a&&l.frequency.exponentialRampToValueAtTime(a,t+s*.19),l.frequency.exponentialRampToValueAtTime(n,t+s*.73);const u=c.createGain(),h=c.createStereoPanner();h.pan.value=o,u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(r,t+Math.min(.022,s*.24)),a&&u.gain.exponentialRampToValueAtTime(r*.56,t+s*.53),u.gain.exponentialRampToValueAtTime(1e-4,t+s),l.connect(u).connect(h).connect(this.output),l.start(t),l.stop(t+s)}stepSound(t,e){const n=this.context,s=n.currentTime,r=n.createBufferSource();r.buffer=this.noise,r.playbackRate.value=.74+Math.random()*.23;const o=n.createBiquadFilter();o.type="bandpass",o.frequency.value=e?520:2200,o.Q.value=e?1.3:.96;const a=n.createGain();a.gain.setValueAtTime(0,s),a.gain.linearRampToValueAtTime(t,s+.024),a.gain.exponentialRampToValueAtTime(1e-4,s+.19),r.connect(o).connect(a).connect(this.output),r.start(s,Math.random()*4),r.stop(s+.21),this.tone(s,e?154:112,65,.118,t*.22)}update(t,e,n,s){const r=this.context;if(!r||r.state!=="running")return;const{x:o,y:a,z:c}=e,l=r.currentTime;if(!n&&this.volume>0){const A=Math.hypot(o-this.lastX,c-this.lastZ);A<2&&(this.step+=A),this.step>1.21&&(this.step%=1.21,this.stepSound(.094,Math.abs(o)<5&&c>=-90))}if(this.lastX=o,this.lastZ=c,this.bird-=t,this.bells-=t,l-this.lastMix<.08)return;this.lastMix=l;const u=(A,C,E=.33)=>this.voices.get(A).gain.gain.setTargetAtTime(C,l,E),h=.7+.17*Math.cos(.36*l)+.12*Math.cos(.82*l),f=(A,C,E=4)=>Math.hypot(o-A,c-C,a-E),d=Oi(f(0,-24),39),p=Oi(f(0,-90),108),v=Oi(Math.abs(a-5),66)*Oi(Math.hypot(o,c),264)*(1-d),g=Math.max(Et(12,44,a),Et(232,310,Math.hypot(o,c))),m=Math.sqrt(rn(-a/247)),_=2+m*42-4*(1-Et(0,.19,m)),y=Math.min(...qi.map(A=>Math.hypot(o-A.x-A.ux*_,c-A.z-A.uz*_,Math.max(0,a*1.65,-247-a)))),x=Oi(y,56),b=Math.max(Oi(Math.hypot(qr(o,c),a),17),Oi(f(-15,20),19)),S=Oi(f(9,23),18);if(u("air",((n?.32:.24)*(1-g)+.064*g)*h*(1-.79*d)),u("gust",(n?.09:.041)*(1-g)*h*(1-.72*d)),u("sky",g*(.12+.043*Math.sin(.54*l)+.026*Math.sin(.93*l))*(1-d)),this.breeze?.pitch.setTargetAtTime(340+62*Math.sin(l*.46)+34*Math.cos(l*.87),l,.28),this.breeze?.pan.setTargetAtTime(.54*Math.sin(l*.33)+.13*Math.cos(l*.61),l,.33),u("water",.38*x+.081*b,.16),u("brook",.097*b+.064*x,.16),u("forest",(.044*p+.024*v)*h*(1-g)),u("resonance",(.037*d+.022*S)*(.84+.12*Math.sin(l*2.6))),u("clock",.016*d+.025*S),!!this.volume){if(!this.aloft&&g>.66?(this.aloft=!0,this.bird=Math.min(this.bird,1.4)):g<.3&&(this.aloft=!1),this.bird<=0){this.bird=this.aloft?3+Math.random()*3.8+s*4:2.2+Math.random()*6.1;const A=(.021*v+.019*p+.005*Oi(f(0,178),43))*(1-s)*(1-g),C=1460+Math.random()*570,E=Math.random()*1.6-.8;this.tone(l,C*.79,C*1.24,.182,A,E),this.tone(l+.179,C*1.19,C*.91,.221,A*.7,E),Math.random()<.55&&this.tone(l+.419,C*.98,C*1.16,.144,A*.63,E);const w=.023*g*(1-.78*s)*(1-d);if(w>.001){const T=1050+Math.random()*510;this.tone(l,T*.83,T*.72,.24+Math.random()*.1,w,E,T*1.13),this.tone(l+.28+Math.random()*.14,T*.91,T*.87,.19,w*.66,E*.87,T*1.28),Math.random()<.46&&this.tone(l+.84,T*.82,T*.65,.32,w*.35,-E,T*.96)}for(let T=0;T<4;T++)this.tone(l+T*.161,3700,3811,.12,s*v*.011,-E)}if(this.bells<=0){this.bells=9+Math.random()*12;const A=(.009+.008*s+.019*p+.013*d)*(1-.72*g),C=Math.random()-.5;for(const[E,w]of[659.25,987.77,880].entries()){const T=l+E*.48+Math.random()*.27;this.tone(T,w,w,3.4,A,C),this.tone(T,w*2.029,w*2.015,1.2,A*.35,C)}}b>.2&&Math.random()<.135&&this.tone(l,430+Math.random()*210,1e3,.097,.014*b)}}dispose(){this.score?.dispose(),this.score=void 0;for(const{source:t}of this.voices.values())t.stop();this.voices.clear(),this.context?.close(),this.context=this.output=this.noise=void 0,this.breeze=void 0,this.aloft=!1,this.lastMix=-1}}function $_(){const i=[],t=[],e=[],n=[],c=new ut;function l(f,d,p,v,g=0){const m=i.length/3;return i.push(f,d,p),c.setHex(v),t.push(c.r,c.g,c.b),e.push(g),m}function u(f,d,p){const v=i.length/3;for(const[g,[m,_,y,x,b]]of p.entries())for(let S=0;S<d;S++){const A=2*Math.PI*S/d;if(l(f+y*F(A),_+x*tt(A),m,b),!g)continue;const C=v+g*d+S,E=v+g*d+(S+1)%d;n.push(C-d,C,E,E,E-d,C-d)}}u(0,10,[[-.51,.034,.01,.01,7112859],[-.33,.047,.103,.089,13293274],[-.1,.017,.164,.147,16774361],[.15,.009,.173,.162,16774361],[.29,.041,.132,.125,16774361],[.37,.106,.116,.118,16774361],[.47,.115,.104,.103,16774361],[.54,.106,.044,.059,16774361]]),u(0,6,[[.51,.115,.054,.048,15310393],[.638,.098,.031,.03,16762179],[.71,.074,0,0,12150821]]);for(const f of[-1,1]){u(.109*f,6,[[.399,.139,0,0,2571860],[.425,.139,.013,.021,1254451],[.446,.139,0,0,2571860]]);let d=0;for(const[p,v,g,m,_]of[[.092,.22,-.22,.065,16774361],[.38,.24,-.19,.052,13293274],[.78,.155,-.193,.042,7112859],[1.04,.073,-.208,.031,7112859],[1.28,-.08,-.255,.018,2571860],[1.52,-.282,-.308,.008,2571860]]){const y=l(f*p,.056,v,_,1);if(l(f*p,.056+m,.64*v+.36*g,_,1),l(f*p,.052,g,_,1),l(f*p,.056-m*.57,.64*v+.36*g,13293274,1),d)for(let x=0;x<4;x++){const b=(x+1)%4;n.push(d+x,y+x,y+b,d+x,y+b,d+b)}d=y}for(let p=0;p<11;p++){const v=.2+.113*p,g=.045-.17*v*v,m=.024+.144*v,_=.34-.073*v,y=l(f*(v-.082),.054,g,7112859,1);l(f*(v+.072),.052,g,7112859,1),l(f*(v+m+.064),.029,g-_*.76,p<7?13293274:2571860,1),l(f*(v+m),.018,g-_,p<7?16774361:2571860,1),l(f*(v+m-.076),.034,g-_*.87,p<7?13293274:2571860,1),n.push(y,y+1,y+2,y,y+2,y+3,y,y+3,y+4)}}for(let f=-3;f<=3;f++){const d=.069*f,p=-.736+.012*Math.abs(f),v=l(d*.26-.05,.056,-.291,7112859);l(d*.26+.05,.056,-.291,7112859),l(d+.041,.076,p+.04,13293274),l(d,.08,p,16774361),l(d-.044,.076,p+.04,13293274),n.push(v,v+1,v+2,v,v+2,v+3,v,v+3,v+4)}const h=new re;return h.setAttribute("position",new Rt(i,3)),h.setAttribute("color",new Rt(t,3)),h.setAttribute("wing",new Rt(e,1)),h.setIndex(n),h.computeVertexNormals(),h}function Y_(i){const t=ne(319),n=[{count:5,rx:44,rz:24,z:98,y:28.8,phase:1.06,rate:.251,size:.73},{count:9,rx:350,rz:345,z:0,y:161,phase:1.69,rate:.039,size:1.57},{count:7,rx:387,rz:383,z:0,y:77,phase:-.18,rate:-.033,size:1.41},{count:8,rx:319,rz:320,z:0,y:54,phase:3.15,rate:.042,size:1.22}].flatMap((l,u)=>Array.from({length:l.count},(h,f)=>{const d=Math.ceil(f/2),v=(f%2?1:-1)*d*(u?7.26:2.51);return{...l,rx:l.rx+v,rz:l.rz+v,lag:d*(u?1.42:.46)+t()*.14,y:l.y+(t()-.5)*(u?14:1.7),lift:u?13:7.4,size:l.size*(.89+t()*.22),seed:t()*6.28}})),s=new ko(new Float32Array(n.length*2),2),r=$_();r.setAttribute("pose",s.setUsage(Fo));const o=new Ue({vertexColors:!0,side:Me});o.onBeforeCompile=l=>{l.vertexShader=`
      attribute float wing;
      attribute vec2 pose;
      vec2 turnWing(vec2 p,float a){
        float c=cos(a),s=sin(a);
        return mat2(c,s,-s,c)*p;
      }
      vec3 fold(vec3 p,bool isPosition){
        if(wing<0.5)return p;
        float s=sign(position.x);
        bool tip=abs(position.x)>.78;
        vec2 joint=vec2(.095,.056);
        vec2 reach=vec2(.685,0.);
        vec2 v=vec2(s*p.x,p.y);
        if(isPosition)v-=joint+(tip?reach:vec2(0.));
        v=turnWing(v,tip?pose.y:pose.x);
        if(isPosition)v+=joint+(tip?turnWing(reach,pose.x):vec2(0.));
        return vec3(v.x*s,v.y,p.z);
      }
    `+l.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=fold(objectNormal,false);`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed=fold(transformed,true);`).replace("#include <project_vertex>",`#include <project_vertex>
vColor*=1.-.956*smoothstep(85.,410.,-mvPosition.z);`)};const a=new sn(r,o,n.length);a.name="Gulls • lake and outer currents",a.frustumCulled=!1,a.instanceMatrix.setUsage(Fo),i.scene.add(a);const c=new le;i.tick(l=>{n.forEach((u,h)=>{const f=u.phase+(l-u.lag)*u.rate,d=F(f),p=tt(f),v=-u.rx*d*u.rate,g=u.rz*p*u.rate,m=-2*u.lift*F(2*f)*u.rate,_=Math.hypot(v,g),y=Math.atan(u.rx*u.rz*u.rate**3/(9.81*_)),x=Et(-.36,.68,F(l*(.79+u.seed*.029)+u.seed)+.11*m),b=l*(10.2+u.seed*.39)/Math.sqrt(u.size)+u.seed,S=.13+x*F(b)*.67;s.setXY(h,S,-.085+x*(.89*F(b-.64)-.11)),c.position.set(u.rx*p,u.y+u.lift*tt(2*f)-.07*x*F(b),u.z+u.rz*d),c.rotation.set(-Math.atan2(m,_),Math.atan2(v,g),y+.063*tt(l*1.38+u.seed),"YXZ");const A=i.camera.position.distanceTo(c.position)/u.size;c.scale.setScalar(u.size*Math.max(1e-4,Et(.7,3,A))),c.updateMatrix(),a.setMatrixAt(h,c.matrix)}),s.needsUpdate=a.instanceMatrix.needsUpdate=!0})}function j_(i){Y_(i),qv(i)}function Z_(i,t){const e=i.aspect,n=e<1.08;i.position.set(242+F(t*.047)*53,156+F(t*.063)*10,834),i.lookAt(0,-14,0),i.fov=De.radToDeg(2*Math.atan(n?Math.max(.52,.348/e):Math.max(.319,.51/e))),i.updateProjectionMatrix(),i.projectionMatrix.elements[8]=n?0:-.355,i.projectionMatrix.elements[9]=n?e<.55?-.34:-.395:-.024,i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}function U0(i,t){const e=.39-.28*t,n=642+122*t;i.position.set(n*F(e),80+39*t,n*tt(e)),i.lookAt(0,79+25*t,0),i.fov=De.radToDeg(2*Math.atan(Math.max(.422,.49/i.aspect))),i.updateProjectionMatrix()}const lu=["环岛巡航","云上俯瞰","朝向穹顶","飞瀑入云","生命之树","石庭守望者","穿行回廊","远空全景"];function K_(i,t,e,n,s,r){const o=e*.081,a=.5-.5*tt(e*.19);function c(l,u,h,f,d,p,v=52){i.position.set(l,u,h),i.lookAt(f,d,p),i.rotateY(-n),i.rotateX(-s),i.fov=De.clamp(v*r/Math.min(1,i.aspect),20,95),i.updateProjectionMatrix()}switch(t){case 0:return c(650*F(o+.38),-19+213*tt(o*2+.92),650*tt(o+.38),0,-23,0,44);case 1:return c(F(o*.76)*177,404+90*F(o),tt(o*.76)*191,0,0,0,61);case 2:return c((-21+8*a)*(1-a),42-35*a,179-160*a,0,34-25*a,-16,55);case 3:{const l=qi[0],u=-16-144*a,h=3+42*Math.sqrt(-u/247);return c(171+26*a,46-236*a,278+35*a,l.x+l.ux*h,u,l.z+l.uz*h,58)}case 4:return c(182*F(o+.75),127+24*F(o*1.8),-90+182*tt(o+.75),0,95,-90,64);case 5:return c(9+8.8*F(-1.42+.51*a),6.3+1.18*a,23+8.8*tt(-1.42+.51*a),9,6.87,23,43);case 6:return c(-.8,7+6*F(vt*a),180-194*a,0,10,125-155*a,62);default:return c(-441+303*a,199-97*a,1080-480*a,0,-17,0,44)}}const J_={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class bc{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Q_=new Fu(-1,1,1,-1,0,1);class tx extends re{constructor(){super(),this.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Rt([0,2,0,0,2,0],2))}}const ex=new tx;class nx{constructor(t){this._mesh=new Qt(ex,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Q_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class N0 extends bc{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Te?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Tu.clone(t.uniforms),this.material=new Te({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new nx(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class pf extends bc{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class ix extends bc{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class sx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new _t);this._width=n.width,this._height=n.height,e=new hi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qs}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new N0(J_),this.copyPass.material.blending=Gi,this.clock=new Zp}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}pf!==void 0&&(o instanceof pf?n=!0:o instanceof ix&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new _t);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class rx extends bc{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ut}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}function ox(i,t){const e=new hi(1,1,{samples:2,type:ui}),n=new sx(t,e),s=new rx(i.scene,i.camera),r=new N0({uniforms:{tDiffuse:{value:null},full:{value:!1},night:{value:0},size:{value:new _t}},vertexShader:`varying vec2 vUv;
      void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 vUv;uniform sampler2D tDiffuse;
      uniform vec2 size;uniform bool full;uniform float night;
      void main(){
        vec3 c=texture2D(tDiffuse,vUv).rgb;
        if(full){
          vec3 glow=vec3(0.);
          for(int i=0;i<12;i++){
            float a=float(i)*2.4;
            vec2 uv=vUv+vec2(cos(a),sin(a))*(3.+float(i))/size;
            vec3 pix=texture2D(tDiffuse,uv).rgb;
            glow+=smoothstep(.72,1.,max(pix.r,max(pix.g,pix.b)))*pix;
          }
          c+=glow*.009;
        }
        float brightness=dot(c,vec3(.2126,.7152,.0722));
        c=mix(vec3(brightness),c,1.115);
        c=max(vec3(0.),(c-.22)*1.105+.233);
        c+=vec3(.004,.015,.026)*(1.-smoothstep(.0,.22,brightness))*(1.-night*.85);
        c*=1.-.32*dot(vUv-.5,vUv-.5);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`});return n.addPass(s),n.addPass(r),{draw(){if(i.quality===0){t.render(i.scene,i.camera);return}r.uniforms.full.value=i.quality===2,r.uniforms.night.value=i.night,n.render()},resize(){const o=t.getDrawingBufferSize(r.uniforms.size.value);n.setSize(o.x,o.y)},dispose(){r.dispose(),s.dispose(),n.dispose()}}}const ax={map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Zm6-3v15m6-12v15"/>',compass:'<circle cx="12" cy="12" r="9"/><path d="m16.5 7.5-2.8 6.2-6.2 2.8 2.8-6.2ZM10.3 10.3l3.4 3.4"/>',keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2"/><path d="M5 9h.3M8.5 9h.3M12 9h.3M15.5 9h.3M19 9h.3M5 12h.3M8.5 12h.3M12 12h.3M15.5 12h.3M19 12h.3M8 15h8"/>',star:'<path d="m10.5 3 2.4 7.6 7.6 2.4-7.6 2.4-2.4 7.1-2.4-7.1L1 13l7.1-2.4Z" /><path d="M19 1v6m-3-3h6"/>',flag:'<path d="M5 22V3c5-4 9 3 15 0l-3 5 3 5c-6 3-10-4-15 0"/>',check:'<path d="m4 12 5 5L20 6"/>',sound:'<path d="M11 4 5 9H2v6h3l6 5zM15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14"/>',mute:'<path d="M11 4 5 9H2v6h3l6 5zM16 9l6 6M22 9l-6 6"/>',fullscreen:'<path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/>',settings:'<circle cx="12" cy="12" r="3.6"/><path d="m10 2-.6 2.2-2 .9-2.1-1.2-2.4 2.6 1.3 2.1-.8 1.8L1.5 11v3l2.3.8.7 1.7-1 2 2.6 2.3 2.1-1.1 1.6.6.7 2h3.3l.6-2.1 1.9-.8 2 1 2.5-2.5-1.1-2 .8-1.8 2-.6V10l-2.1-.6-.9-1.9 1.1-2-2.5-2.3-1.9 1-1.9-.7-.7-1.5Z"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',sunrise:'<path d="M2 17h20M6 21h12M7 17a5 5 0 0 1 10 0M12 9V2m-3 3 3-3 3 3M4 9l2 2M18 11l2-2M2 13l1.5.6m17 0L22 13"/>',sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2.4 2.4M17.6 17.6 20 20M4 20l2.4-2.4M17.6 6.4 20 4"/>',sunset:'<path d="M2 16h20M5 19h14M8 22h8M6 16a6 6 0 0 1 12 0M12 3v4M4 7l2 2M18 9l2-2M2 12l1.5.6m17 0L22 12"/>',moon:'<path d="M20.8 14A9.2 9.2 0 1 1 10 3.2 7.85 7.85 0 0 0 20.8 14Z"/><path d="M17 2v6M14 5h6M20 9v2m-1-1h2"/>',camera:'<path d="M2 8Q2 6 4 6h4l2-3h4l2 3h4q2 0 2 2v10q0 2-2 2H4q-2 0-2-2Z"/><circle cx="12" cy="12.8" r="4.25"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',play:'<path d="m6 3 14 9-14 9Z"/>',prev:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',hide:'<path d="M2 12q10-15 20 0-10 15-20 0ZM3 3l18 18"/><circle cx="12" cy="12" r="3"/>',fly:'<path d="M12 20q0-9 10-15-2 10-10 15ZM12 20Q12 11 2 5q2 10 10 15Z"/>',view:'<path d="M2 12q10-15 20 0-10 15-20 0Z"/><circle cx="12" cy="12" r="3"/>'},be=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ax[i]}</svg>`,mn=(i,t,e)=>`<button type="button" id="${i}" title="${e}" aria-label="${e}">${be(t)}</button>`,cx=`<svg class="seal" viewBox="0 0 260 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="jewel" x2=".7" y2="1"><stop stop-color="#fafffb"/><stop offset=".36" stop-color="#86fff7"/><stop offset="1" stop-color="#167ca4"/></linearGradient>
    <g id="wing" fill="currentColor">
      <path d="M111 46C92 33 60 42 18 21Q33 39 78 42L97 44Q77 45 60 44 87 48 102 52Z"/>
      <path d="M104 54Q69 47 38 43Q60 57 91 56L102 58Z"/>
      <path d="M103 60 60 56Q77 66 104 63ZM107 65 79 65Q92 72 109 68Z"/>
      <path d="m105 70-14 5q10 1 20-5ZM76 33l-15-7 29 7ZM45 28 14 14l12 10Z"/>
      <path d="M40 10q22 15 60 22" fill="none" stroke="currentColor" stroke-width=".9"/>
    </g>
  </defs>
  <g stroke="currentColor"><circle cx="130" cy="51" r="35" stroke-dasharray="1 4"/><circle cx="130" cy="51" r="30" stroke-width=".8"/>
  <path d="M130 11 151 51 130 91 109 51Z" stroke-width="1.5"/>
  <path d="M130 25 143 50 130 75 117 50Z" fill="url(#jewel)" stroke-width="1.7"/><path d="m130 25-3 25 3 25 4-25ZM117 50h26" stroke-width=".8"/></g>
  <use href="#wing"/><use href="#wing" transform="translate(260 0) scale(-1 1)"/>
  <path fill="currentColor" d="m130 0 2 7 5 1-5 2-2 7-2-7-5-2 5-1ZM130 87l2 9 5 1-5 2-2 8-2-8-5-2 5-1Z"/>
</svg>`,F0=["柔和清晨","晴朗午后","梦幻黄昏","宁静星夜"],st=i=>document.getElementById(i);function lx(){st("interface").innerHTML=`
  <section id="title">
    ${cx}
    <h1>LAPUTA</h1>
    <div class="subtitle"><i></i>THE LOST KINGDOM<i></i></div>
    <button id="storyStart"><span>开始冒险</span></button>
    <div id="titleLinks"><button id="enter">${be("fly")}自由探索</button><i></i>
    <button id="recap">${be("play")}剧情回顾</button><i></i>
    <button id="options">${be("settings")}设置</button></div>
  </section>
  <section id="story" aria-label="剧情模式">
    <button id="storyExit" aria-label="返回标题">${be("prev")}<span>返回标题</span></button>
    <nav id="chapters" aria-label="选择章节">
      ${["I","II","III","IV"].map((i,t)=>`<button id="chapter${t}">${i}</button>`).join("<i></i>")}
    </nav>
    <div id="caption">
      <div id="passage" aria-live="polite" aria-atomic="true">
        <div id="chapterName"></div>
        <h2 id="storyTitle"></h2>
        <p id="storyText"></p>
      </div>
      <button id="storyNext"><kbd>E</kbd><span id="storyAction"></span>${be("next")}</button>
    </div>
  </section>
  <div id="tools">
    <button id="collection" aria-label="彩蛋图鉴" title="彩蛋图鉴">${be("star")}<span id="secretCount"></span></button>
    ${mn("photo","camera","摄影模式 P")}${mn("options2","settings","设置与暂停 Esc")}
  </div>
  <div id="audio"><button id="sound"></button><i></i>${mn("full","fullscreen","切换全屏")}</div>
  <div id="time">${["sunrise","sun","sunset","moon"].map((i,t)=>mn("time"+t,i,F0[t]+" · "+(t+1))).join("<i></i>")}</div>
  <aside id="expedition">
    <button id="minimap" title="打开全图传送 · Tab" aria-label="打开全图传送">
      <span id="lens"><img id="tile" alt="">
        <svg viewBox="0 0 200 200" id="compassRose" aria-hidden="true">
          <path id="smallRoute"/><circle cx="100" cy="100" r="94" stroke-dasharray="1 8.84" stroke-width="4" fill="none" stroke="#fff9dcab"/>
        </svg>
        <i id="miniGoal"></i><i id="miniSelf" class="you"></i>
      </span>
      <b class="magnetic">N</b><span class="mapLink">${be("map")}全图</span>
    </button>
    <button id="taskCard" title="打开任务手册" aria-label="查看任务和路线">
      <span class="taskHead"><span id="taskName"></span><span id="stepCount"></span></span>
      <strong id="goalTitle"></strong>
      <span id="goalHint"></span>
      <span class="direction">${be("compass")}<span id="distance"></span>${be("next")}</span>
    </button>
  </aside>
  <div id="beacon"><span id="beaconRange"></span><i></i></div>
  <aside id="controls">
    <div id="shortcuts">
      <span><kbd>WASD</kbd>移动</span><span><kbd>拖动</kbd>环视</span>
      <button id="quickFly"><kbd>F</kbd><span>飞行</span></button>
      <button id="quickJump"><kbd>空格</kbd><span>跳跃</span></button>
      <button id="quickUse"><kbd>E</kbd>互动</button><button id="quickView"><kbd>C</kbd>视角</button>
    </div>
    <button id="how" aria-label="如何控制" aria-controls="howPanel" aria-expanded="false">${be("keyboard")}如何控制 ${be("next")}</button>
    <div id="howPanel" hidden>
      <strong>操作指南</strong>${mn("closeHow","close","收起操作指南")}
      <div id="guideLines"></div>
      <p>点击左上角小地图，可传送到岛上任意地点。</p>
    </div>
  </aside>
  <button id="action"></button>
  <div id="flight">空中飞行　 Space 上升　 Q 下降　 F 着陆</div>
  <div id="notice" role="status"></div>
  <div id="memory" role="status"></div>
  <div id="finale" hidden>
    <div id="skyFade"></div>
    <div id="finaleText">
      <div class="subtitle"><i></i>四章完成<i></i></div>
      <strong>愿你一路顺风</strong>
    </div>
    <button id="leaveFinale" type="button">继续探索 ${be("next")}</button>
  </div>
  <dialog id="atlas" aria-label="全图传送">
    <div id="mapLayout">
      <div id="islandChart" title="点击岛面传送">
        <img id="chartImage" alt="天空之城全图，北方朝上" draggable="false">
        <svg id="course" viewBox="0 0 530 530" aria-hidden="true"><path id="fullRoute"/></svg>
        <div id="landmarks"></div><div id="pins"></div>
        <button id="searchZone" hidden aria-label="传送到彩蛋搜索区域"></button>
        <i id="onMap" class="you"></i><b class="magnetic">N</b>
        <span id="mapFeedback" role="status">点击岛面或地标传送</span>
      </div>
      <div id="mapBook">
        <header><span>天空之城</span>${mn("closeAtlas","close","关闭地图")}</header>
        <nav id="sheets">${["全图传送","章节任务","彩蛋图鉴"].map((i,t)=>`<button id="sheet${t}">${i}</button>`).join("")}</nav>
        <section id="pageNotes" tabindex="-1"></section>
      </div>
    </div>
  </dialog>
  <nav id="film">
    ${mn("back","prev","上一镜头 ←")}
    <select id="shots" aria-label="摄影路线">${lu.map((i,t)=>`<option value="${t}">${t+1}　${i}</option>`).join("")}</select>
    ${mn("forward","next","下一镜头 →")}<i></i>
    ${mn("freeze","pause","播放或暂停 空格")}${mn("snap","camera","保存画面 K")}${mn("hide","hide","隐藏界面 H")}${mn("exit","close","退出摄影 Esc")}
  </nav>
  <div id="touch"><div id="stick"><i></i></div><div id="pad">
    ${mn("switch","view","切换视角")}${mn("wings","fly","飞行或降落")}<button id="up" aria-label="跳跃或上升">↑</button><button id="down" aria-label="下降">↓</button>
  </div></div>
  <dialog id="panel">
    <form method="dialog">
      ${mn("dismiss","close","关闭设置")}
      <header>SETTINGS</header>
      <div class="row"><label>画面质量</label><div id="levels">${["低","中","高"].map((i,t)=>`<button type="button" id="level${t}">${i}</button>`).join("")}</div></div>
      ${[["volume","总音量"],["musicVolume","背景音乐"]].map(([i,t])=>`<div class="row mixer"><label for="${i}">${t}</label><output for="${i}" id="${i}Readout"></output><input id="${i}" type="range" min="0" max="100" step="1"></div>`).join("")}
      <div class="row"><label for="sense">视角灵敏度</label><input id="sense" type="range" min="25" max="200" step="5"></div>
      <h2>操作指南</h2>
      <dl>
        <dt>Tab · ?</dt><dd>全图传送 · 如何控制</dd>
        <dt>W A S D · Shift</dt><dd>移动 · 加速</dd>
        <dt>鼠标拖动 · C</dt><dd>环视 · 切换视角</dd>
        <dt>Space · E</dt><dd>跳跃 · 互动</dd>
        <dt>F · Space / Q</dt><dd>飞行 · 上升 / 下降</dd>
        <dt>1 – 4 · H</dt><dd>时间 · 隐藏界面</dd>
        <dt>P · K</dt><dd>摄影模式 · 截图</dd>
        <dt>Esc</dt><dd>暂停或返回</dd>
      </dl>
      <div id="return">
        <button id="respawn" type="button">回到花园</button>
        <button id="restart" type="button">重新开始游戏</button>
        <button id="home" type="button">返回标题</button>
      </div>
      <button id="done">完成</button>
    </form>
  </dialog>
  <dialog id="restartDialog" aria-labelledby="restartTitle" aria-describedby="restartHint">
    <header id="restartTitle">重新开始游戏？</header>
    <p id="restartHint">将从第一章重新出发，清空全部章节进度和已收集的彩蛋。音量和画面设置会保留。</p>
    <div><button id="cancelReset" autofocus>取消</button><button id="confirmReset">确认重新开始</button></div>
  </dialog>`}const Xe=(i,t)=>new ut(i).multiplyScalar(t),Wa=new ut,fl=new U,dl=new U,Xa=new U,qa=new U,vo=new U,$a=new U,ux=new U(0,1,0),hx=new U(1,0,0);class Ie{positions=[];normals=[];colors=[];indices=[];face(t,e,n,s,r){const o=this.positions.length/3;fl.fromArray(n).sub(dl.fromArray(e)),dl.set(s[0]-e[0],s[1]-e[1],s[2]-e[2]),Xa.crossVectors(fl,dl).normalize(),Wa.set(t);for(const a of r?[e,n,s,r]:[e,n,s])this.positions.push(a[0],a[1],a[2]),this.normals.push(Xa.x,Xa.y,Xa.z),this.colors.push(Wa.r,Wa.g,Wa.b);this.indices.push(o,o+1,o+2),r&&this.indices.push(o,o+2,o+3)}box(t,e,n,s,r,o,a){const c=e-r*.5,l=e+r*.5,u=s+a*.5,h=s-a*.5,f=n+o;this.face(t,[c,n,u],[l,n,u],[l,f,u],[c,f,u]),this.face(t,[l,n,u],[l,n,h],[l,f,h],[l,f,u]),this.face(t,[l,n,h],[c,n,h],[c,f,h],[l,f,h]),this.face(t,[c,n,h],[c,n,u],[c,f,u],[c,f,h]),this.face(t,[c,f,u],[l,f,u],[l,f,h],[c,f,h]),this.face(t,[c,n,h],[l,n,h],[l,n,u],[c,n,u])}beam(t,e,n,s,r=s,o=5){qa.fromArray(n).sub(fl.fromArray(e)).normalize(),vo.crossVectors(qa,Math.abs(qa.y)<.94?ux:hx).normalize(),$a.crossVectors(qa,vo);const a=(u,h,f)=>{const d=f*tt(h),p=f*F(h);return[u[0]+vo.x*d+$a.x*p,u[1]+vo.y*d+$a.y*p,u[2]+vo.z*d+$a.z*p]};let c=a(e,0,s),l=a(n,0,r);for(let u=1;u<=o;u++){const h=2*vt*u/o,f=a(e,h,s),d=a(n,h,r);this.face(t,c,f,d,l),o>=8&&(this.face(t,f,c,e),this.face(t,l,d,n)),c=f,l=d}}rope(t,e,n,s){let r=s(0);for(let o=1;o<=n;o++){const a=s(o/n);this.beam(t,r,a,e,e,4),r=a}}finish(t,e,n="paint"){const s=new re;s.setAttribute("position",new Rt(this.positions,3)),s.setAttribute("normal",new Rt(this.normals,3)),s.setAttribute("color",new Rt(this.colors,3)),s.setIndex(this.indices);const r={side:Me,vertexColors:!0},o=n==="paint"?new Ue(r):new We(r),a=new Qt(s,o);return a.name=e,a.castShadow=a.receiveShadow=n==="paint",t.add(a),a}}function z0(i,t=!1){const e=new Ie,n=ne(t?763:578),s=new ut(t?11785696:15781799);for(let r=0;r<4;r++){const o=(t?290:185)+r*158,a=new ut([3757668,5862279,8756131,11319477][r]),c=n()*35,l=190;let u=[];for(let h=0;h<=l;h++){const f=(h/l-.5)*2.85,d=.108*F(c+f*7)+.064*F(f*11-r)+.042*F(f*21+r)+.011*F(f*67)+.009*tt(f*95)+n()*.013,p=t?98+o*(.038*r+d):137+o*(.021*r+d*.73),v=[];for(let g=0;g<9;g++){const m=g/8,_=qe(p,-215,m),y=[f*o+m*o*.08*F(c+f*9),_,-o+o*(.22*m+.045*tt(f*33)+n()*.015)];if(v.push(y),g===0||h===0)continue;const x=.89+.13*F(f*32)+n()*.085,b=Xe(a,x).lerp(s,.68*rn((129-_)*.007));e.face(b,u[g-1],u[g],y,v[g-1])}u=v}}e.finish(i,"Distant rain ridges","matte")}const Yn=6438965,ki=3687504,wi=5522244,mf=13997908,qo=10572862,gf=[15978385,15521712,12817516,13867371,14200451],vf=[11883577,8864568,13728581,4678250,7553334];function Ao(i,t){const e=Math.abs(i+4*F((t-14)*.046)),n=Et(8,20,e),s=122+1.93*F(i*.25)+1.12*F(t*.3)-t*.18+Math.max(0,e-29)*.45;return qe(27+tt(t*.07)*9,s,n)}function fx(i,t){const e=ne(763),n=(o,a)=>[o,Ao(o,a),a],s=new Ie;for(let o=-185;o<62;o+=3)for(let a=-170;a<170;a+=2){const c=n(a,o),l=Xe(c[1]>115?7897929:6902090,.76+e()*.19+.16*F(o*.13+a*.15));l.lerp(new ut(12038050),.63*Et(122,35,c[1])+.52*Et(-40,-172,o)),s.face(l,c,n(a,o+3),n(a+2,o+3),n(a+2,o))}function r(o,a,c,l,u){const h=c*(u?.88:1.04+e()*.53),f=c*.5,d=Ao(o,a),p=d+l,v=p+f*(.76+e()*.48),g=new ut(10336197),m=.58*Et(-10,-135,a),_=new ut(gf[Math.floor(e()*gf.length)]).lerp(g,m),y=new ut(u?5075309:vf[Math.floor(e()*vf.length)]).lerp(g,m*.62);i.box(_,o,d-4,a,c,l+4,h),i.box(Yn,o,p-.29,a,c+.14,.24,h+.12);const x=a+h/2;for(const b of[-1,1]){const S=a+b*h*.5,A=a-h*.5-.42,C=x+.42;i.face(_,[o-f,p,S],[o+f,p,S],[o,v,S]);const E=o+b*(f+.42);if(i.face(Xe(y,b===1?.86:1.12),[o,v+.12,A],[o,v+.12,C],[E,p-.33,C],[E,p-.33,A]),i.beam(Yn,[o,v+.07,C],[E,p-.38,C],.15),i.beam(Yn,[E,p-.38,C],[E,p-.38,A],.127),a>-54)for(let w=1;w<6;w++){const T=w/6,M=qe(o,E,T),R=qe(v+.12,p-.33,T);i.beam(Xe(y,.77),[M,R,A],[M,R,C],.051,.051,4)}}i.beam(y,[o,v+.12,x+.45],[o,v+.12,a-h/2-.44],.135),u?(i.box(Yn,o,p-3.5,a,c+.32,.38,h+.3),i.beam(ki,[o,v,a],[o,v+3.9,a],.098,.047),i.face(12665901,[o,v+3.8,a],[o-3.6,v+3.26,a+.3],[o,v+2.56,a]),i.beam(wi,[o,p-1.74,x],[o,p-1.74,x+.23],1.35,1.35,20),i.beam(16308378,[o,p-1.74,x+.23],[o,p-1.74,x+.28],1.12,1.12,20),i.beam(wi,[o-.52,p-1.19,x+.35],[o,p-1.74,x+.35],.1),i.beam(wi,[o,p-1.74,x+.35],[o+.73,p-1.97,x+.35],.09)):(i.box(qo,o+f*.49,p,a-.18*h,.86,v-p+1.35,.85),i.box(Yn,o+f*.49,v+1.07,a-.18*h,1.04,.3,1.04));for(let b=0;b<l/3;b++){const S=p-2.6-b*2.75;if(!(u&&b<2))for(const A of[-1,1]){const C=o+A*f*.53;i.box(Yn,C,S,x,1.16,1.62,.25);const E=new ut(e()>.42?16761964:4412256).lerp(g,m);t.face(E,[C-.42,S+.16,x+.142],[C+.42,S+.16,x+.142],[C+.42,S+1.48,x+.142],[C-.42,S+1.48,x+.142]),a>-54&&(i.box(Yn,C,S+.89,x+.152,1.12,.09,.067),i.box(Yn,C,S+.11,x+.152,.076,1.5,.067));const w=o-Math.sign(o)*f;i.box(wi,w,S,a+A*h*.25,.13,1.58,1.17)}}}r(27,-6,6.2,21,!0);for(const o of[-1,1])for(let a=0;a<10;a++){const c=40-a*18;if(!(c>8&&c<28))for(let l=0;l<9;l++){const u=o*(24+9*l+e()*2);o>0&&l===0&&Math.abs(c+6)<10||e()<.31||r(u,c+e()*3,4.6+e()*3.15,4+7*e(),!1)}}for(let o=0;o<365;o++){const c=(e()>.5?-1:1)*(19+e()*114),l=e()*184-147,u=Ao(c,l);if(l>10&&l<23)continue;const h=3+e()*8,f=Xe(o%3?5731400:3234384,e()*.39+.74);i.beam(Yn,[c,u-.9,l],[c,u+h*.43,l],.17,.16),i.beam(f,[c,u+.7,l],[c,u+h*.9,l],.17*h,.03,7),i.beam(Xe(f,1.22),[c,u+h*.38,l],[c,u+h,l],.149*h,.03,7)}return s}function dx(i,t){t.box(Yn,0,128,16,160,1,5.45);for(let f=-80;f<80;f+=.95)t.box(8280387,f,129,16,.32,.21,4.62);for(const f of[-1,1]){t.box(ki,0,129+.18,16+f*1.15,160,.18,.19);const d=16+f*2.55;t.box(wi,0,129-5.7,d,160,.45,.48);for(let p=-80;p<80;p+=5)t.beam(qo,[p,129-5.5,d],[p+5,129-.3,d],.19),t.beam(qo,[p+5,129-5.5,d],[p,129-.3,d],.19),t.box(wi,p,129-5.8,d,.38,5.8,.38),t.box(ki,p,129,d,.11,1.31,.11);t.box(ki,0,129+1.21,d,160,.125,.125)}for(let f=-36;f<=36;f+=18){const d=Ao(f,16)-1;t.box(7430738,f,d,16,3.3,129-d-5,5.6),t.box(9926226,f,122,16,4.7,1.41,6.34)}const r=new Ie;for(let f=0;f<4;f++){const d=-f*6.87;r.box(wi,d,.66,0,6.75,.48,3.1);for(const p of[-1,1])for(const v of[-1.83,1.83])r.beam(2435635,[d+v,.67,p],[d+v,.67,1.53*p],.69,.69,12),r.beam(mf,[d+v,.67,1.53*p],[d+v,.67,1.63*p],.29,.29,9);if(f){r.box(f%2?10699826:3629146,d,1.14,0,5.97,2.43,2.74),r.box(ki,d,3.57,0,6.27,.28,3.23);for(let p=-2;p<=2;p++)r.box(16570256,d+1.1*p,2.1,1.37,.72,1,.11)}}r.box(4024672,-1.98,1.1,0,2.18,2.86,2.88),r.box(16764292,-1.98,2.1,1.46,1.48,1.46,.08),r.box(ki,-1.98,3.9,0,2.71,.33,3.22),r.beam(3816770,[-1,2.12,0],[2.96,2.12,0],1.07,1.07,14),r.beam(mf,[2.96,2.12,0],[3.19,2.12,0],1.08,.89,14),r.beam(ki,[1.8,2.91,0],[1.8,4.39,0],.44,.72,11);const o=r.finish(i,"Mountain passenger train"),a=document.createElement("canvas");a.width=a.height=64;const c=a.getContext("2d"),l=c.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"#fffcef"),l.addColorStop(.54,"#fffcefbc"),l.addColorStop(1,"#fffcef00"),c.fillStyle=l,c.fillRect(0,0,64,64);const u=new Pu(a),h=Array.from({length:11},()=>{const f=new ac(new Cu({map:u,transparent:!0,depthWrite:!1}));return i.add(f),f});return f=>{const d=(f*4.8+72)%174-78;o.position.set(d,129+.36,16),o.visible=d<94,h.forEach((p,v)=>{const g=(f*.27+v/h.length)%1,m=1.08*F(23*g-2*f)+.46*tt(5*v);p.position.set(d+1.8-g*20,129+4.78+g*(9+m),16+g*tt(2*f+v)),p.scale.setScalar(2.2+g*(5.9+1.5*F(v*4))),p.material.opacity=d>94?0:.58*(1-g)})}}function px(i,t){const s=Ao(-24,8),r=149;for(const c of[-1,1]){const l=8+2.6*c;for(const u of[-1,1]){t.beam(wi,[-24+u*4.47,s-2,l],[-24+u*1.74,r,l],.43,.31);for(let h=0;h<4;h++){const f=h/4,d=f+.25;t.beam(wi,[-24+u*qe(4.47,1.74,f),qe(s,r,f),l],[-24-u*qe(4.47,1.74,d),qe(s,r,d),l],.18)}}t.box(Yn,-24,r-1.62,l,6,.7,.91),t.beam(Yn,[-24-2.2,r,l],[-24+2.2,r,l],.24),t.rope(ki,.072,18,u=>[-24-72*u,r+3.4-15*u-7*F(u*vt),l])}t.beam(ki,[-24,r,4],[-24,r,8+4.36],.63,.63,14);const o=new Ie;for(const c of[-1,1]){const l=c*3.43;o.rope(qo,.26,36,u=>[3.55*tt(u*vt*2),3.55*F(u*vt*2),l]),o.rope(wi,.23,36,u=>[3.18*tt(u*vt*2),3.18*F(u*vt*2),l]);for(let u=0;u<12;u++){const h=u*vt/6;o.beam(qo,[0,0,l],[3.21*F(h),3.21*tt(h),l],.13)}}const a=o.finish(i,"Turning head sheave");return a.position.set(-24,r,8),a}function mx(i){z0(i);const t=new Ie,e=new Ie;fx(t,e).finish(i,"Quarry terraces");const n=dx(i,t),s=px(i,t);return t.finish(i,"Southbank mining town"),e.finish(i,"Sunlit windows","lamp"),r=>{s.rotation.z=-r*.28,n(r)}}function gx(i){const t=new ze,e=new We({color:10157311,transparent:!0,depthWrite:!1,blending:li}),n=e.clone();for(const[o,a]of[[.52,e],[2.8,n]]){const c=new Qt(new bs(o*3,o*.38,1,9,1,!0),a);c.geometry.translate(0,.5,0),t.add(c)}const s=new U(1,.085,-.43).normalize();t.quaternion.setFromUnitVectors(new U(0,1,0),s);const r=new Qt(new hn(1,1),new Te({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},strength:{value:0}},vertexShader:`varying vec2 p;
      void main(){
        p=uv-.5;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`varying vec2 p;uniform float time,strength;
      float hash(vec2 x){
        vec3 a=fract(x.xyx*vec3(.1031,.103,.0973));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float noise(vec2 p){
        vec2 f=fract(p),a=floor(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),
          mix(hash(a+vec2(0,1)),hash(a+vec2(1)),f.x),f.y);
      }
      void main(){
        vec2 q=p-vec2(.079,.038);
        float r=length(q),a=4.*r-time*.85;
        vec2 uv=mat2(cos(a),sin(a),-sin(a),cos(a))*q*18.;
        float n=0.;
        for(int i=0;i<6;i++){
          n+=exp2(-float(i)-1.)*noise(uv+time*.34);
          uv=mat2(1.8,1.14,-1.14,1.8)*uv+2.2;
        }
        float bank=r+.112*n+.009*sin(80.*r+7.*n-time);
        float edge=smoothstep(.072,.112,bank);
        float lit=.68*smoothstep(.24,.84,n)+.23*cos(85.*bank-4.*time)+.16;
        vec3 color=mix(vec3(.021,.047,.107),vec3(.195,.305,.437),lit);
        color=mix(vec3(.78,.934,1.),color,edge);
        color+=.08*pow(n,4.)+.075*exp(-r*10.);
        gl_FragColor=vec4(color,strength);
        #include <colorspace_fragment>
      }`}));return r.position.set(0,167,-74),r.scale.set(396,396,1),i.add(t,r),(o,a,c)=>{const l=Et(.56,.92,a);r.visible=l>0,r.material.uniforms.time.value=o*.18,r.material.uniforms.strength.value=l,t.visible=a>0&&l<1,t.position.copy(c),t.position.x-=8,t.position.y+=195,t.scale.y=435*Et(.01,.23,a),e.opacity=(1-l)*.92,n.opacity=e.opacity*.25}}const un=14000219,Zn=7881004,uu=4667705,O0=11353900,vs=2382179,vx=16772533,_x=15715985,qs=2*vt;function xx(i){function n(s,r,o=0){const a=s/34*vt,c=r/24*qs,l=6.25*F(a)*(1-.19*tt(a))*(1+.021*F(r*vt)**2)+o;return[-17*tt(a),l*tt(c),.92*l*F(c)]}for(let s=0;s<34;s++)for(let r=0;r<24;r++){let o=s<6||s>=30?vs:vx;(s===6||s===29||s===9||s===26)&&(o=un),(s===7||s===8||s===27||s===28)&&(o=O0),s>10&&s<26&&(r===8||r===15)&&(o=vs);for(let a=0;a<2;a++){const c=r+a*.5,l=.99-.043*a-.03*(r%2)-.035*F(s*2.1);i.face(Xe(o,l),n(s,c),n(s+1,c),n(s+1,c+.5),n(s,c+.5))}}for(const s of[6,9.9,14,18,22,26,30])i.rope(s===6||s===30?un:Zn,.067,48,r=>n(s,r*24,.087));for(let s=0;s<24;s+=2)i.rope(s%6?12558444:un,.052,34,r=>n(r*34,s,.044));for(const s of[-1,1]){for(const a of[9.9,14,18,22,26]){const c=n(a,s*7,.1),l=c[0]*.61;i.beam(uu,c,[l,-8,1.88*s],.044),i.beam(uu,c,[l-2,-8,1.88*s],.042),i.beam(un,c,[c[0],c[1]-.38,c[2]],.13,.081,9)}const r=18,o=(a,c)=>n(r+a*tt(c)/1.58,s*(6-a*F(c)/1.67),.27);i.rope(vs,.092,48,a=>o(1.56,a*qs));for(let a=0;a<8;a++){const c=a*vt/4,l=o(a%2===0?2.34:1.28,c),u=o(0,0);i.face(vs,u,o(.54,c-vt/8),l),i.face(un,u,o(.54,c+vt/8),l)}}i.beam(un,[16.6,0,0],[17.4,0,0],1.41,.43,16),i.beam(un,[17.3,0,0],[19.4,0,0],.31,.02,10)}function yx(i){for(let t=0;t<4;t++){const e=t*vt*.5,n=(a,c)=>[a,c*tt(e),c*F(e)],s=[n(-17,.45),n(-21.8,7.82),n(-18.62,7.63),n(-10.2,2.58)],r=n(-20.65,6.17),o=n(-16.02,6.1);i.face(vs,s[0],r,o,s[3]),i.face(O0,r,s[1],s[2],o);for(let a=0;a<4;a++)i.beam(un,s[a],s[(a+1)%4],.095);for(let a=1;a<4;a++)i.beam(Zn,n(-16.2,1.3),n(-18.62+a*2,7.63-1.2*a),.063)}i.beam(Zn,[-16,0,0],[-19,0,0],1.02,.92,12),i.beam(un,[-19,0,0],[-21.24,0,0],.63,.12,12)}function Mx(i,t){const e=(n,s,r)=>{const o=n/11-1,a=s/6,c=o*(10+a*1.45),l=-11.49+3.53*a+o*o*1.28+o*.43,u=r*Math.pow(Math.max(0,1-o*o),.55)*(.35+Math.sqrt(a)*1.84);return[c,l,u]};for(let n=0;n<22;n++){for(const s of[-1,1])for(let r=0;r<6;r++){const o=r===5?vs:r===4||r===0?un:r%2?Zn:9720886;i.face(Xe(o,.91+.05*tt(n*2.4)),e(n,r,s),e(n+1,r,s),e(n+1,r+1,s),e(n,r+1,s))}for(const s of[0,6])i.face(s?11761480:Zn,e(n,s,-1),e(n+1,s,-1),e(n+1,s,1),e(n,s,1));for(const s of[-1,1]){const r=e(n,6,s),o=e(n+1,6,s),a=[r[0],r[1]+.7,r[2]];if(i.beam(un,r,o,.072),i.beam(Zn,r,a,.067),i.beam(Zn,a,[o[0],o[1]+.7,o[2]],.064),n>=3&&n<=19&&n%2===1){const[c,l,u]=e(n,3.4,s);i.beam(un,[c,l,u-s*.04],[c,l,u+s*.19],.304,.302,12),t.beam(16762984,[c,l,u+s*.19],[c,l,u+s*.21],.217,.217,12)}}}i.box(Zn,1,-8,0,10,1.52,3.14),i.box(vs,1,-6.62,0,10.57,.26,3.54);for(let n=-3;n<=5;n++)t.box(16767892,n,-7.58,0,.81,.86,3.2);for(const n of[-8,8])for(const s of[-1,1])i.beam(uu,[n,-7.3,s*1.27],[n*1.69,-.92,s*4.1],.061);for(const n of[-1,1])i.beam(Zn,[-8,-8,1.8*n],[-15,-7,3.6*n],.14),i.beam(un,[-15,-7,3.6*n],[-17,-5,4.1*n],.087)}function _f(i,t,e){for(const r of[-5.8,-1.7,2.6])i.beam(Zn,[r,-9.1,1.9*e],[-2.45,-7.4,6.12*e],.146),i.beam(un,[r,-8.32,2*e],[-1.84,-6.83,6.34*e],.08);i.beam(vs,[-3.8,-7,6.28*e],[.2,-7,6.28*e],.87,.78,14);for(let r=0;r<4;r++){const o=-3.76+r*.98;i.beam(un,[o,-7,6.28*e],[o+.17,-7,6.28*e],.91,.89,14)}i.beam(Zn,[-4.32,-7,6.28*e],[-3.8,-7,6.28*e],.17,.62,12),i.beam(un,[.2,-7,6.28*e],[1.22,-7,6.28*e],.46,.17,12);const n=new Ie;for(let r=0;r<3;r++){const o=qs*r/3,a=(c,l)=>[l*.26,c*tt(o)-l*F(o),c*F(o)+l*tt(o)];n.face(Zn,a(.2,-.1),a(2.94,-.38),a(3.06,.31),a(.2,.14)),n.face(_x,a(2.94,-.38),a(3.24,-.29),a(3.29,.13),a(3.06,.31))}const s=n.finish(t,"Brass-tipped propeller");return s.position.set(.87,-7,6.28*e),s.castShadow=!1,s}function Sx(i){const t=new hn(1,1,18,1),e=new Qt(t,new Ue({color:12270120,side:Me}));return e.position.set(-21.78,7.82,0),e.frustumCulled=!1,i.add(e),n=>{const s=t.attributes.position;for(let r=0;r<s.count;r++){const o=r%19/18;s.setXYZ(r,-6*o+ +(r%19===18)*.16,-.4*o+(r<19?.22:-.48)*(1-o)+.36*o*tt(o*9-6*n),.86*o*F(o*12-n*5))}s.needsUpdate=!0,t.computeVertexNormals()}}function bx(i){const t=ne(970),e=new Ie,n=7761782,s=9602435,r=4017250,o=16760699;e.beam(r,[0,-116,0],[0,122,0],137,58,16);for(let c=0;c<23;c++){const l=c/23*qs,u=53,h=u*F(l),f=u*tt(l);e.beam(Xe(5464179,.78+t()*.42),[h*1.45,12,f*1.45],[h,124+t()*4,f],13,7,7)}e.beam(n,[0,115,0],[0,143,0],58,53,24),e.beam(s,[0,141,0],[0,144,0],55,55,24),e.box(7170164,0,135,-4,71,32,34),e.box(s,0,166,-4,73,2,36);for(let c=0;c<12;c++)e.box(r,-32+c*5.7,156,13,2,7,1),e.box(s,-32+c*5.7,167,13,3,3,2);function a(c,l,u,h,f=!1){e.beam(n,[c,120,l],[c,h,l],u+2,u,12),e.beam(r,[c,h-6,l],[c,h-4,l],u+.8,u+.8,12),e.beam(s,[c,h-4,l],[c,h,l],u+1,u+1,12),f&&e.beam(r,[c,h,l],[c,h+8,l],u+2,u*.55,12);for(let d=0;d<12;d++){const p=d*qs/12,v=F(p),g=tt(p);f||e.box(s,c+u*v,h,l+u*g,2,2.2,2);for(let m=h-12;m>=Math.max(130,h-22);m-=8){const _=u+2*(h-m)/(h-120);e.box(t()<.22?o:r,c+_*v,m,l+_*g,1.2,3.7,1.2)}}}for(let c=0;c<8;c++)a(50*F(c*qs/8),50*tt(c*qs/8),8,147+t()*8);return a(-32,0,10,177,!0),a(32,0,10,177,!0),a(-8,-7,16,188),a(-8,-7,10,196,!0),e.beam(r,[-8,203,-7],[-8,222,-7],.55,.27),e.face(11879481,[-8,222,-7],[-24,219,-7],[-8,215,-7]),e.box(r,0,122,60,9,10,.7),e.beam(r,[0,132,58],[0,132,60.4],4.5,4.5,16),e.finish(i,"Citadel at the edge of the clouds","matte")}function B0(i){const t=new Ie,e=new Ie;xx(t),yx(t),Mx(t,e);const n=[_f(t,i,1),_f(t,i,-1)],s=Sx(i);return t.finish(i,"Courier airship"),e.finish(i,"Cabin lamps","lamp"),(r,o=0)=>{n[0].rotation.x=r*15+o*8,n[1].rotation.x=-r*15-o*8,s(r)}}function Ex(i){z0(i,!0);const t=bx(i),e=gx(i),n=new ze;i.add(n);const s=B0(n);return(r,o,a)=>{t.position.set(-128+89*a,28*a,-211),e(r,o,t.position),n.position.set(o*8+1.3*F(r*.24),173+F(r*.67)*.78+4*o,-13*o),n.rotation.set(.03*F(r*.69),.36+.14*F(r*.25)+.45*o,.023*F(r*.56)+.067*o),s(r,o)}}function wx(i){const t=new ze,e=new ze;t.name="The railway valley",e.name="Air passage",t.visible=e.visible=!1,i.scene.add(t,e);let n,s;const r=i.camera;return(o,a,c)=>{if(t.visible=o===0,e.visible=o===1,o===0){n??=mx(t),n(a);const l=rn((.95-r.aspect)*2);r.position.set(-2+4.4*F(.096*a),148+.52*F(.16*a)+c*7,88-4.3*F(.051*a)-c*10+24*l),r.lookAt(-4*l,134+12*c,0),r.fov=42+Math.max(0,1.32-r.aspect)*28}else if(o===1){s??=Ex(e);const l=rn((1.68-r.aspect)/1.12);s(a,c,l);const u=Math.max(1,1.42/r.aspect);r.position.set(-6+2*F(a*.13)+4*c,174+1.75*tt(a*.19),58*u-8*c),r.lookAt(-6+3*l+6*c,167+c*3-4.8*(u-1),0),r.fov=40}else return;r.updateProjectionMatrix(),r.updateMatrixWorld()}}function k0(i){const t=new ti(new Ho({vertexColors:!0,roughness:.45,metalness:.28})),e=16766588;t.ring(e,0,.9,0,.118,.035),t.turned(13207865,0,0,0,[[.157,.614],[.174,.662],[.109,.724],[.075,.858],[0,.874]],1),t.ring(e,0,.659,0,.164,.022,Math.PI/2);for(const p of[-1,1]){const v=new di([new U(0,.832,0),new U(p*.24,.412,0),new U(.43*p,-.048,0),new U(.23*p,-.53,0),new U(0,-.925,0)]);t.shape(new ji(v,26,.022,6),e,0,0,0),t.oval(e,.43*p,-.048,0,.047,.06,.05)}t.oval(e,0,-.885,0,.06,.092,.056),t.seal(i).castShadow=!1;const n=new Zr([new _t(0,-.848),new _t(.295,-.226),new _t(.354,-.056),new _t(.314,.132),new _t(0,.803)],9).toNonIndexed(),s=[],r=n.getAttribute("position");for(let p=0;p<r.count;p++){const v=Math.floor(p/3)*2.39,g=new ut(1130668).lerp(new ut(4389631),.41+.27*F(v)-r.getY(p)*.36);p%3===0&&g.multiplyScalar(.51),p%3===1&&g.lerp(new ut(14745599),.3),s.push(g.r,g.g,g.b)}n.setAttribute("color",new Rt(s,3));const o=new Qt(n,new We({vertexColors:!0}));i.add(o);const a=new Qt(new hn(5.6,5.6),new Te({transparent:!0,depthWrite:!1,blending:li,uniforms:{power:{value:1}},vertexShader:`varying vec2 point;
      void main(){
        point=uv-.5;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`varying vec2 point;uniform float power;
      void main(){
        float r=length(point),a=atan(point.y,point.x);
        float s=pow(max(0.,1.-r*2.),3.)*(.81+.19*sin(a*15.+r));
        gl_FragColor=vec4(.16,.7,1.,s*power);
      }`}));a.position.z=-.41,i.add(a);const c=ne(41),l=new Float32Array(180),u=new re,h=new Je(l,3);u.setAttribute("position",h);const f=Array.from({length:l.length/3},()=>[c(),c()*6.28,c()]),d=new Yi(u,new Zo({color:13107199,size:.029,depthWrite:!1,blending:li}));return d.frustumCulled=!1,i.add(d),(p,v)=>{a.material.uniforms.power.value=1.02+.32*F(p*2.4)+v,o.rotation.y=p*.72,i.rotation.set(.11*F(p*1.5),.34*F(p),-.15+.12*F(p*.83));for(let g=0;g<f.length;g++){const[m,_,y]=f[g],x=(m+p*.21)%1,b=(.65+.74*y)*F(x*Math.PI);h.setXYZ(g,Math.cos(_+p)*b,(x-.5)*3,F(_+p)*b)}h.needsUpdate=!0}}function H0(i,t,e){const n=new hi(768,512,{samples:2}),s=new _n(39,1.5,.4,5500);s.position.set(256,122,760),s.lookAt(0,-20,0);const r=t.getRenderTarget();try{t.setRenderTarget(n),t.render(i.scene,s)}finally{t.setRenderTarget(r)}const o=new Qt(new hn(3.25,2.32),new Te({uniforms:{photo:{value:n.texture},opacity:{value:1}},vertexShader:`varying vec2 p;
      void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D photo;uniform float opacity;varying vec2 p;
      void main(){
        vec2 uv=(p-vec2(.038,.084))*vec2(1.08225,1.16);
        vec3 pix=texture2D(photo,uv).rgb;
        float l=dot(pix,vec3(.299,.587,.114));
        float dust=fract(sin(dot(floor(p*2200.),vec2(5.781,17.711)))*43758.);
        vec3 col=vec3(1.,.875,.64);
        if(all(greaterThan(uv,vec2(0.)))&&all(lessThan(uv,vec2(1.)))){
          col=mix(vec3(.085,.054,.041),vec3(.98,.86,.64),min(1.,l*1.18));
          col*=1.-.75*dot(uv-.5,uv-.5);
        }
        gl_FragColor=vec4(col*(.94+.11*dust),opacity);
        #include <colorspace_fragment>
      }`}));return e.add(o),n}function Tx(i,t){const e=new ze,n=new ze,s=new ze;i.scene.add(e),e.add(n,s),e.visible=!1;let r,o;function a(){r??=H0(i,t,n),o??=k0(s)}function c(l,u,h){if(e.visible=l===0||l===1,!e.visible)return;const f=i.camera;e.position.copy(f.position),e.quaternion.copy(f.quaternion);const d=8*Math.tan(f.fov*Math.PI/360),p=l===1?Et(0,1.03,h):0;if(s.visible=p<1,s.visible){const g=.133+.016*F(u*1.48)+.196*(1-Et(0,1.7,h))*(1-l);s.position.set(0,(g-.44*p)*d,-4),s.scale.setScalar(d*(.098+.052*p)*(1-p**3)),o?.(u,p*3)}const v=l===1?Et(.36,1.55,h):0;n.visible=v>0,n.visible&&(n.scale.setScalar(d*Math.min(.2,f.aspect*.246)*v),n.position.set(0,d*(.13-.49*(1-v)+.007*F(1.31*u)),-4),n.rotation.set(-.093+.016*F(.53*u),.057*F(.66*u),.052-.18*(1-v)))}return{remember:a,frame:c,dispose:()=>r?.dispose()}}function Ax(i){const t=ne(25436),e=new Ie,n=new Ie,s=new Ie,r=new Ie,o=x=>Math.min(14,.012*Math.min(0,x+2)**2),a=[[-2.04,2.83,.32],[2.04+o(-10),3.05,-9.7],[-2.04+o(-20),3,-19.7]],c=[[2.75,1.42,1.1],[-3.08,1.23,-3.6],[2.92,2.6,-6.3],[o(-13)-2.6,2.4,-13.6],[o(-16)+2.65,1.44,-16],[o(-24)-2.5,2.15,-24],[-3.2,2.12,5.7]],l=[],u=[],h=[];function f(x,b,S){l.push(...x),u.push(...new ut(b).toArray()),h.push(S)}function d(x,[b,S,A]){const C=Xe(x,.43+t()*.54);for(const[E,w,T]of a){const M=(b-E)**2+(S-w)**2+(A-T)**2;C.add(Xe(16745768,1.7/(1+M*1.4)))}for(const[E,w,T]of c){const M=(b-E)**2+(S-w)**2+(A-T)**2;C.add(Xe(2268666,.66/(1+M*1.8)))}return C.lerp(new ut(2443130),Et(-3,-32,A)*.7)}let p=[];const v=36;for(let x=0;x<=52;x++){const b=15-x,S=p;p=[];for(let A=0;A<v;A++){const C=A/v*vt*2,E=1+.048*tt(C*8+b*.22)+t()*.13,w=3.46*E*tt(C)+o(b),T=Math.max(-.1+t()*.09,2.11+3*E*F(C));p.push([w,T,b+t()*.58])}if(x)for(let A=0;A<v;A++){const C=(A+1)%v,E=d(p[A][1]<0?2434871:2439266,p[A]);e.face(E,p[A],S[C],S[A]),e.face(Xe(E,.62+t()*.68),p[A],p[C],S[C])}}e.box(1651290,o(-37),-1,-36,15,11,1);for(let x=0;x<420;x++){const b=10-t()*40,S=o(b)+(x%2?1:-1)*(1.06+t()*1.98),A=.04+t()**2*.37;e.beam(d(3294577,[S,0,b]),[S,-.18,b],[S+A*.26,A*.74,b],A,A*.62,6)}for(let x=0;x<=8;x++){const b=5-5*x,S=o(b),A=d(8409398,[S,2,b]);n.box(A,S,3.85,b,6.7,.36,.44);for(const C of[-1,1]){const E=S+2.59*C;n.beam(d(8409650,[E,2,b]),[E,0,b],[E,3.97,b],.27,.24,8),n.beam(A,[E,2.52,b],[S+C*1.32,3.95,b],.16,.14,8),n.box(2502724,E,.02,b,.52,.43,.55);for(const w of[.49,2.58,3.62])n.beam(2764854,[E,w,b],[E,w+.11,b],.29,.29,8),n.beam(9598567,[E,w+.06,b+.21],[E,w+.06,b+.3],.035,.035,8);n.rope(1382443,.034,10,w=>[S+C*1.79,3.68-.59*F(w*vt),b+5*w])}}for(let x=0;x<62;x++){const b=10-x*.72,S=o(b),A=o(b-.72)-S;n.box(d(5586232,[S,0,b]),S,-.06,b,2.07,.145,.27);for(const C of[-1,1]){const E=S+C*.69;n.box(2435382,E,.07,b,.18,.04,.32),n.beam(2107194,[E,.12,b],[E+A,.12,b-.72],.072,.072,6),n.beam(d(8623529,[E,.18,b]),[E,.18,b],[E+A,.18,b-.72],.046,.046,6)}}for(const[x,b,S]of a){n.beam(2891824,[x,b+.17,S],[x,4,S],.022,.022,7),n.beam(8475195,[x,b+.17,S],[x,b+.34,S],.248,.095,10),n.beam(7624768,[x,b-.27,S],[x,b-.17,S],.14,.2,10);for(const A of[-1,1])n.box(5581090,x+.137*A,b-.18,S+.07,.023,.39,.03);r.beam(16767864,[x,b-.17,S],[x,b+.17,S],.144,.12,12),f([x,b,S+.16],16753463,2.4),f([x,b,S+.18],16770441,.83)}for(const[x,b,S]of c){const A=Math.sign(x-o(S));f([x-A*.16,b,S+.3],1473279,3.25);for(let C=0;C<42;C++){const E=(C/41-.5)*2,w=b+E*.93+.27*F(E*7)+t()*.36,T=S+E*1.4+t()*.39,M=o(T)+A*(2.98+E*.35+t()*.28),R=.022+t()**3*.108,L=.074+R*.8+t()*.29,I=[M-L*A,w+.04+t()*.38,T+.19];e.beam(d(2638183,[M,w,T]),[M,w,T],[M+A*1.04,w-.18,T],R*2.44,R*5,6),s.beam(Xe(3513599,.58+t()*.6),[M,w,T],I,R*.98,R*.81,6),s.beam(C%3?8712191:13299711,I,[I[0]-.13*A,I[1]+.075,I[2]+.04],R*.81,.001,6),f(I,5091327,R*6)}}e.finish(i,"Basalt galleries","matte"),n.finish(i,"Timbers and mine railway","matte"),r.finish(i,"Oil lamps","lamp");const g=s.finish(i,"Mineral veins","lamp"),m=new re;m.setAttribute("position",new Rt(l,3)),m.setAttribute("tint",new Rt(u,3)),m.setAttribute("size",new Rt(h,1));const _={value:1},y=new Yi(m,new Te({transparent:!0,depthWrite:!1,blending:li,uniforms:{power:_},vertexShader:`attribute vec3 tint;attribute float size;varying vec3 vTint;uniform float power;
      void main(){
        vTint=tint*(tint.b>tint.r?power:1.);
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_PointSize=clamp(700.*size/max(.1,-p.z),1.,640.);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`varying vec3 vTint;
      void main(){
        float f=length(gl_PointCoord-.5)*2.;
        gl_FragColor=vec4(vTint,.75*pow(max(0.,1.-f),3.));
        #include <colorspace_fragment>
      }`}));return i.add(y),(x,b)=>{_.value=.17+.83*Et(.04,1.33,b)*(.89+.11*F(x*2.54)),g.material.color.setScalar(_.value)}}function Cx(i){const t=new ze;t.name="Mine • the luminous vein",t.visible=!1,t.position.y=125,i.scene.add(t);let e;return(n,s,r)=>{if(t.visible=n,!n)return;e??=Ax(t),e(s,r);const o=i.camera,a=rn((1.1-o.aspect)*1.66),c=Et(0,5.5,r);o.position.set(.22*F(s*.22),126.55+.07*tt(s*.32),8.26+3.5*a-1.14*c),o.lookAt(.67+.65*c,126.66,-6.9),o.fov=51+25*a,o.updateProjectionMatrix(),o.projectionMatrix.elements[9]=-.249,o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.updateMatrixWorld()}}const Co=2*vt,we=(i,t,e)=>[tt(i)*t,e,F(i)*t];function Rx(i){const t=ne(553),e=new Ie,n=s=>25+1.8*F(5*s)+1.4*tt(7*s)+.73*F(19*s);for(let s=0;s<92;s++){const r=Co*s/92,o=Co*(s+1)/92,a=v=>we(v,n(v),-.4+F(v*13)*.87),c=a(r),l=a(o);e.face(Xe(8828990,.77+t()*.4),[0,.18,0],l,c);const u=we(r,19,-5),h=we(o,19,-5);e.face(Xe(5667384,.7+t()*.5),c,l,h,u),e.face(Xe(5849907,.7+t()*.4),u,h,we(o,8,-10),we(r,8,-10));const f=6+t()**1.25*24,d=v=>we(r+.08*F(v*5+r*7),n(r)-6*v+1.7*F(v*8),c[1]-f*v);let p=c;for(let v=1;v<=13;v++){const g=d(v/13);e.beam(s%3?6637622:5271352,p,g,.065+(14-v)*.044,.065+(13-v)*.044),p=g}if(s%4===0){const v=n(r)-3,g=3+t()*5;e.beam(13212770,we(r,v,-1),we(r,v,g),1.14,.82,8),e.beam(15848599,we(r,v,g),we(r,v,g+.42),1.09,1.06,8),e.beam(4493181,we(r,v,g+.42),we(r,v,g+2.1),1.04,.12,8)}for(let v=0;v<5;v++){const g=r+t()*.083,m=n(g)-t()*3,_=1+t()*2;e.beam(Xe(8961849,.61+t()*.52),we(g,m,-.95),we(g,m+1,_),1.89,.2),t()<.45&&e.beam(16770967,we(g,m+1,_-.3),we(g,m+1,_+.36),.43,.12)}}for(let s=0;s<3;s++){const r=18-s*3.5;e.rope(s===1?2588027:14988629,.65,64,o=>we(o*Co,r,-5.4-s*1.61))}e.beam(2445411,[0,-11,0],[0,-8,0],6,12,24),e.finish(i,"The suspended orchard")}function Px(i){const t=new Ie,e=new Ie;for(let a=0;a<8;a++){const c=a*vt/4,l=c+vt/4,u=we(c,6.7,1.6),h=we(l,6.7,1.6),f=we(c+.26,5,-3.6),d=we(l+.26,5,-3.6);t.face([9109503,14876670,5956607,2407167][a%4],u,h,[0,10,0]),t.face(a%2?2607359:7793919,u,h,f),t.face(a%2?1606382:1568255,f,d,h),t.face(a%2?1270488:3057919,f,d,[0,-12,0]),e.rope(15250519,.21,23,p=>we(c+p*.23,3+9.6*F(vt*p),11-p*24))}e.rope(16767115,.26,54,a=>we(a*Co,3,-13)),e.beam(15775072,[0,-13,0],[0,-16,0],1.56,.08,10);const n=e.finish(i,"Copper calyx"),s=t.finish(i,"Eight-sided rain seed","lamp"),r=Jr(128,128,a=>{const c=a.createRadialGradient(64,64,0,64,64,64);c.addColorStop(0,"#c8ffff"),c.addColorStop(.31,"#28f4ffc0"),c.addColorStop(1,"#237aff00"),a.fillStyle=c,a.fillRect(0,0,128,128)}),o=new ac(new Cu({map:r,transparent:!0,depthWrite:!1,blending:li}));return n.position.y=o.position.y=-21,i.add(o),a=>{s.position.y=-21+.58*F(a*1.4),s.rotation.y=a*.31,n.rotation.y=-a*.09,o.scale.setScalar(46+4*F(a*1.9))}}function Lx(i){const t={value:0},e=new ze;e.scale.set(.51,.36,.48),i.add(e),R_(e,t),Rx(i);const n=Px(i),s=ne(453),r=new sn(new Ri(1),new We,210),o=Array.from({length:r.count},(c,l)=>(r.setColorAt(l,new ut(l%3===0?8912895:16771730)),{a:s()*Co,r:7+s()**2*53,f:s(),speed:.041+s()*.057})),a=new le;return r.frustumCulled=!1,i.add(r),c=>{t.value=c,n(c);for(let l=0;l<o.length;l++){const u=o[l],h=(u.f+c*u.speed)%1,f=(.14+.21*tt(c*2+l)**2)*F(vt*h);a.position.set(...we(u.a+c*.083+h,u.r*(1+.52*h),20-99*h)),a.rotation.set(h*3,u.a,c*.6),a.scale.set(f,f*2.3,f),a.updateMatrix(),r.setMatrixAt(l,a.matrix)}r.instanceMatrix.needsUpdate=!0}}function V0(i){const t=new Ie,e=7289896,n=1533813,s=16495684,r=16773055,o=13058343;for(const a of[-1,1]){const c=(u,h)=>[2.68-2.9*u*u-(4.45-3.62*u**1.73)*h,.38+.58*F(vt*u)+u**5*1.33+.33*F(vt*h)*(1-u)-h*.16,11*a*u];for(let u=0;u<18;u++){const h=u/18,f=(u+1)/18;for(let d=0;d<6;d++){const p=d/6,v=(d+1)/6,g=u>15?n:u===15?s:u===13||u===14?o:d===0?n:d===5?s:r;t.face(Xe(g,u%2?1:.95),c(h,p),c(f,p),c(f,v),c(h,v))}t.beam(e,c(h,0),c(f,0),.062,.05),u%2===0&&t.rope(11696192,.034,6,d=>c(h,d))}const l=[-.7,-1.02,.58*a];t.beam(e,l,c(.62,0),.056),t.beam(e,l,c(.62,.79),.056),t.beam(e,[.85,1.77,0],c(.71,.36),.025),t.beam(e,c(.21,.39),[-7.63,.51,2.31*a],.18,.084,8),t.face(n,[-5.82,.48,2.31*a],[-7.95,.47,2.31*a],[-8.32,2.28,2.31*a],[-7.23,2.12,2.31*a]),t.face(s,[-7.23,2.12,2.31*a],[-8.32,2.28,2.31*a],[-8.45,2.54,2.31*a]),t.face(r,[-6.25,.51,0],[-6.95,.54,3.84*a],[-8.13,.53,3.53*a],[-7.89,.5,0]),t.beam(e,[-.15,-1.11,.38*a],[-2.71,-1.48,.39*a],.09)}return t.beam(n,[-3.1,-.41,0],[2,-.28,0],.29,1.03,12),t.beam(r,[2,-.28,0],[3.73,-.32,0],1.03,.41,12),t.beam(o,[3.73,-.32,0],[4.49,-.31,0],.42,.04,10),t.beam(e,[-1.56,.32,0],[.85,1.77,0],.07),t.beam(e,[2.5,.36,0],[.85,1.77,0],.07),t.face(o,[.85,1.77,0],[-2.08,1.44,0],[-1.48,1.91,0],[-2.47,2.25,0]),t.finish(i,"Wind swift")}function Dx(i){const t=new ze;i.add(t);const e=V0(t);return e.material.transparent=!0,e.material.forceSinglePass=!0,t.rotation.y=.183,(n,s)=>{if(e.material.opacity=Et(0,.32,n)*Et(45,31,n),t.visible=e.material.opacity>0,!t.visible)return;const r=Math.min(1,s/.94),o=Et(.1,5.3,n);e.position.set(-34*r+14.5*(1-Math.exp(-.26*n))/.26,134.15-.63*n+.5*F(1.65*n),210-4.1*n-15.4*n*o),e.rotation.set(.54-.43*o+.12*F(n*1.45),.34+1.14*o,-.052,"YZX")}}function Ix(i){const t=new ze,e=new ze;t.name="Orchard of first light",t.visible=!1,t.add(e),i.scene.add(t);let n,s;return(r,o)=>{if(t.visible=r,!r)return;n??=Lx(e),n(o);const a=i.camera,c=1-Math.exp(-o*.109),l=Et(7,14,o);o>7&&(s??=Dx(t)),s?.(o-7,a.aspect);const u=74+117*c+1.15*F(o*.56);e.position.y=u,e.rotation.y=.17+o*.025;const h=236+18*c+151*l,f=.45-.5*c,d=Math.max(202,162/a.aspect)*(1+.115*c+.48*l);a.position.set(h*F(f),u+20-42*c,h*tt(f)),a.lookAt(0,u+11,0),a.fov=De.radToDeg(2*Math.atan(.5*d/h)),a.updateProjectionMatrix(),a.projectionMatrix.elements[9]=-.235-.084*c-.046*l,a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.updateMatrixWorld()}}const Ya=[{title:"从天而降的少女",beats:[[`为抢飞行石，朵拉率领空中海盗袭击了飞艇。
被穆斯卡掳走的希达趁机逃跑，失足坠落。胸前的蓝石亮了起来。`,"接住希达"],[`矿镇少年巴鲁接住了希达。第二天，他拿出父亲拍的照片。
他要找到云中的城堡拉普达，证明父亲说的是真话。`,"躲开追兵"],[`军队和海盗紧追不舍。两人跌进矿井，飞行石又救了他们。
波姆爷爷让他们看石壁上发光的矿石，那正是飞行石的原石。`,"走出矿井"]]},{title:"要塞与风暴",beats:[[`军队将两人押进要塞。穆斯卡给希达看了从天而降的机器人。
希达是拉普达王位的继承人。为救巴鲁，她答应帮穆斯卡找城。`,"与朵拉联手"],[`巴鲁随朵拉赶来救人。希达念起祖母教的咒语，意外唤醒机器人。
机器人护着希达，飞行石的光指向了拉普达。`,"营救希达"],[`机器人被击毁。巴鲁和朵拉救出希达，飞行石却落入穆斯卡手中。
凭着希达记下的方向，两人乘朵拉的飞艇飞向风暴“龙之巢”。`,"穿过龙之巢"]]},{title:"云上的庭园",beats:[[`军舰追来。希达和巴鲁乘着由瞭望台变成的滑翔机为飞艇引路。
风暴扯断缆绳，两人穿过云墙，落在拉普达的草地上。`,"走近园丁"],[`城里早已没有人烟，只有园丁机器人还在照料花草和小动物。
它移开压在花丛上的滑翔机，带着两人来到一座墓碑前。`,"接过鲜花"],[`园丁递来一朵花，让他们献在墓前。远处突然传来爆炸声。
军队已经登岛，正在洗劫城堡。朵拉一行也被俘了。`,"赶去救人"]]},{title:"最后的咒语",beats:[[`巴鲁救下朵拉一行。穆斯卡把希达带进中枢，表明自己也是王族后裔。
他背叛军队，摧毁军舰，企图借拉普达的力量统治世界。`,"夺回飞行石"],[`希达抢回飞行石，隔着墙洞交给巴鲁，随后被逼进王座大厅。
巴鲁赶来，争取到三分钟。希达悄悄教他那句毁灭咒语。`,"一同念出咒语"],[`两人一同念出咒语。强光中，拉普达的下层崩塌，穆斯卡坠落。
大树的根须护住了希达和巴鲁，也挂住了他们的滑翔机。`,"乘滑翔机离开"],[`希达和巴鲁飞出树根，与朵拉一行重逢后挥手道别。
巨大的飞行石托着大树和庭园，向更高的天空升去。`,"返回标题"]]}];function Ux(i,t,e,n,s,r,o){const a=wx(i),c=Tx(i,t),l=Cx(i),u=Ix(i),h=i.camera,f=st("story"),d=matchMedia("(prefers-reduced-motion: reduce)");let p=0,v=0,g=0;const m=Ya.map(({title:S},A)=>{const C=st("chapter"+A);return C.title=S,C.setAttribute("aria-label","第"+"一二三四"[A]+"章 "+S),C});function _(S,A=0){p=S,v=A,g=0;const{title:C,beats:E}=Ya[S];f.dataset.chapter=String(S),f.dataset.beat=String(A);for(const[M,R]of m.entries())S===M?R.setAttribute("aria-current","step"):R.removeAttribute("aria-current");st("chapterName").textContent="第"+"一二三四"[S]+"章",st("storyTitle").textContent=C,st("storyText").textContent=E[A][0],st("storyAction").textContent=E[A][1];const w=S===3&&A===2;S===0&&A===0&&c.remember(),d.matches||((A===0||w||S===2&&A===1||S===0&&A===2)&&f.animate([{backgroundColor:"#fffae6"},{backgroundColor:"transparent"}],w?1450:490),st("passage").animate([{opacity:.25,translate:"0 6px"},{opacity:1,translate:"0 0"}],390)),r.chime(S,w),s([[0,0,3],[2,2,2],[1,1,1],[2,2,0,0]][S][A],!0),A||n.reset(),S===2&&A===2&&n.offer(),S===3&&A===1&&o(),e.visible=S>=2&&!(S===3&&A>=2)}function y(){if(v+1<Ya[p].beats.length)_(p,v+1);else if(p+1<Ya.length)_(p+1);else return!1;return!0}function x(S,A){g+=A;const C=d.matches?1:Et(0,2.8,g),E=p===0&&v===2,w=v===0?0:v===1?.55*C:.55+.45*C;a(E?-1:p,S,w);const T=d.matches?7:g;if(l(E,S,T),c.frame(p===0?v:-1,S,T),u(p===3&&v>=2,v===2?7*(1-Math.exp(-T*.4)):7+T),!e.visible)return;const M=(L,I,O,V,k,Y,B,G)=>{h.position.set(L,I,O),h.lookAt(V,k,Y),h.fov=B,h.updateProjectionMatrix(),h.projectionMatrix.elements[9]=-G,h.projectionMatrixInverse.copy(h.projectionMatrix).invert()},R=h.aspect;if(p===2)if(v===0){const L=.32+.04*F(S*.24);M(858*F(L),134,858*tt(L),0,-12,0,Math.max(47,De.radToDeg(2*Math.atan(.32/R))),.27)}else{const L=-1.27+.1*F(S*.23)+.06*C,I=(v===1?10.9-1.18*C:9.72-2.35*C)*Math.max(1,.59/R);M(9+F(L)*I,6.2+.1*F(S*.49),23+tt(L)*I,9,v===1?6.88:6.88+.65*C,23,55,.23)}else{const L=.22*F(S*.18),I=v===0?15-C*3:12-C*3;M(F(L)*I,6+.3*F(S*.46),-30+tt(L)*I,0,8.8,-30,Math.min(104,Math.max(58,39/R)),.25)}i.player.copy(h.position),i.player.y-=1.6}function b(){a(-1,0,0),l(!1,0,0),c.frame(-1,0,0),u(!1,0),e.visible=!0,n.reset()}return{frame:x,go:_,close:b,next:y,dispose:c.dispose}}const{PI:$o,sin:Tn,cos:Mo}=Math,Ve=$o/2,xn=13732406,yi=16763225,_s=16772256,xs=1320245,Cr=7944232,G0=2131588,Yo=16774105,Fr=15028792,W0=3564918;function jo(i,t,e,n){const s=new di(n.map(r=>new U(...r)));i.shape(new ji(s,n.length*3,e,8),t,0,0,0)}function Nx(i,t){for(const c of[-.225,.18])t.rod(xn,c,.932,0,.052,.4,.03),t.rod(yi,c,.803,0,.097,.116,.052);t.seal(i),i.rotation.y=-.43;const e=ee(i,0,1.13);e.rotation.z=.105,jo(t,yi,.046,[[-.83,.36,0],[-.46,.36,0],[.22,.36,0],[.33,.31,0],[.37,.2,0],[.34,.08,0],[.24,0,0],[-.43,0,0],[-.55,.023,0],[-.611,.12,0],[-.566,.222,0],[-.448,.252,0],[.17,.252,.075],[.44,.252,.075]]),t.rod(xn,-.789,.36,0,.075,.13,.037,0,0,-Ve),t.rod(_s,-.86,.36,0,.083,.032,.083,0,0,-Ve);const n=(c,l)=>{t.shape(new Zr(l.map(([u,h])=>new _t(u,h)),24),c,0,.252,.075,0,0,-Ve)};n(yi,[[.05,.15],[.073,.36],[.113,.527],[.18,.666],[.292,.787],[.362,.83]]),n(xn,[[.36,.83],[.277,.784],[.16,.67],[.086,.54],[.057,.39]]),t.rod(xs,.565,.252,.075,.09,.02,.104,0,0,-Ve),t.ring(_s,.83,.252,.075,.358,.025,0,Ve),t.ring(xn,.442,.252,.075,.096,.024,0,Ve);for(const c of[-.275,-.106,.063])t.rod(xn,c,.22,.031,.065,.617),t.rod(_s,c,.366,.031,.073,.146),t.rod(xs,c,.546,.031,.026,.07),t.rod(yi,c,.589,.031,.073,.042),t.rod(Yo,c,.61,.031,.056,.016);t.seal(e);const s=ee(i,-.173,1.715,.035);s.rotation.y=1.1;for(const c of[-1,1])t.rod(Fr,.063*c,.081,.028,.015,.135),t.oval(Fr,.063*c,.015,.069,.038,.018,.075);for(let c=-2;c<=2;c++)t.oval(14806264,.043*c,.235,-.335,.056,.034,.187,.186,-c*.117);t.oval(Yo,0,.224,-.019,.178,.178,.303,-.25),t.oval(16777215,0,.304,.129,.154,.19,.149),t.seal(s);const r=ee(s,0,.385,.128);t.oval(16777215,0,.067,.043,.128,.14,.136),t.rod(16225841,0,.048,.202,.051,.136,.007,Ve);for(const c of[-1,1])t.oval(xs,c*.106,.083,.118,.027,.028,.024),t.oval(16777215,c*.124,.093,.129,.008,.008,.009,0,0,0,6);t.seal(r);const o=[-1,1].map(c=>{const l=ee(s,.125*c,.265,.104);t.oval(16054783,.168*c,.005,-.123,.213,.068,.15);for(let u=0;u<6;u++){const h=.427-.026*u;t.oval(u%2?13885421:16776690,h*c,-.009,-.044-u*.052,.209-.011*u,.031,.058,0,c*u*.103,0,8)}return t.seal(l),l});let a=0;return(c,l,u,h)=>{a=De.damp(a,h/3,8,l),s.position.y=1.715+u*(.605-.049*Tn(c*13)),r.rotation.x=.11*Tn(c*3.6)-.34*a-.23*u,r.rotation.y=.42*Tn(c*1.82)-a*.58;const f=Math.max(u,.69*a);for(const[d,p]of o.entries()){const v=d*2-1;p.rotation.set(0,v*1.015*(1-f),v*(-.09+f*(.443+.614*Tn(c*13))),"ZXY")}}}function Fx(i,t){i.rotation.y=-.28;for(let l=0;l<3;l++){const u=l*2*$o/3,h=.42*Tn(u),f=.42*Mo(u);jo(t,Cr,.058,[[h,.753,f],[h*.53,1.006,f*.53],[h*.1,1.257,f*.1]]),t.rod(yi,h,.787,f,.068,.108)}t.rod(xn,0,1.26,0,.2,.112),t.bar(Cr,0,1.335,.047,1.09,.096,1.04);for(const l of[-1,1])t.rod(yi,.398*l,1.416,.096,.034,.953,.034,Ve);t.bar(Cr,0,1.822,-.245,1.097,.966,.39),t.bar(xs,0,1.822,-.45,.941,.799,.042),t.bar(xn,0,1.822,-.049,1.116,.985,.035),t.bar(xs,0,1.822,-.017,1.031,.878,.041),jo(t,Cr,.038,[[-.231,2.29,-.224],[-.2,2.431,-.224],[.2,2.431,-.224],[.231,2.29,-.224]]);for(const l of[-1,1])t.rod(yi,.215*l,2.313,-.224,.069,.058),t.rod(yi,.565*l,1.491,-.28,.115,.093,.115,0,0,Ve),t.rod(xs,.613*l,1.491,-.28,.069,.021,.069,0,0,Ve);t.rod(xn,.416,2.336,-.16,.069,.082),t.rod(Fr,.416,2.389,-.16,.06,.058),t.rod(xn,-.43,2.43,-.18,.036,.25),t.rod(W0,-.43,2.545,-.14,.115,.21,.245,Ve),t.rod(Yo,-.43,2.545,-.029,.232,.026,.246,Ve),t.ring(yi,-.43,2.545,-.014,.242,.015),t.oval(_s,-.43,2.545,.014,.085,.085,.081),t.seal(i);const e=ee(i,0,1.822),n=ee(i,0,1.822);for(let l=0;l<6;l++){const u=.916-l*.036;t.bar(2694699,0,0,.078+.167*l,u-.035,u-.112,.177),t.bar(5781306,0,0,.077+.167*l,u,u-.078,.064)}t.seal(e),t.bar(Cr,0,0,0,.842,.811,.112),t.bar(xn,0,0,.065,.759,.732,.037);for(const l of[-.323,.323])for(const u of[-.308,.308])t.rod(_s,l,u,.087,.024,.012,.024,Ve);t.rod(xs,0,0,.175,.319,.203,.25,Ve),t.ring(yi,0,0,.137,.29,.026),t.ring(xn,0,0,.266,.249,.036),t.ring(_s,0,0,.293,.232,.01),t.oval(1059908,0,0,.277,.214,.214,.069),t.oval(G0,-.036,.038,.296,.145,.147,.052),t.oval(13236991,-.087,.104,.337,.05,.034,.012,0,0,.62),t.seal(n);const s=new ti(new We({vertexColors:!0})),r=ee(i,-.43,2.545,.104);for(let l=0;l<4;l++){const u=l%2?.247:.417;s.shape(new Ri(1).scale(.057,u,.055),l%2?_s:16777215,0,0,0,0,0,l*$o/4)}s.seal(r).castShadow=!1;let o=0,a=0,c=!1;return(l,u,h,f)=>{o=De.damp(o,f/3,7,u),e.scale.z=n.position.z=.257+.194*o+.054*h,h>.12&&!c&&(a=1,c=!0),h<.05&&(c=!1),r.visible=a>.02,r.scale.setScalar(a),r.rotation.z=.21*Tn(l*4),a*=Math.exp(-u*5.5)}}function zx(i,t){t.rod(xs,0,.82,0,.405,.189,.462),t.ring(xn,0,.908,0,.452,.029,Ve);for(let c=0;c<4;c++){const l=(c+.5)*Ve;t.rod(W0,.402*Tn(l),1.113,.402*Mo(l),.052,.423)}t.turned(G0,0,1.206,0,[[0,0],[.367,0],[.488,.099],[.542,.265],[.546,.626],[.567,.688],[.494,.688],[.45,.385]]);for(const c of[1.464,1.781])t.ring(Yo,0,c,0,.547,.014,Ve);t.ring(xn,0,1.886,0,.56,.035,Ve);for(const c of[-1,1])jo(t,xn,.037,[[c*.505,1.57,0],[c*.676,1.604,0],[c*.773,1.762,0],[c*.5,1.758,0]]),t.rod(Fr,c*.682,1.767,0,.057,.221,.057,0,0,Ve);t.rod(15168292,0,1.787,0,.495,.043);for(let c=0;c<9;c++){const l=.313*Tn(2.4*c),u=.321*Mo(2.4*c);t.bar([16765833,Fr,9223478][c%3],l,1.824,u,.125,.096,.131,.28,c,.125)}t.oval(6594604,0,1.828,0,.127,.037,.064,0,-.67),t.seal(i);const e=ee(i,0,1.924,-.553);t.turned(Fr,0,0,.553,[[0,-.018],[.59,-.018],[.574,.039],[.49,.121],[.299,.184],[.121,.203],[0,.203]]),t.ring(Yo,0,.102,.553,.508,.014,Ve),t.rod(xn,0,.238,.553,.07,.128),t.oval(Cr,0,.295,.553,.135,.075,.135),t.seal(e);const n=ee(i,0,.899),s=new ti(new We({vertexColors:!0}));for(let c=0;c<10;c++){const l=.306*Tn(c*$o/5),u=.306*Mo(c*$o/5);s.oval(16738335,l,.115,u,.113,.129,.113,0,0,Tn(c)*.25,7),s.oval(_s,l*1.21,.088,u*1.21,.071,.105,.071,0,0,Mo(c)*.4,7)}s.seal(n).castShadow=!1;const r=new ti(new We({vertexColors:!0,transparent:!0,opacity:.48,depthWrite:!1})),o=[-1,1].map(c=>{const l=ee(i,.215*c,2.066,.137);return jo(r,16776166,.021,[[0,0,0],[.041,.151,0],[-.054,.312,.044],[.042,.524,.003],[-.01,.714,.062]]),r.seal(l).castShadow=!1,l});let a=0;return(c,l,u,h)=>{a=De.damp(a,Math.max(u,h/3),6,l),e.rotation.x=-.016-.035*a*(1+Tn(19*c))-.995*u,n.scale.y=.339+.719*a+.098*Tn(c*15),n.rotation.y=c*.75;for(const[f,d]of o.entries())d.position.y=2.063-.26*u,d.rotation.y=c*(f?2:-2),d.rotation.z=.11*Tn(3*c+f),d.scale.y=.21+.864*a+.117*Tn(c*4+f*3)}}const Kn=15247182,ds=16767876,Ro=12081717,Po=16773057,zr=1520711,Lr=1669237,Or=14699570,{sin:On,cos:ps,PI:Jn}=Math,mc=2*Jn;function _o(i,t,e,n,s,r,o){const a=[2590897,2118539,5495245,1746366,7730667,4297164];for(let c=0;c<6;c++){const l=v=>[n*On(v),s*.7,n*ps(v)],u=l(c*mc/6),h=l((c+1)*mc/6),f=[u[0]*.69,0,u[2]*.69],d=[h[0]*.69,0,h[2]*.69],p=(v,g)=>{const m=new re;m.setAttribute("position",new Rt(v,3)),m.computeVertexNormals(),i.shape(m,g,t,1.025,e,o,0,r)};p([...f,...d,...h,...f,...h,...u],a[c]),p([...u,...h,0,s,0],c%2?9500159:14155765)}}function Ox(i,t){t.turned(Ro,0,.733,0,[[.42,0],[.52,.065],[.73,.1],[.73,.155],[0,.155]],.86),t.ring(Kn,0,.801,0,.523,.018,Jn/2),t.shape(new Ki(1).scale(.84,.171,.649),4346470,0,.977,0);for(let f=0;f<13;f++){const d=f*mc/13;t.shape(new Iu(1).scale(.155,.121,.136),[5333109,3358808,7762556][f%3],.69*On(d),.958,.507*ps(d),.17*f,d)}const e=-.323,n=-.09;t.turned(zr,e,1.019,n,[[.282,0],[.345,.08],[.34,.18],[.244,.27],[.227,.317],[0,.317]]),t.rod(Kn,e,1.218,n,.327,.051,.294),t.rod(Ro,e,1.336,n,.268,.059,.3),t.rod(ds,e,1.386,n,.139,.064,.099),t.rod(zr,e,1.433,n,.046,.06),t.turned(Lr,e,2.028,n,[[.376,0],[.366,.051],[.192,.167],[.15,.26],[0,.26]]),t.ring(ds,e,2.041,n,.374,.023,Jn/2),t.rod(zr,e,2.297,n,.152,.108,.103),t.rod(Kn,e,2.367,n,.17,.043,.152);const s=new di([-1,-.97,-.68,0,.68,.97,1].map((f,d)=>new U(e+f*.357,[2.07,2.404,2.602,2.664,2.602,2.404,2.07][d],n)));t.shape(new ji(s,22,.026,6,!1),Kn,0,0,0);for(const f of[-1,1]){t.oval(Ro,e+f*.355,2.069,n,.061,.061,.061);for(const d of[-1,1])t.rod(Kn,e+f*.206,1.7,n+d*.173,.018,.705)}for(const f of[1.44,1.938])t.ring(Kn,e,f,n,.272,.016,Jn/2);t.seal(i);const r=new ti(new We({vertexColors:!0}));r.turned(16749095,0,0,0,[[0,0],[.144,.09],[.131,.213],[.054,.335],[0,.524]]),r.oval(16772235,0,.157,.052,.127,.156,.109),r.oval(16776158,0,.151,.107,.078,.129,.074);const o=r.seal(i);o.position.set(e,1.433,n),o.castShadow=!1;const a=new Ue({vertexColors:!0,side:Me}),c=new ti(a);_o(c,.338,-.14,.211,1.118,-.087,-.128),_o(c,.485,.07,.161,.782,-.535,-.128),_o(c,.212,.107,.135,.66,.18,.23),_o(c,.34,.297,.116,.435,-.243,.53),_o(c,-.128,.397,.091,.347,.281,.43),c.seal(i);const l=new sn(new Ri(1),new We,22);l.instanceMatrix.setUsage(Fo),l.boundingSphere=new ei(new U(0,2.1,0),1.61);for(let f=0;f<l.count;f++)l.setColorAt(f,new ut([7864319,10813409,15723775][f%3]));i.add(l);const u=new le;let h=0;return(f,d,p,v)=>{const g=v>=2?1:v===1?.56:0;h=De.damp(h,Math.max(g,p),8,d);const m=Math.max(.003,1-h*2.1);if(o.visible=m>.008,o.scale.set(m,m*(.967+.05*On(15*f)+.03*On(22*f)),m),o.rotation.z=.064*On(7*f),a.emissive.setHex(2542847).multiplyScalar(h*(.69+.11*On(4*f)+.32*p)),l.visible=h>.015,!!l.visible){for(let _=0;_<l.count;_++){const y=(.377*_+f*(.236+.021*(_%5)))%1,x=_*2.4+f*1.43+y*2,b=.134+(.2+.51*h)*y,S=(.021+.01*(_%3))*h*On(Jn*y);u.position.set(.39*(1-y)+On(x)*b,1.58+y*(.82+.79*h),ps(x)*b),u.scale.set(S,S*(1.6+.8*p),S),u.rotation.y=x,u.updateMatrix(),l.setMatrixAt(_,u.matrix)}l.instanceMatrix.needsUpdate=!0}}}function Bx(i,t){for(const e of[-.076,.148]){t.oval(Po,0,e,.083,.761,.036,.171);for(const n of[-1,1])t.oval(Or,n*.678,e,.083,.133,.035,.103),t.bar(Kn,n*.568,e,.083,.029,.06,.218)}for(const e of[-1,1]){for(const n of[.026,.15])t.rod(zr,.49*e,.036,n,.013,.226);t.rod(Ro,.11*e,.098,.09,.014,.157,.014,0,0,-e*.47)}return t.oval(Lr,0,0,-.043,.116,.105,.491),t.oval(Or,0,-.002,.365,.112,.107,.119),t.rod(ds,0,0,.313,.116,.047,.116,Jn/2),t.oval(zr,0,.092,-.069,.074,.053,.11),t.oval(Po,0,.015,-.426,.281,.023,.101),t.oval(Or,0,.079,-.438,.023,.122,.084,-.26),t.seal(i)}function kx(i,t){t.turned(Lr,0,.733,0,[[.382,0],[.347,.117],[.177,.212],[.175,.481],[0,.511]]),t.rod(Kn,0,.919,0,.247,.073,.203),t.rod(Ro,0,1.741,0,.055,1.26,.044);for(const c of[1.53,1.845,2.106])t.rod(ds,0,c,0,.089,.051);t.turned(Lr,0,2.163,0,[[.064,0],[.129,.142],[.111,.21],[0,.21]]),t.seal(i);const e=ee(i,0,1.259,0);e.rotation.x=.471,t.rod(Kn,0,0,0,.719,.115,.796),t.rod(zr,0,.067,0,.746,.035),t.ring(ds,0,.088,0,.771,.031,Jn/2),t.ring(Lr,0,.089,0,.522,.018,Jn/2);for(let c=0;c<32;c++){const l=mc*c/32,u=c%4===0;t.bar(u?ds:Po,.637*On(l),.095,.637*ps(l),u?.047:.016,.018,u?.165:.079,0,l),u&&t.rod(c===16?Or:Kn,.456*On(l),.104,.456*ps(l),.028,.027)}t.seal(e);const n=ee(e,0,.156,0);for(const c of[-1,1])t.shape(new uc(.078,.59,4).scale(1,1,.38),c>0?Or:Po,c*.363,0,0,0,0,-c*Jn/2);t.rod(Kn,0,0,0,.139,.115,.098),t.seal(n);const s=ee(i,0,1.979,0);t.rod(Kn,0,0,0,.088,.167),t.rod(ds,-.053,0,0,.024,1.661,.024,0,0,Jn/2),t.shape(new uc(.139,.338,4).scale(1,1,.4),Or,.811,0,0,0,0,-Jn/2),t.ring(ds,.531,0,0,.088,.018);for(const c of[-1,1])t.bar(Lr,-.707,.076*c,0,.416,.122,.044,0,0,-.337*c),t.bar(Po,-.753,.092*c,0,.054,.121,.052,0,0,-.337*c);t.seal(s);const r=Bx(i,t);let o=0,a=0;return(c,l,u,h)=>{o=De.damp(o,.48+h*1.32+.29*On(c*1.23)+.11*ps(c*2.76),5,l),a+=l*u*3.65,u<.045&&(a=De.damp(Math.atan2(On(a),ps(a)),0,5,l)),n.rotation.y=o+a,s.rotation.y=o+a,r.position.y=2.464+u*(.394+.051*On(c*4.37)),r.rotation.set(-.095*u,o+a+Jn/2,.24*u*ps(c*3.04),"YXZ")}}const Le=15707984,ci=16772546,$u=1519162,Ai=2327943,Mi=14832177,Rr=7881782,Yu=6871218,gc=4234700,Lo=2*vt;function ja(i,t,e,n,s){const r=new re;r.setAttribute("position",new Rt([...e,...n,...s],3)),r.computeVertexNormals(),i.shape(r,t,0,0,0)}function Hx(i,t){i.rotation.y=-.38,t.rod(Ai,0,1.27,0,.068,1.19,.045),t.rod(Le,0,1.78,.09,.089,.29,.089,vt/2),t.seal(i);const e=ee(i,0,1.78,.2);for(const[n,s]of[Mi,Le,Ai,gc].entries()){const r=n*vt/2,o=(h,f,d)=>[tt(r)*h-F(r)*f,F(r)*h+tt(r)*f,d],a=o(0,0,0),c=o(-.35,.6,.055),l=o(.32,.59,.1),u=o(.03,.36,-.092);ja(t,s,a,c,u),ja(t,s,c,l,u),ja(t,ci,l,a,u),ja(t,ci,c,o(-.32,.545,.046),l)}return t.rod(Le,0,0,.07,.124,.116,.089,vt/2),t.oval(Mi,0,0,.119,.079,.079,.047),t.seal(e),(n,s,r)=>{e.rotation.z-=s*(.83+.38*F(n*1.9)+13*r)}}function Vx(i,t){t.turned(Ai,0,.7,0,[[.28,0],[.48,.17],[.54,.21],[.5,.24],[.42,.1],[0,.09]]),t.ring(Le,0,.94,0,.5,.027,vt/2),t.rod(gc,0,.905,0,.474,.018),t.seal(i);const e=ee(i,0,.916);for(let r=0;r<10;r++){const o=Lo*r/10;t.oval(r%2?gc:Yu,.315*F(o),.077,.315*tt(o),.031,.092,.031,.46,o),t.oval(11402239,.392*F(o),.21+.053*F(r*7),.392*tt(o),.022,.033,.022)}t.seal(e);const n=ee(i),s=ee(n,.39,.01);t.oval(ci,0,0,0,.48,.245,.197),t.oval(Mi,-.209,.105,0,.195,.121,.159),t.oval(Mi,.14,.12,0,.163,.14,.133),t.oval(Mi,-.45,-.038,0,.047,.043,.077);for(const r of[-1,1])t.oval(Mi,.21,.003,r*.13,.102,.088,.055),t.oval(Le,-.302,.04,.146*r,.063,.063,.027),t.oval($u,-.312,.04,.164*r,.04,.045,.024),t.oval(ci,-.329,.057,.185*r,.012,.012,.009),t.oval(Le,-.023,-.088,.212*r,.161,.04,.089,r*.39,r*-.5,.22);t.seal(n);for(const r of[-1,1])t.oval(Mi,.152,r*.073,0,.212,.08,.034,0,0,r*.55),t.oval(Le,.112,r*.091,.007,.152,.043,.037,0,0,r*.55);return t.seal(s),(r,o,a)=>{n.position.y=1.43+.068*F(2*r)+a*(.53+.28*F(r*4)),n.rotation.y+=o*(.39+2.76*a),n.rotation.z=.08*F(r*3)-.41*a*tt(r*4),s.rotation.y=.57*F(r*7.2)*(1+a*.55),e.scale.y=.37+.17*F(r*2)+a*(.86+.22*F(r*4)),e.rotation.y=r*.75}}function Gx(i,t){const e=ee(i);t.rod(Rr,0,0,0,.137,.189,.181),t.rod(Le,0,.095,0,.193,.036);for(let r=0;r<3;r++)t.rod(12875068,0,.04-r*.055,0,.175-.013*r,.017);for(let r=0;r<4;r++){const o=vt/4+r*vt/2;t.rod($u,.16*F(o),.258,.16*tt(o),.011,.343)}t.rod(Ai,0,.428,0,.194,.08,.216),t.rod(Le,0,.48,0,.225,.049,.24);for(let r=0;r<12;r++){const o=new Ss(1,4,14,r*Lo/12,Lo/12),a=o.attributes.position;for(let c=0;c<a.count;c++){const l=a.getY(c),u=.47-.12*Math.max(-l,0);a.setXYZ(c,a.getX(c)*u,l*.57,a.getZ(c)*u)}o.computeVertexNormals(),t.shape(o,r%2?ci:Mi,0,.982,0)}t.ring(Le,0,.982,0,.47,.022,vt/2);for(let r=0;r<12;r++){const o=(r+.5)*Lo/12;t.oval(r%2?Ai:Le,.434*F(o),.861,.434*tt(o),.05,.078,.023,0,o)}t.oval(Ai,0,1.532,0,.147,.061,.147),t.seal(e);const n=new ti(new We({vertexColors:!0}));n.oval(16762183,0,0,0,.044,.11,.044),n.oval(16773315,0,-.038,0,.052,.058,.052);const s=n.seal(e);return s.position.y=.226,(r,o,a)=>{s.scale.y=.41+.64*a+.13*F(r*16),e.position.y=1.04+.069*F(r*1.63)+1.08*a,e.rotation.z=.085*F(r*1.87)+.11*a*F(4*r),e.rotation.y=.3*r}}function Wx(i,t){t.rod(Le,0,.856,0,.15,.38,.063),t.oval(Ai,0,1.028,0,.129,.112,.129),t.ring(Le,0,1.71,0,.685,.024),t.oval(Le,0,1.71,0,.178,.178,.178);for(let n=0;n<12;n++){const s=Lo*n/12;t.bar(ci,.65*F(s),1.71+.65*tt(s),0,.022,.064,.033,0,0,-s)}t.seal(i);const e=[Yu,Mi,gc].map((n,s)=>{const r=ee(i,0,1.71);r.rotation.set(.62+.25*s,.6*s,s-.87);const o=.265+.13*s;return t.ring(s===1?Ai:ci,0,0,0,o,.014),t.oval(n,0,o,0,.055,.055,.055),s===2&&t.ring(Le,0,o,0,.076,.009,.95),t.seal(r)});return(n,s,r)=>{for(const[o,a]of e.entries())a.rotation.z+=s*(1.42-.41*o)*(1+6*r)}}function Xx(i,t){t.rod(Le,0,.778,0,.145,.108,.117),t.rod(Rr,0,.875,0,.102,1.01,.112,0,0,vt/2);for(const r of[-1,1])t.rod(Le,.433*r,.875,0,.113,.039,.113,0,0,vt/2),t.oval(Yu,.455*r,.961,0,.114,.031,.054,0,0,.61*r);t.seal(i);const e=ee(i),n=ee(e,0,.702,0);t.oval(Rr,0,.37,0,.337,.407,.31),t.oval(ci,0,.348,.121,.279,.307,.207),t.oval(Mi,0,.541,0,.343,.086,.335),t.oval(Le,0,.515,.337,.056,.056,.019);for(const r of[-1,1]){for(let o=-1;o<=1;o++)t.oval(Le,r*.136+o*.045,.036,.065,.033,.048,.104,.18);for(let o=0;o<2;o++)t.oval(Rr,r*(.062+o*.08),.32+o*.092,.322-o*.027,.028,.041,.013,0,0,r*.38)}t.seal(e),t.oval(Rr,0,0,0,.406,.328,.325);for(const r of[-1,1]){const o=r*.162;t.rod(Rr,r*.286,.233,0,.116,.317,.012,0,0,-r*.44),t.oval(ci,o,.014,.201,.187,.185,.119),t.oval(Le,o,.02,.294,.102,.112,.057),t.oval($u,o,.025,.325,.071,.084,.048),t.oval(ci,o-.021,.065,.361,.023,.025,.018)}t.rod(Le,0,-.077,.311,.004,.142,.064,-.36),t.seal(n);const s=[-1,1].map(r=>{const o=ee(e,.293*r,.529,0);for(let a=-1;a<=1;a++)t.oval(Ai,r*.015,-.16,a*.104,.102,.235-a*.028,.111,.17);return t.seal(o),o});return(r,o,a)=>{e.position.y=.975+a*(.38+.18*F(6*r)),n.rotation.y=.33*F(r*.85)+a*.9*F(r*4),n.rotation.z=.157*tt(r*1.54),s.forEach((c,l)=>c.rotation.z=(l*2-1)*(.12+a*(1.34+.84*F(r*12))))}}const qx=[{id:"pinwheel",title:"四季风车",hint:"从起点往石门走，留意右手边的花丛。",x:10,z:163,action:"拨动风车",message:"四片彩纸转过一圈，春夏秋冬都来过了。",radius:.78,height:2.53,make:Hx},{id:"carp",title:"听雨锦鲤",hint:"站在石桥中央，往湖的西岸看。",x:-69,z:82,action:"轻敲水钵",message:"锦鲤跃出水钵，在空中游了一圈。",radius:.86,height:2.68,make:Vx},{id:"balloon",title:"袖珍热气球",hint:"越过西边的塔群，在高架水道内侧找红白条纹。",x:-166,z:32,action:"放飞热气球",message:"小气球升起来了，吊篮里只坐着一阵风。",radius:.83,height:3.84,make:Gx},{id:"orrery",title:"掌上星轨",hint:"沿东边的溪流，找南岸两座塔之间的高地。",x:119,z:-27,action:"转动星盘",message:"三颗小星球追着彼此，转过了好几个年头。",radius:.74,height:2.49,make:Wx},{id:"owl",title:"守夜猫头鹰",hint:"绕到生命之树背后，再往正北走一段。",x:0,z:-170,action:"轻唤猫头鹰",message:"猫头鹰歪了歪头，拍着翅膀向你问好。",radius:.81,height:2.8,make:Xx},...C0.map(i=>({...i,puzzle:i.id,radius:1.13,height:3.34,make:{bugle:Nx,mine:Ox,camera:Fx,stew:zx,wind:kx}[i.id]}))];function $x(i){const t=new sn(new Ri,new We,18),e=new le;return t.boundingSphere=new ei(new U(0,2,0),3),i.add(t),(n,s,r)=>{t.count=s>.02?18:5,t.material.color.set(r?10813420:16770165);for(let o=0;o<t.count;o++){const a=o*2.4+n,c=.67+s*.63,l=(n*.43+o*.382)%1,u=.047*F(vt*l)*(o<5?1:s);e.position.set(c*tt(a),.91+l*(1.98+s),c*F(a)),e.scale.set(u,2.2*u,u),e.rotation.y=a,e.updateMatrix(),t.setMatrixAt(o,e.matrix)}t.instanceMatrix.needsUpdate=!0}}function Yx(i,t){const e=[];let n;return{list:qx.map(({id:r,title:o,hint:a,x:c,z:l,action:u,message:h,radius:f,height:d,make:p,puzzle:v})=>{const g="sky.secret."+r,m={id:r,title:o,hint:a,x:c,z:l,message:h,puzzle:v,found:!1};try{m.found=localStorage.getItem(g)==="1"}catch{}const _=i.height(c,l),y=ee(i.scene,c,_,l);y.name=o;const x=new Ue({vertexColors:!0,side:Me}),b=new ti(x);b.turned(ci,0,0,0,[[.51,-.38],[.5,.25],[.39,.33],[.33,.6],[.45,.64],[.43,.735],[0,.735]]),b.rod(Ai,0,.453,0,.395,.217,.361),b.rod(Le,0,.661,0,.462,.052);for(let T=0;T<8;T++){const M=vt*T/4;b.oval(Le,.371*F(M),.45,.371*tt(M),.043,.078,.043)}b.seal(y);const S=p(y,b),A=$x(y);i.circle(c,l,.52,_-.38,_+.75),i.circle(c,l,f,_+.75,_+d);let C=1/0,E=0;e.push(()=>{C=1/0,E=0,m.found=!1;try{localStorage.removeItem(g)}catch{}});function w(){const T=!m.found;if(T){m.found=!0;try{localStorage.setItem(g,"1")}catch{}}C=0,t(r,T)}return i.interact(c,_+1.5,l,5,u,()=>{if(v){if(!n){C=1/0,E=0;const T=new A_(v,o,c,_,l,()=>{n===T&&w()});n=T}return""}return w(),h}),i.tick((T,M)=>{C+=M,y.visible=i.camera.position.distanceToSquared(y.position)<15625,y.visible&&(E=De.damp(E,Et(3.3,1.45,C),6,M),x.emissive.setHex(4666659).multiplyScalar(.22+.51*i.night+.84*E),S(T,M,E,n?.id===r?n.pose:0),A(T,E,m.found))}),m}),get active(){return n},close(){n=void 0},reset(){n=void 0;for(const r of e)r()}}}function jx(i,t){const e=ne(997),n=new sn(new Ri(1),new We({depthWrite:!1}),74);n.frustumCulled=!1,n.visible=!1,n.name="Wayfinding lights",i.scene.add(n);const s=new le,r=Array.from({length:n.count},(l,u)=>(n.setColorAt(u,new ut(u%3===1?16772485:u%3===2?16760137:16776153)),{phase:e()*6.28,radius:.4+e()*2.3,velocity:.6+e()*2.4}));let o=8;const a=new U,c=(l,u,h,f)=>{s.position.set(l,u,h),s.scale.set(f,f*1.7,f),s.updateMatrix(),n.setMatrixAt(n.count++,s.matrix)};return i.tick((l,u)=>{o+=u;const h=i.player,f=t.target;if(s.rotation.y=l*2,n.count=0,f&&!t.ready(i)){const d=au(h,f),p=d.x-h.x,v=d.z-h.z,g=Math.hypot(p,v),m=i.height(d.x,d.z);for(let _=0;_<13;_++){const y=1.7+l*1.3%1.17+_*1.17;if(y>=g-1.3)break;const x=y/g,b=h.x+p*x,S=h.z+v*x,A=i.height(b,S),C=Math.max(A,h.y*(1-x)+m*x);c(b,C+.26+.075*Math.sin(2*l+_*.9),S,.065*rn((y-1.7)*1.5))}}if(o<1.9){const d=o/1.9;for(let p=13;p<r.length;p++){const{phase:v,radius:g,velocity:m}=r[p],_=v+1.6*d,y=g*Math.sqrt(d);c(a.x+y*Math.sin(_),a.y+d*m-.68*d*d,a.z+y*Math.cos(_),.053*Math.sin(Math.PI*Math.sqrt(d)))}}n.visible=n.count>0,n.instanceMatrix.needsUpdate=n.visible}),(l,u)=>{a.set(l,i.height(l,u)+1.28,u),o=0}}const sc=vt*2,Vi=16170337,hu=9788464,ta=1529954,fu=16772548,Qr=()=>new ti(new Ue({vertexColors:!0}),.11);function wr(i,t,e){const n=I0();n.name="Contact patch",n.position.y=.017,n.scale.set(t,1,e),n.material.opacity=.52,i.add(n)}function Zx(i,t){const e=new Qt(new hn(1,1),new Te({transparent:!0,depthWrite:!1,blending:li,uniforms:{opacity:{value:1}},vertexShader:`varying vec2 p;
      void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform float opacity;
      void main(){
        float d=max(0.,1.-2.*length(p));
        gl_FragColor=vec4(.05,.61,1.,opacity*d*d*d);
      }`}));return e.position.y=t,i.add(e),e}function X0(i,t){const e=Qr();for(let n=0;n<t;n++){const s=n*2.4,r=.24*tt(s),o=.19*F(s),a=.38+.09*F(n*4);e.rod(4416563,r,a/2,o,.012,a,.008);for(const c of[-1,1])e.oval(8629577,r+c*.085,a*.56,o,.136,.017,.048,0,.48,.42*c,6);for(let c=0;c<8;c++){const l=c*vt/4;e.oval(16775389,r+.069*tt(l),a+.063*F(l),o-.03*F(l),.086,.039,.021,-.48,0,l,7)}e.oval(16756780,r,a+.01,o+.019,.047,.047,.027)}return e.seal(i)}function Kx(i){const t=new Ie,e=7160621;for(const r of[-1,1])t.beam(e,[r*.55,0,.16],[r*.15,1.83,-.18],.048,.036,8),t.box(Vi,r*.45,.79,.075,.055,.079,.09);t.beam(e,[0,0,-.55],[0,1.36,-.16],.041,.042,8),t.box(e,0,.76,0,1.54,.067,.25),t.box(Vi,0,.81,.12,1.55,.026,.032),t.finish(i,"Brass-edged easel");const n=ee(i,0,1.37,.025),s=Qr();s.bar(ta,0,0,-.036,1.64,1.2,.057);for(const r of[-1,1]){s.bar(Vi,r*.807,0,0,.033,1.18,.045),s.bar(Vi,0,r*.586,0,1.64,.033,.045);for(const o of[-1,1])s.bar(hu,r*.768,o*.55,.032,.075,.075,.013,0,0,.785)}return s.seal(n),n}function Jx(i){const t=ne(736),e=Qr(),n=new Ie;for(let r=0;r<24;r++){const o=r*2.4,a=.24+t()*.51,c=.18+t()*.17;e.shape(new Ki(c,0).scale(1,.72,.78),[4674414,2577764,5727363,4936289][r%4],a*tt(o),.072+t()*.09,a*F(o),o,o*.4)}e.seal(i);for(let r=0;r<17;r++){const o=r*2.4,a=r===0?0:.18+t()*.38,c=.216-.14*a,l=1.55-1.96*a+.21*t(),u=(h,f,d)=>[a*tt(o)*(1+.65*f)+c*d*tt(h*vt/3),.08+l*f,a*F(o)*(1+.65*f)+c*d*F(h*vt/3)];for(let h=0;h<6;h++){const f=u(h,.76,.84),d=u(h+1,.76,.84);n.face([1200555,2211071,1601246,2070006][h%4],u(h,0,1),u(h+1,0,1),d,f),n.face(h%2?11665407:6023167,f,d,u(h,1,0))}}const s=n.finish(i,"Azure geode","lamp");return(r,o)=>{s.material.color.setScalar(.72+.21*F(r*2)+3*F(o*vt)),s.scale.y=1+.19*F(o*vt),s.position.y=.37*o*o}}function Qx(i){const t=Qr();t.rod(ta,0,.076,0,.61,.15,.54),t.ring(Vi,0,.15,0,.48,.033,vt/2);for(let o=0;o<6;o++){const a=o*vt/3;t.shape(new Ri(.12).scale(1,2.2,1),Vi,.48*tt(a),.25,.48*F(a))}t.seal(i);const e=ee(i),n=new Qt(new bs(.14,.36,9,24,1,!0),new Te({transparent:!0,depthWrite:!1,side:Me,uniforms:{opacity:{value:1},clock:{value:0}},vertexShader:`varying vec2 p;
      void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform float clock;uniform float opacity;
      void main(){
        float stripe=pow(.5+.5*cos(p.x*31.416+p.y*14.-clock*3.),4.);
        vec3 tint=mix(vec3(.016,.49,1.),vec3(.67,1.,1.),stripe);
        gl_FragColor=vec4(tint,opacity*(.55+.42*stripe)*(1.-smoothstep(.28,1.,p.y)));
        #include <colorspace_fragment>
      }`}));n.position.y=4.6,e.add(n);const s=new Ie;for(let o=0;o<3;o++)s.rope(o===0?12582911:7138047,.024,36,a=>[.44*tt(a*sc),.28+o*.68+.14*F(a*sc),.44*F(a*sc)]);const r=s.finish(e,"Signal ripples","lamp");return(o,a)=>{n.material.uniforms.clock.value=o,r.rotation.y=1.8*o,r.position.y=.24+.24*F(2*o)+4*a,e.scale.set(1+.22*F(3*o)+a,1+a,1+.22*F(3*o)+a)}}function t3(i){const t=ee(i,0,2.75,0),e=new Ie,n=new Ie,s=(o,a,c=0)=>[a*tt(o),a*F(o),c];for(let o=0;o<8;o++){const a=o*vt/4,c=s(a,1.096),l=s(a,.935),u=s(a-.041,1),h=s(a+.041,1);e.face(Vi,u,c,l),e.face(fu,c,h,l),e.rope(ta,.017,14,f=>s(a+.039+f*(vt/4-.078),1))}e.finish(t,"Eight points of the wind compass","lamp"),n.rope(9501951,.009,92,o=>s(o*sc,.97,.014));for(let o=0;o<4;o++){const a=o*vt/2;n.rope(o%2?fu:1633791,.012,21,c=>s(a+c*1.25,.91+.026*c,.05*F(c*vt))),n.rope(5298938,.009,21,c=>s(a+.58+c*.91,1.05-.01*c,-.04))}const r=n.finish(t,"Swirling wind currents","lamp");return(o,a,c)=>{const l=1+.009*F(o*3)+.34*a;t.scale.set(3.56*l,2.55*l,2.55),r.rotation.z=o*(c?1.19:.44)+3*a,r.material.color.setScalar((c?1.18:.74)+1.4*F(a*vt))}}function e3(i){const t=Qr(),e=14009505;t.bar(6782834,0,.106,0,1.52,.21,.93),t.bar(e,0,.265,0,1.32,.136,.74),t.bar(9277559,0,.417,0,1.1,.17,.57),t.bar(e,0,.956,0,1,1.08,.36),t.rod(e,0,1.48,0,.5,.376,.5,vt/2),t.rod(ta,0,1.42,.186,.38,.044,.38,vt/2),t.ring(Vi,0,1.42,.217,.354,.022);for(let s=0;s<8;s++){const r=s*vt/4;t.shape(new Ri(1).scale(.046,s%2?.088:.136,.035),fu,.162*F(r),1.42+.162*tt(r),.22,0,0,-r)}for(let s=0;s<3;s++)t.bar(8159597,0,.95-s*.1,.185,.59-s*.11,.026,.018);for(let s=0;s<14;s++)t.oval(7703866,-.5+.18*F(s*1.6),1.45-s*.091,.226,.106,.051,.03,0,.31,s*.83,7);t.seal(i);const n=ee(i,0,.3,.4);return X0(n,4),(s,r)=>{n.visible=r>0,n.scale.setScalar(Et(0,.26,r)),n.position.set(.33*F(r*vt),.27+1.51*(1-Et(.1,.66,r)),.39+.3*(1-r)),n.rotation.z=.52+.51*Et(.43,.8,r)}}function n3(i){const t=[-1,1].map(e=>{const n=Qr();n.rod(hu,e*.71,.62,0,.077,1.24),n.rod(Vi,e*.71,1.24,0,.102,.075),n.oval(ta,e*.71,1.31,0,.095,.104,.095);for(let r=0;r<3;r++)n.ring(13867598,e*.71,.94+r*.088,0,.106,.046,vt/2);const s=new di([[-.71,1.13,0],[-.42,1.05,.02],[-.17,1.22,.09],[.14,1.31,-.08],[.23,1.07,-.14],[.12,.83,-.02],[-.08,.9,.12],[-.34,.85,.05],[-.59,.68,0],[-.51,.21,.28]].map(([r,o,a])=>new U(e*r,o,a*e)));n.shape(new ji(s,64,.071,9),e>0?13862720:15910776,0,0,0);for(let r=1;r<32;r++){const o=s.getPoint(r/32),a=s.getTangent(r/32),c=new Jo(.069,.006,4,9);c.applyQuaternion(new tr().setFromUnitVectors(new U(0,0,1),a)),n.shape(c,hu,o.x,o.y,o.z)}return n.seal(i)});return(e,n)=>{const s=Et(0,.75,n);t.forEach((r,o)=>{r.position.x=(o?1:-1)*s*.62,r.rotation.z=(o?-1:1)*s*.46,r.position.y=-.36*s})}}function i3({x:i,y:t,z:e}){const n=Math.abs(e),s=(o,a)=>Math.max(o-i,0,i-a),r=(o,a,c,l,u)=>Math.hypot(s(o,a),Math.max(c-t,0,t-l),Math.max(0,n-u));return Math.min(r(-28,-10,-8.3,8.6,8),r(-11.6,11.6,-11.65,-5.4,2.27),r(-6,2.75,-9.3,-6,7.36),Math.hypot(s(.76,.98),Math.max(0,Math.hypot(t+7,n-6.28)-3.31)),Math.hypot(s(-17.3,19.6),Math.max(0,Math.hypot(t,n/.92)-6.65)),r(-14,14,-8.1,-1,1.94+.62*(t+8)))}function s3(i,t){const e=ee(i.scene);e.name="Journey keepsakes";const n=new Map,s=new Set;let r,o,a,c=!1;function l(g,m){const _=ee(e,g.x,i.height(g.x,m),m);_.name="Journey • "+g.id+" "+m,_.visible=!1;let y=_,x=.95,b=1.25,S;if(g.id==="gem"){const T=ee(_);wr(_,1.4,1.2);const M=k0(T);x=.83,S=(R,L)=>{T.position.y=1.54+.104*F(R*1.9)+.61*L,T.scale.setScalar(.57*(1+.3*F(L*vt))*(1-.97*L**3)),M(R,2.4*F(L*vt))}}else if(g.id==="photo"){_.rotation.y=Math.atan2(g.landing.x-g.x,g.landing.z-g.z),_.translateZ(1.46),_.position.y=i.height(_.position.x,_.position.z),wr(_,2.04,1.5);const T=Kx(_),M=ee(T,0,0,.01);r=H0(i,t,M),M.scale.setScalar(.48),x=1.03,S=(R,L)=>{T.position.y=1.37+.52*L,T.rotation.set(-.106-.12*F(vt*L),.019*F(R),.08*L)}}else if(g.id==="ore")wr(_,2.3,2.2),S=Jx(_),x=1.1;else if(g.id==="ship"){y=ee(_);const T=B0(y);y.scale.setScalar(1.2),b=6.3,S=(M,R)=>{T(M,R);const L=Math.max(0,(R-.28)/.72),I=Et(.28,.8,R);y.position.set(-4.65+100*L*L,16.16-_.position.y+.108*F(1.6*M)+69*R**1.58,216.8-m+155*L*L*L),y.rotation.set(.005*F(M)+.065*I,-1.22*I,.005*F(M*.84)+.138*Et(.24,.68,R))}}else if(g.id==="signal")S=Qx(_),x=.71;else if(g.id==="storm")S=t3(_),b=.71;else if(g.id==="grave")_.rotation.y=.45,wr(_,2.16,1.8),S=e3(_),b=2.24;else if(g.id==="rescue")_.rotation.y=-.32,wr(_,2.45,1.18),S=n3(_);else{const T=g.id==="farewell";y=ee(_),V0(y),y.scale.setScalar(.182),wr(_,3.98,2.39),b=T?2.84:2.18;const M=T?void 0:X0(_,4);S=(R,L)=>{const I=Et(0,.73,L);M&&M.scale.setScalar(.12+.92*I),y.position.set(T?21*L*L:-2.6*I,.422+.035*F(R*2)+(T?13*L**1.54:2.4*I),T?-4*L:-1.3*I),y.rotation.set(.07*F(R*1.3)+I*.26,T?.37:1.05+1.43*I,.063+.25*I)}}const A=g.id==="ore"||g.id==="signal"?Zx(_,g.id==="ore"?.98:1.3):void 0,C=[];_.traverse(T=>{if(!(T instanceof Qt||T instanceof Yi))return;T.castShadow=!1;const M=T.material,R=M.opacity,L=M.transparent;M.forceSinglePass=!0,C.push((I,O)=>{T.name==="Contact patch"&&y!==_&&(I*=Et(.56,0,O)),M.opacity=I*R;const V=L||I<1;M.transparent!==V&&(M.transparent=V,M.needsUpdate=!0),M instanceof Te&&(M.uniforms.opacity&&(M.uniforms.opacity.value=I),M.uniforms.power&&(M.uniforms.power.value*=I))})});const E=new U,w=g.id==="ship"?{distanceToPoint:i3}:y!==_?new Ci().setFromObject(y).applyMatrix4(y.matrixWorld.clone().invert()):void 0;return{root:_,duration:b,closing:-1,update(T,M,R){S(T,M,R),A&&(A.quaternion.copy(i.camera.quaternion),A.scale.setScalar(3.69+.31*F(2.36*T)+2.91*F(M*vt)));const L=i.camera.position;_.getWorldPosition(E);const I=g.id==="signal"?9:2.1,O=w?w.distanceToPoint(y.worldToLocal(E.copy(L)))*y.scale.x:g.id==="storm"?Math.abs(L.z-E.z):Math.hypot(L.x-E.x,L.z-E.z,Math.max(0,L.y-E.y-I,E.y-L.y)),V=w||g.id==="storm"?.32:x,k=Et(V,V+.52,O)*Et(1,.69,M)*(g.id==="storm"&&!R&&M===0?.56:1);_.visible=k>.003;for(const Y of C)Y(k,M)}}}function u(g,m){const _=g.id+":"+m;let y=n.get(_);return y||(y=l(g,m),n.set(_,y)),y}function h(g){g.root.visible=!1,g.closing=-1,s.delete(g)}let f=0;function d(g,m=!1){if(!c){for(const _ of s)(_.closing<0||g?.id==="gem"||!g&&_!==a)&&h(_);if(a=void 0,o=void 0,m){const _=u(ou,ou.z);_.closing=-1,s.add(_),_.update(f,0,!0)}if(!(!g||["keeper","heart","roots"].includes(g.id))){o=u(g,g.z);for(const _ of g.id==="storm"?ic.filter(y=>y<=g.z):[g.z]){const y=u(g,_);y.closing=-1,s.add(y),y.update(f,0,y===o)}}}}function p(g){c||!o||o!==n.get(g.id+":"+g.z)||(g.id==="farewell"&&(a=o),o.closing=0,o=void 0)}i.tick((g,m)=>{f=g;for(const _ of s){if(_.closing>=0&&(_.closing+=m),_.closing>=_.duration){h(_);continue}_.update(g,Math.max(0,_.closing/_.duration),_===o)}});function v(){c||(c=!0,o=a=void 0,s.clear(),n.clear(),e.removeFromParent(),r?.dispose(),r=void 0,e.traverse(g=>{(g instanceof Qt||g instanceof Yi)&&(g.geometry.dispose(),g.material.dispose())}),e.clear())}return{show:d,finish:p,dispose:v}}const Os=1536,us=530,gn=vt*2;function r3(){const t=us/480,e=document.createElement("canvas");e.width=e.height=480;const n=e.getContext("2d"),s=n.createImageData(480,480),r=s.data,o=new Float32Array(480*480),a=ne(921);for(let c=0;c<480;c++)for(let l=0;l<480;l++){const u=(l+.5-240)*t,h=(c+.5-480/2)*t;u*u+h*h<250**2&&(o[l+c*480]=Ur(u,h))}for(let c=2;c<478;c++)for(let l=2;l<478;l++){const u=l+c*480,h=o[u],f=o[u+2]-o[u-2],d=o[u+2*480]-o[u-2*480],p=rn(.5+(f+d)*.073)-.5,v=Math.abs(h/4.5-Math.round(h/4.5)),g=Et(.084,0,v)*Et(.3,1.6,Oe(f)+Oe(d)),m=F(l*.081+c*.047)+.7*tt(l*.036-c*.11)+.45*tt(c*.35+l*.16),_=p*93+m*11+(a()-.5)*15-33*g,y=Et(9,30,h),x=Et(6,1,h);r[4*u]=160+_*1.27+38*y-23*x,r[4*u+1]=183+_*.82-13*y-6*x,r[4*u+2]=111+_*.46-5*y+16*x,r[4*u+3]=255}return n.putImageData(s,0,0),e}function o3(i){const t=document.createElement("canvas");t.width=t.height=Os;const e=t.getContext("2d"),n=ne(68212);e.translate(Os/2,Os/2),e.scale(Os/us,Os/us),e.lineJoin=e.lineCap="round";const s="#fff4c8",r="#e1b767",o="#395952",a="#173e3e62";function c(M,R,L,...I){const O=e.createRadialGradient(M,R,0,M,R,L);return I.forEach((V,k)=>O.addColorStop(k/(I.length-1),V)),O}function l(M,R,L,I=.45){R&&(e.fillStyle=R,e.fill(M)),L&&(e.lineWidth=I,e.strokeStyle=L,e.stroke(M))}function u(M,R,L,I,O,V=.45,k=1){const Y=new Path2D;Y.ellipse(M,R,L,L*k,0,0,gn),l(Y,I,O,V)}function h(M,R,L,I,O,V){const k=new Path2D;k.moveTo(M,R),k.lineTo(L,I),l(k,null,O,V)}function f(M,R,L,I){return[M+L*tt(I),R+L*F(I)]}function d(M,R){const L=new Path2D;for(let I=0;I<M;I++)L.lineTo(...R(gn*I/M));return L.closePath(),L}function p(M=0){return d(580,R=>f(0,0,i.radius(R)+M,R))}const v=p();e.fillStyle=c(-16,-30,386,"#84d0c4","#418f9b","#133f59"),e.fillRect(-265,-265,us,us);for(let M=0;M<57;M++){const R=n()*gn,[L,I]=f(0,0,236+n()*110,R),O=18+n()*35;for(let V=0;V<10;V++){const k=O*(.24+.55*n()),Y=L+O*(n()-.5)*2,B=I-n()*O*.37;e.save(),e.translate(Y,B),e.scale(1,.62),u(0,0,k,c(0,0,k,"#fffbdf55","#dcefe83e","#a1d5d300")),e.restore()}h(L-O,I+5,L+O,I+5,"#fff8ce2c",.45)}for(let M=0;M<500;M++){const[R,L]=f(0,0,215+n()*147,gn*n());h(R,L,R+1+n()*9,L,"#f1f9e540",.35+n()*.5)}for(const M of[5,10,18,32])e.setLineDash(M>=18?[2,2.5]:[]),l(p(M),null,"#fce9ae66",.46);e.setLineDash([]),e.save(),e.translate(3,12),l(v,"#16394e82","#102d4138",5),e.restore();for(let M=0;M<440;M++){const R=gn*M/440,L=gn*(M+1)/440,[I,O]=f(0,0,i.radius(R),R),[V,k]=f(0,0,i.radius(L),L),Y=6+n()*6+F(R*13)*2,B=new Path2D;B.moveTo(I,O),B.lineTo(V,k),B.lineTo(V+1,k+Y),B.lineTo(I+2,O+Y+2),B.closePath(),l(B,["#475954","#666453","#856f53","#435852","#334d50"][Math.floor(n()*5)])}l(v,"#5f8b5d","#243e40",3),e.save(),e.clip(v),e.drawImage(r3(),-265,-265,us,us);for(let M=0;M<6300;M++){const[R,L]=f(0,0,235*Math.sqrt(n()),n()*gn),I=.21+n()**3*1.65;h(R,L,R+.7*I,L-I,M%3?"#4166483c":"#fff2ae77",.26+.39*n())}for(let M=0;M<890;M++){const R=gn*M/890,L=i.radius(R);h(...f(0,0,L,R),...f(0,0,L-1-n()**2*6,R+.004),"#394e4777",.38)}e.restore(),l(v,null,s,1.24),l(p(-1.6),null,"#6d643ecc",.4);const g=d(240,M=>f(0,76,(35-1.6*F(5*M)-.65*F(11*M))/nn(.673*tt(M),F(M)),M)),m=qi.map(M=>{const R=new Path2D;for(let L=0;L<=120;L++){const[I,O]=M.point(L/120);R.lineTo(I,O)}return R});for(const[M,R]of[[4.4,"#355c4d"],[2.6,"#efdea4"],[1.2,"#a4e4d3"],[0,"#408f9c"]])l(g,R,R,M||.1),m.forEach((L,I)=>l(L,null,R,qi[I].width+M));for(const[M,R]of qi.entries()){l(m[M],null,"#2e7d9662",R.width*.52);for(let I=0;I<66;I++){const[O,V]=R.point(.04+.94*n());h(O,V,O+1+n()*2,V,"#dbfcf39e",.24+n()*.39)}const L=e.createLinearGradient(R.x,R.z,R.x+26*R.ux,R.z+26*R.uz);L.addColorStop(0,"#58acb6"),L.addColorStop(.45,"#bcece5c6"),L.addColorStop(1,"#ffffff00"),h(R.x,R.z,R.x+27*R.ux,R.z+27*R.uz,L,R.width);for(let I=0;I<19;I++){const O=(n()-.5)*R.width,V=R.x-O*R.uz,k=R.z+O*R.ux,Y=2+n()*21;h(V,k,V+Y*R.ux,k+Y*R.uz,"#fcffefa1",n()*.74+.19)}}l(g,c(-7,70,54,"#236b91","#3d96ac","#56a8af")),e.save(),e.clip(g);for(let M=0;M<145;M++){const R=n()*107-54,L=n()*69+42;h(R,L,R+1+5*n(),L,M%4?"#d9fff386":"#e4fff9e1",.24+n()*.53)}e.restore();function _(M,R,L,I=!1){const O=n()*gn,V=d(I?64:26,Y=>f(M,R,L*(.94+.083*tt(Y*5+O)+.073*F(9*Y+O)+.033*tt(16*Y)),Y)),k=c(M-L*.48,R-L*.58,L*1.7,n()<.4?"#d3da78":"#accd7c",I?"#49935f":"#619557","#236254");l(V,k,I?"#2e644c":"#385f42",I?.8:.48);for(let Y=0;Y<(I?61:6);Y++){const[B,G]=f(M-L*.12,R-L*.16,L*.78*Math.sqrt(n()),gn*n()),rt=gn*n();h(B,G,B+L*.11*tt(rt),G+L*.11*F(rt),Y%4?"#e5e78b97":"#24584378",L*(.024+n()*.05))}}for(const M of i.obstacles){if(M.r<=0||Oe((M.top-M.bottom-1)*.045/.7-M.r)>1e-4)continue;const R=M.r*6.8;u(M.x+R*.35,M.z+R*.62,R*1.06,a),_(M.x,M.z,R)}for(const{x:M,z:R,rx:L,rz:I}of Qo){const O=new Path2D;O.rect(M-L+1.5,R-I+1.5,L*2-3,I*2-3),l(O,"#7aa95e",s,2.8),L>20&&(h(M-L,R,M+L,R,s,2.3),h(M,R-I,M,R+I,s,2.3))}for(const{x:M,z:R,r:L,rz:I,arc:O}of Ei){const V=new Path2D;if(I?V.rect(M-L,R-I,2*L,2*I):V.arc(M,R,L,0,gn),l(V,"#398091",o,3.8),l(V,c(M-L*.42,R-L*.36,L*1.42,"#7dd0be","#438a98","#195378"),s,1.85),h(M-L*.52,R-2,M+.07*L,R-2,"#fff5ca",.8),h(M+.08*L,R,M+.45*L,R,"#d5feee",.62),O!==void 0)for(let k=0;k<=7;k++)u(...f(M,R,L+2.5,O+vt/2-k*vt/7),1.35,s,o,.53)}for(let M=0;M<27;M++){const R=M*2.4,L=Math.sqrt(M/27);_(122+39*L*tt(R),1+32*L*F(R),10+n()*9,!0)}const y=d(240,M=>{const R=1+.1*F(7*M)+.053*tt(17*M);return[92*R*tt(M),-110+51*R*F(M)]});l(y,"#2a6450","#254b45",2.1);for(let M=0;M<47;M++){const R=gn*M/47;_(79*tt(R)*(1+.1*F(7*R)),-111+43*F(R),13+7*n(),!0)}for(let M=0;M<21;M++){const R=M*2.4,L=Math.sqrt(M/21);_(67*tt(R)*L,-122+33*F(R)*L,14+n()*11,!0)}const x=new Path2D("M-22 -79 Q-6 -84 -6 -93 Q-6 -102 -28 -111 Q-14 -110 -4 -101 Q-8 -114 -18 -121 Q-4 -117 1 -105 Q7 -119 22 -125 Q10 -116 6 -103 Q22 -113 36 -111 Q8 -103 7 -93 Q6 -84 23 -78 Q11 -79 7 -82 L13 -72 Q0 -81 -12 -72 L-8 -81 Q-12 -78 -22 -79 Z");l(x,c(-7,-98,25,"#efca89","#ae834d","#6e5838"),"#4c5237",1.26);for(const M of[-1,1]){const R=new Path2D;R.moveTo(M*9,-78),R.quadraticCurveTo(M*1,-84,M*3,-97),R.quadraticCurveTo(M*7,-111,M*12,-116),l(R,null,"#624830",.86),_(M*27,-113,10,!0)}_(1,-121,12,!0);function b(M,R){l(M,null,"#2b483f9e",R+3.6),l(M,null,o,R+1.6),l(M,null,s,R),l(M,null,"#b48c53",R-2.1),l(M,null,"#f6e9be",R-3.4)}for(const{points:M}of u0)for(const R of[-1,1]){const L=new Path2D;for(const[I,O]of M)L.lineTo(I*R,O);b(L,7.4);for(const[I,O]of M)u(I*R,O,3.9,"#4d8271",s,1.1)}for(const{start:M,end:R,r:L,count:I,breaches:O}of Vu){const V=Math.min(yo,us/2-7);for(let Y=0;Y<I;Y++){if(O.includes(Y))continue;const B=new Path2D;for(const G of[Y,Y+1]){const rt=M+(R-M)*G/I,Ot=f(0,0,V,rt);h(...f(0,0,L,rt),...Ot,"#d9bf8d",2.4),B.lineTo(...Ot)}b(B,5.4)}const k=new Path2D;for(let Y=0;Y<=I;Y++)k.lineTo(...f(0,0,L,M+(R-M)*Y/I));b(k,7.4),l(k,null,"#6a9d97",3.25);for(let Y=0;Y<=I;Y++){const[B,G]=f(0,0,L,M+(R-M)*Y/I),rt=Y===I||Y%4===0;u(B,G,rt?5.5:4.5,s,o,.92),u(B,G,rt?3.72:2.87,rt?"#427974":"#b59b6b","#976e3b",.54),u(B-.42,G-.42,1.25,s)}}const S=new Path2D,A=new Path2D;S.moveTo(0,-76),S.lineTo(0,186),A.moveTo(0,35),A.lineTo(0,117),b(S,8.4),b(A,10.4);for(let M=0;M<6;M++)for(const R of[-1,1])u(R*4.85,35+16.4*M,1.82,s,o,.68);for(let M=4;M<187;M+=3.95)h(-2.8,M,2.8,M,"#a67b465f",.36);for(const[M,R,L]of[[187,198,8],[198,206,10.8],[206,213.55,2.83]]){h(0,M,0,R,o,L+1.5),h(0,M,0,R,"#cc975d",L);for(let I=M;I<R;I+=1.8)h(-L/2,I,L/2,I,"#704029",.37)}for(const M of[-1,1])for(const R of[193,205])u(M*(R===193?3.64:5),R,1.2,s,o,.5);for(const M of i.obstacles)M.r||M.bounds||Oe(M.top-4.35)>.001||M.halfX!==M.halfZ||(u(M.x+.5,M.z+1,M.halfX+.8,a),u(M.x,M.z,M.halfX+.31,"#ffeaca",o,.59),u(M.x,M.z,M.halfX*.55,"#bd8f49"));h(-6.3,145,6.3,145,o,3.3),h(-6.3,145,6.3,145,r,2.25),h(-5.8,144.6,5.8,144.6,s,.66),u(0,145,1.5,s,"#967349"),u(-15,20,4.9,s,o,.79),u(-15,20,3.5,"#469da3","#a47d42"),u(-15,20,1.2,s);function C(M,R,L,I=!1,O=!1){const V=O?16:10;u(M+L*.22,R+L*.35,1.07*L,a),u(M,R+L*.12,L,"#967349",o,.92),u(M,R,L,s,"#5c593d",.88);for(let B=0;B<V;B++){const G=B*gn/V;h(...f(M,R,.75*L,G),...f(M,R,.98*L,G),"#a08b66",.55),O&&u(...f(M,R,.92*L,G),2.11,s,"#956e3d",.74)}const k=L*.76;if(u(M,R,k+.56,r,"#856032",.43),I){u(M,R,k-.53,"#84955a","#796949");for(let B=0;B<3;B++)u(...f(M,R,L*.78,B*2.4),L*.17,s,o);return}const Y=c(M-k*.46,R-k*.5,1.6*k,"#bde2c4","#428682","#1a5055");u(M,R,k-.4,Y,o,.46);for(let B=0;B<V;B++){const G=B*gn/V;h(M-L*.12,R-L*.14,...f(M,R,k-.54,G),O?"#ffe5a0":"#ffe8a58e",O?.69:.39)}if(O){u(M,R,k*.66,"#2e726f",s,.72),u(M,R,k*.55,Y,r,.71);const B=d(16,G=>f(M,R,k*(Math.round(G*8/vt)%2?.22:.59),G));l(B,r,s,.55)}u(M-(O?0:L*.12),R-(O?0:L*.14),L*.15,s,"#9d6934",.5)}for(const M of i.obstacles)!M.bounds||M.halfX!==M.halfZ||M.halfX<7||Oe(M.bottom-i.ground(M.x,M.z)+10)>.001||C(M.x,M.z,M.halfX/1.12,M.top-M.bottom<35);C(0,-24,28,!1,!0),e.resetTransform();const E=document.createElement("canvas");E.width=E.height=256;const w=E.getContext("2d"),T=w.createImageData(256,256);for(let M=0;M<T.data.length;M+=4){const R=n()<.47?16:255;T.data[M]=T.data[M+1]=T.data[M+2]=R,T.data[M+3]=n()*19}return w.putImageData(T,0,0),e.fillStyle=e.createPattern(E,"repeat"),e.fillRect(0,0,Os,Os),t}const Za=(i,t)=>{i.style.left=50+t.x/5.3+"%",i.style.top=50+t.z/5.3+"%"},a3=i=>Math.hypot(i.x,i.z),xf=i=>String(i).padStart(2,"0"),c3=["北","东北","东","东南","南","西南","西","西北"],l3=i=>c3[(8+Math.round(i/(Math.PI*.25)))%8],u3=i=>i.index?"继续冒险":"开始冒险";function h3(i,t,e,n,s){const r={signal:s},o=st("atlas"),a=st("islandChart"),c=st("tile"),l=st("miniGoal"),u=st("miniSelf"),h=st("pageNotes"),f=st("taskCard"),d=st("beacon"),p=st("searchZone"),v=st("mapFeedback"),g=new U,m=new U,_=matchMedia("(pointer:coarse)"),y=document.getElementById("smallRoute"),x=document.getElementById("fullRoute"),b=()=>e.list.filter(B=>B.found).length;let S=!1,A=0,C=0,E="",w=-1/0;const T=B=>[265+B.x,265+B.z].join(" ");function M(){if(S)return;const B=o3(i);c.src=st("chartImage").src=B.toDataURL("image/jpeg",.96),S=!0}function R(){const B=t,G=B.current,rt=String(B.index),Ot=b()+"/"+e.list.length;f.dataset.step=rt,f.dataset.wind=String(B.wind),f.dataset.tracked=String(B.tracking),st("secretCount").textContent=Ot,st("storyStart").querySelector("span").textContent=B.done?"探索天空之城":u3(B),st("taskName").textContent=B.done?"四章已完成":B.label,st("stepCount").textContent=B.done?"✓":B.part+"/"+Ys[B.chapter].length,st("goalTitle").textContent=G?G.title+(G.id==="storm"?" · "+B.wind+"/3":""):"风中的纪念",st("goalHint").textContent=G?B.tracking?G.guide:"打开任务手册可继续冒险":b()<e.list.length?"继续探索，寻找岛上的彩蛋":"所有彩蛋均已点亮，点击回顾旅途",st("distance").textContent=G?B.tracking?"":"查看章节任务":"查看旅途记录",w=-1/0,E="",l.hidden=d.hidden=!B.target,B.target||y.setAttribute("d","")}function L(){M();const B=i.player,G=t.target,rt=G?au(B,G):null,Ot=st("onMap");Za(Ot,B),Ot.hidden=Math.abs(B.x)>262||Math.abs(B.z)>262,Ot.style.transform=u.style.transform,x.setAttribute("d",G&&rt?"M"+T(B)+" L"+T(rt)+" L"+T(G):""),st("landmarks").innerHTML=Ba.map((dt,j)=>`<button data-land="${j}" class="mapPin pin${j}" aria-label="传送到${dt.name}"><span>${dt.name}</span></button>`).join(""),Ba.forEach((dt,j)=>{const et=st("landmarks").children[j];Za(et,dt===$r?{x:0,z:205}:dt),et.hidden=dt===$r&&G?.id==="ship"});const Pt=st("pins");Pt.innerHTML=e.list.map((dt,j)=>dt.found?`<button data-egg="${j}" class="eggPin" aria-label="前往${dt.title}" title="${dt.title}">${be("star")}</button>`:"").join("")+(G?'<button data-target class="goalPin" aria-label="传送到任务地点"></button>':"");for(const dt of Array.from(Pt.children)){const j=dt.dataset.egg;Za(dt,j!==void 0?e.list[+j]:G)}}function I(){const B=t,G=B.current;p.hidden=!0,v.textContent="点击岛面或地标传送";for(let Pt=0;Pt<3;Pt++)st("sheet"+Pt).setAttribute("aria-pressed",String(A===Pt));h.scrollTop=0;const rt=G?`<button class="primary" id="toObjective" data-target>${be("flag")}传送到任务附近</button>`:"",Ot=G?`<div class="current"><small>${B.label}　${B.part}/${Ys[B.chapter].length}</small>
      <b>${G.title}${G.id==="storm"?" · "+B.wind+"/3":""}</b><p>${G.guide}</p>${rt}</div>`:'<div class="current"><small>四章任务已完成</small><b>愿你一路顺风</b><p>旅程已记录。仍可传送、自由飞行或寻找彩蛋。</p></div>';if(A===0)h.innerHTML=Ot+'<h3>快速传送</h3><div id="quickPlaces">'+Ba.map((Pt,dt)=>`<button data-land="${dt}">${be("compass")}${Pt.name}</button>`).join("")+"</div>";else if(A===1){const dt=Ys[C].map((j,et)=>{const xt=hs.indexOf(j),Ft=xt<B.index;return`<li class="${Ft?"past":xt===B.index?"now":"future"}"><i>${Ft?be("check"):xf(et+1)}</i>
          <div><b>${j.title}</b><p>${Ft?j.result:xt===B.index?j.guide:"完成前一项后开启"}</p></div></li>`}).join("");h.innerHTML=`<div id="chapList">${ru.map((j,et)=>`<button data-view="${et}" aria-pressed="${et===C}">${qu(et)}</button>`).join("")}</div>
        <h3>${ru[C]}</h3><ol>${dt}</ol>`+(C!==B.chapter?'<button id="backToGoal" class="primary">查看当前章节</button>':G?rt+`<button class="quiet" id="toggleTrack">${B.tracking?"暂停任务指引":"开启任务指引"}</button>`:'<button class="primary" id="resetRun">重新开始游戏</button>')}else h.innerHTML=`<h3>隐秘的收藏　${b()} / ${e.list.length}</h3><p>循着星光靠近，按 E 或点击互动。第六件起，完成挑战才能点亮收藏。</p><ol>`+e.list.map((Pt,dt)=>`<li class="${Pt.found?"past":"future"}"><i>${Pt.found?be("star"):xf(dt+1)}</i>
          <div><b>${Pt.found?Pt.title:"未发现"}</b><p>${Pt.found&&Pt.puzzle?Pt.message:Pt.hint}</p></div>
          ${Pt.found?`<button data-egg="${dt}">重访</button>`:`<button data-clue="${dt}">看范围</button>`}</li>`).join("")+"</ol>"}function O(B=0){n.pause(),A=B,C=t.chapter,L(),I(),o.open||o.showModal(),st("sheet"+A).focus({preventScroll:!0})}function V(B,G=!1){if(!n.travel(B,G)){st("mapFeedback").textContent="这里无法落脚，请选岛上其他位置";return}o.close()}function k(){O(1)}st("minimap").addEventListener("click",()=>O(),r),f.addEventListener("click",k,r),st("collection").addEventListener("click",()=>O(2),r),o.addEventListener("close",()=>{document.activeElement?.blur()},r),o.addEventListener("click",B=>{if(B.target===o){o.close();return}const G=B.target.closest("button");if(!G)return;const{view:rt,land:Ot,egg:Pt,clue:dt}=G.dataset;if(G.id==="closeAtlas"){o.close();return}if(G.id.startsWith("sheet")){A=+G.id.slice(-1),C=t.chapter,I();return}if(Ot!==void 0){V(Ba[+Ot]);return}if(dt!==void 0){const j=e.list[+dt];if(!p.hidden&&p.dataset.clue===dt){V(wn("彩蛋附近",j.x,j.z+8,j.x,j.z));return}const et=h.querySelector("button[aria-pressed=true]");et&&(et.removeAttribute("aria-pressed"),et.textContent="看范围"),G.setAttribute("aria-pressed","true"),G.textContent="去附近",Za(p,{x:j.x,z:j.z+5}),p.dataset.clue=dt,p.hidden=!1,v.textContent="点金圈传送到附近，寻找星光";return}if(Pt!==void 0){const j=e.list[+Pt];j.found&&V(wn(j.title,j.x,j.z+3.5));return}if(G.hasAttribute("data-target")&&t.current){V(t.current.landing,!0);return}(rt!==void 0||G.id==="backToGoal")&&(C=rt!==void 0?+rt:t.chapter,I()),G.id==="toggleTrack"&&(n.toggleTracking(),o.close()),G.id==="resetRun"&&n.restart()},r),a.addEventListener("click",B=>{if(B.target.closest("button"))return;const G=a.getBoundingClientRect(),rt=((B.clientX-G.left)/G.width-.5)*530,Ot=((B.clientY-G.top)/G.height-.5)*530;V({name:"自选落点",x:rt,z:Ot,look:t.target})},r);function Y(B){M();const G=i.player,rt=t.target,Ot=i.camera;Ot.updateMatrixWorld(),Ot.getWorldDirection(m);const Pt=Math.atan2(m.x,-m.z),dt=rt?au(G,rt):null,j=a3(G),et=Math.max(106,(j-194)*2.4);if(B-w>=.035&&(w=B,c.style.width=53e3/et+"%",c.style.transform="translate("+(-50-G.x/5.3)+"%,"+(-50-G.z/5.3)+"%)",u.style.transform="translate(-50%,-50%) rotate("+Pt+"rad)",rt&&dt)){const z=rt.x-G.x,ie=rt.z-G.z,Vt=Math.hypot(z,ie,G.y-i.height(rt.x,rt.z)),Bt=Math.min(200/et,83/Math.max(.01,Math.hypot(z,ie))),at=100+z*Bt,ae=100+ie*Bt;l.style.left=at/2+"%",l.style.top=ae/2+"%",y.setAttribute("d","M100 100 L"+(100+(dt.x-G.x)*Bt)+" "+(100+(dt.z-G.z)*Bt)+" L"+at+" "+ae);const yt=t.ready(i),kt=G.y-i.height(rt.x,rt.z),Ee=Math.atan2(dt.x-G.x,G.z-dt.z),xe=l3(Ee),N=Math.cos(Ee-Pt)<-.37,q=(yt?"已到达 · 等待互动":Math.abs(kt)>3.8&&Math.hypot(z,ie)<10?kt>0?"向下降落":"向上飞行":dt.via?"向"+xe+dt.via:N?"转身向"+xe:"向"+xe+"前进")+(yt?"":" · "+Math.round(Vt)+" 米"),J=yt?_.matches?"轻触画面下方的互动按钮":"按 E 或点击下方按钮互动":Math.hypot(z,ie)>52?"跟随光点，或点小地图传送":rt.guide;E!==q+J&&(E=q+J,st("goalHint").textContent=J,st("distance").textContent=q,st("beaconRange").textContent=Math.round(Vt)+" m")}if(!rt||!dt)return;const xt=dt!==rt,Ft=rt.id==="keeper"?6.05:rt.id==="heart"?8.6:rt.id==="roots"?4.5:3.05;g.set(dt.x,i.height(dt.x,dt.z)+(xt?1.65:Ft),dt.z),g.project(Ot);const Lt=g.z>1||Math.abs(g.x)>.88||Math.abs(g.y)>.71;let jt=g.x,oe=g.y;if(Lt){const z=Math.atan2(dt.x-G.x,G.z-dt.z)-Pt;if(jt=Math.sin(z)*.85,oe=Math.cos(z)*.48,g.z<=1){const ie=Math.max(1,Math.abs(g.x)/.85,Math.abs(g.y)/.6);jt=g.x/ie,oe=g.y/ie}}d.hidden=t.ready(i),d.classList.toggle("offscreen",Lt),d.classList.toggle("via",xt),d.style.setProperty("--turn",Math.atan2(jt*innerWidth,oe*innerHeight)+"rad"),d.style.transform="translate(-50%,-50%) translate("+innerWidth*(.5+.5*jt)+"px,"+innerHeight*(.5-.5*oe)+"px)"}return{book:o,refresh:R,open:O,update:Y}}function f3(i,t,e,n,s){const r=document.createElement("dialog");r.id="puzzle",r.setAttribute("aria-labelledby","puzzleTitle"),r.innerHTML=`
    <section id="puzzleBoard">
      <header>${be("star")}<b id="puzzleTitle"></b><span id="roundCount"></span>
        <button id="closePuzzle" aria-label="关闭彩蛋">${be("close")}</button></header>
      <div id="puzzleTrack"></div>
      <p id="puzzleTip" role="status"></p>
      <div id="puzzleButtons"></div>
    </section>
    <div id="viewFinder"><i></i><i></i><i></i><i></i><b></b></div>`,st("interface").append(r);const o=st("puzzleButtons"),a=st("puzzleTrack"),c=st("puzzleBoard"),l=document.querySelector("canvas"),u={signal:s};let h=-1;function f(){r.open&&(r.close(),i.close(),l.style.removeProperty("filter"),st("interface").classList.remove("inspecting"),n())}function d(){const _=i.active;!_||_.id!=="wind"||_.solved||(a.style.setProperty("--aim",_.target*100+"%"),a.style.setProperty("--needle",_.wind*100+"%"),a.classList.toggle("ready",_.aligned))}function p(){const _=i.active;if(!_)return;const y=st("roundCount");y.textContent="";const x=st("puzzleTip");if(x.textContent=_.feedback||_.hint,x.classList.toggle("retry",!!_.feedback),a.className="",_.solved){h=0,st("puzzleTitle").textContent="已点亮 · "+_.title,c.classList.add("lit"),a.innerHTML="",x.textContent=i.list.find(b=>b.id===_.id).message,o.innerHTML='<button id="finishPuzzle">继续探索 '+be("next")+"</button>";return}if(_.id==="mine")a.innerHTML=_.lights.map(b=>'<i class="crystal '+(b?"on":"")+'"></i>').join(""),y.textContent=_.lights.filter(Boolean).length+" / 3";else if(_.id==="wind")a.innerHTML='<div class="gauge"><i></i><b></b></div>',y.textContent=_.stage+" / 2",d();else if(_.id==="camera"){a.innerHTML='<div class="focusTicks">'+Array.from({length:7},(S,A)=>'<i class="'+(A===_.focus?"current":"")+'"></i>').join("")+"</div>",y.textContent=_.focus===4?"已合焦":"调焦中";const b=Math.abs(_.focus-4);st("viewFinder").classList.toggle("sharp",!b),l.style.filter="sepia(.26) blur("+b*1.7+"px)"}else a.innerHTML=_.steps.map((b,S)=>'<span class="'+(S===_.stage?"now":S<_.stage?"played":"")+'">'+(S<_.stage?be("check"):"")+b+"</span>").join(""),y.textContent=_.stage+" / "+_.steps.length;for(const[b,S]of Array.from(o.children).entries())S.classList.toggle("lit",_.id==="mine"&&_.lights[b])}function v(_){const y=i.active;!y||y.solved||_<0||_>=y.choices.length||(y.press(_),(y.id==="bugle"||!y.solved)&&e(y.id==="wind"?y.stage:_),p())}function g(){const _=i.active;!_||r.open||(st("interface").classList.add("inspecting"),c.classList.remove("lit"),st("puzzleTitle").textContent=_.title,r.dataset.kind=_.id,h=-1,o.innerHTML=_.choices.map((y,x)=>'<button type="button" data-choice="'+x+'"><kbd>'+(_.id==="wind"?"E":x+1)+"</kbd>"+y+"</button>").join(""),p(),r.showModal(),r.focus({preventScroll:!0}))}r.addEventListener("cancel",_=>{_.preventDefault(),f()},u),r.addEventListener("click",_=>{const y=_.target.closest("button");y&&(y.dataset.choice===void 0?f():v(+y.dataset.choice))},u),r.addEventListener("keydown",_=>{if(!(_.repeat||_.ctrlKey||_.altKey||_.metaKey)){if(_.code==="Escape"){_.preventDefault(),_.stopPropagation(),f();return}if(/^Digit[123]$|^KeyE$/.test(_.code)){if(_.preventDefault(),_.stopPropagation(),i.active?.solved){f();return}_.code==="KeyE"?(i.active?.id==="wind"&&v(0),i.active?.id==="camera"&&v(1)):v(+_.code.slice(-1)-1)}}},u);function m(_){const y=i.active;if(!y)return;if(y.elapsed+=_,h>=0&&(h+=_)>4.6){f();return}d();const x=innerHeight<=490&&innerWidth>660,b=x?0:(c.offsetHeight+32)/innerHeight;if(y.id==="camera")U0(t,.69),t.fov=Math.min(110,t.fov+4-(y.focus-4)*1.7);else{const S=2.25/Math.max(.4,1-b);t.fov=De.radToDeg(2*Math.atan(Math.max(S/3.68,1.42/(t.aspect*3.68)))),t.position.set(y.x+.53,y.y+2.27,y.z+3.58),t.lookAt(y.x,y.y+1.54,y.z)}t.updateProjectionMatrix(),t.projectionMatrix.elements[8]=x?.44:0,t.projectionMatrix.elements[9]=-b,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}return{open:g,frame:m}}function d3(){const i=new AbortController,t={signal:i.signal},e=($,nt,Tt)=>{try{const Zt=localStorage.getItem("sky."+$);if(Zt!==null&&+Zt>=0&&+Zt<=Tt)return+Zt}catch{}return nt},n=($,nt)=>{try{localStorage.setItem("sky."+$,String(nt))}catch{}},s=new Nv({antialias:!1,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=Mf,s.shadowMap.autoUpdate=!1,s.info.autoReset=!1;const r=s.domElement;document.body.append(r);const o=new _n(60,innerWidth/innerHeight,.18,5500),a=new _p,{w:c,ticks:l,points:u}=Ov(a,o,e("quality",innerWidth<700?0:1,2)),h=Xv(c,s),f=a.children.length,d=l.length;kv(c);const p=S_(c),v=E_(c),g=W_(c);z_(c),j_(c);const m=new T_,_=s3(c,s),y=jx(c,m),x=Yx(c,($,nt)=>{const Tt=x.list.find(Zt=>Zt.id===$);y(Tt.x,Tt.z),C.chime(2,nt),kt.refresh(),nt&&q(x.list.every(Zt=>Zt.found)?"全部彩蛋已点亮":"发现彩蛋",Tt.title)}),b=new ze;b.add(...a.children.slice(f)),a.add(b);const S=new B_(c,o),A=ox(c,s),C=new q_,E=new Set;let w=!1;lx();let T="title",M=1,R=!1,L=!1,I=!1,O=0,V=0,k=!1,Y=0,B=0,G=1,rt=0,Ot=performance.now(),Pt=1,dt=0,j=0,et=0,xt;const Ft=st("volume"),Lt=st("sense"),jt=st("musicVolume");Ft.value=String(e("volume",55,100)),jt.value=String(e("musicVolume",20,100)),Lt.value=String(e("sense",100,200));const oe=st("panel"),z=st("restartDialog"),ie=f3(x,o,$=>C.playNote($),()=>{o.fov=60,o.updateProjectionMatrix(),E.clear(),w=!1,S.update(0,E)},i.signal);let Vt=-1;const Bt=st("shots"),at=($,nt)=>st($).addEventListener("click",()=>{nt(),st($).blur()},t),ae=Ux(c,s,b,g,h,C,p),yt=($,nt=3)=>{st("notice").textContent=$,j=nt},kt=h3(c,m,x,{pause(){Ct(),E.clear(),w=!1,N(!1),gt(!0)},travel:ot,restart:Ee,toggleTracking(){m.tracking=!m.tracking,J(),yt(m.tracking?"已开启任务指引":"已暂停任务指引")}},i.signal);function Ee(){z.showModal(),st("cancelReset").focus()}function xe(){z.open&&(z.close(),kt.book.open&&kt.book.close(),oe.open&&oe.close(),m.restart(),x.reset(),S.reset(),et=0,ct(1,!0),wt(!0))}function N($){if(st("howPanel").hidden=!$,st("how").setAttribute("aria-expanded",String($)),$){E.clear();const nt=matchMedia("(pointer:coarse)").matches?[["左侧摇杆","移动 · 推到底加速"],["拖动画面","环视"],["右侧翅膀","飞行或着陆"],["右侧 ↑ / ↓","跳跃或升降"],["右侧眼睛","切换视角"],["靠近目标","点击互动按钮"],["左上小地图","全图传送"],["右上星星","彩蛋图鉴"]]:[["WASD · Shift","移动 · 加速"],["鼠标拖动","环视"],["空格 · E","跳跃 · 互动"],["F · 空格 / Q","飞行 · 上升 / 下降"],["C · Tab","切换视角 · 地图"],["P · K","摄影模式 · 截图"],["1 – 4 · M","切换时间 · 静音"],["H · Esc","隐藏界面 · 设置"]];st("guideLines").innerHTML=nt.map(([Tt,Zt])=>"<div><b>"+Tt+"</b><span>"+Zt+"</span></div>").join("")}}function P(){q("第一章 · 从天而降的少女",A0.opening.text)}function q($,nt){const Tt=document.createElement("strong"),Zt=document.createElement("span");Tt.textContent=$,Zt.textContent=nt,st("memory").replaceChildren(Tt,Zt),dt=Math.max(5.5,nt.length*.255)}function J(){xt=void 0,st("action").textContent="",_.show(m.target,T==="world"&&(!m.target||m.chapter===0)),kt.refresh()}function ot($,nt=!1){const Tt=m.target;if(!nt&&Tt?.id==="storm"&&Math.abs($.x-Tt.x)<3.45&&Math.abs($.z-Tt.z)<1.65&&($=Tt.landing),!S.teleport($.x,$.z,$.look?.x,$.look?.z))return!1;if(E.clear(),w=!1,($===$r||nt&&m.current?.id==="ship")&&S.look(0,-78),nt){const ke=m.current?.id;ke&&["photo","ore","glider","grave","rescue","farewell"].includes(ke)&&S.look(0,65),m.tracking||(m.tracking=!0,J())}S.update(0,E),c.player.copy(S.position),et=0,xt=void 0,st("action").textContent="",st("interface").classList.add("arrive"),s.shadowMap.needsUpdate=!0;const Zt=Math.hypot(S.position.x-$.x,S.position.z-$.z)>1.5;return yt(Zt?"已抵达附近的安全位置":"已抵达 · "+$.name,1.65),C.chime(m.chapter),!0}function Q(){const $=m.target;if(!$||!m.ready(c))return;const nt=m.chapter,Tt=m.wind;$.id==="keeper"&&g.offer(),$.id==="heart"&&p(),($.id==="roots"||$.id==="grave")&&u.find(ke=>ke.x===($.id==="roots"?0:-15)&&ke.z===($.id==="roots"?-76:20))?.action(),y($.x,$.z),_.finish($),m.complete(),et=rt+1.6;const Zt=m.done||m.chapter!==nt;J(),C.chime(nt,Zt),yt(""),$.id==="storm"&&Tt<2?q("穿过风环 · "+(Tt+1)+"/3","继续向北，跟随桥上的光。"):(q(m.done?"四章完成 · 自由探索":Zt?qu(nt)+"完成":$.title+"  ✓",$.result),m.done&&(ct(3,!1,!0),E.clear(),w=!1,Vt=0,st("finale").hidden=!1))}function Ct(){Vt<0||(Vt=-1,st("finale").hidden=!0,st("interface").classList.remove("showingSky"),o.fov=60,o.updateProjectionMatrix(),S.update(0,E),s.shadowMap.needsUpdate=!0)}function pt($){const nt=Vt+=$;if(nt>=10.9){Ct();return}const Tt=nt>=2.85&&nt<10.26,Zt=ke=>1-Et(0,.62,Math.abs(nt-ke));st("skyFade").style.opacity=String(Math.max(Zt(2.85),Zt(10.26))),st("finaleText").style.opacity=String(Et(3.75,5.1,nt)*Et(9.78,9.1,nt)),st("interface").classList.toggle("showingSky",Tt),Tt?U0(o,(nt-2.85)/7.41):o.fov!==60&&(o.fov=60,o.updateProjectionMatrix())}function It(){const $=[.8,1,1.45][c.quality],nt=[11e5,24e5,415e4][c.quality];s.setPixelRatio(Math.min(devicePixelRatio,$,Math.sqrt(nt/(innerWidth*innerHeight)))),s.setSize(innerWidth,innerHeight),A.resize(),o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix(),s.shadowMap.needsUpdate=!0}function zt($){c.quality=$;for(let nt=0;nt<3;nt++)st("level"+nt).setAttribute("aria-pressed",String($===nt));It()}function ct($,nt=!1,Tt=!1){M=$,h(M,nt,m.done);for(let Zt=0;Zt<4;Zt++)st("time"+Zt).setAttribute("aria-pressed",String(Zt===$));!nt&&!Tt&&T!=="title"&&yt($===3&&m.done?"极光之夜":F0[$],1.6)}function Mt(){const $=R||Number(Ft.value)===0;C.setVolume($?0:Number(Ft.value)/100),C.setMix(+jt.value/100);for(const nt of[Ft,jt])st(nt.id+"Readout").textContent=nt.value+"%";st("sound").innerHTML=be($?"mute":"sound")+($?"SOUND OFF":"SOUND ON"),st("sound").setAttribute("aria-label",$?"开启声音":"静音"),st("sound").setAttribute("aria-pressed",String(!$))}function Ht(){try{C.start(),L=!0,Mt()}catch{L=!1,R=!0,Mt()}}function Ut(){+Ft.value==0?(Ft.value="55",R=!1,n("volume",55)):R=!R,Ht()}function gt($){I=!$,st("interface").classList.toggle("hidden",I)}const qt=$=>{O=($+lu.length)%lu.length,Bt.value=String(O),V=Y=B=0,G=1,k=!1,st("freeze").innerHTML=be("pause")};function H($){Ct(),T==="story"&&(ae.close(),h(M,!0,m.done),c.player.copy(S.position)),E.clear(),w=!1,N(!1),st("memory").replaceChildren(),T=$,$==="title"&&(m.tracking=!1,J()),document.body.dataset.page=T,document.body.classList.toggle("flying",T==="world"&&S.flying),gt(!0),yt(""),xt=void 0,st("action").textContent="",$==="film"&&(qt(O),yt(matchMedia("(pointer:coarse)").matches?"拖动画面环视，点下方按钮切换镜头或保存画面":"拖动环视 · 滚轮变焦 · H 隐藏界面 · K 保存画面",4)),$==="title"&&S.reset(),$!=="world"&&(o.near=.18),$==="world"&&(o.fov=60,o.updateProjectionMatrix()),s.shadowMap.needsUpdate=!0}function ht(){Ht(),H("story"),ae.go(0)}function mt(){ae.next()||H("title"),s.shadowMap.needsUpdate=!0}function wt($=!1){Ht(),H("world"),m.tracking=$,J(),$&&!m.index&&P(),$&&m.index&&!m.done&&ot(m.current.landing,!0),$&&m.done&&(ct(3,!0),q("四章完成 · 极光之夜","按 F 飞过树冠欣赏极光，或继续寻找岛上的彩蛋。")),st("interface").classList.add("arrive")}function lt(){Ct(),gt(!0),N(!1),E.clear(),oe.open?oe.close():(st("restart").hidden=T==="title"&&!m.index&&!x.list.some($=>$.found),st("done").textContent=T==="world"?"继续探索":"完成",oe.showModal())}function it(){T!=="title"&&H(T==="film"?"world":"film")}function Dt(){k=!k,st("freeze").innerHTML=be(k?"play":"pause")}function $t(){m.ready(c)?Q():xt?(C.focusSound(),yt(xt.action(),4),x.active&&(E.clear(),w=!1,N(!1),ie.open())):m.target&&yt("靠近金色标记后互动",1.8)}function pe(){A.draw(),r.toBlob($=>{if(!$){yt("无法保存，请重试");return}const nt=document.createElement("a");nt.href=URL.createObjectURL($),nt.download="Laputa-"+Date.now()+".png",nt.click(),window.setTimeout(()=>URL.revokeObjectURL(nt.href),2e3),yt("已保存画面",1.8)})}function ue($){if(x.active||z.open||oe.open||$.ctrlKey||$.altKey||$.metaKey)return;const nt=$.code;if(Vt>=0&&!$.repeat&&!["KeyK","KeyH","KeyM"].includes(nt)&&Ct(),kt.book.open){nt==="Escape"&&($.preventDefault(),kt.book.close());return}if(T==="world"&&nt==="Tab"&&!$.shiftKey){$.preventDefault(),$.repeat||kt.open();return}if(T==="world"&&nt==="Slash"&&!$.repeat){N(st("howPanel").hidden);return}if(T==="world"&&nt==="Escape"&&!st("howPanel").hidden){$.preventDefault(),N(!1);return}if(!(document.activeElement===Bt&&["ArrowUp","ArrowDown","Space","Enter"].includes(nt))&&!((nt==="Space"||nt==="Enter")&&document.activeElement instanceof HTMLButtonElement)){if(T==="story"){if(["Space","Enter","KeyE","Escape"].includes(nt)&&$.preventDefault(),$.repeat)return;nt==="Escape"&&H("title"),nt==="KeyM"&&Ut(),nt==="KeyK"&&pe(),["Space","Enter","KeyE"].includes(nt)&&mt();return}nt==="Space"&&$.preventDefault(),E.add(nt),!$.repeat&&(nt==="Escape"&&($.preventDefault(),I?gt(!0):T==="film"?H("world"):lt()),nt==="KeyH"&&gt(I),nt==="KeyM"&&Ut(),nt==="KeyK"&&pe(),nt==="KeyP"&&it(),/^Digit[1-4]$/.test(nt)&&ct(+nt.slice(5)-1),T==="title"&&nt==="Enter"&&document.activeElement===document.body&&($.preventDefault(),wt(!0)),T==="world"?(nt==="Space"&&(w=!0),nt==="KeyF"&&S.toggleFlight(),nt==="KeyC"&&S.toggleCamera(),nt==="KeyE"&&$t()):T==="film"&&(nt==="Space"&&Dt(),nt==="ArrowRight"&&qt(O+1),nt==="ArrowLeft"&&qt(O-1)))}}at("enter",()=>wt()),at("storyStart",()=>wt(!0)),at("recap",ht),at("how",()=>N(st("howPanel").hidden)),at("closeHow",()=>N(!1)),at("quickFly",()=>S.toggleFlight()),at("quickView",()=>S.toggleCamera()),at("quickJump",()=>{S.flying||(w=!0)}),at("quickUse",$t),at("storyExit",()=>H("title")),at("storyNext",mt);for(let $=0;$<4;$++)at("chapter"+$,()=>{ae.go($),s.shadowMap.needsUpdate=!0});st("interface").addEventListener("animationend",$=>{$.animationName==="arrival"&&st("interface").classList.remove("arrive")},t),window.addEventListener("pointerdown",()=>{L||Ht()},{once:!0,...t});for(const $ of["options","options2","dismiss"])at($,lt);at("respawn",()=>{S.reset(),oe.close(),H("world")}),at("restart",Ee),at("cancelReset",()=>z.close()),at("confirmReset",xe),at("leaveFinale",Ct),window.addEventListener("pointerdown",$=>{Vt>=0&&!$.target.closest("#leaveFinale")&&Ct()},{capture:!0,...t}),at("home",()=>{oe.close(),H("title")}),at("sound",Ut),at("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{yt("当前浏览器无法切换全屏")}}),at("photo",it),at("exit",it),at("freeze",Dt),at("back",()=>qt(O-1)),at("forward",()=>qt(O+1)),at("hide",()=>gt(!1)),at("snap",pe),at("action",$t),at("switch",()=>S.toggleCamera()),at("wings",()=>S.toggleFlight());for(let $=0;$<4;$++)at("time"+$,()=>ct($));for(let $=0;$<3;$++)at("level"+$,()=>{zt($),n("quality",$)});Bt.addEventListener("change",()=>{qt(+Bt.value),Bt.blur()},t),Ft.addEventListener("input",()=>{R=!1,n("volume",+Ft.value),Ht()},t),jt.addEventListener("input",()=>{n(jt.id,+jt.value),Ht()},t),Lt.addEventListener("input",()=>n("sense",+Lt.value),t),window.addEventListener("resize",It,t),window.addEventListener("keydown",ue,t),window.addEventListener("keyup",$=>E.delete($.code),t),window.addEventListener("blur",()=>E.clear(),t),r.addEventListener("pointerdown",$=>{if(I){gt(!0);return}N(!1),T!=="title"&&r.setPointerCapture($.pointerId)},t),r.addEventListener("pointermove",$=>{if(!r.hasPointerCapture($.pointerId)||oe.open||x.active)return;const nt=+Lt.value/100;T==="world"&&S.look($.movementX*nt,$.movementY*nt),T==="film"&&(Y+=$.movementX*.003*nt,B=De.clamp(B+$.movementY*.003*nt,-1.47,1.47))},t),r.addEventListener("wheel",$=>{T==="film"&&(G=De.clamp(G+$.deltaY*.001,.43,1.66))},t);const Qe=st("stick"),Ln=($,nt)=>{const Tt=Math.hypot($,nt),Zt=Math.min(1,36/Math.max(1,Tt));Qe.firstElementChild.setAttribute("style","transform:translate("+$*Zt+"px,"+nt*Zt+"px)");for(const[ke,Li]of["KeyW","KeyS","KeyA","KeyD","ShiftLeft"].entries())[-nt,nt,-$,$,Tt][ke]>(ke===4?41:9)?E.add(Li):E.delete(Li)};Qe.addEventListener("pointerdown",$=>Qe.setPointerCapture($.pointerId),t),Qe.addEventListener("pointermove",$=>{if(!Qe.hasPointerCapture($.pointerId))return;const nt=Qe.getBoundingClientRect();Ln(($.clientX-nt.x-nt.width/2)*98/nt.width,($.clientY-nt.y-nt.height/2)*98/nt.height)},t),Qe.addEventListener("lostpointercapture",()=>Ln(0,0),t);for(const[$,nt]of[["up","Space"],["down","KeyQ"],["quickJump","Space"]])st($).addEventListener("pointerdown",Tt=>{$==="quickJump"&&!S.flying||(st($).setPointerCapture(Tt.pointerId),E.add(nt),nt==="Space"&&(w=!0))},t),st($).addEventListener("lostpointercapture",()=>E.delete(nt),t);const ea=new U;function Pi($){const nt=S.position,Tt=Et(30,7,Math.hypot(nt.x,nt.z-$r.z,nt.y-4))*Et(.18,.84,o.getWorldDirection(ea).z),ke=60+(De.clamp(De.radToDeg(2*Math.atan(1.32/o.aspect)),60,120)-60)*Tt;o.fov!==ke&&(o.fov=ke,o.updateProjectionMatrix()),S.update($,w&&!E.has("Space")?new Set([...E,"Space"]):E),w=!1,c.player.copy(S.position);const Li=c.player;m.target?.id==="storm"&&m.ready(c)&&Q();const ia=m.ready(c)?m.target:void 0;let sa,ra=1/0;for(const ws of u){const eo=Math.hypot(ws.x-Li.x,ws.z-Li.z,ws.y-Li.y-1.2);eo<ws.range&&eo<ra&&(sa=ws,ra=eo)}xt=rt>=et?sa:void 0;const Es=ia?.title||xt?.label||"";(st("action").dataset.label!==Es||!st("action").textContent&&Es)&&(st("action").dataset.label=Es,st("action").classList.toggle("scenery",!ia),st("action").innerHTML=Es?"<kbd>E</kbd>"+Es:""),document.body.classList.toggle("flying",S.flying)!==(st("quickFly").dataset.active==="true")&&(st("quickFly").dataset.active=String(S.flying),st("quickFly").querySelector("span").textContent=S.flying?"着陆":"飞行",st("quickJump").querySelector("span").textContent=S.flying?"按住上升":"跳跃"),I||kt.update(rt)}zt(c.quality),H("title"),ct(1,!0),Mt(),S.position;function to($){const nt=Math.max(0,($-Ot)*.001),Tt=Math.min(.1,nt);if(Ot=$,(oe.open||kt.book.open)&&!s.shadowMap.needsUpdate)return;!oe.open&&!kt.book.open&&(rt+=Tt),dt>0&&(dt-=Tt)<=0&&st("memory").replaceChildren(),j>0&&(j-=Tt)<=0&&yt(""),T==="title"?Z_(o,rt):T==="world"&&x.active?ie.frame(Tt):T==="world"?(Pi(oe.open||kt.book.open?0:Tt),Vt>=0&&pt(Tt)):T==="story"?ae.frame(rt,Tt):(k||(V+=Tt),K_(o,O,V,Y,B,G));const Zt=b.visible?l.length:d;for(let ke=0;ke<Zt;ke++)l[ke](rt,Tt);L&&C.update(Tt,T==="world"?S.position:o.position,S.flying&&T==="world"||T==="film",c.night),Pt+=Tt,Pt>[.55,.26,.14][c.quality]&&(s.shadowMap.needsUpdate=!0,Pt=0),s.info.reset(),A.draw(),s.info.render.calls,s.info.render.triangles,c.quality}s.setAnimationLoop(to);function na(){i.abort(),s.setAnimationLoop(null),C.dispose(),ae.dispose(),_.dispose(),A.dispose(),v();const $=new Set,nt=new Set;a.traverse(Tt=>{if(Tt instanceof Qt||Tt instanceof Yi||Tt instanceof Ep||Tt instanceof ac){Tt instanceof ac||Tt.geometry.dispose(),Tt instanceof sn&&Tt.dispose();for(const Zt of Array.isArray(Tt.material)?Tt.material:[Tt.material])nt.add(Zt)}Tt instanceof jf&&Tt.shadow.dispose()});for(const Tt of nt){for(const Zt of Object.values(Tt))Zt instanceof $e&&$.add(Zt);if(Tt instanceof Te)for(const Zt of Object.values(Tt.uniforms))Zt.value instanceof $e&&$.add(Zt.value);Tt.dispose()}for(const Tt of $)Tt.dispose();s.dispose(),r.remove()}window.addEventListener("pagehide",$=>{$.persisted||na()},t)}try{d3()}catch(i){throw document.body.innerHTML='<p style="padding:10vh 8vw;color:#123950">无法初始化 3D 场景。请使用支持 WebGL 2 的浏览器，并开启硬件加速。</p>',i}
